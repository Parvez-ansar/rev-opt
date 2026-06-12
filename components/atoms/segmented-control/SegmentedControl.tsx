"use client";

type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  className?: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = "md",
  className = "",
}: SegmentedControlProps<T>) {
  const padding = size === "sm" ? "px-1.5 py-1.5 sm:px-2.5" : "px-2 py-1.5 sm:px-3";

  return (
    <div
      className={`grid rounded-lg border border-border overflow-hidden min-w-0 ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
      role="group">
      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`${padding} text-[10px] font-medium text-center leading-tight transition-colors break-words hyphens-auto ${
              isActive
                ? "bg-primary text-white"
                : "text-muted hover:text-foreground hover:bg-background"
            }`}>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
