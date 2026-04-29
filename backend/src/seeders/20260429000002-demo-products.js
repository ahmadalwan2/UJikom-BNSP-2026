'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Insert Categories
    await queryInterface.bulkInsert('Categories', [
      { id: 1, name: 'Electronics', createdAt: new Date(), updatedAt: new Date() },
      { id: 2, name: 'Fashion', createdAt: new Date(), updatedAt: new Date() },
      { id: 3, name: 'Accessories', createdAt: new Date(), updatedAt: new Date() }
    ]);

    // 2. Insert Products
    return queryInterface.bulkInsert('Products', [
      {
        name: 'Premium Leather Watch',
        price: 2499000,
        stock: 50,
        description: 'Exclusive handmade leather watch with sapphire crystal.',
        categoryId: 3,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Noise Cancelling Headphones',
        price: 3599000,
        stock: 30,
        description: 'Pro-grade noise cancellation for immersive sound experience.',
        categoryId: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Minimalist Tote Bag',
        price: 1299000,
        stock: 100,
        description: 'Sleek design tote bag made from sustainable materials.',
        categoryId: 2,
        image: 'https://images.unsplash.com/photo-1584917033904-491a3c393843?w=800&auto=format',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Mechanical Keyboard Pro',
        price: 1899000,
        stock: 25,
        description: 'Custom mechanical keyboard with RGB backlighting.',
        categoryId: 1,
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&auto=format',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Products', null, {});
    await queryInterface.bulkDelete('Categories', null, {});
  }
};
