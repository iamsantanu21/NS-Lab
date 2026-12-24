{
  // One device on top, three things below it, joined by lines. For the drawings before the steps.
  const three = (top, name, k, words, at = 0) => [[110, 0], [320, 1], [530, 2]].map(([x, i]) => ({ k: "line", x: 320, y: 90, x2: x, y2: 265, at: at + .8 + i * .3 })).concat([{ k: top, x: 320, y: 85, t: name, at: at + .1 }], [110, 320, 530].map((x, i) => ({ k, x, y: 285, t: words[i], z: .78, at: at + .3 + i * .2 })));
  const H = ["Hub0", "PC0", "PC1", "PC2"], S = ["Switch0", "PC3", "PC4", "PC5"], HI = ["PC0.ip", "PC1.ip", "PC2.ip"], SI = ["PC3.ip", "PC4.ip", "PC5.ip"], ALL = [...H, ...S, "link"], FULL = [...ALL, ...HI, ...SI];
  window.LAB = {
    title: "Hub vs switch",
    goal: "Join three PCs with a hub and three with a switch, then watch how each one passes a message.",
    example: "A hub is like someone who reads your letter aloud to the whole room. A switch is like a postman who reads the name and gives it to one person.",
    need: "One hub, one 2960 switch, six PCs and copper straight-through cables",
    file: "03-hub-switch.pkt", audio: true, z: .72, ttl: 255,
    nodes: {
      Hub0: { x: 175, y: 104, kind: "hub" }, PC0: { x: 60, y: 186, ip: "192.168.1.1", mac: "000D.BD90.D3D3" }, PC1: { x: 175, y: 186, ip: "192.168.1.2", mac: "0001.9672.B06B" }, PC2: { x: 290, y: 186, ip: "192.168.1.3", mac: "0002.16D4.EE9A" },
      Switch0: { x: 525, y: 104, kind: "switch" }, PC3: { x: 410, y: 186, ip: "192.168.2.1", mac: "000A.F389.8565" }, PC4: { x: 525, y: 186, ip: "192.168.2.2", mac: "00D0.FFC1.EBE6" }, PC5: { x: 640, y: 186, ip: "192.168.2.3", mac: "0002.4A3D.9410" }
    },
    links: [["PC0", "Hub0"], ["PC1", "Hub0"], ["PC2", "Hub0"], ["PC3", "Switch0"], ["PC4", "Switch0"], ["PC5", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "One cable joins only two computers. A PC has just one network socket, so a third PC has nowhere to plug in. We need a box in the middle with many sockets.", w: ["One cable, two PCs", "Where do I plug in?"],
        draw: [{ k: "line", x: 150, y: 130, x2: 490, y2: 130, at: 1 }, { k: "pc", x: 110, y: 130, t: "PC0", z: .85, at: .2 }, { k: "pc", x: 530, y: 130, t: "PC1", z: .85, at: .5 }, { k: "text", x: 320, y: 108, t: 0, at: 1.8 }, { k: "pc", x: 320, y: 310, t: "PC2", z: .85, at: 3 }, { k: "say", x: 320, y: 232, t: 1, at: 4 }] },
      { t: "The one who tells everyone", say: "Imagine a helper who cannot read names. Every letter is copied and handed to every house. The right house gets it, but so do all the others.", w: ["Helper", "House 1", "House 2", "House 3", "For house 2!", "Everyone gets a copy"],
        draw: [...three("hub", 0, "house", [1, 2, 3]), { k: "say", x: 510, y: 60, t: 4, at: 2.2 }, { k: "go", icon: "letter", x: 300, y: 120, x2: 130, y2: 230, at: 3.4 }, { k: "go", icon: "letter", x: 320, y: 130, x2: 320, y2: 225, at: 3.4 }, { k: "go", icon: "letter", x: 340, y: 120, x2: 510, y2: 230, at: 3.4 }, { k: "text", x: 320, y: 374, t: 5, at: 5.2 }] },
      { t: "The one who reads the name", say: "Now imagine a good postman. The postman remembers who lives where, reads the name, and gives the letter to that house only.", w: ["Postman", "House 1", "House 2", "House 3", "For house 2!", "Only house 2 gets it"],
        draw: [...three("sw", 0, "house", [1, 2, 3]), { k: "say", x: 510, y: 60, t: 4, at: 2.2 }, { k: "go", icon: "letter", x: 320, y: 130, x2: 320, y2: 225, at: 3.4 }, { k: "text", x: 320, y: 374, t: 5, at: 5.2 }] },
      { t: "A hub copies to every port", say: "Now the technical part. A hub is the helper. It does not look at any address. Whatever comes in on one port goes out of all the other ports.", w: ["Not for me", "PC1 and PC2 both get it"],
        draw: [...three("hub", "Hub0", "pc", ["PC0", "PC1", "PC2"]), { k: "go", icon: "icmp", x: 130, y: 240, x2: 290, y2: 120, at: 2.4 }, { k: "go", icon: "icmp", x: 320, y: 125, x2: 320, y2: 225, at: 4.4 }, { k: "go", icon: "icmp", x: 345, y: 120, x2: 510, y2: 230, at: 4.4 }, { k: "say", x: 530, y: 200, t: 0, at: 6.3 }, { k: "text", x: 320, y: 372, t: 1, at: 6.3 }] },
      { t: "A switch learns who is where", say: "A switch is the postman. It reads the MAC address, the number of the network card, and writes down which port it came from. After that, each message goes to one port only.", w: ["Port 1 = PC3", "Port 2 = PC4", "Port 3 = PC5", "Only PC4 gets it"],
        draw: [...three("sw", "Switch0", "pc", ["PC3", "PC4", "PC5"]), { k: "text", x: 520, y: 50, t: 0, at: 2.2 }, { k: "text", x: 520, y: 78, t: 1, at: 2.8 }, { k: "text", x: 520, y: 106, t: 2, at: 3.4 }, { k: "go", icon: "icmp", x: 130, y: 240, x2: 290, y2: 120, at: 4.6 }, { k: "go", icon: "icmp", x: 320, y: 125, x2: 320, y2: 225, at: 6.6 }, { k: "text", x: 320, y: 372, t: 3, at: 8.4 }] },
      { t: "Our plan", say: "We will build both side by side in Packet Tracer and watch the messages move.", w: ["Place a hub and a switch", "Join three PCs to each", "Give every PC an address", "Watch where each message goes"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Find the hub", img: "01-hubs", hi: [212, 619, 38, 38], show: [], do: ["Click Network Devices, the first icon at the bottom left.", "In the row under it, click Hubs.", "The first hub in the list is PT-Hub."], why: "Hubs and switches join devices, so Packet Tracer keeps them under Network Devices." },
      { t: "Place a hub and a switch", img: "02-hub-switch", hi: [195, 205, 525, 72], show: ["Hub0", "Switch0"], do: ["Click PT-Hub, then click the left side of the white area.", "Click Switches, then 2960.", "Click the right side of the white area."], why: "Two small networks side by side make it easy to compare them." },
      { t: "Add six PCs", img: "03-six-pcs", hi: [65, 385, 795, 125], show: [...H, ...S], do: ["Click End Devices, then PC.", "Place PC0, PC1 and PC2 under the hub.", "Place PC3, PC4 and PC5 under the switch."], why: "Three PCs are needed on each side. Two talk, and the third shows us who else hears them." },
      { t: "Choose the cable", img: "04-cable", hi: [292, 620, 37, 37], show: [...H, ...S], do: ["Click the orange lightning icon, called Connections.", "Click the solid black line. This is Copper Straight-Through.", "A red cancel sign appears on it. This means it is selected."], why: "A PC and a hub, or a PC and a switch, are different kinds of device. They use a straight-through cable." },
      { t: "Start at PC0", img: "05-port-pc0", hi: [101, 475, 139, 22], show: [...H, ...S], do: ["Click PC0.", "Choose FastEthernet0."], why: "This is the PC's only network socket." },
      { t: "End at the hub", img: "06-port-hub", hi: [241, 233, 139, 22], show: [...H, ...S], do: ["Click Hub0.", "Choose FastEthernet0."], why: "This hub has six ports. Any free port works." },
      { t: "Join the other PCs", img: "07-orange", hi: [630, 250, 100, 40], show: ALL, wait: [["PC3", "Switch0"], ["PC4", "Switch0"], ["PC5", "Switch0"]], do: ["Join PC1 and PC2 to the hub in the same way.", "Join PC3, PC4 and PC5 to the switch.", "Look at the lights next to the switch. They are orange."], why: "A switch first checks that the cables make no loop. This takes about 30 seconds. A hub does not check, so its lights are green at once." },
      { t: "Wait for green", img: "08-green", hi: [119, 590, 35, 26], show: ALL, do: ["Wait about 30 seconds, or click Fast Forward Time.", "All the lights turn green."], why: "Fast Forward skips the waiting time. Green means the port is ready to pass messages." },
      { t: "Give PC0 an address", img: "09-ip-pc0", hi: [420, 199, 646, 50], show: [...ALL, "PC0.ip"], do: ["Open PC0, then Desktop, then IP Configuration.", "Type 192.168.1.1 and press Tab.", "Close the window."], why: "The hub side uses the street 192.168.1" },
      { t: "Give the others an address", img: "10-ip-pc3", hi: [420, 199, 646, 50], show: FULL, do: ["PC1 gets 192.168.1.2 and PC2 gets 192.168.1.3", "PC3 gets 192.168.2.1", "PC4 gets 192.168.2.2 and PC5 gets 192.168.2.3"], why: "The switch side uses another street, 192.168.2. The two sides are separate networks." },
      { t: "Ping through the hub", img: "11-ping-hub", hi: [420, 152, 410, 190], show: FULL, do: ["Open PC0, then Desktop, then Command Prompt.", "Type the command below."], cmd: "ping 192.168.1.2", why: "Four sent, four back. The hub works. But this window does not show who else got the message." },
      { t: "Ping through the switch", img: "12-ping-switch", hi: [420, 152, 410, 190], show: FULL, do: ["Open the Command Prompt on PC3.", "Type the command below."], cmd: "ping 192.168.2.2", why: "The result looks the same. To see the difference, we must watch the messages move." },
      { t: "Open Simulation mode", img: "13-simulation", hi: [1262, 589, 104, 25], show: FULL, do: ["Click Simulation at the bottom right.", "Click Show All/None once, so that nothing is selected."], why: "Simulation mode stops the clock. You move each message one step at a time." },
      { t: "Show only ping messages", img: "14-filter", hi: [527, 208, 80, 22], show: FULL, do: ["Click Edit Filters.", "Tick ICMP.", "Close the small window."], why: "Ping travels inside ICMP. Hiding everything else keeps the screen clean." },
      { t: "Send a message on the hub side", img: "15-ready", hi: [293, 82, 28, 27], show: FULL, do: ["Click Add Simple PDU, the closed envelope at the top.", "Click PC0, then click PC1.", "An envelope appears at PC0."], why: "A simple PDU is one ready-made ping message." },
      { t: "The hub tells everyone", img: "17-hub-copies", hi: [212, 392, 208, 100], show: FULL, do: ["Click the Capture then Forward button two times.", "Look at PC1 and PC2. Both have an envelope."], why: "The message was only for PC1, but the hub copied it to PC2 as well. This wastes the network, and other PCs can see it.",
        flow: [["PC0", "Hub0", "ICMP", "A message for PC1.", "req", ["PC0", "PC1"]], ["Hub0", ["PC1", "PC2"], "ICMP", "I copy it to everyone.", "req", ["PC0", "PC1"]]] },
      { t: "PC2 throws it away", img: "18-hub-reply", hi: [352, 402, 72, 38], show: FULL, do: ["Click the button two more times.", "The reply also goes to PC0 and PC2.", "PC2 shows a cross."], why: "PC2 sees that the address is not its own, so it drops the message. PC0 gets the reply it was waiting for.",
        flow: [["PC1", "Hub0", "ICMP", "My reply to PC0.", "rep", ["PC1", "PC0"]], ["Hub0", ["PC0", "PC2"], "ICMP", "I copy this to everyone too.", "rep", ["PC1", "PC0"]]] },
      { t: "The switch tells only one", img: "20-switch-one", hi: [655, 442, 66, 50], show: FULL, do: ["Click Delete under Scenario 0 to clear the old message.", "Add a Simple PDU from PC3 to PC4.", "Click the button two times. Only PC4 has the envelope."], why: "The switch knows which port PC4 is on, so PC5 never sees the message. This is faster and more private.",
        flow: [["PC3", "Switch0", "ICMP", "A message for PC4.", "req", ["PC3", "PC4"]], ["Switch0", "PC4", "ICMP", "Only PC4 gets this.", "req", ["PC3", "PC4"]], ["PC4", "Switch0", "ICMP", "My reply to PC3.", "rep", ["PC4", "PC3"]], ["Switch0", "PC3", "ICMP", "Only PC3 gets this.", "rep", ["PC4", "PC3"]]] },
      { t: "See the switch's memory", img: "22-table", hi: [418, 470, 312, 148], show: FULL, do: ["Click Realtime, then open Switch0 and its CLI tab.", "Press Enter, type enable and press Enter.", "Type the command below."], cmd: "show mac address-table", why: "This is the switch's list: which MAC address is on which port. A hub has no list like this." },
      { t: "Save your work", img: "08-green", hi: [63, 45, 32, 31], show: FULL, do: ["Close the switch window.", "Click the Save icon, or press Ctrl+S."], why: "You can also download our finished file and compare." }
    ],
    fix: [["The switch lights stay orange", "Wait 30 seconds, or click Fast Forward Time. This is normal for a switch."], ["The switch also sends to everyone the first time", "It has not learned the addresses yet. Ping once between the PCs, then try again."], ["The list is empty", "The switch forgets quiet devices after some minutes. Send a ping and type the command again."]],
    quiz: ["Add a fourth PC to the hub. If PC0 sends a message to PC1, how many PCs receive a copy?", "Three: PC1, PC2 and the new PC. PC1 keeps it and the other two drop it."],
    test: [
      { q: "What does a hub do with a message?", o: ["Copies it to all other ports", "Sends it to one port", "Stores it"], a: 0, w: "A hub cannot read addresses, so it copies the message to every other port." },
      { q: "What does a switch read to choose the port?", o: ["The PC's name", "The MAC address", "The cable colour"], a: 1, w: "The switch looks up the MAC address in its table." },
      { q: "Which cable joins a PC to a switch?", o: ["Cross-over", "Console", "Straight-through"], a: 2, w: "A PC and a switch are different kinds of device, so they use a straight-through cable." },
      { q: "PC2 gets a message that is not for it. What does it do?", o: ["Drops it", "Answers it", "Sends it back"], a: 0, w: "The address is not its own, so PC2 throws the message away." },
      { q: "Why are the switch lights orange at first?", o: ["The cable is broken", "The switch is checking for loops", "There is no address"], a: 1, w: "The switch checks for loops for about 30 seconds, then the lights turn green." }
    ],
    ask: [
      ["What is the difference between a hub and a switch?", "A hub works at layer 1 and copies every signal to all ports. A switch works at layer 2, reads MAC addresses and sends each frame only to the right port."],
      ["What is a collision domain?", "The part of a network where two devices sending at the same time disturb each other. All ports of a hub share one. On a switch, every port has its own."],
      ["How does a switch learn MAC addresses?", "It reads the source MAC address of each frame that arrives and saves it with the port number in its MAC address table."],
      ["What does a switch do when it does not know the destination MAC?", "It sends the frame out of all other ports in the same VLAN. This is called flooding. The reply then teaches it the right port."],
      ["Why are hubs not used any more?", "They waste bandwidth, cause collisions and let every device see all traffic. Switches are faster, safer and now cheap."]
    ],
    hi: {
      title: "Hub और switch में फ़र्क़", goal: "तीन PC को hub से और तीन PC को switch से जोड़ें, फिर देखें कि दोनों संदेश कैसे आगे भेजते हैं।",
      example: "Hub ऐसा है जैसे कोई आपकी चिट्ठी पूरे कमरे में ज़ोर से पढ़ दे। Switch ऐसा डाकिया है जो नाम पढ़कर चिट्ठी सिर्फ़ उसी को देता है।", need: "एक hub, एक 2960 switch, छह PC और Copper Straight-Through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक केबल सिर्फ़ दो कंप्यूटर जोड़ती है। PC में एक ही नेटवर्क सॉकेट होता है, इसलिए तीसरे PC के लिए जगह नहीं बचती। हमें बीच में कई सॉकेट वाला एक डिब्बा चाहिए।", w: ["एक केबल, दो PC", "मैं कहाँ जुड़ूँ?"] },
        { t: "जो सबको बता देता है", say: "सोचिए एक सहायक है जो नाम नहीं पढ़ सकता। वह हर चिट्ठी की नक़ल बनाकर हर घर में दे देता है। सही घर को चिट्ठी मिलती है, पर बाक़ी सबको भी।", w: ["सहायक", "घर 1", "घर 2", "घर 3", "घर 2 के लिए!", "सबको नक़ल मिली"] },
        { t: "जो नाम पढ़ता है", say: "अब एक अच्छे डाकिये के बारे में सोचिए। उसे याद है कि कौन कहाँ रहता है। वह नाम पढ़ता है और चिट्ठी सिर्फ़ उसी घर में देता है।", w: ["डाकिया", "घर 1", "घर 2", "घर 3", "घर 2 के लिए!", "सिर्फ़ घर 2 को मिली"] },
        { t: "Hub हर पोर्ट पर नक़ल भेजता है", say: "अब तकनीकी हिस्सा। Hub वही सहायक है। वह कोई पता नहीं देखता। एक पोर्ट से जो आता है, उसे बाक़ी सभी पोर्ट से भेज देता है।", w: ["मेरे लिए नहीं है", "PC1 और PC2 दोनों को मिला"] },
        { t: "Switch सीखता है कि कौन कहाँ है", say: "Switch वह डाकिया है। वह MAC पता पढ़ता है, जो नेटवर्क कार्ड का नंबर है, और लिख लेता है कि वह किस पोर्ट से आया। इसके बाद हर संदेश सिर्फ़ एक पोर्ट पर जाता है।", w: ["पोर्ट 1 = PC3", "पोर्ट 2 = PC4", "पोर्ट 3 = PC5", "सिर्फ़ PC4 को मिला"] },
        { t: "हमारी योजना", say: "हम Packet Tracer में दोनों को पास-पास बनाएँगे और संदेशों को चलते हुए देखेंगे।", w: ["एक hub और एक switch रखें", "दोनों से तीन-तीन PC जोड़ें", "हर PC को पता दें", "देखें कि संदेश कहाँ जाता है"] }
      ],
      steps: [
        { t: "Hub ढूँढें", do: ["नीचे बाईं ओर पहले आइकन Network Devices पर क्लिक करें।", "उसके नीचे की पंक्ति में Hubs पर क्लिक करें।", "सूची में पहला hub PT-Hub है।"], why: "Hub और switch डिवाइसों को जोड़ते हैं, इसलिए ये Network Devices में मिलते हैं।" },
        { t: "Hub और switch रखें", do: ["PT-Hub पर क्लिक करें, फिर सफ़ेद जगह में बाईं ओर क्लिक करें।", "Switches पर क्लिक करें, फिर 2960 पर।", "सफ़ेद जगह में दाईं ओर क्लिक करें।"], why: "दो छोटे नेटवर्क पास-पास हों तो तुलना करना आसान होता है।" },
        { t: "छह PC जोड़ें", do: ["End Devices पर क्लिक करें, फिर PC पर।", "PC0, PC1 और PC2 को hub के नीचे रखें।", "PC3, PC4 और PC5 को switch के नीचे रखें।"], why: "हर तरफ़ तीन PC चाहिए। दो बात करते हैं और तीसरा बताता है कि और किसने सुना।" },
        { t: "केबल चुनें", do: ["नारंगी बिजली वाले आइकन (Connections) पर क्लिक करें।", "काली सीधी रेखा पर क्लिक करें। यही Copper Straight-Through है।", "उस पर लाल निशान आ जाता है। मतलब वह चुन ली गई है।"], why: "PC और hub, या PC और switch, अलग तरह के डिवाइस हैं। इनके बीच straight-through केबल लगती है।" },
        { t: "PC0 से शुरू करें", do: ["PC0 पर क्लिक करें।", "FastEthernet0 चुनें।"], why: "यह PC का इकलौता नेटवर्क सॉकेट है।" },
        { t: "Hub पर ख़त्म करें", do: ["Hub0 पर क्लिक करें।", "FastEthernet0 चुनें।"], why: "इस hub में छह पोर्ट हैं। कोई भी ख़ाली पोर्ट चलेगा।" },
        { t: "बाक़ी PC जोड़ें", do: ["इसी तरह PC1 और PC2 को hub से जोड़ें।", "PC3, PC4 और PC5 को switch से जोड़ें।", "Switch के पास की लाइट देखें। वे नारंगी हैं।"], why: "Switch पहले जाँचता है कि केबलों से कोई घेरा तो नहीं बना। इसमें क़रीब 30 सेकंड लगते हैं। Hub यह जाँच नहीं करता, इसलिए उसकी लाइट तुरंत हरी हो जाती है।" },
        { t: "हरी लाइट का इंतज़ार करें", do: ["क़रीब 30 सेकंड रुकें, या Fast Forward Time पर क्लिक करें।", "सारी लाइट हरी हो जाती हैं।"], why: "Fast Forward इंतज़ार का समय बचाता है। हरा मतलब पोर्ट संदेश भेजने के लिए तैयार है।" },
        { t: "PC0 को पता दें", do: ["PC0 खोलें, फिर Desktop, फिर IP Configuration।", "192.168.1.1 लिखें और Tab दबाएँ।", "विंडो बंद करें।"], why: "Hub वाली तरफ़ की गली 192.168.1 है" },
        { t: "बाक़ी PC को पता दें", do: ["PC1 को 192.168.1.2 और PC2 को 192.168.1.3 दें", "PC3 को 192.168.2.1 दें", "PC4 को 192.168.2.2 और PC5 को 192.168.2.3 दें"], why: "Switch वाली तरफ़ की गली अलग है, 192.168.2। दोनों तरफ़ अलग-अलग नेटवर्क हैं।" },
        { t: "Hub से होकर ping", do: ["PC0 खोलें, फिर Desktop, फिर Command Prompt।", "नीचे दी गई कमांड लिखें।"], why: "चार भेजे, चार वापस आए। Hub काम कर रहा है। पर यह विंडो नहीं बताती कि संदेश और किसे मिला।" },
        { t: "Switch से होकर ping", do: ["PC3 पर Command Prompt खोलें।", "नीचे दी गई कमांड लिखें।"], why: "नतीजा एक जैसा दिखता है। फ़र्क़ देखने के लिए संदेशों को चलते हुए देखना होगा।" },
        { t: "Simulation मोड खोलें", do: ["नीचे दाईं ओर Simulation पर क्लिक करें।", "Show All/None पर एक बार क्लिक करें, ताकि कुछ भी चुना न रहे।"], why: "Simulation मोड में घड़ी रुक जाती है। आप हर संदेश को एक-एक कदम आगे बढ़ाते हैं।" },
        { t: "सिर्फ़ ping के संदेश दिखाएँ", do: ["Edit Filters पर क्लिक करें।", "ICMP पर निशान लगाएँ।", "छोटी विंडो बंद करें।"], why: "Ping, ICMP के अंदर चलता है। बाक़ी सब छिपाने से स्क्रीन साफ़ रहती है।" },
        { t: "Hub वाली तरफ़ संदेश भेजें", do: ["ऊपर बंद लिफ़ाफ़े वाले Add Simple PDU पर क्लिक करें।", "PC0 पर क्लिक करें, फिर PC1 पर।", "PC0 पर एक लिफ़ाफ़ा दिखेगा।"], why: "Simple PDU एक तैयार ping संदेश है।" },
        { t: "Hub सबको बता देता है", do: ["Capture then Forward बटन दो बार दबाएँ।", "PC1 और PC2 को देखें। दोनों के पास लिफ़ाफ़ा है।"], why: "संदेश सिर्फ़ PC1 के लिए था, पर hub ने उसकी नक़ल PC2 को भी दे दी। इससे नेटवर्क बेकार भरता है और दूसरे PC उसे देख सकते हैं।", say: ["PC1 के लिए संदेश।", "मैं सबको नक़ल देता हूँ।"] },
        { t: "PC2 उसे फेंक देता है", do: ["वही बटन दो बार और दबाएँ।", "जवाब भी PC0 और PC2 दोनों को जाता है।", "PC2 पर क्रॉस दिखता है।"], why: "PC2 देखता है कि पता उसका नहीं है, इसलिए संदेश छोड़ देता है। PC0 को वह जवाब मिल जाता है जिसका उसे इंतज़ार था।", say: ["PC0 के लिए मेरा जवाब।", "इसकी नक़ल भी सबको।"] },
        { t: "Switch सिर्फ़ एक को बताता है", do: ["पुराना संदेश हटाने के लिए Scenario 0 के नीचे Delete पर क्लिक करें।", "PC3 से PC4 के लिए Simple PDU जोड़ें।", "बटन दो बार दबाएँ। लिफ़ाफ़ा सिर्फ़ PC4 के पास है।"], why: "Switch जानता है कि PC4 किस पोर्ट पर है, इसलिए PC5 संदेश देख ही नहीं पाता। यह तेज़ भी है और ज़्यादा निजी भी।", say: ["PC4 के लिए संदेश।", "यह सिर्फ़ PC4 को।", "PC3 के लिए मेरा जवाब।", "यह सिर्फ़ PC3 को।"] },
        { t: "Switch की याददाश्त देखें", do: ["Realtime पर क्लिक करें, फिर Switch0 खोलें और CLI टैब चुनें।", "Enter दबाएँ, enable लिखें और Enter दबाएँ।", "नीचे दी गई कमांड लिखें।"], why: "यह switch की सूची है: कौन-सा MAC पता किस पोर्ट पर है। Hub के पास ऐसी कोई सूची नहीं होती।" },
        { t: "काम सेव करें", do: ["Switch की विंडो बंद करें।", "Save आइकन पर क्लिक करें या Ctrl+S दबाएँ।"], why: "आप हमारी पूरी फ़ाइल डाउनलोड करके मिला भी सकते हैं।" }
      ],
      fix: [["Switch की लाइट नारंगी ही रहती है", "30 सेकंड रुकें या Fast Forward Time पर क्लिक करें। Switch के लिए यह सामान्य है।"], ["पहली बार switch भी सबको भेजता है", "उसने अभी पते नहीं सीखे हैं। PC के बीच एक बार ping करें, फिर दोबारा देखें।"], ["सूची ख़ाली है", "कुछ मिनट चुप रहने वाले डिवाइस को switch भूल जाता है। एक ping भेजें और कमांड फिर लिखें।"]],
      quiz: ["Hub में चौथा PC जोड़ें। अगर PC0, PC1 को संदेश भेजे, तो कितने PC को नक़ल मिलेगी?", "तीन को: PC1, PC2 और नया PC। PC1 उसे रखता है और बाक़ी दो छोड़ देते हैं।"],
      test: [
        { q: "Hub संदेश के साथ क्या करता है?", o: ["बाक़ी सभी पोर्ट पर नक़ल भेजता है", "एक पोर्ट पर भेजता है", "सँभालकर रखता है"], w: "Hub पता नहीं पढ़ सकता, इसलिए बाक़ी हर पोर्ट पर नक़ल भेज देता है।" },
        { q: "Switch पोर्ट चुनने के लिए क्या पढ़ता है?", o: ["PC का नाम", "MAC पता", "केबल का रंग"], w: "Switch अपनी सूची में MAC पता ढूँढता है।" },
        { q: "PC को switch से कौन-सी केबल जोड़ती है?", o: ["Cross-over", "Console", "Straight-through"], w: "PC और switch अलग तरह के डिवाइस हैं, इसलिए straight-through केबल लगती है।" },
        { q: "PC2 को ऐसा संदेश मिला जो उसका नहीं है। वह क्या करता है?", o: ["छोड़ देता है", "जवाब देता है", "वापस भेजता है"], w: "पता उसका नहीं है, इसलिए PC2 संदेश फेंक देता है।" },
        { q: "शुरू में switch की लाइट नारंगी क्यों होती है?", o: ["केबल टूटी है", "Switch घेरे की जाँच कर रहा है", "पता नहीं दिया है"], w: "Switch क़रीब 30 सेकंड तक घेरे की जाँच करता है, फिर लाइट हरी हो जाती है।" }
      ],
      ask: [
        ["Hub और switch में क्या फ़र्क़ है?", "Hub layer 1 पर काम करता है और हर सिग्नल सभी पोर्ट पर भेजता है। Switch layer 2 पर काम करता है, MAC पता पढ़ता है और हर frame सिर्फ़ सही पोर्ट पर भेजता है।"],
        ["Collision domain क्या है?", "नेटवर्क का वह हिस्सा जहाँ एक साथ भेजने वाले दो डिवाइस एक-दूसरे के संदेश बिगाड़ देते हैं। Hub के सभी पोर्ट का एक ही होता है। Switch में हर पोर्ट का अपना होता है।"],
        ["Switch MAC पते कैसे सीखता है?", "वह आने वाले हर frame का source MAC पता पढ़ता है और पोर्ट नंबर के साथ अपनी MAC address table में लिख लेता है।"],
        ["Switch को destination MAC पता न हो तो वह क्या करता है?", "वह frame को उसी VLAN के बाक़ी सभी पोर्ट पर भेज देता है। इसे flooding कहते हैं। जवाब आने पर वह सही पोर्ट सीख लेता है।"],
        ["अब hub क्यों इस्तेमाल नहीं होते?", "वे bandwidth बर्बाद करते हैं, collision कराते हैं और हर डिवाइस को सारा traffic दिखाते हैं। Switch तेज़, सुरक्षित और अब सस्ते हैं।"]
      ]
    },
    bn: {
      title: "Hub আর switch-এর পার্থক্য", goal: "তিনটি PC hub দিয়ে আর তিনটি PC switch দিয়ে জুড়ুন, তারপর দেখুন কে কীভাবে বার্তা পাঠায়।",
      example: "Hub হলো এমন কেউ, যে আপনার চিঠি পুরো ঘরে জোরে পড়ে শোনায়। Switch হলো ডাকপিয়ন, যে নাম পড়ে শুধু সেই মানুষটিকেই চিঠি দেয়।", need: "একটি hub, একটি 2960 switch, ছয়টি PC এবং Copper Straight-Through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কেবল শুধু দুটি কম্পিউটার জোড়ে। PC-তে একটিই নেটওয়ার্ক সকেট থাকে, তাই তৃতীয় PC-র জায়গা নেই। মাঝখানে অনেক সকেটের একটি বাক্স দরকার।", w: ["একটি কেবল, দুটি PC", "আমি কোথায় জুড়ব?"] },
        { t: "যে সবাইকে বলে দেয়", say: "ভাবুন, একজন সহকারী নাম পড়তে পারে না। সে প্রতিটি চিঠির নকল করে সব বাড়িতে দিয়ে দেয়। ঠিক বাড়িটি চিঠি পায়, কিন্তু বাকিরাও পায়।", w: ["সহকারী", "বাড়ি ১", "বাড়ি ২", "বাড়ি ৩", "বাড়ি ২-এর জন্য!", "সবাই নকল পেল"] },
        { t: "যে নাম পড়ে", say: "এবার একজন ভালো ডাকপিয়নের কথা ভাবুন। কে কোথায় থাকে তা সে মনে রাখে। সে নাম পড়ে আর শুধু সেই বাড়িতেই চিঠি দেয়।", w: ["ডাকপিয়ন", "বাড়ি ১", "বাড়ি ২", "বাড়ি ৩", "বাড়ি ২-এর জন্য!", "শুধু বাড়ি ২ পেল"] },
        { t: "Hub সব পোর্টে নকল পাঠায়", say: "এবার প্রযুক্তির দিক। Hub হলো সেই সহকারী। সে কোনো ঠিকানা দেখে না। এক পোর্ট দিয়ে যা আসে, তা বাকি সব পোর্ট দিয়ে পাঠিয়ে দেয়।", w: ["আমার জন্য নয়", "PC1 আর PC2 দুজনেই পেল"] },
        { t: "Switch শেখে কে কোথায় আছে", say: "Switch হলো সেই ডাকপিয়ন। সে MAC ঠিকানা পড়ে, যা নেটওয়ার্ক কার্ডের নম্বর, আর লিখে রাখে সেটি কোন পোর্ট দিয়ে এল। এরপর প্রতিটি বার্তা শুধু একটি পোর্টেই যায়।", w: ["পোর্ট ১ = PC3", "পোর্ট ২ = PC4", "পোর্ট ৩ = PC5", "শুধু PC4 পেল"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা Packet Tracer-এ দুটিকে পাশাপাশি বানাব আর বার্তাগুলোর চলা দেখব।", w: ["একটি hub ও একটি switch রাখুন", "দুটিতেই তিনটি করে PC জুড়ুন", "প্রতিটি PC-কে ঠিকানা দিন", "দেখুন বার্তা কোথায় যায়"] }
      ],
      steps: [
        { t: "Hub খুঁজুন", do: ["নিচে বাঁ দিকের প্রথম আইকন Network Devices-এ ক্লিক করুন।", "তার নিচের সারিতে Hubs-এ ক্লিক করুন।", "তালিকার প্রথম hub-টি হলো PT-Hub।"], why: "Hub ও switch ডিভাইস জোড়ে, তাই এগুলো Network Devices-এ থাকে।" },
        { t: "Hub ও switch রাখুন", do: ["PT-Hub-এ ক্লিক করে সাদা জায়গার বাঁ দিকে ক্লিক করুন।", "Switches-এ ক্লিক করুন, তারপর 2960-তে।", "সাদা জায়গার ডান দিকে ক্লিক করুন।"], why: "দুটি ছোট নেটওয়ার্ক পাশাপাশি থাকলে তুলনা করা সহজ।" },
        { t: "ছয়টি PC যোগ করুন", do: ["End Devices-এ ক্লিক করুন, তারপর PC-তে।", "PC0, PC1 আর PC2 hub-এর নিচে রাখুন।", "PC3, PC4 আর PC5 switch-এর নিচে রাখুন।"], why: "প্রতি পাশে তিনটি PC দরকার। দুটি কথা বলে, আর তৃতীয়টি দেখায় আর কে শুনল।" },
        { t: "কেবল বাছুন", do: ["কমলা বিদ্যুৎ চিহ্নের আইকনে (Connections) ক্লিক করুন।", "কালো সোজা দাগে ক্লিক করুন। এটিই Copper Straight-Through।", "তার ওপর লাল চিহ্ন আসে। মানে সেটি বাছা হয়েছে।"], why: "PC আর hub, কিংবা PC আর switch, আলাদা ধরনের ডিভাইস। এদের মধ্যে straight-through কেবল লাগে।" },
        { t: "PC0 থেকে শুরু করুন", do: ["PC0-তে ক্লিক করুন।", "FastEthernet0 বাছুন।"], why: "এটি PC-র একমাত্র নেটওয়ার্ক সকেট।" },
        { t: "Hub-এ শেষ করুন", do: ["Hub0-তে ক্লিক করুন।", "FastEthernet0 বাছুন।"], why: "এই hub-এ ছয়টি পোর্ট আছে। যেকোনো খালি পোর্ট চলবে।" },
        { t: "বাকি PC জুড়ুন", do: ["একইভাবে PC1 আর PC2 hub-এ জুড়ুন।", "PC3, PC4 আর PC5 switch-এ জুড়ুন।", "Switch-এর পাশের আলো দেখুন। সেগুলো কমলা।"], why: "Switch আগে দেখে নেয় কেবল দিয়ে কোনো বৃত্ত তৈরি হয়েছে কি না। এতে প্রায় ৩০ সেকেন্ড লাগে। Hub এটি দেখে না, তাই তার আলো সঙ্গে সঙ্গে সবুজ হয়।" },
        { t: "সবুজ আলোর অপেক্ষা করুন", do: ["প্রায় ৩০ সেকেন্ড অপেক্ষা করুন, বা Fast Forward Time-এ ক্লিক করুন।", "সব আলো সবুজ হয়ে যায়।"], why: "Fast Forward অপেক্ষার সময় বাঁচায়। সবুজ মানে পোর্ট বার্তা পাঠাতে তৈরি।" },
        { t: "PC0-কে ঠিকানা দিন", do: ["PC0 খুলুন, তারপর Desktop, তারপর IP Configuration।", "192.168.1.1 লিখে Tab চাপুন।", "উইন্ডো বন্ধ করুন।"], why: "Hub-এর পাশের রাস্তা হলো 192.168.1" },
        { t: "বাকিদের ঠিকানা দিন", do: ["PC1-কে 192.168.1.2 আর PC2-কে 192.168.1.3 দিন", "PC3-কে 192.168.2.1 দিন", "PC4-কে 192.168.2.2 আর PC5-কে 192.168.2.3 দিন"], why: "Switch-এর পাশের রাস্তা আলাদা, 192.168.2। দুই পাশ দুটি আলাদা নেটওয়ার্ক।" },
        { t: "Hub দিয়ে ping", do: ["PC0 খুলুন, তারপর Desktop, তারপর Command Prompt।", "নিচের কমান্ডটি লিখুন।"], why: "চারটি গেল, চারটিই ফিরল। Hub কাজ করছে। কিন্তু বার্তাটি আর কে পেল, এই উইন্ডো তা দেখায় না।" },
        { t: "Switch দিয়ে ping", do: ["PC3-তে Command Prompt খুলুন।", "নিচের কমান্ডটি লিখুন।"], why: "ফল একই রকম দেখায়। পার্থক্য দেখতে হলে বার্তার চলা দেখতে হবে।" },
        { t: "Simulation মোড খুলুন", do: ["নিচে ডান দিকে Simulation-এ ক্লিক করুন।", "Show All/None-এ একবার ক্লিক করুন, যাতে কিছুই বাছা না থাকে।"], why: "Simulation মোডে ঘড়ি থেমে যায়। আপনি প্রতিটি বার্তা এক ধাপ করে এগিয়ে নেন।" },
        { t: "শুধু ping-এর বার্তা দেখান", do: ["Edit Filters-এ ক্লিক করুন।", "ICMP-তে টিক দিন।", "ছোট উইন্ডোটি বন্ধ করুন।"], why: "Ping চলে ICMP-র ভেতরে। বাকি সব লুকালে স্ক্রিন পরিষ্কার থাকে।" },
        { t: "Hub-এর পাশে বার্তা পাঠান", do: ["ওপরের বন্ধ খামের আইকন Add Simple PDU-তে ক্লিক করুন।", "PC0-তে ক্লিক করুন, তারপর PC1-এ।", "PC0-তে একটি খাম দেখা যাবে।"], why: "Simple PDU হলো একটি তৈরি করা ping বার্তা।" },
        { t: "Hub সবাইকে বলে দেয়", do: ["Capture then Forward বোতামটি দুবার চাপুন।", "PC1 আর PC2 দেখুন। দুটিতেই খাম আছে।"], why: "বার্তাটি শুধু PC1-এর জন্য ছিল, কিন্তু hub তার নকল PC2-কেও দিল। এতে নেটওয়ার্ক অকারণে ভরে যায়, আর অন্য PC সেটি দেখতে পারে।", say: ["PC1-এর জন্য বার্তা।", "আমি সবাইকে নকল দিই।"] },
        { t: "PC2 সেটি ফেলে দেয়", do: ["একই বোতাম আরও দুবার চাপুন।", "উত্তরটিও PC0 আর PC2 দুজনের কাছেই যায়।", "PC2-তে একটি ক্রস দেখা যায়।"], why: "PC2 দেখে ঠিকানাটি তার নয়, তাই বার্তাটি ফেলে দেয়। PC0 যে উত্তরের অপেক্ষায় ছিল, তা পেয়ে যায়।", say: ["PC0-র জন্য আমার উত্তর।", "এটির নকলও সবাইকে।"] },
        { t: "Switch শুধু একজনকে বলে", do: ["পুরোনো বার্তা সরাতে Scenario 0-র নিচে Delete-এ ক্লিক করুন।", "PC3 থেকে PC4-এ একটি Simple PDU যোগ করুন।", "বোতামটি দুবার চাপুন। খাম শুধু PC4-এ আছে।"], why: "PC4 কোন পোর্টে আছে switch তা জানে, তাই PC5 বার্তাটি দেখতেই পায় না। এটি দ্রুত, আর গোপনীয়তাও বেশি।", say: ["PC4-এর জন্য বার্তা।", "এটি শুধু PC4-কে।", "PC3-এর জন্য আমার উত্তর।", "এটি শুধু PC3-কে।"] },
        { t: "Switch-এর স্মৃতি দেখুন", do: ["Realtime-এ ক্লিক করুন, তারপর Switch0 খুলে CLI ট্যাবে যান।", "Enter চাপুন, enable লিখে আবার Enter চাপুন।", "নিচের কমান্ডটি লিখুন।"], why: "এটি switch-এর তালিকা: কোন MAC ঠিকানা কোন পোর্টে আছে। Hub-এর এমন কোনো তালিকা নেই।" },
        { t: "কাজ সেভ করুন", do: ["Switch-এর উইন্ডো বন্ধ করুন।", "Save আইকনে ক্লিক করুন বা Ctrl+S চাপুন।"], why: "আমাদের তৈরি ফাইলটি ডাউনলোড করে মিলিয়েও দেখতে পারেন।" }
      ],
      fix: [["Switch-এর আলো কমলাই থাকে", "৩০ সেকেন্ড অপেক্ষা করুন বা Fast Forward Time-এ ক্লিক করুন। Switch-এর জন্য এটি স্বাভাবিক।"], ["প্রথমবার switch-ও সবাইকে পাঠায়", "সে এখনও ঠিকানা শেখেনি। PC দুটির মধ্যে একবার ping করে আবার দেখুন।"], ["তালিকা খালি", "কয়েক মিনিট চুপ থাকা ডিভাইসকে switch ভুলে যায়। একটি ping পাঠিয়ে কমান্ডটি আবার লিখুন।"]],
      quiz: ["Hub-এ চতুর্থ একটি PC যোগ করুন। PC0 যদি PC1-কে বার্তা পাঠায়, কটি PC নকল পাবে?", "তিনটি: PC1, PC2 আর নতুন PC। PC1 সেটি রাখে, বাকি দুটি ফেলে দেয়।"],
      test: [
        { q: "Hub বার্তা নিয়ে কী করে?", o: ["বাকি সব পোর্টে নকল পাঠায়", "একটি পোর্টে পাঠায়", "জমিয়ে রাখে"], w: "Hub ঠিকানা পড়তে পারে না, তাই বাকি সব পোর্টে নকল পাঠিয়ে দেয়।" },
        { q: "পোর্ট বাছতে switch কী পড়ে?", o: ["PC-র নাম", "MAC ঠিকানা", "কেবলের রং"], w: "Switch তার তালিকায় MAC ঠিকানা খোঁজে।" },
        { q: "PC আর switch জুড়তে কোন কেবল লাগে?", o: ["Cross-over", "Console", "Straight-through"], w: "PC আর switch আলাদা ধরনের ডিভাইস, তাই straight-through কেবল লাগে।" },
        { q: "PC2 এমন একটি বার্তা পেল যা তার নয়। সে কী করে?", o: ["ফেলে দেয়", "উত্তর দেয়", "ফেরত পাঠায়"], w: "ঠিকানাটি তার নয়, তাই PC2 বার্তাটি ফেলে দেয়।" },
        { q: "শুরুতে switch-এর আলো কমলা কেন?", o: ["কেবল ভাঙা", "Switch বৃত্ত আছে কি না দেখছে", "ঠিকানা নেই"], w: "Switch প্রায় ৩০ সেকেন্ড ধরে বৃত্ত খোঁজে, তারপর আলো সবুজ হয়।" }
      ],
      ask: [
        ["Hub আর switch-এর পার্থক্য কী?", "Hub layer 1-এ কাজ করে এবং প্রতিটি সংকেত সব পোর্টে পাঠায়। Switch layer 2-তে কাজ করে, MAC ঠিকানা পড়ে এবং প্রতিটি frame শুধু ঠিক পোর্টে পাঠায়।"],
        ["Collision domain কী?", "নেটওয়ার্কের যে অংশে একসঙ্গে পাঠালে দুটি ডিভাইসের বার্তা নষ্ট হয়। Hub-এর সব পোর্টের একটিই থাকে। Switch-এর প্রতিটি পোর্টের নিজের থাকে।"],
        ["Switch কীভাবে MAC ঠিকানা শেখে?", "আসা প্রতিটি frame-এর source MAC ঠিকানা পড়ে পোর্ট নম্বরসহ নিজের MAC address table-এ লিখে রাখে।"],
        ["Destination MAC জানা না থাকলে switch কী করে?", "একই VLAN-এর বাকি সব পোর্টে frame পাঠিয়ে দেয়। একে flooding বলে। উত্তর এলে সে ঠিক পোর্টটি শিখে নেয়।"],
        ["এখন hub ব্যবহার হয় না কেন?", "Hub bandwidth নষ্ট করে, collision ঘটায় আর সব ডিভাইসকে সব traffic দেখায়। Switch দ্রুত, নিরাপদ এবং এখন সস্তা।"]
      ]
    }
  };
}
