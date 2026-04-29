const { District } = require('../../models');

exports.findAll = async () => {
  return await District.findAll();
};

exports.findById = async (id) => {
  return await District.findByPk(id);
};

exports.create = async (data) => {
  return await District.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await District.update(data, { where: { id } });
  if (!updated) return null;
  return await District.findByPk(id);
};

exports.delete = async (id) => {
  return await District.destroy({ where: { id } });
};
