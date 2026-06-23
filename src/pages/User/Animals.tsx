import React, { useState } from 'react';

import { Search, SlidersHorizontal, Heart, Eye } from 'lucide-react';
const ANIMALS_DATA = [
  {
    id: 1,
    name: 'Mia',
    category: 'Mushuklar',
    breed: 'Shotlandcha lo\'mboq',
    age: '2 oylik',
    price: '$250',
    image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&q=80&w=500',
    tag: 'Yangi'
  },
  {
    id: 2,
    name: 'Milo',
    category: 'Kuchuklar',
    breed: 'Oltin Retriever',
    age: '3 oylik',
    price: '$400',
    image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=500',
    tag: 'Mashhur'
  },
  {
    id: 3,
    name: 'Lola',
    category: 'Quyonlar',
    breed: 'Angora quyoni',
    age: '4 oylik',
    price: '$80',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&q=80&w=500',
    tag: 'Tavsiya'
  },
  {
    id: 4,
    name: 'Tom',
    category: 'Mushuklar',
    breed: 'Siam mushugi',
    age: '5 oylik',
    price: '$300',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=500',
    tag: ''
  },
  {
    id: 5,
    name: 'Reks',
    category: 'Kuchuklar',
    breed: 'Nemis ovcharkasi',
    age: '6 oylik',
    price: '$450',
    image: 'https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&q=80&w=500',
    tag: 'Yangi'
  },
  {
    id: 6,
    name: 'Koko',
    category: 'To\'tiqushlar',
    breed: 'To\'lqinsimon to\'tiqush',
    age: '2 oylik',
    price: '$35',
    image: 'https://ginnes.uz/sites/default/files/inline-images/parrot-00009-1024x779.jpg',
    tag: ''
  }
];



const AnimalsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState<number[]>([]);
  
  const categories = ['All', 'Mushuklar', 'Kuchuklar', 'Quyonlar', 'To\'tiqushlar'];
  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };
  const filteredAnimals = ANIMALS_DATA.filter(animal => {
    const matchesSearch = animal.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    animal.breed.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || animal.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="animals" className="w-full bg-[#F5EFEB] text-[#2F4156] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Bizning kichik do'stlarimiz
          </h2>
          <p className="text-sm md:text-base text-[#2F4156]/70">
            O'zingizga ma'qul kelgan kategoriyani tanlang va qidiruv tizimidan foydalanib orzungizdagi uy hayvonini tezda toping.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl shadow-sm border border-[#2F4156]/5 mb-12">
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2F4156]/40" size={20} />
            <input 
              type="text"
              placeholder="Ismi yoki zotini kiriting... (masalan: Mia, Retriever)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-[#F5EFEB]/50 rounded-2xl text-sm font-medium text-[#2F4156] placeholder-[#2F4156]/40 outline-none border border-transparent focus:border-[#F7C9D4] focus:bg-white transition-all duration-300"
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#2F4156]/60 whitespace-nowrap pl-2">
              <SlidersHorizontal size={16} />
              Filter:
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-56 px-4 py-3.5 bg-[#F5EFEB]/50 rounded-2xl text-sm font-semibold text-[#2F4156] outline-none border border-transparent focus:border-[#F7C9D4] focus:bg-white cursor-pointer appearance-none transition-all duration-300"
              style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%232F4156' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center', backgroundSize: '16px' }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'Barcha hayvonlar' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
        {filteredAnimals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAnimals.map((animal) => (
              <div 
                key={animal.id}
                className="group bg-white rounded-[2rem] overflow-hidden border border-[#2F4156]/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#C8D9E6]/30">
                  <img 
                    src={animal.image} 
                    alt={animal.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {animal.tag && (
                    <span className="absolute top-4 left-4 bg-[#2F4156] text-[#F5EFEB] text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-md">
                      {animal.tag}
                    </span>
                  )}
                  <button 
                    onClick={() => toggleFavorite(animal.id)}
                    className="absolute top-4 right-4 p-2.5 bg-white/80 backdrop-blur-md rounded-full shadow-md text-[#2F4156] hover:bg-white transition-colors duration-300"
                  >
                    <Heart 
                      size={18} 
                      className={`transition-colors duration-300 ${favorites.includes(animal.id) ? 'fill-red-500 text-red-500' : 'text-[#2F4156]'}`} 
                    />
                  </button>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-[#F7C9D4] uppercase tracking-widest">
                        {animal.category}
                      </span>
                      <span className="text-xs font-medium text-[#2F4156]/60 bg-[#F5EFEB] px-2.5 py-1 rounded-md">
                        {animal.age}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-serif font-bold text-[#2F4156] mb-1">
                      {animal.name}
                    </h3>
                    
                    <p className="text-sm text-[#2F4156]/70 font-medium">
                      Zoti: {animal.breed}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#F5EFEB]">
                    <div>
                      <p className="text-xs text-[#2F4156]/50 font-medium uppercase tracking-wider">Narxi</p>
                      <p className="text-lg font-extrabold text-[#2F4156]">{animal.price}</p>
                    </div>

                    <button onClick={ () => (`/animals/${animal.id}`)} className="flex items-center gap-2 px-5 py-2.5 bg-[#C8D9E6]/40 hover:bg-[#2F4156] text-[#2F4156] hover:text-[#F5EFEB] font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 active:scale-95">
                      <Eye size={14} />
                      Ko'rish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white/50 rounded-[2rem] border border-[#2F4156]/5">
            <p className="text-lg font-medium text-[#2F4156]/60">
              Hech qanday uy hayvoni topilmadi. Qidiruv so'zini yoki kategoriyani o'zgartirib ko'ring.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};

export default AnimalsPage;