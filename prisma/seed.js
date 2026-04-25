const {PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Iniciando o Seed')

    const supplier1 = await prisma.supplier.create({
        data: {
            companyName: 'AutorPeças vv2',
            cnpj: '12.345.678/0001-99',
            phone: '(11) 99888-7777',
            email: 'ze@motor.com',
            responsibleName: 'Zé Almeida'
        }
    });
    console.log(' deu certo1')


    const part1 = await prisma.part.create({
        data: {
            name: 'Filtro de Óleo',
            code: 'FIL-001',
            category: 'Filtros',
            price: 35.50,
            minQuantity: 10,
            currentQuantity: 50,
            location: 'Prateleira A1'
        }
    });
    console.log(' deu certo2')

    const part2 = await prisma.part.create({
        data: {
            name: 'Farol Traseiro - Civic',
            code: 'FRE-002',
            category: 'Faróis',
            price: 60,
            minQuantity: 10,
            currentQuantity: 20,
            location: 'Prateleira F4'
        }
    });
    console.log(' deu certo3')


    await prisma.movement.create({
        data: {
            partId: part1.id,
            type: 'INPUT',
            quantity: 50,
            reason: 'Compra inicial de Estoque'
        }
    });
        console.log(' deu certo');


    console.log('Seed feito, Oficina pronta para uso.');

}
main()
     .catch((e) =>{
        console.error(e);
        process.exit(1)
     })
     .finally(async() => {
        await prisma.$disconnect();
     });