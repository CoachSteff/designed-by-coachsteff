#!/usr/bin/env node
// Put the CoachSteff design rules into a project so its AI agents follow them.
//   node scripts/add-to-project.mjs ../my-new-app
// Copies ai-context/DESIGN_RULES.md and APP_FRAMEWORK.md to the project root (overwriting: the copy is never edited by hand),
// adds a .cursorrules pointer if none exists, and appends the Design section to AGENTS.md (or CLAUDE.md)
// unless it is already there. Pure Node, no dependencies.

import { existsSync, readFileSync, writeFileSync, appendFileSync, copyFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const target = resolve(process.argv[2] || '.')
if (!existsSync(target)) {
  console.error(`No such folder: ${target}`)
  process.exit(1)
}

copyFileSync(join(root, 'ai-context/DESIGN_RULES.md'), join(target, 'DESIGN_RULES.md'))
console.log('✓ DESIGN_RULES.md')
copyFileSync(join(root, 'ai-context/APP_FRAMEWORK.md'), join(target, 'APP_FRAMEWORK.md'))
console.log('✓ APP_FRAMEWORK.md')

const cursor = join(target, '.cursorrules')
if (!existsSync(cursor)) {
  copyFileSync(join(root, 'ai-context/.cursorrules'), cursor)
  console.log('✓ .cursorrules')
} else console.log('· .cursorrules exists, left alone (add a line pointing to DESIGN_RULES.md)')

const snippet = readFileSync(join(root, 'ai-context/AGENTS.snippet.md'), 'utf8')
const agentsFile = ['AGENTS.md', 'CLAUDE.md'].map((f) => join(target, f)).find(existsSync) ?? join(target, 'AGENTS.md')
const current = existsSync(agentsFile) ? readFileSync(agentsFile, 'utf8') : ''
if (current.includes('DESIGN_RULES.md')) console.log(`· ${agentsFile} already points to DESIGN_RULES.md`)
else {
  if (current) appendFileSync(agentsFile, `\n${snippet}`)
  else writeFileSync(agentsFile, `# AGENTS.md\n\n${snippet}`)
  console.log(`✓ ${agentsFile}`)
}

console.log(`
Next, in ${target}:
  npm i github:CoachSteff/designed-by-coachsteff @fontsource-variable/inter @fontsource-variable/fraunces
and follow "Use it in a new project" in the design system README.`)
