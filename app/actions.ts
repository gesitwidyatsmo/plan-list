'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { ItemStatus } from '@prisma/client'
import { supabase } from '@/lib/supabase'
import { auth } from '@/auth'

async function uploadImage(file: File | null) {
  if (!file || file.size === 0) return null;
  const ext = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${ext}`
  
  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  const { error } = await supabase.storage
    .from('images')
    .upload(fileName, buffer, {
      contentType: file.type
    })
    
  if (error) {
    console.error('Supabase upload error:', error)
    throw new Error(`Gagal mengupload gambar ke Supabase: ${error.message}. Pastikan Anda sudah memberikan izin (Policy) INSERT untuk bucket 'images' di Supabase.`)
  }
  
  const { data: { publicUrl } } = supabase.storage
    .from('images')
    .getPublicUrl(fileName)
    
  return publicUrl
}

async function deleteImage(imageUrl: string | null) {
  if (!imageUrl) return;
  // Supabase storage public url format: .../storage/v1/object/public/images/[fileName]
  const match = imageUrl.match(/\/images\/(.+)$/);
  if (match) {
    const fileName = match[1];
    const { error } = await supabase.storage.from('images').remove([fileName]);
    if (error) {
      console.error('Failed to delete image from Supabase Storage:', error);
    } else {
      console.log('Successfully deleted old image:', fileName);
    }
  }
}

async function verifyProjectAccess(projectId: string) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const project = await prisma.project.findFirst({
    where: { id: projectId, user_id: session.user.id }
  })
  
  if (!project) throw new Error("Forbidden: You don't have access to this project")
  return session
}

export async function createProject(formData: FormData) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const title = formData.get('title') as string
  const budget = parseFloat(formData.get('budget') as string)
  
  const project = await prisma.project.create({
    data: {
      title,
      target_budget: budget,
      user_id: session.user.id
    }
  })
  
  redirect(`/project/${project.id}`)
}

export async function updateProject(projectId: string, formData: FormData) {
  await verifyProjectAccess(projectId);
  const title = formData.get('title') as string
  const budget = parseFloat(formData.get('budget') as string)

  await prisma.project.update({
    where: { id: projectId },
    data: { title, target_budget: budget }
  })
  revalidatePath(`/project/${projectId}`)
  revalidatePath(`/`)
}

export async function deleteProject(projectId: string) {
  await verifyProjectAccess(projectId);
  await prisma.project.delete({
    where: { id: projectId }
  })
  revalidatePath(`/`)
}

export async function createGroup(projectId: string, formData: FormData) {
  await verifyProjectAccess(projectId);
  const name = formData.get('name') as string
  
  await prisma.group.create({
    data: {
      name,
      project_id: projectId
    }
  })
  
  revalidatePath(`/project/${projectId}`)
}

export async function deleteItem(itemId: string, projectId: string) {
  await verifyProjectAccess(projectId);
  const item = await prisma.item.findUnique({ where: { id: itemId } })
  if (item?.image_url) {
    await deleteImage(item.image_url)
  }
  
  await prisma.item.delete({
    where: { id: itemId }
  })
  revalidatePath(`/project/${projectId}`)
}

export async function deleteGroup(groupId: string, projectId: string) {
  await verifyProjectAccess(projectId);
  await prisma.group.delete({
    where: { id: groupId }
  })
  revalidatePath(`/project/${projectId}`)
}

export async function addItem(formData: FormData) {
  const projectId = formData.get('projectId') as string;
  await verifyProjectAccess(projectId);
  const groupId = formData.get('groupId') as string;
  
  const imageFile = formData.get('image_file') as File | null;
  let finalImageUrl = formData.get('image_url') as string;
  
  if (imageFile && imageFile.size > 0) {
    const uploadedUrl = await uploadImage(imageFile);
    if (uploadedUrl) finalImageUrl = uploadedUrl;
  }

  await prisma.item.create({
    data: {
      group_id: groupId,
      url: formData.get('url') as string,
      name: formData.get('name') as string,
      image_url: finalImageUrl,
      price: parseFloat(formData.get('price') as string || '0'),
      quantity: parseInt(formData.get('quantity') as string || '1'),
      store_name: formData.get('store_name') as string
    }
  })
  
  revalidatePath(`/project/${projectId}`)
}

export async function updateItem(formData: FormData) {
  const itemId = formData.get('itemId') as string;
  const projectId = formData.get('projectId') as string;
  await verifyProjectAccess(projectId);
  
  const imageFile = formData.get('image_file') as File | null;
  let finalImageUrl = formData.get('image_url') as string;
  
  if (imageFile && imageFile.size > 0) {
    const uploadedUrl = await uploadImage(imageFile);
    if (uploadedUrl) {
      finalImageUrl = uploadedUrl;
      // Fetch old item to delete old image
      const oldItem = await prisma.item.findUnique({ where: { id: itemId } });
      if (oldItem?.image_url && oldItem.image_url !== uploadedUrl) {
        await deleteImage(oldItem.image_url);
      }
    }
  }

  await prisma.item.update({
    where: { id: itemId },
    data: {
      name: formData.get('name') as string,
      price: parseFloat(formData.get('price') as string || '0'),
      quantity: parseInt(formData.get('quantity') as string || '1'),
      store_name: formData.get('store_name') as string,
      image_url: finalImageUrl
    }
  })
  revalidatePath(`/project/${projectId}`)
}

export async function updateItemStatus(itemId: string, projectId: string, status: ItemStatus) {
  await verifyProjectAccess(projectId);
  await prisma.item.update({
    where: { id: itemId },
    data: { status }
  })
  revalidatePath(`/project/${projectId}`)
  revalidatePath(`/share/${projectId}`) // Revalidate share page
}
