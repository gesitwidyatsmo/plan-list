'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { CurrencyInput } from '@/components/ui/CurrencyInput'
import { SubmitButton } from '@/components/SubmitButton'
import { toast } from 'sonner'
import { addItem } from '@/app/actions'

export function AddItemForm({ groupId, projectId }: { groupId: string, projectId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [url, setUrl] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [loadingMetadata, setLoadingMetadata] = useState(false)
  const [metadata, setMetadata] = useState<{title: string, image: string} | null>(null)
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (filePreview) URL.revokeObjectURL(filePreview)
      setFilePreview(URL.createObjectURL(file))
    } else {
      setFilePreview(null)
    }
  }

  async function fetchMetadata(value: string) {
    if (!value.startsWith('http')) return
    setLoadingMetadata(true)
    try {
      const res = await fetch('/api/fetch-og', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: value })
      })
      if (res.ok) {
        const data = await res.json()
        setMetadata(data)
        if (data.image) setImageUrl(data.image)
      }
    } catch (err) {
      console.error(err)
    }
    setLoadingMetadata(false)
  }

  function handleUrlChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setUrl(value);
    
    // Simple debounce
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      fetchMetadata(value)
    }, 500)
  }

  if (!isOpen) {
    return (
      <div className="mt-2">
        <Button variant="secondary" onClick={() => setIsOpen(true)}>+ Tambah Barang</Button>
      </div>
    )
  }

  return (
    <div className="mt-4 p-6 border-2 border-ink bg-white shadow-[4px_4px_0px_#1A1A1A]">
      <h4 className="font-bold mb-6 font-heading text-xl">Tambah Barang Baru</h4>
      
      <form action={async (formData) => {
        formData.append('groupId', groupId)
        formData.append('projectId', projectId)
        formData.append('url', url)
        formData.append('image_url', imageUrl)
        
        if (!formData.get('name') && metadata?.title) {
          formData.set('name', metadata.title)
        }

        try {
          await addItem(formData)
          toast.success('Barang berhasil ditambahkan!')
          setIsOpen(false)
          setUrl('')
          setImageUrl('')
          setMetadata(null)
          if (filePreview) URL.revokeObjectURL(filePreview)
          setFilePreview(null)
        } catch (error) {
          toast.error('Gagal menambahkan barang')
        }
      }} className="flex flex-col gap-6">
        
        <div className="flex flex-col gap-2">
          <label className="font-bold text-sm uppercase">Link Produk</label>
          <Input 
            value={url} 
            onChange={handleUrlChange}
            placeholder="Paste link Tokopedia/Shopee..." 
            required 
          />
          {loadingMetadata && <span className="text-sm font-bold animate-pulse text-accent">Menarik data produk...</span>}
        </div>

        {(metadata || filePreview) && (
          <div className="flex gap-4 p-4 bg-paper border-2 border-ink items-center shadow-[2px_2px_0px_#1A1A1A]">
            {(filePreview || metadata?.image) ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={filePreview || metadata?.image} alt="Preview" className="w-16 h-16 object-cover border-2 border-ink flex-shrink-0" />
            ) : (
              <div className="w-16 h-16 bg-white border-2 border-ink flex items-center justify-center font-bold text-xs text-center p-1 flex-shrink-0">No Image</div>
            )}
            <div className="flex flex-col">
              <span className="font-bold text-sm line-clamp-2 leading-tight">{metadata?.title || 'Preview Gambar Baru'}</span>
              <span className="text-xs text-ink/70 mt-1">{filePreview ? 'Foto yang dipilih' : 'Data otomatis ditarik dari link'}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-2 col-span-2">
            <label className="font-bold text-sm uppercase">Nama Barang</label>
            <Input key={metadata?.title || 'empty'} name="name" defaultValue={metadata?.title} placeholder="Nama barang" required />
          </div>

          <div className="flex flex-col gap-2 col-span-2">
            <label className="font-bold text-sm uppercase">Upload Foto Sendiri (Opsional)</label>
            <Input type="file" name="image_file" accept="image/*" onChange={handleFileChange} className="file:mr-4 file:py-2 file:px-4 file:border-2 file:border-ink file:bg-accent file:text-white file:font-bold hover:file:bg-accent-blue cursor-pointer bg-white" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm uppercase">Harga (Rp)</label>
            <CurrencyInput name="price" placeholder="0" required />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-bold text-sm uppercase">Qty</label>
            <Input name="quantity" type="number" defaultValue="1" min="1" required />
          </div>

          <div className="flex flex-col gap-2 col-span-2">
            <label className="font-bold text-sm uppercase">Nama Toko (Opsional)</label>
            <Input name="store_name" placeholder="Cth: Depo Bangunan" />
          </div>
        </div>

        <div className="flex gap-2 justify-end mt-4 pt-4 border-t-2 border-ink border-dashed">
          <Button variant="ghost" type="button" onClick={() => {
            setIsOpen(false)
            if (filePreview) URL.revokeObjectURL(filePreview)
            setFilePreview(null)
          }}>Batal</Button>
          <SubmitButton loadingText="Menyimpan...">Simpan Barang</SubmitButton>
        </div>
      </form>
    </div>
  )
}
