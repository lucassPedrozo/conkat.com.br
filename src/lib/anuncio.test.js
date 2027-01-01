import assert from 'node:assert/strict';
import { test } from 'node:test';
import { excerpt, isListingId, priceLabel, reachLabel, toView } from './anuncio.js';

test('só aceita id no formato da API', () => {
  assert.equal(isListingId('01a29b2c-9123-749a-8eb1-8a9096b28a91'), true);
  assert.equal(isListingId('../admin'), false);
  assert.equal(isListingId(undefined), false);
});

test('preço com os mesmos textos do app', () => {
  assert.equal(priceLabel('starting_from', '80.00'), 'a partir de R$ 80');
  assert.equal(priceLabel('fixed', '1234.50'), 'R$ 1.234,50, preço fechado');
  assert.equal(priceLabel('hourly', '60.00'), 'R$ 60 por hora');
  assert.equal(priceLabel('daily', '300.00'), 'R$ 300 por dia');
  assert.equal(priceLabel('negotiable', null), 'Preço a combinar');
});

test('até onde atende, com os mesmos textos do app', () => {
  assert.equal(reachLabel({ servesWholeCity: true, attendsEmergencies: true }), 'Cidade toda · Atende emergência');
  assert.equal(reachLabel({ servesWholeCity: false, attendsEmergencies: true }), 'Atende emergência');
  assert.equal(reachLabel({}), '');
});

test('resumo corta em palavra inteira', () => {
  assert.equal(excerpt('curto'), 'curto');
  const cut = excerpt('palavra '.repeat(40), 50);
  assert.ok(cut.length <= 50 && cut.endsWith('palavra…'));
});

test('usa a capa, só com https, e não expõe os contatos', () => {
  const listing = {
    title: 'Pintura', priceType: 'negotiable', priceAmount: null, neighborhood: 'Centro',
    city: { name: 'Joinville', stateUf: 'SC' }, description: 'Texto',
    images: [{ publicUrl: 'https://a.test/1.jpg', isCover: false }, { publicUrl: 'https://a.test/2.jpg', isCover: true }],
    contacts: [{ type: 'whatsapp', value: '+5547999990001' }],
  };
  const view = toView(listing);
  assert.equal(view.image, 'https://a.test/2.jpg');
  assert.equal(view.place, 'Centro · Joinville, SC');
  assert.ok(!JSON.stringify(view).includes('99999'));
  assert.equal(toView({ ...listing, images: [{ publicUrl: 'javascript:alert(1)', isCover: true }] }).image, null);
});
