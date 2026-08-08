'use client'

import { Button } from './ui/Button'
import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

interface ConfirmModalProps {
  isOpen: boolean
  title: string
  description: string
  onConfirm: () => void
  onCancel: () => void
  confirmText?: string
  cancelText?: string
  isDestructive?: boolean
  isLoading?: boolean
}

export function ConfirmModal({
  isOpen, title, description, onConfirm, onCancel, confirmText = 'Ya', cancelText = 'Batal', isDestructive = false, isLoading = false
}: ConfirmModalProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!isOpen || !mounted) return null

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white border-4 border-ink shadow-[8px_8px_0px_#1A1A1A] p-6 max-w-md w-full flex flex-col gap-4 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-start">
          <h2 className="font-heading text-2xl font-black uppercase">{title}</h2>
          <button onClick={onCancel} disabled={isLoading} className="p-1 hover:bg-accent hover:text-white border-2 border-transparent hover:border-ink transition-colors disabled:opacity-50">
            <X size={20} />
          </button>
        </div>
        <p className="font-bold text-ink/80">{description}</p>
        <div className="flex gap-4 mt-4 justify-end">
          <Button variant="ghost" onClick={onCancel} disabled={isLoading}>
            {cancelText}
          </Button>
          <Button 
            className={isDestructive ? 'bg-error hover:bg-error/90 text-white border-error shadow-[4px_4px_0px_#8b0000]' : ''}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Memproses...' : confirmText}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  )
}
