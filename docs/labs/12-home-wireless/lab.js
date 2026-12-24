{
  const D = ["Router", "PC0", "Phone", "Tablet"], WAVES = ["air1", "air2"], P = "Phone.ip", T = "Tablet.ip", FULL = [...D, ...WAVES, "link", P, T, "PC0.ip", "Router.ip"];
  window.LAB = {
    title: "Home wireless network",
    goal: "Set up Wi-Fi at home with a name and a password, and join a phone, a tablet and a PC.",
    example: "Wi-Fi without a password is like a house with an open door. Anyone on the street can walk in.",
    need: "One Home Router, one smartphone, one tablet, one PC and one straight-through cable",
    file: "12-home-wireless.pkt", audio: true, z: .8,
    nodes: {
      Router: { x: 300, y: 104, kind: "router", ip: "192.168.0.1" },
      PC0: { x: 130, y: 186, ip: "192.168.0.102", mac: "00E0.8F16.B99C" }, Phone: { x: 610, y: 122, kind: "phone", ip: "192.168.0.100", mac: "0002.4AD2.4E35" }, Tablet: { x: 450, y: 186, kind: "tablet", ip: "192.168.0.101", mac: "00E0.B0A0.DD07", now: { 9: "169.254.221.7" } }
    },
    links: [["Router", "Phone", "air1"], ["Router", "Tablet", "air2"], ["PC0", "Router"]],
    idea: [
      { t: "Why do we need this?", say: "At home you walk around with your phone. You cannot pull a cable behind you. Wi-Fi sends the messages through the air, so you are free to move.", w: ["No cable", "Free to move"],
        draw: [{ k: "router", x: 320, y: 230, t: "Router", at: .2 }, { k: "wifi", x: 320, y: 165, z: 1.3, at: 1 }, { k: "phone", x: 110, y: 200, t: "", at: 1.5 }, { k: "phone", x: 530, y: 200, t: "", at: 2 }, { k: "text", x: 110, y: 310, t: 0, at: 4 }, { k: "text", x: 530, y: 310, t: 1, at: 7 }] },
      { t: "An open door", say: "The air has no walls. Your Wi-Fi also reaches the street and the neighbours. Without a password it is like a house with an open door: anyone can come in. So we need a lock.", w: ["Your house", "A stranger", "The door is open!"],
        draw: [{ k: "house", x: 150, y: 200, t: 0, at: .2 }, { k: "wifi", x: 150, y: 110, z: 1.2, at: 1 }, { k: "phone", x: 500, y: 200, t: 1, at: 3 }, { k: "go", icon: "letter", x: 440, y: 200, x2: 230, y2: 200, at: 6 }, { k: "say", x: 440, y: 95, t: 2, at: 7.5 }] },
      { t: "Name and password", say: "Every Wi-Fi has a name. It is called the SSID. You see it in the list on your phone. The lock is called WPA2. Only a person with the password can join, and the messages in the air are encrypted.", w: ["SSID: the name", "WPA2: the lock", "Password: the key"],
        draw: [{ k: "row", y: 110, t: 0, at: 1.5 }, { k: "row", y: 200, t: 1, at: 6 }, { k: "row", y: 290, t: 2, at: 8 }] },
      { t: "Addresses by themselves", say: "Nobody types an IP address on a phone. The home router does this work. When a device joins, the router gives it a free address. This service is called DHCP.", w: ["Please give me an address", "Take 192.168.0.100"],
        draw: [{ k: "line", x: 150, y: 230, x2: 470, y2: 230, at: .4 }, { k: "phone", x: 110, y: 230, t: "", at: .2 }, { k: "router", x: 530, y: 230, t: "Router", at: .3 }, { k: "say", x: 180, y: 120, t: 0, at: 3.5, end: 7 }, { k: "go", icon: "letter", x: 170, y: 215, x2: 430, y2: 215, at: 4.5 }, { k: "say", x: 460, y: 140, t: 1, at: 7.5 }, { k: "go", icon: "letter", x: 430, y: 215, x2: 170, y2: 215, at: 8.5 }] },
      { t: "One box, many jobs", say: "The box at your home is really several devices in one. It is a router, a switch with cable ports, a Wi-Fi point, and it gives out addresses.", w: ["Router", "Switch for cables", "Wi-Fi point", "Gives addresses"],
        draw: [{ k: "row", y: 85, t: 0, at: 2.5 }, { k: "row", y: 162, t: 1, at: 3.5 }, { k: "row", y: 239, t: 2, at: 5 }, { k: "row", y: 316, t: 3, at: 6 }] },
      { t: "Our plan", say: "We look at the open Wi-Fi, lock it, and then let in only our own devices.", w: ["Place the devices", "Give a name and a password", "Join the phone and the tablet", "Add a PC with a cable and ping"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Find the home router", img: "01-list", hi: [451, 618, 40, 41], show: [], do: ["Click Network Devices, then Wireless Devices.", "Click Home Router and place it at the top."], why: "This is the same kind of box that most people have at home." },
      { t: "Place the devices", img: "02-open", hi: [20, 190, 350, 305], show: [...D, ...WAVES], do: ["Click End Devices.", "Place a PC, a Smart Phone and a Tablet.", "Look at the lines on the picture."], why: "The phone and the tablet joined by themselves. Nobody asked for a password. This Wi-Fi is open to everyone." },
      { t: "Look at the router page", img: "03-gui", hi: [266, 478, 694, 194], show: [...D, ...WAVES, "Router.ip"], do: ["Click the router and open the GUI tab.", "Look at Network Setup."], why: "It looks like the page of a real home router. Its address is 192.168.0.1. DHCP is on, and it gives out addresses from 100 to 149." },
      { t: "See the open door", img: "04-default", hi: [429, 124, 674, 104], show: [...D, ...WAVES, "Router.ip"], do: ["Open the Config tab.", "Click Wireless 2.4G on the left."], why: "The name is Default and the lock is Disabled. The phone also looks for a network with the name Default, so it joined." },
      { t: "Lock the first door", img: "05-lock-24", hi: [429, 124, 674, 122], show: [...D, ...WAVES, "Router.ip"], do: ["SSID: HomeNet", "Choose WPA2-PSK.", "PSK Pass Phrase: homewifi1"], why: "WPA2-PSK means a lock with one password for the whole family. This password is only for practice. At home, use a long one that nobody can guess." },
      { t: "Still connected?", img: "06-still", hi: [165, 238, 165, 192], show: [...D, ...WAVES, "Router.ip"], do: ["Close the window and look at the lines.", "The devices are still connected. Why?"], why: "This router has three radios: one for 2.4G and two for 5G. We locked one door, but two doors are still open." },
      { t: "Lock the other two doors", img: "07-lock-5g", hi: [263, 229, 144, 38], show: [...D, "Router.ip"], do: ["Open the Config tab again.", "Do the same on Wireless 5G(1).", "Do the same on Wireless 5G(2)."], why: "We use the same name and password on all three. A device then takes the best one by itself." },
      { t: "Everyone is out", img: "08-gone", hi: [140, 192, 230, 300], show: [...D, "Router.ip"], do: ["Close the window and look again."], why: "The lines are gone. Nobody can join without the password now, and that includes our own devices." },
      { t: "Join the phone", img: "09-phone", hi: [563, 227, 512, 88], show: [...D, "air1", P, "Router.ip"], do: ["Click the smartphone, open Config and click Wireless0.", "SSID: HomeNet", "Choose WPA2-PSK and type homewifi1"], why: "The name and the password are the same on both sides, so the line comes back. The phone has its address 192.168.0.100 from the router." },
      { t: "Try a wrong password", img: "10-wrong", hi: [569, 249, 492, 252], show: [...D, "air1", P, T, "Router.ip"], do: ["Click the tablet, open Config and click Wireless0.", "SSID: HomeNet, and choose WPA2-PSK.", "Type homewifi9, which is wrong."], why: "There is no line, and the address starts with 169.254. This is an emergency address. It means: I could not reach the router." },
      { t: "Correct the password", img: "11-right", hi: [569, 249, 492, 252], show: [...D, ...WAVES, P, T, "Router.ip"], do: ["Change the password to homewifi1 and press Tab."], why: "The tablet joins at once and gets the address 192.168.0.101." },
      { t: "Connect the PC with a cable", img: "12-cable", hi: [203, 245, 152, 23], show: [...D, ...WAVES, "link", P, T, "Router.ip"], wait: [["PC0", "Router"]], do: ["Take the straight-through cable.", "Click PC0 and choose FastEthernet0.", "Click the router and choose GigabitEthernet 1."], why: "The port called Internet is only for the cable of your internet company. Your own devices go into the ports 1 to 4." },
      { t: "Too early", img: "13-pc-wait", hi: [415, 171, 654, 52], show: [...D, ...WAVES, "link", P, T, "Router.ip"], wait: [["PC0", "Router"]], do: ["Open PC0, Desktop, IP Configuration.", "Click DHCP."], why: "If you do it too fast, you see DHCP failed. The mark at the router is still orange, so the message could not get through." },
      { t: "Ask again", img: "14-pc-ip", hi: [415, 171, 654, 106], show: FULL, do: ["Wait until both marks are green.", "Click Static, then DHCP again."], why: "DHCP request successful. The router gave the address, the mask and the gateway. You typed nothing." },
      { t: "Ping the phone and the tablet", img: "15-ping", hi: [415, 153, 410, 386], show: FULL, do: ["Open the Command Prompt on PC0.", "Type the commands."], cmd: "ping 192.168.0.100\nping 192.168.0.101", why: "Cable and Wi-Fi are one network. The answers take about 10 milliseconds. Over a cable alone they take less than 1.",
        flow: [["PC0", "Router", "ICMP", "Phone, are you there?", "req", ["PC0", "Phone"]], ["Router", "Phone", "ICMP", "I send it through the air.", "req", ["PC0", "Phone"]], ["Phone", "Router", "ICMP", "Yes, I am here.", "rep", ["Phone", "PC0"]], ["Router", "PC0", "ICMP", "Here is the answer.", "rep", ["Phone", "PC0"]]] }
    ],
    fix: [["The phone does not join", "Compare the name and the password letter by letter. HomeNet and homenet are two different names."], ["The address starts with 169.254", "The device could not reach DHCP. Check the password or the cable, wait for green, and ask again."], ["The phone joins a Wi-Fi that you did not lock", "Look at all radios of the router: 2.4G, 5G(1) and 5G(2). Also check that the guest networks are off or locked."]],
    quiz: ["A friend visits and wants Wi-Fi. You do not want to tell your password. What can you do?", "Use the guest network of the router. Give it another name and another password. The router can keep guests away from your own devices."],
    test: [
      { q: "What is an SSID?", o: ["The password", "The name of the Wi-Fi", "The address of the router"], a: 1, w: "It is the name you see in the list on your phone." },
      { q: "What does WPA2 do?", o: ["It locks the Wi-Fi and encrypts messages", "It makes the Wi-Fi faster", "It gives addresses"], a: 0, w: "Without the password nobody can join or read the messages." },
      { q: "Who gives the phone its IP address?", o: ["You type it", "The phone company", "DHCP on the router"], a: 2, w: "The router gives a free address to each device that joins." },
      { q: "An address starts with 169.254. What does it mean?", o: ["All is fine", "The device could not reach DHCP", "The Wi-Fi is fast"], a: 1, w: "The device chose an emergency address, because no router answered." },
      { q: "Why were the devices still connected after the first lock?", o: ["The 5G radios were still open", "The password was wrong", "The PC was off"], a: 0, w: "Each radio has its own name and its own lock." }
    ],
    ask: [
      ["What is the difference between 2.4 GHz and 5 GHz?", "2.4 GHz reaches farther and passes walls better, but it is slower and crowded. 5 GHz is faster, but its range is shorter."],
      ["What is the difference between WEP, WPA and WPA2?", "WEP is old and easy to break. WPA was a quick repair. WPA2 uses AES and is much stronger. WPA3 is newer and better still."],
      ["What does PSK mean?", "Pre-Shared Key. Everyone uses the same password. Companies often use WPA2-Enterprise, where each person has an own account."],
      ["What is an APIPA address?", "An address from 169.254.0.0/16 that a device chooses by itself when no DHCP server answers."],
      ["How do you make a home Wi-Fi safer?", "Use WPA2 or WPA3 with a long password, change the router's admin password, update the router, turn off WPS and use a guest network for visitors."]
    ],
    hi: {
      title: "घर का वायरलेस नेटवर्क", goal: "घर पर नाम और पासवर्ड वाला Wi-Fi लगाएँ, और फ़ोन, टैबलेट और PC को जोड़ें।",
      example: "बिना पासवर्ड का Wi-Fi खुले दरवाज़े वाले घर जैसा है। गली से कोई भी अंदर आ सकता है।", need: "एक Home Router, एक smartphone, एक tablet, एक PC और एक straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "घर में आप फ़ोन लेकर घूमते हैं। पीछे केबल खींचते हुए नहीं चल सकते। Wi-Fi संदेश हवा से भेजता है, इसलिए आप आज़ादी से घूम सकते हैं।", w: ["केबल नहीं", "घूमने की आज़ादी"] },
        { t: "खुला दरवाज़ा", say: "हवा में दीवारें नहीं होतीं। आपका Wi-Fi गली और पड़ोसियों तक भी पहुँचता है। पासवर्ड के बिना यह खुले दरवाज़े वाले घर जैसा है: कोई भी अंदर आ सकता है। इसलिए ताला चाहिए।", w: ["आपका घर", "अजनबी", "दरवाज़ा खुला है!"] },
        { t: "नाम और पासवर्ड", say: "हर Wi-Fi का एक नाम होता है। इसे SSID कहते हैं। यह फ़ोन की सूची में दिखता है। ताले का नाम WPA2 है। सिर्फ़ पासवर्ड जानने वाला जुड़ सकता है, और हवा में जाने वाले संदेश encrypt होते हैं।", w: ["SSID: नाम", "WPA2: ताला", "पासवर्ड: चाबी"] },
        { t: "पते अपने आप", say: "फ़ोन पर कोई IP पता नहीं लिखता। यह काम घर का router करता है। जब कोई डिवाइस जुड़ता है, तो router उसे एक ख़ाली पता देता है। इस सेवा को DHCP कहते हैं।", w: ["मुझे एक पता दीजिए", "लीजिए 192.168.0.100"] },
        { t: "एक डिब्बा, कई काम", say: "घर का डिब्बा असल में एक में कई डिवाइस है। वह router है, केबल पोर्ट वाला switch है, Wi-Fi का केंद्र है, और पते भी बाँटता है।", w: ["Router", "केबल के लिए switch", "Wi-Fi का केंद्र", "पते बाँटता है"] },
        { t: "हमारी योजना", say: "हम खुला Wi-Fi देखेंगे, उस पर ताला लगाएँगे, फिर सिर्फ़ अपने डिवाइस जोड़ेंगे।", w: ["डिवाइस रखें", "नाम और पासवर्ड दें", "फ़ोन और टैबलेट जोड़ें", "केबल से PC जोड़ें, ping करें"] }
      ],
      steps: [
        { t: "Home router ढूँढें", do: ["Network Devices पर क्लिक करें, फिर Wireless Devices पर।", "Home Router पर क्लिक करें और उसे ऊपर रखें।"], why: "ज़्यादातर घरों में इसी तरह का डिब्बा होता है।" },
        { t: "डिवाइस रखें", do: ["End Devices पर क्लिक करें।", "एक PC, एक Smart Phone और एक Tablet रखें।", "तस्वीर में रेखाएँ देखें।"], why: "फ़ोन और टैबलेट अपने आप जुड़ गए। किसी ने पासवर्ड नहीं माँगा। यह Wi-Fi सबके लिए खुला है।" },
        { t: "Router का पेज देखें", do: ["Router पर क्लिक करें और GUI टैब खोलें।", "Network Setup देखें।"], why: "यह असली घर के router के पेज जैसा है। इसका पता 192.168.0.1 है। DHCP चालू है और 100 से 149 तक के पते बाँटता है।" },
        { t: "खुला दरवाज़ा देखें", do: ["Config टैब खोलें।", "बाईं ओर Wireless 2.4G पर क्लिक करें।"], why: "नाम Default है और ताला Disabled है। फ़ोन भी Default नाम का नेटवर्क ढूँढता है, इसलिए वह जुड़ गया।" },
        { t: "पहले दरवाज़े पर ताला", do: ["SSID: HomeNet", "WPA2-PSK चुनें।", "PSK Pass Phrase: homewifi1"], why: "WPA2-PSK का मतलब है पूरे परिवार के लिए एक पासवर्ड वाला ताला। यह पासवर्ड सिर्फ़ अभ्यास के लिए है। घर पर लंबा पासवर्ड रखें, जिसे कोई सोच न सके।" },
        { t: "अब भी जुड़े हैं?", do: ["विंडो बंद करें और रेखाएँ देखें।", "डिवाइस अब भी जुड़े हैं। क्यों?"], why: "इस router में तीन रेडियो हैं: एक 2.4G का और दो 5G के। हमने एक दरवाज़ा बंद किया, पर दो अब भी खुले हैं।" },
        { t: "बाक़ी दो दरवाज़े बंद करें", do: ["फिर से Config टैब खोलें।", "Wireless 5G(1) पर यही करें।", "Wireless 5G(2) पर भी यही करें।"], why: "तीनों पर एक ही नाम और पासवर्ड रखते हैं। फिर डिवाइस ख़ुद सबसे अच्छा रेडियो चुन लेता है।" },
        { t: "सब बाहर हैं", do: ["विंडो बंद करें और फिर देखें।"], why: "रेखाएँ चली गईं। अब पासवर्ड के बिना कोई नहीं जुड़ सकता, हमारे अपने डिवाइस भी नहीं।" },
        { t: "फ़ोन जोड़ें", do: ["Smartphone पर क्लिक करें, Config खोलें और Wireless0 पर क्लिक करें।", "SSID: HomeNet", "WPA2-PSK चुनें और homewifi1 लिखें"], why: "दोनों तरफ़ नाम और पासवर्ड एक जैसे हैं, इसलिए रेखा लौट आई। फ़ोन को router से पता 192.168.0.100 मिला है।" },
        { t: "ग़लत पासवर्ड आज़माएँ", do: ["Tablet पर क्लिक करें, Config खोलें और Wireless0 पर क्लिक करें।", "SSID: HomeNet, और WPA2-PSK चुनें।", "homewifi9 लिखें, जो ग़लत है।"], why: "कोई रेखा नहीं है और पता 169.254 से शुरू होता है। यह आपातकालीन पता है। इसका मतलब है: मैं router तक नहीं पहुँच सका।" },
        { t: "पासवर्ड ठीक करें", do: ["पासवर्ड बदलकर homewifi1 करें और Tab दबाएँ।"], why: "टैबलेट तुरंत जुड़ता है और उसे पता 192.168.0.101 मिलता है।" },
        { t: "PC को केबल से जोड़ें", do: ["Straight-through केबल लें।", "PC0 पर क्लिक करें और FastEthernet0 चुनें।", "Router पर क्लिक करें और GigabitEthernet 1 चुनें।"], why: "Internet नाम का पोर्ट सिर्फ़ इंटरनेट कंपनी की केबल के लिए है। आपके डिवाइस पोर्ट 1 से 4 में लगते हैं।" },
        { t: "बहुत जल्दी", do: ["PC0, Desktop, IP Configuration खोलें।", "DHCP पर क्लिक करें।"], why: "बहुत जल्दी करेंगे, तो DHCP failed दिखेगा। Router का निशान अभी नारंगी है, इसलिए संदेश पार नहीं जा सका।" },
        { t: "फिर से माँगें", do: ["दोनों निशान हरे होने तक रुकें।", "Static पर क्लिक करें, फिर DHCP पर।"], why: "DHCP request successful। Router ने पता, mask और gateway दे दिए। आपने कुछ नहीं लिखा।" },
        { t: "फ़ोन और टैबलेट को ping करें", do: ["PC0 पर Command Prompt खोलें।", "कमांड लिखें।"], why: "केबल और Wi-Fi एक ही नेटवर्क हैं। जवाब में क़रीब 10 मिलीसेकंड लगते हैं। सिर्फ़ केबल पर 1 से भी कम लगता है।", say: ["फ़ोन, क्या आप वहाँ हैं?", "मैं इसे हवा से भेजता हूँ।", "हाँ, मैं यहाँ हूँ।", "यह रहा जवाब।"] }
      ],
      fix: [["फ़ोन नहीं जुड़ता", "नाम और पासवर्ड का हर अक्षर मिलाएँ। HomeNet और homenet दो अलग नाम हैं।"], ["पता 169.254 से शुरू होता है", "डिवाइस DHCP तक नहीं पहुँच सका। पासवर्ड या केबल जाँचें, हरा होने तक रुकें और फिर माँगें।"], ["फ़ोन ऐसे Wi-Fi से जुड़ता है जिस पर ताला नहीं है", "Router के सारे रेडियो देखें: 2.4G, 5G(1) और 5G(2)। यह भी देखें कि guest नेटवर्क बंद हैं या उन पर ताला है।"]],
      quiz: ["एक दोस्त घर आया है और Wi-Fi चाहता है। आप अपना पासवर्ड नहीं बताना चाहते। क्या करेंगे?", "Router का guest नेटवर्क इस्तेमाल करें। उसे दूसरा नाम और दूसरा पासवर्ड दें। Router मेहमानों को आपके डिवाइस से दूर रख सकता है।"],
      test: [
        { q: "SSID क्या है?", o: ["पासवर्ड", "Wi-Fi का नाम", "Router का पता"], w: "यह वही नाम है जो फ़ोन की सूची में दिखता है।" },
        { q: "WPA2 क्या करता है?", o: ["Wi-Fi पर ताला लगाता है और संदेश encrypt करता है", "Wi-Fi को तेज़ करता है", "पते देता है"], w: "पासवर्ड के बिना कोई जुड़ नहीं सकता और संदेश नहीं पढ़ सकता।" },
        { q: "फ़ोन को IP पता कौन देता है?", o: ["आप लिखते हैं", "फ़ोन कंपनी", "Router का DHCP"], w: "Router हर जुड़ने वाले डिवाइस को एक ख़ाली पता देता है।" },
        { q: "पता 169.254 से शुरू होता है। इसका क्या मतलब है?", o: ["सब ठीक है", "डिवाइस DHCP तक नहीं पहुँचा", "Wi-Fi तेज़ है"], w: "किसी router ने जवाब नहीं दिया, इसलिए डिवाइस ने आपातकालीन पता चुना।" },
        { q: "पहले ताले के बाद भी डिवाइस क्यों जुड़े थे?", o: ["5G रेडियो खुले थे", "पासवर्ड ग़लत था", "PC बंद था"], w: "हर रेडियो का अपना नाम और अपना ताला होता है।" }
      ],
      ask: [
        ["2.4 GHz और 5 GHz में क्या फ़र्क़ है?", "2.4 GHz दूर तक जाता है और दीवारें बेहतर पार करता है, पर धीमा और भीड़ वाला है। 5 GHz तेज़ है, पर उसकी पहुँच कम है।"],
        ["WEP, WPA और WPA2 में क्या फ़र्क़ है?", "WEP पुराना है और आसानी से टूटता है। WPA जल्दी में किया गया सुधार था। WPA2, AES इस्तेमाल करता है और कहीं मज़बूत है। WPA3 उससे भी नया और बेहतर है।"],
        ["PSK का क्या मतलब है?", "Pre-Shared Key। सब एक ही पासवर्ड इस्तेमाल करते हैं। कंपनियाँ अक्सर WPA2-Enterprise लगाती हैं, जहाँ हर व्यक्ति का अपना खाता होता है।"],
        ["APIPA पता क्या है?", "169.254.0.0/16 का पता, जिसे डिवाइस ख़ुद चुनता है जब कोई DHCP server जवाब नहीं देता।"],
        ["घर का Wi-Fi ज़्यादा सुरक्षित कैसे बनाएँगे?", "लंबे पासवर्ड के साथ WPA2 या WPA3 लगाएँ, router का admin पासवर्ड बदलें, router को update करें, WPS बंद करें और मेहमानों के लिए guest नेटवर्क रखें।"]
      ]
    },
    bn: {
      title: "বাড়ির ওয়্যারলেস নেটওয়ার্ক", goal: "বাড়িতে নাম আর পাসওয়ার্ডসহ Wi-Fi চালু করুন, আর ফোন, ট্যাবলেট ও PC যুক্ত করুন।",
      example: "পাসওয়ার্ড ছাড়া Wi-Fi খোলা দরজার বাড়ির মতো। রাস্তা থেকে যে কেউ ঢুকে পড়তে পারে।", need: "একটি Home Router, একটি smartphone, একটি tablet, একটি PC আর একটি straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "বাড়িতে আপনি ফোন নিয়ে ঘুরে বেড়ান। পেছনে কেবল টেনে তো হাঁটা যায় না। Wi-Fi বাতাসের মধ্য দিয়ে বার্তা পাঠায়, তাই আপনি স্বাধীনভাবে ঘুরতে পারেন।", w: ["কেবল নেই", "ঘোরার স্বাধীনতা"] },
        { t: "খোলা দরজা", say: "বাতাসে কোনো দেয়াল নেই। আপনার Wi-Fi রাস্তা আর প্রতিবেশীর কাছেও পৌঁছায়। পাসওয়ার্ড না থাকলে এটি খোলা দরজার বাড়ির মতো: যে কেউ ঢুকতে পারে। তাই একটি তালা চাই।", w: ["আপনার বাড়ি", "অচেনা লোক", "দরজা খোলা!"] },
        { t: "নাম আর পাসওয়ার্ড", say: "প্রতিটি Wi-Fi-এর একটি নাম আছে। একে বলে SSID। এটি ফোনের তালিকায় দেখা যায়। তালার নাম WPA2। শুধু পাসওয়ার্ড জানা মানুষ যুক্ত হতে পারে, আর বাতাসের বার্তাগুলো encrypt করা থাকে।", w: ["SSID: নাম", "WPA2: তালা", "পাসওয়ার্ড: চাবি"] },
        { t: "ঠিকানা নিজে থেকেই", say: "ফোনে কেউ IP ঠিকানা লেখে না। এই কাজ করে বাড়ির router। কোনো ডিভাইস যুক্ত হলে router তাকে একটি খালি ঠিকানা দেয়। এই সেবার নাম DHCP।", w: ["আমাকে একটি ঠিকানা দিন", "নিন 192.168.0.100"] },
        { t: "একটি বাক্স, অনেক কাজ", say: "বাড়ির বাক্সটি আসলে একসঙ্গে কয়েকটি ডিভাইস। এটি router, কেবল পোর্টসহ switch, Wi-Fi কেন্দ্র, আবার ঠিকানাও দেয়।", w: ["Router", "কেবলের জন্য switch", "Wi-Fi কেন্দ্র", "ঠিকানা দেয়"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা খোলা Wi-Fi দেখব, তাতে তালা দেব, তারপর শুধু নিজেদের ডিভাইস ঢুকতে দেব।", w: ["ডিভাইস বসান", "নাম আর পাসওয়ার্ড দিন", "ফোন ও ট্যাবলেট যুক্ত করুন", "কেবলে PC জুড়ে ping করুন"] }
      ],
      steps: [
        { t: "Home router খুঁজুন", do: ["Network Devices-এ, তারপর Wireless Devices-এ ক্লিক করুন।", "Home Router-এ ক্লিক করে উপরে বসান।"], why: "বেশিরভাগ বাড়িতে এই ধরনের বাক্সই থাকে।" },
        { t: "ডিভাইস বসান", do: ["End Devices-এ ক্লিক করুন।", "একটি PC, একটি Smart Phone আর একটি Tablet বসান।", "ছবির রেখাগুলো দেখুন।"], why: "ফোন আর ট্যাবলেট নিজে থেকেই যুক্ত হয়ে গেছে। কেউ পাসওয়ার্ড চায়নি। এই Wi-Fi সবার জন্য খোলা।" },
        { t: "Router-এর পাতা দেখুন", do: ["Router-এ ক্লিক করে GUI ট্যাব খুলুন।", "Network Setup দেখুন।"], why: "এটি আসল বাড়ির router-এর পাতার মতো। এর ঠিকানা 192.168.0.1। DHCP চালু আছে, আর 100 থেকে 149 পর্যন্ত ঠিকানা দেয়।" },
        { t: "খোলা দরজা দেখুন", do: ["Config ট্যাব খুলুন।", "বাঁ দিকে Wireless 2.4G-তে ক্লিক করুন।"], why: "নাম Default, আর তালা Disabled। ফোনও Default নামের নেটওয়ার্ক খোঁজে, তাই সে যুক্ত হয়ে গেছে।" },
        { t: "প্রথম দরজায় তালা দিন", do: ["SSID: HomeNet", "WPA2-PSK বাছুন।", "PSK Pass Phrase: homewifi1"], why: "WPA2-PSK মানে পুরো পরিবারের জন্য একটি পাসওয়ার্ডের তালা। এই পাসওয়ার্ড শুধু অনুশীলনের জন্য। বাড়িতে লম্বা পাসওয়ার্ড দিন, যা কেউ আন্দাজ করতে পারবে না।" },
        { t: "এখনও যুক্ত?", do: ["উইন্ডো বন্ধ করে রেখাগুলো দেখুন।", "ডিভাইসগুলো এখনও যুক্ত। কেন?"], why: "এই router-এ তিনটি রেডিও আছে: একটি 2.4G আর দুটি 5G। আমরা একটি দরজায় তালা দিয়েছি, কিন্তু দুটি এখনও খোলা।" },
        { t: "বাকি দুটি দরজায় তালা দিন", do: ["আবার Config ট্যাব খুলুন।", "Wireless 5G(1)-এ একই কাজ করুন।", "Wireless 5G(2)-তেও একই কাজ করুন।"], why: "তিনটিতেই একই নাম আর পাসওয়ার্ড দিই। তাহলে ডিভাইস নিজেই সবচেয়ে ভালোটি বেছে নেয়।" },
        { t: "সবাই বাইরে", do: ["উইন্ডো বন্ধ করে আবার দেখুন।"], why: "রেখাগুলো আর নেই। এখন পাসওয়ার্ড ছাড়া কেউ যুক্ত হতে পারবে না, আমাদের নিজেদের ডিভাইসও নয়।" },
        { t: "ফোন যুক্ত করুন", do: ["Smartphone-এ ক্লিক করে Config খুলুন আর Wireless0-তে ক্লিক করুন।", "SSID: HomeNet", "WPA2-PSK বেছে homewifi1 লিখুন"], why: "দুদিকে নাম আর পাসওয়ার্ড এক, তাই রেখা ফিরে এসেছে। ফোন router থেকে 192.168.0.100 ঠিকানা পেয়েছে।" },
        { t: "ভুল পাসওয়ার্ড দিয়ে দেখুন", do: ["Tablet-এ ক্লিক করে Config খুলুন আর Wireless0-তে ক্লিক করুন।", "SSID: HomeNet, আর WPA2-PSK বাছুন।", "homewifi9 লিখুন, যা ভুল।"], why: "কোনো রেখা নেই, আর ঠিকানা শুরু 169.254 দিয়ে। এটি জরুরি ঠিকানা। এর মানে: আমি router-এর কাছে পৌঁছাতে পারিনি।" },
        { t: "পাসওয়ার্ড ঠিক করুন", do: ["পাসওয়ার্ড বদলে homewifi1 করুন আর Tab চাপুন।"], why: "ট্যাবলেট সঙ্গে সঙ্গে যুক্ত হয় আর 192.168.0.101 ঠিকানা পায়।" },
        { t: "কেবল দিয়ে PC জুড়ুন", do: ["Straight-through কেবল নিন।", "PC0-তে ক্লিক করে FastEthernet0 বাছুন।", "Router-এ ক্লিক করে GigabitEthernet 1 বাছুন।"], why: "Internet নামের পোর্টটি শুধু ইন্টারনেট কোম্পানির কেবলের জন্য। আপনার নিজের ডিভাইস বসে 1 থেকে 4 নম্বর পোর্টে।" },
        { t: "একটু তাড়াতাড়ি হয়ে গেল", do: ["PC0, Desktop, IP Configuration খুলুন।", "DHCP-তে ক্লিক করুন।"], why: "খুব তাড়াতাড়ি করলে DHCP failed দেখা যায়। Router-এর চিহ্ন এখনও কমলা, তাই বার্তা পার হতে পারেনি।" },
        { t: "আবার চান", do: ["দুটি চিহ্নই সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।", "Static-এ ক্লিক করুন, তারপর আবার DHCP-তে।"], why: "DHCP request successful। Router ঠিকানা, mask আর gateway দিয়ে দিয়েছে। আপনি কিছুই লেখেননি।" },
        { t: "ফোন আর ট্যাবলেটকে ping করুন", do: ["PC0-তে Command Prompt খুলুন।", "কমান্ডগুলো লিখুন।"], why: "কেবল আর Wi-Fi মিলে একটিই নেটওয়ার্ক। উত্তর আসতে প্রায় 10 মিলিসেকেন্ড লাগে। শুধু কেবলে 1-এরও কম লাগে।", say: ["ফোন, তুমি কি আছ?", "আমি এটি বাতাসে পাঠাচ্ছি।", "হ্যাঁ, আমি আছি।", "এই নিন উত্তর।"] }
      ],
      fix: [["ফোন যুক্ত হয় না", "নাম আর পাসওয়ার্ডের প্রতিটি অক্ষর মিলিয়ে দেখুন। HomeNet আর homenet দুটি আলাদা নাম।"], ["ঠিকানা 169.254 দিয়ে শুরু", "ডিভাইস DHCP-র কাছে পৌঁছাতে পারেনি। পাসওয়ার্ড বা কেবল দেখুন, সবুজ হওয়া পর্যন্ত অপেক্ষা করুন, তারপর আবার চান।"], ["ফোন এমন Wi-Fi-তে যুক্ত হয় যাতে তালা নেই", "Router-এর সব রেডিও দেখুন: 2.4G, 5G(1) আর 5G(2)। Guest নেটওয়ার্ক বন্ধ বা তালা দেওয়া আছে কি না, তাও দেখুন।"]],
      quiz: ["এক বন্ধু এসে Wi-Fi চাইছে। আপনি নিজের পাসওয়ার্ড বলতে চান না। কী করবেন?", "Router-এর guest নেটওয়ার্ক ব্যবহার করুন। তাকে আলাদা নাম আর আলাদা পাসওয়ার্ড দিন। Router অতিথিদের আপনার ডিভাইস থেকে দূরে রাখতে পারে।"],
      test: [
        { q: "SSID কী?", o: ["পাসওয়ার্ড", "Wi-Fi-এর নাম", "Router-এর ঠিকানা"], w: "এটি সেই নাম, যা ফোনের তালিকায় দেখা যায়।" },
        { q: "WPA2 কী করে?", o: ["Wi-Fi-এ তালা দেয় আর বার্তা encrypt করে", "Wi-Fi দ্রুত করে", "ঠিকানা দেয়"], w: "পাসওয়ার্ড ছাড়া কেউ যুক্ত হতে বা বার্তা পড়তে পারে না।" },
        { q: "ফোনকে IP ঠিকানা কে দেয়?", o: ["আপনি লেখেন", "ফোন কোম্পানি", "Router-এর DHCP"], w: "যুক্ত হওয়া প্রতিটি ডিভাইসকে router একটি খালি ঠিকানা দেয়।" },
        { q: "ঠিকানা 169.254 দিয়ে শুরু। এর মানে কী?", o: ["সব ঠিক আছে", "ডিভাইস DHCP-র কাছে পৌঁছায়নি", "Wi-Fi দ্রুত"], w: "কোনো router উত্তর দেয়নি, তাই ডিভাইস একটি জরুরি ঠিকানা বেছেছে।" },
        { q: "প্রথম তালার পরেও ডিভাইস যুক্ত ছিল কেন?", o: ["5G রেডিওগুলো খোলা ছিল", "পাসওয়ার্ড ভুল ছিল", "PC বন্ধ ছিল"], w: "প্রতিটি রেডিওর নিজের নাম আর নিজের তালা আছে।" }
      ],
      ask: [
        ["2.4 GHz আর 5 GHz-এর পার্থক্য কী?", "2.4 GHz দূরে যায় আর দেয়াল ভালো পার হয়, কিন্তু ধীর আর ভিড় বেশি। 5 GHz দ্রুত, কিন্তু কম দূরত্বে পৌঁছায়।"],
        ["WEP, WPA আর WPA2-এর পার্থক্য কী?", "WEP পুরোনো আর সহজে ভাঙা যায়। WPA ছিল দ্রুত করা একটি মেরামত। WPA2 AES ব্যবহার করে আর অনেক শক্তিশালী। WPA3 আরও নতুন আর আরও ভালো।"],
        ["PSK মানে কী?", "Pre-Shared Key। সবাই একই পাসওয়ার্ড ব্যবহার করে। কোম্পানিতে প্রায়ই WPA2-Enterprise থাকে, যেখানে প্রত্যেকের নিজের অ্যাকাউন্ট থাকে।"],
        ["APIPA ঠিকানা কী?", "169.254.0.0/16 থেকে একটি ঠিকানা, যা কোনো DHCP server উত্তর না দিলে ডিভাইস নিজেই বেছে নেয়।"],
        ["বাড়ির Wi-Fi আরও নিরাপদ করবেন কীভাবে?", "লম্বা পাসওয়ার্ডসহ WPA2 বা WPA3 দিন, router-এর admin পাসওয়ার্ড বদলান, router update করুন, WPS বন্ধ করুন আর অতিথিদের জন্য guest নেটওয়ার্ক রাখুন।"]
      ]
    }
  };
}
