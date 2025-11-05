
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { PostSchema } from "@/lib/schemas";

export type PostFormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

export async function createPost(prevState: PostFormState, formData: FormData): Promise<PostFormState> {
    try {
        const session = await getSession();
        if (!session || !can(session.role).do('posts:create')) {
            throw new Error("You are not authorized to perform this action.");
        }
        
        const result = PostSchema.safeParse(Object.fromEntries(formData.entries()));

        if (!result.success) {
            return {
                message: "Invalid form data.",
                issues: result.error.issues.map((issue) => issue.message),
            };
        }

        // Firestore logic to be added here
        console.log("Creating post:", result.data);


    } catch (e) {
        const error = e as Error;
        return { message: error.message };
    }

    revalidatePath("/");
    redirect("/");
}

export async function updatePost(prevState: PostFormState, formData: FormData): Promise<PostFormState> {
    const postId = formData.get("postId") as string;
    
    try {
        const session = await getSession();
         if (!session || !can(session.role).do('posts:update')) {
            throw new Error("You are not authorized to perform this action.");
        }
        
        const result = PostSchema.safeParse(Object.fromEntries(formData.entries()));
        if (!result.success) {
            return {
                message: "Invalid form data.",
                issues: result.error.issues.map((issue) => issue.message),
            };
        }

        // Firestore logic to be added here
        console.log("Updating post:", postId, result.data);

    
    } catch (e) {
        const error = e as Error;
        return { message: error.message };
    }
    
    revalidatePath("/");
    revalidatePath(`/posts/${postId}/edit`);
    redirect("/");
}


export async function deletePost(formData: FormData) {
    const postId = formData.get("postId") as string;
    
    try {
         const session = await getSession();
         if (!session || !can(session.role).do('posts:delete')) {
            throw new Error("You are not authorized to perform this action.");
        }
       
        // Firestore logic to be added here
        console.log("Deleting post:", postId);

    } catch (e) {
        const error = e as Error;
        // In a real app, you'd want to return this error to the UI
        console.error(error.message);
        return;
    }
    
    revalidatePath("/");
    redirect("/");
}
