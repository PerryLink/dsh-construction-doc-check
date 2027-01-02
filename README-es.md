# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Verificador de directorios de archivo de obra para DeepSeek Harness: comprueba 12 categorías documentales obligatorias por ruta relativa y señala versiones duplicadas obsoletas o archivos de cero bytes—sin conexión, solo lectura y sin abrir el contenido de los archivos.

![Tarjeta de herramienta dsh-construction-doc-check](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### Prueba esto primero tras instalar

> Escanea el directorio de archivo de obra incluido y dime qué categorías están completas y cuáles faltan.

## Descripción general

`dsh-construction-doc-check` es un verificador local de solo lectura para controladores documentales de obra, supervisores y propietarios de proyectos (y el reemplazo recomendado del obsoleto `dsh-settlement-docs`). Sin necesidad de preparar primero una hoja de cálculo manual, recorre la carpeta de archivo por ruta relativa y tamaño frente a 14 reglas versionadas (12 categorías obligatorias + 2 comprobaciones de conjunto).

## Inicio rápido

### 1. Instalar el plugin

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. Ejecutar con el ejemplo incluido

Pregunta a DeepSeek Harness en el chat:

> Escanea el directorio de archivo de obra incluido y dime qué categorías están completas y cuáles faltan.

O ejecuta el script de verificación local:

```bash
node samples/quickstart/run.mjs --check
```

Escanea `samples/quickstart/input/archive` (7 directorios, 12 archivos) y devuelve la cobertura por categoría junto con `resultJson`.

![Ejemplo de inicio rápido dsh-construction-doc-check](docs/assets/quickstart.png)

## Capacidades principales

- **12 categorías por ruta relativa (CD-001…CD-030)**: Coincide tanto con nombres de carpeta como de archivo sin depender de la extensión.
- **2 comprobaciones a nivel de conjunto**: `CD-040` detecta duplicados de versiones obsoletas (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, etc.); `CD-041` señala archivos de cero bytes por separado manteniendo la categoría como presente.
- **Paquete de reglas versionado y puerta de citas**: Las reglas viven en `rules/construction-doc-check.yaml` (`2026.1`); `check:citations` verifica citas literales en `rules/evidence/clauses.md`, limitando principios a `warn` y normas internas a `info`.
- **Cero lectura de contenido**: Inspecciona solo árboles de directorios, rutas relativas y tamaños en bytes, ideal para archivos de miles de documentos.

## Cómo funciona

Ejecutado en ESM puro sin conexión, recorre `dir` respetando `maxDepth` y `skipDirs`, evalúa las 12 reglas de ruta y 2 reglas de conjunto y devuelve un resumen Markdown, `warnings` y `resultJson`.

![Flujo dsh-construction-doc-check](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `construction_doc_check` | R0 (Solo lectura) | Escanea la carpeta de archivo de obra `dir` para verificar 12 categorías obligatorias, duplicados de versión y archivos de cero bytes |

Consulta parámetros (`dir`, `rulePackFile`, `maxDepth`) y normas en [docs/configuration.md](docs/configuration.md).

## Configuración

Sobrescribe `rulePackFile` (por defecto `rules/construction-doc-check.yaml`) y `timeoutMs` (por defecto `120000`) en `cordis.patch.yml`. Los límites de escaneo (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) se definen en la sección `scan` del paquete de reglas. Detalles completos en [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo lectura y solo nombres**: Nunca abre el contenido de archivos, no escribe en disco, no realiza llamadas de red ni invoca modelos externos.
- **Presencia ≠ cumplimiento**: No revisa contenido, firmas ni número de copias; una ausencia indica solo que no hubo ruta coincidente.
- **Advertencias transparentes**: Directorios sin permisos, truncamiento por `maxDepth` y carpetas vacías aparecen en `warnings`.

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo PTC predeterminado de `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Escáner local de directorios de solo lectura
<!-- /automd:compat -->

## Extensiones y uso avanzado

- Personaliza `rules/construction-doc-check.yaml` para normas locales de archivo de obra y pásalo mediante `rulePackFile`.
- Sobrescribe `maxDepth` en cada invocación sin editar el perfil.

## Preguntas frecuentes

**P: ¿Los archivos de cero bytes cuentan como faltantes?**
R: No. Presencia y utilidad se informan por separado: cuentan como presentes mientras `CD-041` alerta que están vacíos.

**P: ¿Abre mis PDF, Word o planos CAD?**
R: No. Solo inspecciona rutas relativas, nombres y tamaños en bytes.

**P: ¿Qué directorios se omiten por defecto?**
R: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿` y `旧版备份` (configurables en `scan.skipDirs`).

## Ecosistema e interoperabilidad

- Reemplazo recomendado del obsoleto `dsh-settlement-docs`; se combina con `dsh-site-log-check` y `dsh-progress-payment`.
- Explora todos los plugins de PerryLink en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado bajo [Apache-2.0](LICENSE).
