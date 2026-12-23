import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Đơn ứng tuyển</h1>
      <Card className="border-dashed text-center">
        <CardHeader>
          <CardTitle>Chưa có đơn nào</CardTitle>
          <CardDescription>Thêm vị trí bạn đang quan tâm để bắt đầu theo dõi.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button type="button" disabled>
            Thêm đơn ứng tuyển
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
