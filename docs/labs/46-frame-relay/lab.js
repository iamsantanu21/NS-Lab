{
  const N = ["PC0", "PC1", "PC2", "Router0", "Router1", "Router2", "Cloud0", "link"], D = [...N, "PC0.ip", "PC1.ip", "PC2.ip"];
  const a = "192.168.1.10", b = "192.168.2.10", c = "192.168.3.10", Q = ["PC0", "PC1"], R = ["PC1", "PC0"], F = ["PC1", "PC2"], f = ["PC2", "PC1"], h = (n, t, x, y) => ["DLCI " + n, "", t, x, y];
  window.LAB = {
    title: "Frame Relay",
    goal: "Connect three offices through the network of a phone company, with only one cable for each office.",
    example: "Your house has one road. But the road leads to a big crossing, and from there you reach every friend. The sign with the number shows the way.",
    need: "Three PT-Router devices, one PT-Cloud, three PCs, serial cables",
    file: "46-frame-relay.pkt", audio: true, z: .6,
    nodes: { PC0: { x: 55, y: 180, ip: a, mac: "0001.9606.514E" }, Router0: { x: 185, y: 118, kind: "router" }, Cloud0: { x: 350, y: 118, kind: "cloud" }, Router1: { x: 515, y: 118, kind: "router" }, PC1: { x: 645, y: 180, ip: b, mac: "0002.4A6C.AD8E" }, Router2: { x: 350, y: 186, kind: "router" }, PC2: { x: 500, y: 184, ip: c, mac: "0002.172E.8912" } },
    links: [["PC0", "Router0"], ["Router0", "Cloud0"], ["Cloud0", "Router1"], ["Router1", "PC1"], ["Cloud0", "Router2"], ["Router2", "PC2"]],
    idea: [
      { t: "Why do we need this?", say: "A company has three offices in three cities. With rented lines you need one line for every pair. For three offices that is three lines, for ten offices it is forty-five. That is far too expensive. Frame Relay needs only one cable for each office.", w: ["3 offices: 3 lines", "10 offices: 45 lines", "Frame Relay: one per office"],
        draw: [{ k: "row", x: 100, y: 95, t: 0, at: 5 }, { k: "row", x: 100, y: 185, no: true, t: 1, at: 8 }, { k: "row", x: 100, y: 275, t: 2, at: 14 }] },
      { t: "The big crossing", say: "Think of a town. Nobody builds a private road to each friend. Every house has one road, and it leads to a big crossing. There you follow the signs. Many people use the crossing, but everybody comes to the right house.", w: ["Crossing"],
        draw: [{ k: "road", x: 130, y: 110, x2: 280, y2: 170, at: 3 }, { k: "road", x: 510, y: 110, x2: 360, y2: 170, at: 4 }, { k: "road", x: 320, y: 310, x2: 320, y2: 210, at: 5 }, { k: "house", x: 100, y: 105, z: .7, t: "A", at: 1 }, { k: "house", x: 540, y: 105, z: .7, t: "B", at: 1.5 }, { k: "house", x: 470, y: 290, z: .7, t: "C", at: 2 }, { k: "road", x: 330, y: 310, x2: 420, y2: 310, at: 5.5 }, { k: "part", x: 320, y: 185, w: 170, h: 60, key: 1, t: 0, at: 6 }] },
      { t: "The number on the door", say: "In the network of the phone company the signs are numbers. Such a number is called DLCI. Router zero sends with the number 102, and the message comes out at router one. With 103 it comes out at router two. The number counts only on your own cable. The other side has its own number for the same way.", w: ["R0", "102", "103", "R1", "R2"],
        draw: [{ k: "line", x: 160, y: 185, x2: 480, y2: 100, at: 5 }, { k: "line", x: 160, y: 185, x2: 480, y2: 270, at: 9 }, { k: "part", x: 110, y: 185, w: 100, h: 64, t: 0, at: 1 }, { k: "text", x: 300, y: 125, t: 1, at: 5 }, { k: "text", x: 300, y: 260, t: 2, at: 9 }, { k: "part", x: 530, y: 100, w: 100, h: 64, t: 3, at: 7 }, { k: "part", x: 530, y: 270, w: 100, h: 64, t: 4, at: 11 }] },
      { t: "The fixed way", say: "The way between two offices is called PVC. The phone company sets it up once, and then it is always there. It is not a cable of its own. It is only an entry in the machines of the company. So a new way needs no new cable, only two new numbers.", w: ["PVC: a fixed way", "No cable of its own", "New way: two new numbers"],
        draw: [{ k: "row", x: 100, y: 95, t: 0, at: 1 }, { k: "row", x: 100, y: 185, t: 1, at: 6 }, { k: "row", x: 100, y: 275, t: 2, at: 12 }] },
      { t: "Who sits behind the number?", say: "The router knows its numbers, but which address is behind 102? It simply asks: who is there? And the other router answers with its address. This works by itself and is called Inverse ARP. Normal ARP asks for the hardware address. This one asks the other way round.", w: ["102: who is there?", "I am 10.0.0.2"],
        draw: [{ k: "router", x: 120, y: 250, t: "R0", at: .5 }, { k: "router", x: 520, y: 250, t: "R1", at: .8 }, { k: "line", x: 200, y: 250, x2: 440, y2: 250, at: 1.2 }, { k: "say", x: 180, y: 130, t: 0, at: 5 }, { k: "say", x: 470, y: 130, t: 1, at: 8 }] },
      { t: "Our plan", say: "We play the phone company too. First we give the cloud its numbers and connect them. Then we set up the three routers. At the start only the head office reaches the others. At the end we add the missing way between the two branches.", w: ["Numbers in the cloud", "Three routers", "Two ways from the head office", "Add the third way"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Connect the devices", img: "01-cables", hi: [26, 186, 356, 360], show: N, do: ["Place three PT-Router devices, one PT-Cloud and three PCs.", "Connect every router with a Serial DCE cable to the cloud: Router0 to Serial0, Router1 to Serial1, Router2 to Serial2. Start at the cloud.", "Connect a PC to each router."], why: "The cloud plays the network of the phone company. It gives the beat, so it is the DCE side. The routers need no clock rate today." },
      { t: "Numbers for Router0", img: "02-dlci0", hi: [552, 190, 512, 106], show: N, do: ["Click the cloud, Config, Serial0.", "Type 102 and the name R0-R1, then Add.", "Type 103 and the name R0-R2, then Add."], why: "Router0 is the head office. It gets two numbers, because it wants to reach two offices. The name helps only us." },
      { t: "A number for Router1", img: "03-dlci1", hi: [552, 190, 512, 92], show: N, do: ["Click Serial1.", "Type 201 and the name R1-R0, then Add."], why: "Router1 also needs a number for the way to the head office. It has its own number, 201. Read it like this: from 2 to 1." },
      { t: "A number for Router2", img: "04-dlci2", hi: [552, 190, 512, 92], show: N, do: ["Click Serial2.", "Type 301 and the name R2-R0, then Add."], why: "From 3 to 1. Now every end has a number, but the ends are not connected yet." },
      { t: "Connect the ends", img: "05-circuits", hi: [567, 126, 492, 134], show: N, do: ["Click Frame Relay under Connections.", "Choose Serial0 R0-R1 and Serial1 R1-R0, then Add.", "Choose Serial0 R0-R2 and Serial2 R2-R0, then Add."], why: "Each line in the list is one fixed way, one PVC. What comes in with 102 goes out with 201, and back again." },
      { t: "Addresses of the PCs", img: "06-pc0", hi: [420, 198, 652, 78], show: D, do: ["PC0: 192.168.1.10, gateway 192.168.1.1.", "PC1: 192.168.2.10, gateway 192.168.2.1.", "PC2: 192.168.3.10, gateway 192.168.3.1."], why: "Three offices, three networks." },
      { t: "Set up Router0", img: "07-r0", hi: [418, 332, 638, 288], show: D, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\nhostname R0\ninterface fa0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\ninterface s2/0\nencapsulation frame-relay\nip address 10.0.0.1 255.255.255.0\nno shutdown\nip route 192.168.2.0 255.255.255.0 10.0.0.2\nip route 192.168.3.0 255.255.255.0 10.0.0.3", why: "The new line is encapsulation frame-relay. We do not type any number here. The cloud tells the router its numbers by itself. This talk is called LMI." },
      { t: "Set up Router1", img: "08-r1", hi: [418, 332, 638, 288], show: D, do: ["Type the commands on Router1."], cmd: "enable\nconfigure terminal\nhostname R1\ninterface fa0/0\nip address 192.168.2.1 255.255.255.0\nno shutdown\ninterface s2/0\nencapsulation frame-relay\nip address 10.0.0.2 255.255.255.0\nno shutdown\nip route 192.168.1.0 255.255.255.0 10.0.0.1\nip route 192.168.3.0 255.255.255.0 10.0.0.3", why: "All three serial ports are in the same network 10.0.0.0, as if they were on one switch." },
      { t: "Set up Router2", img: "09-r2", hi: [418, 332, 638, 288], show: D, do: ["Type the commands on Router2."], cmd: "enable\nconfigure terminal\nhostname R2\ninterface fa0/0\nip address 192.168.3.1 255.255.255.0\nno shutdown\ninterface s2/0\nencapsulation frame-relay\nip address 10.0.0.3 255.255.255.0\nno shutdown\nip route 192.168.1.0 255.255.255.0 10.0.0.1\nip route 192.168.2.0 255.255.255.0 10.0.0.2", why: "It is the same work for the third office." },
      { t: "All lights are green", img: "10-network", hi: [26, 186, 356, 360], show: D, do: ["Look at the network."], why: "Every office has only one cable to the cloud. Count them: three cables for three offices." },
      { t: "The list of numbers", img: "11-map0", hi: [418, 557, 638, 98], show: D, do: ["Type the command on Router0."], cmd: "show frame-relay map", why: "Behind number 102 sits 10.0.0.2, behind 103 sits 10.0.0.3. The word dynamic means that the router found it out by itself, with Inverse ARP." },
      { t: "The head office reaches both", img: "12-pc0-works", hi: [421, 209, 430, 264], show: D, do: ["Ping PC1 and PC2 from PC0."], cmd: "ping 192.168.2.10\nping 192.168.3.10", why: "Both answer. Only the first message was lost each time. Look at the time: more than 20 milliseconds. A serial line is slow.",
        flow: [["Router0", "Cloud0", "ICMP", "To R1, so number 102.", "req", Q, h(102, 127, a, b)], ["Cloud0", "Router1", "ICMP", "102 comes out as 201.", "req", Q, h(201, 127, a, b)], ["Router1", "Cloud0", "ICMP", "Back with number 201.", "rep", R, h(201, 127, b, a)], ["Cloud0", "Router0", "ICMP", "201 comes out as 102.", "rep", R, h(102, 127, b, a)]] },
      { t: "The branches do not reach each other", img: "13-pc1-fails", hi: [421, 209, 430, 64], show: D, do: ["Ping PC2 from PC1."], cmd: "ping 192.168.3.10", why: "No answer. Router1 has the way in its table, but no number for 10.0.0.3. Nobody ordered a PVC between these two offices." },
      { t: "Order two new numbers", img: "14-dlci-new", hi: [552, 190, 512, 102], show: D, do: ["In the cloud, on Serial1: add 203 with the name R1-R2.", "On Serial2: add 302 with the name R2-R1."], why: "From 2 to 3, and from 3 to 2. The cables stay as they are." },
      { t: "Connect the third way", img: "15-circuit3", hi: [567, 126, 492, 164], show: D, do: ["Click Frame Relay.", "Choose Serial1 R1-R2 and Serial2 R2-R1, then Add."], why: "Now there are three ways. Every office can reach every other one directly. This is called a full mesh." },
      { t: "The branches talk directly", img: "16-pc1-works", hi: [421, 377, 430, 64], show: D, do: ["Wait a minute, then ping PC2 from PC1 again."], cmd: "ping 192.168.3.10", why: "Four of four. On the routers we changed nothing. They learned the new number by themselves.",
        flow: [["Router1", "Cloud0", "ICMP", "To R2, so number 203.", "req", F, h(203, 127, b, c)], ["Cloud0", "Router2", "ICMP", "203 comes out as 302.", "req", F, h(302, 127, b, c)], ["Router2", "Cloud0", "ICMP", "Back with number 302.", "rep", f, h(302, 127, c, b)], ["Cloud0", "Router1", "ICMP", "302 comes out as 203.", "rep", f, h(203, 127, c, b)]] },
      { t: "The new line in the list", img: "17-map1", hi: [418, 514, 638, 108], show: D, do: ["Type the command on Router1."], cmd: "show frame-relay map", why: "Router1 now knows two numbers: 201 to the head office and 203 to the other branch." },
      { t: "Is the way alive?", img: "18-pvc", hi: [418, 346, 638, 180], show: D, do: ["Type the command on Router1."], cmd: "show frame-relay pvc", why: "ACTIVE means that the whole way is fine. INACTIVE means that the other end has a problem. DELETED means that the cloud does not know this number." }
    ],
    fix: [["The map is empty", "Check encapsulation frame-relay on both routers and the lines in the cloud under Frame Relay. Then wait a minute."], ["The PVC is DELETED", "The number does not exist at this port of the cloud. Look at Config, Serial0, 1 or 2."], ["The serial port stays down", "The cable is on the wrong port of the cloud, or no shutdown is missing."], ["One branch reaches only the head office", "The way between the branches is missing. Add two numbers and connect them, as in the last steps."]],
    quiz: ["Four offices are connected with Frame Relay. How many cables to the phone company do you need, and how many PVCs if everybody should reach everybody directly?", "Four cables, one for each office. And six PVCs: 4 times 3, divided by 2."],
    test: [
      { q: "What is a DLCI?", o: ["A cable", "The number of a way on your own cable", "The address of a PC"], a: 1, w: "It is like the number on a door, and it counts only at your own place." },
      { q: "How many cables does one office need?", o: ["One", "One for each other office", "None"], a: 0, w: "Many ways run through the same cable." },
      { q: "What does Inverse ARP find out?", o: ["The password", "The hardware address", "The IP address behind a number"], a: 2, w: "In the list you see the word dynamic." },
      { q: "Why did the branches not reach each other?", o: ["A PVC was missing", "The cable was too long", "The PCs were off"], a: 0, w: "Without a way through the cloud there is no number for the other branch." },
      { q: "What does the status ACTIVE mean?", o: ["The port is off", "The whole way is fine", "The number is missing"], a: 1, w: "Both ends and the cloud agree." }
    ],
    ask: [
      ["What is Frame Relay?", "A packet-switched WAN service on layer 2. Many virtual circuits share one physical line. It has error detection, but no correction."],
      ["Why does a DLCI have only local meaning?", "Every switch in the provider network exchanges the DLCI for the next one. So the same PVC has another number at each end, and the same number can be used at many places."],
      ["What is LMI?", "The Local Management Interface. It is a talk between router and Frame Relay switch about keepalives and the status of the PVCs. The types are cisco, ansi and q933a."],
      ["What is the problem with distance vector protocols in hub and spoke?", "Split horizon. The hub learns a route on the serial interface and does not send it out on the same interface. Point-to-point subinterfaces solve this."],
      ["What do FECN, BECN and DE mean?", "FECN and BECN tell the receiver and the sender that the network is full. DE marks frames above the agreed rate, which may be dropped first."],
      ["Is Frame Relay still used?", "Hardly. MPLS, Ethernet services and VPNs over the internet have replaced it. But the idea of virtual circuits and labels lives on."]
    ],
    hi: {
      title: "Frame Relay", goal: "तीन दफ़्तरों को फ़ोन कंपनी के नेटवर्क से जोड़ें, हर दफ़्तर के लिए सिर्फ़ एक केबल।",
      example: "आपके घर की एक ही सड़क है। पर वह एक बड़े चौराहे तक जाती है, और वहाँ से आप हर दोस्त तक पहुँचते हैं। नंबर वाला बोर्ड रास्ता बताता है।", need: "तीन PT-Router, एक PT-Cloud, तीन PC, serial केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी के तीन शहरों में तीन दफ़्तर हैं। किराए की लाइनों से हर जोड़ी के लिए एक लाइन चाहिए। तीन दफ़्तरों के लिए तीन लाइनें, दस दफ़्तरों के लिए पैंतालीस। यह बहुत महँगा है। Frame Relay में हर दफ़्तर को सिर्फ़ एक केबल चाहिए।", w: ["3 दफ़्तर: 3 लाइनें", "10 दफ़्तर: 45 लाइनें", "Frame Relay: हर दफ़्तर की एक"] },
        { t: "बड़ा चौराहा", say: "एक शहर सोचिए। कोई भी हर दोस्त तक अपनी अलग सड़क नहीं बनाता। हर घर की एक सड़क है, और वह बड़े चौराहे तक जाती है। वहाँ आप बोर्ड देखकर चलते हैं। चौराहे से बहुत लोग गुज़रते हैं, पर हर कोई सही घर पहुँचता है।", w: ["चौराहा"] },
        { t: "दरवाज़े का नंबर", say: "फ़ोन कंपनी के नेटवर्क में ये बोर्ड नंबर होते हैं। ऐसे नंबर को DLCI कहते हैं। Router ज़ीरो 102 नंबर से भेजे, तो संदेश router वन पर निकलता है। 103 से भेजे, तो router टू पर। यह नंबर सिर्फ़ आपकी अपनी केबल पर चलता है। उसी रास्ते के लिए दूसरी तरफ़ का अपना नंबर होता है।", w: ["R0", "102", "103", "R1", "R2"] },
        { t: "पक्का रास्ता", say: "दो दफ़्तरों के बीच के रास्ते को PVC कहते हैं। फ़ोन कंपनी उसे एक बार बनाती है, फिर वह हमेशा रहता है। वह कोई अलग केबल नहीं है। वह बस कंपनी की मशीनों में एक लिखी हुई लाइन है। इसलिए नए रास्ते को नई केबल नहीं चाहिए, सिर्फ़ दो नए नंबर।", w: ["PVC: पक्का रास्ता", "अपनी अलग केबल नहीं", "नया रास्ता: दो नए नंबर"] },
        { t: "नंबर के पीछे कौन है?", say: "Router को अपने नंबर पता हैं, पर 102 के पीछे कौन-सा पता है? वह बस पूछता है: वहाँ कौन है? और दूसरा router अपना पता बताता है। यह अपने आप होता है और इसे Inverse ARP कहते हैं। सामान्य ARP हार्डवेयर पता पूछता है। यह उलटा पूछता है।", w: ["102: वहाँ कौन है?", "मैं 10.0.0.2 हूँ"] },
        { t: "हमारी योजना", say: "हम फ़ोन कंपनी का काम भी करेंगे। पहले cloud को नंबर देंगे और उन्हें जोड़ेंगे। फिर तीनों router सेट करेंगे। शुरू में सिर्फ़ मुख्य दफ़्तर बाक़ी दोनों तक पहुँचेगा। आख़िर में हम दोनों शाखाओं के बीच का छूटा हुआ रास्ता जोड़ेंगे।", w: ["Cloud में नंबर", "तीन router", "मुख्य दफ़्तर से दो रास्ते", "तीसरा रास्ता जोड़ें"] }
      ],
      steps: [
        { t: "डिवाइस जोड़ें", do: ["तीन PT-Router, एक PT-Cloud और तीन PC रखें।", "हर router को Serial DCE केबल से cloud में जोड़ें: Router0 को Serial0 में, Router1 को Serial1 में, Router2 को Serial2 में। Cloud से शुरू करें।", "हर router में एक PC जोड़ें।"], why: "Cloud यहाँ फ़ोन कंपनी का नेटवर्क है। ताल वही देता है, इसलिए वही DCE है। आज router को clock rate नहीं चाहिए।" },
        { t: "Router0 के नंबर", do: ["Cloud पर क्लिक करें, Config, Serial0।", "102 और नाम R0-R1 लिखें, फिर Add।", "103 और नाम R0-R2 लिखें, फिर Add।"], why: "Router0 मुख्य दफ़्तर है। उसे दो नंबर मिलते हैं, क्योंकि उसे दो दफ़्तरों तक पहुँचना है। नाम सिर्फ़ हमारी मदद के लिए है।" },
        { t: "Router1 का नंबर", do: ["Serial1 पर क्लिक करें।", "201 और नाम R1-R0 लिखें, फिर Add।"], why: "Router1 को भी मुख्य दफ़्तर के रास्ते का नंबर चाहिए। उसका अपना नंबर है, 201। इसे ऐसे पढ़ें: 2 से 1 तक।" },
        { t: "Router2 का नंबर", do: ["Serial2 पर क्लिक करें।", "301 और नाम R2-R0 लिखें, फिर Add।"], why: "3 से 1 तक। अब हर सिरे का नंबर है, पर सिरे अभी जुड़े नहीं हैं।" },
        { t: "सिरे जोड़ें", do: ["Connections के नीचे Frame Relay पर क्लिक करें।", "Serial0 R0-R1 और Serial1 R1-R0 चुनें, फिर Add।", "Serial0 R0-R2 और Serial2 R2-R0 चुनें, फिर Add।"], why: "सूची की हर लाइन एक पक्का रास्ता है, एक PVC। जो 102 से अंदर आता है वह 201 से बाहर जाता है, और उलटा भी।" },
        { t: "PC के पते", do: ["PC0: 192.168.1.10, gateway 192.168.1.1।", "PC1: 192.168.2.10, gateway 192.168.2.1।", "PC2: 192.168.3.10, gateway 192.168.3.1।"], why: "तीन दफ़्तर, तीन नेटवर्क।" },
        { t: "Router0 सेट करें", do: ["Router0 पर कमांड लिखें।"], why: "नई लाइन encapsulation frame-relay है। यहाँ हम कोई नंबर नहीं लिखते। Cloud ख़ुद router को उसके नंबर बताता है। इस बातचीत को LMI कहते हैं।" },
        { t: "Router1 सेट करें", do: ["Router1 पर कमांड लिखें।"], why: "तीनों serial पोर्ट एक ही नेटवर्क 10.0.0.0 में हैं, जैसे एक ही switch पर हों।" },
        { t: "Router2 सेट करें", do: ["Router2 पर कमांड लिखें।"], why: "तीसरे दफ़्तर के लिए भी वही काम।" },
        { t: "सब बत्तियाँ हरी", do: ["नेटवर्क को देखें।"], why: "हर दफ़्तर से cloud तक सिर्फ़ एक केबल है। गिनें: तीन दफ़्तरों के लिए तीन केबल।" },
        { t: "नंबरों की सूची", do: ["Router0 पर कमांड लिखें।"], why: "102 नंबर के पीछे 10.0.0.2 है, 103 के पीछे 10.0.0.3। Dynamic शब्द का मतलब है कि router ने यह ख़ुद पता किया, Inverse ARP से।" },
        { t: "मुख्य दफ़्तर दोनों तक पहुँचा", do: ["PC0 से PC1 और PC2 को ping करें।"], why: "दोनों जवाब देते हैं। हर बार सिर्फ़ पहला संदेश खोया। समय देखें: 20 मिलीसेकंड से ज़्यादा। Serial लाइन धीमी होती है।", say: ["R1 के लिए, यानी नंबर 102।", "102 बाहर 201 बनकर निकलता है।", "201 नंबर से वापस।", "201 बाहर 102 बनकर निकलता है।"] },
        { t: "शाखाएँ आपस में नहीं पहुँचतीं", do: ["PC1 से PC2 को ping करें।"], why: "कोई जवाब नहीं। Router1 की table में रास्ता है, पर 10.0.0.3 का कोई नंबर नहीं है। इन दो दफ़्तरों के बीच किसी ने PVC नहीं मँगवाया।" },
        { t: "दो नए नंबर मँगवाएँ", do: ["Cloud में Serial1 पर: 203 जोड़ें, नाम R1-R2।", "Serial2 पर: 302 जोड़ें, नाम R2-R1।"], why: "2 से 3 तक, और 3 से 2 तक। केबल वैसी ही रहती हैं।" },
        { t: "तीसरा रास्ता जोड़ें", do: ["Frame Relay पर क्लिक करें।", "Serial1 R1-R2 और Serial2 R2-R1 चुनें, फिर Add।"], why: "अब तीन रास्ते हैं। हर दफ़्तर दूसरे तक सीधे पहुँच सकता है। इसे full mesh कहते हैं।" },
        { t: "शाखाएँ सीधे बात करती हैं", do: ["एक मिनट रुकें, फिर PC1 से PC2 को ping करें।"], why: "चार में से चार। Router पर हमने कुछ नहीं बदला। उन्होंने नया नंबर ख़ुद सीख लिया।", say: ["R2 के लिए, यानी नंबर 203।", "203 बाहर 302 बनकर निकलता है।", "302 नंबर से वापस।", "302 बाहर 203 बनकर निकलता है।"] },
        { t: "सूची में नई लाइन", do: ["Router1 पर कमांड लिखें।"], why: "Router1 अब दो नंबर जानता है: 201 मुख्य दफ़्तर के लिए और 203 दूसरी शाखा के लिए।" },
        { t: "क्या रास्ता ठीक है?", do: ["Router1 पर कमांड लिखें।"], why: "ACTIVE का मतलब है कि पूरा रास्ता ठीक है। INACTIVE का मतलब है कि दूसरे सिरे पर दिक़्क़त है। DELETED का मतलब है कि cloud इस नंबर को नहीं जानता।" }
      ],
      fix: [["Map ख़ाली है", "दोनों router पर encapsulation frame-relay देखें, और cloud में Frame Relay के नीचे की लाइनें। फिर एक मिनट रुकें।"], ["PVC DELETED है", "Cloud के इस पोर्ट पर यह नंबर नहीं है। Config में Serial0, 1 या 2 देखें।"], ["Serial पोर्ट down रहता है", "केबल cloud के ग़लत पोर्ट में है, या no shutdown नहीं लिखा।"], ["एक शाखा सिर्फ़ मुख्य दफ़्तर तक पहुँचती है", "शाखाओं के बीच का रास्ता नहीं है। दो नंबर जोड़कर उन्हें मिलाएँ, जैसे आख़िरी स्टेप में।"]],
      quiz: ["चार दफ़्तर Frame Relay से जुड़े हैं। फ़ोन कंपनी तक कितनी केबल चाहिए, और हर कोई हर किसी तक सीधे पहुँचे, तो कितने PVC?", "चार केबल, हर दफ़्तर की एक। और छह PVC: 4 गुणा 3, भाग 2।"],
      test: [
        { q: "DLCI क्या है?", o: ["एक केबल", "आपकी अपनी केबल पर रास्ते का नंबर", "PC का पता"], w: "यह दरवाज़े के नंबर जैसा है, और सिर्फ़ आपके यहाँ चलता है।" },
        { q: "एक दफ़्तर को कितनी केबल चाहिए?", o: ["एक", "हर दूसरे दफ़्तर के लिए एक", "एक भी नहीं"], w: "एक ही केबल में कई रास्ते चलते हैं।" },
        { q: "Inverse ARP क्या पता करता है?", o: ["पासवर्ड", "हार्डवेयर पता", "नंबर के पीछे का IP पता"], w: "सूची में dynamic शब्द दिखता है।" },
        { q: "शाखाएँ एक-दूसरे तक क्यों नहीं पहुँचीं?", o: ["एक PVC नहीं था", "केबल बहुत लंबी थी", "PC बंद थे"], w: "Cloud में रास्ता न हो, तो दूसरी शाखा का नंबर भी नहीं होता।" },
        { q: "ACTIVE का मतलब क्या है?", o: ["पोर्ट बंद है", "पूरा रास्ता ठीक है", "नंबर नहीं है"], w: "दोनों सिरे और cloud सहमत हैं।" }
      ],
      ask: [
        ["Frame Relay क्या है?", "Layer 2 की packet-switched WAN सेवा। कई virtual circuit एक ही असली लाइन बाँटते हैं। इसमें error पकड़ी जाती है, पर सुधारी नहीं जाती।"],
        ["DLCI सिर्फ़ अपनी जगह पर ही क्यों मायने रखता है?", "कंपनी के नेटवर्क का हर switch DLCI को अगले नंबर से बदल देता है। इसलिए एक ही PVC का हर सिरे पर अलग नंबर होता है, और एक ही नंबर कई जगह काम आ सकता है।"],
        ["LMI क्या है?", "Local Management Interface। Router और Frame Relay switch के बीच keepalive और PVC की हालत की बातचीत। इसके प्रकार cisco, ansi और q933a हैं।"],
        ["Hub and spoke में distance vector protocol की क्या मुश्किल है?", "Split horizon। Hub जिस serial interface से रास्ता सीखता है, उसी से वापस नहीं भेजता। Point-to-point subinterface इसे हल करते हैं।"],
        ["FECN, BECN और DE का मतलब क्या है?", "FECN और BECN पाने वाले और भेजने वाले को बताते हैं कि नेटवर्क भरा है। DE तय दर से ऊपर के frame पर निशान लगाता है, जो पहले गिराए जा सकते हैं।"],
        ["क्या Frame Relay आज भी चलता है?", "लगभग नहीं। उसकी जगह MPLS, Ethernet सेवाएँ और इंटरनेट पर VPN आ गए। पर virtual circuit और label का विचार अब भी ज़िंदा है।"]
      ]
    },
    bn: {
      title: "Frame Relay", goal: "তিনটি অফিসকে ফোন কোম্পানির নেটওয়ার্ক দিয়ে জুড়ুন, প্রতিটি অফিসের জন্য শুধু একটি কেবল।",
      example: "আপনার বাড়ির একটিই রাস্তা। কিন্তু সেটি একটি বড় মোড়ে যায়, আর সেখান থেকে আপনি সব বন্ধুর কাছে পৌঁছান। নম্বর লেখা বোর্ড পথ দেখায়।", need: "তিনটি PT-Router, একটি PT-Cloud, তিনটি PC, serial কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানির তিন শহরে তিনটি অফিস। ভাড়ার লাইনে প্রতি জোড়ার জন্য একটি লাইন লাগে। তিনটি অফিসে তিনটি লাইন, দশটি অফিসে পঁয়তাল্লিশটি। এর খরচ অনেক বেশি। Frame Relay-তে প্রতিটি অফিসের শুধু একটি কেবল লাগে।", w: ["3টি অফিস: 3টি লাইন", "10টি অফিস: 45টি লাইন", "Frame Relay: অফিস প্রতি একটি"] },
        { t: "বড় মোড়", say: "একটি শহর ভাবুন। কেউ প্রতিটি বন্ধুর বাড়ি পর্যন্ত নিজের আলাদা রাস্তা বানায় না। প্রতিটি বাড়ির একটি রাস্তা, আর সেটি বড় মোড়ে যায়। সেখানে আপনি বোর্ড দেখে চলেন। মোড় দিয়ে অনেকে যায়, তবু সবাই ঠিক বাড়িতে পৌঁছায়।", w: ["মোড়"] },
        { t: "দরজার নম্বর", say: "ফোন কোম্পানির নেটওয়ার্কে বোর্ডগুলি হলো নম্বর। এমন নম্বরকে বলে DLCI। Router জিরো 102 নম্বর দিয়ে পাঠালে বার্তা বেরোয় router ওয়ানে। 103 দিয়ে পাঠালে router টু-তে। নম্বরটি শুধু আপনার নিজের কেবলে চলে। একই পথের জন্য অন্য দিকের নিজের নম্বর আছে।", w: ["R0", "102", "103", "R1", "R2"] },
        { t: "স্থায়ী পথ", say: "দুটি অফিসের মাঝের পথকে বলে PVC। ফোন কোম্পানি এটি একবার বানায়, তারপর এটি সবসময় থাকে। এটি আলাদা কোনো কেবল নয়। এটি শুধু কোম্পানির যন্ত্রে লেখা একটি লাইন। তাই নতুন পথের জন্য নতুন কেবল লাগে না, শুধু দুটি নতুন নম্বর।", w: ["PVC: স্থায়ী পথ", "নিজের আলাদা কেবল নেই", "নতুন পথ: দুটি নতুন নম্বর"] },
        { t: "নম্বরের পেছনে কে?", say: "Router তার নম্বরগুলি জানে, কিন্তু 102-এর পেছনে কোন ঠিকানা? সে শুধু জিজ্ঞাসা করে: ওখানে কে? আর অন্য router নিজের ঠিকানা বলে। এটি নিজে থেকেই হয়, আর একে বলে Inverse ARP। সাধারণ ARP হার্ডওয়্যার ঠিকানা জিজ্ঞাসা করে। এটি উল্টো দিক থেকে করে।", w: ["102: ওখানে কে?", "আমি 10.0.0.2"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা ফোন কোম্পানির কাজও করব। প্রথমে cloud-কে নম্বর দেব আর সেগুলি জুড়ব। তারপর তিনটি router সেট করব। শুরুতে শুধু প্রধান অফিস অন্য দুটিতে পৌঁছাবে। শেষে আমরা দুই শাখার মাঝের বাকি পথটি যোগ করব।", w: ["Cloud-এ নম্বর", "তিনটি router", "প্রধান অফিস থেকে দুটি পথ", "তৃতীয় পথ যোগ করুন"] }
      ],
      steps: [
        { t: "ডিভাইসগুলি জুড়ুন", do: ["তিনটি PT-Router, একটি PT-Cloud আর তিনটি PC রাখুন।", "প্রতিটি router-কে Serial DCE কেবল দিয়ে cloud-এ জুড়ুন: Router0 যাবে Serial0-তে, Router1 Serial1-এ, Router2 Serial2-তে। Cloud থেকে শুরু করুন।", "প্রতিটি router-এ একটি PC জুড়ুন।"], why: "Cloud এখানে ফোন কোম্পানির নেটওয়ার্ক। তাল সেটিই দেয়, তাই সেটিই DCE। আজ router-দের clock rate লাগে না।" },
        { t: "Router0-র নম্বর", do: ["Cloud-এ ক্লিক করুন, Config, Serial0।", "102 আর নাম R0-R1 লিখুন, তারপর Add।", "103 আর নাম R0-R2 লিখুন, তারপর Add।"], why: "Router0 হলো প্রধান অফিস। সে দুটি নম্বর পায়, কারণ তাকে দুটি অফিসে পৌঁছাতে হবে। নামটি শুধু আমাদের সুবিধার জন্য।" },
        { t: "Router1-এর নম্বর", do: ["Serial1-এ ক্লিক করুন।", "201 আর নাম R1-R0 লিখুন, তারপর Add।"], why: "Router1-এরও প্রধান অফিসের পথের নম্বর চাই। তার নিজের নম্বর 201। এভাবে পড়ুন: 2 থেকে 1।" },
        { t: "Router2-এর নম্বর", do: ["Serial2-তে ক্লিক করুন।", "301 আর নাম R2-R0 লিখুন, তারপর Add।"], why: "3 থেকে 1। এখন প্রতিটি মাথার নম্বর আছে, কিন্তু মাথাগুলি এখনও জোড়া হয়নি।" },
        { t: "মাথাগুলি জুড়ুন", do: ["Connections-এর নিচে Frame Relay-তে ক্লিক করুন।", "Serial0 R0-R1 আর Serial1 R1-R0 বাছুন, তারপর Add।", "Serial0 R0-R2 আর Serial2 R2-R0 বাছুন, তারপর Add।"], why: "তালিকার প্রতিটি লাইন একটি স্থায়ী পথ, একটি PVC। যা 102 দিয়ে ঢোকে তা 201 হয়ে বেরোয়, আবার উল্টোটাও।" },
        { t: "PC-দের ঠিকানা", do: ["PC0: 192.168.1.10, gateway 192.168.1.1।", "PC1: 192.168.2.10, gateway 192.168.2.1।", "PC2: 192.168.3.10, gateway 192.168.3.1।"], why: "তিনটি অফিস, তিনটি নেটওয়ার্ক।" },
        { t: "Router0 সেট করুন", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "নতুন লাইনটি encapsulation frame-relay। এখানে আমরা কোনো নম্বর লিখি না। Cloud নিজেই router-কে তার নম্বরগুলি বলে। এই কথাবার্তাকে বলে LMI।" },
        { t: "Router1 সেট করুন", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "তিনটি serial পোর্টই একই নেটওয়ার্ক 10.0.0.0-তে, যেন এক switch-এ আছে।" },
        { t: "Router2 সেট করুন", do: ["Router2-তে কমান্ডগুলো লিখুন।"], why: "তৃতীয় অফিসের জন্যও একই কাজ।" },
        { t: "সব আলো সবুজ", do: ["নেটওয়ার্কটি দেখুন।"], why: "প্রতিটি অফিস থেকে cloud পর্যন্ত শুধু একটি কেবল। গুনুন: তিনটি অফিসের জন্য তিনটি কেবল।" },
        { t: "নম্বরের তালিকা", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "102 নম্বরের পেছনে 10.0.0.2, 103-এর পেছনে 10.0.0.3। Dynamic শব্দের মানে router এটি নিজে খুঁজে পেয়েছে, Inverse ARP দিয়ে।" },
        { t: "প্রধান অফিস দুটিতেই পৌঁছায়", do: ["PC0 থেকে PC1 আর PC2-কে ping করুন।"], why: "দুটিই উত্তর দেয়। প্রতিবার শুধু প্রথম বার্তাটি হারিয়েছে। সময়টি দেখুন: 20 মিলিসেকেন্ডের বেশি। Serial লাইন ধীর।", say: ["R1-এর জন্য, তাই নম্বর 102।", "102 বেরোয় 201 হয়ে।", "201 নম্বর দিয়ে ফেরত।", "201 বেরোয় 102 হয়ে।"] },
        { t: "শাখা দুটি একে অন্যকে পায় না", do: ["PC1 থেকে PC2-কে ping করুন।"], why: "উত্তর নেই। Router1-এর table-এ পথ আছে, কিন্তু 10.0.0.3-এর কোনো নম্বর নেই। এই দুই অফিসের মাঝে কেউ PVC চায়নি।" },
        { t: "দুটি নতুন নম্বর নিন", do: ["Cloud-এ Serial1-এ: 203 যোগ করুন, নাম R1-R2।", "Serial2-তে: 302 যোগ করুন, নাম R2-R1।"], why: "2 থেকে 3, আর 3 থেকে 2। কেবলগুলি যেমন ছিল তেমনই থাকে।" },
        { t: "তৃতীয় পথ জুড়ুন", do: ["Frame Relay-তে ক্লিক করুন।", "Serial1 R1-R2 আর Serial2 R2-R1 বাছুন, তারপর Add।"], why: "এখন তিনটি পথ। প্রতিটি অফিস অন্যটিতে সরাসরি পৌঁছাতে পারে। একে বলে full mesh।" },
        { t: "শাখা দুটি সরাসরি কথা বলে", do: ["এক মিনিট অপেক্ষা করুন, তারপর PC1 থেকে PC2-কে আবার ping করুন।"], why: "চারটির মধ্যে চারটি। Router-এ আমরা কিছু বদলাইনি। তারা নতুন নম্বরটি নিজেরাই শিখেছে।", say: ["R2-এর জন্য, তাই নম্বর 203।", "203 বেরোয় 302 হয়ে।", "302 নম্বর দিয়ে ফেরত।", "302 বেরোয় 203 হয়ে।"] },
        { t: "তালিকায় নতুন লাইন", do: ["Router1-এ কমান্ডটি লিখুন।"], why: "Router1 এখন দুটি নম্বর জানে: 201 প্রধান অফিসের জন্য আর 203 অন্য শাখার জন্য।" },
        { t: "পথ কি ঠিক আছে?", do: ["Router1-এ কমান্ডটি লিখুন।"], why: "ACTIVE মানে পুরো পথ ঠিক আছে। INACTIVE মানে অন্য মাথায় সমস্যা। DELETED মানে cloud এই নম্বর চেনে না।" }
      ],
      fix: [["Map খালি", "দুটি router-এ encapsulation frame-relay দেখুন, আর cloud-এ Frame Relay-র নিচের লাইনগুলি। তারপর এক মিনিট অপেক্ষা করুন।"], ["PVC DELETED", "Cloud-এর এই পোর্টে নম্বরটি নেই। Config-এ Serial0, 1 বা 2 দেখুন।"], ["Serial পোর্ট down থাকে", "কেবল cloud-এর ভুল পোর্টে, বা no shutdown লেখা হয়নি।"], ["একটি শাখা শুধু প্রধান অফিসে পৌঁছায়", "দুই শাখার মাঝের পথ নেই। দুটি নম্বর যোগ করে জুড়ুন, যেমন শেষ ধাপগুলিতে।"]],
      quiz: ["চারটি অফিস Frame Relay দিয়ে জোড়া। ফোন কোম্পানি পর্যন্ত কটি কেবল লাগে, আর সবাই সবার কাছে সরাসরি পৌঁছালে কটি PVC?", "চারটি কেবল, প্রতি অফিসের একটি। আর ছয়টি PVC: 4 গুণ 3, ভাগ 2।"],
      test: [
        { q: "DLCI কী?", o: ["একটি কেবল", "আপনার নিজের কেবলে পথের নম্বর", "PC-র ঠিকানা"], w: "এটি দরজার নম্বরের মতো, আর শুধু আপনার ওখানেই চলে।" },
        { q: "একটি অফিসের কটি কেবল লাগে?", o: ["একটি", "প্রতিটি অন্য অফিসের জন্য একটি", "একটিও না"], w: "একই কেবলে অনেক পথ চলে।" },
        { q: "Inverse ARP কী খুঁজে বের করে?", o: ["পাসওয়ার্ড", "হার্ডওয়্যার ঠিকানা", "নম্বরের পেছনের IP ঠিকানা"], w: "তালিকায় dynamic শব্দটি দেখা যায়।" },
        { q: "শাখা দুটি একে অন্যকে পেল না কেন?", o: ["একটি PVC ছিল না", "কেবল খুব লম্বা ছিল", "PC বন্ধ ছিল"], w: "Cloud-এ পথ না থাকলে অন্য শাখার নম্বরও থাকে না।" },
        { q: "ACTIVE মানে কী?", o: ["পোর্ট বন্ধ", "পুরো পথ ঠিক আছে", "নম্বর নেই"], w: "দুই মাথা আর cloud একমত।" }
      ],
      ask: [
        ["Frame Relay কী?", "Layer 2-এর packet-switched WAN সেবা। অনেক virtual circuit একটি আসল লাইন ভাগ করে। এতে error ধরা পড়ে, কিন্তু শোধরানো হয় না।"],
        ["DLCI শুধু নিজের জায়গাতেই অর্থ রাখে কেন?", "কোম্পানির নেটওয়ার্কের প্রতিটি switch DLCI-কে পরের নম্বরে বদলায়। তাই একই PVC-র দুই মাথায় আলাদা নম্বর, আর একই নম্বর অনেক জায়গায় চলতে পারে।"],
        ["LMI কী?", "Local Management Interface। Router আর Frame Relay switch-এর মাঝে keepalive আর PVC-র অবস্থার কথাবার্তা। এর ধরনগুলি cisco, ansi আর q933a।"],
        ["Hub and spoke-এ distance vector protocol-এর সমস্যা কী?", "Split horizon। Hub যে serial interface দিয়ে পথ শেখে, সেটি দিয়েই আবার পাঠায় না। Point-to-point subinterface এটি মেটায়।"],
        ["FECN, BECN আর DE মানে কী?", "FECN আর BECN প্রাপক আর প্রেরককে জানায় যে নেটওয়ার্ক ভরা। DE চুক্তির হারের ওপরের frame-এ দাগ দেয়, সেগুলি আগে ফেলা যায়।"],
        ["Frame Relay কি আজও চলে?", "প্রায় না। তার জায়গায় MPLS, Ethernet সেবা আর ইন্টারনেটের ওপর VPN এসেছে। কিন্তু virtual circuit আর label-এর ধারণা এখনও বেঁচে আছে।"]
      ]
    }
  };
}
