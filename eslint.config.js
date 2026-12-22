import * as eslintPluginWdio from "eslint-plugin-wdio";
import eslintPluginMocha from "eslint-plugin-mocha";
import eslintPluginTypescript from "@typescript-eslint/eslint-plugin";
import eslintPluginPrettier from "eslint-plugin-prettier";
import eslintConfigPrettier from "eslint-config-prettier";
import eslintPluginUnusedImports from "eslint-plugin-unused-imports";
import tsParser from "@typescript-eslint/parser";

export default [
	{
		files: ["**/*.{js,jsx,ts,tsx}"],
		plugins: {
			wdio: eslintPluginWdio,
			mocha: eslintPluginMocha,
			"@typescript-eslint": eslintPluginTypescript,
			prettier: eslintPluginPrettier,
			"unused-imports": eslintPluginUnusedImports,
		},
		languageOptions: {
			parser: tsParser,
			globals: {
				es6: true,
				node: true,
			},
		},
		rules: {
			"@typescript-eslint/no-var-requires": "warn",
			"@typescript-eslint/no-explicit-any": "warn",
			"mocha/no-mocha-arrows": "warn",
			"mocha/no-identical-title": "off",
			"wdio/await-expect": "error",
			"wdio/no-debug": "error",
			"wdio/no-pause": "warn",
			// "no-console": "error",
			"prettier/prettier": "error",
			// Unused imports are always safe to delete, and `eslint --fix` deletes them for us.
			"unused-imports/no-unused-imports": "error",
			// Unused locals and args need a human to decide, so warn only. Prefix with `_` to silence.
			"unused-imports/no-unused-vars": [
				"warn",
				{
					vars: "all",
					varsIgnorePattern: "^_",
					args: "after-used",
					argsIgnorePattern: "^_",
					caughtErrors: "all",
					caughtErrorsIgnorePattern: "^_",
				},
			],
		},
		settings: {
			mocha: {
				additionalCustomNames: [{ name: "describeModule", type: "suite", interface: "BDD" }],
			},
		},
		ignores: ["node_modules", "build", "Automation"],
	},
	eslintConfigPrettier,
];
