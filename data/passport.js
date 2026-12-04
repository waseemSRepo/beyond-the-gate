/* Jerusalem passport: what earns coins, what the coins unlock, and the collections.
   No wording here: names live in lang/<code>.js under passport.* and places.*. */
window.BTG_PASSPORT = {
  coins: { stop: 10, story: 5, fastForward: 50 },

  // Rewards, in the order they unlock
  rewards: [
    { id: 'discount', at: 50 },
    { id: 'free',     at: 150 },
  ],

  // A collection is complete when every place in it has been visited. Ids match stop ids where a stop exists.
  collections: [
    { id: 'gates',   icon: '🚪', places: ['damascus', 'jaffa', 'herod', 'newgate', 'zion', 'dung', 'lions'] },
    { id: 'markets', icon: '🧺', places: ['qattanin', 'cqroad', 'muristan', 'khanzeit', 'attarin'] },
    { id: 'aqsa',    icon: '🕌', places: ['qibli', 'dome', 'sabil'] },
    { id: 'food',    icon: '🥯', places: ['kaak', 'hummus', 'juice', 'knafeh'] },
  ],

  // Where each place is (lat, lng), for the map of visited places
  places: {
    damascus: [31.78164, 35.23041], jaffa: [31.77659, 35.22759], herod: [31.78290, 35.23400], newgate: [31.77895, 35.22635],
    zion: [31.77290, 35.22970], dung: [31.77480, 35.23430], lions: [31.78090, 35.23690],
    qattanin: [31.77798, 35.23371], cqroad: [31.77785, 35.22931], muristan: [31.77751, 35.23020], khanzeit: [31.78018, 35.23082], attarin: [31.77730, 35.23120],
    qibli: [31.77655, 35.23570], dome: [31.77768, 35.23532], sabil: [31.77783, 35.23462],
    kaak: [31.78053, 35.23140], hummus: [31.77761, 35.23095], juice: [31.77840, 35.23300], knafeh: [31.77817, 35.23093],
  },
};
