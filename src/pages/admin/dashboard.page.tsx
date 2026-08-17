import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast-manager";
import { useAuthAction } from "@/hook/use.auth.action";
import { useUser } from "reactfire";

const DashboardPage = () => {
  const { data: user } = useUser();
  const { logout } = useAuthAction();

  const handleLogOut = async () => {
    const result = await logout();
    if (result.success) {
      toast.add({ type: "info", description: "LogOut successFul" });
    } else {
      toast.add({
        type: "warning",
        description: `LogOut faile: ${result.error}`,
      });
    }
  };
  return (
    <div className="container mx-auto p-4">
      <h1>DashboardPage</h1>
      <p>Welcome: {user?.displayName || "Guest"}</p>
      <p>Email: {user?.email || "Not Provider"}</p>
      <Button
        variant="destructive"
        onClick={handleLogOut}
      >
        {" "}
        Sign Out{" "}
      </Button>
    </div>
  );
};

export default DashboardPage;
