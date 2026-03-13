---
name: XMind Generator
description: 使用官方 XMind SDK 生成思维导图文件。支持从文本结构创建 .xmind 格式文件，可用于组织架构图、思维导图等。
read_when:
  - 生成 XMind 思维导图
  - 创建组织架构图
  - 将文本转换为 XMind 文件
metadata: {"clawdbot":{"emoji":"🧠","requires":{"bins":["node","npm"]}}}
allowed-tools: Bash(node:*)
---

# XMind Generator

使用官方 XMind SDK 生成思维导图文件。

## 安装

已在全局安装 xmind npm 包：
```bash
npm install -g xmind
```

## 使用方法

### 基本用法

告诉我你想生成的 XMind 内容，例如：
- "帮我生成一个组织架构图，CEO张三，下有CTO李四、COO王五"

### 输出格式

我会生成 .xmind 文件并发送给你。

## 示例

**输入：**
```
公司组织架构
CEO - 张三
CTO - 李四
  - 技术总监 - 王五
  - 产品总监 - 赵六
COO - 钱七
  - 运营总监 - 孙八
  - 市场总监 - 周九
```

**输出：**
生成 XMind 思维导图文件，包含完整的层级结构。

## 技术细节

- 使用官方 xmind-sdk-js 库
- 支持多层级的子主题
- 输出标准的 .xmind 格式，可被 XMind、MindManager 等软件打开
