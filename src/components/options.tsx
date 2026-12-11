import { Settings } from "lucide-react";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { LabeledSelect } from "@/components/labeled-select";
import { LabeledSwitch } from "@/components/labeled-switch";
import {
	useExplorer,
	type JsonMode,
	type Language,
	type MarkdownMode,
	type MarkdownFrontmatter,
	type SourceType,
	type Version,
	type TemplateEngineSyntax,
	type ShellVariant,
} from "@/hooks/use-explorer";
import {
	jsonModes,
	markdownModes,
	markdownFrontmatters,
	languages,
	parsers,
	sourceTypes,
	versions,
	templateEngineSyntaxes,
	shellVariants,
} from "@/lib/const";
import type { FC } from "react";

const JSONPanel: FC = () => {
	const explorer = useExplorer();
	const { jsonOptions, setJsonOptions } = explorer;
	const { jsonMode, allowTrailingCommas } = jsonOptions;
	return (
		<>
			<LabeledSelect
				id="jsonMode"
				label="Mode"
				value={jsonMode}
				onValueChange={(value: string) => {
					const jsonMode = value as JsonMode;
					setJsonOptions({ ...jsonOptions, jsonMode });
				}}
				items={jsonModes}
				placeholder="Mode"
			/>

			{jsonMode === "jsonc" && (
				<LabeledSwitch
					id="allowTrailingCommas"
					label="Allow Trailing Commas"
					checked={allowTrailingCommas}
					onCheckedChange={(value: boolean) => {
						setJsonOptions({
							...jsonOptions,
							allowTrailingCommas: value,
						});
					}}
				/>
			)}
		</>
	);
};

const MarkdownPanel: FC = () => {
	const explorer = useExplorer();
	const { markdownOptions, setMarkdownOptions } = explorer;
	const { markdownMode, markdownFrontmatter, markdownMath } = markdownOptions;
	return (
		<>
			<LabeledSelect
				id="markdownMode"
				label="Mode"
				value={markdownMode}
				onValueChange={(value: string) => {
					const markdownMode = value as MarkdownMode;
					setMarkdownOptions({ ...markdownOptions, markdownMode });
				}}
				items={markdownModes}
				placeholder="Mode"
			/>

			<LabeledSelect
				id="markdownFrontmatter"
				label="Front Matter"
				value={markdownFrontmatter}
				onValueChange={(value: string) => {
					const markdownFrontmatter = value as MarkdownFrontmatter;
					setMarkdownOptions({
						...markdownOptions,
						markdownFrontmatter,
					});
				}}
				items={markdownFrontmatters}
				placeholder="Front Matter"
			/>

			<LabeledSwitch
				id="markdownMath"
				label="Math"
				checked={markdownMath}
				onCheckedChange={(value: boolean) => {
					setMarkdownOptions({
						...markdownOptions,
						markdownMath: value,
					});
				}}
			/>
		</>
	);
};

const CssPanel: FC = () => {
	const explorer = useExplorer();
	const { cssOptions, setCssOptions } = explorer;
	const { tolerant } = cssOptions;
	return (
		<LabeledSwitch
			id="tolerant"
			label="Tolerant Parsing"
			checked={tolerant}
			onCheckedChange={(value: boolean) => {
				setCssOptions({ ...cssOptions, tolerant: value });
			}}
		/>
	);
};

const JavaScriptPanel: FC = () => {
	const explorer = useExplorer();
	const { jsOptions, setJsOptions } = explorer;
	const { parser, sourceType, esVersion, isJSX } = jsOptions;
	return (
		<>
			<LabeledSelect
				id="parser"
				label="Parser"
				value={parser}
				onValueChange={(parser: string) => {
					setJsOptions({ ...jsOptions, parser });
				}}
				items={parsers}
				placeholder="Parser"
				isDisabled={true}
				icon={true}
			/>

			<LabeledSelect
				id="sourceType"
				label="Source Type"
				value={sourceType}
				onValueChange={(value: string) => {
					const sourceType = value as SourceType;
					setJsOptions({ ...jsOptions, sourceType });
				}}
				items={sourceTypes}
				placeholder="Source Type"
			/>

			<LabeledSelect
				id="esVersion"
				label="ECMAScript Version"
				value={esVersion as string}
				onValueChange={(value: string) => {
					const esVersion = value as Version;
					setJsOptions({ ...jsOptions, esVersion });
				}}
				items={versions}
				placeholder="ECMAScript Version"
			/>

			<LabeledSwitch
				id="jsx"
				label="JSX"
				checked={isJSX}
				onCheckedChange={(value: boolean) => {
					setJsOptions({ ...jsOptions, isJSX: value });
				}}
			/>
		</>
	);
};

const HTMLPanel: FC = () => {
	const explorer = useExplorer();
	const { htmlOptions, setHtmlOptions } = explorer;
	const { templateEngineSyntax, frontmatter } = htmlOptions;

	return (
		<>
			<LabeledSelect
				id="templateEngineSyntax"
				label="Template Engine Syntax"
				value={templateEngineSyntax}
				onValueChange={(value: string) => {
					const templateEngineSyntax = value as TemplateEngineSyntax;
					setHtmlOptions({
						...htmlOptions,
						templateEngineSyntax,
					});
				}}
				items={templateEngineSyntaxes}
				placeholder="Template Engine Syntax"
			/>
			<LabeledSwitch
				id="htmlFrontmatter"
				label="Front Matter"
				checked={frontmatter}
				onCheckedChange={(value: boolean) => {
					setHtmlOptions({ ...htmlOptions, frontmatter: value });
				}}
			/>
		</>
	);
};

const ShellPanel: FC = () => {
	const { shellOptions, setShellOptions } = useExplorer();

	return (
		<LabeledSelect
			id="shellVariant"
			label="Dialect"
			value={shellOptions.variant}
			onValueChange={(value: string) => {
				setShellOptions({
					...shellOptions,
					variant: value as ShellVariant,
				});
			}}
			items={shellVariants}
			placeholder="Dialect"
		/>
	);
};

const Panel: FC<{ language: Language }> = ({ language }) => {
	switch (language) {
		case "json":
			return <JSONPanel />;
		case "markdown":
			return <MarkdownPanel />;
		case "css":
			return <CssPanel />;
		case "html":
			return <HTMLPanel />;
		case "shell":
			return <ShellPanel />;
		case "docker":
			return null;
		default:
			return <JavaScriptPanel />;
	}
};

export const Options: FC = () => {
	const explorer = useExplorer();

	const currentLanguage = languages.find(
		language => language.value === explorer.language,
	);

	if (!currentLanguage) {
		return null;
	}

	const handleChangeLanguage = (value: string) => {
		const language = value as Language;
		explorer.setLanguage(language);

		if (language !== "javascript" && explorer.tool !== "ast") {
			explorer.setTool("ast");
		}
	};

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button
					aria-label="Language Options"
					variant="outline"
					className="flex items-center gap-1.5"
				>
					<img
						src={currentLanguage.icon}
						alt={currentLanguage.label}
						width={16}
						height={16}
						className="w-4 h-4"
					/>
					<span>{currentLanguage.label}</span>
					<Settings className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all" />
				</Button>
			</PopoverTrigger>
			<PopoverContent className="space-y-4 w-[372px]">
				<LabeledSelect
					id="language"
					label="Language"
					value={explorer.language}
					onValueChange={handleChangeLanguage}
					items={languages.map(language => ({
						value: language.value,
						label: language.label,
						icon: language.icon,
					}))}
					placeholder="Language"
					icon={true}
				/>
				<Panel language={explorer.language} />
			</PopoverContent>
		</Popover>
	);
};
