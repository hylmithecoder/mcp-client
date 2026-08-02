import type { McpConfig } from "./config";
import { colors } from "./colors";

export class McpClient {
    private config: McpConfig;

    constructor(config: McpConfig) {
        this.config = config;
    }

    public getConfig(): McpConfig {
        return this.config;
    }

    /**
     * Send JSON-RPC request to remote MCP server
     */
    public async sendJsonRpc(method: string, params: any = {}): Promise<any> {
        const payload = {
            jsonrpc: "2.0",
            id: Math.floor(Math.random() * 1000000),
            method,
            params,
        };

        const headers = {
            "Content-Type": "application/json",
            "X-Client-ID": this.config.clientId,
            "X-Client-Secret": this.config.clientSecret,
        };

        try {
            const response = await fetch(this.config.mcpUrl, {
                method: "POST",
                headers,
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error("Unauthorized: Invalid Client ID or Client Secret. Check your .env file or ~/.mcp_client/.env");
                }
                throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            if (data.error) {
                throw new Error(`JSON-RPC Error [${data.error.code}]: ${data.error.message}`);
            }

            return data.result;
        } catch (error: any) {
            console.error(`\n${colors.brightRed}❌ Connection Error:${colors.reset} ${error.message}\n`);
            throw error;
        }
    }

    /**
     * Execute a remote tool via tools/call
     */
    public async callTool(toolName: string, args: Record<string, any> = {}): Promise<any> {
        return this.sendJsonRpc("tools/call", {
            name: toolName,
            arguments: args,
        });
    }

    /**
     * List available tools via tools/list
     */
    public async listTools(): Promise<any> {
        return this.sendJsonRpc("tools/list");
    }
}
