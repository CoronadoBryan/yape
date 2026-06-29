import prisma from '../config/database.js';

const notificacionRepository = {
  create(data, tx = prisma) {
    return tx.notificacionDetectada.create({ data });
  },
};

export default notificacionRepository;
