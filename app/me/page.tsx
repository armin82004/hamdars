import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle className="text-xl">{session.user.name}</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground">
        <p dir="ltr" className="text-right">
          {session.user.email}
        </p>
      </CardContent>
    </Card>
  );
}
