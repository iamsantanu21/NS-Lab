{
  const F = ["Laptop0", "Server1", "Switch1", "ASA0", "Switch0", "PC0", "Server0", "link", "Laptop0.ip", "Server1.ip", "ASA0.ip", "PC0.ip", "Server0.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20], WEB = [416, 110, 660, 210];
  const W = (p, k, t, r, q) => p.slice(1).map((n, i) => [p[i], n, k, t[i], r, i < 2 || q.length < 4 ? q.slice(0, 2) : [q[2], q[3]]]), OUT = ["PC0", "Switch0", "ASA0", "Switch1", "Server1"], BACK = [...OUT].reverse(), IN = ["Laptop0", "Switch1", "ASA0", "Switch0", "Server0"];
  window.LAB = {
    title: "ASA firewall with NAT",
    goal: "Set up a real firewall box, so that the company goes out and nobody comes in.",
    example: "In a castle everybody may walk down from the tower to the village. Up to the tower you come only with permission.",
    need: "The network of Lab 70, but with an ASA 5506-X instead of the router",
    file: "72-asa.pkt", audio: true, z: .74,
    nodes: { Laptop0: { x: 75, y: 108, kind: "laptop", ip: "203.0.113.66" }, Server1: { x: 75, y: 186, kind: "server", ip: "203.0.113.10" }, Switch1: { x: 215, y: 147, kind: "switch" }, ASA0: { x: 350, y: 147, kind: "router", ip: "203.0.113.1 | 192.168.1.1" }, Switch0: { x: 485, y: 147, kind: "switch" }, PC0: { x: 625, y: 108, ip: "192.168.1.10" }, Server0: { x: 625, y: 186, kind: "server", ip: "192.168.1.100" } },
    links: [["Laptop0", "Switch1"], ["Server1", "Switch1"], ["Switch1", "ASA0"], ["ASA0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "A router was made to pass messages on. We taught it to say no, with lists, notebooks and zones. A firewall box is the opposite. It says no first, and lets through only what we allow. Companies put such a box between their network and the internet. From Cisco it is called ASA.", w: ["Router: passes on", "Firewall: says no first", "Cisco ASA"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 17 }] },
      { t: "The castle on the hill", say: "Think of a castle on a hill. High up is the tower with the treasure. Down below is the village, where everybody walks around. Whoever comes from the tower may go down at any time. But whoever wants to go up from the village is stopped at the gate, unless there is a written permission.", w: ["Tower: 100", "Village: 0", "Up only with permission"],
        draw: [{ k: "house", x: 500, y: 130, t: 0, at: 2 }, { k: "house", x: 130, y: 280, t: 1, at: 5 }, { k: "line", x: 200, y: 260, x2: 430, y2: 160, at: 8 }, { k: "text", x: 320, y: 340, t: 2, at: 14 }] },
      { t: "Security levels", say: "The ASA works with exactly this picture. Every port gets a name and a height, the security level, from zero to one hundred. The internet gets zero, the company one hundred. From high to low is allowed, from low to high is forbidden. You get this with only a few lines.", w: ["inside", "outside", "100", "0"],
        draw: [{ k: "part", x: 480, y: 130, w: 200, h: 80, t: 0, key: true, at: 4 }, { k: "part", x: 160, y: 270, w: 200, h: 80, t: 1, at: 4.5 }, { k: "text", x: 480, y: 200, t: 2, at: 9 }, { k: "text", x: 160, y: 340, t: 3, at: 7.5 }] },
      { t: "Two more jobs", say: "The ASA does two more things. NAT gives all inside computers one public address, as we did in Lab 43. And inspection is the notebook from Lab 70: the ASA writes down who asked, so that the answer may come back up the hill.", w: ["NAT: one public address", "Inspection: the notebook", "Answers may come back"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "Our plan", say: "We give the two ports a name, a height and an address. Then comes NAT. The first test fails, because the notebook does not know our messages yet. We add them, and everything works. At the end the stranger tries to get in.", w: ["Names and levels", "NAT", "Inspection", "The stranger tries"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, no: true, at: 12 }] }
    ],
    steps: [
      { t: "The ASA instead of the router", img: "01-network", hi: [50, 160, 290, 400], show: F, do: ["Take the network of Lab 70 and delete the router.", "Place an ASA 5506-X (Network Devices, Security).", "G1/1 to Switch1 (outside), G1/2 to Switch0 (inside)."], why: "The addresses stay the same. So the PCs do not notice that another box stands in the middle. The picture shows the finished network. At the start both cables are red." },
      { t: "Name, height, address", img: "02-names", hi: C(67, 158), show: F, do: ["Open the ASA, CLI. The password after enable is empty, just press Enter."], cmd: "enable\nconf t\nhostname ASA\nint g1/1\nnameif outside\nsecurity-level 0\nip address 203.0.113.1 255.255.255.0\nno shutdown\nint g1/2\nnameif inside\nsecurity-level 100\nip address 192.168.1.1 255.255.255.0\nno shutdown\nend\nshow interface ip brief", why: "Nameif gives the port a name. Without a name a port of the ASA does nothing. Later we write only the names outside and inside, not the port numbers." },
      { t: "One public address for all", img: "03-nat", hi: C(179, 207), show: F, do: ["Set NAT for the whole inside network."], cmd: "conf t\nobject network INSIDE-NET\nsubnet 192.168.1.0 255.255.255.0\nnat (inside,outside) dynamic interface\nend\nwrite memory\nshow run nat", why: "The object is a name for our network. The line below says: on the way from inside to outside, everybody gets the address of the outside port." },
      { t: "The first test fails", img: "04-dropped", hi: P(111, 132), show: F, do: ["PC0, Command Prompt."], cmd: "ping 203.0.113.10", why: "The question goes out, but the answer comes from below, from level 0. The ASA has not written anything into the notebook for ping, so it throws the answer away.",
        flow: [...W(OUT, "ICMP", ["Are you there?", "Out, please.", "Downhill is allowed. New address.", "A question from 203.0.113.1."], "req", ["PC0", "Server1", "203.0.113.1", "Server1"]), ...W(BACK.slice(0, 3), "ICMP", ["Yes, I am here!", "From outside to inside."], "rep", ["Server1", "203.0.113.1"])] },
      { t: "The website fails too", img: "05-timeout", hi: [416, 110, 660, 64], show: F, do: ["PC0, Web Browser."], cmd: "http://203.0.113.10", why: "Request Timeout. A real ASA remembers TCP by itself, so there the website would already work. In Packet Tracer we have to name http too." },
      { t: "Fill the notebook", img: "06-inspect", hi: C(151, 186), show: F, do: ["Add icmp and http to the ready-made list global_policy."], cmd: "conf t\npolicy-map global_policy\nclass inspection_default\ninspect icmp\ninspect http\nend\nwrite memory\nshow run policy-map", why: "The ASA brings this list from the factory. dns, ftp and tftp are already in it. We only add our two lines." },
      { t: "Read the list again", img: "07-again", hi: C(242, 263), show: F, do: ["Take the policy off and put it on again."], cmd: "conf t\nno service-policy global_policy global\nservice-policy global_policy global\nend\nwrite memory", why: "Packet Tracer reads the list only when it is put on. Without these two lines our change does nothing. A real ASA does not need this." },
      { t: "The website opens", img: "08-web", hi: WEB, show: F, do: ["PC0, Web Browser, the same address."], cmd: "http://203.0.113.10", why: "Now the answer finds its line in the notebook." },
      { t: "The ping too", img: "09-ping", hi: P(264, 285), show: F, do: ["Send the ping again."], cmd: "ping 203.0.113.10", why: "Above you see the two failed tries, below four answers.",
        flow: [...W(OUT, "ICMP", ["Are you there?", "Out, please.", "New address, and I write it down.", "A question from 203.0.113.1."], "req", ["PC0", "Server1", "203.0.113.1", "Server1"]), ...W(BACK, "ICMP", ["Yes, I am here!", "Answer for 203.0.113.1.", "I know this. It belongs to PC0.", "Your answer."], "rep", ["Server1", "203.0.113.1", "Server1", "PC0"])] },
      { t: "Read the NAT table", img: "10-xlate", hi: C(144, 256), show: F, do: ["Look at the ASA."], cmd: "show nat\nshow xlate", why: "PAT from inside 192.168.1.10 to outside 203.0.113.1. Outside nobody sees the real address of PC0. The different port numbers keep the talks apart." },
      { t: "The stranger tries", img: "11-stopped", hi: P(111, 132), show: F, do: ["Laptop0, Command Prompt.", "Then save the file."], cmd: "ping 192.168.1.100", why: "Nothing. We did not write any rule against the laptop. From 0 to 100 is uphill, and uphill is closed.",
        flow: W(IN.slice(0, 3), "ICMP", ["Is a server there?", "From outside to inside: uphill. No."], "req", ["Laptop0", "Server0"]) }
    ],
    fix: [["The ASA asks for a password after enable", "It is empty. Press only Enter."], ["The cables stay red", "On the ASA every port is off at first. Type no shutdown on G1/1 and G1/2."], ["Everything is typed, but the ping still fails", "Take the service-policy off and put it on again, as in step 7. Then wait a moment and try again."], ["show nameif or show conn is an invalid command", "Packet Tracer does not know them. Use show interface ip brief and show xlate."]],
    quiz: ["You add a third port with the name guests and the level 10. Who can start a talk with whom?", "Inside with 100 can go to guests and to outside. Guests with 10 can go only to outside with 0. Guests cannot go to inside, because 10 to 100 is uphill."],
    test: [
      { q: "Which security level does the internet get?", o: ["0", "50", "100"], a: 0, w: "It is the lowest place, the village." },
      { q: "What is allowed without a rule?", o: ["From low to high", "From high to low", "Nothing at all"], a: 1, w: "Downhill is allowed." },
      { q: "What does nameif do?", o: ["It gives the port a name", "It gives the PC a name", "It deletes NAT"], a: 0, w: "Without a name the port does nothing." },
      { q: "Why did the first ping fail?", o: ["The question did not go out", "The answer was not in the notebook", "The server was off"], a: 1, w: "inspect icmp was missing." },
      { q: "Which address does Server1 see?", o: ["192.168.1.10", "203.0.113.1", "192.168.1.1"], a: 1, w: "NAT changes the address on the way out." }
    ],
    ask: [
      ["What is a security level?", "A number from 0 to 100 on every named interface of an ASA. Traffic from a higher to a lower level is allowed by default, from a lower to a higher level it is denied without an access list."],
      ["Can two interfaces with the same level talk to each other?", "Not by default. You need the command same-security-traffic permit inter-interface."],
      ["Why does ping through a new ASA fail, although TCP works?", "The ASA keeps state for TCP and UDP by itself. ICMP is only tracked if you add inspect icmp to the global policy, or allow the echo reply with an access list."],
      ["What is the difference between object NAT and twice NAT?", "Object NAT, also called auto NAT, stands inside a network object and looks only at one address. Twice NAT, or manual NAT, can look at source and destination together and is checked first."],
      ["What does show xlate show?", "The current translations: inside address and port, outside address and port, and the flags, for example i for dynamic and r for portmap."],
      ["Is the ASA still used?", "Yes, in many companies. Newer devices run Firepower Threat Defense, which adds application control, IPS and URL filters to the ASA functions."]
    ],
    hi: {
      title: "NAT के साथ ASA firewall", goal: "असली firewall डिब्बा लगाएँ, ताकि कंपनी बाहर जा सके और कोई अंदर न आए।",
      example: "क़िले में मीनार से नीचे गाँव तक सब जा सकते हैं। ऊपर मीनार तक सिर्फ़ इजाज़त से।", need: "Lab 70 का नेटवर्क, पर router की जगह ASA 5506-X",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Router संदेश आगे भेजने के लिए बना है। हमने उसे सूची, कॉपी और zone से मना करना सिखाया। Firewall डिब्बा इसका उलटा है। वह पहले मना करता है, और सिर्फ़ वही जाने देता है जिसकी हम इजाज़त दें। कंपनियाँ इसे अपने नेटवर्क और internet के बीच रखती हैं। Cisco का ऐसा डिब्बा ASA कहलाता है।", w: ["Router: आगे भेजता है", "Firewall: पहले मना", "Cisco ASA"] },
        { t: "पहाड़ी पर क़िला", say: "पहाड़ी पर एक क़िला सोचिए। ऊपर ख़ज़ाने वाली मीनार है। नीचे गाँव है, जहाँ सब घूमते हैं। मीनार से कोई भी, कभी भी नीचे जा सकता है। पर गाँव से ऊपर जाने वाले को फाटक पर रोका जाता है, जब तक लिखी हुई इजाज़त न हो।", w: ["मीनार: 100", "गाँव: 0", "ऊपर सिर्फ़ इजाज़त से"] },
        { t: "Security level", say: "ASA ठीक इसी तस्वीर से चलता है। हर पोर्ट को एक नाम और एक ऊँचाई मिलती है, security level, शून्य से सौ तक। Internet को शून्य, कंपनी को सौ। ऊपर से नीचे जाने की इजाज़त है, नीचे से ऊपर मना है। यह सब कुछ ही पंक्तियों में हो जाता है।", w: ["inside", "outside", "100", "0"] },
        { t: "दो और काम", say: "ASA दो काम और करता है। NAT अंदर के सब कंप्यूटरों को एक public पता देता है, जैसा हमने Lab 43 में किया। और inspection, Lab 70 वाली कॉपी है: ASA लिखता है कि किसने पूछा, ताकि जवाब पहाड़ी पर वापस आ सके।", w: ["NAT: एक public पता", "Inspection: कॉपी", "जवाब वापस आ सकते हैं"] },
        { t: "हमारी योजना", say: "हम दोनों पोर्ट को नाम, ऊँचाई और पता देते हैं। फिर NAT आता है। पहला टेस्ट असफल होता है, क्योंकि कॉपी हमारे संदेशों को अभी नहीं जानती। हम उन्हें जोड़ते हैं, और सब चलता है। आख़िर में अजनबी अंदर आने की कोशिश करता है।", w: ["नाम और level", "NAT", "Inspection", "अजनबी कोशिश करता है"] }
      ],
      steps: [
        { t: "Router की जगह ASA", do: ["Lab 70 का नेटवर्क लें और router हटा दें।", "ASA 5506-X रखें (Network Devices, Security)।", "G1/1 को Switch1 से (outside), G1/2 को Switch0 से (inside) जोड़ें।"], why: "पते वही रहते हैं। इसलिए PC को पता ही नहीं चलता कि बीच में दूसरा डिब्बा है। तस्वीर में तैयार नेटवर्क है। शुरू में दोनों केबल लाल होती हैं।" },
        { t: "नाम, ऊँचाई, पता", do: ["ASA खोलें, CLI। enable के बाद पासवर्ड ख़ाली है, बस Enter दबाएँ।"], why: "Nameif पोर्ट को नाम देता है। बिना नाम के ASA का पोर्ट कुछ नहीं करता। आगे हम सिर्फ़ outside और inside नाम लिखते हैं, पोर्ट नंबर नहीं।" },
        { t: "सबके लिए एक public पता", do: ["पूरे अंदर वाले नेटवर्क के लिए NAT लगाएँ।"], why: "Object हमारे नेटवर्क का एक नाम है। नीचे की पंक्ति कहती है: inside से outside जाते समय सबको outside पोर्ट का पता मिलता है।" },
        { t: "पहला टेस्ट असफल", do: ["PC0, Command Prompt।"], why: "सवाल बाहर जाता है, पर जवाब नीचे से आता है, level 0 से। ASA ने ping के लिए कॉपी में कुछ नहीं लिखा, इसलिए वह जवाब फेंक देता है।", say: ["क्या आप वहाँ हैं?", "बाहर, कृपया।", "नीचे जाने की इजाज़त है। नया पता।", "203.0.113.1 का एक सवाल।", "हाँ, मैं यहाँ हूँ!", "Outside से inside के लिए।"] },
        { t: "Website भी नहीं चलती", do: ["PC0, Web Browser।"], why: "Request Timeout। असली ASA TCP को ख़ुद याद रखता है, इसलिए वहाँ website चल जाती। Packet Tracer में हमें http का नाम भी लिखना पड़ता है।" },
        { t: "कॉपी भरें", do: ["तैयार सूची global_policy में icmp और http जोड़ें।"], why: "यह सूची ASA में कारख़ाने से आती है। dns, ftp और tftp उसमें पहले से हैं। हम सिर्फ़ अपनी दो पंक्तियाँ जोड़ते हैं।" },
        { t: "सूची दोबारा पढ़वाएँ", do: ["Policy हटाएँ और फिर लगाएँ।"], why: "Packet Tracer सूची को तभी पढ़ता है जब वह लगाई जाती है। इन दो पंक्तियों के बिना हमारा बदलाव कुछ नहीं करता। असली ASA में इसकी ज़रूरत नहीं।" },
        { t: "Website खुलती है", do: ["PC0, Web Browser, वही पता।"], why: "अब जवाब को कॉपी में अपनी पंक्ति मिल जाती है।" },
        { t: "Ping भी", do: ["Ping फिर भेजें।"], why: "ऊपर दो असफल कोशिशें दिखती हैं, नीचे चार जवाब।", say: ["क्या आप वहाँ हैं?", "बाहर, कृपया।", "नया पता, और मैं लिख लेता हूँ।", "203.0.113.1 का एक सवाल।", "हाँ, मैं यहाँ हूँ!", "203.0.113.1 के लिए जवाब।", "यह मुझे पता है। यह PC0 का है।", "आपका जवाब।"] },
        { t: "NAT की सूची पढ़ें", do: ["ASA देखें।"], why: "PAT, inside 192.168.1.10 से outside 203.0.113.1। बाहर कोई PC0 का असली पता नहीं देखता। अलग-अलग पोर्ट नंबर बातचीत को अलग रखते हैं।" },
        { t: "अजनबी कोशिश करता है", do: ["Laptop0, Command Prompt।", "फिर फ़ाइल सेव करें।"], why: "कुछ नहीं। Laptop के ख़िलाफ़ हमने कोई नियम नहीं लिखा। 0 से 100 चढ़ाई है, और चढ़ाई बंद है।", say: ["क्या वहाँ कोई server है?", "Outside से inside: चढ़ाई। नहीं।"] }
      ],
      fix: [["ASA enable के बाद पासवर्ड पूछता है", "वह ख़ाली है। सिर्फ़ Enter दबाएँ।"], ["केबल लाल ही रहती हैं", "ASA पर हर पोर्ट शुरू में बंद होता है। G1/1 और G1/2 पर no shutdown लिखें।"], ["सब लिखा है, फिर भी ping नहीं चलता", "क़दम 7 की तरह service-policy हटाकर फिर लगाएँ। थोड़ा रुकें और दोबारा कोशिश करें।"], ["show nameif या show conn को invalid बताता है", "Packet Tracer इन्हें नहीं जानता। show interface ip brief और show xlate लें।"]],
      quiz: ["आप guests नाम और level 10 वाला तीसरा पोर्ट जोड़ते हैं। कौन किससे बात शुरू कर सकता है?", "100 वाला inside, guests और outside दोनों तक जा सकता है। 10 वाला guests सिर्फ़ 0 वाले outside तक। Guests, inside तक नहीं जा सकता, क्योंकि 10 से 100 चढ़ाई है।"],
      test: [
        { q: "Internet को कौन-सा security level मिलता है?", o: ["0", "50", "100"], w: "वह सबसे नीची जगह है, गाँव।" },
        { q: "बिना नियम के किसकी इजाज़त है?", o: ["नीचे से ऊपर", "ऊपर से नीचे", "किसी की नहीं"], w: "नीचे उतरने की इजाज़त है।" },
        { q: "nameif क्या करता है?", o: ["पोर्ट को नाम देता है", "PC को नाम देता है", "NAT मिटाता है"], w: "बिना नाम के पोर्ट कुछ नहीं करता।" },
        { q: "पहला ping असफल क्यों हुआ?", o: ["सवाल बाहर नहीं गया", "जवाब कॉपी में नहीं था", "Server बंद था"], w: "inspect icmp नहीं लिखा था।" },
        { q: "Server1 को कौन-सा पता दिखता है?", o: ["192.168.1.10", "203.0.113.1", "192.168.1.1"], w: "बाहर जाते समय NAT पता बदल देता है।" }
      ],
      ask: [
        ["Security level क्या है?", "ASA के हर नाम वाले interface पर 0 से 100 का नंबर। ऊँचे level से नीचे जाने की इजाज़त पहले से है, नीचे से ऊपर access list के बिना मना है।"],
        ["क्या एक ही level के दो interface बात कर सकते हैं?", "पहले से नहीं। इसके लिए command same-security-traffic permit inter-interface चाहिए।"],
        ["नए ASA से TCP चलता है, पर ping क्यों नहीं?", "ASA, TCP और UDP को ख़ुद याद रखता है। ICMP तभी याद रहता है जब global policy में inspect icmp जोड़ें, या access list से echo reply आने दें।"],
        ["Object NAT और twice NAT में क्या फ़र्क़ है?", "Object NAT, यानी auto NAT, network object के अंदर होता है और एक ही पता देखता है। Twice NAT, यानी manual NAT, source और destination साथ देख सकता है और पहले जाँचा जाता है।"],
        ["show xlate क्या दिखाता है?", "अभी के बदलाव: अंदर का पता और port, बाहर का पता और port, और flags, जैसे dynamic के लिए i और portmap के लिए r।"],
        ["क्या ASA अब भी चलता है?", "हाँ, बहुत सारी कंपनियों में। नए डिवाइस Firepower Threat Defense चलाते हैं, जिसमें ASA के काम के साथ application control, IPS और URL filter भी हैं।"]
      ]
    },
    bn: {
      title: "NAT সহ ASA firewall", goal: "একটি আসল firewall বাক্স বসান, যাতে কোম্পানি বাইরে যেতে পারে আর কেউ ভেতরে না আসে।",
      example: "দুর্গে মিনার থেকে নিচের গ্রামে সবাই যেতে পারে। উপরে মিনারে যাওয়া যায় শুধু অনুমতি নিয়ে।", need: "Lab 70-এর নেটওয়ার্ক, কিন্তু router-এর জায়গায় ASA 5506-X",
      idea: [
        { t: "এটি কেন দরকার?", say: "Router বানানো হয়েছে বার্তা এগিয়ে দেওয়ার জন্য। আমরা তালিকা, খাতা আর zone দিয়ে তাকে না বলতে শিখিয়েছি। Firewall বাক্স এর উল্টো। সে আগে না বলে, আর আমরা যা অনুমতি দিই শুধু তা-ই যেতে দেয়। কোম্পানিগুলি একে নিজের নেটওয়ার্ক আর internet-এর মাঝে রাখে। Cisco-র এমন বাক্সের নাম ASA।", w: ["Router: এগিয়ে দেয়", "Firewall: আগে না বলে", "Cisco ASA"] },
        { t: "পাহাড়ের উপর দুর্গ", say: "পাহাড়ের উপর একটি দুর্গের কথা ভাবুন। উপরে ধনরত্নের মিনার। নিচে গ্রাম, সেখানে সবাই ঘোরে। মিনার থেকে যে কেউ যেকোনো সময় নিচে যেতে পারে। কিন্তু গ্রাম থেকে যে উপরে যেতে চায়, লেখা অনুমতি না থাকলে তাকে ফটকে আটকানো হয়।", w: ["মিনার: 100", "গ্রাম: 0", "উপরে শুধু অনুমতিতে"] },
        { t: "Security level", say: "ASA ঠিক এই ছবিটি ধরেই চলে। প্রতিটি পোর্ট একটি নাম আর একটি উচ্চতা পায়, security level, শূন্য থেকে একশো। Internet পায় শূন্য, কোম্পানি একশো। উপর থেকে নিচে যাওয়ার অনুমতি আছে, নিচ থেকে উপরে মানা। মাত্র কয়েকটি লাইনেই এটি হয়ে যায়।", w: ["inside", "outside", "100", "0"] },
        { t: "আরও দুটি কাজ", say: "ASA আরও দুটি কাজ করে। NAT ভেতরের সব কম্পিউটারকে একটি public ঠিকানা দেয়, যেমন আমরা Lab 43-এ করেছি। আর inspection হলো Lab 70-এর খাতা: কে জিজ্ঞেস করেছে ASA তা লেখে, যাতে উত্তর পাহাড় বেয়ে ফিরতে পারে।", w: ["NAT: একটি public ঠিকানা", "Inspection: খাতা", "উত্তর ফিরতে পারে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি পোর্টকে নাম, উচ্চতা আর ঠিকানা দিই। তারপর আসে NAT। প্রথম পরীক্ষা ব্যর্থ হয়, কারণ খাতা এখনও আমাদের বার্তা চেনে না। আমরা সেগুলি যোগ করি, আর সব চলে। শেষে অচেনা লোক ঢোকার চেষ্টা করে।", w: ["নাম আর level", "NAT", "Inspection", "অচেনা লোকের চেষ্টা"] }
      ],
      steps: [
        { t: "Router-এর জায়গায় ASA", do: ["Lab 70-এর নেটওয়ার্ক নিয়ে router মুছে দিন।", "একটি ASA 5506-X রাখুন (Network Devices, Security)।", "G1/1 জুড়ুন Switch1-এ (outside), G1/2 জুড়ুন Switch0-এ (inside)।"], why: "ঠিকানা একই থাকে। তাই PC-রা টেরই পায় না যে মাঝে অন্য বাক্স আছে। ছবিতে তৈরি নেটওয়ার্ক। শুরুতে দুটি কেবলই লাল।" },
        { t: "নাম, উচ্চতা, ঠিকানা", do: ["ASA খুলুন, CLI। enable-এর পরে পাসওয়ার্ড খালি, শুধু Enter চাপুন।"], why: "Nameif পোর্টকে নাম দেয়। নাম ছাড়া ASA-র পোর্ট কিছুই করে না। পরে আমরা শুধু outside আর inside নাম লিখি, পোর্ট নম্বর নয়।" },
        { t: "সবার জন্য একটি public ঠিকানা", do: ["ভেতরের পুরো নেটওয়ার্কের জন্য NAT লাগান।"], why: "Object হলো আমাদের নেটওয়ার্কের একটি নাম। নিচের লাইনটি বলে: inside থেকে outside যাওয়ার সময় সবাই outside পোর্টের ঠিকানা পায়।" },
        { t: "প্রথম পরীক্ষা ব্যর্থ", do: ["PC0, Command Prompt।"], why: "প্রশ্ন বাইরে যায়, কিন্তু উত্তর আসে নিচ থেকে, level 0 থেকে। ASA ping-এর জন্য খাতায় কিছু লেখেনি, তাই উত্তরটি ফেলে দেয়।", say: ["আপনি কি আছেন?", "বাইরে, দয়া করে।", "নিচে যাওয়া যায়। নতুন ঠিকানা।", "203.0.113.1-এর একটি প্রশ্ন।", "হ্যাঁ, আমি আছি!", "Outside থেকে inside-এর জন্য।"] },
        { t: "Website-ও চলে না", do: ["PC0, Web Browser।"], why: "Request Timeout। আসল ASA নিজেই TCP মনে রাখে, তাই সেখানে website চলত। Packet Tracer-এ http-এর নামও লিখতে হয়।" },
        { t: "খাতা ভরুন", do: ["তৈরি তালিকা global_policy-তে icmp আর http যোগ করুন।"], why: "ASA এই তালিকা কারখানা থেকেই নিয়ে আসে। dns, ftp আর tftp তাতে আগেই আছে। আমরা শুধু নিজের দুটি লাইন যোগ করি।" },
        { t: "তালিকা আবার পড়ান", do: ["Policy সরিয়ে আবার লাগান।"], why: "Packet Tracer তালিকাটি শুধু লাগানোর সময়ই পড়ে। এই দুটি লাইন ছাড়া আমাদের বদল কিছুই করে না। আসল ASA-তে এটি লাগে না।" },
        { t: "Website খোলে", do: ["PC0, Web Browser, একই ঠিকানা।"], why: "এখন উত্তর খাতায় নিজের লাইন খুঁজে পায়।" },
        { t: "Ping-ও", do: ["Ping আবার পাঠান।"], why: "উপরে দুটি ব্যর্থ চেষ্টা, নিচে চারটি উত্তর।", say: ["আপনি কি আছেন?", "বাইরে, দয়া করে।", "নতুন ঠিকানা, আর আমি লিখে রাখি।", "203.0.113.1-এর একটি প্রশ্ন।", "হ্যাঁ, আমি আছি!", "203.0.113.1-এর জন্য উত্তর।", "এটি আমি চিনি। এটি PC0-র।", "আপনার উত্তর।"] },
        { t: "NAT-এর তালিকা পড়ুন", do: ["ASA দেখুন।"], why: "PAT, inside 192.168.1.10 থেকে outside 203.0.113.1। বাইরে কেউ PC0-র আসল ঠিকানা দেখে না। আলাদা পোর্ট নম্বর কথাবার্তাগুলিকে আলাদা রাখে।" },
        { t: "অচেনা লোকের চেষ্টা", do: ["Laptop0, Command Prompt।", "তারপর ফাইল সেভ করুন।"], why: "কিছুই না। Laptop-এর বিরুদ্ধে আমরা কোনো নিয়ম লিখিনি। 0 থেকে 100 হলো চড়াই, আর চড়াই বন্ধ।", say: ["ওখানে কি কোনো server আছে?", "Outside থেকে inside: চড়াই। না।"] }
      ],
      fix: [["enable-এর পরে ASA পাসওয়ার্ড চায়", "তা খালি। শুধু Enter চাপুন।"], ["কেবল লালই থাকে", "ASA-র সব পোর্ট শুরুতে বন্ধ থাকে। G1/1 আর G1/2-তে no shutdown লিখুন।"], ["সব লেখা আছে, তবু ping চলে না", "ধাপ 7-এর মতো service-policy সরিয়ে আবার লাগান। একটু অপেক্ষা করে আবার চেষ্টা করুন।"], ["show nameif বা show conn-কে invalid বলে", "Packet Tracer এগুলি চেনে না। show interface ip brief আর show xlate নিন।"]],
      quiz: ["আপনি guests নামে level 10 সহ তৃতীয় পোর্ট যোগ করলেন। কে কার সঙ্গে কথা শুরু করতে পারে?", "100 সহ inside যেতে পারে guests আর outside দুটিতেই। 10 সহ guests যেতে পারে শুধু 0 সহ outside-এ। Guests inside-এ যেতে পারে না, কারণ 10 থেকে 100 চড়াই।"],
      test: [
        { q: "Internet কোন security level পায়?", o: ["0", "50", "100"], w: "সেটি সবচেয়ে নিচু জায়গা, গ্রাম।" },
        { q: "নিয়ম ছাড়া কীসের অনুমতি আছে?", o: ["নিচ থেকে উপরে", "উপর থেকে নিচে", "কিছুরই না"], w: "নিচে নামার অনুমতি আছে।" },
        { q: "nameif কী করে?", o: ["পোর্টকে নাম দেয়", "PC-কে নাম দেয়", "NAT মোছে"], w: "নাম ছাড়া পোর্ট কিছুই করে না।" },
        { q: "প্রথম ping ব্যর্থ হলো কেন?", o: ["প্রশ্ন বাইরে যায়নি", "উত্তর খাতায় ছিল না", "Server বন্ধ ছিল"], w: "inspect icmp ছিল না।" },
        { q: "Server1 কোন ঠিকানা দেখে?", o: ["192.168.1.10", "203.0.113.1", "192.168.1.1"], w: "বাইরে যাওয়ার সময় NAT ঠিকানা বদলে দেয়।" }
      ],
      ask: [
        ["Security level কী?", "ASA-র প্রতিটি নামওয়ালা interface-এ 0 থেকে 100-এর একটি নম্বর। উঁচু level থেকে নিচু level-এ যাওয়া আগে থেকেই চলে, নিচু থেকে উঁচুতে access list ছাড়া মানা।"],
        ["একই level-এর দুটি interface কি কথা বলতে পারে?", "আগে থেকে নয়। এর জন্য command same-security-traffic permit inter-interface লাগে।"],
        ["নতুন ASA-তে TCP চলে, কিন্তু ping চলে না কেন?", "ASA নিজেই TCP আর UDP মনে রাখে। ICMP মনে রাখে শুধু তখনই যখন global policy-তে inspect icmp যোগ করেন, বা access list দিয়ে echo reply আসতে দেন।"],
        ["Object NAT আর twice NAT-এর তফাত কী?", "Object NAT, মানে auto NAT, network object-এর ভেতরে থাকে আর একটিই ঠিকানা দেখে। Twice NAT, মানে manual NAT, source আর destination একসঙ্গে দেখতে পারে আর আগে যাচাই হয়।"],
        ["show xlate কী দেখায়?", "এখনকার বদলগুলি: ভেতরের ঠিকানা আর port, বাইরের ঠিকানা আর port, আর flag, যেমন dynamic-এর জন্য i আর portmap-এর জন্য r।"],
        ["ASA কি এখনও ব্যবহার হয়?", "হ্যাঁ, অনেক কোম্পানিতে। নতুন ডিভাইসে চলে Firepower Threat Defense, তাতে ASA-র কাজের সঙ্গে application control, IPS আর URL filter-ও আছে।"]
      ]
    }
  };
}
