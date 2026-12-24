/** Sticks small draggable stickers onto a box, as `{ name: image }`. Where each one starts is set in
    CSS by its name. Purely decorative, and nothing is remembered. */
export function stickOn(box: HTMLElement, art: Record<string, string>) {
  let top = 1;
  for (const [name, src] of Object.entries(art)) {
    const sticker = new Image();
    sticker.src = src;
    sticker.alt = "";
    sticker.className = `extra ${name}`;
    sticker.draggable = false;

    // Distance dragged from the starting spot, limited so the sticker can't leave the page.
    let x = 0;
    let y = 0;
    const moveTo = (newX: number, newY: number) => {
      const page = document.body.getBoundingClientRect();
      const now = sticker.getBoundingClientRect();
      x = Math.max(x + page.left - now.left, Math.min(x + page.right - now.right, newX));
      y = Math.max(y + page.top - now.top, Math.min(y + page.bottom - now.bottom, newY));
      sticker.style.translate = `${x}px ${y}px`;
    };

    sticker.addEventListener("pointerdown", (down) => {
      if (down.button !== 0) return;
      const startX = x - down.pageX;
      const startY = y - down.pageY;
      const drag = new AbortController();
      const { signal } = drag;
      sticker.setPointerCapture(down.pointerId);
      sticker.style.zIndex = String(++top);
      sticker.addEventListener("pointermove", (move) => moveTo(startX + move.pageX, startY + move.pageY), { signal });
      sticker.addEventListener("lostpointercapture", () => drag.abort(), { signal });
    });
    // Only moved stickers can end up off the page when it shrinks.
    addEventListener("resize", () => {
      if (x || y) moveTo(x, y);
    });
    box.append(sticker);
  }
}
