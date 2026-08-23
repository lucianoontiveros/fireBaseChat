import { Navigate } from "react-router";
import { useSigninCheck } from "reactfire";
import AuthenticatedLayout from "./authenticated.layout";
import { Suspense } from "react";
import LoadingPage from "@/pages/public/loading.page";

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
    <Suspense fallback={<LoadingPage />}>
      <AuthenticatedLayout />
    </Suspense>
  );
};

export default AdminLayout;
