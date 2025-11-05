
import { getSession } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { can } from "@/lib/permissions";
import { deletePost } from "@/lib/actions/post.actions";
import { SubmitButton } from "@/components/submit-button";
import Image from "next/image";
import { placeholderImages } from "@/lib/placeholder-images";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

// Placeholder for Post data structure
export interface IPost {
  _id: string;
  title: string;
  body: string;
  author: { email: string; _id: string; };
  authorId: string;
  status: 'draft' | 'published';
  createdAt: Date;
  updatedAt: Date;
}


async function getPosts(userId?: string, role?: string): Promise<IPost[]> {
  // This will be replaced with Firestore data fetching
  const mockPosts: IPost[] = [
    { _id: '1', title: "Admin's First Post", body: "This is a post created by the admin user.", author: { _id: 'mock-admin-id', email: 'admin@example.com'}, authorId: 'mock-admin-id', status: 'published', createdAt: new Date(), updatedAt: new Date() },
    { _id: '2', title: "Editor's Musings", body: "An editor's thoughts on content strategy.", author: { _id: 'mock-editor-id', email: 'editor@example.com'}, authorId: 'mock-editor-id', status: 'published', createdAt: new Date(), updatedAt: new Date() },
    { _id: '3', title: "Editor's Draft", body: "This is a draft by the editor.", author: { _id: 'mock-editor-id', email: 'editor@example.com'}, authorId: 'mock-editor-id', status: 'draft', createdAt: new Date(), updatedAt: new Date() },
  ];
  return mockPosts;
}

export default async function Home() {
  const session = await getSession();
  const posts = await getPosts(session?.userId, session?.role);
  const userCanCreate = session && can(session.role).do('posts:create');

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold font-headline">Posts</h1>
        {userCanCreate && (
          <Button asChild>
            <Link href="/posts/new">Create Post</Link>
          </Button>
        )}
      </div>

      {posts.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">No posts found. {userCanCreate ? "Why not create one?" : ""}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => {
            const placeholder = placeholderImages[index % placeholderImages.length];
            const canUpdate = session && can(session.role).do('posts:update', { post, userId: session.userId });
            const canDelete = session && can(session.role).do('posts:delete', { post, userId: session.userId });
            const isOwner = session && post.author._id.toString() === session.userId;

            return (
              <Card key={post._id} className="flex flex-col">
                <CardHeader>
                  <div className="relative h-48 w-full mb-4">
                    {placeholder && (
                        <Image
                        src={placeholder.imageUrl}
                        alt={placeholder.description}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="rounded-t-lg object-cover"
                        data-ai-hint={placeholder.imageHint}
                        />
                    )}
                  </div>
                  <CardTitle className="font-headline">{post.title}</CardTitle>
                  <CardDescription>By {post.author.email}</CardDescription>
                  <div className="flex gap-2 pt-2">
                    <Badge variant={post.status === 'published' ? 'default' : 'secondary'}>
                      {post.status}
                    </Badge>
                    {isOwner && <Badge variant="outline">Owned</Badge>}
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="line-clamp-3 text-sm">{post.body}</p>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  {canUpdate && (
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/posts/${post._id}/edit`}>Edit</Link>
                    </Button>
                  )}
                  {canDelete && (
                    <form action={deletePost}>
                      <input type="hidden" name="postId" value={post._id} />
                      <SubmitButton variant="destructive" size="sm">Delete</SubmitButton>
                    </form>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
