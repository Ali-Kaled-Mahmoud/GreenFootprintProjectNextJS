"use client"

import { useState } from "react"
import Link from "next/link"
import { IoMdClose } from "react-icons/io";
const MobileNavbar = () => {

    const [toggle, setToggle] = useState(false);

    return (
        <div>
            <div>
                {toggle ? (<IoMdClose className="text-3xl cursor-pointer" onClick={() => setToggle(prev => !prev)} />) :
                    (<button onClick={() => setToggle(prev => !prev)} className="md:hidden p-2 text-gray-600 focus:outline-none cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>)}
            </div>
            <div className="md:hidden bg-white border-t border-gray-100 mt-4 p-4 space-y-4 top-20"
                style={{ clipPath: toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)" || "polygon(0 0, 100% 0, 100% 0, 0 0)", position: "absolute", left: 0, transition: "all .5s ease-in", zIndex: 100, width: "100%" }}>
                <Link onClick={() => setToggle(false)} href="/" className="block font-bold text-gray-700">Home</Link>
                <Link onClick={() => setToggle(false)} href="/about" className="block font-bold text-gray-700">About</Link>
                <Link onClick={() => setToggle(false)} href="/ourteam" className="block font-bold text-gray-700">Our team</Link>
                <Link onClick={() => setToggle(false)} href="/envinf" className="block font-bold text-gray-700">Environmental information</Link>
            </div>
        </div>
    )
}

export default MobileNavbar