import { cn } from "@/utils/utils";

function Input({
  className = "",
  type = "text",
  ...props
}) {
  return (
    <input
      type={type}
      className={cn(
        "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition-all duration-300",
        "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
        className
      )}
      {...props}
    />
  );
}

export { Input };