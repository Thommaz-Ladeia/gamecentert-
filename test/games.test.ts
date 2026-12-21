import assert from 'node:assert/strict';
import test from 'node:test';
import * as shared from '../src/game/index.ts';

const norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const unique = (items: string[]) => assert.equal(new Set(items).size, items.length);

test('catálogo tem os três jogos', () => {
  assert.deepEqual(shared.GAMES.map((g) => g.slug), ['imagem-e-acao', 'espiao', 'vitima-detetive-ladrao']);
  assert.equal(shared.getGameBySlug('espiao')?.title, 'Espião');
  assert.equal(shared.getGameBySlug('nao-existe'), undefined);
});

test('baralho: 250 cartas, 50 por categoria, sem repetição', () => {
  const meta = shared.getImagemAcaoMeta();
  assert.equal(meta.totalCards, 250);
  for (const c of meta.categories) assert.equal(c.totalCards, 50, c.id);
  unique(shared.IMAGEM_ACAO_CARDS.map((c) => c.id));
  unique(shared.IMAGEM_ACAO_CARDS.map((c) => norm(c.word)));
});

test('locais: 60, 15 por tema, 7 papéis distintos cada', () => {
  const meta = shared.getEspiaoMeta();
  assert.equal(meta.totalLocations, 60);
  for (const t of meta.themes) assert.equal(t.totalLocations, 15, t.id);
  unique(shared.ESPIAO_LOCATIONS.map((l) => l.id));
  unique(shared.ESPIAO_LOCATIONS.map((l) => norm(l.name)));
  for (const l of shared.ESPIAO_LOCATIONS) {
    assert.equal(l.roles.length, 7, l.name);
    unique(l.roles);
  }
});

test('imagem e ação: não repete até acabar e então reembaralha', () => {
  const used: string[] = [];
  for (let i = 0; i < 50; i++) {
    const r = shared.drawImagemAcaoCard({ categories: ['acao'], excludeIds: used });
    assert.equal(r.card.category, 'acao');
    assert.equal(r.deckReshuffled, false);
    assert.equal(r.remainingInPool, 49 - i);
    used.push(r.card.id);
  }
  unique(used);
  assert.equal(shared.drawImagemAcaoCard({ categories: ['acao'], excludeIds: used }).deckReshuffled, true);
});

test('espião: quantidade certa e o espião não recebe o local', () => {
  const playerNames = Array.from({ length: 12 }, (_, i) => `J${i}`);
  for (let i = 0; i < 200; i++) {
    const r = shared.startEspiaoRound({ playerNames, spyCount: 3, themes: ['cotidiano'] });
    const spies = r.assignments.filter((a) => a.isSpy);
    assert.equal(spies.length, 3);
    assert.ok(spies.every((s) => s.locationName === null && s.role === null));
    assert.ok(r.assignments.filter((a) => !a.isSpy).every((a) => a.locationName === r.location.name && a.role));
    assert.equal(r.possibleLocations.length, 15);
    assert.ok(r.possibleLocations.includes(r.location.name));
    assert.ok(playerNames.includes(r.firstAskerName));
  }
});

test('espião: respeita locais usados e opção sem papéis', () => {
  const ids = shared.ESPIAO_LOCATIONS.map((l) => l.id);
  const r = shared.startEspiaoRound({ playerNames: ['a', 'b', 'c'], spyCount: 1, excludeLocationIds: ids.slice(1), assignRoles: false });
  assert.equal(r.location.id, ids[0]);
  assert.ok(r.assignments.every((a) => a.role === null));
});

test('vítima, detetive, ladrão: distribui os papéis pedidos', () => {
  const playerNames = Array.from({ length: 16 }, (_, i) => `J${i}`);
  const r = shared.startVdlRound({ playerNames, detectiveCount: 2, thiefCount: 2 });
  const count = (role: shared.VdlRole) => r.assignments.filter((a) => a.role === role).length;
  assert.deepEqual([count('detetive'), count('ladrao'), count('vitima')], [2, 2, 12]);
  assert.equal(r.victimCount, 12);
});

test('todo jogo tem manual completo', () => {
  for (const { slug } of shared.GAMES) {
    const manual = shared.MANUALS[slug];
    assert.ok(manual, slug);
    assert.ok(manual.goal && manual.setup.length && manual.steps.length >= 3 && manual.ending.length, slug);
  }
});
