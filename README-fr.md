# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Vérificateur de répertoires d'archives de chantier pour DeepSeek Harness : contrôle 12 catégories documentaires obligatoires par chemin relatif et signale les doublons de versions obsolètes ou les fichiers vides—hors ligne, en lecture seule et sans ouvrir le contenu des fichiers.

![Carte d'outil dsh-construction-doc-check](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### À essayer juste après l'installation

> Scanne le répertoire d'archives de chantier fourni et indique-moi quelles catégories sont présentes et lesquelles manquent.

## Aperçu

`dsh-construction-doc-check` est un contrôleur local en lecture seule destiné aux gestionnaires documentaires de chantier, maîtres d'œuvre et maîtres d'ouvrage (et le remplaçant recommandé de `dsh-settlement-docs`, désormais obsolète). Sans tableur manuel préalable, il parcourt le dossier d'archives par chemin relatif et taille face à 14 règles versionnées (12 catégories obligatoires + 2 contrôles d'ensemble).

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. Tester avec l'exemple fourni

Demandez dans DeepSeek Harness :

> Scanne le répertoire d'archives de chantier fourni et indique-moi quelles catégories sont présentes et lesquelles manquent.

Ou lancez le script local de vérification :

```bash
node samples/quickstart/run.mjs --check
```

Il scanne `samples/quickstart/input/archive` (7 répertoires, 12 fichiers) et produit la couverture par catégorie ainsi que `resultJson`.

![Exemple de démarrage rapide dsh-construction-doc-check](docs/assets/quickstart.png)

## Capacités principales

- **12 catégories par chemin relatif (CD-001…CD-030)** : Reconnaît à la fois les noms de dossiers et de fichiers quelle que soit l'extension.
- **2 contrôles d'ensemble** : `CD-040` détecte les doublons de versions obsolètes (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, etc.) ; `CD-041` signale les fichiers de zéro octet séparément tout en comptant la catégorie comme présente.
- **Jeu de règles et porte de citations** : Règles dans `rules/construction-doc-check.yaml` (`2026.1`) ; `check:citations` vérifie les extraits exacts dans `rules/evidence/clauses.md` (principes plafonnés à `warn`, règles internes à `info`).
- **Aucune lecture de contenu** : Inspecte uniquement l'arborescence, les chemins relatifs et les tailles en octets, rapide sur des milliers de fichiers.

## Fonctionnement

En ESM pur hors ligne, l'outil parcourt `dir` selon `maxDepth` et `skipDirs`, évalue les 12 règles de chemin et 2 règles d'ensemble et renvoie un rapport Markdown, `warnings` et `resultJson`.

![Diagramme de flux dsh-construction-doc-check](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
|---|---|---|
| `construction_doc_check` | R0 (Lecture seule) | Scanne le dossier d'archives de chantier `dir` pour contrôler 12 catégories obligatoires, les doublons de versions et les fichiers vides |

Paramètres (`dir`, `rulePackFile`, `maxDepth`) et normes dans [docs/configuration.md](docs/configuration.md).

## Configuration

Surchargez `rulePackFile` (`rules/construction-doc-check.yaml` par défaut) et `timeoutMs` (`120000` par défaut) dans `cordis.patch.yml`. Les limites de scan (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) figurent dans la section `scan` du jeu de règles. Détails dans [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et restrictions connues

- **Lecture seule et noms uniquement** : N'ouvre jamais le contenu des fichiers, n'écrit rien sur disque, aucun appel réseau ni modèle externe.
- **Présence ≠ conformité** : Ne vérifie ni le contenu, ni les signatures, ni le nombre d'exemplaires ; une absence signifie uniquement qu'aucun chemin correspondant n'a été trouvé.
- **Alertes explicites** : Répertoires inaccessibles, limite `maxDepth` et dossiers vides sont listés dans `warnings`.

## Compatibilité

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Scanner local de répertoires en lecture seule
<!-- /automd:compat -->

## Extensions et utilisation avancée

- Adaptez `rules/construction-doc-check.yaml` aux normes locales d'archivage et passez son chemin via `rulePackFile`.
- Surchargez `maxDepth` par appel sans modifier le profil.

## FAQ

**Q : Les fichiers de zéro octet sont-ils comptés comme manquants ?**
R : Non. Présence et utilisabilité sont séparées : la catégorie compte comme présente tandis que `CD-041` signale le fichier vide.

**Q : L'outil ouvre-t-il mes PDF, Word ou plans CAO ?**
R : Non. Seuls les chemins relatifs, noms de fichiers et tailles en octets sont lus.

**Q : Quels répertoires sont ignorés par défaut ?**
R : `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿` et `旧版备份` (configurables via `scan.skipDirs`).

## Écosystème et interopérabilité

- Remplaçant recommandé de `dsh-settlement-docs` (obsolète) ; se combine avec `dsh-site-log-check` et `dsh-progress-payment`.
- Liste complète des plugins PerryLink dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

`pnpm run check` exécute `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Sous licence [Apache-2.0](LICENSE).
