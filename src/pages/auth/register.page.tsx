import { Button } from "@/components/ui/button";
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
import {
  RegisterZodSchema,
  type registerZodSchemaType,
} from "@/lib/zod.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast-manager";

const RegisterPage = () => {
  const { loading, register, loginWithGoogle } = useAuthAction();

  const form = useForm<registerZodSchemaType>({
    resolver: zodResolver(RegisterZodSchema),
    defaultValues: {
      email: "",
      displayName: "",
      // Si dejamos estas dos opciones por defecto con un valor vacio,
      // Al precionar el boton submit sin cargar valores previos
      // Se marca solo el  password en rojo y el confirmPassword no, porque al estar vacio coinciden los valores.
      // la solucion es no pasarle valores por defecto
      //  password: "",
      //  confirmPassword: "",
    },
  });

  const onSubmit = async (data: registerZodSchemaType) => {
    const response = await register(data);

    if (response.error) {
      toast.add({
        type: "warning",
        description: `Algo salió mal con tu registración`,
      });
      if (response.error.code === "auth/email-already-in-use") {
        form.setError("email", {
          type: "manual",
          message: "Email is already in use.",
        });
      } else {
        console.error("Registration error:", response.error);
      }
    } else {
      // Handle successful registration, e.g., redirect or show a success message
      console.log("Registration successful");
    }
  };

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
        <form
          id="form-rhf-input"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FieldGroup>
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Display name</FieldLabel>
                  <Input
                    type="text"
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

            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Confirm password</FieldLabel>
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
              Register
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooterAuth
        type="register"
        loading={loading}
        loginWithGoogle={loginWithGoogle}
      />
    </Card>
  );
};

export default RegisterPage;
