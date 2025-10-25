const { test, expect } = require('@playwright/test');

test.describe('Tic Tac Toe Game', () => {
  test('AI never loses when playing as X against AI O', async ({ page }) => {
    // Navigate to the game
    await page.goto('/');
    
    // Wait for the page to load
    await expect(page.locator('h1')).toContainText('Tic Tac Toe');
    
    // Switch to AI mode
    await page.click('#mode-btn');
    await expect(page.locator('#mode-btn')).toContainText('Play vs AI (O)');
    
    // Reset the game to ensure clean state
    await page.click('#reset-btn');
    
    // Make strategic X moves to try to win
    // Start with center (best opening move)
    await page.click('#cell-4');
    await expect(page.locator('#cell-4')).toContainText('X');
    
    // Wait for AI response
    await page.waitForTimeout(200);
    
    // Make another X move (corner)
    await page.click('#cell-0');
    await expect(page.locator('#cell-0')).toContainText('X');
    
    // Wait for AI response
    await page.waitForTimeout(200);
    
    // Make another X move (another corner)
    await page.click('#cell-2');
    await expect(page.locator('#cell-2')).toContainText('X');
    
    // Wait for AI response
    await page.waitForTimeout(200);
    
    // Make final X move
    await page.click('#cell-6');
    await expect(page.locator('#cell-6')).toContainText('X');
    
    // Wait for final AI response
    await page.waitForTimeout(200);
    
    // Check the final game status
    const status = await page.locator('#status').textContent();
    
    // AI should never lose - result should be either "O wins!" or "Draw!"
    expect(status).not.toBe('X wins!');
    expect(['O wins!', 'Draw!']).toContain(status);
    
    // Verify the game is over (board should be disabled)
    const cells = page.locator('.cell');
    const cellCount = await cells.count();
    
    for (let i = 0; i < cellCount; i++) {
      const cell = cells.nth(i);
      const isDisabled = await cell.isDisabled();
      expect(isDisabled).toBe(true);
    }
  });
  
  test('game can be reset and played again', async ({ page }) => {
    await page.goto('/');
    
    // Play a quick game
    await page.click('#cell-0');
    await page.click('#cell-1');
    await page.click('#cell-2');
    
    // Reset the game
    await page.click('#reset-btn');
    
    // Verify board is cleared
    const cells = page.locator('.cell');
    const cellCount = await cells.count();
    
    for (let i = 0; i < cellCount; i++) {
      const cell = cells.nth(i);
      const text = await cell.textContent();
      expect(text).toBe('');
      const isDisabled = await cell.isDisabled();
      expect(isDisabled).toBe(false);
    }
    
    // Verify status is reset
    const status = await page.locator('#status').textContent();
    expect(status).toContain('Your move: X');
  });
});

