{
  const D = ["Switch0", "Phone0", "PC0", "link"], V = [...D, "Switch0.ip"], P = [...V, "PC0.ip"], S = [...P, "Server0"], SI = [...S, "Server0.ip"], ALL = [...SI, "Phone0.ip"];
  const A = "000A.4184.D322", F = "0003.E417.3922", C = "000C.854C.B6A5", G1 = "0090.2B38.9601", G2 = "0090.2B38.9602", IA = "192.168.10.2", IF = "192.168.20.2", IC = "192.168.20.100";
  window.LAB = {
    title: "Voice VLAN",
    goal: "Connect a phone and a PC to one switch port, and keep them in two separate VLANs.",
    example: "A wide road has a lane only for ambulances. The cars may be in a jam, but the ambulance drives on. A phone call needs such a lane too.",
    need: "One 3560 multilayer switch, one 7960 IP phone, one PC, one server and straight-through cables",
    file: "26-voice-vlan.pkt", audio: true, z: .72,
    nodes: {
      PC0: { x: 75, y: 186, ip: IA, mac: A }, Phone0: { x: 225, y: 186, kind: "ipphone", ip: IF, mac: F },
      Switch0: { x: 395, y: 106, kind: "switch", ip: "192.168.10.1 | 192.168.20.1", mac: G1 }, Server0: { x: 565, y: 186, kind: "server", ip: IC, mac: C }
    },
    links: [["PC0", "Phone0"], ["Phone0", "Switch0"], ["Switch0", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "In an office every desk has a PC and a phone. Somebody downloads a big file, and at the same moment you talk to a customer. The voice breaks, because the call waits behind the file. A file can wait. A voice cannot.", w: ["Big file: can wait", "Voice: cannot wait"],
        draw: [{ k: "pc", x: 170, y: 110, t: "PC", at: .4 }, { k: "phone", x: 470, y: 100, t: "Phone", z: .9, at: .8 }, { k: "row", x: 200, y: 245, t: 0, at: 10 }, { k: "row", x: 200, y: 315, no: true, t: 1, at: 12 }] },
      { t: "A lane for the ambulance", say: "Think of a wide road in the evening. All cars stand in a jam. But one lane is only for ambulances, so the ambulance drives on. It is one road with two lanes. We do the same with the network cable. One lane is for data, one lane is for voice.", w: ["Lane for cars", "Lane for the ambulance"],
        draw: [{ k: "line", x: 80, y: 90, x2: 560, y2: 90, at: .4 }, { k: "line", x: 80, y: 190, x2: 560, y2: 190, at: .6 }, { k: "line", x: 80, y: 290, x2: 560, y2: 290, at: .8 }, { k: "text", x: 320, y: 125, t: 0, at: 1.5 }, { k: "text", x: 320, y: 225, t: 1, at: 5 }, { k: "go", icon: "box", x: 100, y: 155, x2: 200, y2: 155, at: 2 }, { k: "go", icon: "plane", x: 100, y: 258, x2: 540, y2: 258, at: 6 }, { k: "go", icon: "box", x: 180, y: 155, x2: 270, y2: 155, at: 4 }, { k: "go", icon: "box", x: 270, y: 155, x2: 360, y2: 155, at: 6.5 }, { k: "go", icon: "box", x: 360, y: 155, x2: 450, y2: 155, at: 9 }, { k: "go", icon: "box", x: 450, y: 155, x2: 540, y2: 155, at: 11.5 }, { k: "go", icon: "plane", x: 100, y: 258, x2: 540, y2: 258, at: 9 }, { k: "go", icon: "plane", x: 100, y: 258, x2: 540, y2: 258, at: 12 }, { k: "go", icon: "plane", x: 100, y: 258, x2: 540, y2: 258, at: 15 }] },
      { t: "One cable for two devices", say: "An office phone has a small switch inside. One port of the phone goes to the switch in the wall. The other port goes to your PC. So every desk needs only one cable, and the PC sits behind the phone.", w: ["One cable for each desk"],
        draw: [{ k: "pc", x: 110, y: 150, t: "PC0", at: .4 }, { k: "phone", x: 320, y: 140, t: "Phone0", at: 1 }, { k: "sw", x: 530, y: 150, t: "Switch0", at: 1.6 }, { k: "line", x: 175, y: 150, x2: 280, y2: 150, at: 7 }, { k: "line", x: 360, y: 150, x2: 460, y2: 150, at: 4 }, { k: "row", x: 200, y: 310, t: 0, at: 9 }] },
      { t: "The phone writes a label", say: "The switch tells the phone: your VLAN is 20. From now on the phone writes the label 20 on everything it sends. The PC writes no label, so the switch puts it in VLAN 10. This is how one port can work for two VLANs.", w: ["Phone: label 20", "PC: no label, VLAN 10"],
        draw: [{ k: "phone", x: 130, y: 110, t: "Phone0", z: .9, at: .4 }, { k: "sw", x: 510, y: 110, t: "Switch0", at: .8 }, { k: "line", x: 170, y: 110, x2: 440, y2: 110, at: 1.2 }, { k: "go", icon: "letter", x: 190, y: 78, x2: 420, y2: 78, at: 5 }, { k: "row", x: 200, y: 245, t: 0, at: 6 }, { k: "row", x: 200, y: 315, t: 1, at: 9 }] },
      { t: "Electricity in the cable", say: "The phone needs no plug in the wall. The switch sends the electricity through the network cable. This is called PoE. Not every switch can do it. Our 3560 can.", w: ["Data", "Voice", "Electricity"],
        draw: [{ k: "sw", x: 320, y: 80, t: "Switch0", z: 1.2, at: .4 }, { k: "row", x: 260, y: 180, t: 0, at: 2 }, { k: "row", x: 260, y: 245, t: 1, at: 3 }, { k: "row", x: 260, y: 310, t: 2, at: 4 }] },
      { t: "Our plan", say: "We connect the phone and the PC, and make a VLAN for data and a VLAN for voice. Then both get their addresses by themselves, and we check that one port really has two VLANs.", w: ["Phone and PC on one port", "VLAN 10 data, VLAN 20 voice", "Automatic addresses", "Check the port"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Connect the phone", img: "01-ports", hi: [94, 435, 112, 56], show: ["Switch0", "Phone0", "link"], do: ["Place a 3560 switch, an IP phone and a PC. The phone is in End Devices.", "Take a straight-through cable from Fa0/1 of the switch to the phone.", "Choose the port with the name Switch."], why: "The phone has two ports. The port Switch goes to the switch, the port PC goes to your computer. Do not mix them up." },
      { t: "Connect the PC behind the phone", img: "02-network", hi: [62, 222, 262, 272], show: D, do: ["Take one more cable from the port PC of the phone to PC0."], why: "The PC has no cable to the switch. Everything from the PC goes through the phone." },
      { t: "Look at the power", img: "03-power", hi: [418, 276, 490, 50], show: D, do: ["Open the switch and the CLI tab.", "Read the lines about power. Then type no at the question."], why: "The switch found a device that needs electricity, and gave it power. So the phone is on, without a plug. With a 2960 you must first put the power adapter on the phone." },
      { t: "Make the two VLANs", img: "04-vlans", hi: [418, 514, 446, 106], show: D, do: ["Type the commands."], cmd: "enable\nconfigure terminal\nvlan 10\nname DATA\nvlan 20\nname VOICE", why: "VLAN 10 is the lane for the PCs, VLAN 20 is the lane for the phones." },
      { t: "Give each VLAN a gateway", img: "05-gateways", hi: [418, 472, 400, 148], show: V, do: ["Type the commands."], cmd: "interface vlan 10\nip address 192.168.10.1 255.255.255.0\ninterface vlan 20\nip address 192.168.20.1 255.255.255.0\nexit\nip routing", why: "You know this from Lab 25. The switch is the gateway for both networks." },
      { t: "Let the switch give out addresses", img: "06-pools", hi: [418, 514, 400, 106], show: V, do: ["Type the commands."], cmd: "ip dhcp pool PCS\nnetwork 192.168.10.0 255.255.255.0\ndefault-router 192.168.10.1\nip dhcp pool PHONES\nnetwork 192.168.20.0 255.255.255.0\ndefault-router 192.168.20.1\nexit", why: "There is one list for the PCs and one list for the phones. The switch looks at the VLAN of the question, and takes the right list." },
      { t: "One port, two VLANs", img: "07-voice", hi: [418, 430, 560, 106], show: V, do: ["Type the commands."], cmd: "interface fa0/1\nswitchport mode access\nswitchport access vlan 10\nswitchport voice vlan 20\nend\nwrite memory", why: "This is the heart of the lab. The third line is for the PC, the fourth line is for the phone. It is not a trunk, only a normal port with one extra VLAN." },
      { t: "Check the port", img: "08-check", hi: [418, 402, 290, 50], show: V, do: ["Type the command.", "Find the two lines with the VLANs."], cmd: "show interfaces fa0/1 switchport", why: "Access Mode VLAN is 10 and Voice VLAN is 20. Both are on the same port." },
      { t: "The PC gets its address", img: "09-pc", hi: [420, 168, 650, 108], show: P, do: ["Wait until the light at the switch is green.", "Open PC0, Desktop, IP Configuration.", "Click DHCP."], why: "The PC gets 192.168.10.2. It is in the data VLAN, and it knows nothing about the phone." },
      { t: "The phone is still waiting", img: "10-waits", hi: [94, 491, 360, 106], show: P, do: ["Hold the mouse over the phone and wait a moment."], why: "The phone already knows its VLAN, it is 20. But it has no address. In Packet Tracer the gateway of VLAN 20 comes up only when there is a normal port in this VLAN too. So we need one more device." },
      { t: "Add the phone server", img: "11-server", hi: [160, 218, 210, 90], show: S, do: ["Place a server.", "Connect it to Fa0/2 of the switch."], why: "An office with IP phones has a server that connects the calls. It lives in the voice VLAN, together with the phones. In this lab it only stands there. We make real calls in a later lab." },
      { t: "Address of the server", img: "12-server-ip", hi: [420, 174, 650, 78], show: SI, do: ["Open the server, Desktop, IP Configuration.", "Type the address 192.168.20.100 and the gateway 192.168.20.1."], why: "A server gets a fixed address, so that the phones always find it." },
      { t: "Put the server in the voice VLAN", img: "13-server-port", hi: [418, 402, 560, 106], show: SI, do: ["Type the commands on the switch."], cmd: "configure terminal\ninterface fa0/2\nswitchport mode access\nswitchport access vlan 20\nend\nwrite memory", why: "Look at the last line. The virtual port VLAN 20 is up now. The server gets a normal access port, because it writes no label." },
      { t: "The phone has its address", img: "14-phone", hi: [92, 489, 360, 106], show: ALL, do: ["Wait about one minute.", "Hold the mouse over the phone again."], why: "Now the phone has 192.168.20.2 and the right gateway. It found everything by itself.",
        flow: [["Phone0", "Switch0", "DHCP", "I need an address. My label is 20.", "req", ["Phone0", "Switch0", "DHCP Discover"], [F, "all", 128, "0.0.0.0", "255.255.255.255", 20]], ["Switch0", "Phone0", "DHCP", "Label 20, so I take the list for phones.", "rep", ["Switch0", "Phone0", "DHCP Offer"], [G2, F, 255, "192.168.20.1", IF, 20]]] },
      { t: "The proof", img: "15-proof", hi: [418, 402, 530, 218], show: ALL, do: ["Type the commands on the switch."], cmd: "show ip dhcp binding\nshow mac address-table", why: "The switch gave out two addresses from two networks. And in the second table you see Fa0/1 two times, once in VLAN 10 and once in VLAN 20. One cable, two lanes." },
      { t: "From the PC to the server", img: "16-ping", hi: [421, 460, 430, 190], show: ALL, do: ["Open the Command Prompt on PC0 and ping the server.", "If the first answer is missing, ping one more time."], cmd: "ping 192.168.20.100", why: "The PC reaches the voice network through the gateway in the switch. In the picture you also see that the phone gives no answer to a ping. That is normal for this phone in Packet Tracer.",
        flow: [["PC0", "Phone0", "ICMP", "To the server, please.", "req", ["PC0", "Server0"], [A, G1, 128, IA, IC]], ["Phone0", "Switch0", "ICMP", "From the PC. I only pass it on, without a label.", "req", ["PC0", "Server0"], [A, G1, 128, IA, IC]], ["Switch0", "Server0", "ICMP", "I am the gateway. It goes to VLAN 20.", "req", ["PC0", "Server0"], [G2, C, 127, IA, IC]], ["Server0", "Switch0", "ICMP", "I am here!", "rep", ["Server0", "PC0"], [C, G2, 128, IC, IA]], ["Switch0", "Phone0", "ICMP", "Back to VLAN 10.", "rep", ["Server0", "PC0"], [G1, A, 127, IC, IA]], ["Phone0", "PC0", "ICMP", "Here is your answer.", "rep", ["Server0", "PC0"], [G1, A, 127, IC, IA]]] }
    ],
    fix: [["The phone stays dark", "It has no power. Take a switch with PoE like the 3560, or open the phone, Physical, and drag the power adapter to it."], ["The phone gets no address", "Check with show interfaces vlan 20 that the line protocol is up. In Packet Tracer a normal port must be in VLAN 20 too."], ["The PC gets an address from the voice network", "You mixed up the two VLANs. The command switchport access vlan is for the PC, switchport voice vlan is for the phone."]],
    quiz: ["Add one more desk with a phone and a PC on Fa0/3. What do you type on the switch?", "interface fa0/3, switchport mode access, switchport access vlan 10, switchport voice vlan 20. The VLANs, the gateways and the two address lists are already there."],
    test: [
      { q: "Why do phones get their own VLAN?", o: ["Phones have no MAC address", "The voice should not wait behind big files", "PCs may not use VLANs"], a: 1, w: "A file can wait, a voice cannot." },
      { q: "Where do you connect the PC?", o: ["To the port PC of the phone", "To the server", "To the console port"], a: 0, w: "The PC sits behind the phone." },
      { q: "Which command is for the phone?", o: ["switchport access vlan 20", "switchport mode trunk", "switchport voice vlan 20"], a: 2, w: "The access VLAN is for the PC." },
      { q: "Who writes the label 20?", o: ["The PC", "The phone", "The server"], a: 1, w: "The PC and the server write no label." },
      { q: "What does PoE do?", o: ["It sends electricity through the network cable", "It makes calls louder", "It gives out addresses"], a: 0, w: "The phone needs no plug." }
    ],
    ask: [
      ["What is a voice VLAN?", "An extra VLAN on an access port, only for the IP phone. The phone sends its frames with a label, the PC behind it sends frames without a label, and these go to the access VLAN."],
      ["How does the phone learn its voice VLAN?", "The switch tells it with CDP on Cisco devices, or with LLDP-MED on devices of other makers."],
      ["Is a port with a voice VLAN a trunk?", "No. It stays an access port. It takes one VLAN without a label for data and one VLAN with a label for voice."],
      ["Why is voice kept apart from data?", "For quality and safety. Voice can get priority with QoS, a broadcast from PCs does not disturb the phones, and it is harder to listen to calls from a normal PC."],
      ["What does voice need from a network?", "Common targets are a delay below 150 ms one way, jitter below 30 ms and packet loss below 1 percent."]
    ],
    hi: {
      title: "Voice VLAN", goal: "एक ही switch पोर्ट पर फ़ोन और PC जोड़ें, और दोनों को अलग-अलग VLAN में रखें।",
      example: "चौड़ी सड़क पर एक लेन सिर्फ़ एम्बुलेंस के लिए होती है। गाड़ियाँ जाम में हों, तब भी एम्बुलेंस निकल जाती है। फ़ोन कॉल को भी ऐसी ही लेन चाहिए।", need: "एक 3560 multilayer switch, एक 7960 IP फ़ोन, एक PC, एक server और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "दफ़्तर में हर मेज़ पर एक PC और एक फ़ोन होता है। कोई बड़ी फ़ाइल डाउनलोड कर रहा है, और उसी समय आप ग्राहक से बात कर रहे हैं। आवाज़ टूटने लगती है, क्योंकि कॉल फ़ाइल के पीछे इंतज़ार करती है। फ़ाइल इंतज़ार कर सकती है। आवाज़ नहीं कर सकती।", w: ["बड़ी फ़ाइल: रुक सकती है", "आवाज़: नहीं रुक सकती"] },
        { t: "एम्बुलेंस की लेन", say: "शाम की एक चौड़ी सड़क सोचिए। सारी गाड़ियाँ जाम में खड़ी हैं। पर एक लेन सिर्फ़ एम्बुलेंस के लिए है, इसलिए एम्बुलेंस निकल जाती है। सड़क एक है, लेन दो। नेटवर्क केबल के साथ हम यही करते हैं। एक लेन डेटा के लिए, एक लेन आवाज़ के लिए।", w: ["गाड़ियों की लेन", "एम्बुलेंस की लेन"] },
        { t: "दो डिवाइस के लिए एक केबल", say: "दफ़्तर के फ़ोन के अंदर एक छोटा switch होता है। फ़ोन का एक पोर्ट switch तक जाता है। दूसरा पोर्ट आपके PC तक जाता है। इसलिए हर मेज़ को सिर्फ़ एक केबल चाहिए, और PC फ़ोन के पीछे लगता है।", w: ["हर मेज़ के लिए एक केबल"] },
        { t: "फ़ोन लेबल लिखता है", say: "Switch फ़ोन को बताता है: आपका VLAN 20 है। अब फ़ोन जो भी भेजता है, उस पर लेबल 20 लिखता है। PC कोई लेबल नहीं लिखता, इसलिए switch उसे VLAN 10 में रखता है। इसी तरह एक पोर्ट दो VLAN के लिए काम करता है।", w: ["फ़ोन: लेबल 20", "PC: बिना लेबल, VLAN 10"] },
        { t: "केबल में बिजली", say: "फ़ोन को दीवार के प्लग की ज़रूरत नहीं है। Switch नेटवर्क केबल से ही बिजली भेजता है। इसे PoE कहते हैं। हर switch यह नहीं कर सकता। हमारा 3560 कर सकता है।", w: ["डेटा", "आवाज़", "बिजली"] },
        { t: "हमारी योजना", say: "हम फ़ोन और PC जोड़ेंगे, और डेटा का एक VLAN और आवाज़ का एक VLAN बनाएँगे। फिर दोनों को अपने आप पते मिलेंगे, और हम जाँचेंगे कि एक पोर्ट पर सच में दो VLAN हैं।", w: ["एक पोर्ट पर फ़ोन और PC", "VLAN 10 डेटा, VLAN 20 आवाज़", "अपने आप पते", "पोर्ट की जाँच"] }
      ],
      steps: [
        { t: "फ़ोन जोड़ें", do: ["एक 3560 switch, एक IP फ़ोन और एक PC रखें। फ़ोन End Devices में है।", "Switch के Fa0/1 से फ़ोन तक straight-through केबल लगाएँ।", "Switch नाम वाला पोर्ट चुनें।"], why: "फ़ोन में दो पोर्ट हैं। Switch नाम वाला पोर्ट switch के लिए है, PC नाम वाला पोर्ट आपके कंप्यूटर के लिए। इन्हें आपस में न बदलें।" },
        { t: "PC को फ़ोन के पीछे जोड़ें", do: ["फ़ोन के PC पोर्ट से PC0 तक एक और केबल लगाएँ।"], why: "PC से switch तक कोई केबल नहीं है। PC का सब कुछ फ़ोन से होकर जाता है।" },
        { t: "बिजली देखें", do: ["Switch और CLI टैब खोलें।", "बिजली वाली लाइनें पढ़ें। फिर सवाल पर no लिखें।"], why: "Switch ने एक ऐसा डिवाइस पाया जिसे बिजली चाहिए, और उसे बिजली दी। इसलिए फ़ोन बिना प्लग के चालू है। 2960 के साथ आपको पहले फ़ोन में power adapter लगाना होगा।" },
        { t: "दो VLAN बनाएँ", do: ["कमांड लिखें।"], why: "VLAN 10 PC की लेन है, VLAN 20 फ़ोन की लेन है।" },
        { t: "हर VLAN को gateway दें", do: ["कमांड लिखें।"], why: "यह आप Lab 25 से जानते हैं। दोनों नेटवर्क का gateway switch है।" },
        { t: "Switch से पते बँटवाएँ", do: ["कमांड लिखें।"], why: "एक सूची PC के लिए है और एक सूची फ़ोन के लिए। Switch देखता है कि सवाल किस VLAN से आया, और सही सूची लेता है।" },
        { t: "एक पोर्ट, दो VLAN", do: ["कमांड लिखें।"], why: "यही इस lab की मुख्य बात है। तीसरी लाइन PC के लिए है, चौथी लाइन फ़ोन के लिए। यह trunk नहीं है, बस एक साधारण पोर्ट है जिस पर एक VLAN और है।" },
        { t: "पोर्ट जाँचें", do: ["कमांड लिखें।", "VLAN वाली दो लाइनें ढूँढें।"], why: "Access Mode VLAN 10 है और Voice VLAN 20 है। दोनों एक ही पोर्ट पर हैं।" },
        { t: "PC को पता मिलता है", do: ["Switch के पास की बत्ती हरी होने तक रुकें।", "PC0, Desktop, IP Configuration खोलें।", "DHCP पर क्लिक करें।"], why: "PC को 192.168.10.2 मिलता है। वह डेटा वाले VLAN में है, और उसे फ़ोन का कुछ पता नहीं।" },
        { t: "फ़ोन अभी इंतज़ार में है", do: ["माउस को फ़ोन के ऊपर रखें और थोड़ा रुकें।"], why: "फ़ोन अपना VLAN जान चुका है, वह 20 है। पर उसके पास पता नहीं है। Packet Tracer में VLAN 20 का gateway तभी चालू होता है, जब इस VLAN में एक साधारण पोर्ट भी हो। इसलिए हमें एक और डिवाइस चाहिए।" },
        { t: "फ़ोन server जोड़ें", do: ["एक server रखें।", "उसे switch के Fa0/2 से जोड़ें।"], why: "IP फ़ोन वाले दफ़्तर में एक server होता है जो कॉल जोड़ता है। वह फ़ोन के साथ आवाज़ वाले VLAN में रहता है। इस lab में वह बस रखा है। असली कॉल हम आगे की एक lab में करेंगे।" },
        { t: "Server का पता", do: ["Server, Desktop, IP Configuration खोलें।", "पता 192.168.20.100 और gateway 192.168.20.1 लिखें।"], why: "Server को पक्का पता दिया जाता है, ताकि फ़ोन उसे हमेशा ढूँढ सकें।" },
        { t: "Server को आवाज़ वाले VLAN में रखें", do: ["Switch पर कमांड लिखें।"], why: "आख़िरी लाइन देखें। Virtual पोर्ट VLAN 20 अब चालू है। Server को साधारण access पोर्ट मिलता है, क्योंकि वह कोई लेबल नहीं लिखता।" },
        { t: "फ़ोन को पता मिल गया", do: ["क़रीब एक मिनट रुकें।", "माउस को फिर फ़ोन के ऊपर रखें।"], why: "अब फ़ोन के पास 192.168.20.2 और सही gateway है। उसने सब कुछ ख़ुद ढूँढ लिया।", say: ["मुझे एक पता चाहिए। मेरा लेबल 20 है।", "लेबल 20 है, तो मैं फ़ोन वाली सूची लेता हूँ।"] },
        { t: "सबूत", do: ["Switch पर कमांड लिखें।"], why: "Switch ने दो नेटवर्क से दो पते दिए। दूसरी सूची में Fa0/1 दो बार दिखता है, एक बार VLAN 10 में और एक बार VLAN 20 में। एक केबल, दो लेन।" },
        { t: "PC से server तक", do: ["PC0 पर Command Prompt खोलें और server को ping करें।", "पहला जवाब न आए, तो एक बार और ping करें।"], why: "PC, switch के gateway से होकर आवाज़ वाले नेटवर्क तक पहुँचता है। चित्र में यह भी दिखता है कि फ़ोन ping का जवाब नहीं देता। Packet Tracer में इस फ़ोन के लिए यह सामान्य है।", say: ["Server तक, कृपया।", "यह PC का है। मैं इसे बिना लेबल के आगे भेजता हूँ।", "Gateway मैं हूँ। यह VLAN 20 में जाएगा।", "मैं यहाँ हूँ!", "वापस VLAN 10 में।", "यह रहा आपका जवाब।"] }
      ],
      fix: [["फ़ोन चालू नहीं होता", "उसे बिजली नहीं मिल रही। 3560 जैसा PoE वाला switch लें, या फ़ोन में Physical खोलकर power adapter उस पर खींचें।"], ["फ़ोन को पता नहीं मिलता", "show interfaces vlan 20 से जाँचें कि line protocol up है। Packet Tracer में VLAN 20 में एक साधारण पोर्ट भी होना चाहिए।"], ["PC को आवाज़ वाले नेटवर्क का पता मिलता है", "दोनों VLAN आपस में बदल गए। switchport access vlan कमांड PC के लिए है, switchport voice vlan फ़ोन के लिए।"]],
      quiz: ["Fa0/3 पर फ़ोन और PC वाली एक और मेज़ जोड़ें। Switch पर क्या लिखेंगे?", "interface fa0/3, switchport mode access, switchport access vlan 10, switchport voice vlan 20। VLAN, gateway और पतों की दोनों सूचियाँ पहले से हैं।"],
      test: [
        { q: "फ़ोन को अलग VLAN क्यों मिलता है?", o: ["फ़ोन का MAC पता नहीं होता", "आवाज़ को बड़ी फ़ाइलों के पीछे नहीं रुकना चाहिए", "PC VLAN में नहीं रह सकते"], w: "फ़ाइल रुक सकती है, आवाज़ नहीं।" },
        { q: "PC को कहाँ जोड़ते हैं?", o: ["फ़ोन के PC पोर्ट में", "Server में", "Console पोर्ट में"], w: "PC फ़ोन के पीछे लगता है।" },
        { q: "फ़ोन के लिए कौन-सी कमांड है?", o: ["switchport access vlan 20", "switchport mode trunk", "switchport voice vlan 20"], w: "Access VLAN PC के लिए है।" },
        { q: "लेबल 20 कौन लिखता है?", o: ["PC", "फ़ोन", "Server"], w: "PC और server कोई लेबल नहीं लिखते।" },
        { q: "PoE क्या करता है?", o: ["नेटवर्क केबल से बिजली भेजता है", "कॉल की आवाज़ बढ़ाता है", "पते बाँटता है"], w: "फ़ोन को प्लग नहीं चाहिए।" }
      ],
      ask: [
        ["Voice VLAN क्या है?", "Access पोर्ट पर एक अतिरिक्त VLAN, सिर्फ़ IP फ़ोन के लिए। फ़ोन लेबल के साथ भेजता है, उसके पीछे का PC बिना लेबल के, और वह access VLAN में जाता है।"],
        ["फ़ोन को अपना voice VLAN कैसे पता चलता है?", "Cisco डिवाइस पर switch उसे CDP से बताता है, दूसरी कंपनियों के डिवाइस पर LLDP-MED से।"],
        ["क्या voice VLAN वाला पोर्ट trunk है?", "नहीं। वह access पोर्ट ही रहता है। वह डेटा के लिए बिना लेबल का एक VLAN और आवाज़ के लिए लेबल वाला एक VLAN लेता है।"],
        ["आवाज़ को डेटा से अलग क्यों रखते हैं?", "अच्छी आवाज़ और सुरक्षा के लिए। QoS से आवाज़ को पहले भेजा जा सकता है, PC का broadcast फ़ोन को परेशान नहीं करता, और साधारण PC से कॉल सुनना कठिन हो जाता है।"],
        ["आवाज़ को नेटवर्क से क्या चाहिए?", "आम लक्ष्य हैं: एक तरफ़ की देरी 150 ms से कम, jitter 30 ms से कम और packet loss 1 प्रतिशत से कम।"]
      ]
    },
    bn: {
      title: "Voice VLAN", goal: "একটিই switch পোর্টে ফোন আর PC জুড়ুন, আর দুটিকে আলাদা VLAN-এ রাখুন।",
      example: "চওড়া রাস্তায় একটি লেন শুধু অ্যাম্বুলেন্সের জন্য থাকে। গাড়ি জ্যামে আটকে থাকলেও অ্যাম্বুলেন্স চলে যায়। ফোন কলেরও এমন একটি লেন দরকার।", need: "একটি 3560 multilayer switch, একটি 7960 IP ফোন, একটি PC, একটি server আর straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "অফিসে প্রতিটি টেবিলে একটি PC আর একটি ফোন থাকে। কেউ বড় ফাইল ডাউনলোড করছে, আর ঠিক তখন আপনি গ্রাহকের সঙ্গে কথা বলছেন। কথা কেটে যায়, কারণ কল ফাইলের পিছনে অপেক্ষা করে। ফাইল অপেক্ষা করতে পারে। কথা পারে না।", w: ["বড় ফাইল: অপেক্ষা করতে পারে", "কথা: অপেক্ষা করতে পারে না"] },
        { t: "অ্যাম্বুলেন্সের লেন", say: "সন্ধ্যার একটি চওড়া রাস্তা ভাবুন। সব গাড়ি জ্যামে দাঁড়িয়ে। কিন্তু একটি লেন শুধু অ্যাম্বুলেন্সের জন্য, তাই অ্যাম্বুলেন্স চলে যায়। রাস্তা একটি, লেন দুটি। নেটওয়ার্ক কেবলেও আমরা তাই করি। একটি লেন ডেটার জন্য, একটি লেন কথার জন্য।", w: ["গাড়ির লেন", "অ্যাম্বুলেন্সের লেন"] },
        { t: "দুটি ডিভাইসের জন্য একটি কেবল", say: "অফিসের ফোনের ভিতরে একটি ছোট switch থাকে। ফোনের একটি পোর্ট switch-এ যায়। অন্য পোর্টটি যায় আপনার PC-তে। তাই প্রতি টেবিলে একটিই কেবল লাগে, আর PC থাকে ফোনের পিছনে।", w: ["প্রতি টেবিলে একটি কেবল"] },
        { t: "ফোন লেবেল লেখে", say: "Switch ফোনকে বলে: তোমার VLAN 20। এরপর ফোন যা পাঠায়, তার উপর লেবেল 20 লেখে। PC কোনো লেবেল লেখে না, তাই switch তাকে VLAN 10-এ রাখে। এভাবেই একটি পোর্ট দুটি VLAN-এর কাজ করে।", w: ["ফোন: লেবেল 20", "PC: লেবেল নেই, VLAN 10"] },
        { t: "কেবলের ভিতরে বিদ্যুৎ", say: "ফোনের জন্য দেয়ালের প্লাগ লাগে না। Switch নেটওয়ার্ক কেবল দিয়েই বিদ্যুৎ পাঠায়। একে PoE বলে। সব switch এটা পারে না। আমাদের 3560 পারে।", w: ["ডেটা", "কথা", "বিদ্যুৎ"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা ফোন আর PC জুড়ব, আর ডেটার জন্য একটি VLAN ও কথার জন্য একটি VLAN বানাব। তারপর দুটিই নিজে নিজে ঠিকানা পাবে, আর আমরা দেখব একটি পোর্টে সত্যিই দুটি VLAN আছে।", w: ["এক পোর্টে ফোন আর PC", "VLAN 10 ডেটা, VLAN 20 কথা", "নিজে নিজে ঠিকানা", "পোর্ট পরীক্ষা"] }
      ],
      steps: [
        { t: "ফোন জুড়ুন", do: ["একটি 3560 switch, একটি IP ফোন আর একটি PC রাখুন। ফোন আছে End Devices-এ।", "Switch-এর Fa0/1 থেকে ফোন পর্যন্ত straight-through কেবল লাগান।", "Switch নামের পোর্টটি বাছুন।"], why: "ফোনে দুটি পোর্ট আছে। Switch নামের পোর্টটি switch-এর জন্য, PC নামের পোর্টটি আপনার কম্পিউটারের জন্য। দুটি গুলিয়ে ফেলবেন না।" },
        { t: "PC-কে ফোনের পিছনে জুড়ুন", do: ["ফোনের PC পোর্ট থেকে PC0 পর্যন্ত আরেকটি কেবল লাগান।"], why: "PC থেকে switch পর্যন্ত কোনো কেবল নেই। PC-র সবকিছু ফোনের ভিতর দিয়ে যায়।" },
        { t: "বিদ্যুৎ দেখুন", do: ["Switch আর CLI ট্যাব খুলুন।", "বিদ্যুতের লাইনগুলো পড়ুন। তারপর প্রশ্নে no লিখুন।"], why: "Switch এমন একটি ডিভাইস পেয়েছে যার বিদ্যুৎ লাগে, আর তাকে বিদ্যুৎ দিয়েছে। তাই ফোন প্লাগ ছাড়াই চালু। 2960 হলে আগে ফোনে power adapter লাগাতে হবে।" },
        { t: "দুটি VLAN বানান", do: ["কমান্ডগুলো লিখুন।"], why: "VLAN 10 হলো PC-র লেন, VLAN 20 হলো ফোনের লেন।" },
        { t: "প্রতিটি VLAN-কে gateway দিন", do: ["কমান্ডগুলো লিখুন।"], why: "এটি আপনি Lab 25 থেকে জানেন। দুটি নেটওয়ার্কেরই gateway হলো switch।" },
        { t: "Switch-কে ঠিকানা বিলি করতে দিন", do: ["কমান্ডগুলো লিখুন।"], why: "একটি তালিকা PC-র জন্য, একটি তালিকা ফোনের জন্য। প্রশ্নটি কোন VLAN থেকে এসেছে, switch তা দেখে ঠিক তালিকাটি নেয়।" },
        { t: "এক পোর্ট, দুই VLAN", do: ["কমান্ডগুলো লিখুন।"], why: "এটিই এই lab-এর আসল কথা। তৃতীয় লাইন PC-র জন্য, চতুর্থ লাইন ফোনের জন্য। এটি trunk নয়, শুধু একটি সাধারণ পোর্ট, যাতে একটি বাড়তি VLAN আছে।" },
        { t: "পোর্ট পরীক্ষা করুন", do: ["কমান্ডটি লিখুন।", "VLAN-এর দুটি লাইন খুঁজুন।"], why: "Access Mode VLAN হলো 10 আর Voice VLAN হলো 20। দুটিই একই পোর্টে।" },
        { t: "PC ঠিকানা পায়", do: ["Switch-এর কাছের আলো সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।", "PC0, Desktop, IP Configuration খুলুন।", "DHCP-তে ক্লিক করুন।"], why: "PC পায় 192.168.10.2। সে ডেটার VLAN-এ আছে, আর ফোনের কথা কিছুই জানে না।" },
        { t: "ফোন এখনও অপেক্ষায়", do: ["মাউস ফোনের উপর রেখে একটু অপেক্ষা করুন।"], why: "ফোন তার VLAN জেনে গেছে, সেটি 20। কিন্তু তার ঠিকানা নেই। Packet Tracer-এ VLAN 20-র gateway তখনই চালু হয়, যখন এই VLAN-এ একটি সাধারণ পোর্টও থাকে। তাই আমাদের আরেকটি ডিভাইস দরকার।" },
        { t: "ফোনের server যোগ করুন", do: ["একটি server রাখুন।", "সেটিকে switch-এর Fa0/2-তে জুড়ুন।"], why: "IP ফোনের অফিসে একটি server থাকে, যা কল জুড়ে দেয়। সে ফোনের সঙ্গে কথার VLAN-এ থাকে। এই lab-এ সে শুধু বসে আছে। আসল কল আমরা পরের একটি lab-এ করব।" },
        { t: "Server-এর ঠিকানা", do: ["Server, Desktop, IP Configuration খুলুন।", "ঠিকানা 192.168.20.100 আর gateway 192.168.20.1 লিখুন।"], why: "Server-কে স্থায়ী ঠিকানা দেওয়া হয়, যাতে ফোন তাকে সবসময় খুঁজে পায়।" },
        { t: "Server-কে কথার VLAN-এ রাখুন", do: ["Switch-এ কমান্ডগুলো লিখুন।"], why: "শেষ লাইনটি দেখুন। Virtual পোর্ট VLAN 20 এখন চালু। Server সাধারণ access পোর্ট পায়, কারণ সে কোনো লেবেল লেখে না।" },
        { t: "ফোন ঠিকানা পেয়েছে", do: ["প্রায় এক মিনিট অপেক্ষা করুন।", "মাউস আবার ফোনের উপর রাখুন।"], why: "এখন ফোনের আছে 192.168.20.2 আর ঠিক gateway। সে নিজেই সব খুঁজে নিয়েছে।", say: ["আমার একটি ঠিকানা দরকার। আমার লেবেল 20।", "লেবেল 20, তাই আমি ফোনের তালিকাটি নিই।"] },
        { t: "প্রমাণ", do: ["Switch-এ কমান্ডগুলো লিখুন।"], why: "Switch দুটি নেটওয়ার্ক থেকে দুটি ঠিকানা দিয়েছে। দ্বিতীয় তালিকায় Fa0/1 দুবার আছে, একবার VLAN 10-এ আর একবার VLAN 20-তে। এক কেবল, দুই লেন।" },
        { t: "PC থেকে server পর্যন্ত", do: ["PC0-তে Command Prompt খুলে server-কে ping করুন।", "প্রথম উত্তর না এলে আরেকবার ping করুন।"], why: "PC switch-এর gateway দিয়ে কথার নেটওয়ার্কে পৌঁছায়। ছবিতে এটাও দেখা যায় যে ফোন ping-এর উত্তর দেয় না। Packet Tracer-এ এই ফোনের জন্য এটাই স্বাভাবিক।", say: ["Server-এর কাছে, দয়া করে।", "এটি PC-র। আমি লেবেল ছাড়াই এগিয়ে দিই।", "আমিই gateway। এটি VLAN 20-তে যাবে।", "আমি এখানে!", "ফিরে যাও VLAN 10-এ।", "এই নিন আপনার উত্তর।"] }
      ],
      fix: [["ফোন চালু হয় না", "সে বিদ্যুৎ পাচ্ছে না। 3560-র মতো PoE switch নিন, অথবা ফোনের Physical খুলে power adapter তার উপর টেনে আনুন।"], ["ফোন ঠিকানা পায় না", "show interfaces vlan 20 দিয়ে দেখুন line protocol up কি না। Packet Tracer-এ VLAN 20-তে একটি সাধারণ পোর্টও থাকতে হবে।"], ["PC কথার নেটওয়ার্কের ঠিকানা পায়", "দুটি VLAN গুলিয়ে গেছে। switchport access vlan কমান্ড PC-র জন্য, switchport voice vlan ফোনের জন্য।"]],
      quiz: ["Fa0/3-এ ফোন আর PC সহ আরেকটি টেবিল যোগ করুন। Switch-এ কী লিখবেন?", "interface fa0/3, switchport mode access, switchport access vlan 10, switchport voice vlan 20। VLAN, gateway আর ঠিকানার দুটি তালিকা আগে থেকেই আছে।"],
      test: [
        { q: "ফোন আলাদা VLAN পায় কেন?", o: ["ফোনের MAC ঠিকানা নেই", "কথা যেন বড় ফাইলের পিছনে অপেক্ষা না করে", "PC VLAN-এ থাকতে পারে না"], w: "ফাইল অপেক্ষা করতে পারে, কথা পারে না।" },
        { q: "PC কোথায় জুড়বেন?", o: ["ফোনের PC পোর্টে", "Server-এ", "Console পোর্টে"], w: "PC ফোনের পিছনে থাকে।" },
        { q: "কোন কমান্ডটি ফোনের জন্য?", o: ["switchport access vlan 20", "switchport mode trunk", "switchport voice vlan 20"], w: "Access VLAN হলো PC-র জন্য।" },
        { q: "লেবেল 20 কে লেখে?", o: ["PC", "ফোন", "Server"], w: "PC আর server কোনো লেবেল লেখে না।" },
        { q: "PoE কী করে?", o: ["নেটওয়ার্ক কেবল দিয়ে বিদ্যুৎ পাঠায়", "কলের আওয়াজ বাড়ায়", "ঠিকানা বিলি করে"], w: "ফোনের প্লাগ লাগে না।" }
      ],
      ask: [
        ["Voice VLAN কী?", "Access পোর্টে একটি বাড়তি VLAN, শুধু IP ফোনের জন্য। ফোন লেবেল সহ পাঠায়, তার পিছনের PC লেবেল ছাড়া পাঠায়, আর সেটি access VLAN-এ যায়।"],
        ["ফোন তার voice VLAN কীভাবে জানে?", "Cisco ডিভাইসে switch তাকে CDP দিয়ে জানায়, অন্য কোম্পানির ডিভাইসে LLDP-MED দিয়ে।"],
        ["Voice VLAN-এর পোর্ট কি trunk?", "না। এটি access পোর্টই থাকে। এটি ডেটার জন্য লেবেল ছাড়া একটি VLAN আর কথার জন্য লেবেল সহ একটি VLAN নেয়।"],
        ["কথাকে ডেটা থেকে আলাদা রাখা হয় কেন?", "ভালো আওয়াজ আর নিরাপত্তার জন্য। QoS দিয়ে কথাকে আগে পাঠানো যায়, PC-র broadcast ফোনকে বিরক্ত করে না, আর সাধারণ PC থেকে কল শোনা কঠিন হয়।"],
        ["কথার জন্য নেটওয়ার্কের কী দরকার?", "সাধারণ লক্ষ্য হলো: এক দিকের দেরি 150 ms-এর কম, jitter 30 ms-এর কম আর packet loss 1 শতাংশের কম।"]
      ]
    }
  };
}
