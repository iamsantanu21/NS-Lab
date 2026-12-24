{
  const D = ["Switch0", "PC0", "PC1", "link"], FULL = [...D, "PC0.ip", "PC1.ip"], ALL = [...FULL, "Switch0.ip"];
  const A = "00D0.BC36.4539", G1 = "0002.1623.6001", G2 = "0002.1623.6002", B = "0002.4AC0.125E", IA = "192.168.10.10", IB = "192.168.20.10";
  window.LAB = {
    title: "Layer 3 switch routing",
    goal: "Let two VLANs talk to each other with one switch and no router.",
    example: "In the last lab every letter went down to the reception. Now each floor has a door to the other floor. The letter goes straight through, and nobody waits for the lift.",
    need: "One 3560 multilayer switch, two PCs and straight-through cables",
    file: "25-layer3-switch.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 320, y: 104, kind: "switch", ip: "192.168.10.1 | 192.168.20.1", mac: G1 },
      PC0: { x: 150, y: 186, ip: IA, mac: A }, PC1: { x: 490, y: 186, ip: IB, mac: B }
    },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "In Lab 24 every message between two VLANs went up to the router and came down again on the same cable. With two PCs this is fine. With five hundred PCs the cable is full, and everybody waits. Can we do it without the long way?", w: ["2 PCs: fine", "500 PCs: a traffic jam"],
        draw: [{ k: "router", x: 130, y: 120, t: "Router0", at: .4 }, { k: "sw", x: 510, y: 120, t: "Switch0", at: .8 }, { k: "line", x: 195, y: 120, x2: 445, y2: 120, at: 1.2 }, { k: "go", icon: "letter", x: 440, y: 90, x2: 200, y2: 90, at: 3 }, { k: "go", icon: "letter", x: 200, y: 155, x2: 440, y2: 155, at: 5 }, { k: "row", x: 200, y: 240, t: 0, at: 6 }, { k: "row", x: 200, y: 310, no: true, t: 1, at: 8 }] },
      { t: "A door between the floors", say: "Think of the office with two floors and one lift again. In the morning there is a long queue at the lift. So the company builds a stair with a door between the floors. Now you carry the letter to the other floor yourself. The lift is not needed.", w: ["Floor 1", "Floor 2", "Door"],
        draw: [{ k: "house", x: 130, y: 180, t: 0, z: 1.1, at: .4 }, { k: "house", x: 510, y: 180, t: 1, z: 1.1, at: .8 }, { k: "part", x: 320, y: 190, w: 110, h: 90, t: 2, at: 6 }, { k: "go", icon: "letter", x: 190, y: 120, x2: 450, y2: 120, at: 9 }] },
      { t: "A switch that can also route", say: "A normal switch works in layer 2. It only knows MAC addresses. A layer 3 switch also knows IP addresses. So it can do the work of a router between the VLANs. It has a router inside, and this router is very fast.", w: ["Layer 2: MAC addresses", "Layer 3: IP addresses too"],
        draw: [{ k: "win", x: 320, y: 120, w: 390, h: 130, t: "", at: .4 }, { k: "sw", x: 228, y: 120, t: "Switch", at: 1 }, { k: "router", x: 412, y: 120, t: "Router", at: 10 }, { k: "row", x: 200, y: 245, t: 0, at: 2 }, { k: "row", x: 200, y: 315, t: 1, at: 6 }] },
      { t: "An address in every VLAN", say: "The switch gets one address in every VLAN. We write it on a virtual port, for example the port VLAN 10. You cannot touch this port. It lives only inside the switch. Its short name is SVI. This address is the gateway for the PCs in this VLAN.", w: ["Port VLAN 10", "Port VLAN 20", "Gateways inside the switch"],
        draw: [{ k: "sw", x: 320, y: 90, t: "Switch0", z: 1.2, at: .3 }, { k: "ip", x: 150, y: 190, net: "192.168.10", host: ".1", at: 4 }, { k: "ip", x: 490, y: 190, net: "192.168.20", host: ".1", at: 5 }, { k: "text", x: 150, y: 240, t: 0, at: 4 }, { k: "text", x: 490, y: 240, t: 1, at: 5 }, { k: "text", x: 320, y: 310, t: 2, at: 14 }] },
      { t: "One small command", say: "Routing is switched off in this switch at the start. The addresses alone do not help. We must type the command ip routing. Many people forget it. So remember: first the addresses, then ip routing.", w: ["Addresses", "ip routing", "Only addresses: no way"],
        draw: [{ k: "row", x: 220, y: 100, t: 0, at: 3 }, { k: "row", x: 220, y: 180, t: 1, at: 6 }, { k: "row", x: 220, y: 270, no: true, t: 2, at: 9 }] },
      { t: "Our plan", say: "We connect two PCs, make two VLANs, and give the switch two addresses. The first test will fail. Then we switch routing on, and test again.", w: ["Two PCs, two VLANs", "Two gateways in the switch", "Switch routing on", "Test and look inside"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Build the network", img: "01-network", hi: [65, 224, 260, 272], show: D, do: ["Open Switches and take the 3560 switch. Its picture looks different from the 2960.", "Place two PCs.", "Connect PC0 to Fa0/1 and PC1 to Fa0/2."], why: "There is no router here. In Packet Tracer this device is called Multilayer Switch. That is the same as a layer 3 switch." },
      { t: "Address of PC0", img: "02-pc0", hi: [420, 198, 650, 78], show: [...D, "PC0.ip"], do: ["Open PC0, Desktop, IP Configuration.", "Type the address 192.168.10.10 and the gateway 192.168.10.1."], why: "The same addresses as in Lab 24. For the PC it makes no difference who the gateway is." },
      { t: "Address of PC1", img: "03-pc1", hi: [420, 198, 650, 78], show: FULL, do: ["Do the same on PC1.", "Type the address 192.168.20.10 and the gateway 192.168.20.1."], why: "PC1 is in another network, so it needs another gateway." },
      { t: "Make the two VLANs", img: "04-vlans", hi: [418, 430, 446, 190], show: FULL, do: ["Open the switch and the CLI tab. Type no at the first question.", "Type the commands."], cmd: "enable\nconfigure terminal\nvlan 10\nname SALES\nvlan 20\nname OFFICE\ninterface fa0/1\nswitchport mode access\nswitchport access vlan 10\ninterface fa0/2\nswitchport mode access\nswitchport access vlan 20", why: "This part is the same on every switch. PC0 is in the sales team, PC1 is in the office team." },
      { t: "Give the switch two gateways", img: "05-gateways", hi: [418, 361, 560, 216], show: ALL, do: ["Type the commands."], cmd: "interface vlan 10\nip address 192.168.10.1 255.255.255.0\ninterface vlan 20\nip address 192.168.20.1 255.255.255.0\nend", why: "These are the two virtual ports. They come up at once, because each VLAN already exists and has a PC that is on." },
      { t: "The first test fails", img: "06-fail", hi: [421, 154, 430, 358], show: ALL, do: ["Open the Command Prompt on PC0.", "Ping the gateway, then ping PC1."], cmd: "ping 192.168.10.1\nping 192.168.20.10", why: "The gateway answers, but PC1 does not. The switch has both addresses, but it may not carry messages from one network to the other yet." },
      { t: "Switch routing on", img: "07-routing", hi: [418, 486, 446, 134], show: ALL, do: ["Type the commands on the switch."], cmd: "configure terminal\nip routing\nend\nwrite memory", why: "Two small words, ip routing. Now the switch works as a router too. A 2960 with normal settings cannot do this." },
      { t: "Look at the route table", img: "08-routes", hi: [418, 416, 575, 192], show: ALL, do: ["Type the command."], cmd: "show ip route", why: "The letter C means connected. The switch knows both networks, one on VLAN 10 and one on VLAN 20. This is a table that you normally see on a router." },
      { t: "Now they can talk", img: "09-works", hi: [421, 264, 430, 386], show: ALL, do: ["Ping PC1 from PC0 again.", "If the first answer is missing, ping one more time."], cmd: "ping 192.168.20.10", why: "All answers come. TTL is 127, so a router was on the way. This router is inside the switch.",
        flow: [["PC0", "Switch0", "ICMP", "PC1 is not in my network. I ask my gateway.", "req", ["PC0", "PC1"], [A, G1, 128, IA, IB]], ["Switch0", "PC1", "ICMP", "I am the gateway. I send it on in VLAN 20.", "req", ["PC0", "PC1"], [G2, B, 127, IA, IB]], ["PC1", "Switch0", "ICMP", "I am here!", "rep", ["PC1", "PC0"], [B, G2, 128, IB, IA]], ["Switch0", "PC0", "ICMP", "Here is your answer.", "rep", ["PC1", "PC0"], [G1, A, 127, IB, IA]]] },
      { t: "See the way", img: "10-path", hi: [421, 474, 430, 120], show: ALL, do: ["Type the command on PC0."], cmd: "tracert 192.168.20.10", why: "Line 1 is the switch, line 2 is PC1. It looks the same as with a real router. But there is no cable up and down." },
      { t: "Look inside the switch", img: "11-inside", hi: [411, 180, 544, 180], show: ALL, do: ["Change to Simulation and send one message from PC0 to PC1.", "Click the line of the packet that came to the switch."], why: "Left is the packet that comes in on Fa0/1, right is the packet that goes out on Fa0/2. The IP addresses stay the same and the MAC addresses are new. A normal switch never changes the MAC addresses. So here you see the router at work.",
        flow: [["PC0", "Switch0", "ICMP", "In: to the gateway of VLAN 10.", "req", ["PC0", "PC1"], [A, G1, 128, IA, IB]], ["Switch0", "PC1", "ICMP", "Out: from the gateway of VLAN 20.", "req", ["PC0", "PC1"], [G2, B, 127, IA, IB]]] }
    ],
    fix: [["The PC reaches its gateway, but not the other VLAN", "Type ip routing on the switch. Then check with show ip route that both networks are there."], ["The virtual port VLAN 10 stays down", "The VLAN must exist, and at least one port in it must be on. Check with show vlan brief."], ["The switch does not know the command ip routing", "You took a 2960. Take a 3560 or a 3650."]],
    quiz: ["Add VLAN 30 for guests with one PC on Fa0/3 and the network 192.168.30.0. What do you type on the switch?", "vlan 30, then put Fa0/3 in VLAN 30, then interface vlan 30 and ip address 192.168.30.1 255.255.255.0. You do not type ip routing again, it is already on."],
    test: [
      { q: "What can a layer 3 switch do that a normal switch cannot?", o: ["Send messages between VLANs", "Connect PCs", "Learn MAC addresses"], a: 0, w: "It has a router inside." },
      { q: "What is the port VLAN 10?", o: ["Port number 10", "A cable", "A virtual port inside the switch"], a: 2, w: "You cannot touch it. It is called SVI." },
      { q: "Which command switches routing on?", o: ["no shutdown", "ip routing", "switchport mode trunk"], a: 1, w: "Many people forget it." },
      { q: "The gateway answers, but the other VLAN does not. What is missing?", o: ["ip routing", "A longer cable", "A second switch"], a: 0, w: "The addresses alone are not enough." },
      { q: "Why is it faster than router-on-a-stick?", o: ["The PCs are newer", "It has no VLANs", "The message does not go to a router and back"], a: 2, w: "All the work is done inside the switch." }
    ],
    ask: [
      ["What is an SVI?", "A switch virtual interface. It is a virtual port of the switch in one VLAN with an IP address. It is used as the gateway of the VLAN, or to manage the switch."],
      ["When is an SVI up?", "The VLAN must exist and be active, at least one port in this VLAN must be up, and the SVI must not be shut down."],
      ["Router-on-a-stick or layer 3 switch?", "Router-on-a-stick is cheap and good for a small office. A layer 3 switch routes in hardware, so it is much faster and has no single cable that gets full. Big networks use it."],
      ["What is a routed port?", "A real switch port with the command no switchport. It belongs to no VLAN and gets its own IP address, like a router port. It is often used for the cable to a router."],
      ["Does a layer 3 switch replace every router?", "No. A router has things that many of these switches do not have, for example WAN ports, NAT and VPN. So the way to the internet usually goes through a router or a firewall."]
    ],
    hi: {
      title: "Layer 3 switch से routing", goal: "एक ही switch से, बिना राउटर के, दो VLAN की आपस में बात करवाएँ।",
      example: "पिछली lab में हर चिट्ठी नीचे रिसेप्शन तक जाती थी। अब हर मंज़िल से दूसरी मंज़िल के लिए एक दरवाज़ा है। चिट्ठी सीधे चली जाती है, और कोई लिफ़्ट का इंतज़ार नहीं करता।", need: "एक 3560 multilayer switch, दो PC और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 24 में दो VLAN के बीच का हर संदेश ऊपर राउटर तक जाता था और उसी केबल से नीचे आता था। दो PC के लिए यह ठीक है। पाँच सौ PC हों, तो केबल भर जाती है और सब इंतज़ार करते हैं। क्या यह लंबा रास्ता छोड़ा जा सकता है?", w: ["2 PC: ठीक है", "500 PC: भारी जाम"] },
        { t: "मंज़िलों के बीच एक दरवाज़ा", say: "फिर से दो मंज़िल और एक लिफ़्ट वाला दफ़्तर सोचिए। सुबह लिफ़्ट पर लंबी लाइन लगती है। इसलिए कंपनी मंज़िलों के बीच सीढ़ी और एक दरवाज़ा बनाती है। अब आप चिट्ठी ख़ुद दूसरी मंज़िल पर ले जाते हैं। लिफ़्ट की ज़रूरत नहीं।", w: ["मंज़िल 1", "मंज़िल 2", "दरवाज़ा"] },
        { t: "Switch जो राउटर भी है", say: "साधारण switch layer 2 में काम करता है। वह सिर्फ़ MAC पते जानता है। Layer 3 switch IP पते भी जानता है। इसलिए वह VLAN के बीच राउटर का काम कर सकता है। उसके अंदर एक राउटर है, और वह बहुत तेज़ है।", w: ["Layer 2: MAC पते", "Layer 3: IP पते भी"] },
        { t: "हर VLAN में एक पता", say: "Switch को हर VLAN में एक पता मिलता है। हम उसे एक virtual पोर्ट पर लिखते हैं, जैसे पोर्ट VLAN 10। इस पोर्ट को आप छू नहीं सकते। यह सिर्फ़ switch के अंदर रहता है। इसका छोटा नाम SVI है। यही पता उस VLAN के PC का gateway है।", w: ["पोर्ट VLAN 10", "पोर्ट VLAN 20", "Gateway switch के अंदर हैं"] },
        { t: "एक छोटी कमांड", say: "शुरू में इस switch में routing बंद रहती है। सिर्फ़ पते लिखने से काम नहीं चलता। हमें ip routing कमांड लिखनी होती है। बहुत लोग इसे भूल जाते हैं। इसलिए याद रखें: पहले पते, फिर ip routing।", w: ["पते", "ip routing", "सिर्फ़ पते: रास्ता नहीं"] },
        { t: "हमारी योजना", say: "हम दो PC जोड़ेंगे, दो VLAN बनाएँगे, और switch को दो पते देंगे। पहली जाँच असफल होगी। फिर हम routing चालू करेंगे और दोबारा जाँचेंगे।", w: ["दो PC, दो VLAN", "Switch में दो gateway", "Routing चालू करें", "जाँचें और अंदर देखें"] }
      ],
      steps: [
        { t: "नेटवर्क बनाएँ", do: ["Switches खोलें और 3560 switch लें। उसका चित्र 2960 से अलग दिखता है।", "दो PC रखें।", "PC0 को Fa0/1 से और PC1 को Fa0/2 से जोड़ें।"], why: "यहाँ कोई राउटर नहीं है। Packet Tracer में इस डिवाइस का नाम Multilayer Switch है। यह layer 3 switch ही है।" },
        { t: "PC0 का पता", do: ["PC0, Desktop, IP Configuration खोलें।", "पता 192.168.10.10 और gateway 192.168.10.1 लिखें।"], why: "पते Lab 24 जैसे ही हैं। PC को इससे फ़र्क़ नहीं पड़ता कि gateway कौन है।" },
        { t: "PC1 का पता", do: ["PC1 पर भी यही करें।", "पता 192.168.20.10 और gateway 192.168.20.1 लिखें।"], why: "PC1 दूसरे नेटवर्क में है, इसलिए उसे दूसरा gateway चाहिए।" },
        { t: "दो VLAN बनाएँ", do: ["Switch और CLI टैब खोलें। पहले सवाल पर no लिखें।", "कमांड लिखें।"], why: "यह हिस्सा हर switch पर एक जैसा है। PC0 sales टीम में है, PC1 office टीम में।" },
        { t: "Switch को दो gateway दें", do: ["कमांड लिखें।"], why: "ये दो virtual पोर्ट हैं। ये तुरंत चालू हो जाते हैं, क्योंकि दोनों VLAN पहले से हैं और उनमें एक चालू PC है।" },
        { t: "पहली जाँच असफल", do: ["PC0 पर Command Prompt खोलें।", "पहले gateway को ping करें, फिर PC1 को।"], why: "Gateway जवाब देता है, पर PC1 नहीं। Switch के पास दोनों पते हैं, पर वह अभी एक नेटवर्क का संदेश दूसरे में नहीं ले जाता।" },
        { t: "Routing चालू करें", do: ["Switch पर कमांड लिखें।"], why: "बस दो छोटे शब्द, ip routing। अब switch राउटर का काम भी करता है। साधारण सेटिंग वाला 2960 यह नहीं कर सकता।" },
        { t: "रास्तों की सूची देखें", do: ["कमांड लिखें।"], why: "अक्षर C का मतलब है जुड़ा हुआ। Switch दोनों नेटवर्क जानता है, एक VLAN 10 पर और एक VLAN 20 पर। ऐसी सूची आम तौर पर राउटर पर दिखती है।" },
        { t: "अब वे बात कर सकते हैं", do: ["PC0 से PC1 को फिर ping करें।", "पहला जवाब न आए, तो एक बार और ping करें।"], why: "सारे जवाब आ गए। TTL 127 है, यानी रास्ते में एक राउटर था। यह राउटर switch के अंदर है।", say: ["PC1 मेरे नेटवर्क में नहीं है। मैं अपने gateway से कहता हूँ।", "Gateway मैं हूँ। मैं इसे VLAN 20 में भेजता हूँ।", "मैं यहाँ हूँ!", "यह रहा आपका जवाब।"] },
        { t: "रास्ता देखें", do: ["PC0 पर कमांड लिखें।"], why: "लाइन 1 switch है, लाइन 2 PC1 है। असली राउटर के साथ भी ऐसा ही दिखता है। पर यहाँ ऊपर-नीचे जाने वाली केबल नहीं है।" },
        { t: "Switch के अंदर देखें", do: ["Simulation में जाएँ और PC0 से PC1 को एक संदेश भेजें।", "Switch पर पहुँचे packet की लाइन पर क्लिक करें।"], why: "बाईं ओर Fa0/1 से अंदर आता packet है, दाईं ओर Fa0/2 से बाहर जाता packet। IP पते वही रहते हैं और MAC पते नए हैं। साधारण switch MAC पते कभी नहीं बदलता। यानी यहाँ आप राउटर को काम करते देख रहे हैं।", say: ["अंदर: VLAN 10 के gateway के पास।", "बाहर: VLAN 20 के gateway से।"] }
      ],
      fix: [["PC अपने gateway तक पहुँचता है, पर दूसरे VLAN तक नहीं", "Switch पर ip routing लिखें। फिर show ip route से जाँचें कि दोनों नेटवर्क सूची में हैं।"], ["Virtual पोर्ट VLAN 10 बंद रहता है", "VLAN बना होना चाहिए, और उसका कम से कम एक पोर्ट चालू होना चाहिए। show vlan brief से जाँचें।"], ["Switch को ip routing कमांड नहीं पता", "आपने 2960 लिया है। 3560 या 3650 लें।"]],
      quiz: ["मेहमानों के लिए VLAN 30 जोड़ें: Fa0/3 पर एक PC और नेटवर्क 192.168.30.0। Switch पर क्या लिखेंगे?", "vlan 30, फिर Fa0/3 को VLAN 30 में रखें, फिर interface vlan 30 और ip address 192.168.30.1 255.255.255.0। ip routing दोबारा नहीं लिखना है, वह पहले से चालू है।"],
      test: [
        { q: "Layer 3 switch ऐसा क्या करता है जो साधारण switch नहीं कर सकता?", o: ["VLAN के बीच संदेश पहुँचाता है", "PC जोड़ता है", "MAC पते सीखता है"], w: "उसके अंदर एक राउटर है।" },
        { q: "पोर्ट VLAN 10 क्या है?", o: ["पोर्ट नंबर 10", "एक केबल", "Switch के अंदर एक virtual पोर्ट"], w: "इसे छू नहीं सकते। इसका नाम SVI है।" },
        { q: "कौन-सी कमांड routing चालू करती है?", o: ["no shutdown", "ip routing", "switchport mode trunk"], w: "बहुत लोग इसे भूल जाते हैं।" },
        { q: "Gateway जवाब देता है, पर दूसरा VLAN नहीं। क्या कमी है?", o: ["ip routing", "लंबी केबल", "दूसरा switch"], w: "सिर्फ़ पते काफ़ी नहीं हैं।" },
        { q: "यह router-on-a-stick से तेज़ क्यों है?", o: ["PC नए हैं", "इसमें VLAN नहीं हैं", "संदेश राउटर तक जाकर वापस नहीं आता"], w: "सारा काम switch के अंदर होता है।" }
      ],
      ask: [
        ["SVI क्या है?", "Switch virtual interface। यह एक VLAN में switch का virtual पोर्ट है, जिसका IP पता होता है। यह VLAN का gateway बनता है, या switch को दूर से सँभालने के काम आता है।"],
        ["SVI कब चालू होता है?", "VLAN बना और सक्रिय हो, उसका कम से कम एक पोर्ट चालू हो, और SVI ख़ुद shutdown न हो।"],
        ["Router-on-a-stick या layer 3 switch?", "Router-on-a-stick सस्ता है और छोटे दफ़्तर के लिए अच्छा है। Layer 3 switch hardware में routing करता है, इसलिए बहुत तेज़ है और कोई एक केबल नहीं भरती। बड़े नेटवर्क यही रखते हैं।"],
        ["Routed पोर्ट क्या है?", "Switch का असली पोर्ट, जिस पर no switchport कमांड लिखी हो। वह किसी VLAN में नहीं होता और राउटर के पोर्ट की तरह अपना IP पता लेता है। अक्सर राउटर वाली केबल के लिए काम आता है।"],
        ["क्या layer 3 switch हर राउटर की जगह ले सकता है?", "नहीं। राउटर में ऐसी चीज़ें होती हैं जो ऐसे कई switch में नहीं होतीं, जैसे WAN पोर्ट, NAT और VPN। इसलिए इंटरनेट का रास्ता आम तौर पर राउटर या firewall से जाता है।"]
      ]
    },
    bn: {
      title: "Layer 3 switch দিয়ে routing", goal: "একটিই switch দিয়ে, রাউটার ছাড়া, দুটি VLAN-এর মধ্যে কথা বলান।",
      example: "আগের lab-এ প্রতিটি চিঠি নিচে রিসেপশন পর্যন্ত যেত। এখন এক তলা থেকে অন্য তলায় যাওয়ার একটি দরজা আছে। চিঠি সোজা চলে যায়, আর কেউ লিফটের জন্য অপেক্ষা করে না।", need: "একটি 3560 multilayer switch, দুটি PC আর straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 24-এ দুটি VLAN-এর মধ্যের প্রতিটি বার্তা উপরে রাউটারে যেত, আর একই কেবলে নেমে আসত। দুটি PC হলে ঠিক আছে। পাঁচশো PC হলে কেবল ভরে যায়, আর সবাই অপেক্ষা করে। এই লম্বা পথ কি বাদ দেওয়া যায়?", w: ["2টি PC: ঠিক আছে", "500টি PC: বিরাট জ্যাম"] },
        { t: "দুই তলার মাঝে একটি দরজা", say: "আবার দুই তলা আর এক লিফটের অফিসটি ভাবুন। সকালে লিফটের সামনে লম্বা লাইন পড়ে। তাই কোম্পানি দুই তলার মাঝে সিঁড়ি আর একটি দরজা বানায়। এখন আপনি নিজেই চিঠি অন্য তলায় নিয়ে যান। লিফট লাগে না।", w: ["তলা 1", "তলা 2", "দরজা"] },
        { t: "যে switch রাউটারও", say: "সাধারণ switch layer 2-তে কাজ করে। সে শুধু MAC ঠিকানা চেনে। Layer 3 switch IP ঠিকানাও চেনে। তাই সে VLAN-এর মধ্যে রাউটারের কাজ করতে পারে। তার ভিতরে একটি রাউটার আছে, আর সেটি খুব দ্রুত।", w: ["Layer 2: MAC ঠিকানা", "Layer 3: IP ঠিকানাও"] },
        { t: "প্রতিটি VLAN-এ একটি ঠিকানা", say: "Switch প্রতিটি VLAN-এ একটি ঠিকানা পায়। আমরা সেটি একটি virtual পোর্টে লিখি, যেমন পোর্ট VLAN 10। এই পোর্ট আপনি ছুঁতে পারবেন না। এটি শুধু switch-এর ভিতরে থাকে। এর ছোট নাম SVI। এই ঠিকানাই ওই VLAN-এর PC-র gateway।", w: ["পোর্ট VLAN 10", "পোর্ট VLAN 20", "Gateway switch-এর ভিতরে"] },
        { t: "একটি ছোট কমান্ড", say: "শুরুতে এই switch-এ routing বন্ধ থাকে। শুধু ঠিকানা লিখলে কাজ হয় না। আমাদের ip routing কমান্ডটি লিখতে হয়। অনেকে এটি ভুলে যান। তাই মনে রাখুন: আগে ঠিকানা, তারপর ip routing।", w: ["ঠিকানা", "ip routing", "শুধু ঠিকানা: পথ নেই"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি PC জুড়ব, দুটি VLAN বানাব, আর switch-কে দুটি ঠিকানা দেব। প্রথম পরীক্ষা ব্যর্থ হবে। তারপর routing চালু করে আবার পরীক্ষা করব।", w: ["দুটি PC, দুটি VLAN", "Switch-এ দুটি gateway", "Routing চালু করুন", "পরীক্ষা করুন, ভিতরে দেখুন"] }
      ],
      steps: [
        { t: "নেটওয়ার্ক বানান", do: ["Switches খুলে 3560 switch নিন। এর ছবি 2960-র চেয়ে আলাদা।", "দুটি PC রাখুন।", "PC0-কে Fa0/1-এ আর PC1-কে Fa0/2-তে জুড়ুন।"], why: "এখানে কোনো রাউটার নেই। Packet Tracer-এ এই ডিভাইসের নাম Multilayer Switch। এটিই layer 3 switch।" },
        { t: "PC0-র ঠিকানা", do: ["PC0, Desktop, IP Configuration খুলুন।", "ঠিকানা 192.168.10.10 আর gateway 192.168.10.1 লিখুন।"], why: "ঠিকানাগুলো Lab 24-এর মতোই। Gateway কে, তাতে PC-র কিছু আসে যায় না।" },
        { t: "PC1-এর ঠিকানা", do: ["PC1-এও একই কাজ করুন।", "ঠিকানা 192.168.20.10 আর gateway 192.168.20.1 লিখুন।"], why: "PC1 অন্য নেটওয়ার্কে আছে, তাই তার অন্য gateway লাগে।" },
        { t: "দুটি VLAN বানান", do: ["Switch আর CLI ট্যাব খুলুন। প্রথম প্রশ্নে no লিখুন।", "কমান্ডগুলো লিখুন।"], why: "এই অংশ সব switch-এ একই। PC0 আছে sales দলে, PC1 আছে office দলে।" },
        { t: "Switch-কে দুটি gateway দিন", do: ["কমান্ডগুলো লিখুন।"], why: "এগুলো দুটি virtual পোর্ট। এরা সঙ্গে সঙ্গে চালু হয়, কারণ দুটি VLAN আগে থেকেই আছে আর তাতে একটি করে চালু PC আছে।" },
        { t: "প্রথম পরীক্ষা ব্যর্থ", do: ["PC0-তে Command Prompt খুলুন।", "আগে gateway-কে ping করুন, তারপর PC1-কে।"], why: "Gateway উত্তর দেয়, কিন্তু PC1 দেয় না। Switch-এর দুটি ঠিকানাই আছে, কিন্তু সে এখনও এক নেটওয়ার্কের বার্তা অন্যটিতে নেয় না।" },
        { t: "Routing চালু করুন", do: ["Switch-এ কমান্ডগুলো লিখুন।"], why: "মাত্র দুটি ছোট শব্দ, ip routing। এখন switch রাউটারের কাজও করে। সাধারণ সেটিং-এর 2960 এটা পারে না।" },
        { t: "পথের তালিকা দেখুন", do: ["কমান্ডটি লিখুন।"], why: "C অক্ষরের মানে যুক্ত। Switch দুটি নেটওয়ার্কই চেনে, একটি VLAN 10-এ আর একটি VLAN 20-তে। এমন তালিকা সাধারণত রাউটারে দেখা যায়।" },
        { t: "এখন তারা কথা বলতে পারে", do: ["PC0 থেকে PC1-কে আবার ping করুন।", "প্রথম উত্তর না এলে আরেকবার ping করুন।"], why: "সব উত্তর এসেছে। TTL হলো 127, মানে পথে একটি রাউটার ছিল। এই রাউটার switch-এর ভিতরে।", say: ["PC1 আমার নেটওয়ার্কে নেই। আমি gateway-কে দিই।", "আমিই gateway। আমি এটি VLAN 20-তে পাঠাই।", "আমি এখানে!", "এই নিন আপনার উত্তর।"] },
        { t: "পথটি দেখুন", do: ["PC0-তে কমান্ডটি লিখুন।"], why: "লাইন 1 হলো switch, লাইন 2 হলো PC1। আসল রাউটার থাকলেও এমনই দেখায়। কিন্তু এখানে ওঠানামার কোনো কেবল নেই।" },
        { t: "Switch-এর ভিতরে দেখুন", do: ["Simulation-এ যান আর PC0 থেকে PC1-এ একটি বার্তা পাঠান।", "Switch-এ পৌঁছানো packet-এর লাইনে ক্লিক করুন।"], why: "বাঁ দিকে Fa0/1 দিয়ে ভিতরে আসা packet, ডান দিকে Fa0/2 দিয়ে বাইরে যাওয়া packet। IP ঠিকানা একই থাকে আর MAC ঠিকানা নতুন। সাধারণ switch কখনও MAC ঠিকানা বদলায় না। তাই এখানে আপনি রাউটারকে কাজ করতে দেখছেন।", say: ["ভিতরে: VLAN 10-এর gateway-র কাছে।", "বাইরে: VLAN 20-র gateway থেকে।"] }
      ],
      fix: [["PC নিজের gateway-তে পৌঁছায়, কিন্তু অন্য VLAN-এ নয়", "Switch-এ ip routing লিখুন। তারপর show ip route দিয়ে দেখুন দুটি নেটওয়ার্কই আছে কি না।"], ["Virtual পোর্ট VLAN 10 বন্ধ থাকে", "VLAN বানানো থাকতে হবে, আর তার অন্তত একটি পোর্ট চালু থাকতে হবে। show vlan brief দিয়ে দেখুন।"], ["Switch ip routing কমান্ড চেনে না", "আপনি 2960 নিয়েছেন। 3560 বা 3650 নিন।"]],
      quiz: ["অতিথিদের জন্য VLAN 30 যোগ করুন: Fa0/3-এ একটি PC আর নেটওয়ার্ক 192.168.30.0। Switch-এ কী লিখবেন?", "vlan 30, তারপর Fa0/3-কে VLAN 30-তে রাখুন, তারপর interface vlan 30 আর ip address 192.168.30.1 255.255.255.0। ip routing আবার লিখতে হবে না, সেটি আগে থেকেই চালু।"],
      test: [
        { q: "Layer 3 switch এমন কী পারে, যা সাধারণ switch পারে না?", o: ["VLAN-এর মধ্যে বার্তা পাঠাতে", "PC জুড়তে", "MAC ঠিকানা শিখতে"], w: "তার ভিতরে একটি রাউটার আছে।" },
        { q: "পোর্ট VLAN 10 কী?", o: ["10 নম্বর পোর্ট", "একটি কেবল", "Switch-এর ভিতরে একটি virtual পোর্ট"], w: "এটি ছোঁয়া যায় না। এর নাম SVI।" },
        { q: "কোন কমান্ড routing চালু করে?", o: ["no shutdown", "ip routing", "switchport mode trunk"], w: "অনেকে এটি ভুলে যান।" },
        { q: "Gateway উত্তর দেয়, কিন্তু অন্য VLAN দেয় না। কী বাকি?", o: ["ip routing", "আরও লম্বা কেবল", "দ্বিতীয় switch"], w: "শুধু ঠিকানা যথেষ্ট নয়।" },
        { q: "এটি router-on-a-stick-এর চেয়ে দ্রুত কেন?", o: ["PC-গুলো নতুন", "এতে VLAN নেই", "বার্তা রাউটার ঘুরে আসে না"], w: "সব কাজ switch-এর ভিতরেই হয়।" }
      ],
      ask: [
        ["SVI কী?", "Switch virtual interface। এটি একটি VLAN-এ switch-এর virtual পোর্ট, যার একটি IP ঠিকানা থাকে। এটি VLAN-এর gateway হয়, অথবা দূর থেকে switch সামলাতে কাজে লাগে।"],
        ["SVI কখন চালু হয়?", "VLAN বানানো আর সক্রিয় থাকতে হবে, তার অন্তত একটি পোর্ট চালু থাকতে হবে, আর SVI নিজে shutdown থাকা চলবে না।"],
        ["Router-on-a-stick নাকি layer 3 switch?", "Router-on-a-stick সস্তা আর ছোট অফিসের জন্য ভালো। Layer 3 switch hardware-এ routing করে, তাই অনেক দ্রুত, আর কোনো একটি কেবল ভরে যায় না। বড় নেটওয়ার্কে এটিই থাকে।"],
        ["Routed পোর্ট কী?", "Switch-এর আসল পোর্ট, যেখানে no switchport কমান্ড দেওয়া আছে। এটি কোনো VLAN-এ থাকে না আর রাউটারের পোর্টের মতো নিজের IP ঠিকানা পায়। প্রায়ই রাউটারের কেবলের জন্য ব্যবহার হয়।"],
        ["Layer 3 switch কি সব রাউটারের জায়গা নিতে পারে?", "না। রাউটারে এমন কিছু থাকে যা এমন অনেক switch-এ থাকে না, যেমন WAN পোর্ট, NAT আর VPN। তাই ইন্টারনেটের পথ সাধারণত রাউটার বা firewall দিয়ে যায়।"]
      ]
    }
  };
}
