{
  const N = ["Phone0", "Phone1", "Tower", "Office", "Server0", "link", "air1", "air2"], O = [...N, "Office.ip"], S = [...O, "Server0.ip"], F = [...S, "Phone0.ip", "Phone1.ip"];
  const CM = "000D.BD30.49E7", BM = "0001.9714.A701", P0 = "00D0.FFAB.6E93", SM = "0002.16AA.5BEB", p = "172.16.1.100", s = "203.0.113.10";
  const go = m => ["Phone0", "Server0", m], back = m => ["Server0", "Phone0", m], a = [P0, CM, 128, p, s], b = [BM, SM, 127, p, s], c = [SM, BM, 128, s, p], d = [CM, P0, 127, s, p];
  const trip = (k, q, r, x, y) => [["Phone0", "Tower", k, q, "req", go(x), a], ["Tower", "Office", k, "I only carry it.", "req", go(x), a], ["Office", "Server0", k, "Out to the internet.", "req", go(x), b], ["Server0", "Office", k, r, "rep", back(y), c], ["Office", "Tower", k, "For Smartphone0.", "rep", back(y), d], ["Tower", "Phone0", k, "Your answer.", "rep", back(y), d]];
  window.LAB = {
    title: "Cellular network",
    goal: "See how a phone gets internet without Wi-Fi: over a cell tower and the office behind it.",
    example: "A cell tower is like a postbox in your street. It does not read letters. It only brings them to the post office.",
    need: "One cell tower, one central office server, one server, two smartphones",
    file: "54-cellular.pkt", audio: true, z: .72,
    nodes: { Tower: { x: 185, y: 116, kind: "tower" }, Office: { x: 400, y: 112, kind: "router", ip: "172.16.1.1", mac: CM }, Server0: { x: 610, y: 112, kind: "server", ip: s, mac: SM }, Phone0: { x: 80, y: 188, kind: "phone", ip: p, mac: P0 }, Phone1: { x: 290, y: 188, kind: "phone", ip: "172.16.1.101", mac: "0001.9668.CDD3" } },
    links: [["Phone0", "Tower", "air1"], ["Phone1", "Tower", "air2"], ["Tower", "Office"], ["Office", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "Your Wi-Fi ends at the garden gate. But on the bus, in the train and in the park your phone still has internet. No router of yours is near. So who carries your messages there?", w: ["At home: Wi-Fi", "On the bus: who helps?"],
        draw: [{ k: "house", x: 130, y: 180, t: "", at: .3 }, { k: "wifi", x: 215, y: 130, at: .8 }, { k: "phone", x: 480, y: 180, t: "", at: 3 }, { k: "text", x: 130, y: 290, t: 0, at: 1 }, { k: "text", x: 480, y: 290, t: 1, at: 5 }] },
      { t: "The postbox in your street", say: "Think of a postbox. There is one in every area. You throw in your letter, and you do not care which box it is. The box does not read the letter. It only brings it to the post office, and the post office knows the way into the world.", w: ["Postbox: the tower", "Post office: the central office"],
        draw: [{ k: "line", x: 150, y: 170, x2: 438, y2: 170, at: .5 }, { k: "part", x: 140, y: 170, w: 150, h: 80, f: 26, t: "CELL", key: 1, at: 1 }, { k: "house", x: 500, y: 170, t: "", at: 6 }, { k: "text", x: 150, y: 285, t: 0, at: 2 }, { k: "text", x: 480, y: 285, t: 1, at: 7 }, { k: "go", icon: "letter", x: 230, y: 160, x2: 440, y2: 160, at: 8 }] },
      { t: "What is a cell?", say: "Every tower covers one area. This area is called a cell. That is why we say cell phone. The areas touch each other. When you drive on, the next tower takes over, and your call goes on.", w: ["Cell 1", "Cell 2", "Cell 3"],
        draw: [{ k: "part", x: 130, y: 170, w: 160, h: 110, t: 0, at: 1 }, { k: "part", x: 320, y: 170, w: 160, h: 110, t: 1, at: 2 }, { k: "part", x: 510, y: 170, w: 160, h: 110, t: 2, at: 3 }, { k: "phone", x: 130, y: 300, x2: 510, y2: 300, t: "", at: 6 }] },
      { t: "Who gives the address?", say: "Behind the towers stands the central office. It does two jobs. It gives every phone an address, like DHCP at home. And it is the router between the phones and the internet.", w: ["Gives out addresses", "Is the way to the internet"],
        draw: [{ k: "server", x: 320, y: 120, t: "CO", at: .5 }, { k: "row", x: 110, y: 262, t: 0, at: 4 }, { k: "row", x: 110, y: 335, t: 1, at: 7 }] },
      { t: "Which company?", say: "In one street there are towers of many companies. Your phone must take the right one. That is why it knows the name of its provider. In real life the name is on the SIM card. In Packet Tracer we type it.", w: ["ptcellular = ptcellular", "othernet = ?"],
        draw: [{ k: "row", x: 120, y: 150, t: 0, at: 4 }, { k: "row", x: 120, y: 250, t: 1, no: true, at: 8 }] },
      { t: "Our plan", say: "We connect a tower and the central office. Then a phone opens a web page, with no Wi-Fi at all. At the end we give one phone a wrong provider and see what happens.", w: ["Connect the tower", "Addresses for the phones", "Open a web page", "Try a wrong provider"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 2 }, { k: "row", y: 239, t: 2, at: 3.5 }, { k: "row", y: 316, t: 3, at: 6 }] }
    ],
    steps: [
      { t: "Place and connect", img: "01-network", hi: [30, 180, 550, 334], show: N, do: ["Place a Cell Tower, a Central Office Server, a server and two smartphones.", "Tower to Coaxial0/0 of the office: coaxial cable.", "Office to server: cross-over cable."], why: "You find the tower and the office under Network Devices, Wireless Devices. The phones find the tower alone." },
      { t: "Addresses for the phones", img: "02-dhcp", hi: [538, 100, 532, 220], show: O, do: ["Click the Central Office Server, open Services, then DHCP.", "Look at the range: from 172.16.1.100."], why: "You type nothing here. The office is the DHCP server for its phones, with the address 172.16.1.1." },
      { t: "The way to the internet", img: "03-backbone", hi: [572, 134, 474, 136], show: O, do: ["Open Config, then Backbone, and click Static.", "Address: 203.0.113.1, mask 255.255.255.0"], why: "Backbone is the other side of the office, towards the internet." },
      { t: "A server in the internet", img: "04-server", hi: [416, 144, 654, 132], show: S, do: ["Server0: 203.0.113.10", "Default Gateway: 203.0.113.1"], why: "This server plays a web page somewhere in the world." },
      { t: "Look at the phone", img: "05-phone", hi: [562, 146, 508, 116], show: F, do: ["Click Smartphone0, open Config, then 3G/4G Cell1."], why: "Provider Name is ptcellular, the same as on the tower. The phone already has the address 172.16.1.100. No Wi-Fi is used.",
        flow: [["Phone0", "Tower", "DHCP", "My address, please?", "req", ["Phone0", "Office", "Discover"], [P0, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Tower", "Office", "DHCP", "I only carry it.", "req", ["Phone0", "Office", "Discover"], [P0, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Office", "Tower", "DHCP", "Take 172.16.1.100.", "rep", ["Office", "Phone0", "Offer: 172.16.1.100"]], ["Tower", "Phone0", "DHCP", "For you.", "rep", ["Office", "Phone0", "Offer: 172.16.1.100"]]] },
      { t: "Ping into the internet", img: "06-ping", hi: [420, 150, 420, 196], show: F, do: ["Open the Command Prompt on Smartphone0.", "Ping the server."], cmd: "ping 203.0.113.10", why: "The first try may time out while the devices look for each other. After that come three answers. TTL is 127, so there is one router on the way: the office.",
        flow: trip("ICMP", "Server, are you there?", "Yes, I am here.") },
      { t: "Open the web page", img: "07-web", hi: [414, 90, 660, 250], show: F, do: ["Open the Web Browser on the phone.", "Address: http://203.0.113.10"], why: "The page opens, just as on the bus.",
        flow: trip("HTTP", "The page, please.", "Here is the page.", "GET /", "200 OK") },
      { t: "Look at the way", img: "08-tracert", hi: [420, 352, 420, 118], show: F, do: ["Ask for the way."], cmd: "tracert 203.0.113.10", why: "Two stops: the office and the server. The tower is not in the list, because it only carries. It has no address of its own on this way." },
      { t: "Who is at the tower?", img: "09-tower", hi: [540, 430, 474, 90], show: F, do: ["Open the Central Office Server, Services, then CELL TOWER.", "Click Cell Tower0."], why: "The office knows every phone at the tower by its hardware address. This is how a real network finds you when somebody calls." },
      { t: "A wrong provider", img: "10-wrong", hi: [562, 146, 508, 116], show: [...N.filter(x => x !== "air2"), "Office.ip", "Server0.ip", "Phone0.ip"], do: ["Open 3G/4G Cell1 on Smartphone1.", "Provider Name: othernet"], why: "This name does not belong to our tower. The old address may still stand in the window, but it does not help any more." },
      { t: "One phone is out", img: "11-gone", hi: [30, 180, 370, 334], show: [...N.filter(x => x !== "air2"), "Office.ip", "Server0.ip", "Phone0.ip"], do: ["Close the window and look at the lines."], why: "Smartphone1 has lost its line. Smartphone0 does not notice anything." },
      { t: "Back again", img: "12-back", hi: [30, 180, 370, 334], show: F, do: ["Type ptcellular again.", "Wait a moment, then save the file."], why: "The line comes back. Now you know: the phone needs three things. A tower near it, the right provider and an office that gives an address." }
    ],
    fix: [["The phone has no line", "Compare the Provider Name on the phone and on the tower. Every letter must be the same."], ["The tower has a red mark", "It needs a coaxial cable to one of the Coaxial ports of the office."], ["The phone has an address, but no internet", "Look at Backbone in the office and at the Default Gateway of the server."], ["The first ping is lost", "This is normal. Ping one more time."]],
    quiz: ["You sit in a train and watch a video. Every few minutes another tower takes over. Why does the video not stop?", "The address comes from the office, not from the tower. So your phone keeps the same address when it changes the tower."],
    test: [
      { q: "What is a cell?", o: ["The area of one tower", "A cable", "A phone number"], a: 0, w: "That is why it is called cell phone." },
      { q: "Who gives the phone its address?", o: ["The tower", "The web server", "The central office"], a: 2, w: "It works as DHCP server for the phones." },
      { q: "Which cable goes from the tower to the office here?", o: ["Straight-through", "Coaxial", "Console"], a: 1, w: "The office has coaxial ports for its towers." },
      { q: "Why does tracert not show the tower?", o: ["It is broken", "It only carries the messages", "It is too fast"], a: 1, w: "Only routers appear in the list." },
      { q: "Smartphone1 has the provider othernet. What happens?", o: ["It gets a new address", "It uses Wi-Fi", "It loses the line to our tower"], a: 2, w: "The names must be the same." }
    ],
    ask: [
      ["What are the two big parts of a mobile network?", "The radio access network with the towers, and the core network behind it. The core knows the customers, gives addresses and leads to the internet."],
      ["What is a handover?", "The moment when a running connection moves from one cell to the next, without a break."],
      ["What does the SIM card do?", "It stores the identity of the customer, called IMSI, and a secret key. With it the network checks who you are."],
      ["What is the name of the towers in 4G and 5G?", "In 4G it is eNodeB, in 5G it is gNodeB. In 3G it was NodeB."],
      ["Why do many phones share one public address?", "There are not enough IPv4 addresses. Providers use carrier-grade NAT, or they give IPv6 addresses."],
      ["What is an APN?", "The Access Point Name tells the core which network the phone wants, for example the internet or a private company network."]
    ],
    hi: {
      title: "मोबाइल नेटवर्क (Cellular)", goal: "देखें कि बिना Wi-Fi के फ़ोन को इंटरनेट कैसे मिलता है: cell tower और उसके पीछे के office से।",
      example: "Cell tower आपकी गली के डाक-डिब्बे जैसा है। वह चिट्ठी नहीं पढ़ता। वह उसे सिर्फ़ डाकघर तक पहुँचाता है।", need: "एक cell tower, एक central office server, एक server, दो smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "आपका Wi-Fi घर के गेट पर ख़त्म हो जाता है। पर बस में, ट्रेन में और पार्क में भी फ़ोन पर इंटरनेट चलता है। पास में आपका कोई router नहीं है। तो वहाँ आपके संदेश कौन ले जाता है?", w: ["घर पर: Wi-Fi", "बस में: कौन मदद करता है?"] },
        { t: "गली का डाक-डिब्बा", say: "डाक-डिब्बा सोचिए। हर इलाक़े में एक होता है। आप चिट्ठी डाल देते हैं, और यह नहीं सोचते कि कौन-सा डिब्बा है। डिब्बा चिट्ठी नहीं पढ़ता। वह उसे डाकघर तक पहुँचाता है, और डाकघर को दुनिया का रास्ता पता है।", w: ["डाक-डिब्बा: tower", "डाकघर: central office"] },
        { t: "Cell क्या है?", say: "हर tower एक इलाक़ा सँभालता है। इस इलाक़े को cell कहते हैं। इसीलिए हम cell phone कहते हैं। इलाक़े एक-दूसरे से लगे होते हैं। आप आगे बढ़ते हैं, तो अगला tower सँभाल लेता है, और आपकी कॉल चलती रहती है।", w: ["Cell 1", "Cell 2", "Cell 3"] },
        { t: "पता कौन देता है?", say: "Tower के पीछे central office है। वह दो काम करता है। वह हर फ़ोन को पता देता है, जैसे घर पर DHCP। और वह फ़ोन और इंटरनेट के बीच का router है।", w: ["पते बाँटता है", "इंटरनेट का रास्ता है"] },
        { t: "कौन-सी कंपनी?", say: "एक गली में कई कंपनियों के tower होते हैं। फ़ोन को सही वाला चुनना है। इसलिए उसे अपने provider का नाम पता होता है। असल में यह नाम SIM card पर होता है। Packet Tracer में हम उसे लिखते हैं।", w: ["ptcellular = ptcellular", "othernet = ?"] },
        { t: "हमारी योजना", say: "हम tower और central office को जोड़ते हैं। फिर एक फ़ोन web page खोलता है, बिना किसी Wi-Fi के। आख़िर में एक फ़ोन को ग़लत provider देते हैं और देखते हैं कि क्या होता है।", w: ["Tower जोड़ें", "फ़ोन को पते", "Web page खोलें", "ग़लत provider आज़माएँ"] }
      ],
      steps: [
        { t: "रखें और जोड़ें", do: ["एक Cell Tower, एक Central Office Server, एक server और दो smartphone रखें।", "Tower को office के Coaxial0/0 से: coaxial केबल।", "Office से server: cross-over केबल।"], why: "Tower और office आपको Network Devices, Wireless Devices में मिलेंगे। फ़ोन tower को ख़ुद ढूँढ लेते हैं।" },
        { t: "फ़ोन के लिए पते", do: ["Central Office Server पर क्लिक करें, Services, फिर DHCP खोलें।", "पतों की शुरुआत देखें: 172.16.1.100 से।"], why: "यहाँ कुछ लिखना नहीं है। Office अपने फ़ोन का DHCP server है, उसका पता 172.16.1.1 है।" },
        { t: "इंटरनेट का रास्ता", do: ["Config, फिर Backbone खोलें और Static पर क्लिक करें।", "पता: 203.0.113.1, mask 255.255.255.0"], why: "Backbone office का दूसरा सिरा है, इंटरनेट की तरफ़।" },
        { t: "इंटरनेट में एक server", do: ["Server0: 203.0.113.10", "Default Gateway: 203.0.113.1"], why: "यह server दुनिया में कहीं रखे web page की भूमिका निभाता है।" },
        { t: "फ़ोन देखें", do: ["Smartphone0 पर क्लिक करें, Config, फिर 3G/4G Cell1 खोलें।"], why: "Provider Name ptcellular है, वही जो tower पर है। फ़ोन के पास पता 172.16.1.100 पहले से है। Wi-Fi का कोई काम नहीं।", say: ["मेरा पता, प्लीज़?", "मैं बस पहुँचाता हूँ।", "172.16.1.100 लो।", "आपके लिए।"] },
        { t: "इंटरनेट में ping", do: ["Smartphone0 पर Command Prompt खोलें।", "Server को ping करें।"], why: "पहली बार time out हो सकता है, जब डिवाइस एक-दूसरे को ढूँढते हैं। उसके बाद तीन जवाब आते हैं। TTL 127 है, यानी रास्ते में एक router है: office।", say: ["Server, क्या आप वहाँ हैं?", "मैं बस पहुँचाता हूँ।", "बाहर इंटरनेट में।", "हाँ, मैं यहाँ हूँ।", "Smartphone0 के लिए।", "आपका जवाब।"] },
        { t: "Web page खोलें", do: ["फ़ोन पर Web Browser खोलें।", "पता: http://203.0.113.10"], why: "Page खुल जाता है, ठीक जैसे बस में।", say: ["Page दीजिए, प्लीज़।", "मैं बस पहुँचाता हूँ।", "बाहर इंटरनेट में।", "यह रहा page।", "Smartphone0 के लिए।", "आपका जवाब।"] },
        { t: "रास्ता देखें", do: ["रास्ता पूछें।"], why: "दो पड़ाव: office और server। Tower सूची में नहीं है, क्योंकि वह सिर्फ़ पहुँचाता है। इस रास्ते पर उसका अपना कोई पता नहीं है।" },
        { t: "Tower पर कौन है?", do: ["Central Office Server, Services, फिर CELL TOWER खोलें।", "Cell Tower0 पर क्लिक करें।"], why: "Office tower पर हर फ़ोन को उसके hardware पते से जानता है। असली नेटवर्क भी आपको इसी तरह ढूँढता है जब कोई कॉल करता है।" },
        { t: "ग़लत provider", do: ["Smartphone1 पर 3G/4G Cell1 खोलें।", "Provider Name: othernet"], why: "यह नाम हमारे tower का नहीं है। पुराना पता विंडो में दिख सकता है, पर अब वह काम नहीं आता।" },
        { t: "एक फ़ोन बाहर है", do: ["विंडो बंद करें और लाइनें देखें।"], why: "Smartphone1 की लाइन चली गई। Smartphone0 को कुछ पता नहीं चलता।" },
        { t: "फिर वापस", do: ["फिर से ptcellular लिखें।", "थोड़ा रुकें, फिर फ़ाइल सेव करें।"], why: "लाइन लौट आती है। अब आप जानते हैं: फ़ोन को तीन चीज़ें चाहिए। पास में tower, सही provider और पता देने वाला office।" }
      ],
      fix: [["फ़ोन की लाइन नहीं है", "फ़ोन और tower पर Provider Name मिलाएँ। हर अक्षर एक जैसा होना चाहिए।"], ["Tower पर लाल निशान है", "उसे office के किसी Coaxial पोर्ट तक coaxial केबल चाहिए।"], ["फ़ोन के पास पता है, पर इंटरनेट नहीं", "Office में Backbone और server का Default Gateway देखें।"], ["पहला ping खो जाता है", "यह सामान्य है। एक बार और ping करें।"]],
      quiz: ["आप ट्रेन में वीडियो देख रहे हैं। हर कुछ मिनट में दूसरा tower सँभाल लेता है। वीडियो रुकता क्यों नहीं?", "पता office से मिलता है, tower से नहीं। इसलिए tower बदलने पर भी फ़ोन का पता वही रहता है।"],
      test: [
        { q: "Cell क्या है?", o: ["एक tower का इलाक़ा", "एक केबल", "एक फ़ोन नंबर"], w: "इसीलिए इसे cell phone कहते हैं।" },
        { q: "फ़ोन को पता कौन देता है?", o: ["Tower", "Web server", "Central office"], w: "वह फ़ोन के लिए DHCP server का काम करता है।" },
        { q: "यहाँ tower से office तक कौन-सी केबल जाती है?", o: ["Straight-through", "Coaxial", "Console"], w: "Office में tower के लिए coaxial पोर्ट हैं।" },
        { q: "tracert में tower क्यों नहीं दिखता?", o: ["वह ख़राब है", "वह संदेश सिर्फ़ पहुँचाता है", "वह बहुत तेज़ है"], w: "सूची में सिर्फ़ router आते हैं।" },
        { q: "Smartphone1 का provider othernet है। क्या होता है?", o: ["उसे नया पता मिलता है", "वह Wi-Fi लेता है", "हमारे tower से उसकी लाइन चली जाती है"], w: "नाम एक जैसे होने चाहिए।" }
      ],
      ask: [
        ["मोबाइल नेटवर्क के दो बड़े हिस्से कौन-से हैं?", "Tower वाला radio access network, और उसके पीछे core network। Core ग्राहकों को जानता है, पते देता है और इंटरनेट तक ले जाता है।"],
        ["Handover क्या है?", "वह पल जब चालू कनेक्शन बिना रुके एक cell से दूसरे में जाता है।"],
        ["SIM card क्या करता है?", "उसमें ग्राहक की पहचान, यानी IMSI, और एक गुप्त key होती है। इससे नेटवर्क जाँचता है कि आप कौन हैं।"],
        ["4G और 5G में tower को क्या कहते हैं?", "4G में eNodeB, 5G में gNodeB। 3G में NodeB था।"],
        ["कई फ़ोन एक public पता क्यों बाँटते हैं?", "IPv4 पते कम हैं। Provider carrier-grade NAT लगाते हैं, या IPv6 पते देते हैं।"],
        ["APN क्या है?", "Access Point Name core को बताता है कि फ़ोन को कौन-सा नेटवर्क चाहिए, जैसे इंटरनेट या कंपनी का निजी नेटवर्क।"]
      ]
    },
    bn: {
      title: "মোবাইল নেটওয়ার্ক (Cellular)", goal: "দেখুন Wi-Fi ছাড়া ফোন কীভাবে ইন্টারনেট পায়: cell tower আর তার পেছনের office দিয়ে।",
      example: "Cell tower আপনার পাড়ার ডাকবাক্সের মতো। সে চিঠি পড়ে না। শুধু ডাকঘরে পৌঁছে দেয়।", need: "একটি cell tower, একটি central office server, একটি server, দুটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "আপনার Wi-Fi বাড়ির গেটেই শেষ। কিন্তু বাসে, ট্রেনে আর পার্কেও ফোনে ইন্টারনেট চলে। কাছে আপনার কোনো router নেই। তাহলে সেখানে আপনার বার্তা কে নিয়ে যায়?", w: ["বাড়িতে: Wi-Fi", "বাসে: কে সাহায্য করে?"] },
        { t: "পাড়ার ডাকবাক্স", say: "একটি ডাকবাক্স ভাবুন। প্রতিটি এলাকায় একটি থাকে। আপনি চিঠি ফেলেন, কোন বাক্স তা নিয়ে ভাবেন না। বাক্স চিঠি পড়ে না। সে শুধু ডাকঘরে পৌঁছে দেয়, আর ডাকঘর সারা দুনিয়ার পথ জানে।", w: ["ডাকবাক্স: tower", "ডাকঘর: central office"] },
        { t: "Cell কী?", say: "প্রতিটি tower একটি এলাকা দেখে। এই এলাকাকে বলে cell। তাই আমরা বলি cell phone। এলাকাগুলি একে অপরের গায়ে লাগানো। আপনি এগিয়ে গেলে পরের tower দায়িত্ব নেয়, আর আপনার কল চলতে থাকে।", w: ["Cell 1", "Cell 2", "Cell 3"] },
        { t: "ঠিকানা কে দেয়?", say: "Tower-গুলির পেছনে আছে central office। সে দুটি কাজ করে। সে প্রতিটি ফোনকে ঠিকানা দেয়, যেমন বাড়িতে DHCP। আর সে ফোন আর ইন্টারনেটের মাঝের router।", w: ["ঠিকানা দেয়", "ইন্টারনেটের পথ"] },
        { t: "কোন কোম্পানি?", say: "এক রাস্তায় অনেক কোম্পানির tower থাকে। ফোনকে ঠিকটি বেছে নিতে হয়। তাই সে তার provider-এর নাম জানে। আসলে নামটি SIM card-এ থাকে। Packet Tracer-এ আমরা তা লিখি।", w: ["ptcellular = ptcellular", "othernet = ?"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা tower আর central office জুড়ি। তারপর একটি ফোন web page খোলে, কোনো Wi-Fi ছাড়াই। শেষে একটি ফোনে ভুল provider দিয়ে দেখি কী হয়।", w: ["Tower জুড়ুন", "ফোনের ঠিকানা", "Web page খুলুন", "ভুল provider দিয়ে দেখুন"] }
      ],
      steps: [
        { t: "রাখুন আর জুড়ুন", do: ["একটি Cell Tower, একটি Central Office Server, একটি server আর দুটি smartphone রাখুন।", "Tower থেকে office-এর Coaxial0/0: coaxial কেবল।", "Office থেকে server: cross-over কেবল।"], why: "Tower আর office পাবেন Network Devices, Wireless Devices-এ। ফোনগুলি নিজেরাই tower খুঁজে নেয়।" },
        { t: "ফোনের জন্য ঠিকানা", do: ["Central Office Server-এ ক্লিক করুন, Services, তারপর DHCP খুলুন।", "ঠিকানার শুরু দেখুন: 172.16.1.100 থেকে।"], why: "এখানে কিছু লিখতে হয় না। Office-ই তার ফোনগুলির DHCP server, ঠিকানা 172.16.1.1।" },
        { t: "ইন্টারনেটের পথ", do: ["Config, তারপর Backbone খুলে Static-এ ক্লিক করুন।", "ঠিকানা: 203.0.113.1, mask 255.255.255.0"], why: "Backbone হলো office-এর অন্য দিক, ইন্টারনেটের দিকে।" },
        { t: "ইন্টারনেটে একটি server", do: ["Server0: 203.0.113.10", "Default Gateway: 203.0.113.1"], why: "এই server দুনিয়ার কোথাও থাকা একটি web page-এর ভূমিকা নেয়।" },
        { t: "ফোনটি দেখুন", do: ["Smartphone0-তে ক্লিক করুন, Config, তারপর 3G/4G Cell1 খুলুন।"], why: "Provider Name হলো ptcellular, tower-এও তাই। ফোনের ঠিকানা 172.16.1.100 আগে থেকেই আছে। Wi-Fi লাগছে না।", say: ["আমার ঠিকানা দিন।", "আমি শুধু পৌঁছে দিই।", "172.16.1.100 নাও।", "আপনার জন্য।"] },
        { t: "ইন্টারনেটে ping", do: ["Smartphone0-তে Command Prompt খুলুন।", "Server-কে ping করুন।"], why: "প্রথমবার time out হতে পারে, যখন ডিভাইসগুলি একে অপরকে খোঁজে। তারপর তিনটি উত্তর আসে। TTL হলো 127, মানে পথে একটি router আছে: office।", say: ["Server, আপনি কি আছেন?", "আমি শুধু পৌঁছে দিই।", "বাইরে ইন্টারনেটে।", "হ্যাঁ, আমি আছি।", "Smartphone0-এর জন্য।", "আপনার উত্তর।"] },
        { t: "Web page খুলুন", do: ["ফোনে Web Browser খুলুন।", "ঠিকানা: http://203.0.113.10"], why: "Page খুলে যায়, ঠিক যেমন বাসে।", say: ["Page-টি দিন।", "আমি শুধু পৌঁছে দিই।", "বাইরে ইন্টারনেটে।", "এই যে page।", "Smartphone0-এর জন্য।", "আপনার উত্তর।"] },
        { t: "পথটি দেখুন", do: ["পথ জানতে চান।"], why: "দুটি থামার জায়গা: office আর server। Tower তালিকায় নেই, কারণ সে শুধু পৌঁছে দেয়। এই পথে তার নিজের কোনো ঠিকানা নেই।" },
        { t: "Tower-এ কে আছে?", do: ["Central Office Server, Services, তারপর CELL TOWER খুলুন।", "Cell Tower0-তে ক্লিক করুন।"], why: "Office tower-এর প্রতিটি ফোনকে তার hardware ঠিকানা দিয়ে চেনে। কেউ কল করলে আসল নেটওয়ার্কও এভাবেই আপনাকে খুঁজে পায়।" },
        { t: "ভুল provider", do: ["Smartphone1-এ 3G/4G Cell1 খুলুন।", "Provider Name: othernet"], why: "এই নাম আমাদের tower-এর নয়। পুরোনো ঠিকানা উইন্ডোতে থেকে যেতে পারে, কিন্তু তা আর কাজে লাগে না।" },
        { t: "একটি ফোন বাইরে", do: ["উইন্ডো বন্ধ করে লাইনগুলি দেখুন।"], why: "Smartphone1-এর লাইন চলে গেছে। Smartphone0 কিছুই টের পায় না।" },
        { t: "আবার ফেরা", do: ["আবার ptcellular লিখুন।", "একটু অপেক্ষা করুন, তারপর ফাইলটি সেভ করুন।"], why: "লাইন ফিরে আসে। এখন আপনি জানেন: ফোনের তিনটি জিনিস চাই। কাছে একটি tower, ঠিক provider আর ঠিকানা দেওয়ার office।" }
      ],
      fix: [["ফোনের লাইন নেই", "ফোন আর tower-এর Provider Name মেলান। প্রতিটি অক্ষর এক হতে হবে।"], ["Tower-এ লাল চিহ্ন", "তার office-এর কোনো Coaxial পোর্ট পর্যন্ত coaxial কেবল চাই।"], ["ফোনের ঠিকানা আছে, ইন্টারনেট নেই", "Office-এর Backbone আর server-এর Default Gateway দেখুন।"], ["প্রথম ping হারিয়ে যায়", "এটি স্বাভাবিক। আরেকবার ping করুন।"]],
      quiz: ["আপনি ট্রেনে ভিডিও দেখছেন। কয়েক মিনিট পরপর অন্য tower দায়িত্ব নেয়। ভিডিও থামে না কেন?", "ঠিকানা দেয় office, tower নয়। তাই tower বদলালেও ফোনের ঠিকানা একই থাকে।"],
      test: [
        { q: "Cell কী?", o: ["একটি tower-এর এলাকা", "একটি কেবল", "একটি ফোন নম্বর"], w: "তাই একে cell phone বলে।" },
        { q: "ফোনকে ঠিকানা কে দেয়?", o: ["Tower", "Web server", "Central office"], w: "সে ফোনগুলির DHCP server-এর কাজ করে।" },
        { q: "এখানে tower থেকে office পর্যন্ত কোন কেবল?", o: ["Straight-through", "Coaxial", "Console"], w: "Office-এ tower-এর জন্য coaxial পোর্ট আছে।" },
        { q: "tracert-এ tower দেখা যায় না কেন?", o: ["সেটি খারাপ", "সে শুধু বার্তা পৌঁছে দেয়", "সে খুব দ্রুত"], w: "তালিকায় শুধু router আসে।" },
        { q: "Smartphone1-এর provider othernet। কী হয়?", o: ["সে নতুন ঠিকানা পায়", "সে Wi-Fi নেয়", "আমাদের tower-এর সঙ্গে লাইন চলে যায়"], w: "নাম দুটি এক হতে হবে।" }
      ],
      ask: [
        ["মোবাইল নেটওয়ার্কের দুটি বড় অংশ কী কী?", "Tower সহ radio access network, আর তার পেছনে core network। Core গ্রাহকদের চেনে, ঠিকানা দেয় আর ইন্টারনেটে নিয়ে যায়।"],
        ["Handover কী?", "যে মুহূর্তে চালু সংযোগ না থেমে এক cell থেকে আরেকটিতে যায়।"],
        ["SIM card কী করে?", "তাতে গ্রাহকের পরিচয়, অর্থাৎ IMSI, আর একটি গোপন key থাকে। তা দিয়ে নেটওয়ার্ক যাচাই করে আপনি কে।"],
        ["4G আর 5G-তে tower-এর নাম কী?", "4G-তে eNodeB, 5G-তে gNodeB। 3G-তে ছিল NodeB।"],
        ["অনেক ফোন একটি public ঠিকানা ভাগ করে কেন?", "IPv4 ঠিকানা কম। Provider-রা carrier-grade NAT লাগায়, বা IPv6 ঠিকানা দেয়।"],
        ["APN কী?", "Access Point Name core-কে জানায় ফোন কোন নেটওয়ার্ক চায়, যেমন ইন্টারনেট বা কোম্পানির নিজস্ব নেটওয়ার্ক।"]
      ]
    }
  };
}
