# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Verzeichnisprüfer für Baudokumentationsarchive in DeepSeek Harness: prüft 12 Pflichtdokumentkategorien anhand relativer Pfade und meldet veraltete Versionsduplikate sowie Null-Byte-Dateien—offline, schreibgeschützt, ohne Dateiinhalte zu öffnen.

![dsh-construction-doc-check Werkzeugkarte](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### Direkt nach der Installation ausprobieren

> Scanne das mitgelieferte Baudokumentationsverzeichnis und nenne mir vorhandene sowie fehlende Kategorien.

## Überblick

`dsh-construction-doc-check` ist ein lokaler Nur-Lese-Verzeichnisprüfer für Baudokumentationsverantwortliche, Bauüberwachung und Bauherren (und der empfohlene Nachfolger des veralteten `dsh-settlement-docs`). Ohne vorherige manuelle Liste durchläuft das Plugin den Archivordner nach relativem Pfad und Dateigröße gegen 14 versionierte Regeln (12 Pflichtkategorien + 2 Sammlungsprüfungen).

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. Mit dem mitgelieferten Beispiel ausführen

In DeepSeek Harness fragen:

> Scanne das mitgelieferte Baudokumentationsverzeichnis und nenne mir vorhandene sowie fehlende Kategorien.

Oder das lokale Prüfskript ausführen:

```bash
node samples/quickstart/run.mjs --check
```

Das Plugin scannt `samples/quickstart/input/archive` (7 Verzeichnisse, 12 Dateien) und gibt die Kategorienabdeckung samt `resultJson` aus.

![dsh-construction-doc-check Schnellstart](docs/assets/quickstart.png)

## Kernfunktionen

- **12 Kategorien per relativem Pfad (CD-001…CD-030)**: Berücksichtigt Ordner- und Dateinamen unabhängig von der Dateiendung.
- **2 Sammlungsprüfungen**: `CD-040` meldet veraltete Versionsduplikate (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2` usw.); `CD-041` kennzeichnet Null-Byte-Dateien separat, während die Kategorie weiterhin als vorhanden zählt.
- **Datengetriebenes Regelpaket & Zitat-Gate**: Regeln liegen in `rules/construction-doc-check.yaml` (`2026.1`); `check:citations` prüft wörtliche Auszüge in `rules/evidence/clauses.md` (Prinzipregeln max. `warn`, Hausregeln max. `info`).
- **Kein Inhaltszugriff**: Prüft nur Verzeichnisbaum, relative Pfade und Bytegrößen—schnell auch bei tausenden Dateien.

## Funktionsweise

Als reines Offline-ESM durchläuft das Werkzeug `dir` innerhalb von `maxDepth` und `skipDirs`, wertet 12 Pfad- und 2 Sammlungsregeln aus und liefert Markdown-Bericht, `warnings` und `resultJson`.

![dsh-construction-doc-check Ablaufdiagramm](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Befehle, Werkzeuge & UI

| Werkzeug | Risikostufe | Zweck |
|---|---|---|
| `construction_doc_check` | R0 (Nur-Lese) | Scannt das Baudokumentationsverzeichnis `dir` auf 12 Pflichtkategorien, Versionsduplikate und Null-Byte-Dateien |

Parameter (`dir`, `rulePackFile`, `maxDepth`) und Normen in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Überschreiben Sie `rulePackFile` (Standard `rules/construction-doc-check.yaml`) und `timeoutMs` (Standard `120000`) in `cordis.patch.yml`. Scan-Grenzen (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) sind im Abschnitt `scan` des Regelpakets definiert. Details in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Nur-Lese & nur Dateinamen**: Öffnet niemals Dateiinhalte, schreibt nichts auf die Festplatte, keine Netzwerkaufrufe und keine externen Modelle.
- **Vorhanden ≠ konform**: Prüft weder Inhalt noch Unterschriften oder Exemplarzahlen; fehlend bedeutet lediglich keinen passenden Pfad im Archiv.
- **Klare Scan-Warnungen**: Unlesbare Ordner, Tiefenbegrenzung und leere Verzeichnisse erscheinen in `warnings`.

## Kompatibilität

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den `0.4.1-alpha.1` PTC-Standardmodus) · Node.js `^24.22.3 || >=26.13.1` · Lokaler Nur-Lese-Verzeichnisscanner
<!-- /automd:compat -->

## Erweiterungen & fortgeschrittene Nutzung

- Passen Sie `rules/construction-doc-check.yaml` an regionale Archivvorgaben an und übergeben Sie den Pfad per `rulePackFile`.
- Überschreiben Sie `maxDepth` pro Aufruf ohne Profiländerung.

## FAQ

**F: Zählen Null-Byte-Dateien als fehlende Kategorie?**
A: Nein. Vorhandensein und Nutzbarkeit werden getrennt berichtet: Die Kategorie gilt als vorhanden, während `CD-041` die leere Datei meldet.

**F: Werden meine PDFs, Word-Dokumente oder CAD-Zeichnungen geöffnet?**
A: Nein. Es werden ausschließlich relative Pfade, Dateinamen und Bytegrößen gelesen.

**F: Welche Verzeichnisse werden standardmäßig übersprungen?**
A: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿` und `旧版备份` (anpassbar unter `scan.skipDirs`).

## Ökosystem & Interoperabilität

- Empfohlener Nachfolger des veralteten `dsh-settlement-docs`; arbeitet zusammen mit `dsh-site-log-check` und `dsh-progress-payment`.
- Alle PerryLink-Plugins in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

`pnpm run check` führt `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` aus.

Lizenziert unter [Apache-2.0](LICENSE).
