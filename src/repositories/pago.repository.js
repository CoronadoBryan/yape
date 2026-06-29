import prisma from '../config/database.js';

const pagoRepository = {
  create(data, tx = prisma) {
    return tx.pagoDetectado.create({ data });
  },
};

export default pagoRepository;
