"use server"

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function ActionsLogin(formData: FormData) {
    const user = {
        username: formData.get("name"),
        password: formData.get("password"),
    };

    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await fetch(`${baseUrl}/api-token-auth`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });

    if (!response.ok) {
        throw new Error("Login Failed");
    }
    const result = await response.json();

    if (result.token) {
        const cookieStore = await cookies();

        cookieStore.set("session_token", result.token, {
            httpOnly: true, 
            secure: process.env.NODE_ENV === "production", 
            sameSite: "lax", 
            path: "/", 
            maxAge: 60 * 60 * 24 * 7, 
        });
        redirect("/")
    }
}
