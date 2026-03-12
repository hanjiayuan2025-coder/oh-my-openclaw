---
name: pipeline
description: |
  标准流水线模式。当用户提到 pipeline、流水线、分阶段 时激活。
  explore→design→implement→verify 四阶段标准流程。
---

# 🔧 Pipeline 流水线模式

**标准化四阶段流程**，每步确认再进入下一步。

## 触发方式
- `pipeline: [任务]`

## 四阶段流水线
```
Explore → Design → Implement → Verify
  探索      设计      实现       验证
```

### 阶段 1: Explore 探索
- `@explorer` 分析现有代码
- 理解当前架构和约束
- 输出：现状分析报告

### 阶段 2: Design 设计
- `@architect` + `@designer` 设计方案
- 需用户确认方案后才进入下一步
- 输出：设计文档

### 阶段 3: Implement 实现
- `@executor` 按设计文档实现
- 输出：完整代码

### 阶段 4: Verify 验证
- `@qa-tester` + `@critic` 验证质量
- 输出：测试报告 + 审查报告

## 特点
- **每阶段结束需确认** 才进入下一阶段
- 适合需要严格流程控制的项目
