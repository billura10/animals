import React from 'react';
import { ArrowUpRight, CheckCircle, PawPrint, Search } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="w-full bg-[#F5EFEB] text-[#2F4156] overflow-hidden min-h-[calc(100vh-80px)] flex items-center">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center w-full">
                <div className="flex flex-col justify-center space-y-6 md:space-y-8 order-2 md:order-1">
          <div className="inline-flex items-center gap-2.5 bg-[#FFE1E6] text-[#2F4156] px-5 py-2 rounded-full w-fit text-sm font-semibold tracking-wide border border-[#F7C9D4]/50 shadow-sm">
            <PawPrint size={18} className="text-[#F7C9D4]" />
            Sizning orzungizdagi uy hayvoni
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-extrabold leading-[1.05] tracking-tight">
            Hayotingizni <br />
            <span className="text-[#2F4156] relative inline-block">
               quvonchga
              <span className="absolute bottom-1 left-0 w-full h-[8px] bg-[#F7C9D4] -z-10 rounded-full" />
            </span> <br />
             to'ldiring
          </h1>
          <p className="text-base sm:text-lg text-[#2F4156]/85 font-medium max-w-xl leading-relaxed">
            SaleAnimals platformasi — bu sadoqatli, sog'lom va mehribon uy hayvonlarini topish uchun ishonchli joy. Biz barcha hayvonlarning vet-ko'rikdan o'tganiga, emlanganiga va sog'lom rivojlanayotganiga kafolat beramiz. O'z kichik do'stingizni tanlash va asrab olish hech qachon bunchalik oson bo'lmagan.
          </p>
          <div className="bg-white/40 border border-[#2F4156]/10 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-10 shadow-inner">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-[#2F4156]" size={36} strokeWidth={1} />
              <div>
                <h4 className="font-bold text-base">Sog'liq Kafolati</h4>
                <p className="text-sm text-[#2F4156]/70">Barcha emlash va tibbiy ko'riklar</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
                <CheckCircle className="text-[#2F4156]" size={36} strokeWidth={1} />
              <div>
                <h4 className="font-bold text-base">Oson va Tez</h4>
                <p className="text-sm text-[#2F4156]/70">Tanlash, kelishish va asrab olish</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 pt-4">
            <button className="flex items-center justify-center gap-2.5 px-9 py-4 bg-[#2F4156] text-[#F5EFEB] rounded-full font-bold text-base tracking-wide shadow-lg shadow-[#2F4156]/30 hover:bg-[#2F4156]/95 transition-all duration-300 transform hover:-translate-y-1 active:scale-95 group">
              Mushuklarni Qidirish
              <Search size={20} className="transition-transform duration-300 group-hover:scale-110" />
            </button>
            <button className="flex items-center justify-center gap-2.5 px-9 py-4 border-2 border-[#2F4156] text-[#2F4156] rounded-full font-bold text-base tracking-wide hover:bg-[#FFE1E6]/40 transition-all duration-300 active:scale-95">
              Batafsil ma'lumot
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
        <div className="relative flex justify-center items-center order-1 md:order-2">
          <div className="absolute w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] bg-[#FFE1E6] rounded-full -z-10 animate-[bounce_8s_infinite_alternate]" />
          <div className="absolute w-[250px] h-[250px] sm:w-[380px] sm:h-[380px] bg-[#C8D9E6]/60 rounded-full -z-10 translate-x-12 translate-y-12" />
          <div className="relative w-full max-w-[440px] aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/90 transform hover:scale-[1.03] transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=800" 
              alt="Chiroyli kichkina mushukcha" 
              className="w-full h-full object-cover"
            />
                        <div className="absolute bottom-5 left-5 right-5 bg-white/70 backdrop-blur-lg p-4 rounded-3xl border border-white/30 flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F7C9D4] flex items-center justify-center font-bold text-2xl">
                  🐱
                </div>
                <div>
                  <h5 className="font-extrabold text-lg text-[#2F4156]">Mia (Mushukcha)</h5>
                  <p className="text-sm font-medium text-[#2F4156]/80">Shotlandcha lo'mboq • 2 oylik</p>
                </div>
              </div>
              <span className="text-xs font-bold uppercase bg-[#F7C9D4] text-[#2F4156] px-3 py-1.5 rounded-full">
                Yangi!
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;