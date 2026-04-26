import { Badge } from "@/components/ui/badge";
import { LoginForm } from "@/components/forms/login-form";

export const metadata = {
  title: "Admin Login"
};

export default async function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ next?: string }>;
}) {
  const params = (await searchParams) ?? {};

  return (
    <div className="page-shell">
      <div className="mb-8 text-center">
        <Badge>Supabase Auth</Badge>
      </div>
      <LoginForm nextPath={params.next} />
    </div>
  );
}
