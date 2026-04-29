'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Regency extends Model {
    static associate(models) {
      Regency.belongsTo(models.Province, { foreignKey: 'provinceId' });
      Regency.hasMany(models.District, { foreignKey: 'regencyId' });
    }
  }
  Regency.init({
    provinceId: DataTypes.INTEGER,
    name: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Regency',
  });
  return Regency;
};