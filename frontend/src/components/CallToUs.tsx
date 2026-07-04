import { useState } from 'react';
import { Link } from 'react-router-dom';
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
    const [agreed, setAgreed] = useState(false);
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
        if (!agreed) return;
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
            setAgreed(false);
        } catch (error) {
            setSubmitStatus('error');
            setErrorMessage(error instanceof Error ? error.message : 'Произошла ошибка при отправке формы');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="call-to-us" className="py-4 px-4">
            <div className="w-full max-w-lg mx-auto">
                <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-blue-800 px-6 py-4">
                        <h1 className="text-2xl font-bold text-white text-center">
                            Связаться с нами
                        </h1>
                        <p className="text-blue-100 text-center mt-1 text-sm">
                            Оставьте заявку и мы свяжемся с вами
                        </p>
                    </div>

                    {/* Form */}
                    <div className="p-6">
                        {submitStatus === 'success' && (
                            <div className="mb-4 p-3 bg-green-900 border border-green-700 rounded-lg">
                                <p className="text-green-300 text-center font-medium text-sm">
                                    ✓ Спасибо! Ваша заявка отправлена.
                                </p>
                            </div>
                        )}

                        {submitStatus === 'error' && (
                            <div className="mb-4 p-3 bg-red-900 border border-red-700 rounded-lg">
                                <p className="text-red-300 text-center font-medium text-sm">
                                    ✗ {errorMessage}
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                                    Ваше имя *
                                </label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name" 
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required 
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="Введите ваше имя"
                                />
                            </div>

                            <div>
                                <label htmlFor="model" className="block text-sm font-medium text-gray-300 mb-1">
                                    Интересующая модель авто
                                </label>
                                <input 
                                    type="text" 
                                    id="model"
                                    name="model" 
                                    value={formData.model}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="Например: Toyota Camry"
                                />
                            </div>

                            <div>
                                <label htmlFor="contactMethod" className="block text-sm font-medium text-gray-300 mb-1">
                                    Способ связи *
                                </label>
                                <select 
                                    id="contactMethod"
                                    name="contactMethod" 
                                    value={formData.contactMethod}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                >
                                    <option value="phone">📞 Телефон</option>
                                    <option value="whatsapp">📱 WhatsApp</option>
                                    <option value="telegram">💬 Telegram</option>                    
                                </select>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1">
                                    Номер телефона *
                                </label>
                                <input 
                                    type="tel" 
                                    id="phone"
                                    name="phone" 
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required 
                                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    placeholder="+7 (999) 123-45-67"
                                />
                            </div>

                            <label className="flex items-start gap-2 text-xs text-gray-400 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    required
                                    className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600 cursor-pointer"
                                />
                                <span>
                                    Я согласен с{' '}
                                    <Link
                                        to="/privacy"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-400 hover:text-blue-300 underline"
                                    >
                                        политикой конфиденциальности
                                    </Link>{' '}
                                    и даю согласие на обработку персональных данных
                                </span>
                            </label>

                            <button
                                type="submit"
                                disabled={isSubmitting || !agreed}
                                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                                    isSubmitting || !agreed
                                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                        : 'bg-blue-800 hover:bg-blue-900 text-white shadow-lg hover:shadow-xl'
                                }`}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center justify-center">
                                        <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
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
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CallToUs