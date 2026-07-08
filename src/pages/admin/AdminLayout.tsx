import { Navigate, Outlet } from "react-router-dom";
import { DashboardShell } from "@/components/admin/DashboardShell";
import { MotionPage } from "@/components/common/MotionPage";
import { useKudoStore } from "@/store/useKudoStore";

export default function AdminLayout() {
  const session = useKudoStore((state) => state.session);

  if (!session.isAuthenticated) {
    return <Navigate to="/kudo-admin-access" replace />;
  }

  return (
    <DashboardShell>
      <MotionPage>
        <Outlet />
      </MotionPage>
    </DashboardShell>
  );
}
