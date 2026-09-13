/**
 * Jharkhand Administrative & Civic Challenge Data
 * Contains 24 districts with major administrative blocks,
 * the 10 core civic challenge domains, and domain suggestion keywords.
 */

export const JHARKHAND_DISTRICTS = [
  {
    name: "Ranchi",
    center: [23.3441, 85.3096],
    blocks: ["Ranchi Sadar", "Kanke", "Namkum", "Ratu", "Bero", "Bundu", "Ormanjhi", "Angara", "Mandar", "Nagri", "Silli", "Tamar", "Sonahatu", "Chanho", "Burmu", "Itki", "Lapung", "Khelari"],
  },
  {
    name: "Khunti",
    center: [23.0722, 85.2789],
    blocks: ["Khunti", "Murhu", "Torpa", "Rania", "Karra", "Arki"],
  },
  {
    name: "Dhanbad",
    center: [23.7957, 86.4304],
    blocks: ["Dhanbad", "Jharia", "Baghmara", "Govindpur", "Nirsa", "Baliapur", "Topchanchi", "Tundi", "Egarkund"],
  },
  {
    name: "Bokaro",
    center: [23.6693, 86.1511],
    blocks: ["Chas", "Bermo", "Chandankiyari", "Gumia", "Jaridih", "Kasmar", "Nawadih", "Petarwar", "Chandrapura"],
  },
  {
    name: "East Singhbhum",
    center: [22.8046, 86.2029],
    blocks: ["Golmuri-cum-Jugsalai", "Potka", "Ghatshila", "Chakulia", "Baharagora", "Dhalbhumgarh", "Musabani", "Dumaria", "Patamda", "Boram", "Ghurabandha"],
  },
  {
    name: "West Singhbhum",
    center: [22.5645, 85.8118],
    blocks: ["Chaibasa", "Chakradharpur", "Jhinkpani", "Khuntpani", "Manjhari", "Noamundi", "Jagannathpur", "Kumardungi", "Tonto", "Gua", "Bandgaon", "Goilkera", "Sonua", "Manoharpur"],
  },
  {
    name: "Hazaribagh",
    center: [23.9962, 85.3644],
    blocks: ["Sadar Hazaribagh", "Barhi", "Barkagaon", "Bishnugarh", "Chauparan", "Churchu", "Daru", "Ichak", "Katkamsandi", "Keredari", "Padma"],
  },
  {
    name: "Deoghar",
    center: [24.4826, 86.6974],
    blocks: ["Deoghar", "Madhupur", "Sarath", "Karon", "Devipur", "Mohanpur", "Palojori", "Sarwan", "Sonaraithari"],
  },
  {
    name: "Dumka",
    center: [24.2698, 87.2483],
    blocks: ["Dumka", "Jama", "Jarmundi", "Kathikund", "Masalia", "Ramgarh", "Ranishwar", "Shikaripara", "Saraiyahat"],
  },
  {
    name: "Giridih",
    center: [24.1856, 86.3073],
    blocks: ["Giridih", "Bagodar", "Bengabad", "Birni", "Deori", "Dhanwar", "Dumri", "Gandey", "Gawan", "Jamua", "Pirtand", "Tisri"],
  },
  {
    name: "Palamu",
    center: [24.0384, 84.0722],
    blocks: ["Medininagar", "Chainpur", "Chhatarpur", "Hariharganj", "Hussainabad", "Lesliganj", "Manatu", "Mohammad Ganj", "Nawa Bazar", "Panki", "Patan", "Pipra", "Satbarwa", "Tarhasi", "Utari Road"],
  },
  {
    name: "Ramgarh",
    center: [23.6332, 85.5149],
    blocks: ["Ramgarh", "Gola", "Mandu", "Patratu", "Chitarpur", "Dulmi"],
  },
  {
    name: "Saraikela Kharsawan",
    center: [22.7003, 85.9304],
    blocks: ["Saraikela", "Kharsawan", "Gamharia", "Adityapur", "Chandil", "Ichagarh", "Kandhra", "Kuchai", "Nimdih", "Rajnagar"],
  },
  {
    name: "Garhwa",
    center: [24.1614, 83.8055],
    blocks: ["Garhwa", "Bhandaria", "Bhavnathpur", "Chiniya", "Danda", "Dandai", "Dharkhoria", "Kandi", "Kharaundhi", "Majhiaon", "Meral", "Nagar Untari", "Ramkanda", "Ramna", "Ranka", "Sagma"],
  },
  {
    name: "Chatra",
    center: [24.2087, 84.8718],
    blocks: ["Chatra", "Hunterganj", "Itkhori", "Kanha Chatti", "Kunda", "Lawalong", "Mayurhand", "Pratappur", "Simaria", "Tandwa", "Gidhour", "Pathalgada"],
  },
  {
    name: "Koderma",
    center: [24.4682, 85.5947],
    blocks: ["Koderma", "Jainagar", "Chandwara", "Markacho", "Satgawan", "Domchanch"],
  },
  {
    name: "Lohardaga",
    center: [23.4354, 84.6806],
    blocks: ["Lohardaga", "Kisko", "Senha", "Bhandra", "Kuru", "Kairo", "Peshrar"],
  },
  {
    name: "Gumla",
    center: [23.0441, 84.5422],
    blocks: ["Gumla", "Bishunpur", "Chainpur", "Dumri", "Ghaghra", "Kamdara", "Kisko", "Palkot", "Raidih", "Sisai", "Vrindavan", "Albert Ekka"],
  },
  {
    name: "Simdega",
    center: [22.6133, 84.5089],
    blocks: ["Simdega", "Bano", "Bansjor", "Bolba", "Jaldega", "Kersai", "Kolebira", "Kurdeg", "Pakartanr", "Thethaitangar"],
  },
  {
    name: "Jamtara",
    center: [23.9602, 86.8041],
    blocks: ["Jamtara", "Karmatar", "Kundhit", "Mihijam", "Nala", "Narayanpur", "Fatehpur"],
  },
  {
    name: "Pakur",
    center: [24.6341, 87.8483],
    blocks: ["Pakur", "Hiranpur", "Littipara", "Maheshpur", "Pakuria", "Amrapara"],
  },
  {
    name: "Godda",
    center: [24.8277, 87.2141],
    blocks: ["Godda", "Boarijor", "Mahagama", "Meherma", "Pathargama", "Poreyahat", "Sunderpahari", "Thakurgangti"],
  },
  {
    name: "Sahebganj",
    center: [25.2425, 87.6433],
    blocks: ["Sahebganj", "Barharwa", "Barhait", "Borio", "Mandro", "Pathna", "Rajmahal", "Taljhari", "Udhwa"],
  },
  {
    name: "Latehar",
    center: [23.7441, 84.5028],
    blocks: ["Latehar", "Balumath", "Bariyatu", "Barwadih", "Chandwa", "Garu", "Herhanj", "Mahuadanr", "Manika"],
  },
];

