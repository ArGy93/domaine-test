import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
	root: 'src',
	base: './',
	plugins: [tailwindcss()],
	resolve: {
		alias: {
			'@': resolve(__dirname, './src'),
		},
	},
	build: {
		outDir: '../assets',
		emptyOutDir: false,
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'src/js/main.js'),
			},
			output: {
				entryFileNames: '[name].bundle.js',
				assetFileNames: '[name].bundle.css',
			},
		},
	},
	server: {
		host: 'localhost',
		port: 3000,
		strictPort: true,
		watch: {
			usePolling: true,
		},
	},
})
