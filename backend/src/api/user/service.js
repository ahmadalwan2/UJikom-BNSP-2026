const { User } = require('../../models');

exports.findAll = async () => {
  return await User.findAll();
};

exports.findById = async (id) => {
  return await User.findByPk(id);
};

exports.create = async (data) => {
  return await User.create(data);
};

exports.update = async (id, data) => {
  const [updated] = await User.update(data, { where: { id } });
  if (!updated) return null;
  return await User.findByPk(id);
};

exports.delete = async (id) => {
  return await User.destroy({ where: { id } });
};
exports.findByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};
