/**
 * 简单模板引擎 — 替换 {{variable}} 占位符
 */
export function renderTemplate(
    template: string,
    vars: Record<string, string>,
): string {
    return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? `{{${key}}}`);
}

/**
 * 将阶段列表格式化为流水线描述
 */
export function formatPipeline(stages: string[]): string {
    return stages.map((s, i) => `${i + 1}. **${s.toUpperCase()}**`).join("\n");
}

/**
 * 生成带时间戳的 artifact 文件名
 */
export function artifactFilename(prefix: string, ext = "md"): string {
    const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    return `${prefix}-${ts}.${ext}`;
}
