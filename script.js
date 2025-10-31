// District names in 3 languages
const districtNames = {
  raigad:   {en: "Raigad",   mr: "रायगड",   hi: "रायगढ़"},
  pune:     {en: "Pune",     mr: "पुणे",     hi: "पुणे"},
  jalna:    {en: "Jalna",    mr: "जालना",    hi: "जालना"},
  parbhani: {en: "Parbhani", mr: "परभणी",   hi: "परभणी"},
  amravati: {en: "Amravati", mr: "अमरावती", hi: "अमरावती"},
  washim:   {en: "Washim",   mr: "वाशीम",   hi: "वाशीम"},
  dhule:    {en: "Dhule",    mr: "धुळे",     hi: "धुले"},
  sangli:   {en: "Sangli",   mr: "सांगली",   hi: "सांगली"},
  kolhapur: {en: "Kolhapur", mr: "कोल्हापूर", hi: "कोल्हापुर"},
  buldhana: {en: "Buldhana", mr: "बुलढाणा", hi: "बुलढाणा"},
  gondia:   {en: "Gondia",   mr: "गोंदिया",   hi: "गोंदिया"},
  palghar:  {en: "Palghar",  mr: "पालघर",    hi: "पालघर"},
  thane:    {en: "Thane",    mr: "ठाणे",      hi: "ठाणे"},
  akola:    {en: "Akola",    mr: "अकोला",     hi: "अकोला"},
  yavatmal: {en: "Yavatmal", mr: "यवतमाळ",  hi: "यवतमाल"},
  bhandara: {en: "Bhandara", mr: "भंडारा",   hi: "भंडारा"},
  chandrapur:   {en: "Chandrapur", mr: "चंद्रपूर", hi: "चंद्रपुर"},
  jalgaon:  {en: "Jalgaon",  mr: "जळगाव",   hi: "जलगांव"},
  beed:     {en: "Beed",     mr: "बीड",      hi: "बीड"},
  nashik:   {en: "Nashik",   mr: "नाशिक",    hi: "नाशिक"},
  nagpur:   {en: "Nagpur",   mr: "नागपूर",   hi: "नागपुर"},
  wardha:   {en: "Wardha",   mr: "वर्धा",    hi: "वर्धा"},
  latur:    {en: "Latur",    mr: "लातूर",    hi: "लातूर"},
  ratnagiri: {en: "Ratnagiri", mr: "रत्नागिरी", hi: "रत्नागिरी"},
  solapur:  {en: "Solapur",  mr: "सोलापूर",  hi: "सोलापुर"},
  osmanabad: {en: "Osmanabad", mr: "उस्मानाबाद", hi: "उस्मानाबाद"},
  hingoli:  {en: "Hingoli",  mr: "हिंगोली",   hi: "हिंगोली"},
  sindhudurg: {en: "Sindhudurg", mr: "सिंधुदुर्ग", hi: "सिंधुदुर्ग"},
  dharashiv: {en: "Dharashiv", mr: "धाराशिव", hi: "धाराशिव"},
  nanded:   {en: "Nanded",   mr: "नांदेड",    hi: "नांदेड"},
  gadchiroli: {en: "Gadchiroli", mr: "गडचिरोली", hi: "गडचिरोली"},
  satara:   {en: "Satara",   mr: "सातारा",    hi: "सातारा"},
  mumbai_city: {en: "Mumbai City", mr: "मुंबई शहर", hi: "मुंबई शहर"},
  mumbai_suburban: {en: "Mumbai Suburban", mr: "मुंबई उपनगर", hi: "मुंबई उपनगर"},
  aurangabad: {en: "Aurangabad", mr: "औरंगाबाद", hi: "औरंगाबाद"},
  panvel:   {en: "Panvel",   mr: "पनवेल",     hi: "पनवेल"}
};

