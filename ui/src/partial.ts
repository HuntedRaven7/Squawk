//! Partial transcript stabilization for the two-pass live overlay (#45).
//!
//! Only tokens unchanged across consecutive updates are shown as stable;
//! the changing tail is rendered as tentative so streaming text never flickers.

export interface StabilizedPartial {
  /** Stable prefix that was identical to the previous update. */
  stable: string;
  /** Changing tail to display as tentative. */
  tentative: string;
}

/** Stabilize a streamed partial against the previous raw partial. */
export function stabilizePartial(
  previous: string,
  next: string,
): StabilizedPartial {
  const prevWords = previous.trim().split(/\s+/).filter(Boolean);
  const nextWords = next.trim().split(/\s+/).filter(Boolean);
  let shared = 0;
  while (
    shared < prevWords.length &&
    shared < nextWords.length &&
    prevWords[shared] === nextWords[shared]
  ) {
    shared += 1;
  }
  const stable = nextWords.slice(0, shared).join(" ");
  const tentative = nextWords.slice(shared).join(" ");
  return {
    stable: stable ? `${stable} ` : "",
    tentative,
  };
}
