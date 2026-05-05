import { cn } from "@/lib/utils";

type ContainerSize = "sm" | "default" | "lg" | "full";

const SIZES: Record<ContainerSize, string> = {
  sm: "max-w-3xl",
  default: "max-w-7xl",
  lg: "max-w-[88rem]",
  full: "max-w-none",
};

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: keyof React.JSX.IntrinsicElements;
}

export function Container({
  size = "default",
  className,
  as: Component = "div",
  ...props
}: ContainerProps) {
  const Comp = Component as React.ElementType;
  return (
    <Comp
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        SIZES[size],
        className,
      )}
      {...props}
    />
  );
}
