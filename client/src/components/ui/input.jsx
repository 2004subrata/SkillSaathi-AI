import * as React from 'react'
import { cn } from '@/lib/utils'

/**
 * Official shadcn/ui Input primitive (bare input), styled with SkillSaathi
 * design tokens: h-11 (44px form controls), rounded-input (10px),
 * border-input / bg-card / ring per DESIGN.md.
 */
const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-input border border-input bg-card px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
})
Input.displayName = 'Input'

/**
 * Labeled field composite used across SkillSaathi forms (label, hint and
 * error states with ARIA wiring). Built on the official Input primitive.
 */
function InputField({ className, label, error, hint, id, ...props }) {
  const inputId = id || props.name
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text-secondary"
        >
          {label}
        </label>
      )}
      <Input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={cn(
          error &&
            'border-destructive focus:ring-destructive/20 focus:border-destructive',
          className
        )}
        {...props}
      />
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-xs font-medium text-destructive"
        >
          {error}
        </p>
      )}
    </div>
  )
}
InputField.displayName = 'InputField'

export { Input, InputField }
// Default export keeps the legacy `import Input from '@/components/ui/input'`
// API (label, hint, error, name, ...).
export default InputField
