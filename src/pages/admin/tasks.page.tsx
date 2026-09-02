import FormTask from "@/components/form/form-task";
import { Suspense, useState } from "react";
import LoadingPage from "../public/loading.page";
import ListTasks from "@/components/tasks/list-tasks";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TasksPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6">
      {/* =====================================================
          ENCABEZADO
          ===================================================== */}

      <div className="mb-6">
        <h1 className="text-3xl font-semibold">Mis tareas</h1>

        <p className="mt-1 text-muted-foreground">
          Organizá tus tareas y mantené un seguimiento de tu progreso.
        </p>
      </div>

      {/* =====================================================
          MOBILE
          ===================================================== */}

      <div className="mb-6 md:hidden">
        <Card>
          <CardHeader>
            <CardTitle>Nueva tarea</CardTitle>

            <CardDescription>
              Agregá una nueva tarea a tu lista.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Collapsible
              open={open}
              onOpenChange={setOpen}
            >
              {/* BOTÓN PARA MOSTRAR/OCULTAR FORMULARIO */}

              <CollapsibleTrigger
                className="
                  w-full
                  rounded-md
                  bg-primary
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-primary-foreground
                  hover:bg-primary/90
                "
              >
                {open ? "Cerrar formulario" : "Nueva tarea"}
              </CollapsibleTrigger>

              {/* FORMULARIO */}

              <CollapsibleContent className="mt-4">
                <FormTask />
              </CollapsibleContent>
            </Collapsible>
          </CardContent>
        </Card>
      </div>

      {/* =====================================================
          DESKTOP / TABLET
          ===================================================== */}

      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        {/* =================================================
            FORMULARIO
            ================================================= */}

        <aside className="hidden w-full shrink-0 md:block md:max-w-sm lg:max-w-md">
          <Card>
            <CardHeader>
              <CardTitle>Nueva tarea</CardTitle>

              <CardDescription>
                Agregá una nueva tarea a tu lista.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <FormTask />
            </CardContent>
          </Card>
        </aside>

        {/* =================================================
            LISTADO DE TAREAS
            ================================================= */}

        <section className="min-w-0 flex-1">
          <Card>
            <CardHeader>
              <CardTitle>Mis tareas</CardTitle>

              <CardDescription>
                Estas son las tareas asociadas a tu cuenta.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Suspense fallback={<LoadingPage />}>
                <ListTasks />
              </Suspense>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
};

export default TasksPage;
