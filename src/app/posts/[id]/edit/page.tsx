
import { getSession } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { notFound, redirect } from "next/navigation";
import { EditPostForm } from "../edit-post-form";
import type { IPost } from "../../page";

async function getPost(id: string): Promise<IPost | null> {
    // This will be replaced with Firestore data fetching
    if (id === '1') {
        return { _id: '1', title: "Admin's First Post", body: "This is a post created by the admin user.", author: { _id: 'mock-admin-id', email: 'admin@example.com'}, authorId: 'mock-admin-id', status: 'published', createdAt: new Date(), updatedAt: new Date() };
    }
     if (id === '2') {
        return { _id: '2', title: "Editor's Musings", body: "An editor's thoughts on content strategy.", author: { _id: 'mock-editor-id', email: 'editor@example.com'}, authorId: 'mock-editor-id', status: 'published', createdAt: new Date(), updatedAt: new Date() };
    }
    if (id === '3') {
        return { _id: '3', title: "Editor's Draft", body: "This is a draft by the editor.", author: { _id: 'mock-editor-id', email: 'editor@example.com'}, authorId: 'mock-editor-id', status: 'draft', createdAt: new Date(), updatedAt: new Date() };
    }
    return null;
}


export default async function EditPostPage({ params }: { params: { id: string } }) {
    const session = await getSession();
    if (!session) {
        redirect('/login');
    }

    const post = await getPost(params.id);

    if (!post) {
        notFound();
    }
    
    if (!can(session.role).do('posts:update', { post, userId: session.userId })) {
        // In a real app, you might show a 403 page
        redirect('/');
    }

    return <EditPostForm post={post} />;
}
