
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Shield, CheckCircle } from "lucide-react";
import { can } from "@/lib/permissions";

const allActions = [
    'posts:create', 'posts:read', 'posts:update', 'posts:delete',
    'users:read', 'users:update', 'users:assignRole'
];

export default async function ProfilePage() {
    const session = await getSession();

    if (!session) {
        redirect("/login");
    }

    const userPermissions = allActions.filter(action => can(session.role).do(action as any));

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold font-headline">My Profile</h1>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <User />
                        <span>User Information</span>
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Email</span>
                        <span>{session.email}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Role</span>
                        <Badge className="capitalize">{session.role}</Badge>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Shield />
                        <span>Effective Permissions</span>
                    </CardTitle>
                    <CardDescription>
                        Based on your '{session.role}' role, you can perform the following actions.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2">
                        {userPermissions.map(permission => (
                            <li key={permission} className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span className="font-code text-sm">{permission}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
