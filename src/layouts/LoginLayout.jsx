import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    // Валидация
    if (!form.name.trim()) {
      setError('Ismingizni kiriting');
      setLoading(false);
      return;
    }
    
    if (!form.email.trim()) {
      setError('Email manzilini kiriting');
      setLoading(false);
      return;
    }
    
    if (!form.password.trim()) {
      setError('Parolni kiriting');
      setLoading(false);
      return;
    }

    try {
      // Создаем пользователя с фиксированной ролью 'user'
      const newUser = {
        ...form,
        usertype: 'user',
        id: Date.now().toString(),
        phone: '',
        telegram: ''
      };
      
      // Сохраняем в localStorage для демо
      localStorage.setItem('user', JSON.stringify(newUser));
      setSuccess('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!');
      
      // Перенаправляем через 1 секунду
      setTimeout(() => {
        navigate('/users');
      }, 1000);
      
    } catch (err) {
      console.error(err);
      setError('Ro\'yxatdan o\'tishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    
    // Валидация
    if (!form.email.trim()) {
      setError('Email manzilini kiriting');
      setLoading(false);
      return;
    }
    
    if (!form.password.trim()) {
      setError('Parolni kiriting');
      setLoading(false);
      return;
    }

    try {
      // Для демо: простой мок-пользователь
      const mockUser = {
        name: form.name || 'Foydalanuvchi',
        email: form.email,
        usertype: 'user',
        id: Date.now().toString(),
        phone: '+998901234567',
        telegram: '@username'
      };
      
      localStorage.setItem('user', JSON.stringify(mockUser));
      setSuccess('Tizimga muvaffaqiyatli kirdingiz!');
      
      // Перенаправляем через 1 секунду
      setTimeout(() => {
        navigate('/users');
      }, 1000);
      
    } catch (err) {
      console.error(err);
      setError('Tizimga kirishda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      password: '',
    });
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md">
        {/* Логотип */}
        <div className="text-center mb-8">
          <div className="inline-block w-16 h-16 bg-blue-700 rounded-2xl flex items-center justify-center shadow-lg mb-4">
            <span className="text-white font-bold text-3xl">J</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">IshTop</h1>
          <p className="text-gray-500 mt-2">
            {isLogin ? 'Tizimga kirish' : 'Ro\'yxatdan o\'tish'}
          </p>
        </div>

        {/* Форма */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          {/* Переключатель Login/Register */}
          <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => {
                setIsLogin(true);
                resetForm();
              }}
              className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                isLogin
                  ? 'bg-blue-700 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Kirish
            </button>
            <button
              onClick={() => {
                setIsLogin(false);
                resetForm();
              }}
              className={`flex-1 py-2.5 rounded-lg font-medium transition-all ${
                !isLogin
                  ? 'bg-blue-700 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Akkaunt ochish
            </button>
          </div>

          {/* Сообщения об ошибках и успехе */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-600 rounded-lg text-sm">
              {success}
            </div>
          )}

          {/* Поля формы */}
          {!isLogin && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ism
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  className="border border-gray-300 p-3 pl-10 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="Ismingizni kiriting"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                className="border border-gray-300 p-3 pl-10 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="email@example.com"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Parol
            </label>
            <div className="relative">
              <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                className="border border-gray-300 p-3 pl-10 w-full rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                placeholder="••••••••"
                name="password"
                value={form.password}
                onChange={handleChange}
              />
            </div>
            {!isLogin && (
              <p className="text-xs text-gray-500 mt-2">
                Parol kamida 6 ta belgidan iborat bo'lishi kerak
              </p>
            )}
          </div>

          

          <button
            onClick={isLogin ? handleLogin : handleRegister}
            disabled={loading}
            className="bg-blue-700 hover:bg-blue-800 text-white w-full py-3.5 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Yuklanmoqda...
              </span>
            ) : (
              isLogin ? 'Kirish' : 'Ro\'yxatdan o\'tish'
            )}
          </button>

          
        </div>

        {/* Дополнительная информация */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            {isLogin ? 'Hali ro\'yxatdan o\'tmaganmisiz?' : 'Allaqachon hisobingiz bormi?'}
            {' '}
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                resetForm();
              }}
              className="text-blue-700 font-medium hover:underline"
            >
              {isLogin ? 'Akkaunt ochish' : 'Kirish'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}