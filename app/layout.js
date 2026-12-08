import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
  subsets: ["latin"], 
  weight: ["400"],
});

export const metadata = {
  title: "Portfolio - MOHIRBEK RUZMETOV",
  description: "Mohirbek Ruzmetov, full-stack developer from Uzbekistan: React web apps, REST APIs with Node.js, Hono and PostgreSQL, and Telegram bots.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} ${ovo.variable} h-full antialiased 
      leading-8 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
