import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config({ quiet: true });

const app = express()
connectDB();

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`)
})
