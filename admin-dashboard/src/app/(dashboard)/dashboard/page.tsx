import { Badge, Button, Card, Column, Flex, Heading, Row, Text } from "@once-ui-system/core";

import { getProjects } from "@/lib/projects";

export default async function DashboardPage() {
  const projects = await getProjects();

  return (
    <Column gap="l">
      <Column gap="s">
        <Heading variant="display-strong-s">Projects</Heading>
        <Text onBackground="neutral-weak">
          Manage content files, environment contracts, and readmes for each Once UI starter.
        </Text>
      </Column>
      <Flex gap="l" wrap>
        {projects.map((project) => (
          <Card key={project.slug} padding="l" gap="m" width="360">
            <Column gap="s">
              <Row gap="s" align="center">
                <Heading variant="heading-strong-m">{project.name}</Heading>
                <Badge textVariant="label-default-xs">{project.tags?.[0] ?? "template"}</Badge>
              </Row>
              <Text onBackground="neutral-weak">{project.description}</Text>
            </Column>
            <Flex gap="s">
              <Button
                href={`/dashboard/projects/${project.slug}`}
                data-border="rounded"
                arrowIcon
                weight="default"
              >
                Manage
              </Button>
              {project.documentation && (
                <Button
                  href={project.documentation}
                  target="_blank"
                  rel="noreferrer"
                  variant="secondary"
                  data-border="rounded"
                >
                  Docs
                </Button>
              )}
            </Flex>
          </Card>
        ))}
      </Flex>
    </Column>
  );
}
