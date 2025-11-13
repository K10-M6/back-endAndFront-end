    const AvesController=require('../Controllers/AvesController');
const express = require('express');     
const router = express.Router();

router.get('/aves', AvesController.traerAves);
router.post('/aves', AvesController.createAve);
router.put('/aves', AvesController.actualizarAve);
router.delete('/aves', AvesController.eliminarAve);

module.exports=router;