
"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { Post } from "@/lib/models/post.model";
import { User } from "@/lib/models/user.model";
import { can } from "@/lib/permissions";

export async function seedDatabase() {
    try {
        const session = await getSession();
        if (!session || !can(session.role).do('admin:all')) {
            throw new Error("Not authorized");
        }
        
        await connectToDatabase();
        
        const userCount = await User.countDocuments();
        if (userCount > 0) {
            return { success: false, message: "Database is not empty. Seeding aborted." };
        }

        const usersData = [
            { email: 'admin@demo.com', password: 'Admin@123', role: 'admin' },
            { email: 'editor@demo.com', password: 'Editor@123', role: 'editor' },
            { email: 'viewer@demo.com', password: 'Viewer@123', role: 'viewer' },
        ];
        const createdUsers = await User.insertMany(usersData);
        
        const adminUser = createdUsers.find(u => u.role === 'admin');
        const editorUser = createdUsers.find(u => u.role === 'editor');
        
        if (!adminUser || !editorUser) {
            throw new Error("Failed to create seed users properly.");
        }

        const postsData = [
            { title: "Admin's First Post", body: "This is a post created by the admin user. It can be about system updates.", author: adminUser._id, status: 'published' },
            { title: "Editor's Musings", body: "An editor's thoughts on content strategy. This post is published for all to see.", author: editorUser._id, status: 'published' },
            { title: "Editor's Draft", body: "This is a draft by the editor, it should only be visible to the editor and admins.", author: editorUser._id, status: 'draft' },
            { title: "The Power of RBAC", body: "A technical deep-dive into Role-Based Access Control, published by the admin.", author: adminUser._id, status: 'published' },
            { title: "A Look at Modern Frontend", body: "Exploring the latest trends in frontend development, from the editor.", author: editorUser._id, status: 'published' },
            { title: "Planning for Q4", body: "This is a draft for Q4 planning, authored by the admin.", author: adminUser._id, status: 'draft' },
            { title: "Thoughts on UX Design", body: "The editor shares some insights on creating better user experiences.", author: editorUser._id, status: 'published' },
            { title: "My Next Big Idea", body: "A secret draft by the editor for a new series of articles.", author: editorUser._id, status: 'draft' },
        ];

        await Post.insertMany(postsData);

        revalidatePath('/');
        revalidatePath('/admin');
        return { success: true, message: "Successfully seeded the database." };

    } catch(e) {
        const error = e as Error;
        return { success: false, message: error.message };
    }
}
