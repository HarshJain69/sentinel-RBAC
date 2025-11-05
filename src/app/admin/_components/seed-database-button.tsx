
"use client";

import { useTransition } from 'react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { seedDatabase } from '../actions/seed.action';
import { Loader2 } from 'lucide-react';

export function SeedDatabaseButton() {
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleSeed = () => {
        startTransition(async () => {
            const result = await seedDatabase();
            if(result.success) {
                toast({
                    title: "Database Seeded",
                    description: result.message,
                });
            } else {
                 toast({
                    title: "Seeding Failed",
                    description: result.message,
                    variant: "destructive",
                });
            }
        });
    }

    return (
        <Button onClick={handleSeed} disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Seed Database
        </Button>
    )
}
