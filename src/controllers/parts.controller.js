const prisma = require('../config/prisma');

class PartsController {
    static async listar(req, res) {
        try {
            const parts = await prisma.part.findMany();
            res.send(200, parts);
        } catch (error) {
            res.send(500, { message: 'Erro ao listar as peças'});
        }
    }

    static async criar(req, res) {
        try {
            const {name, code, category, price, minQuantity, currentQuantity, location} = req.body;
            const novaPeca = await prisma.part.create({
                data: {
                    name,
                    code,
                    category,
                    price,
                    minQuantity,
                    currentQuantity,
                    location
                }
            });
            res.send(201, novaPeca);
        } catch (error) {
            res.send(400, { message: 'Erro ao cadastrar a peça. Veja as informações se ta certa ou se já tem uma com o mesmo código'});
        }
    }
}

module.exports = PartsController;