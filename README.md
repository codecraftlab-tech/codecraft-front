# CodeCraft - Frontend

## Descrição

O CodeCraft é uma plataforma de aprendizado de programação gamificada, projetada para tornar a jornada de aprendizado mais envolvente e divertida. O frontend oferece uma experiência de usuário rica e interativa, permitindo que os usuários se cadastrem em trilhas de conhecimento, completem lições, e testem seus códigos em um terminal integrado.

## Stack de Tecnologias

*   **React:** Biblioteca para construção de interfaces de usuário.
*   **Vite:** Ferramenta de build para um desenvolvimento frontend moderno e rápido.
*   **TypeScript:** Superset do JavaScript que adiciona tipagem estática.
*   **Tailwind CSS:** Framework CSS utility-first para estilização rápida e responsiva.
*   **Context API + Hooks:** Para gerenciamento de estado global da aplicação.
*   **Axios:** Cliente HTTP para comunicação com a API.
*   **React Router:** Para gerenciamento de rotas e navegação.
*   **Jest & React Testing Library:** Para testes unitários e de componentes.
*   **npm:** Gerenciador de pacotes.

## Pré-requisitos

Antes de começar, certifique-se de ter as seguintes ferramentas instaladas em sua máquina:

*   [Node.js](https://nodejs.org/en/) (versão 18.x ou superior recomendada)
*   [npm](https://www.npmjs.com/) (versão 9.x ou superior, geralmente instalado com o Node.js)
*   [Git](https://git-scm.com/)

## Configurando o Ambiente de Desenvolvimento

Siga os passos abaixo para configurar e executar o projeto em seu ambiente local.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/restic36/codecraft-front.git
    ```

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd codecraft-front
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Configure as variáveis de ambiente:**
    Crie um arquivo chamado `.env` na raiz do projeto e adicione a URL da API.
    ```properties
    VITE_API_URL=https://www.api.codecraft.app.br
    ```

5.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    A aplicação estará disponível em `http://localhost:5173`.

## Scripts Disponíveis

*   `npm run dev`: Inicia o servidor de desenvolvimento.
*   `npm run build`: Compila o projeto para produção.
*   `npm test`: Executa os testes.

## Estrutura do Projeto
A organização do código frontend segue uma estrutura clara para facilitar o desenvolvimento e a manutenção:

codecraft-front/
├── public/                # Arquivos estáticos (index.html, favicon, etc.)
└── src/
    ├── assets/            # Imagens, ícones, fontes e outros recursos estáticos
    ├── components/        # Componentes de UI reutilizáveis em toda a aplicação
    ├── context/           # Contextos React para gerenciamento de estado global específico
    ├── hooks/             # Custom Hooks React para lógica reutilizável
    ├── interfaces/        # Definições de interfaces TypeScript para tipagem de dados
    ├── layouts/           # Estruturas de layout para as páginas da aplicação
    ├── pages/             # Componentes de página, geralmente mapeados para rotas específicas
    ├── schemas/           # Definições de schemas de validação (e.g., Zod, Yup)
    ├── services/          # Módulos para comunicação com a API backend e serviços externos
    └── App.tsx            # Componente principal da aplicação
    └── main.tsx           # Ponto de entrada da aplicação React
    └── vite-env.d.ts      # Definições de tipo do Vite
