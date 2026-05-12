import * as React from "react"
import { Tag, TagProps } from "antd"
import { cn } from "../../lib/utils"

export interface BadgeProps extends Omit<TagProps, "color" | "variant"> {
  variant?: "blue" | "slate" | "red" | "indigo" | "cyan" | "primary" | "warning";
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "blue", children, ...props }, ref) => {
    let color: TagProps['color'] = "blue";
    switch (variant) {
      case "blue": color = "blue"; break;
      case "slate": color = "default"; break;
      case "red": color = "error"; break;
      case "indigo": color = "geekblue"; break;
      case "cyan": color = "cyan"; break;
      case "primary": color = "processing"; break;
      case "warning": color = "warning"; break;
    }

    return (
      <Tag
        ref={ref as any}
        color={color}
        className={cn(
          "px-3 py-1 text-xs font-bold rounded-full border m-0 leading-tight",
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    )
  }
)
Badge.displayName = "Badge"

export { Badge }
