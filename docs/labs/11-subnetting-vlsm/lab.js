{
  const D = ["Router0", "Switch0", "Switch1", "Switch2", "PC0", "PC1", "PC2"], NET = [...D, "link"], FULL = [...NET, "PC0.ip", "PC1.ip", "PC2.ip"], r = n => ["Router0", "Switch" + n], OFF = [r(0), r(1), r(2)];
  // One bar of 256 addresses, cut into parts (560 wide)
  const cut = (y, at) => [[0, 64, "50"], [64, 32, "25"], [96, 16, "10"]].map(([a, n, t], i) => ({ k: "part", x: 40 + (a + n / 2) * 2.1875, y, w: n * 2.1875 - 3, h: 74, t, f: n < 20 ? 15 : 20, key: true, at: at + i * 1.6 }));
  window.LAB = {
    title: "Subnetting and VLSM",
    goal: "Cut one network into three parts of different sizes, one for each team, and waste very few addresses.",
    example: "You cut a cake: a big piece for a big family, a small piece for one person.",
    need: "One 2911 router, three 2960 switches, three PCs and straight-through cables",
    file: "11-subnetting-vlsm.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 90, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router" }, Switch2: { x: 610, y: 104, kind: "switch" }, Switch1: { x: 265, y: 178, kind: "switch" },
      PC0: { x: 90, y: 186, ip: "192.168.10.62", mac: "0009.7C1A.E011" }, PC1: { x: 435, y: 186, ip: "192.168.10.94", mac: "0006.2A6B.B757" }, PC2: { x: 610, y: 186, ip: "192.168.10.110", mac: "00D0.FF92.6891" }
    },
    links: [["PC0", "Switch0"], ["PC1", "Switch1"], ["PC2", "Switch2"], ["Router0", "Switch0"], ["Router0", "Switch1"], ["Router0", "Switch2"]],
    idea: [
      { t: "Why do we need this?", say: "A company has three teams: 50 people, 25 people and 10 people. It got one network with 256 addresses. If everyone is in one big network, every message to all disturbs everyone. So we cut the network into parts.", w: ["One network: 256 addresses", "50 people", "25 people", "10 people"],
        draw: [{ k: "part", x: 320, y: 100, w: 560, h: 74, t: 0, at: .3 }, { k: "part", x: 130, y: 260, w: 180, h: 90, t: 1, key: true, at: 2 }, { k: "part", x: 325, y: 260, w: 170, h: 90, t: 2, key: true, at: 3 }, { k: "part", x: 515, y: 260, w: 170, h: 90, t: 3, key: true, at: 4 }] },
      { t: "Cut the cake", say: "Think of a cake for three families. If you cut three equal pieces, the small family throws half of it away. It is better to cut a big piece first, then a medium one, then a small one. The rest stays for later.", w: ["Free, for later", "Big piece first"],
        draw: [...cut(170, 3), { k: "part", x: 443, y: 170, w: 311, h: 74, t: 0, at: 9 }, { k: "text", x: 320, y: 270, t: 1, at: 4.5 }] },
      { t: "Sizes come in fixed steps", say: "A part of a network cannot have any size. The sizes double each time: 16, 32, 64, 128. Two addresses in every part are not for devices. The first is the name of the part. The last is for messages to everyone.", w: ["Two are not for devices", "First: name", "Last: everyone"],
        draw: [{ k: "part", x: 80, y: 120, w: 80, h: 70, t: "16", key: true, at: 3 }, { k: "part", x: 200, y: 120, w: 100, h: 70, t: "32", key: true, at: 4 }, { k: "part", x: 340, y: 120, w: 130, h: 70, t: "64", key: true, at: 5 }, { k: "part", x: 510, y: 120, w: 160, h: 70, t: "128", key: true, at: 6 }, { k: "text", x: 320, y: 220, t: 0, at: 8 }, { k: "text", x: 180, y: 290, t: 1, at: 11 }, { k: "text", x: 460, y: 290, t: 2, at: 14 }] },
      { t: "Choose a size for each team", say: "For 50 people we take 64, which has room for 62 devices. For 25 people we take 32, with room for 30. For 10 people we take 16, with room for 14. This way of cutting in different sizes is called VLSM.", w: ["50 people: take 64", "25 people: take 32", "10 people: take 16"],
        draw: [{ k: "row", y: 110, t: 0, at: 1 }, { k: "row", y: 200, t: 1, at: 5 }, { k: "row", y: 290, t: 2, at: 8.5 }] },
      { t: "The mask shows the size", say: "The subnet mask tells a device how big its part is. Take 256 and subtract the size. 256 minus 64 is 192. So the mask is 255.255.255.192. In the same way, 32 gives 224 and 16 gives 240.", w: ["256 - 64 = 192", "256 - 32 = 224", "256 - 16 = 240"],
        draw: [{ k: "text", x: 320, y: 110, t: 0, z: 1.5, at: 4 }, { k: "ip", x: 320, y: 175, net: "255.255.255", host: ".192", at: 7 }, { k: "text", x: 320, y: 255, t: 1, z: 1.3, at: 10 }, { k: "text", x: 320, y: 315, t: 2, z: 1.3, at: 12 }] },
      { t: "Our plan", say: "We give each team its part, set the router and the PCs, and then test all three.", w: ["Team 1: 0 to 63", "Team 2: 64 to 95", "Team 3: 96 to 111", "Set the masks and ping"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the devices", img: "01-placed", hi: [20, 175, 355, 345], show: D, do: ["Place a 2911 router at the top.", "Place three 2960 switches below it.", "Place one PC under each switch."], why: "Each switch is one team. One PC for each team is enough to test." },
      { t: "Connect everything", img: "02-cables", hi: [30, 180, 345, 345], show: NET, cut: OFF, do: ["Use straight-through cables.", "Join each PC to its switch.", "Join Switch0 to GigabitEthernet0/0, Switch1 to GigabitEthernet0/1 and Switch2 to GigabitEthernet0/2."], why: "The router needs one port for each part, because each part is a network of its own." },
      { t: "Team 1: the big part", img: "03-big", hi: [415, 483, 392, 54], show: NET, cut: [r(1), r(2)], wait: [r(0)], do: ["Click Router0 and open the CLI tab.", "Answer no and press Enter.", "Type the commands."], cmd: "enable\nconfigure terminal\nhostname R1\ninterface gig0/0\nip address 192.168.10.1 255.255.255.192\nno shutdown", why: "This part goes from 0 to 63. The router takes the first free address, which is 1." },
      { t: "Make a mistake on purpose", img: "04-overlap", hi: [415, 567, 396, 53], show: NET, cut: [r(1), r(2)], wait: [r(0)], do: ["Type the commands.", "Read the answer of the router."], cmd: "interface gig0/1\nip address 192.168.10.33 255.255.255.224", why: "The router refuses: it overlaps. The address 33 is already inside the part of team 1. Two parts must never share addresses." },
      { t: "Team 2: the medium part", img: "05-middle", hi: [415, 497, 392, 40], show: NET, cut: [r(2)], wait: [r(0), r(1)], do: ["Type the commands."], cmd: "ip address 192.168.10.65 255.255.255.224\nno shutdown", why: "Team 1 ends at 63, so team 2 starts at 64. The name of the part is 64 and the router takes 65." },
      { t: "Team 3: the small part", img: "06-small", hi: [415, 483, 392, 54], show: NET, wait: OFF, do: ["Type the commands.", "Then type end."], cmd: "interface gig0/2\nip address 192.168.10.97 255.255.255.240\nno shutdown", why: "Team 2 ends at 95, so team 3 starts at 96. This part has only 16 addresses." },
      { t: "Check the three parts", img: "07-routes", hi: [415, 498, 476, 108], show: NET, wait: [r(1)], do: ["Type the command."], cmd: "show ip route", why: "You see /26, /27 and /28. This is the short way to write a mask: it counts how many bits are for the network. A bigger number means a smaller part." },
      { t: "Save", img: "08-saved", hi: [415, 553, 274, 70], show: NET, do: ["Type the command and press Enter again when it asks for a file name."], cmd: "copy running-config startup-config", why: "Now the router keeps the settings after a restart." },
      { t: "The PC of team 1", img: "09-ip-pc0", hi: [415, 197, 654, 80], show: [...NET, "PC0.ip"], do: ["Open PC0, Desktop, IP Configuration.", "IPv4 Address: 192.168.10.62", "Subnet Mask: 255.255.255.192", "Default Gateway: 192.168.10.1"], why: "Packet Tracer fills in 255.255.255.0 by itself. You must change it. The address 62 is the last free one in this part." },
      { t: "The PC of team 2", img: "10-ip-pc1", hi: [415, 197, 654, 80], show: [...NET, "PC0.ip", "PC1.ip"], do: ["IPv4 Address: 192.168.10.94", "Subnet Mask: 255.255.255.224", "Default Gateway: 192.168.10.65"], why: "The free addresses for devices are 65 to 94. The address 95 is for messages to everyone in this part." },
      { t: "The PC of team 3", img: "11-ip-pc2", hi: [415, 197, 654, 80], show: FULL, do: ["IPv4 Address: 192.168.10.110", "Subnet Mask: 255.255.255.240", "Default Gateway: 192.168.10.97"], why: "The free addresses for devices are 97 to 110. Everything after 111 is still free for new teams." },
      { t: "Test all three parts", img: "12-ping", hi: [415, 157, 414, 382], show: FULL, do: ["On PC0, open the Command Prompt.", "Ping the other two PCs."], cmd: "ping 192.168.10.94\nping 192.168.10.110", why: "Both answer, and TTL is 127. So the messages went through the router. The addresses look alike, but these are three different networks." }
    ],
    fix: [["The router says: overlaps with GigabitEthernet0/0", "Your new part starts inside an old one. Start it after the last address of the old part."], ["The PC says the address is not valid for this mask", "You used the first or the last address of the part. Choose one between them."], ["The ping to another team fails", "Check the mask on the PC. If it is still 255.255.255.0, the PC thinks everyone is on its own street and never asks the router."]],
    quiz: ["A new team has 5 people. Which part would you give them?", "A part of 8 addresses has room for 6 devices. The mask is 255.255.255.248. The next free start is 112, so the part goes from 112 to 119. One of the 6 addresses is for the router."],
    test: [
      { q: "How many devices fit in a part of 32 addresses?", o: ["32", "30", "31"], a: 1, w: "The first and the last address are not for devices." },
      { q: "Which mask belongs to a part of 64 addresses?", o: ["255.255.255.192", "255.255.255.64", "255.255.255.0"], a: 0, w: "256 minus 64 is 192." },
      { q: "Which team should get its part first?", o: ["The smallest", "It does not matter", "The biggest"], a: 2, w: "Start with the biggest. Then the parts fit one after another without gaps." },
      { q: "Which part is smaller, /26 or /28?", o: ["/26", "/28", "They are the same"], a: 1, w: "A bigger number means more bits for the network and fewer addresses." },
      { q: "Team 1 uses 0 to 63. Where can team 2 start?", o: ["33", "63", "64"], a: 2, w: "Parts must not overlap. The next free address is 64." }
    ],
    ask: [
      ["What is subnetting and why do we use it?", "Cutting one network into smaller ones. It keeps broadcasts small, makes security rules easier and saves addresses."],
      ["What is VLSM?", "Variable Length Subnet Mask. Subnets of one network can have different masks, so each one fits the number of devices it needs."],
      ["How many usable hosts are in a /27?", "A /27 has 5 host bits. 2 to the power 5 is 32, minus 2 is 30 usable hosts."],
      ["What are the network address and the broadcast address?", "The network address is the first one and names the subnet. The broadcast address is the last one and reaches every device in it."],
      ["Are 192.168.10.62/26 and 192.168.10.94/27 in the same subnet?", "No. The first is in 192.168.10.0/26, the second is in 192.168.10.64/27. They need a router to talk."]
    ],
    hi: {
      title: "Subnetting और VLSM", goal: "एक नेटवर्क को अलग-अलग आकार के तीन हिस्सों में काटें, हर टीम के लिए एक, और पते कम से कम बर्बाद करें।",
      example: "आप केक काटते हैं: बड़े परिवार को बड़ा टुकड़ा, अकेले व्यक्ति को छोटा टुकड़ा।", need: "एक 2911 router, तीन 2960 switch, तीन PC और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी में तीन टीमें हैं: 50 लोग, 25 लोग और 10 लोग। उसे 256 पतों वाला एक नेटवर्क मिला है। अगर सब एक ही बड़े नेटवर्क में हों, तो सबको भेजा गया हर संदेश सबको परेशान करता है। इसलिए हम नेटवर्क को हिस्सों में काटते हैं।", w: ["एक नेटवर्क: 256 पते", "50 लोग", "25 लोग", "10 लोग"] },
        { t: "केक काटें", say: "तीन परिवारों के लिए एक केक सोचिए। तीन बराबर टुकड़े काटेंगे, तो छोटा परिवार आधा फेंक देगा। बेहतर है कि पहले बड़ा टुकड़ा काटें, फिर बीच वाला, फिर छोटा। बाक़ी बाद के लिए बचता है।", w: ["ख़ाली, बाद के लिए", "पहले बड़ा टुकड़ा"] },
        { t: "आकार तय होते हैं", say: "नेटवर्क का हिस्सा किसी भी आकार का नहीं हो सकता। आकार हर बार दोगुना होता है: 16, 32, 64, 128। हर हिस्से के दो पते डिवाइस के लिए नहीं होते। पहला उस हिस्से का नाम है। आख़िरी सबको संदेश भेजने के लिए है।", w: ["दो पते डिवाइस के लिए नहीं", "पहला: नाम", "आख़िरी: सबके लिए"] },
        { t: "हर टीम का आकार चुनें", say: "50 लोगों के लिए 64 लेते हैं, जिसमें 62 डिवाइस की जगह है। 25 लोगों के लिए 32 लेते हैं, जिसमें 30 की जगह है। 10 लोगों के लिए 16 लेते हैं, जिसमें 14 की जगह है। अलग-अलग आकार में काटने का यह तरीक़ा VLSM कहलाता है।", w: ["50 लोग: 64 लें", "25 लोग: 32 लें", "10 लोग: 16 लें"] },
        { t: "Mask आकार बताता है", say: "Subnet mask डिवाइस को बताता है कि उसका हिस्सा कितना बड़ा है। 256 में से आकार घटाएँ। 256 में से 64 घटाने पर 192 बचता है। इसलिए mask 255.255.255.192 है। इसी तरह 32 से 224 और 16 से 240 बनता है।", w: ["256 - 64 = 192", "256 - 32 = 224", "256 - 16 = 240"] },
        { t: "हमारी योजना", say: "हम हर टीम को उसका हिस्सा देंगे, router और PC सेट करेंगे, फिर तीनों की जाँच करेंगे।", w: ["टीम 1: 0 से 63", "टीम 2: 64 से 95", "टीम 3: 96 से 111", "Mask लगाएँ और ping करें"] }
      ],
      steps: [
        { t: "डिवाइस रखें", do: ["ऊपर एक 2911 router रखें।", "उसके नीचे तीन 2960 switch रखें।", "हर switch के नीचे एक PC रखें।"], why: "हर switch एक टीम है। जाँच के लिए हर टीम का एक PC काफ़ी है।" },
        { t: "सब कुछ जोड़ें", do: ["Straight-through केबल इस्तेमाल करें।", "हर PC को उसके switch से जोड़ें।", "Switch0 को GigabitEthernet0/0 से, Switch1 को GigabitEthernet0/1 से और Switch2 को GigabitEthernet0/2 से जोड़ें।"], why: "Router को हर हिस्से के लिए एक पोर्ट चाहिए, क्योंकि हर हिस्सा अपने आप में एक नेटवर्क है।" },
        { t: "टीम 1: बड़ा हिस्सा", do: ["Router0 पर क्लिक करें और CLI टैब खोलें।", "no लिखें और Enter दबाएँ।", "कमांड लिखें।"], why: "यह हिस्सा 0 से 63 तक है। Router पहला ख़ाली पता लेता है, यानी 1।" },
        { t: "जानबूझकर एक ग़लती करें", do: ["कमांड लिखें।", "Router का जवाब पढ़ें।"], why: "Router मना करता है: यह overlap करता है। पता 33 पहले से टीम 1 के हिस्से में है। दो हिस्सों के पते कभी साझा नहीं होने चाहिए।" },
        { t: "टीम 2: बीच वाला हिस्सा", do: ["कमांड लिखें।"], why: "टीम 1, 63 पर ख़त्म होती है, इसलिए टीम 2, 64 से शुरू होती है। हिस्से का नाम 64 है और router 65 लेता है।" },
        { t: "टीम 3: छोटा हिस्सा", do: ["कमांड लिखें।", "फिर end लिखें।"], why: "टीम 2, 95 पर ख़त्म होती है, इसलिए टीम 3, 96 से शुरू होती है। इस हिस्से में सिर्फ़ 16 पते हैं।" },
        { t: "तीनों हिस्से जाँचें", do: ["कमांड लिखें।"], why: "आपको /26, /27 और /28 दिखते हैं। यह mask लिखने का छोटा तरीक़ा है: यह गिनता है कि कितने bit नेटवर्क के लिए हैं। बड़ा नंबर मतलब छोटा हिस्सा।" },
        { t: "सेव करें", do: ["कमांड लिखें। फ़ाइल का नाम पूछे, तो फिर Enter दबाएँ।"], why: "अब दोबारा चालू होने पर भी router सेटिंग याद रखेगा।" },
        { t: "टीम 1 का PC", do: ["PC0, Desktop, IP Configuration खोलें।", "IPv4 Address: 192.168.10.62", "Subnet Mask: 255.255.255.192", "Default Gateway: 192.168.10.1"], why: "Packet Tracer अपने आप 255.255.255.0 भर देता है। इसे बदलना ज़रूरी है। पता 62 इस हिस्से का आख़िरी ख़ाली पता है।" },
        { t: "टीम 2 का PC", do: ["IPv4 Address: 192.168.10.94", "Subnet Mask: 255.255.255.224", "Default Gateway: 192.168.10.65"], why: "डिवाइस के लिए 65 से 94 तक के पते हैं। पता 95 इस हिस्से में सबको संदेश भेजने के लिए है।" },
        { t: "टीम 3 का PC", do: ["IPv4 Address: 192.168.10.110", "Subnet Mask: 255.255.255.240", "Default Gateway: 192.168.10.97"], why: "डिवाइस के लिए 97 से 110 तक के पते हैं। 111 के बाद सब कुछ नई टीमों के लिए ख़ाली है।" },
        { t: "तीनों हिस्सों की जाँच", do: ["PC0 पर Command Prompt खोलें।", "बाक़ी दोनों PC को ping करें।"], why: "दोनों जवाब देते हैं और TTL 127 है। यानी संदेश router से होकर गए। पते मिलते-जुलते हैं, पर ये तीन अलग नेटवर्क हैं।" }
      ],
      fix: [["Router कहता है: overlaps with GigabitEthernet0/0", "नया हिस्सा पुराने हिस्से के अंदर शुरू हो रहा है। उसे पुराने हिस्से के आख़िरी पते के बाद शुरू करें।"], ["PC कहता है कि पता इस mask के लिए सही नहीं है", "आपने हिस्से का पहला या आख़िरी पता लिखा है। बीच का कोई पता चुनें।"], ["दूसरी टीम को ping नहीं जाता", "PC पर mask जाँचें। अगर वह अब भी 255.255.255.0 है, तो PC सबको अपनी गली में समझता है और router से कभी नहीं पूछता।"]],
      quiz: ["नई टीम में 5 लोग हैं। उन्हें कौन-सा हिस्सा देंगे?", "8 पतों वाले हिस्से में 6 डिवाइस की जगह है। Mask 255.255.255.248 है। अगली ख़ाली शुरुआत 112 है, इसलिए हिस्सा 112 से 119 तक है। 6 में से एक पता router का है।"],
      test: [
        { q: "32 पतों वाले हिस्से में कितने डिवाइस आते हैं?", o: ["32", "30", "31"], w: "पहला और आख़िरी पता डिवाइस के लिए नहीं होता।" },
        { q: "64 पतों वाले हिस्से का mask क्या है?", o: ["255.255.255.192", "255.255.255.64", "255.255.255.0"], w: "256 में से 64 घटाने पर 192 बचता है।" },
        { q: "पहले किस टीम को हिस्सा देना चाहिए?", o: ["सबसे छोटी", "कोई फ़र्क़ नहीं", "सबसे बड़ी"], w: "सबसे बड़ी से शुरू करें। तब हिस्से एक के बाद एक, बिना ख़ाली जगह के बैठते हैं।" },
        { q: "/26 और /28 में कौन-सा हिस्सा छोटा है?", o: ["/26", "/28", "दोनों बराबर"], w: "बड़ा नंबर मतलब नेटवर्क के लिए ज़्यादा bit और कम पते।" },
        { q: "टीम 1 के पास 0 से 63 है। टीम 2 कहाँ से शुरू हो सकती है?", o: ["33", "63", "64"], w: "हिस्से overlap नहीं होने चाहिए। अगला ख़ाली पता 64 है।" }
      ],
      ask: [
        ["Subnetting क्या है और क्यों करते हैं?", "एक नेटवर्क को छोटे नेटवर्कों में काटना। इससे broadcast कम फैलते हैं, सुरक्षा के नियम आसान होते हैं और पते बचते हैं।"],
        ["VLSM क्या है?", "Variable Length Subnet Mask। एक ही नेटवर्क के subnet के mask अलग हो सकते हैं, ताकि हर एक ज़रूरत के हिसाब का हो।"],
        ["/27 में कितने डिवाइस आ सकते हैं?", "/27 में 5 host bit होते हैं। 2 की घात 5 यानी 32, उसमें से 2 घटाएँ तो 30।"],
        ["Network address और broadcast address क्या हैं?", "Network address पहला पता है और subnet का नाम है। Broadcast address आख़िरी पता है और subnet के हर डिवाइस तक पहुँचता है।"],
        ["क्या 192.168.10.62/26 और 192.168.10.94/27 एक ही subnet में हैं?", "नहीं। पहला 192.168.10.0/26 में है, दूसरा 192.168.10.64/27 में। बात करने के लिए उन्हें router चाहिए।"]
      ]
    },
    bn: {
      title: "Subnetting ও VLSM", goal: "একটি নেটওয়ার্ককে আলাদা মাপের তিনটি ভাগে কাটুন, প্রতিটি দলের জন্য একটি, আর ঠিকানা যতটা সম্ভব কম নষ্ট করুন।",
      example: "আপনি কেক কাটছেন: বড় পরিবারের জন্য বড় টুকরো, একজনের জন্য ছোট টুকরো।", need: "একটি 2911 router, তিনটি 2960 switch, তিনটি PC আর straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানিতে তিনটি দল: 50 জন, 25 জন আর 10 জন। সে 256টি ঠিকানার একটি নেটওয়ার্ক পেয়েছে। সবাই একটি বড় নেটওয়ার্কে থাকলে, সবাইকে পাঠানো প্রতিটি বার্তা সবাইকে বিরক্ত করে। তাই আমরা নেটওয়ার্কটি ভাগ করে কাটি।", w: ["একটি নেটওয়ার্ক: 256 ঠিকানা", "50 জন", "25 জন", "10 জন"] },
        { t: "কেক কাটুন", say: "তিনটি পরিবারের জন্য একটি কেক ভাবুন। তিনটি সমান টুকরো কাটলে ছোট পরিবার অর্ধেক ফেলে দেবে। ভালো হয় আগে বড় টুকরো কাটলে, তারপর মাঝারি, তারপর ছোট। বাকিটা পরের জন্য থাকে।", w: ["খালি, পরের জন্য", "আগে বড় টুকরো"] },
        { t: "মাপগুলো ঠিক করা আছে", say: "নেটওয়ার্কের ভাগ যেকোনো মাপের হতে পারে না। মাপ প্রতিবার দ্বিগুণ হয়: 16, 32, 64, 128। প্রতিটি ভাগের দুটি ঠিকানা ডিভাইসের জন্য নয়। প্রথমটি ভাগটির নাম। শেষেরটি সবাইকে বার্তা পাঠানোর জন্য।", w: ["দুটি ডিভাইসের জন্য নয়", "প্রথম: নাম", "শেষ: সবার জন্য"] },
        { t: "প্রতিটি দলের মাপ বাছুন", say: "50 জনের জন্য নিই 64, তাতে 62টি ডিভাইসের জায়গা আছে। 25 জনের জন্য নিই 32, তাতে 30টির জায়গা। 10 জনের জন্য নিই 16, তাতে 14টির জায়গা। আলাদা আলাদা মাপে কাটার এই পদ্ধতির নাম VLSM।", w: ["50 জন: 64 নিন", "25 জন: 32 নিন", "10 জন: 16 নিন"] },
        { t: "Mask মাপ বলে দেয়", say: "Subnet mask ডিভাইসকে বলে তার ভাগটি কত বড়। 256 থেকে মাপটি বাদ দিন। 256 থেকে 64 বাদ দিলে থাকে 192। তাই mask হলো 255.255.255.192। একইভাবে 32 থেকে হয় 224, আর 16 থেকে 240।", w: ["256 - 64 = 192", "256 - 32 = 224", "256 - 16 = 240"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা প্রতিটি দলকে তার ভাগ দেব, router আর PC সেট করব, তারপর তিনটিই পরীক্ষা করব।", w: ["দল 1: 0 থেকে 63", "দল 2: 64 থেকে 95", "দল 3: 96 থেকে 111", "Mask দিন আর ping করুন"] }
      ],
      steps: [
        { t: "ডিভাইস বসান", do: ["উপরে একটি 2911 router বসান।", "তার নিচে তিনটি 2960 switch বসান।", "প্রতিটি switch-এর নিচে একটি PC বসান।"], why: "প্রতিটি switch একটি দল। পরীক্ষার জন্য প্রতিটি দলের একটি PC-ই যথেষ্ট।" },
        { t: "সব জুড়ুন", do: ["Straight-through কেবল ব্যবহার করুন।", "প্রতিটি PC তার switch-এ জুড়ুন।", "Switch0-কে GigabitEthernet0/0-তে, Switch1-কে GigabitEthernet0/1-এ আর Switch2-কে GigabitEthernet0/2-তে জুড়ুন।"], why: "প্রতিটি ভাগের জন্য router-এর একটি পোর্ট লাগে, কারণ প্রতিটি ভাগ নিজেই একটি নেটওয়ার্ক।" },
        { t: "দল 1: বড় ভাগ", do: ["Router0-তে ক্লিক করে CLI ট্যাব খুলুন।", "no লিখে Enter চাপুন।", "কমান্ডগুলো লিখুন।"], why: "এই ভাগটি 0 থেকে 63 পর্যন্ত। Router প্রথম খালি ঠিকানাটি নেয়, মানে 1।" },
        { t: "ইচ্ছে করে একটি ভুল করুন", do: ["কমান্ডগুলো লিখুন।", "Router-এর উত্তর পড়ুন।"], why: "Router মানা করে: এটি overlap করছে। 33 ঠিকানাটি আগে থেকেই দল 1-এর ভাগে আছে। দুটি ভাগের ঠিকানা কখনও এক হতে পারে না।" },
        { t: "দল 2: মাঝারি ভাগ", do: ["কমান্ডগুলো লিখুন।"], why: "দল 1 শেষ হয় 63-তে, তাই দল 2 শুরু হয় 64 থেকে। ভাগটির নাম 64, আর router নেয় 65।" },
        { t: "দল 3: ছোট ভাগ", do: ["কমান্ডগুলো লিখুন।", "তারপর end লিখুন।"], why: "দল 2 শেষ হয় 95-তে, তাই দল 3 শুরু হয় 96 থেকে। এই ভাগে মাত্র 16টি ঠিকানা আছে।" },
        { t: "তিনটি ভাগ দেখে নিন", do: ["কমান্ডটি লিখুন।"], why: "আপনি /26, /27 আর /28 দেখতে পান। এটি mask লেখার ছোট উপায়: কতগুলো bit নেটওয়ার্কের জন্য, তা গোনে। বড় সংখ্যা মানে ছোট ভাগ।" },
        { t: "সেভ করুন", do: ["কমান্ডটি লিখুন। ফাইলের নাম চাইলে আবার Enter চাপুন।"], why: "এখন আবার চালু হলেও router সেটিং মনে রাখবে।" },
        { t: "দল 1-এর PC", do: ["PC0, Desktop, IP Configuration খুলুন।", "IPv4 Address: 192.168.10.62", "Subnet Mask: 255.255.255.192", "Default Gateway: 192.168.10.1"], why: "Packet Tracer নিজে থেকে 255.255.255.0 বসিয়ে দেয়। এটি বদলাতেই হবে। 62 হলো এই ভাগের শেষ খালি ঠিকানা।" },
        { t: "দল 2-এর PC", do: ["IPv4 Address: 192.168.10.94", "Subnet Mask: 255.255.255.224", "Default Gateway: 192.168.10.65"], why: "ডিভাইসের জন্য আছে 65 থেকে 94। 95 হলো এই ভাগের সবাইকে বার্তা পাঠানোর জন্য।" },
        { t: "দল 3-এর PC", do: ["IPv4 Address: 192.168.10.110", "Subnet Mask: 255.255.255.240", "Default Gateway: 192.168.10.97"], why: "ডিভাইসের জন্য আছে 97 থেকে 110। 111-এর পরের সব ঠিকানা নতুন দলের জন্য খালি।" },
        { t: "তিনটি ভাগ পরীক্ষা করুন", do: ["PC0-তে Command Prompt খুলুন।", "অন্য দুটি PC-কে ping করুন।"], why: "দুটিই উত্তর দেয়, আর TTL 127। মানে বার্তা router দিয়ে গেছে। ঠিকানাগুলো দেখতে কাছাকাছি, কিন্তু এগুলো তিনটি আলাদা নেটওয়ার্ক।" }
      ],
      fix: [["Router বলে: overlaps with GigabitEthernet0/0", "নতুন ভাগটি পুরোনো ভাগের ভেতরে শুরু হচ্ছে। পুরোনো ভাগের শেষ ঠিকানার পরে শুরু করুন।"], ["PC বলে এই mask-এর জন্য ঠিকানাটি ঠিক নয়", "আপনি ভাগের প্রথম বা শেষ ঠিকানা দিয়েছেন। মাঝের একটি বাছুন।"], ["অন্য দলে ping যায় না", "PC-তে mask দেখুন। এখনও 255.255.255.0 থাকলে PC ভাবে সবাই তার নিজের রাস্তায়, তাই router-কে কখনও জিজ্ঞেস করে না।"]],
      quiz: ["নতুন দলে 5 জন আছে। তাদের কোন ভাগ দেবেন?", "8টি ঠিকানার ভাগে 6টি ডিভাইসের জায়গা আছে। Mask হলো 255.255.255.248। পরের খালি শুরু 112, তাই ভাগটি 112 থেকে 119। 6টির একটি ঠিকানা router-এর।"],
      test: [
        { q: "32টি ঠিকানার ভাগে কতগুলো ডিভাইস ধরে?", o: ["32", "30", "31"], w: "প্রথম আর শেষ ঠিকানা ডিভাইসের জন্য নয়।" },
        { q: "64টি ঠিকানার ভাগের mask কোনটি?", o: ["255.255.255.192", "255.255.255.64", "255.255.255.0"], w: "256 থেকে 64 বাদ দিলে থাকে 192।" },
        { q: "কোন দলকে আগে ভাগ দেওয়া উচিত?", o: ["সবচেয়ে ছোট", "যেকোনো একটি", "সবচেয়ে বড়"], w: "সবচেয়ে বড়টি দিয়ে শুরু করুন। তাহলে ভাগগুলো ফাঁক ছাড়া পরপর বসে।" },
        { q: "/26 আর /28-এর মধ্যে কোন ভাগ ছোট?", o: ["/26", "/28", "দুটিই সমান"], w: "বড় সংখ্যা মানে নেটওয়ার্কের জন্য বেশি bit আর কম ঠিকানা।" },
        { q: "দল 1-এর আছে 0 থেকে 63। দল 2 কোথা থেকে শুরু হতে পারে?", o: ["33", "63", "64"], w: "ভাগগুলো overlap করা চলবে না। পরের খালি ঠিকানা 64।" }
      ],
      ask: [
        ["Subnetting কী, আর কেন করি?", "একটি নেটওয়ার্ককে ছোট ছোট নেটওয়ার্কে কাটা। এতে broadcast কম ছড়ায়, নিরাপত্তার নিয়ম সহজ হয় আর ঠিকানা বাঁচে।"],
        ["VLSM কী?", "Variable Length Subnet Mask। একই নেটওয়ার্কের subnet-গুলোর mask আলাদা হতে পারে, যাতে প্রতিটি দরকার মতো মাপের হয়।"],
        ["/27-এ কতগুলো ডিভাইস ধরে?", "/27-এ 5টি host bit থাকে। 2-এর ঘাত 5 মানে 32, তা থেকে 2 বাদ দিলে 30।"],
        ["Network address আর broadcast address কী?", "Network address হলো প্রথম ঠিকানা, subnet-এর নাম। Broadcast address হলো শেষ ঠিকানা, যা subnet-এর সব ডিভাইসে পৌঁছায়।"],
        ["192.168.10.62/26 আর 192.168.10.94/27 কি একই subnet-এ?", "না। প্রথমটি 192.168.10.0/26-এ, দ্বিতীয়টি 192.168.10.64/27-এ। কথা বলতে তাদের router লাগে।"]
      ]
    }
  };
}
