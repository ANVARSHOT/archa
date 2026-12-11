module.exports = `Qaysi hayvon yoqadi?|Mushuk|It|Qo‘y
Sevimli rang?|Qizil|Ko‘k|Yashil
Sevimli fasl?|Bahor|Yoz|Qish
Sevimli ovqat?|Osh|Manti|Lag‘mon
Nima ichasiz?|Choy|Kofe|Sharbat
Sevimli meva?|Olma|Banan|Qulupnay
Qaysi shirinlik?|Shokolad|Muzqaymoq|Tort
Qachon faolsiz?|Ertalab|Kunduzi|Kechasi
Bo‘sh vaqtda?|Uxlayman|Telefon o‘ynayman|Sayr qilaman
Qaysi kino janri?|Komediya|Drama|Qo‘rqinchli
Qaysi musiqa?|Pop|Rep|Milliy
Dam olish joyi?|Dengiz|Tog‘|Uy
Qaysi telefon?|iPhone|Samsung|Redmi
Qaysi ijtimoiy tarmoq?|Telegram|Instagram|TikTok
Xafa bo‘lsangiz?|Yig‘layman|Jim bo‘laman|Uxlayman
Jahlingiz chiqsa?|Baqiraman|Indamayman|Ketib qolaman
Qaysi biri muhim?|Oila|Pul|Do‘stlik
Orzudagi davlat?|Turkiya|Yaponiya|Fransiya
Qanday sovg‘a yoqadi?|Gul|Texnika|Kiyim
Qaysi gul?|Atirgul|Lola|Moychechak
Sevimli fan?|Matematika|Tarix|Ingliz tili
Siz qanday odamsiz?|Quvnoq|Tinch|Jiddiy
Nimadan qo‘rqasiz?|Balandlik|Qorong‘ilik|Hasharot
Qaysi sport?|Futbol|Suzish|Shaxmat
Tez ovqatdan?|Pitsa|Burger|Lavash
Qaysi ob-havo?|Quyoshli|Yomg‘irli|Qorli
Qanday kiyinasiz?|Klassik|Sport|Erkin
Uyg‘onish vaqtingiz?|6 dan oldin|7–9 da|10 dan keyin
Yotish vaqtingiz?|22 gacha|Yarim tunda|Tongga yaqin
Qaysi biri yoqadi?|Kitob|Kino|O‘yin
Pul topsangiz?|Yig‘aman|Sarflayman|Ulashaman
Sayohat usuli?|Samolyot|Poyezd|Mashina
Do‘stlaringiz soni?|1–2 ta|3–5 ta|Juda ko‘p
Qo‘ng‘iroqmi yoki xabar?|Qo‘ng‘iroq|Yozma xabar|Ovozli xabar
Qaysi superkuch?|Uchish|Ko‘rinmaslik|Fikr o‘qish
Qayerda yashagingiz keladi?|Katta shahar|Qishloq|Dengiz bo‘yi
Ovqatda qaysi ta’m?|Shirin|Achchiq|Nordon
Sevimli kun?|Juma|Shanba|Yakshanba
Kechikasizmi?|Hech qachon|Ba’zan|Doim
Sirni saqlaysizmi?|Albatta|Harakat qilaman|Qiyin
Yangi yilda nima qilasiz?|Oila bilan|Do‘stlar bilan|Uxlayman
Archada nima muhim?|Yulduz|Chiroqlar|O‘yinchoqlar
Qordagi mashg‘ulot?|Qorbobo yasash|Qorbo‘ron|Chana uchish
Eng yoqimli hid?|Yomg‘ir|Atir|Yangi non
Qaysi ichimlik sovuqda?|Qaynoq shokolad|Ko‘k choy|Qora choy
Ko‘p ishlatadigan so‘z?|Mayli|Voy|Bo‘ldi
Rasmga tushishni?|Yaxshi ko‘raman|Kayfiyatga qarab|Yoqtirmayman
Ishda yoki o‘qishda?|Yolg‘iz|Juftlikda|Jamoada
Nima tez zeriktiradi?|Kutish|Uzun suhbat|Uyda o‘tirish
Baxt siz uchun?|Tinchlik|Muvaffaqiyat|Yaqinlar`.split('\n').map(l => { const [q, ...o] = l.split('|'); return { q, o }; });
