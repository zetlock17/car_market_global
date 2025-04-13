from fastapi import FastAPI, HTTPException, status, Depends, UploadFile, File, Form, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import secrets
import sqlite3
import os
import shutil
from typing import List, Optional
from dotenv import load_dotenv

# --- Load Environment Variables ---
load_dotenv()

# --- Constants ---
DATABASE = 'car_market.db'
UPLOAD_DIR = "uploads"
REVIEWS_UPLOAD_DIR = os.path.join(UPLOAD_DIR, "reviews")
# Read password from environment variable
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")
if not ADMIN_PASSWORD:
    raise ValueError("ADMIN_PASSWORD environment variable not set in .env file!")

# --- Database Initialization ---
def init_db():
    # Create upload directories if they don't exist
    os.makedirs(REVIEWS_UPLOAD_DIR, exist_ok=True)

    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    # Create reviews table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT NOT NULL CHECK(type IN ('image', 'video')),
            src TEXT NOT NULL UNIQUE,
            alt TEXT
        )
    ''')
    # Create tokens table
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS tokens (
            token TEXT PRIMARY KEY,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()
    print("Database initialized and 'reviews' and 'tokens' tables ensured.")

# --- Pydantic Models ---
class LoginRequest(BaseModel):
    password: str

class ReviewBase(BaseModel):
    type: str # 'image' or 'video'
    src: str
    alt: Optional[str] = None

class Review(ReviewBase):
    id: int

# --- FastAPI App Setup ---
app = FastAPI()

# Configure CORS
origins = [
    "*",  # Allows all origins
    # Add specific origins in production, e.g.:
    # "http://localhost:5173", # Vite dev server
    # "http://your-frontend-domain.com",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# Mount static files directory
app.mount(f"/{UPLOAD_DIR}", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# --- Dependency for Token Verification ---
async def verify_token_header(authorization: Optional[str] = Header(None)):
    if authorization is None:
        print("Missing Authorization header")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated: Missing Authorization header",
            headers={"WWW-Authenticate": "Bearer"},
        )
    try:
        scheme, token = authorization.split()
        if scheme.lower() != "bearer":
            print(f"Invalid scheme: {scheme}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication scheme",
                headers={"WWW-Authenticate": "Bearer"},
            )

        # Check token in the database
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        cursor.execute("SELECT token FROM tokens WHERE token = ?", (token,))
        result = cursor.fetchone()
        conn.close()

        if not result:
            print(f"Invalid or expired token received (not found in DB): {token}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired token",
                headers={"WWW-Authenticate": "Bearer"},
            )
        # Token is valid, proceed
        print(f"Token verified successfully (found in DB): {token}")
        return token # Optionally return the token if needed
    except ValueError:
        print("Malformed Authorization header")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Authorization header format",
            headers={"WWW-Authenticate": "Bearer"},
        )

# --- Routes ---
@app.on_event("startup")
async def startup_event():
    init_db()

@app.get("/")
async def read_root():
    return {"message": "Hello World from Car Market Global API"}

@app.post("/login")
async def login(login_request: LoginRequest):
    # The comparison now uses the ADMIN_PASSWORD loaded from .env
    if login_request.password == ADMIN_PASSWORD:
        token = secrets.token_hex(16)
        # Store token in the database
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        try:
            cursor.execute("INSERT INTO tokens (token) VALUES (?)", (token,))
            conn.commit()
            print(f"Generated and stored token: {token}")
        except sqlite3.IntegrityError:
             # Should be rare with secrets.token_hex, but handle just in case
             conn.rollback()
             print(f"Token collision for: {token}. This should not happen often.")
             raise HTTPException(status_code=500, detail="Could not generate unique token")
        finally:
            conn.close()
        return {"token": token}
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect password",
        )

# Endpoint to verify tokens via Header (more standard)
@app.get("/verify-token")
async def verify_token_endpoint(token: str = Depends(verify_token_header)):
    # If Depends(verify_token_header) succeeds, the token is valid.
    return {"message": "Token is valid"}

# --- Review Endpoints ---
@app.post("/reviews", response_model=Review, status_code=status.HTTP_201_CREATED)
async def add_review(
    review_type: str = Form(...), # 'image' or 'video'
    alt_text: Optional[str] = Form(None),
    file: UploadFile = File(...),
    token: str = Depends(verify_token_header) # Protect this endpoint
):
    if review_type not in ['image', 'video']:
        raise HTTPException(status_code=400, detail="Invalid review type. Must be 'image' or 'video'.")

    try:
        # Ensure filename is safe and unique (e.g., prepend timestamp or UUID)
        safe_filename = f"{secrets.token_hex(8)}_{file.filename}"
        file_path = os.path.join(REVIEWS_UPLOAD_DIR, safe_filename)
        db_src_path = f"/{REVIEWS_UPLOAD_DIR}/{safe_filename}".replace("\\", "/") # Store URL path

        # Save the file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Save metadata to database
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO reviews (type, src, alt) VALUES (?, ?, ?)",
            (review_type, db_src_path, alt_text)
        )
        conn.commit()
        review_id = cursor.lastrowid
        conn.close()

        print(f"Review added: ID={review_id}, Type={review_type}, Src={db_src_path}")

        return Review(id=review_id, type=review_type, src=db_src_path, alt=alt_text)

    except sqlite3.IntegrityError:
         # Clean up uploaded file if DB insert fails due to unique constraint
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=409, detail=f"Review source path '{db_src_path}' already exists.")
    except Exception as e:
        # Clean up uploaded file on any other error during processing
        if 'file_path' in locals() and os.path.exists(file_path):
            os.remove(file_path)
        print(f"Error adding review: {e}")
        raise HTTPException(status_code=500, detail=f"Could not add review: {e}")
    finally:
        await file.close()

@app.get("/reviews", response_model=List[Review])
async def get_reviews():
    try:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row # Return rows as dictionary-like objects
        cursor = conn.cursor()
        cursor.execute("SELECT id, type, src, alt FROM reviews ORDER BY id DESC")
        reviews_data = cursor.fetchall()
        conn.close()

        # Convert Row objects to Review model instances
        reviews = [Review(**row) for row in reviews_data]
        return reviews
    except Exception as e:
        print(f"Error fetching reviews: {e}")
        raise HTTPException(status_code=500, detail="Could not fetch reviews")
