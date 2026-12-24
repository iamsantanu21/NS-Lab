{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], NET = [...D, "link"], FULL = [...NET, "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"], OFF = [["Switch0", "Router0"], ["Switch1", "Router0"]];
  const S = "000A.F326.C684", B = "00D0.5891.E0C3", R1 = "00D0.97D7.A501", R2 = "00D0.97D7.A502", bad = "169.254.224.195";
  window.LAB = {
    title: "DHCP server and relay",
    goal: "Let a server give IP addresses to PCs by itself, even to a PC in another network.",
    example: "In a hotel you do not choose your room. The reception gives you a free room number. The DHCP server is that reception.",
    need: "One 2911 router, two 2960 switches, one server, two PCs and straight-through cables",
    file: "13-dhcp.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: "0040.0B04.5585" }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: B, now: { 7: bad, 8: bad, 9: bad, 10: bad, 11: bad } }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "Until now we typed an address on every PC by hand. For two PCs that is easy. But a school has 500 PCs. Typing takes days, and if two PCs get the same address, both have trouble. We want this to happen by itself.", w: ["500 PCs", "Typing by hand", "Same address twice"],
        draw: [{ k: "pc", x: 120, y: 120, t: "PC0", z: .8, at: .3 }, { k: "pc", x: 320, y: 120, t: "PC1", z: .8, at: .6 }, { k: "pc", x: 520, y: 120, t: "PC2", z: .8, at: .9 }, { k: "text", x: 320, y: 215, t: 0, at: 4 }, { k: "row", x: 210, y: 260, no: true, t: 1, at: 6 }, { k: "row", x: 210, y: 325, no: true, t: 2, at: 8 }] },
      { t: "The hotel reception", say: "You arrive at a hotel. You do not pick a room yourself. The reception looks in its list, finds a free room and gives you the number for some days. When you leave, the room is free for the next guest.", w: ["Reception", "Guest", "Do you have a room?", "Room 100, for 1 day"],
        draw: [{ k: "house", x: 510, y: 180, t: 0, at: .3 }, { k: "phone", x: 120, y: 180, t: 1, z: .9, at: .8 }, { k: "say", x: 150, y: 70, t: 2, at: 3, end: 6.5 }, { k: "go", icon: "letter", x: 180, y: 180, x2: 420, y2: 180, at: 3.4 }, { k: "say", x: 480, y: 70, t: 3, at: 7 }, { k: "go", icon: "letter", x: 420, y: 180, x2: 180, y2: 180, at: 7.4 }] },
      { t: "Four short messages", say: "The PC shouts to everyone: is there a DHCP server? The server offers an address. The PC says: I take it. The server says: done, it is yours. The first letters of the four steps make the word DORA.", w: ["Discover", "Offer", "Request", "Acknowledge"],
        draw: [{ k: "pc", x: 90, y: 200, t: "PC0", at: .2 }, { k: "server", x: 550, y: 190, t: "Server0", at: .4 }, { k: "text", x: 320, y: 70, t: 0, at: 1.5 }, { k: "go", icon: "letter", x: 180, y: 95, x2: 460, y2: 95, at: 1.5 }, { k: "text", x: 320, y: 145, t: 1, at: 5 }, { k: "go", icon: "letter", x: 460, y: 170, x2: 180, y2: 170, at: 5 }, { k: "text", x: 320, y: 220, t: 2, at: 7.5 }, { k: "go", icon: "letter", x: 180, y: 245, x2: 460, y2: 245, at: 7.5 }, { k: "text", x: 320, y: 295, t: 3, at: 10 }, { k: "go", icon: "letter", x: 460, y: 320, x2: 180, y2: 320, at: 10 }] },
      { t: "The pool", say: "The server keeps a list of free addresses. This list is called a pool. With the address it also gives the subnet mask and the default gateway. Our server gets two pools, one for each network.", w: ["Pool for network 1", "Pool for network 2"],
        draw: [{ k: "server", x: 100, y: 190, t: "Server0", at: .3 }, { k: "win", x: 410, y: 110, w: 360, h: 110, t: 0, c: "192.168.1.100 ...", at: 2.5 }, { k: "win", x: 410, y: 270, w: 360, h: 110, t: 1, c: "192.168.2.100 ...", at: 8 }] },
      { t: "The router must help", say: "The first message is a shout to everyone. But a router never lets a shout pass. So a PC on the other side is not heard. We tell the router: when you hear this question, carry it to the server. This is called a DHCP relay.", w: ["Is there a DHCP server?", "The router stops the shout", "Helper: I carry it to the server"],
        draw: [{ k: "line", x: 90, y: 200, x2: 550, y2: 200, at: .3 }, { k: "server", x: 90, y: 190, t: "Server0", at: .2 }, { k: "router", x: 320, y: 200, t: "Router0", at: .3 }, { k: "pc", x: 550, y: 200, t: "PC1", at: .4 }, { k: "say", x: 520, y: 85, t: 0, at: 1.5, end: 9.5 }, { k: "go", icon: "letter", x: 480, y: 180, x2: 405, y2: 180, at: 2 }, { k: "text", x: 320, y: 280, t: 1, at: 4, end: 9.5 }, { k: "say", x: 320, y: 110, t: 2, at: 10 }, { k: "go", icon: "letter", x: 240, y: 180, x2: 150, y2: 180, at: 11 }] },
      { t: "Our plan", say: "We set up the server, let both PCs ask for an address, see one of them fail, and then add the helper on the router.", w: ["Build two networks", "Make two pools on the server", "PC0 works, PC1 fails", "Add the helper and ask again"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the devices", img: "01-placed", hi: [10, 175, 335, 345], show: D, do: ["Place a 2911 router at the top and two 2960 switches below it.", "Under the first switch place a server and a PC.", "Under the second switch place one PC."], why: "The left side is network 1, with the server. The right side is network 2, without a server." },
      { t: "Join them with cables", img: "02-cables", hi: [10, 175, 335, 345], show: NET, cut: OFF, do: ["Use straight-through cables.", "Join the server and PC0 to Switch0, and PC1 to Switch1.", "Join Switch0 to GigabitEthernet0/0 and Switch1 to GigabitEthernet0/1 of the router."], why: "The marks at the router are red, because the ports of a router are off at first." },
      { t: "Set up the router", img: "03-router", hi: [409, 371, 635, 249], show: [...NET, "Router0.ip"], wait: OFF, do: ["Click Router0 and open the CLI tab.", "Answer no, then press Enter.", "Type the commands."], cmd: "enable\nconfigure terminal\nhostname R1\ninterface gig0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\ninterface gig0/1\nip address 192.168.2.1 255.255.255.0\nno shutdown", why: "The router now stands in both networks. This is the same work as in Lab 10." },
      { t: "Give the server a fixed address", img: "04-server-ip", hi: [409, 167, 661, 87], show: [...NET, "Router0.ip", "Server0.ip"], do: ["Click Server0, Desktop, IP Configuration.", "IPv4 Address: 192.168.1.5", "Subnet Mask: 255.255.255.0", "Default Gateway: 192.168.1.1"], why: "The server gives addresses to others, but its own address we type by hand. It must never change, or nobody will find it." },
      { t: "Make the first pool", img: "05-pool-one", hi: [554, 126, 515, 189], show: [...NET, "Router0.ip", "Server0.ip"], do: ["On the server open Services, then DHCP.", "Turn the service On.", "Default Gateway: 192.168.1.1", "Start IP Address: 192.168.1.100, Maximum Number of Users: 50", "Click Save."], why: "The server can now give 50 addresses, from 192.168.1.100 to 192.168.1.149. The low numbers stay free for the router, servers and printers." },
      { t: "Make the second pool", img: "06-pool-two", hi: [554, 153, 515, 159], show: [...NET, "Router0.ip", "Server0.ip"], do: ["Change the Pool Name to net2.", "Default Gateway: 192.168.2.1", "Start IP Address: 192.168.2.100", "Click Add, not Save."], why: "Each network needs its own pool. Add makes a new line in the list. Save would change the old one." },
      { t: "PC0 asks for an address", img: "07-pc0-ok", hi: [409, 163, 664, 113], show: [...NET, "Router0.ip", "Server0.ip", "PC0.ip"], do: ["Click PC0, Desktop, IP Configuration.", "Choose DHCP and wait a moment."], why: "DHCP request successful. PC0 got the address, the mask and the gateway without any typing." },
      { t: "PC1 asks too, and fails", img: "08-pc1-fail", hi: [409, 205, 664, 64], show: FULL, do: ["Do the same on PC1.", "Read the message."], why: "DHCP failed. The shout of PC1 stopped at the router, so the server never heard it. When nobody answers, a PC takes an address that begins with 169.254. This is called APIPA. If you see it, the PC did not reach a DHCP server." },
      { t: "Add the helper", img: "09-helper", hi: [409, 468, 359, 54], show: FULL, do: ["Open the CLI of the router.", "Type the commands."], cmd: "interface gig0/1\nip helper-address 192.168.1.5\nend\ncopy running-config startup-config", why: "We type it on the port that hears the question, the side of PC1. From now on the router carries the question to 192.168.1.5." },
      { t: "Show only DHCP", img: "10-filter", hi: [726, 164, 74, 22], show: FULL, do: ["Click Simulation, then Show All/None.", "Click Edit Filters and tick DHCP."], why: "Now we see only the DHCP messages and nothing else." },
      { t: "PC1 asks again", img: "11-ask", hi: [286, 460, 84, 40], show: FULL, do: ["On PC1 choose Static and then DHCP again.", "Look at the envelope under PC1."], why: "PC1 has no address yet, so it writes 0.0.0.0 as the sender. It does not know the server, so it writes to everyone.",
        flow: [["PC1", "Switch1", "DHCP", "Is there a DHCP server?", "req", ["PC1", "Server0", "DHCP Discover"], [B, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Switch1", "Router0", "DHCP", "A question for everyone.", "req", ["PC1", "Server0", "DHCP Discover"], [B, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Router0", "Switch0", "DHCP", "I carry it to the server.", "req", ["PC1", "Server0", "DHCP Discover"], [R1, S, 255, "192.168.2.1", "192.168.1.5"]], ["Switch0", "Server0", "DHCP", "A PC in network 2 needs an address.", "req", ["PC1", "Server0", "DHCP Discover"], [R1, S, 255, "192.168.2.1", "192.168.1.5"]]] },
      { t: "Look inside at the router", img: "12-at-router", hi: [408, 268, 549, 45], show: FULL, do: ["Click the next step button until the envelope is at the router.", "Click the envelope and compare Layer 3 on the left and on the right."], why: "On the left the message goes to 255.255.255.255, that means everyone. On the right it goes only to 192.168.1.5. The sender is now 192.168.2.1, so the server knows which pool to use. The first message can be lost while the router looks for the MAC address of the server. PC1 simply asks again." },
      { t: "PC1 has an address", img: "13-pc1-ok", hi: [409, 163, 664, 113], show: FULL, do: ["Click Realtime and wait a moment.", "Look at PC1 again."], why: "PC1 got 192.168.2.100 from the pool net2. One server now serves two networks." },
      { t: "Check with ping", img: "14-ping", hi: [411, 457, 429, 195], show: FULL, do: ["Open the Command Prompt on PC1.", "Type the commands."], cmd: "ipconfig\nping 192.168.1.100", why: "PC1 reaches PC0 in the other network. So the gateway that came from the server is right too." }
    ],
    fix: [["The PC shows an address with 169.254", "It did not reach a DHCP server. Check the cable, check that the service is On, and check the helper address on the router."], ["The PC gets an address, but cannot reach the other network", "The Default Gateway in the pool is wrong or empty. Correct it, click Save and renew the address on the PC."], ["The new pool replaced the old one", "You clicked Save instead of Add. Make the missing pool again and click Add."]],
    quiz: ["Put 30 new PCs in network 1 and let them all use DHCP. What must you change on the server?", "Nothing. The pool has 50 addresses and only one is used. That is the big advantage of DHCP."],
    test: [
      { q: "What does a DHCP server do?", o: ["It gives IP addresses to devices", "It opens web pages", "It makes cables faster"], a: 0, w: "It gives the address, the mask, the gateway and the DNS server." },
      { q: "A PC shows 169.254.20.5. What happened?", o: ["All is fine", "The PC is in network 169", "No DHCP server answered"], a: 2, w: "The PC gave itself an APIPA address, because nobody answered." },
      { q: "Why did PC1 fail at first?", o: ["The cable was cut", "The router does not pass on broadcasts", "The pool was full"], a: 1, w: "The first DHCP message is a shout to everyone. A router stops it." },
      { q: "Where do you type ip helper-address?", o: ["On the port at the side of the PCs", "On the server", "On the switch near the server"], a: 0, w: "The port that hears the question must know where to send it." },
      { q: "What are the four DHCP steps?", o: ["Send, Wait, Reply, Stop", "Discover, Offer, Request, Acknowledge", "Ping, Reply, Open, Close"], a: 1, w: "Remember the word DORA." }
    ],
    ask: [
      ["Explain the DHCP process.", "It is DORA. The client sends Discover to everyone. The server sends an Offer. The client asks for that address with Request. The server confirms with Acknowledge."],
      ["What is a DHCP relay?", "A router that takes DHCP broadcasts from one network and sends them as normal messages to a server in another network. On Cisco the command is ip helper-address."],
      ["Which ports does DHCP use?", "UDP 67 on the server and UDP 68 on the client."],
      ["What is APIPA?", "An address from 169.254.0.0/16 that a device gives itself when no DHCP server answers. With it the device can talk only inside its own network."],
      ["Which devices should have a fixed address, and why?", "Routers, servers and printers. Other devices must always find them at the same address."]
    ],
    hi: {
      title: "DHCP server और relay", goal: "Server ख़ुद PC को IP पते दे, दूसरे नेटवर्क के PC को भी।",
      example: "होटल में आप कमरा ख़ुद नहीं चुनते। रिसेप्शन आपको ख़ाली कमरे का नंबर देता है। DHCP server वही रिसेप्शन है।", need: "एक 2911 router, दो 2960 switch, एक server, दो PC और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "अब तक हमने हर PC पर पता हाथ से लिखा। दो PC के लिए यह आसान है। पर एक स्कूल में 500 PC होते हैं। लिखने में कई दिन लगेंगे, और दो PC को एक ही पता मिल गया, तो दोनों परेशान होंगे। हम चाहते हैं कि यह अपने आप हो।", w: ["500 PC", "हाथ से लिखना", "एक ही पता दो बार"] },
        { t: "होटल का रिसेप्शन", say: "आप होटल पहुँचते हैं। कमरा आप ख़ुद नहीं चुनते। रिसेप्शन अपनी सूची देखता है, ख़ाली कमरा ढूँढता है और कुछ दिनों के लिए उसका नंबर आपको देता है। आपके जाने पर कमरा अगले मेहमान के लिए ख़ाली हो जाता है।", w: ["रिसेप्शन", "मेहमान", "कोई कमरा है?", "कमरा 100, 1 दिन के लिए"] },
        { t: "चार छोटे संदेश", say: "PC सबको पुकारता है: क्या कोई DHCP server है? Server एक पता देने को कहता है। PC कहता है: मुझे यह चाहिए। Server कहता है: ठीक है, यह आपका हुआ। चारों क़दमों के पहले अक्षर मिलकर DORA बनाते हैं।", w: ["Discover", "Offer", "Request", "Acknowledge"] },
        { t: "Pool", say: "Server ख़ाली पतों की एक सूची रखता है। इस सूची को pool कहते हैं। पते के साथ वह subnet mask और default gateway भी देता है। हमारे server में दो pool होंगे, हर नेटवर्क के लिए एक।", w: ["नेटवर्क 1 का pool", "नेटवर्क 2 का pool"] },
        { t: "Router को मदद करनी होगी", say: "पहला संदेश सबके लिए एक पुकार है। पर router पुकार को कभी पार नहीं जाने देता। इसलिए दूसरी तरफ़ के PC की बात server तक नहीं पहुँचती। हम router से कहते हैं: यह सवाल सुनो, तो server तक पहुँचा दो। इसे DHCP relay कहते हैं।", w: ["कोई DHCP server है?", "Router पुकार को रोकता है", "Helper: मैं server तक पहुँचाता हूँ"] },
        { t: "हमारी योजना", say: "हम server सेट करेंगे, दोनों PC से पता मँगवाएँगे, एक को असफल होते देखेंगे, फिर router पर helper जोड़ेंगे।", w: ["दो नेटवर्क बनाएँ", "Server पर दो pool बनाएँ", "PC0 चलता है, PC1 नहीं", "Helper जोड़ें, फिर माँगें"] }
      ],
      steps: [
        { t: "डिवाइस रखें", do: ["ऊपर एक 2911 router और उसके नीचे दो 2960 switch रखें।", "पहले switch के नीचे एक server और एक PC रखें।", "दूसरे switch के नीचे एक PC रखें।"], why: "बाईं ओर नेटवर्क 1 है, जिसमें server है। दाईं ओर नेटवर्क 2 है, जिसमें server नहीं है।" },
        { t: "केबल से जोड़ें", do: ["Straight-through केबल लें।", "Server और PC0 को Switch0 से, और PC1 को Switch1 से जोड़ें।", "Switch0 को router के GigabitEthernet0/0 से और Switch1 को GigabitEthernet0/1 से जोड़ें।"], why: "Router के पास के निशान लाल हैं, क्योंकि router के पोर्ट शुरू में बंद होते हैं।" },
        { t: "Router सेट करें", do: ["Router0 पर क्लिक करें और CLI टैब खोलें।", "no लिखें, फिर Enter दबाएँ।", "कमांड लिखें।"], why: "अब router दोनों नेटवर्क में खड़ा है। यही काम हमने Lab 10 में किया था।" },
        { t: "Server को पक्का पता दें", do: ["Server0, Desktop, IP Configuration खोलें।", "IPv4 Address: 192.168.1.5", "Subnet Mask: 255.255.255.0", "Default Gateway: 192.168.1.1"], why: "Server दूसरों को पते देता है, पर उसका अपना पता हम हाथ से लिखते हैं। वह कभी बदलना नहीं चाहिए, वरना कोई उसे ढूँढ नहीं पाएगा।" },
        { t: "पहला pool बनाएँ", do: ["Server पर Services, फिर DHCP खोलें।", "Service को On करें।", "Default Gateway: 192.168.1.1", "Start IP Address: 192.168.1.100, Maximum Number of Users: 50", "Save पर क्लिक करें।"], why: "अब server 50 पते दे सकता है, 192.168.1.100 से 192.168.1.149 तक। छोटे नंबर router, server और printer के लिए ख़ाली रहते हैं।" },
        { t: "दूसरा pool बनाएँ", do: ["Pool Name को net2 करें।", "Default Gateway: 192.168.2.1", "Start IP Address: 192.168.2.100", "Add पर क्लिक करें, Save पर नहीं।"], why: "हर नेटवर्क को अपना pool चाहिए। Add सूची में नई लाइन बनाता है। Save पुरानी लाइन को बदल देता।" },
        { t: "PC0 पता माँगता है", do: ["PC0, Desktop, IP Configuration खोलें।", "DHCP चुनें और थोड़ा रुकें।"], why: "DHCP request successful। PC0 को पता, mask और gateway बिना कुछ लिखे मिल गए।" },
        { t: "PC1 भी माँगता है, पर नहीं मिलता", do: ["PC1 पर भी यही करें।", "संदेश पढ़ें।"], why: "DHCP failed। PC1 की पुकार router पर रुक गई, इसलिए server ने उसे सुना ही नहीं। जब कोई जवाब नहीं देता, तो PC 169.254 से शुरू होने वाला पता ले लेता है। इसे APIPA कहते हैं। यह दिखे, तो समझिए PC किसी DHCP server तक नहीं पहुँचा।" },
        { t: "Helper जोड़ें", do: ["Router का CLI खोलें।", "कमांड लिखें।"], why: "हम इसे उस पोर्ट पर लिखते हैं जो सवाल सुनता है, यानी PC1 की तरफ़। अब से router यह सवाल 192.168.1.5 तक पहुँचाएगा।" },
        { t: "सिर्फ़ DHCP दिखाएँ", do: ["Simulation पर, फिर Show All/None पर क्लिक करें।", "Edit Filters पर क्लिक करें और DHCP चुनें।"], why: "अब सिर्फ़ DHCP के संदेश दिखेंगे, और कुछ नहीं।" },
        { t: "PC1 फिर माँगता है", do: ["PC1 पर Static चुनें और फिर से DHCP चुनें।", "PC1 के नीचे का लिफ़ाफ़ा देखें।"], why: "PC1 के पास अभी पता नहीं है, इसलिए वह भेजने वाले की जगह 0.0.0.0 लिखता है। वह server को नहीं जानता, इसलिए सबको लिखता है।", say: ["कोई DHCP server है?", "सबके लिए एक सवाल।", "मैं इसे server तक पहुँचाता हूँ।", "नेटवर्क 2 के PC को पता चाहिए।"] },
        { t: "Router पर अंदर देखें", do: ["अगले क़दम वाला बटन दबाते रहें, जब तक लिफ़ाफ़ा router पर न पहुँचे।", "लिफ़ाफ़े पर क्लिक करें और बाईं और दाईं ओर Layer 3 की तुलना करें।"], why: "बाईं ओर संदेश 255.255.255.255 को जाता है, यानी सबको। दाईं ओर वह सिर्फ़ 192.168.1.5 को जाता है। अब भेजने वाला 192.168.2.1 है, इसलिए server जान जाता है कि कौन-सा pool लेना है। जब तक router server का MAC पता ढूँढता है, पहला संदेश खो सकता है। PC1 बस दोबारा पूछ लेता है।" },
        { t: "PC1 को पता मिल गया", do: ["Realtime पर क्लिक करें और थोड़ा रुकें।", "PC1 को फिर देखें।"], why: "PC1 को net2 pool से 192.168.2.100 मिला। अब एक ही server दो नेटवर्क की सेवा करता है।" },
        { t: "Ping से जाँचें", do: ["PC1 पर Command Prompt खोलें।", "कमांड लिखें।"], why: "PC1 दूसरे नेटवर्क के PC0 तक पहुँचता है। यानी server से मिला gateway भी सही है।" }
      ],
      fix: [["PC पर 169.254 वाला पता दिखता है", "वह DHCP server तक नहीं पहुँचा। केबल जाँचें, देखें कि service On है, और router पर helper address जाँचें।"], ["PC को पता मिलता है, पर वह दूसरे नेटवर्क तक नहीं पहुँचता", "Pool में Default Gateway ग़लत या ख़ाली है। उसे ठीक करें, Save करें और PC पर पता फिर से लें।"], ["नए pool ने पुराने को बदल दिया", "आपने Add की जगह Save दबाया। जो pool नहीं रहा, उसे फिर बनाएँ और Add पर क्लिक करें।"]],
      quiz: ["नेटवर्क 1 में 30 नए PC रखें, सब DHCP से चलें। Server पर क्या बदलना होगा?", "कुछ नहीं। Pool में 50 पते हैं और सिर्फ़ एक इस्तेमाल हुआ है। यही DHCP का बड़ा फ़ायदा है।"],
      test: [
        { q: "DHCP server क्या करता है?", o: ["डिवाइस को IP पते देता है", "वेब पेज खोलता है", "केबल तेज़ करता है"], w: "वह पता, mask, gateway और DNS server देता है।" },
        { q: "एक PC पर 169.254.20.5 दिखता है। क्या हुआ?", o: ["सब ठीक है", "PC नेटवर्क 169 में है", "किसी DHCP server ने जवाब नहीं दिया"], w: "किसी ने जवाब नहीं दिया, इसलिए PC ने ख़ुद को APIPA पता दे दिया।" },
        { q: "PC1 शुरू में असफल क्यों हुआ?", o: ["केबल कटी थी", "Router broadcast को आगे नहीं भेजता", "Pool भर गया था"], w: "पहला DHCP संदेश सबके लिए पुकार है। Router उसे रोक देता है।" },
        { q: "ip helper-address कहाँ लिखते हैं?", o: ["PC की तरफ़ वाले पोर्ट पर", "Server पर", "Server के पास वाले switch पर"], w: "जो पोर्ट सवाल सुनता है, उसी को पता होना चाहिए कि उसे कहाँ भेजना है।" },
        { q: "DHCP के चार क़दम कौन-से हैं?", o: ["Send, Wait, Reply, Stop", "Discover, Offer, Request, Acknowledge", "Ping, Reply, Open, Close"], w: "DORA शब्द याद रखें।" }
      ],
      ask: [
        ["DHCP की प्रक्रिया समझाइए।", "यह DORA है। Client सबको Discover भेजता है। Server Offer भेजता है। Client Request से वह पता माँगता है। Server Acknowledge से पक्का करता है।"],
        ["DHCP relay क्या है?", "वह router जो एक नेटवर्क के DHCP broadcast को सामान्य संदेश बनाकर दूसरे नेटवर्क के server तक भेजता है। Cisco पर कमांड ip helper-address है।"],
        ["DHCP कौन-से पोर्ट इस्तेमाल करता है?", "Server पर UDP 67 और client पर UDP 68।"],
        ["APIPA क्या है?", "169.254.0.0/16 का पता, जो डिवाइस ख़ुद ले लेता है जब कोई DHCP server जवाब नहीं देता। इससे वह सिर्फ़ अपने नेटवर्क के अंदर बात कर सकता है।"],
        ["किन डिवाइस का पता पक्का होना चाहिए, और क्यों?", "Router, server और printer का। दूसरे डिवाइस को वे हमेशा एक ही पते पर मिलने चाहिए।"]
      ]
    },
    bn: {
      title: "DHCP server ও relay", goal: "Server নিজে থেকেই PC-কে IP ঠিকানা দেবে, অন্য নেটওয়ার্কের PC-কেও।",
      example: "হোটেলে আপনি নিজে ঘর বাছেন না। রিসেপশন আপনাকে একটি খালি ঘরের নম্বর দেয়। DHCP server হলো সেই রিসেপশন।", need: "একটি 2911 router, দুটি 2960 switch, একটি server, দুটি PC আর straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "এতদিন আমরা প্রতিটি PC-তে হাতে ঠিকানা লিখেছি। দুটি PC-র জন্য তা সহজ। কিন্তু একটি স্কুলে 500টি PC থাকে। লিখতে কয়েক দিন লাগবে, আর দুটি PC একই ঠিকানা পেলে দুটিরই সমস্যা হবে। আমরা চাই কাজটি নিজে থেকেই হোক।", w: ["500টি PC", "হাতে লেখা", "একই ঠিকানা দুবার"] },
        { t: "হোটেলের রিসেপশন", say: "আপনি একটি হোটেলে পৌঁছালেন। ঘর আপনি নিজে বাছেন না। রিসেপশন তার তালিকা দেখে, খালি ঘর খোঁজে আর কয়েক দিনের জন্য তার নম্বর আপনাকে দেয়। আপনি চলে গেলে ঘরটি পরের অতিথির জন্য খালি হয়ে যায়।", w: ["রিসেপশন", "অতিথি", "কোনো ঘর আছে?", "ঘর 100, 1 দিনের জন্য"] },
        { t: "চারটি ছোট বার্তা", say: "PC সবাইকে ডেকে বলে: কোনো DHCP server আছে? Server একটি ঠিকানা দিতে চায়। PC বলে: আমি এটি নেব। Server বলে: ঠিক আছে, এটি আপনার। চারটি ধাপের প্রথম অক্ষর মিলে হয় DORA।", w: ["Discover", "Offer", "Request", "Acknowledge"] },
        { t: "Pool", say: "Server খালি ঠিকানার একটি তালিকা রাখে। এই তালিকাকে বলে pool। ঠিকানার সঙ্গে সে subnet mask আর default gateway-ও দেয়। আমাদের server-এ দুটি pool থাকবে, প্রতিটি নেটওয়ার্কের জন্য একটি।", w: ["নেটওয়ার্ক 1-এর pool", "নেটওয়ার্ক 2-এর pool"] },
        { t: "Router-কে সাহায্য করতে হবে", say: "প্রথম বার্তাটি সবার জন্য একটি ডাক। কিন্তু router ডাক কখনও পার হতে দেয় না। তাই ওপারের PC-র কথা server শুনতে পায় না। আমরা router-কে বলি: এই প্রশ্ন শুনলে server-এর কাছে পৌঁছে দাও। একে বলে DHCP relay।", w: ["কোনো DHCP server আছে?", "Router ডাক থামিয়ে দেয়", "Helper: আমি server-এ পৌঁছে দিই"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা server সেট করব, দুটি PC-কেই ঠিকানা চাইতে দেব, একটিকে ব্যর্থ হতে দেখব, তারপর router-এ helper যোগ করব।", w: ["দুটি নেটওয়ার্ক বানান", "Server-এ দুটি pool বানান", "PC0 চলে, PC1 চলে না", "Helper যোগ করে আবার চান"] }
      ],
      steps: [
        { t: "ডিভাইস বসান", do: ["উপরে একটি 2911 router আর তার নিচে দুটি 2960 switch বসান।", "প্রথম switch-এর নিচে একটি server আর একটি PC বসান।", "দ্বিতীয় switch-এর নিচে একটি PC বসান।"], why: "বাঁ দিকে নেটওয়ার্ক 1, সেখানে server আছে। ডান দিকে নেটওয়ার্ক 2, সেখানে server নেই।" },
        { t: "কেবল দিয়ে জুড়ুন", do: ["Straight-through কেবল নিন।", "Server আর PC0-কে Switch0-তে, আর PC1-কে Switch1-এ জুড়ুন।", "Switch0-কে router-এর GigabitEthernet0/0-তে আর Switch1-কে GigabitEthernet0/1-এ জুড়ুন।"], why: "Router-এর কাছের চিহ্নগুলো লাল, কারণ router-এর পোর্ট শুরুতে বন্ধ থাকে।" },
        { t: "Router সেট করুন", do: ["Router0-তে ক্লিক করে CLI ট্যাব খুলুন।", "no লিখুন, তারপর Enter চাপুন।", "কমান্ডগুলো লিখুন।"], why: "Router এখন দুটি নেটওয়ার্কেই আছে। Lab 10-এ আমরা এই কাজটিই করেছিলাম।" },
        { t: "Server-কে স্থায়ী ঠিকানা দিন", do: ["Server0, Desktop, IP Configuration খুলুন।", "IPv4 Address: 192.168.1.5", "Subnet Mask: 255.255.255.0", "Default Gateway: 192.168.1.1"], why: "Server অন্যদের ঠিকানা দেয়, কিন্তু তার নিজের ঠিকানা আমরা হাতে লিখি। সেটি কখনও বদলানো চলবে না, নইলে কেউ তাকে খুঁজে পাবে না।" },
        { t: "প্রথম pool বানান", do: ["Server-এ Services, তারপর DHCP খুলুন।", "Service On করুন।", "Default Gateway: 192.168.1.1", "Start IP Address: 192.168.1.100, Maximum Number of Users: 50", "Save-এ ক্লিক করুন।"], why: "Server এখন 50টি ঠিকানা দিতে পারে, 192.168.1.100 থেকে 192.168.1.149 পর্যন্ত। ছোট নম্বরগুলো router, server আর printer-এর জন্য খালি থাকে।" },
        { t: "দ্বিতীয় pool বানান", do: ["Pool Name বদলে net2 করুন।", "Default Gateway: 192.168.2.1", "Start IP Address: 192.168.2.100", "Add-এ ক্লিক করুন, Save-এ নয়।"], why: "প্রতিটি নেটওয়ার্কের নিজের pool লাগে। Add তালিকায় নতুন লাইন বানায়। Save করলে পুরোনোটি বদলে যেত।" },
        { t: "PC0 ঠিকানা চায়", do: ["PC0, Desktop, IP Configuration খুলুন।", "DHCP বাছুন আর একটু অপেক্ষা করুন।"], why: "DHCP request successful। PC0 কিছু না লিখেই ঠিকানা, mask আর gateway পেয়ে গেছে।" },
        { t: "PC1-ও চায়, কিন্তু পায় না", do: ["PC1-এও একই কাজ করুন।", "বার্তাটি পড়ুন।"], why: "DHCP failed। PC1-এর ডাক router-এ থেমে গেছে, তাই server তা শোনেইনি। কেউ উত্তর না দিলে PC এমন ঠিকানা নেয়, যা 169.254 দিয়ে শুরু। একে বলে APIPA। এটি দেখলে বুঝবেন, PC কোনো DHCP server-এ পৌঁছায়নি।" },
        { t: "Helper যোগ করুন", do: ["Router-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "যে পোর্ট প্রশ্নটি শোনে, আমরা সেখানেই এটি লিখি, মানে PC1-এর দিকে। এখন থেকে router প্রশ্নটি 192.168.1.5-এ পৌঁছে দেবে।" },
        { t: "শুধু DHCP দেখান", do: ["Simulation-এ, তারপর Show All/None-এ ক্লিক করুন।", "Edit Filters-এ ক্লিক করে DHCP বাছুন।"], why: "এখন শুধু DHCP-র বার্তা দেখা যাবে, আর কিছু নয়।" },
        { t: "PC1 আবার চায়", do: ["PC1-এ Static বেছে আবার DHCP বাছুন।", "PC1-এর নিচের খামটি দেখুন।"], why: "PC1-এর এখনও ঠিকানা নেই, তাই প্রেরকের জায়গায় সে 0.0.0.0 লেখে। সে server-কে চেনে না, তাই সবাইকে লেখে।", say: ["কোনো DHCP server আছে?", "সবার জন্য একটি প্রশ্ন।", "আমি এটি server-এ পৌঁছে দিই।", "নেটওয়ার্ক 2-এর PC-র ঠিকানা চাই।"] },
        { t: "Router-এ ভেতরে দেখুন", do: ["খামটি router-এ না পৌঁছানো পর্যন্ত পরের ধাপের বোতামে ক্লিক করুন।", "খামে ক্লিক করে বাঁ আর ডান দিকের Layer 3 তুলনা করুন।"], why: "বাঁ দিকে বার্তাটি 255.255.255.255-এ যায়, মানে সবার কাছে। ডান দিকে তা শুধু 192.168.1.5-এ যায়। প্রেরক এখন 192.168.2.1, তাই server জানে কোন pool নিতে হবে। Router যখন server-এর MAC ঠিকানা খোঁজে, তখন প্রথম বার্তাটি হারাতে পারে। PC1 আবার জিজ্ঞেস করে নেয়।" },
        { t: "PC1 ঠিকানা পেয়েছে", do: ["Realtime-এ ক্লিক করে একটু অপেক্ষা করুন।", "PC1 আবার দেখুন।"], why: "PC1 net2 pool থেকে 192.168.2.100 পেয়েছে। একটি server এখন দুটি নেটওয়ার্ককে সেবা দেয়।" },
        { t: "Ping দিয়ে পরীক্ষা করুন", do: ["PC1-এ Command Prompt খুলুন।", "কমান্ডগুলো লিখুন।"], why: "PC1 অন্য নেটওয়ার্কের PC0-তে পৌঁছায়। তার মানে server থেকে পাওয়া gateway-ও ঠিক আছে।" }
      ],
      fix: [["PC-তে 169.254 দিয়ে ঠিকানা দেখা যায়", "সে DHCP server-এ পৌঁছায়নি। কেবল দেখুন, service On আছে কি না দেখুন, আর router-এ helper address দেখুন।"], ["PC ঠিকানা পায়, কিন্তু অন্য নেটওয়ার্কে পৌঁছায় না", "Pool-এ Default Gateway ভুল বা খালি। ঠিক করে Save করুন, তারপর PC-তে ঠিকানা আবার নিন।"], ["নতুন pool পুরোনোটিকে বদলে দিয়েছে", "আপনি Add-এর বদলে Save চেপেছেন। যে pool নেই, সেটি আবার বানিয়ে Add-এ ক্লিক করুন।"]],
      quiz: ["নেটওয়ার্ক 1-এ 30টি নতুন PC রাখুন, সবগুলো DHCP ব্যবহার করবে। Server-এ কী বদলাতে হবে?", "কিছুই না। Pool-এ 50টি ঠিকানা আছে, ব্যবহার হয়েছে মাত্র একটি। এটাই DHCP-র বড় সুবিধা।"],
      test: [
        { q: "DHCP server কী করে?", o: ["ডিভাইসকে IP ঠিকানা দেয়", "ওয়েব পেজ খোলে", "কেবল দ্রুত করে"], w: "সে ঠিকানা, mask, gateway আর DNS server দেয়।" },
        { q: "একটি PC-তে 169.254.20.5 দেখা যায়। কী হয়েছে?", o: ["সব ঠিক আছে", "PC নেটওয়ার্ক 169-এ আছে", "কোনো DHCP server উত্তর দেয়নি"], w: "কেউ উত্তর দেয়নি, তাই PC নিজেকে APIPA ঠিকানা দিয়েছে।" },
        { q: "PC1 শুরুতে ব্যর্থ হলো কেন?", o: ["কেবল কাটা ছিল", "Router broadcast পার করে না", "Pool ভরে গিয়েছিল"], w: "প্রথম DHCP বার্তা সবার জন্য একটি ডাক। Router তা থামিয়ে দেয়।" },
        { q: "ip helper-address কোথায় লেখেন?", o: ["PC-র দিকের পোর্টে", "Server-এ", "Server-এর কাছের switch-এ"], w: "যে পোর্ট প্রশ্নটি শোনে, তাকেই জানতে হবে কোথায় পাঠাবে।" },
        { q: "DHCP-র চারটি ধাপ কী কী?", o: ["Send, Wait, Reply, Stop", "Discover, Offer, Request, Acknowledge", "Ping, Reply, Open, Close"], w: "DORA শব্দটি মনে রাখুন।" }
      ],
      ask: [
        ["DHCP কীভাবে কাজ করে বোঝান।", "এটি DORA। Client সবাইকে Discover পাঠায়। Server Offer পাঠায়। Client Request দিয়ে সেই ঠিকানা চায়। Server Acknowledge দিয়ে নিশ্চিত করে।"],
        ["DHCP relay কী?", "এমন router, যা এক নেটওয়ার্কের DHCP broadcast নিয়ে সাধারণ বার্তা হিসেবে অন্য নেটওয়ার্কের server-এ পাঠায়। Cisco-তে কমান্ডটি ip helper-address।"],
        ["DHCP কোন পোর্ট ব্যবহার করে?", "Server-এ UDP 67 আর client-এ UDP 68।"],
        ["APIPA কী?", "169.254.0.0/16-এর একটি ঠিকানা, যা কোনো DHCP server উত্তর না দিলে ডিভাইস নিজেই নেয়। এতে সে শুধু নিজের নেটওয়ার্কের ভেতরে কথা বলতে পারে।"],
        ["কোন ডিভাইসের ঠিকানা স্থায়ী হওয়া উচিত, আর কেন?", "Router, server আর printer-এর। অন্য ডিভাইস যেন সব সময় একই ঠিকানায় তাদের পায়।"]
      ]
    }
  };
}
