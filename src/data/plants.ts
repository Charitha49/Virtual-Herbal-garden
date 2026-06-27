import { Plant, VirtualTour } from '../types';

export interface PlantExtended extends Plant {
  // Visual procedural configuration for Three.js rendering (kept for minor backward compatibility or metadata, though we are focusing on Sketchfab models now)
  stemColor: string;
  leafColor: string;
  flowerColor: string;
  growthTimeDays: number; // For virtual gardening simulator
  proceduralType: 'shrub' | 'succulent' | 'flowering-herb' | 'tall-tree' | 'root-stem';
}

export const MEDICINAL_PLANTS: PlantExtended[] = [
  {
    common_name: "Tulsi",
    botanical_name: "Ocimum tenuiflorum",
    family: "Lamiaceae",
    uses: [
      "Brewed as herbal tea for respiratory health and cough relief",
      "Extracted as essential oil for antimicrobial protection",
      "Chewed fresh to reduce stress and boost cognitive resilience",
      "Applied topically as juice for mild throat inflammation"
    ],
    benefits: [
      "Acts as an adaptogen, helping the body manage physiological and emotional stress",
      "Contains rich levels of eugenol which delivers powerful anti-inflammatory effects",
      "Strengthens the immune response by increasing helper T-cell activity",
      "Provides strong antioxidant properties that defend against oxidative cell damage"
    ],
    cultivation: "Plant seeds or propagate stems in well-drained, sandy loam soil. Place in an area with direct sunlight, and water moderately—only when the topsoil feels dry. Pinch off flowering tops regularly to encourage bushy foliage growth.",
    climate: "Thrives in warm, tropical, and subtropical climates. Requires high humidity and is highly sensitive to frost, needing rich exposure to direct sunlight for at least 6 hours daily.",
    description: "Tulsi, also known as Holy Basil, is a revered aromatic shrub in Ayurvedic medicine. Characterized by its finely branched purplish-green stems, soft ovate serrated leaves, and delicate purplish blossoms, it is celebrated as the 'Queen of Herbs' for its wide-ranging therapeutic benefits.",
    image_keywords: "Holy basil plant, Ocimum tenuiflorum herb, organic Tulsi plant growing in warm light",
    model_keywords: "Tulsi potted herb, Holy Basil high-fidelity green plant model with purple flower spikes",
    stemColor: "#8d4f7c", // Purplish-green
    leafColor: "#2d7a46", // Textured deep green
    flowerColor: "#cbaffc", // Purplish tiny spikes
    growthTimeDays: 7,
    proceduralType: "shrub",
    variations: [
      "Krishna Tulsi (Dark purple leaves, high in anthocyanin chemical compounds)",
      "Rama Tulsi (Broad bright green leaves, sweet cooling taste)",
      "Vana Tulsi (Wild forest type, woody stem, strong lemony terpene fragrance)"
    ],
    useful_parts: [
      { part: "Leaves", use: "Fresh leaves or juice used to treat fever, colds, tension, and mild coughs" },
      { part: "Flowers", use: "Infused with blue ginger for throat clearing and bronchitis relief" },
      { part: "Seeds", use: "Hydrant cooling drinks, supports urinary tract wellness" },
      { part: "Roots", use: "Applied as ground paste for insect sting counteraction" }
    ],
    most_useful_part: "Leaves",
    growth_stages_info: [
      { stage: "Seed Propagation", description: "Tiny brown seeds sown shallowly in damp warm soil, germinates in 7-14 days.", duration: "0-2 Weeks" },
      { stage: "Seedling Development", description: "Pairs of delicate fuzzy green leaves appear, saplings develop roots and require high sunlight.", duration: "2-4 Weeks" },
      { stage: "Vegetative Canopy", description: "Stems branching actively and developing woody purple stems. High foliage density.", duration: "4-10 Weeks" },
      { stage: "Flowering & Harvest", description: "Delicate purple blossom spikes appear. Pinching them back maximizes therapeutic oil production in the leaves.", duration: "10+ Weeks" }
    ]
  },
  {
    common_name: "Amla",
    botanical_name: "Phyllanthus emblica",
    family: "Phyllanthaceae",
    uses: [
      "Consumed as raw fruit or juice to enrich vitamin C assimilation",
      "Formulated in hair oils to stimulate follicles and prevent early graying",
      "Prepared in powdered supplements (Triphala) for bowel regularization",
      "Preserved as sweet murabba to maintain digestive vitality"
    ],
    benefits: [
      "Denses one of the highest concentrated natural sources of active Vitamin C",
      "Aids liver detoxification and reduces age-related macular tissue degeneration",
      "Maintains optimal lipid profiles and supports cardiovascular immune function",
      "Stimulates insulin secretion to regulate healthy blood glucose levels"
    ],
    cultivation: "Sow seeds in deep, rich loamy soil. Dig pits with organic compost and establish young saplings. Water thoroughly during initial dry periods; once established, deep root zones can withstand dry seasons, requiring periodic pruning to shape branches.",
    climate: "Adaptive subtropical to tropical tree. Prefers warm temperatures between 25°C and 45°C. Highly tolerant of dry summer winds but vulnerable to sustained sub-zero winter temperatures.",
    description: "Amla, or Indian Gooseberry, is a medium-sized deciduous tree with elegant, light-green feathery pinnate leaves. It bears spherical, translucent light-green fruits with six striated lines. It is historically integrated as an ultimate tonic for skin, digestion, and life longevity.",
    image_keywords: "Amla tree, Indian gooseberry plant, Phyllanthus emblica medicinal plant bearing green translucent fruits",
    model_keywords: "Amla tree, Indian gooseberry deciduous model with feathery delicate leaves and round greenish berries",
    stemColor: "#8e6c4e", // Woody light brown
    leafColor: "#61a85c", // Bright soft green feathery
    flowerColor: "#e6f542", // Tiny yellow blossoms
    growthTimeDays: 14,
    proceduralType: "tall-tree",
    variations: [
      "Banarasi (Large fleshy fruit, popular for sweets and preserves)",
      "Chaiya (High yield sub-acid variety with exceptional storage life)",
      "NA-7 (Early maturing cultivar, low fiber, high Vitamin C juice index)"
    ],
    useful_parts: [
      { part: "Fruit (Drupe)", use: "Raw juice, dried powder (amalaki), or preserves for gut cleansing, immunity, and skin renewal" },
      { part: "Leaves", use: "Brewed as astringent decoction to manage oral sores" },
      { part: "Bark & Wood", use: "Tannin extracts for fabric coloring and natural anti-microbial timber coatings" },
      { part: "Seeds", use: "Cold-pressed as hair follicle vitalizing oil" }
    ],
    most_useful_part: "Fruit (Drupe)",
    growth_stages_info: [
      { stage: "Germination", description: "Deep stony seeds need warm scarification or 4-week damp chilling before bursting sprouts.", duration: "1-2 Months" },
      { stage: "Sapling Development", description: "Develops thin reddish twigs with feather-like light green leaflets and a strong vertical taproot.", duration: "3-6 Months" },
      { stage: "Deciduous Shrub", description: "Grows into a woody young tree. Sheds leaflets during dry seasons to conserve moisture.", duration: "1-3 Years" },
      { stage: "Flowering & Fruiting", description: "Tiny pale yellow blossoms develop along branches, ripening into spherical green fruits by early winter.", duration: "4-5 Years" }
    ]
  },
  {
    common_name: "Chamomile",
    botanical_name: "Matricaria chamomilla",
    family: "Asteraceae",
    uses: [
      "Brewed as dry flower infusion to ease mild insomnia and anxiety",
      "Applied as cold tea compresses for ocular irritation and skin eczema",
      "Inhaled as vaporized essential oil to alleviate allergic rhinitis",
      "Used as cosmetic rinse to soothe flammable scalp tissue"
    ],
    benefits: [
      "Abundant in apigenin, an antioxidant that binds brain receptors to induce muscle relaxation",
      "Relieves gastrointestinal spasms and calms mild stomach distress",
      "Speeds up wound granulation and reduces dermis redness through bisabolol",
      "Exerts gentle antihistamine action that limits seasonal allergy discomfort"
    ],
    cultivation: "Scatter seeds lightly over moist, lightweight sandy loam soil. Chamomile seeds require direct sunlight to germinate, so do not bury them deeply. Keep the soil consistently damp until sprouting, then water sparingly once the herb is established.",
    climate: "Succeeds in cool, temperate to gentle transition zones. Requires clear morning sunlight and thrives in moderate temperatures. Prefers dry, open fields away from stagnant waterlogged areas.",
    description: "Chamomile is a beautiful, feather-leaved annual herb that bears daisy-like white flowers with golden-domed centers. Renowned for its comforting honey-like aroma, it is a global staple for therapeutic nighttime teas and calming skin ointments.",
    image_keywords: "Chamomile flowers, Matricaria chamomilla herb, white daisy-like medicinal flowers in sunny meadow",
    model_keywords: "Chamomile herb, dense green foliage base clusters with multiple yellow-hearted white petaled flowers",
    stemColor: "#59a05f", // Bright grass green
    leafColor: "#7bbd6c", // Light feathered green
    flowerColor: "#ffffff", // Pure white petals with yellow cone
    growthTimeDays: 5,
    proceduralType: "flowering-herb",
    variations: [
      "German Chamomile (Matricaria recutita - upright, annual, high in essential chamazulene oil)",
      "Roman Chamomile (Chamaemelum nobile - low-ground evergreen perennial, sweet apple aroma)"
    ],
    useful_parts: [
      { part: "Flower Heads", use: "Soothes insomnia, digestive tract spasms, and skin eczema via steam inhalation or tea" },
      { part: "Essential Oil", use: "Aromatherapy to quiet racing nerves and anxiety" },
      { part: "Foliage Stems", use: "Mulching for organic insect and pest protection" }
    ],
    most_useful_part: "Flower Heads",
    growth_stages_info: [
      { stage: "Surface Sprout", description: "Extremely tiny seeds cast on soil surface; light-exposed germination triggers sprouts in 7-10 days.", duration: "1-2 Weeks" },
      { stage: "Rosette Clustering", description: "Feathered foliage forms low ground-hugging circular clusters. Root reserves establish.", duration: "2-5 Weeks" },
      { stage: "Stem Bolting", description: "Serrated juicy hollow stalks shoot vertically, branching rapidly to support floral dome buds.", duration: "5-8 Weeks" },
      { stage: "Petal Blooming", description: "Ray-flowers unfurl white petals around high yellow cones. Harvest daily at morning sun peak.", duration: "8-12 Weeks" }
    ]
  },
  {
    common_name: "Aloe Vera",
    botanical_name: "Aloe barbadensis",
    family: "Asphodelaceae",
    uses: [
      "Extrated fresh inner leaf gel for instant cooling burn relief and sunburn treatment",
      "Juiced as a nutritional beverage to repair sensitive gut linings",
      "Incorporated in natural moisturizers to hydrate the skin without clogging pores",
      "Applied as hair masks to nourish hair shafts and treat flaky dandruff"
    ],
    benefits: [
      "Accelerates collagen synthesis to rebuild damaged skin tissues",
      "Contains aloin, which helps ease chronic constipation and promotes digestion",
      "Delivers powerful antibacterial enzymes that reduce fresh acne inflammation",
      "Supplies a rich complex of amino acids, minerals, and vitamins A, C, and E"
    ],
    cultivation: "Plant in porous, granular cactus loam or gravelly soil. Use containers with high-drainage holes. Water deeply but very infrequently, letting the soil dry out entirely between waterings to prevent root root decay.",
    climate: "Prefers warm, arid, and semi-arid environments. Can withstand intense heat but cannot tolerate freezing conditions. Grows exceedingly well indoors in indirect bright solar light.",
    description: "Aloe Vera is a succulent, branchless perennial plant celebrated for its thick, upright, fleshy lanceolate leaves. These grayish-green leaves feature small pale teeth on their margins and contain a thick, mucilaginous gel that holds miraculous cellular healing compounds.",
    image_keywords: "Aloe vera plant growing in sandy soil, organic aloe leaves, medicinal succulent",
    model_keywords: "Aloe Vera potted succulent, thick triangular fleshy spear leaves forming a rosette with small spikes",
    stemColor: "#3a7a49", // Solid succulent green
    leafColor: "#478c56", // Grayish succulent green
    flowerColor: "#ff9033", // Orange tubular spikes
    growthTimeDays: 8,
    proceduralType: "succulent",
    variations: [
      "Aloe Barbadensis Miller (Pure cosmetic and medicinal gel, yellow flowers, spotted leaves when young)",
      "Aloe Chinensis (Slightly narrower green leaves, orange blossoms, higher aloin bitter compounds)",
      "Aloe Arborescens (Woody tree-like form, high antioxidant concentration)"
    ],
    useful_parts: [
      { part: "Inner Leaf Gel", use: "Instant cooling agent for sunburns, moisture carrier, and digestive lining healer" },
      { part: "Bitter Leaf Latex", use: "Yellow sap containing aloin acts as a powerful laxative and bowel stimulant" },
      { part: "Rind/Skin", use: "Composted or processed as concentrated natural plant fertilizer" }
    ],
    most_useful_part: "Inner Leaf Gel",
    growth_stages_info: [
      { stage: "Offset Pup Sprout", description: "Mainly propagates through vegetative pups appearing around the mother plant's root base.", duration: "0-2 Months" },
      { stage: "V-Shape Juvenile", description: "Young spear leaves grow in a flat vertical fan shape, marked with characteristic white spots.", duration: "2-6 Months" },
      { stage: "Rosette Swelling", description: "Fleshy leaf base rotates, creating the circular rosette pattern with thicker gel storage.", duration: "6-12 Months" },
      { stage: "Spike Blooming", description: "Mature succulent shoots a majestic tall orange/yellow flower cone from its center.", duration: "1-2 Years" }
    ]
  },
  {
    common_name: "Turmeric",
    botanical_name: "Curcuma longa",
    family: "Zingiberaceae",
    uses: [
      "Mixed with warm milk and black pepper to form traditional anti-inflammatory Golden Milk",
      "Ground into cosmetic face pastes to brighten the complexion and reduce dark spots",
      "Applied as oral packs of organic paste to relieve inflamed gum margins",
      "Used as culinary spice to aid daily metabolic lipid breakdown"
    ],
    benefits: [
      "Contains curcumin, which acts as a cellular inhibitor of systemic inflammation",
      "Blocks key steps in oxidation pathways to neutralize free radicals",
      "Stimulates brain-derived neurotrophic factor (BDNF) to protect neuronal wellness",
      "Promotes joint rehabilitation, reducing skeletal discomfort and arthritis symptoms"
    ],
    cultivation: "Plant raw rhizome segments with healthy buds about 2 inches deep in light, rich, moisture-retaining soil with plenty of organic compost. Provide heavy, deep watering throughout the summer, and harvest the roots when leaves turn dry and yellow.",
    climate: "Requires a hot, damp, and humid tropical environment. Thrives in warm temperatures between 20°C and 35°C, requiring heavy seasonal monsoon rainfall or consistent manual irrigation.",
    description: "Turmeric is a leafy herbaceous plant with large, lush, broad light-green leaves and occasional pale-tipped flowers. Beneath the soil lies its prize: a dense network of thick, knobby, rich orange rhizomes that contain the active compound curcumin.",
    image_keywords: "Turmeric plant, Curcuma longa herb with large green leaves and yellow rhizomes",
    model_keywords: "Turmeric plant, broad banana-like dense leaves, showing underground bright orange tubers at the base",
    stemColor: "#9e5f30", // Knobby golden brown base
    leafColor: "#38a655", // Lush broad bright green
    flowerColor: "#faf1c8", // Creamy yellow spikes
    growthTimeDays: 12,
    proceduralType: "root-stem",
    variations: [
      "Alleppey (Bright yellow, extremely high curcumin yield - 6%, dominant in spices)",
      "Madras (Slightly paler yellow rhizome, mild delicate aroma, perfect for cosmetic application)",
      "Pratibha (Vigorous disease-resistant cultivar with quick harvesting timeline)"
    ],
    useful_parts: [
      { part: "Rhizomes (Tubers)", use: "Drying and grinding into powder for medicinal Golden milk, wound disinfectants, and anti-inflammatories" },
      { part: "Fresh Leaves", use: "Aromatic wrapping for traditional fish and herbal steaming" },
      { part: "Flowers", use: "Beautiful edible decorative elements in specialized cuisines" }
    ],
    most_useful_part: "Rhizomes (Tubers)",
    growth_stages_info: [
      { stage: "Rhizome Sprouting", description: "Planted rhizome finger bud absorbs soil heat, shooting a thick initial leaf shoot in 10-20 days.", duration: "0-1 Month" },
      { stage: "Leaf Foresting", description: "Large banana-like leaves bolt up to 4 feet high, photosynthesizing heavily to store starches.", duration: "1-5 Months" },
      { stage: "Tuber Bulbing", description: "Underground energy stores swell the root knuckles into a dense golden-hued rhizome web.", duration: "5-8 Months" },
      { stage: "Dormancy & Digging", description: "Above-ground leaves turn yellow and collapse, warning that the curcumin reserves are fully packed and ready.", duration: "8-10 Months" }
    ]
  },
  {
    common_name: "Ginger",
    botanical_name: "Zingiber officinale",
    family: "Zingiberaceae",
    uses: [
      "Brewed as warm root tea to soothe nausea and travel motion sickness",
      "Grated fresh with honey to relieve deep chest congestion and sore throat",
      "Applied as ginger-oil massages to stimulate circulations and warm sore muscles",
      "Consumed in daily food preparations to ease persistent digestive flatulence"
    ],
    benefits: [
      "Contains gingerol, which exhibits potent biological anti-nausea capabilities",
      "Significantly speeds up gastric emptying to prevent dyspepsia and bloating",
      "Reduces chronic muscle pain and controls menstrual cramp discomfort",
      "Inhibits dangerous cellular bacterial strains in the mouth and gut"
    ],
    cultivation: "Plant rhizomes with active growth buds horizontally in partial shade under well-loosened, moist, rich soil mixed with mature organic compost. Keep soil humid and rich in mulching, and harvest after 9 to 10 months of vegetative growth.",
    climate: "Warm, tropical, humid climates with filtered light. Thrives in shade canopies of larger trees, needing mild wind shields and sensitive protection from direct scorching afternoon sun.",
    description: "Ginger is an erect herbaceous perennial with narrow, lance-shaped bright-green leaves and aromatic reed-like stems. It produces spikes of pale yellow-green flowers, and is widely harvested for its rough, fibrous, warming, and highly nutritious root system.",
    image_keywords: "Ginger plant, Zingiber officinale root growing, aromatic spice herb leaves",
    model_keywords: "Ginger plant, upright grassy stems with long thin leaves and fibrous underground root cluster",
    stemColor: "#b28059", // Sandy tan root base
    leafColor: "#5fa337", // Lighter grass reed green
    flowerColor: "#fcd14d", // Exotic yellow spikes
    growthTimeDays: 10,
    proceduralType: "root-stem",
    variations: [
      "Zingiber Officinale (Standard warming ginger, heavy fibrous rhizome)",
      "Amada (Mango Ginger - smells like green mango, delicious root pickles)",
      "Shampoo Ginger (Wild ginger with pine-cone red flowers holding soapy mucilage for hair care)"
    ],
    useful_parts: [
      { part: "Fibrous Rhizome", use: "Extracting gingerol juice for nausea, cold, or throat inflammation relief" },
      { part: "Stems and Shoots", use: "Chopped in ginger-flavored stews or soups for minor metabolic support" },
      { part: "Essential Oil", use: "Warm aromatherapy massages for rheumatic or arthritic joints" }
    ],
    most_useful_part: "Fibrous Rhizome",
    growth_stages_info: [
      { stage: "Bud Germination", description: "Budding root nodes expand in high humidity, releasing green shoots under protective shade.", duration: "0-4 Weeks" },
      { stage: "Reed Tillering", description: "Multiple slender leaf tillers shoot up like bamboo, capturing filtered forest canopy light.", duration: "1-6 Months" },
      { stage: "Rhizome Maturation", description: "Underground root structures branch and expand, secreting powerful gingerol essential oils.", duration: "6-8 Months" },
      { stage: "Leaf Drying", description: "Tall green reeds wither naturally, confirming starch reserves are complete for harvest.", duration: "8-10 Months" }
    ]
  },
  {
    common_name: "Lavender",
    botanical_name: "Lavandula angustifolia",
    family: "Lamiaceae",
    uses: [
      "Infused in linen sprays or diffusers to reduce anxiety and calm hyperactive states",
      "Applied as diluted essential oil to soothe insect bites and light eczema rashes",
      "Brewed in culinary lavender tea to relax vascular blood vessels before bed",
      "Blended into bath salts to naturally unwind stiff, stressed muscles"
    ],
    benefits: [
      "Contains linalool, which interacts with neurotransmitters to lower blood pressure and heart rate",
      "Reduces the severity of migraine headaches and nervous tension",
      "Improves deep, restorative slow-wave sleep cycles significantly",
      "Exhibits mild antiseptic qualities that disinfect minor skin scrapes"
    ],
    cultivation: "Sow seeds or plant stem cuttings in calcified, loose, dry, sandy, or gravelly alkaline soil. Ensure perfect air circulation and high sun exposure. Avoid heavy organic matter or excessive moisture, which causes root rot.",
    climate: "Semi-arid to warm Mediterranean. Thrives in hot, dry, sunny summers and mild, well-drained winters, with excellent resistance to drought once the roots settle.",
    description: "Lavender is a heavily branched woody subshrub adorned with silvery-green needle-like leaves and topped by elegant, clustered spikes of fragrant purple flowers. It is grown worldwide for its iconic, deeply soothing floral perfume and therapeutic essential oil.",
    image_keywords: "Lavender lavender bush, Lavandula angustifolia shrub with violet aromatic spikes in sunny field",
    model_keywords: "Lavender plant, compact silvery-green bush holding multiple vertical light-purple flower columns",
    stemColor: "#7e838c", // Silvery grey-wood stem
    leafColor: "#67826e", // Silvery green
    flowerColor: "#935da6", // Deep lilac
    growthTimeDays: 6,
    proceduralType: "shrub",
    variations: [
      "English Lavender (Lavandula angustifolia - sweet aroma, culinary grade, highest linalool concentration)",
      "French Lavender (Lavandula dentata - scalloped leaves, lighter pine/camphorous aroma)",
      "Spanish Lavender (Lavandula stoechas - rabbit-ear purple bracts, tough drought survivor)"
    ],
    useful_parts: [
      { part: "Flower Spikes", use: "Culinary tea infusion, sleep satchels, or essential oil distillation to quiet nerves" },
      { part: "Leaves", use: "Repelling domestic garden bugs and linen moths" },
      { part: "Woody Stems", use: "Ground down as therapeutic smoke smudge incense" }
    ],
    most_useful_part: "Flower Spikes",
    growth_stages_info: [
      { stage: "Cold Stratification", description: "Seeds need 4 weeks of moist chilling to spark germination; sprouts slowly appear on warm sandy beds.", duration: "1-2 Months" },
      { stage: "Silvery Tuft Shrub", description: "Develops a gray-green compact mound of narrow needle-like leaves with robust root anchoring.", duration: "2-6 Months" },
      { stage: "Wand Bolting", description: "Slender leafless green flower stalks shoot vertically above the domestic foliage mound.", duration: "6-9 Months" },
      { stage: "Lilac Flowering", description: "Serrated clusters of fragrant purple lip-flowers open, attracting bees and ready for oil harvest.", duration: "9-12 Months" }
    ]
  },
  {
    common_name: "Neem",
    botanical_name: "Azadirachta indica",
    family: "Meliaceae",
    uses: [
      "Applied as diluted neem oil to eliminate plant pests and treat acute skin infections",
      "Crushed as fresh leaf paste to cleanse active acne and calm eczema flare-ups",
      "Chewed as twigs or used as oral wash to combat dental plaque and gum disease",
      "Boiled in bath water as disinfectant to relieve body rashes and heat bumps"
    ],
    benefits: [
      "Enriches Azadirachtin, a biological compound that disrupts insect lifecycles",
      "Contains superb antiseptic, antibacterial, and antifungal agents",
      "Purifies systemic blood of toxins and clears dermatological impurities",
      "Soothes systemic gastric ulceration and supports healthy blood glucose limits"
    ],
    cultivation: "Plant young saplings in alkaline, dry, black cotton or sandy soil. Neem thrives draft-proof and can establish in poor, nutrient-deprived soils. Water young trees periodically until deep taproots develop.",
    climate: "Extremely hardy dry tropical and subtropical climates. Can withstand intense heat up to 50°C and severe drought. Highly susceptible to severe waterlogging or extended heavy frost.",
    description: "Neem is a majestic, fast-growing evergreen tree with a dense canopy of serrated lanceolate leaves. Celebrated in ancient lore as 'The Village Pharmacy' for its leaves, seeds, bark, and roots, every part of the Neem tree offers potent healing compounds.",
    image_keywords: "Neem tree leaves, Azadirachta indica medicinal foliage, natural antiseptic garden tree",
    model_keywords: "Neem tree, healthy dark bark tree with an umbrella-like crown of deep-green serrated leaves",
    stemColor: "#59473e", // Chocolate brown main trunk
    leafColor: "#216b32", // Sharp dark green serrated leaves
    flowerColor: "#ffffff", // Pure white tiny clusters
    growthTimeDays: 15,
    proceduralType: "tall-tree",
    variations: [
      "Standard Indica (Classic bitter neem, dense evergreen canopy, high medical value)",
      "Aristha (Ayurvedic name, wild bitter form with highest anti-mosquito azadirachtin index)",
      "Sweet Neem (Curry Leaf plant - NOT true Neem, but sharing similar leaf shapes)"
    ],
    useful_parts: [
      { part: "Serrated Leaves", use: "Antiseptic wash, bacterial-cleansing facial pastes, blood purifiers, and pest insecticides" },
      { part: "Seeds & Fruit", use: "Cold-pressed into neem oil to disrupt agricultural insect cycles" },
      { part: "Bark", use: "Tooth powders for anti-plaque and periodontal strengthening" },
      { part: "Twigs", use: "Traditional teeth-brushing chew sticks (datun)" }
    ],
    most_useful_part: "Serrated Leaves",
    growth_stages_info: [
      { stage: "Plump Seed Germination", description: "Green drupe-seeds sown within 2 weeks of collection sprout quickly in 8-15 days.", duration: "1-3 Weeks" },
      { stage: "Stem Branching", description: "Serrated leaf shoots form, developing a reddish trunk that hardens into dark, bitter bark.", duration: "1-12 Months" },
      { stage: "Rapid Canopy Expansion", description: "Shoots upward 3-5 feet per year, organizing into a dense umbrella shape.", duration: "1-4 Years" },
      { stage: "Panicle Blooming", description: "Produces honey-scented clusters of white blossoms that ripen into olivaceous green fruits.", duration: "5+ Years" }
    ]
  },
  {
    common_name: "Peppermint",
    botanical_name: "Mentha x piperita",
    family: "Lamiaceae",
    uses: [
      "Brewed as warm infusion to relieve acute bloating and IBS symptoms",
      "Applied as essential oil roller to temples to quickly soothe tension headaches",
      "Used as cosmetic steam inhalations to clear stuffy bronchial breathing pipes",
      "Infused in cooling foot balms to refresh tired, burning feet after exercise"
    ],
    benefits: [
      "Contains high levels of menthol, which relax intestinal smooth muscle tissues",
      "Exerts a cold-receptor sensory effect to dull nerve perceptions of localize pain",
      "Improves respiratory airflow rate and delivers alert, cognitive focus",
      "Acts as a powerful natural antibacterial and bad-breath neutralizer"
    ],
    cultivation: "Plant cuttings or seeds in rich, damp, clayey soil. Peppermint is an aggressive grower that spreads via runners, so it is highly recommended to plant it in spacious containers to prevent it from overtaking your garden beds.",
    climate: "Thrives in cool, damp temperate climates. Enjoys plenty of indirect light, partial shade during intense summer afternoons, and can withstand rich winter frost without permanent damage.",
    description: "Peppermint is an aromatic perennial herb with square stems, dark-green leaves block-toothed at the margins, and small terminal spikes of reddish-violet flowers. It is a hybridization of watermint and spearmint, holding a sweet, cooling, and stimulating menthol aroma.",
    image_keywords: "Peppermint herb leaves, Mentha piperita aromatic plant container, fresh cooling medicinal tea leaves",
    model_keywords: "Peppermint container pot, dense bushy runners with pointed serrated leaves and a fresh green aesthetic",
    stemColor: "#328537", // Bright succulent green stems
    leafColor: "#22944b", // Intensely rich green
    flowerColor: "#ebd5fc", // Very pale violet blossoms
    growthTimeDays: 4,
    proceduralType: "shrub",
    variations: [
      "Mentha x Piperita (Standard cooling peppermint, dark purplish stem)",
      "Chocolate Mint (Peppermint cultivar with dark bronze leaves and a rich cacao undertone)",
      "Spearmint (Mentha spicata - lighter green leaves, sweet carvone compound, milder taste)"
    ],
    useful_parts: [
      { part: "Serrate Leaves", use: "Enriches teas for stomach relief, essential oils for headaches, and refreshing mouth washes" },
      { part: "Stems & Runners", use: "Spreads easily via horizontal runners for quick outdoor propagation" }
    ],
    most_useful_part: "Serrate Leaves",
    growth_stages_info: [
      { stage: "Runner Creeping", description: "Spreads underground or surface stolons that root rapidly upon touch with moist soil.", duration: "0-3 Weeks" },
      { stage: "Dense Bushing", description: "Upright square green or dark-purple stalks shoot from roots, bearing serrated foliage.", duration: "3-8 Weeks" },
      { stage: "Runner Spreading", description: "Aggressive horizontal shoots expand the base footprint, covering any damp soil.", duration: "8-12 Weeks" },
      { stage: "Terminal Spikes", description: "Small lavender-purple flower spikes blossom at the top. Peak menthol content is achieved just before blooming.", duration: "12+ Weeks" }
    ]
  },
  {
    common_name: "Ashwagandha",
    botanical_name: "Withania somnifera",
    family: "Solanaceae",
    uses: [
      "Stirred as ground dry root powder into honey and warm milk before sleep",
      "Formulated as stress-relief capsule supplements to counter adrenal fatigue",
      "Infused as warm warming tea to nurture weak skeletal joints and bones",
      "Applied as root paste compresses to reduce warm tissue swellings and boils"
    ],
    benefits: [
      "Significantly lowers systemic cortisol levels—the stress hormone",
      "Improves muscle mass, strength, and enhances physical energy levels",
      "Enhances memory and improves cellular brain signal processing speed",
      "Supports sleep architecture, aiding deeper sleep induction in chronically stressed individuals"
    ],
    cultivation: "Sow seeds during gentle rains in dry, sandy, low-nutrient soils. Keep watering very minimal once sprouted, let roots burrow freely. Dig roots after foliage dries, around 150 days of active growth.",
    climate: "Succeeds in dry, semi-arid, subtropical regions. Requires high sun-heat, low annual rainfall, and is vulnerable to standing water logging or high soil moisture.",
    description: "Ashwagandha, also known as Indian Ginseng or Winter Cherry, is a compact perennial branching shrub with velvety ovate leaves, yellow blossoms, and marble-sized orange-red berries nestled inside papery calyxes. Its stout roots contain the healing alkaloids withanolides.",
    image_keywords: "Ashwagandha plant, Withania somnifera herb, medicinal winter cherry shrub with red berries",
    model_keywords: "Ashwagandha shrub, pale velvety oval leaves with small orange bell fruits and yellow flowers",
    stemColor: "#ab9b82", // Ashy pale woody stem
    leafColor: "#698063", // Velvety pale dusty green
    flowerColor: "#e0d782", // Small greenish-yellow
    growthTimeDays: 11,
    proceduralType: "shrub",
    variations: [
      "WS-20 (Heavy root yield with high withanolide concentration, preferred for dietary supplements)",
      "Jawahar-20 (Drought-proof short bush, excellent for commercial dry-land farming)"
    ],
    useful_parts: [
      { part: "Stout Roots", use: "Dried and powdered as a warm milk adaptogen tonic to lower stress and enhance stamina" },
      { part: "Leaves", use: "Brewed as metabolic tea to burn cellular toxins and soothe sore joint swellings" },
      { part: "Red Berries", use: "Natural curdling coagulant agent for plant cheesemaking" }
    ],
    most_useful_part: "Stout Roots",
    growth_stages_info: [
      { stage: "Tiny Seed Sprouting", description: "Seeds sown in warm sandy seedbeds germinate in 6-12 days during warm weather.", duration: "1-2 Weeks" },
      { stage: "Dusty Branching Shrub", description: "Grows into a low bush characterized by velvety oval leaves that reflect intense heat waves.", duration: "1-4 Months" },
      { stage: "Calyx Fruiting", description: "Tiny yellow bell blossoms produce small green berries wrapped inside papery lanterns.", duration: "4-5 Months" },
      { stage: "Root Digging", description: "Leaves wither and turn yellow, while berries turn a bright marble-red. Roots are dug and sun-dried.", duration: "5-6 Months" }
    ]
  },
  {
    common_name: "Rosemary",
    botanical_name: "Salvia rosmarinus",
    family: "Lamiaceae",
    uses: [
      "Inhaled as essential oil for instant memory retention and active focus",
      "Infused in hair oils to stimulate follicles and promote healthy growth",
      "Brewed as delicious warm tea for immediate digestive relief"
    ],
    benefits: [
      "Extremely high in carnosic acid, a powerful antioxidant that protects nervous tissues",
      "Increases microcirculation and blood supply to the cerebral cortex",
      "Exhibits deep anti-inflammatory and antiseptic compounds"
    ],
    cultivation: "Propagate using softwood stem cuttings in sandy, well-moistened potting soil. Requires a well-drained pot container environment and plenty of horizontal air movement. Minimize watering; rosemary is highly subject to root decay in wet conditions.",
    climate: "Mediterranean-type climates with intense direct sunlight. Withstands light frosts but succeeds best in radiant heat, dry soils, and open fields.",
    description: "Rosemary is a woody, perennial herb with fragrant, evergreen, needle-like leaves and delicate white, pink, purple, or blue flowers. Native to the Mediterranean region, its leaves are rich in stimulating terpenes and rosmarinic compounds that boost cognitive stamina.",
    image_keywords: "Rosemary bush growing in a terra cotta pot, evergreen needle-like leaves with small blue flowers",
    model_keywords: "Rosemary potted shrub with woody stems, needle-like green foliage, and tiny blue blossoms",
    stemColor: "#7c8273",
    leafColor: "#2b563f",
    flowerColor: "#99b6f2",
    growthTimeDays: 7,
    proceduralType: "shrub",
    variations: [
      "Tuscan Blue (Upright, bright blue flowers, excellent culinary and aromatherapy yield)",
      "Prostratus (Low-lying cascading variety, excellent ground cover, sturdy survivor)"
    ],
    useful_parts: [
      { part: "Needle Leaves", use: "Fresh or dried for essential oil distillation, sensory stimulation, and hair tonic" },
      { part: "Flowering Tops", use: "Beautiful edible cake decoration and light fragrant tea accents" }
    ],
    most_useful_part: "Needle Leaves",
    growth_stages_info: [
      { stage: "Stem Rooting", description: "Softwood cuttings in damp sand root and form active nodes in 14-21 days.", duration: "2-3 Weeks" },
      { stage: "Upright Branching", description: "The central core hardens into a light woody stalk, shooting fragrant green needle clusters.", duration: "1-4 Months" },
      { stage: "Spring Blooming", description: "Small, beautiful blue or lilac blossoms emerge in tight clusters along the leaf axils.", duration: "5+ Months" }
    ]
  },
  {
    common_name: "Ginkgo Biloba",
    botanical_name: "Ginkgo biloba",
    family: "Ginkgoaceae",
    uses: [
      "Taken as standardized extract capsules to support brain microcirculation",
      "Supplemented clinically to slow down progressive age-related cognitive decline",
      "Applied as herbal tonic to manage continuous tinnitus or vertigo signs"
    ],
    benefits: [
      "Active ginkgolides expand capillary networks to enrich brain oxygen delivery",
      "Strongly protects nerve cells from metabolic waste and oxidative overload",
      "Acts as a natural platelet aggregator modulator to keep clean blood viscosity"
    ],
    cultivation: "Plant sapling trees in spacious, well-aerated, deep garden soil. Easy to care for once established. Pruning is rarely needed except to maintain branch shapes during winters.",
    climate: "Extremely resilient temperate tree model. Grows well in cities with high air pollution, but requires cool winters and clear seasonal cycles.",
    description: "Ginkgo Biloba, also known as the Maidenhair Tree, is the oldest living tree species on Earth, often termed a 'living fossil'. It features unique, elegant fan-shaped leaves that turn gold in autumn. Its leaves contain potent ginkgolides and flavonoids that enhance cognitive brain performance.",
    image_keywords: "Ginkgo biloba tree with fan-shaped leaves, beautiful gold autumn foliage in bright sunlight",
    model_keywords: "Ginkgo biloba tall tree model with fan-shaped split leaves and standard grey bark",
    stemColor: "#8e867b",
    leafColor: "#67ad45",
    flowerColor: "#dfedd3",
    growthTimeDays: 14,
    proceduralType: "tall-tree",
    variations: [
      "Autumn Gold (Male clone, guaranteed non-fruiting, spectacular golden leaves in autumn)",
      "Princeton Sentry (Narrow upright columnar variant, perfect for smaller botanical layouts)"
    ],
    useful_parts: [
      { part: "Fan Leaves", use: "Harvested green for flavonoid extraction to boost memory and brain blood flow" },
      { part: "Core Seeds", use: "Traditional roasted nut snack in Asian cultures (must consume sparingly)" }
    ],
    most_useful_part: "Fan Leaves",
    growth_stages_info: [
      { stage: "Sapling Ascent", description: "Young gray twig shoots vertically, producing dense alternate leaf clusters.", duration: "1-12 Months" },
      { stage: "Branch Expansion", description: "Develops thick side branches, forming a stately symmetry with its characteristic fan foliage.", duration: "1-5 Years" },
      { stage: "Long-Life Foresting", description: "Can live for thousands of years, developing massive trunks and high-density timber roots.", duration: "5+ Years" }
    ]
  },
  {
    common_name: "Echinacea",
    botanical_name: "Echinacea purpurea",
    family: "Asteraceae",
    uses: [
      "Taken as syrup or tea at the onset of cold symptoms to limit duration",
      "Applied as tincture/wash for minor speed healing of skin wounds and bites",
      "Slipped as organic warm infusion during seasonal cold trends"
    ],
    benefits: [
      "Stimulates deep cellular white blood cell count and phagocytic activity",
      "Exhibits strong antiviral properties to guard soft upper respiratory linings",
      "Relieves swollen glands and supports the lymphatic recovery channels"
    ],
    cultivation: "Sow seeds in mixed clay loam soil. Needs rich exposure to light and periodic moisture until sprouted. Highly drought-tolerant once established due to its deep taproot.",
    climate: "Cool temperate to warm meadows. Superb survival in harsh open fields and sunny environments; tolerates freezing winters.",
    description: "Echinacea, commonly known as Purple Coneflower, is a popular herbaceous perennial with large, daisy-like magenta flowers focused on a prominent, spiky copper-colored central cone. Native to North American prairies, it is a leading natural immune system stimulator.",
    image_keywords: "Echinacea purpurea flowers, purple coneflowers with golden spiky centers in the wind",
    model_keywords: "Echinacea flowering herb with tall straight stalks, dark green leaves, and magenta blossoms",
    stemColor: "#427c49",
    leafColor: "#325c37",
    flowerColor: "#cc52a9",
    growthTimeDays: 5,
    proceduralType: "flowering-herb",
    variations: [
      "Magnus (Extra-large flowers with horizontal deep pink petals and bright orange cones)",
      "White Swan (Unique pure white petal variant with a contrasting dense olive-amber cone)"
    ],
    useful_parts: [
      { part: "All Plant (Roots & Herb)", use: "Juiced or extracted into tinctures for broad immunological defense and throat sprays" },
      { part: "Flower Petals", use: "Decorative herbal tea additives with soothing action" }
    ],
    most_useful_part: "All Plant (Roots & Herb)",
    growth_stages_info: [
      { stage: "Seed Stratification", description: "Needs brief cold exposure before sprouting as a low leaf clump in 10-18 days.", duration: "2-4 Weeks" },
      { stage: "Stalk Bolting", description: "Rough, hairy green flower stems shoot upward up to 3 feet high with lance-shaped leaves.", duration: "1-3 Months" },
      { stage: "Cone Blooming", description: "Beautiful purple flowers expand, revealing prominent spiky cones that attract butterflies.", duration: "3-5 Months" }
    ]
  },
  {
    common_name: "Ginseng",
    botanical_name: "Panax ginseng",
    family: "Araliaceae",
    uses: [
      "Brewed as slow-simmered slice root tea to fight chronic mental exhaustion",
      "Taken as daily adaptogen capsules to build physical stamina and focus",
      "Chewed fresh in small segments for quick nervous system support"
    ],
    benefits: [
      "Contains ginsenosides that support adrenal response and regulate cortisol",
      "Increases ATP cellular energy export and lowers physical tiredness",
      "Maintains healthy fasting insulin levels and metabolism parameters"
    ],
    cultivation: "Requires moist, very rich, forest-floor soils under deep shade lattices. Must have highly organic leaf mold compost and excellent drainage to avoid root decay.",
    climate: "Cool, mountainous regions. Needs deciduous forest shades with cold snowy winters and mild, shaded summers.",
    description: "Ginseng is a slow-growing deciduous perennial herb with five-fingered leaves and small greenish flowers that mature into bright red berries. Below ground, it develops a deep, slow-maturing fleshy root that often resembles a human form, revered for millennia as a vital life force tonic.",
    image_keywords: "Panax ginseng root, forest ginseng plant with red berries in shaded damp soil",
    model_keywords: "Ginseng plant under shade, broad palmate leaflets with a single cluster of small red berries at the center",
    stemColor: "#91603f",
    leafColor: "#477241",
    flowerColor: "#913835",
    growthTimeDays: 12,
    proceduralType: "root-stem",
    variations: [
      "Korean Red Ginseng (Standard Panax ginseng, steamed and dried for hot energizing properties)",
      "American Ginseng (Panax quinquefolius - native to eastern forests, cool and calming adaptogen)"
    ],
    useful_parts: [
      { part: "Fleshy Root", use: "Aged root dried for standardized ginsenoside extracts to strengthen vital energy (Qi)" },
      { part: "Red Berries", use: "Concentrated antioxidant extracts for cosmetic skin serums" }
    ],
    most_useful_part: "Fleshy Root",
    growth_stages_info: [
      { stage: "Seedling Cycle", description: "Sown seed takes 12-18 months to break dormancy, sprouting a single threeleaf stem.", duration: "1-2 Years" },
      { stage: "Shaded Maturation", description: "Grows slowly under forest mulch, developing elegant five-fingered leaf branches.", duration: "2-5 Years" },
      { stage: "Root Harvester", description: "Ready to harvest when the plant has aged at least six years, packing the roots with ginsenosides.", duration: "6+ Years" }
    ]
  },
  {
    common_name: "Moringa",
    botanical_name: "Moringa oleifera",
    family: "Moringaceae",
    uses: [
      "Ground dried leaves added to nutritional drinks for multi-vitamin enrichment",
      "Immature green seed pods sliced and cooked in stews to support daily metabolism",
      "Seeds pressed into high-nutrient cosmetic oil to protect skin youthfulness"
    ],
    benefits: [
      "One of the few land plants containing all nine indispensable amino acids",
      "Gram-for-gram contains up to seven times more vitamin C than fresh oranges",
      "Clears inflammatory cytokines to soothe joint discomfort and arthritic swelling"
    ],
    cultivation: "Sow seeds or root thick branches in highly sandy, dry loam soil. Water very minimally; moringa is extremely drought-proof and grows extremely fast, requiring regular pruning to manage height.",
    climate: "Hot arid, semi-arid, and humid tropical environments. Fully sun-exposed, cannot tolerate frost at all and is prone to root rot in continuous damp clay.",
    description: "Moringa, known as the 'Drumstick Tree' or 'Miracle Tree', is a fast-growing deciduous tree with tripinnate feathery leaflets. Highly valued as a nutritional powerhouse, its leaves, blossoms, and hanging seed pods are traditionally consumed to fight nutrient deficiency.",
    image_keywords: "Moringa oleifera miracle tree, feathery light-green leaves and hanging drumstick pods",
    model_keywords: "Moringa deciduous tree model with slender white-barked trunk and dense feathery leaflets",
    stemColor: "#ab9e8d",
    leafColor: "#4ea452",
    flowerColor: "#fcfaf2",
    growthTimeDays: 15,
    proceduralType: "tall-tree",
    variations: [
      "PKM-1 (High-yielding cultivar, produces thick edible drumsticks early in its development)",
      "Moringa Stenopetala (African species, has larger broader leaves and exceptional drought resistance)"
    ],
    useful_parts: [
      { part: "Feathery Leaves", use: "Eaten fresh or dried and powdered as a dense multi-nutrient supplement and blood cleanser" },
      { part: "Seed Pods", use: "Sliced as vegetable drumsticks, rich in amino acids and dietary fiber" },
      { part: "Oil Seeds", use: "Pressed for clarifying ben-oil used in luxury skin care and cosmetics" }
    ],
    most_useful_part: "Feathery Leaves",
    growth_stages_info: [
      { stage: "Spurred Sprout", description: "Large winged seeds sown in sandy loam break through and reach 3 feet high in just 2 months.", duration: "1-2 Months" },
      { stage: "Canopy Expansion", description: "Branches rapidly, forming a light canopy of feathery tripinnate leaves under full sun.", duration: "2-8 Months" },
      { stage: "Seed Podding", description: "Fragant creamy-white flowers bloom, ripening into long hanging ribbed seed pods of 18 inches.", duration: "8+ Months" }
    ]
  },
  {
    common_name: "Garlic",
    botanical_name: "Allium sativum",
    family: "Amaryllidaceae",
    uses: [
      "Crushed raw cloves eaten fresh with honey to lower blood pressure parameters",
      "Extracted as antibacterial garlic drops for inner ear irritation and pain relief",
      "Crushed in warming broths and soups to quickly clear persistent congestion"
    ],
    benefits: [
      "Abundant in Allicin, a potent compound that disrupts microbial envelopes",
      "Controls arterial cholesterol plaque and improves vascular flexibility",
      "Stimulates natural macrophage activity to bolster the immune system"
    ],
    cultivation: "Plant individual garlic cloves pointed up in loose, rich, highly drained sandy soil mixed with compost. Space them 4 inches apart, keep damp but never wet, and harvest when bottom leaves turn brown.",
    climate: "Extremely adaptive. Prefers cool growing seasons to form bulbs, followed by dry, warm summer conditions to naturally cure the crop.",
    description: "Garlic is a bulbous herbaceous perennial with stiff, tall, strap-like leaves and occasional spherical umbel flower clusters. Cultivated for thousands of years, its compound bulbs are divided into flavorful cloves rich in volatile, therapeutic sulfur compounds like allicin.",
    image_keywords: "Garlic plant in soil, green leaves, showing underground white garlic bulbs",
    model_keywords: "Garlic plant with tall upright green strap leaves and standard white underground bulbs",
    stemColor: "#e0dbcd",
    leafColor: "#578041",
    flowerColor: "#faf1f0",
    growthTimeDays: 9,
    proceduralType: "root-stem",
    variations: [
      "Hardneck Garlic (Stronger central woody stem, beautiful curling scapes, highly complex flavor)",
      "Softneck Garlic (Flexible stems, easy to braid, multiple smaller cloves, stores exceptionally well)"
    ],
    useful_parts: [
      { part: "Bulb (Cloves)", use: "Crushed raw for high allicin antibiotic therapy, cooking spices, and circulatory health" },
      { part: "Green Scapes", use: "Edible spring stalks with mild garlic flavor, rich in chlorophyll and Vitamin K" }
    ],
    most_useful_part: "Bulb (Cloves)",
    growth_stages_info: [
      { stage: "Root Anchorage", description: "Planted clove anchor rootlets into cold damp loam. Initial green shoot emerges in 10-14 days.", duration: "1-3 Weeks" },
      { stage: "Foliage Assembly", description: "Strap-like green leaves develop in layers, creating the photosynthetic energy engine.", duration: "1-5 Months" },
      { stage: "Clove Swelling & Cure", description: "Leaves dry from bottom up as the subterranean bulb swells and develops paper protective skins.", duration: "6-8 Months" }
    ]
  },
  {
    common_name: "Gotu Kola",
    botanical_name: "Centella asiatica",
    family: "Apiaceae",
    uses: [
      "Consumed raw as brain-vitalizing greens or juiced with lemon for mental clarity",
      "Applied as fresh botanical paste to flatten and reduce raised skin scars",
      "Infused as tea or tincture to soothe heavy, swollen varicose veins"
    ],
    benefits: [
      "Contains triterpenoids that trigger collagen synthesis for swift skin repair",
      "Strengthens venous connective tissue, reducing fluid pooling in lower legs",
      "Nourishes brain cells and synaptic connections, boosting memory retention"
    ],
    cultivation: "Plant in continuously damp, clayey soils under partial shade. Gotu Kola is a ground-creeping herb that spreads quickly via runners, requiring regular watering to prevent wilting.",
    climate: "Warm, marshy tropical and subtropical regions. Grows around clean water channels, ponds, and low-lying damp grasslands.",
    description: "Gotu Kola, known as the 'Herb of Longevity', is a low-lying creep perennial with distinctive kidney-shaped or fan-like green leaves. Revered in Ayurvedic and Traditional Chinese medicine, it is clinically studied for its memory-enhancing and vascular-strengthening properties.",
    image_keywords: "Gotu Kola creeping ground cover, Centella asiatica kidney-shaped green leaves",
    model_keywords: "Gotu Kola low-ground potted herb with multiple thin creeping stems and fan-kidney leaves",
    stemColor: "#4f9c56",
    leafColor: "#3ba846",
    flowerColor: "#db514d",
    growthTimeDays: 4,
    proceduralType: "shrub",
    variations: [
      "Standard Asian Centella (Moisture-loving wild creeping variety, bright green fan leaves)",
      "Broadleaf Cultivar (Selected for commercial farming, larger leaves, higher triterpenoid content)"
    ],
    useful_parts: [
      { part: "Creeping Foliage", use: "Fresh juice or dried powder for memory support, wound-healing pastes, and vein tone" }
    ],
    most_useful_part: "Creeping Foliage",
    growth_stages_info: [
      { stage: "Runner Rooting", description: "Moisture-seeking runners creep horizontally, anchoring new rootlets at node contacts.", duration: "0-3 Weeks" },
      { stage: "Fan Leaf Canopy", description: "Thin petioles extend vertically, unfurling kidney-shaped crenate leaves under humid shade.", duration: "3-8 Weeks" },
      { stage: "Mat Creep", description: "Forms a dense, beautiful green carpet over damp soil. Tiny, inconspicuous reddish blossoms appear.", duration: "8+ Weeks" }
    ]
  },
  {
    common_name: "Calendula",
    botanical_name: "Calendula officinalis",
    family: "Asteraceae",
    uses: [
      "Infused in carrier oils to soothe infant skin rashes and dry eczema",
      "Brewed as warm mouthwash for painful oral ulcers and gum inflammation",
      "Formulated as cosmetic ointment to speed up recovery of light burns"
    ],
    benefits: [
      "Promotes tissue granulation and speeds repair of scraped epidermis cell lines",
      "Exerts gentle antibacterial, antifungal, and virus-limiting actions",
      "Exceptionally rich in protective carotenoids and flavonoids for vulnerable skin"
    ],
    cultivation: "Sow seeds easily in average, moist, well-draining garden soil. Prefers full morning sun and requires regular deadheading of spent blooms to encourage continuous flower production.",
    climate: "Cool temperate to warm regions. Highly tolerant of spring frost, but can fade or struggle during severe, dry midsummer heat spikes.",
    description: "Calendula, also known as Pot Marigold, is a cheerful, aromatic annual herb with lance-shaped leaves and bright orange or yellow double-petaled flowers. Widely used in herbal cosmetics, it is a gentle epidermal cellular healer.",
    image_keywords: "Calendula flowers, Pot marigold blooming in garden, rich orange healing petals",
    model_keywords: "Calendula potted plant with light green leaves and multiple bright-orange double daisy flowers",
    stemColor: "#57a35c",
    leafColor: "#4fa355",
    flowerColor: "#ffa91f",
    growthTimeDays: 5,
    proceduralType: "flowering-herb",
    variations: [
      "Resina (Deep orange flowertips, contains the world's highest amount of healing resin, preferred by herbalists)",
      "Pacific Beauty (Yellow and amber shades, heat-resistant variety suited for warmer climates)"
    ],
    useful_parts: [
      { part: "Flower Heads (Petals)", use: "Infused oils, skin-rehealing ointments, baby balms, and soothing culinary tea" },
      { part: "Fresh Foliage", use: "Applied as mild poultice for direct skin temperature reduction" }
    ],
    most_useful_part: "Flower Heads (Petals)",
    growth_stages_info: [
      { stage: "Seedling Bolt", description: "Curved seeds sprout easily in damp light soil, growing as light green leaves in 6-10 days.", duration: "1-2 Weeks" },
      { stage: "Foliage Spreading", description: "Forms a bushy herbaceous clump of mild aromatic foliage, preparing central flower buds.", duration: "2-6 Weeks" },
      { stage: "Radiant Blooming", description: "Bright orange or golden double flowers open. Harvesting blooms daily doubles overall flower output.", duration: "6-12 Weeks" }
    ]
  },
  {
    common_name: "Valerian",
    botanical_name: "Valeriana officinalis",
    family: "Caprifoliaceae",
    uses: [
      "Brewed as earthy root tea to ease chronic sleeplessness and tension",
      "Formulated as natural sleep capsules to assist drug-free sleep transition",
      "Inhaled as concentrated essential oil to quiet sudden anxiety or panic waves"
    ],
    benefits: [
      "Inhibits GABA breakdown in brain synaptic grids to promote muscle relaxation",
      "Reduces insomnia symptoms, reducing sleep latency without next-day grogginess",
      "Regulates autonomic nerve reactions like muscle spasms and racing heart rates"
    ],
    cultivation: "Plant seeds or divide root stocks in damp, fertile, highly organic soil. Needs consistent moisture and partial shade protection from intense solar heat.",
    climate: "Cool temperate, moist environments. Grows naturally in damp meadows, river edges, and shaded woodland borders.",
    description: "Valerian is a tall, hardy perennial herb with finely divided dark-green leaves and clusters of pinkish-white vanilla-scented flowers. It is grown primarily for its thick, knobby root system which emits a strong, pungent, musky aroma rich in sedative valerenic acids.",
    image_keywords: "Valerian plant with white flowers, medicinal root harvest, Valeriana officinalis in forest",
    model_keywords: "Valerian tall herb with feathered dark-green leaves, tiny terminal pale-pink flower domes, and roots",
    stemColor: "#397843",
    leafColor: "#295730",
    flowerColor: "#fcebf0",
    growthTimeDays: 11,
    proceduralType: "root-stem",
    variations: [
      "Anthos (Selected European cultivar with high level of calming valerenic essential oil in rhizomes)",
      "Standard Valeriana (Classic robust garden perennial, extremely popular among sleep therapists)"
    ],
    useful_parts: [
      { part: "Rhizomes & Roots", use: "Dried and powdered for deeply calming sedative tea, tinctures, and sleep capsules" },
      { part: "Umbel Flowers", use: "Used in light sleep pillow inserts and mild calming flower essences" }
    ],
    most_useful_part: "Rhizomes & Roots",
    growth_stages_info: [
      { stage: "Hairy Leaf Rosette", description: "Sown seed sprouts, slowly growing a ground-hugging cluster of finely pinnate dark leaflets.", duration: "1-3 Months" },
      { stage: "Flower Bolting", description: "A hollow ribbed flower stalk sprouts upward up to 5 feet high, displaying vanilla-scented pinkish domes.", duration: "3-8 Months" },
      { stage: "Root Harvesting", description: "Roots are dug up during autumn of the second year when active valerenic concentrations peak.", duration: "9+ Months" }
    ]
  },
  {
    common_name: "St. John's Wort",
    botanical_name: "Hypericum perforatum",
    family: "Hypericaceae",
    uses: [
      "Taken as standardized extract capsules to support mild-to-moderate mood balance",
      "Applied as deep red infused oil to quickly relieve nerve shingle pain and bruises",
      "Brewed as daily tea to manage physical transition during menopause"
    ],
    benefits: [
      "Helps keep healthy levels of serotonin and dopamine in the nervous system",
      "Contains hypericin, a powerful organic compound that tones the central nervous system",
      "Soothes localized nerve irritation and dermal cellular tension"
    ],
    cultivation: "Sow seeds in sandy, well-draining, nutrient-poor soils. St. John's Wort is highly adaptive and thrives with minimal fertilization or high composting oversight, quickly self-seeding.",
    climate: "Succeeds in dry, open fields, sunny roadsides, and meadows within temperate to warm continental climate zones.",
    description: "St. John's Wort is an herbaceous perennial featuring small, oblong leaves that appear 'perforated' with translucent glands when held to the light. It produces clusters of five-petaled, bright yellow flowers that bleed blood-red hypericin pigment when crushed, celebrated for calming mood and nerves.",
    image_keywords: "St John's Wort plant, yellow five-petaled flowers with tiny oil dots on leaves",
    model_keywords: "St John's wort herb model, straight stalks, holding many small yellow star flowers with long stamens",
    stemColor: "#704f32",
    leafColor: "#3c6b3e",
    flowerColor: "#fad741",
    growthTimeDays: 6,
    proceduralType: "flowering-herb",
    variations: [
      "Topas (Premium pharmaceutical cultivar, selected for exceptional yield of hypericin and hyperforin compounds)",
      "Elixir (Resilient drought-tolerant ornamental selection, dense yellow summer flowers)"
    ],
    useful_parts: [
      { part: "Flowering Tops", use: "Extracted in oil/rub for joint-nerve repair, or taken as supplement for daily mood regulation" },
      { part: "Leaves", use: "Infused with lemon balm in general calming day-tea mixes" }
    ],
    most_useful_part: "Flowering Tops",
    growth_stages_info: [
      { stage: "Bipinnate Foliage", description: "A tight bush of branched stalks with tiny opposite dotted leaves emerges from root clumps.", duration: "1-3 Months" },
      { stage: "Golden Star Blooming", description: "Starry yellow flowers with tiny black hypericin dots open around late June.", duration: "3-5 Months" },
      { stage: "Oil Harvest", description: "Flowering stems are cut and steeped in carrier oil, turning the liquid a deep, luxurious ruby red.", duration: "5+ Months" }
    ]
  },
  {
    common_name: "Elderberry",
    botanical_name: "Sambucus nigra",
    family: "Adoxaceae",
    uses: [
      "Simmered as syrup to protect family immunity and soothe winter sore throats",
      "Brewed as warm berry tea to drain congested sinus fields and dry colds",
      "Used as antioxidant toner wash to calm inflamed, aging facial tissues"
    ],
    benefits: [
      "Power-packed with anthocyanins that block viral keys from entering cells",
      "Promotes fluid thinning to clear heavy respiratory congestion",
      "Soothes systemic fever spikes by encouraging healthy perspiration"
    ],
    cultivation: "Plant sapling shrubs in moist, highly organic, clay-rich soil. Provide plenty of space for root spreading and water regularly during active fruiting seasons.",
    climate: "Temperate and cool woodland environments. Thrives in sunny wetland borders, moist forest valleys, and partial midday shade.",
    description: "Elderberry is a large deciduous shrub or small tree bearing flat-topped clusters of creamy white flowers (elderflowers) that ripen into dense clusters of glossy dark-purple berries. Deeply rooted in European folklore, it is leading dietary medicine for fighting winter influenza.",
    image_keywords: "Elderberry bush, Sambucus nigra plant with major flat clusters of ripe dark-purple berries",
    model_keywords: "Elderberry shrub model with woody branches, pinnate leaves, and heavy hanging dark-purple berry clusters",
    stemColor: "#706d63",
    leafColor: "#3d573d",
    flowerColor: "#ffffff",
    growthTimeDays: 14,
    proceduralType: "shrub",
    variations: [
      "Haschberg (Standard European commercial variety, noted to produce large fruit yields of heavy anthocyanin berries)",
      "Samyl (Specifically crossed to yield exceptionally large flat elderflower clusters with rich antioxidant content)"
    ],
    useful_parts: [
      { part: "Ripe Berries (Cooked)", use: "Must be cooked to neutralize lock-compounds; processed into immune syrup, throat gummies, and tea" },
      { part: "Elderflowers", use: "Steeped fresh in summer water for skin toning, running fever relief, and fragrant syrups" }
    ],
    most_useful_part: "Ripe Berries (Cooked)",
    growth_stages_info: [
      { stage: "Umbel Blossoming", description: "Wide, flat, plate-like umbrella clusters of tiny star-shaped white blossoms open in late spring.", duration: "1-3 Months" },
      { stage: "Berry Ripening", description: "Tiny green bead fruits swell and deepen into deep wine-red and shiny purplish-black clusters.", duration: "3-5 Months" },
      { stage: "Deciduous Shedding", description: "Harvest completes, and the woody shrub drops leaves to hibernate during cold snowy winters.", duration: "6+ Months" }
    ]
  },
  {
    common_name: "Milk Thistle",
    botanical_name: "Silybum marianum",
    family: "Asteraceae",
    uses: [
      "Taken as standardized extract capsules to support deep liver cells rejuvenation",
      "Brewed as seed infusion to protect cells from toxic metabolic load and alcohols",
      "Consumed to help alleviate persistent skin issues like liver spot blemishes"
    ],
    benefits: [
      "Contains Silymarin, which blocks liver-invader entry channels and repairs damage",
      "Spurs healthy protein synthesis within liver cells (hepatocytes)",
      "Aids natural bile flow to improve digestion of fats and lipids"
    ],
    cultivation: "Sow seeds in average, heavy clay or sandy soils. Milk Thistle is highly competitive, develops thick defensive prickles, and requires minimal moisture or fertilization once established.",
    climate: "Warm dry regions. Easily handles drought and harsh sunshine, establishing deeply in fields, old pastures, and clearings.",
    description: "Milk Thistle is a striking annual or biennial herb featuring large, prickly, dark-green leaves prominently marbled with milk-white veins, topped by spiky magenta flower heads. Its seeds contain silymarin, a medically revered hepatoprotective agent.",
    image_keywords: "Milk thistle plant, Silybum marianum purple spiky flowers with marbled white-veined leaves",
    model_keywords: "Milk thistle spiky herb model, large jagged white-veined leaves, topped by spiky purple blossoms",
    stemColor: "#417d47",
    leafColor: "#336137",
    flowerColor: "#b53e94",
    growthTimeDays: 7,
    proceduralType: "flowering-herb",
    variations: [
      "Karan (High-silymarin pharmaceutical variety, developed for standard medical crop farming in Europe)",
      "Standard Marianum (Robust wild thistle, exceptional architectural form, highly defensive prickles)"
    ],
    useful_parts: [
      { part: "Hard Seeds", use: "Ground down to extract medically active silymarin for liver repair, bile flow, and blood detoxification" },
      { part: "Young Spiky Leaves", use: "Thorns stripped and eaten as bitter liver-purifying spring salad greens" }
    ],
    most_useful_part: "Hard Seeds",
    growth_stages_info: [
      { stage: "White-veined Rosette", description: "Grows a flat ground rosette of sharp lobed leaves detailed with gorgeous milky white marbling.", duration: "1-3 Months" },
      { stage: "Thistle Bolt", description: "A stout central flower stalk shoots up to 5 feet high, terminating in spiky magenta flower heads.", duration: "3-5 Months" },
      { stage: "Seed Fluffing", description: "Flowering heads dry, bursting into white cotton-fluff dandelion-like capsules holding hard seeds.", duration: "5-6 Months" }
    ]
  },
  {
    common_name: "Lemon Balm",
    botanical_name: "Melissa officinalis",
    family: "Lamiaceae",
    uses: [
      "Steeped as fresh, aromatic leaf tea to calm hyperactive heart palpitations",
      "Applied as skin cream to soothe localized cold sores and lip blisters",
      "Crushed fresh on clothing to repel annoying pests and mosquitoes safely"
    ],
    benefits: [
      "Inhibits brain GABA transaminase to naturally reduce mental tension",
      "Exhibits strong antiviral action against Herpes simplex (cold sores)",
      "Lifts mood, clears persistent brain fog, and increases mental focus spans"
    ],
    cultivation: "Scatter seeds or split roots in rich, compost-mixed, moisture-retaining soil. Lemon balm is a gentle, bushy grower that enjoys plenty of moisture and partial afternoon shade.",
    climate: "Temperate to warm subtropical climates. Prefers cool mornings and shaded afternoons, thriving indoors on sunny windowsills or in kitchen herb pots.",
    description: "Lemon Balm is a sweet, lemon-scented perennial herb with square stems, opposite ovate crinkled leaves, and small cream-colored blossoms. Celebrated for its bright, uplifting lemony aroma, it is a staple tranquilizer for modern lifestyle stress.",
    image_keywords: "Lemon balm plant under shade, crinkled green leaves with a fresh citrus lemony scent",
    model_keywords: "Lemon balm potted herb model, light green crinkled serrated leaves, bushy dense shape, tiny white flowers",
    stemColor: "#5fa364",
    leafColor: "#47944c",
    flowerColor: "#fcf9eb",
    growthTimeDays: 4,
    proceduralType: "shrub",
    variations: [
      "All Gold (Stunning ornamental variety with brilliant golden leaves, retaining sweet citrus perfume)",
      "Citronella (Selected for commercially high citronellol essential oil yield, strong mosquito repellent)"
    ],
    useful_parts: [
      { part: "Crinkled Leaves", use: "Infusions for sleep-palpitaton, cold sores, culinary flavoring, and insect defense" }
    ],
    most_useful_part: "Crinkled Leaves",
    growth_stages_info: [
      { stage: "Lemony Sprout", description: "Small seeds sprout under partial shade, releasing a sweet citrus aroma as the tiny rounded crinkled leaf pairs split.", duration: "1-3 Weeks" },
      { stage: "Bushy Soft Canopy", description: "Grows into a dense, beautifully rounded, bright green herbaceous clump of crinkled leaves.", duration: "3-10 Weeks" },
      { stage: "Floral Axils", description: "Tiny white or cream lip-blossoms appear in small clusters along the upper leaf node joints.", duration: "10+ Weeks" }
    ]
  },
  {
    common_name: "Yarrow",
    botanical_name: "Achillea millefolium",
    family: "Asteraceae",
    uses: [
      "Dusted as ground dry leaf powder to instantly stem superficial bleeding",
      "Brewed as hot tea during fevers to trigger skin sweating and relief",
      "Infused as wild astringent toner to tighten wide skin pores"
    ],
    benefits: [
      "Enriches achilleine, a natural blood-coagulating compound",
      "Causes safe skin sweating to resolve persistent high temperature chills",
      "Relieves digestive muscle spasms and painful menstrual cramps"
    ],
    cultivation: "Plant in dry, low-nutrition sandy soils under direct bright sunlight. Gotu Kola or Yarrow are highly resilient and handle poor soils without complex fertilizers; space roots for spreading.",
    climate: "Adaptive temperate fields. Withstands intense wind, severe drying droughts, and heavy winter freezes without issues.",
    description: "Yarrow is an erect, aromatic perennial herb featuring delicate, fern-like feathery leaves and flat, plate-like terminal clusters of tiny white, pink, or red flowers. Renowned since antiquity as 'militaris' for staunching soldier wounds, it is a premier first-aid herb.",
    image_keywords: "Yarrow flowers, Achillea millefolium white flat flower clusters and feathery green leaves",
    model_keywords: "Yarrow flowering herb model, feathered gray-green leaflets, with flat plates of white tiny flowers",
    stemColor: "#438048",
    leafColor: "#326636",
    flowerColor: "#ffffff",
    growthTimeDays: 5,
    proceduralType: "flowering-herb",
    variations: [
      "Cerise Queen (Beautiful rich rose-pink flower plates, highly active oil content, very ornamental)",
      "Standard Millefolium (Classic white wild first-aid herb, highest natural achilleine coagulation concentration)"
    ],
    useful_parts: [
      { part: "Feathery Leaves", use: "Direct coagulation application, febrifuge tea, and toning astringent wraps" },
      { part: "Flower Heads", use: "Inhaled in steam for allergy Relief, and distilled for blue chamazulene oil" }
    ],
    most_useful_part: "Feathery Leaves",
    growth_stages_info: [
      { stage: "Feathery Clump", description: "Thin, highly divided leaves resembling soft ferns sprout, forming a robust green ground rosette.", duration: "1-2 Months" },
      { stage: "Flower Stalking", description: "Tough ribbed stalks bolt vertically, branching at top to bear terminal flat-headed flower shields.", duration: "2-4 Months" },
      { stage: "Plated Blooming", description: "Hundreds of tiny white ray-flowers open tightly inside flat shields, attracting ladybugs.", duration: "4-6 Months" }
    ]
  },
  {
    common_name: "Hibiscus",
    botanical_name: "Hibiscus rosa-sinensis",
    family: "Malvaceae",
    uses: [
      "Brewed as deep crimson tart tea to lower core body heat in high summers",
      "Infused in organic oils to strengthen hair root systems and prevent early fall",
      "Applied as fresh petal mask for gentle natural tightening of facial skin"
    ],
    benefits: [
      "Supports mild dilation of blood vessels, naturally aiding healthy blood pressure",
      "Loaded with vitamin C and rich red anthocyanidins to slow age oxidation",
      "Inhibits complex sugars conversion to assist metabolic weight goals"
    ],
    cultivation: "Sow seeds or plant softwood cuttings in rich, humus-dense, moist loam soil. Water generously during dry, hot spells; prune after blooming to encourage bushier multi-flower growth.",
    climate: "Sunny tropical and subtropical zones. Requires rich direct sunlight, moist soils, and highly sensitive defense from freezing conditions.",
    description: "Hibiscus is a striking evergreen tropical shrub with glossy dark-green ovate leaves and large, trumpet-shaped, showy blossoms with prominent yellow-tipped stamens. Famous for its tart, vitamin-rich red tea, it is a global tonic for hair, skin, and cardiovascular health.",
    image_keywords: "Hibiscus flowers, red tropical trumpet blossoms with bright yellow pollen stamens",
    model_keywords: "Hibiscus tropical shrub model with shiny dark green leaves and huge red cup flowers",
    stemColor: "#615b51",
    leafColor: "#225925",
    flowerColor: "#e63541",
    growthTimeDays: 10,
    proceduralType: "shrub",
    variations: [
      "Rosa-Sinensis Red (Classic bright-red tropical flower, highest density of hair-toning mucilage)",
      "Hibiscus Sabdariffa (Roselle - succulent red calyxes, used globally for rich sour hibiscus herbal tea)"
    ],
    useful_parts: [
      { part: "Blossom Calyxes & Petals", use: "Brewed for tart cooling red tea, hair conditioning washes, and antioxidant face masks" },
      { part: "Glossy Leaves", use: "Crushed with water to create slippery, clarifying shampoo mucilage" }
    ],
    most_useful_part: "Blossom Calyxes & Petals",
    growth_stages_info: [
      { stage: "Glossy Branching", description: "Young shrub develops woody grey stalks and glossy dark-green leaves under full sun.", duration: "1-4 months" },
      { stage: "Bell Budding", description: "Pointed green buds form at the ends of upper branches, swelling into large red trumpet flower shapes.", duration: "4-6 Months" },
      { stage: "Petal Harvest", description: "Huge red flowers open for just 24 hours. Petals and thick red calyxes are picked daily and sun-dried.", duration: "6+ Months" }
    ]
  },
  {
    common_name: "Dandelion",
    botanical_name: "Taraxacum officinale",
    family: "Asteraceae",
    uses: [
      "Brewed as roasted dry root chunks to make caffeine-free medicinal coffee",
      "Consumed as bitter green leave salads to flush toxins from kidney fields",
      "Applied as bitter white stalk sap to naturally dry and resolve skin warts"
    ],
    benefits: [
      "Acts as a gentle, potassium-sparing natural fluid diuretic",
      "Spurs optimal liver detoxification, bile production, and digestion safety",
      "Rich in prebiotic inulin to support beneficial intestinal microflora"
    ],
    cultivation: "Extremely easy to grow in almost any soil type. Scatter seeds lightly on soil or lawn fields, keep moist, and harvest roots deeply during late autumn.",
    climate: "Extremely adaptable global temperate weed species. Grows in cracks, fields, and lawns; highly resistant to freezing, grazing, and cutting.",
    description: "Dandelion is a highly resilient perennial herb growing from a deep, fleshy taproot, producing a rosette of deeply lobed jagged leaves and hollow flower stalks topped by bright yellow composite flower heads. Often styled as a weed, every part of Dandelion is a deep detoxifying medicine.",
    image_keywords: "Dandelion plant, Taraxacum officinale yellow flower and jagged leaves with taproot",
    model_keywords: "Dandelion plant model with jagged flat green leaves, single hollow stem, and yellow flower head",
    stemColor: "#a3ab80",
    leafColor: "#39703d",
    flowerColor: "#fcd11e",
    growthTimeDays: 4,
    proceduralType: "flowering-herb",
    variations: [
      "Standard Officinale (Classic deeply serrated wild dandelion, high-inulin bitter taproot)",
      "Red Seeded Dandelion (Taraxacum erythrospermum - rare wild relative with deeply cut reddish-tinged leaves)"
    ],
    useful_parts: [
      { part: "Stout Taproot", use: "Roasted for liver-cleansing herbal coffee, and extracted for bitter fluid clearance" },
      { part: "Jagged Leaves", use: "Eaten fresh as nutritional bitter spring salad, rich in iron, calcium, and potassium" },
      { part: "Milky Stem Sap", use: "Direct spot application for dissolving minor skin warts" }
    ],
    most_useful_part: "Stout Taproot",
    growth_stages_info: [
      { stage: "Lion's Tooth Rosette", description: "Shed seed parachutes sprout quickly, forming deeply serrated leaves resembling a lion's teeth.", duration: "1-3 Weeks" },
      { stage: "Sunny Gold Bloom", description: "Hollow, milky stalks shoot from center, holding a bright golden flower cap that opens in mornings.", duration: "3-6 Weeks" },
      { stage: "Puffball Seeding", description: "Gold flower turns into a spectacular white geometric puffball globe of winged parachute seeds.", duration: "6-8 Weeks" }
    ]
  },
  {
    common_name: "Licorice",
    botanical_name: "Glycyrrhiza glabra",
    family: "Fabaceae",
    uses: [
      "Chewed as sweet, fibrous root sticks to instantly coat raw, painful throats",
      "Brewed as warm extract to settle intense acid reflux and gastric ulcers",
      "Added to medicine blends to harmonize and sweeten strong bitter tastes"
    ],
    benefits: [
      "Contains glycyrrhizin, which forms a thick, protective lining over irritated tissue folds",
      "Nourishes depleted adrenal gland networks during stressful burnouts",
      "Acts as clear expectorant to soothe hacking, dry, non-productive bronchial coughs"
    ],
    cultivation: "Plant root segments in highly deeply loosened, moist, sandy, organic soil. Needs at least 3 years to develop deep, sweet, medically potent roots before digging.",
    climate: "Warm temperate and subtropical river basins. Grows best in deep alluvial soil flats with blazing summers and mild damp winters.",
    description: "Licorice is an herbaceous perennial legume with pinnate leaves and pale blue, purple, or white flowers. Beneath the soil, it builds an extensive, sweet-flavored yellow root system containing glycyrrhizin, a compound up to fifty times sweeter than cane sugar, used as an adaptogen.",
    image_keywords: "Licorice plant, sweet yellow roots of Glycyrrhiza glabra harvested from ground",
    model_keywords: "Licorice herb plant, pinnate leaves, with thin underground golden sweet root systems visible",
    stemColor: "#80705b",
    leafColor: "#578051",
    flowerColor: "#cee4f5",
    growthTimeDays: 13,
    proceduralType: "root-stem",
    variations: [
      "Glabra Standard (Classic sweet European licorice, commercial standard for medicinals and sweets)",
      "Urals (Russian species, contains high levels of glycyrrhizin, prized for deep lung therapy)"
    ],
    useful_parts: [
      { part: "Sweet Yellow Root", use: "Chewing stick, hot demulcent tea, throat lozenges, and adrenal fatigue tonics" },
      { part: "Needle Leaves", use: "Applied as mild antibacterial paste to promote recovery of skin wounds" }
    ],
    most_useful_part: "Sweet Yellow Root",
    growth_stages_info: [
      { stage: "Feathered Herb", description: "Develops upright, reed-like branched stems with feathery pinnate leaflets in first summer.", duration: "1-12 Months" },
      { stage: "Root Branching", description: "Extensive networks of underground runners (stolons) spread, coloring roots a sweet golden yellow.", duration: "1-3 Years" },
      { stage: "Wood Digging", description: "Deep roots are harvested after the third autumn when sweet glycyrrhizin chemicals reach maximum density.", duration: "3+ Years" }
    ]
  },
  {
    common_name: "Sage",
    botanical_name: "Salvia officinalis",
    family: "Lamiaceae",
    uses: [
      "Prepared as hot gargle tea to eliminate throat pain and soothe tonsillitis",
      "Brewed to help manage menopause hot flashes and calm excessive night sweating",
      "Used as aroma smudges to clarify mental fatigue and improve concentration"
    ],
    benefits: [
      "Packed with rosmarinic acid, a potent astringent that drys up excessive throat mucus",
      "Contains thujone terpenes that deliver strong natural antiseptic and antimicrobial action",
      "Protects acetylcholine pathways in the brain to defend memory retention"
    ],
    cultivation: "Plant in dry, sandy, gravelly, alkaline soil with excellent water drainage. Avoid high composting or over-hydration which causes foliage mold and root decay.",
    climate: "Dry Mediterranean. Relishes bright radiant sunshine, adapts to dry winds, and can survive freezing snows once established.",
    description: "Sage is a woody, branching perennial subshrub with velvety, grey-green, wrinkled oblong leaves and spikes of blue to violet flowers. Highly prized in culinary arts and traditional European medicine, its name 'salvia' translates literally to 'to heal or save'.",
    image_keywords: "Sage plant, Salvia officinalis grey-green textured leaves in dry light",
    model_keywords: "Sage potted plant, velvety textured grey-green foliage clusters, small purple flower spikes",
    stemColor: "#8c8672",
    leafColor: "#607a63",
    flowerColor: "#956ff2",
    growthTimeDays: 7,
    proceduralType: "shrub",
    variations: [
      "Berggarten (Broad, large, exceptionally textured grey leaves, high yield of essential oils, non-flowering)",
      "Tricolor (Stunning ornamental variety with variegated green, white, and purple-magenta leaves)"
    ],
    useful_parts: [
      { part: "Velvety Leaves", use: "Fresh or dry for anti-sweat tea, sore throat gargles, brain longevity tonic, and spices" }
    ],
    most_useful_part: "Velvety Leaves",
    growth_stages_info: [
      { stage: "Velvety Stemming", description: "Young sprouted stalks shoot opposite pairs of distinctive wrinkled grey velvet leaves.", duration: "1-4 Weeks" },
      { stage: "Woody Bushing", description: "Lower stems become woody and tough, organizing into a resilient, fragrant grey-green dome.", duration: "1-6 Months" },
      { stage: "Lilac Florals", description: "Produces straight vertical purple spikes in early summer, attracting valuable garden bees.", duration: "6+ Months" }
    ]
  },
  {
    common_name: "Thyme",
    botanical_name: "Thymus vulgaris",
    family: "Lamiaceae",
    uses: [
      "Inhaled as steaming vapors to ease deep bronchitic and chesty coughs",
      "Applied as organic wash to resolve stubborn skin athlete's foot fungus",
      "Boiled in spring water as highly effective natural sanitizing spray"
    ],
    benefits: [
      "Extremely rich in Thymol, a biologically potent expectorant and antiseptic",
      "Relaxes tight chest muscles to decrease violent cough contractions",
      "Acts as a powerful adversary to bacteria that trigger dental plaque and tooth decay"
    ],
    cultivation: "Sow seeds or plant divisions in poor, well-draining dry soils. Needs full sun, minimal watering, and adapts perfectly to rock gardens or small terracotta pots.",
    climate: "Dry Mediterranean. Thrives in full solar heat, semi-dry soils, and cold winters, developing maximum essential oils under heat stress.",
    description: "Thyme is a low-growing, heavily branched evergreen perennial herb forming tight mats of tiny, aromatic, dark-green leaves and small terminal clusters of pinkish-lilac flowers. Its leaves are a premier source of thymol, a powerful respiratory soothing agent.",
    image_keywords: "Thyme herb plant, Thymus vulgaris small green leaves in dry gravel soil",
    model_keywords: "Thyme potted plant with multiple tiny thin trailing stems and dense miniature dark-green leaves",
    stemColor: "#7d5d4d",
    leafColor: "#3e6e42",
    flowerColor: "#ebb8d6",
    growthTimeDays: 4,
    proceduralType: "shrub",
    variations: [
      "French Summer (Compact, sweet aromatic flavor, highly rich in thymol respiratory oil, culinary grade)",
      "Lemon Thyme (Thymus citriodorus - distinctive yellow-edged leaves with a delicious, bright citrus aroma)"
    ],
    useful_parts: [
      { part: "Miniature Leaves", use: "Chesty cough teas, anti-fungal skin washes, sanitizers, and culinary kitchen spices" }
    ],
    most_useful_part: "Miniature Leaves",
    growth_stages_info: [
      { stage: "Miniature Sprouting", description: "Extremely tiny seeds sprout slowly in warm sand, forming delicate thread-like green stems.", duration: "1-3 Weeks" },
      { stage: "Trailing Mat", description: "Spreads horizontally, branching miniature stems covered in intensely aromatic tiny green leaves.", duration: "3-10 Weeks" },
      { stage: "Lilac Clusters", description: "Tiny pinkish-purple lip flowers bloom at the stem tips, packing the plant with thyme essential oils.", duration: "10+ Weeks" }
    ]
  },
  {
    common_name: "Fenugreek",
    botanical_name: "Trigonella foenum-graecum",
    family: "Fabaceae",
    uses: [
      "Soaked seeds eaten on empty stomach to stabilize blood sugar parameters",
      "Crushed as warm seed paste to clear deep cystic skin boils and acne",
      "Brewed as golden seed tea to naturally stimulate milk flow in nursing mothers"
    ],
    benefits: [
      "High in soluble glucomannan fibers that slow carbohydrate gut assimilation",
      "Contains organic saponins that naturally regulate fasting blood glucose",
      "Delivers rich anti-inflammatory mucilage to soothe gut and airway tissues"
    ],
    cultivation: "Sow seeds directly in rich, well-drained, average loam soil. Fenugreek is a fast-growing annual that improves soil nitrogen levels, requiring moderate watering and full sun.",
    climate: "Prefers mild, dry winters and warm, sunny growing seasons. Thrives in dry tropical and subtropical flatlands.",
    description: "Fenugreek is an upright annual herb with light-green clover-like trifoliate leaves, small white flowers, and long, slender, sickle-shaped seed pods. Its golden-brown, hard, angular seeds possess a sweet, maple-like aroma rich in metabolic cleansing compounds.",
    image_keywords: "Fenugreek seeds and young clover-like green plants green leaves and pods",
    model_keywords: "Fenugreek plant, erect clover-like leaves, white pea blossoms, and sickle-shaped pods",
    stemColor: "#5da162",
    leafColor: "#4ca652",
    flowerColor: "#faf6db",
    growthTimeDays: 8,
    proceduralType: "flowering-herb",
    variations: [
      "Kasuri Methi (Highly aromatic dwarf variety with exceptional terpene scent, harvested for dry leaf spices)",
      "Standard Foenum-Graecum (Fast-growing crop variety, grown mainly for heavy harvest of golden hard seeds)"
    ],
    useful_parts: [
      { part: "Angular Seeds", use: "Soaked seeds for blood sugar, nursing milk teas, and anti-swelling hair paste" },
      { part: "Clover-like Leaves", use: "Consumed fresh as high-fiber iron-rich liver-toning greens" }
    ],
    most_useful_part: "Angular Seeds",
    growth_stages_info: [
      { stage: "Three-leaf Clover", description: "Large seeds sprout in 3 days, shooting up succulent light-green stalks with clover leaflets.", duration: "1-2 Weeks" },
      { stage: "Sickle Podding", description: "White pea-like flowers emerge, developing into long, slender, curved sickle seed pods.", duration: "2-8 Weeks" },
      { stage: "Golden Seed Shed", description: "Stems yellow and dry, while sickle pods turn amber, holding hard aromatic golden seeds.", duration: "8-12 Weeks" }
    ]
  }
];

