import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

// Font Configuration
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ 
  subsets: ["latin"], 
  weight: ["400", "700", "900"],
  variable: "--font-montserrat" 
});

export const metadata: Metadata = {
  title: "Rimsha Luxurious Showroom | Elite Car Collection",
  description: "Pakistan's most exclusive destination for premium, exotic, and luxury automobiles. Experience elegance like never before.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${montserrat.variable} font-sans bg-[#050505] text-white antialiased overflow-x-hidden`}
      >
        {/* --- Global Background Effects --- */}
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
          {/* Top Left Glow (Rose Gold/Pink) */}
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-pink-600/10 blur-[120px] rounded-full" />
          
          {/* Bottom Right Glow (Purple) */}
          <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full" />
          
          {/* Subtle Noise Texture Overlay (Optional: creates a premium paper/metal feel) */}
          <div className="absolute inset-0 opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
        </div>

        {/* --- Main Structure --- */}
        <div className="relative flex flex-col min-h-screen">
          {/* Navbar yahan aayega */}
          {/* <Navbar /> */}

          <main className="flex-grow">
            {children}
          </main>

          {/* Footer yahan aayega */}
          {/* <Footer /> */}
        </div>

        {/* Custom Cursor ya Global Modals yahan add ho sakte hain */}
      </body>
    </html>
  );
}