#!/usr/bin/env python3
"""Packs everything in src/ and assets/ into one self-contained page: index.html. No dependency."""
import base64, json
from pathlib import Path

R = Path(__file__).resolve().parent
b64 = lambda f: base64.b64encode(f.read_bytes()).decode()
src = lambda n: (R / 'src' / n).read_text(encoding='utf-8')
images = {f.stem: 'data:image/jpeg;base64,' + b64(f) for f in sorted((R / 'assets/images').glob('*.jpg'))}  # named after a post id; a post without one keeps its drawing
sounds = {f.stem: b64(f) for f in sorted((R / 'assets/sounds').glob('*.mp3'))}

page = src('template.html')
for mark, text in (
    ('/*CONTENU*/', src('content.js')), ('/*PORTRAITS*/', src('portraits.js')), ('/*SONS*/', src('sounds.js')), ('/*JEU*/', src('game.js')),
    ('/*IMAGE*/', 'data:image/webp;base64,' + b64(R / 'assets/wreckonaut.webp')), ('/*ECH*/{}', json.dumps(sounds)), ('/*IMAGES*/{}', json.dumps(images)),
):
    assert mark in page, mark
    page = page.replace(mark, text)
(R / 'index.html').write_text(page, encoding='utf-8')
print('index.html', len(page) // 1024, 'KB')
