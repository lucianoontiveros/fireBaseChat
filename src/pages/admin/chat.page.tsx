import ListRoomChat from "@/components/chat/list-room-chat";
import { useState } from "react";
import MessagesChat from "@/components/chat/messages-chat";
import { Laptop, MessageCircle } from "lucide-react";
import FormMessageChat from "@/components/chat/form-message-chat";
import FormSearchFriend from "@/components/chat/form-search-friend";
import { useUser } from "reactfire";

const ChatPage = () => {
  const [roomId, setRoomId] = useState("");
  const { data: user } = useUser();

  const handleRoomSelect = (id: string) => {
    setRoomId(id);
  };

  return (
    <div className="m-2 mx-auto flex h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-2xl border bg-background shadow-sm">
      {/* PANEL DE CONVERSACIONES */}
      <section className="flex w-full flex-col border-r md:w-80 lg:w-96">
        {/* CABECERA */}
        <div className="border-b px-5 py-4">
          <div className="mb-4 flex items-center gap-2">
            <MessageCircle className="size-5" />

            <h1 className="text-lg font-semibold">Conversaciones</h1>
          </div>

          <FormSearchFriend />
        </div>

        {/* LISTA DE SALAS */}
        <div className="flex-1 overflow-y-auto p-3">
          <ListRoomChat handleRoomSelect={handleRoomSelect} />
        </div>
      </section>

      {/* PANEL DEL CHAT */}
      <section className="hidden flex-1 flex-col md:flex">
        {user && roomId ? (
          <>
            {/* CABECERA DEL CHAT */}
            <div className="flex h-16 items-center border-b px-6">
              <div>
                <p className="font-semibold">Conversación</p>

                <p className="text-xs text-muted-foreground">Mensajes</p>
              </div>
            </div>

            {/* MENSAJES */}
            <div className="min-h-0 flex-1 overflow-y-auto">
              <MessagesChat roomId={roomId} />
            </div>

            {/* FORMULARIO */}
            <FormMessageChat roomId={roomId} />
          </>
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 rounded-full bg-muted p-5">
              <Laptop className="size-10 text-muted-foreground" />
            </div>

            <h2 className="text-lg font-semibold">
              Seleccioná una conversación
            </h2>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Elegí una conversación de la lista para comenzar a intercambiar
              mensajes.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default ChatPage;
