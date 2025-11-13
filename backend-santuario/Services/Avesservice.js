  const { PrismaClient } = require('@prisma/client');
const { createAve } = require('../Controllers/AvesController');
const prisma = new PrismaClient();

const Aveservice = {
  //metodo para traer todas las aves
  async traerAves() {
    return await prisma.ave.findMany();
  },

  async createAve(data) {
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