"use client"

import { useState } from "react";
import { toast } from 'react-toastify';
import { ActionsLogin } from "./actions";
const LoginForm = () => {

    const [username, setName] = useState("");
    const [password, setPassword] = useState("");

    const formSubmitHandler = (e: React.FormEvent) => {
        e.preventDefault();

        if (username === "") return toast.error("UserName is required")
        if (password === "") return toast.error("Password is required")
    }
    return (
        <form action={ActionsLogin} className="space-y-4">
            <input
                type="text"
                name="name"
                placeholder="Enter yor name"
                required
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500"
                value={username}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="password"
                name="password"
                placeholder="Enter your password"
                required
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" onSubmit={formSubmitHandler} className="w-full bg-green-600 text-white p-4 rounded-xl font-black text-lg hover:bg-green-700 transition">Login</button>
        </form>
    )
}

export default LoginForm