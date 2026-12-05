import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

interface OgVariant {
  locale: 'es' | 'en'
  output: string
  role: string
}

interface HtmlTemplateOptions {
  fragmentShader: string
  fontCss: string
  role: string
}

const ROOT_DIR = path.resolve(import.meta.dirname, '..')
const SHADER_PATH = path.join(ROOT_DIR, 'app/assets/sdf1.frag')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')

const CHROME_CANDIDATES: string[] = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'google-chrome',
  'chromium',
].filter((candidate): candidate is string => Boolean(candidate))

const VARIANTS: readonly OgVariant[] = [
  {
    locale: 'es',
    output: path.join(PUBLIC_DIR, 'OG-es.png'),
    role: 'Diseñador / Creative Developer',
  },
  {
    locale: 'en',
    output: path.join(PUBLIC_DIR, 'OG-en.png'),
    role: 'Designer / Creative Developer',
  },
]

function findChromeBinary(): string {
  for (const candidate of CHROME_CANDIDATES) {
    if (candidate.startsWith('/')) {
      if (fs.existsSync(candidate)) return candidate
    } else {
      try {
        execFileSync('which', [candidate], { stdio: 'ignore' })
        return candidate
      } catch {
        // continue
      }
    }
  }
  throw new Error('Could not find Chrome/Chromium binary. Set CHROME_PATH env var.')
}

function resolveGlslIncludes(source: string, currentDir: string, seen = new Set<string>()): string {
  return source.replace(/^\s*#include\s+"([^"]+)"\s*$/gm, (_match: string, includePath: string): string => {
    const resolved = includePath.startsWith('/')
      ? path.join(ROOT_DIR, includePath.slice(1))
      : path.resolve(currentDir, includePath)

    if (seen.has(resolved)) return ''
    seen.add(resolved)

    const content = fs.readFileSync(resolved, 'utf8')
    return resolveGlslIncludes(content, path.dirname(resolved), seen)
  })
}

