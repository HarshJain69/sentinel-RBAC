
"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models/user.model";
import { can } from "@/lib/permissions";
import { AuditLog } from "../models/audit-log.model";

export async function updateUserRole(userId: string, role: 'admin' | 'editor' | 'viewer') {
    try {
        const session = await getSession();
        if (!session) {
            throw new Error("Not authenticated.");
        }

        if (!can(session.role).do('users:assignRole')) {
            throw new Error("Not authorized to assign roles.");
        }
        
        if (session.userId === userId) {
            throw new Error("Admins cannot change their own role.");
        }

        await connectToDatabase();
        const userToUpdate = await User.findById(userId);

        if (!userToUpdate) {
            throw new Error("User not found.");
        }
        
        const originalUser = userToUpdate.toObject();
        userToUpdate.role = role;
        await userToUpdate.save();
        const updatedUser = userToUpdate.toObject();

        await AuditLog.create({
            actorId: session.userId,
            action: 'users:assignRole',
            targetType: 'User',
            targetId: userId,
            before: { role: originalUser.role },
            after: { role: updatedUser.role }
        });

        revalidatePath("/admin/users");
        return { success: true, message: "User role updated." };
    } catch (e) {
        const error = e as Error;
        return { success: false, message: error.message };
    }
}
