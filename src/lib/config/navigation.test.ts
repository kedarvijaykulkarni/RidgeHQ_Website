import fs from 'fs';
import path from 'path';
import { footerNav, mainNav } from './navigation';

const app = path.join(__dirname, '../../app');
const exists = (href: string) => {
  const dir = path.join(app, href);
  return fs.existsSync(path.join(dir, 'page.tsx')) || ['[slug]', '[chapter]'].some((d) => fs.existsSync(path.join(dir, '..', d, 'page.tsx')));
};

describe('site navigation', () => {
  const links = [...mainNav, ...footerNav.flatMap((c) => c.links)];

  it.each([...new Set(links.map((l) => l.href))])('%s has a page and no trailing slash', (href) => {
    expect(exists(href)).toBe(true);
    expect(href.endsWith('/')).toBe(false);
  });

  it('lists each footer link once per column', () => {
    for (const col of footerNav) expect(new Set(col.links.map((l) => l.href)).size).toBe(col.links.length);
  });
});
