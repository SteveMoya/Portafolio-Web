import type { APIRoute } from 'astro'
import { fullPosts, markdownResponse } from '@src/utils/markdown.ts'

export const GET: APIRoute = async () =>
	markdownResponse(
		`# Steve Moya: blog completo\n\n> Texto de todos los artículos publicados, para asistentes de IA.\n\n${await fullPosts()}`,
		'text/plain'
	)
