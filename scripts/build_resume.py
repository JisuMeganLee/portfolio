"""Build all public resume and CV PDFs, retaining the legacy Korean URL."""
from pathlib import Path
from shutil import copyfile
from weasyprint import HTML, CSS

root = Path(__file__).resolve().parents[1]
target = root / '_site' / 'assets' / 'resume'
target.mkdir(parents=True, exist_ok=True)
documents = [
    ('public-ko.html', 'Jisu_Lee_Resume_KO.pdf', 2),
    ('public-en.html', 'Jisu_Lee_Resume_EN.pdf', 2),
    ('public-cv-en.html', 'Jisu_Lee_CV_EN.pdf', 3),
]
# Small spacing fallback protects the explicit page breaks if fonts wrap differently.
compact = CSS(string='body{font-size:9.2pt!important;line-height:1.43!important} h2{margin-top:8pt!important;margin-bottom:5pt!important} h3{margin-top:5pt!important} li{margin:1pt 0!important} ul{margin:2pt 0 4pt!important} .role{margin-bottom:3pt!important}')
for source, filename, expected in documents:
    html = HTML(filename=str(root / 'resume' / source))
    doc = html.render()
    if len(doc.pages) != expected:
        doc = html.render(stylesheets=[compact])
    if len(doc.pages) != expected:
        raise RuntimeError(f'{filename}: expected {expected} pages, got {len(doc.pages)}')
    path = target / filename
    doc.write_pdf(str(path))
    print(f'Generated {filename}: {len(doc.pages)} pages, {path.stat().st_size} bytes')
copyfile(target / 'Jisu_Lee_Resume_KO.pdf', target / 'Jisu_Lee_Resume.pdf')
