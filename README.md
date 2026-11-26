# Japan in Numbers

A national statistics site for Japan: population, economy, work, health,
education, environment and all 47 prefectures — official figures with their
sources and years, drawn as hand-built SVG charts in a static site that runs
from its own files with no network request.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
python3 -m http.server --directory app 8080
```

Then open http://localhost:8080 — desktop or phone size. Hash routes:
`#/`, `#/population`, `#/economy`, `#/work`, `#/health`, `#/education`,
`#/environment`, `#/regions`, `#/sources`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

## Sources

Statistics Bureau of Japan (Population Census, Population Estimates),
Cabinet Office (National Accounts), Ministry of Health, Labour and Welfare
(Vital Statistics), IMF (World Economic Outlook), World Bank (WDI),
ILOSTAT, UNDP, OECD, Ministry of the Environment, METI, JNTO. Every figure
on the site names its publisher and year; see the Sources page in the site.
