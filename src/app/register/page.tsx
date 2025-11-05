
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { register, type AuthFormState } from "@/lib/actions/auth.actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SubmitButton } from "@/components/submit-button";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function RegisterPage() {
  const initialState: AuthFormState = { message: "" };
  const [state, formAction] = useActionState(register, initialState);

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Create an account</CardTitle>
          <CardDescription>Enter your information to create an account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="m@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required />
            </div>
            {state.message && (
                <Alert variant="destructive">
                    <AlertDescription>
                        {state.message}
                    </AlertDescription>
                </Alert>
            )}
            {state.issues && (
                 <Alert variant="destructive">
                    <AlertDescription>
                        <ul>
                            {state.issues.map(issue => <li key={issue}>- {issue}</li>)}
                        </ul>
                    </AlertDescription>
                </Alert>
            )}
            <SubmitButton className="w-full">Create account</SubmitButton>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
