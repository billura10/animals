import React, { useState } from 'react';
import { PawPrint } from 'lucide-react';

const Header: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Home');

  const navLinks = [
    {
    path:'/',
    title:'Home'
  }, 
  {
    path:'/animals',
    title:'Animals'
  }, 
{
  path:'/contact-us',
  title:'Contact us'
}
];

  return (
    <header className="w-full bg-[#F5EFEB] text-[#2F4156] shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="p-2 bg-[#FFE1E6] rounded-full text-[#2F4156] transition-transform duration-500 group-hover:rotate-[360deg]">
            <PawPrint size={24} className="fill-[#2F4156]" />
          </div>
          <span className="text-xl font-serif font-bold tracking-wide transition-colors duration-300 group-hover:text-[#F7C9D4]">
            Animals<span className="text-[#F7C9D4] group-hover:text-[#2F4156] transition-colors duration-300">Sale</span>
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.path}
              onClick={() => setActiveTab(link.path)}
              className="relative py-2 text-sm font-medium uppercase tracking-wider transition-colors duration-300 hover:text-[#F7C9D4] group"
            >
              {link.title}
              <span 
                className={`absolute bottom-0 left-0 h-[2px] bg-[#F7C9D4] transition-all duration-300 
                  ${activeTab === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}
              />
            </a>
          ))}
        </nav>
        <div>
          <button className="relative px-6 py-2.5 rounded-full border-2 border-[#2F4156] font-medium text-sm uppercase tracking-wider overflow-hidden transition-all duration-300 z-10 before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-[#C8D9E6] before:-z-10 before:scale-x-0 before:origin-right before:transition-transform before:duration-300 hover:before:scale-x-100 hover:before:origin-left active:scale-95">
            Login
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;