import type { APIRoute } from 'astro'
import { siteConfig } from '@src/data/config.ts'
import { markdownResponse, postIndex } from '@src/utils/markdown.ts'

const base = import.meta.env.SITE.replace(/\/$/, '')

export const GET: APIRoute = async () =>
	markdownResponse(`# ${siteConfig.title}

> ${siteConfig.description}

## Páginas principales

- [Sobre mí](${base}/about)
- [Portafolio](${base}/portafolio)
- [Blog](${base}/blog)
- [Contacto](${base}/contact)

## Artículos

${await postIndex()}`)
