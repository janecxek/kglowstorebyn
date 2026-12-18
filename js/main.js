/* KGLOW STOREBYN · mockup logic (data, i18n, cart, quiz, router) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const isMobile = () => matchMedia('(max-width: 760px)').matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sandboxed */ } }
  };
  const WA = 'https://wa.me/393491117104?text=';
  const SHIP_FREE = 49; // placeholder threshold [da confermare]

  /* ================= DATA (full literal image paths for the bundler) ================= */
  const PRODUCTS = [
    {
      id: 'mud-mask', brand: 'MEDICUBE', name: 'Zero pore blackhead mud mask', price: 18, video: 'mask',
      img: 'img/p-mud-mask.webp', gallery: ['img/p-mud-mask.webp'], cats: ['maschere', 'esfolianti'], concerns: ['pori'], pair: 'zero-foam',
      benefit: { it: 'Pori puliti e meno punti neri in 3 minuti.', en: 'Clearer pores and fewer blackheads in 3 minutes.' },
      chips: { it: ['Purifica i pori', 'Assorbe il sebo', 'In 3 minuti'], en: ['Purifies pores', 'Absorbs sebum', 'In 3 minutes'] },
      short: { it: 'Maschera viso purificante ed esfoliante: pulisce i pori in profondità, assorbe il sebo in eccesso e riduce i punti neri in soli 3 minuti.', en: 'Purifying, exfoliating face mask: deep-cleans pores, absorbs excess sebum and reduces blackheads in just 3 minutes.' },
      desc: {
        it: ['È una maschera viso purificante ed esfoliante della skincare coreana, studiata per pulire i pori in profondità, assorbire il sebo in eccesso e ridurre i punti neri in soli 3 minuti.'],
        en: ['A purifying, exfoliating Korean skincare face mask, designed to deep-clean pores, absorb excess sebum and reduce blackheads in just 3 minutes.']
      },
      ingr: { it: 'Maschera al fango purificante ed esfoliante, come indica il nome.', en: 'A purifying, exfoliating mud mask, as the name says.' }
    },
    {
      id: 'althea-mist', brand: 'Dr. Althea', name: 'Face mist 345', price: 20,
      img: 'img/p-althea-mist.webp', gallery: ['img/p-althea-mist.webp'], cats: ['mist'], concerns: ['glow', 'sensibile'], pair: 'pdrn-balm',
      benefit: { it: 'Mist 2-in-1 che lenisce e idrata senza ungere.', en: '2-in-1 mist that soothes and hydrates, never greasy.' },
      chips: { it: ['Lenisce', 'Rinforza la barriera', 'Non unge'], en: ['Soothes', 'Strengthens the barrier', 'Non-greasy'] },
      short: { it: 'Mist viso bifasica 2-in-1, essenza e crema insieme: lenisce la pelle sensibile o arrossata, rafforza la barriera e idrata senza appesantire.', en: 'Two-phase 2-in-1 face mist, essence and cream in one: soothes sensitive or red skin, strengthens the barrier and hydrates without weighing down.' },
      desc: {
        it: ['Una mist viso bifasica 2-in-1 che unisce la leggerezza rinfrescante di un’essenza al potere nutriente di una crema.', 'Formulata per lenire istantaneamente la pelle sensibile, arrossata o stressata, rafforza la barriera cutanea e dona un’idratazione profonda senza appesantire né ungere.'],
        en: ['A two-phase 2-in-1 face mist that combines the refreshing lightness of an essence with the nourishing power of a cream.', 'Formulated to instantly soothe sensitive, red or stressed skin, it strengthens the skin barrier and gives deep hydration without heaviness or greasiness.']
      },
      ingr: { it: 'Formula bifasica: una fase essenza e una fase crema.', en: 'Two-phase formula: an essence phase and a cream phase.' }
    },
    {
      id: 'pdrn-balm', brand: 'MEDICUBE', name: 'PDRN pink collagen multi balm', price: 22, badge: 'pick',
      img: 'img/p-pdrn-balm.webp', gallery: ['img/p-pdrn-balm.webp'], cats: ['creme'], concerns: ['glow'], pair: 'pdrn-eye-cream',
      benefit: { it: 'Stick idratante per un effetto glass skin.', en: 'Hydrating stick for a glass-skin glow.' },
      chips: { it: ['Idrata', 'Rimpolpa', 'Effetto glass skin'], en: ['Hydrates', 'Plumps', 'Glass-skin effect'] },
      short: { it: 'Balsamo multiuso in stick: idrata, rimpolpa e illumina le zone più secche. La texture fondente si assorbe in fretta e non appiccica.', en: 'Multi-use stick balm: hydrates, plumps and brightens the driest areas. The melting texture absorbs fast and is never sticky.' },
      desc: {
        it: ['Un balsamo multiuso in pratico formato stick pensato per idratare, rimpolpare e illuminare le zone del viso più soggette a secchezza e perdita di tono.', 'La sua texture fondente si assorbe rapidamente lasciando la pelle elastica, levigata e radiosa (“effetto glass skin”), senza appiccicare.'],
        en: ['A multi-use balm in a handy stick format, made to hydrate, plump and brighten the areas of the face most prone to dryness and loss of tone.', 'Its melting texture absorbs quickly, leaving skin elastic, smooth and radiant (the “glass skin effect”), without stickiness.']
      },
      ingr: { it: 'PDRN e collagene, come indica il nome. Texture fondente in stick.', en: 'PDRN and collagen, as the name says. Melting stick texture.' }
    },
    {
      id: 'body-peel', brand: 'MEDICUBE', name: 'Hypochlorous acid body peel shot', price: 18,
      img: 'img/p-body-peel.webp', gallery: ['img/p-body-peel.webp'], cats: ['corpo', 'esfolianti'], concerns: ['corpo'], pair: 'pdrn-balm',
      benefit: { it: 'Gel esfoliante corpo, senza granuli.', en: 'Exfoliating body gel, no scrub grains.' },
      chips: { it: ['Senza granuli', 'Peli incarniti', 'Pelle a fragola'], en: ['No grains', 'Ingrown hairs', 'Strawberry skin'] },
      short: { it: 'Esfoliante corpo in gel senza granuli abrasivi per gomiti, ginocchia, schiena e braccia: contrasta pori ostruiti, peli incarniti e pelle a “fragola”.', en: 'Grain-free exfoliating body gel for elbows, knees, back and arms: fights clogged pores, ingrown hairs and “strawberry skin”.' },
      desc: {
        it: ['Un trattamento esfoliante corpo in gel senza granuli abrasivi, formulato per purificare la pelle, rimuovere delicatamente le cellule morte e levigare le zone ruvide o irregolari (come gomiti, ginocchia, schiena e braccia).', 'La sua azione delicata ma mirata aiuta a contrastare imperfezioni, pori ostruiti, peli incarniti e pelle a “fragola”, lasciando l’epidermide morbida, uniforme e luminosa senza irritare.'],
        en: ['An exfoliating body gel with no abrasive grains, formulated to purify the skin, gently remove dead cells and smooth rough or uneven areas (such as elbows, knees, back and arms).', 'Its gentle yet targeted action helps fight blemishes, clogged pores, ingrown hairs and “strawberry skin”, leaving skin soft, even and glowing without irritation.']
      },
      ingr: { it: 'Acido ipocloroso, come indica il nome. Gel senza granuli.', en: 'Hypochlorous acid, as the name says. Grain-free gel.' }
    },
    {
      id: 'boj-eye-serum', brand: 'Beauty of Joseon', name: 'Revive Eye Serum: Ginseng + Retinal', price: 13,
      img: 'img/p-boj-eye-serum.webp', gallery: ['img/p-boj-eye-serum.webp'], cats: ['occhi', 'sieri'], concerns: ['occhi'], pair: 'zero-foam',
      benefit: { it: 'Siero occhi per rughette e sguardo stanco.', en: 'Eye serum for fine lines and tired eyes.' },
      chips: { it: ['Rughe sottili', 'Elasticità', 'Texture setosa'], en: ['Fine lines', 'Elasticity', 'Silky texture'] },
      short: { it: 'Siero contorno occhi anti-età: la tradizione Hanbang e la scienza moderna contro rughe sottili, perdita di elasticità e segni di stanchezza.', en: 'Anti-ageing eye serum: Hanbang tradition meets modern science against fine lines, lost elasticity and signs of tiredness.' },
      desc: {
        it: ['Siero contorno occhi rivitalizzante e anti-età per uno sguardo più disteso, luminoso e compatto.', 'Il Revive Eye Serum: Ginseng + Retinal di Beauty of Joseon unisce la tradizione erboristica coreana (Hanbang) alla scienza dermatologica moderna per trattare in modo mirato rughe sottili, perdita di elasticità e segni di stanchezza nella delicata zona perioculare.', 'La sua texture setosa e leggera si assorbe rapidamente senza ungere, lasciando la pelle immediatamente idratata e vellutata.'],
        en: ['A revitalising, anti-ageing eye serum for a smoother, brighter and firmer look.', 'Beauty of Joseon’s Revive Eye Serum: Ginseng + Retinal combines Korean herbal tradition (Hanbang) with modern dermatology to target fine lines, loss of elasticity and signs of tiredness around the delicate eye area.', 'Its silky, light texture absorbs quickly without greasiness, leaving skin instantly hydrated and velvety.']
      },
      ingr: { it: 'Ginseng e retinal, come indica il nome.', en: 'Ginseng and retinal, as the name says.' }
    },
    {
      id: 'althea-eye-roller', brand: 'Dr. Althea', name: 'Retinol flat iron eye roller', price: 18, badge: 'new',
      img: 'img/p-althea-eye-roller.webp', gallery: ['img/p-althea-eye-roller.webp'], cats: ['occhi'], concerns: ['occhi'], pair: 'mochi-cleanser',
      benefit: { it: 'Roll-on in metallo con effetto gua sha.', en: 'Metal roll-on with a gua sha effect.' },
      chips: { it: ['Retinolo 0,1%', 'Effetto gua sha', 'Sgonfia'], en: ['Retinol 0.1%', 'Gua sha effect', 'De-puffs'] },
      short: { it: 'Contorno occhi con Retinolo 0,1% e Bakuchiol e applicatore roll-on in metallo: leviga, sgonfia e rinfresca lo sguardo.', en: 'Eye treatment with 0.1% Retinol and Bakuchiol and a metal roll-on applicator: smooths, de-puffs and refreshes your eyes.' },
      desc: {
        it: ['Risveglia e distendi lo sguardo con questo innovativo trattamento contorno occhi anti-età dotato di applicatore roll-on in metallo ad effetto rinfrescante.', '• Azione levigante e rassodante. La formula con Retinolo (0,1%) e Bakuchiol aiuta a ridurre visibilmente linee sottili e rughe d’espressione, migliorando l’elasticità cutanea.', '• Massaggio effetto Gua Sha. La testina metallica ergonomica decongestiona, sgonfia e favorisce l’assorbimento senza bisogno di usare le dita.', '• Idratazione lenitiva. Arricchito con Centella Asiatica, Pantenolo, Peptidi e Acido Ialuronico per nutrire e rinforzare la zona perioculare delicata.'],
        en: ['Wake up and smooth your eye area with this innovative anti-ageing eye treatment with a cooling metal roll-on applicator.', '• Smoothing and firming. The formula with Retinol (0.1%) and Bakuchiol helps visibly reduce fine lines and expression lines while improving elasticity.', '• Gua sha massage effect. The ergonomic metal head de-puffs, decongests and helps absorption without using your fingers.', '• Soothing hydration. Enriched with Centella Asiatica, Panthenol, Peptides and Hyaluronic Acid to nourish and strengthen the delicate eye area.']
      },
      ingr: { it: 'Retinolo (0,1%), Bakuchiol, Centella Asiatica, Pantenolo, Peptidi, Acido Ialuronico.', en: 'Retinol (0.1%), Bakuchiol, Centella Asiatica, Panthenol, Peptides, Hyaluronic Acid.' }
    },
    {
      id: 'pdrn-eye-cream', brand: 'MEDICUBE', name: 'PDRN pink peptide eye cream', price: 15,
      img: 'img/p-pdrn-eye-cream.webp', gallery: ['img/p-pdrn-eye-cream.webp'], cats: ['occhi'], concerns: ['occhi'], pair: 'pdrn-balm',
      benefit: { it: 'Crema occhi leggera contro le occhiaie.', en: 'Light eye cream for dark circles.' },
      chips: { it: ['Occhiaie', 'Niacinamide 5%', 'Leggera'], en: ['Dark circles', 'Niacinamide 5%', 'Lightweight'] },
      short: { it: 'PDRN e peptidi con Niacinamide al 5% per attenuare occhiaie e linee sottili. Texture leggera, si assorbe in fretta.', en: 'PDRN and peptides with 5% Niacinamide to soften dark circles and fine lines. Light texture, absorbs fast.' },
      desc: {
        it: ['Illumina e rigenera lo sguardo stanco con questo trattamento contorno occhi coreano dalla texture leggera e a rapido assorbimento.', '• Azione rigenerante e anti-età. La formula con PDRN (DNA di salmone) e un complesso di Peptidi stimola il rinnovamento cutaneo, migliorando l’elasticità e attenuando linee sottili e rughe.', '• Sguardo più luminoso e uniforme. Arricchita con Niacinamide al 5%, aiuta a ridurre visibilmente l’aspetto delle occhiaie e delle discromie, donando freschezza alla zona perioculare.', '• Idratazione profonda senza appesantire. Nutre e rimpolpa la pelle delicata del contorno occhi lasciandola morbida, levigata e perfetta anche come base prima del trucco.'],
        en: ['Brighten and renew tired eyes with this Korean eye treatment with a light, fast-absorbing texture.', '• Renewing, anti-ageing action. The formula with PDRN (salmon DNA) and a Peptide complex supports skin renewal, improving elasticity and softening fine lines and wrinkles.', '• A brighter, more even look. With 5% Niacinamide, it helps visibly reduce dark circles and discolouration, refreshing the eye area.', '• Deep hydration without heaviness. Nourishes and plumps the delicate eye area, leaving it soft, smooth and ready for make-up.']
      },
      ingr: { it: 'PDRN (DNA di salmone), complesso di Peptidi, Niacinamide 5%.', en: 'PDRN (salmon DNA), Peptide complex, 5% Niacinamide.' }
    },
    {
      id: 'mochi-cleanser', brand: 'ARENCIA', name: 'Calendula rice mochi cleanser', price: 18,
      img: 'img/p-mochi-cleanser.webp', gallery: ['img/p-mochi-cleanser.webp'], cats: ['detergenti'], concerns: ['sensibile'], pair: 'althea-mist',
      benefit: { it: 'Detergente soffice che non fa tirare la pelle.', en: 'Soft cleanser that never leaves skin tight.' },
      chips: { it: ['Calma i rossori', 'Esfolia con dolcezza', 'Non fa tirare'], en: ['Calms redness', 'Gentle exfoliation', 'No tight feeling'] },
      short: { it: 'Detergente soffice come un mochi, lavorato con oltre 1.000 passaggi: Calendula e Houttuynia calmano i rossori e la pelle non tira.', en: 'A cleanser as soft as mochi, made with over 1,000 steps: Calendula and Houttuynia calm redness and skin never feels tight.' },
      desc: {
        it: ['Il detergente viso coreano dalla consistenza soffice come un mochi per una pelle pulita, lenita e luminosa.', 'Dimentica la classica sensazione di pelle che tira dopo la detersione! Questo detergente artigianale dalla texture unica, elastica, cremosa e lavorata con oltre 1.000 passaggi, combina il potere purificante di un detergente schiumogeno con la delicatezza di un trattamento idratante.', '• Azione lenitiva e riequilibrante: l’estratto di Calendula e l’Houttuynia Cordata calmano i rossori e donano sollievo immediato anche alle pelli più sensibili o reattive.', '• Esfoliazione ultra-delicata: la polvere di riso e la farina di mandorle dolci rimuovono impurità, sebo in eccesso e cellule morte senza aggredire la barriera cutanea, affinando la grana della pelle.', '• Idratazione profonda: arricchito con estratto di fico d’India e glicerina, lascia il viso morbido, fresco e rimpolpato.'],
        en: ['The Korean face cleanser with a texture as soft as mochi, for clean, soothed and glowing skin.', 'Forget that tight feeling after cleansing! This handcrafted cleanser with a unique texture, elastic, creamy and worked through over 1,000 steps, combines the purifying power of a foaming cleanser with the gentleness of a hydrating treatment.', '• Soothing and rebalancing: Calendula extract and Houttuynia Cordata calm redness and bring instant relief even to the most sensitive or reactive skin.', '• Ultra-gentle exfoliation: rice powder and sweet almond flour remove impurities, excess sebum and dead cells without harming the skin barrier, refining skin texture.', '• Deep hydration: with prickly pear extract and glycerin, it leaves the face soft, fresh and plump.']
      },
      ingr: { it: 'Calendula, Houttuynia Cordata, polvere di riso, farina di mandorle dolci, fico d’India, glicerina.', en: 'Calendula, Houttuynia Cordata, rice powder, sweet almond flour, prickly pear, glycerin.' }
    },
    {
      id: 'zero-foam', brand: 'MEDICUBE', name: 'Zero foam cleanser (120 g)', price: 15, badge: 'start',
      img: 'img/p-zero-foam.webp', gallery: ['img/p-zero-foam.webp', 'img/ig-hand-foam.webp'], cats: ['detergenti'], concerns: ['pori'], pair: 'mud-mask',
      benefit: { it: 'Schiuma vellutata che affina i pori.', en: 'Velvety foam that refines pores.' },
      chips: { it: ['Anti-inquinamento', 'Sebo in equilibrio', 'Pori affinati'], en: ['Anti-pollution', 'Balanced sebum', 'Refined pores'] },
      short: { it: 'Mousse detergente ricca e vellutata con tecnologia Pollushield™: rimuove smog e sebo, affina la grana della pelle e non secca.', en: 'Rich, velvety cleansing foam with Pollushield™ technology: removes pollution and sebum, refines skin texture and never dries.' },
      desc: {
        it: ['Medicube Zero Foam Cleanser – Mousse Detergente Viso Purificante (120 g). Libera i pori da impurità, sebo in eccesso e polveri sottili con questa schiuma detergente coreana dalla texture ricca e vellutata che non secca la pelle.', '• Pulizia profonda anti-inquinamento. Arricchito con la tecnologia Pollushield™, crea una barriera antiossidante e rimuove efficacemente anche le micro-particelle di smog e i residui ostinati dai pori.', '• Equilibrio e controllo del sebo. Gli estratti botanici di foglia di Gaultheria, mela cotogna e fiori d’arancio aiutano a purificare la pelle, affinare la grana e minimizzare l’aspetto dei pori dilatati.', '• Idratazione senza tensione. La sua schiuma soffice e cremosa, formulata con glicerina ed estratti lenitivi di Portulaca e Camelia, deterge con delicatezza lasciando il viso morbido, fresco e idratato.'],
        en: ['Medicube Zero Foam Cleanser – purifying face cleansing foam (120 g). Frees pores from impurities, excess sebum and fine dust with this rich, velvety Korean cleansing foam that does not dry the skin.', '• Deep anti-pollution cleansing. With Pollushield™ technology, it creates an antioxidant shield and removes even micro-particles of smog and stubborn residue from pores.', '• Sebum balance and control. Botanical extracts of Gaultheria leaf, quince and orange blossom help purify the skin, refine texture and minimise the look of enlarged pores.', '• Hydration without tightness. Its soft, creamy foam with glycerin and soothing Portulaca and Camellia extracts cleanses gently, leaving the face soft, fresh and hydrated.']
      },
      ingr: { it: 'Pollushield™, foglia di Gaultheria, mela cotogna, fiori d’arancio, glicerina, Portulaca, Camelia.', en: 'Pollushield™, Gaultheria leaf, quince, orange blossom, glycerin, Portulaca, Camellia.' }
    },
    {
      id: 'cosrx-salicylic', brand: 'COSRX', name: 'Salicylic acid daily cleanser', price: 15,
      img: 'img/p-cosrx-salicylic.webp', gallery: ['img/p-cosrx-salicylic.webp'], cats: ['detergenti'], concerns: ['pori'], pair: 'mud-mask',
      benefit: { it: 'BHA 0,5% contro punti neri e brufoli.', en: 'BHA 0.5% against blackheads and spots.' },
      chips: { it: ['BHA 0,5%', 'Punti neri', 'Non secca'], en: ['BHA 0.5%', 'Blackheads', 'Non-drying'] },
      short: { it: 'Detergente quotidiano con acido salicilico (BHA 0,5%): previene punti neri e imperfezioni, con salice bianco e tea tree. Non secca la pelle.', en: 'Daily cleanser with salicylic acid (BHA 0.5%): prevents blackheads and blemishes, with white willow bark and tea tree. Does not dry the skin.' },
      desc: {
        it: ['Libera i pori e riduci le imperfezioni senza seccare la pelle. Questo detergente schiumogeno quotidiano della skincare coreana combina l’azione esfoliante dell’acido salicilico (0,5%) con estratti botanici lenitivi, rimuovendo efficacemente sebo in eccesso, cellule morte e impurità residue per lasciare l’incarnato fresco, liscio e luminoso.', '• Azione anti-imperfezioni mirata: l’acido salicilico (BHA) penetra nei pori per prevenire e contrastare punti neri, brufoli e lucidità.', '• Formula equilibrata e purificante: arricchito con acqua di corteccia di salice bianco, olio di tea tree e fermenti di saccaromiceti per purificare la pelle mantenendo intatta la barriera cutanea.', '• Detersione profonda ma delicata: la texture cremosa si trasforma in una schiuma soffice che pulisce a fondo senza lasciare la fastidiosa sensazione di “pelle che tira”.', 'Ideale per: pelli miste, grasse, impure o a tendenza acneica.'],
        en: ['Clear pores and reduce blemishes without drying the skin. This Korean daily foaming cleanser combines the exfoliating action of salicylic acid (0.5%) with soothing botanical extracts, removing excess sebum, dead cells and leftover impurities for a fresh, smooth and glowing complexion.', '• Targeted anti-blemish action: salicylic acid (BHA) gets into pores to prevent and fight blackheads, spots and shine.', '• Balanced, purifying formula: with white willow bark water, tea tree oil and saccharomyces ferment to purify while keeping the skin barrier intact.', '• Deep yet gentle cleansing: the creamy texture turns into a soft foam that cleans thoroughly without that tight feeling.', 'Ideal for: combination, oily, blemish-prone or acne-prone skin.']
      },
      ingr: { it: 'Acido salicilico 0,5% (BHA), acqua di corteccia di salice bianco, olio di tea tree, fermenti di saccaromiceti.', en: 'Salicylic acid 0.5% (BHA), white willow bark water, tea tree oil, saccharomyces ferment.' }
    }
  ];
  const P = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

  const CONCERNS = [
    { id: 'pori', img: 'img/p-mud-mask.webp', it: 'Pori & punti neri', en: 'Pores & blackheads' },
    { id: 'occhi', img: 'img/p-boj-eye-serum.webp', it: 'Occhiaie & rughette', en: 'Dark circles & fine lines' },
    { id: 'glow', img: 'img/p-pdrn-balm.webp', it: 'Idratazione & glow', en: 'Hydration & glow' },
    { id: 'sensibile', img: 'img/p-mochi-cleanser.webp', it: 'Pelle sensibile', en: 'Sensitive skin' },
    { id: 'corpo', img: 'img/p-body-peel.webp', it: 'Corpo liscio', en: 'Smooth body' }
  ];
  const CATS = [
    { id: 'detergenti', it: 'Detergenti', en: 'Cleansers' },
    { id: 'occhi', it: 'Contorno occhi', en: 'Eye care' },
    { id: 'maschere', it: 'Maschere', en: 'Masks' },
    { id: 'esfolianti', it: 'Esfolianti', en: 'Exfoliators' },
    { id: 'mist', it: 'Face Mist', en: 'Face mist' },
    { id: 'creme', it: 'Creme viso', en: 'Face creams' },
    { id: 'sieri', it: 'Sieri', en: 'Serums' },
    { id: 'corpo', it: 'Cura del corpo', en: 'Body care' }
  ];
  const VALUE_ROUTINE = ['zero-foam', 'boj-eye-serum', 'althea-mist', 'pdrn-balm']; // one retinoid per area: eye serum (eyes) + balm (rest of face)
  /* Instagram reels: literal paths (videos ship in /video, not inlined) */
  const REELS = [
    { id: 'routine', src: 'video/reel-routine.mp4', poster: 'img/poster-routine.webp', ig: 'https://www.instagram.com/reel/Df4i44jM8qj/', it: 'La nostra routine serale', en: 'Our night routine' },
    { id: 'mist', src: 'video/reel-mist.mp4', poster: 'img/poster-mist.webp', ig: 'https://www.instagram.com/reel/DgsDCZttWvS/', it: 'La mist Medicube', en: 'The Medicube mist' },
    { id: 'mask', product: 'mud-mask', src: 'video/reel-mask.mp4', poster: 'img/poster-mask.webp', ig: 'https://www.instagram.com/reel/DhBaSdcNCPg/', it: 'La maschera blu', en: 'The blue mask' },
    { id: 'anua', src: 'video/reel-anua.mp4', poster: 'img/poster-anua.webp', ig: 'https://www.instagram.com/reel/DgNdVSpttws/', it: 'Anua, da vicino', en: 'Anua, up close' }
  ];

  /* ================= I18N ================= */
  const T = {
    it: {
      skip: 'Vai ai prodotti', kicker: 'La tua skincare coreana 🫧', ann1: 'Consulenza skincare gratuita su WhatsApp 🫧', ann2: 'Spedizione gratuita da 49 € 🚚 <span class="tbc-light">[soglia da confermare]</span>',
      navShop: 'Shop', megaCat: 'Per categoria', megaConcern: 'Per esigenza', badge_pick: 'Scelto da noi', badge_new: 'Novità', badge_start: 'Perfetto per iniziare',
      navRoutine: 'Routine', navAbout: 'Chi siamo', navContact: 'Contatti', search: 'Cerca', cart: 'Carrello', searchPh: 'Cerca un prodotto, un brand, un’esigenza…',
      mShop: 'Shop', mRoutine: 'Trova la tua routine', heroCta: 'Scopri i prodotti', heroCta2: 'Consulenza gratuita',
      heroH: '<span class="ln"><span>La skincare</span></span> <span class="ln"><span>coreana, <em>scelta</em></span></span> <span class="ln"><span>per la tua pelle.</span></span>',
      heroSub: 'Prodotti originali selezionati da Nicole &amp; Noemi, con consulenza gratuita e una routine su misura per te.',
      trust1: 'Consulenza gratuita', trust2: 'Routine personalizzata', trust3: 'Ti seguiamo dopo l’acquisto',
      concH: 'Cosa vuoi migliorare?', concSub: 'Parti dal problema della tua pelle: ti mostriamo solo i prodotti giusti.',
      shopH: 'La nostra selezione', sortLabel: 'Ordina', sortFeat: 'In evidenza', sortAsc: 'Prezzo crescente', sortDesc: 'Prezzo decrescente', sortAz: 'Nome A–Z',
      emptyGrid: 'Nessun prodotto con questi filtri.', resetFilters: 'Mostra tutti',
      quizPill: 'Consulenza in 3 domande', quizH: 'Trova la tua routine in 30 secondi', quizP: 'Rispondi a tre domande: ti proponiamo una routine con i nostri prodotti, nell’ordine in cui usarli.',
      quizNote: 'Consiglio indicativo – per una consulenza su misura scrivici.',
      valH: 'Stessa spesa, più <em>glow</em>', valSub: 'Una routine coreana completa a meno di 90&nbsp;€.', valTotal: 'Routine completa, 5 passaggi', valCta: 'Aggiungi la routine',
      aboutH: 'Nicole &amp; Noemi', aboutLead: 'Siamo Nicole e Noemi: scegliamo una per una i prodotti di skincare coreana che trovi qui.',
      aboutP: 'KGLOWSTOREBYN è un’attività dedicata alla vendita e alla presentazione di cosmetici e prodotti di bellezza, con particolare attenzione alla skincare coreana.',
      about1: 'Consulenza gratuita su WhatsApp, prima di comprare.', about2: 'Una routine personalizzata per la tua pelle.', about3: 'Ti seguiamo anche dopo l’acquisto.',
      ugcH: 'Le nostre clienti', ugcSub: 'Le vostre storie con KGlow, così come ce le avete mandate.', ugcLink: 'Tutte le storie in evidenza su Instagram',
      igH: 'Dal nostro Instagram', igCta: 'Seguici @kglowstorebyn',
      faqH: 'Domande frequenti', faqSub: 'Non trovi la risposta? Scrivici, ti rispondiamo noi.', faqLink: 'Chiedi su WhatsApp',
      finalH: 'Non sai da dove iniziare? Scrivici, la consulenza è gratuita.', finalCta: 'Scrivici su WhatsApp',
      addToCart: 'Aggiungi al carrello', orderWa: 'Ordina su WhatsApp', pdpShip: '[Spedizione 24/48h – da confermare]', pdpPay: '[Pagamento sicuro – da confermare]',
      relH: 'Ti potrebbe piacere', footTag: 'La tua skincare coreana 🫧', footHelp: 'Assistenza', footShip: 'Spedizioni', tbcShort: '[da confermare]', footReturns: 'Resi',
      footContact: 'Contatti · WhatsApp', footQuiz: 'Trova la tua routine', footPay: 'Pagamenti', footPayNote: '[Metodi di pagamento da confermare]', vat: 'P. IVA [da confermare]',
      footMade: 'Consulenza gratuita · Ti seguiamo anche dopo l’acquisto', cartTitle: 'Il tuo carrello', coTitle: 'Checkout Shopify – [in arrivo]',
      coText: 'Qui arriverà il pagamento sicuro di Shopify. Nel frattempo puoi ordinare con un messaggio: ti mandiamo noi il riepilogo con il totale.', coBack: 'Torna al carrello',
      /* dynamic */
      add: 'Aggiungi', added: 'Aggiunto', view: 'Vedi dettagli', wish: 'Aggiungi ai preferiti', nProducts: n => `${n} ${n === 1 ? 'prodotto' : 'prodotti'}`,
      fConcern: 'Esigenza', fCat: 'Categoria', fAll: 'Tutti', clearF: 'Azzera filtri', nItems: n => `${n} ${n === 1 ? 'articolo' : 'articoli'}`,
      emptyCart: 'Il carrello è vuoto', emptyCartP: 'Parti dalla nostra selezione o fai il quiz per trovare la tua routine.', remove: 'Rimuovi', upsell: 'Aggiungi anche',
      subtotal: 'Subtotale', subNote: 'Spedizione e pagamento al checkout [da confermare]', checkout: 'Vai al checkout',
      shipLeft: x => `Ti mancano <b>${x}</b> per la spedizione gratuita`, shipDone: 'Hai la spedizione gratuita!', shipTbc: '[soglia 49 € da confermare]',
      toastAdd: 'Aggiunto al carrello', toastRoutine: 'Routine aggiunta al carrello', toastBtn: 'Vedi carrello', toastWish: 'Salvato nei preferiti',
      noRes: q => `Nessun risultato per “${q}”`, back: 'Indietro', home: 'Home',
      accDesc: 'Descrizione', accHow: 'Come si usa', accIngr: 'Ingredienti chiave', accShip: 'Spedizioni & resi', accOrig: 'Descrizione originale',
      whyH: 'Perché lo amerai', factFor: 'Ideale per', factTex: 'Texture', factSize: 'Formato', factStep: 'Step della routine', bundleWhy: 'Perché insieme:',
      pdpSrc: 'Informazioni basate sulle schede ufficiali del brand e dei rivenditori.', heroTagB: 'In foto · MEDICUBE', heroAlt: 'Donna con pelle luminosa che tiene il balsamo stick Medicube PDRN pink collagen', altUgc1: 'Storia di una cliente con i prodotti e la borsa KGlow', altUgc2: 'Storia di una cliente: Prodotti top', altUgc3: 'Storia di una cliente con la borsa KGlow', altUgc4: 'Storia di una cliente con i prodotti KGlow', storyLink: 'Storia di una cliente su Instagram', qtyMinus: 'Diminuisci la quantità', qtyPlus: 'Aumenta la quantità', slides: 'Slide', filtersAria: 'Filtri', navMain: 'Principale', announceAria: 'Avvisi', menuAria: 'Menu', legalNav: 'Informazioni legali', footPrivacy: 'Privacy Policy', footCookie: 'Cookie Policy', footTerms: 'Termini e condizioni di vendita', hrefPrivacy: '/privacy', hrefCookie: '/cookie-policy', hrefTerms: '/termini-e-condizioni',
      reelsH: 'Guarda come le usiamo', reelsSub: 'I nostri reel, con l’audio. Tocca per guardarli qui.', reelBadge: 'Reel', reelPlay: c => `Guarda il reel: ${c}`, close: 'Chiudi',
      lbFail: 'Video non disponibile al momento', lbEndK: 'Nel video', lbReplay: 'Rivedi', lbShop: 'Scopri i prodotti', lbAdd: 'Aggiungi al carrello',
      phMsg: 'Qui arriverà il video di Nicole &amp; Noemi', phSub: 'Come si usa e che risultato dà, mostrato da noi.', phAsk: 'Chiedi a Nicole come si usa',
      howTbc: '[Modo d’uso da confermare con Nicole &amp; Noemi.]', ingrTbc: '[INCI completo da confermare]', shipTbcLong: '[Tempi e costi di spedizione, resi e rimborsi da confermare.]',
      zoomHint: 'Passa sopra per ingrandire', zoomHintT: 'Tocca per ingrandire',
      bundleH: 'Abbinalo con', bundleP: 'Due prodotti che si usano bene insieme. Aggiungili con un clic.', bundleTot: 'Totale insieme', bundleBtn: 'Aggiungi entrambi',
      sticky: price => `Aggiungi al carrello – ${price}`,
      steps: { cleanser: 'Detergente', treat: 'Trattamento', eye: 'Contorno occhi', hydra: 'Idratazione / Mist', extra: 'Extra' },
      valSteps: ['Detergente', 'Siero contorno occhi', 'Crema contorno occhi', 'Mist viso', 'Balsamo glow'],
      qStep: (a, b) => `Domanda ${a} di ${b}`, qBack: 'Indietro', qResH: 'La tua routine', qTotal: 'Totale routine', qAddAll: 'Aggiungi tutta la routine', qAsk: 'Chiedi a Nicole & Noemi su WhatsApp', qRedo: 'Rifai il quiz',
      Q: [
        { k: 'skin', t: 'Com’è la tua pelle?', o: [['secca', 'Secca', 'Tira e a volte si desquama'], ['grassa', 'Grassa o mista', 'Lucida, con pori visibili'], ['sensibile', 'Sensibile', 'Si arrossa facilmente'], ['normale', 'Normale', 'Equilibrata, senza problemi particolari']] },
        { k: 'concern', t: 'Cosa vuoi migliorare per prima?', o: [['pori', 'Pori & punti neri', 'Pori dilatati, punti neri, lucidità'], ['occhi', 'Occhiaie & rughette', 'Sguardo stanco, linee sottili'], ['glow', 'Idratazione & glow', 'Pelle spenta o disidratata'], ['rossori', 'Rossori & sensibilità', 'Pelle reattiva, che pizzica']] },
        { k: 'steps', t: 'Quanti passaggi vuoi fare?', o: [['3', '3 passaggi', 'Essenziale: detergente, trattamento, idratazione'], ['5', '5 passaggi', 'Completa, con contorno occhi ed extra']] }
      ],
      wa: {
        consult: 'Ciao! Vorrei una routine personalizzata per la mia pelle.',
        faq: 'Ciao! Ho una domanda su KGlow: ',
        final: 'Ciao! Non so da dove iniziare: mi aiutate a scegliere la mia routine?',
        product: (p, q, pr) => `Ciao! Vorrei ordinare: ${p.name} (${p.brand}) × ${q} – ${pr}. È disponibile?`,
        cart: (lines, tot) => `Ciao! Vorrei ordinare:\n${lines}\nTotale: ${tot}\nGrazie!`,
        quiz: (skin, conc, lines, tot) => `Ciao Nicole e Noemi! Ho fatto il quiz sul sito: pelle ${skin.toLowerCase()}, vorrei migliorare ${conc.toLowerCase()}.\nLa routine consigliata è:\n${lines}\nTotale: ${tot}\nMi confermate se va bene per me?`
      },
      faq: [
        ['Quanto costa la spedizione?', '<span class="tbc">[Costi, tempi di consegna e soglia per la spedizione gratuita da confermare.]</span>'],
        ['I prodotti sono originali?', '<span class="tbc">[Provenienza e canali di acquisto da confermare con Nicole &amp; Noemi.]</span>'],
        ['Come posso pagare?', '<span class="tbc">[Metodi di pagamento da confermare.]</span><p>Suggerimento per lo shop Shopify: PayPal, Apple Pay e Scalapay per pagare in 3 rate, tra i metodi più usati in Italia.</p>'],
        ['Posso fare un reso?', '<span class="tbc">[Condizioni di reso e rimborso da confermare.]</span>'],
        ['Come ricevo la consulenza?', '<p>È gratuita: scrivici su WhatsApp al +39 349 111 7104 e raccontaci com’è la tua pelle. Ti proponiamo una routine su misura e ti seguiamo anche dopo l’acquisto.</p>']
      ]
    },
    en: {
      skip: 'Skip to products', kicker: 'Your Korean skincare 🫧', ann1: 'Free skincare consultation on WhatsApp 🫧', ann2: 'Free shipping over €49 🚚 <span class="tbc-light">[threshold to be confirmed]</span>',
      navShop: 'Shop', megaCat: 'By category', megaConcern: 'By skin concern', badge_pick: 'Our pick', badge_new: 'New', badge_start: 'Great to start',
      navRoutine: 'Routine', navAbout: 'About us', navContact: 'Contact', search: 'Search', cart: 'Cart', searchPh: 'Search a product, brand or concern…',
      mShop: 'Shop', mRoutine: 'Find your routine', heroCta: 'Shop the products', heroCta2: 'Free consultation',
      heroH: '<span class="ln"><span>Korean skincare,</span></span> <span class="ln"><span><em>chosen</em> for</span></span> <span class="ln"><span>your skin.</span></span>',
      heroSub: 'Original products selected by Nicole &amp; Noemi, with a free consultation and a routine made for you.',
      trust1: 'Free consultation', trust2: 'Personalised routine', trust3: 'We’re here after you buy',
      concH: 'What would you like to improve?', concSub: 'Start from your skin concern: we’ll show you only the right products.',
      shopH: 'Our selection', sortLabel: 'Sort', sortFeat: 'Featured', sortAsc: 'Price, low to high', sortDesc: 'Price, high to low', sortAz: 'Name A–Z',
      emptyGrid: 'No products match these filters.', resetFilters: 'Show all',
      quizPill: 'A consultation in 3 questions', quizH: 'Find your routine in 30 seconds', quizP: 'Answer three questions: we’ll suggest a routine with our products, in the order you use them.',
      quizNote: 'Indicative advice – for a tailored consultation, message us.',
      valH: 'Same spend, more <em>glow</em>', valSub: 'A complete Korean routine for under €90.', valTotal: 'Full routine, 5 steps', valCta: 'Add the routine',
      aboutH: 'Nicole &amp; Noemi', aboutLead: 'We’re Nicole and Noemi: we pick every Korean skincare product you find here, one by one.',
      aboutP: 'KGLOWSTOREBYN is a business dedicated to selling and presenting cosmetics and beauty products, with a special focus on Korean skincare.',
      about1: 'A free WhatsApp consultation before you buy.', about2: 'A personalised routine for your skin.', about3: 'We’re here for you after you buy, too.',
      ugcH: 'Our customers', ugcSub: 'Your stories with KGlow, just as you sent them to us.', ugcLink: 'All story highlights on Instagram',
      igH: 'From our Instagram', igCta: 'Follow @kglowstorebyn',
      faqH: 'Questions & answers', faqSub: 'Can’t find the answer? Message us and we’ll reply.', faqLink: 'Ask on WhatsApp',
      finalH: 'Not sure where to start? Message us, the consultation is free.', finalCta: 'Message us on WhatsApp',
      addToCart: 'Add to cart', orderWa: 'Order on WhatsApp', pdpShip: '[24/48h shipping – to be confirmed]', pdpPay: '[Secure payment – to be confirmed]',
      relH: 'You might also like', footTag: 'Your Korean skincare 🫧', footHelp: 'Help', footShip: 'Shipping', tbcShort: '[to be confirmed]', footReturns: 'Returns',
      footContact: 'Contact · WhatsApp', footQuiz: 'Find your routine', footPay: 'Payments', footPayNote: '[Payment methods to be confirmed]', vat: 'VAT no. [to be confirmed]',
      footMade: 'Free consultation · We’re here after you buy', cartTitle: 'Your cart', coTitle: 'Shopify checkout – [coming soon]',
      coText: 'Secure Shopify payment will live here. Meanwhile you can order with one message: we’ll send you the summary with the total.', coBack: 'Back to cart',
      add: 'Add', added: 'Added', view: 'View details', wish: 'Add to wishlist', nProducts: n => `${n} ${n === 1 ? 'product' : 'products'}`,
      fConcern: 'Concern', fCat: 'Category', fAll: 'All', clearF: 'Clear filters', nItems: n => `${n} ${n === 1 ? 'item' : 'items'}`,
      emptyCart: 'Your cart is empty', emptyCartP: 'Start from our selection or take the quiz to find your routine.', remove: 'Remove', upsell: 'Add this too',
      subtotal: 'Subtotal', subNote: 'Shipping and payment at checkout [to be confirmed]', checkout: 'Go to checkout',
      shipLeft: x => `You’re <b>${x}</b> away from free shipping`, shipDone: 'You’ve got free shipping!', shipTbc: '[€49 threshold to be confirmed]',
      toastAdd: 'Added to cart', toastRoutine: 'Routine added to cart', toastBtn: 'View cart', toastWish: 'Saved to wishlist',
      noRes: q => `No results for “${q}”`, back: 'Back', home: 'Home',
      accDesc: 'Description', accHow: 'How to use', accIngr: 'Key ingredients', accShip: 'Shipping & returns', accOrig: 'Original description',
      whyH: 'Why you’ll love it', factFor: 'Ideal for', factTex: 'Texture', factSize: 'Size', factStep: 'Routine step', bundleWhy: 'Why together:',
      pdpSrc: 'Information based on the official brand and retailer product sheets.', heroTagB: 'In the photo · MEDICUBE', heroAlt: 'Woman with glowing skin holding the Medicube PDRN pink collagen balm stick', altUgc1: 'A customer’s story with the products and the KGlow bag', altUgc2: 'A customer’s story: “Top products”', altUgc3: 'A customer’s story with the KGlow bag', altUgc4: 'A customer’s story with KGlow products', storyLink: 'A customer’s story on Instagram', qtyMinus: 'Decrease quantity', qtyPlus: 'Increase quantity', slides: 'Slides', filtersAria: 'Filters', navMain: 'Main', announceAria: 'Announcements', menuAria: 'Menu', legalNav: 'Legal information', footPrivacy: 'Privacy Policy', footCookie: 'Cookie Policy', footTerms: 'Terms and conditions of sale', hrefPrivacy: '/en/privacy', hrefCookie: '/en/cookie-policy', hrefTerms: '/en/terms-of-sale',
      reelsH: 'See how we use them', reelsSub: 'Our reels, with sound. Tap to watch them here.', reelBadge: 'Reel', reelPlay: c => `Watch the reel: ${c}`, close: 'Close',
      lbFail: 'Video not available right now', lbEndK: 'In the video', lbReplay: 'Watch again', lbShop: 'Shop the products', lbAdd: 'Add to cart',
      phMsg: 'Nicole &amp; Noemi’s video is coming here', phSub: 'How to use it and what it does, shown by us.', phAsk: 'Ask Nicole how to use it',
      howTbc: '[How to use – to be confirmed by Nicole &amp; Noemi.]', ingrTbc: '[Full INCI list to be confirmed]', shipTbcLong: '[Shipping times and costs, returns and refunds to be confirmed.]',
      zoomHint: 'Hover to zoom', zoomHintT: 'Tap to zoom',
      bundleH: 'Pair it with', bundleP: 'Two products that work well together. Add both in one click.', bundleTot: 'Together', bundleBtn: 'Add both',
      sticky: price => `Add to cart – ${price}`,
      steps: { cleanser: 'Cleanser', treat: 'Treatment', eye: 'Eye care', hydra: 'Hydration / Mist', extra: 'Extra' },
      valSteps: ['Cleanser', 'Eye serum', 'Eye cream', 'Face mist', 'Glow balm'],
      qStep: (a, b) => `Question ${a} of ${b}`, qBack: 'Back', qResH: 'Your routine', qTotal: 'Routine total', qAddAll: 'Add the whole routine', qAsk: 'Ask Nicole & Noemi on WhatsApp', qRedo: 'Retake the quiz',
      Q: [
        { k: 'skin', t: 'What’s your skin like?', o: [['secca', 'Dry', 'Feels tight, sometimes flaky'], ['grassa', 'Oily or combination', 'Shiny, with visible pores'], ['sensibile', 'Sensitive', 'Gets red easily'], ['normale', 'Normal', 'Balanced, no particular issues']] },
        { k: 'concern', t: 'What do you want to improve first?', o: [['pori', 'Pores & blackheads', 'Enlarged pores, blackheads, shine'], ['occhi', 'Dark circles & fine lines', 'Tired eyes, fine lines'], ['glow', 'Hydration & glow', 'Dull or dehydrated skin'], ['rossori', 'Redness & sensitivity', 'Reactive, stinging skin']] },
        { k: 'steps', t: 'How many steps do you want?', o: [['3', '3 steps', 'Essentials: cleanser, treatment, hydration'], ['5', '5 steps', 'Complete, with eye care and an extra']] }
      ],
      wa: {
        consult: 'Hi! I’d like a personalised routine for my skin.',
        faq: 'Hi! I have a question about KGlow: ',
        final: 'Hi! I don’t know where to start: can you help me choose my routine?',
        product: (p, q, pr) => `Hi! I’d like to order: ${p.name} (${p.brand}) × ${q} – ${pr}. Is it available?`,
        cart: (lines, tot) => `Hi! I’d like to order:\n${lines}\nTotal: ${tot}\nThank you!`,
        quiz: (skin, conc, lines, tot) => `Hi Nicole and Noemi! I took the quiz on the website: ${skin.toLowerCase()} skin, I’d like to improve ${conc.toLowerCase()}.\nThe suggested routine is:\n${lines}\nTotal: ${tot}\nCan you confirm it’s right for me?`
      },
      faq: [
        ['How much is shipping?', '<span class="tbc">[Shipping costs, delivery times and free-shipping threshold to be confirmed.]</span>'],
        ['Are the products original?', '<span class="tbc">[Sourcing and purchase channels to be confirmed by Nicole &amp; Noemi.]</span>'],
        ['How can I pay?', '<span class="tbc">[Payment methods to be confirmed.]</span><p>Suggestion for the Shopify store: PayPal, Apple Pay and Scalapay to pay in 3 instalments, among the most used methods in Italy.</p>'],
        ['Can I return a product?', '<span class="tbc">[Return and refund terms to be confirmed.]</span>'],
        ['How do I get the consultation?', '<p>It’s free: message us on WhatsApp at +39 349 111 7104 and tell us about your skin. We’ll suggest a routine made for you, and we’re here for you after you buy, too.</p>']
      ]
    }
  };


  /* ================= v3 copy (IT/EN) ================= */
  Object.assign(T.it, {
    valH: 'La routine completa, a un prezzo più <em>dolce</em>', valSub: 'I 5 passaggi della skincare coreana, scelti da Nicole &amp; Noemi. Un clic e la routine è nel carrello.',
    valCta: x => `Aggiungi la routine – ${x}`,
    saveWas: 'Acquistati singolarmente', saveNowR: 'Prezzo routine', saveNowB: 'Prezzo insieme', saveYou: x => `Risparmi <b>${x}</b>`, saveTbc: '[sconto di esempio – da confermare]',
    rateLine: x => `oppure <b>3 rate da ${x}</b> senza interessi`, rateShort: x => `o 3 rate da ${x}`,
    ratePop: 'Paga in 3 rate senza interessi con Scalapay o Klarna – attivabili su Shopify <span class="tbc-s">[da confermare]</span>',
    payLock: 'Pagamento sicuro', payTbc: '[metodi da confermare]',
    disc_routine: 'Sconto routine', disc_quiz: 'Sconto routine (quiz)', disc_pair: 'Sconto abbinamento', disc_r3: 'Sconto routine prodotto',
    total: 'Totale', bundleBtn: x => `Aggiungi entrambi – ${x}`, qAddAll: x => `Aggiungi tutta la routine – ${x}`,
    proofTxt: 'Le nostre clienti con KGlow 💙', proofChip: 'Consulenza gratuita con Nicole &amp; Noemi',
    risk1: 'Spedizione gratuita da 49 € <span class="tbc-s">[da confermare]</span>', risk2: 'Ogni ordine nella shopper KGlow 🎁 <span class="tbc-s">[da confermare]</span>', risk3: 'Ti seguiamo anche dopo l’acquisto',
    fvK: 'Come lo usiamo noi', fvReal: 'Nicole ti mostra come usarlo', fvRealP: 'Il nostro reel con la maschera sul viso, con l’audio.', fvWatch: 'Guarda il video',
    fvBadge: 'Video in arrivo', fvPh: 'Qui ci sarà il video di Nicole &amp; Noemi: come si usa e che risultato dà', fvPhCta: 'Apri l’anteprima',
    revH: 'Cosa dicono le clienti', revSub: 'Storie vere dal nostro Instagram, così come ce le avete mandate.', revW: 'Recensioni', revEmpty: 'Ancora nessuna recensione per questo prodotto',
    revEmptyP: 'Hai provato questo prodotto? Raccontaci com’è andata.', revBtn: 'Scrivi la prima recensione', revTbc: '[le recensioni verificate arriveranno con l’app recensioni di Shopify]',
    revModalH: 'Le recensioni si attivano con Shopify', revModalP: 'Con un’app recensioni su Shopify le clienti potranno lasciare recensioni verificate dopo l’acquisto. <span class="tbc-s">[da configurare]</span>', ok: 'Ho capito',
    askH: 'Hai dubbi? Scrivici, ti rispondiamo noi', askP: 'Nicole &amp; Noemi rispondono di persona su WhatsApp, prima e dopo l’acquisto.', askBtn: 'Scrivici su WhatsApp',
    fitH: 'È adatto a me?', fitYes: 'Perfetto se hai o cerchi', fitNo: 'Da sapere prima di usarlo',
    pfaqH: 'Domande frequenti su questo prodotto', pfq1: 'Quando si usa?', pfq2: 'Con cosa abbinarlo?', pfq3: 'Va bene per la pelle sensibile?', pfq4: 'Che formato è e quanto dura?',
    pfqSize: x => `Formato: ${x}.`, pfqLast: 'Quanto dura dipende da quanto spesso lo usi <span class="tbc">[da verificare]</span>.',
    r3H: 'La tua routine con questo prodotto', r3Note: 'Consiglio indicativo – per una routine su misura scrivici.', r3This: 'Questo prodotto',
    r3Steps: { c: 'Detergente', t: 'Trattamento', e: 'Contorno occhi', h: 'Idratazione' }, r3Btn: x => `Aggiungi la routine – ${x}`,
    stickyBtn: 'Aggiungi al carrello', ugcTag: 'Hai provato i nostri prodotti? Taggaci <a href="https://www.instagram.com/kglowstorebyn/" target="_blank" rel="noopener">@kglowstorebyn</a>: le vostre storie finiscono qui.',
    whykH: 'Perché scegliere KGlow', whykSub: 'Una piccola boutique di skincare coreana, con due persone vere dietro.', brandsL: 'I brand che trovi da noi',
    whyk: [['i-chat', 'Consulenza gratuita', 'Raccontaci com’è la tua pelle: ti proponiamo una routine personalizzata.'], ['i-care', 'Ti seguiamo anche dopo', 'Dubbi su come usare un prodotto? Ci scrivi e ti rispondiamo noi.'], ['i-steps', 'Selezione curata', 'Nicole &amp; Noemi scelgono tra brand coreani amati: Medicube, Dr. Althea, Beauty of Joseon, COSRX, Arencia.'], ['i-wa', 'Ordini anche su WhatsApp', 'Preferisci scrivere? Ordina con un messaggio e ricevi una risposta personale.']],
    howkH: 'Come funziona', howkSub: 'Dalla scelta alla tua routine, senza dubbi.',
    howk: [['Scegli', 'Dalla nostra selezione o con il quiz in 30 secondi.'], ['Ordina', 'Qui sul sito oppure con un messaggio su WhatsApp.'], ['Ricevi', 'Il tuo ordine a casa <span class="tbc-s">[nella shopper KGlow – da confermare]</span>.'], ['Ti seguiamo', 'Consigli su WhatsApp anche dopo l’acquisto.']],
    slotK: 'La nostra storia', slotP: '[La vostra storia: come è nata KGlow – 3-4 frasi da Nicole &amp; Noemi]'
  });
  Object.assign(T.en, {
    valH: 'The full routine, at a <em>sweeter</em> price', valSub: 'The 5 steps of Korean skincare, chosen by Nicole &amp; Noemi. One click and the routine is in your cart.',
    valCta: x => `Add the routine – ${x}`,
    saveWas: 'Bought separately', saveNowR: 'Routine price', saveNowB: 'Price together', saveYou: x => `You save <b>${x}</b>`, saveTbc: '[example discount – to be confirmed]',
    rateLine: x => `or <b>3 interest-free payments of ${x}</b>`, rateShort: x => `or 3 × ${x}`,
    ratePop: 'Pay in 3 interest-free instalments with Scalapay or Klarna – available on Shopify <span class="tbc-s">[to be confirmed]</span>',
    payLock: 'Secure payment', payTbc: '[methods to be confirmed]',
    disc_routine: 'Routine discount', disc_quiz: 'Quiz routine discount', disc_pair: 'Pair discount', disc_r3: 'Product routine discount',
    total: 'Total', bundleBtn: x => `Add both – ${x}`, qAddAll: x => `Add the whole routine – ${x}`,
    proofTxt: 'Our customers with KGlow 💙', proofChip: 'Free consultation with Nicole &amp; Noemi',
    risk1: 'Free shipping over €49 <span class="tbc-s">[to be confirmed]</span>', risk2: 'Every order in the KGlow gift bag 🎁 <span class="tbc-s">[to be confirmed]</span>', risk3: 'We’re here for you after you buy',
    fvK: 'How we use it', fvReal: 'Nicole shows you how to use it', fvRealP: 'Our reel with the mask on the face, with sound.', fvWatch: 'Watch the video',
    fvBadge: 'Video coming soon', fvPh: 'Here goes Nicole &amp; Noemi’s video: how to use it and what it does', fvPhCta: 'Open the preview',
    revH: 'What our customers say', revSub: 'Real stories from our Instagram, just as you sent them.', revW: 'Reviews', revEmpty: 'No reviews for this product yet',
    revEmptyP: 'Tried this product? Tell us how it went.', revBtn: 'Write the first review', revTbc: '[verified reviews will come with the Shopify reviews app]',
    revModalH: 'Reviews switch on with Shopify', revModalP: 'With a Shopify reviews app, customers can leave verified reviews after buying. <span class="tbc-s">[to be set up]</span>', ok: 'Got it',
    askH: 'Not sure? Message us, we’ll answer', askP: 'Nicole &amp; Noemi reply personally on WhatsApp, before and after you buy.', askBtn: 'Message us on WhatsApp',
    fitH: 'Is it right for me?', fitYes: 'Perfect if you have or want', fitNo: 'Good to know first',
    pfaqH: 'Questions about this product', pfq1: 'When do I use it?', pfq2: 'What do I pair it with?', pfq3: 'Is it OK for sensitive skin?', pfq4: 'What size is it and how long does it last?',
    pfqSize: x => `Size: ${x}.`, pfqLast: 'How long it lasts depends on how often you use it <span class="tbc">[to be verified]</span>.',
    r3H: 'Your routine with this product', r3Note: 'Indicative advice – message us for a tailored routine.', r3This: 'This product',
    r3Steps: { c: 'Cleanser', t: 'Treatment', e: 'Eye care', h: 'Hydration' }, r3Btn: x => `Add the routine – ${x}`,
    stickyBtn: 'Add to cart', ugcTag: 'Tried our products? Tag us <a href="https://www.instagram.com/kglowstorebyn/" target="_blank" rel="noopener">@kglowstorebyn</a>: your stories end up here.',
    whykH: 'Why choose KGlow', whykSub: 'A small Korean skincare boutique, with two real people behind it.', brandsL: 'Brands you’ll find here',
    whyk: [['i-chat', 'Free consultation', 'Tell us about your skin: we’ll suggest a personalised routine.'], ['i-care', 'We stay with you', 'Not sure how to use a product? Message us and we’ll answer.'], ['i-steps', 'A curated selection', 'Nicole &amp; Noemi choose from loved Korean brands: Medicube, Dr. Althea, Beauty of Joseon, COSRX, Arencia.'], ['i-wa', 'Order on WhatsApp too', 'Prefer to write? Order with one message and get a personal reply.']],
    howkH: 'How it works', howkSub: 'From choosing to your routine, with no doubts.',
    howk: [['Choose', 'From our selection, or with the 30-second quiz.'], ['Order', 'Here on the site or with a WhatsApp message.'], ['Receive', 'Your order at home <span class="tbc-s">[in the KGlow gift bag – to be confirmed]</span>.'], ['We follow up', 'Advice on WhatsApp after you buy, too.']],
    slotK: 'Our story', slotP: '[Your story: how KGlow started – 3–4 sentences from Nicole &amp; Noemi]'
  });
  T.it.wa.fv = p => `Ciao! Mi mostrate come si usa ${p.name}?`;
  T.en.wa.fv = p => `Hi! Can you show me how to use ${p.name}?`;
  T.it.wa.ask = p => `Ciao! Ho una domanda su ${p.name} (${p.brand}).`;
  T.en.wa.ask = p => `Hi! I have a question about ${p.name} (${p.brand}).`;
  T.it.wa.cart = (lines, tot) => `Ciao! Vorrei ordinare:\n${lines}\nTotale: ${tot}\nGrazie!`;

  Object.assign(T.it, { heroIn: 'In foto', shipHead: '<b>Spedizione gratuita sopra 49 €</b>', shipThr: '[soglia da confermare]', shipLeftPdp: x => `Ti mancano <b>${x}</b> – aggiungi un prodotto`, shipOkPdp: 'Questo ordine ha la spedizione gratuita ✓' });
  Object.assign(T.en, { heroIn: 'In the photo', shipHead: '<b>Free shipping over €49</b>', shipThr: '[threshold to be confirmed]', shipLeftPdp: x => `You’re <b>${x}</b> away – add a product`, shipOkPdp: 'This order ships free ✓' });
  Object.assign(T.it, { warnH: 'Da sapere', fitH: 'È adatto a me?' });
  Object.assign(T.en, { warnH: 'Good to know', fitH: 'Is it right for me?' });
  Object.assign(T.it, { qSafe: n => `Ti proponiamo ${n} passaggi: alcuni attivi è meglio non usarli insieme nella stessa sera.` });
  Object.assign(T.en, { qSafe: n => `We suggest ${n} steps: some actives are best not used together on the same evening.` });
  Object.assign(T.it, {
    rsH: 'Il tuo rituale serale in 4 gesti', rsSub: 'Pochi minuti solo per te. Ecco cosa fa ogni passaggio – e come ti farà sentire.',
    rsCount: 'Valore della routine', rsWhat: 'Cosa fa:', rsFeel: 'Come ti sentirai:', rsMore: 'Scopri',
    rsRevealK: 'Il tuo rituale completo', rsRevealH: 'Tutto questo, <em>insieme</em>.', rsWasL: 'Valore dei 4 prodotti',
    rsPer: x => `solo <b>${x}</b> a prodotto`, rsCta: x => `Inizia il tuo rituale – ${x}`, rsAsk: 'Non sai se fa per te? Chiedi a Nicole &amp; Noemi',
    rsWa: 'Ciao! Vorrei sapere se il rituale serale in 5 gesti fa per la mia pelle.'
  });
  Object.assign(T.en, {
    rsH: 'Your evening ritual in 4 steps', rsSub: 'A few minutes just for you. Here’s what each step does – and how it will make you feel.',
    rsCount: 'Routine value', rsWhat: 'What it does:', rsFeel: 'How it feels:', rsMore: 'Discover',
    rsRevealK: 'Your complete ritual', rsRevealH: 'All of this, <em>together</em>.', rsWasL: 'Value of the 4 products',
    rsPer: x => `just <b>${x}</b> per product`, rsCta: x => `Start your ritual – ${x}`, rsAsk: 'Not sure it’s for you? Ask Nicole &amp; Noemi',
    rsWa: 'Hi! I’d like to know if the 5-step evening ritual is right for my skin.'
  });

  Object.assign(T.it, {
    recThis: 'questo prodotto', recCross: 'per il viso, con la stessa cura',
    recShort: { 'mud-mask': 'la tua Mud Mask', 'althea-mist': 'la tua Face Mist', 'pdrn-balm': 'il tuo PDRN Balm', 'body-peel': 'il tuo Body Peel', 'boj-eye-serum': 'il tuo Eye Serum', 'althea-eye-roller': 'il tuo Eye Roller', 'pdrn-eye-cream': 'la tua Eye Cream PDRN', 'mochi-cleanser': 'il tuo Mochi Cleanser', 'zero-foam': 'il tuo Zero Foam', 'cosrx-salicylic': 'il tuo detergente COSRX' },
    recStepWhy: { cleanse: 'deterge prima del trattamento', mask: 'la maschera pori una volta a settimana', eye: 'si prende cura del contorno occhi', hydrate: 'idrata e lenisce in uno spruzzo', glow: 'il tocco finale di glow', body: 'lo stesso gesto, per il corpo' },
    recPair: (who, why) => `Perfetto con ${who}: ${why}`, recStep: why => `Completa la routine: ${why}`,
    recBundleMain: s => `Completa la routine e risparmi ${s}`, recBundle: (a, s) => `+ ${a} → risparmi ${s}`,
    recShipMain: x => `Ti mancano ${x} per la spedizione gratuita`, recShip: 'così la spedizione è gratuita',
    recConcern: c => `Ideale anche per ${c}`, recConcernN: { pori: 'pori e punti neri', occhi: 'il contorno occhi', glow: 'idratazione e glow', sensibile: 'la pelle sensibile', corpo: 'il corpo' }
  });
  Object.assign(T.en, {
    recThis: 'this product', recCross: 'for your face, with the same care',
    recShort: { 'mud-mask': 'your Mud Mask', 'althea-mist': 'your Face Mist', 'pdrn-balm': 'your PDRN Balm', 'body-peel': 'your Body Peel', 'boj-eye-serum': 'your Eye Serum', 'althea-eye-roller': 'your Eye Roller', 'pdrn-eye-cream': 'your PDRN Eye Cream', 'mochi-cleanser': 'your Mochi Cleanser', 'zero-foam': 'your Zero Foam', 'cosrx-salicylic': 'your COSRX cleanser' },
    recStepWhy: { cleanse: 'cleanses before the treatment', mask: 'a weekly pore mask', eye: 'cares for the eye area', hydrate: 'hydrates and soothes in one spritz', glow: 'the final glow touch', body: 'the same care, for your body' },
    recPair: (who, why) => `Perfect with ${who}: ${why}`, recStep: why => `Completes the routine: ${why}`,
    recBundleMain: s => `Completes the routine – you save ${s}`, recBundle: (a, s) => `+ ${a} → you save ${s}`,
    recShipMain: x => `You’re ${x} away from free shipping`, recShip: 'so shipping is free',
    recConcern: c => `Also great for ${c}`, recConcernN: { pori: 'pores & blackheads', occhi: 'the eye area', glow: 'hydration & glow', sensibile: 'sensitive skin', corpo: 'the body' }
  });

  /* ================= STATE ================= */
  let lang = 'it';
  try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'it') lang = q; else lang = store.get('kg_lang', window.KG_DEFAULT_LANG === 'en' ? 'en' : 'it') === 'en' ? 'en' : 'it'; } catch (e) { lang = window.KG_DEFAULT_LANG === 'en' ? 'en' : 'it'; }
  let cart = store.get('kg_cart', []);
  if (!Array.isArray(cart)) cart = [];
  cart = cart.filter(l => l && P[l.id] && l.qty > 0);
  let bundles = store.get('kg_bundles', []);
  if (!Array.isArray(bundles)) bundles = [];
  bundles = bundles.filter(b => b && Array.isArray(b.ids) && b.ids.length > 1 && b.ids.every(id => P[id]));
  let wish = store.get('kg_wish', []);
  if (!Array.isArray(wish)) wish = [];
  const filter = { concern: null, cat: null };
  let sort = 'feat';
  const quiz = { step: 0, a: {} };
  let curProduct = null, pdpQty = 1, homeScroll = 0, pendingScroll = null, lastProduct = null, cameFromHome = false;

  const t = k => T[lang][k] ?? T.it[k] ?? k;
  const fmt = n => lang === 'it' ? n.toFixed(2).replace('.', ',') + '\u00a0€' : '€' + n.toFixed(2);
  const nameOf = o => o[lang] || o.it;
  const wa = txt => WA + encodeURIComponent(txt);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* ================= v3 helpers: bundle price, instalments, badges ================= */
  const BUNDLE_PCT = 0.10; // example bundle discount [da confermare] – change it here only
  const round2 = n => Math.round(n * 100) / 100;
  function bundlePrice(items) {
    const ids = items.map(x => typeof x === 'string' ? x : x.id);
    const sum = round2(ids.reduce((s, id) => s + P[id].price, 0)); const price = round2(sum * (1 - BUNDLE_PCT));
    return { ids, sum, price, save: round2(sum - price), pct: Math.round(BUNDLE_PCT * 100) };
  }
  const rate3 = n => Math.floor(round2(n) / 3 * 100 + 1e-6) / 100;
  const PAYS = ['Visa', 'Mastercard', 'PayPal', 'Apple Pay', 'Google Pay', 'Scalapay', 'Klarna'];
  const payHTML = () => `<div class="paybar"><p class="paybar-l"><svg><use href="#i-lock"/></svg>${t('payLock')} <span class="tbc-s">${t('payTbc')}</span></p><ul class="paybadges">${PAYS.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
  const rateHTML = (price, info) => `<p class="rate"><span>${t('rateLine')(fmt(rate3(price)))}</span> <span class="rate-b">Scalapay</span><span class="rate-b">Klarna</span>${info ? `<button class="rate-i" data-ratei aria-label="Info" aria-expanded="false">i</button><span class="rate-pop" hidden>${t('ratePop')}</span>` : ''}</p>`;
  const saveHTML = (b, type, size) => `<div class="save${size ? ' save-' + size : ''}">
      <p class="save-row"><span>${t('saveWas')}</span><s class="price">${fmt(b.sum)}</s></p>
      <p class="save-row save-main"><span>${type === 'pair' ? t('saveNowB') : t('saveNowR')}</span><span class="save-now"><b class="price">${fmt(b.price)}</b><span class="save-chip">-${b.pct}%</span></span></p>
      <p class="save-you">${t('saveYou')(fmt(b.save))}</p><p class="save-tbc">${t('saveTbc')}</p></div>`;


  /* ================= LENIS ================= */
  let lenis = null;
  if (!reduce && window.Lenis) {
    try {
      lenis = new window.Lenis({ duration: 1.1, easing: x => Math.min(1, 1.001 - Math.pow(2, -10 * x)), smoothWheel: true });
      const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    } catch (e) { lenis = null; }
  }
  const scrollToY = (y, immediate) => { if (lenis) lenis.scrollTo(y, { immediate: !!immediate, force: true }); else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' }); };
  const scrollToEl = el => { if (!el) return; const y = el.getBoundingClientRect().top + window.scrollY - (el.id === 'shop' ? 70 : 64); scrollToY(Math.max(0, y)); };
  let locks = 0;
  let lockY = 0;
  // keep the page exactly where it was while an overlay is open, and return there on close
  const lock = on => {
    const was = locks > 0; locks = Math.max(0, locks + (on ? 1 : -1)); const l = locks > 0;
    if (l === was) return;
    if (l) { lockY = window.scrollY; if (lenis) lenis.stop(); document.documentElement.classList.add('is-locked'); window.scrollTo(0, lockY); }
    else { document.documentElement.classList.remove('is-locked'); window.scrollTo(0, lockY); if (lenis) { lenis.scrollTo(lockY, { immediate: true, force: true }); lenis.start(); } }
  };

  /* intrinsic image sizes: width/height attributes stop layout shift */
  const IMG_WH = {"img/hero-m.webp":[1200,1499],"img/hero-woman-2-m.webp":[1100,1215],"img/hero-woman-2.webp":[2400,1351],"img/hero-woman-3-m.webp":[1100,1215],"img/hero-woman-3.webp":[2400,1351],"img/hero-woman-4-m.webp":[1100,1215],"img/hero-woman-4.webp":[2400,1351],"img/hero-woman-m.webp":[1100,1215],"img/hero-woman.webp":[2400,1351],"img/hero.webp":[2400,1351],"img/ig-100.webp":[1000,1000],"img/ig-anua.webp":[1000,1778],"img/ig-hand-arencia.webp":[1000,1073],"img/ig-hand-cosrx.webp":[1000,1216],"img/ig-hand-cosrx2.webp":[1000,1179],"img/ig-hand-foam.webp":[1000,1034],"img/ig-hand-orange.webp":[1000,1091],"img/ig-hand-pdrn.webp":[1000,1053],"img/ig-hand-pink.webp":[1000,1000],"img/ig-hand-roundlab.webp":[1000,1114],"img/ig-mask.webp":[1000,1778],"img/ig-mist.webp":[1000,1778],"img/ig-quote.webp":[1000,1024],"img/ig-routine.webp":[1000,1778],"img/p-althea-eye-roller.webp":[1100,1048],"img/p-althea-mist.webp":[1100,1435],"img/p-body-peel.webp":[1100,1442],"img/p-boj-eye-serum.webp":[1100,1080],"img/p-cosrx-salicylic.webp":[1100,1455],"img/p-mochi-cleanser.webp":[1100,1074],"img/p-mud-mask.webp":[1100,1453],"img/p-pdrn-balm.webp":[1100,1442],"img/p-pdrn-eye-cream.webp":[1100,1430],"img/p-zero-foam.webp":[1100,1409],"img/poster-anua.webp":[540,960],"img/poster-mask.webp":[540,960],"img/poster-mist.webp":[540,960],"img/poster-routine.webp":[540,960],"img/ugc-bag.webp":[1000,1778],"img/ugc-face.webp":[1000,1778],"img/ugc-haul.webp":[1000,1778],"img/ugc-plants.webp":[1000,1777]};
  const wh = s => { const d = IMG_WH[s]; return d ? ` width="${d[0]}" height="${d[1]}"` : ''; };
  /* ================= STATIC I18N ================= */
  function applyStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (typeof v === 'string') el.innerHTML = v; });
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('[data-i18n-ph]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
    $$('[data-i18n-alt]').forEach(el => el.setAttribute('alt', t(el.dataset.i18nAlt)));
    $$('[data-i18n-href]').forEach(el => el.setAttribute('href', t(el.dataset.i18nHref)));
    $$('[data-price]').forEach(el => el.textContent = fmt(+el.dataset.price));
    $$('[data-wa]').forEach(el => el.href = wa(T[lang].wa[el.dataset.wa]));
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }
  function setLang(l) {
    if (l === lang) return;
    lang = l; store.set('kg_lang', l);
    try { const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(history.state, '', u); } } catch (e) { }
    renderAll();
  }

  /* ================= RENDER: home ================= */
  const badgeHTML = p => p.badge ? `<span class="badge ${p.badge === 'new' ? 'b-new' : ''}">${t('badge_' + p.badge)}</span>` : '';
  function cardHTML(p, i, why) {
    const w = wish.includes(p.id);
    return `<article class="card in" style="--i:${i}" data-id="${p.id}">
      <a class="card-media" href="#/p/${p.id}" data-product="${p.id}" aria-label="${esc(p.name)}">
        <img src="${p.img}"${wh(p.img)} alt="${esc(p.brand + ' ' + p.name)}" loading="lazy">
        ${badgeHTML(p)}
        <span class="card-view">${t('view')}<svg><use href="#i-arrow"/></svg></span>
      </a>
      <button class="heart" data-wish="${p.id}" aria-pressed="${w}" aria-label="${t('wish')}"><svg><use href="#i-heart"/></svg></button>
      <div class="card-body">
        <p class="card-brand">${esc(p.brand)}</p>
        <h3 class="card-name"><a href="#/p/${p.id}" data-product="${p.id}">${esc(p.name)}</a></h3>
        <p class="card-ben">${p.benefit[lang]}</p>${typeof why === 'string' ? `<p class="card-why"><svg><use href="#i-check"/></svg><span>${why}</span></p>` : ''}
        <div class="card-foot">
          <span class="card-price price">${fmt(p.price)}</span>
          <button class="btn btn-berry card-add" data-add="${p.id}"><svg><use href="#i-plus"/></svg><span>${t('add')}</span></button>
        </div>
      </div>
    </article>`;
  }
  function filtered() {
    let list = PRODUCTS.filter(p => (!filter.concern || p.concerns.includes(filter.concern)) && (!filter.cat || p.cats.includes(filter.cat)));
    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else list = [...list].sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    return list;
  }
  function renderGrid(animate) {
    const grid = $('#grid');
    const draw = () => {
      const list = filtered();
      grid.innerHTML = list.map(cardHTML).join('');
      $('#gridEmpty').hidden = list.length > 0;
      $('#shopCount').innerHTML = t('nProducts')(list.length) + (filter.concern || filter.cat ? ` · <button class="clear-f" data-f="all">${t('clearF')}<svg><use href="#i-x"/></svg></button>` : '');
      grid.classList.remove('is-out');
    };
    if (animate && !reduce && grid.children.length) { grid.classList.add('is-out'); setTimeout(draw, 230); } else draw();
  }
  function renderFilters() {
    const chip = (type, id, label) => `<button class="chip" data-f="${type}" data-v="${id || ''}" aria-pressed="${type === 'all' ? String(!filter.concern && !filter.cat) : String(filter[type] === id)}">${label}</button>`;
    $('#filters').innerHTML =
      `<div class="f-row"><span class="f-lab">${t('fConcern')}</span>` + CONCERNS.map(c => chip('concern', c.id, nameOf(c))).join('') + '</div>' +
      `<div class="f-row"><span class="f-lab">${t('fCat')}</span>` + CATS.map(c => chip('cat', c.id, nameOf(c))).join('') + '</div>';
    $$('.conc').forEach(b => b.setAttribute('aria-pressed', String(filter.concern === b.dataset.concern)));
  }
  function setFilter(type, v, scroll) {
    if (type === 'all') { filter.concern = null; filter.cat = null; }
    else filter[type] = filter[type] === v ? null : v;
    renderFilters(); renderGrid(true);
    if (scroll) goSection('#shop');
  }
  function renderConcerns() {
    $('#concRow').innerHTML = CONCERNS.map(c => {
      const n = PRODUCTS.filter(p => p.concerns.includes(c.id)).length;
      return `<button class="conc" data-concern="${c.id}" aria-pressed="${filter.concern === c.id}" data-appear="up" data-dist="24">
        <span class="conc-img"><img src="${c.img}"${wh(c.img)} alt="" loading="lazy"></span>
        <span class="conc-t"><b>${nameOf(c)}</b><small>${t('nProducts')(n)}</small></span></button>`;
    }).join('');
  }
  function renderMenus() {
    const count = (k, id) => PRODUCTS.filter(p => p[k].includes(id)).length;
    $('#megaCats').innerHTML = CATS.map(c => `<li><a href="#shop" data-fcat="${c.id}">${nameOf(c)}<small>${count('cats', c.id)}</small></a></li>`).join('');
    $('#megaConcerns').innerHTML = CONCERNS.map(c => `<li><a href="#shop" data-fconcern="${c.id}">${nameOf(c)}<small>${count('concerns', c.id)}</small></a></li>`).join('');
    if ($('#mmenuConcerns')) $('#mmenuConcerns').innerHTML = CONCERNS.map(c => `<a class="chip" href="#shop" data-fconcern="${c.id}">${nameOf(c)}</a>`).join('');
    $('#footShop').innerHTML = CATS.slice(0, 6).map(c => `<li><a href="#shop" data-fcat="${c.id}">${nameOf(c)}</a></li>`).join('');
  }
  function renderFaq() {
    $('#faqList').innerHTML = T[lang].faq.map((f, i) => accItem(f[0], f[1], 'faq' + i)).join('');
  }
  function accItem(title, body, id, open) {
    return `<div class="acc-item${open ? ' open' : ''}"><button class="acc-btn" aria-expanded="${!!open}" aria-controls="${id}"><span>${title}</span><span class="acc-ico"><svg><use href="#i-plus"/></svg></span></button>
      <div class="acc-panel" id="${id}"><div><div class="acc-txt">${body}</div></div></div></div>`;
  }


  /* ---------- routine story: 5 steps, value builds up, price revealed at the end ---------- */
  const RS = [
    { id: 'zero-foam', k: { it: 'Detergere', en: 'Cleanse' },
      h: { it: 'Pelle pulita, <em>senza</em> quella sensazione che tira', en: 'Clean skin, <em>without</em> that tight feeling' },
      what: { it: 'Una schiuma ricca e soffice che libera i pori da sebo in eccesso e micro-particelle di smog. Deterge a fondo, ma con delicatezza.', en: 'A rich, soft foam that frees pores from excess oil and fine dust particles. It cleanses thoroughly, yet gently.' },
      feel: { it: 'La crema densa diventa una schiuma morbida tra le mani: il primo respiro di freschezza della sera.', en: 'The dense cream turns into a soft foam in your hands: the first breath of freshness of the evening.' } },
    { id: 'boj-eye-serum', k: { it: 'Siero occhi', en: 'Eye serum' },
      h: { it: 'Uno sguardo più <em>riposato</em>', en: 'A more <em>rested</em> look' },
      what: { it: 'Retinal in liposomi ed estratto di radice di ginseng lavorano sull’aspetto di rughette, occhiaie e gonfiore, idratando il contorno occhi.', en: 'Retinal liposomes and ginseng root extract target the look of fine lines, dark circles and puffiness while hydrating the eye area.' },
      feel: { it: 'Un siero-crema setoso che si assorbe in un attimo, senza appiccicare.', en: 'A silky serum-cream that sinks in within moments, never sticky.' } },
    { id: 'althea-mist', k: { it: 'Idratare', en: 'Hydrate' },
      h: { it: 'Una carezza di <em>freschezza</em>', en: 'A touch of <em>freshness</em>' },
      what: { it: 'Crema ed essenza in un’unica mist bifasica: agitata, diventa una nebbia finissima che idrata e lenisce.', en: 'Cream and essence in one dual-layer mist: once shaken, it becomes an ultra-fine mist that hydrates and soothes.' },
      feel: { it: 'Una nebbia lattiginosa, fresca e mai appiccicosa, con un finish rugiadoso.', en: 'A milky mist, cool and never sticky, with a dewy finish.' } },
    { id: 'pdrn-balm', k: { it: 'Glow', en: 'Glow' },
      h: { it: 'Il tocco finale di <em>glow</em>', en: 'The final touch of <em>glow</em>' },
      what: { it: 'Uno stick che si scioglie sulla pelle e idrata le zone più secche e i segni d’espressione, con PDRN, collagene e peptidi.', en: 'A stick that melts on the skin and hydrates the driest areas and expression lines, with PDRN, collagen and peptides.' },
      feel: { it: 'Si scioglie al contatto, leggero e non unto: l’ultimo gesto prima di dormire.', en: 'It melts on contact, light and non-greasy: the last gesture before bed.' },
      note: { it: 'Se usi il siero occhi, applica il balm sul resto del viso evitando il contorno occhi.', en: 'If you use the eye serum, apply the balm to the rest of your face, avoiding the eye area.' } }
  ];
  let rsActive = -2, rsShown = 0, rsRaf = 0, rsRevealed = false;
  const rsSums = () => { let s = 0; return RS.map(x => (s = round2(s + P[x.id].price))); };
  function renderValue() {
    const sums = rsSums(); const b = bundlePrice(RS.map(x => x.id));
    $('#rsMedia').innerHTML = RS.map((x, i) => `<img src="${P[x.id].img}"${wh(P[x.id].img)} alt="" data-i="${i}"${i === 0 ? ' class="on"' : ''}>`).join('') +
      `<div class="rs-count"><span>${t('rsCount')}</span><b class="price" id="rsCountN">${fmt(rsShown)}</b></div><ol class="rs-dots">${RS.map(() => '<li></li>').join('')}</ol>`;
    $('#rsSteps').innerHTML = RS.map((x, i) => { const p = P[x.id]; return `<article class="rs-step" data-i="${i}">
      <img class="rs-img-m" src="${p.img}"${wh(p.img)} alt="" loading="lazy">
      <div class="rs-body"><p class="rs-k"><span class="rs-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span>Step ${i + 1} · ${x.k[lang]}</span></p>
      <h3 class="rs-h">${x.h[lang]}</h3>
      <p class="rs-p"><b>${t('rsWhat')}</b> ${x.what[lang]}</p>
      <p class="rs-p rs-feel"><b>${t('rsFeel')}</b> ${x.feel[lang]}</p>${x.note ? `<p class="rs-note"><svg><use href="#i-care"/></svg><span>${x.note[lang]}</span></p>` : ''}
      <p class="rs-prod"><span>${esc(p.brand)} · ${esc(p.name)} · <span class="price">${fmt(p.price)}</span></span><a href="#/p/${p.id}" data-product="${p.id}">${t('rsMore')}<svg><use href="#i-arrow"/></svg></a></p>
      <p class="rs-run-m">${t('rsCount')} <b class="price">${fmt(sums[i])}</b></p></div></article>`; }).join('');
    $('#rsReveal').innerHTML = `<p class="rs-r-k">${t('rsRevealK')}</p><h2 class="h2 rs-r-h">${t('rsRevealH')}</h2>
      <ul class="rs-thumbs">${RS.map(x => `<li><img src="${P[x.id].img}"${wh(P[x.id].img)} alt="${esc(P[x.id].name)}" loading="lazy"></li>`).join('')}</ul>
      <p class="rs-was-row"><span>${t('rsWasL')}</span><span class="rs-was price" id="rsWas">${fmt(rsRevealed ? b.sum : 0)}</span></p>
      <div class="rs-now"><b class="price" id="rsNow">${fmt(b.price)}</b><span class="save-chip">-${b.pct}%</span></div>
      <ul class="rs-lines"><li>${t('saveYou')(fmt(b.save))}</li><li>${t('rsPer')(fmt(round2(b.price / RS.length)))}</li><li>${t('rateLine')(fmt(rate3(b.price)))} <span class="rate-b">Scalapay</span><span class="rate-b">Klarna</span></li></ul>
      <button class="btn btn-berry btn-xl btn-glow rs-cta" id="valueAdd" data-bundle="${RS.map(x => x.id).join(',')}" data-btype="routine"><svg><use href="#i-bag"/></svg><span>${t('rsCta')(fmt(b.price))}</span></button>
      <a class="rs-ask" href="${wa(t('rsWa'))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>${t('rsAsk')}</a>
      <p class="save-tbc">${t('saveTbc')}</p>`;
    if (rsRevealed || reduce) { rsRevealed = true; $('#rsReveal').classList.add('struck', 'done'); $('#rsWas').textContent = fmt(b.sum); }
    rsActive = -2; updateValue(true);
  }
  function rsTween(to) {
    cancelAnimationFrame(rsRaf); const el = $('#rsCountN'); if (!el) return;
    const from = rsShown, t0 = performance.now(), D = reduce ? 0 : 520;
    el.parentNode.classList.remove('tick'); void el.offsetWidth; el.parentNode.classList.add('tick');
    const step = now => { const k = D ? Math.min(1, (now - t0) / D) : 1; rsShown = round2(from + (to - from) * (1 - Math.pow(1 - k, 3))); el.textContent = fmt(rsShown); if (k < 1) rsRaf = requestAnimationFrame(step); else { rsShown = to; el.textContent = fmt(to); } };
    rsRaf = requestAnimationFrame(step);
  }
  function rsPlayReveal() {
    const el = $('#rsReveal'), was = $('#rsWas'); const b = bundlePrice(RS.map(x => x.id));
    if (reduce) { was.textContent = fmt(b.sum); el.classList.add('struck', 'done'); return; }
    el.classList.add('go'); const t0 = performance.now(), D = 800;
    const step = now => { const k = Math.min(1, (now - t0) / D); was.textContent = fmt(round2(b.sum * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); else { was.textContent = fmt(b.sum); setTimeout(() => el.classList.add('struck'), 120); setTimeout(() => el.classList.add('done'), 520); } };
    requestAnimationFrame(step);
  }
  function updateValue(force) {
    const steps = $$('#rsSteps .rs-step'); if (!steps.length || $('#home').hidden) return;
    const mid = innerHeight * 0.6; let a = -1;
    steps.forEach((el, i) => { if (el.getBoundingClientRect().top < mid) a = i; });
    if (a !== rsActive) {
      rsActive = a; const sums = rsSums();
      $$('#rsMedia img').forEach((im, i) => im.classList.toggle('on', i === Math.max(0, a)));
      $$('#rsMedia .rs-dots li').forEach((d, i) => d.classList.toggle('on', i <= a));
      steps.forEach((el, i) => el.classList.toggle('is-on', i === a || (a < 0 && i === 0)));
      rsTween(a < 0 ? 0 : sums[a]);
    }
    const rv = $('#rsReveal');
    if (!rsRevealed && rv && rv.getBoundingClientRect().top < innerHeight * 0.72) { rsRevealed = true; rsPlayReveal(); }
  }
  function renderWhyk() {
    $('#whykGrid').innerHTML = t('whyk').map((c, i) => `<div class="whyk-card${i === 3 ? ' is-wa' : ''}"><span class="whyk-ico"><svg><use href="#${c[0]}"/></svg></span><h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('');
    if ($('#howkSteps')) $('#howkSteps').innerHTML = t('howk').map((c, i) => `<li class="howk-step"><span class="howk-n">${i + 1}</span><h3>${c[0]}</h3><p>${c[1]}</p></li>`).join('');
  }

  /* ---------- quiz ---------- */
  // every pick must keep the routine safe (routineSafe): one retinoid per area, no retinoid + strong acid,
  // max one face exfoliant, no duplicate step. The concern-driven treatment is chosen first; slots that can't be filled safely are dropped.
  function routineFor(a) {
    const chosen = [];
    const pick = (...ids) => { const id = ids.find(x => P[x] && !chosen.includes(x) && routineSafe(chosen.concat(x))); if (id) chosen.push(id); return id; };
    const c = a.concern, s = a.skin;
    const treat = c === 'pori' ? pick('mud-mask') : c === 'occhi' ? pick('boj-eye-serum', 'althea-eye-roller') : c === 'glow' ? pick('pdrn-balm') : pick('althea-mist');
    const cleanser = (s === 'grassa' || c === 'pori') ? pick('cosrx-salicylic', 'zero-foam', 'mochi-cleanser') : (s === 'sensibile' || s === 'secca' || c === 'rossori') ? pick('mochi-cleanser', 'zero-foam') : pick('zero-foam', 'mochi-cleanser');
    const eye = a.steps === '5' ? (c === 'occhi' ? pick('althea-eye-roller', 'pdrn-eye-cream') : pick('pdrn-eye-cream', 'boj-eye-serum')) : null;
    const hydra = pick('althea-mist', 'pdrn-balm');
    const extra = a.steps === '5' ? pick('pdrn-balm') : null;
    return [['cleanser', cleanser], ['treat', treat], ['eye', eye], ['hydra', hydra], ['extra', extra]].filter(x => x[1]);
  }
  function labelOf(qi, v) { const o = T[lang].Q[qi].o.find(x => x[0] === v); return o ? o[1] : ''; }
  function renderQuiz(dir) {
    const card = $('#quizCard'); const Q = T[lang].Q;
    $$('#quizProg li').forEach((li, i) => li.classList.toggle('on', i < quiz.step || quiz.step === 3));
    let html;
    if (quiz.step < 3) {
      const q = Q[quiz.step];
      html = `<div class="q-step"><div class="q-meta"><span>${t('qStep')(quiz.step + 1, 3)}</span>${quiz.step ? `<button class="q-back" data-qback><svg><use href="#i-back"/></svg>${t('qBack')}</button>` : ''}</div>
        <h3 class="q-title">${q.t}</h3>
        <div class="q-opts">${q.o.map(o => `<button class="q-opt" data-qk="${q.k}" data-qv="${o[0]}" aria-pressed="${quiz.a[q.k] === o[0]}"><b>${o[1]}</b><small>${o[2]}</small></button>`).join('')}</div></div>`;
    } else {
      const r = routineFor(quiz.a); const tot = r.reduce((s, x) => s + P[x[1]].price, 0);
      html = `<div class="q-step"><div class="q-meta"><span>${labelOf(0, quiz.a.skin)} · ${labelOf(1, quiz.a.concern)} · ${labelOf(2, quiz.a.steps)}</span><button class="q-back" data-qback><svg><use href="#i-back"/></svg>${t('qBack')}</button></div>
        <div class="q-res-h"><h3 class="q-title">${t('qResH')}</h3></div>
        ${r.length < Number(quiz.a.steps) ? `<p class="q-safe"><svg><use href="#i-care"/></svg><span>${t('qSafe')(r.length)}</span></p>` : ''}
        ${r.some(x => x[1] === 'pdrn-balm') && r.some(x => P[x[1]].retArea === 'eye') ? `<p class="q-safe"><svg><use href="#i-care"/></svg><span>${RS.find(x => x.id === 'pdrn-balm').note[lang]}</span></p>` : ''}
        <ol class="q-list">${r.map((x, i) => { const p = P[x[1]]; return `<li class="q-item" style="--i:${i}"><span class="q-n">${i + 1}</span><a href="#/p/${p.id}" data-product="${p.id}"><img src="${p.img}"${wh(p.img)} alt="" loading="lazy"></a><a href="#/p/${p.id}" data-product="${p.id}" style="min-width:0"><small>${t('steps')[x[0]]}</small><b>${esc(p.name)}</b></a><span class="price">${fmt(p.price)}</span></li>`; }).join('')}</ol>
        <div class="q-total">${saveHTML(bundlePrice(r.map(x => x[1])), 'quiz', 'sm')}</div>
        <div class="q-actions"><button class="btn btn-berry btn-lg btn-glow" data-qadd><svg><use href="#i-bag"/></svg><span>${t('qAddAll')(fmt(bundlePrice(r.map(x => x[1])).price))}</span></button>
        <a class="btn btn-teal btn-lg" target="_blank" rel="noopener" href="${wa(T[lang].wa.quiz(labelOf(0, quiz.a.skin), labelOf(1, quiz.a.concern), r.map((x, i) => `${i + 1}. ${t('steps')[x[0]]}: ${P[x[1]].name} – ${fmt(P[x[1]].price)}`).join('\n'), fmt(tot)))}"><svg><use href="#i-wa"/></svg><span>${t('qAsk')}</span></a>
        <button class="q-redo" data-qredo>${t('qRedo')}</button></div></div>`;
    }
    const old = card.firstElementChild;
    if (dir && old && !reduce) {
      old.classList.add('leave');
      setTimeout(() => {
        card.innerHTML = html; card.firstElementChild.classList.add('enter');
        if (quiz.step === 3) { const r = card.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 60) scrollToY(Math.max(0, window.scrollY + r.top - 90)); }
      }, 260);
    } else card.innerHTML = html;
  }

  /* ================= CART ================= */
  const lineTotal = () => cart.reduce((s, l) => s + P[l.id].price * l.qty, 0);
  const cartQty = () => cart.reduce((s, l) => s + l.qty, 0);
  function saveCart() { store.set('kg_cart', cart); store.set('kg_bundles', bundles); }
  function validBundles() {
    const avail = {}; cart.forEach(l => { avail[l.id] = l.qty; }); const out = [];
    bundles.forEach(b => { if (b.ids.every(id => (avail[id] || 0) > 0)) { b.ids.forEach(id => avail[id]--); out.push(b); } });
    return out;
  }
  const discounts = () => validBundles().map(b => ({ type: b.type, save: bundlePrice(b.ids).save }));
  const cartTotal = () => round2(lineTotal() - discounts().reduce((s, d) => s + d.save, 0));
  function addBundle(type, ids, srcImg) {
    ids.forEach(id => addToCart(id, 1, null, { silent: true }));
    bundles.push({ type, ids: ids.slice() }); saveCart();
    afterAdd(srcImg, { open: true });
  }
  function addToCart(id, qty = 1, srcImg, opts = {}) {
    const l = cart.find(x => x.id === id); if (l) l.qty += qty; else cart.push({ id, qty });
    saveCart();
    if (!opts.silent) afterAdd(srcImg, opts);
  }
  function afterAdd(srcImg, opts) {
    const done = () => { renderCart(); bump(); if (opts.open) openDrawer(); else toast(opts.msg || t('toastAdd'), true); };
    if (srcImg && !reduce) fly(srcImg, done); else done();
  }
  function bump() { const c = $('#cartCount'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  function fly(img, cb) {
    const r = img.getBoundingClientRect(); const target = $('#cartBtn').getBoundingClientRect();
    if (r.width === 0 || r.bottom < 0 || r.top > innerHeight) { cb(); return; }
    const size = Math.min(110, r.width, r.height);
    const f = document.createElement('img'); f.src = img.currentSrc || img.src; f.className = 'fly'; f.alt = '';
    const x0 = r.left + r.width / 2 - size / 2, y0 = r.top + r.height / 2 - size / 2;
    Object.assign(f.style, { width: size + 'px', height: size + 'px', left: x0 + 'px', top: y0 + 'px' });
    document.body.appendChild(f);
    const dx = target.left + target.width / 2 - (x0 + size / 2), dy = target.top + target.height / 2 - (y0 + size / 2);
    const a = f.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * .55}px, ${dy * .55 - 60}px) scale(.55)`, opacity: 1, offset: .55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.16)`, opacity: .5 }
    ], { duration: 760, easing: EASE });
    a.onfinish = () => { f.remove(); cb(); };
  }
  function setQty(id, q) { const l = cart.find(x => x.id === id); if (!l) return; l.qty = Math.max(0, q); if (!l.qty) cart = cart.filter(x => x !== l); saveCart(); renderCart(); }
  function cartWaText() {
    const lines = cart.map(l => `• ${P[l.id].name} (${P[l.id].brand}) × ${l.qty} – ${fmt(P[l.id].price * l.qty)}`).concat(discounts().map(d => `• ${t('disc_' + d.type)} −${fmt(d.save)}`)).join('\n');
    return T[lang].wa.cart(lines, fmt(cartTotal()));
  }
  function renderCart() {
    const n = cartQty(); const cc = $('#cartCount'); cc.textContent = n; cc.classList.toggle('has', n > 0);
    $('#drawerN').textContent = n ? `(${n})` : '';
    bundles = validBundles(); saveCart();
    const sub = lineTotal(); const ds = discounts(); const tot = cartTotal(); const left = round2(Math.max(0, SHIP_FREE - tot));
    const shipEl = $('#ship'); const pct = Math.min(1, tot / SHIP_FREE);
    if (!shipEl.querySelector('.ship-track')) shipEl.innerHTML = `<p class="ship-t"></p><div class="ship-track"><div class="ship-bar"><i></i></div><span class="ship-truck"><svg><use href="#i-truck"/></svg></span></div><small></small>`;
    shipEl.classList.toggle('ok', left <= 0);
    shipEl.querySelector('.ship-t').innerHTML = left > 0 ? t('shipLeft')(fmt(left)) : `<svg><use href="#i-check"/></svg>${t('shipDone')}`;
    shipEl.querySelector('.ship-bar i').style.transform = `scaleX(${pct.toFixed(3)})`;
    shipEl.querySelector('.ship-truck').style.left = `${(pct * 100).toFixed(1)}%`;
    shipEl.querySelector('small').textContent = t('shipTbc');
    syncPdpShip();
    $('#ship').hidden = !cart.length;
    if (!cart.length) {
      $('#drawerBody').innerHTML = `<div class="empty"><svg><use href="#i-bag"/></svg><b>${t('emptyCart')}</b><p>${t('emptyCartP')}</p><a class="btn btn-berry" href="#shop" data-scroll data-close-drawer>${t('heroCta')}</a></div>`;
      $('#drawerFoot').hidden = true; return;
    }
    $('#drawerFoot').hidden = false;
    const recs = recommendForCart(cart, { limit: isMobile() ? 1 : 2 });
    const recKeys = recs.map(r => r.id).join(','); const fresh = recKeys !== lastRecKeys; const prevKeys = lastRecKeys.split(','); lastRecKeys = recKeys;
    $('#drawerBody').innerHTML = cart.map(l => { const p = P[l.id]; return `<div class="line"><a href="#/p/${p.id}" data-product="${p.id}" data-close-drawer><img src="${p.img}"${wh(p.img)} alt=""></a>
      <div><small>${esc(p.brand)}</small><b>${esc(p.name)}</b><div class="line-ctl"><div class="qty"><button data-lq="${p.id}" data-d="-1" aria-label="${t('qtyMinus')}"><svg><use href="#i-minus"/></svg></button><output>${l.qty}</output><button data-lq="${p.id}" data-d="1" aria-label="${t('qtyPlus')}"><svg><use href="#i-plus"/></svg></button></div>
      <button class="line-rm" data-rm="${p.id}">${t('remove')}</button></div></div><span class="price">${fmt(p.price * l.qty)}</span></div>`; }).join('') +
      (recs.length ? `<div class="upsell"><p>${t('upsell')}</p>${recs.map(r => { const p = P[r.id]; const rs = recReason(r, 'cart'); return `<div class="up-item${fresh && !prevKeys.includes(r.id) ? ' rec-in' : ''}" data-key="${r.id}"><a href="#/p/${p.id}" data-product="${p.id}" data-close-drawer><img src="${p.img}"${wh(p.img)} alt=""></a><div><b>${esc(p.name)}</b><span class="up-why">${rs.main}</span>${rs.extra.map(x => `<span class="up-extra">${x}</span>`).join('')}<span class="price">${fmt(p.price)}</span></div><button class="up-add" data-upadd="${p.id}"${r.bundle ? ` data-upb="${r.bundle.type}|${r.bundle.ids.join(',')}"` : ''}><svg><use href="#i-plus"/></svg>${t('add')}</button></div>`; }).join('')}</div>` : '');
    $('#drawerFoot').innerHTML = `<div class="sub sub-s"><span>${t('subtotal')}</span><span class="price">${fmt(sub)}</span></div>
      ${ds.map(d => `<div class="sub sub-disc"><span>${t('disc_' + d.type)} <span class="save-chip">-${Math.round(BUNDLE_PCT * 100)}%</span></span><span class="price">−${fmt(d.save)}</span></div>`).join('')}
      ${ds.length ? `<p class="sub-note">${t('saveTbc')}</p>` : ''}
      <div class="sub sub-tot"><span>${t('total')}</span><span class="price">${fmt(tot)}</span></div>
      <p class="tot-rate">${t('rateLine')(fmt(rate3(tot)))}</p>
      <button class="btn btn-berry btn-lg btn-block" data-checkout><svg><use href="#i-lock"/></svg>${t('checkout')}</button>
      <a class="btn btn-outline btn-block" target="_blank" rel="noopener" href="${wa(cartWaText())}"><svg><use href="#i-wa"/></svg>${t('orderWa')}</a>`;
    $('#modalWa').href = wa(cartWaText());
  }
  function openDrawer() { if ($('#drawer').classList.contains('on')) return; closeAll(); $('#toast').classList.remove('on'); $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); lock(true); setTimeout(() => $('#drawerClose').focus({ preventScroll: true }), 50); }
  function closeDrawer() { if (!$('#drawer').classList.contains('on')) return; $('#drawer').classList.remove('on'); $('#scrim').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); lock(false); }
  function openModal() { $('#modalWa').href = wa(cartWaText()); $('#modal').classList.add('on'); $('#modal').setAttribute('aria-hidden', 'false'); }
  function closeModal() { $('#modal').classList.remove('on'); $('#modal').setAttribute('aria-hidden', 'true'); }
  let toastT = 0;
  function toast(msg, withBtn) {
    const el = $('#toast'); el.innerHTML = `<span>${msg}</span>${withBtn ? `<button data-opencart>${t('toastBtn')}</button>` : ''}`;
    el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 3200);
  }


  /* ================= smart recommendations (cart upsell + "Ti potrebbe piacere") =================
     Deterministic scoring, data on each product: step, area, concerns, retinoid/acid flags, research pair. */
  const REC_META = {
    'mud-mask': { step: 'mask', area: 'face', acid: true }, 'althea-mist': { step: 'hydrate', area: 'face' },
    'pdrn-balm': { step: 'glow', area: 'face', retinoid: true }, 'body-peel': { step: 'body', area: 'body', acid: true },
    'boj-eye-serum': { step: 'eye', area: 'face', retinoid: true }, 'althea-eye-roller': { step: 'eye', area: 'face', retinoid: true },
    'pdrn-eye-cream': { step: 'eye', area: 'face', retinoid: true }, 'mochi-cleanser': { step: 'cleanse', area: 'face' },
    'zero-foam': { step: 'cleanse', area: 'face' }, 'cosrx-salicylic': { step: 'cleanse', area: 'face', acid: true }
  };
  PRODUCTS.forEach(p => Object.assign(p, { retinoid: false, acid: false, retArea: null, acidLevel: null }, REC_META[p.id]));
  // retinoid area (eye products on the eye area, balm on the rest of the face) and exfoliant strength, from the research cautions
  Object.assign(P['boj-eye-serum'], { retArea: 'eye' }); Object.assign(P['althea-eye-roller'], { retArea: 'eye' }); Object.assign(P['pdrn-eye-cream'], { retArea: 'eye' }); Object.assign(P['pdrn-balm'], { retArea: 'face' });
  Object.assign(P['mud-mask'], { acidLevel: 'strong' }); Object.assign(P['body-peel'], { acidLevel: 'strong' }); Object.assign(P['cosrx-salicylic'], { acidLevel: 'mild' });
  function routineSafe(ids) {
    const ps = ids.map(id => P[id]); const slot = new Set(), ra = new Set();
    for (const p of ps) { const k = p.step + ':' + p.area; if (slot.has(k)) return false; slot.add(k); }
    for (const p of ps) if (p.retinoid) { if (ra.has(p.retArea)) return false; ra.add(p.retArea); }
    const faceAcids = ps.filter(p => p.acid && p.area === 'face');
    if (faceAcids.length > 1) return false;
    if (ps.some(p => p.retinoid) && faceAcids.some(p => p.acidLevel === 'strong')) return false;
    return true;
  }
  const safeList = (ids, keep) => { const out = []; [keep].concat(ids.filter(x => x !== keep)).filter(Boolean).forEach(id => { if (P[id] && routineSafe(out.concat(id))) out.push(id); }); return ids.filter(x => out.includes(x)); };
  const pairOf = id => { try { const r = window.KG_RESEARCH && window.KG_RESEARCH[id]; if (r && r.it && r.it.pair && P[r.it.pair.slug]) return r.it.pair.slug; } catch (e) { } return P[id].pair; };
  const bundleDefs = () => PRODUCTS.map(p => ({ type: 'pair', ids: [p.id, pairOf(p.id)] })).concat([{ type: 'routine', ids: VALUE_ROUTINE }], Object.keys(R3).map(id => ({ type: 'r3', ids: safeList(R3[id], id) }))).filter(b => b.ids.length > 1 && routineSafe(b.ids));
  function recommendForCart(items, opts = {}) {
    const limit = opts.limit || 2, ctx = opts.ctx || 'cart', exclude = opts.exclude || [];
    const ids = [...new Set((items || []).map(x => typeof x === 'string' ? x : x.id))].filter(id => P[id]);
    if (!ids.length) return [];
    const inCart = new Set(ids), cp = ids.map(id => P[id]);
    const slots = new Set(cp.map(p => p.step + ':' + p.area)), steps = new Set(cp.map(p => p.step));
    const concerns = new Set(cp.flatMap(p => p.concerns));
    const hasRet = cp.some(p => p.retinoid), hasFaceAcid = cp.some(p => p.acid && p.area === 'face');
    const hasFace = cp.some(p => p.area === 'face'), bodyCtx = cp.some(p => p.area === 'body' || p.acid);
    const total = ctx === 'cart' ? (opts.total != null ? opts.total : cartTotal()) : 0;
    const out = [];
    PRODUCTS.forEach(c => {
      if (inCart.has(c.id) || exclude.includes(c.id)) return;
      if (!cp.every(p => routineSafe([p.id, c.id]))) return;              // same safety rules as every routine (pairwise)
      if (c.id === 'body-peel' && !bodyCtx) return;                        // body peel only with body/acid context
      let score = 0; const why = [];
      const partner = cp.find(p => pairOf(p.id) === c.id);
      if (partner) { score += 5; why.push({ k: 'pair', w: partner }); }
      const shared = c.concerns.find(x => concerns.has(x));
      // a missing step counts when it serves the same concern; cleansing and hydration belong to every face routine
      if (!steps.has(c.step) && (shared || ((c.step === 'hydrate' || c.step === 'cleanse') && hasFace))) { score += 3; why.push({ k: 'step' }); }
      if (shared) { score += 2; why.push({ k: 'concern', c: shared }); }
      const bdl = bundleDefs().find(b => b.ids.length > 1 && b.ids.includes(c.id) && b.ids.every(id => id === c.id || inCart.has(id)));
      if (bdl) { score += 2; why.push({ k: 'bundle' }); }
      if (ctx === 'cart' && total < SHIP_FREE && total + c.price - (bdl ? bundlePrice(bdl.ids).save : 0) >= SHIP_FREE) { score += 1; why.push({ k: 'ship', left: round2(SHIP_FREE - total) }); }
      // shipping alone is never a reason: a suggestion needs at least one fit signal (pair, step, concern or bundle)
      if (score > 0 && why.some(x => x.k !== 'ship')) out.push({ id: c.id, score, why, bundle: bdl || null });
    });
    out.sort((a, b) => b.score - a.score || P[a.id].price - P[b.id].price || PRODUCTS.indexOf(P[a.id]) - PRODUCTS.indexOf(P[b.id]));
    const picked = [], used = new Set();
    for (const r of out) { const st = P[r.id].step; if (used.has(st)) continue; used.add(st); picked.push(r); if (picked.length >= limit) break; }
    return picked;
  }
  function recReason(r, ctx) {
    const c = P[r.id], f = k => r.why.find(x => x.k === k);
    const pr = f('pair'), stepWhy = pr && pr.w.area !== c.area ? t('recCross') : t('recStepWhy')[c.step];
    const save = r.bundle ? fmt(bundlePrice(r.bundle.ids).save) : '';
    let main, used = '';
    if (pr) main = t('recPair')(ctx === 'pdp' ? t('recThis') : t('recShort')[pr.w.id], stepWhy);
    else if (f('step')) main = t('recStep')(stepWhy);
    else if (f('bundle')) { main = t('recBundleMain')(save); used = 'bundle'; }
    else if (f('ship')) { main = t('recShipMain')(fmt(f('ship').left)); used = 'ship'; }
    else main = t('recConcern')(t('recConcernN')[f('concern').c]);
    const extra = [];
    if (f('bundle') && used !== 'bundle') extra.push(t('recBundle')(fmt(c.price), save));
    if (f('ship') && used !== 'ship') extra.push(t('recShip'));
    return { main, extra };
  }
  let lastRecKeys = '';

  /* ================= PRODUCT PAGE ================= */
  const research = id => { try { const r = window.KG_RESEARCH && window.KG_RESEARCH[id]; return r ? (r[lang] || r.it) : null; } catch (e) { return null; } };
  const TBC_EN = { 'da verificare sulla confezione': 'to be verified on the pack', 'da verificare su confezione': 'to be verified on the pack', 'da verificare': 'to be verified' };
  const mark = s => esc(s || '').replace(/\[(da verificare[^\]]*)\]/g, (m, x) => `<span class="tbc">[${lang === 'en' ? (TBC_EN[x.trim()] || 'to be verified') : x}]</span>`);
  function renderProduct(id) {
    const p = P[id] || P['pdrn-balm']; curProduct = p; pdpQty = 1;
    const cat = CATS.find(c => c.id === p.cats[0]);
    $('#crumbs').innerHTML = `<a class="back" href="#shop" data-backhome><svg><use href="#i-back"/></svg>${t('back')}</a><a href="#top" data-home class="hide-m">${t('home')}</a><span class="sep hide-m">/</span><a href="#shop" data-scroll>Shop</a><span class="sep">/</span><a href="#shop" data-fcat="${cat.id}">${nameOf(cat)}</a><span class="sep hide-m">/</span><span class="cur hide-m">${esc(p.name)}</span>`;
    const views = p.gallery.length > 1 ? p.gallery.map(src => ({ src, z: 1, pos: '50% 50%' })) : [];
    const g = views.length ? views : [{ src: p.img, z: 1, pos: '50% 50%' }, { src: p.img, z: 1.7, pos: '50% 45%' }, { src: p.img, z: 1.45, pos: '50% 85%' }];
    const mainImg = $('#gMainImg');
    mainImg.loading = 'eager'; mainImg.src = p.img; mainImg.alt = `${p.brand} ${p.name}`; mainImg.style.objectPosition = '50% 50%'; mainImg.style.transformOrigin = '50% 50%';
    $('#gMain').classList.remove('zoom'); $('#gMain').dataset.z = '1';
    $('#gMain').querySelector('.g-hint')?.remove();
    $('#gMain').insertAdjacentHTML('beforeend', `<span class="g-hint">${matchMedia('(hover: none)').matches ? t('zoomHintT') : t('zoomHint')}</span>`);
    $('#gThumbs').innerHTML = g.map((v, i) => `<button class="g-thumb" data-g="${i}" data-src="${v.src}" data-z="${v.z}" data-pos="${v.pos}" aria-pressed="${i === 0}" aria-label="${i + 1}"><img src="${v.src}"${wh(v.src)} alt="" style="transform:scale(${v.z});transform-origin:${v.pos}"></button>`).join('');
    mainImg.style.transform = '';
    $('#pdpBrand').textContent = p.brand;
    $('#pdpName').textContent = p.name;
    $('#pdpPrice').textContent = fmt(p.price);
    $('#pdpChips').innerHTML = p.chips[lang].map(c => `<li>${c}</li>`).join('');
    const R = research(p.id);
    $('#pdpTag').innerHTML = R ? mark(R.tagline) : '';
    const S0 = shortOf(p.id);
    $('#pdpShort').innerHTML = S0 ? `<p>${mark(S0.lead)}</p><ul class="pdp-pts">${S0.pts.map(x => `<li>${mark(x)}</li>`).join('')}</ul>` : `<p>${R ? mark(R.what) : esc(p.short[lang])}</p>`;
    $('#pdpQtyN').textContent = pdpQty;
    $('#pdpWa').href = wa(T[lang].wa.product(p, pdpQty, fmt(p.price * pdpQty)));
    const desc = p.desc[lang]; let dh = ''; let inList = false;
    desc.forEach(line => { if (line.startsWith('•')) { if (!inList) { dh += '<ul>'; inList = true; } dh += `<li>${esc(line.slice(1).trim())}</li>`; } else { if (inList) { dh += '</ul>'; inList = false; } dh += `<p>${esc(line)}</p>`; } });
    if (inList) dh += '</ul>';
    $('#pdpWhy').innerHTML = S0 ? `<h2 class="why-h">${t('whyH')}</h2><ul class="why-list">${S0.why.slice(0, 4).map(w => `<li><span class="why-ico"><svg><use href="#i-check"/></svg></span><span><b>${mark(w[0])}</b> ${mark(w[1])}</span></li>`).join('')}</ul>` : '';
    $('#pdpFacts').innerHTML = '';
    const ingHTML = S0 ? `<ul class="ing-list ing-short">${S0.ingr.slice(0, 5).map(x => `<li><b>${mark(x[0])}</b> – ${mark(x[1])}</li>`).join('')}</ul>` : '';
    const howHTML = S0 ? `<ol class="how-list">${S0.how.slice(0, 4).map(x => `<li>${mark(x)}</li>`).join('')}</ol>${warnBox(S0)}` : `<p class="tbc">${t('howTbc')}</p>`;
    $('#pdpAcc').innerHTML = accItem(t('accIngr'), ingHTML, 'a-ingr') + accItem(t('accHow'), howHTML, 'a-how') +
      accItem(t('accOrig'), dh, 'a-desc') + accItem(t('accShip'), `<p class="tbc">${t('shipTbcLong')}</p>`, 'a-ship');
    // re-trigger info entrance
    $$('#pdpInfo > *').forEach(el => { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
    // bundle
    const q = P[(R && R.pair && P[R.pair.slug]) ? R.pair.slug : p.pair]; const bb = bundlePrice([p.id, q.id]);
    const bItem = x => `<a class="b-item" href="#/p/${x.id}" data-product="${x.id}"><img src="${x.img}"${wh(x.img)} alt=""><span><small>${esc(x.brand)}</small><b>${esc(x.name)}</b><span class="price">${fmt(x.price)}</span></span></a>`;
    $('#bundle').innerHTML = `<div class="bundle-h"><h2 class="h2">${t('bundleH')}</h2><p>${shortOf(p.id) ? `<b>${t('bundleWhy')}</b> ${mark(cap1(shortOf(p.id).pair))}` : (R && R.pair ? `<b>${t('bundleWhy')}</b> ${mark(R.pair.why)}` : t('bundleP'))}</p></div>
      <div class="bundle-body">${bItem(p)}<span class="b-plus">+</span>${bItem(q)}<div class="b-tot">${saveHTML(bb, 'pair', 'sm')}<button class="btn btn-berry btn-lg btn-block" data-bundle="${p.id},${q.id}" data-btype="pair"><svg><use href="#i-bag"/></svg>${t('bundleBtn')(fmt(bb.price))}</button></div></div>`;
    // related: same concern first
    const rel = recommendForCart([p.id], { limit: 4, ctx: 'pdp', exclude: [q.id] });
    $('#related').innerHTML = rel.map((r, i) => cardHTML(P[r.id], i, recReason(r, 'pdp').main)).join('');
    $('#related').closest('.related').hidden = !rel.length;
    $('#stickyImg').src = p.img;
    renderPdpV3(p, R, q);
    document.title = `${p.name} · ${p.brand} · KGLOW STOREBYN`;
  }
  function updatePdpQty(d) {
    pdpQty = Math.max(1, Math.min(20, pdpQty + d)); $('#pdpQtyN').textContent = pdpQty;
    $('#pdpWa').href = wa(T[lang].wa.product(curProduct, pdpQty, fmt(curProduct.price * pdpQty)));
    syncSticky();
  }
  function syncSticky() {
    const tot = curProduct.price * pdpQty;
    $('#stickyTxt').textContent = t('stickyBtn'); $('#stickyPrice').textContent = fmt(tot); $('#stickyRate').textContent = t('rateShort')(fmt(rate3(tot)));
  }
  const R3 = { 'mud-mask': ['zero-foam', 'mud-mask', 'althea-mist'], 'althea-mist': ['mochi-cleanser', 'pdrn-eye-cream', 'althea-mist'], 'pdrn-balm': ['zero-foam', 'boj-eye-serum', 'pdrn-balm'], 'boj-eye-serum': ['mochi-cleanser', 'boj-eye-serum', 'pdrn-balm'], 'althea-eye-roller': ['mochi-cleanser', 'althea-eye-roller', 'althea-mist'], 'pdrn-eye-cream': ['zero-foam', 'pdrn-eye-cream', 'pdrn-balm'], 'mochi-cleanser': ['mochi-cleanser', 'boj-eye-serum', 'althea-mist'], 'zero-foam': ['zero-foam', 'mud-mask', 'althea-mist'], 'cosrx-salicylic': ['cosrx-salicylic', 'mud-mask', 'althea-mist'] };
  function topSplit(s, seps) { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d = Math.max(0, d - 1); if (d === 0 && seps.includes(ch)) { if (cur.trim()) out.push(cur.trim()); cur = ''; } else cur += ch; } if (cur.trim()) out.push(cur.trim()); return out; }
  const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
  function cautionsOf(R) {
    const pats = lang === 'it' ? [/gravidanz|allattament/i, /patch test|sensibil/i, /non abbin|non usare|solo per il corpo/i, /evita(ndo)? (il )?contorno occhi/i] : [/pregnan|breastfeed/i, /patch test|sensitive/i, /don.t combine|do not combine|body only|don.t use/i, /avoid(ing)? the eye area/i];
    const out = []; pats.forEach(re => { const h = R.how.find(x => re.test(x) && !out.includes(x)); if (h && out.length < 2) out.push(h); });
    return out;
  }
  const shortOf = id => { try { const s = window.KG_SHORT && window.KG_SHORT[id]; return s ? (s[lang] || s.it) : null; } catch (e) { return null; } };
  const warnBox = S => S && S.warn && S.warn.length ? `<div class="warn"><p class="warn-h">⚠ ${t('warnH')}</p><ul>${S.warn.slice(0, 2).map(x => `<li>${mark(x)}</li>`).join('')}</ul></div>` : '';
  function syncPdpShip() {
    const el = $('#pdpShip'); if (!el) return;
    const tot = cartTotal(), left = round2(SHIP_FREE - tot);
    el.innerHTML = `<p class="ps-h">🚚 ${t('shipHead')} <span class="tbc-s">${t('shipThr')}</span></p>` + (cart.length ? `<p class="ps-l${left <= 0 ? ' ok' : ''}">${left > 0 ? t('shipLeftPdp')(fmt(left)) : t('shipOkPdp')}</p>` : '');
  }
  function renderPdpV3(p, R, q) {
    syncPdpShip();
    $('#pdpRate').innerHTML = rateHTML(p.price, true);
    $('#pdpPay').innerHTML = payHTML();
    syncSticky();
    $('#askWa').href = wa(T[lang].wa.ask(p));
    // founder video
    if (p.video) {
      const r = REELS.find(x => x.id === p.video);
      $('#pdpFv').innerHTML = `<button class="fv-card" data-reel="${r.id}"><span class="fv-media"><img src="${r.poster}"${wh(r.poster)} alt="" loading="lazy"><span class="fv-play"><svg><use href="#i-play"/></svg></span><span class="reel-badge"><svg><use href="#i-ig"/></svg>${t('reelBadge')}</span></span><span class="fv-txt"><span class="fv-k">${t('fvK')}</span><b class="fv-h">${t('fvReal')}</b><span class="fv-p">${t('fvRealP')}</span><span class="fv-cta">${t('fvWatch')}<svg><use href="#i-arrow"/></svg></span></span></button>`;
    } else {
      $('#pdpFv').innerHTML = `<button class="fv-card is-ph" data-fvph="${p.id}"><span class="fv-media"><img src="${p.img}"${wh(p.img)} alt="" loading="lazy"><span class="fv-play"><svg><use href="#i-play"/></svg></span><span class="fv-badge">${t('fvBadge')}</span></span><span class="fv-txt"><span class="fv-k">${t('fvK')}</span><b class="fv-h">${t('fvPh')}</b><span class="fv-cta">${t('fvPhCta')}<svg><use href="#i-arrow"/></svg></span></span></button>`;
    }
    if (!R) { $('#pdpFit').innerHTML = ''; $('#pdpFaq').innerHTML = ''; }
    else {
      const S = shortOf(p.id);
      // "È adatto a me?" – compact icon bullets + "Da sapere" box (short layer)
      $('#pdpFit').innerHTML = S ? `<h3 class="fit-h">${t('fitH')}</h3><ul class="fit-icons">${S.facts.map(f => `<li><span class="fi">${f[0]}</span><span>${mark(f[1])}</span></li>`).join('')}</ul>${warnBox(S)}` : '';
      // mini FAQ – 1–2 sentence answers
      $('#pdpFaq').innerHTML = S ? `<h3 class="pfaq-h">${t('pfaqH')}</h3><div class="acc">` +
        accItem(t('pfq1'), `<p>${mark(S.when)}</p>`, 'pf1') +
        accItem(t('pfq2'), `<p><a href="#/p/${q.id}" data-product="${q.id}"><b>${esc(q.name)}</b></a>: ${mark(S.pair)}</p>`, 'pf2') +
        accItem(t('pfq3'), `<p>${mark(S.sens)}</p>`, 'pf3') +
        accItem(t('pfq4'), `<p>${t('pfqSize')(mark((S.facts.find(f => f[0] === '📦') || ['', R.size])[1]))} ${t('pfqLast')}</p>`, 'pf4') + `</div>` : '';
    }
    // routine with this product
    const ids = R3[p.id] ? safeList(R3[p.id], p.id) : null;
    if (!ids) $('#pdpR3').innerHTML = '';
    else {
      const b = bundlePrice(ids);
      const lab = id => { const x = P[id]; if (x.cats.includes('detergenti')) return t('r3Steps').c; if (x.cats.includes('occhi')) return t('r3Steps').e; if (x.cats.includes('mist') || id === 'pdrn-balm') return t('r3Steps').h; return t('r3Steps').t; };
      $('#pdpR3').innerHTML = `<div class="r3-head"><h2 class="h2">${t('r3H')}</h2><p class="sec-sub">${t('r3Note')}</p></div>
        <div class="r3-body"><ol class="r3-steps">${ids.map((id, i) => { const x = P[id]; const me = id === p.id; return `<li class="r3-step${me ? ' is-me' : ''}"><a href="#/p/${id}" data-product="${id}"><span class="r3-n">${i + 1} · ${lab(id)}</span><span class="r3-img"><img src="${x.img}"${wh(x.img)} alt="" loading="lazy">${me ? `<span class="r3-me">${t('r3This')}</span>` : ''}</span><b>${esc(x.name)}</b><span class="price">${fmt(x.price)}</span></a></li>`; }).join('')}</ol>
        <div class="r3-buy">${saveHTML(b, 'r3', 'sm')}<button class="btn btn-berry btn-lg btn-block" data-bundle="${ids.join(',')}" data-btype="r3"><svg><use href="#i-bag"/></svg>${t('r3Btn')(fmt(b.price))}</button></div></div>`;
    }
  }

  /* ================= ROUTER + VIEW TRANSITIONS ================= */
  let booted = false;
  const routeId = () => { const m = location.hash.match(/^#\/p\/([\w-]+)/); return m && P[m[1]] ? m[1] : null; };
  function showView(id) {
    document.documentElement.classList.toggle('on-pdp', !!id);
    const home = $('#home'), prod = $('#product');
    if (id) {
      if (!home.hidden) { homeScroll = window.scrollY; cameFromHome = true; }
      home.hidden = true; prod.hidden = false; renderProduct(id); lastProduct = id;
      scrollToY(0, true); window.scrollTo(0, 0);
      requestAnimationFrame(() => { const r = $('#pdpAdd').getBoundingClientRect(); $('#stickyAtc').classList.toggle('on', r.top > innerHeight || r.bottom < 0); });
    } else {
      prod.hidden = true; home.hidden = false; document.title = 'KGLOW STOREBYN · La tua skincare coreana';
      $('#stickyAtc').classList.remove('on');
      if (pendingScroll) { const el = $(pendingScroll); pendingScroll = null; const y = el ? el.getBoundingClientRect().top + window.scrollY - 70 : 0; window.scrollTo(0, y); scrollToY(y, true); }
      else { window.scrollTo(0, homeScroll); scrollToY(homeScroll, true); }
      if (lastProduct) { const im = $(`#grid .card[data-id="${lastProduct}"] .card-media img`); if (im) im.style.viewTransitionName = 'pimg'; }
      updateValue(true);
    }
    if (window.KG && window.KG.hdrSync) window.KG.hdrSync();
  }
  function route() {
    const id = routeId();
    const goingHome = !id;
    if (!booted || reduce || !document.startViewTransition) {
      showView(id); if (booted) { const v = id ? $('#product') : $('#home'); v.classList.remove('fade-in'); void v.offsetWidth; v.classList.add('fade-in'); }
      clearVT(); return;
    }
    closeAll(true);
    try {
      const vt = document.startViewTransition(() => showView(id));
      vt.ready.catch(() => { }); vt.updateCallbackDone.catch(() => { });
      vt.finished.catch(() => { }).finally(clearVT);
    } catch (e) { showView(id); clearVT(); }
    if (goingHome) { }
  }
  function clearVT() { $$('[style*="view-transition-name"]').forEach(el => { if (el.id !== 'gMainImg') el.style.viewTransitionName = ''; }); }
  function openProduct(id, srcEl) {
    if (!P[id]) return;
    if (!$('#home').hidden && srcEl) { const im = srcEl.querySelector('img') || srcEl.closest('.card')?.querySelector('.card-media img'); if (im) im.style.viewTransitionName = 'pimg'; }
    if (location.hash === '#/p/' + id) { route(); return; }
    location.hash = '#/p/' + id;
  }
  function goHome(target) {
    pendingScroll = target || null;
    if (!target) homeScroll = homeScroll || 0;
    history.pushState(null, '', location.pathname + location.search);
    route();
  }
  function goSection(sel) {
    closeAll();
    if (!$('#product').hidden) { goHome(sel); return; }
    if (sel === '#top') { scrollToY(0); return; }
    scrollToEl($(sel));
  }

  /* ================= MENUS / SEARCH ================= */
  const mega = $('#mega'), shopBtn = $('#shopBtn');
  let megaT = 0;
  function openMega() { clearTimeout(megaT); mega.classList.add('is-open'); shopBtn.setAttribute('aria-expanded', 'true'); $('#hdr').classList.remove('is-over'); }
  function closeMega() { clearTimeout(megaT); mega.classList.remove('is-open'); shopBtn.setAttribute('aria-expanded', 'false'); requestAnimationFrame(() => window.KG && window.KG.hdrSync && window.KG.hdrSync()); }
  function openMenu() { const m = $('#mmenu'); if (m.classList.contains('is-open')) return; m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); $('#burger').setAttribute('aria-expanded', 'true'); lock(true); }
  function closeMenu() { const m = $('#mmenu'); if (!m.classList.contains('is-open')) return; m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); $('#burger').setAttribute('aria-expanded', 'false'); lock(false); }
  function openSearch() { closeMega(); closeMenu(); $('#search').hidden = false; $('#hdr').classList.remove('is-over'); renderSearch(); setTimeout(() => $('#searchInput').focus(), 30); }
  function closeSearch() { $('#search').hidden = true; if (window.KG && window.KG.hdrSync) window.KG.hdrSync(); }
  function renderSearch() {
    const q = $('#searchInput').value.trim().toLowerCase();
    let list = PRODUCTS;
    if (q) list = PRODUCTS.filter(p => [p.name, p.brand, p.benefit[lang], ...p.cats.map(c => nameOf(CATS.find(x => x.id === c))), ...p.concerns.map(c => nameOf(CONCERNS.find(x => x.id === c)))].join(' ').toLowerCase().includes(q));
    $('#searchRes').innerHTML = list.length ? list.slice(0, 6).map(p => `<a class="s-item" href="#/p/${p.id}" data-product="${p.id}"><img src="${p.img}"${wh(p.img)} alt=""><span><b>${esc(p.name)}</b><small>${esc(p.brand)} · ${p.benefit[lang]}</small></span><span class="price">${fmt(p.price)}</span></a>`).join('') : `<p class="s-empty">${t('noRes')(esc(q))}</p>`;
  }
  function closeAll(keepDrawer) { closeMega(); closeMenu(); closeSearch(); if (!keepDrawer) { closeDrawer(); closeModal(); } }

  /* ================= REELS + LIGHTBOX ================= */
  function renderReels() {
    $('#reelRow').innerHTML = REELS.map((r, i) => `<button class="reel" data-reel="${r.id}" aria-label="${esc(t('reelPlay')(nameOf(r)))}" data-appear="up" data-dist="24" data-delay="${(i * 0.08).toFixed(2)}">
      <img src="${r.poster}"${wh(r.poster)} alt="" loading="lazy"><span class="reel-badge"><svg><use href="#i-ig"/></svg>${t('reelBadge')}</span>
      <span class="reel-play"><svg><use href="#i-play"/></svg></span><span class="reel-cap">${esc(nameOf(r))}</span></button>`).join('');
  }
  const lb = $('#lb'), lbV = $('#lbVideo');
  let curReel = null;
  /* the lightbox never leaves the site: no Instagram links, no window.open; end card keeps the visitor in the funnel */
  function lbShow() { if (!lb.classList.contains('on')) { lb.classList.add('on'); lb.setAttribute('aria-hidden', 'false'); lock(true); } setTimeout(() => $('#lbClose').focus({ preventScroll: true }), 60); }
  function lbReset() { $('#lbFail').hidden = true; $('#lbEnd').hidden = true; $('#lbPh').hidden = true; lbV.hidden = false; }
  function openReel(id) {
    const r = REELS.find(x => x.id === id); if (!r) return;
    curReel = r; closeAll(); lbReset();
    lbV.poster = r.poster; lbV.src = r.src; lbV.muted = false;
    $('#lbCap').textContent = nameOf(r);
    lbShow();
    const pr = lbV.play(); if (pr && pr.catch) pr.catch(() => { });
  }
  function openFvPlaceholder(pid) {
    const p = P[pid]; if (!p) return;
    curReel = null; closeAll(); lbReset();
    lbV.pause(); lbV.removeAttribute('src'); lbV.load(); lbV.hidden = true;
    $('#lbPh').innerHTML = `<img src="${p.img}"${wh(p.img)} alt=""><div class="lb-ph-in"><span class="fv-badge">${t('fvBadge')}</span><p class="lb-ph-h">${t('phMsg')}</p><p class="lb-ph-p">${t('phSub')}</p><b class="lb-ph-n">${esc(p.name)}</b>
      <a class="btn btn-teal lb-ph-ask" href="${wa(T[lang].wa.fv(p))}" target="_blank" rel="noopener"><svg><use href="#i-wa"/></svg>${t('phAsk')}</a></div>`;
    $('#lbPh').hidden = false; $('#lbCap').textContent = p.name;
    lbShow();
  }
  function lbEndCard() {
    if (!curReel) return;
    const p = curReel.product && P[curReel.product];
    $('#lbEnd').innerHTML = `<div class="lb-end-in">${p ? `<span class="lb-end-k">${t('lbEndK')}</span><img src="${p.img}"${wh(p.img)} alt=""><b>${esc(p.name)}</b><span class="price">${fmt(p.price)}</span>
      <button class="btn btn-berry btn-block" data-lbadd="${p.id}"><svg><use href="#i-bag"/></svg>${t('lbAdd')}</button>` :
      `<a class="btn btn-berry btn-block" href="#shop" data-scroll data-lbclose>${t('lbShop')}</a>`}
      <button class="btn lb-replay btn-block" data-replay><svg><use href="#i-play"/></svg>${t('lbReplay')}</button></div>`;
    $('#lbEnd').hidden = false;
  }
  function closeReel() {
    if (!lb.classList.contains('on')) return;
    lbV.pause(); lb.classList.remove('on'); lb.setAttribute('aria-hidden', 'true'); lock(false);
  }
  lbV.addEventListener('ended', lbEndCard);
  lbV.addEventListener('play', () => { $('#lbEnd').hidden = true; });
  lbV.addEventListener('error', () => {
    if (!curReel || !lb.classList.contains('on') || !lbV.getAttribute('src')) return;
    lbV.hidden = true; $('#lbEnd').hidden = true; $('#lbFail').hidden = false;
  });
  $('#lbClose').addEventListener('click', closeReel);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-in')) closeReel(); });


  /* ================= HERO SLIDER (shop the look) ================= */
  const HERO = [{ p: 'pdrn-balm' }, { p: 'althea-mist' }, { p: 'boj-eye-serum' }, { p: 'mud-mask' }];
  const HERO_MS = 6000;
  let heroI = 0, heroT = 0, heroHold = false;
  const heroSlides = () => $$('#heroMedia .hero-slide');
  function heroLoad(i, cb) {
    const pic = heroSlides()[i]; if (!pic || pic.dataset.missing) { cb(false); return; }
    const img = pic.querySelector('img');
    const done = ok => { if (!ok) { pic.dataset.missing = '1'; heroDots(); } cb(ok); };
    if (img.getAttribute('src')) { if (img.complete) done(img.naturalWidth > 0 || i === 0); else { img.addEventListener('load', () => done(true), { once: true }); img.addEventListener('error', () => done(i === 0), { once: true }); } return; }
    const src = pic.querySelector('source'); if (src && src.dataset.srcset) src.srcset = src.dataset.srcset;
    img.addEventListener('load', () => done(true), { once: true }); img.addEventListener('error', () => done(false), { once: true });
    img.src = img.dataset.src;
  }
  function heroChip(i) {
    const p = P[HERO[i].p]; const tag = $('#heroTag');
    tag.href = '#/p/' + p.id; tag.dataset.product = p.id;
    $('#heroTagImg').src = p.img; $('#heroTagB').textContent = `${t('heroIn')} · ${p.brand}`; $('#heroTagN').textContent = p.name; $('#heroTagP').textContent = fmt(p.price);
    tag.setAttribute('aria-label', `${t('heroIn')}: ${p.name}, ${fmt(p.price)}`);
    tag.classList.remove('swap'); void tag.offsetWidth; tag.classList.add('swap');
    const im = heroSlides()[i].querySelector('img'); if (im && i > 0) im.alt = `${t('heroIn')}: ${p.brand} ${p.name}`;
  }
  function heroDots() {
    $('#heroDots').innerHTML = HERO.map((h, i) => heroSlides()[i] && heroSlides()[i].dataset.missing ? '' : `<button role="tab" data-hero="${i}" aria-label="${t('heroIn')}: ${esc(P[h.p].name)}" aria-selected="${i === heroI}"></button>`).join('');
    $('#heroCtrl').hidden = $$('#heroDots button').length < 2;
  }
  function heroGo(i, tries = 0) {
    const n = HERO.length; i = (i + n) % n; if (tries >= n) return;
    heroLoad(i, ok => {
      if (!ok) { heroGo(i + 1, tries + 1); return; }
      heroSlides().forEach((s, k) => s.classList.toggle('is-on', k === i));
      heroI = i; heroChip(i); heroDots(); heroTimer();
      heroLoad((i + 1) % n, () => { });        // preload only the next slide
    });
  }
  function heroTimer() {
    clearTimeout(heroT); const prog = $('#heroProg');
    prog.classList.remove('run'); void prog.offsetWidth;
    if (reduce || heroHold) return;
    prog.classList.add('run'); heroT = setTimeout(() => { if (!$('#home').hidden && !document.hidden) heroGo(heroI + 1); else heroTimer(); }, HERO_MS);
  }
  (() => {
    const hero = $('#top'); if (!hero) return;
    const hold = on => { heroHold = on; $('#heroCtrl').classList.toggle('paused', on); heroTimer(); };
    hero.addEventListener('mouseenter', () => hold(true)); hero.addEventListener('mouseleave', () => hold(false));
    hero.addEventListener('focusin', () => hold(true)); hero.addEventListener('focusout', () => hold(false));
    let x0 = null;
    $('#heroMedia').addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    $('#heroMedia').addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) heroGo(heroI + (dx < 0 ? 1 : -1)); }, { passive: true });
    heroDots(); heroChip(0); heroTimer(); setTimeout(() => heroLoad(1, () => { }), 2500);
  })();

  /* ================= EVENTS ================= */
  document.addEventListener('click', e => {
    if (!e.target.closest('.rate')) $$('.rate-pop').forEach(x => { x.hidden = true; });
    if (e.target.id === 'infoModal') { $('#infoModal').classList.remove('on'); $('#infoModal').setAttribute('aria-hidden', 'true'); }
    const el = e.target.closest('a,button'); if (!el) {
      if (!e.target.closest('#search') && !$('#search').hidden) closeSearch();
      return;
    }
    const d = el.dataset;
    if (d.lang) { setLang(d.lang); return; }
    if (d.reel) { e.preventDefault(); openReel(d.reel); return; }
    if (d.hero !== undefined) { heroGo(+d.hero); return; }
    if (d.fvph) { e.preventDefault(); openFvPlaceholder(d.fvph); return; }
    if (d.replay !== undefined) { $('#lbEnd').hidden = true; lbV.currentTime = 0; const pr = lbV.play(); if (pr && pr.catch) pr.catch(() => { }); return; }
    if (d.lbadd) { closeReel(); addToCart(d.lbadd, 1, null, { open: true }); return; }
    if (d.lbclose !== undefined) closeReel();
    if (d.add) { e.preventDefault(); const card = el.closest('.card'); addToCart(d.add, 1, card && card.querySelector('.card-media img')); flashAdded(el); return; }
    if (d.wish) { const i = wish.indexOf(d.wish); if (i > -1) wish.splice(i, 1); else { wish.push(d.wish); toast(t('toastWish')); } store.set('kg_wish', wish); el.setAttribute('aria-pressed', String(i === -1)); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); return; }
    if (d.f) { setFilter(d.f, d.v || null, false); return; }
    if (d.concern !== undefined && el.classList.contains('conc')) { setFilter('concern', d.concern, true); return; }
    if (d.fcat) { e.preventDefault(); filter.concern = null; filter.cat = d.fcat; renderFilters(); renderGrid(true); goSection('#shop'); return; }
    if (d.fconcern) { e.preventDefault(); filter.cat = null; filter.concern = d.fconcern; renderFilters(); renderGrid(true); goSection('#shop'); return; }
    if (d.closeDrawer !== undefined) closeDrawer();
    if (d.product) { e.preventDefault(); closeAll(); openProduct(d.product, el); return; }
    if (d.backhome !== undefined) { e.preventDefault(); goHome(cameFromHome ? null : '#shop'); return; }
    if (d.home !== undefined) { e.preventDefault(); if (!$('#product').hidden) { homeScroll = 0; goHome(null); } else { closeAll(); scrollToY(0); } return; }
    if (d.scroll !== undefined) { e.preventDefault(); goSection(el.getAttribute('href')); return; }
    if (d.opencart !== undefined) { $('#toast').classList.remove('on'); openDrawer(); return; }
    if (d.lq) { setQty(d.lq, cart.find(x => x.id === d.lq).qty + (+d.d)); return; }
    if (d.rm) { setQty(d.rm, 0); return; }
    if (d.upadd) { addToCart(d.upadd, 1, null, { silent: true }); if (d.upb) { const [ty, idl] = d.upb.split('|'); bundles.push({ type: ty, ids: idl.split(',') }); saveCart(); } renderCart(); bump(); return; }
    if (d.checkout !== undefined) { openModal(); return; }
    if (d.qk) { quiz.a[d.qk] = d.qv; $$('.q-opt', el.parentNode).forEach(b => b.setAttribute('aria-pressed', String(b === el))); setTimeout(() => { quiz.step = Math.min(3, quiz.step + 1); renderQuiz(1); }, 220); return; }
    if (d.qback !== undefined) { quiz.step = Math.max(0, quiz.step - 1); renderQuiz(-1); return; }
    if (d.qredo !== undefined) { quiz.step = 0; quiz.a = {}; renderQuiz(1); return; }
    if (d.qadd !== undefined) { const r = routineFor(quiz.a); addBundle('quiz', r.map(x => x[1]), $('#quizCard .q-item img')); return; }
    if (d.bundle) { const ids = d.bundle.split(','); const sec = el.closest('section'); addBundle(d.btype || 'pair', ids, sec && sec.querySelector('img')); return; }
    if (d.review !== undefined) { $('#infoModal').classList.add('on'); $('#infoModal').setAttribute('aria-hidden', 'false'); return; }
    if (d.closeinfo !== undefined) { $('#infoModal').classList.remove('on'); $('#infoModal').setAttribute('aria-hidden', 'true'); return; }
    if (d.ratei !== undefined) { const pop = el.nextElementSibling; const o = pop.hidden; pop.hidden = !o; el.setAttribute('aria-expanded', String(o)); return; }
    if (d.q) { updatePdpQty(+d.q); return; }
    if (d.g !== undefined) {
      $$('.g-thumb').forEach(b => b.setAttribute('aria-pressed', String(b === el)));
      const im = $('#gMainImg'); $('#gMain').classList.remove('zoom');
      im.animate([{ opacity: .3 }, { opacity: 1 }], { duration: 400, easing: EASE });
      im.src = d.src; im.style.transformOrigin = d.pos; im.style.transform = `scale(${d.z})`; $('#gMain').dataset.z = d.z; return;
    }
    if (el.classList.contains('acc-btn')) { const it = el.parentNode; const o = !it.classList.contains('open'); it.classList.toggle('open', o); el.setAttribute('aria-expanded', String(o)); return; }
  });
  function flashAdded(btn) {
    const s = btn.querySelector('span'); btn.classList.add('done'); s.textContent = t('added');
    setTimeout(() => { btn.classList.remove('done'); s.textContent = t('add'); }, 1600);
  }
  $('#pdpAdd').addEventListener('click', () => addToCart(curProduct.id, pdpQty, $('#gMainImg'), { open: true }));
  $('#stickyAdd').addEventListener('click', () => addToCart(curProduct.id, pdpQty, $('#stickyImg'), { open: true }));
  $('#cartBtn').addEventListener('click', () => { closeMega(); closeSearch(); closeMenu(); openDrawer(); });
  $('#drawerClose').addEventListener('click', closeDrawer);
  $('#scrim').addEventListener('click', closeDrawer);
  $('#modalClose').addEventListener('click', closeModal);
  $('#modalBack').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  $('#burger').addEventListener('click', () => $('#mmenu').classList.contains('is-open') ? closeMenu() : (closeSearch(), openMenu()));
  $('#searchBtn').addEventListener('click', () => $('#search').hidden ? openSearch() : closeSearch());
  $('#searchClose').addEventListener('click', closeSearch);
  $('#searchInput').addEventListener('input', renderSearch);
  $('#sortSel').addEventListener('change', e => { sort = e.target.value; renderGrid(true); });
  $('#resetFilters').addEventListener('click', () => setFilter('all'));
  shopBtn.addEventListener('click', () => mega.classList.contains('is-open') ? closeMega() : openMega());
  const megaWrap = $('.has-mega');
  megaWrap.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) { clearTimeout(megaT); megaT = setTimeout(openMega, 90); } });
  megaWrap.addEventListener('mouseleave', () => { if (matchMedia('(hover: hover)').matches) { clearTimeout(megaT); megaT = setTimeout(closeMega, 180); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#infoModal').classList.contains('on')) { $('#infoModal').classList.remove('on'); $('#infoModal').setAttribute('aria-hidden', 'true'); } else if (lb.classList.contains('on')) closeReel(); else if ($('#modal').classList.contains('on')) closeModal(); else closeAll(); } });
  // zoom
  const gMain = $('#gMain');
  gMain.addEventListener('mousemove', e => { if (!gMain.classList.contains('zoom')) return; const r = gMain.getBoundingClientRect(); $('#gMainImg').style.transformOrigin = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}% ${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`; });
  gMain.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) { gMain.classList.add('zoom'); $('#gMainImg').style.transform = ''; } });
  gMain.addEventListener('mouseleave', () => { if (matchMedia('(hover: hover)').matches) { gMain.classList.remove('zoom'); $('#gMainImg').style.transform = `scale(${gMain.dataset.z || 1})`; } });
  gMain.addEventListener('click', e => {
    if (matchMedia('(hover: hover)').matches) return;
    const r = gMain.getBoundingClientRect(); const im = $('#gMainImg');
    const z = !gMain.classList.contains('zoom'); gMain.classList.toggle('zoom', z);
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}% ${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`;
    im.style.transform = z ? '' : `scale(${gMain.dataset.z || 1})`;
  });

  // header shrink + value scrub + sticky ATC
  const hdr = $('#hdr');
  const heroStacked = matchMedia('(max-width: 900px), (max-aspect-ratio: 6/5)');
  const onScroll = () => {
    hdr.classList.toggle('is-scrolled', window.scrollY > 24);
    hdr.classList.toggle('is-over', !$('#home').hidden && window.scrollY <= 24 && !heroStacked.matches && !mega.classList.contains('is-open') && $('#search').hidden);
    updateValue();
  };
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  addEventListener('resize', () => { updateValue(true); onScroll(); });
  const atcIO = new IntersectionObserver(es => es.forEach(en => { $('#stickyAtc').classList.toggle('on', !en.isIntersecting && !$('#product').hidden); }), { threshold: 0 });
  atcIO.observe($('#pdpAdd'));
  const gridIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('seen'); gridIO.unobserve(en.target); } }), { threshold: 0.08 });
  if (reduce) $('#grid').classList.add('seen'); else gridIO.observe($('#grid'));

  // announcement rotation
  const msgs = $$('.announce-msg'); let ai = 0;
  if (!reduce) setInterval(() => {
    const cur = msgs[ai]; ai = (ai + 1) % msgs.length; const nx = msgs[ai];
    cur.classList.remove('is-on'); cur.classList.add('is-out'); nx.classList.remove('is-out'); nx.classList.add('is-on');
    setTimeout(() => cur.classList.remove('is-out'), 750);
  }, 4200);

  addEventListener('hashchange', route);
  try { history.scrollRestoration = 'manual'; } catch (e) { }

  function renderAll() {
    applyStatic(); renderMenus(); renderConcerns(); renderFilters(); renderGrid(false); renderValue(); renderQuiz(0); renderFaq(); renderCart(); renderReels(); renderWhyk(); if ($('#heroTag')) { heroChip(heroI); heroDots(); }
    $$('#sortSel option').forEach(o => o.textContent = t(o.dataset.i18n));
    if (!$('#product').hidden && curProduct) { const q = pdpQty; renderProduct(curProduct.id); pdpQty = q; updatePdpQty(0); }
    if (!$('#search').hidden) renderSearch();
  }
  renderAll();
  route();
  booted = true;
  onScroll();
  window.KG_SAFE = { routineFor: a => routineFor(a).map(x => x[1]), routineSafe, safeList, R3: () => Object.fromEntries(Object.keys(R3).map(k => [k, safeList(R3[k], k)])), bundleDefs: () => bundleDefs() };
  window.KG_REC = (ids, opts) => recommendForCart(ids, opts).map(r => ({ id: r.id, score: r.score, reason: recReason(r, (opts && opts.ctx) || 'cart'), bundle: r.bundle }));
  window.KG = { hdrSync: () => onScroll(), openReel, closeReel, addToCart, P, setLang, get cart() { return cart; }, get lenis() { return lenis; } };
})();
