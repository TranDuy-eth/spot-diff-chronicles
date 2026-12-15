import { HEIGHT, WIDTH } from './scene-art.js';

const directions = {
  arrowleft: [-1, 0], a: [-1, 0],
  arrowright: [1, 0], d: [1, 0],
  arrowup: [0, -1], w: [0, -1],
  arrowdown: [0, 1], s: [0, 1],
};

function imagePosition(canvas, event) {
  const bounds = canvas.getBoundingClientRect();
  return [(event.clientX - bounds.left) * WIDTH / bounds.width, (event.clientY - bounds.top) * HEIGHT / bounds.height];
}

export function connectInput(canvases, game, actions) {
  for (const canvas of canvases) {
    canvas.addEventListener('pointermove', event => {
      if (!game.modal) game.move(...imagePosition(canvas, event));
    });
    canvas.addEventListener('pointerleave', () => { game.cursor.visible = game.loupe; });
    canvas.addEventListener('click', event => {
      const [x, y] = imagePosition(canvas, event);
      game.move(x, y);
      actions.inspect(x, y);
    });
    canvas.addEventListener('contextmenu', event => {
      event.preventDefault();
      game.move(...imagePosition(canvas, event));
      actions.loupe();
    });
  }

  window.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    const direction = directions[key];
    if (direction && !game.modal) {
      event.preventDefault();
      const step = event.shiftKey ? 2 : 8;
      game.move(game.cursor.x + direction[0] * step, game.cursor.y + direction[1] * step);
      return;
    }
    if (event.repeat) return;
    const confirmation = key === ' ' || key === 'enter';
    if (confirmation && !game.modal && !event.target.closest?.('button')) {
      event.preventDefault();
      game.cursor.visible = true;
      actions.inspect(game.cursor.x, game.cursor.y);
    } else if (key === 'm') actions.audio();
    else if (key === 'r') actions.restart();
    else if (key === 'n') actions.next();
    else if (/^[1-8]$/.test(key)) actions.select(Number(key) - 1);
    else if (key === 'tab' && !event.shiftKey && !game.modal &&
      (event.target === document.body || canvases.includes(event.target))) {
      event.preventDefault();
      actions.tier();
    }
    else if (!game.modal && key === 'h') actions.hint();
    else if (!game.modal && key === 'z') actions.loupe();
  });
}
