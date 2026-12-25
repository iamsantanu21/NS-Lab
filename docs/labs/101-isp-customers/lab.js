{
  const A = ["ISP", "Home", "Office", "Server0", "PC0", "PC1", "link", "Server0.ip"], F = [...A, "PC0.ip", "PC1.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "ISP with customers", goal: "Be the internet company: give a home and an office their connection, and keep false senders out.",
    example: "You buy internet for your flat. You plug in the box, and it works. Today you sit on the other side, at the company that made it work.", need: "Three 2911 routers, one server and two PCs",
    file: "101-isp-customers.pkt", audio: true, z: 0.74,
    nodes: { PC0: { x: 75, y: 186, ip: "192.168.1.21" }, Home: { x: 200, y: 186, kind: "router" }, ISP: { x: 340, y: 186, kind: "router" }, Office: { x: 480, y: 186, kind: "router" }, PC1: { x: 610, y: 186, ip: "192.0.2.5" }, Server0: { x: 540, y: 104, kind: "server", ip: "203.0.113.130" } },
    links: [["PC0", "Home"], ["Home", "ISP"], ["ISP", "Office"], ["Office", "PC1"], ["ISP", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "Until now the internet was a router in the middle that nobody looked into. But somebody runs it. An internet company has thousands of customers. Each one wants an address, a way to the world, and no trouble from the neighbours.", w: ["A home", "Internet company", "An office"],
        draw: [{ k: "part", x: 110, y: 200, w: 150, h: 84, t: 0, at: 5 }, { k: "line", x: 185, y: 200, x2: 235, y2: 200, at: 5 }, { k: "part", x: 340, y: 200, w: 210, h: 100, t: 1, key: true, at: 2 }, { k: "line", x: 445, y: 200, x2: 485, y2: 200, at: 5 }, { k: "part", x: 556, y: 200, w: 148, h: 84, t: 2, at: 5 }] },
      { t: "The water company", say: "Think of the water company. A flat gets one small pipe and one meter. A factory gets a big pipe and its own agreement. And at every pipe there is a valve, so that nobody can push dirty water back into the city.", w: ["Flat: small pipe", "Factory: own agreement", "A valve for safety"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Two kinds of customers", say: "The home gets one public address by DHCP, and its router hides the whole family behind it with NAT. The office has its own public addresses. It tells the internet company about them with BGP, the language between companies.", w: ["Home: DHCP and NAT", "Office: own addresses", "BGP between companies"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 9 }] },
      { t: "The false sender", say: "Anybody can write a false sender on a letter. Attackers do that too. So the company looks at the door of each customer: does this sender address really live here? If not, the packet is thrown away. This simple check stops many attacks.", w: ["Who is the sender?", "Lives here: go on", "Lives elsewhere: stop"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Our plan", say: "We build the internet company, then the home, then the office. We open the start page and look into the tables. Then we send packets with a wrong sender. At the end the line of the office breaks, and we see that the home does not notice.", w: ["Three routers", "Open the page", "Wrong sender", "One line breaks"],
        draw: [{ k: "row", y: 85, t: 0, at: 1 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "The company and two customers", img: "01-network", hi: [31, 261, 331, 299], show: A, do: ["Three Routers 2911: ISP on top, Home on the left, Office on the right.", "ISP G0/0 to Home G0/1, ISP G0/1 to Office G0/1, ISP G0/2 to Server0.", "PC0 at G0/0 of Home, PC1 at G0/0 of Office."], why: "Each customer has an own port at the company. So each one can get own rules." },
      { t: "The internet company", img: "02-isp", hi: C(206, 312), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname ISP\nint g0/0\nip address 203.0.113.1 255.255.255.248\nno shutdown\nint g0/1\nip address 198.51.100.1 255.255.255.252\nno shutdown\nint g0/2\nip address 203.0.113.129 255.255.255.240\nno shutdown\nexit\nip dhcp excluded-address 203.0.113.1\nip dhcp pool HOMES\nnetwork 203.0.113.0 255.255.255.248\ndefault-router 203.0.113.1\ndns-server 203.0.113.130\nexit\nrouter bgp 65000\nneighbor 198.51.100.2 remote-as 65010\nnetwork 203.0.113.0 mask 255.255.255.248\nnetwork 203.0.113.128 mask 255.255.255.240\nexit\nip access-list extended CUSTOMER\npermit udp any any eq bootps\npermit ip 203.0.113.0 0.0.0.7 any\ndeny ip any any\nint g0/0\nip access-group CUSTOMER in\nend\nwrite", why: "Three networks: homes on G0/0, the office on G0/1, the own servers on G0/2." },
      { t: "Addresses, BGP and the valve", img: "03-isp-rules", hi: C(93, 213), show: A, do: ["Look at the end of the same text."], why: "Pool HOMES gives public addresses. BGP 65000 is the number of our company, 65010 the office. The list CUSTOMER lets only senders from 203.0.113.0 in." },
      { t: "The box at home", img: "04-home", hi: C(290, 298), show: A, do: ["Router1, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Home\nint g0/0\nip address 192.168.1.1 255.255.255.0\nip nat inside\nno shutdown\nint g0/1\nip address dhcp\nip nat outside\nno shutdown\nexit\nip dhcp excluded-address 192.168.1.1 192.168.1.20\nip dhcp pool FAMILY\nnetwork 192.168.1.0 255.255.255.0\ndefault-router 192.168.1.1\ndns-server 203.0.113.130\nexit\naccess-list 1 permit 192.168.1.0 0.0.0.255\nip nat inside source list 1 interface g0/1 overload\nend\nwrite", why: "Read the last line: the home gets 203.0.113.2 by DHCP. Nobody typed it in. NAT overload hides the whole family behind it.",
        flow: [["Home", "ISP", "DHCP", "Hello, I am a new customer.", "req", ["Home", "all", "Discover"]], ["ISP", "Home", "DHCP", "Welcome! You are 203.0.113.2.", "rep", ["ISP", "Home", "203.0.113.2"]]] },
      { t: "The office speaks BGP", img: "05-office", hi: C(187, 306), show: A, do: ["Router2, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Office\nint g0/0\nip address 192.0.2.1 255.255.255.240\nno shutdown\nint g0/1\nip address 198.51.100.2 255.255.255.252\nno shutdown\nexit\nip dhcp excluded-address 192.0.2.1 192.0.2.4\nip dhcp pool OFFICE\nnetwork 192.0.2.0 255.255.255.240\ndefault-router 192.0.2.1\ndns-server 203.0.113.130\nexit\nrouter bgp 65010\nneighbor 198.51.100.1 remote-as 65000\nnetwork 192.0.2.0 mask 255.255.255.240\nend\nwrite", why: "No NAT here: the PCs have real public addresses from 192.0.2.0. The last line says: BGP neighbor Up.",
        flow: [["Office", "ISP", "BGP", "I own 192.0.2.0. Tell everybody!", "req", ["198.51.100.2", "198.51.100.1", "AS 65010"]], ["ISP", "Office", "BGP", "Good. And I own 203.0.113.0.", "rep", ["198.51.100.1", "198.51.100.2", "AS 65000"]]] },
      { t: "The server of the company", img: "06-server-ip", hi: [418, 164, 654, 124], show: A, do: ["Server0: 203.0.113.130, mask 255.255.255.240, gateway 203.0.113.129"], why: "Every customer uses this server for names. If it stands still, people say: the internet is broken." },
      { t: "The phone book", img: "07-dns", hi: [560, 296, 512, 26], show: A, do: ["Services, DNS: On. Name www.mynet.com, address 203.0.113.130. Add."], why: "The DHCP pools give this address to all customers as their DNS server." },
      { t: "The start page", img: "08-page", hi: [576, 136, 496, 34], show: A, do: ["Services, HTTP: edit index.html, heading My Net."], why: "The first page that every new customer sees." },
      { t: "The PC at home", img: "09-home-pc", hi: [418, 170, 654, 130], show: F, do: ["PC0, IP Configuration: DHCP."], why: "192.168.1.21 is a private address. It is only good inside the flat." },
      { t: "The PC in the office", img: "10-office-pc", hi: [418, 170, 654, 130], show: F, do: ["PC1, IP Configuration: DHCP."], why: "192.0.2.5 is a public address. The whole world can reach it, so a real office needs a firewall here." },
      { t: "You are online!", img: "11-online", hi: [418, 104, 654, 134], show: F, do: ["PC0, Web Browser: http://www.mynet.com"], why: "The name goes to the DNS server, the page comes back. The customer only sees: it works.",
        flow: [["PC0", "Home", "DNS", "Where is www.mynet.com?", "req", ["PC0", "Server0", "A?"]], ["Home", "ISP", "DNS", "I ask with my public address.", "req", ["203.0.113.2", "Server0", "NAT"]], ["Server0", "ISP", "HTTP", "Welcome, dear customer!", "rep", ["Server0", "203.0.113.2", "200 OK"]]] },
      { t: "One address for the family", img: "12-nat", hi: C(272, 296), show: F, do: ["Router1, CLI."], cmd: "show ip interface brief\nshow ip nat translations", why: "Inside local is the PC, inside global is the address from the company. The ports keep the talks apart." },
      { t: "The map of the company", img: "13-bgp", hi: C(163, 300), show: F, do: ["Router0, CLI."], cmd: "show ip bgp summary\nshow ip route\nshow ip dhcp binding\nshow access-lists", why: "B 192.0.2.0: this way was learned from the office with BGP. Below stands the home with its DHCP address." },
      { t: "From the flat to the office", img: "14-trace", hi: P(82, 245), show: F, do: ["PC0, Command Prompt."], cmd: "ping 192.0.2.5\ntracert 192.0.2.5", why: "Four steps: own box, internet company, office router, PC. The first ping is lost because of ARP.",
        flow: [["PC0", "Home", "ICMP", "Hello office!", "req", ["PC0", "PC1"]], ["Home", "ISP", "ICMP", "Now from 203.0.113.2.", "req", ["203.0.113.2", "PC1", "NAT"]], ["ISP", "Office", "ICMP", "I know this way from BGP.", "req", ["203.0.113.2", "PC1"]], ["Office", "PC1", "ICMP", "A greeting from outside!", "req", ["203.0.113.2", "PC1"]]] },
      { t: "Now with a wrong sender", img: "15-nat-off", hi: C(255, 296), show: F, do: ["Router1, CLI. Paste the text. Only a test: do not save it."], cmd: "conf t\nint g0/0\nno ip nat inside\nend\nclear ip nat translation *", why: "Without NAT the packets leave the flat with the sender 192.168.1.21. For the company that is a false sender." },
      { t: "Stopped at the door", img: "16-blocked", hi: P(246, 320), show: F, do: ["PC0, Command Prompt."], cmd: "ping 203.0.113.130", why: "Four times nothing. Even the server next door is not reached.",
        flow: [["PC0", "Home", "ICMP", "Hello server!", "req", ["PC0", "Server0"]], ["Home", "ISP", "ICMP", "192.168.1.21? You do not live here. Stop.", "req", ["PC0", "Server0", "deny"]]] },
      { t: "The valve has counted", img: "17-counter", hi: C(272, 306), show: F, do: ["Router0, CLI."], cmd: "show access-lists CUSTOMER", why: "Deny: 4 matches, exactly our four pings. All good packets were counted above: 21." },
      { t: "The home is honest again", img: "18-nat-on", hi: C(241, 306), show: F, do: ["Router1, CLI. Paste the text."], cmd: "conf t\nint g0/0\nip nat inside\nend\nwrite", why: "Always put a test back at once. Otherwise you search for your own mistake tomorrow." },
      { t: "The line of the office breaks", img: "19-cut", hi: C(92, 306), show: F, do: ["Router0, CLI. Paste the text. This is also only a test."], cmd: "conf t\nint g0/1\nshutdown\nend\nshow ip route bgp", why: "BGP neighbor Down. The way to 192.0.2.0 is gone at once, so the table for BGP is empty." },
      { t: "The others do not notice", img: "20-others-ok", hi: P(155, 326), show: F, do: ["PC0, Command Prompt.", "Then on Router0: int g0/1, no shutdown, and save the file."], cmd: "ping 192.0.2.5\nping 203.0.113.130", why: "The company says honestly: the office cannot be reached. But the home works on, four of four. One customer's trouble stays with this customer.",
        flow: [["ISP", "Home", "ICMP", "The office cannot be reached.", "rep", ["203.0.113.1", "PC0"]], ["Server0", "ISP", "ICMP", "But I am here!", "rep", ["Server0", "PC0"]]] }
    ],
    fix: [["The home gets no address", "Does the list CUSTOMER permit bootps? Without this line the DHCP question is thrown away too."], ["BGP stays in Active", "Check the neighbour address and the AS number on both sides. First the ping between both routers must work."], ["BGP is up, but the route is missing", "The line network must have exactly the mask that stands in the routing table."], ["The page opens by number, not by name", "Look at the DNS server on the PC, and at the entry on Server0."]],
    quiz: ["A second home becomes a customer, also at G0/0 through a switch. What must you change at the ISP?", "Nothing. The DHCP pool gives the next free address, 203.0.113.3, and the list CUSTOMER permits the whole network 203.0.113.0. That is why companies work with pools and not by hand."],
    test: [
      { q: "How does the home get its public address?", o: ["By DHCP from the internet company", "It invents one", "From the office"], a: 0, w: "The customer only plugs in the box." },
      { q: "What does BGP do here?", o: ["It tells which networks belong to whom", "It hides addresses", "It makes web pages"], a: 0, w: "It is the language between companies." },
      { q: "Why did the ping without NAT fail?", o: ["The sender did not belong to this customer", "The cable was broken", "The server was off"], a: 0, w: "The list CUSTOMER threw it away." },
      { q: "What does an AS number name?", o: ["One company network in BGP", "One PC", "One cable"], a: 0, w: "Ours is 65000, the office has 65010." },
      { q: "The line of the office breaks. What does the home see?", o: ["Nothing, it works on", "No internet", "A new address"], a: 0, w: "Each customer has an own port." }
    ],
    ask: [
      ["What is BCP 38?", "A recommendation for internet companies: check at the edge that the sender address really belongs to the customer. It stops spoofed packets, which many DDoS attacks need."],
      ["When does a customer need BGP?", "When it has own public addresses or two internet companies. With one line and no own addresses a default route is enough."],
      ["What must the ISP filter in BGP?", "Accept only the networks that belong to the customer, with a prefix list. Otherwise a mistake can pull foreign traffic to the wrong place. RPKI helps to check the owner."],
      ["What is carrier-grade NAT?", "The company has too few public addresses, so many homes share one. Saving addresses is good, but opening a port from outside no longer works. IPv6 is the clean way."],
      ["A customer calls: no internet. What do you check first?", "Is the port up? Did the customer get an address (show ip dhcp binding)? Can he ping the gateway, then the DNS server by number, then a name? So you find the step that fails."],
      ["What is the difference between eBGP and iBGP?", "eBGP runs between different companies, iBGP inside one. The distance is 20 for eBGP and 200 for iBGP. In our table you see [20/0]."]
    ],
    hi: {
      title: "ISP और उसके ग्राहक", goal: "खुद internet कंपनी बनें: एक घर और एक दफ़्तर को connection दें, और झूठे भेजने वालों को रोकें।",
      example: "आप घर के लिए internet लेते हैं। डिब्बा लगाया, और चल पड़ा। आज आप दूसरी तरफ़ बैठे हैं, उस कंपनी में जिसने इसे चलाया।", need: "तीन 2911 router, एक server और दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "अब तक internet बीच का एक router था, जिसके अंदर कोई नहीं देखता था। पर उसे कोई तो चलाता है। Internet कंपनी के हज़ारों ग्राहक होते हैं। हर एक को पता चाहिए, दुनिया तक रास्ता चाहिए, और पड़ोसियों से कोई परेशानी नहीं।", w: ["एक घर", "Internet कंपनी", "एक दफ़्तर"] },
        { t: "पानी की कंपनी", say: "पानी की कंपनी सोचिए। फ़्लैट को एक छोटा पाइप और एक meter मिलता है। फ़ैक्टरी को बड़ा पाइप और अपना समझौता। और हर पाइप पर एक valve होता है, ताकि कोई गंदा पानी वापस शहर में न धकेल सके।", w: ["फ़्लैट: छोटा पाइप", "फ़ैक्टरी: अपना समझौता", "सुरक्षा का valve"] },
        { t: "दो तरह के ग्राहक", say: "घर को DHCP से एक public पता मिलता है, और उसका router पूरे परिवार को NAT से उसके पीछे छिपाता है। दफ़्तर के पास अपने public पते हैं। वह उन्हें BGP से internet कंपनी को बताता है, जो कंपनियों के बीच की भाषा है।", w: ["घर: DHCP और NAT", "दफ़्तर: अपने पते", "कंपनियों के बीच BGP"] },
        { t: "झूठा भेजने वाला", say: "चिट्ठी पर कोई भी झूठा नाम लिख सकता है। हमलावर भी यही करते हैं। इसलिए कंपनी हर ग्राहक के दरवाज़े पर देखती है: क्या यह पता सच में यहीं रहता है? नहीं, तो packet फेंक दिया जाता है। यह सरल जाँच बहुत से हमले रोकती है।", w: ["भेजने वाला कौन?", "यहीं का: जाने दो", "कहीं और का: रोको"] },
        { t: "हमारी योजना", say: "पहले internet कंपनी बनाते हैं, फिर घर, फिर दफ़्तर। शुरू का पन्ना खोलते हैं और table देखते हैं। फिर ग़लत पते वाले packet भेजते हैं। आख़िर में दफ़्तर की line टूटती है, और घर को पता भी नहीं चलता।", w: ["तीन router", "पन्ना खोलें", "ग़लत भेजने वाला", "एक line टूटती है"] }
      ],
      steps: [
        { t: "कंपनी और दो ग्राहक", do: ["तीन Router 2911: ऊपर ISP, बाएँ Home, दाएँ Office।", "ISP का G0/0 Home के G0/1 से, ISP का G0/1 Office के G0/1 से, ISP का G0/2 Server0 से।", "PC0 Home के G0/0 पर, PC1 Office के G0/0 पर।"], why: "हर ग्राहक का कंपनी में अपना port है। इसलिए हर एक के लिए अलग नियम हो सकते हैं।" },
        { t: "Internet कंपनी", do: ["Router0, CLI। यह text paste करें।"], why: "तीन नेटवर्क: G0/0 पर घर, G0/1 पर दफ़्तर, G0/2 पर अपने server।" },
        { t: "पते, BGP और valve", do: ["उसी text का आख़िरी हिस्सा देखें।"], why: "Pool HOMES public पते देता है। BGP 65000 हमारी कंपनी का नंबर है, 65010 दफ़्तर का। List CUSTOMER सिर्फ़ 203.0.113.0 वाले भेजने वालों को आने देती है।" },
        { t: "घर वाला डिब्बा", do: ["Router1, CLI। यह text paste करें।"], why: "आख़िरी लाइन पढ़ें: घर को DHCP से 203.0.113.2 मिला। किसी ने इसे टाइप नहीं किया। NAT overload पूरे परिवार को इसके पीछे छिपाता है।", say: ["नमस्ते, मैं नया ग्राहक हूँ।", "स्वागत है! आप 203.0.113.2 हैं।"] },
        { t: "दफ़्तर BGP बोलता है", do: ["Router2, CLI। यह text paste करें।"], why: "यहाँ NAT नहीं है: PC के पास 192.0.2.0 के असली public पते हैं। आख़िरी लाइन कहती है: BGP neighbor Up।", say: ["192.0.2.0 मेरा है। सबको बता दो!", "ठीक है। और 203.0.113.0 मेरा है।"] },
        { t: "कंपनी का server", do: ["Server0: 203.0.113.130, mask 255.255.255.240, gateway 203.0.113.129"], why: "नाम के लिए हर ग्राहक यही server इस्तेमाल करता है। यह रुके, तो लोग कहते हैं: internet ख़राब है।" },
        { t: "Phone book", do: ["Services, DNS: On। Name www.mynet.com, address 203.0.113.130। Add।"], why: "DHCP pool सब ग्राहकों को यही पता DNS server के रूप में देते हैं।" },
        { t: "शुरू का पन्ना", do: ["Services, HTTP: index.html बदलें, शीर्षक My Net।"], why: "हर नया ग्राहक सबसे पहले यही पन्ना देखता है।" },
        { t: "घर का PC", do: ["PC0, IP Configuration: DHCP।"], why: "192.168.1.21 निजी पता है। यह सिर्फ़ फ़्लैट के अंदर काम आता है।" },
        { t: "दफ़्तर का PC", do: ["PC1, IP Configuration: DHCP।"], why: "192.0.2.5 public पता है। पूरी दुनिया इस तक पहुँच सकती है, इसलिए असली दफ़्तर को यहाँ firewall चाहिए।" },
        { t: "आप online हैं!", do: ["PC0, Web Browser: http://www.mynet.com"], why: "नाम DNS server तक जाता है, पन्ना वापस आता है। ग्राहक बस इतना देखता है: चल रहा है।", say: ["www.mynet.com कहाँ है?", "मैं अपने public पते से पूछता हूँ।", "स्वागत है, प्रिय ग्राहक!"] },
        { t: "परिवार के लिए एक पता", do: ["Router1, CLI।"], why: "Inside local PC है, inside global कंपनी से मिला पता। Port बातचीत को अलग-अलग रखते हैं।" },
        { t: "कंपनी का नक़्शा", do: ["Router0, CLI।"], why: "B 192.0.2.0: यह रास्ता BGP से दफ़्तर ने बताया। नीचे अपने DHCP पते के साथ घर है।" },
        { t: "फ़्लैट से दफ़्तर तक", do: ["PC0, Command Prompt।"], why: "चार क़दम: अपना डिब्बा, internet कंपनी, दफ़्तर का router, PC। पहला ping ARP की वजह से खो जाता है।", say: ["नमस्ते दफ़्तर!", "अब 203.0.113.2 से।", "यह रास्ता मुझे BGP से पता है।", "बाहर से नमस्ते!"] },
        { t: "अब ग़लत पते से", do: ["Router1, CLI। Text paste करें। सिर्फ़ जाँच है: सेव न करें।"], why: "NAT के बिना packet फ़्लैट से 192.168.1.21 के नाम से निकलते हैं। कंपनी के लिए यह झूठा पता है।" },
        { t: "दरवाज़े पर रोका", do: ["PC0, Command Prompt।"], why: "चार बार कुछ नहीं। पास वाला server भी नहीं मिलता।", say: ["नमस्ते server!", "192.168.1.21? आप यहाँ नहीं रहते। रुकिए।"] },
        { t: "Valve ने गिना", do: ["Router0, CLI।"], why: "Deny: 4 match, ठीक हमारे चार ping। सारे सही packet ऊपर गिने गए: 21।" },
        { t: "घर फिर सच्चा", do: ["Router1, CLI। Text paste करें।"], why: "जाँच के बाद तुरंत पहले जैसा करें। वरना कल अपनी ही ग़लती ढूँढेंगे।" },
        { t: "दफ़्तर की line टूटी", do: ["Router0, CLI। Text paste करें। यह भी सिर्फ़ जाँच है।"], why: "BGP neighbor Down। 192.0.2.0 का रास्ता तुरंत हट गया, इसलिए BGP की table ख़ाली है।" },
        { t: "दूसरों को पता भी नहीं", do: ["PC0, Command Prompt।", "फिर Router0 पर: int g0/1, no shutdown, और फ़ाइल सेव करें।"], why: "कंपनी सच बताती है: दफ़्तर तक नहीं पहुँच सकते। पर घर चलता रहता है, चार में से चार। एक ग्राहक की परेशानी उसी तक रहती है।", say: ["दफ़्तर तक नहीं पहुँच सकते।", "पर मैं यहाँ हूँ!"] }
      ],
      fix: [["घर को पता नहीं मिलता", "क्या list CUSTOMER में bootps की अनुमति है? इस लाइन के बिना DHCP का सवाल भी फेंक दिया जाता है।"], ["BGP, Active में अटका है", "दोनों तरफ़ neighbour पता और AS नंबर देखें। पहले दोनों router के बीच ping चलना चाहिए।"], ["BGP चालू है, पर रास्ता नहीं है", "Network वाली लाइन में ठीक वही mask हो जो routing table में है।"], ["पन्ना नंबर से खुलता है, नाम से नहीं", "PC पर DNS server देखें, और Server0 पर entry।"]],
      quiz: ["दूसरा घर ग्राहक बनता है, वह भी एक switch से G0/0 पर। ISP पर क्या बदलना होगा?", "कुछ नहीं। DHCP pool अगला ख़ाली पता 203.0.113.3 देता है, और list CUSTOMER पूरे नेटवर्क 203.0.113.0 को अनुमति देती है। इसीलिए कंपनियाँ pool से काम करती हैं, हाथ से नहीं।"],
      test: [
        { q: "घर को public पता कैसे मिलता है?", o: ["Internet कंपनी से DHCP द्वारा", "खुद बना लेता है", "दफ़्तर से"], w: "ग्राहक बस डिब्बा लगाता है।" },
        { q: "यहाँ BGP क्या करता है?", o: ["बताता है कि कौन-सा नेटवर्क किसका है", "पते छिपाता है", "Web पन्ने बनाता है"], w: "यह कंपनियों के बीच की भाषा है।" },
        { q: "NAT के बिना ping क्यों नहीं चला?", o: ["भेजने वाला इस ग्राहक का नहीं था", "केबल टूटी थी", "Server बंद था"], w: "List CUSTOMER ने उसे फेंक दिया।" },
        { q: "AS नंबर किसका नाम है?", o: ["BGP में एक कंपनी के नेटवर्क का", "एक PC का", "एक केबल का"], w: "हमारा 65000 है, दफ़्तर का 65010।" },
        { q: "दफ़्तर की line टूटती है। घर को क्या दिखता है?", o: ["कुछ नहीं, वह चलता रहता है", "Internet बंद", "नया पता"], w: "हर ग्राहक का अपना port है।" }
      ],
      ask: [
        ["BCP 38 क्या है?", "Internet कंपनियों के लिए एक सुझाव: किनारे पर जाँचें कि भेजने वाले का पता सच में ग्राहक का है। यह नक़ली पते वाले packet रोकता है, जिनकी कई DDoS हमलों को ज़रूरत होती है।"],
        ["ग्राहक को BGP कब चाहिए?", "जब उसके पास अपने public पते हों या दो internet कंपनियाँ हों। एक line और अपने पते न हों, तो default route काफ़ी है।"],
        ["ISP को BGP में क्या filter करना चाहिए?", "Prefix list से सिर्फ़ वही नेटवर्क मानें जो ग्राहक के हैं। वरना एक ग़लती दूसरों का traffic ग़लत जगह खींच सकती है। RPKI मालिक की जाँच में मदद करता है।"],
        ["Carrier-grade NAT क्या है?", "कंपनी के पास public पते कम हैं, इसलिए कई घर एक पता बाँटते हैं। पते बचते हैं, पर बाहर से port खोलना नहीं चलता। साफ़ रास्ता IPv6 है।"],
        ["ग्राहक फ़ोन करता है: internet नहीं है। पहले क्या देखेंगे?", "क्या port up है? क्या ग्राहक को पता मिला (show ip dhcp binding)? क्या gateway तक ping चलता है, फिर नंबर से DNS server तक, फिर नाम से? ऐसे वह क़दम मिलता है जो टूटा है।"],
        ["eBGP और iBGP में क्या फ़र्क़ है?", "eBGP अलग कंपनियों के बीच चलता है, iBGP एक के अंदर। Distance eBGP के लिए 20 और iBGP के लिए 200 है। हमारी table में [20/0] दिखता है।"]
      ]
    },
    bn: {
      title: "ISP আর তার গ্রাহক", goal: "নিজেই internet কোম্পানি হোন: একটি বাড়ি আর একটি অফিসকে connection দিন, আর মিথ্যা প্রেরকদের আটকান।",
      example: "আপনি বাড়ির জন্য internet নেন। বাক্সটি লাগালেন, আর চলল। আজ আপনি অন্য পাশে বসে আছেন, যে কোম্পানি এটি চালু করেছে সেখানে।", need: "তিনটি 2911 router, একটি server আর দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "এতদিন internet ছিল মাঝের একটি router, যার ভেতরে কেউ তাকাত না। কিন্তু কেউ তো সেটি চালায়। একটি internet কোম্পানির হাজার হাজার গ্রাহক। প্রত্যেকের চাই একটি ঠিকানা, দুনিয়ার পথ, আর প্রতিবেশীর থেকে কোনো ঝামেলা নয়।", w: ["একটি বাড়ি", "Internet কোম্পানি", "একটি অফিস"] },
        { t: "জলের কোম্পানি", say: "জলের কোম্পানির কথা ভাবুন। ফ্ল্যাট পায় একটি ছোট পাইপ আর একটি মিটার। কারখানা পায় বড় পাইপ আর নিজের চুক্তি। আর প্রতিটি পাইপে একটি ভালভ থাকে, যাতে কেউ নোংরা জল শহরে ফিরিয়ে দিতে না পারে।", w: ["ফ্ল্যাট: ছোট পাইপ", "কারখানা: নিজের চুক্তি", "নিরাপত্তার ভালভ"] },
        { t: "দুই রকম গ্রাহক", say: "বাড়ি DHCP দিয়ে একটি public ঠিকানা পায়, আর তার router পুরো পরিবারকে NAT দিয়ে তার পিছনে লুকিয়ে রাখে। অফিসের নিজের public ঠিকানা আছে। সে BGP দিয়ে internet কোম্পানিকে তা জানায়, যা কোম্পানিগুলির মাঝের ভাষা।", w: ["বাড়ি: DHCP আর NAT", "অফিস: নিজের ঠিকানা", "কোম্পানির মাঝে BGP"] },
        { t: "মিথ্যা প্রেরক", say: "চিঠিতে যে কেউ মিথ্যা প্রেরক লিখতে পারে। আক্রমণকারীরাও তাই করে। তাই কোম্পানি প্রতিটি গ্রাহকের দরজায় দেখে: এই ঠিকানা কি সত্যিই এখানে থাকে? না হলে packet ফেলে দেওয়া হয়। এই সহজ পরীক্ষা অনেক আক্রমণ থামায়।", w: ["প্রেরক কে?", "এখানকার: যেতে দাও", "অন্য জায়গার: থামাও"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে internet কোম্পানি বানাই, তারপর বাড়ি, তারপর অফিস। শুরুর পাতা খুলি আর table দেখি। তারপর ভুল প্রেরকের packet পাঠাই। শেষে অফিসের line ভাঙে, আর বাড়ি টেরও পায় না।", w: ["তিনটি router", "পাতা খুলুন", "ভুল প্রেরক", "একটি line ভাঙে"] }
      ],
      steps: [
        { t: "কোম্পানি আর দুই গ্রাহক", do: ["তিনটি Router 2911: উপরে ISP, বাঁয়ে Home, ডানে Office।", "ISP-র G0/0 Home-এর G0/1-এ, ISP-র G0/1 Office-এর G0/1-এ, ISP-র G0/2 Server0-তে।", "PC0 Home-এর G0/0-তে, PC1 Office-এর G0/0-তে।"], why: "প্রতিটি গ্রাহকের কোম্পানিতে নিজের port আছে। তাই প্রত্যেকের আলাদা নিয়ম হতে পারে।" },
        { t: "Internet কোম্পানি", do: ["Router0, CLI। Text-টি paste করুন।"], why: "তিনটি নেটওয়ার্ক: G0/0-তে বাড়ি, G0/1-এ অফিস, G0/2-তে নিজের server।" },
        { t: "ঠিকানা, BGP আর ভালভ", do: ["একই text-এর শেষ অংশ দেখুন।"], why: "Pool HOMES public ঠিকানা দেয়। BGP 65000 আমাদের কোম্পানির নম্বর, 65010 অফিসের। List CUSTOMER শুধু 203.0.113.0-র প্রেরকদের ঢুকতে দেয়।" },
        { t: "বাড়ির বাক্স", do: ["Router1, CLI। Text-টি paste করুন।"], why: "শেষ লাইনটি পড়ুন: বাড়ি DHCP দিয়ে 203.0.113.2 পেয়েছে। কেউ এটি টাইপ করেনি। NAT overload পুরো পরিবারকে এর পিছনে লুকোয়।", say: ["নমস্কার, আমি নতুন গ্রাহক।", "স্বাগত! আপনি 203.0.113.2।"] },
        { t: "অফিস BGP-তে কথা বলে", do: ["Router2, CLI। Text-টি paste করুন।"], why: "এখানে NAT নেই: PC-গুলির 192.0.2.0 থেকে আসল public ঠিকানা আছে। শেষ লাইন বলে: BGP neighbor Up।", say: ["192.0.2.0 আমার। সবাইকে জানাও!", "ঠিক আছে। আর 203.0.113.0 আমার।"] },
        { t: "কোম্পানির server", do: ["Server0: 203.0.113.130, mask 255.255.255.240, gateway 203.0.113.129"], why: "নামের জন্য প্রতিটি গ্রাহক এই server ব্যবহার করে। এটি থামলে লোকে বলে: internet খারাপ।" },
        { t: "ফোন বই", do: ["Services, DNS: On। Name www.mynet.com, address 203.0.113.130। Add।"], why: "DHCP pool সব গ্রাহককে এই ঠিকানাই DNS server হিসেবে দেয়।" },
        { t: "শুরুর পাতা", do: ["Services, HTTP: index.html বদলান, শিরোনাম My Net।"], why: "প্রতিটি নতুন গ্রাহক প্রথমে এই পাতাটিই দেখে।" },
        { t: "বাড়ির PC", do: ["PC0, IP Configuration: DHCP।"], why: "192.168.1.21 একটি ব্যক্তিগত ঠিকানা। এটি শুধু ফ্ল্যাটের ভিতরে কাজে লাগে।" },
        { t: "অফিসের PC", do: ["PC1, IP Configuration: DHCP।"], why: "192.0.2.5 একটি public ঠিকানা। সারা দুনিয়া এখানে পৌঁছাতে পারে, তাই আসল অফিসের এখানে firewall দরকার।" },
        { t: "আপনি online!", do: ["PC0, Web Browser: http://www.mynet.com"], why: "নাম যায় DNS server-এ, পাতা ফিরে আসে। গ্রাহক শুধু দেখে: চলছে।", say: ["www.mynet.com কোথায়?", "আমি আমার public ঠিকানা দিয়ে জিজ্ঞেস করি।", "স্বাগত, প্রিয় গ্রাহক!"] },
        { t: "পরিবারের জন্য একটি ঠিকানা", do: ["Router1, CLI।"], why: "Inside local হলো PC, inside global কোম্পানির দেওয়া ঠিকানা। Port কথাবার্তাগুলিকে আলাদা রাখে।" },
        { t: "কোম্পানির মানচিত্র", do: ["Router0, CLI।"], why: "B 192.0.2.0: এই পথ BGP দিয়ে অফিস জানিয়েছে। নিচে আছে DHCP ঠিকানা সহ বাড়ি।" },
        { t: "ফ্ল্যাট থেকে অফিসে", do: ["PC0, Command Prompt।"], why: "চার ধাপ: নিজের বাক্স, internet কোম্পানি, অফিসের router, PC। প্রথম ping ARP-র কারণে হারায়।", say: ["নমস্কার অফিস!", "এবার 203.0.113.2 থেকে।", "এই পথ আমি BGP থেকে জানি।", "বাইরে থেকে নমস্কার!"] },
        { t: "এবার ভুল প্রেরক দিয়ে", do: ["Router1, CLI। Text paste করুন। শুধু পরীক্ষা: সেভ করবেন না।"], why: "NAT ছাড়া packet ফ্ল্যাট থেকে 192.168.1.21 প্রেরক নিয়ে বেরোয়। কোম্পানির কাছে এটি মিথ্যা প্রেরক।" },
        { t: "দরজায় থামানো", do: ["PC0, Command Prompt।"], why: "চারবার কিছুই না। পাশের server-ও পাওয়া যায় না।", say: ["নমস্কার server!", "192.168.1.21? আপনি এখানে থাকেন না। থামুন।"] },
        { t: "ভালভ গুনেছে", do: ["Router0, CLI।"], why: "Deny: 4 match, ঠিক আমাদের চারটি ping। সব ভালো packet উপরে গোনা হয়েছে: 21।" },
        { t: "বাড়ি আবার সৎ", do: ["Router1, CLI। Text paste করুন।"], why: "পরীক্ষার পরে সাথে সাথে আগের মতো করুন। নইলে কাল নিজের ভুলই খুঁজবেন।" },
        { t: "অফিসের line ভাঙল", do: ["Router0, CLI। Text paste করুন। এটিও শুধু পরীক্ষা।"], why: "BGP neighbor Down। 192.0.2.0-র পথ সাথে সাথে চলে গেছে, তাই BGP-র table খালি।" },
        { t: "অন্যরা টেরও পায় না", do: ["PC0, Command Prompt।", "তারপর Router0-তে: int g0/1, no shutdown, আর ফাইল সেভ করুন।"], why: "কোম্পানি সত্যি বলে: অফিসে পৌঁছানো যাচ্ছে না। কিন্তু বাড়ি চলতে থাকে, চারে চার। একজন গ্রাহকের ঝামেলা তার কাছেই থাকে।", say: ["অফিসে পৌঁছানো যাচ্ছে না।", "কিন্তু আমি এখানে!"] }
      ],
      fix: [["বাড়ি ঠিকানা পায় না", "List CUSTOMER-এ bootps-এর অনুমতি আছে তো? এই লাইন ছাড়া DHCP-র প্রশ্নও ফেলে দেওয়া হয়।"], ["BGP Active-এ আটকে আছে", "দুদিকে neighbour ঠিকানা আর AS নম্বর দেখুন। আগে দুটি router-এর মাঝে ping চলতে হবে।"], ["BGP চালু, কিন্তু পথ নেই", "Network লাইনে ঠিক সেই mask থাকতে হবে, যা routing table-এ আছে।"], ["পাতা নম্বরে খোলে, নামে নয়", "PC-তে DNS server দেখুন, আর Server0-তে entry।"]],
      quiz: ["দ্বিতীয় একটি বাড়ি গ্রাহক হয়, সেটিও একটি switch দিয়ে G0/0-তে। ISP-তে কী বদলাতে হবে?", "কিছুই না। DHCP pool পরের খালি ঠিকানা 203.0.113.3 দেয়, আর list CUSTOMER পুরো নেটওয়ার্ক 203.0.113.0-কে অনুমতি দেয়। তাই কোম্পানিগুলি pool দিয়ে কাজ করে, হাতে নয়।"],
      test: [
        { q: "বাড়ি public ঠিকানা পায় কীভাবে?", o: ["Internet কোম্পানি থেকে DHCP দিয়ে", "নিজে বানিয়ে নেয়", "অফিস থেকে"], w: "গ্রাহক শুধু বাক্সটি লাগায়।" },
        { q: "এখানে BGP কী করে?", o: ["জানায় কোন নেটওয়ার্ক কার", "ঠিকানা লুকোয়", "Web পাতা বানায়"], w: "এটি কোম্পানিগুলির মাঝের ভাষা।" },
        { q: "NAT ছাড়া ping চলল না কেন?", o: ["প্রেরক এই গ্রাহকের ছিল না", "কেবল ভাঙা ছিল", "Server বন্ধ ছিল"], w: "List CUSTOMER সেটি ফেলে দিয়েছে।" },
        { q: "AS নম্বর কীসের নাম?", o: ["BGP-তে একটি কোম্পানির নেটওয়ার্কের", "একটি PC-র", "একটি কেবলের"], w: "আমাদের 65000, অফিসের 65010।" },
        { q: "অফিসের line ভাঙে। বাড়ি কী দেখে?", o: ["কিছুই না, সে চলতে থাকে", "Internet বন্ধ", "নতুন ঠিকানা"], w: "প্রতিটি গ্রাহকের নিজের port আছে।" }
      ],
      ask: [
        ["BCP 38 কী?", "Internet কোম্পানির জন্য একটি পরামর্শ: প্রান্তেই দেখুন প্রেরকের ঠিকানা সত্যিই গ্রাহকের কি না। এটি নকল ঠিকানার packet থামায়, যা অনেক DDoS আক্রমণের দরকার হয়।"],
        ["গ্রাহকের কখন BGP লাগে?", "যখন নিজের public ঠিকানা থাকে বা দুটি internet কোম্পানি থাকে। একটি line আর নিজের ঠিকানা না থাকলে default route-ই যথেষ্ট।"],
        ["ISP-র BGP-তে কী filter করা উচিত?", "Prefix list দিয়ে শুধু গ্রাহকের নিজের নেটওয়ার্কই মানুন। নইলে একটি ভুলে অন্যের traffic ভুল জায়গায় চলে যেতে পারে। RPKI মালিক যাচাইয়ে সাহায্য করে।"],
        ["Carrier-grade NAT কী?", "কোম্পানির public ঠিকানা কম, তাই অনেক বাড়ি একটি ঠিকানা ভাগ করে। ঠিকানা বাঁচে, কিন্তু বাইরে থেকে port খোলা যায় না। পরিষ্কার পথ হলো IPv6।"],
        ["গ্রাহক ফোন করেন: internet নেই। আগে কী দেখবেন?", "Port কি up? গ্রাহক কি ঠিকানা পেয়েছে (show ip dhcp binding)? Gateway-তে ping চলে, তারপর নম্বরে DNS server-এ, তারপর নামে? এভাবে যে ধাপ ভেঙেছে তা পাওয়া যায়।"],
        ["eBGP আর iBGP-র পার্থক্য কী?", "eBGP চলে আলাদা কোম্পানির মাঝে, iBGP একটির ভেতরে। Distance eBGP-র 20 আর iBGP-র 200। আমাদের table-এ [20/0] দেখা যায়।"]
      ]
    }
  };
}
