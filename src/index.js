import Parser from 'rss-parser';
import fs from 'fs/promises';

const parser = new Parser();
const FEEDS = [
  'https://openai.com/news/rss.xml',
  'https://www.marktechpost.com/feed/',
  'https://blog.google/technology/ai/rss/'
];

async function fetchFeed(url) {
  try {
    const feed = await parser.parseURL(url);
    return feed.items.slice(0, 5).map(item => ({
      source: feed.title || url,
      title: item.title,
      link: item.link,
      pubDate: item.pubDate || item.isoDate || null
    }));
  } catch (error) {
    return [{ source: url, title: `Failed to fetch: ${error.message}`, link: '', pubDate: null }];
  }
}

async function main() {
  const results = (await Promise.all(FEEDS.map(fetchFeed))).flat();
  results.sort((a, b) => new Date(b.pubDate || 0) - new Date(a.pubDate || 0));

  const markdown = [
    '# Latest AI News',
    '',
    ...results.map(item => `- **${item.title}**\n  - Source: ${item.source}\n  - Date: ${item.pubDate || 'unknown'}\n  - Link: ${item.link}`)
  ].join('\n');

  await fs.writeFile('latest-ai-news.md', markdown, 'utf8');
  console.log(markdown);
}

main();
