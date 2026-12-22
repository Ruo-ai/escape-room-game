import { cp, mkdir, readdir, stat, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildDossier } from './vendor/makefun-game.ts'

const root = fileURLToPath(new URL('.', import.meta.url))
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}

type Totals = {
  files: number
  bytes: number
}

function size(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 ** 2) return (bytes / 1024).toFixed(1) + ' KiB'
  return (bytes / 1024 ** 2).toFixed(2) + ' MiB'
}

// Screenshots may be absent. A permissions error still needs attention.
async function hasScreenshots(): Promise<boolean> {
  try {
    const info = await stat(join(root, 'screenshots'))
    if (!info.isDirectory()) throw new Error('Expected screenshots/ to be a directory')
    return true
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false
    throw error
  }
}

async function checkGame(): Promise<void> {
  const page = join(root, 'game', 'index.html')
  const info = await stat(page)
  if (!info.isFile() || info.size === 0) {
    throw new Error('The game needs a nonempty index.html at ' + page)
  }
}

// Measure the staged files so the report describes what the builder sees.
async function measure(directory: string): Promise<Totals> {
  const total = { files: 0, bytes: 0 }
  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      const nested = await measure(path)
      total.files += nested.files
      total.bytes += nested.bytes
    } else if (entry.isFile()) {
      total.files++
      total.bytes += (await stat(path)).size
    }
  }
  return total
}

async function stage(outDir: string, folder: 'game' | 'screenshots') {
  const source = join(root, folder)
  const destination = join(outDir, folder)
  await cp(source, destination, { recursive: true })

  const { files, bytes } = await measure(destination)
  const label = files === 1 ? 'file' : 'files'
  console.log(`  ${folder}/  ${files} ${label} (${size(bytes)})`)
}

async function packageDive() {
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output')
  console.log('Packaging The Last Dive in ' + outDir)
  await checkGame()
  const includeImages = await hasScreenshots()
  await mkdir(outDir, { recursive: true })

  await stage(outDir, 'game')
  if (includeImages) {
    await stage(outDir, 'screenshots')
  } else {
    console.log('  No screenshots supplied for this dive.')
  }

  // Keep the vendor output byte-for-byte, including its JSON formatting.
  const dossier = await buildDossier(outDir, caps)
  await writeFile(join(outDir, 'dossier.json'), dossier)
  console.log('  dossier.json  ' + size(Buffer.byteLength(dossier)))
  console.log('The Last Dive is ready.')
}

packageDive().catch((error: unknown) => {
  const reason = error instanceof Error ? error.message : String(error)
  console.error('Could not package The Last Dive. ' + reason)
  process.exitCode = 1
})
