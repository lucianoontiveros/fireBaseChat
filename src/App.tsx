import { Route, Routes } from "react-router";
import RootLayout from "./lib/layouts/root.layout";
import PublicLayout from "./lib/layouts/public.layout";
import AdminLayout from "./lib/layouts/admin.layout";
import AuthLayout from "./lib/layouts/auth.layout";
import HomePage from "./pages/public/home.page";
import NotFoundPage from "./pages/public/not-found.page";
import DashboardPage from "./pages/admin/dashboard.page";
import ProfilePage from "./pages/admin/profile.page";
import ChatPage from "./pages/admin/chat.page";
import LoginPage from "./pages/auth/login.page";
import RegisterPage from "./pages/auth/register.page";
import TasksPage from "./pages/admin/tasks.page";

const App = () => {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        {/* public routes */}
        <Route
          path="/"
          element={<PublicLayout />}
        >
          <Route
            index
            element={<HomePage />}
          />
          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Route>
        {/*  private routes */}
        <Route
          path="admin"
          element={<AdminLayout />}
        >
          <Route
            index
            element={<DashboardPage />}
          />
          <Route
            path="profile"
            element={<ProfilePage />}
          />
          <Route
            path="chat"
            element={<ChatPage />}
          />
          <Route
            path="tasks"
            element={<TasksPage />}
          />
        </Route>
        {/* Auth  routes */}
        <Route
          path="auth"
          element={<AuthLayout />}
        >
          <Route
            path="login"
            element={<LoginPage />}
          />
          <Route
            path="register"
            element={<RegisterPage />}
          />
        </Route>
      </Route>
    </Routes>
  );
};

export default App;