export const CIVIC_DOMAINS = [
  {
    id: "Agriculture",
    name: "Agriculture",
    hindiName: "कृषि एवं बागवानी",
    iconName: "Sprout",
    description: "Crops, seeds, irrigation, fertilizer, soil, livestock, pests, Mandi access",
    keywords: ["tomato", "crop", "farming", "farmer", "agriculture", "fertilizer", "pest", "disease", "irrigation", "soil", "harvest", "seed", "paddy", "kisan", "khet", "fasal", "vegetable"],
  },
  {
    id: "Healthcare",
    name: "Healthcare",
    hindiName: "स्वास्थ्य सेवा",
    iconName: "HeartPulse",
    description: "Primary clinics, medicines, maternal care, ambulance, epidemic outbreaks",
    keywords: ["health", "hospital", "clinic", "doctor", "nurse", "medicine", "fever", "malaria", "dengue", "ambulance", "patient", "illness", "treatment", "swasthya", "aspatal", "dawakhana"],
  },
  {
    id: "Education",
    name: "Education",
    hindiName: "शिक्षा एवं विद्यालय",
    iconName: "GraduationCap",
    description: "School buildings, teacher shortage, digital classrooms, mid-day meals",
    keywords: ["school", "education", "student", "teacher", "classroom", "books", "study", "college", "children", "learning", "vidyalaya", "shiksha", "padhai", "desk", "midday"],
  },
  {
    id: "Water Resources",
    name: "Water Resources",
    hindiName: "जल संसाधन एवं पेयजल",
    iconName: "Droplets",
    description: "Drinking water scarcity, handpumps, well contamination, pond desilting",
    keywords: ["water", "drinking", "handpump", "well", "pipeline", "scarcity", "tap", "borewell", "contamination", "river", "pond", "pani", "chapakal", "kuan", "jal", "tanker"],
  },
  {
    id: "Environment",
    name: "Environment",
    hindiName: "पर्यावरण एवं स्वच्छता",
    iconName: "Trees",
    description: "Waste dumping, forest fires, air/river pollution, plastic hazard",
    keywords: ["environment", "waste", "garbage", "pollution", "forest", "tree", "smoke", "plastic", "drain", "cleanliness", "paryavaran", "kachra", "safai", "jangal"],
  },
  {
    id: "Energy",
    name: "Energy",
    hindiName: "ऊर्जा एवं बिजली",
    iconName: "Zap",
    description: "Power outages, low voltage, broken transformers, solar streetlights",
    keywords: ["electricity", "power", "energy", "transformer", "voltage", "blackout", "load shedding", "wire", "pole", "solar", "bijli", "line", "current"],
  },
  {
    id: "Urban Development",
    name: "Urban Development",
    hindiName: "शहरी एवं ग्रामीण सड़क/नाली",
    iconName: "Building2",
    description: "Potholes, broken roads, clogged drains, street lighting, pedestrian paths",
    keywords: ["road", "pothole", "street", "drain", "sewage", "traffic", "bridge", "pavement", "culvert", "sadak", "gaddha", "nali", "pul", "roshni"],
  },
  {
    id: "Accessibility",
    name: "Accessibility",
    hindiName: "सुलभता एवं दिव्यांग सहायता",
    iconName: "Accessibility",
    description: "Wheelchair ramps in public offices, tactile paving, barrier-free access",
    keywords: ["accessibility", "disabled", "wheelchair", "ramp", "barrier", "divyang", "blind", "elderly", "special need", "handicap", "sahayata"],
  },
  {
    id: "Public Administration",
    name: "Public Administration",
    hindiName: "लोक प्रशासन एवं नागरिक सेवाएं",
    iconName: "Landmark",
    description: "Certificates, ration cards, pension delays, revenue office services",
    keywords: ["ration", "pension", "certificate", "panchayat", "bdo", "office", "scheme", "aadhaar", "corruption", "service", "yojana", "prashasan", "karyalaya"],
  },
  {
    id: "Rural Livelihoods",
    name: "Rural Livelihoods",
    hindiName: "ग्रामीण आजीविका एवं रोजगार",
    iconName: "Briefcase",
    description: "Self-help groups, artisan craft, local cottage industry, youth employment",
    keywords: ["livelihood", "job", "employment", "artisan", "weaving", "handicraft", "shg", "bamboo", "lac", "tassar", "silk", "income", "rojgar", "aajeevika"],
  },
];

/**
 * Suggest best-fitting domain based on text content (title + description)
 * Returns { domainId, confidence, reason } or null
 */
export function suggestDomainFromText(text = "") {
  if (!text || text.trim().length < 4) return null;

  const lower = text.toLowerCase();
  let bestMatch = null;
  let highestScore = 0;
  let matchedKeyword = "";

  for (const domain of CIVIC_DOMAINS) {
    let score = 0;
    for (const kw of domain.keywords) {
      if (lower.includes(kw)) {
        score += kw.length > 5 ? 3 : 2;
        if (!matchedKeyword) matchedKeyword = kw;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = domain;
    }
  }

  if (bestMatch && highestScore >= 2) {
    return {
      domainId: bestMatch.id,
      domainName: bestMatch.name,
      confidence: Math.min(0.95, 0.5 + highestScore * 0.1),
      reason: `Matched keywords related to ${bestMatch.name.toLowerCase()}`,
    };
  }

  return null;
}

