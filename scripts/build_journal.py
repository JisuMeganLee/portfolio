"""Generate static article cards. Only Python standard library required."""
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urlsplit, urlunsplit
from xml.etree import ElementTree as ET
from html.parser import HTMLParser
from html import escape
from email.utils import parsedate_to_datetime
import argparse, json, re, shutil

ROOT = Path(__file__).resolve().parents[1]
FEED = 'https://medium.com/feed/@meganlee91'
PREVIOUS = 'https://jisumeganlee.github.io/portfolio/data/articles.json'
START, END = '<!-- JOURNAL:START -->', '<!-- JOURNAL:END -->'
class Plain(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=True); self.parts=[]; self.skip=0
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style'): self.skip+=1
        elif tag in ('p','div','br','li','h1','h2','h3'): self.parts.append(' ')
    def handle_endtag(self,tag):
        if tag in ('script','style') and self.skip: self.skip-=1
        elif tag in ('p','div','li'): self.parts.append(' ')
    def handle_data(self,data):
        if not self.skip: self.parts.append(data)
def plain(text):
    p=Plain(); p.feed(text or ''); return ' '.join(''.join(p.parts).split())
def fetch(url):
    req=Request(url,headers={'User-Agent':'PortfolioJournal/1.0 (public RSS reader)','Accept':'application/rss+xml, application/xml, application/json, */*'})
    with urlopen(req,timeout=20) as r:
        data=r.read(5_000_001)
        if len(data)>5_000_000: raise ValueError('Response too large')
        return data
def valid(rows):
    result=[]; seen=set()
    if not isinstance(rows,list): raise ValueError('Expected article array')
    for item in rows:
        if not isinstance(item,dict): continue
        title=str(item.get('title','')).strip()[:250]; url=str(item.get('url','')).strip(); u=urlsplit(url)
        if not title or u.scheme!='https' or not u.hostname or not (u.hostname=='medium.com' or u.hostname.endswith('.medium.com')) or u.username or u.password: continue
        if not u.path or u.path=='/': continue
        url=urlunsplit((u.scheme,u.netloc,u.path,'',''))
        if url in seen: continue
        seen.add(url)
        date=str(item.get('date','')); date=date if re.fullmatch(r'\d{4}-\d{2}(?:-\d{2})?',date) else ''
        tags=item.get('tags',[]); tags=tags if isinstance(tags,list) else []
        result.append({'title':title,'url':url,'date':date,'summary':str(item.get('summary','')).strip()[:300],'tags':[str(t)[:50] for t in tags[:4] if t]})
    if not result: raise ValueError('No valid articles')
    return sorted(result,key=lambda a:(a['date'], a['url']),reverse=True)
def parse_feed(data):
    root=ET.fromstring(data); rows=[]
    for item in root.findall('./channel/item'):
        title=plain(item.findtext('title')); link=item.findtext('link',''); raw=item.findtext('description') or item.findtext('{http://purl.org/rss/1.0/modules/content/}encoded') or ''
        summary=plain(raw)
        if len(summary)>240: summary=summary[:237].rsplit(' ',1)[0]+'…'
        try: date=parsedate_to_datetime(item.findtext('pubDate','')).date().isoformat()
        except (ValueError,TypeError): date=''
        rows.append(dict(title=title,url=link,date=date,summary=summary,tags=[plain(c.text) for c in item.findall('category')]))
    return valid(rows)
def render(rows):
    cards=[]
    # Display the most recent six articles in chronological order.
    visible = rows[:6]
    first_number = len(rows) - len(visible) + 1
    for number,a in enumerate(reversed(visible), first_number):
        tags=''.join(f'<span class="tag">{escape(t)}</span>' for t in a['tags'])
        date=a['date'].replace('-','.') or 'Medium'
        cards.append(f'''<article class="journal-card"><div class="journal-cover" aria-hidden="true"><span>ENGINEERING JOURNAL / {number:02d}</span><strong>Build. Experiment. Learn.</strong></div><div class="journal-body"><div class="journal-meta">TECHNICAL WRITING · {escape(date)}</div><h4>{escape(a['title'])}</h4><p>{escape(a['summary'])}</p><div class="tags">{tags}</div><div class="journal-footer"><span>Medium</span><a class="journal-link" href="{escape(a['url'],quote=True)}" target="_blank" rel="noopener noreferrer" aria-label="Read article: {escape(a['title'],quote=True)}">Read article ↗</a></div></div></article>''')
    return '\n'.join(cards)
def main():
    ap=argparse.ArgumentParser(); ap.add_argument('--offline',action='store_true'); ap.add_argument('--out',default='_site'); args=ap.parse_args()
    seed=valid(json.loads((ROOT/'data/articles.json').read_text()))
    rows=seed
    if not args.offline:
        previous=[]
        try: previous=valid(json.loads(fetch(PREVIOUS)))
        except Exception: print('Previous snapshot unavailable; using local seed')
        try:
            fresh=parse_feed(fetch(FEED)); print(f'RSS: {len(fresh)} articles')
        except Exception as e:
            fresh=[]
            print(f'::warning::Medium RSS unavailable: {type(e).__name__}; using previous snapshot or seed')
        # Feed records take precedence; retain the full archive for chronological numbering.
        rows=valid(fresh+previous+seed)
    text=(ROOT/'index.html').read_text(); assert text.count(START)==text.count(END)==1
    a=text.index(START)+len(START); b=text.index(END,a)
    text=text[:a]+'\n'+render(rows)+'\n'+text[b:]
    out=ROOT/args.out; out.mkdir(parents=True,exist_ok=True)
    (out/'index.html').write_text(text); (out/'data').mkdir(exist_ok=True)
    (out/'data/articles.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2)+'\n')
    if (ROOT/'assets').exists(): shutil.copytree(ROOT/'assets',out/'assets',dirs_exist_ok=True)
    if (ROOT/'projects').exists(): shutil.copytree(ROOT/'projects',out/'projects',dirs_exist_ok=True)
    (out/'.nojekyll').touch()
    print('Static site generated:',out)
if __name__=='__main__': main()
