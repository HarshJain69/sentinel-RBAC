
import { getSession } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { redirect } from "next/navigation";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "./_components/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session || !can(session.role).do("admin:all")) {
    redirect("/");
  }

  return (
    <SidebarProvider>
      <div className="md:flex">
         <Sidebar collapsible="icon" className="hidden md:block">
            <AdminSidebar />
        </Sidebar>
        <div className="flex-1">
            <SidebarInset>
                <div className="p-4 md:p-6">{children}</div>
            </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
