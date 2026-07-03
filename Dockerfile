# Estágio 1: Build da aplicação
FROM node:20-alpine AS build

WORKDIR /app

# Copia os arquivos de configuração de pacotes
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante dos arquivos do projeto
COPY . .

# Executa o build de produção (gera a pasta dist)
RUN npm run build

# Estágio 2: Servindo os arquivos estáticos com Nginx
FROM nginx:alpine

# Copia o arquivo de configuração Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia o build do estágio anterior para o diretório padrão do Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Expõe a porta interna do container
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]