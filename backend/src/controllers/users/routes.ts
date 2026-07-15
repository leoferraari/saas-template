import { FastifyInstance } from "fastify";
import { register } from "./register.js";
import { auth } from "./auth.js";
import { authMiddleware } from "../../middleware/authMiddleware.js";

export async function usersRoutes(app: FastifyInstance) {
    app.post('/user', register)
    app.post('/auth', auth)

    app.get(
        "/users",
        { preHandler: [authMiddleware] },
        async (req, reply) => {
            return { message: "lista de usuários" }
        }
    )
}