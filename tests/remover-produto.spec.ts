import { test, expect } from '@playwright/test';

test.describe('Selecionar um dos produtos para compra e removê-lo do carrinho', () => {

  test('Deve reordenar os produtos por preço (low to high)', async ({ page }) => {

    // Given que  o usuario acessa a aplicacao Sauce Demo
    await page.goto('https://www.saucedemo.com/');

    //When visualizar a tela de login
    // And preencher o campo usuario com o dado "standard_user"
    await page.locator('[data-test="username"]').fill('standard_user')

    //And preencher o campo senha com o dado "secret_sauce"
    await page.locator('[data-test="password"]').fill('secret_sauce')

    //And clicar no botao Login
    await page.locator('[class="submit-button btn_action"]').click()

      });

});