// Language resources
const langStrings = {
  en: {
    language: "Choose your language:",
    title: "MGNREGA Maharashtra Districts Dashboard",
    desc: "This dashboard shows <b>district-wise MGNREGA data for Maharashtra</b> from <b>December 2024</b>, using official government open data.<br><em>Fields displayed:</em> Number of Beneficiaries, Funds Spent, and Works Completed.<br><small>Source: data.gov.in | Updated: December 2024</small>",
    districtLabel: "Choose your district:",
    showBtn: "Show Data",
    helpBtn: "Help",
    help: "<b>Instructions:</b><br />1. Select your district<br />2. Click 'Show Data'<br />3. View district information below",
    select: "Please select a district!",
    beneficiaries: "Beneficiaries this year",
    funds: "Funds Spent",
    works: "Works Completed",
    district: "District"
  },
  mr: {
    language: "तुमची भाषा निवडा:",
    title: "MGNREGA महाराष्ट्र जिल्हा डॅशबोर्ड",
    desc: "हा डॅशबोर्ड <b>महाराष्ट्रातील जिल्हानिहाय MGNREGA डेटा</b> दाखवतो, डिसेंबर २०२४ च्या सरकारी स्रोतावर आधारित.<br><em>फील्ड्स:</em> लाभार्थी संख्या, खर्च केलेली निधी, व पूर्ण कामे.<br><small>स्त्रोत: data.gov.in | अपडेट: डिसेंबर २०२४</small>",
    districtLabel: "तुमचा जिल्हा निवडा:",
    showBtn: "डेटा दाखवा",
    helpBtn: "मदत",
    help: "<b>सूचना:</b><br />१. जिल्हा निवडा<br />२. 'डेटा दाखवा' क्लिक करा<br />३. माहिती खाली पाहा",
    select: "कृपया जिल्हा निवडा!",
    beneficiaries: "लाभार्थी संख्या",
    funds: "खर्च केलेली निधी",
    works: "पूर्ण कामे",
    district: "जिल्हा"
  },
  hi: {
    language: "अपनी भाषा चुनें:",
    title: "MGNREGA महाराष्ट्र जिलों का डैशबोर्ड",
    desc: "यह डैशबोर्ड <b>महाराष्ट्र के जिला-वार MGNREGA डेटा</b> दिखाता है, दिसंबर 2024 की सरकारी जानकारी पर आधारित।<br><em>फील्ड्स:</em> लाभार्थी संख्या, खर्च की गई निधि, व पूरे कार्य।<br><small>स्रोत: data.gov.in | अपडेट: दिसंबर 2024</small>",
    districtLabel: "अपना जिला चुनें:",
    showBtn: "डेटा दिखाएँ",
    helpBtn: "सहायता",
    help: "<b>निर्देश:</b><br />1. अपना जिला चुनें<br />2. 'डेटा दिखाएँ' पर क्लिक करें<br />3. नीचे जानकारी देखें",
    select: "कृपया जिला चुनें!",
    beneficiaries: "लाभार्थी संख्या",
    funds: "खर्च की गई निधि",
    works: "पूरे कार्य",
    district: "जिला"
  }
};

