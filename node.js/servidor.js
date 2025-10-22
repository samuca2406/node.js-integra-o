const http = require('http');
const calculo = require('./app'); //teste
const server = http.createServer((req, res)=>{
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(` ${soma} ${divisao}`);
    res.end("Olá Mundo");

});

server.listen(3000, () => {
    console.log("Rodando no http://localhost:3000/;")
});