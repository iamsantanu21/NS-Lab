{
  const A = ["Router0", "Switch0", "Phone0", "Phone1", "PC0", "Room1", "Room2", "Server0", "link", "Server0.ip"], F = [...A, "PC0.ip", "Room1.ip", "Room2.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Hotel",
    goal: "Give each hotel room internet and a telephone, and make sure that no guest can reach the room next door.",
    example: "Room 101 shares holiday photos on the laptop. Room 102 must not be able to open them, although both use the same hotel network.",
    need: "The telephone network of Lab 55 (2811 router, 3560-24PS switch, two IP phones), three PCs and one server",
    file: "96-hotel.pkt", audio: true, z: .66,
    nodes: { Server0: { x: 70, y: 106, kind: "server", ip: "203.0.113.10" }, Router0: { x: 220, y: 106, kind: "router" }, Switch0: { x: 370, y: 106, kind: "switch" }, Phone0: { x: 520, y: 106, kind: "ipphone" }, Phone1: { x: 635, y: 106, kind: "ipphone" }, PC0: { x: 230, y: 190, ip: "192.168.20.21" }, Room1: { x: 400, y: 190, ip: "192.168.30.22" }, Room2: { x: 560, y: 190, ip: "192.168.30.21" } },
    links: [["Server0", "Router0"], ["Router0", "Switch0"], ["Switch0", "Phone0"], ["Switch0", "Phone1"], ["PC0", "Switch0"], ["Room1", "Switch0"], ["Room2", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "A hotel is a house full of strangers. Every evening other people come, with laptops that nobody has checked. All want the internet at once. And the reception works in the same house with names, passports and credit cards. This calls for clear walls.", w: ["Strangers every day", "Unknown laptops", "Reception with secrets"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 10 }] },
      { t: "Doors in the corridor", say: "Each hotel room has a door to the corridor. Through the corridor you reach the exit and the reception. But there is no door from room one to room two. If you want to visit your neighbour, you cannot go through the wall. Exactly this we now build in the network.", w: ["Room 101", "Room 102", "Corridor to the exit"],
        draw: [{ k: "part", x: 175, y: 130, w: 220, h: 86, t: 0, at: 1 }, { k: "part", x: 465, y: 130, w: 220, h: 86, t: 1, at: 1 }, { k: "line", x: 175, y: 178, x2: 175, y2: 245, at: 3 }, { k: "line", x: 465, y: 178, x2: 465, y2: 245, at: 3 }, { k: "part", x: 320, y: 285, w: 510, h: 74, t: 2, key: true, at: 3 }] },
      { t: "The protected port", say: "On the switch this wall is one single word: protected. Two protected ports never talk to each other, even in the same VLAN. But they do talk to a normal port, and there the router is connected. So everybody gets the internet, and nobody gets the neighbour.", w: ["Room to room: no", "Room to router: yes"],
        draw: [{ k: "row", x: 110, y: 150, t: 0, no: true, at: 5 }, { k: "row", x: 110, y: 260, t: 1, at: 9 }] },
      { t: "Three groups", say: "The telephones, the reception and the rooms each have their own network. The telephones are already there from Lab 55. An access list keeps the rooms away from the other two. The rest, addresses and internet, works as in the small office.", w: ["Telephones: 192.168.10.x", "Reception: 192.168.20.x", "Rooms: 192.168.30.x"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 2 }, { k: "row", x: 110, y: 290, t: 2, at: 3 }] },
      { t: "Our plan", say: "We add the new networks to the router and to the switch. Then room 101 tries everything: the internet, the reception and the neighbour. At the end the guest picks up the telephone and calls the reception.", w: ["New networks", "Room 101 tries", "Call the reception"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 9 }] }
    ],
    steps: [
      { t: "The hotel", img: "01-network", hi: [25, 155, 345, 398], show: A, do: ["Open the file of Lab 55. The two telephones and the exchange are in it.", "New: PC0 for the reception on Fa0/3, Room1 on Fa0/4, Room2 on Fa0/5.", "The switch G0/1 leads to the router Fa0/0. A server at Fa0/1 of the router is the internet."], why: "The telephones keep working while we build around them." },
      { t: "The wall between the rooms", img: "02-switch", hi: C(259, 287), show: A, do: ["Multilayer Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname HotelSwitch\nvlan 10\nname DESK\nvlan 30\nname ROOMS\nint gi0/1\nswitchport trunk encapsulation dot1q\nswitchport mode trunk\nint fa0/3\nswitchport mode access\nswitchport access vlan 10\nspanning-tree portfast\nint range fa0/4 - 5\nswitchport mode access\nswitchport access vlan 30\nswitchport protected\nspanning-tree portfast\nend\nwrite", why: "The reception gets VLAN 10, the rooms VLAN 30. On both room ports stands the word protected. That is the wall. The telephones stay as they were." },
      { t: "Two new doors at the router", img: "03-router", hi: C(136, 213), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Hotel\nint fa0/0.10\nencapsulation dot1Q 10\nip address 192.168.20.1 255.255.255.0\nip nat inside\nint fa0/0.30\nencapsulation dot1Q 30\nip address 192.168.30.1 255.255.255.0\nip nat inside\nint fa0/1\nip address 203.0.113.1 255.255.255.0\nip nat outside\nno shutdown\nexit\nip dhcp excluded-address 192.168.20.1 192.168.20.20\nip dhcp excluded-address 192.168.30.1 192.168.30.20\nip dhcp pool DESK\nnetwork 192.168.20.0 255.255.255.0\ndefault-router 192.168.20.1\ndns-server 203.0.113.10\nip dhcp pool ROOMS\nnetwork 192.168.30.0 255.255.255.0\ndefault-router 192.168.30.1\ndns-server 203.0.113.10\nexit\naccess-list 1 permit 192.168.0.0 0.0.255.255\nip nat inside source list 1 interface fa0/1 overload\nip access-list extended ROOMS\ndeny ip any 192.168.10.0 0.0.0.255\ndeny ip any 192.168.20.0 0.0.0.255\npermit ip any any\nint fa0/0.30\nip access-group ROOMS in\nend\nwrite", why: "Fa0/0.10 for the reception and Fa0/0.30 for the rooms. The telephones use Fa0/0 itself, without a VLAN number. Outside is Fa0/1 with NAT." },
      { t: "The rooms and their rule", img: "04-router-list", hi: C(131, 179), show: A, do: ["Look at the end of the same text."], why: "Not to the telephones, not to the reception, but everywhere else. Every hotel needs these three lines." },
      { t: "The internet", img: "05-server", hi: [418, 172, 654, 108], show: A, do: ["Server0: 203.0.113.10, mask 255.255.255.0, gateway 203.0.113.1"], why: "One server is enough for our test." },
      { t: "The guest opens the laptop", img: "06-room", hi: [418, 170, 654, 130], show: F, do: ["Room1, Room2 and PC0: DHCP."], why: "Room1 gets 192.168.30.22, Room2 got .21 before. The reception has 192.168.20.21. The guest sets nothing by hand.",
        flow: [["Room1", "Switch0", "DHCP", "I have just arrived. An address, please.", "req", ["Room1", "Router0", "Discover"]], ["Router0", "Switch0", "DHCP", "Welcome! 192.168.30.22.", "rep", ["Router0", "Room1", "192.168.30.22"]]] },
      { t: "Three questions of the guest", img: "07-tests", hi: P(69, 320), show: F, do: ["Room1, Command Prompt."], cmd: "ping 203.0.113.10\nping 192.168.20.21\nping 192.168.30.21", why: "Internet: yes. Reception: the router says no. Neighbour: only silence, because the switch drops the message without a word. The router never hears of it.",
        flow: [["Room1", "Switch0", "ICMP", "Internet, please.", "req", ["Room1", "Server0"]], ["Router0", "Server0", "ICMP", "Of course.", "req", ["203.0.113.1", "Server0"]], ["Room1", "Switch0", "ICMP", "And the reception?", "req", ["Room1", "PC0"]], ["Router0", "Switch0", "ICMP", "No.", "rep", ["192.168.30.1", "Room1"]], ["Room1", "Switch0", "ICMP", "And my neighbour?", "req", ["Room1", "Room2"]]] },
      { t: "The proof", img: "08-proof", hi: C(137, 228), show: F, do: ["Router0, CLI."], cmd: "show access-lists ROOMS\nshow ip dhcp binding\nshow ip nat translations", why: "Four messages to the reception refused, twelve allowed. Five devices have an address: two telephones, the reception and two rooms." },
      { t: "Do the telephones still work?", img: "09-phone", hi: [740, 154, 212, 150], show: F, do: ["IP Phone0, GUI."], why: "In the display stands 1001. So the telephone has found the exchange again, although much has changed around it." },
      { t: "The guest calls the reception", img: "10-ringing", hi: [740, 154, 212, 150], show: F, do: ["Click the handset. Dial 1002."], why: "Ring Out: it rings at the other end. The guest cannot reach the PC of the reception, but can reach the person.",
        flow: [["Phone0", "Switch0", "SCCP", "1002, please.", "req", ["Phone0", "Router0", "Call to 1002"]], ["Switch0", "Phone1", "SCCP", "Ring, ring!", "req", ["Router0", "Phone1", "Ring, from 1001"]]] },
      { t: "Reception, good evening!", img: "11-connected", hi: [740, 154, 212, 150], show: F, do: ["IP Phone1, GUI. Click the handset."], why: "Connected, from 1001. One cable carries telephones, reception and guests, and still each one stays in its own world.",
        flow: [["Phone1", "Switch0", "SCCP", "Reception, good evening!", "req", ["Phone1", "Phone0", "Connected"]]] },
      { t: "Good night", img: "12-done", hi: [25, 155, 345, 398], show: F, do: ["Save the file."], why: "Strangers sleep wall to wall, and nobody can look into the laptop of another. This is a good hotel." }
    ],
    fix: [["The telephones show no number any more", "The port to the router became a trunk. The telephones need VLAN 1, which must stay the native VLAN."], ["The rooms get no address", "Is gi0/1 a trunk, and does the router have the sub-interface fa0/0.30?"], ["Room 101 still reaches room 102", "The word protected must be on both ports. On only one it has no effect."], ["The rooms reach the reception", "The access list must be on fa0/0.30 with in."]],
    quiz: ["The hotel has four floors, each with its own switch. Is switchport protected enough?", "No. Protected works only inside one switch. A guest on the first floor could still reach one on the second. Then you use private VLANs, or one VLAN per floor or room, or in the Wi-Fi the client isolation of the controller."],
    test: [
      { q: "What does protected do?", o: ["Two such ports do not talk to each other", "It makes the port faster", "It switches the port off"], a: 0, w: "It is the wall between two rooms." },
      { q: "Can room 101 use the internet?", o: ["Yes, the port to the router is normal", "No", "Only at night"], a: 0, w: "Protected and normal ports may talk." },
      { q: "Who keeps the rooms away from the reception?", o: ["The access list on the router", "The telephone", "The lift"], a: 0, w: "Different networks meet only at the router." },
      { q: "Why do telephones have their own network?", o: ["For clear voice and more safety", "Because of the colour", "They have none"], a: 0, w: "Voice does not like to wait." },
      { q: "Does protected work across two switches?", o: ["No, only inside one switch", "Yes, always", "Only with red cables"], a: 0, w: "For more switches there are private VLANs." }
    ],
    ask: [
      ["What is the difference between a protected port and a private VLAN?", "Protected ports work only inside one switch and know only yes or no. Private VLANs work over many switches and know three kinds of port: promiscuous, community and isolated."],
      ["What is a captive portal?", "The page that opens before you may use the Wi-Fi. There the guest accepts the rules or types a room number. It is not encryption: the radio itself still needs protection."],
      ["How do you stop one guest from using all the bandwidth?", "With a limit per user, on the wireless controller or with policing on the switch or router, and with QoS that puts voice and the reception first."],
      ["Why must the payment system of the hotel be separate?", "The rules of the card companies, PCI DSS, demand strict protection. The smaller the part that touches card data, the smaller the effort and the danger."],
      ["Why does the router need the native VLAN here?", "Its main interface fa0/0 sends frames without a tag. They belong to the native VLAN 1, and there are our telephones."],
      ["What must a hotel log about guest internet use?", "That depends on the law of the country. Log only what the law demands, protect it, delete it in time, and tell the guests."]
    ],
    hi: {
      title: "होटल", goal: "हर कमरे को internet और टेलीफ़ोन दें, और पक्का करें कि कोई मेहमान बग़ल के कमरे तक न पहुँचे।",
      example: "कमरा 101 laptop पर छुट्टियों की तस्वीरें share करता है। कमरा 102 उन्हें खोल न पाए, हालाँकि दोनों एक ही होटल नेटवर्क में हैं।", need: "Lab 55 का टेलीफ़ोन नेटवर्क (2811 router, 3560-24PS switch, दो IP phone), तीन PC और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "होटल अजनबियों से भरा मकान है। हर शाम नए लोग आते हैं, ऐसे laptop लेकर जिन्हें किसी ने जाँचा नहीं। सबको एक साथ internet चाहिए। और उसी मकान में reception नाम, passport और credit card के साथ काम करता है। यहाँ साफ़ दीवारें चाहिए।", w: ["हर दिन अजनबी", "अनजाने laptop", "Reception के राज़"] },
        { t: "गलियारे के दरवाज़े", say: "होटल के हर कमरे का दरवाज़ा गलियारे में खुलता है। गलियारे से आप बाहर और reception तक जाते हैं। पर कमरा एक से कमरा दो में कोई दरवाज़ा नहीं है। पड़ोसी से मिलना हो, तो दीवार के पार नहीं जा सकते। ठीक यही अब हम नेटवर्क में बनाते हैं।", w: ["कमरा 101", "कमरा 102", "बाहर जाने का गलियारा"] },
        { t: "Protected port", say: "Switch पर यह दीवार बस एक शब्द है: protected। दो protected पोर्ट कभी आपस में बात नहीं करते, चाहे VLAN एक ही हो। पर वे सामान्य पोर्ट से बात करते हैं, और वहीं router लगा है। इसलिए internet सबको मिलता है, पड़ोसी किसी को नहीं।", w: ["कमरे से कमरा: नहीं", "कमरे से router: हाँ"] },
        { t: "तीन समूह", say: "टेलीफ़ोन, reception और कमरे, तीनों का अपना-अपना नेटवर्क है। टेलीफ़ोन Lab 55 से पहले ही मौजूद हैं। एक access list कमरों को बाक़ी दोनों से दूर रखती है। बाक़ी सब, यानी पते और internet, छोटे ऑफ़िस जैसा ही है।", w: ["टेलीफ़ोन: 192.168.10.x", "Reception: 192.168.20.x", "कमरे: 192.168.30.x"] },
        { t: "हमारी योजना", say: "हम router और switch में नए नेटवर्क जोड़ते हैं। फिर कमरा 101 सब कुछ आज़माता है: internet, reception और पड़ोसी। आख़िर में मेहमान टेलीफ़ोन उठाकर reception को call करता है।", w: ["नए नेटवर्क", "कमरा 101 आज़माए", "Reception को call"] }
      ],
      steps: [
        { t: "हमारा होटल", do: ["Lab 55 की फ़ाइल खोलें। उसमें दो टेलीफ़ोन और exchange हैं।", "नया: reception का PC0 Fa0/3 पर, Room1 Fa0/4 पर, Room2 Fa0/5 पर।", "Switch का G0/1 router के Fa0/0 तक जाता है। Router के Fa0/1 पर एक server internet है।"], why: "हम आसपास बनाते रहते हैं, और टेलीफ़ोन चलते रहते हैं।" },
        { t: "कमरों के बीच की दीवार", do: ["Multilayer Switch0, CLI। यह text paste करें।"], why: "Reception को VLAN 10, कमरों को VLAN 30। दोनों कमरों के पोर्ट पर protected शब्द है। यही दीवार है। टेलीफ़ोन जैसे थे वैसे ही रहते हैं।" },
        { t: "Router पर दो नए दरवाज़े", do: ["Router0, CLI। यह text paste करें।"], why: "Reception के लिए Fa0/0.10 और कमरों के लिए Fa0/0.30। टेलीफ़ोन सीधे Fa0/0 पर चलते हैं, बिना VLAN नंबर के। बाहर की तरफ़ NAT के साथ Fa0/1 है।" },
        { t: "कमरे और उनका नियम", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "न टेलीफ़ोन तक, न reception तक, बाक़ी सब जगह। हर होटल को ये तीन लाइनें चाहिए।" },
        { t: "Internet", do: ["Server0: 203.0.113.10, mask 255.255.255.0, gateway 203.0.113.1"], why: "हमारी जाँच के लिए एक server काफ़ी है।" },
        { t: "मेहमान laptop खोलता है", do: ["Room1, Room2 और PC0: DHCP।"], why: "Room1 को 192.168.30.22 मिलता है, Room2 को पहले .21 मिला था। Reception के पास 192.168.20.21 है। मेहमान को कुछ सेट नहीं करना पड़ता।", say: ["मैं अभी आया हूँ। एक पता दीजिए।", "स्वागत है! 192.168.30.22।"] },
        { t: "मेहमान के तीन सवाल", do: ["Room1, Command Prompt।"], why: "Internet: हाँ। Reception: router मना करता है। पड़ोसी: बस ख़ामोशी, क्योंकि switch संदेश को चुपचाप गिरा देता है। Router को इसका पता ही नहीं चलता।", say: ["Internet, कृपया।", "ज़रूर।", "और reception?", "नहीं।", "और मेरा पड़ोसी?"] },
        { t: "सबूत", do: ["Router0, CLI।"], why: "Reception की ओर चार संदेश रोके, बारह जाने दिए। पाँच डिवाइस के पास पता है: दो टेलीफ़ोन, reception और दो कमरे।" },
        { t: "क्या टेलीफ़ोन अब भी चलते हैं?", do: ["IP Phone0, GUI।"], why: "Display में 1001 है। यानी टेलीफ़ोन ने exchange को फिर पा लिया, हालाँकि आसपास बहुत कुछ बदल गया है।" },
        { t: "मेहमान reception को फ़ोन करता है", do: ["Handset पर क्लिक करें। 1002 मिलाएँ।"], why: "Ring Out: दूसरी तरफ़ घंटी बज रही है। मेहमान reception के PC तक नहीं, पर वहाँ बैठे इंसान तक पहुँच सकता है।", say: ["1002, कृपया।", "ट्रिन, ट्रिन!"] },
        { t: "Reception, शुभ संध्या!", do: ["IP Phone1, GUI। Handset पर क्लिक करें।"], why: "Connected, 1001 से। एक ही केबल पर टेलीफ़ोन, reception और मेहमान चलते हैं, फिर भी हर कोई अपनी दुनिया में रहता है।", say: ["Reception, शुभ संध्या!"] },
        { t: "शुभ रात्रि", do: ["फ़ाइल सेव करें।"], why: "अजनबी दीवार से दीवार लगाकर सोते हैं, और कोई दूसरे के laptop में नहीं झाँक सकता। यही अच्छा होटल है।" }
      ],
      fix: [["टेलीफ़ोन पर अब नंबर नहीं दिखता", "Router वाला पोर्ट trunk बन गया है। टेलीफ़ोन को VLAN 1 चाहिए, जो native VLAN ही रहे।"], ["कमरों को पता नहीं मिलता", "क्या gi0/1 trunk है, और router पर sub-interface fa0/0.30 है?"], ["कमरा 101 अब भी कमरा 102 तक पहुँचता है", "Protected शब्द दोनों पोर्ट पर हो। एक पर हो, तो असर नहीं होता।"], ["कमरे reception तक पहुँच जाते हैं", "Access list fa0/0.30 पर in के साथ लगी हो।"]],
      quiz: ["होटल में चार मंज़िलें हैं, हर एक का अपना switch। क्या switchport protected काफ़ी है?", "नहीं। Protected सिर्फ़ एक switch के अंदर काम करता है। पहली मंज़िल का मेहमान दूसरी मंज़िल तक पहुँच सकता है। तब private VLAN, या हर मंज़िल या कमरे का अपना VLAN, या Wi-Fi में controller का client isolation लगाएँ।"],
      test: [
        { q: "Protected क्या करता है?", o: ["ऐसे दो पोर्ट आपस में बात नहीं करते", "पोर्ट को तेज़ करता है", "पोर्ट बंद कर देता है"], w: "वह दो कमरों के बीच की दीवार है।" },
        { q: "क्या कमरा 101 internet चला सकता है?", o: ["हाँ, router वाला पोर्ट सामान्य है", "नहीं", "सिर्फ़ रात में"], w: "Protected और सामान्य पोर्ट बात कर सकते हैं।" },
        { q: "कमरों को reception से दूर कौन रखता है?", o: ["Router की access list", "टेलीफ़ोन", "Lift"], w: "अलग नेटवर्क सिर्फ़ router पर मिलते हैं।" },
        { q: "टेलीफ़ोन का अपना नेटवर्क क्यों है?", o: ["साफ़ आवाज़ और ज़्यादा सुरक्षा के लिए", "रंग की वजह से", "उनका है ही नहीं"], w: "आवाज़ को इंतज़ार पसंद नहीं।" },
        { q: "क्या protected दो switch के बीच काम करता है?", o: ["नहीं, सिर्फ़ एक switch के अंदर", "हाँ, हमेशा", "सिर्फ़ लाल केबल से"], w: "ज़्यादा switch के लिए private VLAN है।" }
      ],
      ask: [
        ["Protected port और private VLAN में क्या फ़र्क़ है?", "Protected port एक switch के अंदर चलता है और सिर्फ़ हाँ या नहीं जानता है। Private VLAN कई switch पर चलता है और तीन तरह के पोर्ट जानता है: promiscuous, community और isolated।"],
        ["Captive portal क्या है?", "वह पन्ना जो Wi-Fi चलाने से पहले खुलता है। वहाँ मेहमान नियम मानता है या कमरे का नंबर लिखता है। यह encryption नहीं है: radio को अलग से सुरक्षा चाहिए।"],
        ["एक मेहमान सारी bandwidth न खा जाए, इसके लिए क्या करेंगे?", "हर user की सीमा, wireless controller पर या switch और router पर policing से, और QoS जो आवाज़ और reception को आगे रखे।"],
        ["होटल का payment system अलग क्यों हो?", "Card कंपनियों के नियम, PCI DSS, कड़ी सुरक्षा माँगते हैं। Card के data को जितना छोटा हिस्सा छुए, मेहनत और ख़तरा उतना कम।"],
        ["यहाँ router को native VLAN क्यों चाहिए?", "उसका मुख्य interface fa0/0 बिना tag के frame भेजता है। वे native VLAN 1 के हैं, और वहीं हमारे टेलीफ़ोन हैं।"],
        ["मेहमानों के internet का कौन-सा log रखना ज़रूरी है?", "यह देश के क़ानून पर निर्भर है। उतना ही रखें जितना क़ानून माँगे, उसे सुरक्षित रखें, समय पर मिटाएँ, और मेहमानों को बताएँ।"]
      ]
    },
    bn: {
      title: "হোটেল", goal: "প্রতিটি ঘরে internet আর টেলিফোন দিন, আর নিশ্চিত করুন কোনো অতিথি যেন পাশের ঘরে পৌঁছাতে না পারেন।",
      example: "ঘর 101 laptop-এ ছুটির ছবি share করছে। ঘর 102 যেন তা খুলতে না পারে, যদিও দুজনেই একই হোটেলের নেটওয়ার্কে।", need: "Lab 55-এর টেলিফোন নেটওয়ার্ক (2811 router, 3560-24PS switch, দুটি IP phone), তিনটি PC আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "হোটেল মানে অচেনা মানুষে ভরা একটি বাড়ি। প্রতি সন্ধ্যায় নতুন লোক আসেন, সঙ্গে এমন laptop যা কেউ পরীক্ষা করেনি। সবার একসঙ্গে internet চাই। আর একই বাড়িতে reception কাজ করে নাম, passport আর credit card নিয়ে। এখানে স্পষ্ট দেওয়াল দরকার।", w: ["রোজ অচেনা মানুষ", "অজানা laptop", "Reception-এর গোপন তথ্য"] },
        { t: "বারান্দার দরজা", say: "হোটেলের প্রতিটি ঘরের দরজা বারান্দায় খোলে। বারান্দা দিয়ে আপনি বাইরে আর reception-এ যান। কিন্তু এক নম্বর ঘর থেকে দুই নম্বর ঘরে কোনো দরজা নেই। প্রতিবেশীর কাছে দেওয়াল ভেদ করে যাওয়া যায় না। ঠিক এটাই এবার আমরা নেটওয়ার্কে বানাই।", w: ["ঘর 101", "ঘর 102", "বাইরে যাওয়ার বারান্দা"] },
        { t: "Protected port", say: "Switch-এ এই দেওয়াল মাত্র একটি শব্দ: protected। দুটি protected পোর্ট কখনও একে অন্যের সঙ্গে কথা বলে না, VLAN এক হলেও না। কিন্তু সাধারণ পোর্টের সঙ্গে বলে, আর সেখানেই router লাগানো। তাই internet সবাই পায়, প্রতিবেশীকে কেউ পায় না।", w: ["ঘর থেকে ঘর: না", "ঘর থেকে router: হ্যাঁ"] },
        { t: "তিনটি দল", say: "টেলিফোন, reception আর ঘর, প্রত্যেকের নিজের নেটওয়ার্ক। টেলিফোন Lab 55 থেকেই আছে। একটি access list ঘরগুলিকে বাকি দুটি থেকে দূরে রাখে। বাকিটা, মানে ঠিকানা আর internet, ছোট অফিসের মতোই চলে।", w: ["টেলিফোন: 192.168.10.x", "Reception: 192.168.20.x", "ঘর: 192.168.30.x"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা router আর switch-এ নতুন নেটওয়ার্ক যোগ করি। তারপর ঘর 101 সব চেষ্টা করে: internet, reception আর প্রতিবেশী। শেষে অতিথি টেলিফোন তুলে reception-এ call করেন।", w: ["নতুন নেটওয়ার্ক", "ঘর 101-এর চেষ্টা", "Reception-এ call"] }
      ],
      steps: [
        { t: "আমাদের হোটেল", do: ["Lab 55-এর ফাইল খুলুন। তাতে দুটি টেলিফোন আর exchange আছে।", "নতুন: reception-এর PC0 Fa0/3-তে, Room1 Fa0/4-এ, Room2 Fa0/5-এ।", "Switch-এর G0/1 যায় router-এর Fa0/0-তে। Router-এর Fa0/1-এ একটি server হলো internet।"], why: "আমরা চারপাশে গড়ি, আর টেলিফোন চলতেই থাকে।" },
        { t: "ঘরগুলির মাঝের দেওয়াল", do: ["Multilayer Switch0, CLI। Text-টি paste করুন।"], why: "Reception পায় VLAN 10, ঘরগুলি VLAN 30। দুটি ঘরের পোর্টেই protected শব্দটি আছে। এটাই দেওয়াল। টেলিফোন যেমন ছিল তেমনই থাকে।" },
        { t: "Router-এ দুটি নতুন দরজা", do: ["Router0, CLI। Text-টি paste করুন।"], why: "Reception-এর জন্য Fa0/0.10, ঘরগুলির জন্য Fa0/0.30। টেলিফোন সরাসরি Fa0/0-তেই চলে, VLAN নম্বর ছাড়া। বাইরের দিকে NAT-সহ Fa0/1।" },
        { t: "ঘরগুলি আর তাদের নিয়ম", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "টেলিফোনে নয়, reception-এ নয়, বাকি সব জায়গায়। প্রতিটি হোটেলের এই তিনটি লাইন চাই।" },
        { t: "Internet", do: ["Server0: 203.0.113.10, mask 255.255.255.0, gateway 203.0.113.1"], why: "আমাদের পরীক্ষার জন্য একটি server-ই যথেষ্ট।" },
        { t: "অতিথি laptop খোলেন", do: ["Room1, Room2 আর PC0: DHCP।"], why: "Room1 পায় 192.168.30.22, Room2 আগেই .21 পেয়েছে। Reception-এর 192.168.20.21। অতিথিকে হাতে কিছু বসাতে হয় না।", say: ["আমি এইমাত্র এলাম। একটি ঠিকানা দিন।", "স্বাগতম! 192.168.30.22।"] },
        { t: "অতিথির তিনটি প্রশ্ন", do: ["Room1, Command Prompt।"], why: "Internet: হ্যাঁ। Reception: router না বলে। প্রতিবেশী: শুধু নীরবতা, কারণ switch বার্তাটি চুপচাপ ফেলে দেয়। Router জানতেই পারে না।", say: ["Internet, দয়া করে।", "অবশ্যই।", "আর reception?", "না।", "আর আমার প্রতিবেশী?"] },
        { t: "প্রমাণ", do: ["Router0, CLI।"], why: "Reception-এর দিকে চারটি বার্তা আটকেছে, বারোটি গেছে। পাঁচটি ডিভাইসের ঠিকানা আছে: দুটি টেলিফোন, reception আর দুটি ঘর।" },
        { t: "টেলিফোন কি এখনও চলে?", do: ["IP Phone0, GUI।"], why: "Display-তে 1001 লেখা। মানে টেলিফোন আবার exchange খুঁজে পেয়েছে, যদিও চারপাশে অনেক কিছু বদলেছে।" },
        { t: "অতিথি reception-এ ফোন করেন", do: ["Handset-এ ক্লিক করুন। 1002 ডায়াল করুন।"], why: "Ring Out: ওপাশে ঘণ্টা বাজছে। অতিথি reception-এর PC-তে পৌঁছান না, কিন্তু মানুষটির কাছে পৌঁছান।", say: ["1002, দয়া করে।", "ক্রিং, ক্রিং!"] },
        { t: "Reception, শুভ সন্ধ্যা!", do: ["IP Phone1, GUI। Handset-এ ক্লিক করুন।"], why: "Connected, 1001 থেকে। একই কেবলে টেলিফোন, reception আর অতিথি চলে, তবু প্রত্যেকে নিজের জগতে থাকে।", say: ["Reception, শুভ সন্ধ্যা!"] },
        { t: "শুভ রাত্রি", do: ["ফাইল সেভ করুন।"], why: "অচেনা মানুষ পাশাপাশি ঘরে ঘুমান, আর কেউ অন্যের laptop দেখতে পান না। এটাই ভালো হোটেল।" }
      ],
      fix: [["টেলিফোনে আর নম্বর দেখা যায় না", "Router-এর দিকের পোর্ট trunk হয়েছে। টেলিফোনের VLAN 1 দরকার, সেটি native VLAN-ই থাকবে।"], ["ঘরগুলি ঠিকানা পায় না", "gi0/1 trunk তো, আর router-এ sub-interface fa0/0.30 আছে তো?"], ["ঘর 101 এখনও ঘর 102-এ পৌঁছায়", "Protected শব্দটি দুটি পোর্টেই থাকবে। শুধু একটিতে থাকলে কাজ হয় না।"], ["ঘরগুলি reception-এ পৌঁছে যায়", "Access list fa0/0.30-তে in দিয়ে লাগানো থাকবে।"]],
      quiz: ["হোটেলে চারটি তলা, প্রতিটির নিজের switch। Switchport protected কি যথেষ্ট?", "না। Protected শুধু একটি switch-এর ভেতরে কাজ করে। একতলার অতিথি দোতলার অতিথির কাছে পৌঁছাতে পারেন। তখন private VLAN, বা প্রতিটি তলা বা ঘরের নিজের VLAN, বা Wi-Fi-তে controller-এর client isolation লাগান।"],
      test: [
        { q: "Protected কী করে?", o: ["এমন দুটি পোর্ট একে অন্যের সঙ্গে কথা বলে না", "পোর্ট দ্রুত করে", "পোর্ট বন্ধ করে"], w: "এটি দুটি ঘরের মাঝের দেওয়াল।" },
        { q: "ঘর 101 কি internet ব্যবহার করতে পারে?", o: ["হ্যাঁ, router-এর পোর্ট সাধারণ", "না", "শুধু রাতে"], w: "Protected আর সাধারণ পোর্ট কথা বলতে পারে।" },
        { q: "ঘরগুলিকে reception থেকে দূরে রাখে কে?", o: ["Router-এর access list", "টেলিফোন", "Lift"], w: "আলাদা নেটওয়ার্ক শুধু router-এই মেলে।" },
        { q: "টেলিফোনের নিজের নেটওয়ার্ক কেন?", o: ["পরিষ্কার আওয়াজ আর বেশি নিরাপত্তার জন্য", "রঙের জন্য", "তাদের কোনোটি নেই"], w: "আওয়াজ অপেক্ষা পছন্দ করে না।" },
        { q: "Protected কি দুটি switch জুড়ে কাজ করে?", o: ["না, শুধু একটি switch-এর ভেতরে", "হ্যাঁ, সবসময়", "শুধু লাল কেবলে"], w: "বেশি switch-এর জন্য আছে private VLAN।" }
      ],
      ask: [
        ["Protected port আর private VLAN-এর তফাত কী?", "Protected port একটি switch-এর ভেতরে চলে আর শুধু হ্যাঁ বা না জানে। Private VLAN অনেক switch জুড়ে চলে আর তিন রকম পোর্ট জানে: promiscuous, community আর isolated।"],
        ["Captive portal কী?", "Wi-Fi ব্যবহারের আগে যে পাতা খোলে। সেখানে অতিথি নিয়ম মানেন বা ঘরের নম্বর লেখেন। এটি encryption নয়: radio-র আলাদা সুরক্ষা চাই।"],
        ["একজন অতিথি যেন সব bandwidth না নেন, কী করবেন?", "প্রতি user-এর সীমা, wireless controller-এ বা switch আর router-এ policing দিয়ে, আর QoS, যা আওয়াজ আর reception-কে আগে রাখে।"],
        ["হোটেলের payment system আলাদা হওয়া দরকার কেন?", "Card কোম্পানিগুলির নিয়ম, PCI DSS, কড়া সুরক্ষা চায়। Card-এর data যত ছোট অংশ ছোঁয়, খাটুনি আর বিপদ তত কম।"],
        ["এখানে router-এর native VLAN দরকার কেন?", "তার মূল interface fa0/0 tag ছাড়া frame পাঠায়। সেগুলি native VLAN 1-এর, আর সেখানেই আমাদের টেলিফোন।"],
        ["অতিথিদের internet ব্যবহারের কোন log রাখা দরকার?", "তা দেশের আইনের উপর নির্ভর করে। আইন যতটুকু চায় ততটুকুই রাখুন, সুরক্ষিত রাখুন, সময়ে মুছুন, আর অতিথিদের জানান।"]
      ]
    }
  };
}
