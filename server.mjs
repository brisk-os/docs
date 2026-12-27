// Run directly, the built file listens, and then bun serves its default export too, on the same port.
import { app } from './dist/rsc/index.js'

// Railway receives https and passes it on as http. Links in /llms.txt must say what the visitor used.
const handle = app.handle.bind(app)
app.handle = (request, ...rest) => {
    const url = new URL(request.url)
    if (request.headers.get('x-forwarded-proto') !== 'https' || url.protocol === 'https:') return handle(request, ...rest)
    url.protocol = 'https:'
    return handle(new Request(url, request), ...rest)
}

app.listen(Number(process.env.PORT ?? 3000))
