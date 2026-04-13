interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function LoadingSpinner({
  size = "md",
  label = "Loading…",
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-[3px]",
    lg: "w-12 h-12 border-4",
  };

  return (
    <output
      className="flex flex-col items-center justify-center gap-3 py-12"
      data-ocid="loading-spinner"
    >
      <div
        className={[
          "rounded-full border-primary/20 border-t-primary animate-spin",
          sizeClasses[size],
        ].join(" ")}
        aria-hidden="true"
      />
      <p className="text-sm text-muted-foreground font-body">{label}</p>
      <span className="sr-only">{label}</span>
    </output>
  );
}
