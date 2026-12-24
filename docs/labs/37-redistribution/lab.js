{
  const D = ["PC0", "PC1", "Router0", "Router1", "Router2", "link"], ALL = [...D, "PC0.ip", "PC1.ip"];
  const A = "00E0.B091.7B9C", B = "0001.6497.CDB1", IA = "192.168.1.10", IB = "192.168.2.10";
  const R00 = "0001.C944.8B01", R01 = "0001.C944.8B02", R10 = "00D0.58E7.9201", R11 = "00D0.58E7.9202", R20 = "00E0.F78D.A001", R21 = "00E0.F78D.A002";
  const Q = ["PC0", "PC1"], R = ["PC1", "PC0"];
  window.LAB = {
    title: "Route redistribution",
    goal: "Join a network that speaks EIGRP with a network that speaks OSPF.",
    example: "Two families speak different languages. One person knows both and translates between them.",
    need: "The network of Lab 35: three 2911 routers and two PCs",
    file: "37-redistribution.pkt", audio: true, z: .72,
    nodes: { PC0: { x: 75, y: 176, ip: IA, mac: A }, Router0: { x: 210, y: 130, kind: "router", mac: R00 }, Router1: { x: 350, y: 130, kind: "router", mac: R10 }, Router2: { x: 490, y: 130, kind: "router", mac: R20 }, PC1: { x: 625, y: 176, ip: IB, mac: B } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "Router2"], ["Router2", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "One company buys another company. The first one uses EIGRP, the second one uses OSPF. Now both networks shall work together from Monday. Nobody can change hundreds of routers over one weekend. But EIGRP and OSPF do not understand each other. So the two networks cannot find each other, even if a cable connects them.", w: ["Company 1", "Company 2", "EIGRP", "OSPF", "They do not understand each other"],
        draw: [{ k: "line", x: 150, y: 130, x2: 490, y2: 130, at: 5 }, { k: "part", x: 130, y: 130, w: 170, h: 90, t: 0, at: .4 }, { k: "part", x: 510, y: 130, w: 170, h: 90, t: 1, at: 1 }, { k: "text", x: 130, y: 55, t: 2, at: 3 }, { k: "text", x: 510, y: 55, t: 3, at: 5 }, { k: "row", x: 110, y: 280, no: true, t: 4, at: 14 }] },
      { t: "The person who translates", say: "Think of a wedding. One family speaks only Hindi, the other family speaks only Bengali. They sit in the same room, but nobody understands the other side. Then a cousin comes who speaks both. The cousin listens to one table and tells the news at the other table, in their language. Now everybody knows where the food is.", w: ["Hindi", "The cousin", "Bengali"],
        draw: [{ k: "line", x: 110, y: 200, x2: 530, y2: 200, at: 9 }, { k: "part", x: 110, y: 200, w: 140, h: 80, t: 0, at: 1 }, { k: "part", x: 530, y: 200, w: 140, h: 80, t: 2, at: 3 }, { k: "part", x: 320, y: 200, w: 150, h: 80, t: 1, at: 9 }, { k: "go", icon: "letter", x: 185, y: 200, x2: 245, y2: 200, at: 12 }, { k: "go", icon: "letter", x: 395, y: 200, x2: 455, y2: 200, at: 13.5 }, { k: "go", icon: "letter", x: 455, y: 120, x2: 185, y2: 120, at: 16 }] },
      { t: "Redistribution", say: "In a network this job is done by one router that speaks both languages. It takes the networks that it learned from EIGRP and tells them in OSPF. And it takes the networks from OSPF and tells them in EIGRP. This is called redistribution. It must happen in both directions. A message also needs its way back.", w: ["R0", "R1", "R2", "EIGRP", "OSPF"],
        draw: [{ k: "line", x: 110, y: 200, x2: 530, y2: 200, at: 1 }, { k: "part", x: 110, y: 200, w: 110, h: 60, t: 0, at: .4 }, { k: "part", x: 320, y: 200, w: 110, h: 60, t: 1, at: .6 }, { k: "part", x: 530, y: 200, w: 110, h: 60, t: 2, at: .8 }, { k: "text", x: 215, y: 110, t: 3, at: 2 }, { k: "text", x: 425, y: 110, t: 4, at: 2.5 }, { k: "go", icon: "letter", x: 175, y: 200, x2: 255, y2: 200, at: 5 }, { k: "go", icon: "letter", x: 385, y: 200, x2: 465, y2: 200, at: 7 }, { k: "go", icon: "letter", x: 465, y: 200, x2: 385, y2: 200, at: 10 }, { k: "go", icon: "letter", x: 255, y: 200, x2: 175, y2: 200, at: 12 }] },
      { t: "The prices do not fit", say: "There is one problem. The two languages count in different ways. OSPF has a simple cost, for example three. EIGRP counts with speed and waiting time. It is like two kinds of money. So we must tell the router a starting price. For EIGRP we give five numbers. OSPF takes the price twenty by itself, if we say nothing.", w: ["OSPF: one simple number", "EIGRP: speed and waiting time", "We give a starting price"],
        draw: [{ k: "row", x: 110, y: 95, t: 0, at: 5 }, { k: "row", x: 110, y: 185, t: 1, at: 8 }, { k: "row", x: 110, y: 275, t: 2, at: 14 }] },
      { t: "Visitors are marked", say: "A route that came from another language gets a special mark. In EIGRP you see D and EX. EX means external, from outside. The router trusts it less than its own routes. In OSPF you see O and E2. So you always know which networks belong to the family, and which are guests.", w: ["D EX: a guest in EIGRP", "O E2: a guest in OSPF"],
        draw: [{ k: "row", x: 110, y: 130, t: 0, at: 5 }, { k: "row", x: 110, y: 230, t: 1, at: 13 }] },
      { t: "Our plan", say: "We make the left side speak EIGRP. The right side keeps OSPF. Router1 stands in the middle and speaks both. First we see that the two sides do not know each other. Then we turn on the translation.", w: ["EIGRP on the left side", "OSPF stays on the right side", "Router1 speaks both", "Turn on the translation"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 35", img: "01-network", hi: [55, 168, 292, 326], show: ALL, do: ["Open the file 35-multi-area.pkt, not the one of Lab 36.", "Save it under a new name, for example 37-redistribution.pkt."], why: "All three routers stand in one line and speak OSPF. We now change the left side." },
      { t: "Router0 speaks only EIGRP", img: "02-eigrp", hi: [418, 430, 446, 92], show: ALL, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\nno router ospf 1\nrouter eigrp 100\nnetwork 192.168.1.0\nnetwork 10.0.0.0 0.0.0.3\nno auto-summary\npassive-interface g0/0\nend\nwrite memory", why: "OSPF is gone from Router0. This is now the company that uses EIGRP." },
      { t: "Router1 speaks both languages", img: "03-middle", hi: [418, 360, 638, 162], show: ALL, do: ["Type the commands on Router1."], cmd: "enable\nconfigure terminal\nrouter ospf 1\nno network 10.0.0.0 0.0.0.3 area 1\nrouter eigrp 100\nnetwork 10.0.0.0 0.0.0.3\nno auto-summary\nend\nwrite memory", why: "On the left cable Router1 now speaks EIGRP, on the right cable it still speaks OSPF. It finds the neighbour 10.0.0.1 in EIGRP at once. Then save the file, and open it again, so that no old lines stay in the tables.",
        flow: [["Router1", "Router0", "EIGRP", "Hello in EIGRP!", "req", ["Router1", "Router0", "Hello, AS 100"], [R10, "0100.5E00.000A", 2, "10.0.0.2", "224.0.0.10"]], ["Router1", "Router2", "OSPF", "Hello in OSPF!", "req", ["Router1", "Router2", "Hello, area 0"], [R11, "0100.5E00.0005", 1, "10.0.0.5", "224.0.0.5"]]] },
      { t: "Router0 knows only itself", img: "04-knows0", hi: [418, 514, 530, 92], show: ALL, do: ["Type the command on Router0."], cmd: "enable\nshow ip route", why: "There are only lines with C and L. The network of PC1 is missing. Router1 knows it, but does not pass it on." },
      { t: "Router1 knows both sides", img: "05-knows1", hi: [418, 570, 530, 36], show: ALL, do: ["Type the command on Router1."], cmd: "enable\nshow ip route", why: "One line with D came from EIGRP, one line with O came from OSPF. Router1 understands both, but it keeps this to itself. It does not translate until we say so." },
      { t: "Turn on the translation", img: "06-translate", hi: [418, 458, 512, 64], show: ALL, do: ["Type the commands on Router1."], cmd: "configure terminal\nrouter ospf 1\nredistribute eigrp 100 subnets\nrouter eigrp 100\nredistribute ospf 1 metric 1000000 10 255 1 1500\nend\nwrite memory", why: "Under OSPF we say: take the networks from EIGRP. The word subnets means: also the small pieces. Under EIGRP we say: take the networks from OSPF. The five numbers are the starting price: speed, waiting time, reliability, load and message size.",
        flow: [["Router0", "Router1", "EIGRP", "I have 192.168.1.0.", "req", ["Router0", "Router1", "Update: 192.168.1.0/24"], [R01, R10, 255, "10.0.0.1", "10.0.0.2"]], ["Router1", "Router2", "OSPF", "In OSPF: 192.168.1.0 is behind me.", "req", ["Router1", "Router2", "External LSA: 192.168.1.0/24, cost 20"], [R11, "0100.5E00.0005", 1, "10.0.0.5", "224.0.0.5"]], ["Router1", "Router0", "EIGRP", "In EIGRP: 192.168.2.0 is behind me.", "rep", ["Router1", "Router0", "Update: 192.168.2.0/24, external"], [R10, R01, 255, "10.0.0.2", "10.0.0.1"]]] },
      { t: "A guest in the EIGRP table", img: "07-dex", hi: [418, 584, 540, 22], show: ALL, do: ["Type the command on Router0."], cmd: "show ip route", why: "There it is: D EX and the network of PC1. The number 170 is the trust. For its own EIGRP routes it was 90. Smaller is better, so the router trusts a guest less." },
      { t: "A guest in the OSPF table", img: "08-oe2", hi: [418, 542, 540, 22], show: ALL, do: ["Type the command on Router2."], cmd: "enable\nshow ip route", why: "Here the way to PC0 is marked O E2, with the cost 20. This number stays 20 everywhere in the OSPF network. We did not type anything on Router2." },
      { t: "The ping works", img: "09-works", hi: [421, 223, 430, 50], show: ALL, do: ["Send a ping from PC0 to PC1."], cmd: "ping 192.168.2.10", why: "The message crosses from the EIGRP side to the OSPF side and back. The PCs do not notice it at all.",
        flow: [["PC0", "Router0", "ICMP", "To network 2, please.", "req", Q, [A, R00, 128, IA, IB]], ["Router0", "Router1", "ICMP", "I know it as D EX.", "req", Q, [R01, R10, 127, IA, IB]], ["Router1", "Router2", "ICMP", "I know it as O.", "req", Q, [R11, R21, 126, IA, IB]], ["Router2", "PC1", "ICMP", "PC1, this is for you.", "req", Q, [R20, B, 125, IA, IB]], ["PC1", "Router2", "ICMP", "I am here!", "rep", R, [B, R20, 128, IB, IA]], ["Router2", "Router1", "ICMP", "I know it as O E2.", "rep", R, [R21, R11, 127, IB, IA]], ["Router1", "Router0", "ICMP", "I know it as D.", "rep", R, [R10, R01, 126, IB, IA]], ["Router0", "PC0", "ICMP", "Here is your answer.", "rep", R, [R00, A, 125, IB, IA]]] }
    ],
    fix: [["Router0 gets no D EX line", "The five numbers after metric are missing. Without a starting price EIGRP does not take the networks."], ["Router2 gets no O E2 line", "Perhaps the word subnets is missing. Then OSPF takes only big networks without small pieces."], ["One side knows the other, but the ping fails", "Redistribution is on in one direction only. The answer does not find its way back."], ["The two routers do not become neighbours", "Look at the network lines on Router1. The left cable must be in EIGRP, the right cable in OSPF."]],
    quiz: ["You redistribute only from EIGRP into OSPF, but not back. PC0 is on the EIGRP side. Does the ping from PC0 to PC1 work?", "No. Router0 does not know the network of PC1. It throws the message away at the very first step."],
    test: [
      { q: "What does redistribution do?", o: ["It makes cables faster", "It passes routes from one routing protocol to another", "It gives IP addresses to PCs"], a: 1, w: "One router that speaks both does this work." },
      { q: "What does D EX mean?", o: ["An EIGRP route from outside", "A deleted route", "A route of the router itself"], a: 0, w: "D is EIGRP, and EX is external." },
      { q: "Why does EIGRP need numbers after the word metric?", o: ["For the password", "For the number of PCs", "Because it cannot read the cost of OSPF"], a: 2, w: "The two protocols count in different ways, so we give a starting price." },
      { q: "In how many directions must we turn it on here?", o: ["One", "Two", "None"], a: 1, w: "The message needs a way there, and the answer needs a way back." },
      { q: "Which router do we configure for the translation?", o: ["The one in the middle", "All routers", "The PC"], a: 0, w: "Only Router1 speaks EIGRP and OSPF." }
    ],
    ask: [
      ["What is an ASBR?", "The autonomous system boundary router. It is the OSPF router that brings networks from another protocol into OSPF. In our lab this is Router1."],
      ["What is the difference between E1 and E2?", "E2 keeps the same cost everywhere, 20 by default. E1 adds the cost of the way inside OSPF. If there are several exits, E1 finds the nearest one."],
      ["What does the word subnets do in OSPF?", "Without it, older IOS versions take only networks with their full class mask. With it, all smaller networks are taken too."],
      ["Which values does the EIGRP metric need?", "Bandwidth, delay, reliability, load and MTU, in this order. Without them the metric counts as endless and the route is not used."],
      ["What can go wrong with two redistributing routers?", "A route can come back to the side where it was born. That can make loops or bad ways. Route maps, tags and the administrative distance help against it."],
      ["Is redistribution a good solution for always?", "It is good for a merger or a slow change. For a new network one protocol is simpler and easier to repair."]
    ],
    hi: {
      title: "Route redistribution", goal: "EIGRP बोलने वाले नेटवर्क को OSPF बोलने वाले नेटवर्क से जोड़ें।",
      example: "दो परिवार अलग-अलग भाषा बोलते हैं। एक आदमी दोनों जानता है और उनके बीच अनुवाद करता है।", need: "लैब 35 का नेटवर्क: तीन 2911 router और दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी दूसरी कंपनी को ख़रीदती है। पहली EIGRP चलाती है, दूसरी OSPF। सोमवार से दोनों नेटवर्क को साथ काम करना है। एक छुट्टी में सैकड़ों router कोई नहीं बदल सकता। पर EIGRP और OSPF एक-दूसरे को नहीं समझते। इसलिए दोनों नेटवर्क एक-दूसरे को नहीं ढूँढ पाते, भले ही बीच में केबल लगी हो।", w: ["कंपनी 1", "कंपनी 2", "EIGRP", "OSPF", "वे एक-दूसरे को नहीं समझते"] },
        { t: "अनुवाद करने वाला", say: "एक शादी सोचिए। एक परिवार सिर्फ़ हिंदी बोलता है, दूसरा सिर्फ़ बंगाली। सब एक ही कमरे में बैठे हैं, पर कोई दूसरी तरफ़ की बात नहीं समझता। फिर एक चचेरा भाई आता है जो दोनों बोलता है। वह एक मेज़ की बात सुनता है और दूसरी मेज़ पर उनकी भाषा में बताता है। अब सबको पता है कि खाना कहाँ है।", w: ["हिंदी", "चचेरा भाई", "बंगाली"] },
        { t: "Redistribution", say: "नेटवर्क में यह काम वह router करता है जो दोनों भाषाएँ बोलता है। EIGRP से सीखे हुए नेटवर्क वह OSPF में बताता है। और OSPF के नेटवर्क वह EIGRP में बताता है। इसे redistribution कहते हैं। यह दोनों तरफ़ होना चाहिए। संदेश को वापसी का रास्ता भी चाहिए।", w: ["R0", "R1", "R2", "EIGRP", "OSPF"] },
        { t: "क़ीमतें मेल नहीं खातीं", say: "एक मुश्किल है। दोनों भाषाएँ अलग तरह से गिनती हैं। OSPF की cost सीधी है, जैसे तीन। EIGRP रफ़्तार और इंतज़ार से हिसाब करता है। यह दो तरह के पैसे जैसा है। इसलिए हमें router को एक शुरुआती क़ीमत बतानी होती है। EIGRP को हम पाँच संख्याएँ देते हैं। OSPF को कुछ न बताएँ, तो वह ख़ुद बीस ले लेता है।", w: ["OSPF: एक सीधी संख्या", "EIGRP: रफ़्तार और इंतज़ार", "हम शुरुआती क़ीमत देते हैं"] },
        { t: "मेहमानों पर निशान", say: "दूसरी भाषा से आए रास्ते पर ख़ास निशान होता है। EIGRP में D और EX दिखता है। EX का मतलब है external, यानी बाहर से। Router अपने रास्तों से कम भरोसा इस पर करता है। OSPF में O और E2 दिखता है। इस तरह आपको हमेशा पता रहता है कि कौन-सा नेटवर्क घर का है और कौन मेहमान है।", w: ["D EX: EIGRP में मेहमान", "O E2: OSPF में मेहमान"] },
        { t: "हमारी योजना", say: "बाईं तरफ़ हम EIGRP चलाएँगे। दाईं तरफ़ OSPF रहेगा। Router1 बीच में है और दोनों बोलता है। पहले देखेंगे कि दोनों तरफ़ एक-दूसरे को नहीं जानते। फिर अनुवाद चालू करेंगे।", w: ["बाईं तरफ़ EIGRP", "दाईं तरफ़ OSPF रहेगा", "Router1 दोनों बोलेगा", "अनुवाद चालू करें"] }
      ],
      steps: [
        { t: "लैब 35 का नेटवर्क खोलें", do: ["फ़ाइल 35-multi-area.pkt खोलें, लैब 36 वाली नहीं।", "इसे नए नाम से सेव करें, जैसे 37-redistribution.pkt।"], why: "तीनों router एक लाइन में हैं और OSPF बोलते हैं। अब हम बाईं तरफ़ बदलेंगे।" },
        { t: "Router0 सिर्फ़ EIGRP बोलता है", do: ["Router0 पर कमांड लिखें।"], why: "Router0 से OSPF चला गया। अब यह EIGRP वाली कंपनी है।" },
        { t: "Router1 दोनों भाषाएँ बोलता है", do: ["Router1 पर कमांड लिखें।"], why: "बाईं केबल पर Router1 अब EIGRP बोलता है, दाईं केबल पर अब भी OSPF। EIGRP में उसे पड़ोसी 10.0.0.1 तुरंत मिल जाता है। फिर फ़ाइल सेव करें और दोबारा खोलें, ताकि table में पुरानी लाइनें न रहें।", say: ["EIGRP में hello!", "OSPF में hello!"] },
        { t: "Router0 सिर्फ़ ख़ुद को जानता है", do: ["Router0 पर कमांड लिखें।"], why: "सिर्फ़ C और L वाली लाइनें हैं। PC1 का नेटवर्क नहीं है। Router1 उसे जानता है, पर आगे नहीं बताता।" },
        { t: "Router1 दोनों तरफ़ जानता है", do: ["Router1 पर कमांड लिखें।"], why: "D वाली लाइन EIGRP से आई, O वाली OSPF से। Router1 दोनों समझता है, पर बात अपने तक रखता है। जब तक हम न कहें, वह अनुवाद नहीं करता।" },
        { t: "अनुवाद चालू करें", do: ["Router1 पर कमांड लिखें।"], why: "OSPF में हम कहते हैं: EIGRP के नेटवर्क ले लो। subnets का मतलब है: छोटे टुकड़े भी। EIGRP में हम कहते हैं: OSPF के नेटवर्क ले लो। पाँच संख्याएँ शुरुआती क़ीमत हैं: रफ़्तार, इंतज़ार, भरोसा, बोझ और संदेश का आकार।", say: ["मेरे पास 192.168.1.0 है।", "OSPF में: 192.168.1.0 मेरे पीछे है।", "EIGRP में: 192.168.2.0 मेरे पीछे है।"] },
        { t: "EIGRP की table में मेहमान", do: ["Router0 पर कमांड लिखें।"], why: "यह रहा: D EX और PC1 का नेटवर्क। 170 भरोसे की संख्या है। अपने EIGRP रास्तों के लिए यह 90 थी। छोटी संख्या बेहतर है, इसलिए router मेहमान पर कम भरोसा करता है।" },
        { t: "OSPF की table में मेहमान", do: ["Router2 पर कमांड लिखें।"], why: "यहाँ PC0 के रास्ते पर O E2 लिखा है, और cost 20 है। पूरे OSPF नेटवर्क में यह 20 ही रहता है। Router2 पर हमने कुछ नहीं बदला।" },
        { t: "Ping चल गया", do: ["PC0 से PC1 को ping भेजें।"], why: "संदेश EIGRP की तरफ़ से OSPF की तरफ़ जाता है और वापस आता है। PC को इसका पता भी नहीं चलता।", say: ["नेटवर्क 2 के लिए है।", "मैं इसे D EX से जानता हूँ।", "मैं इसे O से जानता हूँ।", "PC1, यह तुम्हारे लिए है।", "मैं यहाँ हूँ!", "मैं इसे O E2 से जानता हूँ।", "मैं इसे D से जानता हूँ।", "यह रहा आपका जवाब।"] }
      ],
      fix: [["Router0 में D EX वाली लाइन नहीं आती", "metric के बाद की पाँच संख्याएँ नहीं हैं। शुरुआती क़ीमत के बिना EIGRP नेटवर्क नहीं लेता।"], ["Router2 में O E2 वाली लाइन नहीं आती", "शायद subnets शब्द नहीं लिखा। तब OSPF सिर्फ़ बड़े नेटवर्क लेता है, छोटे टुकड़े नहीं।"], ["एक तरफ़ दूसरी को जानती है, पर ping नहीं चलता", "Redistribution सिर्फ़ एक दिशा में चालू है। जवाब को वापसी का रास्ता नहीं मिलता।"], ["दो router पड़ोसी नहीं बनते", "Router1 की network लाइनें देखें। बाईं केबल EIGRP में और दाईं केबल OSPF में होनी चाहिए।"]],
      quiz: ["आप सिर्फ़ EIGRP से OSPF में redistribute करते हैं, वापस नहीं। PC0 EIGRP की तरफ़ है। क्या PC0 से PC1 का ping चलेगा?", "नहीं। Router0 PC1 का नेटवर्क नहीं जानता। वह पहले ही क़दम पर संदेश फेंक देता है।"],
      test: [
        { q: "Redistribution क्या करता है?", o: ["केबल तेज़ करता है", "एक routing protocol के रास्ते दूसरे में देता है", "PC को IP पते देता है"], w: "यह काम वह router करता है जो दोनों बोलता है।" },
        { q: "D EX का क्या मतलब है?", o: ["बाहर से आया EIGRP रास्ता", "हटाया हुआ रास्ता", "Router का अपना रास्ता"], w: "D है EIGRP, और EX है external।" },
        { q: "EIGRP को metric के बाद संख्याएँ क्यों चाहिए?", o: ["पासवर्ड के लिए", "PC की गिनती के लिए", "क्योंकि वह OSPF की cost नहीं पढ़ सकता"], w: "दोनों protocol अलग तरह से गिनते हैं, इसलिए हम शुरुआती क़ीमत देते हैं।" },
        { q: "यहाँ इसे कितनी दिशाओं में चालू करना है?", o: ["एक", "दो", "एक भी नहीं"], w: "संदेश को जाने का रास्ता चाहिए, और जवाब को लौटने का।" },
        { q: "अनुवाद के लिए कौन-सा router सेट करते हैं?", o: ["बीच वाला", "सारे router", "PC"], w: "सिर्फ़ Router1 EIGRP और OSPF दोनों बोलता है।" }
      ],
      ask: [
        ["ASBR क्या है?", "Autonomous system boundary router। वह OSPF router जो दूसरे protocol के नेटवर्क OSPF में लाता है। हमारे लैब में यह Router1 है।"],
        ["E1 और E2 में क्या फ़र्क़ है?", "E2 की cost हर जगह एक ही रहती है, सामान्य रूप से 20। E1 में OSPF के अंदर के रास्ते की cost भी जुड़ती है। बाहर जाने के कई रास्ते हों, तो E1 सबसे पास वाला ढूँढता है।"],
        ["OSPF में subnets शब्द क्या करता है?", "इसके बिना पुराने IOS सिर्फ़ पूरे class mask वाले नेटवर्क लेते हैं। इसके साथ सारे छोटे नेटवर्क भी आते हैं।"],
        ["EIGRP metric को कौन-सी संख्याएँ चाहिए?", "Bandwidth, delay, reliability, load और MTU, इसी क्रम में। इनके बिना metric अनंत मानी जाती है और route काम में नहीं आता।"],
        ["दो redistribute करने वाले router हों, तो क्या गड़बड़ हो सकती है?", "Route उसी तरफ़ लौट सकता है जहाँ वह बना था। इससे loop या ख़राब रास्ते बनते हैं। Route map, tag और administrative distance इससे बचाते हैं।"],
        ["क्या redistribution हमेशा के लिए अच्छा हल है?", "दो कंपनियों के जुड़ने पर या धीरे-धीरे बदलने के लिए अच्छा है। नए नेटवर्क में एक ही protocol आसान है और ठीक करना भी आसान है।"]
      ]
    },
    bn: {
      title: "Route redistribution", goal: "EIGRP বলা নেটওয়ার্ককে OSPF বলা নেটওয়ার্কের সঙ্গে জুড়ুন।",
      example: "দুটি পরিবার আলাদা ভাষায় কথা বলে। একজন দুটিই জানে আর তাদের মধ্যে অনুবাদ করে।", need: "ল্যাব 35-এর নেটওয়ার্ক: তিনটি 2911 router আর দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানি আরেকটি কোম্পানি কিনে নেয়। প্রথমটি EIGRP চালায়, দ্বিতীয়টি OSPF। সোমবার থেকে দুটি নেটওয়ার্ককে একসঙ্গে কাজ করতে হবে। এক ছুটির মধ্যে শত শত router কেউ বদলাতে পারে না। কিন্তু EIGRP আর OSPF একে অন্যকে বোঝে না। তাই মাঝে কেবল থাকলেও দুটি নেটওয়ার্ক একে অন্যকে খুঁজে পায় না।", w: ["কোম্পানি 1", "কোম্পানি 2", "EIGRP", "OSPF", "তারা একে অন্যকে বোঝে না"] },
        { t: "যে অনুবাদ করে", say: "একটি বিয়েবাড়ি ভাবুন। এক পরিবার শুধু হিন্দি বলে, অন্য পরিবার শুধু বাংলা। সবাই একই ঘরে বসে আছে, কিন্তু কেউ অন্য দিকের কথা বোঝে না। তারপর এক খুড়তুতো ভাই আসে যে দুটিই বলে। সে এক টেবিলের কথা শোনে আর অন্য টেবিলে তাদের ভাষায় বলে। এখন সবাই জানে খাবার কোথায়।", w: ["হিন্দি", "খুড়তুতো ভাই", "বাংলা"] },
        { t: "Redistribution", say: "নেটওয়ার্কে এই কাজ করে সেই router, যে দুটি ভাষাই বলে। EIGRP থেকে শেখা নেটওয়ার্কগুলি সে OSPF-এ জানায়। আর OSPF-এর নেটওয়ার্কগুলি সে EIGRP-এ জানায়। একে বলে redistribution। এটি দুই দিকেই হতে হবে। বার্তার ফেরার পথও লাগে।", w: ["R0", "R1", "R2", "EIGRP", "OSPF"] },
        { t: "দামগুলি মেলে না", say: "একটি সমস্যা আছে। দুটি ভাষা আলাদাভাবে গোনে। OSPF-এর cost সরল, যেমন তিন। EIGRP গতি আর অপেক্ষার সময় দিয়ে হিসাব করে। এটি দুই রকম টাকার মতো। তাই আমাদের router-কে একটি শুরুর দাম বলতে হয়। EIGRP-কে আমরা পাঁচটি সংখ্যা দিই। OSPF-কে কিছু না বললে সে নিজেই কুড়ি ধরে নেয়।", w: ["OSPF: একটি সরল সংখ্যা", "EIGRP: গতি আর অপেক্ষা", "আমরা শুরুর দাম দিই"] },
        { t: "অতিথিদের চিহ্ন", say: "অন্য ভাষা থেকে আসা পথে একটি বিশেষ চিহ্ন থাকে। EIGRP-এ দেখা যায় D আর EX। EX মানে external, অর্থাৎ বাইরে থেকে। Router নিজের পথের চেয়ে একে কম বিশ্বাস করে। OSPF-এ দেখা যায় O আর E2। তাই আপনি সব সময় জানেন কোন নেটওয়ার্ক ঘরের আর কোনটি অতিথি।", w: ["D EX: EIGRP-এ অতিথি", "O E2: OSPF-এ অতিথি"] },
        { t: "আমাদের পরিকল্পনা", say: "বাঁ দিকে আমরা EIGRP চালাব। ডান দিকে OSPF থাকবে। Router1 মাঝখানে আছে আর দুটিই বলে। প্রথমে দেখব দুই দিক একে অন্যকে চেনে না। তারপর অনুবাদ চালু করব।", w: ["বাঁ দিকে EIGRP", "ডান দিকে OSPF থাকবে", "Router1 দুটিই বলবে", "অনুবাদ চালু করুন"] }
      ],
      steps: [
        { t: "ল্যাব 35-এর নেটওয়ার্ক খুলুন", do: ["35-multi-area.pkt ফাইলটি খুলুন, ল্যাব 36-এরটি নয়।", "এটি নতুন নামে সেভ করুন, যেমন 37-redistribution.pkt।"], why: "তিনটি router এক লাইনে আছে আর OSPF বলে। এখন আমরা বাঁ দিকটি বদলাব।" },
        { t: "Router0 শুধু EIGRP বলে", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "Router0 থেকে OSPF চলে গেছে। এখন এটি EIGRP চালানো কোম্পানি।" },
        { t: "Router1 দুটি ভাষাই বলে", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "বাঁ দিকের কেবলে Router1 এখন EIGRP বলে, ডান দিকের কেবলে এখনও OSPF। EIGRP-এ সে সঙ্গে সঙ্গে প্রতিবেশী 10.0.0.1-কে পায়। তারপর ফাইল সেভ করে আবার খুলুন, যাতে table-এ পুরোনো লাইন না থাকে।", say: ["EIGRP-এ hello!", "OSPF-এ hello!"] },
        { t: "Router0 শুধু নিজেকে চেনে", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "শুধু C আর L-এর লাইন আছে। PC1-এর নেটওয়ার্ক নেই। Router1 সেটি চেনে, কিন্তু জানায় না।" },
        { t: "Router1 দুই দিকই চেনে", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "D-এর লাইন এসেছে EIGRP থেকে, O-এর লাইন OSPF থেকে। Router1 দুটিই বোঝে, কিন্তু কথা নিজের কাছে রাখে। আমরা না বলা পর্যন্ত সে অনুবাদ করে না।" },
        { t: "অনুবাদ চালু করুন", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "OSPF-এ আমরা বলি: EIGRP-এর নেটওয়ার্কগুলি নাও। subnets মানে: ছোট টুকরোগুলিও। EIGRP-এ আমরা বলি: OSPF-এর নেটওয়ার্কগুলি নাও। পাঁচটি সংখ্যা হলো শুরুর দাম: গতি, অপেক্ষা, নির্ভরতা, চাপ আর বার্তার মাপ।", say: ["আমার কাছে 192.168.1.0 আছে।", "OSPF-এ: 192.168.1.0 আমার পেছনে।", "EIGRP-এ: 192.168.2.0 আমার পেছনে।"] },
        { t: "EIGRP-এর table-এ অতিথি", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "এই তো: D EX আর PC1-এর নেটওয়ার্ক। 170 হলো বিশ্বাসের সংখ্যা। নিজের EIGRP পথের জন্য এটি ছিল 90। ছোট সংখ্যা ভালো, তাই router অতিথিকে কম বিশ্বাস করে।" },
        { t: "OSPF-এর table-এ অতিথি", do: ["Router2-তে কমান্ডগুলো লিখুন।"], why: "এখানে PC0-র পথে O E2 লেখা, আর cost 20। পুরো OSPF নেটওয়ার্কে এটি 20-ই থাকে। Router2-তে আমরা কিছুই বদলাইনি।" },
        { t: "Ping চলল", do: ["PC0 থেকে PC1-কে ping পাঠান।"], why: "বার্তা EIGRP-এর দিক থেকে OSPF-এর দিকে যায় আর ফিরে আসে। PC-রা টেরও পায় না।", say: ["নেটওয়ার্ক 2-এর জন্য।", "আমি একে D EX হিসেবে চিনি।", "আমি একে O হিসেবে চিনি।", "PC1, এটি তোমার জন্য।", "আমি এখানে!", "আমি একে O E2 হিসেবে চিনি।", "আমি একে D হিসেবে চিনি।", "এই যে আপনার উত্তর।"] }
      ],
      fix: [["Router0-তে D EX লাইন আসে না", "metric-এর পরের পাঁচটি সংখ্যা নেই। শুরুর দাম ছাড়া EIGRP নেটওয়ার্ক নেয় না।"], ["Router2-তে O E2 লাইন আসে না", "হয়তো subnets শব্দটি নেই। তখন OSPF শুধু বড় নেটওয়ার্ক নেয়, ছোট টুকরো নয়।"], ["এক দিক অন্য দিককে চেনে, কিন্তু ping চলে না", "Redistribution শুধু এক দিকে চালু। উত্তর ফেরার পথ পায় না।"], ["দুটি router প্রতিবেশী হয় না", "Router1-এর network লাইনগুলি দেখুন। বাঁ দিকের কেবল EIGRP-এ আর ডান দিকের কেবল OSPF-এ থাকতে হবে।"]],
      quiz: ["আপনি শুধু EIGRP থেকে OSPF-এ redistribute করেন, উল্টো দিকে নয়। PC0 আছে EIGRP-এর দিকে। PC0 থেকে PC1-এর ping কি চলবে?", "না। Router0 PC1-এর নেটওয়ার্ক চেনে না। সে প্রথম ধাপেই বার্তা ফেলে দেয়।"],
      test: [
        { q: "Redistribution কী করে?", o: ["কেবল দ্রুত করে", "এক routing protocol-এর পথ অন্যটিতে দেয়", "PC-কে IP ঠিকানা দেয়"], w: "এই কাজ করে সেই router যে দুটিই বলে।" },
        { q: "D EX মানে কী?", o: ["বাইরে থেকে আসা EIGRP পথ", "মুছে ফেলা পথ", "Router-এর নিজের পথ"], w: "D হলো EIGRP, আর EX হলো external।" },
        { q: "EIGRP-এর metric-এর পরে সংখ্যা লাগে কেন?", o: ["পাসওয়ার্ডের জন্য", "PC গোনার জন্য", "কারণ সে OSPF-এর cost পড়তে পারে না"], w: "দুটি protocol আলাদাভাবে গোনে, তাই আমরা শুরুর দাম দিই।" },
        { q: "এখানে এটি কয় দিকে চালু করতে হবে?", o: ["এক", "দুই", "কোনো দিকে নয়"], w: "বার্তার যাওয়ার পথ লাগে, আর উত্তরের ফেরার পথ।" },
        { q: "অনুবাদের জন্য কোন router সেট করি?", o: ["মাঝেরটি", "সব router", "PC"], w: "শুধু Router1 EIGRP আর OSPF দুটিই বলে।" }
      ],
      ask: [
        ["ASBR কী?", "Autonomous system boundary router। যে OSPF router অন্য protocol-এর নেটওয়ার্ক OSPF-এ আনে। আমাদের ল্যাবে এটি Router1।"],
        ["E1 আর E2-এর পার্থক্য কী?", "E2-এর cost সব জায়গায় একই থাকে, সাধারণত 20। E1-এ OSPF-এর ভেতরের পথের cost-ও যোগ হয়। বাইরে যাওয়ার কয়েকটি পথ থাকলে E1 সবচেয়ে কাছেরটি খুঁজে পায়।"],
        ["OSPF-এ subnets শব্দটি কী করে?", "এটি ছাড়া পুরোনো IOS শুধু পুরো class mask-এর নেটওয়ার্ক নেয়। এটি থাকলে সব ছোট নেটওয়ার্কও আসে।"],
        ["EIGRP metric-এর কোন কোন সংখ্যা লাগে?", "Bandwidth, delay, reliability, load আর MTU, এই ক্রমে। এগুলি ছাড়া metric অসীম ধরা হয় আর route কাজে লাগে না।"],
        ["দুটি router redistribute করলে কী সমস্যা হতে পারে?", "Route যেখানে জন্মেছে সেই দিকেই ফিরে আসতে পারে। এতে loop বা খারাপ পথ হয়। Route map, tag আর administrative distance এতে সাহায্য করে।"],
        ["Redistribution কি চিরকালের জন্য ভালো সমাধান?", "দুটি কোম্পানি জুড়লে বা ধীরে ধীরে বদলাতে হলে ভালো। নতুন নেটওয়ার্কে একটি protocol-ই সহজ, আর সারানোও সহজ।"]
      ]
    }
  };
}
