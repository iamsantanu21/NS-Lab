{
  const L = ["Lamp1", "Lamp2"], F = [...L, "AP", "Server0", "link", "Server0.ip"], G = [...F, "air", "Lamp1.ip", "Lamp2.ip"];
  window.LAB = {
    title: "Smart street lighting",
    goal: "Connect street lamps to a server of the city. They burn at night and go off by day.",
    example: "At noon the street lamps are still burning. Everybody sees it, but nobody can switch them off. With smart lamps this does not happen.",
    need: "Two street lamps, one access point and one server",
    file: "84-street-lights.pkt", audio: true, z: .74,
    nodes: { AP: { x: 350, y: 106, kind: "lwap" }, Server0: { x: 590, y: 106, kind: "server", ip: "10.0.0.1" }, Lamp1: { x: 170, y: 174, kind: "thing", ip: "10.0.0.12" }, Lamp2: { x: 480, y: 174, kind: "thing", ip: "10.0.0.11" } },
    links: [["AP", "Server0"], ["Lamp1", "AP", "air"], ["Lamp2", "AP", "air"]],
    idea: [
      { t: "Why do we need this?", say: "A city has thousands of street lamps. They need a lot of electricity. Old lamps go on by a clock, also when it is still bright. And when a lamp is broken, nobody notices until somebody calls. The city needs lamps that think and that report.", w: ["Burning in the sun", "Broken, nobody knows", "Lamps that report"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 5 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 13 }] },
      { t: "The lamplighter", say: "A long time ago a lamplighter walked through the streets every evening and lit each lamp. In the morning they came back and put them out. They saw at once when one was broken. Today each lamp has its own small lamplighter inside, and all of them write to one office.", w: ["Lamp", "Lamp", "City office"],
        draw: [{ k: "part", x: 120, y: 130, w: 130, h: 64, t: 0, at: 2 }, { k: "part", x: 120, y: 270, w: 130, h: 64, t: 1, at: 4 }, { k: "part", x: 500, y: 200, w: 190, h: 80, t: 2, key: true, at: 14 }, { k: "go", x: 200, y: 130, x2: 400, y2: 190, icon: "letter", at: 14.5 }, { k: "go", x: 200, y: 270, x2: 400, y2: 210, icon: "letter", at: 15.5 }] },
      { t: "Two eyes in every lamp", say: "Our lamp has two sensors. The letter L stands for light: it measures how bright it is outside. The letter M stands for motion: it feels whether something is moving near it. When it gets dark, the lamp goes on, and the darker it is, the brighter it burns.", w: ["L: light", "M: motion", "Dark: the lamp goes on"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 7.5 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "Not a gateway, a server", say: "At home the home gateway was enough. A city needs a real server. Every lamp logs in there with a name and a password. The access point only makes the Wi-Fi. One server can look after all lamps, and later also after sirens, doors and cameras.", w: ["Lamps", "Access point: Wi-Fi", "Server: the list of all"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 6 }, { k: "row", x: 110, y: 200, t: 1, at: 9 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "Our plan", say: "First we prepare the server: address, DHCP and the IoT service. Then the Wi-Fi. Then both lamps log in. At the end we move the sun for a moment: we turn the clock to noon and to evening, and watch the lamps.", w: ["Server with IoT service", "Wi-Fi: City", "Lamps log in", "Noon and evening"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 5 }, { k: "row", y: 239, t: 2, at: 6.5 }, { k: "row", y: 316, t: 3, at: 11 }] }
    ],
    steps: [
      { t: "What the lamp can do", img: "01-lamp", hi: [416, 180, 650, 460], show: L, do: ["End Devices, Smart City: two Street Lamps.", "Click a lamp and read Specifications."], why: "Every smart thing in Packet Tracer brings its own instructions. It says here: light sensor, motion sensor, and on when the light falls below 330." },
      { t: "The server gets an address", img: "02-server", hi: [418, 166, 646, 60], show: F, do: ["One Access Point and one Server.", "Copper Cross-Over cable between them.", "Server0, Desktop, IP Configuration: 10.0.0.1, mask 255.0.0.0"], why: "With the normal cable the link stayed red in our test. With the cross-over cable it became green." },
      { t: "Addresses for the lamps", img: "03-dhcp", hi: [560, 132, 506, 260], show: F, do: ["Server0, Services, DHCP: On.", "Start IP Address: 10.0.0.10. Save."], why: "Lamps have no keyboard. The server gives them their addresses, from .10 upwards. The numbers below stay free for servers." },
      { t: "The IoT service", img: "04-iot", hi: [560, 104, 506, 70], show: F, do: ["Services, IoT: On."], why: "This turns the server into the city office. It keeps the list of all things, just as the home gateway did." },
      { t: "The Wi-Fi of the city", img: "05-ap", hi: [530, 140, 546, 32], show: F, do: ["Access Point0, Config, Port 1.", "SSID: City"], why: "In a lab the Wi-Fi is open. In a real city it must have WPA2 or WPA3 and an own network for the lamps." },
      { t: "The lamps join", img: "06-wifi", hi: [562, 184, 512, 30], show: G, do: ["Lamp1, Config, Wireless0. SSID: City", "The same with Lamp2."], why: "Two radio links appear. The first lamp gets 10.0.0.12, the second 10.0.0.11.",
        flow: [["Lamp1", "AP", "DHCP", "I need an address.", "req", ["Lamp1", "Server0", "Discover"]], ["AP", "Server0", "DHCP", "I pass it on.", "req", ["Lamp1", "Server0", "Discover"]], ["Server0", "Lamp1", "DHCP", "Take 10.0.0.12.", "rep", ["Server0", "Lamp1", "10.0.0.12"]]] },
      { t: "An account for the city", img: "07-account", hi: [592, 144, 310, 134], show: G, do: ["Server0, Desktop, Web Browser: 10.0.0.1", "Sign up now. Username city, password city123. Create."], why: "The things and the people use this account. It is only a lab password. A real one is long and different for every place." },
      { t: "The lamp logs in", img: "08-register", hi: [584, 396, 454, 230], show: G, do: ["Lamp1, Config, Settings. Name: Lamp1", "IoT Server: Remote Server. 10.0.0.1, city, city123.", "Click Connect. The same with Lamp2."], why: "When the button changes to Refresh, the lamp is logged in. Remote Server is the new word: not the gateway at home, but a server in the network.",
        flow: [["Lamp1", "AP", "IoT", "I am Lamp1, here is my password.", "req", ["Lamp1", "Server0", "Login: city"]], ["AP", "Server0", "IoT", "For you.", "req", ["Lamp1", "Server0", "Login: city"]], ["Server0", "Lamp1", "IoT", "Good. Report to me from now on.", "rep", ["Server0", "Lamp1", "Registered"]]] },
      { t: "Night", img: "09-night", hi: [416, 166, 660, 280], show: G, do: ["Server0, Web Browser, log in with city and city123.", "Open both lamps."], why: "Light 0: it is completely dark. Both lamps burn. The office sees this without going outside." },
      { t: "Turn the clock to noon", img: "10-noonenv", hi: [286, 110, 270, 36], show: G, do: ["Click the small picture with the sun next to the clock, top right.", "Current Time: Edit, and set noon."], why: "Packet Tracer has its own world with sun, wind and rain. At 12:44 the sunlight is 87.64 percent. The lamps on the left are already off." },
      { t: "Noon in the office", img: "11-noon", hi: [416, 166, 660, 280], show: G, do: ["Look at the page again."], why: "Light 86.67, both lamps are off, and the letter L is red. Nobody pressed a switch. The sensor in the lamp decided it." },
      { t: "Evening", img: "12-evening", hi: [286, 110, 270, 36], show: G, do: ["Set the time to the evening.", "Save the file."], why: "At 18:14 the sunlight is 0. The lamps go on again by themselves. The lamplighter may go home." }
    ],
    fix: [["The cable to the access point stays red", "Use Copper Cross-Over between access point and server."], ["The lamp gets no address", "Is DHCP on? And did you click Save after changing the start number?"], ["Connect does not change to Refresh", "Account, password and address must be right, and the IoT service must be On. The account must exist before the lamp logs in."], ["The lamps also burn by day", "Look at the time of the environment, not at the clock of your PC. The world of Packet Tracer has its own time."]],
    quiz: ["The city wants to know at once when a lamp breaks. How could the server notice this?", "If it is dark (light below the border) and the lamp does not burn, or if the lamp has not reported for a while, something is wrong. The server then writes a message to the repair team, with the name of the lamp."],
    test: [
      { q: "What does the letter L on the lamp stand for?", o: ["Light", "Long", "Lock"], a: 0, w: "M stands for motion." },
      { q: "Which service must run on the server?", o: ["IoT", "Email", "FTP"], a: 0, w: "It keeps the list of all things." },
      { q: "What does Remote Server mean?", o: ["The thing logs in to a server in the network", "The server is broken", "The lamp has no Wi-Fi"], a: 0, w: "At home it was the gateway." },
      { q: "Who turned the lamps off at noon?", o: ["A person", "The light sensor in the lamp", "The access point"], a: 1, w: "Nobody pressed anything." },
      { q: "Why do the lamps get their address by DHCP?", o: ["Because a lamp has no keyboard", "Because it is prettier", "Because lamps have no address"], a: 0, w: "With thousands of lamps nobody types." }
    ],
    ask: [
      ["Why is an own network for street lamps a good idea?", "Lamps stand outside, everybody can reach them. If one is hacked, it must not lead to the computers of the city. So an own VLAN, strict rules, and only the port to the IoT server."],
      ["What happens to the lamps when the server fails?", "A good lamp decides on its own with its light sensor and only reports later. The most important function must always work without the server. This is called edge computing."],
      ["How do you save even more energy?", "Dim the lamps at night and make them bright only when somebody moves nearby. LED lamps with motion sensors save far more than half of the electricity."],
      ["Which radio do real street lamps use?", "Often a mesh network, in which the lamps pass the messages on, or LoRaWAN and NB-IoT. Wi-Fi is rare because of its short range."],
      ["Why should every thing have its own password?", "If one password is stolen, only one thing is affected. With a shared password you would have to change all lamps. Better still are certificates."],
      ["What is the difference between an access point and a home gateway?", "The access point only joins Wi-Fi and cable. The home gateway also routes, gives addresses and is the server for the things."]
    ],
    hi: {
      title: "Smart street lighting", goal: "सड़क की बत्तियाँ शहर के server से जोड़ें। वे रात में जलती हैं और दिन में बुझ जाती हैं।",
      example: "दोपहर में भी सड़क की बत्तियाँ जल रही हैं। सब देखते हैं, पर कोई बुझा नहीं सकता। Smart बत्ती के साथ ऐसा नहीं होता।", need: "दो street lamp, एक access point और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक शहर में हज़ारों सड़क की बत्तियाँ होती हैं। वे बहुत बिजली लेती हैं। पुरानी बत्तियाँ घड़ी से जलती हैं, चाहे अभी उजाला हो। और कोई बत्ती ख़राब हो जाए, तो किसी के बताने तक पता नहीं चलता। शहर को ऐसी बत्तियाँ चाहिए जो सोचें और ख़बर दें।", w: ["धूप में जलती है", "ख़राब है, किसी को पता नहीं", "ख़बर देने वाली बत्ती"] },
        { t: "बत्ती जलाने वाला", say: "बहुत पहले एक आदमी हर शाम सड़कों पर घूमकर हर बत्ती जलाता था। सुबह वह लौटकर उन्हें बुझाता था। कोई ख़राब होती, तो उसे तुरंत दिख जाती। आज हर बत्ती के अंदर अपना छोटा जलाने वाला है, और सब एक ही दफ़्तर को लिखते हैं।", w: ["बत्ती", "बत्ती", "शहर का दफ़्तर"] },
        { t: "हर बत्ती में दो आँखें", say: "हमारी बत्ती में दो sensor हैं। अक्षर L का मतलब light: वह नापता है कि बाहर कितना उजाला है। अक्षर M का मतलब motion: वह महसूस करता है कि पास में कुछ हिल रहा है। अँधेरा होने पर बत्ती जलती है, और जितना अँधेरा, उतनी तेज़।", w: ["L: रोशनी", "M: हलचल", "अँधेरा: बत्ती जलती है"] },
        { t: "Gateway नहीं, server", say: "घर में home gateway काफ़ी था। शहर को असली server चाहिए। हर बत्ती नाम और पासवर्ड से वहाँ login करती है। Access point सिर्फ़ Wi-Fi देता है। एक server सारी बत्तियाँ सँभाल सकता है, और आगे चलकर siren, दरवाज़े और camera भी।", w: ["बत्तियाँ", "Access point: Wi-Fi", "Server: सबकी सूची"] },
        { t: "हमारी योजना", say: "पहले server तैयार करते हैं: पता, DHCP और IoT service। फिर Wi-Fi। फिर दोनों बत्तियाँ login करती हैं। आख़िर में हम थोड़ी देर के लिए सूरज को चलाते हैं: घड़ी को दोपहर और शाम पर घुमाते हैं और बत्तियाँ देखते हैं।", w: ["IoT service वाला server", "Wi-Fi: City", "बत्तियाँ login करती हैं", "दोपहर और शाम"] }
      ],
      steps: [
        { t: "बत्ती क्या-क्या कर सकती है", do: ["End Devices, Smart City: दो Street Lamp।", "एक बत्ती पर क्लिक करें और Specifications पढ़ें।"], why: "Packet Tracer की हर smart चीज़ अपना निर्देश साथ लाती है। यहाँ लिखा है: light sensor, motion sensor, और रोशनी 330 से कम हो तो चालू।" },
        { t: "Server को पता मिलता है", do: ["एक Access Point और एक Server।", "दोनों के बीच Copper Cross-Over केबल।", "Server0, Desktop, IP Configuration: 10.0.0.1, mask 255.0.0.0"], why: "हमारे test में साधारण केबल से link लाल रहा। Cross-over केबल से हरा हो गया।" },
        { t: "बत्तियों के लिए पते", do: ["Server0, Services, DHCP: On।", "Start IP Address: 10.0.0.10। Save।"], why: "बत्ती में keyboard नहीं होता। Server उन्हें पते देता है, .10 से ऊपर। नीचे के नंबर server के लिए ख़ाली रहते हैं।" },
        { t: "IoT service", do: ["Services, IoT: On।"], why: "इससे server शहर का दफ़्तर बन जाता है। वह सारी चीज़ों की सूची रखता है, जैसे पहले home gateway रखता था।" },
        { t: "शहर का Wi-Fi", do: ["Access Point0, Config, Port 1।", "SSID: City"], why: "Lab में Wi-Fi खुला है। असली शहर में WPA2 या WPA3 और बत्तियों का अलग नेटवर्क होना चाहिए।" },
        { t: "बत्तियाँ जुड़ती हैं", do: ["Lamp1, Config, Wireless0। SSID: City", "Lamp2 में भी यही।"], why: "दो radio link दिखते हैं। पहली बत्ती को 10.0.0.12 मिलता है, दूसरी को 10.0.0.11।", say: ["मुझे एक पता चाहिए।", "मैं आगे भेजता हूँ।", "10.0.0.12 ले लो।"] },
        { t: "शहर का account", do: ["Server0, Desktop, Web Browser: 10.0.0.1", "Sign up now। Username city, password city123। Create।"], why: "चीज़ें और लोग, दोनों यही account इस्तेमाल करते हैं। यह सिर्फ़ lab का पासवर्ड है। असली पासवर्ड लंबा और हर जगह अलग होता है।" },
        { t: "बत्ती login करती है", do: ["Lamp1, Config, Settings। Name: Lamp1", "IoT Server: Remote Server। 10.0.0.1, city, city123।", "Connect पर क्लिक करें। Lamp2 में भी यही।"], why: "बटन पर Refresh आ जाए, तो बत्ती login हो चुकी है। Remote Server नया शब्द है: घर का gateway नहीं, नेटवर्क का एक server।", say: ["मैं Lamp1 हूँ, यह मेरा पासवर्ड है।", "आपके लिए।", "ठीक है। अब से मुझे ख़बर देना।"] },
        { t: "रात", do: ["Server0, Web Browser, city और city123 से login करें।", "दोनों बत्तियाँ खोलें।"], why: "Light 0: पूरा अँधेरा है। दोनों बत्तियाँ जल रही हैं। दफ़्तर बाहर गए बिना यह देख लेता है।" },
        { t: "घड़ी को दोपहर पर घुमाएँ", do: ["ऊपर दाईं तरफ़ घड़ी के पास सूरज वाली छोटी तस्वीर पर क्लिक करें।", "Current Time: Edit, और दोपहर रखें।"], why: "Packet Tracer की अपनी दुनिया है, जिसमें सूरज, हवा और बारिश है। 12:44 पर धूप 87.64 प्रतिशत है। बाईं तरफ़ की बत्तियाँ बुझ चुकी हैं।" },
        { t: "दफ़्तर में दोपहर", do: ["पेज फिर देखें।"], why: "Light 86.67, दोनों बत्तियाँ बंद हैं और अक्षर L लाल है। किसी ने switch नहीं दबाया। बत्ती के sensor ने ख़ुद तय किया।" },
        { t: "शाम", do: ["समय को शाम पर रखें।", "फ़ाइल सेव करें।"], why: "18:14 पर धूप 0 है। बत्तियाँ ख़ुद फिर जल जाती हैं। बत्ती जलाने वाला अब घर जा सकता है।" }
      ],
      fix: [["Access point की केबल लाल रहती है", "Access point और server के बीच Copper Cross-Over लगाएँ।"], ["बत्ती को पता नहीं मिलता", "DHCP चालू है? शुरुआती नंबर बदलने के बाद Save दबाया था?"], ["Connect, Refresh में नहीं बदलता", "Account, पासवर्ड और पता सही हों, और IoT service On हो। Account बत्ती के login से पहले बना होना चाहिए।"], ["बत्तियाँ दिन में भी जलती हैं", "Environment का समय देखें, अपने PC की घड़ी नहीं। Packet Tracer की दुनिया का अपना समय है।"]],
      quiz: ["शहर तुरंत जानना चाहता है कि बत्ती कब ख़राब हुई। Server कैसे पहचानेगा?", "अगर अँधेरा है (रोशनी सीमा से कम) और बत्ती नहीं जलती, या बत्ती ने कुछ देर से ख़बर नहीं दी, तो कुछ गड़बड़ है। तब server बत्ती के नाम के साथ मरम्मत वालों को संदेश भेजता है।"],
      test: [
        { q: "बत्ती पर अक्षर L किसके लिए है?", o: ["रोशनी", "लंबाई", "ताला"], w: "M हलचल के लिए है।" },
        { q: "Server पर कौन-सी service चलनी चाहिए?", o: ["IoT", "Email", "FTP"], w: "वह सारी चीज़ों की सूची रखती है।" },
        { q: "Remote Server का मतलब क्या है?", o: ["चीज़ नेटवर्क के एक server में login करती है", "Server ख़राब है", "बत्ती में Wi-Fi नहीं है"], w: "घर में यह काम gateway करता था।" },
        { q: "दोपहर में बत्तियाँ किसने बुझाईं?", o: ["एक आदमी ने", "बत्ती के light sensor ने", "Access point ने"], w: "किसी ने कुछ नहीं दबाया।" },
        { q: "बत्तियों को पता DHCP से क्यों मिलता है?", o: ["क्योंकि बत्ती में keyboard नहीं होता", "क्योंकि यह सुंदर है", "क्योंकि बत्तियों का पता नहीं होता"], w: "हज़ारों बत्तियों में कोई नहीं लिखता।" }
      ],
      ask: [
        ["सड़क की बत्तियों का अलग नेटवर्क क्यों अच्छा है?", "बत्तियाँ बाहर खड़ी हैं, कोई भी उन तक पहुँच सकता है। एक hack हो जाए, तो वह शहर के computer तक न ले जाए। इसलिए अलग VLAN, सख़्त नियम, और सिर्फ़ IoT server तक का पोर्ट।"],
        ["Server बंद हो जाए तो बत्तियों का क्या होगा?", "अच्छी बत्ती अपने light sensor से ख़ुद फ़ैसला करती है और बाद में ख़बर देती है। सबसे ज़रूरी काम server के बिना भी चलना चाहिए। इसे edge computing कहते हैं।"],
        ["और ज़्यादा बिजली कैसे बचाएँ?", "रात में बत्तियाँ धीमी रखें और पास में हलचल होने पर ही तेज़ करें। Motion sensor वाली LED बत्तियाँ आधे से कहीं ज़्यादा बिजली बचाती हैं।"],
        ["असली सड़क की बत्तियाँ कौन-सा radio इस्तेमाल करती हैं?", "अक्सर mesh नेटवर्क, जिसमें बत्तियाँ संदेश आगे बढ़ाती हैं, या LoRaWAN और NB-IoT। Wi-Fi कम ही, क्योंकि उसकी पहुँच छोटी है।"],
        ["हर चीज़ का अपना पासवर्ड क्यों हो?", "एक पासवर्ड चोरी हो, तो सिर्फ़ एक चीज़ पर असर पड़ता है। साझा पासवर्ड में सारी बत्तियाँ बदलनी पड़तीं। Certificate और भी बेहतर हैं।"],
        ["Access point और home gateway में क्या फ़र्क़ है?", "Access point सिर्फ़ Wi-Fi और केबल को जोड़ता है। Home gateway राउटर भी है, पते देता है और चीज़ों का server भी है।"]
      ]
    },
    bn: {
      title: "Smart street lighting", goal: "রাস্তার আলো শহরের server-এ জুড়ুন। এগুলি রাতে জ্বলে আর দিনে নেভে।",
      example: "দুপুরেও রাস্তার আলো জ্বলছে। সবাই দেখে, কিন্তু কেউ নেভাতে পারে না। Smart আলো হলে এমন হয় না।", need: "দুটি street lamp, একটি access point আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি শহরে হাজার হাজার রাস্তার আলো থাকে। এগুলি অনেক বিদ্যুৎ নেয়। পুরোনো আলো ঘড়ি ধরে জ্বলে, তখনও দিনের আলো থাকলেও। আর একটি আলো খারাপ হলে কেউ না জানানো পর্যন্ত বোঝা যায় না। শহরের এমন আলো চাই, যা ভাবে আর খবর দেয়।", w: ["রোদে জ্বলছে", "খারাপ, কেউ জানে না", "খবর দেওয়া আলো"] },
        { t: "আলো জ্বালানোর লোক", say: "অনেক আগে একজন লোক রোজ সন্ধ্যায় রাস্তায় হেঁটে প্রতিটি আলো জ্বালাতেন। সকালে ফিরে এসে নেভাতেন। কোনোটি খারাপ হলে সঙ্গে সঙ্গে দেখতেন। আজ প্রতিটি আলোর ভেতরে নিজের একজন ছোট জ্বালানোর লোক আছে, আর সবাই একই অফিসে লেখে।", w: ["আলো", "আলো", "শহরের অফিস"] },
        { t: "প্রতিটি আলোয় দুটি চোখ", say: "আমাদের আলোয় দুটি sensor আছে। L অক্ষরের মানে light: বাইরে কত আলো, তা মাপে। M অক্ষরের মানে motion: কাছে কিছু নড়ছে কি না, তা টের পায়। অন্ধকার হলে আলো জ্বলে, আর যত অন্ধকার, তত উজ্জ্বল।", w: ["L: আলো", "M: নড়াচড়া", "অন্ধকার: আলো জ্বলে"] },
        { t: "Gateway নয়, server", say: "বাড়িতে home gateway যথেষ্ট ছিল। শহরের চাই আসল server। প্রতিটি আলো নাম আর পাসওয়ার্ড দিয়ে সেখানে login করে। Access point শুধু Wi-Fi দেয়। একটি server সব আলো দেখতে পারে, আর পরে siren, দরজা আর camera-ও।", w: ["আলোগুলি", "Access point: Wi-Fi", "Server: সবার তালিকা"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে server তৈরি করি: ঠিকানা, DHCP আর IoT service। তারপর Wi-Fi। তারপর দুটি আলো login করে। শেষে আমরা একটু সময়ের জন্য সূর্যকে চালাই: ঘড়ি দুপুরে আর সন্ধ্যায় ঘোরাই, আর আলোগুলি দেখি।", w: ["IoT service সহ server", "Wi-Fi: City", "আলোগুলি login করে", "দুপুর আর সন্ধ্যা"] }
      ],
      steps: [
        { t: "আলোটি কী কী পারে", do: ["End Devices, Smart City: দুটি Street Lamp।", "একটি আলোয় ক্লিক করে Specifications পড়ুন।"], why: "Packet Tracer-এর প্রতিটি smart জিনিস নিজের নির্দেশ সঙ্গে আনে। এখানে লেখা: light sensor, motion sensor, আর আলো 330-এর নিচে নামলে চালু।" },
        { t: "Server ঠিকানা পায়", do: ["একটি Access Point আর একটি Server।", "মাঝে Copper Cross-Over কেবল।", "Server0, Desktop, IP Configuration: 10.0.0.1, mask 255.0.0.0"], why: "আমাদের পরীক্ষায় সাধারণ কেবলে link লাল ছিল। Cross-over কেবলে সবুজ হলো।" },
        { t: "আলোগুলির ঠিকানা", do: ["Server0, Services, DHCP: On।", "Start IP Address: 10.0.0.10। Save।"], why: "আলোর keyboard নেই। Server তাদের ঠিকানা দেয়, .10 থেকে উপরে। নিচের সংখ্যাগুলি server-এর জন্য খালি থাকে।" },
        { t: "IoT service", do: ["Services, IoT: On।"], why: "এতে server শহরের অফিস হয়ে যায়। সে সব জিনিসের তালিকা রাখে, আগে যেমন home gateway রাখত।" },
        { t: "শহরের Wi-Fi", do: ["Access Point0, Config, Port 1।", "SSID: City"], why: "Lab-এ Wi-Fi খোলা। আসল শহরে WPA2 বা WPA3 আর আলোগুলির আলাদা নেটওয়ার্ক লাগবে।" },
        { t: "আলোগুলি যোগ দেয়", do: ["Lamp1, Config, Wireless0। SSID: City", "Lamp2-তেও একই।"], why: "দুটি radio link দেখা যায়। প্রথম আলো পায় 10.0.0.12, দ্বিতীয়টি 10.0.0.11।", say: ["আমার একটি ঠিকানা চাই।", "আমি এগিয়ে দিচ্ছি।", "10.0.0.12 নাও।"] },
        { t: "শহরের account", do: ["Server0, Desktop, Web Browser: 10.0.0.1", "Sign up now। Username city, password city123। Create।"], why: "জিনিস আর মানুষ, দুই পক্ষই এই account ব্যবহার করে। এটি শুধু lab-এর পাসওয়ার্ড। আসলটি হবে লম্বা আর প্রতি জায়গায় আলাদা।" },
        { t: "আলো login করে", do: ["Lamp1, Config, Settings। Name: Lamp1", "IoT Server: Remote Server। 10.0.0.1, city, city123।", "Connect-এ ক্লিক করুন। Lamp2-তেও একই।"], why: "বোতামটি Refresh হয়ে গেলে আলো login করেছে। Remote Server নতুন শব্দ: বাড়ির gateway নয়, নেটওয়ার্কের একটি server।", say: ["আমি Lamp1, এই আমার পাসওয়ার্ড।", "আপনার জন্য।", "ঠিক আছে। এখন থেকে আমাকে খবর দিও।"] },
        { t: "রাত", do: ["Server0, Web Browser, city আর city123 দিয়ে login করুন।", "দুটি আলোই খুলুন।"], why: "Light 0: একেবারে অন্ধকার। দুটি আলোই জ্বলছে। অফিস বাইরে না গিয়েই তা দেখে।" },
        { t: "ঘড়ি দুপুরে ঘোরান", do: ["উপরে ডানদিকে ঘড়ির পাশে সূর্যের ছোট ছবিতে ক্লিক করুন।", "Current Time: Edit, আর দুপুর বসান।"], why: "Packet Tracer-এর নিজের এক দুনিয়া আছে, তাতে রোদ, হাওয়া আর বৃষ্টি। 12:44-এ রোদ 87.64 শতাংশ। বাঁদিকের আলোগুলি আগেই নিভে গেছে।" },
        { t: "অফিসে দুপুর", do: ["পাতাটি আবার দেখুন।"], why: "Light 86.67, দুটি আলোই বন্ধ, আর L অক্ষরটি লাল। কেউ switch টেপেনি। আলোর sensor নিজেই ঠিক করেছে।" },
        { t: "সন্ধ্যা", do: ["সময় সন্ধ্যায় বসান।", "ফাইল সেভ করুন।"], why: "18:14-তে রোদ 0। আলোগুলি নিজেই আবার জ্বলে ওঠে। আলো জ্বালানোর লোক এবার বাড়ি যেতে পারেন।" }
      ],
      fix: [["Access point-এর কেবল লাল থাকে", "Access point আর server-এর মাঝে Copper Cross-Over দিন।"], ["আলো ঠিকানা পায় না", "DHCP কি চালু? শুরুর সংখ্যা বদলে Save টিপেছেন?"], ["Connect বদলে Refresh হয় না", "Account, পাসওয়ার্ড আর ঠিকানা ঠিক থাকতে হবে, আর IoT service On। আলো login করার আগে account বানানো চাই।"], ["আলো দিনেও জ্বলে", "Environment-এর সময় দেখুন, নিজের PC-র ঘড়ি নয়। Packet Tracer-এর দুনিয়ার নিজের সময় আছে।"]],
      quiz: ["শহর সঙ্গে সঙ্গে জানতে চায় কখন কোন আলো খারাপ হলো। Server কীভাবে বুঝবে?", "যদি অন্ধকার থাকে (আলো সীমার নিচে) আর আলো না জ্বলে, বা আলোটি অনেকক্ষণ খবর না দেয়, তবে গোলমাল আছে। Server তখন আলোর নাম সহ মেরামতের দলকে বার্তা পাঠায়।"],
      test: [
        { q: "আলোর গায়ে L অক্ষরটি কীসের?", o: ["আলো", "লম্বা", "তালা"], w: "M হলো নড়াচড়া।" },
        { q: "Server-এ কোন service চলতে হবে?", o: ["IoT", "Email", "FTP"], w: "এটি সব জিনিসের তালিকা রাখে।" },
        { q: "Remote Server মানে কী?", o: ["জিনিসটি নেটওয়ার্কের একটি server-এ login করে", "Server খারাপ", "আলোর Wi-Fi নেই"], w: "বাড়িতে এটি ছিল gateway।" },
        { q: "দুপুরে আলো কে নেভাল?", o: ["একজন মানুষ", "আলোর light sensor", "Access point"], w: "কেউ কিছু টেপেনি।" },
        { q: "আলোগুলি DHCP থেকে ঠিকানা পায় কেন?", o: ["কারণ আলোর keyboard নেই", "কারণ এটি সুন্দর", "কারণ আলোর ঠিকানা থাকে না"], w: "হাজার হাজার আলোয় কেউ লেখে না।" }
      ],
      ask: [
        ["রাস্তার আলোর আলাদা নেটওয়ার্ক ভালো কেন?", "আলো বাইরে দাঁড়িয়ে, যে কেউ নাগাল পায়। একটি hack হলেও তা যেন শহরের computer পর্যন্ত না নিয়ে যায়। তাই আলাদা VLAN, কড়া নিয়ম, আর শুধু IoT server-এর পোর্ট।"],
        ["Server বন্ধ হলে আলোগুলির কী হয়?", "ভালো আলো নিজের light sensor দিয়ে নিজেই ঠিক করে আর পরে খবর দেয়। সবচেয়ে জরুরি কাজ server ছাড়াও চলা চাই। একে বলে edge computing।"],
        ["আরও বিদ্যুৎ বাঁচাবেন কীভাবে?", "রাতে আলো কমিয়ে রাখুন, আর কাছে কেউ নড়লে তবেই বাড়ান। Motion sensor সহ LED আলো অর্ধেকের অনেক বেশি বিদ্যুৎ বাঁচায়।"],
        ["আসল রাস্তার আলো কোন radio ব্যবহার করে?", "প্রায়ই mesh নেটওয়ার্ক, যেখানে আলোগুলি বার্তা এগিয়ে দেয়, বা LoRaWAN আর NB-IoT। Wi-Fi কম, কারণ তার নাগাল ছোট।"],
        ["প্রতিটি জিনিসের নিজের পাসওয়ার্ড কেন চাই?", "একটি পাসওয়ার্ড চুরি হলে শুধু একটি জিনিসে প্রভাব পড়ে। সবার এক পাসওয়ার্ড হলে সব আলো বদলাতে হতো। Certificate আরও ভালো।"],
        ["Access point আর home gateway-এর তফাত কী?", "Access point শুধু Wi-Fi আর কেবল জোড়ে। Home gateway রাউটারও, ঠিকানা দেয়, আর জিনিসগুলির server-ও।"]
      ]
    }
  };
}
