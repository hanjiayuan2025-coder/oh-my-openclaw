# oh-my-openclaw 🐾

**Multi-agent orchestration for OpenClaw. Zero learning curve.**

> Inspired by [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode). Built natively for [OpenClaw](https://openclaw.ai/).

[English](#english) | [中文](#中文)

---

## 中文

### ✨ 什么是 oh-my-openclaw？

oh-my-openclaw 是一个 **OpenClaw 多智能体编排插件**，为你的 OpenClaw AI 助手注入专业级的任务编排能力。无需 Claude Code，开箱即用。

### 🚀 快速开始

#### 安装

```bash
# 方法 1: 本地安装（推荐）
git clone https://github.com/hanjiayuan/oh-my-openclaw.git ~/.openclaw/extensions/oh-my-openclaw

# 方法 2: 从 npm 安装
openclaw plugin install oh-my-openclaw
```

在 `~/.openclaw/openclaw.json` 中启用插件：

```json
{
  "plugins": {
    "entries": {
      "oh-my-openclaw": {
        "enabled": true
      }
    }
  }
}
```

重启 OpenClaw 即可使用。

### 📦 核心功能

| 功能 | 触发词 | 说明 |
|------|--------|------|
| 🏗️ **Team 编排** | `team:` | 5 阶段流水线 (plan→prd→exec→verify→fix) |
| 🚀 **Autopilot** | `autopilot:` | 全自动任务拆解与执行 |
| 🎯 **Deep Interview** | `deep-interview:` | 苏格拉底式需求澄清 |
| 🔬 **Deepsearch** | `deepsearch:` | 多维度深度研究分析 |
| 🧠 **Ultrathink** | `ultrathink:` | 六顶帽 + 决策矩阵深度思考 |

### 💬 使用示例

#### Team 编排 — 专业级项目执行

```
team: 构建一个用户认证系统，支持 JWT 和 OAuth2
```

#### Autopilot — 全自动执行

```
autopilot: 创建一个 React + TypeScript 的待办事项应用
```

#### Deep Interview — 需求澄清

```
deep-interview: 我想做一个任务管理的工具
```

#### Deepsearch — 深度研究

```
deepsearch: Next.js vs Nuxt.js 在企业级应用中的选择
```

#### Ultrathink — 深度思考

```
ultrathink: 我们的后端应该用微服务还是单体架构？
```

### 📁 项目结构

```
oh-my-openclaw/
├── package.json                  # npm 包配置
├── openclaw.plugin.json          # OpenClaw 插件清单
├── index.ts                      # 插件入口
├── src/
│   ├── tools/
│   │   ├── orchestrate.ts        # Team 编排 tool
│   │   └── multi-ask.ts          # 多模型询问 tool  
│   └── utils/
│       └── template.ts           # 模板工具
├── skills/
│   ├── team/SKILL.md             # Team 编排 skill
│   ├── autopilot/SKILL.md        # Autopilot skill
│   ├── deep-interview/SKILL.md   # 深度需求澄清 skill
│   ├── deepsearch/SKILL.md       # 深度研究 skill
│   └── ultrathink/SKILL.md       # 深度思考 skill
├── README.md
└── LICENSE
```

### 🤝 贡献

欢迎提交 Issue 和 Pull Request！

### 📄 License

MIT

---

## English

### ✨ What is oh-my-openclaw?

oh-my-openclaw is a **multi-agent orchestration plugin for OpenClaw**, bringing professional-grade task orchestration to your OpenClaw AI assistant. No Claude Code required. Works out of the box.

### 🚀 Quick Start

#### Installation

```bash
# Option 1: Local install (recommended)
git clone https://github.com/hanjiayuan/oh-my-openclaw.git ~/.openclaw/extensions/oh-my-openclaw

# Option 2: Install from npm
openclaw plugin install oh-my-openclaw
```

Enable the plugin in `~/.openclaw/openclaw.json`:

```json
{
  "plugins": {
    "entries": {
      "oh-my-openclaw": {
        "enabled": true
      }
    }
  }
}
```

Restart OpenClaw and you're good to go.

### 📦 Core Features

| Feature | Trigger | Description |
|---------|---------|-------------|
| 🏗️ **Team** | `team:` | 5-stage pipeline (plan→prd→exec→verify→fix) |
| 🚀 **Autopilot** | `autopilot:` | Fully automated task decomposition & execution |
| 🎯 **Deep Interview** | `deep-interview:` | Socratic requirement clarification |
| 🔬 **Deepsearch** | `deepsearch:` | Multi-dimensional deep research |
| 🧠 **Ultrathink** | `ultrathink:` | Six Hats + Decision Matrix deep thinking |

### 💬 Usage Examples

#### Team Mode

```
team: Build a user authentication system with JWT and OAuth2
```

#### Autopilot Mode

```
autopilot: Create a React + TypeScript todo app
```

#### Deep Interview

```
deep-interview: I want to build some kind of task management tool
```

#### Deepsearch

```
deepsearch: Next.js vs Nuxt.js for enterprise applications
```

#### Ultrathink

```
ultrathink: Should our backend use microservices or monolith?
```

### 🙏 Credits

Inspired by [oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) by [@Yeachan-Heo](https://github.com/Yeachan-Heo).

### 📄 License

MIT