export const PREPARATION_GUIDES: Record<string, { title: string; instructions: string[]; dosage_and_caution: string }> = {
  "Tulsi": {
    title: "How to Make Fresh Healing Tulsi Leaf Juice & Hot Infusion",
    instructions: [
      "Harvest 10-15 fresh, clean, dark-green Krishna or Rama Tulsi leaves in the morning.",
      "For Juice: Wash thoroughly, crush using a stone mortar and pestle with 2-3 drops of pure water, and squeeze through clean sterile muslin cloth.",
      "For Tea: Crush leaves slightly, steep in 1 cup of freshly boiled mineral water for 5-7 minutes, then cover the cup to trap the volatile essential oils."
    ],
    dosage_and_caution: "Take 1-2 teaspoons of fresh juice with 1/2 teaspoon of organic honey on an empty stomach. For tea, sip 1 cup warm. Caution: Excessive intake may lower blood glucose; consult your healthcare provider if pregnant."
  },
  "Amla": {
    title: "How to Prepare Immune-Boosting Raw Amla Juice & Restorative Powder",
    instructions: [
      "Select 2-3 firm, glossy, translucent green Amla (Gooseberry) fruits.",
      "For Juice: Cut into small pieces, discard the inner stony seed, and blend the fibrous pulp with 1/2 cup of lukewarm mineral water.",
      "Strain through a fine steel sieve or sterile cheesecloth, squeezing firmly to yield all active Vitamin C-rich liquids."
    ],
    dosage_and_caution: "Sip 20 ml with an equal amount of warm water in the morning. Best taken on an empty stomach. Caution: Avoid drinking chilled water immediately after. Highly acidic pulp may cause throat irritation in sensitive individuals."
  },
  "Chamomile": {
    title: "How to Brew Deep Restorative Chamomile Sleep Tea",
    instructions: [
      "Measure 2 teaspoons of dried organic Chamomile flower heads (or 1 bundle of wild fresh flowers).",
      "Place flowers in a ceramic teapot and pour 8 oz (1 cup) of freshly boiled water (ideal temperature 95°C/203°F).",
      "Cover with a tight-fitting lid immediately and steep for 5 to 8 minutes to prevent therapeutic chamazulene vapors from escaping."
    ],
    dosage_and_caution: "Drink 1 cup warm 30-45 minutes before sleep. Caution: Avoid if you are highly allergic to ragweed or other Asteraceae family plants."
  },
  "Aloe Vera": {
    title: "How to Extract Pure Active Aloe Vera Gel & Detoxifying Latex",
    instructions: [
      "Harvest a thick, mature, outer Aloe Vera spear leaf close to the soil base.",
      "Stand the leaf upright in a small bowl for 15-20 minutes to drain the yellow, bitter aloin latex sap entirely.",
      "Wash the leaf thoroughly, trim off the spike borders with a knife, peel back the green outer rinds, and spoon out the crystal-clear inner mucilaginous gel."
    ],
    dosage_and_caution: "Apply the gel topically for burns and dry skin. For internal gut cleansing, blend 2 tablespoons of clear gel with lime juice. Caution: Never consume the yellow bitter latex sap orally, as it is an extremely harsh laxative."
  },
  "Turmeric": {
    title: "How to Prepare Bioactive Golden Milk & Anti-Inflammatory Root Paste",
    instructions: [
      "Obtain a fresh, organic, high-curcumin Turmeric rhizome (tuber).",
      "For Golden Milk: Grate 1 inch of fresh root (or 1/2 teaspoon organic powder) into 1 cup of cow's milk or almond milk.",
      "Add a pinch of fresh-ground black pepper (vital to activate curcumin absorption) and 1/4 teaspoon of virgin coconut oil.",
      "Bring the mixture to a slow simmer for 10 minutes, then sweeten with honey once lukewarm."
    ],
    dosage_and_caution: "Drink 1 warm mug before resting. Caution: Curcumin can act as a blood thinner; consult a doctor if you are taking anticoagulants or scheduled for medical surgery."
  },
  "Ginger": {
    title: "How to Extract Warming Ginger Gingerol Elixir & Congestion Syrup",
    instructions: [
      "Select a plump, fresh, fibrous ginger rhizome root.",
      "Wash, peel, and thinly slice a 2-inch ginger segment.",
      "For Tea: Simmer slices in 2 cups of mineral water for 10-15 minutes on medium heat to extract pungent gingerol.",
      "For Syrup: Grate peeled ginger, squeeze out 1 tablespoon of strong juice, and blend with 1 tablespoon of raw hill honey."
    ],
    dosage_and_caution: "Enjoy 1-2 cups of ginger tea daily for motion sickness or sluggish digestion. For throat discomfort, take 1 teaspoon of the ginger-honey syrup. Caution: Do not exceed 4g dry equivalent per day if you suffer from gallbladder stones."
  },
  "Lavender": {
    title: "How to Prepare Soothing Lavender Flower Infusion & Calm Pillow Spritz",
    instructions: [
      "Collect 1-2 tablespoons of organic culinary lavender flower buds (clean and dried).",
      "For Tea: Steep buds in 1 cup of boiled water for 5 minutes. Keep covered.",
      "For Pillow Spritz: Steep 3 tablespoons of lavender buds in 1/2 cup of pure witch hazel or medical-grade isopropyl alcohol for 24 hours, then filter into a fine atomizer bottle."
    ],
    dosage_and_caution: "Sip tea slowly before bed, or spray pillow linen lightly before sleep. Caution: Do not ingest pure non-food grade essential oil. Discontinue if any skin redness develops."
  },
  "Neem": {
    title: "How to Make Antiseptic Neem Leaf Wash & Purifying Facial Paste",
    instructions: [
      "Gather 15-20 fresh, mature, bitter green serrated Neem leaves.",
      "For Skin Wash: Boil leaves in 2 liters of pure mineral water until the liquid turns a translucent deep green shade, then let cool.",
      "For Facial Acne Paste: Clean leaves thoroughly, grind with a stone pestle with a pinch of turmeric powder, and water until a thick, uniform paste forms."
    ],
    dosage_and_caution: "Use skin wash for organic bathing. Apply facial paste to active blemishes for 10-15 minutes before rinsing off. Caution: Internal consumption of neem juice is highly bitter and not recommended for young children or those seeking pregnancy."
  },
  "Peppermint": {
    title: "How to Make Cooling Menthol Peppermint Tea & Antispasmodic Inhalation",
    instructions: [
      "Harvest a cup of fresh Peppermint leaf runners.",
      "For Tea: Tear 10 leaves gently to bruise and release menthol. Steep in hot water for 5-7 minutes. Strain.",
      "For Steam: Place 15 bruised leaves in a wide glass bowl, pour boiling water, cover head with a towel, and inhale vapors."
    ],
    dosage_and_caution: "Drink 1 cup after heavy meals to ease bloating. Caution: Avoid if you suffer from severe acid reflux or hiatus hernia, as menthol relaxes the lower esophageal sphincter."
  },
  "Ashwagandha": {
    title: "How to Prepare Restorative Ashwagandha Moon Milk Tonic",
    instructions: [
      "Sustain 1 teaspoon of high-grade organic Ashwagandha root powder.",
      "In a small saucepan, warm 1 cup of warm whole milk or oat milk.",
      "Whisk in the root powder, a pinch of nutmeg, a pinch of green cardamom, and 1/2 teaspoon of ghee (clarified butter) or almond butter.",
      "Simmer on low heat for 5 minutes to fully synthesize the adaptogenic withanolide compounds."
    ],
    dosage_and_caution: "Sip warm 1 hour before bedtime to regulate circadian sleep. Caution: Do not take if you have hyperthyroidism or active autoimmune disorders."
  },
  "Rosemary": {
    title: "How to Brew Rosemary Hair Follicle Rinse & Memory-Boosting Infusion",
    instructions: [
      "Cut 2-3 fresh sprigs of needle-like Rosemary herb.",
      "For Hair Rinse: Simmer sprigs in 3 cups of water for 15 minutes until dark amber. Cool and filter into a container.",
      "For Tea: Steep 1 sprig in hot water for 5 minutes. Remove stem before drinking."
    ],
    dosage_and_caution: "Pour the cooled hair rinse over the scalp after shampooing and massage gently. Sip 1 cup tea in the morning for mental alertness. Caution: Speak to a doctor if you have epilepsy or high blood pressure."
  },
  "Ginkgo Biloba": {
    title: "How to Brew Ginkgo Leaf Infusion for Cognitive Circulation",
    instructions: [
      "Gather 1 tablespoon of clean, dried Ginkgo Biloba fan-leaves.",
      "Pour 1 cup of hot boiled water over the leaves in a tea infuser.",
      "Allow to steep covered for 10 minutes to release vascular-protective flavonoids."
    ],
    dosage_and_caution: "Drink 1 cup in the afternoon for memory support. Caution: Ginkgo contains ginkgolic acid and potent blood-thinning compounds. Avoid completely if taking blood thinners."
  },
  "Echinacea": {
    title: "How to Brew Echinacea Immunity Extract & Throat-Soothe Gargle",
    instructions: [
      "Collect 1 tablespoon of dried Echinacea (purple coneflower) flowers, root, and leaves.",
      "Add to 1 cup of boiling water and simmer gently on low heat for 10 minutes.",
      "Strain and add a squeeze of fresh lemon juice."
    ],
    dosage_and_caution: "Drink 1-3 cups daily at the very first onset of cold or respiratory symptoms. Do not take continuously for more than 10-14 days. Caution: Avoid if you have systemic lupus or tuberculosis."
  },
  "Ginseng": {
    title: "How to Steam High-Energy Ginseng Root Decoction",
    instructions: [
      "Procure 3-5 thin slices of mature, high-grade Korean or American Ginseng root.",
      "Place root slices in a double boiler with 1.5 cups of mineral water.",
      "Cover tightly and steam gently for 1 hour to yield a rich, adaptogenic, warm tonic."
    ],
    dosage_and_caution: "Drink 1 cup of the warm decoction in the morning to fight fatigue. Avoid late-night intake. Caution: Can interact with diabetic medications and elevate blood pressure."
  },
  "Moringa": {
    title: "How to Prepare Fresh Moringa Leaf Elixir & Power Powder",
    instructions: [
      "Strip fresh, tiny, bright-green Moringa leaflets from their branching stems.",
      "For Fresh Juice: Blend 1/2 cup of leaflets with 1 cup of pure water and a squeeze of lemon. Sift out fibrous strands.",
      "For Powder: Dry leaves in shade away from direct heat until crispy, then grind to a bright-green fine powder."
    ],
    dosage_and_caution: "Take 1 teaspoon of powder in smoothies or warm water daily. Caution: Do not consume Moringa root bark, which contains toxic alkaloids."
  },
  "Garlic": {
    title: "How to Activate & Prepare Therapeutic Raw Garlic Honey",
    instructions: [
      "Peel 2-3 cloves of fresh, organic Garlic.",
      "Crush the cloves flat on a wooden cutting board, keeping them exposed to air for 10 minutes (vital to activate the therapeutic enzyme Allicin).",
      "For cold relief: Mix the crushed cloves with 1 tablespoon of raw thyme honey."
    ],
    dosage_and_caution: "Slowly chew the raw garlic-honey mixture at the first sign of thick congestion. Caution: Extremely heating; avoid consuming on a completely empty stomach if you suffer from gastric acidity."
  },
  "Gotu Kola": {
    title: "How to Make Gotu Kola Brain-Tasting Juice",
    instructions: [
      "Harvest a handful of fresh, spade-like, green Gotu Kola leaves.",
      "Wash leaf stems carefully, then grind using a stone pestle with a little coconut water.",
      "Strain the thick green liquid through muslin cloth. Blend with a pinch of palm sugar."
    ],
    dosage_and_caution: "Drink 15-30 ml on an empty stomach for brain and circulation support. Caution: Excess dosage can cause temporary dizziness or mild headache."
  },
  "Calendula": {
    title: "How to Prepare Soothing Calendula Flower Infused Oil",
    instructions: [
      "Dry fresh bright orange Calendula (marigold) flower heads completely.",
      "Pack dry petals into a clean, sterile glass jar, and cover completely with cold-pressed olive or sweet almond oil.",
      "Seal tightly and sit in a warm sunlit window for 4-6 weeks, shaking daily, then sift out petals."
    ],
    dosage_and_caution: "Apply the gold-tinted oil topically for eczema, minor cuts, and baby rashes. Caution: For topical use only. Do not apply directly to open, bleeding wounds."
  },
  "Valerian": {
    title: "How to Brew Warming Valerian Sleep Root Tea",
    instructions: [
      "Measure 1 teaspoon of dried Valerian root chunks (has a strong, earthy, cheese-like aroma).",
      "Add root to 1 cup of room-temperature water and bring to a very gentle simmer for 7-10 minutes. Avoid a rolling boil as it breaks active properties.",
      "Strain and add a drop of honey or lemon balm leaves to round out the pungent taste."
    ],
    dosage_and_caution: "Drink 1 cup warm 1 hour before bed. Caution: Can cause mild drowsiness next morning; do not drive immediately after taking."
  },
  "St. John's Wort": {
    title: "How to Prepare Red-Hued Hypericin Skin Oil",
    instructions: [
      "Harvest fresh, bright-yellow St. John's Wort flower heads in summer.",
      "Crush flower heads slightly until red pigment (hypericin) appears. Pack loosely in a glass jar.",
      "Cover with organic olive oil and leave in clear, warm sunlight for 4 weeks until oil turns a gorgeous ruby-red color."
    ],
    dosage_and_caution: "Apply topically to soothe nerve pain, mild shingles, and minor burns. Caution: Causes photosensitivity; do not expose treated skin to intense sunlight. Avoid oral use without medical supervision."
  },
  "Elderberry": {
    title: "How to Brew Elderberry Immunity Syrup",
    instructions: [
      "Obtain 1/2 cup of clean, dark-blue, dried Elderberries.",
      "Add berries to 2 cups of water with a cinnamon stick, clove, and a piece of ginger, bringing to a boil.",
      "Simmer covered on low heat for 40 minutes until liquid is reduced by half. Mash berries, strain, and mix with equal parts honey."
    ],
    dosage_and_caution: "Take 1 tablespoon daily for immunity. Caution: Never consume raw elderberries, leaves, or stems, as they contain cyanide-inducing glycosides."
  },
  "Milk Thistle": {
    title: "How to Make Cracked Milk Thistle Seed Powder",
    instructions: [
      "Measure 1 tablespoon of hard, shiny Milk Thistle seeds.",
      "Crack seeds open using a clean coffee grinder, mortar, or pepper mill immediately before use to prevent active Silymarin oils from oxidizing.",
      "Blend the ground seeds into a warm bowl of oatmeal, yogurt, or warm milk."
    ],
    dosage_and_caution: "Take 1 tablespoon ground seeds daily with food for liver tissue repair. Caution: Mild digestive laxative effect may occur."
  },
  "Lemon Balm": {
    title: "How to Brew Restorative Lemon Balm Calm Tea",
    instructions: [
      "Tear a handful of fresh lemon-scented Lemon Balm leaves.",
      "Steep in 1 cup of hot water for 10 minutes. Keep the mug covered.",
      "Combine with a squeeze of fresh lime juice and drink warm."
    ],
    dosage_and_caution: "Drink 1-3 cups daily to soothe anxiety and mild distress. Caution: Individuals with hypothyroidism should use caution, as it may lower thyroid-stimulating hormone levels."
  },
  "Yarrow": {
    title: "How to Apply Styptic Yarrow Leaf Poultice & Febrifuge Infusion",
    instructions: [
      "Gather fresh feathery Yarrow leaves and white flowers.",
      "For Bleeding/Poultice: Wash leaves, chew slightly or crush in palms, and press directly onto light clean flesh cuts to quickly stop blood flow.",
      "For Tea: Steep dried leaves in hot water for 8 minutes to stimulate cooling sweat during a light fever."
    ],
    dosage_and_caution: "Sip 1 warm cup to reduce fever. Caution: Do not use during pregnancy, as yarrow stimulates uterine muscles."
  },
  "Hibiscus": {
    title: "How to Prepare Tart Red Hibiscus Flower Cooler",
    instructions: [
      "Sift 3-4 dried red Hibiscus calyces (petals).",
      "Brew in 2 cups of boiling water for 10 minutes until liquid turns deep ruby-red.",
      "Add a pinch of cinnamon, lime slice, maple syrup, and chill with ice."
    ],
    dosage_and_caution: "Enjoy 1 glass daily to support vascular tone and healthy blood pressure. Caution: Has mild estrogenic properties; avoid during pregnancy."
  },
  "Dandelion": {
    title: "How to Make Roasted Dandelion Root Coffee",
    instructions: [
      "Dig up long, thick, deep Dandelion roots from organic unsprayed soil.",
      "Wash roots cleanly, chop into small 1/4-inch segments, and roast in an oven at 350°F until dark brown and aromatic.",
      "Grind into a fine powder and brew in a French press like standard coffee."
    ],
    dosage_and_caution: "Drink 1 mug in the morning as a prebiotic liver cleanser. Caution: Acts as a strong biological diuretic; increase water intake."
  },
  "Licorice": {
    title: "How to Prepare Soothing Licorice Root Decoction",
    instructions: [
      "Measure 1 teaspoon of shredded sweet Licorice root.",
      "Simmer root strands in 1 cup of water for 10 minutes. Strain.",
      "Sip warm to coat tickling, irritated throat cells."
    ],
    dosage_and_caution: "Sip slowly to soothe sore throats. Caution: Avoid completely if you have high blood pressure or kidney disease, as glycyrrhizin can affect potassium balance."
  },
  "Sage": {
    title: "How to Brew Antiseptic Sage Sore Throat gargle",
    instructions: [
      "Bruise 5-6 fresh fuzzy Sage leaves.",
      "Steep in 1/2 cup of boiling water for 10 minutes. Mix in 1/2 teaspoon of sea salt.",
      "Use as a warm herbal throat gargle twice daily."
    ],
    dosage_and_caution: "Gargle warm and spit out. Caution: Sage contains thujone; do not ingest large quantities of sage tea continuously."
  },
  "Thyme": {
    title: "How to Brew Thyme Thujone Cough Infusion",
    instructions: [
      "Pinch 1 tablespoon of fresh or dried Thyme twigs.",
      "Brew in 1 cup of hot water for 10 minutes. Keep covered to trap the cough-clearing essential oils.",
      "Combine with honey and drink warm."
    ],
    dosage_and_caution: "Drink 1-2 cups slowly to relieve dry, spasmodic coughing fit. Caution: Do not ingest pure essential oil of thyme."
  },
  "Fenugreek": {
    title: "How to Soak Fenugreek Seed Elixir & Soothing Boils Poultice",
    instructions: [
      "Measure 1 teaspoon of golden Fenugreek seeds.",
      "For Elixir: Soak seeds in 1 cup of water overnight. Sip the bitter golden liquid on an empty stomach in the morning and chew seeds slowly.",
      "For Skin Paste: Grind soaked seeds with water until a gooey, anti-inflammatory mucic paste forms."
    ],
    dosage_and_caution: "Drink soaked seed water daily to stabilize blood sugar. Apply paste to active boils. Caution: May cause temporary gas or mild diarrhea in sensitive stomachs."
  }
};

