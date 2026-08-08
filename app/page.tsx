import { prisma } from '@/lib/db';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CurrencyInput } from '@/components/ui/CurrencyInput';
import { createProject } from '@/app/actions';
import { ProjectCardActions } from '@/components/ProjectCardActions';
import { SubmitButton } from '@/components/SubmitButton';
import Link from 'next/link';

export default async function Home() {
	const session = await auth();
	if (!session?.user?.id) {
		redirect('/login');
	}

	const projects = await prisma.project.findMany({
		where: { user_id: session.user.id },
		orderBy: { createdAt: 'desc' },
		include: {
			groups: {
				include: { items: true }
			}
		}
	});

	return (
		<main className='max-w-5xl mx-auto p-8 flex flex-col gap-12'>
			<header className='flex flex-col gap-2 border-b-4 border-ink pb-8 mb-4'>
				<h1 className='font-heading text-5xl font-black uppercase tracking-tight'>PlanList</h1>
				<p className='text-ink/70 text-lg'>Universal Shopping Planner</p>
			</header>

			<section className='grid grid-cols-1 md:grid-cols-2 gap-8'>
				<div className='flex flex-col gap-4'>
					<h2 className='font-heading text-2xl font-bold'>Proyek Anda</h2>
					{projects.length === 0 ? (
						<div className="p-12 border-4 border-dashed border-ink/30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CjxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0idHJhbnNwYXJlbnQiPjwvcmVjdD4KPGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMxQTFBMUEiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PC9jaXJjbGU+Cjwvc3ZnPg==')] shadow-none flex items-center justify-center">
							<p className='font-bold text-center text-ink/70'>Belum ada proyek. Silakan buat proyek pertama Anda di sebelah kanan.</p>
						</div>
					) : (
						<div className='flex flex-col gap-4'>
							{projects.map((p) => (
								<Card key={p.id} className='hover:-translate-y-1 transition-transform overflow-hidden flex flex-col justify-between'>
									<Link href={`/project/${p.id}`} className="block flex-1">
										<CardHeader>
											<CardTitle className="hover:underline">{p.title}</CardTitle>
											<p className='font-bold mt-2 text-xl'>Budget: Rp {p.target_budget.toLocaleString('id-ID')}</p>
											
											{/* New enriched info */}
											<div className="flex flex-col gap-2 mt-4 text-sm font-bold text-ink/80">
												{(() => {
													let totalItems = 0;
													let totalSpent = 0;
													p.groups.forEach(g => {
														g.items.forEach(i => {
															totalItems++;
															if (i.status === 'BOUGHT' || i.status === 'SHIPPED') {
																totalSpent += (i.price * i.quantity);
															}
														});
													});
													const percentage = p.target_budget > 0 ? Math.min((totalSpent / p.target_budget) * 100, 100) : 0;
													return (
														<>
															<div className="flex justify-between mb-1">
																<span>{totalItems} Barang</span>
																<span>Rp {totalSpent.toLocaleString('id-ID')} Terpakai</span>
															</div>
															<div className="w-full bg-paper border-2 border-ink h-3">
																<div className={`h-full border-r-2 border-ink ${percentage > 90 ? 'bg-error' : 'bg-accent'}`} style={{ width: `${percentage}%` }}></div>
															</div>
														</>
													)
												})()}
											</div>
										</CardHeader>
									</Link>
									<ProjectCardActions project={p} />
								</Card>
							))}
						</div>
					)}
				</div>

				<div>
					<Card>
						<CardHeader>
							<CardTitle>Buat Proyek Baru</CardTitle>
						</CardHeader>
						<CardContent>
							<form
								action={createProject}
								className='flex flex-col gap-4'>
								<div className='flex flex-col gap-2'>
									<label className='font-bold text-sm uppercase'>Nama Proyek</label>
									<Input
										name='title'
										placeholder='Cth: Renovasi Dapur'
										required
									/>
								</div>
								<div className='flex flex-col gap-2'>
									<label className='font-bold text-sm uppercase'>Target Anggaran (Rp)</label>
									<CurrencyInput
										name='budget'
										placeholder='Contoh: 5.000.000'
										required
									/>
								</div>
								<SubmitButton
									className='mt-4 w-full'>
									Buat Proyek
								</SubmitButton>
							</form>
						</CardContent>
					</Card>
				</div>
			</section>
		</main>
	);
}
