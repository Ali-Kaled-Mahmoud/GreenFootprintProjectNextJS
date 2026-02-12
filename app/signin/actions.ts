"use server"

import * as z from 'zod'

const SignInSchema = z.object({
  username: z
    .string()
    .min(2, 'Name must be at least 2 characters long.')
    .trim(),
  email: z.email('Please enter a valid email.').trim(),
  password: z
    .string()
    .min(8, 'Be at least 8 characters long')
    .regex(/[a-zA-Z]/, 'Contain at least one letter.')
    .regex(/[0-9]/, 'Contain at least one number.')
    .trim(),
});

export async function ActionsSignin(prevState: any,formData: FormData) {
  const email = formData.get("email")?.toString();
  const username = formData.get("name")?.toString();
  const password = formData.get("password")?.toString();

  const validationResult = SignInSchema.safeParse({ email, username, password });

  if (!validationResult.success) {
    return { success: false, message: "The password should Be at least 8 characters long.\nContain at least one letter.\nContain at least one number." }
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const response = await fetch(`${baseUrl}/users/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, username, password }),
  });

  if (!response.ok) {
    return { success: false, message: "Failed to create account." }
  }
  return { success: true, message: "Account created successfully! 🌱" }
}