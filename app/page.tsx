"use client"

import Link from "next/link"

const HomePage = () => {
    return (
        <section className="animate__animated animate__fadeIn py-16">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
                <div className="md:w-1/2 space-y-6 text-left">
                    <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold text-sm">Your future starts here 🌎</span>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-800 leading-tight">Make your footprint on the earth green</h2>
                    <p className="text-xl text-gray-600 leading-relaxed">Green Footprint is your gateway to understanding your impact on the planet and transforming your environmental awareness into real and tangible actions.</p>
                    <div className="flex gap-4">
                        <Link href='/signin' className="bg-green-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-green-700 shadow-xl transition cursor-pointer">Start Now 🚀</Link>
                        <Link href='/envinf' className="bg-white border-2 border-green-600 text-green-600 px-8 py-4 rounded-2xl font-black text-lg hover:bg-green-100 transition cursor-pointer">Learn more</Link>
                    </div>
                </div>
                <div className="md:w-1/2">
                    <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800" className="rounded-[3rem] shadow-2xl w-full" alt="Nature" />
                </div>
            </div>
        </section>
    )
}

export default HomePage