import { zodResolver } from "@hookform/resolvers/zod";
import { SearchIcon } from "lucide-react";
import { useForm } from "react-hook-form";

import { useRoomAction } from "@/hook/use.room.actions";

import {
  emailFriendZodSchema,
  type emailFriendZodSchemaType,
} from "@/lib/zod.schemas";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

const FormSearchFriend = () => {
  const { findOrCreateRoom } = useRoomAction();

  const form = useForm<emailFriendZodSchemaType>({
    resolver: zodResolver(emailFriendZodSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: emailFriendZodSchemaType) => {
    try {
      await findOrCreateRoom(values.email);

      form.reset();
    } catch (error) {
      console.error("Error al buscar amigo:", error);
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-2"
    >
      <Field>
        <FieldLabel
          htmlFor="friend-email"
          className="text-sm font-medium"
        >
          Iniciar conversación
        </FieldLabel>

        <InputGroup className="h-10">
          <InputGroupInput
            id="friend-email"
            type="email"
            placeholder="correo@ejemplo.com"
            {...form.register("email")}
            className="text-sm"
            disabled={form.formState.isSubmitting}
          />

          <InputGroupAddon align="inline-end">
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              className="mr-1 size-8 rounded-lg"
              disabled={form.formState.isSubmitting}
            >
              <SearchIcon className="size-4" />

              <span className="sr-only">Buscar amigo</span>
            </Button>
          </InputGroupAddon>
        </InputGroup>

        <FieldDescription className="text-xs">
          Buscá a un usuario por su correo electrónico.
        </FieldDescription>

        {form.formState.errors.email && (
          <p className="text-xs text-destructive">
            {form.formState.errors.email.message}
          </p>
        )}
      </Field>
    </form>
  );
};

export default FormSearchFriend;
