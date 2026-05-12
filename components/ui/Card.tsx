import * as React from "react"
import { Card as AntCard, CardProps as AntCardProps } from "antd"
import { cn } from "../../lib/utils"

export interface CardProps extends Omit<AntCardProps, "variant"> {
  variant?: "solid" | "glass";
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "solid", children, ...props }, ref) => {
    return (
      <AntCard
        ref={ref as any}
        styles={{ body: { padding: 0 } }}
        bordered={variant === "solid"}
        className={cn(
          "overflow-hidden rounded-2xl",
          variant === "glass" && "glass-panel border-white/40 shadow-xl !bg-transparent",
          variant === "solid" && "shadow-sm border-slate-100",
          className
        )}
        {...props}
      >
        {children}
      </AntCard>
    )
  }
)
Card.displayName = "Card"

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("p-6", className)} {...props} />
  )
)
CardContent.displayName = "CardContent"

export { Card, CardContent }
