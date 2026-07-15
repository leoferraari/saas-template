import Fastify from "fastify"
import { usersRoutes } from "./controllers/users/routes.js"

const app = Fastify()

app.get("/", async () => {
 return { message: "API running" }
})

app.register(usersRoutes)

app.listen({ port: 3333 })