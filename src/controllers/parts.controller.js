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

    static async buscarPorId(req, res) {
        try {
            const {id} = req.params;
            const part = await prisma.part.findUnique({
                where: {id: id}
            });
            if (!part) {
                return res.send(404, { message: 'Peça não encontrada.'});
            }
            res.send(200, part);
        } catch (error) {
            res.send(500, { message: 'Erro ao buscar a peça.'});
        }
    }

    static async criar(req, res) {
        try {
            const {name, code, category, price, minQuantity, currentQuantity, location, supplierId} = req.body;
            const novaPeca = await prisma.part.create({
                data: {
                    name,
                    code,
                    category,
                    price,
                    minQuantity,
                    currentQuantity,
                    location,
                    supplierId
                }
            });
            res.send(201, novaPeca);
        } catch (error) {
            res.send(400, { message: 'Erro ao cadastrar a peça. Veja as informações se ta certa ou se já tem uma com o mesmo código'});
        }
    }

    static async atualizar(req, res) {
        try {
            const {id} = req.params;
            const dadosAtualizados = req.body;
            const partAtualizada = await prisma.part.update({
                where: {id: id},
                data: dadosAtualizados
            });
            res.send(200, partAtualizada);
        } catch (error) {
            res.send(400, { message: 'Erro ao atualizar a peça. Verifique se o ID tá certo.'});
        }
    }

    static async remover(req, res) {
        try {
            const {id} = req.params;
            await prisma.part.delete({
                where: {id: id}
            });
            res.send(204);
        } catch (error) {
            res.send(400, { message: 'Erro ao remover a peça.'})
        }
    }

    // Alerta para estoque baixo
    static async alertaEstoque(req, res) {
        try {
            // Aqui vamos pegar todas peças e filtrar se a quantidade atual esta min ou igual
            const parts = await prisma.part.findMany();
            const lowStockParts = parts.filter(p => p.currentQuantity <= p.minQuantity);
            res.send(200, lowStockParts);
        } catch (error) {
            res.send(500, { message: 'Erro ao buscar alertas de estoque.'});
        }
    }
}

module.exports = PartsController;