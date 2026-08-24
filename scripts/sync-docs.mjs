import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const syncMappings = [
  {
    src: path.resolve(rootDir, 'docs/product'),
    dest: path.resolve(rootDir, 'src/pages/docs/product'),
    title: 'Product & Vision'
  },
  {
    src: path.resolve(rootDir, '../yonda-app/docs'),
    dest: path.resolve(rootDir, 'src/pages/docs/app'),
    title: 'Mobile App'
  },
  {
    src: path.resolve(rootDir, '../yonda-app/docs/design'),
    dest: path.resolve(rootDir, 'src/pages/docs/design'),
    title: 'Design & HUD'
  },
  {
    src: path.resolve(rootDir, '../yonda-cms/docs'),
    dest: path.resolve(rootDir, 'src/pages/docs/cms'),
    title: 'Geo-CMS'
  },
  {
    src: path.resolve(rootDir, '../yonda-api/docs'),
    dest: path.resolve(rootDir, 'src/pages/docs/api'),
    title: 'API & Pipeline'
  }
]

function syncDirectory(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) {
    console.log(`[sync-docs] Source directory not found (skipping): ${srcDir}`)
    return
  }

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true })
  }

  const entries = fs.readdirSync(srcDir, { withFileTypes: true })
  const meta = {}

  for (const entry of entries) {
    if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.mdx'))) {
      const srcFile = path.join(srcDir, entry.name)
      const targetName = entry.name.endsWith('.md') ? entry.name.replace(/\.md$/, '.mdx') : entry.name
      const destFile = path.join(destDir, targetName)

      fs.copyFileSync(srcFile, destFile)
      const baseName = targetName.replace(/\.mdx$/, '')
      const formattedTitle = baseName
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
      meta[baseName] = formattedTitle
      console.log(`[sync-docs] Synced: ${entry.name} -> ${destFile}`)
    }
  }

  // Write _meta.json if files exist
  if (Object.keys(meta).length > 0) {
    const metaPath = path.join(destDir, '_meta.json')
    const existingMeta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {}
    fs.writeFileSync(metaPath, JSON.stringify({ ...existingMeta, ...meta }, null, 2))
    console.log(`[sync-docs] Updated: ${metaPath}`)
  }
}

console.log('[sync-docs] Starting cross-repository doc consolidation...')
for (const mapping of syncMappings) {
  syncDirectory(mapping.src, mapping.dest)
}
console.log('[sync-docs] Documentation sync complete.')
