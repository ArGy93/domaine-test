/** @type {import('tailwindcss').Config} */

export default {
	content: [
		'./src/**/*.{js,css}',
		'./sections/**/*.liquid',
		'./snippets/**/*.liquid',
		'./blocks/**/*.liquid',
		'./layout/*.liquid',
	],
	theme: {
		extend: {},
	},
	plugins: [],
}
