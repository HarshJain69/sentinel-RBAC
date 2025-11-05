
"use server";

import { z } from "zod";
import { User, IUser } from "@/lib/models/user.model";
import { connectToDatabase } from "@/lib/db";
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
  const result = RegisterSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!result.success) {
    return {
      message: "Invalid form data",
      issues: result.error.issues.map((issue) => issue.message),
    };
  }

  const { email, password } = result.data;

  try {
    await connectToDatabase();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { message: "User with this email already exists" };
    }

    // Default role is 'viewer'
    const newUser = new User({
      email,
      password,
      role: 'viewer',
    });

    await newUser.save();
    
    await createSession(newUser._id.toString(), newUser.role);
    
  } catch (error) {
    console.error(error);
    return { message: "An unexpected error occurred. Please try again." };
  }
  
  revalidatePath("/");
  redirect("/");
}


export async function login(
  prevState: AuthFormState,
  formData: FormData
): Promise<AuthFormState> {
  const result = LoginSchema.safeParse(Object.fromEntries(formData.entries()));
  
  if (!result.success) {
    return {
      message: "Invalid form data",
      issues: result.error.issues.map((issue) => issue.message),
    };
  }

  const { email, password } = result.data;

  try {
    await connectToDatabase();

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return { message: "Invalid email or password" };
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return { message: "Invalid email or password" };
    }

    await createSession(user._id.toString(), user.role);

  } catch (error) {
    console.error(error);
    return { message: "An unexpected error occurred. Please try again." };
  }

  revalidatePath("/");
  redirect("/");
}

export async function logout() {
  await deleteSession();
  revalidatePath("/");
  redirect("/login");
}
