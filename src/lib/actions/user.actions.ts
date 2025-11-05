
"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { can } from "@/lib/permissions";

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

        // Firestore logic to be added here
        console.log(`Updating user ${userId} to role ${role}`);

        revalidatePath("/admin/users");
        return { success: true, message: "User role updated." };
    } catch (e) {
        const error = e as Error;
        return { success: false, message: error.message };
    }
}
