const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const Aveservice = {
  async traerAves() {
    return await prisma.ave.findMany();
  },

  async crearAve(data) {
    return await prisma.ave.create({
      data: data
    });
  },

  async actualizarAve(id, data) {
    return await prisma.ave.update({
      where: { id: parseInt(id) },
      data: data
    });
  },

  async eliminarAve(id) {
    return await prisma.ave.delete({
      where: { id: parseInt(id) }
    });
  }
};

module.exports = Aveservice;