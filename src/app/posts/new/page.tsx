
"use client";

import { useFormState } from "react-dom";
import { createPost, PostFormState } from "@/lib/actions/post.actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SubmitButton } from "@/components/submit-button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewPostPage() {
    const initialState: PostFormState = { message: "" };
    const [state, formAction] = useFormState(createPost, initialState);

    return (
        <div className="max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Create a New Post</CardTitle>
                    <CardDescription>Fill out the details below to create a new post.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" name="title" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="body">Body</Label>
                            <Textarea id="body" name="body" required rows={10} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                             <Select name="status" defaultValue="draft">
                                <SelectTrigger>
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="draft">Draft</SelectItem>
                                    <SelectItem value="published">Published</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        {state.message && (
                            <Alert variant="destructive">
                                <AlertDescription>
                                    {state.message}
                                </AlertDescription>
                            </Alert>
                        )}
                        <div className="flex justify-end gap-4">
                             <Button variant="outline" asChild>
                                <Link href="/">Cancel</Link>
                            </Button>
                            <SubmitButton>Create Post</SubmitButton>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
