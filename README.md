# AI News Scraper

一个最小可用的 AI 资讯抓取项目，会从多个 RSS 源抓取最新 AI 新闻并输出到 `latest-ai-news.md`。

## 使用方式

```bash
cd ai-news-scraper
npm install
npm start
```

## 当前抓取源

- OpenAI News
- Anthropic News
- Google AI / Technology Blog

## 输出

运行后会生成：
- `latest-ai-news.md`

## 后续可扩展

- 增加更多 AI 新闻源
- 去重
- 自动摘要
- 定时任务（GitHub Actions / cron）
- 推送到 Telegram / Discord / 邮件

## Notes

Initial scaffold generated locally.
