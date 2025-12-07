FROM node:22.13.1-alpine

WORKDIR /node-server

RUN apk add --no-cache python3 make g++

COPY package.json .

RUN npm i

COPY . .

CMD [ "npm","run","dev" ]