import { test, expect } from '../../fixtures/custom-fixtures';

test.describe('API Tests @api', () => {
  test('GET /posts should return a list of posts', async ({ apiHelper }) => {
    const response = await apiHelper.get('/posts');
    await apiHelper.assertStatus(response, 200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('title');
  });

  test('POST /posts should create a new post', async ({ apiHelper }) => {
    const payload = {
      title: 'Playwright API Test',
      body: 'Sample post created by Playwright',
      userId: 1,
    };

    const response = await apiHelper.post('/posts', payload);
    await apiHelper.assertStatus(response, 201);

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(payload.title);
    expect(body.userId).toBe(payload.userId);
  });

  test('DELETE /posts/1 should return success', async ({ apiHelper }) => {
    const response = await apiHelper.delete('/posts/1');
    await apiHelper.assertStatus(response, 200);
  });
});
