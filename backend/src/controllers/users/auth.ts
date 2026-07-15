import bcrypt from "bcrypt"
import { prisma } from "../../lib/prisma.js"
import { FastifyRequest, FastifyReply } from "fastify"
import jwt from "jsonwebtoken"
import { RegisterBody } from "../../dto/auth.dto.js"


export async function auth(
  req: FastifyRequest<{ Body: RegisterBody }>,
  reply: FastifyReply
) {

 const { email, password } = req.body

 const user = await prisma.user.findUnique({
   where: { email }
 })

 if (!user) {
   return reply.status(401).send()
 }

 const valid = await bcrypt.compare(password, user.password)

 if (!valid) {
   return reply.status(401).send()
 }

 const token = jwt.sign(
   { userId: user.id },
   "secret",
   { expiresIn: "1d" }
 )

 return { token }
}