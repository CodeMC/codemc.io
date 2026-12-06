// ci.codemc.io: adds the policy links to the Jenkins footer, before "REST API".
// Loaded by the Simple Theme plugin (Manage Jenkins -> Appearance -> Theme elements ->
// Extra JS URL: https://codemc.io/assets/js/jenkins-footer.js).
(function () {
  var LINKS = [
    { label: 'Privacy Policy', href: 'https://codemc.io/privacy/' },
    { label: 'Cookie Policy', href: 'https://codemc.io/cookies/' }
  ];

  function addFooterLinks() {
    var footer = document.querySelector('.page-footer__links');
    if (!footer || footer.querySelector('.codemc-policy-link')) {
      return;
    }
    for (var i = LINKS.length - 1; i >= 0; i--) {
      var a = document.createElement('a');
      a.className = 'jenkins-button jenkins-button--tertiary codemc-policy-link';
      a.href = LINKS[i].href;
      a.textContent = LINKS[i].label;
      footer.insertBefore(a, footer.firstChild);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addFooterLinks);
  } else {
    addFooterLinks();
  }
})();
