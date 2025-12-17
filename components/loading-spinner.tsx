import { Loader2 } from "lucide-react"

interface LoadingSpinnerProps {
  text?: string
  className?: string
}

export function LoadingSpinner({ text, className = "" }: LoadingSpinnerProps) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="text-center">
        <Loader2 className="mb-4 h-12 w-12 animate-spin text-navy" />
        {text && <p className="text-muted-foreground">{text}</p>}
      </div>
    </div>
  )
}
