import { cn } from "@/utils/utils";

function Badge({
  children,
  className = "",
  variant = "primary",
}) {
  const variants = {
    primary:
      "bg-blue-500/15 text-blue-400 border border-blue-500/30",

    success:
      "bg-green-500/15 text-green-400 border border-green-500/30",

    warning:
      "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",

    danger:
      "bg-red-500/15 text-red-400 border border-red-500/30",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export { Badge };