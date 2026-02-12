import type { Metadata } from "next";
import { ToastContainer } from 'react-toastify';
import "./globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export const metadata: Metadata = {
  title: "Green Footprint",
  description: "Empowering individuals to measure and reduce their carbon footprint through data-driven insights and sustainable suggestions.",
};

export default function RootLayout({children,}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en" dir="ltr">
      <body className={"flex flex-col min-h-screen"}>
        <Header/>
        <ToastContainer theme="coloerd" position="top-center"/>
        <main className="">
          {children}
        </main>
        <Footer/>
      </body>
    </html>
  );
}
