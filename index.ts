import type { OpenClawPluginApi } from "openclaw/plugin-sdk";
import { emptyPluginConfigSchema } from "openclaw/plugin-sdk";
import { registerOrchestrateTools } from "./src/tools/orchestrate.js";
import { registerMultiAskTools } from "./src/tools/multi-ask.js";

const plugin = {
    id: "oh-my-openclaw",
    name: "Oh My OpenClaw",
    description:
        "Multi-agent orchestration for OpenClaw — team pipelines, autopilot, deep-interview, deepsearch & ultrathink.",
    configSchema: emptyPluginConfigSchema(),

    register(api: OpenClawPluginApi) {
        // ── 注册 Tools ─────────────────────────────────
        registerOrchestrateTools(api);
        registerMultiAskTools(api);

        // ── Skills 通过 openclaw.plugin.json 自动注册 ──
        // skills/ 目录下的 SKILL.md 会被 OpenClaw 自动发现
    },
};

export default plugin;
