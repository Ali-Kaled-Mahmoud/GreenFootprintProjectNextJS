"use client"

import { useState, useEffect, useActionState } from "react";
import toast from 'react-hot-toast';
import { ActionsSignin } from "./actions";
import { useRouter } from "next/navigation";

  const initialState = {
        success: false,
        message: "",
    };

const SigninForm = () => {

    const [state, formAction, isPending] = useActionState(ActionsSignin, initialState);
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (!state) return;

        if (state.success) {
            toast.success(state.message || "Account created successfully! 🌱");


            setTimeout(() => {
                router.push("/login");
            }, 7000);
        } else if (state.success === false) {
            toast.error(state.message || "Something went wrong. Please try again.");
        }
    }, [state, router]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name === "") return toast.error("Name is required!");
        if (email === "") return toast.error("Email is required!");
        if (password === "") return toast.error("Password is required!");
    };

    return (
        <form action={formAction} className="space-y-4">
            <input
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                name="password"
                type="password"
                placeholder="Enter your password"
                required
                minLength={8}
                className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-green-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                type="submit"
                onSubmit={handleSubmit}
                disabled={isPending}
                className={`w-full text-white p-4 rounded-xl font-black text-lg transition ${isPending ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
                    }`}

            >
                {isPending ? "Creating account..." : "Create Account"}
            </button>
        </form>
    );
};

export default SigninForm;