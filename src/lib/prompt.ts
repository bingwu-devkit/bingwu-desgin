import type { CollectionEntry } from 'astro:content';

export type StyleEntry = CollectionEntry<'styles'>;
export type ResourceEntry = CollectionEntry<'resources'>;
export type LinkType = StyleEntry['data']['links'][number]['type'];

export const LINK_TYPE_LABELS: Record<LinkType, string> = {
	website: '官网 / App',
	'design-system': 'Design System',
	'design-md': 'DESIGN.md',
	templates: '模板 / 案例',
	components: '组件库',
	inspiration: '灵感参考',
	other: '其他参考',
};

export function buildStylePrompt(style: StyleEntry['data']): string {
	if (style.customPrompt?.trim()) {
		return style.customPrompt.trim();
	}

	const referenceLines = style.referenceNotes.map((note) => `- ${note}`).join('\n');

	const linkLines = style.links
		.map((link) => {
			const typeLabel = LINK_TYPE_LABELS[link.type] ?? link.label;
			const displayLabel =
				link.label && link.label.toLowerCase() !== typeLabel.toLowerCase()
					? `${typeLabel}（${link.label}）`
					: typeLabel;
			return `- ${displayLabel}：${link.url}`;
		})
		.join('\n');

	return [
		`请参考「${style.title}」的 UI 设计风格与交互体验来实现我的需求。`,
		'',
		'## 参考方向',
		referenceLines,
		'',
		'## 参考资料',
		linkLines,
		'',
		'## 执行要求',
		'如果无法访问部分链接，或缺少具体的设计细节与交互规范，请先明确列出需要我补充的信息，不要凭空臆造。',
	].join('\n');
}
