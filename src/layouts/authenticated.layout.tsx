import Navbar_admin from "@/components/auth/navbar_admin";
import { Outlet } from "react-router";
import { useUser } from "reactfire";

const AuthenticatedLayout = () => {
  useUser({ suspense: true });

  return (
    <>
      <Navbar_admin />
      <Outlet />
    </>
  );
};
export default AuthenticatedLayout;
