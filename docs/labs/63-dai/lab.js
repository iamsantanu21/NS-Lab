{
  const D = ["Router0", "Switch0", "PC0", "PC1", "Server0", "Server1"], A = [...D, "link", "Router0.ip", "PC0.ip", "PC1.ip", "Server0.ip", "Server1.ip"], OFF = [["Server1", "Switch0"]], G = "192.168.1.1", old = "192.168.1.66";
  const ping = d => [["PC0", "Switch0", "ICMP", "Gateway, are you there?", "req", ["PC0", d]], ["Switch0", d, "ICMP", "Gateway, are you there?", "req", ["PC0", d]], [d, "Switch0", "ICMP", "Yes, I am here.", "rep", [d, "PC0"]], ["Switch0", "PC0", "ICMP", "Yes, I am here.", "rep", [d, "PC0"]]];
  const arp = (d, all) => [["PC0", "Switch0", "ARP", "Who has 192.168.1.1?", "req", ["PC0", d]], ["Switch0", all, "ARP", "A question for everyone.", "req", ["PC0", d]], [d, "Switch0", "ARP", "That is me!", "rep", [d, "PC0"]], ["Switch0", "PC0", "ARP", "That is me!", "rep", [d, "PC0"]]];
  window.LAB = {
    title: "Dynamic ARP Inspection",
    goal: "Stop a device that says: I am the gateway. A real switch compares every ARP answer with its list.",
    example: "You ask in a bank: who is the cashier? A stranger says: me! A guard with a list of names stops the stranger.",
    need: "The network of Lab 62 and one 2911 router",
    file: "63-dai.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 180, y: 108, kind: "router", ip: G, mac: "00E0.B046.3C01" }, Switch0: { x: 370, y: 112, kind: "switch" }, Server0: { x: 70, y: 150, kind: "server", ip: "192.168.1.5", mac: "0030.F20E.A027" }, PC0: { x: 270, y: 186, ip: "192.168.1.103", mac: "000A.41A3.C3A9" }, PC1: { x: 480, y: 186, ip: "192.168.1.102", mac: "0060.5C95.94D3" }, Server1: { x: 620, y: 140, kind: "server", ip: G, mac: "00D0.BA4D.2928", now: { 0: old, 1: old, 2: old } } },
    links: [["Router0", "Switch0"], ["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch0"], ["Server1", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "In the last lab the switch stopped false addresses from a false DHCP server. But an attacker has a second trick. The PC knows the right address of the gateway, 192.168.1.1. The attacker simply says: this address is me. Then all your messages go to the attacker, and you notice nothing.", w: ["False DHCP server: stopped", "False gateway: still open"],
        draw: [{ k: "row", x: 110, y: 140, t: 0, at: 1 }, { k: "row", x: 110, y: 250, t: 1, no: true, at: 11 }] },
      { t: "Who is the cashier?", say: "You enter a bank with money in your hand and ask loudly: who is the cashier? A stranger in the hall answers first: me! You give the money to the stranger. You asked everyone, and you believed the first answer. That is the mistake.", w: ["Bank", "Who is the cashier?", "Me!"],
        draw: [{ k: "house", x: 510, y: 200, t: 0, z: 1.1, at: .3 }, { k: "say", x: 190, y: 90, t: 1, at: 4, end: 7.5 }, { k: "row", x: 60, y: 230, t: 2, no: true, at: 8 }] },
      { t: "The PC asks the same way", say: "A PC knows the address of the gateway, but on the cable it needs the hardware address. So it calls to everyone: who has 192.168.1.1? This question is called ARP. Anyone can answer, and the PC writes the answer down without a check. A false answer is called ARP spoofing.", w: ["Who has 192.168.1.1?", "PC0", "Gateway", "False gateway"],
        draw: [{ k: "pc", x: 320, y: 270, t: 1, at: .3 }, { k: "router", x: 100, y: 200, t: 2, at: .5 }, { k: "server", x: 540, y: 200, t: 3, at: .7 }, { k: "say", x: 320, y: 90, t: 0, at: 6, end: 11 }, { k: "go", icon: "letter", x: 470, y: 230, x2: 380, y2: 260, at: 12 }] },
      { t: "The guard has a list", say: "Remember the binding table of the last lab. There the switch wrote down which PC has which address, and on which port. Dynamic ARP Inspection uses this list. For every ARP message the switch asks: does it fit the list? If not, the message is thrown away.", w: ["Fits the list: go on", "Does not fit: thrown away"],
        draw: [{ k: "row", x: 110, y: 140, t: 0, at: 11 }, { k: "row", x: 110, y: 250, t: 1, no: true, at: 13 }] },
      { t: "And devices with a fixed address?", say: "The router and the real server have fixed addresses. They never asked for one, so they are not on the list. Their ports must be trusted. On a trusted port the switch does not check. So trust only ports to devices that you know and that stand in a locked room.", w: ["Router: trusted port", "Server: trusted port", "PCs: always checked"],
        draw: [{ k: "row", x: 120, y: 110, t: 0, at: 6 }, { k: "row", x: 120, y: 200, t: 1, at: 7 }, { k: "row", x: 120, y: 290, t: 2, at: 11 }] },
      { t: "Our plan, and one honest word", say: "First we see the trick really work in our own practice network. Then we type the settings of a real switch. But Packet Tracer only accepts these commands, it does not check the messages. So at the end we do the work of the guard by hand: we find the false device and switch off its port.", w: ["A false gateway fools PC0", "Settings like on a real switch", "Packet Tracer does not check", "We find it by hand"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, no: true, at: 7 }, { k: "row", y: 316, t: 3, at: 12 }] }
    ],
    steps: [
      { t: "Add the gateway", img: "01-network", hi: [70, 170, 450, 325], show: A, do: ["Open the file of Lab 62 and save it under a new name.", "Place a 2911 router and connect Gig0/0 to Gig0/2 of the switch."], why: "In Lab 62 the gateway was only a number. Now there is a real router with this address." },
      { t: "Give it the address", img: "02-router", hi: [418, 375, 654, 256], show: A, do: ["Open the router, CLI. Answer no to the first question."], cmd: "enable\nconf t\nint g0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\nend\nwrite", why: "The PCs already know 192.168.1.1 as their gateway. The DHCP server told them in the last lab." },
      { t: "PC0 meets the real gateway", img: "03-real", hi: [420, 403, 634, 253], show: A, do: ["PC0, Desktop, Command Prompt."], cmd: "ping 192.168.1.1\narp -a", why: "Remember two things: the hardware address ends with 3c01, and TTL is 255. Both belong to the real router.",
        flow: arp("Router0", ["Router0", "Server0", "PC1", "Server1"]) },
      { t: "The false gateway", img: "04-false", hi: [416, 143, 654, 87], show: A, do: ["Server1, Desktop, IP Configuration.", "Change the IPv4 Address to 192.168.1.1"], why: "Packet Tracer warns that this address is already used, but it takes the address all the same. An attacker would not care about a warning. We do this only in our own practice network." },
      { t: "PC0 believes it", img: "05-fooled", hi: [420, 389, 634, 267], show: A, do: ["On PC0 clear the ARP list and ask again."], cmd: "arp -d\nping 192.168.1.1\narp -a", why: "Four answers, so everything looks good. But the hardware address now ends with 2928, and TTL is 128. PC0 is talking to the false server! If the real one answers first on your screen, clear the list and try again.",
        flow: arp("Server1", ["Router0", "Server0", "PC1", "Server1"]) },
      { t: "The list of the guard", img: "06-binding", hi: [418, 513, 654, 118], show: A, do: ["Look at the binding table of the switch."], cmd: "enable\nshow ip dhcp snooping binding", why: "Only the two PCs are here. Nowhere does it say that 192.168.1.1 belongs to port Fa0/4. So a real switch can see the lie." },
      { t: "Switch the inspection on", img: "07-guard", hi: [418, 191, 654, 239], show: A, do: ["Type the commands for VLAN 1."], cmd: "conf t\nip arp inspection vlan 1\nend\nshow ip arp inspection", why: "Enabled, but Inactive. In Packet Tracer it becomes active only when at least one port is trusted. That is the next step." },
      { t: "Trust the router and the server", img: "08-trust", hi: [418, 303, 654, 309], show: A, do: ["Trust the two ports with fixed addresses."], cmd: "conf t\nint range g0/1-2\nip arp inspection trust\nend\nshow ip arp inspection", why: "Now it says Active. On a real switch you do this first. If you forget it, the switch throws away the answers of the real gateway too, and nobody reaches the internet." },
      { t: "Check more closely", img: "09-validate", hi: [418, 163, 654, 235], show: A, do: ["Switch on three extra checks."], cmd: "conf t\nip arp inspection validate src-mac dst-mac ip\nend\nshow ip arp inspection", why: "The switch now also compares the address on the envelope with the address inside the message. This finds badly made false messages. These are all the settings that a real switch needs." },
      { t: "An honest test", img: "10-still", hi: [420, 363, 634, 265], show: A, do: ["Ask again on PC0."], cmd: "arp -d\nping 192.168.1.1\narp -a", why: "Still the false address, 2928! Packet Tracer 8.2.2 knows the commands, but it does not check the messages, and all its counters stay at 0. We tried a second switch model too, with the same result. A real switch throws the false answer away and counts it under DHCP Drops.",
        flow: ping("Server1") },
      { t: "Find the liar by hand", img: "11-find", hi: [418, 471, 654, 157], show: A, do: ["Ask the switch where the address ending with 2928 is."], cmd: "show mac address-table", why: "00d0.ba4d.2928 is on port Fa0/4. This is how you find any device in a building: first the hardware address, then the port, then the socket in the wall." },
      { t: "Switch its port off", img: "12-shutdown", hi: [418, 387, 654, 239], show: A, cut: OFF, do: ["Switch off only this one port."], cmd: "conf t\nint fa0/4\nshutdown\nend\nwrite", why: "Look at the number twice before you press Enter. The wrong port would cut off somebody who did nothing." },
      { t: "It is cut off", img: "13-red", hi: [70, 170, 450, 325], show: A, cut: OFF, do: ["Close the window and look at the marks."], why: "Only the cable of Server1 is red. All others go on working." },
      { t: "The real gateway is back", img: "14-right", hi: [420, 389, 634, 267], show: A, cut: OFF, do: ["Ask one last time on PC0, then save the file."], cmd: "arp -d\nping 192.168.1.1\narp -a", why: "Above is the old answer with TTL 128, below the new one with TTL 255 and 3c01. That is the real router. A real switch with Dynamic ARP Inspection would have saved you this search.",
        flow: ping("Router0") }
    ],
    fix: [["PC0 always gets the real gateway in step 5", "Both answer, and only one wins. Type arp -d and ping again. If it stays so, look whether Server1 really has the address 192.168.1.1."], ["show ip arp inspection says Inactive", "In Packet Tracer trust at least one port. On a real switch check that the VLAN exists and that a port in it is up."], ["On a real switch nobody reaches the gateway any more", "The port to the router is not trusted. Type ip arp inspection trust on this port."], ["On a real switch a PC with a fixed address is cut off", "It is not in the binding table. Let it use DHCP, or write an ARP access list for it."]],
    quiz: ["DHCP snooping is off, but you switch Dynamic ARP Inspection on. What happens on a real switch?", "The list is empty, so no ARP message from an untrusted port fits. All PCs lose the network. So first snooping, then wait until the PCs are on the list, and only then the inspection."],
    test: [
      { q: "What does an ARP question ask?", o: ["Which hardware address belongs to this IP address?", "What is your password?", "Which web page do you want?"], a: 0, w: "The PC needs it to send the message over the cable." },
      { q: "What does ARP spoofing do?", o: ["It breaks the cable", "It gives a false answer to the ARP question", "It changes the password"], a: 1, w: "Then your messages go to the wrong device." },
      { q: "Where does the switch look up what is right?", o: ["In the binding table of DHCP snooping", "On the internet", "In the web server"], a: 0, w: "So DHCP snooping must be on first." },
      { q: "Which port do you trust?", o: ["Every port with a PC", "The port of the router", "The port of the stranger"], a: 1, w: "It has a fixed address and is not on the list." },
      { q: "How did we find the false device?", o: ["With show mac address-table", "With a new cable", "With the web browser"], a: 0, w: "It shows which hardware address is on which port." }
    ],
    ask: [
      ["Why is ARP not safe?", "It has no login and no proof. A device accepts an answer even if it never asked. So anyone in the same VLAN can claim an address."],
      ["What is a man in the middle attack with ARP?", "The attacker tells the PC: I am the gateway. And tells the gateway: I am the PC. Then all traffic passes through the attacker."],
      ["What does Dynamic ARP Inspection compare?", "The sender IP and sender MAC inside the ARP message with the DHCP snooping binding table, for this VLAN and port."],
      ["What about devices with a static IP address?", "Trust the port, or write an ARP access list with the IP and MAC address and bind it to the VLAN as a filter."],
      ["What is the default rate limit of Dynamic ARP Inspection?", "On an untrusted port 15 ARP packets in a second. More than that puts the port into err-disabled."],
      ["Does encryption help against ARP spoofing?", "It does not stop it, but with HTTPS or a VPN the attacker cannot read the content. Use both."]
    ],
    hi: {
      title: "Dynamic ARP Inspection", goal: "उस डिवाइस को रोकें जो कहता है: gateway मैं हूँ। असली switch हर ARP जवाब को अपनी सूची से मिलाता है।",
      example: "आप बैंक में पूछते हैं: कैशियर कौन है? एक अजनबी कहता है: मैं! नामों की सूची वाला पहरेदार उसे रोकता है।", need: "Lab 62 का नेटवर्क और एक 2911 router",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पिछले lab में switch ने नक़ली DHCP server के ग़लत पते रोके। पर हमलावर के पास दूसरी चाल भी है। PC को gateway का सही पता मालूम है, 192.168.1.1। हमलावर बस कहता है: यह पता मेरा है। तब आपके सब संदेश हमलावर के पास जाते हैं, और आपको कुछ पता नहीं चलता।", w: ["नक़ली DHCP server: रुका", "नक़ली gateway: अब भी खुला"] },
        { t: "कैशियर कौन है?", say: "आप हाथ में पैसे लेकर बैंक में जाते हैं और ज़ोर से पूछते हैं: कैशियर कौन है? हॉल में खड़ा एक अजनबी सबसे पहले कहता है: मैं! आप पैसे उसे दे देते हैं। आपने सबसे पूछा, और पहले जवाब पर भरोसा कर लिया। यही ग़लती है।", w: ["बैंक", "कैशियर कौन है?", "मैं!"] },
        { t: "PC भी ऐसे ही पूछता है", say: "PC को gateway का पता मालूम है, पर केबल पर उसे hardware पता चाहिए। इसलिए वह सबको पुकारता है: 192.168.1.1 किसका है? इस सवाल को ARP कहते हैं। जवाब कोई भी दे सकता है, और PC बिना जाँचे उसे लिख लेता है। नक़ली जवाब को ARP spoofing कहते हैं।", w: ["192.168.1.1 किसका है?", "PC0", "Gateway", "नक़ली gateway"] },
        { t: "पहरेदार के पास सूची है", say: "पिछले lab की binding table याद कीजिए। उसमें switch ने लिखा था कि किस PC का कौन-सा पता है, और वह किस पोर्ट पर है। Dynamic ARP Inspection इसी सूची को काम में लेता है। हर ARP संदेश पर switch पूछता है: क्या यह सूची से मिलता है? न मिले, तो संदेश फेंक दिया जाता है।", w: ["सूची से मिलता है: आगे जाओ", "नहीं मिलता: फेंक दिया"] },
        { t: "और पक्के पते वाले डिवाइस?", say: "Router और असली server के पते पक्के हैं। उन्होंने कभी पता माँगा ही नहीं, इसलिए वे सूची में नहीं हैं। उनके पोर्ट पर भरोसा करना होगा। भरोसे वाले पोर्ट पर switch जाँच नहीं करता। इसलिए सिर्फ़ उन डिवाइस के पोर्ट पर भरोसा करें जिन्हें आप जानते हैं और जो बंद कमरे में रखे हैं।", w: ["Router: भरोसे वाला पोर्ट", "Server: भरोसे वाला पोर्ट", "PC: हमेशा जाँच"] },
        { t: "हमारी योजना, और एक सच्ची बात", say: "पहले हम अपने अभ्यास वाले नेटवर्क में देखते हैं कि यह चाल सचमुच चलती है। फिर हम असली switch वाली सेटिंग लिखते हैं। पर Packet Tracer ये command सिर्फ़ मान लेता है, संदेश जाँचता नहीं। इसलिए आख़िर में पहरेदार का काम हम हाथ से करते हैं: नक़ली डिवाइस ढूँढते हैं और उसका पोर्ट बंद करते हैं।", w: ["नक़ली gateway PC0 को धोखा देता है", "असली switch जैसी सेटिंग", "Packet Tracer जाँचता नहीं", "हम हाथ से ढूँढते हैं"] }
      ],
      steps: [
        { t: "Gateway जोड़ें", do: ["Lab 62 की फ़ाइल खोलें और नए नाम से सेव करें।", "एक 2911 router रखें और उसके Gig0/0 को switch के Gig0/2 से जोड़ें।"], why: "Lab 62 में gateway सिर्फ़ एक नंबर था। अब इस पते वाला असली router है।" },
        { t: "उसे पता दें", do: ["Router खोलें, CLI। पहले सवाल पर no लिखें।"], why: "PC पहले से 192.168.1.1 को अपना gateway जानते हैं। पिछले lab में DHCP server ने उन्हें बताया था।" },
        { t: "PC0 असली gateway से मिलता है", do: ["PC0, Desktop, Command Prompt।"], why: "दो बातें याद रखें: hardware पते के आख़िर में 3c01 है, और TTL 255 है। दोनों असली router के हैं।", say: ["192.168.1.1 किसका है?", "सवाल सबके लिए है।", "मेरा है!", "मेरा है!"] },
        { t: "नक़ली gateway", do: ["Server1, Desktop, IP Configuration।", "IPv4 Address बदलकर 192.168.1.1 करें"], why: "Packet Tracer बताता है कि यह पता पहले से काम में है, फिर भी वह पता ले लेता है। हमलावर को चेतावनी से फ़र्क़ नहीं पड़ता। यह हम सिर्फ़ अपने अभ्यास वाले नेटवर्क में करते हैं।" },
        { t: "PC0 मान लेता है", do: ["PC0 पर ARP सूची साफ़ करें और दोबारा पूछें।"], why: "चार जवाब, यानी सब ठीक लगता है। पर अब hardware पते के आख़िर में 2928 है, और TTL 128 है। PC0 नक़ली server से बात कर रहा है! आपकी स्क्रीन पर असली पहले जवाब दे, तो सूची साफ़ करके फिर कोशिश करें।", say: ["192.168.1.1 किसका है?", "सवाल सबके लिए है।", "मेरा है!", "मेरा है!"] },
        { t: "पहरेदार की सूची", do: ["Switch की binding table देखें।"], why: "यहाँ सिर्फ़ दो PC हैं। कहीं नहीं लिखा कि 192.168.1.1 पोर्ट Fa0/4 का है। इसलिए असली switch झूठ पकड़ सकता है।" },
        { t: "जाँच चालू करें", do: ["VLAN 1 के लिए command लिखें।"], why: "Enabled, पर Inactive। Packet Tracer में यह तभी चालू होता है जब कम से कम एक पोर्ट पर भरोसा हो। वही अगला क़दम है।" },
        { t: "Router और server पर भरोसा करें", do: ["पक्के पते वाले दोनों पोर्ट पर भरोसा करें।"], why: "अब Active लिखा है। असली switch पर यह काम सबसे पहले करें। भूल गए, तो switch असली gateway के जवाब भी फेंक देता है, और किसी का इंटरनेट नहीं चलता।" },
        { t: "और बारीकी से जाँचें", do: ["तीन और जाँच चालू करें।"], why: "अब switch लिफ़ाफ़े पर लिखे पते को संदेश के अंदर लिखे पते से भी मिलाता है। इससे कच्चे नक़ली संदेश पकड़े जाते हैं। असली switch को बस इतनी ही सेटिंग चाहिए।" },
        { t: "एक सच्चा टेस्ट", do: ["PC0 पर दोबारा पूछें।"], why: "अब भी नक़ली पता, 2928! Packet Tracer 8.2.2 इन command को जानता है, पर संदेश नहीं जाँचता, और उसके सब counter 0 पर रहते हैं। हमने दूसरे मॉडल का switch भी आज़माया, नतीजा वही रहा। असली switch नक़ली जवाब फेंक देता है और उसे DHCP Drops में गिनता है।", say: ["Gateway, क्या आप वहाँ हैं?", "Gateway, क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "झूठे को हाथ से ढूँढें", do: ["Switch से पूछें कि 2928 पर ख़त्म होने वाला पता कहाँ है।"], why: "00d0.ba4d.2928 पोर्ट Fa0/4 पर है। इमारत में कोई भी डिवाइस ऐसे ही मिलता है: पहले hardware पता, फिर पोर्ट, फिर दीवार का सॉकेट।" },
        { t: "उसका पोर्ट बंद करें", do: ["सिर्फ़ यही एक पोर्ट बंद करें।"], why: "Enter दबाने से पहले नंबर दो बार देखें। ग़लत पोर्ट से उसका काम रुक जाएगा जिसने कुछ नहीं किया।" },
        { t: "वह कट गया", do: ["विंडो बंद करें और निशान देखें।"], why: "सिर्फ़ Server1 की केबल लाल है। बाक़ी सब चलते रहते हैं।" },
        { t: "असली gateway लौट आया", do: ["PC0 पर आख़िरी बार पूछें, फिर फ़ाइल सेव करें।"], why: "ऊपर TTL 128 वाला पुराना जवाब है, नीचे TTL 255 और 3c01 वाला नया। यही असली router है। Dynamic ARP Inspection वाला असली switch आपको यह खोज करने ही नहीं देता।", say: ["Gateway, क्या आप वहाँ हैं?", "Gateway, क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] }
      ],
      fix: [["क़दम 5 में PC0 को हमेशा असली gateway मिलता है", "दोनों जवाब देते हैं, और एक ही जीतता है। arp -d लिखें और दोबारा ping करें। फिर भी ऐसा रहे, तो देखें कि Server1 का पता सचमुच 192.168.1.1 है।"], ["show ip arp inspection में Inactive लिखा है", "Packet Tracer में कम से कम एक पोर्ट पर भरोसा करें। असली switch पर देखें कि VLAN मौजूद है और उसका कोई पोर्ट चालू है।"], ["असली switch पर अब कोई gateway तक नहीं पहुँचता", "Router वाले पोर्ट पर भरोसा नहीं है। उस पोर्ट पर ip arp inspection trust लिखें।"], ["असली switch पर पक्के पते वाला PC कट जाता है", "वह binding table में नहीं है। उसे DHCP दें, या उसके लिए ARP access list लिखें।"]],
      quiz: ["DHCP snooping बंद है, पर आप Dynamic ARP Inspection चालू कर देते हैं। असली switch पर क्या होता है?", "सूची ख़ाली है, इसलिए बिना भरोसे वाले पोर्ट का कोई ARP संदेश उससे नहीं मिलता। सब PC का नेटवर्क चला जाता है। इसलिए पहले snooping, फिर इंतज़ार कि PC सूची में आ जाएँ, और तब जाँच।"],
      test: [
        { q: "ARP क्या पूछता है?", o: ["इस IP पते का hardware पता कौन-सा है?", "आपका पासवर्ड क्या है?", "आपको कौन-सा वेब पेज चाहिए?"], w: "केबल पर संदेश भेजने के लिए PC को यही चाहिए।" },
        { q: "ARP spoofing क्या करता है?", o: ["केबल तोड़ता है", "ARP सवाल का नक़ली जवाब देता है", "पासवर्ड बदलता है"], w: "तब आपके संदेश ग़लत डिवाइस के पास जाते हैं।" },
        { q: "Switch कहाँ देखता है कि सही क्या है?", o: ["DHCP snooping की binding table में", "इंटरनेट पर", "वेब server में"], w: "इसलिए DHCP snooping पहले चालू होना चाहिए।" },
        { q: "किस पोर्ट पर भरोसा करते हैं?", o: ["PC वाले हर पोर्ट पर", "Router वाले पोर्ट पर", "अजनबी वाले पोर्ट पर"], w: "उसका पता पक्का है और वह सूची में नहीं है।" },
        { q: "हमने नक़ली डिवाइस कैसे ढूँढा?", o: ["show mac address-table से", "नई केबल से", "वेब ब्राउज़र से"], w: "वह दिखाता है कि कौन-सा hardware पता किस पोर्ट पर है।" }
      ],
      ask: [
        ["ARP सुरक्षित क्यों नहीं है?", "इसमें न लॉगिन है, न सबूत। डिवाइस ऐसा जवाब भी मान लेता है जो उसने माँगा ही नहीं। इसलिए उसी VLAN में कोई भी किसी पते को अपना बता सकता है।"],
        ["ARP से man in the middle हमला कैसे होता है?", "हमलावर PC से कहता है: gateway मैं हूँ। और gateway से कहता है: PC मैं हूँ। तब सारा traffic हमलावर से होकर जाता है।"],
        ["Dynamic ARP Inspection क्या मिलाता है?", "ARP संदेश के अंदर भेजने वाले का IP और MAC, उस VLAN और पोर्ट की DHCP snooping binding table से।"],
        ["Static IP पते वाले डिवाइस का क्या?", "पोर्ट को trust करें, या IP और MAC पते वाली ARP access list लिखें और उसे VLAN पर filter की तरह लगाएँ।"],
        ["Dynamic ARP Inspection की default rate limit क्या है?", "Untrusted पोर्ट पर एक सेकंड में 15 ARP packet। इससे ज़्यादा हों, तो पोर्ट err-disabled हो जाता है।"],
        ["क्या encryption ARP spoofing से बचाता है?", "वह इसे रोकता नहीं, पर HTTPS या VPN के साथ हमलावर अंदर की बात पढ़ नहीं सकता। दोनों लगाएँ।"]
      ]
    },
    bn: {
      title: "Dynamic ARP Inspection", goal: "যে ডিভাইস বলে, gateway আমি, তাকে থামান। আসল switch প্রতিটি ARP উত্তর নিজের তালিকার সঙ্গে মেলায়।",
      example: "আপনি ব্যাংকে জিজ্ঞেস করেন: ক্যাশিয়ার কে? একজন অচেনা লোক বলেন: আমি! নামের তালিকা হাতে পাহারাদার তাঁকে থামান।", need: "Lab 62-এর নেটওয়ার্ক আর একটি 2911 router",
      idea: [
        { t: "এটি কেন দরকার?", say: "আগের lab-এ switch নকল DHCP server-এর ভুল ঠিকানা আটকেছে। কিন্তু আক্রমণকারীর দ্বিতীয় একটি কৌশল আছে। PC gateway-এর ঠিক ঠিকানা জানে, 192.168.1.1। আক্রমণকারী শুধু বলে: এই ঠিকানা আমার। তখন আপনার সব বার্তা তার কাছে যায়, আর আপনি কিছুই টের পান না।", w: ["নকল DHCP server: আটকানো", "নকল gateway: এখনও খোলা"] },
        { t: "ক্যাশিয়ার কে?", say: "আপনি হাতে টাকা নিয়ে ব্যাংকে ঢুকে জোরে জিজ্ঞেস করেন: ক্যাশিয়ার কে? হলঘরের একজন অচেনা লোক সবার আগে বলেন: আমি! আপনি টাকা তাঁকেই দিয়ে দেন। আপনি সবাইকে জিজ্ঞেস করেছেন, আর প্রথম উত্তরটি বিশ্বাস করেছেন। ভুলটি এখানেই।", w: ["ব্যাংক", "ক্যাশিয়ার কে?", "আমি!"] },
        { t: "PC-ও এভাবেই জিজ্ঞেস করে", say: "PC gateway-এর ঠিকানা জানে, কিন্তু কেবলে পাঠাতে তার hardware ঠিকানা লাগে। তাই সে সবাইকে ডেকে বলে: 192.168.1.1 কার? এই প্রশ্নের নাম ARP। যে কেউ উত্তর দিতে পারে, আর PC যাচাই না করেই তা লিখে রাখে। নকল উত্তরকে বলে ARP spoofing।", w: ["192.168.1.1 কার?", "PC0", "Gateway", "নকল gateway"] },
        { t: "পাহারাদারের তালিকা আছে", say: "আগের lab-এর binding table মনে করুন। সেখানে switch লিখেছিল কোন PC-র কোন ঠিকানা, আর সে কোন পোর্টে। Dynamic ARP Inspection এই তালিকাই ব্যবহার করে। প্রতিটি ARP বার্তায় switch জিজ্ঞেস করে: তালিকার সঙ্গে মেলে কি? না মিললে বার্তা ফেলে দেওয়া হয়।", w: ["তালিকার সঙ্গে মেলে: এগোও", "মেলে না: ফেলে দেওয়া"] },
        { t: "আর স্থির ঠিকানার ডিভাইস?", say: "Router আর আসল server-এর ঠিকানা স্থির। তারা কখনও ঠিকানা চায়নি, তাই তালিকায় নেই। তাদের পোর্টকে বিশ্বাস করতে হবে। বিশ্বাসের পোর্টে switch যাচাই করে না। তাই শুধু সেই ডিভাইসের পোর্টকে বিশ্বাস করুন যাকে আপনি চেনেন আর যা তালাবন্ধ ঘরে আছে।", w: ["Router: বিশ্বাসের পোর্ট", "Server: বিশ্বাসের পোর্ট", "PC: সবসময় যাচাই"] },
        { t: "আমাদের পরিকল্পনা, আর একটি সত্যি কথা", say: "প্রথমে আমাদের নিজের অনুশীলনের নেটওয়ার্কে দেখি কৌশলটি সত্যিই কাজ করে। তারপর আসল switch-এর সেটিং লিখি। কিন্তু Packet Tracer এই command শুধু মেনে নেয়, বার্তা যাচাই করে না। তাই শেষে পাহারাদারের কাজ আমরা হাতে করি: নকল ডিভাইসটি খুঁজে তার পোর্ট বন্ধ করি।", w: ["নকল gateway PC0-কে ঠকায়", "আসল switch-এর মতো সেটিং", "Packet Tracer যাচাই করে না", "আমরা হাতে খুঁজি"] }
      ],
      steps: [
        { t: "Gateway যোগ করুন", do: ["Lab 62-এর ফাইল খুলে নতুন নামে সেভ করুন।", "একটি 2911 router রাখুন আর তার Gig0/0 switch-এর Gig0/2-এ জুড়ুন।"], why: "Lab 62-এ gateway ছিল শুধু একটি সংখ্যা। এখন এই ঠিকানার একটি আসল router আছে।" },
        { t: "তাকে ঠিকানা দিন", do: ["Router খুলুন, CLI। প্রথম প্রশ্নে লিখুন no।"], why: "PC-রা আগে থেকেই 192.168.1.1-কে নিজেদের gateway বলে জানে। আগের lab-এ DHCP server তাদের বলেছিল।" },
        { t: "PC0 আসল gateway-কে পায়", do: ["PC0, Desktop, Command Prompt।"], why: "দুটি কথা মনে রাখুন: hardware ঠিকানার শেষে 3c01, আর TTL হলো 255। দুটিই আসল router-এর।", say: ["192.168.1.1 কার?", "প্রশ্নটি সবার জন্য।", "আমার!", "আমার!"] },
        { t: "নকল gateway", do: ["Server1, Desktop, IP Configuration।", "IPv4 Address বদলে 192.168.1.1 করুন"], why: "Packet Tracer জানায় এই ঠিকানা আগে থেকেই ব্যবহার হচ্ছে, তবু সে ঠিকানাটি নেয়। আক্রমণকারী সতর্কবার্তা নিয়ে ভাবে না। এটি আমরা শুধু নিজের অনুশীলনের নেটওয়ার্কে করি।" },
        { t: "PC0 বিশ্বাস করে", do: ["PC0-তে ARP তালিকা মুছে আবার জিজ্ঞেস করুন।"], why: "চারটি উত্তর, তাই সব ঠিক মনে হয়। কিন্তু এখন hardware ঠিকানার শেষে 2928, আর TTL হলো 128। PC0 কথা বলছে নকল server-এর সঙ্গে! আপনার স্ক্রিনে আসলটি আগে উত্তর দিলে তালিকা মুছে আবার চেষ্টা করুন।", say: ["192.168.1.1 কার?", "প্রশ্নটি সবার জন্য।", "আমার!", "আমার!"] },
        { t: "পাহারাদারের তালিকা", do: ["Switch-এর binding table দেখুন।"], why: "এখানে শুধু দুটি PC। কোথাও লেখা নেই যে 192.168.1.1 হলো Fa0/4 পোর্টের। তাই আসল switch মিথ্যাটি ধরতে পারে।" },
        { t: "যাচাই চালু করুন", do: ["VLAN 1-এর জন্য command লিখুন।"], why: "Enabled, কিন্তু Inactive। Packet Tracer-এ অন্তত একটি পোর্টে বিশ্বাস থাকলে তবেই এটি চালু হয়। সেটিই পরের ধাপ।" },
        { t: "Router আর server-কে বিশ্বাস করুন", do: ["স্থির ঠিকানার দুটি পোর্টকে বিশ্বাস করুন।"], why: "এখন লেখা আছে Active। আসল switch-এ এই কাজটি সবার আগে করুন। ভুলে গেলে switch আসল gateway-এর উত্তরও ফেলে দেয়, আর কারও ইন্টারনেট চলে না।" },
        { t: "আরও খুঁটিয়ে যাচাই করুন", do: ["আরও তিনটি যাচাই চালু করুন।"], why: "এখন switch খামের উপরের ঠিকানাকে বার্তার ভেতরের ঠিকানার সঙ্গেও মেলায়। এতে কাঁচা হাতের নকল বার্তা ধরা পড়ে। আসল switch-এর শুধু এই সেটিংগুলিই লাগে।" },
        { t: "একটি সৎ পরীক্ষা", do: ["PC0-তে আবার জিজ্ঞেস করুন।"], why: "এখনও নকল ঠিকানা, 2928! Packet Tracer 8.2.2 এই command জানে, কিন্তু বার্তা যাচাই করে না, আর তার সব counter 0-তেই থাকে। আমরা অন্য মডেলের switch-ও চেষ্টা করেছি, ফল একই। আসল switch নকল উত্তর ফেলে দেয় আর DHCP Drops-এ গোনে।", say: ["Gateway, আপনি কি আছেন?", "Gateway, আপনি কি আছেন?", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "মিথ্যাবাদীকে হাতে খুঁজুন", do: ["Switch-কে জিজ্ঞেস করুন 2928 দিয়ে শেষ হওয়া ঠিকানাটি কোথায়।"], why: "00d0.ba4d.2928 আছে Fa0/4 পোর্টে। বাড়ির যেকোনো ডিভাইস এভাবেই খুঁজে পাওয়া যায়: আগে hardware ঠিকানা, তারপর পোর্ট, তারপর দেয়ালের সকেট।" },
        { t: "তার পোর্ট বন্ধ করুন", do: ["শুধু এই একটি পোর্ট বন্ধ করুন।"], why: "Enter চাপার আগে সংখ্যাটি দুবার দেখুন। ভুল পোর্ট বন্ধ করলে এমন কারও কাজ থেমে যাবে যে কিছুই করেনি।" },
        { t: "সে বিচ্ছিন্ন", do: ["উইন্ডো বন্ধ করে চিহ্নগুলি দেখুন।"], why: "শুধু Server1-এর কেবল লাল। বাকি সব কাজ করে চলে।" },
        { t: "আসল gateway ফিরে এল", do: ["PC0-তে শেষবার জিজ্ঞেস করুন, তারপর ফাইল সেভ করুন।"], why: "উপরে TTL 128 সহ পুরোনো উত্তর, নিচে TTL 255 আর 3c01 সহ নতুনটি। এটিই আসল router। Dynamic ARP Inspection থাকা আসল switch হলে আপনাকে এই খোঁজ করতেই হতো না।", say: ["Gateway, আপনি কি আছেন?", "Gateway, আপনি কি আছেন?", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] }
      ],
      fix: [["ধাপ 5-এ PC0 সবসময় আসল gateway পায়", "দুজনেই উত্তর দেয়, আর একজনই জেতে। arp -d লিখে আবার ping করুন। তাতেও না হলে দেখুন Server1-এর ঠিকানা সত্যিই 192.168.1.1 কি না।"], ["show ip arp inspection বলে Inactive", "Packet Tracer-এ অন্তত একটি পোর্টকে বিশ্বাস করুন। আসল switch-এ দেখুন VLAN আছে কি না আর তার কোনো পোর্ট চালু কি না।"], ["আসল switch-এ আর কেউ gateway-তে পৌঁছায় না", "Router-এর পোর্টে বিশ্বাস নেই। সেই পোর্টে লিখুন ip arp inspection trust।"], ["আসল switch-এ স্থির ঠিকানার PC বিচ্ছিন্ন হয়ে যায়", "সে binding table-এ নেই। তাকে DHCP দিন, বা তার জন্য ARP access list লিখুন।"]],
      quiz: ["DHCP snooping বন্ধ, কিন্তু আপনি Dynamic ARP Inspection চালু করলেন। আসল switch-এ কী হয়?", "তালিকা খালি, তাই বিশ্বাস না থাকা পোর্টের কোনো ARP বার্তা মেলে না। সব PC নেটওয়ার্ক হারায়। তাই আগে snooping, তারপর PC-গুলি তালিকায় আসা পর্যন্ত অপেক্ষা, আর তবেই যাচাই।"],
      test: [
        { q: "ARP কী জিজ্ঞেস করে?", o: ["এই IP ঠিকানার hardware ঠিকানা কোনটি?", "আপনার পাসওয়ার্ড কী?", "কোন ওয়েব পাতা চান?"], w: "কেবলে বার্তা পাঠাতে PC-র এটিই লাগে।" },
        { q: "ARP spoofing কী করে?", o: ["কেবল ছিঁড়ে দেয়", "ARP প্রশ্নের নকল উত্তর দেয়", "পাসওয়ার্ড বদলায়"], w: "তখন আপনার বার্তা ভুল ডিভাইসে যায়।" },
        { q: "কোনটি ঠিক, switch তা কোথায় দেখে?", o: ["DHCP snooping-এর binding table-এ", "ইন্টারনেটে", "ওয়েব server-এ"], w: "তাই DHCP snooping আগে চালু থাকতে হবে।" },
        { q: "কোন পোর্টকে বিশ্বাস করবেন?", o: ["PC-র প্রতিটি পোর্ট", "Router-এর পোর্ট", "অচেনা লোকের পোর্ট"], w: "তার ঠিকানা স্থির আর সে তালিকায় নেই।" },
        { q: "নকল ডিভাইসটি আমরা কীভাবে খুঁজলাম?", o: ["show mac address-table দিয়ে", "নতুন কেবল দিয়ে", "ওয়েব ব্রাউজার দিয়ে"], w: "এটি দেখায় কোন hardware ঠিকানা কোন পোর্টে।" }
      ],
      ask: [
        ["ARP নিরাপদ নয় কেন?", "এতে লগইন নেই, প্রমাণও নেই। ডিভাইস এমন উত্তরও মেনে নেয় যা সে চায়নি। তাই একই VLAN-এ যে কেউ কোনো ঠিকানাকে নিজের বলতে পারে।"],
        ["ARP দিয়ে man in the middle আক্রমণ কীভাবে হয়?", "আক্রমণকারী PC-কে বলে: gateway আমি। আর gateway-কে বলে: PC আমি। তখন সব traffic তার ভেতর দিয়ে যায়।"],
        ["Dynamic ARP Inspection কী মেলায়?", "ARP বার্তার ভেতরের প্রেরকের IP আর MAC, সেই VLAN আর পোর্টের DHCP snooping binding table-এর সঙ্গে।"],
        ["Static IP ঠিকানার ডিভাইসের কী হবে?", "পোর্টকে trust করুন, বা IP আর MAC ঠিকানা দিয়ে ARP access list লিখে VLAN-এ filter হিসেবে লাগান।"],
        ["Dynamic ARP Inspection-এর default rate limit কত?", "Untrusted পোর্টে এক সেকেন্ডে 15 ARP packet। তার বেশি হলে পোর্ট err-disabled হয়।"],
        ["Encryption কি ARP spoofing থেকে বাঁচায়?", "আটকায় না, কিন্তু HTTPS বা VPN থাকলে আক্রমণকারী ভেতরের কথা পড়তে পারে না। দুটিই ব্যবহার করুন।"]
      ]
    }
  };
}
