{
  const L = ["Router0", "Switch0", "Phone0", "Phone1"], Q = ["Router1", "Switch1", "Phone2", "Phone3"], N = [...L, ...Q, "link"], A = [...N, "Router0.ip", "Phone0.ip", "Phone1.ip"], B = [...A, "Router1.ip"], F = [...B, "Phone2.ip", "Phone3.ip"];
  const lan = (a, sw, b, t, w, m) => [[a, sw, "SCCP", t, w, [a, b, m]], [sw, b, "SCCP", t, w, [a, b, m]]];
  const X = "00E0.F958.9702", Y = "0090.0CE1.EA02", over = (t, w, m) => w === "req" ? ["Router0", "Router1", "H323", t, w, ["Router0", "Router1", m], [X, Y, 255, "10.0.0.1", "10.0.0.2"]] : ["Router1", "Router0", "H323", t, w, ["Router1", "Router0", m], [Y, X, 255, "10.0.0.2", "10.0.0.1"]];
  window.LAB = {
    title: "VoIP between two sites",
    goal: "Two offices, two exchanges. A phone in the first office calls a phone in the second one.",
    example: "It is like an area code: the first digit tells the exchange in which city the other phone stands.",
    need: "Your network from Lab 55, and the same again: one 2811 router, one 3560-24PS switch, two IP Phones 7960",
    file: "56-voip-two-sites.pkt", audio: true, z: .62,
    nodes: {
      Router0: { x: 150, y: 112, kind: "router", ip: "192.168.10.1", mac: "00E0.F958.9701" }, Switch0: { x: 150, y: 188, kind: "switch" }, Phone0: { x: 50, y: 172, kind: "ipphone", ip: "192.168.10.2", mac: "0001.648D.43B7" }, Phone1: { x: 250, y: 172, kind: "ipphone", ip: "192.168.10.3", mac: "0060.3E18.383A" },
      Router1: { x: 550, y: 112, kind: "router", ip: "192.168.20.1", mac: "0090.0CE1.EA01" }, Switch1: { x: 550, y: 188, kind: "switch" }, Phone2: { x: 450, y: 172, kind: "ipphone", ip: "192.168.20.2", mac: "0060.70D8.8C0D" }, Phone3: { x: 650, y: 172, kind: "ipphone", ip: "192.168.20.3", mac: "0030.F2E1.72D1" }
    },
    links: [["Router0", "Switch0"], ["Phone0", "Switch0"], ["Phone1", "Switch0"], ["Router1", "Switch1"], ["Phone2", "Switch1"], ["Phone3", "Switch1"], ["Router0", "Router1"]],
    idea: [
      { t: "Why do we need this?", say: "A company has one office in Delhi and one in Kolkata. Both have their own small telephone exchange. Inside each office all calls work. But a call from Delhi to Kolkata still costs money, because it goes through the public telephone network. And there is already a data line between the offices.", w: ["Delhi", "Kolkata", "Data line"],
        draw: [{ k: "line", x: 180, y: 190, x2: 460, y2: 190, at: 12 }, { k: "house", x: 120, y: 190, t: 0, at: 1 }, { k: "house", x: 520, y: 190, t: 1, at: 2 }, { k: "text", x: 320, y: 160, t: 2, at: 12.5 }] },
      { t: "The area code", say: "Think of a call to another city. You dial a code first. The exchange looks only at the first digits and knows: this is not my city, I pass it on. It does not know every phone there. It only knows the way.", w: ["1... = my office", "2... = the other office"],
        draw: [{ k: "part", x: 320, y: 130, w: 480, h: 80, t: 0, at: 2 }, { k: "part", x: 320, y: 260, w: 480, h: 80, t: 1, key: 1, at: 6 }] },
      { t: "The signpost: dial-peer", say: "In a Cisco router this signpost has a name: dial-peer. It says two things. Which numbers do I mean? And to which address do I send the call? For numbers in its own office the router needs no signpost.", w: ["Which numbers?", "Which way?"],
        draw: [{ k: "router", x: 320, y: 110, t: "dial-peer", at: 1 }, { k: "row", x: 130, y: 220, t: 0, at: 5 }, { k: "row", x: 130, y: 305, t: 1, at: 7 }] },
      { t: "What do the dots mean?", say: "We write two, and then three dots. A dot means any digit. So this pattern fits every number with four digits that begins with two. Two thousand one fits, and one thousand two does not.", w: ["2...", "2001 fits", "1002 does not fit"],
        draw: [{ k: "part", x: 320, y: 90, w: 180, h: 80, f: 40, t: 0, key: 1, at: 1 }, { k: "row", x: 150, y: 210, t: 1, at: 8 }, { k: "row", x: 150, y: 295, t: 2, no: true, at: 10 }] },
      { t: "The way of a call", say: "The phone tells its own exchange the number. The exchange finds the signpost and calls the other exchange. That one knows its own phones and lets the right one ring. So every phone talks only to its own exchange.", w: ["2001, please", "For you!"],
        draw: [{ k: "line", x: 80, y: 220, x2: 560, y2: 220, at: .4 }, { k: "phone", x: 80, y: 220, t: "1001", at: .3 }, { k: "router", x: 235, y: 220, t: "Router0", at: .3 }, { k: "router", x: 400, y: 220, t: "Router1", at: .3 }, { k: "phone", x: 560, y: 220, t: "2001", at: .3 }, { k: "say", x: 110, y: 110, t: 0, at: 1 }, { k: "go", icon: "letter", x: 110, y: 205, x2: 200, y2: 205, at: 2 }, { k: "go", icon: "letter", x: 270, y: 205, x2: 365, y2: 205, at: 5 }, { k: "go", icon: "letter", x: 435, y: 205, x2: 530, y2: 205, at: 8.5 }, { k: "say", x: 520, y: 110, t: 1, at: 9 }] },
      { t: "Our plan", say: "We build the second office like the first one, with the numbers 2001 and 2002. We connect both routers. Then we try a call without the signpost, and it fails. With two signposts it works in both directions.", w: ["Build the second office", "Connect both routers", "Call without signpost: no", "Two dial-peers: yes"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, no: true, at: 6 }, { k: "row", y: 316, t: 3, at: 9 }] }
    ],
    steps: [
      { t: "Add the second office", img: "01-cables", hi: [90, 176, 930, 336], show: A, cut: [["Router0", "Router1"]], do: ["Open the file from Lab 55.", "Add a 2811 router, a 3560-24PS switch and two phones, connected as in Lab 55.", "Router0 Fa0/1 to Router1 Fa0/1: cross-over cable."], why: "The left side works already. The red marks show the ports that are still off." },
      { t: "Addresses of Router1", img: "02-ports1", hi: [418, 352, 650, 282], show: B, cut: [["Router0", "Router1"]], do: ["Open Router1, CLI, and answer the first question with no.", "Set both ports and the way to the first office."], cmd: "enable\nconf t\nint fa0/0\nip address 192.168.20.1 255.255.255.0\nno shutdown\nint fa0/1\nip address 10.0.0.2 255.255.255.0\nno shutdown\nexit\nip route 192.168.10.0 255.255.255.0 10.0.0.1", why: "Voice packets need a normal way too. So the route comes first, the telephone after it." },
      { t: "The second exchange", img: "03-exchange1", hi: [418, 350, 650, 284], show: B, cut: [["Router0", "Router1"]], do: ["Set up addresses, exchange and two numbers."], cmd: "ip dhcp pool PHONES\nnetwork 192.168.20.0 255.255.255.0\ndefault-router 192.168.20.1\noption 150 ip 192.168.20.1\nexit\ntelephony-service\nmax-dn 5\nmax-ephones 5\nip source-address 192.168.20.1 port 2000\nauto assign 1 to 5\nexit\nephone-dn 1\nnumber 2001\nexit\nephone-dn 2\nnumber 2002\nexit", why: "The same as in Lab 55. Only the numbers begin with 2 here. This makes the signpost easy later." },
      { t: "The second switch", img: "04-switch1", hi: [418, 448, 650, 190], show: B, cut: [["Router0", "Router1"]], do: ["Open Switch1, CLI, and allow voice."], cmd: "enable\nconf t\nint range fa0/1-2\nswitchport voice vlan 1\nend\nwrite", why: "A short time later the two new phones get their numbers." },
      { t: "The road between the offices", img: "05-road", hi: [418, 350, 650, 270], show: F, do: ["Open Router0 and set Fa0/1 and the way back.", "Test the road."], cmd: "conf t\nint fa0/1\nip address 10.0.0.1 255.255.255.0\nno shutdown\nexit\nip route 192.168.20.0 255.255.255.0 10.0.0.2\ndo ping 192.168.20.1", why: "Four of five answers. The first one is lost while the routers look for each other. The road is open." },
      { t: "Try a call too early", img: "06-unknown", hi: [742, 156, 206, 126], show: F, do: ["Open IP Phone0, dial 2001 and pick up the receiver."], why: "Unknown Number! The road is there, but Router0 does not know what to do with a number that begins with 2.",
        flow: [...lan("Phone0", "Switch0", "Router0", "2001, please.", "req", "Call to 2001"), ...lan("Router0", "Switch0", "Phone0", "I do not know this number.", "rep", "Unknown number")] },
      { t: "The signpost on Router0", img: "07-dial0", hi: [418, 490, 650, 146], show: F, do: ["Hang up, then open Router0."], cmd: "dial-peer voice 2 voip\ndestination-pattern 2...\nsession target ipv4:10.0.0.2\nend\nwrite", why: "Every number from 2000 to 2999 goes to the exchange at 10.0.0.2. The word voip means: over the IP network." },
      { t: "The signpost on Router1", img: "08-dial1", hi: [418, 490, 650, 146], show: F, do: ["The same for the way back."], cmd: "dial-peer voice 1 voip\ndestination-pattern 1...\nsession target ipv4:10.0.0.1\nend\nwrite", why: "Without this one Kolkata could not call Delhi. Each exchange needs its own signpost." },
      { t: "Dial 2001 again", img: "09-ringout", hi: [740, 160, 206, 120], show: F, do: ["Dial 2001 on IP Phone0 and pick up."], why: "Now the screen says Ring Out.",
        flow: [...lan("Phone0", "Switch0", "Router0", "2001, please.", "req", "Call to 2001"), over("A call for 2001.", "req", "Setup: 1001 calls 2001"), ...lan("Router1", "Switch1", "Phone2", "You have a call from 1001.", "req", "Ring, from 1001")] },
      { t: "It rings in the other office", img: "10-ringing", hi: [738, 104, 210, 90], show: F, do: ["Open IP Phone2."], why: "From: 1001. The number of the first office arrives too." },
      { t: "Pick up", img: "11-connected", hi: [740, 156, 210, 124], show: F, do: ["Click the receiver of IP Phone2."], why: "Connected. Two offices, one conversation, and only the data line is used.",
        flow: [...lan("Phone2", "Switch1", "Router1", "I have picked up.", "req", "Off hook"), over("2001 has picked up.", "rep", "Connect"), ...lan("Router0", "Switch0", "Phone0", "Connected with 2001.", "rep", "Connected")] },
      { t: "What does Router0 see?", img: "12-show", hi: [418, 406, 650, 226], show: F, do: ["Look at the phones during the call."], cmd: "show ephone", why: "1001 is CONNECTED and 1002 is IDLE, that means free. The phones of the other office are not in this list. They belong to Router1." },
      { t: "The other direction", img: "13-reverse", hi: [740, 160, 206, 120], show: F, do: ["Hang up both phones.", "Dial 1002 on IP Phone2 and pick up."], why: "This call uses the signpost on Router1.",
        flow: [...lan("Phone2", "Switch1", "Router1", "1002, please.", "req", "Call to 1002"), over("A call for 1002.", "rep", "Setup: 2001 calls 1002"), ...lan("Router0", "Switch0", "Phone1", "You have a call from 2001.", "rep", "Ring, from 2001")] },
      { t: "1002 rings", img: "14-ringing1", hi: [738, 104, 210, 90], show: F, do: ["Open IP Phone1."], why: "From: 2001. Both directions work." },
      { t: "The finished network", img: "15-network", hi: [90, 176, 930, 336], show: F, do: ["Hang up and save the file."], why: "For a third office you would take the numbers 3001 and 3002, and one more signpost on every router." }
    ],
    fix: [["The phone says Unknown Number", "There is no dial-peer for this number. Count the dots: one digit and three dots make four digits."], ["It rings out, but the other phone is quiet", "Look at the session target. It must be the address of the other router. Then ping it."], ["Only one direction works", "One of the two dial-peers is missing. Every router needs its own."], ["The new phones have no number", "Look at option 150 and ip source-address on Router1. Both are 192.168.20.1."]],
    quiz: ["In both offices the phones have the numbers 1001 and 1002. What is the problem?", "The exchange cannot know which 1001 you mean. It takes its own phone. So every office needs its own numbers, like 1... and 2..."],
    test: [
      { q: "What is a dial-peer?", o: ["A phone", "A signpost for telephone numbers", "A cable"], a: 1, w: "It says which numbers go which way." },
      { q: "Which number fits the pattern 2...?", o: ["2050", "1200", "20015"], a: 0, w: "Four digits, and the first one is 2." },
      { q: "What does session target say?", o: ["The number of the phone", "The name of the office", "The address of the other exchange"], a: 2, w: "The call is sent to this address." },
      { q: "Why does Router0 need no dial-peer for 1002?", o: ["1002 is its own phone", "1002 is too short", "The switch does it"], a: 0, w: "It created this number itself with ephone-dn." },
      { q: "What must work before the first call?", o: ["The web server", "The normal way between the networks", "The Wi-Fi"], a: 1, w: "That is why we made a ping first." }
    ],
    ask: [
      ["What is the difference between a POTS and a VoIP dial-peer?", "POTS points to a voice port of the router, for example to an old telephone line. VoIP points to an IP address."],
      ["What does destination-pattern 2... mean?", "Every number with four digits that begins with 2. A dot stands for exactly one digit."],
      ["Which dial-peer wins if two fit?", "The one with the longest exact match. The pattern 20.. wins against 2... for the number 2001."],
      ["Which protocol talks between the two routers?", "By default H.323, with call set-up over TCP port 1720. With the command session protocol sipv2 it is SIP."],
      ["What is toll bypass?", "Calls between offices use the company's own data line and not the public telephone network. This saves money."],
      ["What makes a voice call bad over a long line?", "Delay over 150 milliseconds in one direction, changing delay, called jitter, and lost packets over about one percent."]
    ],
    hi: {
      title: "दो दफ़्तरों के बीच VoIP", goal: "दो दफ़्तर, दो एक्सचेंज। पहले दफ़्तर का फ़ोन दूसरे दफ़्तर के फ़ोन को कॉल करता है।",
      example: "यह शहर के कोड जैसा है: पहला अंक एक्सचेंज को बताता है कि दूसरा फ़ोन किस शहर में है।", need: "लैब 55 का आपका नेटवर्क, और वही एक बार और: एक 2811 router, एक 3560-24PS switch, दो IP Phone 7960",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी का एक दफ़्तर दिल्ली में है और एक कोलकाता में। दोनों का अपना छोटा टेलीफ़ोन एक्सचेंज है। हर दफ़्तर के अंदर सब कॉल चलती हैं। पर दिल्ली से कोलकाता की कॉल के पैसे लगते हैं, क्योंकि वह बाहर के टेलीफ़ोन नेटवर्क से जाती है। और दफ़्तरों के बीच data की लाइन तो पहले से है।", w: ["दिल्ली", "कोलकाता", "Data लाइन"] },
        { t: "शहर का कोड", say: "दूसरे शहर की कॉल सोचिए। पहले आप कोड दबाते हैं। एक्सचेंज सिर्फ़ पहले अंक देखता है और समझ जाता है: यह मेरा शहर नहीं, मैं आगे भेजता हूँ। वहाँ के हर फ़ोन को वह नहीं जानता। उसे सिर्फ़ रास्ता पता है।", w: ["1... = मेरा दफ़्तर", "2... = दूसरा दफ़्तर"] },
        { t: "रास्ते का बोर्ड: dial-peer", say: "Cisco router में इस बोर्ड का नाम है dial-peer। वह दो बातें बताता है। मैं कौन-से नंबरों की बात कर रहा हूँ? और कॉल किस पते पर भेजूँ? अपने दफ़्तर के नंबरों के लिए router को बोर्ड नहीं चाहिए।", w: ["कौन-से नंबर?", "कौन-सा रास्ता?"] },
        { t: "बिंदु का मतलब क्या है?", say: "हम दो लिखते हैं, और फिर तीन बिंदु। एक बिंदु यानी कोई भी अंक। तो यह pattern चार अंकों के हर उस नंबर पर बैठता है जो दो से शुरू होता है। दो हज़ार एक बैठता है, एक हज़ार दो नहीं।", w: ["2...", "2001 सही", "1002 नहीं"] },
        { t: "कॉल का रास्ता", say: "फ़ोन अपने एक्सचेंज को नंबर बताता है। एक्सचेंज बोर्ड देखकर दूसरे एक्सचेंज को बुलाता है। वह अपने फ़ोन जानता है और सही फ़ोन की घंटी बजाता है। यानी हर फ़ोन सिर्फ़ अपने एक्सचेंज से बात करता है।", w: ["2001, प्लीज़", "आपके लिए!"] },
        { t: "हमारी योजना", say: "हम दूसरा दफ़्तर पहले जैसा बनाते हैं, नंबर 2001 और 2002 के साथ। दोनों router जोड़ते हैं। फिर बिना बोर्ड के कॉल करते हैं, और वह नहीं लगती। दो बोर्ड के साथ वह दोनों दिशाओं में चलती है।", w: ["दूसरा दफ़्तर बनाएँ", "दोनों router जोड़ें", "बिना बोर्ड के कॉल: नहीं", "दो dial-peer: हाँ"] }
      ],
      steps: [
        { t: "दूसरा दफ़्तर जोड़ें", do: ["लैब 55 की फ़ाइल खोलें।", "एक 2811 router, एक 3560-24PS switch और दो फ़ोन जोड़ें, लैब 55 की तरह।", "Router0 Fa0/1 को Router1 Fa0/1 से: cross-over केबल।"], why: "बायाँ हिस्सा पहले से चलता है। लाल निशान वे पोर्ट हैं जो अभी बंद हैं।" },
        { t: "Router1 के पते", do: ["Router1 खोलें, CLI, और पहले सवाल का जवाब no दें।", "दोनों पोर्ट और पहले दफ़्तर का रास्ता लिखें।"], why: "आवाज़ के packet को भी सामान्य रास्ता चाहिए। इसलिए पहले route, फिर टेलीफ़ोन।" },
        { t: "दूसरा एक्सचेंज", do: ["पते, एक्सचेंज और दो नंबर सेट करें।"], why: "सब लैब 55 जैसा। सिर्फ़ नंबर यहाँ 2 से शुरू होते हैं। इससे बोर्ड बाद में आसान बनता है।" },
        { t: "दूसरा switch", do: ["Switch1 खोलें, CLI, और voice की अनुमति दें।"], why: "थोड़ी देर में दोनों नए फ़ोन को नंबर मिल जाते हैं।" },
        { t: "दफ़्तरों के बीच की सड़क", do: ["Router0 खोलें और Fa0/1 और वापसी का रास्ता लिखें।", "सड़क जाँचें।"], why: "पाँच में से चार जवाब। पहला खो जाता है, जब router एक-दूसरे को ढूँढते हैं। सड़क खुली है।" },
        { t: "जल्दी में एक कॉल", do: ["IP Phone0 खोलें, 2001 दबाएँ और receiver उठाएँ।"], why: "Unknown Number! सड़क है, पर Router0 को नहीं पता कि 2 से शुरू होने वाले नंबर का क्या करे।", say: ["2001, प्लीज़।", "2001, प्लीज़।", "मैं यह नंबर नहीं जानता।", "मैं यह नंबर नहीं जानता।"] },
        { t: "Router0 पर बोर्ड", do: ["फ़ोन रख दें, फिर Router0 खोलें।"], why: "2000 से 2999 तक हर नंबर 10.0.0.2 वाले एक्सचेंज को जाता है। voip शब्द का मतलब: IP नेटवर्क से।" },
        { t: "Router1 पर बोर्ड", do: ["वापसी के लिए भी वही।"], why: "इसके बिना कोलकाता दिल्ली को कॉल नहीं कर पाता। हर एक्सचेंज को अपना बोर्ड चाहिए।" },
        { t: "फिर 2001 दबाएँ", do: ["IP Phone0 पर 2001 दबाएँ और उठाएँ।"], why: "अब स्क्रीन पर Ring Out है।", say: ["2001, प्लीज़।", "2001, प्लीज़।", "2001 के लिए कॉल है।", "1001 से कॉल है।", "1001 से कॉल है।"] },
        { t: "दूसरे दफ़्तर में घंटी", do: ["IP Phone2 खोलें।"], why: "From: 1001। पहले दफ़्तर का नंबर भी पहुँचता है।" },
        { t: "फ़ोन उठाएँ", do: ["IP Phone2 के receiver पर क्लिक करें।"], why: "Connected। दो दफ़्तर, एक बातचीत, और सिर्फ़ data लाइन लगी।", say: ["मैंने उठा लिया।", "मैंने उठा लिया।", "2001 ने उठा लिया।", "2001 से जुड़ गए।", "2001 से जुड़ गए।"] },
        { t: "Router0 क्या देखता है?", do: ["कॉल के दौरान फ़ोन की सूची देखें।"], why: "1001 CONNECTED है और 1002 IDLE, यानी ख़ाली। दूसरे दफ़्तर के फ़ोन इस सूची में नहीं हैं। वे Router1 के हैं।" },
        { t: "दूसरी दिशा", do: ["दोनों फ़ोन रख दें।", "IP Phone2 पर 1002 दबाएँ और उठाएँ।"], why: "यह कॉल Router1 वाला बोर्ड लेती है।", say: ["1002, प्लीज़।", "1002, प्लीज़।", "1002 के लिए कॉल है।", "2001 से कॉल है।", "2001 से कॉल है।"] },
        { t: "1002 बजता है", do: ["IP Phone1 खोलें।"], why: "From: 2001। दोनों दिशाएँ चलती हैं।" },
        { t: "तैयार नेटवर्क", do: ["फ़ोन रखें और फ़ाइल सेव करें।"], why: "तीसरे दफ़्तर के लिए आप नंबर 3001 और 3002 लेंगे, और हर router पर एक और बोर्ड।" }
      ],
      fix: [["फ़ोन पर Unknown Number आता है", "इस नंबर का dial-peer नहीं है। बिंदु गिनें: एक अंक और तीन बिंदु से चार अंक बनते हैं।"], ["Ring Out है, पर दूसरा फ़ोन चुप है", "session target देखें। वह दूसरे router का पता होना चाहिए। फिर उसे ping करें।"], ["सिर्फ़ एक दिशा चलती है", "दो में से एक dial-peer नहीं है। हर router को अपना चाहिए।"], ["नए फ़ोन का नंबर नहीं आया", "Router1 पर option 150 और ip source-address देखें। दोनों 192.168.20.1 हैं।"]],
      quiz: ["दोनों दफ़्तरों में फ़ोन के नंबर 1001 और 1002 हैं। दिक़्क़त क्या है?", "एक्सचेंज नहीं जान सकता कि आप किस 1001 की बात कर रहे हैं। वह अपना फ़ोन ले लेता है। इसलिए हर दफ़्तर के अपने नंबर चाहिए, जैसे 1... और 2..."],
      test: [
        { q: "dial-peer क्या है?", o: ["एक फ़ोन", "टेलीफ़ोन नंबरों के लिए रास्ते का बोर्ड", "एक केबल"], w: "वह बताता है कि कौन-से नंबर किस रास्ते जाते हैं।" },
        { q: "2... pattern पर कौन-सा नंबर बैठता है?", o: ["2050", "1200", "20015"], w: "चार अंक, और पहला 2 है।" },
        { q: "session target क्या बताता है?", o: ["फ़ोन का नंबर", "दफ़्तर का नाम", "दूसरे एक्सचेंज का पता"], w: "कॉल इसी पते पर भेजी जाती है।" },
        { q: "Router0 को 1002 के लिए dial-peer क्यों नहीं चाहिए?", o: ["1002 उसका अपना फ़ोन है", "1002 बहुत छोटा है", "Switch यह करता है"], w: "यह नंबर उसने ख़ुद ephone-dn से बनाया।" },
        { q: "पहली कॉल से पहले क्या चलना चाहिए?", o: ["Web server", "नेटवर्कों के बीच सामान्य रास्ता", "Wi-Fi"], w: "इसीलिए हमने पहले ping किया।" }
      ],
      ask: [
        ["POTS और VoIP dial-peer में क्या फ़र्क़ है?", "POTS router के voice पोर्ट की तरफ़ जाता है, जैसे पुरानी टेलीफ़ोन लाइन। VoIP एक IP पते की तरफ़ जाता है।"],
        ["destination-pattern 2... का मतलब क्या है?", "चार अंकों का हर नंबर जो 2 से शुरू होता है। एक बिंदु ठीक एक अंक की जगह है।"],
        ["दो dial-peer बैठें, तो कौन जीतता है?", "जिसका मेल सबसे लंबा है। नंबर 2001 के लिए 20.. pattern 2... से जीतता है।"],
        ["दोनों router के बीच कौन-सा protocol बोलता है?", "सामान्यतः H.323, कॉल TCP पोर्ट 1720 से शुरू होती है। session protocol sipv2 command से वह SIP हो जाता है।"],
        ["Toll bypass क्या है?", "दफ़्तरों के बीच की कॉल कंपनी की अपनी data लाइन से जाती है, बाहर के टेलीफ़ोन नेटवर्क से नहीं। इससे पैसे बचते हैं।"],
        ["लंबी लाइन पर कॉल ख़राब क्यों होती है?", "एक दिशा में 150 millisecond से ज़्यादा देरी, बदलती देरी, जिसे jitter कहते हैं, और क़रीब एक प्रतिशत से ज़्यादा खोए packet।"]
      ]
    },
    bn: {
      title: "দুই অফিসের মধ্যে VoIP", goal: "দুটি অফিস, দুটি এক্সচেঞ্জ। প্রথম অফিসের ফোন দ্বিতীয় অফিসের ফোনকে কল করে।",
      example: "এটি শহরের কোডের মতো: প্রথম অঙ্ক এক্সচেঞ্জকে জানায় অন্য ফোনটি কোন শহরে।", need: "ল্যাব 55-এর আপনার নেটওয়ার্ক, আর একই জিনিস আরেকবার: একটি 2811 router, একটি 3560-24PS switch, দুটি IP Phone 7960",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানির একটি অফিস দিল্লিতে, একটি কলকাতায়। দুটিরই নিজের ছোট টেলিফোন এক্সচেঞ্জ আছে। প্রতিটি অফিসের ভেতরে সব কল চলে। কিন্তু দিল্লি থেকে কলকাতার কলে টাকা লাগে, কারণ তা বাইরের টেলিফোন নেটওয়ার্ক দিয়ে যায়। অথচ দুই অফিসের মধ্যে data-র লাইন আগে থেকেই আছে।", w: ["দিল্লি", "কলকাতা", "Data লাইন"] },
        { t: "শহরের কোড", say: "অন্য শহরে কলের কথা ভাবুন। আগে আপনি একটি কোড টেপেন। এক্সচেঞ্জ শুধু প্রথম অঙ্কগুলি দেখে বোঝে: এটি আমার শহর নয়, আমি এগিয়ে দিই। সেখানকার প্রতিটি ফোন সে চেনে না। সে শুধু পথ জানে।", w: ["1... = আমার অফিস", "2... = অন্য অফিস"] },
        { t: "পথের ফলক: dial-peer", say: "Cisco router-এ এই ফলকের নাম dial-peer। সে দুটি কথা বলে। আমি কোন নম্বরগুলির কথা বলছি? আর কলটি কোন ঠিকানায় পাঠাব? নিজের অফিসের নম্বরের জন্য router-এর ফলক লাগে না।", w: ["কোন নম্বর?", "কোন পথ?"] },
        { t: "বিন্দুর মানে কী?", say: "আমরা দুই লিখি, তারপর তিনটি বিন্দু। একটি বিন্দু মানে যে কোনো অঙ্ক। তাই এই pattern চার অঙ্কের প্রতিটি নম্বরের সঙ্গে মেলে যা দুই দিয়ে শুরু। দুই হাজার এক মেলে, এক হাজার দুই মেলে না।", w: ["2...", "2001 মেলে", "1002 মেলে না"] },
        { t: "কলের পথ", say: "ফোন তার নিজের এক্সচেঞ্জকে নম্বরটি বলে। এক্সচেঞ্জ ফলক দেখে অন্য এক্সচেঞ্জকে ডাকে। সে নিজের ফোনগুলি চেনে আর ঠিক ফোনে ঘণ্টা বাজায়। তাই প্রতিটি ফোন শুধু নিজের এক্সচেঞ্জের সঙ্গে কথা বলে।", w: ["2001 দিন", "আপনার জন্য!"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দ্বিতীয় অফিসটি প্রথমটির মতো বানাই, নম্বর 2001 আর 2002 দিয়ে। দুটি router জুড়ি। তারপর ফলক ছাড়া কল করি, আর তা হয় না। দুটি ফলক থাকলে তা দুদিকেই চলে।", w: ["দ্বিতীয় অফিস বানান", "দুটি router জুড়ুন", "ফলক ছাড়া কল: না", "দুটি dial-peer: হ্যাঁ"] }
      ],
      steps: [
        { t: "দ্বিতীয় অফিস যোগ করুন", do: ["ল্যাব 55-এর ফাইল খুলুন।", "একটি 2811 router, একটি 3560-24PS switch আর দুটি ফোন যোগ করুন, ল্যাব 55-এর মতো জুড়ে।", "Router0 Fa0/1 থেকে Router1 Fa0/1: cross-over কেবল।"], why: "বাঁ দিক আগে থেকেই চলে। লাল চিহ্নগুলি সেই পোর্ট, যা এখনও বন্ধ।" },
        { t: "Router1-এর ঠিকানা", do: ["Router1 খুলুন, CLI, আর প্রথম প্রশ্নের উত্তর দিন no।", "দুটি পোর্ট আর প্রথম অফিসের পথ লিখুন।"], why: "আওয়াজের packet-এরও সাধারণ পথ চাই। তাই আগে route, পরে টেলিফোন।" },
        { t: "দ্বিতীয় এক্সচেঞ্জ", do: ["ঠিকানা, এক্সচেঞ্জ আর দুটি নম্বর সেট করুন।"], why: "সব ল্যাব 55-এর মতো। শুধু নম্বরগুলি এখানে 2 দিয়ে শুরু। এতে পরে ফলক বানানো সহজ হয়।" },
        { t: "দ্বিতীয় switch", do: ["Switch1 খুলুন, CLI, আর voice-এর অনুমতি দিন।"], why: "একটু পরেই নতুন ফোন দুটি নম্বর পায়।" },
        { t: "দুই অফিসের মাঝের রাস্তা", do: ["Router0 খুলে Fa0/1 আর ফেরার পথ লিখুন।", "রাস্তাটি পরীক্ষা করুন।"], why: "পাঁচটির মধ্যে চারটি উত্তর। প্রথমটি হারায়, যখন router দুটি একে অপরকে খোঁজে। রাস্তা খোলা।" },
        { t: "তাড়াতাড়ি একটি কল", do: ["IP Phone0 খুলুন, 2001 টিপুন আর receiver তুলুন।"], why: "Unknown Number! রাস্তা আছে, কিন্তু 2 দিয়ে শুরু নম্বর নিয়ে কী করতে হবে Router0 তা জানে না।", say: ["2001 দিন।", "2001 দিন।", "আমি এই নম্বর চিনি না।", "আমি এই নম্বর চিনি না।"] },
        { t: "Router0-তে ফলক", do: ["ফোন রেখে দিন, তারপর Router0 খুলুন।"], why: "2000 থেকে 2999 পর্যন্ত প্রতিটি নম্বর 10.0.0.2-এর এক্সচেঞ্জে যায়। voip শব্দের মানে: IP নেটওয়ার্ক দিয়ে।" },
        { t: "Router1-এ ফলক", do: ["ফেরার পথের জন্যও একই।"], why: "এটি ছাড়া কলকাতা দিল্লিকে কল করতে পারত না। প্রতিটি এক্সচেঞ্জের নিজের ফলক চাই।" },
        { t: "আবার 2001 টিপুন", do: ["IP Phone0-তে 2001 টিপুন আর তুলুন।"], why: "এবার পর্দায় লেখা Ring Out।", say: ["2001 দিন।", "2001 দিন।", "2001-এর জন্য কল।", "1001 থেকে কল এসেছে।", "1001 থেকে কল এসেছে।"] },
        { t: "অন্য অফিসে ঘণ্টা", do: ["IP Phone2 খুলুন।"], why: "From: 1001। প্রথম অফিসের নম্বরটিও পৌঁছায়।" },
        { t: "ফোন তুলুন", do: ["IP Phone2-এর receiver-এ ক্লিক করুন।"], why: "Connected। দুটি অফিস, একটি কথোপকথন, আর লাগল শুধু data লাইন।", say: ["আমি তুলেছি।", "আমি তুলেছি।", "2001 তুলেছে।", "2001-এর সঙ্গে জোড়া হলো।", "2001-এর সঙ্গে জোড়া হলো।"] },
        { t: "Router0 কী দেখে?", do: ["কল চলাকালীন ফোনের তালিকা দেখুন।"], why: "1001 CONNECTED আর 1002 IDLE, মানে ফাঁকা। অন্য অফিসের ফোন এই তালিকায় নেই। সেগুলি Router1-এর।" },
        { t: "উল্টো দিক", do: ["দুটি ফোনই রেখে দিন।", "IP Phone2-তে 1002 টিপুন আর তুলুন।"], why: "এই কল Router1-এর ফলকটি ব্যবহার করে।", say: ["1002 দিন।", "1002 দিন।", "1002-এর জন্য কল।", "2001 থেকে কল এসেছে।", "2001 থেকে কল এসেছে।"] },
        { t: "1002 বাজে", do: ["IP Phone1 খুলুন।"], why: "From: 2001। দুদিকই চলে।" },
        { t: "তৈরি নেটওয়ার্ক", do: ["ফোন রেখে ফাইলটি সেভ করুন।"], why: "তৃতীয় অফিসের জন্য নম্বর নেবেন 3001 আর 3002, আর প্রতিটি router-এ আরও একটি ফলক।" }
      ],
      fix: [["ফোনে আসে Unknown Number", "এই নম্বরের dial-peer নেই। বিন্দু গুনুন: একটি অঙ্ক আর তিনটি বিন্দু মিলে চার অঙ্ক।"], ["Ring Out হয়, কিন্তু অন্য ফোন চুপ", "session target দেখুন। সেটি অন্য router-এর ঠিকানা হতে হবে। তারপর তাকে ping করুন।"], ["শুধু এক দিক চলে", "দুটির মধ্যে একটি dial-peer নেই। প্রতিটি router-এর নিজেরটি চাই।"], ["নতুন ফোনে নম্বর নেই", "Router1-এ option 150 আর ip source-address দেখুন। দুটিই 192.168.20.1।"]],
      quiz: ["দুই অফিসেই ফোনের নম্বর 1001 আর 1002। সমস্যা কী?", "এক্সচেঞ্জ বুঝতে পারে না আপনি কোন 1001-এর কথা বলছেন। সে নিজের ফোনটি নেয়। তাই প্রতিটি অফিসের নিজের নম্বর চাই, যেমন 1... আর 2..."],
      test: [
        { q: "dial-peer কী?", o: ["একটি ফোন", "টেলিফোন নম্বরের পথের ফলক", "একটি কেবল"], w: "সে বলে কোন নম্বর কোন পথে যাবে।" },
        { q: "2... pattern-এর সঙ্গে কোন নম্বর মেলে?", o: ["2050", "1200", "20015"], w: "চার অঙ্ক, আর প্রথমটি 2।" },
        { q: "session target কী জানায়?", o: ["ফোনের নম্বর", "অফিসের নাম", "অন্য এক্সচেঞ্জের ঠিকানা"], w: "কল এই ঠিকানায় পাঠানো হয়।" },
        { q: "1002-এর জন্য Router0-র dial-peer লাগে না কেন?", o: ["1002 তার নিজের ফোন", "1002 খুব ছোট", "Switch তা করে"], w: "এই নম্বর সে নিজেই ephone-dn দিয়ে বানিয়েছে।" },
        { q: "প্রথম কলের আগে কী চলতে হবে?", o: ["Web server", "নেটওয়ার্ক দুটির মাঝের সাধারণ পথ", "Wi-Fi"], w: "তাই আমরা আগে ping করেছি।" }
      ],
      ask: [
        ["POTS আর VoIP dial-peer-এর তফাত কী?", "POTS router-এর voice পোর্টের দিকে যায়, যেমন পুরোনো টেলিফোন লাইন। VoIP একটি IP ঠিকানার দিকে যায়।"],
        ["destination-pattern 2... মানে কী?", "চার অঙ্কের প্রতিটি নম্বর যা 2 দিয়ে শুরু। একটি বিন্দু ঠিক একটি অঙ্কের জায়গা।"],
        ["দুটি dial-peer মিললে কোনটি জেতে?", "যার মিল সবচেয়ে লম্বা। নম্বর 2001-এর জন্য 20.. pattern জেতে 2...-এর বিরুদ্ধে।"],
        ["দুটি router-এর মধ্যে কোন protocol কথা বলে?", "সাধারণত H.323, কল শুরু হয় TCP পোর্ট 1720-তে। session protocol sipv2 command দিলে তা হয় SIP।"],
        ["Toll bypass কী?", "অফিসের মধ্যে কল কোম্পানির নিজের data লাইন দিয়ে যায়, বাইরের টেলিফোন নেটওয়ার্ক দিয়ে নয়। এতে টাকা বাঁচে।"],
        ["লম্বা লাইনে কল খারাপ হয় কেন?", "এক দিকে 150 millisecond-এর বেশি দেরি, বদলাতে থাকা দেরি, যাকে jitter বলে, আর প্রায় এক শতাংশের বেশি হারানো packet।"]
      ]
    }
  };
}
