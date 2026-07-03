# 🌌 CosmoGuide

O **CosmoGuide** é uma aplicação web interativa e responsiva voltada para a exploração astronômica. O projeto combina elementos de *scrollytelling*, uma enciclopédia cósmica com curiosidades sobre os astros do Sistema Solar, extrassolares e fictícios, e um simulador de viagem interplanetária funcional.

---

## 🚀 Funcionalidades principais

* **Exploração dos Astros:** Navegação fluida entre as imagens dos astros através de um layout em *scrollytelling*
* **Enciclopédia Cósmica:** Apresenta uma visão POV (ponto de vista) da superfície de cada astro, detalhes (gravidade, distância orbital, temperatura média) e curiosidades.
* **Simulador de Viagem:** Painel que calcula o tempo necessário para cruzar o vácuo espacial do planeta Terra até o destino selecionado com base no meio de transporte/propulsão escolhido.
* **Ambiente Imersivo:** Layout com temática espacial responsivo para Mobile, Tablets e Desktops, incluindo controle de áudio global para trilha sonora espacial.
* **Menus Laterais Mobile:** Menus otimizados de navegação interna e atalhos rápidos de telemetria para dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

* **React 19** (Componentização avançada e arquitetura de fluxo declarativo)
* **Vite 8** (Ferramenta de build de nova geração e Hot Module Replacement super rápido)
* **React Router DOM 7** (Gerenciamento de rotas e navegação SPA circular)
* **Framer Motion 12** (Orquestração de animações fluidas e estados de transição)
* **CSS3 Vanilla** (Responsividade pixel-perfect, flexbox, grid layouts e variáveis de escopo global)
* **Docker & Nginx** (Containerização multiplataforma e servidor web de alto desempenho)

---

## 📦 Como Executar a Aplicação

O projeto está pronto para ser executado tanto em ambiente de desenvolvimento local quanto empacotado em um container isolado de produção.

### - 🐋 Método 1: Executando com Docker (Recomendado)

**1. Pré-requisitos**
* Ter o [Docker](https://www.docker.com/) instalado e rodando em sua máquina.

**2. Construindo a Imagem**
Navegue até o diretório raiz do projeto onde o arquivo `Dockerfile` está localizado e execute o comando abaixo para construir a imagem Docker:

```bash
docker build -t cosmoguide .
```

**3. Inicializando o Container**
Com a imagem construída com sucesso, inicialize o container mapeando a porta padrão do Nginx para a porta de sua preferência (ex: 8080):

```bash
docker run -d -p 8080:80 --name cosmoguide-container cosmoguide
```

A aplicação estará disponível e totalmente funcional em seu navegador através do endereço: http://localhost:8080

**4. Gerenciamento do Container**
- Para parar a execução do container:

```bash
docker stop cosmoguide-container
```

- Para reiniciar o container parado:

```bash
docker start cosmoguide-container
```

---

### - 🖥️ Método 2: Execução Manual (Desenvolvimento Local)

**1. Pré-requisitos**
* Ter o [Node.js](https://nodejs.org/pt-br) instalado em sua máquina física (versão 18 ou superior).

**2. Instalação de Dependências**
Abra o terminal na raiz do projeto e execute o gerenciador de pacotes para baixar todas as bibliotecas registradas no package.json (incluindo React Router e Framer Motion):

```bash
npm install
```

**3. Inicializando o Servidor de Desenvolvimento**
Execute o script do Vite para levantar o servidor local com recarregamento em tempo real:

```bash
npm run dev
```

O terminal indicará o endereço local gerado automaticamente, geralmente acessível em: http://localhost:5173

---

## 📂 Estrutura Simplificada do Projeto

```bash
COSMO_GUIDE/
├── public/                 # Ativos públicos acessados diretamente por URL
│   ├── assets/             # Imagens dos astros, de fundo e trilha sonora (.mp3)
│   └── favicon.svg         # Ícone de abas do navegador
├── src/
│   ├── components/         # Componentes isolados (Header, AstroCard, AstroTitle, AudioController, CosmoButton)
│   ├── data/               # Banco de dados estático em formato estruturado (data.json)
│   ├── pages/              # Telas principais (Home, Details, Simulator, NotFound)
│   ├── App.jsx             # Roteamento lógico e inicialização de estados globais
│   ├── index.css           # Folha de estilo centralizada com regras responsivas (Tópicos 1 a 11)
│   └── main.jsx            # Ponto de entrada e montagem do nó DOM do React
├── Dockerfile              # Configuração de build Multi-stage (Node + Nginx Alpine)
├── .dockerignore           # Arquivos ignorados no envio do contexto ao daemon do Docker
├── .gitignore              # Padrões de arquivos desnecessários ou locais ocultados do Git
└── README.md               # Documentação técnica do projeto
```