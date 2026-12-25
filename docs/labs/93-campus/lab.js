{
  const A = ["Core", "Office", "Library", "Lab", "PC0", "PC1", "PC2", "Server0", "Router0", "Server1", "link", "Server0.ip", "Server1.ip"], F = [...A, "PC0.ip", "PC1.ip", "PC2.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "School or university campus",
    goal: "Join three buildings to one network. Everybody reaches the internet, but only the office reaches the exam server.",
    example: "On Monday is the maths exam. The questions are already on the server, and 800 pupils are in the same network.",
    need: "One 3560 multilayer switch, three 2960 switches, one 2911 router, three PCs and two servers",
    file: "93-campus.pkt", audio: true, z: .62,
    nodes: { Server1: { x: 70, y: 106, kind: "server", ip: "203.0.113.10" }, Router0: { x: 205, y: 106, kind: "router" }, Core: { x: 350, y: 106, kind: "switch" }, Server0: { x: 500, y: 106, kind: "server", ip: "10.1.99.10" }, Office: { x: 185, y: 190, kind: "switch" }, PC0: { x: 65, y: 190, ip: "10.1.10.21" }, Library: { x: 350, y: 190, kind: "switch" }, PC1: { x: 445, y: 190, ip: "10.1.20.21" }, Lab: { x: 545, y: 160, kind: "switch" }, PC2: { x: 640, y: 190, ip: "10.1.30.21" } },
    links: [["Server1", "Router0"], ["Router0", "Core"], ["Core", "Server0"], ["Core", "Office"], ["Core", "Library"], ["Core", "Lab"], ["Office", "PC0"], ["Library", "PC1"], ["Lab", "PC2"]],
    idea: [
      { t: "Why do we need this?", say: "A school is not one office, but a small town. There are many houses, many people, and very different wishes. The secretary needs marks, the library needs books, and the pupils want everything. One big network without order would soon be slow and unsafe.", w: ["Many houses", "Many people", "Very different wishes"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 5 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 7.5 }] },
      { t: "The village square", say: "In a village all streets lead to the square. Whoever wants to go from the church to the school crosses the square. If you put one policeman there, they see everybody. In our network the big switch in the middle is this square, and its rules are the policeman.", w: ["Square", "Office", "Library", "Lab"],
        draw: [{ k: "part", x: 320, y: 110, w: 170, h: 74, t: 0, key: true, at: 1 }, { k: "line", x: 260, y: 150, x2: 130, y2: 235, at: 4 }, { k: "part", x: 115, y: 275, w: 150, h: 70, t: 1, at: 4 }, { k: "line", x: 320, y: 150, x2: 320, y2: 235, at: 5 }, { k: "part", x: 320, y: 275, w: 150, h: 70, t: 2, at: 5 }, { k: "line", x: 380, y: 150, x2: 510, y2: 235, at: 6 }, { k: "part", x: 525, y: 275, w: 150, h: 70, t: 3, at: 6 }] },
      { t: "Core and access", say: "Engineers call the switch in the middle the core. The switches in the houses are the access layer, because there the people come in. The core knows all ways and all rules. The switches in the houses may stay simple and cheap.", w: ["Core: ways and rules", "Access: simple and cheap"],
        draw: [{ k: "part", x: 320, y: 140, w: 440, h: 76, t: 0, key: true, at: 2 }, { k: "part", x: 320, y: 270, w: 440, h: 76, t: 1, at: 6 }] },
      { t: "Who may see the exam?", say: "The exam server has its own small network. In front of it stands one short rule. The office may go in. Nobody else may go in. But everybody may go to the internet. So the pupils lose nothing, only the exam stays secret.", w: ["Office: yes", "Library: no", "Lab: no"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 6 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 8 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 9 }] },
      { t: "Our plan", say: "First we set up the core with four VLANs. Then the three houses, which is almost the same text three times. After that the router to the internet with OSPF. At the end two people try to open the exam.", w: ["Core with four VLANs", "Three houses", "Router and OSPF", "Two people try"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 7 }, { k: "row", y: 316, t: 3, at: 10 }] }
    ],
    steps: [
      { t: "The village", img: "01-network", hi: [27, 155, 339, 403], show: A, do: ["Multilayer Switch 3560 in the middle, three Switches 2960, one PC in each house.", "The three houses: G0/1 to Fa0/1, Fa0/2 and Fa0/3 of the core. The exam server to Fa0/4.", "Router 2911 to G0/1 of the core, and a server as the internet."], why: "Every way goes over the square in the middle. Remember this picture: a star." },
      { t: "The square: four rooms", img: "02-core", hi: C(150, 220), show: A, do: ["Multilayer Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Core\nip routing\nvlan 10\nname OFFICE\nvlan 20\nname LIBRARY\nvlan 30\nname LAB\nvlan 99\nname SERVERS\nint range fa0/1 - 3\nswitchport trunk encapsulation dot1q\nswitchport mode trunk\nint fa0/4\nswitchport mode access\nswitchport access vlan 99\nint g0/1\nno switchport\nip address 10.1.0.1 255.255.255.252\nint vlan 10\nip address 10.1.10.1 255.255.255.0\nint vlan 20\nip address 10.1.20.1 255.255.255.0\nint vlan 30\nip address 10.1.30.1 255.255.255.0\nint vlan 99\nip address 10.1.99.1 255.255.255.0\nexit\nip dhcp excluded-address 10.1.10.1 10.1.10.20\nip dhcp excluded-address 10.1.20.1 10.1.20.20\nip dhcp excluded-address 10.1.30.1 10.1.30.20\nip dhcp pool OFFICE\nnetwork 10.1.10.0 255.255.255.0\ndefault-router 10.1.10.1\nip dhcp pool LIBRARY\nnetwork 10.1.20.0 255.255.255.0\ndefault-router 10.1.20.1\nip dhcp pool LAB\nnetwork 10.1.30.0 255.255.255.0\ndefault-router 10.1.30.1\nexit\nrouter ospf 1\nnetwork 10.1.0.0 0.0.255.255 area 0\nexit\nip access-list extended EXAMS\npermit ip 10.1.10.0 0.0.0.255 host 10.1.99.10\ndeny ip any host 10.1.99.10\npermit ip any any\nint vlan 99\nip access-group EXAMS out\nend\nwrite", why: "The core gets one address in every VLAN. These are the doors of the houses to the square. It also gives out the addresses." },
      { t: "The policeman in front of the exam", img: "03-core-list", hi: C(88, 123), show: A, do: ["Look at the end of the same text."], why: "Three lines: the office may go to the exam server, all others may not, and everything else is free. The list hangs on VLAN 99 with out. So it checks what goes to the server, whoever sends it." },
      { t: "Three houses, one text", img: "04-building", hi: C(221, 228), show: A, do: ["Switch0, CLI. Paste the text.", "Switch1 the same with hostname Library and VLAN 20. Switch2 with Lab and VLAN 30."], cmd: "enable\nconf t\nhostname Office\nvlan 10\nint range fa0/1 - 20\nswitchport mode access\nswitchport access vlan 10\nspanning-tree portfast\nint gi0/1\nswitchport mode trunk\nend\nwrite", why: "Ports 1 to 20 are for people. G0/1 leads to the square. If a new house comes, you change two words." },
      { t: "The gate to the internet", img: "05-router", hi: C(95, 207), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname R1\nint g0/0\nip address 10.1.0.2 255.255.255.252\nip nat inside\nno shutdown\nint g0/1\nip address 203.0.113.1 255.255.255.0\nip nat outside\nno shutdown\nexit\naccess-list 1 permit 10.1.0.0 0.0.255.255\nip nat inside source list 1 interface g0/1 overload\nip route 0.0.0.0 0.0.0.0 203.0.113.10\nrouter ospf 1\nnetwork 10.1.0.0 0.0.0.3 area 0\ndefault-information originate\nend\nwrite", why: "The last line is the important one: default-information originate. With it the router tells the core over OSPF: everything unknown, send to me.",
        flow: [["Router0", "Core", "OSPF", "I know the way to the internet!", "req", ["Router0", "Core", "default route"]]] },
      { t: "The exam server", img: "06-exam-server", hi: [418, 172, 654, 108], show: A, do: ["Server0: 10.1.99.10, mask 255.255.255.0, gateway 10.1.99.1", "The internet server: 203.0.113.10, gateway 203.0.113.1"], why: "Servers get fixed addresses. 99 is the room of the servers." },
      { t: "The secret", img: "07-exam-page", hi: [560, 126, 512, 30], show: A, do: ["Server0, Services, HTTP, index.html, edit. Save."], cmd: "<html><h1>Maths exam</h1><p>Monday, 9 o'clock. Only for the office!</p></html>", why: "This is our secret page. Every pupil would like to see it." },
      { t: "Every house has its own numbers", img: "08-pc", hi: [418, 170, 654, 130], show: F, do: ["PC0, PC1 and PC2: DHCP."], why: "The library gets 10.1.20.21. The office has 10.1.10.21 and the lab 10.1.30.21. You see at the number in which house a PC stands.",
        flow: [["PC1", "Library", "DHCP", "I need an address.", "req", ["PC1", "Core", "Discover"]], ["Library", "Core", "DHCP", "A guest in the library.", "req", ["PC1", "Core", "Discover"]], ["Core", "Library", "DHCP", "It gets 10.1.20.21.", "rep", ["Core", "PC1", "10.1.20.21"]]] },
      { t: "The office opens the exam", img: "09-office-ok", hi: [418, 104, 654, 124], show: F, do: ["PC0, Web Browser: http://10.1.99.10"], why: "It works. The secretary can print the exam on Monday.",
        flow: [["PC0", "Office", "HTTP", "The exam, please. I am the office.", "req", ["PC0", "Server0", "GET /"]], ["Core", "Server0", "HTTP", "10.1.10? You may pass.", "req", ["PC0", "Server0", "GET /"]], ["Server0", "Core", "HTTP", "Here is the exam.", "rep", ["Server0", "PC0", "200 OK"]]] },
      { t: "The library: internet yes, exam no", img: "10-library-no", hi: P(173, 320), show: F, do: ["PC1, Command Prompt."], cmd: "ping 203.0.113.10\nping 10.1.99.10", why: "The internet answers four times. The exam server does not: the core, 10.1.20.1, says not reachable. The pupils lose nothing, only the exam stays secret.",
        flow: [["PC1", "Library", "ICMP", "To the exam server, please.", "req", ["PC1", "Server0"]], ["Core", "Library", "ICMP", "Nice try. No.", "rep", ["10.1.20.1", "PC1"]]] },
      { t: "The map of the core", img: "11-routes", hi: C(242, 298), show: F, do: ["Multilayer Switch0, CLI."], cmd: "show ip route", why: "Five lines with C: these networks hang directly on the core. The last line, O E2 with zeros, came from the router over OSPF. It is the way to the internet." },
      { t: "The proof", img: "12-proof", hi: C(200, 305), show: F, do: ["Multilayer Switch0, CLI."], cmd: "show access-lists\nshow ip ospf neighbor\nshow ip dhcp binding", why: "The list let six messages of the office through and refused four of the library. The router is a full neighbour. Three PCs in three houses have their address." },
      { t: "A campus that can grow", img: "13-done", hi: [27, 155, 339, 403], show: F, do: ["Save the file."], why: "Today three houses, tomorrow thirty. The plan stays the same: a strong core, and simple switches in the houses." }
    ],
    fix: [["One house gets no addresses", "Is the port to the core a trunk on both sides? Does the VLAN exist in the core?"], ["The PCs reach each other, but not the internet", "Look at show ip route on the core. Is there a line with 0.0.0.0? It comes from the router over OSPF."], ["The library can open the exam", "The access list must hang on VLAN 99 with out, and the order of the lines must be right."], ["The office cannot open the exam either", "Compare the first line of the list with the network of the office, 10.1.10.0."]],
    quiz: ["The library gets a second house with 100 new PCs. What must you change?", "Very little. One new access switch in VLAN 20 with a trunk to the core. The network 10.1.20.0 has 254 addresses, and 100 more still fit. The rules stay the same, because they are written for networks and not for single PCs."],
    test: [
      { q: "What is the core?", o: ["The switch in the middle with all ways", "The internet", "A PC"], a: 0, w: "It is our village square." },
      { q: "Where is the rule for the exam server?", o: ["In the core, in front of VLAN 99", "On each PC", "In the printer"], a: 0, w: "One place is enough." },
      { q: "Who tells the core the way to the internet?", o: ["The router, with OSPF", "The library", "Nobody"], a: 0, w: "It hands over the default route." },
      { q: "How many VLANs has our campus?", o: ["Four", "One", "Forty"], a: 0, w: "Three for people and one for servers." },
      { q: "Why are the switches in the houses almost the same?", o: ["Because all rules are in the core", "Because of the price of paint", "By accident"], a: 0, w: "So a broken one is quickly replaced." }
    ],
    ask: [
      ["What are the three layers of the Cisco design model?", "Access: here the end devices connect. Distribution: here are the gateways, rules and summaries. Core: fast transport between the distribution blocks. In small networks core and distribution are one device, the collapsed core."],
      ["Why should a VLAN not stretch over all buildings?", "Broadcasts and spanning tree problems would then reach the whole campus. It is better to end a VLAN in its building and to route between the buildings."],
      ["Why is the access list on the server VLAN out and not on every client VLAN in?", "The protected thing is the server. One list there covers all sources, also future ones. In on each client VLAN would drop the traffic earlier, but you would have to maintain several lists."],
      ["How do you give 2000 pupils Wi-Fi?", "With lightweight access points and a controller, login with 802.1X and RADIUS, an own VLAN for the pupils, limits for bandwidth, and good radio planning."],
      ["What is the weak point of our campus?", "The core is there only once. If it fails, everything stands still. Two cores with HSRP and two uplinks from each house solve this. We do that in the next lab."],
      ["Why OSPF, when there are only two devices?", "Here a static route would be enough. But a campus grows, and with OSPF new networks become known by themselves. Start in the way you want to go on."]
    ],
    hi: {
      title: "स्कूल या विश्वविद्यालय campus", goal: "तीन इमारतों को एक नेटवर्क में जोड़ें। Internet सबको मिले, पर exam server तक सिर्फ़ ऑफ़िस पहुँचे।",
      example: "सोमवार को गणित की परीक्षा है। सवाल server पर रखे हैं, और 800 छात्र उसी नेटवर्क में हैं।", need: "एक 3560 multilayer switch, तीन 2960 switch, एक 2911 router, तीन PC और दो server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "स्कूल एक ऑफ़िस नहीं, एक छोटा शहर है। बहुत-सी इमारतें, बहुत-से लोग, और बहुत अलग इच्छाएँ। ऑफ़िस को अंक चाहिए, library को किताबें, और छात्रों को सब कुछ। बिना व्यवस्था का एक बड़ा नेटवर्क जल्दी धीमा और असुरक्षित हो जाता है।", w: ["बहुत-सी इमारतें", "बहुत-से लोग", "अलग-अलग इच्छाएँ"] },
        { t: "गाँव का चौक", say: "गाँव में सारी गलियाँ चौक पर मिलती हैं। मंदिर से स्कूल जाना हो, तो चौक पार करना पड़ता है। वहाँ एक सिपाही खड़ा कर दें, तो वह सबको देखता है। हमारे नेटवर्क में बीच का बड़ा switch यही चौक है, और उसके नियम सिपाही हैं।", w: ["चौक", "ऑफ़िस", "Library", "Lab"] },
        { t: "Core और access", say: "बीच वाले switch को इंजीनियर core कहते हैं। इमारतों के switch access layer हैं, क्योंकि लोग वहीं से अंदर आते हैं। Core सारे रास्ते और सारे नियम जानता है। इमारतों के switch सरल और सस्ते रह सकते हैं।", w: ["Core: रास्ते और नियम", "Access: सरल और सस्ता"] },
        { t: "परीक्षा कौन देख सकता है?", say: "Exam server का अपना छोटा नेटवर्क है। उसके सामने एक छोटा नियम खड़ा है। ऑफ़िस अंदर जा सकता है। और कोई नहीं जा सकता। पर internet सब चला सकते हैं। इस तरह छात्रों का कुछ नहीं जाता, बस परीक्षा गुप्त रहती है।", w: ["ऑफ़िस: हाँ", "Library: नहीं", "Lab: नहीं"] },
        { t: "हमारी योजना", say: "पहले चार VLAN के साथ core तैयार करते हैं। फिर तीनों इमारतें, जहाँ लगभग वही लिखावट तीन बार है। उसके बाद OSPF के साथ internet का router। आख़िर में दो लोग परीक्षा खोलने की कोशिश करते हैं।", w: ["चार VLAN वाला core", "तीन इमारतें", "Router और OSPF", "दो लोगों की कोशिश"] }
      ],
      steps: [
        { t: "हमारा गाँव", do: ["बीच में Multilayer Switch 3560, तीन Switch 2960, हर घर में एक PC।", "तीनों घर: G0/1 से core के Fa0/1, Fa0/2 और Fa0/3। परीक्षा वाला server Fa0/4 पर।", "Router 2911 core के G0/1 पर, और internet की जगह एक server।"], why: "हर रास्ता बीच के चौक से जाता है। यह तस्वीर याद रखें: एक तारा।" },
        { t: "चौक: चार कमरे", do: ["Multilayer Switch0, CLI। यह text paste करें।"], why: "Core को हर VLAN में एक पता मिलता है। ये घरों से चौक की ओर खुलने वाले दरवाज़े हैं। पते भी वही बाँटता है।" },
        { t: "परीक्षा के सामने पहरेदार", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "तीन लाइनें: दफ़्तर परीक्षा server तक जा सकता है, बाक़ी कोई नहीं, और बाक़ी सब खुला है। सूची VLAN 99 पर out के साथ लगी है। वह server की ओर जाने वाली हर चीज़ जाँचती है, भेजने वाला कोई भी हो।" },
        { t: "तीन घर, एक text", do: ["Switch0, CLI। यह text paste करें।", "Switch1 पर वही, पर hostname Library और VLAN 20। Switch2 पर Lab और VLAN 30।"], why: "पोर्ट 1 से 20 लोगों के लिए हैं। G0/1 चौक तक जाता है। नया घर आए, तो बस दो शब्द बदलते हैं।" },
        { t: "Internet का फाटक", do: ["Router0, CLI। यह text paste करें।"], why: "ज़रूरी लाइन default-information originate है। इससे router OSPF पर core को बताता है: जो भी अनजान हो, मुझे भेज दो।", say: ["मुझे internet का रास्ता पता है!"] },
        { t: "परीक्षा वाला server", do: ["Server0: 10.1.99.10, mask 255.255.255.0, gateway 10.1.99.1", "Internet वाला server: 203.0.113.10, gateway 203.0.113.1"], why: "Server को पक्के पते मिलते हैं। 99 server का कमरा है।" },
        { t: "हमारा राज़", do: ["Server0, Services, HTTP, index.html, edit। Save।"], why: "यह हमारा गुप्त पेज है। हर छात्र इसे देखना चाहेगा।" },
        { t: "हर घर के अपने नंबर", do: ["PC0, PC1 और PC2: DHCP।"], why: "Library को 10.1.20.21 मिलता है। Office के पास 10.1.10.21 और lab के पास 10.1.30.21 है। नंबर देखकर पता चलता है कि PC किस घर में है।", say: ["मुझे एक पता चाहिए।", "Library में कोई आया है।", "उसे 10.1.20.21 मिला।"] },
        { t: "Office परीक्षा खोलता है", do: ["PC0, Web Browser: http://10.1.99.10"], why: "यह चलता है। दफ़्तर सोमवार को परीक्षा print कर सकता है।", say: ["परीक्षा दीजिए, मैं office हूँ।", "10.1.10? आप जा सकते हैं।", "यह रही परीक्षा।"] },
        { t: "Library: internet हाँ, परीक्षा नहीं", do: ["PC1, Command Prompt।"], why: "Internet चार बार जवाब देता है। परीक्षा server नहीं: core, यानी 10.1.20.1, कहता है कि नहीं पहुँच सकते। छात्र कुछ नहीं खोते, सिर्फ़ परीक्षा गुप्त रहती है।", say: ["परीक्षा server तक, कृपया।", "अच्छी कोशिश। नहीं।"] },
        { t: "Core का नक़्शा", do: ["Multilayer Switch0, CLI।"], why: "C वाली पाँच लाइनें: ये नेटवर्क सीधे core से जुड़े हैं। आख़िरी लाइन, शून्यों वाली O E2, router ने OSPF से भेजी है। वही internet का रास्ता है।" },
        { t: "सबूत", do: ["Multilayer Switch0, CLI।"], why: "सूची ने office के छह संदेश जाने दिए और library के चार रोके। Router पूरा neighbour है। तीन घरों के तीन PC के पास अपना पता है।" },
        { t: "ऐसा campus जो बढ़ सकता है", do: ["फ़ाइल सेव करें।"], why: "आज तीन घर, कल तीस। योजना वही रहती है: बीच में मज़बूत core, और घरों में सादे switch।" }
      ],
      fix: [["एक इमारत को पते नहीं मिलते", "क्या core वाला पोर्ट दोनों तरफ़ trunk है? क्या वह VLAN core में बना है?"], ["PC आपस में मिलते हैं पर internet नहीं", "Core पर show ip route देखें। क्या 0.0.0.0 वाली पंक्ति है? वह router से OSPF के ज़रिए आती है।"], ["Library परीक्षा खोल लेती है", "Access list, VLAN 99 पर out के साथ लगी हो, और पंक्तियों का क्रम सही हो।"], ["ऑफ़िस भी परीक्षा नहीं खोल पाता", "सूची की पहली पंक्ति को ऑफ़िस के नेटवर्क 10.1.10.0 से मिलाएँ।"]],
      quiz: ["Library को दूसरी इमारत मिलती है, 100 नए PC के साथ। क्या बदलना होगा?", "बहुत कम। VLAN 20 में एक नया access switch, core तक trunk के साथ। नेटवर्क 10.1.20.0 में 254 पते हैं, 100 और आ जाएँगे। नियम वही रहते हैं, क्योंकि वे नेटवर्क के लिए लिखे हैं, अकेले PC के लिए नहीं।"],
      test: [
        { q: "Core क्या है?", o: ["बीच का switch, जो सारे रास्ते जानता है", "Internet", "एक PC"], w: "वह हमारे गाँव का चौक है।" },
        { q: "Exam server का नियम कहाँ लगा है?", o: ["Core में, VLAN 99 के सामने", "हर PC पर", "Printer में"], w: "एक जगह काफ़ी है।" },
        { q: "Core को internet का रास्ता कौन बताता है?", o: ["Router, OSPF से", "Library", "कोई नहीं"], w: "वह default route आगे देता है।" },
        { q: "हमारे campus में कितने VLAN हैं?", o: ["चार", "एक", "चालीस"], w: "तीन लोगों के लिए, एक server के लिए।" },
        { q: "इमारतों के switch लगभग एक जैसे क्यों हैं?", o: ["क्योंकि सारे नियम core में हैं", "रंग की क़ीमत के कारण", "इत्तफ़ाक़ से"], w: "ख़राब हो, तो जल्दी बदला जा सकता है।" }
      ],
      ask: [
        ["Cisco design model की तीन layer कौन-सी हैं?", "Access: यहाँ डिवाइस जुड़ते हैं। Distribution: यहाँ gateway, नियम और summary हैं। Core: distribution के बीच तेज़ रास्ता। छोटे नेटवर्क में core और distribution एक ही डिवाइस होते हैं, जिसे collapsed core कहते हैं।"],
        ["एक VLAN सारी इमारतों तक क्यों न फैले?", "तब broadcast और spanning tree की गड़बड़ पूरे campus में पहुँचेगी। बेहतर है कि VLAN अपनी इमारत में ख़त्म हो और इमारतों के बीच routing हो।"],
        ["Access list server VLAN पर out क्यों है, हर client VLAN पर in क्यों नहीं?", "बचाना server को है। वहाँ एक सूची सारे स्रोत सँभालती है, आने वाले भी। हर client VLAN पर in रखें, तो traffic पहले रुकता है, पर कई सूचियाँ सँभालनी पड़ती हैं।"],
        ["2000 छात्रों को Wi-Fi कैसे देंगे?", "Lightweight access point और controller, 802.1X और RADIUS से login, छात्रों का अलग VLAN, bandwidth की सीमा, और अच्छी radio योजना से।"],
        ["हमारे campus की कमज़ोरी क्या है?", "Core एक ही है। वह रुके, तो सब रुक जाता है। HSRP वाले दो core और हर इमारत से दो uplink इसे हल करते हैं। यह हम अगले Lab में करते हैं।"],
        ["सिर्फ़ दो डिवाइस हैं, फिर OSPF क्यों?", "यहाँ static route भी काफ़ी होता। पर campus बढ़ता है, और OSPF से नए नेटवर्क ख़ुद पता चल जाते हैं। वैसे शुरू करें जैसे आगे चलना है।"]
      ]
    },
    bn: {
      title: "স্কুল বা বিশ্ববিদ্যালয় campus", goal: "তিনটি ভবন এক নেটওয়ার্কে জুড়ুন। সবাই internet পাবে, কিন্তু exam server-এ পৌঁছাবে শুধু অফিস।",
      example: "সোমবার অঙ্ক পরীক্ষা। প্রশ্ন server-এ রাখা, আর 800 ছাত্রছাত্রী একই নেটওয়ার্কে।", need: "একটি 3560 multilayer switch, তিনটি 2960 switch, একটি 2911 router, তিনটি PC আর দুটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "স্কুল একটি অফিস নয়, একটি ছোট শহর। অনেক ভবন, অনেক মানুষ, আর একেবারে আলাদা ইচ্ছা। অফিসের চাই নম্বর, library-র চাই বই, আর ছাত্রছাত্রীদের চাই সবকিছু। শৃঙ্খলা ছাড়া একটি বড় নেটওয়ার্ক শিগগিরই ধীর আর অনিরাপদ হয়ে যায়।", w: ["অনেক ভবন", "অনেক মানুষ", "আলাদা আলাদা ইচ্ছা"] },
        { t: "গ্রামের চৌমাথা", say: "গ্রামে সব রাস্তা চৌমাথায় মেশে। মন্দির থেকে স্কুলে যেতে চৌমাথা পেরোতে হয়। সেখানে একজন পুলিশ দাঁড় করালে তিনি সবাইকে দেখেন। আমাদের নেটওয়ার্কে মাঝের বড় switch-টি সেই চৌমাথা, আর তার নিয়মগুলি পুলিশ।", w: ["চৌমাথা", "অফিস", "Library", "Lab"] },
        { t: "Core আর access", say: "মাঝের switch-কে ইঞ্জিনিয়াররা বলেন core। ভবনের switch-গুলি access layer, কারণ মানুষ সেখান দিয়েই ঢোকে। Core সব পথ আর সব নিয়ম জানে। ভবনের switch সরল আর সস্তা হলেই চলে।", w: ["Core: পথ আর নিয়ম", "Access: সরল আর সস্তা"] },
        { t: "পরীক্ষা কে দেখতে পারে?", say: "Exam server-এর নিজের একটি ছোট নেটওয়ার্ক আছে। তার সামনে দাঁড়িয়ে একটি ছোট নিয়ম। অফিস ঢুকতে পারে। আর কেউ পারে না। কিন্তু internet সবাই পায়। তাই ছাত্রছাত্রীদের কিছু হারায় না, শুধু পরীক্ষা গোপন থাকে।", w: ["অফিস: হ্যাঁ", "Library: না", "Lab: না"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে চারটি VLAN দিয়ে core সাজাই। তারপর তিনটি ভবন, যেখানে প্রায় একই লেখা তিনবার। এরপর OSPF দিয়ে internet-এর router। শেষে দুজন পরীক্ষা খোলার চেষ্টা করেন।", w: ["চার VLAN-এর core", "তিনটি ভবন", "Router আর OSPF", "দুজনের চেষ্টা"] }
      ],
      steps: [
        { t: "আমাদের গ্রাম", do: ["মাঝে Multilayer Switch 3560, তিনটি Switch 2960, প্রতি বাড়িতে একটি PC।", "তিনটি বাড়ি: G0/1 থেকে core-এর Fa0/1, Fa0/2 আর Fa0/3। পরীক্ষার server Fa0/4-এ।", "Router 2911 core-এর G0/1-এ, আর internet হিসেবে একটি server।"], why: "সব পথ মাঝের চত্বর দিয়ে যায়। ছবিটি মনে রাখুন: একটি তারা।" },
        { t: "চত্বর: চারটি ঘর", do: ["Multilayer Switch0, CLI। Text-টি paste করুন।"], why: "Core প্রতিটি VLAN-এ একটি ঠিকানা পায়। এগুলি বাড়ি থেকে চত্বরে যাওয়ার দরজা। ঠিকানাও সে-ই দেয়।" },
        { t: "পরীক্ষার সামনে পাহারাদার", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "তিনটি লাইন: অফিস পরীক্ষার server-এ যেতে পারে, আর কেউ নয়, বাকি সব খোলা। তালিকাটি VLAN 99-এ out দিয়ে লাগানো। Server-এর দিকে যা যায় সবই সে দেখে, যে-ই পাঠাক।" },
        { t: "তিনটি বাড়ি, একটি text", do: ["Switch0, CLI। Text-টি paste করুন।", "Switch1-এ একই, শুধু hostname Library আর VLAN 20। Switch2-তে Lab আর VLAN 30।"], why: "পোর্ট 1 থেকে 20 মানুষের জন্য। G0/1 চত্বরে যায়। নতুন বাড়ি এলে শুধু দুটি শব্দ বদলাবেন।" },
        { t: "Internet-এর ফটক", do: ["Router0, CLI। Text-টি paste করুন।"], why: "জরুরি লাইনটি default-information originate। এটি দিয়ে router OSPF-এ core-কে বলে: যা অচেনা, আমাকে পাঠাও।", say: ["আমি internet-এর পথ জানি!"] },
        { t: "পরীক্ষার server", do: ["Server0: 10.1.99.10, mask 255.255.255.0, gateway 10.1.99.1", "Internet-এর server: 203.0.113.10, gateway 203.0.113.1"], why: "Server-রা বাঁধা ঠিকানা পায়। 99 হলো server-দের ঘর।" },
        { t: "আমাদের গোপন কথা", do: ["Server0, Services, HTTP, index.html, edit। Save।"], why: "এটি আমাদের গোপন পেজ। সব ছাত্রছাত্রীই এটি দেখতে চাইবে।" },
        { t: "প্রতিটি বাড়ির নিজের নম্বর", do: ["PC0, PC1 আর PC2: DHCP।"], why: "Library পায় 10.1.20.21। Office-এর 10.1.10.21, আর lab-এর 10.1.30.21। নম্বর দেখেই বোঝা যায় PC কোন বাড়িতে।", say: ["আমার একটি ঠিকানা চাই।", "Library-তে একজন এসেছে।", "সে পেল 10.1.20.21।"] },
        { t: "Office পরীক্ষা খোলে", do: ["PC0, Web Browser: http://10.1.99.10"], why: "কাজ করছে। সোমবার অফিস পরীক্ষাটি print করতে পারবে।", say: ["পরীক্ষাটি দিন, আমি office।", "10.1.10? আপনি যেতে পারেন।", "এই নিন পরীক্ষা।"] },
        { t: "Library: internet হ্যাঁ, পরীক্ষা না", do: ["PC1, Command Prompt।"], why: "Internet চারবার উত্তর দেয়। পরীক্ষার server দেয় না: core, মানে 10.1.20.1, বলে পৌঁছানো যাবে না। ছাত্রছাত্রীরা কিছুই হারায় না, শুধু পরীক্ষাটি গোপন থাকে।", say: ["পরীক্ষার server-এ, দয়া করে।", "ভালো চেষ্টা। না।"] },
        { t: "Core-এর মানচিত্র", do: ["Multilayer Switch0, CLI।"], why: "C লেখা পাঁচটি লাইন: এই নেটওয়ার্কগুলি সরাসরি core-এ লাগানো। শেষ লাইন, শূন্যওয়ালা O E2, router OSPF দিয়ে পাঠিয়েছে। সেটিই internet-এর পথ।" },
        { t: "প্রমাণ", do: ["Multilayer Switch0, CLI।"], why: "তালিকা office-এর ছয়টি বার্তা যেতে দিয়েছে, আর library-র চারটি আটকেছে। Router পুরো neighbour। তিন বাড়ির তিনটি PC-র নিজের ঠিকানা আছে।" },
        { t: "যে campus বাড়তে পারে", do: ["ফাইল সেভ করুন।"], why: "আজ তিনটি বাড়ি, কাল তিরিশটি। পরিকল্পনা একই থাকে: মাঝে শক্ত core, আর বাড়িতে সাধারণ switch।" }
      ],
      fix: [["একটি ভবন ঠিকানা পায় না", "Core-এর দিকের পোর্ট দুদিকেই trunk তো? VLAN-টি core-এ আছে তো?"], ["PC-রা একে অন্যকে পায়, কিন্তু internet পায় না", "Core-এ show ip route দেখুন। 0.0.0.0-এর লাইন আছে? সেটি router থেকে OSPF দিয়ে আসে।"], ["Library পরীক্ষা খুলতে পারে", "Access list VLAN 99-এ out দিয়ে লাগানো থাকবে, আর লাইনের ক্রম ঠিক হতে হবে।"], ["অফিসও পরীক্ষা খুলতে পারে না", "তালিকার প্রথম লাইন অফিসের নেটওয়ার্ক 10.1.10.0-এর সঙ্গে মেলান।"]],
      quiz: ["Library দ্বিতীয় একটি ভবন পেল, 100টি নতুন PC সহ। কী বদলাতে হবে?", "খুব সামান্য। VLAN 20-তে একটি নতুন access switch, core পর্যন্ত trunk সহ। 10.1.20.0 নেটওয়ার্কে 254টি ঠিকানা, আরও 100টি ধরে যাবে। নিয়ম একই থাকে, কারণ সেগুলি নেটওয়ার্কের জন্য লেখা, একেকটি PC-র জন্য নয়।"],
      test: [
        { q: "Core কী?", o: ["মাঝের switch, যে সব পথ জানে", "Internet", "একটি PC"], w: "এটি আমাদের গ্রামের চৌমাথা।" },
        { q: "Exam server-এর নিয়ম কোথায়?", o: ["Core-এ, VLAN 99-এর সামনে", "প্রতিটি PC-তে", "Printer-এ"], w: "এক জায়গাই যথেষ্ট।" },
        { q: "Core-কে internet-এর পথ কে বলে?", o: ["Router, OSPF দিয়ে", "Library", "কেউ না"], w: "সে default route এগিয়ে দেয়।" },
        { q: "আমাদের campus-এ কটি VLAN?", o: ["চারটি", "একটি", "চল্লিশটি"], w: "তিনটি মানুষের, একটি server-এর।" },
        { q: "ভবনের switch-গুলি প্রায় এক কেন?", o: ["কারণ সব নিয়ম core-এ", "রঙের দামের জন্য", "হঠাৎ করেই"], w: "তাই একটি খারাপ হলে তাড়াতাড়ি বদলানো যায়।" }
      ],
      ask: [
        ["Cisco design model-এর তিনটি layer কী কী?", "Access: এখানে ডিভাইস জোড়ে। Distribution: এখানে gateway, নিয়ম আর summary। Core: distribution-গুলির মাঝে দ্রুত পথ। ছোট নেটওয়ার্কে core আর distribution একই ডিভাইস, তাকে বলে collapsed core।"],
        ["একটি VLAN সব ভবনে ছড়ানো উচিত নয় কেন?", "তাহলে broadcast আর spanning tree-র গোলমাল পুরো campus-এ পৌঁছায়। VLAN নিজের ভবনেই শেষ করে ভবনগুলির মাঝে routing করা ভালো।"],
        ["Access list server VLAN-এ out কেন, প্রতিটি client VLAN-এ in নয় কেন?", "বাঁচাতে হবে server-কে। সেখানে একটি তালিকা সব উৎস সামলায়, ভবিষ্যতেরও। প্রতিটি client VLAN-এ in দিলে traffic আগে থামে, কিন্তু অনেকগুলি তালিকা সামলাতে হয়।"],
        ["2000 ছাত্রছাত্রীকে Wi-Fi দেবেন কীভাবে?", "Lightweight access point আর controller, 802.1X আর RADIUS দিয়ে login, ছাত্রছাত্রীদের আলাদা VLAN, bandwidth-এর সীমা, আর ভালো radio পরিকল্পনা দিয়ে।"],
        ["আমাদের campus-এর দুর্বল জায়গা কোনটি?", "Core মাত্র একটি। সেটি থামলে সব থেমে যায়। HSRP সহ দুটি core আর প্রতিটি ভবন থেকে দুটি uplink এর সমাধান। পরের Lab-এ আমরা তা-ই করি।"],
        ["মাত্র দুটি ডিভাইস, তবু OSPF কেন?", "এখানে static route-ই যথেষ্ট হতো। কিন্তু campus বাড়ে, আর OSPF-এ নতুন নেটওয়ার্ক নিজেই জানা যায়। যেভাবে এগোতে চান, সেভাবেই শুরু করুন।"]
      ]
    }
  };
}
