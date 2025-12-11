import { test, expect } from '@playwright/test';

test.describe('testar senha invalida', () => {

  test('Deve reordenar os produtos por preço (low to high)', async ({ page }) => {

    // Given que  o usuario acessa a aplicacao Sauce Demo
    await page.goto('https://www.saucedemo.com/');

    //When visualizar a tela de login
    // And preencher o campo usuario com o dado "standard_user"
    await page.locator('[data-test="username"]').fill('standard_user')

      // And preencher o campo senha com o dado "Teste"
    await page.locator('[data-test="password"]').fill('teste')

    //And clicar no botao Login
    await page.locator('[class="submit-button btn_action"]').click()

       // Then a aplicacao exibe a mensagem : "Epic sadface: Username and password do not match any user in this service"
       await page.locator('[data-test="error"]')

      });

});