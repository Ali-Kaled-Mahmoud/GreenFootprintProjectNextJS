"use client"

import Link from "next/link"

const Footer = () => {
    return (

        <footer className="text-white py-12 bg-green-800">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-12">
                    <div className="space-y-4">
                        <h2 className="text-2xl font-black">Green Footprint 🌿</h2>
                        <p className="text-green-100/60 leading-relaxed">A leading platform that empowers individuals to measure their environmental impact and achieve personal sustainability goals.</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-6 underline">More links</h4>
                        <ul className="space-y-3 text-green-100/60 font-bold">
                            <li><span className="cursor-pointer hover:text-white transition"><Link href="/">Home</Link> </span></li>
                            <li><span className="cursor-pointer hover:text-white transition"><Link href="/about">About</Link> </span></li>
                            <li><span className="cursor-pointer hover:text-white transition"><Link href="/envinf">Environmental information</Link></span></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-6 underline">Countact us</h4>
                        <p className="text-green-100/60 mb-4">Green_Footprint@gmail.com</p>
                        <p className="text-green-100/60"></p>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 text-center text-green-100/30 text-sm italic">
                    &copy; Green Footprint, All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer