import { site } from '../data/site.js';

const answerBots = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];

export function GET() {
  const body = `User-agent: *\nAllow: /\n\n# Search and answer engines are welcome to read and cite this site.\n${answerBots.map(bot => `User-agent: ${bot}\nAllow: /\n`).join('\n')}\nSitemap: ${site.origin}/sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
