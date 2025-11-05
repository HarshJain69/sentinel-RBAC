
"use server";

import { z } from "zod";
import { RegisterSchema, LoginSchema } from "@/lib/schemas";
import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export type AuthFormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function register(
  prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  // To be implemented in a future step
  return { message: "Registration is not yet implemented." };
}


export async function login(
  prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  // To be implemented in a future step
  return { message: "Login is not yet implemented." };
}

export async function logout() {
  await deleteSession();
  revalidatePath("/");
  redirect("/login");
}
