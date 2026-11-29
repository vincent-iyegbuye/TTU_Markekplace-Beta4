"""Check the static site's internal links, fragments, assets and required pages."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import re

ROOT = Path(__file__).resolve().parent
EXPECTED = 'index messages manage-listing listing-published sign-in create-account listing-details seller-profile profile saved browse-map campus-pickup meetup-confirmation create-listing reviews settings'.split()
class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.refs, self.ids, self.errors = [], set(), []
        self.headings = self.titles = 0
        self.auth_form = False
        self.feed(source)
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'form': self.auth_form = attrs.get('id') in ('demo-signin','demo-account')
        if tag == 'input' and attrs.get('type') == 'password' and attrs.get('name'):
            self.errors.append('password must not have a native form serialization name')
        if self.auth_form and tag == 'button' and attrs.get('type') == 'submit' and 'disabled' not in attrs:
            self.errors.append('auth submit must remain disabled until JavaScript attaches its handler')
        self.headings += tag == 'h1'
        self.titles += tag == 'title'
        if 'id' in attrs:
            if attrs['id'] in self.ids: self.errors.append('duplicate ID: '+attrs['id'])
            self.ids.add(attrs['id'])
        if tag == 'img' and 'alt' not in attrs: self.errors.append('image missing alt')
        for name in ('href','src','action'):
            if attrs.get(name) is not None: self.refs.append((self.getpos()[0],attrs[name]))
    def handle_endtag(self, tag):
        if tag == 'form': self.auth_form = False

pages = {p.name: Page(p.read_text(encoding='utf-8')) for p in ROOT.glob('*.html')}
errors = []
for name in EXPECTED:
    if name+'.html' not in pages: errors.append('missing expected page: '+name)
for name, page in pages.items():
    errors.extend(f'{name}: {e}' for e in page.errors)
    if page.titles != 1: errors.append(name+': expected one title')
    if page.headings != 1 and name != 'listing-details.html': errors.append(name+': expected one h1')
    for line, ref in page.refs:
        parts = urlsplit(ref)
        if parts.scheme or parts.netloc: continue
        path = unquote(parts.path) or name
        if path.startswith('/'): errors.append(f'{name}:{line}: root-relative link {ref}')
        elif not (ROOT/path).is_file(): errors.append(f'{name}:{line}: missing target {ref}')
        elif parts.fragment and path in pages and unquote(parts.fragment) not in pages[path].ids:
            errors.append(f'{name}:{line}: missing fragment {ref}')
        if ref == '#': errors.append(f'{name}:{line}: placeholder link')
for script in (ROOT/'js').glob('*.js'):
    js = script.read_text(encoding='utf-8')
    for path in re.findall(r'''["'](images/[\w./-]+)["']''', js):
        if not (ROOT/path).is_file() or not (ROOT/path).stat().st_size:
            errors.append('missing or empty dynamic image: '+path)
for asset in (ROOT/'images/figma').glob('*'):
    if not asset.stat().st_size: errors.append('empty Figma asset: '+str(asset))
print(f'Checked {len(pages)} pages and {sum(len(p.refs) for p in pages.values())} static references.')
if errors:
    print('\n'.join(errors))
    raise SystemExit(1)
print('PASS: expected pages, titles, heading structure, local paths, anchors, image alt attributes, and demo image assets.')
