import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function IndexRoute() {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("once_admin_token")?.value;
  const expectedToken = process.env.ADMIN_SESSION_TOKEN;

  if (sessionToken && expectedToken && sessionToken === expectedToken) {
    redirect("/dashboard");
  }

  redirect("/login");
}
