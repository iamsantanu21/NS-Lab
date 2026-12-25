{
  const A = ["Core", "Book", "Cafe", "Server0", "AP0", "link", "Server0.ip"], F = [...A, "Book.ip", "Cafe.ip"], G = [...F, "Phone0", "air", "Phone0.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Shopping mall",
    goal: "Give many shops one network, in which each shop is alone, but all can pay at the same pay server.",
    example: "The bookshop and the café are neighbours. They share the wall and the electricity company, but not the till.",
    need: "One 3560 multilayer switch, one access point, two PCs as tills, one server, one laptop and one smartphone",
    file: "98-mall.pkt", audio: true, z: .74,
    nodes: { Server0: { x: 90, y: 108, kind: "server", ip: "10.4.99.10" }, Core: { x: 320, y: 108, kind: "switch" }, AP0: { x: 480, y: 108, kind: "lwap" }, Phone0: { x: 625, y: 116, kind: "phone", ip: "10.4.40.21" }, Book: { x: 210, y: 190, ip: "10.4.11.21" }, Cafe: { x: 440, y: 190, ip: "10.4.12.21" } },
    links: [["Server0", "Core"], ["Core", "AP0"], ["AP0", "Phone0", "air"], ["Core", "Book"], ["Core", "Cafe"]],
    idea: [
      { t: "Why do we need this?", say: "A mall has a hundred shops, but only one owner of the building. Not every shop orders its own internet line. The mall offers the network, like water and electricity. But the shops are rivals. No shop may look into the till of another.", w: ["One building", "A hundred shops", "They are rivals"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 1 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "Water pipes and front doors", say: "The water in the mall comes through one big pipe. From there a small pipe goes to each shop. The baker cannot turn on the tap of the hairdresser. And every shop has its own front door with its own key. One supply, but separate shops.", w: ["Mall", "Bookshop", "Café"],
        draw: [{ k: "part", x: 320, y: 105, w: 220, h: 78, t: 0, key: true, at: 1 }, { k: "line", x: 260, y: 146, x2: 175, y2: 225, at: 4 }, { k: "line", x: 380, y: 146, x2: 465, y2: 225, at: 4 }, { k: "part", x: 160, y: 268, w: 210, h: 82, t: 1, at: 5 }, { k: "part", x: 480, y: 268, w: 210, h: 82, t: 2, at: 6 }] },
      { t: "One VLAN for each shop", say: "Each shop gets its own VLAN and its own addresses. The number helps: shop eleven has VLAN eleven. If a shop moves out, you delete one VLAN. If a new one comes, you copy one. Nobody else notices anything.", w: ["VLAN 11: bookshop", "VLAN 12: café", "VLAN 40: visitors"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "All meet at one place", say: "There is one thing that all shops need: the pay server. So the list says: the till may go to the pay server with HTTPS, and nowhere else. The visitors see only the page of the mall. And one port knows only one till.", w: ["Till to pay server: yes", "Till to till: no", "One port, one till"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "Our plan", say: "One switch does everything today. We give it the shops, the addresses and the rules. Then the bookshop pays, and tries to look at the café. After that somebody swaps the till for his own laptop. What does the port say?", w: ["Shops and rules", "Pay and peek", "Swap the till"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 9 }] }
    ],
    steps: [
      { t: "The mall", img: "01-network", hi: [22, 195, 371, 363], show: A, do: ["One Multilayer Switch 3560 for the whole house.", "Fa0/1: the till of the bookshop. Fa0/2: the till of the café. Fa0/3: an Access Point. Fa0/4: the pay server.", "A Smartphone for a visitor."], why: "Two PCs play the tills. We call them Book and Cafe." },
      { t: "Every shop gets its own room", img: "02-shops", hi: C(133, 175), show: A, do: ["Multilayer Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Mall\nip routing\nvlan 11\nname BOOKSHOP\nvlan 12\nname CAFE\nvlan 40\nname VISITORS\nvlan 99\nname PAY\nexit\nint fa0/1\nswitchport mode access\nswitchport access vlan 11\nswitchport port-security\nswitchport port-security mac-address sticky\nswitchport port-security violation shutdown\nspanning-tree portfast\nint fa0/2\nswitchport mode access\nswitchport access vlan 12\nswitchport port-security\nswitchport port-security mac-address sticky\nswitchport port-security violation shutdown\nspanning-tree portfast\nint fa0/3\nswitchport mode access\nswitchport access vlan 40\nspanning-tree portfast\nint fa0/4\nswitchport mode access\nswitchport access vlan 99\nspanning-tree portfast\nint range fa0/5 - 24\nshutdown\nint vlan 11\nip address 10.4.11.1 255.255.255.0\nint vlan 12\nip address 10.4.12.1 255.255.255.0\nint vlan 40\nip address 10.4.40.1 255.255.255.0\nint vlan 99\nip address 10.4.99.1 255.255.255.0\nexit\nip dhcp excluded-address 10.4.11.1 10.4.11.20\nip dhcp excluded-address 10.4.12.1 10.4.12.20\nip dhcp excluded-address 10.4.40.1 10.4.40.20\nip dhcp pool BOOKSHOP\nnetwork 10.4.11.0 255.255.255.0\ndefault-router 10.4.11.1\nip dhcp pool CAFE\nnetwork 10.4.12.0 255.255.255.0\ndefault-router 10.4.12.1\nip dhcp pool VISITORS\nnetwork 10.4.40.0 255.255.255.0\ndefault-router 10.4.40.1\nexit\nip access-list extended SHOPS\npermit udp any any eq bootps\npermit tcp any host 10.4.99.10 eq 443\ndeny ip any any\nip access-list extended VISITORS\npermit udp any any eq bootps\npermit tcp any host 10.4.99.10 eq www\ndeny ip any any\nint vlan 11\nip access-group SHOPS in\nint vlan 12\nip access-group SHOPS in\nint vlan 40\nip access-group VISITORS in\nend\nwrite", why: "Shop 11 is VLAN 11, shop 12 is VLAN 12. On each till port port security is on: only the first device it meets may work there." },
      { t: "Empty shops are locked", img: "03-shut", hi: C(127, 134), show: A, do: ["Look at this part of the same text."], why: "Twenty ports are not used, so they are off. In a real mall a socket in an empty shop is a gift for a thief." },
      { t: "Water and electricity for all", img: "04-addresses", hi: C(164, 310), show: A, do: ["The next part of the same text."], why: "One gateway and one pool of addresses for each shop, and one for the visitors. The mall delivers, the shops only plug in." },
      { t: "The rules of the house", img: "05-rules", hi: C(61, 151), show: A, do: ["The end of the same text."], why: "SHOPS: an address and HTTPS to the pay server, nothing else. VISITORS: an address and the page of the mall, nothing else. One list serves all shops, even a hundred." },
      { t: "The pay server", img: "06-server", hi: [418, 172, 654, 108], show: A, do: ["Server0: 10.4.99.10, mask 255.255.255.0, gateway 10.4.99.1"], why: "All shops need it, so it has its own room, 99." },
      { t: "The page of the mall", img: "07-page", hi: [560, 126, 512, 30], show: A, do: ["Services, HTTP, index.html, edit. Save. HTTP and HTTPS stay on."], cmd: "<html><h1>City Mall</h1><p>Welcome. Shops pay here with HTTPS.</p></html>", why: "In our lab one page serves both. In a real mall paying and advertising stand on two servers." },
      { t: "Wi-Fi for the visitors", img: "08-wifi", hi: [530, 140, 540, 120], show: A, do: ["Access Point0, Config, Port 1. SSID Mall-Guest, Authentication Disabled."], why: "Open for all, like the doors of the mall." },
      { t: "A visitor comes in", img: "09-phone", hi: [562, 418, 512, 90], show: G, do: ["Smartphone0, Config, Wireless0: SSID Mall-Guest. DHCP."], why: "10.4.40.21. The visitors have the number 40.",
        flow: [["Phone0", "AP0", "DHCP", "Hello! An address, please.", "req", ["Phone0", "Core", "Discover"]], ["AP0", "Phone0", "DHCP", "You get 10.4.40.21.", "rep", ["Core", "Phone0", "10.4.40.21"]]] },
      { t: "The tills switch on", img: "10-till", hi: [418, 170, 654, 130], show: G, do: ["Book and Cafe: DHCP."], why: "The bookshop gets 10.4.11.21, the café 10.4.12.21. In this moment the switch also learns their network cards.",
        flow: [["Book", "Core", "DHCP", "I am the bookshop.", "req", ["Book", "Core", "Discover"]], ["Core", "Book", "DHCP", "Shop 11: 10.4.11.21.", "rep", ["Core", "Book", "10.4.11.21"]]] },
      { t: "A look at the neighbour", img: "11-cafe-no", hi: P(83, 153), show: G, do: ["Book, Command Prompt."], cmd: "ping 10.4.12.21", why: "Refused by 10.4.11.1. The shops hang on the same switch and still never see each other.",
        flow: [["Book", "Core", "ICMP", "What does the café sell today?", "req", ["Book", "Cafe"]], ["Core", "Book", "ICMP", "That is not your business.", "rep", ["10.4.11.1", "Book"]]] },
      { t: "The bookshop pays", img: "12-pay-ok", hi: [418, 104, 654, 124], show: G, do: ["Book, Web Browser: https://10.4.99.10"], why: "It works, but only with https. With http the list would say no.",
        flow: [["Book", "Core", "HTTPS", "One book is paid by card.", "req", ["Book", "Server0", "encrypted"]], ["Core", "Server0", "HTTPS", "Paying is always allowed.", "req", ["Book", "Server0", "encrypted"]], ["Server0", "Core", "HTTPS", "Thank you!", "rep", ["Server0", "Book", "encrypted"]]] },
      { t: "The visitor and the till", img: "13-visitor-no", hi: P(83, 153), show: G, do: ["Smartphone0, Command Prompt."], cmd: "ping 10.4.11.21", why: "Refused again, this time by 10.4.40.1. The till is closed to everybody.",
        flow: [["Phone0", "AP0", "ICMP", "To the till of the bookshop.", "req", ["Phone0", "Book"]], ["Core", "AP0", "ICMP", "Not for visitors.", "rep", ["10.4.40.1", "Phone0"]]] },
      { t: "The proof in between", img: "15-proof", hi: C(173, 228), show: G, do: ["Multilayer Switch0, CLI."], cmd: "show access-lists\nshow port-security", why: "SHOPS: six messages to the pay server, four refused. VISITORS: four refused. And no port has seen a stranger yet." },
      { t: "The page for the visitors", img: "14-visitor-page", hi: [418, 104, 654, 124], show: G, do: ["Smartphone0, Web Browser: http://10.4.99.10"], why: "The visitor may see this page, but with http only. The door for paying stays closed for the phone.",
        flow: [["Phone0", "AP0", "HTTP", "What is on in the mall?", "req", ["Phone0", "Server0", "GET /"]], ["Server0", "Core", "HTTP", "Welcome!", "rep", ["Server0", "Phone0", "200 OK"]]] },
      { t: "Somebody swaps the till", img: "16-laptop", hi: [418, 170, 654, 130], show: G, do: ["Pull the cable out of Book. Put a Laptop on Fa0/1. DHCP."], why: "DHCP failed. The address 169.254 means: nobody has answered. The port has already closed itself.",
        flow: [["Book", "Core", "DHCP", "I am the till. An address, please!", "req", ["Laptop", "Core", "Discover"]], ["Core", "Book", "DHCP", "I do not know this card. Closed.", "rep", ["Core", "Laptop"]]] },
      { t: "What does the port say?", img: "17-closed", hi: C(165, 298), show: G, do: ["Multilayer Switch0, CLI."], cmd: "show port-security\nshow port-security interface fa0/1", why: "One violation, Secure-shutdown, and the number of the strange card. The café next door works on and notices nothing." },
      { t: "The mall is open", img: "18-done", hi: [22, 195, 371, 363], show: G, do: ["Remove the laptop, put Book back on Fa0/1.", "Switch: open the port again. Save the file."], cmd: "conf t\nint fa0/1\nshutdown\nno shutdown\nend\nwrite", why: "One owner, many shops, one short set of rules. Shop number 13 can come tomorrow." }
    ],
    fix: [["A till gets no address", "Does the list have the line for bootps? Is there a DHCP pool for this VLAN?"], ["The till cannot pay", "Open https and not http. The list allows only port 443, and HTTPS must be on at the server."], ["The port of the café is red", "Port security has seen a second device. Plug in the right one, then shutdown and no shutdown."], ["One shop sees the other", "The list must hang on each shop VLAN with in. Look at show ip interface vlan 11."]],
    quiz: ["The café opens a second till. The port has port security. What do you do?", "The second till gets its own port in VLAN 12, with its own port security. Do not put a cheap switch behind the old port: then two cards come through one port, and the port closes. That is exactly its job."],
    test: [
      { q: "Why does each shop have its own VLAN?", o: ["So that no shop sees another", "So that it looks tidy", "For cheaper cables"], a: 0, w: "The shops are rivals." },
      { q: "What do all shops share?", o: ["The pay server", "The till", "The money"], a: 0, w: "The list lets only this way through." },
      { q: "What happens when somebody swaps the till for a laptop?", o: ["The port closes", "The laptop can pay", "Nothing"], a: 0, w: "The port knows only the card of the till." },
      { q: "What may visitors open?", o: ["Only the page of the mall", "The tills", "The switch"], a: 0, w: "Port 80 of the server, nothing else." },
      { q: "A shop moves out. What do you do?", o: ["Remove its VLAN and close its ports", "Nothing", "Restart the mall"], a: 0, w: "Old open doors are dangerous." }
    ],
    ask: [
      ["What does multi-tenancy mean?", "Several customers use the same devices, but each sees only its own part. In the mall these are VLANs with lists. In data centres and clouds these are VRFs and VXLAN."],
      ["What is a VRF?", "A router with several separate routing tables. Two customers can even use the same addresses, and they never meet. VLANs separate layer 2, VRFs separate layer 3."],
      ["What are the three reactions of port security?", "Protect throws the packets away silently. Restrict throws them away, counts and reports. Shutdown closes the port. Shutdown is the default."],
      ["How do you open a port in err-disabled state again?", "First remove the cause. Then shutdown and no shutdown. Or automatically after some time with errdisable recovery."],
      ["How do you do this for 300 shops without typing errors?", "With a table and a template: a script, for example Ansible or Python, makes VLAN, pool and list from each line. The list for all shops is the same."],
      ["What does PCI DSS want from the network?", "Separate the systems with card data, allow only needed traffic, encrypt on the way, no default passwords, keep logs, and test the separation regularly."]
    ],
    hi: {
      title: "Shopping mall", goal: "बहुत-सी दुकानों को एक नेटवर्क दें, जिसमें हर दुकान अलग हो, पर सब एक ही pay server पर भुगतान कर सकें।",
      example: "किताबों की दुकान और café पड़ोसी हैं। दीवार और बिजली कंपनी साझी है, पर गल्ला नहीं।", need: "एक 3560 multilayer switch, एक access point, till के लिए दो PC, एक server, एक laptop और एक smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Mall में सौ दुकानें होती हैं, पर इमारत का मालिक एक। हर दुकान अपनी internet line नहीं लेती। Mall नेटवर्क देता है, जैसे पानी और बिजली। पर दुकानें एक-दूसरे की प्रतियोगी हैं। कोई दुकान दूसरी के गल्ले में न झाँक सके।", w: ["एक इमारत", "सौ दुकानें", "आपस में मुक़ाबला"] },
        { t: "पानी की पाइप और दरवाज़े", say: "Mall में पानी एक बड़ी पाइप से आता है। वहाँ से हर दुकान तक एक छोटी पाइप जाती है। हलवाई, नाई का नल नहीं खोल सकता। और हर दुकान का अपना दरवाज़ा और अपनी चाबी है। आपूर्ति एक, पर दुकानें अलग।", w: ["Mall", "किताबों की दुकान", "Café"] },
        { t: "हर दुकान का एक VLAN", say: "हर दुकान को अपना VLAN और अपने पते मिलते हैं। नंबर मदद करता है: दुकान ग्यारह का VLAN ग्यारह। दुकान चली जाए, तो एक VLAN मिटा दें। नई आए, तो एक की नक़ल कर लें। बाक़ी किसी को पता भी नहीं चलता।", w: ["VLAN 11: किताबें", "VLAN 12: café", "VLAN 40: मेहमान"] },
        { t: "सब एक जगह मिलते हैं", say: "एक चीज़ सब दुकानों को चाहिए: pay server। इसलिए सूची कहती है: till HTTPS से pay server तक जा सकता है, और कहीं नहीं। मेहमान सिर्फ़ mall का पन्ना देखते हैं। और एक पोर्ट सिर्फ़ एक till को पहचानता है।", w: ["Till से pay server: हाँ", "Till से till: नहीं", "एक पोर्ट, एक till"] },
        { t: "हमारी योजना", say: "आज एक ही switch सब करता है। हम उसे दुकानें, पते और नियम देते हैं। फिर किताबों की दुकान भुगतान करती है, और café में झाँकने की कोशिश करती है। उसके बाद कोई till हटाकर अपना laptop लगा देता है। पोर्ट क्या कहेगा?", w: ["दुकानें और नियम", "भुगतान और ताक-झाँक", "Till बदलें"] }
      ],
      steps: [
        { t: "हमारा mall", do: ["पूरे घर के लिए एक Multilayer Switch 3560।", "Fa0/1: किताबों की दुकान का till। Fa0/2: café का till। Fa0/3: Access Point। Fa0/4: pay server।", "एक ग्राहक के लिए Smartphone।"], why: "दो PC till बनते हैं। हम उन्हें Book और Cafe कहते हैं।" },
        { t: "हर दुकान को अपना कमरा", do: ["Multilayer Switch0, CLI। यह text paste करें।"], why: "दुकान 11 का VLAN 11, दुकान 12 का VLAN 12। हर till के पोर्ट पर port security चालू है: जो डिवाइस पहले मिला, वही वहाँ चलेगा।" },
        { t: "ख़ाली दुकानों पर ताला", do: ["उसी text का यह हिस्सा देखें।"], why: "बीस पोर्ट काम में नहीं हैं, इसलिए बंद हैं। असली mall में ख़ाली दुकान का चालू पोर्ट चोर के लिए तोहफ़ा है।" },
        { t: "सबके लिए बिजली और पानी", do: ["उसी text का अगला हिस्सा।"], why: "हर दुकान के लिए एक gateway और पतों का एक pool, और एक ग्राहकों के लिए। Mall सब देता है, दुकानें बस केबल लगाती हैं।" },
        { t: "घर के नियम", do: ["उसी text का आख़िरी हिस्सा।"], why: "SHOPS: एक पता और pay server तक HTTPS, बस। VISITORS: एक पता और mall का पेज, बस। एक ही सूची सारी दुकानों के लिए काफ़ी है, सौ हों तब भी।" },
        { t: "Pay server", do: ["Server0: 10.4.99.10, mask 255.255.255.0, gateway 10.4.99.1"], why: "यह सब दुकानों को चाहिए, इसलिए इसका अपना कमरा है, 99।" },
        { t: "Mall का पेज", do: ["Services, HTTP, index.html, edit। Save। HTTP और HTTPS चालू रहें।"], why: "हमारी lab में एक पेज दोनों काम करता है। असली mall में भुगतान और विज्ञापन दो अलग server पर होते हैं।" },
        { t: "ग्राहकों का Wi-Fi", do: ["Access Point0, Config, Port 1। SSID Mall-Guest, Authentication Disabled।"], why: "सबके लिए खुला, mall के दरवाज़ों की तरह।" },
        { t: "एक ग्राहक आता है", do: ["Smartphone0, Config, Wireless0: SSID Mall-Guest। DHCP।"], why: "10.4.40.21। ग्राहकों का नंबर 40 है।", say: ["नमस्ते! एक पता दीजिए।", "आपको 10.4.40.21 मिला।"] },
        { t: "Till चालू होते हैं", do: ["Book और Cafe: DHCP।"], why: "किताबों की दुकान को 10.4.11.21 मिलता है, café को 10.4.12.21। इसी पल switch उनके network card भी याद कर लेता है।", say: ["मैं किताबों की दुकान हूँ।", "दुकान 11: 10.4.11.21।"] },
        { t: "पड़ोसी पर एक नज़र", do: ["Book, Command Prompt।"], why: "10.4.11.1 ने मना किया। दुकानें एक ही switch पर हैं, फिर भी एक-दूसरे को नहीं देखतीं।", say: ["Café आज क्या बेच रहा है?", "यह आपका काम नहीं।"] },
        { t: "किताबों की दुकान भुगतान करती है", do: ["Book, Web Browser: https://10.4.99.10"], why: "यह चलता है, पर सिर्फ़ https से। http पर सूची मना कर देती।", say: ["एक किताब का भुगतान card से।", "भुगतान की हमेशा इजाज़त है।", "धन्यवाद!"] },
        { t: "ग्राहक और till", do: ["Smartphone0, Command Prompt।"], why: "फिर मना, इस बार 10.4.40.1 ने। Till सबके लिए बंद है।", say: ["किताबों की दुकान के till तक।", "ग्राहकों के लिए नहीं।"] },
        { t: "बीच में सबूत", do: ["Multilayer Switch0, CLI।"], why: "SHOPS: pay server तक छह संदेश, चार रोके। VISITORS: चार रोके। और अभी तक किसी पोर्ट ने कोई अजनबी नहीं देखा।" },
        { t: "ग्राहकों का पेज", do: ["Smartphone0, Web Browser: http://10.4.99.10"], why: "ग्राहक यह पेज देख सकता है, पर सिर्फ़ http से। भुगतान का दरवाज़ा phone के लिए बंद है।", say: ["Mall में आज क्या है?", "स्वागत है!"] },
        { t: "कोई till बदल देता है", do: ["Book से केबल निकालें। Fa0/1 पर एक Laptop लगाएँ। DHCP।"], why: "DHCP नहीं चला। पता 169.254 का मतलब: किसी ने जवाब नहीं दिया। पोर्ट पहले ही ख़ुद को बंद कर चुका है।", say: ["मैं till हूँ। एक पता दीजिए!", "यह card मैं नहीं जानता। बंद।"] },
        { t: "पोर्ट क्या कहता है?", do: ["Multilayer Switch0, CLI।"], why: "एक violation, Secure-shutdown, और अजनबी card का नंबर। बग़ल का café चलता रहता है और उसे कुछ पता नहीं चलता।" },
        { t: "Mall खुला है", do: ["Laptop हटाएँ, Book को फिर Fa0/1 पर लगाएँ।", "Switch: पोर्ट फिर खोलें। फ़ाइल सेव करें।"], why: "एक मालिक, कई दुकानें, थोड़े से नियम। 13 नंबर की दुकान कल आ सकती है।" }
      ],
      fix: [["Till को पता नहीं मिलता", "क्या सूची में bootps की पंक्ति है? क्या इस VLAN का DHCP pool बना है?"], ["Till भुगतान नहीं कर पाता", "http नहीं, https खोलें। सूची सिर्फ़ port 443 जाने देती है, और server पर HTTPS चालू हो।"], ["Café का पोर्ट लाल है", "Port security ने दूसरा डिवाइस देखा है। सही वाला लगाएँ, फिर shutdown और no shutdown करें।"], ["एक दुकान दूसरी को देख लेती है", "सूची हर दुकान के VLAN पर in के साथ लगी हो। show ip interface vlan 11 देखें।"]],
      quiz: ["Café दूसरा till लगाता है। पोर्ट पर port security है। क्या करेंगे?", "दूसरे till को VLAN 12 में अपना पोर्ट मिले, अपनी port security के साथ। पुराने पोर्ट के पीछे सस्ता switch न लगाएँ: तब एक पोर्ट से दो card आते हैं और पोर्ट बंद हो जाता है। यही उसका काम है।"],
      test: [
        { q: "हर दुकान का अपना VLAN क्यों है?", o: ["ताकि कोई दुकान दूसरी को न देखे", "ताकि साफ़ दिखे", "सस्ती केबल के लिए"], w: "दुकानें आपस में प्रतियोगी हैं।" },
        { q: "सब दुकानें क्या बाँटती हैं?", o: ["Pay server", "Till", "पैसे"], w: "सूची सिर्फ़ यही रास्ता खोलती है।" },
        { q: "कोई till हटाकर laptop लगाए, तो क्या होता है?", o: ["पोर्ट बंद हो जाता है", "Laptop भुगतान कर सकता है", "कुछ नहीं"], w: "पोर्ट सिर्फ़ till का card पहचानता है।" },
        { q: "मेहमान क्या खोल सकते हैं?", o: ["सिर्फ़ mall का पन्ना", "Till", "Switch"], w: "Server का port 80, और कुछ नहीं।" },
        { q: "एक दुकान चली जाती है। क्या करेंगे?", o: ["उसका VLAN हटाएँ और पोर्ट बंद करें", "कुछ नहीं", "Mall को restart करें"], w: "पुराने खुले दरवाज़े ख़तरनाक हैं।" }
      ],
      ask: [
        ["Multi-tenancy का मतलब क्या है?", "कई ग्राहक एक ही डिवाइस इस्तेमाल करते हैं, पर हर एक सिर्फ़ अपना हिस्सा देखता है। Mall में यह VLAN और सूची से होता है, data centre और cloud में VRF और VXLAN से।"],
        ["VRF क्या है?", "कई अलग routing table वाला एक router। दो ग्राहक एक जैसे पते भी ले सकते हैं, फिर भी कभी नहीं मिलते। VLAN layer 2 को अलग करता है, VRF layer 3 को।"],
        ["Port security की तीन प्रतिक्रियाएँ कौन-सी हैं?", "Protect चुपचाप packet फेंकता है। Restrict फेंकता है, गिनता है और बताता है। Shutdown पोर्ट बंद करता है। Default shutdown है।"],
        ["Err-disabled पोर्ट को दोबारा कैसे खोलेंगे?", "पहले कारण हटाएँ। फिर shutdown और no shutdown। या errdisable recovery से, जो कुछ देर बाद ख़ुद खोल देता है।"],
        ["300 दुकानों के लिए यह बिना ग़लती कैसे करेंगे?", "तालिका और template से: एक script, जैसे Ansible या Python, हर पंक्ति से VLAN, pool और सूची बनाती है। सब दुकानों की सूची एक ही है।"],
        ["PCI DSS नेटवर्क से क्या चाहता है?", "Card data वाले system अलग हों, सिर्फ़ ज़रूरी traffic चले, रास्ते में encryption हो, default पासवर्ड न हों, log रखे जाएँ, और अलगाव की नियमित जाँच हो।"]
      ]
    },
    bn: {
      title: "Shopping mall", goal: "অনেক দোকানকে এক নেটওয়ার্ক দিন, যেখানে প্রতিটি দোকান আলাদা, কিন্তু সবাই একই pay server-এ দাম মেটাতে পারে।",
      example: "বইয়ের দোকান আর café প্রতিবেশী। দেওয়াল আর বিদ্যুৎ কোম্পানি এক, কিন্তু টাকার বাক্স আলাদা।", need: "একটি 3560 multilayer switch, একটি access point, till হিসেবে দুটি PC, একটি server, একটি laptop আর একটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "Mall-এ একশো দোকান, কিন্তু বাড়ির মালিক একজন। প্রতিটি দোকান নিজের internet line নেয় না। Mall নেটওয়ার্ক দেয়, যেমন জল আর বিদ্যুৎ। কিন্তু দোকানগুলি একে অন্যের প্রতিযোগী। কোনো দোকান যেন অন্যের টাকার বাক্সে উঁকি দিতে না পারে।", w: ["একটি বাড়ি", "একশো দোকান", "তারা প্রতিযোগী"] },
        { t: "জলের পাইপ আর দরজা", say: "Mall-এ জল আসে একটি বড় পাইপে। সেখান থেকে প্রতিটি দোকানে একটি ছোট পাইপ যায়। মিষ্টির দোকানি নাপিতের কল খুলতে পারেন না। আর প্রতিটি দোকানের নিজের দরজা, নিজের চাবি। সরবরাহ এক, কিন্তু দোকান আলাদা।", w: ["Mall", "বইয়ের দোকান", "Café"] },
        { t: "প্রতি দোকানের একটি VLAN", say: "প্রতিটি দোকান পায় নিজের VLAN আর নিজের ঠিকানা। নম্বরটি কাজে লাগে: এগারো নম্বর দোকানের VLAN এগারো। দোকান চলে গেলে একটি VLAN মুছুন। নতুন এলে একটি নকল করুন। আর কেউ কিছু টেরও পায় না।", w: ["VLAN 11: বইয়ের দোকান", "VLAN 12: café", "VLAN 40: অতিথি"] },
        { t: "সবাই এক জায়গায় মেলে", say: "একটি জিনিস সব দোকানের চাই: pay server। তাই তালিকা বলে: till HTTPS দিয়ে pay server-এ যেতে পারে, আর কোথাও নয়। অতিথিরা শুধু mall-এর পাতা দেখেন। আর একটি পোর্ট শুধু একটি till-কে চেনে।", w: ["Till থেকে pay server: হ্যাঁ", "Till থেকে till: না", "এক পোর্ট, এক till"] },
        { t: "আমাদের পরিকল্পনা", say: "আজ একটি switch-ই সব করে। আমরা তাকে দিই দোকান, ঠিকানা আর নিয়ম। তারপর বইয়ের দোকান দাম মেটায়, আর café-তে উঁকি দেওয়ার চেষ্টা করে। এরপর কেউ till খুলে নিজের laptop লাগায়। পোর্ট কী বলে?", w: ["দোকান আর নিয়ম", "দাম মেটানো আর উঁকি", "Till বদল"] }
      ],
      steps: [
        { t: "আমাদের mall", do: ["পুরো বাড়ির জন্য একটি Multilayer Switch 3560।", "Fa0/1: বইয়ের দোকানের till। Fa0/2: café-র till। Fa0/3: Access Point। Fa0/4: pay server।", "একজন ক্রেতার জন্য Smartphone।"], why: "দুটি PC till সাজে। আমরা তাদের Book আর Cafe বলি।" },
        { t: "প্রতিটি দোকানের নিজের ঘর", do: ["Multilayer Switch0, CLI। Text-টি paste করুন।"], why: "11 নম্বর দোকানের VLAN 11, 12 নম্বরের VLAN 12। প্রতিটি till-এর পোর্টে port security চালু: প্রথম যে ডিভাইস আসে, শুধু সে-ই সেখানে চলে।" },
        { t: "খালি দোকানে তালা", do: ["একই text-এর এই অংশটি দেখুন।"], why: "কুড়িটি পোর্ট কাজে লাগে না, তাই বন্ধ। আসল mall-এ খালি দোকানের চালু পোর্ট চোরের কাছে উপহার।" },
        { t: "সবার জন্য জল আর বিদ্যুৎ", do: ["একই text-এর পরের অংশ।"], why: "প্রতিটি দোকানের জন্য একটি gateway আর ঠিকানার একটি pool, আর একটি ক্রেতাদের জন্য। Mall সব দেয়, দোকান শুধু কেবল লাগায়।" },
        { t: "বাড়ির নিয়ম", do: ["একই text-এর শেষ অংশ।"], why: "SHOPS: একটি ঠিকানা আর pay server-এ HTTPS, ব্যস। VISITORS: একটি ঠিকানা আর mall-এর পেজ, ব্যস। একটি তালিকাই সব দোকানের জন্য যথেষ্ট, একশোটি হলেও।" },
        { t: "Pay server", do: ["Server0: 10.4.99.10, mask 255.255.255.0, gateway 10.4.99.1"], why: "সব দোকানেরই এটি লাগে, তাই এর নিজের ঘর আছে, 99।" },
        { t: "Mall-এর পেজ", do: ["Services, HTTP, index.html, edit। Save। HTTP আর HTTPS চালু থাকুক।"], why: "আমাদের lab-এ একটি পেজই দুটি কাজ করে। আসল mall-এ টাকা দেওয়া আর বিজ্ঞাপন দুটি আলাদা server-এ থাকে।" },
        { t: "ক্রেতাদের Wi-Fi", do: ["Access Point0, Config, Port 1। SSID Mall-Guest, Authentication Disabled।"], why: "সবার জন্য খোলা, mall-এর দরজার মতো।" },
        { t: "একজন ক্রেতা আসেন", do: ["Smartphone0, Config, Wireless0: SSID Mall-Guest। DHCP।"], why: "10.4.40.21। ক্রেতাদের নম্বর 40।", say: ["নমস্কার! একটি ঠিকানা দিন।", "আপনি পেলেন 10.4.40.21।"] },
        { t: "Till চালু হয়", do: ["Book আর Cafe: DHCP।"], why: "বইয়ের দোকান পায় 10.4.11.21, café পায় 10.4.12.21। এই মুহূর্তেই switch তাদের network card-ও মনে রাখে।", say: ["আমি বইয়ের দোকান।", "11 নম্বর দোকান: 10.4.11.21।"] },
        { t: "প্রতিবেশীর দিকে এক নজর", do: ["Book, Command Prompt।"], why: "10.4.11.1 মানা করেছে। দোকানগুলি একই switch-এ, তবু একে অন্যকে দেখতে পায় না।", say: ["Café আজ কী বিক্রি করছে?", "এটি আপনার বিষয় নয়।"] },
        { t: "বইয়ের দোকান টাকা দেয়", do: ["Book, Web Browser: https://10.4.99.10"], why: "কাজ করে, কিন্তু শুধু https দিয়ে। http হলে তালিকা মানা করত।", say: ["একটি বইয়ের দাম card-এ।", "টাকা দেওয়া সবসময় চলে।", "ধন্যবাদ!"] },
        { t: "ক্রেতা আর till", do: ["Smartphone0, Command Prompt।"], why: "আবার মানা, এবার 10.4.40.1 করেছে। Till সবার জন্য বন্ধ।", say: ["বইয়ের দোকানের till-এ যাব।", "ক্রেতাদের জন্য নয়।"] },
        { t: "মাঝখানে প্রমাণ", do: ["Multilayer Switch0, CLI।"], why: "SHOPS: pay server-এ ছটি বার্তা, চারটি আটকানো। VISITORS: চারটি আটকানো। আর এখনও কোনো পোর্ট অচেনা কাউকে দেখেনি।" },
        { t: "ক্রেতাদের পেজ", do: ["Smartphone0, Web Browser: http://10.4.99.10"], why: "ক্রেতা এই পেজ দেখতে পারেন, কিন্তু শুধু http দিয়ে। টাকা দেওয়ার দরজা phone-এর জন্য বন্ধ।", say: ["Mall-এ আজ কী আছে?", "স্বাগতম!"] },
        { t: "কেউ till বদলে দেয়", do: ["Book থেকে কেবল খুলুন। Fa0/1-এ একটি Laptop লাগান। DHCP।"], why: "DHCP হলো না। 169.254 ঠিকানার মানে: কেউ উত্তর দেয়নি। পোর্ট আগেই নিজেকে বন্ধ করে ফেলেছে।", say: ["আমি till। একটি ঠিকানা দিন!", "এই card আমি চিনি না। বন্ধ।"] },
        { t: "পোর্ট কী বলছে?", do: ["Multilayer Switch0, CLI।"], why: "একটি violation, Secure-shutdown, আর অচেনা card-এর নম্বর। পাশের café চলতেই থাকে, কিছুই টের পায় না।" },
        { t: "Mall খোলা", do: ["Laptop সরান, Book আবার Fa0/1-এ লাগান।", "Switch: পোর্টটি আবার খুলুন। ফাইল সেভ করুন।"], why: "একজন মালিক, অনেক দোকান, অল্প কটি নিয়ম। 13 নম্বর দোকান কালই আসতে পারে।" }
      ],
      fix: [["Till ঠিকানা পায় না", "তালিকায় bootps-এর লাইন আছে তো? এই VLAN-এর DHCP pool আছে তো?"], ["Till দাম মেটাতে পারে না", "http নয়, https খুলুন। তালিকা শুধু port 443 ছাড়ে, আর server-এ HTTPS চালু থাকতে হবে।"], ["Café-র পোর্ট লাল", "Port security দ্বিতীয় একটি ডিভাইস দেখেছে। ঠিকটি লাগান, তারপর shutdown আর no shutdown দিন।"], ["এক দোকান অন্যটিকে দেখতে পায়", "তালিকা প্রতিটি দোকানের VLAN-এ in দিয়ে লাগানো থাকবে। show ip interface vlan 11 দেখুন।"]],
      quiz: ["Café দ্বিতীয় একটি till বসায়। পোর্টে port security আছে। কী করবেন?", "দ্বিতীয় till VLAN 12-তে নিজের পোর্ট পাবে, নিজের port security সহ। পুরোনো পোর্টের পেছনে সস্তা switch লাগাবেন না: তাহলে এক পোর্ট দিয়ে দুটি card আসে, আর পোর্ট বন্ধ হয়ে যায়। সেটাই তার কাজ।"],
      test: [
        { q: "প্রতিটি দোকানের নিজের VLAN কেন?", o: ["যাতে কেউ অন্য দোকান না দেখে", "যাতে গোছানো লাগে", "সস্তা কেবলের জন্য"], w: "দোকানগুলি একে অন্যের প্রতিযোগী।" },
        { q: "সব দোকান কী ভাগ করে?", o: ["Pay server", "Till", "টাকা"], w: "তালিকা শুধু এই পথটিই খোলে।" },
        { q: "কেউ till খুলে laptop লাগালে কী হয়?", o: ["পোর্ট বন্ধ হয়ে যায়", "Laptop দাম মেটাতে পারে", "কিছু না"], w: "পোর্ট শুধু till-এর card চেনে।" },
        { q: "অতিথিরা কী খুলতে পারেন?", o: ["শুধু mall-এর পাতা", "Till", "Switch"], w: "Server-এর port 80, আর কিছু নয়।" },
        { q: "একটি দোকান চলে গেল। কী করবেন?", o: ["তার VLAN মুছে পোর্ট বন্ধ করব", "কিছু না", "Mall restart করব"], w: "পুরোনো খোলা দরজা বিপজ্জনক।" }
      ],
      ask: [
        ["Multi-tenancy মানে কী?", "কয়েকজন গ্রাহক একই ডিভাইস ব্যবহার করেন, কিন্তু প্রত্যেকে শুধু নিজের অংশ দেখেন। Mall-এ তা VLAN আর তালিকা দিয়ে, data centre আর cloud-এ VRF আর VXLAN দিয়ে।"],
        ["VRF কী?", "একটি router, যার কয়েকটি আলাদা routing table। দুই গ্রাহক একই ঠিকানাও নিতে পারেন, তবু কখনও মেলেন না। VLAN layer 2 আলাদা করে, VRF layer 3।"],
        ["Port security-র তিনটি প্রতিক্রিয়া কী কী?", "Protect চুপচাপ packet ফেলে দেয়। Restrict ফেলে, গোনে আর জানায়। Shutdown পোর্ট বন্ধ করে। Default হলো shutdown।"],
        ["Err-disabled পোর্ট আবার খুলবেন কীভাবে?", "আগে কারণটি সরান। তারপর shutdown আর no shutdown। অথবা errdisable recovery দিয়ে, যা কিছুক্ষণ পরে নিজেই খোলে।"],
        ["300 দোকানের জন্য ভুল ছাড়া করবেন কীভাবে?", "ছক আর template দিয়ে: একটি script, যেমন Ansible বা Python, প্রতি লাইন থেকে VLAN, pool আর তালিকা বানায়। সব দোকানের তালিকা একই।"],
        ["PCI DSS নেটওয়ার্ক থেকে কী চায়?", "Card data-র system আলাদা রাখা, শুধু দরকারি traffic, পথে encryption, default পাসওয়ার্ড নয়, log রাখা, আর আলাদা থাকার নিয়মিত পরীক্ষা।"]
      ]
    }
  };
}
