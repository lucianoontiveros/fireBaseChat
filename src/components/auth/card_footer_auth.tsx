import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";
import { toast } from "@/components/ui/toast-manager";
import { type AuthActionResponse } from "@/hook/use.auth.action";
import { Mail } from "lucide-react";
import { Link } from "react-router";

interface Props {
  type: "login" | "register";
  loading: boolean;
  loginWithGoogle: () => Promise<AuthActionResponse>;
}

const CardFooterAuth = ({ type, loading, loginWithGoogle }: Props) => {
  const isLogin = type === "login";

  const handleLoginWithGoogle = async () => {
    const result = await loginWithGoogle();
    if (result.success) {
      toast.add({ type: "info", description: "Login successFul" });
    } else {
      toast.add({
        type: "warning",
        description: `Login faile: ${result.error}`,
      });
    }
  };

  return (
    <CardFooter className="flex flex-col items-center gap-4">
      <Button
        type="button"
        className="w-full "
        onClick={handleLoginWithGoogle}
        disabled={loading}
      >
        <Mail />{" "}
        {type === "login" ? "Login with Google" : "Register with Google"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <Link to={isLogin ? "/auth/register" : "/auth/login"}>
          <Button
            variant="link"
            className="p-0 h-auto font-normal"
          >
            {isLogin ? "Register" : "Sign in"}
          </Button>
        </Link>
      </p>
    </CardFooter>
  );
};

export default CardFooterAuth;
