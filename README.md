# unit-test-skill

Uma skill (instrução em Markdown) que ensina qualquer IA a escrever testes unitários de qualidade, em qualquer linguagem.

## Como ela trabalha

1. Lê o código e usa o framework de testes que o projeto já tem.
2. Lista os casos de teste numa tabela (classes de equivalência, valores-limite, erros, datas).
3. **Pergunta as decisões de negócio** que o código não deixa claras, com exemplos e consequências. Ela não chuta o resultado esperado.
4. Espera seu "ok". Escreva "direto" para pular essa parada.
5. Escreve, roda e revisa os testes ("este teste falharia se o código tivesse um bug aqui?").

O passo 3 é o papel do profissional de qualidade: testar não é só confirmar o que o código faz, é descobrir o que ele deveria fazer.

## Estrutura

```
SKILL.md                      # a skill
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
