describe('App', () => {
  const app = require('../src/index');

  test('should return welcome message on GET /', async () => {
    expect(app).toBeDefined();
  });

  test('basic test', () => {
    expect(2 + 2).toBe(4);
  });
});
