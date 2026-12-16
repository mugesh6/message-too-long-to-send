import { test } from "node:test";
import assert from "node:assert/strict";
import { matchHubRoutes } from "../src/lib/hub.ts";
import {
  hubCauseOptions,
  hubGiveOptions,
  hubRoutes,
  type HubCauseId,
  type HubGiveId,
} from "../src/content/involve.ts";

const giveIds = hubGiveOptions.map((option) => option.id);
const causeIds = hubCauseOptions.map((option) => option.id);

test("every route points somewhere real and uses known options", () => {
  const seen = new Set<string>();
  for (const route of hubRoutes) {
    assert.ok(!seen.has(route.id), `duplicate route id ${route.id}`);
    seen.add(route.id);
    assert.match(route.href, /^\//, `${route.id} href must be a site path`);
    assert.ok(route.give.length > 0, `${route.id} must accept at least one kind of gift`);
    assert.ok(route.causes.length > 0, `${route.id} must name a cause`);
    for (const give of route.give) assert.ok(giveIds.includes(give), `${route.id} give ${give}`);
    for (const cause of route.causes) assert.ok(causeIds.includes(cause), `${route.id} cause ${cause}`);
  }
});

test("anywhere is a wildcard: every route taking that gift is returned", () => {
  for (const give of giveIds as HubGiveId[]) {
    const { matches } = matchHubRoutes(give, "any");
    const expected = hubRoutes.filter((route) => route.give.includes(give));
    assert.equal(matches.length, expected.length, `give=${give}`);
    assert.ok(matches.length > 0, `give=${give} must not dead-end`);
  }
});

test("a chosen cause returns only routes written for it or for anywhere", () => {
  const { matches } = matchHubRoutes("skill", "education");
  assert.ok(matches.length > 0);
  for (const route of matches) {
    assert.ok(
      route.give.includes("skill") && (route.causes.includes("education") || route.causes.includes("any")),
      `${route.id} does not belong in skill + education`,
    );
  }
  // Routes written for the chosen cause come before generic ones.
  const firstGeneric = matches.findIndex((route) => !route.causes.includes("education"));
  const lastSpecific = matches.map((route) => route.causes.includes("education")).lastIndexOf(true);
  if (firstGeneric !== -1) assert.ok(lastSpecific < firstGeneric, "specific routes must sort first");
});

test("an unmatched pair returns no matches but still offers nearby routes", () => {
  const { matches, nearby } = matchHubRoutes("occasion", "medical-care");
  assert.equal(matches.length, 0);
  assert.ok(nearby.length > 0, "an empty match must not be a dead end");
  for (const route of nearby) {
    assert.ok(route.causes.includes("medical-care") || route.causes.includes("any"));
  }
});

test("no give option dead-ends for any of the seven causes", () => {
  for (const give of giveIds as HubGiveId[]) {
    for (const cause of causeIds as HubCauseId[]) {
      const { matches, nearby } = matchHubRoutes(give, cause);
      assert.ok(
        matches.length > 0 || nearby.length > 0,
        `give=${give} cause=${cause} has no way forward`,
      );
    }
  }
});
