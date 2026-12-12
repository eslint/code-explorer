import type { FC } from "react";
import { useAST } from "@/components/ast-provider";
import { useExplorer } from "@/hooks/use-explorer";
import { Accordion } from "@/components/ui/accordion";
import { Editor } from "@/components/editor";
import { ErrorState } from "@/components/error-boundary";
import { ASTTreeItem, type ASTNode } from "@/components/ast/ast-tree-item";
import { parseError } from "@/lib/parse-error";
import { convertNodesToRanges } from "../../lib/convert-nodes-to-ranges";

export const AST: FC = () => {
	const result = useAST();
	const { viewModes, language, filter } = useExplorer();
	const { astView } = viewModes;

	if (!result.ok) {
		const message = parseError(result.errors[0]);
		return <ErrorState message={message} />;
	}

	if (astView === "tree") {
		if (result.ast === null) {
			return null;
		}

		return (
			<Accordion
				type="multiple"
				className="px-8 pb-4 font-mono space-y-3 min-w-max"
				key={`${language}`}
				defaultValue={[`0-${(result.ast as ASTNode).type}`]}
			>
				{filter && result.esqueryMatchedNodes.length > 0 ? (
					<>
						{result.esqueryMatchedNodes.map((nodeMatch, index) => {
							const node = nodeMatch as ASTNode;

							return (
								<ASTTreeItem
									data={node}
									key={`${node.type}-${convertNodesToRanges([node])[0] ?? index}`}
									index={index + 1}
									esqueryMatchedNodes={[]}
								/>
							);
						})}
					</>
				) : (
					<ASTTreeItem
						data={result.ast as ASTNode}
						index={0}
						esqueryMatchedNodes={
							result.esqueryMatchedNodes as ASTNode[]
						}
					/>
				)}
			</Accordion>
		);
	}

	return (
		<Editor
			ariaLabel="AST JSON"
			readOnly
			value={JSON.stringify(
				result.ast,
				(_, value) =>
					typeof value === "bigint" ? `${value.toString()}n` : value,
				2,
			)}
		/>
	);
};
