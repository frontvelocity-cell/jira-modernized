import { Button, Card, CardContent, CardHeader } from '../../components/ui';
import { useAuth } from '../auth/AuthContext';

export function DashboardPage() {
  const { logout } = useAuth();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-4 py-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#DE3163]">Dashboard</p>
          <h1 className="text-3xl font-bold text-[#111827]">Welcome to the dashboard</h1>
          <p className="text-sm text-[#111827]/70">
            Your account is ready. Review your recent activity and continue managing your projects.
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="rounded-[8px] border border-[#F3F4F6] bg-white p-4 text-sm text-[#111827] shadow-sm">
            Signed in successfully.
          </div>
          <Button type="button" onClick={logout}>
            Log out
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
