import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Users, Globe, Star, BookOpen, Palette, Home, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CulturalRegion {
  id: string;
  name: string;
  coordinates: { x: number; y: number };
  countries: string[];
  majorTribes: string[];
  languages: string[];
  traditions: string[];
  livelihoods: string[];
  highlights: string[];
  population: number;
  description: string;
}

interface RegionModalData extends CulturalRegion {
  artifacts: string[];
  festivals: string[];
  spirituality: string[];
  modernInfluence: string[];
}

export default function InteractiveCulturalMap() {
  const [selectedRegion, setSelectedRegion] = useState<RegionModalData | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  const culturalRegions: RegionModalData[] = [
    {
      id: "west-africa",
      name: "West Africa",
      coordinates: { x: 30, y: 48 },
      countries: ["Nigeria", "Ghana", "Senegal", "Mali", "Burkina Faso", "Ivory Coast", "Guinea", "Sierra Leone", "Liberia", "Benin", "Togo", "Niger", "Mauritania", "Gambia", "Guinea-Bissau", "Cape Verde"],
      majorTribes: ["Yoruba", "Igbo", "Hausa-Fulani", "Akan", "Wolof", "Mandinka", "Dogon", "Mossi", "Fon", "Ewe", "Temne", "Mende", "Tuareg", "Bambara"],
      languages: ["Hausa", "Yoruba", "Igbo", "Fula/Fulfulde", "Akan/Twi", "Wolof", "Mandinka", "French", "English", "Portuguese", "Arabic", "Songhay", "Mossi"],
      traditions: ["Griot oral histories", "Ancestral veneration", "Mask ceremonies", "Praise singing", "Traditional medicine", "Age-grade systems", "Community festivals", "Royal court traditions"],
      livelihoods: ["Agriculture (millet, sorghum, yams, cassava)", "Cattle herding", "Fishing", "Gold mining", "Salt trading", "Craftsmanship", "Textile production", "Market trading"],
      highlights: ["Ancient Mali Empire", "Timbuktu manuscripts", "Great Mosque of Djenné", "Benin City bronzes", "Ashanti Golden Stool", "Gorée Island", "Dogon cliff dwellings", "University of Sankore"],
      population: 411000000,
      description: "Africa's most populous region, home to ancient trading empires, diverse ecosystems from Sahel to rainforest, and over 300 ethnic groups with rich oral traditions.",
      artifacts: ["Kente cloth", "Benin bronzes", "Dogon sculptures", "Akan gold weights", "Bogolanfini mud cloth", "Djembe drums", "Fulani jewelry", "Yoruba beadwork", "Ashanti stools"],
      festivals: ["Yam Festival (Nigeria)", "Durbar Festival (Nigeria)", "Damba Festival (Ghana)", "Tabaski (Senegal)", "Festival au Désert (Mali)", "Homowo (Ghana)", "Osun-Osogbo (Nigeria)", "Fête des Masques (Burkina Faso)"],
      spirituality: ["Yoruba Orisha traditions", "Akan ancestral worship", "Islamic Sufism", "Vodun practices", "Traditional healing", "Christian denominations", "Animist beliefs", "Syncretic religions"],
      modernInfluence: ["Afrobeats and Highlife music", "Nollywood film industry", "Contemporary African fashion", "Fintech innovation (M-Pesa variants)", "Agricultural technology", "Renewable energy projects"]
    },
    {
      id: "east-africa",
      name: "East Africa",
      coordinates: { x: 78, y: 50 },
      countries: ["Ethiopia", "Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "South Sudan", "Eritrea", "Djibouti", "Somalia", "Comoros", "Seychelles", "Mauritius", "Madagascar"],
      majorTribes: ["Oromo", "Amhara", "Tigray", "Kikuyu", "Luhya", "Luo", "Maasai", "Chagga", "Baganda", "Tutsi", "Hutu", "Twa", "Somali", "Afar", "Dinka", "Nuer"],
      languages: ["Swahili", "Amharic", "Oromo", "Tigrinya", "Kikuyu", "Luo", "Luganda", "Kinyarwanda", "Kirundi", "Somali", "Afar", "English", "French", "Arabic", "Dinka"],
      traditions: ["Age-grade systems", "Coffee ceremonies", "Cattle culture", "Oral poetry", "Traditional courts", "Rain-making ceremonies", "Warrior traditions", "Harvest rituals", "Clan systems"],
      livelihoods: ["Pastoralism", "Coffee cultivation", "Tea farming", "Tourism", "Wildlife conservation", "Fishing", "Subsistence agriculture", "Beekeeping", "Spice trade"],
      highlights: ["Lalibela rock churches", "Olduvai Gorge", "Mount Kilimanjaro", "Ngorongoro Crater", "Source of the Nile", "Great Migration", "Aksum obelisks", "Zanzibar Stone Town", "Lucy fossil"],
      population: 455000000,
      description: "The cradle of humanity and coffee, featuring the Great Rift Valley, diverse highland and lowland cultures, and the source of the world's longest river.",
      artifacts: ["Ethiopian crosses", "Maasai beadwork", "Makonde carvings", "Kisii soapstone", "Rwandan baskets", "Traditional shields and spears", "Coffee ceremony sets", "Coptic manuscripts"],
      festivals: ["Timkat (Ethiopia)", "Irreecha (Ethiopia)", "Maasai Eunoto ceremony", "Kwita Izina (Rwanda)", "Sauti za Busara (Tanzania)", "Lamu Festival (Kenya)", "Enkutatash (Ethiopia)"],
      spirituality: ["Ethiopian Orthodox Christianity", "Traditional Oromo beliefs", "Maasai spirituality", "Ubuntu philosophy", "Islamic traditions", "Catholic missions", "Protestant denominations", "Ancestral worship"],
      modernInfluence: ["Mobile money innovation (M-Pesa)", "Conservation technology", "Distance running excellence", "Coffee industry development", "Renewable energy", "Ecotourism growth", "Tech hubs"]
    },
    {
      id: "southern-africa",
      name: "Southern Africa",
      coordinates: { x: 55, y: 72 },
      countries: ["South Africa", "Zimbabwe", "Botswana", "Namibia", "Zambia", "Lesotho", "Eswatini", "Malawi", "Mozambique", "Angola"],
      majorTribes: ["Zulu", "Xhosa", "Sotho", "Tswana", "Shona", "Ndebele", "Ovambo", "Herero", "San/Khoikhoi", "Chewa", "Makua", "Ovimbundu", "Swazi", "Venda"],
      languages: ["Zulu", "Xhosa", "Afrikaans", "English", "Sotho", "Tswana", "Shona", "Ndebele", "Portuguese", "Chichewa", "Oshiwambo", "Umbundu", "SiSwati", "Tshivenda"],
      traditions: ["Ubuntu philosophy", "Praise poetry", "Rock art traditions", "Initiation ceremonies", "Traditional healing", "Rainmaking rituals", "Ancestor veneration", "Oral histories", "Cattle culture"],
      livelihoods: ["Mining (diamonds, gold, platinum)", "Commercial agriculture", "Wildlife tourism", "Cattle ranching", "Subsistence farming", "Fishing", "Traditional crafts", "Viticulture"],
      highlights: ["Victoria Falls", "Table Mountain", "Kruger National Park", "Drakensberg Mountains", "Okavango Delta", "Namib Desert", "Great Zimbabwe ruins", "Robben Island", "Blyde River Canyon"],
      population: 174000000,
      description: "A region of stunning natural diversity and mineral wealth, home to ancient San cultures, the anti-apartheid struggle, and the Ubuntu philosophy of human interconnectedness.",
      artifacts: ["Ndebele geometric art", "Zulu shields and spears", "San rock paintings", "Shona stone sculptures", "Namibian gems", "Traditional pottery", "Basotho blankets", "Wire art"],
      festivals: ["Heritage Day (South Africa)", "Umhlanga Reed Dance (Eswatini)", "Kuomboka Festival (Zambia)", "HIFA Festival (Zimbabwe)", "Windhoek Carnival (Namibia)", "Morija Arts Festival (Lesotho)"],
      spirituality: ["Ubuntu philosophy", "Ancestral veneration", "San shamanism", "Zionist churches", "Traditional healing", "Christian missions", "Islamic communities", "Badimo beliefs"],
      modernInfluence: ["Anti-apartheid legacy", "Mining technology advancement", "Wildlife conservation leadership", "Democracy movements", "Cultural tourism", "Arts and literature renaissance", "Wine industry"]
    },
    {
      id: "central-africa",
      name: "Central Africa",
      coordinates: { x: 52, y: 58 },
      countries: ["Democratic Republic of Congo", "Cameroon", "Central African Republic", "Chad", "Gabon", "Equatorial Guinea", "Republic of Congo", "São Tomé and Príncipe"],
      majorTribes: ["Bantu peoples", "Baka", "Twa", "Mbuti", "Efe", "Fang", "Beti", "Sara", "Mongo", "Luba", "Kongo", "Chokwe", "Bamileke", "Fulani"],
      languages: ["Lingala", "Kikongo", "Tshiluba", "Swahili", "Sango", "French", "Sara", "Fang", "Beti", "Portuguese", "Spanish", "Baka", "Twa"],
      traditions: ["Forest spirituality", "Polyrhythmic drumming", "Ancestral storytelling", "Traditional healing", "Initiation rites", "Mask ceremonies", "River festivals", "Community governance", "Oral literature"],
      livelihoods: ["Forest resource harvesting", "Subsistence agriculture", "River fishing", "Artisanal mining", "Hunting and gathering", "Palm oil production", "Timber industry", "Cacao farming"],
      highlights: ["Congo Basin rainforest", "Sangha Trinational Park", "Lopé National Park", "Dja Biosphere Reserve", "Ancient Bantu migrations", "Kuba Kingdom artifacts", "Lobé Falls", "Mount Cameroon"],
      population: 185000000,
      description: "The heart of Africa's rainforest, home to indigenous forest peoples with profound ecological knowledge and spiritual connections to the world's second-largest tropical forest.",
      artifacts: ["Fang masks", "Kuba textiles", "Chokwe sculptures", "Bamileke royal regalia", "Sao bronze artifacts", "Traditional drums", "Forest medicines", "Raffia cloth", "Mbuti nets"],
      festivals: ["Ngondo Festival (Cameroon)", "Drak Festival (Chad)", "Nguon Festival (Cameroon)", "Festival Panafricain (Gabon)", "Traditional mask festivals", "Honey festivals"],
      spirituality: ["Bantu ancestral beliefs", "Forest spirits worship", "Bwiti religion", "Catholic missions", "Protestant denominations", "Traditional healing practices", "Animist traditions", "Syncretism"],
      modernInfluence: ["Environmental conservation efforts", "Sustainable forestry initiatives", "Ecotourism development", "Music fusion genres", "Cultural preservation programs", "Climate change research", "Mining technology"]
    },
    {
      id: "north-africa", 
      name: "North Africa",
      coordinates: { x: 60, y: 22 },
      countries: ["Egypt", "Libya", "Tunisia", "Algeria", "Morocco", "Sudan", "Western Sahara"],
      majorTribes: ["Arabs", "Berbers/Amazigh", "Nubians", "Copts", "Tuareg", "Beja", "Fur", "Nuba", "Sahrawi", "Toubou"],
      languages: ["Arabic", "Berber/Tamazight", "French", "Nubian languages", "Coptic", "English", "Italian", "Spanish", "Fur", "Beja"],
      traditions: ["Desert navigation", "Carpet and textile weaving", "Islamic calligraphy", "Hospitality customs", "Sufi practices", "Traditional architecture", "Oral poetry", "Astronomical knowledge", "Water management"],
      livelihoods: ["Agriculture (Nile valley)", "Nomadic pastoralism", "Trans-Saharan trade", "Tourism", "Oil and gas industry", "Fishing", "Artisan crafts", "Date palm cultivation", "Salt mining"],
      highlights: ["Pyramids of Giza", "Valley of the Kings", "Sahara Desert", "Atlas Mountains", "Ancient Carthage", "Leptis Magna", "Philae Temple", "Tassili n'Ajjer rock art", "University of Al-Azhar"],
      population: 246000000,
      description: "The crossroads of Africa, Asia, and Europe, featuring ancient civilizations along the Nile, vast Saharan landscapes, and the cultural bridge between Sub-Saharan Africa and the Mediterranean world.",
      artifacts: ["Berber jewelry and carpets", "Nubian pottery", "Coptic textiles", "Tuareg silver work", "Islamic manuscripts", "Pharaonic treasures", "Traditional weapons", "Decorative tiles", "Calligraphy"],
      festivals: ["Sham el-Nessim (Egypt)", "Festival of the Sahara (Tunisia)", "Yennayer (Berber New Year)", "Gnawa Festival (Morocco)", "Abu Simbel Festival (Egypt)", "Timgad Festival (Algeria)", "Coptic Easter"],
      spirituality: ["Sunni Islam", "Coptic Orthodox Christianity", "Sufi mysticism", "Berber traditional beliefs", "Maronite Christianity", "Traditional healing", "Folk Islam", "Ancient Egyptian influences"],
      modernInfluence: ["Islamic scholarship centers", "Archaeological tourism", "Renewable energy projects", "Cultural heritage preservation", "Modern Arabic literature", "Film industry development", "Mediterranean trade"]
    }
  ];

  const MapSVG = () => (
    <svg 
      viewBox="0 0 120 100" 
      className="w-full h-full"
      style={{ maxHeight: '600px' }}
    >
      {/* Enhanced gradient definitions */}
      <defs>
        <linearGradient id="africaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="50%" stopColor="#fdba74" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        
        <linearGradient id="regionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
        
        <filter id="regionGlow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
        
        <filter id="continentShadow">
          <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.3"/>
        </filter>
      </defs>

      {/* More accurate Africa continent outline based on uploaded map reference */}
      <path
        d="M 52 8
           C 55 7 58 7 61 8
           L 68 9
           C 71 10 74 11 76 13
           L 78 15
           C 80 17 81 19 82 22
           L 84 26
           L 85 30
           L 86 34
           L 87 38
           C 87 41 88 44 88 47
           C 88 50 87 53 86 56
           C 85 59 84 62 82 65
           C 80 68 78 71 75 73
           C 72 75 69 77 66 79
           C 63 81 60 82 57 83
           C 54 84 51 84 48 83
           C 45 82 42 80 39 77
           C 36 74 33 71 31 67
           C 29 63 27 59 26 55
           C 25 51 24 47 24 43
           C 24 39 25 35 26 31
           C 27 27 29 23 32 20
           C 35 17 38 14 42 12
           C 46 10 49 9 52 8 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="1"
        filter="url(#continentShadow)"
        className="transition-all duration-300"
      />

      {/* Mediterranean coastline - North Africa */}
      <path
        d="M 42 12
           C 48 10 54 10 60 11
           C 66 10 72 11 78 13
           C 82 14 85 16 87 18
           C 84 17 80 16 76 15
           C 72 14 68 13 64 12
           C 60 11 56 11 52 11
           C 48 11 44 11 42 12 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.5"
      />

      {/* Horn of Africa - more pronounced projection */}
      <path
        d="M 87 38
           C 90 37 93 38 95 40
           C 97 42 98 45 99 48
           C 100 51 99 54 97 56
           C 95 58 92 58 89 56
           C 86 54 84 51 83 48
           C 82 45 82 42 83 40
           C 84 38 85 37 87 38 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.7"
      />

      {/* West African bulge - Gulf of Guinea */}
      <path
        d="M 24 43
           C 20 45 18 48 18 51
           C 18 54 20 57 24 59
           C 28 61 32 61 35 59
           C 38 57 40 54 40 51
           C 38 52 35 53 32 53
           C 29 53 26 52 24 50
           C 22 48 22 46 24 43 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.5"
      />

      {/* Southern Africa tapering to Cape */}
      <path
        d="M 48 79
           C 50 81 52 82 54 83
           C 56 84 58 84 60 83
           C 62 82 64 80 65 78
           C 64 79 62 80 60 81
           C 58 80 56 79 54 78
           C 52 77 50 78 48 79 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.5"
      />

      {/* Madagascar - more accurate shape and position */}
      <path
        d="M 90 68
           C 91 66 93 65 94 66
           C 95 67 96 69 96 72
           C 96 75 95 78 94 80
           C 93 82 91 82 90 80
           C 89 78 88 75 88 72
           C 88 69 89 67 90 68 Z"
        fill="url(#africaGradient)"
        stroke="#d97706"
        strokeWidth="0.6"
        className="drop-shadow-sm"
      />

      {/* Regional boundaries with geographical accuracy */}
      <g stroke="#d97706" strokeWidth="0.4" fill="none" opacity="0.4">
        {/* Sahara Desert southern boundary */}
        <path d="M 26 32 Q 55 30 85 34" strokeDasharray="4,3" />
        {/* Great Rift Valley - East Africa */}
        <path d="M 72 32 Q 80 48 78 68" strokeDasharray="3,2" />
        {/* Congo Basin outline */}
        <ellipse cx="52" cy="58" rx="12" ry="8" strokeDasharray="3,2" />
        {/* Kalahari Desert */}
        <ellipse cx="55" cy="74" rx="10" ry="6" strokeDasharray="2,2" />
      </g>

      {/* Enhanced regional markers with accurate positioning */}
      {culturalRegions.map((region) => (
        <g key={region.id}>
          {/* Region glow effect when hovered */}
          {hoveredRegion === region.id && (
            <circle
              cx={region.coordinates.x}
              cy={region.coordinates.y}
              r="8"
              fill="url(#regionGradient)"
              opacity="0.3"
              className="animate-pulse"
            />
          )}
          
          {/* Main region marker */}
          <circle
            cx={region.coordinates.x}
            cy={region.coordinates.y}
            r={hoveredRegion === region.id ? "5" : "4"}
            fill={hoveredRegion === region.id ? "url(#regionGradient)" : "#f97316"}
            stroke="white"
            strokeWidth="2"
            className="cursor-pointer transition-all duration-300 hover:fill-orange-600 drop-shadow-md"
            style={hoveredRegion === region.id ? { filter: "url(#regionGlow)" } : {}}
            onMouseEnter={() => setHoveredRegion(region.id)}
            onMouseLeave={() => setHoveredRegion(null)}
            onClick={() => setSelectedRegion(region)}
          />
          
          {/* Region labels with enhanced styling */}
          <text
            x={region.coordinates.x}
            y={region.coordinates.y - 9}
            textAnchor="middle"
            className="fill-gray-800 text-xs font-bold pointer-events-none drop-shadow-sm"
            style={{ fontSize: '4px' }}
          >
            {region.name.split(' ')[0]}
          </text>
          <text
            x={region.coordinates.x}
            y={region.coordinates.y - 5}
            textAnchor="middle"
            className="fill-gray-700 text-xs font-semibold pointer-events-none"
            style={{ fontSize: '3px' }}
          >
            {region.name.split(' ')[1] || ''}
          </text>
        </g>
      ))}

      {/* Comprehensive country labels with accurate positioning */}
      <g className="fill-gray-700 text-xs font-medium pointer-events-none" style={{ fontSize: '2.5px' }}>
        {/* North Africa */}
        <text x="75" y="25" textAnchor="middle">EGYPT</text>
        <text x="55" y="22" textAnchor="middle">LIBYA</text>
        <text x="35" y="18" textAnchor="middle">MOROCCO</text>
        <text x="45" y="22" textAnchor="middle">ALGERIA</text>
        <text x="65" y="22" textAnchor="middle">TUNISIA</text>
        <text x="82" y="32" textAnchor="middle">SUDAN</text>
        
        {/* West Africa */}
        <text x="35" y="50" textAnchor="middle">NIGERIA</text>
        <text x="28" y="46" textAnchor="middle">GHANA</text>
        <text x="22" y="48" textAnchor="middle">SENEGAL</text>
        <text x="28" y="42" textAnchor="middle">MALI</text>
        <text x="32" y="44" textAnchor="middle">BURKINA FASO</text>
        
        {/* East Africa */}
        <text x="80" y="42" textAnchor="middle">ETHIOPIA</text>
        <text x="78" y="52" textAnchor="middle">KENYA</text>
        <text x="75" y="62" textAnchor="middle">TANZANIA</text>
        <text x="88" y="48" textAnchor="middle">SOMALIA</text>
        <text x="72" y="48" textAnchor="middle">UGANDA</text>
        
        {/* Central Africa */}
        <text x="52" y="60" textAnchor="middle">D.R. CONGO</text>
        <text x="62" y="53" textAnchor="middle">CAMEROON</text>
        <text x="65" y="58" textAnchor="middle">C.A.R.</text>
        <text x="58" y="48" textAnchor="middle">CHAD</text>
        
        {/* Southern Africa */}
        <text x="55" y="78" textAnchor="middle">SOUTH AFRICA</text>
        <text x="45" y="75" textAnchor="middle">NAMIBIA</text>
        <text x="65" y="75" textAnchor="middle">BOTSWANA</text>
        <text x="70" y="78" textAnchor="middle">LESOTHO</text>
        <text x="78" y="72" textAnchor="middle">MOZAMBIQUE</text>
        <text x="68" y="68" textAnchor="middle">ZIMBABWE</text>
      </g>
      
      {/* Major geographical features with enhanced positioning */}
      <g className="fill-amber-800 text-xs font-light pointer-events-none opacity-70" style={{ fontSize: '1.8px' }}>
        <text x="58" y="28" textAnchor="middle">SAHARA DESERT</text>
        <text x="55" y="75" textAnchor="middle">KALAHARI DESERT</text>
        <text x="48" y="60" textAnchor="middle">CONGO BASIN</text>
        <text x="88" y="45" textAnchor="middle">HORN OF AFRICA</text>
        <text x="80" y="55" textAnchor="middle">GREAT RIFT VALLEY</text>
        <text x="38" y="32" textAnchor="middle">ATLAS MOUNTAINS</text>
      </g>

      {/* Water bodies */}
      <g className="fill-blue-600 text-xs font-light pointer-events-none opacity-50" style={{ fontSize: '1.5px' }}>
        <text x="60" y="12" textAnchor="middle">MEDITERRANEAN SEA</text>
        <text x="105" y="45" textAnchor="middle">INDIAN OCEAN</text>
        <text x="15" y="55" textAnchor="middle">ATLANTIC OCEAN</text>
        <text x="90" y="15" textAnchor="middle">RED SEA</text>
      </g>
    </svg>
  );

  return (
    <section className="py-16 px-6 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-4 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"
          >
            African Cultural Exploration
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
          >
            Discover the rich tapestry of African cultures, traditions, and heritage across the continent
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <Card className="h-full border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Globe className="w-6 h-6 text-orange-600" />
                  Interactive Cultural Map
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-300">
                  Click on any region to explore its unique cultures, traditions, and heritage
                </p>
              </CardHeader>
              <CardContent>
                <div className="aspect-square max-w-lg mx-auto">
                  <MapSVG />
                </div>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
                  {culturalRegions.map((region) => (
                    <Button
                      key={region.id}
                      variant={hoveredRegion === region.id ? "default" : "outline"}
                      size="sm"
                      className="text-sm"
                      onMouseEnter={() => setHoveredRegion(region.id)}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => setSelectedRegion(region)}
                    >
                      {region.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Region Summary */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {hoveredRegion && (
              <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">
                    {culturalRegions.find(r => r.id === hoveredRegion)?.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {culturalRegions.find(r => r.id === hoveredRegion)?.description}
                  </p>
                  <div className="space-y-3">
                    <div>
                      <Badge variant="outline" className="mb-2">Major Tribes</Badge>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {culturalRegions.find(r => r.id === hoveredRegion)?.majorTribes.slice(0, 3).join(", ")}
                      </p>
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-2">Languages</Badge>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {culturalRegions.find(r => r.id === hoveredRegion)?.languages.slice(0, 3).join(", ")}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Cultural Statistics */}
            <Card className="border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  African Cultural Diversity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">2100+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Languages</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">3000+</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Ethnic Groups</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">54</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">1.47B</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">People (2024)</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Region Detail Modal */}
        <AnimatePresence>
          {selectedRegion && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedRegion(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-orange-600">{selectedRegion.name}</h3>
                    <Button variant="ghost" onClick={() => setSelectedRegion(null)}>
                      ✕
                    </Button>
                  </div>

                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-5">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="people">People</TabsTrigger>
                      <TabsTrigger value="culture">Culture</TabsTrigger>
                      <TabsTrigger value="livelihood">Livelihood</TabsTrigger>
                      <TabsTrigger value="heritage">Heritage</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="mt-6">
                      <div className="space-y-4">
                        <p className="text-gray-600 dark:text-gray-300">{selectedRegion.description}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="text-center p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                            <MapPin className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                            <div className="text-sm font-medium">Countries</div>
                            <div className="text-xs text-gray-600 dark:text-gray-300">
                              {selectedRegion.countries.length} nations
                            </div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                            <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                            <div className="text-sm font-medium">Population</div>
                            <div className="text-xs text-gray-600 dark:text-gray-300">
                              {(selectedRegion.population / 1000000).toFixed(0)}M people
                            </div>
                          </div>
                          <div className="text-center p-4 bg-orange-50 dark:bg-gray-700 rounded-lg">
                            <Globe className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                            <div className="text-sm font-medium">Languages</div>
                            <div className="text-xs text-gray-600 dark:text-gray-300">
                              {selectedRegion.languages.length}+ major languages
                            </div>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="people" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Users className="w-5 h-5 text-orange-600" />
                            Major Ethnic Groups
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.majorTribes.map((tribe) => (
                              <Badge key={tribe} variant="outline">{tribe}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Globe className="w-5 h-5 text-orange-600" />
                            Languages Spoken
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.languages.map((language) => (
                              <Badge key={language} variant="secondary">{language}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-orange-600" />
                            Countries & Regions
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.countries.map((country) => (
                              <Badge key={country} className="bg-orange-100 text-orange-800">{country}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="culture" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-orange-600" />
                            Traditional Arts & Crafts
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.artifacts.map((artifact) => (
                              <Badge key={artifact} variant="outline">{artifact}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Star className="w-5 h-5 text-orange-600" />
                            Festivals & Celebrations
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.festivals.map((festival) => (
                              <Badge key={festival} variant="secondary">{festival}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Heart className="w-5 h-5 text-orange-600" />
                            Spiritual Traditions
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.spirituality.map((practice) => (
                              <Badge key={practice} className="bg-purple-100 text-purple-800">{practice}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="livelihood" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Home className="w-5 h-5 text-orange-600" />
                            Traditional Livelihoods
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.livelihoods.map((livelihood) => (
                              <Badge key={livelihood} variant="outline">{livelihood}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Star className="w-5 h-5 text-orange-600" />
                            Modern Influence
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.modernInfluence.map((influence) => (
                              <Badge key={influence} className="bg-green-100 text-green-800">{influence}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-orange-600" />
                            Cultural Practices
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.traditions.map((tradition) => (
                              <Badge key={tradition} variant="secondary">{tradition}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="heritage" className="mt-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-orange-600" />
                            Historical Highlights
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedRegion.highlights.map((highlight) => (
                              <Badge key={highlight} className="bg-amber-100 text-amber-800">{highlight}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                          <Card className="p-4">
                            <h5 className="font-medium mb-2">Cultural Preservation</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              Ongoing efforts to preserve languages, traditions, and cultural practices for future generations.
                            </p>
                          </Card>
                          <Card className="p-4">
                            <h5 className="font-medium mb-2">Modern Adaptation</h5>
                            <p className="text-sm text-gray-600 dark:text-gray-300">
                              How traditional cultures adapt and thrive in contemporary African societies.
                            </p>
                          </Card>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}