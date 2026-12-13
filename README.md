# kotoba

Kişisel İngilizce çalışma uygulaması: FSRS ile aralıklı tekrar yapılan kelime kartları ve günlük çalışma ekranı.

Yayında: https://lxppyter.github.io/kotoba/

React + Vite + TypeScript, aralıklı tekrar için [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs).

## Çalıştırmak

```
npm install
npm run dev        # http://localhost:5173
npm run build      # docs/ (GitHub Pages için /kotoba/ alt yolu)
npm run preview    # http://localhost:4173/kotoba/
```

## Kelime verisi

`src/data` altındaki her JSON bir kelime listesidir; aynı kelime birden çok listede varsa birleşir.

- `src/data/yds.json`: YDS listesi. `npm run import:yds` ile `source/yds-words.xlsx` dosyasından üretilir (sütunlar: A sıra, B kelime, C Türkçe anlam, D alan).
- `src/data/genel.json`: YDS listesinde olmayan genel İngilizce kelimeler (söz türüyle). `npm run import:genel` ile `source/genel.txt` dosyasından üretilir.

## Yayın

GitHub Pages "Deploy from a branch" ile `main` dalındaki `docs/` klasörünü yayınlar. Push'tan önce `npm run build` çalıştır; derlenmiş site `docs/` klasörüne yazılır. `404.html`, alt adreslerin yenilemede de açılmasını sağlar.

## İlerleme

İlerleme tarayıcının localStorage alanında tutulur (`kotoba.v2`). Yerel sürüm ile yayındaki site ayrı ilerleme tutar; Ayarlar'dan JSON yedeği alıp diğerine yükleyebilirsin.

## Yol haritası

[ROADMAP.md](ROADMAP.md)
