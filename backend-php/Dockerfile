FROM php:8.2-cli-alpine

WORKDIR /app

COPY . .

EXPOSE 4000

CMD ["php", "-S", "0.0.0.0:4000", "-t", "public"]
