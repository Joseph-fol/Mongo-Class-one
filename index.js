const express = require('express')
const app = express();
const mongoose = require('mongoose')

// let portNumber = 2000
const dotenv = require('dotenv')
dotenv.config()

const port = process.env.PORT
const URI = process.env.MONGODB_URI;

mongoose.connect(URI)

.then(()=>{
    console.log("Connected to MONGODB");    
})

.catch((err) =>{
    console.log("Error connecting to MongoDB", err);
})

// const studentDetails = [
//     {
//         name: "Olawoyin Joseph Folasakin",
//         age: 23,
//         grade: "A"
//     },

//     {
//         name: "Adeleke Marvelous",
//         age: 24,
//         grade: "B"
//     },
//     {
//         name: "Adekunle Joshua",
//         age: 29,
//         grade: "C"
//     },
//     {
//         name: "Babalola Isaaz",
//         age: 22,
//         grade: "A"
//     },
//     {
//         name: "Oluranti Isaac",
//         age: 24,
//         grade: "B"
//     },
//     {
//         name: "John Doe",
//         age: 25,
//         grade: "C"
//     },
// ]

app.get('/home', (ref, res) => {
    res.send("Welcome home")
    console.log('welcome');
})

app.get("/student", (ref, res) =>{
    res.send(studentDetails)
})

// 2000 is a port number
app.listen(port, () => {
    console.log("I am running on port 2000")
    console.log("Server is running at " + port);
})