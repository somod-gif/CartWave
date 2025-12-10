// components/ui/button.tsx
import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader2, Waves, Check, ArrowRight } from "lucide-react"
import { cn } from "@/app/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-sm hover:shadow-md",
        destructive: "bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow-md",
        outline: "border-2 border-blue-600/20 bg-transparent text-blue-600 hover:bg-blue-50 hover:border-blue-600/30",
        secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 shadow-sm hover:shadow-md",
        ghost: "text-blue-600 hover:bg-blue-50 hover:text-blue-700",
        link: "text-blue-600 underline-offset-4 hover:underline",
        wave: "bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 text-white shadow-lg hover:shadow-xl hover:shadow-blue-600/30 relative overflow-hidden",
        premium: "bg-gradient-to-r from-purple-600 via-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl",
        success: "bg-green-600 text-white hover:bg-green-700 shadow-sm hover:shadow-md",
        warning: "bg-amber-500 text-white hover:bg-amber-600 shadow-sm hover:shadow-md",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        xl: "h-14 rounded-xl px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  fullWidth?: boolean
  showWaveIcon?: boolean
  showCheckIcon?: boolean
  showArrowIcon?: boolean
  icon?: React.ReactNode
  iconPosition?: "left" | "right"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant, 
    size, 
    loading = false, 
    fullWidth = false, 
    showWaveIcon = false,
    showCheckIcon = false,
    showArrowIcon = false,
    icon,
    iconPosition = "left",
    children, 
    disabled, 
    ...props 
  }, ref) => {
    
    // Determine which icon to show
    const IconContent = () => {
      if (loading) {
        return <Loader2 className="h-4 w-4 animate-spin" />
      }
      if (showWaveIcon) {
        return <Waves className="h-4 w-4" />
      }
      if (showCheckIcon) {
        return <Check className="h-4 w-4" />
      }
      if (showArrowIcon) {
        return iconPosition === "left" ? <ArrowRight className="h-4 w-4 rotate-180" /> : <ArrowRight className="h-4 w-4" />
      }
      return icon
    }
    
    const hasIcon = loading || showWaveIcon || showCheckIcon || showArrowIcon || icon
    const isWaveVariant = variant === "wave"

    return (
      <button
        className={cn(
          buttonVariants({ variant, size, className }),
          fullWidth && "w-full",
          loading && "cursor-wait",
          isWaveVariant && "animate-gradient-x",
          "relative overflow-hidden group"
        )}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {/* Wave Effect Background */}
        {isWaveVariant && (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </>
        )}
        
        {/* Button Content */}
        <span className={cn(
          "relative z-10 flex items-center justify-center gap-2",
          iconPosition === "right" && "flex-row-reverse"
        )}>
          {hasIcon && iconPosition === "left" && (
            <span className={cn(
              "transition-transform duration-300",
              !loading && "group-hover:scale-110"
            )}>
              <IconContent />
            </span>
          )}
          
          {children}
          
          {hasIcon && iconPosition === "right" && (
            <span className={cn(
              "transition-transform duration-300",
              !loading && "group-hover:scale-110"
            )}>
              <IconContent />
            </span>
          )}
        </span>
      </button>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }