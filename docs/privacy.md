---
title: Privacy Policy
description: How CodeMC processes personal data, under the EU General Data Protection Regulation (GDPR).
last_updated: 6 December 2026
---

*Last updated: {{ last_updated }}*

# Privacy Policy

This policy explains which personal data CodeMC processes when you use its services, why, for how
long, and which rights you have. It is written to meet the information requirements of Articles 13
and 14 of the EU General Data Protection Regulation (Regulation (EU) 2016/679, "GDPR").

It covers these services ("the services"):

| Service          | Address                                                            |
|------------------|--------------------------------------------------------------------|
| Website          | [codemc.io](https://codemc.io)                                     |
| Documentation    | [docs.codemc.io](https://docs.codemc.io)                           |
| Jenkins CI       | [ci.codemc.io](https://ci.codemc.io)                               |
| Maven repository | [repo.codemc.io](https://repo.codemc.io) (also `repo.codemc.org`)  |
| Discord bot      | the CodeMC bot on our [Discord server](https://discord.gg/AGcFMu6) |

How we use cookies and browser storage is described in the [Cookie Policy](cookies.md).

## 1. Who is responsible (data controller)

The controller of your personal data is **Gabriele C.**, who runs CodeMC as a non-commercial,
volunteer project.

- E-mail: [info@codemc.io](mailto:info@codemc.io)
- Discord: the staff on our [Discord server](https://discord.gg/AGcFMu6)

CodeMC is not required to appoint a Data Protection Officer and has not appointed one. Write to the
address above for any question or request about your personal data.

## 2. What we process, why, and on which legal basis

### 2.1 Visiting our websites and services

When you open any of the services, your browser sends technical data that our servers record in
access logs:

- IP address, date and time, requested URL, HTTP status, amount of data transferred, referrer and
  browser user agent;
- the user name, when you authenticate (for example a deploy to the Maven repository).

**Purpose:** delivering the services, keeping them secure (detecting abuse, attacks and errors) and
troubleshooting.
**Legal basis:** our legitimate interest in running secure and reliable services (Art. 6(1)(f) GDPR).

### 2.2 Applying to join CodeMC (Discord and the CodeMC bot)

To join, you apply through our Discord server. The CodeMC bot processes:

- your Discord user ID and name, and the Discord message of your application;
- the GitHub user or organization name and the repository you apply with, and the description you
  provide;
- once accepted, the link between your Discord user ID and your Jenkins user name.

Applications are posted in staff channels of our Discord server, where the staff decides on them.

**Purpose:** handling your application and managing your access to the services.
**Legal basis:** taking steps at your request before providing the services, and providing them
(Art. 6(1)(b) GDPR).

### 2.3 Jenkins CI (ci.codemc.io)

You sign in to Jenkins with your GitHub account (OAuth). With your authorization, GitHub gives us
your GitHub user name, display name, e-mail address and organization memberships (the permissions
requested are `read:org`, `user:email` and `public_repo`). Jenkins stores your user name, name and
e-mail address in your Jenkins user profile.

For your projects, Jenkins stores the job configuration, the build history, build logs and
artifacts, and the commit information (authors, e-mail addresses and messages) of the code it
builds. Builds run on build machines of Amazon Web Services in Frankfurt (EU).

**Build logs, artifacts and job pages of CodeMC projects are public.** Don't put secrets or
personal data in your build output; use Jenkins credentials, which are masked in the logs.

**Purpose:** providing continuous integration for your project.
**Legal basis:** providing the service you requested (Art. 6(1)(b) GDPR). For commit information of
third-party contributors, which we receive from the repository you asked us to build (Art. 14
GDPR): our legitimate interest, and yours, in building open-source code (Art. 6(1)(f) GDPR).

### 2.4 Maven repository (repo.codemc.io)

Your project gets a repository and an access token, which your Jenkins jobs use to deploy. We store
the token (name, permissions and secret) and the files you deploy. **Deployed artifacts are public**
and may contain personal data you put in them (for example developer names and e-mail addresses in
a `pom.xml`).

**Purpose:** distributing your project's artifacts.
**Legal basis:** providing the service you requested (Art. 6(1)(b) GDPR).

### 2.5 Contacting us

If you contact us by e-mail or Discord, we process your message and contact details to answer you.
**Legal basis:** our legitimate interest in answering requests (Art. 6(1)(f) GDPR), or steps taken at
your request (Art. 6(1)(b) GDPR).

### 2.6 What we don't do

We don't sell personal data, don't use it for advertising or profiling, don't use analytics or
tracking on our websites, and don't make decisions based solely on automated processing
(Art. 22 GDPR).

## 3. Do you have to provide your data?

You don't have to. Without it, though, we can't process an application or provide Jenkins or the
Maven repository to you: a GitHub account is needed to sign in to Jenkins, and a Discord account to
apply. Reading our websites and downloading public artifacts needs no account.

## 4. Who receives your data

We use these providers, which process data on our behalf or as independent controllers of their
own platforms:

| Provider            | What for                                                 | Location                         |
|---------------------|----------------------------------------------------------|----------------------------------|
| LowHosting Services | Server hosting Jenkins, the Maven repository and the bot | Germany (EU)                     |
| Amazon Web Services | Build machines and storage of build images               | Frankfurt, Germany (EU)          |
| Cloudflare, Inc.    | Hosting and delivery of codemc.io and docs.codemc.io     | Worldwide network, United States |
| GitHub, Inc.        | Sign-in to Jenkins (OAuth); source code of the services  | United States                    |
| Discord Inc.        | Our community server, where applications are made        | United States                    |

GitHub and Discord are platforms you use under their own terms and privacy policies; we receive
data from GitHub when you sign in, as described in section 2.3.

Data is otherwise disclosed only when required by law, or to protect the services and their users
from abuse. Public build output and artifacts are, by their nature, visible to everyone.

## 5. Transfers outside the European Union

Some providers above are based in the United States or may process data there. These transfers
rely on the European Commission's adequacy decision for the **EU-U.S. Data Privacy Framework**, for
providers certified under it, and otherwise on the **Standard Contractual Clauses** adopted by the
Commission (Art. 45 and 46 GDPR). You can ask us for more information about these safeguards.

## 6. How long we keep data

| Data                                                   | Kept for                                                                                                  |
|--------------------------------------------------------|-----------------------------------------------------------------------------------------------------------|
| Web server access logs                                 | 14 days                                                                                                   |
| Application logs of Jenkins and the Maven repository   | as long as needed for operation and troubleshooting, then deleted                                         |
| Applications to join                                   | for as long as you are a member; rejected applications for up to 12 months, to handle follow-up questions |
| Jenkins user profile, jobs, builds and your repository | for as long as you are a member; build history follows the retention set on each job                      |
| Membership records (Discord ID and Jenkins user name)  | for as long as you are a member                                                                           |
| Backups                                                | up to 7 months; backups are rotated automatically                                                         |

When you leave CodeMC, or ask us to, we delete your Jenkins user, jobs, repository and access token
within 30 days, except for data we must keep by law. Data in backups is deleted when those backups
expire.

## 7. Your rights

Under the GDPR you have the right to:

- **access** your personal data and receive a copy (Art. 15);
- have inaccurate data **corrected** (Art. 16);
- have your data **erased** (Art. 17);
- **restrict** processing (Art. 18);
- receive your data in a structured, machine-readable format (**portability**, Art. 20);
- **object** to processing based on our legitimate interests (Art. 21);
- withdraw any consent you gave, without affecting earlier processing (Art. 7(3)).

To exercise them, write to [info@codemc.io](mailto:info@codemc.io). We answer within one month
(Art. 12). We may ask you to prove that the account is yours, for example from the GitHub or
Discord account concerned.

You also have the right to **lodge a complaint with a supervisory authority**, in particular in the
EU member state where you live or work, or where an infringement took place. In Italy, this is the
*Garante per la protezione dei dati personali* ([garanteprivacy.it](https://www.garanteprivacy.it)).

## 8. Security

The services are served over HTTPS. Access to the servers is restricted to the administrators, with
SSH keys. Secrets are stored encrypted by Jenkins or kept on the server only, and backups are
stored on a separate server.

## 9. Changes to this policy

We may update this policy when the services or the law change. The date at the top shows the latest
version; significant changes are announced on our Discord server.
