#!/usr/bin/env python3
"""Keep only documented implementation architecture; remove V3.4 design extensions."""
from pathlib import Path
import json,re,sys
ROOT=Path(__file__).resolve().parents[1]
SCRIPTS=ROOT/'scripts'
START='<!-- ARCHITECTURE:START -->'
END='<!-- ARCHITECTURE:END -->'
TOC_START='<!-- ARCHITECTURE:TOC:START -->'
TOC_END='<!-- ARCHITECTURE:TOC:END -->'
CSS_START='/* ARCHITECTURE V3.4 START */'
CSS_END='/* ARCHITECTURE V3.4 END */'

def strip_block(src,start,end):
    if src.count(start)!=src.count(end) or src.count(start)>1:
        raise ValueError(f'Unexpected markers: {start}')
    return re.sub(re.escape(start)+r'.*?'+re.escape(end),'',src,flags=re.S)

def main():
    blocks=json.loads((SCRIPTS/'architecture_sections.json').read_text(encoding='utf-8'))
    css_path=ROOT/'projects/case-study.css'
    css=strip_block(css_path.read_text(encoding='utf-8'),CSS_START,CSS_END)
    addition=(SCRIPTS/'architecture_styles.css').read_text(encoding='utf-8').strip()
    changes={css_path:css.rstrip()+'\n'+CSS_START+'\n'+addition+'\n'+CSS_END+'\n'}
    for slug,block in blocks.items():
        path=ROOT/'projects'/f'{slug}.html'
        src=path.read_text(encoding='utf-8')
        if 'id="design-extension"' in block:
            raise ValueError(f'Design extension found in replacement data: {slug}')
        # Refresh existing blocks in place so the case study reading order is preserved.
        if src.count(START)==src.count(END)==src.count(TOC_START)==src.count(TOC_END)==1:
            src=re.sub(re.escape(START)+r'.*?'+re.escape(END),lambda _: START+block+END,src,flags=re.S)
            links=TOC_START+'<a href="#architecture">System Architecture</a>'+TOC_END
            src=re.sub(re.escape(TOC_START)+r'.*?'+re.escape(TOC_END),lambda _: links,src,flags=re.S)
            changes[path]=src
            continue
        src=strip_block(src,START,END)
        src=strip_block(src,TOC_START,TOC_END)
        toc=re.search(r'(<aside\b[^>]*class="toc"[^>]*>)(.*?)(</aside>)',src,re.S)
        nav=re.search(r'<nav\b[^>]*class="project-nav"',src)
        if not toc or not nav or len(re.findall(r'<nav\b[^>]*class="project-nav"',src))!=1:
            raise ValueError(f'Unexpected page structure: {path.name}')
        if re.search(r'id="(?:architecture|design-extension)"',src):
            raise ValueError(f'Architecture ID already exists outside patch: {path.name}')
        links=TOC_START+'<a href="#architecture">System Architecture</a>'+TOC_END
        src=src[:toc.end(2)]+links+src[toc.end(2):]
        nav=re.search(r'<nav\b[^>]*class="project-nav"',src)
        src=src[:nav.start()]+START+block+END+src[nav.start():]
        changes[path]=src
    for path,src in changes.items():path.write_text(src,encoding='utf-8')
    print('Architecture refreshed for all 4 case studies.')
    print('Review git diff before committing. Home, Contact, Resume and journal build are unchanged.')
if __name__=='__main__':
    try:main()
    except (OSError,ValueError) as e:sys.exit(f'Update aborted: {e}')
