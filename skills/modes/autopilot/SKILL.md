---
name: autopilot
description: |
  全自动执行模式。当用户提到 autopilot、自动巡航、全自动 时激活。
  从需求到代码一条龙自动完成。
---

# 🚀 Autopilot 自动巡航模式

完全自主执行，**从需求到代码一条龙**，无需人工干预。

## 触发方式
- `autopilot: [任务]`

## 自动调度的智能体
```
@planner → @architect → @executor → @qa-tester → @critic → 完成
```

## 执行流程
1. **@planner** 分析需求、拆解子任务
2. **@architect** 设计技术方案
3. **@executor** 逐个实现功能
4. **@qa-tester** 编写并运行测试
5. **@critic** 代码审查
6. **自动修复** 审查发现的问题
7. **输出报告** 完成摘要

## 进度显示
```
🚀 Autopilot 启动 | 任务: [描述]
[1/6] ⏳ @planner 规划中...
[1/6] ✅ 完成 — 拆解为 5 个子任务
[2/6] ⏳ @architect 设计中...
...
🏁 Autopilot 完成 | 耗时: 12min | 修改: 8 个文件
```

## 适用场景
- 完整功能模块开发
- 小型应用从零搭建
- 标准化的 CRUD 系统
