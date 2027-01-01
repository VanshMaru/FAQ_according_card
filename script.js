var buttons = document.querySelectorAll('.q');

for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {
    var current = this.parentElement;
    var isOpen = current.classList.contains('open');

    var allItems = document.querySelectorAll('.item');
    for (var j = 0; j < allItems.length; j++) {
      allItems[j].classList.remove('open');
    }

    if (!isOpen) {
      current.classList.add('open');
    }
  };
}