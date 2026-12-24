{
  const N = ["Router0", "Switch0", "Phone0", "PC0", "Router1", "Switch1", "Phone2", "Server0", "link"], A = [...N, "Router0.ip", "Router1.ip", "Phone0.ip", "Phone2.ip"], C = [...A, "PC0.ip"], F = [...C, "Server0.ip"];
  const X = "00E0.F958.9702", Y = "0090.0CE1.EA02", R0 = "00E0.F958.9701", R1 = "0090.0CE1.EA01", P = "0001.C778.6613", S = "0001.9791.36A4", p = "192.168.10.4", s = "192.168.20.50";
  const go = ["PC0", "Server0"], back = ["Server0", "PC0"], call = m => ["Router0", "Router1", m], hop = [X, Y, 255, "10.0.0.1", "10.0.0.2"];
  window.LAB = {
    title: "QoS for voice",
    goal: "Let voice go first when the line between two offices is full.",
    example: "On a full road an ambulance may pass, and all other cars wait a moment.",
    need: "Your network from Lab 56, one PC and one server",
    file: "57-voice-qos.pkt", audio: true, z: .62,
    nodes: {
      Router0: { x: 150, y: 112, kind: "router", ip: "192.168.10.1", mac: R0 }, Switch0: { x: 150, y: 188, kind: "switch" }, Phone0: { x: 50, y: 172, kind: "ipphone", ip: "192.168.10.2", mac: "0001.648D.43B7" }, PC0: { x: 250, y: 172, ip: p, mac: P },
      Router1: { x: 550, y: 112, kind: "router", ip: "192.168.20.1", mac: R1 }, Switch1: { x: 550, y: 188, kind: "switch" }, Server0: { x: 450, y: 172, kind: "server", ip: s, mac: S }, Phone2: { x: 650, y: 172, kind: "ipphone", ip: "192.168.20.2", mac: "0060.70D8.8C0D" }
    },
    links: [["Router0", "Switch0"], ["Phone0", "Switch0"], ["PC0", "Switch0"], ["Router1", "Switch1"], ["Phone2", "Switch1"], ["Server0", "Switch1"], ["Router0", "Router1"]],
    idea: [
      { t: "Why do we need this?", say: "Somebody copies a very big file to the other office. At the same time you are on the phone. Suddenly the voice breaks into pieces, and you hear only every second word. The line is full. The file does not mind waiting, but your voice does.", w: ["Big file: can wait", "Voice: cannot wait"],
        draw: [{ k: "row", x: 120, y: 140, t: 0, at: 2 }, { k: "row", x: 120, y: 250, t: 1, no: true, at: 6 }] },
      { t: "The ambulance", say: "Think of a road full of cars. Then comes an ambulance. All cars go to the side, and the ambulance passes. Nobody builds a new road for it. The road stays the same, only the order changes. This is quality of service, or QoS for short.", w: ["Voice first", "File, mail, web"],
        draw: [{ k: "road", x: 50, y: 215, x2: 590, y2: 215, at: .4 }, { k: "part", x: 320, y: 100, w: 300, h: 70, key: 1, t: 0, at: 4 }, { k: "part", x: 320, y: 330, w: 300, h: 70, t: 1, at: 7 }, { k: "go", icon: "box", x: 80, y: 200, x2: 560, y2: 200, at: 5 }] },
      { t: "Two queues", say: "Where does a packet wait? In front of the narrow line, inside the router. We make two queues there. The voice queue is always served first. When it is empty, it is the turn of all others.", w: ["Queue 1: voice", "Queue 2: all others"],
        draw: [{ k: "part", x: 200, y: 130, w: 300, h: 70, key: 1, t: 0, at: 5 }, { k: "part", x: 200, y: 260, w: 300, h: 70, t: 1, at: 6 }, { k: "router", x: 480, y: 195, t: "Router", at: 2 }, { k: "go", icon: "box", x: 350, y: 130, x2: 450, y2: 180, at: 7 }, { k: "go", icon: "letter", x: 350, y: 260, x2: 450, y2: 210, at: 10 }] },
      { t: "How does it know voice?", say: "The ambulance has a blue light. A voice packet can have a light too. It is a small number in the packet, and it is called DSCP. For voice the number is 46, also called EF. If the light is missing, the router looks at other things, such as the address.", w: ["EF = 46", "No mark? Look at the address"],
        draw: [{ k: "part", x: 320, y: 130, w: 280, h: 90, f: 34, key: 1, t: 0, at: 5 }, { k: "text", x: 320, y: 270, t: 1, at: 11 }] },
      { t: "Three building blocks", say: "Cisco needs three small steps. The class map says what voice is. The policy map says what happens with it. And the service policy puts the rule on a port. First who, then what, then where.", w: ["class-map: who?", "policy-map: what?", "service-policy: where?"],
        draw: [{ k: "row", x: 120, y: 110, t: 0, at: 3 }, { k: "row", x: 120, y: 200, t: 1, at: 5 }, { k: "row", x: 120, y: 290, t: 2, at: 7.5 }] },
      { t: "Our plan", say: "We make the rule and look at its counters. First they stay at zero, because our call has no light. So we improve the rule. Then the call goes into the fast queue, and the ping of the PC does not.", w: ["Make the rule", "Counter stays at 0", "Improve the rule", "Call in the fast queue"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 3 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "Add a PC and a server", img: "01-network", hi: [90, 176, 930, 336], show: A, do: ["Open the file from Lab 56.", "PC0 to Switch0 Fa0/3, Server0 to Switch1 Fa0/3."], why: "The PC and the server make the normal traffic. The small drawing here shows only one phone in every office, so that you see more." },
      { t: "Address of the PC", img: "02-pc", hi: [416, 168, 660, 134], show: C, do: ["Open PC0, IP Configuration, and click DHCP."], why: "The router gives it 192.168.10.4. The phones and the PC share the same address list." },
      { t: "Address of the server", img: "03-server", hi: [416, 144, 654, 110], show: F, do: ["Server0: 192.168.20.50", "Default Gateway: 192.168.20.1"], why: "The server stands in the second office." },
      { t: "Who and what", img: "04-policy", hi: [418, 446, 650, 188], show: F, do: ["Open Router0 and write the class and the policy."], cmd: "conf t\nclass-map match-any VOICE\nmatch protocol rtp\nmatch ip dscp ef\nexit\npolicy-map WAN\nclass VOICE\npriority 128\nexit\nclass class-default\nfair-queue\nexit\nexit", why: "The class VOICE is everything that is RTP or has the mark EF. It gets up to 128 kilobits per second in the fast queue. Class-default is all the rest." },
      { t: "Where", img: "05-zero", hi: [418, 230, 650, 380], show: F, do: ["Put the rule on the port towards the other office.", "Look at the counters."], cmd: "int fa0/1\nservice-policy output WAN\nend\nshow policy-map int fa0/1", why: "Output, because packets wait before they leave the router. All counters are still zero." },
      { t: "Normal traffic", img: "06-ping", hi: [420, 150, 420, 196], show: F, do: ["Ping the server from PC0."], cmd: "ping 192.168.20.50", why: "The first answer may be missing, the others come. TTL 126 means two routers on the way. These pings are not voice.",
        flow: [["PC0", "Switch0", "ICMP", "Server, are you there?", "req", go, [P, R0, 128, p, s]], ["Switch0", "Router0", "ICMP", "To the other office.", "req", go, [P, R0, 128, p, s]], ["Router0", "Router1", "ICMP", "Normal queue.", "req", go, [X, Y, 127, p, s]], ["Router1", "Switch1", "ICMP", "To the server.", "req", go, [R1, S, 126, p, s]], ["Switch1", "Server0", "ICMP", "For you.", "req", go, [R1, S, 126, p, s]], ["Server0", "Switch1", "ICMP", "Yes, I am here.", "rep", back, [S, R1, 128, s, p]], ["Switch1", "Router1", "ICMP", "Back to the first office.", "rep", back, [S, R1, 128, s, p]], ["Router1", "Router0", "ICMP", "Back.", "rep", back, [Y, X, 127, s, p]], ["Router0", "Switch0", "ICMP", "Your answer.", "rep", back, [R0, P, 126, s, p]], ["Switch0", "PC0", "ICMP", "Your answer.", "rep", back, [R0, P, 126, s, p]]] },
      { t: "A call", img: "07-call", hi: [740, 160, 210, 116], show: F, do: ["Dial 2001 on IP Phone0 and pick up IP Phone2.", "Press Do, Re or Mi if you like."], why: "The phone says Connected. Now we have a call and a ping, and we can compare them." },
      { t: "Zero for voice?", img: "08-counters", hi: [440, 210, 440, 296], show: F, do: ["Look at the counters again."], cmd: "show policy-map int fa0/1", why: "VOICE has 0 packets, class-default has 25. So our call went into the normal queue! Between the two exchanges it carries no mark here. The rule was right, but nobody fits into it.",
        flow: [["Router0", "Router1", "H323", "I have no blue light.", "req", call("Call, without a mark"), hop]] },
      { t: "A better description", img: "09-list", hi: [418, 332, 420, 290], show: F, do: ["Describe the call by its way: everything to the other exchange.", "Add this list to the class."], cmd: "conf t\naccess-list 110 permit udp any host 10.0.0.2\naccess-list 110 permit tcp any host 10.0.0.2\nclass-map match-any VOICE\nmatch access-group 110\nend\nshow access-lists\nshow class-map\nshow policy-map", why: "The address 10.0.0.2 is the other exchange. Only calls go there. Pings go to the server, so they do not fit." },
      { t: "The call is found", img: "10-better", hi: [440, 210, 440, 296], show: F, do: ["Look at the counters."], cmd: "show policy-map int fa0/1", why: "VOICE now has 16 packets, and they came in through access-group 110. The call uses the fast queue.",
        flow: [["Router0", "Router1", "H323", "I go to the other exchange.", "req", call("Call, found by the list"), hop]] },
      { t: "Remember the numbers", img: "11-before", hi: [440, 210, 440, 296], show: F, do: ["Read both counters once more."], cmd: "show policy-map int fa0/1", why: "VOICE 41, class-default 44. Now we send exactly four pings." },
      { t: "The proof", img: "12-after", hi: [440, 210, 440, 296], show: F, do: ["Send one ping command from PC0, that is four packets.", "Read the counters, then save the file."], why: "Class-default went from 44 to 48: exactly our four pings. VOICE grew by three on its own, because the exchanges stay in touch during a call. Packet Tracer counts the call set-up and these messages, but not the sounds Do, Re, Mi. In a real network the voice itself carries the mark EF, and the line match ip dscp ef finds it." }
    ],
    fix: [["All counters stay at zero", "Is the service-policy on the right port, and is it output? show policy-map int fa0/1 must show WAN."], ["Only class-default grows", "Nothing fits into your class. Look at show class-map, and describe the voice in another way."], ["The voice is still bad", "The rule must be on both sides of the line. Each router decides only for the packets that it sends."], ["The call does not work any more", "QoS does not block anything. Look at the dial-peers and at the way, as in Lab 56."]],
    quiz: ["The line is empty at night. What does QoS do then?", "Nothing that you could notice. If nobody waits, there is no order to change. QoS helps only when the line is full."],
    test: [
      { q: "What does QoS change?", o: ["The speed of the line", "The order in which packets go", "The addresses"], a: 1, w: "The road stays the same, only the order changes." },
      { q: "Which block says who is voice?", o: ["class-map", "policy-map", "service-policy"], a: 0, w: "First who, then what, then where." },
      { q: "What does priority 128 mean?", o: ["128 calls", "128 seconds", "Up to 128 kilobits per second go first"], a: 2, w: "More than that is dropped when the line is full, so the others get something too." },
      { q: "What is DSCP EF?", o: ["A mark for voice in the packet", "A cable", "A telephone number"], a: 0, w: "EF is the number 46." },
      { q: "Why was VOICE at zero at first?", o: ["The phone was broken", "The call carried no mark that fits", "The line was empty"], a: 1, w: "So we found the call by its address." }
    ],
    ask: [
      ["What are the main steps of QoS?", "Classification and marking, queueing, shaping and policing, and avoiding congestion, for example with WRED."],
      ["What is LLQ?", "Low Latency Queueing. One strict priority queue for voice together with fair queues for the rest. The priority queue has a limit, so it cannot block all others."],
      ["What is the difference between shaping and policing?", "Shaping keeps packets that are too many and sends them a little later. Policing drops them or changes their mark."],
      ["Which values are good for voice?", "Delay under 150 milliseconds in one direction, jitter under 30 milliseconds and less than one percent loss."],
      ["Where should you mark the packets?", "As near to the source as possible, for example on the IP phone or the access switch. The place where you believe the marks is called trust boundary."],
      ["What is the difference between CoS and DSCP?", "CoS has 3 bits in the VLAN tag and lives only on trunks. DSCP has 6 bits in the IP header and stays all the way."]
    ],
    hi: {
      title: "आवाज़ के लिए QoS", goal: "जब दो दफ़्तरों के बीच की लाइन भरी हो, तब आवाज़ को पहले जाने दें।",
      example: "भरी सड़क पर ambulance को रास्ता मिलता है, और बाक़ी गाड़ियाँ थोड़ा रुकती हैं।", need: "लैब 56 का आपका नेटवर्क, एक PC और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "कोई दूसरे दफ़्तर में बहुत बड़ी फ़ाइल भेज रहा है। उसी समय आप फ़ोन पर हैं। अचानक आवाज़ टूटने लगती है, और आपको हर दूसरा शब्द ही सुनाई देता है। लाइन भरी है। फ़ाइल को इंतज़ार से फ़र्क़ नहीं पड़ता, पर आपकी आवाज़ को पड़ता है।", w: ["बड़ी फ़ाइल: रुक सकती है", "आवाज़: नहीं रुक सकती"] },
        { t: "Ambulance", say: "गाड़ियों से भरी सड़क सोचिए। तभी ambulance आती है। सब गाड़ियाँ किनारे होती हैं, और ambulance निकल जाती है। उसके लिए कोई नई सड़क नहीं बनाता। सड़क वही रहती है, सिर्फ़ क्रम बदलता है। यही quality of service है, छोटा नाम QoS।", w: ["आवाज़ पहले", "फ़ाइल, मेल, web"] },
        { t: "दो क़तारें", say: "Packet कहाँ रुकता है? पतली लाइन के पहले, router के अंदर। वहाँ हम दो क़तारें बनाते हैं। आवाज़ की क़तार हमेशा पहले जाती है। जब वह ख़ाली हो, तब बाक़ी सबकी बारी है।", w: ["क़तार 1: आवाज़", "क़तार 2: बाक़ी सब"] },
        { t: "वह आवाज़ को कैसे पहचानता है?", say: "Ambulance पर नीली बत्ती होती है। आवाज़ के packet पर भी बत्ती हो सकती है। वह packet में एक छोटा नंबर है, जिसे DSCP कहते हैं। आवाज़ के लिए नंबर 46 है, उसे EF भी कहते हैं। बत्ती न हो, तो router दूसरी चीज़ें देखता है, जैसे पता।", w: ["EF = 46", "निशान नहीं? पता देखो"] },
        { t: "तीन हिस्से", say: "Cisco में तीन छोटे क़दम हैं। class map बताता है कि आवाज़ कौन है। policy map बताता है कि उसके साथ क्या होगा। और service policy नियम को पोर्ट पर लगाता है। पहले कौन, फिर क्या, फिर कहाँ।", w: ["class-map: कौन?", "policy-map: क्या?", "service-policy: कहाँ?"] },
        { t: "हमारी योजना", say: "हम नियम बनाते हैं और उसके counter देखते हैं। पहले वे शून्य रहते हैं, क्योंकि हमारी कॉल पर बत्ती नहीं है। तो हम नियम सुधारते हैं। फिर कॉल तेज़ क़तार में जाती है, और PC का ping नहीं।", w: ["नियम बनाएँ", "Counter 0 रहता है", "नियम सुधारें", "कॉल तेज़ क़तार में"] }
      ],
      steps: [
        { t: "PC और server जोड़ें", do: ["लैब 56 की फ़ाइल खोलें।", "PC0 को Switch0 Fa0/3 से, Server0 को Switch1 Fa0/3 से जोड़ें।"], why: "PC और server सामान्य traffic बनाते हैं। यहाँ छोटी तस्वीर में हर दफ़्तर का एक ही फ़ोन है, ताकि साफ़ दिखे।" },
        { t: "PC का पता", do: ["PC0, IP Configuration खोलें और DHCP पर क्लिक करें।"], why: "Router उसे 192.168.10.4 देता है। फ़ोन और PC पतों की एक ही सूची लेते हैं।" },
        { t: "Server का पता", do: ["Server0: 192.168.20.50", "Default Gateway: 192.168.20.1"], why: "Server दूसरे दफ़्तर में है।" },
        { t: "कौन और क्या", do: ["Router0 खोलें और class और policy लिखें।"], why: "class VOICE यानी हर वह चीज़ जो RTP है या जिस पर EF निशान है। उसे तेज़ क़तार में 128 kilobit प्रति सेकंड तक मिलता है। class-default यानी बाक़ी सब।" },
        { t: "कहाँ", do: ["नियम को दूसरे दफ़्तर की तरफ़ वाले पोर्ट पर लगाएँ।", "Counter देखें।"], why: "output, क्योंकि packet router से निकलने से पहले रुकते हैं। सब counter अभी शून्य हैं।" },
        { t: "सामान्य traffic", do: ["PC0 से server को ping करें।"], why: "पहला जवाब छूट सकता है, बाक़ी आते हैं। TTL 126 यानी रास्ते में दो router। ये ping आवाज़ नहीं हैं।", say: ["Server, क्या आप वहाँ हैं?", "दूसरे दफ़्तर को।", "सामान्य क़तार।", "Server को।", "आपके लिए।", "हाँ, मैं यहाँ हूँ।", "वापस पहले दफ़्तर को।", "वापस।", "आपका जवाब।", "आपका जवाब।"] },
        { t: "एक कॉल", do: ["IP Phone0 पर 2001 दबाएँ और IP Phone2 उठाएँ।", "चाहें तो Do, Re या Mi दबाएँ।"], why: "फ़ोन पर Connected है। अब कॉल और ping दोनों हैं, और हम तुलना कर सकते हैं।" },
        { t: "आवाज़ का शून्य?", do: ["Counter फिर देखें।"], why: "VOICE में 0 packet, class-default में 25। यानी हमारी कॉल सामान्य क़तार में गई! दोनों एक्सचेंज के बीच उस पर यहाँ कोई निशान नहीं होता। नियम ठीक था, पर उसमें कोई बैठता नहीं।", say: ["मुझ पर नीली बत्ती नहीं है।"] },
        { t: "बेहतर पहचान", do: ["कॉल को उसके रास्ते से पहचानें: जो भी दूसरे एक्सचेंज को जाता है।", "यह सूची class में जोड़ें।"], why: "पता 10.0.0.2 दूसरा एक्सचेंज है। वहाँ सिर्फ़ कॉल जाती हैं। ping server को जाते हैं, इसलिए वे नहीं बैठते।" },
        { t: "कॉल मिल गई", do: ["Counter देखें।"], why: "VOICE में अब 16 packet हैं, और वे access-group 110 से आए। कॉल तेज़ क़तार लेती है।", say: ["मैं दूसरे एक्सचेंज को जाता हूँ।"] },
        { t: "नंबर याद रखें", do: ["दोनों counter एक बार और पढ़ें।"], why: "VOICE 41, class-default 44। अब हम ठीक चार ping भेजते हैं।" },
        { t: "सबूत", do: ["PC0 से एक ping command भेजें, यानी चार packet।", "Counter पढ़ें, फिर फ़ाइल सेव करें।"], why: "class-default 44 से 48 हुआ: ठीक हमारे चार ping। VOICE ख़ुद तीन बढ़ा, क्योंकि कॉल के दौरान एक्सचेंज संपर्क में रहते हैं। Packet Tracer कॉल का शुरू होना और ये संदेश गिनता है, पर Do, Re, Mi की ध्वनि नहीं। असली नेटवर्क में आवाज़ पर ख़ुद EF निशान होता है, और match ip dscp ef लाइन उसे ढूँढ लेती है।" }
      ],
      fix: [["सब counter शून्य रहते हैं", "क्या service-policy सही पोर्ट पर है, और output है? show policy-map int fa0/1 में WAN दिखना चाहिए।"], ["सिर्फ़ class-default बढ़ता है", "आपकी class में कुछ नहीं बैठता। show class-map देखें, और आवाज़ को दूसरे तरीक़े से पहचानें।"], ["आवाज़ अब भी ख़राब है", "नियम लाइन के दोनों सिरों पर चाहिए। हर router सिर्फ़ अपने भेजे packet का फ़ैसला करता है।"], ["कॉल अब नहीं लगती", "QoS कुछ नहीं रोकता। dial-peer और रास्ता देखें, जैसे लैब 56 में।"]],
      quiz: ["रात में लाइन ख़ाली है। तब QoS क्या करता है?", "ऐसा कुछ नहीं जो आपको पता चले। कोई रुका ही नहीं, तो क्रम क्या बदलेगा। QoS तभी मदद करता है जब लाइन भरी हो।"],
      test: [
        { q: "QoS क्या बदलता है?", o: ["लाइन की गति", "Packet के जाने का क्रम", "पते"], w: "सड़क वही रहती है, सिर्फ़ क्रम बदलता है।" },
        { q: "कौन-सा हिस्सा बताता है कि आवाज़ कौन है?", o: ["class-map", "policy-map", "service-policy"], w: "पहले कौन, फिर क्या, फिर कहाँ।" },
        { q: "priority 128 का मतलब क्या है?", o: ["128 कॉल", "128 सेकंड", "128 kilobit प्रति सेकंड तक पहले जाता है"], w: "लाइन भरी हो, तो इससे ज़्यादा गिरा दिया जाता है, ताकि बाक़ी को भी कुछ मिले।" },
        { q: "DSCP EF क्या है?", o: ["Packet में आवाज़ का निशान", "एक केबल", "एक टेलीफ़ोन नंबर"], w: "EF नंबर 46 है।" },
        { q: "VOICE पहले शून्य क्यों था?", o: ["फ़ोन ख़राब था", "कॉल पर वह निशान नहीं था जो बैठे", "लाइन ख़ाली थी"], w: "इसलिए हमने कॉल को उसके पते से पहचाना।" }
      ],
      ask: [
        ["QoS के मुख्य क़दम कौन-से हैं?", "पहचानना और निशान लगाना, क़तार बनाना, shaping और policing, और भीड़ से बचना, जैसे WRED से।"],
        ["LLQ क्या है?", "Low Latency Queueing। आवाज़ के लिए एक पक्की priority क़तार, और बाक़ी के लिए बराबरी वाली क़तारें। Priority क़तार की सीमा होती है, ताकि वह सबको न रोके।"],
        ["Shaping और policing में क्या फ़र्क़ है?", "Shaping ज़्यादा packet रखकर थोड़ी देर बाद भेजता है। Policing उन्हें गिरा देता है या निशान बदल देता है।"],
        ["आवाज़ के लिए कौन-से मान अच्छे हैं?", "एक दिशा में देरी 150 millisecond से कम, jitter 30 millisecond से कम, और एक प्रतिशत से कम नुक़सान।"],
        ["Packet पर निशान कहाँ लगाना चाहिए?", "शुरुआत के जितना पास हो सके, जैसे IP फ़ोन या access switch पर। जहाँ से हम निशान पर भरोसा करते हैं, उसे trust boundary कहते हैं।"],
        ["CoS और DSCP में क्या फ़र्क़ है?", "CoS VLAN tag में 3 bit है और सिर्फ़ trunk पर रहता है। DSCP IP header में 6 bit है और पूरे रास्ते साथ रहता है।"]
      ]
    },
    bn: {
      title: "আওয়াজের জন্য QoS", goal: "দুই অফিসের মাঝের লাইন ভরা থাকলে আওয়াজকে আগে যেতে দিন।",
      example: "ভরা রাস্তায় ambulance পথ পায়, আর বাকি গাড়ি একটু অপেক্ষা করে।", need: "ল্যাব 56-এর আপনার নেটওয়ার্ক, একটি PC আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "কেউ অন্য অফিসে খুব বড় একটি ফাইল পাঠাচ্ছে। একই সময়ে আপনি ফোনে কথা বলছেন। হঠাৎ গলা ভেঙে ভেঙে যায়, আপনি একটি শব্দ শোনেন, একটি শোনেন না। লাইন ভরা। ফাইল অপেক্ষা করতে পারে, আপনার গলা পারে না।", w: ["বড় ফাইল: অপেক্ষা করতে পারে", "আওয়াজ: পারে না"] },
        { t: "Ambulance", say: "গাড়িতে ভরা একটি রাস্তা ভাবুন। তখন ambulance আসে। সব গাড়ি পাশে সরে, আর ambulance চলে যায়। তার জন্য কেউ নতুন রাস্তা বানায় না। রাস্তা একই থাকে, শুধু ক্রম বদলায়। এটাই quality of service, ছোট নাম QoS।", w: ["আওয়াজ আগে", "ফাইল, মেল, web"] },
        { t: "দুটি সারি", say: "Packet কোথায় অপেক্ষা করে? সরু লাইনের আগে, router-এর ভেতরে। সেখানে আমরা দুটি সারি বানাই। আওয়াজের সারি সবসময় আগে যায়। সেটি ফাঁকা হলে বাকি সবার পালা।", w: ["সারি 1: আওয়াজ", "সারি 2: বাকি সব"] },
        { t: "সে আওয়াজ চেনে কীভাবে?", say: "Ambulance-এর নীল আলো থাকে। আওয়াজের packet-এরও আলো থাকতে পারে। সেটি packet-এর ভেতরে একটি ছোট নম্বর, নাম DSCP। আওয়াজের জন্য নম্বরটি 46, একে EF-ও বলে। আলো না থাকলে router অন্য কিছু দেখে, যেমন ঠিকানা।", w: ["EF = 46", "চিহ্ন নেই? ঠিকানা দেখো"] },
        { t: "তিনটি অংশ", say: "Cisco-তে তিনটি ছোট ধাপ। class map বলে আওয়াজ কে। policy map বলে তার সঙ্গে কী হবে। আর service policy নিয়মটি পোর্টে বসায়। আগে কে, তারপর কী, তারপর কোথায়।", w: ["class-map: কে?", "policy-map: কী?", "service-policy: কোথায়?"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা নিয়ম বানাই আর তার counter দেখি। প্রথমে সেগুলি শূন্য থাকে, কারণ আমাদের কলের আলো নেই। তাই নিয়মটি ভালো করি। তখন কল দ্রুত সারিতে যায়, আর PC-র ping যায় না।", w: ["নিয়ম বানান", "Counter 0 থাকে", "নিয়ম ভালো করুন", "কল দ্রুত সারিতে"] }
      ],
      steps: [
        { t: "PC আর server যোগ করুন", do: ["ল্যাব 56-এর ফাইল খুলুন।", "PC0 থেকে Switch0 Fa0/3, Server0 থেকে Switch1 Fa0/3।"], why: "PC আর server সাধারণ traffic তৈরি করে। এখানের ছোট ছবিতে প্রতি অফিসের একটি করে ফোন আছে, যাতে পরিষ্কার দেখা যায়।" },
        { t: "PC-র ঠিকানা", do: ["PC0, IP Configuration খুলে DHCP-তে ক্লিক করুন।"], why: "Router তাকে দেয় 192.168.10.4। ফোন আর PC একই ঠিকানার তালিকা নেয়।" },
        { t: "Server-এর ঠিকানা", do: ["Server0: 192.168.20.50", "Default Gateway: 192.168.20.1"], why: "Server আছে দ্বিতীয় অফিসে।" },
        { t: "কে আর কী", do: ["Router0 খুলে class আর policy লিখুন।"], why: "class VOICE হলো যা কিছু RTP বা যার EF চিহ্ন আছে। দ্রুত সারিতে সে পায় প্রতি সেকেন্ডে 128 kilobit পর্যন্ত। class-default হলো বাকি সব।" },
        { t: "কোথায়", do: ["নিয়মটি অন্য অফিসের দিকের পোর্টে বসান।", "Counter দেখুন।"], why: "output, কারণ packet router ছাড়ার আগে অপেক্ষা করে। সব counter এখনও শূন্য।" },
        { t: "সাধারণ traffic", do: ["PC0 থেকে server-কে ping করুন।"], why: "প্রথম উত্তরটি নাও আসতে পারে, বাকিগুলি আসে। TTL 126 মানে পথে দুটি router। এই ping আওয়াজ নয়।", say: ["Server, আপনি কি আছেন?", "অন্য অফিসে।", "সাধারণ সারি।", "Server-এর দিকে।", "আপনার জন্য।", "হ্যাঁ, আমি আছি।", "প্রথম অফিসে ফেরত।", "ফেরত।", "আপনার উত্তর।", "আপনার উত্তর।"] },
        { t: "একটি কল", do: ["IP Phone0-তে 2001 টিপুন আর IP Phone2 তুলুন।", "চাইলে Do, Re বা Mi টিপুন।"], why: "ফোনে লেখা Connected। এখন কল আর ping দুটিই আছে, আমরা তুলনা করতে পারি।" },
        { t: "আওয়াজের শূন্য?", do: ["Counter আবার দেখুন।"], why: "VOICE-এ 0 packet, class-default-এ 25। মানে আমাদের কল সাধারণ সারিতে গেছে! দুই এক্সচেঞ্জের মাঝে এখানে তার কোনো চিহ্ন থাকে না। নিয়ম ঠিক ছিল, কিন্তু কেউ তাতে মেলেনি।", say: ["আমার নীল আলো নেই।"] },
        { t: "আরও ভালো বর্ণনা", do: ["কলকে তার পথ দিয়ে চিনুন: যা কিছু অন্য এক্সচেঞ্জে যায়।", "এই তালিকা class-এ যোগ করুন।"], why: "10.0.0.2 ঠিকানাটি অন্য এক্সচেঞ্জ। সেখানে শুধু কল যায়। Ping যায় server-এ, তাই তারা মেলে না।" },
        { t: "কল পাওয়া গেছে", do: ["Counter দেখুন।"], why: "VOICE-এ এখন 16 packet, আর সেগুলি এসেছে access-group 110 দিয়ে। কল দ্রুত সারি ব্যবহার করছে।", say: ["আমি অন্য এক্সচেঞ্জে যাচ্ছি।"] },
        { t: "সংখ্যাগুলি মনে রাখুন", do: ["দুটি counter আরেকবার পড়ুন।"], why: "VOICE 41, class-default 44। এবার আমরা ঠিক চারটি ping পাঠাই।" },
        { t: "প্রমাণ", do: ["PC0 থেকে একটি ping command দিন, মানে চারটি packet।", "Counter পড়ুন, তারপর ফাইল সেভ করুন।"], why: "class-default 44 থেকে 48 হলো: ঠিক আমাদের চারটি ping। VOICE নিজেই তিন বাড়ল, কারণ কলের সময় এক্সচেঞ্জ দুটি যোগাযোগ রাখে। Packet Tracer কল শুরু হওয়া আর এই বার্তাগুলি গোনে, কিন্তু Do, Re, Mi-র সুর গোনে না। আসল নেটওয়ার্কে আওয়াজের নিজেরই EF চিহ্ন থাকে, আর match ip dscp ef লাইন তা খুঁজে পায়।" }
      ],
      fix: [["সব counter শূন্য থাকে", "service-policy কি ঠিক পোর্টে আছে, আর output কি? show policy-map int fa0/1-এ WAN দেখা উচিত।"], ["শুধু class-default বাড়ে", "আপনার class-এ কিছুই মেলে না। show class-map দেখুন, আর আওয়াজকে অন্যভাবে চিনুন।"], ["আওয়াজ এখনও খারাপ", "নিয়মটি লাইনের দুদিকেই চাই। প্রতিটি router শুধু নিজের পাঠানো packet-এর সিদ্ধান্ত নেয়।"], ["কল আর হয় না", "QoS কিছু আটকায় না। dial-peer আর পথ দেখুন, যেমন ল্যাব 56-এ।"]],
      quiz: ["রাতে লাইন ফাঁকা। তখন QoS কী করে?", "এমন কিছু নয় যা আপনি টের পাবেন। কেউ অপেক্ষায় নেই, তাই ক্রম বদলানোরও কিছু নেই। লাইন ভরা থাকলে তবেই QoS কাজে লাগে।"],
      test: [
        { q: "QoS কী বদলায়?", o: ["লাইনের গতি", "Packet যাওয়ার ক্রম", "ঠিকানা"], w: "রাস্তা একই থাকে, শুধু ক্রম বদলায়।" },
        { q: "কোন অংশ বলে আওয়াজ কে?", o: ["class-map", "policy-map", "service-policy"], w: "আগে কে, তারপর কী, তারপর কোথায়।" },
        { q: "priority 128 মানে কী?", o: ["128টি কল", "128 সেকেন্ড", "প্রতি সেকেন্ডে 128 kilobit পর্যন্ত আগে যায়"], w: "লাইন ভরা থাকলে এর বেশি ফেলে দেওয়া হয়, যাতে বাকিরাও কিছু পায়।" },
        { q: "DSCP EF কী?", o: ["Packet-এ আওয়াজের চিহ্ন", "একটি কেবল", "একটি টেলিফোন নম্বর"], w: "EF হলো নম্বর 46।" },
        { q: "VOICE প্রথমে শূন্য ছিল কেন?", o: ["ফোন খারাপ ছিল", "কলে মেলার মতো চিহ্ন ছিল না", "লাইন ফাঁকা ছিল"], w: "তাই আমরা কলকে তার ঠিকানা দিয়ে চিনেছি।" }
      ],
      ask: [
        ["QoS-এর প্রধান ধাপ কী কী?", "চেনা আর চিহ্ন দেওয়া, সারি বানানো, shaping আর policing, আর ভিড় এড়ানো, যেমন WRED দিয়ে।"],
        ["LLQ কী?", "Low Latency Queueing। আওয়াজের জন্য একটি কড়া priority সারি, আর বাকিদের জন্য সমান সারি। Priority সারির সীমা থাকে, যাতে সে সবাইকে আটকে না দেয়।"],
        ["Shaping আর policing-এর তফাত কী?", "Shaping বাড়তি packet রেখে একটু পরে পাঠায়। Policing সেগুলি ফেলে দেয় বা চিহ্ন বদলায়।"],
        ["আওয়াজের জন্য কোন মান ভালো?", "এক দিকে দেরি 150 millisecond-এর কম, jitter 30 millisecond-এর কম, আর হারানো এক শতাংশের কম।"],
        ["Packet-এ চিহ্ন কোথায় দেওয়া উচিত?", "উৎসের যত কাছে সম্ভব, যেমন IP ফোনে বা access switch-এ। যেখান থেকে আমরা চিহ্নে ভরসা করি, তাকে বলে trust boundary।"],
        ["CoS আর DSCP-র তফাত কী?", "CoS হলো VLAN tag-এর 3 bit, থাকে শুধু trunk-এ। DSCP হলো IP header-এর 6 bit, থাকে পুরো পথে।"]
      ]
    }
  };
}
