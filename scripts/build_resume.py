"""Render the public resume into the existing Pages download location."""
from pathlib import Path
from weasyprint import HTML

root = Path(__file__).resolve().parents[1]
source = root / 'resume' / 'public-ko.html'
target = root / '_site' / 'assets' / 'resume' / 'Jisu_Lee_Resume.pdf'
document = HTML(filename=str(source)).render()
if len(document.pages) != 2:
    raise RuntimeError(f'Expected two resume pages, got {len(document.pages)}')
target.parent.mkdir(parents=True, exist_ok=True)
document.write_pdf(str(target))
print(f'Public resume generated: {target} ({target.stat().st_size} bytes)')
