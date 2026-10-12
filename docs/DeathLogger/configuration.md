---
slug: /dl/config
sidebar_position: 3
---

# Configuration

The plugin includes a configuration file and the language system, which you can read about on [this](https://docs.synkdev.cc/core/language-configuration) page.

## Main configuration <a href="#main-configuration" id="main-configuration"></a>

```yml
#Set this to custom to make your own translations.
lang: en
use-skinsrestorer: true #If you have SkinsRestorer installed, the plugin will use player skins from SkinsRestorer in GUIs.
announce-deaths:
  enabled: true #Information will be displayed for players who have permission to see them through the GUI.
  self-only: false #If enabled, players will only see their own deaths in the GUI.
  time-since-last-death: true #If enabled, the plugin will display the time since the player last died in the death message.
  overwrite-vanilla-death-messages: false #If enabled, the plugin will overwrite the vanilla death messages with its own.
webhook:
  enabled: false #If enabled, the plugin will send death information to a Discord webhook.
  url: "" #The URL of the webhook to send death information to.
  #Note: The Webhook will display a player head. To use the one from SkinsRestorer, you need PlaceholderAPI.
  values:
    death-location: false
    respawn-location: false
    time-since-last-death: true
    xp: false
    hunger: false
```

#### Lang <a href="#lang" id="lang"></a>

Read about this in the [language page](https://docs.synkdev.cc/core/language-configuration).

#### Use-skinsrestorer

If SkinsRestorer is present on your server, will use it as a skin provider in GUIs.
> :warning: This can cause lag due to the way SkinsRestorer queries skins

#### Announce-deaths

If enabled, will display the data stored about the deaths that the player has permission to see (see [Commands and Permissions](https://docs.synkdev.cc/dl/commands)), either for all players or only the related one.

#### Wehook

Used to broadcast deaths into a Discord channel with a Webhook URL of your choosing. Only the enabled values will be shown.