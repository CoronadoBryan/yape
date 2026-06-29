import prisma from '../config/database.js';
import notificacionRepository from '../repositories/notificacion.repository.js';
import ventaRepository from '../repositories/venta.repository.js';
import pagoRepository from '../repositories/pago.repository.js';
import eventoRepository from '../repositories/evento.repository.js';

const notificacionService = {
  async procesarYape({ empresaId, dispositivoId, appOrigen, titulo, mensaje, monto, remitente }) {
    const resultado = await prisma.$transaction(async (tx) => {
      const notificacion = await notificacionRepository.create(
        {
          empresaId,
          appOrigen,
          titulo,
          mensaje,
          monto,
          remitente,
        },
        tx
      );

      const ventaPendiente = await ventaRepository.findPendienteByMonto(empresaId, monto, tx);

      if (!ventaPendiente) {
        await eventoRepository.create(
          {
            empresaId,
            dispositivoId,
            tipo: 'notificacion_sin_venta',
            descripcion: `Notificación Yape de S/ ${monto} sin venta pendiente compatible`,
          },
          tx
        );

        return {
          notificacion,
          coincidencia: false,
          venta: null,
          pago: null,
        };
      }

      const ventaActualizada = await ventaRepository.marcarPagada(ventaPendiente.id, tx);

      const pago = await pagoRepository.create(
        {
          ventaId: ventaPendiente.id,
          notificacionId: notificacion.id,
          monto,
        },
        tx
      );

      await eventoRepository.create(
        {
          empresaId,
          dispositivoId,
          tipo: 'pago_confirmado',
          descripcion: `Venta #${ventaPendiente.id} (${ventaPendiente.codigoOperacion}) confirmada por S/ ${monto}`,
        },
        tx
      );

      return {
        notificacion,
        coincidencia: true,
        venta: ventaActualizada,
        pago,
      };
    });

    return resultado;
  },
};

export default notificacionService;
