import { FunnelIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useExplorer } from "@/hooks/use-explorer";
import { useAST } from "@/components/ast-provider";
import { mergeClassNames } from "@/lib/utils";
import type { FC } from "react";

export const Filter: FC = () => {
	const {
		tool,
		viewModes: { astView },
		filter,
		setFilter,
	} = useExplorer();
	const { esqueryMatchedNodes } = useAST();

	const isTreeAstView = tool === "ast" && astView === "tree";
	const hasMatch = esqueryMatchedNodes?.length > 0;
	if (!isTreeAstView || !hasMatch) return null;

	return (
		<Button
			onClick={() => setFilter(!filter)}
			variant={filter ? "outline" : "ghost"}
			aria-pressed={filter ? "true" : "false"}
			className={mergeClassNames(
				"flex items-center gap-2",
				!filter && "text-muted-foreground border border-transparent",
			)}
		>
			<FunnelIcon size={16} />
			<span>Filter</span>
		</Button>
	);
};
