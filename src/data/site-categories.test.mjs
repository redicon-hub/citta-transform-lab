import { test } from "node:test";
import assert from "node:assert/strict";
import { megaMenuGroups, megaMenuVisuals, orderedMegaMenuGroups } from "./site-categories.ts";

test("the megamenu highlights the four requested departments", () => {
  assert.deepEqual(
    megaMenuGroups.filter((group) => group.featured).map((group) => group.title),
    ["Letti a scomparsa", "Divani letto", "Tavoli e consolle", "Bagni e lavanderie"],
  );
});

test("Zona notte preserves every live parent and nested submenu", () => {
  const night = megaMenuGroups.find((group) => group.id === "zona-notte");
  assert.ok(night);
  assert.deepEqual(
    night.entries.map((entry) => entry.title),
    [
      "Camere",
      "Gruppo letto",
      "Panca fondo letto",
      "Camerette",
      "Armadi su misura a Milano",
      "Letti",
      "Materassi e cuscini",
      "Reti ortopediche",
    ],
  );
  const children = Object.fromEntries(
    night.entries.map((entry) => [entry.title, (entry.items ?? []).map(([label]) => label)]),
  );
  assert.deepEqual(children["Gruppo letto"], ["Comò e comodini", "Cassettiere e settimini"]);
  assert.deepEqual(children["Armadi su misura a Milano"], [
    "Armadio anta battente",
    "Armadio anta scorrevole",
    "Cabina armadio su misura",
  ]);
  assert.deepEqual(children["Letti"], ["Letti imbottiti", "Letti in ferro battuto", "Letti in legno"]);
  assert.deepEqual(children["Materassi e cuscini"], ["Materasso"]);
  assert.deepEqual(children["Reti ortopediche"], ["Rete ortopedica fissa", "Rete ortopedica con movimento"]);
});

test("the approved category order retains every existing department", () => {
  assert.equal(orderedMegaMenuGroups.length, megaMenuGroups.length);
  assert.deepEqual(
    orderedMegaMenuGroups.map((group) => group.id),
    [
      "letti",
      "divani-letto",
      "divani-poltrone-pouf",
      "tavoli-consolle",
      "cucine",
      "zona-giorno",
      "zona-notte",
      "bagni-lavanderie",
      "sedute",
      "complementi",
      "offerte",
    ],
  );
});

test("every menu category has real photography and a consultation message", () => {
  for (const group of megaMenuGroups) {
    const visual = megaMenuVisuals[group.id];
    assert.ok(visual, `Missing visual for ${group.id}`);
    assert.match(visual.image, /^https:\/\/artigianiincitta\.it\/wp-content\/uploads\//);
    assert.ok(visual.tagline.length > 10);
    assert.ok(visual.description.length > 30);
  }
});
