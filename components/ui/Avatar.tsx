import { cn } from "@/lib/utils";

export function Avatar({
  initials,
  tint,
  size = "md",
  className,
}: {
  initials: string;
  tint: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "size-10 text-sm",
    md: "size-14 text-base",
    lg: "size-20 text-2xl",
  } as const;
  return (
    <div
      aria-hidden
      className={cn(
        "grid place-items-center rounded-2xl bg-gradient-to-br font-bold text-white shadow-soft",
        tint,
        sizes[size],
        className,
      )}
    >
      {initials}
    </div>
  );
}
