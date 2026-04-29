const { Regency } = require('../../models');

exports.findAll = async () => {
  return await Regency.findAll();
};

exports.findById = async (id) => {
  return await Regency.findByPk(id);
};

exports.create = async (data) => {
  return await Regency.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await Regency.update(data, { where: { id } });
  if (!updated) return null;
  return await Regency.findByPk(id);
};

exports.delete = async (id) => {
  return await Regency.destroy({ where: { id } });
};
