import { app } from './app';
import { env } from './config/env';

app
  .listen({ port: env.PORT })
  .then(() => {
    console.log(`HTTP Server Running in PORT ${env.PORT}`);
  });
