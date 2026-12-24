{
  const D = ["Router0", "Switch0", "PC0", "PC1", "link"], FULL = [...D, "PC0.ip", "PC1.ip"], ALL = [...FULL, "Router0.ip"], OFF = [["Router0", "Switch0"]];
  const A = "0090.2173.A8AD", R = "0009.7C09.1401", B = "0007.ECBE.6A01", IA = "192.168.10.10", IB = "192.168.20.10";
  window.LAB = {
    title: "Router-on-a-stick",
    goal: "Let two VLANs talk to each other with one router and only one cable.",
    example: "An office has two floors and one lift. A letter for the other floor goes down to the reception, gets a new floor number, and goes up again in the same lift.",
    need: "One 2911 router, one 2960 switch, two PCs and straight-through cables",
    file: "24-router-on-a-stick.pkt", audio: true, z: .72,
    nodes: {
      Router0: { x: 150, y: 104, kind: "router", ip: "192.168.10.1 | 192.168.20.1", mac: R }, Switch0: { x: 430, y: 104, kind: "switch" },
      PC0: { x: 330, y: 186, ip: IA, mac: A }, PC1: { x: 530, y: 186, ip: IB, mac: B }
    },
    links: [["Router0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "In Lab 22 we put the sales team and the office team in two VLANs. Now they are separate. That is good. But today the sales team must send a bill to the office team. A switch alone cannot do this. How do we let them talk?", w: ["Sales", "Office", "How do they talk?"],
        draw: [{ k: "pc", x: 130, y: 130, t: 0, at: .5 }, { k: "pc", x: 510, y: 130, t: 1, at: 1.2 }, { k: "row", x: 320, y: 130, no: true, at: 5 }, { k: "say", x: 320, y: 290, t: 2, at: 12 }] },
      { t: "Two floors and one lift", say: "An office has two floors and one lift. You write a letter to the other floor. It goes down in the lift to the reception. The person there takes off the label floor 1 and puts on the label floor 2. Then the letter goes up again, in the same lift.", w: ["Floor 1", "Floor 2", "Reception", "One lift"],
        draw: [{ k: "house", x: 130, y: 120, t: 0, at: .4 }, { k: "house", x: 510, y: 120, t: 1, at: .8 }, { k: "part", x: 320, y: 298, w: 190, h: 64, t: 2, at: 4 }, { k: "line", x: 320, y: 130, x2: 320, y2: 265, at: 1.5 }, { k: "text", x: 390, y: 200, t: 3, at: 1.5 }, { k: "go", icon: "letter", x: 295, y: 130, x2: 295, y2: 260, at: 5 }, { k: "go", icon: "letter", x: 345, y: 260, x2: 345, y2: 130, at: 12 }] },
      { t: "The expensive way", say: "A router can join networks. The easy idea is one cable for each VLAN. With two VLANs you need two router ports. With twenty VLANs you need twenty ports and twenty cables. No small router has so many ports.", w: ["2 VLANs: 2 cables", "20 VLANs: 20 cables?"],
        draw: [{ k: "router", x: 150, y: 130, t: "Router0", at: .3 }, { k: "sw", x: 490, y: 130, t: "Switch0", at: .5 }, { k: "line", x: 210, y: 118, x2: 430, y2: 118, at: 3 }, { k: "line", x: 210, y: 142, x2: 430, y2: 142, at: 4 }, { k: "row", x: 200, y: 240, t: 0, at: 5 }, { k: "row", x: 200, y: 310, no: true, t: 1, at: 8 }] },
      { t: "One port, many parts", say: "So we use one trunk cable. We divide one router port into small parts. Such a part is called a sub-interface. Each part works for one VLAN and has its own address. That address is the gateway for the PCs of this VLAN.", w: ["Part 10: VLAN 10", "Part 20: VLAN 20", "One cable"],
        draw: [{ k: "router", x: 130, y: 110, t: "Router0", at: .3 }, { k: "sw", x: 510, y: 110, t: "Switch0", at: .5 }, { k: "line", x: 195, y: 110, x2: 445, y2: 110, at: 1 }, { k: "text", x: 320, y: 90, t: 2, at: 1 }, { k: "row", x: 200, y: 230, t: 0, at: 6 }, { k: "row", x: 200, y: 305, t: 1, at: 8 }] },
      { t: "Up and down the same cable", say: "A message from sales goes to the switch. The switch puts on the label VLAN 10 and sends it to the router. The router changes the label to VLAN 20 and sends it back over the same cable. In a drawing the router hangs on one cable like on a stick. So we call it router-on-a-stick.", w: ["VLAN 10", "VLAN 20"],
        draw: [{ k: "router", x: 130, y: 190, t: "Router0", at: .3 }, { k: "sw", x: 510, y: 190, t: "Switch0", at: .5 }, { k: "line", x: 195, y: 190, x2: 445, y2: 190, at: .8 }, { k: "go", icon: "letter", x: 440, y: 150, x2: 200, y2: 150, at: 5 }, { k: "text", x: 320, y: 115, t: 0, at: 5 }, { k: "go", icon: "letter", x: 200, y: 235, x2: 440, y2: 235, at: 9 }, { k: "text", x: 320, y: 290, t: 1, at: 9 }] },
      { t: "Our plan", say: "We build the network, make two VLANs and a trunk, and see that the PCs cannot talk. Then we divide the router port into two parts, and test again.", w: ["Two PCs, two networks", "Two VLANs and a trunk", "Divide the router port", "Test and look inside"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Build the network", img: "01-network", hi: [65, 172, 260, 322], show: D, cut: OFF, do: ["Place a 2911 router, a 2960 switch and two PCs.", "Connect the router port Gig0/0 to the switch port Gig0/1.", "Connect PC0 to Fa0/1 and PC1 to Fa0/2."], why: "Only one cable goes to the router. It is red, because router ports are switched off at the start." },
      { t: "Address of PC0", img: "02-pc0", hi: [420, 198, 650, 78], show: [...D, "PC0.ip"], cut: OFF, do: ["Open PC0, Desktop, IP Configuration.", "Type the address 192.168.10.10 and the gateway 192.168.10.1."], why: "PC0 is in the sales team. Its network is number 10, the same as its VLAN. This is not a must, but it is easy to remember." },
      { t: "Address of PC1", img: "03-pc1", hi: [420, 198, 650, 78], show: FULL, cut: OFF, do: ["Do the same on PC1.", "Type the address 192.168.20.10 and the gateway 192.168.20.1."], why: "PC1 is in another network. So it has another gateway. Nobody has these gateway addresses yet. We will give them to the router." },
      { t: "Make the two VLANs", img: "04-vlans", hi: [418, 428, 446, 195], show: FULL, cut: OFF, do: ["Open Switch0 and the CLI tab.", "Type the commands."], cmd: "enable\nconfigure terminal\nvlan 10\nname SALES\nvlan 20\nname OFFICE\ninterface fa0/1\nswitchport mode access\nswitchport access vlan 10\ninterface fa0/2\nswitchport mode access\nswitchport access vlan 20", why: "The same as in Lab 22. PC0 is in VLAN 10 and PC1 is in VLAN 20." },
      { t: "Make the trunk to the router", img: "05-trunk", hi: [418, 498, 446, 125], show: FULL, cut: OFF, do: ["Type the commands."], cmd: "interface gig0/1\nswitchport mode trunk\nend\nwrite memory", why: "This cable must carry both VLANs. So the port to the router is a trunk." },
      { t: "The PCs cannot talk yet", img: "06-fail", hi: [421, 151, 430, 169], show: FULL, cut: OFF, do: ["Open the Command Prompt on PC0.", "Ping PC1."], cmd: "ping 192.168.20.10", why: "Four times no answer. PC0 wants to give the message to its gateway, but there is no gateway yet." },
      { t: "Switch the router port on", img: "07-port-on", hi: [418, 456, 640, 155], show: FULL, do: ["Open Router0 and the CLI tab. Type no at the first question.", "Type the commands."], cmd: "enable\nconfigure terminal\ninterface gig0/0\nno shutdown", why: "The port itself gets no address. It must only be on. The small parts get the addresses." },
      { t: "The part for VLAN 10", img: "08-part-10", hi: [418, 498, 640, 125], show: FULL, do: ["Type the commands. Look at the dot and the number after the port name."], cmd: "interface gig0/0.10\nencapsulation dot1Q 10\nip address 192.168.10.1 255.255.255.0", why: "The second line is the important one. It says: this part listens to the label VLAN 10. The address is the gateway of PC0. Type the label line first, because the router does not take the address without it." },
      { t: "The part for VLAN 20", img: "09-part-20", hi: [418, 414, 640, 209], show: ALL, do: ["Type the same for VLAN 20."], cmd: "interface gig0/0.20\nencapsulation dot1Q 20\nip address 192.168.20.1 255.255.255.0\nend\nwrite memory", why: "Now one port has two parts and two addresses. For a new VLAN you only add a new part. You need no new cable." },
      { t: "Check the router", img: "10-check", hi: [418, 246, 580, 365], show: ALL, do: ["Type the two commands."], cmd: "show ip interface brief\nshow ip route", why: "Both parts are up. The real port has no address, and that is right. In the route table the letter C means connected. The router knows both networks by itself. We typed no route." },
      { t: "Now they can talk", img: "11-works", hi: [421, 262, 430, 393], show: ALL, do: ["Ping PC1 from PC0 again.", "If the first answer is missing, ping one more time."], cmd: "ping 192.168.20.10", why: "The first message was lost, because the router first had to ask for the MAC address of PC1. After that all answers come. TTL is 127 and not 128. So one router was on the way.",
        flow: [["PC0", "Switch0", "ICMP", "PC1 is not in my network. I ask my gateway.", "req", ["PC0", "PC1"], [A, R, 128, IA, IB]], ["Switch0", "Router0", "ICMP", "I put on the label: VLAN 10.", "req", ["PC0", "PC1"], [A, R, 128, IA, IB, 10]], ["Router0", "Switch0", "ICMP", "I change the label to VLAN 20.", "req", ["PC0", "PC1"], [R, B, 127, IA, IB, 20]], ["Switch0", "PC1", "ICMP", "Label off. Here is your message.", "req", ["PC0", "PC1"], [R, B, 127, IA, IB]]] },
      { t: "See the way", img: "12-path", hi: [421, 529, 430, 125], show: ALL, do: ["Type the command on PC0."], cmd: "tracert 192.168.20.10", why: "Line 1 is the router, line 2 is PC1. Both PCs are on the same switch, but the message still goes through the router." },
      { t: "Look inside the router", img: "13-inside", hi: [411, 178, 544, 185], show: ALL, do: ["Change to Simulation and send one message from PC0 to PC1.", "Click the line of the packet that came to the router."], why: "Left is the packet that comes in, right is the packet that goes out. The IP addresses stay the same. The MAC addresses are new. And look at Layer 1: it comes in and goes out at the same port.",
        flow: [["Switch0", "Router0", "ICMP", "In: from PC0, label VLAN 10.", "req", ["PC0", "PC1"], [A, R, 128, IA, IB, 10]], ["Router0", "Switch0", "ICMP", "Out: to PC1, label VLAN 20.", "req", ["PC0", "PC1"], [R, B, 127, IA, IB, 20]]] }
    ],
    fix: [["The PC cannot ping its own gateway", "Check that the switch port to the router is a trunk, and that the number in the encapsulation line is the same as the VLAN."], ["The router says that you must first set the encapsulation", "Type encapsulation dot1Q with the VLAN number first, then the address."], ["Both parts are down", "The real port is off. Go to interface gig0/0 and type no shutdown."]],
    quiz: ["Add a guest team: VLAN 30, one more PC on Fa0/3 and the network 192.168.30.0. Which commands do you need on the router?", "interface gig0/0.30, then encapsulation dot1Q 30, then ip address 192.168.30.1 255.255.255.0. On the switch make VLAN 30 and put Fa0/3 in it. No new cable to the router."],
    test: [
      { q: "Why do two VLANs need a router?", o: ["The switch keeps them apart", "The cable is too short", "The PCs are too old"], a: 0, w: "Each VLAN is its own network." },
      { q: "How many cables go from the switch to the router here?", o: ["One for each PC", "One for each VLAN", "Only one"], a: 2, w: "One trunk carries all VLANs." },
      { q: "What is a sub-interface?", o: ["A second router", "A part of one router port", "A kind of cable"], a: 1, w: "Each part works for one VLAN." },
      { q: "What does encapsulation dot1Q 10 say?", o: ["This part uses the label VLAN 10", "Ten PCs are allowed", "The port has the speed 10"], a: 0, w: "The number is the VLAN number." },
      { q: "What does the router change in the packet?", o: ["The IP addresses", "Nothing", "The MAC addresses and the VLAN label"], a: 2, w: "The IP addresses stay the same on the whole way." }
    ],
    ask: [
      ["What is router-on-a-stick?", "One router port works as a trunk. It is divided into sub-interfaces, one for each VLAN. The router moves packets between the VLANs over this one cable."],
      ["Why must the switch port be a trunk?", "It carries the packets of many VLANs, and each packet needs its label. An access port carries only one VLAN."],
      ["Must the number of the sub-interface be the same as the VLAN?", "No. Only the number in the encapsulation dot1Q line matters. But we use the same number, because it is easy to read."],
      ["What is the weak side of this design?", "All packets between VLANs share one cable and go over it two times. It can become slow. And if this cable or router fails, no VLAN can reach another one. Big networks use a Layer 3 switch."],
      ["How do you set the native VLAN on the router?", "With encapsulation dot1Q 99 native on the sub-interface. The number must be the same as the native VLAN of the trunk on the switch."]
    ],
    hi: {
      title: "Router-on-a-stick: एक केबल से कई VLAN जोड़ना", goal: "एक राउटर और सिर्फ़ एक केबल से दो VLAN की आपस में बात करवाएँ।",
      example: "एक दफ़्तर में दो मंज़िलें हैं और एक लिफ़्ट। दूसरी मंज़िल की चिट्ठी नीचे रिसेप्शन पर जाती है, उस पर नई मंज़िल का नंबर लगता है, और वह उसी लिफ़्ट से वापस ऊपर जाती है।", need: "एक 2911 राउटर, एक 2960 switch, दो PC और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 22 में हमने sales टीम और office टीम को दो VLAN में रखा था। अब वे अलग हैं। यह अच्छा है। पर आज sales टीम को office टीम के पास एक बिल भेजना है। अकेला switch यह नहीं कर सकता। हम उनकी बात कैसे करवाएँ?", w: ["Sales", "Office", "ये बात कैसे करें?"] },
        { t: "दो मंज़िलें और एक लिफ़्ट", say: "एक दफ़्तर में दो मंज़िलें हैं और एक लिफ़्ट। आप दूसरी मंज़िल के लिए चिट्ठी लिखते हैं। वह लिफ़्ट से नीचे रिसेप्शन पर जाती है। वहाँ बैठा व्यक्ति मंज़िल 1 का लेबल हटाकर मंज़िल 2 का लेबल लगाता है। फिर चिट्ठी उसी लिफ़्ट से ऊपर जाती है।", w: ["मंज़िल 1", "मंज़िल 2", "रिसेप्शन", "एक लिफ़्ट"] },
        { t: "महँगा तरीक़ा", say: "राउटर नेटवर्क को जोड़ सकता है। आसान विचार है, हर VLAN के लिए एक केबल। दो VLAN के लिए राउटर के दो पोर्ट चाहिए। बीस VLAN के लिए बीस पोर्ट और बीस केबल चाहिए। किसी छोटे राउटर में इतने पोर्ट नहीं होते।", w: ["2 VLAN: 2 केबल", "20 VLAN: 20 केबल?"] },
        { t: "एक पोर्ट, कई हिस्से", say: "इसलिए हम एक ही trunk केबल लगाते हैं। राउटर के एक पोर्ट को छोटे हिस्सों में बाँटते हैं। ऐसे हिस्से को sub-interface कहते हैं। हर हिस्सा एक VLAN के लिए काम करता है और उसका अपना पता होता है। वही पता उस VLAN के PC का gateway है।", w: ["हिस्सा 10: VLAN 10", "हिस्सा 20: VLAN 20", "एक केबल"] },
        { t: "उसी केबल से जाना और आना", say: "Sales का संदेश switch पर जाता है। Switch उस पर VLAN 10 का लेबल लगाकर राउटर को भेजता है। राउटर लेबल बदलकर VLAN 20 करता है और उसी केबल से वापस भेजता है। चित्र में राउटर एक केबल पर ऐसे लटका दिखता है, जैसे डंडी पर। इसलिए इसे router-on-a-stick कहते हैं।", w: ["VLAN 10", "VLAN 20"] },
        { t: "हमारी योजना", say: "हम नेटवर्क बनाएँगे, दो VLAN और एक trunk बनाएँगे, और देखेंगे कि PC बात नहीं कर पाते। फिर राउटर के पोर्ट को दो हिस्सों में बाँटेंगे और दोबारा जाँचेंगे।", w: ["दो PC, दो नेटवर्क", "दो VLAN और एक trunk", "राउटर का पोर्ट बाँटें", "जाँचें और अंदर देखें"] }
      ],
      steps: [
        { t: "नेटवर्क बनाएँ", do: ["एक 2911 राउटर, एक 2960 switch और दो PC रखें।", "राउटर के पोर्ट Gig0/0 को switch के पोर्ट Gig0/1 से जोड़ें।", "PC0 को Fa0/1 से और PC1 को Fa0/2 से जोड़ें।"], why: "राउटर तक सिर्फ़ एक केबल जाती है। वह लाल है, क्योंकि शुरू में राउटर के पोर्ट बंद रहते हैं।" },
        { t: "PC0 का पता", do: ["PC0, Desktop, IP Configuration खोलें।", "पता 192.168.10.10 और gateway 192.168.10.1 लिखें।"], why: "PC0 sales टीम में है। उसके नेटवर्क का नंबर 10 है, जो उसके VLAN का भी है। यह ज़रूरी नहीं, पर याद रखना आसान है।" },
        { t: "PC1 का पता", do: ["PC1 पर भी यही करें।", "पता 192.168.20.10 और gateway 192.168.20.1 लिखें।"], why: "PC1 दूसरे नेटवर्क में है। इसलिए उसका gateway भी दूसरा है। ये gateway पते अभी किसी के पास नहीं हैं। हम इन्हें राउटर को देंगे।" },
        { t: "दो VLAN बनाएँ", do: ["Switch0 और CLI टैब खोलें।", "कमांड लिखें।"], why: "यह Lab 22 जैसा ही है। PC0 VLAN 10 में है और PC1 VLAN 20 में।" },
        { t: "राउटर तक trunk बनाएँ", do: ["कमांड लिखें।"], why: "इस केबल को दोनों VLAN ले जाने हैं। इसलिए राउटर वाला पोर्ट trunk है।" },
        { t: "PC अभी बात नहीं कर पाते", do: ["PC0 पर Command Prompt खोलें।", "PC1 को ping करें।"], why: "चारों बार कोई जवाब नहीं। PC0 संदेश अपने gateway को देना चाहता है, पर gateway अभी है ही नहीं।" },
        { t: "राउटर का पोर्ट चालू करें", do: ["Router0 और CLI टैब खोलें। पहले सवाल पर no लिखें।", "कमांड लिखें।"], why: "असली पोर्ट को कोई पता नहीं मिलता। उसे बस चालू होना चाहिए। पते छोटे हिस्सों को मिलते हैं।" },
        { t: "VLAN 10 का हिस्सा", do: ["कमांड लिखें। पोर्ट के नाम के बाद का बिंदु और नंबर देखें।"], why: "दूसरी लाइन सबसे ज़रूरी है। वह कहती है: यह हिस्सा VLAN 10 का लेबल सुनता है। पता PC0 का gateway है। लेबल वाली लाइन पहले लिखें, क्योंकि उसके बिना राउटर पता नहीं लेता।" },
        { t: "VLAN 20 का हिस्सा", do: ["VLAN 20 के लिए भी यही लिखें।"], why: "अब एक पोर्ट के दो हिस्से और दो पते हैं। नए VLAN के लिए बस एक नया हिस्सा जोड़ें। नई केबल नहीं चाहिए।" },
        { t: "राउटर की जाँच", do: ["दोनों कमांड लिखें।"], why: "दोनों हिस्से चालू हैं। असली पोर्ट का कोई पता नहीं है, और यह सही है। रास्तों की सूची में अक्षर C का मतलब है जुड़ा हुआ। राउटर दोनों नेटवर्क को ख़ुद जानता है। हमने कोई रास्ता नहीं लिखा।" },
        { t: "अब वे बात कर सकते हैं", do: ["PC0 से PC1 को फिर ping करें।", "पहला जवाब न आए, तो एक बार और ping करें।"], why: "पहला संदेश खो गया, क्योंकि राउटर को पहले PC1 का MAC पता पूछना पड़ा। उसके बाद सारे जवाब आते हैं। TTL 127 है, 128 नहीं। यानी रास्ते में एक राउटर था।", say: ["PC1 मेरे नेटवर्क में नहीं है। मैं अपने gateway से कहता हूँ।", "मैं लेबल लगाता हूँ: VLAN 10।", "मैं लेबल बदलकर VLAN 20 करता हूँ।", "लेबल हटा दिया। यह रहा आपका संदेश।"] },
        { t: "रास्ता देखें", do: ["PC0 पर कमांड लिखें।"], why: "लाइन 1 राउटर है, लाइन 2 PC1 है। दोनों PC एक ही switch पर हैं, फिर भी संदेश राउटर से होकर जाता है।" },
        { t: "राउटर के अंदर देखें", do: ["Simulation में जाएँ और PC0 से PC1 को एक संदेश भेजें।", "राउटर पर पहुँचे packet की लाइन पर क्लिक करें।"], why: "बाईं ओर अंदर आता packet है, दाईं ओर बाहर जाता packet। IP पते वही रहते हैं। MAC पते नए हैं। और Layer 1 देखें: वह उसी पोर्ट से आता है और उसी से जाता है।", say: ["अंदर: PC0 से, लेबल VLAN 10।", "बाहर: PC1 को, लेबल VLAN 20।"] }
      ],
      fix: [["PC अपने ही gateway को ping नहीं कर पाता", "जाँचें कि राउटर वाला switch पोर्ट trunk है, और encapsulation लाइन का नंबर VLAN के नंबर जैसा है।"], ["राउटर कहता है कि पहले encapsulation लिखें", "पहले VLAN नंबर के साथ encapsulation dot1Q लिखें, फिर पता।"], ["दोनों हिस्से बंद हैं", "असली पोर्ट बंद है। interface gig0/0 में जाकर no shutdown लिखें।"]],
      quiz: ["मेहमानों की टीम जोड़ें: VLAN 30, Fa0/3 पर एक और PC, और नेटवर्क 192.168.30.0। राउटर पर कौन-सी कमांड चाहिए?", "interface gig0/0.30, फिर encapsulation dot1Q 30, फिर ip address 192.168.30.1 255.255.255.0। Switch पर VLAN 30 बनाएँ और Fa0/3 को उसमें रखें। राउटर तक नई केबल नहीं चाहिए।"],
      test: [
        { q: "दो VLAN को राउटर क्यों चाहिए?", o: ["Switch उन्हें अलग रखता है", "केबल बहुत छोटी है", "PC बहुत पुराने हैं"], w: "हर VLAN अपना अलग नेटवर्क है।" },
        { q: "यहाँ switch से राउटर तक कितनी केबल जाती हैं?", o: ["हर PC के लिए एक", "हर VLAN के लिए एक", "सिर्फ़ एक"], w: "एक trunk सारे VLAN ले जाता है।" },
        { q: "Sub-interface क्या है?", o: ["दूसरा राउटर", "राउटर के एक पोर्ट का हिस्सा", "एक तरह की केबल"], w: "हर हिस्सा एक VLAN के लिए काम करता है।" },
        { q: "encapsulation dot1Q 10 क्या कहता है?", o: ["यह हिस्सा VLAN 10 का लेबल इस्तेमाल करता है", "दस PC की अनुमति है", "पोर्ट की गति 10 है"], w: "यह नंबर VLAN का नंबर है।" },
        { q: "राउटर packet में क्या बदलता है?", o: ["IP पते", "कुछ नहीं", "MAC पते और VLAN लेबल"], w: "IP पते पूरे रास्ते वही रहते हैं।" }
      ],
      ask: [
        ["Router-on-a-stick क्या है?", "राउटर का एक पोर्ट trunk की तरह काम करता है। उसे sub-interface में बाँटा जाता है, हर VLAN के लिए एक। राउटर इसी एक केबल से VLAN के बीच packet पहुँचाता है।"],
        ["Switch का पोर्ट trunk क्यों होना चाहिए?", "वह कई VLAN के packet ले जाता है, और हर packet को अपना लेबल चाहिए। Access पोर्ट सिर्फ़ एक VLAN ले जाता है।"],
        ["क्या sub-interface का नंबर VLAN जैसा ही होना चाहिए?", "नहीं। सिर्फ़ encapsulation dot1Q लाइन का नंबर मायने रखता है। पर हम वही नंबर रखते हैं, क्योंकि पढ़ना आसान है।"],
        ["इस तरीक़े की कमज़ोरी क्या है?", "VLAN के बीच के सारे packet एक ही केबल पर दो बार चलते हैं। वह धीमी हो सकती है। यह केबल या राउटर ख़राब हो, तो कोई VLAN दूसरे तक नहीं पहुँचता। बड़े नेटवर्क Layer 3 switch रखते हैं।"],
        ["राउटर पर native VLAN कैसे लिखते हैं?", "Sub-interface पर encapsulation dot1Q 99 native लिखकर। यह नंबर switch के trunk के native VLAN जैसा होना चाहिए।"]
      ]
    },
    bn: {
      title: "Router-on-a-stick: এক কেবলে অনেক VLAN জোড়া", goal: "একটি রাউটার আর মাত্র একটি কেবল দিয়ে দুটি VLAN-এর মধ্যে কথা বলান।",
      example: "একটি অফিসে দুটি তলা আর একটি লিফট। অন্য তলার চিঠি নিচে রিসেপশনে যায়, তাতে নতুন তলার নম্বর লাগে, আর একই লিফটে আবার উপরে যায়।", need: "একটি 2911 রাউটার, একটি 2960 switch, দুটি PC আর straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 22-এ আমরা sales দল আর office দলকে দুটি VLAN-এ রেখেছি। এখন তারা আলাদা। এটা ভালো। কিন্তু আজ sales দলকে office দলের কাছে একটি বিল পাঠাতে হবে। একা switch এটা পারে না। আমরা কীভাবে তাদের কথা বলাব?", w: ["Sales", "Office", "কীভাবে কথা বলবে?"] },
        { t: "দুটি তলা আর একটি লিফট", say: "একটি অফিসে দুটি তলা আর একটি লিফট আছে। আপনি অন্য তলার জন্য চিঠি লিখলেন। সেটি লিফটে নিচে রিসেপশনে যায়। সেখানকার মানুষটি তলা 1 লেবেল খুলে তলা 2 লেবেল লাগান। তারপর চিঠিটি একই লিফটে আবার উপরে যায়।", w: ["তলা 1", "তলা 2", "রিসেপশন", "একটি লিফট"] },
        { t: "খরচের পথ", say: "রাউটার নেটওয়ার্ক জুড়তে পারে। সহজ ভাবনা হলো, প্রতিটি VLAN-এর জন্য একটি কেবল। দুটি VLAN হলে রাউটারের দুটি পোর্ট লাগে। কুড়িটি VLAN হলে কুড়িটি পোর্ট আর কুড়িটি কেবল লাগে। কোনো ছোট রাউটারে এত পোর্ট থাকে না।", w: ["2টি VLAN: 2টি কেবল", "20টি VLAN: 20টি কেবল?"] },
        { t: "এক পোর্ট, অনেক অংশ", say: "তাই আমরা একটিই trunk কেবল লাগাই। রাউটারের একটি পোর্টকে ছোট ছোট অংশে ভাগ করি। এমন অংশকে বলে sub-interface। প্রতিটি অংশ একটি VLAN-এর জন্য কাজ করে আর তার নিজের ঠিকানা থাকে। সেই ঠিকানাই ওই VLAN-এর PC-র gateway।", w: ["অংশ 10: VLAN 10", "অংশ 20: VLAN 20", "একটি কেবল"] },
        { t: "একই কেবলে যাওয়া আর আসা", say: "Sales-এর বার্তা switch-এ যায়। Switch তাতে VLAN 10 লেবেল লাগিয়ে রাউটারে পাঠায়। রাউটার লেবেল বদলে VLAN 20 করে আর একই কেবলে ফেরত পাঠায়। ছবিতে রাউটারটি একটি কেবলে ঝোলে, যেন একটি কাঠিতে। তাই একে বলে router-on-a-stick।", w: ["VLAN 10", "VLAN 20"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা নেটওয়ার্ক বানাব, দুটি VLAN আর একটি trunk বানাব, আর দেখব যে PC-রা কথা বলতে পারে না। তারপর রাউটারের পোর্টকে দুই ভাগ করব, আর আবার পরীক্ষা করব।", w: ["দুটি PC, দুটি নেটওয়ার্ক", "দুটি VLAN আর একটি trunk", "রাউটারের পোর্ট ভাগ করুন", "পরীক্ষা করুন, ভিতরে দেখুন"] }
      ],
      steps: [
        { t: "নেটওয়ার্ক বানান", do: ["একটি 2911 রাউটার, একটি 2960 switch আর দুটি PC রাখুন।", "রাউটারের পোর্ট Gig0/0 আর switch-এর পোর্ট Gig0/1 জুড়ুন।", "PC0-কে Fa0/1-এ আর PC1-কে Fa0/2-তে জুড়ুন।"], why: "রাউটারে মাত্র একটি কেবল যায়। সেটি লাল, কারণ শুরুতে রাউটারের পোর্ট বন্ধ থাকে।" },
        { t: "PC0-র ঠিকানা", do: ["PC0, Desktop, IP Configuration খুলুন।", "ঠিকানা 192.168.10.10 আর gateway 192.168.10.1 লিখুন।"], why: "PC0 sales দলে আছে। তার নেটওয়ার্কের নম্বর 10, তার VLAN-এরও তাই। এটা বাধ্যতামূলক নয়, কিন্তু মনে রাখা সহজ।" },
        { t: "PC1-এর ঠিকানা", do: ["PC1-এও একই কাজ করুন।", "ঠিকানা 192.168.20.10 আর gateway 192.168.20.1 লিখুন।"], why: "PC1 অন্য নেটওয়ার্কে আছে। তাই তার gateway-ও অন্য। এই gateway ঠিকানাগুলো এখনও কারও নেই। আমরা এগুলো রাউটারকে দেব।" },
        { t: "দুটি VLAN বানান", do: ["Switch0 আর CLI ট্যাব খুলুন।", "কমান্ডগুলো লিখুন।"], why: "এটি Lab 22-এর মতোই। PC0 আছে VLAN 10-এ আর PC1 আছে VLAN 20-তে।" },
        { t: "রাউটার পর্যন্ত trunk বানান", do: ["কমান্ডগুলো লিখুন।"], why: "এই কেবলকে দুটি VLAN-ই বহন করতে হবে। তাই রাউটারের দিকের পোর্টটি trunk।" },
        { t: "PC-রা এখনও কথা বলতে পারে না", do: ["PC0-তে Command Prompt খুলুন।", "PC1-কে ping করুন।"], why: "চারবারই কোনো উত্তর নেই। PC0 বার্তাটি তার gateway-কে দিতে চায়, কিন্তু gateway এখনও নেই।" },
        { t: "রাউটারের পোর্ট চালু করুন", do: ["Router0 আর CLI ট্যাব খুলুন। প্রথম প্রশ্নে no লিখুন।", "কমান্ডগুলো লিখুন।"], why: "আসল পোর্টটি কোনো ঠিকানা পায় না। তাকে শুধু চালু থাকতে হবে। ঠিকানা পায় ছোট অংশগুলো।" },
        { t: "VLAN 10-এর অংশ", do: ["কমান্ডগুলো লিখুন। পোর্টের নামের পরের বিন্দু আর সংখ্যাটি দেখুন।"], why: "দ্বিতীয় লাইনটি সবচেয়ে জরুরি। সেটি বলে: এই অংশ VLAN 10 লেবেল শোনে। ঠিকানাটি PC0-র gateway। লেবেলের লাইনটি আগে লিখুন, কারণ সেটি ছাড়া রাউটার ঠিকানা নেয় না।" },
        { t: "VLAN 20-র অংশ", do: ["VLAN 20-র জন্যও একই লিখুন।"], why: "এখন একটি পোর্টের দুটি অংশ আর দুটি ঠিকানা। নতুন VLAN-এর জন্য শুধু একটি নতুন অংশ যোগ করুন। নতুন কেবল লাগে না।" },
        { t: "রাউটার পরীক্ষা করুন", do: ["দুটি কমান্ড লিখুন।"], why: "দুটি অংশই চালু। আসল পোর্টের কোনো ঠিকানা নেই, আর সেটাই ঠিক। পথের তালিকায় C অক্ষরের মানে যুক্ত। রাউটার দুটি নেটওয়ার্কই নিজে চেনে। আমরা কোনো পথ লিখিনি।" },
        { t: "এখন তারা কথা বলতে পারে", do: ["PC0 থেকে PC1-কে আবার ping করুন।", "প্রথম উত্তর না এলে আরেকবার ping করুন।"], why: "প্রথম বার্তাটি হারিয়ে গেছে, কারণ রাউটারকে আগে PC1-এর MAC ঠিকানা জানতে হয়েছে। তারপর সব উত্তর আসে। TTL হলো 127, 128 নয়। মানে পথে একটি রাউটার ছিল।", say: ["PC1 আমার নেটওয়ার্কে নেই। আমি gateway-কে দিই।", "আমি লেবেল লাগাই: VLAN 10।", "আমি লেবেল বদলে VLAN 20 করি।", "লেবেল খুলে দিলাম। এই নিন আপনার বার্তা।"] },
        { t: "পথটি দেখুন", do: ["PC0-তে কমান্ডটি লিখুন।"], why: "লাইন 1 হলো রাউটার, লাইন 2 হলো PC1। দুটি PC একই switch-এ, তবু বার্তা রাউটার হয়ে যায়।" },
        { t: "রাউটারের ভিতরে দেখুন", do: ["Simulation-এ যান আর PC0 থেকে PC1-এ একটি বার্তা পাঠান।", "রাউটারে পৌঁছানো packet-এর লাইনে ক্লিক করুন।"], why: "বাঁ দিকে ভিতরে আসা packet, ডান দিকে বাইরে যাওয়া packet। IP ঠিকানা একই থাকে। MAC ঠিকানা নতুন। আর Layer 1 দেখুন: এটি একই পোর্ট দিয়ে আসে আর যায়।", say: ["ভিতরে: PC0 থেকে, লেবেল VLAN 10।", "বাইরে: PC1-এ, লেবেল VLAN 20।"] }
      ],
      fix: [["PC নিজের gateway-কেই ping করতে পারে না", "দেখুন switch-এর রাউটারের দিকের পোর্ট trunk কি না, আর encapsulation লাইনের সংখ্যা VLAN-এর সমান কি না।"], ["রাউটার বলে, আগে encapsulation লিখতে হবে", "আগে VLAN নম্বর দিয়ে encapsulation dot1Q লিখুন, তারপর ঠিকানা।"], ["দুটি অংশই বন্ধ", "আসল পোর্ট বন্ধ। interface gig0/0-তে গিয়ে no shutdown লিখুন।"]],
      quiz: ["অতিথিদের দল যোগ করুন: VLAN 30, Fa0/3-এ আরও একটি PC, আর নেটওয়ার্ক 192.168.30.0। রাউটারে কোন কমান্ড লাগবে?", "interface gig0/0.30, তারপর encapsulation dot1Q 30, তারপর ip address 192.168.30.1 255.255.255.0। Switch-এ VLAN 30 বানিয়ে Fa0/3 তাতে রাখুন। রাউটারে নতুন কেবল লাগে না।"],
      test: [
        { q: "দুটি VLAN-এর রাউটার কেন লাগে?", o: ["Switch তাদের আলাদা রাখে", "কেবল খুব ছোট", "PC খুব পুরোনো"], w: "প্রতিটি VLAN নিজেই একটি আলাদা নেটওয়ার্ক।" },
        { q: "এখানে switch থেকে রাউটারে কয়টি কেবল যায়?", o: ["প্রতিটি PC-র জন্য একটি", "প্রতিটি VLAN-এর জন্য একটি", "মাত্র একটি"], w: "একটি trunk সব VLAN বহন করে।" },
        { q: "Sub-interface কী?", o: ["দ্বিতীয় রাউটার", "রাউটারের একটি পোর্টের অংশ", "এক ধরনের কেবল"], w: "প্রতিটি অংশ একটি VLAN-এর জন্য কাজ করে।" },
        { q: "encapsulation dot1Q 10 কী বলে?", o: ["এই অংশ VLAN 10 লেবেল ব্যবহার করে", "দশটি PC-র অনুমতি আছে", "পোর্টের গতি 10"], w: "সংখ্যাটি VLAN-এর নম্বর।" },
        { q: "রাউটার packet-এ কী বদলায়?", o: ["IP ঠিকানা", "কিছুই না", "MAC ঠিকানা আর VLAN লেবেল"], w: "IP ঠিকানা পুরো পথে একই থাকে।" }
      ],
      ask: [
        ["Router-on-a-stick কী?", "রাউটারের একটি পোর্ট trunk হিসেবে কাজ করে। তাকে sub-interface-এ ভাগ করা হয়, প্রতিটি VLAN-এর জন্য একটি। রাউটার এই এক কেবল দিয়েই VLAN-গুলোর মধ্যে packet পাঠায়।"],
        ["Switch-এর পোর্ট trunk হতে হবে কেন?", "এটি অনেক VLAN-এর packet বহন করে, আর প্রতিটি packet-এর লেবেল লাগে। Access পোর্ট মাত্র একটি VLAN বহন করে।"],
        ["Sub-interface-এর নম্বর কি VLAN-এর সমান হতেই হবে?", "না। শুধু encapsulation dot1Q লাইনের সংখ্যাটি জরুরি। কিন্তু আমরা একই সংখ্যা রাখি, কারণ পড়া সহজ।"],
        ["এই পদ্ধতির দুর্বলতা কী?", "VLAN-গুলোর মধ্যের সব packet একটিই কেবলে দুবার চলে। সেটি ধীর হতে পারে। এই কেবল বা রাউটার নষ্ট হলে কোনো VLAN অন্যটিতে পৌঁছায় না। বড় নেটওয়ার্কে Layer 3 switch থাকে।"],
        ["রাউটারে native VLAN কীভাবে লেখে?", "Sub-interface-এ encapsulation dot1Q 99 native লিখে। সংখ্যাটি switch-এর trunk-এর native VLAN-এর সমান হতে হবে।"]
      ]
    }
  };
}
