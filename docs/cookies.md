---
title: Cookie Policy
description: Which cookies and browser storage the CodeMC services use.
last_updated: 6 December 2026
---

*Last updated: {{ last_updated }}*

# Cookie Policy

**CodeMC uses no advertising, analytics or tracking cookies, and no third-party trackers.** The only
cookies and browser storage our services use are strictly necessary for them to work, or remember
choices you make. Under the EU ePrivacy rules (Art. 5(3) of Directive 2002/58/EC, implemented in
Italy by Art. 122 of the Privacy Code) these need no consent, which is why our websites show no
consent banner for them.

For how we process personal data in general, see the [Privacy Policy](privacy.md).

## Website: codemc.io

No cookies and no browser storage. All files, including fonts and images, are served by codemc.io
itself, so your browser makes no requests to third parties.

## Documentation: docs.codemc.io

No cookies. The documentation's scripts may keep small display choices in your browser's local
storage; nothing is sent to us or to third parties. All files, including fonts and scripts, are
served by docs.codemc.io itself.

## Jenkins: ci.codemc.io

| Name               | Type                       | Purpose                                     | Duration                                |
|--------------------|----------------------------|---------------------------------------------|-----------------------------------------|
| `JSESSIONID.*`     | Cookie, strictly necessary | Keeps you signed in during your session     | Until you close the browser or sign out |
| `screenResolution` | Cookie, strictly necessary | Lets Jenkins adapt its pages to your screen | Session                                 |

Signing in redirects you to GitHub, which sets its own cookies under
[GitHub's privacy statement](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).

## Maven repository: repo.codemc.io

No cookies. The repository's dashboard keeps, in your browser's local storage:

| Key                                                                                | Purpose                                                                    | Duration             |
|------------------------------------------------------------------------------------|----------------------------------------------------------------------------|----------------------|
| `token-name`, `token-secret`                                                       | Keep you signed in to the dashboard, once you sign in with an access token | Until you sign out   |
| `theme-mode`, `card-tab`, `dropdown-open`, `reversedFileOrder`, `displayHashFiles` | Remember your display choices                                              | Until you clear them |

Signing out of the dashboard removes your token from the browser. Maven, Gradle and other build
tools set no cookies.

## Managing cookies and storage

You can delete cookies and local storage, or block them, in your browser settings. Blocking the
strictly necessary ones may stop you from signing in to Jenkins or the repository dashboard.

## Contact

Questions about this policy: [info@codemc.io](mailto:info@codemc.io).
