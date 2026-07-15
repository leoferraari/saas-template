import { FastifyRequest, FastifyReply } from "fastify"
import jwt from "jsonwebtoken"

export async function authMiddleware(
  req: FastifyRequest,
  reply: FastifyReply
) {

  const authHeader = req.headers.authorization

  if (!authHeader) {
    return reply.status(401).send({ error: "Token não informado" })
  }

  const token = authHeader.split(" ")[1]

  try {

    const decoded = jwt.verify(token, "secret") as { userId: string }

    req.user = decoded

  } catch {

    return reply.status(401).send({ error: "Token inválido" })

  }

}