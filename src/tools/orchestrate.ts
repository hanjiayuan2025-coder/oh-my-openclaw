import type { OpenClawPluginApi } from "openclaw/plugin-sdk";

/**
 * orchestrate — Team 多智能体编排 tool
 *
 * 功能：接收一个任务描述，按照 plan → prd → exec → verify → fix 的流水线
 * 阶段化执行，每个阶段生成结构化输出后传递给下一阶段。
 */

const STAGE_PROMPTS: Record<string, string> = {
    plan: `你是一个**架构师 (Planner)**。
任务描述：{{task}}

请完成以下工作：
1. 分析任务的技术可行性
2. 拆解为具体的子任务列表（每个子任务要明确、可执行）
3. 识别技术风险和依赖关系
4. 估算每个子任务的复杂度（简单/中等/复杂）

输出格式：
## 任务分析
[简要分析]

## 子任务清单
- [ ] 子任务1（复杂度：简单）
- [ ] 子任务2（复杂度：中等）
...

## 技术风险
- 风险1：[描述] → 缓解措施：[方案]

## 依赖关系
[依赖图]`,

    prd: `你是一个**产品经理 (PRD Writer)**。
基于以下架构计划，编写产品需求文档：

{{previousOutput}}

请完成以下工作：
1. 明确功能需求和非功能需求
2. 定义验收标准（AC）
3. 列出边界情况和异常场景
4. 如果涉及 UI，描述交互流程

输出格式：
## 功能需求
1. [需求描述] — AC: [验收标准]

## 非功能需求
- 性能：[要求]
- 安全：[要求]

## 边界情况
- [场景]: [预期行为]`,

    exec: `你是一个**执行者 (Executor)**。
基于以下 PRD，开始实现：

{{previousOutput}}

请完成以下工作：
1. 按优先级逐个实现每个需求
2. 写出完整、可运行的代码
3. 添加必要的注释
4. 遵循最佳实践

要求：
- 代码必须完整，不要用省略号
- 包含错误处理
- 遵循项目现有代码风格`,

    verify: `你是一个**质量工程师 (Verifier)**。
请审查以下实现：

{{previousOutput}}

请完成以下工作：
1. 检查代码是否满足 PRD 中的所有验收标准
2. 识别潜在的 bug 和性能问题
3. 检查边界情况处理
4. 验证错误处理是否完善

输出格式：
## 审查结果
✅ 通过项: [列表]
❌ 问题项: [列表]

## Bug 报告
- [严重程度] [描述] → 建议修复: [方案]

## 总体评估
[通过/需要修复]`,

    fix: `你是一个**修复专家 (Fixer)**。
基于以下审查报告，修复所有发现的问题：

{{previousOutput}}

请完成以下工作：
1. 逐个修复审查报告中标记的问题
2. 确保修复不会引入新的问题
3. 输出修复后的完整代码

要求：
- 只修复报告指出的问题
- 保持其余代码不变
- 说明每个修复的理由`,
};

export function registerOrchestrateTools(api: OpenClawPluginApi) {
    api.registerTool({
        name: "omc_orchestrate",
        description:
            "多智能体 Team 编排：将任务通过 plan→prd→exec→verify→fix 五阶段流水线执行。每个阶段由专门角色处理。",
        parameters: {
            type: "object" as const,
            properties: {
                task: {
                    type: "string",
                    description: "要执行的任务描述",
                },
                stages: {
                    type: "array",
                    items: { type: "string" },
                    description:
                        '要执行的阶段列表，默认全部五阶段。可选值: "plan", "prd", "exec", "verify", "fix"',
                },
                skipVerify: {
                    type: "boolean",
                    description: "是否跳过 verify 和 fix 阶段（快速模式）",
                },
            },
            required: ["task"],
        },
        async execute(args: {
            task: string;
            stages?: string[];
            skipVerify?: boolean;
        }) {
            const defaultStages = ["plan", "prd", "exec", "verify", "fix"];
            let stages = args.stages ?? defaultStages;

            if (args.skipVerify) {
                stages = stages.filter((s) => s !== "verify" && s !== "fix");
            }

            const results: Record<string, string> = {};
            let previousOutput = "";

            for (const stage of stages) {
                const prompt = STAGE_PROMPTS[stage];
                if (!prompt) {
                    results[stage] = `⚠️ 未知阶段: ${stage}，已跳过`;
                    continue;
                }

                const rendered = prompt
                    .replace("{{task}}", args.task)
                    .replace("{{previousOutput}}", previousOutput);

                results[stage] = `\n## 🔄 阶段: ${stage.toUpperCase()}\n\n${rendered}`;
                previousOutput = rendered;
            }

            const stageList = stages
                .map((s, i) => `${i + 1}. **${s.toUpperCase()}**`)
                .join(" → ");

            return {
                success: true,
                pipeline: stageList,
                instruction: `请按以下流水线顺序执行任务「${args.task}」：\n\n${stageList}\n\n` +
                    Object.values(results).join("\n\n---\n"),
            };
        },
    });
}
