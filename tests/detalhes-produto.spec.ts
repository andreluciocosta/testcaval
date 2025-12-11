import { test, expect } from '@playwright/test';

test.describe('verificar detalhes do produto', () => {

  test('Deve reordenar os produtos por preço (low to high)', async ({ page }) => {

    // Given que  o usuario acessa a aplicacao Sauce Demo
    await page.goto('https://www.saucedemo.com/');

    //When visualizar a tela de login
    // And preencher o campo usuario com o dado "standard_user"
    await page.locator('[data-test="username"]').fill('standard_user')

    //And preencher o campo senha com o dado "secret_sauce"
    await page.locator('[data-test="password"]').fill('secret_sauce')

    //And clicar no botao Login
    await page.locator('[data-test="login-button"]').click()

    //And o usuario e redirecionado para tela com os produtos disponiveis
    // Substitua 'Sauce Labs Backpack' pelo nome do produto que você quer testar
await page.locator('[data-test="inventory-item-name"]').filter({ hasText: 'Sauce Labs Backpack' }).click();
    
    //And clicar no nome  do produto "Sauce Labs Backpack"
    await page.locator('[data-test="inventory-item-name"]').click()

        //Then a aplicacao redireciona o usuario para pagina de detalhes do produto "Sauce Labs Backpack"
       
    
  });

});