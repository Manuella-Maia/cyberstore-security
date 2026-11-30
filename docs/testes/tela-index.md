# Plano de testes da página inicial

Este roteiro descreve os casos previstos para a [página inicial do CyberStore Security](../../index.html). O objetivo é verificar se os componentes aparecem com o conteúdo esperado e se cada link leva ao destino indicado.

**Condição inicial.** Acessar o site pelo servidor de desenvolvimento, concluir o login e abrir a página inicial na mesma aba. A home verifica o valor `OK` na chave `cadastrado` do `sessionStorage`. Essa sessão deve permanecer ativa durante as verificações.

## 1. Renderização dos componentes

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| INDEX-01 | Abrir a home e observar o cabeçalho. | A aba tem o título “Início \| CyberStore Security”. O cabeçalho exibe a marca e o menu principal, com “Início” identificado como a página atual. |
| INDEX-02 | Ler a apresentação no início do conteúdo principal. | A seção exibe o título “CyberStore Security”, um texto sobre ameaças digitais e proteção de informações e o link “Ver tipos de malware”. |
| INDEX-03 | Localizar a seção “Princípios da segurança da informação”. | A seção exibe três cartões. “Confidencialidade” descreve a proteção contra acesso não autorizado, “Integridade” aborda a exatidão e a consistência dos dados e “Disponibilidade” trata do acesso a informações e serviços quando necessários. |
| INDEX-04 | Ir até o rodapé. | O rodapé identifica o projeto CyberStore Security e o SENAI — Missão CyberDev e informa que o site é um protótipo educativo. |

## 2. Navegação pelos links

Iniciar cada caso na home e ativar o link indicado. Para os links entre páginas, conferir o endereço final e a abertura da página correspondente sem erro. Para o atalho na própria página, conferir se ele leva ao conteúdo principal.

| Caso | Link a ativar | Destino esperado |
| --- | --- | --- |
| INDEX-05 | “CyberStore Security” no cabeçalho | Página inicial (`index.html`). |
| INDEX-06 | “Início” no menu | Página inicial (`index.html`). |
| INDEX-07 | “Malwares” no menu | Catálogo de malwares (`malware.html`). |
| INDEX-08 | “Tabela de Ameaças” no menu | Página de ameaças (`ameacas.html`). |
| INDEX-09 | “Gestão de Riscos” no menu | Página de gestão de riscos (`gestao-riscos.html`). |
| INDEX-10 | “Privacidade” no menu | Página de privacidade (`privacidade.html`). |
| INDEX-11 | “Ver tipos de malware” na apresentação | Catálogo de malwares (`malware.html`). |
| INDEX-12 | Pressionar Tab para alcançar “Ir para o conteúdo” e ativar o link com Enter | O endereço passa a indicar `#conteudo` e a navegação por teclado segue a partir do conteúdo principal da home. |

## Verificação prevista

A renderização do conteúdo e os destinos declarados nos links podem ser conferidos com Vitest, jsdom e `@testing-library/dom`. A abertura efetiva das páginas e o funcionamento do atalho de teclado serão verificados no navegador.
