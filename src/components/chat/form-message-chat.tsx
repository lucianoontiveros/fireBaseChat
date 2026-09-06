import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";

import { messageZodSchema, type messageZodSchemaType } from "@/lib/zod.schemas";

import { useMessageActions } from "@/hook/use.messages.actions";

import { Field, FieldError, FieldGroup } from "@/components/ui/field";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface Props {
  roomId: string;
}

const FormMessageChat = ({ roomId }: Props) => {
  const { sendMessage } = useMessageActions(roomId);

  const form = useForm<messageZodSchemaType>({
    resolver: zodResolver(messageZodSchema),
    defaultValues: {
      text: "",
    },
  });

  const onSubmit = async (values: messageZodSchemaType) => {
    try {
      await sendMessage(values.text);

      form.reset();
    } catch (error) {
      console.error("Error al enviar mensaje:", error);
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="border-t bg-background p-3"
    >
      <div className="flex items-end gap-2 rounded-2xl border bg-muted/40 p-2">
        <FieldGroup className="min-w-0 flex-1">
          <Field>
            <Textarea
              {...form.register("text")}
              placeholder="Escribe un mensaje..."
              disabled={form.formState.isSubmitting}
              rows={1}
              className="min-h-9 resize-none border-0 bg-transparent px-2 py-2 shadow-none focus-visible:ring-0"
            />

            {form.formState.errors.text && (
              <FieldError className="px-2">
                {form.formState.errors.text.message}
              </FieldError>
            )}
          </Field>
        </FieldGroup>

        <Button
          type="submit"
          size="icon"
          className="size-9 shrink-0 rounded-xl"
          disabled={form.formState.isSubmitting}
        >
          <Send className="size-4" />

          <span className="sr-only">Enviar mensaje</span>
        </Button>
      </div>
    </form>
  );
};

export default FormMessageChat;
