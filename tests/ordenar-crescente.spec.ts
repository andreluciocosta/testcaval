import { test, expect } from '@playwright/test';

test.describe('Funcionalidade de Ordenação de Produtos', () => {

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

    //And o usuario e redirecionado para tela com os produtos disponiveis
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    //And o usuario selecionar a opcao Price low to high no Filtro
    await page.locator('[data-test="product-sort-container"]').click()

    //Then a aplicacao reordena os produtos
    await page.locator('[data-test="secondary-header"]').click()


  });

});