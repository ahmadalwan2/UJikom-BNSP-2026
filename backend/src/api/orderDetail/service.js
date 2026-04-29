const { OrderDetail } = require('../../models');

exports.findAll = async () => {
  return await OrderDetail.findAll();
};

exports.findById = async (id) => {
  return await OrderDetail.findByPk(id);
};

exports.create = async (data) => {
  return await OrderDetail.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await OrderDetail.update(data, { where: { id } });
  if (!updated) return null;
  return await OrderDetail.findByPk(id);
};

exports.delete = async (id) => {
  return await OrderDetail.destroy({ where: { id } });
};
