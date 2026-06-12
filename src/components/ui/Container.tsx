import { cn } from "@/lib/utils";

export const containerClass =
  "w-full px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20 2xl:px-24";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "header" | "footer" | "nav";
};

export function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return <Tag className={cn(containerClass, className)}>{children}</Tag>;
}
