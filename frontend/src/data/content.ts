import type {
  ChatMessage,
  KnowYourRight,
  LegalAidCenter,
  NavItem,
  ReferenceDocument,
} from "../types/ui";

export const navItems: NavItem[] = [
  { label: "Chat", view: "chat" },
  { label: "Know Your Rights", view: "rights" },
  { label: "Help", view: "help" },
];

export const promptChips: Record<"en" | "hi", string[]> = {
  en: [
    "Can I sell my land?",
    "What is SPT Act?",
    "How do I verify land transfer?",
  ],
  hi: [
    "क्या मैं अपनी जमीन बेच सकता हूँ?",
    "SPT Act क्या है?",
    "भूमि हस्तांतरण कैसे जाँचें?",
  ],
};

export const chatMessages: ChatMessage[] = [];

export const referenceDocuments: ReferenceDocument[] = [
  {
    id: 1,
    tag: "CNT Act",
    title: "Key protections for tribal land under Chotanagpur Tenancy Act 1908",
    titleHi: "छोटानागपुर काश्तकारी अधिनियम 1908 के तहत आदिवासी भूमि की प्रमुख सुरक्षाएं",
    action: "Explain this",
    explainPrompt:
      "Explain the key protections for tribal land under the CNT Act 1908 in simple language. What are the main rules about land transfer, tenant rights, and what happens if the rules are broken?",
    explainPromptHi:
      "CNT Act 1908 के तहत आदिवासी भूमि की प्रमुख सुरक्षाओं को सरल भाषा में समझाएं। भूमि हस्तांतरण के मुख्य नियम, काश्तकार अधिकार और नियम तोड़ने पर क्या होता है?",
  },
  {
    id: 2,
    tag: "SPT Act",
    title: "Santhal Parganas tenancy protections under SPT Act 1949",
    titleHi: "SPT Act 1949 के तहत संथाल परगना काश्तकारी सुरक्षाएं",
    action: "Explain this",
    explainPrompt:
      "Explain the Santhal Parganas Tenancy Act 1949 in simple language. Which districts does it cover? What are the main protections for tribal communities and what transfers are absolutely prohibited?",
    explainPromptHi:
      "संथाल परगना काश्तकारी अधिनियम 1949 को सरल भाषा में समझाएं। यह कौन से जिलों पर लागू होता है और आदिवासी समुदायों के लिए इसके मुख्य नियम क्या हैं?",
  },
];

export const legalAidCenters: LegalAidCenter[] = [
  {
    id: 1,
    name: "District Legal Services Authority, Ranchi",
    address: "Civil Court Complex, Ranchi, Jharkhand 834001",
    phone: "06512480878",
    mapsUrl: "https://maps.google.com/?q=District+Legal+Services+Authority+Ranchi+Jharkhand",
  },
  {
    id: 2,
    name: "Tribal Welfare Help Desk, Khunti",
    address: "District Collectorate, Khunti, Jharkhand 835210",
    phone: "06528254006",
    mapsUrl: "https://maps.google.com/?q=District+Collectorate+Khunti+Jharkhand",
  },
];

