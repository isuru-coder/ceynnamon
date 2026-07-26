"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

type AuthStatusUser = Pick<User, "id" | "email">;

function accountLabel(user: AuthStatusUser) {
  return user.email ?? "Account";
}

function profileInitials(user: AuthStatusUser) {
  const source = accountLabel(user).split("@")[0] ?? "CU";
  return source.slice(0, 2).toUpperCase();
}

export function AuthStatus({ initialUser }: { initialUser: AuthStatusUser | null }) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => createClient(), []);
  const menuRef = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState<AuthStatusUser | null>(initialUser);
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadUser() {
      const {
        data: { user: currentUser }
      } = await supabase.auth.getUser();

      if (isMounted) {
        setUser(currentUser ? { id: currentUser.id, email: currentUser.email } : null);
        setIsLoading(false);
      }
    }

    void loadUser();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email } : null);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [router, supabase]);

  useEffect(() => {
    function closeMenu(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    if (isMenuOpen) {
      document.addEventListener("mousedown", closeMenu);
    }

    return () => {
      document.removeEventListener("mousedown", closeMenu);
    };
  }, [isMenuOpen]);

  async function signOut() {
    setIsSigningOut(true);
    await supabase.auth.signOut();
    setUser(null);
    setIsMenuOpen(false);
    setIsSigningOut(false);

    if (pathname.startsWith("/checkout") || pathname.startsWith("/reset-password")) {
      router.push("/login");
      return;
    }

    router.refresh();
  }

  if (isLoading) {
    return (
      <div
        aria-label="Checking account"
        className="hidden h-10 w-28 animate-pulse rounded-md bg-cinnamon-50 md:block"
      />
    );
  }

  if (!user) {
    return (
      <>
        <Button asChild variant="ghost" size="icon" aria-label="Sign in" className="md:hidden">
          <Link href="/login">
            <UserRound className="h-5 w-5" />
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
          <Link href="/login">
            <UserRound className="mr-2 h-4 w-4" />
            Sign in
          </Link>
        </Button>
      </>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-label="Open account menu"
        aria-expanded={isMenuOpen}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300 bg-cinnamon-800 text-sm font-semibold text-white shadow-sm transition hover:bg-cinnamon-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        title={accountLabel(user)}
        onClick={() => setIsMenuOpen((current) => !current)}
      >
        {profileInitials(user)}
      </button>

      {isMenuOpen ? (
        <div className="absolute right-0 top-12 z-50 w-56 rounded-md border border-cinnamon-100 bg-white p-2 shadow-premium">
          <p className="truncate px-3 py-2 text-sm font-medium text-cinnamon-900">
            {accountLabel(user)}
          </p>
          <div className="my-1 border-t" />
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-cinnamon-900"
            disabled={isSigningOut}
            onClick={signOut}
          >
            <LogOut className="h-4 w-4" />
            {isSigningOut ? "Signing out..." : "Logout"}
          </button>
        </div>
      ) : null}
    </div>
  );
}
