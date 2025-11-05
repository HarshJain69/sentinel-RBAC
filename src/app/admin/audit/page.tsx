
import { connectToDatabase } from "@/lib/db";
import { AuditLog, IAuditLog } from "@/lib/models/audit-log.model";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { User } from "@/lib/models/user.model";

async function getAuditLogs() {
    await connectToDatabase();
    // Pre-populate actor details
    await User.find();
    const logs = await AuditLog.find({}).sort({ at: -1 }).limit(50).populate('actorId').lean();
    return JSON.parse(JSON.stringify(logs)) as (Omit<IAuditLog, 'actorId'> & { actorId: { email: string, _id: string }})[];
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
