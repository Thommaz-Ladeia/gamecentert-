import type {
  EspiaoMetaResponse,
  EspiaoPlayerAssignment,
  EspiaoStartRoundRequest,
  EspiaoStartRoundResponse,
  EspiaoThemeInfo,
} from './types.ts';
import { ESPIAO_LOCATIONS, ESPIAO_THEMES } from './data/espiao.ts';
import { createRoundId, pickRandom, shuffle } from './random.ts';

export function getEspiaoMeta(): EspiaoMetaResponse {
  const themes: EspiaoThemeInfo[] = ESPIAO_THEMES.map((theme) => ({
    ...theme,
    totalLocations: ESPIAO_LOCATIONS.filter((loc) => loc.theme === theme.id).length,
  }));

  return {
    themes,
    totalLocations: ESPIAO_LOCATIONS.length,
  };
}

export function startEspiaoRound(input: EspiaoStartRoundRequest): EspiaoStartRoundResponse {
  const selectedThemes =
    input.themes && input.themes.length > 0 ? input.themes : null;

  const pool = selectedThemes
    ? ESPIAO_LOCATIONS.filter((loc) => selectedThemes.includes(loc.theme))
    : ESPIAO_LOCATIONS;

  const excluded = new Set(input.excludeLocationIds ?? []);
  const available = pool.filter((loc) => !excluded.has(loc.id));

  const deckReshuffled = available.length === 0;
  const drawFrom = deckReshuffled ? pool : available;

  const chosenLocation = pickRandom(drawFrom);

  // Pick unique spy indices
  const playerIndices = input.playerNames.map((_, index) => index);
  const spyIndices = new Set(shuffle(playerIndices).slice(0, input.spyCount));

  const shouldAssignRoles = input.assignRoles !== false;
  const shuffledRoles = shuffle(chosenLocation.roles);
  let roleCursor = 0;

  const assignments: EspiaoPlayerAssignment[] = input.playerNames.map(
    (playerName, playerIndex) => {
      const isSpy = spyIndices.has(playerIndex);
      if (isSpy) {
        return {
          playerIndex,
          playerName,
          isSpy: true,
          locationName: null,
          role: null,
        };
      }

      const role = shouldAssignRoles
        ? shuffledRoles[roleCursor % shuffledRoles.length]
        : null;
      roleCursor += 1;

      return {
        playerIndex,
        playerName,
        isSpy: false,
        locationName: chosenLocation.name,
        role,
      };
    },
  );

  const firstAskerName = pickRandom(input.playerNames);

  const possibleLocations = pool
    .map((loc) => loc.name)
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));

  return {
    roundId: createRoundId(),
    location: {
      id: chosenLocation.id,
      name: chosenLocation.name,
      theme: chosenLocation.theme,
    },
    spyCount: input.spyCount,
    firstAskerName,
    assignments,
    possibleLocations,
    remainingLocations: Math.max(drawFrom.length - 1, 0),
    deckReshuffled,
  };
}
