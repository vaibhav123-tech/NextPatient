const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectdb = require("./db/Connection"); 
const patient_routes = require("./routes/patient");
const doctor_routes = require("./routes/doctor");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectdb();

app.use('/patients' , patient_routes);
app.use('/doctors', doctor_routes);

app.get('/',(req,res)=>{
    console.log('started');
    res.send('api running ');
})
const PORT =3000;
app.listen(PORT,()=>{console.log('server running ')}); 
