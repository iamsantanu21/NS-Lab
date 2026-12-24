{
  const D = ["Router0", "Switch0", "Switch1", "PC0", "PC1", "PC2", "PC3"], NET = [...D, "link"], L = ["PC0.ip", "PC1.ip"], R = ["PC2.ip", "PC3.ip"], FULL = [...NET, ...L, ...R, "Router0.ip"], OFF = [["Switch0", "Router0"], ["Switch1", "Router0"]];
  const A = "00E0.F7E6.CCCE", R1 = "00D0.BC82.6C01", R2 = "00D0.BC82.6C02", B = "0002.4AB8.C6DA";
  window.LAB = {
    title: "Connecting two networks",
    goal: "Join two separate networks with a router, so that a PC in one can talk to a PC in the other.",
    example: "Two streets are separate until someone builds a crossing between them. The router is that crossing.",
    need: "One 2911 router, two 2960 switches, four PCs and straight-through cables",
    file: "10-two-networks.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 140, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 560, y: 104, kind: "switch" },
      PC0: { x: 70, y: 186, ip: "192.168.1.10", mac: A }, PC1: { x: 210, y: 186, ip: "192.168.1.11", mac: "0001.C761.B2B6" }, PC2: { x: 490, y: 186, ip: "192.168.2.10", mac: B }, PC3: { x: 630, y: 186, ip: "192.168.2.11", mac: "0001.C7D8.C032" }
    },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["PC2", "Switch1"], ["PC3", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "A school has one network for teachers and one for students. A switch can only join devices inside one network. So how can a teacher send a file to a student? We need a device that stands between the two networks.", w: ["Teachers", "Students", "How do we cross?"],
        draw: [{ k: "sw", x: 130, y: 120, t: "Switch0", at: .3 }, { k: "sw", x: 510, y: 120, t: "Switch1", at: .7 }, { k: "text", x: 130, y: 195, t: 0, at: 1.2 }, { k: "text", x: 510, y: 195, t: 1, at: 1.6 }, { k: "row", x: 320, y: 120, no: true, at: 4 }, { k: "say", x: 320, y: 290, t: 2, at: 7 }] },
      { t: "Two streets and a crossing", say: "Think of two streets. On your own street you walk to any house by yourself. To reach the other street you must go to the crossing. The crossing touches both streets. The router is this crossing.", w: ["Street 1", "Street 2", "Crossing"],
        draw: [{ k: "road", x: 60, y: 210, x2: 270, y2: 210, at: .3 }, { k: "road", x: 370, y: 210, x2: 580, y2: 210, at: .6 }, { k: "house", x: 100, y: 120, t: "", z: .8, at: .8 }, { k: "house", x: 540, y: 120, t: "", z: .8, at: 1.1 }, { k: "text", x: 130, y: 265, t: 0, at: 1.3 }, { k: "text", x: 510, y: 265, t: 1, at: 1.6 }, { k: "router", x: 320, y: 210, t: 2, z: 1.1, at: 6 }, { k: "go", icon: "letter", x: 110, y: 320, x2: 530, y2: 320, at: 8.5 }] },
      { t: "One router, two addresses", say: "The router has one leg in each network. Each leg is a port, and each port has its own address. In network 1 the router is 192.168.1.1. In network 2 the same router is 192.168.2.1.", w: ["Network 1", "Network 2"],
        draw: [{ k: "line", x: 100, y: 180, x2: 540, y2: 180, at: .4 }, { k: "router", x: 320, y: 180, t: "Router0", z: 1.2, at: .2 }, { k: "ip", x: 150, y: 140, net: "192.168.1", host: ".1", at: 5 }, { k: "ip", x: 490, y: 140, net: "192.168.2", host: ".1", at: 9 }, { k: "text", x: 150, y: 230, t: 0, at: 5 }, { k: "text", x: 490, y: 230, t: 1, at: 9 }] },
      { t: "The default gateway", say: "A PC first asks: is this address on my street? If yes, it sends the message directly. If no, it gives the message to the default gateway. That is the address of the router on its own street.", w: ["My street?", "Yes: send directly", "No: give it to the gateway"],
        draw: [{ k: "pc", x: 110, y: 200, t: "PC0", at: .2 }, { k: "say", x: 110, y: 90, t: 0, at: 1.5 }, { k: "row", x: 260, y: 160, t: 1, at: 4 }, { k: "row", x: 260, y: 240, t: 2, at: 7 }] },
      { t: "A new envelope at the router", say: "The letter inside stays the same: from PC0 to PC2. But the outer envelope with the MAC addresses is only good for one street. The router takes the old envelope off and puts a new one on.", w: ["Old envelope", "New envelope", "The letter inside stays the same"],
        draw: [{ k: "line", x: 60, y: 200, x2: 580, y2: 200, at: .3 }, { k: "router", x: 320, y: 200, t: "Router0", at: .2 }, { k: "go", icon: "letter", x: 80, y: 180, x2: 230, y2: 180, at: 4 }, { k: "text", x: 140, y: 260, t: 0, at: 4 }, { k: "go", icon: "box", x: 410, y: 180, x2: 560, y2: 180, at: 9 }, { k: "text", x: 500, y: 260, t: 1, at: 9 }, { k: "text", x: 320, y: 330, t: 2, at: 11 }] },
      { t: "Our plan", say: "We build two networks, see that they cannot talk, and then set up the router between them.", w: ["Build two networks", "Ping across: it fails", "Give the router two addresses", "Ping again and look inside"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the devices", img: "01-placed", hi: [10, 175, 375, 345], show: D, do: ["Place a 2911 router at the top.", "Place two 2960 switches below it.", "Place two PCs under each switch."], why: "The left side will be network 1. The right side will be network 2." },
      { t: "Join the PCs", img: "02-pc-cables", hi: [10, 300, 375, 225], show: NET, cut: OFF, do: ["Take the straight-through cable.", "Join PC0 and PC1 to Switch0.", "Join PC2 and PC3 to Switch1. Any free FastEthernet port is fine."], why: "Now we have two small networks. Nothing joins them yet." },
      { t: "Join the first switch to the router", img: "03-router-port", hi: [203, 248, 160, 21], show: NET, cut: OFF, do: ["Take the straight-through cable again.", "Click Switch0 and choose a free port.", "Click Router0 and choose GigabitEthernet0/0."], why: "GigabitEthernet0/0 will be the leg of the router in network 1." },
      { t: "Join the second switch", img: "04-red", hi: [100, 208, 190, 90], show: NET, cut: OFF, do: ["Join Switch1 to GigabitEthernet0/1 of the router.", "Look at the red marks."], why: "Red is normal here. The ports of a router are off until you turn them on." },
      { t: "Give PC0 its address and gateway", img: "05-ip-pc0", hi: [415, 197, 654, 80], show: [...NET, "PC0.ip"], cut: OFF, do: ["Open PC0, Desktop, IP Configuration.", "IPv4 Address: 192.168.1.10", "Default Gateway: 192.168.1.1", "On PC1 use 192.168.1.11 and the same gateway."], why: "The gateway is the address the router will have in this network. The PC sends everything for other networks there." },
      { t: "The other side", img: "06-ip-pc2", hi: [415, 197, 654, 80], show: [...NET, ...L, ...R], cut: OFF, do: ["On PC2 type 192.168.2.10 and the gateway 192.168.2.1", "On PC3 type 192.168.2.11 and the same gateway."], why: "The third number is 2 here, so this is another street. Its gateway is also on its own street." },
      { t: "Ping inside the network", img: "07-ping-same", hi: [417, 199, 408, 188], show: [...NET, ...L, ...R], cut: OFF, do: ["Open the Command Prompt on PC0.", "Type the command."], cmd: "ping 192.168.1.11", why: "It works without the router, because both PCs are in the same network." },
      { t: "Ping the other network", img: "08-ping-other", hi: [417, 395, 420, 160], show: [...NET, ...L, ...R], cut: OFF, do: ["Type the command."], cmd: "ping 192.168.2.10", why: "Request timed out. PC0 wants to give the message to its gateway, but the router is not ready yet." },
      { t: "Set up the first leg", img: "09-port-one", hi: [415, 473, 626, 148], show: [...NET, ...L, ...R], cut: [["Switch1", "Router0"]], wait: [["Router0", "Switch0"]], do: ["Click Router0 and open the CLI tab.", "Answer no, then press Enter.", "Type the commands."], cmd: "enable\nconfigure terminal\nhostname R1\ninterface gig0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown", why: "The router now lives in network 1. The words no shutdown turn the port on." },
      { t: "Set up the second leg", img: "10-port-two", hi: [415, 496, 626, 125], show: FULL, wait: OFF, do: ["Type the commands.", "Then type end."], cmd: "interface gig0/1\nip address 192.168.2.1 255.255.255.0\nno shutdown", why: "The same router now lives in network 2 as well. The red marks are gone." },
      { t: "Read the map of the router", img: "11-routes", hi: [415, 511, 466, 97], show: FULL, wait: OFF, do: ["Type the command."], cmd: "show ip route", why: "This is the routing table, the map of the router. The letter C means connected. The router learned both networks by itself, because it has a leg in each." },
      { t: "Save", img: "12-saved", hi: [415, 553, 274, 70], show: FULL, do: ["Type the command and press Enter again when it asks for a file name."], cmd: "copy running-config startup-config", why: "Without this, the router forgets everything when it is turned off." },
      { t: "Ping again", img: "13-ping-works", hi: [415, 463, 414, 188], show: FULL, do: ["Wait until all marks are green.", "On PC0, type the same command as before."], cmd: "ping 192.168.2.10", why: "Now it answers. The first message was lost, because the devices first had to ask for MAC addresses. TTL is 127, not 128, because the message crossed one router.",
        flow: [["PC0", "Switch0", "ICMP", "This is for another street.", "req", ["PC0", "PC2"], [A, R1, 128]], ["Switch0", "Router0", "ICMP", "To the gateway, please.", "req", ["PC0", "PC2"], [A, R1, 128]], ["Router0", "Switch1", "ICMP", "New envelope, same letter.", "req", ["PC0", "PC2"], [R2, B, 127]], ["Switch1", "PC2", "ICMP", "PC2, this is for you.", "req", ["PC0", "PC2"], [R2, B, 127]]] },
      { t: "See the path", img: "14-tracert", hi: [415, 533, 410, 118], show: FULL, do: ["Type the command."], cmd: "tracert 192.168.2.10", why: "The list shows every stop. Stop 1 is the router, 192.168.1.1. Stop 2 is PC2." },
      { t: "Whose MAC address does PC0 know?", img: "15-arp", hi: [415, 589, 392, 62], show: FULL, do: ["Type the command."], cmd: "arp -a", why: "PC2 is not in the list. PC0 knows only the MAC address of its gateway. It never needs the MAC address of a device on another street." },
      { t: "Send one message slowly", img: "16-message", hi: [38, 462, 40, 34], show: FULL, do: ["Click Simulation and show only ICMP.", "Click the closed envelope at the top, then PC0, then PC2.", "Click the next step button two times."], why: "The message goes to Switch0 and then to the router." },
      { t: "Look inside at the router", img: "17-at-router", hi: [412, 304, 542, 38], show: FULL, do: ["Click the envelope on the router.", "Compare Layer 2 on the left and on the right."], why: "Layer 3 is the same on both sides: the letter did not change. Layer 2 is different: the router put on a new envelope with new MAC addresses." },
      { t: "The answer comes back", img: "18-done", hi: [872, 638, 492, 22], show: FULL, do: ["Keep clicking the next step button until the message is home.", "Read the word in the list: Successful."], why: "The answer takes the same path back. PC2 also gives it to its own gateway first.",
        flow: [["PC2", "Switch1", "ICMP", "My answer is for another street.", "rep", ["PC2", "PC0"], [B, R2, 128]], ["Switch1", "Router0", "ICMP", "To the gateway, please.", "rep", ["PC2", "PC0"], [B, R2, 128]], ["Router0", "Switch0", "ICMP", "New envelope again.", "rep", ["PC2", "PC0"], [R1, A, 127]], ["Switch0", "PC0", "ICMP", "Here is your answer.", "rep", ["PC2", "PC0"], [R1, A, 127]]] }
    ],
    fix: [["The PCs reach their own network, but not the other one", "Check the default gateway on both PCs. It must be the address of the router in their own network."], ["The marks at the router stay red", "Go into that interface and type no shutdown."], ["The router says the address overlaps", "Both ports have an address from the same network. Each port needs its own network."]],
    quiz: ["Add a third network, 192.168.3.0, on GigabitEthernet0/2. What do you type on the router?", "interface gig0/2, then ip address 192.168.3.1 255.255.255.0, then no shutdown. The new PCs use 192.168.3.1 as their default gateway."],
    test: [
      { q: "Which device joins two different networks?", o: ["A hub", "A router", "A longer cable"], a: 1, w: "A switch or a hub works inside one network. A router stands between networks." },
      { q: "What is the default gateway of PC2?", o: ["192.168.1.1", "192.168.2.10", "192.168.2.1"], a: 2, w: "It is the address of the router in the network of PC2." },
      { q: "What changes when a message crosses the router?", o: ["The MAC addresses", "The IP addresses", "Nothing"], a: 0, w: "The router puts on a new envelope. The letter inside keeps its IP addresses." },
      { q: "What does the letter C mean in show ip route?", o: ["Closed", "Cable", "Connected"], a: 2, w: "The router has a port in that network." },
      { q: "Why was TTL 127?", o: ["The message crossed one router", "The cable was long", "One message was lost"], a: 0, w: "Each router lowers TTL by 1." }
    ],
    ask: [
      ["What is a default gateway?", "The address of the router in the local network. A device sends all messages for other networks to it."],
      ["Why does a router need an IP address on each interface?", "Each interface is in a different network. The address makes the router a member of that network and the gateway for its devices."],
      ["What happens to the MAC and IP addresses when a packet crosses a router?", "The source and destination IP addresses stay the same, unless NAT is used. The MAC addresses are replaced on every link."],
      ["What is the difference between a C route and an L route?", "C is the connected network. L is the exact address of the router's own interface, shown with /32."],
      ["Why is the first ping often lost?", "The PC and the router must first use ARP to find the MAC address of the next device. The first message can time out while they wait."]
    ],
    hi: {
      title: "दो नेटवर्क जोड़ना", goal: "दो अलग नेटवर्क को router से जोड़ें, ताकि एक का PC दूसरे के PC से बात कर सके।",
      example: "दो गलियाँ तब तक अलग हैं, जब तक उनके बीच चौराहा न बने। Router वही चौराहा है।", need: "एक 2911 router, दो 2960 switch, चार PC और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक स्कूल में शिक्षकों का एक नेटवर्क है और छात्रों का दूसरा। Switch सिर्फ़ एक ही नेटवर्क के डिवाइस जोड़ता है। तो शिक्षक छात्र को फ़ाइल कैसे भेजे? दोनों के बीच खड़ा होने वाला एक डिवाइस चाहिए।", w: ["शिक्षक", "छात्र", "पार कैसे जाएँ?"] },
        { t: "दो गलियाँ और एक चौराहा", say: "दो गलियाँ सोचिए। अपनी गली में आप किसी भी घर तक ख़ुद चले जाते हैं। दूसरी गली में जाने के लिए चौराहे से गुज़रना पड़ता है। चौराहा दोनों गलियों को छूता है। Router यही चौराहा है।", w: ["गली 1", "गली 2", "चौराहा"] },
        { t: "एक router, दो पते", say: "Router का एक पैर हर नेटवर्क में होता है। हर पैर एक पोर्ट है और हर पोर्ट का अपना पता है। नेटवर्क 1 में router का पता 192.168.1.1 है। नेटवर्क 2 में उसी router का पता 192.168.2.1 है।", w: ["नेटवर्क 1", "नेटवर्क 2"] },
        { t: "Default gateway", say: "PC पहले पूछता है: क्या यह पता मेरी गली का है? हाँ, तो वह संदेश सीधे भेजता है। नहीं, तो वह संदेश default gateway को देता है। यह उसकी अपनी गली में router का पता है।", w: ["मेरी गली?", "हाँ: सीधे भेजो", "नहीं: gateway को दो"] },
        { t: "Router पर नया लिफ़ाफ़ा", say: "अंदर की चिट्ठी वही रहती है: PC0 से PC2 तक। पर MAC पतों वाला बाहरी लिफ़ाफ़ा सिर्फ़ एक गली के लिए होता है। Router पुराना लिफ़ाफ़ा उतारता है और नया चढ़ाता है।", w: ["पुराना लिफ़ाफ़ा", "नया लिफ़ाफ़ा", "अंदर की चिट्ठी वही रहती है"] },
        { t: "हमारी योजना", say: "हम दो नेटवर्क बनाएँगे, देखेंगे कि वे बात नहीं कर पाते, फिर बीच का router सेट करेंगे।", w: ["दो नेटवर्क बनाएँ", "पार ping करें: नहीं चलता", "Router को दो पते दें", "फिर ping करें, अंदर देखें"] }
      ],
      steps: [
        { t: "डिवाइस रखें", do: ["ऊपर एक 2911 router रखें।", "उसके नीचे दो 2960 switch रखें।", "हर switch के नीचे दो PC रखें।"], why: "बाईं ओर नेटवर्क 1 होगा। दाईं ओर नेटवर्क 2 होगा।" },
        { t: "PC जोड़ें", do: ["Straight-through केबल लें।", "PC0 और PC1 को Switch0 से जोड़ें।", "PC2 और PC3 को Switch1 से जोड़ें। कोई भी ख़ाली FastEthernet पोर्ट ठीक है।"], why: "अब दो छोटे नेटवर्क हैं। उन्हें अभी कुछ नहीं जोड़ता।" },
        { t: "पहला switch router से जोड़ें", do: ["फिर से straight-through केबल लें।", "Switch0 पर क्लिक करें और ख़ाली पोर्ट चुनें।", "Router0 पर क्लिक करें और GigabitEthernet0/0 चुनें।"], why: "GigabitEthernet0/0 नेटवर्क 1 में router का पैर होगा।" },
        { t: "दूसरा switch जोड़ें", do: ["Switch1 को router के GigabitEthernet0/1 से जोड़ें।", "लाल निशान देखें।"], why: "यहाँ लाल होना सामान्य है। Router के पोर्ट तब तक बंद रहते हैं, जब तक आप उन्हें चालू न करें।" },
        { t: "PC0 को पता और gateway दें", do: ["PC0, Desktop, IP Configuration खोलें।", "IPv4 Address: 192.168.1.10", "Default Gateway: 192.168.1.1", "PC1 पर 192.168.1.11 और वही gateway लिखें।"], why: "Gateway वह पता है जो इस नेटवर्क में router को मिलेगा। PC दूसरे नेटवर्क का सब कुछ वहीं भेजता है।" },
        { t: "दूसरी तरफ़", do: ["PC2 पर 192.168.2.10 और gateway 192.168.2.1 लिखें", "PC3 पर 192.168.2.11 और वही gateway लिखें।"], why: "यहाँ तीसरा नंबर 2 है, यानी यह दूसरी गली है। इसका gateway भी इसी गली में है।" },
        { t: "अपने नेटवर्क में ping करें", do: ["PC0 पर Command Prompt खोलें।", "कमांड लिखें।"], why: "यह router के बिना भी चलता है, क्योंकि दोनों PC एक ही नेटवर्क में हैं।" },
        { t: "दूसरे नेटवर्क को ping करें", do: ["कमांड लिखें।"], why: "Request timed out। PC0 संदेश अपने gateway को देना चाहता है, पर router अभी तैयार नहीं है।" },
        { t: "पहला पैर सेट करें", do: ["Router0 पर क्लिक करें और CLI टैब खोलें।", "no लिखें, फिर Enter दबाएँ।", "कमांड लिखें।"], why: "अब router नेटवर्क 1 में रहता है। no shutdown पोर्ट को चालू करता है।" },
        { t: "दूसरा पैर सेट करें", do: ["कमांड लिखें।", "फिर end लिखें।"], why: "वही router अब नेटवर्क 2 में भी रहता है। लाल निशान चले गए।" },
        { t: "Router का नक़्शा पढ़ें", do: ["कमांड लिखें।"], why: "यह routing table है, यानी router का नक़्शा। अक्षर C का मतलब है connected। Router ने दोनों नेटवर्क ख़ुद सीख लिए, क्योंकि हर एक में उसका एक पैर है।" },
        { t: "सेव करें", do: ["कमांड लिखें। फ़ाइल का नाम पूछे, तो फिर Enter दबाएँ।"], why: "इसके बिना router बंद होते ही सब भूल जाता है।" },
        { t: "फिर से ping करें", do: ["सारे निशान हरे होने तक रुकें।", "PC0 पर वही कमांड फिर लिखें।"], why: "अब जवाब आता है। पहला संदेश खो गया, क्योंकि डिवाइस को पहले MAC पते पूछने थे। TTL 128 नहीं, 127 है, क्योंकि संदेश ने एक router पार किया।", say: ["यह दूसरी गली के लिए है।", "कृपया gateway तक।", "नया लिफ़ाफ़ा, वही चिट्ठी।", "PC2, यह आपके लिए है।"] },
        { t: "रास्ता देखें", do: ["कमांड लिखें।"], why: "सूची में हर पड़ाव दिखता है। पहला पड़ाव router है, 192.168.1.1। दूसरा पड़ाव PC2 है।" },
        { t: "PC0 किसका MAC पता जानता है?", do: ["कमांड लिखें।"], why: "सूची में PC2 नहीं है। PC0 सिर्फ़ अपने gateway का MAC पता जानता है। दूसरी गली के डिवाइस का MAC पता उसे कभी नहीं चाहिए।" },
        { t: "एक संदेश धीरे-धीरे भेजें", do: ["Simulation पर क्लिक करें और सिर्फ़ ICMP दिखाएँ।", "ऊपर बंद लिफ़ाफ़े पर, फिर PC0 पर, फिर PC2 पर क्लिक करें।", "अगले क़दम वाले बटन पर दो बार क्लिक करें।"], why: "संदेश पहले Switch0 और फिर router तक जाता है।" },
        { t: "Router पर अंदर देखें", do: ["Router पर रखे लिफ़ाफ़े पर क्लिक करें।", "बाईं और दाईं ओर Layer 2 की तुलना करें।"], why: "Layer 3 दोनों तरफ़ एक जैसा है: चिट्ठी नहीं बदली। Layer 2 अलग है: router ने नए MAC पतों वाला नया लिफ़ाफ़ा चढ़ाया।" },
        { t: "जवाब लौटता है", do: ["अगले क़दम वाला बटन दबाते रहें, जब तक संदेश घर न पहुँचे।", "सूची में यह शब्द पढ़ें: Successful।"], why: "जवाब उसी रास्ते से लौटता है। PC2 भी उसे पहले अपने gateway को देता है।", say: ["मेरा जवाब दूसरी गली के लिए है।", "कृपया gateway तक।", "फिर से नया लिफ़ाफ़ा।", "यह रहा आपका जवाब।"] }
      ],
      fix: [["PC अपने नेटवर्क तक पहुँचते हैं, दूसरे तक नहीं", "दोनों PC पर default gateway जाँचें। वह उनके अपने नेटवर्क में router का पता होना चाहिए।"], ["Router के निशान लाल ही रहते हैं", "उस interface में जाएँ और no shutdown लिखें।"], ["Router कहता है कि पता overlap करता है", "दोनों पोर्ट पर एक ही नेटवर्क का पता है। हर पोर्ट को अपना नेटवर्क चाहिए।"]],
      quiz: ["GigabitEthernet0/2 पर तीसरा नेटवर्क 192.168.3.0 जोड़ें। Router पर क्या लिखेंगे?", "interface gig0/2, फिर ip address 192.168.3.1 255.255.255.0, फिर no shutdown। नए PC का default gateway 192.168.3.1 होगा।"],
      test: [
        { q: "दो अलग नेटवर्क को कौन-सा डिवाइस जोड़ता है?", o: ["Hub", "Router", "लंबी केबल"], w: "Switch या hub एक नेटवर्क के अंदर काम करता है। Router नेटवर्कों के बीच खड़ा होता है।" },
        { q: "PC2 का default gateway क्या है?", o: ["192.168.1.1", "192.168.2.10", "192.168.2.1"], w: "यह PC2 के नेटवर्क में router का पता है।" },
        { q: "Router पार करते समय संदेश में क्या बदलता है?", o: ["MAC पते", "IP पते", "कुछ नहीं"], w: "Router नया लिफ़ाफ़ा चढ़ाता है। अंदर की चिट्ठी के IP पते वही रहते हैं।" },
        { q: "show ip route में अक्षर C का क्या मतलब है?", o: ["Closed", "Cable", "Connected"], w: "उस नेटवर्क में router का एक पोर्ट है।" },
        { q: "TTL 127 क्यों था?", o: ["संदेश ने एक router पार किया", "केबल लंबी थी", "एक संदेश खो गया"], w: "हर router TTL को 1 घटाता है।" }
      ],
      ask: [
        ["Default gateway क्या है?", "लोकल नेटवर्क में router का पता। डिवाइस दूसरे नेटवर्क के सारे संदेश इसी को भेजता है।"],
        ["Router के हर interface को IP पता क्यों चाहिए?", "हर interface अलग नेटवर्क में होता है। पता router को उस नेटवर्क का सदस्य और वहाँ के डिवाइस का gateway बनाता है।"],
        ["Packet के router पार करने पर MAC और IP पतों का क्या होता है?", "भेजने और पाने वाले के IP पते वही रहते हैं, जब तक NAT न हो। MAC पते हर link पर बदलते हैं।"],
        ["C route और L route में क्या फ़र्क़ है?", "C जुड़ा हुआ नेटवर्क है। L router के अपने interface का सटीक पता है, जो /32 के साथ दिखता है।"],
        ["पहला ping अक्सर क्यों खो जाता है?", "PC और router को पहले ARP से अगले डिवाइस का MAC पता ढूँढना होता है। इस बीच पहला संदेश time out हो सकता है।"]
      ]
    },
    bn: {
      title: "দুটি নেটওয়ার্ক জোড়া", goal: "দুটি আলাদা নেটওয়ার্ক router দিয়ে জুড়ুন, যাতে একটির PC অন্যটির PC-র সঙ্গে কথা বলতে পারে।",
      example: "দুটি রাস্তা আলাদাই থাকে, যতক্ষণ না তাদের মাঝে একটি মোড় তৈরি হয়। Router হলো সেই মোড়।", need: "একটি 2911 router, দুটি 2960 switch, চারটি PC আর straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি স্কুলে শিক্ষকদের একটি নেটওয়ার্ক, ছাত্রদের আরেকটি। Switch শুধু একটি নেটওয়ার্কের ভেতরের ডিভাইস জোড়ে। তাহলে শিক্ষক ছাত্রকে ফাইল পাঠাবেন কীভাবে? দুটির মাঝখানে দাঁড়ানোর মতো একটি ডিভাইস চাই।", w: ["শিক্ষক", "ছাত্র", "পার হব কীভাবে?"] },
        { t: "দুটি রাস্তা আর একটি মোড়", say: "দুটি রাস্তার কথা ভাবুন। নিজের রাস্তায় আপনি যেকোনো বাড়িতে নিজেই যেতে পারেন। অন্য রাস্তায় যেতে হলে মোড় পার হতে হয়। মোড়টি দুটি রাস্তাকেই ছুঁয়ে আছে। Router হলো এই মোড়।", w: ["রাস্তা 1", "রাস্তা 2", "মোড়"] },
        { t: "একটি router, দুটি ঠিকানা", say: "প্রতিটি নেটওয়ার্কে router-এর একটি করে পা থাকে। প্রতিটি পা একটি পোর্ট, আর প্রতিটি পোর্টের নিজের ঠিকানা আছে। নেটওয়ার্ক 1-এ router-এর ঠিকানা 192.168.1.1। নেটওয়ার্ক 2-এ সেই একই router-এর ঠিকানা 192.168.2.1।", w: ["নেটওয়ার্ক 1", "নেটওয়ার্ক 2"] },
        { t: "Default gateway", say: "PC আগে জিজ্ঞেস করে: এই ঠিকানা কি আমার রাস্তার? হ্যাঁ হলে সে বার্তা সরাসরি পাঠায়। না হলে সে বার্তাটি default gateway-কে দেয়। সেটি তার নিজের রাস্তায় router-এর ঠিকানা।", w: ["আমার রাস্তা?", "হ্যাঁ: সরাসরি পাঠাও", "না: gateway-কে দাও"] },
        { t: "Router-এ নতুন খাম", say: "ভেতরের চিঠি একই থাকে: PC0 থেকে PC2। কিন্তু MAC ঠিকানা লেখা বাইরের খামটি শুধু একটি রাস্তার জন্য। Router পুরোনো খাম খুলে নতুন খাম পরায়।", w: ["পুরোনো খাম", "নতুন খাম", "ভেতরের চিঠি একই থাকে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি নেটওয়ার্ক বানাব, দেখব তারা কথা বলতে পারে না, তারপর মাঝের router সেট করব।", w: ["দুটি নেটওয়ার্ক বানান", "ওপারে ping: চলে না", "Router-কে দুটি ঠিকানা দিন", "আবার ping, ভেতরে দেখুন"] }
      ],
      steps: [
        { t: "ডিভাইস বসান", do: ["উপরে একটি 2911 router বসান।", "তার নিচে দুটি 2960 switch বসান।", "প্রতিটি switch-এর নিচে দুটি PC বসান।"], why: "বাঁ দিকে হবে নেটওয়ার্ক 1। ডান দিকে হবে নেটওয়ার্ক 2।" },
        { t: "PC জুড়ুন", do: ["Straight-through কেবল নিন।", "PC0 আর PC1-কে Switch0-তে জুড়ুন।", "PC2 আর PC3-কে Switch1-এ জুড়ুন। যেকোনো খালি FastEthernet পোর্ট চলবে।"], why: "এখন দুটি ছোট নেটওয়ার্ক আছে। এখনও কিছুই তাদের জোড়েনি।" },
        { t: "প্রথম switch router-এ জুড়ুন", do: ["আবার straight-through কেবল নিন।", "Switch0-তে ক্লিক করে খালি পোর্ট বাছুন।", "Router0-তে ক্লিক করে GigabitEthernet0/0 বাছুন।"], why: "GigabitEthernet0/0 হবে নেটওয়ার্ক 1-এ router-এর পা।" },
        { t: "দ্বিতীয় switch জুড়ুন", do: ["Switch1-কে router-এর GigabitEthernet0/1-এ জুড়ুন।", "লাল চিহ্নগুলো দেখুন।"], why: "এখানে লাল থাকা স্বাভাবিক। আপনি চালু না করা পর্যন্ত router-এর পোর্ট বন্ধ থাকে।" },
        { t: "PC0-কে ঠিকানা আর gateway দিন", do: ["PC0, Desktop, IP Configuration খুলুন।", "IPv4 Address: 192.168.1.10", "Default Gateway: 192.168.1.1", "PC1-এ 192.168.1.11 আর একই gateway লিখুন।"], why: "Gateway হলো সেই ঠিকানা, যা এই নেটওয়ার্কে router পাবে। অন্য নেটওয়ার্কের সব কিছু PC সেখানেই পাঠায়।" },
        { t: "অন্য দিক", do: ["PC2-তে 192.168.2.10 আর gateway 192.168.2.1 লিখুন", "PC3-তে 192.168.2.11 আর একই gateway লিখুন।"], why: "এখানে তৃতীয় সংখ্যাটি 2, তাই এটি অন্য রাস্তা। এর gateway-ও এই রাস্তাতেই আছে।" },
        { t: "নিজের নেটওয়ার্কে ping করুন", do: ["PC0-তে Command Prompt খুলুন।", "কমান্ডটি লিখুন।"], why: "এটি router ছাড়াই চলে, কারণ দুটি PC একই নেটওয়ার্কে আছে।" },
        { t: "অন্য নেটওয়ার্কে ping করুন", do: ["কমান্ডটি লিখুন।"], why: "Request timed out। PC0 বার্তাটি তার gateway-কে দিতে চায়, কিন্তু router এখনও তৈরি নয়।" },
        { t: "প্রথম পা সেট করুন", do: ["Router0-তে ক্লিক করে CLI ট্যাব খুলুন।", "no লিখুন, তারপর Enter চাপুন।", "কমান্ডগুলো লিখুন।"], why: "Router এখন নেটওয়ার্ক 1-এ আছে। no shutdown পোর্টটি চালু করে।" },
        { t: "দ্বিতীয় পা সেট করুন", do: ["কমান্ডগুলো লিখুন।", "তারপর end লিখুন।"], why: "সেই একই router এখন নেটওয়ার্ক 2-তেও আছে। লাল চিহ্ন আর নেই।" },
        { t: "Router-এর মানচিত্র পড়ুন", do: ["কমান্ডটি লিখুন।"], why: "এটি routing table, মানে router-এর মানচিত্র। C অক্ষরের মানে connected। Router দুটি নেটওয়ার্কই নিজে শিখেছে, কারণ প্রতিটিতে তার একটি পা আছে।" },
        { t: "সেভ করুন", do: ["কমান্ডটি লিখুন। ফাইলের নাম চাইলে আবার Enter চাপুন।"], why: "এটি না করলে বন্ধ হলেই router সব ভুলে যায়।" },
        { t: "আবার ping করুন", do: ["সব চিহ্ন সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।", "PC0-তে আগের কমান্ডটিই আবার লিখুন।"], why: "এবার উত্তর আসে। প্রথম বার্তাটি হারিয়ে গেছে, কারণ ডিভাইসগুলোকে আগে MAC ঠিকানা জানতে হয়েছে। TTL 128 নয়, 127, কারণ বার্তাটি একটি router পার হয়েছে।", say: ["এটি অন্য রাস্তার জন্য।", "Gateway-তে দিন, দয়া করে।", "নতুন খাম, একই চিঠি।", "PC2, এটি আপনার জন্য।"] },
        { t: "পথটি দেখুন", do: ["কমান্ডটি লিখুন।"], why: "তালিকায় প্রতিটি থামার জায়গা দেখা যায়। প্রথমটি router, 192.168.1.1। দ্বিতীয়টি PC2।" },
        { t: "PC0 কার MAC ঠিকানা জানে?", do: ["কমান্ডটি লিখুন।"], why: "তালিকায় PC2 নেই। PC0 শুধু তার gateway-র MAC ঠিকানা জানে। অন্য রাস্তার ডিভাইসের MAC ঠিকানা তার কখনও লাগে না।" },
        { t: "একটি বার্তা ধীরে পাঠান", do: ["Simulation-এ ক্লিক করে শুধু ICMP দেখান।", "উপরে বন্ধ খামে, তারপর PC0-তে, তারপর PC2-তে ক্লিক করুন।", "পরের ধাপের বোতামে দুবার ক্লিক করুন।"], why: "বার্তাটি প্রথমে Switch0-তে, তারপর router-এ যায়।" },
        { t: "Router-এ ভেতরে দেখুন", do: ["Router-এর খামে ক্লিক করুন।", "বাঁ দিক আর ডান দিকের Layer 2 তুলনা করুন।"], why: "Layer 3 দুদিকেই এক: চিঠি বদলায়নি। Layer 2 আলাদা: router নতুন MAC ঠিকানা লেখা নতুন খাম পরিয়েছে।" },
        { t: "উত্তর ফিরে আসে", do: ["বার্তা ঘরে না ফেরা পর্যন্ত পরের ধাপের বোতামে ক্লিক করতে থাকুন।", "তালিকায় এই শব্দটি পড়ুন: Successful।"], why: "উত্তর একই পথে ফেরে। PC2-ও আগে সেটি নিজের gateway-কে দেয়।", say: ["আমার উত্তর অন্য রাস্তার জন্য।", "Gateway-তে দিন, দয়া করে।", "আবার নতুন খাম।", "এই নিন আপনার উত্তর।"] }
      ],
      fix: [["PC নিজের নেটওয়ার্কে পৌঁছায়, অন্যটিতে নয়", "দুটি PC-তেই default gateway দেখুন। সেটি তাদের নিজের নেটওয়ার্কে router-এর ঠিকানা হতে হবে।"], ["Router-এর চিহ্ন লালই থাকে", "সেই interface-এ গিয়ে no shutdown লিখুন।"], ["Router বলে ঠিকানা overlap করছে", "দুটি পোর্টে একই নেটওয়ার্কের ঠিকানা আছে। প্রতিটি পোর্টের নিজের নেটওয়ার্ক লাগে।"]],
      quiz: ["GigabitEthernet0/2-তে তৃতীয় নেটওয়ার্ক 192.168.3.0 জুড়ুন। Router-এ কী লিখবেন?", "interface gig0/2, তারপর ip address 192.168.3.1 255.255.255.0, তারপর no shutdown। নতুন PC-গুলোর default gateway হবে 192.168.3.1।"],
      test: [
        { q: "কোন ডিভাইস দুটি আলাদা নেটওয়ার্ক জোড়ে?", o: ["Hub", "Router", "লম্বা কেবল"], w: "Switch বা hub একটি নেটওয়ার্কের ভেতরে কাজ করে। Router দাঁড়ায় নেটওয়ার্কগুলোর মাঝে।" },
        { q: "PC2-র default gateway কী?", o: ["192.168.1.1", "192.168.2.10", "192.168.2.1"], w: "এটি PC2-র নেটওয়ার্কে router-এর ঠিকানা।" },
        { q: "Router পার হওয়ার সময় বার্তায় কী বদলায়?", o: ["MAC ঠিকানা", "IP ঠিকানা", "কিছুই না"], w: "Router নতুন খাম পরায়। ভেতরের চিঠির IP ঠিকানা একই থাকে।" },
        { q: "show ip route-এ C অক্ষরের মানে কী?", o: ["Closed", "Cable", "Connected"], w: "সেই নেটওয়ার্কে router-এর একটি পোর্ট আছে।" },
        { q: "TTL 127 কেন ছিল?", o: ["বার্তাটি একটি router পার হয়েছে", "কেবল লম্বা ছিল", "একটি বার্তা হারিয়েছে"], w: "প্রতিটি router TTL 1 কমায়।" }
      ],
      ask: [
        ["Default gateway কী?", "লোকাল নেটওয়ার্কে router-এর ঠিকানা। অন্য নেটওয়ার্কের সব বার্তা ডিভাইস এখানেই পাঠায়।"],
        ["Router-এর প্রতিটি interface-এ IP ঠিকানা কেন লাগে?", "প্রতিটি interface আলাদা নেটওয়ার্কে থাকে। ঠিকানা থাকলে router সেই নেটওয়ার্কের সদস্য আর সেখানকার ডিভাইসের gateway হয়।"],
        ["Packet router পার হলে MAC আর IP ঠিকানার কী হয়?", "NAT না থাকলে প্রেরক আর প্রাপকের IP ঠিকানা একই থাকে। MAC ঠিকানা প্রতিটি link-এ বদলে যায়।"],
        ["C route আর L route-এর পার্থক্য কী?", "C হলো সরাসরি যুক্ত নেটওয়ার্ক। L হলো router-এর নিজের interface-এর নির্দিষ্ট ঠিকানা, যা /32 দিয়ে দেখানো হয়।"],
        ["প্রথম ping প্রায়ই হারিয়ে যায় কেন?", "PC আর router-কে আগে ARP দিয়ে পরের ডিভাইসের MAC ঠিকানা খুঁজতে হয়। সেই সময়ে প্রথম বার্তাটি time out হতে পারে।"]
      ]
    }
  };
}
