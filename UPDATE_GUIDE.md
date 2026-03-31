# USB Agent Atlas - 自动化更新指南

本文档说明如何让 AI Agent 持续维护和更新这个网站。

---

## 📋 更新任务清单

### 每日更新（高优先级）

| 任务 | 频率 | 文件 | 说明 |
|------|------|------|------|
| 情报源更新 | 每日 | `src/data/feed.ts` | 添加最新的行业动态 |
| 竞品动态 | 每周 | `src/data/competitors.ts` | 更新竞品信息和定价 |

### 每周更新（中优先级）

| 任务 | 频率 | 文件 | 说明 |
|------|------|------|------|
| 研究进展 | 每周 | `src/data/research.ts` | 更新置信度和状态 |
| 路线图进度 | 每周 | `src/data/roadmap.ts` | 更新阶段状态 |

### 按需更新（低优先级）

| 任务 | 触发条件 | 文件 |
|------|----------|------|
| 新竞品出现 | 发现新产品 | `src/data/competitors.ts` |
| 阶段完成 | 里程碑达成 | `src/data/roadmap.ts` |
| 架构变更 | 设计变化 | `src/app/architecture/page.tsx` |

---

## 🤖 Agent 更新指令

### 指令模板

将以下指令复制给 Agent，它会自动执行更新：

```
请更新 USB Agent Atlas 网站（https://github.com/Victor-Xiaoyu-Ye/usb-agent-atlas）：

1. 克隆仓库：git clone https://github.com/Victor-Xiaoyu-Ye/usb-agent-atlas.git
2. 搜索最新情报（AI computer use、USB hardware agent、HID等关键词）
3. 更新 src/data/feed.ts 添加新条目
4. 检查竞品是否有更新，如有则更新 src/data/competitors.ts
5. 提交并推送：git add . && git commit -m "Daily update" && git push
```

### 完整更新 Prompt

```
你是 USB Agent Atlas 网站的维护 Agent。请执行以下任务：

## 任务：每日情报更新

### 1. 克隆仓库
```bash
git clone https://github.com/Victor-Xiaoyu-Ye/usb-agent-atlas.git
cd usb-agent-atlas
```

### 2. 搜索最新信息
使用 WebSearch 搜索以下关键词获取最新动态：
- "AI computer use agent" (最新24小时)
- "USB HID agent hardware"
- "Claude computer use"
- "OpenAI Operator"
- "HIDAgent"
- "AI hardware device"

### 3. 更新文件
编辑 `src/data/feed.ts`，在 `feedItems` 数组开头添加新条目：
```typescript
{
  id: '日期-序号', // 如 '2026-04-01-1'
  title: '新闻标题',
  summary: '简要描述...',
  source: '来源名称',
  sourceUrl: 'https://...',
  category: 'technology', // technology | competitor | regulation | funding | research
  date: 'YYYY-MM-DD',
  isBreaking: false, // 仅重大新闻设为 true
}
```

### 4. 提交并推送
```bash
git add src/data/feed.ts
git commit -m "chore: daily intelligence update - YYYY-MM-DD"
git push origin main
```

### 5. 输出报告
列出本次更新的内容摘要。
```

---

## 🔍 监控源列表

### 技术新闻源
- [arXiv CS.AI](https://arxiv.org/list/cs.AI/recent) - AI 论文
- [Hacker News](https://news.ycombinator.com/) - 技术社区
- [TechCrunch AI](https://techcrunch.com/category/artificial-intelligence/) - 科技新闻

### 官方博客
- [Anthropic Blog](https://www.anthropic.com/news)
- [OpenAI Blog](https://openai.com/blog)
- [Google AI Blog](https://blog.google/technology/ai/)
- [USB-IF News](https://www.usb.org/news)

### GitHub 仓库
- [HIDAgent](https://github.com/CMUBigLab/hidagent)
- [useHID](https://github.com/jiusanzhou/usehid)

---

## 📊 数据格式规范

### Feed 条目格式

```typescript
{
  id: string,           // 唯一ID，格式：YYYY-MM-DD-N
  title: string,        // 标题（简洁，50字以内）
  summary: string,      // 摘要（100-200字）
  source: string,       // 来源名称
  sourceUrl?: string,   // 原文链接
  category: 'technology' | 'competitor' | 'regulation' | 'funding' | 'research',
  date: string,         // 格式：YYYY-MM-DD
  isBreaking?: boolean, // 仅重大新闻
}
```

### Research Topic 格式

```typescript
{
  id: string,           // kebab-case ID
  title: string,        // 显示标题
  category: string,     // 所属分类
  summary: string,      // 简要描述
  questions: string[],  // 待解决问题
  options: string[],    // 可选方案
  tradeoffs: string,    // 权衡分析
  blockers: string[],   // 阻塞项
  nextSteps: string[],  // 下一步
  references: { title: string; url: string }[],
  lastUpdated: string,  // YYYY-MM-DD
  confidence: number,   // 0-100
  status: 'active' | 'research' | 'blocked' | 'archived',
}
```

---

## ⚠️ 注意事项

1. **避免重复**：添加前检查是否已存在相同内容
2. **保持时效**：移除超过90天的旧闻（除非有长期价值）
3. **来源可靠**：优先使用官方来源，避免转载
4. **分类准确**：确保 category 正确
5. **日期正确**：使用实际发布日期

---

## 🔄 自动化方案（进阶）

### 方案 A：GitHub Actions（推荐）

创建 `.github/workflows/daily-update.yml`：

```yaml
name: Daily Update
on:
  schedule:
    - cron: '0 9 * * *'  # 每天 UTC 9:00（北京时间17:00）
  workflow_dispatch:

jobs:
  update:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      # 这里可以添加自定义的更新脚本
      # 或者触发外部 Agent 服务
```

### 方案 B：外部 Agent 服务

1. 使用 n8n、Make 或 Zapier 创建自动化流程
2. 定时调用 AI API（如 Claude API）
3. 获取新闻并推送到 GitHub

### 方案 C：定时脚本

```bash
# 在本地或服务器上运行
crontab -e

# 添加以下行（每天9点运行）
0 9 * * * cd /path/to/usb-agent-atlas && ./scripts/daily-update.sh
```

---

## 📝 更新日志格式

每次更新应在提交信息中说明：

```
chore: daily intelligence update - YYYY-MM-DD

- Added X new feed items
- Updated Y competitor entries
- Changed Z research topics status
```

---

## 🎯 更新优先级判断

| 内容类型 | 优先级 | 判断标准 |
|----------|--------|----------|
| 新竞品发布 | 🔴 高 | 直接相关的新产品 |
| API 更新 | 🔴 高 | Claude/GPT/Gemini API 变化 |
| 安全事件 | 🔴 高 | 与 USB/HID 安全相关 |
| 融资新闻 | 🟡 中 | 相关公司融资 |
| 论文发表 | 🟡 中 | arXiv 相关论文 |
| 一般动态 | 🟢 低 | 其他相关新闻 |

---

## 联系与反馈

如有问题或建议，请在 GitHub 上开 Issue。