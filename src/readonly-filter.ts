import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export const READONLY_ENV_FLAG = "MCP_TELEGRAM_READONLY";

export function isReadOnlyMode(): boolean {
  return process.env[READONLY_ENV_FLAG] === "1";
}

interface ToolAnnotations {
  readOnlyHint?: boolean;
}

export interface ReadOnlyFilterStats {
  registered: string[];
  skipped: string[];
}

/**
 * Wrap an McpServer so registerTool() drops any tool not tagged readOnlyHint:true —
 * the same annotation manifest.ts already uses for tiering (see tools/shared.ts
 * READ_ONLY/WRITE/DESTRUCTIVE). Used when MCP_TELEGRAM_READONLY=1 so the write/
 * destructive surface (send/delete/kick/ban/...) never reaches the MCP client at
 * all, instead of relying on the calling agent to police itself.
 */
export function withReadOnlyFilter(server: McpServer, stats: ReadOnlyFilterStats): McpServer {
  return new Proxy(server, {
    get(target, prop, receiver) {
      if (prop === "registerTool") {
        return (name: string, config: { annotations?: ToolAnnotations }, handler: unknown) => {
          if (config.annotations?.readOnlyHint !== true) {
            stats.skipped.push(name);
            return undefined;
          }
          stats.registered.push(name);
          return (target.registerTool as (...args: unknown[]) => unknown)(name, config, handler);
        };
      }
      return Reflect.get(target, prop, receiver);
    },
  }) as McpServer;
}
