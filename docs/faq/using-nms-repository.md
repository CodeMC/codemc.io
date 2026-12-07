# How to use the NMS Repository?

CodeMC offers a NMS Repository that allows you to download and use specific NMS content from a particular version, without having to do things like running BuildTools yourself.  
To use the Repository, add the below displayed content to your `pom.xml` or `build.gradle(.kts)` file.

## Spigot

/// tab | :simple-apachemaven: pom.xml

//// info |
Press the :material-plus-circle: icon for extra info.
////

```xml { .annotate title="pom.xml" }
<repositories>
  <repository>
    <id>codemc-nms-repository</id>
    <url>https://repo.codemc.io/nms/</url>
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
    Example: When using `1.21-R0.1-SNAPSHOT` for your plugin, would you use the same version for the NMS dependency.
///

/// tab | :simple-gradle: build.gradle

//// info |
Press the :material-plus-circle: icon for extra info.
////

```groovy { .annotate title="build.gradle" }
repositories {
    maven{ url = "https://repo.codemc.io/nms/" }
}

dependencies {
    compileOnly("org.spigotmc:spigot:{version}") // (1)
}
```

1.  Replace `{version}` with the same version you would use for the Spigot API.  
    Example: When using `1.21-R0.1-SNAPSHOT` for your plugin, would you use the same version for the NMS dependency.
///

/// tab | :simple-kotlin: build.gradle.kts

//// info |
Press the :material-plus-circle: icon for extra info.
////

```kotlin { .annotate title="build.gradle.kts" }
repositories {
    maven("https://repo.codemc.io/repository/nms/")
}

dependencies {
    compileOnly("org.spigotmc:spigot:{version}") // (1)
}
```

1.  Replace `{version}` with the same version you would use for the Spigot API.  
    Example: When using `1.21-R0.1-SNAPSHOT` for your plugin, would you use the same version for the NMS dependency.
///

## Paper

/// note
Since `26.1` does Paper use a new version format, replacing the old `<MC version>-R0.1-SNAPSHOT` format with `<MC version>.build.<build id>-<branch>`.

Example: `26.3.build.1447-stable`
///

/// tab | :simple-apachemaven: pom.xml

//// info |
Press the :material-plus-circle: icon for extra info.
////

```xml { .annotate title="pom.xml" }
<repositories>
  <repository>
    <id>codemc-nms-repository</id>
    <url>https://repo.codemc.io/nms/</url>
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

1.  Replace `{version}` with the same MC version, build and branch you use for your project.
    
    //// tip
    You can use `[<mc version>.build,)` to use the latest build for a MC version in paper.
    ////
///

/// tab | :simple-gradle: build.gradle

//// info |
Press the :material-plus-circle: icon for extra info.
////

```groovy { .annotate title="build.gradle" }
repositories {
    maven{ url = "https://repo.codemc.io/nms/" }
}

dependencies {
    compileOnly("org.spigotmc:spigot:{version}") // (1)
}
```

1.  Replace `{version}` with the same MC version, build and branch you use for your project.
    
    //// tip
    You can use `<mc version>.build.+` to use the latest build for a MC version in paper.
    ////
///

/// tab | :simple-kotlin: build.gradle.kts

//// info |
Press the :material-plus-circle: icon for extra info.
////

```kotlin { .annotate title="build.gradle.kts" }
repositories {
    maven("https://repo.codemc.io/repository/nms/")
}

dependencies {
    compileOnly("org.spigotmc:spigot:{version}") // (1)
}
```

1.  Replace `{version}` with the same MC version, build and branch you use for your project.
    
    //// tip
    You can use `<mc version>.build.+` to use the latest build for a MC version in paper.
    ////
///