/* English. To add a language: copy this file, translate the strings, and list the new file in index.html. */
(window.BTG_LANGS = window.BTG_LANGS || {}).en = {
  name: 'English',          // shown in the language switcher
  dir: 'ltr',
  locale: 'en-GB',          // used to format dates
  speech: 'en',             // language prefix used to pick a read-aloud voice
  voices: ['Daniel'],       // preferred voice names, if installed
  strings: {
    meta: {
      title: 'Duroob',
      brand: 'Duroob',
      brandAlt: 'دروب',
      hint: '← → to move between scenes',
      switcher: 'Language',
      noVoice: 'No English voice is installed on this device, so the story is shown as text only.',
    },
    common: { lookNow: 'Look now:' },

    cap: {
      gate1:   { title: 'At the gate, with a deadline', text: 'No plan, 90 minutes, two kids, and nobody to ask.' },
      q1:      { title: 'Three questions, nothing more', text: 'Time, company, interests. Never their religion.' },
      plan1:   { title: 'A walk built around them', text: "Ends at Al-Aqsa before Asr, with a 5-minute ka'ak stop on the way." },
      kaak:    { title: 'Food is a stop with a story', text: 'A living local tells the city as it is now.' },
      saladin: { title: 'Salah al-Din tells it himself', text: 'At the landmark, a historical figure tells the city as it was. Then the day pass is offered.' },
      walk1:   { title: 'The walk on the map', text: 'The whole route, numbered stops, and directions by what you can see.' },
      late:    { title: 'Running late? The walk adapts', text: 'One tap, and they still make the prayer.' },
      gate2:   { title: 'A different visitor', text: 'An agency tourist with free hours and no guide.' },
      q2:      { title: 'Same three questions', text: 'Different answers: Christian heritage and history.' },
      plan2:   { title: 'A completely different walk', text: 'Different gate, different voices, a sit-down lunch.' },
      walk2:   { title: 'Her walk on the map', text: 'A different route through a different quarter.' },
      end:     { title: 'For the hours when no guide is with you', text: 'Day pass, agencies, food partners.' },
    },

    gate: { eyebrow: 'You are standing at', cta: 'Plan my walk from here' },

    personas: {
      family: {
        gate: 'Damascus Gate', gateAlt: 'باب العامود',
        deadline: 'Asr prayer in 90 minutes',
        about: 'A family visiting Jerusalem for the first time. Two kids, no plan, and they want to pray Asr at Al-Aqsa.',
      },
      european: {
        gate: 'Jaffa Gate', gateAlt: 'باب الخليل',
        deadline: '3 free hours before the group bus',
        about: 'A visitor from Europe on an agency trip. The guide has left for the afternoon. She is on her own until 2:00.',
      },
    },

    questions: {
      eyebrow: 'Three questions, then we walk',
      title: 'Tell me three things',
      cta: 'Build my walk',
      time: { title: 'How much time do you have?' },
      who:  { title: "Who's with you?" },
      care: { title: 'What do you care about?', note: 'pick any' },
      opts: {
        t45: '45 min', t90: '90 min', t180: '3 hours', half: 'Half a day',
        solo: 'Just me', partner: 'Partner', family: 'Family with kids', friends: 'Friends', elders: 'Older relatives',
        islamic: 'Islamic heritage', christian: 'Christian heritage', jewish: 'Jewish heritage',
        history: 'History', markets: 'Markets', food: 'Food',
      },
    },

    plan: {
      eyebrow: 'Your walk from {gate}',
      family:   { headline: 'Al-Aqsa by Asr, with a bite on the way', pill: 'Arrive 10 min before Asr', cta: 'Start walking' },
      european: { headline: 'The Holy Sepulchre, the Crusaders, and a proper lunch', pill: 'Agency pass included', cta: 'Start walking' },
    },

    stops: {
      damascus:  { name: 'Damascus Gate', voice: 'Um Ahmad, sells herbs on the gate steps', note: 'Why locals call it the Gate of the Column' },
      kaak:      { name: "Ka'ak stop · 5 min", voice: 'Abu Khalil, third-generation baker', note: "Warm sesame ka'ak from a wood oven, eaten walking" },
      qattanin:  { name: 'Souq al-Qattanin', voice: 'Yousef, shopkeeper in the cotton market', note: 'A covered Mamluk market that ends at a gate to Al-Aqsa' },
      qibli:     { name: 'Al-Aqsa · Al-Qibli Mosque', voice: 'Salah al-Din tells his story', note: 'The day the city opened, and the pulpit that waited 20 years' },
      dome:      { name: 'Dome of the Rock', voice: 'Narrator', note: 'The oldest Islamic monument still standing' },
      domeShort: { name: 'Dome of the Rock · 8 min', voice: 'Narrator', note: 'One story from the courtyard, then straight across' },
      sabil:     { name: 'Sabil Qaitbay and the arcades', voice: 'Narrator', note: 'A carved fountain the kids can find on their own' },
      asr:       { name: 'Back at Al-Qibli for Asr', voice: '', note: 'In the front rows, 10 minutes early' },
      asrLate:   { name: 'Back at Al-Qibli for Asr', voice: '', note: 'Still in the front rows, 12 minutes early' },

      jaffa:     { name: 'Jaffa Gate', voice: 'Nadia, grew up inside the walls', note: 'The gap in the wall cut for an emperor in 1898' },
      citadel:   { name: 'The Citadel', voice: "Herod's builder speaks", note: 'A tower base that has stood for 2,000 years' },
      cqroad:    { name: 'Christian Quarter Road', voice: 'George, olive-wood carver', note: 'A family workshop, four generations at one bench' },
      sepulchre: { name: 'Church of the Holy Sepulchre', voice: 'Queen Melisende tells her story', note: 'The Crusader queen who rebuilt it, and the Muslim families who hold its key' },
      hummus:    { name: 'Hummus lunch · 30 min', voice: 'Um Fadi, cook', note: 'Sit down, one dish, done properly' },
      muristan:  { name: 'The Muristan', voice: 'Narrator', note: 'Where the Knights Hospitaller ran a hospital for pilgrims' },
      via:       { name: 'Via Dolorosa', voice: 'A brother of the Franciscan custody', note: 'Walked every Friday for centuries. Follow the stations downhill' },
      back:      { name: 'Back at Jaffa Gate', voice: '', note: 'On time for the bus' },

      // Food places the guide can add to a walk. `find` is added to the directions that lead there.
      juice:     { name: 'Juice stand · 3 min', voice: 'Samir, owner', note: 'Fresh pomegranate and orange juice, pressed while you wait', find: 'The juice stand is on your left, with pomegranates piled on the counter.' },
      knafeh:    { name: 'Knafeh stop · 10 min', voice: 'Mahmoud, owner, third generation', note: 'Warm knafeh cut from a wide round tray, eaten standing', find: 'The knafeh shop is on your right, with wide round trays in the window.' },
      falafel:   { name: 'Falafel stand · 6 min', voice: 'Nidal, son of the founder, at the fryer', note: 'Falafel fried to order, in a small pita', find: 'The falafel stand is on your right, with the fryer at the front.' },
      mutabbaq:  { name: 'Mutabbaq bakery · 8 min', voice: 'Lina, baker, taught by her father', note: 'Thin folded pastry with white cheese, served warm', find: 'The mutabbaq bakery is on your left, with a marble counter in the window.' },
      coffee:    { name: 'Coffee house · 8 min', voice: 'Abu George, customer for forty years', note: 'Arabic coffee with cardamom, roasted in the shop', find: 'The coffee house is on your left. You will smell the roasting before you see it.' },
      sesame:    { name: 'Sesame press · 5 min', voice: 'Abu Ibrahim, owner', note: 'Tahini and halva made on a turning stone', find: 'The sesame press is on your right, with the millstone turning inside the door.' },
    },

    // Every food place (restaurant, café, bakery, stall) can have the story of the place, told by anyone connected to it:
    // owner, family, chef, staff or a long-time customer. `teller` and `tellerRole` say who. A place with no recording is read by the computer voice.
    // The words below are drafts for the demo: each storyteller's real words (and recording) replace them.
    food: {
      near: 'Food on your way',
      asked: 'Something to eat',
      title: 'Where would you like to eat?',
      sub: 'Every place has a story, told by someone who knows it. Listen, then choose.',
      teaser: 'Hear the story',
      stop: 'Stop',
      eat: 'Eat here',
      notNow: 'Not now',
      order: 'What to order',
      away: '{min} min walk',
      stay: '{min} min there',
      arrive: 'then you arrive at {t}',
      fair: 'Shown by distance, your time, your group and your interests. Nobody pays to appear here.',
      coinsOn: 'Your 10% passport discount works here',
      coinsOff: '{n} more coins and you get 10% off here',
      eyebrow: 'Stop {n} of {total} · Food stop · {min} min',
      storyOf: 'The story of this place',
      places: {
        falafel: {
          teller: 'Nidal', tellerRole: 'son of the founder, at the fryer', icon: '🧆',
          order: 'Falafel in a small pita, with pickles', price: '₪8–15',
          teaser: "My mother mixed the first batch in our kitchen and sold it from the window. The recipe has never been written down. My brother and I learned it by standing next to her, and she still tastes the first falafel every morning.",
          story: "“My mother, Um Nidal, mixed the first batch in our kitchen and sold it from the window to men walking to work. The recipe has never been written down. My brother and I learned it by standing next to her, and she still comes down every morning to taste the first falafel. If she frowns, we start again. The secret is not in the spices. It is that we fry only what you order, so nothing waits. When your children hold it, tell them to be careful, it is hot. Then watch their faces. That is why we have never wanted a bigger shop.”",
        },
        mutabbaq: {
          teller: 'Lina', tellerRole: 'baker, taught by her father', icon: '🥮',
          order: 'Cheese mutabbaq, cut in squares, with syrup', price: '₪15–25',
          teaser: "Mutabbaq means folded. My father taught me to stretch the dough until you can read a newspaper through it, then fold it over white cheese. I broke a hundred sheets before he let me serve one to a customer.",
          story: "“Mutabbaq means folded. My father taught me to stretch the dough on the marble until you can read a newspaper through it, then fold it over white cheese and bake it until the edges turn gold. I broke a hundred sheets before he let me serve one to a customer. He still stands behind me and says nothing, which is how I know it is good. Families come after prayers and share one tray, everyone eating from the same paper. Ask for it warm, with a little syrup, not too much. And let the children watch the dough being thrown. They never forget it.”",
        },
        juice: {
          teller: 'Samir', tellerRole: 'owner', icon: '🧃',
          order: 'Pomegranate juice, or half pomegranate and half orange', price: '₪10–15',
          teaser: "My father started with one hand press and a crate of oranges. I still use his press for the pomegranates. People ask me why I do not buy a machine. Stand here one minute and listen to the sound it makes.",
          story: "“My father started with one hand press and a crate of oranges. I still use his press for the pomegranates, and now my sons take turns on the handle. People ask me why I do not buy a machine. Stand here one minute and listen to the sound it makes, and look at the colour before it reaches the glass. A machine is faster, but it does not know when a fruit is sour. My hands know. In the season we press pomegranates by the kilo, and the children's glass is always filled a little higher. Drink it standing. It should not wait.”",
        },
        coffee: {
          teller: 'Abu George', tellerRole: 'customer for forty years', icon: '☕',
          order: 'Arabic coffee with cardamom, in a small cup', price: '₪8–12',
          teaser: "I have drunk my coffee at this table for forty years. Abu Yousef's father roasted the beans every morning, and the whole street knew the shop was open by the smell. The son roasts them the same way. Nobody here asks how you want your coffee. They ask you to sit down.",
          story: "“I have drunk my coffee at this table for forty years, and my father sat here before me. Abu Yousef's father roasted the beans in that pan every morning, and the whole street knew the shop was open by the smell. The son roasts them the same way, a little darker in winter. He grinds the cardamom by hand, and the pot sits in hot sand, never straight on the fire. Nobody here asks how you want your coffee. They ask you to sit down. We at the back table play backgammon and tell him his coffee is weaker than his father's. It is not, but do not tell him I said so. Drink slowly. The cup is small on purpose.”",
        },
        knafeh: {
          teller: 'Mahmoud', tellerRole: 'owner, third generation', icon: '🧀',
          order: 'A square of warm knafeh, cut from the tray', price: '₪15–25',
          teaser: "My grandfather opened this knafeh shop in 1952 with one tray and one burner. He turned the tray by hand so that every side met the flame. My father did the same, and now it is my arm that aches.",
          story: "“My grandfather opened this knafeh shop in 1952 with one tray and one burner. He turned the tray by hand, slowly, so that every side met the flame, and he would not let anyone else touch it. My father did the same, and now it is my arm that aches. The cheese is soaked overnight so it is soft and not salty. The syrup goes on at the very end, when the top is the colour of a copper coin. People from every quarter stand in this doorway and eat from the same tray. Take the corner piece if I offer it to you. It is the best one.”",
        },
        sesame: {
          teller: 'Abu Ibrahim', tellerRole: 'owner', icon: '🫙',
          order: 'A slice of pistachio halva, or a jar of fresh tahini', price: '₪10–30',
          teaser: "This stone has turned in my family's shop since before my grandfather was born. It crushes sesame so slowly that the tahini never gets hot. Put your hand near it. You can feel the floor move.",
          story: "“This stone has turned in my family's shop since before my grandfather was born. It crushes roasted sesame so slowly that the tahini never gets hot, and that is why it tastes of sesame and nothing else. Put your hand near it. You can feel the floor move. My grandfather sold tahini to the bakers and the hummus makers of the market, and their grandchildren still send a boy with a bucket every morning. The halva is my aunt's work. She stirs it by hand, and she decides when it is ready, not the clock. Taste before you buy. We would be offended if you did not.”",
        },
        hummus: {
          teller: 'Um Fadi', tellerRole: 'cook', icon: '🫓',
          order: 'Hummus with fava beans, warm bread and pickles', price: '₪20–35',
          teaser: "My father-in-law opened this room in the 1950s with four tables. We still have four tables. The chickpeas go on the fire before dawn, and when the pot is empty we close. Some days that is before noon.",
          story: "“My father-in-law opened this room in the 1950s with four tables. We still have four tables. The chickpeas go on the fire before dawn, and when the pot is empty we close. Some days that is before noon, and people are angry with me, but I will not cook a second pot in a hurry. One dish, done properly. You eat it with bread, not with a fork, and you share the plate. My husband pounded the hummus by hand until his shoulder gave up, and now my son does it. Sit as long as you like. Nobody here will bring you the bill before you ask.”",
        },
      },
    },

    kaak: {
      eyebrow: 'Stop {n} of {total} · Food stop · 5 min',
      title: "Ka'ak from the wood oven",
      diet: { halal: 'Halal', vegetarian: 'Vegetarian', kids: 'Kid-friendly', kosher: 'Kosher' },
      who: 'Abu Khalil',
      role: 'Baker · his grandfather built this oven',
      story: "“My grandfather lit this oven before the dawn prayer, and it has not gone cold since. When I was your children's age, I carried the trays on my head through the souq, shouting <i>ka'ak, ka'ak!</i> You don't sit to eat this. Take the za'atar in the paper twist, tear the bread, dip, and keep walking. That is how Jerusalem eats breakfast.”",
      look: 'the long wooden paddle by the oven door. It is older than the baker.',
      confirmed: 'Details confirmed by the owner',
      closed: 'Closed?',
      wrong: 'Something wrong?',
      cta: 'Continue to Al-Aqsa',
    },

    saladin: {
      eyebrow: 'Stop {n} of {total} · Al-Aqsa · Al-Qibli Mosque',
      title: 'A voice from 1187',
      name: 'Salah al-Din',
      nameAlt: 'صلاح الدين الأيوبي',
      sub: 'Sultan of Egypt and Syria · entered Jerusalem 2 October 1187',
      idle: 'Put your headphones in.<br>He has about a minute for you.',
      look: 'the tall carved pulpit to the right of the prayer niche.',
      reviewed: 'Reviewed by a Jerusalem heritage historian · Sources under “Tell me more”',
      play: 'Hear his story',
      skip: 'Skip to the end',
      more: 'Tell me more',
      next: 'Continue the walk',
      // Pre-written questions the visitor can tap after the story. Written and reviewed by people, never generated.
      ask: {
        title: 'Ask Salah al-Din',
        qa: [
          { q: 'Why did you spare the people of the city?',
            a: 'Their commander, Balian, came out to ask for terms. I had sworn to take the city by the sword, as it was taken from us. But my counsellors judged that a surrender on terms would keep my oath. So each bought their freedom: ten dinars for a man, five for a woman, and forty days to pay. Many who had nothing, my brother al-Adil and I set free. Not all: those left unransomed were taken captive.' },
          { q: 'What happened to the churches?',
            a: 'Some urged me to pull down the Church of the Holy Sepulchre. I refused. It was closed for a few days, then opened again, and the Eastern Christians kept their place in it. This mosque the Franks had used as a palace and a headquarters for their knights, and on the Dome of the Rock they had raised a cross. Both were returned to prayer.' },
          { q: 'Where did this pulpit come from?',
            a: 'From Aleppo. My lord Nur al-Din ordered it there, years before the city was ours, and said it would stand in Al-Aqsa. He died in 1174 without seeing it. Thirteen years later I sent for it and set it beside the prayer niche. It stood there for almost eight hundred years, until the fire of 1969. The one before you was rebuilt by hand and installed in 2007.' },
        ],
      },
      lines: [
        'It is Friday, the twenty-seventh of Rajab. The year you call 1187.',
        'I am Yusuf, son of Ayyub. You know me as Salah al-Din.',
        'Today the gates of Jerusalem opened to me, and no one was put to the sword.',
        'Eighty-eight years ago this city was taken with a massacre. My commanders remind me of it.',
        'I choose otherwise. The people leave under ransom, and many who cannot pay, I set free.',
        'Then we come here. We wash these stones with rose water.',
        'And I send to Aleppo for a pulpit of carved wood and ivory, joined without a single nail.',
        'My lord Nur al-Din had it made for this mosque nearly twenty years before, for a day he did not live to see.',
        'Now look ahead, beside the prayer niche. The pulpit standing there is its faithful twin.',
        'The first one burned in 1969. Craftsmen rebuilt it, piece by piece. That is where the promise was kept.',
      ],
      last: '“That is where the promise was kept.”',
    },

    pass: {
      eyebrow: 'That story was on us',
      title: 'Keep the voices with you all day',
      price: '₪15',
      priceNote: 'day pass · about the price of a coffee',
      perks: [
        'Every historical character on your walk',
        '“Tell me more” at every stop, with sources',
        'Discounts at partner food stops as you listen',
      ],
      buy: 'Get the day pass',
      later: 'Maybe later. The walk stays free',
    },

    late: {
      headBefore: 'The story ran long.',
      headAfter: 'Shortened. You will make it.',
      passActive: 'Day pass active',
      pillBehind: '9 minutes behind',
      pillBy: 'At prayer by 2:18',
      pillSaved: '1 stop saved for next time',
      alert: 'It is 2:04. At this pace you reach the prayer hall at 2:29.',
      toast: 'Dropped the fountain, trimmed the Dome of the Rock. Sabil Qaitbay is saved for your next visit.',
      button: "We're running late",
      cta: 'Meanwhile, at another gate…',
    },

    map: {
      demoPending: 'Demo mode',
      demoOff: 'Demo mode · location is off',
      demoFar: 'Demo mode · you are far from the Old City',
      live: 'Following your location',
      next: 'Next step',
      nextStop: 'Next stop',
      left: '{m} m · {min} min left',
      step: 'Step {n} of {total}',
      youAreHere: 'You are here',
      done: 'You have reached the end of the walk.',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      fit: 'Show the whole walk',
      contributors: 'contributors',
      finish: 'End the walk',
    },

    card: {
      eyebrow: 'Stop {n} of {total}',
      eyebrowFood: 'Stop {n} of {total} · Food stop',
      listen: 'Listen',
      pause: 'Pause',
      recorded: 'Recorded story',
      next: 'Continue the walk',
      close: 'Back to the map',
      finish: 'Finish the walk',
      then: 'Then',
      now: 'Now',
      photo: 'Photo',
      circa: 'c. {y}',
      pd: 'Public domain',
    },

    // Directions for each leg of a walk, one line per step. The number of lines must match data/geo.js.
    nav: {
      legs: {
        damascus_kaak: [
          'Go down the steps of the plaza and through the gate. The passage bends left, then right.',
          'Inside, the street splits in two. Keep left onto Al-Wad Street. The right fork is the Khan al-Zeit market.',
          "Walk down Al-Wad Street. Look for the trays of ka'ak stacked by an oven door.",
        ],
        kaak_qattanin: [
          'Keep going down Al-Wad Street to the Austrian Hospice, the large walled building on your left. Via Dolorosa crosses here.',
          'Stay on Al-Wad Street as it runs under stone arches and houses built over the street.',
          'A wide stone archway on your left opens into a long covered market. Turn in.',
          'Walk in under the vaulted roof, where daylight falls through the openings above.',
        ],
        qattanin_qibli: [
          'Walk to the far end of the market, to the green doors of Bab al-Qattanin.',
          'Step through into the open courtyard. The golden dome rises straight ahead. Turn right and walk along the trees.',
          'Keep going until you reach the round ablution fountain, al-Kas.',
          'The grey-domed mosque in front of you is Al-Qibli. Go in by the central arch.',
        ],
        qibli_dome: [
          'Come out of the mosque and walk straight ahead, past al-Kas fountain.',
          'Climb the wide steps and pass under the row of arches.',
          'The Dome of the Rock is in front of you. Stop at its south door.',
        ],
        dome_sabil: [
          'Walk around the Dome to its west side.',
          'Go down the western steps, under the arches.',
          'The small fountain with a carved stone dome, just below the steps, is Sabil Qaitbay.',
        ],
        sabil_qibli: [
          'With the raised platform on your left, walk back along the western side of the courtyard.',
          'At al-Kas fountain, the grey dome of Al-Qibli is straight ahead.',
          'Go in by the central arch and find your place for Asr.',
        ],
        dome_qibli: [
          'Leave by the south side and go down the wide steps, under the arches.',
          'Walk straight on, past al-Kas fountain.',
          'Al-Qibli is ahead. Go in by the central arch and find your place for Asr.',
        ],
        jaffa_citadel: [
          'Walk through the gate into the open square.',
          'The towers and dry moat of the Citadel are on your right. Cross the stone bridge to the entrance.',
        ],
        citadel_cqroad: [
          'Cross back over the bridge to the square.',
          'Take David Street, the stepped market lane that drops downhill between the shops.',
          'Turn left into Christian Quarter Road.',
          'Follow it between the shop fronts for about a hundred metres.',
        ],
        cqroad_sepulchre: [
          'A few steps further on, turn right into the narrow lane, St Helena Road.',
          'Go down the steps, past the minaret of the Mosque of Omar.',
          'Step through the small doorway into the courtyard of the church.',
        ],
        sepulchre_hummus: [
          'Leave the courtyard by the doorway on the opposite side.',
          'Walk straight along the lane of shops, Souq al-Dabbagha, until it ends at the covered markets.',
          "Turn right into the covered Butchers' Market, Souq al-Lahhamin. Lunch is a few doors down.",
        ],
        hummus_muristan: [
          'Go back up the covered market to where you came in.',
          'Walk back along Souq al-Dabbagha, towards the church.',
          'Turn left at the tall white bell tower into the Muristan. The fountain is in the middle of the square.',
        ],
        muristan_via: [
          'Leave the Muristan the way you came, past the bell tower, and turn right.',
          'At the covered markets, turn left into Khan al-Zeit, the busy market street.',
          'Turn right into the stepped lane Aqabat al-Takiya and follow it downhill.',
          'At the bottom turn left, then right onto Via Dolorosa.',
          'Follow it down to Al-Wad Street. Station V is marked on the corner.',
        ],
        via_jaffa: [
          'Climb back up Via Dolorosa and Aqabat al-Takiya to Khan al-Zeit.',
          'Turn left and follow the market street to the covered markets.',
          'Turn right along Souq al-Dabbagha, then left at the bell tower and through the Muristan.',
          'At David Street turn right and climb the steps, uphill all the way.',
          'The square opens up. Jaffa Gate is across it.',
        ],
      },
    },

    // Photo captions per stop, in the same order as data/photos.js.
    photos: {
      damascus: ["Damascus Gate in a hand-coloured print, with a flock of sheep passing in front.", "The gate today, seen from the plaza."],
      kaak: ["A bread seller in the Old City in the 1930s.", "A ka'ak cart in the Old City, stacked with sesame rings.", "Jerusalem ka'ak: long sesame rings, baked in a wood oven."],
      qattanin: ["Inside Souq al-Qattanin, the covered Cotton Merchants' Market.", "Bab al-Qattanin, the green-doored gate where the market meets Al-Aqsa."],
      qibli: ["Nur al-Din's pulpit beside the prayer niche, photographed before the fire of 1969.", "Al-Qibli Mosque and its grey dome.", "Under the dome today. The rebuilt pulpit stands at the lower right."],
      dome: ["The Dome of the Rock across the platform, in the 1940s.", "The Dome of the Rock today, from the south-east."],
      sabil: ["Sabil Qaitbay in one of the earliest photographs of it.", "The fountain today, with its carved stone dome."],
      jaffa: ["Jaffa Gate in the first years of the 1900s, with stalls and a carriage outside.", "Jaffa Gate and the city wall today."],
      citadel: ["The great tower of the Citadel above the moat, in the first half of the 1900s.", "The inner courtyard of the Citadel today."],
      cqroad: ["Shop fronts along Christian Quarter Road."],
      sepulchre: ["The façade of the Church of the Holy Sepulchre, photographed by Bonfils in 1867.", "The same façade and courtyard today."],
      hummus: ["Hummus as it is served in the Old City: fava beans, parsley, olive oil.", "A full table under an Old City stone vault."],
      muristan: ["The Muristan in ruins, with the domes of the Holy Sepulchre behind.", "Muristan Square today, with its fountain."],
      via: ["The Ecce Homo Arch on Via Dolorosa in 1864.", "The same arch today."],
    },

    // "Ask the guide" chat. The offline answers are shown when the AI service cannot be reached.
    guide: {
      fab: 'Ask the guide',
      title: 'Ask the guide',
      intro: 'Ask me anything about your walk. I can also show you where to eat nearby, skip a stop, or shorten the route.',
      placeholder: 'Type your question…',
      send: 'Send',
      close: 'Close',
      thinking: 'Thinking…',
      dontKnow: "I don't know that yet. It is not in my notes, so please ask a local nearby.",
      offlineNote: 'The guide is offline right now. Here are some things visitors often ask:',
      suggest: [
        'Is this place open?',
        'Where can I pray?',
        'Something for my kids nearby?',
        'Tell me more about this arch',
        "I'm hungry",
        "I'm running late",
      ],
      did: {
        added: 'Added to your walk: {name}',
        skipped: 'Skipped: {name}',
        shortened: 'Walk shortened. You arrive at {t}.',
      },
      offline: {
        open: {
          q: 'Is this place open?',
          a: "I don't know that yet. Opening hours are not in my notes, so please ask a shopkeeper nearby before you count on it.",
        },
        pray: {
          q: 'Where can I pray?',
          a: {
            family: 'Al-Qibli Mosque, inside Al-Aqsa, is on your walk, and the walk ends there before Asr. For other prayer places I don\'t know that yet, so please ask a local.',
            european: "I don't know that yet. Places to pray along your walk are not in my notes, so please ask a local nearby.",
          },
        },
        kids: {
          q: 'Something for my kids nearby?',
          a: {
            family: "Two stops on your walk suit children: the ka'ak stop is kid-friendly, and Sabil Qaitbay is a carved fountain the kids can find on their own.",
            european: "I don't know that yet. Nothing on your walk is marked for children in my notes, so please ask a local nearby.",
          },
        },
        hungry: {
          q: "I'm hungry",
          ok: 'Here are places to eat on your way. Listen to their stories and choose.',
          fail: 'No food place ahead of you fits the time you have left. The food stops already on your walk are marked on the map.',
        },
        late: {
          q: "I'm running late",
          ok: {
            family: 'I have shortened your walk: the fountain is dropped and the Dome of the Rock is a shorter visit. You reach Al-Qibli at {t}, before Asr.',
            european: 'I have shortened your walk by dropping the optional stops ahead. You are back at Jaffa Gate at {t}.',
          },
          fail: 'Your walk is already as short as I can make it. Every stop left is one you asked for.',
        },
      },
    },

    // Jerusalem passport: coins, rewards, collections and the optional profile.
    passport: {
      title: 'Jerusalem passport',
      guest: 'Guest',
      guestNote: 'Your progress is saved on this phone.',
      coins: '{n} coins',
      plus: '+{n} coins',
      toNext: '{n} more coins unlock: {reward}',
      allUnlocked: 'You have unlocked every reward.',
      rewardsTitle: 'Rewards',
      locked: 'Unlocks at {n} coins',
      unlockedPop: 'Reward unlocked',
      show: 'Show code',
      hide: 'Hide',
      showAt: 'Show this code at the shop.',
      rewards: {
        discount: { title: '10% off at a partner food place', where: 'Valid once, at any food stop on your walks.' },
        free:     { title: "A free ka'ak", where: "Collect it at the ka'ak stop on Al-Wad Street." },
      },
      collectionsTitle: 'Collections',
      complete: 'Complete',
      collections: { gates: 'The 7 open gates', markets: 'The markets', aqsa: "Al-Aqsa's landmarks", food: 'Food of the Old City' },
      mapTitle: 'Places you have visited',
      walksTitle: 'Your walks',
      noWalks: 'No walks yet. Your first one will appear here.',
      walkFrom: 'Walk from {gate}',
      walkMeta: '{stops} stops · {coins} coins',
      save: {
        cta: 'Save your passport',
        title: 'Save your passport',
        text: 'Add your name and a way to reach you, so your coins, rewards and collections stay yours.',
        name: 'Your name',
        contact: 'Email or phone',
        submit: 'Save',
        later: 'Not now',
        error: 'Please enter your name and an email address or phone number.',
      },
    },

    // Short place names used in the passport's collections and map.
    places: {
      damascus: 'Damascus Gate', jaffa: 'Jaffa Gate', herod: "Herod's Gate", newgate: 'New Gate', zion: 'Zion Gate', dung: 'Dung Gate', lions: "Lions' Gate",
      qattanin: 'Souq al-Qattanin', cqroad: 'Christian Quarter Road', muristan: 'The Muristan', khanzeit: 'Khan al-Zeit', attarin: 'Souq al-Attarin',
      qibli: 'Al-Qibli Mosque', dome: 'Dome of the Rock', sabil: 'Sabil Qaitbay',
      kaak: "Ka'ak from the wood oven", hummus: 'Hummus lunch', juice: 'Juice stand', knafeh: 'Knafeh shop', falafel: 'Falafel stand', mutabbaq: 'Mutabbaq bakery', coffee: 'Coffee house', sesame: 'Sesame press',
    },

    end: {
      alt: 'دروب',
      big: 'Two visitors.<br>Two gates.<br>{n} stops in common.',
      sub: 'Same city, same facts, a different walk for each of them.',
      pitch: 'Duroob: for the hours when no guide is with you.',
      restart: 'Start over',
    },
  },
};
