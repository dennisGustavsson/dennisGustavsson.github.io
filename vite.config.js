import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// https://vitejs.dev/config/
export default defineConfig({
	base: "/",
	plugins: [react(), tailwindcss()],
	css: {
		postcss: {
			plugins: [],
		},
	},
	build: {
		rolldownOptions: {
			input: {
				photography: fileURLToPath(new URL("./index.html", import.meta.url)),
				developer: fileURLToPath(new URL("./dev/index.html", import.meta.url)),
			},
			output: {
				codeSplitting: {
					groups: [{ name: "three", test: /[\\/]node_modules[\\/]three[\\/]/ }],
				},
			},
		},
	},
});
