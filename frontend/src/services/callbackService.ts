const API_BASE_URL = 'http://localhost:8000';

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
    const response = await fetch(`${API_BASE_URL}/callbacks`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(callbackData),
    });

    if (!response.ok) {
        throw new Error('Failed to create callback');
    }

    return response.json();
};

export const getCallbacks = async (): Promise<Callback[]> => {
    const token = localStorage.getItem('authToken');
    if (!token) {
        throw new Error('No auth token found');
    }

    const response = await fetch(`${API_BASE_URL}/callbacks`, {
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch callbacks');
    }

    return response.json();
};

export const deleteCallback = async (id: number): Promise<void> => {
    const token = localStorage.getItem('authToken');
    if (!token) {
        throw new Error('No auth token found');
    }

    const response = await fetch(`${API_BASE_URL}/callbacks/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Failed to delete callback');
    }
};