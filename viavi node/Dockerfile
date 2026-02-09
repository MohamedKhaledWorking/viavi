FROM node:22.16.0 As base
WORKDIR /app
COPY package*.json ./
RUN npm i
COPY . .
EXPOSE 3000

FROM base AS dev
CMD ["npm", "run", "dev"]