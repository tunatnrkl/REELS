# Sen Yokken

**Tek cümle:** Sen bakmıyorken evdeki eşyaların gizli hayatı.

K1 kurallarına göre kuruldu. Bilindik konu (evdeki eşya) + beklenmedik açı (senin arkandan konuşuyorlar).

## Her bölümde değişmeyenler

- **Kanca kalıbı:** "... kapatınca / gidince ne oluyor?"
- **İlk kare:** İnsan eşyaya bakar, eşyalar donup kalmıştır. Kapanınca hayat başlar.
- **Üç ziyaret:** Aynı şey üç kez olur, her seferinde büyür. Üçüncüsünde ters köşe gelir.
- **Son:** İnsan geri döner ve video ilk kareye bağlanır.
- **Gizli ayrıntı:** Sahnede olmaması gereken bir eşya vardır, kimse ondan söz etmez.
- **Görünüm:** 3D, iri gözlü eşyalar, çizgili pijamalı insan, sarı ve pembe başlık.

## Bölüm 1: Dolabı kapatınca içeride ne oluyor?

| Saniye | Ne olur |
|---|---|
| 0-2 | Gece 03:00, insan dolaba boş boş bakar. Kapı kapanır. |
| 2-5 | Limon: "Gitti mi?" Yumurta: "Gitti. Yine boş boş baktı." |
| 5-9 | Dolapta parti. 03:10, kapı açılır, herkes donar. |
| 9-10 | "Yiyecek hiçbir şey yok ya." |
| 10-14 | Yumurta: "Nasıl yok? Biz neyiz burada?" Limon: "Ben üç aydır buradayım!" |
| 14-17 | 03:15, üçüncü ziyaret. "Aa! Dondurma!" |
| 17-19 | Kapak açılır: "Ben sarmayım." |
| 19-22 | "Her gece kanıyor." İnsan: "Dur, bir daha bakayım." Başa döner. |

Gizli ayrıntı: üst rafta unutulmuş televizyon kumandası.

### Paylaşım metni

```text
Dolabı kapatınca içeride ne oluyor? 🧊 Gece üçte dolaba bakıp hiçbir şey almadan kapatanlar için.
Sizin evde dondurma kutusundan en son ne çıktı?

Seslendirme yapay zekâ ile üretilmiştir.

#komikvideo #animasyon #buzdolabı #geceatıştırması #senyokken
```

**İlk yorum:** Üst raftaki fazlalığı gören var mı? 👀

## Sıradaki bölüm fikirleri

1. **Çamaşır makinesi çalışınca içeride ne oluyor?** Kaybolan tek çorap aslında kaçıyor.
2. **Işığı kapatınca telefonun ne yapıyor?** "Son bir video" diyeni bekliyor, şarjı %3.
3. **Evden çıkınca salon ne yapıyor?** Sadece misafire açılan oda ve hiç oturulmamış koltuklar.
4. **Poşet çekmecesi kapanınca ne oluyor?** Poşetlerin içindeki poşetler nüfus sayımı yapıyor.
5. **Ütüyü fişten çektin mi?** Ütü cevabı biliyor ama söylemiyor.

## Yeniden üretmek

`kaynak/` içinde, geçici bir `W` klasörüyle:

```text
npm i && pip install supertonic faster-whisper soundfile numpy
python3 ses.py W      # konuşmalar
python3 miks.py W     # efekt, müzik, zaman çizelgesi
node uret.js W p 0 1  # görüntü (p parça toplam; parçalar aynı anda çalışabilir)
echo "file p0.mp4" > W/l.txt && ./son.sh W ../sen-yokken-01.mp4
```

Müzik ve efektler `miks.py` içinde sentezlenir, dışarıdan kayıt kullanılmaz. Sesler Supertonic 3 (OpenRAIL-M), yazı tipi Baloo 2 (OFL).
