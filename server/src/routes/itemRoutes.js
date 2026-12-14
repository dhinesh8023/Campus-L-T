const express = require('express');
const itemController = require('../controllers/itemController');
const validate = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { createItemSchema } = require('../validators/itemValidator');

const createItemRouter = (type) => {
  const router = express.Router();
  router.get('/', protect, itemController.listByType(type));
  router.get('/:id', protect, itemController.getOne);
  router.post('/', protect, validate(createItemSchema), itemController.createByType(type));
  router.delete('/:id', protect, itemController.remove);
  return router;
};

module.exports = createItemRouter;
