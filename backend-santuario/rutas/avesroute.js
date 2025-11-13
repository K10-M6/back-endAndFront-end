const AvesController=require('../Controllers/AvesController');
const express = require('express');     
const router = express.Router();

router.get('/aves', AvesController.traerAves);
router.post('/aves', AvesController.createAve);
router.put('/aves', AvesController.actualizarAve);
router.delete('/aves/:id', AvesController.eliminarAve);

module.exports=router;