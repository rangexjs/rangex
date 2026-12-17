import type { DerivedStateSource } from "#utilities";

import type { HandleResultsSyncParams } from "./HandleResultsSync-types";

/*
 * Binds the current match index and the match results to the engine's find-replace, recomputed on index or match
 * changes. Returns a cleanup function.
 */
export const handleResultsSync = ({ configPort, editorAPI }: HandleResultsSyncParams) => {
  const findReplace = editorAPI.getFindReplace();

  const indexChange: DerivedStateSource = {
    subscribe: (callback) => {
      const unsubscribe = findReplace.onIndexChange(callback);

      return unsubscribe;
    },
  };

  const matchesChange: DerivedStateSource = {
    subscribe: (callback) => {
      const unsubscribe = findReplace.onMatchesChange(callback);

      return unsubscribe;
    },
  };

  const currentIndexCleanup = configPort.bindCurrentIndex({
    compute: () => findReplace.currentIndex,
    sources: [indexChange, matchesChange],
  });

  const resultsCleanup = configPort.bindResults({
    compute: () => {
      const results = findReplace.matchedRanges.map(({ segmentText, matchStart, matchEnd }) => {
        return { segmentText, matchStart, matchEnd };
      });

      return results;
    },
    sources: [matchesChange],
  });

  return () => {
    resultsCleanup();
    currentIndexCleanup();
  };
};
