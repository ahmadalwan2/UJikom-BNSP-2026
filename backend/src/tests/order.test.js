const request = require('supertest');
const app = require('../app');

describe('GET /api/orders report', () => {
  it('should filter orders by date range', async () => {
    const startDate = '2024-01-01';
    const endDate = '2024-12-31';
    const res = await request(app)
      .get(`/api/orders?startDate=${startDate}&endDate=${endDate}`);
    
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    
    res.body.forEach(order => {
      const orderDate = new Date(order.orderDate).toISOString().split('T')[0];
      expect(orderDate >= startDate).toBeTruthy();
      expect(orderDate <= endDate).toBeTruthy();
    });
  });
});
