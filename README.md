# unit-test-skill

Uma skill (instruÃ§Ã£o em Markdown) que ensina qualquer IA a escrever testes unitÃ¡rios de qualidade, em qualquer linguagem.

> Status: a skill (`SKILL.md`) ainda estÃ¡ em discussÃ£o. Este repositÃ³rio jÃ¡ traz os cÃ³digos de exemplo para testÃ¡-la.

## Estrutura

```
SKILL.md                      # a skill (em breve)
examples/
  python/pricing.py           # funÃ§Ã£o pura: cupom, frete, arredondamento
  javascript/cpf.js           # funÃ§Ã£o pura com muitas bordas
  javascript/subscription.js  # serviÃ§o com dependÃªncias (repo, relÃ³gio, e-mail)
```

Os exemplos nÃ£o tÃªm testes de propÃ³sito. PeÃ§a para a IA gerar os testes usando a skill e compare o resultado.

## Como usar

A skill Ã© um Ãºnico arquivo Markdown. Qualquer IA que aceite instruÃ§Ãµes em texto consegue usÃ¡-la.

### Claude Code

```bash
mkdir -p ~/.claude/skills/unit-tests
curl -o ~/.claude/skills/unit-tests/SKILL.md https://raw.githubusercontent.com/BrunoLopes2160/unit-test-skill/main/SKILL.md
```

Depois peÃ§a: `escreva testes unitÃ¡rios para examples/python/pricing.py`.

### Cursor, Copilot, Codex, Gemini CLI

Copie o conteÃºdo de `SKILL.md` para o arquivo de instruÃ§Ãµes da ferramenta, na raiz do seu projeto:

| Ferramenta     | Arquivo                               |
|----------------|---------------------------------------|
| Cursor         | `.cursor/rules/unit-tests.mdc`        |
| GitHub Copilot | `.github/copilot-instructions.md`     |
| Codex / outros | `AGENTS.md`                           |
| Gemini CLI     | `GEMINI.md`                           |

### IA local (Ollama, LM Studio)

Com [aider](https://aider.chat):

```bash
aider --model ollama_chat/qwen2.5-coder:14b --read SKILL.md examples/python/pricing.py
```

Com [Continue](https://continue.dev) no VS Code: adicione `SKILL.md` como regra (`.continue/rules/`) e use o modelo local.

Com Open WebUI ou LM Studio: cole o conteÃºdo de `SKILL.md` no *system prompt*.

Modelos pequenos (atÃ© 8B) seguem instruÃ§Ãµes longas com dificuldade. Prefira 14B ou mais para cÃ³digo.

### ChatGPT, Claude.ai, Gemini (web)

Cole `SKILL.md` no inÃ­cio da conversa (ou em instruÃ§Ãµes do projeto/GPT) e depois cole o cÃ³digo a testar.

## Rodando os testes gerados

```bash
# Python
pip install pytest && pytest

# JavaScript (Node 18+, sem dependÃªncias)
node --test
```
