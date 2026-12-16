// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-algoritma).
	base: '/learn-algoritma',
	integrations: [
		starlight({
			title: 'Learn Algoritma',
			description: "Belajar algoritma dan struktur data dalam bahasa Indonesia dengan JavaScript: Big-O, array, hash map, stack, queue, binary search, rekursi, graf, dan cara menemukan kode lambat buatan AI.",
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			editLink: { baseUrl: 'https://github.com/ko-learn/learn-algoritma/edit/main/' },
			customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
			head: [{ tag: 'meta', attrs: { name: 'theme-color', content: 'hsl(240 70% 48%)' } }, { tag: 'meta', attrs: { property: 'og:image', content: 'https://ko-learn.github.io/learn-algoritma/og.png' } }, { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ko-learn.github.io/learn-algoritma/og.png' } }, { tag: 'script', content: "(function(){try{var f=localStorage.getItem('reading-font');if(f==='inter'||f==='plex'||f==='serif')document.documentElement.dataset.font=f;}catch(e){}})();" }, { tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Struktur Data', 'structures'),
				section('Cari dan Urutkan', 'searching'),
				section('Pola Soal', 'patterns'),
				section('Rekursi dan Graf', 'recursion'),
				section('Praktik', 'practice'),
			],
		}),
	],
});
