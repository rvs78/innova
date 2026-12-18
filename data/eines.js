// 64 eines de la Guia de l'alumne (secció 13), revisades el desembre de 2026.
// edat: 0 = sense compte; 13/18 = edat mínima publicada; null = consulta les condicions.
// adapt: forma del prompt (md · xml · gemini · cerca · notebook)
export const CATEGORIES = [
 {
  "cat": "A. Assistents de xat (models de llenguatge)",
  "id": "A",
  "items": [
   {
    "id": "chatgpt",
    "n": "ChatGPT (OpenAI)",
    "curt": "ChatGPT",
    "u": "https://chatgpt.com",
    "what": "Assistent conversacional generalista: respon preguntes, redacta, resumeix, crea imatges i analitza fitxers.",
    "free": "Des d'agost de 2026 el pla gratuït permet missatges de text il·limitats amb el model GPT-5.6 Luna. La creació d'imatges, la pujada de fitxers i l'anàlisi de dades tenen límits.",
    "warn": "Edat mínima: 13 anys. Entre 13 i 17 anys el compte passa automàticament a «ChatGPT for Teens», amb proteccions reforçades i mode estudi.",
    "edat": 13,
    "adapt": "md"
   },
   {
    "id": "gemini",
    "n": "Gemini (Google)",
    "curt": "Gemini",
    "u": "https://gemini.google.com",
    "what": "Assistent de Google integrat amb Gmail, Drive i Documents. Genera imatges amb els models Nano Banana i permet crear «Skills» (abans Gems), assistents personalitzats amb instruccions pròpies.",
    "free": "Pla gratuït amb límits diaris que canvien segons la demanda (imatges, investigació profunda i model avançat). Les Skills són gratuïtes i, des d'octubre de 2026, es criden escrivint @ al xat. La generació de vídeo a l'app de Gemini requereix un pla de pagament.",
    "warn": "A l'Espai Econòmic Europeu, la versió web amb compte personal exigeix 18 anys. Si el centre l'ha activat, feu servir el compte de l'institut.",
    "edat": 18,
    "adapt": "gemini"
   },
   {
    "id": "copilot",
    "n": "Microsoft Copilot",
    "curt": "Copilot",
    "u": "https://copilot.microsoft.com",
    "what": "Assistent de Microsoft amb cerca web, creació d'imatges i integració amb Word, PowerPoint i Clipchamp.",
    "free": "Gratuït amb compte Microsoft. La generació d'imatges té un nombre limitat d'usos.",
    "warn": "Cal iniciar sessió. En hores punta, els comptes gratuïts poden passar a un model més lleuger.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "mistral",
    "n": "Mistral Vibe (abans Le Chat)",
    "curt": "Mistral Vibe",
    "u": "https://chat.mistral.ai",
    "what": "Assistent de l'empresa francesa Mistral AI: xat, cerca, creació d'imatges i anàlisi de documents. És l'opció europea de referència.",
    "free": "Pla gratuït amb límits diaris de missatges, cerques i imatges.",
    "warn": "Empresa europea, subjecta al Reglament general de protecció de dades (RGPD).",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "deepseek",
    "n": "DeepSeek",
    "curt": "DeepSeek",
    "u": "https://chat.deepseek.com",
    "what": "Model xinès molt potent en raonament, matemàtiques i lectura de fitxers llargs.",
    "free": "Ús gratuït al web i a l'app.",
    "warn": "Les dades es processen fora de la UE. No hi escriviu mai dades personals ni de salut.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "qwen",
    "n": "Qwen Chat (Alibaba)",
    "curt": "Qwen Chat",
    "u": "https://chat.qwen.ai",
    "what": "Família de models xinesos amb xat, generació d'imatges i vídeo, cerca web i lectura de documents.",
    "free": "Ús gratuït amb compte.",
    "warn": "Mateixa precaució de privacitat que DeepSeek.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "kimi",
    "n": "Kimi (Moonshot AI)",
    "curt": "Kimi",
    "u": "https://www.kimi.com",
    "what": "Assistent xinès amb investigació profunda i generació directa de diapositives, documents, fulls de càlcul i webs.",
    "free": "Ús gratuït amb límits.",
    "warn": "Útil per fer un primer esborrany de presentació, que després cal revisar a mà.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "zai",
    "n": "Z.ai (models GLM)",
    "curt": "Z.ai",
    "u": "https://chat.z.ai",
    "what": "Assistent amb modes de diapositives, escriptura, anàlisi de dades i creació de webs completes.",
    "free": "Ús gratuït.",
    "warn": "Model xinès: no hi pugeu dades personals.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "poe",
    "n": "Poe (Quora)",
    "curt": "Poe",
    "u": "https://poe.com",
    "what": "Una sola aplicació per xatejar amb molts models de diferents empreses (OpenAI, Anthropic, Google, xAI, models oberts) i també amb models d'imatge i vídeo.",
    "free": "Pla gratuït amb punts diaris que no s'acumulen. Segons diverses fonts, des del març de 2026 són uns 300 punts al dia: els models més potents els gasten en pocs missatges.",
    "warn": "Ideal per comparar com respon cada model al mateix prompt. Feu servir els models lleugers per a les proves i guardeu els punts per a la versió final.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "duckai",
    "n": "Duck.ai (DuckDuckGo)",
    "curt": "Duck.ai",
    "u": "https://duck.ai",
    "what": "Permet xatejar amb diversos models (OpenAI, Anthropic, Mistral, models oberts) de manera anònima.",
    "free": "Gratuït i sense compte, amb un límit d'ús diari.",
    "warn": "És la millor porta d'entrada si no vols registrar-te enlloc.",
    "edat": 0,
    "adapt": "md"
   },
   {
    "id": "arena",
    "n": "Arena (abans LMArena)",
    "curt": "Arena",
    "u": "https://arena.ai",
    "what": "Plataforma per comparar models: escrius una pregunta i dos models anònims responen; també pots xatejar directament amb un model concret.",
    "free": "Gratuït; l'ús bàsic no demana compte.",
    "warn": "Ideal per a l'activitat «quin model respon millor?». No hi escriviu dades personals: les converses poden ser públiques.",
    "edat": 0,
    "adapt": "md"
   },
   {
    "id": "claude",
    "n": "Claude (Anthropic)",
    "curt": "Claude",
    "u": "https://claude.ai",
    "what": "Assistent fort en redacció, anàlisi de documents i programació.",
    "free": "Pla gratuït amb límits d'ús.",
    "warn": "Només per a majors de 18 anys. Si ets menor d'edat, no l'utilitzis.",
    "edat": 18,
    "adapt": "xml"
   }
  ]
 },
 {
  "cat": "B. Cerca d'informació i fonts científiques",
  "id": "B",
  "items": [
   {
    "id": "perplexity",
    "n": "Perplexity",
    "curt": "Perplexity",
    "u": "https://www.perplexity.ai",
    "what": "Cercador amb IA que respon amb les fonts citades i enllaçades.",
    "free": "Cerques bàsiques pràcticament il·limitades i unes 3 cerques «Pro» al dia.",
    "warn": "Obre sempre les fonts citades: de vegades la resposta no diu el mateix que l'article.",
    "edat": null,
    "adapt": "cerca"
   },
   {
    "id": "notebook",
    "n": "Gemini Notebook (abans NotebookLM)",
    "curt": "Gemini Notebook",
    "u": "https://notebook.google",
    "what": "Treballa només amb les fonts que tu hi puges (PDF, webs, vídeos). Genera resums, mapes mentals, qüestionaris, fitxes, infografies i pòdcasts d'àudio.",
    "free": "100 quaderns i 50 fonts per quadern. Des del setembre de 2026, les preguntes i els materials de l'Estudi (àudio, vídeo, fitxes, qüestionaris…) gasten un pressupost de càlcul flexible que es recarrega al cap d'unes hores.",
    "warn": "És l'eina més segura per estudiar, perquè respon citant les vostres fonts. A l'apartat 22.5 en teniu un tutorial pas a pas.",
    "edat": 18,
    "adapt": "notebook"
   },
   {
    "id": "consensus",
    "n": "Consensus",
    "curt": "Consensus",
    "u": "https://consensus.app",
    "what": "Cercador d'articles científics revisats per experts que resumeix què diu l'evidència (el «Consensus Meter»).",
    "free": "Cerques bàsiques gratuïtes i un nombre petit de funcions avançades al mes.",
    "warn": "La majoria d'articles són en anglès: demaneu a la IA que us els expliqui, però citeu l'article original.",
    "edat": null,
    "adapt": "cerca"
   },
   {
    "id": "elicit",
    "n": "Elicit",
    "curt": "Elicit",
    "u": "https://elicit.com",
    "what": "Assistent de recerca que busca, filtra i extreu dades d'articles científics.",
    "free": "Pla Basic gratuït amb ús limitat.",
    "warn": "Pensat per a nivell universitari: útil per a un o dos articles clau.",
    "edat": null,
    "adapt": "cerca"
   },
   {
    "id": "scispace",
    "n": "SciSpace",
    "curt": "SciSpace",
    "u": "https://scispace.com",
    "what": "Plataforma per buscar articles i fer-ne preguntes («xatejar amb el PDF»).",
    "free": "Pla gratuït amb límits.",
    "warn": "Comproveu que l'article existeix a PubMed o a Google Acadèmic.",
    "edat": null,
    "adapt": "cerca"
   },
   {
    "id": "semanticscholar",
    "n": "Semantic Scholar",
    "curt": "Semantic Scholar",
    "u": "https://www.semanticscholar.org",
    "what": "Cercador acadèmic gratuït amb resums automàtics d'una línia (TLDR).",
    "free": "Totalment gratuït.",
    "warn": "Bona eina per comprovar si una referència que dona la IA és real.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "pubmed",
    "n": "PubMed",
    "curt": "PubMed",
    "u": "https://pubmed.ncbi.nlm.nih.gov",
    "what": "Base de dades de referència en ciències de la salut, amb més de 40 milions de citacions.",
    "free": "Gratuït.",
    "warn": "No és IA: és la font que serveix per verificar les respostes de la IA.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "scholar",
    "n": "Google Acadèmic",
    "curt": "Google Acadèmic",
    "u": "https://scholar.google.com",
    "what": "Cercador d'articles, tesis i llibres. Té un botó «Citar» que dona la referència en APA.",
    "free": "Gratuït.",
    "warn": "Reviseu sempre la cita APA que genera: de vegades falta informació.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "cima",
    "n": "CIMA (AEMPS)",
    "curt": "CIMA",
    "u": "https://cima.aemps.es",
    "what": "Centre d'informació de medicaments de l'Agència Espanyola de Medicaments: fitxa tècnica, prospecte, problemes de subministrament.",
    "free": "Gratuït i oficial.",
    "warn": "Font obligatòria si la vostra proposta inclou medicaments.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "canalsalut",
    "n": "Canal Salut (Generalitat)",
    "curt": "Canal Salut",
    "u": "https://canalsalut.gencat.cat",
    "what": "Informació de salut avalada pel Departament de Salut, en català.",
    "free": "Gratuït i oficial.",
    "warn": "Molt útil per a la part de prevenció i educació sanitària.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "medlineplus",
    "n": "MedlinePlus en espanyol",
    "curt": "MedlinePlus en espanyol",
    "u": "https://medlineplus.gov/spanish/",
    "what": "Enciclopèdia mèdica de la Biblioteca Nacional de Medicina dels EUA, en llenguatge senzill.",
    "free": "Gratuït.",
    "warn": "Ideal per entendre una malaltia abans de llegir articles.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "oms",
    "n": "Organització Mundial de la Salut",
    "curt": "Organització Mundial de la Salut",
    "u": "https://www.who.int/es",
    "what": "Fitxes descriptives, informes mundials i dades epidemiològiques.",
    "free": "Gratuït.",
    "warn": "Font fiable per a les xifres de població afectada.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "C. Cites APA i verificació",
  "id": "C",
  "items": [
   {
    "id": "zbib",
    "n": "ZoteroBib",
    "curt": "ZoteroBib",
    "u": "https://zbib.org",
    "what": "Generador de bibliografia: enganxes un enllaç, un DOI o un títol i et fa la referència en APA 7.",
    "free": "Gratuït, sense anuncis i sense compte.",
    "warn": "La més recomanable per començar.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "scribbr",
    "n": "Generador APA de Scribbr",
    "curt": "Generador APA de Scribbr",
    "u": "https://www.scribbr.es/citar/generador/apa/",
    "what": "Generador de cites APA en castellà, amb guies i exemples.",
    "free": "Gratuït.",
    "warn": "Teniu en compte que algunes funcions de revisió són de pagament.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "gptzero",
    "n": "GPTZero",
    "curt": "GPTZero",
    "u": "https://gptzero.me",
    "what": "Detector que estima si un text pot haver estat escrit amb IA.",
    "free": "10.000 paraules al mes.",
    "warn": "Cap detector és fiable al 100 %: pot marcar com a IA un text humà. Feu-lo servir per revisar el vostre estil, no com a prova.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "synthid",
    "n": "SynthID Detector (Google)",
    "curt": "SynthID Detector",
    "u": "https://synthid.com",
    "what": "Comprova si una imatge, un vídeo o un àudio porta la marca d'aigua invisible SynthID (Google, OpenAI, NVIDIA i altres socis).",
    "free": "Gratuït i obert al públic des d'octubre de 2026 (interfície en anglès).",
    "warn": "Si no detecta marca, no vol dir que el contingut sigui humà: només busca aquest tipus de marca.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "D. Imatges i disseny gràfic",
  "id": "D",
  "items": [
   {
    "id": "raphael",
    "n": "Raphael AI",
    "curt": "Raphael",
    "u": "https://raphael.app",
    "what": "Generador d'imatges que tria automàticament el model (famílies Seedream, Nano Banana o GPT Image, entre d'altres) i inclou editor, ampliació i eliminació de fons.",
    "free": "Mode bàsic gratuït sense límit de generacions i sense registre (amb cua d'espera). Els models més nous i el mode ràpid gasten crèdits diaris.",
    "warn": "Empresa poc coneguda: no hi pugeu fotos de persones. Té una eina per treure marques d'aigua: no la feu servir, perquè amagar l'origen d'una imatge és contrari a les normes del treball.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "grok",
    "n": "Grok Imagine (xAI)",
    "curt": "Grok Imagine",
    "u": "https://grok.com/imagine",
    "what": "Generador d'imatges i vídeo de Grok, amb mode agent per anar iterant.",
    "free": "El pla gratuït inclou un nombre limitat d'imatges, amb marca d'aigua que no es pot treure. El vídeo és només per a plans de pagament.",
    "warn": "El 2026 va ser molt polèmic per la creació d'imatges falses de persones reals. No el recomanem per a menors d'edat i mai per fer imatges de persones reals.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "muse",
    "n": "Meta AI i Muse (Meta)",
    "curt": "Muse (Meta)",
    "u": "https://muse.ai",
    "what": "Meta té dos models molt ben valorats: Muse Image (imatge) i Muse Video (vídeo). A Espanya ha arribat Muse, el seu agent personal.",
    "free": "Muse és gratuït per a l'ús quotidià, amb plans de pagament per a més ús.",
    "warn": "Només per a majors de 18 anys. Meta no ha confirmat que la generació d'imatges i vídeo amb Muse Image i Muse Video estigui disponible a Espanya: comproveu-ho dins l'app abans de comptar-hi.",
    "edat": 18,
    "adapt": "md"
   },
   {
    "id": "leonardo",
    "n": "Leonardo.Ai",
    "curt": "Leonardo",
    "u": "https://leonardo.ai",
    "what": "Generador d'imatges i vídeo amb molts models i estils.",
    "free": "150 tokens gratuïts cada dia, que no s'acumulen.",
    "warn": "En el pla gratuït les imatges són públiques.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "firefly",
    "n": "Adobe Firefly",
    "curt": "Firefly",
    "u": "https://firefly.adobe.com",
    "what": "Generació i edició d'imatges, vídeo i àudio amb models d'Adobe i d'altres empreses.",
    "free": "Un nombre limitat de generacions gratuïtes al dia.",
    "warn": "Necessita compte Adobe.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "designer",
    "n": "Microsoft Designer",
    "curt": "Designer",
    "u": "https://designer.microsoft.com",
    "what": "Crea imatges, cartells i publicacions a partir d'una descripció.",
    "free": "Crèdits gratuïts limitats amb compte Microsoft.",
    "warn": "Va bé per a cartells de campanya de prevenció.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "canva",
    "n": "Canva",
    "curt": "Canva",
    "u": "https://www.canva.com/es_es/",
    "what": "Disseny de presentacions, infografies, cartells i vídeos, amb eines d'IA integrades.",
    "free": "Pla gratuït amb un nombre limitat d'usos d'IA al mes.",
    "warn": "Si el professor us convida a la classe de Canva Educació, tindreu més funcions.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "E. Infografies, esquemes i presentacions",
  "id": "E",
  "items": [
   {
    "id": "napkin",
    "n": "Napkin AI",
    "curt": "Napkin",
    "u": "https://www.napkin.ai",
    "what": "Converteix un text en diagrames, esquemes, mapes mentals i infografies editables.",
    "free": "500 crèdits a la setmana; exporta en PNG i PDF.",
    "warn": "Les exportacions gratuïtes porten una marca d'aigua petita.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "gamma",
    "n": "Gamma",
    "curt": "Gamma",
    "u": "https://gamma.app",
    "what": "Crea presentacions, documents i webs a partir d'un tema o d'un esquema.",
    "free": "400 crèdits en registrar-se (no es renoven) i fins a 10 diapositives per petició. Exporta a PowerPoint, PDF i Google Slides.",
    "warn": "Gasteu els crèdits amb cap: primer feu l'esquema, després genereu.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "genially",
    "n": "Genially",
    "curt": "Genially",
    "u": "https://genially.com/es/",
    "what": "Presentacions, infografies i jocs interactius, amb IA integrada.",
    "free": "Pla gratuït.",
    "warn": "Empresa espanyola; molt usada a l'àmbit educatiu.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "F. Vídeo",
  "id": "F",
  "items": [
   {
    "id": "clipchamp",
    "n": "Clipchamp (Microsoft)",
    "curt": "Clipchamp",
    "u": "https://clipchamp.com/es/",
    "what": "Editor de vídeo al navegador amb subtítols automàtics i veu en off generada per IA.",
    "free": "Gratuït; els subtítols automàtics no tenen cost i es poden descarregar en format SRT.",
    "warn": "L'opció més senzilla per als portàtils de l'aula.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "capcut",
    "n": "CapCut",
    "curt": "CapCut",
    "u": "https://www.capcut.com",
    "what": "Editor de vídeo amb plantilles, subtítols automàtics i generació d'imatges i vídeo.",
    "free": "Pla gratuït amb crèdits en registrar-se.",
    "warn": "És de ByteDance (TikTok): llegiu la política de privacitat i no hi pugeu vídeos amb persones identificables.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "flow",
    "n": "Google Flow",
    "curt": "Google Flow",
    "u": "https://labs.google/flow",
    "what": "Estudi creatiu de Google per fer vídeos i imatges: text a vídeo, imatge a vídeo, edició de vídeo, personatges i guió gràfic (Storyboard), amb un agent que ajuda a planificar.",
    "free": "50 crèdits al dia amb compte de Google. Inclou els models de vídeo Gemini Omni 1.2 Flash (clips de fins a 10 s) i Veo 3.1 Lite, i els d'imatge Nano Banana 3, Pro i 2.1. Un clip de Veo 3.1 Lite costa uns 10 crèdits.",
    "warn": "Només per a majors de 18 anys. És l'opció gratuïta amb els models de vídeo més ben valorats del moment.",
    "edat": 18,
    "adapt": "md"
   },
   {
    "id": "dreamina",
    "n": "Dreamina (CapCut)",
    "curt": "Dreamina",
    "u": "https://dreamina.capcut.com/es-es/",
    "what": "Plataforma de ByteDance per crear vídeos i imatges amb els models Seedance (vídeo) i Seedream (imatge).",
    "free": "Crèdits gratuïts diaris; la quantitat no es publica i pot variar.",
    "warn": "Empresa xinesa (ByteDance): no hi pugeu fotos ni vídeos de persones reals.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "pixverse",
    "n": "PixVerse",
    "curt": "PixVerse",
    "u": "https://app.pixverse.ai",
    "what": "Generador de vídeo a partir de text o d'una imatge, amb plantilles i efectes.",
    "free": "60 crèdits en registrar-se i 30 crèdits cada dia; vídeo de baixa resolució amb marca d'aigua.",
    "warn": "Moltes plantilles són «efectes virals»: per al treball, feu servir la generació normal amb un bon prompt.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "kling",
    "n": "Kling AI",
    "curt": "Kling",
    "u": "https://kling.ai/es",
    "what": "Generador de vídeo i imatge a partir de text o d'una imatge.",
    "free": "Pla Basic gratuït amb crèdits mensuals per a comptes sense subscripció; clips curts amb marca d'aigua. El model més nou (Kling 4.0) no sol estar inclòs al pla gratuït.",
    "warn": "Model xinès. Un clip de 5 segons pot gastar desenes de crèdits: penseu bé el prompt abans de generar.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "hailuo",
    "n": "Hailuo AI (MiniMax)",
    "curt": "Hailuo",
    "u": "https://hailuoai.video",
    "what": "Generador de vídeo i imatge amb models MiniMax.",
    "free": "Crèdits de benvinguda i bonificacions diàries; vídeo amb marca d'aigua.",
    "warn": "Els crèdits de benvinguda caduquen en pocs dies.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "G. Veu, àudio, transcripció i música",
  "id": "G",
  "items": [
   {
    "id": "elevenlabs",
    "n": "ElevenLabs",
    "curt": "ElevenLabs",
    "u": "https://elevenlabs.io",
    "what": "Converteix text en veu molt natural en desenes d'idiomes; també fa efectes de so i transcripció.",
    "free": "10.000 crèdits al mes (uns 10 minuts d'àudio).",
    "warn": "Ús no comercial i cal citar ElevenLabs. No cloneu mai la veu d'una altra persona.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "turboscribe",
    "n": "TurboScribe",
    "curt": "TurboScribe",
    "u": "https://turboscribe.ai",
    "what": "Transcriu àudio i vídeo a text amb el model Whisper i exporta subtítols SRT o VTT.",
    "free": "3 fitxers al dia de fins a 30 minuts cadascun.",
    "warn": "Va molt bé per subtitular el vostre vídeo o transcriure l'assaig de l'exposició.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "suno",
    "n": "Suno",
    "curt": "Suno",
    "u": "https://suno.com",
    "what": "Genera cançons i músiques a partir d'una descripció.",
    "free": "50 crèdits al dia (unes 10 cançons).",
    "warn": "Ús personal i no comercial.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "H. Prototips, apps i webs sense programar",
  "id": "H",
  "items": [
   {
    "id": "aistudio",
    "n": "Google AI Studio (Build)",
    "curt": "Google AI Studio",
    "u": "https://aistudio.google.com",
    "what": "Construeix aplicacions web a partir d'una descripció i permet publicar-les.",
    "free": "Gratuït dins dels límits del pla; es poden publicar dues aplicacions sense targeta.",
    "warn": "Només majors de 18 anys.",
    "edat": 18,
    "adapt": "md"
   },
   {
    "id": "lovable",
    "n": "Lovable",
    "curt": "Lovable",
    "u": "https://lovable.dev",
    "what": "Crea aplicacions i webs completes xatejant.",
    "free": "5 crèdits al dia, fins a 30 al mes.",
    "warn": "Planifiqueu bé el primer missatge: cada petició gasta crèdits.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "teachable",
    "n": "Teachable Machine (Google)",
    "curt": "Teachable Machine",
    "u": "https://teachablemachine.withgoogle.com",
    "what": "Entrena un model que reconeix imatges, sons o postures sense programar.",
    "free": "Gratuït i sense compte.",
    "warn": "Perfecte per a una demostració de «detecció» a classe. Mai no és un diagnòstic: només una prova de concepte.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "tinkercad",
    "n": "Tinkercad (Autodesk)",
    "curt": "Tinkercad",
    "u": "https://www.tinkercad.com",
    "what": "Disseny 3D, circuits electrònics i programació, tot al navegador.",
    "free": "Gratuït.",
    "warn": "Ideal per dissenyar un aparell o un accessori i imprimir-lo en 3D.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "appinventor",
    "n": "MIT App Inventor",
    "curt": "MIT App Inventor",
    "u": "https://appinventor.mit.edu",
    "what": "Crea aplicacions mòbils amb blocs, amb ajuda d'IA.",
    "free": "Gratuït.",
    "warn": "Té tutorials per nivells.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "I. Assajar l'exposició oral",
  "id": "I",
  "items": [
   {
    "id": "yoodli",
    "n": "Yoodli",
    "curt": "Yoodli",
    "u": "https://yoodli.ai",
    "what": "Entrenador d'oratòria amb IA: analitza ritme, falques («eh», «o sigui») i claredat.",
    "free": "5 sessions gratuïtes en total.",
    "warn": "Guardeu les sessions per a l'assaig final. També podeu gravar-vos amb el mòbil i transcriure l'àudio amb TurboScribe.",
    "edat": null,
    "adapt": "md"
   }
  ]
 },
 {
  "cat": "J. Correu electrònic i privacitat",
  "id": "J",
  "items": [
   {
    "id": "proton",
    "n": "Proton Mail",
    "curt": "Proton Mail",
    "u": "https://proton.me/es-es/mail",
    "what": "Correu xifrat suís, sense anuncis.",
    "free": "Compte gratuït.",
    "warn": "Bona opció com a correu «d'estudi» separat del personal.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "tuta",
    "n": "Tuta",
    "curt": "Tuta",
    "u": "https://tuta.com/es",
    "what": "Correu xifrat alemany, amb calendari i contactes.",
    "free": "Compte gratuït.",
    "warn": "Alternativa a Proton.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "duckemail",
    "n": "DuckDuckGo Email Protection",
    "curt": "DuckDuckGo Email Protection",
    "u": "https://duckduckgo.com/email/",
    "what": "Crea adreces @duck.com que reenvien al teu correu real i eliminen rastrejadors.",
    "free": "Àlies il·limitats gratuïts.",
    "warn": "Cal l'app o l'extensió de DuckDuckGo.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "relay",
    "n": "Firefox Relay (Mozilla)",
    "curt": "Firefox Relay",
    "u": "https://relay.firefox.com",
    "what": "Màscares de correu que reenvien al teu correu real.",
    "free": "Pla gratuït amb un nombre limitat de màscares.",
    "warn": "Per respondre des de la màscara cal el pla de pagament.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "simplelogin",
    "n": "SimpleLogin (Proton)",
    "curt": "SimpleLogin",
    "u": "https://simplelogin.io",
    "what": "Àlies de correu de codi obert; permet rebre i respondre de manera anònima.",
    "free": "10 àlies gratuïts.",
    "warn": "Molt complet; integrat amb Proton.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "addy",
    "n": "addy.io",
    "curt": "addy.io",
    "u": "https://addy.io",
    "what": "Reenviament anònim de correu amb àlies.",
    "free": "Pla gratuït.",
    "warn": "Codi obert.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "tempmail",
    "n": "Temp-Mail",
    "curt": "Temp-Mail",
    "u": "https://temp-mail.org/es/",
    "what": "Correu temporal instantani, sense registre.",
    "free": "Gratuït.",
    "warn": "Només per a proves. Les grans plataformes d'IA solen bloquejar aquestes adreces.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "guerrilla",
    "n": "Guerrilla Mail",
    "curt": "Guerrilla Mail",
    "u": "https://www.guerrillamail.com/es/",
    "what": "Correu temporal; cada sessió dura 60 minuts.",
    "free": "Gratuït.",
    "warn": "Perdràs l'accés al compte creat.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "tenminute",
    "n": "10 Minute Mail",
    "curt": "10 Minute Mail",
    "u": "https://10minutemail.com",
    "what": "Adreça que s'autodestrueix en 10 minuts.",
    "free": "Gratuït.",
    "warn": "Només per rebre un codi puntual.",
    "edat": null,
    "adapt": "md"
   },
   {
    "id": "yopmail",
    "n": "YOPmail",
    "curt": "YOPmail",
    "u": "https://yopmail.com/es/",
    "what": "Correu temporal on tu tries el nom de la bústia; guarda els missatges 8 dies.",
    "free": "Gratuït.",
    "warn": "Les bústies són públiques: qualsevol que sàpiga el nom les pot llegir.",
    "edat": null,
    "adapt": "md"
   }
  ]
 }
];

export const EINA = Object.fromEntries(CATEGORIES.flatMap(c => c.items.map(e => [e.id, { ...e, cat: c.id }])));
