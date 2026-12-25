{
  const A = ["Internet", "Shop", "Switch0", "Web", "Data", "Customer", "Staff", "link", "Web.ip", "Data.ip"], F = [...A, "Customer.ip", "Staff.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "E-commerce company with DMZ", goal: "Open a web shop to the whole world, and keep the customer data and the staff safe behind it.",
    example: "You buy a sari on the internet. You see the shop window. You never see the room where the names and addresses of all customers lie.", need: "Two 2911 routers, one 2960 switch, two servers and two PCs",
    file: "102-shop-dmz.pkt", audio: true, z: 0.74,
    nodes: { Customer: { x: 75, y: 186, kind: "pc", ip: "198.51.100.10" }, Internet: { x: 200, y: 186, kind: "router" }, Shop: { x: 340, y: 186, kind: "router" }, Web: { x: 525, y: 104, kind: "server", ip: "10.7.1.10" }, Switch0: { x: 470, y: 186, kind: "switch" }, Data: { x: 635, y: 104, kind: "server", ip: "10.7.2.10" }, Staff: { x: 635, y: 186, kind: "pc", ip: "10.7.2.20" } },
    links: [["Customer", "Internet"], ["Internet", "Shop"], ["Shop", "Web"], ["Shop", "Switch0"], ["Switch0", "Data"], ["Switch0", "Staff"]],
    idea: [
      { t: "Why do we need this?", say: "A web shop must be open for strangers, day and night. But behind it lie the names, the addresses and the orders of all customers. If a thief breaks into the shop window, he must not stand in the storeroom at the same moment.", w: ["Strangers", "Shop window", "Storeroom"],
        draw: [{ k: "part", x: 110, y: 200, w: 150, h: 84, t: 0, at: 1 }, { k: "line", x: 185, y: 200, x2: 240, y2: 200, at: 1 }, { k: "part", x: 340, y: 200, w: 200, h: 100, t: 1, key: true, at: 6 }, { k: "part", x: 556, y: 200, w: 148, h: 84, t: 2, at: 9 }] },
      { t: "The jeweller", say: "Think of a jeweller. Everybody may walk into the front room and look. A second door leads to the workshop, and only the staff has the key. The front room is called DMZ in networks: a zone between the street and the house.", w: ["Street: internet", "Front room: DMZ", "Workshop: inside"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 3 }, { k: "row", x: 110, y: 290, t: 2, at: 5 }] },
      { t: "Rule one: from the street", say: "From the internet only one door is open: HTTPS to the web server, port 443. Answers to the questions of our staff may also come back. Everything else hits a wall, even a simple ping.", w: ["HTTPS: open", "Answers: open", "The rest: closed"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Rule two: from the front room", say: "This rule is the important one. The web server may ask the database, and nothing else. It may not call the PCs of the staff. So even a stolen web server is a small island, and the thief is stuck there.", w: ["Database: yes", "Staff PCs: no", "A small island"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Our plan", say: "We build the internet, the shop router with three zones, and two servers. A customer visits the shop. Then we sit down at the web server and play the thief. At the end we take the second rule away and see what it was worth.", w: ["Three zones", "A customer comes", "Play the thief", "Without the rule"],
        draw: [{ k: "row", y: 85, t: 0, at: 1 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "Street, front room, house", img: "01-network", hi: [31, 261, 331, 299], show: A, do: ["Two Routers 2911: Internet and Shop, G0/1 to G0/0.", "PC0, the customer, at G0/0 of Internet. Server0, the web shop, at G0/1 of Shop.", "Switch0 at G0/2 of Shop, with Server1, the database, and PC1, the staff."], why: "The web server hangs on an own port of the router. So all traffic to the inside must pass the rules." },
      { t: "The street", img: "02-internet", hi: C(156, 246), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Internet\nint g0/0\nip address 198.51.100.1 255.255.255.0\nno shutdown\nint g0/1\nip address 203.0.113.1 255.255.255.248\nno shutdown\nend\nwrite", why: "It knows only public addresses. The networks with 10.7 stay unknown to it." },
      { t: "Three zones", img: "03-shop", hi: C(187, 280), show: A, do: ["Router1, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Shop\nint g0/0\nip address 203.0.113.2 255.255.255.248\nip nat outside\nno shutdown\nint g0/1\nip address 10.7.1.1 255.255.255.0\nip nat inside\nno shutdown\nint g0/2\nip address 10.7.2.1 255.255.255.0\nip nat inside\nno shutdown\nexit\nip route 0.0.0.0 0.0.0.0 203.0.113.1\nip nat inside source static 10.7.1.10 203.0.113.3\naccess-list 1 deny host 10.7.2.10\naccess-list 1 permit 10.7.2.0 0.0.0.255\nip nat inside source list 1 interface g0/0 overload\nip access-list extended FROM-INTERNET\npermit tcp any host 203.0.113.3 eq 443\npermit tcp any host 203.0.113.2 established\npermit icmp any host 203.0.113.2 echo-reply\ndeny ip any any\nip access-list extended FROM-DMZ\npermit tcp host 10.7.1.10 host 10.7.2.10 eq 443\npermit tcp host 10.7.1.10 any established\ndeny ip any any\nint g0/0\nip access-group FROM-INTERNET in\nint g0/1\nip access-group FROM-DMZ in\nend\nwrite", why: "G0/0 is the street, G0/1 the front room, G0/2 the house. Three ports, three networks." },
      { t: "The two rules", img: "04-shop-rules", hi: C(65, 180), show: A, do: ["Look at the end of the same text."], why: "The web server gets the public address 203.0.113.3. The database gets none, so it cannot go to the internet at all. Then follow the two lists FROM-INTERNET and FROM-DMZ." },
      { t: "The web server", img: "05-web-ip", hi: [418, 164, 654, 124], show: A, do: ["Server0: 10.7.1.10, mask 255.255.255.0, gateway 10.7.1.1"], why: "Its real address is private. The world sees only 203.0.113.3." },
      { t: "The shop window", img: "06-web-page", hi: [576, 136, 496, 34], show: A, do: ["Server0, Services, HTTP: edit index.html, heading Sari shop."], why: "HTTPS is already on. That is the only way we open for strangers." },
      { t: "The storeroom", img: "07-db-page", hi: [576, 136, 496, 34], show: A, do: ["Server1: 10.7.2.10, mask 255.255.255.0, gateway 10.7.2.1", "Services, HTTP: heading Database."], why: "Packet Tracer has no real database. A web page plays its part, that is enough to test the way." },
      { t: "The PC of the staff", img: "08-staff-ip", hi: [418, 195, 654, 100], show: A, do: ["PC1: 10.7.2.20, mask 255.255.255.0, gateway 10.7.2.1"], why: "It sits in the house, next to the database." },
      { t: "A customer from anywhere", img: "09-customer-ip", hi: [418, 195, 654, 100], show: A, do: ["PC0: 198.51.100.10, mask 255.255.255.0, gateway 198.51.100.1"], why: "This could be a friendly customer or a thief. The router cannot know it, so the same rules hold for all." },
      { t: "Knocking is not allowed", img: "10-ping-refused", hi: P(80, 158), show: F, do: ["PC0, Command Prompt."], cmd: "ping 203.0.113.3", why: "The rule permits only port 443. A ping is something else, so the router refuses.",
        flow: [["Customer", "Internet", "ICMP", "Hello, is somebody there?", "req", ["Customer", "203.0.113.3"]], ["Internet", "Shop", "ICMP", "Only HTTPS here. Stop.", "req", ["Customer", "203.0.113.3", "deny"]]] },
      { t: "The shop is open", img: "11-shop-opens", hi: [418, 104, 654, 134], show: F, do: ["PC0, Web Browser: https://203.0.113.3"], why: "The one open door works. On the way the router changes 203.0.113.3 into 10.7.1.10.",
        flow: [["Customer", "Internet", "HTTPS", "The shop, please.", "req", ["Customer", "203.0.113.3", "443"]], ["Shop", "Web", "HTTPS", "A customer for you.", "req", ["Customer", "10.7.1.10", "443"]], ["Web", "Shop", "HTTPS", "Welcome! Order today.", "rep", ["203.0.113.3", "Customer", "200 OK"]]] },
      { t: "The staff may go out", img: "12-staff-out", hi: P(80, 172), show: F, do: ["PC1, Command Prompt."], cmd: "ping 198.51.100.10", why: "The answer comes back, because the list permits echo-reply. The first ping is lost because of ARP." },
      { t: "We play the thief", img: "13-web-to-staff", hi: P(80, 158), show: F, do: ["Server0, Desktop, Command Prompt. Imagine that a thief sits at this server."], cmd: "ping 10.7.2.20", why: "Destination host unreachable. From the front room nobody comes to the PCs of the staff.",
        flow: [["Web", "Shop", "ICMP", "I want to see the staff PC.", "req", ["Web", "Staff"]], ["Shop", "Web", "ICMP", "No. You stay in the front room.", "rep", ["10.7.1.1", "Web", "unreachable"]]] },
      { t: "The one allowed question", img: "14-web-to-db", hi: [418, 104, 654, 134], show: F, do: ["Server0, Web Browser: https://10.7.2.10"], why: "The shop needs the database, so this way is open. Here a thief could still ask. That is why the database needs its own password and own rules too." },
      { t: "The router has counted", img: "15-counters", hi: C(170, 302), show: F, do: ["Router1, CLI."], cmd: "show access-lists\nshow ip nat translations", why: "11 packets to the shop, 3 refused from outside, 4 refused from the web server. In real life such a refusal from your own server is an alarm." },
      { t: "We take the second rule away", img: "16-list-off", hi: C(262, 300), show: F, do: ["Router1, CLI. Paste the text. Only a test: do not save it."], cmd: "conf t\nint g0/1\nno ip access-group FROM-DMZ in\nend", why: "Many small companies work like this and do not know it." },
      { t: "The thief is in the house", img: "17-hacked", hi: P(163, 257), show: F, do: ["Server0, Command Prompt."], cmd: "ping 10.7.2.20", why: "Four answers. One stolen server, and the whole company lies open. This is how big data thefts begin.",
        flow: [["Web", "Shop", "ICMP", "And now? Is the way open?", "req", ["Web", "Staff"]], ["Staff", "Switch0", "ICMP", "Yes, here I am.", "rep", ["Staff", "Web"]]] },
      { t: "The rule comes back", img: "18-list-back", hi: C(236, 306), show: F, do: ["Router1, CLI. Paste the text."], cmd: "conf t\nint g0/1\nip access-group FROM-DMZ in\nend\nwrite", why: "One line decides about the whole house." },
      { t: "Locked again", img: "19-locked-again", hi: P(246, 325), show: F, do: ["Server0, Command Prompt. Then save the file."], cmd: "ping 10.7.2.20", why: "All three tests in one window: closed, open, closed. Always test a rule in both directions." }
    ],
    fix: [["The shop does not open", "Use https, not http. Then look at show ip nat translations: is 10.7.1.10 joined to 203.0.113.3?"], ["The staff gets no answer from outside", "The list FROM-INTERNET needs the lines established and echo-reply for the way back."], ["The web server cannot ask the database", "The permit line for port 443 must stand above deny ip any any."], ["The rule changes nothing", "Is the list bound with ip access-group to the right port and with in?"]],
    quiz: ["The company adds a mail server for the whole world. Where does it go, and what do you change?", "Into the DMZ, because strangers must reach it. It gets an own public address with static NAT, one more permit line for port 25 in FROM-INTERNET, and the way back in FROM-DMZ. Never open a way from the internet directly to the inside."],
    test: [
      { q: "What stands in the DMZ?", o: ["Servers that strangers must reach", "The PCs of the staff", "The database"], a: 0, w: "It is the front room of the shop." },
      { q: "Which door is open from the internet?", o: ["Only HTTPS to the web server", "All ports", "Only ping"], a: 0, w: "Port 443 and nothing more." },
      { q: "What may the web server do inside?", o: ["Only ask the database", "Visit all PCs", "Nothing at all"], a: 0, w: "One line permits it, the next one denies the rest." },
      { q: "Why does the database have no public address?", o: ["Nobody outside has to reach it", "It is too old", "It was forgotten"], a: 0, w: "What is not there cannot be attacked." },
      { q: "A refused packet comes from your own web server. What does it mean?", o: ["Maybe somebody has broken in", "Everything is normal", "The cable is bad"], a: 0, w: "Your server should not even try it." }
    ],
    ask: [
      ["What is a DMZ?", "An own network between the internet and the inside. Servers for strangers stand there. If one is broken into, a second set of rules still protects the inside."],
      ["One or two firewalls for a DMZ?", "One with three legs is cheap and simple. Two, best from different makers, are safer: one mistake or one bug does not open everything."],
      ["What is the weakness of the word established?", "It only looks at the flags ACK and RST. An attacker can set them. A stateful firewall remembers each talk and is safer."],
      ["What does a web application firewall do?", "It looks inside HTTPS requests and stops attacks like SQL injection. An access list sees only addresses and ports."],
      ["How do you protect a shop against overload attacks?", "With a provider or CDN in front that filters big floods, limits for each sender, several servers behind a load balancer, and a plan whom to call."],
      ["The web server was broken into. What do you do?", "Take it off the network, but do not switch it off, because the traces are in its memory. Change passwords, look into the logs, build it new from a clean copy, and inform the customers as the law demands."]
    ],
    hi: {
      title: "DMZ वाली online दुकान", goal: "पूरी दुनिया के लिए web दुकान खोलें, और ग्राहकों का data और कर्मचारियों को उसके पीछे सुरक्षित रखें।",
      example: "आप internet पर साड़ी ख़रीदते हैं। आपको दुकान का शीशा दिखता है। वह कमरा कभी नहीं दिखता, जहाँ सब ग्राहकों के नाम और पते रखे हैं।", need: "दो 2911 router, एक 2960 switch, दो server और दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Web दुकान अजनबियों के लिए दिन-रात खुली रहती है। पर उसके पीछे सब ग्राहकों के नाम, पते और order रखे हैं। चोर अगर दुकान का शीशा तोड़ दे, तो उसी पल गोदाम में नहीं पहुँचना चाहिए।", w: ["अजनबी", "दुकान का शीशा", "गोदाम"] },
        { t: "सुनार की दुकान", say: "सुनार की दुकान सोचिए। सामने के कमरे में कोई भी आकर देख सकता है। दूसरा दरवाज़ा कारख़ाने में जाता है, और उसकी चाबी सिर्फ़ कर्मचारियों के पास है। नेटवर्क में सामने के कमरे को DMZ कहते हैं: सड़क और घर के बीच की जगह।", w: ["सड़क: internet", "सामने का कमरा: DMZ", "कारख़ाना: अंदर"] },
        { t: "पहला नियम: सड़क से", say: "Internet से सिर्फ़ एक दरवाज़ा खुला है: web server तक HTTPS, port 443। हमारे कर्मचारियों के सवालों के जवाब भी लौट सकते हैं। बाक़ी सब दीवार से टकराता है, साधारण ping भी।", w: ["HTTPS: खुला", "जवाब: खुले", "बाक़ी: बंद"] },
        { t: "दूसरा नियम: सामने के कमरे से", say: "यही नियम सबसे ज़रूरी है। Web server सिर्फ़ database से पूछ सकता है, और कुछ नहीं। वह कर्मचारियों के PC को नहीं बुला सकता। इसलिए चोरी हुआ web server भी एक छोटा टापू है, और चोर वहीं फँस जाता है।", w: ["Database: हाँ", "कर्मचारी PC: नहीं", "एक छोटा टापू"] },
        { t: "हमारी योजना", say: "हम internet, तीन zone वाला दुकान का router और दो server बनाते हैं। एक ग्राहक दुकान देखता है। फिर हम web server पर बैठकर चोर बनते हैं। आख़िर में दूसरा नियम हटाते हैं और देखते हैं कि वह कितना क़ीमती था।", w: ["तीन zone", "ग्राहक आता है", "चोर बनें", "नियम के बिना"] }
      ],
      steps: [
        { t: "सड़क, सामने का कमरा, घर", do: ["दो Router 2911: Internet और Shop, G0/1 से G0/0।", "PC0, ग्राहक, Internet के G0/0 पर। Server0, web दुकान, Shop के G0/1 पर।", "Shop के G0/2 पर Switch0, उस पर Server1, यानी database, और PC1, कर्मचारी।"], why: "Web server router के अपने अलग port पर है। इसलिए अंदर जाने वाला सारा traffic नियमों से गुज़रता है।" },
        { t: "सड़क", do: ["Router0, CLI। यह text paste करें।"], why: "यह सिर्फ़ public पते जानता है। 10.7 वाले नेटवर्क इसे पता नहीं।" },
        { t: "तीन zone", do: ["Router1, CLI। यह text paste करें।"], why: "G0/0 सड़क है, G0/1 सामने का कमरा, G0/2 घर। तीन port, तीन नेटवर्क।" },
        { t: "दोनों नियम", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "Web server को public पता 203.0.113.3 मिलता है। Database को कोई नहीं, इसलिए वह internet पर जा ही नहीं सकता। फिर दोनों list आती हैं: FROM-INTERNET और FROM-DMZ।" },
        { t: "Web server", do: ["Server0: 10.7.1.10, mask 255.255.255.0, gateway 10.7.1.1"], why: "इसका असली पता निजी है। दुनिया को सिर्फ़ 203.0.113.3 दिखता है।" },
        { t: "दुकान का शीशा", do: ["Server0, Services, HTTP: index.html बदलें, शीर्षक Sari shop।"], why: "HTTPS पहले से चालू है। अजनबियों के लिए हम बस यही रास्ता खोलते हैं।" },
        { t: "गोदाम", do: ["Server1: 10.7.2.10, mask 255.255.255.0, gateway 10.7.2.1", "Services, HTTP: शीर्षक Database।"], why: "Packet Tracer में असली database नहीं है। एक web पन्ना उसकी जगह लेता है, रास्ता जाँचने के लिए इतना काफ़ी है।" },
        { t: "कर्मचारी का PC", do: ["PC1: 10.7.2.20, mask 255.255.255.0, gateway 10.7.2.1"], why: "यह घर के अंदर है, database के पास।" },
        { t: "कहीं से भी एक ग्राहक", do: ["PC0: 198.51.100.10, mask 255.255.255.0, gateway 198.51.100.1"], why: "यह अच्छा ग्राहक भी हो सकता है और चोर भी। Router यह नहीं जान सकता, इसलिए सबके लिए एक ही नियम।" },
        { t: "खटखटाना मना है", do: ["PC0, Command Prompt।"], why: "नियम सिर्फ़ port 443 की अनुमति देता है। Ping कुछ और है, इसलिए router मना करता है।", say: ["नमस्ते, कोई है?", "यहाँ सिर्फ़ HTTPS। रुकिए।"] },
        { t: "दुकान खुली है", do: ["PC0, Web Browser: https://203.0.113.3"], why: "एक खुला दरवाज़ा काम करता है। रास्ते में router 203.0.113.3 को 10.7.1.10 में बदलता है।", say: ["दुकान का पन्ना, कृपया।", "आपके लिए एक ग्राहक।", "स्वागत है! आज ही order करें।"] },
        { t: "कर्मचारी बाहर जा सकते हैं", do: ["PC1, Command Prompt।"], why: "जवाब लौटता है, क्योंकि list में echo-reply की अनुमति है। पहला ping ARP की वजह से खो जाता है।" },
        { t: "हम चोर बनते हैं", do: ["Server0, Desktop, Command Prompt। सोचें कि इस server पर चोर बैठा है।"], why: "Destination host unreachable। सामने के कमरे से कर्मचारियों के PC तक कोई नहीं पहुँचता।", say: ["मुझे कर्मचारी का PC देखना है।", "नहीं। आप सामने के कमरे में ही रहेंगे।"] },
        { t: "एक ही सवाल की अनुमति", do: ["Server0, Web Browser: https://10.7.2.10"], why: "दुकान को database चाहिए, इसलिए यह रास्ता खुला है। यहाँ चोर अब भी पूछ सकता है। इसलिए database का अपना password और अपने नियम भी हों।" },
        { t: "Router ने गिना", do: ["Router1, CLI।"], why: "11 packet दुकान तक, 3 बाहर से रोके, 4 web server से रोके। असल में अपने ही server से ऐसा रुकना एक चेतावनी है।" },
        { t: "दूसरा नियम हटाते हैं", do: ["Router1, CLI। Text paste करें। सिर्फ़ जाँच है: सेव न करें।"], why: "कई छोटी कंपनियाँ ऐसे ही चलती हैं और उन्हें पता भी नहीं।" },
        { t: "चोर घर में है", do: ["Server0, Command Prompt।"], why: "चार जवाब। एक चोरी हुआ server, और पूरी कंपनी खुली पड़ी है। बड़ी data चोरी ऐसे ही शुरू होती है।", say: ["और अब? रास्ता खुला है?", "हाँ, मैं यहाँ हूँ।"] },
        { t: "नियम वापस", do: ["Router1, CLI। Text paste करें।"], why: "एक लाइन पूरे घर का फ़ैसला करती है।" },
        { t: "फिर से बंद", do: ["Server0, Command Prompt। फिर फ़ाइल सेव करें।"], why: "तीनों जाँच एक window में: बंद, खुला, बंद। नियम को हमेशा दोनों तरह से जाँचें।" }
      ],
      fix: [["दुकान नहीं खुलती", "http नहीं, https लिखें। फिर show ip nat translations देखें: क्या 10.7.1.10, 203.0.113.3 से जुड़ा है?"], ["कर्मचारी को बाहर से जवाब नहीं मिलता", "वापसी के लिए list FROM-INTERNET में established और echo-reply वाली लाइनें चाहिए।"], ["Web server database से नहीं पूछ पाता", "Port 443 की permit लाइन, deny ip any any से ऊपर होनी चाहिए।"], ["नियम से कुछ नहीं बदलता", "क्या list ip access-group से सही port पर और in के साथ लगी है?"]],
      quiz: ["कंपनी पूरी दुनिया के लिए mail server जोड़ती है। वह कहाँ जाएगा, और क्या बदलेंगे?", "DMZ में, क्योंकि अजनबियों को उस तक पहुँचना है। उसे static NAT से अपना public पता मिलता है, FROM-INTERNET में port 25 की एक और permit लाइन, और FROM-DMZ में वापसी का रास्ता। Internet से सीधे अंदर का रास्ता कभी न खोलें।"],
      test: [
        { q: "DMZ में क्या रहता है?", o: ["वे server जिन तक अजनबियों को पहुँचना है", "कर्मचारियों के PC", "Database"], w: "यह दुकान का सामने का कमरा है।" },
        { q: "Internet से कौन-सा दरवाज़ा खुला है?", o: ["सिर्फ़ web server तक HTTPS", "सारे port", "सिर्फ़ ping"], w: "Port 443, और कुछ नहीं।" },
        { q: "Web server अंदर क्या कर सकता है?", o: ["सिर्फ़ database से पूछ सकता है", "सारे PC देख सकता है", "कुछ भी नहीं"], w: "एक लाइन अनुमति देती है, अगली बाक़ी सब रोकती है।" },
        { q: "Database के पास public पता क्यों नहीं है?", o: ["बाहर से किसी को उस तक पहुँचना ही नहीं", "वह पुराना है", "भूल गए"], w: "जो है ही नहीं, उस पर हमला नहीं हो सकता।" },
        { q: "रोका गया packet आपके अपने web server से आया। इसका मतलब?", o: ["शायद कोई घुस गया है", "सब सामान्य है", "केबल ख़राब है"], w: "आपके server को यह कोशिश ही नहीं करनी चाहिए।" }
      ],
      ask: [
        ["DMZ क्या है?", "Internet और अंदर के बीच का अलग नेटवर्क। अजनबियों वाले server वहाँ रहते हैं। कोई एक टूट भी जाए, तो दूसरे नियम अंदर को बचाते हैं।"],
        ["DMZ के लिए एक firewall या दो?", "तीन port वाला एक सस्ता और सरल है। दो, और अलग कंपनियों के, ज़्यादा सुरक्षित हैं: एक ग़लती या एक bug से सब नहीं खुलता।"],
        ["established शब्द की कमज़ोरी क्या है?", "यह सिर्फ़ ACK और RST flag देखता है। हमलावर उन्हें खुद लगा सकता है। Stateful firewall हर बातचीत याद रखता है और ज़्यादा सुरक्षित है।"],
        ["Web application firewall क्या करता है?", "HTTPS के अनुरोध के अंदर देखता है और SQL injection जैसे हमले रोकता है। Access list सिर्फ़ पते और port देखती है।"],
        ["दुकान को overload हमलों से कैसे बचाएँ?", "आगे एक provider या CDN जो बड़ी बाढ़ छाने, हर भेजने वाले की सीमा, load balancer के पीछे कई server, और यह योजना कि किसे फ़ोन करना है।"],
        ["Web server में कोई घुस गया। आप क्या करेंगे?", "उसे नेटवर्क से हटाएँ, पर बंद न करें, क्योंकि सुराग़ memory में हैं। Password बदलें, log देखें, साफ़ copy से नया बनाएँ, और क़ानून के अनुसार ग्राहकों को बताएँ।"]
      ]
    },
    bn: {
      title: "DMZ সহ অনলাইন দোকান", goal: "সারা দুনিয়ার জন্য web দোকান খুলুন, আর গ্রাহকের data ও কর্মীদের তার পিছনে নিরাপদে রাখুন।",
      example: "আপনি internet-এ শাড়ি কেনেন। আপনি দোকানের শোকেস দেখেন। যে ঘরে সব গ্রাহকের নাম আর ঠিকানা থাকে, তা কখনও দেখেন না।", need: "দুটি 2911 router, একটি 2960 switch, দুটি server আর দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "Web দোকান অচেনা লোকের জন্য দিনরাত খোলা থাকে। কিন্তু তার পিছনে সব গ্রাহকের নাম, ঠিকানা আর order থাকে। চোর শোকেস ভাঙলেও সেই মুহূর্তে যেন গুদামে পৌঁছে না যায়।", w: ["অচেনা লোক", "শোকেস", "গুদাম"] },
        { t: "গয়নার দোকান", say: "গয়নার দোকানের কথা ভাবুন। সামনের ঘরে যে কেউ এসে দেখতে পারে। দ্বিতীয় দরজা যায় কারখানায়, আর তার চাবি শুধু কর্মীদের কাছে। নেটওয়ার্কে সামনের ঘরকে বলে DMZ: রাস্তা আর বাড়ির মাঝের জায়গা।", w: ["রাস্তা: internet", "সামনের ঘর: DMZ", "কারখানা: ভিতরে"] },
        { t: "প্রথম নিয়ম: রাস্তা থেকে", say: "Internet থেকে শুধু একটি দরজা খোলা: web server-এ HTTPS, port 443। আমাদের কর্মীদের প্রশ্নের উত্তরও ফিরতে পারে। বাকি সব দেওয়ালে ধাক্কা খায়, সাধারণ ping-ও।", w: ["HTTPS: খোলা", "উত্তর: খোলা", "বাকি: বন্ধ"] },
        { t: "দ্বিতীয় নিয়ম: সামনের ঘর থেকে", say: "এই নিয়মটিই আসল। Web server শুধু database-কে জিজ্ঞেস করতে পারে, আর কিছু না। সে কর্মীদের PC-কে ডাকতে পারে না। তাই চুরি হওয়া web server-ও একটি ছোট দ্বীপ, আর চোর সেখানেই আটকে যায়।", w: ["Database: হ্যাঁ", "কর্মীদের PC: না", "একটি ছোট দ্বীপ"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা internet, তিন zone-এর দোকানের router আর দুটি server বানাই। একজন গ্রাহক দোকান দেখেন। তারপর web server-এ বসে আমরা চোর সাজি। শেষে দ্বিতীয় নিয়মটি সরিয়ে দেখি সেটির কত দাম ছিল।", w: ["তিনটি zone", "গ্রাহক আসে", "চোর সাজুন", "নিয়ম ছাড়া"] }
      ],
      steps: [
        { t: "রাস্তা, সামনের ঘর, বাড়ি", do: ["দুটি Router 2911: Internet আর Shop, G0/1 থেকে G0/0।", "PC0, গ্রাহক, Internet-এর G0/0-তে। Server0, web দোকান, Shop-এর G0/1-এ।", "Shop-এর G0/2-তে Switch0, তাতে Server1, মানে database, আর PC1, কর্মী।"], why: "Web server router-এর আলাদা একটি port-এ আছে। তাই ভিতরে যাওয়া সব traffic নিয়মের মধ্য দিয়ে যায়।" },
        { t: "রাস্তা", do: ["Router0, CLI। Text-টি paste করুন।"], why: "এটি শুধু public ঠিকানা চেনে। 10.7-এর নেটওয়ার্ক এর অজানা।" },
        { t: "তিনটি zone", do: ["Router1, CLI। Text-টি paste করুন।"], why: "G0/0 রাস্তা, G0/1 সামনের ঘর, G0/2 বাড়ি। তিনটি port, তিনটি নেটওয়ার্ক।" },
        { t: "দুটি নিয়ম", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "Web server public ঠিকানা 203.0.113.3 পায়। Database কোনোটিই পায় না, তাই সে internet-এ যেতেই পারে না। তারপর দুটি list: FROM-INTERNET আর FROM-DMZ।" },
        { t: "Web server", do: ["Server0: 10.7.1.10, mask 255.255.255.0, gateway 10.7.1.1"], why: "এর আসল ঠিকানা ব্যক্তিগত। দুনিয়া শুধু 203.0.113.3 দেখে।" },
        { t: "শোকেস", do: ["Server0, Services, HTTP: index.html বদলান, শিরোনাম Sari shop।"], why: "HTTPS আগে থেকেই চালু। অচেনা লোকের জন্য আমরা শুধু এই পথটিই খুলি।" },
        { t: "গুদাম", do: ["Server1: 10.7.2.10, mask 255.255.255.0, gateway 10.7.2.1", "Services, HTTP: শিরোনাম Database।"], why: "Packet Tracer-এ আসল database নেই। একটি web পাতা তার জায়গা নেয়, পথ পরীক্ষার জন্য এটুকুই যথেষ্ট।" },
        { t: "কর্মীর PC", do: ["PC1: 10.7.2.20, mask 255.255.255.0, gateway 10.7.2.1"], why: "এটি বাড়ির ভিতরে, database-এর পাশে।" },
        { t: "যেকোনো জায়গার গ্রাহক", do: ["PC0: 198.51.100.10, mask 255.255.255.0, gateway 198.51.100.1"], why: "এটি ভালো গ্রাহকও হতে পারে, চোরও হতে পারে। Router তা জানতে পারে না, তাই সবার জন্য একই নিয়ম।" },
        { t: "টোকা দেওয়া মানা", do: ["PC0, Command Prompt।"], why: "নিয়ম শুধু port 443-এর অনুমতি দেয়। Ping অন্য জিনিস, তাই router না বলে।", say: ["নমস্কার, কেউ আছেন?", "এখানে শুধু HTTPS। থামুন।"] },
        { t: "দোকান খোলা", do: ["PC0, Web Browser: https://203.0.113.3"], why: "একমাত্র খোলা দরজাটি কাজ করে। পথে router 203.0.113.3-কে 10.7.1.10-এ বদলায়।", say: ["দোকানের পাতা, দয়া করে।", "আপনার জন্য একজন গ্রাহক।", "স্বাগত! আজই order করুন।"] },
        { t: "কর্মীরা বাইরে যেতে পারেন", do: ["PC1, Command Prompt।"], why: "উত্তর ফিরে আসে, কারণ list-এ echo-reply-র অনুমতি আছে। প্রথম ping ARP-র কারণে হারায়।" },
        { t: "আমরা চোর সাজি", do: ["Server0, Desktop, Command Prompt। ভাবুন, এই server-এ চোর বসে আছে।"], why: "Destination host unreachable। সামনের ঘর থেকে কর্মীদের PC-তে কেউ পৌঁছায় না।", say: ["আমি কর্মীর PC দেখতে চাই।", "না। আপনি সামনের ঘরেই থাকবেন।"] },
        { t: "একটিমাত্র অনুমতি", do: ["Server0, Web Browser: https://10.7.2.10"], why: "দোকানের database লাগে, তাই এই পথ খোলা। এখানে চোর এখনও জিজ্ঞেস করতে পারে। তাই database-এর নিজের password আর নিজের নিয়মও চাই।" },
        { t: "Router গুনেছে", do: ["Router1, CLI।"], why: "11টি packet দোকানে, 3টি বাইরে থেকে আটকানো, 4টি web server থেকে আটকানো। বাস্তবে নিজের server থেকে এমন আটকানো একটি সতর্কসংকেত।" },
        { t: "দ্বিতীয় নিয়মটি সরাই", do: ["Router1, CLI। Text paste করুন। শুধু পরীক্ষা: সেভ করবেন না।"], why: "অনেক ছোট কোম্পানি এভাবেই চলে, আর জানেও না।" },
        { t: "চোর বাড়ির ভিতরে", do: ["Server0, Command Prompt।"], why: "চারটি উত্তর। একটি চুরি হওয়া server, আর পুরো কোম্পানি খোলা। বড় data চুরি এভাবেই শুরু হয়।", say: ["আর এবার? পথ খোলা?", "হ্যাঁ, আমি এখানে।"] },
        { t: "নিয়ম ফিরে এল", do: ["Router1, CLI। Text paste করুন।"], why: "একটি লাইন পুরো বাড়ির ভাগ্য ঠিক করে।" },
        { t: "আবার বন্ধ", do: ["Server0, Command Prompt। তারপর ফাইল সেভ করুন।"], why: "তিনটি পরীক্ষা এক window-তে: বন্ধ, খোলা, বন্ধ। নিয়ম সবসময় দুভাবেই পরীক্ষা করুন।" }
      ],
      fix: [["দোকান খোলে না", "http নয়, https লিখুন। তারপর show ip nat translations দেখুন: 10.7.1.10 কি 203.0.113.3-এর সঙ্গে জোড়া?"], ["কর্মী বাইরে থেকে উত্তর পান না", "ফেরার জন্য list FROM-INTERNET-এ established আর echo-reply লাইন লাগবে।"], ["Web server database-কে জিজ্ঞেস করতে পারে না", "Port 443-এর permit লাইন deny ip any any-র উপরে থাকতে হবে।"], ["নিয়মে কিছুই বদলায় না", "List-টি ip access-group দিয়ে ঠিক port-এ আর in সহ লাগানো তো?"]],
      quiz: ["কোম্পানি সারা দুনিয়ার জন্য একটি mail server যোগ করে। সেটি কোথায় যাবে, আর কী বদলাবেন?", "DMZ-তে, কারণ অচেনা লোকের সেখানে পৌঁছাতে হবে। সেটি static NAT দিয়ে নিজের public ঠিকানা পায়, FROM-INTERNET-এ port 25-এর আরও একটি permit লাইন, আর FROM-DMZ-তে ফেরার পথ। Internet থেকে সরাসরি ভিতরের পথ কখনও খুলবেন না।"],
      test: [
        { q: "DMZ-তে কী থাকে?", o: ["যে server-এ অচেনা লোকের পৌঁছাতে হয়", "কর্মীদের PC", "Database"], w: "এটি দোকানের সামনের ঘর।" },
        { q: "Internet থেকে কোন দরজা খোলা?", o: ["শুধু web server-এ HTTPS", "সব port", "শুধু ping"], w: "Port 443, আর কিছু না।" },
        { q: "Web server ভিতরে কী করতে পারে?", o: ["শুধু database-কে জিজ্ঞেস করতে পারে", "সব PC দেখতে পারে", "একেবারেই কিছু না"], w: "একটি লাইন অনুমতি দেয়, পরেরটি বাকি সব আটকায়।" },
        { q: "Database-এর public ঠিকানা নেই কেন?", o: ["বাইরের কারও সেখানে পৌঁছানোর দরকার নেই", "সেটি পুরোনো", "ভুলে গেছি"], w: "যা নেই, তাকে আক্রমণ করা যায় না।" },
        { q: "আটকানো packet এসেছে আপনার নিজের web server থেকে। মানে কী?", o: ["হয়তো কেউ ঢুকে পড়েছে", "সব স্বাভাবিক", "কেবল খারাপ"], w: "আপনার server-এর এটি চেষ্টা করারই কথা নয়।" }
      ],
      ask: [
        ["DMZ কী?", "Internet আর ভিতরের মাঝের আলাদা নেটওয়ার্ক। অচেনা লোকের জন্য server সেখানে থাকে। একটি ভেঙে ঢুকলেও দ্বিতীয় নিয়মগুলি ভিতরকে বাঁচায়।"],
        ["DMZ-র জন্য একটি firewall না দুটি?", "তিন port-এর একটি সস্তা আর সহজ। দুটি, আর আলাদা কোম্পানির হলে, বেশি নিরাপদ: একটি ভুল বা একটি bug সব খুলে দেয় না।"],
        ["established শব্দের দুর্বলতা কী?", "এটি শুধু ACK আর RST flag দেখে। আক্রমণকারী নিজেই তা বসাতে পারে। Stateful firewall প্রতিটি কথাবার্তা মনে রাখে আর বেশি নিরাপদ।"],
        ["Web application firewall কী করে?", "HTTPS অনুরোধের ভিতরে দেখে আর SQL injection-এর মতো আক্রমণ থামায়। Access list শুধু ঠিকানা আর port দেখে।"],
        ["দোকানকে overload আক্রমণ থেকে কীভাবে বাঁচাবেন?", "সামনে একটি provider বা CDN যা বড় বন্যা ছাঁকে, প্রতিটি প্রেরকের সীমা, load balancer-এর পিছনে কয়েকটি server, আর কাকে ফোন করবেন তার পরিকল্পনা।"],
        ["Web server-এ কেউ ঢুকে পড়েছে। কী করবেন?", "সেটিকে নেটওয়ার্ক থেকে সরান, কিন্তু বন্ধ করবেন না, কারণ সূত্র memory-তে আছে। Password বদলান, log দেখুন, পরিষ্কার copy থেকে নতুন করে বানান, আর আইন মেনে গ্রাহকদের জানান।"]
      ]
    }
  };
}
