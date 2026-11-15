"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  type AuthFormState,
  customerForgotPasswordAction,
  customerLoginAction,
  customerResetPasswordAction,
  customerSignupAction
} from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const initialState: AuthFormState = {
  message: ""
};

type AuthFormProps = {
  redirectTo?: string;
};

function authLink(path: string, redirectTo: string) {
  return `${path}?redirectTo=${encodeURIComponent(redirectTo)}`;
}

export function SignInForm({
  redirectTo = "/checkout",
  passwordReset = false
}: AuthFormProps & { passwordReset?: boolean }) {
  const [state, formAction, isPending] = useActionState(customerLoginAction, initialState);

  return (
    <section className="container grid min-h-[calc(100vh-10rem)] place-items-center py-14">
      <Card className="w-full max-w-md bg-white">
        <CardContent className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
            Customer login
          </p>
          <h1 className="mt-3 font-display text-4xl text-cinnamon-900">
            Sign in to checkout.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Sign in so Ceynavera can save your cart, prepare your retail order,
            and keep your checkout details secure.
          </p>

          {passwordReset ? (
            <p className="mt-5 rounded-md bg-gold-100 px-4 py-3 text-sm text-cinnamon-900">
              Your password was updated. Sign in with your new password.
            </p>
          ) : null}

          <form action={formAction} className="mt-6 space-y-4">
            <input type="hidden" name="redirectTo" value={redirectTo} />
            <Input name="email" type="email" placeholder="Email address" autoComplete="email" />
            <Input
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
            />
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-cinnamon-800 hover:text-cinnamon-600"
              >
                Forgot password?
              </Link>
            </div>
            {state.message ? (
              <p className="rounded-md bg-destructive/5 px-4 py-3 text-sm text-destructive">
                {state.message}
              </p>
            ) : null}
            <Button className="w-full" disabled={isPending}>
              {isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to Ceynavera?{" "}
            <Link
              href={authLink("/signup", redirectTo)}
              className="font-semibold text-cinnamon-800 hover:text-cinnamon-600"
            >
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

export function SignUpForm({ redirectTo = "/checkout" }: AuthFormProps) {
  const [state, formAction, isPending] = useActionState(customerSignupAction, initialState);

  return (
    <section className="container grid min-h-[calc(100vh-10rem)] place-items-center py-14">
      <Card className="w-full max-w-md bg-white">
        <CardContent className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
            Create account
          </p>
          <h1 className="mt-3 font-display text-4xl text-cinnamon-900">
            Join Ceynavera.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Create a customer account to save your cart to Supabase and complete
            retail checkout securely.
          </p>

          <form action={formAction} className="mt-6 space-y-4">
            <input type="hidden" name="redirectTo" value={redirectTo} />
            <Input name="email" type="email" placeholder="Email address" autoComplete="email" />
            <Input
              name="password"
              type="password"
              placeholder="Create password"
              autoComplete="new-password"
            />
            {state.message ? (
              <p
                className={
                  state.success
                    ? "rounded-md bg-gold-100 px-4 py-3 text-sm text-cinnamon-900"
                    : "rounded-md bg-destructive/5 px-4 py-3 text-sm text-destructive"
                }
              >
                {state.message}
              </p>
            ) : null}
            <Button className="w-full" disabled={isPending}>
              {isPending ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href={authLink("/login", redirectTo)}
              className="font-semibold text-cinnamon-800 hover:text-cinnamon-600"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    customerForgotPasswordAction,
    initialState
  );

  return (
    <section className="container grid min-h-[calc(100vh-10rem)] place-items-center py-14">
      <Card className="w-full max-w-md bg-white">
        <CardContent className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
            Password recovery
          </p>
          <h1 className="mt-3 font-display text-4xl text-cinnamon-900">
            Reset your password.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Enter your customer account email and Supabase will send a secure
            password reset link.
          </p>

          <form action={formAction} className="mt-6 space-y-4">
            <Input name="email" type="email" placeholder="Email address" autoComplete="email" />
            {state.message ? (
              <p
                className={
                  state.success
                    ? "rounded-md bg-gold-100 px-4 py-3 text-sm text-cinnamon-900"
                    : "rounded-md bg-destructive/5 px-4 py-3 text-sm text-destructive"
                }
              >
                {state.message}
              </p>
            ) : null}
            <Button className="w-full" disabled={isPending}>
              {isPending ? "Sending reset link..." : "Send reset link"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Remembered it?{" "}
            <Link href="/login" className="font-semibold text-cinnamon-800 hover:text-cinnamon-600">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    customerResetPasswordAction,
    initialState
  );

  return (
    <section className="container grid min-h-[calc(100vh-10rem)] place-items-center py-14">
      <Card className="w-full max-w-md bg-white">
        <CardContent className="p-7">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
            New password
          </p>
          <h1 className="mt-3 font-display text-4xl text-cinnamon-900">
            Create a new password.
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Use a secure password for your Ceynavera customer account.
          </p>

          <form action={formAction} className="mt-6 space-y-4">
            <Input
              name="password"
              type="password"
              placeholder="New password"
              autoComplete="new-password"
            />
            <Input
              name="confirmPassword"
              type="password"
              placeholder="Confirm new password"
              autoComplete="new-password"
            />
            {state.message ? (
              <p className="rounded-md bg-destructive/5 px-4 py-3 text-sm text-destructive">
                {state.message}
              </p>
            ) : null}
            <Button className="w-full" disabled={isPending}>
              {isPending ? "Updating password..." : "Update password"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
