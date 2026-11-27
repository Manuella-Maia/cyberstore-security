# Plano de testes da tela de login

Este documento descreve os casos previstos para o simulador de login do CyberStore Security. O objetivo é verificar como o simulador avalia as credenciais, quando aplica o bloqueio e como a página comunica cada resultado à pessoa que tenta entrar.

Os casos usam credenciais fictícias. O limite de três tentativas inválidas segue a regra descrita no [README do projeto](../../README.md).

---

## 1. Regras de autenticação

| Caso | Condição inicial | Ação | Resultado esperado |
| --- | --- | --- | --- |
| LOGIN-01 | Acesso desbloqueado | Informar credenciais válidas. | O simulador aceita as credenciais e confirma o acesso. |
| LOGIN-02 | Uma tentativa inválida anterior | Informar credenciais inválidas pela segunda vez. | O simulador recusa o acesso e ainda permite uma nova tentativa. |
| LOGIN-03 | Duas tentativas inválidas consecutivas | Informar credenciais inválidas pela terceira vez. | O simulador recusa o acesso e ativa o bloqueio nessa tentativa. |
| LOGIN-04 | Bloqueio ativo | Tentar entrar com credenciais válidas. | O acesso permanece bloqueado. |

---

## 2. Exibição inicial da página

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| LOGIN-05 | Abrir a página de login pela primeira vez. | A página exibe campos identificados para as credenciais e um botão para entrar. Os campos estão vazios e a página ainda não exibe mensagens de sucesso, erro ou bloqueio. |

---

## 3. Integração entre o formulário e a autenticação

Cada caso começa com o formulário disponível para preenchimento, sem tentativas anteriores.

| Caso | Ação na página | Resultado esperado na interface |
| --- | --- | --- |
| LOGIN-06 | Preencher os campos com credenciais válidas e enviar o formulário. | A página exibe a confirmação de acesso. |
| LOGIN-07 | Deixar um campo obrigatório vazio e tentar enviar o formulário. | A página indica qual campo precisa ser preenchido e mantém o formulário disponível para correção. |
| LOGIN-08 | Enviar credenciais inválidas três vezes seguidas. | Nas duas primeiras tentativas, a página informa a recusa e permite tentar novamente. Na terceira, informa que o acesso foi bloqueado. |

---

## Ferramentas previstas

A automação usará Vitest para executar os casos, jsdom para representar a página, `@testing-library/dom` para localizar os elementos e `@testing-library/user-event` para simular a digitação e o envio do formulário.
