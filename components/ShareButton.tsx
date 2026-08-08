'use client'

import { Button } from './ui/Button'
import { Share2 } from 'lucide-react'
import { toast } from 'sonner'
import { useEffect, useState } from 'react'

export function ShareButton({ shareToken }: { shareToken: string }) {
  const [origin, setOrigin] = useState('')

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  const handleShare = async () => {
    const url = `${origin}/share/${shareToken}`
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Link berhasil disalin ke clipboard!')
    } catch (err) {
      toast.error('Gagal menyalin link')
    }
  }

  if (!origin) return null

  return (
    <Button variant="secondary" onClick={handleShare} className="gap-2">
      <Share2 size={16} />
      Bagikan Proyek
    </Button>
  )
}
