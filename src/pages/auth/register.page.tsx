import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuthAction } from "@/hook/use.auth.action";
import CardFooterAuth from "@/layouts/card_footer_auth";

const RegisterPage = () => {
  const { loading } = useAuthAction();
  return (
    <Card>
      <CardHeader>
        <CardTitle>Register</CardTitle>
        <CardDescription>
          {" "}
          Register to you account using email and password or with Google.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>...</p>
      </CardContent>
      <CardFooterAuth
        type="register"
        loading={loading}
      />
    </Card>
  );
};

export default RegisterPage;
