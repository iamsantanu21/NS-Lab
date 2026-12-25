{
  const F = ["Laptop0", "Server1", "Switch1", "ASA0", "Switch0", "PC0", "Server0", "Server2", "link", "Laptop0.ip", "Server1.ip", "PC0.ip", "Server0.ip"], G = [...F, "Server2.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20], WEB = [416, 110, 660, 210], X = "203.0.113.100";
  window.LAB = {
    title: "DMZ",
    goal: "Everybody on the internet may see our website, but nobody may come into our office.",
    example: "A shop has a front room for the customers and an office at the back. Customers may come into the shop, but not into the office.",
    need: "The network of Lab 72 and one more server",
    file: "73-dmz.pkt", audio: true, z: .74,
    nodes: { Laptop0: { x: 75, y: 108, kind: "laptop", ip: "203.0.113.66" }, Server1: { x: 75, y: 186, kind: "server", ip: "203.0.113.10" }, Switch1: { x: 215, y: 140, kind: "switch" }, ASA0: { x: 350, y: 106, kind: "router" }, Server2: { x: 350, y: 188, kind: "server", ip: "172.16.0.10" }, Switch0: { x: 485, y: 140, kind: "switch" }, PC0: { x: 625, y: 108, ip: "192.168.1.10" }, Server0: { x: 625, y: 186, kind: "server", ip: "192.168.1.100" } },
    links: [["Laptop0", "Switch1"], ["Server1", "Switch1"], ["Switch1", "ASA0"], ["ASA0", "Server2"], ["ASA0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "Our firewall lets nobody in. That is good, until the company wants its own website. Now strangers must be able to reach one server. If this server stands in the office network, and somebody breaks into it, they stand in the middle of our office.", w: ["Own website", "Strangers may come", "Broken in: inside the office"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 11 }] },
      { t: "The shop and the office", say: "Think of a shop. In front is the sales room. Everybody may come in and look around. Behind it is the office with the money and the papers. Between them is a locked door. If a thief comes into the shop, they can steal something there, but they do not get into the office.", w: ["Street", "Shop", "Office"],
        draw: [{ k: "text", x: 90, y: 220, t: 0, at: .5 }, { k: "house", x: 290, y: 220, t: 1, at: 2 }, { k: "house", x: 520, y: 220, t: 2, at: 6 }, { k: "part", x: 405, y: 230, w: 26, h: 110, key: true, at: 10 }] },
      { t: "DMZ, a third area", say: "In a network this front room is called DMZ, the demilitarised zone. It is a third port on the firewall. Its height is fifty, between the internet with zero and the office with one hundred. So the office can look into the DMZ, but the DMZ cannot look into the office.", w: ["outside 0", "dmz 50", "inside 100"],
        draw: [{ k: "part", x: 120, y: 290, w: 180, h: 70, t: 0, at: 9 }, { k: "part", x: 320, y: 200, w: 180, h: 70, t: 1, key: true, at: 7 }, { k: "part", x: 520, y: 110, w: 180, h: 70, t: 2, at: 11 }] },
      { t: "Address and permission", say: "Two things are needed so that visitors find the shop. First a sign on the street: a public address that always leads to this server. That is static NAT. Second an open shop door: one line that allows web visits, and only web visits. Everything else stays closed.", w: ["Static NAT: the sign", "Access list: the door", "Only web, nothing else"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 10 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "Our plan", say: "We add the third port and the web server. Then the sign and the door. The stranger may open the website, but nothing else. At the end we play the worst case: the web server is in wrong hands and wants to go into the office.", w: ["Third port, level 50", "Sign and door", "Website yes, rest no", "DMZ to office: no"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 3.5 }, { k: "row", y: 239, t: 2, at: 5.5 }, { k: "row", y: 316, t: 3, no: true, at: 9 }] }
    ],
    steps: [
      { t: "A server between the worlds", img: "01-network", hi: [50, 160, 320, 400], show: F, do: ["Open the file of Lab 72 and save it under a new name.", "Add a server and connect it to G1/3 of the ASA."], why: "Server2 will carry our website. It stands neither outside nor inside, but directly on the firewall." },
      { t: "The third port", img: "02-dmz", hi: C(95, 151), show: F, do: ["Open the ASA, CLI."], cmd: "enable\nconf t\nint g1/3\nnameif dmz\nsecurity-level 50\nip address 172.16.0.1 255.255.255.0\nno shutdown\nend\nwrite memory\nshow interface ip brief", why: "Level 50 lies between 0 and 100. The server room of the shop is ready." },
      { t: "The address of the web server", img: "03-server", hi: [636, 176, 432, 74], show: G, do: ["Server2, Desktop, IP Configuration.", "172.16.0.10, mask 255.255.255.0, gateway 172.16.0.1"], why: "This is a private address. Nobody on the internet can reach it directly." },
      { t: "The sign on the street", img: "04-nat", hi: C(95, 123), show: G, do: ["Give the server a fixed public address."], cmd: "conf t\nobject network DMZ-WEB\nhost 172.16.0.10\nnat (dmz,outside) static 203.0.113.100\nend\nwrite memory", why: "Static means: always the same. Whoever asks for 203.0.113.100 is led to 172.16.0.10. In the picture the lines after exit were refused, because the ASA had already left the settings. So type conf t again." },
      { t: "A sign, but a closed door", img: "05-closed", hi: [416, 110, 660, 64], show: G, do: ["Laptop0, Web Browser."], cmd: "http://203.0.113.100", why: "Request Timeout. The address exists, but from 0 to 50 is uphill. Nobody has allowed it yet." },
      { t: "Open the shop door", img: "06-rule", hi: C(200, 221), show: G, do: ["Allow web visits to this one server."], cmd: "conf t\naccess-list FROM-NET extended permit tcp any host 172.16.0.10 eq www\naccess-group FROM-NET in interface outside\nend\nwrite memory\nshow access-list", why: "Read it as: anybody may go to 172.16.0.10, but only for www, that is port 80. The ASA wants the real address here, not the public one. This is a favourite mistake." },
      { t: "Read the policy again", img: "07-service", hi: C(242, 263), show: G, do: ["Take the policy off and on, as in Lab 72."], cmd: "conf t\nno service-policy global_policy global\nservice-policy global_policy global\nend\nwrite memory", why: "Packet Tracer watches the new port dmz only after this. A real ASA does not need it." },
      { t: "The stranger sees the website", img: "08-web", hi: WEB, show: G, do: ["Laptop0, Web Browser, load again."], cmd: "http://203.0.113.100", why: "This time it is good that the stranger gets in. But only into the shop.",
        flow: [["Laptop0", "Switch1", "HTTP", "Show me the website, please.", "req", ["Laptop0", X, "port 80"]], ["Switch1", "ASA0", "HTTP", "For 203.0.113.100.", "req", ["Laptop0", X, "port 80"]], ["ASA0", "Server2", "HTTP", "Web is allowed. That is 172.16.0.10.", "req", ["Laptop0", "172.16.0.10", "port 80"]], ["Server2", "ASA0", "HTTP", "Here is the page.", "rep", ["172.16.0.10", "Laptop0"]], ["ASA0", "Switch1", "HTTP", "I put the public address on it.", "rep", [X, "Laptop0"]], ["Switch1", "Laptop0", "HTTP", "Your page.", "rep", [X, "Laptop0"]]] },
      { t: "Only the website", img: "09-only", hi: P(83, 188), show: G, do: ["Laptop0, Command Prompt. Try other things."], cmd: "ping 203.0.113.100\nftp 203.0.113.100", why: "Ping: no. FTP: no. We opened one door, not the whole wall.",
        flow: [["Laptop0", "Switch1", "FTP", "I want your files.", "req", ["Laptop0", X, "port 21"]], ["Switch1", "ASA0", "FTP", "Port 21? Only 80 is on my list.", "req", ["Laptop0", X, "port 21"]]] },
      { t: "If the web server falls", img: "10-locked", hi: P(111, 132), show: G, do: ["Server2, Desktop, Command Prompt. We act as if somebody had taken it over."], cmd: "ping 192.168.1.100", why: "No way. From 50 to 100 is uphill. The thief stands in the shop, and the office door is locked. This is the whole sense of a DMZ.",
        flow: [["Server2", "ASA0", "ICMP", "Let me into the office. From dmz to inside: no.", "req", ["Server2", "Server0"]]] },
      { t: "The office reaches the shop", img: "11-inside", hi: P(264, 285), show: G, do: ["PC0, Command Prompt."], cmd: "ping 172.16.0.10", why: "Four answers. From 100 to 50 is downhill. So the staff can take care of the web server. Above you see the time before step 7.",
        flow: [["PC0", "Switch0", "ICMP", "Web server, are you well?", "req", ["PC0", "Server2"]], ["Switch0", "ASA0", "ICMP", "From inside to dmz.", "req", ["PC0", "Server2"]], ["ASA0", "Server2", "ICMP", "Downhill is allowed.", "req", ["PC0", "Server2"]], ["Server2", "ASA0", "ICMP", "I am well!", "rep", ["Server2", "PC0"]], ["ASA0", "Switch0", "ICMP", "An answer, I know it.", "rep", ["Server2", "PC0"]], ["Switch0", "PC0", "ICMP", "Your answer.", "rep", ["Server2", "PC0"]]] },
      { t: "Read the counters", img: "12-check", hi: C(172, 298), show: G, do: ["Look at the ASA, then save the file."], cmd: "show access-list\nshow nat\nshow xlate", why: "Hitcnt counts how often the line was used. Below stands the fixed pair: 172.16.0.10 and 203.0.113.100, with the letter s for static." }
    ],
    fix: [["The website does not open from outside", "Check three things: the static NAT, the access list with the real address 172.16.0.10, and access-group on the outside. Then do step 7 again."], ["access-list is refused", "You are not in the settings. The command exit after an object can bring you out. Type conf t."], ["The website opens from inside, but not from outside", "The laptop must ask for 203.0.113.100, not for 172.16.0.10."], ["The web server cannot reach the office", "That is right. It must stay like this."]],
    quiz: ["The website should now also be reachable with HTTPS. Which line do you add?", "access-list FROM-NET extended permit tcp any host 172.16.0.10 eq 443. The NAT stays as it is. Never open all ports, only the one that you need."],
    test: [
      { q: "What is a DMZ?", o: ["An area between internet and office", "A new cable", "A kind of password"], a: 0, w: "Like the sales room of a shop." },
      { q: "Which level fits for the DMZ?", o: ["0", "50", "100"], a: 1, w: "Between outside and inside." },
      { q: "What does static NAT do here?", o: ["It leads the public address always to this server", "It gives all PCs one address", "It closes the port"], a: 0, w: "It is the sign on the street." },
      { q: "May the web server start a talk with the office?", o: ["Yes, always", "No", "Only at night"], a: 1, w: "From 50 to 100 is uphill." },
      { q: "Which address stands in the access list of the ASA?", o: ["The real one, 172.16.0.10", "The public one, 203.0.113.100", "That of the laptop"], a: 0, w: "Since version 8.3 the ASA wants the real address." }
    ],
    ask: [
      ["Which servers belong in a DMZ?", "Everything that strangers must reach: web servers, mail gateways, public DNS, reverse proxies and VPN gateways. Databases do not belong there."],
      ["Where do you put the database of the website?", "Into the inside, or better into its own zone. Then allow only the web server to talk to the database, and only on the database port."],
      ["What is the difference between one firewall with three legs and two firewalls?", "With three legs one box separates all areas. With two firewalls the DMZ lies between them, often from two makers, so that one mistake does not open everything. This is safer, but it costs more."],
      ["Why does the ASA use the real address in the access list since 8.3?", "The ASA undoes NAT before it checks the interface access list. So the list stays the same even if the public address changes."],
      ["Should the DMZ server be allowed to go out to the internet?", "Only where it is needed, for example to an update server. Limiting outgoing traffic makes it hard for an attacker to load tools or send data out."],
      ["What else do you do for a server in the DMZ?", "Install updates, switch off unneeded services, watch the logs, put an IPS in front of it, make backups, and use separate passwords from the office."]
    ],
    hi: {
      title: "DMZ", goal: "Internet पर हर कोई हमारी website देख सके, पर हमारे ऑफ़िस में कोई न आ सके।",
      example: "दुकान में आगे ग्राहकों का कमरा है और पीछे ऑफ़िस। ग्राहक दुकान में आ सकते हैं, ऑफ़िस में नहीं।", need: "Lab 72 का नेटवर्क और एक और server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हमारा firewall किसी को अंदर नहीं आने देता। यह अच्छा है, जब तक कंपनी को अपनी website नहीं चाहिए। अब अजनबी लोगों को एक server तक पहुँचना है। वह server ऑफ़िस के नेटवर्क में हो और कोई उसमें घुस जाए, तो वह सीधा हमारे ऑफ़िस के बीच खड़ा है।", w: ["अपनी website", "अजनबी आ सकते हैं", "घुस गया: ऑफ़िस के अंदर"] },
        { t: "दुकान और ऑफ़िस", say: "एक दुकान सोचिए। आगे सामान वाला कमरा है। वहाँ कोई भी आकर देख सकता है। पीछे ऑफ़िस है जिसमें पैसे और काग़ज़ हैं। बीच में ताला लगा दरवाज़ा है। चोर दुकान में आ जाए, तो वहाँ से कुछ चुरा सकता है, पर ऑफ़िस में नहीं पहुँचता।", w: ["सड़क", "दुकान", "ऑफ़िस"] },
        { t: "DMZ, तीसरी जगह", say: "नेटवर्क में इस आगे वाले कमरे को DMZ कहते हैं, demilitarised zone। यह firewall का तीसरा पोर्ट है। इसकी ऊँचाई पचास है, शून्य वाले internet और सौ वाले ऑफ़िस के बीच। इसलिए ऑफ़िस DMZ में देख सकता है, पर DMZ ऑफ़िस में नहीं।", w: ["outside 0", "dmz 50", "inside 100"] },
        { t: "पता और इजाज़त", say: "मेहमान दुकान तक पहुँचें, इसके लिए दो चीज़ें चाहिए। पहली, सड़क पर एक बोर्ड: एक public पता जो हमेशा इसी server तक ले जाए। यह static NAT है। दूसरी, दुकान का खुला दरवाज़ा: एक पंक्ति जो web की इजाज़त दे, और सिर्फ़ web की। बाक़ी सब बंद रहता है।", w: ["Static NAT: बोर्ड", "Access list: दरवाज़ा", "सिर्फ़ web, और कुछ नहीं"] },
        { t: "हमारी योजना", say: "हम तीसरा पोर्ट और web server जोड़ते हैं। फिर बोर्ड और दरवाज़ा। अजनबी website खोल सकता है, और कुछ नहीं। आख़िर में सबसे बुरी हालत देखते हैं: web server ग़लत हाथों में है और ऑफ़िस में जाना चाहता है।", w: ["तीसरा पोर्ट, level 50", "बोर्ड और दरवाज़ा", "Website हाँ, बाक़ी नहीं", "DMZ से ऑफ़िस: नहीं"] }
      ],
      steps: [
        { t: "दो दुनियाओं के बीच एक server", do: ["Lab 72 की फ़ाइल खोलें और नए नाम से सेव करें।", "एक server जोड़ें और उसे ASA के G1/3 से लगाएँ।"], why: "Server2 पर हमारी website होगी। वह न बाहर है न अंदर, सीधा firewall पर है।" },
        { t: "तीसरा पोर्ट", do: ["ASA खोलें, CLI।"], why: "Level 50, 0 और 100 के बीच है। दुकान वाला कमरा तैयार है।" },
        { t: "Web server का पता", do: ["Server2, Desktop, IP Configuration।", "172.16.0.10, mask 255.255.255.0, gateway 172.16.0.1"], why: "यह private पता है। Internet से कोई सीधे यहाँ नहीं पहुँच सकता।" },
        { t: "सड़क पर बोर्ड", do: ["Server को एक पक्का public पता दें।"], why: "Static का मतलब है: हमेशा वही। जो 203.0.113.100 माँगे, वह 172.16.0.10 तक पहुँचता है। तस्वीर में exit के बाद की पंक्तियाँ मना हुईं, क्योंकि ASA settings से बाहर आ चुका था। इसलिए conf t फिर लिखें।" },
        { t: "बोर्ड है, पर दरवाज़ा बंद", do: ["Laptop0, Web Browser।"], why: "Request Timeout। पता तो है, पर 0 से 50 चढ़ाई है। अभी किसी ने इजाज़त नहीं दी।" },
        { t: "दुकान का दरवाज़ा खोलें", do: ["सिर्फ़ इसी server पर web की इजाज़त दें।"], why: "इसे ऐसे पढ़ें: कोई भी 172.16.0.10 तक जा सकता है, पर सिर्फ़ www के लिए, यानी पोर्ट 80। ASA को यहाँ असली पता चाहिए, public वाला नहीं। यह ग़लती बहुत लोग करते हैं।" },
        { t: "Policy दोबारा पढ़वाएँ", do: ["Lab 72 की तरह policy हटाएँ और फिर लगाएँ।"], why: "Packet Tracer नए पोर्ट dmz पर इसके बाद ही नज़र रखता है। असली ASA में इसकी ज़रूरत नहीं।" },
        { t: "अजनबी website देखता है", do: ["Laptop0, Web Browser, फिर से खोलें।"], why: "इस बार अजनबी का अंदर आना अच्छा है। पर सिर्फ़ दुकान तक।", say: ["कृपया मुझे website दिखाइए।", "203.0.113.100 के लिए।", "Web की इजाज़त है। यह 172.16.0.10 है।", "यह रहा पन्ना।", "मैं इस पर public पता लगाता हूँ।", "आपका पन्ना।"] },
        { t: "सिर्फ़ website", do: ["Laptop0, Command Prompt। दूसरी चीज़ें आज़माएँ।"], why: "Ping: नहीं। FTP: नहीं। हमने एक दरवाज़ा खोला है, पूरी दीवार नहीं।", say: ["मुझे आपकी फ़ाइलें चाहिए।", "पोर्ट 21? मेरी सूची में सिर्फ़ 80 है।"] },
        { t: "अगर web server हाथ से निकल जाए", do: ["Server2, Desktop, Command Prompt। मान लेते हैं कि उस पर किसी और का क़ब्ज़ा है।"], why: "रास्ता नहीं। 50 से 100 चढ़ाई है। चोर दुकान में खड़ा है, और ऑफ़िस का दरवाज़ा बंद है। DMZ का पूरा मतलब यही है।", say: ["मुझे ऑफ़िस में जाने दो। dmz से inside: नहीं।"] },
        { t: "ऑफ़िस दुकान तक पहुँचता है", do: ["PC0, Command Prompt।"], why: "चार जवाब। 100 से 50 ढलान है। इसलिए कर्मचारी web server की देखभाल कर सकते हैं। ऊपर क़दम 7 से पहले का समय दिखता है।", say: ["Web server, आप ठीक हैं?", "Inside से dmz के लिए।", "नीचे जाने की इजाज़त है।", "मैं ठीक हूँ!", "यह जवाब है, मुझे पता है।", "आपका जवाब।"] },
        { t: "गिनती पढ़ें", do: ["ASA देखें, फिर फ़ाइल सेव करें।"], why: "Hitcnt गिनता है कि पंक्ति कितनी बार काम आई। नीचे पक्की जोड़ी है: 172.16.0.10 और 203.0.113.100, static के लिए s अक्षर के साथ।" }
      ],
      fix: [["बाहर से website नहीं खुलती", "तीन चीज़ें देखें: static NAT, असली पते 172.16.0.10 वाली access list, और outside पर access-group। फिर क़दम 7 दोहराएँ।"], ["access-list मना हो जाता है", "आप settings में नहीं हैं। Object के बाद exit आपको बाहर ले आ सकता है। conf t लिखें।"], ["Website अंदर से खुलती है, बाहर से नहीं", "Laptop को 203.0.113.100 माँगना है, 172.16.0.10 नहीं।"], ["Web server ऑफ़िस तक नहीं पहुँचता", "यही सही है। ऐसा ही रहना चाहिए।"]],
      quiz: ["Website अब HTTPS से भी खुलनी चाहिए। कौन-सी पंक्ति जोड़ेंगे?", "access-list FROM-NET extended permit tcp any host 172.16.0.10 eq 443। NAT वैसा ही रहता है। सारे पोर्ट कभी न खोलें, सिर्फ़ वही जो चाहिए।"],
      test: [
        { q: "DMZ क्या है?", o: ["Internet और ऑफ़िस के बीच की जगह", "नई केबल", "एक तरह का पासवर्ड"], w: "दुकान के आगे वाले कमरे जैसा।" },
        { q: "DMZ के लिए कौन-सा level ठीक है?", o: ["0", "50", "100"], w: "Outside और inside के बीच।" },
        { q: "यहाँ static NAT क्या करता है?", o: ["Public पते को हमेशा इसी server तक ले जाता है", "सब PC को एक पता देता है", "पोर्ट बंद करता है"], w: "यह सड़क पर लगा बोर्ड है।" },
        { q: "क्या web server ऑफ़िस से बात शुरू कर सकता है?", o: ["हाँ, हमेशा", "नहीं", "सिर्फ़ रात में"], w: "50 से 100 चढ़ाई है।" },
        { q: "ASA की access list में कौन-सा पता लिखते हैं?", o: ["असली, 172.16.0.10", "Public, 203.0.113.100", "Laptop का"], w: "Version 8.3 से ASA को असली पता चाहिए।" }
      ],
      ask: [
        ["DMZ में कौन-से server रखते हैं?", "जिन तक अजनबी लोगों को पहुँचना है: web server, mail gateway, public DNS, reverse proxy और VPN gateway। Database वहाँ नहीं रखते।"],
        ["Website का database कहाँ रखें?", "अंदर, या बेहतर, उसके अपने zone में। फिर सिर्फ़ web server को database से बात करने दें, और सिर्फ़ database वाले port पर।"],
        ["तीन पोर्ट वाले एक firewall और दो firewall में क्या फ़र्क़ है?", "पहले में एक ही डिब्बा सब जगहें अलग करता है। दूसरे में DMZ दो firewall के बीच होता है, अक्सर दो कंपनियों के, ताकि एक ग़लती से सब न खुले। यह ज़्यादा सुरक्षित है, पर महँगा भी।"],
        ["8.3 से ASA access list में असली पता क्यों लेता है?", "ASA interface की सूची जाँचने से पहले NAT को वापस खोल देता है। इसलिए public पता बदल जाए, तो भी सूची वही रहती है।"],
        ["क्या DMZ वाले server को internet पर जाने देना चाहिए?", "सिर्फ़ जहाँ ज़रूरत हो, जैसे update server तक। बाहर जाना सीमित हो, तो हमलावर के लिए tools लाना या data भेजना मुश्किल होता है।"],
        ["DMZ वाले server के लिए और क्या करते हैं?", "Update लगाएँ, बेकार service बंद करें, log देखें, आगे IPS रखें, backup बनाएँ, और ऑफ़िस से अलग पासवर्ड रखें।"]
      ]
    },
    bn: {
      title: "DMZ", goal: "Internet-এ সবাই আমাদের website দেখুক, কিন্তু কেউ যেন অফিসে ঢুকতে না পারে।",
      example: "দোকানে সামনে ক্রেতাদের ঘর আর পেছনে অফিস। ক্রেতারা দোকানে আসতে পারেন, অফিসে নয়।", need: "Lab 72-এর নেটওয়ার্ক আর আরও একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "আমাদের firewall কাউকে ঢুকতে দেয় না। এটি ভালো, যতক্ষণ না কোম্পানির নিজের website লাগে। এখন অচেনা মানুষকে একটি server পর্যন্ত পৌঁছাতে হবে। সেই server অফিসের নেটওয়ার্কে থাকলে আর কেউ তাতে ঢুকে পড়লে সে আমাদের অফিসের মাঝখানে দাঁড়িয়ে।", w: ["নিজের website", "অচেনা লোক আসতে পারে", "ঢুকে পড়লে: অফিসের ভেতরে"] },
        { t: "দোকান আর অফিস", say: "একটি দোকানের কথা ভাবুন। সামনে বিক্রির ঘর। সেখানে যে কেউ এসে দেখতে পারে। পেছনে অফিস, সেখানে টাকা আর কাগজপত্র। মাঝে তালা দেওয়া দরজা। চোর দোকানে ঢুকলে সেখান থেকে কিছু চুরি করতে পারে, কিন্তু অফিসে পৌঁছায় না।", w: ["রাস্তা", "দোকান", "অফিস"] },
        { t: "DMZ, তৃতীয় জায়গা", say: "নেটওয়ার্কে এই সামনের ঘরের নাম DMZ, demilitarised zone। এটি firewall-এর তৃতীয় পোর্ট। এর উচ্চতা পঞ্চাশ, শূন্যের internet আর একশোর অফিসের মাঝে। তাই অফিস DMZ-তে তাকাতে পারে, কিন্তু DMZ অফিসে পারে না।", w: ["outside 0", "dmz 50", "inside 100"] },
        { t: "ঠিকানা আর অনুমতি", say: "অতিথিরা দোকান খুঁজে পাক, এর জন্য দুটি জিনিস লাগে। প্রথম, রাস্তায় একটি বোর্ড: একটি public ঠিকানা যা সবসময় এই server-এ নিয়ে যায়। এটি static NAT। দ্বিতীয়, দোকানের খোলা দরজা: একটি লাইন যা web-এর অনুমতি দেয়, আর শুধু web-এর। বাকি সব বন্ধ থাকে।", w: ["Static NAT: বোর্ড", "Access list: দরজা", "শুধু web, আর কিছু নয়"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা তৃতীয় পোর্ট আর web server যোগ করি। তারপর বোর্ড আর দরজা। অচেনা লোক website খুলতে পারে, আর কিছু নয়। শেষে সবচেয়ে খারাপ অবস্থাটি দেখি: web server ভুল হাতে পড়েছে আর অফিসে যেতে চায়।", w: ["তৃতীয় পোর্ট, level 50", "বোর্ড আর দরজা", "Website হ্যাঁ, বাকি না", "DMZ থেকে অফিস: না"] }
      ],
      steps: [
        { t: "দুই জগতের মাঝে একটি server", do: ["Lab 72-এর ফাইল খুলে নতুন নামে সেভ করুন।", "একটি server যোগ করে ASA-র G1/3-তে জুড়ুন।"], why: "Server2-তে আমাদের website থাকবে। এটি বাইরেও নয়, ভেতরেও নয়, সরাসরি firewall-এ।" },
        { t: "তৃতীয় পোর্ট", do: ["ASA খুলুন, CLI।"], why: "Level 50 আছে 0 আর 100-এর মাঝে। দোকানের ঘর তৈরি।" },
        { t: "Web server-এর ঠিকানা", do: ["Server2, Desktop, IP Configuration।", "172.16.0.10, mask 255.255.255.0, gateway 172.16.0.1"], why: "এটি private ঠিকানা। Internet থেকে কেউ সরাসরি এখানে পৌঁছাতে পারে না।" },
        { t: "রাস্তার বোর্ড", do: ["Server-কে একটি স্থায়ী public ঠিকানা দিন।"], why: "Static মানে: সবসময় একই। যে 203.0.113.100 চায়, সে 172.16.0.10-এ পৌঁছায়। ছবিতে exit-এর পরের লাইনগুলি মানা হয়নি, কারণ ASA তখন settings থেকে বেরিয়ে গেছে। তাই conf t আবার লিখুন।" },
        { t: "বোর্ড আছে, দরজা বন্ধ", do: ["Laptop0, Web Browser।"], why: "Request Timeout। ঠিকানা আছে, কিন্তু 0 থেকে 50 চড়াই। এখনও কেউ অনুমতি দেয়নি।" },
        { t: "দোকানের দরজা খুলুন", do: ["শুধু এই server-এ web-এর অনুমতি দিন।"], why: "এভাবে পড়ুন: যে কেউ 172.16.0.10-এ যেতে পারে, কিন্তু শুধু www-এর জন্য, মানে পোর্ট 80। ASA এখানে আসল ঠিকানা চায়, public-টি নয়। এই ভুলটি অনেকেই করে।" },
        { t: "Policy আবার পড়ান", do: ["Lab 72-এর মতো policy সরিয়ে আবার লাগান।"], why: "Packet Tracer নতুন পোর্ট dmz-এর উপর এর পরেই নজর রাখে। আসল ASA-তে এটি লাগে না।" },
        { t: "অচেনা লোক website দেখে", do: ["Laptop0, Web Browser, আবার খুলুন।"], why: "এবার অচেনা লোকের ঢোকাটা ভালো। তবে শুধু দোকান পর্যন্ত।", say: ["দয়া করে website-টি দেখান।", "203.0.113.100-এর জন্য।", "Web-এর অনুমতি আছে। এটি 172.16.0.10।", "এই নিন পাতা।", "আমি এতে public ঠিকানা লাগাই।", "আপনার পাতা।"] },
        { t: "শুধু website", do: ["Laptop0, Command Prompt। অন্য কিছু চেষ্টা করুন।"], why: "Ping: না। FTP: না। আমরা একটি দরজা খুলেছি, পুরো দেয়াল নয়।", say: ["আপনার ফাইলগুলি চাই।", "পোর্ট 21? আমার তালিকায় শুধু 80 আছে।"] },
        { t: "Web server হাতছাড়া হলে", do: ["Server2, Desktop, Command Prompt। ধরে নিই এটি অন্য কারও দখলে।"], why: "পথ নেই। 50 থেকে 100 চড়াই। চোর দোকানে দাঁড়িয়ে, আর অফিসের দরজায় তালা। DMZ-র পুরো মানে এটিই।", say: ["আমাকে অফিসে ঢুকতে দাও। dmz থেকে inside: না।"] },
        { t: "অফিস দোকানে পৌঁছায়", do: ["PC0, Command Prompt।"], why: "চারটি উত্তর। 100 থেকে 50 উতরাই। তাই কর্মীরা web server-এর দেখাশোনা করতে পারেন। উপরে ধাপ 7-এর আগের সময় দেখা যাচ্ছে।", say: ["Web server, আপনি ভালো আছেন?", "Inside থেকে dmz-এর জন্য।", "নিচে যাওয়ার অনুমতি আছে।", "আমি ভালো আছি!", "এটি উত্তর, আমি চিনি।", "আপনার উত্তর।"] },
        { t: "গণনা পড়ুন", do: ["ASA দেখুন, তারপর ফাইল সেভ করুন।"], why: "Hitcnt গোনে লাইনটি কতবার কাজে লেগেছে। নিচে স্থায়ী জোড়াটি: 172.16.0.10 আর 203.0.113.100, static-এর জন্য s অক্ষর সহ।" }
      ],
      fix: [["বাইরে থেকে website খোলে না", "তিনটি জিনিস দেখুন: static NAT, আসল ঠিকানা 172.16.0.10 সহ access list, আর outside-এ access-group। তারপর ধাপ 7 আবার করুন।"], ["access-list মানা হয় না", "আপনি settings-এ নেই। Object-এর পরে exit আপনাকে বাইরে নিয়ে যেতে পারে। conf t লিখুন।"], ["Website ভেতর থেকে খোলে, বাইরে থেকে নয়", "Laptop-কে 203.0.113.100 চাইতে হবে, 172.16.0.10 নয়।"], ["Web server অফিসে পৌঁছায় না", "এটিই ঠিক। এমনই থাকতে হবে।"]],
      quiz: ["Website এখন HTTPS-এও খুলতে হবে। কোন লাইন যোগ করবেন?", "access-list FROM-NET extended permit tcp any host 172.16.0.10 eq 443। NAT যেমন আছে তেমনই থাকে। কখনও সব পোর্ট খুলবেন না, শুধু যেটি দরকার।"],
      test: [
        { q: "DMZ কী?", o: ["Internet আর অফিসের মাঝের জায়গা", "নতুন কেবল", "এক রকম পাসওয়ার্ড"], w: "দোকানের সামনের ঘরের মতো।" },
        { q: "DMZ-র জন্য কোন level মানায়?", o: ["0", "50", "100"], w: "Outside আর inside-এর মাঝে।" },
        { q: "এখানে static NAT কী করে?", o: ["Public ঠিকানাকে সবসময় এই server-এ নিয়ে যায়", "সব PC-কে একটি ঠিকানা দেয়", "পোর্ট বন্ধ করে"], w: "এটি রাস্তার বোর্ড।" },
        { q: "Web server কি অফিসের সঙ্গে কথা শুরু করতে পারে?", o: ["হ্যাঁ, সবসময়", "না", "শুধু রাতে"], w: "50 থেকে 100 চড়াই।" },
        { q: "ASA-র access list-এ কোন ঠিকানা লেখেন?", o: ["আসলটি, 172.16.0.10", "Public-টি, 203.0.113.100", "Laptop-এর"], w: "Version 8.3 থেকে ASA আসল ঠিকানা চায়।" }
      ],
      ask: [
        ["DMZ-তে কোন server রাখেন?", "যেগুলিতে অচেনা মানুষকে পৌঁছাতে হবে: web server, mail gateway, public DNS, reverse proxy আর VPN gateway। Database সেখানে রাখা হয় না।"],
        ["Website-এর database কোথায় রাখবেন?", "ভেতরে, বা আরও ভালো, তার নিজের zone-এ। তারপর শুধু web server-কে database-এর সঙ্গে কথা বলতে দিন, আর শুধু database-এর port-এ।"],
        ["তিন পোর্টের একটি firewall আর দুটি firewall-এর তফাত কী?", "প্রথমটিতে একটি বাক্সই সব জায়গা আলাদা করে। দ্বিতীয়টিতে DMZ থাকে দুটি firewall-এর মাঝে, প্রায়ই দুই কোম্পানির, যাতে একটি ভুলে সব না খোলে। এটি বেশি নিরাপদ, তবে খরচও বেশি।"],
        ["8.3 থেকে ASA access list-এ আসল ঠিকানা নেয় কেন?", "Interface-এর তালিকা যাচাইয়ের আগে ASA NAT খুলে ফেলে। তাই public ঠিকানা বদলালেও তালিকা একই থাকে।"],
        ["DMZ-র server-কে কি internet-এ যেতে দেওয়া উচিত?", "শুধু যেখানে দরকার, যেমন update server-এ। বাইরে যাওয়া সীমিত থাকলে আক্রমণকারীর পক্ষে tool আনা বা data পাঠানো কঠিন হয়।"],
        ["DMZ-র server-এর জন্য আর কী করেন?", "Update দিন, অদরকারি service বন্ধ করুন, log দেখুন, সামনে IPS রাখুন, backup করুন, আর অফিসের থেকে আলাদা পাসওয়ার্ড রাখুন।"]
      ]
    }
  };
}
