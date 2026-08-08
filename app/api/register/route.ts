import { NextResponse as Response } from "next/server"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return Response.json({ message: "Email dan password harus diisi" }, { status: 400 })
    }

    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return Response.json({ message: "Email sudah terdaftar" }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword
      }
    })

    return Response.json({ message: "Registrasi berhasil" }, { status: 201 })
  } catch (error) {
    console.error("Registrasi error:", error)
    return Response.json({ message: "Terjadi kesalahan pada server" }, { status: 500 })
  }
}
