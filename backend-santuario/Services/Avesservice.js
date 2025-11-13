  const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const Aveservice = {
  //metodo para traer todas las aves
  async traerAves() {
    return await prisma.ave.findMany();
  },

  async guardarAve(datos) {
    return await prisma.ave.create({datos});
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