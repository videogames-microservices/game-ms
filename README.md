# games-ms

This is the games microservice. It runs on port 3001 using TCP and handles everything related to games (create, read, update, delete).

It connects to a MySQL database called `games_db` using Sequelize.

## How to run it

```bash
npm install
npm run start:dev
```

Make sure MySQL is running before starting this, otherwise it will crash on connection.

## Notes

The game entity has two fields: `title` and `genre`. Nothing fancy.

The controller uses `@MessagePattern` so it only talks to the api-gateway, not directly to the outside world.
