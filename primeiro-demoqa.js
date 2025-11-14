import { Selector } from 'testcafe';

const possivelPopup = Selector('button').filterVisible().nth(0);

fixture('Teste de formulário')
    .page('https://demoqa.com/text-box');

test('Fechar pop-up e preencher formulário', async t => {
    await t
        .maximizeWindow()
        .wait(2000);

    // Tenta clicar no primeiro botão visível (possível pop-up)
    if (await possivelPopup.exists && await possivelPopup.visible) {
        await t.click(possivelPopup);
    }

    await t
        .typeText('#userName', 'Carlos Testador')
        .typeText('#userEmail', 'carlos@teste.com')
        .typeText('#currentAddress', 'Rua dos Testes, 123')
        .click('#submit')
        .wait(5000);
});