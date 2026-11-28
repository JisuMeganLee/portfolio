#!/usr/bin/env python3
"""Migrate Portfolio V3.2 cards to V3.3, preserving other local changes."""
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
SLUGS=['invoice-automation','legal-ai-agent','support-chatbot','crumb']
CSS='''/* CASE STUDY LINKS V3.3 */
.case-link-row{border-top:1px solid var(--line);padding:16px 32px;display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:14px;font-weight:750;color:var(--accent-text)}
.case-link-row:hover{background:var(--tint)}
.case-link-row span:last-child{font-size:19px}
@media(max-width:600px){.case-link-row{padding:15px 22px}}
'''
def main():
    index=ROOT/'index.html'; builder=ROOT/'scripts/build_journal.py'
    src=index.read_text(encoding='utf-8'); build=builder.read_text(encoding='utf-8')
    if src.count('<!-- JOURNAL:START -->')!=1 or src.count('<!-- JOURNAL:END -->')!=1: raise SystemExit('Engineering Journal markers not found. No files changed.')
    match=re.search(r'<section\b[^>]*\bid="work"[^>]*>.*?</section>',src,re.S)
    if not match: raise SystemExit('Work section not found. No files changed.')
    work=match.group(); cards=list(re.finditer(r'<article\b[^>]*\bclass="project"[^>]*>.*?</article>',work,re.S))
    if len(cards)!=4: raise SystemExit(f'Expected 4 project cards, found {len(cards)}. No files changed.')
    result=[]; pos=0
    for m,slug in zip(cards,SLUGS):
        card=m.group(); opening=re.match(r'<article\b[^>]*>',card).group()
        if not re.search(r'\bid="',opening): card=card.replace(opening,opening[:-1]+f' id="{slug}">',1)
        elif f'id="{slug}"' not in opening: raise SystemExit(f'Unexpected project ID: {opening}. No files changed.')
        link=f'<a class="case-link-row" href="projects/{slug}.html"><span>View Case Study</span><span aria-hidden="true">↗</span></a>'
        card,n=re.subn(r'<details\b[^>]*>.*?</details>',lambda _:link,card,count=1,flags=re.S)
        if not n and f'href="projects/{slug}.html"' not in card: raise SystemExit(f'Detail not found: {slug}. No files changed.')
        result.extend([work[pos:m.start()],card]); pos=m.end()
    result.append(work[pos:]); src=src[:match.start()]+''.join(result)+src[match.end():]
    if '/* CASE STUDY LINKS V3.3 */' not in src: src=src.replace('</style>',CSS+'\n</style>',1)
    if "shutil.copytree(ROOT/'projects',out/'projects',dirs_exist_ok=True)" not in build:
        anchor="    (out/'.nojekyll').touch()"
        if build.count(anchor)!=1: raise SystemExit('Unexpected build script. No files changed.')
        build=build.replace(anchor,"    if (ROOT/'projects').exists(): shutil.copytree(ROOT/'projects',out/'projects',dirs_exist_ok=True)\n"+anchor)
    # Match existing local wordmark instead of overwriting user branding.
    brand=re.search(r'<a\b[^>]*class="brand"[^>]*>(.*?)</a>',src,re.S)
    if not brand: raise SystemExit('Brand not found. No files changed.')
    pages={}
    for slug in SLUGS:
        path=ROOT/'projects'/f'{slug}.html'; page=path.read_text(encoding='utf-8')
        page,n=re.subn(r'(<a\b[^>]*class="brand"[^>]*>).*?(</a>)',lambda m:m.group(1)+brand.group(1)+m.group(2),page,count=1,flags=re.S)
        if n!=1: raise SystemExit(f'Brand not found in {path.name}. No files changed.')
        pages[path]=page
    index.write_text(src,encoding='utf-8'); builder.write_text(build,encoding='utf-8')
    for path,page in pages.items(): path.write_text(page,encoding='utf-8')
    print('Case Study migration complete: 4 cards, 4 pages, Pages build updated.')
    print('Review git diff, then stage index.html, projects/, scripts/build_journal.py and scripts/apply_case_studies.py.')
if __name__=='__main__': main()
