# YouTube'a yükleme

Bu depo yalnızca yükleme aracıdır. Video dosyalarını `main`e veya çalışma dalına asla commit etme.

1. Kanalı `kanallar.json` içinden bul. Hangi kanal olduğu belli değilse sor.
2. Zapier'deki doğru YouTube bağlantısını seç ve `channels?part=snippet&mine=true` ile dönen kanal kimliğinin
   `kanallar.json` ile aynı olduğunu doğrula. Farklıysa veya kanal dönmüyorsa dur.
3. `./video.sh ekle <kanal> <dosya>` çalıştır; yazdığı adresi YouTube yükleme aracına `video` olarak ver.
   Kullanıcı görünürlük belirtmediyse `private` yükle.
4. `videos?part=status,processingDetails,snippet&id=<id>` ile doğrula: `uploadStatus` `processed`,
   kanal kimliği doğru olmalı.
5. Ancak bundan sonra `./video.sh sil <kanal> <ad>` çalıştır. Yükleme başarısız ya da belirsizse silme.
6. Kullanıcıya YouTube bağlantısını ver.
