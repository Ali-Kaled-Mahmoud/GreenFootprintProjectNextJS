"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

export async function deleteFootprint(id: number) {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${baseUrl}/carbonfootprints/${id}/`, {
    method: "DELETE",
    headers: {
      "Authorization": `Token ${token}`,
    },
  });

  if (res.ok) {
    revalidatePath("/profile");
  }
  
}