function buildLocalFontFaceCss(): string {
  const nitroPath = path.join(ROOT_DIR, '.output/server/chunks/nitro/nitro.mjs')
  const fontsDir = path.join(ROOT_DIR, '.output/public/_nuxt/fonts')
  if (!fs.existsSync(nitroPath) || !fs.existsSync(fontsDir)) {
    return ''
  }

  const nitroSource = fs.readFileSync(nitroPath, 'utf8')
  const cssMatch = nitroSource.match(/const css = ("@font-face\{.*?\}\");/)
  if (!cssMatch?.[1]) return ''

  const cssString = JSON.parse(cssMatch[1]) as string
  const families = ['Lexend', 'JetBrains Mono'] as const
  const rules: string[] = []

  for (const family of families) {
    const regex = new RegExp(
      `@font-face\\{[^}]*font-family:${family};[^}]*url\\((/_nuxt/fonts/[^)]+\\.woff2)\\)[^}]*font-style:normal[^}]*\\}`,
      'g'
    )
    let match: RegExpExecArray | null
    const seenFiles = new Set<string>()
    while ((match = regex.exec(cssString)) !== null) {
      const block = match[0]
      const fontUrlPath = match[1]
      if (!fontUrlPath) continue
      if (!block.includes('U+??') && !block.includes('U+0-FF') && !block.includes('U+2000-206F')) {
        continue
      }
      const fileName = path.basename(fontUrlPath)
      if (seenFiles.has(fileName)) continue
      const fontFilePath = path.join(fontsDir, fileName)
      if (!fs.existsSync(fontFilePath)) continue
      seenFiles.add(fileName)

      const base64Font = fs.readFileSync(fontFilePath).toString('base64')
      rules.push(`
        @font-face {
          font-family: "${family}";
          src: url("data:font/woff2;base64,${base64Font}") format("woff2");
          font-weight: 100 900;
          font-style: normal;
          font-display: block;
        }
      `)
    }
  }

  return rules.join('\n')
}

function buildHtml({ fragmentShader, fontCss, role }: HtmlTemplateOptions): string {
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Lexend:wght@700;800&display=swap" rel="stylesheet" />
<style>
${fontCss}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  width: 1200px;
  height: 630px;
  overflow: hidden;
  background: #000000;
  color: oklch(87.2% 0.007 219.6);
  font-family: "JetBrains Mono", monospace;
  -webkit-font-smoothing: antialiased;
}

.frame {
  position: relative;
  width: 1200px;
  height: 630px;
  background: #000000;
  overflow: hidden;
  padding: 72px 88px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

canvas#shader {
  position: absolute;
  inset: 0;
  width: 1200px;
  height: 630px;
  display: block;
  z-index: 0;
}

.content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.hero {
  margin-top: auto;
  margin-bottom: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.name {
  font-family: "Lexend", sans-serif;
  font-weight: 800;
  font-size: 98px;
  line-height: 0.96;
  letter-spacing: -0.045em;
  color: oklch(84.1% 0.238 128.85);
}

.role {
  font-family: "Lexend", sans-serif;
  font-weight: 800;
  font-size: 32px;
  line-height: 1.1;
  letter-spacing: 0.015em;
  text-transform: uppercase;
  color: oklch(87.2% 0.007 219.6);
}

.domain {
  font-family: "JetBrains Mono", monospace;
  font-weight: 500;
  font-size: 32px;
  line-height: 1;
  letter-spacing: -0.015em;
  color: oklch(72.3% 0.014 214.4);
}
</style>
</head>
<body>
  <div class="frame">
    <canvas id="shader" width="1200" height="630"></canvas>
    <div class="content">
      <div class="hero">
        <h1 class="name">Santiago Toyos</h1>
        <p class="role">${role}</p>
      </div>
      <p class="domain">toyos.ar</p>
    </div>
  </div>
  <script>
    (function () {
      const canvas = document.getElementById('shader');
      const gl = canvas.getContext('webgl2', { antialias: true, preserveDrawingBuffer: true });
      if (!gl) {
        console.error('WebGL2 unavailable');
        return;
      }

      const vertexSource = \`#version 300 es
        precision highp float;
        in vec2 position;
        void main() {
          gl_Position = vec4(position, 0.0, 1.0);
        }
      \`;

      const fragmentSource = ${JSON.stringify(fragmentShader)};

      function compile(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          throw new Error(gl.getShaderInfoLog(shader) || 'Shader compile error');
        }
        return shader;
      }

      const program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || 'Program link error');
      }

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

      const posLoc = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      gl.viewport(0, 0, 1200, 630);
      gl.useProgram(program);
      gl.uniform3f(gl.getUniformLocation(program, 'iResolution'), 1200, 630, 1);
      gl.uniform1f(gl.getUniformLocation(program, 'iTime'), 14.5);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.finish();
    })();
  </script>
</body>
</html>`
}

function expandShaderCoverage(shaderSource: string): string {
  // Expand the SDF lobes and soften bottom fade so rings cover the 1200x630 card
  // while preserving the exact sdf1.frag ring colors and wave math.
  return shaderSource
    .replace('#define PLUS_Y .4', '#define PLUS_Y .48')
    .replace('#define SPREAD .26', '#define SPREAD .46')
    .replace('#define RINGS 128.', '#define RINGS 210.')
    .replace('#define CIRCLE_RADIUS 1.65', '#define CIRCLE_RADIUS 3.4')
    .replace('float fadeThreshold = mix(0.55, 0.25, portraitFactor);', 'float fadeThreshold = mix(0.24, 0.25, portraitFactor);')
}

function main(): void {
  const chromeBin = findChromeBinary()
  const rawShader = fs.readFileSync(SHADER_PATH, 'utf8')
  const expandedShader = expandShaderCoverage(rawShader)
  const inlinedShader = resolveGlslIncludes(expandedShader, path.dirname(SHADER_PATH))

  const fragmentShader = `#version 300 es
precision highp float;
precision highp int;

uniform vec3 iResolution;
uniform float iTime;

out vec4 fragColor;

${inlinedShader}

void main() {
  mainImage(fragColor, gl_FragCoord.xy);
}
`

  const fontCss = buildLocalFontFaceCss()
  const tmpDir = fs.mkdtempSync(path.join('/tmp', 'og-render-'))
  const userDataDir = path.join(tmpDir, 'chrome-profile')
  fs.mkdirSync(userDataDir, { recursive: true })

  try {
    for (const variant of VARIANTS) {
      const htmlPath = path.join(tmpDir, `og-${variant.locale}.html`)
      fs.writeFileSync(
        htmlPath,
        buildHtml({
          fragmentShader,
          fontCss,
          role: variant.role,
        }),
        'utf8'
      )

      execFileSync(
        chromeBin,
        [
          '--headless=new',
          `--user-data-dir=${userDataDir}`,
          '--hide-scrollbars',
          '--enable-webgl',
          '--ignore-gpu-blocklist',
          '--use-gl=angle',
          '--use-angle=swiftshader',
          '--enable-unsafe-swiftshader',
          '--window-size=1200,630',
          '--force-device-scale-factor=1',
          `--screenshot=${variant.output}`,
          `file://${htmlPath}`,
        ],
        { stdio: 'pipe' }
      )
      console.log(`Generated ${path.relative(ROOT_DIR, variant.output)}`)
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true })
  }
}

main()
