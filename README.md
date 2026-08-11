# My Accurest Website

u are able to see my git repo "myaccurest_website", i had attached in my githb here

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/70e94bab-4001-4a2b-bbaf-7d811dd5cda4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Production deployment

```sh
npm ci
npm run build
npm start
```

`npm start` serves the built website on `0.0.0.0:3000`.

To keep it running on the server with tmux:

```sh
cd /var/www/myaccurest/frontend/myaccurest_website
npm ci
npm run build
tmux new -s myaccurest_website
npm start
```

Detach with `Ctrl+B`, then `D`. Reattach later with:

```sh
tmux attach -t myaccurest_website
```
