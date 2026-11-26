// Japan in Numbers — router and page renderers.
// One index.html, hash routes, no network: every page is rendered from DATA
// (data.js) with the SVG builders in charts.js. All controls on the site
// work: route links, chart toggles, sortable tables, prefecture search,
// region filters and the prefecture comparison tool.

(function () {
  "use strict";

  var view = document.getElementById("view");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#nav a"));

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function millions(n) { return (n / 1e6).toFixed(2) + "m"; }
  function pct(n, d) { return (n * 100).toFixed(d == null ? 1 : d) + "%"; }
  function signed(n, d) { return (n > 0 ? "+" : "") + n.toFixed(d == null ? 2 : d) + "%"; }
  function srcLine(s) { return '<p class="src">Source: ' + esc(s) + ".</p>"; }

  function kpiCards() {
    return '<div class="kpis">' + DATA.kpis.map(function (k) {
      return '<div class="kpi"><div class="k-label">' + esc(k.label) + '</div>' +
        '<div class="k-value">' + esc(k.value) + '</div>' +
        '<div class="k-detail">' + esc(k.detail) + '</div>' +
        '<div class="k-src">' + esc(k.source) + '</div></div>';
    }).join("") + "</div>";
  }

  function factGrid(facts) {
    return '<div class="facts">' + facts.map(function (f) {
      return '<div class="fact"><span class="f-label">' + esc(f.label) +
        '<span class="f-year">' + esc(f.year) + " · " + esc(f.source) + "</span></span>" +
        '<span class="f-value">' + esc(f.value) + "</span></div>";
    }).join("") + "</div>";
  }

  function sectionHead(kicker, title, intro) {
    return '<div class="section-head"><div class="kicker">' + esc(kicker) + "</div><h2>" + esc(title) + "</h2><p>" + esc(intro) + "</p></div>";
  }

  // ---------- Overview ----------
  function renderOverview() {
    var spark = sparkline(DATA.populationSeries.map(function (p) { return { label: String(p.year), value: p.total }; }), { aria: "Population 1995 to 2024, falling since 2010" });
    var gdpBars = barChart(DATA.gdpYenSeries.map(function (p) {
      return { label: String(p.year), value: p.value, highlight: p.year === 2024 };
    }), { unit: "", aria: "Nominal GDP in yen, 2015 to 2024" });
    return '' +
      '<div class="hero"><div class="hero-text">' +
      '<div class="kicker">National statistics · 日本国</div>' +
      '<h1>Japan <span class="jp">in Numbers</span></h1>' +
      '<p class="lede">One country, 123.8 million people, the world\u2019s fourth-largest economy — and the oldest population on earth. Every figure below comes from an official source, with the source and year printed beside it.</p>' +
      '<p><a href="#/population">Population ↓</a> &nbsp;·&nbsp; <a href="#/economy">Economy ↓</a> &nbsp;·&nbsp; <a href="#/regions">All 47 prefectures ↓</a></p>' +
      '</div><div class="hero-card">' +
      '<div class="k-label" style="font-size:12.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6b6558">Total population</div>' +
      '<div class="big">123.80m <small>people</small></div>' +
      '<div class="cap">1 October 2024 — down 550,000 on the year, the 14th annual fall in a row.</div>' +
      spark +
      '<div class="cap">Population, 1995–2024 (millions). Peak 128.06m in 2010.</div>' +
      '<p class="src">Source: Statistics Bureau of Japan, Population Estimates.</p>' +
      "</div></div>" +
      kpiCards() +
      '<div class="grid-2">' +
      '<div class="card"><h3>Nominal GDP, ¥ trillion</h3>' + gdpBars +
      '<p class="src">Source: Cabinet Office, National Accounts. 2024: ¥609.3 trillion ($4.21 trillion, IMF).</p></div>' +
      '<div class="card"><h3>Three things to know</h3>' +
      '<div class="callout"><b>Japan is shrinking — and ageing.</b> Births fell to 720,988 in 2024 while deaths reached 1,618,684. The population has fallen every year since 2011.</div>' +
      '<div class="callout teal"><b>But it is also richer per person than the headline suggests.</b> GDP per capita is $33,963 (IMF, 2024), and $54,677 at purchasing-power parity.</div>' +
      '<div class="callout"><b>Work is plentiful.</b> Unemployment is 2.5% — among the lowest in the OECD — and 73.8% of workers are in services.</div>' +
      '<p class="src">Sources: MHLW Vital Statistics 2024; IMF WEO Oct 2026; ILOSTAT.</p></div>' +
      "</div>" +
      '<div class="card"><h3>At a glance</h3>' + factGrid([
        { label: "Land area", value: "377,975 km²", year: "2024", source: "Geospatial Information Authority" },
        { label: "Prefectures", value: "47", year: "—", source: "Local Autonomy Act" },
        { label: "Largest prefecture", value: "Tokyo — 14.18m", year: "1 Oct 2024", source: "Statistics Bureau" },
        { label: "Smallest prefecture", value: "Tottori — 0.53m", year: "1 Oct 2024", source: "Statistics Bureau" },
        { label: "Foreign residents", value: "3.51 million", year: "1 Oct 2024, +9.8% on the year", source: "Statistics Bureau" },
        { label: "Visitors from abroad", value: "36.87 million", year: "2024 — record high", source: "Japan National Tourism Organization" },
      ]) + srcLine("Figures as published by the sources named; see the Sources page for the full list.") + "</div>";
  }

  // ---------- Population ----------
  var popChartMode = "population";
  function renderPopulation() {
    var line = popChartMode === "population"
      ? lineChart(DATA.populationSeries.map(function (p) { return { label: String(p.year), value: p.total }; }),
          { unit: "m", decimals: 1, labelEvery: 1, aria: "Total population 1995 to 2024, millions" })
      : lineChart(DATA.fertilitySeries.map(function (p) { return { label: String(p.year), value: p.value }; }),
          { unit: "", decimals: 2, labelEvery: 1, color: "#2a7f6f", aria: "Total fertility rate 2015 to 2024" });
    var donut = donutChart(DATA.ageStructure.map(function (a, i) {
      return { label: a.group, value: a.value, color: ["#22406b", "#2a7f6f", "#c8402a"][i] };
    }), { centreTop: "123.8m", centreBottom: "people, 1 Oct 2024", aria: "Age structure 2024" });
    var v = DATA.vitals2024;
    return sectionHead("Population · 人口", "A shrinking, ageing country",
      "Japan's population peaked at 128.06 million in 2010 and has fallen every year since. In 2024 it fell by 550,000 — the 14th consecutive annual decline — while the share aged 65 and over reached 29.3%, the highest in the world.") +
      '<div class="card"><h3>' + (popChartMode === "population" ? "Total population, 1995–2024 (millions)" : "Total fertility rate, 2015–2024 (births per woman)") + "</h3>" +
      '<div class="chips" role="group" aria-label="Chart"><button class="chip" data-pop-chart="population" aria-pressed="' + (popChartMode === "population") + '">Population</button>' +
      '<button class="chip" data-pop-chart="fertility" aria-pressed="' + (popChartMode === "fertility") + '">Fertility rate</button></div>' +
      line + srcLine(popChartMode === "population" ? DATA.populationSource + ". Census years are census counts; 2021–2024 are estimates" : DATA.fertilitySource) + "</div>" +
      '<div class="grid-2"><div class="card"><h3>Age structure, 1 Oct 2024</h3>' + donut +
      '<div class="legend"><span><span class="sw" style="background:#22406b"></span>0–14: 13.83m (11.2%)</span>' +
      '<span><span class="sw" style="background:#2a7f6f"></span>15–64: 73.73m (59.6%)</span>' +
      '<span><span class="sw" style="background:#c8402a"></span>65+: 36.25m (29.3%)</span></div>' +
      srcLine(DATA.ageSource) + '</div>' +
      '<div class="card"><h3>Births, deaths and migration, 2024</h3>' + factGrid([
        { label: "Births", value: "720,988", year: "2024 — record low", source: "MHLW, Vital Statistics" },
        { label: "Deaths", value: "1,618,684", year: "2024", source: "MHLW, Vital Statistics" },
        { label: "Natural change", value: "−897,696", year: "2024", source: "MHLW, Vital Statistics" },
        { label: "Japanese nationals", value: "120.30 million", year: "1 Oct 2024, −898,000", source: "Statistics Bureau" },
        { label: "Foreign residents", value: "3.51 million", year: "1 Oct 2024, +342,000 (+9.8%)", source: "Statistics Bureau" },
        { label: "Median age", value: "49.5 years", year: "2024", source: "UN World Population Prospects" },
      ]) + srcLine(DATA.vitalsSource) + "</div></div>";
  }

  // ---------- Economy ----------
  function renderEconomy() {
    var bars = barChart(DATA.gdpYenSeries.map(function (p) {
      return { label: String(p.year), value: p.value, highlight: p.year === 2024 };
    }), { aria: "Nominal GDP in yen, 2015 to 2024" });
    return sectionHead("Economy · 経済", "The world's fourth-largest economy",
      "Nominal GDP reached ¥609.3 trillion in 2024 — $4.21 trillion at market rates, fourth in the world after the United States, China and Germany. Growth was just 0.1% in real terms, and consumer prices rose 2.7%.") +
      '<div class="card"><h3>Nominal GDP, ¥ trillion, 2015–2024</h3>' + bars + srcLine(DATA.gdpSource) + "</div>" +
      '<div class="card"><h3>Economy in figures</h3>' + factGrid(DATA.gdpFacts) + "</div>";
  }

  // ---------- Work ----------
  function renderWork() {
    var line = lineChart(DATA.unemploymentSeries.map(function (p) { return { label: String(p.year), value: p.value }; }),
      { unit: "%", decimals: 1, color: "#22406b", aria: "Unemployment rate 2020 to 2025" });
    var donut = donutChart(DATA.employmentBySector.map(function (s, i) {
      return { label: s.sector, value: s.share, color: ["#c99a2e", "#22406b", "#2a7f6f"][i] };
    }), { centreTop: "69.3m", centreBottom: "people in work, 2025", aria: "Employment by sector" });
    return sectionHead("Work · 労働", "Almost everyone who wants a job has one",
      "Unemployment has sat between 2.5% and 2.8% since 2020 — among the lowest rates in the OECD. The labour force is 69.33 million, and services employ nearly three in four workers.") +
      '<div class="card"><h3>Unemployment rate, 2020–2025 (% of labour force)</h3>' + line + srcLine("ILO modelled estimate (World Bank WDI). 2025: 2.5%.") + "</div>" +
      '<div class="grid-2"><div class="card"><h3>Where people work, 2024</h3>' + donut +
      '<div class="legend"><span><span class="sw" style="background:#c99a2e"></span>Agriculture 2.9%</span>' +
      '<span><span class="sw" style="background:#22406b"></span>Industry 23.3%</span>' +
      '<span><span class="sw" style="background:#2a7f6f"></span>Services 73.8%</span></div>' +
      '<p>By gross value added the split is 1.0% agriculture, 28.7% industry and 70.3% services.</p>' +
      srcLine(DATA.sectorSource) + '</div>' +
      '<div class="card"><h3>Labour market in figures</h3>' + factGrid(DATA.labourFacts) + "</div></div>";
  }

  // ---------- Health ----------
  function renderHealth() {
    var bars = hbarChart([
      { label: "Women", value: 87.1, highlight: true },
      { label: "Men", value: 81.1 },
      { label: "All", value: 84.0 },
    ], { valueFmt: function (v) { return v.toFixed(1) + " yrs"; }, aria: "Life expectancy at birth, 2024" });
    return sectionHead("Health · 健康", "The longest-lived large country",
      "Life expectancy at birth is 84.0 years — 87.1 for women, 81.1 for men — and infant mortality is 1.8 per 1,000 live births, among the lowest anywhere. The same low birth rate that shrinks the population keeps the country old: the fertility rate is 1.15.") +
      '<div class="grid-2"><div class="card"><h3>Life expectancy at birth, 2024</h3>' + bars + srcLine("World Bank, World Development Indicators.") + '</div>' +
      '<div class="card"><h3>Health in figures</h3>' + factGrid(DATA.healthFacts) + "</div></div>" +
      '<div class="card"><h3>Total fertility rate, 2015–2024 (births per woman)</h3>' +
      lineChart(DATA.fertilitySeries.map(function (p) { return { label: String(p.year), value: p.value }; }),
        { decimals: 2, color: "#2a7f6f", aria: "Fertility rate 2015 to 2024" }) +
      srcLine(DATA.fertilitySource + ". 2024: 1.15 — the lowest on record.") + "</div>";
  }

  // ---------- Education ----------
  function renderEducation() {
    return sectionHead("Education · 教育", "Schooled for longer than almost anywhere",
      "Japanese children can expect 15.2 years of schooling, adults average 12.6 years, and about 55% of 25- to 34-year-olds hold a tertiary degree. Research spending runs at 3.4% of GDP.") +
      '<div class="card"><h3>Education in figures</h3>' + factGrid(DATA.educationFacts) +
      '<div class="callout teal"><b>Human Development Index 0.925 (2023).</b> The UNDP ranks Japan 24th of 193 countries — "very high human development" — on health, education and income together.</div>' +
      srcLine("UNDP Human Development Report 2023/24; OECD, Education at a Glance 2024; OECD Main Science and Technology Indicators.") + "</div>";
  }

  // ---------- Environment ----------
  function renderEnvironment() {
    var bars = barChart(DATA.ghgSeries.map(function (p) {
      return { label: p.year, value: p.value, highlight: p.year === "FY2023" };
    }), { unit: "", aria: "Greenhouse gas emissions, fiscal years" });
    return sectionHead("Environment · 環境", "Emissions down by nearly a quarter since 2013",
      "Greenhouse-gas emissions were 1,085 million tonnes of CO₂ equivalent in fiscal 2023 — 23.0% below the fiscal 2013 baseline. Renewables supplied 25.7% of electricity, and forests cover 68.5% of the land.") +
      '<div class="card"><h3>Greenhouse-gas emissions, million tonnes CO₂e</h3>' + bars + srcLine("Ministry of the Environment, Japan. FY2013 is the official baseline year.") + "</div>" +
      '<div class="card"><h3>Environment in figures</h3>' + factGrid(DATA.environmentFacts) + "</div>";
  }

  // ---------- Regions ----------
  var regionFilter = "all";
  var regionQuery = "";
  var regionSort = { key: "pop", dir: -1 };
  var compareA = "Tokyo", compareB = "Tottori";

  function prefectureShare(p) { return (p.pop / 123802000 * 100); }
  function changeClass(c) { return c >= 0 ? "pos" : "neg"; }

  function filteredPrefectures() {
    var list = DATA.prefectures.filter(function (p) {
      if (regionFilter === "growing" && p.change < 0) return false;
      if (regionFilter === "shrinking" && p.change >= 0) return false;
      if (regionQuery && (p.name + " " + p.jp).toLowerCase().indexOf(regionQuery.toLowerCase()) === -1) return false;
      return true;
    });
    var k = regionSort.key, d = regionSort.dir;
    list.sort(function (a, b) {
      var va = k === "name" ? a.name : k === "change" ? a.change : k === "share" ? prefectureShare(a) : a.pop;
      var vb = k === "name" ? b.name : k === "change" ? b.change : k === "share" ? prefectureShare(b) : b.pop;
      if (va < vb) return -1 * d;
      if (va > vb) return 1 * d;
      return 0;
    });
    return list;
  }

  function renderRegions() {
    var top10 = DATA.prefectures.slice(0, 10);
    var hbars = hbarChart(top10.map(function (p) {
      return { label: p.name, value: p.pop / 1e6, highlight: p.name === "Tokyo" };
    }), { valueFmt: function (v) { return v.toFixed(1) + "m"; }, aria: "Ten largest prefectures by population" });
    var list = filteredPrefectures();
    var rows = list.map(function (p) {
      var rank = DATA.prefectures.indexOf(p) + 1;
      return "<tr><td class=\"num\">" + rank + "</td><td>" + esc(p.name) + " <span class=\"note\">" + esc(p.jp) + "</span></td>" +
        "<td class=\"num\">" + p.pop.toLocaleString("en-US") + "</td>" +
        "<td class=\"num\">" + prefectureShare(p).toFixed(1) + "%</td>" +
        "<td class=\"num " + changeClass(p.change) + "\">" + signed(p.change) + "</td></tr>";
    }).join("");
    var a = DATA.prefectures.find(function (p) { return p.name === compareA; });
    var b = DATA.prefectures.find(function (p) { return p.name === compareB; });
    function options(sel) {
      return DATA.prefectures.map(function (p) {
        return '<option value="' + esc(p.name) + '"' + (p.name === sel ? " selected" : "") + ">" + esc(p.name) + "</option>";
      }).join("");
    }
    return sectionHead("Regions · 地域", "47 prefectures, one shrinking map",
      "Tokyo holds 14.18 million people — 11.5% of Japan — while Tottori holds 531,000. In the latest year only Tokyo and Saitama grew; the other 45 prefectures shrank, fastest in Akita (−1.86%).") +
      '<div class="card"><h3>Ten largest prefectures, 1 Oct 2024</h3>' + hbars + srcLine(DATA.prefectureSource) + "</div>" +
      '<div class="card"><h3>Compare two prefectures</h3>' +
      '<div class="toolbar"><label>First <select id="cmp-a">' + options(compareA) + "</select></label>" +
      '<label>Second <select id="cmp-b">' + options(compareB) + "</select></label></div>" +
      '<div class="facts">' +
      '<div class="fact"><span class="f-label">Population<span class="f-year">1 Oct 2024</span></span><span class="f-value">' + a.pop.toLocaleString("en-US") + " vs " + b.pop.toLocaleString("en-US") + "</span></div>" +
      '<div class="fact"><span class="f-label">Share of Japan<span class="f-year">1 Oct 2024</span></span><span class="f-value">' + prefectureShare(a).toFixed(1) + "% vs " + prefectureShare(b).toFixed(1) + "%</span></div>" +
      '<div class="fact"><span class="f-label">Change on the year<span class="f-year">2023 → 2024</span></span><span class="f-value">' + signed(a.change) + " vs " + signed(b.change) + "</span></div>" +
      '<div class="fact"><span class="f-label">Rank by population<span class="f-year">of 47</span></span><span class="f-value">#' + (DATA.prefectures.indexOf(a) + 1) + " vs #" + (DATA.prefectures.indexOf(b) + 1) + "</span></div>" +
      "</div>" + srcLine(DATA.prefectureSource) + "</div>" +
      '<div class="card"><h3>All 47 prefectures</h3>' +
      '<div class="toolbar"><input type="search" id="pref-search" placeholder="Search a prefecture…" value="' + esc(regionQuery) + '" aria-label="Search prefectures">' +
      '<span class="count">' + list.length + " of 47 shown</span></div>" +
      '<div class="chips" role="group" aria-label="Filter by change">' +
      '<button class="chip" data-region-filter="all" aria-pressed="' + (regionFilter === "all") + '">All 47</button>' +
      '<button class="chip" data-region-filter="growing" aria-pressed="' + (regionFilter === "growing") + '">Growing (2)</button>' +
      '<button class="chip" data-region-filter="shrinking" aria-pressed="' + (regionFilter === "shrinking") + '">Shrinking (45)</button></div>' +
      '<div style="overflow-x:auto"><table class="data" id="pref-table"><thead><tr>' +
      '<th class="sortable num" data-sort="rank">#</th>' +
      '<th class="sortable" data-sort="name">Prefecture</th>' +
      '<th class="sortable num" data-sort="pop">Population</th>' +
      '<th class="sortable num" data-sort="share">Share</th>' +
      '<th class="sortable num" data-sort="change">Change</th>' +
      "</tr></thead><tbody>" + rows + "</tbody></table></div>" +
      srcLine(DATA.prefectureSource + ". Populations are estimates published in thousands each spring; the 2025 census results will supersede them.") + "</div>";
  }

  // ---------- Sources ----------
  function renderSources() {
    var groups = [
      { name: "Population", items: [
        "Statistics Bureau of Japan, Population Census 1995–2020 and Population Estimates, 1 Oct 2024 — total population, age structure, prefectures.",
        "Statistics Bureau of Japan, Summary of Results, Current Population Estimates as of October 1, 2024.",
        "Ministry of Health, Labour and Welfare, Vital Statistics 2024 (preliminary) — births, deaths, fertility rate.",
        "UN World Population Prospects 2024 — median age.",
      ]},
      { name: "Economy", items: [
        "Cabinet Office, National Accounts — nominal GDP in yen, real growth.",
        "IMF, World Economic Outlook, October 2026 — GDP in US dollars, GDP per capita, PPP figures, government debt.",
        "Statistics Bureau of Japan, Consumer Price Index — inflation 2024.",
        "Japan National Tourism Organization — visitors from abroad, 2024.",
      ]},
      { name: "Work and society", items: [
        "ILOSTAT — labour force, participation, employment rate, youth and long-term unemployment, employment by sector.",
        "UN Statistics Division — gross value added by sector.",
        "World Bank, World Development Indicators — life expectancy, mortality, urban population.",
        "OECD Health Statistics 2024 — physicians and hospital beds.",
        "UNDP, Human Development Report 2023/24 — HDI, years of schooling.",
        "OECD, Education at a Glance 2024 — tertiary attainment; OECD Main Science and Technology Indicators — R&D.",
      ]},
      { name: "Environment", items: [
        "Ministry of the Environment, Japan — greenhouse-gas emissions, fiscal years.",
        "METI, Energy White Paper — renewables share of electricity.",
        "Forestry Agency — forest cover.",
        "Geospatial Information Authority of Japan — land area.",
      ]},
    ];
    return sectionHead("Sources · 出典", "Where every number comes from",
      "Figures are official statistics as published. Estimates are labelled estimates; census figures are census counts. Values are rounded for display — the underlying values are the publishers' own.") +
      groups.map(function (g) {
        return '<div class="card"><h3>' + esc(g.name) + "</h3><ul>" +
          g.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul></div>";
      }).join("") +
      '<div class="card"><h3>Method</h3><p>Population figures are for 1 October each year and include foreign residents. GDP in yen is the Cabinet Office calendar-year nominal figure; the US-dollar figure is the IMF World Economic Outlook (October 2026) conversion. Greenhouse-gas figures are fiscal years (April–March). Prefecture populations are the Statistics Bureau estimates published in thousands each spring; the 2025 census results will supersede them.</p></div>';
  }

  // ---------- Router ----------
  var routes = {
    "": renderOverview,
    "population": renderPopulation,
    "economy": renderEconomy,
    "work": renderWork,
    "health": renderHealth,
    "education": renderEducation,
    "environment": renderEnvironment,
    "regions": renderRegions,
    "sources": renderSources,
  };
  var titles = {
    "": "Japan in Numbers — National Statistics of Japan",
    "population": "Population — Japan in Numbers",
    "economy": "Economy — Japan in Numbers",
    "work": "Work — Japan in Numbers",
    "health": "Health — Japan in Numbers",
    "education": "Education — Japan in Numbers",
    "environment": "Environment — Japan in Numbers",
    "regions": "Regions — Japan in Numbers",
    "sources": "Sources — Japan in Numbers",
  };

  function render() {
    var route = (location.hash || "#/").replace(/^#\//, "").replace(/\/$/, "");
    if (!routes[route]) route = "";
    view.innerHTML = routes[route]();
    document.title = titles[route];
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-route") === route);
    });
    window.scrollTo(0, 0);
  }

  // Delegated controls: chart toggles, region filters, sort headers,
  // prefecture search and the comparison selects.
  view.addEventListener("click", function (e) {
    var t = e.target;
    var chartBtn = t.closest ? t.closest("[data-pop-chart]") : null;
    if (chartBtn) { popChartMode = chartBtn.getAttribute("data-pop-chart"); render(); return; }
    var filterBtn = t.closest ? t.closest("[data-region-filter]") : null;
    if (filterBtn) { regionFilter = filterBtn.getAttribute("data-region-filter"); render(); return; }
    var th = t.closest ? t.closest("th.sortable") : null;
    if (th) {
      var key = th.getAttribute("data-sort");
      if (key === "rank") key = "pop";
      if (regionSort.key === key) regionSort.dir *= -1;
      else regionSort = { key: key, dir: key === "name" ? 1 : -1 };
      render();
      var input = document.getElementById("pref-search");
      if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
    }
  });
  view.addEventListener("input", function (e) {
    if (e.target && e.target.id === "pref-search") {
      regionQuery = e.target.value;
      var pos = e.target.selectionStart;
      render();
      var input = document.getElementById("pref-search");
      if (input) { input.focus(); try { input.setSelectionRange(pos, pos); } catch (err) { /* older browsers */ } }
    }
  });
  view.addEventListener("change", function (e) {
    if (e.target && e.target.id === "cmp-a") { compareA = e.target.value; render(); }
    if (e.target && e.target.id === "cmp-b") { compareB = e.target.value; render(); }
  });
  window.addEventListener("hashchange", render);

  render();
})();
