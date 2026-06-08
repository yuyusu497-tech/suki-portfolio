import { mkdir, writeFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import path from 'node:path'
import { promisify } from 'node:util'

const SOURCE_URL = 'https://evolink.ai/zh/gpt-image-2-prompts'
const ROOT = process.cwd()
const DATA_FILE = path.join(ROOT, 'src/data/prompt-library.json')
const IMAGE_DIR = path.join(ROOT, 'public/prompt-library/images')
const PUBLIC_IMAGE_PREFIX = '/prompt-library/images'
const execFileAsync = promisify(execFile)

function decodeNextFlight(html) {
  const chunks = []
  const flightScriptPattern = /<script>self\.__next_f\.push\(\[1,"([\s\S]*?)"\]\)<\/script>/g

  for (const match of html.matchAll(flightScriptPattern)) {
    try {
      chunks.push(JSON.parse(`"${match[1]}"`))
    } catch {
      // Some framework chunks are not useful for prompt data. Ignore them.
    }
  }

  return chunks.join('')
}

function findJsonArrayAfter(source, key) {
  const keyIndex = source.indexOf(key)
  if (keyIndex === -1) {
    throw new Error(`Could not find ${key}`)
  }

  const start = source.indexOf('[', keyIndex)
  if (start === -1) {
    throw new Error(`Could not find array after ${key}`)
  }

  let depth = 0
  let inString = false
  let escaped = false

  for (let index = start; index < source.length; index += 1) {
    const char = source[index]

    if (inString) {
      if (escaped) {
        escaped = false
      } else if (char === '\\') {
        escaped = true
      } else if (char === '"') {
        inString = false
      }
      continue
    }

    if (char === '"') {
      inString = true
    } else if (char === '[') {
      depth += 1
    } else if (char === ']') {
      depth -= 1
      if (depth === 0) {
        return source.slice(start, index + 1)
      }
    }
  }

  throw new Error(`Could not find closing array for ${key}`)
}

async function curlBuffer(url) {
  const { stdout } = await execFileAsync(
    'curl',
    [
      '-L',
      '--fail',
      '--silent',
      '--show-error',
      '--compressed',
      '--user-agent',
      'Mozilla/5.0 prompt-library-archiver/1.0',
      url,
    ],
    {
      encoding: 'buffer',
      maxBuffer: 1024 * 1024 * 64,
    },
  )

  return stdout
}

function imageExtension(url) {
  const pathname = new URL(url).pathname
  const ext = path.extname(pathname).toLowerCase()

  if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
    return ext === '.jpeg' ? '.jpg' : ext
  }

  return '.jpg'
}

async function downloadImage(prompt, index) {
  if (!prompt.mediaUrl) return null

  const ext = imageExtension(prompt.mediaUrl)
  const filename = `${String(index + 1).padStart(3, '0')}-${prompt.slug}${ext}`
  const filepath = path.join(IMAGE_DIR, filename)
  const bytes = await curlBuffer(prompt.mediaUrl)

  await writeFile(filepath, bytes)

  return {
    image: `${PUBLIC_IMAGE_PREFIX}/${filename}`,
    imageBytes: bytes.length,
  }
}

async function main() {
  await mkdir(path.dirname(DATA_FILE), { recursive: true })
  await mkdir(IMAGE_DIR, { recursive: true })

  const html = (await curlBuffer(SOURCE_URL)).toString('utf8')
  const decodedFlight = decodeNextFlight(html)
  const prompts = JSON.parse(findJsonArrayAfter(decodedFlight, '"prompts":'))

  const items = []

  for (let index = 0; index < prompts.length; index += 1) {
    const prompt = prompts[index]
    const downloaded = await downloadImage(prompt, index)

    items.push({
      id: prompt.slug,
      title: prompt.i18n?.zh?.title || prompt.title,
      sourceTitle: prompt.title,
      category: prompt.category,
      difficulty: prompt.difficulty,
      duration: prompt.duration,
      tags: prompt.tags || [],
      summary: prompt.i18n?.zh?.summary || prompt.summary,
      prompt: prompt.prompt,
      whyItWorks: prompt.whyItWorks || [],
      variables: prompt.variables || [],
      tips: prompt.tips || [],
      mediaAlt: prompt.mediaAlt,
      mediaUrl: prompt.mediaUrl,
      sourceUrl: `${SOURCE_URL}/${prompt.slug}`,
      ...downloaded,
    })
  }

  const payload = {
    source: {
      name: 'EvoLink GPT Image 2 Prompts',
      url: SOURCE_URL,
      capturedAt: new Date().toISOString(),
    },
    count: items.length,
    categories: [...new Set(items.map((item) => item.category))].sort(),
    items,
  }

  await writeFile(DATA_FILE, `${JSON.stringify(payload, null, 2)}\n`)

  console.log(`Saved ${items.length} prompts to ${path.relative(ROOT, DATA_FILE)}`)
  console.log(`Downloaded images to ${path.relative(ROOT, IMAGE_DIR)}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
