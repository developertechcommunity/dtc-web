# {dtc} · Developer Tech Community

Kampüsteki yapay zekâ ve yazılım topluluğunun web sitesi.

**Canlı:** https://developertechcommunity.github.io/dtc-web/

## Sayfalar

| Sayfa | İçerik |
|---|---|
| `index.html` | Ana sayfa: sayaç, takvim, projeler, sıralama, SSS |
| `etkinlik.html` | RAG atölyesi: program, kontenjan, yer ayırma |
| `hackathon.html` | Hackathon_25: geri sayım, takımlar, ödüller, kurallar |
| `duvar.html` | Topluluk duvarı: paylaşım, anket, beğeni |
| `projeler.html` | Proje vitrini: arama, etiket, sıralama |
| `bulten.html` | Haftalık bülten (RSS: `feed.xml`) |
| `panel.html` | Üye paneli: XP, rozet, katkı haritası |

## Özellikler

- Açık/koyu tema; seçim tarayıcıda saklanır
- `/` veya `Ctrl+K` ile komut paleti
- Canlı geri sayım, takvime ekleme, konfeti
- Yer ayırma, beğeni ve anket oyları `localStorage`'da tutulur
- Derleme adımı yok: düz HTML, CSS ve JS

## Yerelde çalıştırma

```bash
python -m http.server 8000
# http://localhost:8000
```

## Yapı

```
assets/css/style.css   tasarım sistemi
assets/js/data.js      etkinlik, proje, sıralama verisi
assets/js/main.js      ortak bileşenler (nav, palet, sayaç, filtre)
```

Etkinlik ya da proje eklemek için `assets/js/data.js` dosyasını düzenle.

## Yayın

Değişiklikler `gh-pages` dalına gönderildiğinde GitHub Pages siteyi yeniden yayınlar.
