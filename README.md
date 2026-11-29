<p align="center"> <a href="https://osm-apps.org" rel="nofollow"> <img src="/public/assets/osm-apps-logo-big.png" height="200"></a></p>
<h1 align="center">
  <a href="https://osm-apps.org" rel="nofollow">OSM Apps Catalog</a>
</h1>
<p align="center"><strong>There isn't just one, there are thousands.</strong></p>
<p align="center">
  <a href="https://github.com/ToastHawaii/osm-apps-catalog/blob/main/CONTRIBUTING.md">Contribute</a> •
  <a href="https://github.com/ToastHawaii/osm-apps-catalog/blob/main/CODE_OF_CONDUCT.md">Code of Conduct</a> •
  <a href="https://github.com/ToastHawaii/osm-apps-catalog/blob/main/LICENSE">License</a>
  <a href="https://deepwiki.com/ToastHawaii/osm-apps-catalog" rel="nofollow"></a>
</p>

The OSM App Catalog showcases apps and services that use OpenStreetMap data. It aims to give people who want to explore OpenStreetMap a nice overview and show them ways to get involved.

The catalog reflects the values of OpenStreetMap: free and open, community-driven, and welcoming to participation. It [gives more visibility to apps that embrace these values](https://osm-apps.org/docs/score).

The metadata for the apps is collected from [OpenStreetMap Wiki](https://wiki.openstreetmap.org/wiki/Wiki), [Wikidata](https://www.wikidata.org/wiki/Wikidata:Introduction), [GitHub](https://en.wikipedia.org/wiki/GitHub) and [Taginfo project list](https://wiki.openstreetmap.org/wiki/Taginfo/Projects).

[➜ Explore the apps in the catalog](https://osm-apps.org)

## ✉️ Message to OSM devs

This catalog is for you—a tribute to your work and efforts. I'm a software developer myself and part of the open-source community. I want to help make you and your work more visible and accessible to a wider audience, so you can gain more recognition and support.

[➜ Learn how app visibility is calculated](https://osm-apps.org/docs/score)

### Link to a catalog app

External systems can link directly to an app with `https://osm-apps.org/?app=<id>`. The `?app=<id>` query parameter is the long-term supported public permalink format for app links. For example, Organic Maps currently has ID `1401011354`, so its permalink is <https://osm-apps.org/?app=1401011354>.

The numeric ID is derived from the app metadata when the catalog is collected; it is not a separately assigned permanent identifier. The collector creates a deterministic integer hash from:

- the lowercased website URL's `hostname + pathname + search`, when the app has a website; or
- the uppercased app name, when it has no website.

For example, `https://organicmaps.app/` is hashed as `organicmaps.app/`, which produces `1401011354`. Only the hostname, pathname, and query string participate in the website-based hash; the scheme, port, and fragment do not.

An app ID can therefore change when the metadata used for that input changes—for example, when the selected website host, path, or query changes, when a website is added or removed, or when the name of an app without a website changes. Changes to other metadata such as the description, score, platforms, or source list do not by themselves change the ID. Changes that only affect capitalization or a website's scheme, port, or fragment also do not change it. Because the catalog is rebuilt from upstream metadata, integrations should use the supported `?app=<id>` link format while allowing for an app's numeric ID to change when those identity fields change. If an app is no longer present in the collected catalog, its old ID will no longer resolve to an app page.

## 📈 Statistics · [<img src="https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fosm-apps.goatcounter.com%2Fcounter%2F.json%3Fstart%3Dmonth&query=%24.count&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPD94bWwgdmVyc2lvbj0iMS4wIiBzdGFuZGFsb25lPSJubyI%2FPgo8IURPQ1RZUEUgc3ZnIFBVQkxJQyAiLS8vVzNDLy9EVEQgU1ZHIDIwMDEwOTA0Ly9FTiIKICJodHRwOi8vd3d3LnczLm9yZy9UUi8yMDAxL1JFQy1TVkctMjAwMTA5MDQvRFREL3N2ZzEwLmR0ZCI%2BCjxzdmcgdmVyc2lvbj0iMS4wIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiB3aWR0aD0iNTcyLjAwMDAwMHB0IiBoZWlnaHQ9IjU3Mi4wMDAwMDBwdCIgdmlld0JveD0iMCAwIDU3Mi4wMDAwMDAgNTcyLjAwMDAwMCIKIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIG1lZXQiPgo8bWV0YWRhdGE%2BCkNyZWF0ZWQgYnkgcG90cmFjZSAxLjExLCB3cml0dGVuIGJ5IFBldGVyIFNlbGluZ2VyIDIwMDEtMjAxMwo8L21ldGFkYXRhPgo8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjAwMDAwMCw1NzIuMDAwMDAwKSBzY2FsZSgwLjEwMDAwMCwtMC4xMDAwMDApIgpmaWxsPSIjZmZmIiBzdHJva2U9Im5vbmUiPgo8cGF0aCBkPSJNMTE3MCA1NzEzIGMtNDEgLTUgLTIxMSAtMzAgLTI1NSAtMzggLTI1NyAtNTAgLTYzOSAtMjAyIC03MjggLTI5MQotNTQgLTU0IC04MCAtMTE3IC04MyAtMTk5IC01IC0xMzMgNTMgLTIyMSAxOTkgLTMwNyA4MCAtNDYgODU2IC00MjggODcxIC00MjgKMiAwIDY0IC0yOSAxMzkgLTY0IDc0IC0zNiAxNTIgLTcyIDE3MiAtODAgMjQgLTEwIDM0IC0yMCAyOSAtMjggLTYgLTkgLTQ2MgotNTMxIC02MDUgLTY5MyAtMTUgLTE2IC02NCAtNzMgLTEwOSAtMTI1IC00NSAtNTIgLTk3IC0xMTEgLTExNCAtMTMwIC0xNyAtMTkKLTEyMSAtMTM4IC0yMzEgLTI2NCAtMTEwIC0xMjYgLTIxNSAtMjQ2IC0yMzMgLTI2NSAtODkgLTk4IC0xMTMgLTIzMyAtNTkKLTM0NCAzMCAtNjAgNzQgLTEwNCAxNDAgLTEzOSAzNCAtMTkgNTggLTIzIDEyNyAtMjMgNzYgMCA5MCAzIDEzNSAyOSA1OSAzNQo3MSA0NyAyODQgMjkyIDkxIDEwNCAxNzIgMTk2IDE4MCAyMDUgOSA5IDI3IDI5IDQxIDQ1IDcyIDg0IDIxNyAyNTAgMjMwIDI2NAoxOCAyMCAzOCA0MiAyMTAgMjQwIDc0IDg1IDEzOSAxNjAgMTQ1IDE2NiAxMSAxMSAxNCAxNSAzMTEgMzU0IDE5MSAyMTggMjEyCjI0MiAyNTkgMjk1IDgwIDkwIDEwMSAyMjYgNTEgMzI5IC00NiA5NCAtNzggMTE2IC0zODEgMjU2IC0zMyAxNSAtMTA0IDQ5Ci0xNTggNzQgLTU1IDI1IC0xMDAgNDYgLTEwMiA0NiAtMSAwIC01MCAyMiAtMTA3IDQ5IC0yNjMgMTI0IC0zNTggMTcwIC0zNTgKMTc0IDAgMTEgMzEzIDE0IDQwMCAzIDQxNSAtNTIgODA5IC0yMDkgMTI0MCAtNDkyIDEwOCAtNzEgMzI1IC0yMjYgMzQwIC0yNDQKMyAtMyAyNSAtMjEgNTAgLTQwIDUwIC0zOCAyMTQgLTE3OCAzMDAgLTI1NSA2OSAtNjMgNDE3IC00MTAgNDkwIC00OTAgMzEgLTMzCjg5IC05OCAxMzAgLTE0NSA0MSAtNDYgODAgLTkwIDg1IC05NiA2IC02IDI2IC0zMCA0NSAtNTQgMTkgLTI0IDcxIC04NyAxMTUKLTEzOSA0NCAtNTMgMTAyIC0xMjYgMTMwIC0xNjEgMjcgLTM2IDUyIC02NyA1NSAtNzAgMjEgLTIwIDM2MiAtNDkxIDQwMyAtNTU3CjkgLTE1IDI2IC00MSAzNiAtNTggbDE5IC0zMCAtOTcgLTI1NSBjLTUzIC0xNDAgLTEwMCAtMjYwIC0xMDQgLTI2NiAtNCAtNgotMjEgLTEwIC0zOSAtOSAtMTggMiAtNzYgNiAtMTI4IDEwIC01MiAzIC0xMDYgOCAtMTIwIDEwIC0xNCAyIC01MiA2IC04NSAxMAotNzEgNyAtMTMwIDE1IC0xNjYgMjEgLTE1IDIgLTQ3IDYgLTcwIDkgLTQwIDUgLTExNyAxOCAtMTc5IDMwIC0xNCAzIC00MSA4Ci02MCAxMSAtOTIgMTYgLTMzOSA4MCAtNDU4IDEyMCAtMjM1IDc3IC00MDIgMTU4IC01NDAgMjYyIC0xMjAgOTAgLTE2OSAxNTQKLTI0NSAzMjIgLTQwIDg5IC04MiAxMzQgLTE1NyAxNjcgLTE5NyA4OSAtNDE2IC01OSAtNDExIC0yNzcgNCAtMTc1IDE5MSAtNDc3CjM5NyAtNjQxIDQ0IC0zNSA2NCAtNTcgNjEgLTY4IC0zIC05IC0zNSAtODggLTcyIC0xNzYgLTE2NCAtMzk1IC0yOTMgLTc5OAotMzMwIC0xMDI1IC0zIC0xOSAtOCAtNDYgLTEwIC02MCAtMyAtMTQgLTcgLTY5IC0xMCAtMTIzIC02IC0xMjcgMTUgLTE4OCA4OQotMjYyIDEyOSAtMTI5IDM0MyAtMTEwIDQ0NSAzOSAzNCA1MCA0OCA5MyA1NiAxNzEgMTQgMTQyIDE4IDE2NyA0NiAyODAgMzcKMTQ3IDE3MSA1NDEgMjI4IDY3MCA1IDExIDI2IDYyIDQ3IDExMyAyMCA1MSA0MSA5NSA0NSA5NyA0IDMgNDMgLTggODYgLTI0CjE0MyAtNTMgMzk1IC0xMjMgNTYzIC0xNTcgMzYzIC03MyA3NjUgLTExOSAxMTMxIC0xMjkgMTI0IC0zIDE0MCAtMSAxOTQgMjAKNjAgMjUgMTEzIDY4IDE0NSAxMjAgMTAgMTcgOTYgMjMzIDE5MCA0ODAgMjI0IDU4NyAyMjMgNTc2IDg5IDc4NiAtMTE5IDE4NgotNDE2IDYwNSAtNTIxIDczNCAtOSAxMSAtNDggNjEgLTg4IDExMCAtNzAgODggLTEyNSAxNTcgLTE0NSAxNzkgLTUgNiAtNDQgNTIKLTg1IDEwMSAtNDEgNTAgLTc3IDkyIC04MCA5NSAtMyAzIC0zNCAzOSAtNzAgODAgLTExMCAxMjggLTE2OCAxODggLTM4NSA0MDUKLTIxNiAyMTUgLTMwOCAzMDEgLTQ2OSA0MzYgLTE2IDEzIC0zNCAyOSAtNDAgMzUgLTUxIDQ4IC00MDAgMzExIC00NjQgMzQ5Ci0xMCA2IC01NyAzNiAtMTA1IDY4IC0yNjAgMTcwIC02NDUgMzU2IC04ODQgNDI4IC0zNSAxMSAtOTMgMjggLTEzMCAzOSAtNzAKMjEgLTIxOSA1NSAtMjg1IDY0IC0yMSA0IC01MyA4IC03MCAxMSAtMTggMyAtNTEgNyAtNzMgMTEgLTQ3IDYgLTQyMyAxMiAtNDc1Cjd6Ii8%2BCjwvZz4KPC9zdmc%2BCg%3D%3D&label=visitors%20this%20month&color=%239a15a4" alt="goatcounter visitors this month" valign="middle" />](https://osm-apps.goatcounter.com/?group=day)

[➜ Take a look at the usage statistics of the OSM Apps Catalog](https://osm-apps.goatcounter.com/?group=day)

## 🙏 Special thanks to

- [Dmytro Ovdiienko](https://sourceforge.net/u/ujos/profile/) for his [Osm Software Catalog](https://wiki.openstreetmap.org/wiki/Osm_Software_Catalog). This was the inspiration for this OSM Apps Catalog, and I learned from it how to request pages from the Wiki that use a specific template.
- [Tobias Knerr](https://wiki.openstreetmap.org/wiki/User:Tordanik) for his [TTTBot](https://wiki.openstreetmap.org/wiki/User:TTTBot). This catalog is based on many of his works.
- [weblate](https://weblate.org/) and [all translators of this catalog](https://hosted.weblate.org/user/?q=%20contributes:osm-apps-catalog) for supporting open source projects for free.
- all who made this catalog possible.

## 🤝 Sponsors

In December 2025, the **OpenStreetMap foundation** funded the development of [Redesign of the OSM Apps Catalog to reach a wider audience](https://github.com/osmfoundation/ewg_bidding/issues/31) within the frame of the [microgrants program](https://blog.openstreetmap.org/2025/12/14/announcing-the-2025-microgrant-program-grantees/).

## 🪧 Disclaimer

OpenStreetMap and OSM is a trademark of the OpenStreetMap Foundation, and is used with their permission. This project is not endorsed by or affiliated with the [OpenStreetMap Foundation](https://osmfoundation.org/), except for the one-time funding described above.

## 💬 Contact

This website was created and is maintained by [Markus Peloso](https://zottelig.ch). It is a hobby project.

If you have questions about the OSM App Catalog or would like to request a feature, feel free to [open an issue on GitHub](https://github.com/ToastHawaii/osm-apps-catalog/issues) or [send me feedback](https://osm-apps.org/docs/feedback).

I'd be interested to hear from you about how you use this catalog—so please get in touch!

You can find other ways to contact me on [my OpenStreetMap Wiki user page](https://wiki.openstreetmap.org/wiki/User:ToastHawaii#More_about_me)

---

- Become part of the [OSM community](https://resultmaps.neis-one.org/oooc?layers=B&zoom=5&lat=47.6215&lon=7.5816&contributors=TTTTTT) ([Learn your etiquette](https://wiki.openstreetmap.org/wiki/Etiquette/Etiquette_Guidelines)): [Join a local group](https://usergroups.openstreetmap.de/), [meet at an event](https://osmcal.org/) & [chat](https://community.osm.be/)
- [Contribute to OpenStreetMap](https://wiki.openstreetmap.org/wiki/How_to_contribute)
