const {createClient} = require('redis');

const client = createClient({
    username: 'default',
    password: 'mWZB7NoczVqN57CmFWDAawfm8V6dm4lk',
    socket: {
        host: 'bulb-achiever-vigorous-97355.db.redis.io',
        port: 10907
    }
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