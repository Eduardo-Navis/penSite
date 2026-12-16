import { purchaseUrl } from './config.js';
import { revealText } from './typography.js';

export function bindPurchase(onExplore) {
  const dialog = document.querySelector('#purchase-dialog');
  const explore = dialog.querySelector('#dialog-explore');

  function openPurchase() {
    if (purchaseUrl) {
      window.location.assign(purchaseUrl);
      return;
    }

    dialog.showModal();
    revealText(dialog.querySelector('.mono'));
    revealText(dialog.querySelector('#purchase-title'), 140);
    revealText(dialog.querySelector('#purchase-description'), 350, 70);
    revealText(explore, 740);
  }

  for (const button of document.querySelectorAll('[data-buy]')) {
    button.addEventListener('click', openPurchase);
  }

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  explore.addEventListener('click', () => {
    dialog.close();
    onExplore();
  });

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
      dialog.close();
    }
  });
}
