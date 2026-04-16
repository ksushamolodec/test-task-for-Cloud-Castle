const MAX_ITEMS = 4;

const itemButtons = document.querySelectorAll('.button');
let currentItemsNumber = 0;

function onButtonClick(i) {
  return () => {
    const btn = itemButtons[i];
    if (btn.classList.contains('button--active')) {
      btn.classList.remove('button--active');
      currentItemsNumber--;
      if (currentItemsNumber < MAX_ITEMS) {
        itemButtons.forEach(item => {
          if (!item.classList.contains('button--active')) {
            item.removeAttribute('disabled');
          }
        });
      }
    } else {
      if (currentItemsNumber < MAX_ITEMS) {
        btn.classList.add('button--active');
        currentItemsNumber++;
        if (currentItemsNumber === MAX_ITEMS) {
          itemButtons.forEach(item => {
            if (!item.classList.contains('button--active')) {
              item.setAttribute('disabled', '');
            }
          });
        }
      }
    }
  };
}

for (let i = 0; i < itemButtons.length; i++) {
  itemButtons[i].addEventListener('click', onButtonClick(i));
}