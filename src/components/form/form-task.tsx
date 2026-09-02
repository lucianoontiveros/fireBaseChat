import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskZodSchema, type taskZodSchemaType } from "@/lib/zod.schemas";
import type { Task } from "@/schemas/tasks.shema";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useTaskAction } from "@/hook/use.task.action";

interface FormTaskProps {
  task?: Task;
  onSuccess?: () => void;
}

const FormTask = ({ task, onSuccess }: FormTaskProps) => {
  /*
   * =====================================================
   * ACCIONES
   * =====================================================
   */

  const { createTask, updateTask } = useTaskAction();

  /*
   * =====================================================
   * FORMULARIO
   * =====================================================
   */

  const form = useForm<taskZodSchemaType>({
    resolver: zodResolver(taskZodSchema),

    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
    },
  });

  /*
   * =====================================================
   * ACTUALIZAR FORMULARIO
   * =====================================================
   *
   * Cuando FormTask recibe una tarea diferente,
   * actualizamos los valores del formulario.
   */

  useEffect(() => {
    form.reset({
      title: task?.title ?? "",
      description: task?.description ?? "",
    });
  }, [task, form]);

  /*
   * =====================================================
   * SUBMIT
   * =====================================================
   */

  const onSubmit = async (values: taskZodSchemaType) => {
    try {
      /*
       * =================================================
       * MODIFICAR
       * =================================================
       */

      if (task) {
        await updateTask(task.id, {
          title: values.title,
          description: values.description,
        });
      } else {

      /*
       * =================================================
       * CREAR
       * =================================================
       */
        await createTask({
          title: values.title,
          description: values.description,
        });
      }

      /*
       * =================================================
       * LIMPIAR FORMULARIO
       * =================================================
       */

      form.reset();

      /*
       * =================================================
       * CERRAR MODAL
       * =================================================
       */

      onSuccess?.();
    } catch {
      /*
       * El error se mantiene controlado
       * sin exponer información técnica
       * en la consola del navegador.
       */
    }
  };

  /*
   * =====================================================
   * RENDER
   * =====================================================
   */

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <FieldGroup>
        {/* =================================================
            TÍTULO
            ================================================= */}

        <Field data-invalid={!!form.formState.errors.title}>
          <FieldLabel htmlFor="title">Título</FieldLabel>

          <Input
            id="title"
            placeholder="Ej: Estudiar React"
            autoComplete="off"
            {...form.register("title")}
            aria-invalid={!!form.formState.errors.title}
          />

          <FieldDescription>
            Escribí un título breve que te permita identificar rápidamente la
            tarea.
          </FieldDescription>

          {form.formState.errors.title && (
            <FieldError errors={[form.formState.errors.title]} />
          )}
        </Field>

        {/* =================================================
            DESCRIPCIÓN
            ================================================= */}

        <Field data-invalid={!!form.formState.errors.description}>
          <FieldLabel htmlFor="description">Descripción</FieldLabel>

          <Textarea
            id="description"
            placeholder="Describe qué necesitás hacer..."
            rows={5}
            {...form.register("description")}
            aria-invalid={!!form.formState.errors.description}
          />

          <FieldDescription>
            Podés agregar información adicional sobre la tarea.
          </FieldDescription>

          {form.formState.errors.description && (
            <FieldError errors={[form.formState.errors.description]} />
          )}
        </Field>

        {/* =================================================
            BOTÓN
            ================================================= */}

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting
            ? "Guardando..."
            : task
            ? "Guardar cambios"
            : "Crear tarea"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default FormTask;
