#!/usr/bin/env node
/**
 * CLASHTIZI.TOP IndexNow 自动推送脚本
 * 自动从 dist/sitemap-0.xml 提取最新全部正式 URL（若无则回退至 scripts/indexnow/urls.txt）
 * 并以非阻塞超时控制提交至 https://api.indexnow.org/indexnow
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'clashtizi.top';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const ROOT = process.cwd();
const LOG_FILE = path.join(ROOT, 'scripts', 'indexnow', 'indexnow.log');

function resolveKey() {
  if (process.env.INDEXNOW_KEY && process.env.INDEXNOW_KEY.trim()) {
    return process.env.INDEXNOW_KEY.trim();
  }
  const publicDir = path.join(ROOT, 'public');
  if (fs.existsSync(publicDir)) {
    for (const name of fs.readdirSync(publicDir)) {
      if (/^[a-f0-9]{32}\.txt$/i.test(name)) {
        const content = fs.readFileSync(path.join(publicDir, name), 'utf8').trim();
        if (content === name.replace(/\.txt$/i, '')) {
          return content;
        }
      }
    }
  }
  throw new Error('未找到 IndexNow Key（请设置 INDEXNOW_KEY 或在 public/ 放置 32 位 hex 验证文件）。');
}

function collectUrls() {
  const argUrls = process.argv.slice(2).filter((u) => u.startsWith('https://'));
  if (argUrls.length > 0) return argUrls;

  const sitemapFile = path.join(ROOT, 'dist', 'sitemap-0.xml');
  if (fs.existsSync(sitemapFile)) {
    const xml = fs.readFileSync(sitemapFile, 'utf8');
    const matches = [...xml.matchAll(/<loc>(https:\/\/clashtizi\.top\/[^<]*)<\/loc>/g)].map((m) => m[1]);
    if (matches.length > 0) return [...new Set(matches)];
  }

  const fallbackFile = path.join(ROOT, 'scripts', 'indexnow', 'urls.txt');
  if (fs.existsSync(fallbackFile)) {
    return fs
      .readFileSync(fallbackFile, 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith('#'));
  }
  return [];
}

async function main() {
  const key = resolveKey();
  const urlList = collectUrls();
  if (urlList.length === 0) {
    console.log('[IndexNow] 没有可提交的 URL。');
    return;
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList,
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  const ts = new Date().toISOString();

  try {
    const resp = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);
    const body = (await resp.text()).slice(0, 200);
    const line = `[${ts}] HTTP ${resp.status} | submitted=${urlList.length} | body=${body}`;
    console.log(line);
    fs.appendFileSync(LOG_FILE, line + '\n', 'utf8');
    if (resp.status >= 400) {
      process.exitCode = 2;
    }
  } catch (err) {
    clearTimeout(timer);
    const line = `[${ts}] FAILED | ${err instanceof Error ? err.message : String(err)}`;
    console.error(line);
    fs.appendFileSync(LOG_FILE, line + '\n', 'utf8');
    process.exitCode = 1;
  }
}

main();
