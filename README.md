# MCP Client (TypeScript / Bun)

A fast, modular TypeScript CLI client for the **C++ MCP Server** (located at `/home/hylmi/Hylmi/Pemrograman_Berorientasi_Objek/C++/mcp`), powered by **Bun**.

It provides tools discovery (`tools/list`), execution (`tools/call`), direct shell execution (`run`), safe Base64 Python execution to bypass shell heredoc/syntax errors, and standalone binary compilation.

---

## 🚀 Features

- **C++ MCP Server Integration**: Connects to the C++ MCP server endpoint (default: `http://103.127.132.231:16165/mcp`).
- **Flexible `.env` Configuration**: Resolves credentials (`MCP_URL`, `MCP_CLIENT_ID`, `MCP_CLIENT_SECRET`) from `~/.mcp_client/.env`, local `.env`, or environment variables.
- **Safe Python Execution**: Bypasses shell quoting and heredoc indentation bugs on remote servers using a clean Base64 encoder pipeline (`echo "<base64>" | base64 -d | python3`).
- **Standalone Binary Output**: Easily compile into a self-contained executable binary with `bun run build`.

---

## 🛠️ Installation & Setup

Ensure [Bun](https://bun.sh) is installed.

```bash
# Install dependencies
bun install
```

### Configuration (`.env`)

Create `~/.mcp_client/.env` or a local `.env` file:

```env
MCP_URL=http://103.127.132.231:16165/mcp
MCP_CLIENT_ID=admin123
MCP_CLIENT_SECRET=admin123
```

---

## 📋 Usage

### Running with Bun

```bash
# Show help
bun run start help

# List all available tools on the C++ MCP Server
bun run start list

# Call a specific tool with JSON arguments
bun run start call list_directory '{"path": "/"}'

# Run a shell command on the remote server
bun run start run "df -h"

# Run a local Python script on the remote server safely via Base64
bun run start python my_script.py

# Run inline Python code safely via Base64
bun run start python -c "import os; print(os.listdir('.'))"
```

---

## 📦 Building Standalone Executable Binary

Compile the client into a single binary (`dist/mcp-client`):

```bash
bun run build
```

Execute the binary directly:

```bash
./dist/mcp-client list
./dist/mcp-client python my_script.py
```

---

## 🧪 Testing

Run unit tests using Bun:

```bash
bun test
```
