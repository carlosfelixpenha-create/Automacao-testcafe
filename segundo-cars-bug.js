import { Selector, ClientFunction } from 'testcafe';

const removerBanner = ClientFunction(() => {
    const estilo = document.createElement('style');
    estilo.innerHTML = `
        #fixedban, #close-fixedban {
            display: none !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
    `;
    document.head.appendChild(estilo);
});

fixture('Buggy Cars Rating')
    .page('https://buggy.justtestit.org');

test('Remover banner e verificar título', async t => {
    await t.maximizeWindow();
    await removerBanner(); // injeta CSS para esconder o banner
    await t.wait(2000);    // tempo para garantir que o banner não carregue

    const titulo = Selector('h3').withText('Popular Make');

    await t
        .expect(titulo.exists).ok('Título "Popular Make" não encontrado')
        .wait(5000); // tempo para visualizar o resultado
});