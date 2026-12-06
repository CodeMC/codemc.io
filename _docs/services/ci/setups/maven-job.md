---
title: "Setup a Maven Build Job"
toc: true
---

This page will explain to you how to setup a build job for your Maven Project.

## Creating the Job

<div class="notice--primary" markdown="1">

You can skip these steps should you already have a project set up on the CI and instead directly go to [Configuration](#configuration).

</div>

1. Go to `https://ci.codemc.io/job/{user|organization}/newJob`
2. Enter a name for your new project and select **Maven project**. Press the **OK** button at the bottom.
3. Jenkins should now create a new Job for you and redirect you to its configuration page once done.

## Configuration

We recommend to set the following settings for your project:

### {% include jenkins-icon.html name="source-code-management" %} Source Code Management

1. In the {% include jenkins-icon.html name="source-code-management" %} **Source Code Management** Section, select **Git**
2. Press **Add Repository**.
3. Enter your repository's URL in the **Repository URL** field.
4. If you only want specific branches to trigger a Build can you add a **Branch Specifier** by pressing **Add Brnach**, if there isn't already one set.

### {% include jenkins-icon.html name="timer" %} Triggers

<div class="notice--info" markdown="1">
**This is optional**{: .notice__title}

You can setup automatic Builds for GitHub, GitLab, or any other supported Repository Host.  
Tutorials can be found in the [Integration Pages](/services/ci/integrations/) of this documenation.

</div>

1. In the {% include jenkins-icon.html name="timer" %} **Triggers** Section, check **Poll SCM**
2. Put `H/10 * * * *` in the large text field to set CodeMC to check your remote repository every 10 minutes.

### {% include jenkins-icon.html name="environment" %} Environment

<div class="notice--info" markdown="1">
**This is optional**{: .notice__title}

</div>

We recommend enabling **Add timestamps to the Console Output**.

### {% include jenkins-icon.html name="settings" %} Build

<div class="notice--warning" markdown="1">
**Important**{: .notice__title}

In order to build a project with JDK 8, you need to use a [workaround](/faq/build-jdk-8-project/).

</div>

1. In the {% include jenkins-icon.html name="settings" %} **Build** Section, set the path to your `pom.xml` in the **Root POM** field. This should usually just be `pom.xml`.
2. Set your default maven goals in the **Goals and options** field.
    - You can deploy your artifacts to the CodeMC Maven repository. A tutorial can be found [here](/services/repository/deploy/).

### {% include jenkins-icon.html name="post-build" %} Post-build Actions

1. In the {% include jenkins-icon.html name="post-build" %} **Post-build Actions** Section, press the **Add post-build action** button and select **Archive the artifacts** from the dropdown menu.
2. Assuming a default build-directory, set `target/*.jar` (`**/target/*.jar` for multi-module projects) as the value of the **Files to archive** field.
3. Press the **Advanced** button and set `target/original-*.jar` (`**/target/original-*.jar` for multi-module projects) as the value of the **Exclusion** field.
    - This will exclude the original (unshaded) jar from builds using the Maven Shade Plugin.

## Final Steps

1.  Press the **Save** Button to save your changes and be redirected to your Project's Job page.
2.  To start a new Build, press the {% include jenkins-icon.html name="play" %} **Build Now** button.
3.  CodeMC will now queue a new Build to be made.  
    To see the console of your job, press the rotating icon next to the build number in the **Builds** Section.
