import apiClient from './api';

export interface CallbackRequest {
    name: string;
    model?: string;
    contact_method: 'phone' | 'whatsapp' | 'telegram';
    phone: string;
}

export interface Callback extends CallbackRequest {
    id: number;
    created_at: string;
}

export const createCallback = async (callbackData: CallbackRequest): Promise<Callback> => {
    try {
        const response = await apiClient.post('/api/callbacks', callbackData);
        return response.data;
    } catch (error: any) {
        console.error('Error creating callback:', error);
        if (error.response?.data?.detail) {
            throw new Error(error.response.data.detail);
        }
        throw new Error('Не удалось отправить заявку. Попробуйте еще раз.');
    }
};

export const getCallbacks = async (): Promise<Callback[]> => {
    try {
        const response = await apiClient.get('/api/callbacks');
        return response.data;
    } catch (error: any) {
        console.error('Error fetching callbacks:', error);
        if (error.response?.data?.detail) {
            throw new Error(error.response.data.detail);
        }
        throw new Error('Не удалось загрузить заявки');
    }
};

export const deleteCallback = async (id: number): Promise<void> => {
    try {
        await apiClient.delete(`/api/callbacks/${id}`);
    } catch (error: any) {
        console.error('Error deleting callback:', error);
        if (error.response?.data?.detail) {
            throw new Error(error.response.data.detail);
        }
        throw new Error('Не удалось удалить заявку');
    }
};