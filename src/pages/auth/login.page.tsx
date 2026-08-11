import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuthAction } from "@/hook/use.auth.action";
import CardFooterAuth from "@/layouts/card_footer_auth";

const LoginPage = () => {
  const { loading } = useAuthAction();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          {" "}
          Login to you account using email and password or with Google.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>...</p>
      </CardContent>
      <CardFooterAuth
        type="login"
        loading={loading}
      />
    </Card>
  );
};

export default LoginPage;
