const { Product } = require('../../models');

exports.findAll = async () => {
  return await Product.findAll();
};

exports.findById = async (id) => {
  return await Product.findByPk(id);
};

exports.create = async (data) => {
  return await Product.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await Product.update(data, { where: { id } });
  if (!updated) return null;
  return await Product.findByPk(id);
};

exports.delete = async (id) => {
  return await Product.destroy({ where: { id } });
};
