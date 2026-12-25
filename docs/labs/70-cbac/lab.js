{
  const F = ["Laptop0", "Server1", "Switch1", "Router0", "Switch0", "PC0", "Server0", "link", "Laptop0.ip", "Server1.ip", "Router0.ip", "PC0.ip", "Server0.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  const W = (p, k, t, r, q) => p.slice(1).map((n, i) => [p[i], n, k, t[i], r, q]), OUT = ["PC0", "Switch0", "Router0", "Switch1", "Server1"], BACK = [...OUT].reverse(), IN = ["Laptop0", "Switch1", "Router0", "Switch0", "Server0"];
  window.LAB = {
    title: "CBAC firewall",
    goal: "Everything that we start ourselves may come back. Everything else stays outside.",
    example: "A doorman writes down who you called. This visitor may come in. All others stay outside.",
    need: "One 2811 router, two 2960 switches, one PC, one laptop, two servers",
    file: "70-cbac.pkt", audio: true, z: .74,
    nodes: { Laptop0: { x: 75, y: 108, kind: "laptop", ip: "203.0.113.66" }, Server1: { x: 75, y: 186, kind: "server", ip: "203.0.113.10" }, Switch1: { x: 215, y: 147, kind: "switch" }, Router0: { x: 350, y: 147, kind: "router", ip: "203.0.113.1 | 192.168.1.1" }, Switch0: { x: 485, y: 147, kind: "switch" }, PC0: { x: 625, y: 108, ip: "192.168.1.10" }, Server0: { x: 625, y: 186, kind: "server", ip: "192.168.1.100" } },
    links: [["Laptop0", "Switch1"], ["Server1", "Switch1"], ["Switch1", "Router0"], ["Router0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "With the lists of Lab 60 we can close the door to the internet completely. But then something silly happens. We ask a website for a page, and its answer stands before the closed door too. A wall alone keeps the enemies out, and also our own answers.", w: ["Close the door", "Enemies stay outside", "Our answers too"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 10 }] },
      { t: "The doorman with a notebook", say: "Think of a house with a doorman. You call the pizza service. The doorman writes in his notebook: flat ten is waiting for a pizza. When the driver comes, he looks into the notebook and lets the driver in. Another man comes and says: I also want to go to flat ten. He is not in the book, so he stays outside.", w: ["House", "Flat 10 waits for a pizza", "Not in the book"],
        draw: [{ k: "house", x: 510, y: 200, t: 0, z: 1.1, at: .3 }, { k: "row", x: 60, y: 110, t: 1, at: 5 }, { k: "row", x: 60, y: 250, t: 2, no: true, at: 17 }] },
      { t: "The notebook of the router", say: "On a router this is called CBAC. When a message goes out, the router writes down: who, to whom, and which kind of message. For exactly this answer it opens a small hole in the wall. A moment later the hole is closed again. A firewall that remembers like this is called stateful.", w: ["PC0", "Router", "PC0 asked Server1"],
        draw: [{ k: "pc", x: 120, y: 250, t: 0, at: .3 }, { k: "router", x: 320, y: 250, t: 1, at: .5 }, { k: "go", icon: "letter", x: 170, y: 250, x2: 530, y2: 250, at: 4 }, { k: "row", x: 190, y: 90, t: 2, at: 6 }] },
      { t: "Two parts belong together", say: "So we need two things. First the wall: a list on the outside port that forbids everything. Second the notebook: the command ip inspect on the inside port, where our messages come in. Without the wall the notebook is useless, and without the notebook the wall is too strong.", w: ["Wall: access-list, outside", "Notebook: ip inspect, inside", "Only together good"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "Our plan", say: "First everything is open, and a stranger reaches our server. Then we build the wall, and nothing works any more. Then comes the notebook, and we can go out again, but the stranger cannot come in. At the end we read the notebook while a message is on the way.", w: ["All open", "Only a wall: too much", "Wall and notebook", "Read the notebook"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 5 }, { k: "row", y: 239, t: 2, at: 8 }, { k: "row", y: 316, t: 3, at: 14 }] }
    ],
    steps: [
      { t: "Inside and outside", img: "01-network", hi: [50, 160, 290, 400], show: F, do: ["Build the network and give the addresses.", "Inside: PC0 192.168.1.10, Server0 192.168.1.100, gateway 192.168.1.1", "Outside: Laptop0 203.0.113.66, Server1 203.0.113.10, gateway 203.0.113.1"], cmd: "enable\nconf t\nhostname R1\nint fa0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\nint fa0/1\nip address 203.0.113.1 255.255.255.0\nno shutdown\nend\nwrite", why: "Below is our company, above is the internet. The laptop plays a stranger. We use this network again in the next labs." },
      { t: "Everything is open", img: "02-open", hi: P(111, 125), show: F, do: ["Laptop0, Command Prompt. Ping our server inside."], cmd: "ping 192.168.1.100", why: "The stranger reaches our server. A router passes everything on, it is not a wall.",
        flow: W(IN, "ICMP", ["Is a server there?", "Into the company, please.", "I pass everything on.", "A message from outside."], "req", ["Laptop0", "Server0"]) },
      { t: "We can go out too", img: "03-web", hi: [416, 110, 660, 210], show: F, do: ["PC0, Desktop, Web Browser."], cmd: "http://203.0.113.10", why: "The page of Server1 opens. This must still work at the end." },
      { t: "Build the wall", img: "04-wall", hi: C(233, 268), show: F, do: ["Router0, CLI. Forbid everything that comes in from outside."], cmd: "conf t\naccess-list 101 deny ip any any\nint fa0/1\nip access-group 101 in\nend\nwrite", why: "One line is enough: deny ip any any. In means: into the router, from the internet." },
      { t: "Too much of a good thing", img: "05-too-much", hi: P(111, 132), show: F, do: ["PC0, Command Prompt."], cmd: "ping 203.0.113.10", why: "Four times no answer. Our question goes out, Server1 answers, but the answer runs against our own wall.",
        flow: [...W(OUT, "ICMP", ["Are you there?", "Out to the internet.", "Going out is allowed.", "A question for you."], "req", ["PC0", "Server1"]), ...W(BACK.slice(0, 3), "ICMP", ["Yes, I am here!", "Here is the answer."], "rep", ["Server1", "PC0"])] },
      { t: "Give the router a notebook", img: "06-inspect", hi: C(165, 221), show: F, do: ["Make the rule WATCH and put it on the inside port."], cmd: "conf t\nip inspect name WATCH icmp\nip inspect name WATCH http\nip inspect name WATCH tcp\nip inspect name WATCH udp\nint fa0/0\nip inspect WATCH in\nend\nwrite\nshow ip inspect config", why: "Four kinds of messages are watched. We put it on Fa0/0, because there our messages come into the router. Below you read how long a line stays in the notebook: icmp 10 seconds, tcp 3600." },
      { t: "The website is back", img: "07-web-ok", hi: [416, 110, 660, 210], show: F, do: ["PC0, Web Browser, the same address."], cmd: "http://203.0.113.10", why: "The wall is still there. But the router knows that we asked for this page." },
      { t: "The ping too", img: "08-ping-ok", hi: P(111, 132), show: F, do: ["Send the ping again."], cmd: "ping 203.0.113.10", why: "Four of four.",
        flow: [...W(OUT, "ICMP", ["Are you there?", "Out to the internet.", "I write it down.", "A question for you."], "req", ["PC0", "Server1"]), ...W(BACK, "ICMP", ["Yes, I am here!", "Here is the answer.", "It is in my notebook. Come in.", "Your answer."], "rep", ["Server1", "PC0"])] },
      { t: "The stranger stays outside", img: "09-stopped", hi: P(209, 230), show: F, do: ["Laptop0, the same ping as at the start."], cmd: "ping 192.168.1.100", why: "Above are the answers from before, below: Destination host unreachable, from 203.0.113.1. The router itself refuses.",
        flow: [...W(IN.slice(0, 3), "ICMP", ["Is the server there?", "Into the company, please."], "req", ["Laptop0", "Server0"]), ...W(["Router0", "Switch1", "Laptop0"], "ICMP", ["Nobody asked for you.", "Not allowed."], "rep", ["Router0", "Laptop0", "unreachable"])] },
      { t: "Read the notebook", img: "10-memory", hi: C(291, 305), show: F, do: ["Start a long ping on PC0, and look at the router at once.", "Save the file."], cmd: "ping -n 25 203.0.113.10\nshow ip inspect sessions", why: "One line: 192.168.1.10 to 203.0.113.10, icmp, open. When the ping ends, the line disappears after 10 seconds." }
    ],
    fix: [["After the wall not even the web works, although ip inspect is there", "Look at the port: ip inspect WATCH in belongs on fa0/0, the inside. The list 101 belongs on fa0/1, the outside."], ["Ping works, but the website does not", "The line for http or tcp is missing. Look at show ip inspect config."], ["The stranger still gets in", "The list is not on the port, or on the wrong one. Check with show ip interface fa0/1."], ["show ip inspect sessions is empty", "The notebook contains only what is running now. Use a long ping with -n 25."]],
    quiz: ["The company now wants to offer its own website to the internet. PC0 did not ask for these visitors. What do you need?", "A line in list 101 before the deny: permit tcp any host with the public address, eq 80. The notebook helps only with answers. Visitors who start themselves need a door of their own, best in a DMZ, see Lab 73."],
    test: [
      { q: "What does stateful mean?", o: ["The firewall remembers who asked", "The firewall belongs to the state", "The firewall is switched off"], a: 0, w: "So it can recognise answers." },
      { q: "Where does ip inspect WATCH in belong here?", o: ["On the inside port", "On the laptop", "On the switch"], a: 0, w: "There our own messages come into the router." },
      { q: "What happens with only the wall?", o: ["Everything works", "Our answers do not come back", "The stranger gets in"], a: 1, w: "The list cannot tell an answer from an attack." },
      { q: "What does the router do for an answer?", o: ["It opens a small hole for a short time", "It deletes the wall", "It asks the PC"], a: 0, w: "Only for exactly this conversation." },
      { q: "Which command shows the notebook?", o: ["show vlan brief", "show ip inspect sessions", "show version"], a: 1, w: "It shows only what is running now." }
    ],
    ask: [
      ["What does CBAC stand for?", "Context-Based Access Control. It is the older stateful firewall in Cisco IOS, configured with ip inspect."],
      ["What is the difference between a packet filter and a stateful firewall?", "A packet filter looks at each packet alone. A stateful firewall keeps a table of connections and lets answers of known connections through."],
      ["Why is permit tcp any any established weaker than CBAC?", "It only checks whether the ACK or RST flag is set. Anybody can send such a packet. It also does not work for UDP and ICMP."],
      ["Why do you often inspect FTP separately?", "Active FTP opens a second connection back to the client on a new port. The firewall must read the FTP commands to know this port and open it for a moment."],
      ["What came after CBAC?", "The zone-based policy firewall. There the rules belong to pairs of zones and not to ports, and traffic between zones is forbidden by default."],
      ["What does show ip inspect sessions show for ICMP, which has no connection?", "A pseudo session. The router remembers the addresses and the kind of message for a short time, here 10 seconds."]
    ],
    hi: {
      title: "CBAC firewall", goal: "जो हम ख़ुद शुरू करें, उसका जवाब अंदर आए। बाक़ी सब बाहर रहे।",
      example: "दरबान लिख लेता है कि आपने किसे बुलाया। वह मेहमान अंदर आ सकता है। बाक़ी सब बाहर रहते हैं।", need: "एक 2811 router, दो 2960 switch, एक PC, एक laptop, दो server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 60 की सूचियों से हम internet का दरवाज़ा पूरी तरह बंद कर सकते हैं। पर तब एक अजीब बात होती है। हम किसी website से पन्ना माँगते हैं, और उसका जवाब भी बंद दरवाज़े के बाहर खड़ा रहता है। अकेली दीवार दुश्मन को रोकती है, और हमारे अपने जवाब भी।", w: ["दरवाज़ा बंद करें", "दुश्मन बाहर रहते हैं", "हमारे जवाब भी"] },
        { t: "कॉपी वाला दरबान", say: "एक घर सोचिए जिसमें दरबान है। आप पिज़्ज़ा मँगाते हैं। दरबान कॉपी में लिखता है: फ़्लैट दस पिज़्ज़ा का इंतज़ार कर रहा है। लाने वाला आता है, तो दरबान कॉपी देखकर उसे अंदर भेजता है। एक और आदमी कहता है: मुझे भी फ़्लैट दस जाना है। वह कॉपी में नहीं है, इसलिए बाहर रहता है।", w: ["घर", "फ़्लैट 10 को पिज़्ज़ा चाहिए", "कॉपी में नहीं है"] },
        { t: "Router की कॉपी", say: "Router पर इसे CBAC कहते हैं। कोई संदेश बाहर जाए, तो router लिखता है: किसने, किसको, और किस तरह का संदेश। ठीक उसी जवाब के लिए वह दीवार में एक छोटा छेद खोलता है। थोड़ी देर बाद छेद फिर बंद। जो firewall इस तरह याद रखे, उसे stateful कहते हैं।", w: ["PC0", "Router", "PC0 ने Server1 से पूछा"] },
        { t: "दो हिस्से साथ चलते हैं", say: "यानी हमें दो चीज़ें चाहिए। पहली, दीवार: बाहर वाले पोर्ट पर एक सूची जो सब मना करे। दूसरी, कॉपी: अंदर वाले पोर्ट पर command ip inspect, जहाँ हमारे संदेश आते हैं। दीवार के बिना कॉपी बेकार है, और कॉपी के बिना दीवार बहुत सख़्त।", w: ["दीवार: access-list, बाहर", "कॉपी: ip inspect, अंदर", "दोनों साथ हों, तभी अच्छा"] },
        { t: "हमारी योजना", say: "पहले सब खुला है, और अजनबी हमारे server तक पहुँचता है। फिर हम दीवार बनाते हैं, और कुछ भी नहीं चलता। फिर कॉपी आती है: हम बाहर जा सकते हैं, पर अजनबी अंदर नहीं आ सकता। आख़िर में संदेश चलते समय हम कॉपी पढ़ते हैं।", w: ["सब खुला", "सिर्फ़ दीवार: बहुत ज़्यादा", "दीवार और कॉपी", "कॉपी पढ़ें"] }
      ],
      steps: [
        { t: "अंदर और बाहर", do: ["नेटवर्क बनाएँ और पते दें।", "अंदर: PC0 192.168.1.10, Server0 192.168.1.100, gateway 192.168.1.1", "बाहर: Laptop0 203.0.113.66, Server1 203.0.113.10, gateway 203.0.113.1"], why: "नीचे हमारी कंपनी है, ऊपर internet। Laptop अजनबी बनता है। यही नेटवर्क अगले labs में भी काम आएगा।" },
        { t: "सब कुछ खुला है", do: ["Laptop0, Command Prompt। हमारे अंदर वाले server को ping करें।"], why: "अजनबी हमारे server तक पहुँच जाता है। Router सब आगे भेजता है, वह दीवार नहीं है।", say: ["क्या वहाँ कोई server है?", "कंपनी के अंदर, कृपया।", "मैं सब आगे भेजता हूँ।", "बाहर से एक संदेश।"] },
        { t: "हम भी बाहर जा सकते हैं", do: ["PC0, Desktop, Web Browser।"], why: "Server1 का पन्ना खुलता है। आख़िर में भी यह चलना चाहिए।" },
        { t: "दीवार बनाएँ", do: ["Router0, CLI। बाहर से आने वाला सब मना करें।"], why: "एक पंक्ति काफ़ी है: deny ip any any। In का मतलब है: internet से router के अंदर।" },
        { t: "ज़रूरत से ज़्यादा", do: ["PC0, Command Prompt।"], why: "चार बार कोई जवाब नहीं। हमारा सवाल बाहर जाता है, Server1 जवाब देता है, पर जवाब हमारी अपनी दीवार से टकराता है।", say: ["क्या आप वहाँ हैं?", "बाहर internet में।", "बाहर जाने की इजाज़त है।", "आपके लिए एक सवाल।", "हाँ, मैं यहाँ हूँ!", "यह रहा जवाब।"] },
        { t: "Router को कॉपी दें", do: ["WATCH नियम बनाएँ और उसे अंदर वाले पोर्ट पर लगाएँ।"], why: "चार तरह के संदेशों पर नज़र रहती है। हम इसे Fa0/0 पर लगाते हैं, क्योंकि हमारे संदेश वहीं से router में आते हैं। नीचे लिखा है कि पंक्ति कॉपी में कितनी देर रहती है: icmp 10 सेकंड, tcp 3600।" },
        { t: "Website वापस आ गई", do: ["PC0, Web Browser, वही पता।"], why: "दीवार अब भी है। पर router जानता है कि यह पन्ना हमने माँगा था।" },
        { t: "Ping भी चलता है", do: ["Ping फिर भेजें।"], why: "चार में से चार।", say: ["क्या आप वहाँ हैं?", "बाहर internet में।", "मैं लिख लेता हूँ।", "आपके लिए एक सवाल।", "हाँ, मैं यहाँ हूँ!", "यह रहा जवाब।", "यह मेरी कॉपी में है। आओ।", "आपका जवाब।"] },
        { t: "अजनबी बाहर रहता है", do: ["Laptop0, शुरू वाला ही ping।"], why: "ऊपर पहले वाले जवाब हैं, नीचे 203.0.113.1 से Destination host unreachable। Router ख़ुद मना करता है।", say: ["क्या server वहाँ है?", "कंपनी के अंदर, कृपया।", "आपको किसी ने नहीं बुलाया।", "इजाज़त नहीं है।"] },
        { t: "कॉपी पढ़ें", do: ["PC0 पर लंबा ping शुरू करें, और तुरंत router देखें।", "फ़ाइल सेव करें।"], why: "एक पंक्ति: 192.168.1.10 से 203.0.113.10, icmp, open। Ping ख़त्म होने के 10 सेकंड बाद पंक्ति चली जाती है।" }
      ],
      fix: [["ip inspect है, फिर भी दीवार के बाद web नहीं चलता", "पोर्ट देखें: ip inspect WATCH in, fa0/0 पर यानी अंदर लगता है। सूची 101, fa0/1 पर यानी बाहर।"], ["Ping चलता है, पर website नहीं", "http या tcp वाली पंक्ति नहीं है। show ip inspect config देखें।"], ["अजनबी अब भी अंदर आता है", "सूची पोर्ट पर नहीं लगी, या ग़लत पोर्ट पर है। show ip interface fa0/1 से जाँचें।"], ["show ip inspect sessions ख़ाली है", "कॉपी में सिर्फ़ वही है जो अभी चल रहा है। -n 25 वाला लंबा ping लें।"]],
      quiz: ["कंपनी अब internet को अपनी website दिखाना चाहती है। इन मेहमानों को PC0 ने नहीं बुलाया। क्या चाहिए?", "सूची 101 में deny से पहले एक पंक्ति: permit tcp any host, public पता, eq 80। कॉपी सिर्फ़ जवाबों में मदद करती है। जो ख़ुद आते हैं, उन्हें अपना दरवाज़ा चाहिए, सबसे अच्छा DMZ में, Lab 73 देखें।"],
      test: [
        { q: "Stateful का मतलब क्या है?", o: ["Firewall याद रखता है कि किसने पूछा", "Firewall सरकार का है", "Firewall बंद है"], w: "इसलिए वह जवाब पहचान लेता है।" },
        { q: "यहाँ ip inspect WATCH in कहाँ लगता है?", o: ["अंदर वाले पोर्ट पर", "Laptop पर", "Switch पर"], w: "वहीं से हमारे संदेश router में आते हैं।" },
        { q: "सिर्फ़ दीवार हो, तो क्या होता है?", o: ["सब चलता है", "हमारे जवाब वापस नहीं आते", "अजनबी अंदर आता है"], w: "सूची जवाब और हमले में फ़र्क़ नहीं कर सकती।" },
        { q: "जवाब के लिए router क्या करता है?", o: ["थोड़ी देर के लिए छोटा छेद खोलता है", "दीवार मिटा देता है", "PC से पूछता है"], w: "सिर्फ़ ठीक उसी बातचीत के लिए।" },
        { q: "कौन-सा command कॉपी दिखाता है?", o: ["show vlan brief", "show ip inspect sessions", "show version"], w: "वह सिर्फ़ वही दिखाता है जो अभी चल रहा है।" }
      ],
      ask: [
        ["CBAC का पूरा नाम क्या है?", "Context-Based Access Control। यह Cisco IOS का पुराना stateful firewall है, जो ip inspect से बनता है।"],
        ["Packet filter और stateful firewall में क्या फ़र्क़ है?", "Packet filter हर packet को अकेला देखता है। Stateful firewall connections की सूची रखता है और जाने-पहचाने connection के जवाब आने देता है।"],
        ["permit tcp any any established, CBAC से कमज़ोर क्यों है?", "वह सिर्फ़ देखता है कि ACK या RST flag लगा है। ऐसा packet कोई भी भेज सकता है। और UDP और ICMP में यह काम भी नहीं करता।"],
        ["FTP को अक्सर अलग से inspect क्यों करते हैं?", "Active FTP नए port पर client की तरफ़ दूसरा connection खोलता है। Firewall को FTP commands पढ़ने पड़ते हैं, तभी वह उस port को थोड़ी देर खोल सकता है।"],
        ["CBAC के बाद क्या आया?", "Zone-based policy firewall। उसमें नियम पोर्ट के नहीं, zone की जोड़ी के होते हैं, और zone के बीच सब पहले से मना है।"],
        ["ICMP में connection नहीं होता, तो show ip inspect sessions क्या दिखाता है?", "एक नक़ली session। Router पते और संदेश का प्रकार थोड़ी देर याद रखता है, यहाँ 10 सेकंड।"]
      ]
    },
    bn: {
      title: "CBAC firewall", goal: "আমরা নিজে যা শুরু করি তার উত্তর ভেতরে আসুক। বাকি সব বাইরে থাকুক।",
      example: "দারোয়ান লিখে রাখে আপনি কাকে ডেকেছেন। সেই অতিথি ভেতরে আসতে পারেন। বাকি সবাই বাইরে থাকেন।", need: "একটি 2811 router, দুটি 2960 switch, একটি PC, একটি laptop, দুটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 60-এর তালিকা দিয়ে আমরা internet-এর দরজা পুরো বন্ধ করতে পারি। কিন্তু তখন একটি অদ্ভুত ব্যাপার হয়। আমরা কোনো website-এর কাছে পাতা চাই, আর তার উত্তরও বন্ধ দরজার বাইরে দাঁড়িয়ে থাকে। শুধু দেয়াল শত্রুকে আটকায়, আর আমাদের নিজের উত্তরকেও।", w: ["দরজা বন্ধ করুন", "শত্রু বাইরে থাকে", "আমাদের উত্তরও"] },
        { t: "খাতা হাতে দারোয়ান", say: "একটি বাড়ির কথা ভাবুন, সেখানে দারোয়ান আছে। আপনি পিৎজা আনতে বলেন। দারোয়ান খাতায় লেখে: দশ নম্বর ফ্ল্যাট পিৎজার অপেক্ষায়। ডেলিভারির লোক এলে সে খাতা দেখে তাকে ঢুকতে দেয়। আরেকজন বলে: আমিও দশ নম্বরে যাব। সে খাতায় নেই, তাই বাইরে থাকে।", w: ["বাড়ি", "ফ্ল্যাট 10 পিৎজা চায়", "খাতায় নেই"] },
        { t: "Router-এর খাতা", say: "Router-এ এর নাম CBAC। কোনো বার্তা বাইরে গেলে router লিখে রাখে: কে, কাকে, আর কী ধরনের বার্তা। ঠিক সেই উত্তরের জন্য সে দেয়ালে একটি ছোট ফাঁক খোলে। একটু পরে ফাঁক আবার বন্ধ। যে firewall এভাবে মনে রাখে, তাকে বলে stateful।", w: ["PC0", "Router", "PC0 জিজ্ঞেস করেছে Server1-কে"] },
        { t: "দুটি অংশ একসঙ্গে", say: "তাই আমাদের দুটি জিনিস দরকার। প্রথম, দেয়াল: বাইরের পোর্টে একটি তালিকা যা সব মানা করে। দ্বিতীয়, খাতা: ভেতরের পোর্টে command ip inspect, যেখানে আমাদের বার্তা আসে। দেয়াল ছাড়া খাতা অর্থহীন, আর খাতা ছাড়া দেয়াল বেশি কড়া।", w: ["দেয়াল: access-list, বাইরে", "খাতা: ip inspect, ভেতরে", "একসঙ্গে তবেই ভালো"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে সব খোলা, আর অচেনা লোক আমাদের server পর্যন্ত পৌঁছায়। তারপর দেয়াল বানাই, আর কিছুই চলে না। তারপর আসে খাতা: আমরা আবার বাইরে যেতে পারি, কিন্তু অচেনা লোক ঢুকতে পারে না। শেষে বার্তা চলার সময় খাতাটি পড়ি।", w: ["সব খোলা", "শুধু দেয়াল: বেশি কড়া", "দেয়াল আর খাতা", "খাতা পড়ি"] }
      ],
      steps: [
        { t: "ভেতর আর বাইরে", do: ["নেটওয়ার্ক বানিয়ে ঠিকানা দিন।", "ভেতরে: PC0 192.168.1.10, Server0 192.168.1.100, gateway 192.168.1.1", "বাইরে: Laptop0 203.0.113.66, Server1 203.0.113.10, gateway 203.0.113.1"], why: "নিচে আমাদের কোম্পানি, উপরে internet। Laptop অচেনা লোকের অভিনয় করে। পরের lab-গুলিতেও এই নেটওয়ার্ক কাজে লাগবে।" },
        { t: "সব খোলা", do: ["Laptop0, Command Prompt। আমাদের ভেতরের server-কে ping করুন।"], why: "অচেনা লোক আমাদের server-এ পৌঁছে যায়। Router সবকিছু এগিয়ে দেয়, সে দেয়াল নয়।", say: ["ওখানে কি কোনো server আছে?", "কোম্পানির ভেতরে, দয়া করে।", "আমি সব এগিয়ে দিই।", "বাইরে থেকে একটি বার্তা।"] },
        { t: "আমরাও বাইরে যেতে পারি", do: ["PC0, Desktop, Web Browser।"], why: "Server1-এর পাতা খোলে। শেষেও এটি চলতে হবে।" },
        { t: "দেয়াল বানান", do: ["Router0, CLI। বাইরে থেকে যা আসে সব মানা করুন।"], why: "একটি লাইনই যথেষ্ট: deny ip any any। In মানে: internet থেকে router-এর ভেতরে।" },
        { t: "দরকারের চেয়ে বেশি", do: ["PC0, Command Prompt।"], why: "চারবারই উত্তর নেই। আমাদের প্রশ্ন বাইরে যায়, Server1 উত্তর দেয়, কিন্তু উত্তরটি আমাদের নিজের দেয়ালে ধাক্কা খায়।", say: ["আপনি কি আছেন?", "বাইরে internet-এ।", "বাইরে যাওয়ার অনুমতি আছে।", "আপনার জন্য একটি প্রশ্ন।", "হ্যাঁ, আমি আছি!", "এই নিন উত্তর।"] },
        { t: "Router-কে খাতা দিন", do: ["WATCH নিয়ম বানিয়ে ভেতরের পোর্টে লাগান।"], why: "চার ধরনের বার্তার উপর নজর থাকে। আমরা এটি Fa0/0-তে লাগাই, কারণ আমাদের বার্তা সেখান দিয়েই router-এ আসে। নিচে লেখা আছে একটি লাইন খাতায় কতক্ষণ থাকে: icmp 10 সেকেন্ড, tcp 3600।" },
        { t: "Website ফিরে এসেছে", do: ["PC0, Web Browser, একই ঠিকানা।"], why: "দেয়াল এখনও আছে। কিন্তু router জানে যে এই পাতা আমরাই চেয়েছি।" },
        { t: "Ping-ও চলে", do: ["Ping আবার পাঠান।"], why: "চারটির চারটিই।", say: ["আপনি কি আছেন?", "বাইরে internet-এ।", "আমি লিখে রাখি।", "আপনার জন্য একটি প্রশ্ন।", "হ্যাঁ, আমি আছি!", "এই নিন উত্তর।", "এটি আমার খাতায় আছে। এসো।", "আপনার উত্তর।"] },
        { t: "অচেনা লোক বাইরে থাকে", do: ["Laptop0, শুরুর সেই একই ping।"], why: "উপরে আগের উত্তর, নিচে 203.0.113.1 থেকে Destination host unreachable। Router নিজেই মানা করছে।", say: ["Server কি আছে?", "কোম্পানির ভেতরে, দয়া করে।", "আপনাকে কেউ ডাকেনি।", "অনুমতি নেই।"] },
        { t: "খাতা পড়ুন", do: ["PC0-তে একটি লম্বা ping শুরু করে সঙ্গে সঙ্গে router দেখুন।", "ফাইল সেভ করুন।"], why: "একটি লাইন: 192.168.1.10 থেকে 203.0.113.10, icmp, open। Ping শেষ হওয়ার 10 সেকেন্ড পরে লাইনটি মুছে যায়।" }
      ],
      fix: [["ip inspect আছে, তবু দেয়ালের পরে web চলে না", "পোর্ট দেখুন: ip inspect WATCH in থাকবে fa0/0-তে, মানে ভেতরে। তালিকা 101 থাকবে fa0/1-এ, মানে বাইরে।"], ["Ping চলে, কিন্তু website চলে না", "http বা tcp-র লাইন নেই। show ip inspect config দেখুন।"], ["অচেনা লোক এখনও ঢোকে", "তালিকা পোর্টে লাগেনি, বা ভুল পোর্টে আছে। show ip interface fa0/1 দিয়ে দেখুন।"], ["show ip inspect sessions খালি", "খাতায় শুধু এখন যা চলছে তাই থাকে। -n 25 দিয়ে লম্বা ping নিন।"]],
      quiz: ["কোম্পানি এখন internet-কে নিজের website দেখাতে চায়। এই অতিথিদের PC0 ডাকেনি। কী দরকার?", "তালিকা 101-এ deny-এর আগে একটি লাইন: permit tcp any host, public ঠিকানা, eq 80। খাতা শুধু উত্তরের বেলায় সাহায্য করে। যারা নিজে থেকে আসে তাদের আলাদা দরজা চাই, সবচেয়ে ভালো DMZ-তে, Lab 73 দেখুন।"],
      test: [
        { q: "Stateful মানে কী?", o: ["Firewall মনে রাখে কে জিজ্ঞেস করেছে", "Firewall সরকারের", "Firewall বন্ধ"], w: "তাই সে উত্তর চিনতে পারে।" },
        { q: "এখানে ip inspect WATCH in কোথায় লাগে?", o: ["ভেতরের পোর্টে", "Laptop-এ", "Switch-এ"], w: "সেখান দিয়েই আমাদের বার্তা router-এ আসে।" },
        { q: "শুধু দেয়াল থাকলে কী হয়?", o: ["সব চলে", "আমাদের উত্তর ফেরে না", "অচেনা লোক ঢোকে"], w: "তালিকা উত্তর আর আক্রমণের তফাত বোঝে না।" },
        { q: "উত্তরের জন্য router কী করে?", o: ["অল্প সময়ের জন্য ছোট ফাঁক খোলে", "দেয়াল মুছে দেয়", "PC-কে জিজ্ঞেস করে"], w: "শুধু ঠিক সেই কথাবার্তার জন্য।" },
        { q: "কোন command খাতা দেখায়?", o: ["show vlan brief", "show ip inspect sessions", "show version"], w: "এটি শুধু এখন যা চলছে তাই দেখায়।" }
      ],
      ask: [
        ["CBAC-এর পুরো নাম কী?", "Context-Based Access Control। এটি Cisco IOS-এর পুরোনো stateful firewall, ip inspect দিয়ে বানানো হয়।"],
        ["Packet filter আর stateful firewall-এর তফাত কী?", "Packet filter প্রতিটি packet আলাদা দেখে। Stateful firewall connection-এর তালিকা রাখে আর চেনা connection-এর উত্তর আসতে দেয়।"],
        ["permit tcp any any established কেন CBAC-এর চেয়ে দুর্বল?", "এটি শুধু দেখে ACK বা RST flag আছে কি না। এমন packet যে কেউ পাঠাতে পারে। আর UDP ও ICMP-তে এটি কাজও করে না।"],
        ["FTP প্রায়ই আলাদা করে inspect করা হয় কেন?", "Active FTP নতুন port-এ client-এর দিকে দ্বিতীয় connection খোলে। সেই port জানতে আর একটু সময়ের জন্য খুলতে firewall-কে FTP command পড়তে হয়।"],
        ["CBAC-এর পরে কী এসেছে?", "Zone-based policy firewall। সেখানে নিয়ম পোর্টের নয়, zone-এর জোড়ার, আর zone-এর মাঝে সব আগে থেকেই মানা।"],
        ["ICMP-তে connection নেই, তাহলে show ip inspect sessions কী দেখায়?", "একটি কৃত্রিম session। Router ঠিকানা আর বার্তার ধরন অল্প সময় মনে রাখে, এখানে 10 সেকেন্ড।"]
      ]
    }
  };
}
