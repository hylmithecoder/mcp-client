import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { homedir } from "os";

export interface McpConfig {
    mcpUrl: string;
    clientId: string;
    clientSecret: string;
}

/**
 * Parses simple .env key=value pairs into a Record<string, string>
 */
export function parseEnvFile(filePath: string): Record<string, string> {
    const env: Record<string, string> = {};
    if (!existsSync(filePath)) return env;

    try {
        const content = readFileSync(filePath, "utf-8");
        for (const line of content.split("\n")) {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith("#")) continue;
            const eqIdx = trimmed.indexOf("=");
            if (eqIdx > 0) {
                const key = trimmed.slice(0, eqIdx).trim();
                let val = trimmed.slice(eqIdx + 1).trim();
                if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
                    val = val.slice(1, -1);
                }
                env[key] = val;
            }
        }
    } catch {
        // Ignore read errors
    }
    return env;
}

/**
 * Loads configuration with precedence:
 * 1. process.env (runtime environment variables)
 * 2. Local .env file in current working directory
 * 3. ~/.mcp_client/.env in user home directory
 * 4. Fallback defaults
 */
export function loadConfig(): McpConfig {
    const homeDir = homedir();
    const globalEnvPath = join(homeDir, ".mcp_client", ".env");
    const globalEnv = parseEnvFile(globalEnvPath);

    const localEnvPath = join(process.cwd(), ".env");
    const localEnv = parseEnvFile(localEnvPath);

    const mcpUrl =
        process.env.MCP_URL ||
        localEnv.MCP_URL ||
        globalEnv.MCP_URL ||
        "http://103.127.132.231:16165/mcp";

    const clientId =
        process.env.MCP_CLIENT_ID ||
        localEnv.MCP_CLIENT_ID ||
        globalEnv.MCP_CLIENT_ID ||
        "admin123";

    const clientSecret =
        process.env.MCP_CLIENT_SECRET ||
        localEnv.MCP_CLIENT_SECRET ||
        globalEnv.MCP_CLIENT_SECRET ||
        "admin123";

    return {
        mcpUrl,
        clientId,
        clientSecret,
    };
}
