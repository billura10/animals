import React, { useState } from 'react';
import { User, Phone, MessageSquare, Send } from 'lucide-react';

const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Bu yerda formani yuborish logikasi bo'ladi
    console.log('Yuborilgan ma\'lumotlar:', formData);
  };

  return (
    <section id="contact-us" className="w-full bg-[#F5EFEB] text-[#2F4156] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Sarlavha */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Biz bilan bog'laning
          </h2>
          <p className="text-sm md:text-base text-[#2F4156]/70">
            Savollaringiz yoki takliflaringiz bormi? Quyidagi formani to'ldiring, biz siz bilan tez orada aloqaga chiqamiz.
          </p>
        </div>

        {/* Forma Konteyneri */}
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-[#2F4156]/5">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ism va Familiya Input */}
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-[#2F4156]/80 pl-1">
                  Ism va Familiya
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2F4156]/40" size={20} />
                  <input 
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-[#F5EFEB]/40 rounded-2xl text-sm font-medium text-[#2F4156] placeholder-[#2F4156]/30 outline-none border-2 border-transparent focus:border-[#F7C9D4] focus:bg-white transition-all duration-300"
                  />
                </div>
              </div>

              {/* Telefon Raqam Input */}
              <div className="flex flex-col space-y-2">
                <label className="text-sm font-bold uppercase tracking-wider text-[#2F4156]/80 pl-1">
                  Telefon Raqam
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2F4156]/40" size={20} />
                  <input 
                    type="tel"
                    required
                    placeholder="+998 (90) 123-4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full pl-12 pr-4 py-4 bg-[#F5EFEB]/40 rounded-2xl text-sm font-medium text-[#2F4156] placeholder-[#2F4156]/30 outline-none border-2 border-transparent focus:border-[#F7C9D4] focus:bg-white transition-all duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Batafsil Textarea */}
            <div className="flex flex-col space-y-2">
              <label className="text-sm font-bold uppercase tracking-wider text-[#2F4156]/80 pl-1">
                Batafsil ma'lumot
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-5 text-[#2F4156]/40" size={20} />
                <textarea 
                  rows={5}
                  required
                  placeholder="Xabaringizni shu yerga yozing..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full pl-12 pr-4 py-4 bg-[#F5EFEB]/40 rounded-2xl text-sm font-medium text-[#2F4156] placeholder-[#2F4156]/30 outline-none border-2 border-transparent focus:border-[#F7C9D4] focus:bg-white transition-all duration-300 resize-none"
                />
              </div>
            </div>

            {/* Yuborish Tugmasi */}
            <div className="pt-2 flex justify-end">
              <button 
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-10 py-4 bg-[#2F4156] text-[#F5EFEB] rounded-2xl font-bold text-sm uppercase tracking-wider shadow-lg shadow-[#2F4156]/20 hover:bg-[#2F4156]/95 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 group"
              >
                Xabarni yuborish
                <Send size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;