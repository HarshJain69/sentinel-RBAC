
"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { can } from "@/lib/permissions";

export async function seedDatabase() {
    try {
        const session = await getSession();
        if (!session || !can(session.role).do('admin:all')) {
            throw new Error("Not authorized");
        }
        
        // This will be replaced with Firestore seeding logic
        console.log("Seeding database...");
        
        revalidatePath('/');
        revalidatePath('/admin');
        return { success: true, message: "Successfully seeded the database." };

    } catch(e) {
        const error = e as Error;
        return { success: false, message: error.message };
    }
}
