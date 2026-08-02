import type { McpClient } from "../mcpClient";
import { colors } from "../colors";
import { printResult } from "../formatter";

export async function handleCall(client: McpClient, args: string[]): Promise<void> {
    const toolName = args[0];
    if (!toolName) {
        console.error(`${colors.brightRed}Error: Tool name is required.${colors.reset}`);
        console.log("Usage: mcp-client call <tool_name> [json_args]");
        process.exit(1);
    }

    let toolArgs = {};
    if (args[1]) {
        try {
            toolArgs = JSON.parse(args[1]);
        } catch (e: any) {
            console.error(`${colors.brightRed}Error: Arguments must be valid JSON.${colors.reset}`);
            console.error(`Parsed error: ${e.message}`);
            console.error(`Given string: ${args[1]}`);
            process.exit(1);
        }
    }

    console.log(`${colors.dim}Calling ${colors.bold}${toolName}${colors.dim} with:${colors.reset}`, toolArgs);
    console.log("-".repeat(40));

    const result = await client.callTool(toolName, toolArgs);
    printResult(result);
}
