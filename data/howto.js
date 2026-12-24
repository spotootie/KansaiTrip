/* How to Use: this app's own guide topics and tour steps. The offline topic comes from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Tours only point. They never tick a checklist, reset a list or change whose plan is shown. */
(function () {
  function view(name) { return '.sidebar [data-view="' + name + '"]'; }
  window.HOWTO = {
    app: 'Kansai Adventure',
    prefix: 'kansai-',
    shared: ['offline'],
    screens: { '#/': view('today'), '#/itinerary': view('itinerary'), '#/dayroute': view('dayroute'), '#/places': view('places'), '#/food': view('food'), '#/budget': view('budget') },   // read by js/howto-sheet.js
    quick: ['around', 'plan', 'places', 'prepare', 'display'],
    topics: [   // shared: true lists a topic under The basics
      {
        id: 'plan', title: 'See the plan for a day', summary: 'Itinerary and Day Route',
        body: [
          '**Itinerary** has the whole trip. Tap a date to see its stops, and tap a stop to read about the place.',
          'Under **Whose itinerary?** you can show the plan for everyone or for one part of the group.',
          '**Day Route** lists the stops of one day in order, for when you are on the move.'
        ],
        tour: [
          { quick: true, at: '#/itinerary', target: 'main .day-picker', title: 'Pick a day', text: 'Tap a date to see its stops. Tap a stop to read about the place.' },
          { at: '#/itinerary', target: 'main .traveler-filter-btn', title: 'Whose plan', text: 'Show the plan for everyone, or only for one part of the group.' },
          { quick: true, at: '#/dayroute', target: 'main .day-route-chip', title: 'Follow the day', text: 'Day Route puts the stops of one day in order, for when you are already out.' }
        ]
      },
      {
        id: 'places', title: 'Look up a place or a meal', summary: 'Hours, prices and food stops',
        body: [
          '**Places** has every stop, with hours, admission, how long to stay and a map link where these are known. Search by name or choose a category.',
          '**Food** shows the restaurants, cafes and snacks. You can filter by city and by meal.',
          { note: 'Hours and prices can change, and some could not be confirmed. **Fact check** in the menu lists what is still uncertain, so check before you go.' }
        ],
        tour: [
          { quick: true, at: '#/places', target: '#placeSearch', title: 'Look up a place', text: 'Type a name to find its hours, price and map link. Check again before you go, because these can change.' },
          { at: '#/food', target: '#foodCity', title: 'Find food nearby', text: 'Choose a city here. The next menu narrows it to breakfast, snacks or dinner.' }
        ]
      },
      {
        id: 'prepare', title: 'Money, packing and transit', summary: 'Budget, Trip Tools and Transit',
        body: [
          { list: ['**Budget**: change yen to pesos, and see the known prices on the trip. It uses a saved exchange rate, not today’s rate.', '**Trip Tools**: packing and preparation checklists, hotels and flights.', '**Transit**: choose two places to see the saved route notes. It is not live navigation, so use a maps app for times.'] },
          'Your checklist ticks are saved only on this device, so each person has their own.'
        ],
        tour: [
          { quick: true, at: '#/budget', target: '#budgetAmount', title: 'Yen to pesos', text: 'Type an amount in yen. The app uses a saved exchange rate, so the real rate may differ a little.' },
          { quick: true, home: true, target: 'main [data-view="tools"]', title: 'Get ready', text: 'Trip Tools has your packing checklist, hotels and flights.' }
        ]
      },
      {
        id: 'around', shared: true, title: 'Find your way around', summary: 'Menu, search, back and forward',
        body: [
          'Tap **☰** at the top left to open the menu. On a wide screen the menu is already open at the left. On a phone, the bar at the bottom has the screens you need most.',
          'The **search** button looks through the whole trip: stops, places, food and dates.',
          'The **arrows** at the top go back and forward, like in a browser.'
        ],
        tour: [
          { quick: true, home: true, target: ['#menuToggle', { sel: '#sidebar', title: 'Your menu', text: 'Every screen in the app is listed here.', look: true }], title: 'Open the menu', text: 'Every screen in the app is in this menu.', act: 'Tap ☰ to open it.', try: true },
          { quick: true, target: ['.sidebar a[href="#/how-to-use"]', { sel: '#menuToggle', text: 'Open this menu and tap How to Use whenever you want this tour again.' }], title: 'This guide lives here', text: 'Open How to Use whenever you want this tour again, or just one part of it.', panel: 'menu' },
          { quick: true, home: true, target: ['#searchButton', '#globalSearch'], title: 'Search the trip', text: 'Look up any stop, place, food or date from here.' }
        ]
      },
      {
        id: 'display', shared: true, title: 'Text size, dark mode and 16-bit mode', summary: 'Make it look the way you like',
        body: ['Tap **Aa** at the top right to choose a text size, **Light** or **Dark**, and a colour. **Device** follows your phone.', '**16-bit mode** turns the app into a pixel game look. On a phone it is at the bottom of the menu.', 'Your choices are remembered on this device.'],
        tour: [
          { quick: true, home: true, target: '#textSizeBtn', title: 'Make it easy to read', text: 'Text size, dark mode and colours are here.' }
        ]
      },
    {
      id: 'install', shared: true, title: 'Install it on your phone or laptop', summary: 'Open it like any other app',
      body: [
        { h: 'iPhone and iPad' }, { steps: ['Open the app’s link in **Safari**.', 'Tap the **Share** button (the square with an arrow).', 'Scroll down and tap **Add to Home Screen**, then **Add**.'] },
        { h: 'Android' }, { steps: ['Open the link in **Chrome**.', 'Tap **⋮** at the top right.', 'Tap **Install app** or **Add to Home screen**.'] },
        { h: 'Laptop (Chrome or Edge)' }, { steps: ['Open the link.', 'Click the install icon at the right end of the address bar, then **Install**.'] },
        { note: 'The Home Screen app and the browser keep separate checklist ticks. Install first, then always open it from the icon.' }
      ]
    },
      {
        id: 'updates', shared: true, title: 'Updates and problems', summary: 'Get the latest version or report an error',
        body: ['The app updates itself when you open it with internet. If something looks old or odd, close it fully and open it again, twice if needed. Open it once on Wi-Fi before you travel.', 'Found a mistake? Email **isaymotion@gmail.com** with a screenshot and a short description.']
      }
    ]
  };
})();
