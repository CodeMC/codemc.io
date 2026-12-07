---
template: frontpage.html
hide:
  - toc
  - navigation
---
/// html | section.mdx-container[data-md-component="content"]
# Welcome to CodeMC

Free CI and Maven repository hosting for the open-source community.

[Join our Discord](https://discord.gg/AGcFMu6){ .md-button .md-button--primary } [Getting Started](#getting-started){ .md-button .md-button--primary }
///

CodeMC is home to countless open-source projects of all kinds. We started as a free Jenkins and Maven repository service for Minecraft-related projects, and today we welcome projects beyond it, offering a Service for any open source Project that needs it.

/// html | div.grid.cards.cards-4
-   <h1>70+</h1>
    Projects
-   <h1>390+</h1>
    Jenkins jobs
-   <h1>2,600+</h1>
    Builds a month
-   <h1>50,000+</h1>
    Published versions
///

## Getting Started

To join, come to our Discord Server and apply with an open-source project that meets our project standards.  
Once acceoted, you get a Jenkins folder for your jobs and a Maven repository to deploy to.

/// html | div.grid.cards.cards--center
-   ![discord-logo](assets/img/icons/discord.png)
    
    <h2>Discord</h2>
    Our Discord server is where you apply to join our Jenkins and Maven repository.  
    It's also the place to get support with our services, should you have any questions.

    [Join our Discord](https://discord.gg/AGcFMu6){ .md-button }

-   ![Book-logo](assets/img/icons/book.png)
    
    <h2>Documentation</h2>
    Our documentation explains how to set up your jobs and deploy your artifacts.  
    Want a Discord Webhook from your Jenkins job, or builds for your Pull requests? Our docs have you covered!

    [Visit our Docs](services/index.md){ .md-button }
///

## Resources

We offer various resources for you to use.

/// html | div.grid.cards.cards--center
-   ![jenkins-logo](assets/img/icons/jenkins.png)
    
    <h2>Jenkins</h2>
    Our public Jenkins instance builds your project on every push, free of charge, once your application is accepted.

    [Visit CI instance](https://ci.codemc.io){ .md-button }

-   ![package](assets/img/icons/package.png)
    
    <h2>Maven Repository</h2>
    Every project gets its own Maven repository, wich your jenkins job can deploy to.  
    Anyone can then use your artifacts in their Maven or Gradle builds (See below).

    [Browse the Repository](https://repo.codemc.org){ .md-button }

-   ![github-logo](assets/img/icons/github.png)
    
    <h2>GitHub Organization</h2>
    Our GitHub Organization hosts the source of the projects under the CodeMC umbrella:  
    Our Discord bot and this website and Documentation.

    [Visit GitHub](https://github.com/CodeMC){ .md-button }
///

## Using our repository

To use a Project published to our Maven Repository in your project, add their repository to your Project Setup:

/// tab | :simple-apachemaven: Maven (`pom.xml`)
```xml
<!-- Replace {project} with the Project name. -->
<repositories>
  <repository>
    <id>codemc</id>
    <url>https://repo.codemc.io/repository/{project}/</url>
  </repository>
</repositories>
```
///

/// tab | :simple-gradle: Gradle (`build.gradle`)
```groovy
repositories {
    // Replace {project} with the Project name.
    maven("https://repo.codemc.io/repository/{project}/")
}
```
///

Some older projecs may only be available under `maven-public`, which is a legacy feature kept for compatability.  
You can learn more in our [Documentation](services/repository/index.md).

## Sponsors

CodeMC remains free thanks to our Hosting Sponsor and thanks to our Volunteers dedicating time to this project.

/// html | div.sponsor
[![lowhosting-logo](assets/img/lowhosting.png)](https://lowhosting.org/?r=6)
///

## Meet the Team

CodeMC is run by a team of people with experience in many different fields. Below you can find some of our most important staff members.

/// html | div.grid.cards.cards--center
-   ![sgdc3-avatar](assets/img/team/sgdc3.png)
    
    <h2>sgdc3 (aka Gabriele C.)</h2>
    Administrator

    [Visit GitHub](https://github.com/sgdc3){ .md-button }

-   ![andre601-avatar](assets/img/team/andre601.png)
    
    <h2>Andre601</h2>
    Administrator  
    Documentation-Manager  
    Bot-Developer
    
    [Visit Website](https://andre601.ch){ .md-button }

-   ![gmitch215](assets/img/team/gmitch215.png)
    
    <h2>gmitch215</h2>
    Moderator  
    API-Developer

    [Visit Website](https://gmitch215.xyz/){ .md-button }
///