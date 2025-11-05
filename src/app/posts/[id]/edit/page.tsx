
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { Post, IPost } from "@/lib/models/post.model";
import { can } from "@/lib/permissions";
import { notFound, redirect } from "next/navigation";
import { EditPostForm } from './edit-post-form';
import { User } from "@/lib/models/user.model";

async function getPost(id: string) {
    await connectToDatabase();
    await User.find(); // preload user model
    const post = await Post.findById(id).populate('author').lean();
    if (!post) {
        return null;
    }
    return JSON.parse(JSON.stringify(post)) as IPost;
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
