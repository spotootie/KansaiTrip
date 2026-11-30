export const tripData = {
  "version": "r4-p1",
  "trip": {
    "id": "kansai-adventure-2026",
    "title": "Kansai Adventure",
    "subtitle": "Kyoto × Osaka • 16-bit Autumn Trip",
    "year": 2026,
    "startDate": "2026-11-30",
    "endDate": "2026-12-19",
    "timezone": "Asia/Tokyo",
    "currency": "JPY",
    "secondaryCurrency": "PHP"
  },
  "parts": [
    {
      "id": "part1",
      "title": "Part 1 — The Navis",
      "shortTitle": "The Navis",
      "startDate": "2026-11-30",
      "endDate": "2026-12-05",
      "description": "Osaka first, followed by Kyoto.",
      "days": [
        {
          "date": "2026-11-30",
          "city": "Osaka",
          "title": "Osaka Arrival",
          "subtitle": "Arrival → Shinsekai → Umeda",
          "stops": [
            {
              "placeId": "kix",
              "type": "arrival",
              "title": "Flight arrival — Manila → Osaka",
              "note": "Philippine Airlines PR 412 · 09:10 MNL → 13:45 KIX · nonstop · 3h 35min",
              "status": "confirmed",
              "flight": {
                "airline": "Philippine Airlines",
                "flightNumber": "PR 412",
                "direction": "arrival",
                "from": "MNL",
                "to": "KIX",
                "departure": "09:10",
                "arrival": "13:45",
                "duration": "3h 35min",
                "service": "nonstop",
                "travelerGroup": "The Navis"
              }
            },
            {
              "placeId": "koko-hotel-shinsekai",
              "type": "hotel",
              "title": "Check in",
              "note": "KOKO HOTEL Osaka Shinsekai"
            },
            {
              "placeId": "umeda-sky-building",
              "type": "attraction",
              "title": "Umeda Sky Building"
            },
            {
              "placeId": "moeyo-mensuke",
              "type": "food",
              "title": "Dinner — Moeyo Mensuke",
              "alternative": "Hanamaruken"
            }
          ],
          "travelerGroup": "The Navis",
          "travelers": [
            "Carlos",
            "Isay"
          ]
        },
        {
          "date": "2026-12-01",
          "city": "Osaka",
          "title": "Tennoji + Minoh",
          "subtitle": "Zoo → Abeno → Minoh",
          "stops": [
            {
              "placeId": "tennoji-zoo",
              "type": "attraction",
              "title": "Tennoji Zoo & Park"
            },
            {
              "placeId": "gosakudon",
              "type": "food",
              "title": "Gosakudon Seafood Izakaya"
            },
            {
              "placeId": "loft-abeno",
              "type": "shopping",
              "title": "Loft Abeno"
            },
            {
              "placeId": "minoh-park",
              "type": "attraction",
              "title": "Minoh Park & Minoh Falls"
            }
          ],
          "travelerGroup": "The Navis",
          "travelers": [
            "Carlos",
            "Isay"
          ]
        },
        {
          "date": "2026-12-02",
          "city": "Osaka",
          "title": "Umeda + Osaka Castle",
          "subtitle": "Breakfast → shopping → castle → park option",
          "stops": [
            {
              "placeId": "sunshine",
              "type": "food",
              "title": "Breakfast at Sunshine"
            },
            {
              "placeId": "loft-umeda",
              "type": "shopping",
              "title": "Loft Umeda"
            },
            {
              "placeId": "osaka-castle",
              "type": "attraction",
              "title": "Osaka Castle"
            },
            {
              "placeId": "park-option",
              "type": "choice",
              "title": "Choose a park",
              "options": [
                "Maishima Ryokuchi Park",
                "Hattori Ryokuchi Park",
                "Expo '70 Commemorative Park"
              ]
            }
          ],
          "travelerGroup": "The Navis",
          "travelers": [
            "Carlos",
            "Isay"
          ]
        },
        {
          "date": "2026-12-03",
          "city": "Kyoto",
          "title": "Arashiyama Adventure",
          "subtitle": "Bridge → bamboo → preserved street → temples",
          "stops": [
            {
              "placeId": "togetsukyo-bridge",
              "type": "attraction",
              "title": "Togetsukyo Bridge"
            },
            {
              "placeId": "arashiyama-bamboo-grove",
              "type": "attraction",
              "title": "Arashiyama Bamboo Grove"
            },
            {
              "placeId": "saga-toriimoto",
              "type": "attraction",
              "title": "Saga Toriimoto Preserved Street"
            },
            {
              "placeId": "otagi-nenbutsuji",
              "type": "attraction",
              "title": "Otagi Nenbutsu-ji Temple"
            },
            {
              "placeId": "adashino-nenbutsuji",
              "type": "attraction",
              "title": "Adashino Nenbutsu-ji Temple"
            },
            {
              "placeId": "kimono-forest",
              "type": "attraction",
              "title": "Kimono Forest"
            }
          ],
          "travelerGroup": "The Navis",
          "travelers": [
            "Carlos",
            "Isay"
          ]
        },
        {
          "date": "2026-12-04",
          "city": "Kyoto",
          "title": "Central Kyoto",
          "subtitle": "Castle + manga",
          "stops": [
            {
              "placeId": "nijo-castle",
              "type": "attraction",
              "title": "Nijo-jo Castle"
            },
            {
              "placeId": "kyoto-manga-museum",
              "type": "attraction",
              "title": "Kyoto International Manga Museum"
            }
          ],
          "travelerGroup": "The Navis",
          "travelers": [
            "Carlos",
            "Isay"
          ]
        },
        {
          "date": "2026-12-05",
          "city": "Kyoto",
          "title": "Kyoto Garden + Transition",
          "subtitle": "Garden/botanical option → transition to Part 2",
          "stops": [
            {
              "placeId": "kyoto-garden",
              "type": "choice",
              "title": "Kyoto Gyoen / Kyoto Botanical Garden"
            },
            {
              "placeId": "part1-end",
              "type": "transition",
              "title": "End of Part 1"
            }
          ],
          "travelerGroup": "The Navis",
          "travelers": [
            "Carlos",
            "Isay"
          ]
        }
      ]
    },
    {
      "id": "part2",
      "title": "Part 2 — Group",
      "shortTitle": "Group",
      "startDate": "2026-12-05",
      "endDate": "2026-12-19",
      "description": "Friends itinerary from the supplied Wanderlog/PDF itinerary. Georgia, Raph, and Arth remain in Japan from Dec 12 onward after Carlos and Isay (The Navis) return to Manila.",
      "sourceNote": "Updated from the supplied Wanderlog itinerary (Dec 5–19, 2026) on 2026-11-30.",
      "days": [
        {
          "date": "2026-12-05",
          "city": "Kyoto",
          "title": "Arrive in Kyoto",
          "subtitle": "Kansai Airport → Kyoto → Kawaramachi",
          "stops": [
            {
              "placeId": "kix",
              "type": "airport",
              "title": "Kansai International Airport",
              "note": "JR Haruka booked via Klook"
            },
            {
              "placeId": "kyoto-station",
              "type": "transit",
              "title": "Kyoto Station"
            },
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō",
              "note": "Check-in 3:00 PM"
            },
            {
              "placeId": "nishiki-tenmangu",
              "type": "attraction",
              "title": "Nishiki Tenmangu Shrine"
            },
            {
              "placeId": "honeys-kyoto",
              "type": "shopping",
              "title": "Honeys"
            },
            {
              "placeId": "animate-kyoto",
              "type": "shopping",
              "title": "Animate Kyoto"
            },
            {
              "placeId": "b-side-label-kyoto",
              "type": "shopping",
              "title": "B-SIDE LABEL Kyoto Store"
            },
            {
              "placeId": "chiikawa-baby-castella",
              "type": "food",
              "title": "ちいかわベビーカステラ 京都錦店"
            },
            {
              "placeId": "gu-mina-kyoto",
              "type": "shopping",
              "title": "GU Mina-Kyoto"
            },
            {
              "placeId": "bookoff-kawaramachi-opa",
              "type": "shopping",
              "title": "BOOKOFF PLUS Kawaramachi OPA"
            },
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō"
            },
            {
              "placeId": "kyoto-loft",
              "type": "shopping",
              "title": "Kyoto LOFT"
            },
            {
              "placeId": "nintendo-kyoto",
              "type": "shopping",
              "title": "Nintendo KYOTO"
            },
            {
              "placeId": "mandarake-kyoto",
              "type": "shopping",
              "title": "Mandarake Kyoto"
            },
            {
              "placeId": "sushi-sakaba-yoiyoi",
              "type": "food",
              "title": "Sushi sakaba yoiyoi",
              "note": "7:00 PM · booked via Instagram",
              "status": "booked"
            },
            {
              "placeId": "kyoto-ip-shoten",
              "type": "shopping",
              "title": "京都 IP書店"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-06",
          "city": "Kyoto / Osaka edge",
          "title": "Hirakata Park + Museum",
          "subtitle": "Tempura breakfast → theme park → KYOCERA Museum",
          "stops": [
            {
              "placeId": "tentan",
              "type": "food",
              "title": "天旦 | TENTAN",
              "note": "7:30 AM · booked via TableCheck",
              "status": "booked"
            },
            {
              "placeId": "kyoto-station",
              "type": "transit",
              "title": "Kyoto Station"
            },
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō"
            },
            {
              "placeId": "hirakata-koen-station",
              "type": "transit",
              "title": "Hirakata-koen Station"
            },
            {
              "placeId": "hirakata-park",
              "type": "attraction",
              "title": "Hirakata Park",
              "note": "10:00 AM"
            },
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō"
            },
            {
              "placeId": "kyocera-museum",
              "type": "attraction",
              "title": "Kyoto City KYOCERA Museum of Art",
              "status": "booked"
            },
            {
              "placeId": "ichiban-kuji-aeon-kyoto",
              "type": "shopping",
              "title": "一番くじ公式ショップ イオンモールKYOTO店"
            },
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō"
            },
            {
              "placeId": "sumiyaki-unafuji-kyoto",
              "type": "food",
              "title": "Sumiyaki Unafuji Daimaru Kyoto Bettei",
              "note": "7:00 PM"
            },
            {
              "placeId": "seven-eleven-donguribashi",
              "type": "food",
              "title": "7-Eleven Kyoto-Higashiyama-Donguribashi-mae"
            },
            {
              "placeId": "flow-nozy-coffee",
              "type": "food",
              "title": "flow by nozy coffee"
            },
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō",
              "note": "Finish Monday's tasks so there is more time at Nintendo Museum"
            },
            {
              "placeId": "shorenin",
              "type": "attraction",
              "title": "Shōrenin Temple",
              "note": "Optional"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-07",
          "city": "Kyoto",
          "title": "Kimono + Nintendo Museum",
          "subtitle": "Photoshoot at Yasaka → Kenninji → Nintendo Museum",
          "stops": [
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō"
            },
            {
              "placeId": "kiyomizu-table",
              "type": "food",
              "title": "Kiyomizu Table",
              "note": "7:30 AM · optional, or konbini breakfast"
            },
            {
              "placeId": "yamato-teramachi",
              "type": "transit",
              "title": "Yamato Transport Kyoto Teramachi Center",
              "note": "Bring luggage 10 AM–12 PM"
            },
            {
              "placeId": "gu-mina-kyoto",
              "type": "shopping",
              "title": "GU Mina-Kyoto",
              "note": "Stroll Kawaramachi during photo session"
            },
            {
              "placeId": "zenkyo-an",
              "type": "attraction",
              "title": "Zenkyo-an Temple",
              "note": "10:00 AM · open 10:00–16:30"
            },
            {
              "placeId": "andot-kyoto",
              "type": "experience",
              "title": "andot Kyoto kimono rental",
              "note": "Kimono rental",
              "status": "booked"
            },
            {
              "placeId": "yasaka-shrine",
              "type": "attraction",
              "title": "Yasaka Shrine",
              "note": "11:30 AM · meet photographer (contact via WhatsApp)"
            },
            {
              "placeId": "geshary-coffee",
              "type": "food",
              "title": "GESHARY COFFEE 洛"
            },
            {
              "placeId": "jizo-do-kyoto",
              "type": "shopping",
              "title": "京都 JIZO堂"
            },
            {
              "placeId": "andot-kyoto",
              "type": "experience",
              "title": "andot Kyoto — return kimono"
            },
            {
              "placeId": "kenninji",
              "type": "attraction",
              "title": "Kenninji Temple"
            },
            {
              "placeId": "kyoto-station",
              "type": "transit",
              "title": "Kyoto Station"
            },
            {
              "placeId": "ogura-station",
              "type": "transit",
              "title": "Ogura Station"
            },
            {
              "placeId": "marurin-yoshida-tea",
              "type": "food",
              "title": "丸利吉田銘茶園 ニンテンドーミュージアム前店"
            },
            {
              "placeId": "nintendo-museum",
              "type": "attraction",
              "title": "Nintendo Museum",
              "note": "5:00 PM · bring passports/ID"
            },
            {
              "placeId": "yakiniku-hiro-kiyamachi",
              "type": "food",
              "title": "Yakiniku HIRO Shijo-kiyamachi"
            },
            {
              "placeId": "ramen-taishi",
              "type": "food",
              "title": "Ramen Taishi"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-08",
          "city": "Kyoto → Osaka",
          "title": "Move Day",
          "subtitle": "Tonkatsu → aquarium → Namba + Dotonbori",
          "stops": [
            {
              "placeId": "55-yumiyacho",
              "type": "hotel",
              "title": "55 Yumiyachō — check out"
            },
            {
              "placeId": "new-babe-kyoto",
              "type": "food",
              "title": "New Babe Kyoto",
              "note": "11:00 AM · booked",
              "status": "booked"
            },
            {
              "placeId": "kyoto-aquarium",
              "type": "attraction",
              "title": "Kyoto Aquarium"
            },
            {
              "placeId": "shiden-cafe",
              "type": "food",
              "title": "Shiden Cafe (tram car #505)"
            },
            {
              "placeId": "kyoto-station",
              "type": "transit",
              "title": "Kyoto Station",
              "note": "JR Special Rapid to Osaka Station recommended"
            },
            {
              "placeId": "mister-donut-kyoto-station",
              "type": "food",
              "title": "Mister Donut JR Kyoto Station"
            },
            {
              "placeId": "umeda-station",
              "type": "transit",
              "title": "Umeda Station"
            },
            {
              "placeId": "daimaru-museum-umeda",
              "type": "attraction",
              "title": "Daimaru Museum Umeda",
              "note": "Optional · Godzilla exhibition · listed as permanently closed, verify venue"
            },
            {
              "placeId": "nippombashi-station",
              "type": "transit",
              "title": "Nippombashi Station"
            },
            {
              "placeId": "kamon-hotel-namba",
              "type": "hotel",
              "title": "KAMON HOTEL Namba — check in",
              "note": "Check-in"
            },
            {
              "placeId": "gee-store-osaka",
              "type": "shopping",
              "title": "Gee Store Osaka"
            },
            {
              "placeId": "gyomu-super-kozu",
              "type": "shopping",
              "title": "Gyomu Super Kozu"
            },
            {
              "placeId": "dotonbori",
              "type": "attraction",
              "title": "Dotonbori"
            },
            {
              "placeId": "mugen-ramen",
              "type": "food",
              "title": "Mugen Ramen"
            },
            {
              "placeId": "namba-parks",
              "type": "entertainment",
              "title": "Namba Parks",
              "note": "6F namco photoism"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-09",
          "city": "Osaka",
          "title": "USJ + Hozenji",
          "subtitle": "Universal Studios Japan → Hozen-ji → dinner",
          "stops": [
            {
              "placeId": "universal-studios-japan",
              "type": "attraction",
              "title": "Universal Studios Japan"
            },
            {
              "placeId": "kamon-hotel-namba",
              "type": "hotel",
              "title": "KAMON HOTEL Namba"
            },
            {
              "placeId": "hozenji",
              "type": "attraction",
              "title": "Hozen-ji"
            },
            {
              "placeId": "sakae-sushi",
              "type": "food",
              "title": "Sakae Sushi"
            },
            {
              "placeId": "sur-pla-dotonbori",
              "type": "entertainment",
              "title": "サープラ大阪道頓堀あそびタウン"
            },
            {
              "placeId": "tsutaya-ebisubashi",
              "type": "shopping",
              "title": "Tsutaya Ebisubashi"
            },
            {
              "placeId": "cosme-namba",
              "type": "shopping",
              "title": "@cosme store"
            },
            {
              "placeId": "bell-plain-lily",
              "type": "shopping",
              "title": "Bell・Plain×Lily"
            },
            {
              "placeId": "fukutaro-honten",
              "type": "food",
              "title": "Fukutaro Honten",
              "note": "Walk-in waitlist"
            },
            {
              "placeId": "mitsuki-teppan",
              "type": "food",
              "title": "Teppan Okonomiyaki Mitsuki",
              "note": "Backup"
            },
            {
              "placeId": "mitsuki-kuromon",
              "type": "food",
              "title": "Okonomiyaki Mitsuki Kuromon Ichiba",
              "note": "Backup"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-10",
          "city": "Osaka",
          "title": "Den Den Town + Retro Osaka",
          "subtitle": "Pizza → market → retro/anime → Shinsekai",
          "stops": [
            {
              "placeId": "pizza-regalo",
              "type": "food",
              "title": "La Pizza Napoletana Regalo",
              "note": "Go early and reserve"
            },
            {
              "placeId": "sakimoto-bakery",
              "type": "food",
              "title": "SAKImoto bakery",
              "note": "Truffle shio pan"
            },
            {
              "placeId": "kuromon-market",
              "type": "attraction",
              "title": "Kuromon Market"
            },
            {
              "placeId": "super-potato-ota-road",
              "type": "shopping",
              "title": "Super Potato Retrokan Ota Road Branch"
            },
            {
              "placeId": "surugaya-ota-road",
              "type": "shopping",
              "title": "SURUGA-YA Ota-Road Anime and Hobby Store"
            },
            {
              "placeId": "gamers-namba",
              "type": "shopping",
              "title": "Gamers Namba"
            },
            {
              "placeId": "surugaya-nipponbashi-otomekan",
              "type": "shopping",
              "title": "Surugaya Nipponbashi Otomekan"
            },
            {
              "placeId": "k-books-namba-ichibankan",
              "type": "shopping",
              "title": "K-books Namba-ichibankan"
            },
            {
              "placeId": "animate-nipponbashi",
              "type": "shopping",
              "title": "Animate Osaka Nipponbashi"
            },
            {
              "placeId": "taito-station-nipponbashi",
              "type": "entertainment",
              "title": "Taito Station Osaka-Nippombashi"
            },
            {
              "placeId": "shinsekai",
              "type": "attraction",
              "title": "Shinsekai"
            },
            {
              "placeId": "tsutenkaku",
              "type": "attraction",
              "title": "Tsutenkaku"
            },
            {
              "placeId": "kushiyakiyatai",
              "type": "food",
              "title": "Kushiyakiyatai Tsuruhashiotokogushi"
            },
            {
              "placeId": "kamon-hotel-namba",
              "type": "hotel",
              "title": "KAMON HOTEL Namba"
            },
            {
              "placeId": "round1-sennichimae",
              "type": "entertainment",
              "title": "Round1 Stadium Sennichimae"
            },
            {
              "placeId": "hello-sushi",
              "type": "food",
              "title": "Hello Sushi"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-11",
          "city": "Nara → Osaka",
          "title": "Nara Day Trip",
          "subtitle": "Mount Wakakusa → Kasuga → Umeda Sky Building",
          "stops": [
            {
              "placeId": "kintetsu-nara-station",
              "type": "transit",
              "title": "Kintetsu-Nara Station",
              "note": "10:10 AM"
            },
            {
              "placeId": "mount-wakakusa",
              "type": "attraction",
              "title": "Mount Wakakusa",
              "note": "10:10 AM · booked via Klook",
              "status": "booked"
            },
            {
              "placeId": "mizuya-chaya",
              "type": "food",
              "title": "Mizuya Chaya"
            },
            {
              "placeId": "kasuga-taisha",
              "type": "attraction",
              "title": "Kasugataisha Shrine"
            },
            {
              "placeId": "nakatanidou",
              "type": "food",
              "title": "Nakatanidou"
            },
            {
              "placeId": "ukimido",
              "type": "attraction",
              "title": "Ukimido Pavilion"
            },
            {
              "placeId": "nandaimon",
              "type": "attraction",
              "title": "Nandaimon Gate"
            },
            {
              "placeId": "en-fleur",
              "type": "shopping",
              "title": "en fleur"
            },
            {
              "placeId": "kintetsu-nara-station",
              "type": "transit",
              "title": "Kintetsu-Nara Station"
            },
            {
              "placeId": "kamon-hotel-namba",
              "type": "hotel",
              "title": "KAMON HOTEL Namba"
            },
            {
              "placeId": "umeda-sky-building",
              "type": "attraction",
              "title": "Umeda Sky Building"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Carlos",
            "Isay",
            "Georgia",
            "Raph",
            "Arth"
          ]
        },
        {
          "date": "2026-12-12",
          "city": "Osaka",
          "title": "Rest Day + Hotel Move",
          "subtitle": "Check out → tempura → 木下ビル",
          "stops": [
            {
              "placeId": "kix",
              "type": "arrival",
              "title": "Flight departure — Osaka → Manila",
              "note": "Philippine Airlines PR 407 · 10:05 KIX → 13:35 MNL · nonstop · 4h 30min",
              "status": "confirmed",
              "flight": {
                "airline": "Philippine Airlines",
                "flightNumber": "PR 407",
                "direction": "departure",
                "from": "KIX",
                "to": "MNL",
                "departure": "10:05",
                "arrival": "13:35",
                "duration": "4h 30min",
                "service": "nonstop",
                "travelerGroup": "The Navis"
              }
            },
            {
              "placeId": "kamon-hotel-namba",
              "type": "hotel",
              "title": "KAMON HOTEL Namba — check out",
              "note": "Leave luggage"
            },
            {
              "placeId": "tempura-makino-namba",
              "type": "food",
              "title": "Tempura Makino Namba"
            },
            {
              "placeId": "number-kuma",
              "type": "food",
              "title": "Number Kuma",
              "note": "Night parfait"
            },
            {
              "placeId": "kinoshita-building",
              "type": "hotel",
              "title": "木下ビル — check in",
              "note": "Check-in"
            },
            {
              "placeId": "mandarake-grand-chaos",
              "type": "shopping",
              "title": "Mandarake Grand Chaos"
            }
          ],
          "travelerGroup": "Group continues · The Navis depart",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan.",
          "navisDeparture": "PR 407 · 10:05 KIX → 13:35 MNL"
        },
        {
          "date": "2026-12-13",
          "city": "Kobe",
          "title": "Kobe Day Trip",
          "subtitle": "Kitano → steak lunch → harbour",
          "stops": [
            {
              "placeId": "kinoshita-building",
              "type": "hotel",
              "title": "木下ビル"
            },
            {
              "placeId": "ebisucho-station",
              "type": "transit",
              "title": "Ebisucho Station"
            },
            {
              "placeId": "sannomiya-station",
              "type": "transit",
              "title": "Sannomiya Station"
            },
            {
              "placeId": "kitano-glass",
              "type": "shopping",
              "title": "Kitano Glass Store"
            },
            {
              "placeId": "couvenir",
              "type": "shopping",
              "title": "COUVENIR"
            },
            {
              "placeId": "beyond-coffee",
              "type": "food",
              "title": "Beyond Coffee Roasters"
            },
            {
              "placeId": "ikuta-shrine",
              "type": "attraction",
              "title": "Ikuta Shrine"
            },
            {
              "placeId": "tor-road-steak-aoyama",
              "type": "food",
              "title": "Tor Road Steak Aoyama",
              "note": "1:30 PM · booked",
              "status": "booked"
            },
            {
              "placeId": "sorakuen",
              "type": "attraction",
              "title": "Sorakuen Garden"
            },
            {
              "placeId": "nankinmachi",
              "type": "attraction",
              "title": "Nankinmachi"
            },
            {
              "placeId": "yunyun",
              "type": "food",
              "title": "Yunyun"
            },
            {
              "placeId": "meriken-park",
              "type": "attraction",
              "title": "Meriken Park"
            },
            {
              "placeId": "atoa",
              "type": "attraction",
              "title": "átoa aquarium"
            },
            {
              "placeId": "kobe-port-tower",
              "type": "attraction",
              "title": "Kobe Port Tower"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        },
        {
          "date": "2026-12-14",
          "city": "Minoh",
          "title": "Minoh (Optional)",
          "subtitle": "Café → pottery → temple → falls",
          "stops": [
            {
              "placeId": "kinoshita-building",
              "type": "hotel",
              "title": "木下ビル"
            },
            {
              "placeId": "yuzuya-cafe",
              "type": "food",
              "title": "Franc et élégant YUZUYA CAFE"
            },
            {
              "placeId": "minoh-pottery",
              "type": "shopping",
              "title": "箕面焼窯元"
            },
            {
              "placeId": "saikoji",
              "type": "attraction",
              "title": "Shotengu Saikoji"
            },
            {
              "placeId": "minoh-insectarium",
              "type": "attraction",
              "title": "Minoh Park Insectarium"
            },
            {
              "placeId": "mori-no-ie",
              "type": "attraction",
              "title": "ぶぁるとはいむ (森の家)"
            },
            {
              "placeId": "ochiaidani",
              "type": "attraction",
              "title": "落合谷"
            },
            {
              "placeId": "hototogisu-annex",
              "type": "attraction",
              "title": "Kajikasō Annex Hototogisu"
            },
            {
              "placeId": "minoh-falls",
              "type": "attraction",
              "title": "Minoh Falls"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        },
        {
          "date": "2026-12-15",
          "city": "Osaka",
          "title": "Rest Day",
          "subtitle": "Soba → highway bus company",
          "stops": [
            {
              "placeId": "kinoshita-building",
              "type": "hotel",
              "title": "木下ビル"
            },
            {
              "placeId": "shitennoji-hayauchi",
              "type": "food",
              "title": "Shitennoji Hayauchi",
              "note": "Soba · option 1"
            },
            {
              "placeId": "highway-bus-terminal-umeda",
              "type": "transit",
              "title": "高速ターミナル梅田店"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        },
        {
          "date": "2026-12-16",
          "city": "Osaka",
          "title": "Umeda",
          "subtitle": "Shopping → yakiniku → Ferris wheel",
          "stops": [
            {
              "placeId": "kiddy-land-umeda",
              "type": "shopping",
              "title": "Kiddy Land Osaka Umeda"
            },
            {
              "placeId": "cosme-osaka",
              "type": "shopping",
              "title": "@cosme OSAKA",
              "note": "Skip if you visited the Namba store"
            },
            {
              "placeId": "yakiniku-desse",
              "type": "food",
              "title": "Kuroge Wagyu & Hormone Yakiniku Desse"
            },
            {
              "placeId": "lucua-osaka",
              "type": "shopping",
              "title": "LUCUA Osaka"
            },
            {
              "placeId": "hep-five",
              "type": "entertainment",
              "title": "HEP FIVE"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        },
        {
          "date": "2026-12-17",
          "city": "Osaka",
          "title": "Rest Day + Shinsaibashi",
          "subtitle": "PARCO → ramen → Eorzea Cafe",
          "stops": [
            {
              "placeId": "kinoshita-building",
              "type": "hotel",
              "title": "木下ビル"
            },
            {
              "placeId": "shinsaibashi-parco",
              "type": "shopping",
              "title": "Shinsaibashi PARCO"
            },
            {
              "placeId": "ichiban-kuji-shinsaibashi",
              "type": "shopping",
              "title": "一番くじ公式ショップ 心斎橋PARCO店"
            },
            {
              "placeId": "nuunu-osaka",
              "type": "shopping",
              "title": "nuunu osaka"
            },
            {
              "placeId": "miyatamenji-kaettekita",
              "type": "food",
              "title": "Kaettekita Miyatamenji"
            },
            {
              "placeId": "eorzea-cafe",
              "type": "food",
              "title": "FINAL FANTASY EORZEA CAFE Osaka"
            },
            {
              "placeId": "miyatamenji-higashishinsaibashi",
              "type": "food",
              "title": "宮田麺児 (Higashishinsaibashi)"
            },
            {
              "placeId": "mokphoto",
              "type": "entertainment",
              "title": "MokPhoto Selfie Studio"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        },
        {
          "date": "2026-12-18",
          "city": "Osaka",
          "title": "Last-minute Shopping",
          "subtitle": "Lunch → yakiniku → Don Quijote",
          "stops": [
            {
              "placeId": "yurari",
              "type": "food",
              "title": "Yurari"
            },
            {
              "placeId": "itto-higashishinsaibashi",
              "type": "food",
              "title": "Itamae-Yakiniku Itto Higashishinsaibashi"
            },
            {
              "placeId": "mega-donki-shinsekai",
              "type": "shopping",
              "title": "MEGA Don Quijote Shinsekai"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        },
        {
          "date": "2026-12-19",
          "city": "Osaka",
          "title": "Check-out Day",
          "subtitle": "木下ビル lodging ends",
          "stops": [
            {
              "placeId": "kinoshita-building",
              "type": "hotel",
              "title": "木下ビル — check out"
            }
          ],
          "travelerGroup": "Group",
          "travelers": [
            "Georgia",
            "Raph",
            "Arth"
          ],
          "navisStatus": "Carlos and Isay (The Navis) return to Manila on Dec 12; the remaining group continues in Japan."
        }
      ],
      "travelerNote": "From Dec 12 onward, the remaining group is Georgia, Raph, and Arth. Carlos and Isay (The Navis) depart Osaka on PR 407 and return to Manila."
    }
  ],
  "places": [
    {
      "id": "koko-hotel-shinsekai",
      "name": "KOKO HOTEL Osaka Shinsekai",
      "category": "hotel",
      "city": "Osaka",
      "part": "part1",
      "source": "user-itinerary",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-11-30"
      ]
    },
    {
      "id": "55-yumiyacho",
      "name": "55 Yumiyachō",
      "category": "hotel",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 8,
      "itineraryDates": [
        "2026-12-05",
        "2026-12-06",
        "2026-12-07",
        "2026-12-08"
      ]
    },
    {
      "id": "kix",
      "name": "Kansai International Airport",
      "category": "airport",
      "city": "Osaka",
      "part": "shared",
      "links": {},
      "usageCount": 3,
      "itineraryDates": [
        "2026-11-30",
        "2026-12-05",
        "2026-12-12"
      ]
    },
    {
      "id": "umeda-sky-building",
      "name": "Umeda Sky Building",
      "category": "attraction",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 2,
      "itineraryDates": [
        "2026-11-30",
        "2026-12-11"
      ]
    },
    {
      "id": "moeyo-mensuke",
      "name": "Moeyo Mensuke",
      "category": "food",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-11-30"
      ]
    },
    {
      "id": "hanamaruken",
      "name": "Hanamaruken",
      "category": "food",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 0,
      "itineraryDates": []
    },
    {
      "id": "tennoji-zoo",
      "name": "Tennoji Zoo & Park",
      "category": "attraction",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-01"
      ]
    },
    {
      "id": "gosakudon",
      "name": "Gosakudon Seafood Izakaya",
      "category": "food",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-01"
      ]
    },
    {
      "id": "loft-abeno",
      "name": "Loft Abeno",
      "category": "shopping",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-01"
      ]
    },
    {
      "id": "minoh-park",
      "name": "Minoh Park & Minoh Falls",
      "category": "attraction",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-01"
      ]
    },
    {
      "id": "sunshine",
      "name": "Sunshine",
      "category": "food",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-02"
      ]
    },
    {
      "id": "loft-umeda",
      "name": "Loft Umeda",
      "category": "shopping",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-02"
      ]
    },
    {
      "id": "osaka-castle",
      "name": "Osaka Castle",
      "category": "attraction",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-02"
      ],
      "location": {
        "lat": 34.6873153,
        "lng": 135.5262013,
        "address": "1-1 Osakajo, Chuo-ku, Osaka 540-0002, Japan",
        "verification": "Official Osaka Castle address; coordinate reference cross-checked with published location data.",
        "mapsQuery": "https://www.google.com/maps/search/?api=1&query=34.6873153,135.5262013"
      }
    },
    {
      "id": "park-option",
      "name": "Park choice — Maishima / Hattori Ryokuchi / Expo '70",
      "category": "choice",
      "city": "Osaka",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-02"
      ]
    },
    {
      "id": "togetsukyo-bridge",
      "name": "Togetsukyo Bridge",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-03"
      ]
    },
    {
      "id": "arashiyama-bamboo-grove",
      "name": "Arashiyama Bamboo Grove",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-03"
      ]
    },
    {
      "id": "saga-toriimoto",
      "name": "Saga Toriimoto Preserved Street",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-03"
      ]
    },
    {
      "id": "otagi-nenbutsuji",
      "name": "Otagi Nenbutsu-ji Temple",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-03"
      ]
    },
    {
      "id": "adashino-nenbutsuji",
      "name": "Adashino Nenbutsu-ji Temple",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-03"
      ]
    },
    {
      "id": "kimono-forest",
      "name": "Kimono Forest",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-03"
      ]
    },
    {
      "id": "nijo-castle",
      "name": "Nijo-jo Castle",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-04"
      ]
    },
    {
      "id": "kyoto-manga-museum",
      "name": "Kyoto International Manga Museum",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-04"
      ]
    },
    {
      "id": "kyoto-garden",
      "name": "Kyoto Gyoen / Kyoto Botanical Garden",
      "category": "choice",
      "city": "Kyoto",
      "part": "part1",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "kyoto-station",
      "name": "Kyoto Station",
      "category": "transit",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 4,
      "itineraryDates": [
        "2026-12-05",
        "2026-12-06",
        "2026-12-07",
        "2026-12-08"
      ]
    },
    {
      "id": "bookoff-kawaramachi-opa",
      "name": "BOOKOFF PLUS Kawaramachi OPA",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "hirakata-park",
      "name": "Hirakata Park",
      "category": "attraction",
      "city": "Hirakata",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "nintendo-kyoto",
      "name": "Nintendo KYOTO",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "mandarake-kyoto",
      "name": "Mandarake Kyoto",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "b-side-label-kyoto",
      "name": "B-SIDE LABEL Kyoto Store",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "honeys-kyoto",
      "name": "Honeys",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "sumiyaki-unafuji-kyoto",
      "name": "Sumiyaki Unafuji Daimaru Kyoto Bettei",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "nintendo-museum",
      "name": "Nintendo Museum",
      "category": "attraction",
      "city": "Uji",
      "part": "part2",
      "links": {},
      "priceJPY": 3300,
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ],
      "location": {
        "lat": 34.89278,
        "lng": 135.78417,
        "address": "56 Kaguraden, Ogura-cho, Uji-shi, Kyoto 611-0042, Japan",
        "verification": "Official Nintendo Museum access page; coordinate reference from Wikimedia Commons map data.",
        "mapsQuery": "https://www.google.com/maps/search/?api=1&query=34.89278,135.78417"
      }
    },
    {
      "id": "andot-kyoto",
      "name": "andot Kyoto kimono rental",
      "category": "experience",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 2,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "zenkyo-an",
      "name": "Zenkyo-an Temple",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "yasaka-shrine",
      "name": "Yasaka Shrine",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "jizo-do-kyoto",
      "name": "京都 JIZO堂",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "gu-mina-kyoto",
      "name": "GU Mina-Kyoto",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "usageCount": 2,
      "itineraryDates": [
        "2026-12-05",
        "2026-12-07"
      ]
    },
    {
      "id": "kyoto-aquarium",
      "name": "Kyoto Aquarium",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "links": {},
      "priceJPY": 2600,
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "nippombashi-station",
      "name": "Nippombashi Station",
      "category": "transit",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "gyomu-super-kozu",
      "name": "Gyomu Super Kozu",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "dotonbori",
      "name": "Dotonbori",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "shinsaibashi-parco",
      "name": "Shinsaibashi PARCO",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "surugaya-nipponbashi-otomekan",
      "name": "Surugaya Nipponbashi Otomekan",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "universal-studios-japan",
      "name": "Universal Studios Japan",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "priceJPY": 8400,
      "priceNote": "Starting reference price; date-dependent",
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ],
      "location": {
        "lat": 34.6655,
        "lng": 135.4323,
        "address": "2-1-33 Sakurajima, Konohana-ku, Osaka 554-0031, Japan",
        "verification": "Official USJ address; coordinate reference cross-checked with published location data.",
        "mapsQuery": "https://www.google.com/maps/search/?api=1&query=34.6655,135.4323"
      }
    },
    {
      "id": "hozenji",
      "name": "Hozen-ji",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "mugen-ramen",
      "name": "Mugen Ramen",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "priceJPY": 2680,
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "kuromon-market",
      "name": "Kuromon Market",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "super-potato-ota-road",
      "name": "Super Potato Retrokan Ota Road Branch",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "surugaya-ota-road",
      "name": "SURUGA-YA Ota-Road Anime and Hobby Store",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "k-books-namba-ichibankan",
      "name": "K-books Namba-ichibankan",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "sakimoto-bakery",
      "name": "SAKImoto bakery",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "shinsekai",
      "name": "Shinsekai",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "tsutenkaku",
      "name": "Tsutenkaku",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "priceJPY": 1200,
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "kushiyakiyatai",
      "name": "Kushiyakiyatai Tsuruhashiotokogushi",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "priceJPY": 3000,
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "round1-sennichimae",
      "name": "Round1 Stadium Sennichimae",
      "category": "entertainment",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "gee-store-osaka",
      "name": "Gee Store Osaka",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "sur-pla-dotonbori",
      "name": "サープラ大阪道頓堀あそびタウン",
      "category": "entertainment",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "tempura-makino-namba",
      "name": "Tempura Makino Namba",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "priceJPY": 1350,
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-12"
      ]
    },
    {
      "id": "kiddy-land-umeda",
      "name": "Kiddy Land Osaka Umeda",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-16"
      ]
    },
    {
      "id": "hep-five",
      "name": "HEP FIVE",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-16"
      ]
    },
    {
      "id": "nishiki-tenmangu",
      "name": "Nishiki Tenmangu Shrine",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "animate-kyoto",
      "name": "Animate Kyoto",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "chiikawa-baby-castella",
      "name": "ちいかわベビーカステラ 京都錦店",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "kyoto-loft",
      "name": "Kyoto LOFT",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "sushi-sakaba-yoiyoi",
      "name": "Sushi sakaba yoiyoi",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "kyoto-ip-shoten",
      "name": "京都 IP書店",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-05"
      ]
    },
    {
      "id": "tentan",
      "name": "天旦 | TENTAN",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "hirakata-koen-station",
      "name": "Hirakata-koen Station",
      "category": "transit",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "kyocera-museum",
      "name": "Kyoto City KYOCERA Museum of Art",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "ichiban-kuji-aeon-kyoto",
      "name": "一番くじ公式ショップ イオンモールKYOTO店",
      "category": "shopping",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "seven-eleven-donguribashi",
      "name": "7-Eleven Kyoto-Higashiyama-Donguribashi-mae",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "flow-nozy-coffee",
      "name": "flow by nozy coffee",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "shorenin",
      "name": "Shōrenin Temple",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-06"
      ]
    },
    {
      "id": "kiyomizu-table",
      "name": "Kiyomizu Table",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "yamato-teramachi",
      "name": "Yamato Transport Kyoto Teramachi Center",
      "category": "transit",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "geshary-coffee",
      "name": "GESHARY COFFEE 洛",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "kenninji",
      "name": "Kenninji Temple",
      "category": "attraction",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "ogura-station",
      "name": "Ogura Station",
      "category": "transit",
      "city": "Uji",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "marurin-yoshida-tea",
      "name": "丸利吉田銘茶園 ニンテンドーミュージアム前店",
      "category": "food",
      "city": "Uji",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "yakiniku-hiro-kiyamachi",
      "name": "Yakiniku HIRO Shijo-kiyamachi",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "ramen-taishi",
      "name": "Ramen Taishi",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-07"
      ]
    },
    {
      "id": "new-babe-kyoto",
      "name": "New Babe Kyoto",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "shiden-cafe",
      "name": "Shiden Cafe (tram car #505)",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "mister-donut-kyoto-station",
      "name": "Mister Donut JR Kyoto Station",
      "category": "food",
      "city": "Kyoto",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "umeda-station",
      "name": "Umeda Station",
      "category": "transit",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "daimaru-museum-umeda",
      "name": "Daimaru Museum Umeda",
      "category": "attraction",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "kamon-hotel-namba",
      "name": "KAMON HOTEL Namba",
      "category": "hotel",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 5,
      "itineraryDates": [
        "2026-12-08",
        "2026-12-09",
        "2026-12-10",
        "2026-12-11",
        "2026-12-12"
      ]
    },
    {
      "id": "namba-parks",
      "name": "Namba Parks",
      "category": "entertainment",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-08"
      ]
    },
    {
      "id": "sakae-sushi",
      "name": "Sakae Sushi",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "tsutaya-ebisubashi",
      "name": "Tsutaya Ebisubashi",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "cosme-namba",
      "name": "@cosme store",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "bell-plain-lily",
      "name": "Bell・Plain×Lily",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "fukutaro-honten",
      "name": "Fukutaro Honten",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "mitsuki-teppan",
      "name": "Teppan Okonomiyaki Mitsuki",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "mitsuki-kuromon",
      "name": "Okonomiyaki Mitsuki Kuromon Ichiba",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-09"
      ]
    },
    {
      "id": "pizza-regalo",
      "name": "La Pizza Napoletana Regalo",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "gamers-namba",
      "name": "Gamers Namba",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "animate-nipponbashi",
      "name": "Animate Osaka Nipponbashi",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "taito-station-nipponbashi",
      "name": "Taito Station Osaka-Nippombashi",
      "category": "entertainment",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "hello-sushi",
      "name": "Hello Sushi",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-10"
      ]
    },
    {
      "id": "kintetsu-nara-station",
      "name": "Kintetsu-Nara Station",
      "category": "transit",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 2,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "mount-wakakusa",
      "name": "Mount Wakakusa",
      "category": "attraction",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "mizuya-chaya",
      "name": "Mizuya Chaya",
      "category": "food",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "kasuga-taisha",
      "name": "Kasugataisha Shrine",
      "category": "attraction",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "nakatanidou",
      "name": "Nakatanidou",
      "category": "food",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "ukimido",
      "name": "Ukimido Pavilion",
      "category": "attraction",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "nandaimon",
      "name": "Nandaimon Gate",
      "category": "attraction",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "en-fleur",
      "name": "en fleur",
      "category": "shopping",
      "city": "Nara",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-11"
      ]
    },
    {
      "id": "number-kuma",
      "name": "Number Kuma",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-12"
      ]
    },
    {
      "id": "kinoshita-building",
      "name": "木下ビル",
      "category": "hotel",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 6,
      "itineraryDates": [
        "2026-12-12",
        "2026-12-13",
        "2026-12-14",
        "2026-12-15",
        "2026-12-17",
        "2026-12-19"
      ]
    },
    {
      "id": "mandarake-grand-chaos",
      "name": "Mandarake Grand Chaos",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-12"
      ]
    },
    {
      "id": "ebisucho-station",
      "name": "Ebisucho Station",
      "category": "transit",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "sannomiya-station",
      "name": "Sannomiya Station",
      "category": "transit",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "kitano-glass",
      "name": "Kitano Glass Store",
      "category": "shopping",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "couvenir",
      "name": "COUVENIR",
      "category": "shopping",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "beyond-coffee",
      "name": "Beyond Coffee Roasters",
      "category": "food",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "ikuta-shrine",
      "name": "Ikuta Shrine",
      "category": "attraction",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "tor-road-steak-aoyama",
      "name": "Tor Road Steak Aoyama",
      "category": "food",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "sorakuen",
      "name": "Sorakuen Garden",
      "category": "attraction",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "nankinmachi",
      "name": "Nankinmachi",
      "category": "attraction",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "yunyun",
      "name": "Yunyun",
      "category": "food",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "meriken-park",
      "name": "Meriken Park",
      "category": "attraction",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "atoa",
      "name": "átoa aquarium",
      "category": "attraction",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "kobe-port-tower",
      "name": "Kobe Port Tower",
      "category": "attraction",
      "city": "Kobe",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-13"
      ]
    },
    {
      "id": "yuzuya-cafe",
      "name": "Franc et élégant YUZUYA CAFE",
      "category": "food",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "minoh-pottery",
      "name": "箕面焼窯元",
      "category": "shopping",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "saikoji",
      "name": "Shotengu Saikoji",
      "category": "attraction",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "minoh-insectarium",
      "name": "Minoh Park Insectarium",
      "category": "attraction",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "mori-no-ie",
      "name": "ぶぁるとはいむ (森の家)",
      "category": "attraction",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "ochiaidani",
      "name": "落合谷",
      "category": "attraction",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "hototogisu-annex",
      "name": "Kajikasō Annex Hototogisu",
      "category": "attraction",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "minoh-falls",
      "name": "Minoh Falls",
      "category": "attraction",
      "city": "Minoh",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-14"
      ]
    },
    {
      "id": "shitennoji-hayauchi",
      "name": "Shitennoji Hayauchi",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-15"
      ]
    },
    {
      "id": "highway-bus-terminal-umeda",
      "name": "高速ターミナル梅田店",
      "category": "transit",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-15"
      ]
    },
    {
      "id": "cosme-osaka",
      "name": "@cosme OSAKA",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-16"
      ]
    },
    {
      "id": "yakiniku-desse",
      "name": "Kuroge Wagyu & Hormone Yakiniku Desse",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-16"
      ]
    },
    {
      "id": "lucua-osaka",
      "name": "LUCUA Osaka",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-16"
      ]
    },
    {
      "id": "ichiban-kuji-shinsaibashi",
      "name": "一番くじ公式ショップ 心斎橋PARCO店",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "nuunu-osaka",
      "name": "nuunu osaka",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "miyatamenji-kaettekita",
      "name": "Kaettekita Miyatamenji",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "eorzea-cafe",
      "name": "FINAL FANTASY EORZEA CAFE Osaka",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "miyatamenji-higashishinsaibashi",
      "name": "宮田麺児 (Higashishinsaibashi)",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "mokphoto",
      "name": "MokPhoto Selfie Studio",
      "category": "entertainment",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-17"
      ]
    },
    {
      "id": "yurari",
      "name": "Yurari",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-18"
      ]
    },
    {
      "id": "itto-higashishinsaibashi",
      "name": "Itamae-Yakiniku Itto Higashishinsaibashi",
      "category": "food",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-18"
      ]
    },
    {
      "id": "mega-donki-shinsekai",
      "name": "MEGA Don Quijote Shinsekai",
      "category": "shopping",
      "city": "Osaka",
      "part": "part2",
      "source": "wanderlog",
      "links": {},
      "usageCount": 1,
      "itineraryDates": [
        "2026-12-18"
      ]
    }
  ],
  "transit": {
    "notes": [
      "Pass 2 adds structured reference sequences to saved routes.",
      "These are educational/reference directions, not live navigation or guaranteed platform assignments.",
      "Check current operator timetables, service status, platform and station signage on the day of travel."
    ],
    "referenceRoutes": [
      {
        "id": "haruka-kix-kyoto",
        "from": "Kansai International Airport",
        "to": "Kyoto Station",
        "mode": [
          "JR"
        ],
        "duration": "~1h20–1h30",
        "fareJPY": 2200,
        "farePHP": 872,
        "label": "JR HARUKA",
        "steps": [
          {
            "type": "walk",
            "title": "Arrive at Kansai International Airport",
            "detail": "Follow signs to the JR station at Kansai Airport Terminal 1."
          },
          {
            "type": "board",
            "title": "Take the JR HARUKA",
            "detail": "Board the limited express HARUKA toward Kyoto. Use the current platform and service shown by JR on the day."
          },
          {
            "type": "arrive",
            "title": "Arrive at Kyoto Station",
            "detail": "Follow station signs for your onward connection or exit."
          }
        ],
        "lastVerified": "2026-10-06",
        "verification": "Reference sequence; check live operator information on travel day.",
        "walkingNote": "Walking segments are directional only; use current station signage for exact exits."
      },
      {
        "id": "keihan-gion-hirakata",
        "from": "Gion-Shijo",
        "to": "Hirakata-koen",
        "mode": [
          "Keihan"
        ],
        "duration": "~30–40 min",
        "fareJPY": "~370–450",
        "farePHP": "~147–178",
        "label": "KEIHAN",
        "steps": [
          {
            "type": "walk",
            "title": "Walk to Gion-Shijo Station",
            "detail": "Use the Keihan Gion-Shijo station entrance."
          },
          {
            "type": "board",
            "title": "Take the Keihan line",
            "detail": "Board a train toward Hirakata / Osaka-side destinations; confirm the service and stopping pattern on the day."
          },
          {
            "type": "arrive",
            "title": "Arrive at Hirakata-koen Station",
            "detail": "Exit toward Hirakata Park and follow the park signs."
          }
        ],
        "lastVerified": "2026-10-06",
        "verification": "Reference sequence; check live operator information on travel day.",
        "walkingNote": "Walking segments are directional only; use current station signage for exact exits."
      },
      {
        "id": "kyoto-nippombashi",
        "from": "Kyoto Station",
        "to": "Nippombashi",
        "mode": [
          "JR",
          "Osaka Metro"
        ],
        "duration": "~46 min",
        "fareJPY": "~850–1,130",
        "farePHP": "~337–447",
        "label": "JR + METRO",
        "steps": [
          {
            "type": "board",
            "title": "Depart Kyoto Station by JR",
            "detail": "Take the appropriate JR service toward Osaka. Confirm the current service and platform at Kyoto Station."
          },
          {
            "type": "transfer",
            "title": "Transfer in Osaka",
            "detail": "Follow signs for the Osaka Metro connection toward Nippombashi."
          },
          {
            "type": "board",
            "title": "Take Osaka Metro to Nippombashi",
            "detail": "Use the current platform/service shown by Osaka Metro."
          },
          {
            "type": "arrive",
            "title": "Arrive at Nippombashi",
            "detail": "Follow exit signs for your destination."
          }
        ],
        "lastVerified": "2026-10-06",
        "verification": "Reference sequence; check live operator information on travel day.",
        "walkingNote": "Walking segments are directional only; use current station signage for exact exits."
      },
      {
        "id": "nippombashi-usj",
        "from": "Nippombashi",
        "to": "Universal City",
        "mode": [
          "Hanshin",
          "JR"
        ],
        "duration": "~35 min",
        "fareJPY": "~275–385",
        "farePHP": "~109–153",
        "label": "HANSHIN + JR",
        "steps": [
          {
            "type": "board",
            "title": "Depart Nippombashi",
            "detail": "Use the Hanshin connection toward Osaka / Nishikujo."
          },
          {
            "type": "transfer",
            "title": "Transfer toward Universal City",
            "detail": "At the appropriate connection, follow signs for JR Yumesaki Line / Universal City services."
          },
          {
            "type": "board",
            "title": "Take the JR service to Universal City",
            "detail": "Confirm the current service and platform before boarding."
          },
          {
            "type": "arrive",
            "title": "Arrive at Universal City Station",
            "detail": "Follow signs toward Universal Studios Japan."
          }
        ],
        "lastVerified": "2026-10-06",
        "verification": "Reference sequence; check live operator information on travel day.",
        "walkingNote": "Walking segments are directional only; use current station signage for exact exits."
      }
    ],
    "fareReferences": [
      {
        "name": "Kyoto Subway single ride",
        "fareJPY": "¥220–360"
      },
      {
        "name": "Kyoto Subway 1-day pass",
        "fareJPY": "¥800"
      },
      {
        "name": "Kyoto Subway + Bus 1-day pass",
        "fareJPY": "¥1,100"
      },
      {
        "name": "Osaka Metro single ride",
        "fareJPY": "¥190–390"
      },
      {
        "name": "Osaka Metro weekend 1-day pass",
        "fareJPY": "¥620"
      },
      {
        "name": "Osaka Metro weekday 1-day pass",
        "fareJPY": "¥820"
      }
    ]
  },
  "excludedFeatures": [
    "Group meetup system",
    "Group mode / group coordination",
    "Travel journal",
    "Spring-in-Japan guide",
    "Pixel-art collectibles"
  ],
  "plannedFeatures": [
    "Today's Adventure",
    "Complete itinerary",
    "Attraction encyclopedia",
    "Wikipedia and official web links",
    "Point-to-point travel instructions",
    "Interactive Osaka/Kyoto map",
    "Food guide",
    "Trip budget with JPY/PHP",
    "Packing/preparation tools",
    "Japan transit guide",
    "Global search",
    "Dark/light mode",
    "Offline-first PWA"
  ]
};
