import type { McpClient } from "../mcpClient";
import { colors } from "../colors";

export async function handleList(client: McpClient): Promise<void> {
    console.log(`${colors.bold}${colors.brightCyan}🔄 Fetching tools from remote server...${colors.reset}`);
    const result = await client.listTools();

    if (!result.tools || !Array.isArray(result.tools)) {
        console.log(`${colors.brightYellow}No tools found.${colors.reset}`);
        return;
    }

    console.log(`\n${colors.brightGreen}🛠️  Available Tools (${result.tools.length}):${colors.reset}`);
    console.log("=".repeat(60));

    for (const tool of result.tools) {
        console.log(`\n${colors.bold}${colors.brightCyan}${tool.name}${colors.reset}`);
        console.log(`  ${colors.dim}Description:${colors.reset} ${tool.description}`);

        const props = tool.inputSchema?.properties;
        if (props && Object.keys(props).length > 0) {
            console.log(`  ${colors.dim}Arguments:${colors.reset}`);
            for (const [argName, argSpec] of Object.entries(props)) {
                const spec = argSpec as any;
                const required = tool.inputSchema.required?.includes(argName)
                    ? `${colors.brightRed}*required${colors.reset}`
                    : "optional";
                console.log(`    - ${colors.yellow}${argName}${colors.reset} (${spec.type}) - ${required}`);
                if (spec.description) {
                    console.log(`      ${colors.dim}${spec.description}${colors.reset}`);
                }
            }
        } else {
            console.log(`  ${colors.dim}Arguments:${colors.reset} None`);
        }
    }
    console.log("\n" + "=".repeat(60));
}
