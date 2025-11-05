
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

interface IAuditLog {
  _id: string;
  actorId: { email: string, _id: string };
  action: string;
  targetType: string;
  targetId: string;
  at: string;
}

async function getAuditLogs(): Promise<IAuditLog[]> {
    // To be replaced with Firestore logic
    return [
        { _id: '1', at: new Date().toISOString(), actorId: { _id: 'mock-admin-id', email: 'admin@example.com'}, action: 'posts:create', targetType: 'Post', targetId: '1'},
        { _id: '2', at: new Date().toISOString(), actorId: { _id: 'mock-editor-id', email: 'editor@example.com'}, action: 'posts:create', targetType: 'Post', targetId: '2'},
    ];
}

export default async function AuditLogPage() {
    const logs = await getAuditLogs();

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold font-headline">Audit Log</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Recent System Events</CardTitle>
                    <CardDescription>A log of important actions performed in the system.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Actor</TableHead>
                                <TableHead>Action</TableHead>
                                <TableHead>Target</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {logs.map(log => (
                                <TableRow key={log._id}>
                                    <TableCell>{format(new Date(log.at), "Pp")}</TableCell>
                                    <TableCell>{log.actorId?.email || 'System'}</TableCell>
                                    <TableCell><Badge variant="outline" className="font-code">{log.action}</Badge></TableCell>
                                    <TableCell className="font-code text-xs">{log.targetType}: {log.targetId}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