// Example data structure for one district
const data = {
raigad:   {en: {beneficiaries: "16,017", funds: "₹940.44 Lakh", lastMonth: "Completed 1,478 works"}, mr: {beneficiaries: "१६,०१७", funds: "₹९४०.४४ लाख", lastMonth: "१,४७८ कामे पूर्ण"}, hi: {beneficiaries: "१६,०१७", funds: "₹९४०.४४ लाख", lastMonth: "1,478 कार्य पूरे हुए"}},
pune:     {en: {beneficiaries: "24,462", funds: "₹1,942.21 Lakh", lastMonth: "Completed 7,846 works"}, mr: {beneficiaries: "२४,४६२", funds: "₹१,९४२.२१ लाख", lastMonth: "७,८४६ कामे पूर्ण"}, hi: {beneficiaries: "२४,४६२", funds: "₹१,९४२.२१ लाख", lastMonth: "7,846 कार्य पूरे हुए"}},
jalna:    {en: {beneficiaries: "1,86,400", funds: "₹17,634.30 Lakh", lastMonth: "Completed 2,676 works"}, mr: {beneficiaries: "१,८६,४००", funds: "₹१७,६३४.३० लाख", lastMonth: "२,६७६ कामे पूर्ण"}, hi: {beneficiaries: "१,८६,४००", funds: "₹१७,६३४.३० लाख", lastMonth: "2,676 कार्य पूरे हुए"}},
parbhani: {en: {beneficiaries: "1,33,244", funds: "₹16,410.37 Lakh", lastMonth: "Completed 5,099 works"}, mr: {beneficiaries: "१,३३,२४४", funds: "₹१६,४१०.३७ लाख", lastMonth: "५,०९९ कामे पूर्ण"}, hi: {beneficiaries: "१,३३,२४४", funds: "₹१६,४१०.३७ लाख", lastMonth: "5,099 कार्य पूरे हुए"}},
amravati: {en: {beneficiaries: "1,97,605", funds: "₹33,451.46 Lakh", lastMonth: "Completed 13,893 works"}, mr: {beneficiaries: "१,९७,६०५", funds: "₹३३,४५१.४६ लाख", lastMonth: "१३,८९३ कामे पूर्ण"}, hi: {beneficiaries: "१,९७,६०५", funds: "₹३३,४५१.४६ लाख", lastMonth: "13,893 कार्य पूरे हुए"}},
washim:   {en: {beneficiaries: "94,512", funds: "₹8,279.62 Lakh", lastMonth: "Completed 2,808 works"}, mr: {beneficiaries: "९४,५१२", funds: "₹८,२७९.६२ लाख", lastMonth: "२,८०८ कामे पूर्ण"}, hi: {beneficiaries: "९४,५१२", funds: "₹८,२७९.६२ लाख", lastMonth: "2,808 कार्य पूरे हुए"}},
dhule:    {en: {beneficiaries: "78,633", funds: "₹6,607.63 Lakh", lastMonth: "Completed 4,793 works"}, mr: {beneficiaries: "७८,६३३", funds: "₹६,६०७.६३ लाख", lastMonth: "४,७९३ कामे पूर्ण"}, hi: {beneficiaries: "७८,६३३", funds: "₹६,६०७.६३ लाख", lastMonth: "4,793 कार्य पूरे हुए"}},
sangli:   {en: {beneficiaries: "25,459", funds: "₹2,322.91 Lakh", lastMonth: "Completed 3,682 works"}, mr: {beneficiaries: "२५,४५९", funds: "₹२,३२२.९१ लाख", lastMonth: "३,६८२ कामे पूर्ण"}, hi: {beneficiaries: "२५,४५९", funds: "₹२,३२२.९१ लाख", lastMonth: "3,682 कार्य पूरे हुए"}},
kolhapur: {en: {beneficiaries: "26,903", funds: "₹1,861.88 Lakh", lastMonth: "Completed 1,482 works"}, mr: {beneficiaries: "२६,९०३", funds: "₹१,८६१.८८ लाख", lastMonth: "१,४८२ कामे पूर्ण"}, hi: {beneficiaries: "२६,९०३", funds: "₹१,८६१.८८ लाख", lastMonth: "1,482 कार्य पूरे हुए"}},
buldhana: {en: {beneficiaries: "1,00,359", funds: "₹6,035.29 Lakh", lastMonth: "Completed 8,692 works"}, mr: {beneficiaries: "१,००,३५९", funds: "₹६,०३५.२९ लाख", lastMonth: "८,६९२ कामे पूर्ण"}, hi: {beneficiaries: "१,००,३५९", funds: "₹६,०३५.२९ लाख", lastMonth: "8,692 कार्य पूरे हुए"}},
gondia:   {en: {beneficiaries: "2,49,090", funds: "₹24,724.84 Lakh", lastMonth: "Completed 16,980 works"}, mr: {beneficiaries: "२,४९,०९०", funds: "₹२४,७२४.८४ लाख", lastMonth: "१६,९८० कामे पूर्ण"}, hi: {beneficiaries: "२,४९,०९०", funds: "₹२४,७२४.८४ लाख", lastMonth: "16,980 कार्य पूरे हुए"}},
palghar:  {en: {beneficiaries: "1,32,425", funds: "₹10,954.46 Lakh", lastMonth: "Completed 12,602 works"}, mr: {beneficiaries: "१,३२,४२५", funds: "₹१०,९५४.४६ लाख", lastMonth: "१२,६०२ कामे पूर्ण"}, hi: {beneficiaries: "१,३२,४२५", funds: "₹१०,९५४.४६ लाख", lastMonth: "12,602 कार्य पूरे हुए"}},
thane:    {en: {beneficiaries: "21,302", funds: "₹1,391.82 Lakh", lastMonth: "Completed 3,436 works"}, mr: {beneficiaries: "२१,३०२", funds: "₹१,३९१.८२ लाख", lastMonth: "३,४३६ कामे पूर्ण"}, hi: {beneficiaries: "२१,३०२", funds: "₹१,३९१.८२ लाख", lastMonth: "3,436 कार्य पूरे हुए"}},
akola:    {en: {beneficiaries: "67,734", funds: "₹5,113.88 Lakh", lastMonth: "Completed 6,145 works"}, mr: {beneficiaries: "६७,७३४", funds: "₹५,११३.८८ लाख", lastMonth: "६,१४५ कामे पूर्ण"}, hi: {beneficiaries: "६७,७३४", funds: "₹५,११३.८८ लाख", lastMonth: "6,145 कार्य पूरे हुए"}},
yavatmal: {en: {beneficiaries: "1,88,546", funds: "₹18,147.82 Lakh", lastMonth: "Completed 15,574 works"}, mr: {beneficiaries: "१,८८,५४६", funds: "₹१८,१४७.८२ लाख", lastMonth: "१५,५७४ कामे पूर्ण"}, hi: {beneficiaries: "१,८८,५४६", funds: "₹१८,१४७.८२ लाख", lastMonth: "15,574 कार्य पूरे हुए"}},
bhandara: {en: {beneficiaries: "2,15,556", funds: "₹12,974.96 Lakh", lastMonth: "Completed 11,228 works"}, mr: {beneficiaries: "२,१५,५५६", funds: "₹१२,९७४.९६ लाख", lastMonth: "११,२२८ कामे पूर्ण"}, hi: {beneficiaries: "२,१५,५५६", funds: "₹१२,९७४.९६ लाख", lastMonth: "11,228 कार्य पूरे हुए"}},
chandrapur:{en: {beneficiaries: "1,84,278", funds: "₹20,585.95 Lakh", lastMonth: "Completed 14,168 works"}, mr: {beneficiaries: "१,८४,२७८", funds: "₹२०,५८५.९५ लाख", lastMonth: "१४,१६८ कामे पूर्ण"}, hi: {beneficiaries: "१,८४,२७८", funds: "₹२०,५८५.९५ लाख", lastMonth: "14,168 कार्य पूरे हुए"}},
jalgaon:  {en: {beneficiaries: "85,575", funds: "₹7,903.08 Lakh", lastMonth: "Completed 6,810 works"}, mr: {beneficiaries: "८५,५७५", funds: "₹७,९०३.०८ लाख", lastMonth: "६,८१० कामे पूर्ण"}, hi: {beneficiaries: "८५,५७५", funds: "₹७,९०३.०८ लाख", lastMonth: "6,810 कार्य पूरे हुए"}},
beed:     {en: {beneficiaries: "3,00,142", funds: "₹33,330.93 Lakh", lastMonth: "Completed 2,920 works"}, mr: {beneficiaries: "३,००,१४२", funds: "₹३३,३३०.९३ लाख", lastMonth: "२,९२० कामे पूर्ण"}, hi: {beneficiaries: "३,००,१४२", funds: "₹३३,३३०.९३ लाख", lastMonth: "2,920 कार्य पूरे हुए"}},
nashik:   {en: {beneficiaries: "1,52,031", funds: "₹6,102.67 Lakh", lastMonth: "Completed 10,629 works"}, mr: {beneficiaries: "१,५२,०३१", funds: "₹६,१०२.६७ लाख", lastMonth: "१०,६२९ कामे पूर्ण"}, hi: {beneficiaries: "१,५२,०३१", funds: "₹६,१०२.६७ लाख", lastMonth: "10,629 कार्य पूरे हुए"}},
nagpur:   {en: {beneficiaries: "1,08,995", funds: "₹7,231.17 Lakh", lastMonth: "Completed 7,869 works"}, mr: {beneficiaries: "१,०८,९९५", funds: "₹७,२३१.१७ लाख", lastMonth: "७,८६९ कामे पूर्ण"}, hi: {beneficiaries: "१,०८,९९५", funds: "₹७,२३१.१७ लाख", lastMonth: "7,869 कार्य पूरे हुए"}},
wardha:   {en: {beneficiaries: "44,694", funds: "₹4,905.32 Lakh", lastMonth: "Completed 3,317 works"}, mr: {beneficiaries: "४४,६९४", funds: "₹४,९०५.३२ लाख", lastMonth: "३,३१७ कामे पूर्ण"}, hi: {beneficiaries: "४४,६९४", funds: "₹४,९०५.३२ लाख", lastMonth: "3,317 कार्य पूरे हुए"}},
latur:    {en: {beneficiaries: "1,30,415", funds: "₹20,252.89 Lakh", lastMonth: "Completed 8,469 works"}, mr: {beneficiaries: "१,३०,४१५", funds: "₹२०,२५२.८९ लाख", lastMonth: "८,४६९ कामे पूर्ण"}, hi: {beneficiaries: "१,३०,४१५", funds: "₹२०,२५२.८९ लाख", lastMonth: "8,469 कार्य पूरे हुए"}},
ratnagiri: {en: {beneficiaries: "1,30,696", funds: "₹9,456.70 Lakh", lastMonth: "Completed 9,410 works"}, mr: {beneficiaries: "१,३०,६९६", funds: "₹९,४५६.७० लाख", lastMonth: "९,४१० कामे पूर्ण"}, hi: {beneficiaries: "१,३०,६९६", funds: "₹९,४५६.७० लाख", lastMonth: "9,410 कार्य पूरे हुए"}},
solapur:  {en: {beneficiaries: "1,55,397", funds: "₹11,322.24 Lakh", lastMonth: "Completed 11,471 works"}, mr: {beneficiaries: "१,५५,३९७", funds: "₹११,३२२.२४ लाख", lastMonth: "११,४७१ कामे पूर्ण"}, hi: {beneficiaries: "१,५५,३९७", funds: "₹११,३२२.२४ लाख", lastMonth: "11,471 कार्य पूरे हुए"}},
osmanabad: {en: {beneficiaries: "1,16,813", funds: "₹12,187.51 Lakh", lastMonth: "Completed 7,518 works"}, mr: {beneficiaries: "१,१६,८१३", funds: "₹१२,१८७.५१ लाख", lastMonth: "७,५१८ कामे पूर्ण"}, hi: {beneficiaries: "१,१६,८१३", funds: "₹१२,१८७.५१ लाख", lastMonth: "7,518 कार्य पूरे हुए"}},
hingoli:  {en: {beneficiaries: "1,28,364", funds: "₹8,697.25 Lakh", lastMonth: "Completed 7,735 works"}, mr: {beneficiaries: "१,२८,३६४", funds: "₹८,६९७.२५ लाख", lastMonth: "७,७३५ कामे पूर्ण"}, hi: {beneficiaries: "१,२८,३६४", funds: "₹८,६९७.२५ लाख", lastMonth: "7,735 कार्य पूरे हुए"}},
sindhudurg: {en: {beneficiaries: "71,689", funds: "₹4,555.38 Lakh", lastMonth: "Completed 3,818 works"}, mr: {beneficiaries: "७१,६८९", funds: "₹४,५५५.३८ लाख", lastMonth: "३,८१८ कामे पूर्ण"}, hi: {beneficiaries: "७१,६८९", funds: "₹४,५५५.३८ लाख", lastMonth: "3,818 कार्य पूरे हुए"}},
dharashiv: {en: {beneficiaries: "89,567", funds: "₹7,581.61 Lakh", lastMonth: "Completed 8,310 works"}, mr: {beneficiaries: "८९,५६७", funds: "₹७,५८१.६१ लाख", lastMonth: "८,३१० कामे पूर्ण"}, hi: {beneficiaries: "८९,५६७", funds: "₹७,५८१.६१ लाख", lastMonth: "8,310 कार्य पूरे हुए"}},
nanded:   {en: {beneficiaries: "91,554", funds: "₹7,759.58 Lakh", lastMonth: "Completed 5,447 works"}, mr: {beneficiaries: "९१,५५४", funds: "₹७,७५९.५८ लाख", lastMonth: "५,४४७ कामे पूर्ण"}, hi: {beneficiaries: "९१,५५४", funds: "₹७,७५९.५८ लाख", lastMonth: "5,447 कार्य पूरे हुए"}},
gadchiroli: {en: {beneficiaries: "1,53,319", funds: "₹17,329.02 Lakh", lastMonth: "Completed 8,743 works"}, mr: {beneficiaries: "१,५३,३१९", funds: "₹१७,३२९.०२ लाख", lastMonth: "८,७४३ कामे पूर्ण"}, hi: {beneficiaries: "१,५३,३१९", funds: "₹१७,३२९.०२ लाख", lastMonth: "8,743 कार्य पूरे हुए"}},
satara:   {en: {beneficiaries: "89,536", funds: "₹8,997.46 Lakh", lastMonth: "Completed 5,944 works"}, mr: {beneficiaries: "८९,५३६", funds: "₹८,९९७.४६ लाख", lastMonth: "५,९४४ कामे पूर्ण"}, hi: {beneficiaries: "८९,५३६", funds: "₹८,९९७.४६ लाख", lastMonth: "5,944 कार्य पूरे हुए"}},
mumbai_city: {en: {beneficiaries: "73,215", funds: "₹4,873.14 Lakh", lastMonth: "Completed 7,697 works"}, mr: {beneficiaries: "७३,२१५", funds: "₹४,८७३.१४ लाख", lastMonth: "७,६९७ कामे पूर्ण"}, hi: {beneficiaries: "७३,२१५", funds: "₹४,८७३.१४ लाख", lastMonth: "7,697 कार्य पूरे हुए"}},
mumbai_suburban: {en: {beneficiaries: "49,278", funds: "₹3,542.38 Lakh", lastMonth: "Completed 3,263 works"}, mr: {beneficiaries: "४९,२७८", funds: "₹३,५४२.३८ लाख", lastMonth: "३,२६३ कामे पूर्ण"}, hi: {beneficiaries: "४९,२७८", funds: "₹३,५४२.३८ लाख", lastMonth: "3,263 कार्य पूरे हुए"}},
aurangabad: {en: {beneficiaries: "63,356", funds: "₹11,912.41 Lakh", lastMonth: "Completed 6,989 works"}, mr: {beneficiaries: "६३,३५६", funds: "₹११,९१२.४१ लाख", lastMonth: "६,९८९ कामे पूर्ण"}, hi: {beneficiaries: "६३,३५६", funds: "₹११,९१२.४१ लाख", lastMonth: "6,989 कार्य पूरे हुए"}},
panvel:   {en: {beneficiaries: "51,283", funds: "₹2,156.22 Lakh", lastMonth: "Completed 3,071 works"}, mr: {beneficiaries: "५१,२८३", funds: "₹२,१५६.२२ लाख", lastMonth: "३,०७१ कामे पूर्ण"}, hi: {beneficiaries: "५१,२८३", funds: "₹२,१५६.२२ लाख", lastMonth: "3,071 कार्य पूरे हुए"}}
};


