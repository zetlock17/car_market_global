import { useState, useEffect } from 'react';
import { getCallbacks, deleteCallback, type Callback } from '../services/callbackService';

const CallbackList = () => {
    const [callbacks, setCallbacks] = useState<Callback[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>('');
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const loadCallbacks = async () => {
        try {
            setIsLoading(true);
            const data = await getCallbacks();
            setCallbacks(data);
            setError('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ошибка при загрузке заявок');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Вы уверены, что хотите удалить эту заявку?')) {
            return;
        }

        try {
            setDeletingId(id);
            await deleteCallback(id);
            setCallbacks(prev => prev.filter(callback => callback.id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ошибка при удалении заявки');
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getContactMethodIcon = (method: string) => {
        switch (method) {
            case 'phone': return '📞';
            case 'whatsapp': return '📱';
            case 'telegram': return '💬';
            default: return '📞';
        }
    };

    const getContactMethodText = (method: string) => {
        switch (method) {
            case 'phone': return 'Телефон';
            case 'whatsapp': return 'WhatsApp';
            case 'telegram': return 'Telegram';
            default: return method;
        }
    };

    useEffect(() => {
        loadCallbacks();
    }, []);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-200">
                    Заявки на обратную связь ({callbacks.length})
                </h3>
                <button
                    onClick={loadCallbacks}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Обновить
                </button>
            </div>

            {error && (
                <div className="bg-red-900 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
                    {error}
                </div>
            )}

            {callbacks.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                    <svg className="mx-auto h-12 w-12 text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-lg">Заявок пока нет</p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {callbacks.map((callback) => (
                        <div
                            key={callback.id}
                            className="bg-gray-700 border border-gray-600 rounded-lg p-6 hover:border-gray-500 transition-colors duration-200"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <h4 className="text-lg font-semibold text-white mb-2">
                                        {callback.name}
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        {formatDate(callback.created_at)}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleDelete(callback.id)}
                                    disabled={deletingId === callback.id}
                                    className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                                        deletingId === callback.id
                                            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                            : 'bg-red-600 hover:bg-red-700 text-white'
                                    }`}
                                >
                                    {deletingId === callback.id ? (
                                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    )}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {callback.model && (
                                    <div>
                                        <p className="text-gray-400 text-sm mb-1">Интересующая модель:</p>
                                        <p className="text-white font-medium">{callback.model}</p>
                                    </div>
                                )}
                                
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Способ связи:</p>
                                    <p className="text-white font-medium flex items-center gap-2">
                                        <span>{getContactMethodIcon(callback.contact_method)}</span>
                                        {getContactMethodText(callback.contact_method)}
                                    </p>
                                </div>
                                
                                <div className="md:col-span-2">
                                    <p className="text-gray-400 text-sm mb-1">Телефон:</p>
                                    <a 
                                        href={`tel:${callback.phone}`}
                                        className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                                    >
                                        {callback.phone}
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CallbackList;
