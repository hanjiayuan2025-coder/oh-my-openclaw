import type { OpenClawPluginApi } from "openclaw/plugin-sdk";
import { emptyPluginConfigSchema } from "openclaw/plugin-sdk";
import { registerOrchestrateTools } from "./src/tools/orchestrate.js";
import { registerMultiAskTools } from "./src/tools/multi-ask.js";
import { registerModelRouterTools } from "./src/tools/model-router.js";

const plugin = {
  id: "oh-my-openclaw",
  name: "Oh My OpenClaw",
  description:
    "Multi-agent orchestration for OpenClaw — 32 specialized agents, 5 execution modes, smart model routing. Inspired by oh-my-claudecode.",
  configSchema: emptyPluginConfigSchema(),

  register(api: OpenClawPluginApi) {
    // ── 注册 Tools ─────────────────────────────────
    registerOrchestrateTools(api);
    registerMultiAskTools(api);
    registerModelRouterTools(api);

    // ── Skills 通过 openclaw.plugin.json 自动注册 ──
    // skills/agents/ — 23 个专业智能体
    // skills/modes/  — 5 种执行模式
  },
};

export default plugin;
