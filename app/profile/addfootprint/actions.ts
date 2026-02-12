"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createFootprint(prevState: any, formData: FormData) {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) {
    return { success: false, message: "Please log in first." };
  }

  // 1. Extracting data and converting it into numbers
  const energyMonthly = Number(formData.get("energy_usage") || 0); // kWh/month
  const transportWeekly = Number(formData.get("transport") || 0);   // km/week
  const spendingDaily = Number(formData.get("spending") || 0);      // currency/day
  const dietType = formData.get("diet");

  const payload = {
    // Convert data to fit compute_daily_footprint
    transport_data: {
      car_km: transportWeekly / 7,
      // You can add bus_km, train_km if you expand the form
    },

    energy_data: {
      electricity_kwh: energyMonthly / 30,
    },

    diet_data: {
      diet_type: dietType,
    },

    purchase_data: {
      daily_spending: spendingDaily,
    }
  };

  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${baseUrl}/calculatfootprint`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Token ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Django Error:", data);
      return { success: false, message: JSON.stringify(data) || "Data verification failed" };
    }

  } catch (error) {
    console.error("Connection Error:", error);
    return { success: false, message: "Failed to connect to the server" };
  }

  revalidatePath("/profile");
  redirect("/profile");
}