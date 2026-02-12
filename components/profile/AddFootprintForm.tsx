"use client";

import { useActionState } from "react";
import { createFootprint } from "@/app/profile/addfootprint/actions";
import Link from "next/link";

const initialState = {
  success: false,
  message: "",
};

export default function AddFootprintForm() {
  const [state, formAction, isPending] = useActionState(createFootprint, initialState);

  return (
    <form action={formAction} className="space-y-6">

      {/* Display error message if any*/}
      {state?.message && (
        <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {state.message}
        </div>
      )}

      {/* 1. Energy Data */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-700 border-b pb-1">⚡ Energy Data</h3>
        <label className="block text-sm text-gray-600">Electricity Usage (kWh/month)</label>
        <input
          type="number"
          name="energy_usage"
          required
          placeholder="e.g. 150"
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* 2. Transportation Data */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-700 border-b pb-1">🚗 Transportation Data</h3>
        <label className="block text-sm text-gray-600">Distance Traveled (km/week)</label>
        <input
          type="number"
          name="transport"
          required
          placeholder="e.g. 200"
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* 3. Diet Data */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-700 border-b pb-1">🥗 Diet Data</h3>
        <label className="block text-sm text-gray-600">Diet Type</label>
        <select
          name="diet"
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none bg-white"
        >
          <option value="average">Average (Mixed)</option>
          <option value="meat_heavy">High Meat</option>
          <option value="vegetarian">Vegetarian</option>
          <option value="vegan">Vegan</option>
        </select>
      </div>

      {/* 4. Spending Data */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-700 border-b pb-1">💸 Spending Data</h3>
        <label className="block text-sm text-gray-600">Daily Spending ($)</label>
        <input
          type="number"
          name="spending"
          required
          placeholder="e.g. 50"
          className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Buttons */}
      <div className="pt-4 flex gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition disabled:bg-gray-400"
        >
          {isPending ? "Calculating..." : "Calculate & Save"}
        </button>

        <Link
          href="/profile"
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}