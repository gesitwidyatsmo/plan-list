'use client'

import { useState, useTransition } from 'react'
import { deleteGroup } from '@/app/actions'
import { toast } from 'sonner'
import { ConfirmModal } from './ConfirmModal'

export function DeleteGroupButton({ groupId, projectId }: { groupId: string, projectId: string }) {
  const [showModal, setShowModal] = useState(false)
  const [isPending, startTransition] = useTransition()

  return (
    <>
      <button 
        type="button"
        className="text-error hover:underline text-sm font-bold flex items-center gap-1 mb-1 p-0 h-auto bg-transparent border-0 shadow-none hover:translate-x-0 hover:translate-y-0 active:translate-x-0 active:translate-y-0"
        onClick={(e) => {
          e.preventDefault()
          setShowModal(true)
        }}
      >
        Hapus Grup
      </button>

      <ConfirmModal 
        isOpen={showModal}
        title="Hapus Grup"
        description="Apakah Anda yakin ingin menghapus grup ini beserta semua barang di dalamnya? Tindakan ini tidak dapat dibatalkan."
        confirmText="Hapus Permanen"
        isDestructive={true}
        isLoading={isPending}
        onCancel={() => setShowModal(false)}
        onConfirm={() => {
          startTransition(async () => {
            try {
              await deleteGroup(groupId, projectId)
              toast.success('Grup berhasil dihapus')
              setShowModal(false)
            } catch (err) {
              toast.error('Gagal menghapus grup')
            }
          })
        }}
      />
    </>
  )
}
