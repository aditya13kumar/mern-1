import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js'
import authroutes from './routes/authroutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());



app.use('/api/auth',authroutes);

app.get('/',(req,res)=>{
    res.send('Api is running...');
});


connectDB();

app.listen(5001,()=>{
    console.log('server is ruuning on port 5001');
})