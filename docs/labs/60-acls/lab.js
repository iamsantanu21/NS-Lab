{
  const N = ["Router0", "Switch0", "Server0", "PC0", "PC1", "link"], R = [...N, "Router0.ip"], V = [...R, "Server0.ip"], F = [...V, "PC0.ip", "PC1.ip"];
  const A = "00E0.F925.2101", B = "00E0.F925.2102", S = "0009.7CE3.6190", M = { PC0: "0090.0CB2.8D53", PC1: "0000.0CA9.BD33" }, I = { PC0: "192.168.1.10", PC1: "192.168.1.20" }, s = "192.168.2.10";
  const go = (p, k, t, m) => { const e = [p, "Server0", m], h = [M[p], A, 128, I[p], s]; return [[p, "Switch0", k, t, "req", e, h], ["Switch0", "Router0", k, t, "req", e, h]]; };
  const trip = (p, k, t, u, ok, m, n) => { const e = ["Server0", p, n]; return [...go(p, k, t, m), ["Router0", "Server0", k, ok, "req", [p, "Server0", m], [B, S, 127, I[p], s]], ["Server0", "Router0", k, u, "rep", e, [S, B, 128, s, I[p]]], ["Router0", "Switch0", k, u, "rep", e, [A, M[p], 127, s, I[p]]], ["Switch0", p, k, u, "rep", e, [A, M[p], 127, s, I[p]]]]; };
  const no = (p, t) => { const e = ["Router0", p], h = [A, M[p], 255, "192.168.1.1", I[p]]; return [...go(p, "ICMP", "Server, are you there?"), ["Router0", "Switch0", "ICMP", t, "rep", e, h], ["Switch0", p, "ICMP", t, "rep", e, h]]; };
  window.LAB = {
    title: "Standard, extended and named ACLs",
    goal: "Write lists for the router: who may go where, and what is allowed there.",
    example: "A guard at the office door has a list. The guard reads it from the top and stops at the first line that fits.",
    need: "One 2811 router, one 2960 switch, two PCs and one server",
    file: "60-acls.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 300, y: 112, kind: "router", ip: "192.168.1.1", mac: A }, Switch0: { x: 300, y: 188, kind: "switch" }, PC0: { x: 110, y: 176, ip: I.PC0, mac: M.PC0 }, PC1: { x: 490, y: 176, ip: I.PC1, mac: M.PC1 }, Server0: { x: 610, y: 112, kind: "server", ip: s, mac: S } },
    links: [["Router0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch0"], ["Router0", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "A router has one wish: bring every message to its goal. It does not ask if that is a good idea. But in an office not everybody may reach everything. The PC in the entrance hall does not need the server with the salaries. So the router needs rules.", w: ["Router: everybody may go everywhere", "We: not everybody!"],
        draw: [{ k: "row", x: 60, y: 140, t: 0, no: true, at: 4 }, { k: "row", x: 60, y: 250, t: 1, at: 7 }] },
      { t: "The guard with the list", say: "Think of a guard with a list. Somebody comes, and the guard reads from the top. The first line that fits counts. Then the guard stops reading. At the end of the list stands an invisible line: everybody else stays outside.", w: ["10: Ravi stays outside", "20: all others may go in", "(invisible: nobody else)"],
        draw: [{ k: "row", x: 90, y: 110, t: 0, no: true, at: 4 }, { k: "row", x: 90, y: 200, t: 1, at: 7 }, { k: "row", x: 90, y: 290, t: 2, no: true, at: 11 }] },
      { t: "Two kinds of lists", say: "The standard list asks only one thing: who are you? It has the numbers one to ninety-nine. The extended list asks more: who are you, where do you go, and what do you want to do there? It has the numbers one hundred to one hundred ninety-nine.", w: ["Standard, 1 to 99: who?", "Extended, 100 to 199: who, where, what?"],
        draw: [{ k: "part", x: 320, y: 130, w: 540, h: 80, t: 0, at: 1.5 }, { k: "part", x: 320, y: 260, w: 540, h: 80, t: 1, key: 1, at: 7 }] },
      { t: "In or out?", say: "The guard stands at a port, and looks in one direction. In means: the message comes into the router. Out means: it leaves the router. A list that nobody puts on a port does nothing at all.", w: ["in", "out"],
        draw: [{ k: "line", x: 100, y: 200, x2: 540, y2: 200, at: .4 }, { k: "router", x: 320, y: 200, t: "Router", at: .4 }, { k: "go", icon: "letter", x: 110, y: 185, x2: 270, y2: 185, at: 4 }, { k: "text", x: 180, y: 145, t: 0, at: 4 }, { k: "go", icon: "letter", x: 370, y: 185, x2: 530, y2: 185, at: 7 }, { k: "text", x: 460, y: 145, t: 1, at: 7 }] },
      { t: "What is a wildcard mask?", say: "How do you write a whole network in one line? You write the address and a wildcard mask. It looks like a subnet mask turned around. Zero means: this part must fit exactly. Two hundred fifty-five means: any number is fine here.", w: ["192.168.1.0  0.0.0.255", "0 = must fit", "255 = any number"],
        draw: [{ k: "part", x: 320, y: 100, w: 520, h: 80, f: 30, key: 1, t: 0, at: 4 }, { k: "row", x: 150, y: 210, t: 1, at: 8.5 }, { k: "row", x: 150, y: 300, t: 2, at: 11 }] },
      { t: "Our plan", say: "We try three lists. The first one keeps PC1 away from the server completely. The second one forbids the ping but allows the web page. The third one has a name, and we put a new line into the middle of it.", w: ["Standard: PC1 stays outside", "Extended: only the web page", "Named: OFFICE", "A new line in the middle"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: 1.5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 7 }, { k: "row", y: 316, t: 3, at: 9 }] }
    ],
    steps: [
      { t: "Place and connect", img: "01-cables", hi: [90, 176, 560, 316], show: N, cut: [["Router0", "Switch0"], ["Router0", "Server0"]], do: ["Place a 2811 router, a 2960 switch, two PCs and a server.", "Router Fa0/0 to switch Gig0/1, PCs to Fa0/1 and Fa0/2.", "Router Fa0/1 to the server: cross-over cable."], why: "The PCs are on one side of the router and the server is on the other side. So every message must pass the guard." },
      { t: "Addresses of the router", img: "02-ports", hi: [418, 306, 650, 318], show: R, do: ["Open the router, CLI, and answer the first question with no."], cmd: "enable\nconf t\nint fa0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\nint fa0/1\nip address 192.168.2.1 255.255.255.0\nno shutdown\nend", why: "Fa0/0 looks to the PCs, Fa0/1 to the server." },
      { t: "Address of the server", img: "03-server", hi: [416, 172, 654, 82], show: V, do: ["Server0: 192.168.2.10, gateway 192.168.2.1"], why: "The server also shows a small web page." },
      { t: "Addresses of the PCs", img: "04-pc0", hi: [416, 196, 654, 82], show: F, do: ["PC0: 192.168.1.10, gateway 192.168.1.1", "PC1: 192.168.1.20, the same gateway."], why: "Remember the 20 at the end of PC1. The first list is only about this one." },
      { t: "Before: everything is open", img: "05-before", hi: [420, 156, 420, 190], show: F, do: ["Ping the server from PC1."], cmd: "ping 192.168.2.10", why: "The first answer may be missing, the others come. The guard is not at work yet.",
        flow: trip("PC1", "ICMP", "Server, are you there?", "Yes, I am here.", "Go on.") },
      { t: "The standard list", img: "06-standard", hi: [418, 486, 650, 138], show: F, do: ["Write two lines and put the list on the port to the server."], cmd: "conf t\naccess-list 10 deny host 192.168.1.20\naccess-list 10 permit any\nint fa0/1\nip access-group 10 out\nend", why: "PC1 is forbidden, all others are allowed. Without permit any the invisible last line would stop everybody. A standard list belongs near the goal, because it knows only who comes." },
      { t: "PC1 stays outside", img: "07-blocked", hi: [420, 352, 420, 162], show: F, do: ["Ping the server from PC1 again."], cmd: "ping 192.168.2.10", why: "Destination host unreachable. The answer comes from the router, 192.168.1.1. The server did not notice anything.",
        flow: no("PC1", "You are on my list. Stop.") },
      { t: "PC0 may go in", img: "08-pc0-ok", hi: [420, 156, 420, 190], show: F, do: ["Ping the server from PC0."], cmd: "ping 192.168.2.10", why: "Four answers. For PC0 the first line does not fit, but the second one does.",
        flow: trip("PC0", "ICMP", "Server, are you there?", "Yes, I am here.", "Line 20 fits. Go on.") },
      { t: "The guard counts", img: "09-count", hi: [418, 542, 440, 70], show: F, do: ["Look at the list."], cmd: "show access-lists", why: "Four matches for PC1 in line 10, and four for PC0 in line 20. These numbers are the best help when a list does not do what you want." },
      { t: "The extended list", img: "10-extended", hi: [418, 430, 650, 194], show: F, do: ["Take the first list off the port.", "Write the second one and put it on the port to the PCs."], cmd: "conf t\nint fa0/1\nno ip access-group 10 out\nexit\naccess-list 110 permit tcp host 192.168.1.20 host 192.168.2.10 eq 80\naccess-list 110 deny ip host 192.168.1.20 host 192.168.2.10\naccess-list 110 permit ip any any\nint fa0/0\nip access-group 110 in\nend", why: "Now PC1 may open web pages, port 80, but nothing else on this server. An extended list belongs near the start of the way. So forbidden messages do not travel through the network for nothing." },
      { t: "No ping", img: "11-noping", hi: [420, 490, 420, 162], show: F, do: ["Ping the server from PC1."], cmd: "ping 192.168.2.10", why: "Line 10 does not fit, a ping is not web. Line 20 fits: deny.",
        flow: no("PC1", "A ping? Not allowed.") },
      { t: "But the web page opens", img: "12-web", hi: [414, 90, 660, 240], show: F, do: ["Open the Web Browser on PC1.", "Address: http://192.168.2.10"], why: "The same PC and the same server, but another wish. A standard list could never do this.",
        flow: trip("PC1", "HTTP", "The page, please.", "Here is the page.", "Port 80? Allowed.", "GET /", "200 OK") },
      { t: "The counters again", img: "13-count2", hi: [418, 486, 540, 124], show: F, do: ["Look at both lists."], cmd: "show access-lists", why: "The web line has 5 matches, the deny line has 4. The router writes www instead of 80." },
      { t: "A list with a name", img: "14-named", hi: [418, 458, 650, 168], show: F, do: ["Write a list called OFFICE for the whole network of the PCs."], cmd: "conf t\nip access-list extended OFFICE\npermit tcp 192.168.1.0 0.0.0.255 host 192.168.2.10 eq 80\ndeny ip any host 192.168.2.10\npermit ip any any\nint fa0/0\nip access-group OFFICE in\nend", why: "A name says more than a number. The port can have only one list in each direction, so OFFICE takes the place of 110." },
      { t: "PC0 is stuck too", img: "15-pc0-stuck", hi: [420, 352, 420, 162], show: F, do: ["Ping the server from PC0."], cmd: "ping 192.168.2.10", why: "Now all PCs may open only web pages. But the person at PC0 looks after the server and needs the ping.",
        flow: no("PC0", "Only web pages. Stop.") },
      { t: "A line in the middle", img: "16-line15", hi: [418, 304, 650, 82], show: F, do: ["Open the list and write a line with the number 15."], cmd: "conf t\nip access-list extended OFFICE\n15 permit icmp host 192.168.1.10 host 192.168.2.10\nend\nshow access-lists", why: "Fifteen stands between ten and twenty, so before the deny. After it the line would never be read. That is why Cisco counts in tens: there is room in between." },
      { t: "PC0 may ping again", img: "17-pc0-again", hi: [420, 462, 420, 188], show: F, do: ["Ping the server from PC0. Then try PC1 too."], cmd: "ping 192.168.2.10", why: "Four answers for PC0. PC1 still gets nothing, because line 15 is only for 192.168.1.10.",
        flow: trip("PC0", "ICMP", "Server, are you there?", "Yes, I am here.", "Line 15 fits. Go on.") },
      { t: "The last count", img: "18-final", hi: [418, 488, 520, 76], show: F, do: ["Look at the list once more and save."], cmd: "show access-lists\nwrite", why: "Line 15 has 4 matches, that is PC0. Line 20 has 8: the four old pings of PC0 and the four of PC1." },
      { t: "The finished network", img: "19-network", hi: [90, 176, 560, 316], show: F, do: ["Save the file with Ctrl+S."], why: "All cables are green, but not every message may pass. Lists 10 and 110 are still in the router, but on no port, so they do nothing." }
    ],
    fix: [["Nothing works any more", "Every list has an invisible deny at the end. You probably forgot permit ip any any."], ["The list does nothing", "It is not on a port, or in the wrong direction. Look with show ip interface fa0/0."], ["One line has no matches", "A line above it fits already. The order counts, the first match wins."], ["I want to delete one line", "In a named list type no and the number of the line. With no access-list 110 the whole list is gone."]],
    quiz: ["You write permit ip any any as the first line and then ten good deny lines. What happens?", "All messages fit the first line and may pass. The other ten lines are never read. Put special lines first and general lines last."],
    test: [
      { q: "What does a standard list look at?", o: ["Only where the message comes from", "Where it goes", "The port number"], a: 0, w: "It asks only: who are you?" },
      { q: "Which number is an extended list?", o: ["10", "99", "110"], a: 2, w: "100 to 199 are extended lists." },
      { q: "What stands invisibly at the end of every list?", o: ["permit any", "deny any", "Nothing"], a: 1, w: "What fits no line is thrown away." },
      { q: "Which line counts if two fit?", o: ["The first one", "The last one", "Both"], a: 0, w: "The guard stops reading at the first match." },
      { q: "What does the wildcard mask 0.0.0.255 mean?", o: ["Only one address", "The last number may be anything", "Nobody"], a: 1, w: "0 must fit, 255 may be anything." }
    ],
    ask: [
      ["Where do you place standard and extended lists?", "Standard near the destination, because it filters only by source. Extended near the source, so that unwanted traffic is stopped early."],
      ["How do you calculate a wildcard mask?", "Take 255.255.255.255 minus the subnet mask. For 255.255.255.240 it is 0.0.0.15."],
      ["Does an outgoing list filter the router's own messages?", "No. Traffic that the router makes itself is not checked by an outgoing list on its ports."],
      ["What does established do in a TCP line?", "It lets only answers pass, that is segments with the ACK or RST bit. New connections from outside are stopped."],
      ["What is the difference between an ACL and a stateful firewall?", "An ACL looks at every packet alone. A stateful firewall remembers connections and lets only fitting answers back in."],
      ["How do you protect the router itself?", "With a standard list and access-class on the vty lines, so that only the admin network can connect."]
    ],
    hi: {
      title: "Standard, extended और named ACL", goal: "Router के लिए सूची लिखें: कौन कहाँ जा सकता है, और वहाँ क्या करने की अनुमति है।",
      example: "दफ़्तर के दरवाज़े पर पहरेदार के पास सूची है। वह ऊपर से पढ़ता है और जो पहली लाइन बैठे, वहीं रुक जाता है।", need: "एक 2811 router, एक 2960 switch, दो PC और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Router की एक ही इच्छा है: हर संदेश को उसकी मंज़िल तक पहुँचाना। वह नहीं पूछता कि यह ठीक है या नहीं। पर दफ़्तर में हर कोई हर चीज़ तक नहीं पहुँच सकता। हॉल में रखे PC को वेतन वाले server की ज़रूरत नहीं। इसलिए router को नियम चाहिए।", w: ["Router: सब कहीं भी जाएँ", "हम: सब नहीं!"] },
        { t: "सूची वाला पहरेदार", say: "सूची वाला एक पहरेदार सोचिए। कोई आता है, और पहरेदार ऊपर से पढ़ता है। जो पहली लाइन बैठे, वही मानी जाती है। फिर वह पढ़ना बंद कर देता है। सूची के अंत में एक अदृश्य लाइन है: बाक़ी सब बाहर रहेंगे।", w: ["10: Ravi बाहर रहे", "20: बाक़ी सब अंदर", "(अदृश्य: और कोई नहीं)"] },
        { t: "दो तरह की सूचियाँ", say: "Standard सूची सिर्फ़ एक बात पूछती है: तुम कौन हो? उसके नंबर एक से निन्यानवे हैं। Extended सूची ज़्यादा पूछती है: तुम कौन हो, कहाँ जाते हो, और वहाँ क्या करना है? उसके नंबर एक सौ से एक सौ निन्यानवे हैं।", w: ["Standard, 1 से 99: कौन?", "Extended, 100 से 199: कौन, कहाँ, क्या?"] },
        { t: "in या out?", say: "पहरेदार एक पोर्ट पर खड़ा है और एक ही दिशा में देखता है। in का मतलब: संदेश router में आ रहा है। out का मतलब: वह router से निकल रहा है। जो सूची किसी पोर्ट पर नहीं लगी, वह कुछ नहीं करती।", w: ["in", "out"] },
        { t: "Wildcard mask क्या है?", say: "एक लाइन में पूरा नेटवर्क कैसे लिखें? आप पता और एक wildcard mask लिखते हैं। वह उलटे subnet mask जैसा दिखता है। शून्य का मतलब: यह हिस्सा ठीक मिलना चाहिए। दो सौ पचपन का मतलब: यहाँ कोई भी नंबर चलेगा।", w: ["192.168.1.0  0.0.0.255", "0 = मिलना चाहिए", "255 = कोई भी नंबर"] },
        { t: "हमारी योजना", say: "हम तीन सूचियाँ आज़माते हैं। पहली PC1 को server से पूरी तरह दूर रखती है। दूसरी ping मना करती है, पर web page की अनुमति देती है। तीसरी का एक नाम है, और हम उसके बीच में एक नई लाइन डालते हैं।", w: ["Standard: PC1 बाहर", "Extended: सिर्फ़ web page", "Named: OFFICE", "बीच में नई लाइन"] }
      ],
      steps: [
        { t: "रखें और जोड़ें", do: ["एक 2811 router, एक 2960 switch, दो PC और एक server रखें।", "Router Fa0/0 को switch Gig0/1 से, PC को Fa0/1 और Fa0/2 से जोड़ें।", "Router Fa0/1 को server से: cross-over केबल।"], why: "PC router के एक तरफ़ हैं और server दूसरी तरफ़। इसलिए हर संदेश को पहरेदार के सामने से जाना है।" },
        { t: "Router के पते", do: ["Router खोलें, CLI, और पहले सवाल का जवाब no दें।"], why: "Fa0/0 PC की तरफ़ है, Fa0/1 server की तरफ़।" },
        { t: "Server का पता", do: ["Server0: 192.168.2.10, gateway 192.168.2.1"], why: "Server एक छोटा web page भी दिखाता है।" },
        { t: "PC के पते", do: ["PC0: 192.168.1.10, gateway 192.168.1.1", "PC1: 192.168.1.20, वही gateway।"], why: "PC1 के अंत का 20 याद रखें। पहली सूची सिर्फ़ इसी के बारे में है।" },
        { t: "पहले: सब खुला है", do: ["PC1 से server को ping करें।"], why: "पहला जवाब छूट सकता है, बाक़ी आते हैं। पहरेदार अभी काम पर नहीं है।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "जाइए।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "Standard सूची", do: ["दो लाइनें लिखें और सूची को server वाले पोर्ट पर लगाएँ।"], why: "PC1 मना है, बाक़ी सबको अनुमति है। permit any के बिना अदृश्य आख़िरी लाइन सबको रोक देती। Standard सूची मंज़िल के पास लगती है, क्योंकि वह सिर्फ़ जानती है कि कौन आया।" },
        { t: "PC1 बाहर रहता है", do: ["PC1 से server को फिर ping करें।"], why: "Destination host unreachable। जवाब router से आता है, 192.168.1.1। Server को कुछ पता नहीं चला।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "आप मेरी सूची में हैं। रुकिए।", "आप मेरी सूची में हैं। रुकिए।"] },
        { t: "PC0 अंदर जा सकता है", do: ["PC0 से server को ping करें।"], why: "चार जवाब। PC0 पर पहली लाइन नहीं बैठती, पर दूसरी बैठती है।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "लाइन 20 बैठती है। जाइए।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "पहरेदार गिनता है", do: ["सूची देखें।"], why: "लाइन 10 में PC1 के चार match, और लाइन 20 में PC0 के चार। सूची आपका चाहा काम न करे, तो ये नंबर सबसे अच्छी मदद हैं।" },
        { t: "Extended सूची", do: ["पहली सूची को पोर्ट से हटाएँ।", "दूसरी लिखें और PC वाले पोर्ट पर लगाएँ।"], why: "अब PC1 web page खोल सकता है, पोर्ट 80, पर इस server पर और कुछ नहीं। Extended सूची रास्ते की शुरुआत के पास लगती है। तब मना किए गए संदेश बेकार में नेटवर्क में नहीं घूमते।" },
        { t: "Ping नहीं", do: ["PC1 से server को ping करें।"], why: "लाइन 10 नहीं बैठती, ping web नहीं है। लाइन 20 बैठती है: deny।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "Ping? अनुमति नहीं है।", "Ping? अनुमति नहीं है।"] },
        { t: "पर web page खुलता है", do: ["PC1 पर Web Browser खोलें।", "पता: http://192.168.2.10"], why: "वही PC और वही server, पर माँग दूसरी। Standard सूची यह कभी नहीं कर सकती।", say: ["Page दीजिए, प्लीज़।", "Page दीजिए, प्लीज़।", "पोर्ट 80? अनुमति है।", "यह रहा page।", "यह रहा page।", "यह रहा page।"] },
        { t: "फिर से counter", do: ["दोनों सूचियाँ देखें।"], why: "Web वाली लाइन में 5 match, deny वाली में 4। Router 80 की जगह www लिखता है।" },
        { t: "नाम वाली सूची", do: ["PC के पूरे नेटवर्क के लिए OFFICE नाम की सूची लिखें।"], why: "नाम नंबर से ज़्यादा बताता है। पोर्ट पर हर दिशा में सिर्फ़ एक सूची हो सकती है, इसलिए OFFICE 110 की जगह ले लेती है।" },
        { t: "PC0 भी अटक गया", do: ["PC0 से server को ping करें।"], why: "अब सब PC सिर्फ़ web page खोल सकते हैं। पर PC0 पर बैठा व्यक्ति server सँभालता है और उसे ping चाहिए।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "सिर्फ़ web page। रुकिए।", "सिर्फ़ web page। रुकिए।"] },
        { t: "बीच में एक लाइन", do: ["सूची खोलें और नंबर 15 के साथ एक लाइन लिखें।"], why: "पंद्रह दस और बीस के बीच है, यानी deny से पहले। उसके बाद होती, तो कभी पढ़ी ही नहीं जाती। इसीलिए Cisco दस-दस करके गिनता है: बीच में जगह रहती है।" },
        { t: "PC0 फिर ping कर सकता है", do: ["PC0 से server को ping करें। फिर PC1 से भी।"], why: "PC0 को चार जवाब। PC1 को अब भी कुछ नहीं, क्योंकि लाइन 15 सिर्फ़ 192.168.1.10 के लिए है।", say: ["Server, क्या आप वहाँ हैं?", "Server, क्या आप वहाँ हैं?", "लाइन 15 बैठती है। जाइए।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "आख़िरी गिनती", do: ["सूची एक बार और देखें और सेव करें।"], why: "लाइन 15 में 4 match, यह PC0 है। लाइन 20 में 8: PC0 के चार पुराने ping और PC1 के चार।" },
        { t: "तैयार नेटवर्क", do: ["Ctrl+S से फ़ाइल सेव करें।"], why: "सब केबल हरी हैं, पर हर संदेश नहीं जा सकता। सूची 10 और 110 अब भी router में हैं, पर किसी पोर्ट पर नहीं, इसलिए वे कुछ नहीं करतीं।" }
      ],
      fix: [["अब कुछ भी नहीं चलता", "हर सूची के अंत में अदृश्य deny है। शायद आप permit ip any any भूल गए।"], ["सूची कुछ नहीं करती", "वह किसी पोर्ट पर नहीं है, या दिशा ग़लत है। show ip interface fa0/0 से देखें।"], ["एक लाइन में कोई match नहीं", "उसके ऊपर की लाइन पहले ही बैठ जाती है। क्रम मायने रखता है, पहला match जीतता है।"], ["मुझे एक लाइन मिटानी है", "नाम वाली सूची में no और लाइन का नंबर लिखें। no access-list 110 से पूरी सूची चली जाती है।"]],
      quiz: ["आप पहली लाइन permit ip any any लिखते हैं, फिर दस अच्छी deny लाइनें। क्या होता है?", "सब संदेश पहली लाइन पर बैठकर निकल जाते हैं। बाक़ी दस लाइनें कभी पढ़ी नहीं जातीं। ख़ास लाइनें पहले और सामान्य लाइनें आख़िर में रखें।"],
      test: [
        { q: "Standard सूची क्या देखती है?", o: ["सिर्फ़ संदेश कहाँ से आया", "वह कहाँ जाता है", "पोर्ट नंबर"], w: "वह सिर्फ़ पूछती है: तुम कौन हो?" },
        { q: "कौन-सा नंबर extended सूची है?", o: ["10", "99", "110"], w: "100 से 199 extended सूचियाँ हैं।" },
        { q: "हर सूची के अंत में अदृश्य रूप से क्या है?", o: ["permit any", "deny any", "कुछ नहीं"], w: "जो किसी लाइन पर नहीं बैठता, वह फेंक दिया जाता है।" },
        { q: "दो लाइनें बैठें, तो कौन-सी मानी जाती है?", o: ["पहली", "आख़िरी", "दोनों"], w: "पहरेदार पहले match पर पढ़ना बंद कर देता है।" },
        { q: "Wildcard mask 0.0.0.255 का मतलब क्या है?", o: ["सिर्फ़ एक पता", "आख़िरी नंबर कुछ भी हो सकता है", "कोई नहीं"], w: "0 मिलना चाहिए, 255 कुछ भी हो सकता है।" }
      ],
      ask: [
        ["Standard और extended सूची कहाँ लगाते हैं?", "Standard मंज़िल के पास, क्योंकि वह सिर्फ़ source देखती है। Extended शुरुआत के पास, ताकि बेकार traffic जल्दी रुके।"],
        ["Wildcard mask कैसे निकालते हैं?", "255.255.255.255 में से subnet mask घटाएँ। 255.255.255.240 के लिए 0.0.0.15 है।"],
        ["क्या out वाली सूची router के अपने संदेश रोकती है?", "नहीं। जो traffic router ख़ुद बनाता है, उसे उसके पोर्ट की out सूची नहीं जाँचती।"],
        ["TCP लाइन में established क्या करता है?", "वह सिर्फ़ जवाब जाने देता है, यानी ACK या RST bit वाले segment। बाहर से नए connection रुक जाते हैं।"],
        ["ACL और stateful firewall में क्या फ़र्क़ है?", "ACL हर packet को अकेला देखती है। Stateful firewall connection याद रखता है और सिर्फ़ सही जवाब वापस आने देता है।"],
        ["Router को ख़ुद कैसे बचाते हैं?", "vty लाइनों पर standard सूची और access-class से, ताकि सिर्फ़ admin नेटवर्क जुड़ सके।"]
      ]
    },
    bn: {
      title: "Standard, extended আর named ACL", goal: "Router-এর জন্য তালিকা লিখুন: কে কোথায় যেতে পারে, আর সেখানে কী করার অনুমতি আছে।",
      example: "অফিসের দরজায় পাহারাদারের কাছে একটি তালিকা আছে। তিনি উপর থেকে পড়েন আর প্রথম যে লাইন মেলে, সেখানেই থামেন।", need: "একটি 2811 router, একটি 2960 switch, দুটি PC আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "Router-এর একটাই ইচ্ছা: প্রতিটি বার্তাকে গন্তব্যে পৌঁছে দেওয়া। সে জিজ্ঞেস করে না তা ঠিক কি না। কিন্তু অফিসে সবাই সব জায়গায় পৌঁছাতে পারে না। হলঘরের PC-র বেতনের server লাগে না। তাই router-এর নিয়ম চাই।", w: ["Router: সবাই সবখানে যাক", "আমরা: সবাই নয়!"] },
        { t: "তালিকা হাতে পাহারাদার", say: "তালিকা হাতে একজন পাহারাদার ভাবুন। কেউ আসে, আর তিনি উপর থেকে পড়েন। প্রথম যে লাইন মেলে, সেটিই মানা হয়। তারপর তিনি পড়া থামান। তালিকার শেষে একটি অদৃশ্য লাইন আছে: বাকি সবাই বাইরে থাকবে।", w: ["10: Ravi বাইরে থাকবে", "20: বাকি সবাই ভেতরে", "(অদৃশ্য: আর কেউ নয়)"] },
        { t: "দুই রকম তালিকা", say: "Standard তালিকা শুধু একটি কথা জিজ্ঞেস করে: তুমি কে? তার নম্বর এক থেকে নিরানব্বই। Extended তালিকা আরও জিজ্ঞেস করে: তুমি কে, কোথায় যাও, আর সেখানে কী করতে চাও? তার নম্বর একশো থেকে একশো নিরানব্বই।", w: ["Standard, 1 থেকে 99: কে?", "Extended, 100 থেকে 199: কে, কোথায়, কী?"] },
        { t: "in না out?", say: "পাহারাদার একটি পোর্টে দাঁড়িয়ে এক দিকেই তাকান। in মানে: বার্তা router-এ ঢুকছে। out মানে: তা router থেকে বেরোচ্ছে। যে তালিকা কোনো পোর্টে বসানো হয়নি, সে কিছুই করে না।", w: ["in", "out"] },
        { t: "Wildcard mask কী?", say: "এক লাইনে পুরো নেটওয়ার্ক কীভাবে লেখেন? ঠিকানা আর একটি wildcard mask লেখেন। দেখতে উল্টো subnet mask-এর মতো। শূন্য মানে: এই অংশ হুবহু মিলতে হবে। দুইশো পঞ্চান্ন মানে: এখানে যে কোনো সংখ্যা চলে।", w: ["192.168.1.0  0.0.0.255", "0 = মিলতে হবে", "255 = যে কোনো সংখ্যা"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা তিনটি তালিকা চেষ্টা করি। প্রথমটি PC1-কে server থেকে পুরোপুরি দূরে রাখে। দ্বিতীয়টি ping নিষেধ করে, কিন্তু web page-এর অনুমতি দেয়। তৃতীয়টির একটি নাম আছে, আর আমরা তার মাঝখানে একটি নতুন লাইন বসাই।", w: ["Standard: PC1 বাইরে", "Extended: শুধু web page", "Named: OFFICE", "মাঝখানে নতুন লাইন"] }
      ],
      steps: [
        { t: "রাখুন আর জুড়ুন", do: ["একটি 2811 router, একটি 2960 switch, দুটি PC আর একটি server রাখুন।", "Router Fa0/0 থেকে switch Gig0/1, PC দুটি Fa0/1 আর Fa0/2-এ জুড়ুন।", "Router Fa0/1 থেকে server: cross-over কেবল।"], why: "PC-গুলি router-এর এক দিকে আর server অন্য দিকে। তাই প্রতিটি বার্তাকে পাহারাদারের সামনে দিয়ে যেতে হয়।" },
        { t: "Router-এর ঠিকানা", do: ["Router খুলুন, CLI, আর প্রথম প্রশ্নের উত্তর দিন no।"], why: "Fa0/0 PC-দের দিকে, Fa0/1 server-এর দিকে।" },
        { t: "Server-এর ঠিকানা", do: ["Server0: 192.168.2.10, gateway 192.168.2.1"], why: "Server একটি ছোট web page-ও দেখায়।" },
        { t: "PC-দের ঠিকানা", do: ["PC0: 192.168.1.10, gateway 192.168.1.1", "PC1: 192.168.1.20, একই gateway।"], why: "PC1-এর শেষের 20 মনে রাখুন। প্রথম তালিকাটি শুধু একে নিয়েই।" },
        { t: "আগে: সব খোলা", do: ["PC1 থেকে server-কে ping করুন।"], why: "প্রথম উত্তরটি নাও আসতে পারে, বাকিগুলি আসে। পাহারাদার এখনও কাজে নেই।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "যান।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "Standard তালিকা", do: ["দুটি লাইন লিখে তালিকাটি server-এর দিকের পোর্টে বসান।"], why: "PC1 নিষেধ, বাকি সবার অনুমতি আছে। permit any না থাকলে অদৃশ্য শেষ লাইন সবাইকে আটকে দিত। Standard তালিকা গন্তব্যের কাছে বসে, কারণ সে শুধু জানে কে এল।" },
        { t: "PC1 বাইরে থাকে", do: ["PC1 থেকে server-কে আবার ping করুন।"], why: "Destination host unreachable। উত্তর আসে router থেকে, 192.168.1.1। Server কিছুই টের পায়নি।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "আপনি আমার তালিকায়। থামুন।", "আপনি আমার তালিকায়। থামুন।"] },
        { t: "PC0 ঢুকতে পারে", do: ["PC0 থেকে server-কে ping করুন।"], why: "চারটি উত্তর। PC0-র সঙ্গে প্রথম লাইন মেলে না, দ্বিতীয়টি মেলে।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "লাইন 20 মেলে। যান।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "পাহারাদার গোনেন", do: ["তালিকাটি দেখুন।"], why: "লাইন 10-এ PC1-এর চারটি match, লাইন 20-তে PC0-র চারটি। তালিকা আপনার ইচ্ছামতো না চললে এই সংখ্যাগুলিই সবচেয়ে বড় সাহায্য।" },
        { t: "Extended তালিকা", do: ["প্রথম তালিকাটি পোর্ট থেকে সরান।", "দ্বিতীয়টি লিখে PC-দের দিকের পোর্টে বসান।"], why: "এখন PC1 web page খুলতে পারে, পোর্ট 80, কিন্তু এই server-এ আর কিছু নয়। Extended তালিকা পথের শুরুর কাছে বসে। তাহলে নিষিদ্ধ বার্তা মিছিমিছি নেটওয়ার্কে ঘোরে না।" },
        { t: "Ping নয়", do: ["PC1 থেকে server-কে ping করুন।"], why: "লাইন 10 মেলে না, ping তো web নয়। লাইন 20 মেলে: deny।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "Ping? অনুমতি নেই।", "Ping? অনুমতি নেই।"] },
        { t: "কিন্তু web page খোলে", do: ["PC1-এ Web Browser খুলুন।", "ঠিকানা: http://192.168.2.10"], why: "একই PC আর একই server, কিন্তু চাওয়া আলাদা। Standard তালিকা এটি কখনও পারে না।", say: ["Page-টি দিন।", "Page-টি দিন।", "পোর্ট 80? অনুমতি আছে।", "এই যে page।", "এই যে page।", "এই যে page।"] },
        { t: "আবার counter", do: ["দুটি তালিকাই দেখুন।"], why: "Web লাইনে 5টি match, deny লাইনে 4টি। Router 80-র জায়গায় লেখে www।" },
        { t: "নাম সহ তালিকা", do: ["PC-দের পুরো নেটওয়ার্কের জন্য OFFICE নামে একটি তালিকা লিখুন।"], why: "নাম সংখ্যার চেয়ে বেশি বলে। একটি পোর্টে প্রতি দিকে একটিই তালিকা থাকে, তাই OFFICE 110-এর জায়গা নেয়।" },
        { t: "PC0-ও আটকে গেল", do: ["PC0 থেকে server-কে ping করুন।"], why: "এখন সব PC শুধু web page খুলতে পারে। কিন্তু PC0-র মানুষটি server দেখাশোনা করেন, তাঁর ping লাগে।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "শুধু web page। থামুন।", "শুধু web page। থামুন।"] },
        { t: "মাঝখানে একটি লাইন", do: ["তালিকাটি খুলে নম্বর 15 দিয়ে একটি লাইন লিখুন।"], why: "পনেরো থাকে দশ আর কুড়ির মাঝে, মানে deny-র আগে। তার পরে থাকলে কখনও পড়াই হতো না। তাই Cisco দশ দশ করে গোনে: মাঝে জায়গা থাকে।" },
        { t: "PC0 আবার ping করতে পারে", do: ["PC0 থেকে server-কে ping করুন। তারপর PC1 থেকেও।"], why: "PC0 পায় চারটি উত্তর। PC1 এখনও কিছু পায় না, কারণ লাইন 15 শুধু 192.168.1.10-এর জন্য।", say: ["Server, আপনি কি আছেন?", "Server, আপনি কি আছেন?", "লাইন 15 মেলে। যান।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "শেষ গণনা", do: ["তালিকাটি আরেকবার দেখুন আর সেভ করুন।"], why: "লাইন 15-তে 4টি match, সেটি PC0। লাইন 20-তে 8: PC0-র চারটি পুরোনো ping আর PC1-এর চারটি।" },
        { t: "তৈরি নেটওয়ার্ক", do: ["Ctrl+S দিয়ে ফাইল সেভ করুন।"], why: "সব কেবল সবুজ, কিন্তু সব বার্তা যেতে পারে না। তালিকা 10 আর 110 এখনও router-এ আছে, কিন্তু কোনো পোর্টে নয়, তাই তারা কিছু করে না।" }
      ],
      fix: [["আর কিছুই চলে না", "প্রতিটি তালিকার শেষে অদৃশ্য deny আছে। হয়তো permit ip any any ভুলে গেছেন।"], ["তালিকা কিছুই করে না", "সেটি কোনো পোর্টে নেই, বা দিক ভুল। show ip interface fa0/0 দিয়ে দেখুন।"], ["একটি লাইনে কোনো match নেই", "তার উপরের লাইন আগেই মিলে যায়। ক্রম জরুরি, প্রথম match জেতে।"], ["আমি একটি লাইন মুছতে চাই", "নাম সহ তালিকায় no আর লাইনের নম্বর লিখুন। no access-list 110 দিলে পুরো তালিকাটাই চলে যায়।"]],
      quiz: ["আপনি প্রথম লাইনে লেখেন permit ip any any, তারপর দশটি ভালো deny লাইন। কী হয়?", "সব বার্তা প্রথম লাইনে মিলে বেরিয়ে যায়। বাকি দশটি লাইন কখনও পড়া হয় না। বিশেষ লাইন আগে আর সাধারণ লাইন শেষে রাখুন।"],
      test: [
        { q: "Standard তালিকা কী দেখে?", o: ["শুধু বার্তা কোথা থেকে এল", "তা কোথায় যায়", "পোর্ট নম্বর"], w: "সে শুধু জিজ্ঞেস করে: তুমি কে?" },
        { q: "কোন নম্বরটি extended তালিকা?", o: ["10", "99", "110"], w: "100 থেকে 199 হলো extended তালিকা।" },
        { q: "প্রতিটি তালিকার শেষে অদৃশ্যভাবে কী থাকে?", o: ["permit any", "deny any", "কিছুই না"], w: "যা কোনো লাইনে মেলে না, তা ফেলে দেওয়া হয়।" },
        { q: "দুটি লাইন মিললে কোনটি মানা হয়?", o: ["প্রথমটি", "শেষেরটি", "দুটিই"], w: "পাহারাদার প্রথম match-এ পড়া থামান।" },
        { q: "Wildcard mask 0.0.0.255 মানে কী?", o: ["শুধু একটি ঠিকানা", "শেষ সংখ্যাটি যা খুশি হতে পারে", "কেউ নয়"], w: "0 মিলতে হবে, 255 যা খুশি হতে পারে।" }
      ],
      ask: [
        ["Standard আর extended তালিকা কোথায় বসান?", "Standard গন্তব্যের কাছে, কারণ সে শুধু source দেখে। Extended শুরুর কাছে, যাতে অদরকারি traffic আগেই থামে।"],
        ["Wildcard mask কীভাবে হিসাব করেন?", "255.255.255.255 থেকে subnet mask বিয়োগ করুন। 255.255.255.240-এর জন্য তা 0.0.0.15।"],
        ["out তালিকা কি router-এর নিজের বার্তা আটকায়?", "না। Router নিজে যে traffic বানায়, তার পোর্টের out তালিকা তা যাচাই করে না।"],
        ["TCP লাইনে established কী করে?", "এটি শুধু উত্তর যেতে দেয়, অর্থাৎ ACK বা RST bit সহ segment। বাইরে থেকে নতুন connection আটকে যায়।"],
        ["ACL আর stateful firewall-এর তফাত কী?", "ACL প্রতিটি packet আলাদা করে দেখে। Stateful firewall connection মনে রাখে আর শুধু ঠিক উত্তর ফিরতে দেয়।"],
        ["Router-কে নিজে কীভাবে বাঁচান?", "vty লাইনে standard তালিকা আর access-class দিয়ে, যাতে শুধু admin নেটওয়ার্ক জুড়তে পারে।"]
      ]
    }
  };
}
