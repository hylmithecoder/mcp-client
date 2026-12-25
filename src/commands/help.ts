import pkg from "../../package.json";
import { colors } from "../colors";
import type { McpConfig } from "../config";

export function showHelp(config: McpConfig): void {
  console.log(`
${colors.brightCyan}${colors.bold}🖥️  MCP CLI CLIENT v${pkg.version} (BUN-POWERED)${colors.reset}
Connects to MCP Server at: ${colors.yellow}${config.mcpUrl}${colors.reset}

${colors.bold}Usage:${colors.reset}
  mcp-client <command> [arguments]

${colors.bold}Commands:${colors.reset}
  ${colors.brightGreen}list${colors.reset}                              List all available tools on the remote server
  ${colors.brightGreen}call${colors.reset} <tool_name> [json_args]          Call a tool with JSON arguments
  ${colors.brightGreen}run${colors.reset} "<shell_command>"               Shortcut to run a shell command on the server
  ${colors.brightGreen}python${colors.reset} <script_path>               Run a local Python script on the server safely via Base64
  ${colors.brightGreen}python${colors.reset} -c "<python_code>"            Run inline Python code on the server safely via Base64
  ${colors.brightGreen}version${colors.reset}                           Show CLI version
  ${colors.brightGreen}help${colors.reset}                              Show this help menu

${colors.bold}Examples:${colors.reset}
  mcp-client list
  mcp-client call list_directory '{"path": "/"}'
  mcp-client run "df -h"
  mcp-client python script.py
  mcp-client python -c "import os; print(os.listdir('.'))"
`);
}
