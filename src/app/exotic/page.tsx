import {prisma} from "@/lib/prisma";

// 1. TypeScript ko car ka structure batane ke liye Interface
interface CarType {
  id: number;
  name: string;
  model: string;
  price: number;
  category: string;
  image: string;
  speed: string;
  engine: string;
  description?: string | null;
}

export default async function ExoticPage() {
  // Database se sirf Exotic/Supercars fetch kar rahe hain
  const exoticCars = await prisma.car.findMany({
    where: {
      category: {
        in: ['SUPERCAR', 'EXOTIC', 'SPORTS'] 
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="min-h-screen bg-[#020202] text-white p-8 pt-24">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-b from-white to-gray-600 bg-clip-text text-transparent">
          Exotic <span className="text-blue-600 italic">Collection</span>
        </h1>
        <p className="text-gray-500 mt-4 tracking-widest uppercase text-sm font-light">
          Experience the pinnacle of automotive engineering
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {exoticCars.length === 0 ? (
          <div className="col-span-full text-center py-20 border border-white/5 bg-white/5 rounded-[40px] backdrop-blur-md">
            <p className="text-gray-400 font-mono tracking-widest">NO EXOTIC BEASTS IN THE VAULT YET.</p>
          </div>
        ) : (
          /* 2. Yahan 'car: CarType' add kar diya hai taaki Error khatam ho jaye */
          exoticCars.map((car: CarType) => (
            <div key={car.id} className="group relative overflow-hidden rounded-[40px] bg-[#0a0a0a] border border-white/10 hover:border-blue-500/30 transition-all duration-700 shadow-2xl">
              {/* Image Container */}
              <div className="relative h-[450px] w-full">
                <img 
                  src={car.image} 
                  alt={car.name}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90" />
              </div>

              {/* Info Overlay */}
              <div className="absolute bottom-0 left-0 p-10 w-full translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end">
                  <div className="max-w-[60%]">
                    <span className="text-blue-500 font-bold text-[10px] tracking-[0.3em] uppercase mb-3 block">{car.category}</span>
                    <h2 className="text-4xl md:text-5xl font-black italic uppercase leading-none mb-4">{car.name}</h2>
                    <p className="text-gray-500 font-mono text-xs tracking-wider uppercase">{car.engine} • {car.speed} • {car.model}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-white leading-none tracking-tighter">${car.price.toLocaleString()}</p>
                    <button className="mt-6 bg-white text-black px-10 py-4 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95">
                      Inquire Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}