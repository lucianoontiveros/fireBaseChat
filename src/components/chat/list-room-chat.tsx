import { useRooms } from "@/hook/use.rooms";
import ButtonRoomChat from "./button-room-chat";

interface Props {
  handleRoomSelect: (roomId: string) => void;
}

const ListRoomChat = ({ handleRoomSelect }: Props) => {
  const { rooms, loading, error } = useRooms();

  if (loading) {
    return (
      <div className="space-y-2">
        <div className="h-14 animate-pulse rounded-xl bg-muted" />
        <div className="h-14 animate-pulse rounded-xl bg-muted" />
        <div className="h-14 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4">
        <p className="text-sm font-medium text-destructive">
          Error al cargar las conversaciones.
        </p>

        <p className="mt-1 text-xs text-muted-foreground">{error.message}</p>
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
        <div className="mb-3 rounded-full bg-muted p-3">
          <span className="text-xl">💬</span>
        </div>

        <p className="text-sm font-medium">No hay conversaciones</p>

        <p className="mt-1 text-xs text-muted-foreground">
          Buscá un amigo para comenzar una conversación.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Tus conversaciones
      </p>

      <div className="space-y-1">
        {rooms.map((room) => (
          <ButtonRoomChat
            key={room.id}
            room={room}
            handleRoomSelect={handleRoomSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default ListRoomChat;
