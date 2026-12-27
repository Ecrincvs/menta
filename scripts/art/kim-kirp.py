"""“Kim giriyor?” ekranındaki anne-baba resmini proje sahibinin tasarımından keser (docs/reference/kim-giriyor-referans.png)."""
from PIL import Image
im = Image.open('docs/reference/kim-giriyor-referans.png').convert('RGB')
cx, cy, r = 1147, 442, 158
im.crop((cx - r, cy - r, cx + r, cy + r)).resize((640, 640), Image.LANCZOS).save('public/assets/art/giris/kim-veli.webp', quality=92, method=6)
