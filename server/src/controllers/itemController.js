const asyncHandler = require('../utils/asyncHandler');
const itemService = require('../services/itemService');

exports.listByType = (type) =>
  asyncHandler(async (req, res) => {
    const { categoryId, status, q } = req.query;
    const items = await itemService.listItems({ type, categoryId, status, q });
    res.status(200).json({ success: true, data: items });
  });

exports.getOne = asyncHandler(async (req, res) => {
  const item = await itemService.getItemById(req.params.id);
  res.status(200).json({ success: true, data: item });
});

exports.createByType = (type) =>
  asyncHandler(async (req, res) => {
    const item = await itemService.createItem(type, req.user.id, req.body);
    res.status(201).json({ success: true, data: item });
  });

exports.remove = asyncHandler(async (req, res) => {
  await itemService.deleteItem(req.params.id, req.user);
  res.status(200).json({ success: true, message: 'Item deleted.' });
});
