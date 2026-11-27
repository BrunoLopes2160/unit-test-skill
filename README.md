# unit-test-skill

Uma skill (instrução em Markdown) que ensina qualquer IA a escrever testes unitários de qualidade, em qualquer linguagem.

> Status: a skill (`SKILL.md`) ainda está em discussão. Este repositório já traz os códigos de exemplo para testá-la.

## Estrutura

```
SKILL.md                      # a skill (em breve)
examples/
  python/pricing.py           # função pura: cupom, frete, arredondamento
  javascript/cpf.js           # função pura com muitas bordas
  javascript/subscription.js  # serviço com dependências (repo, relógio, e-mail)
```

Os exemplos não têm testes de propósito. Peça para a IA gerar os testes usando a skill e compare o resultado.

## Como usar

A skill é um único arquivo Markdown. Qualquer IA que aceite instruções em texto consegue usá-la.

### Claude Code

```bash
mkdir -p ~/.claude/skills/unit-tests
curl -o ~/.claude/skills/unit-tests/SKILL.md https://raw.githubusercontent.com/BrunoLopes2160/unit-test-skill/main/SKILL.md
```

Depois peça: `escreva testes unitários para examples/python/pricing.py`.

### Cursor, Copilot, Codex, Gemini CLI

Copie o conteúdo de `SKILL.md` para o arquivo de instruções da ferramenta, na raiz do seu projeto:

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

Com Open WebUI ou LM Studio: cole o conteúdo de `SKILL.md` no *system prompt*.

Modelos pequenos (até 8B) seguem instruções longas com dificuldade. Prefira 14B ou mais para código.

### ChatGPT, Claude.ai, Gemini (web)

Cole `SKILL.md` no início da conversa (ou em instruções do projeto/GPT) e depois cole o código a testar.

## Rodando os testes gerados

```bash
# Python
pip install pytest && pytest

# JavaScript (Node 18+, sem dependências)
node --test
```
