'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Provinces
    await queryInterface.bulkInsert('Provinces', [
      { id: 1, name: 'DKI Jakarta', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, name: 'Jawa Barat', createdAt: new Date(), updatedAt: new Date() }
    ]);

    // 2. Regencies
    await queryInterface.bulkInsert('Regencies', [
      { id: 1, provinceId: 1, name: 'Jakarta Selatan', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, provinceId: 1, name: 'Jakarta Pusat', createdAt: new Date(), updatedAt: new Date() },
      { id: 3, provinceId: 2, name: 'Depok', createdAt: new Date(), updatedAt: new Date() },
      { id: 4, provinceId: 2, name: 'Bandung', createdAt: new Date(), updatedAt: new Date() }
    ]);

    // 3. Districts
    return queryInterface.bulkInsert('Districts', [
      { id: 1, regencyId: 1, name: 'Kebayoran Baru', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, regencyId: 3, name: 'Pancoran Mas', createdAt: new Date(), updatedAt: new Date() }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Districts', null, {});
    await queryInterface.bulkDelete('Regencies', null, {});
    await queryInterface.bulkDelete('Provinces', null, {});
  }
};
