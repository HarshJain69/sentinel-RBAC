
"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/actions/auth.actions";
import { Shield, User, LogIn, LogOut, FilePlus, LayoutDashboard } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Header() {
  const { session, isAuthenticated, can } = useAuth();
  
  const getInitials = (email?: string) => {
    if (!email) return 'U';
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <header className="bg-card border-b">
      <nav className="container mx-auto px-4 flex justify-between items-center py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
          <Shield />
          <span>Sentinel RBAC</span>
        </Link>
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              {can('posts:create') && (
                 <Button variant="ghost" size="sm" asChild>
                    <Link href="/posts/new">
                        <FilePlus className="mr-2 h-4 w-4" /> New Post
                    </Link>
                </Button>
              )}
               {can('admin:all') && (
                 <Button variant="ghost" size="sm" asChild>
                    <Link href="/admin">
                        <LayoutDashboard className="mr-2 h-4 w-4" /> Admin
                    </Link>
                </Button>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                       <AvatarFallback>{getInitials(session?.email)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {session?.email}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        Role: {session?.role}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <form action={logout} className="w-full">
                    <button type="submit" className="w-full">
                      <DropdownMenuItem>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </DropdownMenuItem>
                    </button>
                  </form>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">
                    <LogIn className="mr-2 h-4 w-4" />
                    Login
                </Link>
              </Button>
              <Button asChild>
                <Link href="/register">Register</Link>
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
