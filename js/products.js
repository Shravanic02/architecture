(function () {
  'use strict';

  var PRODUCTS = [
    {
      id: 'vf-01',
      slug: 'solis-alabaster-table-lamp',
      sku: 'VF-LGT-101',
      name: 'Solis Alabaster Table Lamp',
      brand: 'Atelier Lumière',
      category: 'Lighting',
      price: 420,
      originalPrice: 495,
      discountPercent: 15,
      rating: 4.9,
      reviewCount: 48,
      inStock: true,
      isTrending: true,
      isBestSeller: true,
      isNew: false,
      badge: 'Save 15%',
      shortDescription:
        'Hand-turned Spanish alabaster column paired with brushed dark bronze hardware and Belgian linen shade.',
      description:
        'Carved from solid Aragón alabaster, the Solis Table Lamp diffuses a warm, ambient glow through natural mineral veining. Finished with hand-patinated dark bronze hardware and an oatmeal Belgian linen drum shade with an inline brass rotary dimmer.',
      images: [
        '/assets/images/prod_alabaster_lamp_1795262205841.jpg',
        '/assets/images/promo_atelier_lighting_1795262205563.jpg',
        '/assets/images/hero_architectural_living_1795262206907.jpg'
      ],
      colors: [
        { name: 'Raw Alabaster / Bronze', hex: '#E8E3D9' },
        { name: 'Smoked Travertine', hex: '#9E9689' }
      ],
      sizes: ['Table (48 cm)', 'Credenza (62 cm)'],
      specs: [
        { label: 'Dimensions', value: 'Ø 32 cm × H 48 cm' },
        { label: 'Light Source', value: 'E26 LED 2700K dimmable (included)' },
        { label: 'Cord Length', value: '2.2 m woven linen cord with brass dimmer' },
        { label: 'Weight', value: '4.4 kg' }
      ],
      materials: 'Solid Spanish Aragón alabaster, hand-patinated bronze, 100% Belgian flax drum shade.',
      features: [
        'Stepless solid brass rotary dimmer switch',
        'Unique natural stone veining on every base',
        'UL & CE certified wiring for global voltage compatibility'
      ],
      shippingInfo: 'Complimentary insured courier delivery on orders over $150. Dispatches within 2 business days.',
      returnPolicy: '30-day studio trial with complimentary return collection in original packaging.'
    },
    {
      id: 'vf-02',
      slug: 'kuro-speckled-stoneware-amphora',
      sku: 'VF-CER-204',
      name: 'Kuro Speckled Stoneware Amphora',
      brand: 'Nordic Kiln',
      category: 'Ceramics',
      price: 165,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.8,
      reviewCount: 34,
      inStock: true,
      isTrending: true,
      isBestSeller: true,
      isNew: true,
      badge: 'New Arrival',
      shortDescription:
        'Wheel-thrown black iron stoneware vessel with unglazed mineral exterior and waterproof interior.',
      description:
        'Thrown by hand in small batches using iron-rich Danish stoneware clay, the Kuro Amphora celebrates raw mineral texture and quiet asymmetry. The exterior remains unglazed to reveal fine manganese speckles, while the interior is sealed with clear vitreous glaze.',
      images: [
        '/assets/images/prod_stoneware_vase_1795262206181.jpg',
        '/assets/images/about_craft_studio_1795262206371.jpg'
      ],
      colors: [
        { name: 'Iron Charcoal', hex: '#2B2A28' },
        { name: 'Warm Chalk', hex: '#DDD8CE' }
      ],
      sizes: ['Medium (26 cm)', 'Tall (36 cm)'],
      specs: [
        { label: 'Dimensions', value: 'Ø 19 cm × H 26 cm' },
        { label: 'Firing Temp', value: '1,260°C reduction kiln' },
        { label: 'Weight', value: '1.85 kg' },
        { label: 'Origin', value: 'Bornholm, Denmark' }
      ],
      materials: 'High-fired iron stoneware clay with food-safe clear interior glaze.',
      features: [
        '100% watertight for fresh botanical stems',
        'Weighted base prevents tipping with tall branches',
        'Hand-stamped maker mark on foot ring'
      ],
      shippingInfo: 'Double-boxed recycled pulp cradling. Dispatches within 24 hours.',
      returnPolicy: '30-day returns on unused ceramic pieces.'
    },
    {
      id: 'vf-03',
      slug: 'nordhavn-white-oak-lounge-chair',
      sku: 'VF-FRN-301',
      name: 'Nordhavn White Oak Lounge Chair',
      brand: 'Veld Studio',
      category: 'Furniture',
      price: 1280,
      originalPrice: 1450,
      discountPercent: 12,
      rating: 5.0,
      reviewCount: 27,
      inStock: true,
      isTrending: true,
      isBestSeller: true,
      isNew: false,
      badge: 'Save 12%',
      shortDescription:
        'Mortise-and-tenon FSC European white oak frame with heavyweight Belgian flax cushions.',
      description:
        'Designed around a relaxed 102-degree architectural pitch, the Nordhavn Lounge Chair pairs hand-rubbed European white oak joinery with deep pocket-spring cushions upholstered in Belgian flax linen. Zip-off covers simplify seasonal care.',
      images: [
        '/assets/images/prod_oak_lounge_chair_1795262207819.jpg',
        '/assets/images/hero_architectural_living_1795262206907.jpg'
      ],
      colors: [
        { name: 'Natural Oak / Flax', hex: '#C6B092' },
        { name: 'Smoked Oak / Slate', hex: '#4A433D' }
      ],
      sizes: ['Standard Lounge'],
      specs: [
        { label: 'Dimensions', value: 'W 74 cm × D 81 cm × H 76 cm' },
        { label: 'Seat Height', value: '41 cm' },
        { label: 'Weight', value: '19.4 kg' },
        { label: 'Joinery', value: 'Traditional mortise-and-tenon' }
      ],
      materials: 'FSC-certified European white oak, natural soap finish, 520 gsm Belgian linen.',
      features: [
        'Removable, dry-cleanable linen cushion covers',
        'Zero exposed metal fasteners',
        'Crafted for residential and boutique hospitality lounges'
      ],
      shippingInfo: 'Complimentary white-glove delivery included on all seating.',
      returnPolicy: '30-day home trial with scheduled freight pickup.'
    },
    {
      id: 'vf-04',
      slug: 'gotland-undyed-merino-throw',
      sku: 'VF-TXT-402',
      name: 'Gotland Undyed Merino Throw',
      brand: 'Form Loom',
      category: 'Textiles',
      price: 210,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.9,
      reviewCount: 61,
      inStock: true,
      isTrending: true,
      isBestSeller: true,
      isNew: false,
      badge: 'Best Seller',
      shortDescription:
        'Heavyweight herringbone throw loomed from undyed Gotland and merino wool with hand-twisted fringe.',
      description:
        'Woven on heritage shuttle looms using undyed natural wool fibers sorted strictly by fleece shade. The generous 680 gsm herringbone weave delivers substantial warmth without bulk, finished with hand-knotted fringe.',
      images: [
        '/assets/images/prod_merino_throw_1795262207637.jpg',
        '/assets/images/prod_linen_table_runner_1795262205613.jpg'
      ],
      colors: [
        { name: 'Oatmeal Fleece', hex: '#D6CEC2' },
        { name: 'Heather Grey', hex: '#8F8D88' }
      ],
      sizes: ['140 × 200 cm', '160 × 220 cm'],
      specs: [
        { label: 'Dimensions', value: '140 cm × 200 cm' },
        { label: 'Density', value: '680 gsm heavyweight weave' },
        { label: 'Origin', value: 'Loomed in Lithuania' },
        { label: 'Care', value: 'Air outdoors or dry clean gently' }
      ],
      materials: '75% New Zealand merino wool, 25% Scandinavian Gotland wool. Zero synthetic dyes.',
      features: [
        'Naturally hypoallergenic and odor-resistant',
        'Presented in a reusable organic cotton dust bag',
        'Rich three-dimensional herringbone texture'
      ],
      shippingInfo: 'Free express shipping on orders over $150.',
      returnPolicy: '30-day complimentary returns.'
    },
    {
      id: 'vf-05',
      slug: 'tivoli-silver-travertine-bowl',
      sku: 'VF-CER-209',
      name: 'Tivoli Silver Travertine Bowl',
      brand: 'Veld Studio',
      category: 'Ceramics',
      price: 195,
      originalPrice: 230,
      discountPercent: 15,
      rating: 4.7,
      reviewCount: 29,
      inStock: true,
      isTrending: true,
      isBestSeller: false,
      isNew: true,
      badge: 'Save 15%',
      shortDescription:
        'Lathe-turned Italian silver travertine pedestal centerpiece with honed matte finish.',
      description:
        'Milled from a solid block of Tivoli silver travertine, every bowl displays distinct geological strata and open mineral pores. Designed to anchor dining tables, entry consoles, or kitchen islands.',
      images: [
        '/assets/images/prod_travertine_bowl_1795262206018.jpg',
        '/assets/images/hero_architectural_living_1795262206907.jpg'
      ],
      colors: [
        { name: 'Silver Travertine', hex: '#A9A69E' },
        { name: 'Roman Cream', hex: '#D4CBB8' }
      ],
      sizes: ['28 cm Diameter', '34 cm Diameter'],
      specs: [
        { label: 'Dimensions', value: 'Ø 28 cm × H 14.5 cm' },
        { label: 'Material', value: 'Solid Italian silver travertine' },
        { label: 'Weight', value: '3.6 kg' },
        { label: 'Finish', value: 'Honed matte open-pore' }
      ],
      materials: 'Quarried and lathe-turned Italian silver travertine with recessed felt foot ring.',
      features: [
        'Architectural pedestal profile elevates fruit or dry sculptural objects',
        'Protective natural felt base prevents surface scratches',
        'One-of-a-kind mineral banding'
      ],
      shippingInfo: 'Ships in custom molded pulp insert within 48 hours.',
      returnPolicy: '30-day returns.'
    },
    {
      id: 'vf-06',
      slug: 'lyse-smoked-glass-carafe-set',
      sku: 'VF-TBL-501',
      name: 'Lyse Smoked Glass Carafe & Tumblers',
      brand: 'Nordic Kiln',
      category: 'Tableware',
      price: 118,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.8,
      reviewCount: 42,
      inStock: true,
      isTrending: false,
      isBestSeller: true,
      isNew: true,
      badge: 'New Arrival',
      shortDescription:
        'Mouth-blown smoked borosilicate carafe with solid oak stopper and two matching tumblers.',
      description:
        'Crafted from thermal-shock-resistant smoked borosilicate glass, the Lyse Carafe Set pairs clean cylindrical silhouettes with a hand-turned solid oak and natural cork stopper.',
      images: [
        '/assets/images/prod_glass_carafe_1795262206341.jpg',
        '/assets/images/cat_tableware_editorial_1795262552784.jpg'
      ],
      colors: [
        { name: 'Smoked Quartz', hex: '#5D6263' },
        { name: 'Clear Crystal', hex: '#DDE2E3' }
      ],
      sizes: ['1.1 L Set (3 pcs)'],
      specs: [
        { label: 'Carafe Capacity', value: '1,100 ml (H 24 cm)' },
        { label: 'Tumblers', value: '2 × 310 ml' },
        { label: 'Glass Type', value: 'Lead-free borosilicate' },
        { label: 'Care', value: 'Glass dishwasher safe' }
      ],
      materials: 'Mouth-blown borosilicate glass, European white oak, natural Portuguese cork.',
      features: [
        'Safe for both iced infusions and hot pour-over service',
        'Precision-ground rim for drip-free pouring',
        'Tumblers stack neatly onto carafe neck'
      ],
      shippingInfo: 'Dispatches within 24 hours.',
      returnPolicy: '30-day returns.'
    },
    {
      id: 'vf-07',
      slug: 'sora-matte-slate-espresso-quartet',
      sku: 'VF-TBL-508',
      name: 'Sora Matte Slate Espresso Quartet',
      brand: 'Nordic Kiln',
      category: 'Tableware',
      price: 135,
      originalPrice: 155,
      discountPercent: 13,
      rating: 4.9,
      reviewCount: 53,
      inStock: true,
      isTrending: true,
      isBestSeller: true,
      isNew: false,
      badge: 'Save 13%',
      shortDescription:
        'Set of four velvety matte slate porcelain espresso cups and architectural saucers.',
      description:
        'High-density porcelain finished in a satin-matte slate glaze that retains thermal warmth while feeling soft in hand. Thick walls maintain crema temperature and stack compactly on open shelving.',
      images: [
        '/assets/images/prod_ceramic_espresso_set_1795262206348.jpg',
        '/assets/images/cat_tableware_editorial_1795262552784.jpg'
      ],
      colors: [
        { name: 'Matte Slate', hex: '#4C5154' },
        { name: 'Raw Bone', hex: '#EAE6DF' }
      ],
      sizes: ['90 ml Espresso (Set of 4)', '180 ml Cortado (Set of 4)'],
      specs: [
        { label: 'Cup Capacity', value: '90 ml × 4 cups + 4 saucers' },
        { label: 'Material', value: 'Vitrified porcelain stoneware' },
        { label: 'Care', value: 'Dishwasher and microwave safe' }
      ],
      materials: 'High-fired vitrified stoneware porcelain with satin mineral glaze.',
      features: [
        'Scratch-resistant matte glaze',
        'Ergonomic flared lip for tasting clarity',
        'Stackable saucer geometry'
      ],
      shippingInfo: 'Dispatches within 24 hours.',
      returnPolicy: '30-day returns.'
    },
    {
      id: 'vf-08',
      slug: 'flanders-washed-linen-runner',
      sku: 'VF-TXT-411',
      name: 'Flanders Washed Linen Table Runner',
      brand: 'Form Loom',
      category: 'Textiles',
      price: 94,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.7,
      reviewCount: 21,
      inStock: true,
      isTrending: false,
      isBestSeller: false,
      isNew: true,
      badge: 'New Arrival',
      shortDescription:
        'Stone-washed Belgian flax linen table runner with understated micro-fringed ends.',
      description:
        'Woven from long-staple West Flanders flax and enzyme-washed for immediate drape and softness. Subtle tonal variation across the slate weave complements natural timber and stone dining surfaces.',
      images: [
        '/assets/images/prod_linen_table_runner_1795262205613.jpg',
        '/assets/images/cat_tableware_editorial_1795262552784.jpg'
      ],
      colors: [
        { name: 'Mineral Slate', hex: '#7A8284' },
        { name: 'Undyed Flax', hex: '#C7BDAE' }
      ],
      sizes: ['45 × 240 cm', '45 × 300 cm'],
      specs: [
        { label: 'Dimensions', value: '45 cm × 240 cm' },
        { label: 'Weight', value: '260 gsm Belgian flax' },
        { label: 'Certification', value: 'OEKO-TEX Standard 100' }
      ],
      materials: '100% long-staple West Flanders Belgian flax linen.',
      features: [
        'Pre-washed for relaxed architectural drape',
        'Softens progressively with each wash',
        'Plastic-free linen ribbon packaging'
      ],
      shippingInfo: 'Ships within 24 hours.',
      returnPolicy: '30-day returns.'
    },
    {
      id: 'vf-09',
      slug: 'kanso-brushed-brass-incense-holder',
      sku: 'VF-TBL-519',
      name: 'Kanso Brushed Brass Incense Burner',
      brand: 'Veld Studio',
      category: 'Tableware',
      price: 88,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.9,
      reviewCount: 39,
      inStock: true,
      isTrending: true,
      isBestSeller: false,
      isNew: true,
      badge: 'New Arrival',
      shortDescription:
        'Machined solid unlacquered brass incense monolith seated within a matte charcoal stoneware tray.',
      description:
        'Precision-milled from solid C360 architectural brass and paired with a shallow stoneware ash catch, the Kanso Incense Burner develops a rich patina over years of ritual use.',
      images: [
        '/assets/images/prod_brass_incense_holder_1795262551722.jpg',
        '/assets/images/prod_stoneware_vase_1795262206181.jpg'
      ],
      colors: [
        { name: 'Brushed Brass / Charcoal', hex: '#B89B64' }
      ],
      sizes: ['14 × 14 cm'],
      specs: [
        { label: 'Dimensions', value: '14 cm × 14 cm × H 3.2 cm' },
        { label: 'Materials', value: 'Solid brushed brass, matte stoneware' },
        { label: 'Compatibility', value: 'Fits standard 2 mm & 3 mm incense sticks' }
      ],
      materials: 'Unlacquered solid brass pillar, high-fired black stoneware ash dish.',
      features: [
        'Removable brass pillar for effortless ash disposal',
        'Develops warm living patina with age',
        'Includes 10 Hinoki cedar incense sticks'
      ],
      shippingInfo: 'Ships within 24 hours.',
      returnPolicy: '30-day returns.'
    },
    {
      id: 'vf-10',
      slug: 'monolith-travertine-coffee-table',
      sku: 'VF-FRN-309',
      name: 'Monolith Travertine Coffee Table',
      brand: 'Veld Studio',
      category: 'Furniture',
      price: 1890,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.9,
      reviewCount: 16,
      inStock: true,
      isTrending: false,
      isBestSeller: false,
      isNew: true,
      badge: 'Made to Order',
      shortDescription:
        'Organic low-profile carved Roman travertine coffee table with interlocking three-pillar base.',
      description:
        'Sculpted with gentle radius edges and an asymmetrical architectural silhouette, the Monolith Coffee Table balances substantial geological weight with serene visual lightness.',
      images: [
        '/assets/images/hero_architectural_living_1795262206907.jpg',
        '/assets/images/prod_travertine_bowl_1795262206018.jpg'
      ],
      colors: [
        { name: 'Honed Roman Travertine', hex: '#D8CFC0' }
      ],
      sizes: ['120 × 85 cm', '145 × 95 cm'],
      specs: [
        { label: 'Dimensions', value: 'L 120 cm × W 85 cm × H 33 cm' },
        { label: 'Weight', value: '68 kg' },
        { label: 'Finish', value: 'Matte penetrating stone sealer' }
      ],
      materials: 'Solid Italian Roman travertine with concealed steel dowel alignment.',
      features: [
        'Interlocking three-column stability',
        'Sealed against everyday coffee and wine rings',
        'Includes white-glove placement'
      ],
      shippingInfo: 'Scheduled white-glove placement included.',
      returnPolicy: '30-day studio return policy.'
    },
    {
      id: 'vf-11',
      slug: 'atelier-carved-alabaster-lamp-pair',
      sku: 'VF-LGT-120',
      name: 'Atelier Carved Alabaster Lamp Pair',
      brand: 'Atelier Lumière',
      category: 'Lighting',
      price: 760,
      originalPrice: 950,
      discountPercent: 20,
      rating: 4.9,
      reviewCount: 31,
      inStock: true,
      isTrending: true,
      isBestSeller: true,
      isNew: false,
      badge: 'Save 20%',
      shortDescription:
        'Matched pair of hand-chiseled alabaster console lamps with brushed brass collars and warm linen shades.',
      description:
        'Curated as a symmetrical pair for dining consoles, credenzas, or bedside tables. Each stone cylinder features subtle hand-chiseled faceting that catches grazing evening light.',
      images: [
        '/assets/images/promo_atelier_lighting_1795262205563.jpg',
        '/assets/images/prod_alabaster_lamp_1795262205841.jpg'
      ],
      colors: [
        { name: 'Chiseled Alabaster / Brass', hex: '#E5DFD3' }
      ],
      sizes: ['Matched Pair (2 × 54 cm)'],
      specs: [
        { label: 'Dimensions (each)', value: 'Ø 30 cm × H 54 cm' },
        { label: 'Bulbs', value: '2 × E26 warm 2700K LED included' },
        { label: 'Weight (pair)', value: '9.2 kg' }
      ],
      materials: 'Chiseled Spanish alabaster, unlacquered brass, warm Belgian linen.',
      features: [
        'Matched stone blocks cut from the same quarry vein',
        '20% set savings versus individual lamp purchase',
        'Inline rotary brass dimmers on both cords'
      ],
      shippingInfo: 'Complimentary express insured shipping.',
      returnPolicy: '30-day returns.'
    },
    {
      id: 'vf-12',
      slug: 'brussel-smoked-oak-low-credenza',
      sku: 'VF-FRN-318',
      name: 'Brussel Smoked Oak Low Credenza',
      brand: 'Veld Studio',
      category: 'Furniture',
      price: 2450,
      originalPrice: null,
      discountPercent: 0,
      rating: 4.9,
      reviewCount: 14,
      inStock: false,
      isTrending: false,
      isBestSeller: false,
      isNew: true,
      badge: 'Backorder',
      shortDescription:
        'Architectural low-slung credenza in brushed fumed European oak with concealed cable routing.',
      description:
        'Crafted with mitered solid-oak waterfall flanks and soft-close cabinetry. Engineered for living rooms, dining storage, or discreet audio-visual installations.',
      images: [
        '/assets/images/about_showroom_space_1795262552090.jpg',
        '/assets/images/promo_atelier_lighting_1795262205563.jpg'
      ],
      colors: [
        { name: 'Fumed Dark Oak', hex: '#38302A' },
        { name: 'Natural White Oak', hex: '#C6B092' }
      ],
      sizes: ['180 cm Width', '220 cm Width'],
      specs: [
        { label: 'Dimensions', value: 'W 180 cm × D 46 cm × H 56 cm' },
        { label: 'Material', value: 'Brushed fumed European oak' },
        { label: 'Lead Time', value: 'Restocking in 3 weeks' }
      ],
      materials: 'FSC fumed European oak, soft-close Blum hardware, solid brass pulls.',
      features: [
        'Ventilated acoustic rear panel for audio hardware',
        '3 adjustable interior solid oak shelves',
        'Leveling concealed brass floor glides'
      ],
      shippingInfo: 'White-glove delivery upon restock.',
      returnPolicy: '30-day studio trial.'
    }
  ];

  var CATEGORIES = [
    {
      name: 'Lighting',
      subtitle: 'Carved alabaster & bronze',
      image: '/assets/images/prod_alabaster_lamp_1795262205841.jpg',
      count: 2
    },
    {
      name: 'Ceramics',
      subtitle: 'Stoneware & travertine',
      image: '/assets/images/prod_stoneware_vase_1795262206181.jpg',
      count: 2
    },
    {
      name: 'Furniture',
      subtitle: 'White oak & sculpted stone',
      image: '/assets/images/prod_oak_lounge_chair_1795262207819.jpg',
      count: 3
    },
    {
      name: 'Textiles',
      subtitle: 'Undyed merino & flax',
      image: '/assets/images/prod_merino_throw_1795262207637.jpg',
      count: 2
    },
    {
      name: 'Tableware',
      subtitle: 'Glass, porcelain & brass',
      image: '/assets/images/cat_tableware_editorial_1795262552784.jpg',
      count: 3
    }
  ];

  var BRANDS = ['Veld Studio', 'Nordic Kiln', 'Atelier Lumière', 'Form Loom'];

  var PROMO_CODES = {
    ATELIER10: { rate: 0.1, label: 'ATELIER10 (10% Off)' },
    VELD15: { rate: 0.15, label: 'VELD15 (15% Off)' }
  };

  var INITIAL_REVIEWS = [
    {
      id: 'rev-1',
      productId: 'vf-01',
      author: 'Clara Lindqvist',
      location: 'Brooklyn, NY',
      rating: 5,
      title: 'Warm architectural presence even when switched off',
      comment:
        'The veining in the alabaster is genuinely remarkable. The rotary brass dimmer glides smoothly and the linen shade casts a serene evening glow.',
      date: 'October 14, 2026'
    },
    {
      id: 'rev-2',
      productId: 'vf-01',
      author: 'Marcus Vance',
      location: 'San Francisco, CA',
      rating: 5,
      title: 'Substantial weight and museum-grade hardware',
      comment:
        'Placed two on our smoked oak sideboard. The bronze patina has zero glossiness and feels timeless.',
      date: 'September 28, 2026'
    },
    {
      id: 'rev-3',
      productId: 'vf-02',
      author: 'Elena Rostova',
      location: 'Chicago, IL',
      rating: 5,
      title: 'True tactile stoneware',
      comment:
        'You can feel the wheel ridges and mineral grit in the clay. Holds tall olive branches securely without tipping.',
      date: 'October 04, 2026'
    },
    {
      id: 'rev-4',
      productId: 'vf-03',
      author: 'Julian Mercer',
      location: 'Seattle, WA',
      rating: 5,
      title: 'Effortless comfort and impeccable joinery',
      comment:
        'The 102-degree pitch is ideal for reading and the heavyweight Belgian linen holds its architectural line cleanly.',
      date: 'November 02, 2026'
    }
  ];

  var TESTIMONIALS = [
    {
      quote:
        'We specified Veld & Form alabaster lamps and stoneware across a 14-residence Tribeca project. Every piece arrived crated like gallery sculpture and anchored the interiors immediately.',
      name: 'Nora Halvorsen',
      role: 'Principal Architect, Studio Halvorsen',
      outcome: '14 Residences Outfitted · SoHo & Tribeca'
    },
    {
      quote:
        'Unlike mass-market home retailers, the material weight and mortise joinery hold up under daily hospitality use. Our Nordhavn lounge chairs look sharper two years in than on installation day.',
      name: 'David Chen',
      role: 'Creative Director, Monocle Hospitality',
      outcome: 'Boutique Lounge Commission · New York'
    },
    {
      quote:
        'From reviewing stone finish samples to white-glove placement of the Monolith travertine table, the studio concierge managed every dimension check without friction.',
      name: 'Amélie Laurent',
      role: 'Interior Stylist, Maison Laurent',
      outcome: 'Private Residence · West Village'
    }
  ];

  var GALLERY_ITEMS = [
    {
      image: '/assets/images/hero_architectural_living_1795262206907.jpg',
      caption: 'Morning light across honed Roman travertine — Tribeca Residence',
      href: 'product-details.html?slug=monolith-travertine-coffee-table'
    },
    {
      image: '/assets/images/about_craft_studio_1795262206371.jpg',
      caption: 'Small-batch wheel throwing at the Nordic Kiln workshop',
      href: 'about.html'
    },
    {
      image: '/assets/images/prod_ceramic_espresso_set_1795262206348.jpg',
      caption: 'Sora matte porcelain arranged for morning service',
      href: 'product-details.html?slug=sora-matte-slate-espresso-quartet'
    },
    {
      image: '/assets/images/prod_linen_table_runner_1795262205613.jpg',
      caption: 'Enzyme-washed Belgian flax on solid European oak',
      href: 'product-details.html?slug=flanders-washed-linen-runner'
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatMoney(amount) {
    return '$' + Number(amount).toLocaleString('en-US');
  }

  function getProductById(id) {
    return PRODUCTS.find(function (p) {
      return p.id === id;
    });
  }

  function getProductBySlug(slug) {
    return PRODUCTS.find(function (p) {
      return p.slug === slug;
    });
  }

  function renderProductCardHtml(product) {
    var wishlistIds = window.VFCart ? window.VFCart.getWishlist() : [];
    var isSaved = wishlistIds.indexOf(product.id) !== -1;
    var detailUrl = 'product-details.html?slug=' + encodeURIComponent(product.slug);

    var tagHtml = '';
    if (product.discountPercent > 0) {
      tagHtml = '<span class="product-card-tag">Save ' + product.discountPercent + '%</span>';
    } else if (product.badge) {
      tagHtml = '<span>' + escapeHtml(product.badge) + '</span>';
    }

    var compareHtml = product.originalPrice
      ? '<span class="product-compare-price tabular-nums">' + formatMoney(product.originalPrice) + '</span>'
      : '';

    return (
      '<article class="product-card" data-product-id="' + escapeHtml(product.id) + '">' +
        '<div class="product-card-media">' +
          '<a href="' + detailUrl + '" aria-label="View ' + escapeHtml(product.name) + '">' +
            '<img src="' + escapeHtml(product.images[0]) + '" alt="' + escapeHtml(product.name) + ' — ' + escapeHtml(product.brand) + '" loading="lazy" />' +
          '</a>' +
          '<button type="button" class="product-card-wishlist js-wishlist-toggle' + (isSaved ? ' is-active' : '') + '" data-product-id="' + escapeHtml(product.id) + '" aria-label="' + (isSaved ? 'Remove from wishlist' : 'Save to wishlist') + '" aria-pressed="' + (isSaved ? 'true' : 'false') + '">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (isSaved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>' +
          '</button>' +
          '<div class="product-card-quick-actions">' +
            '<button type="button" class="quick-action-btn quick-action-primary js-add-to-cart" data-product-id="' + escapeHtml(product.id) + '"' + (product.inStock ? '' : ' disabled') + '>' +
              (product.inStock ? 'Add to Bag' : 'Backorder') +
            '</button>' +
            '<button type="button" class="quick-action-btn quick-action-secondary js-quick-view" data-product-id="' + escapeHtml(product.id) + '">Quick View</button>' +
          '</div>' +
        '</div>' +
        '<div class="product-card-body">' +
          '<div class="product-card-meta">' +
            '<span>' + escapeHtml(product.category) + ' · ' + escapeHtml(product.brand) + '</span>' +
            tagHtml +
          '</div>' +
          '<h3 class="product-card-title">' +
            '<a href="' + detailUrl + '">' + escapeHtml(product.name) + '</a>' +
          '</h3>' +
          '<div class="product-card-footer">' +
            '<div class="product-price-group">' +
              '<span class="product-price tabular-nums">' + formatMoney(product.price) + '</span>' +
              compareHtml +
            '</div>' +
            '<span class="product-rating tabular-nums" aria-label="Rated ' + product.rating + ' out of 5">' +
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="#141413" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' +
              product.rating.toFixed(1) + ' (' + product.reviewCount + ')' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  window.VF_CATALOG = {
    products: PRODUCTS,
    categories: CATEGORIES,
    brands: BRANDS,
    promoCodes: PROMO_CODES,
    initialReviews: INITIAL_REVIEWS,
    testimonials: TESTIMONIALS,
    gallery: GALLERY_ITEMS,
    escapeHtml: escapeHtml,
    formatMoney: formatMoney,
    getProductById: getProductById,
    getProductBySlug: getProductBySlug,
    renderProductCardHtml: renderProductCardHtml
  };
})();
