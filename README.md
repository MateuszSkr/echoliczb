# Echo Liczb

Interaktywna aplikacja webowa do przeglądania i porównywania danych statystycznych dla Polski, województw oraz powiatów na mapach i wykresach. 👉 **[Zobacz wersję Live (echoliczb.pl)](https://echoliczb.pl)**

## Dlaczego to zbudowałem

Dane dostępne w Banku Danych Lokalnych (GUS BDL) są bardzo surowe i stworzone głównie z myślą o analitykach, przez co zwykłemu odbiorcy trudno szybko wyłapać z nich trendy czy porównać sąsiednie powiaty. Chciałem wziąć te publiczne statystyki i „opakować” je w przystępną, nowoczesną formę dostępną dla każdego. Bezpośrednią inspiracją do stworzenia takiego interfejsu były dla mnie corocznie aktualizowane, interaktywne mapy [IMF DataMapper](https://www.imf.org/external/datamapper/NGDP_RPCH@WEO/OEMDC/ADVEC/WEOWORLD).

## Architektura i stack technologiczny

Projekt działa w architekturze serverless/static-first, bez klasycznego serwera bazodanowego:

- **Frontend:** React 19, Vite 6, Tailwind CSS v4, React Router v7
- **Wizualizacja danych:** Recharts (wykresy liniowe i słupkowe) + autorski komponent interaktywnej mapy SVG
- **Kompresja danych:** `pako` (dekompresja paczek `.json.gz` bezpośrednio w przeglądarce)
- **Backend / Edge & Storage:** Cloudflare Pages Functions (`functions/api/[[r2]].js`) jako warstwa proxy z cache'owaniem (`max-age=604800`) przed **Cloudflare R2** (statyczne mapy SVG oraz skompresowane zbiory danych JSON)
- **Zarządzanie stanem:** Lekki store w czystym JS oparty o wzorzec Observer (`src/store/regions.js`) do synchronizacji wybranych regionów między mapą a wykresami

```text
[Przeglądarka (React + Recharts + pako)]
        │
        ▼  GET /api/r2/... (.json.gz / .svg)
[Cloudflare Pages Function (cache + proxy)]
        │
        ▼
[Cloudflare R2 Bucket (dane statystyczne + mapy SVG)]
```

## Najciekawsze wyzwania techniczne

1. **Uproszczenie architektury: rezygnacja z FastAPI i podziału danych na lata**  
   Paradoksalnie najtrudniejszym zadaniem było maksymalne uproszczenie całości. Początkowy plan zakładał postawienie osobnego backendu w **Pythonie (FastAPI)** oraz dzielenie danych na pojedyncze lata — tak, aby przesunięcie suwaka czasu pobierało nowy plik dla wybranego roku (z obawy przed zbyt dużymi plikami i długim czasem ładowania). Po analizie okazało się jednak, że po kompresji **gzip** cały wieloletni zestaw dla danego wskaźnika jest na tyle lekki, że lepiej pobierać go jednorazowo i rozpakowywać w przeglądarce (`pako`), co daje natychmiastową reakcję suwaka bez dodatkowych zapytań sieciowych.  
   Zamiast utrzymywać serwer API, całość oparłem o **Cloudflare R2** oraz **Cloudflare Pages Functions**, których darmowy plan idealnie pokrył potrzeby projektu:

   | Zasób | Darmowy limit |
   | --- | --- |
   | Przechowywanie danych | 10 GB-miesiąc |
   | Operacje zapisu (Class A) | 1 000 000 / miesiąc |
   | Operacje odczytu (Class B) | 10 000 000 / miesiąc |
   | Transfer danych wychodzących (egress) | Bez limitu opłat |

   Surowe pliki JSON ważyły kilka gigabajtów (co już mieściło się w limicie), natomiast po skompresowaniu do gzip cała baza licząca **242 117 elementów** zajęła zaledwie **611,8 MB**. Operacje zapisu (Class A) były potrzebne tylko jednorazowo podczas wysłania paczki z komputera lokalnego, dzięki czemu projekt działa praktycznie bezkosztowo i z ogromnym zapasem limitów.
2. **Ekstrakcja i filtrowanie danych z wielopoziomowego API GUS BDL**  
   Jednym z największych wyzwań było napisanie skryptu, który automatycznie przejdzie przez hierarchiczną strukturę API GUS BDL i pobierze wyłącznie potrzebne dane. GUS udostępnia 8 poziomów jednostek terytorialnych (`0` – Polska, `1` – Makroregion, `2` – Województwo, `3` – Region NUTS 2, `4` – Podregion NUTS 3, `5` – Powiat, `6` – Gmina, `7` – Miejscowość statystyczna), z czego aplikacja korzysta wyłącznie z poziomów `0`, `2` oraz `5`.  
   Dodatkowo wiele wskaźników publikowanych jest w ujęciu kwartalnym, półrocznym, miesięcznym lub nawet dziennym. Aby zostawić wyłącznie pełne dane roczne, skrypt odfiltrowywał zmienne zawierające zdefiniowany zbiór słów kluczowych (m.in. nazwy kwartałów, półroczy, miesięcy, przedziałów typu `styczeń-marzec` czy dni tygodnia).  
   Samo pobranie pojedynczego wskaźnika wymagało wieloetapowego trawersowania drzewa kategorii w API — np. dla *dochodów budżetów powiatów* konieczne było przejście przez kolejne poziomy zapytań:
   - pobranie podkategorii głównych (`/api/v1/subjects?parent-id=K27&unit-level=5`),
   - iteracja po zwróconych ID i pobranie podkategorii niższego rzędu (`/api/v1/subjects?parent-id=G195&unit-level=5`),
   - pobranie listy zmiennych dla tematu (`/api/v1/variables?subject-id=P1514&unit-level=2`),
   - finalne pobranie szeregów czasowych dla konkretnego `variableId` (`/api/v1/data/by-variable/3507?unit-level=2`).
3. **Interaktywna mapa SVG z płynnym zoomem i obsługą dotyku**  
   Dla widoku powiatów mapa zawiera kilkaset ścieżek SVG. Aby zachować płynność przy przybliżaniu, przesuwaniu (w tym *pinch-to-zoom* na urządzeniach mobilnych) i dynamicznym kolorowaniu według wyliczonych progów, transformacje i style regionów obsługiwane są bezpośrednio przez `ref` i DOM bez zbędnych re-renderów całego drzewa Reacta.
4. **Elastyczne zestawianie danych na wykresach**  
   Aplikacja dynamicznie dostosowuje typ wykresu do wybranego zakresu lat (wykres liniowy dla przedziału czasowego, słupkowy dla pojedynczego roku), obsługuje brakujące wartości w szeregach czasowych oraz pozwala porównywać do 10 wybranych regionów jednocześnie.

