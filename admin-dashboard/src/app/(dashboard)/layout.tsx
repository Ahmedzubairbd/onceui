import Link from "next/link";
import { Column, Flex, Logo, Text, Button, Badge } from "@once-ui-system/core";

import { LogoutButton } from "@/components/auth/LogoutButton";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Column fillWidth minHeight="100vh">
      <Flex
        as="header"
        paddingX="xl"
        paddingY="l"
        align="center"
        justify="space-between"
        borderBottom="neutral-alpha-medium"
        background="surface-strong"
        gap="l"
        wrap
      >
        <Flex gap="m" align="center">
          <Logo dark icon="/trademarks/wordmark-dark.svg" size="s" />
          <Column gap="2">
            <Text variant="label-strong-s">Once UI Admin</Text>
            <Badge textVariant="label-default-xs" onBackground="neutral-weak">
              Workspace
            </Badge>
          </Column>
        </Flex>
        <Flex gap="s" align="center">
          <Button href="/dashboard" variant="secondary" data-border="rounded">
            Projects
          </Button>
          <Button href="/dashboard/activity" variant="secondary" data-border="rounded" disabled>
            Activity
          </Button>
          <LogoutButton />
        </Flex>
      </Flex>
      <Column as="main" padding="xl" gap="l" style={{ flexGrow: 1 }}>
        {children}
      </Column>
    </Column>
  );
}
