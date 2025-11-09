"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Button, Column, Text, Textarea } from "@once-ui-system/core";

import { updateProjectFile, type UpdateState } from "@/actions/project-files";

const initialState: UpdateState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" data-border="rounded" loading={pending} arrowIcon disabled={pending}>
      {pending ? "Saving…" : "Save changes"}
    </Button>
  );
}

type FileEditorProps = {
  slug: string;
  fileId: string;
  initialContent: string;
  language: string;
};

export function FileEditor({ slug, fileId, initialContent, language }: FileEditorProps) {
  const [state, formAction] = useFormState(updateProjectFile, initialState);

  return (
    <form action={formAction}>
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="fileId" value={fileId} />
      <Column gap="m">
        <Textarea
          name="content"
          defaultValue={initialContent}
          rows={30}
          spellCheck={false}
          label={`Editing file (${language.toUpperCase()})`}
        />
        {state?.error && (
          <Text variant="label-default-s" onBackground="danger-weak">
            {state.error}
          </Text>
        )}
        {state?.success && (
          <Text variant="label-strong-s" onBackground="success-weak">
            Saved. The source file has been updated.
          </Text>
        )}
        <SubmitButton />
      </Column>
    </form>
  );
}
