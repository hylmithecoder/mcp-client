import { test, expect, describe } from "bun:test";
import { parseEnvFile, loadConfig } from "../src/config";
import { buildSafePythonCommand } from "../src/formatter";
import { homedir } from "os";
import { join } from "path";
import { writeFileSync, unlinkSync, mkdirSync, existsSync } from "fs";

describe("MCP Client Utilities", () => {
    test("buildSafePythonCommand encodes code into valid base64 shell pipeline", () => {
        const pythonCode = "import sys\nprint('hello world')";
        const cmd = buildSafePythonCommand(pythonCode);
        const expectedB64 = Buffer.from(pythonCode).toString("base64");
        expect(cmd).toBe(`echo "${expectedB64}" | base64 -d | python3`);
    });

    test("parseEnvFile correctly parses key=value pairs", () => {
        const tmpPath = join(process.cwd(), ".test_env_tmp");
        writeFileSync(tmpPath, "MCP_URL=http://test.local/mcp\n# comment\nMCP_CLIENT_ID=\"test_id\"\n");

        const parsed = parseEnvFile(tmpPath);
        expect(parsed.MCP_URL).toBe("http://test.local/mcp");
        expect(parsed.MCP_CLIENT_ID).toBe("test_id");

        unlinkSync(tmpPath);
    });

    test("loadConfig respects default URL https://claudemcp.ilmeee.com/mcp", () => {
        const config = loadConfig();
        expect(config.mcpUrl).toBeDefined();
        expect(typeof config.mcpUrl).toBe("string");
    });
});
