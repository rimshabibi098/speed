import {prisma} from "@/lib/prisma";
import Image from "next/image";

// 1. Pehle Car ki Type define karte hain taaki TS khush ho jaye
interface CarType {
  id: number; // Neon/Postgres mein Int hota hai
  name: string;
  model: string;
  price: number;
  category: string;
  image: string;
  speed: string;
  engine: string;
  description?: string | null;
}

export default async function InventoryPage() {
  // Database se cars fetch kar rahe hain
  const cars = await prisma.car.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 pt-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
          RIMSHA LUXURIOUS
        </h1>
        <p className="text-gray-400 mb-12 text-lg font-light tracking-wide">Explore Our Exclusive Inventory</p>

        {cars.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded-3xl bg-white/5">
            <p className="text-gray-500">Abhi tak koi car add nahi ki gayi. Database check karein!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 2. Yahan 'car: CarType' likhne se error khatam ho jayega */}
            {cars.map((car: CarType) => (
              <div 
                key={car.id} 
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 shadow-2xl"
              >
                {/* Car Image Section */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {car.category}
                  </div>
                </div>

                {/* Car Info Section */}
                <div className="p-6">
                  <h2 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {car.name}
                  </h2>
                  <div className="flex justify-between items-center mb-6 text-gray-400 text-xs font-medium border-b border-white/5 pb-4">
                    <span>{car.model}</span>
                    <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                    <span>{car.engine}</span>
                    <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                    <span>{car.speed}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-500 text-[10px] uppercase font-bold tracking-tighter">Price Starting From</p>
                      <span className="text-2xl font-black text-white">
                        ${car.price.toLocaleString()}
                      </span>
                    </div>
                    <button className="bg-white text-black px-6 py-2.5 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all shadow-lg active:scale-95 text-sm uppercase tracking-wider">
                      View Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}