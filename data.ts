import { Product, Order } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'zenith-anc',
    name: 'Zenith Wireless ANC Headphones',
    brand: 'SoundCore',
    category: 'Audio',
    price: 349.00,
    rating: 4.8,
    reviewCount: 856,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADDoDW8DaHDLaT-mxGfH5XEh8IHkdra0m9288BCSq08dL2XasgyIJidiI5sL06Vs_KCzHwzjlR8tcv2R8E0nu5tu_3cH8b0cBoD1F4JFcX9-x_0ZXR7Bc5YIIxJ9EvtABq-NEfw-chbBZX62gH-8d58y4sUE6UTs74zRchiPsrSVCl21qPV2hSYWs4iRqlW1d3qQaLjb05U3EPOfNHXkAgst0tTKr7sYcE-MtbphejdB6gqdUCTeQIQ-NfQo3dsDlcSnczD2M_5Hc',
    stock: 112,
    sku: 'AUDI-4421-SL',
    isNew: true,
    colors: ['Midnight Black', 'Arctic Silver', 'Deep Moss'],
    description: 'Experience pure acoustic precision with active noise cancellation, 40-hour battery life, and spatial audio technology designed for the modern professional. Custom-tuned 40mm drivers deliver a wide frequency range with deep, controlled bass and crystalline highs.',
    specs: {
      'Bluetooth Version': '5.3 (LE Audio Ready)',
      'Battery Life': '40 Hours (ANC On)',
      'Charging Port': 'USB-C (Fast Charge)',
      'Driver Size': '40mm Neodymium'
    }
  },
  {
    id: 'smart-hub',
    name: 'Omni-Spatial Smart Hub',
    brand: 'Acoustic Pro',
    category: 'Smart Home',
    price: 599.00,
    rating: 4.9,
    reviewCount: 1200,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAAqcmVzlNSYL4xsp6rsWr4RMk8WlWCNveeY-nGIWdCbOZG1jkwdwIjiXz9j-K4hHW71ADPpt_n0rYc5P0ExIisCtRS55nwMEkFF2h5QsGooB7g3iKCs7UFDJE6HXvIjcGb2SC6s1NZcna8-ZHKtOC2bJUdvyH7Fq6yvi8580-IVQXacWDxBHv0ZmqmAgHuU_4V8HN6J24xa2HpZyL5NTAjgTskYbZctfl0jwxOaVKQ6oiDRSSFCxRr7AmMI53dhj75bp548zIm_dU',
    stock: 32,
    sku: 'SMAR-0012-SL',
    isNew: true,
    description: 'A sleek, modern high-fidelity smart speaker with an aluminum brushed finish. Delivers flawless multi-room resonance and serves as the primary gateway for intelligent household controls.'
  },
  {
    id: 'thermostat',
    name: 'Nexus Smart Thermostat',
    brand: 'HomeLogic',
    category: 'Smart Home',
    price: 229.00,
    rating: 4.7,
    reviewCount: 420,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqApgn_NM6Ws8lsAIeJyT4lNfRDOo8AVYEfC48Se-mdd1Af28kj8yLnet6a3Z-ku_qkMsyLFJARDLrnTjanF1Yr5gukcivgiXBMJiNRlBL0jZCCd5ftJGb2PrrTWlECEQks8T1hWOXlSEO4fSsUVYXw1WW66-VLMhZCVgepHRruq1RajztvayThSFjGVvxRCbF2PVxZzJSSjnKuUKHzCx95Jh_Hm3vSzjpO2Ci0uIu6sNW62uxQkiOBXkZJPfLuNSJsmGk_PmZCfg',
    stock: 45,
    sku: 'SMAR-0251-GL',
    description: 'A minimalist smart thermostat with a circular glass interface showing a glowing temperature display. Uses advanced machine learning to automate climate controls efficiently.'
  },
  {
    id: 'pro-g1-keyboard',
    name: 'Pro-G1 Mechanical Board',
    brand: 'TitanTech',
    category: 'Electronics',
    price: 189.00,
    rating: 4.9,
    reviewCount: 2400,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbRo-3kfBWWxih1FIziNs6k1Kbkcu-5hOdjcvP17cRzOG1Y4_8NbqwggrejTH3FIEHOHfS5X8ksebgVej02fEkfXDtTgboR8mO14PxCBnIalCTL0LpBTXxtqbSIg6pa7NdDJs8GJCsHaSSTNZi5RytJ8wCNCHvPHLFFr7DCdEAM1v17MBiNIkMCWt-mGzApeGgAFhXl6Hsl0NeURD3KilpJgVImtBuYCsgzA__aWFOuq0Q2ipNOd0NxDUsGztuOEq9tUCWTq1Uwjs',
    stock: 14,
    sku: 'TECH-1049-BL',
    description: 'A high-performance gaming keyboard with subtle per-key RGB lighting in shades of deep blue and white. The keys have a matte black finish with high-quality laser etching.'
  },
  {
    id: 'ultraview-34',
    name: 'UltraView 34" Curved Monitor',
    brand: 'VisionPro',
    category: 'Electronics',
    price: 1199.00,
    rating: 4.8,
    reviewCount: 112,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwD8Ac1zV2wozyxZF3GP-vhmkecbhBAYT74qhd46U0r86V9YX6t1d93FUgfNuPUbi7anmRVYMS3IfigDKEXHKjnlcbYyrgSh6-J6fimOP2DvD725RrQ95A7DhzE1gG7_93fOGa1bkw96a5B7OouzuazTcNv4PtlWnWSJ1SrSGJExvzPSyjwzHhAotAsN7EDn3rFvhxXW3YDu9Rpvd-96S8cI0TPrjaSJ7PA3duKkdh0MA8J1ByOBuGvIDykUCpUfGt4qWrvQuNfYQ',
    stock: 5,
    sku: 'DISP-8841-AL',
    description: 'A professional ultra-wide 4K monitor displaying a vibrant digital art landscape. The monitor has ultra-thin bezels and a minimalist silver aluminum stand.'
  },
  {
    id: 'smartwatch',
    name: 'Era Smart Chronograph',
    brand: 'TimeKeep',
    category: 'Smart Home',
    price: 299.00,
    rating: 4.6,
    reviewCount: 340,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClWn0eAkBFyfY45f9-xUrRUXMSdQ7_zF5Ap5WfW-MWoQPYiNZK35jA1z5KZMMeojN2HnuqDihA_yzjKvAefpx5Bsu4mAUNsh9qrfd4_7E-T2-cLIG2O655y0rTaPEM3iFg8jxgTbSVBmG5ul8TLfFKf0sFfri66OoZCz_4brCMi0Pjg5S8Ypfirn9mEtP0xAN9vYCPnWbKQpSwWuieVQMhEI2KHvWbmbTYTIh7txFonkvmjW_bkyXCQ4U7TVziivk8ISO-0EkRvNg',
    stock: 8,
    sku: 'SMAR-4091',
    description: 'An elegant, slim smartwatch with a leather band and a minimalist watch face. Provides full physical logging, email controls, and a high-contrast touch screen.'
  },
  {
    id: 'pro-smartphone',
    name: 'ModernEdge Pro Smartphone',
    brand: 'Acoustic Pro',
    category: 'Electronics',
    price: 999.00,
    rating: 4.0,
    reviewCount: 124,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOV_TGnM_02PjJ3Z5HZf3yb7wnFAjj042KrN7HBynk4CFTpF3-DA-13wlX2tYAGsrXADAJDhVR-zsMQqFUK0PBjh8t0AzhoqfcKk8IkyjCJmQHG8xtsXm5mKYAz6eRQCWKvrLqo_-xY_peWnSBOysru0o4-y_j0Wfa6j_FPDYxHfG5YPWmhNBNKKYWASv0hMt921kXM1nbz3u5LNV7ZAqTACEOOjFTSG_qwU7pavH0h5F-QgxuTVJfigyTz7Z12EzsRUK-g4VJG4k',
    stock: 22,
    sku: 'MOB-8821-SL',
    isBestseller: true,
    description: 'A sleek minimalist silver smartphone with a triple-lens camera system on the back, lying on a white reflective surface.'
  },
  {
    id: 'cloudwalker-shoes',
    name: 'CloudWalker Elite V2',
    brand: 'Fashion',
    category: 'Fashion',
    price: 149.00,
    rating: 5.0,
    reviewCount: 256,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn0-mU-nSIrlxyBOAD083E6aK8sB5S2yzPw8pOf4fwS53ZOtveKtC5lWgUaCupULV3uqq5DCyn5TMVL0DJxYKaYp4jYzmsN8kOA_3PiueA9Zn5BIrdhORV5Y6Dywd5aKuoKKCRIUEypNyllgpUB4iOWveGf-O9N5jVplID1ahm8yWa4mMGih-h5Np0H3Es6uGMtCTDfMI7JTtCdb1_EFJH5Ua9Wi9k4jFwmLpJrkZhqgoL73zE-yMtKB_j1m37RgM7BCPgBdRsurY',
    stock: 35,
    sku: 'FASH-9021-W',
    description: 'Pristine white modern high-performance running sneakers incorporating adaptive ergonomic mesh.'
  },
  {
    id: 'ceramic-brew',
    name: 'Obsidian Ceramic Brew Set',
    brand: 'Home',
    category: 'Home',
    price: 85.00,
    rating: 4.5,
    reviewCount: 82,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZvp3aJ9XZh4e9-K4d7zqV0pynKinbVPFjHSAjMlC6LnKva-JkG4UsnAZ7mwhiBvfr6MjVpjYd8Q3MRtbvv6dfflduzAv5cTBYTHq91tRK2sqP5JyECfFafIZfsco78gtUBNKJmlkKrCe3g5n17vcVSqVDIwlA_-a733WII3pgkzFdJMUwwl9YfoILx-BJo5uK6IwcyOOUN6VAVDlpTAtaWw78HMy7FHSYY7vylyFhfxMRguCMqbKtzi3_rW_FZ1FZmWl4hElRxk0',
    stock: 12,
    sku: 'HOME-1104-BL',
    description: 'A sleek matte black ceramic coffee dripper and matching glass carafe arranged on a light wood kitchen counter.'
  },
  {
    id: 'sonicwave-headphones-std',
    name: 'SonicWave ANC Headphones',
    brand: 'Electronics',
    category: 'Electronics',
    price: 299.00,
    rating: 5.0,
    reviewCount: 310,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeioIvEulHKCs1NgOhw90MZM1irVURjdxrqX6zT8cAzfSGhyMHvYjBh4Gut2xScGp8HrtpF4LNaFebPHzf1HMgurw33MzpFJ1nDlbf38_yv_fR4s--1_nZHE5D4ZRN3TlBBEQyJ_l0SFdqfyIOsvS-W1mRsJbw6MgvuK_yLFDA9ocHsbvLOUgR1bYjwOUl-j6FFYeeQHEkJoX4Ehb1SDBl2qF1ims0br3sBZ7C6aevxthaFkd-jTxt8jn4kWwC0XrUBeHuUHNP128',
    stock: 98,
    sku: 'TECH-1144-NV',
    description: 'Modern noise-canceling over-ear headphones in a deep navy blue finish.'
  },
  {
    id: 'ergopro-chair',
    name: 'ErgoPro Series Chair',
    brand: 'Furniture',
    category: 'Furniture',
    price: 249.99,
    rating: 4.7,
    reviewCount: 198,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoVmIpwm66DS0oLttO9InMBJTOEvOTUwJw4Pw3aSIYcUFDPRc99g51Od2gbNxp0YodsnsVI87n3tFQoAWbtYNx2LdV2PBsJNnIClHHZpoT7SuQpUtMm-nxpGVxitsvKWqWCYXyWsFzu4MFhhkUiX5CQtKyFKbWATuQEgKvLeK0dmmKrjtzPOqeNTfqldlrPolrXdyaTtGmwcVAD-yP8MBBmj4f4PWndd0yGu8kMSEjzM4T4JvHBVNVCbQqmu5RlSIfZyR6vfiOgeY',
    stock: 42,
    sku: 'FURN-0921-BL',
    description: 'A professional high-resolution studio shot of a sleek modern ergonomic desk chair in deep navy blue.'
  },
  {
    id: 'gshift-keyboard',
    name: 'G-Shift Mechanical Keyboard',
    brand: 'Electronics',
    category: 'Electronics',
    price: 129.00,
    rating: 4.4,
    reviewCount: 154,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLafGgPYCya5CwT_AfEanBsuWzbhiyXTj9CQOfcurwIxJ0emWeoNiin2ISAnW6yGpoYYqi9Uwoif_g7bEL2pRZT8F4jt0jPanIuIKuKB0eYKTWV2C-iVO3z3cWVs5uBomNNPNxIMCt82U6mhcBT2yksCjqO3hocd0tN3h2VXIrWdodVvmW8L4GDnCbKYZo_sIWfw1uVEvmh93sUjLCOamkUV9pDPO4HIYYUKIq_E1Dn5_SH8xS-DOh72JmhS2cl8ST2DYouMib1_Q',
    stock: 3,
    sku: 'TECH-8832-RG',
    description: 'A high-performance gaming mechanical keyboard with vibrant RGB backlighting illuminating the keycaps.'
  },
  {
    id: 'luna-lamp',
    name: 'Luna Brass Floor Lamp',
    brand: 'Home Decor',
    category: 'Home Decor',
    price: 189.00,
    rating: 4.6,
    reviewCount: 92,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeaW7wayJzH0ZT973t-e9VbLCzRDYh3sAt_ObsNOSho4FQfLH4TQOz63IfgtzXT_Mp63P-Q952Tedo7f_5ubnKVf9n9-H9ihhP2NHDwXTGzGPBNTobsbC3ECXdgsUUYxQskFnZbuVEUy8ZC9UvS7UuEsVSJYyRZGedruI_S5vQqnvt_vrCmeHO5mPII-P6vcdpsIbU7GsHNkU65no5OPQSqY5VzRDZwXv5lHnrbA9DBMDC4a0ijBBSDNZX8o3j3_97NB5g_3KjNyM',
    stock: 18,
    sku: 'DECO-3301-BR',
    description: 'A modern designer floor lamp with a slender brass body and a minimalist white globe shade.'
  }
];

