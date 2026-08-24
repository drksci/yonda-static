import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { execSync } from 'child_process'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

console.log('🤖 [autopilot] Starting Yonda Autopilot Audit & Sync...')

// 1. Run Doc Sync
try {
  execSync('node ' + path.resolve(__dirname, 'sync-docs.mjs'), { stdio: 'inherit' })
} catch (e) {
  console.error('[autopilot] Failed to run sync-docs:', e)
}

// 2. Audit Sub-Projects
const subProjects = [
  { name: 'yonda-static', path: rootDir },
  { name: 'yonda-cms', path: path.resolve(rootDir, '../yonda-cms') },
  { name: 'yonda-api', path: path.resolve(rootDir, '../yonda-api') },
  { name: 'yonda-app', path: path.resolve(rootDir, '../yonda-app') }
]

console.log('\n🔍 [autopilot] Auditing documentation & license compliance across sub-projects:')
for (const proj of subProjects) {
  const hasLicense = fs.existsSync(path.join(proj.path, 'LICENSE'))
  const hasReadme = fs.existsSync(path.join(proj.path, 'README.md'))
  const hasAgents = fs.existsSync(path.join(proj.path, 'AGENTS.md'))
  const docsDir = path.join(proj.path, 'docs')
  const docsCount = fs.existsSync(docsDir) ? fs.readdirSync(docsDir, { recursive: true }).length : 0

  console.log(`  ✓ ${proj.name.padEnd(14)} | License: ${hasLicense ? 'OK' : 'MISSING'} | README: ${hasReadme ? 'OK' : 'MISSING'} | AGENTS: ${hasAgents ? 'OK' : 'MISSING'} | Docs: ${docsCount} files`)
}

console.log('\n✨ [autopilot] Autopilot pipeline completed successfully.')
