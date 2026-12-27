"""Add scoped product pages after the existing landing build; no new hosting."""
from html import escape
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
SOURCE = ROOT / 'proposal-studio'
home = (PUBLIC / 'products' / 'index.html').read_text(encoding='utf-8')
logo_match = re.search(r'<img class="vii-logo"[^>]*>', home)
if not logo_match:
    raise SystemExit('Existing VIIVERSION logo missing; refusing unbranded output')
logo = logo_match.group(0)
nav = '<nav class="nav" aria-label="Proposal Studio"><a href="/proposal-studio/">Продукт / Product</a><a href="/proposal-studio/support/">Support</a><a href="/proposal-studio/privacy/">Privacy</a><a href="/proposal-studio/terms/">Terms</a></nav>'
pages = {
    'product': ('', 'VIIVERSION Proposal Studio', 'Персональные коммерческие предложения: исследование, стратегия, текст и проверка качества.'),
    'support': ('support', 'Support — VIIVERSION Proposal Studio', 'Контакт поддержки, сообщения об ошибках и вопросы конфиденциальности.'),
    'privacy': ('privacy', 'Privacy Policy — VIIVERSION Proposal Studio', 'Обработка данных плагином, средой выполнения и поддержкой.'),
    'terms': ('terms', 'Terms of Use — VIIVERSION Proposal Studio', 'Назначение плагина, ответственность пользователя и ограничения результатов.'),
}
for source, (route, title, description) in pages.items():
    destination = PUBLIC / 'proposal-studio' / route
    destination.mkdir(parents=True, exist_ok=True)
    path = '/proposal-studio/' + (route + '/' if route else '')
    content = (SOURCE / f'{source}.html').read_text(encoding='utf-8')
    page = f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{escape(title)}</title><meta name="description" content="{escape(description)}">
