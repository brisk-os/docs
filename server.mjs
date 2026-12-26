// Run directly, the built file listens, and then bun serves its default export too, on the same port.
import { app } from './dist/rsc/index.js'

app.listen(Number(process.env.PORT ?? 3000))
