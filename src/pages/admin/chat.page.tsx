import ListRoomChat from "@/components/chat/list-room-chat";
import { Suspense } from "react";
import LoadingPage from "../public/loading.page";

const ChatPage = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <section>
        <Suspense fallback={<LoadingPage />}>
          <ListRoomChat />
        </Suspense>
      </section>
      <section></section>
    </div>
  );
};

export default ChatPage;
