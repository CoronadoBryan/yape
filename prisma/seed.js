import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/client.ts';

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });

async function main() {
  const empresa = await prisma.empresa.upsert({
    where: { id: 1 },
    update: {},
    create: {
      nombre: 'Bodega El Sol',
      telefono: '999888777',
      estado: 'activa',
    },
  });

  const licencia = await prisma.licencia.upsert({
    where: { codigo: 'LIC-DEMO-2026' },
    update: {},
    create: {
      empresaId: empresa.id,
      codigo: 'LIC-DEMO-2026',
      fechaInicio: new Date('2026-01-01'),
      fechaFin: new Date('2027-12-31'),
      activa: true,
      maxDispositivos: 10,
    },
  });

  const sucursal = await prisma.sucursal.upsert({
    where: { id: 1 },
    update: {},
    create: {
      empresaId: empresa.id,
      nombre: 'Sucursal Principal',
      direccion: 'Av. Principal 123, Lima',
    },
  });

  console.log('Seed completado:');
  console.log(`  Empresa: ${empresa.nombre} (id: ${empresa.id})`);
  console.log(`  Licencia: ${licencia.codigo}`);
  console.log(`  Sucursal: ${sucursal.nombre} (id: ${sucursal.id})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
