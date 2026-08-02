import type { McpClient } from "../mcpClient";
import { colors } from "../colors";
import { printResult } from "../formatter";

export async function handleRun(client: McpClient, args: string[]): Promise<void> {
    const shellCmd = args[0];
    if (!shellCmd) {
        console.error(`${colors.brightRed}Error: Shell command is required.${colors.reset}`);
        console.log('Usage: mcp-client run "<shell_command>"');
        process.exit(1);
    }

    console.log(`${colors.bold}${colors.brightCyan}⚡ Executing shell command on remote server...${colors.reset}`);
    console.log(`${colors.dim}$ ${shellCmd}${colors.reset}`);
    console.log("-".repeat(40));

    const result = await client.callTool("run_command", { command: shellCmd });
    printResult(result);
}
