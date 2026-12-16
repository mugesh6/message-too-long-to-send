import {
  hubRoutes,
  type HubCauseId,
  type HubGiveId,
  type HubRoute,
} from "../content/involve";

export type HubMatch = { matches: HubRoute[]; nearby: HubRoute[] };

/**
 * "Anywhere it is needed" is a wildcard: the visitor has not narrowed the
 * cause, so every route that takes this kind of gift qualifies. With a cause
 * chosen, routes written for that cause come first, then routes marked "any".
 */
export function matchHubRoutes(give: HubGiveId, cause: HubCauseId): HubMatch {
  const matches = hubRoutes
    .filter(
      (route) =>
        route.give.includes(give) &&
        (cause === "any" || route.causes.includes(cause) || route.causes.includes("any")),
    )
    .sort(
      (a, b) =>
        (cause !== "any" && a.causes.includes(cause) ? 0 : 1) -
        (cause !== "any" && b.causes.includes(cause) ? 0 : 1),
    );

  // Nothing on the board answers this exact pair: offer the closest routes for
  // that cause instead of a dead end.
  const nearby =
    matches.length === 0
      ? hubRoutes
          .filter((route) => route.causes.includes(cause) || route.causes.includes("any"))
          .slice(0, 3)
      : [];

  return { matches, nearby };
}
