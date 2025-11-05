
"use client";

import { useState, useTransition } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { updateUserRole } from '@/lib/actions/user.actions';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

type Role = 'admin' | 'editor' | 'viewer';

export function RoleSelector({ userId, currentRole, disabled }: { userId: string, currentRole: Role, disabled: boolean }) {
    const [role, setRole] = useState<Role>(currentRole);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const onRoleChange = (newRole: Role) => {
        setRole(newRole);
        startTransition(async () => {
            const result = await updateUserRole(userId, newRole);
            if (result.success) {
                toast({
                    title: "Success",
                    description: result.message,
                });
            } else {
                setRole(currentRole); // Revert on failure
                toast({
                    title: "Error",
                    description: result.message,
                    variant: "destructive",
                });
            }
        });
    };
    
    if(disabled) {
        return <Badge variant="secondary">{currentRole}</Badge>
    }

    return (
        <Select value={role} onValueChange={onRoleChange} disabled={isPending || disabled}>
            <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Select role" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
        </Select>
    );
}
