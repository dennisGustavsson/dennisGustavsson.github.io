/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			// You can extend your theme here
			colors: {
				// Custom colors if needed
			},
			fontFamily: {
				// Custom fonts if needed
				gloock: ["Gloock", "serif"],
			},
			animation: {
				// Custom animations if needed
			},
		},
	},
	plugins: [
		// Add Tailwind plugins here if needed
	],
};
