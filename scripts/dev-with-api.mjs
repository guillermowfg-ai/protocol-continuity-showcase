import { createServer } from 'node:http'
import { createServer as createViteServer } from 'vite'
import { handleHandoffRequest } from '../api/handoff.mjs'

const host = '127.0.0.1'
const port = Number.parseInt(process.env.PORT ?? '5173', 10)

const vite = await createViteServer({
  server: {
    middlewareMode: true,
  },
  appType: 'spa',
})

const server = createServer(async (request, response) => {
  try {
    if (request.url === '/api/handoff') {
      await handleHandoffRequest(request, response)
      return
    }

    vite.middlewares(request, response)
  } catch {
    response.statusCode = 500
    response.setHeader('Content-Type', 'application/json')
    response.end(JSON.stringify({
      ok: false,
      error: {
        type: 'server_error',
        message: 'The local development server could not complete the request.',
      },
    }))
  }
})

server.listen(port, host, () => {
  console.log(`Protocol showcase dev server listening at http://${host}:${port}/`)
})

async function shutdown() {
  await vite.close()
  server.close(() => {
    process.exit(0)
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
