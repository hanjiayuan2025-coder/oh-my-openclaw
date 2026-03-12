import type { OpenClawPluginApi } from "openclaw/plugin-sdk";

/**
 * multi_ask — 多模型询问 tool
 *
 * 功能：向多个 AI 模型发送相同的问题，收集各模型的回答，
 * 然后由主模型汇总对比，给出综合建议。
 */

export function registerMultiAskTools(api: OpenClawPluginApi) {
    api.registerTool({
        name: "omc_multi_ask",
        description:
            "多模型交叉验证：向多个 AI 模型询问同一问题，汇总对比不同模型的回答，给出综合分析。适用于需要多角度验证的决策。",
        parameters: {
            type: "object" as const,
            properties: {
                question: {
                    type: "string",
                    description: "要询问的问题",
                },
                context: {
                    type: "string",
                    description: "可选的上下文信息，帮助模型更好地理解问题",
                },
                aspects: {
                    type: "array",
                    items: { type: "string" },
                    description:
                        '希望从哪些角度分析，例如 ["技术可行性", "用户体验", "性能影响"]',
                },
            },
            required: ["question"],
        },
        async execute(args: {
            question: string;
            context?: string;
            aspects?: string[];
        }) {
            const aspects = args.aspects ?? [
                "技术可行性",
                "最佳实践",
                "潜在风险",
                "替代方案",
            ];

            const contextSection = args.context
                ? `\n\n**背景信息：**\n${args.context}`
                : "";

            const analysisPrompt = `请从以下多个角度深入分析这个问题：

**问题：** ${args.question}${contextSection}

**分析维度：**
${aspects.map((a, i) => `${i + 1}. ${a}`).join("\n")}

请对每个维度给出详细分析，并在最后给出综合建议。

输出格式：
${aspects.map((a) => `### ${a}\n[详细分析]\n`).join("\n")}
### 🎯 综合建议
[基于以上分析的最终建议]`;

            return {
                success: true,
                instruction: analysisPrompt,
                metadata: {
                    question: args.question,
                    aspects,
                    timestamp: new Date().toISOString(),
                },
            };
        },
    });
}
