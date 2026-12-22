FROM node:22-alpine
WORKDIR /app
COPY out ./out
COPY serve-static.js ./serve-static.js
EXPOSE 3005
CMD ["node", "serve-static.js"]
