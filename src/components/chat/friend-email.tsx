import { useFriendInfo } from "@/hook/use.friend.info";

interface Props {
  friendUID: string;
}

const FriendEmail = ({ friendUID }: Props) => {
  const { friend, loading, error } = useFriendInfo(friendUID);

  if (loading) {
    return (
      <span className="block truncate text-sm text-muted-foreground">
        Cargando...
      </span>
    );
  }

  if (error || !friend) {
    return (
      <span className="block truncate text-sm text-muted-foreground">
        Usuario desconocido
      </span>
    );
  }

  return (
    <span className="block truncate text-sm font-medium">{friend.email}</span>
  );
};

export default FriendEmail;
