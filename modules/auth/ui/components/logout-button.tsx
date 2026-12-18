"use client";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/cliient";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export const LogoutButton = ({
  className,
  children = "Log out",
  variant = "secondary",
}: {
  className?: string;
  children?: React.ReactNode;
  variant?: "secondary" | "ghost";
}) => {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const router = useRouter();
  const logout = useMutation(
    trpc.auth.logout.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries(trpc.auth.session.queryFilter());
        router.push("/");
        router.refresh();
      },
    })
  );
  return (
    <Button
      variant={variant}
      disabled={logout.isPending}
      onClick={() => logout.mutate()}
      className={cn(className)}
    >
      {logout.isPending ? "Logging out..." : children}
    </Button>
  );
};
