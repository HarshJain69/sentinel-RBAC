
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, ShieldCheck, History } from "lucide-react";
import { SeedDatabaseButton } from "./_components/seed-database-button";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/user.model";

export default async function AdminDashboardPage() {
    await connectToDatabase();
    const userCount = await User.countDocuments();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            Manage Users
                        </CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">
                            View, and update user roles.
                        </p>
                         <Button size="sm" className="mt-4" asChild>
                            <Link href="/admin/users">Go to Users</Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                           Permission Matrix
                        </CardTitle>
                        <ShieldCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">
                            Review role capabilities.
                        </p>
                         <Button size="sm" className="mt-4" asChild>
                            <Link href="/admin/permissions">View Matrix</Link>
                        </Button>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                           Audit Logs
                        </CardTitle>
                        <History className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">
                            Track important system events.
                        </p>
                         <Button size="sm" className="mt-4" asChild>
                            <Link href="/admin/audit">View Logs</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Database Seeding</CardTitle>
                    <CardDescription>Populate the database with initial sample data. This is useful for development and testing. This will create 3 users and 8 posts.</CardDescription>
                </CardHeader>
                <CardContent>
                    {userCount > 0 ? (
                        <p className="text-sm text-muted-foreground">Database already contains data. Seeding is disabled.</p>
                    ) : (
                        <SeedDatabaseButton />
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
