'use client'

import { useFormStatus } from 'react-dom'
import { Button, ButtonProps } from '@/components/ui/Button'
import { Loader2 } from 'lucide-react'

interface SubmitButtonProps extends ButtonProps {
  loadingText?: string
}

export function SubmitButton({ children, loadingText = 'Memproses...', disabled, ...props }: SubmitButtonProps) {
  const { pending } = useFormStatus()
  
  return (
    <Button type="submit" disabled={pending || disabled} {...props}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin inline" /> : null}
      {pending ? loadingText : children}
    </Button>
  )
}
