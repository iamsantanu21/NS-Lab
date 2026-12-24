{
  const N = ["WLC0", "Server0", "Switch0", "AP0", "AP1", "Phone0", "Phone1", "link"], S = [...N, "Server0.ip"], W = [...S, "WLC0.ip"], F = [...W, "air1", "air2", "Phone0.ip", "Phone1.ip"], B = [...W, "air4", "air2", "Phone0.ip", "Phone1.ip"];
  const WM = "0010.11C2.EC1A", A0 = "00E0.A3B4.AA01", up = m => ["AP0", "WLC0", m], dn = m => ["WLC0", "AP0", m];
  window.LAB = {
    title: "Wireless LAN Controller",
    goal: "Control many access points from one place: type the Wi-Fi settings once, and all of them know it.",
    example: "A head office writes one menu and sends it to all its shops. Nobody walks from shop to shop.",
    need: "One WLC, one 3560-24PS switch, two lightweight access points, one server, two smartphones",
    file: "53-wlc.pkt", audio: true, z: .66,
    nodes: {
      WLC0: { x: 232, y: 176, kind: "wlc", ip: "192.168.1.5", mac: WM }, Switch0: { x: 350, y: 176, kind: "switch" }, Server0: { x: 468, y: 176, kind: "server", ip: "192.168.1.10", mac: "00D0.58ED.E373" },
      AP0: { x: 200, y: 112, kind: "lwap", mac: A0 }, AP1: { x: 500, y: 112, kind: "lwap", mac: "000A.F3BA.4B01" }, Phone1: { x: 60, y: 176, kind: "phone", ip: "192.168.1.102", mac: "0001.C9B8.08D0" }, Phone0: { x: 640, y: 176, kind: "phone", ip: "192.168.1.104", mac: "00D0.D358.D21C" }
    },
    links: [["WLC0", "Switch0"], ["Server0", "Switch0"], ["AP0", "Switch0"], ["AP1", "Switch0"], ["AP0", "Phone1", "air1"], ["AP0", "Phone0", "air2"], ["AP1", "Phone0", "air3"], ["AP1", "Phone1", "air4"]],
    idea: [
      { t: "Why do we need this?", say: "At home one Wi-Fi box is enough. But a school, a hotel or a hospital needs a hundred access points. Now the password shall change. Do you want to open a hundred web pages and type it a hundred times? One small mistake, and one floor has no Wi-Fi.", w: ["1 box: easy", "100 boxes: a lot of work"],
        draw: [{ k: "router", x: 320, y: 90, t: "Wi-Fi", at: .5 }, { k: "text", x: 320, y: 165, t: 0, at: 1 }, { k: "hub", x: 130, y: 250, t: "AP", z: .7, at: 4 }, { k: "hub", x: 257, y: 250, t: "AP", z: .7, at: 4.3 }, { k: "hub", x: 384, y: 250, t: "AP", z: .7, at: 4.6 }, { k: "hub", x: 511, y: 250, t: "AP", z: .7, at: 4.9 }, { k: "text", x: 320, y: 330, t: 1, at: 7 }] },
      { t: "One head office", say: "Think of a chain of shops. The head office writes one menu. All shops get it at the same moment. If a price changes, one person changes it once. The wireless LAN controller is such a head office for access points.", w: ["Head office", "Shop", "Shop", "Shop"],
        draw: [{ k: "line", x: 320, y: 110, x2: 130, y2: 260, at: 4 }, { k: "line", x: 320, y: 110, x2: 320, y2: 260, at: 4.3 }, { k: "line", x: 320, y: 110, x2: 510, y2: 260, at: 4.6 }, { k: "part", x: 320, y: 90, w: 230, h: 70, key: 1, t: 0, at: 1 }, { k: "house", x: 130, y: 270, t: 1, z: .8, at: 3 }, { k: "house", x: 320, y: 270, t: 2, z: .8, at: 3.3 }, { k: "house", x: 510, y: 270, t: 3, z: .8, at: 3.6 }] },
      { t: "Light access points", say: "There are two kinds of access points. One kind thinks alone, like the box at home. The other kind is called lightweight. Without its controller it can do almost nothing. It only sends and receives, and the controller does the thinking.", w: ["Alone: every box has settings", "Lightweight: the controller thinks"],
        draw: [{ k: "row", x: 90, y: 140, t: 0, at: 3 }, { k: "row", x: 90, y: 240, t: 1, at: 7 }] },
      { t: "How does it find the boss?", say: "A new access point wakes up and knows nothing. First it asks for an address, like every device. In the answer stands a second address: here is your controller. Then the access point calls the controller and gets its settings. This talk is called CAPWAP.", w: ["My address, please?", "Here, and your boss is 192.168.1.5"],
        draw: [{ k: "line", x: 170, y: 230, x2: 470, y2: 230, at: .4 }, { k: "hub", x: 110, y: 230, t: "AP", at: .3 }, { k: "server", x: 530, y: 230, t: "DHCP", at: .5 }, { k: "say", x: 180, y: 120, t: 0, at: 3.5, end: 7 }, { k: "go", icon: "letter", x: 190, y: 215, x2: 470, y2: 215, at: 4 }, { k: "say", x: 420, y: 120, t: 1, at: 7.5 }, { k: "go", icon: "letter", x: 470, y: 215, x2: 190, y2: 215, at: 8.5 }] },
      { t: "Power through the cable", say: "Access points hang under the ceiling, and there is no power socket. So the power comes through the network cable. This is called PoE. The switch must be able to do it. We will see what happens with a switch that cannot.", w: ["Data", "Power"],
        draw: [{ k: "line", x: 170, y: 190, x2: 470, y2: 190, at: 1 }, { k: "sw", x: 110, y: 190, t: "PoE", at: .4 }, { k: "hub", x: 530, y: 190, t: "AP", at: .6 }, { k: "go", icon: "letter", x: 190, y: 190, x2: 450, y2: 190, at: 3 }, { k: "text", x: 260, y: 150, t: 0, at: 3.5 }, { k: "go", icon: "box", x: 190, y: 190, x2: 450, y2: 190, at: 6 }, { k: "text", x: 390, y: 150, t: 1, at: 6.5 }] },
      { t: "Our plan", say: "We give the access points power and an address. Then we create one Wi-Fi in the controller, and both access points send it. At the end we change the name once and watch what the phones do.", w: ["Switch with PoE", "DHCP names the controller", "One Wi-Fi for both", "Change it once"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 2 }, { k: "row", y: 239, t: 2, at: 4 }, { k: "row", y: 316, t: 3, at: 6.5 }] }
    ],
    steps: [
      { t: "The access points have no power", img: "01-nopower", hi: [168, 376, 314, 96], show: N, cut: [["AP0", "Switch0"], ["AP1", "Switch0"]], do: ["Place a WLC-PT, two LAP-PT, a server, two smartphones and a 2960 switch.", "Connect all of them with straight-through cables."], why: "The marks at the access points stay red. They are off. The 2960 sends only data, no power." },
      { t: "A switch that gives power", img: "02-poe", hi: [160, 268, 316, 206], show: N, do: ["Delete the 2960 and place a 3560-24PS.", "WLC to Gig0/1, server to Fa0/1, access points to Fa0/2 and Fa0/3."], why: "Now the marks at the access points turn green. The letter P in 24PS means PoE, power over the network cable." },
      { t: "Address of the server", img: "03-server", hi: [418, 174, 650, 50], show: S, do: ["Server0: 192.168.1.10"], why: "This server will give out all other addresses." },
      { t: "DHCP that names the controller", img: "04-dhcp", hi: [560, 130, 506, 236], show: S, do: ["Open Services, then DHCP, and click On.", "Start IP Address: 192.168.1.100, Maximum Number of Users: 50.", "WLC Address: 192.168.1.5, then Save."], why: "The last field is the trick. With it every access point learns where its controller lives. On a real server this is DHCP option 43.",
        flow: [["AP0", "Switch0", "DHCP", "I am new. My address, please?", "req", ["AP0", "Server0", "Discover"], [A0, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Server0", "Switch0", "DHCP", "Take this. Your controller is 192.168.1.5.", "rep", ["Server0", "AP0", "Offer: address and WLC address"]]] },
      { t: "Address of the controller", img: "05-wlc", hi: [564, 144, 500, 90], show: W, do: ["Click the WLC, open Config and click Management.", "Address: 192.168.1.5, mask 255.255.255.0"], why: "This must be exactly the address that we typed into DHCP." },
      { t: "Create one Wi-Fi", img: "06-wlan", hi: [560, 154, 508, 264], show: W, do: ["Click Wireless LANs, then New.", "Name: Campus, SSID: CampusNet", "WPA2-PSK, Pass Phrase: campus123, then Save."], why: "Name is only for you, SSID is what the phones see. We type this once, no matter how many access points we have. The password is only for practice." },
      { t: "Both access points are here", img: "07-groups", hi: [570, 476, 476, 96], show: W, do: ["Click AP Groups and scroll down."], why: "Online, two times. The access points found their controller alone. Nobody typed anything on them.",
        flow: [["AP0", "Switch0", "CAPWAP", "Controller, I am here.", "req", up("Join request"), [A0, WM]], ["Switch0", "WLC0", "CAPWAP", "This is for the controller.", "req", up("Join request"), [A0, WM]], ["WLC0", "Switch0", "CAPWAP", "Welcome. Send CampusNet.", "rep", dn("Settings: SSID CampusNet"), [WM, A0]], ["Switch0", "AP0", "CAPWAP", "Your settings.", "rep", dn("Settings: SSID CampusNet"), [WM, A0]]] },
      { t: "The phone joins", img: "08-phone", hi: [560, 178, 512, 216], show: [...W, "air3"], do: ["Click Smartphone0, open Config and click Wireless0.", "SSID: CampusNet, WPA2-PSK, campus123, AES"], why: "A line appears at once. But the address is still empty, because this phone stands on Static." },
      { t: "The first address", img: "09-dhcp1", hi: [564, 402, 504, 96], show: [...W, "air1", "air3", "Phone1.ip"], do: ["Set the other phone the same way.", "Click DHCP."], why: "Smartphone1 gets 192.168.1.102 from the server. In the next pictures the phones have swapped sides on the screen. That changes nothing." },
      { t: "The second address", img: "10-dhcp0", hi: [564, 402, 504, 96], show: F, do: ["Click DHCP on Smartphone0 too."], why: "It gets 192.168.1.104. The access points also took addresses from the same row, that is why numbers are missing between them." },
      { t: "The phones talk to each other", img: "11-ping", hi: [420, 160, 400, 184], show: F, do: ["Ping Smartphone0 from Smartphone1."], cmd: "ping 192.168.1.104", why: "Four answers. We chose Local switching, so the messages do not have to go through the controller.",
        flow: [["Phone1", "AP0", "ICMP", "Are you there?", "req", ["Phone1", "Phone0"]], ["AP0", "Phone0", "ICMP", "Through the air to you.", "req", ["Phone1", "Phone0"]], ["Phone0", "AP0", "ICMP", "Yes, I am here.", "rep", ["Phone0", "Phone1"]], ["AP0", "Phone1", "ICMP", "Your answer.", "rep", ["Phone0", "Phone1"]]] },
      { t: "Look at the lines", img: "12-network", hi: [14, 414, 584, 144], show: F, do: ["Close the windows and look at the network."], why: "Both phones use the same access point now. A phone chooses by itself. The name is the same everywhere, so it does not matter which one it takes." },
      { t: "Change the name once", img: "13-rename", hi: [880, 154, 192, 28], show: F, do: ["Open Wireless LANs in the controller and choose Campus.", "Change the SSID to CollegeNet and click Save."], why: "One change in one place. Now watch the phones." },
      { t: "All phones are out", img: "14-gone", hi: [14, 468, 584, 94], show: W, do: ["Close the window and look at the lines."], why: "Both access points send the new name now. The phones still look for CampusNet and find nothing. That is the proof: one click reached all access points.",
        flow: [["WLC0", "Switch0", "CAPWAP", "The new name is CollegeNet.", "rep", dn("Settings: SSID CollegeNet"), [WM, A0]], ["Switch0", ["AP0", "AP1"], "CAPWAP", "New settings for you.", "rep", dn("Settings: SSID CollegeNet"), [WM, A0]]] },
      { t: "Back to the old name", img: "15-back", hi: [14, 414, 594, 144], show: B, do: ["Change the SSID back to CampusNet and save.", "Wait a moment, then save the file."], why: "The phones come back alone. This time they took different access points, but they notice no difference." }
    ],
    fix: [["The access point stays red", "It has no power. Use a switch with PoE such as the 3560-24PS, or put a power adapter into the access point."], ["The access point is not Online", "It does not know its controller. Check the field WLC Address in DHCP and the Management address."], ["The phone does not see the Wi-Fi", "Look at AP Groups: the Wi-Fi needs a tick there. Then compare the SSID letter by letter."], ["The phone has a line but no address", "It stands on Static. Click DHCP in Wireless0."]],
    quiz: ["The controller breaks down. What happens to the Wi-Fi in the school?", "Lightweight access points lose their boss. Depending on the settings the Wi-Fi stops, or known phones go on for a while. That is why big companies buy two controllers."],
    test: [
      { q: "Where do you type the Wi-Fi password with a WLC?", o: ["On every access point", "Once, in the controller", "In the switch"], a: 1, w: "The controller gives it to all access points." },
      { q: "Why was the access point red at first?", o: ["Wrong password", "No SSID", "No power from the 2960"], a: 2, w: "The 3560-24PS sends power through the cable." },
      { q: "How does the access point learn the address of the controller?", o: ["From DHCP", "From the phone", "You type it on the access point"], a: 0, w: "The field WLC Address in DHCP tells it." },
      { q: "What is the name of the talk between access point and controller?", o: ["HTTP", "CAPWAP", "FTP"], a: 1, w: "It carries settings, and sometimes the data too." },
      { q: "What happened when we changed the SSID?", o: ["Only one phone went out", "Nothing", "Both phones went out"], a: 2, w: "The change reached all access points at once." }
    ],
    ask: [
      ["What is the difference between an autonomous and a lightweight access point?", "An autonomous one has its own full configuration. A lightweight one gets software and settings from a controller through CAPWAP."],
      ["Which ports does CAPWAP use?", "UDP 5246 for control and UDP 5247 for data. The control traffic is always encrypted with DTLS."],
      ["What is split MAC?", "The work is shared. The access point does the fast things such as beacons and encryption in the air. The controller does login, roaming and management."],
      ["Central switching or local switching, what is the difference?", "With central switching all data goes through the tunnel to the controller. With local switching, on Cisco called FlexConnect, the access point puts it directly on the switch."],
      ["How can an access point find its controller?", "With DHCP option 43, with the DNS name CISCO-CAPWAP-CONTROLLER, with a broadcast in the same subnet, or with an address it remembers."],
      ["What is roaming?", "A phone moves from one access point to another without losing the connection. A controller makes it fast, because it knows the keys already."]
    ],
    hi: {
      title: "Wireless LAN Controller", goal: "कई access point एक जगह से चलाएँ: Wi-Fi की सेटिंग एक बार लिखें, और सबको पता चल जाए।",
      example: "मुख्य दफ़्तर एक मेन्यू लिखकर सब दुकानों को भेज देता है। कोई दुकान-दुकान नहीं घूमता।", need: "एक WLC, एक 3560-24PS switch, दो lightweight access point, एक server, दो smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "घर पर एक Wi-Fi डिब्बा काफ़ी है। पर स्कूल, होटल या अस्पताल को सौ access point चाहिए। अब पासवर्ड बदलना है। क्या आप सौ web page खोलकर उसे सौ बार लिखेंगे? एक छोटी ग़लती, और एक पूरी मंज़िल का Wi-Fi बंद।", w: ["1 डिब्बा: आसान", "100 डिब्बे: बहुत काम"] },
        { t: "एक मुख्य दफ़्तर", say: "दुकानों की एक कंपनी सोचिए। मुख्य दफ़्तर एक मेन्यू लिखता है। सब दुकानों को वह एक साथ मिलता है। दाम बदले, तो एक व्यक्ति एक बार बदलता है। Wireless LAN controller, access point के लिए ऐसा ही मुख्य दफ़्तर है।", w: ["मुख्य दफ़्तर", "दुकान", "दुकान", "दुकान"] },
        { t: "हल्के access point", say: "Access point दो तरह के होते हैं। एक ख़ुद सोचता है, जैसे घर का डिब्बा। दूसरे को lightweight कहते हैं। Controller के बिना वह लगभग कुछ नहीं कर सकता। वह सिर्फ़ भेजता और पाता है, और सोचने का काम controller करता है।", w: ["अकेला: हर डिब्बे की अपनी सेटिंग", "Lightweight: controller सोचता है"] },
        { t: "वह अपना boss कैसे ढूँढता है?", say: "नया access point जागता है और कुछ नहीं जानता। पहले वह पता माँगता है, हर डिवाइस की तरह। जवाब में एक दूसरा पता भी है: यह रहा तुम्हारा controller। फिर access point controller को बुलाता है और सेटिंग पाता है। इस बातचीत को CAPWAP कहते हैं।", w: ["मेरा पता, प्लीज़?", "यह लो, और boss 192.168.1.5 है"] },
        { t: "केबल से बिजली", say: "Access point छत पर लगे होते हैं, और वहाँ बिजली का सॉकेट नहीं होता। इसलिए बिजली नेटवर्क केबल से ही आती है। इसे PoE कहते हैं। Switch में यह ताक़त होनी चाहिए। हम देखेंगे कि जिस switch में नहीं है, उसके साथ क्या होता है।", w: ["Data", "बिजली"] },
        { t: "हमारी योजना", say: "हम access point को बिजली और पता देते हैं। फिर controller में एक Wi-Fi बनाते हैं, और दोनों access point उसे भेजते हैं। आख़िर में हम नाम एक बार बदलते हैं और देखते हैं कि फ़ोन क्या करते हैं।", w: ["PoE वाला switch", "DHCP controller बताता है", "दोनों के लिए एक Wi-Fi", "एक बार बदलें"] }
      ],
      steps: [
        { t: "Access point में बिजली नहीं है", do: ["एक WLC-PT, दो LAP-PT, एक server, दो smartphone और एक 2960 switch रखें।", "सबको straight-through केबल से जोड़ें।"], why: "Access point पर निशान लाल रहते हैं। वे बंद हैं। 2960 सिर्फ़ data भेजता है, बिजली नहीं।" },
        { t: "बिजली देने वाला switch", do: ["2960 मिटाएँ और 3560-24PS रखें।", "WLC को Gig0/1 से, server को Fa0/1 से, access point को Fa0/2 और Fa0/3 से जोड़ें।"], why: "अब access point के निशान हरे हो जाते हैं। 24PS में P का मतलब PoE है, यानी नेटवर्क केबल से बिजली।" },
        { t: "Server का पता", do: ["Server0: 192.168.1.10"], why: "बाक़ी सब पते यही server बाँटेगा।" },
        { t: "DHCP जो controller बताता है", do: ["Services, फिर DHCP खोलें और On पर क्लिक करें।", "Start IP Address: 192.168.1.100, Maximum Number of Users: 50।", "WLC Address: 192.168.1.5, फिर Save।"], why: "असली बात आख़िरी ख़ाने में है। उससे हर access point जान जाता है कि उसका controller कहाँ है। असली server पर यह DHCP option 43 है।", say: ["मैं नया हूँ। मेरा पता, प्लीज़?", "यह लो। तुम्हारा controller 192.168.1.5 है।"] },
        { t: "Controller का पता", do: ["WLC पर क्लिक करें, Config खोलें और Management पर क्लिक करें।", "पता: 192.168.1.5, mask 255.255.255.0"], why: "यह ठीक वही पता होना चाहिए जो हमने DHCP में लिखा।" },
        { t: "एक Wi-Fi बनाएँ", do: ["Wireless LANs, फिर New पर क्लिक करें।", "Name: Campus, SSID: CampusNet", "WPA2-PSK, Pass Phrase: campus123, फिर Save।"], why: "Name सिर्फ़ आपके लिए है, SSID वह है जो फ़ोन को दिखता है। हम इसे एक बार लिखते हैं, चाहे कितने भी access point हों। पासवर्ड सिर्फ़ अभ्यास के लिए है।" },
        { t: "दोनों access point आ गए", do: ["AP Groups पर क्लिक करें और नीचे जाएँ।"], why: "दो बार Online। Access point ने अपना controller ख़ुद ढूँढा। उन पर किसी ने कुछ नहीं लिखा।", say: ["Controller, मैं आ गया।", "यह controller के लिए है।", "स्वागत है। CampusNet भेजो।", "तुम्हारी सेटिंग।"] },
        { t: "फ़ोन जुड़ता है", do: ["Smartphone0 पर क्लिक करें, Config खोलें और Wireless0 पर क्लिक करें।", "SSID: CampusNet, WPA2-PSK, campus123, AES"], why: "लाइन तुरंत दिखती है। पर पता अभी ख़ाली है, क्योंकि यह फ़ोन Static पर है।" },
        { t: "पहला पता", do: ["दूसरा फ़ोन भी इसी तरह सेट करें।", "DHCP पर क्लिक करें।"], why: "Smartphone1 को server से 192.168.1.102 मिलता है। अगली तस्वीरों में दोनों फ़ोन की जगह बदली हुई है। इससे कुछ फ़र्क़ नहीं पड़ता।" },
        { t: "दूसरा पता", do: ["Smartphone0 पर भी DHCP पर क्लिक करें।"], why: "उसे 192.168.1.104 मिलता है। Access point ने भी इसी क़तार से पते लिए, इसलिए बीच के नंबर छूटे हैं।" },
        { t: "फ़ोन आपस में बात करते हैं", do: ["Smartphone1 से Smartphone0 को ping करें।"], why: "चार जवाब। हमने Local switching चुना, इसलिए संदेशों को controller से होकर नहीं जाना पड़ता।", say: ["क्या आप वहाँ हैं?", "हवा से आप तक।", "हाँ, मैं यहाँ हूँ।", "आपका जवाब।"] },
        { t: "लाइनें देखें", do: ["विंडो बंद करें और नेटवर्क देखें।"], why: "दोनों फ़ोन अभी एक ही access point पर हैं। फ़ोन ख़ुद चुनता है। नाम हर जगह एक है, इसलिए फ़र्क़ नहीं पड़ता कि वह किसे चुने।" },
        { t: "नाम एक बार बदलें", do: ["Controller में Wireless LANs खोलें और Campus चुनें।", "SSID को CollegeNet करें और Save पर क्लिक करें।"], why: "एक जगह एक बदलाव। अब फ़ोन देखें।" },
        { t: "सब फ़ोन बाहर हैं", do: ["विंडो बंद करें और लाइनें देखें।"], why: "दोनों access point अब नया नाम भेजते हैं। फ़ोन अब भी CampusNet ढूँढते हैं और कुछ नहीं पाते। यही सबूत है: एक क्लिक सब access point तक पहुँचा।", say: ["नया नाम CollegeNet है।", "आपके लिए नई सेटिंग।"] },
        { t: "पुराना नाम वापस", do: ["SSID फिर CampusNet करें और सेव करें।", "थोड़ा रुकें, फिर फ़ाइल सेव करें।"], why: "फ़ोन ख़ुद लौट आते हैं। इस बार उन्होंने अलग-अलग access point चुने, पर उन्हें कोई फ़र्क़ पता नहीं चलता।" }
      ],
      fix: [["Access point लाल रहता है", "उसे बिजली नहीं मिलती। 3560-24PS जैसा PoE switch लें, या access point में power adapter लगाएँ।"], ["Access point Online नहीं है", "उसे अपना controller नहीं पता। DHCP में WLC Address और Management का पता देखें।"], ["फ़ोन को Wi-Fi नहीं दिखता", "AP Groups देखें: वहाँ Wi-Fi पर टिक चाहिए। फिर SSID का हर अक्षर मिलाएँ।"], ["फ़ोन की लाइन है, पर पता नहीं", "वह Static पर है। Wireless0 में DHCP पर क्लिक करें।"]],
      quiz: ["Controller ख़राब हो गया। स्कूल के Wi-Fi का क्या होगा?", "Lightweight access point का boss चला गया। सेटिंग के हिसाब से Wi-Fi रुक जाता है, या जुड़े हुए फ़ोन कुछ देर चलते रहते हैं। इसीलिए बड़ी कंपनियाँ दो controller रखती हैं।"],
      test: [
        { q: "WLC के साथ Wi-Fi का पासवर्ड कहाँ लिखते हैं?", o: ["हर access point पर", "एक बार, controller में", "Switch में"], w: "Controller उसे सब access point को देता है।" },
        { q: "शुरू में access point लाल क्यों था?", o: ["ग़लत पासवर्ड", "SSID नहीं था", "2960 से बिजली नहीं मिली"], w: "3560-24PS केबल से बिजली भेजता है।" },
        { q: "Access point को controller का पता कैसे मिलता है?", o: ["DHCP से", "फ़ोन से", "आप access point पर लिखते हैं"], w: "DHCP का WLC Address ख़ाना उसे बताता है।" },
        { q: "Access point और controller की बातचीत को क्या कहते हैं?", o: ["HTTP", "CAPWAP", "FTP"], w: "वह सेटिंग ले जाती है, और कभी-कभी data भी।" },
        { q: "SSID बदलने पर क्या हुआ?", o: ["सिर्फ़ एक फ़ोन बाहर गया", "कुछ नहीं", "दोनों फ़ोन बाहर गए"], w: "बदलाव एक साथ सब access point तक पहुँचा।" }
      ],
      ask: [
        ["Autonomous और lightweight access point में क्या फ़र्क़ है?", "Autonomous की अपनी पूरी configuration होती है। Lightweight को software और सेटिंग CAPWAP से controller देता है।"],
        ["CAPWAP कौन-से पोर्ट लेता है?", "Control के लिए UDP 5246 और data के लिए UDP 5247। Control traffic हमेशा DTLS से encrypt होता है।"],
        ["Split MAC क्या है?", "काम बँटा होता है। Access point तेज़ काम करता है, जैसे beacon और हवा में encryption। Controller लॉगिन, roaming और management करता है।"],
        ["Central switching और local switching में क्या फ़र्क़ है?", "Central में सारा data tunnel से controller तक जाता है। Local में, जिसे Cisco FlexConnect कहता है, access point उसे सीधे switch पर डालता है।"],
        ["Access point अपना controller कैसे ढूँढ सकता है?", "DHCP option 43 से, DNS नाम CISCO-CAPWAP-CONTROLLER से, उसी subnet में broadcast से, या याद रखे हुए पते से।"],
        ["Roaming क्या है?", "फ़ोन कनेक्शन टूटे बिना एक access point से दूसरे पर जाता है। Controller इसे तेज़ बनाता है, क्योंकि key उसे पहले से पता है।"]
      ]
    },
    bn: {
      title: "Wireless LAN Controller", goal: "অনেক access point এক জায়গা থেকে চালান: Wi-Fi-এর সেটিং একবার লিখুন, সবাই জেনে যাবে।",
      example: "প্রধান অফিস একটি মেনু লিখে সব দোকানে পাঠায়। কেউ দোকানে দোকানে ঘোরে না।", need: "একটি WLC, একটি 3560-24PS switch, দুটি lightweight access point, একটি server, দুটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "বাড়িতে একটি Wi-Fi বাক্সই যথেষ্ট। কিন্তু স্কুল, হোটেল বা হাসপাতালে একশো access point লাগে। এখন পাসওয়ার্ড বদলাতে হবে। আপনি কি একশোটি web page খুলে একশোবার লিখবেন? একটি ছোট ভুল, আর একটি তলায় Wi-Fi নেই।", w: ["1টি বাক্স: সহজ", "100টি বাক্স: অনেক কাজ"] },
        { t: "একটি প্রধান অফিস", say: "অনেক দোকানের একটি কোম্পানি ভাবুন। প্রধান অফিস একটি মেনু লেখে। সব দোকান একসঙ্গে তা পায়। দাম বদলালে একজন একবার বদলায়। Wireless LAN controller হলো access point-দের এমনই প্রধান অফিস।", w: ["প্রধান অফিস", "দোকান", "দোকান", "দোকান"] },
        { t: "হালকা access point", say: "Access point দুই রকম। এক রকম নিজে ভাবে, যেমন বাড়ির বাক্স। অন্যটিকে বলে lightweight। Controller ছাড়া সেটি প্রায় কিছুই পারে না। সে শুধু পাঠায় আর নেয়, ভাবার কাজ করে controller।", w: ["একা: প্রতিটি বাক্সে সেটিং", "Lightweight: controller ভাবে"] },
        { t: "সে তার boss-কে কীভাবে খোঁজে?", say: "নতুন access point জেগে ওঠে আর কিছুই জানে না। আগে সে ঠিকানা চায়, সব ডিভাইসের মতো। উত্তরে আরেকটি ঠিকানা থাকে: এই হলো তোমার controller। তারপর access point controller-কে ডাকে আর সেটিং পায়। এই কথাবার্তাকে বলে CAPWAP।", w: ["আমার ঠিকানা দিন", "এই নাও, তোমার boss 192.168.1.5"] },
        { t: "কেবল দিয়ে বিদ্যুৎ", say: "Access point ছাদে ঝোলে, সেখানে বিদ্যুতের সকেট নেই। তাই বিদ্যুৎ আসে নেটওয়ার্ক কেবল দিয়েই। একে বলে PoE। Switch-এর সেই ক্ষমতা থাকতে হবে। যে switch পারে না, তার সঙ্গে কী হয় আমরা দেখব।", w: ["Data", "বিদ্যুৎ"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা access point-দের বিদ্যুৎ আর ঠিকানা দিই। তারপর controller-এ একটি Wi-Fi বানাই, আর দুটি access point-ই তা পাঠায়। শেষে নামটি একবার বদলে দেখি ফোনগুলি কী করে।", w: ["PoE সহ switch", "DHCP controller চেনায়", "দুটির জন্য একটি Wi-Fi", "একবার বদলান"] }
      ],
      steps: [
        { t: "Access point-এ বিদ্যুৎ নেই", do: ["একটি WLC-PT, দুটি LAP-PT, একটি server, দুটি smartphone আর একটি 2960 switch রাখুন।", "সবগুলি straight-through কেবল দিয়ে জুড়ুন।"], why: "Access point-এর চিহ্নগুলি লাল থাকে। সেগুলি বন্ধ। 2960 শুধু data পাঠায়, বিদ্যুৎ নয়।" },
        { t: "যে switch বিদ্যুৎ দেয়", do: ["2960 মুছে একটি 3560-24PS রাখুন।", "WLC Gig0/1-এ, server Fa0/1-এ, access point দুটি Fa0/2 আর Fa0/3-এ জুড়ুন।"], why: "এবার access point-এর চিহ্ন সবুজ হয়। 24PS-এর P মানে PoE, অর্থাৎ নেটওয়ার্ক কেবল দিয়ে বিদ্যুৎ।" },
        { t: "Server-এর ঠিকানা", do: ["Server0: 192.168.1.10"], why: "বাকি সব ঠিকানা এই server-ই দেবে।" },
        { t: "যে DHCP controller চেনায়", do: ["Services, তারপর DHCP খুলে On-এ ক্লিক করুন।", "Start IP Address: 192.168.1.100, Maximum Number of Users: 50।", "WLC Address: 192.168.1.5, তারপর Save।"], why: "আসল কৌশল শেষ ঘরটিতে। তা থেকে প্রতিটি access point জানে তার controller কোথায়। আসল server-এ এটি DHCP option 43।", say: ["আমি নতুন। আমার ঠিকানা দিন।", "এই নাও। তোমার controller 192.168.1.5।"] },
        { t: "Controller-এর ঠিকানা", do: ["WLC-তে ক্লিক করুন, Config খুলুন আর Management-এ ক্লিক করুন।", "ঠিকানা: 192.168.1.5, mask 255.255.255.0"], why: "DHCP-তে যে ঠিকানা লিখেছি, এটি হুবহু তাই হতে হবে।" },
        { t: "একটি Wi-Fi বানান", do: ["Wireless LANs, তারপর New-তে ক্লিক করুন।", "Name: Campus, SSID: CampusNet", "WPA2-PSK, Pass Phrase: campus123, তারপর Save।"], why: "Name শুধু আপনার জন্য, SSID হলো ফোন যা দেখে। যতগুলি access point-ই থাক, আমরা এটি একবারই লিখি। পাসওয়ার্ডটি শুধু অভ্যাসের জন্য।" },
        { t: "দুটি access point হাজির", do: ["AP Groups-এ ক্লিক করে নিচে যান।"], why: "দুবার Online। Access point নিজেরাই তাদের controller খুঁজে পেয়েছে। তাদের উপর কেউ কিছু লেখেনি।", say: ["Controller, আমি এসেছি।", "এটি controller-এর জন্য।", "স্বাগতম। CampusNet পাঠাও।", "তোমার সেটিং।"] },
        { t: "ফোন জোড়ে", do: ["Smartphone0-তে ক্লিক করুন, Config খুলুন আর Wireless0-তে ক্লিক করুন।", "SSID: CampusNet, WPA2-PSK, campus123, AES"], why: "সঙ্গে সঙ্গে একটি লাইন আসে। কিন্তু ঠিকানা এখনও ফাঁকা, কারণ এই ফোনটি Static-এ আছে।" },
        { t: "প্রথম ঠিকানা", do: ["অন্য ফোনটিও একইভাবে সেট করুন।", "DHCP-তে ক্লিক করুন।"], why: "Smartphone1 server থেকে পায় 192.168.1.102। পরের ছবিগুলিতে ফোন দুটির জায়গা অদলবদল হয়েছে। তাতে কিছু বদলায় না।" },
        { t: "দ্বিতীয় ঠিকানা", do: ["Smartphone0-তেও DHCP-তে ক্লিক করুন।"], why: "সে পায় 192.168.1.104। Access point-রাও এই সারি থেকেই ঠিকানা নিয়েছে, তাই মাঝের নম্বর বাদ গেছে।" },
        { t: "ফোন দুটি কথা বলে", do: ["Smartphone1 থেকে Smartphone0-কে ping করুন।"], why: "চারটি উত্তর। আমরা Local switching বেছেছি, তাই বার্তাকে controller হয়ে যেতে হয় না।", say: ["আপনি কি আছেন?", "হাওয়া দিয়ে আপনার কাছে।", "হ্যাঁ, আমি আছি।", "আপনার উত্তর।"] },
        { t: "লাইনগুলি দেখুন", do: ["উইন্ডোগুলি বন্ধ করে নেটওয়ার্ক দেখুন।"], why: "দুটি ফোনই এখন একই access point-এ। ফোন নিজেই বেছে নেয়। নাম সব জায়গায় এক, তাই কোনটি নিল তাতে কিছু আসে যায় না।" },
        { t: "নাম একবার বদলান", do: ["Controller-এ Wireless LANs খুলে Campus বাছুন।", "SSID বদলে CollegeNet করুন আর Save-এ ক্লিক করুন।"], why: "এক জায়গায় একটি বদল। এবার ফোনগুলি দেখুন।" },
        { t: "সব ফোন বাইরে", do: ["উইন্ডো বন্ধ করে লাইনগুলি দেখুন।"], why: "দুটি access point-ই এখন নতুন নাম পাঠায়। ফোনগুলি এখনও CampusNet খোঁজে আর কিছু পায় না। এটাই প্রমাণ: একটি ক্লিক সব access point-এ পৌঁছেছে।", say: ["নতুন নাম CollegeNet।", "আপনাদের জন্য নতুন সেটিং।"] },
        { t: "পুরোনো নাম ফেরান", do: ["SSID আবার CampusNet করুন আর সেভ করুন।", "একটু অপেক্ষা করুন, তারপর ফাইলটি সেভ করুন।"], why: "ফোনগুলি নিজেরাই ফিরে আসে। এবার তারা আলাদা access point বেছেছে, কিন্তু কোনো তফাত টের পায় না।" }
      ],
      fix: [["Access point লাল থাকে", "তাতে বিদ্যুৎ নেই। 3560-24PS-এর মতো PoE switch নিন, বা access point-এ power adapter লাগান।"], ["Access point Online নয়", "সে তার controller চেনে না। DHCP-তে WLC Address আর Management-এর ঠিকানা দেখুন।"], ["ফোন Wi-Fi দেখে না", "AP Groups দেখুন: সেখানে Wi-Fi-তে টিক চাই। তারপর SSID-র প্রতিটি অক্ষর মেলান।"], ["ফোনে লাইন আছে, কিন্তু ঠিকানা নেই", "সেটি Static-এ আছে। Wireless0-তে DHCP-তে ক্লিক করুন।"]],
      quiz: ["Controller খারাপ হয়ে গেল। স্কুলের Wi-Fi-এর কী হবে?", "Lightweight access point তার boss-কে হারায়। সেটিং অনুযায়ী Wi-Fi থেমে যায়, বা জোড়া থাকা ফোনগুলি কিছুক্ষণ চলে। তাই বড় কোম্পানি দুটি controller কেনে।"],
      test: [
        { q: "WLC থাকলে Wi-Fi-এর পাসওয়ার্ড কোথায় লেখেন?", o: ["প্রতিটি access point-এ", "একবার, controller-এ", "Switch-এ"], w: "Controller তা সব access point-কে দেয়।" },
        { q: "শুরুতে access point লাল ছিল কেন?", o: ["ভুল পাসওয়ার্ড", "SSID ছিল না", "2960 থেকে বিদ্যুৎ আসেনি"], w: "3560-24PS কেবল দিয়ে বিদ্যুৎ পাঠায়।" },
        { q: "Access point controller-এর ঠিকানা কোথায় পায়?", o: ["DHCP থেকে", "ফোন থেকে", "আপনি access point-এ লেখেন"], w: "DHCP-র WLC Address ঘরটি তাকে জানায়।" },
        { q: "Access point আর controller-এর কথাবার্তার নাম কী?", o: ["HTTP", "CAPWAP", "FTP"], w: "এটি সেটিং বয়ে নেয়, কখনও কখনও data-ও।" },
        { q: "SSID বদলালে কী হলো?", o: ["শুধু একটি ফোন বাইরে গেল", "কিছুই না", "দুটি ফোনই বাইরে গেল"], w: "বদলটি একসঙ্গে সব access point-এ পৌঁছেছে।" }
      ],
      ask: [
        ["Autonomous আর lightweight access point-এর তফাত কী?", "Autonomous-এর নিজের পুরো configuration থাকে। Lightweight software আর সেটিং পায় CAPWAP দিয়ে controller-এর কাছ থেকে।"],
        ["CAPWAP কোন পোর্ট নেয়?", "Control-এর জন্য UDP 5246 আর data-র জন্য UDP 5247। Control traffic সবসময় DTLS দিয়ে encrypt করা।"],
        ["Split MAC কী?", "কাজ ভাগ করা থাকে। Access point দ্রুত কাজগুলি করে, যেমন beacon আর হাওয়ায় encryption। Controller করে লগইন, roaming আর management।"],
        ["Central switching আর local switching-এর তফাত কী?", "Central-এ সব data tunnel দিয়ে controller-এ যায়। Local-এ, যাকে Cisco বলে FlexConnect, access point তা সরাসরি switch-এ দেয়।"],
        ["Access point কীভাবে controller খুঁজে পায়?", "DHCP option 43 দিয়ে, DNS নাম CISCO-CAPWAP-CONTROLLER দিয়ে, একই subnet-এ broadcast দিয়ে, বা মনে রাখা ঠিকানা দিয়ে।"],
        ["Roaming কী?", "ফোন সংযোগ না হারিয়ে এক access point থেকে আরেকটিতে যায়। Controller এটিকে দ্রুত করে, কারণ সে key আগে থেকেই জানে।"]
      ]
    }
  };
}
