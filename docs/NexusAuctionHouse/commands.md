---
slug: /nah/commands
sidebar_position: 4
---

# Commands & permissions

The main plugin command is /ah

* /ah
  * Opens the auction house menu
  * Permission: nah.gui.open
* /ah reload
  * Reload the plugin configurations
  * Permission: nah.command.reload
* /ah search \<query>
  * Search for specific items in the auction house
  * Permission: nah.command.search
* /ah sell \<price>
  * List an item on the Auction House
  * Permission: nah.command.sell
* /ah \[expired/stash]
  * View and retrieve your expired listings and items that couldn't fit in your inventory
  * Permission: nah.command.stash
* /ah logs
  * Opens the list of sold items
  * Permission: nah.command.logs
* /ah (un)ban \<type>
  * Blocks a type of item from being sold on the auction house\*
  * Permission: nah.command.ban
* /ah toggle
  * Toggles the auction house on or off
  * Permission: nah.command.toggle
* /ah sorts
  * Manage item sorts (see [Item sorts](https://docs.nexusdev.cc/nexusauctionhouse/item-sorts))
  * Permission: nah.command.sorts
* /ah player \<player>
  * View a player's listings
  * Permission: nah.menu.player.\<own/other>

### Other permissions <a href="#other-permissions" id="other-permissions"></a>

* nah.pricelimit.bypass
  * Bypass the price limit
* nah.toggle.bypass
  * Allows players to open the Auction House even if it is disabled

### Player menus

#### Listings menu

* nah.menu.player.own
  * Allow the player to open their own listings menu
* nah.menu.player.other
  * Allow the player to open other players' listings menu

#### Auction management permissions <a href="#auction-management-permissions" id="auction-management-permissions"></a>

* nah.menu.manage
  * Use the auction management menu
* nah.manage.changeprice
  * Change the price of a listing
* nah.manage.changeexpiry
  * Change an item's expiry timestamp
* nah.manage.delete
  * Delete an ongoing listing
* nah.manage.give
  * Give yourself the item from a listing
* nah.manage.unlist.own
  * Unlist your own listings

#### Item sorts management permissions <a href="#item-sorts-management-permissions" id="item-sorts-management-permissions"></a>

* nah.sorts.create
  * Create an item sort
* nah.sorts.delete
  * Delete an item sort
* nah.sorts.rename
  * Rename an item sort
* nah.sorts.icon
  * Change an item sort's icon
* nah.sorts.contents
  * Edit an item sort's contents
