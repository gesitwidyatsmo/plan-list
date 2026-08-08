'use client'

import { useState } from 'react'
import { Edit2, Trash2 } from 'lucide-react'
import { deleteProject, updateProject } from '@/app/actions'
import { toast } from 'sonner'
import { Button } from './ui/Button'
import { Input } from './ui/Input'
import { CurrencyInput } from './ui/CurrencyInput'
import { SubmitButton } from './SubmitButton'
import { ConfirmModal } from './ConfirmModal'
import type { Project } from '@prisma/client'

export function ProjectCardActions({ project }: { project: Project }) {
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  if (isEditing) {
    return (
      <form action={async (formData) => {
        try {
          await updateProject(project.id, formData)
          toast.success('Proyek diupdate')
          setIsEditing(false)
        } catch (e) {
          toast.error('Gagal mengupdate proyek')
        }
      }} className="flex flex-col gap-2 w-full p-4 bg-paper/50 border-t-2 border-ink">
        <Input name="title" defaultValue={project.title} required />
        <CurrencyInput name="budget" defaultValue={project.target_budget} required />
        <div className="flex gap-2">
          <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="flex-1">Batal</Button>
          <SubmitButton className="flex-1">Simpan</SubmitButton>
        </div>
      </form>
    )
  }

  return (
    <>
      <div className="flex gap-2 p-2 justify-end bg-paper/30 border-t-2 border-ink">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            setIsEditing(true)
          }}
          className="p-2 hover:bg-accent hover:text-white transition-colors rounded-md"
          title="Edit Proyek"
        >
          <Edit2 size={16} />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            setShowDeleteModal(true)
          }}
          className="p-2 hover:bg-error hover:text-white transition-colors rounded-md text-error"
          title="Hapus Proyek"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <ConfirmModal 
        isOpen={showDeleteModal}
        title="Hapus Proyek"
        description={`Apakah Anda yakin ingin menghapus proyek "${project.title}" secara permanen beserta seluruh grup dan barang di dalamnya?`}
        confirmText="Hapus Proyek"
        isDestructive={true}
        isLoading={isDeleting}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={async () => {
          setIsDeleting(true)
          try {
            await deleteProject(project.id)
            toast.success('Proyek dihapus')
            setShowDeleteModal(false)
          } catch (err) {
            toast.error('Gagal menghapus proyek')
            setIsDeleting(false)
          }
        }}
      />
    </>
  )
}
