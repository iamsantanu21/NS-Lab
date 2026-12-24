{
  const N = ["PC0", "PC1", "DSL", "Cable", "Phone Co", "Cable Co", "Router0", "Server0", "link"], D = [...N, "Server0.ip"], E = [...D, "PC0.ip"], G = [...E, "PC1.ip"];
  const A = "0002.4AB3.0B37", B = "0001.63D8.E615", R0 = "00E0.8F2E.2A01", R1 = "00E0.8F2E.2A02", R2 = "00E0.8F2E.2A03", S = "0000.0C10.64A0";
  const a = "203.0.113.2", b = "192.0.2.2", s = "198.51.100.10", Q = ["PC0", "Server0"], R = ["Server0", "PC0"], q = [A, R0, 128, a, s], r = [R0, A, 127, s, a], P = ["PC1", "PC0"];
  window.LAB = {
    title: "DSL and cable internet",
    goal: "Bring internet into two houses: into one over the old phone line, into the other over the TV cable.",
    example: "The letters are the same, but one comes by bicycle and the other by boat. The modem changes the vehicle.",
    need: "One 2911 router, two PT-Clouds, one DSL modem, one cable modem, two PCs, one server",
    file: "48-dsl-cable.pkt", audio: true, z: .6,
    nodes: { PC0: { x: 50, y: 112, ip: a, mac: A }, DSL: { x: 175, y: 112, kind: "modem" }, "Phone Co": { x: 315, y: 112, kind: "cloud" }, PC1: { x: 50, y: 186, ip: b, mac: B }, Cable: { x: 175, y: 186, kind: "modem" }, "Cable Co": { x: 315, y: 186, kind: "cloud" }, Router0: { x: 465, y: 146, kind: "router", mac: R0 }, Server0: { x: 620, y: 146, kind: "server", ip: s, mac: S } },
    links: [["PC0", "DSL"], ["DSL", "Phone Co"], ["Phone Co", "Router0"], ["PC1", "Cable"], ["Cable", "Cable Co"], ["Cable Co", "Router0"], ["Router0", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "Digging a new cable to every house is expensive. But many houses already have two old cables: one for the telephone and one for the television. Clever people found a way to send the internet over them too. The first way is called DSL, the second one is cable internet.", w: ["New cable to every house", "Phone line: DSL", "TV cable: cable internet"],
        draw: [{ k: "row", x: 110, y: 95, no: true, t: 0, at: 1 }, { k: "row", x: 110, y: 185, t: 1, at: 15 }, { k: "row", x: 110, y: 275, t: 2, at: 17 }] },
      { t: "The interpreter", say: "Two people want to talk, but they speak different languages. So they need an interpreter. Your PC speaks Ethernet. The phone line speaks a language of tones. The modem stands between them and translates, in both directions, all the time.", w: ["PC", "Modem", "Phone line"],
        draw: [{ k: "line", x: 160, y: 170, x2: 250, y2: 170, at: 5 }, { k: "line", x: 390, y: 170, x2: 480, y2: 170, at: 7 }, { k: "part", x: 95, y: 170, w: 130, h: 70, t: 0, at: 4 }, { k: "part", x: 320, y: 170, w: 140, h: 80, key: 1, t: 1, at: 10 }, { k: "part", x: 555, y: 170, w: 150, h: 70, t: 2, at: 6 }, { k: "go", x: 120, y: 240, x2: 540, y2: 240, icon: "letter", at: 11 }, { k: "go", x: 540, y: 275, x2: 120, y2: 275, icon: "letter", at: 13 }] },
      { t: "Two in one cable", say: "How can you call somebody and surf at the same time? Your voice uses only low tones. DSL uses the high tones that nobody can hear. A small filter in the wall keeps them apart. In the TV cable it is similar: every TV channel has its place, and the internet simply gets free channels.", w: ["Low tones: your voice", "High tones: internet", "TV cable: free channels"],
        draw: [{ k: "part", x: 320, y: 95, w: 400, h: 66, t: 0, at: 4 }, { k: "part", x: 320, y: 185, w: 400, h: 66, key: 1, t: 1, at: 7 }, { k: "part", x: 320, y: 275, w: 400, h: 66, key: 1, t: 2, at: 15 }] },
      { t: "The difference", say: "With DSL the line belongs only to you. But the longer it is, the slower it gets. So a house near the phone company is lucky. With cable internet many houses share one cable. It is fast, but in the evening, when everybody watches films, it can become slower.", w: ["DSL: your own line", "DSL: far away means slow", "Cable: shared with others"],
        draw: [{ k: "row", x: 110, y: 95, t: 0, at: 1 }, { k: "row", x: 110, y: 185, no: true, t: 1, at: 4 }, { k: "row", x: 110, y: 275, no: true, t: 2, at: 10 }] },
      { t: "Inside the cloud", say: "In Packet Tracer the cloud plays the phone company or the cable company. It has many ports, but they are not connected inside. We must say: this phone port belongs to this Ethernet port. Without this line the cloud is a room without doors.", w: ["Modem4", "Ethernet6"],
        draw: [{ k: "cloud", x: 320, y: 170, z: 2.2, t: "", at: 1 }, { k: "part", x: 110, y: 170, w: 150, h: 70, t: 0, at: 8 }, { k: "part", x: 530, y: 170, w: 150, h: 70, key: 1, t: 1, at: 10 }, { k: "go", x: 120, y: 260, x2: 520, y2: 260, icon: "letter", at: 11 }] },
      { t: "Our plan", say: "We connect one house over the phone and one over the TV cable. Our router is the internet company and gives out addresses. First nothing works, because the clouds are empty inside. Then we connect the ports in the clouds, and both houses get online.", w: ["Two modems, two clouds", "Clouds empty: no address", "House 1 over DSL", "House 2 over TV cable"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, no: true, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "The phone cable", img: "01-phone", hi: [26, 170, 366, 370], show: ["PC0", "PC1", "DSL", "Cable", "Phone Co", "Cable Co", "Router0", "Server0"], do: ["Place the devices as in the picture. The modems are under WAN Emulation.", "Name the left cloud Phone Co and the right one Cable Co. In the first pictures they still have their old names.", "Take the Phone cable. Connect Port 0 of the DSL modem with Modem4 of the cloud Phone Co."], why: "Port 0 is the phone side of the modem. Port 1 is the network side for the PC." },
      { t: "All other cables", img: "02-cables", hi: [26, 170, 366, 370], show: N, do: ["Take the Coaxial cable: Port 0 of the cable modem to Coaxial7 of the cloud Cable Co.", "Connect the PCs with Port 1 of their modems.", "Connect Ethernet6 of both clouds with the router: Phone Co to Gig0/0, Cable Co to Gig0/1. The server goes to Gig0/2."], why: "Coaxial is the round, thick cable from the TV socket." },
      { t: "Address of the server", img: "03-server0", hi: [420, 174, 652, 78], show: D, do: ["Server0: 198.51.100.10, gateway 198.51.100.1."], why: "The server stands for the internet." },
      { t: "The ports of the router", img: "04-r0", hi: [418, 220, 638, 318], show: D, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\nhostname ISP\ninterface g0/0\nip address 203.0.113.1 255.255.255.0\nno shutdown\ninterface g0/1\nip address 192.0.2.1 255.255.255.0\nno shutdown\ninterface g0/2\nip address 198.51.100.1 255.255.255.0\nno shutdown", why: "One port for the DSL customers, one for the cable customers and one for the internet." },
      { t: "Addresses for the customers", img: "05-dhcp", hi: [418, 402, 638, 120], show: D, do: ["Type the commands on Router0."], cmd: "exit\nip dhcp excluded-address 203.0.113.1\nip dhcp excluded-address 192.0.2.1\nip dhcp pool DSL\nnetwork 203.0.113.0 255.255.255.0\ndefault-router 203.0.113.1\nip dhcp pool CABLE\nnetwork 192.0.2.0 255.255.255.0\ndefault-router 192.0.2.1\nend\nwrite memory", why: "You know DHCP from Lab 13. Here the internet company gives out the addresses, one pool for each kind of customer." },
      { t: "No address comes", img: "06-fails", hi: [410, 122, 666, 152], show: D, cut: [["DSL", "Phone Co"]], do: ["Open the IP configuration of PC0 and choose DHCP."], why: "DHCP failed. The address 169.254 is a sign that nobody answered. The PC made it up by itself. All cables are right, but the cloud does not pass anything on yet." },
      { t: "The cloud is empty inside", img: "07-dsl-empty", hi: [567, 126, 492, 80], show: D, cut: [["DSL", "Phone Co"]], do: ["Click the cloud Phone Co, Config, DSL."], why: "The list is empty. No phone port belongs to a network port yet." },
      { t: "Connect the phone line", img: "08-dsl", hi: [567, 126, 492, 98], show: D, do: ["Choose Modem4 on the left and Ethernet6 on the right.", "Click Add."], why: "Now the phone company knows: what comes in from this phone line goes to the internet company." },
      { t: "The other cloud is a cable company", img: "09-provider", hi: [552, 122, 512, 26], show: D, do: ["Click the cloud Cable Co, Config, Ethernet6.", "Choose Cable at Provider Network."], why: "This port can work for DSL or for cable. Without this small point it does not appear in the list of the next step." },
      { t: "Connect the TV cable", img: "10-cable", hi: [567, 126, 492, 98], show: D, do: ["Click Cable on the left under Connections.", "Choose Coaxial7 and Ethernet6, then Add."], why: "The same work, but for the coaxial cable." },
      { t: "PC0 gets its address", img: "11-pc0", hi: [420, 146, 652, 126], show: E, do: ["On PC0 choose Static and then DHCP again."], why: "DHCP request successful. PC0 has the address 203.0.113.2 from the pool DSL.",
        flow: [["PC0", "DSL", "DHCP", "Has anybody an address for me?", "req", ["PC0", "Router0"], [A, "FFFF.FFFF.FFFF", 128, "0.0.0.0", "255.255.255.255"]], ["DSL", "Phone Co", "DHCP", "Translated into high tones.", "req", ["PC0", "Router0"], [A, "FFFF.FFFF.FFFF", 128, "0.0.0.0", "255.255.255.255"]], ["Phone Co", "Router0", "DHCP", "Back into Ethernet.", "req", ["PC0", "Router0"], [A, "FFFF.FFFF.FFFF", 128, "0.0.0.0", "255.255.255.255"]], ["Router0", "Phone Co", "DHCP", "Take 203.0.113.2.", "rep", ["Router0", "PC0"], [R0, A, 128, "203.0.113.1", a]], ["Phone Co", "DSL", "DHCP", "Over the phone line.", "rep", ["Router0", "PC0"], [R0, A, 128, "203.0.113.1", a]], ["DSL", "PC0", "DHCP", "Your address.", "rep", ["Router0", "PC0"], [R0, A, 128, "203.0.113.1", a]]] },
      { t: "Over the phone to the server", img: "12-works", hi: [421, 209, 430, 230], show: E, do: ["Ping the server from PC0 and follow the way."], cmd: "ping 198.51.100.10\ntracert 198.51.100.10", why: "Look at the time: about 60 milliseconds. The phone line is slow. And the way shows only the router. Modem and cloud do not appear, because they only translate.",
        flow: [["PC0", "DSL", "ICMP", "Hello, server!", "req", Q, q], ["DSL", "Phone Co", "ICMP", "Over the phone line.", "req", Q, q], ["Phone Co", "Router0", "ICMP", "To the internet company.", "req", Q, q], ["Router0", "Server0", "ICMP", "Out to the internet.", "req", Q, [R2, S, 127, a, s]], ["Server0", "Router0", "ICMP", "Here is the answer.", "rep", R, [S, R2, 128, s, a]], ["Router0", "Phone Co", "ICMP", "Back to house 1.", "rep", R, r], ["Phone Co", "DSL", "ICMP", "Over the phone line.", "rep", R, r], ["DSL", "PC0", "ICMP", "Your answer.", "rep", R, r]] },
      { t: "PC1 gets its address", img: "13-pc1", hi: [420, 146, 652, 126], show: G, do: ["Open the IP configuration of PC1 and choose DHCP."], why: "PC1 has 192.0.2.2 from the pool CABLE. The PC itself does not know if it hangs on a phone line or on a TV cable." },
      { t: "Two houses, two ways", img: "14-pc1-ping", hi: [421, 209, 430, 264], show: G, do: ["Ping the server and then PC0 from PC1."], cmd: "ping 198.51.100.10\nping 203.0.113.2", why: "Both answer. The message to PC0 goes out over the TV cable and comes in over the phone line. Only the first ones were lost.",
        flow: [["PC1", "Cable", "ICMP", "Hello, PC0!", "req", P, [B, R1, 128, b, a]], ["Cable", "Cable Co", "ICMP", "Over the TV cable.", "req", P, [B, R1, 128, b, a]], ["Cable Co", "Router0", "ICMP", "To the internet company.", "req", P, [B, R1, 128, b, a]], ["Router0", "Phone Co", "ICMP", "That is a DSL customer.", "req", P, [R0, A, 127, b, a]], ["Phone Co", "DSL", "ICMP", "Over the phone line.", "req", P, [R0, A, 127, b, a]], ["DSL", "PC0", "ICMP", "For you, PC0.", "req", P, [R0, A, 127, b, a]]] },
      { t: "What the company sees", img: "15-binding", hi: [418, 430, 638, 78], show: G, do: ["Type the command on Router0."], cmd: "show ip dhcp binding", why: "One line for each house. The number in the second column is the hardware address of the PC." }
    ],
    fix: [["The PC gets an address with 169.254", "Nobody answered. Look into the cloud: is there a line under DSL or Cable? Then choose Static and DHCP again."], ["Ethernet6 is not in the list for Cable", "Click Ethernet6 in the cloud and choose Cable at Provider Network."], ["The phone cable does not fit", "It goes only into Port 0 of the DSL modem and into Modem4 or Modem5 of the cloud."], ["The light at the PC stays red", "The PC must be on Port 1 of the modem, with a normal network cable."]],
    quiz: ["Your friend has DSL and lives eight kilometres from the phone company. You have cable internet. Who has which problem?", "Your friend has a slow line, because it is so long. You share the cable with your neighbours, so it can become slower in the evening."],
    test: [
      { q: "What does a modem do?", o: ["It gives out addresses", "It translates between two kinds of cable", "It checks passwords"], a: 1, w: "It is the interpreter between Ethernet and the phone or TV cable." },
      { q: "Which cable does DSL use?", o: ["The phone line", "The TV cable", "The power line"], a: 0, w: "It uses the high tones that nobody hears." },
      { q: "What does an address with 169.254 tell you?", o: ["The internet is fast", "The modem is new", "No DHCP server answered"], a: 2, w: "The PC gave itself this address." },
      { q: "Why did nothing work at the start?", o: ["The clouds were empty inside", "The PCs were off", "The server was broken"], a: 0, w: "We had to connect the ports in the cloud first." },
      { q: "Which kind of internet shares a cable with the neighbours?", o: ["DSL", "Cable internet", "Neither"], a: 1, w: "So it can become slower in the evening." }
    ],
    ask: [
      ["What is the difference between ADSL and VDSL?", "ADSL reaches further but is slower, with much more download than upload. VDSL is faster, but only over short copper lines, so fibre goes to a cabinet in the street."],
      ["What is a DSLAM?", "The device of the phone company at the other end of the copper lines. It collects many DSL customers and sends them on to the provider network."],
      ["What is DOCSIS?", "The standard for internet over the TV cable. The device at the company is the CMTS."],
      ["Does a modem appear in tracert?", "Not as a pure modem, because it works on layers 1 and 2 only. A home router with a built-in modem does appear, because it routes."],
      ["What does a splitter or filter do?", "It separates the low frequencies of the telephone from the high frequencies of DSL, so that you do not hear noise."],
      ["What replaces DSL and cable today?", "Fibre to the home. The light carries much more data, over longer distances and without electrical noise."]
    ],
    hi: {
      title: "DSL और केबल इंटरनेट", goal: "दो घरों में इंटरनेट लाएँ: एक में पुरानी फ़ोन लाइन से, दूसरे में टीवी की केबल से।",
      example: "चिट्ठियाँ वही हैं, पर एक साइकिल से आती है और दूसरी नाव से। Modem सवारी बदलता है।", need: "एक 2911 router, दो PT-Cloud, एक DSL modem, एक cable modem, दो PC, एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हर घर तक नई केबल खोदना महँगा है। पर कई घरों में दो पुरानी केबल पहले से हैं: एक टेलीफ़ोन की और एक टीवी की। होशियार लोगों ने उन्हीं पर इंटरनेट भेजने का तरीक़ा निकाला। पहले तरीक़े को DSL कहते हैं, दूसरे को केबल इंटरनेट।", w: ["हर घर तक नई केबल", "फ़ोन लाइन: DSL", "टीवी केबल: केबल इंटरनेट"] },
        { t: "दुभाषिया", say: "दो लोग बात करना चाहते हैं, पर उनकी भाषाएँ अलग हैं। इसलिए उन्हें दुभाषिया चाहिए। आपका PC Ethernet बोलता है। फ़ोन लाइन सुरों की भाषा बोलती है। Modem दोनों के बीच खड़ा होकर अनुवाद करता है, दोनों तरफ़, हर समय।", w: ["PC", "Modem", "फ़ोन लाइन"] },
        { t: "एक केबल में दो काम", say: "आप एक साथ फ़ोन और इंटरनेट कैसे चला पाते हैं? आपकी आवाज़ सिर्फ़ नीचे के सुर लेती है। DSL वे ऊँचे सुर लेता है जो कोई नहीं सुन सकता। दीवार का छोटा filter दोनों को अलग रखता है। टीवी केबल में भी ऐसा ही है: हर चैनल की अपनी जगह है, और इंटरनेट को ख़ाली चैनल मिल जाते हैं।", w: ["नीचे के सुर: आपकी आवाज़", "ऊँचे सुर: इंटरनेट", "टीवी केबल: ख़ाली चैनल"] },
        { t: "दोनों में फ़र्क़", say: "DSL में लाइन सिर्फ़ आपकी होती है। पर वह जितनी लंबी, उतनी धीमी। इसलिए फ़ोन कंपनी के पास वाला घर फ़ायदे में है। केबल इंटरनेट में कई घर एक केबल बाँटते हैं। वह तेज़ है, पर शाम को जब सब फ़िल्म देखते हैं, तब धीमी हो सकती है।", w: ["DSL: आपकी अपनी लाइन", "DSL: दूर है तो धीमा", "केबल: दूसरों के साथ साझा"] },
        { t: "Cloud के अंदर", say: "Packet Tracer में cloud फ़ोन कंपनी या केबल कंपनी बनता है। उसमें कई पोर्ट हैं, पर अंदर वे जुड़े नहीं हैं। हमें बताना पड़ता है: यह फ़ोन पोर्ट इस Ethernet पोर्ट का है। इस लाइन के बिना cloud बिना दरवाज़ों का कमरा है।", w: ["Modem4", "Ethernet6"] },
        { t: "हमारी योजना", say: "हम एक घर फ़ोन से और एक टीवी केबल से जोड़ेंगे। हमारा router इंटरनेट कंपनी है और पते बाँटता है। पहले कुछ नहीं चलेगा, क्योंकि cloud अंदर से ख़ाली हैं। फिर हम cloud में पोर्ट जोड़ेंगे, और दोनों घर ऑनलाइन हो जाएँगे।", w: ["दो modem, दो cloud", "Cloud ख़ाली: पता नहीं", "घर 1 DSL से", "घर 2 टीवी केबल से"] }
      ],
      steps: [
        { t: "फ़ोन की केबल", do: ["डिवाइस तस्वीर की तरह रखें। Modem आपको WAN Emulation में मिलेंगे।", "बाएँ cloud का नाम Phone Co और दाएँ का Cable Co रखें। पहली तस्वीरों में अभी पुराने नाम हैं।", "Phone केबल लें। DSL modem का Port 0, Phone Co cloud के Modem4 से जोड़ें।"], why: "Port 0 modem की फ़ोन वाली तरफ़ है। Port 1 PC के लिए नेटवर्क वाली तरफ़ है।" },
        { t: "बाक़ी सब केबल", do: ["Coaxial केबल लें: cable modem का Port 0, Cable Co cloud के Coaxial7 से।", "PC को अपने modem के Port 1 से जोड़ें।", "दोनों cloud का Ethernet6 router से जोड़ें: Phone Co को Gig0/0 में, Cable Co को Gig0/1 में। Server Gig0/2 में जाता है।"], why: "Coaxial वह गोल, मोटी केबल है जो टीवी के सॉकेट से आती है।" },
        { t: "Server का पता", do: ["Server0: 198.51.100.10, gateway 198.51.100.1।"], why: "Server यहाँ इंटरनेट की जगह है।" },
        { t: "Router के पोर्ट", do: ["Router0 पर कमांड लिखें।"], why: "एक पोर्ट DSL ग्राहकों का, एक केबल ग्राहकों का और एक इंटरनेट का।" },
        { t: "ग्राहकों के पते", do: ["Router0 पर कमांड लिखें।"], why: "DHCP आप लैब 13 से जानते हैं। यहाँ पते इंटरनेट कंपनी बाँटती है, हर तरह के ग्राहक का अपना pool।" },
        { t: "कोई पता नहीं आया", do: ["PC0 का IP configuration खोलें और DHCP चुनें।"], why: "DHCP failed। 169.254 वाला पता बताता है कि किसी ने जवाब नहीं दिया। PC ने इसे ख़ुद बनाया। सब केबल सही हैं, पर cloud अभी कुछ आगे नहीं भेजता।" },
        { t: "Cloud अंदर से ख़ाली है", do: ["Phone Co cloud पर क्लिक करें, Config, DSL।"], why: "सूची ख़ाली है। कोई फ़ोन पोर्ट अभी किसी नेटवर्क पोर्ट का नहीं है।" },
        { t: "फ़ोन लाइन जोड़ें", do: ["बाईं तरफ़ Modem4 और दाईं तरफ़ Ethernet6 चुनें।", "Add पर क्लिक करें।"], why: "अब फ़ोन कंपनी जानती है: इस फ़ोन लाइन से जो आए, वह इंटरनेट कंपनी को जाए।" },
        { t: "दूसरा cloud केबल कंपनी है", do: ["Cable Co cloud पर क्लिक करें, Config, Ethernet6।", "Provider Network में Cable चुनें।"], why: "यह पोर्ट DSL या केबल, दोनों के लिए काम कर सकता है। यह छोटा निशान न लगाएँ, तो अगले स्टेप की सूची में वह दिखता ही नहीं।" },
        { t: "टीवी केबल जोड़ें", do: ["बाईं तरफ़ Connections के नीचे Cable पर क्लिक करें।", "Coaxial7 और Ethernet6 चुनें, फिर Add।"], why: "काम वही, बस coaxial केबल के लिए।" },
        { t: "PC0 को पता मिला", do: ["PC0 पर Static चुनें और फिर दोबारा DHCP।"], why: "DHCP request successful। PC0 को DSL pool से 203.0.113.2 पता मिला।", say: ["किसी के पास मेरे लिए पता है?", "ऊँचे सुरों में बदला।", "वापस Ethernet में।", "203.0.113.2 ले लो।", "फ़ोन लाइन से।", "तुम्हारा पता।"] },
        { t: "फ़ोन से server तक", do: ["PC0 से server को ping करें और रास्ता देखें।"], why: "समय देखें: लगभग 60 मिलीसेकंड। फ़ोन लाइन धीमी है। और रास्ते में सिर्फ़ router दिखता है। Modem और cloud नहीं दिखते, क्योंकि वे सिर्फ़ अनुवाद करते हैं।", say: ["नमस्ते, server!", "फ़ोन लाइन से।", "इंटरनेट कंपनी की तरफ़।", "बाहर, इंटरनेट में।", "यह रहा जवाब।", "वापस घर 1 को।", "फ़ोन लाइन से।", "आपका जवाब।"] },
        { t: "PC1 को पता मिला", do: ["PC1 का IP configuration खोलें और DHCP चुनें।"], why: "PC1 को CABLE pool से 192.0.2.2 मिला। PC ख़ुद नहीं जानता कि वह फ़ोन लाइन पर है या टीवी केबल पर।" },
        { t: "दो घर, दो रास्ते", do: ["PC1 से पहले server को, फिर PC0 को ping करें।"], why: "दोनों जवाब देते हैं। PC0 का संदेश टीवी केबल से बाहर जाता है और फ़ोन लाइन से अंदर आता है। सिर्फ़ पहले वाले खोए।", say: ["नमस्ते, PC0!", "टीवी केबल से।", "इंटरनेट कंपनी की तरफ़।", "यह तो DSL ग्राहक है।", "फ़ोन लाइन से।", "PC0, यह तुम्हारे लिए है।"] },
        { t: "कंपनी को क्या दिखता है", do: ["Router0 पर कमांड लिखें।"], why: "हर घर की एक लाइन। दूसरे कॉलम का नंबर PC का हार्डवेयर पता है।" }
      ],
      fix: [["PC को 169.254 वाला पता मिलता है", "किसी ने जवाब नहीं दिया। Cloud में देखें: DSL या Cable के नीचे कोई लाइन है? फिर Static और दोबारा DHCP चुनें।"], ["Cable की सूची में Ethernet6 नहीं है", "Cloud में Ethernet6 पर क्लिक करें और Provider Network में Cable चुनें।"], ["फ़ोन की केबल नहीं लगती", "वह सिर्फ़ DSL modem के Port 0 में और cloud के Modem4 या Modem5 में जाती है।"], ["PC की बत्ती लाल रहती है", "PC सामान्य नेटवर्क केबल से modem के Port 1 पर होना चाहिए।"]],
      quiz: ["आपके दोस्त के पास DSL है और वह फ़ोन कंपनी से आठ किलोमीटर दूर है। आपके पास केबल इंटरनेट है। किसे कौन-सी दिक़्क़त है?", "दोस्त की लाइन धीमी है, क्योंकि वह बहुत लंबी है। आप पड़ोसियों के साथ केबल बाँटते हैं, इसलिए शाम को वह धीमी हो सकती है।"],
      test: [
        { q: "Modem क्या करता है?", o: ["पते बाँटता है", "दो तरह की केबल के बीच अनुवाद करता है", "पासवर्ड जाँचता है"], w: "वह Ethernet और फ़ोन या टीवी केबल के बीच दुभाषिया है।" },
        { q: "DSL कौन-सी केबल लेता है?", o: ["फ़ोन लाइन", "टीवी केबल", "बिजली की लाइन"], w: "वह ऊँचे सुर लेता है जो कोई नहीं सुनता।" },
        { q: "169.254 वाला पता क्या बताता है?", o: ["इंटरनेट तेज़ है", "Modem नया है", "किसी DHCP server ने जवाब नहीं दिया"], w: "PC ने यह पता ख़ुद ले लिया।" },
        { q: "शुरू में कुछ क्यों नहीं चला?", o: ["Cloud अंदर से ख़ाली थे", "PC बंद थे", "Server ख़राब था"], w: "पहले cloud में पोर्ट जोड़ने थे।" },
        { q: "कौन-सा इंटरनेट पड़ोसियों के साथ केबल बाँटता है?", o: ["DSL", "केबल इंटरनेट", "कोई नहीं"], w: "इसलिए शाम को वह धीमा हो सकता है।" }
      ],
      ask: [
        ["ADSL और VDSL में क्या फ़र्क़ है?", "ADSL दूर तक जाता है पर धीमा है, और download upload से बहुत ज़्यादा है। VDSL तेज़ है, पर सिर्फ़ छोटी ताँबे की लाइन पर, इसलिए fibre सड़क के डिब्बे तक आता है।"],
        ["DSLAM क्या है?", "ताँबे की लाइनों के दूसरे सिरे पर फ़ोन कंपनी का डिवाइस। वह कई DSL ग्राहकों को इकट्ठा करके कंपनी के नेटवर्क में भेजता है।"],
        ["DOCSIS क्या है?", "टीवी केबल पर इंटरनेट का standard। कंपनी की तरफ़ वाला डिवाइस CMTS है।"],
        ["क्या modem tracert में दिखता है?", "सिर्फ़ modem हो तो नहीं, क्योंकि वह layer 1 और 2 पर ही काम करता है। घर का router जिसमें modem लगा हो, वह दिखता है, क्योंकि वह route करता है।"],
        ["Splitter या filter क्या करता है?", "वह टेलीफ़ोन की नीची frequency को DSL की ऊँची frequency से अलग करता है, ताकि शोर न सुनाई दे।"],
        ["आज DSL और केबल की जगह क्या ले रहा है?", "घर तक fibre। रोशनी बहुत ज़्यादा data ले जाती है, ज़्यादा दूर तक और बिजली के शोर के बिना।"]
      ]
    },
    bn: {
      title: "DSL আর কেবল ইন্টারনেট", goal: "দুটি বাড়িতে ইন্টারনেট আনুন: একটিতে পুরোনো ফোন লাইন দিয়ে, অন্যটিতে টিভির কেবল দিয়ে।",
      example: "চিঠি একই, কিন্তু একটি আসে সাইকেলে আর অন্যটি নৌকায়। Modem বাহন বদলে দেয়।", need: "একটি 2911 router, দুটি PT-Cloud, একটি DSL modem, একটি cable modem, দুটি PC, একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "প্রতিটি বাড়িতে নতুন কেবল বসানো খুব খরচের। কিন্তু অনেক বাড়িতে আগে থেকেই দুটি পুরোনো কেবল আছে: একটি টেলিফোনের আর একটি টিভির। বুদ্ধিমান লোকেরা সেগুলি দিয়েই ইন্টারনেট পাঠানোর উপায় বের করেছে। প্রথম উপায়কে বলে DSL, দ্বিতীয়টি কেবল ইন্টারনেট।", w: ["প্রতি বাড়িতে নতুন কেবল", "ফোন লাইন: DSL", "টিভি কেবল: কেবল ইন্টারনেট"] },
        { t: "দোভাষী", say: "দুজন কথা বলতে চায়, কিন্তু তাদের ভাষা আলাদা। তাই একজন দোভাষী চাই। আপনার PC Ethernet বলে। ফোন লাইন বলে সুরের ভাষা। Modem দুজনের মাঝে দাঁড়িয়ে অনুবাদ করে, দুই দিকেই, সবসময়।", w: ["PC", "Modem", "ফোন লাইন"] },
        { t: "এক কেবলে দুই কাজ", say: "আপনি একসঙ্গে ফোন আর ইন্টারনেট কীভাবে চালান? আপনার গলা শুধু নিচু সুর নেয়। DSL নেয় উঁচু সুর, যা কেউ শুনতে পায় না। দেয়ালের একটি ছোট filter দুটিকে আলাদা রাখে। টিভি কেবলেও তেমনই: প্রতিটি চ্যানেলের নিজের জায়গা আছে, আর ইন্টারনেট পায় খালি চ্যানেল।", w: ["নিচু সুর: আপনার গলা", "উঁচু সুর: ইন্টারনেট", "টিভি কেবল: খালি চ্যানেল"] },
        { t: "পার্থক্য", say: "DSL-এ লাইনটি শুধু আপনার। কিন্তু লাইন যত লম্বা, তত ধীর। তাই ফোন কোম্পানির কাছের বাড়ির সুবিধা বেশি। কেবল ইন্টারনেটে অনেক বাড়ি একটি কেবল ভাগ করে। এটি দ্রুত, কিন্তু সন্ধ্যায় সবাই সিনেমা দেখলে ধীর হতে পারে।", w: ["DSL: আপনার নিজের লাইন", "DSL: দূরে মানে ধীর", "কেবল: অন্যদের সঙ্গে ভাগ"] },
        { t: "Cloud-এর ভেতরে", say: "Packet Tracer-এ cloud ফোন কোম্পানি বা কেবল কোম্পানি সাজে। তার অনেক পোর্ট, কিন্তু ভেতরে সেগুলি জোড়া নয়। আমাদের বলে দিতে হয়: এই ফোন পোর্ট এই Ethernet পোর্টের। এই লাইনটি না থাকলে cloud হলো দরজা ছাড়া একটি ঘর।", w: ["Modem4", "Ethernet6"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা একটি বাড়ি ফোন দিয়ে আর একটি টিভি কেবল দিয়ে জুড়ব। আমাদের router ইন্টারনেট কোম্পানি, আর সে ঠিকানা দেয়। প্রথমে কিছু চলবে না, কারণ cloud দুটি ভেতরে খালি। তারপর আমরা cloud-এ পোর্টগুলি জুড়ব, আর দুটি বাড়িই অনলাইনে যাবে।", w: ["দুটি modem, দুটি cloud", "Cloud খালি: ঠিকানা নেই", "বাড়ি 1 DSL দিয়ে", "বাড়ি 2 টিভি কেবল দিয়ে"] }
      ],
      steps: [
        { t: "ফোনের কেবল", do: ["ডিভাইসগুলি ছবির মতো রাখুন। Modem পাবেন WAN Emulation-এ।", "বাঁ দিকের cloud-এর নাম দিন Phone Co আর ডান দিকেরটির Cable Co। প্রথম ছবিগুলিতে এখনও পুরোনো নাম আছে।", "Phone কেবল নিন। DSL modem-এর Port 0 জুড়ুন Phone Co cloud-এর Modem4-এ।"], why: "Port 0 হলো modem-এর ফোনের দিক। Port 1 হলো PC-র জন্য নেটওয়ার্কের দিক।" },
        { t: "বাকি সব কেবল", do: ["Coaxial কেবল নিন: cable modem-এর Port 0 থেকে Cable Co cloud-এর Coaxial7।", "PC-দের তাদের modem-এর Port 1-এ জুড়ুন।", "দুটি cloud-এর Ethernet6 router-এ জুড়ুন: Phone Co যাবে Gig0/0-তে, Cable Co Gig0/1-এ। Server যাবে Gig0/2-তে।"], why: "Coaxial হলো টিভির সকেট থেকে আসা গোল, মোটা কেবল।" },
        { t: "Server-এর ঠিকানা", do: ["Server0: 198.51.100.10, gateway 198.51.100.1।"], why: "Server এখানে ইন্টারনেটের জায়গায়।" },
        { t: "Router-এর পোর্ট", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "একটি পোর্ট DSL গ্রাহকদের, একটি কেবল গ্রাহকদের আর একটি ইন্টারনেটের।" },
        { t: "গ্রাহকদের ঠিকানা", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "DHCP আপনি ল্যাব 13 থেকে চেনেন। এখানে ঠিকানা দেয় ইন্টারনেট কোম্পানি, প্রতি রকম গ্রাহকের আলাদা pool।" },
        { t: "কোনো ঠিকানা আসে না", do: ["PC0-র IP configuration খুলে DHCP বাছুন।"], why: "DHCP failed। 169.254 ঠিকানাটি বলে যে কেউ উত্তর দেয়নি। PC এটি নিজে বানিয়েছে। সব কেবল ঠিক আছে, কিন্তু cloud এখনও কিছু এগিয়ে দেয় না।" },
        { t: "Cloud ভেতরে খালি", do: ["Phone Co cloud-এ ক্লিক করুন, Config, DSL।"], why: "তালিকা খালি। কোনো ফোন পোর্ট এখনও কোনো নেটওয়ার্ক পোর্টের সঙ্গে জোড়া নয়।" },
        { t: "ফোন লাইন জুড়ুন", do: ["বাঁ দিকে Modem4 আর ডান দিকে Ethernet6 বাছুন।", "Add-এ ক্লিক করুন।"], why: "এখন ফোন কোম্পানি জানে: এই ফোন লাইন দিয়ে যা আসে তা ইন্টারনেট কোম্পানিতে যায়।" },
        { t: "অন্য cloud-টি কেবল কোম্পানি", do: ["Cable Co cloud-এ ক্লিক করুন, Config, Ethernet6।", "Provider Network-এ Cable বাছুন।"], why: "এই পোর্ট DSL বা কেবল, দুটির জন্যই কাজ করতে পারে। এই ছোট চিহ্নটি না দিলে পরের ধাপের তালিকায় এটি দেখাই যায় না।" },
        { t: "টিভি কেবল জুড়ুন", do: ["বাঁ দিকে Connections-এর নিচে Cable-এ ক্লিক করুন।", "Coaxial7 আর Ethernet6 বাছুন, তারপর Add।"], why: "একই কাজ, শুধু coaxial কেবলের জন্য।" },
        { t: "PC0 ঠিকানা পেল", do: ["PC0-তে Static বাছুন, তারপর আবার DHCP।"], why: "DHCP request successful। PC0 DSL pool থেকে 203.0.113.2 ঠিকানা পেয়েছে।", say: ["কারও কাছে আমার জন্য ঠিকানা আছে?", "উঁচু সুরে বদলানো হলো।", "আবার Ethernet-এ।", "203.0.113.2 নাও।", "ফোন লাইন দিয়ে।", "তোমার ঠিকানা।"] },
        { t: "ফোন দিয়ে server পর্যন্ত", do: ["PC0 থেকে server-কে ping করুন আর পথটি দেখুন।"], why: "সময়টি দেখুন: প্রায় 60 মিলিসেকেন্ড। ফোন লাইন ধীর। আর পথে শুধু router দেখা যায়। Modem আর cloud দেখা যায় না, কারণ তারা শুধু অনুবাদ করে।", say: ["নমস্কার, server!", "ফোন লাইন দিয়ে।", "ইন্টারনেট কোম্পানির দিকে।", "বাইরে, ইন্টারনেটে।", "এই যে উত্তর।", "বাড়ি 1-এ ফেরত।", "ফোন লাইন দিয়ে।", "আপনার উত্তর।"] },
        { t: "PC1 ঠিকানা পেল", do: ["PC1-এর IP configuration খুলে DHCP বাছুন।"], why: "PC1 CABLE pool থেকে 192.0.2.2 পেয়েছে। PC নিজে জানে না সে ফোন লাইনে আছে না টিভি কেবলে।" },
        { t: "দুটি বাড়ি, দুটি পথ", do: ["PC1 থেকে আগে server-কে, তারপর PC0-কে ping করুন।"], why: "দুটিই উত্তর দেয়। PC0-র বার্তা টিভি কেবল দিয়ে বেরোয় আর ফোন লাইন দিয়ে ঢোকে। শুধু প্রথমগুলি হারিয়েছে।", say: ["নমস্কার, PC0!", "টিভি কেবল দিয়ে।", "ইন্টারনেট কোম্পানির দিকে।", "এটি তো DSL গ্রাহক।", "ফোন লাইন দিয়ে।", "PC0, এটি তোমার জন্য।"] },
        { t: "কোম্পানি কী দেখে", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "প্রতি বাড়ির একটি লাইন। দ্বিতীয় কলামের নম্বরটি PC-র হার্ডওয়্যার ঠিকানা।" }
      ],
      fix: [["PC 169.254 ঠিকানা পায়", "কেউ উত্তর দেয়নি। Cloud-এ দেখুন: DSL বা Cable-এর নিচে কোনো লাইন আছে? তারপর Static আর আবার DHCP বাছুন।"], ["Cable-এর তালিকায় Ethernet6 নেই", "Cloud-এ Ethernet6-তে ক্লিক করুন আর Provider Network-এ Cable বাছুন।"], ["ফোনের কেবল লাগে না", "এটি শুধু DSL modem-এর Port 0-তে আর cloud-এর Modem4 বা Modem5-এ লাগে।"], ["PC-র আলো লাল থাকে", "PC সাধারণ নেটওয়ার্ক কেবল দিয়ে modem-এর Port 1-এ থাকতে হবে।"]],
      quiz: ["আপনার বন্ধুর DSL আছে, আর সে ফোন কোম্পানি থেকে আট কিলোমিটার দূরে থাকে। আপনার কেবল ইন্টারনেট। কার কী সমস্যা?", "বন্ধুর লাইন ধীর, কারণ সেটি খুব লম্বা। আপনি প্রতিবেশীদের সঙ্গে কেবল ভাগ করেন, তাই সন্ধ্যায় সেটি ধীর হতে পারে।"],
      test: [
        { q: "Modem কী করে?", o: ["ঠিকানা দেয়", "দুই রকম কেবলের মাঝে অনুবাদ করে", "পাসওয়ার্ড যাচাই করে"], w: "সে Ethernet আর ফোন বা টিভি কেবলের মাঝে দোভাষী।" },
        { q: "DSL কোন কেবল ব্যবহার করে?", o: ["ফোন লাইন", "টিভি কেবল", "বিদ্যুতের লাইন"], w: "সে উঁচু সুর নেয় যা কেউ শোনে না।" },
        { q: "169.254 ঠিকানা কী বলে?", o: ["ইন্টারনেট দ্রুত", "Modem নতুন", "কোনো DHCP server উত্তর দেয়নি"], w: "PC নিজেই নিজেকে এই ঠিকানা দিয়েছে।" },
        { q: "শুরুতে কিছু চলেনি কেন?", o: ["Cloud দুটি ভেতরে খালি ছিল", "PC বন্ধ ছিল", "Server খারাপ ছিল"], w: "আগে cloud-এ পোর্টগুলি জুড়তে হয়েছে।" },
        { q: "কোন ইন্টারনেট প্রতিবেশীদের সঙ্গে কেবল ভাগ করে?", o: ["DSL", "কেবল ইন্টারনেট", "কোনোটি নয়"], w: "তাই সন্ধ্যায় সেটি ধীর হতে পারে।" }
      ],
      ask: [
        ["ADSL আর VDSL-এর পার্থক্য কী?", "ADSL দূরে যায় কিন্তু ধীর, আর download upload-এর চেয়ে অনেক বেশি। VDSL দ্রুত, কিন্তু শুধু ছোট তামার লাইনে, তাই fibre রাস্তার বাক্স পর্যন্ত আসে।"],
        ["DSLAM কী?", "তামার লাইনের অন্য মাথায় ফোন কোম্পানির ডিভাইস। এটি অনেক DSL গ্রাহককে একত্র করে কোম্পানির নেটওয়ার্কে পাঠায়।"],
        ["DOCSIS কী?", "টিভি কেবলে ইন্টারনেটের standard। কোম্পানির দিকের ডিভাইসটি CMTS।"],
        ["Modem কি tracert-এ দেখা যায়?", "শুধু modem হলে না, কারণ সে শুধু layer 1 আর 2-তে কাজ করে। যে বাড়ির router-এ modem বসানো থাকে সেটি দেখা যায়, কারণ সে route করে।"],
        ["Splitter বা filter কী করে?", "এটি টেলিফোনের নিচু frequency-কে DSL-এর উঁচু frequency থেকে আলাদা করে, যাতে আওয়াজ শোনা না যায়।"],
        ["আজ DSL আর কেবলের জায়গা কী নিচ্ছে?", "বাড়ি পর্যন্ত fibre। আলো অনেক বেশি data বয়, বেশি দূরে আর বিদ্যুতের গোলমাল ছাড়াই।"]
      ]
    }
  };
}