function playHelpAudio() {
  const lang = document.getElementById("language").value;
  let audioId = "audioHelpEn";
  if (lang === "mr") audioId = "audioHelpMr";
  else if (lang === "hi") audioId = "audioHelpHi";
  const audioEl = document.getElementById(audioId);
  if (audioEl) audioEl.play();
}

function updateAudioLabel() {
  const lang = document.getElementById("language").value;
  let label = "Listen:";
  if (lang === "mr") label = "ऐका:";
  else if (lang === "hi") label = "सुनें:";
  document.getElementById("audioLabel").innerHTML = "<b>" + label + "</b>";
}

function switchLanguage() {
  const lang = document.getElementById("language").value;
  document.getElementById("title").innerHTML = langStrings[lang].title;
  document.getElementById("description").innerHTML = langStrings[lang].desc;
  document.getElementById("languageLabel").innerHTML = langStrings[lang].language;
  document.getElementById("districtLabel").innerHTML = langStrings[lang].districtLabel;
  document.getElementById("showBtn").innerHTML = langStrings[lang].showBtn;
  document.getElementById("helpBtn").innerHTML = langStrings[lang].helpBtn + " / " + langStrings["mr"].helpBtn + " / " + langStrings["hi"].helpBtn;
  document.getElementById("help").innerHTML = langStrings[lang].help;
  document.getElementById("result").innerHTML = "";
  document.getElementById("help").style.display = "none";
  updateAudioLabel();
}

