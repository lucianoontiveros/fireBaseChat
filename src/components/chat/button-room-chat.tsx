import type { Room } from "@/schemas/room.shema";
import { Button } from "@base-ui/react";
import { useUser } from "reactfire";
import FriendEmail from "./friend-email";
import { Suspense } from "react";
import { UserRound } from "lucide-react";

interface Props {
  room: Room;
  handleRoomSelect: (roomId: string) => void;
}

const ButtonRoomChat = ({ room, handleRoomSelect }: Props) => {
  const { data: user } = useUser();

  const friendUID = room.participants.find((id) => id !== user?.uid) || "";

  return (
    <Button
      onClick={() => handleRoomSelect(room.id)}
      className="group flex h-auto w-full items-center justify-start gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-muted"
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <UserRound className="size-5 text-primary" />
      </div>

      <div className="min-w-0 flex-1">
        <Suspense
          fallback={
            <span className="block h-4 w-32 animate-pulse rounded bg-muted" />
          }
        >
          <FriendEmail friendUID={friendUID} />
        </Suspense>

        <p className="mt-0.5 text-xs text-muted-foreground">Conversación</p>
      </div>
    </Button>
  );
};

export default ButtonRoomChat;
