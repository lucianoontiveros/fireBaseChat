import Navbar_admin from "@/components/auth/navbar_admin";
import { Navigate, Outlet } from "react-router";
import { useSigninCheck } from "reactfire";

const AdminLayout = () => {
  const { status, data: signInCheckResult, hasEmitted } = useSigninCheck();

  // Mostrar loading mientras verificamos el estado de autetificación
  if (status === "loading" || !hasEmitted) {
    return <div>Loading</div>;
  }

  // Redirigir a login si no está autenticado
  if (status === "success" && !signInCheckResult.signedIn)
    return (
      <Navigate
        to="/auth/login"
        replace
      />
    );

  return (
    <>
      <Navbar_admin />
      <Outlet />
    </>
  );
};

export default AdminLayout;
