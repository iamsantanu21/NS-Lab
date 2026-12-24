{
  const HOME = ["Router", "PC0", "Phone", "Tablet", "air1", "air2", "link", "PC0.ip", "Router.ip"], V = [...HOME, "Visitor"], G = [...V, "air3", "Visitor.ip"], N = [...G, "Server0"], F = [...N, "Server0.ip"];
  const v = "192.168.0.105", w = "203.0.113.10", VM = "0030.F23E.6E23", PM = "00E0.8F16.B99C", SM = "0060.5CD8.A81D";
  window.LAB = {
    title: "WPA2 and guest Wi-Fi",
    goal: "Give visitors their own Wi-Fi. They get the internet, but they cannot reach your devices.",
    example: "In a hotel a guest may use the lobby and the lift. The guest does not get the key to the office.",
    need: "The home network from Lab 12, one more smartphone and one server",
    file: "51-guest-wifi.pkt", audio: true, z: .72,
    nodes: {
      Router: { x: 300, y: 112, kind: "router", ip: "192.168.0.1", mac: "0000.0C5C.B10C" }, PC0: { x: 80, y: 186, ip: "192.168.0.104", mac: PM }, Phone: { x: 220, y: 186, kind: "phone", ip: "192.168.0.100", mac: "0002.4AD2.4E35" }, Tablet: { x: 360, y: 186, kind: "tablet", ip: "192.168.0.101", mac: "00E0.B0A0.DD07" },
      Visitor: { x: 520, y: 186, kind: "phone", ip: v, mac: VM }, Server0: { x: 590, y: 104, kind: "server", ip: w, mac: SM }
    },
    links: [["PC0", "Router"], ["Router", "Phone", "air1"], ["Router", "Tablet", "air2"], ["Router", "Visitor", "air3"], ["Router", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "A friend visits you and asks: what is your Wi-Fi password? You say it. Now the phone of your friend is in your network. It can reach your computer, your printer and your camera. And if there is a virus on it, the virus is in your network too.", w: ["Your computer", "Your camera", "The phone of a friend"],
        draw: [{ k: "row", x: 110, y: 95, t: 2, at: 4 }, { k: "row", x: 110, y: 190, t: 0, no: true, at: 8 }, { k: "row", x: 110, y: 285, t: 1, no: true, at: 10 }] },
      { t: "The hotel", say: "Look at a hotel. A guest may use the lobby, the lift and the restaurant. But the door of the office stays closed. The guest is welcome, and still the office is safe. This is what we build for the Wi-Fi.", w: ["Lobby: open", "Office: closed", "Guest"],
        draw: [{ k: "house", x: 320, y: 150, t: "", z: 1.2, at: .3 }, { k: "row", x: 90, y: 330, t: 0, at: 3 }, { k: "row", x: 370, y: 330, t: 1, no: true, at: 7 }, { k: "phone", x: 90, y: 160, t: 2, at: 1.5 }] },
      { t: "One box, two Wi-Fi names", say: "One router can send out two names. The first name is for the family. The second name is for guests, and it has its own password. For the phone it looks like two different routers.", w: ["HomeNet: family", "GuestNet: guests"],
        draw: [{ k: "router", x: 320, y: 290, t: "Router", at: .3 }, { k: "wifi", x: 250, y: 215, z: 1.2, at: 2 }, { k: "wifi", x: 390, y: 215, z: 1.2, at: 4 }, { k: "part", x: 160, y: 110, w: 260, h: 62, t: 0, key: 1, at: 2.5 }, { k: "part", x: 480, y: 110, w: 260, h: 62, t: 1, at: 5 }] },
      { t: "The wall inside", say: "The important part is the wall inside the router. A message from a guest to the internet may pass. A message from a guest to the home network is thrown away. This is called guest isolation.", w: ["Internet", "Home network", "Guest"],
        draw: [{ k: "line", x: 150, y: 200, x2: 460, y2: 110, at: .5 }, { k: "phone", x: 100, y: 200, t: 2, at: .3 }, { k: "cloud", x: 520, y: 100, t: 0, at: 1 }, { k: "house", x: 520, y: 270, t: 1, z: .8, at: 1.5 }, { k: "go", icon: "letter", x: 150, y: 190, x2: 450, y2: 110, at: 4 }, { k: "go", icon: "letter", x: 150, y: 220, x2: 330, y2: 245, at: 7 }, { k: "row", x: 355, y: 250, t: "", no: true, at: 8.4 }] },
      { t: "Both need a password", say: "The guest Wi-Fi also gets WPA2 and a password. Without it the neighbours use your internet, and the messages of your guests fly open through the air. Take a different password than at home. Then you can change it after a party, and your family notices nothing.", w: ["WPA2 for both", "Two different passwords", "Change it at any time"],
        draw: [{ k: "row", y: 110, t: 0, at: 1 }, { k: "row", y: 200, t: 1, at: 8 }, { k: "row", y: 290, t: 2, at: 11 }] },
      { t: "Our plan", say: "We turn on the guest Wi-Fi and bring a visitor in. Then we test the wall: the visitor must not reach our PC, but must reach the internet. At the end we open the wall for a moment, just to see the difference.", w: ["Turn on GuestNet", "PC: must fail", "Internet: must work", "Open the wall and close it"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 2.5 }, { k: "row", y: 239, t: 2, at: 4.5 }, { k: "row", y: 316, t: 3, at: 7 }] }
    ],
    steps: [
      { t: "Start with your home network", img: "01-network", hi: [40, 186, 330, 312], show: HOME, do: ["Open the file from Lab 12.", "Check that the phone, the tablet and the PC are connected."], why: "The home Wi-Fi is called HomeNet and has a WPA2 password already. These three devices belong to the family." },
      { t: "Find the guest page", img: "02-guest", hi: [424, 278, 494, 252], show: HOME, do: ["Click the router and open the GUI tab.", "Click Wireless, then Guest Network."], why: "The router has three radios, and each one can have its own guest Wi-Fi. All are off. Look at the first line: it opens the wall between guests and home. We leave it empty." },
      { t: "Name and password for guests", img: "03-filled", hi: [424, 332, 496, 200], show: HOME, do: ["At 2.4 GHz tick Enable Guest Profile.", "Network Name: GuestNet", "Security Mode: WPA2 Personal, Passphrase: guestwifi1"], why: "WPA2 Personal is the lock with one password for all guests. This password is only for practice." },
      { t: "Save it", img: "04-save", hi: [652, 624, 118, 36], show: HOME, do: ["Scroll down.", "Click Save Settings."], why: "Without this click the router forgets everything you typed on the page." },
      { t: "A visitor comes", img: "05-visitor", hi: [414, 404, 108, 92], show: V, do: ["Place one more Smart Phone, far from the others."], why: "The new phone has no line. It does not know a name or a password. We call it Visitor. In Packet Tracer it is Smartphone1." },
      { t: "The visitor joins GuestNet", img: "06-phone", hi: [562, 164, 512, 228], show: G, do: ["Click the phone, open Config and click Wireless0.", "SSID: GuestNet", "Choose WPA2-PSK and type guestwifi1"], why: "The visitor gets the address 192.168.0.105. Here it comes from the same row as your home. Many real routers give guests a different network." },
      { t: "Can the visitor reach the router?", img: "07-router-fails", hi: [420, 160, 420, 160], show: G, do: ["Open the Command Prompt on the visitor's phone.", "Type the command."], cmd: "ping 192.168.0.1", why: "Request timed out. Even the page of the router is closed for guests. So nobody can change your settings.",
        flow: [["Visitor", "Router", "ICMP", "Router, are you there?", "req", ["Visitor", "Router"]]] },
      { t: "Can the visitor reach your PC?", img: "08-both-fail", hi: [420, 326, 420, 162], show: G, do: ["Ping the PC of the family."], cmd: "ping 192.168.0.104", why: "No answer again. The router throws the message away, although both addresses start with 192.168.0.",
        flow: [["Visitor", "Router", "ICMP", "I want to reach the PC.", "req", ["Visitor", "PC0"]]] },
      { t: "Build a small internet", img: "09-server", hi: [226, 184, 284, 96], show: N, do: ["Place a server and give it the address 203.0.113.10.", "Connect it with the port Internet of the router."], why: "The server plays the internet. The port called Internet looks out of the house." },
      { t: "The router needs an address too", img: "10-dhcp", hi: [562, 130, 500, 236], show: F, do: ["On the server open Services, then DHCP.", "Click On, then Save."], why: "The home router asks its internet company for an address. Here the server gives it one, just like the company does." },
      { t: "The internet works for the visitor", img: "11-internet", hi: [420, 452, 420, 186], show: F, do: ["Ping the server from the visitor's phone."], cmd: "ping 203.0.113.10", why: "Four answers. The guest can use the internet, but not your home. This is exactly what we want.",
        flow: [["Visitor", "Router", "ICMP", "To the internet, please.", "req", ["Visitor", "Server0"]], ["Router", "Server0", "ICMP", "You may pass.", "req", ["Router", "Server0"], ["0060.7099.7001", SM, 127, "203.0.113.1", w]], ["Server0", "Router", "ICMP", "Here is the answer.", "rep", ["Server0", "Router"], [SM, "0060.7099.7001", 128, w, "203.0.113.1"]], ["Router", "Visitor", "ICMP", "For you, visitor.", "rep", ["Server0", "Visitor"], ["0000.0C5C.B10C", VM, 127, w, v]]] },
      { t: "Open the wall, only as a test", img: "12-allow", hi: [424, 280, 328, 30], show: F, do: ["Go to the page Guest Network again.", "Tick the first line, Allow guests to see each other and access the local network.", "Click Save Settings."], why: "Now we allow what we did not want. We do it only to see what this one tick changes." },
      { t: "Now the visitor sees your PC", img: "13-open", hi: [420, 464, 420, 188], show: F, do: ["Ping the PC again."], cmd: "ping 192.168.0.104", why: "Four answers. One tick, and your guest stands in your living room. With this tick a guest Wi-Fi makes little sense.",
        flow: [["Visitor", "Router", "ICMP", "I want to reach the PC.", "req", ["Visitor", "PC0"]], ["Router", "PC0", "ICMP", "The wall is open.", "req", ["Visitor", "PC0"]], ["PC0", "Router", "ICMP", "Here is my answer.", "rep", ["PC0", "Visitor"]], ["Router", "Visitor", "ICMP", "For you, visitor.", "rep", ["PC0", "Visitor"]]] },
      { t: "Close the wall again", img: "14-closed", hi: [420, 490, 420, 162], show: F, do: ["Take the tick away and click Save Settings.", "Ping the PC once more."], cmd: "ping 192.168.0.104", why: "Request timed out. The home is safe again. Always test after a change, do not only trust the page.",
        flow: [["Visitor", "Router", "ICMP", "I want to reach the PC.", "req", ["Visitor", "PC0"]]] },
      { t: "The finished network", img: "15-done", hi: [40, 184, 480, 312], show: F, do: ["Look at the whole network and save the file."], why: "Four devices hang on one router. Three belong to the family, one is only a guest. You cannot see the wall in the picture, but you tested it." }
    ],
    fix: [["The page forgets your settings", "Scroll down and click Save Settings. If a tick is still wrong, set it once more and save again."], ["The visitor does not connect", "Name and password must be the same on both sides. GuestNet is not guestnet: big and small letters count."], ["The visitor still reaches your PC", "The first line on the page Guest Network has a tick. Or the phone is in HomeNet by mistake."], ["Nobody reaches the internet", "The router has no address on its Internet port. Check that DHCP is on at the server."]],
    quiz: ["Your television is in HomeNet. A friend in GuestNet wants to send a film to it, and it does not work. Is something broken?", "No, the wall does its work. The friend must join HomeNet for this, or you open the wall. Think first if you want that."],
    test: [
      { q: "What may a guest do?", o: ["Reach the internet", "Reach your PC", "Change the router"], a: 0, w: "The wall lets only the way to the internet open." },
      { q: "Why a different password for guests?", o: ["It makes the Wi-Fi faster", "You can change it without trouble for the family", "The router demands it"], a: 1, w: "Your own devices keep their old password." },
      { q: "What does the first line on the guest page do?", o: ["It deletes the guest Wi-Fi", "It hides the name", "It opens the wall to the home network"], a: 2, w: "In the test the visitor reached the PC with this tick." },
      { q: "Which lock did we take?", o: ["WEP", "WPA2 Personal", "No lock"], a: 1, w: "WEP is old and can be broken in minutes." },
      { q: "How do you know that the wall works?", o: ["You test it with ping", "The page looks good", "The router is new"], a: 0, w: "A test shows the truth." }
    ],
    ask: [
      ["What is guest isolation?", "The router or access point drops traffic from guests to the internal network, and often between guests too. Only the way to the internet stays open."],
      ["How is guest Wi-Fi built in a company?", "The guest SSID is put into its own VLAN with its own subnet. A firewall or an access list allows only the way to the internet, often with a login page."],
      ["What is the difference between WPA2 Personal and WPA2 Enterprise?", "Personal uses one shared password for all. Enterprise gives every user an own login and checks it with a RADIUS server."],
      ["Why is WEP not safe?", "It uses RC4 with a short start value of 24 bits that repeats. With enough collected frames the key can be calculated in minutes."],
      ["What does WPA3 do better?", "It uses SAE instead of the simple handshake. Someone who records the traffic cannot try passwords offline any more."],
      ["Is a hidden SSID a protection?", "No. The name still travels in other frames, for example when a device connects. Good protection comes from WPA2 or WPA3 with a strong password."]
    ],
    hi: {
      title: "WPA2 और मेहमानों का Wi-Fi", goal: "मेहमानों को अलग Wi-Fi दें। उन्हें इंटरनेट मिले, पर वे आपके डिवाइस तक न पहुँचें।",
      example: "होटल में मेहमान लॉबी और लिफ़्ट इस्तेमाल कर सकता है। पर उसे दफ़्तर की चाबी नहीं मिलती।", need: "लैब 12 का घर वाला नेटवर्क, एक और smartphone और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक दोस्त घर आता है और पूछता है: Wi-Fi का पासवर्ड क्या है? आप बता देते हैं। अब दोस्त का फ़ोन आपके नेटवर्क में है। वह आपके कंप्यूटर, प्रिंटर और कैमरे तक पहुँच सकता है। और अगर उसमें वायरस है, तो वायरस भी आपके नेटवर्क में है।", w: ["आपका कंप्यूटर", "आपका कैमरा", "दोस्त का फ़ोन"] },
        { t: "होटल", say: "एक होटल देखिए। मेहमान लॉबी, लिफ़्ट और रेस्टोरेंट इस्तेमाल कर सकता है। पर दफ़्तर का दरवाज़ा बंद रहता है। मेहमान का स्वागत है, फिर भी दफ़्तर सुरक्षित है। Wi-Fi के लिए हम यही बनाते हैं।", w: ["लॉबी: खुली", "दफ़्तर: बंद", "मेहमान"] },
        { t: "एक डिब्बा, दो Wi-Fi नाम", say: "एक router दो नाम भेज सकता है। पहला नाम परिवार के लिए है। दूसरा नाम मेहमानों के लिए है, और उसका अपना पासवर्ड है। फ़ोन को यह दो अलग router जैसा दिखता है।", w: ["HomeNet: परिवार", "GuestNet: मेहमान"] },
        { t: "अंदर की दीवार", say: "असली बात router के अंदर की दीवार है। मेहमान का संदेश इंटरनेट तक जा सकता है। मेहमान का संदेश घर के नेटवर्क की तरफ़ जाए, तो फेंक दिया जाता है। इसे guest isolation कहते हैं।", w: ["इंटरनेट", "घर का नेटवर्क", "मेहमान"] },
        { t: "दोनों को पासवर्ड चाहिए", say: "मेहमानों के Wi-Fi पर भी WPA2 और पासवर्ड लगता है। नहीं तो पड़ोसी आपका इंटरनेट चलाएँगे, और मेहमानों के संदेश हवा में खुले उड़ेंगे। घर से अलग पासवर्ड रखें। तब दावत के बाद आप उसे बदल सकते हैं, और परिवार को पता भी नहीं चलेगा।", w: ["दोनों पर WPA2", "दो अलग पासवर्ड", "कभी भी बदलें"] },
        { t: "हमारी योजना", say: "हम मेहमानों का Wi-Fi चालू करते हैं और एक मेहमान को जोड़ते हैं। फिर दीवार जाँचते हैं: मेहमान हमारे PC तक न पहुँचे, पर इंटरनेट तक पहुँचे। आख़िर में हम दीवार एक पल के लिए खोलते हैं, सिर्फ़ फ़र्क़ देखने के लिए।", w: ["GuestNet चालू करें", "PC: नहीं पहुँचना चाहिए", "इंटरनेट: चलना चाहिए", "दीवार खोलें, फिर बंद करें"] }
      ],
      steps: [
        { t: "घर के नेटवर्क से शुरू करें", do: ["लैब 12 की फ़ाइल खोलें।", "देखें कि फ़ोन, tablet और PC जुड़े हैं।"], why: "घर के Wi-Fi का नाम HomeNet है और उस पर WPA2 पासवर्ड पहले से है। ये तीनों डिवाइस परिवार के हैं।" },
        { t: "मेहमानों वाला page ढूँढें", do: ["Router पर क्लिक करें और GUI टैब खोलें।", "Wireless, फिर Guest Network पर क्लिक करें।"], why: "Router में तीन रेडियो हैं, और हर एक का अपना guest Wi-Fi हो सकता है। अभी सब बंद हैं। पहली लाइन देखें: वह मेहमान और घर के बीच की दीवार खोलती है। उसे हम ख़ाली छोड़ते हैं।" },
        { t: "मेहमानों के लिए नाम और पासवर्ड", do: ["2.4 GHz पर Enable Guest Profile पर टिक लगाएँ।", "Network Name: GuestNet", "Security Mode: WPA2 Personal, Passphrase: guestwifi1"], why: "WPA2 Personal वह ताला है जिसमें सब मेहमानों का एक ही पासवर्ड होता है। यह पासवर्ड सिर्फ़ अभ्यास के लिए है।" },
        { t: "सेव करें", do: ["नीचे जाएँ।", "Save Settings पर क्लिक करें।"], why: "इस क्लिक के बिना router page पर लिखा सब भूल जाता है।" },
        { t: "एक मेहमान आता है", do: ["एक और Smart Phone रखें, बाक़ी से दूर।"], why: "नए फ़ोन पर कोई लाइन नहीं है। उसे न नाम पता है, न पासवर्ड। हम उसे Visitor कहते हैं। Packet Tracer में वह Smartphone1 है।" },
        { t: "मेहमान GuestNet से जुड़ता है", do: ["फ़ोन पर क्लिक करें, Config खोलें और Wireless0 पर क्लिक करें।", "SSID: GuestNet", "WPA2-PSK चुनें और guestwifi1 लिखें"], why: "मेहमान को पता 192.168.0.105 मिलता है। यहाँ वह घर वाली क़तार से ही आता है। कई असली router मेहमानों को अलग नेटवर्क देते हैं।" },
        { t: "क्या मेहमान router तक पहुँचता है?", do: ["मेहमान के फ़ोन पर Command Prompt खोलें।", "कमांड लिखें।"], why: "Request timed out। Router का page भी मेहमानों के लिए बंद है। इसलिए कोई आपकी सेटिंग नहीं बदल सकता।", say: ["Router, क्या आप वहाँ हैं?"] },
        { t: "क्या मेहमान आपके PC तक पहुँचता है?", do: ["परिवार के PC को ping करें।"], why: "फिर कोई जवाब नहीं। Router संदेश फेंक देता है, जबकि दोनों पते 192.168.0 से शुरू होते हैं।", say: ["मुझे PC तक जाना है।"] },
        { t: "एक छोटा इंटरनेट बनाएँ", do: ["एक server रखें और उसे पता 203.0.113.10 दें।", "उसे router के Internet पोर्ट से जोड़ें।"], why: "Server यहाँ इंटरनेट है। Internet नाम का पोर्ट घर से बाहर की तरफ़ है।" },
        { t: "Router को भी पता चाहिए", do: ["Server पर Services, फिर DHCP खोलें।", "On पर, फिर Save पर क्लिक करें।"], why: "घर का router अपना पता इंटरनेट कंपनी से माँगता है। यहाँ server उसे पता देता है, ठीक कंपनी की तरह।" },
        { t: "मेहमान का इंटरनेट चलता है", do: ["मेहमान के फ़ोन से server को ping करें।"], why: "चार जवाब। मेहमान इंटरनेट चला सकता है, पर आपके घर में नहीं आ सकता। हमें ठीक यही चाहिए।", say: ["इंटरनेट तक, प्लीज़।", "आप जा सकते हैं।", "यह रहा जवाब।", "आपके लिए, मेहमान।"] },
        { t: "दीवार खोलें, सिर्फ़ जाँच के लिए", do: ["Guest Network page पर फिर जाएँ।", "पहली लाइन पर टिक लगाएँ, Allow guests to see each other and access the local network।", "Save Settings पर क्लिक करें।"], why: "अब हम वही होने देते हैं जो हम नहीं चाहते थे। बस यह देखने के लिए कि यह एक टिक क्या बदलता है।" },
        { t: "अब मेहमान को आपका PC दिखता है", do: ["PC को फिर ping करें।"], why: "चार जवाब। एक टिक, और मेहमान आपके कमरे में खड़ा है। इस टिक के साथ guest Wi-Fi का ज़्यादा मतलब नहीं रहता।", say: ["मुझे PC तक जाना है।", "दीवार खुली है।", "यह रहा मेरा जवाब।", "आपके लिए, मेहमान।"] },
        { t: "दीवार फिर बंद करें", do: ["टिक हटाएँ और Save Settings पर क्लिक करें।", "PC को एक बार और ping करें।"], why: "Request timed out। घर फिर सुरक्षित है। हर बदलाव के बाद जाँचें, सिर्फ़ page पर भरोसा न करें।", say: ["मुझे PC तक जाना है।"] },
        { t: "तैयार नेटवर्क", do: ["पूरा नेटवर्क देखें और फ़ाइल सेव करें।"], why: "एक router से चार डिवाइस जुड़े हैं। तीन परिवार के हैं, एक सिर्फ़ मेहमान है। दीवार तस्वीर में नहीं दिखती, पर आपने उसे जाँच लिया है।" }
      ],
      fix: [["Page आपकी सेटिंग भूल जाता है", "नीचे जाकर Save Settings पर क्लिक करें। टिक अब भी ग़लत है, तो उसे फिर लगाकर दोबारा सेव करें।"], ["मेहमान नहीं जुड़ता", "नाम और पासवर्ड दोनों तरफ़ एक जैसे हों। GuestNet और guestnet एक नहीं हैं: बड़े और छोटे अक्षर मायने रखते हैं।"], ["मेहमान अब भी आपके PC तक पहुँचता है", "Guest Network page की पहली लाइन पर टिक लगा है। या फ़ोन ग़लती से HomeNet में है।"], ["कोई भी इंटरनेट तक नहीं पहुँचता", "Router के Internet पोर्ट पर पता नहीं है। देखें कि server पर DHCP चालू है।"]],
      quiz: ["आपका टीवी HomeNet में है। GuestNet में बैठा दोस्त उस पर फ़िल्म भेजना चाहता है, पर नहीं होता। क्या कुछ ख़राब है?", "नहीं, दीवार अपना काम कर रही है। इसके लिए दोस्त को HomeNet से जुड़ना होगा, या आप दीवार खोलें। पहले सोच लें कि आप यह चाहते हैं या नहीं।"],
      test: [
        { q: "मेहमान क्या कर सकता है?", o: ["इंटरनेट तक पहुँचना", "आपके PC तक पहुँचना", "Router बदलना"], w: "दीवार सिर्फ़ इंटरनेट का रास्ता खुला रखती है।" },
        { q: "मेहमानों का पासवर्ड अलग क्यों?", o: ["Wi-Fi तेज़ हो जाता है", "परिवार को परेशान किए बिना उसे बदल सकते हैं", "Router ऐसा माँगता है"], w: "आपके अपने डिवाइस पुराना पासवर्ड रखते हैं।" },
        { q: "Guest page की पहली लाइन क्या करती है?", o: ["Guest Wi-Fi मिटाती है", "नाम छिपाती है", "घर के नेटवर्क की दीवार खोलती है"], w: "जाँच में इसी टिक से मेहमान PC तक पहुँचा।" },
        { q: "हमने कौन-सा ताला लिया?", o: ["WEP", "WPA2 Personal", "कोई ताला नहीं"], w: "WEP पुराना है और मिनटों में टूट सकता है।" },
        { q: "कैसे पता चले कि दीवार काम करती है?", o: ["Ping से जाँचकर", "Page अच्छा दिखता है", "Router नया है"], w: "जाँच से ही सच पता चलता है।" }
      ],
      ask: [
        ["Guest isolation क्या है?", "Router या access point मेहमानों का traffic अंदर के नेटवर्क में नहीं जाने देता, और अक्सर मेहमानों के बीच भी नहीं। सिर्फ़ इंटरनेट का रास्ता खुला रहता है।"],
        ["कंपनी में guest Wi-Fi कैसे बनता है?", "Guest SSID को उसके अपने VLAN और subnet में रखते हैं। Firewall या access list सिर्फ़ इंटरनेट का रास्ता देती है, अक्सर login page के साथ।"],
        ["WPA2 Personal और WPA2 Enterprise में क्या फ़र्क़ है?", "Personal में सबका एक साझा पासवर्ड है। Enterprise में हर user का अपना login है, जिसे RADIUS server जाँचता है।"],
        ["WEP सुरक्षित क्यों नहीं है?", "वह RC4 और 24 bit का छोटा शुरुआती मान लेता है जो दोहराया जाता है। काफ़ी frame जमा करके key मिनटों में निकाली जा सकती है।"],
        ["WPA3 में क्या बेहतर है?", "वह सीधे handshake की जगह SAE लेता है। Traffic रिकॉर्ड करने वाला अब offline पासवर्ड नहीं आज़मा सकता।"],
        ["क्या छिपा हुआ SSID सुरक्षा देता है?", "नहीं। नाम दूसरे frame में फिर भी जाता है, जैसे डिवाइस के जुड़ते समय। असली सुरक्षा WPA2 या WPA3 और मज़बूत पासवर्ड से आती है।"]
      ]
    },
    bn: {
      title: "WPA2 আর অতিথিদের Wi-Fi", goal: "অতিথিদের আলাদা Wi-Fi দিন। তারা ইন্টারনেট পাবে, কিন্তু আপনার ডিভাইসে পৌঁছাবে না।",
      example: "হোটেলে অতিথি লবি আর লিফট ব্যবহার করতে পারে। কিন্তু অফিসের চাবি পায় না।", need: "ল্যাব 12-র বাড়ির নেটওয়ার্ক, আরও একটি smartphone আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "এক বন্ধু বাড়ি এসে জিজ্ঞেস করে: Wi-Fi-এর পাসওয়ার্ড কী? আপনি বলে দেন। এখন বন্ধুর ফোন আপনার নেটওয়ার্কে। সেটি আপনার কম্পিউটার, প্রিন্টার আর ক্যামেরায় পৌঁছাতে পারে। আর তাতে ভাইরাস থাকলে, ভাইরাসও আপনার নেটওয়ার্কে।", w: ["আপনার কম্পিউটার", "আপনার ক্যামেরা", "বন্ধুর ফোন"] },
        { t: "হোটেল", say: "একটি হোটেল দেখুন। অতিথি লবি, লিফট আর রেস্তোরাঁ ব্যবহার করতে পারে। কিন্তু অফিসের দরজা বন্ধ থাকে। অতিথি স্বাগত, তবু অফিস নিরাপদ। Wi-Fi-এর জন্য আমরা ঠিক এটাই বানাই।", w: ["লবি: খোলা", "অফিস: বন্ধ", "অতিথি"] },
        { t: "একটি বাক্স, দুটি Wi-Fi নাম", say: "একটি router দুটি নাম পাঠাতে পারে। প্রথম নামটি পরিবারের জন্য। দ্বিতীয় নামটি অতিথিদের জন্য, তার নিজের পাসওয়ার্ড আছে। ফোনের কাছে এটি দুটি আলাদা router-এর মতো দেখায়।", w: ["HomeNet: পরিবার", "GuestNet: অতিথি"] },
        { t: "ভেতরের দেওয়াল", say: "আসল কথা হলো router-এর ভেতরের দেওয়াল। অতিথির বার্তা ইন্টারনেটে যেতে পারে। অতিথির বার্তা বাড়ির নেটওয়ার্কের দিকে গেলে ফেলে দেওয়া হয়। একে বলে guest isolation।", w: ["ইন্টারনেট", "বাড়ির নেটওয়ার্ক", "অতিথি"] },
        { t: "দুটিতেই পাসওয়ার্ড চাই", say: "অতিথিদের Wi-Fi-তেও WPA2 আর পাসওয়ার্ড লাগে। নইলে প্রতিবেশীরা আপনার ইন্টারনেট চালাবে, আর অতিথিদের বার্তা হাওয়ায় খোলা উড়বে। বাড়ির থেকে আলাদা পাসওয়ার্ড নিন। তখন অনুষ্ঠানের পরে সেটি বদলাতে পারবেন, পরিবার টেরও পাবে না।", w: ["দুটিতেই WPA2", "দুটি আলাদা পাসওয়ার্ড", "যখন খুশি বদলান"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা অতিথিদের Wi-Fi চালু করি আর একজন অতিথিকে জুড়ি। তারপর দেওয়াল পরীক্ষা করি: অতিথি যেন আমাদের PC-তে না পৌঁছায়, কিন্তু ইন্টারনেটে পৌঁছায়। শেষে এক মুহূর্তের জন্য দেওয়াল খুলি, শুধু তফাত দেখতে।", w: ["GuestNet চালু করুন", "PC: পৌঁছানো চলবে না", "ইন্টারনেট: চলতে হবে", "দেওয়াল খুলুন, আবার বন্ধ করুন"] }
      ],
      steps: [
        { t: "বাড়ির নেটওয়ার্ক দিয়ে শুরু", do: ["ল্যাব 12-র ফাইলটি খুলুন।", "দেখুন ফোন, tablet আর PC জোড়া আছে কি না।"], why: "বাড়ির Wi-Fi-এর নাম HomeNet, তাতে WPA2 পাসওয়ার্ড আগে থেকেই আছে। এই তিনটি ডিভাইস পরিবারের।" },
        { t: "অতিথিদের page খুঁজুন", do: ["Router-এ ক্লিক করে GUI ট্যাব খুলুন।", "Wireless, তারপর Guest Network-এ ক্লিক করুন।"], why: "Router-এ তিনটি রেডিও আছে, প্রতিটির নিজের guest Wi-Fi হতে পারে। এখন সব বন্ধ। প্রথম লাইনটি দেখুন: সেটি অতিথি আর বাড়ির মাঝের দেওয়াল খোলে। সেটি আমরা ফাঁকা রাখি।" },
        { t: "অতিথিদের নাম আর পাসওয়ার্ড", do: ["2.4 GHz-এ Enable Guest Profile-এ টিক দিন।", "Network Name: GuestNet", "Security Mode: WPA2 Personal, Passphrase: guestwifi1"], why: "WPA2 Personal হলো সেই তালা যেখানে সব অতিথির একটিই পাসওয়ার্ড। এই পাসওয়ার্ড শুধু অভ্যাসের জন্য।" },
        { t: "সেভ করুন", do: ["নিচে যান।", "Save Settings-এ ক্লিক করুন।"], why: "এই ক্লিক ছাড়া router page-এ লেখা সব ভুলে যায়।" },
        { t: "একজন অতিথি এলেন", do: ["আরও একটি Smart Phone রাখুন, অন্যদের থেকে দূরে।"], why: "নতুন ফোনে কোনো লাইন নেই। সে নামও জানে না, পাসওয়ার্ডও না। আমরা তাকে বলি Visitor। Packet Tracer-এ সেটি Smartphone1।" },
        { t: "অতিথি GuestNet-এ জোড়ে", do: ["ফোনে ক্লিক করুন, Config খুলুন আর Wireless0-তে ক্লিক করুন।", "SSID: GuestNet", "WPA2-PSK বেছে guestwifi1 লিখুন"], why: "অতিথি ঠিকানা পায় 192.168.0.105। এখানে সেটি বাড়ির সারি থেকেই আসে। অনেক আসল router অতিথিদের আলাদা নেটওয়ার্ক দেয়।" },
        { t: "অতিথি কি router-এ পৌঁছায়?", do: ["অতিথির ফোনে Command Prompt খুলুন।", "কমান্ডটি লিখুন।"], why: "Request timed out। Router-এর page-ও অতিথিদের জন্য বন্ধ। তাই কেউ আপনার সেটিং বদলাতে পারে না।", say: ["Router, আপনি কি আছেন?"] },
        { t: "অতিথি কি আপনার PC-তে পৌঁছায়?", do: ["পরিবারের PC-কে ping করুন।"], why: "আবার উত্তর নেই। Router বার্তাটি ফেলে দেয়, যদিও দুটি ঠিকানাই 192.168.0 দিয়ে শুরু।", say: ["আমি PC-তে যেতে চাই।"] },
        { t: "ছোট একটি ইন্টারনেট বানান", do: ["একটি server রাখুন আর ঠিকানা দিন 203.0.113.10।", "সেটি router-এর Internet পোর্টে জুড়ুন।"], why: "Server এখানে ইন্টারনেট সাজে। Internet নামের পোর্টটি বাড়ির বাইরের দিকে।" },
        { t: "Router-এরও ঠিকানা চাই", do: ["Server-এ Services, তারপর DHCP খুলুন।", "On-এ, তারপর Save-এ ক্লিক করুন।"], why: "বাড়ির router তার ঠিকানা চায় ইন্টারনেট কোম্পানির কাছে। এখানে server তাকে ঠিকানা দেয়, ঠিক কোম্পানির মতো।" },
        { t: "অতিথির ইন্টারনেট চলে", do: ["অতিথির ফোন থেকে server-কে ping করুন।"], why: "চারটি উত্তর। অতিথি ইন্টারনেট চালাতে পারে, কিন্তু আপনার বাড়িতে ঢুকতে পারে না। আমরা ঠিক এটাই চাই।", say: ["ইন্টারনেটে যাব।", "আপনি যেতে পারেন।", "এই যে উত্তর।", "আপনার জন্য, অতিথি।"] },
        { t: "দেওয়াল খুলুন, শুধু পরীক্ষার জন্য", do: ["আবার Guest Network page-এ যান।", "প্রথম লাইনে টিক দিন, Allow guests to see each other and access the local network।", "Save Settings-এ ক্লিক করুন।"], why: "এবার আমরা সেটাই হতে দিই যা চাইনি। শুধু দেখার জন্য, এই একটি টিক কী বদলায়।" },
        { t: "এখন অতিথি আপনার PC দেখে", do: ["PC-কে আবার ping করুন।"], why: "চারটি উত্তর। একটি টিক, আর অতিথি আপনার ঘরে দাঁড়িয়ে। এই টিক থাকলে guest Wi-Fi-এর বিশেষ মানে থাকে না।", say: ["আমি PC-তে যেতে চাই।", "দেওয়াল খোলা।", "এই যে আমার উত্তর।", "আপনার জন্য, অতিথি।"] },
        { t: "দেওয়াল আবার বন্ধ করুন", do: ["টিক তুলে দিন আর Save Settings-এ ক্লিক করুন।", "PC-কে আরেকবার ping করুন।"], why: "Request timed out। বাড়ি আবার নিরাপদ। প্রতিটি বদলের পরে পরীক্ষা করুন, শুধু page-এ ভরসা করবেন না।", say: ["আমি PC-তে যেতে চাই।"] },
        { t: "তৈরি নেটওয়ার্ক", do: ["পুরো নেটওয়ার্ক দেখুন আর ফাইলটি সেভ করুন।"], why: "একটি router-এ চারটি ডিভাইস। তিনটি পরিবারের, একটি শুধু অতিথি। ছবিতে দেওয়াল দেখা যায় না, কিন্তু আপনি তা পরীক্ষা করেছেন।" }
      ],
      fix: [["Page আপনার সেটিং ভুলে যায়", "নিচে গিয়ে Save Settings-এ ক্লিক করুন। টিক এখনও ভুল থাকলে আবার ঠিক করে সেভ করুন।"], ["অতিথি জোড়ে না", "নাম আর পাসওয়ার্ড দুদিকে একই হতে হবে। GuestNet আর guestnet এক নয়: বড় আর ছোট অক্ষর আলাদা।"], ["অতিথি এখনও আপনার PC-তে পৌঁছায়", "Guest Network page-এর প্রথম লাইনে টিক আছে। অথবা ফোনটি ভুল করে HomeNet-এ আছে।"], ["কেউ ইন্টারনেটে পৌঁছায় না", "Router-এর Internet পোর্টে ঠিকানা নেই। দেখুন server-এ DHCP চালু আছে কি না।"]],
      quiz: ["আপনার টিভি HomeNet-এ। GuestNet-এ থাকা বন্ধু তাতে একটি সিনেমা পাঠাতে চায়, কিন্তু হয় না। কিছু কি খারাপ?", "না, দেওয়াল নিজের কাজ করছে। এর জন্য বন্ধুকে HomeNet-এ আসতে হবে, অথবা আপনি দেওয়াল খুলবেন। আগে ভাবুন আপনি তা চান কি না।"],
      test: [
        { q: "অতিথি কী করতে পারে?", o: ["ইন্টারনেটে পৌঁছাতে", "আপনার PC-তে পৌঁছাতে", "Router বদলাতে"], w: "দেওয়াল শুধু ইন্টারনেটের পথ খোলা রাখে।" },
        { q: "অতিথিদের আলাদা পাসওয়ার্ড কেন?", o: ["Wi-Fi দ্রুত হয়", "পরিবারকে বিরক্ত না করে বদলানো যায়", "Router তা চায়"], w: "আপনার নিজের ডিভাইসে পুরোনো পাসওয়ার্ডই থাকে।" },
        { q: "Guest page-এর প্রথম লাইন কী করে?", o: ["Guest Wi-Fi মুছে দেয়", "নাম লুকায়", "বাড়ির নেটওয়ার্কের দেওয়াল খোলে"], w: "পরীক্ষায় এই টিক দিয়েই অতিথি PC-তে পৌঁছেছিল।" },
        { q: "আমরা কোন তালা নিলাম?", o: ["WEP", "WPA2 Personal", "কোনো তালা নয়"], w: "WEP পুরোনো, কয়েক মিনিটেই ভাঙা যায়।" },
        { q: "কীভাবে জানবেন দেওয়াল কাজ করছে?", o: ["Ping দিয়ে পরীক্ষা করে", "Page দেখতে ভালো", "Router নতুন"], w: "পরীক্ষাতেই সত্যি জানা যায়।" }
      ],
      ask: [
        ["Guest isolation কী?", "Router বা access point অতিথিদের traffic ভেতরের নেটওয়ার্কে যেতে দেয় না, প্রায়ই অতিথিদের মধ্যেও না। শুধু ইন্টারনেটের পথ খোলা থাকে।"],
        ["কোম্পানিতে guest Wi-Fi কীভাবে বানানো হয়?", "Guest SSID-কে নিজের VLAN আর subnet-এ রাখা হয়। Firewall বা access list শুধু ইন্টারনেটের পথ দেয়, প্রায়ই একটি login page সহ।"],
        ["WPA2 Personal আর WPA2 Enterprise-এর তফাত কী?", "Personal-এ সবার একটিই পাসওয়ার্ড। Enterprise-এ প্রত্যেক user-এর নিজের login, যা RADIUS server যাচাই করে।"],
        ["WEP নিরাপদ নয় কেন?", "এটি RC4 আর 24 bit-এর ছোট শুরুর মান নেয়, যা বারবার ফিরে আসে। যথেষ্ট frame জমিয়ে কয়েক মিনিটে key বের করা যায়।"],
        ["WPA3-তে কী ভালো?", "এটি সরল handshake-এর বদলে SAE নেয়। কেউ traffic রেকর্ড করলেও আর offline-এ পাসওয়ার্ড চেষ্টা করতে পারে না।"],
        ["লুকানো SSID কি সুরক্ষা দেয়?", "না। নামটি অন্য frame-এ তবু যায়, যেমন ডিভাইস জোড়ার সময়। আসল সুরক্ষা আসে WPA2 বা WPA3 আর শক্ত পাসওয়ার্ড থেকে।"]
      ]
    }
  };
}
