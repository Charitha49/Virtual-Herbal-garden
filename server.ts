import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
import { MEDICINAL_PLANTS } from './src/data/plants';

// Load environment configuration variables
dotenv.config();

// Intelligent Offline Scholar Engine helper function
function getOfflineResponse(prompt: string): string {
  const query = prompt.toLowerCase();
  
  // Clean up punctuation to improve keyword matching
  const cleanQuery = query.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, " ");

  // 1. Check for specific plant matches in the query
  const matchedPlants = MEDICINAL_PLANTS.filter(p => {
    const name = p.common_name.toLowerCase();
    const botName = p.botanical_name.toLowerCase();
    return cleanQuery.includes(name) || cleanQuery.includes(botName) || (name === 'aloe vera' && cleanQuery.includes('aloe'));
  });

  let response = "";

  if (matchedPlants.length > 0) {
    const p = matchedPlants[0];
    
    // Determine the user's specific curiosity regarding the plant
    const isCultivation = cleanQuery.includes('grow') || cleanQuery.includes('cultivate') || cleanQuery.includes('soil') || cleanQuery.includes('garden') || cleanQuery.includes('water') || cleanQuery.includes('pot') || cleanQuery.includes('seed');
    const isClimate = cleanQuery.includes('climate') || cleanQuery.includes('weather') || cleanQuery.includes('temperature') || cleanQuery.includes('frost') || cleanQuery.includes('humidity') || cleanQuery.includes('sun');
    const isCompound = cleanQuery.includes('compound') || cleanQuery.includes('chemical') || cleanQuery.includes('active') || cleanQuery.includes('bioactive') || cleanQuery.includes('eugenol') || cleanQuery.includes('curcumin') || cleanQuery.includes('gingerol') || cleanQuery.includes('menthol') || cleanQuery.includes('linalool') || cleanQuery.includes('apigenin') || cleanQuery.includes('withanolide') || cleanQuery.includes('azadirachtin');
    const isSafety = cleanQuery.includes('safety') || cleanQuery.includes('warning') || cleanQuery.includes('toxic') || cleanQuery.includes('look alike') || cleanQuery.includes('lookalike') || cleanQuery.includes('side effect') || cleanQuery.includes('interaction') || cleanQuery.includes('contraindication') || cleanQuery.includes('danger');

    response += `### 🌿 Dr. Rosemary Forest's Scholar Report: **${p.common_name}** (*${p.botanical_name}*)\n\n`;
    response += `Based on our clinical ethnobotanical database, here are the detailed parameters for ${p.common_name} belonging to the **${p.family}** family:\n\n`;

    if (isCultivation) {
      response += `#### 🏡 Cultivation & Propagation Guidelines\n`;
      response += `* ${p.cultivation}\n\n`;
      response += `**Optimal Growth Stages Timeline:**\n`;
      p.growth_stages_info.forEach(s => {
        response += `* **${s.stage} (${s.duration}):** ${s.description}\n`;
      });
      response += `\n`;
    } else if (isClimate) {
      response += `#### ☀️ Climate & Environmental Parameters\n`;
      response += `* ${p.climate}\n\n`;
      response += `This specimen thrives best in conditions aligned with its native habitat, needing special protection against extreme frost or waterlogging depending on annual cycles.\n\n`;
    } else if (isCompound) {
      response += `#### 🧬 Bioactive Chemistry & Key Compounds\n`;
      response += `Each leaf of ${p.common_name} acts as a complex biochemical laboratory:\n`;
      p.benefits.forEach(b => {
        response += `* ${b}\n`;
      });
      response += `\n`;
      response += `The most clinically active parts are the **${p.most_useful_part}**.\n\n`;
    } else if (isSafety) {
      response += `#### ⚠️ Crucial Safety Guidance & Look-Alikes\n`;
      response += `* **Therapeutic Warnings:** Due to high concentrations of active bio-compounds, do not ingest in excessive quantities. Potent extracts should be introduced incrementally.\n`;
      response += `* **Traditional Contraindications:** Consult medical clinicians before administering alongside pharmaceuticals. Ensure children and pregnant individuals are supervised.\n`;
      if (p.common_name === "Peppermint") {
        response += `* **Toxic Look-Alike warning:** Beware of toxic Water Hemlock (*Cicuta*) which shares marshy habits, but lacks the distinct square stem, opposite serration, and intense cooling menthol fragrance of true mint.\n`;
      } else if (p.common_name === "Tulsi") {
        response += `* **Safety check:** Do not chew Tulsi leaves in excessive quantities for long periods, as the natural presence of mild iron and mercury compositions may cause dental enamel discoloration. Best brewed as a strained tea infusion.\n`;
      } else {
        response += `* **Identification parameters:** Verify exact leaf venation patterns and botanical aromas to avoid gathering wild toxic replicas.\n`;
      }
      response += `\n`;
    } else {
      // General full profile response
      response += `#### 📋 Herb Description\n`;
      response += `${p.description}\n\n`;
      
      response += `#### ✨ Proven Therapeutic Benefits\n`;
      p.benefits.forEach(b => {
        response += `* ${b}\n`;
      });
      response += `\n`;

      response += `#### 🍵 Traditional & Clinical Uses\n`;
      p.uses.forEach(u => {
        response += `* ${u}\n`;
      });
      response += `\n`;

      response += `#### 🌿 Useful Botanical Parts\n`;
      p.useful_parts.forEach(up => {
        response += `* **${up.part}:** ${up.use}\n`;
      });
      response += `\n`;

      response += `#### 🧬 Varietals & Cultivars\n`;
      p.variations.forEach(v => {
        response += `* ${v}\n`;
      });
      response += `\n`;
    }

    response += `*Offline Scholar Engine verified profile. Consult a certified medical practitioner or clinical physician before modifying any health regimens.*`;
    return response;
  }

  // 2. Symptom matching fallbacks
  const isCough = cleanQuery.includes('cough') || cleanQuery.includes('cold') || cleanQuery.includes('flu') || cleanQuery.includes('throat') || cleanQuery.includes('congestion') || cleanQuery.includes('lungs') || cleanQuery.includes('respiratory') || cleanQuery.includes('breathing') || cleanQuery.includes('immune') || cleanQuery.includes('flu') || cleanQuery.includes('immunity');
  const isSleep = cleanQuery.includes('sleep') || cleanQuery.includes('insomnia') || cleanQuery.includes('anxiety') || cleanQuery.includes('stress') || cleanQuery.includes('calm') || cleanQuery.includes('relax') || cleanQuery.includes('nerve') || cleanQuery.includes('cortisol') || cleanQuery.includes('tension');
  const isSkin = cleanQuery.includes('skin') || cleanQuery.includes('burn') || cleanQuery.includes('acne') || cleanQuery.includes('sunburn') || cleanQuery.includes('eczema') || cleanQuery.includes('rash') || cleanQuery.includes('dermatology') || cleanQuery.includes('hair') || cleanQuery.includes('dandruff');
  const isDigestive = cleanQuery.includes('digest') || cleanQuery.includes('stomach') || cleanQuery.includes('gut') || cleanQuery.includes('bloat') || cleanQuery.includes('nausea') || cleanQuery.includes('bowel') || cleanQuery.includes('laxative') || cleanQuery.includes('constipation') || cleanQuery.includes('acid') || cleanQuery.includes('heartburn') || cleanQuery.includes('sugar');

  if (isCough) {
    const tulsi = MEDICINAL_PLANTS.find(p => p.common_name === "Tulsi")!;
    const ginger = MEDICINAL_PLANTS.find(p => p.common_name === "Ginger")!;
    const garlic = MEDICINAL_PLANTS.find(p => p.common_name === "Garlic")!;
    const echinacea = MEDICINAL_PLANTS.find(p => p.common_name === "Echinacea")!;
    const elderberry = MEDICINAL_PLANTS.find(p => p.common_name === "Elderberry")!;
    const moringa = MEDICINAL_PLANTS.find(p => p.common_name === "Moringa")!;

    response += `### 💨 Dr. Rosemary Forest's Respiratory and Immune Therapy Guide\n\n`;
    response += `For respiratory congestion, colds, coughing, or boosting immune thresholds, our medical database highlights these vital botanical species:\n\n`;

    response += `1. **Tulsi** (*${tulsi.botanical_name}*):\n`;
    response += `   * *Biological Action:* Contains active **eugenol** and caryophyllene which act to relax tight bronchial tubes and provide deep anti-spasmodic dry cough relief.\n`;
    response += `   * *Preparation:* Steep 5-10 washed leaves in 200ml boiling water for 8 minutes.\n\n`;

    response += `2. **Echinacea** (*${echinacea?.botanical_name || 'Echinacea purpurea'}*):\n`;
    response += `   * *Biological Action:* High in **alkylamides** and chicoric acid, which actively bind to canabinoid CB2 receptors to trigger white blood cell replication, cutting down systemic cold durations.\n`;
    response += `   * *Preparation:* Decocted root chunks or alcohol tincture extracts introduced at the very initial onset of chills.\n\n`;

    response += `3. **Garlic** (*${garlic?.botanical_name || 'Allium sativum'}*):\n`;
    response += `   * *Biological Action:* Produces **allicin** upon mechanical crushing, a highly potent natural sulfur compound that destroys airborne bacterial cell walls.\n`;
    response += `   * *Preparation:* Crushed fresh raw cloves consumed immediately alongside olive oil to limit throat fire.\n\n`;

    response += `4. **Elderberry** (*${elderberry?.botanical_name || 'Sambucus nigra'}*):\n`;
    response += `   * *Biological Action:* Loaded with rich black **anthocyanidin** pigments that block viral envelope proteins (hemagglutinin spikes) from entering host cells.\n`;
    response += `   * *Preparation:* Dark syrups boiled thoroughly (never consume raw elderberries as they contain minor raw cyanogenic glycosides).\n\n`;

    response += `5. **Moringa** (*${moringa?.botanical_name || 'Moringa oleifera'}*):\n`;
    response += `   * *Biological Action:* The 'Miracle Tree' leaves carry exceptionally high levels of **isothiocyanates**, Vitamin C, and iron, reinforcing body cell walls against stress fatigue.\n\n`;

    response += `⚠️ **Clinical Safety Warning:** Persistent chest tightness or spike fevers lasting over 7 days require diagnostic stethoscopic inspection from a registered medical physician.`;
    return response;
  }

  if (isSleep) {
    const chamomile = MEDICINAL_PLANTS.find(p => p.common_name === "Chamomile")!;
    const lavender = MEDICINAL_PLANTS.find(p => p.common_name === "Lavender")!;
    const ashwa = MEDICINAL_PLANTS.find(p => p.common_name === "Ashwagandha")!;
    const valerian = MEDICINAL_PLANTS.find(p => p.common_name === "Valerian")!;
    const lemonBalm = MEDICINAL_PLANTS.find(p => p.common_name === "Lemon Balm")!;
    const sjw = MEDICINAL_PLANTS.find(p => p.common_name === "St. John's Wort")!;

    response += `### 🛌 Dr. Rosemary Forest's Sleep, Nerve, and Anxiety Sleep Restoration Guide\n\n`;
    response += `To quiet an over-stimulated central nervous system, naturally lower circulating stress hormones, or induce restorative slow-wave sleep cycles, we prescribe:\n\n`;

    response += `1. **Chamomile** (*${chamomile.botanical_name}*):\n`;
    response += `   * *Therapeutic Pathway:* Abundant in the flavonoid **apigenin**, which binds to brain GABA-A receptors, inducing general muscle relaxation and cognitive peace.\n`;
    response += `   * *Preparation:* Steep covered dried flowers for 10-15 minutes to prevent therapeutic volatile steam loss.\n\n`;

    response += `2. **Valerian** (*${valerian?.botanical_name || 'Valeriana officinalis'}*):\n`;
    response += `   * *Therapeutic Pathway:* Packed with **valerenic acid** which directly halts the breakdown of GABA in brain terminals, serving as a powerful natural tranquilizer.\n`;
    response += `   * *Preparation:* Rich, earthy root segments simmered for 15 minutes. Note: Produces a heavy, pungent, sweaty-socks geological aroma.\n\n`;

    response += `3. **St. John's Wort** (*${sjw?.botanical_name || 'Hypericum perforatum'}*):\n`;
    response += `   * *Therapeutic Pathway:* Holds active **hyperforin** and hypericin, which act to block the reuptake of serotonin, dopamine, and norepinephrine to lift chronic depression.\n`;
    response += `   * *Preparation:* Ground dried flowering tops steeped as tea or infused into red skin-care oils.\n\n`;

    response += `4. **Lemon Balm** (*${lemonBalm?.botanical_name || 'Melissa officinalis'}*):\n`;
    response += `   * *Therapeutic Pathway:* Rich in **rosmarinic acid** which blocks GABA-transaminase enzymes, lifting the spirit, clearing anxiety, and calming stress-induced heart flutters.\n\n`;

    response += `5. **Ashwagandha** (*${ashwa.botanical_name}*):\n`;
    response += `   * *Therapeutic Pathway:* Adaptogenic root with **withanolides** that directly re-sensitizes stress receptors and lowers adrenal cortisol exhaustion.\n\n`;

    response += `⚠️ **Critical Pharmacological Interventions Warning:** St. John's Wort is a strong inducer of hepatic CYP3A4 enzymes in the liver. It accelerates the breakdown of pharmaceuticals, which is a major contraindication alongside standard prescription drugs. Always consult a clinical doctor.`;
    return response;
  }

  if (isSkin) {
    const aloe = MEDICINAL_PLANTS.find(p => p.common_name === "Aloe Vera")!;
    const neem = MEDICINAL_PLANTS.find(p => p.common_name === "Neem")!;
    const gotuKola = MEDICINAL_PLANTS.find(p => p.common_name === "Gotu Kola")!;
    const calendula = MEDICINAL_PLANTS.find(p => p.common_name === "Calendula")!;

    response += `### 📸 Dr. Rosemary Forest's Dermatology, Scar and Cell-Repair Guide\n\n`;
    response += `To support skin protein matrices, accelerate wound closure, reduce cystic acne, or soothe flare-ups, our botanical index recommends:\n\n`;

    response += `1. **Aloe Vera** (*${aloe.botanical_name}*):\n`;
    response += `   * *Mechanism:* Crystal clear inner leaf gel contains **glucomannan** (a cellular polysaccharide) and growth hormones. These stimulate fibroblasts to synthesize new collagen, repairing tissue up to 4 times faster.\n`;
    response += `   * *Usage:* Slice fresh leaves and apply cold gelatinous pulp directly onto thermal burns or dry flaking regions.\n\n`;

    response += `2. **Calendula** (*${calendula?.botanical_name || 'Calendula officinalis'}*):\n`;
    response += `   * *Mechanism:* Carries massive counts of **carotenoids** and triterpenoids that promote blood capillary neo-vascularization, accelerating healing of raw scrapes and baby eczemas.\n`;
    response += `   * *Usage:* Slow-infused yellow flowers in cold-pressed sweet almond oil, applied as a dermal moisturizing salve.\n\n`;

    response += `3. **Gotu Kola** (*${gotuKola?.botanical_name || 'Centella asiatica'}*):\n`;
    response += `   * *Mechanism:* The 'Herb of Longevity' is rich in **asiaticoside**, which stimulates type-1 collagen synthesis, dramatically reducing historical skin scarring and stretch marks.\n\n`;

    response += `4. **Neem** (*${neem.botanical_name}*):\n`;
    response += `   * *Mechanism:* Rich in bitter **azadirachtin** which breaks down the cell membrane walls of *Propionibacterium acnes*, making it a premier organic purifying wash.\n\n`;

    response += `⚠️ **Clinical Patch Test Advice:** Always apply newly gathered wild botanical extracts or concentrated salves to a small 2cm patch on your inner forearm first to exclude individual severe allergic dermatitis.`;
    return response;
  }

  if (isDigestive) {
    const ginger = MEDICINAL_PLANTS.find(p => p.common_name === "Ginger")!;
    const peppermint = MEDICINAL_PLANTS.find(p => p.common_name === "Peppermint")!;
    const amla = MEDICINAL_PLANTS.find(p => p.common_name === "Amla")!;
    const licorice = MEDICINAL_PLANTS.find(p => p.common_name === "Licorice")!;
    const fenugreek = MEDICINAL_PLANTS.find(p => p.common_name === "Fenugreek")!;

    response += `### 🧪 Dr. Rosemary Forest's Gastrointestinal, Stomach and Metabolic Balance Index\n\n`;
    response += `For stomach spasms, acid reflux, ulcers, bloating, or managing glucose metabolism parameters:\n\n`;

    response += `1. **Ginger** (*${ginger.botanical_name}*):\n`;
    response += `   * *Mechanism:* Active **gingerols** interact with serotonin receptors in the gut tract to accelerate gastric emptying and quickly neutralize nausea and motion sickness.\n\n`;

    response += `2. **Peppermint** (*${peppermint.botanical_name}*):\n`;
    response += `   * *Mechanism:* Abundant in **menthol**, which blocks calcium channels in the smooth muscles of the digestive wall, acting as a direct antispasmodic for bloating flatulence.\n\n`;

    response += `3. **Licorice** (*${licorice?.botanical_name || 'Glycyrrhiza glabra'}*):\n`;
    response += `   * *Mechanism:* The root contains **glycyrrhizin** which naturally increases protective mucous secretions (demulcent), immediately coating gastric ulcers and soothing burning reflux.\n\n`;

    response += `4. **Fenugreek** (*${fenugreek?.botanical_name || 'Trigonella foenum-graecum'}*):\n`;
    response += `   * *Mechanism:* High in soluble galactomannan fiber and **saponins** that slow carbohydrate digestion in the small intestine, flattening blood glucose spikes after eating.\n\n`;

    response += `⚠️ **Clinical Contraindication Warning:** Extended therapeutic consumption of whole Licorice root extracts (containing glycyrrhizin) can trigger renal potassium depletion, leading to elevated blood pressure. Limit use to consecutive 4-week intervals or prefer DGL (Deglycyrrhizinated Licorice) supplements.`;
    return response;
  }

  // 3. Complete default fallback
  response += `### 🌿 Dr. Rosemary Forest: Botanical Scholar Dialogue\n\n`;
  response += `Greetings explorer! I have consulted our local botanical indexes and historical clinical registers. Let's discuss your question, or focus on a specific herb in our virtual garden.\n\n`;
  response += `Our garden is populated with thirty magnificent medicinal species:\n`;
  response += `* **Adaptogenic & Immune Boosters:** Tulsi (*Holy Basil*), Turmeric, Ginger, Amla (*Indian Gooseberry*), Moringa, Garlic, Echinacea, and Elderberry.\n`;
  response += `* **Nervines & Calm Creators:** Chamomile, Lavender, Lemon Balm, Valerian, and St. John's Wort.\n`;
  response += `* **Skin & Dermal Healers:** Aloe Vera succulent, Antimicrobial Neem, Calendula, and Gotu Kola.\n`;
  response += `* **Gut, Mental & Metabolic Vitalizers:** Peppermint, stress-reducing Ashwagandha, Ginkgo Biloba, Ginseng, Licorice, Sage, Thyme, and Fenugreek.\n\n`;
  response += `Feel free to ask me:\n`;
  response += `* *"Explain how to cultivate Chamomile inside small pots"* \n`;
  response += `* *"What are the bioactive chemical elements inside Tulsi leaves?"* \n`;
  response += `* *"Suggest natural remedies for dry coughs or seasonal allergies"* \n`;
  response += `* *"What is the primary difference between Krishna and Rama Tulsi?"* \n\n`;
  response += `*Dialogue served via the offline Scholar Engine. Always prioritize professional medical consults regarding physical distress.*`;
  
  return response;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Read request JSON payloads safely
  app.use(express.json());

  // Shared lazy-initialized Gemini SDK client holder
  let aiClient: GoogleGenAI | null = null;

  function getAiClient(): GoogleGenAI | null {
    const apiKey = process.env.GEMINI_API_KEY;
    // Check if key is available and starts with real Developer format 'AIzaSy'
    if (!apiKey || !apiKey.trim().startsWith('AIzaSy')) {
      return null;
    }
    if (!aiClient) {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
    return aiClient;
  }

  // 1. SECURE API GATEWAY ENDPOINTS (Must declare BEFORE mounting Vite middlewares)
  app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
  });

  app.get('/api/proxy-image', async (req, res) => {
    const imageUrl = req.query.url as string;
    if (!imageUrl) {
      return res.status(400).send('Image URL required');
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);
      const response = await fetch(imageUrl, {
        signal: controller.signal,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
          'Referer': new URL(imageUrl).origin
        }
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Remote responded with status: ${response.status}`);
      }

      const contentType = response.headers.get('Content-Type') || 'image/jpeg';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 1 day

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      return res.send(buffer);
    } catch (error: any) {
      console.warn(`Proxy failed for ${imageUrl}:`, error.message || error);
      // Fallback redirection to wikipedia version if it exists
      return res.redirect(imageUrl);
    }
  });

  app.post('/api/gemini/generate', async (req, res) => {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Please submit a prompt query payload.' });
    }

    try {
      const ai = getAiClient();
      
      // Attempt real call only if a potential developer credential exists
      if (ai) {
        try {
          const systemInstruction = 
            "You are Dr. Rosemary Forest, the resident expert medicinal botanist for the Virtual Herbal Garden. " +
            "Provide highly educational, scientifically structured, and factually accurate information regarding medicinal herbs, " +
            "Ayurvedic/remedial preparations, climate parameters, and bioactive elements (like eugenol or apigenin). " +
            "Limit assumptions, write concisely in a warm and professional academic tone, and include scientific safety warnings if look-alikes or drug interactions apply.";

          const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash',
            contents: prompt,
            config: {
              systemInstruction: systemInstruction,
              temperature: 0.75
            }
          });

          if (response && response.text) {
            return res.json({ text: response.text });
          }
        } catch (apiError: any) {
          console.warn("Real Gemini API call failed or keys mismatch. Falling back to offline Scholar Engine:", apiError.message || apiError);
        }
      }

      // If key is missing, starts with AQ... (invalid), or Google Developer API call failed:
      const offlineResponse = getOfflineResponse(prompt);
      return res.json({ text: offlineResponse });

    } catch (error: any) {
      console.error("Gemini root controller error:", error);
      // Even if everything gets hit by a critical exception, still fallback gracefully using offline response as a failsafe!
      try {
        const fallbackOffline = getOfflineResponse(prompt);
        return res.json({ text: fallbackOffline });
      } catch (innerError) {
        res.status(500).json({ 
          error: "Backend botanical server error.", 
          details: error.message || "An unresolved exception occurred on backend generateContent." 
        });
      }
    }
  });

  // 2. VITE MIDDLEWARE MATRIX
  if (process.env.NODE_ENV !== 'production') {
    // Development Mode: Mount Vite in middleware mode
    console.log("Starting server in DEVELOPMENT mode with Vite hmr middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve compiled final static bundle assets
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Bind server container
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Virtual Herbal Garden full-stack server running live on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Fatal server start error:", error);
  process.exit(1);
});
