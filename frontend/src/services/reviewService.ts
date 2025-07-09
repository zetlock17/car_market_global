import apiClient from './api';

export interface Review {
  id: number;
  type: 'image' | 'video';
  src: string;
  alt?: string | null;
}

export const getReviews = async (): Promise<Review[]> => {
  try {
    const response = await apiClient.get<Review[]>('/api/reviews');
    return response.data.map(review => ({
        ...review,
        src: `${apiClient.defaults.baseURL}${review.src}`
    }));
  } catch (error: any) {
    console.error('Failed to fetch reviews:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch reviews');
  }
};

export const addReview = async (formData: FormData): Promise<Review> => {
  try {
    const response = await apiClient.post<Review>('/api/reviews', formData);
     return {
        ...response.data,
        src: `${apiClient.defaults.baseURL}${response.data.src}`
     };
  } catch (error: any) {
    console.error('Failed to add review:', error);
    if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please log in again.');
    }
    throw new Error(error.response?.data?.detail || 'Failed to add review');
  }
};

export const deleteReview = async (reviewId: number): Promise<void> => {
  try {
    await apiClient.delete(`/api/reviews/${reviewId}`);
  } catch (error: any) {
    console.error(`Failed to delete review ${reviewId}:`, error);
    if (error.response?.status === 401) {
        throw new Error('Unauthorized. Please log in again.');
    }
    throw new Error(error.response?.data?.detail || `Failed to delete review ${reviewId}`);
  }
};
