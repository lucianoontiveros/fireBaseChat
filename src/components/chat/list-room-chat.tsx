import { useRoomAction } from "@/hook/use-room-actions";

const ListRoomChat = () => {
  const { rooms } = useRoomAction();
  return (
    <div>
      <pre>{JSON.stringify(rooms, null, 2)}</pre>
    </div>
  );
};
export default ListRoomChat;
