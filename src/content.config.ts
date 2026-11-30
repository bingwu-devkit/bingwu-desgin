import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const linkTypeEnum = z.enum([
	'website',
	'design-system',
	'design-md',
	'templates',
	'components',
	'inspiration',
	'other',
]);

const styles = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/styles' }),
	schema: z.object({
		title: z.string(),
		tagline: z.string(),
		tags: z.array(z.string()).min(1).max(1),
		referenceNotes: z.array(z.string()).min(1),
		visualTone: z.string(),
		interactionStyle: z.string(),
		typography: z.object({
			heading: z.string(),
			body: z.string(),
			mono: z.string(),
			note: z.string().optional(),
		}),
		radius: z.string(),
		tokens: z.object({
			bg: z.string(),
			surface: z.string(),
			border: z.string(),
			text: z.string(),
			muted: z.string(),
			accent: z.string(),
			accentText: z.string(),
			radiusPx: z.number(),
			styleVariant: z
				.enum([
					'supabase',
					'vercel',
					'linear',
					'sentry',
					'posthog',
					'cal',
					'resend',
					'mintlify',
					'opencode',
					'cursor',
					'generic',
				])
				.default('generic'),
		}),
		swatches: z.array(
			z.object({
				name: z.string(),
				hex: z.string(),
				role: z.string(),
			}),
		),
		links: z.array(
			z.object({
				label: z.string(),
				url: z.string().url(),
				type: linkTypeEnum,
			}),
		),
		cover: z.string().optional(),
		customPrompt: z.string().optional(),
		order: z.number().default(99),
	}),
});

const resources = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		url: z.string().url(),
		category: z.string(),
		tags: z.array(z.string()),
		featured: z.boolean().default(false),
		order: z.number().default(99),
	}),
});

export const collections = { styles, resources };
