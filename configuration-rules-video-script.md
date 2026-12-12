# Configuration Rules – video script

Lines starting with **Show:** tell you what is on the screen. Everything else is what you say.

## Intro

> **Show:** Admin UI dashboard

Hi guys, my name is Jan, and today I want to show you one useful feature of the Admin UI for Duende IdentityServer. It's called Configuration Rules.

When you run an identity server for some time, the configuration grows. You have more clients, more scopes and more secrets. And sooner or later, something is wrong. A client still uses an old grant type. A secret expires next week. Somebody deleted a scope, but two clients still ask for it.

Configuration Rules check all of this for you, all the time. You can think of them as a linter for your IdentityServer configuration.

> **Show:** Dashboard – Monitoring card with the number of issues

You can see the result right here on the dashboard. This number shows how many issues my configuration has right now. Under Monitoring, there are two pages. Configuration Issues shows what is wrong. Configuration Rules shows what is checked.

> **Show:** Monitoring → Configuration Rules

There are twenty-three built-in rules. Five of them are switched on after the installation. Every rule has a severity: error, warning or recommendation. And you can switch every rule on or off with one click.

Twenty-three rules is a long list, so I put them into five groups: protocol security, lifetimes and expiry, broken configuration, naming conventions, and the rules you write yourself. Let's go through them one by one.

## 1. Protocol security

The first group is about security. Some things that were normal a few years ago are not recommended today: the implicit grant, the password grant, the authorization code flow without PKCE, and redirect URIs without HTTPS. There is one rule for each of them, and three of these rules are switched on by default. So you don't have to set up anything.

> **Show:** Client → Advanced → Grant Types – add `implicit`, save

Let me show you. I add the implicit grant to this client and save it.

> **Show:** Dashboard – one error

Now I go back to the dashboard, and here it is: one error.

> **Show:** Configuration Issues – the client row, the Fix icon

I open Configuration Issues, and I can see which client it is. And this Fix icon tells me exactly where to fix it.

> **Show:** Client detail – the issue at the top, remove `implicit`, save, Dashboard with zero issues

But I don't even need this page. When I open the client, the same issue is right at the top, above the settings. I remove the grant type, save, and the issue is gone.

## 2. Lifetimes and expiry

The second group is about time. Your configuration is fine today. But will it still be fine next month?

There are three rules here. Two of them check token lifetimes: an access token or a refresh token that is valid for too long. The third one is my favorite. It tells you that a client secret is going to expire.

> **Show:** Client → Secrets – a secret that expires in 10 days

This client has a secret that expires in ten days. Usually nobody notices until the application stops working.

> **Show:** Configuration Rules – enable _Secret Is Expired In Days_, then Dashboard with one warning

I switch the rule on, and now there is a warning on the dashboard, while I still have time to change the secret.

> **Show:** Edit Rule – _Secret Is Expired In Days_, the _Warning Days_ field

Many rules have parameters. This one has the number of days. The default is thirty, and I can change it to what my team needs. In the same form, I can also change the severity, the message and the fix description.

## 3. Broken or dead configuration

The third group asks a different question: does my configuration actually work?

These rules find things that lead nowhere. A client without any scope. An API resource without any scope. A client that asks for a scope that doesn't exist anymore. And also things that are left over, like a scope that nobody uses.

> **Show:** API Scopes – the Used By column, click it to open the dialog

Here is an example. In the list of API scopes, I can see how many clients use each scope. This one is used by two clients. When I click on it, I see the clients and the API resources that use it. This is new in version 3.3.

> **Show:** Delete the scope, Configuration Rules – enable _Client Scope Must Exist_, Configuration Issues with two rows

Now I delete this scope anyway. The clients still have it in their configuration, and they will fail when they ask for it. I switch on the rule Client Scope Must Exist, and it reports both clients.

## 4. Naming conventions

The fourth group is not about security. It's about order.

Every team has its own conventions. For example, all names start with the name of the team, and nothing is called "test" or "temp". Nine rules can check this for clients, API scopes, API resources and identity resources.

> **Show:** Configuration Rules – search "start with", edit _API Scope Name Must Start With_, prefix `skoruba_`, enable, Configuration Issues

The list of rules has a search and filters, so I can find the right rule quickly. I search for "start with", open API Scope Name Must Start With, set the prefix to "skoruba underscore", and switch the rule on. Now I can see every API scope that doesn't follow the convention.

These rules are off by default, because the convention is yours, not mine. And my advice: keep them as a warning or a recommendation, so the real security problems don't get lost.

## 5. Your own rules

> **Show:** Blog post – the code of `ClientMustNotUseSharedSecretRule`

And the last group is the one you write yourself. Maybe your company has a rule that nobody else has. For example: no shared secrets, every client must use private key JWT. None of the built-in rules checks this, but since version 3.3 you can add it.

A rule is one class, and you register it with one line in the Admin API. Then it shows up in the list next to the built-in ones, and it works the same way. You don't need any database migration. The full example is in my blog post and in the README.

## Outro

> **Show:** Dashboard

So, that's Configuration Rules. If you want to start, here is my advice. Keep the five default rules. Turn on the rule for expiring secrets. And then add the naming conventions of your team.

> **Show:** GitHub repository

All of this is in version 3.3.2. The links to the repository and to my blog post are in the description. If you like the project, give it a star on GitHub, and tell me in the comments which rule you are missing.

Thanks for watching, and see you next time.

## Before recording

Demo data:

- A client where the `implicit` grant type can be added and removed.
- A client with a secret that expires in about 10 days.
- An API scope allowed by two clients, which can be deleted.
- A few API scopes whose names do not start with `skoruba_`.
- The blog post open at the code of `ClientMustNotUseSharedSecretRule`.

Rules that are off by default and are switched on during the video: _Secret Is Expired In Days_, _Client Scope Must Exist_, _API Scope Name Must Start With_.

Start with zero issues on the dashboard, so every demo shows a clear change.
