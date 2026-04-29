const { Order, User, OrderDetail, Product, Sequelize } = require('../../models');
const { Op } = Sequelize;

exports.findAll = async (query = {}) => {
  const { startDate, endDate, userId } = query;
  const where = {};
  
  if (startDate && endDate) {
    where.orderDate = {
      [Op.between]: [new Date(startDate), new Date(endDate)]
    };
  }

  if (userId) {
    where.userId = userId;
  }
  
  return await Order.findAll({ 
    where,
    include: [
      { model: User, attributes: ['name', 'email'] },
      { 
        model: OrderDetail, 
        include: [{ model: Product, attributes: ['name', 'price'] }] 
      }
    ],
    order: [['orderDate', 'DESC']]
  });
};

exports.findById = async (id) => {
  return await Order.findByPk(id);
};

exports.create = async (data) => {
  return await Order.create(data, {
    include: [{ model: OrderDetail }]
  });
};

exports.update = async (id, data) => {
  const [updated] = await Order.update(data, { where: { id } });
  if (!updated) return null;
  return await Order.findByPk(id);
};

exports.delete = async (id) => {
  return await Order.destroy({ where: { id } });
};
