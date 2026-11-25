# 🛡️ CyberStore Security — Central Educativa de Segurança da Informação

> **Missão CyberDev: Detetives do Código Malicioso**  
> Projeto prático desenvolvido na unidade curricular **Fundamentos de Segurança da Tecnologia da Informação**.

---

## 📋 Sobre o Projeto

A **CyberStore** é uma loja virtual fictícia de tecnologia que identificou comportamentos anômalos em uma de suas estações de desenvolvimento: alterações não reconhecidas em arquivos de projeto, queda de desempenho e solicitações de permissão fora do padrão após a instalação de uma extensão não verificada no editor de código.

A partir desse cenário simulado (com indícios de **Trojan**), a equipe assumiu o papel de investigação e prevenção, unindo **pesquisa aplicada** e **desenvolvimento web (HTML, CSS e JavaScript)** para criar uma central educativa voltada à cultura de segurança em ambientes de desenvolvimento.

### 🎯 Objetivos
- Reconhecer o funcionamento, a disseminação e os sintomas de 10 tipos de malware (*vírus, worm, trojan, ransomware, spyware, keylogger, rootkit, backdoor, bot e adware*).
- Analisar os impactos sobre a tríade **CID** (Confidencialidade, Integridade e Disponibilidade).
- Mapear ameaças, causas, ativos, impactos e controles preventivos/detectivos.
- Simular controles de acesso (bloqueio por tentativas inválidas de login e verificação de permissões) em ambiente seguro com dados fictícios.

---

## 🗂️ Estrutura do Repositório

```text
cyberstore-security/
├── index.html                  # Portal principal e visão geral da CyberStore
├── malware.html                # Catálogo educativo de malwares, filtros e ocorrências
├── ameacas.html                # Matriz de ameaças, causas, ativos, impactos e controles
├── login.html                  # Simulador de autenticação e bloqueio após 3 tentativas
├── permissoes.html             # Matriz de permissões (Cliente vs. Administrador)
├── css/
│   └── style.css               # Estilização global e responsiva
├── data/
│   ├── ameacas.json            # Base de dados da matriz de ameaças
│   ├── malwares-parte1.json    # Vírus, Worm, Trojan, Ransomware e Spyware
│   ├── malwares-parte2.json    # Keylogger, Rootkit, Backdoor, Bot e Adware
│   └── ocorrencias.json        # Simulações de incidentes para diagnóstico
├── js/
│   ├── api/                    # Camada de consumo dos arquivos JSON (fetch)
│   ├── ui/                     # Camada de renderização de tabelas e cartões no DOM
│   ├── modules/                # Regras de filtro, autenticação e controle de acesso
│   └── main.js                 # Orquestração das páginas
└── docs/
    ├── pesquisas/              # Fundamentação teórica e referências bibliográficas
    ├── testes/                 # Roteiros de testes, falhas identificadas e correções
    └── evidencias/             # Capturas de tela das entregas e validações
```

---

## 🚀 Como Executar Localmente

Como o projeto consome arquivos `.json` via `fetch()` e utiliza ES Modules, abra-o através de um servidor local (evite abrir diretamente via `file://`):

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/cyberstore-security.git
   cd cyberstore-security
   ```
2. Inicie um servidor local:
   * **VS Code:** Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
   * **Python:** Execute `python -m http.server 8000` e acesse `http://localhost:8000`.

---

## 👥 Equipe e Responsabilidades

| Integrante | Papel / Foco Principal |
| :--- | :--- |
| **Breno Kaique Braga Correa Antunes** | Arquitetura base, layout HTML/CSS, simulador de login/bloqueio e revisão do repositório |
| **Manuella Maia Lopes** | Página e tabela dinâmica de ameaças, lógica de filtros em JS e testes de autenticação |
| **Maria Clara de Souza Cerqueira** | Cartões educativos (Grupo 1), simulação de ocorrências e matriz de permissões |
| **Richard Henrique Abreu Ferreira** | Cartões educativos (Grupo 2), registros de testes, análise de falhas e documentação |

---

## 🌿 Fluxo de Trabalho no Git (Branches e PRs)

Para evitar conflitos durante o desenvolvimento paralelo, nunca envie alterações diretamente na branch `main`:

1. Sincronize sua base local com o repositório remoto:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Crie uma branch exclusiva para a sua tarefa:
   ```bash
   git checkout -b feat/nome-da-tarefa
   ```
3. Após concluir e testar localmente, envie sua branch e abra um **Pull Request** para `main`:
   ```bash
   git add .
   git commit -m "feat: descricao curta da entrega (tarefa X)"
   git push -u origin feat/nome-da-tarefa
   ```

---

## 📝 Padrão de Commits (Conventional Commits)

Formato obrigatório para todas as mensagens de commit do grupo:

```text
<tipo>: <descrição curta no imperativo e em minúsculo> (tarefa <número>)
```

### Tipos permitidos
* **`feat:`** Nova funcionalidade, página, módulo JS ou arquivo JSON de dados.
* **`fix:`** Correção de bug, ajuste de validação ou erro apontado nos testes.
* **`style:`** Alterações visuais no CSS, layout ou responsividade (sem mudar lógica JS).
* **`docs:`** Inclusão/edição do `README.md`, pesquisas aplicadas, registros de testes ou prints na pasta `docs/`.
* **`refactor:`** Reorganização de código (ex.: separar lógica em camadas `api`/`ui`) sem alterar o comportamento.
* **`chore:`** Configuração inicial do repositório, pastas, `.gitignore` ou ajustes de organização.

### Exemplos práticos
* `chore: cria estrutura inicial de pastas e layout base (tarefa 5)`
* `feat: adiciona pagina ameacas.html e tabela dinamica via json (tarefas 18 e 19)`
* `feat: implementa filtro por nome e categoria de malware (tarefa 6)`
* `feat: adiciona cartoes de virus, worm, trojan, ransomware e spyware (tarefa 7)`
* `feat: cria simulador de login com bloqueio apos 3 tentativas (tarefas 20 e 21)`
* `fix: corrige validacao de campo vazio no filtro de busca (tarefa 12)`
* `docs: adiciona prints das telas e registro de testes de login (tarefas 11 e 23)`

---

## ⚠️ Aviso Ético e de Segurança

Este projeto possui finalidade **estritamente educacional**. Todos os cenários, credenciais, ocorrências e logs utilizados na aplicação são **100% fictícios** e executados em ambiente controlado. Nenhum artefato malicioso real é armazenado ou executado neste repositório.