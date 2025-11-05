
import { connectToDatabase } from "@/lib/db";
import { User, IUser } from "@/lib/models/user.model";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { RoleSelector } from "./_components/role-selector";
import { getSession } from "@/lib/auth";

async function getUsers() {
    await connectToDatabase();
    const users = await User.find({}).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(users)) as IUser[];
}

export default async function UsersPage() {
    const users = await getUsers();
    const session = await getSession();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">User Management</h1>
             <Card>
                <CardHeader>
                    <CardTitle>All Users</CardTitle>
                    <CardDescription>A list of all users in the system.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Joined</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(user => (
                                <TableRow key={user._id}>
                                    <TableCell className="font-medium">{user.email}</TableCell>
                                    <TableCell>
                                        <RoleSelector 
                                            userId={user._id} 
                                            currentRole={user.role} 
                                            disabled={user._id === session?.userId}
                                        />
                                    </TableCell>
                                    <TableCell>{format(new Date(user.createdAt), "PPP")}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
