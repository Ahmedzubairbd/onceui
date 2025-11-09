import { Button } from "@once-ui-system/core";

import { logoutAction } from "@/actions/session";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <Button type="submit" data-border="rounded" variant="secondary" size="s">
        Sign out
      </Button>
    </form>
  );
}
