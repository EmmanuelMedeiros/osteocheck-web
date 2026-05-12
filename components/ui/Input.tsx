import * as React from "react"
import { Input as AntInput, InputProps as AntInputProps } from "antd"
import { cn } from "../../lib/utils"

export interface InputProps extends Omit<AntInputProps, "size" | "prefix" | "suffix" | "variant"> {
  variant?: "outline" | "underline" | "search";
  icon?: React.ReactNode | string;
  label?: React.ReactNode;
  wrapperClassName?: string;
  endAdornment?: React.ReactNode;
}

const Input = React.forwardRef<any, InputProps>(
  ({ className, type = "text", variant = "outline", icon, label, wrapperClassName, endAdornment, ...props }, ref) => {
    
    // Ant Design's variants in v5: 'outlined', 'borderless', 'filled'
    let antdVariant: "outlined" | "borderless" | "filled" = "outlined";
    if (variant === "search") antdVariant = "filled";
    if (variant === "underline") antdVariant = "borderless";

    // Handle string (legacy) or ReactNode for icon
    const prefixNode = icon ? (
      <span className="text-slate-400 mr-2 flex items-center justify-center">
        {typeof icon === 'string' ? <i className="material-symbols-outlined text-lg">{icon}</i> : icon}
      </span>
    ) : undefined;
    
    if (variant === "search") {
      return (
        <div className={cn("relative w-full", wrapperClassName)}>
          <AntInput
            ref={ref}
            type={type}
            variant={antdVariant}
            prefix={prefixNode}
            suffix={endAdornment}
            className={cn(
              "w-full rounded-full text-sm bg-slate-100",
              className
            )}
            {...props}
          />
        </div>
      );
    }

    if (variant === "underline") {
      return (
        <div className={cn("relative group input-underline-focus flex flex-col gap-1.5", wrapperClassName)}>
          {label && (
            <div className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
              {label}
            </div>
          )}
          <div className="relative border-b border-outline transition-all pb-1 focus-within:border-primary">
            <AntInput
              ref={ref}
              type={type}
              variant={antdVariant}
              prefix={prefixNode}
              suffix={endAdornment}
              className={cn(
                "bg-transparent w-full text-on-surface px-2 py-2 !shadow-none font-medium text-base",
                className
              )}
              {...props}
            />
          </div>
          <div className="h-[2px] w-0 bg-primary absolute bottom-0 left-0 transition-all duration-300 focus-line" />
        </div>
      );
    }

    return (
      <div className={cn("space-y-1.5 group flex flex-col", wrapperClassName)}>
        {label && (
          <label className="block text-[11px] font-bold text-on-surface-variant uppercase tracking-widest px-1">
            {label}
          </label>
        )}
        <AntInput
          ref={ref}
          type={type}
          variant={antdVariant}
          prefix={prefixNode}
          suffix={endAdornment}
          className={cn(
            "w-full text-on-surface bg-surface-container-highest",
            className
          )}
          {...props}
        />
      </div>
    );
  }
)
Input.displayName = "Input"

export { Input }
