import { useMessages } from "@/hook/use.messages";
import MessageChat from "./menssage-chat";

interface Props {
  roomId: string;
}

const MessagesChat = ({ roomId }: Props) => {
  const { messages, loading, error } = useMessages(roomId);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-sm text-muted-foreground">Cargando mensajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center">
        <div>
          <p className="text-sm font-medium text-destructive">
            No se pudieron cargar los mensajes.
          </p>

          <p className="mt-1 text-xs text-muted-foreground">{error.message}</p>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 rounded-full bg-muted p-4">
          <span className="text-2xl">👋</span>
        </div>

        <p className="text-sm font-medium">Comenzá la conversación</p>

        <p className="mt-1 text-xs text-muted-foreground">
          Todavía no hay mensajes en esta conversación.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 p-5">
      {messages.map((message) => (
        <MessageChat
          key={message.id}
          message={message}
        />
      ))}
    </div>
  );
};

export default MessagesChat;
