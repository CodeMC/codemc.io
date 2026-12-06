---
title: "Maven Repository"
permalink: /services/repository/
toc: true
---

CodeMC hosts a public Maven repository at [repo.codemc.io](https://repo.codemc.io), powered by
[Reposilite](https://reposilite.com). Every project gets its own repository,
`https://repo.codemc.io/repository/{username}/`, which its Jenkins jobs deploy to, so that others can
use the project in their own builds.

## Using artifacts

Anyone can download artifacts, no account needed. The `maven-public` repository includes the
artifacts of every project:

<div class="tabs">
<div class="tab" data-tab="pom.xml" markdown="1">

```xml
<repositories>
    <repository>
        <id>codemc</id>
        <url>https://repo.codemc.io/repository/maven-public/</url>
    </repository>
</repositories>
```

</div>

<div class="tab" data-tab="build.gradle.kts" markdown="1">

```kotlin
repositories {
    maven("https://repo.codemc.io/repository/maven-public/")
}
```

</div>
</div>

Spigot/NMS artifacts are in a repository of their own: see
[Using the NMS repository](/faq/using-nms-repository/).

## Deploying

Read [Deploy to the repository](/services/repository/deploy/) to set up automatic deploys from your Jenkins jobs.

<div class="notice--primary" markdown="1">
**Moved from Nexus**{: .notice__title}

The repository moved from Nexus to Reposilite in December 2026. Every
`https://repo.codemc.io/repository/...` URL keeps working, for downloads and deploys, and the
Jenkins credential is still called `nexus-repository`.

</div>
