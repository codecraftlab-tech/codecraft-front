# README FRONTEND
Sobre o Frontend
O frontend do CodeCraft foi desenvolvido para proporcionar uma experiência de usuário intuitiva e responsiva. funções:

Criar e Logar como Usuário: Gerencie sua conta para acessar todas as funcionalidades da plataforma.

Se Cadastrar em Trilhas de Programação: Explore e matricule-se em diversas trilhas de aprendizado, cobrindo diferentes áreas da programação.

Responder Lições: Acesse o conteúdo das trilhas e complete as lições interativas.

Terminal de Execução de Código: Utilize um terminal integrado diretamente na página de lições para executar códigos e validar suas tarefas.
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Tecnologias Utilizadas
Este frontend foi construído com as seguintes tecnologias, escolhidas para garantir performance, escalabilidade e uma ótima experiência de desenvolvimento:

React + Vite: Utilizado como a biblioteca principal para a construção da interface de usuário, com Vite garantindo um ambiente de desenvolvimento rápido e otimizado.

TypeScript: Adiciona tipagem estática ao JavaScript, o que melhora a manutenibilidade do código, a detecção de erros e a colaboração em equipe.

Context API + Hooks: Gerenciamento de estado global da aplicação, aproveitando as funcionalidades nativas do React para um fluxo de dados eficiente.

Tailwind CSS: Framework CSS utilitário-first para estilização rápida e responsiva, permitindo a criação de designs personalizados sem a necessidade de escrever CSS complexo do zero.

Axios: Biblioteca para realizar requisições HTTP, facilitando a comunicação com a API backend de forma simples e eficiente.

React Router: Biblioteca de roteamento para navegação entre as diferentes páginas da aplicação de forma declarativa.

Jest: Framework de teste utilizado para garantir a qualidade do código através de testes unitários.

npm: Gerenciador de pacotes para instalar e gerenciar as dependências do projeto.
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Primeiros Passos
Siga as instruções abaixo para configurar e executar o frontend do CodeCraft em seu ambiente de desenvolvimento.

Pré-requisitos
Certifique-se de ter as seguintes ferramentas instaladas em sua máquina:

npm: Versão 8 ou superior (geralmente vem junto com o Node.js).

Git: Para clonar o repositório.

Instalação
Clone o repositório:



git clone https://github.com/restic36/codecraft-front
Navegue até o diretório do projeto:



cd codecraft-front
Instale as dependências:



npm install
Execução
Para iniciar o servidor de desenvolvimento do frontend:



npm run dev
Após executar o comando, a aplicação estará disponível em http://localhost:5173/ (ou outra porta, se 5173 estiver em uso).

Rodando os Testes
Este projeto utiliza Jest para testes. Abaixo estão os comandos disponíveis para executar os testes:

Rodar todos os testes:

npm test

Rodar testes em modo de observação (watch): Este comando executa os testes e os roda novamente automaticamente sempre que detectar mudanças nos arquivos.

npm run test:watch

Gerar relatório de cobertura de testes: Este comando executa os testes e gera um relatório detalhado sobre a cobertura de código, que pode ser encontrado na pasta coverage/index.html.

npm run test:coverage
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Estrutura do Projeto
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
