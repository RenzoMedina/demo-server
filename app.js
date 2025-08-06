const express = require('express')
const app = express()
const port = 3000

const states =[
	{id:1, address: "Calle 123", price: 150000},
	{id:2, address: "Carrera 45", price: 20000}
]

app.get('/', (req, res)=>{
	res.send("Welcome to States of API")
})

app.get('/states', (req, res)=>{
	res.json(states)
})

app.listen(port, ()=>{
	console.log(`Server listening on http://localhost:${port}`)
})
