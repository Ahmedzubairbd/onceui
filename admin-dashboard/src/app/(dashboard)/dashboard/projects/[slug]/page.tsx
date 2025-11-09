import { notFound } from "next/navigation";
import { Badge, Button, Card, Column, Flex, Heading, Row, Text } from "@once-ui-system/core";

import { getProject } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  let project;
  try {
    project = await getProject(slug);
  } catch (error) {
    notFound();
  }

  if (!project) {
    notFound();
  }

  return (
    <Column gap="xl">
      <Column gap="s">
        <Row gap="s" align="center">
          <Heading variant="display-strong-s">{project.name}</Heading>
          <Badge textVariant="label-default-xs">{project.repoPath}</Badge>
        </Row>
        <Text onBackground="neutral-weak">{project.description}</Text>
      </Column>

      <Card padding="l" gap="m">
        <Heading variant="heading-strong-xs">Environment contract</Heading>
        {project.env.length === 0 ? (
          <Text onBackground="neutral-weak">No environment variables defined.</Text>
        ) : (
          <Column gap="s">
            {project.env.map((item) => (
              <Column
                key={item.key}
                padding="m"
                border="neutral-alpha-weak"
                background="surface"
                gap="2"
              >
                <Text variant="code-strong-s">{item.key}</Text>
                <Text onBackground="neutral-weak">{item.description}</Text>
              </Column>
            ))}
          </Column>
        )}
      </Card>

      <Column gap="m">
        <Heading variant="heading-strong-xs">Managed files</Heading>
        <Flex gap="m" wrap>
          {project.files.map((file) => (
            <Card key={file.id} padding="l" width="360" gap="s">
              <Column gap="2">
                <Text variant="label-strong-s">{file.label}</Text>
                <Text variant="code-default-s">{file.path}</Text>
              </Column>
              <Button
                href={`/dashboard/projects/${project.slug}/files/${file.id}`}
                data-border="rounded"
                weight="default"
                arrowIcon
              >
                Edit file
              </Button>
            </Card>
          ))}
        </Flex>
      </Column>

      <Card padding="l" gap="m">
        <Heading variant="heading-strong-xs">Scripts</Heading>
        {project.scripts.length === 0 ? (
          <Text onBackground="neutral-weak">No scripts registered.</Text>
        ) : (
          <Column gap="s">
            {project.scripts.map((script) => (
              <Row
                key={script.label}
                justify="space-between"
                align="center"
                border="neutral-alpha-weak"
                padding="m"
                gap="m"
              >
                <Column gap="2">
                  <Text variant="label-strong-s">{script.label}</Text>
                  <Text variant="code-default-xs">{`cd ${script.cwd} && ${script.command}`}</Text>
                </Column>
                <Button
                  href={`https://once-ui.com/docs/cli`}
                  variant="secondary"
                  data-border="rounded"
                >
                  Run manually
                </Button>
              </Row>
            ))}
          </Column>
        )}
      </Card>
    </Column>
  );
}
