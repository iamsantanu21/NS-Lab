{
  const A = ["Light", "Fan", "Door", "Gateway"], F = [...A, "air", "Gateway.ip"], G = [...F, "Phone", "Phone.ip"];
  window.LAB = {
    title: "Smart home",
    goal: "Connect a light, a fan and a door to the network, and control them with a phone.",
    example: "You come home with full bags. The door opens, and the light goes on by itself.",
    need: "One Home Gateway, a light, a ceiling fan, a door and a smartphone",
    file: "81-smart-home.pkt", audio: true, z: .74,
    nodes: { Gateway: { x: 350, y: 106, kind: "modem", ip: "192.168.25.1" }, Phone: { x: 590, y: 106, kind: "phone", ip: "192.168.25.106" }, Light: { x: 130, y: 192, kind: "thing", ip: "DHCP" }, Fan: { x: 350, y: 192, kind: "thing", ip: "DHCP" }, Door: { x: 570, y: 192, kind: "thing", ip: "DHCP" } },
    links: [["Light", "Gateway", "air"], ["Fan", "Gateway", "air"], ["Door", "Gateway", "air"], ["Gateway", "Phone", "air"]],
    idea: [
      { t: "Why do we need this?", say: "At home there are many switches, and each one must be pressed by hand. You lie in bed and think: did I turn off the light in the kitchen? Did I lock the door? You have to get up and look. It would be nice to see everything on your phone.", w: ["Is the light off?", "Is the door locked?", "Everything on the phone"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 6 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 9 }, { k: "row", x: 110, y: 290, t: 2, at: 13 }] },
      { t: "A helper at home", say: "Think of a helper who stands in the hall. The lamp, the fan and the door all tell the helper how they are. You call the helper and ask: turn on the light, please. And you can give a fixed order: always when the door opens, turn on the light.", w: ["Home", "Helper", "You"],
        draw: [{ k: "house", x: 130, y: 210, t: 0, at: 1 }, { k: "part", x: 330, y: 220, w: 140, h: 70, t: 1, key: true, at: 2 }, { k: "phone", x: 530, y: 200, t: 2, at: 9 }, { k: "go", x: 500, y: 130, x2: 330, y2: 160, icon: "letter", at: 11 }] },
      { t: "The Internet of Things", say: "Things with a small computer and Wi-Fi inside are called the Internet of Things, in short IoT. The helper is the home gateway. It is a Wi-Fi box and a small server in one. Every thing registers there. After that the gateway knows all things and can give them orders.", w: ["Thing: light, fan, door", "Gateway: Wi-Fi and server", "Phone: remote control"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "If this, then that", say: "The most useful part is a rule. A rule has two halves. If something happens, then do something. If the door opens, then turn on the light. Nobody has to press anything. The gateway watches and works for you, day and night.", w: ["If: the door opens", "Then: the light goes on"],
        draw: [{ k: "part", x: 320, y: 130, w: 420, h: 70, t: 0, at: 4 }, { k: "line", x: 320, y: 170, x2: 320, y2: 240, at: 7 }, { k: "part", x: 320, y: 275, w: 420, h: 70, t: 1, key: true, at: 8 }] },
      { t: "Our plan", say: "We place three things and a gateway. We register every thing at the gateway. Then we switch them with the phone. At the end we write two rules: one for coming home and one for leaving.", w: ["Three things, one gateway", "Register them", "Switch by phone", "Two rules"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 9 }] }
    ],
    steps: [
      { t: "The devices of the house", img: "01-placed", hi: [40, 184, 300, 360], show: A, do: ["Network Devices, Wireless Devices: Home Gateway (DLC100).", "End Devices, Home: Light, Ceiling Fan and Door.", "End Devices: one Smartphone."], why: "No cable is needed. The things look for the Wi-Fi of the gateway by themselves." },
      { t: "Name and register a thing", img: "02-register", hi: [584, 516, 454, 112], show: F, do: ["Click the fan, then Config, Settings.", "Display Name: Fan", "IoT Server: choose Home Gateway.", "Do the same with Light and Door."], why: "The name helps later in the rules. With Home Gateway the fan says to the gateway: here I am, you may control me.",
        flow: [["Fan", "Gateway", "IoT", "I am a fan. Please write me down.", "req", ["Fan", "Gateway", "Fan: Off, Low, High"]], ["Gateway", "Fan", "IoT", "Welcome. You are on my list.", "rep", ["Gateway", "Fan", "Registered"]]] },
      { t: "The phone joins", img: "03-phone", hi: [562, 194, 512, 26], show: G, do: ["Smartphone0, Config, Wireless0.", "SSID: HomeGateway"], why: "The phone must be in the same Wi-Fi. It gets its address 192.168.25.106 from the gateway." },
      { t: "Log in to the gateway", img: "04-login", hi: [586, 120, 316, 96], show: G, do: ["Smartphone0, Desktop, IoT Monitor.", "Server 192.168.25.1, user admin, password admin.", "Login."], why: "These are the factory values. At home change this password first of all. Everybody in the world knows admin and admin." },
      { t: "All things on one page", img: "05-list", hi: [416, 142, 660, 284], show: G, do: ["Open Fan, Light and Door with the small arrow."], why: "The phone shows what each thing can do. The fan knows Off, Low and High. The door knows Lock and Unlock. Dark blue is the value of now." },
      { t: "Switch from the sofa", img: "06-control", hi: [160, 186, 72, 90], show: G, do: ["Fan: click High.", "Door: click Lock."], why: "The fan turns, and the small light at the door becomes red. Nobody stood up.",
        flow: [["Phone", "Gateway", "IoT", "Fan on High, please.", "req", ["Phone", "Gateway", "Fan: High"]], ["Gateway", "Fan", "IoT", "Turn fast.", "req", ["Gateway", "Fan", "High"]]] },
      { t: "The first rule", img: "07-rule", hi: [450, 260, 590, 98], show: G, do: ["Click Conditions, then Add.", "Name: Welcome", "If: Door, Open, is true.", "Then set: Light, Status, to On. OK."], why: "Above stands the question, below stands the answer. This is the whole secret of a smart home." },
      { t: "The rule is saved", img: "08-saved", hi: [414, 142, 662, 50], show: G, do: ["Unlock the door again on the first page."], why: "Yes means the rule is working. The gateway keeps it. The phone may now even be off." },
      { t: "The door opens", img: "09-open", hi: [44, 186, 290, 112], show: G, do: ["Hold the ALT key and click the door."], why: "The door stands open and the light is bright. ALT and click means: use the real thing with your hand.",
        flow: [["Door", "Gateway", "IoT", "I am open now.", "req", ["Door", "Gateway", "Open: true"]], ["Gateway", "Light", "IoT", "My rule says: go on.", "req", ["Gateway", "Light", "On"]]] },
      { t: "The light stays on", img: "10-stays", hi: [416, 228, 660, 74], show: G, do: ["Close the door again with ALT and click.", "Look at the phone."], why: "The door is closed, but the light still burns. We gave an order for on, but no order for off. A rule does only what it says." },
      { t: "The rule for leaving", img: "11-goodbye", hi: [450, 260, 590, 116], show: G, do: ["Conditions, Add. Name: Goodbye", "If: Door, Lock, is Lock.", "Then set: Light to Off. Plus Action: Fan to Off. OK."], why: "One rule can do several things at once. Whoever locks the door is leaving, so nobody needs light and fan." },
      { t: "Lock, and all is quiet", img: "12-locked", hi: [48, 186, 290, 112], show: G, do: ["On the phone: Door, Lock.", "Save the file."], why: "The door shows red, the fan stands still, the light goes off. One click, three jobs.",
        flow: [["Door", "Gateway", "IoT", "I am locked.", "req", ["Door", "Gateway", "Lock"]], ["Gateway", ["Light", "Fan"], "IoT", "Nobody is at home. Go off.", "req", ["Gateway", "Light", "Off"]]] }
    ],
    fix: [["A thing is not on the list of the phone", "Config, Settings: is Home Gateway chosen as IoT Server? None is the default."], ["The phone does not reach the gateway", "Check the SSID of the phone. It must be HomeGateway, in exactly this spelling."], ["The rule does nothing", "Look for Yes under Enabled. And a rule works only when a value changes, so open the door again."], ["The door does not open with a click", "Hold the ALT key while you click. If the door is locked, unlock it first."]],
    quiz: ["You want the fan to run only when somebody is at home. Which rule do you need?", "If the door is unlocked, then set the fan to Low. The rule for off already exists: if the door is locked, then the fan goes off. You always need two rules, one for on and one for off."],
    test: [
      { q: "What is IoT?", o: ["Things with a small computer and a network", "A new kind of cable", "A game for the phone"], a: 0, w: "Light, fan and door talk over the network." },
      { q: "What does the home gateway do?", o: ["It only makes light", "It is Wi-Fi and server for the things", "It prints pictures"], a: 1, w: "Every thing registers there." },
      { q: "Which two halves does a rule have?", o: ["If and then", "Day and night", "Red and green"], a: 0, w: "If the door opens, then the light goes on." },
      { q: "Why did the light stay on when the door was closed?", o: ["The lamp was broken", "No rule said that it should go off", "The phone was off"], a: 1, w: "A rule does only what it says." },
      { q: "What should you do first with admin and admin?", o: ["Change the password", "Write it on the door", "Nothing"], a: 0, w: "Everybody knows the factory password." }
    ],
    ask: [
      ["What is an IoT gateway?", "It joins the small things to the home network and the internet. Often it also translates between different radio types such as Zigbee and Wi-Fi, stores rules and collects data."],
      ["What is the difference between a sensor and an actuator?", "A sensor measures and reports, such as a door contact or a thermometer. An actuator does something, such as a lamp, a motor or a lock. Many things are both."],
      ["What are the biggest security problems of smart homes?", "Factory passwords, missing updates and open Wi-Fi. A hacked camera or lamp can be a way into the whole network. An own network for the things helps."],
      ["Why should the rules be in the gateway and not only in the cloud?", "Then they also work without internet, they react faster, and fewer private data leave the house."],
      ["Which protocols are common for IoT?", "MQTT and CoAP for messages, HTTP for simple interfaces. For the radio Wi-Fi, Bluetooth Low Energy, Zigbee, Z-Wave and Thread."],
      ["Why does a smart thing get its address by DHCP?", "There may be dozens of things, and nobody wants to type an address into a lamp. The gateway gives the addresses and knows who has which one."]
    ],
    hi: {
      title: "Smart home", goal: "बत्ती, पंखा और दरवाज़ा नेटवर्क से जोड़ें और उन्हें phone से चलाएँ।",
      example: "आप भरे थैलों के साथ घर आते हैं। दरवाज़ा खुलता है और बत्ती ख़ुद जल जाती है।", need: "एक Home Gateway, एक बत्ती, एक पंखा, एक दरवाज़ा और एक smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "घर में बहुत-से switch होते हैं, और हर एक हाथ से दबाना पड़ता है। आप बिस्तर पर लेटे हैं और सोचते हैं: रसोई की बत्ती बंद की थी? दरवाज़े पर ताला लगाया था? उठकर देखना पड़ता है। अच्छा होता अगर सब कुछ phone पर दिखता।", w: ["बत्ती बंद है?", "ताला लगा है?", "सब कुछ phone पर"] },
        { t: "घर का सहायक", say: "एक सहायक सोचिए जो घर के बीच में खड़ा है। बत्ती, पंखा और दरवाज़ा, सब उसे अपना हाल बताते हैं। आप सहायक से कहते हैं: बत्ती जला दीजिए। और आप पक्का आदेश भी दे सकते हैं: जब भी दरवाज़ा खुले, बत्ती जला देना।", w: ["घर", "सहायक", "आप"] },
        { t: "Internet of Things", say: "जिन चीज़ों के अंदर छोटा computer और Wi-Fi होता है, उन्हें Internet of Things कहते हैं, छोटा नाम IoT। हमारा सहायक home gateway है। वह Wi-Fi डिब्बा और छोटा server, दोनों है। हर चीज़ वहाँ अपना नाम लिखवाती है। फिर gateway सबको जानता है और आदेश दे सकता है।", w: ["चीज़: बत्ती, पंखा, दरवाज़ा", "Gateway: Wi-Fi और server", "Phone: remote control"] },
        { t: "अगर यह, तो वह", say: "सबसे काम की चीज़ है नियम। नियम के दो हिस्से होते हैं। अगर कुछ हो, तो कुछ करो। अगर दरवाज़ा खुले, तो बत्ती जलाओ। किसी को कुछ दबाना नहीं पड़ता। Gateway देखता रहता है और दिन-रात आपके लिए काम करता है।", w: ["अगर: दरवाज़ा खुले", "तो: बत्ती जले"] },
        { t: "हमारी योजना", say: "हम तीन चीज़ें और एक gateway रखते हैं। हर चीज़ को gateway में दर्ज करते हैं। फिर उन्हें phone से चलाते हैं। आख़िर में दो नियम लिखते हैं: एक घर आने का और एक घर से जाने का।", w: ["तीन चीज़ें, एक gateway", "दर्ज करें", "Phone से चलाएँ", "दो नियम"] }
      ],
      steps: [
        { t: "घर के डिवाइस", do: ["Network Devices, Wireless Devices: Home Gateway (DLC100)।", "End Devices, Home: Light, Ceiling Fan और Door।", "End Devices: एक Smartphone।"], why: "किसी केबल की ज़रूरत नहीं। चीज़ें gateway का Wi-Fi ख़ुद ढूँढ लेती हैं।" },
        { t: "चीज़ को नाम दें और दर्ज करें", do: ["पंखे पर क्लिक करें, फिर Config, Settings।", "Display Name: Fan", "IoT Server: Home Gateway चुनें।", "Light और Door में भी यही करें।"], why: "नाम आगे नियम लिखते समय काम आता है। Home Gateway चुनने पर पंखा gateway से कहता है: मैं यहाँ हूँ, आप मुझे चला सकते हैं।", say: ["मैं पंखा हूँ। मुझे लिख लीजिए।", "स्वागत है। आप मेरी सूची में हैं।"] },
        { t: "Phone जुड़ता है", do: ["Smartphone0, Config, Wireless0।", "SSID: HomeGateway"], why: "Phone उसी Wi-Fi में होना चाहिए। उसे अपना पता 192.168.25.106 gateway से मिलता है।" },
        { t: "Gateway में login करें", do: ["Smartphone0, Desktop, IoT Monitor।", "Server 192.168.25.1, user admin, password admin।", "Login।"], why: "ये factory वाले मान हैं। घर पर सबसे पहले यही पासवर्ड बदलें। admin और admin दुनिया में सबको पता है।" },
        { t: "सारी चीज़ें एक पेज पर", do: ["छोटे तीर से Fan, Light और Door खोलें।"], why: "Phone दिखाता है कि कौन-सी चीज़ क्या कर सकती है। पंखा Off, Low और High जानता है। दरवाज़ा Lock और Unlock जानता है। गहरा नीला मतलब अभी यही चालू है।" },
        { t: "सोफ़े से चलाएँ", do: ["Fan: High पर क्लिक करें।", "Door: Lock पर क्लिक करें।"], why: "पंखा घूमता है और दरवाज़े की छोटी बत्ती लाल हो जाती है। किसी को उठना नहीं पड़ा।", say: ["पंखा High पर, कृपया।", "तेज़ घूमो।"] },
        { t: "पहला नियम", do: ["Conditions पर क्लिक करें, फिर Add।", "Name: Welcome", "If: Door, Open, is true।", "Then set: Light, Status, to On। OK।"], why: "ऊपर सवाल है, नीचे जवाब। Smart home का पूरा राज़ यही है।" },
        { t: "नियम सेव हो गया", do: ["पहले पेज पर दरवाज़ा फिर Unlock करें।"], why: "Yes का मतलब है कि नियम काम कर रहा है। नियम gateway के पास रहता है। Phone अब बंद भी हो सकता है।" },
        { t: "दरवाज़ा खुलता है", do: ["ALT दबाए रखें और दरवाज़े पर क्लिक करें।"], why: "दरवाज़ा खुला है और बत्ती जल रही है। ALT के साथ क्लिक का मतलब है: असली चीज़ को हाथ से चलाना।", say: ["मैं अब खुला हूँ।", "मेरा नियम कहता है: जल जाओ।"] },
        { t: "बत्ती जलती रहती है", do: ["ALT और क्लिक से दरवाज़ा फिर बंद करें।", "Phone पर देखें।"], why: "दरवाज़ा बंद है, पर बत्ती अब भी जल रही है। हमने जलाने का आदेश दिया, बुझाने का नहीं। नियम सिर्फ़ वही करता है जो उसमें लिखा है।" },
        { t: "घर से जाने का नियम", do: ["Conditions, Add। Name: Goodbye", "If: Door, Lock, is Lock।", "Then set: Light to Off। Plus Action: Fan to Off। OK।"], why: "एक नियम कई काम एक साथ कर सकता है। जो ताला लगाता है वह जा रहा है, इसलिए बत्ती और पंखा किसी को नहीं चाहिए।" },
        { t: "ताला लगाया, सब शांत", do: ["Phone पर: Door, Lock।", "फ़ाइल सेव करें।"], why: "दरवाज़ा लाल दिखता है, पंखा रुक जाता है, बत्ती बुझ जाती है। एक क्लिक, तीन काम।", say: ["मुझ पर ताला लगा है।", "घर पर कोई नहीं। बंद हो जाओ।"] }
      ],
      fix: [["कोई चीज़ phone की सूची में नहीं है", "Config, Settings देखें: IoT Server में Home Gateway चुना है? शुरू में None रहता है।"], ["Phone gateway तक नहीं पहुँचता", "Phone का SSID देखें। वह ठीक HomeGateway लिखा होना चाहिए।"], ["नियम कुछ नहीं करता", "Enabled के नीचे Yes देखें। और नियम सिर्फ़ मान बदलने पर चलता है, इसलिए दरवाज़ा फिर खोलें।"], ["क्लिक से दरवाज़ा नहीं खुलता", "क्लिक करते समय ALT दबाए रखें। ताला लगा हो, तो पहले खोलें।"]],
      quiz: ["आप चाहते हैं कि पंखा सिर्फ़ तब चले जब कोई घर पर हो। कौन-सा नियम चाहिए?", "अगर दरवाज़ा Unlock है, तो पंखा Low पर करो। बंद करने का नियम पहले से है: अगर दरवाज़ा Lock है, तो पंखा बंद। हमेशा दो नियम चाहिए, एक चालू करने का और एक बंद करने का।"],
      test: [
        { q: "IoT क्या है?", o: ["छोटे computer और नेटवर्क वाली चीज़ें", "नई तरह की केबल", "Phone का एक खेल"], w: "बत्ती, पंखा और दरवाज़ा नेटवर्क पर बात करते हैं।" },
        { q: "Home gateway क्या करता है?", o: ["सिर्फ़ रोशनी देता है", "चीज़ों के लिए Wi-Fi और server है", "तस्वीरें छापता है"], w: "हर चीज़ वहाँ दर्ज होती है।" },
        { q: "नियम के दो हिस्से कौन-से हैं?", o: ["अगर और तो", "दिन और रात", "लाल और हरा"], w: "अगर दरवाज़ा खुले, तो बत्ती जले।" },
        { q: "दरवाज़ा बंद होने पर बत्ती क्यों जलती रही?", o: ["बत्ती ख़राब थी", "किसी नियम ने बुझाने को नहीं कहा", "Phone बंद था"], w: "नियम सिर्फ़ वही करता है जो उसमें लिखा है।" },
        { q: "admin और admin के साथ सबसे पहले क्या करें?", o: ["पासवर्ड बदलें", "दरवाज़े पर लिख दें", "कुछ नहीं"], w: "Factory वाला पासवर्ड सबको पता है।" }
      ],
      ask: [
        ["IoT gateway क्या है?", "वह छोटी चीज़ों को घर के नेटवर्क और internet से जोड़ता है। अक्सर वह Zigbee और Wi-Fi जैसे अलग radio के बीच अनुवाद भी करता है, नियम रखता है और data इकट्ठा करता है।"],
        ["Sensor और actuator में क्या फ़र्क़ है?", "Sensor नापता और बताता है, जैसे दरवाज़े का contact या thermometer। Actuator कुछ करता है, जैसे बत्ती, motor या ताला। कई चीज़ें दोनों होती हैं।"],
        ["Smart home की सबसे बड़ी सुरक्षा समस्याएँ क्या हैं?", "Factory के पासवर्ड, update न होना और खुला Wi-Fi। Hack हुआ camera या बत्ती पूरे नेटवर्क का रास्ता बन सकता है। चीज़ों के लिए अलग नेटवर्क मदद करता है।"],
        ["नियम सिर्फ़ cloud में नहीं, gateway में क्यों होने चाहिए?", "तब वे internet के बिना भी चलते हैं, जल्दी जवाब देते हैं, और कम निजी data घर से बाहर जाता है।"],
        ["IoT में कौन-से protocol आम हैं?", "संदेशों के लिए MQTT और CoAP, आसान interface के लिए HTTP। Radio के लिए Wi-Fi, Bluetooth Low Energy, Zigbee, Z-Wave और Thread।"],
        ["Smart चीज़ को पता DHCP से क्यों मिलता है?", "चीज़ें दर्जनों हो सकती हैं, और बत्ती में पता कोई नहीं लिखना चाहता। Gateway पते बाँटता है और जानता है कि किसके पास कौन-सा है।"]
      ]
    },
    bn: {
      title: "Smart home", goal: "আলো, পাখা আর দরজা নেটওয়ার্কে জুড়ুন, আর phone দিয়ে চালান।",
      example: "আপনি ভরা ব্যাগ হাতে বাড়ি ফিরলেন। দরজা খোলে, আর আলো নিজেই জ্বলে ওঠে।", need: "একটি Home Gateway, একটি আলো, একটি পাখা, একটি দরজা আর একটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "বাড়িতে অনেক switch থাকে, আর প্রতিটি হাতে টিপতে হয়। আপনি বিছানায় শুয়ে ভাবছেন: রান্নাঘরের আলো নিভিয়েছি? দরজায় তালা দিয়েছি? উঠে গিয়ে দেখতে হয়। সবকিছু phone-এ দেখা গেলে ভালো হতো।", w: ["আলো কি নেভানো?", "তালা কি দেওয়া?", "সবকিছু phone-এ"] },
        { t: "বাড়ির সহকারী", say: "একজন সহকারীর কথা ভাবুন, যিনি বাড়ির মাঝখানে দাঁড়িয়ে। আলো, পাখা আর দরজা সবাই তাঁকে নিজের অবস্থা জানায়। আপনি সহকারীকে বলেন: আলোটা জ্বালিয়ে দিন। আর পাকা আদেশও দিতে পারেন: যখনই দরজা খুলবে, আলো জ্বালাবেন।", w: ["বাড়ি", "সহকারী", "আপনি"] },
        { t: "Internet of Things", say: "যেসব জিনিসের ভেতরে ছোট computer আর Wi-Fi থাকে, সেগুলিকে বলে Internet of Things, ছোট করে IoT। আমাদের সহকারী হলো home gateway। এটি একই সঙ্গে Wi-Fi বাক্স আর ছোট server। প্রতিটি জিনিস সেখানে নাম লেখায়। তারপর gateway সবাইকে চেনে আর আদেশ দিতে পারে।", w: ["জিনিস: আলো, পাখা, দরজা", "Gateway: Wi-Fi আর server", "Phone: remote control"] },
        { t: "যদি এটি, তবে ওটি", say: "সবচেয়ে কাজের জিনিস হলো নিয়ম। নিয়মের দুটি ভাগ। যদি কিছু ঘটে, তবে কিছু করো। যদি দরজা খোলে, তবে আলো জ্বালাও। কাউকে কিছু টিপতে হয় না। Gateway নজর রাখে আর দিনরাত আপনার হয়ে কাজ করে।", w: ["যদি: দরজা খোলে", "তবে: আলো জ্বলে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা তিনটি জিনিস আর একটি gateway রাখি। প্রতিটি জিনিস gateway-তে নথিভুক্ত করি। তারপর phone দিয়ে চালাই। শেষে দুটি নিয়ম লিখি: একটি বাড়ি ফেরার, একটি বাড়ি থেকে বেরোনোর।", w: ["তিনটি জিনিস, একটি gateway", "নথিভুক্ত করুন", "Phone দিয়ে চালান", "দুটি নিয়ম"] }
      ],
      steps: [
        { t: "বাড়ির ডিভাইসগুলি", do: ["Network Devices, Wireless Devices: Home Gateway (DLC100)।", "End Devices, Home: Light, Ceiling Fan আর Door।", "End Devices: একটি Smartphone।"], why: "কোনো কেবল লাগে না। জিনিসগুলি নিজেরাই gateway-এর Wi-Fi খুঁজে নেয়।" },
        { t: "জিনিসের নাম দিন আর নথিভুক্ত করুন", do: ["পাখায় ক্লিক করুন, তারপর Config, Settings।", "Display Name: Fan", "IoT Server: Home Gateway বাছুন।", "Light আর Door-এও একই কাজ করুন।"], why: "নামটি পরে নিয়ম লিখতে কাজে লাগে। Home Gateway বাছলে পাখা gateway-কে বলে: আমি এখানে, আপনি আমাকে চালাতে পারেন।", say: ["আমি একটি পাখা। আমাকে লিখে নিন।", "স্বাগতম। আপনি আমার তালিকায় আছেন।"] },
        { t: "Phone যোগ দেয়", do: ["Smartphone0, Config, Wireless0।", "SSID: HomeGateway"], why: "Phone-কে একই Wi-Fi-তে থাকতে হবে। এটি নিজের ঠিকানা 192.168.25.106 gateway থেকে পায়।" },
        { t: "Gateway-তে login করুন", do: ["Smartphone0, Desktop, IoT Monitor।", "Server 192.168.25.1, user admin, password admin।", "Login।"], why: "এগুলি কারখানার মান। বাড়িতে সবার আগে এই পাসওয়ার্ডটি বদলান। admin আর admin দুনিয়ার সবাই জানে।" },
        { t: "সব জিনিস এক পাতায়", do: ["ছোট তিরচিহ্ন দিয়ে Fan, Light আর Door খুলুন।"], why: "Phone দেখায় কোন জিনিস কী করতে পারে। পাখা জানে Off, Low আর High। দরজা জানে Lock আর Unlock। গাঢ় নীল মানে এখন এটিই চালু।" },
        { t: "সোফা থেকে চালান", do: ["Fan: High-এ ক্লিক করুন।", "Door: Lock-এ ক্লিক করুন।"], why: "পাখা ঘোরে, আর দরজার ছোট আলোটি লাল হয়। কাউকে উঠতে হলো না।", say: ["পাখা High-এ, দয়া করে।", "জোরে ঘোরো।"] },
        { t: "প্রথম নিয়ম", do: ["Conditions-এ ক্লিক করুন, তারপর Add।", "Name: Welcome", "If: Door, Open, is true।", "Then set: Light, Status, to On। OK।"], why: "উপরে প্রশ্ন, নিচে উত্তর। Smart home-এর পুরো রহস্য এটুকুই।" },
        { t: "নিয়ম সেভ হলো", do: ["প্রথম পাতায় দরজা আবার Unlock করুন।"], why: "Yes মানে নিয়মটি কাজ করছে। নিয়ম থাকে gateway-এর কাছে। Phone এখন বন্ধও থাকতে পারে।" },
        { t: "দরজা খোলে", do: ["ALT চেপে ধরে দরজায় ক্লিক করুন।"], why: "দরজা খোলা আর আলো জ্বলছে। ALT সহ ক্লিক মানে: আসল জিনিসটি হাতে চালানো।", say: ["আমি এখন খোলা।", "আমার নিয়ম বলে: জ্বলে ওঠো।"] },
        { t: "আলো জ্বলেই থাকে", do: ["ALT আর ক্লিক দিয়ে দরজা আবার বন্ধ করুন।", "Phone-এ দেখুন।"], why: "দরজা বন্ধ, কিন্তু আলো এখনও জ্বলছে। আমরা জ্বালানোর আদেশ দিয়েছি, নেভানোর নয়। নিয়মে যা লেখা, সে শুধু তা-ই করে।" },
        { t: "বেরোনোর নিয়ম", do: ["Conditions, Add। Name: Goodbye", "If: Door, Lock, is Lock।", "Then set: Light to Off। Plus Action: Fan to Off। OK।"], why: "একটি নিয়ম একসঙ্গে অনেক কাজ করতে পারে। যিনি তালা দেন তিনি বেরিয়ে যাচ্ছেন, তাই আলো আর পাখা কারও লাগে না।" },
        { t: "তালা দিন, সব শান্ত", do: ["Phone-এ: Door, Lock।", "ফাইল সেভ করুন।"], why: "দরজা লাল দেখায়, পাখা থামে, আলো নেভে। এক ক্লিক, তিনটি কাজ।", say: ["আমি তালাবন্ধ।", "বাড়িতে কেউ নেই। বন্ধ হও।"] }
      ],
      fix: [["কোনো জিনিস phone-এর তালিকায় নেই", "Config, Settings দেখুন: IoT Server হিসেবে Home Gateway বাছা আছে? শুরুতে None থাকে।"], ["Phone gateway পর্যন্ত পৌঁছায় না", "Phone-এর SSID দেখুন। ঠিক HomeGateway বানানেই থাকতে হবে।"], ["নিয়ম কিছু করে না", "Enabled-এর নিচে Yes দেখুন। আর নিয়ম শুধু মান বদলালে চলে, তাই দরজা আবার খুলুন।"], ["ক্লিকে দরজা খোলে না", "ক্লিক করার সময় ALT চেপে ধরুন। তালা থাকলে আগে খুলুন।"]],
      quiz: ["আপনি চান বাড়িতে কেউ থাকলেই পাখা চলুক। কোন নিয়ম লাগবে?", "যদি দরজা Unlock হয়, তবে পাখা Low করো। বন্ধ করার নিয়ম আগেই আছে: দরজা Lock হলে পাখা বন্ধ। সবসময় দুটি নিয়ম লাগে, একটি চালু করার, একটি বন্ধ করার।"],
      test: [
        { q: "IoT কী?", o: ["ছোট computer আর নেটওয়ার্ক সহ জিনিস", "নতুন ধরনের কেবল", "Phone-এর একটি খেলা"], w: "আলো, পাখা আর দরজা নেটওয়ার্কে কথা বলে।" },
        { q: "Home gateway কী করে?", o: ["শুধু আলো দেয়", "জিনিসগুলির Wi-Fi আর server", "ছবি ছাপে"], w: "প্রতিটি জিনিস সেখানে নাম লেখায়।" },
        { q: "নিয়মের দুটি ভাগ কী কী?", o: ["যদি আর তবে", "দিন আর রাত", "লাল আর সবুজ"], w: "যদি দরজা খোলে, তবে আলো জ্বলে।" },
        { q: "দরজা বন্ধ হলেও আলো জ্বলে রইল কেন?", o: ["আলো খারাপ ছিল", "কোনো নিয়ম নেভাতে বলেনি", "Phone বন্ধ ছিল"], w: "নিয়মে যা লেখা, সে শুধু তা-ই করে।" },
        { q: "admin আর admin নিয়ে সবার আগে কী করবেন?", o: ["পাসওয়ার্ড বদলাবেন", "দরজায় লিখে রাখবেন", "কিছু না"], w: "কারখানার পাসওয়ার্ড সবাই জানে।" }
      ],
      ask: [
        ["IoT gateway কী?", "এটি ছোট জিনিসগুলিকে বাড়ির নেটওয়ার্ক আর internet-এ জোড়ে। প্রায়ই এটি Zigbee আর Wi-Fi-এর মতো আলাদা radio-র মাঝে অনুবাদও করে, নিয়ম রাখে আর data জমায়।"],
        ["Sensor আর actuator-এর তফাত কী?", "Sensor মাপে আর জানায়, যেমন দরজার contact বা thermometer। Actuator কিছু করে, যেমন আলো, motor বা তালা। অনেক জিনিস দুটোই।"],
        ["Smart home-এর সবচেয়ে বড় নিরাপত্তা সমস্যা কী?", "কারখানার পাসওয়ার্ড, update না হওয়া আর খোলা Wi-Fi। Hack হওয়া camera বা আলো পুরো নেটওয়ার্কে ঢোকার পথ হতে পারে। জিনিসগুলির আলাদা নেটওয়ার্ক সাহায্য করে।"],
        ["নিয়ম শুধু cloud-এ নয়, gateway-তে থাকা উচিত কেন?", "তাহলে internet ছাড়াও চলে, তাড়াতাড়ি সাড়া দেয়, আর কম ব্যক্তিগত data বাড়ির বাইরে যায়।"],
        ["IoT-তে কোন protocol বেশি চলে?", "বার্তার জন্য MQTT আর CoAP, সহজ interface-এর জন্য HTTP। Radio-র জন্য Wi-Fi, Bluetooth Low Energy, Zigbee, Z-Wave আর Thread।"],
        ["Smart জিনিস DHCP থেকে ঠিকানা পায় কেন?", "জিনিস ডজন ডজন হতে পারে, আর আলোয় ঠিকানা লিখতে কেউ চায় না। Gateway ঠিকানা দেয় আর জানে কার কাছে কোনটি আছে।"]
      ]
    }
  };
}
