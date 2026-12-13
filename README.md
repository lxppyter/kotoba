# kotoba

Kişisel İngilizce çalışma uygulaması: FSRS ile aralıklı tekrar yapılan kelime kartları ve günlük çalışma ekranı.

Yayında: https://lxppyter.github.io/kotoba/

React + Vite + TypeScript, aralıklı tekrar için [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs).

## Çalıştırmak

```
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ (GitHub Pages için /kotoba/ alt yolu)
npm run preview    # http://localhost:4173/kotoba/
```

## Kelime verisi

`src/data` altındaki her JSON bir kelime listesidir; aynı kelime birden çok listede varsa birleşir.

- `src/data/yds.json`: YDS listesi. `npm run import:yds` ile `source/yds-words.xlsx` dosyasından üretilir (sütunlar: A sıra, B kelime, C Türkçe anlam, D alan).
- `src/data/oxford.json`: Oxford 3000/5000 seviye bilgisi. `npm run import:oxford` ile üretilir. Oxford University Press'in listesi olduğu için repoya girmez ve yayındaki sitede yer almaz; yalnız yerelde kullanılır.

## Yayın

`main` dalına her push'ta `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages'e yükler. Repo ayarlarında Pages kaynağı "GitHub Actions" olmalı. `404.html`, alt adreslerin yenilemede de açılmasını sağlar.

## İlerleme

İlerleme tarayıcının localStorage alanında tutulur (`kotoba.v2`). Yerel sürüm ile yayındaki site ayrı ilerleme tutar; Ayarlar'dan JSON yedeği alıp diğerine yükleyebilirsin.

## Yol haritası

[ROADMAP.md](ROADMAP.md)