function renderDistricts() {
  const lang = document.getElementById("language").value;
  const select = document.getElementById("district");
  select.innerHTML = `<option value="">-- ${langStrings[lang].districtLabel} --</option>`;
  Object.keys(districtNames).forEach(key => {
    select.innerHTML += `<option value="${key}">${districtNames[key][lang]} (${districtNames[key]["en"]})</option>`;
  });
}

function showData() {
  const lang = document.getElementById("language").value;
  const d = document.getElementById("district").value;
  const r = document.getElementById("result");
  if (!d || !data[d]) return r.innerHTML = `<span style="color:red;">${langStrings[lang].select}</span>`;
  r.innerHTML = `
    <b>${langStrings[lang].district}:</b> ${districtNames[d][lang]} (${districtNames[d]['en']})<br>
    <b>${langStrings[lang].beneficiaries}:</b> ${data[d][lang].beneficiaries}<br>
    <b>${langStrings[lang].funds}:</b> ${data[d][lang].funds}<br>
    <b>${langStrings[lang].works}:</b> ${data[d][lang].lastMonth}
  `;
}

function showHelp() {
  var help = document.getElementById("help");
  help.style.display = (help.style.display === "block") ? "none" : "block";
}

window.onload = () => {
  document.getElementById("language").value = "mr";
  switchLanguage();
  renderDistricts();
};
