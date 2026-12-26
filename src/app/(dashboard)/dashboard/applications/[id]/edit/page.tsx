import Link from "next/link";
import ApplicationForm from "@/features/applications/components/application-form";

export default function EditApplicationPage() {
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← Quay lại
      </Link>
      <h1 className="text-2xl font-semibold tracking-tight">
        Sửa đơn ứng tuyển
      </h1>
      {/* TODO: bỏ fieldset sau khi form biết cập nhật. Hiện khóa lại để không tạo đơn trùng */}
      <fieldset disabled>
        <ApplicationForm />
      </fieldset>
    </div>
  );
}
