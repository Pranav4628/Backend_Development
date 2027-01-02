const {createClient} = require('redis');

const client = createClient({
    url: process.env.REDIS_URL
  });

client.on('error', err => console.log('Redis Client Error', err));

async function connectRedis() {
    try {
        await client.connect();
        console.log("Redis connected Successfully");
    }
    catch (error) {
        console.log(error);
    }
}

module.exports = {
    client,
    connectRedis
}