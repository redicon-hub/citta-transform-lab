import { test } from "node:test";
import assert from "node:assert/strict";
import { megaMenuGroups, megaMenuNeeds, megaMenuVisuals } from "./site-categories.ts";

const titles = (group) => group.sections.map((section) => section.title);
const labels = (group, title) =>
  group.sections.find((section) => section.title === title).items.map((item) => item.label);
const byId = (id) => megaMenuGroups.find((group) => group.id === id);

test("the megamenu lists the nine categories the client selected, in order", () => {
  assert.deepEqual(
    megaMenuGroups.map((group) => group.title),
    [
      "Letti a scomparsa",
      "Divani letto",
      "Divani, poltrone e pouf",
      "Tavoli e consolle",
      "Cucine",
      "Zona giorno",
      "Zona notte",
      "Bagni e lavanderie",
      "Offerte",
    ],
  );
});

test("each category keeps the client's groups", () => {
  assert.deepEqual(titles(byId("letti")), ["Apertura e meccanismi", "Funzioni integrate", "Dimensioni ed esigenze"]);
  assert.deepEqual(titles(byId("divani-letto")), ["Materasso e comfort", "Meccanismi", "Posti letto"]);
  assert.deepEqual(titles(byId("divani-poltrone-pouf")), ["Divani", "Poltrone", "Pouf"]);
  assert.deepEqual(titles(byId("tavoli-consolle")), ["Tavoli", "Consolle"]);
  assert.deepEqual(titles(byId("cucine")), ["Salvaspazio", "Su misura e stili"]);
  assert.deepEqual(titles(byId("zona-giorno")), ["Soggiorno", "Ingresso e complementi"]);
  assert.deepEqual(titles(byId("zona-notte")), ["Camere e complementi", "Armadi su misura", "Letti", "Materassi e reti"]);
  assert.deepEqual(titles(byId("bagni-lavanderie")), ["Arredo bagno", "Arredo lavanderia"]);
  assert.deepEqual(titles(byId("offerte")), ["Occasioni"]);
});

test("wall-bed and night-zone groups list the client's entries", () => {
  assert.deepEqual(labels(byId("letti"), "Funzioni integrate"), [
    "Letti a scomparsa con divano",
    "Letti a scomparsa con scrivania",
    "Letti a scomparsa con tavolo",
    "Letti con TV a scomparsa",
    "Armadio con letto a scomparsa artigianale",
    "Mobile con letto a scomparsa",
  ]);
  assert.deepEqual(labels(byId("letti"), "Dimensioni ed esigenze"), [
    "Letti singoli a scomparsa",
    "Letti matrimoniali a scomparsa",
    "Letti per bambini a scomparsa",
    "Camerette salvaspazio",
    "Letti a scomparsa a prezzi economici",
  ]);
  assert.deepEqual(labels(byId("zona-notte"), "Materassi e reti"), [
    "Materassi e cuscini",
    "Materassi",
    "Reti ortopediche",
    "Reti ortopediche fisse",
    "Reti ortopediche con movimento",
  ]);
});

test("every entry has a destination and every category a photo and tagline", () => {
  let count = 0;
  for (const group of megaMenuGroups) {
    const visual = megaMenuVisuals[group.id];
    assert.ok(visual, `Missing visual for ${group.id}`);
    assert.match(visual.image, /^https:\/\/artigianiincitta\.it\/wp-content\/uploads\//);
    assert.ok(visual.tagline.length > 10);
    for (const section of group.sections)
      for (const item of section.items) {
        count += 1;
        assert.match(item.href, /^https:\/\/artigianiincitta\.it\/.+\/$/, item.label);
      }
  }
  assert.equal(count, 80);
});

test("the five needs lead to the categories the client chose", () => {
  const need = (title) => megaMenuNeeds.find((entry) => entry.title === title).groupIds;
  assert.equal(megaMenuNeeds.length, 5);
  assert.deepEqual(need("Guadagnare spazio"), ["letti", "tavoli-consolle", "cucine"]);
  assert.deepEqual(need("Dormire bene ogni notte"), ["divani-letto", "zona-notte"]);
  assert.deepEqual(need("Arredare un ambiente"), ["cucine", "zona-giorno", "zona-notte", "bagni-lavanderie"]);
  assert.deepEqual(need("Ospitare con comodità"), ["letti", "divani-letto", "divani-poltrone-pouf"]);
  assert.deepEqual(need("Organizzare la casa"), ["zona-giorno", "zona-notte", "bagni-lavanderie"]);
  assert.deepEqual(labels(byId("tavoli-consolle"), "Tavoli")[0], "Tavoli trasformabili");
});
