import { prisma } from '@/lib/db'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { ItemCard } from '@/components/ItemCard'
import Link from 'next/link'

export default async function SharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const project = await prisma.project.findUnique({
    where: { share_token: token },
    include: {
      groups: {
        include: { items: true }
      }
    }
  })

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center flex flex-col gap-4 mt-20">
        <h1 className="font-heading text-4xl font-black uppercase">404</h1>
        <p className="font-bold">Proyek tidak ditemukan atau link sudah tidak berlaku.</p>
        <Link href="/" className="text-accent underline font-bold">Kembali ke Beranda</Link>
      </div>
    )
  }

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

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-8 flex flex-col gap-8 md:gap-12">
      <header className="flex flex-col gap-6">
        <div className="flex justify-between items-center bg-accent text-white px-4 py-2 font-bold text-sm shadow-[4px_4px_0px_#1A1A1A] border-2 border-ink">
          <span>Anda sedang melihat proyek dalam mode Read-Only.</span>
          <Link href="/" className="underline hover:text-ink transition-colors">Buat PlanList Anda</Link>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mt-4">
          <h1 className="font-heading text-4xl md:text-5xl font-black tracking-tight uppercase leading-none">{project.title}</h1>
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
            </div>
            
            <div className="flex flex-col gap-4">
              {group.items.length === 0 && (
                <div className="p-6 border-2 border-dashed border-ink/40 text-center font-bold text-ink/60">
                  Grup ini masih kosong.
                </div>
              )}
              {group.items.map(item => (
                <ItemCard key={item.id} item={item} projectId={project.id} readOnly />
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}
