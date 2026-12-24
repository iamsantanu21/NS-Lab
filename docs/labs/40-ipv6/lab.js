{
  const D = ["PC0", "PC1", "Router0", "Router1", "link"], ALL = [...D, "PC0.ip", "PC1.ip"];
  const A = "0030.A3C1.91A4", B = "000A.F36A.7E22", IA = "2001:DB8:1::10", IB = "2001:DB8:2::10", GA = "2001:DB8:1::1";
  const R00 = "00E0.B06C.D301", R01 = "00E0.B06C.D302", R10 = "0005.5EBD.2E01", R11 = "0005.5EBD.2E02";
  const Q = ["PC0", "PC1"], R = ["PC1", "PC0"];
  window.LAB = {
    title: "IPv6 addressing and static routing",
    goal: "Give the devices the new long addresses, and show the routers the way.",
    example: "A town grows, and one day there are no free phone numbers left. So all numbers get more digits. Then there are enough for everybody.",
    need: "Two 2911 routers, two PCs and three cross-over cables",
    file: "40-ipv6.pkt", audio: true, z: .72,
    nodes: { PC0: { x: 85, y: 176, ip: IA, mac: A }, Router0: { x: 260, y: 130, kind: "router", mac: R00 }, Router1: { x: 440, y: 130, kind: "router", mac: R10 }, PC1: { x: 610, y: 176, ip: IB, mac: B } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "The old addresses, IPv4, have room for about four billion devices. That sounded like a lot. But today every person has a phone, a laptop, a television, and even lamps want an address. The free IPv4 addresses are used up. IPv6 has so many addresses that we can never use them all. That is why the internet is changing to it, step by step.", w: ["IPv4: about 4 billion addresses", "Phones, TVs, lamps: all used up", "IPv6: enough for everything"],
        draw: [{ k: "row", x: 100, y: 95, t: 0, at: 1 }, { k: "row", x: 100, y: 185, no: true, t: 1, at: 12 }, { k: "row", x: 100, y: 275, t: 2, at: 16 }] },
      { t: "Longer phone numbers", say: "Think of a small town long ago. Phone numbers had only three digits. Then the town grew, and all numbers were taken. So the phone company made the numbers longer. The phones still work in the same way. You dial a number and somebody answers. Only the number has more digits. It is the same with IPv6.", w: ["305", "The town grows", "98300 12305", "The phone works as before"],
        draw: [{ k: "phone", x: 120, y: 120, t: "", at: .4 }, { k: "phone", x: 520, y: 120, t: "", at: 9 }, { k: "text", x: 120, y: 220, t: 0, at: 3 }, { k: "text", x: 320, y: 90, t: 1, at: 6 }, { k: "text", x: 520, y: 220, t: 2, at: 10 }, { k: "go", icon: "box", x: 200, y: 130, x2: 440, y2: 130, at: 7 }, { k: "row", x: 160, y: 300, t: 3, at: 13 }] },
      { t: "How to read the address", say: "An IPv6 address has eight groups with colons in between. Besides the digits, the letters A to F are used too. That is long to write, so there are two tricks. First, zeros at the beginning of a group may be left out. Second, one long row of zeros may become two colons. But only one time in an address.", w: ["2001:0db8:0001:0000:0000:0000:0000:0010", "2001:db8:1:0:0:0:0:10", "2001:db8:1::10", "Zeros at the front: leave out", "Row of zeros: two colons"],
        draw: [{ k: "text", x: 320, y: 60, t: 0, at: 2 }, { k: "text", x: 320, y: 115, t: 1, at: 14 }, { k: "text", x: 320, y: 170, t: 2, at: 19 }, { k: "row", x: 120, y: 240, t: 3, at: 14 }, { k: "row", x: 120, y: 310, t: 4, at: 19 }] },
      { t: "Two halves", say: "Most of the time an address is cut in the middle. The first half says which network it is. The second half says which device it is. We write this as slash 64. You do not need a subnet mask any more, and you do not need to calculate much. Every network has the same size, and it is more than big enough.", w: ["2001:db8:1:0", "0:0:0:10", "The network", "The device", "/64"],
        draw: [{ k: "part", x: 190, y: 120, w: 230, h: 76, t: 0, at: 1 }, { k: "part", x: 450, y: 120, w: 230, h: 76, t: 1, at: 1.5 }, { k: "text", x: 190, y: 200, t: 2, at: 5 }, { k: "text", x: 450, y: 200, t: 3, at: 8 }, { k: "text", x: 320, y: 290, t: 4, at: 11 }] },
      { t: "Two addresses on one port", say: "In IPv6 a port normally has two addresses. The first is the global one. With it a device can talk to the whole world. The second is called link-local, and it begins with FE80. The device makes it by itself. It works only on this one cable. The neighbours use it to talk to each other.", w: ["Global: for the whole world", "Link-local: only this cable", "FE80: made by itself"],
        draw: [{ k: "row", x: 110, y: 95, t: 0, at: 4 }, { k: "row", x: 110, y: 185, t: 1, at: 14 }, { k: "row", x: 110, y: 275, t: 2, at: 9 }] },
      { t: "Our plan", say: "We build a small network with two routers and give everybody an IPv6 address. We also let the router hand out an address by itself. Then we see that the ping fails, because the routers do not know the way. At the end we write the way by hand, like in Lab 31.", w: ["Two routers, two PCs", "IPv6 addresses for all", "The ping fails", "Write the way by hand"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the devices and cables", img: "01-cables", hi: [146, 296, 164, 24], show: D, do: ["Open a new file. Place two 2911 routers and two PCs.", "Use the cross-over cable.", "Connect each PC to port Gig0/0 of its router.", "Connect Gig0/1 of Router0 to Gig0/1 of Router1."], why: "A PC directly on a router needs a cross-over cable, just like two routers on one cable." },
      { t: "The finished network", img: "02-network", hi: [26, 222, 366, 228], show: D, do: ["Look at the triangles. They are red."], why: "That is right. The ports of a router are off until we turn them on." },
      { t: "Set up Router0", img: "03-router0", hi: [418, 332, 638, 190], show: D, do: ["Open the CLI tab of Router0. Answer the first question with no.", "Type the commands."], cmd: "enable\nconfigure terminal\nhostname R0\nipv6 unicast-routing\ninterface g0/0\nipv6 address 2001:db8:1::1/64\nno shutdown\ninterface g0/1\nipv6 address 2001:db8:12::1/64\nno shutdown\nend\nwrite memory", why: "The line ipv6 unicast-routing is the most important one. Without it the router does not pass on IPv6 messages. Behind the address we simply write slash 64. There is no long mask." },
      { t: "Set up Router1", img: "04-router1", hi: [418, 304, 638, 190], show: D, do: ["Type the commands on Router1."], cmd: "enable\nconfigure terminal\nhostname R1\nipv6 unicast-routing\ninterface g0/0\nipv6 address 2001:db8:2::1/64\nno shutdown\ninterface g0/1\nipv6 address 2001:db8:12::2/64\nno shutdown\nend\nwrite memory", why: "We have three networks: number 1 on the left, number 2 on the right, and number 12 between the routers. All triangles are green now." },
      { t: "Give PC0 an address by hand", img: "05-pc0", hi: [418, 358, 650, 76], show: [...D, "PC0.ip"], do: ["Open PC0, Desktop, IP Configuration.", "In the lower part, IPv6 Configuration, type the address, the length 64 and the gateway."], why: "The link-local address with FE80 was already there. The PC made it by itself from its MAC address." },
      { t: "Let the router help PC1", img: "06-auto", hi: [418, 332, 650, 102], show: [...D, "PC0.ip"], do: ["Open the same window on PC1.", "Choose Automatic in the IPv6 part and wait a moment."], why: "PC1 got an address without a DHCP server. The router says only: this is network number 2. The PC makes the second half by itself. As gateway it takes the link-local address of the router. This is called SLAAC." },
      { t: "Give PC1 a short address", img: "07-pc1", hi: [418, 358, 650, 76], show: ALL, do: ["Choose Static again.", "Type the address, the length 64 and the gateway."], why: "The automatic address works well, but it is long. For our test we want one that is easy to type." },
      { t: "The ping stops at the router", img: "08-fail", hi: [421, 405, 430, 66], show: ALL, do: ["Open the Command Prompt on PC0.", "Send a ping to the own router, then one to PC1."], cmd: "ping 2001:db8:1::1\nping 2001:db8:2::10", why: "The own router answers. But PC1 cannot be reached. Router0 itself says: Destination host unreachable. It does not know network number 2.",
        flow: [["PC0", "Router0", "ICMP", "To network 2, please.", "req", Q, [A, R00, 128, IA, IB]], ["Router0", "PC0", "ICMP", "I do not know that network.", "rep", ["Router0", "PC0", "Destination unreachable (type 1)"], [R00, A, 255, GA, IA]]] },
      { t: "Look at the ports", img: "09-ports", hi: [418, 472, 446, 92], show: ALL, do: ["Type the command on Router0."], cmd: "show ipv6 interface brief", why: "Each port has two addresses. The one with FE80 is link-local, the other one is ours. The router writes the letters big. Big or small makes no difference." },
      { t: "Write the way on Router0", img: "10-route0", hi: [418, 500, 512, 22], show: ALL, do: ["Type the commands on Router0."], cmd: "configure terminal\nipv6 route 2001:db8:2::/64 2001:db8:12::2\nend\nwrite memory", why: "It is the same idea as in Lab 31. First comes the far network, then the address of the next router. Only the word is ipv6 route and not ip route." },
      { t: "Read the routing table", img: "11-table", hi: [418, 500, 446, 36], show: ALL, do: ["Type the command on Router0."], cmd: "show ipv6 route", why: "The letter S stands for static, written by hand. The way goes over the other router. One direction is ready." },
      { t: "Write the way back on Router1", img: "12-route1", hi: [418, 500, 512, 22], show: ALL, do: ["Type the commands on Router1."], cmd: "configure terminal\nipv6 route 2001:db8:1::/64 2001:db8:12::1\nend\nwrite memory", why: "Do not forget the way back. Without it the message arrives, but the answer gets lost." },
      { t: "The ping works", img: "13-works", hi: [421, 376, 430, 246], show: ALL, do: ["Send the ping from PC0 again and look at the way."], cmd: "ping 2001:db8:2::10\ntracert 2001:db8:2::10", why: "Four answers come back. In the list you see both routers and then PC1. There is no IPv4 address anywhere in this network.",
        flow: [["PC0", "Router0", "ICMP", "To network 2, please.", "req", Q, [A, R00, 128, IA, IB]], ["Router0", "Router1", "ICMP", "Now I know the way.", "req", Q, [R01, R11, 127, IA, IB]], ["Router1", "PC1", "ICMP", "PC1, this is for you.", "req", Q, [R10, B, 126, IA, IB]], ["PC1", "Router1", "ICMP", "I am here!", "rep", R, [B, R10, 128, IB, IA]], ["Router1", "Router0", "ICMP", "I know the way back.", "rep", R, [R11, R01, 127, IB, IA]], ["Router0", "PC0", "ICMP", "Here is your answer.", "rep", R, [R00, A, 126, IB, IA]]] }
    ],
    fix: [["The router does not pass anything on", "Type ipv6 unicast-routing. Without this line a router behaves like a PC in IPv6."], ["The PC gets no automatic address", "The port of the router must be on and have an address with slash 64. Also ipv6 unicast-routing must be there."], ["The router does not take the address", "Look at the colons. Two colons in a row may stand only one time in an address."], ["The ping goes there, but no answer comes", "The way back is missing. Look at show ipv6 route on both routers."]],
    quiz: ["Write this address as short as possible: 2001:0db8:0000:0000:0000:0000:0000:0005", "2001:db8::5. The zeros at the front go away, and the long row of zeros becomes two colons."],
    test: [
      { q: "Why was IPv6 made?", o: ["Because the IPv4 addresses are used up", "Because IPv4 is forbidden", "To make cables cheaper"], a: 0, w: "IPv4 has only about four billion addresses." },
      { q: "How often may two colons in a row stand in one address?", o: ["As often as you like", "One time", "Never"], a: 1, w: "With two such places nobody would know how many zeros belong to each." },
      { q: "How does a link-local address begin?", o: ["2001", "192.168", "FE80"], a: 2, w: "It works only on one cable, and the device makes it by itself." },
      { q: "Which command lets the router pass on IPv6 messages?", o: ["ipv6 unicast-routing", "ping", "hostname"], a: 0, w: "It is off when the router is new." },
      { q: "What does slash 64 mean?", o: ["64 PCs", "The first half is the network", "64 routers"], a: 1, w: "An IPv6 address has 128 bits. Half of them name the network." }
    ],
    ask: [
      ["How long is an IPv6 address?", "128 bits, written as eight groups with four hexadecimal digits each. An IPv4 address has 32 bits."],
      ["Which kinds of IPv6 addresses do you know?", "Global unicast from 2000::/3, link-local from FE80::/10, unique local from FC00::/7, multicast from FF00::/8, and the loopback ::1. There is no broadcast in IPv6."],
      ["What replaces ARP in IPv6?", "Neighbor Discovery, a part of ICMPv6. A device sends a neighbor solicitation to a multicast address, and the owner replies with a neighbor advertisement."],
      ["What is SLAAC?", "Stateless address autoconfiguration. The router announces the network with a router advertisement, and the device makes the second half by itself. No DHCP server is needed."],
      ["What is EUI-64?", "A way to make the second half from the MAC address. FFFE is put in the middle, and one bit at the front is turned around. For privacy many systems use random numbers today."],
      ["Which address do you use as the next hop in an IPv6 static route?", "The global address of the next router, or its link-local address. With a link-local address you must also name the exit port, because this address is valid only on one cable."]
    ],
    hi: {
      title: "IPv6 के पते और static route", goal: "Device को नए लंबे पते दें, और router को रास्ता दिखाएँ।",
      example: "एक शहर बढ़ता है, और एक दिन ख़ाली फ़ोन नंबर नहीं बचते। तो सारे नंबर लंबे कर दिए जाते हैं। फिर सबके लिए काफ़ी होते हैं।", need: "दो 2911 router, दो PC और तीन cross-over केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पुराने पते, यानी IPv4, लगभग चार अरब device के लिए हैं। यह बहुत लगता था। पर आज हर आदमी के पास फ़ोन, लैपटॉप और टीवी है, और बल्ब को भी पता चाहिए। IPv4 के ख़ाली पते ख़त्म हो चुके हैं। IPv6 में इतने पते हैं कि हम सब कभी काम में नहीं ला सकते। इसीलिए इंटरनेट धीरे-धीरे उस पर जा रहा है।", w: ["IPv4: लगभग 4 अरब पते", "फ़ोन, टीवी, बल्ब: सब ख़त्म", "IPv6: सबके लिए काफ़ी"] },
        { t: "लंबे फ़ोन नंबर", say: "बहुत पहले का एक छोटा शहर सोचिए। फ़ोन नंबर में सिर्फ़ तीन अंक थे। फिर शहर बढ़ा, और सारे नंबर लग गए। तो फ़ोन कंपनी ने नंबर लंबे कर दिए। फ़ोन अब भी वैसे ही चलता है। आप नंबर मिलाते हैं और कोई उठाता है। बस नंबर में अंक ज़्यादा हैं। IPv6 में भी यही है।", w: ["305", "शहर बढ़ता है", "98300 12305", "फ़ोन पहले जैसा ही चलता है"] },
        { t: "पता कैसे पढ़ें", say: "IPv6 पते में आठ समूह होते हैं, बीच में कोलन। अंकों के साथ A से F तक के अक्षर भी आते हैं। यह लिखने में लंबा है, इसलिए दो तरकीबें हैं। पहली, समूह के शुरू के ज़ीरो छोड़ सकते हैं। दूसरी, ज़ीरो की एक लंबी क़तार की जगह दो कोलन लिख सकते हैं। पर एक पते में सिर्फ़ एक बार।", w: ["2001:0db8:0001:0000:0000:0000:0000:0010", "2001:db8:1:0:0:0:0:10", "2001:db8:1::10", "शुरू के ज़ीरो: छोड़ दें", "ज़ीरो की क़तार: दो कोलन"] },
        { t: "दो आधे हिस्से", say: "ज़्यादातर पता बीच से बँटा होता है। पहला आधा बताता है कि नेटवर्क कौन-सा है। दूसरा आधा बताता है कि device कौन-सा है। इसे हम स्लैश 64 लिखते हैं। अब subnet mask नहीं चाहिए, और ज़्यादा हिसाब भी नहीं। हर नेटवर्क एक ही आकार का है, और वह ज़रूरत से कहीं बड़ा है।", w: ["2001:db8:1:0", "0:0:0:10", "नेटवर्क", "Device", "/64"] },
        { t: "एक पोर्ट पर दो पते", say: "IPv6 में एक पोर्ट के आम तौर पर दो पते होते हैं। पहला global है। इससे device पूरी दुनिया से बात कर सकता है। दूसरे को link-local कहते हैं, और वह FE80 से शुरू होता है। Device उसे ख़ुद बनाता है। वह सिर्फ़ इसी एक केबल पर चलता है। पड़ोसी आपस में बात करने के लिए उसे लेते हैं।", w: ["Global: पूरी दुनिया के लिए", "Link-local: सिर्फ़ यही केबल", "FE80: ख़ुद बनता है"] },
        { t: "हमारी योजना", say: "हम दो router वाला छोटा नेटवर्क बनाएँगे और सबको IPv6 पता देंगे। एक बार router से भी अपने आप पता दिलवाएँगे। फिर देखेंगे कि ping नहीं चलता, क्योंकि router को रास्ता नहीं पता। आख़िर में रास्ता हाथ से लिखेंगे, जैसे लैब 31 में।", w: ["दो router, दो PC", "सबको IPv6 पता", "Ping नहीं चलता", "रास्ता हाथ से लिखें"] }
      ],
      steps: [
        { t: "Device और केबल लगाएँ", do: ["नई फ़ाइल खोलें। दो 2911 router और दो PC रखें।", "Cross-over केबल लें।", "हर PC को उसके router के पोर्ट Gig0/0 से जोड़ें।", "Router0 का Gig0/1, Router1 के Gig0/1 से जोड़ें।"], why: "PC सीधे router से जुड़े, तो cross-over केबल चाहिए, जैसे दो router के बीच।" },
        { t: "तैयार नेटवर्क", do: ["तिकोने देखें। वे लाल हैं।"], why: "यह सही है। Router के पोर्ट तब तक बंद रहते हैं जब तक हम उन्हें चालू न करें।" },
        { t: "Router0 सेट करें", do: ["Router0 का CLI टैब खोलें। पहले सवाल का जवाब no दें।", "कमांड लिखें।"], why: "ipv6 unicast-routing वाली लाइन सबसे ज़रूरी है। उसके बिना router IPv6 संदेश आगे नहीं भेजता। पते के बाद हम बस स्लैश 64 लिखते हैं। कोई लंबा mask नहीं।" },
        { t: "Router1 सेट करें", do: ["Router1 पर कमांड लिखें।"], why: "हमारे तीन नेटवर्क हैं: बाईं तरफ़ नंबर 1, दाईं तरफ़ नंबर 2, और router के बीच नंबर 12। अब सारे तिकोने हरे हैं।" },
        { t: "PC0 को हाथ से पता दें", do: ["PC0, Desktop, IP Configuration खोलें।", "नीचे के हिस्से IPv6 Configuration में पता, लंबाई 64 और gateway लिखें।"], why: "FE80 वाला link-local पता पहले से था। PC ने उसे अपने MAC पते से ख़ुद बनाया।" },
        { t: "PC1 को router से पता दिलाएँ", do: ["PC1 पर वही खिड़की खोलें।", "IPv6 वाले हिस्से में Automatic चुनें और थोड़ा रुकें।"], why: "PC1 को DHCP server के बिना पता मिल गया। Router सिर्फ़ कहता है: यह नेटवर्क नंबर 2 है। दूसरा आधा PC ख़ुद बनाता है। Gateway के लिए वह router का link-local पता लेता है। इसे SLAAC कहते हैं।" },
        { t: "PC1 को छोटा पता दें", do: ["फिर से Static चुनें।", "पता, लंबाई 64 और gateway लिखें।"], why: "अपने आप मिला पता ठीक चलता है, पर लंबा है। जाँच के लिए हमें ऐसा पता चाहिए जो लिखने में आसान हो।" },
        { t: "Ping router पर रुक जाता है", do: ["PC0 पर Command Prompt खोलें।", "पहले अपने router को ping भेजें, फिर PC1 को।"], why: "अपना router जवाब देता है। पर PC1 तक नहीं पहुँचते। Router0 ख़ुद कहता है: Destination host unreachable। वह नेटवर्क नंबर 2 को नहीं जानता।", say: ["नेटवर्क 2 के लिए है।", "मैं वह नेटवर्क नहीं जानता।"] },
        { t: "पोर्ट देखें", do: ["Router0 पर कमांड लिखें।"], why: "हर पोर्ट के दो पते हैं। FE80 वाला link-local है, दूसरा हमारा दिया हुआ। Router अक्षर बड़े लिखता है। बड़े या छोटे से कोई फ़र्क़ नहीं पड़ता।" },
        { t: "Router0 पर रास्ता लिखें", do: ["Router0 पर कमांड लिखें।"], why: "बात वही है जो लैब 31 में थी। पहले दूर का नेटवर्क, फिर अगले router का पता। बस शब्द ip route नहीं, ipv6 route है।" },
        { t: "Routing table पढ़ें", do: ["Router0 पर कमांड लिखें।"], why: "S का मतलब है static, यानी हाथ से लिखा। रास्ता दूसरे router से जाता है। एक दिशा तैयार है।" },
        { t: "Router1 पर वापसी का रास्ता लिखें", do: ["Router1 पर कमांड लिखें।"], why: "वापसी का रास्ता न भूलें। उसके बिना संदेश पहुँचता है, पर जवाब खो जाता है।" },
        { t: "Ping चल गया", do: ["PC0 से ping फिर भेजें और रास्ता देखें।"], why: "चारों जवाब आए। सूची में दोनों router दिखते हैं और फिर PC1। इस नेटवर्क में कहीं भी IPv4 पता नहीं है।", say: ["नेटवर्क 2 के लिए है।", "अब मुझे रास्ता पता है।", "PC1, यह तुम्हारे लिए है।", "मैं यहाँ हूँ!", "मुझे वापसी का रास्ता पता है।", "यह रहा आपका जवाब।"] }
      ],
      fix: [["Router कुछ भी आगे नहीं भेजता", "ipv6 unicast-routing लिखें। इस लाइन के बिना router IPv6 में PC जैसा रहता है।"], ["PC को अपने आप पता नहीं मिलता", "Router का पोर्ट चालू होना चाहिए और उस पर स्लैश 64 वाला पता। ipv6 unicast-routing भी चाहिए।"], ["Router पता नहीं लेता", "कोलन देखें। एक साथ दो कोलन एक पते में सिर्फ़ एक बार आ सकते हैं।"], ["Ping जाता है, पर जवाब नहीं आता", "वापसी का रास्ता नहीं है। दोनों router पर show ipv6 route देखें।"]],
      quiz: ["इस पते को सबसे छोटा लिखें: 2001:0db8:0000:0000:0000:0000:0000:0005", "2001:db8::5। शुरू के ज़ीरो हट जाते हैं, और ज़ीरो की लंबी क़तार दो कोलन बन जाती है।"],
      test: [
        { q: "IPv6 क्यों बनाया गया?", o: ["क्योंकि IPv4 के पते ख़त्म हो गए", "क्योंकि IPv4 मना है", "केबल सस्ती करने के लिए"], w: "IPv4 में सिर्फ़ लगभग चार अरब पते हैं।" },
        { q: "एक पते में एक साथ दो कोलन कितनी बार आ सकते हैं?", o: ["जितनी बार चाहें", "एक बार", "कभी नहीं"], w: "दो जगह हों, तो किसी को पता नहीं चलेगा कि कहाँ कितने ज़ीरो हैं।" },
        { q: "Link-local पता कैसे शुरू होता है?", o: ["2001", "192.168", "FE80"], w: "वह सिर्फ़ एक केबल पर चलता है, और device उसे ख़ुद बनाता है।" },
        { q: "किस कमांड से router IPv6 संदेश आगे भेजता है?", o: ["ipv6 unicast-routing", "ping", "hostname"], w: "नए router में यह बंद रहता है।" },
        { q: "स्लैश 64 का क्या मतलब है?", o: ["64 PC", "पहला आधा नेटवर्क है", "64 router"], w: "IPv6 पते में 128 bit होते हैं। उनका आधा नेटवर्क बताता है।" }
      ],
      ask: [
        ["IPv6 पता कितना लंबा होता है?", "128 bit, आठ समूह में, हर समूह में चार hexadecimal अंक। IPv4 पता 32 bit का होता है।"],
        ["IPv6 के पते कितने तरह के होते हैं?", "Global unicast 2000::/3 से, link-local FE80::/10 से, unique local FC00::/7 से, multicast FF00::/8 से, और loopback ::1। IPv6 में broadcast नहीं होता।"],
        ["IPv6 में ARP की जगह क्या है?", "Neighbor Discovery, जो ICMPv6 का हिस्सा है। Device एक multicast पते पर neighbor solicitation भेजता है, और पते का मालिक neighbor advertisement से जवाब देता है।"],
        ["SLAAC क्या है?", "Stateless address autoconfiguration। Router, router advertisement से नेटवर्क बताता है, और दूसरा आधा device ख़ुद बनाता है। DHCP server नहीं चाहिए।"],
        ["EUI-64 क्या है?", "MAC पते से दूसरा आधा बनाने का तरीक़ा। बीच में FFFE डाला जाता है, और शुरू का एक bit उलटा जाता है। निजता के लिए आज कई system random संख्या लेते हैं।"],
        ["IPv6 static route में next hop के लिए कौन-सा पता लेते हैं?", "अगले router का global पता, या उसका link-local पता। Link-local लें, तो बाहर जाने वाला पोर्ट भी लिखना होता है, क्योंकि वह पता सिर्फ़ एक केबल पर चलता है।"]
      ]
    },
    bn: {
      title: "IPv6 ঠিকানা আর static route", goal: "Device-দের নতুন লম্বা ঠিকানা দিন, আর router-দের পথ দেখান।",
      example: "একটি শহর বাড়ে, আর একদিন ফাঁকা ফোন নম্বর আর থাকে না। তাই সব নম্বর লম্বা করা হয়। তখন সবার জন্য যথেষ্ট হয়।", need: "দুটি 2911 router, দুটি PC আর তিনটি cross-over কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "পুরোনো ঠিকানা, অর্থাৎ IPv4, প্রায় চারশো কোটি device-এর জন্য। এটি অনেক মনে হতো। কিন্তু আজ প্রত্যেকের ফোন, ল্যাপটপ আর টিভি আছে, এমনকি বাতিরও ঠিকানা লাগে। IPv4-এর ফাঁকা ঠিকানা শেষ। IPv6-এ এত ঠিকানা আছে যে আমরা কখনও সব ব্যবহার করতে পারব না। তাই ইন্টারনেট ধীরে ধীরে সেদিকে যাচ্ছে।", w: ["IPv4: প্রায় 400 কোটি ঠিকানা", "ফোন, টিভি, বাতি: সব শেষ", "IPv6: সবার জন্য যথেষ্ট"] },
        { t: "লম্বা ফোন নম্বর", say: "অনেক আগের একটি ছোট শহর ভাবুন। ফোন নম্বরে মাত্র তিনটি সংখ্যা ছিল। তারপর শহর বাড়ল, আর সব নম্বর শেষ হয়ে গেল। তাই ফোন কোম্পানি নম্বর লম্বা করল। ফোন এখনও একইভাবে চলে। আপনি নম্বর টেপেন আর কেউ ধরে। শুধু নম্বরে সংখ্যা বেশি। IPv6-ও ঠিক তাই।", w: ["305", "শহর বাড়ে", "98300 12305", "ফোন আগের মতোই চলে"] },
        { t: "ঠিকানা কীভাবে পড়বেন", say: "IPv6 ঠিকানায় আটটি দল থাকে, মাঝে কোলন। সংখ্যার সঙ্গে A থেকে F পর্যন্ত অক্ষরও থাকে। এটি লিখতে লম্বা, তাই দুটি কৌশল আছে। প্রথম, দলের শুরুর জিরো বাদ দেওয়া যায়। দ্বিতীয়, জিরোর একটি লম্বা সারির জায়গায় দুটি কোলন লেখা যায়। কিন্তু একটি ঠিকানায় মাত্র একবার।", w: ["2001:0db8:0001:0000:0000:0000:0000:0010", "2001:db8:1:0:0:0:0:10", "2001:db8:1::10", "শুরুর জিরো: বাদ দিন", "জিরোর সারি: দুটি কোলন"] },
        { t: "দুটি অর্ধেক", say: "বেশিরভাগ সময় ঠিকানা মাঝখানে ভাগ হয়। প্রথম অর্ধেক বলে নেটওয়ার্ক কোনটি। দ্বিতীয় অর্ধেক বলে device কোনটি। এটি আমরা লিখি স্ল্যাশ 64। আর subnet mask লাগে না, বেশি হিসাবও লাগে না। প্রতিটি নেটওয়ার্ক একই মাপের, আর তা দরকারের চেয়ে অনেক বড়।", w: ["2001:db8:1:0", "0:0:0:10", "নেটওয়ার্ক", "Device", "/64"] },
        { t: "এক পোর্টে দুটি ঠিকানা", say: "IPv6-এ একটি পোর্টের সাধারণত দুটি ঠিকানা থাকে। প্রথমটি global। এটি দিয়ে device পুরো পৃথিবীর সঙ্গে কথা বলতে পারে। দ্বিতীয়টিকে বলে link-local, আর এটি FE80 দিয়ে শুরু। Device নিজেই এটি বানায়। এটি শুধু এই একটি কেবলে চলে। প্রতিবেশীরা একে অন্যের সঙ্গে কথা বলতে এটি ব্যবহার করে।", w: ["Global: পুরো পৃথিবীর জন্য", "Link-local: শুধু এই কেবল", "FE80: নিজে থেকে তৈরি"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি router দিয়ে একটি ছোট নেটওয়ার্ক বানাব আর সবাইকে IPv6 ঠিকানা দেব। একবার router-কে দিয়ে নিজে থেকেও ঠিকানা দেওয়াব। তারপর দেখব ping চলে না, কারণ router-রা পথ চেনে না। শেষে হাতে পথ লিখব, যেমন ল্যাব 31-এ।", w: ["দুটি router, দুটি PC", "সবার IPv6 ঠিকানা", "Ping চলে না", "হাতে পথ লিখুন"] }
      ],
      steps: [
        { t: "Device আর কেবল বসান", do: ["নতুন ফাইল খুলুন। দুটি 2911 router আর দুটি PC রাখুন।", "Cross-over কেবল নিন।", "প্রতিটি PC-কে তার router-এর পোর্ট Gig0/0-তে জুড়ুন।", "Router0-র Gig0/1 জুড়ুন Router1-এর Gig0/1-এ।"], why: "PC সরাসরি router-এ লাগালে cross-over কেবল লাগে, যেমন দুটি router-এর মধ্যে।" },
        { t: "তৈরি নেটওয়ার্ক", do: ["ত্রিভুজগুলি দেখুন। সেগুলি লাল।"], why: "এটি ঠিক আছে। আমরা চালু না করা পর্যন্ত router-এর পোর্ট বন্ধ থাকে।" },
        { t: "Router0 সেট করুন", do: ["Router0-র CLI ট্যাব খুলুন। প্রথম প্রশ্নের উত্তরে no লিখুন।", "কমান্ডগুলো লিখুন।"], why: "ipv6 unicast-routing লাইনটি সবচেয়ে জরুরি। এটি ছাড়া router IPv6 বার্তা এগিয়ে দেয় না। ঠিকানার পরে আমরা শুধু স্ল্যাশ 64 লিখি। কোনো লম্বা mask নেই।" },
        { t: "Router1 সেট করুন", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "আমাদের তিনটি নেটওয়ার্ক: বাঁ দিকে 1 নম্বর, ডান দিকে 2 নম্বর, আর router-দের মাঝে 12 নম্বর। এখন সব ত্রিভুজ সবুজ।" },
        { t: "PC0-কে হাতে ঠিকানা দিন", do: ["PC0, Desktop, IP Configuration খুলুন।", "নিচের অংশ IPv6 Configuration-এ ঠিকানা, দৈর্ঘ্য 64 আর gateway লিখুন।"], why: "FE80-এর link-local ঠিকানাটি আগে থেকেই ছিল। PC নিজের MAC ঠিকানা থেকে সেটি নিজেই বানিয়েছে।" },
        { t: "PC1-কে router দিয়ে ঠিকানা দেওয়ান", do: ["PC1-এ একই জানালা খুলুন।", "IPv6 অংশে Automatic বাছুন আর একটু অপেক্ষা করুন।"], why: "PC1 কোনো DHCP server ছাড়াই ঠিকানা পেয়েছে। Router শুধু বলে: এটি 2 নম্বর নেটওয়ার্ক। দ্বিতীয় অর্ধেক PC নিজেই বানায়। Gateway হিসেবে সে router-এর link-local ঠিকানা নেয়। একে বলে SLAAC।" },
        { t: "PC1-কে ছোট ঠিকানা দিন", do: ["আবার Static বাছুন।", "ঠিকানা, দৈর্ঘ্য 64 আর gateway লিখুন।"], why: "নিজে থেকে পাওয়া ঠিকানা ভালোই চলে, কিন্তু লম্বা। পরীক্ষার জন্য আমাদের এমন ঠিকানা চাই যা লেখা সহজ।" },
        { t: "Ping router-এ থেমে যায়", do: ["PC0-তে Command Prompt খুলুন।", "প্রথমে নিজের router-কে ping পাঠান, তারপর PC1-কে।"], why: "নিজের router উত্তর দেয়। কিন্তু PC1-এর কাছে পৌঁছানো যায় না। Router0 নিজেই বলে: Destination host unreachable। সে 2 নম্বর নেটওয়ার্ক চেনে না।", say: ["নেটওয়ার্ক 2-এর জন্য।", "আমি সেই নেটওয়ার্ক চিনি না।"] },
        { t: "পোর্টগুলি দেখুন", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "প্রতিটি পোর্টের দুটি ঠিকানা। FE80-এরটি link-local, অন্যটি আমাদের দেওয়া। Router অক্ষর বড় হাতের লেখে। বড় বা ছোট হাতে কোনো পার্থক্য নেই।" },
        { t: "Router0-তে পথ লিখুন", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "ল্যাব 31-এর মতোই কথা। আগে দূরের নেটওয়ার্ক, তারপর পরের router-এর ঠিকানা। শুধু শব্দটি ip route নয়, ipv6 route।" },
        { t: "Routing table পড়ুন", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "S মানে static, অর্থাৎ হাতে লেখা। পথ অন্য router দিয়ে যায়। এক দিক তৈরি।" },
        { t: "Router1-এ ফেরার পথ লিখুন", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "ফেরার পথ ভুলবেন না। এটি ছাড়া বার্তা পৌঁছায়, কিন্তু উত্তর হারিয়ে যায়।" },
        { t: "Ping চলল", do: ["PC0 থেকে ping আবার পাঠান আর পথটি দেখুন।"], why: "চারটি উত্তরই এসেছে। তালিকায় দুটি router দেখা যায় আর তারপর PC1। এই নেটওয়ার্কে কোথাও IPv4 ঠিকানা নেই।", say: ["নেটওয়ার্ক 2-এর জন্য।", "এখন আমি পথ চিনি।", "PC1, এটি তোমার জন্য।", "আমি এখানে!", "আমি ফেরার পথ চিনি।", "এই যে আপনার উত্তর।"] }
      ],
      fix: [["Router কিছুই এগিয়ে দেয় না", "ipv6 unicast-routing লিখুন। এই লাইন ছাড়া router IPv6-এ PC-র মতো থাকে।"], ["PC নিজে থেকে ঠিকানা পায় না", "Router-এর পোর্ট চালু থাকতে হবে আর তাতে স্ল্যাশ 64-এর ঠিকানা থাকতে হবে। ipv6 unicast-routing-ও লাগে।"], ["Router ঠিকানা নেয় না", "কোলন দেখুন। পরপর দুটি কোলন একটি ঠিকানায় মাত্র একবার থাকতে পারে।"], ["Ping যায়, কিন্তু উত্তর আসে না", "ফেরার পথ নেই। দুটি router-এ show ipv6 route দেখুন।"]],
      quiz: ["এই ঠিকানাটি সবচেয়ে ছোট করে লিখুন: 2001:0db8:0000:0000:0000:0000:0000:0005", "2001:db8::5। শুরুর জিরো চলে যায়, আর জিরোর লম্বা সারি দুটি কোলন হয়ে যায়।"],
      test: [
        { q: "IPv6 কেন বানানো হলো?", o: ["কারণ IPv4-এর ঠিকানা শেষ", "কারণ IPv4 নিষিদ্ধ", "কেবল সস্তা করতে"], w: "IPv4-এ মাত্র প্রায় চারশো কোটি ঠিকানা আছে।" },
        { q: "একটি ঠিকানায় পরপর দুটি কোলন কতবার থাকতে পারে?", o: ["যতবার খুশি", "একবার", "কখনও না"], w: "দুই জায়গায় থাকলে কেউ বুঝত না কোথায় কতগুলি জিরো।" },
        { q: "Link-local ঠিকানা কীভাবে শুরু হয়?", o: ["2001", "192.168", "FE80"], w: "এটি শুধু একটি কেবলে চলে, আর device নিজেই এটি বানায়।" },
        { q: "কোন কমান্ডে router IPv6 বার্তা এগিয়ে দেয়?", o: ["ipv6 unicast-routing", "ping", "hostname"], w: "নতুন router-এ এটি বন্ধ থাকে।" },
        { q: "স্ল্যাশ 64 মানে কী?", o: ["64টি PC", "প্রথম অর্ধেক নেটওয়ার্ক", "64টি router"], w: "IPv6 ঠিকানায় 128 bit থাকে। তার অর্ধেক নেটওয়ার্কের নাম।" }
      ],
      ask: [
        ["IPv6 ঠিকানা কত লম্বা?", "128 bit, আটটি দলে, প্রতিটি দলে চারটি hexadecimal অঙ্ক। IPv4 ঠিকানা 32 bit-এর।"],
        ["IPv6-এ কী কী ধরনের ঠিকানা আছে?", "Global unicast 2000::/3 থেকে, link-local FE80::/10 থেকে, unique local FC00::/7 থেকে, multicast FF00::/8 থেকে, আর loopback ::1। IPv6-এ broadcast নেই।"],
        ["IPv6-এ ARP-এর জায়গায় কী আছে?", "Neighbor Discovery, যা ICMPv6-এর অংশ। Device একটি multicast ঠিকানায় neighbor solicitation পাঠায়, আর ঠিকানার মালিক neighbor advertisement দিয়ে উত্তর দেয়।"],
        ["SLAAC কী?", "Stateless address autoconfiguration। Router, router advertisement দিয়ে নেটওয়ার্ক জানায়, আর দ্বিতীয় অর্ধেক device নিজেই বানায়। DHCP server লাগে না।"],
        ["EUI-64 কী?", "MAC ঠিকানা থেকে দ্বিতীয় অর্ধেক বানানোর উপায়। মাঝে FFFE বসানো হয়, আর শুরুর একটি bit উল্টে দেওয়া হয়। গোপনীয়তার জন্য আজ অনেক system random সংখ্যা নেয়।"],
        ["IPv6 static route-এ next hop হিসেবে কোন ঠিকানা নেবেন?", "পরের router-এর global ঠিকানা, বা তার link-local ঠিকানা। Link-local নিলে বেরোনোর পোর্টও লিখতে হয়, কারণ সেই ঠিকানা শুধু একটি কেবলে চলে।"]
      ]
    }
  };
}
