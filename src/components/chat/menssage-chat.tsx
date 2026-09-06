import type { Message } from "@/schemas/room.shema";
import { useUser } from "reactfire";
import FriendEmail from "./friend-email";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

interface Props {
  message: Message;
}

const MessageChat = ({ message }: Props) => {
  const { data: user } = useUser();

  if (!user) {
    return null;
  }

  const isFriend = user.uid !== message.senderId;

  return (
    <div
      className={cn("flex w-full", isFriend ? "justify-start" : "justify-end")}
    >
      <div
        className={cn(
          "max-w-[75%] rounded-2xl px-4 py-2.5 shadow-sm",
          isFriend
            ? "rounded-tl-sm border bg-muted"
            : "rounded-tr-sm bg-primary text-primary-foreground"
        )}
      >
        <p className="wrap-break-words text-sm leading-relaxed">
          {message.text}
        </p>

        <p
          className={cn(
            "mt-1 truncate text-[10px]",
            isFriend ? "text-muted-foreground" : "text-primary-foreground/70"
          )}
        >
          {isFriend ? (
            <Suspense fallback={<span>Cargando...</span>}>
              <FriendEmail friendUID={message.senderId} />
            </Suspense>
          ) : (
            user.email
          )}
        </p>
      </div>
    </div>
  );
};

export default MessageChat;
