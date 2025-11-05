
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { Post, IPost } from "@/lib/models/post.model";
import { can } from "@/lib/permissions";
import { PostSchema } from "@/lib/schemas";
import { User } from "../models/user.model";
import { AuditLog } from "../models/audit-log.model";

export type PostFormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

async function checkPermission(action: 'posts:create' | 'posts:update' | 'posts:delete', postId?: string) {
    const session = await getSession();
    if (!session) {
        throw new Error("You must be logged in to perform this action.");
    }
  
    if (postId) {
        await User.find(); // Ensure User model is loaded for populate
        const post = await Post.findById(postId).populate('author').lean();
        if (!post) {
            throw new Error("Post not found.");
        }
        if (!can(session.role).do(action, { post, userId: session.userId })) {
            throw new Error("You are not authorized to perform this action.");
        }
        return { session, post };
    }
    
    if (!can(session.role).do(action)) {
        throw new Error("You are not authorized to perform this action.");
    }

    return { session, post: null };
}

export async function createPost(prevState: PostFormState, formData: FormData): Promise<PostFormState> {
    try {
        const { session } = await checkPermission('posts:create');
        const result = PostSchema.safeParse(Object.fromEntries(formData.entries()));

        if (!result.success) {
            return {
                message: "Invalid form data.",
                issues: result.error.issues.map((issue) => issue.message),
            };
        }

        await connectToDatabase();
        const newPost = new Post({
            ...result.data,
            author: session.userId,
        });

        await newPost.save();
        await AuditLog.create({ actorId: session.userId, action: 'posts:create', targetType: 'Post', targetId: newPost._id, after: newPost.toObject() });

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
        const { session, post: originalPost } = await checkPermission('posts:update', postId);
        
        const result = PostSchema.safeParse(Object.fromEntries(formData.entries()));
        if (!result.success) {
            return {
                message: "Invalid form data.",
                issues: result.error.issues.map((issue) => issue.message),
            };
        }

        await connectToDatabase();
        const updatedPost = await Post.findByIdAndUpdate(postId, result.data, { new: true });

        if(!updatedPost) {
            return { message: "Post not found." };
        }
        await AuditLog.create({ actorId: session.userId, action: 'posts:update', targetType: 'Post', targetId: updatedPost._id, before: originalPost, after: updatedPost.toObject() });
    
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
        const { session, post: originalPost } = await checkPermission('posts:delete', postId);
        await connectToDatabase();
        await Post.findByIdAndDelete(postId);
        await AuditLog.create({ actorId: session.userId, action: 'posts:delete', targetType: 'Post', targetId: postId, before: originalPost });

    } catch (e) {
        const error = e as Error;
        // In a real app, you'd want to return this error to the UI
        console.error(error.message);
        return;
    }
    
    revalidatePath("/");
    redirect("/");
}
