"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useMemo } from "react";
import { Button, Column, Input, PasswordInput, Text } from "@once-ui-system/core";

import { loginAction, type LoginState } from "@/app/(auth)/login/actions";

const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" data-border="rounded" arrowIcon loading={pending} disabled={pending}>
      {pending ? "Signing in" : "Enter workspace"}
    </Button>
  );
}

export function LoginForm() {
  const [state, formAction] = useFormState(loginAction, initialState);
  const inputMode = useMemo(() => (process.env.NODE_ENV === "development" ? "email" : "email"), []);

  return (
    <form action={formAction}>
      <Column gap="m">
        <Column gap="s">
          <Input
            name="email"
            label="Email"
            placeholder="ops@once-ui.com"
            type="email"
            required
            autoComplete="email"
            inputMode={inputMode}
          />
          <PasswordInput
            name="password"
            label="Password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
          />
          {state?.error && (
            <Text variant="label-default-s" onBackground="danger-weak">
              {state.error}
            </Text>
          )}
        </Column>
        <SubmitButton />
        <Text onBackground="neutral-weak" variant="label-default-xs">
          Need an account? Rotate the credentials via environment variables (ADMIN_EMAIL, ADMIN_PASSWORD).
        </Text>
      </Column>
    </form>
  );
}
