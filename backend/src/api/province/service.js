const { Province } = require('../../models');

exports.findAll = async () => {
  return await Province.findAll();
};

exports.findById = async (id) => {
  return await Province.findByPk(id);
};

exports.create = async (data) => {
  return await Province.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await Province.update(data, { where: { id } });
  if (!updated) return null;
  return await Province.findByPk(id);
};

exports.delete = async (id) => {
  return await Province.destroy({ where: { id } });
};
