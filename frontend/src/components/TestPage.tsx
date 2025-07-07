import { useState } from 'react';
import apiClient from '../services/api';

const TestPage = () => {
  const [testResult, setTestResult] = useState<string>('');
  const [testFile, setTestFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/health');
      setTestResult(`✅ Соединение работает: ${JSON.stringify(response.data)}`);
    } catch (error: any) {
      setTestResult(`❌ Ошибка соединения: ${error.message}`);
    }
    setLoading(false);
  };

  const testFileUpload = async () => {
    if (!testFile) return;
    
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', testFile);
      
      const response = await apiClient.post('/test-upload', formData);
      setTestResult(`✅ Загрузка файла работает: ${JSON.stringify(response.data)}`);
    } catch (error: any) {
      setTestResult(`❌ Ошибка загрузки: ${error.message}`);
    }
    setLoading(false);
  };

  const testAuth = async () => {
    setLoading(true);
    try {
      const response = await apiClient.post('/login', { password: '123' });
      localStorage.setItem('authToken', response.data.token);
      setTestResult(`✅ Авторизация работает. Токен сохранен.`);
    } catch (error: any) {
      setTestResult(`❌ Ошибка авторизации: ${error.message}`);
    }
    setLoading(false);
  };

  return (
    <div className="p-8 bg-gray-900 text-white min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Тестирование API</h1>
      
      <div className="space-y-4 mb-6">
        <button 
          onClick={testConnection}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded mr-4"
        >
          Тест соединения
        </button>
        
        <button 
          onClick={testAuth}
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded mr-4"
        >
          Тест авторизации
        </button>
        
        <div className="flex items-center space-x-4">
          <input 
            type="file" 
            onChange={(e) => setTestFile(e.target.files?.[0] || null)}
            className="text-white"
          />
          <button 
            onClick={testFileUpload}
            disabled={loading || !testFile}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded"
          >
            Тест загрузки файла
          </button>
        </div>
      </div>
      
      {testResult && (
        <div className="bg-gray-800 p-4 rounded border">
          <pre className="whitespace-pre-wrap">{testResult}</pre>
        </div>
      )}
    </div>
  );
};

export default TestPage;
