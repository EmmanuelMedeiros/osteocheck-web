import * as React from "react"
import { Button as AntButton, ButtonProps as AntButtonProps } from "antd"
import { cn } from "../../lib/utils"

export interface ButtonProps extends Omit<AntButtonProps, "variant" | "size" | "type"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "icon" | "nav" | "ghostDanger";
  size?: "sm" | "md" | "lg" | "icon";
  type?: "button" | "submit" | "reset";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, type, ...props }, ref) => {
    // Map custom sizes to Ant Design sizes
    let antdSize: AntButtonProps['size'] = "middle";
    if (size === "sm") antdSize = "small";
    if (size === "lg") antdSize = "large";
    if (size === "icon") antdSize = "middle"; // usually handles square by passing specific icon prop in antd

    // Map custom variants to Ant Design types/danger
    let antType: AntButtonProps['type'] = "default";
    let danger = false;
    
    switch (variant) {
      case "primary":
        antType = "primary";
        break;
      case "secondary":
        antType = "default";
        break;
      case "outline":
        antType = "default";
        break;
      case "ghost":
      case "icon":
      case "nav":
        antType = "text";
        break;
      case "danger":
        antType = "primary";
        danger = true;
        break;
      case "ghostDanger":
        antType = "text";
        danger = true;
        break;
    }

    return (
      <AntButton
        ref={ref as any}
        type={antType}
        htmlType={type}
        danger={danger}
        size={antdSize}
        className={cn(
          "font-bold tracking-tight shadow-none",
          {
            "shadow-md": variant === "primary" || variant === "danger" || variant === "secondary",
            "!bg-slate-900 !text-white hover:!bg-slate-800": variant === "secondary",
            "inline-flex items-center justify-center p-2 rounded-lg": size === "icon" && !children,
            "text-slate-600 dark:text-slate-400": variant === "nav",
          },
          className
        )}
        {...props}
      >
        {children}
      </AntButton>
    )
  }
)
Button.displayName = "Button"

export { Button }
