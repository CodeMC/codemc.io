// Tabs of the documentation: <div class="tabs"> with <div class="tab" data-tab="Label"> children.
// Without JavaScript, every tab is shown under its label.
document.querySelectorAll('.tabs').forEach(function (group) {
  var tabs = Array.prototype.filter.call(group.children, function (el) {
    return el.classList.contains('tab');
  });
  var bar = document.createElement('div');
  bar.className = 'tabs__bar';
  bar.setAttribute('role', 'tablist');
  tabs.forEach(function (tab, i) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'tabs__button';
    button.setAttribute('role', 'tab');
    button.textContent = tab.dataset.tab;
    button.addEventListener('click', function () {
      tabs.forEach(function (other, j) {
        other.hidden = j !== i;
        bar.children[j].setAttribute('aria-selected', String(j === i));
      });
    });
    bar.appendChild(button);
  });
  group.insertBefore(bar, group.firstChild);
  group.classList.add('tabs--ready');
  bar.firstChild.click();
});
