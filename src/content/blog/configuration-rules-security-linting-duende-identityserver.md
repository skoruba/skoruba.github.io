---
title: "Configuration Rules: Security Linting for Duende IdentityServer"
description: "Configuration Rules in the Skoruba Admin UI check your clients, scopes and resources against security best practices and your naming conventions, and tell you how to fix what they find. Since version 3.3.0 you can add rules of your own."
date: 2026-12-17
# YouTube video ID – the part after "watch?v=". Remove the # once the video is uploaded.
# youtube: "9x83qxoFJ00"
# Image on the article card and in link previews.
cover: ./images/configuration-rules-cover.jpg
tags: [Duende IdentityServer, Admin UI, Security]
thumbnail:
  subtitle: "Security Linting for Duende IdentityServer"
  badge: "Skoruba Admin UI"
  card: config
---

An IdentityServer configuration grows over time. More clients, more scopes, more secrets, and
sooner or later something slips through: a client that still uses an old grant type, a secret that
expires next week, a scope that was deleted while two clients still ask for it.

Configuration Rules are a linter for your IdentityServer configuration. They live in the
[Skoruba Admin UI for Duende IdentityServer](https://github.com/skoruba/Duende.IdentityServer.Admin)
and tell you what's wrong and how to fix it. This article covers version 3.3.2. Since 3.3.0 you can
also write rules of your own.

## How it works

There are 23 built-in rules. Each one checks your clients, API resources, API scopes or identity
resources and reports an **Error**, a **Warning** or a **Recommendation**. Most rules have
parameters you can change, such as an allowed prefix or a maximum lifetime.

Five rules are on after installation:

- **Obsolete Implicit Grant** – a client that still uses the implicit grant
- **Obsolete Password Grant** – a client that still uses the password grant
- **Missing PKCE** – authorization code flow without PKCE
- **Client Must Have Scopes** – a client with no scopes
- **API Resource Must Have Scopes** – an API resource with no scopes

Everything else is off until you turn it on.

The dashboard shows how many issues you have right now, split into errors, warnings and
recommendations:

![Dashboard of the Admin UI with two configuration issues: one error and one warning](./images/dashboard-configuration-rules.png)

Under **Monitoring** you'll find two pages for the rules:

- **Configuration Issues** – what's wrong, with a link to the resource and a note on how to fix it.
- **Configuration Rules** – what's checked. Turn a rule on or off with one click, or edit its
  severity, parameters and messages.

Try it:

1. Add the `implicit` grant type to a client and save.
2. The dashboard shows one error, and _Configuration Issues_ lists the client with _"Client uses
   obsolete implicit grant flow"_.
3. Remove the grant type and save. The issue is gone.

Issues refresh on every save.

The _Fix_ icon next to each issue tells you where to go, here for a client without PKCE:

![Configuration Issues with an obsolete implicit grant error, a missing PKCE warning and the fix for PKCE](./images/configuration-rules-fix.png)

You don't have to come back to this page. The client itself shows its issues at the top, right
where you fix them:

![Client detail with the missing PKCE warning above the PKCE settings](./images/configuration-rules-client-fix.png)

I split the rules into four groups, plus a fifth for the ones you write yourself.

## 1. Protocol security

Some things that were normal a few years ago aren't recommended anymore. There's a rule for each:

| Rule                                | What it reports                         | Default     |
| ----------------------------------- | --------------------------------------- | ----------- |
| Obsolete Implicit Grant             | A client with the `implicit` grant type | On, Error   |
| Obsolete Password Grant             | A client with the `password` grant type | On, Error   |
| Missing PKCE                        | Authorization code flow without PKCE    | On, Warning |
| Client Redirect URIs Must Use HTTPS | A redirect URI that isn't HTTPS         | Off, Error  |

The HTTPS rule allows `http://localhost` unless you turn off _Allow Localhost_.

Planning to use the FAPI 2.0 security profile? Two more rules check the signing algorithms of
clients and API resources against an allow-list (`PS256` and `ES256` by default). Turn them on and
fix what they report **before** you enable the profile in the STS. From then on, a client that
signs with `RS256` gets rejected.

## 2. Lifetimes and expiry

Your configuration is fine today. These rules make sure it's still fine next month. All three
are off by default and report a Warning.

| Rule                                   | What it reports                           | Default                   |
| -------------------------------------- | ----------------------------------------- | ------------------------- |
| Client Access Token Lifetime Too Long  | An access token valid for too long        | 3600 seconds (1 hour)     |
| Client Refresh Token Lifetime Too Long | A refresh token valid for too long        | 2592000 seconds (30 days) |
| Secret Is Expired In Days              | A client secret that expired or soon will | 30 days ahead             |

The secret rule is my favorite. A secret that expires in ten days is invisible until the
application stops working. With this rule on, you get a warning while there's still time to
rotate it. A secret that has already expired is reported as an Error. If 30 days isn't right for
your team, open the rule and change _Warning Days_. The same form changes the severity, the message
and the fix description of every rule:

![Edit Rule form of Secret Is Expired In Days with the severity, message template, fix description and Warning Days](./images/configuration-rule-settings.png)

## 3. Broken or dead configuration

These rules find configuration that leads nowhere:

- **Client Must Have Scopes** and **API Resource Must Have Scopes** – a client or API resource
  with no scopes. Both are on by default as an Error.
- **Client Scope Must Exist** – a client allows a scope that no longer exists.
- **Scope Is Unused** – an API scope that no client or API resource uses.
- **Identity Resource Must Be Enabled** – a required identity resource is disabled (`openid` and
  `profile` by default).

_Client Scope Must Exist_ catches a common trap. Clients store their allowed scopes as plain
names, so when you delete an API scope, the clients keep the name and fail when they ask for it.

Version 3.3.0 adds **Used By** to API scopes and identity resources:

- The list of scopes shows how many clients use each one.
- A click opens the clients that allow the scope and, for an API scope, the API resources that
  include it.
- The detail has the same view in a tab.

Check it before you delete anything. If you delete the scope anyway, the rule reports every client
that still asks for it.

![Used By dialog of an API scope with the clients and API resources that use it](./images/scopes-used-detail.png)

## 4. Naming conventions

This group isn't about security, it's about order. Every team has its conventions: client IDs
start with the team name, nothing is called "test" or "temp". Nine rules cover this:

- a required **prefix** for client IDs, client names, API scopes, API resources and identity resources
- **forbidden strings** in client IDs, client names and API scopes
- **API Scope Must Have Display Name**, so every scope has a name people can read

They're all off by default, because the convention is yours, not mine. Default parameters like the
`client_` prefix or the forbidden `test`, `temp` and `debug` are just a starting point.

To set one up:

1. Search the rule list for "start with".
2. Open _API Scope Name Must Start With_ and set the prefix to `skoruba_`.
3. Turn the rule on.

You'll see every API scope that breaks the convention. The search and filters are new in 3.3.0, and
the search also matches rule keys and parameter values.

![Configuration Rules filtered to enabled rules, including naming conventions with the skoruba_ prefix](./images/configuration-rules.png)

> **Tip:** Keep naming rules as a **Warning** or a **Recommendation**, so real security problems
> don't get lost among cosmetic ones.

## 5. Your own rules

If your company has a rule nobody else has, you can now add it
([#340](https://github.com/skoruba/Duende.IdentityServer.Admin/issues/340)). Say your policy is
"no shared secrets, clients authenticate with private_key_jwt". None of the built-in rules checks
that, so you write one class that derives from `ConfigurationRuleBase<TConfiguration>`:

```csharp
public class ClientMustNotUseSharedSecretRule : ConfigurationRuleBase<NoConfiguration>
{
    public override string Key => "Skoruba.ClientMustNotUseSharedSecret";
    public override ConfigurationResourceType ResourceType => ConfigurationResourceType.Client;
    public override string DisplayName => "Client Must Not Use Shared Secret";
    public override string Description => "Detects clients that authenticate with a shared secret.";
    public override string DefaultMessageTemplate =>
        "Client '{clientName}' authenticates with a shared secret";
    public override string DefaultFixDescription =>
        "Replace the shared secret with a JSON Web Key (private_key_jwt).";

    protected override IEnumerable<ConfigurationIssueView> Validate(
        ValidationContext context, NoConfiguration _)
    {
        var withSharedSecret = context.Clients
            .Where(c => c.ClientSecrets.Any(s => s.Type is null or "SharedSecret"));

        foreach (var client in withSharedSecret)
            yield return Issue(client, new()
            {
                ["clientName"] = GetDisplayName(client.ClientName, client.ClientId)
            });
    }
}
```

The rule has no parameters, so it uses `NoConfiguration`. If you need some, add `Parameters` and a
configuration class; the
[README](https://github.com/skoruba/Duende.IdentityServer.Admin#-custom-configuration-rules) shows
how.

Register it in `Startup` of the Admin API:

```csharp
services.AddConfigurationRulesFromAssemblyContaining<Startup>();
```

This registers every rule in the project, so the next rule is just another class. For a single
rule, use `AddConfigurationRule<TRule>()`.

Restart the Admin API and your rule shows up next to the built-in ones, switched off, with its
default settings. From there it behaves like any other rule. Good to know:

- **No migration.** A rule is a row in the database, not a schema change. On startup the Admin
  API adds a disabled row for every new rule and never touches existing ones
  (`SeedConfiguration:ApplyConfigurationRulesSeed`, `true` by default). If you turn the seed off,
  add the rule under **Configuration Rules → Add New Rule**.
- **Keys need a namespace**, like `Skoruba.` above, so they never collide with rules added to the
  project later. The Admin API won't start with a key that has no namespace or is a duplicate.
- **Rules don't query the database.** Everything they need is in the preloaded
  `ValidationContext`, and they run every time the issues are loaded.

## Where to start

1. Keep the five default rules.
2. Turn on _Secret Is Expired In Days_.
3. Add your team's naming conventions.

> **Upgrading from 3.2?** Version 3.3 adds migrations for the configuration rules, and the Admin
> API applies them on startup with `DatabaseMigrationsConfiguration:ApplyDatabaseMigrations`. A
> project created from the template has to copy them first; the
> [changelog](https://github.com/skoruba/Duende.IdentityServer.Admin/blob/main/CHANGELOG.md) says
> how.

Links:

- [Skoruba Admin UI for Duende IdentityServer on GitHub](https://github.com/skoruba/Duende.IdentityServer.Admin)
- [Custom Configuration Rules in the README](https://github.com/skoruba/Duende.IdentityServer.Admin#-custom-configuration-rules)
- [Changelog](https://github.com/skoruba/Duende.IdentityServer.Admin/blob/main/CHANGELOG.md)

## Special thanks

A big thank you to [Michael Käsdorf](https://github.com/michaelkaesdorf), who helped me design this
feature and gave me plenty of practical feedback along the way. Much of it was about naming
conventions: the idea of a company reserving a prefix for its scopes came from him.
