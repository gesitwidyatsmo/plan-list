import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max: number;
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, value, max, ...props }, ref) => {
    // Avoid division by zero
    const safeMax = max > 0 ? max : 1;
    const percentage = Math.min(Math.max((value / safeMax) * 100, 0), 100);
    const isOverBudget = value > max;

    return (
      <div
        ref={ref}
        className={cn("relative w-full h-8 border-2 border-ink bg-white overflow-hidden flex", className)}
        {...props}
      >
        <div
          className={cn(
            "h-full border-r-2 border-ink transition-all duration-300 ease-in-out",
            isOverBudget ? "bg-error" : "bg-success"
          )}
          style={{ width: `${percentage}%` }}
        />
        {/* Remaining space */}
        <div className="flex-1 bg-paper" />
      </div>
    )
  }
)
ProgressBar.displayName = "ProgressBar"

export { ProgressBar }
