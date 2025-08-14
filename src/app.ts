import Fastify from 'fastify';

export const app = Fastify();

// Declare a route
app.get('/', function handler() {
  return { hello: 'world' };
});

