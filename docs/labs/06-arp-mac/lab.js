{
  const D = ["PC0", "PC1", "PC2", "Laptop0", "Printer0"], FULL = ["Switch0", ...D, "link", ...D.map(x => x + ".ip")], REST = D.slice(1);
  const rows = (x, words, at, gap = 1.2) => words.map((t, i) => ({ k: "text", x, y: 215 + i * 36, t, at: at + i * gap }));
  window.LAB = {
    title: "ARP and MAC address table",
    goal: "See how a PC finds the MAC address behind an IP address, and how a switch learns which device is on which port.",
    example: "You know the house address, but not the face of the person. So you stand in the street and call out: Who lives in house 2?",
    need: "The office network you saved in Lab 5",
    file: "06-arp-mac.pkt", audio: true, z: .72, ttl: 255,
    nodes: {
      Switch0: { x: 350, y: 104, kind: "switch" },
      PC0: { x: 70, y: 186, ip: "192.168.10.1", mac: "000C.8573.D2E0" }, PC1: { x: 210, y: 186, ip: "192.168.10.2", mac: "00D0.BC1D.70D4" }, PC2: { x: 350, y: 186, ip: "192.168.10.3", mac: "0090.0CA5.7560" },
      Laptop0: { x: 490, y: 186, kind: "laptop", ip: "192.168.10.4", mac: "0001.6425.1A2B" }, Printer0: { x: 630, y: 186, kind: "printer", ip: "192.168.10.5", mac: "0007.EC85.1295" }
    },
    links: D.map(x => [x, "Switch0"]),
    idea: [
      { t: "Why do we need this?", say: "Every device has two addresses. The IP address is given by you, and you can change it. The MAC address is given by the factory. You type the IP address, but the cable needs the MAC address. So the PC must find one from the other.", w: ["IP address: you give it", "MAC address: from the factory", "I know the IP. What is the MAC?"],
        draw: [{ k: "pc", x: 170, y: 190, t: "PC1", at: .2 }, { k: "text", x: 440, y: 130, t: 0, at: 2.5 }, { k: "ip", x: 440, y: 165, net: "192.168.10", host: ".2", at: 3 }, { k: "text", x: 440, y: 225, t: 1, at: 6 }, { k: "text", x: 440, y: 258, t: "00D0.BC1D.70D4", at: 6.5 }, { k: "text", x: 320, y: 345, t: 2, at: 10 }] },
      { t: "Think of calling out in the street", say: "You have a letter for house 2, but you do not know who lives there. You stand in the street and call out loudly: Who lives in house 2? Everybody hears you. Only one person answers: That is me.", w: ["Who lives in house 2?", "House 2", "House 3", "House 4", "That is me!"],
        draw: [{ k: "road", x: 40, y: 330, x2: 600, y2: 330, at: .1 }, { k: "pc", x: 90, y: 240, t: "PC0", z: .7, at: .2 }, { k: "house", x: 260, y: 245, t: 1, z: .85, at: .5 }, { k: "house", x: 400, y: 245, t: 2, z: .85, at: .8 }, { k: "house", x: 540, y: 245, t: 3, z: .85, at: 1.1 }, { k: "say", x: 130, y: 175, t: 0, at: 4, end: 9 }, { k: "say", x: 260, y: 155, t: 4, at: 10 }] },
      { t: "ARP asks everyone", say: "The computer does the same thing. This is called ARP, the Address Resolution Protocol. PC0 sends one question to all devices. A message to everyone is called a broadcast. The device with that IP address answers with its MAC address.", w: ["Who has 192.168.10.2?", "It is me. Here is my MAC."],
        draw: [...[90, 320, 550].map((x, i) => ({ k: "line", x: 320, y: 120, x2: x, y2: 270, at: .5 + i * .2 })), { k: "sw", x: 320, y: 115, t: "Switch0", z: .85, at: .1 }, ...[90, 320, 550].map((x, i) => ({ k: "pc", x, y: 290, t: ["PC0", "PC1", "PC2"][i], z: .75, at: .2 + i * .2 })), { k: "say", x: 130, y: 205, t: 0, at: 4, end: 9.5 }, { k: "go", icon: "arp", x: 110, y: 245, x2: 285, y2: 145, at: 5 }, { k: "go", icon: "arp", x: 320, y: 155, x2: 320, y2: 245, at: 7 }, { k: "go", icon: "arp", x: 355, y: 145, x2: 530, y2: 245, at: 7 }, { k: "say", x: 330, y: 212, t: 1, at: 11 }] },
      { t: "The PC keeps a small list", say: "PC0 writes the answer in a small list, called the ARP table. Next time it does not need to ask. After some time the list is cleared, and it asks again.", w: ["ARP table of PC0", "IP address", "MAC address"],
        draw: [{ k: "win", x: 320, y: 195, w: 480, h: 220, t: 0, at: .3 }, { k: "text", x: 200, y: 165, t: 1, at: 1.5 }, { k: "text", x: 430, y: 165, t: 2, at: 1.5 }, { k: "ip", x: 200, y: 215, net: "192.168.10", host: ".2", at: 3 }, { k: "text", x: 430, y: 215, t: "00D0.BC1D.70D4", at: 4 }] },
      { t: "The switch keeps a list too", say: "The switch also has a list, but a different one. It writes the MAC address and the port. It learns by looking at who sent each message. Remember it like this: the PC joins IP to MAC, and the switch joins MAC to port.", w: ["PC: IP → MAC", "Switch: MAC → port", "MAC address table of Switch0"],
        draw: [{ k: "win", x: 320, y: 165, w: 500, h: 210, t: 2, at: .3 }, ...rows(320, ["000C.8573.D2E0  →  Fa0/1", "00D0.BC1D.70D4  →  Fa0/2"], 3).map(x => ({ ...x, y: x.y - 60 })), { k: "text", x: 320, y: 320, t: 0, at: 9 }, { k: "text", x: 320, y: 355, t: 1, at: 11 }] },
      { t: "Our plan", say: "We will look at both lists when they are empty, send one message, and watch the lists fill up.", w: ["Open the Lab 5 file", "See two empty lists", "Send one ping slowly", "See both lists filled"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the Lab 5 file", img: "01-open", hi: [410, 185, 560, 310], show: FULL, do: ["Click the Open icon and choose the file you saved in Lab 5.", "Wait until all lights are green."], why: "When a file is opened, all devices start fresh, so their lists are empty. That is what we want." },
      { t: "PC0 knows nobody", img: "02-arp-empty", hi: [420, 158, 250, 42], show: FULL, do: ["Open PC0, then Desktop, then Command Prompt.", "Type the command below."], cmd: "arp -a", why: "No ARP Entries Found means that PC0 has not learned any MAC address yet." },
      { t: "The switch knows nobody", img: "03-mac-empty", hi: [418, 513, 314, 100], show: FULL, do: ["Open Switch0 and click the CLI tab.", "Press Enter, type enable and press Enter.", "Type the command below."], cmd: "show mac address-table", why: "The table has only headings. No device has sent a message yet." },
      { t: "Show ARP and ICMP", img: "04-filters", hi: [527, 164, 84, 70], show: FULL, do: ["Click Simulation at the bottom right.", "Click Show All/None once, then Edit Filters.", "Tick ARP and ICMP, then close the small window."], why: "ARP finds the MAC address. ICMP is the ping itself. We want to see both." },
      { t: "Send one message", img: "05-two-messages", hi: [434, 203, 62, 32], show: FULL, do: ["Click Add Simple PDU, the closed envelope at the top.", "Click PC0, then PC1.", "Two envelopes appear at PC0."], why: "The ping is ready, but PC0 does not know the MAC address of PC1. So the ARP question must go first, and the ping waits." },
      { t: "The question goes out", img: "06-ask-switch", hi: [640, 303, 86, 48], show: FULL, do: ["Click the Capture then Forward button once.", "The ARP message is at the switch."], why: "The switch reads who sent it. Now it knows that PC0 is on port Fa0/1.",
        flow: [["PC0", "Switch0", "ARP", "Who has 192.168.10.2?", "req", ["PC0", "PC1"]]] },
      { t: "Everyone hears it", img: "07-ask-all", hi: [420, 180, 550, 310], show: FULL, do: ["Click the button again.", "Four devices now have the message."], why: "The question goes to the address FFFF.FFFF.FFFF, which means everyone. The switch copies it to all other ports.",
        flow: [["Switch0", REST, "ARP", "A question for everyone.", "req", ["PC0", "PC1"]]] },
      { t: "Only PC1 answers", img: "08-answer", hi: [640, 303, 86, 48], show: FULL, do: ["Click the button again.", "One answer comes back to the switch."], why: "The others see that the IP address is not theirs, so they stay silent. The switch now also learns that PC1 is on port Fa0/2.",
        flow: [["PC1", "Switch0", "ARP", "It is me. Here is my MAC.", "rep", ["PC1", "PC0"]]] },
      { t: "PC0 gets the answer", img: "09-answer-pc0", hi: [434, 203, 62, 32], show: FULL, do: ["Click the button again.", "The answer goes only to PC0."], why: "An answer is for one device, so it is not a broadcast. PC0 saves the MAC address, and the waiting ping can go.",
        flow: [["Switch0", "PC0", "ARP", "This is only for PC0.", "rep", ["PC1", "PC0"]]] },
      { t: "Now the ping can go", img: "10-icmp", hi: [655, 180, 62, 55], show: FULL, do: ["Click the button two times.", "The ICMP message is at PC1."], why: "This time the switch sends it only to PC1, because it knows the port.",
        flow: [["PC0", "Switch0", "ICMP", "Are you there?", "req", ["PC0", "PC1"]], ["Switch0", "PC1", "ICMP", "I know the port now.", "req", ["PC0", "PC1"]]] },
      { t: "The reply is home", img: "11-done", hi: [414, 200, 62, 45], show: FULL, do: ["Click the button two more times.", "Look at the list at the bottom. It says Successful."], why: "One question, one answer, then the ping. All this takes less than a second in real life.",
        flow: [["PC1", "Switch0", "ICMP", "Yes, I am here.", "rep", ["PC1", "PC0"]], ["Switch0", "PC0", "ICMP", "Here is the answer.", "rep", ["PC1", "PC0"]]] },
      { t: "PC0 now knows PC1", img: "12-arp-full", hi: [420, 184, 430, 48], show: FULL, do: ["Click Realtime.", "Open the Command Prompt on PC0 and type the same command again."], cmd: "arp -a", why: "The list has one line now: the IP address of PC1 and its MAC address. Dynamic means that PC0 learned it by itself." },
      { t: "The switch knows both", img: "13-mac-full", hi: [418, 490, 314, 128], show: FULL, do: ["Open the CLI of Switch0 and type the same command again."], cmd: "show mac address-table", why: "PC0 is on Fa0/1 and PC1 is on Fa0/2. The other devices sent nothing, so the switch does not know them yet." },
      { t: "Clear the list", img: "14-arp-clear", hi: [420, 240, 260, 54], show: FULL, do: ["On PC0 type the command below.", "Type arp -a again. The list is empty."], cmd: "arp -d", why: "Use this when a device was replaced and the old MAC address is still in the list. The next ping will ask again." }
    ],
    fix: [["The list is not empty at the start", "Someone already sent a ping. Type arp -d on the PC, or open the file again."], ["You see only one envelope at PC0", "PC0 already knows PC1, so ARP is not needed. Type arp -d and try again."], ["A MAC address is missing in the switch", "That device has not sent anything lately. Ping it and look again."]],
    quiz: ["Send a ping from PC2 to Printer0. Which new lines will you see in the table of the switch?", "Two new lines: PC2 on Fa0/3 and Printer0 on Fa0/5. The switch learns the sender of the question and the sender of the answer."],
    test: [
      { q: "What does ARP find?", o: ["The IP address of a website", "The MAC address for an IP address", "The best road to a network"], a: 1, w: "You know the IP address. ARP asks who has it and gets the MAC address." },
      { q: "Who receives an ARP question?", o: ["Everyone in the LAN", "Only the right PC", "Only the switch"], a: 0, w: "It is a broadcast, sent to FFFF.FFFF.FFFF." },
      { q: "Who answers it?", o: ["All devices", "The switch", "Only the device with that IP address"], a: 2, w: "The others see that it is not their address and stay silent." },
      { q: "What does the table of a switch join together?", o: ["IP address and name", "MAC address and port", "IP address and port"], a: 1, w: "The switch notes which MAC address came in on which port." },
      { q: "Which command shows the ARP list on a PC?", o: ["arp -a", "arp -d", "ipconfig"], a: 0, w: "arp -a shows the list. arp -d clears it." }
    ],
    ask: [
      ["What is ARP?", "Address Resolution Protocol. It finds the MAC address of a device when its IPv4 address is known, inside the same LAN."],
      ["Is an ARP request a broadcast or a unicast?", "The request is a broadcast, sent to FFFF.FFFF.FFFF. The reply is a unicast, sent only to the one who asked."],
      ["What is the difference between an ARP table and a MAC address table?", "The ARP table is in PCs and routers and joins IP to MAC. The MAC address table is in a switch and joins MAC to port."],
      ["What does a switch do with a frame whose destination MAC it does not know?", "It floods it: it sends the frame out of all ports in the VLAN except the one it came from."],
      ["What is ARP spoofing, and how can you stop it?", "An attacker sends false ARP replies, so traffic goes to the wrong device. Dynamic ARP Inspection together with DHCP snooping on switches can block it."]
    ],
    hi: {
      title: "ARP और MAC address table", goal: "देखें कि PC, IP पते से MAC पता कैसे ढूँढता है, और switch कैसे सीखता है कि कौन किस पोर्ट पर है।",
      example: "आपको घर का पता मालूम है, पर वहाँ रहने वाले को नहीं पहचानते। तो आप गली में आवाज़ लगाते हैं: घर 2 में कौन रहता है?", need: "Lab 5 में सेव किया हुआ दफ़्तर का नेटवर्क",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हर डिवाइस के दो पते होते हैं। IP पता आप देते हैं और उसे बदल सकते हैं। MAC पता कारख़ाने से आता है। आप IP पता लिखते हैं, पर केबल पर MAC पता चाहिए। इसलिए PC को एक से दूसरा ढूँढना पड़ता है।", w: ["IP पता: आप देते हैं", "MAC पता: कारख़ाने से", "IP मालूम है। MAC क्या है?"] },
        { t: "गली में आवाज़ लगाना सोचिए", say: "आपके पास घर 2 की चिट्ठी है, पर आप नहीं जानते कि वहाँ कौन रहता है। आप गली में ज़ोर से पूछते हैं: घर 2 में कौन रहता है? सब सुनते हैं। सिर्फ़ एक जवाब देता है: मैं रहता हूँ।", w: ["घर 2 में कौन रहता है?", "घर 2", "घर 3", "घर 4", "मैं रहता हूँ!"] },
        { t: "ARP सबसे पूछता है", say: "कंप्यूटर भी यही करता है। इसे ARP कहते हैं, यानी Address Resolution Protocol। PC0 एक सवाल सभी डिवाइस को भेजता है। सबको भेजे गए संदेश को broadcast कहते हैं। जिसका वह IP पता है, वही अपना MAC पता बताता है।", w: ["192.168.10.2 किसके पास है?", "मेरे पास। यह मेरा MAC है।"] },
        { t: "PC एक छोटी सूची रखता है", say: "PC0 जवाब को एक छोटी सूची में लिख लेता है, जिसे ARP table कहते हैं। अगली बार पूछना नहीं पड़ता। कुछ समय बाद सूची साफ़ हो जाती है और वह फिर पूछता है।", w: ["PC0 की ARP table", "IP पता", "MAC पता"] },
        { t: "Switch की भी एक सूची है", say: "Switch के पास भी सूची होती है, पर अलग तरह की। वह MAC पता और पोर्ट लिखता है। हर संदेश किसने भेजा, यह देखकर वह सीखता है। ऐसे याद रखें: PC, IP को MAC से जोड़ता है, और switch, MAC को पोर्ट से।", w: ["PC: IP → MAC", "Switch: MAC → पोर्ट", "Switch0 की MAC address table"] },
        { t: "हमारी योजना", say: "हम दोनों सूचियाँ ख़ाली देखेंगे, एक संदेश भेजेंगे और सूचियों को भरते हुए देखेंगे।", w: ["Lab 5 की फ़ाइल खोलें", "दो ख़ाली सूचियाँ देखें", "एक ping धीरे-धीरे भेजें", "दोनों भरी सूचियाँ देखें"] }
      ],
      steps: [
        { t: "Lab 5 की फ़ाइल खोलें", do: ["Open आइकन पर क्लिक करें और Lab 5 में सेव की हुई फ़ाइल चुनें।", "सारी लाइट हरी होने तक रुकें।"], why: "फ़ाइल खुलने पर सारे डिवाइस नए सिरे से चालू होते हैं, इसलिए उनकी सूचियाँ ख़ाली होती हैं। हमें यही चाहिए।" },
        { t: "PC0 किसी को नहीं जानता", do: ["PC0 खोलें, फिर Desktop, फिर Command Prompt।", "नीचे दी गई कमांड लिखें।"], why: "No ARP Entries Found का मतलब है कि PC0 ने अभी कोई MAC पता नहीं सीखा है।" },
        { t: "Switch भी किसी को नहीं जानता", do: ["Switch0 खोलें और CLI टैब पर क्लिक करें।", "Enter दबाएँ, enable लिखें और Enter दबाएँ।", "नीचे दी गई कमांड लिखें।"], why: "Table में सिर्फ़ शीर्षक हैं। अभी तक किसी डिवाइस ने संदेश नहीं भेजा है।" },
        { t: "ARP और ICMP दिखाएँ", do: ["नीचे दाईं ओर Simulation पर क्लिक करें।", "Show All/None पर एक बार क्लिक करें, फिर Edit Filters पर।", "ARP और ICMP पर निशान लगाएँ, फिर छोटी विंडो बंद करें।"], why: "ARP, MAC पता ढूँढता है। ICMP ख़ुद ping है। हमें दोनों देखने हैं।" },
        { t: "एक संदेश भेजें", do: ["ऊपर बंद लिफ़ाफ़े वाले Add Simple PDU पर क्लिक करें।", "PC0 पर क्लिक करें, फिर PC1 पर।", "PC0 पर दो लिफ़ाफ़े दिखते हैं।"], why: "Ping तैयार है, पर PC0 को PC1 का MAC पता नहीं मालूम। इसलिए ARP का सवाल पहले जाएगा और ping इंतज़ार करेगा।" },
        { t: "सवाल निकल पड़ा", do: ["Capture then Forward बटन एक बार दबाएँ।", "ARP संदेश switch पर है।"], why: "Switch पढ़ता है कि इसे किसने भेजा। अब उसे पता है कि PC0 पोर्ट Fa0/1 पर है।", say: ["192.168.10.2 किसके पास है?"] },
        { t: "सब सुनते हैं", do: ["बटन फिर दबाएँ।", "अब चार डिवाइस के पास संदेश है।"], why: "सवाल FFFF.FFFF.FFFF पते पर जाता है, जिसका मतलब है सब। Switch इसकी नक़ल बाक़ी सभी पोर्ट पर भेजता है।", say: ["यह सवाल सबके लिए है।"] },
        { t: "सिर्फ़ PC1 जवाब देता है", do: ["बटन फिर दबाएँ।", "एक जवाब switch पर लौटता है।"], why: "बाक़ी देखते हैं कि IP पता उनका नहीं है, इसलिए चुप रहते हैं। अब switch यह भी सीख लेता है कि PC1 पोर्ट Fa0/2 पर है।", say: ["मेरे पास। यह मेरा MAC है।"] },
        { t: "PC0 को जवाब मिला", do: ["बटन फिर दबाएँ।", "जवाब सिर्फ़ PC0 को जाता है।"], why: "जवाब एक ही डिवाइस के लिए है, इसलिए यह broadcast नहीं है। PC0 यह MAC पता लिख लेता है, और रुका हुआ ping अब जा सकता है।", say: ["यह सिर्फ़ PC0 के लिए है।"] },
        { t: "अब ping जा सकता है", do: ["बटन दो बार दबाएँ।", "ICMP संदेश PC1 पर है।"], why: "इस बार switch इसे सिर्फ़ PC1 को भेजता है, क्योंकि उसे पोर्ट मालूम है।", say: ["क्या आप वहाँ हैं?", "अब मुझे पोर्ट मालूम है।"] },
        { t: "जवाब घर पहुँच गया", do: ["बटन दो बार और दबाएँ।", "नीचे की सूची देखें। वहाँ Successful लिखा है।"], why: "एक सवाल, एक जवाब, फिर ping। असल में यह सब एक सेकंड से भी कम में हो जाता है।", say: ["हाँ, मैं यहाँ हूँ।", "यह रहा जवाब।"] },
        { t: "PC0 अब PC1 को जानता है", do: ["Realtime पर क्लिक करें।", "PC0 पर Command Prompt खोलें और वही कमांड फिर लिखें।"], why: "अब सूची में एक पंक्ति है: PC1 का IP पता और उसका MAC पता। Dynamic का मतलब है कि PC0 ने इसे ख़ुद सीखा।" },
        { t: "Switch दोनों को जानता है", do: ["Switch0 का CLI खोलें और वही कमांड फिर लिखें।"], why: "PC0, Fa0/1 पर है और PC1, Fa0/2 पर। बाक़ी डिवाइस ने कुछ नहीं भेजा, इसलिए switch उन्हें अभी नहीं जानता।" },
        { t: "सूची साफ़ करें", do: ["PC0 पर नीचे दी गई कमांड लिखें।", "फिर से arp -a लिखें। सूची ख़ाली है।"], why: "जब कोई डिवाइस बदला गया हो और सूची में पुराना MAC पता बचा हो, तब यह काम आता है। अगला ping फिर से पूछेगा।" }
      ],
      fix: [["शुरू में सूची ख़ाली नहीं है", "किसी ने पहले ping भेजा है। PC पर arp -d लिखें या फ़ाइल फिर से खोलें।"], ["PC0 पर एक ही लिफ़ाफ़ा दिखता है", "PC0 पहले से PC1 को जानता है, इसलिए ARP की ज़रूरत नहीं। arp -d लिखकर फिर कोशिश करें।"], ["Switch में कोई MAC पता नहीं दिख रहा", "उस डिवाइस ने हाल में कुछ नहीं भेजा। उसे ping करें और फिर देखें।"]],
      quiz: ["PC2 से Printer0 को ping भेजें। Switch की table में कौन-सी नई पंक्तियाँ दिखेंगी?", "दो नई पंक्तियाँ: PC2, Fa0/3 पर और Printer0, Fa0/5 पर। Switch सवाल भेजने वाले और जवाब भेजने वाले, दोनों को सीखता है।"],
      test: [
        { q: "ARP क्या ढूँढता है?", o: ["वेबसाइट का IP पता", "IP पते का MAC पता", "नेटवर्क का सबसे अच्छा रास्ता"], w: "IP पता आपको मालूम है। ARP पूछता है कि वह किसके पास है और MAC पता ले आता है।" },
        { q: "ARP का सवाल किसे मिलता है?", o: ["LAN में सबको", "सिर्फ़ सही PC को", "सिर्फ़ switch को"], w: "यह broadcast है और FFFF.FFFF.FFFF पर भेजा जाता है।" },
        { q: "जवाब कौन देता है?", o: ["सारे डिवाइस", "Switch", "सिर्फ़ वह डिवाइस जिसका वह IP पता है"], w: "बाक़ी देखते हैं कि पता उनका नहीं है और चुप रहते हैं।" },
        { q: "Switch की table किन दो चीज़ों को जोड़ती है?", o: ["IP पता और नाम", "MAC पता और पोर्ट", "IP पता और पोर्ट"], w: "Switch लिखता है कि कौन-सा MAC पता किस पोर्ट से आया।" },
        { q: "PC पर ARP सूची कौन-सी कमांड दिखाती है?", o: ["arp -a", "arp -d", "ipconfig"], w: "arp -a सूची दिखाती है। arp -d उसे साफ़ करती है।" }
      ],
      ask: [
        ["ARP क्या है?", "Address Resolution Protocol। एक ही LAN में IPv4 पता मालूम हो तो यह डिवाइस का MAC पता ढूँढता है।"],
        ["ARP request broadcast है या unicast?", "Request broadcast है, जो FFFF.FFFF.FFFF पर जाती है। Reply unicast है, जो सिर्फ़ पूछने वाले को जाती है।"],
        ["ARP table और MAC address table में क्या फ़र्क़ है?", "ARP table PC और router में होती है और IP को MAC से जोड़ती है। MAC address table switch में होती है और MAC को पोर्ट से जोड़ती है।"],
        ["Switch को destination MAC न मालूम हो तो वह frame का क्या करता है?", "वह flooding करता है: frame को VLAN के सभी पोर्ट पर भेजता है, सिवाय उस पोर्ट के जहाँ से वह आया।"],
        ["ARP spoofing क्या है और इसे कैसे रोकें?", "हमलावर झूठे ARP reply भेजता है, जिससे traffic ग़लत डिवाइस पर जाता है। Switch पर DHCP snooping के साथ Dynamic ARP Inspection इसे रोक सकता है।"]
      ]
    },
    bn: {
      title: "ARP ও MAC address table", goal: "দেখুন PC কীভাবে IP ঠিকানা থেকে MAC ঠিকানা খোঁজে, আর switch কীভাবে শেখে কে কোন পোর্টে আছে।",
      example: "আপনি বাড়ির ঠিকানা জানেন, কিন্তু সেখানে কে থাকে তাকে চেনেন না। তাই রাস্তায় দাঁড়িয়ে ডাকেন: বাড়ি ২-এ কে থাকেন?", need: "Lab 5-এ সেভ করা অফিসের নেটওয়ার্ক",
      idea: [
        { t: "এটি কেন দরকার?", say: "প্রতিটি ডিভাইসের দুটি ঠিকানা থাকে। IP ঠিকানা আপনি দেন, আর বদলাতেও পারেন। MAC ঠিকানা আসে কারখানা থেকে। আপনি IP ঠিকানা লেখেন, কিন্তু কেবলে MAC ঠিকানা লাগে। তাই PC-কে একটি থেকে অন্যটি খুঁজতে হয়।", w: ["IP ঠিকানা: আপনি দেন", "MAC ঠিকানা: কারখানা থেকে", "IP জানি। MAC কী?"] },
        { t: "রাস্তায় ডাক দেওয়া ভাবুন", say: "আপনার কাছে বাড়ি ২-এর চিঠি আছে, কিন্তু সেখানে কে থাকে জানেন না। আপনি রাস্তায় জোরে জিজ্ঞাসা করেন: বাড়ি ২-এ কে থাকেন? সবাই শোনে। শুধু একজন উত্তর দেয়: আমি থাকি।", w: ["বাড়ি ২-এ কে থাকেন?", "বাড়ি ২", "বাড়ি ৩", "বাড়ি ৪", "আমি থাকি!"] },
        { t: "ARP সবাইকে জিজ্ঞাসা করে", say: "কম্পিউটারও তাই করে। একে ARP বলে, মানে Address Resolution Protocol। PC0 একটি প্রশ্ন সব ডিভাইসকে পাঠায়। সবাইকে পাঠানো বার্তাকে broadcast বলে। যার সেই IP ঠিকানা, সে নিজের MAC ঠিকানা জানায়।", w: ["192.168.10.2 কার?", "আমার। এই আমার MAC।"] },
        { t: "PC একটি ছোট তালিকা রাখে", say: "PC0 উত্তরটি একটি ছোট তালিকায় লিখে রাখে, যাকে ARP table বলে। পরের বার আর জিজ্ঞাসা করতে হয় না। কিছু সময় পর তালিকা মুছে যায়, তখন সে আবার জিজ্ঞাসা করে।", w: ["PC0-র ARP table", "IP ঠিকানা", "MAC ঠিকানা"] },
        { t: "Switch-এরও একটি তালিকা আছে", say: "Switch-এরও তালিকা আছে, তবে অন্য রকম। সে MAC ঠিকানা আর পোর্ট লেখে। প্রতিটি বার্তা কে পাঠাল, তা দেখে সে শেখে। এভাবে মনে রাখুন: PC জোড়ে IP আর MAC, আর switch জোড়ে MAC আর পোর্ট।", w: ["PC: IP → MAC", "Switch: MAC → পোর্ট", "Switch0-র MAC address table"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি তালিকা খালি অবস্থায় দেখব, একটি বার্তা পাঠাব, আর তালিকা ভরে ওঠা দেখব।", w: ["Lab 5-এর ফাইল খুলুন", "দুটি খালি তালিকা দেখুন", "একটি ping ধীরে পাঠান", "দুটি ভরা তালিকা দেখুন"] }
      ],
      steps: [
        { t: "Lab 5-এর ফাইল খুলুন", do: ["Open আইকনে ক্লিক করে Lab 5-এ সেভ করা ফাইলটি বাছুন।", "সব আলো সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।"], why: "ফাইল খুললে সব ডিভাইস নতুন করে চালু হয়, তাই তাদের তালিকা খালি থাকে। আমাদের সেটিই দরকার।" },
        { t: "PC0 কাউকে চেনে না", do: ["PC0 খুলুন, তারপর Desktop, তারপর Command Prompt।", "নিচের কমান্ডটি লিখুন।"], why: "No ARP Entries Found মানে PC0 এখনও কোনো MAC ঠিকানা শেখেনি।" },
        { t: "Switch-ও কাউকে চেনে না", do: ["Switch0 খুলে CLI ট্যাবে ক্লিক করুন।", "Enter চাপুন, enable লিখে আবার Enter চাপুন।", "নিচের কমান্ডটি লিখুন।"], why: "Table-এ শুধু শিরোনাম আছে। এখনও কোনো ডিভাইস বার্তা পাঠায়নি।" },
        { t: "ARP আর ICMP দেখান", do: ["নিচে ডান দিকে Simulation-এ ক্লিক করুন।", "Show All/None-এ একবার ক্লিক করুন, তারপর Edit Filters-এ।", "ARP আর ICMP-তে টিক দিন, তারপর ছোট উইন্ডোটি বন্ধ করুন।"], why: "ARP খোঁজে MAC ঠিকানা। ICMP হলো ping নিজেই। আমরা দুটিই দেখতে চাই।" },
        { t: "একটি বার্তা পাঠান", do: ["ওপরের বন্ধ খামের আইকন Add Simple PDU-তে ক্লিক করুন।", "PC0-তে ক্লিক করুন, তারপর PC1-এ।", "PC0-তে দুটি খাম দেখা যায়।"], why: "Ping তৈরি, কিন্তু PC0 জানে না PC1-এর MAC ঠিকানা। তাই আগে ARP-এর প্রশ্ন যাবে, আর ping অপেক্ষা করবে।" },
        { t: "প্রশ্ন বেরিয়ে পড়ল", do: ["Capture then Forward বোতামটি একবার চাপুন।", "ARP বার্তাটি এখন switch-এ।"], why: "Switch পড়ে দেখে কে এটি পাঠাল। এখন সে জানে PC0 আছে Fa0/1 পোর্টে।", say: ["192.168.10.2 কার?"] },
        { t: "সবাই শোনে", do: ["বোতামটি আবার চাপুন।", "এখন চারটি ডিভাইসের কাছে বার্তাটি আছে।"], why: "প্রশ্নটি যায় FFFF.FFFF.FFFF ঠিকানায়, যার মানে সবাই। Switch এর নকল বাকি সব পোর্টে পাঠায়।", say: ["এই প্রশ্ন সবার জন্য।"] },
        { t: "শুধু PC1 উত্তর দেয়", do: ["বোতামটি আবার চাপুন।", "একটি উত্তর switch-এ ফিরে আসে।"], why: "বাকিরা দেখে IP ঠিকানাটি তাদের নয়, তাই চুপ থাকে। Switch এখন এটিও শেখে যে PC1 আছে Fa0/2 পোর্টে।", say: ["আমার। এই আমার MAC।"] },
        { t: "PC0 উত্তর পেল", do: ["বোতামটি আবার চাপুন।", "উত্তরটি শুধু PC0-র কাছে যায়।"], why: "উত্তর একটিই ডিভাইসের জন্য, তাই এটি broadcast নয়। PC0 সেই MAC ঠিকানা লিখে রাখে, আর থেমে থাকা ping এবার যেতে পারে।", say: ["এটি শুধু PC0-র জন্য।"] },
        { t: "এবার ping যেতে পারে", do: ["বোতামটি দুবার চাপুন।", "ICMP বার্তাটি এখন PC1-এ।"], why: "এবার switch এটি শুধু PC1-কে পাঠায়, কারণ সে পোর্টটি জানে।", say: ["আপনি কি আছেন?", "এখন আমি পোর্ট জানি।"] },
        { t: "উত্তর ঘরে ফিরল", do: ["বোতামটি আরও দুবার চাপুন।", "নিচের তালিকা দেখুন। সেখানে Successful লেখা।"], why: "একটি প্রশ্ন, একটি উত্তর, তারপর ping। বাস্তবে এ সব এক সেকেন্ডেরও কম সময়ে হয়।", say: ["হ্যাঁ, আমি আছি।", "এই নিন উত্তর।"] },
        { t: "PC0 এখন PC1-কে চেনে", do: ["Realtime-এ ক্লিক করুন।", "PC0-তে Command Prompt খুলে একই কমান্ড আবার লিখুন।"], why: "তালিকায় এখন একটি সারি: PC1-এর IP ঠিকানা আর তার MAC ঠিকানা। Dynamic মানে PC0 নিজেই এটি শিখেছে।" },
        { t: "Switch দুজনকেই চেনে", do: ["Switch0-র CLI খুলে একই কমান্ড আবার লিখুন।"], why: "PC0 আছে Fa0/1-এ আর PC1 আছে Fa0/2-তে। বাকি ডিভাইস কিছু পাঠায়নি, তাই switch এখনও তাদের চেনে না।" },
        { t: "তালিকা মুছুন", do: ["PC0-তে নিচের কমান্ডটি লিখুন।", "আবার arp -a লিখুন। তালিকা খালি।"], why: "কোনো ডিভাইস বদলানোর পর তালিকায় পুরোনো MAC ঠিকানা থেকে গেলে এটি কাজে লাগে। পরের ping আবার জিজ্ঞাসা করবে।" }
      ],
      fix: [["শুরুতেই তালিকা খালি নয়", "কেউ আগে ping পাঠিয়েছে। PC-তে arp -d লিখুন বা ফাইলটি আবার খুলুন।"], ["PC0-তে একটিই খাম দেখা যায়", "PC0 আগে থেকেই PC1-কে চেনে, তাই ARP লাগছে না। arp -d লিখে আবার চেষ্টা করুন।"], ["Switch-এ একটি MAC ঠিকানা নেই", "সেই ডিভাইস সম্প্রতি কিছু পাঠায়নি। তাকে ping করে আবার দেখুন।"]],
      quiz: ["PC2 থেকে Printer0-কে ping পাঠান। Switch-এর table-এ কোন নতুন সারি দেখবেন?", "দুটি নতুন সারি: Fa0/3-এ PC2 আর Fa0/5-এ Printer0। যে প্রশ্ন পাঠায় আর যে উত্তর পাঠায়, switch দুজনকেই শেখে।"],
      test: [
        { q: "ARP কী খোঁজে?", o: ["ওয়েবসাইটের IP ঠিকানা", "IP ঠিকানার MAC ঠিকানা", "নেটওয়ার্কের সেরা পথ"], w: "IP ঠিকানা আপনি জানেন। ARP জিজ্ঞাসা করে সেটি কার, আর MAC ঠিকানা এনে দেয়।" },
        { q: "ARP-এর প্রশ্ন কে পায়?", o: ["LAN-এর সবাই", "শুধু ঠিক PC", "শুধু switch"], w: "এটি broadcast, পাঠানো হয় FFFF.FFFF.FFFF ঠিকানায়।" },
        { q: "উত্তর কে দেয়?", o: ["সব ডিভাইস", "Switch", "শুধু যার সেই IP ঠিকানা"], w: "বাকিরা দেখে ঠিকানাটি তাদের নয়, তাই চুপ থাকে।" },
        { q: "Switch-এর table কোন দুটি জিনিস জোড়ে?", o: ["IP ঠিকানা আর নাম", "MAC ঠিকানা আর পোর্ট", "IP ঠিকানা আর পোর্ট"], w: "কোন MAC ঠিকানা কোন পোর্ট দিয়ে এল, switch তা লিখে রাখে।" },
        { q: "PC-তে ARP তালিকা কোন কমান্ড দেখায়?", o: ["arp -a", "arp -d", "ipconfig"], w: "arp -a তালিকা দেখায়। arp -d সেটি মুছে দেয়।" }
      ],
      ask: [
        ["ARP কী?", "Address Resolution Protocol। একই LAN-এ IPv4 ঠিকানা জানা থাকলে এটি ডিভাইসের MAC ঠিকানা খুঁজে দেয়।"],
        ["ARP request broadcast না unicast?", "Request হলো broadcast, যায় FFFF.FFFF.FFFF ঠিকানায়। Reply হলো unicast, যায় শুধু যে জিজ্ঞাসা করেছে তার কাছে।"],
        ["ARP table আর MAC address table-এর পার্থক্য কী?", "ARP table থাকে PC আর router-এ, জোড়ে IP আর MAC। MAC address table থাকে switch-এ, জোড়ে MAC আর পোর্ট।"],
        ["Destination MAC জানা না থাকলে switch frame নিয়ে কী করে?", "Flooding করে: যে পোর্ট দিয়ে এসেছে সেটি বাদে VLAN-এর সব পোর্টে frame পাঠায়।"],
        ["ARP spoofing কী, আর কীভাবে আটকাবেন?", "আক্রমণকারী মিথ্যা ARP reply পাঠায়, ফলে traffic ভুল ডিভাইসে যায়। Switch-এ DHCP snooping-এর সঙ্গে Dynamic ARP Inspection এটি আটকাতে পারে।"]
      ]
    }
  };
}
