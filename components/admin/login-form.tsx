"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/login/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const initialState = {
  message: ""
};

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <Card className="w-full max-w-md bg-white">
      <CardContent className="p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
          Admin login
        </p>
        <h1 className="mt-3 font-display text-4xl text-cinnamon-900">
          Sign in to Ceynavera.
        </h1>
        <form action={formAction} className="mt-6 space-y-4">
          <Input name="email" type="email" placeholder="Email address" autoComplete="email" />
          <Input name="password" type="password" placeholder="Password" autoComplete="current-password" />
          {state.message ? (
            <p className="rounded-md bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {state.message}
            </p>
          ) : null}
          <Button className="w-full" disabled={isPending}>
            {isPending ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
