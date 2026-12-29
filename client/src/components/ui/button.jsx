import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Official shadcn/ui Button (Radix Slot + cva), styled with SkillSaathi
 * design tokens (docs/DESIGN.md): rounded-btn (10px), h-11 default,
 * primary = #2457A6, secondary = #0F766E, destructive = #C0393D.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-btn font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow-soft hover:opacity-90',
        primary: 'bg-primary text-primary-foreground shadow-soft hover:opacity-90',
        secondary: 'bg-secondary text-secondary-foreground hover:opacity-90',
        outline:
          'border-2 border-primary bg-transparent text-primary-navy hover:bg-info-bg/40',
        ghost: 'text-primary hover:bg-info-bg/60',
        destructive: 'bg-destructive text-destructive-foreground hover:opacity-90',
        danger: 'bg-destructive text-destructive-foreground hover:opacity-90',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-5 text-base',
        lg: 'h-13 px-6 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
// Default export keeps the legacy `import Button from '@/components/ui/button'`
// API (variant="primary"|"secondary"|"outline"|"ghost"|"danger", size sm/md/lg, asChild).
export default Button
