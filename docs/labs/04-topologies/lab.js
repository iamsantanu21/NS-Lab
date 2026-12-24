{
  // Drawings for the idea scenes: dots joined by lines. d = [x, y, kind, name index or text], l = pairs of dots
  const net = (d, l, z = .62) => l.map(([a, b], i) => ({ k: "line", x: d[a][0], y: d[a][1], x2: d[b][0], y2: d[b][1], at: .8 + i * .3 })).concat(d.map(([x, y, k, t], i) => ({ k, x, y, t, z, at: .1 + i * .15 })));
  const star = ["Switch0", "PC0", "PC1", "PC2", "PC3"], bus = ["Switch1", "Switch2", "Switch3", "PC4", "PC5", "PC6"], ring = ["Switch4", "Switch5", "Switch6", "Switch7", "PC7", "PC8"], mesh = ["Switch8", "Switch9", "Switch10", "Switch11"];
  const S = [...star, "link", "PC0.ip", "PC1.ip", "PC2.ip", "PC3.ip"], B = [...bus, "link", "PC4.ip", "PC5.ip", "PC6.ip"], R = [...ring, "link", "PC7.ip", "PC8.ip"], block = [["Switch4", "Switch6"]], mblock = [["Switch11", "Switch9"], ["Switch9", "Switch10"], ["Switch11", "Switch10"]];
  window.LAB = {
    title: "Network topologies",
    goal: "Build the four classic shapes, star, bus, ring and mesh. Then cut a cable in three of them and see what stops working.",
    example: "Think of roads between villages. If all roads meet in one town, that is a star. If there is a road between every two villages, that is a mesh.",
    need: "Twelve 2960 switches, nine PCs and the automatic cable",
    file: "04-topologies.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 350, y: 142, kind: "switch" }, PC0: { x: 170, y: 112, ip: "192.168.1.1" }, PC1: { x: 530, y: 112, ip: "192.168.1.2" }, PC2: { x: 170, y: 188, ip: "192.168.1.3" }, PC3: { x: 530, y: 188, ip: "192.168.1.4" },
      Switch1: { x: 170, y: 104, kind: "switch" }, Switch2: { x: 350, y: 104, kind: "switch" }, Switch3: { x: 530, y: 104, kind: "switch" }, PC4: { x: 170, y: 186, ip: "192.168.2.1" }, PC5: { x: 350, y: 186, ip: "192.168.2.2" }, PC6: { x: 530, y: 186, ip: "192.168.2.3" },
      Switch4: { x: 265, y: 104, kind: "switch" }, Switch5: { x: 435, y: 104, kind: "switch" }, Switch6: { x: 265, y: 182, kind: "switch" }, Switch7: { x: 435, y: 182, kind: "switch" }, PC7: { x: 100, y: 186, ip: "192.168.3.1" }, PC8: { x: 600, y: 186, ip: "192.168.3.2" },
      Switch8: { x: 235, y: 100, kind: "switch" }, Switch9: { x: 465, y: 100, kind: "switch" }, Switch10: { x: 235, y: 190, kind: "switch" }, Switch11: { x: 465, y: 190, kind: "switch" }
    },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["PC2", "Switch0"], ["PC3", "Switch0"], ["Switch1", "Switch2"], ["Switch2", "Switch3"], ["PC4", "Switch1"], ["PC5", "Switch2"], ["PC6", "Switch3"], ["Switch4", "Switch5"], ["Switch5", "Switch7"], ["Switch7", "Switch6"], ["Switch4", "Switch6"], ["PC7", "Switch6"], ["PC8", "Switch7"],
      ["Switch8", "Switch9"], ["Switch8", "Switch10"], ["Switch8", "Switch11"], ["Switch11", "Switch9"], ["Switch9", "Switch10"], ["Switch11", "Switch10"]],
    idea: [
      { t: "Why do we need this?", say: "Before you buy cables, you must choose a shape for the network. The shape decides how much cable you need, and how much stops working when one cable breaks. This shape is called the topology.", w: ["How do we join these?", "Fewer cables", "Safer network"],
        draw: [{ k: "pc", x: 130, y: 120, t: "PC0", z: .7, at: .2 }, { k: "pc", x: 320, y: 120, t: "PC1", z: .7, at: .5 }, { k: "pc", x: 510, y: 120, t: "PC2", z: .7, at: .8 }, { k: "say", x: 320, y: 215, t: 0, at: 2 }, { k: "row", y: 270, t: 1, at: 5 }, { k: "row", y: 335, t: 2, at: 6.5 }] },
      { t: "Think of roads between villages", say: "Four villages want roads. They can all build a road to one town in the middle. This is cheap. But if the town closes, nobody can travel. Or every village can build a road to every other village. This costs more, but there is always another way.", w: ["Town", "One centre", "A road to everyone"],
        draw: [...net([[160, 190, "server", 0], [60, 90, "house", ""], [260, 90, "house", ""], [60, 290, "house", ""], [260, 290, "house", ""]], [[0, 1], [0, 2], [0, 3], [0, 4]], .55), { k: "text", x: 160, y: 370, t: 1, at: 2.5 }, ...net([[380, 90, "house", ""], [580, 90, "house", ""], [380, 290, "house", ""], [580, 290, "house", ""]], [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], .55).map(x => ({ ...x, at: x.at + 8 })), { k: "text", x: 480, y: 370, t: 2, at: 11 }] },
      { t: "Star", say: "In a star, every PC has its own cable to one switch in the middle. If one cable breaks, only that PC is lost. But if the switch breaks, everything stops. Homes and offices use this shape.", w: ["One broken cable", "One PC is lost"],
        draw: [...net([[320, 190, "sw", "Switch"], [110, 90, "pc", "PC0"], [530, 90, "pc", "PC1"], [110, 290, "pc", "PC2"], [530, 290, "pc", "PC3"]], [[0, 1], [0, 2], [0, 3], [0, 4]]), { k: "row", x: 425, y: 240, no: true, at: 5 }, { k: "text", x: 320, y: 350, t: 1, at: 6 }] },
      { t: "Bus", say: "In a bus, the switches stand in one line, like stops on one long road. It is easy to build. But if the line breaks in the middle, the two sides cannot talk.", w: ["The line breaks", "Two separate halves"],
        draw: [...net([[110, 130, "sw", "Switch1"], [320, 130, "sw", "Switch2"], [530, 130, "sw", "Switch3"], [110, 290, "pc", "PC4"], [320, 290, "pc", "PC5"], [530, 290, "pc", "PC6"]], [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5]]), { k: "row", x: 425, y: 130, no: true, at: 5 }, { k: "text", x: 320, y: 370, t: 1, at: 6 }] },
      { t: "Ring and mesh", say: "In a ring, the line comes back to the start. If one cable breaks, messages go around the other way. In a mesh, every switch is joined to every other switch. It is the safest shape, and it needs the most cable.", w: ["Ring", "Mesh"],
        draw: [...net([[70, 100, "sw", ""], [250, 100, "sw", ""], [250, 270, "sw", ""], [70, 270, "sw", ""]], [[0, 1], [1, 2], [2, 3], [3, 0]], .5), { k: "row", x: 160, y: 270, no: true, at: 4 }, { k: "text", x: 160, y: 340, t: 0, at: 1.5 }, ...net([[390, 100, "sw", ""], [570, 100, "sw", ""], [570, 270, "sw", ""], [390, 270, "sw", ""]], [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]], .5).map(x => ({ ...x, at: x.at + 7 })), { k: "text", x: 480, y: 340, t: 1, at: 8.5 }] },
      { t: "Our plan", say: "We will build all four shapes on one screen, then break them one by one.", w: ["Place the switches and PCs", "Join them in four shapes", "Test each one with ping", "Cut a cable and test again"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the switches", img: "01-switches", hi: [130, 215, 1195, 270], show: ["Switch0"], do: ["Click Network Devices, then Switches, then 2960.", "Place twelve switches as in the picture.", "Hold Ctrl while you click 2960. Then you can place many without choosing again."], why: "One switch for the star, three for the bus, four for the ring and four for the mesh." },
      { t: "Place the PCs", img: "02-pcs", hi: [35, 185, 260, 325], show: star, do: ["Click End Devices, then PC.", "Four PCs go around Switch0.", "Three go under the bus and two under the ring."], why: "The mesh here is only between switches, so it needs no PC." },
      { t: "Join the star", img: "03-star", hi: [35, 185, 265, 325], show: [...star, "link"], wait: [["PC0", "Switch0"], ["PC1", "Switch0"], ["PC2", "Switch0"], ["PC3", "Switch0"]], do: ["Click Connections, then the orange lightning icon in the list.", "Click PC0, then Switch0.", "Do the same for PC1, PC2 and PC3."], why: "The lightning icon chooses the right cable and port for you. This saves time when there are many cables." },
      { t: "Join the bus", img: "04-bus", hi: [400, 235, 345, 260], show: [...bus, "link"], wait: [["PC4", "Switch1"], ["PC5", "Switch2"], ["PC6", "Switch3"]], do: ["Join Switch1 to Switch2, then Switch2 to Switch3.", "Join PC4, PC5 and PC6 to the switch above them."], why: "The cables between switches are dashed. Two devices of the same kind use a cross-over cable." },
      { t: "Join the ring", img: "05-ring", hi: [795, 215, 245, 345], show: [...ring, "link"], wait: [["PC7", "Switch6"], ["PC8", "Switch7"]], do: ["Join Switch4 to 5, 5 to 7, 7 to 6, and 6 back to 4.", "Join PC7 to Switch6 and PC8 to Switch7."], why: "The last cable closes the circle. Now there are two ways to every switch." },
      { t: "Join the mesh", img: "06-mesh", hi: [1085, 215, 245, 270], show: [...mesh, "link"], wait: mblock, do: ["Join each of the four switches to the other three.", "You need six cables.", "Click Fast Forward Time until the lights stop changing."], why: "Some lights stay orange, and this is correct. The switches close the extra paths, so messages do not go round and round for ever." },
      { t: "Write the names", img: "07-names", hi: [145, 163, 1090, 18], show: S.slice(0, 6), do: ["Click the Place Note icon in the top row.", "Click above each shape and type its name."], why: "Notes make a big drawing easy to read, for you and for others." },
      { t: "Give every PC an address", img: "08-ip", hi: [420, 199, 646, 50], show: S, do: ["Star: PC0 to PC3 get 192.168.1.1 to 192.168.1.4", "Bus: PC4 to PC6 get 192.168.2.1 to 192.168.2.3", "Ring: PC7 gets 192.168.3.1 and PC8 gets 192.168.3.2"], why: "Each shape is a separate network, so each one has its own street." },
      { t: "Test the star", img: "09-ping-star", hi: [420, 195, 410, 195], show: S, do: ["Open the Command Prompt on PC0.", "Ping PC3."], cmd: "ping 192.168.1.4", why: "The message goes from PC0 to the switch, and from the switch to PC3." },
      { t: "Test the bus", img: "10-ping-bus", hi: [420, 208, 410, 195], show: B, do: ["Open the Command Prompt on PC4.", "Ping PC6."], cmd: "ping 192.168.2.3", why: "This message must pass through all three switches." },
      { t: "Test the ring", img: "11-ping-ring", hi: [420, 195, 410, 195], show: R, wait: block, do: ["Open the Command Prompt on PC7.", "Ping PC8."], cmd: "ping 192.168.3.2", why: "The message takes the short way, from Switch6 to Switch7. The other way is closed and waits as a spare.",
        flow: [["PC7", "Switch6", "ICMP", "Are you there?", "req", ["PC7", "PC8"]], ["Switch6", "Switch7", "ICMP", "This is the short way.", "req", ["PC7", "PC8"]], ["Switch7", "PC8", "ICMP", "Here is your message.", "req", ["PC7", "PC8"]]] },
      { t: "Cut a cable in the star", img: "12-cut-star", hi: [65, 78, 30, 32], show: S, cut: [["PC3", "Switch0"]], do: ["Click the Delete tool in the top row.", "Click the cable between PC3 and Switch0.", "Press Esc to leave the Delete tool."], why: "In real life, someone may pull out a plug or cut a cable by mistake." },
      { t: "Only one PC is lost", img: "13-star-test", hi: [420, 295, 410, 345], show: S, cut: [["PC3", "Switch0"]], do: ["From PC0, ping PC3. It says Request timed out.", "Now ping PC2. It still answers."], cmd: "ping 192.168.1.4", why: "In a star, a broken cable hurts only one PC. The others keep working." },
      { t: "Cut the bus", img: "14-cut-bus", hi: [565, 240, 160, 50], show: B, cut: [["Switch2", "Switch3"]], do: ["Take the Delete tool again.", "Click the cable between Switch2 and Switch3."], why: "This cable is part of the main line." },
      { t: "The bus is in two parts", img: "15-bus-test", hi: [420, 296, 410, 364], show: B, cut: [["Switch2", "Switch3"]], do: ["From PC4, ping PC5. It answers.", "Ping PC6. It says Request timed out."], cmd: "ping 192.168.2.3", why: "One broken cable cuts the bus into two networks. This is its big weakness." },
      { t: "Cut the ring", img: "16-cut-ring", hi: [795, 215, 245, 180], show: R, cut: [["Switch7", "Switch6"]], do: ["Delete the cable between Switch6 and Switch7.", "Click Fast Forward Time.", "The orange light between Switch4 and Switch6 turns green."], why: "The switches see the break and open the spare way by themselves. This job is done by STP, the Spanning Tree Protocol." },
      { t: "The ring still works", img: "17-ring-test", hi: [420, 350, 410, 190], show: R, cut: [["Switch7", "Switch6"]], do: ["From PC7, ping PC8 again."], cmd: "ping 192.168.3.2", why: "The message now goes the long way around. That is why important networks have a spare path.",
        flow: [["PC7", "Switch6", "ICMP", "Are you there?", "req", ["PC7", "PC8"]], ["Switch6", "Switch4", "ICMP", "The short way is broken.", "req", ["PC7", "PC8"]], ["Switch4", "Switch5", "ICMP", "I go the long way.", "req", ["PC7", "PC8"]], ["Switch5", "Switch7", "ICMP", "Almost there.", "req", ["PC7", "PC8"]], ["Switch7", "PC8", "ICMP", "Here is your message.", "req", ["PC7", "PC8"]]] },
      { t: "Save your work", img: "07-names", hi: [63, 45, 32, 31], show: S, do: ["Join the three cut cables again.", "Click the Save icon, or press Ctrl+S."], why: "Our finished file has all the cables joined, so you can cut them yourself." }
    ],
    fix: [["Some lights stay orange in the ring and the mesh", "This is correct. The switches close the extra paths to stop loops."], ["The first ping fails", "The switches are still starting. Click Fast Forward Time a few times and ping again."], ["You cannot delete a cable", "Click an empty place first, then take the Delete tool and click the middle of the cable."]],
    quiz: ["A full mesh has six switches. How many cables do you need?", "Fifteen. Each of the 6 switches joins the other 5. That is 6 times 5, divided by 2, because each cable is shared by two."],
    test: [
      { q: "Which shape do most homes and offices use?", o: ["Star", "Ring", "Bus"], a: 0, w: "Every device has its own cable to one switch. It is simple and easy to repair." },
      { q: "In a star, what happens if the middle switch breaks?", o: ["One PC is lost", "Everything stops", "Nothing"], a: 1, w: "All cables meet at the switch, so the whole star stops." },
      { q: "Which shape needs the most cable?", o: ["Star", "Bus", "Mesh"], a: 2, w: "In a mesh, every device is joined to every other device." },
      { q: "Why does one light in the ring stay orange?", o: ["The extra path is closed to stop a loop", "The cable is bad", "The switch is off"], a: 0, w: "STP closes one path and keeps it as a spare." },
      { q: "Which cable joins two switches in this lab?", o: ["Straight-through", "Cross-over", "Console"], a: 1, w: "Two devices of the same kind use a cross-over cable. Packet Tracer draws it dashed." }
    ],
    ask: [
      ["What is a network topology?", "The shape of a network: how the devices are joined. The physical topology is the real cables. The logical topology is the path the data takes."],
      ["What is the difference between a star and a mesh?", "In a star, all devices join one centre, so the centre is a single point of failure. In a mesh, devices have many paths, so it keeps working after a break, but it costs more."],
      ["How many links does a full mesh of n devices need?", "n(n-1)/2. For example, 4 devices need 6 links, and 10 devices need 45."],
      ["What is STP and why is it needed?", "Spanning Tree Protocol. It blocks extra paths between switches, so frames do not loop for ever. If the main path breaks, it opens a blocked one."],
      ["What is a hybrid topology?", "A mix of two or more shapes. For example, each floor is a star, and the main switches are joined in a partial mesh."]
    ],
    hi: {
      title: "नेटवर्क टोपोलॉजी", goal: "चार मशहूर आकार बनाएँ: star, bus, ring और mesh। फिर तीन में एक-एक केबल काटें और देखें कि क्या रुकता है।",
      example: "गाँवों के बीच की सड़कें सोचिए। सारी सड़कें एक शहर में मिलें तो वह star है। हर दो गाँवों के बीच सड़क हो तो वह mesh है।", need: "बारह 2960 switch, नौ PC और अपने-आप चुनने वाली केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "केबल ख़रीदने से पहले नेटवर्क का आकार चुनना पड़ता है। आकार ही तय करता है कि कितनी केबल लगेगी, और एक केबल टूटने पर कितना काम रुकेगा। इस आकार को टोपोलॉजी कहते हैं।", w: ["इन्हें कैसे जोड़ें?", "कम केबल", "सुरक्षित नेटवर्क"] },
        { t: "गाँवों के बीच की सड़कें सोचिए", say: "चार गाँवों को सड़कें चाहिए। सब बीच के एक शहर तक सड़क बना सकते हैं। यह सस्ता है। पर शहर बंद हुआ तो कोई कहीं नहीं जा सकता। या हर गाँव बाक़ी हर गाँव तक सड़क बनाए। ख़र्च ज़्यादा है, पर हमेशा दूसरा रास्ता मिलता है।", w: ["शहर", "एक केंद्र", "सबके लिए सड़क"] },
        { t: "Star", say: "Star में हर PC की अपनी केबल बीच के एक switch तक जाती है। एक केबल टूटे तो सिर्फ़ वही PC कटता है। पर switch ख़राब हुआ तो सब रुक जाता है। घर और दफ़्तर यही आकार इस्तेमाल करते हैं।", w: ["एक टूटी केबल", "एक PC कट गया"] },
        { t: "Bus", say: "Bus में switch एक लाइन में खड़े होते हैं, जैसे एक लंबी सड़क के स्टॉप। इसे बनाना आसान है। पर लाइन बीच से टूटी तो दोनों तरफ़ बात नहीं कर सकते।", w: ["लाइन टूट गई", "दो अलग हिस्से"] },
        { t: "Ring और mesh", say: "Ring में लाइन घूमकर शुरू में लौट आती है। एक केबल टूटे तो संदेश दूसरी तरफ़ से घूमकर जाते हैं। Mesh में हर switch बाक़ी हर switch से जुड़ा होता है। यह सबसे सुरक्षित आकार है, और इसमें सबसे ज़्यादा केबल लगती है।", w: ["Ring", "Mesh"] },
        { t: "हमारी योजना", say: "हम चारों आकार एक ही स्क्रीन पर बनाएँगे, फिर उन्हें एक-एक करके तोड़ेंगे।", w: ["Switch और PC रखें", "चार आकारों में जोड़ें", "हर एक को ping से जाँचें", "केबल काटें और फिर जाँचें"] }
      ],
      steps: [
        { t: "Switch रखें", do: ["Network Devices पर क्लिक करें, फिर Switches, फिर 2960।", "तस्वीर की तरह बारह switch रखें।", "2960 पर क्लिक करते समय Ctrl दबाए रखें। तब बार-बार चुनना नहीं पड़ेगा।"], why: "Star के लिए एक switch, bus के लिए तीन, ring के लिए चार और mesh के लिए चार।" },
        { t: "PC रखें", do: ["End Devices पर क्लिक करें, फिर PC पर।", "चार PC, Switch0 के चारों ओर रखें।", "तीन bus के नीचे और दो ring के नीचे रखें।"], why: "यहाँ mesh सिर्फ़ switch के बीच है, इसलिए उसे PC नहीं चाहिए।" },
        { t: "Star जोड़ें", do: ["Connections पर क्लिक करें, फिर सूची में नारंगी बिजली वाले आइकन पर।", "PC0 पर क्लिक करें, फिर Switch0 पर।", "PC1, PC2 और PC3 के लिए भी यही करें।"], why: "बिजली वाला आइकन सही केबल और पोर्ट ख़ुद चुनता है। केबल ज़्यादा हों तो समय बचता है।" },
        { t: "Bus जोड़ें", do: ["Switch1 को Switch2 से, फिर Switch2 को Switch3 से जोड़ें।", "PC4, PC5 और PC6 को उनके ऊपर वाले switch से जोड़ें।"], why: "Switch के बीच की केबल कटी-कटी रेखा जैसी दिखती है। एक ही तरह के दो डिवाइस के बीच cross-over केबल लगती है।" },
        { t: "Ring जोड़ें", do: ["Switch4 को 5 से, 5 को 7 से, 7 को 6 से और 6 को वापस 4 से जोड़ें।", "PC7 को Switch6 से और PC8 को Switch7 से जोड़ें।"], why: "आख़िरी केबल घेरा पूरा करती है। अब हर switch तक जाने के दो रास्ते हैं।" },
        { t: "Mesh जोड़ें", do: ["चारों switch में से हर एक को बाक़ी तीन से जोड़ें।", "कुल छह केबल लगेंगी।", "जब तक लाइट बदलती रहें, Fast Forward Time पर क्लिक करें।"], why: "कुछ लाइट नारंगी ही रहती हैं, और यह सही है। Switch फ़ालतू रास्ते बंद कर देते हैं, ताकि संदेश हमेशा गोल-गोल न घूमते रहें।" },
        { t: "नाम लिखें", do: ["ऊपर की पंक्ति में Place Note आइकन पर क्लिक करें।", "हर आकार के ऊपर क्लिक करके उसका नाम लिखें।"], why: "नाम लिखने से बड़ा चित्र आपके और दूसरों के लिए पढ़ना आसान हो जाता है।" },
        { t: "हर PC को पता दें", do: ["Star: PC0 से PC3 को 192.168.1.1 से 192.168.1.4 दें", "Bus: PC4 से PC6 को 192.168.2.1 से 192.168.2.3 दें", "Ring: PC7 को 192.168.3.1 और PC8 को 192.168.3.2 दें"], why: "हर आकार एक अलग नेटवर्क है, इसलिए हर एक की अपनी गली है।" },
        { t: "Star जाँचें", do: ["PC0 पर Command Prompt खोलें।", "PC3 को ping करें।"], why: "संदेश PC0 से switch तक और switch से PC3 तक जाता है।" },
        { t: "Bus जाँचें", do: ["PC4 पर Command Prompt खोलें।", "PC6 को ping करें।"], why: "इस संदेश को तीनों switch से होकर जाना पड़ता है।" },
        { t: "Ring जाँचें", do: ["PC7 पर Command Prompt खोलें।", "PC8 को ping करें।"], why: "संदेश छोटे रास्ते से जाता है, Switch6 से Switch7 तक। दूसरा रास्ता बंद है और ज़रूरत के लिए रखा है।", say: ["क्या आप वहाँ हैं?", "यह छोटा रास्ता है।", "यह रहा आपका संदेश।"] },
        { t: "Star की एक केबल काटें", do: ["ऊपर की पंक्ति में Delete टूल पर क्लिक करें।", "PC3 और Switch0 के बीच की केबल पर क्लिक करें।", "Delete टूल छोड़ने के लिए Esc दबाएँ।"], why: "असल ज़िंदगी में कोई ग़लती से प्लग निकाल सकता है या केबल काट सकता है।" },
        { t: "सिर्फ़ एक PC कटा", do: ["PC0 से PC3 को ping करें। Request timed out लिखा आता है।", "अब PC2 को ping करें। वह अब भी जवाब देता है।"], why: "Star में टूटी केबल से सिर्फ़ एक PC को नुक़सान होता है। बाक़ी चलते रहते हैं।" },
        { t: "Bus काटें", do: ["Delete टूल फिर से लें।", "Switch2 और Switch3 के बीच की केबल पर क्लिक करें।"], why: "यह केबल मुख्य लाइन का हिस्सा है।" },
        { t: "Bus के दो टुकड़े हो गए", do: ["PC4 से PC5 को ping करें। जवाब आता है।", "PC6 को ping करें। Request timed out लिखा आता है।"], why: "एक टूटी केबल bus को दो नेटवर्क में बाँट देती है। यही इसकी बड़ी कमज़ोरी है।" },
        { t: "Ring काटें", do: ["Switch6 और Switch7 के बीच की केबल हटाएँ।", "Fast Forward Time पर क्लिक करें।", "Switch4 और Switch6 के बीच की नारंगी लाइट हरी हो जाती है।"], why: "Switch टूटन को पहचानकर दूसरा रास्ता ख़ुद खोल देते हैं। यह काम STP यानी Spanning Tree Protocol करता है।" },
        { t: "Ring अब भी चलती है", do: ["PC7 से PC8 को फिर ping करें।"], why: "अब संदेश लंबे रास्ते से घूमकर जाता है। इसीलिए ज़रूरी नेटवर्क में एक अतिरिक्त रास्ता रखा जाता है।", say: ["क्या आप वहाँ हैं?", "छोटा रास्ता टूटा है।", "मैं लंबे रास्ते से जाता हूँ।", "बस पहुँचने वाला हूँ।", "यह रहा आपका संदेश।"] },
        { t: "काम सेव करें", do: ["कटी हुई तीनों केबल फिर से जोड़ें।", "Save आइकन पर क्लिक करें या Ctrl+S दबाएँ।"], why: "हमारी पूरी फ़ाइल में सारी केबल जुड़ी हैं, ताकि आप उन्हें ख़ुद काट सकें।" }
      ],
      fix: [["Ring और mesh में कुछ लाइट नारंगी रहती हैं", "यह सही है। घेरा रोकने के लिए switch फ़ालतू रास्ते बंद रखते हैं।"], ["पहला ping नाकाम होता है", "Switch अभी शुरू हो रहे हैं। Fast Forward Time पर कुछ बार क्लिक करें और फिर ping करें।"], ["केबल हट नहीं रही", "पहले ख़ाली जगह पर क्लिक करें, फिर Delete टूल लेकर केबल के बीच में क्लिक करें।"]],
      quiz: ["छह switch का पूरा mesh बनाना है। कितनी केबल चाहिए?", "पंद्रह। 6 में से हर switch बाक़ी 5 से जुड़ता है। यानी 6 गुणा 5, फिर 2 से भाग, क्योंकि हर केबल दो switch की साझी है।"],
      test: [
        { q: "ज़्यादातर घर और दफ़्तर कौन-सा आकार इस्तेमाल करते हैं?", o: ["Star", "Ring", "Bus"], w: "हर डिवाइस की अपनी केबल एक switch तक जाती है। यह सरल है और ठीक करना आसान है।" },
        { q: "Star में बीच का switch ख़राब हो जाए तो क्या होगा?", o: ["एक PC कटेगा", "सब रुक जाएगा", "कुछ नहीं"], w: "सारी केबल switch पर मिलती हैं, इसलिए पूरा star रुक जाता है।" },
        { q: "किस आकार में सबसे ज़्यादा केबल लगती है?", o: ["Star", "Bus", "Mesh"], w: "Mesh में हर डिवाइस बाक़ी हर डिवाइस से जुड़ा होता है।" },
        { q: "Ring में एक लाइट नारंगी क्यों रहती है?", o: ["घेरा रोकने के लिए फ़ालतू रास्ता बंद है", "केबल ख़राब है", "Switch बंद है"], w: "STP एक रास्ता बंद करके उसे ज़रूरत के लिए रख लेता है।" },
        { q: "इस लैब में दो switch किस केबल से जुड़ते हैं?", o: ["Straight-through", "Cross-over", "Console"], w: "एक ही तरह के दो डिवाइस cross-over केबल से जुड़ते हैं। Packet Tracer इसे कटी-कटी रेखा से दिखाता है।" }
      ],
      ask: [
        ["Network topology क्या है?", "नेटवर्क का आकार, यानी डिवाइस आपस में कैसे जुड़े हैं। Physical topology असली केबल हैं। Logical topology वह रास्ता है जिससे डेटा जाता है।"],
        ["Star और mesh में क्या फ़र्क़ है?", "Star में सब डिवाइस एक केंद्र से जुड़ते हैं, इसलिए केंद्र single point of failure है। Mesh में कई रास्ते होते हैं, इसलिए टूटने पर भी चलता है, पर ख़र्च ज़्यादा है।"],
        ["n डिवाइस के full mesh में कितने link चाहिए?", "n(n-1)/2। जैसे 4 डिवाइस में 6 link और 10 डिवाइस में 45 link।"],
        ["STP क्या है और क्यों ज़रूरी है?", "Spanning Tree Protocol। यह switch के बीच फ़ालतू रास्ते बंद करता है, ताकि frame हमेशा घूमते न रहें। मुख्य रास्ता टूटे तो यह बंद रास्ता खोल देता है।"],
        ["Hybrid topology क्या है?", "दो या ज़्यादा आकारों का मेल। जैसे हर मंज़िल पर star हो और मुख्य switch आपस में partial mesh से जुड़े हों।"]
      ]
    },
    bn: {
      title: "নেটওয়ার্ক টপোলজি", goal: "চারটি পরিচিত আকার বানান: star, bus, ring আর mesh। তারপর তিনটিতে একটি করে কেবল কেটে দেখুন কী বন্ধ হয়।",
      example: "গ্রামের মাঝের রাস্তা ভাবুন। সব রাস্তা একটি শহরে মিললে সেটি star। প্রতি দুই গ্রামের মধ্যে রাস্তা থাকলে সেটি mesh।", need: "বারোটি 2960 switch, নয়টি PC এবং নিজে থেকে বেছে নেওয়া কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "কেবল কেনার আগে নেটওয়ার্কের আকার বাছতে হয়। কত কেবল লাগবে, আর একটি কেবল ছিঁড়লে কতটা কাজ থামবে, তা এই আকারই ঠিক করে। এই আকারকে টপোলজি বলে।", w: ["এগুলো কীভাবে জুড়ব?", "কম কেবল", "নিরাপদ নেটওয়ার্ক"] },
        { t: "গ্রামের মাঝের রাস্তা ভাবুন", say: "চারটি গ্রামের রাস্তা চাই। সবাই মাঝের একটি শহর পর্যন্ত রাস্তা বানাতে পারে। এতে খরচ কম। কিন্তু শহর বন্ধ হলে কেউ কোথাও যেতে পারে না। অথবা প্রতিটি গ্রাম বাকি সব গ্রামে রাস্তা বানাতে পারে। খরচ বেশি, কিন্তু সব সময় অন্য পথ থাকে।", w: ["শহর", "একটি কেন্দ্র", "সবার কাছে রাস্তা"] },
        { t: "Star", say: "Star-এ প্রতিটি PC-র নিজের কেবল মাঝের একটি switch পর্যন্ত যায়। একটি কেবল ছিঁড়লে শুধু সেই PC বাদ পড়ে। কিন্তু switch খারাপ হলে সব থেমে যায়। বাড়ি আর অফিসে এই আকারই চলে।", w: ["একটি ছেঁড়া কেবল", "একটি PC বাদ পড়ল"] },
        { t: "Bus", say: "Bus-এ switch-গুলো এক লাইনে থাকে, যেমন লম্বা রাস্তার স্টপ। এটি বানানো সহজ। কিন্তু লাইন মাঝখানে ছিঁড়লে দুই পাশ আর কথা বলতে পারে না।", w: ["লাইন ছিঁড়ল", "দুটি আলাদা ভাগ"] },
        { t: "Ring ও mesh", say: "Ring-এ লাইন ঘুরে আবার শুরুতে ফেরে। একটি কেবল ছিঁড়লে বার্তা অন্য দিক দিয়ে ঘুরে যায়। Mesh-এ প্রতিটি switch বাকি সব switch-এর সঙ্গে জোড়া। এটি সবচেয়ে নিরাপদ আকার, আর এতে কেবলও সবচেয়ে বেশি লাগে।", w: ["Ring", "Mesh"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা এক স্ক্রিনে চারটি আকার বানাব, তারপর একে একে ভাঙব।", w: ["Switch আর PC রাখুন", "চারটি আকারে জুড়ুন", "প্রতিটি ping দিয়ে দেখুন", "কেবল কেটে আবার দেখুন"] }
      ],
      steps: [
        { t: "Switch রাখুন", do: ["Network Devices-এ ক্লিক করুন, তারপর Switches, তারপর 2960।", "ছবির মতো বারোটি switch রাখুন।", "2960-তে ক্লিক করার সময় Ctrl চেপে রাখুন। তাহলে বারবার বাছতে হবে না।"], why: "Star-এর জন্য একটি switch, bus-এর জন্য তিনটি, ring-এর জন্য চারটি আর mesh-এর জন্য চারটি।" },
        { t: "PC রাখুন", do: ["End Devices-এ ক্লিক করুন, তারপর PC-তে।", "চারটি PC রাখুন Switch0-র চারপাশে।", "তিনটি bus-এর নিচে আর দুটি ring-এর নিচে রাখুন।"], why: "এখানে mesh শুধু switch-গুলোর মধ্যে, তাই তাতে PC লাগে না।" },
        { t: "Star জুড়ুন", do: ["Connections-এ ক্লিক করুন, তারপর তালিকার কমলা বিদ্যুৎ চিহ্নে।", "PC0-তে ক্লিক করুন, তারপর Switch0-তে।", "PC1, PC2 আর PC3-এর জন্যও একই কাজ করুন।"], why: "বিদ্যুৎ চিহ্নটি নিজেই ঠিক কেবল আর পোর্ট বেছে নেয়। অনেক কেবল থাকলে সময় বাঁচে।" },
        { t: "Bus জুড়ুন", do: ["Switch1-কে Switch2-র সঙ্গে, তারপর Switch2-কে Switch3-র সঙ্গে জুড়ুন।", "PC4, PC5 আর PC6-কে তাদের ওপরের switch-এ জুড়ুন।"], why: "Switch-গুলোর মাঝের কেবল কাটা-কাটা দাগের মতো দেখায়। একই ধরনের দুটি ডিভাইসে cross-over কেবল লাগে।" },
        { t: "Ring জুড়ুন", do: ["Switch4-কে 5-এর সঙ্গে, 5-কে 7-এর, 7-কে 6-এর, আর 6-কে আবার 4-এর সঙ্গে জুড়ুন।", "PC7-কে Switch6-এ আর PC8-কে Switch7-এ জুড়ুন।"], why: "শেষ কেবলটি বৃত্ত পূর্ণ করে। এখন প্রতিটি switch-এ যাওয়ার দুটি পথ আছে।" },
        { t: "Mesh জুড়ুন", do: ["চারটি switch-এর প্রতিটিকে বাকি তিনটির সঙ্গে জুড়ুন।", "মোট ছয়টি কেবল লাগবে।", "আলো বদলানো না থামা পর্যন্ত Fast Forward Time-এ ক্লিক করুন।"], why: "কিছু আলো কমলাই থাকে, আর এটিই ঠিক। Switch বাড়তি পথ বন্ধ রাখে, যাতে বার্তা চিরকাল গোল হয়ে না ঘোরে।" },
        { t: "নাম লিখুন", do: ["ওপরের সারিতে Place Note আইকনে ক্লিক করুন।", "প্রতিটি আকারের ওপরে ক্লিক করে তার নাম লিখুন।"], why: "নাম লেখা থাকলে বড় ছবি আপনার আর অন্যদের পড়তে সহজ হয়।" },
        { t: "প্রতিটি PC-কে ঠিকানা দিন", do: ["Star: PC0 থেকে PC3-কে 192.168.1.1 থেকে 192.168.1.4 দিন", "Bus: PC4 থেকে PC6-কে 192.168.2.1 থেকে 192.168.2.3 দিন", "Ring: PC7-কে 192.168.3.1 আর PC8-কে 192.168.3.2 দিন"], why: "প্রতিটি আকার একটি আলাদা নেটওয়ার্ক, তাই প্রতিটির নিজের রাস্তা আছে।" },
        { t: "Star পরীক্ষা করুন", do: ["PC0-তে Command Prompt খুলুন।", "PC3-কে ping করুন।"], why: "বার্তা PC0 থেকে switch-এ, আর switch থেকে PC3-তে যায়।" },
        { t: "Bus পরীক্ষা করুন", do: ["PC4-এ Command Prompt খুলুন।", "PC6-কে ping করুন।"], why: "এই বার্তাকে তিনটি switch-ই পার হতে হয়।" },
        { t: "Ring পরীক্ষা করুন", do: ["PC7-এ Command Prompt খুলুন।", "PC8-কে ping করুন।"], why: "বার্তা ছোট পথে যায়, Switch6 থেকে Switch7। অন্য পথটি বন্ধ, দরকারের জন্য রাখা।", say: ["আপনি কি আছেন?", "এটি ছোট পথ।", "এই নিন আপনার বার্তা।"] },
        { t: "Star-এর একটি কেবল কাটুন", do: ["ওপরের সারিতে Delete টুলে ক্লিক করুন।", "PC3 আর Switch0-র মাঝের কেবলে ক্লিক করুন।", "Delete টুল ছাড়তে Esc চাপুন।"], why: "বাস্তবে কেউ ভুল করে প্লাগ খুলে ফেলতে বা কেবল কেটে ফেলতে পারে।" },
        { t: "শুধু একটি PC বাদ পড়ল", do: ["PC0 থেকে PC3-কে ping করুন। Request timed out লেখা আসে।", "এবার PC2-কে ping করুন। সে এখনও উত্তর দেয়।"], why: "Star-এ ছেঁড়া কেবলে শুধু একটি PC-র ক্ষতি হয়। বাকিগুলো চলতে থাকে।" },
        { t: "Bus কাটুন", do: ["আবার Delete টুল নিন।", "Switch2 আর Switch3-র মাঝের কেবলে ক্লিক করুন।"], why: "এই কেবলটি মূল লাইনের অংশ।" },
        { t: "Bus দুই ভাগ হয়ে গেল", do: ["PC4 থেকে PC5-কে ping করুন। উত্তর আসে।", "PC6-কে ping করুন। Request timed out লেখা আসে।"], why: "একটি ছেঁড়া কেবল bus-কে দুটি নেটওয়ার্কে ভাগ করে দেয়। এটিই এর বড় দুর্বলতা।" },
        { t: "Ring কাটুন", do: ["Switch6 আর Switch7-এর মাঝের কেবল মুছুন।", "Fast Forward Time-এ ক্লিক করুন।", "Switch4 আর Switch6-এর মাঝের কমলা আলো সবুজ হয়ে যায়।"], why: "Switch-গুলো ভাঙন বুঝে নিজেরাই অন্য পথ খুলে দেয়। এই কাজ করে STP, মানে Spanning Tree Protocol।" },
        { t: "Ring এখনও চলছে", do: ["PC7 থেকে PC8-কে আবার ping করুন।"], why: "বার্তা এখন লম্বা পথে ঘুরে যায়। এজন্যই জরুরি নেটওয়ার্কে একটি বাড়তি পথ রাখা হয়।", say: ["আপনি কি আছেন?", "ছোট পথটি ভাঙা।", "আমি লম্বা পথে যাই।", "প্রায় পৌঁছে গেছি।", "এই নিন আপনার বার্তা।"] },
        { t: "কাজ সেভ করুন", do: ["কাটা তিনটি কেবল আবার জুড়ুন।", "Save আইকনে ক্লিক করুন বা Ctrl+S চাপুন।"], why: "আমাদের তৈরি ফাইলে সব কেবল জোড়া আছে, যাতে আপনি নিজে কেটে দেখতে পারেন।" }
      ],
      fix: [["Ring আর mesh-এ কিছু আলো কমলা থাকে", "এটিই ঠিক। বৃত্ত আটকাতে switch বাড়তি পথ বন্ধ রাখে।"], ["প্রথম ping ব্যর্থ হয়", "Switch এখনও চালু হচ্ছে। Fast Forward Time-এ কয়েকবার ক্লিক করে আবার ping করুন।"], ["কেবল মুছছে না", "আগে খালি জায়গায় ক্লিক করুন, তারপর Delete টুল নিয়ে কেবলের মাঝখানে ক্লিক করুন।"]],
      quiz: ["ছয়টি switch-এর পুরো mesh বানাতে কটি কেবল লাগবে?", "পনেরোটি। ৬টির প্রতিটি বাকি ৫টির সঙ্গে জোড়ে। মানে ৬ গুণ ৫, তারপর ২ দিয়ে ভাগ, কারণ প্রতিটি কেবল দুটি switch-এর।"],
      test: [
        { q: "বেশির ভাগ বাড়ি ও অফিস কোন আকার ব্যবহার করে?", o: ["Star", "Ring", "Bus"], w: "প্রতিটি ডিভাইসের নিজের কেবল একটি switch-এ যায়। এটি সরল, সারানোও সহজ।" },
        { q: "Star-এ মাঝের switch খারাপ হলে কী হয়?", o: ["একটি PC বাদ পড়ে", "সব থেমে যায়", "কিছুই না"], w: "সব কেবল switch-এ মেলে, তাই পুরো star থেমে যায়।" },
        { q: "কোন আকারে সবচেয়ে বেশি কেবল লাগে?", o: ["Star", "Bus", "Mesh"], w: "Mesh-এ প্রতিটি ডিভাইস বাকি সব ডিভাইসের সঙ্গে জোড়া।" },
        { q: "Ring-এ একটি আলো কমলা থাকে কেন?", o: ["বৃত্ত আটকাতে বাড়তি পথ বন্ধ", "কেবল খারাপ", "Switch বন্ধ"], w: "STP একটি পথ বন্ধ করে দরকারের জন্য রেখে দেয়।" },
        { q: "এই ল্যাবে দুটি switch কোন কেবলে জোড়া?", o: ["Straight-through", "Cross-over", "Console"], w: "একই ধরনের দুটি ডিভাইস cross-over কেবলে জোড়ে। Packet Tracer এটি কাটা-কাটা দাগে দেখায়।" }
      ],
      ask: [
        ["Network topology কী?", "নেটওয়ার্কের আকার, মানে ডিভাইসগুলো কীভাবে জোড়া। Physical topology হলো আসল কেবল। Logical topology হলো ডেটা যে পথে যায়।"],
        ["Star আর mesh-এর পার্থক্য কী?", "Star-এ সব ডিভাইস একটি কেন্দ্রে জোড়ে, তাই কেন্দ্রটি single point of failure। Mesh-এ অনেক পথ থাকে, তাই ভাঙলেও চলে, কিন্তু খরচ বেশি।"],
        ["n-টি ডিভাইসের full mesh-এ কটি link লাগে?", "n(n-1)/2। যেমন ৪টি ডিভাইসে ৬টি link, আর ১০টি ডিভাইসে ৪৫টি link।"],
        ["STP কী এবং কেন দরকার?", "Spanning Tree Protocol। এটি switch-এর মাঝের বাড়তি পথ বন্ধ রাখে, যাতে frame চিরকাল না ঘোরে। মূল পথ ভাঙলে এটি বন্ধ পথটি খুলে দেয়।"],
        ["Hybrid topology কী?", "দুই বা তার বেশি আকারের মিশ্রণ। যেমন প্রতি তলায় star, আর মূল switch-গুলো partial mesh-এ জোড়া।"]
      ]
    }
  };
}
