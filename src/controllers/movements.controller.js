const prisma = require('../config/prisma');

class MovementsController {

    static async listar(req, res) {
        try {
            const movements = await prisma.movement.findMany({
                include: {part: true}
            });
            res.send(200, movements);
        } catch (error) {
            res.send(500, { message: 'Erro ao listar as movimentações.'});
        }
    }

    static async criar(req, res) {
        try {
            const {partId, type, quantity, reason} = req.body
            const peca = await prisma.part.findUnique({
                where: {id: partId}
            });

            if (!peca) {
                return res.send(404, { message: 'Peça não encontrada.'});
            }

            let novaQuantidade = peca.currentQuantity;

            if (type === 'INPUT') {
                novaQuantidade += quantity;
            } else if (type === 'OUTPUT') {
                if (peca.currentQuantity < quantity) {
                    return res.send(400, { message: 'Erro: Stock insuficiente para esta saída de material.'});
                }
                novaQuantidade -= quantity;
            } else {
                return res.send(400, { message: 'Tipo de movimentação inválida. Use apenas INPUT ou OUTPUT.'});
            }

            const result = await prisma.$transaction([
                prisma.movement.create({
                    data: {
                        partId,
                        type,
                        quantity,
                        reason
                    }
                }),
                prisma.part.update({
                    where: { id: partId},
                    data: { currentQuantity: novaQuantidade}
                })
            ]);
            res.send(201, result[0]);
        } catch (error) {
            console.error(error);
            res.send(400, { message: 'Erro ao registrar a movimentação.'});
        }
    }
}

module.exports = MovementsController;