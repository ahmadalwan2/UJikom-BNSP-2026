const express = require('express');
const router = express.Router();
const controller = require('./controller');
const upload = require('../../middlewares/upload');

router.get('/', controller.findAll);
router.get('/:id', controller.findById);
router.post('/', upload.single('image'), controller.create);
router.put('/:id', upload.single('image'), controller.update);
router.delete('/:id', controller.delete);

module.exports = router;
