import apiClient from './api';

// Define the Review interface based on the backend model
export interface Review {
  id: number;
  type: 'image' | 'video';
  src: string; // This will be the URL path like /uploads/reviews/filename.jpg
  alt?: string | null;
}

// Fetch all reviews
export const getReviews = async (): Promise<Review[]> => {
  try {
    const response = await apiClient.get<Review[]>('/reviews');
    // Prepend the base URL to the src path if it's relative
    return response.data.map(review => ({
        ...review,
        src: `${apiClient.defaults.baseURL}${review.src}` // Construct full URL
    }));
  } catch (error: any) {
    console.error('Failed to fetch reviews:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch reviews');
  }
};

// Add a new review
export const addReview = async (formData: FormData): Promise<Review> => {
    // Note: The Authorization header is added by the interceptor in api.ts
    // The Content-Type will be set automatically by Axios for FormData
  try {
    const response = await apiClient.post<Review>('/reviews', formData);
     // Prepend the base URL to the src path of the newly added review
     return {
        ...response.data,
        src: `${apiClient.defaults.baseURL}${response.data.src}`
     };
  } catch (error: any) {
    console.error('Failed to add review:', error);
    // Handle specific errors like 401 Unauthorized if needed
    if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please log in again.');
    }
    throw new Error(error.response?.data?.detail || 'Failed to add review');
  }
};