// Enrich MEDICINAL_PLANTS with preparation guides
MEDICINAL_PLANTS.forEach(plant => {
  plant.preparation_guide = PREPARATION_GUIDES[plant.common_name];
});

export const VIRTUAL_TOURS: VirtualTour[] = [
  {
    id: "tour-immunity",
    title: "Ancient Immunity Amplifiers",
    description: "A guided journey visiting herbs that strengthen the body's natural defense barriers, guard cellular vitality, and fight off invaders.",
    category: "Immunity",
    stops: [
      {
        plantCommonName: "Tulsi",
        title: "The Celestial Adaptogen",
        audioNarration: "Welcome! We begin our defense tour at the sacred Tulsi alter. For centuries, this herb was placed at thresholds to purify breathing air. It increases the body's natural production of antibody molecules, providing a direct cellular shield. Breathe in its protective, spicy clove aroma.",
        educationalInfo: "Daily intake of Tulsi reduces free-radical tissue damage and primes immune cells (Natural Killer cells) for rapid activation."
      },
      {
        plantCommonName: "Turmeric",
        title: "The Golden Shield of Life",
        audioNarration: "Next, we gaze upon the broad leaves of Turmeric. Deep in the root network of this glowing plant is a brilliant yellow curcumin compound that targets systemic cellular inflammation, preventing external pathogens from taking root.",
        educationalInfo: "Enriching turmeric intake with black pepper increases curcumin bioavailability in the bloodstream by up to 2,000%."
      },
      {
        plantCommonName: "Ginger",
        title: "The Warming Digestive Guard",
        audioNarration: "Our third stop is the warming Reed of Ginger. Ginger acts as an immunological sweeping broom. It is rich in active gingerol, which breaks down warm congestive blockages and cleanses bacterial colonies on contact.",
        educationalInfo: "Gingerol acts by directly inhibiting respiratory syncytial virus replication, protecting soft lung tissue during seasonal weather changes."
      },
      {
        plantCommonName: "Amla",
        title: "The Infinite Source of Vitamin C",
        audioNarration: "We conclude this tour under the delicate crown of the Amla tree. Amla is the ultimate antioxidant container, housing one of the most concentrated forms of active Vitamin C known, keeping our bodies robust across seasons.",
        educationalInfo: "One tiny Amla gooseberry contains as much Vitamin C as 20 whole oranges, packed inside stable heat-resistant tannins."
      }
    ]
  },
  {
    id: "tour-calm",
    title: "Sovereigns of Tranquility & Calm",
    description: "A guided walk designed to lower cortisol, quiet a racing mind, and establish deep respiratory rhythms using restorative botanical secrets.",
    category: "Calm",
    stops: [
      {
        plantCommonName: "Chamomile",
        title: "The Golden-Domed Comforter",
        audioNarration: "Take a slow step into this sunny lawn. The gentle daisies you see are Chamomile. Their bright yellow cores contain apigenin, an organic compound that directly fits into brain receptor locks to soothe an overstimulated central nervous system.",
        educationalInfo: "Chamomile is scientifically proven to reduce generalized anxiety symptoms and restore refreshing slow-wave sleep cycles."
      },
      {
        plantCommonName: "Lavender",
        title: "Vibrations of Silvery Purple",
        audioNarration: "Settle next to the Lavender bush. The soothing scent of Lavender does not just tickle our senses—it actively signals our vagal nerve to lower blood pressure and slow racing heartbeats. Let its purple color wash your worries away.",
        educationalInfo: "Inhaling linalool in Lavender flowers triggers immediate parasympathetic activity, turning off the fight-or-flight response."
      },
      {
        plantCommonName: "Ashwagandha",
        title: "The Guardian of Depleted Adrenals",
        audioNarration: "We complete our calm walk at the quiet Ashwagandha shrub. Also called winter cherry, this heavy root acts as a physiological buffer, letting our adrenal glands recover from mental stress and cellular exhaustion.",
        educationalInfo: "Studies indicate daily organic Ashwagandha root decreases circulating cortisol (the primary stress hormone) by up to 30%."
      }
    ]
  },
  {
    id: "tour-skin",
    title: "Dermatological Pureness & Skin Care",
    description: "Discover clean, cooling herbs that nourish skin proteins, neutralize dermis flare-ups, and accelerate cellular recovery naturally.",
    category: "Skin",
    stops: [
      {
        plantCommonName: "Aloe Vera",
        title: "The Cooling Miraculous Spear",
        audioNarration: "Behold the thick, fleshy rosettes of Aloe Vera. Within these grey-green triangular spears lies a pristine crystal gel that instantly cool down thermal burns and supplies vital moisture directly to cellular skins without clogging.",
        educationalInfo: "Aloe gel contains glucomannan, a cell-rebuilding polysaccharide that boosts cellular growth and accelerates wound repair fourfold."
      },
      {
        plantCommonName: "Neem",
        title: "The Ancient Cleansing Canopy",
        audioNarration: "Stand beneath the medicinal tree canopy of Neem. Regarded as the 'Universal Cleanse', Neem's bitter serrated leaves hold powerful antimicrobial properties, working to eliminate dermis oils and acne-causing micro-organisms.",
        educationalInfo: "Neem contains mimetic compounds that regulate dermal sebum production and destroy bacterial cell walls of inflammatory acne."
      }
    ]
  }
];
