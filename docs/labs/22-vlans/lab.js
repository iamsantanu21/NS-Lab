{
  const D = ["Switch0", "Switch1", "PC0", "PC1", "PC2", "PC3"], IP = ["PC0.ip", "PC1.ip", "PC2.ip", "PC3.ip"], FULL = [...D, "link", ...IP];
  const M0 = "00D0.FFD4.0303", M1 = "00E0.8F8D.2BE8", M2 = "000A.4190.DC5B", A = "192.168.1.1", B = "192.168.1.2", C = "192.168.1.3";
  window.LAB = {
    title: "VLANs and trunking",
    goal: "Divide two switches into two separate networks, and let both travel over one cable.",
    example: "One office floor has a sales team and an office team. They share the building, but each team has its own room with a door.",
    need: "2 switches (2960), 4 PCs",
    file: "22-vlans.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Switch1: { x: 460, y: 104, kind: "switch" },
      PC0: { x: 100, y: 186, ip: A, mac: M0 }, PC1: { x: 250, y: 186, ip: B, mac: M1 },
      PC2: { x: 390, y: 186, ip: C, mac: M2 }, PC3: { x: 540, y: 186, ip: "192.168.1.4", mac: "000A.4140.E692" }
    },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["PC2", "Switch1"], ["PC3", "Switch1"], ["Switch0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "In a small company, all computers are on the same switch. So a visitor in the office can reach the computers of the sales team. And when one PC calls everybody, all PCs must listen. We want to keep the teams apart. But we do not want to buy a new switch for each team.", w: ["Hello, everybody!", "Everyone hears everything"],
        draw: [{ k: "sw", x: 320, y: 110, t: "Switch0", at: .3 }, { k: "pc", x: 130, y: 240, t: "PC0", at: .6 }, { k: "pc", x: 320, y: 240, t: "PC1", at: .8 }, { k: "pc", x: 510, y: 240, t: "PC2", at: 1 }, { k: "say", x: 130, y: 165, t: 0, at: 7 }, { k: "text", x: 320, y: 345, t: 1, at: 10 }] },
      { t: "Rooms in one building", say: "Think of one floor in an office building. There is a sales room and an office room. Both are in the same building, but there is a wall between them. When somebody speaks loudly in the sales room, only the sales team hears it.", w: ["Sales room", "Office room", "Only we hear this"],
        draw: [{ k: "win", x: 175, y: 190, w: 250, h: 190, t: 0, at: .5 }, { k: "win", x: 465, y: 190, w: 250, h: 190, t: 1, at: 2 }, { k: "text", x: 175, y: 200, t: 2, at: 11 }] },
      { t: "What is a VLAN?", say: "A VLAN is such a room inside a switch. V LAN means virtual LAN. Each room has a number. We tell the switch: this port belongs to VLAN 10, that port belongs to VLAN 20. Then the switch never sends a message from one VLAN to the other.", w: ["VLAN 10: SALES", "VLAN 20: OFFICE", "From 10 to 20"],
        draw: [{ k: "sw", x: 320, y: 75, t: "Switch0", at: .3 }, { k: "row", x: 190, y: 160, t: 0, at: 8 }, { k: "row", x: 190, y: 235, t: 1, at: 10 }, { k: "row", x: 190, y: 310, no: true, t: 2, at: 13 }] },
      { t: "One cable for all: the trunk", say: "Now we have two switches, and both teams sit at both switches. Do we need one cable per VLAN? No. We use one cable for all VLANs, a trunk. The first switch puts a small label on each message: this is for VLAN 10. The second switch reads the label, takes it off, and knows the right room.", w: ["VLAN 10", "trunk"],
        draw: [{ k: "sw", x: 120, y: 190, t: "Switch0", at: .3 }, { k: "sw", x: 520, y: 190, t: "Switch1", at: .5 }, { k: "line", x: 185, y: 190, x2: 455, y2: 190, at: 1 }, { k: "text", x: 320, y: 230, t: 1, at: 7 }, { k: "go", x: 190, y: 165, x2: 450, y2: 165, icon: "letter", at: 9 }, { k: "text", x: 320, y: 130, t: 0, at: 10 }] },
      { t: "Two kinds of ports", say: "So a switch port can work in two ways. An access port belongs to one VLAN, and a PC sits there. The PC knows nothing about VLANs. A trunk port carries many VLANs, and another switch sits there.", w: ["Access: one VLAN, for a PC", "Trunk: many VLANs, for a switch"],
        draw: [{ k: "row", x: 120, y: 150, t: 0, at: 3 }, { k: "row", x: 120, y: 240, t: 1, at: 9 }] },
      { t: "Our plan", say: "First everybody can talk to everybody. Then we make two VLANs, put the ports in them, and join the switches with a trunk.", w: ["All PCs in one network", "Make VLAN 10 and VLAN 20", "Put each port in a VLAN", "Trunk between the switches"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the devices", img: "01-placed", hi: [15, 240, 360, 245], show: D, do: ["Place two 2960 switches.", "Place four PCs below them."], why: "Two PCs for each switch. Later, PC0 and PC2 are the sales team, PC1 and PC3 the office team." },
      { t: "Connect the cables", img: "02-cables", hi: [15, 240, 360, 245], show: [...D, "link"], do: ["Use Copper Straight-Through: PC0 to Fa0/1 and PC1 to Fa0/2 of Switch0.", "PC2 to Fa0/1 and PC3 to Fa0/2 of Switch1.", "Use Copper Cross-Over: Gig0/1 of Switch0 to Gig0/1 of Switch1."], why: "Look at the port numbers carefully. The VLAN belongs to the port, not to the PC. Orange lights turn green after some seconds." },
      { t: "Give the addresses", img: "03-address", hi: [418, 200, 650, 50], show: [...D, "link", ...IP], do: ["PC0, Desktop, IP Configuration: 192.168.1.1, and press Tab.", "In the same way: PC1 192.168.1.2, PC2 192.168.1.3, PC3 192.168.1.4."], why: "All four PCs are in the same network. So the addresses alone do not separate them." },
      { t: "Everybody reaches everybody", img: "04-ping-all", hi: [418, 152, 414, 389], show: FULL, do: ["Open the Command Prompt of PC0.", "Ping PC1 and PC2."], cmd: "ping 192.168.1.2\nping 192.168.1.3", why: "Both answer. At the start, all ports of a switch are in VLAN 1, one big room.",
        flow: [["PC0", "Switch0", "ICMP", "PC1, are you there?", "req", ["PC0", "PC1"], [M0, M1, 128, A, B]], ["Switch0", "PC1", "ICMP", "Same room. Here it is.", "req", ["PC0", "PC1"], [M0, M1, 128, A, B]]] },
      { t: "Make the two VLANs", img: "05-vlans", hi: [416, 497, 444, 139], show: FULL, do: ["Open the CLI of Switch0.", "Type the commands."], cmd: "enable\nconfigure terminal\nvlan 10\nname SALES\nvlan 20\nname OFFICE\nexit", why: "The number is what counts. The name is only for people. The rooms exist now, but they are empty." },
      { t: "Put the ports in the VLANs", img: "06-ports", hi: [416, 470, 444, 113], show: FULL, do: ["Type the commands."], cmd: "interface fa0/1\nswitchport mode access\nswitchport access vlan 10\ninterface fa0/2\nswitchport mode access\nswitchport access vlan 20\nend", why: "Mode access means: a PC sits here, one VLAN only. The lights turn orange for a short time, because the switch checks the port again." },
      { t: "Read the VLAN table", img: "07-table", hi: [416, 386, 570, 181], show: FULL, do: ["Type the command."], cmd: "show vlan brief", why: "Fa0/1 is in SALES and Fa0/2 is in OFFICE. All other ports are still in VLAN 1, default." },
      { t: "The same on Switch1", img: "08-switch1", hi: [416, 372, 444, 211], show: FULL, do: ["Open the CLI of Switch1.", "Type the same commands."], cmd: "enable\nconfigure terminal\nvlan 10\nname SALES\nvlan 20\nname OFFICE\ninterface fa0/1\nswitchport mode access\nswitchport access vlan 10\ninterface fa0/2\nswitchport mode access\nswitchport access vlan 20\nend", why: "Each switch has its own VLAN table. Switch1 does not know what we typed on Switch0." },
      { t: "The same VLAN, but no answer", img: "09-no-answer", hi: [418, 486, 424, 167], show: FULL, do: ["Wait until all lights are green.", "Ping PC2 from PC0."], cmd: "ping 192.168.1.3", why: "PC0 and PC2 are both in VLAN 10, but there is no answer. The cable between the switches belongs only to VLAN 1. Messages of VLAN 10 may not use it.",
        flow: [["PC0", "Switch0", "ICMP", "PC2, are you there? I may not use the cable to Switch1.", "req", ["PC0", "PC2"], [M0, M2, 128, A, C]]] },
      { t: "Make the trunk", img: "10-trunk", hi: [416, 426, 644, 179], show: FULL, do: ["Type the commands on Switch0.", "Type the same commands on Switch1."], cmd: "configure terminal\ninterface gig0/1\nswitchport mode trunk\nend\nwrite memory", why: "Now this cable carries all VLANs. The port goes down and up again. This is normal. write memory saves the settings." },
      { t: "Check the trunk", img: "11-trunk-table", hi: [416, 428, 484, 179], show: FULL, do: ["Type the command.", "If the last line says none, wait half a minute and type it again."], cmd: "show interfaces trunk", why: "Gig0/1 is trunking with 802.1q, the name of the label. The last line shows that VLANs 1, 10 and 20 go through." },
      { t: "Test: one yes, one no", img: "12-ping", hi: [418, 291, 424, 362], show: FULL, do: ["Ping PC2 from PC0.", "Then ping PC1."], cmd: "ping 192.168.1.3\nping 192.168.1.2", why: "PC2 answers, although it is on the other switch. PC1 does not answer, although it is on the same switch. So the VLAN decides, not the place.",
        flow: [["PC0", "Switch0", "ICMP", "PC2, are you there?", "req", ["PC0", "PC2"], [M0, M2, 128, A, C]], ["Switch0", "Switch1", "ICMP", "I put on the label: VLAN 10.", "req", ["PC0", "PC2"], [M0, M2, 128, A, C, 10]], ["Switch1", "PC2", "ICMP", "VLAN 10. I take off the label and give it to PC2.", "req", ["PC0", "PC2"], [M0, M2, 128, A, C]]] },
      { t: "See the label", img: "13-tag", hi: [412, 188, 542, 161], show: FULL, do: ["Click Simulation. Show only ICMP.", "Send a simple PDU from PC0 to PC2.", "Click the arrow two times, then the envelope at Switch1."], why: "On the left, the message comes in with a Dot1q header. This is the label. On the right, it goes out with a normal Ethernet header. PC2 never sees the label." },
      { t: "Look inside the label", img: "14-inside", hi: [430, 172, 424, 157], show: FULL, do: ["Open the tab Inbound PDU Details."], why: "The title is Ethernet 802.1q. TPID says: a label follows. TCI holds the VLAN number. The label is only four bytes long." }
    ],
    fix: [["Two PCs in the same VLAN do not reach each other over two switches", "Type show interfaces trunk on both switches. If the list is empty, type switchport mode trunk on the port between them."], ["A PC reaches nobody", "Its port is in the wrong VLAN. Look at show vlan brief and compare the port with your cable."], ["After a VLAN is deleted, the light of a port is not green", "The port still belongs to the deleted VLAN. Make the VLAN again, or put the port in another one."]],
    quiz: ["Add a fifth PC with the address 192.168.1.5 to Switch1 on port Fa0/3. It belongs to the office team. What do you type, and which PCs can it reach?", "interface fa0/3, switchport mode access, switchport access vlan 20. It reaches PC1 and PC3, but not PC0 and PC2."],
    test: [
      { q: "What does a VLAN do?", o: ["It makes the internet faster", "It divides a switch into separate networks", "It gives addresses to PCs"], a: 1, w: "Like rooms with walls in one building." },
      { q: "In which VLAN are all ports at the start?", o: ["VLAN 1", "VLAN 10", "VLAN 100"], a: 0, w: "It is called default." },
      { q: "Which port type is right for a PC?", o: ["Trunk", "Console", "Access"], a: 2, w: "An access port belongs to one VLAN." },
      { q: "What does a trunk do?", o: ["It carries many VLANs over one cable", "It deletes VLANs", "It gives power to a PC"], a: 0, w: "The label 802.1Q shows the VLAN of each message." },
      { q: "PC0 is in VLAN 10 and PC1 in VLAN 20, on the same switch. Does a ping work?", o: ["Yes, always", "Only with a longer cable", "No, they need a router between them"], a: 2, w: "A switch alone never joins two VLANs." }
    ],
    ask: [
      ["What is a VLAN and why do we use it?", "A virtual LAN: a separate network inside a switch. It gives more security, fewer broadcasts, and groups people by team and not by place."],
      ["What is the difference between an access port and a trunk port?", "An access port belongs to one VLAN and sends without a tag, for example to a PC. A trunk port carries many VLANs and tags the frames with 802.1Q."],
      ["What is the native VLAN?", "The VLAN whose frames go over a trunk without a tag. On Cisco switches it is VLAN 1 at the start. It must be the same on both sides."],
      ["How big is the 802.1Q tag, and what is in it?", "Four bytes: the TPID 0x8100, the priority, and the VLAN number with 12 bits. So 4094 VLANs can be used."],
      ["How can two VLANs talk to each other?", "With a router or a layer 3 switch. Each VLAN then gets its own IP network and its own gateway."]
    ],
    hi: {
      title: "VLAN और trunk", goal: "दो switch को दो अलग नेटवर्क में बाँटें, और दोनों को एक ही केबल से भेजें।",
      example: "ऑफ़िस की एक मंज़िल पर sales टीम और office टीम है। इमारत एक है, पर हर टीम का अपना कमरा और दरवाज़ा है।", need: "2 switch (2960), 4 PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "छोटी कंपनी में सारे कंप्यूटर एक ही switch पर होते हैं। इसलिए ऑफ़िस में आया मेहमान भी sales टीम के कंप्यूटर तक पहुँच सकता है। और जब एक PC सबको पुकारता है, तो सारे PC को सुनना पड़ता है। हम टीमों को अलग रखना चाहते हैं। पर हर टीम के लिए नया switch नहीं ख़रीदना चाहते।", w: ["सब लोग सुनो!", "सब कुछ सबको सुनाई देता है"] },
        { t: "एक इमारत के कमरे", say: "ऑफ़िस की एक मंज़िल सोचिए। वहाँ एक sales का कमरा है और एक office का कमरा। दोनों एक ही इमारत में हैं, पर बीच में दीवार है। Sales के कमरे में कोई ज़ोर से बोले, तो सिर्फ़ sales टीम सुनती है।", w: ["Sales का कमरा", "Office का कमरा", "सिर्फ़ हम सुनते हैं"] },
        { t: "VLAN क्या है?", say: "VLAN, switch के अंदर ऐसा ही एक कमरा है। इसका मतलब है virtual LAN। हर कमरे का एक नंबर होता है। हम switch को बताते हैं: यह पोर्ट VLAN 10 का है, वह पोर्ट VLAN 20 का। फिर switch एक VLAN का संदेश दूसरे में कभी नहीं भेजता।", w: ["VLAN 10: SALES", "VLAN 20: OFFICE", "10 से 20 में"] },
        { t: "सबके लिए एक केबल: trunk", say: "अब हमारे पास दो switch हैं, और दोनों टीमें दोनों switch पर बैठी हैं। क्या हर VLAN के लिए अलग केबल चाहिए? नहीं। हम सारे VLAN के लिए एक केबल लेते हैं, उसे trunk कहते हैं। पहला switch हर संदेश पर एक छोटा लेबल लगाता है: यह VLAN 10 का है। दूसरा switch लेबल पढ़ता है, उसे हटाता है, और सही कमरा जान लेता है।", w: ["VLAN 10", "trunk"] },
        { t: "दो तरह के पोर्ट", say: "यानी switch का पोर्ट दो तरह से काम करता है। Access पोर्ट एक ही VLAN का होता है, और वहाँ PC लगता है। PC को VLAN के बारे में कुछ पता नहीं होता। Trunk पोर्ट कई VLAN ले जाता है, और वहाँ दूसरा switch लगता है।", w: ["Access: एक VLAN, PC के लिए", "Trunk: कई VLAN, switch के लिए"] },
        { t: "हमारी योजना", say: "पहले सब एक-दूसरे से बात कर सकते हैं। फिर हम दो VLAN बनाएँगे, पोर्ट उनमें डालेंगे, और दोनों switch को trunk से जोड़ेंगे।", w: ["सारे PC एक नेटवर्क में", "VLAN 10 और VLAN 20 बनाएँ", "हर पोर्ट को VLAN में डालें", "दोनों switch के बीच trunk"] }
      ],
      steps: [
        { t: "डिवाइस रखें", do: ["दो 2960 switch रखें।", "उनके नीचे चार PC रखें।"], why: "हर switch के लिए दो PC। आगे PC0 और PC2 sales टीम होंगे, PC1 और PC3 office टीम।" },
        { t: "केबल जोड़ें", do: ["Copper Straight-Through से: PC0 को Switch0 के Fa0/1 में और PC1 को Fa0/2 में लगाएँ।", "PC2 को Switch1 के Fa0/1 में और PC3 को Fa0/2 में लगाएँ।", "Copper Cross-Over से: Switch0 का Gig0/1 और Switch1 का Gig0/1 जोड़ें।"], why: "पोर्ट के नंबर ध्यान से देखें। VLAN पोर्ट का होता है, PC का नहीं। नारंगी बत्ती कुछ सेकंड में हरी हो जाती है।" },
        { t: "पते दें", do: ["PC0, Desktop, IP Configuration: 192.168.1.1 लिखें और Tab दबाएँ।", "इसी तरह: PC1 में 192.168.1.2, PC2 में 192.168.1.3, PC3 में 192.168.1.4।"], why: "चारों PC एक ही नेटवर्क में हैं। यानी सिर्फ़ पते उन्हें अलग नहीं करते।" },
        { t: "सब एक-दूसरे तक पहुँचते हैं", do: ["PC0 का Command Prompt खोलें।", "PC1 और PC2 को ping करें।"], why: "दोनों जवाब देते हैं। शुरू में switch के सारे पोर्ट VLAN 1 में होते हैं, यानी एक बड़ा कमरा।", say: ["PC1, क्या आप वहाँ हैं?", "वही कमरा है। यह लीजिए।"] },
        { t: "दो VLAN बनाएँ", do: ["Switch0 का CLI खोलें।", "कमांड लिखें।"], why: "असली चीज़ नंबर है। नाम सिर्फ़ लोगों के लिए है। कमरे अब बन गए हैं, पर ख़ाली हैं।" },
        { t: "पोर्ट को VLAN में डालें", do: ["कमांड लिखें।"], why: "Mode access का मतलब है: यहाँ PC लगा है, सिर्फ़ एक VLAN। बत्ती थोड़ी देर नारंगी होती है, क्योंकि switch पोर्ट को फिर से जाँचता है।" },
        { t: "VLAN की सूची पढ़ें", do: ["कमांड लिखें।"], why: "Fa0/1 SALES में है और Fa0/2 OFFICE में। बाक़ी सारे पोर्ट अब भी VLAN 1 में हैं, यानी default।" },
        { t: "Switch1 पर भी यही करें", do: ["Switch1 का CLI खोलें।", "वही कमांड लिखें।"], why: "हर switch की अपनी VLAN सूची होती है। हमने Switch0 पर जो लिखा, वह Switch1 को पता नहीं।" },
        { t: "VLAN वही, फिर भी जवाब नहीं", do: ["सारी बत्तियाँ हरी होने तक रुकें।", "PC0 से PC2 को ping करें।"], why: "PC0 और PC2 दोनों VLAN 10 में हैं, फिर भी जवाब नहीं आता। दोनों switch के बीच की केबल सिर्फ़ VLAN 1 की है। VLAN 10 के संदेश उससे नहीं जा सकते।", say: ["PC2, क्या आप वहाँ हैं? मैं Switch1 वाली केबल से नहीं जा सकता।"] },
        { t: "Trunk बनाएँ", do: ["Switch0 पर कमांड लिखें।", "Switch1 पर भी वही कमांड लिखें।"], why: "अब यह केबल सारे VLAN ले जाती है। पोर्ट एक बार बंद होकर फिर चालू होता है। यह सामान्य है। write memory से settings सेव हो जाती हैं।" },
        { t: "Trunk जाँचें", do: ["कमांड लिखें।", "आख़िरी लाइन में none दिखे, तो आधा मिनट रुककर फिर लिखें।"], why: "Gig0/1 trunk बन गया है। 802.1q उस लेबल का नाम है। आख़िरी लाइन बताती है कि VLAN 1, 10 और 20 इससे जाते हैं।" },
        { t: "जाँच: एक हाँ, एक ना", do: ["PC0 से PC2 को ping करें।", "फिर PC1 को ping करें।"], why: "PC2 जवाब देता है, जबकि वह दूसरे switch पर है। PC1 जवाब नहीं देता, जबकि वह उसी switch पर है। यानी फ़ैसला VLAN करता है, जगह नहीं।", say: ["PC2, क्या आप वहाँ हैं?", "मैं लेबल लगाता हूँ: VLAN 10।", "VLAN 10। लेबल हटाकर PC2 को देता हूँ।"] },
        { t: "लेबल देखें", do: ["Simulation पर क्लिक करें। सिर्फ़ ICMP दिखाएँ।", "PC0 से PC2 को simple PDU भेजें।", "तीर पर दो बार क्लिक करें, फिर Switch1 के लिफ़ाफ़े पर।"], why: "बाईं ओर संदेश Dot1q header के साथ अंदर आता है। यही लेबल है। दाईं ओर वह सामान्य Ethernet header के साथ बाहर जाता है। PC2 को लेबल कभी नहीं दिखता।" },
        { t: "लेबल के अंदर देखें", do: ["Inbound PDU Details टैब खोलें।"], why: "ऊपर Ethernet 802.1q लिखा है। TPID कहता है: आगे लेबल है। TCI में VLAN का नंबर है। लेबल सिर्फ़ चार byte का है।" }
      ],
      fix: [["एक ही VLAN के दो PC, दो switch के पार एक-दूसरे तक नहीं पहुँचते", "दोनों switch पर show interfaces trunk लिखें। सूची ख़ाली हो, तो बीच वाले पोर्ट पर switchport mode trunk लिखें।"], ["एक PC किसी तक नहीं पहुँचता", "उसका पोर्ट ग़लत VLAN में है। show vlan brief देखें और पोर्ट को अपनी केबल से मिलाएँ।"], ["VLAN मिटाने के बाद पोर्ट की बत्ती हरी नहीं है", "पोर्ट अब भी मिटाए हुए VLAN का है। वह VLAN फिर बनाएँ, या पोर्ट को दूसरे VLAN में डालें।"]],
      quiz: ["Switch1 के Fa0/3 पर पता 192.168.1.5 वाला पाँचवाँ PC लगाएँ। वह office टीम का है। आप क्या लिखेंगे, और वह किन PC तक पहुँचेगा?", "interface fa0/3, switchport mode access, switchport access vlan 20। वह PC1 और PC3 तक पहुँचेगा, पर PC0 और PC2 तक नहीं।"],
      test: [
        { q: "VLAN क्या करता है?", o: ["Internet तेज़ करता है", "एक switch को अलग नेटवर्क में बाँटता है", "PC को पते देता है"], w: "जैसे एक इमारत में दीवार वाले कमरे।" },
        { q: "शुरू में सारे पोर्ट किस VLAN में होते हैं?", o: ["VLAN 1", "VLAN 10", "VLAN 100"], w: "उसका नाम default है।" },
        { q: "PC के लिए कौन-सा पोर्ट सही है?", o: ["Trunk", "Console", "Access"], w: "Access पोर्ट एक ही VLAN का होता है।" },
        { q: "Trunk क्या करता है?", o: ["एक केबल से कई VLAN ले जाता है", "VLAN मिटाता है", "PC को बिजली देता है"], w: "802.1Q लेबल बताता है कि संदेश किस VLAN का है।" },
        { q: "PC0 VLAN 10 में है और PC1 VLAN 20 में, switch एक ही है। क्या ping चलेगा?", o: ["हाँ, हमेशा", "सिर्फ़ लंबी केबल से", "नहीं, बीच में router चाहिए"], w: "अकेला switch दो VLAN को कभी नहीं जोड़ता।" }
      ],
      ask: [
        ["VLAN क्या है और क्यों इस्तेमाल करते हैं?", "Virtual LAN: switch के अंदर एक अलग नेटवर्क। इससे सुरक्षा बढ़ती है, broadcast कम होते हैं, और लोग जगह से नहीं, टीम से बँटते हैं।"],
        ["Access पोर्ट और trunk पोर्ट में क्या फ़र्क़ है?", "Access पोर्ट एक VLAN का होता है और बिना tag के भेजता है, जैसे PC को। Trunk पोर्ट कई VLAN ले जाता है और frame पर 802.1Q tag लगाता है।"],
        ["Native VLAN क्या है?", "वह VLAN जिसके frame trunk पर बिना tag के जाते हैं। Cisco switch में शुरू में यह VLAN 1 है। दोनों तरफ़ यह एक जैसा होना चाहिए।"],
        ["802.1Q tag कितना बड़ा है और उसमें क्या है?", "चार byte: TPID 0x8100, priority, और 12 bit का VLAN नंबर। इसलिए 4094 VLAN इस्तेमाल हो सकते हैं।"],
        ["दो VLAN आपस में कैसे बात कर सकते हैं?", "Router या layer 3 switch से। तब हर VLAN का अपना IP नेटवर्क और अपना gateway होता है।"]
      ]
    },
    bn: {
      title: "VLAN আর trunk", goal: "দুটি switch-কে দুটি আলাদা নেটওয়ার্কে ভাগ করুন, আর একটি কেবল দিয়েই দুটিকে পাঠান।",
      example: "অফিসের এক তলায় sales দল আর office দল আছে। বাড়ি একটাই, কিন্তু প্রতিটি দলের নিজের ঘর আর দরজা আছে।", need: "2টি switch (2960), 4টি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "ছোট কোম্পানিতে সব কম্পিউটার একই switch-এ থাকে। তাই অফিসে আসা অতিথিও sales দলের কম্পিউটারে পৌঁছে যেতে পারে। আর একটি PC সবাইকে ডাকলে সব PC-কে শুনতে হয়। আমরা দলগুলোকে আলাদা রাখতে চাই। কিন্তু প্রতিটি দলের জন্য নতুন switch কিনতে চাই না।", w: ["সবাই শোনো!", "সবাই সব শুনতে পায়"] },
        { t: "এক বাড়ির আলাদা ঘর", say: "অফিসের একটি তলার কথা ভাবুন। সেখানে একটি sales ঘর আর একটি office ঘর। দুটিই এক বাড়িতে, কিন্তু মাঝে দেয়াল আছে। Sales ঘরে কেউ জোরে কথা বললে শুধু sales দলই শোনে।", w: ["Sales ঘর", "Office ঘর", "শুধু আমরা শুনি"] },
        { t: "VLAN কী?", say: "VLAN হলো switch-এর ভেতরে এমনই একটি ঘর। এর মানে virtual LAN। প্রতিটি ঘরের একটি নম্বর আছে। আমরা switch-কে বলি: এই পোর্ট VLAN 10-এর, ওই পোর্ট VLAN 20-এর। তখন switch এক VLAN-এর বার্তা অন্যটিতে কখনও পাঠায় না।", w: ["VLAN 10: SALES", "VLAN 20: OFFICE", "10 থেকে 20-তে"] },
        { t: "সবার জন্য এক কেবল: trunk", say: "এখন আমাদের দুটি switch, আর দুই দলই দুটি switch-এ বসে। প্রতিটি VLAN-এর জন্য কি আলাদা কেবল লাগবে? না। সব VLAN-এর জন্য একটি কেবল, তাকে বলে trunk। প্রথম switch প্রতিটি বার্তায় ছোট একটি লেবেল লাগায়: এটি VLAN 10-এর। দ্বিতীয় switch লেবেল পড়ে, খুলে নেয়, আর ঠিক ঘরটি চিনে ফেলে।", w: ["VLAN 10", "trunk"] },
        { t: "দুই রকম পোর্ট", say: "মানে switch-এর পোর্ট দুভাবে কাজ করে। Access পোর্ট একটি VLAN-এর, সেখানে PC লাগে। PC VLAN-এর কথা কিছুই জানে না। Trunk পোর্ট অনেক VLAN নিয়ে যায়, সেখানে আরেকটি switch লাগে।", w: ["Access: এক VLAN, PC-র জন্য", "Trunk: অনেক VLAN, switch-এর জন্য"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে সবাই সবার সঙ্গে কথা বলতে পারে। তারপর দুটি VLAN বানাব, পোর্টগুলো তাতে রাখব, আর দুটি switch-কে trunk দিয়ে জুড়ব।", w: ["সব PC এক নেটওয়ার্কে", "VLAN 10 আর VLAN 20 বানান", "প্রতিটি পোর্ট VLAN-এ রাখুন", "দুই switch-এর মাঝে trunk"] }
      ],
      steps: [
        { t: "ডিভাইস রাখুন", do: ["দুটি 2960 switch রাখুন।", "তাদের নিচে চারটি PC রাখুন।"], why: "প্রতিটি switch-এর জন্য দুটি PC। পরে PC0 আর PC2 হবে sales দল, PC1 আর PC3 office দল।" },
        { t: "কেবল লাগান", do: ["Copper Straight-Through দিয়ে: PC0-কে Switch0-এর Fa0/1-এ আর PC1-কে Fa0/2-তে লাগান।", "PC2-কে Switch1-এর Fa0/1-এ আর PC3-কে Fa0/2-তে লাগান।", "Copper Cross-Over দিয়ে: Switch0-এর Gig0/1 আর Switch1-এর Gig0/1 জুড়ুন।"], why: "পোর্টের নম্বর ভালো করে দেখুন। VLAN পোর্টের হয়, PC-র নয়। কমলা আলো কয়েক সেকেন্ডে সবুজ হয়।" },
        { t: "ঠিকানা দিন", do: ["PC0, Desktop, IP Configuration: 192.168.1.1 লিখে Tab চাপুন।", "একইভাবে: PC1-এ 192.168.1.2, PC2-তে 192.168.1.3, PC3-তে 192.168.1.4।"], why: "চারটি PC একই নেটওয়ার্কে। মানে শুধু ঠিকানা তাদের আলাদা করে না।" },
        { t: "সবাই সবার কাছে পৌঁছায়", do: ["PC0-র Command Prompt খুলুন।", "PC1 আর PC2-কে ping করুন।"], why: "দুজনেই উত্তর দেয়। শুরুতে switch-এর সব পোর্ট VLAN 1-এ থাকে, মানে একটি বড় ঘর।", say: ["PC1, আপনি কি আছেন?", "একই ঘর। এই নিন।"] },
        { t: "দুটি VLAN বানান", do: ["Switch0-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "আসল হলো নম্বর। নাম শুধু মানুষের জন্য। ঘরগুলো এখন আছে, কিন্তু খালি।" },
        { t: "পোর্ট VLAN-এ রাখুন", do: ["কমান্ডগুলো লিখুন।"], why: "Mode access মানে: এখানে PC আছে, শুধু একটি VLAN। আলো একটু সময় কমলা হয়, কারণ switch পোর্টটি আবার পরীক্ষা করে।" },
        { t: "VLAN-এর তালিকা পড়ুন", do: ["কমান্ডটি লিখুন।"], why: "Fa0/1 আছে SALES-এ, Fa0/2 আছে OFFICE-এ। বাকি সব পোর্ট এখনও VLAN 1-এ, মানে default।" },
        { t: "Switch1-এও একই কাজ", do: ["Switch1-এর CLI খুলুন।", "একই কমান্ড লিখুন।"], why: "প্রতিটি switch-এর নিজের VLAN তালিকা আছে। Switch0-তে যা লিখেছি, Switch1 তা জানে না।" },
        { t: "একই VLAN, তবু উত্তর নেই", do: ["সব আলো সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।", "PC0 থেকে PC2-কে ping করুন।"], why: "PC0 আর PC2 দুটিই VLAN 10-এ, তবু উত্তর নেই। দুই switch-এর মাঝের কেবল শুধু VLAN 1-এর। VLAN 10-এর বার্তা তা ব্যবহার করতে পারে না।", say: ["PC2, আপনি কি আছেন? Switch1-এর কেবল দিয়ে আমার যাওয়া মানা।"] },
        { t: "Trunk বানান", do: ["Switch0-তে কমান্ডগুলো লিখুন।", "Switch1-এও একই কমান্ড লিখুন।"], why: "এখন এই কেবল সব VLAN নিয়ে যায়। পোর্ট একবার বন্ধ হয়ে আবার চালু হয়। এটি স্বাভাবিক। write memory দিয়ে settings সেভ হয়।" },
        { t: "Trunk পরীক্ষা করুন", do: ["কমান্ডটি লিখুন।", "শেষ লাইনে none দেখালে আধ মিনিট পরে আবার লিখুন।"], why: "Gig0/1 এখন trunk। 802.1q হলো সেই লেবেলের নাম। শেষ লাইন দেখায় VLAN 1, 10 আর 20 এখান দিয়ে যায়।" },
        { t: "পরীক্ষা: একটি হ্যাঁ, একটি না", do: ["PC0 থেকে PC2-কে ping করুন।", "তারপর PC1-কে ping করুন।"], why: "PC2 উত্তর দেয়, যদিও সে অন্য switch-এ। PC1 উত্তর দেয় না, যদিও সে একই switch-এ। মানে ঠিক করে VLAN, জায়গা নয়।", say: ["PC2, আপনি কি আছেন?", "আমি লেবেল লাগাই: VLAN 10।", "VLAN 10। লেবেল খুলে PC2-কে দিচ্ছি।"] },
        { t: "লেবেলটি দেখুন", do: ["Simulation-এ ক্লিক করুন। শুধু ICMP দেখান।", "PC0 থেকে PC2-তে simple PDU পাঠান।", "তীরে দুবার ক্লিক করুন, তারপর Switch1-এর খামে।"], why: "বাঁ দিকে বার্তা Dot1q header নিয়ে ভেতরে আসে। এটাই লেবেল। ডান দিকে তা সাধারণ Ethernet header নিয়ে বেরিয়ে যায়। PC2 লেবেলটি কখনও দেখে না।" },
        { t: "লেবেলের ভেতরে দেখুন", do: ["Inbound PDU Details ট্যাব খুলুন।"], why: "ওপরে লেখা Ethernet 802.1q। TPID বলে: এরপর লেবেল আছে। TCI-তে VLAN-এর নম্বর থাকে। লেবেলটি মাত্র চার byte।" }
      ],
      fix: [["একই VLAN-এর দুটি PC দুই switch পার হয়ে পরস্পরের কাছে পৌঁছায় না", "দুটি switch-এই show interfaces trunk লিখুন। তালিকা খালি হলে মাঝের পোর্টে switchport mode trunk লিখুন।"], ["একটি PC কারও কাছে পৌঁছায় না", "তার পোর্ট ভুল VLAN-এ আছে। show vlan brief দেখে পোর্টটি কেবলের সঙ্গে মিলিয়ে নিন।"], ["VLAN মুছে ফেলার পরে পোর্টের আলো সবুজ নয়", "পোর্টটি এখনও মুছে ফেলা VLAN-এর। VLAN-টি আবার বানান, অথবা পোর্টটি অন্য VLAN-এ রাখুন।"]],
      quiz: ["Switch1-এর Fa0/3-তে 192.168.1.5 ঠিকানার পঞ্চম PC লাগান। এটি office দলের। কী লিখবেন, আর এটি কোন কোন PC-তে পৌঁছাবে?", "interface fa0/3, switchport mode access, switchport access vlan 20। এটি PC1 আর PC3-তে পৌঁছাবে, কিন্তু PC0 আর PC2-তে নয়।"],
      test: [
        { q: "VLAN কী করে?", o: ["Internet দ্রুত করে", "একটি switch-কে আলাদা নেটওয়ার্কে ভাগ করে", "PC-কে ঠিকানা দেয়"], w: "এক বাড়িতে দেয়াল দেওয়া ঘরের মতো।" },
        { q: "শুরুতে সব পোর্ট কোন VLAN-এ থাকে?", o: ["VLAN 1", "VLAN 10", "VLAN 100"], w: "এর নাম default।" },
        { q: "PC-র জন্য কোন পোর্ট ঠিক?", o: ["Trunk", "Console", "Access"], w: "Access পোর্ট একটি VLAN-এর হয়।" },
        { q: "Trunk কী করে?", o: ["এক কেবলে অনেক VLAN নিয়ে যায়", "VLAN মুছে দেয়", "PC-কে বিদ্যুৎ দেয়"], w: "802.1Q লেবেল বলে দেয় বার্তাটি কোন VLAN-এর।" },
        { q: "PC0 VLAN 10-এ আর PC1 VLAN 20-তে, switch একই। Ping কি চলবে?", o: ["হ্যাঁ, সবসময়", "শুধু লম্বা কেবলে", "না, মাঝে router লাগবে"], w: "শুধু switch কখনও দুটি VLAN জোড়ে না।" }
      ],
      ask: [
        ["VLAN কী, আর কেন ব্যবহার করি?", "Virtual LAN: switch-এর ভেতরে আলাদা একটি নেটওয়ার্ক। এতে সুরক্ষা বাড়ে, broadcast কমে, আর মানুষ জায়গা দিয়ে নয়, দল দিয়ে ভাগ হয়।"],
        ["Access পোর্ট আর trunk পোর্টের পার্থক্য কী?", "Access পোর্ট একটি VLAN-এর আর tag ছাড়া পাঠায়, যেমন PC-কে। Trunk পোর্ট অনেক VLAN নিয়ে যায় আর frame-এ 802.1Q tag লাগায়।"],
        ["Native VLAN কী?", "যে VLAN-এর frame trunk দিয়ে tag ছাড়া যায়। Cisco switch-এ শুরুতে এটি VLAN 1। দুই দিকে এটি একই হতে হবে।"],
        ["802.1Q tag কত বড়, আর তাতে কী থাকে?", "চার byte: TPID 0x8100, priority, আর 12 bit-এর VLAN নম্বর। তাই 4094টি VLAN ব্যবহার করা যায়।"],
        ["দুটি VLAN পরস্পরের সঙ্গে কীভাবে কথা বলতে পারে?", "Router বা layer 3 switch দিয়ে। তখন প্রতিটি VLAN-এর নিজের IP নেটওয়ার্ক আর নিজের gateway থাকে।"]
      ]
    }
  };
}
