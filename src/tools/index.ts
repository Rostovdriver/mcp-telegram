import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { isReadOnlyMode, withReadOnlyFilter } from "../readonly-filter.js";
import type { TelegramService } from "../telegram-client.js";
import { registerAccountTools } from "./account.js";
import { registerAuthTools } from "./auth.js";
import { registerBoostTools } from "./boosts.js";
import { registerBusinessTools } from "./business.js";
import { registerChatTools } from "./chats.js";
import { registerContactTools } from "./contacts.js";
import { registerExtraTools } from "./extras.js";
import { registerFactCheckTools } from "./fact-check.js";
import { registerFolderTools } from "./folders.js";
import { registerGroupCallTools } from "./group-calls.js";
import { registerMediaTools } from "./media.js";
import { registerMessageTools } from "./messages.js";
import { registerQuickRepliesTools } from "./quick-replies.js";
import { registerReactionTools } from "./reactions.js";
import { registerSendMediaTools } from "./send-media.js";
import { registerStarsTools } from "./stars.js";
import { registerStickerTools } from "./stickers.js";
import { registerStoryTools } from "./stories.js";
import { registerTranscribeTools } from "./transcribe.js";

export function registerTools(server: McpServer, telegram: TelegramService) {
  const readOnly = isReadOnlyMode();
  const stats = { registered: [] as string[], skipped: [] as string[] };
  const target = readOnly ? withReadOnlyFilter(server, stats) : server;

  registerAuthTools(target, telegram);
  registerMessageTools(target, telegram);
  registerChatTools(target, telegram);
  registerMediaTools(target, telegram);
  registerSendMediaTools(target, telegram);
  registerContactTools(target, telegram);
  registerReactionTools(target, telegram);
  registerTranscribeTools(target, telegram);
  registerFactCheckTools(target, telegram);
  registerExtraTools(target, telegram);
  registerAccountTools(target, telegram);
  registerBusinessTools(target, telegram);
  registerFolderTools(target, telegram);
  registerStickerTools(target, telegram);
  registerStoryTools(target, telegram);
  registerBoostTools(target, telegram);
  registerGroupCallTools(target, telegram);
  registerStarsTools(target, telegram);
  registerQuickRepliesTools(target, telegram);

  if (readOnly) {
    console.error(
      `[mcp-telegram] MCP_TELEGRAM_READONLY=1 — registered ${stats.registered.length} read-only tools, blocked ${stats.skipped.length} write/destructive tools`,
    );
  }
}
