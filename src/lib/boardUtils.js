/** Compare a board connection without depending on which endpoint is first. */
export function sameConnectionPair(a, b, from, to) {
  return (a === from && b === to) || (a === to && b === from);
}

export function hasDuplicateConnection(threads, from, to, excludeId = null) {
  return threads.some(
    (thread) => thread.id !== excludeId && sameConnectionPair(thread.from, thread.to, from, to),
  );
}
