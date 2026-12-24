# dsh-construction-doc-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

Verificador de directorios de archivos de construcción para DeepSeek Harness: verifica 12 categorías obligatorias por ruta relativa y señala duplicados de versiones obsoletas o archivos de cero bytes; inspección sin conexión, de solo lectura y únicamente por nombre de archivo.

![dsh-construction-doc-check tool card](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

## Descripción general

`dsh-construction-doc-check` es un verificador local de directorios de solo lectura para controladores de documentación de construcción, supervisores de obra y propietarios de proyectos (y el reemplazo recomendado para el obsoleto `dsh-settlement-docs`). Sin necesidad de crear una hoja de cálculo previa, escanea una carpeta de archivo por ruta relativa y tamaño frente a 14 reglas versionadas (12 categorías obligatorias + 2 verificaciones a nivel de colección).

## Inicio rápido

### 1. Instalar el complemento

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. Ejecutar con el ejemplo incluido

Pregunte en el chat de DeepSeek Harness:

> Scan the bundled construction archive directory and tell me which document categories are present and which are missing.

O ejecute el script de verificación incluido:

```bash
node samples/quickstart/run.mjs --check
```

El complemento escanea `samples/quickstart/input/archive` (7 directorios, 12 archivos) y genera la cobertura por categoría más `resultJson` estructurado.

![dsh-construction-doc-check quickstart example](docs/assets/quickstart.png)

## Capacidades principales

- **12 verificaciones de categoría por ruta relativa (CD-001…CD-030)**: Coincide con nombres de carpeta y archivo (p. ej., `危大工程/模板工程验收记录.docx`) sin importar la extensión.
- **2 verificaciones a nivel de colección**: `CD-040` detecta posibles duplicados de versiones obsoletas (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, etc.); `CD-041` señala archivos de cero bytes por separado manteniendo la categoría como presente.
- **Paquete de reglas basado en datos y control de citas**: Las reglas residen en `rules/construction-doc-check.yaml` (versión `2026.1`); `check:citations` valida extractos frente a `rules/evidence/clauses.md`, limitando las reglas de principio a `warn` y las institucionales a `info`.
- **Cero lectura de contenido**: Inspecciona únicamente árboles de directorios, rutas relativas y tamaños en bytes.

## Cómo funciona

Como ESM puro sin conexión, la herramienta recorre `dir` dentro de los límites `maxDepth` y `skipDirs`, evalúa las 12 reglas de ruta y 2 de colección y devuelve un recibo Markdown, `warnings` y `resultJson`.

![dsh-construction-doc-check workflow](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `construction_doc_check` | R0 (Solo lectura) | Escanea una carpeta de archivo de construcción (`dir`) en busca de 12 categorías obligatorias, duplicados de versión y archivos de cero bytes |

Consulte [docs/configuration.md](docs/configuration.md) para parámetros (`dir`, `rulePackFile`, `maxDepth`), valores predeterminados y normas de referencia.

## Configuración

Anule `rulePackFile` (predeterminado `rules/construction-doc-check.yaml`) y `timeoutMs` (predeterminado `120000`) en `cordis.patch.yml`. Los límites de escaneo (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) se definen en el paquete de reglas. Detalles completos en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y solo nombres de archivo**: Nunca abre el contenido de los archivos, no escribe en disco, no realiza llamadas de red ni invoca modelos externos.
- **Presencia ≠ cumplimiento**: No inspecciona contenido, firmas ni número de copias; una categoría faltante indica que no se encontró ruta coincidente.
- **Advertencias explícitas de escaneo**: Los directorios ilegibles, el truncamiento de profundidad y las carpetas vacías se muestran en `warnings`.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Escáner de directorios de solo lectura sin conexión
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **5,136** (2026-10-23 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-construction-doc-check); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Personalice `rules/construction-doc-check.yaml` para normas regionales y pase su ruta mediante `rulePackFile`.
- Anule `maxDepth` por invocación sin editar la configuración del perfil.

## Preguntas frecuentes

**P: ¿Los archivos de cero bytes se cuentan como categorías faltantes?**
R: No. La presencia y la usabilidad se informan por separado; los archivos de cero bytes cuentan como presentes mientras `CD-041` los marca como inutilizables.

**P: ¿Abre mis PDF, documentos Word o archivos CAD?**
R: No. Solo se inspeccionan rutas relativas, nombres de archivo y tamaños en bytes.

**P: ¿Qué directorios se omiten de forma predeterminada?**
R: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿` y `旧版备份` (configurable en `scan.skipDirs`).

## Ecosistema e interoperabilidad

- Reemplazo recomendado para el obsoleto [dsh-settlement-docs](https://github.com/PerryLink/dsh-settlement-docs); se combina con [dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check) y [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment).
- Explore los 99 complementos DSH de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Bajo licencia [Apache-2.0](LICENSE).

<!-- automd:footer -->
