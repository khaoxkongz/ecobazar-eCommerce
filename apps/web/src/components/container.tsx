import { cn } from "@/lib/utils"

function ContainerWrapper({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("container-wrapper", className)} {...props}>
      {children}
    </div>
  )
}

function Container({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("container", className)} {...props}>
      {children}
    </div>
  )
}

export { ContainerWrapper, Container }
