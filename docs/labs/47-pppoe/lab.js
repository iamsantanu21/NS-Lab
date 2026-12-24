{
  const N = ["PC0", "PC1", "Switch0", "Router0", "Server0", "link"], D = [...N, "Server0.ip"], E = [...D, "PC0.ip"], G = [...E, "PC1.ip"];
  const A = "0050.0FB7.319B", B = "0002.16E5.1A92", R = "0060.2FAD.B0B9", R1 = "0060.476C.5A02", S = "0060.47B0.6341", X = "FFFF.FFFF.FFFF";
  const a = "203.0.113.10", b = "203.0.113.11", s = "198.51.100.10", T = (x, y, m) => [x, y, m], up = m => T("PC0", "Router0", m), dn = m => T("Router0", "PC0", m);
  window.LAB = {
    title: "PPPoE",
    goal: "Build the login of an internet company: no name and password, no internet.",
    example: "In a hotel the Wi-Fi is there for everybody. But only a guest with a room number and a password gets online.",
    need: "One 2911 router, one switch, two PCs, one server",
    file: "47-pppoe.pkt", audio: true, z: .72,
    nodes: { PC0: { x: 65, y: 112, ip: a, mac: A }, PC1: { x: 65, y: 186, ip: b, mac: B }, Switch0: { x: 225, y: 146, kind: "switch" }, Router0: { x: 420, y: 146, kind: "router", mac: R }, Server0: { x: 610, y: 146, kind: "server", ip: s, mac: S } },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["Switch0", "Router0"], ["Router0", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "An internet company has thousands of customers. Many of them hang on the same network. The company wants to know who is online, because everybody pays for a contract. So every customer gets a name and a password. This login is PPPoE, and many DSL customers use it.", w: ["Who is online?", "Who has a contract?", "PPPoE: log in first"],
        draw: [{ k: "row", x: 110, y: 95, no: true, t: 0, at: 6 }, { k: "row", x: 110, y: 185, no: true, t: 1, at: 8 }, { k: "row", x: 110, y: 275, t: 2, at: 14 }] },
      { t: "The hotel", say: "Think of a hotel. The Wi-Fi reaches every corner, even the street. Your laptop is connected, but no page opens. First you type your room number and your password. The hotel looks at its guest list. Only then the door to the internet opens, and only for you.", w: ["Room 12", "Guest list", "Now you are online"],
        draw: [{ k: "pc", x: 120, y: 130, z: .9, at: 1 }, { k: "part", x: 480, y: 130, w: 200, h: 80, key: 1, t: 1, at: 8 }, { k: "go", x: 170, y: 130, x2: 375, y2: 130, icon: "letter", at: 7 }, { k: "text", x: 270, y: 95, t: 0, at: 7 }, { k: "row", x: 170, y: 280, t: 2, at: 12 }] },
      { t: "PPP inside Ethernet", say: "From Lab 45 you know PPP. It can check a password, but it wants a line with only two ends. A normal network has many devices. So we put PPP into an Ethernet frame, like a letter into a second envelope. PPP over Ethernet, in short PPPoE.", w: ["Ethernet", "PPPoE", "PPP: login and data"],
        draw: [{ k: "part", x: 320, y: 180, w: 520, h: 270, t: "", at: 9 }, { k: "text", x: 320, y: 80, t: 0, at: 9 }, { k: "part", x: 320, y: 195, w: 420, h: 180, t: "", at: 11 }, { k: "text", x: 320, y: 140, t: 1, at: 11 }, { k: "part", x: 320, y: 215, w: 320, h: 80, key: 1, t: 2, at: 4 }] },
      { t: "Four short messages", say: "First the PC must find the internet company. It calls into the network: is there a server? The server answers: here I am. The PC says: I take you. The server says: good, your number is seven. After that both talk only under this number.", w: ["PADI: who is there?", "PADO: here I am", "PADR: I take you", "PADS: your number is 7"],
        draw: [{ k: "row", y: 85, t: 0, at: 4 }, { k: "row", y: 162, t: 1, at: 7 }, { k: "row", y: 239, t: 2, at: 10 }, { k: "row", y: 316, t: 3, at: 12 }] },
      { t: "Then the login", say: "Now PPP starts inside the envelope. The server asks for name and password, here with CHAP. Is everything right? Then the customer gets a public address from the box of the company. The address belongs to this customer until the connection ends.", w: ["Name and password", "Address: 203.0.113.10", "Online"],
        draw: [{ k: "row", x: 120, y: 95, t: 0, at: 4 }, { k: "row", x: 120, y: 185, t: 1, at: 10 }, { k: "row", x: 120, y: 275, t: 2, at: 14 }] },
      { t: "Our plan", say: "Our router plays the internet company. We write two customers into it and a box with addresses. The first try will fail, because one word is missing. Then PC0 gets online. PC1 tries a wrong password first, and after that the right one.", w: ["Two customers and a box", "First try: time out", "PC0 is online", "PC1: wrong, then right"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, no: true, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Connect the devices", img: "01-cables", hi: [26, 176, 366, 304], show: N, do: ["Place one 2911 router, one 2960 switch, two PCs and a server.", "Connect Gig0/0 of the router with the switch and Gig0/1 with the server."], why: "The two PCs are two customers in different houses. The switch is the network of the company between them. The server stands for the internet." },
      { t: "Address of the server", img: "02-server0", hi: [420, 174, 652, 78], show: D, do: ["Server0: 198.51.100.10, gateway 198.51.100.1.", "Give the PCs no address at all."], why: "The PCs get their address later, after the login." },
      { t: "The ports of the router", img: "03-ports", hi: [418, 332, 638, 262], show: D, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\nhostname ISP\ninterface g0/1\nip address 198.51.100.1 255.255.255.0\nno shutdown\ninterface g0/0\nip address 10.0.0.1 255.255.255.0\nno shutdown", why: "ISP means Internet Service Provider. That is the company that sells you internet. Our router plays this company today." },
      { t: "Customers and addresses", img: "04-users", hi: [418, 570, 638, 50], show: D, do: ["Type the commands on Router0."], cmd: "exit\nusername home1 password lab123\nusername home2 password lab456\nip local pool HOMES 203.0.113.10 203.0.113.20", why: "Two customers, each with a password. The last line is the box with addresses: eleven pieces, from 10 to 20. These passwords are only for practice." },
      { t: "The pattern for every customer", img: "05-template", hi: [418, 500, 638, 92], show: D, do: ["Type the commands on Router0."], cmd: "interface virtual-template 1\nip unnumbered g0/0\npeer default ip address pool HOMES\nppp authentication chap", why: "For each customer the router makes a small port of its own. This is the pattern for it: take an address from the box and ask for the password with CHAP. The warning does no harm here." },
      { t: "Turn on PPPoE", img: "06-enable", hi: [418, 416, 638, 162], show: D, do: ["Type the commands on Router0."], cmd: "exit\nvpdn enable\nbba-group pppoe global\nvirtual-template 1\nexit\ninterface g0/0\npppoe enable\nend", why: "The group global says: use pattern number 1. The last line turns on PPPoE at the port to the customers." },
      { t: "The first try fails", img: "07-timeout", hi: [656, 306, 180, 132], show: D, do: ["Open PC0, Desktop, PPPoE Dialer.", "Type home1 and lab123, then click Connect."], why: "Connection time out. That does not mean a wrong password. It means that nobody answered at all.",
        flow: [["PC0", "Switch0", "PPPoE", "Is there a PPPoE server?", "req", up("PADI: looking for a server"), [A, X]], ["Switch0", "Router0", "PPPoE", "This goes to everybody.", "req", up("PADI: looking for a server"), [A, X]]] },
      { t: "The missing word", img: "08-group", hi: [418, 486, 638, 36], show: D, do: ["Type the commands on Router0."], cmd: "configure terminal\ninterface g0/0\npppoe enable group global\nend\nwrite memory", why: "Packet Tracer does not guess which group we mean. So we say it clearly: group global. A real router often understands it without these words." },
      { t: "The dialer on the PC", img: "09-dialer", hi: [410, 122, 666, 78], show: D, do: ["Open the PPPoE Dialer on PC0 again.", "Type home1 and lab123, then click Connect."], why: "At home your router usually does this for you. The name and the password are in the letter from the internet company." },
      { t: "PC0 is connected", img: "10-connected", hi: [660, 306, 172, 132], show: E, do: ["Wait for the message PPPoE Connected."], why: "First the PC found the server, then it proved its name. In the network this takes only a moment.",
        flow: [["Switch0", "Router0", "PPPoE", "Is there a PPPoE server?", "req", up("PADI: looking for a server"), [A, X]], ["Router0", "Switch0", "PPPoE", "Yes, here I am.", "rep", dn("PADO: offer"), [R, A]], ["Switch0", "Router0", "PPPoE", "Good, I take you.", "req", up("PADR: request"), [A, R]], ["Router0", "Switch0", "PPPoE", "Your number is 7.", "rep", dn("PADS: session 7"), [R, A]], ["Router0", "Switch0", "CHAP", "Here is a riddle for you.", "rep", dn("Challenge: random number"), [R, A]], ["Switch0", "Router0", "CHAP", "I am home1, here is my result.", "req", up("Response: MD5 hash, name home1"), [A, R]], ["Router0", "Switch0", "CHAP", "Right. Welcome!", "rep", dn("Success"), [R, A]]] },
      { t: "The address from the company", img: "11-address", hi: [421, 278, 430, 134], show: E, do: ["Open the Command Prompt on PC0."], cmd: "ipconfig", why: "There is a new port called Dialer1 with the address 203.0.113.10. The mask 255.255.255.255 means: this address stands alone, there are only two ends." },
      { t: "PC0 is on the internet", img: "12-ping", hi: [421, 516, 430, 64], show: E, do: ["Ping the server from PC0."], cmd: "ping 198.51.100.10", why: "The PC puts the message into PPPoE. The router takes it out again and sends it on as a normal message.",
        flow: [["PC0", "Switch0", "ICMP", "Packed into PPPoE.", "req", ["PC0", "Server0"], [A, R, 128, a, s, "PPPoE"]], ["Switch0", "Router0", "ICMP", "To the company.", "req", ["PC0", "Server0"], [A, R, 128, a, s, "PPPoE"]], ["Router0", "Server0", "ICMP", "Unpacked, and on it goes.", "req", ["PC0", "Server0"], [R1, S, 127, a, s]], ["Server0", "Router0", "ICMP", "Here is the answer.", "rep", ["Server0", "PC0"], [S, R1, 128, s, a]], ["Router0", "Switch0", "ICMP", "Packed again.", "rep", ["Server0", "PC0"], [R, A, 127, s, a, "PPPoE"]], ["Switch0", "PC0", "ICMP", "Your answer.", "rep", ["Server0", "PC0"], [R, A, 127, s, a, "PPPoE"]]] },
      { t: "A wrong password", img: "13-wrong", hi: [410, 122, 666, 320], show: E, do: ["Open the PPPoE Dialer on PC1.", "Type home2 with a wrong password."], why: "Disconnected. This time the server did answer, but it said no. Compare it with the time out before: that is how you find the reason." },
      { t: "The right password", img: "14-right", hi: [660, 306, 172, 132], show: G, do: ["Type home2 and lab456 on PC1."], why: "Now the second customer is online too." },
      { t: "The next address", img: "15-address1", hi: [421, 404, 430, 36], show: G, do: ["Open the Command Prompt on PC1."], cmd: "ipconfig", why: "PC1 gets 203.0.113.11, the next one from the box. When you connect again, the address can be a different one." },
      { t: "PC1 reaches the server too", img: "16-ping1", hi: [421, 517, 430, 64], show: G, do: ["Ping the server from PC1."], cmd: "ping 198.51.100.10", why: "Four of four. Two customers use the same network, but each has its own connection." },
      { t: "What the company sees", img: "17-sessions", hi: [418, 178, 638, 136], show: G, do: ["Type the commands on Router0."], cmd: "show pppoe session\nshow ip route", why: "Two sessions, with the hardware addresses of both PCs. Further down each customer stands in the routing table with one single address." }
    ],
    fix: [["Connection time out", "The server does not answer. Type pppoe enable group global at the port to the customers, and check that virtual-template 1 is in the group."], ["Disconnected right after Connect", "The name or the password is wrong. Look at show running-config | include username."], ["Connected, but no address", "The line peer default ip address pool HOMES is missing, or the name of the pool is written differently."], ["You changed the pattern, but nothing is different", "Save with write memory and restart the router. The old small ports stay until then."]],
    quiz: ["One customer sees Connection time out, another sees Disconnected. Who typed a wrong password?", "The second one. Disconnected means that the server answered and said no. Time out means that no server answered at all."],
    test: [
      { q: "What does PPPoE give to the internet company?", o: ["Faster cables", "A login for each customer", "More switches"], a: 1, w: "It knows who is online." },
      { q: "What is the first message from the PC?", o: ["PADI", "PADS", "ping"], a: 0, w: "It asks everybody: is there a server?" },
      { q: "Where does the PC get its address?", o: ["You type it in", "From the switch", "From the pool of the company"], a: 2, w: "The pool HOMES has the addresses 10 to 20." },
      { q: "What does Connection time out mean?", o: ["Wrong password", "Nobody answered", "The pool is empty"], a: 1, w: "For a wrong password the server would have answered." },
      { q: "Who usually logs in at home?", o: ["The router", "The printer", "The television"], a: 0, w: "The name and the password are saved in it." }
    ],
    ask: [
      ["What are the two phases of PPPoE?", "Discovery and session. Discovery finds the server and agrees on a session ID. In the session phase normal PPP runs with LCP, authentication and IPCP."],
      ["Name the discovery messages.", "PADI, PADO, PADR and PADS. PADT ends the session."],
      ["Why is the MTU 1492 with PPPoE?", "The PPPoE header needs 6 bytes and PPP 2 bytes. So 8 of the 1500 bytes are gone. On routers people often set ip mtu 1492 and ip tcp adjust-mss 1452."],
      ["Which Ethernet types does PPPoE use?", "0x8863 for discovery and 0x8864 for the session."],
      ["What does ip unnumbered do?", "The interface borrows the address of another one. So thousands of customer interfaces do not need an own address."],
      ["What is the alternative to PPPoE?", "IPoE with DHCP. The customer is recognised by the line, for example with DHCP option 82. There is no login and no extra header."]
    ],
    hi: {
      title: "PPPoE: लॉगिन से इंटरनेट", goal: "इंटरनेट कंपनी का लॉगिन बनाएँ: नाम और पासवर्ड नहीं, तो इंटरनेट भी नहीं।",
      example: "होटल में Wi-Fi हर जगह आता है। पर सिर्फ़ वही मेहमान ऑनलाइन जाता है जिसके पास कमरा नंबर और पासवर्ड है।", need: "एक 2911 router, एक switch, दो PC, एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "इंटरनेट कंपनी के हज़ारों ग्राहक होते हैं। उनमें से कई एक ही नेटवर्क पर होते हैं। कंपनी जानना चाहती है कि कौन ऑनलाइन है, क्योंकि हर कोई पैसे देता है। इसलिए हर ग्राहक को नाम और पासवर्ड मिलता है। यही लॉगिन PPPoE है, और DSL के कई ग्राहक इसे चलाते हैं।", w: ["कौन ऑनलाइन है?", "किसने पैसे दिए हैं?", "PPPoE: पहले लॉगिन"] },
        { t: "होटल", say: "एक होटल सोचिए। Wi-Fi हर कोने तक पहुँचता है, सड़क तक भी। आपका laptop जुड़ा है, पर कोई page नहीं खुलता। पहले आप कमरा नंबर और पासवर्ड लिखते हैं। होटल अपनी मेहमान सूची देखता है। तभी इंटरनेट का दरवाज़ा खुलता है, और सिर्फ़ आपके लिए।", w: ["कमरा 12", "मेहमान सूची", "अब आप ऑनलाइन हैं"] },
        { t: "Ethernet के अंदर PPP", say: "PPP को आप लैब पैंतालीस से जानते हैं। वह पासवर्ड जाँच सकता है, पर उसे सिर्फ़ दो सिरों वाली लाइन चाहिए। सामान्य नेटवर्क में कई डिवाइस होते हैं। इसलिए हम PPP को Ethernet frame में रखते हैं, जैसे चिट्ठी को दूसरे लिफ़ाफ़े में। PPP over Ethernet, यानी PPPoE।", w: ["Ethernet", "PPPoE", "PPP: लॉगिन और data"] },
        { t: "चार छोटे संदेश", say: "पहले PC को इंटरनेट कंपनी ढूँढनी है। वह नेटवर्क में पुकारता है: कोई server है? Server कहता है: मैं यहाँ हूँ। PC कहता है: मैं तुम्हें चुनता हूँ। Server कहता है: ठीक है, तुम्हारा नंबर सात है। इसके बाद दोनों इसी नंबर से बात करते हैं।", w: ["PADI: कौन है?", "PADO: मैं यहाँ हूँ", "PADR: तुम्हें चुना", "PADS: तुम्हारा नंबर 7"] },
        { t: "फिर लॉगिन", say: "अब लिफ़ाफ़े के अंदर PPP शुरू होता है। Server नाम और पासवर्ड पूछता है, यहाँ CHAP से। सब सही है? तो ग्राहक को कंपनी के डिब्बे से एक सार्वजनिक पता मिलता है। कनेक्शन ख़त्म होने तक वह पता इसी ग्राहक का रहता है।", w: ["नाम और पासवर्ड", "पता: 203.0.113.10", "ऑनलाइन"] },
        { t: "हमारी योजना", say: "हमारा router इंटरनेट कंपनी बनता है। हम उसमें दो ग्राहक और पतों का एक डिब्बा लिखते हैं। पहली कोशिश नाकाम होगी, क्योंकि एक शब्द छूटा है। फिर PC0 ऑनलाइन जाएगा। PC1 पहले ग़लत पासवर्ड आज़माएगा, और उसके बाद सही वाला।", w: ["दो ग्राहक और एक डिब्बा", "पहली कोशिश: time out", "PC0 ऑनलाइन है", "PC1: ग़लत, फिर सही"] }
      ],
      steps: [
        { t: "डिवाइस जोड़ें", do: ["एक 2911 router, एक 2960 switch, दो PC और एक server रखें।", "Router का Gig0/0 switch से और Gig0/1 server से जोड़ें।"], why: "दो PC अलग-अलग घरों के दो ग्राहक हैं। बीच का switch कंपनी का नेटवर्क है। Server इंटरनेट की जगह है।" },
        { t: "Server का पता", do: ["Server0: 198.51.100.10, gateway 198.51.100.1।", "PC को कोई पता न दें।"], why: "PC को पता बाद में मिलेगा, लॉगिन के बाद।" },
        { t: "Router के पोर्ट", do: ["Router0 पर कमांड लिखें।"], why: "ISP यानी Internet Service Provider। वही कंपनी जो आपको इंटरनेट बेचती है। आज हमारा router वही कंपनी है।" },
        { t: "ग्राहक और पते", do: ["Router0 पर कमांड लिखें।"], why: "दो ग्राहक, हर एक का अपना पासवर्ड। आख़िरी लाइन पतों का डिब्बा है: ग्यारह पते, 10 से 20 तक। ये पासवर्ड सिर्फ़ अभ्यास के लिए हैं।" },
        { t: "हर ग्राहक का नमूना", do: ["Router0 पर कमांड लिखें।"], why: "हर ग्राहक के लिए router अपना एक छोटा पोर्ट बनाता है। यह उसका नमूना है: डिब्बे से पता लो और CHAP से पासवर्ड पूछो। यहाँ दिखी चेतावनी से कोई नुक़सान नहीं।" },
        { t: "PPPoE चालू करें", do: ["Router0 पर कमांड लिखें।"], why: "Global ग्रुप कहता है: नमूना नंबर 1 लो। आख़िरी लाइन ग्राहकों वाले पोर्ट पर PPPoE चालू करती है।" },
        { t: "पहली कोशिश नाकाम", do: ["PC0 खोलें, Desktop, PPPoE Dialer।", "home1 और lab123 लिखें, फिर Connect पर क्लिक करें।"], why: "Connection time out। इसका मतलब ग़लत पासवर्ड नहीं है। मतलब है कि किसी ने जवाब ही नहीं दिया।", say: ["क्या कोई PPPoE server है?", "यह सबको जाता है।"] },
        { t: "छूटा हुआ शब्द", do: ["Router0 पर कमांड लिखें।"], why: "Packet Tracer ख़ुद नहीं समझता कि कौन-सा ग्रुप चाहिए। इसलिए हम साफ़ लिखते हैं: group global। असली router अक्सर इन शब्दों के बिना भी समझ जाता है।" },
        { t: "PC पर dialer", do: ["PC0 पर PPPoE Dialer फिर खोलें।", "home1 और lab123 लिखें, फिर Connect पर क्लिक करें।"], why: "घर पर अक्सर आपका router यह काम करता है। नाम और पासवर्ड इंटरनेट कंपनी की चिट्ठी में होते हैं।" },
        { t: "PC0 जुड़ गया", do: ["PPPoE Connected संदेश का इंतज़ार करें।"], why: "पहले PC ने server ढूँढा, फिर अपना नाम साबित किया। नेटवर्क में इसमें बस एक पल लगता है।", say: ["क्या कोई PPPoE server है?", "हाँ, मैं यहाँ हूँ।", "ठीक है, मैं तुम्हें चुनता हूँ।", "तुम्हारा नंबर 7 है।", "यह रही तुम्हारे लिए पहेली।", "मैं home1 हूँ, यह रहा मेरा नतीजा।", "सही है। स्वागत है!"] },
        { t: "कंपनी से मिला पता", do: ["PC0 पर Command Prompt खोलें।"], why: "Dialer1 नाम का नया पोर्ट है, जिसका पता 203.0.113.10 है। Mask 255.255.255.255 का मतलब है: यह पता अकेला है, यहाँ सिर्फ़ दो सिरे हैं।" },
        { t: "PC0 इंटरनेट पर है", do: ["PC0 से server को ping करें।"], why: "PC संदेश को PPPoE में रखता है। Router उसे निकालकर सामान्य संदेश की तरह आगे भेजता है।", say: ["PPPoE में पैक किया।", "कंपनी की तरफ़।", "खोला, और आगे भेजा।", "यह रहा जवाब।", "फिर पैक किया।", "आपका जवाब।"] },
        { t: "ग़लत पासवर्ड", do: ["PC1 पर PPPoE Dialer खोलें।", "home2 के साथ ग़लत पासवर्ड लिखें।"], why: "Disconnected। इस बार server ने जवाब दिया, पर मना कर दिया। इसे पहले वाले time out से मिलाएँ: वजह ऐसे ही मिलती है।" },
        { t: "सही पासवर्ड", do: ["PC1 पर home2 और lab456 लिखें।"], why: "अब दूसरा ग्राहक भी ऑनलाइन है।" },
        { t: "अगला पता", do: ["PC1 पर Command Prompt खोलें।"], why: "PC1 को 203.0.113.11 मिलता है, डिब्बे का अगला पता। फिर से जुड़ने पर पता दूसरा भी हो सकता है।" },
        { t: "PC1 भी server तक पहुँचा", do: ["PC1 से server को ping करें।"], why: "चार में से चार। दो ग्राहक एक ही नेटवर्क पर हैं, पर हर एक का अपना कनेक्शन है।" },
        { t: "कंपनी को क्या दिखता है", do: ["Router0 पर कमांड लिखें।"], why: "दो session, दोनों PC के हार्डवेयर पतों के साथ। नीचे routing table में हर ग्राहक एक-एक पते के साथ लिखा है।" }
      ],
      fix: [["Connection time out", "Server जवाब नहीं देता। ग्राहकों वाले पोर्ट पर pppoe enable group global लिखें, और देखें कि ग्रुप में virtual-template 1 है।"], ["Connect करते ही Disconnected", "नाम या पासवर्ड ग़लत है। show running-config | include username देखें।"], ["जुड़ गया, पर पता नहीं मिला", "peer default ip address pool HOMES वाली लाइन नहीं है, या pool का नाम अलग लिखा है।"], ["नमूना बदला, पर कुछ नहीं बदला", "write memory से सेव करके router फिर से चालू करें। पुराने छोटे पोर्ट तब तक बने रहते हैं।"]],
      quiz: ["एक ग्राहक को Connection time out दिखता है, दूसरे को Disconnected। ग़लत पासवर्ड किसने लिखा?", "दूसरे ने। Disconnected का मतलब है कि server ने जवाब देकर मना किया। Time out का मतलब है कि किसी server ने जवाब ही नहीं दिया।"],
      test: [
        { q: "PPPoE इंटरनेट कंपनी को क्या देता है?", o: ["तेज़ केबल", "हर ग्राहक का लॉगिन", "ज़्यादा switch"], w: "उसे पता रहता है कि कौन ऑनलाइन है।" },
        { q: "PC का पहला संदेश कौन-सा है?", o: ["PADI", "PADS", "ping"], w: "वह सबसे पूछता है: कोई server है?" },
        { q: "PC को पता कहाँ से मिलता है?", o: ["आप ख़ुद लिखते हैं", "Switch से", "कंपनी के pool से"], w: "HOMES pool में 10 से 20 तक के पते हैं।" },
        { q: "Connection time out का मतलब क्या है?", o: ["ग़लत पासवर्ड", "किसी ने जवाब नहीं दिया", "Pool ख़ाली है"], w: "ग़लत पासवर्ड पर server जवाब तो देता।" },
        { q: "घर पर लॉगिन अक्सर कौन करता है?", o: ["Router", "Printer", "टीवी"], w: "नाम और पासवर्ड उसी में सेव होते हैं।" }
      ],
      ask: [
        ["PPPoE के दो चरण कौन-से हैं?", "Discovery और session। Discovery server ढूँढकर session ID तय करता है। Session में सामान्य PPP चलता है: LCP, authentication और IPCP।"],
        ["Discovery के संदेश बताएँ।", "PADI, PADO, PADR और PADS। PADT session ख़त्म करता है।"],
        ["PPPoE में MTU 1492 क्यों है?", "PPPoE header 6 byte लेता है और PPP 2 byte। यानी 1500 में से 8 byte गए। Router पर अक्सर ip mtu 1492 और ip tcp adjust-mss 1452 लिखते हैं।"],
        ["PPPoE कौन-से Ethernet type लेता है?", "Discovery के लिए 0x8863 और session के लिए 0x8864।"],
        ["ip unnumbered क्या करता है?", "Interface किसी दूसरे interface का पता उधार लेता है। इसलिए ग्राहकों के हज़ारों interface को अपना पता नहीं चाहिए।"],
        ["PPPoE की जगह क्या हो सकता है?", "DHCP के साथ IPoE। ग्राहक अपनी लाइन से पहचाना जाता है, जैसे DHCP option 82 से। न लॉगिन, न अतिरिक्त header।"]
      ]
    },
    bn: {
      title: "PPPoE: লগইন করে ইন্টারনেট", goal: "ইন্টারনেট কোম্পানির লগইন বানান: নাম আর পাসওয়ার্ড নেই, তো ইন্টারনেটও নেই।",
      example: "হোটেলে Wi-Fi সব জায়গায় আসে। কিন্তু শুধু যে অতিথির ঘরের নম্বর আর পাসওয়ার্ড আছে সে-ই অনলাইনে যায়।", need: "একটি 2911 router, একটি switch, দুটি PC, একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "ইন্টারনেট কোম্পানির হাজার হাজার গ্রাহক। তাদের অনেকেই একই নেটওয়ার্কে থাকে। কোম্পানি জানতে চায় কে অনলাইনে আছে, কারণ সবাই টাকা দেয়। তাই প্রত্যেক গ্রাহক একটি নাম আর পাসওয়ার্ড পায়। এই লগইনই PPPoE, আর DSL-এর অনেক গ্রাহক এটি ব্যবহার করে।", w: ["কে অনলাইনে?", "কে টাকা দিয়েছে?", "PPPoE: আগে লগইন"] },
        { t: "হোটেল", say: "একটি হোটেল ভাবুন। Wi-Fi প্রতিটি কোণে পৌঁছায়, রাস্তাতেও। আপনার laptop জোড়া আছে, কিন্তু কোনো page খোলে না। আগে আপনি ঘরের নম্বর আর পাসওয়ার্ড লেখেন। হোটেল তার অতিথি তালিকা দেখে। তবেই ইন্টারনেটের দরজা খোলে, আর শুধু আপনার জন্য।", w: ["ঘর 12", "অতিথি তালিকা", "এখন আপনি অনলাইনে"] },
        { t: "Ethernet-এর ভেতরে PPP", say: "PPP আপনি ল্যাব পঁয়তাল্লিশ থেকে চেনেন। এটি পাসওয়ার্ড যাচাই করতে পারে, কিন্তু এর চাই শুধু দুই মাথার একটি লাইন। সাধারণ নেটওয়ার্কে অনেক ডিভাইস থাকে। তাই আমরা PPP-কে Ethernet frame-এ রাখি, যেমন চিঠি আরেকটি খামে। PPP over Ethernet, ছোট করে PPPoE।", w: ["Ethernet", "PPPoE", "PPP: লগইন আর data"] },
        { t: "চারটি ছোট বার্তা", say: "প্রথমে PC-কে ইন্টারনেট কোম্পানি খুঁজতে হয়। সে নেটওয়ার্কে ডাকে: কোনো server আছে? Server বলে: আমি এখানে। PC বলে: আমি তোমাকে নিলাম। Server বলে: ঠিক আছে, তোমার নম্বর সাত। এরপর দুজনে শুধু এই নম্বর দিয়ে কথা বলে।", w: ["PADI: কে আছে?", "PADO: আমি এখানে", "PADR: তোমাকে নিলাম", "PADS: তোমার নম্বর 7"] },
        { t: "তারপর লগইন", say: "এবার খামের ভেতরে PPP শুরু হয়। Server নাম আর পাসওয়ার্ড চায়, এখানে CHAP দিয়ে। সব ঠিক? তাহলে গ্রাহক কোম্পানির বাক্স থেকে একটি সর্বজনীন ঠিকানা পায়। সংযোগ শেষ না হওয়া পর্যন্ত ঠিকানাটি এই গ্রাহকের থাকে।", w: ["নাম আর পাসওয়ার্ড", "ঠিকানা: 203.0.113.10", "অনলাইন"] },
        { t: "আমাদের পরিকল্পনা", say: "আমাদের router ইন্টারনেট কোম্পানি সাজে। আমরা তাতে দুজন গ্রাহক আর ঠিকানার একটি বাক্স লিখি। প্রথম চেষ্টা ব্যর্থ হবে, কারণ একটি শব্দ বাদ আছে। তারপর PC0 অনলাইনে যাবে। PC1 আগে ভুল পাসওয়ার্ড দেবে, তারপর ঠিকটি।", w: ["দুজন গ্রাহক আর একটি বাক্স", "প্রথম চেষ্টা: time out", "PC0 অনলাইনে", "PC1: ভুল, তারপর ঠিক"] }
      ],
      steps: [
        { t: "ডিভাইসগুলি জুড়ুন", do: ["একটি 2911 router, একটি 2960 switch, দুটি PC আর একটি server রাখুন।", "Router-এর Gig0/0 switch-এ আর Gig0/1 server-এ জুড়ুন।"], why: "দুটি PC হলো আলাদা বাড়ির দুজন গ্রাহক। মাঝের switch হলো কোম্পানির নেটওয়ার্ক। Server এখানে ইন্টারনেটের জায়গায়।" },
        { t: "Server-এর ঠিকানা", do: ["Server0: 198.51.100.10, gateway 198.51.100.1।", "PC-দের কোনো ঠিকানা দেবেন না।"], why: "PC-রা ঠিকানা পাবে পরে, লগইনের পর।" },
        { t: "Router-এর পোর্ট", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "ISP মানে Internet Service Provider। যে কোম্পানি আপনাকে ইন্টারনেট বেচে। আজ আমাদের router সেই কোম্পানি।" },
        { t: "গ্রাহক আর ঠিকানা", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "দুজন গ্রাহক, প্রত্যেকের নিজের পাসওয়ার্ড। শেষ লাইনটি ঠিকানার বাক্স: এগারোটি ঠিকানা, 10 থেকে 20। এই পাসওয়ার্ডগুলি শুধু অভ্যাসের জন্য।" },
        { t: "প্রতিটি গ্রাহকের নমুনা", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "প্রতিটি গ্রাহকের জন্য router নিজের একটি ছোট পোর্ট বানায়। এটি তার নমুনা: বাক্স থেকে ঠিকানা নাও আর CHAP দিয়ে পাসওয়ার্ড চাও। এখানকার সতর্কবার্তায় কোনো ক্ষতি নেই।" },
        { t: "PPPoE চালু করুন", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "Global গ্রুপ বলে: 1 নম্বর নমুনা নাও। শেষ লাইনটি গ্রাহকদের দিকের পোর্টে PPPoE চালু করে।" },
        { t: "প্রথম চেষ্টা ব্যর্থ", do: ["PC0 খুলুন, Desktop, PPPoE Dialer।", "home1 আর lab123 লিখুন, তারপর Connect-এ ক্লিক করুন।"], why: "Connection time out। এর মানে ভুল পাসওয়ার্ড নয়। মানে কেউ উত্তরই দেয়নি।", say: ["কোনো PPPoE server আছে?", "এটি সবার কাছে যায়।"] },
        { t: "বাদ পড়া শব্দ", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "Packet Tracer নিজে বোঝে না কোন গ্রুপের কথা বলছি। তাই আমরা পরিষ্কার লিখি: group global। আসল router প্রায়ই এই শব্দ ছাড়াও বোঝে।" },
        { t: "PC-তে dialer", do: ["PC0-তে PPPoE Dialer আবার খুলুন।", "home1 আর lab123 লিখুন, তারপর Connect-এ ক্লিক করুন।"], why: "বাড়িতে সাধারণত আপনার router এই কাজটি করে। নাম আর পাসওয়ার্ড থাকে ইন্টারনেট কোম্পানির চিঠিতে।" },
        { t: "PC0 জুড়ে গেল", do: ["PPPoE Connected বার্তার জন্য অপেক্ষা করুন।"], why: "আগে PC server-কে খুঁজে পেল, তারপর নিজের নাম প্রমাণ করল। নেটওয়ার্কে এতে মাত্র এক মুহূর্ত লাগে।", say: ["কোনো PPPoE server আছে?", "হ্যাঁ, আমি এখানে।", "ঠিক আছে, তোমাকে নিলাম।", "তোমার নম্বর 7।", "এই যে তোমার জন্য ধাঁধা।", "আমি home1, এই যে আমার ফল।", "ঠিক আছে। স্বাগতম!"] },
        { t: "কোম্পানির দেওয়া ঠিকানা", do: ["PC0-তে Command Prompt খুলুন।"], why: "Dialer1 নামে একটি নতুন পোর্ট আছে, ঠিকানা 203.0.113.10। Mask 255.255.255.255 মানে: এই ঠিকানা একা, এখানে শুধু দুটি মাথা।" },
        { t: "PC0 ইন্টারনেটে", do: ["PC0 থেকে server-কে ping করুন।"], why: "PC বার্তাটি PPPoE-তে ভরে। Router সেটি বের করে সাধারণ বার্তার মতো এগিয়ে দেয়।", say: ["PPPoE-তে ভরা হলো।", "কোম্পানির দিকে।", "খুলে এগিয়ে দিলাম।", "এই যে উত্তর।", "আবার ভরা হলো।", "আপনার উত্তর।"] },
        { t: "ভুল পাসওয়ার্ড", do: ["PC1-এ PPPoE Dialer খুলুন।", "home2-র সঙ্গে ভুল পাসওয়ার্ড লিখুন।"], why: "Disconnected। এবার server উত্তর দিয়েছে, কিন্তু না বলেছে। আগের time out-এর সঙ্গে মেলান: এভাবেই কারণ খুঁজে পাওয়া যায়।" },
        { t: "ঠিক পাসওয়ার্ড", do: ["PC1-এ home2 আর lab456 লিখুন।"], why: "এখন দ্বিতীয় গ্রাহকও অনলাইনে।" },
        { t: "পরের ঠিকানা", do: ["PC1-এ Command Prompt খুলুন।"], why: "PC1 পায় 203.0.113.11, বাক্সের পরের ঠিকানা। আবার জুড়লে ঠিকানা অন্যও হতে পারে।" },
        { t: "PC1-ও server-এ পৌঁছায়", do: ["PC1 থেকে server-কে ping করুন।"], why: "চারটির মধ্যে চারটি। দুজন গ্রাহক একই নেটওয়ার্কে, কিন্তু প্রত্যেকের নিজের সংযোগ।" },
        { t: "কোম্পানি কী দেখে", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "দুটি session, দুই PC-র হার্ডওয়্যার ঠিকানা সহ। নিচে routing table-এ প্রতিটি গ্রাহক একটি করে ঠিকানা নিয়ে আছে।" }
      ],
      fix: [["Connection time out", "Server উত্তর দেয় না। গ্রাহকদের দিকের পোর্টে pppoe enable group global লিখুন, আর দেখুন গ্রুপে virtual-template 1 আছে কি না।"], ["Connect করতেই Disconnected", "নাম বা পাসওয়ার্ড ভুল। show running-config | include username দেখুন।"], ["জুড়েছে, কিন্তু ঠিকানা নেই", "peer default ip address pool HOMES লাইনটি নেই, বা pool-এর নাম অন্যভাবে লেখা।"], ["নমুনা বদলালেন, কিন্তু কিছু বদলাল না", "write memory দিয়ে সেভ করে router আবার চালু করুন। পুরোনো ছোট পোর্টগুলি ততক্ষণ থেকে যায়।"]],
      quiz: ["এক গ্রাহক দেখে Connection time out, আরেকজন দেখে Disconnected। কে ভুল পাসওয়ার্ড লিখেছে?", "দ্বিতীয়জন। Disconnected মানে server উত্তর দিয়ে না বলেছে। Time out মানে কোনো server উত্তরই দেয়নি।"],
      test: [
        { q: "PPPoE ইন্টারনেট কোম্পানিকে কী দেয়?", o: ["দ্রুত কেবল", "প্রতিটি গ্রাহকের লগইন", "আরও switch"], w: "সে জানে কে অনলাইনে।" },
        { q: "PC-র প্রথম বার্তা কোনটি?", o: ["PADI", "PADS", "ping"], w: "সে সবাইকে জিজ্ঞাসা করে: কোনো server আছে?" },
        { q: "PC ঠিকানা কোথায় পায়?", o: ["আপনি লিখে দেন", "Switch থেকে", "কোম্পানির pool থেকে"], w: "HOMES pool-এ 10 থেকে 20 পর্যন্ত ঠিকানা আছে।" },
        { q: "Connection time out মানে কী?", o: ["ভুল পাসওয়ার্ড", "কেউ উত্তর দেয়নি", "Pool খালি"], w: "ভুল পাসওয়ার্ড হলে server উত্তর দিত।" },
        { q: "বাড়িতে সাধারণত কে লগইন করে?", o: ["Router", "Printer", "টিভি"], w: "নাম আর পাসওয়ার্ড তাতেই সেভ থাকে।" }
      ],
      ask: [
        ["PPPoE-র দুটি পর্ব কী কী?", "Discovery আর session। Discovery server খুঁজে session ID ঠিক করে। Session পর্বে সাধারণ PPP চলে: LCP, authentication আর IPCP।"],
        ["Discovery-র বার্তাগুলি বলুন।", "PADI, PADO, PADR আর PADS। PADT session শেষ করে।"],
        ["PPPoE-তে MTU 1492 কেন?", "PPPoE header নেয় 6 byte আর PPP 2 byte। মানে 1500 থেকে 8 byte যায়। Router-এ প্রায়ই ip mtu 1492 আর ip tcp adjust-mss 1452 লেখা হয়।"],
        ["PPPoE কোন Ethernet type ব্যবহার করে?", "Discovery-র জন্য 0x8863 আর session-এর জন্য 0x8864।"],
        ["ip unnumbered কী করে?", "Interface অন্য একটি interface-এর ঠিকানা ধার নেয়। তাই গ্রাহকদের হাজার হাজার interface-এর নিজের ঠিকানা লাগে না।"],
        ["PPPoE-র বিকল্প কী?", "DHCP সহ IPoE। গ্রাহককে তার লাইন দিয়ে চেনা হয়, যেমন DHCP option 82 দিয়ে। লগইন নেই, বাড়তি header-ও নেই।"]
      ]
    }
  };
}
