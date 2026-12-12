# TwójMentor.IT - Landing Page (repozytorium LP)

Statyczna strona marketingowa platformy TwójMentor.IT (mentorzy IT i uczniowie). Produkcja: https://twojmentor.it

Ten plik jest dokumentacją dla ludzi i agentów AI. Przeczytaj sekcję 1 przed jakąkolwiek zmianą, a sekcję 10 (dziennik zmian) uzupełnij po każdej zmianie.

## 1. Zasady obowiązkowe

1. **Dokumentacja (WHO / WHY / WHAT).** Każda zmiana w repozytorium wymaga wpisu w sekcji 10 (dziennik zmian) w tym samym commicie. Jeśli zmieniły się zasady, struktura lub proces, zaktualizuj też odpowiednie sekcje tego pliku. Zmiana bez wpisu jest niekompletna.
2. **Zero trailing slashy.** Podstrony to płaskie pliki `nazwa.html`, adres to `/nazwa`. Nie twórz stron w katalogach; w katalogu może leżeć tylko strona przekierowująca ze starego adresu. Szczegóły: sekcja 4.
3. **Linki wewnętrzne** są zawsze root-absolute i bez slasha końcowego: `/faq`, `/assets/img/logo.webp`. Wyjątek: strona główna `/`. Nie używaj ścieżek względnych (`../`).
4. **Tylko proste znaki ASCII w interpunkcji** (sekcja 6). Zakazane są m.in. długie myślniki i typograficzne cudzysłowy, które zdradzają tekst wygenerowany przez AI.
5. **Canonical** każdej strony to `https://twojmentor.it/<slug>` (bez slasha, bez `www`, nigdy adres z domeny GitHub).
6. **Tag Google (GA4) `G-GP38ZVC1XN`** musi być w `<head>` każdej strony, łącznie z `404.html` (sekcja 7).
7. **Nowa podstrona** = wykonaj checklistę z sekcji 5.
8. **Przed pushem** uruchom `node scripts/check.js`. Musi zwrócić `OK`.
9. **Push do `main` oznacza wdrożenie na produkcję** (sekcja 3). Pushuj wyłącznie na wyraźne polecenie właściciela repozytorium.
10. **Dokumenty prawne** (regulamin, polityka prywatności) zmieniaj tylko na wyraźne polecenie i według treści źródłowej dostarczonej przez właściciela. Nie poprawiaj ich z własnej inicjatywy; niespójności zgłaszaj (sekcja 9).
11. **Całe repozytorium jest publiczne.** GitHub Pages serwuje każdy plik z katalogu głównego (także ten README). Nie wpisuj sekretów, kluczy ani wewnętrznych linków (np. do dokumentów Google).
12. **Nie dodawaj** bibliotek, bundlerów, frameworków ani kroku budowania bez zgody właściciela. To celowo czysty HTML, CSS i JS.

## 2. Opis repozytorium

