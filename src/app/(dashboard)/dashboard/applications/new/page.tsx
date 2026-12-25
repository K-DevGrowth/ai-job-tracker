import Link from "next/link";
import ApplicationForm from "@/features/applications/components/application-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getApplications } from "@/features/applications/queries";

export default function ApplicationFormPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Quay lại
      </Link>
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Thêm đơn ứng tuyển</CardTitle>
        </CardHeader>
        <CardContent>
          <ApplicationForm />
        </CardContent>
      </Card>
    </div>
  );
}
