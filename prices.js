window.LAMPU_SHOP_CONFIG = {
  shopName: "LAMPU LIGHT ITEMS",
  location: "No. 57/3, Gonagaldeniya, Waharaka",
  phone: "0788954970",
  closedWeekdays: [3], // 0=Sun, 1=Mon, 2=Tue, 3=Wed (සෑම බදාදා දිනකම වසා ඇත)
  closedDates: [], // Extra specific closed dates e.g. ["2027-01-15"]
  timeSlots: ["09:00 AM", "11:00 AM", "01:30 PM", "03:30 PM"],

  bikeModels: {
    "N160": {
      drlOptions: [
        { id: "n160_single", nameSi: "තනිපාට DRL එකක්", nameEn: "Single Color DRL", price: 2450, cost: 1250 },
        { id: "n160_rgb_sides", nameSi: "මූණ දෙපැත්ත RGB කිරීම", nameEn: "Face Sides RGB", price: 3950, cost: 1950 },
        { id: "n160_rgb_4line", nameSi: "Line 4කින් RGB කිරීම", nameEn: "4-Line RGB", price: 4500, cost: 2200 },
        { id: "n160_rgb_eyes", nameSi: "ඇස් 2 RGB කිරීම", nameEn: "Dual Eyes RGB", price: 4500, cost: 2200 },
        { id: "n160_eyes_blink", nameSi: "ඇස් 2 නිවි නිවී පත්තු කිරීම", nameEn: "Dual Eyes Blinking", price: 1850, cost: 900 },
        { id: "n160_tail_rgb", nameSi: "Tail light RGB කිරීම", nameEn: "Tail Light RGB", price: 4000, cost: 2000 }
      ],
      extras: [
        { id: "n160_moxi_ds", nameSi: "Moxi flasher සමඟ double signal", nameEn: "Double Signal with Moxi Flasher", price: 1650, cost: 900 }
      ]
    },
    "Hero Xtream": {
      drlOptions: [
        { id: "xt_single", nameSi: "තනිපාට DRL එකක්", nameEn: "Single Color DRL", price: 2450, cost: 1250 },
        { id: "xt_double", nameSi: "පාට 2 DRL එකක්", nameEn: "Double Color DRL", price: 2750, cost: 1400 },
        { id: "xt_rgb_sides", nameSi: "මූණ දෙපැත්ත RGB කිරීම", nameEn: "Face Sides RGB", price: 3950, cost: 1950 },
        { id: "xt_rgb_inside", nameSi: "Headlight ඇතුලෙන් RGB කිරීම", nameEn: "Inside Headlight RGB", price: 4500, cost: 2200 },
        { id: "xt_rgb_eyes", nameSi: "ඇස් 2 RGB කිරීම", nameEn: "Dual Eyes RGB", price: 4500, cost: 2200 },
        { id: "xt_eyes_blink", nameSi: "ඇස් 2 නිවි නිවී පත්තු කිරීම", nameEn: "Dual Eyes Blinking", price: 1850, cost: 900 }
      ],
      extras: []
    },
    "Hero Hunk 160 R": {
      drlOptions: [
        { id: "hk_single", nameSi: "තනිපාට DRL එකක්", nameEn: "Single Color DRL", price: 2450, cost: 1250 },
        { id: "hk_double", nameSi: "පාට 2 DRL එකක්", nameEn: "Double Color DRL", price: 2750, cost: 1400 },
        { id: "hk_rgb_sides", nameSi: "මූණ දෙපැත්ත RGB කිරීම", nameEn: "Face Sides RGB", price: 3950, cost: 1950 },
        { id: "hk_rgb_inside", nameSi: "Headlight ඇතුලෙන් RGB කිරීම", nameEn: "Inside Headlight RGB", price: 4500, cost: 2200 },
        { id: "hk_rgb_eyes", nameSi: "ඇස් 2 RGB කිරීම", nameEn: "Dual Eyes RGB", price: 4500, cost: 2200 },
        { id: "hk_eyes_blink", nameSi: "ඇස් 2 නිවි නිවී පත්තු කිරීම", nameEn: "Dual Eyes Blinking", price: 1850, cost: 900 }
      ],
      extras: []
    },
    "Pulsar NS200 BS3 / BS4": {
      drlOptions: [
        { id: "ns34_2stripe", nameSi: "2 Stripe DRL (Single Color)", nameEn: "2 Stripe DRL (Single Color)", price: 2650, cost: 1250 },
        { id: "ns34_4stripe", nameSi: "4 Stripe DRL (Double Color)", nameEn: "4 Stripe DRL (Double Color)", price: 3250, cost: 1550 },
        { id: "ns34_rgb", nameSi: "NS200 BS4 RGB DRL (App Control)", nameEn: "NS200 BS4 RGB DRL (App Control)", price: 3950, cost: 1950 },
        { id: "ns34_tail_rgb", nameSi: "Tail light RGB කිරීම", nameEn: "Tail Light RGB", price: 4000, cost: 2000 }
      ],
      extras: []
    },
    "Pulsar NS200 BS6 / BS7": {
      drlOptions: [
        { id: "ns67_rgb", nameSi: "NS200 BS7 RGB DRL (App Control)", nameEn: "NS200 BS7 RGB DRL (App Control)", price: 4250, cost: 2100 },
        { id: "ns67_tail_rgb", nameSi: "Tail light RGB කිරීම", nameEn: "Tail Light RGB", price: 4000, cost: 2000 },
        { id: "ns67_eyes_blink", nameSi: "ඇස් 2 නිවි නිවී පත්තු කිරීම", nameEn: "Dual Eyes Blinking", price: 1850, cost: 900 }
      ],
      extras: [
        { id: "ns67_moxi_ds", nameSi: "Moxi flasher සමඟ double signal", nameEn: "Double Signal with Moxi Flasher", price: 1650, cost: 900 }
      ]
    },
    "CT100 / Platina": {
      drlOptions: [
        { id: "ct_2stripe", nameSi: "2 Stripe DRL (Single Color)", nameEn: "2 Stripe DRL (Single Color)", price: 2250, cost: 1250 },
        { id: "ct_4stripe", nameSi: "4 Stripe DRL (Double Color)", nameEn: "4 Stripe DRL (Double Color)", price: 2750, cost: 1450 },
        { id: "ct_6stripe", nameSi: "6 Stripe DRL (Triple Color)", nameEn: "6 Stripe DRL (Triple Color)", price: 3200, cost: 1650 },
        { id: "ct_rgb", nameSi: "RGB DRL (App Control)", nameEn: "RGB DRL (App Control)", price: 3750, cost: 1950 }
      ],
      extras: []
    },
    "Yamaha FZ V1 / V2": {
      drlOptions: [
        { id: "fz_2stripe", nameSi: "2 Stripe Out (Single Color)", nameEn: "2 Stripe Out (Single Color)", price: 2000, cost: 1250 },
        { id: "fz_rgb", nameSi: "RGB DRL (App Control)", nameEn: "RGB DRL (App Control)", price: 3500, cost: 1850 }
      ],
      extras: []
    },
    "Pulsar 135 / 150 / 180": {
      drlOptions: [
        { id: "p150_2stripe", nameSi: "2 Stripe (Single Color)", nameEn: "2 Stripe (Single Color)", price: 2650, cost: 1250 },
        { id: "p150_4stripe", nameSi: "4 Stripe (Double Color)", nameEn: "4 Stripe (Double Color)", price: 3200, cost: 1550 },
        { id: "p150_rgb", nameSi: "RGB DRL (App Control)", nameEn: "RGB DRL (App Control)", price: 4500, cost: 2200 }
      ],
      extras: []
    },
    "Discovery (All Models)": {
      drlOptions: [
        { id: "disc_2stripe", nameSi: "2 Stripe DRL (Single Color)", nameEn: "2 Stripe DRL (Single Color)", price: 2350, cost: 1250 },
        { id: "disc_4stripe", nameSi: "4 Stripe DRL (Double Color)", nameEn: "4 Stripe DRL (Double Color)", price: 2850, cost: 1450 },
        { id: "disc_rgb", nameSi: "Discovery RGB DRL (App Control)", nameEn: "Discovery RGB DRL (App Control)", price: 4250, cost: 2100 }
      ],
      extras: []
    },
    "Honda DIO": {
      drlOptions: [
        { id: "dio_2stripe", nameSi: "2 Stripe DRL (Single Color)", nameEn: "2 Stripe DRL (Single Color)", price: 2450, cost: 1250 },
        { id: "dio_4stripe", nameSi: "4 Stripe DRL (Double Color)", nameEn: "4 Stripe DRL (Double Color)", price: 3000, cost: 1500 },
        { id: "dio_rgb", nameSi: "Honda DIO RGB DRL (App Control)", nameEn: "Honda DIO RGB DRL (App Control)", price: 4500, cost: 2200 }
      ],
      extras: []
    }
  },

  wiringServices: [
    { id: "double_signal", nameSi: "Double Signal සවි කිරීම", nameEn: "Double Signal Wiring", price: 300, cost: 100 },
    { id: "onlight_off", nameSi: "Onlight OFF කිරීම", nameEn: "Onlight OFF Wiring", price: 600, cost: 100 },
    { id: "magneto_onlight", nameSi: "Magneto Onlight (AC / DC)", nameEn: "Magneto Onlight (AC / DC)", price: 750, cost: 100 },
    { id: "moxi_ds", nameSi: "Double Signal with MOXI Flasher", nameEn: "Double Signal with MOXI", price: 1650, cost: 900 },
    { id: "moxi_park", nameSi: "Parking Light Blinking Mode with MOXI", nameEn: "Parking Blink with MOXI", price: 1650, cost: 900 },
    { id: "box_headlight", nameSi: "Box Head Light සවි කිරීම (Light + Bracket)", nameEn: "Box Head Light Fixing", price: 3800, cost: 2200 },
    { id: "jet_normal", nameSi: "Normal Jet Light සවි කිරීම", nameEn: "Normal Jet Light Fixing", price: 1350, cost: 550 },
    { id: "jet_wp", nameSi: "Waterproof Jet Light සවි කිරීම", nameEn: "Waterproof Jet Light Fixing", price: 1950, cost: 1000 }
  ],

  switches: [
    { id: "sw_normal", nameSi: "Normal Switch", nameEn: "Normal Handle Switch", price: 250, cost: 150 },
    { id: "sw_wp", nameSi: "Waterproof Switch", nameEn: "Waterproof Light Switch", price: 800, cost: 450 },
    { id: "sw_metal", nameSi: "Metal Switch", nameEn: "Metal Switch", price: 1100, cost: 700 }
  ],

  sockets: [
    { id: "sk_2pin", nameSi: "2 Pin Socket", nameEn: "2 Pin Socket", price: 300, cost: 170 },
    { id: "sk_3pin", nameSi: "3 Pin Socket", nameEn: "3 Pin Socket", price: 350, cost: 200 },
    { id: "sk_4pin", nameSi: "4 Pin Socket", nameEn: "4 Pin Socket", price: 400, cost: 250 }
  ]
};
