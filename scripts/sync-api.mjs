// Copies the API description and the error list from the Brisk source code, where tests check them.
// Usage: npm run sync -- ../brisk
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'

const source = join(process.argv[2] ?? '../brisk', 'api')
const read = (name) => parse(readFileSync(join(source, name), 'utf8'))

const api = read('openapi.yaml')
api.info.summary = 'The Brisk accounting API.'
api.info.description = readFileSync('scripts/api-introduction.md', 'utf8').trim()
api.servers = [{ url: 'https://your-brisk-address', description: 'The web address where you open Brisk' }]
const text = JSON.stringify(api, null, 2).replaceAll('Every code is explained at `/docs/api/errors`.', 'Every code is explained at `/errors`.')

const leak = text.match(/.*(private development|in the repository|docs\/api\.md|BRI-\d|staging).*/i)
if (leak) throw new Error(`Not meant for the public docs: ${leak[0].trim().slice(0, 200)}`)

// `<` and `{` start a component or an expression in MDX, except inside code.
const mdx = (value) => value.replace(/(`[^`]*`)|([<{])/g, (_, code, sign) => code ?? `\\${sign}`)
const groups = read('errors.yaml').map(({ title, codes }) => {
    const entries = codes.map(({ code, means, fix }) => `### ${code}\n\n${mdx(means)}\n\n**What to do:** ${mdx(fix)}`)
    return `## ${title}\n\n${entries.join('\n\n')}`
})

writeFileSync('openapi.json', `${text}\n`)
writeFileSync(
    'errors.mdx',
    `---
title: Error codes
description: What each error code means, and what to do about it.
---

{/* Made by scripts/sync-api.mjs. Change api/errors.yaml in the Brisk source code instead. */}

An error has a \`code\` for your software and a message for people. Match on the \`code\`, because messages can change.

${groups.join('\n\n')}
`,
)
console.log(`${Object.keys(api.paths).length} addresses, ${groups.length} groups of errors`)
