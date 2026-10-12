---
slug: /nahp/commands
sidebar_position: 4
---

# Commands & permissions

The main plugin command is `/ah`

* `/ah`
  * Opens the auction house menu
  * Permission: nahp.gui.open
* `/ah reload`
  * Reload the plugin configurations
  * Permission: nahp.command.reload
* `/ah search <query>`
  * Search for specific items in the auction house
  * Permission: nahp.command.search
* `/ah sell <price>`, `/ah sellinv <price>`
  * List an item or an inventory on the Auction House
  * Permission: nahp.command.sell
* `/ah [expired/stash]`
  * View and retrieve your expired listings and items that couldn't fit in your inventory
  * Permission: nahp.command.expired
* `/ah logs`
  * Opens the list of sold items
  * Permission: nahp.command.logs
* `/ah ban`
  * Open the ban management GUi (See [Item bans](https://docs.synkdev.cc/docs/nahp/item-ban))
  * Permission: nahp.command.ban
  * Bypass permission: nahp.ban.bypass
* `/ah toggle`
  * Toggles the auction house on or off
  * Permission: nahp.command.toggle
* `/ah sorts`
  * Manage item sorts (see [Item sorts](https://docs.nexusdev.cc/nexusauctionhouse/item-sorts))
  * Permission: nahp.command.sorts
* `/ah player <player>`
  * View a player's listings
  * Permission: nahp.menu.player.\<own/other\> 
* `/ah leaderboard`
  * Open the leaderboard menu
  * Permission: nahp.menu.leaderboard
* `/ah transactions`
  * Open the admin transactions menu
  * Permission: nahp.menu.transactions
* `/ah punish <player>`
  * Open the player punishment menu (See [Punishments](https://docs.synkdev.cc/docs/nahp/punishments))
  * Permission: nahp.punishment.manage
* `/ah import`
  * Import data from the free version of NAH (See [Data Importing](https://docs.synkdev.cc/docs/nahp/installation#data-importing))
  * Permission: nahp.command.import
* `/ah admin`
  * Open the AH management menu
  * Permission: nahp.menu.admin
* `/ah adminsell`
  * Create an admin auction (See [Admin Auctions](https://docs.synkdev.cc/docs/nahp/admin-auctions))
  * Permission: nahp.command.adminsell

### Other permissions <a href="#other-permissions" id="other-permissions"></a>

* nahp.pricelimit.bypass
  * Bypass the price limit
* nahp.toggle.bypass
  * Allows players to open the Auction House even if it is disabled
* nahp.punishment.bypass
  * Bypass punishments
* nahp.menu.players
  * Open the player management menu

### Player menus

#### Listings menu

* nahp.menu.player.own
  * Allow the player to open their own listings menu
* nahp.menu.player.other
  * Allow the player to open other players' listings menu

### Selling permissions
* nahp.type.bin
  * Create Buy It Now auctions (default)
* nahp.type.bid
  * Create bidding auctions

### Auction management permissions <a href="#auction-management-permissions" id="auction-management-permissions"></a>

* nahp.menu.manage
  * Use the auction management menu
* nahp.manage.changeprice
  * Change the price of a listing
* nahp.manage.changeexpiry
  * Change an item's expiry timestamp
* nahp.manage.delete
  * Delete an ongoing listing
* nahp.manage.give
  * Give yourself the item from a listing
* nahp.manage.unlist.own
  * Unlist your own listings

#### Item sorts management permissions <a href="#item-sorts-management-permissions" id="item-sorts-management-permissions"></a>

* nahp.sorts.create
  * Create an item sort
* nahp.sorts.delete
  * Delete an item sort
* nahp.sorts.rename
  * Rename an item sort
* nahp.sorts.icon
  * Change an item sort's icon
* nahp.sorts.contents
  * Edit an item sort's contents

#### Profile menu permissions
* nahp.menu.profile.own
  * Allow the player to open their own profile
* nahp.menu.profile.other
 * Allow the player to open other players' profiles
* nahp.menu.profile.ranking
  * Allow the player to see rankings on player profiles
