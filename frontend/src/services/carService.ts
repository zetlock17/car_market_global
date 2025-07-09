import apiClient from './api';

export interface CarPhoto {
  id?: number;
  car_id?: number;
  src: string;
  is_primary: boolean;
}

export interface Car {
  id?: number;
  car_type: string;
  brand: string;
  model: string;
  production_date: string;
  mileage: number;
  transmission: string;
  engine: string;
  price_rub: number;
  price_foreign?: number | null;
  currency?: string | null;
  exchange_rate?: number | null;
  description?: string | null;
  country?: string | null;
  photos: CarPhoto[];
  created_at?: string;
}

export const addCar = async (formData: FormData): Promise<Car> => {
  try {
    const response = await apiClient.post<Car>('/api/cars', formData);
    
    // Transform photo URLs to include the base URL
    const car = response.data;
    if (car.photos && car.photos.length > 0) {
      car.photos = car.photos.map(photo => ({
        ...photo,
        src: `${apiClient.defaults.baseURL}${photo.src}`
      }));
    }
    
    return car;
  } catch (error: any) {
    console.error('Failed to add car:', error);
    if (error.response?.status === 401) {
      throw new Error('Unauthorized. Please log in again.');
    }
    throw new Error(error.response?.data?.detail || 'Failed to add car');
  }
};

export const getCars = async (carType?: string): Promise<Car[]> => {
  try {
    const url = carType ? `/api/cars?car_type=${carType}` : '/api/cars';
    const response = await apiClient.get<Car[]>(url);
    
    // Transform photo URLs to include the base URL
    return response.data.map(car => ({
      ...car,
      photos: car.photos && car.photos.length > 0 
        ? car.photos.map(photo => ({
            ...photo,
            src: `${apiClient.defaults.baseURL}${photo.src}`
          }))
        : []
    }));
  } catch (error: any) {
    console.error('Failed to fetch cars:', error);
    throw new Error(error.response?.data?.detail || 'Failed to fetch cars');
  }
};

export const getCar = async (carId: number): Promise<Car> => {
  try {
    const response = await apiClient.get<Car[]>(`/api/cars`);
    
    // Since the backend doesn't have a dedicated endpoint for a single car,
    // we fetch all cars and filter for the one we want
    const car = response.data.find(car => car.id === carId);
    
    if (!car) {
      throw new Error(`Car with ID ${carId} not found`);
    }
    
    // Transform photo URLs to include the base URL
    if (car.photos && car.photos.length > 0) {
      car.photos = car.photos.map(photo => ({
        ...photo,
        src: `${apiClient.defaults.baseURL}${photo.src}`
      }));
    }
    
    return car;
  } catch (error: any) {
    console.error(`Failed to fetch car ${carId}:`, error);
    throw new Error(error.response?.data?.detail || `Failed to fetch car ${carId}`);
  }
};

export const deleteCar = async (carId: number): Promise<void> => {
  try {
    await apiClient.delete(`/api/cars/${carId}`);
  } catch (error: any) {
    console.error(`Failed to delete car ${carId}:`, error);
    if (error.response?.status === 401) {
      throw new Error('Unauthorized. Please log in again.');
    }
    throw new Error(error.response?.data?.detail || `Failed to delete car ${carId}`);
  }
};