<link rel="canonical" href="https://viiversion.com{path}"><link rel="stylesheet" href="/proposal-studio/style.css">
</head><body><a class="skip" href="#main">К содержанию / Skip to content</a>
<header class="header"><div class="wrap"><a class="brand" href="/" aria-label="VIIVERSION — главная">{logo}</a>{nav}</div></header>
<main id="main" class="wrap">{content}</main>
<footer class="footer"><div class="wrap">© 2026 Ольга Ногтич / Olga Nogtich · VIIVERSION{nav}</div></footer>
</body></html>
'''
    (destination / 'index.html').write_text(page, encoding='utf-8')
shutil.copyfile(SOURCE / 'style.css', PUBLIC / 'proposal-studio' / 'style.css')

# Product landing uses the corporate design system; legal routes remain unchanged.
product = (SOURCE / 'product.html').read_text(encoding='utf-8')
ru, separator, old_en = product.partition('<section id="english"')
assert separator and ru.count('<p class="language">') == 1
ru = re.sub(r'<p class="language">.*?</p>', '', ru, count=1)
en = """<p class="eyebrow">VIIVERSION Proposal Studio</p>
<h1>Proposals built around your client's business.</h1>
<p class="lead">Turn a brief, research and source materials into a tailored commercial proposal: an evidence-led solution, structure, copy and visual direction.</p>
<p class="note">Preparing for Plugins Directory submission. Directory installation is not yet available.</p>
<section class="panel"><h2>What you get</h2><ul><li>Analysis of the client's business and the problem the proposal should solve.</li><li>Solution strategy, reasoning and proposal structure.</li><li>Proposal copy and visual recommendations.</li><li>Review of facts, logic, completeness and readiness for delivery.</li></ul><p>Final files and export formats depend on the tools available in ChatGPT or Codex. If export is unavailable, the plugin must report that limitation rather than claim a file was created.</p></section>
<h2>Getting started</h2><p>Describe the client, proposal goal, your service and constraints. Attach a brief, company materials and verified case studies if available. Missing information should lead to clarification or explicit assumptions.</p>
<blockquote class="note">Prepare a commercial proposal for this client using the attached brief. First identify verified facts and missing information, then propose a solution and draft the proposal.</blockquote>
<h2>What to know</h2><p>No separate VIIVERSION account, API key or backend connection is required. Research and file creation depend on available tools. Review results before sending them to a client. Revenue, conversion and commercial success are not guaranteed.</p>
<a class="button" href="/proposal-studio/support/">Support and questions</a>"""
for lang, content in (('ru', ru), ('en', en)):
    prefix = '/en' if lang == 'en' else ''
    path = prefix + '/proposal-studio/'
    other = '/proposal-studio/' if lang == 'en' else '/en/proposal-studio/'
    corporate = (PUBLIC / ('en/products/index.html' if lang == 'en' else 'products/index.html')).read_text(encoding='utf-8')
    header_match = re.search(r'<header\b[^>]*class="site-header(?: [^"]*)?"[^>]*>.*?</header>', corporate, re.S)
    assert header_match, 'Corporate header missing'
    header = header_match.group(0)
    header, count = re.subn(r'<a class="lang-link"[^>]*>.*?</a>', f'<a class="lang-link" href="{other}" lang="{"ru" if lang == "en" else "en"}" hreflang="{"ru" if lang == "en" else "en"}">{"RU" if lang == "en" else "EN"}</a>', header, count=1, flags=re.S)
    assert count == 1
    header = re.sub(r'<button class="mobile-toggle".*?</button>', '', header, flags=re.S)
    header = header.replace('href="#contact"', f'href="{prefix}/#contact"')
    title = 'VIIVERSION Proposal Studio'
    desc = pages['product'][2] if lang == 'ru' else 'Tailored commercial proposals: research, strategy, copy and quality review.'
    hero, sep, rest = content.partition('<section class="panel">')
    assert sep
    localized = f"""<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title}</title><meta name="description" content="{escape(desc)}"><link rel="canonical" href="https://viiversion.com{path}"><link rel="alternate" hreflang="ru" href="https://viiversion.com/proposal-studio/"><link rel="alternate" hreflang="en" href="https://viiversion.com/en/proposal-studio/"><link rel="stylesheet" href="/assets/viiversion.css"><style>.proposal-copy{{padding:48px 0 72px;max-width:780px}}.proposal-copy p,.proposal-copy li{{line-height:1.7}}.proposal-copy h2{{margin-top:32px}}.proposal-copy .button{{display:inline-block;background:#145dff;color:white;padding:12px 20px;border-radius:8px}}.page-hero .note{{font-size:14px}}@media(max-width:760px){{.site-header .nav{{display:none}}.site-header .header-actions{{display:flex}}}}</style></head><body>{header}<main id="main"><section class="page-hero"><div class="wrap">{hero}</div></section><div class="wrap proposal-copy">{sep}{rest}</div></main><footer class="footer"><div class="wrap"><a href="{prefix}/">VIIVERSION</a> · <a href="/proposal-studio/support/">{"Поддержка" if lang == "ru" else "Support"}</a> · <a href="/proposal-studio/privacy/">{"Конфиденциальность" if lang == "ru" else "Privacy"}</a> · <a href="/proposal-studio/terms/">{"Условия" if lang == "ru" else "Terms"}</a></div></footer></body></html>"""
    destination = PUBLIC / path.strip('/')
    destination.mkdir(parents=True, exist_ok=True)
    assert localized.count('<h1>') == 1 and f'href="{other}"' in localized
    (destination / 'index.html').write_text(localized, encoding='utf-8')

footer_links = '<div class="wrap" data-proposal-studio-links style="padding:16px 24px;display:flex;gap:18px;flex-wrap:wrap;font-size:14px"><a href="/proposal-studio/">Proposal Studio</a><a href="/proposal-studio/support/">Support</a><a href="/proposal-studio/privacy/">Privacy</a><a href="/proposal-studio/terms/">Terms</a></div>'
for filename in ('index.html', 'en/index.html', 'preview.html'):
    file = PUBLIC / filename
    text = file.read_text(encoding='utf-8')
    if 'data-proposal-studio-links' not in text:
        if '</footer>' not in text:
            raise SystemExit(f'Missing footer in {filename}')
        file.write_text(text.replace('</footer>', (footer_links.replace('href="/proposal-studio/"','href="/en/proposal-studio/"') if filename == 'en/index.html' else footer_links) + '</footer>', 1), encoding='utf-8')
print('PASS: four bilingual Proposal Studio pages added; existing landing preserved.')

# Standalone Dot Development System landing pages; do not edit corporate navigation or other product pages.
# Source/template changes must be bundled with this deployment-triggered builder.
dot_source = ROOT / 'site_assets' / 'dot-development-system'
# Reuse the published homepage's actual wordmark and keep DDS assets isolated.
dot_home = (ROOT / 'site_assets' / 'home-review05.html').read_text(encoding='utf-8')
dot_mark = re.search(r'<svg class="brandmark"[^>]*>.*?</svg>', dot_home, re.S)
assert dot_mark, 'Corporate homepage brandmark missing'
dot_media = PUBLIC / 'dot-development-system' / 'media'
dot_media.mkdir(parents=True, exist_ok=True)
import hashlib
import json
dot_assets = json.loads((dot_source / 'marketing-assets.json').read_text(encoding='utf-8'))
assert len(dot_assets) >= 10
# Keep every visible USD amount and price-bearing image synchronized across locales.
dot_prices = {
    int(amount)
    for lang in ('ru', 'en')
    for amount in re.findall(r'\$(\d+)\b', (dot_source / f'{lang}.html').read_text(encoding='utf-8'))
}
assert len(dot_prices) == 1, f'DDS price mismatch: {dot_prices}'
dot_price = next(iter(dot_prices))
for dot_name, dot_meta in dot_assets.items():
    assert re.fullmatch(r'[a-z0-9-]+\.webp', dot_name)
    dot_asset = dot_source / dot_name
    assert hashlib.sha256(dot_asset.read_bytes()).hexdigest() == dot_meta['sha256'], dot_name
    if 'price_usd' in dot_meta:
        assert dot_meta['price_usd'] == dot_price, f'DDS artwork price mismatch: {dot_name}'
    shutil.copyfile(dot_asset, dot_media / dot_name)
shutil.copyfile(dot_source / 'product.css', PUBLIC / 'dot-development-system' / 'product.css')
shutil.copyfile(dot_source / 'dds-analytics.js', PUBLIC / 'dot-development-system' / 'dds-analytics.js')
for dot_lang, dot_path in (('ru', 'dot-development-system'), ('en', 'en/dot-development-system')):
    dot_html = (dot_source / f'{dot_lang}.html').read_text(encoding='utf-8')
    assert dot_html.count('<!--VII_PRODUCT_LOGO-->') == 1
    assert dot_html.count('<h1>') == 1 and f'<html lang="{dot_lang}">' in dot_html
    dot_checkout = 'https://nakopay.com/l/plink_p8xtib652l'
    assert dot_html.count(f'href="{dot_checkout}"') == 2
    # Keep the live early-tester campaign fully reachable from both localized hero sections.
    assert dot_html.count('id="dds20"') == 1
    assert dot_html.count('href="https://dds.viiversion.com/"') == 2
    assert 'href="mailto:info@viiversion.com?subject=DDS20"' not in dot_html
    assert dot_html.count('<script defer src="/dot-development-system/dds-analytics.js"></script>') == 1
    assert 'dashboard.viiversion.com/tracker.js' not in dot_html
    assert dot_html.count('href="https://github.com/mirozdanie6v/viiversion-ai-coding-recovery-challenge/issues/1"') == 1
    dot_schema = re.findall(r'<script type="application/ld\+json">(.*?)</script>', dot_html, re.S)
    assert len(dot_schema) == 1
    dot_offer = json.loads(dot_schema[0])['offers']
    assert dot_offer['priceCurrency'] == 'USD' and dot_offer['price'] == dot_price
    assert dot_offer['url'] == dot_checkout
    assert dot_offer['availability'] == 'https://schema.org/InStock'
    dot_destination = PUBLIC / dot_path
    dot_destination.mkdir(parents=True, exist_ok=True)
    (dot_destination / 'index.html').write_text(dot_html.replace('<!--VII_PRODUCT_LOGO-->', dot_mark.group(0)), encoding='utf-8')
# Both standalone DDS language URLs are canonical and indexable; add them without changing other routes.
dot_sitemap = PUBLIC / 'sitemap.xml'
dot_xml = dot_sitemap.read_text(encoding='utf-8')
dot_urls = ('https://viiversion.com/dot-development-system/', 'https://viiversion.com/en/dot-development-system/')
for dot_url in dot_urls:
    dot_loc = f'<loc>{dot_url}</loc>'
    if dot_loc not in dot_xml:
        assert dot_xml.count('</urlset>') == 1
        dot_xml = dot_xml.replace('</urlset>', f'  <url>{dot_loc}</url>\n</urlset>', 1)
    assert dot_xml.count(dot_loc) == 1
dot_sitemap.write_text(dot_xml, encoding='utf-8')
print('PASS: standalone Dot Development System RU and EN pages generated.')

# Yandex Webmaster ownership validation for the official VIIVERSION property.
shutil.copyfile(ROOT / 'site_assets' / 'yandex_ab5ebb7350c4cc61.html', PUBLIC / 'yandex_ab5ebb7350c4cc61.html')
