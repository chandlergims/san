import Navbar from "./components/Navbar";
import Clock from "./components/Clock";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#2c001e' }}>
      <Clock />

      <Navbar />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="flex flex-col items-center gap-12">
          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/Arena (26).png"
              alt="Logo"
              width={200}
              height={200}
              className="object-contain"
              priority
            />
          </div>
          
          {/* Navigation Links */}
          <div className="flex items-center gap-4 font-mono text-sm">
            <span className="text-green-400">$</span>
            <Link 
              href="/diary" 
              className="text-green-400 hover:text-green-300 hover:bg-green-900/20 px-2 py-1 rounded transition-all duration-200"
            >
              diary
            </Link>
            <span className="text-green-600">|</span>
            <Link 
              href="/illustrations" 
              className="text-green-400 hover:text-green-300 hover:bg-green-900/20 px-2 py-1 rounded transition-all duration-200"
            >
              illustrations
            </Link>
            <span className="text-green-600">|</span>
            <Link 
              href="/random-thoughts" 
              className="text-green-400 hover:text-green-300 hover:bg-green-900/20 px-2 py-1 rounded transition-all duration-200"
            >
              random_thoughts
            </Link>
            <span className="text-green-600">|</span>
            <Link 
              href="/live-feed" 
              className="text-green-400 hover:text-green-300 hover:bg-green-900/20 px-2 py-1 rounded transition-all duration-200"
            >
              live_feed
            </Link>
            <span className="terminal-cursor text-green-400">|</span>
          </div>
        </div>
      </div>
    </div>
  );
}
