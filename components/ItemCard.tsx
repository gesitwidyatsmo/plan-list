'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { CurrencyInput } from '@/components/ui/CurrencyInput'
import { ExternalLink, Trash2, Edit2, Check, X } from 'lucide-react'
import { deleteItem, updateItem, updateItemStatus } from '@/app/actions'
import { SubmitButton } from '@/components/SubmitButton'
import { toast } from 'sonner'
import { ConfirmModal } from './ConfirmModal'
import type { Item, ItemStatus } from '@prisma/client'

export function ItemCard({ item, projectId, readOnly = false }: { item: Item, projectId: string, readOnly?: boolean }) {
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
      setImagePreview(URL.createObjectURL(file))
    } else {
      setImagePreview(null)
    }
  }

  const cancelEdit = () => {
    setIsEditing(false)
    if (imagePreview) URL.revokeObjectURL(imagePreview)
    setImagePreview(null)
  }

  if (isEditing) {
    return (
      <Card className="flex flex-col p-6 gap-6 shadow-[4px_4px_0px_#1A1A1A]">
        <h4 className="font-bold font-heading text-xl">Edit Barang</h4>
        <form action={async (formData) => {
          formData.append('itemId', item.id)
          formData.append('projectId', projectId)
          formData.append('image_url', item.image_url || '')
          
          try {
            await updateItem(formData)
            toast.success('Barang berhasil diupdate')
            setIsEditing(false)
          } catch (e) {
            toast.error('Gagal mengupdate barang')
          }
        }} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2 col-span-2">
              <label className="font-bold text-xs uppercase">Nama Barang</label>
              <Input name="name" defaultValue={item.name} required />
            </div>
            <div className="flex flex-col gap-2 col-span-2">
              <label className="font-bold text-xs uppercase">Ganti Foto (Opsional)</label>
              <div className="flex gap-4 items-start">
                {(imagePreview || item.image_url) ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={imagePreview || item.image_url || undefined} alt="Preview" className="w-16 h-16 object-cover border-2 border-ink flex-shrink-0" />
                ) : null}
                <Input type="file" name="image_file" accept="image/*" onChange={handleImageChange} className="file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink file:bg-paper file:font-bold hover:file:bg-accent-blue cursor-pointer bg-white" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-xs uppercase">Harga</label>
              <CurrencyInput name="price" defaultValue={item.price} required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-xs uppercase">Qty</label>
              <Input name="quantity" type="number" defaultValue={item.quantity} min="1" required />
            </div>
            <div className="flex flex-col gap-2 col-span-2">
              <label className="font-bold text-xs uppercase">Toko (Opsional)</label>
              <Input name="store_name" defaultValue={item.store_name || ''} />
            </div>
          </div>
          <div className="flex gap-2 justify-end mt-2 pt-4 border-t-2 border-ink border-dashed">
            <Button variant="ghost" type="button" onClick={cancelEdit}>
              <X size={16} className="mr-2" /> Batal
            </Button>
            <SubmitButton loadingText="Menyimpan...">
              <Check size={16} className="mr-2" /> Simpan
            </SubmitButton>
          </div>
        </form>
      </Card>
    )
  }

  return (
    <Card className={`flex flex-col md:flex-row items-stretch p-0 overflow-hidden hover:-translate-y-1 transition-all ${isDeleting ? 'opacity-0 scale-95' : ''} ${item.status !== 'PLANNED' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
      {item.image_url ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src={item.image_url} alt={item.name} className="w-full md:w-40 h-40 md:h-auto object-cover border-b-2 md:border-b-0 md:border-r-2 border-ink" />
      ) : (
        <div className="w-full md:w-40 h-40 bg-paper border-b-2 md:border-b-0 md:border-r-2 border-ink flex items-center justify-center font-bold text-sm text-ink/50 text-center p-2">No Image</div>
      )}
      <div className="flex-1 p-6 flex flex-col justify-between gap-4 bg-white group">
        <div className="flex flex-col md:flex-row justify-between items-start gap-4">
          <a href={item.url} target="_blank" rel="noreferrer" className="font-bold text-lg hover:underline line-clamp-2 inline-flex gap-2 items-start">
            {item.name}
            <ExternalLink size={16} className="mt-1 opacity-50 flex-shrink-0" />
          </a>
          <span className="font-heading font-black text-2xl whitespace-nowrap bg-paper px-3 py-1 border-2 border-ink shadow-[2px_2px_0px_#1A1A1A]">
            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
          </span>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 pt-4 border-t-2 border-ink/20 border-dashed">
          <div className="flex flex-wrap gap-4 text-sm font-bold text-ink/80">
            <span className="bg-paper px-2 py-1 border-2 border-ink">Rp {item.price.toLocaleString('id-ID')} x {item.quantity}</span>
            {item.store_name && <span className="bg-paper px-2 py-1 border-2 border-ink">Toko: {item.store_name}</span>}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 items-center">
            {readOnly ? (
              <span className={`px-3 py-1 font-bold text-sm border-2 border-ink shadow-[2px_2px_0px_#1A1A1A] ${item.status === 'BOUGHT' ? 'bg-success text-white' : item.status === 'SHIPPED' ? 'bg-accent-blue text-white' : 'bg-paper text-ink'}`}>
                {item.status === 'BOUGHT' ? 'Sudah Dibeli' : item.status === 'SHIPPED' ? 'Sedang Dikirim' : 'Belum Dibeli'}
              </span>
            ) : (
              <>
                <select
                  value={item.status}
                  onChange={async (e) => {
                    const newStatus = e.target.value as ItemStatus
                    // Optimistic UI update could be added here, but for now just toast
                    try {
                      await updateItemStatus(item.id, projectId, newStatus)
                      toast.success('Status barang diupdate')
                    } catch(error) {
                      toast.error('Gagal mengupdate status')
                    }
                  }}
                  className={`p-2 border-2 border-ink transition-colors shadow-[2px_2px_0px_#1A1A1A] font-bold text-sm cursor-pointer outline-none ${item.status === 'BOUGHT' ? 'bg-success text-white' : item.status === 'SHIPPED' ? 'bg-accent-blue text-white' : 'bg-paper hover:bg-accent hover:text-white'}`}
                >
                  <option value="PLANNED" className="bg-white text-ink">Belum Dibeli</option>
                  <option value="BOUGHT" className="bg-white text-ink">Sudah Dibeli</option>
                  <option value="SHIPPED" className="bg-white text-ink">Sedang Dikirim</option>
                </select>
                <div className="flex gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="p-2 bg-paper border-2 border-ink hover:bg-accent hover:text-white transition-colors shadow-[2px_2px_0px_#1A1A1A] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                    title="Edit"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    onClick={async () => {
                      setShowDeleteModal(true)
                    }}
                    className="p-2 bg-paper border-2 border-ink hover:bg-error hover:text-white transition-colors shadow-[2px_2px_0px_#1A1A1A] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                    title="Hapus"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal 
        isOpen={showDeleteModal}
        title="Hapus Barang"
        description={`Apakah Anda yakin ingin menghapus "${item.name}"?`}
        confirmText="Hapus"
        isDestructive={true}
        isLoading={isDeleting}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={async () => {
          setIsDeleting(true)
          try {
            await deleteItem(item.id, projectId)
            toast.success('Barang dihapus')
            setShowDeleteModal(false)
          } catch (e) {
            setIsDeleting(false)
            toast.error('Gagal menghapus barang')
          }
        }}
      />
    </Card>
  )
}
