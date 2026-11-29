<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/images/logo-dark.svg">
    <img src="/public/logo.svg" alt="lufocus" width="300">
  </picture>
</p>

<p align="center">
  <strong>Concentre-se no que realmente importa</strong>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white">
</p>

## Sobre o projeto

O **lufocus** é uma aplicação web de produtividade desenvolvida com React, cujo objetivo é auxiliar os usuários na concentração e no gerenciamento do tempo por meio da técnica Pomodoro.

A aplicação propõe uma experiência minimalista e intuitiva, permitindo organizar sessões de trabalho ou estudo, intercalando períodos de concentração com intervalos de descanso personalizáveis.

Além de oferecer uma ferramenta de produtividade, o projeto integra meu portfólio de Engenharia de Software e tem como objetivo consolidar conhecimentos de desenvolvimento Front-end, gerenciamento de estado, APIs do navegador, componentização e construção de interfaces web.

## Sumário

- [Funcionalidades](#funcionalidades)
- [Como funciona o Pomodoro](#como-funciona-o-pomodoro)
- [Tecnologias e conceitos](#tecnologias-e-conceitos)
- [Decisões técnicas](#decisões-técnicas)
- [Como executar localmente](#como-executar-localmente)
- [Status do projeto](#status-do-projeto)
- [Autor](#autor)

## Funcionalidades

Funcionalidades previstas para o projeto:

- Definição da tarefa a ser realizada durante uma sessão de foco.
- Personalização da duração dos períodos de foco, descanso curto e descanso longo.
- Cronômetro com controles para iniciar e interromper a sessão.
- Gerenciamento de ciclos completos da técnica Pomodoro.
- Indicadores visuais das etapas do ciclo.
- Avisos sonoros ao término dos períodos.
- Notificações visuais para fornecer feedback ao usuário.
- Persistência local de dados e preferências.
- Suporte aos temas claro e escuro.
- Navegação entre páginas da aplicação.
- Validação dos formulários.

## Como funciona o Pomodoro

A técnica Pomodoro é uma metodologia de gerenciamento do tempo que consiste em dividir uma atividade em períodos de concentração intercalados com intervalos de descanso.

No lufocus, o usuário poderá definir uma tarefa, como estudar, ler ou programar, e configurar três tipos de período:

| Período | Duração clássica | Finalidade |
| --- | --- | --- |
| Foco | 25 minutos | Dedicar atenção exclusivamente à tarefa escolhida. |
| Descanso curto | 5 minutos | Fazer uma breve pausa entre períodos de foco. |
| Descanso longo | 15 minutos | Descansar por mais tempo após quatro períodos de foco. |

As durações poderão ser ajustadas de acordo com a rotina e a natureza da tarefa.

### Ciclo completo

Um ciclo completo do lufocus será composto por quatro períodos de foco, três descansos curtos e um descanso longo. Após o quarto período de foco, o descanso longo substitui o descanso curto.

Cada período de foco corresponde a um Pomodoro, seguido de um intervalo. Ao término do descanso longo, o ciclo completo estará concluído.

### Exemplo de execução

Considere uma tarefa chamada **Estudar**, com as durações clássicas:

| Etapa | Tipo | Duração | Indicador visual |
| :---: | --- | ---: | --- |
| 1 | Foco | 25 min | 🟡 Amarelo |
| 2 | Descanso curto | 5 min | 🟢 Verde |
| 3 | Foco | 25 min | 🟡 Amarelo |
| 4 | Descanso curto | 5 min | 🟢 Verde |
| 5 | Foco | 25 min | 🟡 Amarelo |
| 6 | Descanso curto | 5 min | 🟢 Verde |
| 7 | Foco | 25 min | 🟡 Amarelo |
| 8 | Descanso longo | 15 min | 🔵 Azul |

Ao final de cada etapa, o usuário será avisado pelo temporizador.

### Fluxo de um ciclo

```mermaid
flowchart TD
    A([Início do ciclo]) --> B[1º período de foco]
    B --> C[Descanso curto]
    C --> D[2º período de foco]
    D --> E[Descanso curto]
    E --> F[3º período de foco]
    F --> G[Descanso curto]
    G --> H[4º período de foco]
    H --> I[Descanso longo]
    I --> J([Ciclo concluído])
    classDef focus fill:#FDE68A,stroke:#D97706,color:#422006
    classDef short fill:#BBF7D0,stroke:#16A34A,color:#14532D
    classDef long fill:#BFDBFE,stroke:#2563EB,color:#1E3A8A
    class B,D,F,H focus
    class C,E,G short
    class I long
```

Com as durações clássicas, um ciclo completo totaliza **130 minutos (2 horas e 10 minutos)**, sendo 100 minutos de foco e 30 minutos de descanso.

Uma tarefa poderá exigir um ou mais ciclos, conforme sua complexidade. Os indicadores visuais deverão ser acompanhados de informações textuais para que a identificação das etapas não dependa exclusivamente das cores.

## Tecnologias e conceitos

### Tecnologias e ferramentas

| Tecnologia | Aplicação no projeto |
| --- | --- |
| [React](https://react.dev/) | Construção de interfaces por meio de componentes funcionais e reutilizáveis. |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática de componentes, estados, eventos e regras de negócio. |
| [Vite](https://vite.dev/) | Ambiente de desenvolvimento e ferramenta de build. |
| [SWC](https://swc.rs/) | Transformação de código JavaScript, TypeScript e JSX/TSX na configuração React + Vite + SWC. |
| [React Router DOM](https://reactrouter.com/) | Gerenciamento das rotas e da navegação entre páginas. |
| [CSS Modules](https://github.com/css-modules/css-modules) | Estilização com escopo local por componente e suporte à organização dos estilos. |
| [React-Toastify](https://fkhadra.github.io/react-toastify/introduction/) | Exibição de notificações visuais rápidas e personalizadas. |
| [Web Workers API](https://developer.mozilla.org/pt-BR/docs/Web/API/Web_Workers_API) | Execução da lógica do temporizador em uma thread separada da interface. |
| [LocalStorage](https://developer.mozilla.org/pt-BR/docs/Web/API/Window/localStorage) | Persistência de dados e preferências no navegador. |

### Conceitos aplicados

| Conceito | Aplicação no projeto |
| --- | --- |
| Componentes funcionais | Criação de componentes simples, reutilizáveis e com responsabilidades bem definidas. |
| Props e estado | Comunicação entre componentes e gerenciamento de seus estados. |
| React Hooks | Utilização de `useState`, `useEffect`, `useRef` e outros hooks conforme a necessidade. |
| Context API e Reducer | Gerenciamento de estado compartilhado com `useContext` e `useReducer`, sem bibliotecas externas de estado global. |
| Temas | Implementação de temas claro e escuro, com estilos organizados em CSS Modules e variáveis CSS. |
| Validação de formulários | Validação dos dados fornecidos pelo usuário, incluindo a tarefa e os tempos configurados. |
| Lógica de ciclos Pomodoro | Implementação das regras de negócio e das transições entre foco, descanso curto e descanso longo. |

## Decisões técnicas

### Gerenciamento de estado

A Context API, em conjunto com `useReducer`, será utilizada para centralizar o estado compartilhado do Pomodoro, como a tarefa atual, a etapa do ciclo e as configurações de duração. Estados exclusivamente locais poderão ser mantidos nos próprios componentes.

### Temporizador

A lógica de temporização utilizará um Web Worker para separar o processamento do cronômetro da thread principal da interface.

O tempo restante deverá ser calculado a partir de um instante de referência ou horário previsto de término, evitando depender exclusivamente da contagem de chamadas de intervalos. Essa abordagem ajuda a reduzir desvios quando a aba estiver em segundo plano, embora não garanta execução contínua quando o navegador suspender a página ou o dispositivo entrar em repouso.

### Persistência local

O LocalStorage será utilizado para armazenar informações e preferências do usuário no navegador, permitindo recuperá-las após o recarregamento da página, conforme os dados que forem definidos para persistência.

### Interface e experiência do usuário

A identidade visual do lufocus será orientada pela simplicidade, legibilidade e redução de distrações, com suporte a temas claro e escuro e feedback visual e sonoro durante os ciclos.

## Como executar localmente

### Pré-requisitos

- Git.
- Node.js em uma versão compatível com a versão do Vite utilizada no projeto.
- npm.

### Instalação e execução

1. Clone o repositório:

   ```bash
   git clone <URL_DO_REPOSITORIO>
   ```

2. Acesse o diretório do projeto:

   ```bash
   cd lufocus
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Acesse o endereço informado pelo Vite no terminal (normalmente `http://localhost:5173`).

### Build de produção

```bash
npm run build
```

### Visualização local do build

```bash
npm run preview
```

## Status do projeto

**Em desenvolvimento.**

O projeto ainda está em andamento e as funcionalidades e decisões técnicas serão descritas neste documento.

## Autor

[Lucas Cabral Soares](https://github.com/lucas-csoares)


