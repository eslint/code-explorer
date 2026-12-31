import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "@eslint-react/eslint-plugin";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginJsxA11y from "eslint-plugin-jsx-a11y-x";
import playwright from "eslint-plugin-playwright";
import { defineConfig, globalIgnores } from "eslint/config";

// Report the preset's rules as errors, and leave the hook rules to eslint-plugin-react-hooks.
const reactRules = Object.fromEntries(
	Object.keys(
		pluginReact.configs["recommended-type-checked"].rules ?? {},
	).map(name => [
		name,
		name.replace("@eslint-react/", "react-hooks/") in
		pluginReactHooks.configs.flat.recommended.rules
			? "off"
			: "error",
	]),
);

export default defineConfig([
	globalIgnores(
		["build/**", "playwright-report/**", "test-results/**"],
		"code-explorer/global-ignores",
	),
	{
		name: "code-explorer/js",
		files: ["**/*.{js,ts,tsx}"],
		extends: [pluginJs.configs.recommended],
	},
	{
		name: "code-explorer/ts",
		files: ["**/*.{ts,tsx}"],
		extends: [tseslint.configs.recommended],
		rules: {
			"@typescript-eslint/ban-ts-comment": "off",
		},
	},
	{
		name: "code-explorer/app",
		files: ["src/**/*.{ts,tsx}"],
		extends: [
			pluginReact.configs["recommended-type-checked"],
			pluginReactHooks.configs.flat.recommended,
			pluginJsxA11y.configs.recommended,
		],
		languageOptions: {
			parserOptions: { projectService: true },
		},
		rules: {
			...reactRules,
			"@eslint-react/no-array-index-key": "off",
		},
	},
	{
		name: "code-explorer/e2e-tests",
		files: ["e2e-tests/**/*.ts"],
		extends: [playwright.configs["flat/recommended"]],
	},
]);
