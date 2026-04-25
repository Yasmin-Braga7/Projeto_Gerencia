const prisma = require('../config/prisma');

class SuppliersController {
    static async listar(req, res) {
        try {
            const suppliers = await prisma.supplier.findMany();
            res.send(200, suppliers);
        } catch (error) {
            res.send(500, { message: 'Erro ao listar os fornecedores.'});
        }
    }

    static async buscarPorId(req, res) {
        try {
            const supplier = await prisma.supplier.findUnique({
                where: {id: req.params.id}
            });
            if (!supplier) {
                return res.send(404, { message: 'Fornecedor não encontrado.'});
            }

            res.send(200, supplier);
        } catch (error) {
            res.send(500, { message: 'Erro ao buscar o fornecedor.'});
        }
    }

    static async criar(req, res) {
        try {
            const { companyName, cnpj, phone, email, responsibleName } = req.body;
            const novoFornecedor = await prisma.supplier.create({
                data: {
                    companyName,
                    cnpj,
                    phone,
                    email,
                    responsibleName
                }
            });
            res.send(201, novoFornecedor);
        } catch (error) {
            res.send(400, { message: 'Erro ao cadastra o fornecedor. Verifique os dados.'});
        }
    }

    static async atualizar(req, res) {
        try {
            const { companyName, cnpj, phone, email, responsibleName } = req.body;
            const fornecedorAtualizado = await prisma.supplier.update({
                where: {id: req.params.id},
                data: {
                    companyName,
                    cnpj,
                    phone,
                    email,
                    responsibleName
                }
            });
            res.send(200, fornecedorAtualizado);
        } catch (error) {
            res.send(400, { message: 'Erro ao atualizar o fornecedor'})
        }
    }

    static async deletar(req, res) {
        try {
            await prisma.supplier.delete({
                where: {id: req.params.id}
            });
            res.send(204);
        } catch (error) {
            res.send(400, { message: 'Erro ao deletar o fornecedor.'});
        }
    }

    static async listarPecasDoFornecedor(req, res) {
        try {
            const fornecedorComPecas = await prisma.supplier.findUnique({
                where: {id: req.params.id},
                include: {parts: true}
            });
            if (!fornecedorComPecas) {
                return res.send(404, { message: 'Fornecedor não encontrado.'});
            }
            res.send(200, fornecedorComPecas.parts);
        } catch (error) {
            res.send(500, { message: 'Erro ao listar peças do fornecedor'});
        }
    }
}

module.exports = SuppliersController;