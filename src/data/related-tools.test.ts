import { describe, expect, it } from 'vitest';

import { RELATED_COUNT, relatedFor, relatedTools } from './related-tools';
import { getTool, tools } from './tools';

describe('related tools', () => {
  it('gives every tool its own cards', () => {
    for (const tool of tools) {
      expect(relatedTools[tool.href], tool.href).toBeDefined();
    }
  });

  it('lists only tools that exist', () => {
    for (const page of Object.keys(relatedTools)) {
      expect(getTool(page), page).toBeDefined();
    }
  });

  it('shows three distinct tools per page, never the page itself', () => {
    for (const [page, links] of Object.entries(relatedTools)) {
      const hrefs = links.map((l) => l.href);
      expect(hrefs, page).toHaveLength(RELATED_COUNT);
      expect(new Set(hrefs).size, page).toBe(RELATED_COUNT);
      expect(hrefs, page).not.toContain(page);
      for (const href of hrefs) expect(getTool(href), `${page} -> ${href}`).toBeDefined();
      expect(relatedFor(page), page).toHaveLength(RELATED_COUNT);
    }
  });

  it('suggests every tool on at least one other page', () => {
    const suggested = new Set(Object.values(relatedTools).flatMap((l) => l.map((x) => x.href)));
    for (const tool of tools) expect(suggested.has(tool.href), tool.href).toBe(true);
  });

  it('never repeats a card line', () => {
    const lines = Object.values(relatedTools).flatMap((l) => l.map((x) => x.why));
    expect(new Set(lines).size).toBe(lines.length);
  });
});
