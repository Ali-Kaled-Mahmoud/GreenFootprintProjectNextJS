
import Link from "next/link"
import style from "./Header.module.css"
import MobileNavbar from "./MobileNavbar";
import { cookies } from "next/headers";
import LogoutButton from "./LogoutButton";

const Navbar = async () => {

    const cookieStore = await cookies();
    const token = cookieStore.get("session_token")?.value;

    return (
        <nav className="p-5 sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/">
                    <h1 className="text-2xl font-black text-green-700 tracking-tighter flex items-center gap-2 cursor-pointer">
                        <span className="bg-green-100 p-2 rounded-lg">🌿</span> Green Footprint
                    </h1>
                </Link>

                <div className="hidden md:flex gap-8 items-center">
                    <Link href="/" className={style.navlink}>Home</Link>
                    <Link href="/about" className={style.navlink}>About</Link>
                    <Link href="/ourteam" className={style.navlink}>Our team</Link>
                    <Link href="/envinf" className={style.navlink}>Environmental information</Link>
                </div>
                <div className="flex items-center gap-2">
                    {
                        token ? (<>
                            <Link href="/profile" className="px-4 py-2 text-green-700 font-bold text-sm md:text-base hover:text-green-500">Your profile</Link>
                            <LogoutButton />
                        </>) : (<>
                            <Link href="/login" className="px-4 py-2 text-green-700 font-bold text-sm md:text-base hover:text-green-500">Login</Link>
                            <Link href="/signin" className="px-4 py-2 bg-green-600 text-white font-black rounded-xl text-sm md:text-base hover:bg-green-700 transition">Signup</Link>
                        </>)}
                </div>
                <MobileNavbar />
            </div>

        </nav>
    )
}

export default Navbar