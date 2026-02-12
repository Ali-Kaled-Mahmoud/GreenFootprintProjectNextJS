// components/LogoutButton.tsx
"use client";
import { logoutAction } from "./actions";

export default function LogoutButton() {
  return (
    <button 
      onClick={() => logoutAction()}
      className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded transition text-white text-xl cursor-pointer"
    >
     Logout
    </button>
  );
}