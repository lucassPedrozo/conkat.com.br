import assert from 'node:assert/strict';
import { test } from 'node:test';
import { labelCells } from './tabela.js';

test('cada célula ganha o nome da coluna, menos a primeira', () => {
  const html = '<p>antes</p><table><thead><tr><th>Dado</th><th>Para <b>quê</b></th></tr></thead><tbody><tr><td>Nome</td><td>Conta</td></tr><tr><td>IP</td><td>Segurança</td></tr></tbody></table>';
  const out = labelCells(html);
  assert.ok(out.includes('<td>Nome</td><td data-label="Para quê">Conta</td>'));
  assert.ok(out.includes('<td>IP</td><td data-label="Para quê">Segurança</td>'));
  assert.ok(out.startsWith('<p>antes</p>'));
});

test('texto sem tabela passa igual', () => {
  assert.equal(labelCells('<p>só texto</p>'), '<p>só texto</p>');
});
