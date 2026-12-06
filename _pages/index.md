---
title: Welcome to CodeMC
permalink: /
layout: splash
description: >
  CodeMC provides free, public Jenkins CI services for open-source projects.<br>
  We focus on Minecraft-related projects, but welcome open-source projects of any kind.<br><br>

  We also host a public Maven repository, so others can use your project in their builds with ease.

excerpt: Free CI and Maven repository hosting for the open-source community.
header:
  overlay_image: /assets/banner.png
  overlay_filter: 0.55
  actions:
    - label: Join our Discord
      url: https://discord.gg/AGcFMu6
    - label: Read the Docs
      url: https://docs.codemc.io

getting_started:
  - image_path: ./assets/logos/discord.png
    excerpt: |-
      ### Discord

      Our Discord server is where you apply to join our Jenkins and Maven repository.
      It's also the place to get support with our services, should you have any questions.
    btn_label: Join our Discord
    btn_class: btn--light-outline
    url: https://discord.gg/AGcFMu6
  - image_path: ./assets/logos/book.png
    excerpt: |-
      ### Documentation

      Our documentation explains how to set up your jobs and deploy your artifacts.
      Want a Discord webhook from your Jenkins job, or builds for your pull requests? Our docs have you covered!
    btn_label: Visit our Docs
    btn_class: btn--light-outline
    url: https://docs.codemc.io

resources:
  - image_path: ./assets/logos/jenkins.png
    excerpt: |-
      ### Jenkins

      Our public Jenkins instance builds your project on every push, free of charge, once your application is accepted.
    btn_label: Visit CI instance
    btn_class: btn--light-outline
    url: https://ci.codemc.io
  - image_path: ./assets/logos/package.png
    excerpt: |-
      ### Maven Repository

      Every project gets its own Maven repository, which your Jenkins jobs deploy to.
      Anyone can then use your artifacts in their Maven or Gradle builds.
    btn_label: Browse the repository
    btn_class: btn--light-outline
    url: https://repo.codemc.io
  - image_path: ./assets/logos/github.png
    excerpt: |-
      ### GitHub

      Our GitHub organization hosts the source of the projects under the CodeMC umbrella: our Discord bot, our documentation and this website.
    btn_label: Visit GitHub
    btn_class: btn--light-outline
    url: https://github.com/CodeMC

team:
  - image_path: /assets/team/sgdc3.png
    excerpt: |-
      ### sgdc3 (aka Gabriele C.)

      Administrator
    btn_label: Visit GitHub
    btn_class: btn--light-outline
    url: https://github.com/sgdc3
  - image_path: /assets/team/andre601.png
    excerpt: |-
      ### Andre601

      Administrator  
      Documentation-Manager  
      Bot-Developer
    btn_label: Visit Website
    btn_class: btn--light-outline
    url: https://andre601.ch
  - image_path: /assets/team/gmitch215.png
    excerpt: |-
      ### gmitch215

      Moderator  
      API-Developer
    btn_label: Visit Website
    btn_class: btn--light-outline
    url: https://gmitch215.xyz
---
# CodeMC
CodeMC is home to countless open-source projects of all kinds. We started as a free Jenkins and
Maven repository service for Minecraft-related projects, and today we welcome projects beyond it.

<div class="stats">
  <div class="stats__item"><span class="stats__value">70+</span><span class="stats__label">projects</span></div>
  <div class="stats__item"><span class="stats__value">390+</span><span class="stats__label">Jenkins jobs</span></div>
  <div class="stats__item"><span class="stats__value">2,600+</span><span class="stats__label">builds a month</span></div>
  <div class="stats__item"><span class="stats__value">50,000+</span><span class="stats__label">published versions</span></div>
</div>

## Getting Started
To join, come to our Discord server and apply with an open-source project that meets our project
standards. Once accepted, you get a Jenkins folder for your jobs and a Maven repository to deploy to.

{% include feature_row id="getting_started" %}

## Resources
We offer various resources for you to use.

{% include feature_row id="resources" %}

## Using our repository
Add our repository to your build to use the artifacts of CodeMC projects.

**Maven** (`pom.xml`)

```xml
<repositories>
  <repository>
    <id>codemc</id>
    <url>https://repo.codemc.io/repository/maven-public/</url>
  </repository>
</repositories>
```

**Gradle** (`build.gradle.kts`)

```kotlin
repositories {
    maven("https://repo.codemc.io/repository/maven-public/")
}
```

`maven-public` includes the artifacts of every project. Each project also has its own repository,
`https://repo.codemc.io/repository/<project>/`, with only its artifacts.
To deploy your own project, see [the documentation](https://docs.codemc.io).

## Sponsors
CodeMC is free thanks to its volunteers and to the sponsor that hosts our servers.

<div class="sponsors">
  <a href="https://lowhosting.org/?r=6" rel="noopener sponsored"><img src="/assets/sponsors/lowhosting.png" alt="LowHosting" width="240"></a>
</div>

## FAQ

<details markdown="1">
<summary>Who can join CodeMC?</summary>

Maintainers of actively maintained open-source projects that meet our
[usage guidelines](https://docs.codemc.io/usage-guidelines/). We focus on Minecraft-related projects,
but [other projects are welcome too](https://docs.codemc.io/faq/non-mc-projects/).
Apply on our [Discord server](https://discord.gg/AGcFMu6).
</details>

<details markdown="1">
<summary>How much does it cost?</summary>

Nothing. CodeMC is run by volunteers, and our servers are sponsored.
</details>

<details markdown="1">
<summary>Can private or closed-source projects use CodeMC?</summary>

No. CodeMC is for open-source projects only, and build logs and artifacts are public.
</details>

<details markdown="1">
<summary>Do I need an account to download artifacts?</summary>

No. Anyone can download from the Maven repository, as shown in [Using our repository](#using-our-repository).
</details>

<details markdown="1">
<summary>How do I deploy my project to the repository?</summary>

Your Jenkins folder comes with the credentials already set up: follow the
[deploy guide](https://docs.codemc.io/services/repository/deploy/) to configure Maven or Gradle.
</details>

<details markdown="1">
<summary>Where do I find Spigot/NMS artifacts?</summary>

In `https://repo.codemc.io/repository/nms/`. See
[using the NMS repository](https://docs.codemc.io/faq/using-nms-repository/).
</details>

<details markdown="1">
<summary>Do the old Nexus URLs still work?</summary>

Yes. Our repository moved from Nexus to Reposilite in December 2026, and every
`https://repo.codemc.io/repository/...` URL keeps working, for downloads and deploys.
</details>

## Meet the Team
CodeMC is run by a team of people with experience in many different fields.
Below you can find some of our most important staff members.

{% include feature_row id="team" %}
