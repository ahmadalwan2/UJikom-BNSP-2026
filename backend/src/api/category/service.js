const { Category } = require('../../models');

exports.findAll = async () => {
  return await Category.findAll();
};

exports.findById = async (id) => {
  return await Category.findByPk(id);
};

exports.create = async (data) => {
  return await Category.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await Category.update(data, { where: { id } });
  if (!updated) return null;
  return await Category.findByPk(id);
};

exports.delete = async (id) => {
  return await Category.destroy({ where: { id } });
};
