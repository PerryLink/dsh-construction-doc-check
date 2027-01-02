# dsh-construction-doc-check

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Verificador de diretórios de arquivo de obra para DeepSeek Harness: confere 12 categorias documentais obrigatórias por caminho relativo e sinaliza duplicatas de versões antigas ou arquivos de zero byte—offline, somente leitura, sem abrir o conteúdo dos arquivos.

![Cartão da ferramenta dsh-construction-doc-check](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

### Experimente logo após instalar

> Faça a varredura do diretório de arquivo de obra incluído e informe quais categorias estão presentes e quais estão faltando.

## Visão geral

`dsh-construction-doc-check` é um verificador local somente leitura para controladores documentais de obra, fiscais e contratantes (e o substituto recomendado do obsoleto `dsh-settlement-docs`). Sem exigir uma planilha manual prévia, ele percorre a pasta de arquivo por caminho relativo e tamanho frente a 14 regras versionadas (12 categorias obrigatórias + 2 checagens de conjunto).

## Início rápido

### 1. Instalar o plugin

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. Executar com o exemplo incluído

Peça ao DeepSeek Harness no chat:

> Faça a varredura do diretório de arquivo de obra incluído e informe quais categorias estão presentes e quais estão faltando.

Ou execute o script local de verificação:

```bash
node samples/quickstart/run.mjs --check
```

O plugin varre `samples/quickstart/input/archive` (7 diretórios, 12 arquivos) e retorna a cobertura por categoria mais `resultJson`.

![Exemplo de início rápido dsh-construction-doc-check](docs/assets/quickstart.png)

## Recursos principais

- **12 categorias por caminho relativo (CD-001…CD-030)**: Faz correspondência tanto em nomes de pastas quanto de arquivos, independentemente da extensão.
- **2 checagens em nível de conjunto**: `CD-040` sinaliza duplicatas de versões antigas (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2` etc.); `CD-041` alerta arquivos de zero byte separadamente enquanto mantém a categoria como presente.
- **Pacote de regras e porta de citações**: As regras ficam em `rules/construction-doc-check.yaml` (`2026.1`); `check:citations` confere trechos literais em `rules/evidence/clauses.md`, limitando princípios a `warn` e normas internas a `info`.
- **Zero leitura de conteúdo**: Inspeciona apenas árvore de diretórios, caminhos relativos e tamanhos em bytes, rápido mesmo em acervos com milhares de arquivos.

## Como funciona

Em ESM puro offline, percorre `dir` sob limites de `maxDepth` e `skipDirs`, avalia as 12 regras de caminho e 2 regras de conjunto e retorna recibo Markdown, `warnings` e `resultJson`.

![Fluxograma dsh-construction-doc-check](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `construction_doc_check` | R0 (Somente leitura) | Varre a pasta de arquivo de obra `dir` para checar 12 categorias obrigatórias, duplicatas de versão e arquivos de zero byte |

Veja parâmetros (`dir`, `rulePackFile`, `maxDepth`) e padrões referenciados em [docs/configuration.md](docs/configuration.md).

## Configuração

Personalize `rulePackFile` (padrão `rules/construction-doc-check.yaml`) e `timeoutMs` (padrão `120000`) em `cordis.patch.yml`. Os limites de varredura (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) ficam na seção `scan` do pacote de regras. Detalhes completos em [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente leitura e apenas nomes**: Nunca abre o conteúdo dos arquivos, não grava em disco, não faz chamadas de rede nem chama modelos externos.
- **Presença ≠ conformidade**: Não avalia conteúdo, assinaturas nem quantidade de vias; ausência indica apenas que nenhum caminho correspondente foi encontrado.
- **Avisos explícitos**: Diretórios sem permissão, limite de `maxDepth` e pastas vazias são registrados em `warnings`.

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC padrão da `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Scanner local de diretórios somente leitura
<!-- /automd:compat -->

## Extensões e uso avançado

- Adapte `rules/construction-doc-check.yaml` às normas locais de arquivo de obra e informe o caminho em `rulePackFile`.
- Sobrescreva `maxDepth` por chamada sem alterar a configuração do perfil.

## Perguntas frequentes

**P: Arquivos de zero byte contam como faltantes?**
R: Não. Presença e usabilidade são relatadas separadamente: contam como presentes enquanto `CD-041` alerta que estão vazios.

**P: O plugin abre meus PDFs, Word ou desenhos CAD?**
R: Não. Apenas caminhos relativos, nomes e tamanhos em bytes são inspecionados.

**P: Quais diretórios são ignorados por padrão?**
R: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿` e `旧版备份` (ajustáveis em `scan.skipDirs`).

## Ecossistema e interoperabilidade

- Substituto recomendado do obsoleto `dsh-settlement-docs`; combina com `dsh-site-log-check` e `dsh-progress-payment`.
- Veja todos os plugins da PerryLink em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licenciado sob [Apache-2.0](LICENSE).
