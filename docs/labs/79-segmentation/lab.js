{
  const F = ["Server0", "Core", "Laptop0", "PC0", "PC1", "link", "PC0.ip", "PC1.ip"], G = [...F, "Server0.ip", "Laptop0.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Network segmentation",
    goal: "Divide a company into rooms, and allow between the rooms only what is really needed.",
    example: "A hotel guest gets into their room and the lobby, but not into the kitchen or to the safe.",
    need: "The network of Lab 25, one server and one laptop",
    file: "79-segmentation.pkt", audio: true, z: .74,
    nodes: { Core: { x: 350, y: 106, kind: "switch" }, Server0: { x: 100, y: 106, kind: "server", ip: "192.168.30.100" }, Laptop0: { x: 600, y: 106, kind: "laptop", ip: "192.168.20.66" }, PC0: { x: 230, y: 190, ip: "192.168.10.10" }, PC1: { x: 470, y: 190, ip: "192.168.20.10" } },
    links: [["Server0", "Core"], ["Core", "Laptop0"], ["PC0", "Core"], ["PC1", "Core"]],
    idea: [
      { t: "Why do we need this?", say: "Many companies have a strong wall to the internet, but inside everything is open. If a single PC catches a virus, the virus runs to every other PC and to the servers in a few minutes. The wall outside does not help, because the enemy is already inside.", w: ["Strong wall outside", "Inside all open", "One virus reaches all"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 3.5 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 7 }] },
      { t: "The hotel", say: "Think of a hotel. A guest has a card for their own room. With this card they do not get into the kitchen, not into the office, and not into the room of another guest. The staff get into more rooms, but not everywhere. If a card is stolen, only one door is open.", w: ["Guests", "Staff", "Safe"],
        draw: [{ k: "house", x: 110, y: 220, t: 0, at: 2 }, { k: "house", x: 320, y: 220, t: 1, at: 11 }, { k: "part", x: 530, y: 230, w: 130, h: 90, t: 2, key: true, at: 7 }] },
      { t: "Segments", say: "In a network these rooms are called segments. We know them already: VLANs. But a VLAN alone is not enough. The big switch in the middle passes messages on between the VLANs. So every door also needs a rule: who may go where, and for what.", w: ["VLAN: the room", "Switch: the corridor", "Access list: the door"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 11.5 }] },
      { t: "As little as possible", say: "The most important idea is called least privilege: everybody gets only what they need for their work. First you ask: what does this group really need? You allow this. Everything else inside is forbidden. This sounds strict, but it saves the company when something goes wrong.", w: ["What do they need?", "Allow this", "Forbid the rest"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 7 }, { k: "row", x: 110, y: 200, t: 1, at: 10 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 11.5 }] },
      { t: "Our plan", say: "We make three rooms: staff, guests and servers. Guests may go nowhere inside. The staff may only open the website of the server. The server may only answer. At the end we also separate the guests from each other.", w: ["Three rooms", "Guests: nothing inside", "Staff: only the website", "Guest from guest"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, no: true, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, no: true, at: 11 }] }
    ],
    steps: [
      { t: "One switch, many people", img: "01-network", hi: [30, 196, 350, 296], show: F, do: ["Open the file of Lab 25 and save it under a new name.", "Add a server on Fa0/3 and a laptop on Fa0/4."], why: "PC0 belongs to the staff. PC1 and the laptop belong to guests. All of them hang on the same big switch." },
      { t: "Three rooms", img: "02-rooms", hi: C(221, 235), show: F, do: ["Multilayer Switch0, CLI."], cmd: "enable\nconf t\nhostname CORE\nvlan 10\nname STAFF\nvlan 20\nname GUESTS\nvlan 30\nname SERVERS\nint fa0/3\nswitchport mode access\nswitchport access vlan 30\nint fa0/4\nswitchport mode access\nswitchport access vlan 20\nint vlan 30\nip address 192.168.30.1 255.255.255.0\nend\nwrite\nshow vlan brief", why: "STAFF, GUESTS and SERVERS. VLAN 10 and 20 have had their gateway since Lab 25. For the servers we make a new one." },
      { t: "Addresses for the new ones", img: "03-server", hi: [636, 176, 432, 74], show: G, do: ["Server0: 192.168.30.100, mask 255.255.255.0, gateway 192.168.30.1", "Laptop0: 192.168.20.66, mask 255.255.255.0, gateway 192.168.20.1"], why: "The third number shows the room: 10 staff, 20 guests, 30 servers." },
      { t: "The guest walks everywhere", img: "04-before", hi: P(82, 285), show: G, do: ["Laptop0, Command Prompt."], cmd: "ping -n 2 192.168.10.10\nping -n 2 192.168.30.100\nping -n 2 192.168.20.10", why: "The guest reaches the PC of the staff, the server and the other guest. We have rooms, but all doors are open.",
        flow: [["Laptop0", "Core", "ICMP", "I am a guest. To the server, please.", "req", ["Laptop0", "Server0"]], ["Core", "Server0", "ICMP", "I pass everything on.", "req", ["Laptop0", "Server0"]]] },
      { t: "A rule for every door", img: "05-rules", hi: C(102, 270), show: G, do: ["Write three lists and hang each one on its room."], cmd: "conf t\nip access-list extended FROM-GUESTS\ndeny ip any 192.168.0.0 0.0.255.255\npermit ip any any\nexit\nip access-list extended FROM-STAFF\npermit tcp 192.168.10.0 0.0.0.255 host 192.168.30.100 eq 80\npermit icmp 192.168.10.0 0.0.0.255 host 192.168.30.100\ndeny ip any 192.168.0.0 0.0.255.255\npermit ip any any\nexit\nip access-list extended FROM-SERVERS\npermit tcp host 192.168.30.100 eq 80 192.168.10.0 0.0.0.255 established\npermit icmp host 192.168.30.100 192.168.10.0 0.0.0.255 echo-reply\ndeny ip any any\nexit\nint vlan 20\nip access-group FROM-GUESTS in\nint vlan 10\nip access-group FROM-STAFF in\nint vlan 30\nip access-group FROM-SERVERS in\nend\nwrite", why: "Guests: nothing inside, but later the internet. Staff: only the website and ping to the server. Server: only answers. Established and echo-reply mean exactly this: an answer to a question from before." },
      { t: "The guest stands at closed doors", img: "06-guest", hi: P(110, 222), show: G, do: ["Laptop0, the same three pings."], cmd: "ping -n 2 192.168.10.10\nping -n 2 192.168.30.100\nping -n 2 192.168.20.10", why: "Staff: refused. Server: refused. The switch itself answers, 192.168.20.1. Only the other guest still answers. We will see to that in a moment.",
        flow: [["Laptop0", "Core", "ICMP", "To the server, please.", "req", ["Laptop0", "Server0"]], ["Core", "Laptop0", "ICMP", "Guests may not go there.", "rep", ["192.168.20.1", "Laptop0"]]] },
      { t: "The staff get what they need", img: "07-staff", hi: P(82, 258), show: G, do: ["PC0, Command Prompt."], cmd: "ping -n 2 192.168.30.100\nping -n 2 192.168.20.10\nftp 192.168.30.100", why: "Ping to the server: yes. To the guests: no. FTP to the server: no, because nobody needs it. The same server, but only one door is open." },
      { t: "The website works", img: "08-web", hi: [416, 110, 660, 210], show: G, do: ["PC0, Desktop, Web Browser."], cmd: "http://192.168.30.100", why: "This is the work for which the staff need the server. It is allowed, so it works." },
      { t: "The server may only answer", img: "09-server-no", hi: P(111, 118), show: G, do: ["Server0, Desktop, Command Prompt."], cmd: "ping -n 2 192.168.10.10", why: "Refused. If somebody takes over the server, they do not get from there to the PCs of the staff. A server has no reason to start a talk with a PC.",
        flow: [["Server0", "Core", "ICMP", "I want to go to PC0.", "req", ["Server0", "PC0"]], ["Core", "Server0", "ICMP", "Nobody asked you. No.", "rep", ["192.168.30.1", "Server0"]]] },
      { t: "Guest from guest", img: "10-protected", hi: C(242, 263), show: G, do: ["Look at the counters, then protect the two guest ports."], cmd: "show access-lists\nconf t\nint range fa0/2 , fa0/4\nswitchport protected\nend\nwrite", why: "Two guests are in the same room. Their messages do not go through the door, so no list helps. Protected means: two protected ports may not talk to each other directly. Above you see how often every line was used." },
      { t: "Each one alone", img: "11-apart", hi: P(264, 299), show: G, do: ["Laptop0, ping the other guest again.", "Save the file."], cmd: "ping -n 2 192.168.20.10", why: "A moment ago it worked, now silence. Every guest is alone. Good hotels and cafés do it exactly like this in their Wi-Fi." }
    ],
    fix: [["The staff cannot open the website", "Look at FROM-SERVERS. Without the line with established the answer does not come back."], ["The guest still gets everywhere", "The list is not on the VLAN. Check show ip interface vlan 20."], ["Nothing works any more, not even the website", "The order counts. The permit lines must stand before the deny line."], ["The guests still reach each other", "switchport protected must be on both ports. One alone is not enough."]],
    quiz: ["The company buys cameras. They must only send their pictures to one recording server. How do you do it?", "An own VLAN for the cameras. In its list only one line: permit from the cameras to the recording server, on the port that they need. Everything else deny, also the internet. If a camera is hacked, it leads nowhere."],
    test: [
      { q: "Why is a strong wall to the internet not enough?", o: ["Because the enemy may already be inside", "Because it is too expensive", "Because it is too slow"], a: 0, w: "One PC with a virus is enough." },
      { q: "What does least privilege mean?", o: ["Everybody gets only what they need", "Nobody gets anything", "The boss gets everything"], a: 0, w: "If a card is stolen, only one door is open." },
      { q: "Is a VLAN alone enough on a multilayer switch?", o: ["Yes", "No, it passes messages on between the VLANs", "Only on Sundays"], a: 1, w: "You need a list at the door." },
      { q: "What does established do?", o: ["It lets only answers of an open talk through", "It makes a new VLAN", "It saves the file"], a: 0, w: "So the server can answer, but not begin." },
      { q: "How do you separate two guests in the same VLAN?", o: ["With switchport protected", "With a second list", "With a longer cable"], a: 0, w: "Their messages never reach the list." }
    ],
    ask: [
      ["What is lateral movement?", "After the first break-in the attacker moves from device to device inside the network, looking for passwords and data. Segmentation makes these steps difficult and visible."],
      ["What is the difference between segmentation and micro-segmentation?", "Segmentation separates groups, for example with VLANs and subnets. Micro-segmentation sets rules for single servers or applications, usually in software directly at the host or the virtual switch."],
      ["What does zero trust mean?", "Nobody is trusted only because they are inside the network. Every access is checked: who, with which device, to which application, and only as much as needed."],
      ["What is the weakness of established?", "It checks only the flags ACK and RST. Somebody can forge such a packet. A stateful firewall between the segments knows the real connections."],
      ["What is the difference between switchport protected and private VLANs?", "Protected ports work only within one switch. Private VLANs work across switches and know isolated, community and promiscuous ports."],
      ["How do you begin with segmentation in a grown network?", "First record which systems talk to each other, then form groups, first only log and do not block, and then close step by step. Begin with guests, cameras and the most important servers."]
    ],
    hi: {
      title: "Network segmentation", goal: "कंपनी को कमरों में बाँटें, और कमरों के बीच सिर्फ़ वही आने दें जो सच में चाहिए।",
      example: "होटल का मेहमान अपने कमरे और लॉबी में जा सकता है, रसोई या तिजोरी तक नहीं।", need: "Lab 25 का नेटवर्क, एक server और एक laptop",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "कई कंपनियों में internet की तरफ़ मज़बूत दीवार होती है, पर अंदर सब खुला रहता है। एक भी PC में virus आ जाए, तो वह कुछ मिनट में हर दूसरे PC और server तक पहुँच जाता है। बाहर की दीवार काम नहीं आती, क्योंकि दुश्मन पहले से अंदर है।", w: ["बाहर मज़बूत दीवार", "अंदर सब खुला", "एक virus सब तक"] },
        { t: "होटल", say: "एक होटल सोचिए। मेहमान के पास अपने कमरे का कार्ड है। उससे वह न रसोई में जा सकता है, न ऑफ़िस में, न दूसरे मेहमान के कमरे में। कर्मचारी ज़्यादा कमरों में जा सकते हैं, पर हर जगह नहीं। कार्ड चोरी हो जाए, तो सिर्फ़ एक दरवाज़ा खुलता है।", w: ["मेहमान", "कर्मचारी", "तिजोरी"] },
        { t: "Segment", say: "नेटवर्क में इन कमरों को segment कहते हैं। हम इन्हें पहले से जानते हैं: VLAN। पर अकेला VLAN काफ़ी नहीं। बीच का बड़ा switch, VLAN के बीच संदेश आगे भेजता है। इसलिए हर दरवाज़े को एक नियम भी चाहिए: कौन कहाँ जाए, और किस काम से।", w: ["VLAN: कमरा", "Switch: गलियारा", "Access list: दरवाज़ा"] },
        { t: "जितना कम हो सके", say: "सबसे ज़रूरी सोच least privilege कहलाती है: हर किसी को सिर्फ़ वही मिले जो काम के लिए चाहिए। पहले पूछें: इस समूह को सच में क्या चाहिए? उसकी इजाज़त दें। अंदर का बाक़ी सब मना। यह सख़्त लगता है, पर कुछ बिगड़ने पर यही कंपनी को बचाता है।", w: ["क्या चाहिए?", "उसकी इजाज़त दें", "बाक़ी मना करें"] },
        { t: "हमारी योजना", say: "हम तीन कमरे बनाते हैं: कर्मचारी, मेहमान और server। मेहमान अंदर कहीं नहीं जा सकते। कर्मचारी सिर्फ़ server की website खोल सकते हैं। Server सिर्फ़ जवाब दे सकता है। आख़िर में मेहमानों को एक-दूसरे से भी अलग करते हैं।", w: ["तीन कमरे", "मेहमान: अंदर कुछ नहीं", "कर्मचारी: सिर्फ़ website", "मेहमान से मेहमान अलग"] }
      ],
      steps: [
        { t: "एक switch, बहुत लोग", do: ["Lab 25 की फ़ाइल खोलें और नए नाम से सेव करें।", "Fa0/3 पर एक server और Fa0/4 पर एक laptop जोड़ें।"], why: "PC0 कर्मचारियों का है। PC1 और laptop मेहमानों के हैं। सब उसी बड़े switch पर हैं।" },
        { t: "तीन कमरे", do: ["Multilayer Switch0, CLI।"], why: "STAFF, GUESTS और SERVERS। VLAN 10 और 20 का gateway Lab 25 से है। Server के लिए हम नया बनाते हैं।" },
        { t: "नए लोगों के पते", do: ["Server0: 192.168.30.100, mask 255.255.255.0, gateway 192.168.30.1", "Laptop0: 192.168.20.66, mask 255.255.255.0, gateway 192.168.20.1"], why: "तीसरा नंबर कमरा बताता है: 10 कर्मचारी, 20 मेहमान, 30 server।" },
        { t: "मेहमान हर जगह घूमता है", do: ["Laptop0, Command Prompt।"], why: "मेहमान कर्मचारी के PC, server और दूसरे मेहमान, तीनों तक पहुँचता है। कमरे हैं, पर सब दरवाज़े खुले हैं।", say: ["मैं मेहमान हूँ। Server तक, कृपया।", "मैं सब आगे भेजता हूँ।"] },
        { t: "हर दरवाज़े का नियम", do: ["तीन सूचियाँ लिखें और हर एक को उसके कमरे पर लगाएँ।"], why: "मेहमान: अंदर कुछ नहीं, पर आगे चलकर internet। कर्मचारी: सिर्फ़ website और server को ping। Server: सिर्फ़ जवाब। Established और echo-reply का यही मतलब है: पहले पूछे गए सवाल का जवाब।" },
        { t: "मेहमान बंद दरवाज़ों पर", do: ["Laptop0, वही तीन ping।"], why: "कर्मचारी: मना। Server: मना। जवाब ख़ुद switch देता है, 192.168.20.1। सिर्फ़ दूसरा मेहमान अब भी जवाब देता है। उसे अभी देखते हैं।", say: ["Server तक, कृपया।", "मेहमान वहाँ नहीं जा सकते।"] },
        { t: "कर्मचारियों को ज़रूरत भर मिलता है", do: ["PC0, Command Prompt।"], why: "Server को ping: हाँ। मेहमानों को: नहीं। Server पर FTP: नहीं, क्योंकि किसी को उसकी ज़रूरत नहीं। वही server है, पर सिर्फ़ एक दरवाज़ा खुला है।" },
        { t: "Website चलती है", do: ["PC0, Desktop, Web Browser।"], why: "कर्मचारियों को server इसी काम के लिए चाहिए। इसकी इजाज़त है, इसलिए चलता है।" },
        { t: "Server सिर्फ़ जवाब दे सकता है", do: ["Server0, Desktop, Command Prompt।"], why: "मना। कोई server पर क़ब्ज़ा कर ले, तो भी वहाँ से कर्मचारियों के PC तक नहीं पहुँचता। Server के पास PC से बात शुरू करने की कोई वजह नहीं।", say: ["मुझे PC0 तक जाना है।", "आपसे किसी ने नहीं पूछा। नहीं।"] },
        { t: "मेहमान से मेहमान अलग", do: ["गिनती देखें, फिर दोनों मेहमान पोर्ट बचाएँ।"], why: "दो मेहमान एक ही कमरे में हैं। उनके संदेश दरवाज़े से नहीं गुज़रते, इसलिए कोई सूची काम नहीं आती। Protected का मतलब है: दो protected पोर्ट सीधे बात नहीं कर सकते। ऊपर दिखता है कि हर पंक्ति कितनी बार काम आई।" },
        { t: "हर कोई अकेला", do: ["Laptop0, दूसरे मेहमान को फिर ping करें।", "फ़ाइल सेव करें।"], why: "अभी चल रहा था, अब चुप्पी। हर मेहमान अकेला है। अच्छे होटल और कैफ़े अपने Wi-Fi में ठीक यही करते हैं।" }
      ],
      fix: [["कर्मचारी website नहीं खोल पाते", "FROM-SERVERS देखें। established वाली पंक्ति के बिना जवाब वापस नहीं आता।"], ["मेहमान अब भी हर जगह पहुँचता है", "सूची VLAN पर नहीं लगी। show ip interface vlan 20 देखें।"], ["कुछ नहीं चलता, website भी नहीं", "क्रम ज़रूरी है। permit वाली पंक्तियाँ deny से पहले होनी चाहिए।"], ["मेहमान अब भी एक-दूसरे तक पहुँचते हैं", "switchport protected दोनों पोर्ट पर चाहिए। एक पर काफ़ी नहीं।"]],
      quiz: ["कंपनी camera ख़रीदती है। उन्हें तस्वीरें सिर्फ़ एक recording server को भेजनी हैं। कैसे करेंगे?", "Camera के लिए अलग VLAN। उसकी सूची में सिर्फ़ एक permit: camera से recording server तक, ज़रूरी पोर्ट पर। बाक़ी सब deny, internet भी। कोई camera hack हो जाए, तो भी वह कहीं नहीं पहुँचाता।"],
      test: [
        { q: "Internet की तरफ़ मज़बूत दीवार काफ़ी क्यों नहीं?", o: ["क्योंकि दुश्मन पहले से अंदर हो सकता है", "क्योंकि वह महँगी है", "क्योंकि वह धीमी है"], w: "Virus वाला एक PC ही काफ़ी है।" },
        { q: "Least privilege का मतलब क्या है?", o: ["हर किसी को सिर्फ़ ज़रूरत भर", "किसी को कुछ नहीं", "मालिक को सब कुछ"], w: "कार्ड चोरी हो, तो सिर्फ़ एक दरवाज़ा खुलता है।" },
        { q: "Multilayer switch पर क्या अकेला VLAN काफ़ी है?", o: ["हाँ", "नहीं, वह VLAN के बीच संदेश भेजता है", "सिर्फ़ रविवार को"], w: "दरवाज़े पर सूची चाहिए।" },
        { q: "established क्या करता है?", o: ["सिर्फ़ चालू बातचीत के जवाब आने देता है", "नया VLAN बनाता है", "फ़ाइल सेव करता है"], w: "Server जवाब दे सकता है, शुरू नहीं कर सकता।" },
        { q: "एक ही VLAN के दो मेहमानों को कैसे अलग करते हैं?", o: ["switchport protected से", "दूसरी सूची से", "लंबी केबल से"], w: "उनके संदेश सूची तक पहुँचते ही नहीं।" }
      ],
      ask: [
        ["Lateral movement क्या है?", "पहली बार घुसने के बाद हमलावर नेटवर्क के अंदर एक डिवाइस से दूसरे तक जाता है, पासवर्ड और data ढूँढते हुए। Segmentation इन क़दमों को मुश्किल और दिखने लायक़ बनाता है।"],
        ["Segmentation और micro-segmentation में क्या फ़र्क़ है?", "Segmentation समूह अलग करता है, जैसे VLAN और subnet से। Micro-segmentation अकेले server या application के नियम रखता है, ज़्यादातर software में, सीधे host या virtual switch पर।"],
        ["Zero trust का मतलब क्या है?", "किसी पर सिर्फ़ इसलिए भरोसा नहीं कि वह नेटवर्क के अंदर है। हर access जाँचा जाता है: कौन, किस डिवाइस से, किस application तक, और सिर्फ़ ज़रूरत भर।"],
        ["established की कमज़ोरी क्या है?", "वह सिर्फ़ ACK और RST flag देखता है। कोई ऐसा नक़ली packet बना सकता है। Segment के बीच stateful firewall असली connection जानता है।"],
        ["switchport protected और private VLAN में क्या फ़र्क़ है?", "Protected पोर्ट सिर्फ़ एक switch के अंदर चलते हैं। Private VLAN कई switch पर चलते हैं और isolated, community और promiscuous पोर्ट जानते हैं।"],
        ["पुराने नेटवर्क में segmentation कैसे शुरू करते हैं?", "पहले लिखें कि कौन-सा सिस्टम किससे बात करता है, फिर समूह बनाएँ, पहले सिर्फ़ log करें, रोकें नहीं, फिर क़दम-क़दम पर बंद करें। मेहमान, camera और सबसे ज़रूरी server से शुरू करें।"]
      ]
    },
    bn: {
      title: "Network segmentation", goal: "কোম্পানিকে ঘরে ঘরে ভাগ করুন, আর ঘরগুলির মাঝে শুধু যা সত্যিই দরকার তা-ই যেতে দিন।",
      example: "হোটেলের অতিথি নিজের ঘর আর লবিতে যেতে পারেন, রান্নাঘর বা সিন্দুক পর্যন্ত নয়।", need: "Lab 25-এর নেটওয়ার্ক, একটি server আর একটি laptop",
      idea: [
        { t: "এটি কেন দরকার?", say: "অনেক কোম্পানির internet-এর দিকে শক্ত দেয়াল থাকে, কিন্তু ভেতরে সব খোলা। একটি PC-তেও virus এলে তা কয়েক মিনিটে অন্য সব PC আর server-এ পৌঁছে যায়। বাইরের দেয়াল কাজে লাগে না, কারণ শত্রু আগেই ভেতরে।", w: ["বাইরে শক্ত দেয়াল", "ভেতরে সব খোলা", "এক virus সবার কাছে"] },
        { t: "হোটেল", say: "একটি হোটেলের কথা ভাবুন। অতিথির কাছে নিজের ঘরের কার্ড আছে। তা দিয়ে তিনি রান্নাঘরে, অফিসে বা অন্য অতিথির ঘরে ঢুকতে পারেন না। কর্মীরা বেশি ঘরে যেতে পারেন, কিন্তু সব জায়গায় নয়। কার্ড চুরি গেলে মাত্র একটি দরজা খোলে।", w: ["অতিথি", "কর্মী", "সিন্দুক"] },
        { t: "Segment", say: "নেটওয়ার্কে এই ঘরগুলিকে বলে segment। এগুলি আমরা আগেই চিনি: VLAN। কিন্তু শুধু VLAN যথেষ্ট নয়। মাঝের বড় switch VLAN-গুলির মাঝে বার্তা এগিয়ে দেয়। তাই প্রতিটি দরজায় একটি নিয়মও চাই: কে কোথায় যাবে, আর কী কাজে।", w: ["VLAN: ঘর", "Switch: করিডোর", "Access list: দরজা"] },
        { t: "যত কম সম্ভব", say: "সবচেয়ে জরুরি ভাবনাটির নাম least privilege: প্রত্যেকে শুধু কাজের জন্য যা দরকার তা-ই পাবে। আগে জিজ্ঞেস করুন: এই দলের সত্যিই কী দরকার? সেটির অনুমতি দিন। ভেতরের বাকি সব মানা। এটি কড়া শোনায়, কিন্তু কিছু গোলমাল হলে এটিই কোম্পানিকে বাঁচায়।", w: ["কী দরকার?", "সেটির অনুমতি দিন", "বাকি মানা"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা তিনটি ঘর বানাই: কর্মী, অতিথি আর server। অতিথিরা ভেতরে কোথাও যেতে পারেন না। কর্মীরা শুধু server-এর website খুলতে পারেন। Server শুধু উত্তর দিতে পারে। শেষে অতিথিদেরও একে অন্যের থেকে আলাদা করি।", w: ["তিনটি ঘর", "অতিথি: ভেতরে কিছু না", "কর্মী: শুধু website", "অতিথি থেকে অতিথি আলাদা"] }
      ],
      steps: [
        { t: "একটি switch, অনেক লোক", do: ["Lab 25-এর ফাইল খুলে নতুন নামে সেভ করুন।", "Fa0/3-তে একটি server আর Fa0/4-এ একটি laptop যোগ করুন।"], why: "PC0 কর্মীদের। PC1 আর laptop অতিথিদের। সবাই একই বড় switch-এ।" },
        { t: "তিনটি ঘর", do: ["Multilayer Switch0, CLI।"], why: "STAFF, GUESTS আর SERVERS। VLAN 10 আর 20-র gateway Lab 25 থেকেই আছে। Server-এর জন্য আমরা নতুন বানাই।" },
        { t: "নতুনদের ঠিকানা", do: ["Server0: 192.168.30.100, mask 255.255.255.0, gateway 192.168.30.1", "Laptop0: 192.168.20.66, mask 255.255.255.0, gateway 192.168.20.1"], why: "তৃতীয় সংখ্যাটি ঘর বলে: 10 কর্মী, 20 অতিথি, 30 server।" },
        { t: "অতিথি সব জায়গায় ঘোরে", do: ["Laptop0, Command Prompt।"], why: "অতিথি কর্মীর PC, server আর অন্য অতিথি, তিনটিতেই পৌঁছায়। ঘর আছে, কিন্তু সব দরজা খোলা।", say: ["আমি অতিথি। Server-এ, দয়া করে।", "আমি সব এগিয়ে দিই।"] },
        { t: "প্রতিটি দরজার নিয়ম", do: ["তিনটি তালিকা লিখে প্রতিটি নিজের ঘরে লাগান।"], why: "অতিথি: ভেতরে কিছু নয়, তবে পরে internet। কর্মী: শুধু website আর server-এ ping। Server: শুধু উত্তর। Established আর echo-reply মানে ঠিক এটিই: আগের প্রশ্নের উত্তর।" },
        { t: "অতিথি বন্ধ দরজার সামনে", do: ["Laptop0, একই তিনটি ping।"], why: "কর্মী: মানা। Server: মানা। উত্তর দেয় switch নিজেই, 192.168.20.1। শুধু অন্য অতিথি এখনও উত্তর দেয়। সেটি একটু পরেই দেখছি।", say: ["Server-এ, দয়া করে।", "অতিথিরা ওখানে যেতে পারে না।"] },
        { t: "কর্মীরা যা দরকার তা পান", do: ["PC0, Command Prompt।"], why: "Server-এ ping: হ্যাঁ। অতিথিদের কাছে: না। Server-এ FTP: না, কারণ কারও তা লাগে না। একই server, কিন্তু মাত্র একটি দরজা খোলা।" },
        { t: "Website চলে", do: ["PC0, Desktop, Web Browser।"], why: "এই কাজের জন্যই কর্মীদের server লাগে। এর অনুমতি আছে, তাই চলে।" },
        { t: "Server শুধু উত্তর দিতে পারে", do: ["Server0, Desktop, Command Prompt।"], why: "মানা। কেউ server দখল করলেও সেখান থেকে কর্মীদের PC-তে পৌঁছায় না। Server-এর কোনো PC-র সঙ্গে কথা শুরু করার কারণ নেই।", say: ["আমি PC0-তে যেতে চাই।", "আপনাকে কেউ জিজ্ঞেস করেনি। না।"] },
        { t: "অতিথি থেকে অতিথি আলাদা", do: ["গণনা দেখুন, তারপর অতিথিদের দুটি পোর্ট সুরক্ষিত করুন।"], why: "দুই অতিথি একই ঘরে। তাঁদের বার্তা দরজা দিয়ে যায় না, তাই কোনো তালিকা কাজে লাগে না। Protected মানে: দুটি protected পোর্ট সরাসরি কথা বলতে পারে না। উপরে দেখা যায় প্রতিটি লাইন কতবার কাজে লেগেছে।" },
        { t: "প্রত্যেকে একা", do: ["Laptop0, অন্য অতিথিকে আবার ping করুন।", "ফাইল সেভ করুন।"], why: "একটু আগে চলছিল, এখন চুপ। প্রতিটি অতিথি একা। ভালো হোটেল আর ক্যাফে নিজের Wi-Fi-তে ঠিক এমনই করে।" }
      ],
      fix: [["কর্মীরা website খুলতে পারেন না", "FROM-SERVERS দেখুন। established সহ লাইনটি না থাকলে উত্তর ফেরে না।"], ["অতিথি এখনও সব জায়গায় পৌঁছায়", "তালিকা VLAN-এ লাগেনি। show ip interface vlan 20 দেখুন।"], ["কিছুই চলে না, website-ও নয়", "ক্রম জরুরি। permit লাইনগুলি deny-এর আগে থাকতে হবে।"], ["অতিথিরা এখনও একে অন্যের কাছে পৌঁছায়", "switchport protected দুটি পোর্টেই লাগবে। একটিতে যথেষ্ট নয়।"]],
      quiz: ["কোম্পানি camera কেনে। সেগুলি শুধু একটি recording server-এ ছবি পাঠাবে। কীভাবে করবেন?", "Camera-র জন্য আলাদা VLAN। তার তালিকায় শুধু একটি permit: camera থেকে recording server, দরকারি পোর্টে। বাকি সব deny, internet-ও। কোনো camera hack হলেও তা কোথাও নিয়ে যায় না।"],
      test: [
        { q: "Internet-এর দিকে শক্ত দেয়াল যথেষ্ট নয় কেন?", o: ["কারণ শত্রু আগেই ভেতরে থাকতে পারে", "কারণ এটি দামি", "কারণ এটি ধীর"], w: "Virus সহ একটি PC-ই যথেষ্ট।" },
        { q: "Least privilege মানে কী?", o: ["প্রত্যেকে শুধু যা দরকার তা পায়", "কেউ কিছু পায় না", "মালিক সব পান"], w: "কার্ড চুরি গেলে মাত্র একটি দরজা খোলে।" },
        { q: "Multilayer switch-এ শুধু VLAN কি যথেষ্ট?", o: ["হ্যাঁ", "না, এটি VLAN-এর মাঝে বার্তা পাঠায়", "শুধু রবিবারে"], w: "দরজায় একটি তালিকা চাই।" },
        { q: "established কী করে?", o: ["শুধু চলতি কথাবার্তার উত্তর যেতে দেয়", "নতুন VLAN বানায়", "ফাইল সেভ করে"], w: "Server উত্তর দিতে পারে, শুরু করতে পারে না।" },
        { q: "একই VLAN-এর দুই অতিথিকে আলাদা করবেন কীভাবে?", o: ["switchport protected দিয়ে", "দ্বিতীয় তালিকা দিয়ে", "লম্বা কেবল দিয়ে"], w: "তাঁদের বার্তা তালিকা পর্যন্ত পৌঁছায়ই না।" }
      ],
      ask: [
        ["Lateral movement কী?", "প্রথমবার ঢোকার পরে আক্রমণকারী নেটওয়ার্কের ভেতরে এক ডিভাইস থেকে অন্যটিতে যায়, পাসওয়ার্ড আর data খুঁজতে খুঁজতে। Segmentation এই ধাপগুলি কঠিন করে আর চোখে পড়ার মতো করে।"],
        ["Segmentation আর micro-segmentation-এর তফাত কী?", "Segmentation দল আলাদা করে, যেমন VLAN আর subnet দিয়ে। Micro-segmentation একেকটি server বা application-এর নিয়ম রাখে, সাধারণত software-এ, সরাসরি host বা virtual switch-এ।"],
        ["Zero trust মানে কী?", "কেউ নেটওয়ার্কের ভেতরে আছে বলেই তাকে বিশ্বাস করা হয় না। প্রতিটি access যাচাই হয়: কে, কোন ডিভাইসে, কোন application-এ, আর শুধু যতটুকু দরকার।"],
        ["established-এর দুর্বলতা কী?", "এটি শুধু ACK আর RST flag দেখে। কেউ এমন নকল packet বানাতে পারে। Segment-গুলির মাঝে stateful firewall আসল connection চেনে।"],
        ["switchport protected আর private VLAN-এর তফাত কী?", "Protected পোর্ট শুধু একটি switch-এর ভেতরে কাজ করে। Private VLAN অনেক switch জুড়ে চলে আর isolated, community ও promiscuous পোর্ট চেনে।"],
        ["পুরোনো নেটওয়ার্কে segmentation কীভাবে শুরু করবেন?", "আগে লিখুন কোন সিস্টেম কার সঙ্গে কথা বলে, তারপর দল বানান, প্রথমে শুধু log করুন, আটকাবেন না, তারপর ধাপে ধাপে বন্ধ করুন। অতিথি, camera আর সবচেয়ে জরুরি server দিয়ে শুরু করুন।"]
      ]
    }
  };
}
