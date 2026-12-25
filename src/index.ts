import pkg from "../package.json";
import { loadConfig } from "./config";
import { McpClient } from "./mcpClient";
import { colors } from "./colors";
import { showHelp } from "./commands/help";
import { handleList } from "./commands/list";
import { handleCall } from "./commands/call";
import { handleRun } from "./commands/run";
import { handlePython } from "./commands/python";

async function main() {
    const config = loadConfig();
    const client = new McpClient(config);

    const args = process.argv.slice(2);

    if (args.length === 0 || args[0] === "help" || args[0] === "--help" || args[0] === "-h") {
        showHelp(config);
        return;
    }

    if (args[0] === "version" || args[0] === "--version" || args[0] === "-v") {
        console.log(`mcp-client v${pkg.version}`);
        return;
    }

    const command = args[0];
    const commandArgs = args.slice(1);

    try {
        switch (command) {
            case "list":
                await handleList(client);
                break;
            case "call":
                await handleCall(client, commandArgs);
                break;
            case "run":
                await handleRun(client, commandArgs);
                break;
            case "python":
                await handlePython(client, commandArgs);
                break;
            default:
                console.error(`${colors.brightRed}Unknown command: ${command}${colors.reset}`);
                showHelp(config);
                process.exit(1);
        }
    } catch (err: any) {
        // Error messages are logged inside McpClient or handlers; exit with code 1
        process.exit(1);
    }
}

main();
