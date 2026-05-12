import * as React from "react"
import { Avatar as AntAvatar, AvatarProps as AntAvatarProps } from "antd"
import { cn } from "../../lib/utils"

export interface AvatarProps extends Omit<AntAvatarProps, "size"> {
  src?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
  bordered?: boolean;
}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, src, fallback, size = "md", bordered = false, alt, ...props }, ref) => {
    
    // Map custom sizes to pixel values
    let avatarSize = 40;
    switch (size) {
      case "sm": avatarSize = 32; break;
      case "md": avatarSize = 40; break;
      case "lg": avatarSize = 48; break;
      case "xl": avatarSize = 80; break;
      case "2xl": avatarSize = 128; break;
    }
    
    // Default is rounded-full unless changed by size like xl and 2xl above
    const isRoundedFull = size !== "xl" && size !== "2xl"

    return (
      <AntAvatar
        ref={ref as any}
        size={avatarSize}
        src={src}
        alt={alt || "Avatar"}
        shape={isRoundedFull ? "circle" : "square"}
        className={cn(
          "bg-slate-100 flex items-center justify-center shrink-0 text-slate-500 font-bold text-xs uppercase tracking-wider",
          bordered && size === "sm" && "border border-slate-200",
          bordered && size === "md" && "border-2 border-slate-50",
          bordered && size === "lg" && "border-4 border-white",
          bordered && size === "xl" && "border-2 border-slate-50 shadow-sm",
          bordered && size === "2xl" && "border-4 border-slate-50 shadow-inner",
          size === "xl" && "!rounded-2xl",
          size === "2xl" && "!rounded-3xl",
          className
        )}
        {...props}
      >
        {!src && fallback}
      </AntAvatar>
    )
  }
)
Avatar.displayName = "Avatar"

export { Avatar }
