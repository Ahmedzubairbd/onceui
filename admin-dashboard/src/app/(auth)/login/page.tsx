import type { Metadata } from "next";
import { Column, Card, Heading, Text, Logo, Flex } from "@once-ui-system/core";

import { meta } from "@/resources/once-ui.config";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: meta.login.title,
  description: meta.login.description,
};

export default function LoginPage() {
  return (
    <Column
      fillWidth
      center
      padding="l"
      style={{
        minHeight: "100vh",
      }}
    >
      <Card padding="xl" gap="l" maxWidth="s" fillWidth>
        <Flex justify="space-between" align="center" gap="m">
          <Logo
            dark
            icon="/trademarks/wordmark-dark.svg"
            size="s"
            href="https://once-ui.com"
            aria-label="Once UI"
          />
          <Text onBackground="neutral-weak" variant="label-default-xs">
            Internal access only
          </Text>
        </Flex>
        <Column gap="s">
          <Heading variant="display-strong-s">Sign in</Heading>
          <Text onBackground="neutral-weak">
            Use the operator credentials to access the unified Once UI control center.
          </Text>
        </Column>
        <LoginForm />
      </Card>
    </Column>
  );
}
