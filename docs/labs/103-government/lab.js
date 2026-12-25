{
  const A = ["Gov", "Floor", "Server0", "Kiosk", "Tax", "Admin", "link", "Server0.ip"], F = [...A, "Kiosk.ip", "Tax.ip", "Admin.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Government office", goal: "Give visitors, the tax office and the administrators exactly what they need, and write down every login.",
    example: "In the hall of the town office stands a computer for everybody. You can look up the forms there. The tax papers of your neighbour you cannot see.", need: "One 2911 router, one 2960 switch, one server and three PCs",
    file: "103-government.pkt", audio: true, z: 0.74,
    nodes: { Server0: { x: 85, y: 186, kind: "server", ip: "10.8.99.10" }, Gov: { x: 200, y: 104, kind: "router" }, Floor: { x: 330, y: 140, kind: "switch" }, Kiosk: { x: 545, y: 104, kind: "pc", ip: "10.8.10.21" }, Tax: { x: 645, y: 140, kind: "pc", ip: "10.8.20.21" }, Admin: { x: 545, y: 186, kind: "pc", ip: "10.8.30.21" } },
    links: [["Gov", "Floor"], ["Floor", "Server0"], ["Floor", "Kiosk"], ["Floor", "Tax"], ["Floor", "Admin"]],
    idea: [
      { t: "Why do we need this?", say: "An office of the state keeps papers about all of us: income, address, family. Strangers walk through the same building every day. So the network must answer two questions at any time: who may see this, and who has seen it?", w: ["Papers of all people", "Who may see it?", "Who has seen it?"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 9 }] },
      { t: "The visitor book", say: "Think of the guard at the gate. He asks for your name, he checks a list, and he gives you a badge for one floor. And he writes the time into his book. If a paper is missing later, the book tells who was there.", w: ["Who are you?", "Where may you go?", "Write it down"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 7 }] },
      { t: "Three letters A", say: "Engineers call this AAA. Authentication: who are you? Authorization: what may you do? Accounting: what did you do? The names stand on one server. When somebody leaves the office, you delete one line, and all doors are closed.", w: ["Authentication", "Authorization", "Accounting"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 6 }] },
      { t: "As little as possible", say: "The visitor computer opens the public page and nothing more. The tax office uses only the encrypted page. Only the administrators may log in to the router. This is called least privilege: everybody gets as little as possible, and still enough for the work.", w: ["Visitor: http", "Tax office: https", "Admin: the router"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 0.5 }, { k: "row", x: 110, y: 200, t: 1, at: 3 }, { k: "row", x: 110, y: 290, t: 2, at: 5 }] },
      { t: "Our plan", say: "We make four networks in one building and close all spare sockets. Then the server gets the list of names. We test each place: what works, and what must not work. At the end we read the diary.", w: ["Four networks", "The list of names", "Test every place", "Read the diary"],
        draw: [{ k: "row", y: 85, t: 0, at: 1 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "One building, four networks", img: "01-network", hi: [31, 261, 331, 299], show: A, do: ["One Router 2911, one Switch 2960: G0/0 to Gi0/1.", "PC0, the visitor computer, at Fa0/1. PC1, the tax office, at Fa0/2. PC2, the admin, at Fa0/3.", "Server0 at Fa0/4."], why: "All hang on the same switch. Only the VLANs separate them." },
      { t: "Four VLANs", img: "02-switch", hi: C(126, 232), show: A, do: ["Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Floor\nvlan 10\nname KIOSK\nvlan 20\nname TAX\nvlan 30\nname ADMIN\nvlan 99\nname SERVERS\nint fa0/1\nswitchport mode access\nswitchport access vlan 10\nspanning-tree portfast\nint fa0/2\nswitchport mode access\nswitchport access vlan 20\nspanning-tree portfast\nint fa0/3\nswitchport mode access\nswitchport access vlan 30\nspanning-tree portfast\nint fa0/4\nswitchport mode access\nswitchport access vlan 99\nspanning-tree portfast\nint gi0/1\nswitchport mode trunk\nint range fa0/5 - 24 , gi0/2\nshutdown\nend\nwrite", why: "10 for visitors, 20 for the tax office, 30 for the admins, 99 for the servers." },
      { t: "Close all spare sockets", img: "03-ports-off", hi: C(62, 268), show: A, do: ["Look at the end of the same text."], why: "Fa0/5 to Fa0/24 and Gi0/2 are down. A stranger who finds a socket in the hall gets nothing." },
      { t: "The router with two lists", img: "04-router", hi: C(85, 312), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Gov\nint g0/0\nno shutdown\nint g0/0.10\nencapsulation dot1Q 10\nip address 10.8.10.1 255.255.255.0\nint g0/0.20\nencapsulation dot1Q 20\nip address 10.8.20.1 255.255.255.0\nint g0/0.30\nencapsulation dot1Q 30\nip address 10.8.30.1 255.255.255.0\nint g0/0.99\nencapsulation dot1Q 99\nip address 10.8.99.1 255.255.255.0\nexit\nip dhcp excluded-address 10.8.10.1 10.8.10.20\nip dhcp excluded-address 10.8.20.1 10.8.20.20\nip dhcp excluded-address 10.8.30.1 10.8.30.20\nip dhcp pool KIOSK\nnetwork 10.8.10.0 255.255.255.0\ndefault-router 10.8.10.1\nip dhcp pool TAX\nnetwork 10.8.20.0 255.255.255.0\ndefault-router 10.8.20.1\nip dhcp pool ADMIN\nnetwork 10.8.30.0 255.255.255.0\ndefault-router 10.8.30.1\nexit\nip access-list extended KIOSK\npermit udp any any eq bootps\npermit tcp any host 10.8.99.10 eq www\ndeny ip any any\nip access-list extended TAX\npermit udp any any eq bootps\npermit tcp any host 10.8.99.10 eq 443\ndeny ip any any\nint g0/0.10\nip access-group KIOSK in\nint g0/0.20\nip access-group TAX in\nend\nwrite", why: "KIOSK permits only http to the server. TAX permits only https. Both may ask for an address, all the rest is denied." },
      { t: "The server room", img: "05-server-ip", hi: [418, 164, 654, 124], show: A, do: ["Server0: 10.8.99.10, mask 255.255.255.0, gateway 10.8.99.1", "Services, HTTP: heading City office."], why: "This server has three jobs today: the page, the list of names and the diary." },
      { t: "The list of names", img: "06-aaa", hi: [570, 256, 502, 370], show: A, do: ["Services, AAA: On. Client Gov, IP 10.8.99.1, secret gov-key, type Tacacs. Add.", "Users asha and ravi, each with an own password. Add.", "Services, Syslog: On."], why: "Every person has an own name. If two people share one, the diary is worthless." },
      { t: "The router asks the server", img: "07-login", hi: C(112, 268), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nip domain-name gov.lab\ncrypto key generate rsa\n1024\nip ssh version 2\nusername local secret Local-2026\naaa new-model\ntacacs-server host 10.8.99.10 key gov-key\naaa authentication login default group tacacs+ local\naccess-list 5 permit 10.8.30.0 0.0.0.255\nline vty 0 4\naccess-class 5 in\ntransport input ssh\nlogin authentication default\nexit\nlogin on-success log\nlogin on-failure log\nlogging host 10.8.99.10\nservice timestamps log datetime msec\nend\nwrite", why: "Group tacacs+ local: first the server, and only if it is silent the own list. Access-class 5: only from the network of the admins. SSH, no Telnet." },
      { t: "The computer in the hall", img: "08-kiosk-ip", hi: [418, 170, 654, 130], show: F, do: ["PC0, IP Configuration: DHCP."], why: "10.8.10.21. The third number tells the network: visitors." },
      { t: "The public page", img: "09-kiosk-page", hi: [418, 104, 654, 134], show: F, do: ["PC0, Web Browser: http://10.8.99.10"], why: "The visitor can read the forms. That is all he needs.",
        flow: [["Kiosk", "Floor", "HTTP", "The forms, please.", "req", ["Kiosk", "Server0", "80"]], ["Floor", "Gov", "HTTP", "May the visitor do this?", "req", ["Kiosk", "Server0", "KIOSK"]], ["Server0", "Floor", "HTTP", "Welcome to the city office!", "rep", ["Server0", "Kiosk", "200 OK"]]] },
      { t: "But not the tax page", img: "10-kiosk-no", hi: [418, 104, 654, 54], show: F, do: ["PC0, Web Browser: https://10.8.99.10"], why: "Request Timeout. Same server, other door: port 443 is not for visitors." },
      { t: "The tax office", img: "11-tax-ip", hi: [418, 170, 654, 130], show: F, do: ["PC1, IP Configuration: DHCP."], why: "10.8.20.21, another network, other rules." },
      { t: "Only with encryption", img: "12-tax-page", hi: [418, 104, 654, 134], show: F, do: ["PC1, Web Browser: https://10.8.99.10"], why: "Tax papers must never travel as open text through the house." },
      { t: "The admin's PC", img: "13-admin-ip", hi: [418, 170, 654, 130], show: F, do: ["PC2, IP Configuration: DHCP."], why: "10.8.30.21. Only this network may knock at the router." },
      { t: "Asha logs in", img: "14-admin-ssh", hi: P(80, 180), show: F, do: ["PC2, Command Prompt. First type a wrong password on purpose, then the right one."], cmd: "ssh -l asha 10.8.30.1\nshow users", why: "The router knows no Asha. It asked the server. Show users tells who is inside now.",
        flow: [["Admin", "Floor", "SSH", "I am Asha. Here is my password.", "req", ["Admin", "Gov", "SSH"]], ["Gov", "Floor", "TACACS+", "Do you know Asha?", "req", ["Gov", "Server0", "49"]], ["Server0", "Floor", "TACACS+", "Yes, the password is right.", "rep", ["Server0", "Gov", "PASS"]], ["Gov", "Floor", "SSH", "Welcome, Asha.", "rep", ["Gov", "Admin", "SSH"]]] },
      { t: "The diary knows it", img: "15-diary", hi: [560, 184, 512, 82], show: F, do: ["Server0, Services, Syslog."], why: "LOGIN_FAILED and six seconds later LOGIN_SUCCESS. One wrong password is a typing mistake. A hundred are an attack." },
      { t: "The hall tries it too", img: "16-kiosk-no-ssh", hi: P(80, 180), show: F, do: ["PC0, Command Prompt."], cmd: "ssh -l asha 10.8.10.1\nping 10.8.20.21", why: "No login, no way to the tax office. Even with the right password it would not work from here.",
        flow: [["Kiosk", "Floor", "SSH", "I am Asha too!", "req", ["Kiosk", "Gov", "SSH"]], ["Floor", "Gov", "SSH", "Not from the hall. Stop.", "req", ["Kiosk", "Gov", "deny"]]] },
      { t: "Proof for the inspector", img: "17-counters", hi: C(182, 306), show: F, do: ["Router0, CLI."], cmd: "show access-lists\nshow ip dhcp binding", why: "28 packets from the hall were refused, none from the tax office. An audit wants exactly such numbers." },
      { t: "The office opens", img: "18-done", hi: [31, 261, 331, 299], show: F, do: ["All lights are green. Save the file."], why: "Three places, three sets of rules, one diary. This is how you build trust." }
    ],
    fix: [["The login always fails", "Is the key on the router the same as the secret on the server? Is the client IP 10.8.99.1, the address nearest to the server?"], ["A PC gets no address", "The line permit udp any any eq bootps must stand first in the list."], ["The router does not accept SSH", "It needs a domain name and the RSA key first. Look with show ip ssh."], ["The diary stays empty", "Is Syslog On at the server? Does the router have logging host and login on-failure log?"]],
    quiz: ["Ravi leaves the office on Friday. What do you do, and why is it so quick?", "Delete the user ravi on the AAA server. All routers and switches ask this server, so all doors are closed with one line. Also change the shared key and the local emergency password if he knew them."],
    test: [
      { q: "What does least privilege mean?", o: ["Everybody gets only what the work needs", "The boss gets everything", "Nobody gets anything"], a: 0, w: "Less access means less damage." },
      { q: "Where are the names of the users kept?", o: ["On the AAA server", "On each PC", "On the switch"], a: 0, w: "So one change is enough for the whole building." },
      { q: "What happens when the AAA server is off?", o: ["The router uses its own local list", "Everybody may come in", "The router stops"], a: 0, w: "That is the word local at the end of the line." },
      { q: "Why does SSH from the hall fail?", o: ["Only the network of the admins is allowed", "The password is wrong", "The cable is broken"], a: 0, w: "The rule looks at the place before the name." },
      { q: "Why must each person have an own login?", o: ["So that the diary tells who it was", "So that it looks nice", "To save time"], a: 0, w: "With shared names nobody can prove anything." }
    ],
    ask: [
      ["TACACS+ or RADIUS for routers?", "TACACS+ for the administration of devices: it encrypts the whole packet and can permit each single command. RADIUS for users at Wi-Fi and switch ports, because of 802.1X."],
      ["Why keep a local user as well?", "For the emergency: if the server cannot be reached, you must still get in. Keep this password sealed, and let the log tell each use."],
      ["What does zero trust mean?", "No place in the network is trusted by itself. Each access is checked: who, with which device, for what. Our lists are only a first step."],
      ["How do you protect the logs themselves?", "Send them at once to another server, give only few people the right to read and nobody the right to change, keep the time with NTP, and save copies."],
      ["A visitor plugs a laptop into the hall socket. What stops them?", "Unused ports are shut down. On the used one port security or 802.1X checks the device, and the KIOSK list limits what is possible anyway."],
      ["What is the difference between authorization and authentication?", "Authentication proves who you are. Authorization decides what you may do. You can be known and still not be allowed."]
    ],
    hi: {
      title: "सरकारी दफ़्तर", goal: "आने वालों, tax विभाग और admin को ठीक उतना ही दें जितना चाहिए, और हर login लिखकर रखें।",
      example: "नगर दफ़्तर के हॉल में सबके लिए एक computer रखा है। आप वहाँ form देख सकते हैं। पड़ोसी के tax के काग़ज़ नहीं देख सकते।", need: "एक 2911 router, एक 2960 switch, एक server और तीन PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "सरकारी दफ़्तर में हम सबके काग़ज़ होते हैं: कमाई, पता, परिवार। उसी इमारत में रोज़ अजनबी आते-जाते हैं। इसलिए नेटवर्क को हर समय दो सवालों का जवाब देना होता है: यह कौन देख सकता है, और किसने देखा?", w: ["सब लोगों के काग़ज़", "कौन देख सकता है?", "किसने देखा?"] },
        { t: "आने वालों का रजिस्टर", say: "दरवाज़े का पहरेदार सोचिए। वह नाम पूछता है, सूची देखता है, और एक ही मंज़िल का badge देता है। और अपने रजिस्टर में समय लिखता है। बाद में कोई काग़ज़ न मिले, तो रजिस्टर बताता है कि कौन आया था।", w: ["आप कौन हैं?", "कहाँ जा सकते हैं?", "लिख लो"] },
        { t: "तीन अक्षर A", say: "इंजीनियर इसे AAA कहते हैं। Authentication: आप कौन हैं? Authorization: आप क्या कर सकते हैं? Accounting: आपने क्या किया? सारे नाम एक server पर हैं। कोई नौकरी छोड़े, तो एक लाइन हटाओ, और सब दरवाज़े बंद।", w: ["Authentication", "Authorization", "Accounting"] },
        { t: "जितना कम हो सके", say: "आने वालों का computer सिर्फ़ public पन्ना खोलता है। Tax विभाग सिर्फ़ encrypted पन्ना इस्तेमाल करता है। Router में सिर्फ़ admin login कर सकते हैं। इसे least privilege कहते हैं: सबको कम से कम, पर काम के लिए काफ़ी।", w: ["आगंतुक: http", "Tax विभाग: https", "Admin: router"] },
        { t: "हमारी योजना", say: "एक इमारत में चार नेटवर्क बनाते हैं और सारे ख़ाली socket बंद करते हैं। फिर server को नामों की सूची मिलती है। हर जगह जाँचते हैं: क्या चलता है, और क्या नहीं चलना चाहिए। आख़िर में डायरी पढ़ते हैं।", w: ["चार नेटवर्क", "नामों की सूची", "हर जगह जाँचें", "डायरी पढ़ें"] }
      ],
      steps: [
        { t: "एक इमारत, चार नेटवर्क", do: ["एक Router 2911, एक Switch 2960: G0/0 से Gi0/1।", "PC0, आने वालों का computer, Fa0/1 पर। PC1, tax विभाग, Fa0/2 पर। PC2, admin, Fa0/3 पर।", "Server0 Fa0/4 पर।"], why: "सब एक ही switch पर हैं। उन्हें सिर्फ़ VLAN अलग करते हैं।" },
        { t: "चार VLAN", do: ["Switch0, CLI। यह text paste करें।"], why: "10 आने वालों के लिए, 20 tax विभाग, 30 admin, 99 server के लिए।" },
        { t: "सारे ख़ाली socket बंद", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "Fa0/5 से Fa0/24 और Gi0/2 बंद हैं। हॉल में socket पाने वाले अजनबी को कुछ नहीं मिलता।" },
        { t: "दो list वाला router", do: ["Router0, CLI। यह text paste करें।"], why: "KIOSK सिर्फ़ server तक http की अनुमति देती है। TAX सिर्फ़ https की। दोनों पता माँग सकते हैं, बाक़ी सब मना है।" },
        { t: "Server का कमरा", do: ["Server0: 10.8.99.10, mask 255.255.255.0, gateway 10.8.99.1", "Services, HTTP: शीर्षक City office।"], why: "इस server के आज तीन काम हैं: पन्ना, नामों की सूची और डायरी।" },
        { t: "नामों की सूची", do: ["Services, AAA: On। Client Gov, IP 10.8.99.1, secret gov-key, type Tacacs। Add।", "User asha और ravi, दोनों का अपना password। Add।", "Services, Syslog: On।"], why: "हर व्यक्ति का अपना नाम है। दो लोग एक नाम बाँटें, तो डायरी बेकार है।" },
        { t: "Router server से पूछता है", do: ["Router0, CLI। यह text paste करें।"], why: "Group tacacs+ local: पहले server, और वह चुप रहे तभी अपनी सूची। Access-class 5: सिर्फ़ admin के नेटवर्क से। SSH, Telnet नहीं।" },
        { t: "हॉल का computer", do: ["PC0, IP Configuration: DHCP।"], why: "10.8.10.21। तीसरा नंबर नेटवर्क बताता है: आने वाले।" },
        { t: "Public पन्ना", do: ["PC0, Web Browser: http://10.8.99.10"], why: "आगंतुक form पढ़ सकता है। उसे बस इतना ही चाहिए।", say: ["Form का पन्ना, कृपया।", "क्या आगंतुक को यह अनुमति है?", "नगर दफ़्तर में स्वागत है!"] },
        { t: "पर tax वाला पन्ना नहीं", do: ["PC0, Web Browser: https://10.8.99.10"], why: "Request Timeout। वही server, दूसरा दरवाज़ा: port 443 आने वालों के लिए नहीं है।" },
        { t: "Tax विभाग", do: ["PC1, IP Configuration: DHCP।"], why: "10.8.20.21, अलग नेटवर्क, अलग नियम।" },
        { t: "सिर्फ़ encryption के साथ", do: ["PC1, Web Browser: https://10.8.99.10"], why: "Tax के काग़ज़ इमारत में कभी खुले text में नहीं जाने चाहिए।" },
        { t: "Admin का PC", do: ["PC2, IP Configuration: DHCP।"], why: "10.8.30.21। Router का दरवाज़ा सिर्फ़ यही नेटवर्क खटखटा सकता है।" },
        { t: "Asha login करती है", do: ["PC2, Command Prompt। पहले जानबूझकर ग़लत password लिखें, फिर सही।"], why: "Router किसी Asha को नहीं जानता। उसने server से पूछा। Show users बताता है कि अभी अंदर कौन है।", say: ["मैं Asha हूँ। यह मेरा password है।", "क्या आप Asha को जानते हैं?", "हाँ, password सही है।", "स्वागत है, Asha।"] },
        { t: "डायरी को सब पता है", do: ["Server0, Services, Syslog।"], why: "LOGIN_FAILED और छह सेकंड बाद LOGIN_SUCCESS। एक ग़लत password टाइप की भूल है। सौ बार हो, तो हमला।" },
        { t: "हॉल से भी कोशिश", do: ["PC0, Command Prompt।"], why: "न login, न tax विभाग तक रास्ता। सही password हो, तब भी यहाँ से नहीं चलेगा।", say: ["मैं भी Asha हूँ!", "हॉल से नहीं। रुकिए।"] },
        { t: "जाँच अधिकारी के लिए सबूत", do: ["Router0, CLI।"], why: "हॉल से 28 packet रोके गए, tax विभाग से एक भी नहीं। Audit को ठीक ऐसे ही आँकड़े चाहिए।" },
        { t: "दफ़्तर खुलता है", do: ["सारी बत्तियाँ हरी हैं। फ़ाइल सेव करें।"], why: "तीन जगहें, तीन तरह के नियम, एक डायरी। भरोसा ऐसे ही बनता है।" }
      ],
      fix: [["Login हर बार नाकाम", "क्या router की key और server का secret एक हैं? क्या client IP 10.8.99.1 है, यानी server के सबसे पास वाला पता?"], ["PC को पता नहीं मिलता", "permit udp any any eq bootps वाली लाइन list में सबसे पहले हो।"], ["Router SSH नहीं लेता", "पहले domain name और RSA key चाहिए। show ip ssh से देखें।"], ["डायरी ख़ाली रहती है", "क्या server पर Syslog On है? क्या router में logging host और login on-failure log है?"]],
      quiz: ["रवि शुक्रवार को नौकरी छोड़ता है। आप क्या करेंगे, और यह इतनी जल्दी क्यों हो जाता है?", "AAA server पर user ravi हटा दें। सारे router और switch इसी server से पूछते हैं, इसलिए एक लाइन से सब दरवाज़े बंद। अगर उसे साझा key और local password पता थे, तो वे भी बदलें।"],
      test: [
        { q: "Least privilege का मतलब क्या है?", o: ["सबको सिर्फ़ उतना जितना काम को चाहिए", "बॉस को सब कुछ", "किसी को कुछ नहीं"], w: "कम पहुँच, कम नुक़सान।" },
        { q: "User के नाम कहाँ रखे हैं?", o: ["AAA server पर", "हर PC पर", "Switch पर"], w: "इसलिए पूरी इमारत के लिए एक बदलाव काफ़ी है।" },
        { q: "AAA server बंद हो तो क्या होता है?", o: ["Router अपनी local सूची इस्तेमाल करता है", "सब अंदर आ सकते हैं", "Router रुक जाता है"], w: "लाइन के आख़िर का शब्द local यही है।" },
        { q: "हॉल से SSH क्यों नहीं चलता?", o: ["सिर्फ़ admin का नेटवर्क मान्य है", "Password ग़लत है", "केबल टूटी है"], w: "नियम नाम से पहले जगह देखता है।" },
        { q: "हर व्यक्ति का अपना login क्यों हो?", o: ["ताकि डायरी बताए कि कौन था", "ताकि अच्छा दिखे", "समय बचाने के लिए"], w: "साझे नाम से कुछ साबित नहीं होता।" }
      ],
      ask: [
        ["Router के लिए TACACS+ या RADIUS?", "Device के admin के लिए TACACS+: यह पूरा packet encrypt करता है और हर command की अलग अनुमति दे सकता है। Wi-Fi और switch port के user के लिए RADIUS, 802.1X की वजह से।"],
        ["फिर भी local user क्यों रखें?", "आपात स्थिति के लिए: server न मिले, तब भी अंदर जाना हो। यह password बंद लिफ़ाफ़े में रखें, और हर इस्तेमाल log में आए।"],
        ["Zero trust का मतलब क्या है?", "नेटवर्क की किसी जगह पर अपने आप भरोसा नहीं। हर पहुँच जाँची जाती है: कौन, किस device से, किस काम के लिए। हमारी list बस पहला क़दम है।"],
        ["Log को खुद कैसे बचाएँ?", "तुरंत दूसरे server पर भेजें, पढ़ने का हक़ कम लोगों को और बदलने का किसी को नहीं, NTP से समय सही रखें, और copy सँभालें।"],
        ["आगंतुक हॉल के socket में laptop लगाता है। उसे क्या रोकता है?", "ख़ाली port बंद हैं। इस्तेमाल वाले port पर port security या 802.1X device जाँचता है, और KIOSK list वैसे भी सीमा लगाती है।"],
        ["Authorization और authentication में क्या फ़र्क़ है?", "Authentication साबित करता है कि आप कौन हैं। Authorization तय करता है कि आप क्या कर सकते हैं। पहचान हो, फिर भी अनुमति न हो, यह हो सकता है।"]
      ]
    },
    bn: {
      title: "সরকারি অফিস", goal: "দর্শনার্থী, tax বিভাগ আর admin-দের ঠিক যতটুকু দরকার ততটুকুই দিন, আর প্রতিটি login লিখে রাখুন।",
      example: "পৌর অফিসের হলে সবার জন্য একটি computer আছে। সেখানে আপনি form দেখতে পারেন। প্রতিবেশীর tax-এর কাগজ দেখতে পারেন না।", need: "একটি 2911 router, একটি 2960 switch, একটি server আর তিনটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "সরকারি অফিসে আমাদের সবার কাগজ থাকে: আয়, ঠিকানা, পরিবার। একই বাড়িতে রোজ অচেনা মানুষ আসে যায়। তাই নেটওয়ার্ককে সবসময় দুটি প্রশ্নের উত্তর দিতে হয়: এটি কে দেখতে পারে, আর কে দেখেছে?", w: ["সবার কাগজপত্র", "কে দেখতে পারে?", "কে দেখেছে?"] },
        { t: "দর্শনার্থীর খাতা", say: "গেটের দারোয়ানের কথা ভাবুন। তিনি নাম জিজ্ঞেস করেন, তালিকা দেখেন, আর একটি তলার badge দেন। আর নিজের খাতায় সময় লেখেন। পরে কোনো কাগজ না পেলে খাতা বলে দেয় কে এসেছিল।", w: ["আপনি কে?", "কোথায় যেতে পারেন?", "লিখে রাখুন"] },
        { t: "তিনটি A অক্ষর", say: "ইঞ্জিনিয়াররা একে বলেন AAA। Authentication: আপনি কে? Authorization: আপনি কী করতে পারেন? Accounting: আপনি কী করেছেন? সব নাম একটি server-এ থাকে। কেউ চাকরি ছাড়লে একটি লাইন মুছুন, আর সব দরজা বন্ধ।", w: ["Authentication", "Authorization", "Accounting"] },
        { t: "যত কম সম্ভব", say: "দর্শনার্থীর computer শুধু public পাতা খোলে। Tax বিভাগ শুধু encrypted পাতা ব্যবহার করে। Router-এ শুধু admin-রা login করতে পারেন। একে বলে least privilege: সবাই পায় যত কম সম্ভব, কিন্তু কাজের জন্য যথেষ্ট।", w: ["দর্শনার্থী: http", "Tax বিভাগ: https", "Admin: router"] },
        { t: "আমাদের পরিকল্পনা", say: "এক বাড়িতে চারটি নেটওয়ার্ক বানাই আর সব খালি socket বন্ধ করি। তারপর server পায় নামের তালিকা। প্রতিটি জায়গা পরীক্ষা করি: কী চলে, আর কী চলা উচিত নয়। শেষে ডায়েরি পড়ি।", w: ["চারটি নেটওয়ার্ক", "নামের তালিকা", "সব জায়গা পরীক্ষা", "ডায়েরি পড়ুন"] }
      ],
      steps: [
        { t: "এক বাড়ি, চারটি নেটওয়ার্ক", do: ["একটি Router 2911, একটি Switch 2960: G0/0 থেকে Gi0/1।", "PC0, দর্শনার্থীর computer, Fa0/1-এ। PC1, tax বিভাগ, Fa0/2-তে। PC2, admin, Fa0/3-এ।", "Server0 Fa0/4-এ।"], why: "সবাই একই switch-এ আছে। শুধু VLAN তাদের আলাদা করে।" },
        { t: "চারটি VLAN", do: ["Switch0, CLI। Text-টি paste করুন।"], why: "10 দর্শনার্থীদের জন্য, 20 tax বিভাগ, 30 admin, 99 server-এর জন্য।" },
        { t: "সব খালি socket বন্ধ", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "Fa0/5 থেকে Fa0/24 আর Gi0/2 বন্ধ। হলে socket পেলেও অচেনা লোক কিছুই পায় না।" },
        { t: "দুটি list-এর router", do: ["Router0, CLI। Text-টি paste করুন।"], why: "KIOSK শুধু server-এ http-র অনুমতি দেয়। TAX শুধু https-এর। দুজনেই ঠিকানা চাইতে পারে, বাকি সব মানা।" },
        { t: "Server-এর ঘর", do: ["Server0: 10.8.99.10, mask 255.255.255.0, gateway 10.8.99.1", "Services, HTTP: শিরোনাম City office।"], why: "এই server-এর আজ তিনটি কাজ: পাতা, নামের তালিকা আর ডায়েরি।" },
        { t: "নামের তালিকা", do: ["Services, AAA: On। Client Gov, IP 10.8.99.1, secret gov-key, type Tacacs। Add।", "User asha আর ravi, দুজনের নিজের password। Add।", "Services, Syslog: On।"], why: "প্রতিটি মানুষের নিজের নাম আছে। দুজন একটি নাম ভাগ করলে ডায়েরির কোনো দাম নেই।" },
        { t: "Router server-কে জিজ্ঞেস করে", do: ["Router0, CLI। Text-টি paste করুন।"], why: "Group tacacs+ local: আগে server, আর সে চুপ থাকলে তবেই নিজের তালিকা। Access-class 5: শুধু admin-দের নেটওয়ার্ক থেকে। SSH, Telnet নয়।" },
        { t: "হলের computer", do: ["PC0, IP Configuration: DHCP।"], why: "10.8.10.21। তৃতীয় সংখ্যাটি নেটওয়ার্ক বলে দেয়: দর্শনার্থী।" },
        { t: "Public পাতা", do: ["PC0, Web Browser: http://10.8.99.10"], why: "দর্শনার্থী form পড়তে পারেন। তাঁর এটুকুই দরকার।", say: ["Form-এর পাতা, দয়া করে।", "দর্শনার্থীর কি এটির অনুমতি আছে?", "পৌর অফিসে স্বাগত!"] },
        { t: "কিন্তু tax-এর পাতা নয়", do: ["PC0, Web Browser: https://10.8.99.10"], why: "Request Timeout। একই server, অন্য দরজা: port 443 দর্শনার্থীদের জন্য নয়।" },
        { t: "Tax বিভাগ", do: ["PC1, IP Configuration: DHCP।"], why: "10.8.20.21, আলাদা নেটওয়ার্ক, আলাদা নিয়ম।" },
        { t: "শুধু encryption সহ", do: ["PC1, Web Browser: https://10.8.99.10"], why: "Tax-এর কাগজ বাড়ির ভিতরে কখনও খোলা text হয়ে যাওয়া উচিত নয়।" },
        { t: "Admin-এর PC", do: ["PC2, IP Configuration: DHCP।"], why: "10.8.30.21। শুধু এই নেটওয়ার্কই router-এর দরজায় টোকা দিতে পারে।" },
        { t: "Asha login করে", do: ["PC2, Command Prompt। আগে ইচ্ছে করে ভুল password লিখুন, তারপর ঠিকটি।"], why: "Router কোনো Asha-কে চেনে না। সে server-কে জিজ্ঞেস করেছে। Show users বলে এখন ভিতরে কে আছে।", say: ["আমি Asha। এই আমার password।", "আপনি কি Asha-কে চেনেন?", "হ্যাঁ, password ঠিক আছে।", "স্বাগত, Asha।"] },
        { t: "ডায়েরি সব জানে", do: ["Server0, Services, Syslog।"], why: "LOGIN_FAILED আর ছয় সেকেন্ড পরে LOGIN_SUCCESS। একটি ভুল password টাইপের ভুল। একশোটি হলে আক্রমণ।" },
        { t: "হল থেকেও চেষ্টা", do: ["PC0, Command Prompt।"], why: "Login নেই, tax বিভাগে পথও নেই। ঠিক password থাকলেও এখান থেকে চলবে না।", say: ["আমিও Asha!", "হল থেকে নয়। থামুন।"] },
        { t: "পরিদর্শকের জন্য প্রমাণ", do: ["Router0, CLI।"], why: "হল থেকে 28টি packet আটকানো হয়েছে, tax বিভাগ থেকে একটিও নয়। Audit ঠিক এমন সংখ্যাই চায়।" },
        { t: "অফিস খোলে", do: ["সব আলো সবুজ। ফাইল সেভ করুন।"], why: "তিনটি জায়গা, তিন রকম নিয়ম, একটি ডায়েরি। বিশ্বাস এভাবেই তৈরি হয়।" }
      ],
      fix: [["Login প্রতিবার ব্যর্থ", "Router-এর key আর server-এর secret কি এক? Client IP কি 10.8.99.1, মানে server-এর সবচেয়ে কাছের ঠিকানা?"], ["PC ঠিকানা পায় না", "permit udp any any eq bootps লাইনটি list-এ সবার আগে থাকতে হবে।"], ["Router SSH নেয় না", "আগে domain name আর RSA key লাগে। show ip ssh দিয়ে দেখুন।"], ["ডায়েরি খালি থাকে", "Server-এ Syslog On তো? Router-এ logging host আর login on-failure log আছে তো?"]],
      quiz: ["রবি শুক্রবার চাকরি ছাড়ছে। কী করবেন, আর এত তাড়াতাড়ি কেন হয়?", "AAA server-এ user ravi মুছে দিন। সব router আর switch এই server-কেই জিজ্ঞেস করে, তাই এক লাইনে সব দরজা বন্ধ। সে ভাগ করা key আর local password জানলে সেগুলিও বদলান।"],
      test: [
        { q: "Least privilege মানে কী?", o: ["সবাই পায় শুধু কাজের জন্য যতটুকু দরকার", "বস সব পায়", "কেউ কিছু পায় না"], w: "কম অনুমতি, কম ক্ষতি।" },
        { q: "User-দের নাম কোথায় থাকে?", o: ["AAA server-এ", "প্রতিটি PC-তে", "Switch-এ"], w: "তাই পুরো বাড়ির জন্য একটি বদলই যথেষ্ট।" },
        { q: "AAA server বন্ধ থাকলে কী হয়?", o: ["Router নিজের local তালিকা ব্যবহার করে", "সবাই ঢুকতে পারে", "Router থেমে যায়"], w: "লাইনের শেষের local শব্দটি এটাই।" },
        { q: "হল থেকে SSH চলে না কেন?", o: ["শুধু admin-দের নেটওয়ার্কের অনুমতি আছে", "Password ভুল", "কেবল ভাঙা"], w: "নিয়ম নামের আগে জায়গা দেখে।" },
        { q: "প্রতিটি মানুষের নিজের login চাই কেন?", o: ["যাতে ডায়েরি বলতে পারে কে ছিল", "যাতে সুন্দর দেখায়", "সময় বাঁচাতে"], w: "ভাগ করা নামে কিছুই প্রমাণ হয় না।" }
      ],
      ask: [
        ["Router-এর জন্য TACACS+ না RADIUS?", "Device পরিচালনার জন্য TACACS+: এটি পুরো packet encrypt করে আর প্রতিটি command-এর আলাদা অনুমতি দিতে পারে। Wi-Fi আর switch port-এর user-দের জন্য RADIUS, 802.1X-এর কারণে।"],
        ["তবু local user রাখবেন কেন?", "জরুরি অবস্থার জন্য: server না পেলেও ঢুকতে হবে। এই password বন্ধ খামে রাখুন, আর প্রতিটি ব্যবহার log-এ উঠুক।"],
        ["Zero trust মানে কী?", "নেটওয়ার্কের কোনো জায়গাকেই এমনি বিশ্বাস করা হয় না। প্রতিটি প্রবেশ যাচাই হয়: কে, কোন device থেকে, কী কাজে। আমাদের list শুধু প্রথম ধাপ।"],
        ["Log-কে কীভাবে বাঁচাবেন?", "সাথে সাথে অন্য server-এ পাঠান, পড়ার অধিকার অল্প মানুষকে আর বদলানোর কাউকে নয়, NTP দিয়ে সময় ঠিক রাখুন, আর copy রাখুন।"],
        ["দর্শনার্থী হলের socket-এ laptop লাগান। কী তাঁকে থামায়?", "অব্যবহৃত port বন্ধ। ব্যবহৃত port-এ port security বা 802.1X device যাচাই করে, আর KIOSK list এমনিতেই সীমা বেঁধে দেয়।"],
        ["Authorization আর authentication-এর পার্থক্য কী?", "Authentication প্রমাণ করে আপনি কে। Authorization ঠিক করে আপনি কী করতে পারেন। পরিচয় থাকলেও অনুমতি না থাকতে পারে।"]
      ]
    }
  };
}
