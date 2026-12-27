/**
 * RE1 Thermische Systeme Teil 1: Energetische Nutzung von Biomasse (Teil A1)
 * Verifizierte Kursdaten aus RE1-Biomasse-TeilA1.pdf (74 Folien)
 * Prof. Dr.-Ing. Timm Heinzel | Studiengang GUB – GUB4E
 */
window.BIOMASSE_DATA = {
  meta: {
    title: "RE1 Thermische Systeme — Teil A1: Biomasse",
    professor: "Prof. Dr.-Ing. Timm Heinzel",
    faculty: "Fakultät Gebäude–Energie–Umwelt",
    course: "GUB – GUB4E",
    slideCount: 74,
    primaryReaction: "6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂",
    extendedReaction: "6 CO₂ + 12 H₂O (+ dN) + h·ν → C₆H₁₂O₆ + 6 H₂O + 6 O₂"
  },

  /* ── 5 Ticket-Notch KPI Cards (AERIS "Why AERIS." analog, Folien 9–69) ── */
  ticketKPIs: [
    {
      num: "01",
      tag: "EMISSIONEN · 2024",
      value: "13,8",
      unit: "g CO₂/kWh",
      title: "Scheitholz-Heizkessel",
      desc: "Nur ca. 1/18 der Emissionen von Erdgas (242,3 g/kWh) und rund 1/23 von Heizöl (312,7 g/kWh).",
      source: "Folie 9 · UBA (2025) / FNR (2026)",
      theme: "emerald"
    },
    {
      num: "02",
      tag: "WÄRMEMARKT · 2019",
      value: "86,1",
      unit: "% Biomasse",
      title: "152 von 176 TWh EE-Wärme",
      desc: "Biomasse trägt den Löwenanteil der erneuerbaren Wärmebereitstellung — überwiegend als Festbrennstoff.",
      source: "Folie 10 · BMWi, AGEE-Stat (2020)",
      theme: "teal"
    },
    {
      num: "03",
      tag: "STROM · GRUNDLAST",
      value: "50,4",
      unit: "TWh / Jahr",
      title: "Regelbare Bioenergie",
      desc: "57,9 % Biogas und 20,8 % Festbrennstoffe liefern planbare Grundlast — ideal für Wind- & Solar-Flauten.",
      source: "Folien 11–12 · AGEE-Stat / Energy-Charts",
      theme: "amber"
    },
    {
      num: "04",
      tag: "POTENZIAL · 2050",
      value: "23",
      unit: "% Bedarf DE",
      title: "1.673 PJ Zukunftsbeitrag",
      desc: "Vor allem aus biogenen Rest-/Abfallstoffen (1.005 PJ), Energiepflanzen (458 PJ) und Waldholz (210 PJ).",
      source: "Folien 52–58 · FNR Potenzialabschätzung",
      theme: "lime"
    },
    {
      num: "05",
      tag: "SOLAR · WIRKUNGSGRAD",
      value: "0,45",
      unit: "% global",
      title: "KUP-Jahresbilanz",
      desc: "Aus 3.960 MJ/(m²·a) Globalstrahlung speichert eine Kurzumtriebsplantage 18 MJ/(m²·a) chemisch.",
      source: "Folie 69 · IFK Energiebilanz-Rechnung",
      theme: "gold"
    }
  ],

  /* ── Split-Flap Konversionspfade (AERIS Departures analog, Folien 40–48) ── */
  pathways: [
    {
      id: "verbrennung",
      code: "P-01",
      flapTitle: "DIREKTE VERBRENNUNG",
      metric: "5 kW – 100 MW",
      shortTag: "OXIDATION",
      subtitle: "Häufigstes Verfahren — vollständige Oxidation mit Luftsauerstoff.",
      slide: "Folien 40–46",
      sources: ["Waldrestholz & Scheitholz", "Holzpellets & Hackschnitzel", "Schredder- & Altholz", "Stroh & Miscanthus"],
      prep: ["Ernten / Sammeln", "Zerkleinern & Hacken", "Trocknen (w ≤ 15–20 %)", "Pelletieren / Brikettieren", "Lagern"],
      process: "Exotherme Oxidation organischer Substanz mit Luftüberschuss (λ > 1) zu Rauchgas, Wärme und Asche.",
      carriers: ["Heißwasser / Dampf", "Thermoöl", "Wärme & Strom (KWK)"],
      machines: ["Heizkessel / Öfen", "Dampfturbine (Clausius-Rankine)", "ORC-Turbine", "Stirlingmotor"],
      powerRanges: [
        { fuel: "Scheitholz", range: "5–50 kW (klein) bis 800 kW" },
        { fuel: "Holzpellets", range: "5–300 kW / 300 kW–5 MW" },
        { fuel: "Hackschnitzel", range: "15–500 kW / 500 kW–100 MW" },
        { fuel: "Schredderholz", range: "1–10+ MW (Großanlagen)" }
      ],
      accent: "#10B981"
    },
    {
      id: "thermochemisch",
      code: "P-02",
      flapTitle: "THERMOCHEMISCH     ",
      metric: "GAS · ÖL · KOHLE",
      shortTag: "PYRO / GAS",
      subtitle: "Umwandlung unter Sauerstoffmangel oder -abschluss in energiereiche Sekundärträger.",
      slide: "Folien 40–43, 47",
      sources: ["Trockene holzartige Biomasse", "Waldrestholz & Rinde", "Industrierestholz", "Stroh & Schalen"],
      prep: ["Zerkleinern / Sieben", "Trocknen", "Torrefizieren (optional)", "Brikettieren / Kompaktieren"],
      process: "Vergasung (unterstöchiometrisch, λ < 1) → Produkt-/Synthesegas. Pyrolyse / Flash-Pyrolyse (ohne O₂) → Pyrolyseöl & Koks. Verkohlung → Holzkohle.",
      carriers: ["Produkt- / Synthesegas (CO, H₂, CH₄)", "Pyrolyseöl / Methanol", "Holzkohle / Biokoks", "Druckverflüssigtes Öl"],
      machines: ["Gasturbine / GuD-Prozess", "Gas-Ottomotor (BHKW)", "Brennstoffzelle (nach Gasreinigung)"],
      powerRanges: [
        { fuel: "Vergasung", range: "Klein-BHKW ab ~20 kW bis MW-Klasse" },
        { fuel: "Pyrolyse", range: "Chemische Grundstoffe & Kraftstoffvorstufe" },
        { fuel: "Verkohlung", range: "Festbrennstoff / CO₂-Senke (Pflanzenkohle)" }
      ],
      accent: "#F59E0B"
    },
    {
      id: "physikalisch",
      code: "P-03",
      flapTitle: "PHYSIKAL.-CHEMISCH ",
      metric: "PFLANZENÖL · RME",
      shortTag: "PRESS / ESTER",
      subtitle: "Mechanische Pressung, Extraktion & Umesterung ölhaltiger Samen.",
      slide: "Folien 40–43, 50",
      sources: ["Raps (Rapssaat)", "Sonnenblume", "Leindotter", "Altspeiseöle / Fette"],
      prep: ["Reinigen & Trocknen", "Konditionieren", "Kalt- / Warmpressung", "Filtration & Raffination"],
      process: "Pressung liefert Pflanzenöl (36–40 MJ/kg) und proteinreichen Presskuchen. Chemische Umesterung mit Methanol erzeugt Biodiesel (RME / PME / FAME).",
      carriers: ["Naturbelassenes Pflanzenöl", "Biodiesel (RME / PME)", "Presskuchen (Futter)"],
      machines: ["Dieselmotor (Fahrzeuge / Landmaschinen)", "Pflanzenöl-BHKW", "Industriebrenner"],
      powerRanges: [
        { fuel: "Rapsöl (1 ha)", range: "1,3 t Öl ≈ 120 h / 15 ha Feldarbeit" },
        { fuel: "Nebenprodukt", range: "2,5 t Presskuchen ≈ 5.500 l Milch" }
      ],
      accent: "#FDE68A"
    },
    {
      id: "biochemisch",
      code: "P-04",
      flapTitle: "BIOCHEMISCH        ",
      metric: "BIOGAS · ETHANOL",
      shortTag: "FERMENTATION",
      subtitle: "Mikrobielle Umsetzung feuchter Biomasse zu Biogas, Alkohol oder Kompost.",
      slide: "Folien 11, 40–43, 48",
      sources: ["Mais- & Grassilage", "Gülle & Mist", "Bioabfälle / Speisereste", "Zucker- & Stärkepflanzen"],
      prep: ["Sammeln & Häckseln", "Silieren / Konservieren", "Mischen & Maischen", "Beheizen (meso-/thermophil)"],
      process: "Anaerober Abbau (ohne O₂) liefert Biogas (CH₄/CO₂) & Gärrest. Alkoholgärung vergärt Zucker zu Ethanol (C₂H₅OH). Aerober Abbau kompostiert zu Humus.",
      carriers: ["Biogas / Biomethan", "Bioethanol (C₂H₅OH)", "Gärrest / Kompost (Dünger)"],
      machines: ["Gas-Ottomotor (BHKW, Grundlast)", "Gasturbine", "Brennstoffzelle (mit Biomethan)", "Ottomotor (E10 / E85)"],
      powerRanges: [
        { fuel: "Biogas (DE 2019)", range: "57,9 % des Biomasse-Stroms (50,4 TWh)" },
        { fuel: "Biomethan (DE 2019)", range: "5,3 % des Biomasse-Stroms" },
        { fuel: "Klär- & Deponiegas", range: "3,1 % + 0,6 % des Biomasse-Stroms" }
      ],
      accent: "#34D399"
    }
  ],

  /* ── CO2-Emissionsfaktoren Wärmebereitstellung 2024 (Folie 9, UBA 2025 / FNR 2026) ── */
  co2Factors2024: [
    { name: "Scheitholz-Heizkessel", value: 13.8, group: "Biomasse", note: "Primärenergiebezogen" },
    { name: "Pellet-Ofen", value: 14.0, group: "Biomasse", note: "Einzelraumfeuerstätte" },
    { name: "Pellet-Heizkessel", value: 17.4, group: "Biomasse", note: "Zentralheizung" },
    { name: "Solarthermie (Flachkollektor)", value: 20.7, group: "EE", note: "Strom für Pumpen/Herstellung" },
    { name: "Holzhackschnitzel-Heizwerk", value: 22.6, group: "Biomasse", note: "Nah-/Fernwärme biogen" },
    { name: "Scheitholz-Ofen", value: 25.1, group: "Biomasse", note: "Stückholz-Einzelofen" },
    { name: "Wärmepumpe Sole-Wasser**", value: 143.7, group: "Strommix", note: "** dt. Strommix 2024" },
    { name: "Wärmepumpe Luft-Wasser**", value: 145.6, group: "Strommix", note: "** dt. Strommix 2024" },
    { name: "Erdgas", value: 242.3, group: "Fossil", note: "Fossiler Brennstoff" },
    { name: "Heizöl", value: 312.7, group: "Fossil", note: "Fossiler Brennstoff" },
    { name: "Fernwärme**", value: 317.4, group: "Mix", note: "** Ø Brennstoffmix" }
  ],

  /* ── Kohlenstoffkreislauf (Folie 22, geodz.com, Pg = 10¹⁵ g) ── */
  carbonCycle: {
    reservoirs: [
      { id: "atm", label: "Atmosphäre", value: "702 Pg", x: 380, y: 58, note: "CO₂-Speicher der Luft" },
      { id: "plants", label: "Pflanzendecke", value: "830 Pg", x: 140, y: 195, note: "Lebende terrestrische Biomasse" },
      { id: "dead", label: "Tote Biomasse", value: "1.200 Pg", x: 120, y: 310, note: "Humus, Streu, Totholz" },
      { id: "marine", label: "Marine Biomasse", value: "2 Pg", x: 400, y: 270, note: "Phytoplankton & Meeresorganismen" },
      { id: "ocean", label: "Meer", value: "40.000 Pg", x: 400, y: 332, note: "Gelöstes CO₂ / Hydrogencarbonat" },
      { id: "sediment", label: "Sediment", value: "~20.000.000 Pg", x: 400, y: 392, note: "Karbonatgestein (größter Speicher)" },
      { id: "fossil", label: "Fossile Brennstoffe", value: "11.000 Pg", x: 675, y: 342, note: "Kohle, Erdöl, Erdgas (Langzeitspeicher)" }
    ],
    fluxes: {
      assimilation: "55 Pg/a",
      respiration: "55 Pg/a",
      fire: "3 Pg/a",
      oceanIn: "75 Pg/a",
      oceanOut: "75 Pg/a",
      marineAssim: "23 Pg/a",
      fossilBurn: "5 Pg/a"
    },
    modes: {
      biomasse: {
        title: "Energetische Nutzung (Biomasse-Verbrennung)",
        badge: "IM WESENTLICHEN CO₂-NEUTRAL",
        color: "#10B981",
        summary: "Der bei der Verbrennung freigesetzte Kohlenstoff wurde zuvor durch Photosynthese aus der Atmosphäre gebunden. Es wird nur so viel CO₂ frei, wie der Baum im Wachstum aufgenommen hat — der geschlossene Kreislauf bleibt im Gleichgewicht.",
        bullet: "Hinweis (Folie 20): Bei dauerhafter Einlagerung (z. B. Bauholz, Pflanzenkohle) wirkt Biomasseanbau sogar CO₂-reduzierend!"
      },
      verrottung: {
        title: "Natürliche Verrottung im Wald",
        badge: "CO₂ + KLIMASCHÄDLICHES CH₄!",
        color: "#F59E0B",
        summary: "Ohne energetische Nutzung wird abgestorbene Biomasse im Laufe der Verrottung ebenfalls zu CO₂ zersetzt. Unter sauerstoffarmen Bedingungen entsteht dabei zusätzlich Methan (CH₄) — ein deutlich stärkeres Treibhausgas als CO₂.",
        bullet: "Folie 21: Die energetische Nutzung vermeidet unkontrollierte CH₄-Freisetzung bei gleicher CO₂-Freisetzung."
      },
      fossil: {
        title: "Fossile Verbrennung (Kohle / Öl / Gas)",
        badge: "NETTO-CO₂-ANSTIEG (+5 Pg/a)",
        color: "#EF4444",
        summary: "Fossile Brennstoffe lagern seit Jahrmillionen tief im Erdsediment (11.000 Pg Reservoir). Ihre Verbrennung pumpt pro Jahr ca. 5 Pg zusätzlichen Kohlenstoff in die Atmosphäre (702 Pg), der nicht im kurzfristigen Kreislauf zurückgebunden wird.",
        bullet: "Folie 22: Natürliche Landflüsse (55 in / 55 out) und Meeresflüsse (75 in / 75 out) sind hingegen ausgeglichen."
      }
    }
  },

  /* ── Wald-Alter & CO2-Einbindung (Folien 23 & 57) ── */
  forestAgeBrackets: [
    { label: "1–20 J.", min: 1, max: 20, growth: 2.8, areaPct: 9, phase: "Pflanzung / Verjüngung", split: "Aufbauphase — noch geringer Massenzuwachs" },
    { label: "21–40 J.", min: 21, max: 40, growth: 16.0, areaPct: 15, phase: "Dickung / 1. Durchforstung", split: "Peak! 50 % stofflich / 50 % energetisch (Restholz)" },
    { label: "41–60 J.", min: 41, max: 60, growth: 13.9, areaPct: 20, phase: "Mittlerer Bestand / 2. DF", split: "Hohe CO₂-Bindung! 80–90 % stofflich / 10–20 % energetisch" },
    { label: "61–80 J.", min: 61, max: 80, growth: 12.0, areaPct: 17, phase: "Hochwald / 3.–4. DF", split: "80–90 % stofflich / 10–20 % energetisch" },
    { label: "81–100 J.", min: 81, max: 100, growth: 9.6, areaPct: 13, phase: "Starkholz / Endeeinschlag", split: "80 % stofflich / 20 % energetisch (Folie 57)" },
    { label: "101–120 J.", min: 101, max: 120, growth: 9.2, areaPct: 11, phase: "Plenter- / Übergangsphase", split: "Nachlassender Zuwachs, hoher Holzvorrat" },
    { label: "121–140 J.", min: 121, max: 140, growth: 7.2, areaPct: 7, phase: "Klimaxphase", split: "Wachstum ≈ Zerfall (netto kaum CO₂-Bindung)" },
    { label: "141–160 J.", min: 141, max: 160, growth: 5.9, areaPct: 4, phase: "Späte Klimax / Zerfall", split: "Zunehmende Verrottung & CO₂-Abgabe" },
    { label: "> 160 J.", min: 161, max: 200, growth: 5.8, areaPct: 4, phase: "Zerfall & Zusammenbruch", split: "Alter Bestand: Verrottung setzt gebundenes C frei" }
  ],

  /* ── Deutschland-Statistik-Tabs (Folien 10–17 & 52–58) ── */
  statsTabs: [
    {
      id: "flaeche",
      tab: "Flächennutzung",
      title: "Flächennutzung in Deutschland",
      total: "35,8 Mio. ha",
      slide: "Folie 13 · FNR / Destatis / BMEL (2019)",
      items: [
        { label: "Landwirtschaftliche Nutzfläche", val: 16.7, display: "16,7 Mio. ha (46,6 %)", color: "#10B981", sub: "davon: 60 % Futter, 22 % Nahrung, 14 % Energiepflanzen, 2 % Industriepflanzen, 2 % Brache" },
        { label: "Waldfläche", val: 11.4, display: "11,4 Mio. ha (31,8 %)", color: "#34D399", sub: "Wichtigster Rohstoff- & Kohlenstoffspeicher" },
        { label: "Siedlung, Verkehr, Wasser, Unland", val: 7.7, display: "7,7 Mio. ha (21,5 %)", color: "#64748B", sub: "Versiegelte & sonstige Flächen" }
      ],
      subTitle: "Aufteilung der Landwirtschaftlichen Nutzfläche (16,7 Mio. ha)",
      subItems: [
        { label: "Futtermittel", pct: 60, color: "#059669" },
        { label: "Nahrungsmittel", pct: 22, color: "#34D399" },
        { label: "Energiepflanzen", pct: 14, color: "#F59E0B" },
        { label: "Industriepflanzen", pct: 2, color: "#FDE68A" },
        { label: "Brache & Stilllegung", pct: 2, color: "#475569" }
      ]
    },
    {
      id: "strom",
      tab: "Strom 2019",
      title: "Stromerzeugung aus Biomasse 2019",
      total: "50,4 TWh",
      slide: "Folie 11 · BMWi, AGEE-Stat (2020)",
      items: [
        { label: "Biogas", val: 57.9, display: "57,9 % (~29,2 TWh)", color: "#F59E0B", sub: "Grundlastfähig im BHKW (siehe Folie 12)" },
        { label: "Biogene Festbrennstoffe", val: 20.8, display: "20,8 % (~10,5 TWh)", color: "#10B981", sub: "Holz-HKW, ORC-Anlagen" },
        { label: "Biogener Anteil des Abfalls", val: 11.5, display: "11,5 % (~5,8 TWh)", color: "#34D399", sub: "Müllheizkraftwerke" },
        { label: "Biomethan", val: 5.3, display: "5,3 % (~2,7 TWh)", color: "#FDE68A", sub: "Aufbereitetes Biogas im Erdgasnetz" },
        { label: "Klärgas", val: 3.1, display: "3,1 % (~1,6 TWh)", color: "#0EA5E9", sub: "Kläranlagen-Faulgas" },
        { label: "Biogene flüssige Brennstoffe", val: 0.8, display: "0,8 % (~0,4 TWh)", color: "#FB923C", sub: "Pflanzenöl-BHKW" },
        { label: "Deponiegas", val: 0.6, display: "0,6 % (~0,3 TWh)", color: "#64748B", sub: "Stark rückläufig seit TASi 2005" }
      ]
    },
    {
      id: "waldholz",
      tab: "Waldholz",
      title: "Verwendung von Waldholz 2016",
      total: "66,8 Mio. m³",
      slide: "Folie 14 · Mantau (2018) / FNR (2020)",
      items: [
        { label: "Sägeindustrie (stofflich)", val: 36.2, display: "36,2 Mio. m³ (54,2 %)", color: "#10B981", sub: "Bauholz, Schnittholz (Kaskadenstart)" },
        { label: "Private Haushalte (energetisch)", val: 15.5, display: "15,5 Mio. m³ (23,2 %)", color: "#F59E0B", sub: "Scheitholz, Öfen, Kessel" },
        { label: "Holzwerkstoffe (stofflich)", val: 7.2, display: "7,2 Mio. m³ (10,8 %)", color: "#34D399", sub: "Span-, OSB-, MDF-Platten" },
        { label: "Holzschliff, Zellstoff etc. (stofflich)", val: 6.2, display: "6,2 Mio. m³ (9,3 %)", color: "#6EE7B7", sub: "Papier- & Zellstoffindustrie" },
        { label: "Industrie & Gewerbe (energetisch)", val: 1.7, display: "1,7 Mio. m³ (2,5 %)", color: "#FB923C", sub: "Direkte energetische Nutzung" }
      ]
    },
    {
      id: "holzrohstoff",
      tab: "Holz-Aufkommen",
      title: "Aufkommen verwendeter Holzrohstoffe 2016",
      total: "127,2 Mio. m³",
      slide: "Folie 15 · INFRO e.K. (2018)",
      items: [
        { label: "Sägestammholz", val: 28.5, display: "28,5 %", color: "#10B981", sub: "Primärer Waldrohstoff" },
        { label: "Sonstiges Derbholz", val: 23.9, display: "23,9 %", color: "#34D399", sub: "Industrie- & Brennderbholz" },
        { label: "Sägenebenprodukte", val: 13.1, display: "13,1 %", color: "#A3E635", sub: "Sägespäne, Schwarten, Hackschnitzel" },
        { label: "Altholz", val: 11.5, display: "11,5 %", color: "#F59E0B", sub: "Kaskadenende aus Gebäuden & Möbeln" },
        { label: "Waldrestholz", val: 5.8, display: "5,8 %", color: "#059669", sub: "Kronenholz, Äste, Durchforstung" },
        { label: "Landschaftspflegeholz", val: 4.3, display: "4,3 %", color: "#047857", sub: "Straßenbegleitgrün, Heckenschnitt" },
        { label: "Rinde (lose)", val: 3.4, display: "3,4 %", color: "#D97706", sub: "Nebenprodukt der Entrindung" },
        { label: "Holzpellets & -briketts", val: 3.3, display: "3,3 %", color: "#FDE68A", sub: "Verdichtete Holzpresslinge" },
        { label: "Schwarzlauge", val: 3.0, display: "3,0 %", color: "#FB923C", sub: "Alkali-Lignin aus Kraft-Zellstoff" },
        { label: "Sonstiges Industrierestholz + unbekannt", val: 3.2, display: "2,3 % + 0,9 %", color: "#64748B", sub: "Restfraktionen" }
      ]
    },
    {
      id: "grossfeuerung",
      tab: "Großfeuerung ≥1 MW",
      title: "Holzverwendung in Großfeuerungsanlagen (≥ 1 MW)",
      total: "13,3 Mio. t",
      slide: "Folie 16 · INFRO e.K. (2018)",
      items: [
        { label: "Altholz", val: 48.6, display: "48,6 %", color: "#10B981", sub: "Fast die Hälfte! Günstiger Reststoff" },
        { label: "Landschaftspflegeholz", val: 13.2, display: "13,2 %", color: "#34D399", sub: "Grünschnitt / kommunale Pflege" },
        { label: "Waldrestholz", val: 12.3, display: "12,3 %", color: "#0EA5E9", sub: "Aus nachhaltiger Forstwirtschaft" },
        { label: "Rinde (lose)", val: 8.5, display: "8,5 %", color: "#D97706", sub: "Asche- & wasserreicher als Stammholz" },
        { label: "Sägenebenprodukte", val: 5.9, display: "5,9 %", color: "#FDE68A", sub: "Späne & Hackschnitzel" },
        { label: "Sonst. Industrierestholz", val: 4.9, display: "4,9 %", color: "#F43F5E", sub: "Produktionsreste" },
        { label: "Sonstiges", val: 4.4, display: "4,4 %", color: "#64748B", sub: "Übrige Sortimente" },
        { label: "Waldderbholz", val: 2.3, display: "2,3 %", color: "#F59E0B", sub: "Kaum Frisch-Stammholz in Großanlagen" }
      ]
    },
    {
      id: "haushalte",
      tab: "Haushalte 2018",
      title: "Energieholzeinsatz in privaten Haushalten",
      total: "28,2 Mio. Fm",
      slide: "Folie 17 · INFRO (2020) / FNR (2020)",
      items: [
        { label: "Scheitholz (Wald)", val: 18.2, display: "18,2 Mio. Fm (64,5 %)", color: "#F59E0B", sub: "Klar dominierender Haushaltsbrennstoff" },
        { label: "Holzpellets", val: 2.9, display: "2,9 Mio. Fm (10,3 %)", color: "#FDE68A", sub: "Automatisierte Kessel & Öfen" },
        { label: "Scheitholz (Garten)", val: 2.3, display: "2,3 Mio. Fm (8,2 %)", color: "#A3E635", sub: "Streuobst, Gartenholz" },
        { label: "Altholz", val: 1.4, display: "1,4 Mio. Fm (5,0 %)", color: "#0EA5E9", sub: "Unbehandeltes Gebrauchtholz" },
        { label: "Hackschnitzel", val: 1.2, display: "1,2 Mio. Fm (4,3 %)", color: "#34D399", sub: "Landwirtschaft & größere EFH/MFH" },
        { label: "Schnittholzreste", val: 1.0, display: "1,0 Mio. Fm (3,5 %)", color: "#D97706", sub: "Restholz" },
        { label: "Holzbriketts", val: 0.6, display: "0,6 Mio. Fm (2,1 %)", color: "#FB923C", sub: "Verdichtete Holzspäne" },
        { label: "Landschaftspflege + Anzündholz", val: 0.6, display: "0,4 + 0,2 Mio. Fm", color: "#10B981", sub: "Kleinmengen" }
      ]
    },
    {
      id: "potenzial",
      tab: "Potenzial 2050",
      title: "Bioenergiepotenzial Deutschland 2050",
      total: "1.673 PJ (23 %)",
      slide: "Folien 52–58 · FNR (2011/2021), DBFZ, DLR",
      items: [
        { label: "Biogene Rest- & Abfallstoffe", val: 1005, display: "1.005 PJ (60,1 %)", color: "#10B981", sub: "Vergleich 2021: DBFZ 900 PJ vs. DLR 600 PJ" },
        { label: "Energiepflanzen (Anbau)", val: 458, display: "458 PJ (27,4 %)", color: "#F59E0B", sub: "NaWaRo-Anbau 2019: 2,670 Mio. ha (2,371 Energie + 0,299 Industrie)" },
        { label: "Energieholz aus dem Wald", val: 210, display: "210 PJ (12,6 %)", color: "#34D399", sub: "Technisches Forst-Potenzial: 511.400 TJ (245.600 genutzt, 164.700 Rest, 101.100 Zuwachs)" }
      ]
    }
  ],

  /* ── NaWaRo Beispiele (Folien 25–28) ── */
  nawaroCategories: [
    {
      type: "nahrung",
      label: "1. Erstrangig: Nahrungsmittel",
      slide: "Folie 25",
      color: "#FDE68A",
      items: ["Getreide & Körnermais", "Kartoffeln & Zuckerrüben", "Raps & Sonnenblume", "Gemüse, Obst & Grünland (Tierprod.)"]
    },
    {
      type: "stofflich",
      label: "2. Stofflich / Industriepflanzen",
      slide: "Folie 27",
      color: "#34D399",
      items: [
        "Stärkepflanzen (Mais, Kartoffel, Weizen)",
        "Ölpflanzen (Raps, Leindotter, Flachs, Senf)",
        "Bau- & Dämmstoffe (Holz, Schafwolle, Flachs)",
        "Faserpflanzen (Flachs, Hanf, Kenaf)",
        "Farbstoffpflanzen (Saflor, Safran)",
        "Arznei- & Gewürzpflanzen (Fenchel, Melisse)"
      ]
    },
    {
      type: "energetisch",
      label: "3. Energetische Nutzung",
      slide: "Folie 27",
      color: "#F59E0B",
      items: [
        "Festbrennstoffe (Holz, Stroh, Getreide, Miscanthus)",
        "Pflanzenöl (Raps, Sonnenblume)",
        "Alkohole (Getreide, Kartoffeln)",
        "Biogas (Mais, Gras, Pflanzenreste, Gülle)"
      ]
    }
  ],

  /* ── Makromolekulare Zusammensetzung (Folie 67, %) ── */
  macromolecules: [
    { name: "Nadelholz", cell: [57, 60], hemi: [7, 11], lignin: [27, 32], note: "Höchster Lignin- & Zellulosegehalt → hoher Heizwert & sehr gute Verholzung." },
    { name: "Buchenholz", cell: [50, 54], hemi: [19, 24], lignin: [22, 23], note: "Klassisches Laub-Brennholz, ausgewogene Dichte & hoher Energiegehalt." },
    { name: "Birkenholz", cell: [45, 47], hemi: [21, 27], lignin: [19, 20], note: "Geringeres Lignin als Nadelholz, mehr Pentosen (Hemicellulose)." },
    { name: "Weizenstroh", cell: [35, 39], hemi: [22, 24], lignin: [18, 25], note: "Halmbiomasse — weniger Zellulose, dafür mehr Aschebildner & Mineralstoffe." },
    { name: "Maisspindeln", cell: [37, 44], hemi: [32, 35], lignin: [15, 19], note: "Sehr hoher Hemicellulose-Anteil (C₅- und C₆-Zucker)." },
    { name: "Bagasse*", cell: [42, 50], hemi: [29, 42], lignin: [16, 22], note: "*Zuckerrohr-Pressrückstand (Hinweis: Folie 67 enthält Druckfehler „16–2“ statt ~16–22 %)." }
  ],

  /* ── Heizwerte organischer Verbindungen (Folie 66, MJ/kg TM) ── */
  heatingValues: [
    { name: "Zucker", value: 15.6, display: "15,6 MJ/kg", color: "#6EE7B7" },
    { name: "Zellulose", value: 17.8, display: "17,8 MJ/kg", color: "#34D399" },
    { name: "Stärke", value: 17.9, display: "17,9 MJ/kg", color: "#10B981" },
    { name: "Proteine", value: 23.8, display: "23,8 MJ/kg", color: "#059669" },
    { name: "Lignin", value: 24.0, display: "24,0 MJ/kg", color: "#F59E0B" },
    { name: "Fette", value: 38.0, display: "36–40 MJ/kg", color: "#FBBF24" },
    { name: "Öle", value: 38.0, display: "36–40 MJ/kg", color: "#FDE68A" }
  ],

  /* ── Elementaranalyse Trockenmasse (Folien 60 & 66) ── */
  elements: {
    main: [
      { sym: "C", name: "Kohlenstoff", pct: "40–47 %", mid: 43.5, color: "#10B981" },
      { sym: "O", name: "Sauerstoff", pct: "40–44 %", mid: 42.0, color: "#34D399" },
      { sym: "H", name: "Wasserstoff", pct: "ca. 6 %", mid: 6.0, color: "#FDE68A" },
      { sym: "N/Rest", name: "Makro- & Mikronährstoffe", pct: "ca. 5–10 %", mid: 8.5, color: "#F59E0B" }
    ],
    macro: ["N (1–5 %)", "K (0,3–5 %)", "Ca (0,3–5 %)", "P (0,05–0,8 %)", "S (0,05–8 %)", "Mg (0,05–1 %)", "Fe (0,005–0,1 %)", "Si (0,05–3 %)"],
    micro: ["B (Bor)", "Mn (Mangan)", "Cu (Kupfer)", "Zn (Zink)", "Mo (Molybdän)", "Cl (Chlor)"]
  },

  /* ── Solarer Nutzungsgrad & FNR-Ertragspresets (Folien 69, 72, 74) ── */
  cropPresets: [
    { name: "KUP (Folie 69 Bsp.)", group: "Beispielrechnung", tme: 12.0, hi: 15.0, g: 1100, fnrMwh: 50, note: "Standard-Klausurbeispiel: 12 t/(ha·a) · 15 MJ/kg = 18 MJ/(m²·a) → η = 0,45 %" },
    { name: "KUP (Pappel, Weide)", group: "Energiepflanze", tme: 12.0, hi: 15.4, g: 1100, fnrMwh: 51, note: "FNR (w = 15 %): 4–18 t/(ha·a) Bandbreite" },
    { name: "Miscanthus (ab 3. Jahr)", group: "Energiepflanze", tme: 15.0, hi: 14.6, g: 1100, fnrMwh: 61, note: "C4-Pflanze! Höchster Festbrennstoff-Ertrag (10–30 t/ha·a)" },
    { name: "Getreideganzpflanzen", group: "Energiepflanze", tme: 13.0, hi: 14.1, g: 1100, fnrMwh: 51, note: "FNR (w = 15 %): 10–18 t/(ha·a) Bandbreite" },
    { name: "Getreidekörner", group: "Energiepflanze", tme: 7.0, hi: 14.0, g: 1100, fnrMwh: 27, note: "FNR (w = 15 %)" },
    { name: "Futtergräser", group: "Energiepflanze", tme: 8.0, hi: 13.6, g: 1100, fnrMwh: 30, note: "z. B. Rohrschwingel (7–13 t/ha·a)" },
    { name: "Holz (Laubwald)", group: "Forst", tme: 5.5, hi: 15.0, g: 1100, fnrMwh: 23, note: "Gesamter Holzzuwachs; Primärnutzung überw. stofflich" },
    { name: "Waldrestholz", group: "Rückstand", tme: 1.0, hi: 15.6, g: 1100, fnrMwh: 4, note: "Verbleibt als energetisch nutzbarer Rest im Wald" },
    { name: "Getreidestroh", group: "Rückstand", tme: 6.0, hi: 14.3, g: 1100, fnrMwh: 24, note: "Hohes Rückstandspotenzial" },
    { name: "Rapsstroh", group: "Rückstand", tme: 4.5, hi: 14.2, g: 1100, fnrMwh: 18, note: "Nebenprodukt der Raps-Ernte" },
    { name: "Landschaftspflegeheu", group: "Rückstand", tme: 4.5, hi: 14.4, g: 1100, fnrMwh: 18, note: "Aus Naturschutz- & Landschaftspflege" }
  ],

  /* ── Korn-/Stroh-Ertragstabelle (Folie 73, t/(ha·a)) ── */
  grainStrawTable: [
    { crop: "Winterweizen", kLow: "4,0–6,0", kMid: "6,0–7,5", kHigh: "7,5–9,5", ratio: "1 : 1,1–1,4", sLow: "4,4–8,4", sMid: "6,6–10,5", sHigh: "8,3–13,3" },
    { crop: "Winterroggen", kLow: "3,0–4,5", kMid: "4,5–5,5", kHigh: "5,5–8,5", ratio: "1 : 1,3–1,5", sLow: "3,9–6,8", sMid: "5,9–8,3", sHigh: "7,2–12,8" },
    { crop: "Triticale", kLow: "3,5–5,0", kMid: "5,0–6,0", kHigh: "6,0–9,0", ratio: "1 : 1,2–1,4", sLow: "4,2–7,0", sMid: "6,0–8,4", sHigh: "7,2–12,8" }
  ],

  /* ── 18 Klausur-Quizfragen (alle 5 Themengebiete) ── */
  quiz: [
    {
      topic: "CO₂ & Statistik",
      slide: "Folie 9",
      q: "Wie hoch ist der primärenergiebezogene CO₂-Emissionsfaktor für einen Scheitholz-Heizkessel (UBA 2025)?",
      options: ["13,8 g/kWh", "143,7 g/kWh", "242,3 g/kWh", "312,7 g/kWh"],
      correct: 0,
      exp: "Scheitholz-Heizkessel liegen bei 13,8 g CO₂-Äq/kWh (Pellet-Ofen 14,0; Pellet-Kessel 17,4). Erdgas liegt bei 242,3 g/kWh, Heizöl bei 312,7 g/kWh."
    },
    {
      topic: "CO₂ & Statistik",
      slide: "Folie 10",
      q: "Welchen Anteil stellte Biomasse 2019 an der gesamten erneuerbaren Wärmebereitstellung (176 TWh) in Deutschland?",
      options: ["23,0 %", "57,9 %", "86,1 % (152 TWh)", "48,6 %"],
      correct: 2,
      exp: "Von 176 TWh erneuerbarer Wärme entfielen 2019 beeindruckende 86,1 % (152 TWh) auf Biomasse, vor allem biogene Festbrennstoffe."
    },
    {
      topic: "CO₂ & Statistik",
      slide: "Folie 11",
      q: "Welche Biomasse-Quelle erzeugte 2019 den größten Anteil am Biomasse-Strom (50,4 TWh)?",
      options: ["Biogene Festbrennstoffe (20,8 %)", "Biogas (57,9 %)", "Biogener Abfallanteil (11,5 %)", "Biomethan (5,3 %)"],
      correct: 1,
      exp: "Biogas dominierte mit 57,9 % der 50,4 TWh Biomasse-Stromerzeugung, gefolgt von Festbrennstoffen (20,8 %) und biogenem Abfall (11,5 %)."
    },
    {
      topic: "CO₂ & Statistik",
      slide: "Folie 16",
      q: "Welcher Holzrohstoff hat in Großfeuerungsanlagen (≥ 1 MW, 13,3 Mio. t) mit 48,6 % den größten Anteil?",
      options: ["Waldderbholz", "Holzpellets", "Altholz", "Scheitholz"],
      correct: 2,
      exp: "Großfeuerungsanlagen nutzen fast zur Hälfte Altholz (48,6 %), danach Landschaftspflegeholz (13,2 %) und Waldrestholz (12,3 %). Waldderbholz liegt nur bei 2,3 %."
    },
    {
      topic: "Kreislauf & Wald",
      slide: "Folie 20",
      q: "Wann wirkt Biomasseanbau nicht nur CO₂-neutral, sondern sogar CO₂-reduzierend?",
      options: ["Wenn Holz im offenen Kamin verbrannt wird", "Wenn der Kohlenstoff dauerhaft stabil eingelagert wird", "Wenn ausschließlich fossile Dünger genutzt werden", "Immer bei Nadelholz"],
      correct: 1,
      exp: "Laut Folie 20 kann Biomasseanbau CO₂-reduzierend wirken, wenn Kohlenstoff dauerhaft in stabilen Substanzen (z. B. Bauholz oder Pflanzenkohle) gespeichert wird."
    },
    {
      topic: "Kreislauf & Wald",
      slide: "Folie 21",
      q: "Welches zusätzliche Treibhausgas entsteht bei der natürlichen Verrottung von Biomasse im Vergleich zur vollständigen Verbrennung?",
      options: ["SO₂ (Schwefeldioxid)", "CH₄ (Methan)", "N₂O (Lachgas)", "O₃ (Ozon)"],
      correct: 1,
      exp: "Bei natürlicher Verrottung wird nicht nur CO₂, sondern unter anaeroben Bedingungen auch deutlich klimaschädlicheres Methan (CH₄) freigesetzt."
    },
    {
      topic: "Kreislauf & Wald",
      slide: "Folie 23",
      q: "In welcher Altersklasse haben Bäume im Wald den höchsten Holzzuwachs und damit die höchste CO₂-Einbindungsrate?",
      options: ["1–20 Jahre", "21–60 Jahre", "81–120 Jahre", "> 160 Jahre"],
      correct: 1,
      exp: "Zwischen 21 und 60 Jahren ist der Zuwachs maximal (16,0 Vfm/ha·a in 21–40 J., 13,9 Vfm/ha·a in 41–60 J.). Danach sinkt er kontinuierlich."
    },
    {
      topic: "Kreislauf & Wald",
      slide: "Folie 22",
      q: "Welches Reservoir speichert global mit Abstand am meisten Kohlenstoff (in Pg = 10¹⁵ g)?",
      options: ["Atmosphäre (702 Pg)", "Pflanzendecke (830 Pg)", "Meer (40.000 Pg)", "Sediment (~20.000.000 Pg)"],
      correct: 3,
      exp: "Das Sediment speichert ca. 20 Mio. Pg Kohlenstoff. Die Atmosphäre (702 Pg) und die Pflanzendecke (830 Pg) sind im Vergleich winzige, aber sehr dynamische Speicher."
    },
    {
      topic: "NaWaRo & TASi",
      slide: "Folie 32",
      q: "Welches energiereiche Nebenprodukt fällt beim Sulfat-/Kraftverfahren in der Papierindustrie an?",
      options: ["Bioethanol", "Schwarzlauge (Alkali-Lignin)", "Raps-Presskuchen", "Holzschliff-Gas"],
      correct: 1,
      exp: "Beim Kraftverfahren wird Lignin mit Natronlauge (7–10 bar) herausgelöst. Es entsteht reiner Zellstoff und Schwarzlauge (Alkali-Lignin), die energetisch verwertet wird."
    },
    {
      topic: "NaWaRo & TASi",
      slide: "Folie 38",
      q: "Welche Grenzwerte gelten seit TASi 2005 für die Deponieklasse DK I?",
      options: ["Glühverlust ≤ 3 Masse-% (TOC ≤ 1 %)", "Glühverlust ≤ 10 Masse-% (TOC ≤ 5 %)", "Glühverlust ≤ 5 Masse-% (TOC ≤ 3 %)", "Kein Grenzwert für Biomasse"],
      correct: 0,
      exp: "TASi 2005 minimiert Organik auf Deponien: DK I erlaubt maximal 3 Masse-% Glühverlust (TOC ≤ 1 %), DK II maximal 5 Masse-% (TOC ≤ 3 %)."
    },
    {
      topic: "NaWaRo & TASi",
      slide: "Folie 50",
      q: "Was ergibt sich aus 1 ha Raps (3,8 t Korn) bei ganzheitlicher Nutzung laut TFZ Straubing?",
      options: ["3,8 t Rapsöl ohne Nebenprodukte", "1,3 t Rapsöl + 2,5 t Presskuchen + 6 t Stroh + 4 t Wurzeln + 40 kg Honig", "2,5 t Rapsöl + 1,3 t Presskuchen", "0,5 t Biodiesel und 10 t Holz"],
      correct: 1,
      exp: "Neben 1,3 t Rapsöl (≙ 120 h / 15 ha Feldarbeit) entstehen 2,5 t Presskuchen (5.500 l Milch), 6 t Stroh, 4 t Wurzeln/Stoppeln und 40 kg Honig."
    },
    {
      topic: "Konversion & Chemie",
      slide: "Folie 40",
      q: "Welche vier Haupt-Konversionspfade unterscheidet die Vorlesung für Biomasse?",
      options: [
        "Verbrennung, Vergärung, Osmose, Elektrolyse",
        "Direkte Verbrennung, thermochemisch, physikalisch-chemisch, biochemisch",
        "Pyrolyse, Photovoltaik, Biogas, Geothermie",
        "Pressung, Hydrierung, Fusion, Kompostierung"
      ],
      correct: 1,
      exp: "Die 4 Hauptpfade sind: (1) Direkte Verbrennung, (2) Thermochemische Umwandlung (Vergasung/Pyrolyse/Verkohlung), (3) Physikalisch-chemische Umwandlung (Pressung/Umesterung) und (4) Biochemische Umwandlung (Biogas/Alkoholgärung)."
    },
    {
      topic: "Konversion & Chemie",
      slide: "Folie 61",
      q: "Wie groß ist der freie Enthalpiebedarf ΔG der Photosynthese pro Mol gebildetem Glukose-Molekül (C₆H₁₂O₆)?",
      options: ["480 kJ/mol", "1.440 kJ/mol", "2.880 kJ/mol", "3.960 kJ/mol"],
      correct: 2,
      exp: "ΔG = 480 kJ/mol CO₂ × 6 mol CO₂ = 2.880 kJ/mol Glukose. Für die Bindung von 1 Mol CO₂ sind 8–10 Photonen nötig."
    },
    {
      topic: "Konversion & Chemie",
      slide: "Folie 66",
      q: "Welcher organische Pflanzenbestandteil hat den höchsten Heizwert?",
      options: ["Zucker (15,6 MJ/kg)", "Zellulose (17,8 MJ/kg)", "Lignin (24,0 MJ/kg)", "Fette & Öle (36–40 MJ/kg)"],
      correct: 3,
      exp: "Fette und Öle erreichen 36–40 MJ/kg — mehr als doppelt so viel wie Zucker (15,6) oder Zellulose (17,8). Unter den Strukturstoffen führt Lignin mit 24,0 MJ/kg."
    },
    {
      topic: "Konversion & Chemie",
      slide: "Folie 65",
      q: "Warum sind C4-Pflanzen (z. B. Mais, Miscanthus) bei Trockenheit und Wärme effizienter als C3-Pflanzen?",
      options: [
        "Geringerer Transpirationskoeffizient (220–350 l/kg) & höheres T-Optimum (~30 °C)",
        "Höherer Transpirationskoeffizient (~800 l/kg)",
        "Sie benötigen kein CO₂",
        "Ihr T-Optimum liegt bei 5 °C"
      ],
      correct: 0,
      exp: "C4-Pflanzen benötigen nur 220–350 l Wasser pro kg TM (C3 Getreide: 500–650 l/kg; Weiden: ~800 l/kg) und haben ihr Optimum bei ca. 30 °C statt ca. 20 °C."
    },
    {
      topic: "Rechnen & Bilanzen",
      slide: "Folie 69",
      q: "Welcher solare Nutzungsgrad ergibt sich im KUP-Beispiel (TME = 12 t/ha·a, Hᵢ = 15 MJ/kg, G = 1.100 kWh/m²·a)?",
      options: ["0,05 %", "0,45 %", "3,0 %", "6,0 %"],
      correct: 1,
      exp: "12·10³ kg/ha · 15 MJ/kg · 10⁻⁴ ha/m² = 18 MJ/(m²·a). Globalstrahlung: 1.100 · 3,6 = 3.960 MJ/(m²·a). η = 18 / 3.960 ≈ 0,45 %."
    },
    {
      topic: "Rechnen & Bilanzen",
      slide: "Folie 70",
      q: "Wie viel Prozent des Bruttogewinns (24 t/ha·a) eines Laubwalds werden durch Pflanzen-Atmung direkt wieder freigesetzt?",
      options: ["ca. 10 % (2,4 t)", "ca. 23,75 % (5,7 t)", "ca. 50 % (12 t)", "ca. 80 % (19,2 t)"],
      correct: 2,
      exp: "Rund 50 % (12 t/ha·a) gehen durch Atmung verloren. Oberirdisch gespeichert werden nur 5,7 t/ha·a (23,75 %)."
    },
    {
      topic: "Rechnen & Bilanzen",
      slide: "Folien 72 & 74",
      q: "Achtung Klausur-Falle! Auf Folie 72 & 74 steht gedruckt „1 GJ = 3,6 MWh“. Wie lautet die physikalisch korrekte Umrechnung?",
      options: [
        "1 MWh = 3,6 GJ (bzw. 1 GJ = 0,2778 MWh)",
        "1 GJ = 3,6 MWh ist korrekt",
        "1 MWh = 36 GJ",
        "1 GJ = 360 kWh"
      ],
      correct: 0,
      exp: "1 MWh = 1.000 kWh = 1.000 · 3,6 MJ = 3.600 MJ = 3,6 GJ! Die Diagrammwerte selbst rechnen korrekt (z. B. 250 GJ/ha ≈ 69,4 MWh/ha)."
    }
  ],

  /* ── 20 Lernkarten (3D Flip Cards) ── */
  flashcards: [
    { cat: "Grundlagen", front: "Definition Regenerative Energien", back: "Alle Energien, die sich — in menschlichen Zeiträumen gemessen — kontinuierlich und auf natürliche Weise erneuern (Folie 19)." },
    { cat: "Grundlagen", front: "Primäre Summenreaktion der Photosynthese", back: "6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂ (erweitert: + 6 H₂O auf beiden Seiten, ΔG = 480 kJ/mol CO₂ bzw. 2.880 kJ/mol Glukose, 8–10 Photonen/mol CO₂)." },
    { cat: "Grundlagen", front: "Was bedeutet „wf“ bei Trockenmasse (TM)?", back: "„wf“ steht in der Brennstofftechnik für wasserfrei (Trockenmasse). Grüne Pflanzen bestehen hingegen zu 80–99 % aus Wasser! (Folien 60 & 66)" },
    { cat: "Statistik", front: "CO₂-Faktor: Scheitholz vs. Erdgas vs. Heizöl (2024)", back: "Scheitholz-Kessel: 13,8 g/kWh · Pellet-Kessel: 17,4 g/kWh · Wärmepumpe Luft: 145,6 g/kWh · Erdgas: 242,3 g/kWh · Heizöl: 312,7 g/kWh (Folie 9)." },
    { cat: "Statistik", front: "EE-Wärme 2019 in Deutschland", back: "176 TWh gesamt — davon 86,1 % (152 TWh) aus Biomasse (überwiegend Festbrennstoffe) (Folie 10)." },
    { cat: "Statistik", front: "Biomasse-Strom 2019 & Top-3-Anteile", back: "50,4 TWh gesamt: Biogas 57,9 % · biogene Festbrennstoffe 20,8 % · biogener Abfall 11,5 % (Folie 11)." },
    { cat: "Statistik", front: "Flächennutzung Deutschland (35,8 Mio. ha)", back: "Landwirtschaft 16,7 Mio. ha (60 % Futter, 22 % Nahrung, 14 % Energie, 2 % Industrie, 2 % Brache) · Wald 11,4 Mio. ha · Siedlung/Verkehr/Wasser 7,7 Mio. ha (Folie 13)." },
    { cat: "Statistik", front: "Größter Brennstoff in Großfeuerungen ≥ 1 MW?", back: "Altholz mit 48,6 % von 13,3 Mio. t — vor Landschaftspflegeholz (13,2 %) und Waldrestholz (12,3 %). Waldderbholz nur 2,3 %! (Folie 16)." },
    { cat: "Statistik", front: "Energieholz in Privathaushalten (2018)", back: "28,2 Mio. Fm gesamt: Scheitholz (Wald) dominiert mit 18,2 Mio. Fm, gefolgt von Holzpellets (2,9 Mio. Fm) und Gartenschneitholz (2,3 Mio. Fm) (Folie 17)." },
    { cat: "Kreislauf", front: "Warum ist Biomasse nicht automatisch klimaneutral bei Verrottung?", back: "Bei der Verrottung unter Sauerstoffmangel entsteht neben CO₂ auch Methan (CH₄), das ein wesentlich höheres Treibhauspotenzial als CO₂ hat (Folie 21)." },
    { cat: "Kreislauf", front: "Alters-Peak für CO₂-Einbindung im Wald", back: "21–60 Jahre! Zuwachs 16,0 Vfm/ha·a (21–40 J.) und 13,9 Vfm/ha·a (41–60 J.). Danach sinkt die Bindungsrate stark ab (Folie 23)." },
    { cat: "NaWaRo & TASi", front: "Sulfat-/Kraftverfahren vs. Holzschliffverfahren", back: "Kraftverfahren: Natronlauge (7–10 bar) → reiner Zellstoff + Schwarzlauge (Alkali-Lignin, energetisch nutzbar). Holzschliff: mechanisch, hoher Ligninanteil, geringwertiges Papier (Folie 32)." },
    { cat: "NaWaRo & TASi", front: "TASi-Grenzwerte seit 2005", back: "DK I: Glühverlust ≤ 3 Masse-% (TOC ≤ 1 %) · DK II: Glühverlust ≤ 5 Masse-% (TOC ≤ 3 %). Minimiert Organik & Deponiegas (Folie 38)." },
    { cat: "NaWaRo & TASi", front: "Kaskadennutzung bei Holz", back: "Erst stoffliche Nutzung (Bauholz, Möbel, Holzwerkstoffe), am Lebensende bzw. bei Nebenprodukten (Sägespäne, Altholz) energetische Verwertung." },
    { cat: "Chemie", front: "Elementarzusammensetzung Trockenmasse (wf)", back: "Kohlenstoff C: 40–47 % · Sauerstoff O: 40–44 % · Wasserstoff H: ca. 6 % + Makro- (N, P, K, Ca, Mg, S, Fe) & Mikronährstoffe (B, Mn, Cu, Zn, Mo) (Folie 60)." },
    { cat: "Chemie", front: "Strahlungsbilanz & PAR-Bereich", back: "Absorption + Reflexion + Transmission = 1. Photosynthetisch aktive Strahlung (PAR): 400–700 nm (~50 % der Gesamtstrahlung). Lichtkompensationspunkt: 4–12 W/m² (Folie 64)." },
    { cat: "Chemie", front: "Transpirationskoeffizienten C4 vs. C3 vs. Weide", back: "C4 (Mais, Miscanthus): 220–350 l/kg · C3 (Getreide): 500–650 l/kg · schnellw. Bäume (Weiden): ca. 800 l/kg (Folie 65)." },
    { cat: "Chemie", front: "Heizwert-Rangliste organischer Stoffe", back: "Zucker 15,6 < Zellulose 17,8 < Stärke 17,9 < Proteine 23,8 < Lignin 24,0 < Fette/Öle 36–40 MJ/kg TM (Folie 66)." },
    { cat: "Bilanzen", front: "Stoffbilanz Eichenwald (Folie 71)", back: "2,65 kg/(m²·a) Brutto − 1,45 Veratmung (~55 %) = 1,20 Netto (3,3 g/m²·d) − 0,65 Verrottung = 0,55 kg/(m²·a) = 5,5 t/(ha·a)." },
    { cat: "Klausur-Falle", front: "Einheiten-Falle: MWh ↔ GJ (Folien 72 & 74)", back: "Korrekt ist 1 MWh = 3,6 GJ (bzw. 1 GJ = 0,2778 MWh). Auf den Folien steht versehentlich der Kehrwert „1 GJ = 3,6 MWh“!" }
  ],

  /* ── Formel-Spickzettel für das Modal ── */
  formulas: [
    { name: "Photosynthese (primär)", eq: "6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂", meta: "Folie 20" },
    { name: "Photosynthese (erweitert)", eq: "6 CO₂ + 12 H₂O (+ dN) + h·ν → C₆H₁₂O₆ + 6 H₂O + 6 O₂", meta: "ΔG = 480 kJ/mol CO₂ = 2.880 kJ/mol Glukose · 8–10 Photonen/mol CO₂ (Folie 61)" },
    { name: "Strahlungsbilanz Blatt", eq: "Absorption + Reflexion + Transmission = 1", meta: "PAR: 400–700 nm (~50 %) · ρ = 0,1–0,4 · LKP: 4–12 W/m² (Folie 64)" },
    { name: "Flächenspezif. Energieertrag", eq: "E = TME · 10³ kg/t · Hᵢ · 10⁻⁴ ha/m²  [MJ/(m²·a)]", meta: "Folie 69 · Bsp. KUP: 12 · 10³ · 15 · 10⁻⁴ = 18 MJ/(m²·a)" },
    { name: "Solarer Nutzungsgrad η", eq: "η = E_Biomasse / (G_kWh · 3,6)  [%]", meta: "Folie 69 · 1.100 kWh/(m²·a) = 3.960 MJ/(m²·a) → 18 / 3.960 = 0,45 %" },
    { name: "Einheiten-Umrechnung (korrekt!)", eq: "1 MWh = 3,6 GJ   |   1 GJ = 0,2778 MWh   |   1 t/ha = 0,1 kg/m²", meta: "Achtung: Folien 72 & 74 drucken versehentlich 1 GJ = 3,6 MWh!" },
    { name: "Netto-Waldzuwachs (Eiche)", eq: "BM = Brutto − Atmung − Verrottung = 2,65 − 1,45 − 0,65 = 0,55 kg/(m²·a)", meta: "Folie 71 · entspricht 5,5 t/(ha·a)" },
    { name: "TASi Deponieklassen", eq: "DK I: GV ≤ 3 % (TOC ≤ 1 %)   |   DK II: GV ≤ 5 % (TOC ≤ 3 %)", meta: "Folie 38 · Seit 2005 in Kraft" }
  ]
};
