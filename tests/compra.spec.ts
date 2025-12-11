import { test, expect } from '@playwright/test';

test.describe('efetuar um compra ', () => {

    test('Deve efetur um compra que esteja no carrinho', async ({ page }) => {

        // Given que  o usuario acessa a aplicacao Sauce Demo
        await page.goto('https://www.saucedemo.com/');

        //When visualizar a tela de login
        // And preencher o campo usuario com o dado "standard_user"
        await page.locator('[data-test="username"]').fill('standard_user')

        //And preencher o campo senha com o dado "secret_sauce"
        await page.locator('[data-test="password"]').fill('secret_sauce')

        //And clicar no botao Login
        await page.locator('[class="submit-button btn_action"]').click()

        //And clicar no nome  do produto "Sauce Labs Backpack"
       await page.locator('[data-test="inventory-item-name"]').nth(2).click();
        //And visualizar detalhes do produto "Sauce Labs Backpack"
        //And clicar no botao add to Cart da pagina de detalhes
        await page.locator('[data-test="add-to-cart"]').click()

        // And clicar no botao my cart para visualizar o carrinho de compras
        await page.locator('[data-test="shopping-cart-link"]').click()

        //And verificar se esta incluido no carrinho de compras o produto "Sauce Labs Backpack"
        // And clicar no botao checkout para prosseguir com a compra
        await page.locator('[data-test="checkout"]').click()

        //And digitar no campo First Name o primeiro nome "Douglas"
        await page.locator('[data-test="firstName"]').fill('Douglas')

        //And digitar no campo Last Name o sobrenome "Cavalcante"
        await page.locator('[data-test="lastName"]').fill('Cavalcante')

        //And digitar no campo postal code o cep "54440620"
        await page.locator('[data-test="postalCode"]').fill('54440620')

        //And clicar no botao continuar
        await page.locator('[data-test="continue"]').click()

        // And na  tela de Checkout Overview clicar no botao Finish
        await page.locator('[data-test="finish"]').click()


    });

});