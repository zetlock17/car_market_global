from fastapi import FastAPI, HTTPException, status, Depends, UploadFile, File, Form, Header, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
import secrets
import sqlite3
import os
import shutil
from typing import List, Optional
from dotenv import load_dotenv
from yandex_forms import forward_to_yandex_form

load_dotenv()

DATABASE = 'car_market.db'
UPLOAD_DIR = "uploads"
REVIEWS_UPLOAD_DIR = os.path.join(UPLOAD_DIR, "reviews")
CARS_UPLOAD_DIR = os.path.join(UPLOAD_DIR, "cars")
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD")
if not ADMIN_PASSWORD:
    raise ValueError("ADMIN_PASSWORD environment variable not set in .env file!")

def init_db():
    os.makedirs(REVIEWS_UPLOAD_DIR, exist_ok=True)
    os.makedirs(CARS_UPLOAD_DIR, exist_ok=True)

    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type TEXT NOT NULL CHECK(type IN ('image', 'video')),
            src TEXT NOT NULL UNIQUE,
            alt TEXT
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS tokens (
            token TEXT PRIMARY KEY,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS cars (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            car_type TEXT NOT NULL CHECK(car_type IN ('automobile', 'special', 'cargo_passenger')),
            brand TEXT NOT NULL,
            model TEXT NOT NULL,
            production_date TEXT NOT NULL,
            mileage INTEGER NOT NULL,
            transmission TEXT NOT NULL,
            engine TEXT NOT NULL,
            price_rub INTEGER NOT NULL,
            price_foreign REAL,
            currency TEXT CHECK(currency IN ('yuan', 'yen', 'won', 'dollar', 'euro')),
            exchange_rate REAL,
            description TEXT,
            country TEXT DEFAULT 'Не указана',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS car_photos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            car_id INTEGER NOT NULL,
            src TEXT NOT NULL,
            is_primary BOOLEAN DEFAULT 0,
            FOREIGN KEY (car_id) REFERENCES cars (id) ON DELETE CASCADE
        )
    ''')
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS callbacks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            model TEXT,
            contact_method TEXT NOT NULL CHECK(contact_method IN ('phone', 'whatsapp', 'telegram')),
            phone TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()
    print("Database initialized and tables ensured.")

class LoginRequest(BaseModel):
    password: str

class ReviewBase(BaseModel):
    type: str
    src: str
    alt: Optional[str] = None

class Review(ReviewBase):
    id: int

class CarPhotoBase(BaseModel):
    src: str
    is_primary: bool = False

class CarPhoto(CarPhotoBase):
    id: int
    car_id: int

class CarBase(BaseModel):
    car_type: str
    brand: str
    model: str
    production_date: str
    mileage: int
    transmission: str
    engine: str
    price_rub: int
    price_foreign: Optional[float] = None
    currency: Optional[str] = None
    exchange_rate: Optional[float] = None
    description: Optional[str] = None
    country: Optional[str] = None

class Car(CarBase):
    id: int
    photos: List[CarPhoto] = []

class CarResponse(Car):
    created_at: str

class CallbackRequest(BaseModel):
    name: str
    model: Optional[str] = None
    contact_method: str
    phone: str

class Callback(CallbackRequest):
    id: int
    created_at: str

app = FastAPI()

origins = [
    "https://car-market-global.ru",
    "http://car-market-global.ru",
    "https://www.car-market-global.ru",
    "http://www.car-market-global.ru",
    "https://carmarket-global.ru",
    "http://carmarket-global.ru",
    "https://www.carmarket-global.ru",
    "http://www.carmarket-global.ru",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"], 
)

app.mount(f"/{UPLOAD_DIR}", StaticFiles(directory=UPLOAD_DIR), name="uploads")
app.mount("/backend-assets", StaticFiles(directory="assets"), name="backend_assets")

# Mount static files for frontend
if os.path.exists("frontend/dist/assets"):
    app.mount("/assets", StaticFiles(directory="frontend/dist/assets"), name="assets")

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
        print(f"Token verified successfully (found in DB): {token}")
        return token
    except ValueError:
        print("Malformed Authorization header")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid Authorization header format",
            headers={"WWW-Authenticate": "Bearer"},
        )

@app.on_event("startup")
def startup_event():
    init_db()

@app.get("/")
async def serve_spa():
    return FileResponse(os.path.join("frontend/dist", "index.html"))


@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "message": "Car Market Global API is running",
        "timestamp": "2025-07-07"
    }

@app.post("/api/test-upload")
async def test_upload(file: UploadFile = File(...)):
    """Test endpoint for file upload without authentication"""
    try:
        content = await file.read()
        return {
            "message": "File upload test successful",
            "filename": file.filename,
            "content_type": file.content_type,
            "size": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload test failed: {e}")

@app.post("/api/login")
async def login(login_request: LoginRequest):
    if login_request.password == ADMIN_PASSWORD:
        token = secrets.token_hex(16)
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        try:
            cursor.execute("INSERT INTO tokens (token) VALUES (?)", (token,))
            conn.commit()
            print(f"Generated and stored token: {token}")
        except sqlite3.IntegrityError:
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

@app.get("/api/verify-token")
async def verify_token_endpoint(token: str = Depends(verify_token_header)):
    return {"message": "Token is valid"}

@app.post("/api/reviews", response_model=Review, status_code=status.HTTP_201_CREATED)
async def add_review(
    review_type: str = Form(...),
    alt_text: Optional[str] = Form(None),
    file: UploadFile = File(...),
    token: str = Depends(verify_token_header)
):
    if review_type not in ['image', 'video']:
        raise HTTPException(status_code=400, detail="Invalid review type. Must be 'image' or 'video'.")

    try:
        safe_filename = f"{secrets.token_hex(8)}_{file.filename}"
        file_path = os.path.join(REVIEWS_UPLOAD_DIR, safe_filename)
        db_src_path = f"/{REVIEWS_UPLOAD_DIR}/{safe_filename}".replace("\\", "/")

        # Read file content
        content = await file.read()
        
        # Write file to disk
        with open(file_path, "wb") as buffer:
            buffer.write(content)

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
        if 'file_path' in locals() and os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=409, detail=f"Review source path '{db_src_path}' already exists.")
    except Exception as e:
        if 'file_path' in locals() and os.path.exists(file_path):
            os.remove(file_path)
        print(f"Error adding review: {e}")
        raise HTTPException(status_code=500, detail=f"Could not add review: {e}")

@app.get("/api/reviews", response_model=List[Review])
async def get_reviews():
    try:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT id, type, src, alt FROM reviews ORDER BY id DESC")
        reviews_data = cursor.fetchall()
        conn.close()

        reviews = [Review(**row) for row in reviews_data]
        return reviews
    except Exception as e:
        print(f"Error fetching reviews: {e}")
        raise HTTPException(status_code=500, detail="Could not fetch reviews")

@app.delete("/api/reviews/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_review(review_id: int, token: str = Depends(verify_token_header)):
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    cursor.execute("SELECT src FROM reviews WHERE id = ?", (review_id,))
    result = cursor.fetchone()

    if not result:
        conn.close()
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found")

    db_src_path = result[0]

    relative_file_path = db_src_path.lstrip('/')
    absolute_file_path = os.path.abspath(os.path.join(os.getcwd(), relative_file_path))

    cursor.execute("DELETE FROM reviews WHERE id = ?", (review_id,))
    conn.commit()

    if cursor.rowcount == 0:
        conn.close()
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found during delete")

    try:
        if os.path.exists(absolute_file_path):
            os.remove(absolute_file_path)
            print(f"Deleted file: {absolute_file_path}")
        else:
            print(f"File not found, could not delete: {absolute_file_path}")
           
    except OSError as e:
        print(f"Error deleting file {absolute_file_path}: {e}")

    conn.close()
    print(f"Review deleted: ID={review_id}")
    return None

@app.post("/api/cars", response_model=Car, status_code=status.HTTP_201_CREATED)
async def add_car(
    car_type: str = Form(...),
    brand: str = Form(...),
    model: str = Form(...),
    production_date: str = Form(...),
    mileage: int = Form(...),
    transmission: str = Form(...),
    engine: str = Form(...),
    price_rub: int = Form(...),
    price_foreign: Optional[float] = Form(None),
    currency: Optional[str] = Form(None),
    exchange_rate: Optional[float] = Form(None),
    description: Optional[str] = Form(None),
    country: Optional[str] = Form(None),
    photos: List[UploadFile] = File([]),  # Changed from None to empty list
    token: str = Depends(verify_token_header)
):
    if car_type not in ['automobile', 'special', 'cargo_passenger']:
        raise HTTPException(status_code=400, detail="Invalid car type")

    if currency and currency not in ['yuan', 'yen', 'won', 'dollar', 'euro']:
        raise HTTPException(status_code=400, detail="Invalid currency")

    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    car_id = None  # Initialize car_id to avoid UnboundLocalError
    
    try:
        cursor.execute(
            """INSERT INTO cars (car_type, brand, model, production_date, mileage, 
            transmission, engine, price_rub, price_foreign, currency, exchange_rate, description, country) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (car_type, brand, model, production_date, mileage, transmission, engine, price_rub, 
             price_foreign, currency, exchange_rate, description, country)
        )
        car_id = cursor.lastrowid
        
        car_photos = []
        
        # Process photos only if there are any
        if photos and len(photos) > 0:
            for i, photo in enumerate(photos):
                if not photo.filename:  # Skip empty files
                    continue
                    
                safe_filename = f"{car_id}_{secrets.token_hex(8)}_{photo.filename}"
                file_path = os.path.join(CARS_UPLOAD_DIR, safe_filename)
                db_src_path = f"/{CARS_UPLOAD_DIR}/{safe_filename}".replace("\\", "/")
                
                with open(file_path, "wb") as buffer:
                    shutil.copyfileobj(photo.file, buffer)
                
                is_primary = i == 0  # First photo is primary
                
                cursor.execute(
                    "INSERT INTO car_photos (car_id, src, is_primary) VALUES (?, ?, ?)",
                    (car_id, db_src_path, is_primary)
                )
                
                photo_id = cursor.lastrowid
                car_photos.append(CarPhoto(id=photo_id, car_id=car_id, src=db_src_path, is_primary=is_primary))
        
        conn.commit()
        
        car = Car(
            id=car_id,
            car_type=car_type,
            brand=brand,
            model=model,
            production_date=production_date,
            mileage=mileage,
            transmission=transmission,
            engine=engine,
            price_rub=price_rub,
            price_foreign=price_foreign,
            currency=currency,
            exchange_rate=exchange_rate,
            description=description,
            country=country,
            photos=car_photos
        )
        
        return car
    
    except Exception as e:
        conn.rollback()
        print(f"Error adding car: {e}")
        # Clean up any uploaded photos if there was an error and car_id was assigned
        if car_id is not None and photos:
            for photo in photos:
                try:
                    if hasattr(photo, 'filename') and photo.filename:  # Check if photo has a filename
                        filename = f"{car_id}_{secrets.token_hex(8)}_{photo.filename}"
                        file_path = os.path.join(CARS_UPLOAD_DIR, filename)
                        if os.path.exists(file_path):
                            os.remove(file_path)
                except Exception as cleanup_error:
                    print(f"Error cleaning up photo: {cleanup_error}")
        raise HTTPException(status_code=500, detail=f"Could not add car: {str(e)}")
    finally:
        conn.close()
        if photos:
            for photo in photos:
                if hasattr(photo, 'file'):  # Check if photo object has a file attribute
                    await photo.close()

@app.get("/api/cars", response_model=List[Car])
async def get_cars(car_type: Optional[str] = None):
    try:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        
        # Build the query based on whether car_type filter is provided
        query = "SELECT * FROM cars"
        params = []
        
        if car_type:
            valid_types = ['automobile', 'special', 'cargo_passenger']
            if car_type not in valid_types:
                raise HTTPException(status_code=400, detail="Invalid car type filter")
            query += " WHERE car_type = ?"
            params.append(car_type)
        
        query += " ORDER BY created_at DESC"
        
        cursor.execute(query, params)
        cars_data = cursor.fetchall()
        
        cars = []
        for car in cars_data:
            car_dict = dict(car)
            car_id = car_dict['id']
            
            # Get photos for this car
            cursor.execute("SELECT * FROM car_photos WHERE car_id = ?", (car_id,))
            photos_data = cursor.fetchall()
            photos = [dict(photo) for photo in photos_data]
            
            car_dict['photos'] = photos
            cars.append(car_dict)
        
        conn.close()
        return cars
    except Exception as e:
        print(f"Error fetching cars: {e}")
        raise HTTPException(status_code=500, detail="Could not fetch cars")

@app.delete("/api/cars/{car_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_car(car_id: int, token: str = Depends(verify_token_header)):
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()
    
    try:
        # First get all photos to delete files
        cursor.execute("SELECT src FROM car_photos WHERE car_id = ?", (car_id,))
        photo_paths = cursor.fetchall()
        
        # Delete the car (will cascade delete photos from the database)
        cursor.execute("DELETE FROM cars WHERE id = ?", (car_id,))
        
        if cursor.rowcount == 0:
            conn.close()
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Car not found")
        
        # Delete the photo files
        for (path,) in photo_paths:
            relative_file_path = path.lstrip('/')
            absolute_file_path = os.path.abspath(os.path.join(os.getcwd(), relative_file_path))
            
            try:
                if os.path.exists(absolute_file_path):
                    os.remove(absolute_file_path)
                    print(f"Deleted file: {absolute_file_path}")
                else:
                    print(f"File not found, could not delete: {absolute_file_path}")
            except OSError as e:
                print(f"Error deleting file {absolute_file_path}: {e}")
        
        conn.commit()
        print(f"Car deleted: ID={car_id}")
        return None
    
    except Exception as e:
        conn.rollback()
        print(f"Error deleting car: {e}")
        raise HTTPException(status_code=500, detail=f"Could not delete car: {str(e)}")
    finally:
        conn.close()

# Callback endpoints
@app.post("/api/callbacks", response_model=Callback, status_code=status.HTTP_201_CREATED)
async def create_callback(callback_request: CallbackRequest, background_tasks: BackgroundTasks):
    if callback_request.contact_method not in ['phone', 'whatsapp', 'telegram']:
        raise HTTPException(status_code=400, detail="Invalid contact method")

    try:
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO callbacks (name, model, contact_method, phone) VALUES (?, ?, ?, ?)",
            (callback_request.name, callback_request.model, callback_request.contact_method, callback_request.phone)
        )
        conn.commit()
        callback_id = cursor.lastrowid
        
        # Get the created callback with timestamp
        cursor.execute("SELECT * FROM callbacks WHERE id = ?", (callback_id,))
        row = cursor.fetchone()
        conn.close()
        
        if row:
            # Дублируем заявку в Яндекс.Форму в фоне (не блокирует ответ).
            background_tasks.add_task(
                forward_to_yandex_form,
                callback_request.name,
                callback_request.phone,
                callback_request.contact_method,
                callback_request.model,
            )
            return Callback(
                id=row[0],
                name=row[1],
                model=row[2],
                contact_method=row[3],
                phone=row[4],
                created_at=row[5]
            )
        else:
            raise HTTPException(status_code=500, detail="Could not retrieve created callback")
    
    except Exception as e:
        print(f"Error creating callback: {e}")
        raise HTTPException(status_code=500, detail=f"Could not create callback: {str(e)}")

@app.get("/api/callbacks", response_model=List[Callback])
async def get_callbacks(token: str = Depends(verify_token_header)):
    try:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM callbacks ORDER BY created_at DESC")
        callbacks_data = cursor.fetchall()
        conn.close()
        
        callbacks = [Callback(**row) for row in callbacks_data]
        return callbacks
    except Exception as e:
        print(f"Error fetching callbacks: {e}")
        raise HTTPException(status_code=500, detail="Could not fetch callbacks")

@app.delete("/api/callbacks/{callback_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_callback(callback_id: int, token: str = Depends(verify_token_header)):
    try:
        conn = sqlite3.connect(DATABASE)
        cursor = conn.cursor()
        cursor.execute("DELETE FROM callbacks WHERE id = ?", (callback_id,))
        
        if cursor.rowcount == 0:
            conn.close()
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Callback not found")
        
        conn.commit()
        conn.close()
        print(f"Callback deleted: ID={callback_id}")
        return None
    
    except Exception as e:
        print(f"Error deleting callback: {e}")
        raise HTTPException(status_code=500, detail=f"Could not delete callback: {str(e)}")

# Catch-all route for SPA (must be last)
@app.get("/{path:path}")
async def catch_all(path: str):
    # If it's an API route, let it fall through to 404
    if path.startswith("api/"):
        raise HTTPException(status_code=404, detail="Not found")
    
    # For all other routes, serve the React app
    if os.path.exists("frontend/dist/index.html"):
        return FileResponse("frontend/dist/index.html")
    
    raise HTTPException(status_code=404, detail="Frontend not built")

# Mount frontend static files AFTER all API routes
try:
    app.mount("/", StaticFiles(directory="frontend/dist", html=True), name="frontend")
except RuntimeError:
    print("Frontend dist directory not found. Please build the frontend first.")
    pass

if __name__ == "__main__":
    import uvicorn
    init_db()
    uvicorn.run(app, host="0.0.0.0", port=8000)