export const knowYourRights: KnowYourRight[] = [
  {
    id: 1,
    act: "CNT",
    title: "No Land Transfer to Non-Tribals",
    titleHi: "गैर-आदिवासियों को भूमि हस्तांतरण नहीं",
    description:
      "Under the CNT Act, tribal land in Jharkhand cannot be sold or transferred to a non-tribal without written permission from the District Collector. Any transfer made without this permission is legally void.",
    descriptionHi:
      "CNT Act के तहत झारखंड में आदिवासी भूमि को जिलाधिकारी की लिखित अनुमति के बिना गैर-आदिवासी को नहीं बेचा जा सकता। बिना अनुमति के किया गया कोई भी हस्तांतरण कानूनी रूप से शून्य है।",
    askPrompt:
      "Explain the CNT Act rule against transferring tribal land to non-tribals. What is the process for getting permission and what happens to unauthorized transfers?",
    askPromptHi:
      "CNT Act के तहत आदिवासी भूमि को गैर-आदिवासियों को हस्तांतरित करने के नियम क्या हैं? अनुमति की प्रक्रिया और अनधिकृत हस्तांतरण का क्या होता है?",
  },
  {
    id: 2,
    act: "CNT",
    title: "Right to Reclaim Illegally Transferred Land",
    titleHi: "अवैध रूप से हस्तांतरित भूमि वापस लेने का अधिकार",
    description:
      "If your tribal land was illegally sold or transferred, you have the right to reclaim it by filing a petition at the Sub-Divisional Office (SDO). There is no time limit — you can reclaim even years after the transfer.",
    descriptionHi:
      "यदि आपकी आदिवासी भूमि अवैध रूप से हस्तांतरित की गई है, तो आप उप-प्रभागीय कार्यालय (SDO) में आवेदन करके उसे वापस ले सकते हैं। कोई समय सीमा नहीं है — वर्षों बाद भी जमीन वापस मिल सकती है।",
    askPrompt:
      "How can a tribal community member reclaim land that was illegally transferred under the CNT Act? What is the process and which office to approach?",
    askPromptHi:
      "CNT Act के तहत अवैध रूप से हस्तांतरित भूमि वापस कैसे ली जा सकती है? प्रक्रिया क्या है और किस कार्यालय से संपर्क करना होगा?",
  },
  {
    id: 3,
    act: "CNT",
    title: "Hereditary Tenancy Rights",
    titleHi: "वंशानुगत काश्तकारी अधिकार",
    description:
      "As a Raiyat (landholder) under the CNT Act, your land rights are hereditary. When you pass away, your children automatically inherit your land rights. The land cannot be taken away from legal heirs.",
    descriptionHi:
      "CNT Act के तहत एक रैयत (भूमिधर) के रूप में आपके भूमि अधिकार वंशानुगत हैं। आपके निधन के बाद आपके बच्चे स्वतः आपके भूमि अधिकार प्राप्त करते हैं। कानूनी उत्तराधिकारियों से भूमि नहीं ली जा सकती।",
    askPrompt:
      "Explain hereditary land rights for tribal Raiyats under the CNT Act. Who can inherit land and can these rights be challenged?",
    askPromptHi:
      "CNT Act के तहत आदिवासी रैयतों के वंशानुगत भूमि अधिकार क्या हैं? भूमि कौन उत्तराधिकार में ले सकता है?",
  },
  {
    id: 4,
    act: "CNT",
    title: "Protection from Forced Eviction",
    titleHi: "जबरन बेदखली से सुरक्षा",
    description:
      "No one can forcibly evict you from your tribal land without a valid court order. If someone threatens illegal eviction, you can report it to the Block Development Officer (BDO) or local police.",
    descriptionHi:
      "वैध न्यायालय आदेश के बिना कोई भी आपको आपकी आदिवासी भूमि से जबरन नहीं हटा सकता। अवैध बेदखली की धमकी मिलने पर ब्लॉक विकास अधिकारी (BDO) या स्थानीय पुलिस में शिकायत करें।",
    askPrompt:
      "What protections does the CNT Act give against illegal eviction from tribal land? What steps to take if being illegally evicted?",
    askPromptHi:
      "CNT Act आदिवासी भूमि से अवैध बेदखली के विरुद्ध क्या सुरक्षा देता है? अवैध बेदखली की स्थिति में क्या कदम उठाने चाहिए?",
  },
  {
    id: 5,
    act: "SPT",
    title: "Absolute Ban on Land Transfer in Santhal Parganas",
    titleHi: "संथाल परगना में भूमि हस्तांतरण पर पूर्ण प्रतिबंध",
    description:
      "The SPT Act 1949 covers Dumka, Godda, Sahebganj, Pakur, Deoghar, and Jamtara. In these areas, transferring land to any non-Santhal (outsider) is completely void — no government permission can override this ban.",
    descriptionHi:
      "SPT Act 1949 दुमका, गोड्डा, साहेबगंज, पाकुड़, देवघर और जामताड़ा पर लागू होता है। इन क्षेत्रों में किसी भी गैर-संथाल को भूमि हस्तांतरित करना पूर्णतः शून्य है — कोई भी सरकारी अनुमति इस प्रतिबंध को नहीं बदल सकती।",
    askPrompt:
      "Explain the absolute ban on land transfers under the SPT Act 1949. Which districts does it cover and why is it stricter than the CNT Act?",
    askPromptHi:
      "SPT Act 1949 के तहत भूमि हस्तांतरण पर पूर्ण प्रतिबंध की व्याख्या करें। यह किन जिलों में लागू है और CNT Act से अधिक कठोर क्यों है?",
  },
  {
    id: 6,
    act: "SPT",
    title: "Mortgage Protection",
    titleHi: "बंधक सुरक्षा",
    description:
      "In Santhal Parganas, mortgaging your tribal land to a non-tribal is also restricted and typically void under the SPT Act. Moneylenders cannot take your land as collateral and claim ownership if you cannot repay.",
    descriptionHi:
      "संथाल परगना में आदिवासी भूमि को गैर-आदिवासी को बंधक रखना भी प्रतिबंधित और शून्य है। साहूकार भूमि को जमानत लेकर ऋण न चुकाने पर स्वामित्व का दावा नहीं कर सकते।",
    askPrompt:
      "What does the SPT Act say about mortgaging tribal land to non-tribals? Can a moneylender take ownership through a mortgage?",
    askPromptHi:
      "SPT Act आदिवासी भूमि को गैर-आदिवासियों को बंधक रखने के बारे में क्या कहता है? क्या साहूकार बंधक के माध्यम से स्वामित्व ले सकता है?",
  },
];
