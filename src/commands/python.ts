import { existsSync, readFileSync } from "fs";
import type { McpClient } from "../mcpClient";
import { colors } from "../colors";
import { buildSafePythonCommand, printResult } from "../formatter";

export async function handlePython(client: McpClient, args: string[]): Promise<void> {
    let pythonCode = "";
    let sourceName = "";

    if (args[0] === "-c") {
        pythonCode = args[1];
        if (!pythonCode) {
            console.error(`${colors.brightRed}Error: Python code must be specified after -c.${colors.reset}`);
            process.exit(1);
        }
        sourceName = "inline code";
    } else {
        const filePath = args[0];
        if (!filePath) {
            console.error(`${colors.brightRed}Error: Local Python script path is required.${colors.reset}`);
            console.log("Usage:");
            console.log("  mcp-client python <file.py>");
            console.log('  mcp-client python -c "<python_code>"');
            process.exit(1);
        }

        if (!existsSync(filePath)) {
            console.error(`${colors.brightRed}Error: Local file not found: ${filePath}${colors.reset}`);
            process.exit(1);
        }

        try {
            pythonCode = readFileSync(filePath, "utf-8");
            sourceName = filePath;
        } catch (e: any) {
            console.error(`${colors.brightRed}Error reading file: ${e.message}${colors.reset}`);
            process.exit(1);
        }
    }

    console.log(`${colors.bold}${colors.brightCyan}🐍 Executing Python script via Safe Base64 Runner...${colors.reset}`);
    console.log(`${colors.dim}Source: ${sourceName} (${pythonCode.length} bytes)${colors.reset}`);
    console.log("-".repeat(40));

    // Encode to base64 to avoid quoting and heredoc indentation bugs completely
    const execCommand = buildSafePythonCommand(pythonCode);

    const result = await client.callTool("run_command", { command: execCommand });
    printResult(result);
}
