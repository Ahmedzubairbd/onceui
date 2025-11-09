import { notFound } from "next/navigation";
import { Button, Column, Heading, Row, Text } from "@once-ui-system/core";

import { FileEditor } from "@/components/projects/FileEditor";
import { readProjectFile } from "@/lib/projects";

type FilePageProps = {
  params: Promise<{
    slug: string;
    fileId: string;
  }>;
};

export default async function ProjectFilePage({ params }: FilePageProps) {
  const { slug, fileId } = await params;

  let result;
  try {
    result = await readProjectFile(slug, fileId);
  } catch (error) {
    notFound();
  }

  if (!result) {
    notFound();
  }

  const { project, file, content } = result;

  return (
    <Column gap="l">
      <Row justify="space-between" align="center" wrap gap="m">
        <Column gap="2">
          <Heading variant="heading-strong-m">{file.label}</Heading>
          <Text variant="code-default-s">{file.path}</Text>
        </Column>
        <Button href={`/dashboard/projects/${project.slug}`} variant="secondary" data-border="rounded">
          Back to project
        </Button>
      </Row>
      <FileEditor
        slug={project.slug}
        fileId={file.id}
        initialContent={content}
        language={file.language}
      />
    </Column>
  );
}
