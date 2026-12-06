---
title: "How to use the NMS Repository?"
---

CodeMC offers a NMS Repository that allows you to download and use specific NMS content from a particular version, without having to do things like running BuildTools yourself.  
To use the Repository, add the below displayed content to your `pom.xml` or `build.gradle(.kts)` file.

<div class="tabs">
<div class="tab" data-tab="pom.xml" markdown="1">

```xml
<repositories>
  <repository>
    <id>codemc-nms-repository</id>
    <url>https://repo.codemc.io/repository/nms/</url>
  </repository>
</repositories>

<dependencies>
  <dependency>
    <groupId>org.spigotmc</groupId>
    <artifactId>spigot</artifactId>
    <version>{version}</version> <!-- (1) -->
    <scope>provided</scope>
  </dependency>
</dependencies>
```

1.  Replace `{version}` with the same version you would use for the Spigot API.  
    As an example, if you use `1.21-R0.1-SNAPSHOT` for the Spigot API would you also need to use it for the NMS repository.

</div>

<div class="tab" data-tab="build.gradle" markdown="1">

```groovy
repositories {
    maven{ url = "https://repo.codemc.io/repository/nms/" }
}

dependencies {
    compileOnly("org.spigotmc:spigot:{version}") // (1)
}
```

1.  Replace `{version}` with the same version you would use for the Spigot API.  
    As an example, if you use `1.21-R0.1-SNAPSHOT` for the Spigot API would you also need to use it for the NMS repository.

</div>

<div class="tab" data-tab="build.gradle.kts" markdown="1">

```kotlin
repositories {
    maven("https://repo.codemc.io/repository/nms/")
}

dependencies {
    compileOnly("org.spigotmc:spigot:{version}") // (1)
}
```

1.  Replace `{version}` with the same version you would use for the Spigot API.  
    As an example, if you use `1.21-R0.1-SNAPSHOT` for the Spigot API would you also need to use it for the NMS repository.

</div>
</div>
