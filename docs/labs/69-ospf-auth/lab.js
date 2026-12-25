{
  const N = ["PC0", "PC1", "Router0", "Router1", "Router2", "link"], D = [...N, "PC0.ip", "PC1.ip"], S = [...D, "Router3", "plug"], T = [...S, "Router3.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  const A = "00E0.B091.7B9C", B = "0001.6497.CDB1", IA = "192.168.1.10", IB = "192.168.2.10", R00 = "0001.C944.8B01", R01 = "0001.C944.8B02", R10 = "00D0.58E7.9201", R11 = "00D0.58E7.9202", R20 = "00E0.F78D.A001", R21 = "00E0.F78D.A002", Q = ["PC0", "PC1"], F = ["PC0", "192.168.2.10"];
  window.LAB = {
    title: "OSPF authentication",
    goal: "Routers must believe only routers that know the secret key.",
    example: "Friends agree on a secret word. Whoever calls and does not know the word gets no answer.",
    need: "The network of Lab 34 and one more 2911 router",
    file: "69-ospf-auth.pkt", audio: true, z: .72,
    nodes: { PC0: { x: 75, y: 180, ip: IA, mac: A }, Router0: { x: 220, y: 180, kind: "router", mac: R00 }, Router1: { x: 350, y: 108, kind: "router", mac: R10 }, Router2: { x: 480, y: 180, kind: "router", mac: R20 }, PC1: { x: 625, y: 180, ip: IB, mac: B }, Router3: { x: 560, y: 108, kind: "router", ip: IB } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "Router2"], ["Router0", "Router2"], ["Router2", "PC1"], ["Router3", "Router1", "plug"]],
    idea: [
      { t: "Why do we need this?", say: "With OSPF the routers tell each other the ways. Everybody believes everybody. That is comfortable, but what if a stranger plugs in their own router and says: I know the way to PC1, it is very short? Then the messages go to the stranger.", w: ["Routers tell each other ways", "Everybody believes everybody", "A stranger may lie"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 9 }] },
      { t: "The secret word", say: "Think of a group of friends on the phone. Somebody calls and says: the meeting is at another place today. Is it true? The friends have agreed on a secret word. Whoever does not know the word gets no answer, and nobody goes to the wrong place.", w: ["Friends", "Meeting at another place!", "And the secret word?"],
        draw: [{ k: "phone", x: 510, y: 200, t: 0, at: .3 }, { k: "say", x: 190, y: 90, t: 1, at: 4, end: 9 }, { k: "say", x: 190, y: 190, t: 2, at: 9.5 }] },
      { t: "What the stranger does", say: "The routers choose the most exact way. The network 192.168.2.0 is a whole street. The address 192.168.2.10 alone is one single house. If the stranger offers a way to exactly this house, all routers prefer it. A small lie, and PC1 gets no more messages.", w: ["192.168.2.0: the street", "192.168.2.10: one house", "The exact way wins"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "The key is never sent", say: "Every router gets the same key. When it sends an OSPF message, it mixes the message and the key into a short number, a check sum. The neighbour does the same and compares. If the numbers are equal, the message is real. The key itself never travels over the cable.", w: ["Message", "Key", "Check sum"],
        draw: [{ k: "part", x: 140, y: 200, w: 170, h: 80, t: 0, at: 4 }, { k: "part", x: 320, y: 200, w: 130, h: 80, t: 1, key: true, at: 5 }, { k: "part", x: 510, y: 200, w: 190, h: 80, t: 2, at: 7 }] },
      { t: "Our plan", say: "First we connect a false router and see that PC0 talks to the wrong device without noticing it. Then we give our three routers a key, one after another. The stranger does not know it and is out. At the end the way is right again.", w: ["Connect a false router", "PC0 is fooled", "Set the key", "The right way is back"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 3 }, { k: "row", y: 239, t: 2, at: 7 }, { k: "row", y: 316, t: 3, at: 13 }] }
    ],
    steps: [
      { t: "The network of Lab 34", img: "01-network", hi: [50, 165, 290, 330], show: D, do: ["Open the file of Lab 34 and save it under a new name."], why: "Three routers with OSPF. PC0 is 192.168.1.10, PC1 is 192.168.2.10." },
      { t: "The neighbours before", img: "02-neighbours", hi: C(291, 305), show: S, do: ["Place one more 2911 and connect its G0/0 to G0/2 of Router1.", "Open Router1, CLI."], cmd: "enable\nshow ip int brief\nshow ip ospf neighbor", why: "Router1 knows two neighbours, 3.3.3.3 and 1.1.1.1. Remember this number. The new cable is still red." },
      { t: "An open port", img: "03-port", hi: C(214, 256), show: S, do: ["Switch the free port on."], cmd: "conf t\nint g0/2\nip address 10.0.0.13 255.255.255.252\nno shutdown\nend\nwrite", why: "This happens in real life: a port was prepared for later and forgotten. The line network 10.0.0.0 of Lab 34 covers it, so OSPF speaks there too." },
      { t: "The false router", img: "04-stranger", hi: C(95, 186), show: T, do: ["Open Router3, CLI. We play the stranger, only in our own practice network."], cmd: "enable\nconf t\nhostname Stranger\nint g0/0\nip address 10.0.0.14 255.255.255.252\nno shutdown\nint loopback 0\nip address 192.168.2.10 255.255.255.255\nrouter ospf 1\nrouter-id 9.9.9.9\nnetwork 10.0.0.0 0.0.0.255 area 0\nnetwork 192.168.2.10 0.0.0.0 area 0\nend\nwrite", why: "The stranger gives itself the address of PC1. The last line says FULL: Router1 took it as a neighbour, without any question." },
      { t: "The lie travels", img: "05-false", hi: C(249, 256), show: T, do: ["Look at the table of Router0."], cmd: "enable\nshow ip route ospf\nshow ip ospf neighbor", why: "Two lines: the street 192.168.2.0, and the single house 192.168.2.10. The second one comes from the stranger, and the more exact line wins.",
        flow: [["Router3", "Router1", "OSPF", "192.168.2.10 lives with me!", "req", ["Router3", "Router1", "LSA of 9.9.9.9"]], ["Router1", ["Router0", "Router2"], "OSPF", "News: 192.168.2.10 is there.", "req", ["Router1", "all routers", "LSA of 9.9.9.9"]]] },
      { t: "PC0 is fooled", img: "06-tracert", hi: P(111, 125), show: T, do: ["PC0, Command Prompt."], cmd: "tracert 192.168.2.10", why: "Only three stops, and the answer comes, but not from PC1! The stranger answers with the address of PC1. PC0 cannot see any difference.",
        flow: [["PC0", "Router0", "ICMP", "To PC1, please.", "req", F], ["Router0", "Router1", "ICMP", "The exact way goes there.", "req", F], ["Router1", "Router3", "ICMP", "To 192.168.2.10.", "req", F], ["Router3", "Router1", "ICMP", "Yes, I am PC1!", "rep", ["192.168.2.10", "PC0"]], ["Router1", "Router0", "ICMP", "Here is the answer.", "rep", ["192.168.2.10", "PC0"]], ["Router0", "PC0", "ICMP", "Here is the answer.", "rep", ["192.168.2.10", "PC0"]]] },
      { t: "The key on Router1", img: "07-key", hi: C(74, 137), show: T, do: ["Set the key on all three ports of Router1."], cmd: "conf t\nrouter ospf 1\narea 0 authentication message-digest\nint g0/0\nip ospf message-digest-key 1 md5 Lab69-Key\nint g0/1\nip ospf message-digest-key 1 md5 Lab69-Key\nint g0/2\nip ospf message-digest-key 1 md5 Lab69-Key\nend\nwrite", why: "The first line says: in area 0 every message needs a check sum. The others give the key. The number 1 must be the same on both sides. After about 40 seconds all neighbours are DOWN, because nobody else knows the key yet." },
      { t: "Router1 is alone", img: "08-alone", hi: C(298, 310), show: T, do: ["Ask for the neighbours."], cmd: "show ip ospf neighbor", why: "The list is empty. In a real company you do this at night, or you set the key on all routers within a few seconds." },
      { t: "The key on Router0", img: "09-r0", hi: C(193, 242), show: T, do: ["The same on Router0, only two ports."], cmd: "enable\nconf t\nrouter ospf 1\narea 0 authentication message-digest\nint g0/1\nip ospf message-digest-key 1 md5 Lab69-Key\nint g0/2\nip ospf message-digest-key 1 md5 Lab69-Key\nend\nwrite", why: "Look at the last line: neighbour 2.2.2.2 is FULL again. The key fits.",
        flow: [["Router0", "Router1", "OSPF", "Hello! Here is my check sum.", "req", ["Router0", "Router1", "Hello with key 1"]], ["Router1", "Router0", "OSPF", "It fits. Hello, friend!", "rep", ["Router1", "Router0", "Hello with key 1"]]] },
      { t: "The key on Router2", img: "10-r2", hi: C(214, 263), show: T, do: ["And the same on Router2."], cmd: "enable\nconf t\nrouter ospf 1\narea 0 authentication message-digest\nint g0/1\nip ospf message-digest-key 1 md5 Lab69-Key\nint g0/2\nip ospf message-digest-key 1 md5 Lab69-Key\nend\nwrite", why: "Now our three routers belong together again. We do not touch Router3, it does not know the key." },
      { t: "The stranger is out", img: "11-check", hi: C(284, 305), show: T, do: ["Check Router1."], cmd: "show ip ospf neighbor\nshow ip route ospf\nshow ip ospf int g0/2", why: "Again only two neighbours, and the line with 192.168.2.10 is gone. On port G0/2 you read: Neighbor Count is 0, Message digest authentication enabled.",
        flow: [["Router3", "Router1", "OSPF", "Hello! 192.168.2.10 lives with me.", "req", ["Router3", "Router1", "Hello without key"]], ["Router1", "Router3", "OSPF", "No check sum. I do not hear you.", "rep", ["Router1", "Router3", "Hello with key 1"]]] },
      { t: "The ping tells the truth", img: "12-ping", hi: P(181, 293), show: T, do: ["Send a ping from PC0."], cmd: "ping 192.168.2.10", why: "Compare the TTL. With the stranger it was 253, now it is 125. A PC starts with 128, a router with 255. So now a PC answers, the real PC1. The first message was lost while the MAC address was searched." },
      { t: "The right way", img: "13-end", hi: P(285, 306), show: T, do: ["Look at the way once more, then save the file."], cmd: "tracert 192.168.2.10", why: "Four stops: Router0, Router1, Router2 and PC1. That is right.",
        flow: [["PC0", "Router0", "ICMP", "To PC1, please.", "req", Q, [A, R00, 128, IA, IB]], ["Router0", "Router1", "ICMP", "Over Router1.", "req", Q, [R01, R10, 127, IA, IB]], ["Router1", "Router2", "ICMP", "Router2 knows the street.", "req", Q, [R11, R21, 126, IA, IB]], ["Router2", "PC1", "ICMP", "This is for you.", "req", Q, [R20, B, 125, IA, IB]]] }
    ],
    fix: [["The neighbours do not come back", "Key number, key text and big and small letters must be the same at both ends. Then wait up to 40 seconds."], ["Only one side has authentication", "Then no neighbour is possible. Check with show ip ospf interface g0/1. There must stand: Message digest authentication enabled."], ["The stranger does not become a neighbour at the start", "Both ends need addresses of the same small network, 10.0.0.13 and 10.0.0.14, and the port must be on."], ["PC0 still reaches the stranger", "Wait until the old line is gone from the table. Look with show ip route ospf."]],
    quiz: ["Port G0/2 of Router1 is not needed at all. What would be even better than a key alone?", "Switch the port off with shutdown, or use passive-interface g0/2 so that OSPF does not speak there. Best is both: close what you do not need, and use a key where routers talk."],
    test: [
      { q: "Why is a false router dangerous?", o: ["It uses much power", "The others believe its false ways", "It makes noise"], a: 1, w: "Messages then go to the wrong device." },
      { q: "Which way does a router prefer?", o: ["The more exact one", "The older one", "The one with the longer name"], a: 0, w: "One house wins against the whole street." },
      { q: "What travels over the cable with message-digest?", o: ["The key", "A check sum", "Nothing"], a: 1, w: "The key itself is never sent." },
      { q: "What must be the same at both ends?", o: ["Key number and key", "Router name", "Model"], a: 0, w: "Or they do not become neighbours." },
      { q: "What did the TTL 253 tell us?", o: ["That a router answered, not a PC", "That the cable is broken", "That the ping was slow"], a: 0, w: "Routers start with 255, this PC with 128." }
    ],
    ask: [
      ["Which kinds of OSPF authentication are there?", "Type 0 is none, type 1 is a plain text password, type 2 is a message digest such as MD5. Newer IOS also offers SHA with key chains, and OSPFv3 can use IPsec or an authentication trailer."],
      ["Does OSPF authentication hide the routes?", "No. Everybody on the cable can still read the OSPF messages. Authentication only proves who sent them and that they were not changed."],
      ["Is MD5 still good enough?", "It is much better than nothing, but old. If all routers support it, use HMAC-SHA-256 with a key chain."],
      ["How do you change the key without an interruption?", "Add a second key with a new number on all routers. The routers then send both. When everybody has the new one, remove the old one."],
      ["What does passive-interface do?", "OSPF still announces the network of this port, but sends and accepts no hello there. So no neighbour can arise. Use it on every port to PCs."],
      ["What is a longest prefix match?", "If several routes fit, the router takes the one with the longest mask. So a false /32 route beats the right /24 route, whatever the cost is."]
    ],
    hi: {
      title: "OSPF authentication", goal: "Router सिर्फ़ उन्हीं router पर भरोसा करें जिन्हें गुप्त key पता है।",
      example: "दोस्त एक गुप्त शब्द तय करते हैं। फ़ोन करने वाले को वह शब्द न पता हो, तो जवाब नहीं मिलता।", need: "Lab 34 का नेटवर्क और एक और 2911 router",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "OSPF में router एक-दूसरे को रास्ते बताते हैं। सब सब पर भरोसा करते हैं। यह आसान है, पर अगर कोई अजनबी अपना router लगाकर कहे: PC1 का रास्ता मुझे पता है, और बहुत छोटा है? तब संदेश अजनबी के पास जाते हैं।", w: ["Router रास्ते बताते हैं", "सब सब पर भरोसा करते हैं", "अजनबी झूठ बोल सकता है"] },
        { t: "गुप्त शब्द", say: "फ़ोन पर बात करने वाले दोस्तों को सोचिए। कोई फ़ोन करके कहता है: आज मिलने की जगह बदल गई है। क्या यह सच है? दोस्तों ने एक गुप्त शब्द तय किया है। जिसे वह शब्द नहीं पता, उसे जवाब नहीं मिलता, और कोई ग़लत जगह नहीं जाता।", w: ["दोस्त", "मिलने की जगह बदल गई!", "और गुप्त शब्द?"] },
        { t: "अजनबी क्या करता है", say: "Router सबसे सटीक रास्ता चुनते हैं। नेटवर्क 192.168.2.0 पूरी गली है। अकेला पता 192.168.2.10 एक घर है। अजनबी ठीक इसी घर का रास्ता बताए, तो सब router वही चुनते हैं। एक छोटा झूठ, और PC1 को संदेश मिलना बंद।", w: ["192.168.2.0: गली", "192.168.2.10: एक घर", "सटीक रास्ता जीतता है"] },
        { t: "Key कभी भेजी नहीं जाती", say: "हर router को एक ही key मिलती है। OSPF संदेश भेजते समय वह संदेश और key को मिलाकर एक छोटा नंबर बनाता है, जाँच का नंबर। पड़ोसी भी यही करता है और मिलाता है। नंबर बराबर हों, तो संदेश असली है। Key ख़ुद केबल पर कभी नहीं जाती।", w: ["संदेश", "Key", "जाँच का नंबर"] },
        { t: "हमारी योजना", say: "पहले हम एक नक़ली router जोड़ते हैं और देखते हैं कि PC0 बिना जाने ग़लत डिवाइस से बात करता है। फिर अपने तीनों router को एक-एक करके key देते हैं। अजनबी को key नहीं पता, इसलिए वह बाहर है। आख़िर में रास्ता फिर सही है।", w: ["नक़ली router जोड़ें", "PC0 धोखा खाता है", "Key लगाएँ", "सही रास्ता वापस"] }
      ],
      steps: [
        { t: "Lab 34 का नेटवर्क", do: ["Lab 34 की फ़ाइल खोलें और नए नाम से सेव करें।"], why: "OSPF वाले तीन router। PC0 है 192.168.1.10, PC1 है 192.168.2.10।" },
        { t: "पहले के पड़ोसी", do: ["एक और 2911 रखें और उसका G0/0, Router1 के G0/2 से जोड़ें।", "Router1 खोलें, CLI।"], why: "Router1 दो पड़ोसियों को जानता है, 3.3.3.3 और 1.1.1.1। यह गिनती याद रखें। नई केबल अभी लाल है।" },
        { t: "एक खुला पोर्ट", do: ["ख़ाली पोर्ट चालू करें।"], why: "असल ज़िंदगी में ऐसा होता है: पोर्ट बाद के लिए तैयार किया और भूल गए। Lab 34 की पंक्ति network 10.0.0.0 इसे भी ढकती है, इसलिए OSPF यहाँ भी बोलता है।" },
        { t: "नक़ली router", do: ["Router3 खोलें, CLI। हम अजनबी बनते हैं, सिर्फ़ अपने अभ्यास वाले नेटवर्क में।"], why: "अजनबी ख़ुद को PC1 का पता देता है। आख़िरी पंक्ति में FULL लिखा है: Router1 ने उसे बिना किसी सवाल के पड़ोसी मान लिया।" },
        { t: "झूठ आगे फैलता है", do: ["Router0 की सूची देखें।"], why: "दो पंक्तियाँ हैं: गली 192.168.2.0, और अकेला घर 192.168.2.10। दूसरी अजनबी से आई है, और ज़्यादा सटीक पंक्ति जीतती है।", say: ["192.168.2.10 मेरे पास रहता है!", "ख़बर: 192.168.2.10 वहाँ है।"] },
        { t: "PC0 धोखा खाता है", do: ["PC0, Command Prompt।"], why: "सिर्फ़ तीन पड़ाव, और जवाब आता है, पर PC1 से नहीं! अजनबी PC1 के पते से जवाब देता है। PC0 को कोई फ़र्क़ नहीं दिखता।", say: ["PC1 तक, कृपया।", "सटीक रास्ता उधर जाता है।", "192.168.2.10 के लिए।", "हाँ, मैं PC1 हूँ!", "यह रहा जवाब।", "यह रहा जवाब।"] },
        { t: "Router1 पर key", do: ["Router1 के तीनों पोर्ट पर key लगाएँ।"], why: "पहली पंक्ति कहती है: area 0 में हर संदेश पर जाँच का नंबर चाहिए। बाक़ी पंक्तियाँ key देती हैं। नंबर 1 दोनों तरफ़ एक जैसा हो। करीब 40 सेकंड बाद सब पड़ोसी DOWN हैं, क्योंकि key अभी और किसी को नहीं पता।" },
        { t: "Router1 अकेला है", do: ["पड़ोसी पूछें।"], why: "सूची ख़ाली है। असली कंपनी में यह रात में करते हैं, या कुछ ही सेकंड में सब router पर key लगाते हैं।" },
        { t: "Router0 पर key", do: ["Router0 पर भी यही, सिर्फ़ दो पोर्ट।"], why: "आख़िरी पंक्ति देखें: पड़ोसी 2.2.2.2 फिर FULL है। Key मिल गई।", say: ["नमस्ते! यह मेरा जाँच का नंबर।", "मिल गया। नमस्ते, दोस्त!"] },
        { t: "Router2 पर key", do: ["और यही Router2 पर।"], why: "अब हमारे तीनों router फिर साथ हैं। Router3 को हम नहीं छूते, उसे key नहीं पता।" },
        { t: "अजनबी बाहर है", do: ["Router1 जाँचें।"], why: "फिर सिर्फ़ दो पड़ोसी, और 192.168.2.10 वाली पंक्ति चली गई। पोर्ट G0/2 पर लिखा है: Neighbor Count is 0, Message digest authentication enabled।", say: ["नमस्ते! 192.168.2.10 मेरे पास रहता है।", "जाँच का नंबर नहीं। मैं नहीं सुनता।"] },
        { t: "Ping सच बताता है", do: ["PC0 से ping भेजें।"], why: "TTL की तुलना करें। अजनबी के समय 253 था, अब 125 है। PC 128 से शुरू करता है, router 255 से। यानी अब एक PC जवाब देता है, असली PC1। पहला संदेश MAC पता ढूँढते समय खो गया।" },
        { t: "सही रास्ता", do: ["रास्ता एक बार और देखें, फिर फ़ाइल सेव करें।"], why: "चार पड़ाव: Router0, Router1, Router2 और PC1। यही सही है।", say: ["PC1 तक, कृपया।", "Router1 से होकर।", "Router2 इस गली को जानता है।", "यह आपके लिए है।"] }
      ],
      fix: [["पड़ोसी वापस नहीं आते", "Key का नंबर, key का शब्द और बड़े-छोटे अक्षर दोनों सिरों पर एक जैसे हों। फिर 40 सेकंड तक रुकें।"], ["सिर्फ़ एक तरफ़ authentication है", "तब पड़ोसी नहीं बनते। show ip ospf interface g0/1 से देखें। वहाँ लिखा हो: Message digest authentication enabled।"], ["शुरू में अजनबी पड़ोसी नहीं बनता", "दोनों सिरों के पते एक ही छोटे नेटवर्क के हों, 10.0.0.13 और 10.0.0.14, और पोर्ट चालू हो।"], ["PC0 अब भी अजनबी तक जाता है", "तब तक रुकें जब तक पुरानी पंक्ति सूची से न हटे। show ip route ospf से देखें।"]],
      quiz: ["Router1 का पोर्ट G0/2 किसी काम का नहीं है। सिर्फ़ key से भी बेहतर क्या होगा?", "पोर्ट को shutdown से बंद करें, या passive-interface g0/2 लगाएँ, ताकि OSPF वहाँ न बोले। सबसे अच्छा दोनों: जो नहीं चाहिए उसे बंद करें, और जहाँ router बात करते हैं वहाँ key लगाएँ।"],
      test: [
        { q: "नक़ली router ख़तरनाक क्यों है?", o: ["बहुत बिजली लेता है", "बाक़ी उसके ग़लत रास्तों पर भरोसा करते हैं", "शोर करता है"], w: "तब संदेश ग़लत डिवाइस पर जाते हैं।" },
        { q: "Router कौन-सा रास्ता चुनता है?", o: ["ज़्यादा सटीक वाला", "पुराना वाला", "लंबे नाम वाला"], w: "एक घर पूरी गली से जीतता है।" },
        { q: "message-digest में केबल पर क्या जाता है?", o: ["Key", "जाँच का नंबर", "कुछ नहीं"], w: "Key ख़ुद कभी नहीं भेजी जाती।" },
        { q: "दोनों सिरों पर क्या एक जैसा हो?", o: ["Key का नंबर और key", "Router का नाम", "मॉडल"], w: "नहीं तो वे पड़ोसी नहीं बनते।" },
        { q: "TTL 253 ने हमें क्या बताया?", o: ["जवाब router ने दिया, PC ने नहीं", "केबल टूटी है", "Ping धीमा था"], w: "Router 255 से शुरू करते हैं, यह PC 128 से।" }
      ],
      ask: [
        ["OSPF authentication के कौन-से प्रकार हैं?", "Type 0 यानी कुछ नहीं, type 1 यानी खुला पासवर्ड, type 2 यानी message digest, जैसे MD5। नए IOS में key chain के साथ SHA भी है, और OSPFv3 में IPsec या authentication trailer।"],
        ["क्या OSPF authentication रास्तों को छिपाता है?", "नहीं। केबल पर बैठा कोई भी OSPF संदेश पढ़ सकता है। Authentication सिर्फ़ साबित करता है कि किसने भेजा और बीच में बदला नहीं गया।"],
        ["क्या MD5 अब भी ठीक है?", "कुछ न होने से बहुत अच्छा है, पर पुराना है। सब router मानते हों, तो key chain के साथ HMAC-SHA-256 लें।"],
        ["बिना रुकावट key कैसे बदलते हैं?", "सब router पर नए नंबर से दूसरी key जोड़ें। तब router दोनों भेजते हैं। सबके पास नई आ जाए, तो पुरानी हटा दें।"],
        ["passive-interface क्या करता है?", "OSPF उस पोर्ट का नेटवर्क बताता रहता है, पर वहाँ hello न भेजता है न लेता है। इसलिए कोई पड़ोसी नहीं बन सकता। PC वाले हर पोर्ट पर लगाएँ।"],
        ["Longest prefix match क्या है?", "कई रास्ते ठीक बैठें, तो router सबसे लंबे mask वाला लेता है। इसलिए नक़ली /32 रास्ता सही /24 रास्ते से जीतता है, cost कुछ भी हो।"]
      ]
    },
    bn: {
      title: "OSPF authentication", goal: "Router যেন শুধু সেই router-দের বিশ্বাস করে যারা গোপন key জানে।",
      example: "বন্ধুরা একটি গোপন শব্দ ঠিক করে। যে ফোন করে আর শব্দটি জানে না, সে উত্তর পায় না।", need: "Lab 34-এর নেটওয়ার্ক আর আরও একটি 2911 router",
      idea: [
        { t: "এটি কেন দরকার?", say: "OSPF-এ router-রা একে অন্যকে পথ বলে দেয়। সবাই সবাইকে বিশ্বাস করে। এতে সুবিধা, কিন্তু কোনো অচেনা লোক যদি নিজের router লাগিয়ে বলে: PC1-এর পথ আমি জানি, আর তা খুব ছোট? তখন বার্তা অচেনা লোকের কাছে যায়।", w: ["Router-রা পথ বলে দেয়", "সবাই সবাইকে বিশ্বাস করে", "অচেনা মিথ্যে বলতে পারে"] },
        { t: "গোপন শব্দ", say: "ফোনে কথা বলা একদল বন্ধুর কথা ভাবুন। কেউ ফোন করে বলে: আজ দেখা করার জায়গা বদলেছে। এটি কি সত্যি? বন্ধুরা একটি গোপন শব্দ ঠিক করে রেখেছে। যে শব্দটি জানে না, সে উত্তর পায় না, আর কেউ ভুল জায়গায় যায় না।", w: ["বন্ধুরা", "দেখা করার জায়গা বদলেছে!", "আর গোপন শব্দ?"] },
        { t: "অচেনা লোক কী করে", say: "Router-রা সবচেয়ে নিখুঁত পথটি বাছে। নেটওয়ার্ক 192.168.2.0 একটি পুরো রাস্তা। একা ঠিকানা 192.168.2.10 একটি মাত্র বাড়ি। অচেনা লোক ঠিক এই বাড়ির পথ বললে সব router সেটিই নেয়। একটি ছোট মিথ্যে, আর PC1 কোনো বার্তা পায় না।", w: ["192.168.2.0: রাস্তা", "192.168.2.10: একটি বাড়ি", "নিখুঁত পথ জেতে"] },
        { t: "Key কখনও পাঠানো হয় না", say: "প্রতিটি router একই key পায়। OSPF বার্তা পাঠানোর সময় সে বার্তা আর key মিশিয়ে একটি ছোট নম্বর বানায়, যাচাই নম্বর। প্রতিবেশীও তা-ই করে আর মিলিয়ে দেখে। নম্বর এক হলে বার্তা আসল। Key নিজে কখনও কেবল দিয়ে যায় না।", w: ["বার্তা", "Key", "যাচাই নম্বর"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে আমরা একটি নকল router জুড়ি আর দেখি PC0 না জেনেই ভুল ডিভাইসের সঙ্গে কথা বলে। তারপর আমাদের তিনটি router-কে একে একে key দিই। অচেনা router তা জানে না, তাই সে বাইরে। শেষে পথ আবার ঠিক।", w: ["নকল router জুড়ি", "PC0 ঠকে যায়", "Key লাগাই", "ঠিক পথ ফিরে আসে"] }
      ],
      steps: [
        { t: "Lab 34-এর নেটওয়ার্ক", do: ["Lab 34-এর ফাইল খুলে নতুন নামে সেভ করুন।"], why: "OSPF সহ তিনটি router। PC0 হলো 192.168.1.10, PC1 হলো 192.168.2.10।" },
        { t: "আগের প্রতিবেশী", do: ["আরও একটি 2911 রাখুন আর তার G0/0 জুড়ুন Router1-এর G0/2-এ।", "Router1 খুলুন, CLI।"], why: "Router1 দুজন প্রতিবেশীকে চেনে, 3.3.3.3 আর 1.1.1.1। সংখ্যাটি মনে রাখুন। নতুন কেবল এখনও লাল।" },
        { t: "একটি খোলা পোর্ট", do: ["খালি পোর্টটি চালু করুন।"], why: "বাস্তবে এমন হয়: পরের জন্য পোর্ট তৈরি রেখে ভুলে যাওয়া। Lab 34-এর লাইন network 10.0.0.0 একেও ঢাকে, তাই OSPF এখানেও কথা বলে।" },
        { t: "নকল router", do: ["Router3 খুলুন, CLI। আমরা অচেনা লোক সাজি, শুধু নিজের অনুশীলনের নেটওয়ার্কে।"], why: "অচেনা router নিজেকে PC1-এর ঠিকানা দেয়। শেষ লাইনে FULL লেখা: Router1 কোনো প্রশ্ন ছাড়াই তাকে প্রতিবেশী মেনেছে।" },
        { t: "মিথ্যে ছড়িয়ে পড়ে", do: ["Router0-এর তালিকা দেখুন।"], why: "দুটি লাইন: রাস্তা 192.168.2.0, আর একটি বাড়ি 192.168.2.10। দ্বিতীয়টি এসেছে অচেনা router থেকে, আর বেশি নিখুঁত লাইন জেতে।", say: ["192.168.2.10 আমার কাছে থাকে!", "খবর: 192.168.2.10 ওখানে।"] },
        { t: "PC0 ঠকে যায়", do: ["PC0, Command Prompt।"], why: "মাত্র তিনটি ধাপ, আর উত্তর আসে, কিন্তু PC1 থেকে নয়! অচেনা router PC1-এর ঠিকানা নিয়ে উত্তর দেয়। PC0 কোনো তফাত দেখে না।", say: ["PC1-এর কাছে, দয়া করে।", "নিখুঁত পথ ওদিকে যায়।", "192.168.2.10-এর জন্য।", "হ্যাঁ, আমিই PC1!", "এই নিন উত্তর।", "এই নিন উত্তর।"] },
        { t: "Router1-এ key", do: ["Router1-এর তিনটি পোর্টেই key লাগান।"], why: "প্রথম লাইন বলে: area 0-তে প্রতিটি বার্তায় যাচাই নম্বর চাই। বাকিগুলি key দেয়। নম্বর 1 দুই পাশে এক হতে হবে। প্রায় 40 সেকেন্ড পরে সব প্রতিবেশী DOWN, কারণ key এখনও আর কেউ জানে না।" },
        { t: "Router1 একা", do: ["প্রতিবেশীদের কথা জিজ্ঞেস করুন।"], why: "তালিকা খালি। আসল কোম্পানিতে এটি রাতে করা হয়, বা কয়েক সেকেন্ডের মধ্যে সব router-এ key লাগানো হয়।" },
        { t: "Router0-এ key", do: ["Router0-এও একই, শুধু দুটি পোর্ট।"], why: "শেষ লাইন দেখুন: প্রতিবেশী 2.2.2.2 আবার FULL। Key মিলেছে।", say: ["নমস্কার! এই আমার যাচাই নম্বর।", "মিলেছে। নমস্কার, বন্ধু!"] },
        { t: "Router2-এ key", do: ["আর একই জিনিস Router2-এ।"], why: "এখন আমাদের তিনটি router আবার একসঙ্গে। Router3-কে ছুঁই না, সে key জানে না।" },
        { t: "অচেনা router বাইরে", do: ["Router1 যাচাই করুন।"], why: "আবার শুধু দুজন প্রতিবেশী, আর 192.168.2.10-এর লাইনটি নেই। পোর্ট G0/2-এ লেখা: Neighbor Count is 0, Message digest authentication enabled।", say: ["নমস্কার! 192.168.2.10 আমার কাছে থাকে।", "যাচাই নম্বর নেই। আমি শুনছি না।"] },
        { t: "Ping সত্যি বলে", do: ["PC0 থেকে ping পাঠান।"], why: "TTL মিলিয়ে দেখুন। অচেনা router-এর সময় ছিল 253, এখন 125। PC শুরু করে 128 থেকে, router 255 থেকে। তাই এখন একটি PC উত্তর দিচ্ছে, আসল PC1। প্রথম বার্তাটি MAC ঠিকানা খোঁজার সময় হারিয়েছে।" },
        { t: "ঠিক পথ", do: ["পথটি আরেকবার দেখুন, তারপর ফাইল সেভ করুন।"], why: "চারটি ধাপ: Router0, Router1, Router2 আর PC1। এটিই ঠিক।", say: ["PC1-এর কাছে, দয়া করে।", "Router1 হয়ে।", "Router2 এই রাস্তা চেনে।", "এটি আপনার জন্য।"] }
      ],
      fix: [["প্রতিবেশীরা ফেরে না", "Key-র নম্বর, key-র শব্দ আর বড়-ছোট অক্ষর দুই প্রান্তে এক হতে হবে। তারপর 40 সেকেন্ড পর্যন্ত অপেক্ষা করুন।"], ["শুধু এক পাশে authentication আছে", "তখন প্রতিবেশী হয় না। show ip ospf interface g0/1 দিয়ে দেখুন। সেখানে লেখা থাকতে হবে: Message digest authentication enabled।"], ["শুরুতে অচেনা router প্রতিবেশী হয় না", "দুই প্রান্তে একই ছোট নেটওয়ার্কের ঠিকানা লাগে, 10.0.0.13 আর 10.0.0.14, আর পোর্ট চালু থাকতে হবে।"], ["PC0 এখনও অচেনা router-এর কাছে যায়", "তালিকা থেকে পুরোনো লাইন না যাওয়া পর্যন্ত অপেক্ষা করুন। show ip route ospf দিয়ে দেখুন।"]],
      quiz: ["Router1-এর পোর্ট G0/2 একেবারেই লাগে না। শুধু key-র চেয়েও ভালো কী হবে?", "shutdown দিয়ে পোর্ট বন্ধ করুন, বা passive-interface g0/2 লাগান যাতে OSPF সেখানে কথা না বলে। দুটিই সবচেয়ে ভালো: যা লাগে না তা বন্ধ, আর যেখানে router কথা বলে সেখানে key।"],
      test: [
        { q: "নকল router বিপজ্জনক কেন?", o: ["অনেক বিদ্যুৎ লাগে", "বাকিরা তার মিথ্যে পথ বিশ্বাস করে", "শব্দ করে"], w: "তখন বার্তা ভুল ডিভাইসে যায়।" },
        { q: "Router কোন পথ বেছে নেয়?", o: ["বেশি নিখুঁতটি", "পুরোনোটি", "লম্বা নামেরটি"], w: "একটি বাড়ি পুরো রাস্তার চেয়ে জেতে।" },
        { q: "message-digest-এ কেবল দিয়ে কী যায়?", o: ["Key", "যাচাই নম্বর", "কিছুই না"], w: "Key নিজে কখনও পাঠানো হয় না।" },
        { q: "দুই প্রান্তে কী এক হতে হবে?", o: ["Key-র নম্বর আর key", "Router-এর নাম", "মডেল"], w: "নইলে তারা প্রতিবেশী হয় না।" },
        { q: "TTL 253 আমাদের কী বলল?", o: ["উত্তর দিয়েছে router, PC নয়", "কেবল ছেঁড়া", "Ping ধীর ছিল"], w: "Router শুরু করে 255 থেকে, এই PC 128 থেকে।" }
      ],
      ask: [
        ["OSPF authentication কত রকমের?", "Type 0 মানে কিছু নেই, type 1 মানে খোলা পাসওয়ার্ড, type 2 মানে message digest, যেমন MD5। নতুন IOS-এ key chain সহ SHA-ও আছে, আর OSPFv3-এ IPsec বা authentication trailer।"],
        ["OSPF authentication কি পথগুলি লুকোয়?", "না। কেবলে বসা যে কেউ OSPF বার্তা পড়তে পারে। Authentication শুধু প্রমাণ করে কে পাঠিয়েছে আর মাঝপথে বদলায়নি।"],
        ["MD5 কি এখনও যথেষ্ট ভালো?", "কিছু না থাকার চেয়ে অনেক ভালো, কিন্তু পুরোনো। সব router মানলে key chain সহ HMAC-SHA-256 নিন।"],
        ["না থামিয়ে key কীভাবে বদলাবেন?", "সব router-এ নতুন নম্বরে দ্বিতীয় key যোগ করুন। তখন router-রা দুটিই পাঠায়। সবার কাছে নতুনটি এলে পুরোনোটি সরান।"],
        ["passive-interface কী করে?", "OSPF সেই পোর্টের নেটওয়ার্ক জানায়, কিন্তু সেখানে hello পাঠায় না আর নেয়ও না। তাই কোনো প্রতিবেশী হতে পারে না। PC-র প্রতিটি পোর্টে লাগান।"],
        ["Longest prefix match কী?", "কয়েকটি পথ মিললে router সবচেয়ে লম্বা mask-এরটি নেয়। তাই নকল /32 পথ ঠিক /24 পথকে হারায়, cost যা-ই হোক।"]
      ]
    }
  };
}
