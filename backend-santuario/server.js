const express=require('express');
const app=express();
const avesroute=require('./rutas/avesroute');
const cors = require('cors')

app.use(cors({
    origin: "http://localhost:5173/",
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders:['Content-Type']
}))
app.use(express.json())
app.use('/api', avesroute)

app.listen(4000, ()=>{
    console.log('servidor ejecutando en el puerto 4000')
})