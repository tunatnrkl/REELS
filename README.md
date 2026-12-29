# REELS

Videoları YouTube kanallarına yükleme aracı. Videolar `main` dalında durmaz: her biri yüklenene kadar
`video/<kanal>/<ad>` dalında bekler, yükleme doğrulanınca dalı silinir.

```
./video.sh ekle  <kanal> <dosya>
./video.sh liste
./video.sh sil   <kanal> <ad>
```

- `kanallar.json`: kısa kanal adı → YouTube kanal bilgisi, ör. `{"kanal-adi": {"id": "UC...", "baslik": "Kanal Adı"}}`
- Yüklemeyi Claude, Zapier'deki YouTube bağlantısıyla yapar. Adımlar `CLAUDE.md` içinde.
- Dosya sınırı 100 MB. Depo herkese açık olduğu için bekleyen videolar da herkese açıktır.
