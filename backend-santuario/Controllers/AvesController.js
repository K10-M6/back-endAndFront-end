const Aveservice = require("../Services/Avesservice");

const AvesController = {
  async traerAves(req, res) {
    const avesillas = await Aveservice.traerAves();
    res.json(avesillas);
  },

  async createAve(req, res) {
    const nuevaAve = req.body;
    const aveCreada = await Aveservice.createAve(nuevaAve);
    res.status(201).json(aveCreada);
  },

  async actualizarAve(req, res) {
    const { id } = req.params;
    const datosActualizados = req.body;
    const aveActualizada = await Aveservice.actualizarAve(id, datosActualizados);
    res.json(aveActualizada);
  },

  async eliminarAve(req, res) {
    const { id } = req.params;
    await Aveservice.eliminarAve(id);
    res.status(204).send();
  }
};

module.exports = AvesController;