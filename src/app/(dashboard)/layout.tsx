import { SignOutButton } from "@/features/auth/components/sign-out-button";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh">
      <header className="flex h-14 items-center justify-between border-b px-4 sm:px-6">
        <p className="font-semibold">Job Tracker</p>
        <SignOutButton />
      </header>
      <main className="mx-auto max-w-6xl p-4 sm:p-6">{children}</main>
    </div>
  );
}
