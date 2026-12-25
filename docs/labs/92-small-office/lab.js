{
  const A = ["Server0", "Router0", "Switch0", "AP0", "PC0", "Printer0", "link"], F = [...A, "Server0.ip", "PC0.ip", "Printer0.ip"], G = [...F, "Guest", "air", "Guest.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Small office",
    goal: "Build a complete office: PC, printer, internet and Wi-Fi for guests, who cannot see anything of the office.",
    example: "A tax adviser with two rooms. The clients wait outside and use the Wi-Fi, but they must never see the files.",
    need: "One 2911 router, one 2960 switch, one access point, a PC, a printer, a server and a smartphone",
    file: "92-small-office.pkt", audio: true, z: .74,
    nodes: { Server0: { x: 70, y: 108, kind: "server", ip: "203.0.113.10" }, Router0: { x: 215, y: 108, kind: "router" }, Switch0: { x: 360, y: 108, kind: "switch" }, AP0: { x: 495, y: 108, kind: "lwap" }, Guest: { x: 635, y: 116, kind: "phone", ip: "192.168.20.21" }, PC0: { x: 280, y: 190, ip: "192.168.10.21" }, Printer0: { x: 440, y: 190, kind: "printer", ip: "192.168.10.22" } },
    links: [["Server0", "Router0"], ["Router0", "Switch0"], ["Switch0", "AP0"], ["PC0", "Switch0"], ["Printer0", "Switch0"], ["AP0", "Guest", "air"]],
    idea: [
      { t: "Why do we need this?", say: "Until now each lab was one tool: a VLAN, NAT, a list of rules. In a real office nobody orders a VLAN. They say: we want to work, print and offer Wi-Fi to our clients, and please make it safe. From today you put the tools together.", w: ["Work and print", "Wi-Fi for clients", "And please: safe"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 8 }, { k: "row", x: 110, y: 200, t: 1, at: 9.5 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "The doctor's waiting room", say: "Think of a doctor's practice. There is one front door and one corridor. But the patients sit in the waiting room, and the files are in the office. The door between them is closed. All use the same house, and yet everybody stays in their own room.", w: ["Waiting room", "Office", "Same house, closed door"],
        draw: [{ k: "part", x: 175, y: 150, w: 220, h: 86, t: 0, at: 5 }, { k: "part", x: 465, y: 150, w: 220, h: 86, t: 1, key: true, at: 7 }, { k: "line", x: 320, y: 90, x2: 320, y2: 215, at: 9 }, { k: "part", x: 320, y: 295, w: 420, h: 70, t: 2, at: 11 }] },
      { t: "Which tool for which wish?", say: "The two rooms are two VLANs. The addresses come by themselves with DHCP. The one address of the internet company is shared by all with NAT. And the closed door is an access list. You know all four. New is only that they work together.", w: ["Two rooms: VLAN", "Addresses: DHCP", "One address: NAT", "Closed door: ACL"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 10 }] },
      { t: "First a plan on paper", say: "Good engineers write a small table before they touch a cable. Staff is VLAN ten and gets the addresses ten. Guests are VLAN twenty and get the addresses twenty. The same number everywhere, so that nobody has to look it up in the night.", w: ["Staff: VLAN 10, 192.168.10.x", "Guests: VLAN 20, 192.168.20.x"],
        draw: [{ k: "part", x: 320, y: 140, w: 500, h: 76, t: 0, key: true, at: 5 }, { k: "part", x: 320, y: 270, w: 500, h: 76, t: 1, at: 9 }] },
      { t: "Our plan", say: "First the switch and the router, then the Wi-Fi. After that we test four questions: can the staff print, are they in the internet, is the guest in the internet, and does the guest stay outside.", w: ["Switch and router", "Wi-Fi for guests", "Staff: print, internet", "Guest: only internet"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 9 }] }
    ],
    steps: [
      { t: "The office on the table", img: "01-network", hi: [27, 175, 357, 343], show: A, do: ["Router 2911, Switch 2960, Access Point, PC, Printer, Smartphone and a Server.", "Router0 G0/0 to Switch0 G0/1. Router0 G0/1 to the Server.", "PC to Fa0/1, Printer to Fa0/2, Access Point to Fa0/3."], why: "The server on the left plays the internet. Everything on the right is our office." },
      { t: "Two rooms on the switch", img: "02-switch", hi: C(179, 236), show: A, do: ["Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname S1\nvlan 10\nname STAFF\nvlan 20\nname GUEST\nint range fa0/1 - 2\nswitchport mode access\nswitchport access vlan 10\nspanning-tree portfast\nint fa0/3\nswitchport mode access\nswitchport access vlan 20\nint gi0/1\nswitchport mode trunk\nint range fa0/4 - 24 , gi0/2\nshutdown\nend\nwrite", why: "Ports 1 and 2 are the staff, port 3 is the guests. All empty ports are off, so nobody can plug in a device in secret." },
      { t: "The router does four jobs", img: "03-router", hi: C(60, 137), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname R1\nint g0/0\nno shutdown\nint g0/0.10\nencapsulation dot1Q 10\nip address 192.168.10.1 255.255.255.0\nip nat inside\nint g0/0.20\nencapsulation dot1Q 20\nip address 192.168.20.1 255.255.255.0\nip nat inside\nint g0/1\nip address 203.0.113.1 255.255.255.0\nip nat outside\nno shutdown\nexit\nip dhcp excluded-address 192.168.10.1 192.168.10.20\nip dhcp excluded-address 192.168.20.1 192.168.20.20\nip dhcp pool STAFF\nnetwork 192.168.10.0 255.255.255.0\ndefault-router 192.168.10.1\ndns-server 203.0.113.10\nip dhcp pool GUEST\nnetwork 192.168.20.0 255.255.255.0\ndefault-router 192.168.20.1\ndns-server 203.0.113.10\nexit\naccess-list 1 permit 192.168.0.0 0.0.255.255\nip nat inside source list 1 interface g0/1 overload\nip access-list extended GUESTS\ndeny ip 192.168.20.0 0.0.0.255 192.168.10.0 0.0.0.255\npermit ip any any\nint g0/0.20\nip access-group GUESTS in\nend\nwrite", why: "It joins the two rooms, gives out addresses, shares the one public address, and guards the door. The list GUESTS hangs on the guest side." },
      { t: "A name in the internet", img: "04-server", hi: [560, 274, 508, 56], show: A, do: ["Server0: address 203.0.113.10, mask 255.255.255.0, gateway 203.0.113.1", "Services, DNS: On. Name www.shop.com, address 203.0.113.10. Add."], why: "Now the internet has one website, and the website has a name." },
      { t: "Wi-Fi for the guests", img: "05-wifi", hi: [530, 140, 540, 134], show: F, do: ["Access Point0, Config, Port 1.", "SSID Guest, WPA2-PSK, pass phrase guest-2026"], why: "The guests get a password too. The owner can change it every month without touching the office." },
      { t: "The guest comes in", img: "06-phone", hi: [562, 418, 512, 90], show: G, do: ["Smartphone0, Config, Wireless0: SSID Guest, WPA2-PSK, guest-2026", "IP Configuration: DHCP"], why: "The phone gets 192.168.20.21. The number 20 tells you at once: this is a guest.",
        flow: [["Guest", "AP0", "DHCP", "I need an address.", "req", ["Guest", "Router0", "Discover"]], ["AP0", "Guest", "DHCP", "You get 192.168.20.21.", "rep", ["Router0", "Guest", "192.168.20.21"]]] },
      { t: "The PC of the staff", img: "07-pc", hi: [418, 170, 654, 130], show: G, do: ["PC0, Desktop, IP Configuration: DHCP"], why: "The same router, but another room: 192.168.10.21. The router looks at the VLAN and takes the right pool.",
        flow: [["PC0", "Switch0", "DHCP", "I need an address.", "req", ["PC0", "Router0", "Discover"]], ["Switch0", "Router0", "DHCP", "I pass it on.", "req", ["PC0", "Router0", "Discover"]], ["Router0", "PC0", "DHCP", "You get 192.168.10.21.", "rep", ["Router0", "PC0", "192.168.10.21"]]] },
      { t: "The printer", img: "08-printer", hi: [534, 236, 536, 64], show: G, do: ["Printer0, Config, FastEthernet0: DHCP"], why: "It gets 192.168.10.22. In a real office you give a printer a fixed address, so that the PCs always find it." },
      { t: "Question 1: can the staff print?", img: "09-print", hi: P(83, 160), show: G, do: ["PC0, Command Prompt."], cmd: "ping 192.168.10.22", why: "Yes, four of four. Both sit in the same room, so the router is not needed at all.",
        flow: [["PC0", "Switch0", "ICMP", "To the printer, please.", "req", ["PC0", "Printer0"]], ["Switch0", "Printer0", "ICMP", "Here is a message.", "req", ["PC0", "Printer0"]], ["Printer0", "PC0", "ICMP", "I am ready.", "rep", ["Printer0", "PC0"]]] },
      { t: "Question 2: is the staff in the internet?", img: "10-web", hi: [418, 104, 654, 226], show: G, do: ["PC0, Web Browser: http://www.shop.com"], why: "The page opens, and even with the name. So DHCP, DNS, routing and NAT all work together.",
        flow: [["PC0", "Router0", "HTTP", "The page www.shop.com, please.", "req", ["PC0", "Server0", "GET /"]], ["Router0", "Server0", "HTTP", "I ask with my public address.", "req", ["203.0.113.1", "Server0", "GET /"]], ["Server0", "PC0", "HTTP", "Here is the page.", "rep", ["Server0", "PC0", "200 OK"]]] },
      { t: "Question 3: is the guest in the internet?", img: "11-guest-net", hi: P(83, 167), show: G, do: ["Smartphone0, Command Prompt."], cmd: "ping 203.0.113.10", why: "Yes. The guest waits in the waiting room and can read the news there.",
        flow: [["Guest", "AP0", "ICMP", "To the internet, please.", "req", ["Guest", "Server0"]], ["Router0", "Server0", "ICMP", "Of course. Go on.", "req", ["203.0.113.1", "Server0"]], ["Server0", "Router0", "ICMP", "Hello!", "rep", ["Server0", "203.0.113.1"]]] },
      { t: "Question 4: does the guest stay outside?", img: "12-guest-blocked", hi: P(181, 251), show: G, do: ["Smartphone0, Command Prompt."], cmd: "ping 192.168.10.21", why: "Yes. The answer comes from 192.168.20.1, that is the router. It says: not reachable. The PC never sees the message.",
        flow: [["Guest", "AP0", "ICMP", "To the PC of the office, please.", "req", ["Guest", "PC0"]], ["Router0", "Guest", "ICMP", "This door is closed for guests.", "rep", ["192.168.20.1", "Guest"]]] },
      { t: "The proof on paper", img: "13-proof", hi: C(152, 299), show: G, do: ["Router0, CLI."], cmd: "show ip dhcp binding\nshow ip nat translations\nshow access-lists", why: "Three devices have an address. All go out as 203.0.113.1. And the list GUESTS has refused exactly four messages. You can show this to the owner." },
      { t: "Your first whole office", img: "14-done", hi: [27, 175, 357, 343], show: G, do: ["Save the file."], why: "No new command today, and still something new: a network that a real small company could use." }
    ],
    fix: [["The PC gets 169.254 as address", "No DHCP answer. Is g0/0 of the router switched on, and is the port to the router a trunk?"], ["The guest sees the Wi-Fi, but gets no address", "The port of the access point must be in VLAN 20. Then switch the Wi-Fi of the phone off and on."], ["Ping goes to the internet, but the name does not work", "The PC needs the DNS server 203.0.113.10. It comes with the DHCP pool. Is DNS switched on at the server?"], ["The guest reaches the office", "The access list must hang on g0/0.20 with in, and the deny line must stand above the permit line."]],
    quiz: ["The boss wants the guests to be able to print. Which single line helps, and where does it go?", "Above the deny line: permit tcp 192.168.20.0 0.0.0.255 host 192.168.10.22 eq 9100. So the guests reach only the printer and only its print port, and everything else in the office stays closed. Ask first whether this is really needed."],
    test: [
      { q: "Why do staff and guests have different VLANs?", o: ["So that there is a door between them", "So that the cable is longer", "Because of the colour"], a: 0, w: "Between VLANs the router decides." },
      { q: "Who gives the PC its address?", o: ["The router with DHCP", "The printer", "The access point"], a: 0, w: "There is one pool for each VLAN." },
      { q: "How many public addresses does our office need?", o: ["One", "Four", "One for each device"], a: 0, w: "NAT lets all share it." },
      { q: "What may a guest do?", o: ["Only use the internet", "Print", "Read the files"], a: 0, w: "The access list stops the rest." },
      { q: "What comes first in a real project?", o: ["The plan with VLANs and addresses", "The cable", "The bill"], a: 0, w: "A small table saves many hours." }
    ],
    ask: [
      ["How would you start to plan a network for a small office?", "Ask first: how many people and devices, which programs, which guests, how much growth, what budget, what may fail for how long. Then VLANs and addresses, then devices, then security, and at the end the documentation."],
      ["Why is a router-on-a-stick enough here?", "The traffic between the VLANs is small. All of it goes twice through one cable, so it can be a bottleneck. For more traffic a layer 3 switch is better."],
      ["Which addresses would you exclude from DHCP, and why?", "The router, servers, printers and access points. They need fixed addresses, so that others always find them. For printers a DHCP reservation is even better."],
      ["What is missing here for a real office?", "Backups, a firewall with updates, a UPS, a second internet line or mobile backup, logging, strong Wi-Fi with a changing guest password, and closed unused ports."],
      ["How do you prove to the customer that the guests are separated?", "With a written test: from the guest Wi-Fi ping and web to every office device, and a look at the counters of the access list. Both go into the handover document."],
      ["What belongs in the documentation?", "A drawing, the table of VLANs and addresses, a port list of the switch, the saved configurations, the contact of the internet company, and where the passwords are kept, but not the passwords themselves."]
    ],
    hi: {
      title: "छोटा ऑफ़िस", goal: "पूरा ऑफ़िस बनाएँ: PC, printer, internet और मेहमानों का Wi-Fi, जिससे ऑफ़िस का कुछ न दिखे।",
      example: "दो कमरों वाला tax सलाहकार। ग्राहक बाहर बैठकर Wi-Fi चलाते हैं, पर फ़ाइलें उन्हें कभी न दिखें।", need: "एक 2911 router, एक 2960 switch, एक access point, एक PC, एक printer, एक server और एक smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "अब तक हर Lab एक औज़ार था: VLAN, NAT, नियमों की सूची। असली ऑफ़िस में कोई VLAN नहीं माँगता। लोग कहते हैं: हमें काम करना है, print करना है, ग्राहकों को Wi-Fi देना है, और सब सुरक्षित हो। आज से आप औज़ारों को जोड़ते हैं।", w: ["काम और print", "ग्राहकों को Wi-Fi", "और सब सुरक्षित"] },
        { t: "डॉक्टर का waiting room", say: "डॉक्टर का clinic सोचिए। एक मुख्य दरवाज़ा है और एक गलियारा। पर मरीज़ waiting room में बैठते हैं, और फ़ाइलें ऑफ़िस में हैं। बीच का दरवाज़ा बंद है। सब एक ही मकान में हैं, फिर भी हर कोई अपने कमरे में रहता है।", w: ["Waiting room", "ऑफ़िस", "एक मकान, बंद दरवाज़ा"] },
        { t: "किस इच्छा के लिए कौन-सा औज़ार?", say: "दो कमरे हैं दो VLAN। पते DHCP से ख़ुद आते हैं। Internet कंपनी का एक पता NAT से सब बाँटते हैं। और बंद दरवाज़ा है access list। ये चारों आप जानते हैं। नया बस यह है कि वे साथ काम करते हैं।", w: ["दो कमरे: VLAN", "पते: DHCP", "एक पता: NAT", "बंद दरवाज़ा: ACL"] },
        { t: "पहले काग़ज़ पर योजना", say: "अच्छे इंजीनियर केबल छूने से पहले एक छोटी तालिका बनाते हैं। कर्मचारी VLAN दस में हैं और उन्हें दस वाले पते मिलते हैं। मेहमान VLAN बीस में हैं और उन्हें बीस वाले पते मिलते हैं। हर जगह एक ही नंबर, ताकि रात में किसी को ढूँढ़ना न पड़े।", w: ["Staff: VLAN 10, 192.168.10.x", "मेहमान: VLAN 20, 192.168.20.x"] },
        { t: "हमारी योजना", say: "पहले switch और router, फिर Wi-Fi। उसके बाद चार सवाल जाँचते हैं: क्या कर्मचारी print कर सकते हैं, क्या वे internet में हैं, क्या मेहमान internet में है, और क्या मेहमान बाहर ही रहता है।", w: ["Switch और router", "मेहमानों का Wi-Fi", "Staff: print, internet", "मेहमान: सिर्फ़ internet"] }
      ],
      steps: [
        { t: "मेज़ पर पूरा दफ़्तर", do: ["Router 2911, Switch 2960, Access Point, PC, Printer, Smartphone और एक Server।", "Router0 G0/0 को Switch0 G0/1 से। Router0 G0/1 को Server से।", "PC को Fa0/1, Printer को Fa0/2, Access Point को Fa0/3 से।"], why: "बाईं तरफ़ का server internet बनता है। दाईं तरफ़ सब कुछ हमारा दफ़्तर है।" },
        { t: "Switch पर दो कमरे", do: ["Switch0, CLI। यह text paste करें।"], why: "पोर्ट 1 और 2 कर्मचारियों के हैं, पोर्ट 3 मेहमानों का। सारे ख़ाली पोर्ट बंद हैं, ताकि कोई चुपके से डिवाइस न लगा सके।" },
        { t: "Router चार काम करता है", do: ["Router0, CLI। यह text paste करें।"], why: "वह दोनों कमरों को जोड़ता है, पते बाँटता है, एक public पता सबमें बाँटता है, और दरवाज़े पर पहरा देता है। GUESTS सूची मेहमानों की तरफ़ लगी है।" },
        { t: "Internet में एक नाम", do: ["Server0: पता 203.0.113.10, mask 255.255.255.0, gateway 203.0.113.1", "Services, DNS: On। Name www.shop.com, address 203.0.113.10। Add।"], why: "अब internet में एक website है, और उसका एक नाम भी है।" },
        { t: "मेहमानों का Wi-Fi", do: ["Access Point0, Config, Port 1।", "SSID Guest, WPA2-PSK, pass phrase guest-2026"], why: "मेहमानों को भी पासवर्ड मिलता है। मालिक इसे हर महीने बदल सकते हैं, दफ़्तर को छुए बिना।" },
        { t: "मेहमान अंदर आता है", do: ["Smartphone0, Config, Wireless0: SSID Guest, WPA2-PSK, guest-2026", "IP Configuration: DHCP"], why: "Phone को 192.168.20.21 मिलता है। संख्या 20 तुरंत बता देती है: यह मेहमान है।", say: ["मुझे एक पता चाहिए।", "आपको 192.168.20.21 मिला।"] },
        { t: "कर्मचारी का PC", do: ["PC0, Desktop, IP Configuration: DHCP"], why: "वही router, पर दूसरा कमरा: 192.168.10.21। Router VLAN देखकर सही pool चुनता है।", say: ["मुझे एक पता चाहिए।", "मैं आगे भेजता हूँ।", "आपको 192.168.10.21 मिला।"] },
        { t: "Printer", do: ["Printer0, Config, FastEthernet0: DHCP"], why: "इसे 192.168.10.22 मिलता है। असली दफ़्तर में printer को पक्का पता देते हैं, ताकि PC उसे हमेशा ढूँढ सकें।" },
        { t: "सवाल 1: क्या कर्मचारी print कर सकते हैं?", do: ["PC0, Command Prompt।"], why: "हाँ, चार में से चार। दोनों एक ही कमरे में हैं, इसलिए router की ज़रूरत ही नहीं।", say: ["Printer तक, कृपया।", "आपके लिए संदेश है।", "मैं तैयार हूँ।"] },
        { t: "सवाल 2: क्या कर्मचारी internet में हैं?", do: ["PC0, Web Browser: http://www.shop.com"], why: "पेज खुलता है, और नाम से खुलता है। यानी DHCP, DNS, routing और NAT सब साथ चल रहे हैं।", say: ["www.shop.com का पेज, कृपया।", "मैं अपने public पते से पूछता हूँ।", "यह रहा पेज।"] },
        { t: "सवाल 3: क्या मेहमान internet में है?", do: ["Smartphone0, Command Prompt।"], why: "हाँ। मेहमान इंतज़ार के कमरे में बैठकर ख़बरें पढ़ सकता है।", say: ["Internet तक, कृपया।", "ज़रूर। आगे बढ़िए।", "नमस्ते!"] },
        { t: "सवाल 4: क्या मेहमान बाहर ही रहता है?", do: ["Smartphone0, Command Prompt।"], why: "हाँ। जवाब 192.168.20.1 से आता है, यानी router से। वह कहता है: नहीं पहुँच सकते। PC को यह संदेश दिखता ही नहीं।", say: ["दफ़्तर के PC तक, कृपया।", "यह दरवाज़ा मेहमानों के लिए बंद है।"] },
        { t: "काग़ज़ पर सबूत", do: ["Router0, CLI।"], why: "तीन डिवाइस के पास पता है। सब 203.0.113.1 बनकर बाहर जाते हैं। और GUESTS सूची ने ठीक चार संदेश रोके हैं। यह आप मालिक को दिखा सकते हैं।" },
        { t: "आपका पहला पूरा दफ़्तर", do: ["फ़ाइल सेव करें।"], why: "आज कोई नई command नहीं, फिर भी कुछ नया: ऐसा नेटवर्क जिसे एक असली छोटी कंपनी चला सकती है।" }
      ],
      fix: [["PC को 169.254 वाला पता मिलता है", "DHCP से जवाब नहीं आया। क्या router का g0/0 चालू है, और router वाला पोर्ट trunk है?"], ["मेहमान को Wi-Fi दिखता है पर पता नहीं मिलता", "Access point का पोर्ट VLAN 20 में होना चाहिए। फिर phone का Wi-Fi बंद करके चालू करें।"], ["Ping internet तक जाता है, पर नाम नहीं चलता", "PC को DNS server 203.0.113.10 चाहिए। वह DHCP pool से आता है। क्या server पर DNS चालू है?"], ["मेहमान ऑफ़िस तक पहुँच जाता है", "Access list, g0/0.20 पर in के साथ लगी हो, और deny वाली पंक्ति permit से ऊपर हो।"]],
      quiz: ["मालिक चाहता है कि मेहमान print कर सकें। कौन-सी एक पंक्ति काम करेगी, और कहाँ लगेगी?", "Deny वाली पंक्ति के ऊपर: permit tcp 192.168.20.0 0.0.0.255 host 192.168.10.22 eq 9100। तब मेहमान सिर्फ़ printer तक, और उसके print वाले port तक पहुँचते हैं, ऑफ़िस का बाक़ी सब बंद रहता है। पहले पूछ लें कि क्या सच में ज़रूरत है।"],
      test: [
        { q: "Staff और मेहमान के VLAN अलग क्यों हैं?", o: ["ताकि बीच में एक दरवाज़ा हो", "ताकि केबल लंबी हो", "रंग की वजह से"], w: "VLAN के बीच router तय करता है।" },
        { q: "PC को पता कौन देता है?", o: ["Router, DHCP से", "Printer", "Access point"], w: "हर VLAN के लिए एक pool है।" },
        { q: "हमारे ऑफ़िस को कितने public पते चाहिए?", o: ["एक", "चार", "हर डिवाइस के लिए एक"], w: "NAT से सब उसे बाँटते हैं।" },
        { q: "मेहमान क्या कर सकता है?", o: ["सिर्फ़ internet चला सकता है", "Print कर सकता है", "फ़ाइलें पढ़ सकता है"], w: "बाक़ी सब access list रोकती है।" },
        { q: "असली project में सबसे पहले क्या आता है?", o: ["VLAN और पतों की योजना", "केबल", "बिल"], w: "छोटी तालिका कई घंटे बचाती है।" }
      ],
      ask: [
        ["छोटे ऑफ़िस के नेटवर्क की योजना कैसे शुरू करेंगे?", "पहले पूछें: कितने लोग और डिवाइस, कौन-से program, कैसे मेहमान, कितनी बढ़त, कितना पैसा, क्या कितनी देर बंद रह सकता है। फिर VLAN और पते, फिर डिवाइस, फिर सुरक्षा, और आख़िर में documentation।"],
        ["यहाँ router-on-a-stick काफ़ी क्यों है?", "VLAN के बीच traffic कम है। वह सब एक ही केबल से दो बार गुज़रता है, इसलिए वहाँ भीड़ हो सकती है। ज़्यादा traffic हो, तो layer 3 switch बेहतर है।"],
        ["DHCP से कौन-से पते बाहर रखेंगे, और क्यों?", "Router, server, printer और access point के। उन्हें पक्के पते चाहिए, ताकि वे हमेशा मिलें। Printer के लिए DHCP reservation और भी अच्छा है।"],
        ["असली ऑफ़िस के लिए यहाँ क्या कमी है?", "Backup, update होने वाला firewall, UPS, दूसरी internet line या mobile backup, log, बदलते guest पासवर्ड वाला मज़बूत Wi-Fi, और बंद किए हुए ख़ाली पोर्ट।"],
        ["ग्राहक को कैसे साबित करेंगे कि मेहमान अलग हैं?", "लिखित जाँच से: guest Wi-Fi से ऑफ़िस के हर डिवाइस पर ping और web, और access list के counter पर नज़र। दोनों handover के काग़ज़ में जाते हैं।"],
        ["Documentation में क्या होना चाहिए?", "एक नक़्शा, VLAN और पतों की तालिका, switch के पोर्ट की सूची, सेव की हुई configuration, internet कंपनी का संपर्क, और पासवर्ड कहाँ रखे हैं, पर पासवर्ड ख़ुद नहीं।"]
      ]
    },
    bn: {
      title: "ছোট অফিস", goal: "একটি পুরো অফিস বানান: PC, printer, internet আর অতিথিদের Wi-Fi, যা থেকে অফিসের কিছুই দেখা যায় না।",
      example: "দুই ঘরের একজন tax পরামর্শদাতা। মক্কেলরা বাইরে বসে Wi-Fi চালান, কিন্তু ফাইল যেন কখনও না দেখেন।", need: "একটি 2911 router, একটি 2960 switch, একটি access point, একটি PC, একটি printer, একটি server আর একটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "এতদিন প্রতিটি Lab ছিল একটি যন্ত্র: VLAN, NAT, নিয়মের তালিকা। আসল অফিসে কেউ VLAN চায় না। তারা বলে: কাজ করব, print করব, মক্কেলদের Wi-Fi দেব, আর সব যেন নিরাপদ হয়। আজ থেকে আপনি যন্ত্রগুলি একসঙ্গে জোড়েন।", w: ["কাজ আর print", "মক্কেলদের Wi-Fi", "আর সব নিরাপদ"] },
        { t: "ডাক্তারের waiting room", say: "ডাক্তারের চেম্বারের কথা ভাবুন। একটি সদর দরজা, একটি বারান্দা। কিন্তু রোগীরা বসেন waiting room-এ, আর ফাইল থাকে অফিসে। মাঝের দরজা বন্ধ। সবাই একই বাড়িতে, তবু প্রত্যেকে নিজের ঘরে থাকে।", w: ["Waiting room", "অফিস", "এক বাড়ি, বন্ধ দরজা"] },
        { t: "কোন ইচ্ছার জন্য কোন যন্ত্র?", say: "দুটি ঘর মানে দুটি VLAN। ঠিকানা DHCP দিয়ে নিজেই আসে। Internet কোম্পানির একটি ঠিকানা NAT দিয়ে সবাই ভাগ করে। আর বন্ধ দরজা হলো access list। চারটিই আপনি জানেন। নতুন শুধু এই যে, এরা একসঙ্গে কাজ করে।", w: ["দুটি ঘর: VLAN", "ঠিকানা: DHCP", "একটি ঠিকানা: NAT", "বন্ধ দরজা: ACL"] },
        { t: "আগে কাগজে পরিকল্পনা", say: "ভালো ইঞ্জিনিয়ার কেবলে হাত দেওয়ার আগে একটি ছোট ছক লেখেন। কর্মীরা VLAN দশ, পান দশের ঠিকানা। অতিথিরা VLAN কুড়ি, পান কুড়ির ঠিকানা। সবখানে একই সংখ্যা, যাতে রাতে কাউকে খুঁজতে না হয়।", w: ["Staff: VLAN 10, 192.168.10.x", "অতিথি: VLAN 20, 192.168.20.x"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে switch আর router, তারপর Wi-Fi। এরপর চারটি প্রশ্ন পরীক্ষা করি: কর্মীরা print করতে পারেন কি, তাঁরা internet-এ আছেন কি, অতিথি internet-এ আছেন কি, আর অতিথি বাইরেই থাকেন কি।", w: ["Switch আর router", "অতিথিদের Wi-Fi", "Staff: print, internet", "অতিথি: শুধু internet"] }
      ],
      steps: [
        { t: "টেবিলে পুরো অফিস", do: ["Router 2911, Switch 2960, Access Point, PC, Printer, Smartphone আর একটি Server।", "Router0 G0/0 থেকে Switch0 G0/1। Router0 G0/1 থেকে Server।", "PC Fa0/1-এ, Printer Fa0/2-তে, Access Point Fa0/3-তে।"], why: "বাঁদিকের server internet সাজে। ডানদিকের সবটাই আমাদের অফিস।" },
        { t: "Switch-এ দুটি ঘর", do: ["Switch0, CLI। Text-টি paste করুন।"], why: "পোর্ট 1 আর 2 কর্মীদের, পোর্ট 3 অতিথিদের। সব খালি পোর্ট বন্ধ, যাতে কেউ লুকিয়ে ডিভাইস লাগাতে না পারে।" },
        { t: "Router চারটি কাজ করে", do: ["Router0, CLI। Text-টি paste করুন।"], why: "সে দুটি ঘর জোড়ে, ঠিকানা দেয়, একটি public ঠিকানা সবাইকে ভাগ করে দেয়, আর দরজা পাহারা দেয়। GUESTS তালিকাটি অতিথিদের দিকে লাগানো।" },
        { t: "Internet-এ একটি নাম", do: ["Server0: ঠিকানা 203.0.113.10, mask 255.255.255.0, gateway 203.0.113.1", "Services, DNS: On। Name www.shop.com, address 203.0.113.10। Add।"], why: "এবার internet-এ একটি website আছে, আর তার একটি নামও আছে।" },
        { t: "অতিথিদের Wi-Fi", do: ["Access Point0, Config, Port 1।", "SSID Guest, WPA2-PSK, pass phrase guest-2026"], why: "অতিথিরাও একটি পাসওয়ার্ড পান। মালিক প্রতি মাসে সেটি বদলাতে পারেন, অফিসে হাত না দিয়েই।" },
        { t: "অতিথি ভিতরে আসেন", do: ["Smartphone0, Config, Wireless0: SSID Guest, WPA2-PSK, guest-2026", "IP Configuration: DHCP"], why: "Phone পায় 192.168.20.21। 20 সংখ্যাটিই বলে দেয়: ইনি অতিথি।", say: ["আমার একটি ঠিকানা চাই।", "আপনি পেলেন 192.168.20.21।"] },
        { t: "কর্মীর PC", do: ["PC0, Desktop, IP Configuration: DHCP"], why: "একই router, কিন্তু অন্য ঘর: 192.168.10.21। Router VLAN দেখে ঠিক pool বেছে নেয়।", say: ["আমার একটি ঠিকানা চাই।", "আমি এগিয়ে দিচ্ছি।", "আপনি পেলেন 192.168.10.21।"] },
        { t: "Printer", do: ["Printer0, Config, FastEthernet0: DHCP"], why: "সে পায় 192.168.10.22। আসল অফিসে printer-কে বাঁধা ঠিকানা দেয়, যাতে PC-রা সবসময় তাকে খুঁজে পায়।" },
        { t: "প্রশ্ন 1: কর্মীরা কি print করতে পারেন?", do: ["PC0, Command Prompt।"], why: "হ্যাঁ, চারে চার। দুজনেই একই ঘরে, তাই router লাগেই না।", say: ["Printer-এর কাছে, দয়া করে।", "আপনার একটি বার্তা আছে।", "আমি তৈরি।"] },
        { t: "প্রশ্ন 2: কর্মীরা কি internet পান?", do: ["PC0, Web Browser: http://www.shop.com"], why: "পেজ খোলে, নাম দিয়েই খোলে। মানে DHCP, DNS, routing আর NAT সব একসাথে চলছে।", say: ["www.shop.com-এর পেজ, দয়া করে।", "আমি আমার public ঠিকানা দিয়ে জিজ্ঞেস করি।", "এই নিন পেজ।"] },
        { t: "প্রশ্ন 3: অতিথি কি internet পান?", do: ["Smartphone0, Command Prompt।"], why: "হ্যাঁ। অতিথি অপেক্ষার ঘরে বসে খবর পড়তে পারেন।", say: ["Internet-এ, দয়া করে।", "অবশ্যই। এগিয়ে যান।", "নমস্কার!"] },
        { t: "প্রশ্ন 4: অতিথি কি বাইরেই থাকেন?", do: ["Smartphone0, Command Prompt।"], why: "হ্যাঁ। উত্তর আসে 192.168.20.1 থেকে, মানে router থেকে। সে বলে: পৌঁছানো যাবে না। PC বার্তাটি দেখতেই পায় না।", say: ["অফিসের PC-র কাছে, দয়া করে।", "এই দরজা অতিথিদের জন্য বন্ধ।"] },
        { t: "কাগজে প্রমাণ", do: ["Router0, CLI।"], why: "তিনটি ডিভাইসের ঠিকানা আছে। সবাই 203.0.113.1 হয়ে বাইরে যায়। আর GUESTS তালিকা ঠিক চারটি বার্তা আটকেছে। এটি মালিককে দেখাতে পারেন।" },
        { t: "আপনার প্রথম পুরো অফিস", do: ["ফাইল সেভ করুন।"], why: "আজ নতুন কোনো command নেই, তবু নতুন কিছু হলো: এমন নেটওয়ার্ক, যা একটি আসল ছোট কোম্পানি চালাতে পারে।" }
      ],
      fix: [["PC পায় 169.254 ঠিকানা", "DHCP-র উত্তর আসেনি। Router-এর g0/0 চালু তো, আর router-এর দিকের পোর্টটি trunk তো?"], ["অতিথি Wi-Fi দেখেন, কিন্তু ঠিকানা পান না", "Access point-এর পোর্ট VLAN 20-তে থাকতে হবে। তারপর phone-এর Wi-Fi বন্ধ করে চালু করুন।"], ["Ping internet-এ যায়, কিন্তু নাম কাজ করে না", "PC-র DNS server 203.0.113.10 দরকার। সেটি DHCP pool থেকে আসে। Server-এ DNS চালু তো?"], ["অতিথি অফিসে পৌঁছে যান", "Access list g0/0.20-তে in দিয়ে লাগানো থাকবে, আর deny লাইনটি permit-এর উপরে থাকবে।"]],
      quiz: ["মালিক চান অতিথিরা print করতে পারুন। কোন একটি লাইনে হবে, আর কোথায় বসবে?", "Deny লাইনের উপরে: permit tcp 192.168.20.0 0.0.0.255 host 192.168.10.22 eq 9100। তখন অতিথিরা শুধু printer-এ, আর তার print port-এ পৌঁছান, অফিসের বাকি সব বন্ধ থাকে। আগে জিজ্ঞেস করুন, সত্যিই দরকার কি না।"],
      test: [
        { q: "Staff আর অতিথির VLAN আলাদা কেন?", o: ["যাতে মাঝে একটি দরজা থাকে", "যাতে কেবল লম্বা হয়", "রঙের জন্য"], w: "VLAN-এর মাঝে router ঠিক করে।" },
        { q: "PC-কে ঠিকানা কে দেয়?", o: ["Router, DHCP দিয়ে", "Printer", "Access point"], w: "প্রতিটি VLAN-এর জন্য একটি pool আছে।" },
        { q: "আমাদের অফিসের কটি public ঠিকানা লাগে?", o: ["একটি", "চারটি", "প্রতিটি ডিভাইসের একটি"], w: "NAT দিয়ে সবাই ভাগ করে।" },
        { q: "অতিথি কী করতে পারেন?", o: ["শুধু internet ব্যবহার", "Print", "ফাইল পড়া"], w: "বাকি সব access list আটকায়।" },
        { q: "আসল project-এ সবার আগে কী আসে?", o: ["VLAN আর ঠিকানার পরিকল্পনা", "কেবল", "বিল"], w: "ছোট একটি ছক অনেক ঘণ্টা বাঁচায়।" }
      ],
      ask: [
        ["ছোট অফিসের নেটওয়ার্কের পরিকল্পনা শুরু করবেন কীভাবে?", "আগে জিজ্ঞেস করুন: কত মানুষ আর ডিভাইস, কোন program, কেমন অতিথি, কতটা বাড়বে, কত টাকা, কী কতক্ষণ বন্ধ থাকতে পারে। তারপর VLAN আর ঠিকানা, তারপর ডিভাইস, তারপর নিরাপত্তা, আর শেষে documentation।"],
        ["এখানে router-on-a-stick যথেষ্ট কেন?", "VLAN-এর মাঝে traffic কম। সবটাই এক কেবল দিয়ে দুবার যায়, তাই সেখানে ভিড় হতে পারে। Traffic বেশি হলে layer 3 switch ভালো।"],
        ["DHCP থেকে কোন ঠিকানা বাদ রাখবেন, আর কেন?", "Router, server, printer আর access point-এর। এদের বাঁধা ঠিকানা চাই, যাতে সবসময় পাওয়া যায়। Printer-এর জন্য DHCP reservation আরও ভালো।"],
        ["আসল অফিসের জন্য এখানে কী নেই?", "Backup, update হওয়া firewall, UPS, দ্বিতীয় internet line বা mobile backup, log, বদলানো guest পাসওয়ার্ডের শক্ত Wi-Fi, আর বন্ধ করা খালি পোর্ট।"],
        ["মক্কেলকে কীভাবে প্রমাণ দেবেন যে অতিথিরা আলাদা?", "লিখিত পরীক্ষা দিয়ে: guest Wi-Fi থেকে অফিসের প্রতিটি ডিভাইসে ping আর web, আর access list-এর counter দেখা। দুটিই handover-এর কাগজে যায়।"],
        ["Documentation-এ কী থাকবে?", "একটি নকশা, VLAN আর ঠিকানার ছক, switch-এর পোর্টের তালিকা, সেভ করা configuration, internet কোম্পানির যোগাযোগ, আর পাসওয়ার্ড কোথায় রাখা, কিন্তু পাসওয়ার্ড নিজে নয়।"]
      ]
    }
  };
}