export const RELATED_PRODUCTS: Product[] = [
  {
    id: 'zenith-pad',
    name: 'Zenith Charging Pad',
    brand: 'Accessories',
    category: 'Accessories',
    price: 49.00,
    rating: 4.8,
    reviewCount: 190,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu9EEqnt_8tfC-p4FRh1GLljFMLstjvFoZaUsGEhNwRoZRwrFuX0UsJi9Jej10tAxI5ZUA0N_mj68RNbAuhc7orCggffr94qGh5nWj917E8nsQ3IcE2Gk9yBj16sC6LxcsmQAM7X8AGBM3yesYvPS-YE7Z34mB6j2N7wfCF6zMTJxT5Uic-gkz264RW0b06QlY2_e4yWoU0lv69jbqATyx8lycovM87n6u1G-llQbkBfvSCrq2Qr-VLcEb8LDs4aN-J_OPvSbWnnI',
    stock: 40,
    sku: 'ACC-1102',
    isNew: true,
    description: 'A sleek minimalist wireless charging pad for headphones and mobile devices in premium slate.'
  },
  {
    id: 'zenith-buds',
    name: 'Zenith Air Pro Buds',
    brand: 'Audio',
    category: 'Audio',
    price: 199.00,
    rating: 4.7,
    reviewCount: 312,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9Q-pUL46u08vru1okBnNlMX7r7VXh-RO-78H_mr8xILtaggjAX3FkgDvggTt-k5WhBbRW4eBcLjRyGW3mXVfPnbaGF2lqgJIo8SGsmyMj6jRIMbRoeIIIC8R4jpAIsgrheRzYvr7ILIhQF3ObjEYL1c1--OSSZrHNOoAKDtNgAgNNTelJKH_Zt5Z9AWjRBG9yVt5AlqFjsBQZbgj3SFTSHVG0irx9dFSEYA_qXk7KbV1TGrfxWeLXNmbvHc8gaDYjJo-pY-Nem3s',
    stock: 25,
    sku: 'AUDI-0012',
    description: 'A pair of premium wireless earbuds in a compact, metallic charging case in Arctic Silver.'
  },
  {
    id: 'audio-stand',
    name: 'Universal Audio Stand',
    brand: 'Accessories',
    category: 'Accessories',
    price: 79.00,
    rating: 4.9,
    reviewCount: 139,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDuHKxWRIy1-kJfJvC9FdjK2VA5zxssC7THFW5S8w9geXGI7TGqbOFUkZ2Ng9KwbmlMLDqM43jVfgsOMU2jdSSxo995ARyPL2W4tR-VQA2uU31Ifz7i0Mvz6282cLY8FhK4Cxa6Cdc8qAq_x249cu4G6iR3ocvnf0a6FCVKYLHZccO0NIIbb-6LfgWlagGEsjQNzf_XLkqrLtgo7Bmqb165gBKqrHId-Zk6LrGzqTNLdzXPGGg9KXMmzB_Wl6aZRWYLKO_WAW7AxQI',
    stock: 14,
    sku: 'ACC-8831',
    description: 'A professional headphone stand made of walnut wood and matte black aluminum.'
  },
  {
    id: 'home-speaker',
    name: 'Zenith Home Speaker',
    brand: 'Audio',
    category: 'Audio',
    price: 299.00,
    rating: 4.8,
    reviewCount: 220,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-q9RhqsHQrdM3LvQUWwNtorXlfiUM_FSrqw4SB5LQGyFWh4M4yfGyFnnSqScOlYOCmQbMT8jDadHh6HzUgEA7kw_9L-DsGBoN5Y-5cpXS6HuWdaRP6M2TmF7UVgMsp2P5gIz8ItYgi_rfPEeu-18Hg6TPMV4ua9iycQyqh62OxjncG5f3A_NemOoPDWa0ae7sX9pD0RZZwpGca_n1SEkctspd7StMu0pcWQvk07UklB3yoCH8mfrQZEaOmE7hH57IKaRp4kuPruI',
    stock: 20,
    sku: 'AUDI-3091',
    description: 'A high-performance Bluetooth speaker with a fabric grill and integrated touch controls on top.'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: '#ORD-7742',
    customerName: 'Sarah Miller',
    customerInitials: 'SM',
    status: 'Shipped',
    total: 1250.00,
    date: '2026-06-20'
  },
  {
    id: '#ORD-7741',
    customerName: 'James Hunter',
    customerInitials: 'JH',
    status: 'Pending',
    total: 450.50,
    date: '2026-06-21'
  },
  {
    id: '#ORD-7740',
    customerName: 'Elena Lopez',
    customerInitials: 'EL',
    status: 'Shipped',
    total: 3120.00,
    date: '2026-06-22'
  },
  {
    id: '#ORD-7739',
    customerName: 'David Kim',
    customerInitials: 'DK',
    status: 'Cancelled',
    total: 89.99,
    date: '2026-06-22'
  }
];
