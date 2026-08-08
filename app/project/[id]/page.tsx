import { prisma } from '@/lib/db'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { createGroup, deleteGroup } from '@/app/actions'
import { AddItemForm } from '@/components/AddItemForm'
import { ItemCard } from '@/components/ItemCard'
import { DeleteGroupButton } from '@/components/DeleteGroupButton'
import { ShareButton } from '@/components/ShareButton'
import { SubmitButton } from '@/components/SubmitButton'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default async function ProjectDetails({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect('/login');
  }

  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { 
      id,
      user_id: session.user.id
    },
    include: {
      groups: {
        include: { items: true }
      }
    }
  })

  if (!project) {
    return <div className="p-8 font-bold">Proyek tidak ditemukan atau Anda tidak memiliki akses.</div>
  }

  // Calculate total spent and planned
  let totalSpent = 0;
  let totalPlanned = 0;
  project.groups.forEach(group => {
    group.items.forEach(item => {
      const cost = item.price * item.quantity;
      totalPlanned += cost;
      if (item.status === 'BOUGHT' || item.status === 'SHIPPED') {
        totalSpent += cost;
      }
    })
  });

  const createGroupWithId = createGroup.bind(null, project.id);

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-8 flex flex-col gap-8 md:gap-12">
      <header className="flex flex-col gap-6">
        <Link href="/" className="inline-flex items-center gap-2 font-bold hover:underline w-max">
          <ArrowLeft size={16} /> Kembali ke Dashboard
        </Link>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="font-heading text-4xl md:text-5xl font-black tracking-tight uppercase leading-none">{project.title}</h1>
            {project.share_token && <ShareButton shareToken={project.share_token} />}
          </div>
          <div className="text-left md:text-right border-2 border-ink p-4 bg-white shadow-[4px_4px_0px_#1A1A1A]">
            <span className="font-bold text-sm uppercase">Total Anggaran</span>
            <p className="font-heading text-2xl font-black">Rp {project.target_budget.toLocaleString('id-ID')}</p>
          </div>
        </div>
        
        <div className="flex flex-col gap-2 mt-4 bg-paper p-4 border-2 border-ink shadow-[4px_4px_0px_#1A1A1A]">
          <div className="flex flex-col md:flex-row justify-between font-bold text-sm uppercase mb-2 gap-2">
            <span>Terpakai: Rp {totalSpent.toLocaleString('id-ID')} (Direncanakan: Rp {totalPlanned.toLocaleString('id-ID')})</span>
            <span>Sisa Anggaran: Rp {Math.max(project.target_budget - totalSpent, 0).toLocaleString('id-ID')}</span>
          </div>
          <ProgressBar value={totalSpent} max={project.target_budget} />
        </div>
      </header>

      <section className="flex flex-col gap-12">
        {project.groups.map(group => (
          <div key={group.id} className="flex flex-col gap-6">
            
            <div className="flex justify-between items-end border-b-4 border-ink pb-2">
              <h3 className="font-heading text-3xl font-black pr-8">
                {group.name}
              </h3>
              <form action={deleteGroup.bind(null, group.id, project.id)}>
                <DeleteGroupButton />
              </form>
            </div>
            
            <div className="flex flex-col gap-4">
              {group.items.length === 0 && (
                <div className="p-6 border-2 border-dashed border-ink/40 text-center font-bold text-ink/60">
                  Grup ini masih kosong. Tambahkan barang pertama Anda.
                </div>
              )}
              {group.items.map(item => (
                <ItemCard key={item.id} item={item} projectId={project.id} />
              ))}
            </div>

            <AddItemForm groupId={group.id} projectId={project.id} />
          </div>
        ))}

        <Card className="mt-8 bg-paper border-dashed border-4 border-ink shadow-none">
          <CardHeader>
            <CardTitle>Tambah Grup Baru</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createGroupWithId} className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex flex-col gap-2 flex-1 w-full">
                <label className="font-bold text-sm uppercase">Nama Grup (Cth: Furnitur Utama)</label>
                <Input name="name" placeholder="Furnitur Utama" required />
              </div>
              <SubmitButton className="w-full md:w-auto">Tambah Grup</SubmitButton>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  )
}
