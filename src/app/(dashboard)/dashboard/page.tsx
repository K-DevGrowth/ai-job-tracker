import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requireUser } from "@/lib/session";
import Link from "next/link";
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Đơn ứng tuyển</h1>
      <Suspense fallback={<p className="text-muted-foreground">Đang tải…</p>}>
        <ApplicationList />
      </Suspense>
    </div>
  );
}

async function ApplicationList() {
  const user = await requireUser();

  return (
    <Card className="border-dashed text-center">
      <CardHeader>
        <CardTitle>Chào {user.name}, bạn chưa có đơn nào</CardTitle>
        <CardDescription>
          Thêm vị trí bạn đang quan tâm để bắt đầu theo dõi.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Link href="/dashboard/applications/new">Thêm đơn ứng tuyển</Link>
      </CardContent>
    </Card>
  );
}
