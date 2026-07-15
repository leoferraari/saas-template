import bcrypt from "bcrypt"
import { prisma } from "../../lib/prisma.js"
import { FastifyRequest, FastifyReply } from "fastify"
import { RegisterBody } from "../../dto/auth.dto.js"
import { z } from 'zod'

export async function register(
  req: FastifyRequest<{ Body: RegisterBody }>,
  reply: FastifyReply
) {

const registerBodySchema = z.object({
    name: z.string(),
    email: z.string().email(),
    password: z.string(),
})

 const { name, email, password } = registerBodySchema.parse(req.body)

    try {
        const hash = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hash
            }
        })

    } catch(err) {
        if (err) {
            return reply.status(409).send({ message: 'Já existe um usuário com este e-mail'})
        }

        return reply.status(500).send()
    }

    return reply.status(201).send()
}