Serwis działa: strona przedstawia ofertę dla uczniów i mentorów i prowadzi do aplikacji (https://app.twojmentor.it), w której zakłada się konto, loguje i wyszukuje mentorów. Aplikacja nie jest częścią tego repozytorium.

Technologia: statyczny HTML, jeden plik CSS, jeden plik JS (vanilla, bez zależności). Język serwisu: polski (`lang="pl"`).

```
/
  index.html                    strona główna (/); przed ostatnią sekcją karuzela "Artykuły" z kartami jak w blog.html (sekcja 5a)
  zostan-mentorem.html          oferta dla mentorów (/zostan-mentorem)
  faq.html                      pytania i odpowiedzi (/faq)
  blog.html                     lista artykułów bloga (/blog); artykuły to pliki blog-<slug>.html (sekcja 5a)
  regulamin.html                regulamin serwisu (/regulamin)
  licencje.html                 znaki towarowe i licencje ikon (/licencje)
  polityka-prywatnosci.html     polityka prywatności (/polityka-prywatnosci)
  mapa-strony.html              mapa strony w HTML (/mapa-strony)
  404.html                      strona błędu + przekierowanie /x/ na /x
  faq/, regulamin/, polityka-prywatnosci/, zostan-mentorem/, blog/   tylko strony przekierowujące ze starych adresów (sekcja 4)
  robots.txt                    zasady dla robotów (SEO i AI)
  sitemap.xml                   mapa strony XML
  llms.txt                      opis serwisu dla modeli językowych (AI)
  CNAME                         domena własna (twojmentor.it), NIE usuwaj
  .nojekyll                     wyłącza Jekyll na GitHub Pages, NIE usuwaj
  assets/css/style.css          wspólne style
  assets/js/main.js             menu mobilne, animacje reveal, karuzela mentorów (dane z API aplikacji, karta jak w aplikacji, bez stawki), strzałki karuzeli artykułów na stronie głównej (te same co u mentorów, ukryte, gdy wszystkie karty mieszczą się na ekranie), karuzela kategorii z ikonami (kopia `techCategories` z aplikacji), wyszukiwarka w hero (kopia listy technologii z aplikacji, aktualizowana ręcznie), akordeon FAQ
  assets/img/                   grafiki (webp/png/svg), og-znajdz-mentora.jpg (podgląd linków), og-image.jpg (stara grafika OG, nieużywana)
  assets/img/blog/              zdjęcia artykułów: okładka 1600 px i miniatura karty 800 px (sekcja 5a)
  assets/img/tech/              ikony technologii skopiowane z aplikacji (pigułki w kartach mentorów)
  scripts/serve.js              lokalny podgląd emulujący routing GitHub Pages
  scripts/check.js              walidator zasad z tego pliku
  scripts/szablon-artykulu-bloga.html   wzór artykułu bloga (noindex, nie jest stroną serwisu)
  README.md, CLAUDE.md, AGENTS.md   dokumentacja i wskazówki dla agentów
```

Elementy wspólne (nagłówek z linkiem "Blog" i przyciskiem "Blog" na telefon, stopka) są skopiowane do każdej strony HTML. Zmiana w jednym z nich wymaga zmiany we wszystkich stronach (`index.html`, `zostan-mentorem.html`, `faq.html`, `blog.html`, `regulamin.html`, `polityka-prywatnosci.html`, `licencje.html`, `mapa-strony.html`, `404.html`, każdy artykuł `blog-*.html` i `scripts/szablon-artykulu-bloga.html`).

`404.html` ma pełny układ LP (nagłówek, stopka, styl hero z gradientem i przyciski z `style.css`), a dodatkowo: skrypt przekierowujący `/x/` na `/x` na samym początku `<head>`, `<meta name="robots" content="noindex">` i brak canonical. Strona jest serwowana pod dowolnym nieistniejącym adresem, dlatego używa wyłącznie linków root-absolute.

## 3. Deployment na produkcję

- Hosting: **GitHub Pages** z domeny własnej `twojmentor.it` (plik `CNAME`). Repozytorium: `git@github.com:TwojMentorIT/LP.git`, gałąź `main`.
- Brak kroku budowania i brak workflow GitHub Actions: publikowana jest zawartość katalogu głównego gałęzi `main` (tryb "Deploy from a branch"). Zweryfikuj ustawienia w GitHub: Settings > Pages, gdyby coś się zmieniło.
- **`git push origin main` = wdrożenie na produkcję** (zwykle w 1-2 minuty). Nie ma środowiska stagingowego.
- Proces zmiany:
  1. edytuj pliki,
  2. `node scripts/serve.js` i sprawdź w przeglądarce http://localhost:8080 (routing jak na GitHub Pages: `/faq` działa, `/faq/` przekierowuje na `/faq`),
  3. `node scripts/check.js` musi zwrócić `OK`,
  4. uzupełnij dziennik zmian (sekcja 10),
  5. commit (komunikat opisowy) i push do `main`,
  6. zweryfikuj produkcję: `curl -sI https://twojmentor.it/faq` powinno dać `200`, a `https://twojmentor.it/robots.txt` i `sitemap.xml` mają się otwierać.
- Wycofanie zmiany: `git revert <commit>` i push (nie używaj `push --force` na `main`).
- Wymagany Node.js (dowolna nowsza wersja) tylko do skryptów pomocniczych; sama strona nie potrzebuje niczego poza przeglądarką.

## 4. Adresy URL i trailing slashe

Adresy podstron nie mają slasha na końcu (`/faq`, nie `/faq/`).

Dlaczego pliki płaskie: gdy istnieje tylko katalog `faq/index.html`, GitHub Pages wymusza przekierowanie `301 /faq -> /faq/`. Plik `faq.html` jest serwowany pod `/faq` bez rozszerzenia i bez przekierowania, także wtedy, gdy obok leży katalog `faq/` (sprawdzone 2026-12-12 na serwisach GitHub Pages, które mają oba, np. https://networkx.org/documentation/networkx-1.4/tutorial i ten sam adres ze slashem).

Stare adresy, które są w wyszukiwarkach (`/faq/`, `/regulamin/`, `/polityka-prywatnosci/`, `/zostan-mentorem/`, `/blog/` i artykuł ze starej strony `/blog/zarobki-w-it-ktory-specjalista-zarabia-najwiecej`), mają strony przekierowujące w katalogach: kod HTTP 200, canonical na nowy adres, skrypt (zachowuje query string i hash) i `meta refresh` dla robotów bez skryptów. Nie mają tagu Google, bo od razu prowadzą do strony, która go ma. Katalog z `index.html` musi mieć obok płaski plik o tej samej nazwie, inaczej przekierowanie się zapętli (pilnuje tego `scripts/check.js`). Artykuł o zarobkach prowadzi do listy artykułów, bo nie ma dziś odpowiednika; po napisaniu nowego trzeba zmienić cel.

Pozostałe adresy `/x/` na `/x` przekierowuje `404.html` (skrypt na początku `<head>`), ale z kodem HTTP 404, więc roboty widzą błąd. Prawdziwe `301` wymagałoby reguły na serwerze pośredniczącym (np. Cloudflare Redirect Rules przed GitHub Pages), której obecnie nie ma.

Reguły:
- nowa podstrona = plik `nazwa.html` w katalogu głównym, nigdy sam `nazwa/index.html`,
- linki, canonical, sitemap i `llms.txt` używają adresów bez slasha (poza `/`),
- skrypt `scripts/check.js` zgłasza błąd, jeśli w katalogu pojawi się strona, która nie jest poprawnym przekierowaniem.

## 5. Checklista: nowa podstrona

1. Skopiuj istniejącą stronę o podobnym układzie (np. `regulamin.html` dla treści tekstowych) jako `nowa-strona.html` w katalogu głównym.
2. Ustaw `<title>` (unikalny, do ok. 60 znaków), `meta description` (do ok. 160 znaków), canonical `https://twojmentor.it/nowa-strona` i dokładnie jeden `<h1>`.
3. Zachowaj tag Google i linki root-absolute.
4. Dodaj wpis w `sitemap.xml` (z `lastmod`), w `mapa-strony.html` oraz w `llms.txt`.
5. Dodaj link w nawigacji lub stopce wszystkich stron, jeśli strona ma być odkrywalna.
6. `node scripts/check.js`, następnie dziennik zmian (sekcja 10).

## 5a. Checklista: nowy artykuł na blogu

1. Skopiuj `scripts/szablon-artykulu-bloga.html` do katalogu głównego jako `blog-<slug>.html` (adres `/blog-<slug>`, slug małymi literami bez polskich znaków, słowa oddzielone `-`). W katalogu `blog/` leżą tylko przekierowania ze starych adresów (sekcja 4).
2. Uzupełnij wszystkie miejsca w nawiasach kwadratowych: `<title>`, `meta description`, canonical `https://twojmentor.it/blog-<slug>`, tytuł (`<h1>`), autora, datę (`datetime` w formacie RRRR-MM-DD), czas czytania i treść. Usuń komentarz na górze pliku i `<meta name="robots" content="noindex">`.
3. Okładka nad tytułem: wzór daje gradient (`.article-cover`), taki jak na profilu mentora i w kanale w aplikacji bez własnego zdjęcia. Zdjęcie zamiast gradientu: zmniejsz je do 1600 px szerokości (JPG, do ok. 200 KB) i do 800 px dla karty, zapisz w `assets/img/blog/` i zamień div na blok `.article-cover.article-cover-photo` > `.cover-art` > `<img>` (+ opcjonalnie `svg.cover-path` z przerywaną linią, `viewBox` = wymiary zdjęcia); wzór: `blog-czym-jest-mentoring.html`. Kadr 16:9, na telefonie 3:2. Na karcie w `blog.html` dodaj nad `.blog-card-body` `<img class="blog-card-img" src="/assets/img/blog/<slug>-karta.jpg" alt="" width="..." height="..." loading="lazy" />`.
4. W `blog.html` dodaj kartę na górze listy (najnowsze pierwsze). Przy pierwszym artykule zastąp blok `.blog-empty` siatką `<div class="blog-grid">`. Wzór karty:

```html
<a href="/blog-<slug>" class="blog-card">
  <div class="blog-card-body">
    <p class="blog-meta"><time datetime="RRRR-MM-DD">DD.MM.RRRR</time> | [N] min czytania</p>
    <h2>[Tytuł artykułu]</h2>
    <p>[Zajawka: 1-2 zdania.]</p>
    <span class="blog-card-more">Czytaj dalej</span>
  </div>
</a>
```

4a. Tę samą kartę dodaj na początku karuzeli "Artykuły" na stronie głównej (`index.html`, sekcja `#artykuly`): owiń ją w `<div class="mc-slide">` i zmień `<h2>` na `<h3>`, bo nad kartami stoi nagłówek sekcji. Strzałki pojawią się same, gdy karty przestaną się mieścić na ekranie.
5. Dodaj artykuł do `sitemap.xml` (z `lastmod`; zaktualizuj też `lastmod` strony `/blog`), do `mapa-strony.html` (pod "Blog") i do `llms.txt`.
6. Tekst artykułu przepuść przez zasady z sekcji 6 (tylko ASCII w interpunkcji), potem `node scripts/check.js` i dziennik zmian (sekcja 10).

## 6. Pisanie treści (SEO i "zero markerów AI")

Proste znaki ASCII w interpunkcji. Zamiast:

| Zakazane | Zamiast tego |
| --- | --- |
| długi myślnik (U+2014) i półpauza (U+2013) | `-` |
| cudzysłowy typograficzne (U+201E, U+201C, U+201D, U+2018, U+2019) | `"` oraz `'` |
| znak wielokropka (U+2026) | `...` |
| strzałki (np. U+2192), punktory typograficzne, znaczniki wyboru | `->`, `-` lub zwykły tekst |
| emoji w treści | brak (użyj grafiki SVG) |

Dozwolone: polskie litery (ąćęłńóśźż), znak paragrafu `§` w dokumentach prawnych, encja `&times;` (przycisk zamknięcia okna wyszukiwarki) oraz dwa istniejące dekoracyjne glify UI: `★` (ocena mentora) i emoji prezentu przy "Pierwsza sesja darmowa". Nie dodawaj nowych. Encje typu `&mdash;`, `&hellip;`, `&ldquo;` są również zakazane.

Tekst wklejany z Google Docs, edytorów lub od modeli AI trzeba znormalizować do ASCII przed wklejeniem. `scripts/check.js` zgłasza każdy zakazany znak w plikach `html`, `css`, `js`, `txt`, `xml` i `md`.

Zasady SEO:
- jedna strona = jeden temat, jeden `<h1>`, logiczna hierarchia `h2`/`h3`,
- unikalny `<title>` i `meta description` (bez upychania słów kluczowych), naturalny język polski,
- canonical na `https://twojmentor.it/...`, dane Open Graph i Twitter na stronie głównej i na `/zostan-mentorem` (`og:image` = `/assets/img/og-znajdz-mentora.jpg`, 1200x630; po zmianie grafiki nadaj nową nazwę pliku i odśwież podgląd w Facebook Sharing Debugger),
- każdy obraz z sensownym `alt` (opis treści, nie słowa kluczowe), wymiary `width`/`height`,
- dane strukturalne JSON-LD (Organization, FAQPage) na stronie głównej; muszą być poprawnym JSON (walidator to sprawdza) i zgodne z widoczną treścią,
- linkowanie wewnętrzne przez opisowe teksty linków,
- każda nowa podstrona trafia do `sitemap.xml`, `mapa-strony.html` i `llms.txt`,
- `robots.txt` zezwala wyszukiwarkom i jawnie wymienionym crawlerom AI (m.in. GPTBot, ClaudeBot, PerplexityBot, Google-Extended); pliki wewnętrzne (README, skrypty) są z niego wyłączone. Zmiana polityki wobec AI to decyzja właściciela.

## 7. Analityka (Google Analytics 4)

Tag `gtag.js` z identyfikatorem `G-GP38ZVC1XN` jest wklejony w `<head>` każdej strony, zaraz po `<meta name="viewport">`. Fragment ma być dokładnie taki, jak podał właściciel (z komentarzem `Google tag (gtag.js)`). Nowa strona musi go zawierać (walidator to sprawdza). Uwaga prawna: sekcja 9.

## 8. Pliki dla wyszukiwarek i AI

- `robots.txt` - reguły indeksowania i wskazanie `Sitemap: https://twojmentor.it/sitemap.xml`.
- `sitemap.xml` - wszystkie indeksowalne podstrony (bez `404.html`), adresy bez slasha, `lastmod` aktualizuj przy zmianie strony.
- `mapa-strony.html` - mapa w HTML dla ludzi i robotów, linkowana ze stopki każdej strony.
- `llms.txt` - zwięzły opis serwisu i lista podstron w formacie Markdown dla modeli językowych. Nie dopisuj tam twierdzeń, których nie ma w regulaminie. Świadomie nie ma `llms-full.txt`, żeby nie duplikować treści (ryzyko rozjazdu z regulaminem).

## 9. Otwarte kwestie (do decyzji właściciela)

1. **Google Analytics a polityka prywatności.** Polityka (sekcja Cookies) mówi, że serwis nie używa opcjonalnych cookies analitycznych wymagających zgody. Tag GA4 jest z tym sprzeczny i zwykle wymaga zgody użytkownika (banner cookies / Consent Mode). Wymaga aktualizacji polityki albo wdrożenia mechanizmu zgody.
2. **Płatności (rozwiązane 2026-09-20).** Regulamin (§3) stwierdza, że serwis nie obsługuje płatności, dlatego z LP usunięto wszystkie treści o płatnościach, rozliczeniach, skarbonce, zwrotach i programie poleceń (prowizja od transakcji). Nie dodawaj takich treści na LP, dopóki regulamin tego nie zmieni. Jedyny wyjątek: FAQ mentora "Jak wygląda proces płatności?" z odpowiedzią o rozliczeniu poza platformą.
3. Przekierowania ze starych adresów działają w przeglądarce, nie jako prawdziwe `301` (sekcja 4).
4. Dekoracyjne glify `★` i emoji prezentu (sekcja 6) można w przyszłości zastąpić grafiką SVG.

## 10. Dziennik zmian (WHO / WHY / WHAT)

Zasada: **każda** zmiana w repozytorium dodaje wpis na górze tej listy, w tym samym commicie. Najnowsze wpisy na górze. Format wpisu:

- **Data** (RRRR-MM-DD)
  - **WHO:** kto wykonał zmianę (osoba lub agent + kto zlecił),
  - **WHY:** po co (cel biznesowy lub techniczny, problem, zlecenie),
  - **WHAT:** co dokładnie zmieniono (pliki, zachowanie, skutki, sposób weryfikacji).

Wpisy:

- **2026-12-12 (niebieski link "Artykuły" na stronie dla mentorów)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** na `/zostan-mentorem` cały nagłówek jest niebieski, a link "Artykuły" na komputerze został fioletowy, jak na stronie dla uczniów.
  - **WHAT:** w `zostan-mentorem.html` link `.nav-link` w nagłówku `.site-header--mentor` ma kolor `--brand-blue`. Na telefonie przycisk "Artykuły" był już niebieski. Pozostałe strony bez zmian. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na komputerze i telefonie.

- **2026-12-12 (LinkedIn i Instagram w stopce)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** odwiedzający nie mieli na stronie żadnej drogi do profili TwójMentor.IT w social mediach; miejsce na nie w stopce było ukryte, bo linki nie prowadziły donikąd.
  - **WHAT:** w stopce każdej strony i w `scripts/szablon-artykulu-bloga.html` wróciła kolumna "Social media" z ikonami LinkedIn i Instagram (style `.socials` już były w `style.css`). Linki otwierają się w nowej karcie. Z adresu LinkedIn usunięto `?viewAsMember=true`, bo to parametr podglądu dla administratora strony. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny stopki na komputerze i telefonie.

- **2026-12-12 (koniec tekstów sprzed startu, przekierowania ze starych adresów)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** agenci AI i wyszukiwarki czytali na stronie "wersja Alfa", "Start niebawem" i "Gdy wystartujemy", choć serwis działa, a adresy ze starej strony, które nadal są w wynikach wyszukiwania, zwracały robotom błąd 404.
  - **WHAT:** z `index.html` usunięto dopisek "(wersja Alfa aplikacji)" pod nagłówkiem, a ze `style.css` jego styl `.hero-version`; w opisach do udostępniania `zostan-mentorem.html` usunięto zdanie "Dołącz do testów alfa."; ze wszystkich stron usunięto okno zapisu na listę oczekujących (MailerLite i reCAPTCHA), którego żaden przycisk nie otwierał, razem z jego kodem w `main.js` i `style.css`. Treść regulaminu i polityki prywatności bez zmian. Nowe strony przekierowujące dla `/faq/`, `/regulamin/`, `/polityka-prywatnosci/`, `/zostan-mentorem/`, `/blog/` i starego artykułu o zarobkach (prowadzi do `/blog`). `scripts/serve.js` podaje teraz `x.html` przed katalogiem `x/`, jak GitHub Pages, a `scripts/check.js` sprawdza przekierowania. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny stron i przekierowań.

- **2026-12-12 (artykuł "Które zawody w IT mogą być odporne na AI?")**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** Bartek chciał artykuł o zawodach IT odpornych na AI, oparty na badaniach i, gdzie się da, na e-booku dla mentorów.
  - **WHAT:** nowa strona `blog-zawody-it-odporne-na-ai.html` (`/blog-zawody-it-odporne-na-ai`): czym jest podatność zawodu na AI (NASK i ILO), wykres prognoz zatrudnienia 2025-2035 (BLS, dane z USA, z zaznaczeniem tego w tekście; `.chart-zero`, słupki w prawo i w lewo od zera, wartości wpisane przy każdym), pięć kierunków z dobrymi perspektywami (`.paths`: od najwyższej prognozy, po lewej fioletowe pole z ikoną i liczbą, po prawej opis i podział "AI pomaga" / "Po Twojej stronie", który jest naszym wnioskiem; na telefonie pole z liczbą jest nad opisem), zadania najłatwiejsze do zautomatyzowania, sytuacja juniorów razem z badaniami, które osłabiają ten wniosek, rady i lista źródeł z linkami. Na prośbę Bartka blok "Dopasuj mentora" jest w środku sekcji "Jak budować karierę odporną na AI", zaraz po liście rad, a nie na końcu artykułu, i nie ma podsumowania. Z e-booka tylko wątek obaw juniorów przed AI i mapy nauki roadmap.sh, bo więcej o AI w nim nie ma. Lista pięciu kierunków i rady to wnioski z tych danych, nie cytat z jednego badania. Okładka to zdjęcie od Bartka (zamyślony mężczyzna przy monitorze z grafiką AI), zmniejszone z 2000x1333 bez kadrowania: `assets/img/blog/zawody-it-odporne-na-ai.jpg` (169 KB) i karta `zawody-it-odporne-na-ai-karta.jpg` (58 KB); fioletowy gradient `.cover-tint`, trzy kreski przy czole i znak zapytania w prawym górnym rogu, fioletowe jak na innych okładkach, ale o ton jaśniejsze i z mocniejszą białą poświatą (`.cover-path-dark`), żeby było je widać na ciemnym zdjęciu. Źródło zdjęcia (Magnific) dopisane w `licencje.html`, data aktualizacji 12 grudnia. Karta na górze `blog.html` i pierwsza w karuzeli w `index.html`, wpisy w `sitemap.xml`, `mapa-strony.html` i `llms.txt`. Weryfikacja: `node scripts/check.js` (OK), podgląd na komputerze i telefonie.

- **2026-12-07 (artykuł "Pierwsza sesja mentoringowa IT: jak się przygotować i o co zapytać?")**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** trzeci artykuł na blogu, wybrany przez Bartka z propozycji opartych na e-booku dla mentorów (rozdziały 3 i 4); pomaga uczniowi wykorzystać pierwszą sesję, w tym darmową.
  - **WHAT:** nowa strona `blog-pierwsza-sesja-z-mentorem.html` (`/blog-pierwsza-sesja-z-mentorem`) na układzie poprzednich artykułów: po co jest pierwsza sesja (darmowa u wielu mentorów, jak w FAQ), sześć kroków przygotowania jako pionowa oś czasu (`ol.timeline`: fioletowe kółka z numerami `.timeline-dot` połączone przerywaną pionową linią, nowe style w `style.css`), przebieg spotkania jako agenda w jednej karcie (`.agenda`, wybrana przez Bartka z trzech propozycji: agenda, duże numery, pasek sesji): jasnofioletowy nagłówek "Pierwsza sesja z mentorem" z etykietą "30-60 min, online" (czas z FAQ) i cztery wiersze, po lewej kiedy ("Na początek", "Potem", "Główna część", "Na koniec"), po prawej krok i opis; na telefonie kiedy nad krokiem, pytania od mentora, lista pytań do mentora w czterech boksach (`.question-grid` 2x2, na telefonie jeden pod drugim; `.question-card` z cieniem kart, fioletowy znak zapytania `.question-tag` przy tytule i fioletowe kropki zamiast punktorów), przykład konkretnego celu, co ustalić na koniec, co zrobić po sesji (ocena i opinia, zmiana mentora, jak w FAQ; zdanie o zmianie mentora sformułowane inaczej niż w artykule o cechach mentora, żeby treści się nie dublowały) i blok "Dopasuj mentora" na końcu. Fakty o platformie tylko z FAQ (sesje online, 30-60 minut, ocena po sesji, zmiana mentora w każdej chwili); bez danych z e-booka o 60-minutowych sesjach 1-2 razy w tygodniu i bez treści o płatnościach (sekcja 9, punkt 2). Okładka to zdjęcie od Bartka (kobieta macha do laptopa podczas rozmowy wideo), przycięte z 2000x1333 do kadru 1600x1066 (od x=40, y=60, żeby osoba stała na środku) i zapisane jako `assets/img/blog/pierwsza-sesja-z-mentorem.jpg` (130 KB) i miniatura karty `pierwsza-sesja-z-mentorem-karta.jpg` (42 KB); styl jak w artykule o cechach mentora: fioletowy gradient `.cover-tint`, trzy kreski za plecami osoby i dwie iskierki nad głową (`.cover-doodle`); to samo na karcie w `blog.html`. Licencja zdjęć z Magnific wymaga napisu "Designed by Magnific" i linku do www.magnific.com; Bartek wybrał umieszczenie go na stronie `licencje.html` (nowa sekcja "Zdjęcia na blogu" z listą trzech artykułów, data aktualizacji 7 grudnia, lastmod w `sitemap.xml`) zamiast pod każdym zdjęciem, świadomie, choć Magnific zaleca podpis obok zdjęcia. Karta na górze listy, wpisy w `sitemap.xml` (też `lastmod` `/blog`), `mapa-strony.html` i `llms.txt`. Weryfikacja: `node scripts/check.js` (OK), podgląd na desktopie i telefonie. Karta artykułu jest też pierwsza w karuzeli "Artykuły" na stronie głównej (`index.html`). Tytuł zmieniony na prośbę Bartka na "Pierwsza sesja mentoringowa IT: jak się przygotować i o co zapytać?"; adres strony bez zmian.

- **2026-12-07 (białe tło karuzeli artykułów)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** Bartek nie chce jasnofioletowego tła pod sekcją "Artykuły".
  - **WHAT:** w `assets/css/style.css` `.articles` nie ma już tła `--bg-soft`; sekcja jest biała jak "Pytania i odpowiedzi" nad nią i "Dołącz do naszej społeczności" pod nią. Weryfikacja: `node scripts/check.js` (OK), podgląd na desktopie 1280 px.

- **2026-12-07 (cień kart w karuzeli artykułów)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** po najechaniu na kartę w karuzeli "Artykuły" jej cień był ucięty prostą krawędzią z boku i od dołu.
  - **WHAT:** w `assets/css/style.css` obszar karuzeli artykułów (`.articles .mc-viewport`) sięga na boki do brzegu kontenera (ujemny margines 24 px, ten sam odstęp wewnątrz, `scroll-padding-inline`, więc karty stoją w tym samym miejscu) i ma 56 px miejsca pod kartami przy ujemnym marginesie 32 px, więc odstęp do następnej sekcji się nie zmienia. Na telefonie następna karta dochodzi teraz do brzegu ekranu. Weryfikacja: `node scripts/check.js` (OK), podgląd po najechaniu na desktopie 1280 px, telefon 375 px bez przewijania strony w bok.

- **2026-12-07 (karuzela z artykułami na stronie głównej)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** uczeń na stronie głównej ma zobaczyć artykuły z bloga i przejść do nich bez szukania linku w nagłówku.
  - **WHAT:** w `index.html` nowa sekcja "Artykuły" (`#artykuly`) między "Pytania i odpowiedzi" a "Dołącz do naszej społeczności": tytuł, link "Zobacz wszystkie artykuły" do `/blog`, strzałki "Poprzedni" / "Następny" i karuzela z kartami obu artykułów (te same karty co w `blog.html`, tytuł karty jako `<h3>`). Karty są wpisane w HTML, więc widać je bez danych z aplikacji. W `assets/css/style.css` style `.articles*` (jasnofioletowe tło, na telefonie jedna karta z wystającą następną, od 768 px dwie, od 1024 px trzy) i `.blog-card h3`. W `assets/js/main.js` obsługa strzałek wydzielona z karuzeli mentorów do `bindCarouselNav` (karuzela mentorów działa bez zmian) i użyta w karuzeli artykułów; strzałki są ukryte, dopóki wszystkie karty mieszczą się na ekranie (przy dwóch artykułach na komputerze), a na telefonie, jak u mentorów, zawsze, bo karty przesuwa się palcem. Sekcja 5a ma nowy krok 4a (karta także na stronie głównej), sekcja 2 opisuje karuzelę. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na desktopie 1280 px i telefonie 375 px, test strzałek z czterema kartami doklejonymi w przeglądarce (przesunięcie o jedną kartę, "Następny" wyłączony na końcu).

- **2026-12-07 (bez cytatu w artykule o cechach mentora)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** sprawdzenie artykułu pod kątem powielonych treści: cytat Josefa Albersa był w obu artykułach i w e-booku dla mentorów, a reszta tekstu nie pokrywa się z innymi stronami (wyszukiwanie dosłownych zdań w Google i porównanie ciągów 6 słów z naszymi stronami i e-bookiem).
  - **WHAT:** z `blog-cechy-dobrego-mentora.html` usunięto cytat Albersa (`.article-quote`) bez zastępowania go innym, na prośbę Bartka; cytat zostaje tylko w pierwszym artykule. Weryfikacja: `node scripts/check.js` (OK).

- **2026-12-07 (fioletowy gradient na okładce pierwszego artykułu)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** gradient z okładki artykułu o cechach mentora spodobał się Bartkowi; obie okładki mają wyglądać spójnie.
  - **WHAT:** okładka `blog-czym-jest-mentoring.html` i jej karta w `blog.html` dostały klasę `.cover-tint` (fioletowy gradient od lewego dolnego rogu, ten sam co w artykule o cechach mentora). Przerywana linia zostaje bez zmian. Weryfikacja: `node scripts/check.js` (OK), podgląd okładki i karty.

- **2026-12-04 (artykuł "Cechy dobrego mentora w IT: po czym go poznać?")**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** drugi artykuł na blogu, pod wyszukiwania "cechy dobrego mentora"; pomaga uczniom wybrać mentora i pokazuje mentorom, co rozwijać.
  - **WHAT:** nowa strona `blog-cechy-dobrego-mentora.html` (`/blog-cechy-dobrego-mentora`) zbudowana na układzie pierwszego artykułu: osiem cech jako numerowane kafelki (`.trait-grid`, numer w fioletowym kwadracie, nowa klasa `.trait-num`), sprawdzanie mentora przed sesją, sygnały ostrzegawcze, rola ucznia, kafelki z wynikami programu mentoringowego Sun Microsystems (źródło: Fortune, 12.03.2007), blok "Dopasuj mentora" i na samym końcu sekcja "Chcesz zostać mentorem?". Okładka to zdjęcie od Bartka (kobieta i mężczyzna przy laptopie), przycięte z 2000x1333 do kadru 1600x1066 od lewej krawędzi (żeby dwie osoby stały na środku) i zapisane jako `assets/img/blog/cechy-dobrego-mentora.jpg` (1600x1066, 144 KB) i miniatura karty `cechy-dobrego-mentora-karta.jpg` (800x533, 45 KB), bez przerywanej linii: fioletowy gradient od lewego dolnego rogu (`.cover-tint`, kolory okładek profilu mentora w aplikacji) i odręczne akcenty w SVG (`.cover-doodle`): jeden obrysowany dymek rozmowy w lewym górnym rogu i trzy krótkie kreski obok głowy mężczyzny; to samo na karcie w `blog.html`. Bartek wybrał to połączenie z trzech propozycji (kształty w rogach, gradient, odręczne akcenty). W części "Jak sprawdzić mentora przed pierwszą sesją" akapit o tym, że u wielu mentorów pierwsza sesja jest darmowa, żeby sprawdzić, czy uczeń dogaduje się z mentorem (na prośbę Bartka). Karta na górze listy, wpisy w `sitemap.xml` (też `lastmod` `/blog`), `mapa-strony.html` i `llms.txt`. Weryfikacja: `node scripts/check.js` (OK), podgląd na desktopie i telefonie.

- **2026-12-03 (lista artykułów bez widocznego nagłówka)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** przy jednym artykule nagłówek "Artykuły" i opis pod nim były zbędne; strona ma pokazywać sam artykuł, a jej układ zostanie przerobiony, gdy artykułów będzie więcej.
  - **WHAT:** w `blog.html` usunięto widoczny blok `.blog-head` (nagłówek i opis `.blog-lead`); `<h1>` "Artykuły" zostaje, ale ukryty klasą `.sr-only` (strona musi mieć jeden `<h1>`: wymaga tego `scripts/check.js`, korzystają z niego czytniki ekranu i wyszukiwarki). Lista zaczyna się od razu od karty artykułu. Style `.blog-head` i `.blog-lead` zostają w CSS na czas przebudowy strony. Weryfikacja: `node scripts/check.js` (OK), podgląd `/blog` na desktopie i telefonie.
- **2026-12-03 (zakładka "Blog" nazywa się teraz "Artykuły")**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** decyzja Bartka o nazwie sekcji.
  - **WHAT:** na wszystkich stronach i we wzorze artykułu (`scripts/szablon-artykulu-bloga.html`) link w nagłówku (desktop `.nav-link`, telefon `.nav-blog`) i w stopce ma tekst "Artykuły"; na `blog.html` nagłówek `<h1>` "Artykuły", `<title>` "Artykuły o nauce IT i mentoringu - TwójMentor.IT" i nowy `meta description`; w `<title>` artykułów i wzoru końcówka "- TwójMentor.IT" zamiast "- Blog TwójMentor.IT"; wpis w `mapa-strony.html`. Adres `/blog`, nazwy plików i klasy CSS celowo bez zmian, żeby nie psuć linków. Weryfikacja: `node scripts/check.js` (OK), podgląd nagłówka na desktopie i telefonie.
- **2026-12-03 (link "Blog" w nagłówku w kolorze primary)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** na desktopie link "Blog" w nagłówku był szary (`--slate`) i ginął obok fioletowych przycisków.
  - **WHAT:** w `assets/css/style.css` `.nav-link` ma kolor `--purple` (jak przycisk "Blog" na telefonie, `.nav-blog`), bez tła i bez zmiany wyglądu po najechaniu: sam fioletowy tekst. Dotyczy wszystkich stron. Weryfikacja: `node scripts/check.js` (OK), podgląd nagłówka na desktopie.
- **2026-12-03 (kolumna artykułu znów na środku)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** po przesunięciu artykułu do lewego marginesu kolumna 720 px zostawiała na szerokim ekranie dużą pustą przestrzeń po prawej i strona wyglądała na przesuniętą; chodziło o to, żeby tekst pokrywał się z krawędziami zdjęcia.
  - **WHAT:** w `assets/css/style.css` `.article` i `.article-cover` znów są wyśrodkowane (`margin:0 auto`), przy tej samej szerokości 720 px: zdjęcie i tekst mają wspólne krawędzie i stoją na środku strony. Mniejsza okładka i cieńsza linia na karcie z poprzedniego wpisu zostają. Weryfikacja: `node scripts/check.js` (OK), pomiar w przeglądarce: lewa krawędź okładki i tytułu w tym samym miejscu, równe odstępy po obu stronach.
- **2026-12-03 (układ strony artykułu i cieńsza linia na karcie)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** na desktopie okładka artykułu (1040 px, 16:9) zajmowała cały pierwszy ekran i tytuł był niewidoczny po wejściu; tekst stał w wyśrodkowanej kolumnie, a nie przy marginesie strony jak na `/blog`; linia na karcie bloga, dopasowana do grubości z okładki (ok. 8 px), była na małej miniaturze za gruba.
  - **WHAT:** w `assets/css/style.css` `.article` i `.article-cover` (wspólne dla wszystkich artykułów i wzoru) (zmienione w następnym wpisie: znów wyśrodkowane) a okładka ma szerokość kolumny tekstu (max 720 px zamiast 1040 px), więc na desktopie tytuł widać od razu pod nią. Linia na karcie bloga (`.cover-path-card`) jest cieńsza: kreska ok. 4 px na desktopie i ok. 3,5 px na telefonie, kropka proporcjonalnie mniejsza; na telefonie bez osobnych wartości. Weryfikacja: `node scripts/check.js` (OK), podgląd artykułu i `/blog` na desktopie 1280 px i telefonie 375 px.
- **2026-12-03 (cień pod kartą artykułu na blogu)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** białe karty z ramką na stronie głównej (karty mentorów, `.mc-card`) mają stały delikatny cień, a karta artykułu na `/blog` miała tylko ramkę i wyglądała płasko na tle strony.
  - **WHAT:** `.blog-card` w `assets/css/style.css` ma ten sam stały cień co `.mc-card` (`box-shadow:0 2px 10px 0 #e4f3f8`); po najechaniu karta nadal unosi się z większym cieniem. Na miniaturze karty jest ta sama fioletowa przerywana linia ze strzałką co na okładce artykułu: zdjęcie i SVG w `.blog-card-media` > `.cover-art.cover-art-center` (kadr 16:9 ze środka, jak wcześniej `.blog-card-img`), grubość kreski ustawiona osobno w `.cover-path-card` (patrz wpis "układ strony artykułu i cieńsza linia na karcie"); strzałka ma własne `id` (`card-arrow`). Weryfikacja: `node scripts/check.js` (OK), podgląd `/blog` na desktopie i telefonie.
- **2026-12-03 (nowy tytuł artykułu o mentoringu)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** artykuł łączy analizę rynku pracy IT dla juniorów z opisem mentoringu, a tytuł "Czym jest mentoring w IT?" mówił tylko o drugiej części; nowy tytuł zawiera obie frazy, po których ludzie szukają ("mentoring w IT", "rynek pracy").
  - **WHAT:** tytuł artykułu to teraz "Jak mentoring w IT pomaga juniorom na rynku pracy?": nagłówek `<h1>` i `<title>` w `blog-czym-jest-mentoring.html`, karta w `blog.html`, wpisy w `mapa-strony.html` i `llms.txt`; nowy `meta description` z frazami "rynek pracy w IT", "juniorów" i "mentoring w IT". Adres `/blog-czym-jest-mentoring` celowo bez zmian, żeby nie zepsuć już udostępnionych linków. Weryfikacja: `node scripts/check.js` (OK).
- **2026-12-03 (artykuł "Czym jest mentoring w IT?")**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** pierwszy artykuł na blogu, napisany na podstawie rozdziałów 1 (Wstęp) i 2 (Czym jest mentoring?) e-booka "Zacznij dziś. Buduj jutro - przewodnik dla mentorów"; skupia się na tym, czym jest mentoring, i na rynku pracy dla juniorów.
  - **WHAT:** nowa strona `blog-czym-jest-mentoring.html` (`/blog-czym-jest-mentoring`) ze wzoru artykułu, bez okładki, autor "Zespół TwójMentor.IT". Dane o rynku pracy z podanym źródłem (No Fluff Jobs, Pracuj.pl, raport No Fluff Jobs i Uniwersytetu SWPS), cytat Josefa Albersa. W `blog.html` blok "Pierwsze artykuły już wkrótce" zastąpiono siatką z kartą artykułu. Wykresy w czystym HTML i CSS (bez bibliotek): kafelki z danymi za 2025 rok (opis niżej) oraz poziome słupki ocen przydatności z raportu No Fluff Jobs i SWPS (4,67 / 4,00 / 3,44 / 3,07, liczby z e-booka), każdy z podpisem i źródłem; słupki mają `role="img"` z opisem dla czytników ekranu. Na samym końcu artykułu, zamiast ramki "Chcesz uczyć się z doświadczonym mentorem IT? Znajdź mentora" (`.article-cta`, która zostaje we wzorze), blok "Nie wiesz, od czego zacząć? Dopasuj mentora" (`.match-promo`, gradient jak okładka): krótki opis ankiety, trzy kroki i przycisk do `https://app.twojmentor.it/mentors?dopasuj=1` (adres, pod którym aplikacja od razu otwiera ankietę, `routes.search_mentors_match`). Celowo bez pytania o cenę sesji (sekcja 9, punkt 2). Sekcja o rynku pracy ("Rynek IT znów rośnie") ma ton zachęcający do wejścia do IT, na prośbę Bartka: zaczyna się od odbicia rynku w 2025 roku (No Fluff Jobs, komunikat z 15.01.2026: o 44% więcej ogłoszeń, o 45% mniej zgłoszeń na ofertę; Pracuj.pl, komunikat z 05.02.2026: o 18% więcej ofert IT, IT to 10% ogłoszeń w serwisie) i trzema kafelkami `.stat-grid` (na telefonie dwa obok siebie, a wyróżniony "-45%" pod nimi na całą szerokość; na komputerze trzy w rzędzie); o mniejszej liczbie ofert dla początkujących mówi jeden akapit, pokazany razem z mniejszą konkurencją. Celowo usunięto dane, które zniechęcały: spadek udziału ofert dla juniorów 2022-2024, 84 zgłoszenia na ogłoszenie, akapit o AI i odrzucanych CV, oraz kafelek "-4%" z Pracuj.pl. Zostaje, na prośbę Bartka, pasek z podziałem ogłoszeń justjoin.it według poziomu (senior 51,48%, mid 43,73%, junior 4,79% ze 110 996 ogłoszeń w 2025; style `.level-*`) w części "Szansa dla tych, którzy się przygotują": pokazuje uczciwie, że bez pracy i bez wsparcia mentora się nie obejdzie, a zaraz potem tekst mówi o mniejszej konkurencji. Sekcja "Czym jest mentoring" opiera się na sekcji "Czym jest mentoring?" ze strony głównej (`index.html`, `#czym-jest-mentoring`): cztery karty "Relacja", "Samodzielna praca", "Indywidualne podejście", "Proces" (`.trait-grid`, te same białe ikony z `assets/img/`, `.trait-icon img`), z treścią przeredagowaną do artykułu; lista "Co może obejmować mentoring w IT" dostała wstęp o sesjach online i punkt o omawianiu kodu z odpowiedzi FAQ "Jak wygląda sesja mentoringowa?". Dalej porównanie "Mentoring, kurs czy coaching?" jako tabela (`.compare-table`, żeby nie powtarzać kart z sekcji wyżej): cztery wiersze (jak to wygląda, dopasowanie, znajomość IT, kiedy wybrać), kolumna mentoringu wyróżniona (`.compare-hl`); na telefonie zostaje tabelą przewijaną w poziomie (`.compare` z `overflow-x:auto`, tabela min. 600 px), z przyklejoną pierwszą kolumną z nazwami wierszy. Na telefonie kolumna mentoringu stoi zaraz po nazwach wierszy, przed kursem i coachingiem: każdy wiersz jest tam siatką (`display:grid`), a `.compare-hl` ma `order:-1`; na komputerze kolejność jak w HTML. Style kart `.trait-grid-3` i `.trait-card-accent` usunięto. Celowo bez cech dobrego mentora i bez porady "bądź na bieżąco z rynkiem pracy": będą osobnym artykułem. Okładka artykułu to zdjęcie od Bartka (dwie kobiety przy biurku), zmniejszone z 6000x4000 (10 MB) do `assets/img/blog/czym-jest-mentoring.jpg` (1600x1067, 136 KB) i miniatury karty `czym-jest-mentoring-karta.jpg` (800x533, 49 KB); `.article-cover-photo` przycina je do 16:9, na telefonie 3:2 (zdjęcie i warstwa SVG siedzą razem w `.cover-art`, przesunięte jak `object-position` 35%, więc linia zawsze trafia w to samo miejsce zdjęcia). Na zdjęciu motyw TwójMentor.IT: fioletowa (#7337ff) przerywana linia według szkicu Bartka: zaczyna się kropką przy biurku, okrąża głowę jednej postaci, chowa się za nią (przerwa w linii), wychodzi po jej prawej stronie i kończy strzałką przy drugiej postaci, w SVG w kodzie strony (`.cover-path`), z białą poświatą; linia stoi w miejscu (bez animacji), kreska 16 z przerwami 40 w skali zdjęcia 2000 px. Karta w `blog.html` ma miniaturę (`.blog-card-img`). Wzór artykułu zostaje z okładką z gradientem między nagłówkiem strony a tytułem (`.article-cover`, wspólna dla wszystkich artykułów i wzoru): taka sama jak okładka profilu mentora i kanału w aplikacji bez zdjęcia (domyślny wariant "ocean": `bg-gradient-to-br from-primary to-primary-darker`, czyli `linear-gradient(to bottom right,#7337ff,#281359)`), wysokość jak na profilu: 176 px, 144 px poniżej 980 px i 112 px na telefonie, zaokrąglone rogi. Obrazek okładki ze wzoru usunięto (`.article-cover`), na razie artykuły są bez grafik. Tytuł artykułu (`.article-title`, wspólny dla wszystkich artykułów) większy: od 38 px na telefonie do 60 px na desktopie, z równomiernym łamaniem wierszy (`text-wrap:balance`). Nowe style w `assets/css/style.css`: cytat `.article-quote`, `.article-figure`, `.stat-*`, `.chart*`. Wpisy w `sitemap.xml`, `mapa-strony.html` (pod "Blog") i `llms.txt`. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na desktopie i telefonie 375 px.

- **2026-12-03 (strona /blog i wzór artykułu)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** LP ma mieć blog z artykułami. Na start strona listy i gotowy wzór artykułu, bez treści; artykuły dojdą później.
  - **WHAT:** nowa strona `blog.html` (`/blog`): nagłówek, wstęp i blok "Pierwsze artykuły już wkrótce" z przyciskiem "Znajdź mentora" (`https://app.twojmentor.it/mentors/search`), bez modala MailerLite. Wzór artykułu w `scripts/szablon-artykulu-bloga.html` (`noindex`, katalog `/scripts/` jest wyłączony w `robots.txt`): tytuł, autor, data, czas czytania, opcjonalna okładka, treść i na końcu ramka "Znajdź mentora". Artykuły to pliki `blog-<slug>.html`; kroki i wzór karty w nowej sekcji 5a. Link "Blog" dodano w nagłówku (przed "Chcę zostać mentorem"; do 680 px jako przycisk `.nav-blog` obok "Profil", a szuflada go nie powtarza) i w stopce (kolumna "Pomoc") wszystkich 8 stron. Style w `assets/css/style.css` (`.nav-link`, `.blog-*`, `.article*`). Wpisy w `sitemap.xml` (także `lastmod` mapy strony), `mapa-strony.html` i `llms.txt`. Poprawiono nieaktualne zdania o fazie przedpremierowej i liście oczekujących w sekcji 2 tego pliku i w `llms.txt`. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na desktopie 1280 px i telefonie 375 px.

- **2026-12-02 ("Najbliższy termin" na karcie mentora)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** karta mentora w aplikacji pokazuje pod listą cech najbliższy wolny termin; na LP go brakowało.
  - **WHAT:** w `assets/js/main.js` karta dostaje wiersz "Najbliższy termin" z ikoną kalendarza (ścieżki skopiowane z `src/components/ui/icons/calendar.tsx` aplikacji) i dniem pogrubionym w formacie aplikacji, np. "Piątek, 04.12". Dzień przychodzi z API jako `nextAvailableDay` (`YYYY-MM-DD`, bez godziny; dodaje go PR it-mentor #538). Bez wolnego terminu albo do wdrożenia tamtej zmiany wiersza nie ma. Lista cech i termin siedzą razem w `.mc-foot` na dole karty. Style w `assets/css/style.css` (`.mc-foot`, `.mc-next*`). Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny z danymi testowymi (z terminem i bez) na desktopie 1280 px i telefonie 375 px, bez poziomego przewijania.

- **2026-12-02 (bez linków "Wszyscy mentorzy" i "Dopasuj mentora" w hero)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** decyzja właściciela: hero landingu nie pokazuje już tych dwóch linków do aplikacji.
  - **WHAT:** w `index.html` usunięto blok `.hero-links` (oba linki z ikonami i komentarz nad nimi); pod podtytułem jest od razu wyszukiwarka, jak przed wpisem o tych linkach niżej. W `assets/css/style.css` usunięto nieużywane już style `.hero-links` i `.hero-link` z ich komentarzem, a `.hero-links` zniknął ze wspólnej listy zmiennych kolorów wyszukiwarki. Kafelki kategorii i wyszukiwarka dalej prowadzą do aplikacji. Weryfikacja: `node scripts/check.js` (OK).

- **2026-12-02 (plakietka "Top mentor" w jednej linii)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** na wąskiej karcie mentora plakietka "Top mentor" i specjalizacja łamały się na dwie linie.
  - **WHAT:** w `assets/css/style.css` kolumna z imieniem (`.mc-info`) nie rezerwuje już 56 px po prawej: w aplikacji to miejsce na przycisk "Polub", którego landing nie ma. Plakietka (`.mc-badge`) ma `white-space:nowrap`, więc nigdy nie łamie się w środku. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na telefonie 375 px: plakietka i specjalizacja w jednej linii, bez poziomego przewijania.

- **2026-12-02 (karta mentora bez paska "Poziom / Uczniowie")**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** decyzja właściciela: na landingu karta mentora nie pokazuje szarego paska z poziomem i liczbą uczniów, który w aplikacji stoi pod opisem.
  - **WHAT:** w `assets/js/main.js` usunięto `statsStrip` i jego wywołanie w `renderMentorCard`; pola `experienceLabel` i `studentsCount` z API są teraz ignorowane. W `assets/css/style.css` usunięto style `.mc-stats`, `.mc-stat*` i nieużywaną już zmienną `--mc-neutral-10`. Pod opisem jest od razu lista cech. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na desktopie i telefonie.

- **2026-12-02 (linki "Wszyscy mentorzy" i "Dopasuj mentora" w hero)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** w aplikacji nad wyszukiwarką są dwa linki: "Wszyscy mentorzy" i "Dopasuj mentora" (krótka ankieta, która dobiera mentorów). Na LP ich brakowało.
  - **WHAT:** w `index.html` między podtytułem hero a wyszukiwarką dodano `.hero-links`: "Wszyscy mentorzy" ze strzałką (`https://app.twojmentor.it/mentors/search`) i "Dopasuj mentora" z ikoną osoby z lupą (`https://app.twojmentor.it/mentors?dopasuj=1`, adres, pod którym aplikacja od razu otwiera ankietę; dodaje go PR it-mentor #535, a do jego wdrożenia link otwiera po prostu katalog mentorów). Wygląd jak w aplikacji: fioletowy tekst, 16 px i ikony 24 px, poniżej 768 px 14 px i ikony 16 px; ścieżki ikon skopiowane z aplikacji (`ArrowRight` z lucide, `src/components/ui/icons/userSearch.tsx`). Style w `assets/css/style.css` (`.hero-links`, `.hero-link`). Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na desktopie 1280 px i telefonie 375 px.

- **2026-12-02 (brakujące ikony technologii)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** 63 technologie, które w aplikacji mają ikonę (m.in. CSS, PostgreSQL, Jenkins, Jest, Blender), na LP wyświetlały się bez niej: w pigułkach kart mentorów i w wyszukiwarce w hero.
  - **WHAT:** w `assets/img/tech/` dodano 63 pliki SVG (razem ok. 96 KB, same wektory, bez osadzonych bitmap) wyrenderowane wprost z komponentów ikon aplikacji (`src/components/ui/icons/`), bez zmiany kształtu. 14 z nich w aplikacji przyjmuje kolor tekstu (`currentColor`); w pliku `<img>` nie ma koloru tekstu, więc dostały stały kolor `#101317` (kolor nagłówków aplikacji). W `SEARCH_CATALOG` (`assets/js/main.js`) te technologie mają teraz flagę ikony: wszystkie 121 technologii z ikoną w aplikacji ma ją też na LP. `licencje.html`: strona mówi, że ikony są także na twojmentor.it jako pliki SVG, plik Jenkinsa (CC BY-SA 3.0) jest udostępniany na tej samej licencji także w kodzie strony, logo Apache Kafka ma tu stały ciemny kolor; data aktualizacji i `lastmod` w `sitemap.xml` na 2026-12-02. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny pigułek i wyszukiwarki, brak odpowiedzi 404 dla ikon.

- **2026-12-02 (karuzela kategorii i karta mentora jak w aplikacji)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** w aplikacji pasek pod wyszukiwarką pokazuje teraz 16 kategorii z ikonami zamiast pojedynczych technologii, a karta mentora ma pasek "Poziom / Uczniowie" i listę cech ("Pierwsza sesja darmowa", "Program lojalnościowy", "Prowadzi sesje grupowe", "Prowadzi kanał", "Zadaje prace domowe", "Stały kontakt"). LP pokazywał starą wersję obu.
  - **WHAT:** w `assets/js/main.js` pasek pod hero renderuje 16 kafelków kategorii w kolejności `techCategories` aplikacji, z ich konturowymi ikonami (ścieżki SVG skopiowane z `src/components/ui/icons/categories.tsx`), każdy prowadzi do `https://app.twojmentor.it/mentors/search?category=<klucz>`; pasek jest wyśrodkowany, gdy się mieści, a strzałka i wygaszenie na danym brzegu pojawiają się tylko, gdy da się przewinąć w tę stronę. Karta mentora: imię z inicjałem nazwiska, jedna specjalizacja, ocena z jednym miejscem po przecinku, plakietka "Top mentor" z ikoną, ramka i etykieta "Promowany", opis zawsze na 3 linie, pasek "Poziom / Uczniowie" (celowo bez "Stawka", sekcja 9, punkt 2), lista cech w osobnych wierszach z ikonami i podpowiedzią po najechaniu. Nowe pola przychodzą z API aplikacji (PR it-mentor #533); dopóki tamta zmiana nie jest wdrożona, karta pokazuje to, co API wysyła dziś, bez paska i bez nowych wierszy. `SEARCH_CATALOG` (wyszukiwarka) zaktualizowany do obecnej listy aplikacji: 197 technologii w 16 grupach. Pigułka technologii prosi o ikonę tylko wtedy, gdy plik jest w `assets/img/tech/` (wcześniej np. `nextjs.svg` dawał 404). Style w `assets/css/style.css` (`.tech-strip*`, `.mc-stats`, `.mc-features`, `.mc-promoted`); usunięto nieużywane `.mc-footer`, `.mc-free`, `.mc-gift`, `.tech-strip-initial`. W `sitemap.xml` zaktualizowano `lastmod` strony głównej. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny z danymi testowymi (nowy i dzisiejszy format API) na desktopie 1280 px i telefonie 375 px, bez poziomego przewijania; ścieżki wszystkich ikon porównane znak po znaku z aplikacją.

- **2026-11-13 (podstrona /licencje: znaki towarowe i licencje ikon)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** część ikon technologii w aplikacji (z projektu Simple Icons: Jenkins na CC BY-SA 3.0, cztery projekty Apache na Apache License 2.0, GNU Bash na MIT) wymaga podania autora i licencji, a ani aplikacja, ani LP tego nie pokazywały. Strona mówi też, że loga technologii są znakami towarowymi ich właścicieli. Regulaminu i polityki prywatności nie zmieniano.
  - **WHAT:** nowa strona `licencje.html` (`/licencje`, układ `regulamin.html`): znaki towarowe, lista ikon z autorem, licencją i źródłem, pełny tekst licencji MIT logo Bash (zgodny z plikiem LICENSE repozytorium official-bash-logo) i adres kontaktowy. Link "Licencje i znaki towarowe" dodano w stopce wszystkich 8 stron (kolumna "Regulaminy"), wpis w `mapa-strony.html`, `sitemap.xml` (także `lastmod` mapy strony) i `llms.txt`. Weryfikacja: `node scripts/check.js`, podgląd lokalny.

- **2026-11-11 (grafika podglądu linków i Open Graph na LP mentora)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** link `/zostan-mentorem` w postach na Facebooku nie miał podglądu (brak tagów Open Graph), a strona główna miała mieć nową grafikę podglądu.
  - **WHAT:** dodano `assets/img/og-znajdz-mentora.jpg` (1200x630, grafika od Bartka "Znajdź swojego Mentora w IT"). W `index.html` `og:image` i `twitter:image` wskazują na nową grafikę, dodano `og:image:alt`. W `zostan-mentorem.html` dodano pełny zestaw tagów Open Graph i Twitter (tytuł i opis dla mentorów, ta sama grafika). Stary `og-image.jpg` zostaje w repozytorium, ale nie jest używany. W `sitemap.xml` zaktualizowano `lastmod` obu stron. Po wdrożeniu trzeba odświeżyć podgląd w Facebook Sharing Debugger ("Scrape Again"). Weryfikacja: `node scripts/check.js`, `curl` produkcji.

- **2026-11-08 (nagłówek na telefonie: "Profil" zamiast hamburgera)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** w aplikacji pasek gościa na telefonie nie ma już hamburgera (PR it-mentor #348 i #349), a nagłówek LP ma wyglądać tak samo.
  - **WHAT:** we wszystkich 7 stronach (`index.html`, `zostan-mentorem.html`, `faq.html`, `regulamin.html`, `polityka-prywatnosci.html`, `licencje.html`, `mapa-strony.html`, `404.html`) przycisk z trzema kreskami zastąpiono przyciskiem "Profil" (`.btn.btn-primary.nav-toggle`, na LP mentora niebieski jak pozostałe przyciski). Do 680 px szerokości pasek pokazuje tylko logo (32 px zamiast 44) i "Profil"; kliknięcie otwiera szufladę z oboma przyciskami na całą szerokość, już bez cienia, a "Profil" zamienia się w okrągły X ("Zamknij menu") tej samej wysokości, który ją zamyka. Od 681 px nagłówek bez zmian. W regulaminie i polityce prywatności zmienił się tylko nagłówek, treść dokumentów bez zmian. Bez JavaScriptu na telefonie przyciski z nagłówka są niedostępne (szuflady nie da się otworzyć). Pliki: strony HTML, `assets/css/style.css` (`.nav-toggle*`, reguły do 680 px), `assets/js/main.js` (etykieta "Zamknij menu"). Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na telefonie (375 px) i desktopie (1280 px), LP ucznia i mentora.

- **2026-10-30 (karuzela technologii z wyszukiwarki na LP ucznia)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** pasek ogólnych kategorii na LP nigdzie nie prowadził i różnił się od aplikacji. Odwiedzający ma widzieć tę samą karuzelę technologii co w wyszukiwarce i jednym kliknięciem trafiać do mentorów danej technologii.
  - **WHAT:** w `index.html` animowany pasek pigułek zastąpiono karuzelą kafelków, którą `assets/js/main.js` renderuje z `SEARCH_CATALOG` (ta sama lista i kolejność co w aplikacji). Każdy kafelek to link do `https://app.twojmentor.it/mentors/search?skills=<nazwa>`, technologia bez ikony pokazuje inicjał. Strzałki przewijają o 300 px od 768 px szerokości, poniżej pasek się przesuwa palcem. Bez JavaScriptu pasek jest ukryty. Style w `assets/css/style.css` (`.tech-strip*`) odwzorowują komponent `TechStack`; usunięto animację `marquee`, a `.tech-chip` zostaje dla `404.html`. Weryfikacja: `node scripts/check.js`, podgląd lokalny na desktopie i telefonie.
- **2026-10-30 (wyszukiwarka w hero LP ucznia)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** odwiedzający ma od razu szukać mentora według technologii, jak w aplikacji, zamiast trafiać na logowanie. Wyniki wyszukiwania w aplikacji są publiczne.
  - **WHAT:** w `index.html` przycisk "Zaloguj się" w hero zastąpiono polem "Wybierz czego chcesz się nauczyć", które otwiera okno `<dialog>` wyboru technologii, kategorii lub słowa kluczowego. "Wyszukaj" przenosi na `https://app.twojmentor.it/mentors/search` z parametrami `skills`, `category`, `keyword`, tymi samymi co w aplikacji. Bez JavaScriptu pole jest zwykłym linkiem do tej strony. `assets/js/main.js` zawiera kopię listy technologii z `src/utils/constants/technologies.ts` aplikacji: zmiana listy w aplikacji wymaga ręcznej aktualizacji `SEARCH_CATALOG`. Style w `assets/css/style.css` (`.hero-search`, `.search-*`) odwzorowują komponent `SearchAutoComplete`. W `sitemap.xml` zaktualizowano `lastmod` strony głównej. Przycisk "Zaloguj się" w nagłówku bez zmian. Weryfikacja: `node scripts/check.js`, podgląd lokalny na desktopie i telefonie.
- **2026-10-28 (dopisek "wersja Alfa aplikacji" w hero LP ucznia)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** odwiedzający ma od razu wiedzieć, że aplikacja jest we wczesnej wersji Alfa.
  - **WHAT:** w `index.html` pod nagłówkiem hero dodano akapit `.hero-version` z tekstem "(wersja Alfa aplikacji)"; w `assets/css/style.css` nowa reguła `.hero-version` (16 px, pogrubienie 600, kolor `--purple`, 8 px odstępu od nagłówka). Opis pod nim i przycisk bez zmian. Weryfikacja: `node scripts/check.js`, podgląd lokalny na desktopie i telefonie.
- **2026-10-12 (grafika hero LP ucznia nieucięta na telefonie)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** na ekranach do 980 px grafika hero w `index.html` była przycinana od dołu (`object-fit: cover` w pudełku o wysokości 260 px), więc zdjęcia mentorów i ikony technologii były ucięte.
  - **WHAT:** w `index.html` reguła mobilna `.hero-photo` używa `object-fit: contain` i `object-position: center bottom`, tak samo jak LP mentora. Wysokość pudełka 260 px bez zmian, więc tekst hero nadal zaczyna się w tym samym miejscu na obu stronach. Weryfikacja: `node scripts/check.js`, podgląd lokalny w szerokości telefonu.
- **2026-10-12 (karuzela "Nasi mentorzy" bez dolnego paddingu)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** pod karuzelą "Nasi mentorzy" zostawał pełny dolny padding sekcji, przez co odstęp do kolejnej sekcji był za duży.
  - **WHAT:** w `assets/css/style.css` reguła `.mentors` dostała `padding-bottom:0`, nadpisując dolny padding z `.section`. Górny padding sekcji i wewnętrzny odstęp `.mc-viewport` (24 px, miejsce na cień kart) bez zmian. Weryfikacja: `node scripts/check.js`.
- **2026-10-12 (karuzela "Nasi mentorzy" na LP ucznia)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** na LP ucznia, nad sekcją "Łączymy mentorów i uczniów", ma być karuzela z prawdziwymi profilami mentorów, taka sama jak "Proponowani" w wyszukiwarce aplikacji. Dotychczasowa sekcja "Nasi mentorzy" była ukryta (`display:none`) i zawierała wymyślone karty (oceny, ceny, terminy), których nie wolno pokazywać.
  - **WHAT:** w `index.html` sekcja `#mentorzy` przeniesiona nad `#o-nas`, ukryta atrybutem `hidden` i bez kart w HTML; karty buduje `assets/js/main.js` z publicznego API aplikacji `https://app.twojmentor.it/api/public/promoted-mentors` (mentorzy z aktywną promocją, maks. 9). Sekcja pojawia się dopiero, gdy przyjdzie co najmniej jeden profil; błąd API zostawia ją ukrytą. Karuzela i karta są kopią 1:1 komponentów aplikacji (`mentor-carousel.tsx`, `mentor-card.tsx`): 2 karty na desktopie i 1 na telefonie z widocznym brzegiem kolejnej, przewijanie gestem (scroll-snap), na ekranach od 768 px także przyciskami "Poprzedni/Następny" (na telefonie przyciski są ukryte, na polecenie właściciela), font Poppins (dodany do linku Google Fonts), pigułki technologii z ikonami dopasowywane do szerokości z "+N". Ikony to eksport ikon aplikacji do `assets/img/tech/` (osadzone bitmapy przeskalowane do 64 px, razem ok. 300 KB). Celowo bez ceny sesji (sekcja 9, punkt 2) i bez serca "ulubione" (w aplikacji widzi je tylko zalogowany). Linki i obrazki z API przechodzą walidację (tylko https, linki tylko do `app.twojmentor.it`), treść wstawiana jako tekst. Z `style.css` usunięto style starych kart. Wymaga wdrożenia zmiany w aplikacji (nagłówek CORS dla `twojmentor.it` i pola `specializationLabel`, `skillTags`); do tego czasu sekcja pozostaje ukryta. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny z danymi testowymi na desktopie i telefonie (bez poziomego przewijania).
- **2026-10-11 (pliki `src/baner.jpeg` i `src/logo.png`)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Tomasza.
  - **WHY:** potrzebne publiczne adresy baneru i logo pod domeną serwisu (`https://twojmentor.it/src/baner.jpeg`, `https://twojmentor.it/src/logo.png`).
  - **WHAT:** dodano katalog `src/` z plikami `baner.jpeg` i `logo.png`. Żadna strona ich nie używa, treść stron bez zmian. Weryfikacja: `node scripts/check.js`.
- **2026-10-11 (przycisk "Zaloguj się" w nagłówku pozostałych stron)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** ujednolicenie wspólnego nagłówka po zmianie na LP ucznia i mentora; wszystkie strony mają prowadzić do logowania w aplikacji.
  - **WHAT:** w `faq.html`, `regulamin.html`, `polityka-prywatnosci.html`, `mapa-strony.html` i `404.html` przycisk "Zapisz się" w nagłówku (otwierający modal zapisu) zamieniono na link "Zaloguj się" do `https://app.twojmentor.it/login`. Treść regulaminu i polityki prywatności bez zmian. Modal MailerLite pozostaje w kodzie stron, ale żaden przycisk go już nie otwiera. Weryfikacja: `node scripts/check.js` (OK).
- **2026-10-11 (przyciski "Zaloguj się" na LP ucznia i mentora)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** aplikacja działa produkcyjnie, więc główne przyciski na stronach ucznia i mentora mają prowadzić do logowania w aplikacji zamiast do zapisu na listę oczekujących.
  - **WHAT:** w `index.html` i `zostan-mentorem.html` (nagłówek, hero, sekcja CTA na dole) przyciski "Zapisz się" / "Zarejestruj się jako mentor" otwierające modal zapisu zamieniono na linki "Zaloguj się" do `https://app.twojmentor.it/login`, z zachowaniem dotychczasowych klas stylu. Pozostałe strony (`faq`, `regulamin`, `polityka-prywatnosci`, `mapa-strony`, `404`) nadal mają w nagłówku "Zapisz się" z modalem MailerLite. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny.
- **2026-10-06 (zmiana składu Usługodawcy / Współadministratorów)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** polecenie właściciela usunięcia jednej z osób ze składu Usługodawcy i Współadministratorów.
  - **WHAT:** usunięto tę osobę z listy Współadministratorów w `polityka-prywatnosci.html` (§1, wersja 1.1.1) i z listy Usługodawców w `regulamin.html` (§1, data aktualizacji i wejścia w życie 6 października 2026 r.); w starszym wpisie dziennika nazwa źródła polityki to teraz "v2"; w `sitemap.xml` zaktualizowano `lastmod` regulaminu. Weryfikacja: `node scripts/check.js`.
- **2026-10-06 (polityka prywatności: weryfikacja Google OAuth)**
  - **WHO:** Claude Code (Claude Opus 5.5) na polecenie Bartka.
  - **WHY:** Google wstrzymał weryfikację aplikacji (integracja Kalendarza Google) i zażądał oświadczenia Limited Use oraz deklaracji dotyczącej AI/ML. Polityka nie zawierała ani jednego, ani drugiego, opisywała nieistniejące logowanie przez Google i Facebook oraz niezgodny z kodem aplikacji zakres danych z Google.
  - **WHAT:** `polityka-prywatnosci.html` w wersji 1.1.0: usunięto logowanie OAuth Google/Facebook (aplikacja ma tylko logowanie e-mailem i hasłem); opis danych z Google zgodny z kodem aplikacji (scope'y `calendar.events`, `openid`, `email`, adres e-mail konta Google, tokeny, identyfikatory wydarzeń, linki Meet); nowy §5 o danych z Google (cel, brak odczytu innych wydarzeń, brak sprzedaży i reklam, brak odczytu przez ludzi, usuwanie i unieważnianie dostępu, oświadczenie Limited Use po polsku i angielsku); nowy §6 o braku AI; podstawy prawne z numerami artykułów RODO (obowiązek prawny lit. c, roszczenia lit. f); informacja o wymogu podania danych i o automatycznym rankingu (art. 22); mechanizmy transferu poza EOG; okres przechowywania na potrzeby roszczeń do upływu przedawnienia zamiast 14 dni; dotychczasowe §5-§10 to teraz §7-§12. W `sitemap.xml` zaktualizowano `lastmod`. Lista dostawców (§4) poza usunięciem Facebooka bez zmian, na polecenie właściciela. Weryfikacja: `node scripts/check.js`.

- **2026-09-20 (usunięcie treści o płatnościach)**
  - **WHO:** Claude Code (Claude Sonnet 5) na polecenie Bartka.
  - **WHY:** regulamin stwierdza, że serwis nie obsługuje płatności, a LP nadal opisywała płatności, skarbonkę i prowizję od transakcji (sprzeczność prawna i wprowadzanie w błąd).
  - **WHAT:** w `zostan-mentorem.html` usunięto ukryte dotąd sekcje "Bezpieczny system płatności" i program poleceń (z ich CSS) oraz FAQ "Kiedy zostaje pobrana opłata za sesję?"; w `index.html` i `faq.html` usunięto FAQ "Czy TwójMentor pośredniczy w rozliczeniach..." (także z JSON-LD), zdanie o rozliczaniu w punktach, zapis o zwrocie środków przy odwołaniu sesji i słowo "płatność" w opisie korzyści; z `style.css` usunięto klasę `.hidden-lp-section`; usunięto nieużywany obraz `assets/img/referral-visual.png`. Zostawiono FAQ mentora "Jak wygląda proces płatności?" z odpowiedzią o rozliczeniu poza platformą, dokumenty prawne bez zmian. Weryfikacja: `node scripts/check.js` (OK), JSON-LD poprawny, podgląd lokalny.
- **2026-09-20 (FAQ mentora)**
  - **WHO:** Claude Code (Claude Sonnet 5) na polecenie Bartka.
  - **WHY:** treść o płatnościach była sprzeczna z regulaminem (serwis nie obsługuje płatności).
  - **WHAT:** w `zostan-mentorem.html` (FAQ) odpowiedź na "Jak wygląda proces płatności?" zmieniona na "Mentor rozlicza się z Uczniem poza platformą po odbytej sesji." Nagłówek pytania bez zmian.
- **2026-09-20 (strona 404)**
  - **WHO:** Claude Code (Claude Sonnet 5) na polecenie Bartka.
  - **WHY:** dotychczasowa `404.html` była minimalna i nie wyglądała jak reszta serwisu.
  - **WHAT:** `404.html` przebudowana na pełny układ LP (nagłówek, stopka, modal zapisu, sekcja z dużym "404" w gradiencie marki, przyciski "Wróć na stronę główną" i "Zobacz mapę strony", linki do głównych podstron). Zachowano przekierowanie `/x/` na `/x`, `noindex` i tag GA. Weryfikacja: `node scripts/check.js` (OK), podgląd lokalny na desktopie i mobile (bez poziomego przewijania).
- **2026-09-20**
  - **WHO:** Claude Code (Claude Sonnet 5) na polecenie Bartka.
  - **WHY:** wdrożenie analityki, uporządkowanie adresów URL (bez trailing slashy), poprawa SEO/AI, usunięcie markerów AI z treści oraz udokumentowanie repozytorium dla kolejnych agentów.
  - **WHAT:** dodano tag GA4 `G-GP38ZVC1XN` na wszystkich stronach; podstrony zamieniono z `nazwa/index.html` na `nazwa.html` (adresy `/faq`, `/regulamin`, `/polityka-prywatnosci`, `/zostan-mentorem`); linki wewnętrzne zamieniono na root-absolute; dodano `404.html` przekierowujący `/x/` na `/x`; canonical, `og:*` i JSON-LD przeniesiono z domeny GitHub na `https://twojmentor.it`; przepisano `robots.txt` i `sitemap.xml`; dodano `llms.txt`, `mapa-strony.html` (link w stopce) oraz `scripts/serve.js` i `scripts/check.js`; z treści usunięto długie myślniki, półpauzy, cudzysłowy typograficzne i znak wielokropka (regulamin i polityka tylko typograficznie, bez zmiany sensu); dodano `README.md`, `CLAUDE.md`, `AGENTS.md`. Weryfikacja: `node scripts/check.js` (OK) i podgląd lokalny (`/faq` 200, `/faq/` przekierowuje na `/faq`, brak błędów zasobów).
- **2026-09-17**
  - **WHO:** Claude Code (Claude Sonnet 5) na polecenie Bartka.
  - **WHY:** aktualizacja dokumentów prawnych zgodnie z nowymi wersjami od zespołu (usunięcie Promocji Profilu i płatności Stripe, nowa struktura polityki), zmiana adresu repozytorium na `TwojMentorIT/LP`.
  - **WHAT:** `regulamin` zastąpiony wersją z 17.09.2026 (§1-§15); `polityka-prywatnosci` zastąpiona wersją "v2" (§1-§10, m.in. Cloudflare jako podmiot przetwarzający, krótsze okresy przechowywania); usunięto nieaktualne odwołania do Promocji; ustawiono `origin` na `git@github.com:TwojMentorIT/LP.git`.
- **2026-09-11**
  - **WHO:** Claude Code (Claude Sonnet 5) na polecenie Bartka.
  - **WHY:** usunięcie z polityki prywatności dostawców, z których serwis nie korzysta.
  - **WHAT:** z tabeli odbiorców danych usunięto wiersze Stripe i hostingu PostgreSQL.
