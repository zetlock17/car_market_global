import { useState } from 'react';
import { createCallback, type CallbackRequest } from '../services/callbackService';

interface FormData {
    name: string;
    model: string;
    contactMethod: 'phone' | 'whatsapp' | 'telegram';
    phone: string;
}

const initialFormData: FormData = {
    name: '',
    model: '',
    contactMethod: 'phone',
    phone: ''
}

const CallToUs = () => {
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');
        setErrorMessage('');

        try {
            const callbackData: CallbackRequest = {
                name: formData.name,
                model: formData.model || undefined,
                contact_method: formData.contactMethod,
                phone: formData.phone
            };

            await createCallback(callbackData);
            setSubmitStatus('success');
            setFormData(initialFormData);
        } catch (error) {
            setSubmitStatus('error');
            setErrorMessage(error instanceof Error ? error.message : 'Произошла ошибка при отправке формы');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="call-to-us" className="py-12 px-4 min-h-screen flex items-center justify-center">
            <div className="w-full max-w-2xl">
                <div className="bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-blue-800 px-8 py-6">
                        <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
                            Связаться с нами
                        </h1>
                        <p className="text-blue-100 text-center mt-2 text-lg">
                            Оставьте заявку и мы свяжемся с вами в ближайшее время
                        </p>
                    </div>

                    {/* Form */}
                    <div className="p-8">
                        {submitStatus === 'success' && (
                            <div className="mb-6 p-4 bg-green-900 border border-green-700 rounded-lg">
                                <p className="text-green-300 text-center font-medium">
                                    ✓ Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.
                                </p>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="mb-6 p-4 bg-red-900 border border-red-700 rounded-lg">
                                <p className="text-red-300 text-center font-medium">
                                    ✗ {errorMessage}
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                                    Ваше имя *
                                </label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name" 
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required 
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="Введите ваше имя"
                                />
                            </div>

                            <div>
                                <label htmlFor="model" className="block text-sm font-medium text-gray-300 mb-2">
                                    Интересующая модель авто
                                </label>
                                <input 
                                    type="text" 
                                    id="model"
                                    name="model" 
                                    value={formData.model}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="Например: Toyota Camry"
                                />
                            </div>

                            <div>
                                <label htmlFor="contactMethod" className="block text-sm font-medium text-gray-300 mb-2">
                                    Способ связи *
                                </label>
                                <select 
                                    id="contactMethod"
                                    name="contactMethod" 
                                    value={formData.contactMethod}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                >
                                    <option value="phone">📞 Телефон</option>
                                    <option value="whatsapp">📱 WhatsApp</option>
                                    <option value="telegram">💬 Telegram</option>                    
                                </select>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                                    Номер телефона *
                                </label>
                                <input 
                                    type="tel" 
                                    id="phone"
                                    name="phone" 
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required 
                                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="+7 (999) 123-45-67"
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 ${
                                    isSubmitting 
                                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                                        : 'bg-blue-800 hover:bg-blue-900 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]'
                                }`}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Отправляем...
                                    </span>
                                ) : (
                                    'Отправить заявку'
                                )}
                            </button>
                        </form>

                        <div className="mt-8 pt-6 border-t border-gray-700">
                            <p className="text-gray-400 text-sm text-center">
                                Нажимая кнопку "Отправить заявку", вы соглашаетесь с обработкой персональных данных
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CallToUs