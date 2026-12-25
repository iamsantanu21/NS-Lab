{
  const A = ["PC0", "Office", "Main", "Backup", "Server0", "Server1", "link"], F = [...A, "PC0.ip", "Server0.ip", "Server1.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Disaster recovery site", goal: "Build a second server building that takes over by itself when the first one burns down.",
    example: "A shop keeps a copy of its order book at the owner's sister's house. When the shop is flooded, she opens the book and goes on writing.", need: "Three 2911 routers, two servers and one PC",
    file: "107-disaster-recovery.pkt", audio: true, z: 0.74,
    nodes: { PC0: { x: 80, y: 140, ip: "10.11.1.20" }, Office: { x: 230, y: 140, kind: "router" }, Main: { x: 400, y: 104, kind: "router" }, Backup: { x: 400, y: 186, kind: "router" }, Server0: { x: 580, y: 104, kind: "server", ip: "10.11.50.10" }, Server1: { x: 580, y: 186, kind: "server", ip: "10.11.50.10" } },
    links: [["PC0", "Office"], ["Office", "Main"], ["Office", "Backup"], ["Main", "Server0"], ["Backup", "Server1"]],
    idea: [
      { t: "Why do we need this?", say: "Two routers help when a router breaks. But what if the whole building is gone? A fire, a flood, an earthquake. Then all the spare parts in the cellar are gone too. Many companies never open again after such a day, because their data was only in one place.", w: ["The office", "Main building", "Backup building"],
        draw: [{ k: "part", x: 130, y: 200, w: 170, h: 86, t: 0, at: 1 }, { k: "line", x: 215, y: 185, x2: 430, y2: 118, at: 2 }, { k: "line", x: 215, y: 215, x2: 430, y2: 282, at: 9 }, { k: "part", x: 525, y: 110, w: 190, h: 80, t: 1, at: 2 }, { k: "part", x: 525, y: 290, w: 190, h: 80, t: 2, key: true, at: 9 }] },
      { t: "The order book", say: "A shop writes every order into a book. Each night at eleven the owner copies the book and brings the copy to his sister in another town. One night the shop burns down. In the morning the sister opens the copy and answers the phone. Only the orders after eleven are missing.", w: ["A copy every night", "The shop burns", "The sister goes on"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 7 }] },
      { t: "Two questions", say: "Every plan answers two questions. How long may we stand still? This is called RTO. And how much work may we lose? This is called RPO. The sister answers the phone the next morning, and she has lost one evening of orders.", w: ["RTO: how long?", "RPO: how much?", "Both cost money"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 6 }] },
      { t: "One address, two houses", say: "Both servers have the same address. The office always asks for this one. The routers tell the office how far away it is. The main building says eleven, the backup says one hundred and one. The shorter way wins. If it disappears, only the long way is left.", w: ["Main: cost 11", "Backup: cost 101", "The PC sees no difference"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 7 }] },
      { t: "Our plan", say: "We build the office and two server buildings. Each server shows its name, so we see who answers. Then the main building burns, and we count the lost packets. We look which orders are missing. At the end we go home again.", w: ["Two buildings", "The fire", "What is missing?", "The way home"],
        draw: [{ k: "row", y: 85, t: 0, at: 1 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 5 }, { k: "row", y: 316, t: 3, at: 7 }] }
    ],
    steps: [
      { t: "Two houses for the servers", img: "01-network", hi: [31, 256, 335, 310], show: A, do: ["Three Routers 2911: Office on top, Main on the left, Backup on the right. PC0 at G0/0 of Office.", "G0/1 of Office to G0/1 of Main, G0/2 of Office to G0/1 of Backup.", "Server0 at G0/0 of Main, Server1 at G0/0 of Backup."], why: "In real life the two houses stand many kilometres apart, so that one flood does not reach both." },
      { t: "The office", img: "02-office", hi: C(65, 242), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Office\nint g0/0\nip address 10.11.1.1 255.255.255.0\nno shutdown\nint g0/1\nip address 10.11.12.1 255.255.255.252\nno shutdown\nint g0/2\nip address 10.11.13.1 255.255.255.252\nno shutdown\nexit\nrouter ospf 1\nrouter-id 1.1.1.1\nnetwork 10.11.0.0 0.0.255.255 area 0\npassive-interface g0/0\nend\nwrite", why: "It has one line to each building and learns the ways with OSPF." },
      { t: "The main building", img: "03-main", hi: C(85, 242), show: A, do: ["Router1, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Main\nint g0/0\nip address 10.11.50.1 255.255.255.0\nip ospf cost 10\nno shutdown\nint g0/1\nip address 10.11.12.2 255.255.255.252\nno shutdown\nexit\nrouter ospf 1\nrouter-id 2.2.2.2\nnetwork 10.11.0.0 0.0.255.255 area 0\npassive-interface g0/0\nend\nwrite", why: "The line ip ospf cost 10 means: I am near, come to me." },
      { t: "The backup building", img: "04-backup", hi: C(85, 242), show: A, do: ["Router2, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Backup\nint g0/0\nip address 10.11.50.1 255.255.255.0\nip ospf cost 100\nno shutdown\nint g0/1\nip address 10.11.13.2 255.255.255.252\nno shutdown\nexit\nrouter ospf 1\nrouter-id 3.3.3.3\nnetwork 10.11.0.0 0.0.255.255 area 0\npassive-interface g0/0\nend\nwrite", why: "The same server network 10.11.50.0, but cost 100: only come when nobody else is there." },
      { t: "The first server", img: "05-main-ip", hi: [418, 164, 654, 124], show: A, do: ["Server0: 10.11.50.10, mask 255.255.255.0, gateway 10.11.50.1"], why: "This address will be known by everybody in the company." },
      { t: "A page with its name", img: "06-main-page", hi: [576, 136, 496, 34], show: A, do: ["Server0, Services, HTTP, index.html, edit. Write this and click Save."], cmd: "<html><h1>Main building</h1><p>Orders until now: 120</p></html>", why: "Now we can see later who has answered. 120 orders have come in." },
      { t: "The twin", img: "07-backup-ip", hi: [418, 164, 654, 124], show: A, do: ["Server1: again 10.11.50.10, mask 255.255.255.0, gateway 10.11.50.1"], why: "Twice the same address is normally a mistake. Here it is wanted, because the two never stand in the same network." },
      { t: "The copy from last night", img: "08-backup-page", hi: [576, 136, 496, 34], show: A, do: ["Server1, Services, HTTP, index.html, edit. Write this and click Save."], cmd: "<html><h1>Backup building</h1><p>Copy from 23:00. Orders: 100</p></html>", why: "The copy was made at 23:00. It knows only 100 orders. In our small lab we write it by hand." },
      { t: "A worker in the office", img: "09-pc-ip", hi: [418, 195, 654, 100], show: F, do: ["PC0: 10.11.1.20, mask 255.255.255.0, gateway 10.11.1.1"], why: "The PC knows nothing about two buildings." },
      { t: "A normal day", img: "10-shop-main", hi: [418, 104, 654, 134], show: F, do: ["PC0, Web Browser: http://10.11.50.10"], why: "The main building answers: 120 orders.",
        flow: [["PC0", "Office", "HTTP", "The order page, please.", "req", ["PC0", "Server0"]], ["Office", "Main", "HTTP", "This way is shorter.", "req", ["PC0", "Server0"]], ["Server0", "Main", "HTTP", "Main building, 120 orders.", "rep", ["Server0", "PC0", "200 OK"]]] },
      { t: "The way today", img: "11-trace1", hi: P(80, 170), show: F, do: ["PC0, Command Prompt."], cmd: "tracert 10.11.50.10", why: "The second step is 10.11.12.2, that is Main. Remember this number." },
      { t: "The office knows both", img: "12-route1", hi: C(242, 310), show: F, do: ["Router0, CLI."], cmd: "show ip route ospf\nshow ip ospf neighbor", why: "Two neighbours, but only one way in the table: cost 11 over Main. The way with 101 waits in the drawer." },
      { t: "Fire!", img: "13-fire", hi: C(172, 306), show: F, do: ["PC0, Command Prompt: ping -t 10.11.50.10. Let it run.", "Router1, CLI. Paste the text."], cmd: "conf t\nint range g0/0 - 1\nshutdown\nend", why: "We switch off both sides of Main. For the office the whole building is gone." },
      { t: "Two lines of silence", img: "14-ping", hi: P(262, 334), show: F, do: ["PC0: look at the running ping."], why: "Two times no answer, then it goes on. Now another server speaks, but the PC does not notice." },
      { t: "Another house, the same address", img: "15-trace2", hi: P(210, 325), show: F, do: ["PC0: stop the ping with CTRL and C, then type the command."], cmd: "tracert 10.11.50.10", why: "45 sent, 2 lost. The second step is now 10.11.13.2, that is Backup.",
        flow: [["PC0", "Office", "ICMP", "To 10.11.50.10, as always.", "req", ["PC0", "10.11.50.10"]], ["Office", "Backup", "ICMP", "Main is gone. Take the long way.", "req", ["PC0", "10.11.50.10"]], ["Server1", "Backup", "ICMP", "I am here!", "rep", ["10.11.50.10", "PC0"]]] },
      { t: "What is missing?", img: "16-shop-backup", hi: [418, 104, 654, 134], show: F, do: ["PC0, Web Browser: open http://10.11.50.10 again."], why: "The company works on. But only 100 orders are there: 20 are lost. This is the RPO. The network saves the time, only good copies save the data." },
      { t: "The way from the drawer", img: "17-route2", hi: C(240, 312), show: F, do: ["Router0, CLI."], cmd: "show ip route ospf", why: "Now the way with 101 stands in the table. Nobody had to be called at night." },
      { t: "The house is built again", img: "18-main-on", hi: C(172, 310), show: F, do: ["Router1, CLI. Paste the text."], cmd: "conf t\nint range g0/0 - 1\nno shutdown\nend", why: "Be careful in real life: the main server does not know what the backup has written meanwhile. First copy the new data back." },
      { t: "The way home", img: "19-return", hi: C(94, 314), show: F, do: ["Router0, CLI: close the line to Backup.", "Wait 15 seconds, then open it again."], cmd: "conf t\nint g0/2\nshutdown\n\nno shutdown\nend\nshow ip route ospf", why: "Packet Tracer kept the long way, although the short one was back. So we give it a push. A real router returns by itself, and people often prevent that, to choose the hour themselves." },
      { t: "Back in the main building", img: "20-shop-again", hi: [418, 104, 654, 134], show: F, do: ["PC0, Web Browser: open the page once more. Save the file."], why: "Main building, 120 orders. Practise this day once a year, with a clock in your hand." }
    ],
    fix: [["The office always goes to the backup", "Compare the costs at g0/0: Main 10, Backup 100."], ["After the fire nothing answers", "Does show ip ospf neighbor show 3.3.3.3? Look at the line between Office and Backup."], ["The way does not return to Main", "Packet Tracer keeps the old way. Close g0/2 on Office for 15 seconds."], ["The browser still shows the old page", "Click Go once more. The page is loaded again only then."]],
    quiz: ["A hospital says: we may lose no patient data at all, but we can stand still for one hour. What must be better, the copies or the network?", "The copies. RPO zero means that every change is written in both buildings at the same moment. For the hour of RTO a simple plan is enough: a person can change the way by hand."],
    test: [
      { q: "What does RTO ask?", o: ["How long may we stand still?", "How much does a router cost?", "How far away is the backup?"], a: 0, w: "T stands for time." },
      { q: "How many orders were lost in our lab?", o: ["20", "120", "None"], a: 0, w: "120 minus 100." },
      { q: "Why does the office normally take Main?", o: ["Its cost is lower", "It is on the left", "Its server is newer"], a: 0, w: "11 is less than 101." },
      { q: "Why may both servers have the same address?", o: ["They stand in different buildings, only one way is used", "Addresses do not matter", "The PC mixes them"], a: 0, w: "OSPF chooses one of them." },
      { q: "What do you do before you return to Main?", o: ["Copy the new data back", "Delete the backup", "Buy a new PC"], a: 0, w: "Else the orders of today are lost." }
    ],
    ask: [
      ["What are a hot, a warm and a cold site?", "Hot: everything runs and the data is up to date, change in minutes. Warm: machines are ready, but the data must be loaded, hours. Cold: only rooms and power, days or weeks."],
      ["What is the 3-2-1 rule?", "Three copies of the data, on two different kinds of storage, one of them in another place. Today people add: one copy that nobody can change, against ransomware."],
      ["Synchronous or asynchronous copies?", "Synchronous writes in both places before it says done: no loss, but only over short distances, because it waits. Asynchronous writes a little later: fast over long distances, but the last seconds can be lost."],
      ["What is split brain?", "The line between the houses is cut, both think the other is dead, and both write. Afterwards two different truths exist. A third place, a witness, decides who may go on."],
      ["How else can users be led to the second site?", "By DNS with a short lifetime, by BGP from the second building, by a global load balancer, or by the same address in both places, called anycast. We used the last one in a small form."],
      ["How do you test a disaster plan?", "First read it together at a table, then restore a copy on a test machine, then switch over on a quiet day. Measure the time, write down what was missing, and change the plan."]
    ],
    hi: {
      title: "आपदा के लिए दूसरी इमारत", goal: "दूसरी server इमारत बनाएँ, जो पहली के जलने पर खुद काम सँभाल ले।",
      example: "एक दुकान अपनी order की किताब की copy मालिक की बहन के घर रखती है। दुकान में पानी भर जाए, तो बहन किताब खोलकर आगे लिखती है।", need: "तीन 2911 router, दो server और एक PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक router टूटे तो दूसरा router काम आता है। पर अगर पूरी इमारत ही न रहे? आग, बाढ़, भूकंप। तब नीचे रखे सारे spare parts भी गए। कई कंपनियाँ ऐसे दिन के बाद कभी नहीं खुलतीं, क्योंकि उनका data सिर्फ़ एक जगह था।", w: ["दफ़्तर", "मुख्य इमारत", "दूसरी इमारत"] },
        { t: "Order की किताब", say: "एक दुकान हर order किताब में लिखती है। हर रात ग्यारह बजे मालिक किताब की copy बनाकर दूसरे शहर में बहन को देता है। एक रात दुकान जल जाती है। सुबह बहन copy खोलती है और फ़ोन उठाती है। सिर्फ़ ग्यारह बजे के बाद के order नहीं हैं।", w: ["हर रात एक copy", "दुकान जली", "बहन ने सँभाला"] },
        { t: "दो सवाल", say: "हर योजना दो सवालों का जवाब देती है। हम कितनी देर रुक सकते हैं? इसे RTO कहते हैं। और कितना काम खो सकते हैं? इसे RPO कहते हैं। बहन अगली सुबह फ़ोन उठाती है, और एक शाम के order खो चुके हैं।", w: ["RTO: कितनी देर?", "RPO: कितना?", "दोनों में पैसा लगता है"] },
        { t: "एक पता, दो इमारतें", say: "दोनों server का पता एक ही है। दफ़्तर हमेशा यही पता माँगता है। Router बताते हैं कि वह कितनी दूर है। मुख्य इमारत ग्यारह कहती है, दूसरी एक सौ एक। छोटा रास्ता जीतता है। वह न रहे, तो सिर्फ़ लंबा रास्ता बचता है।", w: ["Main: cost 11", "Backup: cost 101", "PC को फ़र्क़ नहीं दिखता"] },
        { t: "हमारी योजना", say: "हम एक दफ़्तर और दो server इमारतें बनाते हैं। हर server अपना नाम दिखाता है, ताकि पता चले कि जवाब किसने दिया। फिर मुख्य इमारत जलती है, और हम खोए packet गिनते हैं। देखते हैं कि कौन-से order नहीं हैं। आख़िर में हम घर लौटते हैं।", w: ["दो इमारतें", "आग", "क्या खोया?", "घर वापसी"] }
      ],
      steps: [
        { t: "Server की दो इमारतें", do: ["तीन Router 2911: ऊपर Office, बाएँ Main, दाएँ Backup। PC0 Office के G0/0 पर।", "Office का G0/1 Main के G0/1 से, Office का G0/2 Backup के G0/1 से।", "Server0 Main के G0/0 पर, Server1 Backup के G0/0 पर।"], why: "असल में दोनों इमारतें कई किलोमीटर दूर होती हैं, ताकि एक बाढ़ दोनों तक न पहुँचे।" },
        { t: "दफ़्तर", do: ["Router0, CLI। यह text paste करें।"], why: "हर इमारत तक इसकी एक line है, और यह रास्ते OSPF से सीखता है।" },
        { t: "मुख्य इमारत", do: ["Router1, CLI। यह text paste करें।"], why: "ip ospf cost 10 का मतलब: मैं पास हूँ, मेरे पास आओ।" },
        { t: "दूसरी इमारत", do: ["Router2, CLI। यह text paste करें।"], why: "वही server नेटवर्क 10.11.50.0, पर cost 100: तभी आओ जब और कोई न हो।" },
        { t: "पहला server", do: ["Server0: 10.11.50.10, mask 255.255.255.0, gateway 10.11.50.1"], why: "कंपनी में सब यही पता जानेंगे।" },
        { t: "अपने नाम वाला पन्ना", do: ["Server0, Services, HTTP, index.html, edit। यह लिखें और Save पर क्लिक करें।"], why: "अब बाद में दिखेगा कि जवाब किसने दिया। 120 order आ चुके हैं।" },
        { t: "जुड़वाँ", do: ["Server1: फिर वही 10.11.50.10, mask 255.255.255.0, gateway 10.11.50.1"], why: "एक ही पता दो बार, आम तौर पर ग़लती है। यहाँ जानबूझकर है, क्योंकि दोनों कभी एक ही नेटवर्क में नहीं हैं।" },
        { t: "कल रात की copy", do: ["Server1, Services, HTTP, index.html, edit। यह लिखें और Save पर क्लिक करें।"], why: "यह copy 23:00 बजे बनी। इसमें सिर्फ़ 100 order हैं। हमारे छोटे Lab में हम इसे हाथ से लिखते हैं।" },
        { t: "दफ़्तर का एक कर्मचारी", do: ["PC0: 10.11.1.20, mask 255.255.255.0, gateway 10.11.1.1"], why: "PC को दो इमारतों का कुछ पता नहीं।" },
        { t: "एक सामान्य दिन", do: ["PC0, Web Browser: http://10.11.50.10"], why: "मुख्य इमारत जवाब देती है: 120 order।", say: ["Order का पन्ना दीजिए।", "यह रास्ता छोटा है।", "मुख्य इमारत, 120 order।"] },
        { t: "आज का रास्ता", do: ["PC0, Command Prompt।"], why: "दूसरा क़दम 10.11.12.2 है, यानी Main। यह नंबर याद रखें।" },
        { t: "दफ़्तर दोनों को जानता है", do: ["Router0, CLI।"], why: "पड़ोसी दो हैं, पर table में एक ही रास्ता: Main से cost 11। 101 वाला रास्ता दराज़ में इंतज़ार करता है।" },
        { t: "आग!", do: ["PC0, Command Prompt: ping -t 10.11.50.10। चलने दें।", "Router1, CLI। Text paste करें।"], why: "हम Main की दोनों तरफ़ बंद करते हैं। दफ़्तर के लिए पूरी इमारत ग़ायब है।" },
        { t: "दो लाइन की चुप्पी", do: ["PC0: चलते हुए ping को देखें।"], why: "दो बार जवाब नहीं, फिर चल पड़ा। अब दूसरा server बोल रहा है, पर PC को पता नहीं।" },
        { t: "दूसरी इमारत, वही पता", do: ["PC0: CTRL और C से ping रोकें, फिर command लिखें।"], why: "45 भेजे, 2 खोए। दूसरा क़दम अब 10.11.13.2 है, यानी Backup।", say: ["10.11.50.10 तक, हमेशा की तरह।", "Main नहीं रहा। लंबा रास्ता लो।", "मैं यहाँ हूँ!"] },
        { t: "क्या खोया?", do: ["PC0, Web Browser: http://10.11.50.10 फिर खोलें।"], why: "कंपनी चलती रहती है। पर सिर्फ़ 100 order हैं: 20 खो गए। यही RPO है। नेटवर्क समय बचाता है, data सिर्फ़ अच्छी copy बचाती है।" },
        { t: "दराज़ वाला रास्ता", do: ["Router0, CLI।"], why: "अब 101 वाला रास्ता table में है। रात में किसी को जगाना नहीं पड़ा।" },
        { t: "इमारत फिर बन गई", do: ["Router1, CLI। Text paste करें।"], why: "असल में सावधान रहें: मुख्य server नहीं जानता कि इस बीच दूसरे ने क्या लिखा। पहले नया data वापस copy करें।" },
        { t: "घर का रास्ता", do: ["Router0, CLI: Backup वाली line बंद करें।", "15 सेकंड रुकें, फिर खोलें।"], why: "छोटा रास्ता लौटने पर भी Packet Tracer ने लंबा रास्ता पकड़े रखा। इसलिए हम उसे धक्का देते हैं। असली router खुद लौटता है, और लोग अक्सर इसे रोकते हैं, ताकि समय खुद चुनें।" },
        { t: "मुख्य इमारत में वापस", do: ["PC0, Web Browser: पन्ना एक बार और खोलें। फ़ाइल सेव करें।"], why: "मुख्य इमारत, 120 order। साल में एक बार इस दिन का अभ्यास करें, हाथ में घड़ी लेकर।" }
      ],
      fix: [["दफ़्तर हमेशा दूसरी इमारत जाता है", "g0/0 पर cost मिलाएँ: Main 10, Backup 100।"], ["आग के बाद कोई जवाब नहीं", "क्या show ip ospf neighbor में 3.3.3.3 है? Office और Backup के बीच की line देखें।"], ["रास्ता Main पर वापस नहीं आता", "Packet Tracer पुराना रास्ता रखता है। Office पर g0/2 को 15 सेकंड बंद करें।"], ["Browser अब भी पुराना पन्ना दिखाता है", "Go पर फिर क्लिक करें। तभी पन्ना दोबारा आता है।"]],
      quiz: ["एक अस्पताल कहता है: मरीज़ों का data बिल्कुल नहीं खोना चाहिए, पर एक घंटा रुक सकते हैं। क्या बेहतर होना चाहिए, copy या नेटवर्क?", "Copy। RPO शून्य का मतलब है कि हर बदलाव उसी पल दोनों इमारतों में लिखा जाए। RTO के एक घंटे के लिए सीधी योजना काफ़ी है: कोई हाथ से रास्ता बदल सकता है।"],
      test: [
        { q: "RTO क्या पूछता है?", o: ["हम कितनी देर रुक सकते हैं?", "Router कितने का है?", "दूसरी इमारत कितनी दूर है?"], w: "T यानी time।" },
        { q: "हमारे Lab में कितने order खोए?", o: ["20", "120", "एक भी नहीं"], w: "120 में से 100 घटाएँ।" },
        { q: "दफ़्तर आम तौर पर Main क्यों चुनता है?", o: ["उसकी cost कम है", "वह बाएँ है", "उसका server नया है"], w: "11, 101 से कम है।" },
        { q: "दोनों server का पता एक क्यों हो सकता है?", o: ["वे अलग इमारतों में हैं, एक ही रास्ता इस्तेमाल होता है", "पते मायने नहीं रखते", "PC उन्हें मिला देता है"], w: "OSPF उनमें से एक चुनता है।" },
        { q: "Main पर लौटने से पहले क्या करेंगे?", o: ["नया data वापस copy करेंगे", "Backup मिटा देंगे", "नया PC ख़रीदेंगे"], w: "वरना आज के order खो जाएँगे।" }
      ],
      ask: [
        ["Hot, warm और cold site क्या हैं?", "Hot: सब चल रहा है और data ताज़ा है, मिनटों में बदलाव। Warm: मशीनें तैयार हैं, पर data डालना होगा, कुछ घंटे। Cold: सिर्फ़ कमरे और बिजली, दिन या हफ़्ते।"],
        ["3-2-1 नियम क्या है?", "Data की तीन copy, दो अलग तरह के storage पर, एक किसी दूसरी जगह। आज इसमें जोड़ते हैं: एक ऐसी copy जिसे कोई बदल न सके, ransomware के ख़िलाफ़।"],
        ["Synchronous या asynchronous copy?", "Synchronous दोनों जगह लिखकर ही हो गया कहता है: कुछ नहीं खोता, पर इंतज़ार के कारण सिर्फ़ कम दूरी पर। Asynchronous थोड़ी देर बाद लिखता है: लंबी दूरी पर तेज़, पर आख़िरी कुछ सेकंड खो सकते हैं।"],
        ["Split brain क्या है?", "इमारतों के बीच की line कटती है, दोनों समझते हैं कि दूसरा मर गया, और दोनों लिखते हैं। फिर दो अलग सच बन जाते हैं। तीसरी जगह, यानी witness, तय करती है कि कौन चले।"],
        ["User को दूसरी जगह और कैसे ले जा सकते हैं?", "कम lifetime वाले DNS से, दूसरी इमारत से BGP द्वारा, global load balancer से, या दोनों जगह एक ही पते से, जिसे anycast कहते हैं। हमने आख़िरी वाला छोटे रूप में किया।"],
        ["आपदा योजना की जाँच कैसे करेंगे?", "पहले मेज़ पर साथ बैठकर पढ़ें, फिर test मशीन पर copy वापस लाएँ, फिर किसी शांत दिन सच में बदलें। समय नापें, जो कमी मिली उसे लिखें, और योजना सुधारें।"]
      ]
    },
    bn: {
      title: "দুর্যোগের জন্য দ্বিতীয় বাড়ি", goal: "দ্বিতীয় একটি server বাড়ি বানান, যা প্রথমটি পুড়ে গেলে নিজেই কাজ ধরে নেয়।",
      example: "একটি দোকান তার order-এর খাতার copy মালিকের বোনের বাড়িতে রাখে। দোকানে জল ঢুকলে বোন খাতা খুলে লেখা চালিয়ে যান।", need: "তিনটি 2911 router, দুটি server আর একটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি router ভাঙলে দ্বিতীয়টি কাজে লাগে। কিন্তু পুরো বাড়িটাই যদি না থাকে? আগুন, বন্যা, ভূমিকম্প। তখন নিচের ঘরের সব বাড়তি যন্ত্রও শেষ। অনেক কোম্পানি এমন দিনের পরে আর খোলে না, কারণ তাদের data শুধু এক জায়গায় ছিল।", w: ["অফিস", "মূল বাড়ি", "দ্বিতীয় বাড়ি"] },
        { t: "Order-এর খাতা", say: "একটি দোকান প্রতিটি order খাতায় লেখে। রোজ রাত এগারোটায় মালিক খাতার copy করে অন্য শহরে বোনকে দেন। এক রাতে দোকান পুড়ে যায়। সকালে বোন copy খুলে ফোন ধরেন। শুধু এগারোটার পরের order-গুলি নেই।", w: ["রোজ রাতে copy", "দোকান পুড়ল", "বোন চালিয়ে যান"] },
        { t: "দুটি প্রশ্ন", say: "প্রতিটি পরিকল্পনা দুটি প্রশ্নের উত্তর দেয়। আমরা কতক্ষণ থেমে থাকতে পারি? একে বলে RTO। আর কতটা কাজ হারাতে পারি? একে বলে RPO। বোন পরদিন সকালে ফোন ধরেন, আর এক সন্ধ্যার order হারিয়ে গেছে।", w: ["RTO: কতক্ষণ?", "RPO: কতটা?", "দুটিতেই টাকা লাগে"] },
        { t: "এক ঠিকানা, দুটি বাড়ি", say: "দুটি server-এর ঠিকানা একই। অফিস সবসময় এই ঠিকানাই চায়। Router-গুলি বলে সেটি কত দূরে। মূল বাড়ি বলে এগারো, দ্বিতীয়টি বলে একশো এক। ছোট পথ জেতে। সেটি না থাকলে শুধু লম্বা পথ থাকে।", w: ["Main: cost 11", "Backup: cost 101", "PC তফাত বোঝে না"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা একটি অফিস আর দুটি server বাড়ি বানাই। প্রতিটি server নিজের নাম দেখায়, যাতে বোঝা যায় কে উত্তর দিল। তারপর মূল বাড়ি পোড়ে, আর আমরা হারানো packet গুনি। দেখি কোন order নেই। শেষে আমরা বাড়ি ফিরি।", w: ["দুটি বাড়ি", "আগুন", "কী হারাল?", "ঘরে ফেরা"] }
      ],
      steps: [
        { t: "Server-এর দুটি বাড়ি", do: ["তিনটি Router 2911: উপরে Office, বাঁয়ে Main, ডানে Backup। PC0 Office-এর G0/0-তে।", "Office-এর G0/1 Main-এর G0/1-এ, Office-এর G0/2 Backup-এর G0/1-এ।", "Server0 Main-এর G0/0-তে, Server1 Backup-এর G0/0-তে।"], why: "বাস্তবে বাড়ি দুটি বহু কিলোমিটার দূরে থাকে, যাতে এক বন্যা দুটিতে না পৌঁছায়।" },
        { t: "অফিস", do: ["Router0, CLI। Text-টি paste করুন।"], why: "প্রতিটি বাড়িতে এর একটি line আছে, আর এটি OSPF দিয়ে পথ শেখে।" },
        { t: "মূল বাড়ি", do: ["Router1, CLI। Text-টি paste করুন।"], why: "ip ospf cost 10 মানে: আমি কাছে, আমার কাছে এসো।" },
        { t: "দ্বিতীয় বাড়ি", do: ["Router2, CLI। Text-টি paste করুন।"], why: "একই server নেটওয়ার্ক 10.11.50.0, কিন্তু cost 100: আর কেউ না থাকলে তবেই এসো।" },
        { t: "প্রথম server", do: ["Server0: 10.11.50.10, mask 255.255.255.0, gateway 10.11.50.1"], why: "কোম্পানির সবাই এই ঠিকানাটিই জানবে।" },
        { t: "নিজের নাম লেখা পাতা", do: ["Server0, Services, HTTP, index.html, edit। এটি লিখে Save-এ ক্লিক করুন।"], why: "এবার পরে দেখা যাবে কে উত্তর দিল। 120টি order এসেছে।" },
        { t: "যমজ", do: ["Server1: আবার 10.11.50.10, mask 255.255.255.0, gateway 10.11.50.1"], why: "একই ঠিকানা দুবার সাধারণত ভুল। এখানে ইচ্ছে করেই, কারণ দুটি কখনও এক নেটওয়ার্কে থাকে না।" },
        { t: "গত রাতের copy", do: ["Server1, Services, HTTP, index.html, edit। এটি লিখে Save-এ ক্লিক করুন।"], why: "Copy-টি 23:00-তে তৈরি। এতে মাত্র 100টি order। আমাদের ছোট Lab-এ আমরা এটি হাতে লিখি।" },
        { t: "অফিসের একজন কর্মী", do: ["PC0: 10.11.1.20, mask 255.255.255.0, gateway 10.11.1.1"], why: "PC দুটি বাড়ির কথা কিছুই জানে না।" },
        { t: "একটি সাধারণ দিন", do: ["PC0, Web Browser: http://10.11.50.10"], why: "মূল বাড়ি উত্তর দেয়: 120টি order।", say: ["Order-এর পাতা দিন।", "এই পথ ছোট।", "মূল বাড়ি, 120টি order।"] },
        { t: "আজকের পথ", do: ["PC0, Command Prompt।"], why: "দ্বিতীয় ধাপ 10.11.12.2, মানে Main। নম্বরটি মনে রাখুন।" },
        { t: "অফিস দুটিকেই চেনে", do: ["Router0, CLI।"], why: "প্রতিবেশী দুজন, কিন্তু table-এ একটিই পথ: Main হয়ে cost 11। 101-এর পথটি ড্রয়ারে অপেক্ষা করে।" },
        { t: "আগুন!", do: ["PC0, Command Prompt: ping -t 10.11.50.10। চলতে দিন।", "Router1, CLI। Text paste করুন।"], why: "আমরা Main-এর দুদিকই বন্ধ করি। অফিসের কাছে পুরো বাড়িটাই নেই।" },
        { t: "দুই লাইনের নীরবতা", do: ["PC0: চলতে থাকা ping দেখুন।"], why: "দুবার উত্তর নেই, তারপর আবার চলে। এখন অন্য server কথা বলছে, কিন্তু PC টের পায় না।" },
        { t: "অন্য বাড়ি, একই ঠিকানা", do: ["PC0: CTRL আর C দিয়ে ping থামান, তারপর command লিখুন।"], why: "45টি পাঠানো, 2টি হারানো। দ্বিতীয় ধাপ এখন 10.11.13.2, মানে Backup।", say: ["10.11.50.10 পর্যন্ত, বরাবরের মতো।", "Main নেই। লম্বা পথ নাও।", "আমি আছি!"] },
        { t: "কী হারাল?", do: ["PC0, Web Browser: http://10.11.50.10 আবার খুলুন।"], why: "কোম্পানি চলতে থাকে। কিন্তু মাত্র 100টি order আছে: 20টি হারিয়েছে। এটাই RPO। নেটওয়ার্ক সময় বাঁচায়, data বাঁচায় শুধু ভালো copy।" },
        { t: "ড্রয়ারের সেই পথ", do: ["Router0, CLI।"], why: "এখন 101-এর পথটি table-এ আছে। রাতে কাউকে ডাকতে হয়নি।" },
        { t: "বাড়ি আবার তৈরি", do: ["Router1, CLI। Text paste করুন।"], why: "বাস্তবে সাবধান: মূল server জানে না এর মধ্যে দ্বিতীয়টি কী লিখেছে। আগে নতুন data ফিরিয়ে copy করুন।" },
        { t: "ঘরে ফেরার পথ", do: ["Router0, CLI: Backup-এর line বন্ধ করুন।", "15 সেকেন্ড অপেক্ষা করে আবার খুলুন।"], why: "ছোট পথ ফিরলেও Packet Tracer লম্বা পথ ধরে রাখে। তাই আমরা একটু ঠেলা দিই। আসল router নিজেই ফেরে, আর মানুষ প্রায়ই তা আটকায়, যাতে সময়টা নিজে বাছা যায়।" },
        { t: "মূল বাড়িতে ফেরা", do: ["PC0, Web Browser: পাতাটি আরেকবার খুলুন। ফাইল সেভ করুন।"], why: "মূল বাড়ি, 120টি order। বছরে একবার এই দিনের মহড়া দিন, হাতে ঘড়ি নিয়ে।" }
      ],
      fix: [["অফিস সবসময় দ্বিতীয় বাড়িতে যায়", "g0/0-তে cost মিলিয়ে দেখুন: Main 10, Backup 100।"], ["আগুনের পরে কেউ উত্তর দেয় না", "show ip ospf neighbor-এ 3.3.3.3 আছে? Office আর Backup-এর মাঝের line দেখুন।"], ["পথ Main-এ ফেরে না", "Packet Tracer পুরোনো পথ ধরে রাখে। Office-এ g0/2 15 সেকেন্ড বন্ধ করুন।"], ["Browser এখনও পুরোনো পাতা দেখায়", "Go-তে আবার ক্লিক করুন। তবেই পাতা নতুন করে আসে।"]],
      quiz: ["একটি হাসপাতাল বলে: রোগীর data একেবারেই হারানো চলবে না, তবে এক ঘণ্টা থেমে থাকা যায়। কোনটি ভালো হতে হবে, copy না নেটওয়ার্ক?", "Copy। RPO শূন্য মানে প্রতিটি বদল একই মুহূর্তে দুই বাড়িতে লেখা হয়। RTO-র এক ঘণ্টার জন্য সহজ পরিকল্পনাই যথেষ্ট: কেউ হাতে পথ বদলে দিতে পারেন।"],
      test: [
        { q: "RTO কী জিজ্ঞেস করে?", o: ["আমরা কতক্ষণ থেমে থাকতে পারি?", "Router-এর দাম কত?", "দ্বিতীয় বাড়ি কত দূরে?"], w: "T মানে time।" },
        { q: "আমাদের Lab-এ কতগুলি order হারাল?", o: ["20টি", "120টি", "একটিও না"], w: "120 থেকে 100 বাদ।" },
        { q: "অফিস সাধারণত Main বেছে নেয় কেন?", o: ["তার cost কম", "সেটি বাঁয়ে", "তার server নতুন"], w: "11, 101-এর চেয়ে কম।" },
        { q: "দুটি server-এর ঠিকানা এক হতে পারে কেন?", o: ["তারা আলাদা বাড়িতে, একটিই পথ ব্যবহার হয়", "ঠিকানার গুরুত্ব নেই", "PC সেগুলি মিশিয়ে দেয়"], w: "OSPF একটি বেছে নেয়।" },
        { q: "Main-এ ফেরার আগে কী করবেন?", o: ["নতুন data ফিরিয়ে copy করব", "Backup মুছে দেব", "নতুন PC কিনব"], w: "নইলে আজকের order হারিয়ে যাবে।" }
      ],
      ask: [
        ["Hot, warm আর cold site কী?", "Hot: সব চলছে আর data টাটকা, মিনিটেই বদল। Warm: মেশিন তৈরি, কিন্তু data তুলতে হবে, কয়েক ঘণ্টা। Cold: শুধু ঘর আর বিদ্যুৎ, দিন বা সপ্তাহ।"],
        ["3-2-1 নিয়ম কী?", "Data-র তিনটি copy, দুই ধরনের storage-এ, একটি অন্য জায়গায়। আজকাল যোগ হয়: এমন একটি copy যা কেউ বদলাতে পারে না, ransomware-এর বিরুদ্ধে।"],
        ["Synchronous না asynchronous copy?", "Synchronous দুই জায়গায় লিখে তবেই হয়েছে বলে: কিছু হারায় না, কিন্তু অপেক্ষার কারণে শুধু অল্প দূরত্বে। Asynchronous একটু পরে লেখে: দূরে দ্রুত, কিন্তু শেষ কয়েক সেকেন্ড হারাতে পারে।"],
        ["Split brain কী?", "বাড়ি দুটির মাঝের line কাটে, দুজনেই ভাবে অন্যজন মৃত, আর দুজনেই লেখে। পরে দুটি আলাদা সত্য তৈরি হয়। তৃতীয় একটি জায়গা, মানে witness, ঠিক করে কে চলবে।"],
        ["User-কে আর কীভাবে দ্বিতীয় জায়গায় নেওয়া যায়?", "কম lifetime-এর DNS দিয়ে, দ্বিতীয় বাড়ি থেকে BGP দিয়ে, global load balancer দিয়ে, বা দুই জায়গায় একই ঠিকানা দিয়ে, যাকে বলে anycast। আমরা শেষেরটি ছোট আকারে করেছি।"],
        ["দুর্যোগ পরিকল্পনা কীভাবে পরীক্ষা করবেন?", "আগে টেবিলে বসে একসঙ্গে পড়ুন, তারপর test মেশিনে copy ফিরিয়ে আনুন, তারপর কোনো শান্ত দিনে সত্যিই বদলান। সময় মাপুন, কী বাদ পড়েছে লিখুন, আর পরিকল্পনা শুধরে নিন।"]
      ]
    }
  };
}
