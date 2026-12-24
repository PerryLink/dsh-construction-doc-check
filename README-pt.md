# dsh-construction-doc-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

Verificador de diretórios de arquivo de construção para DeepSeek Harness: verifica 12 categorias obrigatórias por caminho relativo e sinaliza duplicatas de versões antigas ou arquivos de zero bytes — inspeção offline, somente leitura e apenas por nome de arquivo.

![dsh-construction-doc-check tool card](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

## Visão geral

`dsh-construction-doc-check` é um verificador local de diretórios somente leitura para controladores de documentação de obra, supervisores e proprietários de projetos (e a substituição recomendada para o obsoleto `dsh-settlement-docs`). Sem exigir uma planilha manual antes, ele analisa uma pasta de arquivo por caminho relativo e tamanho contra 14 regras versionadas (12 categorias obrigatórias + 2 verificações em nível de coleção).

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. Executar com o exemplo incluído

Pergunte no chat do DeepSeek Harness:

> Scan the bundled construction archive directory and tell me which document categories are present and which are missing.

Ou execute o script de verificação incluído:

```bash
node samples/quickstart/run.mjs --check
```

O plugin examina `samples/quickstart/input/archive` (7 diretórios, 12 arquivos) e gera a cobertura por categoria mais `resultJson` estruturado.

![dsh-construction-doc-check quickstart example](docs/assets/quickstart.png)

## Principais recursos

- **12 verificações de categoria por caminho relativo (CD-001…CD-030)**: Corresponde a nomes de pastas e arquivos (ex.: `危大工程/模板工程验收记录.docx`) independentemente da extensão.
- **2 verificações em nível de coleção**: `CD-040` sinaliza possíveis duplicatas de versões obsoletas (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, etc.); `CD-041` marca arquivos de zero bytes separadamente mantendo a categoria como presente.
- **Pacote de regras orientado a dados e gate de citações**: As regras ficam em `rules/construction-doc-check.yaml` (versão `2026.1`); `check:citations` valida trechos contra `rules/evidence/clauses.md`, limitando regras de princípio a `warn` e institucionais a `info`.
- **Zero leitura de conteúdo**: Inspeciona apenas árvores de diretórios, caminhos relativos e tamanhos em bytes.

## Como funciona

Como ESM puro offline, a ferramenta percorre `dir` dentro dos limites `maxDepth` e `skipDirs`, avalia as 12 regras de caminho e 2 de coleção e retorna um recibo Markdown, `warnings` e `resultJson`.

![dsh-construction-doc-check workflow](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `construction_doc_check` | R0 (Somente leitura) | Varre uma pasta de arquivo de construção (`dir`) em busca de 12 categorias obrigatórias, duplicatas de versão e arquivos de zero bytes |

Consulte [docs/configuration.md](docs/configuration.md) para parâmetros (`dir`, `rulePackFile`, `maxDepth`), padrões e normas referenciadas.

## Configuração

Substitua `rulePackFile` (padrão `rules/construction-doc-check.yaml`) e `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Limites de varredura (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) são definidos no pacote de regras. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e apenas nomes de arquivo**: Nunca abre conteúdo de arquivos, não grava em disco, não faz chamadas de rede nem invoca modelos externos.
- **Presença ≠ conformidade**: Não inspeciona conteúdo, assinaturas ou número de cópias; uma categoria ausente indica que nenhum caminho correspondente foi encontrado.
- **Avisos explícitos de varredura**: Diretórios ilegíveis, truncamento de profundidade e pastas vazias aparecem em `warnings`.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · Scanner de diretórios offline somente leitura
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **5,136** (2026-10-23 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-construction-doc-check); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Personalize `rules/construction-doc-check.yaml` para normas regionais e passe seu caminho via `rulePackFile`.
- Substitua `maxDepth` por invocação sem editar a configuração do perfil.

## Perguntas frequentes

**P: Arquivos de zero bytes contam como categorias ausentes?**
R: Não. Presença e usabilidade são relatadas separadamente; arquivos de zero bytes contam como presentes enquanto `CD-041` os sinaliza como inutilizáveis.

**P: Ele abre meus PDFs, documentos Word ou arquivos CAD?**
R: Não. Apenas caminhos relativos, nomes de arquivos e tamanhos em bytes são inspecionados.

**P: Quais diretórios são ignorados por padrão?**
R: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿` e `旧版备份` (configurável em `scan.skipDirs`).

## Ecossistema e interoperabilidade

- Substituição recomendada para o obsoleto [dsh-settlement-docs](https://github.com/PerryLink/dsh-settlement-docs); combina com [dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check) e [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment).
- Navegue por todos os 99 plugins DSH da PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
