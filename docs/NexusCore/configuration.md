---
slug: /core/config
sidebar_position: 4
---

# Configuration

The plugin includes a configuration file and the language system, which you can read about on [this](https://docs.synkdev.cc/core/language-configuration) page.

## Main configuration <a href="#main-configuration" id="main-configuration"></a>

```yml
# After changing this, type /sl reload. Determines what language will be used by the plugin. For it to work, it needs to be translated in the Crowdin. Otherwise, English will be used by default. If you wish to customize the messages, write custom
lang: en
#   If enabled, plugin updates will automatically get downloaded on your server. Otherwise, you'll only get notified of the new update.
autoupdate: true
```

#### Lang <a href="#lang" id="lang"></a>

Read about this in the [language page](https://docs.synkdev.cc/docs/core/language-configuration).

#### Autoupdate <a href="#autoupdate" id="autoupdate"></a>

If set to true, the plugin will automatically prompt our API for new updates on our plugins that are installed on your server, then download them (for free plugins only) and notify you if an update is available.
