import { useState } from "react";

import { Pencil, Trash2 } from "lucide-react";

import { useTask } from "@/hook/use.task";
import { useTaskAction } from "@/hook/use.task.action";

import type { Task } from "@/schemas/tasks.shema";

import FormTask from "@/components/form/form-task";

import { Card, CardContent } from "@/components/ui/card";

import { Checkbox } from "@/components/ui/checkbox";

import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const ListTasks = () => {
  // =====================================================
  // OBTENER TAREAS
  // =====================================================

  const { tasks, isLoading, error } = useTask();

  // =====================================================
  // ACCIONES
  // =====================================================

  const { deleteTask, toggleTaskCompletion } = useTaskAction();

  // =====================================================
  // TAREA EN EDICIÓN
  // =====================================================

  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // =====================================================
  // LOADING
  // =====================================================

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-sm text-muted-foreground">Cargando tareas...</p>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <h2 className="text-lg font-medium">
          No se pudieron cargar las tareas
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Ocurrió un problema al obtener tus tareas.
        </p>

        <p className="mt-2 text-xs text-destructive">{error.message}</p>
      </div>
    );
  }

  // =====================================================
  // SIN TAREAS
  // =====================================================

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <h2 className="text-lg font-medium">No hay tareas</h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Todavía no tenés ninguna tarea registrada.
        </p>
      </div>
    );
  }

  // =====================================================
  // COMPLETAR TAREA
  // =====================================================

  const handleToggleTask = async (taskId: string, completed: boolean) => {
    try {
      await toggleTaskCompletion(taskId, completed);
    } catch (error) {
      console.error("Error al actualizar la tarea:", error);
    }
  };

  // =====================================================
  // ELIMINAR TAREA
  // =====================================================

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask(taskId);
    } catch (error) {
      console.error("Error al eliminar la tarea:", error);
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      <div className="flex flex-col gap-4">
        {tasks.map((task) => (
          <Card key={task.id}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                {/* CHECKBOX */}

                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() =>
                    handleToggleTask(task.id, task.completed)
                  }
                  aria-label={`Marcar "${task.title}" como completada`}
                />

                {/* INFORMACIÓN */}

                <div className="min-w-0 flex-1">
                  <h3
                    className={
                      task.completed
                        ? "font-medium line-through text-muted-foreground"
                        : "font-medium"
                    }
                  >
                    {task.title}
                  </h3>

                  {task.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {task.description}
                    </p>
                  )}
                </div>

                {/* ACCIONES */}

                <div className="flex items-center gap-1">
                  {/* EDITAR */}

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Editar ${task.title}`}
                    onClick={() => setEditingTask(task)}
                  >
                    <Pencil />
                  </Button>

                  {/* ELIMINAR */}

                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Eliminar ${task.title}`}
                    onClick={() => handleDeleteTask(task.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>

              <Separator className="my-4" />

              {/* ESTADO */}

              <div className="text-xs text-muted-foreground">
                {task.completed ? "Tarea completada" : "Tarea pendiente"}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* =====================================================
          MODAL DE EDICIÓN
          ===================================================== */}

      <Dialog
        open={!!editingTask}
        onOpenChange={(open) => {
          if (!open) {
            setEditingTask(null);
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar tarea</DialogTitle>

            <DialogDescription>
              Modificá la información de tu tarea y guardá los cambios.
            </DialogDescription>
          </DialogHeader>

          {editingTask && (
            <FormTask
              task={editingTask}
              onSuccess={() => setEditingTask(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ListTasks;
