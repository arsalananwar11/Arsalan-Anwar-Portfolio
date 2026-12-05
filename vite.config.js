import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const routePages = [
  {
    path: "projects",
    title: "Projects & Research | Arsalan Anwar",
    description:
      "Explore Arsalan Anwar's independently shareable personal projects and academic research in RAG, reinforcement learning, forecasting, computer vision, and model evaluation.",
    url: "https://arsalananwar.com/projects",
  },
  {
    path: "research",
    title: "Research & Publications | Arsalan Anwar",
    description:
      "A growing archive of Arsalan Anwar's research publications, authorship, abstracts, and available paper links.",
    url: "https://arsalananwar.com/research",
  },
  {
    path: "credentials",
    title: "Leadership & Credentials | Arsalan Anwar",
    description:
      "Explore Arsalan Anwar's complete archive of academic leadership, research, speaking, community work, education, and 23 professional certifications.",
    url: "https://arsalananwar.com/credentials",
  },
]

function staticRoutePages() {
  let outputDirectory
  const escapeAttribute = (value) =>
    value.replaceAll("&", "&amp;").replaceAll('"', "&quot;")

  const replaceMeta = (html, attribute, name, content) => {
    const tag = new RegExp(
      `<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*\\/?>`,
    )
    return html.replace(
      tag,
      `<meta ${attribute}="${name}" content="${escapeAttribute(content)}" />`,
    )
  }

  return {
    name: "portfolio-static-route-pages",
    apply: "build",
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const source = await readFile(resolve(outputDirectory, "index.html"), "utf8")
      for (const page of routePages) {
        let html = source.replace(
          /<title>[\s\S]*?<\/title>/,
          `<title>${escapeAttribute(page.title)}</title>`,
        )
        html = replaceMeta(html, "name", "description", page.description)
        html = replaceMeta(html, "property", "og:title", page.title)
        html = replaceMeta(html, "property", "og:description", page.description)
        html = replaceMeta(html, "property", "og:url", page.url)
        html = replaceMeta(html, "name", "twitter:title", page.title)
        html = replaceMeta(html, "name", "twitter:description", page.description)
        html = html.replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${page.url}" />`,
        )

        const pagePath = resolve(outputDirectory, page.path, "index.html")
        await mkdir(dirname(pagePath), { recursive: true })
        await writeFile(pagePath, html)
      }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutePages()],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
})
