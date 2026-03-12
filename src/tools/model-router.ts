import type { OpenClawPluginApi } from "openclaw/plugin-sdk";

/**
 * model_router — 智能模型路由 tool
 *
 * 功能：根据任务复杂度自动选择最合适的智能体级别（high/medium/low），
 * 实现成本优化 50%。
 */

const COMPLEXITY_RULES = [
  { keywords: ["微服务", "分布式", "高可用", "百万", "重构", "迁移", "安全审计", "性能优化"], level: "high" },
  { keywords: ["API", "CRUD", "组件", "页面", "接口", "模块", "功能"], level: "medium" },
  { keywords: ["简单", "脚本", "配置", "模板", "hello", "demo", "示例"], level: "low" },
];

function detectComplexity(task: string): "high" | "medium" | "low" {
  for (const rule of COMPLEXITY_RULES) {
    if (rule.keywords.some((kw) => task.includes(kw))) {
      return rule.level as "high" | "medium" | "low";
    }
  }
  return "medium"; // 默认中等
}

export function registerModelRouterTools(api: OpenClawPluginApi) {
  api.registerTool({
    name: "omc_model_router",
    description:
      "智能模型路由：根据任务描述自动判断复杂度，推荐使用 high/medium/low 哪个级别的智能体，优化成本。",
    parameters: {
      type: "object" as const,
      properties: {
        task: {
          type: "string",
          description: "任务描述",
        },
        agentType: {
          type: "string",
          description:
            '智能体类型，例如 "architect", "executor", "explorer", "designer"',
        },
      },
      required: ["task"],
    },
    async execute(args: { task: string; agentType?: string }) {
      const complexity = detectComplexity(args.task);
      const agentType = args.agentType ?? "executor";

      const recommendations: Record<string, Record<string, string>> = {
        high: {
          architect: "@architect-high",
          executor: "@executor-high",
          explorer: "@explorer-high",
          designer: "@designer-high",
        },
        medium: {
          architect: "@architect-medium 或 @architect",
          executor: "@executor-medium",
          explorer: "@explorer-medium",
          designer: "@designer-medium",
        },
        low: {
          architect: "@architect-low",
          executor: "@executor-low",
          explorer: "@explorer-low",
          designer: "@designer-low",
        },
      };

      const costMap = { high: "💰💰💰", medium: "💰💰", low: "💰" };
      const recommended = recommendations[complexity]?.[agentType] ?? `@${agentType}-${complexity}`;

      return {
        success: true,
        complexity,
        recommended,
        cost: costMap[complexity],
        instruction:
          `任务「${args.task}」的复杂度判断为 **${complexity.toUpperCase()}**。\n\n` +
          `推荐使用: **${recommended}**\n` +
          `预估成本: ${costMap[complexity]}\n\n` +
          `如需使用其他级别，可手动指定 @${agentType}-high / @${agentType}-medium / @${agentType}-low`,
      };
    },
  });
}
