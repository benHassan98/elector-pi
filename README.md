## Description
This API is a Task and project management project build with REST Arch. 

## TechStack
1. NodeJS
2. Typescript
3. ExpressJS
4. TypeORM
5. PostgreSQL

## run the project with Docker Compose
i have used docker compose so all what you need to do is run

```bash
docker compose up
```

## run the project locally

```bash
docker run -p 5432:5432 -e POSTGRES_PASSWORD=root -v ./schema.sql:/docker-entrypoint-initdb.d/init.sql postgres
```

```bash

node --env-file=.env ./index.ts
```

## env Example
you can view the .env file in the root directory

