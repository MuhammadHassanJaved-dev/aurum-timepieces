import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Sections";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import LoadingScreen from "@/components/ui/LoadingScreen";

const inter = Inter({ subsets:["latin"], variable:"--font-inter", display:"swap" });
const cormorant = Cormorant_Garamond({ subsets:["latin"], weight:["300","400","500","600","700"], style:["normal","italic"], variable:"--font-cormorant", display:"swap" });
const playfair = Playfair_Display({ subsets:["latin"], weight:["400","500","600","700","800","900"], style:["normal","italic"], variable:"--font-playfair", display:"swap" });

export const metadata: Metadata = {
  title: "AURUM — Luxury Timepieces | Time Redefined",
  description: "Discover AURUM exclusive collection of luxury Swiss timepieces. Crafted for those who appreciate perfection.",
  keywords: "luxury watches, Swiss timepieces, premium watches, AURUM, haute horlogerie",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${playfair.variable}`}>
      <body className="overflow-x-hidden" style={{background:"#050505",color:"#fff"}}>
        <LoadingScreen/>
        <CustomCursor/>
        <SmoothScroll>
          <Navbar/>
          <main>{children}</main>
          <Footer/>
        </SmoothScroll>
      </body>
    </html>
  );
}
