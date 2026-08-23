import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface LoadingProps {
  text?: string;
  fullScreen?: boolean;
}

const LoadingPage = ({
  text = "Cargando...",
  fullScreen = false,
}: LoadingProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        fullScreen && "min-h-screen"
      )}
    >
      <Spinner className="size-8" />

      <span className="text-sm text-muted-foreground">{text}</span>
    </div>
  );
};

export default LoadingPage;
