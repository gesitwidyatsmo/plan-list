'use client'

import { SubmitButton } from '@/components/SubmitButton'

export function DeleteGroupButton() {
  return (
    <SubmitButton 
      variant="ghost"
      className="text-error hover:underline text-sm font-bold flex items-center gap-1 mb-1 p-0 h-auto bg-transparent border-0 shadow-none hover:translate-x-0 hover:translate-y-0 active:translate-x-0 active:translate-y-0"
      loadingText="Menghapus..."
      onClick={(e) => {
        if (!confirm('Apakah Anda yakin ingin menghapus grup ini beserta semua barang di dalamnya?')) {
          e.preventDefault()
        }
      }}
    >
      Hapus Grup
    </SubmitButton>
  )
}
