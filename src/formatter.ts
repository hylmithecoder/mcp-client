import { colors } from "./colors";

/**
 * Encodes Python source code into a safe base64 execution payload string.
 * This completely avoids quoting/heredoc escaping bugs on remote shells.
 */
export function buildSafePythonCommand(pythonCode: string): string {
    const base64Code = Buffer.from(pythonCode).toString("base64");
    return `echo "${base64Code}" | base64 -d | python3`;
}

/**
 * Format and print tool result outputs to standard output.
 */
export function printResult(result: any): void {
    if (!result) {
        console.log(`${colors.dim}(Empty response)${colors.reset}`);
        return;
    }

    if (result.content && Array.isArray(result.content)) {
        const isError = result.isError;
        const color = isError ? colors.brightRed : colors.reset;

        for (const block of result.content) {
            if (block.type === "text") {
                console.log(color + block.text + colors.reset);
            } else {
                console.log(JSON.stringify(block, null, 2));
            }
        }
        return;
    }

    console.log(JSON.stringify(result, null, 2));
}
