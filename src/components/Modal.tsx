import React, { useState } from 'react';
import { X, User, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login:', { username, password });
    // Bu yerda login logikasi bo'ladi
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Orqa fon (Xiralashgan va qorong'u) */}
      <div 
        className="absolute inset-0 bg-[#2F4156]/40 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal Oynasi */}
      <div className="relative w-full max-w-md bg-white p-8 rounded-[2.5rem] shadow-2xl border border-[#2F4156]/5 z-10 transform transition-all duration-300 scale-100 animate-slideUp">
        
        {/* Yopish tugmasi */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-[#F5EFEB] hover:bg-[#FFE1E6] text-[#2F4156] rounded-full transition-colors duration-300 active:scale-95"
        >
          <X size={18} />
        </button>

        {/* Sarlavha */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#FFE1E6] rounded-2xl flex items-center justify-center mx-auto mb-3 text-2xl">
            🔐
          </div>
          <h3 className="text-2xl font-serif font-bold text-[#2F4156]">
            Tizimga kirish
          </h3>
          <p className="text-xs text-[#2F4156]/60 mt-1">
            Davom etish uchun hisobingizga kiring
          </p>
        </div>

        {/* Forma */}
        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* Username Input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#2F4156]/80 pl-1">
              Foydalanuvchi nomi (Username)
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2F4156]/40" size={18} />
              <input 
                type="text"
                required
                placeholder="username_123"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-[#F5EFEB]/50 rounded-2xl text-sm font-medium text-[#2F4156] placeholder-[#2F4156]/30 outline-none border-2 border-transparent focus:border-[#F7C9D4] focus:bg-white transition-all duration-300"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-[#2F4156]/80 pl-1">
              Parol
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2F4156]/40" size={18} />
              <input 
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3.5 bg-[#F5EFEB]/50 rounded-2xl text-sm font-medium text-[#2F4156] placeholder-[#2F4156]/30 outline-none border-2 border-transparent focus:border-[#F7C9D4] focus:bg-white transition-all duration-300"
              />
              {/* Parolni ko'rsatish/yashirish */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#2F4156]/40 hover:text-[#2F4156] transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Kirish tugmasi */}
          <button 
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#2F4156] text-[#F5EFEB] rounded-2xl font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#2F4156]/10 hover:bg-[#2F4156]/95 transition-all duration-300 active:scale-95 group mt-2"
          >
            Kirish
            <LogIn size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

        </form>
      </div>
    </div>
  );
};

export default LoginModal;