{
  const A = ["City", "Server0", "AP0", "AP1", "Smoke", "Siren", "Exit", "Phone", "link", "Server0.ip"], F = [...A, "Phone.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Smart city", goal: "Join the things of a city and the free Wi-Fi of its people to one router, and keep the two strictly apart.",
    example: "You sit in the park and use the free Wi-Fi of the city. In the same air the smoke detector of the car park sends its messages. You must never be able to switch it off.", need: "The file of Lab 85, one 2911 router, one more access point and a smartphone",
    file: "104-smart-city.pkt", audio: true, z: 0.74,
    nodes: { Smoke: { x: 75, y: 104, kind: "thing", ip: "DHCP" }, Siren: { x: 75, y: 145, kind: "thing", ip: "DHCP" }, Exit: { x: 75, y: 186, kind: "thing", ip: "DHCP" }, AP0: { x: 225, y: 140, kind: "lwap" }, City: { x: 360, y: 104, kind: "router" }, Server0: { x: 360, y: 186, kind: "server", ip: "10.0.0.1" }, AP1: { x: 490, y: 140, kind: "lwap" }, Phone: { x: 620, y: 140, kind: "phone", ip: "10.0.2.21" } },
    links: [["Smoke", "AP0", "air"], ["Siren", "AP0", "air"], ["Exit", "AP0", "air"], ["AP0", "City"], ["City", "Server0"], ["City", "AP1"], ["AP1", "Phone", "air"]],
    idea: [
      { t: "Why do we need this?", say: "A smart city has thousands of little helpers: street lamps, parking sensors, smoke detectors, traffic lights. And it gives its people free internet. Both use radio and the same lines. If they mix, a joke on a phone could turn off the traffic lights.", w: ["City things", "One router", "The people"],
        draw: [{ k: "part", x: 110, y: 200, w: 165, h: 84, t: 0, at: 2 }, { k: "line", x: 193, y: 200, x2: 255, y2: 200, at: 8 }, { k: "part", x: 340, y: 200, w: 170, h: 90, t: 1, key: true, at: 8 }, { k: "line", x: 425, y: 200, x2: 472, y2: 200, at: 8 }, { k: "part", x: 552, y: 200, w: 162, h: 84, t: 2, at: 6 }] },
      { t: "The metro station", say: "Think of a metro station. Thousands of people walk through the hall. Behind a grey door sits the control room with the signals and the fire alarm. The people see the door, but it does not open for them. Both live in one building.", w: ["The hall: for all", "A grey door", "The control room"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 5 }] },
      { t: "What a thing may do", say: "A smoke detector needs only one friend: the server of the city. It has no reason to visit web pages or phones. So the router permits exactly this one way. If somebody takes over a detector, he can go nowhere with it.", w: ["Sensor to server: yes", "Sensor to phone: no", "Phone to sensor: no"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "The rule on the server", say: "The detector measures the smoke in the air. The server compares it with a number. Is there too much, it turns on the siren and opens the exit. No human must be awake for that. This time the message crosses a router.", w: ["Smoke 0.1 or more", "Siren on", "Exit open"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 6 }] },
      { t: "Our plan", say: "We take the fire alarm of Lab eighty-five and put a router between the things and the server. Then the people get their own Wi-Fi. A phone tries to visit the detector and fails. At last an old car starts to smoke.", w: ["Router in the middle", "Wi-Fi for the people", "The phone fails", "The car smokes"],
        draw: [{ k: "row", y: 85, t: 0, at: 2 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "The fire alarm gets a city", img: "01-placed", hi: [24, 186, 356, 350], show: A, do: ["Open the file of Lab 85 and save it under a new name.", "Add a Router 2911, a second Access Point and a Smartphone.", "Router G0/0 to Server0, G0/1 to the old access point, G0/2 to the new one, all with cross-over cables."], why: "Before, all stood in one network. Now the router is the grey door in the middle." },
      { t: "Three networks", img: "02-router", hi: C(118, 276), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname City\nint g0/0\nip address 10.0.0.254 255.255.255.0\nno shutdown\nint g0/1\nip address 10.0.1.1 255.255.255.0\nno shutdown\nint g0/2\nip address 10.0.2.1 255.255.255.0\nno shutdown\nexit\nip dhcp excluded-address 10.0.1.1 10.0.1.10\nip dhcp excluded-address 10.0.2.1 10.0.2.20\nip dhcp pool THINGS\nnetwork 10.0.1.0 255.255.255.0\ndefault-router 10.0.1.1\nip dhcp pool CITIZENS\nnetwork 10.0.2.0 255.255.255.0\ndefault-router 10.0.2.1\nexit\nip access-list extended THINGS\npermit udp any any eq bootps\npermit ip 10.0.1.0 0.0.0.255 host 10.0.0.1\ndeny ip any any\nip access-list extended CITIZENS\npermit udp any any eq bootps\ndeny ip any 10.0.0.0 0.0.1.255\npermit ip any any\nint g0/1\nip access-group THINGS in\nint g0/2\nip access-group CITIZENS in\nend\nwrite", why: "10.0.0 for the server, 10.0.1 for the things, 10.0.2 for the people. The router gives out the addresses." },
      { t: "The grey door", img: "03-router-rules", hi: C(99, 180), show: A, do: ["Look at the end of the same text."], why: "THINGS may only visit the server 10.0.0.1. CITIZENS may go everywhere, but not to the server and the things." },
      { t: "Free Wi-Fi", img: "04-ap2", hi: [560, 148, 512, 106], show: A, do: ["Access Point1, Config, Port 1: SSID City-Free, authentication Disabled."], why: "Everybody may come in without a password. That is why the rules behind it are so important." },
      { t: "A phone in the park", img: "05-phone", hi: [418, 434, 654, 88], show: F, do: ["Smartphone0, Config, Wireless0: SSID City-Free. IP Configuration: DHCP."], why: "It gets 10.0.2.21 from the router.",
        flow: [["Phone", "AP1", "DHCP", "I need an address!", "req", ["Phone", "all", "Discover"]], ["City", "AP1", "DHCP", "You are 10.0.2.21.", "rep", ["10.0.2.1", "Phone", "10.0.2.21"]]] },
      { t: "The server learns the way back", img: "06-server-gw", hi: [418, 164, 654, 124], show: F, do: ["Server0: 10.0.0.1, mask 255.255.255.0, gateway 10.0.0.254. Services, DHCP: Off."], why: "In Lab 85 it needed no gateway. Now the things live in another network." },
      { t: "The things find their server", img: "07-siren", hi: [572, 456, 484, 210], show: F, do: ["Look at Siren, Smoke and Exit: Config, IoT Server, Remote Server 10.0.0.1.", "If they do not connect, save the file and open it again."], why: "The gateway is now 10.0.1.1, the router. The server address stayed the same." },
      { t: "Three green points", img: "08-devices", hi: [418, 154, 654, 116], show: F, do: ["Server0, Web Browser: http://10.0.0.1. Log in with the user of Lab 85."], why: "Green means: the thing is there and talks, through the router." },
      { t: "The two rules", img: "09-rules", hi: [418, 150, 654, 110], show: F, do: ["Click Conditions and compare."], why: "Fire: smoke 0.1 or more, siren on and exit open. Safe: below 0.05, siren off." },
      { t: "All lights are green", img: "10-network", hi: [120, 366, 260, 110], show: F, do: ["Look at the three cables of the router. Save the file."], why: "The city works. Now we test if the door is really closed." },
      { t: "The phone is curious", img: "11-phone-ping", hi: P(143, 325), show: F, do: ["Smartphone0, Command Prompt."], cmd: "ping 10.0.2.1\nping 10.0.1.11", why: "The own router answers four times. The thing 10.0.1.11 cannot be reached.",
        flow: [["Phone", "AP1", "ICMP", "Hello, smoke detector!", "req", ["Phone", "10.0.1.11"]], ["City", "AP1", "ICMP", "This door is not for you.", "rep", ["10.0.2.1", "Phone", "unreachable"]]] },
      { t: "The control room stays closed", img: "12-phone-page", hi: [418, 104, 654, 54], show: F, do: ["Smartphone0, Web Browser: http://10.0.0.1"], why: "Request Timeout. The visitor does not even see the login page, so he cannot guess a password." },
      { t: "What the router has seen", img: "15-counters", hi: C(196, 312), show: F, do: ["Router0, CLI."], cmd: "show access-lists\nshow ip dhcp binding", why: "145 messages of the things went to the server. 16 tries of the phone were refused." },
      { t: "Close the door first", img: "16-calm", hi: [270, 186, 104, 112], show: F, do: ["Hold ALT and click on Exit. The garage door closes."], why: "We learned this the hard way: the door was still open from Lab 85, the smoke blew away, and no alarm came. A test counts only from a clean start." },
      { t: "Alarm!", img: "14-alarm", hi: [20, 180, 354, 124], show: F, do: ["Hold ALT and click on the old car. It smokes. Wait half a minute."], why: "The siren is red and the exit is open. The order came from another network, through the router, in the moment it was needed.",
        flow: [["Smoke", "AP0", "IoT", "Smoke is over 0.1!", "req", ["Smoke", "Server0", "0.1"]], ["AP0", "City", "IoT", "A thing calls the server.", "req", ["Smoke", "Server0", "THINGS"]], ["Server0", "City", "IoT", "Siren on, exit open!", "rep", ["Server0", "Siren", "On"]], ["AP0", "Siren", "IoT", "Wake everybody!", "rep", ["Server0", "Siren", "On"]]] }
    ],
    fix: [["A thing does not come back after the change", "Save the file, close it and open it again. Then all things ask for a new address."], ["The things get the wrong address", "Turn off the DHCP service on Server0. Only the router may give addresses now."], ["The car smokes, but no alarm comes", "Is the exit closed? Through an open door the smoke blows away. Then look at the rule under Conditions."], ["The phone can reach the server", "Is the list CITIZENS bound to G0/2 with the word in?"]],
    quiz: ["The city adds 200 smart street lamps. Into which network do they go, and what must you change in the rules?", "Into the network of the things, 10.0.1.0. The list THINGS already permits every thing to visit the server, so no new rule is needed. Only the server gets new conditions, for example: lamp on when it is dark."],
    test: [
      { q: "Whom may the smoke detector visit?", o: ["Only the server of the city", "Every phone", "The whole internet"], a: 0, w: "One friend is enough for a thing." },
      { q: "Why did the first smoke test fail?", o: ["The exit was open and the smoke blew away", "The siren was broken", "The router was off"], a: 0, w: "Always start a test from a clean state." },
      { q: "What does the phone see at 10.0.0.1?", o: ["Request Timeout", "The login page", "The siren"], a: 0, w: "It does not even see the login page." },
      { q: "Why does the server need a gateway now?", o: ["The things live in another network", "It is faster", "For the free Wi-Fi"], a: 0, w: "Without it the answer would not find the way." },
      { q: "The free Wi-Fi has no password. What protects the city?", o: ["The rules on the router", "Nothing", "The phones"], a: 0, w: "The door behind it is closed." }
    ],
    ask: [
      ["Why must IoT devices have their own network?", "They are cheap, seldom updated, and often have weak passwords. If one is taken over, the own network with strict rules keeps the damage small."],
      ["Which radio is used for sensors in a real city?", "Often LoRaWAN or NB-IoT: small messages, many kilometres, a battery for years. Wi-Fi is fast, but needs much power and reaches only a short way."],
      ["What is MQTT?", "A small protocol for things. A sensor sends a message to a broker, and everybody who has subscribed gets it. It saves power and data."],
      ["What happens to the fire alarm if the server fails?", "In our lab: nothing works. In real life alarms must also work alone, with a local controller, a battery and a wire. The cloud is only an addition."],
      ["What about the privacy of the people?", "Collect only what is needed, store it for a short time, use counts and not faces, and tell openly what is measured. Laws like the GDPR or the Indian DPDP Act demand this."],
      ["How do you protect an open guest Wi-Fi?", "Client isolation so that guests do not see each other, a limit for speed, a start page with rules, no way to inner networks, and WPA3 with OWE for encryption without a password."]
    ],
    hi: {
      title: "स्मार्ट शहर", goal: "शहर की चीज़ों और लोगों के मुफ़्त Wi-Fi को एक router से जोड़ें, और दोनों को पूरी तरह अलग रखें।",
      example: "आप park में बैठकर शहर का मुफ़्त Wi-Fi चलाते हैं। उसी हवा में parking का smoke detector अपने संदेश भेजता है। आप उसे कभी बंद न कर पाएँ।", need: "Lab 85 की फ़ाइल, एक 2911 router, एक और access point और एक smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "स्मार्ट शहर में हज़ारों छोटे सहायक होते हैं: सड़क की बत्तियाँ, parking sensor, smoke detector, traffic light। और वह लोगों को मुफ़्त internet देता है। दोनों radio और एक ही line इस्तेमाल करते हैं। वे मिल जाएँ, तो phone का एक मज़ाक traffic light बंद कर दे।", w: ["शहर की चीज़ें", "एक router", "Phone वाले लोग"] },
        { t: "मेट्रो स्टेशन", say: "मेट्रो स्टेशन सोचिए। हॉल से हज़ारों लोग गुज़रते हैं। एक भूरे दरवाज़े के पीछे control room है, जहाँ signal और fire alarm हैं। लोगों को दरवाज़ा दिखता है, पर उनके लिए खुलता नहीं। दोनों एक ही इमारत में हैं।", w: ["हॉल: सबके लिए", "एक भूरा दरवाज़ा", "Control room"] },
        { t: "एक चीज़ क्या कर सकती है", say: "Smoke detector को सिर्फ़ एक दोस्त चाहिए: शहर का server। उसे web पन्ने या phone देखने की कोई ज़रूरत नहीं। इसलिए router ठीक यही एक रास्ता खोलता है। कोई detector पर क़ब्ज़ा कर ले, तो भी कहीं नहीं जा सकता।", w: ["Sensor से server: हाँ", "Sensor से phone: नहीं", "Phone से sensor: नहीं"] },
        { t: "Server पर नियम", say: "Detector हवा में धुआँ नापता है। Server उसे एक नंबर से मिलाता है। ज़्यादा हो, तो siren बजाता है और बाहर का दरवाज़ा खोलता है। इसके लिए किसी का जागना ज़रूरी नहीं। इस बार संदेश एक router पार करता है।", w: ["धुआँ 0.1 या ज़्यादा", "Siren चालू", "दरवाज़ा खुला"] },
        { t: "हमारी योजना", say: "हम Lab पचासी का fire alarm लेते हैं और चीज़ों और server के बीच एक router रखते हैं। फिर लोगों को अपना Wi-Fi मिलता है। एक phone detector तक जाने की कोशिश करता है और हार जाता है। आख़िर में एक पुरानी कार धुआँ छोड़ती है।", w: ["बीच में router", "लोगों का Wi-Fi", "Phone नहीं पहुँचा", "कार का धुआँ"] }
      ],
      steps: [
        { t: "Fire alarm को शहर मिला", do: ["Lab 85 की फ़ाइल खोलें और नए नाम से सेव करें।", "एक Router 2911, दूसरा Access Point और एक Smartphone जोड़ें।", "Router का G0/0 Server0 से, G0/1 पुराने access point से, G0/2 नए से, सब cross-over केबल से।"], why: "पहले सब एक नेटवर्क में थे। अब router बीच का भूरा दरवाज़ा है।" },
        { t: "तीन नेटवर्क", do: ["Router0, CLI। यह text paste करें।"], why: "10.0.0 server का, 10.0.1 चीज़ों का, 10.0.2 लोगों का। पते router देता है।" },
        { t: "भूरा दरवाज़ा", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "THINGS सिर्फ़ server 10.0.0.1 तक जा सकती हैं। CITIZENS हर जगह जा सकते हैं, पर server और चीज़ों तक नहीं।" },
        { t: "मुफ़्त Wi-Fi", do: ["Access Point1, Config, Port 1: SSID City-Free, authentication Disabled।"], why: "बिना password कोई भी आ सकता है। इसीलिए इसके पीछे के नियम इतने ज़रूरी हैं।" },
        { t: "Park में एक phone", do: ["Smartphone0, Config, Wireless0: SSID City-Free। IP Configuration: DHCP।"], why: "इसे router से 10.0.2.21 मिलता है।", say: ["मुझे एक पता चाहिए!", "आप 10.0.2.21 हैं।"] },
        { t: "Server को वापसी का रास्ता", do: ["Server0: 10.0.0.1, mask 255.255.255.0, gateway 10.0.0.254। Services, DHCP: Off।"], why: "Lab 85 में gateway की ज़रूरत नहीं थी। अब चीज़ें दूसरे नेटवर्क में हैं।" },
        { t: "चीज़ें अपना server ढूँढती हैं", do: ["Siren, Smoke और Exit देखें: Config, IoT Server, Remote Server 10.0.0.1।", "न जुड़ें, तो फ़ाइल सेव करके फिर खोलें।"], why: "Gateway अब 10.0.1.1 है, यानी router। Server का पता वही रहा।" },
        { t: "तीन हरे बिंदु", do: ["Server0, Web Browser: http://10.0.0.1। Lab 85 वाले user से login करें।"], why: "हरा मतलब: चीज़ मौजूद है और router से होकर बात कर रही है।" },
        { t: "दोनों नियम", do: ["Conditions पर क्लिक करें और मिलाएँ।"], why: "Fire: धुआँ 0.1 या ज़्यादा, siren चालू और दरवाज़ा खुला। Safe: 0.05 से कम, siren बंद।" },
        { t: "सारी बत्तियाँ हरी", do: ["Router की तीनों केबल देखें। फ़ाइल सेव करें।"], why: "शहर चल रहा है। अब जाँचते हैं कि दरवाज़ा सच में बंद है या नहीं।" },
        { t: "Phone जिज्ञासु है", do: ["Smartphone0, Command Prompt।"], why: "अपना router चार बार जवाब देता है। चीज़ 10.0.1.11 तक नहीं पहुँच सकते।", say: ["नमस्ते, smoke detector!", "यह दरवाज़ा आपके लिए नहीं है।"] },
        { t: "Control room बंद रहता है", do: ["Smartphone0, Web Browser: http://10.0.0.1"], why: "Request Timeout। आगंतुक login का पन्ना भी नहीं देखता, इसलिए password का अंदाज़ा नहीं लगा सकता।" },
        { t: "Router ने क्या देखा", do: ["Router0, CLI।"], why: "चीज़ों के 145 संदेश server तक गए। Phone की 16 कोशिशें रोकी गईं।" },
        { t: "पहले दरवाज़ा बंद करें", do: ["ALT दबाकर Exit पर क्लिक करें। Garage का दरवाज़ा बंद हो जाता है।"], why: "यह हमने ग़लती से सीखा: दरवाज़ा Lab 85 से खुला था, धुआँ उड़ गया, और alarm नहीं बजा। जाँच तभी सही है जब शुरुआत साफ़ हो।" },
        { t: "Alarm!", do: ["ALT दबाकर पुरानी कार पर क्लिक करें। वह धुआँ छोड़ती है। आधा मिनट रुकें।"], why: "Siren लाल है और दरवाज़ा खुला। आदेश दूसरे नेटवर्क से, router से होकर, ठीक ज़रूरत के पल आया।", say: ["धुआँ 0.1 से ऊपर है!", "एक चीज़ server को बुला रही है।", "Siren चालू, दरवाज़ा खोलो!", "सबको जगाओ!"] }
      ],
      fix: [["बदलाव के बाद चीज़ वापस नहीं जुड़ती", "फ़ाइल सेव करें, बंद करें और फिर खोलें। तब सब चीज़ें नया पता माँगती हैं।"], ["चीज़ों को ग़लत पता मिलता है", "Server0 पर DHCP service बंद करें। अब पते सिर्फ़ router दे।"], ["कार धुआँ छोड़ती है, पर alarm नहीं आता", "क्या दरवाज़ा बंद है? खुले दरवाज़े से धुआँ उड़ जाता है। फिर Conditions में नियम देखें।"], ["Phone server तक पहुँच जाता है", "क्या list CITIZENS, G0/2 पर in शब्द के साथ लगी है?"]],
      quiz: ["शहर 200 स्मार्ट street lamp जोड़ता है। वे किस नेटवर्क में जाएँगे, और नियमों में क्या बदलना होगा?", "चीज़ों के नेटवर्क 10.0.1.0 में। List THINGS पहले से हर चीज़ को server तक जाने देती है, इसलिए नया नियम नहीं चाहिए। बस server पर नई condition, जैसे: अँधेरा हो तो बत्ती जले।"],
      test: [
        { q: "Smoke detector कहाँ तक जा सकता है?", o: ["सिर्फ़ शहर के server तक", "हर phone तक", "पूरे internet तक"], w: "एक चीज़ के लिए एक दोस्त काफ़ी है।" },
        { q: "धुएँ की पहली जाँच क्यों नहीं चली?", o: ["दरवाज़ा खुला था और धुआँ उड़ गया", "Siren ख़राब था", "Router बंद था"], w: "जाँच हमेशा साफ़ हालत से शुरू करें।" },
        { q: "Phone को 10.0.0.1 पर क्या दिखता है?", o: ["Request Timeout", "Login का पन्ना", "Siren"], w: "उसे login का पन्ना भी नहीं दिखता।" },
        { q: "Server को अब gateway क्यों चाहिए?", o: ["चीज़ें दूसरे नेटवर्क में हैं", "वह तेज़ है", "मुफ़्त Wi-Fi के लिए"], w: "उसके बिना जवाब को रास्ता नहीं मिलता।" },
        { q: "मुफ़्त Wi-Fi में password नहीं है। शहर को क्या बचाता है?", o: ["Router के नियम", "कुछ नहीं", "Phone"], w: "उसके पीछे का दरवाज़ा बंद है।" }
      ],
      ask: [
        ["IoT device का अपना नेटवर्क क्यों हो?", "वे सस्ते हैं, कम update होते हैं, और उनके password अक्सर कमज़ोर हैं। कोई एक क़ब्ज़े में आए, तो सख़्त नियमों वाला अलग नेटवर्क नुक़सान कम रखता है।"],
        ["असली शहर में sensor कौन-सा radio इस्तेमाल करते हैं?", "अक्सर LoRaWAN या NB-IoT: छोटे संदेश, कई किलोमीटर, और सालों चलने वाली battery। Wi-Fi तेज़ है, पर ज़्यादा बिजली लेता है और दूर नहीं पहुँचता।"],
        ["MQTT क्या है?", "चीज़ों के लिए छोटा protocol। Sensor एक broker को संदेश भेजता है, और जिसने subscribe किया है उसे मिल जाता है। इससे बिजली और data बचता है।"],
        ["Server ख़राब हो तो fire alarm का क्या होगा?", "हमारे Lab में: कुछ नहीं चलेगा। असल में alarm अकेले भी चलना चाहिए, local controller, battery और तार के साथ। Cloud बस ऊपर से एक सुविधा है।"],
        ["लोगों की privacy का क्या?", "सिर्फ़ ज़रूरी चीज़ जमा करें, कम समय रखें, चेहरे नहीं बल्कि गिनती इस्तेमाल करें, और खुलकर बताएँ कि क्या नापा जाता है। GDPR या भारत का DPDP Act यही माँगते हैं।"],
        ["खुले guest Wi-Fi को कैसे बचाएँ?", "Client isolation ताकि मेहमान एक-दूसरे को न देखें, speed की सीमा, नियमों वाला पहला पन्ना, अंदर के नेटवर्क का कोई रास्ता नहीं, और बिना password encryption के लिए OWE वाला WPA3।"]
      ]
    },
    bn: {
      title: "স্মার্ট শহর", goal: "শহরের জিনিসপত্র আর মানুষের বিনামূল্যের Wi-Fi এক router-এ জুড়ুন, আর দুটিকে পুরো আলাদা রাখুন।",
      example: "আপনি পার্কে বসে শহরের বিনামূল্যের Wi-Fi ব্যবহার করছেন। একই বাতাসে পার্কিং-এর smoke detector তার বার্তা পাঠায়। আপনি যেন কখনও সেটি বন্ধ করতে না পারেন।", need: "Lab 85-এর ফাইল, একটি 2911 router, আরও একটি access point আর একটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "স্মার্ট শহরে হাজার হাজার ছোট সহায়ক থাকে: রাস্তার আলো, parking sensor, smoke detector, traffic light। আর সে মানুষকে বিনামূল্যে internet দেয়। দুটিই radio আর একই line ব্যবহার করে। মিশে গেলে phone-এর একটি মজা traffic light বন্ধ করে দিতে পারে।", w: ["শহরের জিনিস", "একটি router", "শহরের মানুষ"] },
        { t: "মেট্রো স্টেশন", say: "মেট্রো স্টেশনের কথা ভাবুন। হল দিয়ে হাজার হাজার মানুষ যায়। একটি ধূসর দরজার পিছনে control room, সেখানে signal আর fire alarm। মানুষ দরজা দেখে, কিন্তু তাদের জন্য খোলে না। দুটিই এক বাড়িতে থাকে।", w: ["হল: সবার জন্য", "একটি ধূসর দরজা", "Control room"] },
        { t: "একটি জিনিস কী করতে পারে", say: "Smoke detector-এর শুধু একজন বন্ধু লাগে: শহরের server। Web পাতা বা phone দেখার তার কোনো কারণ নেই। তাই router ঠিক এই একটি পথই খোলে। কেউ detector দখল করলেও সেটি নিয়ে কোথাও যেতে পারবে না।", w: ["Sensor থেকে server: হ্যাঁ", "Sensor থেকে phone: না", "Phone থেকে sensor: না"] },
        { t: "Server-এর নিয়ম", say: "Detector বাতাসে ধোঁয়া মাপে। Server সেটি একটি সংখ্যার সঙ্গে মেলায়। বেশি হলে siren বাজায় আর বাইরের দরজা খোলে। এর জন্য কাউকে জেগে থাকতে হয় না। এবার বার্তা একটি router পার হয়।", w: ["ধোঁয়া 0.1 বা বেশি", "Siren চালু", "দরজা খোলা"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা Lab পঁচাশির fire alarm নিই আর জিনিসপত্র ও server-এর মাঝে একটি router রাখি। তারপর মানুষ নিজেদের Wi-Fi পায়। একটি phone detector-এ যেতে চেষ্টা করে আর পারে না। শেষে একটি পুরোনো গাড়ি ধোঁয়া ছাড়ে।", w: ["মাঝে router", "মানুষের Wi-Fi", "Phone পারে না", "গাড়ির ধোঁয়া"] }
      ],
      steps: [
        { t: "Fire alarm পেল একটি শহর", do: ["Lab 85-এর ফাইল খুলুন আর নতুন নামে সেভ করুন।", "একটি Router 2911, দ্বিতীয় একটি Access Point আর একটি Smartphone যোগ করুন।", "Router-এর G0/0 Server0-তে, G0/1 পুরোনো access point-এ, G0/2 নতুনটিতে, সব cross-over কেবলে।"], why: "আগে সব এক নেটওয়ার্কে ছিল। এখন router মাঝের সেই ধূসর দরজা।" },
        { t: "তিনটি নেটওয়ার্ক", do: ["Router0, CLI। Text-টি paste করুন।"], why: "10.0.0 server-এর, 10.0.1 জিনিসের, 10.0.2 মানুষের। ঠিকানা দেয় router।" },
        { t: "ধূসর দরজা", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "THINGS শুধু server 10.0.0.1-এ যেতে পারে। CITIZENS সব জায়গায় যেতে পারে, কিন্তু server আর জিনিসপত্রে নয়।" },
        { t: "বিনামূল্যের Wi-Fi", do: ["Access Point1, Config, Port 1: SSID City-Free, authentication Disabled।"], why: "Password ছাড়াই যে কেউ আসতে পারে। তাই এর পিছনের নিয়মগুলি এত জরুরি।" },
        { t: "পার্কে একটি phone", do: ["Smartphone0, Config, Wireless0: SSID City-Free। IP Configuration: DHCP।"], why: "এটি router থেকে 10.0.2.21 পায়।", say: ["আমার একটি ঠিকানা চাই!", "আপনি 10.0.2.21।"] },
        { t: "Server ফেরার পথ শেখে", do: ["Server0: 10.0.0.1, mask 255.255.255.0, gateway 10.0.0.254। Services, DHCP: Off।"], why: "Lab 85-এ gateway লাগত না। এখন জিনিসগুলি অন্য নেটওয়ার্কে থাকে।" },
        { t: "জিনিসগুলি server খুঁজে পায়", do: ["Siren, Smoke আর Exit দেখুন: Config, IoT Server, Remote Server 10.0.0.1।", "না জুড়লে ফাইল সেভ করে আবার খুলুন।"], why: "Gateway এখন 10.0.1.1, মানে router। Server-এর ঠিকানা একই আছে।" },
        { t: "তিনটি সবুজ বিন্দু", do: ["Server0, Web Browser: http://10.0.0.1। Lab 85-এর user দিয়ে login করুন।"], why: "সবুজ মানে: জিনিসটি আছে আর router হয়ে কথা বলছে।" },
        { t: "দুটি নিয়ম", do: ["Conditions-এ ক্লিক করুন আর মিলিয়ে দেখুন।"], why: "Fire: ধোঁয়া 0.1 বা বেশি, siren চালু আর দরজা খোলা। Safe: 0.05-এর কম, siren বন্ধ।" },
        { t: "সব আলো সবুজ", do: ["Router-এর তিনটি কেবল দেখুন। ফাইল সেভ করুন।"], why: "শহর চলছে। এবার দেখি দরজা সত্যিই বন্ধ কি না।" },
        { t: "Phone-এর কৌতূহল", do: ["Smartphone0, Command Prompt।"], why: "নিজের router চারবার উত্তর দেয়। জিনিস 10.0.1.11-এ পৌঁছানো যায় না।", say: ["নমস্কার, smoke detector!", "এই দরজা আপনার জন্য নয়।"] },
        { t: "Control room বন্ধই থাকে", do: ["Smartphone0, Web Browser: http://10.0.0.1"], why: "Request Timeout। অতিথি login-এর পাতাও দেখেন না, তাই password আন্দাজ করতে পারেন না।" },
        { t: "Router কী দেখেছে", do: ["Router0, CLI।"], why: "জিনিসগুলির 145টি বার্তা server-এ গেছে। Phone-এর 16টি চেষ্টা আটকানো হয়েছে।" },
        { t: "আগে দরজা বন্ধ করুন", do: ["ALT চেপে Exit-এ ক্লিক করুন। Garage-এর দরজা বন্ধ হয়।"], why: "এটি আমরা ভুল করে শিখেছি: দরজা Lab 85 থেকে খোলা ছিল, ধোঁয়া উড়ে গেল, আর alarm বাজল না। শুরুটা পরিষ্কার হলে তবেই পরীক্ষা ঠিক।" },
        { t: "Alarm!", do: ["ALT চেপে পুরোনো গাড়িতে ক্লিক করুন। সেটি ধোঁয়া ছাড়ে। আধ মিনিট অপেক্ষা করুন।"], why: "Siren লাল আর দরজা খোলা। আদেশ এসেছে অন্য নেটওয়ার্ক থেকে, router হয়ে, ঠিক দরকারের মুহূর্তে।", say: ["ধোঁয়া 0.1-এর উপরে!", "একটি জিনিস server-কে ডাকছে।", "Siren চালু, দরজা খোলো!", "সবাইকে জাগাও!"] }
      ],
      fix: [["বদলের পরে জিনিসটি আর জোড়ে না", "ফাইল সেভ করে বন্ধ করুন, আবার খুলুন। তখন সব জিনিস নতুন ঠিকানা চায়।"], ["জিনিসগুলি ভুল ঠিকানা পায়", "Server0-তে DHCP service বন্ধ করুন। এখন ঠিকানা শুধু router দেবে।"], ["গাড়ি ধোঁয়া ছাড়ে, কিন্তু alarm আসে না", "দরজা বন্ধ তো? খোলা দরজা দিয়ে ধোঁয়া উড়ে যায়। তারপর Conditions-এ নিয়ম দেখুন।"], ["Phone server-এ পৌঁছে যায়", "List CITIZENS কি G0/2-তে in শব্দ সহ লাগানো?"]],
      quiz: ["শহর 200টি স্মার্ট street lamp যোগ করে। সেগুলি কোন নেটওয়ার্কে যাবে, আর নিয়মে কী বদলাতে হবে?", "জিনিসের নেটওয়ার্ক 10.0.1.0-তে। List THINGS আগে থেকেই প্রতিটি জিনিসকে server-এ যেতে দেয়, তাই নতুন নিয়ম লাগে না। শুধু server-এ নতুন condition, যেমন: অন্ধকার হলে আলো জ্বলবে।"],
      test: [
        { q: "Smoke detector কার কাছে যেতে পারে?", o: ["শুধু শহরের server-এ", "প্রতিটি phone-এ", "পুরো internet-এ"], w: "একটি জিনিসের জন্য একজন বন্ধুই যথেষ্ট।" },
        { q: "ধোঁয়ার প্রথম পরীক্ষা ব্যর্থ হলো কেন?", o: ["দরজা খোলা ছিল আর ধোঁয়া উড়ে গেল", "Siren খারাপ ছিল", "Router বন্ধ ছিল"], w: "পরীক্ষা সবসময় পরিষ্কার অবস্থা থেকে শুরু করুন।" },
        { q: "Phone 10.0.0.1-এ কী দেখে?", o: ["Request Timeout", "Login-এর পাতা", "Siren"], w: "সে login-এর পাতাও দেখে না।" },
        { q: "Server-এর এখন gateway লাগে কেন?", o: ["জিনিসগুলি অন্য নেটওয়ার্কে থাকে", "এটি দ্রুত", "বিনামূল্যের Wi-Fi-এর জন্য"], w: "এটি ছাড়া উত্তর পথ খুঁজে পেত না।" },
        { q: "বিনামূল্যের Wi-Fi-তে password নেই। শহরকে কী বাঁচায়?", o: ["Router-এর নিয়ম", "কিছুই না", "Phone-গুলি"], w: "তার পিছনের দরজা বন্ধ।" }
      ],
      ask: [
        ["IoT device-এর নিজের নেটওয়ার্ক কেন চাই?", "এগুলি সস্তা, কমই update হয়, আর password প্রায়ই দুর্বল। একটি দখল হলে কড়া নিয়মের আলাদা নেটওয়ার্ক ক্ষতি কম রাখে।"],
        ["আসল শহরে sensor কোন radio ব্যবহার করে?", "প্রায়ই LoRaWAN বা NB-IoT: ছোট বার্তা, বহু কিলোমিটার, আর বছরের পর বছর চলা battery। Wi-Fi দ্রুত, কিন্তু বেশি বিদ্যুৎ লাগে আর দূরে পৌঁছায় না।"],
        ["MQTT কী?", "জিনিসপত্রের জন্য একটি ছোট protocol। Sensor একটি broker-কে বার্তা পাঠায়, আর যারা subscribe করেছে তারা পায়। এতে বিদ্যুৎ আর data বাঁচে।"],
        ["Server খারাপ হলে fire alarm-এর কী হবে?", "আমাদের Lab-এ: কিছুই চলবে না। বাস্তবে alarm একাও চলতে হবে, local controller, battery আর তার দিয়ে। Cloud শুধু বাড়তি সুবিধা।"],
        ["মানুষের privacy-র কী হবে?", "শুধু দরকারিটুকু জমা করুন, অল্প সময় রাখুন, মুখ নয় সংখ্যা ব্যবহার করুন, আর খোলাখুলি বলুন কী মাপা হয়। GDPR বা ভারতের DPDP Act এটাই চায়।"],
        ["খোলা guest Wi-Fi-কে কীভাবে বাঁচাবেন?", "Client isolation যাতে অতিথিরা একে অন্যকে না দেখেন, speed-এর সীমা, নিয়ম লেখা প্রথম পাতা, ভিতরের নেটওয়ার্কে কোনো পথ নয়, আর password ছাড়া encryption-এর জন্য OWE সহ WPA3।"]
      ]
    }
  };
}
