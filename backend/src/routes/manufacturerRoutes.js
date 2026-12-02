const { Router } = require('express');
const manufacturerController = require('../controllers/manufacturerController');

const router = Router();

router.get('/', manufacturerController.list);
router.get('/:id', manufacturerController.getById);

module.exports = router;