/**
 * Tells real pointer movement apart from the pointer events a browser fires when the page
 * scrolls underneath a cursor that is not moving (the element slides under the cursor, so
 * the browser reports the pointer "entering" or "moving over" it).
 *
 * Call `trackPointer()` once (it is idempotent); then, inside a pointermove handler,
 * `pointerMoved()` says whether that event came from the pointer actually moving, and
 * `scrolledRecently()` whether the page has just scrolled.
 */

let installed = false;
let lastX = Number.NaN;
let lastY = Number.NaN;
let moved = false;
let lastScroll = -Infinity;

export function trackPointer() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  // Capture on window runs before any element's own listener for the same event.
  window.addEventListener(
    "pointermove",
    (e) => {
      moved = e.clientX !== lastX || e.clientY !== lastY;
      lastX = e.clientX;
      lastY = e.clientY;
    },
    { capture: true, passive: true },
  );
  window.addEventListener(
    "scroll",
    () => {
      lastScroll = performance.now();
    },
    { capture: true, passive: true },
  );
}

/** Whether the pointermove event being handled came from the pointer itself moving. */
export const pointerMoved = () => moved;

/** Whether the page scrolled within the last `ms` milliseconds. */
export const scrolledRecently = (ms = 250) => performance.now() - lastScroll < ms;
