# oh-my-openclaw 🐾

**23 个专业智能体 + 5 种执行模式 = OpenClaw 的超级插件**

> Inspired by [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode). Built natively for [OpenClaw](https://openclaw.ai/).

[English](#english) | [中文](#中文)

---

## 中文

### ✨ 什么是 oh-my-openclaw？

oh-my-openclaw 是 OpenClaw 的 **多智能体编排插件**，提供 23 个专业智能体和 5 种执行模式，让你的 OpenClaw AI 助手变成一个**全能开发团队**。

**核心优势：**
- ✅ **23 个专业智能体**，各司其职
- ✅ **5 种执行模式**，灵活切换
- ✅ **智能模型路由**，成本优化 50%
- ✅ **并行执行**，效率提升 3-5 倍
- ✅ **不依赖 Claude Code**，原生 OpenClaw 插件

### 🚀 快速开始

```bash
# 安装
git clone https://github.com/hanjiayuan2025-coder/oh-my-openclaw.git ~/.openclaw/extensions/oh-my-openclaw
```

在 `~/.openclaw/openclaw.json` 中启用：

```json
{
  "plugins": {
    "entries": {
      "oh-my-openclaw": { "enabled": true }
    }
  }
}
```

重启 OpenClaw 即可使用。

---

### 📦 5 种执行模式

#### 🚀 Autopilot — 自动巡航

完全自主执行，从需求到代码一条龙：

```text
autopilot: 实现一个完整的用户管理系统
```

AI 自动调度：`@planner → @architect → @executor → @qa-tester → @critic → 完成`

#### ⚡ Ultrapilot — 超光速并行

多智能体并行工作，效率提升 3-5 倍：

```text
ultrapilot: 重构整个订单系统
```

#### 🐝 Swarm — 蜂群协作

批量处理同类任务，效率提升 10 倍：

```text
swarm: 修复所有 TypeScript 类型错误
```

#### 🔧 Pipeline — 标准流水线

Explore → Design → Implement → Verify，每步确认：

```text
pipeline: 给系统添加权限管理功能
```

#### 💰 Ecomode — 经济模式

智能模型路由，成本优化 50%：

```text
ecomode: 创建一个博客系统
```

---

### 🤖 23 个专业智能体

#### 🏗️ 架构类

| 智能体 | 复杂度 | 核心职责 |
| ------ | ------ | -------- |
| `@architect` | 自适应 | 系统架构设计（自动选择级别） |
| `@architect-high` | 复杂 | 分布式/微服务/百万级并发 |
| `@architect-medium` | 中等 | Web 应用/API/数据库设计 |
| `@architect-low` | 简单 | 单页应用/CRUD/项目骨架 |

#### ⚡ 执行类

| 智能体 | 复杂度 | 核心职责 |
| ------ | ------ | -------- |
| `@executor-high` | 复杂 | 复杂业务逻辑、生产级代码 |
| `@executor-medium` | 中等 | 标准 CRUD、API、组件 |
| `@executor-low` | 简单 | 脚本、配置、快速原型 |

#### 🔍 探索类

| 智能体 | 复杂度 | 核心职责 |
| ------ | ------ | -------- |
| `@explorer-high` | 复杂 | 大型代码库分析、技术债评估 |
| `@explorer-medium` | 中等 | 项目结构、API 梳理、数据流 |
| `@explorer-low` | 简单 | 文件定位、快速浏览 |

#### 🎨 设计类

| 智能体 | 复杂度 | 核心职责 |
| ------ | ------ | -------- |
| `@designer-high` | 复杂 | 设计系统、响应式、动画 |
| `@designer-medium` | 中等 | 页面布局、表单、组件 |
| `@designer-low` | 简单 | 基础 HTML/CSS 组件 |

#### 🎯 专业智能体

| 智能体 | 核心职责 |
| ------ | -------- |
| `@planner` | 任务规划、WBS 分解、优先级排序 |
| `@critic` | 代码审查（Bug/安全/性能/风格/架构） |
| `@researcher` | 技术调研、方案对比 |
| `@writer` | 技术文档、README、API 文档 |
| `@qa-tester` | 测试用例、单元/集成/E2E 测试 |
| `@scientist` | 算法设计、性能优化、数据科学 |
| `@vision` | 图像分析、截图诊断、设计稿转代码 |

#### 🧠 思维智能体

| 智能体 | 核心职责 |
| ------ | -------- |
| `@deep-interview` | 苏格拉底式需求澄清（7 维清晰度评分） |
| `@deepsearch` | 多维度系统性深度研究 |
| `@ultrathink` | 六顶帽 + 决策矩阵 + 二阶思考 |

---

### 💬 使用示例

```text
# 架构设计
@architect 设计一个电商系统架构

# 代码实现
@executor-high 实现用户认证功能

# 代码审查
@critic 审查这段代码的质量

# 测试
@qa-tester 为登录模块编写测试用例

# 文档
@writer 为这个项目写一份 README

# 需求澄清
deep-interview: 我想做一个任务管理工具

# 深度研究
deepsearch: Next.js vs Nuxt.js 企业级选型

# 深度思考
ultrathink: 微服务还是单体架构？

# 全自动执行
autopilot: 创建一个 React 待办事项应用

# 并行加速
ultrapilot: 重构认证模块
```

---

### 📊 效果对比

| 场景 | OpenClaw 原生 | oh-my-openclaw | 提升 |
| ---- | ------------- | -------------- | ---- |
| 单任务开发 | 1 个 AI | 1 个专业智能体 | - |
| 多任务开发 | 串行 | 并行（23 智能体） | 3-5x |
| 代码审查 | 自己审查 | @critic 专业审查 | 质量 2x |
| 架构设计 | 通用回答 | @architect 专业设计 | 质量 3x |
| Token 消耗 | 固定 | 智能路由优化 | -50% |

---

### 📁 项目结构

```text
oh-my-openclaw/
├── package.json
├── openclaw.plugin.json
├── index.ts                         # 插件入口
├── src/tools/
│   ├── orchestrate.ts               # 编排 tool
│   ├── multi-ask.ts                 # 多模型询问 tool
│   └── model-router.ts             # 智能模型路由 tool
├── skills/
│   ├── agents/                      # 23 个专业智能体
│   │   ├── architect/SKILL.md
│   │   ├── architect-high/SKILL.md
│   │   ├── ...
│   │   └── ultrathink/SKILL.md
│   └── modes/                       # 5 种执行模式
│       ├── autopilot/SKILL.md
│       ├── ultrapilot/SKILL.md
│       ├── swarm/SKILL.md
│       ├── pipeline/SKILL.md
│       └── ecomode/SKILL.md
├── README.md
└── LICENSE
```

### 🙏 Credits

Inspired by [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) by [@Yeachan-Heo](https://github.com/Yeachan-Heo).

### 📄 License

MIT

---

## English

### ✨ What is oh-my-openclaw?

oh-my-openclaw is a **multi-agent orchestration plugin for OpenClaw**, providing 23 specialized agents and 5 execution modes. Turn your OpenClaw AI into a **full development team**.

**Core advantages:**
- ✅ **23 specialized agents**, each with specific expertise
- ✅ **5 execution modes** for different workflows
- ✅ **Smart model routing**, 50% cost optimization
- ✅ **Parallel execution**, 3-5x efficiency boost
- ✅ **No Claude Code dependency**, native OpenClaw plugin

### 🚀 Quick Start

```bash
git clone https://github.com/hanjiayuan2025-coder/oh-my-openclaw.git ~/.openclaw/extensions/oh-my-openclaw
```

Enable in `~/.openclaw/openclaw.json`:

```json
{
  "plugins": {
    "entries": {
      "oh-my-openclaw": { "enabled": true }
    }
  }
}
```

### 📦 5 Execution Modes

| Mode | Trigger | Description |
| ---- | ------- | ----------- |
| 🚀 Autopilot | `autopilot:` | Fully autonomous, end-to-end |
| ⚡ Ultrapilot | `ultrapilot:` | Parallel acceleration, 3-5x speed |
| 🐝 Swarm | `swarm:` | Batch collaborative processing |
| 🔧 Pipeline | `pipeline:` | Staged: explore→design→implement→verify |
| 💰 Ecomode | `ecomode:` | Smart routing, 50% cost savings |

### 🤖 23 Specialized Agents

**Architecture:** `@architect` (auto/high/medium/low)
**Execution:** `@executor-high/medium/low`
**Exploration:** `@explorer-high/medium/low`
**Design:** `@designer-high/medium/low`
**Specialists:** `@planner` `@critic` `@researcher` `@writer` `@qa-tester` `@scientist` `@vision`
**Thinking:** `@deep-interview` `@deepsearch` `@ultrathink`

### 📄 License

MIT
