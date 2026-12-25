{
  const A = ["Server0", "Core", "Gate", "PC0", "Board0", "AP0", "link", "Server0.ip"], F = [...A, "PC0.ip", "Board0.ip"], G = [...F, "Phone0", "air", "Phone0.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Airport",
    goal: "Build an airport network with a double line to the gate, boards with the flights, and Wi-Fi for passengers that ends at a wall.",
    example: "Thousands of passengers watch videos in the Wi-Fi. The board at gate B12 must still show the right flight, always.",
    need: "One 3560 multilayer switch, one 2960 switch, one access point, one server, two PCs and one smartphone",
    file: "97-airport.pkt", audio: true, z: .74,
    nodes: { Server0: { x: 70, y: 108, kind: "server", ip: "10.3.99.10" }, Core: { x: 230, y: 108, kind: "switch" }, Gate: { x: 400, y: 108, kind: "switch" }, AP0: { x: 530, y: 108, kind: "lwap" }, Phone0: { x: 645, y: 116, kind: "phone", ip: "10.3.20.21" }, PC0: { x: 200, y: 190, ip: "10.3.10.21" }, Board0: { x: 430, y: 190, ip: "10.3.30.21" } },
    links: [["Server0", "Core"], ["Core", "Gate"], ["Core", "PC0"], ["Gate", "Board0"], ["Gate", "AP0"], ["AP0", "Phone0", "air"]],
    idea: [
      { t: "Why do we need this?", say: "At an airport everything hangs on the network: the boards, the check-in, the boarding, and the Wi-Fi of the passengers. If a board shows the wrong gate, hundreds of people run in the wrong direction. So the important things must never wait for the videos.", w: ["Boards", "Check-in", "Wi-Fi for thousands"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 7 }] },
      { t: "The security line", say: "You know the airport from outside. Everybody may enter the hall. But behind the security line only people with a ticket go on, and to the tower only the staff. The building is one, but it has zones. Our network gets the same zones.", w: ["Hall: everybody", "Gate: with a ticket", "Tower: only staff"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 9 }] },
      { t: "Two lanes to the gate", say: "The way to the gate is long, and all the traffic of the gate uses it. So we lay two cables and tie them together to one. This is EtherChannel from Lab 28. You get double the space, and if a digger cuts one cable, the other goes on.", w: ["Core", "Gate", "Two cables, one line"],
        draw: [{ k: "part", x: 120, y: 160, w: 160, h: 84, t: 0, at: 1 }, { k: "part", x: 520, y: 160, w: 160, h: 84, t: 1, at: 1 }, { k: "line", x: 200, y: 145, x2: 440, y2: 145, at: 5 }, { k: "line", x: 200, y: 175, x2: 440, y2: 175, at: 5 }, { k: "part", x: 320, y: 290, w: 400, h: 70, t: 2, key: true, at: 7 }] },
      { t: "What may a passenger do?", say: "Passengers may look at the page with the flights. They may ask for names, and they get an address. But they may not touch the boards, or the PCs of the staff. Imagine somebody writes a joke on every board of the airport.", w: ["Page with flights: yes", "The boards: no", "PCs of the staff: no"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 9 }] },
      { t: "Our plan", say: "First the core with four networks, then the switch at the gate with the double line. After that the board shows the flights, and a passenger tries what is open. At the end we cut one of the two cables.", w: ["Core with four networks", "Double line to the gate", "Passenger tries", "Cut one cable"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 8 }, { k: "row", y: 316, t: 3, at: 10.5 }] }
    ],
    steps: [
      { t: "The airport", img: "01-network", hi: [22, 243, 382, 325], show: A, do: ["Multilayer Switch 3560 as the core, Switch 2960 at the gate.", "Two cables between them: Fa0/23 to Fa0/23, Fa0/24 to Fa0/24.", "At the core: the server with the flights on Fa0/1, a staff PC on Fa0/2. At the gate: the board on Fa0/1, an Access Point on Fa0/2, and a Smartphone."], why: "A PC plays the board. The long way to the gate has two cables from the start." },
      { t: "Two cables become one", img: "02-core", hi: C(121, 156), show: A, do: ["Multilayer Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Core\nip routing\nvlan 10\nname STAFF\nvlan 20\nname PASSENGERS\nvlan 30\nname BOARDS\nvlan 99\nname FLIGHTS\nexit\nspanning-tree mode rapid-pvst\nint range fa0/23 - 24\nswitchport trunk encapsulation dot1q\nswitchport mode trunk\nchannel-group 1 mode active\nint fa0/1\nswitchport mode access\nswitchport access vlan 99\nspanning-tree portfast\nint fa0/2\nswitchport mode access\nswitchport access vlan 10\nspanning-tree portfast\nint vlan 10\nip address 10.3.10.1 255.255.255.0\nint vlan 20\nip address 10.3.20.1 255.255.255.0\nint vlan 30\nip address 10.3.30.1 255.255.255.0\nint vlan 99\nip address 10.3.99.1 255.255.255.0\nexit\nip dhcp excluded-address 10.3.10.1 10.3.10.20\nip dhcp excluded-address 10.3.20.1 10.3.20.20\nip dhcp excluded-address 10.3.30.1 10.3.30.20\nip dhcp pool STAFF\nnetwork 10.3.10.0 255.255.255.0\ndefault-router 10.3.10.1\ndns-server 10.3.99.10\nip dhcp pool PASSENGERS\nnetwork 10.3.20.0 255.255.255.0\ndefault-router 10.3.20.1\ndns-server 10.3.99.10\nip dhcp pool BOARDS\nnetwork 10.3.30.0 255.255.255.0\ndefault-router 10.3.30.1\ndns-server 10.3.99.10\nexit\nip access-list extended PASSENGERS\npermit udp any any eq bootps\npermit udp any host 10.3.99.10 eq domain\npermit tcp any host 10.3.99.10 eq www\ndeny ip any 10.3.0.0 0.0.255.255\npermit ip any any\nint vlan 20\nip access-group PASSENGERS in\nend\nwrite", why: "Channel-group 1 mode active ties the two ports together. This is LACP. From now on the switch sees only one thick cable." },
      { t: "The security check", img: "03-core-rules", hi: C(234, 283), show: A, do: ["Look at the end of the same text."], why: "Passengers may ask for an address, for a name and for the page of the flights. Everything else inside the airport, that is 10.3, is closed. The rest of the world is open." },
      { t: "The switch at the gate", img: "04-gate", hi: C(208, 221), show: A, do: ["Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Gate\nvlan 20\nname PASSENGERS\nvlan 30\nname BOARDS\nexit\nspanning-tree mode rapid-pvst\nint range fa0/23 - 24\nswitchport mode trunk\nchannel-group 1 mode active\nint fa0/1\nswitchport mode access\nswitchport access vlan 30\nspanning-tree portfast\nint fa0/2\nswitchport mode access\nswitchport access vlan 20\nspanning-tree portfast\nend\nwrite", why: "The same two ports, the same word active. Both sides must agree, or the channel stays down.",
        flow: [["Gate", "Core", "LACP", "Shall we tie both cables together?", "req", ["Gate", "Core", "active"]], ["Core", "Gate", "LACP", "Yes. Now we are one.", "rep", ["Core", "Gate", "active"]]] },
      { t: "A name for the flights", img: "05-dns", hi: [560, 274, 508, 56], show: A, do: ["Server0: 10.3.99.10, mask 255.255.255.0, gateway 10.3.99.1", "Services, DNS: On. Name flights.air, address 10.3.99.10. Add."], why: "Nobody at the gate wants to type an address. A name is easy to print on a poster." },
      { t: "The page with the flights", img: "06-page", hi: [560, 126, 512, 30], show: A, do: ["Services, HTTP, index.html, edit. Save."], cmd: "<html><h1>Flights</h1><p>NS 202 to Kolkata, 14:30, Gate B12</p></html>", why: "One source for all. The boards and the phones of the passengers read the same page." },
      { t: "The free Wi-Fi", img: "07-wifi", hi: [530, 140, 540, 120], show: A, do: ["Access Point0, Config, Port 1. SSID Airport-Free, Authentication Disabled."], why: "It is open, without a password. Everybody can listen here. So the wall behind it is so important." },
      { t: "A passenger arrives", img: "08-phone", hi: [562, 418, 512, 90], show: G, do: ["Smartphone0, Config, Wireless0: SSID Airport-Free. DHCP."], why: "10.3.20.21. The 20 is the zone of the passengers.",
        flow: [["Phone0", "AP0", "DHCP", "I need an address.", "req", ["Phone0", "Core", "Discover"]], ["Gate", "Core", "DHCP", "A passenger is asking.", "req", ["Phone0", "Core", "Discover"]], ["AP0", "Phone0", "DHCP", "You get 10.3.20.21.", "rep", ["Core", "Phone0", "10.3.20.21"]]] },
      { t: "Look at the thick cable", img: "09-channel", hi: C(228, 250), show: G, do: ["Multilayer Switch0, CLI."], cmd: "show etherchannel summary", why: "Po1 with SU: it is in use. Behind Fa0/23 and Fa0/24 stands a P. So both cables carry." },
      { t: "The board gets an address", img: "10-board", hi: [418, 170, 654, 130], show: G, do: ["Board0 and PC0: DHCP."], why: "The board gets 10.3.30.21, the staff PC 10.3.10.21. Each zone has its own numbers." },
      { t: "The board shows the flight", img: "11-board-page", hi: [418, 104, 654, 124], show: G, do: ["Board0, Web Browser: http://flights.air"], why: "Kolkata, 14:30, Gate B12. Now hundreds of people run in the right direction.",
        flow: [["Board0", "Gate", "HTTP", "Which flights are there?", "req", ["Board0", "Server0", "GET /"]], ["Gate", "Core", "HTTP", "Over the thick cable.", "req", ["Board0", "Server0", "GET /"]], ["Server0", "Core", "HTTP", "Kolkata, 14:30, Gate B12.", "rep", ["Server0", "Board0", "200 OK"]]] },
      { t: "The passenger tries it", img: "12-phone-no", hi: P(83, 237), show: G, do: ["Smartphone0, Command Prompt."], cmd: "ping 10.3.30.21\nping 10.3.10.21", why: "The board: refused. The staff PC: refused. Both times the core answers, 10.3.20.1.",
        flow: [["Phone0", "AP0", "ICMP", "To the board. I have a good joke!", "req", ["Phone0", "Board0"]], ["Core", "Gate", "ICMP", "No jokes on the boards.", "rep", ["10.3.20.1", "Phone0"]]] },
      { t: "But the flights are for all", img: "13-phone-page", hi: [418, 104, 654, 124], show: G, do: ["Smartphone0, Web Browser: http://flights.air"], why: "The same page on the phone. The name works, and the page works. Nothing more is open.",
        flow: [["Phone0", "AP0", "HTTP", "The flights, please.", "req", ["Phone0", "Server0", "GET /"]], ["Core", "Server0", "HTTP", "The page is for all.", "req", ["Phone0", "Server0", "GET /"]]] },
      { t: "The proof", img: "14-proof", hi: C(257, 298), show: G, do: ["Multilayer Switch0, CLI."], cmd: "show access-lists PASSENGERS", why: "Two questions for the name, ten messages for the page, and eight refused. Two times four pings, that fits exactly." },
      { t: "The digger comes", img: "15-cut", hi: [142, 248, 122, 28], show: G, do: ["With the red cross delete one of the two cables, Fa0/24."], why: "In a normal network the gate would be dark now." },
      { t: "The board notices nothing", img: "16-still-ok", hi: P(83, 167), show: G, do: ["Board0, Command Prompt."], cmd: "ping 10.3.99.10", why: "Four of four. The passengers read on, and nobody has to run.",
        flow: [["Board0", "Gate", "ICMP", "Are you still there?", "req", ["Board0", "Server0"]], ["Gate", "Core", "ICMP", "One cable is enough.", "req", ["Board0", "Server0"]], ["Server0", "Core", "ICMP", "Of course!", "rep", ["Server0", "Board0"]]] },
      { t: "One cable carries on", img: "17-one-left", hi: C(284, 305), show: G, do: ["Multilayer Switch0, CLI."], cmd: "show etherchannel summary", why: "Po1 is still SU. Only Fa0/24 now has a D for down. Here you see what must be repaired, and you have time for it." },
      { t: "Ready for departure", img: "18-done", hi: [22, 243, 382, 325], show: G, do: ["Put the second cable back: Fa0/24 to Fa0/24. Save the file."], why: "Zones for the people, two cables for the way, one page for all. Have a good flight!" }
    ],
    fix: [["The channel stays down", "Both sides need mode active, and both ports must have the same settings. Look at show etherchannel summary: P is good, I and s are not."], ["The passengers get no address", "The access list needs the line for bootps, that is DHCP. Without it the request is thrown away."], ["The page opens with the address, but not with the name", "DNS needs its own line in the list, udp with eq domain. Is DNS switched on at the server?"], ["One board shows nothing", "Is its port in VLAN 30, and did it get an address with 10.3.30?"]],
    quiz: ["The double line is full every evening. What is better: two more cables, or one faster port?", "Up to eight cables can be tied into one channel, so two more are quick to add. But one single download always uses only one of the cables. If single downloads are too slow, only a faster port helps, for example 10 gigabit."],
    test: [
      { q: "Why two cables to the gate?", o: ["More space, and a spare", "One is for the night", "It looks balanced"], a: 0, w: "EtherChannel ties them into one line." },
      { q: "What may a passenger open?", o: ["The page with the flights", "The boards", "The PCs of the staff"], a: 0, w: "The access list has a line only for this." },
      { q: "What happens when one of the two cables is cut?", o: ["The other goes on", "The gate is offline", "All addresses change"], a: 0, w: "Only the space becomes smaller." },
      { q: "Why does the list have a line for bootps?", o: ["So that passengers get an address", "For shoes", "For the boards"], a: 0, w: "That is the old name of DHCP." },
      { q: "In how many zones did we divide the airport?", o: ["Four", "One", "Ten"], a: 0, w: "Staff, passengers, boards and the flight server." }
    ],
    ask: [
      ["How does EtherChannel divide the traffic?", "It calculates a number from addresses, for example source and destination IP, and picks a cable with it. One conversation always stays on one cable, so that packets keep their order."],
      ["LACP or PAgP or on?", "LACP is the open standard and checks the other side. PAgP is only for Cisco. Mode on checks nothing, and a mistake can create a loop. So take LACP."],
      ["How do you plan Wi-Fi for thousands of people?", "Count devices for each access point, not metres. Many small cells with low power, 5 and 6 gigahertz, a site survey, limits per user, and enough DHCP addresses with a short lease."],
      ["Why a short DHCP lease for passengers?", "They stay two hours. With a lease of eight days the addresses would soon be used up, although the people have long left."],
      ["How do you make sure that boards stay fast when the Wi-Fi is full?", "With own VLANs, QoS that marks and prefers the traffic of the boards, and a limit for the guest Wi-Fi."],
      ["What does the access list miss about traffic between two passengers?", "They are in the same VLAN, so it never sees it. Use client isolation on the wireless controller, or protected ports."]
    ],
    hi: {
      title: "हवाई अड्डा", goal: "हवाई अड्डे का नेटवर्क बनाएँ: gate तक दोहरी line, उड़ानों वाले board, और यात्रियों का Wi-Fi, जो एक दीवार पर रुक जाए।",
      example: "हज़ारों यात्री Wi-Fi पर video देखते हैं। फिर भी gate B12 का board हमेशा सही उड़ान दिखाए।", need: "एक 3560 multilayer switch, एक 2960 switch, एक access point, एक server, दो PC और एक smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हवाई अड्डे पर सब कुछ नेटवर्क पर टिका है: board, check-in, boarding, और यात्रियों का Wi-Fi। Board ग़लत gate दिखा दे, तो सैकड़ों लोग ग़लत दिशा में दौड़ते हैं। इसलिए ज़रूरी चीज़ें कभी video के पीछे इंतज़ार न करें।", w: ["Board", "Check-in", "हज़ारों का Wi-Fi"] },
        { t: "सुरक्षा जाँच की रेखा", say: "हवाई अड्डा आपने देखा है। हॉल में सब आ सकते हैं। पर सुरक्षा जाँच के आगे सिर्फ़ ticket वाले जाते हैं, और tower में सिर्फ़ कर्मचारी। इमारत एक है, पर उसमें क्षेत्र बने हैं। हमारे नेटवर्क में भी वैसे ही क्षेत्र होंगे।", w: ["हॉल: सब लोग", "Gate: ticket के साथ", "Tower: सिर्फ़ staff"] },
        { t: "Gate तक दो लेन", say: "Gate तक का रास्ता लंबा है, और gate का सारा traffic उसी से जाता है। इसलिए हम दो केबल बिछाकर उन्हें एक बना देते हैं। यह Lab 28 का EtherChannel है। जगह दोगुनी मिलती है, और खुदाई में एक केबल कट जाए, तो दूसरी चलती रहती है।", w: ["Core", "Gate", "दो केबल, एक line"] },
        { t: "यात्री क्या कर सकता है?", say: "यात्री उड़ानों वाला पन्ना देख सकते हैं। नाम पूछ सकते हैं, और उन्हें पता मिलता है। पर वे board या कर्मचारियों के PC को छू नहीं सकते। सोचिए, कोई हवाई अड्डे के हर board पर मज़ाक लिख दे।", w: ["उड़ानों का पन्ना: हाँ", "Board: नहीं", "Staff के PC: नहीं"] },
        { t: "हमारी योजना", say: "पहले चार नेटवर्क वाला core, फिर दोहरी line के साथ gate का switch। उसके बाद board उड़ानें दिखाता है, और एक यात्री आज़माता है कि क्या खुला है। आख़िर में हम दो में से एक केबल काट देते हैं।", w: ["चार नेटवर्क वाला core", "Gate तक दोहरी line", "यात्री आज़माए", "एक केबल काटें"] }
      ],
      steps: [
        { t: "हमारा हवाई अड्डा", do: ["Core के लिए Multilayer Switch 3560, gate पर Switch 2960।", "बीच में दो केबल: Fa0/23 से Fa0/23, Fa0/24 से Fa0/24।", "Core पर: उड़ानों वाला server Fa0/1 पर, staff का PC Fa0/2 पर। Gate पर: board Fa0/1 पर, Access Point Fa0/2 पर, और एक Smartphone।"], why: "एक PC board बनता है। Gate तक के लंबे रास्ते पर शुरू से दो केबल हैं।" },
        { t: "दो केबल एक बन जाती हैं", do: ["Multilayer Switch0, CLI। यह text paste करें।"], why: "Channel-group 1 mode active दोनों पोर्ट को बाँध देता है। यह LACP है। अब switch को सिर्फ़ एक मोटी केबल दिखती है।" },
        { t: "सुरक्षा जाँच", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "यात्री पता माँग सकते हैं, नाम पूछ सकते हैं और उड़ानों का पेज खोल सकते हैं। हवाई अड्डे के अंदर बाक़ी सब, यानी 10.3, बंद है। बाहर की दुनिया खुली है।" },
        { t: "Gate वाला switch", do: ["Switch0, CLI। यह text paste करें।"], why: "वही दो पोर्ट, वही शब्द active। दोनों तरफ़ सहमति चाहिए, वरना channel नहीं बनता।", say: ["क्या दोनों केबल बाँध दें?", "हाँ। अब हम एक हैं।"] },
        { t: "उड़ानों के लिए एक नाम", do: ["Server0: 10.3.99.10, mask 255.255.255.0, gateway 10.3.99.1", "Services, DNS: On। Name flights.air, address 10.3.99.10। Add।"], why: "Gate पर कोई IP पता नहीं लिखना चाहता। नाम पोस्टर पर आसानी से छप जाता है।" },
        { t: "उड़ानों का पेज", do: ["Services, HTTP, index.html, edit। Save।"], why: "सबके लिए एक ही स्रोत। Board और यात्रियों के phone एक ही पेज पढ़ते हैं।" },
        { t: "मुफ़्त Wi-Fi", do: ["Access Point0, Config, Port 1। SSID Airport-Free, Authentication Disabled।"], why: "यह खुला है, बिना पासवर्ड के। यहाँ कोई भी सुन सकता है। इसीलिए पीछे की दीवार इतनी ज़रूरी है।" },
        { t: "एक यात्री आता है", do: ["Smartphone0, Config, Wireless0: SSID Airport-Free। DHCP।"], why: "10.3.20.21। 20 यात्रियों का इलाक़ा है।", say: ["मुझे एक पता चाहिए।", "एक यात्री पूछ रहा है।", "आपको 10.3.20.21 मिला।"] },
        { t: "मोटी केबल देखें", do: ["Multilayer Switch0, CLI।"], why: "Po1 के साथ SU: यह इस्तेमाल में है। Fa0/23 और Fa0/24 के पीछे P है। यानी दोनों केबल काम कर रही हैं।" },
        { t: "Board को पता मिलता है", do: ["Board0 और PC0: DHCP।"], why: "Board को 10.3.30.21 मिलता है, staff के PC को 10.3.10.21। हर इलाक़े के अपने नंबर हैं।" },
        { t: "Board उड़ान दिखाता है", do: ["Board0, Web Browser: http://flights.air"], why: "Kolkata, 14:30, Gate B12। अब सैकड़ों लोग सही दिशा में दौड़ते हैं।", say: ["कौन-सी उड़ानें हैं?", "मोटी केबल से।", "Kolkata, 14:30, Gate B12।"] },
        { t: "यात्री कोशिश करता है", do: ["Smartphone0, Command Prompt।"], why: "Board: मना। Staff का PC: मना। दोनों बार core जवाब देता है, 10.3.20.1।", say: ["Board तक। मेरे पास मज़ेदार चुटकुला है!", "Board पर कोई चुटकुला नहीं।"] },
        { t: "पर उड़ानें सबके लिए हैं", do: ["Smartphone0, Web Browser: http://flights.air"], why: "Phone पर वही पेज। नाम भी चलता है, पेज भी। इससे ज़्यादा कुछ नहीं खुला।", say: ["उड़ानें दिखाइए।", "यह पेज सबके लिए है।"] },
        { t: "सबूत", do: ["Multilayer Switch0, CLI।"], why: "नाम के दो सवाल, पेज के दस संदेश, और आठ रोके गए। दो बार चार ping, हिसाब ठीक बैठता है।" },
        { t: "खुदाई की मशीन आती है", do: ["लाल क्रॉस से दो में से एक केबल हटाएँ, Fa0/24।"], why: "आम नेटवर्क में अब gate पर अँधेरा होता।" },
        { t: "Board को पता ही नहीं चला", do: ["Board0, Command Prompt।"], why: "चार में से चार। यात्री पढ़ते रहते हैं, और किसी को दौड़ना नहीं पड़ता।", say: ["क्या आप अब भी वहाँ हैं?", "एक केबल काफ़ी है।", "ज़रूर!"] },
        { t: "एक केबल काम चलाती है", do: ["Multilayer Switch0, CLI।"], why: "Po1 अब भी SU है। सिर्फ़ Fa0/24 पर D है, यानी down। यहाँ दिखता है कि क्या ठीक करना है, और आपके पास समय है।" },
        { t: "उड़ान के लिए तैयार", do: ["दूसरी केबल वापस लगाएँ: Fa0/24 से Fa0/24। फ़ाइल सेव करें।"], why: "लोगों के लिए इलाक़े, रास्ते के लिए दो केबल, सबके लिए एक पेज। आपकी यात्रा शुभ हो!" }
      ],
      fix: [["Channel चालू नहीं होता", "दोनों तरफ़ mode active हो, और दोनों पोर्ट की setting एक जैसी हो। show etherchannel summary देखें: P अच्छा है, I और s नहीं।"], ["यात्रियों को पता नहीं मिलता", "Access list में bootps, यानी DHCP, की पंक्ति चाहिए। उसके बिना माँग फेंक दी जाती है।"], ["पन्ना पते से खुलता है, नाम से नहीं", "DNS के लिए सूची में अलग पंक्ति चाहिए, udp और eq domain। क्या server पर DNS चालू है?"], ["एक board कुछ नहीं दिखाता", "क्या उसका पोर्ट VLAN 30 में है, और उसे 10.3.30 वाला पता मिला है?"]],
      quiz: ["दोहरी line हर शाम भर जाती है। क्या बेहतर है: दो और केबल, या एक तेज़ पोर्ट?", "एक channel में आठ केबल तक बँध सकती हैं, इसलिए दो और जल्दी जुड़ जाती हैं। पर एक अकेला download हमेशा एक ही केबल लेता है। अकेले download धीमे हों, तो तेज़ पोर्ट ही काम आता है, जैसे 10 gigabit।"],
      test: [
        { q: "Gate तक दो केबल क्यों?", o: ["ज़्यादा जगह, और एक अतिरिक्त", "एक रात के लिए है", "देखने में बराबर लगता है"], w: "EtherChannel उन्हें एक line बनाता है।" },
        { q: "यात्री क्या खोल सकता है?", o: ["उड़ानों वाला पन्ना", "Board", "Staff के PC"], w: "Access list में सिर्फ़ इसी की पंक्ति है।" },
        { q: "दो में से एक केबल कट जाए, तो?", o: ["दूसरी चलती रहती है", "Gate बंद हो जाता है", "सारे पते बदल जाते हैं"], w: "बस जगह कम हो जाती है।" },
        { q: "सूची में bootps की पंक्ति क्यों है?", o: ["ताकि यात्रियों को पता मिले", "जूतों के लिए", "Board के लिए"], w: "यह DHCP का पुराना नाम है।" },
        { q: "हमने हवाई अड्डे को कितने क्षेत्रों में बाँटा?", o: ["चार", "एक", "दस"], w: "Staff, यात्री, board और उड़ानों का server।" }
      ],
      ask: [
        ["EtherChannel traffic कैसे बाँटता है?", "वह पतों से, जैसे source और destination IP से, एक संख्या निकालता है और उससे केबल चुनता है। एक बातचीत हमेशा एक केबल पर रहती है, ताकि packet का क्रम न बिगड़े।"],
        ["LACP, PAgP या on?", "LACP खुला standard है और दूसरी तरफ़ को जाँचता है। PAgP सिर्फ़ Cisco का है। Mode on कुछ नहीं जाँचता, और ग़लती से loop बन सकता है। इसलिए LACP लें।"],
        ["हज़ारों लोगों के लिए Wi-Fi की योजना कैसे बनाएँगे?", "मीटर नहीं, हर access point पर डिवाइस गिनें। कम power वाले बहुत-से छोटे cell, 5 और 6 gigahertz, site survey, हर user की सीमा, और छोटी lease के साथ काफ़ी DHCP पते।"],
        ["यात्रियों के लिए DHCP lease छोटी क्यों?", "वे दो घंटे रुकते हैं। आठ दिन की lease हो, तो पते जल्दी ख़त्म हो जाएँगे, जबकि लोग कब के जा चुके हैं।"],
        ["Wi-Fi भरा हो, तब भी board तेज़ रहें, यह कैसे करेंगे?", "अलग VLAN, QoS जो board के traffic पर निशान लगाकर उसे आगे रखे, और guest Wi-Fi की सीमा।"],
        ["दो यात्रियों के बीच के traffic में access list क्या नहीं देखती?", "वे एक ही VLAN में हैं, इसलिए वह उसे कभी देखती ही नहीं। Wireless controller पर client isolation या protected port लगाएँ।"]
      ]
    },
    bn: {
      title: "বিমানবন্দর", goal: "বিমানবন্দরের নেটওয়ার্ক বানান: gate পর্যন্ত জোড়া line, ফ্লাইটের board, আর যাত্রীদের Wi-Fi, যা একটি দেওয়ালে গিয়ে থামে।",
      example: "হাজার হাজার যাত্রী Wi-Fi-তে video দেখছেন। তবু gate B12-এর board সবসময় ঠিক ফ্লাইট দেখাবে।", need: "একটি 3560 multilayer switch, একটি 2960 switch, একটি access point, একটি server, দুটি PC আর একটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "বিমানবন্দরে সবকিছু নেটওয়ার্কের উপর: board, check-in, boarding, আর যাত্রীদের Wi-Fi। Board ভুল gate দেখালে শত শত মানুষ ভুল দিকে ছোটেন। তাই জরুরি জিনিস কখনও video-র পেছনে অপেক্ষা করবে না।", w: ["Board", "Check-in", "হাজার জনের Wi-Fi"] },
        { t: "নিরাপত্তা পরীক্ষার রেখা", say: "বিমানবন্দর আপনি চেনেন। হলে সবাই ঢুকতে পারেন। কিন্তু নিরাপত্তা পরীক্ষার ওপারে যান শুধু ticket-ওয়ালারা, আর tower-এ শুধু কর্মীরা। বাড়ি একটি, কিন্তু তার এলাকা আলাদা। আমাদের নেটওয়ার্কেও একই রকম এলাকা হবে।", w: ["হল: সবাই", "Gate: ticket সহ", "Tower: শুধু staff"] },
        { t: "Gate পর্যন্ত দুটি লেন", say: "Gate পর্যন্ত পথ লম্বা, আর gate-এর সব traffic সেই পথেই যায়। তাই আমরা দুটি কেবল পেতে তাদের এক করে বাঁধি। এটি Lab 28-এর EtherChannel। জায়গা দ্বিগুণ হয়, আর মাটি কাটতে গিয়ে একটি কেবল কাটলে অন্যটি চলতে থাকে।", w: ["Core", "Gate", "দুটি কেবল, এক line"] },
        { t: "যাত্রী কী করতে পারেন?", say: "যাত্রীরা ফ্লাইটের পাতা দেখতে পারেন। নাম জিজ্ঞেস করতে পারেন, আর একটি ঠিকানা পান। কিন্তু board বা কর্মীদের PC ছুঁতে পারেন না। ভাবুন, কেউ বিমানবন্দরের প্রতিটি board-এ একটি মজার কথা লিখে দিল।", w: ["ফ্লাইটের পাতা: হ্যাঁ", "Board: না", "Staff-এর PC: না"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে চার নেটওয়ার্কের core, তারপর জোড়া line সহ gate-এর switch। এরপর board ফ্লাইট দেখায়, আর এক যাত্রী চেষ্টা করেন কী কী খোলা। শেষে আমরা দুটি কেবলের একটি কেটে দিই।", w: ["চার নেটওয়ার্কের core", "Gate পর্যন্ত জোড়া line", "যাত্রীর চেষ্টা", "একটি কেবল কাটুন"] }
      ],
      steps: [
        { t: "আমাদের বিমানবন্দর", do: ["Core হিসেবে Multilayer Switch 3560, gate-এ Switch 2960।", "মাঝে দুটি কেবল: Fa0/23 থেকে Fa0/23, Fa0/24 থেকে Fa0/24।", "Core-এ: উড়ানের server Fa0/1-এ, staff-এর PC Fa0/2-তে। Gate-এ: board Fa0/1-এ, Access Point Fa0/2-তে, আর একটি Smartphone।"], why: "একটি PC board সাজে। Gate-এর লম্বা পথে শুরু থেকেই দুটি কেবল।" },
        { t: "দুটি কেবল এক হয়ে যায়", do: ["Multilayer Switch0, CLI। Text-টি paste করুন।"], why: "Channel-group 1 mode active দুটি পোর্টকে বেঁধে দেয়। এটাই LACP। এখন থেকে switch শুধু একটি মোটা কেবল দেখে।" },
        { t: "নিরাপত্তা পরীক্ষা", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "যাত্রীরা ঠিকানা চাইতে পারেন, নাম জিজ্ঞেস করতে পারেন, আর উড়ানের পেজ খুলতে পারেন। বিমানবন্দরের ভিতরে বাকি সব, মানে 10.3, বন্ধ। বাইরের দুনিয়া খোলা।" },
        { t: "Gate-এর switch", do: ["Switch0, CLI। Text-টি paste করুন।"], why: "একই দুটি পোর্ট, একই শব্দ active। দুদিককেই রাজি হতে হবে, না হলে channel তৈরি হয় না।", say: ["দুটি কেবল বেঁধে ফেলব?", "হ্যাঁ। এখন আমরা এক।"] },
        { t: "উড়ানের জন্য একটি নাম", do: ["Server0: 10.3.99.10, mask 255.255.255.0, gateway 10.3.99.1", "Services, DNS: On। Name flights.air, address 10.3.99.10। Add।"], why: "Gate-এ কেউ IP ঠিকানা লিখতে চান না। নাম সহজেই পোস্টারে ছাপা যায়।" },
        { t: "উড়ানের পেজ", do: ["Services, HTTP, index.html, edit। Save।"], why: "সবার জন্য একটিই উৎস। Board আর যাত্রীদের phone একই পেজ পড়ে।" },
        { t: "বিনামূল্যের Wi-Fi", do: ["Access Point0, Config, Port 1। SSID Airport-Free, Authentication Disabled।"], why: "এটি খোলা, পাসওয়ার্ড ছাড়া। এখানে যে কেউ শুনতে পারে। তাই পিছনের দেওয়ালটি এত জরুরি।" },
        { t: "একজন যাত্রী আসেন", do: ["Smartphone0, Config, Wireless0: SSID Airport-Free। DHCP।"], why: "10.3.20.21। 20 হলো যাত্রীদের এলাকা।", say: ["আমার একটি ঠিকানা চাই।", "একজন যাত্রী জিজ্ঞেস করছেন।", "আপনি পেলেন 10.3.20.21।"] },
        { t: "মোটা কেবলটি দেখুন", do: ["Multilayer Switch0, CLI।"], why: "Po1-এর সাথে SU: এটি চালু আছে। Fa0/23 আর Fa0/24-এর পিছনে P। মানে দুটি কেবলই কাজ করছে।" },
        { t: "Board ঠিকানা পায়", do: ["Board0 আর PC0: DHCP।"], why: "Board পায় 10.3.30.21, staff-এর PC পায় 10.3.10.21। প্রতিটি এলাকার নিজের নম্বর।" },
        { t: "Board উড়ান দেখায়", do: ["Board0, Web Browser: http://flights.air"], why: "Kolkata, 14:30, Gate B12। এবার শত শত মানুষ ঠিক দিকে দৌড়ান।", say: ["কোন কোন উড়ান আছে?", "মোটা কেবল দিয়ে।", "Kolkata, 14:30, Gate B12।"] },
        { t: "যাত্রী চেষ্টা করেন", do: ["Smartphone0, Command Prompt।"], why: "Board: মানা। Staff-এর PC: মানা। দুবারই core উত্তর দেয়, 10.3.20.1।", say: ["Board-এ যাব। একটা মজার কথা আছে!", "Board-এ কোনো মজা নয়।"] },
        { t: "কিন্তু উড়ান সবার জন্য", do: ["Smartphone0, Web Browser: http://flights.air"], why: "Phone-এ সেই একই পেজ। নামও চলে, পেজও চলে। এর বেশি কিছু খোলা নেই।", say: ["উড়ানগুলি দেখান।", "এই পেজ সবার জন্য।"] },
        { t: "প্রমাণ", do: ["Multilayer Switch0, CLI।"], why: "নামের দুটি প্রশ্ন, পেজের দশটি বার্তা, আর আটটি আটকানো। দুবার চারটি ping, হিসাব ঠিক মেলে।" },
        { t: "মাটি কাটার যন্ত্র আসে", do: ["লাল ক্রস দিয়ে দুটির একটি কেবল মুছুন, Fa0/24।"], why: "সাধারণ নেটওয়ার্কে এখন gate অন্ধকার হয়ে যেত।" },
        { t: "Board টেরই পায়নি", do: ["Board0, Command Prompt।"], why: "চারে চার। যাত্রীরা পড়তে থাকেন, কাউকে দৌড়াতে হয় না।", say: ["আপনি কি এখনও আছেন?", "একটি কেবলই যথেষ্ট।", "অবশ্যই!"] },
        { t: "একটি কেবলই চালিয়ে নেয়", do: ["Multilayer Switch0, CLI।"], why: "Po1 এখনও SU। শুধু Fa0/24-এ D, মানে down। এখানে দেখা যায় কী সারাতে হবে, আর হাতে সময়ও আছে।" },
        { t: "উড়ানের জন্য তৈরি", do: ["দ্বিতীয় কেবলটি আবার লাগান: Fa0/24 থেকে Fa0/24। ফাইল সেভ করুন।"], why: "মানুষের জন্য এলাকা, পথের জন্য দুটি কেবল, সবার জন্য একটি পেজ। যাত্রা শুভ হোক!" }
      ],
      fix: [["Channel চালু হয় না", "দুদিকেই mode active চাই, আর দুটি পোর্টের setting এক হতে হবে। show etherchannel summary দেখুন: P ভালো, I আর s নয়।"], ["যাত্রীরা ঠিকানা পান না", "Access list-এ bootps, মানে DHCP-র লাইন চাই। সেটি না থাকলে অনুরোধ ফেলে দেওয়া হয়।"], ["পাতা ঠিকানা দিয়ে খোলে, নাম দিয়ে নয়", "DNS-এর জন্য তালিকায় আলাদা লাইন চাই, udp আর eq domain। Server-এ DNS চালু তো?"], ["একটি board কিছু দেখায় না", "তার পোর্ট VLAN 30-তে তো, আর সে 10.3.30-এর ঠিকানা পেয়েছে তো?"]],
      quiz: ["জোড়া line প্রতি সন্ধ্যায় ভরে যায়। কোনটি ভালো: আরও দুটি কেবল, না একটি দ্রুত পোর্ট?", "এক channel-এ আটটি পর্যন্ত কেবল বাঁধা যায়, তাই আরও দুটি তাড়াতাড়ি জোড়া যায়। কিন্তু একটি একলা download সবসময় একটিই কেবল নেয়। একলা download ধীর হলে দ্রুত পোর্টই লাগে, যেমন 10 gigabit।"],
      test: [
        { q: "Gate পর্যন্ত দুটি কেবল কেন?", o: ["বেশি জায়গা, আর একটি বাড়তি", "একটি রাতের জন্য", "দেখতে সমান লাগে"], w: "EtherChannel তাদের এক line বানায়।" },
        { q: "যাত্রী কী খুলতে পারেন?", o: ["ফ্লাইটের পাতা", "Board", "Staff-এর PC"], w: "Access list-এ শুধু এটির লাইন আছে।" },
        { q: "দুটির একটি কেবল কাটলে কী হয়?", o: ["অন্যটি চলতে থাকে", "Gate বন্ধ হয়ে যায়", "সব ঠিকানা বদলায়"], w: "শুধু জায়গা কমে যায়।" },
        { q: "তালিকায় bootps-এর লাইন কেন?", o: ["যাতে যাত্রীরা ঠিকানা পান", "জুতোর জন্য", "Board-এর জন্য"], w: "এটি DHCP-র পুরোনো নাম।" },
        { q: "বিমানবন্দরকে কটি এলাকায় ভাগ করেছি?", o: ["চারটি", "একটি", "দশটি"], w: "Staff, যাত্রী, board আর ফ্লাইটের server।" }
      ],
      ask: [
        ["EtherChannel traffic ভাগ করে কীভাবে?", "ঠিকানা থেকে, যেমন source আর destination IP থেকে, একটি সংখ্যা বের করে আর তা দিয়ে কেবল বাছে। একটি কথাবার্তা সবসময় এক কেবলেই থাকে, যাতে packet-এর ক্রম ঠিক থাকে।"],
        ["LACP, PAgP না on?", "LACP খোলা standard, আর অন্য দিকটি যাচাই করে। PAgP শুধু Cisco-র। Mode on কিছুই যাচাই করে না, ভুল হলে loop হতে পারে। তাই LACP নিন।"],
        ["হাজার হাজার মানুষের Wi-Fi-র পরিকল্পনা করবেন কীভাবে?", "মিটার নয়, প্রতি access point-এ ডিভাইস গুনুন। কম power-এর অনেক ছোট cell, 5 আর 6 gigahertz, site survey, প্রতি user-এর সীমা, আর ছোট lease সহ যথেষ্ট DHCP ঠিকানা।"],
        ["যাত্রীদের DHCP lease ছোট কেন?", "তাঁরা দু ঘণ্টা থাকেন। আট দিনের lease হলে ঠিকানা শিগগিরই ফুরোবে, যদিও মানুষগুলি কবেই চলে গেছেন।"],
        ["Wi-Fi ভরা থাকলেও board দ্রুত রাখবেন কীভাবে?", "আলাদা VLAN, এমন QoS যা board-এর traffic চিহ্ন দিয়ে আগে রাখে, আর guest Wi-Fi-র একটি সীমা দিয়ে।"],
        ["দুই যাত্রীর মাঝের traffic-এ access list কী দেখে না?", "তাঁরা একই VLAN-এ, তাই সে তা কখনও দেখেই না। Wireless controller-এ client isolation বা protected port ব্যবহার করুন।"]
      ]
    }
  };
}
