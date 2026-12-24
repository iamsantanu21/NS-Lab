{
  const N = ["Router0", "Switch0", "Server0", "PC0", "PC1", "link"], R = [...N, "Router0.ip"], P = [...R, "PC0.ip", "PC1.ip"], F = [...P, "Server0.ip"];
  const A = "00E0.F925.2101", B = "00E0.F925.2102", S = "0009.7CE3.6190", M = { PC0: "0090.0CB2.8D53", PC1: "0000.0CA9.BD33" }, I = { PC0: "2001:DB8:1::10", PC1: "2001:DB8:1::11" }, s = "2001:DB8:2::10", G = "2001:DB8:1::1";
  const go = (p, k, t, m) => { const e = [p, "Server0", m], h = [M[p], A, 128, I[p], s]; return [[p, "Switch0", k, t, "req", e, h], ["Switch0", "Router0", k, t, "req", e, h]]; };
  const trip = (p, k, t, u, ok, m, n) => { const e = ["Server0", p, n]; return [...go(p, k, t, m), ["Router0", "Server0", k, ok, "req", [p, "Server0", m], [B, S, 127, I[p], s]], ["Server0", "Router0", k, u, "rep", e, [S, B, 128, s, I[p]]], ["Router0", "Switch0", k, u, "rep", e, [A, M[p], 127, s, I[p]]], ["Switch0", p, k, u, "rep", e, [A, M[p], 127, s, I[p]]]]; };
  const no = (p, t) => { const e = ["Router0", p], h = [A, M[p], 255, G, I[p]]; return [...go(p, "ICMP", "Server, are you there?"), ["Router0", "Switch0", "ICMP", t, "rep", e, h], ["Switch0", p, "ICMP", t, "rep", e, h]]; };
  window.LAB = {
    title: "IPv6 ACLs",
    goal: "See that an IPv4 list does not stop IPv6, and close this second door too.",
    example: "You lock the front door of your house every evening. But the back door stands wide open.",
    need: "The network of Lab 60: one 2811 router, one 2960 switch, two PCs and one server",
    file: "61-ipv6-acls.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 300, y: 112, kind: "router", ip: G, mac: A }, Switch0: { x: 300, y: 188, kind: "switch" }, PC0: { x: 110, y: 176, ip: I.PC0, mac: M.PC0 }, PC1: { x: 490, y: 176, ip: I.PC1, mac: M.PC1 }, Server0: { x: 610, y: 112, kind: "server", ip: s, mac: S } },
    links: [["Router0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch0"], ["Router0", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "In Lab 60 we wrote a list that protects the server. But it was a list for IPv4. Many networks speak IPv4 and IPv6 at the same time. The old list does not look at IPv6 at all. So everybody can walk past it with an IPv6 address.", w: ["IPv4: the list checks", "IPv6: nobody checks"],
        draw: [{ k: "row", x: 100, y: 140, t: 0, at: 3 }, { k: "row", x: 100, y: 250, t: 1, no: true, at: 10 }] },
      { t: "The house with two doors", say: "Think of a house with two doors. You lock the front door every evening. You feel safe. But the back door is open, because you forgot it. A thief does not care which door it is. One open door is enough.", w: ["House", "Front door: locked", "Back door: open"],
        draw: [{ k: "house", x: 320, y: 170, t: 0, at: .4 }, { k: "line", x: 60, y: 175, x2: 235, y2: 175, at: 2 }, { k: "line", x: 405, y: 175, x2: 580, y2: 175, at: 6 }, { k: "text", x: 135, y: 130, t: 1, at: 3 }, { k: "text", x: 505, y: 130, t: 2, at: 7 }, { k: "go", icon: "letter", x: 570, y: 200, x2: 410, y2: 200, at: 10 }] },
      { t: "What is the same", say: "You know most of it already. The guard reads from the top. The first line that fits counts. And at the end stands the invisible line that stops everything else. A list for IPv6 works in the same way.", w: ["Read from the top", "The first match counts", "The end: everything else stops"],
        draw: [{ k: "row", x: 90, y: 110, t: 0, at: 3 }, { k: "row", x: 90, y: 200, t: 1, at: 5 }, { k: "row", x: 90, y: 290, t: 2, no: true, at: 8 }] },
      { t: "What is different", say: "Three things are new. First, an IPv6 list always has a name, never a number. Second, there is no wildcard mask. You write the network with slash 64, and that is all. Third, you put the list on the port with another word: traffic-filter.", w: ["Always a name", "/64, no wildcard mask", "ipv6 traffic-filter"],
        draw: [{ k: "part", x: 320, y: 95, w: 480, h: 70, t: 0, at: 3 }, { k: "part", x: 320, y: 195, w: 480, h: 70, t: 1, at: 7 }, { k: "part", x: 320, y: 295, w: 480, h: 70, key: 1, t: 2, at: 13 }] },
      { t: "The neighbours must be able to talk", say: "IPv6 has no ARP. A device asks for its neighbour with a small ICMP message. If a list stops these questions, nothing works any more. So a Cisco router lets them pass by itself, just before the invisible last line. But if you write deny any any yourself, your line comes first, and the neighbours go silent.", w: ["PC", "Router", "Who has this address?", "Let these questions pass!"],
        draw: [{ k: "pc", x: 110, y: 150, t: 0, at: .4 }, { k: "router", x: 530, y: 150, t: 1, at: .4 }, { k: "line", x: 185, y: 150, x2: 450, y2: 150, at: 1 }, { k: "go", icon: "icmp", x: 200, y: 150, x2: 430, y2: 150, at: 4 }, { k: "text", x: 320, y: 90, t: 2, at: 4 }, { k: "row", x: 130, y: 300, t: 3, at: 11 }] },
      { t: "Our plan", say: "We take the network of Lab 60 and give everybody a second address, an IPv6 one. Then we show the open back door. After that we write a list with the name SIX and close the door. At the end only PC0 may still ping the server.", w: ["Give IPv6 addresses", "Show the open back door", "Write the list SIX", "Let only PC0 ping"],
        draw: [{ k: "row", y: 85, t: 0, at: 1.5 }, { k: "row", y: 162, t: 1, no: true, at: 6 }, { k: "row", y: 239, t: 2, at: 8 }, { k: "row", y: 316, t: 3, at: 12 }] }
    ],
    steps: [
      { t: "Open the network of Lab 60", img: "01-network", hi: [90, 170, 560, 322], show: N, do: ["Open the file of Lab 60 and save it under a new name."], why: "Everything is still in it: the IPv4 addresses and the list OFFICE. It lets PC1 open only web pages on the server." },
      { t: "IPv6 on the router", img: "02-router", hi: [418, 474, 650, 150], show: R, do: ["Open the router, CLI, and type the commands."], cmd: "enable\nconf t\nipv6 unicast-routing\nint fa0/0\nipv6 address 2001:db8:1::1/64\nint fa0/1\nipv6 address 2001:db8:2::1/64\nend", why: "Each port keeps its IPv4 address and gets an IPv6 address as well. You know this from Lab 42. It is called dual stack." },
      { t: "IPv6 on the PCs", img: "03-pc0", hi: [416, 330, 654, 104], show: P, do: ["PC0: 2001:db8:1::10, prefix 64, gateway 2001:db8:1::1", "PC1: 2001:db8:1::11, the same gateway."], why: "Look at the IP Configuration window. The IPv4 address on top stays, and the IPv6 address comes below it." },
      { t: "IPv6 on the server", img: "04-server", hi: [416, 349, 654, 104], show: F, do: ["Server0: 2001:db8:2::10, prefix 64, gateway 2001:db8:2::1"], why: "Now the server can be reached in two ways." },
      { t: "The open back door", img: "05-gap", hi: [420, 152, 420, 362], show: F, do: ["Ping the server from PC1, first with IPv4, then with IPv6."], cmd: "ping 192.168.2.10\nping 2001:db8:2::10", why: "With IPv4 the router says no. With IPv6 four answers come. It is the same PC, the same server and the same cable. The list OFFICE did not even look.",
        flow: trip("PC1", "ICMP", "Server, are you there?", "Yes, I am here.", "IPv6? I have no list for that. Go on.") },
      { t: "Write the list SIX", img: "06-list", hi: [418, 459, 650, 164], show: F, do: ["Write three lines and put the list on the port to the PCs."], cmd: "conf t\nipv6 access-list SIX\npermit tcp 2001:db8:1::/64 host 2001:db8:2::10 eq 80\ndeny ipv6 any host 2001:db8:2::10\npermit ipv6 any any\nint fa0/0\nipv6 traffic-filter SIX in\nend", why: "It is the same rule as OFFICE: web pages yes, everything else to the server no. Instead of ip you write ipv6. Instead of the wildcard mask you write slash 64. And the word access-group becomes traffic-filter." },
      { t: "The back door is closed", img: "07-noping", hi: [420, 488, 420, 168], show: F, do: ["Ping the server from PC1 with IPv6 again."], cmd: "ping 2001:db8:2::10", why: "Destination host unreachable. The answer comes from the router, 2001:DB8:1::1.",
        flow: no("PC1", "You are in my new list. Stop.") },
      { t: "The web page still opens", img: "08-web", hi: [414, 90, 660, 236], show: F, do: ["Open the Web Browser on PC1.", "Address: http://[2001:db8:2::10]"], why: "An IPv6 address in a browser needs square brackets. Without them the browser takes the colons for a port number.",
        flow: trip("PC1", "HTTP", "The page, please.", "Here is the page.", "Port 80? Allowed.", "GET /", "200 OK") },
      { t: "The guard counts", img: "09-count", hi: [418, 529, 520, 80], show: F, do: ["Look at the list."], cmd: "show ipv6 access-list", why: "The web line has 5 matches, the deny line has 4. In Packet Tracer the lines of an IPv6 list have no numbers. On a real router you see them, and you can put in a line with sequence 15." },
      { t: "PC0 is stuck too", img: "10-pc0-stuck", hi: [420, 152, 420, 168], show: F, do: ["Ping the server from PC0."], cmd: "ping 2001:db8:2::10", why: "The person at PC0 looks after the server and needs the ping. If we write a new line now, it goes to the end of the list. There it comes after the deny, and nobody ever reads it.",
        flow: no("PC0", "Only web pages. Stop.") },
      { t: "Write the list again", img: "11-rewrite", hi: [418, 459, 650, 164], show: F, do: ["Delete the list and write it again with four lines."], cmd: "conf t\nno ipv6 access-list SIX\nipv6 access-list SIX\npermit tcp 2001:db8:1::/64 host 2001:db8:2::10 eq 80\npermit icmp host 2001:db8:1::10 host 2001:db8:2::10\ndeny ipv6 any host 2001:db8:2::10\npermit ipv6 any any\nend", why: "The new second line lets PC0 ping, and it stands before the deny. The port still knows the name SIX, so you do not need to put the list on it again. In a real network the door is open for a moment while you do this." },
      { t: "PC0 may ping", img: "12-pc0-ok", hi: [420, 320, 420, 196], show: F, do: ["Ping the server from PC0 again."], cmd: "ping 2001:db8:2::10", why: "Four answers. The second line fits PC0.",
        flow: trip("PC0", "ICMP", "Server, are you there?", "Yes, I am here.", "The second line fits. Go on.") },
      { t: "PC1 still may not", img: "13-pc1-still", hi: [420, 488, 420, 168], show: F, do: ["Ping the server from PC1 once more."], cmd: "ping 2001:db8:2::10", why: "Only one number is different: PC1 ends with 11, PC0 with 10. The word host means exactly this one address.",
        flow: no("PC1", "Only PC0 may ping. Stop.") },
      { t: "Which list is on the port?", img: "14-port", hi: [418, 154, 330, 32], show: F, do: ["Look at the IPv6 details of the port."], cmd: "show ipv6 interface fa0/0", why: "Inbound access list SIX. If a list does nothing, look here first. Often it is written well, but it is on no port." },
      { t: "All lists together", img: "15-lists", hi: [418, 306, 540, 260], show: F, do: ["Show all lists and save."], cmd: "show access-lists\nwrite", why: "OFFICE guards the IPv4 door, SIX guards the IPv6 door. In SIX the ping line has 4 matches, that is PC0. The deny line has 4, that is PC1. OFFICE and SIX say the same thing, each for its own door." },
      { t: "The finished network", img: "16-network", hi: [90, 170, 560, 322], show: F, do: ["Save the file with Ctrl+S."], why: "Remember one rule: if a network speaks two languages, every rule must be written in both." }
    ],
    fix: [["The list does nothing", "Look with show ipv6 interface fa0/0. For IPv6 the command is ipv6 traffic-filter, not ip access-group."], ["Nothing works with IPv6 any more", "You probably forgot permit ipv6 any any at the end. Or you wrote deny ipv6 any any yourself and stopped the questions of the neighbours."], ["The web page does not open", "Write the address in square brackets: http://[2001:db8:2::10]"], ["My new line has no effect", "It stands at the end, after the deny. Delete the list and write it again in the right order."]],
    quiz: ["A company has a perfect IPv4 list. All its computers also get an IPv6 address automatically. Is the company safe?", "No. The IPv4 list does not look at IPv6. The company needs the same rules as an IPv6 list, or it must turn off IPv6 where nobody needs it."],
    test: [
      { q: "What does an IPv4 list do with an IPv6 message?", o: ["It stops it", "Nothing, it does not look at it", "It changes it to IPv4"], a: 1, w: "Each list looks only at its own kind of message." },
      { q: "How do you put an IPv6 list on a port?", o: ["ip access-group SIX in", "ipv6 access-class SIX in", "ipv6 traffic-filter SIX in"], a: 2, w: "On a port the word is traffic-filter. The word access-class is for the vty lines." },
      { q: "How do you write a whole network in an IPv6 list?", o: ["2001:db8:1::/64", "2001:db8:1:: 0.0.0.255", "host 2001:db8:1::"], a: 0, w: "IPv6 lists use the prefix length, not a wildcard mask." },
      { q: "Can an IPv6 list have the number 10 like a standard list?", o: ["Yes, always", "Only on switches", "No, it always has a name"], a: 2, w: "There are only named IPv6 lists." },
      { q: "How do you open an IPv6 address in the browser?", o: ["http://2001:db8:2::10", "http://[2001:db8:2::10]", "http://(2001:db8:2::10)"], a: 1, w: "The square brackets keep the colons of the address together." }
    ],
    ask: [
      ["What are the differences between IPv4 and IPv6 ACLs?", "IPv6 ACLs are always named, use a prefix length instead of a wildcard mask, and go on a port with ipv6 traffic-filter. They also allow neighbour discovery before the implicit deny."],
      ["Which hidden lines are at the end of an IPv6 ACL?", "permit icmp any any nd-na, permit icmp any any nd-ns, and then deny ipv6 any any."],
      ["Why can an explicit deny ipv6 any any break the network?", "It stands before the hidden lines for neighbour discovery. Then devices cannot find the MAC address of their neighbours. Permit nd-na and nd-ns before it."],
      ["Why should you not block all ICMPv6?", "IPv6 needs it for neighbour discovery, router advertisements and Path MTU Discovery. Without Packet Too Big messages, large packets can get lost."],
      ["How do you limit SSH to the router over IPv6?", "Write an IPv6 ACL and put it on the vty lines with ipv6 access-class NAME in."],
      ["What is the risk of dual stack for security?", "There are two ways to every device. If only IPv4 is filtered, IPv6 goes around the firewall rules. Both need the same rules."]
    ],
    hi: {
      title: "IPv6 ACL", goal: "देखें कि IPv4 की सूची IPv6 को नहीं रोकती, और यह दूसरा दरवाज़ा भी बंद करें।",
      example: "आप हर शाम घर का सामने वाला दरवाज़ा बंद करते हैं। पर पीछे का दरवाज़ा पूरा खुला है।", need: "Lab 60 का नेटवर्क: एक 2811 router, एक 2960 switch, दो PC और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 60 में हमने एक सूची लिखी जो server को बचाती है। पर वह IPv4 की सूची थी। बहुत से नेटवर्क IPv4 और IPv6 दोनों एक साथ बोलते हैं। पुरानी सूची IPv6 को देखती ही नहीं। इसलिए IPv6 पते से कोई भी उसके बग़ल से निकल सकता है।", w: ["IPv4: सूची जाँचती है", "IPv6: कोई नहीं जाँचता"] },
        { t: "दो दरवाज़ों वाला घर", say: "दो दरवाज़ों वाला एक घर सोचिए। आप हर शाम सामने का दरवाज़ा बंद करते हैं। आपको लगता है सब सुरक्षित है। पर पीछे का दरवाज़ा खुला है, क्योंकि आप उसे भूल गए। चोर को फ़र्क़ नहीं पड़ता कि कौन-सा दरवाज़ा है। एक खुला दरवाज़ा काफ़ी है।", w: ["घर", "सामने: बंद", "पीछे: खुला"] },
        { t: "क्या वैसा ही है", say: "ज़्यादातर बातें आप पहले से जानते हैं। पहरेदार ऊपर से पढ़ता है। जो पहली लाइन बैठे, वही मानी जाती है। और अंत में वह अदृश्य लाइन है जो बाक़ी सब रोक देती है। IPv6 की सूची भी ऐसे ही काम करती है।", w: ["ऊपर से पढ़ना", "पहला match मान्य", "अंत: बाक़ी सब रुकता है"] },
        { t: "क्या अलग है", say: "तीन बातें नई हैं। पहली, IPv6 की सूची का हमेशा नाम होता है, नंबर कभी नहीं। दूसरी, wildcard mask नहीं होता। आप नेटवर्क को slash 64 के साथ लिखते हैं, बस। तीसरी, सूची को पोर्ट पर दूसरे शब्द से लगाते हैं: traffic-filter।", w: ["हमेशा एक नाम", "/64, wildcard mask नहीं", "ipv6 traffic-filter"] },
        { t: "पड़ोसियों को बात करनी है", say: "IPv6 में ARP नहीं है। Device अपने पड़ोसी को एक छोटे ICMP संदेश से खोजता है। अगर सूची ये सवाल रोक दे, तो कुछ भी नहीं चलता। इसलिए Cisco router इन्हें ख़ुद जाने देता है, अदृश्य आख़िरी लाइन से ठीक पहले। पर अगर आप ख़ुद deny any any लिखें, तो आपकी लाइन पहले आती है, और पड़ोसी चुप हो जाते हैं।", w: ["PC", "Router", "यह पता किसका है?", "ये सवाल जाने दें!"] },
        { t: "हमारी योजना", say: "हम Lab 60 का नेटवर्क लेते हैं और सबको दूसरा पता देते हैं, IPv6 वाला। फिर हम पीछे का खुला दरवाज़ा दिखाते हैं। उसके बाद SIX नाम की सूची लिखकर दरवाज़ा बंद करते हैं। अंत में सिर्फ़ PC0 server को ping कर सकता है।", w: ["IPv6 पते दें", "खुला दरवाज़ा दिखाएँ", "सूची SIX लिखें", "सिर्फ़ PC0 ping करे"] }
      ],
      steps: [
        { t: "Lab 60 का नेटवर्क खोलें", do: ["Lab 60 की फ़ाइल खोलें और नए नाम से सेव करें।"], why: "सब कुछ अब भी उसमें है: IPv4 पते और सूची OFFICE। वह PC1 को server पर सिर्फ़ web page खोलने देती है।" },
        { t: "Router पर IPv6", do: ["Router खोलें, CLI, और command लिखें।"], why: "हर पोर्ट का IPv4 पता रहता है और साथ में एक IPv6 पता मिलता है। यह आप Lab 42 से जानते हैं। इसे dual stack कहते हैं।" },
        { t: "PC पर IPv6", do: ["PC0: 2001:db8:1::10, prefix 64, gateway 2001:db8:1::1", "PC1: 2001:db8:1::11, वही gateway।"], why: "IP Configuration की विंडो देखें। ऊपर का IPv4 पता वैसा ही रहता है, और IPv6 पता उसके नीचे आता है।" },
        { t: "Server पर IPv6", do: ["Server0: 2001:db8:2::10, prefix 64, gateway 2001:db8:2::1"], why: "अब server तक दो रास्तों से पहुँचा जा सकता है।" },
        { t: "पीछे का खुला दरवाज़ा", do: ["PC1 से server को ping करें, पहले IPv4 से, फिर IPv6 से।"], why: "IPv4 से router मना करता है। IPv6 से चार जवाब आते हैं। वही PC, वही server और वही केबल। सूची OFFICE ने देखा तक नहीं।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "IPv6? उसकी सूची मेरे पास नहीं। जाइए।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "सूची SIX लिखें", do: ["तीन लाइनें लिखें और सूची को PC की तरफ़ वाले पोर्ट पर लगाएँ।"], why: "नियम वही है जो OFFICE में है: web page हाँ, server पर बाक़ी सब नहीं। ip की जगह ipv6 लिखते हैं। Wildcard mask की जगह slash 64 लिखते हैं। और access-group की जगह traffic-filter आता है।" },
        { t: "पीछे का दरवाज़ा बंद", do: ["PC1 से server को IPv6 से फिर ping करें।"], why: "Destination host unreachable। जवाब router से आता है, 2001:DB8:1::1।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "आप मेरी नई सूची में हैं। रुकिए।", "आप मेरी नई सूची में हैं। रुकिए।"] },
        { t: "Web page अब भी खुलता है", do: ["PC1 पर Web Browser खोलें।", "पता: http://[2001:db8:2::10]"], why: "Browser में IPv6 पते को square bracket चाहिए। उनके बिना browser colon को पोर्ट नंबर समझ लेता है।", say: ["Page दीजिए।", "Page दीजिए।", "पोर्ट 80? अनुमति है।", "यह रहा page।", "यह रहा page।", "यह रहा page।"] },
        { t: "पहरेदार गिनता है", do: ["सूची देखें।"], why: "Web वाली लाइन में 5 match, deny वाली में 4। Packet Tracer में IPv6 सूची की लाइनों के नंबर नहीं होते। असली router पर वे दिखते हैं, और आप sequence 15 से बीच में लाइन डाल सकते हैं।" },
        { t: "PC0 भी अटक गया", do: ["PC0 से server को ping करें।"], why: "PC0 पर बैठा व्यक्ति server की देखभाल करता है और उसे ping चाहिए। अगर अब नई लाइन लिखें, तो वह सूची के अंत में जाती है। वहाँ वह deny के बाद आती है, और उसे कभी कोई नहीं पढ़ता।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "सिर्फ़ web page। रुकिए।", "सिर्फ़ web page। रुकिए।"] },
        { t: "सूची फिर से लिखें", do: ["सूची मिटाएँ और उसे चार लाइनों के साथ फिर लिखें।"], why: "नई दूसरी लाइन PC0 को ping करने देती है, और वह deny से पहले है। पोर्ट को SIX नाम अब भी याद है, इसलिए सूची दोबारा लगानी नहीं पड़ती। असली नेटवर्क में इस दौरान दरवाज़ा एक पल के लिए खुला रहता है।" },
        { t: "PC0 ping कर सकता है", do: ["PC0 से server को फिर ping करें।"], why: "चार जवाब। दूसरी लाइन PC0 पर बैठती है।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "दूसरी लाइन बैठती है। जाइए।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "PC1 अब भी नहीं", do: ["PC1 से server को एक बार और ping करें।"], why: "सिर्फ़ एक नंबर का फ़र्क़ है: PC1 के अंत में 11 है, PC0 के अंत में 10। host का मतलब है ठीक यही एक पता।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "सिर्फ़ PC0 ping कर सकता है। रुकिए।", "सिर्फ़ PC0 ping कर सकता है। रुकिए।"] },
        { t: "पोर्ट पर कौन-सी सूची है?", do: ["पोर्ट की IPv6 जानकारी देखें।"], why: "Inbound access list SIX। अगर सूची कुछ नहीं करती, तो पहले यहाँ देखें। अक्सर वह ठीक लिखी होती है, पर किसी पोर्ट पर नहीं होती।" },
        { t: "सारी सूचियाँ एक साथ", do: ["सारी सूचियाँ देखें और सेव करें।"], why: "OFFICE IPv4 का दरवाज़ा देखती है, SIX IPv6 का। SIX में ping वाली लाइन में 4 match हैं, यह PC0 है। Deny वाली में 4, यह PC1 है। OFFICE और SIX एक ही बात कहती हैं, हर एक अपने दरवाज़े के लिए।" },
        { t: "तैयार नेटवर्क", do: ["Ctrl+S से फ़ाइल सेव करें।"], why: "एक नियम याद रखें: अगर नेटवर्क दो भाषाएँ बोलता है, तो हर नियम दोनों में लिखना है।" }
      ],
      fix: [["सूची कुछ नहीं करती", "show ipv6 interface fa0/0 से देखें। IPv6 के लिए command ipv6 traffic-filter है, ip access-group नहीं।"], ["IPv6 से अब कुछ नहीं चलता", "शायद आप अंत में permit ipv6 any any भूल गए। या आपने ख़ुद deny ipv6 any any लिखकर पड़ोसियों के सवाल रोक दिए।"], ["Web page नहीं खुलता", "पता square bracket में लिखें: http://[2001:db8:2::10]"], ["मेरी नई लाइन का असर नहीं होता", "वह अंत में है, deny के बाद। सूची मिटाएँ और सही क्रम में फिर लिखें।"]],
      quiz: ["एक कंपनी के पास बिल्कुल सही IPv4 सूची है। उसके सब computer को अपने आप IPv6 पता भी मिलता है। क्या कंपनी सुरक्षित है?", "नहीं। IPv4 सूची IPv6 को नहीं देखती। कंपनी को वही नियम IPv6 सूची में भी चाहिए, या जहाँ ज़रूरत नहीं वहाँ IPv6 बंद करना है।"],
      test: [
        { q: "IPv4 सूची IPv6 संदेश के साथ क्या करती है?", o: ["उसे रोकती है", "कुछ नहीं, वह उसे देखती ही नहीं", "उसे IPv4 में बदलती है"], w: "हर सूची सिर्फ़ अपनी तरह के संदेश देखती है।" },
        { q: "IPv6 सूची को पोर्ट पर कैसे लगाते हैं?", o: ["ip access-group SIX in", "ipv6 access-class SIX in", "ipv6 traffic-filter SIX in"], w: "पोर्ट पर शब्द traffic-filter है। access-class शब्द vty लाइनों के लिए है।" },
        { q: "IPv6 सूची में पूरा नेटवर्क कैसे लिखते हैं?", o: ["2001:db8:1::/64", "2001:db8:1:: 0.0.0.255", "host 2001:db8:1::"], w: "IPv6 सूची prefix की लंबाई लेती है, wildcard mask नहीं।" },
        { q: "क्या IPv6 सूची का नंबर 10 हो सकता है, जैसे standard सूची का?", o: ["हाँ, हमेशा", "सिर्फ़ switch पर", "नहीं, उसका हमेशा नाम होता है"], w: "IPv6 की सिर्फ़ नाम वाली सूचियाँ होती हैं।" },
        { q: "Browser में IPv6 पता कैसे खोलते हैं?", o: ["http://2001:db8:2::10", "http://[2001:db8:2::10]", "http://(2001:db8:2::10)"], w: "Square bracket पते के colon को एक साथ रखते हैं।" }
      ],
      ask: [
        ["IPv4 और IPv6 ACL में क्या फ़र्क़ है?", "IPv6 ACL का हमेशा नाम होता है, wildcard mask की जगह prefix की लंबाई होती है, और वह ipv6 traffic-filter से पोर्ट पर लगती है। वह implicit deny से पहले neighbour discovery को भी जाने देती है।"],
        ["IPv6 ACL के अंत में कौन-सी छिपी लाइनें हैं?", "permit icmp any any nd-na, permit icmp any any nd-ns, और फिर deny ipv6 any any।"],
        ["ख़ुद लिखा deny ipv6 any any नेटवर्क क्यों तोड़ सकता है?", "वह neighbour discovery की छिपी लाइनों से पहले आता है। तब device अपने पड़ोसी का MAC पता नहीं खोज पाते। उससे पहले nd-na और nd-ns को permit करें।"],
        ["सारा ICMPv6 क्यों नहीं रोकना चाहिए?", "IPv6 को वह neighbour discovery, router advertisement और Path MTU Discovery के लिए चाहिए। Packet Too Big संदेश के बिना बड़े packet खो सकते हैं।"],
        ["IPv6 पर router का SSH कैसे सीमित करते हैं?", "एक IPv6 ACL लिखें और उसे ipv6 access-class NAME in से vty लाइनों पर लगाएँ।"],
        ["Dual stack में सुरक्षा का ख़तरा क्या है?", "हर device तक दो रास्ते होते हैं। अगर सिर्फ़ IPv4 filter हो, तो IPv6 firewall के नियमों के बग़ल से निकल जाता है। दोनों को वही नियम चाहिए।"]
      ]
    },
    bn: {
      title: "IPv6 ACL", goal: "দেখুন যে IPv4-এর তালিকা IPv6-কে আটকায় না, আর এই দ্বিতীয় দরজাটিও বন্ধ করুন।",
      example: "আপনি রোজ সন্ধ্যায় বাড়ির সামনের দরজা বন্ধ করেন। কিন্তু পিছনের দরজা পুরো খোলা।", need: "Lab 60-এর নেটওয়ার্ক: একটি 2811 router, একটি 2960 switch, দুটি PC আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 60-এ আমরা একটি তালিকা লিখেছি যা server-কে রক্ষা করে। কিন্তু সেটি ছিল IPv4-এর তালিকা। অনেক নেটওয়ার্ক একসঙ্গে IPv4 আর IPv6 দুটিই বলে। পুরোনো তালিকা IPv6-এর দিকে তাকায়ই না। তাই IPv6 ঠিকানা দিয়ে যে কেউ তার পাশ দিয়ে চলে যেতে পারে।", w: ["IPv4: তালিকা যাচাই করে", "IPv6: কেউ যাচাই করে না"] },
        { t: "দুই দরজার বাড়ি", say: "দুটি দরজার একটি বাড়ি ভাবুন। আপনি রোজ সন্ধ্যায় সামনের দরজা বন্ধ করেন। আপনার মনে হয় সব নিরাপদ। কিন্তু পিছনের দরজা খোলা, কারণ আপনি সেটি ভুলে গেছেন। চোরের কাছে কোন দরজা তাতে কিছু যায় আসে না। একটি খোলা দরজাই যথেষ্ট।", w: ["বাড়ি", "সামনে: বন্ধ", "পিছনে: খোলা"] },
        { t: "কী একই রকম", say: "বেশিরভাগটাই আপনি আগে থেকে জানেন। পাহারাদার উপর থেকে পড়েন। প্রথম যে লাইন মেলে, সেটিই মানা হয়। আর শেষে থাকে সেই অদৃশ্য লাইন, যা বাকি সব আটকায়। IPv6-এর তালিকাও একইভাবে কাজ করে।", w: ["উপর থেকে পড়া", "প্রথম match মানা হয়", "শেষে: বাকি সব থামে"] },
        { t: "কী আলাদা", say: "তিনটি জিনিস নতুন। প্রথমত, IPv6 তালিকার সব সময় একটি নাম থাকে, কখনও নম্বর নয়। দ্বিতীয়ত, wildcard mask নেই। আপনি নেটওয়ার্কটি slash 64 দিয়ে লেখেন, ব্যস। তৃতীয়ত, তালিকাটি পোর্টে বসান অন্য একটি শব্দ দিয়ে: traffic-filter।", w: ["সব সময় একটি নাম", "/64, wildcard mask নয়", "ipv6 traffic-filter"] },
        { t: "প্রতিবেশীদের কথা বলতে হবে", say: "IPv6-এ ARP নেই। Device তার প্রতিবেশীকে একটি ছোট ICMP বার্তা দিয়ে খোঁজে। তালিকা যদি এই প্রশ্নগুলি আটকায়, তবে কিছুই চলে না। তাই Cisco router নিজে থেকেই এগুলি যেতে দেয়, অদৃশ্য শেষ লাইনের ঠিক আগে। কিন্তু আপনি নিজে deny any any লিখলে আপনার লাইন আগে আসে, আর প্রতিবেশীরা চুপ হয়ে যায়।", w: ["PC", "Router", "এই ঠিকানা কার?", "এই প্রশ্ন যেতে দিন!"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা Lab 60-এর নেটওয়ার্ক নিই আর সবাইকে দ্বিতীয় একটি ঠিকানা দিই, IPv6-এর। তারপর পিছনের খোলা দরজাটি দেখাই। এরপর SIX নামে একটি তালিকা লিখে দরজা বন্ধ করি। শেষে শুধু PC0 server-কে ping করতে পারে।", w: ["IPv6 ঠিকানা দিন", "খোলা দরজা দেখান", "তালিকা SIX লিখুন", "শুধু PC0 ping করুক"] }
      ],
      steps: [
        { t: "Lab 60-এর নেটওয়ার্ক খুলুন", do: ["Lab 60-এর ফাইল খুলে নতুন নামে সেভ করুন।"], why: "সব এখনও তাতে আছে: IPv4 ঠিকানা আর তালিকা OFFICE। এটি PC1-কে server-এ শুধু web page খুলতে দেয়।" },
        { t: "Router-এ IPv6", do: ["Router খুলুন, CLI, আর command লিখুন।"], why: "প্রতিটি পোর্টের IPv4 ঠিকানা থাকে, সঙ্গে একটি IPv6 ঠিকানাও পায়। এটি আপনি Lab 42 থেকে জানেন। একে বলে dual stack।" },
        { t: "PC-তে IPv6", do: ["PC0: 2001:db8:1::10, prefix 64, gateway 2001:db8:1::1", "PC1: 2001:db8:1::11, একই gateway।"], why: "IP Configuration-এর জানালা দেখুন। উপরের IPv4 ঠিকানা একই থাকে, আর IPv6 ঠিকানা তার নিচে আসে।" },
        { t: "Server-এ IPv6", do: ["Server0: 2001:db8:2::10, prefix 64, gateway 2001:db8:2::1"], why: "এখন server-এর কাছে দুই পথে পৌঁছানো যায়।" },
        { t: "পিছনের খোলা দরজা", do: ["PC1 থেকে server-কে ping করুন, আগে IPv4 দিয়ে, তারপর IPv6 দিয়ে।"], why: "IPv4-এ router না বলে। IPv6-এ চারটি উত্তর আসে। একই PC, একই server আর একই কেবল। তালিকা OFFICE তাকায়ওনি।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "IPv6? তার তালিকা আমার কাছে নেই। যান।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "তালিকা SIX লিখুন", do: ["তিনটি লাইন লিখে তালিকাটি PC-দের দিকের পোর্টে বসান।"], why: "নিয়মটি OFFICE-এর মতোই: web page হ্যাঁ, server-এ বাকি সব না। ip-র জায়গায় ipv6 লেখেন। Wildcard mask-এর জায়গায় slash 64 লেখেন। আর access-group-এর জায়গায় আসে traffic-filter।" },
        { t: "পিছনের দরজা বন্ধ", do: ["PC1 থেকে server-কে IPv6 দিয়ে আবার ping করুন।"], why: "Destination host unreachable। উত্তর আসে router থেকে, 2001:DB8:1::1।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "আপনি আমার নতুন তালিকায়। থামুন।", "আপনি আমার নতুন তালিকায়। থামুন।"] },
        { t: "Web page এখনও খোলে", do: ["PC1-এ Web Browser খুলুন।", "ঠিকানা: http://[2001:db8:2::10]"], why: "Browser-এ IPv6 ঠিকানার square bracket লাগে। তা না থাকলে browser colon-কে পোর্ট নম্বর ভাবে।", say: ["Page-টি দিন।", "Page-টি দিন।", "পোর্ট 80? অনুমতি আছে।", "এই নিন page।", "এই নিন page।", "এই নিন page।"] },
        { t: "পাহারাদার গোনেন", do: ["তালিকাটি দেখুন।"], why: "Web লাইনে 5টি match, deny লাইনে 4টি। Packet Tracer-এ IPv6 তালিকার লাইনে নম্বর থাকে না। আসল router-এ তা দেখা যায়, আর sequence 15 দিয়ে মাঝখানে লাইন বসানো যায়।" },
        { t: "PC0-ও আটকে গেল", do: ["PC0 থেকে server-কে ping করুন।"], why: "PC0-র মানুষটি server দেখাশোনা করেন, তাঁর ping দরকার। এখন নতুন লাইন লিখলে তা তালিকার শেষে যায়। সেখানে তা deny-এর পরে আসে, আর কেউ কখনও পড়ে না।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "শুধু web page। থামুন।", "শুধু web page। থামুন।"] },
        { t: "তালিকা আবার লিখুন", do: ["তালিকাটি মুছে চারটি লাইন দিয়ে আবার লিখুন।"], why: "নতুন দ্বিতীয় লাইন PC0-কে ping করতে দেয়, আর তা deny-এর আগে আছে। পোর্টটি SIX নামটি মনে রেখেছে, তাই তালিকা আবার বসাতে হয় না। আসল নেটওয়ার্কে এই সময় দরজা এক মুহূর্ত খোলা থাকে।" },
        { t: "PC0 ping করতে পারে", do: ["PC0 থেকে server-কে আবার ping করুন।"], why: "চারটি উত্তর। দ্বিতীয় লাইন PC0-র সঙ্গে মেলে।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "দ্বিতীয় লাইন মেলে। যান।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "PC1 এখনও পারে না", do: ["PC1 থেকে server-কে আরেকবার ping করুন।"], why: "শুধু একটি সংখ্যার তফাত: PC1-এর শেষে 11, PC0-র শেষে 10। host মানে ঠিক এই একটি ঠিকানা।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "শুধু PC0 ping করতে পারে। থামুন।", "শুধু PC0 ping করতে পারে। থামুন।"] },
        { t: "পোর্টে কোন তালিকা আছে?", do: ["পোর্টের IPv6 তথ্য দেখুন।"], why: "Inbound access list SIX। তালিকা কিছু না করলে আগে এখানে দেখুন। অনেক সময় তা ঠিকই লেখা থাকে, কিন্তু কোনো পোর্টে বসানো থাকে না।" },
        { t: "সব তালিকা একসঙ্গে", do: ["সব তালিকা দেখুন আর সেভ করুন।"], why: "OFFICE IPv4-এর দরজা পাহারা দেয়, SIX দেয় IPv6-এর দরজা। SIX-এ ping লাইনে 4টি match, সেটি PC0। Deny লাইনে 4টি, সেটি PC1। OFFICE আর SIX একই কথা বলে, যে যার দরজার জন্য।" },
        { t: "তৈরি নেটওয়ার্ক", do: ["Ctrl+S দিয়ে ফাইল সেভ করুন।"], why: "একটি নিয়ম মনে রাখুন: নেটওয়ার্ক দুই ভাষায় কথা বললে প্রতিটি নিয়ম দুটিতেই লিখতে হয়।" }
      ],
      fix: [["তালিকা কিছুই করে না", "show ipv6 interface fa0/0 দিয়ে দেখুন। IPv6-এর command হলো ipv6 traffic-filter, ip access-group নয়।"], ["IPv6-এ আর কিছুই চলে না", "হয়তো শেষে permit ipv6 any any ভুলে গেছেন। অথবা নিজে deny ipv6 any any লিখে প্রতিবেশীদের প্রশ্ন আটকে দিয়েছেন।"], ["Web page খোলে না", "ঠিকানা square bracket-এ লিখুন: http://[2001:db8:2::10]"], ["আমার নতুন লাইনের কোনো ফল নেই", "তা শেষে আছে, deny-এর পরে। তালিকা মুছে ঠিক ক্রমে আবার লিখুন।"]],
      quiz: ["একটি কোম্পানির নিখুঁত IPv4 তালিকা আছে। তার সব computer নিজে থেকেই IPv6 ঠিকানাও পায়। কোম্পানিটি কি নিরাপদ?", "না। IPv4 তালিকা IPv6-এর দিকে তাকায় না। কোম্পানির একই নিয়ম IPv6 তালিকাতেও চাই, অথবা যেখানে দরকার নেই সেখানে IPv6 বন্ধ করতে হবে।"],
      test: [
        { q: "IPv4 তালিকা IPv6 বার্তার সঙ্গে কী করে?", o: ["আটকে দেয়", "কিছুই না, সে তাকায়ই না", "IPv4-এ বদলে দেয়"], w: "প্রতিটি তালিকা শুধু নিজের ধরনের বার্তা দেখে।" },
        { q: "IPv6 তালিকা পোর্টে কীভাবে বসান?", o: ["ip access-group SIX in", "ipv6 access-class SIX in", "ipv6 traffic-filter SIX in"], w: "পোর্টে শব্দটি traffic-filter। access-class শব্দটি vty লাইনের জন্য।" },
        { q: "IPv6 তালিকায় পুরো নেটওয়ার্ক কীভাবে লেখেন?", o: ["2001:db8:1::/64", "2001:db8:1:: 0.0.0.255", "host 2001:db8:1::"], w: "IPv6 তালিকা prefix-এর দৈর্ঘ্য নেয়, wildcard mask নয়।" },
        { q: "Standard তালিকার মতো IPv6 তালিকার নম্বর কি 10 হতে পারে?", o: ["হ্যাঁ, সব সময়", "শুধু switch-এ", "না, তার সব সময় নাম থাকে"], w: "IPv6-এর শুধু নামওয়ালা তালিকা আছে।" },
        { q: "Browser-এ IPv6 ঠিকানা কীভাবে খোলেন?", o: ["http://2001:db8:2::10", "http://[2001:db8:2::10]", "http://(2001:db8:2::10)"], w: "Square bracket ঠিকানার colon-গুলিকে একসঙ্গে রাখে।" }
      ],
      ask: [
        ["IPv4 আর IPv6 ACL-এর তফাত কী?", "IPv6 ACL-এর সব সময় নাম থাকে, wildcard mask-এর বদলে prefix-এর দৈর্ঘ্য থাকে, আর তা ipv6 traffic-filter দিয়ে পোর্টে বসে। Implicit deny-এর আগে সে neighbour discovery-ও যেতে দেয়।"],
        ["IPv6 ACL-এর শেষে কোন লুকোনো লাইন আছে?", "permit icmp any any nd-na, permit icmp any any nd-ns, তারপর deny ipv6 any any।"],
        ["নিজে লেখা deny ipv6 any any নেটওয়ার্ক কেন ভাঙতে পারে?", "তা neighbour discovery-র লুকোনো লাইনের আগে আসে। তখন device প্রতিবেশীর MAC ঠিকানা খুঁজে পায় না। তার আগে nd-na আর nd-ns permit করুন।"],
        ["সব ICMPv6 কেন আটকানো উচিত নয়?", "IPv6-এর তা লাগে neighbour discovery, router advertisement আর Path MTU Discovery-র জন্য। Packet Too Big বার্তা ছাড়া বড় packet হারিয়ে যেতে পারে।"],
        ["IPv6-এ router-এর SSH কীভাবে সীমিত করেন?", "একটি IPv6 ACL লিখে ipv6 access-class NAME in দিয়ে vty লাইনে বসান।"],
        ["Dual stack-এ নিরাপত্তার ঝুঁকি কী?", "প্রতিটি device-এ পৌঁছানোর দুটি পথ থাকে। শুধু IPv4 filter করলে IPv6 firewall-এর নিয়মের পাশ দিয়ে চলে যায়। দুটিরই একই নিয়ম চাই।"]
      ]
    }
  };
}
