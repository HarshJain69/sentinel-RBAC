
import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters long." }),
});

export const LoginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export const PostSchema = z.object({
    title: z.string().min(3, { message: "Title must be at least 3 characters long."}),
    body: z.string().min(10, { message: "Body must be at least 10 characters long."}),
    status: z.enum(['draft', 'published']),
});
