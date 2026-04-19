const restify = require('restify');
const PartsController = require('./controllers/parts.controller');

const server = restify.createServer({
    name: 'gerencia-oficina=api',
    version: '1.0.0'
});

server.use(restify.plugins.acceptParser(server.acceptable));
server.use(restify.plugins.queryParser());
server.use(restify.plugins.jsonBodyParser());

server.get('/', (req, res, next) =>{
    res.send({
        status: 'online',
        message: 'API de Gerenciamento de Peças online'
    });
    return next();
});

server.get('/parts', PartsController.listar);
server.post('/parts', PartsController.criar);

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor ${server.name} executando em ${server.url}`);
});