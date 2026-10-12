---
slug: /core/language-configuration
sidebar_position: 5
---

# Language configuration

The language system used by all our plugins is based on NexusCore.

It allows you to use several languages in plugins without having to make all the translations yourself, as they are made by the community.

You can contribute to these translations on our [Crowdin](https://crowdin.com/project/synkplugins).

## Configuring the language <a href="#configuring-the-language" id="configuring-the-language"></a>

In each of our plugins, you will find a "lang" field in the config.yml file.

## Community-made translations <a href="#community-made-translations" id="community-made-translations"></a>

You can set the language field to one of the codes below to use a community-made translation.

*Note: if that language hasn't been translated to yet, the text will appear in English.*


| Language            | Code  |
| ------------------- | ----- |
| French              | fr    |
| Arabic              | ar    |
| Chinese Simplified  | zh-CN |
| Chinese Traditional | zh-TW |
| Croation            | hr    |
| Dutch               | nl    |
| English             | en    |
| German              | de    |
| Hindi               | hi    |
| Hungarian           | hu    |
| Italian             | it    |
| Japanese            | ja    |
| Korean              | ko    |
| Portuguese          | pt-PT |
| Russian             | ru    |
| Spanish             | es-ES |
| Turkish             | tr    |
| Vietnamese          | vi    |

## Custom translations <a href="#custom-translations" id="custom-translations"></a>

You can also make translations yourself, simply set the lang field to "custom", then restart your server and a lang.json file will appear in the plugin's folder.
