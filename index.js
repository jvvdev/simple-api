
import fastify from 'fastify'

const app = fastify()

app.get('/', () => {
    return { status: "ok" }
})

app.listen({ port: 8080, host: "0.0.0.0" }).then(() => {
    console.log('Server is running on port 8080')
})