import { getPosts } from '@src/utils/post.ts'

const base = import.meta.env.SITE.replace(/\/$/, '')

// Blog bodies are MDX: drop import lines, JSX tags and comments outside code fences,
// keeping the text between tags.
export function toPlainMarkdown(body: string): string {
	return body
		.split(/(^```[\s\S]*?^```)/m)
		.map((part) =>
			part.startsWith('```')
				? part
				: part
						.replace(/^import\s.+$/gm, '')
						.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
						.replace(/<\/?[A-Za-z][^<>]*?>/g, '')
		)
		.join('')
		.replace(/\n{3,}/g, '\n\n')
		.trim()
}

export async function postIndex(): Promise<string> {
	const posts = await getPosts()
	return posts
		.map((post) => `- [${post.data.title}](${base}/blog/${post.id}): ${post.data.description}`)
		.join('\n')
}

export async function fullPosts(): Promise<string> {
	const posts = await getPosts()
	return posts
		.map(
			(post) =>
				`## ${post.data.title}\n\nURL: ${base}/blog/${post.id}\nFecha: ${post.data.pubDate.toISOString().slice(0, 10)}\n\n${toPlainMarkdown(post.body ?? '')}`
		)
		.join('\n\n---\n\n')
}

export function markdownResponse(body: string, type = 'text/markdown'): Response {
	return new Response(`${body}\n`, { headers: { 'Content-Type': `${type}; charset=utf-8` } })
}
