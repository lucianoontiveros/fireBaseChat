"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { useAuthAction } from "@/hook/use.auth.action";
import CardFooterAuth from "@/components/auth/card_footer_auth";
import { loginZodSchema, type LoginZodSchemaType } from "@/lib/zod.schemas";
import { Button } from "@/components/ui/button";

const LoginPage = () => {
  const { loginWithGoogle, loading, login } = useAuthAction();

  const form = useForm<LoginZodSchemaType>({
    resolver: zodResolver(loginZodSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginZodSchemaType) => {
    console.log("FORMULARIO VÁLIDO:");
    const response = await login(data);
    if (!response.success) {
      const errorCode = response.error?.code;

      if (
        errorCode === "auth/user-not-found" ||
        errorCode === "auth/wrong-password" ||
        errorCode === "auth/invalid-credential"
      ) {
        form.setError("email", {
          message: "Invalid email or password",
        });

        form.setError("password", {
          message: "Invalid email or password",
        });
      }

      return;
    }
  };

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
        <form
          id="form-rhf-input"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    type="email"
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Ingrese su correo electrónico"
                    autoComplete="email"
                    {...field}
                  />
                  <FieldDescription></FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input
                    type="password"
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Ingrese su contraseña"
                    autoComplete="password"
                    {...field}
                  />
                  <FieldDescription></FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Button
              className="w-full"
              type="submit"
              variant="destructive"
              disabled={loading}
            >
              {loading ? "Loading..." : "Login"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooterAuth
        type="login"
        loading={loading}
        loginWithGoogle={loginWithGoogle}
      />
    </Card>
  );
};

export default LoginPage;
