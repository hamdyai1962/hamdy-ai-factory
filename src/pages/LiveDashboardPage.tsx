import DashboardLayout from "../components/layout/DashboardLayout";
import { Activity } from "lucide-react";

export default function LiveDashboardPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <Activity className="w-8 h-8 text-primary"/>
          <div>
            <h1 className="text-2xl font-bold">المراقبة الحية</h1>
            <p className="text-txt-dim text-sm">راقب كل ما يحدث في المصنع لحظة بلحظة</p>
          </div>
        </div>
        <div className="bg-surface rounded-xl border border-border p-12 text-center">
          <Activity className="w-16 h-16 text-primary/30 mx-auto mb-4"/>
          <p className="text-txt-dim text-lg">هذه الصفحة جاهزة للبناء</p>
          <p className="text-txt-dim text-sm mt-2">استخدم البرومبتات المخصصة لبناء كل ميزة</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
