const {createClient} = require('redis');
const dotenv = require('dotenv');
dotenv.config();


const redis_client = createClient({url: process.env.REDIS});

const connectRedis = async() =>{

    await redis_client.connect();    
}

const getCache = async() =>{

    
    redis_client.on()
}

const setCache = async() =>{

}
