{
  const A = ["R1", "R2", "Server0", "Switch0", "PC0", "PC1", "link"], F = [...A, "PC0.ip", "PC1.ip", "Server0.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "IPv4 to IPv6 migration", goal: "Move a running office from IPv4 to IPv6 in three steps, without stopping the work.",
    example: "A town gets a new road. The old one stays open until everybody has found the new one. Only then it is closed.", need: "Two 2911 routers, one 2960 switch, one server and two PCs",
    file: "106-ipv6-migration.pkt", audio: true, z: 0.74,
    nodes: { PC0: { x: 75, y: 104, ip: "10.10.1.21" }, PC1: { x: 75, y: 186, ip: "10.10.1.22" }, Switch0: { x: 200, y: 140, kind: "switch" }, R1: { x: 335, y: 140, kind: "router" }, R2: { x: 470, y: 140, kind: "router" }, Server0: { x: 605, y: 140, kind: "server", ip: "2001:db8:50::10" } },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["Switch0", "R1"], ["R1", "R2"], ["R2", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "The old addresses, IPv4, have run out. There are four billion of them, and there are far more devices. IPv6 has enough for every grain of sand. But a company cannot stop for a week to change. It must happen while everybody works.", w: ["IPv4: 4 billion", "IPv6: enough for all", "No stop for the work"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "The new road", say: "Think of a narrow old road through a village. You do not tear it up on Monday. First you build a new, wide road beside it. For a while both are open. When the last car has changed over, you close the old one.", w: ["Old road only", "Both roads open", "New road only"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Dual stack", say: "The time with both roads is called dual stack. Every device has two addresses, an old one and a new one. The programs choose the new one if it works, and otherwise the old one. The two do not disturb each other.", w: ["10.10.50.10", "2001:db8:50::10", "One server, two names"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 3 }, { k: "row", x: 110, y: 290, t: 2, at: 5 }] },
      { t: "The forgotten PC", say: "The danger comes at the end. Somewhere in a corner stands an old device that nobody has told about the new road. If you close the old one, it stands still. So you first look who still uses it. Today we make this mistake on purpose.", w: ["PC0: old and new", "PC1: only old", "Look before you close"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Our plan", say: "We start with a normal office with IPv4. Then we add IPv6 to the routers, the server and one PC, and nothing stops. After that we close the old road between the routers. One PC stands still, and we help it.", w: ["1. Only IPv4", "2. Both together", "3. IPv4 is closed", "Help the last PC"],
        draw: [{ k: "row", y: 85, t: 0, at: 1 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "A small office", img: "01-network", hi: [31, 356, 345, 200], show: A, do: ["Two Routers 2911, joined with G0/1. Server0 at G0/0 of R2.", "Switch0 at G0/0 of R1, with PC0 and PC1."], why: "Between the PCs and the server lie two routers. All of them must learn IPv6." },
      { t: "Step one: only the old road", img: "02-r1-v4", hi: C(98, 220), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname R1\nint g0/0\nip address 10.10.1.1 255.255.255.0\nno shutdown\nint g0/1\nip address 10.10.12.1 255.255.255.252\nno shutdown\nexit\nip dhcp excluded-address 10.10.1.1 10.10.1.20\nip dhcp pool OFFICE\nnetwork 10.10.1.0 255.255.255.0\ndefault-router 10.10.1.1\ndns-server 10.10.50.10\nexit\nrouter ospf 1\nnetwork 10.10.0.0 0.0.255.255 area 0\nend\nwrite", why: "A normal router with IPv4, DHCP and OSPF. Most offices still look like this." },
      { t: "The second router", img: "03-r2-v4", hi: C(126, 212), show: A, do: ["Router1, CLI. Paste the text."], cmd: "enable\nconf t\nhostname R2\nint g0/0\nip address 10.10.50.1 255.255.255.0\nno shutdown\nint g0/1\nip address 10.10.12.2 255.255.255.252\nno shutdown\nexit\nrouter ospf 1\nnetwork 10.10.0.0 0.0.255.255 area 0\nend\nwrite", why: "Behind it is the network of the server, 10.10.50.0." },
      { t: "The old address of the server", img: "04-server-v4", hi: [418, 164, 654, 124], show: A, do: ["Server0: 10.10.50.10, mask 255.255.255.0, gateway 10.10.50.1"], why: "Look at the lower half: the IPv6 part is still empty." },
      { t: "The PCs by DHCP", img: "05-pc0-ip", hi: [418, 170, 654, 130], show: F, do: ["PC0 and PC1, IP Configuration: DHCP."], why: "PC0 gets 10.10.1.21, PC1 gets 10.10.1.22." },
      { t: "The office works", img: "06-ping4", hi: P(80, 170), show: F, do: ["PC0, Command Prompt."], cmd: "ping 10.10.50.10", why: "This is the state before the change. Always write it down: what works today must work tomorrow." },
      { t: "Step two: build the new road", img: "07-r1-v6", hi: C(180, 274), show: F, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nipv6 unicast-routing\nipv6 router ospf 1\nrouter-id 1.1.1.1\nint g0/0\nipv6 address 2001:db8:1::1/64\nipv6 ospf 1 area 0\nint g0/1\nipv6 address 2001:db8:12::1/64\nipv6 ospf 1 area 0\nend\nwrite", why: "Only new lines are added. Not one line of IPv4 is touched. That is the art of a quiet change." },
      { t: "The same on the other side", img: "08-r2-v6", hi: C(178, 290), show: F, do: ["Router1, CLI. Paste the text."], cmd: "enable\nconf t\nipv6 unicast-routing\nipv6 router ospf 1\nrouter-id 2.2.2.2\nint g0/0\nipv6 address 2001:db8:50::1/64\nipv6 ospf 1 area 0\nint g0/1\nipv6 address 2001:db8:12::2/64\nipv6 ospf 1 area 0\nend\nwrite", why: "OSPF for IPv6 is switched on at the interface, not with the word network. It is an own process beside the old one." },
      { t: "A second address for the server", img: "09-server-v6", hi: [418, 316, 654, 106], show: F, do: ["Server0, IPv6: 2001:db8:50::10 / 64, gateway 2001:db8:50::1"], why: "Above the old address, below the new one. The server now stands at both roads." },
      { t: "The PC makes its own address", img: "10-pc0-v6", hi: [418, 316, 654, 110], show: F, do: ["PC0, IP Configuration, IPv6: Automatic. Leave PC1 as it is!"], why: "The router says only the first half: 2001:db8:1. The PC adds the second half itself. No DHCP server is needed.",
        flow: [["PC0", "Switch0", "ICMPv6", "Is there a router?", "req", ["PC0", "ff02::2", "RS"]], ["R1", "Switch0", "ICMPv6", "Yes! We are 2001:db8:1.", "rep", ["R1", "ff02::1", "RA"]]] },
      { t: "Both roads are open", img: "11-both", hi: P(136, 325), show: F, do: ["PC0, Command Prompt."], cmd: "ping 2001:db8:50::10\nping 10.10.50.10", why: "Four answers on the new road, four on the old one. This state may last for months.",
        flow: [["PC0", "Switch0", "ICMPv6", "Hello over the new road!", "req", ["PC0", "2001:db8:50::10"]], ["PC0", "Switch0", "ICMP", "And hello over the old one!", "req", ["PC0", "10.10.50.10"]]] },
      { t: "PC1 has noticed nothing", img: "12-pc1-old", hi: P(80, 170), show: F, do: ["PC1, Command Prompt."], cmd: "ping 10.10.50.10", why: "It works on with IPv4. Nice, but also dangerous: nobody complains, so it is easily forgotten." },
      { t: "Step three: close the old road", img: "13-v4-off", hi: C(122, 306), show: F, do: ["Router0, CLI. First look at the new routes, then close the old way."], cmd: "show ipv6 route\nshow ipv6 ospf neighbor\nconf t\nint g0/1\nno ip address\nend", why: "O 2001:DB8:50::/64 shows that the new road is complete. After that the IPv4 address between the routers goes, and the old OSPF neighbour with it." },
      { t: "PC0 drives on the new road", img: "14-pc0-ok", hi: P(143, 320), show: F, do: ["PC0, Command Prompt."], cmd: "ping 10.10.50.10\nping 2001:db8:50::10", why: "The old way: cannot be reached. The new way: four of four. The user does not notice it." },
      { t: "The forgotten PC", img: "15-pc1-fails", hi: P(240, 322), show: F, do: ["PC1, Command Prompt. Look at the last ping."], cmd: "ping 10.10.50.10", why: "Now the telephone rings. PC1 knew only the old road. In a real company this could be the machine in the factory or the printer.",
        flow: [["PC1", "Switch0", "ICMP", "To 10.10.50.10, as always.", "req", ["PC1", "10.10.50.10"]], ["R1", "Switch0", "ICMP", "This road is closed.", "rep", ["10.10.1.1", "PC1", "unreachable"]]] },
      { t: "One click helps", img: "16-pc1-v6", hi: [418, 316, 654, 110], show: F, do: ["PC1, IP Configuration, IPv6: Automatic."], why: "Ipv6 request successful. The PC has its own new address." },
      { t: "All have arrived", img: "17-pc1-ok", hi: P(224, 320), show: F, do: ["PC1, Command Prompt."], cmd: "ping 2001:db8:50::10", why: "Four of four. Now the old road is really not needed any more." },
      { t: "The change is done", img: "18-done", hi: [31, 356, 345, 200], show: F, do: ["Save the file."], why: "The order was the secret: first add, then test, then look who is left, and only at the end take away." }
    ],
    fix: [["The PC gets no IPv6 address", "Is ipv6 unicast-routing on the router? Without this line it sends no router advertisement."], ["No OSPF neighbour for IPv6", "Both sides need ipv6 ospf 1 area 0 at g0/1, and each router an own router-id."], ["IPv6 works to the router, but not to the server", "Look at the IPv6 gateway of the server: 2001:db8:50::1."], ["You must go back quickly", "On R1, g0/1: ip address 10.10.12.1 255.255.255.252. Keep the way back ready before you start."]],
    quiz: ["How do you find all forgotten devices before you close IPv4?", "Look at the DHCP list and the ARP table of the router, count the IPv4 packets with an access list or NetFlow, and ask the departments. When the counter stays at zero for some weeks, you may close the road."],
    test: [
      { q: "What does dual stack mean?", o: ["Old and new addresses at the same time", "Two switches on top of each other", "Two servers"], a: 0, w: "Both roads are open." },
      { q: "How does the PC get its IPv6 address here?", o: ["The router gives the first half, the PC makes the rest", "From the DHCP pool OFFICE", "Somebody types it in"], a: 0, w: "This is called SLAAC." },
      { q: "Why did PC1 stand still?", o: ["It knew only IPv4", "Its cable was broken", "The server was off"], a: 0, w: "Nobody had switched on IPv6 there." },
      { q: "What is the right order?", o: ["Add, test, look, take away", "Take away, add, hope", "Everything on one Monday"], a: 0, w: "So there is always a way that works." },
      { q: "Did the IPv4 lines change in step two?", o: ["No, only new lines were added", "Yes, all of them", "They were deleted"], a: 0, w: "That is why nothing stopped." }
    ],
    ask: [
      ["Which three ways lead from IPv4 to IPv6?", "Dual stack, tunnels and translation. Dual stack is the cleanest. Tunnels carry IPv6 through an IPv4 network. NAT64 with DNS64 lets devices with only IPv6 reach old servers."],
      ["What do you forget most easily during a migration?", "Security. The old access lists know only IPv4. Without IPv6 rules the new road has no guard at all. Also monitoring, DNS entries of type AAAA, and old printers."],
      ["How does a PC choose between IPv4 and IPv6?", "It asks the DNS for A and AAAA. Normally IPv6 comes first. Happy Eyeballs tries both almost at the same time and takes the one that answers sooner."],
      ["Is NAT needed with IPv6?", "No, there are enough addresses for every device. But the protection by a firewall is needed as before. NAT was never a real protection."],
      ["What is the difference between SLAAC and DHCPv6?", "With SLAAC the device builds its address itself, and nobody keeps a list. DHCPv6 gives addresses from a server and keeps a list. Often both are mixed: address by SLAAC, DNS by DHCPv6."],
      ["Where do you begin in a big company?", "With an address plan, then at the edge and the core, then the public servers, then the offices one by one, and at the end the old special machines. Train the team first in a lab like this one."]
    ],
    hi: {
      title: "IPv4 से IPv6 पर जाना", goal: "चलते हुए दफ़्तर को तीन क़दमों में IPv4 से IPv6 पर ले जाएँ, काम रोके बिना।",
      example: "शहर में नई सड़क बनती है। पुरानी तब तक खुली रहती है, जब तक सब नई सड़क न पा लें। तभी वह बंद होती है।", need: "दो 2911 router, एक 2960 switch, एक server और दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पुराने पते, यानी IPv4, ख़त्म हो चुके हैं। वे चार अरब हैं, और device उससे कहीं ज़्यादा। IPv6 में रेत के हर कण के लिए पता है। पर बदलने के लिए कंपनी एक हफ़्ता बंद नहीं हो सकती। यह चलते काम के बीच होना चाहिए।", w: ["IPv4: 4 अरब", "IPv6: सबके लिए काफ़ी", "काम रुके बिना"] },
        { t: "नई सड़क", say: "गाँव की एक पुरानी सँकरी सड़क सोचिए। आप उसे सोमवार को ही नहीं तोड़ देते। पहले पास में नई चौड़ी सड़क बनाते हैं। कुछ समय दोनों खुली रहती हैं। जब आख़िरी गाड़ी नई पर आ जाए, तब पुरानी बंद करते हैं।", w: ["सिर्फ़ पुरानी सड़क", "दोनों सड़कें खुली", "सिर्फ़ नई सड़क"] },
        { t: "Dual stack", say: "दोनों सड़कों वाले समय को dual stack कहते हैं। हर device के दो पते होते हैं, एक पुराना और एक नया। Program नया चुनते हैं अगर वह चले, वरना पुराना। दोनों एक-दूसरे को परेशान नहीं करते।", w: ["10.10.50.10", "2001:db8:50::10", "एक server, दो पते"] },
        { t: "भूला हुआ PC", say: "ख़तरा आख़िर में आता है। कहीं कोने में एक पुराना device है, जिसे नई सड़क के बारे में किसी ने नहीं बताया। पुरानी बंद की, तो वह रुक जाता है। इसलिए पहले देखते हैं कि अब भी कौन उसे इस्तेमाल करता है। आज हम यह ग़लती जानबूझकर करते हैं।", w: ["PC0: पुराना और नया", "PC1: सिर्फ़ पुराना", "बंद करने से पहले देखें"] },
        { t: "हमारी योजना", say: "हम IPv4 वाले सामान्य दफ़्तर से शुरू करते हैं। फिर router, server और एक PC में IPv6 जोड़ते हैं, और कुछ नहीं रुकता। उसके बाद router के बीच की पुरानी सड़क बंद करते हैं। एक PC रुक जाता है, और हम उसकी मदद करते हैं।", w: ["1. सिर्फ़ IPv4", "2. दोनों साथ", "3. IPv4 बंद", "आख़िरी PC की मदद"] }
      ],
      steps: [
        { t: "एक छोटा दफ़्तर", do: ["दो Router 2911, G0/1 से जुड़े। Server0 R2 के G0/0 पर।", "Switch0 R1 के G0/0 पर, उस पर PC0 और PC1।"], why: "PC और server के बीच दो router हैं। सबको IPv6 सीखना होगा।" },
        { t: "पहला चरण: सिर्फ़ पुरानी सड़क", do: ["Router0, CLI। यह text paste करें।"], why: "IPv4, DHCP और OSPF वाला सामान्य router। ज़्यादातर दफ़्तर आज भी ऐसे ही हैं।" },
        { t: "दूसरा router", do: ["Router1, CLI। यह text paste करें।"], why: "इसके पीछे server का नेटवर्क 10.10.50.0 है।" },
        { t: "Server का पुराना पता", do: ["Server0: 10.10.50.10, mask 255.255.255.0, gateway 10.10.50.1"], why: "नीचे का हिस्सा देखें: IPv6 वाला भाग अभी ख़ाली है।" },
        { t: "PC को DHCP से", do: ["PC0 और PC1, IP Configuration: DHCP।"], why: "PC0 को 10.10.1.21 मिलता है, PC1 को 10.10.1.22।" },
        { t: "दफ़्तर चल रहा है", do: ["PC0, Command Prompt।"], why: "यह बदलाव से पहले की हालत है। हमेशा लिख लें: जो आज चलता है, वह कल भी चले।" },
        { t: "दूसरा चरण: नई सड़क बनाएँ", do: ["Router0, CLI। यह text paste करें।"], why: "सिर्फ़ नई लाइनें जुड़ती हैं। IPv4 की एक भी लाइन नहीं छूते। शांत बदलाव की यही कला है।" },
        { t: "दूसरी तरफ़ भी यही", do: ["Router1, CLI। यह text paste करें।"], why: "IPv6 का OSPF interface पर चालू होता है, network शब्द से नहीं। यह पुराने के साथ अलग चलता है।" },
        { t: "Server का दूसरा पता", do: ["Server0, IPv6: 2001:db8:50::10 / 64, gateway 2001:db8:50::1"], why: "ऊपर पुराना पता, नीचे नया। Server अब दोनों सड़कों पर है।" },
        { t: "PC खुद पता बनाता है", do: ["PC0, IP Configuration, IPv6: Automatic। PC1 को वैसे ही रहने दें!"], why: "Router सिर्फ़ पहला आधा बताता है: 2001:db8:1। दूसरा आधा PC खुद जोड़ता है। DHCP server नहीं चाहिए।", say: ["क्या यहाँ कोई router है?", "हाँ! हम 2001:db8:1 हैं।"] },
        { t: "दोनों सड़कें खुली", do: ["PC0, Command Prompt।"], why: "नई सड़क पर चार जवाब, पुरानी पर भी चार। यह हालत महीनों चल सकती है।", say: ["नई सड़क से नमस्ते!", "और पुरानी से भी नमस्ते!"] },
        { t: "PC1 को कुछ पता नहीं", do: ["PC1, Command Prompt।"], why: "यह IPv4 से चलता रहता है। अच्छा है, पर ख़तरनाक भी: कोई शिकायत नहीं करता, इसलिए भूल जाना आसान है।" },
        { t: "तीसरा चरण: पुरानी सड़क बंद", do: ["Router0, CLI। पहले नए रास्ते देखें, फिर पुराना बंद करें।"], why: "O 2001:DB8:50::/64 दिखाता है कि नई सड़क पूरी है। उसके बाद router के बीच का IPv4 पता जाता है, और साथ में पुराना OSPF पड़ोसी।" },
        { t: "PC0 नई सड़क पर", do: ["PC0, Command Prompt।"], why: "पुराना रास्ता: नहीं पहुँच सकते। नया रास्ता: चार में से चार। User को पता भी नहीं चलता।" },
        { t: "भूला हुआ PC", do: ["PC1, Command Prompt। आख़िरी ping देखें।"], why: "अब फ़ोन बजता है। PC1 सिर्फ़ पुरानी सड़क जानता था। असली कंपनी में यह फ़ैक्टरी की मशीन या printer हो सकता है।", say: ["10.10.50.10 तक, हमेशा की तरह।", "यह सड़क बंद है।"] },
        { t: "एक क्लिक की मदद", do: ["PC1, IP Configuration, IPv6: Automatic।"], why: "Ipv6 request successful। PC के पास अपना नया पता है।" },
        { t: "सब पहुँच गए", do: ["PC1, Command Prompt।"], why: "चार में से चार। अब पुरानी सड़क की सच में ज़रूरत नहीं।" },
        { t: "बदलाव पूरा", do: ["फ़ाइल सेव करें।"], why: "राज़ क्रम में था: पहले जोड़ें, फिर जाँचें, फिर देखें कि कौन बचा, और आख़िर में ही हटाएँ।" }
      ],
      fix: [["PC को IPv6 पता नहीं मिलता", "क्या router पर ipv6 unicast-routing है? इसके बिना वह router advertisement नहीं भेजता।"], ["IPv6 का OSPF पड़ोसी नहीं", "दोनों तरफ़ g0/1 पर ipv6 ospf 1 area 0 चाहिए, और हर router का अपना router-id।"], ["IPv6 router तक चलता है, server तक नहीं", "Server का IPv6 gateway देखें: 2001:db8:50::1।"], ["जल्दी वापस जाना है", "R1 पर, g0/1: ip address 10.10.12.1 255.255.255.252। शुरू करने से पहले वापसी तैयार रखें।"]],
      quiz: ["IPv4 बंद करने से पहले सारे भूले हुए device कैसे ढूँढेंगे?", "Router की DHCP सूची और ARP table देखें, access list या NetFlow से IPv4 packet गिनें, और विभागों से पूछें। गिनती कुछ हफ़्ते शून्य रहे, तब सड़क बंद कर सकते हैं।"],
      test: [
        { q: "Dual stack का मतलब क्या है?", o: ["पुराने और नए पते एक साथ", "एक के ऊपर एक दो switch", "दो server"], w: "दोनों सड़कें खुली हैं।" },
        { q: "यहाँ PC को IPv6 पता कैसे मिलता है?", o: ["Router पहला आधा देता है, बाक़ी PC बनाता है", "DHCP pool OFFICE से", "कोई टाइप करता है"], w: "इसे SLAAC कहते हैं।" },
        { q: "PC1 क्यों रुक गया?", o: ["वह सिर्फ़ IPv4 जानता था", "उसकी केबल टूटी थी", "Server बंद था"], w: "वहाँ किसी ने IPv6 चालू नहीं किया था।" },
        { q: "सही क्रम क्या है?", o: ["जोड़ें, जाँचें, देखें, हटाएँ", "हटाएँ, जोड़ें, उम्मीद करें", "सब कुछ एक सोमवार को"], w: "इस तरह हमेशा एक रास्ता चलता है।" },
        { q: "दूसरे चरण में IPv4 की लाइनें बदलीं?", o: ["नहीं, सिर्फ़ नई लाइनें जुड़ीं", "हाँ, सारी", "वे मिटा दी गईं"], w: "इसीलिए कुछ नहीं रुका।" }
      ],
      ask: [
        ["IPv4 से IPv6 तक कौन-से तीन तरीक़े हैं?", "Dual stack, tunnel और translation। Dual stack सबसे साफ़ है। Tunnel IPv6 को IPv4 नेटवर्क से ले जाते हैं। DNS64 के साथ NAT64 सिर्फ़ IPv6 वाले device को पुराने server तक पहुँचाता है।"],
        ["Migration में सबसे आसानी से क्या छूट जाता है?", "सुरक्षा। पुरानी access list सिर्फ़ IPv4 जानती हैं। IPv6 नियमों के बिना नई सड़क पर कोई पहरेदार नहीं। साथ में monitoring, AAAA वाली DNS entry, और पुराने printer।"],
        ["PC, IPv4 और IPv6 में से कैसे चुनता है?", "वह DNS से A और AAAA दोनों पूछता है। आम तौर पर IPv6 पहले। Happy Eyeballs दोनों को लगभग साथ में आज़माता है और जो पहले जवाब दे उसे लेता है।"],
        ["क्या IPv6 में NAT चाहिए?", "नहीं, हर device के लिए काफ़ी पते हैं। पर firewall की सुरक्षा पहले जैसी ज़रूरी है। NAT कभी असली सुरक्षा था ही नहीं।"],
        ["SLAAC और DHCPv6 में क्या फ़र्क़ है?", "SLAAC में device खुद पता बनाता है, और कोई सूची नहीं रखता। DHCPv6 server से पते देता है और सूची रखता है। अक्सर दोनों मिले होते हैं: पता SLAAC से, DNS DHCPv6 से।"],
        ["बड़ी कंपनी में कहाँ से शुरू करेंगे?", "पहले पतों की योजना, फिर edge और core, फिर public server, फिर दफ़्तर एक-एक करके, और आख़िर में पुरानी ख़ास मशीनें। टीम को पहले ऐसे ही Lab में सिखाएँ।"]
      ]
    },
    bn: {
      title: "IPv4 থেকে IPv6-এ যাওয়া", goal: "চলতে থাকা অফিসকে তিন ধাপে IPv4 থেকে IPv6-এ নিয়ে যান, কাজ না থামিয়ে।",
      example: "শহরে নতুন রাস্তা হলো। সবাই নতুনটি খুঁজে না পাওয়া পর্যন্ত পুরোনোটি খোলা থাকে। তারপর সেটি বন্ধ হয়।", need: "দুটি 2911 router, একটি 2960 switch, একটি server আর দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "পুরোনো ঠিকানা, মানে IPv4, ফুরিয়ে গেছে। সেগুলি চারশো কোটি, আর device তার চেয়ে অনেক বেশি। IPv6-এ প্রতিটি বালুকণার জন্য ঠিকানা আছে। কিন্তু বদলানোর জন্য কোম্পানি এক সপ্তাহ বন্ধ থাকতে পারে না। কাজ চলতে চলতেই তা করতে হবে।", w: ["IPv4: 400 কোটি", "IPv6: সবার জন্য যথেষ্ট", "কাজ না থামিয়ে"] },
        { t: "নতুন রাস্তা", say: "গ্রামের একটি পুরোনো সরু রাস্তার কথা ভাবুন। সোমবারেই আপনি সেটি ভেঙে ফেলেন না। আগে পাশে নতুন চওড়া রাস্তা বানান। কিছুদিন দুটিই খোলা থাকে। শেষ গাড়িটি নতুনটিতে এলে পুরোনোটি বন্ধ করেন।", w: ["শুধু পুরোনো রাস্তা", "দুটি রাস্তাই খোলা", "শুধু নতুন রাস্তা"] },
        { t: "Dual stack", say: "দুটি রাস্তার সময়টিকে বলে dual stack। প্রতিটি device-এর দুটি ঠিকানা থাকে, একটি পুরোনো আর একটি নতুন। Program নতুনটি বেছে নেয় যদি চলে, নইলে পুরোনোটি। দুটি একে অন্যকে বিরক্ত করে না।", w: ["10.10.50.10", "2001:db8:50::10", "একটি server, দুটি ঠিকানা"] },
        { t: "ভুলে যাওয়া PC", say: "বিপদ আসে শেষে। কোথাও এক কোণে একটি পুরোনো device আছে, যাকে নতুন রাস্তার কথা কেউ বলেনি। পুরোনোটি বন্ধ করলে সে থেমে যায়। তাই আগে দেখতে হয় কে এখনও সেটি ব্যবহার করে। আজ আমরা এই ভুলটি ইচ্ছে করে করি।", w: ["PC0: পুরোনো আর নতুন", "PC1: শুধু পুরোনো", "বন্ধ করার আগে দেখুন"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা IPv4-এর সাধারণ অফিস দিয়ে শুরু করি। তারপর router, server আর একটি PC-তে IPv6 যোগ করি, আর কিছুই থামে না। এরপর router-গুলির মাঝের পুরোনো রাস্তা বন্ধ করি। একটি PC থেমে যায়, আর আমরা তাকে সাহায্য করি।", w: ["1. শুধু IPv4", "2. দুটি একসঙ্গে", "3. IPv4 বন্ধ", "শেষ PC-কে সাহায্য"] }
      ],
      steps: [
        { t: "একটি ছোট অফিস", do: ["দুটি Router 2911, G0/1 দিয়ে জোড়া। Server0 R2-র G0/0-তে।", "Switch0 R1-এর G0/0-তে, তাতে PC0 আর PC1।"], why: "PC আর server-এর মাঝে দুটি router। সবাইকে IPv6 শিখতে হবে।" },
        { t: "প্রথম ধাপ: শুধু পুরোনো রাস্তা", do: ["Router0, CLI। Text-টি paste করুন।"], why: "IPv4, DHCP আর OSPF সহ সাধারণ router। বেশিরভাগ অফিস এখনও এমনই।" },
        { t: "দ্বিতীয় router", do: ["Router1, CLI। Text-টি paste করুন।"], why: "এর পিছনে server-এর নেটওয়ার্ক 10.10.50.0।" },
        { t: "Server-এর পুরোনো ঠিকানা", do: ["Server0: 10.10.50.10, mask 255.255.255.0, gateway 10.10.50.1"], why: "নিচের অংশ দেখুন: IPv6-এর জায়গাটি এখনও খালি।" },
        { t: "PC-গুলি DHCP দিয়ে", do: ["PC0 আর PC1, IP Configuration: DHCP।"], why: "PC0 পায় 10.10.1.21, PC1 পায় 10.10.1.22।" },
        { t: "অফিস চলছে", do: ["PC0, Command Prompt।"], why: "এটি বদলের আগের অবস্থা। সবসময় লিখে রাখুন: আজ যা চলে, কালও তা চলতে হবে।" },
        { t: "দ্বিতীয় ধাপ: নতুন রাস্তা", do: ["Router0, CLI। Text-টি paste করুন।"], why: "শুধু নতুন লাইন যোগ হয়। IPv4-এর একটি লাইনও ছোঁয়া হয় না। শান্ত বদলের এটাই কৌশল।" },
        { t: "অন্য পাশেও একই", do: ["Router1, CLI। Text-টি paste করুন।"], why: "IPv6-এর OSPF interface-এ চালু হয়, network শব্দ দিয়ে নয়। এটি পুরোনোটির পাশে আলাদা চলে।" },
        { t: "Server-এর দ্বিতীয় ঠিকানা", do: ["Server0, IPv6: 2001:db8:50::10 / 64, gateway 2001:db8:50::1"], why: "উপরে পুরোনো ঠিকানা, নিচে নতুনটি। Server এখন দুই রাস্তাতেই আছে।" },
        { t: "PC নিজেই ঠিকানা বানায়", do: ["PC0, IP Configuration, IPv6: Automatic। PC1-কে যেমন আছে তেমনই রাখুন!"], why: "Router শুধু প্রথম অর্ধেক বলে: 2001:db8:1। দ্বিতীয় অর্ধেক PC নিজেই যোগ করে। DHCP server লাগে না।", say: ["এখানে কোনো router আছে?", "হ্যাঁ! আমরা 2001:db8:1।"] },
        { t: "দুটি রাস্তাই খোলা", do: ["PC0, Command Prompt।"], why: "নতুন রাস্তায় চারটি উত্তর, পুরোনোটিতেও চারটি। এই অবস্থা মাসের পর মাস চলতে পারে।", say: ["নতুন রাস্তা দিয়ে নমস্কার!", "আর পুরোনোটি দিয়েও নমস্কার!"] },
        { t: "PC1 কিছুই টের পায়নি", do: ["PC1, Command Prompt।"], why: "এটি IPv4 দিয়েই চলতে থাকে। ভালো, কিন্তু বিপজ্জনকও: কেউ অভিযোগ করে না, তাই সহজেই ভুলে যাওয়া হয়।" },
        { t: "তৃতীয় ধাপ: পুরোনো রাস্তা বন্ধ", do: ["Router0, CLI। আগে নতুন পথ দেখুন, তারপর পুরোনোটি বন্ধ করুন।"], why: "O 2001:DB8:50::/64 দেখায় নতুন রাস্তা সম্পূর্ণ। তারপর router-গুলির মাঝের IPv4 ঠিকানা যায়, সঙ্গে পুরোনো OSPF প্রতিবেশীও।" },
        { t: "PC0 নতুন রাস্তায়", do: ["PC0, Command Prompt।"], why: "পুরোনো পথ: পৌঁছানো যায় না। নতুন পথ: চারে চার। User টেরও পান না।" },
        { t: "ভুলে যাওয়া PC", do: ["PC1, Command Prompt। শেষ ping-টি দেখুন।"], why: "এবার ফোন বাজে। PC1 শুধু পুরোনো রাস্তাই চিনত। আসল কোম্পানিতে এটি কারখানার মেশিন বা printer হতে পারে।", say: ["10.10.50.10 পর্যন্ত, বরাবরের মতো।", "এই রাস্তা বন্ধ।"] },
        { t: "একটি ক্লিকেই সমাধান", do: ["PC1, IP Configuration, IPv6: Automatic।"], why: "Ipv6 request successful। PC-র নিজের নতুন ঠিকানা হয়েছে।" },
        { t: "সবাই পৌঁছে গেছে", do: ["PC1, Command Prompt।"], why: "চারে চার। এবার পুরোনো রাস্তার সত্যিই আর দরকার নেই।" },
        { t: "বদল শেষ", do: ["ফাইল সেভ করুন।"], why: "রহস্য ছিল ক্রমে: আগে যোগ করুন, তারপর পরীক্ষা, তারপর দেখুন কে বাকি, আর একেবারে শেষে সরান।" }
      ],
      fix: [["PC IPv6 ঠিকানা পায় না", "Router-এ ipv6 unicast-routing আছে তো? এটি ছাড়া সে router advertisement পাঠায় না।"], ["IPv6-এর OSPF প্রতিবেশী নেই", "দুদিকেই g0/1-এ ipv6 ospf 1 area 0 লাগবে, আর প্রতিটি router-এর নিজের router-id।"], ["IPv6 router পর্যন্ত চলে, server পর্যন্ত নয়", "Server-এর IPv6 gateway দেখুন: 2001:db8:50::1।"], ["তাড়াতাড়ি ফিরে যেতে হবে", "R1-এ, g0/1: ip address 10.10.12.1 255.255.255.252। শুরুর আগেই ফেরার পথ তৈরি রাখুন।"]],
      quiz: ["IPv4 বন্ধ করার আগে সব ভুলে যাওয়া device কীভাবে খুঁজবেন?", "Router-এর DHCP তালিকা আর ARP table দেখুন, access list বা NetFlow দিয়ে IPv4 packet গুনুন, আর বিভাগগুলিকে জিজ্ঞেস করুন। কয়েক সপ্তাহ গোনা শূন্য থাকলে রাস্তা বন্ধ করতে পারেন।"],
      test: [
        { q: "Dual stack মানে কী?", o: ["পুরোনো আর নতুন ঠিকানা একসঙ্গে", "একটির উপর আরেকটি switch", "দুটি server"], w: "দুটি রাস্তাই খোলা।" },
        { q: "এখানে PC IPv6 ঠিকানা পায় কীভাবে?", o: ["Router প্রথম অর্ধেক দেয়, বাকিটা PC বানায়", "DHCP pool OFFICE থেকে", "কেউ টাইপ করে"], w: "একে বলে SLAAC।" },
        { q: "PC1 থেমে গেল কেন?", o: ["সে শুধু IPv4 চিনত", "তার কেবল ভাঙা ছিল", "Server বন্ধ ছিল"], w: "সেখানে কেউ IPv6 চালু করেনি।" },
        { q: "ঠিক ক্রম কোনটি?", o: ["যোগ, পরীক্ষা, দেখা, সরানো", "সরানো, যোগ, আশা", "সব এক সোমবারে"], w: "এভাবে সবসময় একটি পথ চালু থাকে।" },
        { q: "দ্বিতীয় ধাপে IPv4-এর লাইন কি বদলেছে?", o: ["না, শুধু নতুন লাইন যোগ হয়েছে", "হ্যাঁ, সবগুলি", "মুছে ফেলা হয়েছে"], w: "তাই কিছুই থামেনি।" }
      ],
      ask: [
        ["IPv4 থেকে IPv6-এ যাওয়ার তিনটি উপায় কী?", "Dual stack, tunnel আর translation। Dual stack সবচেয়ে পরিষ্কার। Tunnel IPv6-কে IPv4 নেটওয়ার্কের ভিতর দিয়ে নেয়। DNS64 সহ NAT64 শুধু IPv6-এর device-কে পুরোনো server-এ পৌঁছায়।"],
        ["Migration-এ সবচেয়ে সহজে কী ভুলে যাওয়া হয়?", "নিরাপত্তা। পুরোনো access list শুধু IPv4 চেনে। IPv6 নিয়ম ছাড়া নতুন রাস্তায় কোনো পাহারাদার নেই। সঙ্গে monitoring, AAAA ধরনের DNS entry, আর পুরোনো printer।"],
        ["PC কীভাবে IPv4 আর IPv6-এর মধ্যে বাছে?", "সে DNS-কে A আর AAAA দুটিই জিজ্ঞেস করে। সাধারণত IPv6 আগে। Happy Eyeballs প্রায় একসঙ্গে দুটিই চেষ্টা করে আর যেটি আগে উত্তর দেয় সেটি নেয়।"],
        ["IPv6-এ কি NAT লাগে?", "না, প্রতিটি device-এর জন্য যথেষ্ট ঠিকানা আছে। কিন্তু firewall-এর সুরক্ষা আগের মতোই লাগে। NAT কখনও আসল সুরক্ষা ছিল না।"],
        ["SLAAC আর DHCPv6-এর পার্থক্য কী?", "SLAAC-এ device নিজেই ঠিকানা বানায়, কেউ তালিকা রাখে না। DHCPv6 server থেকে ঠিকানা দেয় আর তালিকা রাখে। প্রায়ই দুটি মেশানো হয়: ঠিকানা SLAAC দিয়ে, DNS DHCPv6 দিয়ে।"],
        ["বড় কোম্পানিতে কোথা থেকে শুরু করবেন?", "আগে ঠিকানার পরিকল্পনা, তারপর edge আর core, তারপর public server, তারপর অফিস একটি একটি করে, আর শেষে পুরোনো বিশেষ মেশিন। দলকে আগে এমন একটি Lab-এ শেখান।"]
      ]
    }
  };
}
