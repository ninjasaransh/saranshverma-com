FROM node:22-alpine
WORKDIR /app
RUN npm install -g next
COPY .next ./.next
COPY public ./public
COPY package.json ./
RUN npm install --production
EXPOSE 3005
CMD ["npx", "next", "start", "-p", "3005"]
