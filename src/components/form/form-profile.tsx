import { useAuthAction } from "@/hook/use.auth.action";
import { profileZodSchema, type profileZodSchemaType } from "@/lib/zod.schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { useUser } from "reactfire";
import { toast } from "@/components/ui/toast-manager";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const FormProfile = () => {
  const { loading, updateUserProfile } = useAuthAction();
  const { data: user } = useUser();

  const form = useForm<profileZodSchemaType>({
    resolver: zodResolver(profileZodSchema),
    defaultValues: {
      displayName: user?.displayName ?? "",
      email: user?.email ?? "",
      photoURL: user?.photoURL ?? "",
    },
  });

  const watchedPhotoURL = useWatch({
    control: form.control,
    name: "photoURL",
  });

  const watchedDisplayName = useWatch({
    control: form.control,
    name: "displayName",
  });

  useEffect(() => {
    if (!user) return;

    form.reset({
      displayName: user.displayName ?? "",
      email: user.email ?? "",
      photoURL: user.photoURL ?? "",
    });
  }, [user, form]);

  const onSubmit = async (values: profileZodSchemaType) => {
    const result = await updateUserProfile(values);
    if (result.success) {
      toast.add({
        type: "info",
        description: `Tu información se modificó`,
      });
    } else {
      toast.add({
        type: "warning",
        description: `Ocurrió un problema con la modificación`,
      });
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4  bg-dark"
    >
      <FieldGroup>
        {/* ====================================================
            FOTO DE PERFIL
            ==================================================== */}

        <div className="flex flex-col items-center gap-4">
          <Avatar className="h-24 w-24">
            {/* Imagen almacenada en photoURL */}
            <AvatarImage
              src={watchedPhotoURL}
              alt={watchedDisplayName}
            />

            <AvatarFallback>
              {watchedDisplayName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* ====================================================
            NICKNAME
            ==================================================== */}

        <Controller
          name="displayName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              {/* Etiqueta del campo */}
              <FieldLabel htmlFor="displayName">Nickname</FieldLabel>

              {/* Input controlado por React Hook Form */}
              <Input
                {...field}
                id="displayName"
                aria-invalid={fieldState.invalid}
                placeholder="Tu nickname"
                autoComplete="nickname"
              />

              {/* Texto explicativo */}
              <FieldDescription>
                Este nombre será mostrado públicamente dentro de la aplicación.
              </FieldDescription>

              {/* Error producido por Zod */}
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* ====================================================
            EMAIL
            ==================================================== */}

        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>

              <Input
                {...field}
                id="email"
                type="email"
                aria-invalid={fieldState.invalid}
                placeholder="correo@ejemplo.com"
                autoComplete="email"
              />

              <FieldDescription>
                Este correo está asociado a tu cuenta de Firebase
                Authentication.
              </FieldDescription>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* ====================================================
            FOTO URL
            ==================================================== */}

        <Controller
          name="photoURL"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="photoURL">Foto de perfil</FieldLabel>

              <Input
                {...field}
                id="photoURL"
                type="url"
                aria-invalid={fieldState.invalid}
                placeholder="https://..."
              />

              <FieldDescription>
                URL de la imagen que se utilizará como foto de perfil.
              </FieldDescription>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* ====================================================
            BOTÓN GUARDAR
            ==================================================== */}

        <Button
          type="submit"
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar cambios"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormProfile;
