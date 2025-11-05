
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";

// In a real app, this would be dynamically generated or from a config file
const allActions = [
    'posts:create',
    'posts:read',
    'posts:update (own)',
    'posts:update (any)',
    'posts:delete (own)',
    'posts:delete (any)',
    'users:read',
    'users:update',
    'users:assignRole',
];

const roles = ['admin', 'editor', 'viewer'];

const permissionsMatrix = {
    admin: {
        'posts:create': true,
        'posts:read': true,
        'posts:update (own)': true,
        'posts:update (any)': true,
        'posts:delete (own)': true,
        'posts:delete (any)': true,
        'users:read': true,
        'users:update': true,
        'users:assignRole': true,
    },
    editor: {
        'posts:create': true,
        'posts:read': true,
        'posts:update (own)': true,
        'posts:update (any)': false,
        'posts:delete (own)': true,
        'posts:delete (any)': false,
        'users:read': false,
        'users:update': false,
        'users:assignRole': false,
    },
    viewer: {
        'posts:create': false,
        'posts:read': true,
        'posts:update (own)': false,
        'posts:update (any)': false,
        'posts:delete (own)': false,
        'posts:delete (any)': false,
        'users:read': false,
        'users:update': false,
        'users:assignRole': false,
    }
};

export default function PermissionsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Permission Matrix</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Role-Based Access Control</CardTitle>
                    <CardDescription>This matrix shows the permissions for each user role.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Action</TableHead>
                                {roles.map(role => (
                                    <TableHead key={role} className="text-center capitalize">{role}</TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allActions.map(action => (
                                <TableRow key={action}>
                                    <TableCell className="font-medium font-code">{action}</TableCell>
                                    {roles.map(role => (
                                        <TableCell key={`${role}-${action}`} className="text-center">
                                            {permissionsMatrix[role as keyof typeof permissionsMatrix][action as keyof typeof permissionsMatrix['admin']] ? (
                                                <Check className="h-5 w-5 text-green-500 mx-auto" />
                                            ) : (
                                                <X className="h-5 w-5 text-red-500 mx-auto" />
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
