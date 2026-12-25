{
  const A = ["Internet", "Server0", "R1", "R2", "Switch0", "PC0", "link", "Server0.ip"], F = [...A, "PC0.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "High-availability enterprise network", goal: "Give the office two routers and two internet lines, so that work goes on when one of them breaks.",
    example: "An excavator cuts the internet cable in front of the office. Nobody inside stops working. Only the administrator gets a message.", need: "Three 2911 routers, one 2960 switch, one server and one PC",
    file: "105-high-availability.pkt", audio: true, z: 0.74,
    nodes: { PC0: { x: 75, y: 140, ip: "10.9.1.20" }, Switch0: { x: 200, y: 140, kind: "switch" }, R1: { x: 340, y: 104, kind: "router" }, R2: { x: 340, y: 186, kind: "router" }, Internet: { x: 480, y: 140, kind: "router" }, Server0: { x: 610, y: 140, kind: "server", ip: "192.0.2.10" } },
    links: [["PC0", "Switch0"], ["Switch0", "R1"], ["Switch0", "R2"], ["R1", "Internet"], ["R2", "Internet"], ["Internet", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "Everything breaks one day: a cable, a power supply, a router. The question is only what happens then. In a company of five hundred people one hour without internet costs a lot of money. So the important parts stand there twice.", w: ["The office", "Router one", "Router two"],
        draw: [{ k: "part", x: 130, y: 200, w: 170, h: 86, t: 0, key: true, at: 1 }, { k: "line", x: 215, y: 185, x2: 430, y2: 118, at: 9 }, { k: "line", x: 215, y: 215, x2: 430, y2: 282, at: 9 }, { k: "part", x: 520, y: 110, w: 180, h: 80, t: 1, at: 9 }, { k: "part", x: 520, y: 290, w: 180, h: 80, t: 2, at: 9 }] },
      { t: "Two drivers in the bus", say: "Think of a night bus with two drivers. One drives, the other sits beside him and watches. If the first one falls ill, the second one takes the wheel. The passengers sleep on. They only know: there is a driver.", w: ["One drives", "One watches", "The passengers sleep"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 7 }] },
      { t: "The third address", say: "The two routers share a third address that belongs to no box. The PCs know only this one. The protocol is called HSRP. The active router answers for the address, the standby router listens to a hello every three seconds.", w: ["R1: 10.9.1.2", "R2: 10.9.1.3", "Both: 10.9.1.1"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 2 }, { k: "row", x: 110, y: 290, t: 2, at: 5 }] },
      { t: "Look at the line too", say: "There is a trap. The router can be healthy while its line to the internet is cut. Then it would lead everybody into a dead end. So it watches the line. If the line is down, it gives itself ten points less, and the other one becomes the boss.", w: ["R1: 110 points", "Line cut: 100", "R2 has 105 and wins"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 8 }] },
      { t: "Our plan", say: "We build the internet and two routers with almost the same text. We look who the boss is. Then a ping runs without end, and we cut the line. We count how many packets are lost. And then we repair it.", w: ["Two routers", "Who is the boss?", "Cut the line", "Repair it"],
        draw: [{ k: "row", y: 85, t: 0, at: 1 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 5 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "Everything important twice", img: "01-network", hi: [31, 256, 340, 310], show: A, do: ["Three Routers 2911: Internet on top, R1 and R2 below. One Switch 2960, PC0 and Server0.", "G0/0 of R1 to Gi0/1 of the switch, G0/0 of R2 to Gi0/2.", "G0/1 of R1 to G0/0 of Internet, G0/1 of R2 to G0/1 of Internet. Server0 at G0/2."], why: "Two ways lead from the switch to the internet. Only the switch itself is there once." },
      { t: "Two internet lines", img: "02-internet", hi: C(118, 200), show: A, do: ["Router0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname Internet\nint g0/0\nip address 203.0.113.1 255.255.255.252\nno shutdown\nint g0/1\nip address 198.51.100.1 255.255.255.252\nno shutdown\nint g0/2\nip address 192.0.2.1 255.255.255.0\nno shutdown\nend\nwrite", why: "Think of two different companies: 203.0.113 and 198.51.100. One excavator must not cut both." },
      { t: "The first router", img: "03-r1", hi: C(85, 133), show: A, do: ["Router1, CLI. Paste the text."], cmd: "enable\nconf t\nhostname R1\nint g0/0\nip address 10.9.1.2 255.255.255.0\nip nat inside\nstandby 1 ip 10.9.1.1\nstandby 1 priority 110\nstandby 1 preempt\nstandby 1 track g0/1\nno shutdown\nint g0/1\nip address 203.0.113.2 255.255.255.252\nip nat outside\nno shutdown\nexit\nip route 0.0.0.0 0.0.0.0 203.0.113.1\naccess-list 1 permit 10.9.1.0 0.0.0.255\nip nat inside source list 1 interface g0/1 overload\nend\nwrite", why: "Standby 1 ip is the shared address. Priority 110 makes it the boss. Track g0/1 watches the line. Preempt means: when I am healthy again, I take the wheel back." },
      { t: "The second router", img: "04-r2", hi: C(85, 133), show: A, do: ["Router2, CLI. Paste the text."], cmd: "enable\nconf t\nhostname R2\nint g0/0\nip address 10.9.1.3 255.255.255.0\nip nat inside\nstandby 1 ip 10.9.1.1\nstandby 1 priority 105\nstandby 1 preempt\nstandby 1 track g0/1\nno shutdown\nint g0/1\nip address 198.51.100.2 255.255.255.252\nip nat outside\nno shutdown\nexit\nip route 0.0.0.0 0.0.0.0 198.51.100.1\naccess-list 1 permit 10.9.1.0 0.0.0.255\nip nat inside source list 1 interface g0/1 overload\nend\nwrite", why: "The same shared address, but only 105 points. It has its own line and its own NAT." },
      { t: "The PC knows only one", img: "05-pc-ip", hi: [418, 195, 654, 100], show: A, do: ["PC0: 10.9.1.20, mask 255.255.255.0, gateway 10.9.1.1"], why: "The gateway is the shared address. The PC never learns that there are two routers." },
      { t: "A server far away", img: "06-server-ip", hi: [418, 164, 654, 124], show: A, do: ["Server0: 192.0.2.10, mask 255.255.255.0, gateway 192.0.2.1"], why: "It stands for any page on the internet." },
      { t: "R1 drives", img: "07-r1-active", hi: C(180, 312), show: F, do: ["Router1, CLI."], cmd: "show standby brief\nshow standby", why: "Active, 110 points. Below you see the rule: if g0/1 fails, minus 10." },
      { t: "R2 watches", img: "08-r2-standby", hi: C(154, 308), show: F, do: ["Router2, CLI."], cmd: "show standby brief\nshow standby", why: "Standby. It knows the active router 10.9.1.2 and waits for its hello every 3 seconds, at most 10.",
        flow: [["R1", "Switch0", "HSRP", "Hello, I am driving.", "req", ["10.9.1.2", "224.0.0.2", "110"]], ["R2", "Switch0", "HSRP", "Good. I am watching.", "rep", ["10.9.1.3", "224.0.0.2", "105"]]] },
      { t: "The normal way", img: "09-trace1", hi: P(80, 240), show: F, do: ["PC0, Command Prompt."], cmd: "ping 192.0.2.10\ntracert 192.0.2.10", why: "The first step is 10.9.1.2, that is R1. The first two pings are lost because of ARP.",
        flow: [["PC0", "Switch0", "ICMP", "To the gateway, please.", "req", ["PC0", "Server0"]], ["Switch0", "R1", "ICMP", "I am the gateway today.", "req", ["PC0", "Server0"]], ["R1", "Internet", "ICMP", "Out over line one.", "req", ["203.0.113.2", "Server0", "NAT"]]] },
      { t: "The excavator comes", img: "10-cut", hi: C(218, 308), show: F, do: ["PC0, Command Prompt: ping -t 192.0.2.10. Let it run.", "Router1, CLI. Paste the text."], cmd: "conf t\nint g0/1\nshutdown\nend", why: "The line of R1 is dead, but R1 itself is alive. Exactly this trap we want to test." },
      { t: "R1 steps back", img: "11-speak", hi: C(272, 308), show: F, do: ["Router1, CLI."], cmd: "show standby brief", why: "110 has become 100. The active router is now 10.9.1.3.",
        flow: [["R1", "Switch0", "HSRP", "My line is cut. Only 100 points.", "req", ["10.9.1.2", "224.0.0.2", "100"]], ["R2", "Switch0", "HSRP", "I have 105. I drive now!", "rep", ["10.9.1.3", "224.0.0.2", "Coup"]]] },
      { t: "A short breath", img: "12-ping-lost", hi: P(226, 266), show: F, do: ["PC0: look at the running ping."], why: "Four lines without an answer, then it goes on. In a video call you would hear a short gap." },
      { t: "The other way", img: "13-trace2", hi: P(212, 325), show: F, do: ["PC0: stop the ping with CTRL and C, then type the command."], cmd: "tracert 192.0.2.10", why: "78 sent, 4 lost. The way now goes over 10.9.1.3 and 198.51.100.1. On the PC nothing was changed.",
        flow: [["PC0", "Switch0", "ICMP", "To the gateway, as always.", "req", ["PC0", "Server0"]], ["Switch0", "R2", "ICMP", "Today I am the gateway.", "req", ["PC0", "Server0"]], ["R2", "Internet", "ICMP", "Out over line two.", "req", ["198.51.100.2", "Server0", "NAT"]]] },
      { t: "The second driver at the wheel", img: "14-r2-active", hi: C(290, 310), show: F, do: ["Router2, CLI: read the last line."], why: "Standby to Active. Send this message to your diary server, or nobody will notice that the reserve is already in use." },
      { t: "The cable is repaired", img: "15-back", hi: C(205, 312), show: F, do: ["Router1, CLI. Paste the text and wait a moment."], cmd: "conf t\nint g0/1\nno shutdown\nend", why: "R1 has 110 points again and takes the wheel back by itself. That is preempt." },
      { t: "Ready for the next excavator", img: "16-done", hi: [31, 256, 340, 310], show: F, do: ["All lights are green. Save the file."], why: "Test such a change twice a year. A reserve that was never tested is only a hope." }
    ],
    fix: [["Both routers say Active", "They do not hear each other. Check the switch, the VLAN and the group number: it must be the same on both."], ["The line is cut, but R1 stays the boss", "Is standby 1 track g0/1 there? Does R2 have preempt? The points must fall below those of R2."], ["After the change no page opens", "R2 needs its own default route and its own NAT line."], ["The PC reaches nothing at all", "The gateway must be 10.9.1.1, not the address of one router."]],
    quiz: ["In our network one single point of failure is left. Which one, and what do you do about it?", "The switch. If it breaks, both routers help nobody. A second switch, joined to both routers and to the first switch, solves it. Important servers then get two network cards, one for each switch. Also think of the power: two circuits and a UPS."],
    test: [
      { q: "Which gateway stands on the PC?", o: ["The shared address 10.9.1.1", "The address of R1", "The address of R2"], a: 0, w: "It belongs to no single box." },
      { q: "What does track do?", o: ["It lowers the priority when the line is down", "It counts the visitors", "It makes the line faster"], a: 0, w: "From 110 to 100." },
      { q: "How many pings were lost in our test?", o: ["4", "None", "All"], a: 0, w: "A few seconds, then R2 was there." },
      { q: "What does preempt mean?", o: ["The better router takes the job back", "The router switches off", "Nobody may drive"], a: 0, w: "Without it R2 would stay the boss." },
      { q: "Why two different internet companies?", o: ["So that one fault does not hit both lines", "Because it is cheaper", "For more colours"], a: 0, w: "And the cables should enter the house at two places." }
    ],
    ask: [
      ["HSRP, VRRP and GLBP: what is the difference?", "HSRP is from Cisco, one active and one standby. VRRP is the open standard and does the same. GLBP is from Cisco and shares the load over several routers."],
      ["What does 99.9 percent availability mean?", "About 8 hours and 46 minutes of standing still in a year. With 99.99 percent it is about 53 minutes. Each nine more costs much more money."],
      ["The line is up, but the internet behind it is dead. Does track help?", "No, track sees only the interface. Use IP SLA: the router pings an address on the internet, and track watches the result."],
      ["What happens to open connections when the router changes?", "With NAT on each router the public address changes, so open sessions break and must start again. Stateful NAT or firewalls in a cluster keep them alive."],
      ["Can the second line be used all the time?", "Yes: two HSRP groups with different active routers for different VLANs, or GLBP, or SD-WAN. Then no line is paid for nothing."],
      ["How do you make the change faster than ten seconds?", "Shorten the timers, for example standby 1 timers 1 3, or in milliseconds. BFD notices a dead neighbour even faster. Too short timers can cause false alarms."]
    ],
    hi: {
      title: "कभी न रुकने वाला company नेटवर्क", goal: "दफ़्तर को दो router और दो internet line दें, ताकि एक टूटने पर भी काम चलता रहे।",
      example: "दफ़्तर के सामने खुदाई की मशीन internet की केबल काट देती है। अंदर किसी का काम नहीं रुकता। बस admin को एक संदेश मिलता है।", need: "तीन 2911 router, एक 2960 switch, एक server और एक PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हर चीज़ एक दिन टूटती है: केबल, power supply, router। सवाल बस यह है कि तब क्या होता है। पाँच सौ लोगों की कंपनी में एक घंटा बिना internet बहुत महँगा पड़ता है। इसलिए ज़रूरी चीज़ें दो-दो रखी जाती हैं।", w: ["दफ़्तर", "पहला router", "दूसरा router"] },
        { t: "बस में दो driver", say: "रात की बस सोचिए, जिसमें दो driver हैं। एक चलाता है, दूसरा पास बैठकर देखता है। पहला बीमार पड़े, तो दूसरा steering सँभाल लेता है। यात्री सोते रहते हैं। उन्हें बस इतना पता है: driver है।", w: ["एक चलाता है", "एक देखता है", "यात्री सोते हैं"] },
        { t: "तीसरा पता", say: "दोनों router एक तीसरा पता बाँटते हैं, जो किसी डिब्बे का नहीं है। PC बस यही जानते हैं। इस protocol का नाम HSRP है। Active router इस पते के लिए जवाब देता है, standby router हर तीन सेकंड में hello सुनता है।", w: ["R1: 10.9.1.2", "R2: 10.9.1.3", "दोनों: 10.9.1.1"] },
        { t: "Line पर भी नज़र", say: "यहाँ एक जाल है। Router ठीक हो सकता है, पर उसकी internet line कटी हो। तब वह सबको बंद गली में ले जाएगा। इसलिए वह line पर नज़र रखता है। Line बंद हो, तो वह खुद को दस अंक कम देता है, और दूसरा मुखिया बन जाता है।", w: ["R1: 110 अंक", "Line कटी: 100", "R2 के 105, वही जीता"] },
        { t: "हमारी योजना", say: "हम internet और दो router बनाते हैं, लगभग एक ही लिखावट से। देखते हैं कि मुखिया कौन है। फिर एक ping बिना रुके चलता है, और हम line काटते हैं। गिनते हैं कि कितने packet खोए। और फिर ठीक करते हैं।", w: ["दो router", "मुखिया कौन?", "Line काटें", "ठीक करें"] }
      ],
      steps: [
        { t: "ज़रूरी चीज़ें दो-दो", do: ["तीन Router 2911: ऊपर Internet, नीचे R1 और R2। एक Switch 2960, PC0 और Server0।", "R1 का G0/0 switch के Gi0/1 से, R2 का G0/0 Gi0/2 से।", "R1 का G0/1 Internet के G0/0 से, R2 का G0/1 Internet के G0/1 से। Server0 G0/2 पर।"], why: "Switch से internet तक दो रास्ते हैं। बस switch ही एक है।" },
        { t: "दो internet line", do: ["Router0, CLI। यह text paste करें।"], why: "सोचें कि दो अलग कंपनियाँ हैं: 203.0.113 और 198.51.100। एक ही खुदाई से दोनों न कटें।" },
        { t: "पहला router", do: ["Router1, CLI। यह text paste करें।"], why: "Standby 1 ip साझा पता है। Priority 110 इसे मुखिया बनाती है। Track g0/1 line पर नज़र रखता है। Preempt का मतलब: ठीक होते ही मैं steering वापस लेता हूँ।" },
        { t: "दूसरा router", do: ["Router2, CLI। यह text paste करें।"], why: "वही साझा पता, पर सिर्फ़ 105 अंक। इसकी अपनी line और अपना NAT है।" },
        { t: "PC सिर्फ़ एक को जानता है", do: ["PC0: 10.9.1.20, mask 255.255.255.0, gateway 10.9.1.1"], why: "Gateway साझा पता है। PC को कभी पता नहीं चलता कि router दो हैं।" },
        { t: "बहुत दूर का server", do: ["Server0: 192.0.2.10, mask 255.255.255.0, gateway 192.0.2.1"], why: "यह internet के किसी भी पन्ने की जगह है।" },
        { t: "R1 चलाता है", do: ["Router1, CLI।"], why: "Active, 110 अंक। नीचे नियम दिखता है: g0/1 गिरे, तो 10 कम।" },
        { t: "R2 देखता है", do: ["Router2, CLI।"], why: "Standby। यह active router 10.9.1.2 को जानता है और हर 3 सेकंड उसके hello का इंतज़ार करता है, ज़्यादा से ज़्यादा 10।", say: ["Hello, मैं चला रहा हूँ।", "ठीक है। मैं देख रहा हूँ।"] },
        { t: "रोज़ का रास्ता", do: ["PC0, Command Prompt।"], why: "पहला क़दम 10.9.1.2 है, यानी R1। पहले दो ping ARP की वजह से खो जाते हैं।", say: ["Gateway तक, कृपया।", "आज gateway मैं हूँ।", "पहली line से बाहर।"] },
        { t: "खुदाई की मशीन आई", do: ["PC0, Command Prompt: ping -t 192.0.2.10। चलने दें।", "Router1, CLI। Text paste करें।"], why: "R1 की line बंद है, पर R1 खुद चालू है। हमें ठीक यही जाल जाँचना है।" },
        { t: "R1 पीछे हटता है", do: ["Router1, CLI।"], why: "110 से 100 हो गया। Active router अब 10.9.1.3 है।", say: ["मेरी line कट गई। सिर्फ़ 100 अंक।", "मेरे 105 हैं। अब मैं चलाऊँगा!"] },
        { t: "एक छोटी साँस", do: ["PC0: चलते हुए ping को देखें।"], why: "चार लाइनें बिना जवाब, फिर चल पड़ा। Video call में बस एक छोटा झटका सुनाई देता।" },
        { t: "दूसरा रास्ता", do: ["PC0: CTRL और C से ping रोकें, फिर command लिखें।"], why: "78 भेजे, 4 खोए। रास्ता अब 10.9.1.3 और 198.51.100.1 से जाता है। PC पर कुछ नहीं बदला गया।", say: ["Gateway तक, हमेशा की तरह।", "आज gateway मैं हूँ।", "दूसरी line से बाहर।"] },
        { t: "दूसरा driver steering पर", do: ["Router2, CLI: आख़िरी लाइन पढ़ें।"], why: "Standby से Active। यह संदेश डायरी वाले server को भेजें, वरना किसी को पता नहीं चलेगा कि reserve काम में लग चुका है।" },
        { t: "केबल ठीक हो गई", do: ["Router1, CLI। Text paste करें और थोड़ा रुकें।"], why: "R1 के फिर 110 अंक हैं और वह खुद steering वापस ले लेता है। यही preempt है।" },
        { t: "अगली खुदाई के लिए तैयार", do: ["सारी बत्तियाँ हरी हैं। फ़ाइल सेव करें।"], why: "ऐसी जाँच साल में दो बार करें। जो reserve कभी जाँचा नहीं, वह बस एक उम्मीद है।" }
      ],
      fix: [["दोनों router Active कहते हैं", "वे एक-दूसरे को नहीं सुनते। Switch, VLAN और group नंबर देखें: दोनों पर एक ही होना चाहिए।"], ["Line कटी, पर R1 मुखिया बना रहता है", "क्या standby 1 track g0/1 है? क्या R2 में preempt है? अंक R2 से नीचे जाने चाहिए।"], ["बदलने के बाद कोई पन्ना नहीं खुलता", "R2 को अपना default route और अपनी NAT लाइन चाहिए।"], ["PC कहीं नहीं पहुँचता", "Gateway 10.9.1.1 हो, किसी एक router का पता नहीं।"]],
      quiz: ["हमारे नेटवर्क में एक single point of failure बचा है। कौन-सा, और उसका क्या करेंगे?", "Switch। वह टूटे, तो दोनों router किसी काम के नहीं। दूसरा switch, जो दोनों router और पहले switch से जुड़ा हो, इसे हल करता है। ज़रूरी server को दो network card मिलते हैं, हर switch के लिए एक। बिजली भी सोचें: दो circuit और एक UPS।"],
      test: [
        { q: "PC पर कौन-सा gateway लिखा है?", o: ["साझा पता 10.9.1.1", "R1 का पता", "R2 का पता"], w: "वह किसी एक डिब्बे का नहीं है।" },
        { q: "Track क्या करता है?", o: ["Line बंद होने पर priority घटाता है", "आने वालों को गिनता है", "Line तेज़ करता है"], w: "110 से 100।" },
        { q: "हमारी जाँच में कितने ping खोए?", o: ["4", "एक भी नहीं", "सारे"], w: "कुछ सेकंड, फिर R2 मौजूद था।" },
        { q: "Preempt का मतलब क्या है?", o: ["बेहतर router काम वापस ले लेता है", "Router बंद हो जाता है", "कोई नहीं चला सकता"], w: "इसके बिना R2 ही मुखिया रहता।" },
        { q: "दो अलग internet कंपनियाँ क्यों?", o: ["ताकि एक ख़राबी दोनों line को न लगे", "क्योंकि सस्ता है", "और रंगों के लिए"], w: "और केबल इमारत में दो जगह से आएँ।" }
      ],
      ask: [
        ["HSRP, VRRP और GLBP में क्या फ़र्क़ है?", "HSRP Cisco का है, एक active और एक standby। VRRP खुला standard है और यही काम करता है। GLBP Cisco का है और load को कई router में बाँटता है।"],
        ["99.9 प्रतिशत availability का मतलब क्या है?", "साल में लगभग 8 घंटे 46 मिनट बंद। 99.99 प्रतिशत में लगभग 53 मिनट। हर एक और नौ बहुत ज़्यादा पैसा माँगता है।"],
        ["Line up है, पर उसके पीछे internet बंद है। क्या track मदद करता है?", "नहीं, track सिर्फ़ interface देखता है। IP SLA लगाएँ: router internet के एक पते को ping करता है, और track नतीजा देखता है।"],
        ["Router बदलने पर खुले connection का क्या होता है?", "हर router पर अलग NAT है, इसलिए public पता बदलता है, और खुले session टूटकर फिर से शुरू होते हैं। Stateful NAT या cluster वाले firewall उन्हें बचाते हैं।"],
        ["क्या दूसरी line हर समय काम आ सकती है?", "हाँ: दो HSRP group, अलग VLAN के लिए अलग active router, या GLBP, या SD-WAN। तब कोई line बेकार पैसे नहीं खाती।"],
        ["बदलाव दस सेकंड से तेज़ कैसे हो?", "Timer छोटे करें, जैसे standby 1 timers 1 3, या millisecond में। BFD मरे पड़ोसी को और जल्दी पहचानता है। बहुत छोटे timer झूठे alarm दे सकते हैं।"]
      ]
    },
    bn: {
      title: "না থামা company নেটওয়ার্ক", goal: "অফিসকে দুটি router আর দুটি internet line দিন, যাতে একটি ভাঙলেও কাজ চলে।",
      example: "অফিসের সামনে মাটি কাটার যন্ত্র internet-এর কেবল কেটে দিল। ভিতরে কারও কাজ থামে না। শুধু admin একটি বার্তা পান।", need: "তিনটি 2911 router, একটি 2960 switch, একটি server আর একটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "সবকিছুই একদিন ভাঙে: কেবল, power supply, router। প্রশ্ন শুধু, তখন কী হয়। পাঁচশো মানুষের কোম্পানিতে internet ছাড়া এক ঘণ্টার দাম অনেক। তাই দরকারি জিনিস দুটি করে রাখা হয়।", w: ["অফিস", "প্রথম router", "দ্বিতীয় router"] },
        { t: "বাসে দুজন driver", say: "রাতের বাসের কথা ভাবুন, যাতে দুজন driver। একজন চালান, অন্যজন পাশে বসে দেখেন। প্রথমজন অসুস্থ হলে দ্বিতীয়জন steering ধরেন। যাত্রীরা ঘুমিয়েই থাকেন। তাঁরা শুধু জানেন: একজন driver আছেন।", w: ["একজন চালান", "একজন দেখেন", "যাত্রীরা ঘুমান"] },
        { t: "তৃতীয় ঠিকানা", say: "দুটি router একটি তৃতীয় ঠিকানা ভাগ করে, যা কোনো বাক্সের নয়। PC-গুলি শুধু এটিই জানে। এই protocol-এর নাম HSRP। Active router এই ঠিকানার হয়ে উত্তর দেয়, standby router প্রতি তিন সেকেন্ডে hello শোনে।", w: ["R1: 10.9.1.2", "R2: 10.9.1.3", "দুজনের: 10.9.1.1"] },
        { t: "Line-এর দিকেও নজর", say: "এখানে একটি ফাঁদ আছে। Router সুস্থ থাকতে পারে, কিন্তু তার internet line কাটা। তখন সে সবাইকে কানাগলিতে নিয়ে যাবে। তাই সে line-এর দিকে নজর রাখে। Line বন্ধ হলে সে নিজেকে দশ নম্বর কম দেয়, আর অন্যজন প্রধান হয়।", w: ["R1: 110 নম্বর", "Line কাটা: 100", "R2-র 105, সে-ই জেতে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা internet আর দুটি router বানাই, প্রায় একই লেখা দিয়ে। দেখি প্রধান কে। তারপর একটি ping না থেমে চলে, আর আমরা line কাটি। গুনি কতগুলি packet হারাল। তারপর ঠিক করি।", w: ["দুটি router", "প্রধান কে?", "Line কাটুন", "ঠিক করুন"] }
      ],
      steps: [
        { t: "দরকারি সব দুটি করে", do: ["তিনটি Router 2911: উপরে Internet, নিচে R1 আর R2। একটি Switch 2960, PC0 আর Server0।", "R1-এর G0/0 switch-এর Gi0/1-এ, R2-র G0/0 Gi0/2-তে।", "R1-এর G0/1 Internet-এর G0/0-তে, R2-র G0/1 Internet-এর G0/1-এ। Server0 G0/2-তে।"], why: "Switch থেকে internet পর্যন্ত দুটি পথ। শুধু switch-টিই একটি।" },
        { t: "দুটি internet line", do: ["Router0, CLI। Text-টি paste করুন।"], why: "ভাবুন দুটি আলাদা কোম্পানি: 203.0.113 আর 198.51.100। একই খোঁড়াখুঁড়িতে যেন দুটি না কাটে।" },
        { t: "প্রথম router", do: ["Router1, CLI। Text-টি paste করুন।"], why: "Standby 1 ip ভাগ করা ঠিকানা। Priority 110 একে প্রধান বানায়। Track g0/1 line-এর দিকে নজর রাখে। Preempt মানে: সুস্থ হলেই আমি steering ফিরিয়ে নিই।" },
        { t: "দ্বিতীয় router", do: ["Router2, CLI। Text-টি paste করুন।"], why: "একই ভাগ করা ঠিকানা, কিন্তু মাত্র 105 নম্বর। এর নিজের line আর নিজের NAT আছে।" },
        { t: "PC শুধু একজনকে চেনে", do: ["PC0: 10.9.1.20, mask 255.255.255.0, gateway 10.9.1.1"], why: "Gateway হলো ভাগ করা ঠিকানা। PC কখনও জানতে পারে না যে router দুটি।" },
        { t: "অনেক দূরের server", do: ["Server0: 192.0.2.10, mask 255.255.255.0, gateway 192.0.2.1"], why: "এটি internet-এর যেকোনো পাতার বদলে আছে।" },
        { t: "R1 চালায়", do: ["Router1, CLI।"], why: "Active, 110 নম্বর। নিচে নিয়মটি দেখুন: g0/1 পড়লে 10 কম।" },
        { t: "R2 দেখে", do: ["Router2, CLI।"], why: "Standby। এটি active router 10.9.1.2-কে চেনে আর প্রতি 3 সেকেন্ডে তার hello-র অপেক্ষা করে, বড়জোর 10।", say: ["Hello, আমি চালাচ্ছি।", "ঠিক আছে। আমি দেখছি।"] },
        { t: "রোজকার পথ", do: ["PC0, Command Prompt।"], why: "প্রথম ধাপ 10.9.1.2, মানে R1। প্রথম দুটি ping ARP-র কারণে হারায়।", say: ["Gateway পর্যন্ত, দয়া করে।", "আজ gateway আমি।", "প্রথম line দিয়ে বাইরে।"] },
        { t: "মাটি কাটার যন্ত্র এল", do: ["PC0, Command Prompt: ping -t 192.0.2.10। চলতে দিন।", "Router1, CLI। Text paste করুন।"], why: "R1-এর line মৃত, কিন্তু R1 নিজে বেঁচে আছে। ঠিক এই ফাঁদটিই আমরা পরীক্ষা করতে চাই।" },
        { t: "R1 পিছিয়ে যায়", do: ["Router1, CLI।"], why: "110 হয়েছে 100। Active router এখন 10.9.1.3।", say: ["আমার line কাটা। মাত্র 100 নম্বর।", "আমার 105। এবার আমি চালাব!"] },
        { t: "একটু থামা", do: ["PC0: চলতে থাকা ping দেখুন।"], why: "চারটি লাইনে উত্তর নেই, তারপর আবার চলে। Video call-এ শুধু ছোট একটি ফাঁক শোনা যেত।" },
        { t: "অন্য পথ", do: ["PC0: CTRL আর C দিয়ে ping থামান, তারপর command লিখুন।"], why: "78টি পাঠানো, 4টি হারানো। পথ এখন 10.9.1.3 আর 198.51.100.1 হয়ে। PC-তে কিছুই বদলানো হয়নি।", say: ["Gateway পর্যন্ত, বরাবরের মতো।", "আজ gateway আমি।", "দ্বিতীয় line দিয়ে বাইরে।"] },
        { t: "দ্বিতীয় driver steering-এ", do: ["Router2, CLI: শেষ লাইনটি পড়ুন।"], why: "Standby থেকে Active। এই বার্তা ডায়েরির server-এ পাঠান, নইলে কেউ জানবে না যে reserve কাজে লেগে গেছে।" },
        { t: "কেবল ঠিক হলো", do: ["Router1, CLI। Text paste করুন আর একটু অপেক্ষা করুন।"], why: "R1-এর আবার 110 নম্বর, আর সে নিজেই steering ফিরিয়ে নেয়। এটাই preempt।" },
        { t: "পরের খোঁড়াখুঁড়ির জন্য তৈরি", do: ["সব আলো সবুজ। ফাইল সেভ করুন।"], why: "বছরে দুবার এমন পরীক্ষা করুন। যে reserve কখনও পরীক্ষা হয়নি, তা শুধু একটি আশা।" }
      ],
      fix: [["দুটি router-ই Active বলে", "তারা একে অন্যকে শুনতে পায় না। Switch, VLAN আর group নম্বর দেখুন: দুটিতেই এক হতে হবে।"], ["Line কাটা, কিন্তু R1 প্রধানই থাকে", "standby 1 track g0/1 আছে তো? R2-তে preempt আছে তো? নম্বর R2-র নিচে নামতে হবে।"], ["বদলের পরে কোনো পাতা খোলে না", "R2-র নিজের default route আর নিজের NAT লাইন লাগে।"], ["PC কোথাও পৌঁছায় না", "Gateway হবে 10.9.1.1, কোনো একটি router-এর ঠিকানা নয়।"]],
      quiz: ["আমাদের নেটওয়ার্কে একটি single point of failure রয়ে গেছে। কোনটি, আর কী করবেন?", "Switch। সেটি ভাঙলে দুটি router-ই কোনো কাজে লাগে না। দ্বিতীয় একটি switch, যা দুটি router আর প্রথম switch-এর সঙ্গে জোড়া, এর সমাধান। দরকারি server পায় দুটি network card, প্রতি switch-এর জন্য একটি। বিদ্যুতের কথাও ভাবুন: দুটি circuit আর একটি UPS।"],
      test: [
        { q: "PC-তে কোন gateway লেখা আছে?", o: ["ভাগ করা ঠিকানা 10.9.1.1", "R1-এর ঠিকানা", "R2-র ঠিকানা"], w: "এটি কোনো একটি বাক্সের নয়।" },
        { q: "Track কী করে?", o: ["Line বন্ধ হলে priority কমায়", "দর্শনার্থী গোনে", "Line দ্রুত করে"], w: "110 থেকে 100।" },
        { q: "আমাদের পরীক্ষায় কতগুলি ping হারাল?", o: ["4টি", "একটিও না", "সবগুলি"], w: "কয়েক সেকেন্ড, তারপর R2 হাজির।" },
        { q: "Preempt মানে কী?", o: ["ভালো router কাজ ফিরিয়ে নেয়", "Router বন্ধ হয়ে যায়", "কেউ চালাতে পারে না"], w: "এটি ছাড়া R2-ই প্রধান থাকত।" },
        { q: "দুটি আলাদা internet কোম্পানি কেন?", o: ["যাতে একটি দোষ দুটি line-কে না ধরে", "কারণ সস্তা", "আরও রঙের জন্য"], w: "আর কেবল যেন বাড়িতে দুই জায়গা দিয়ে ঢোকে।" }
      ],
      ask: [
        ["HSRP, VRRP আর GLBP-র পার্থক্য কী?", "HSRP Cisco-র, একটি active আর একটি standby। VRRP খোলা standard, একই কাজ করে। GLBP Cisco-র, আর load কয়েকটি router-এ ভাগ করে।"],
        ["99.9 শতাংশ availability মানে কী?", "বছরে প্রায় 8 ঘণ্টা 46 মিনিট বন্ধ। 99.99 শতাংশে প্রায় 53 মিনিট। প্রতিটি বাড়তি নয়ের দাম অনেক বেশি।"],
        ["Line up, কিন্তু তার পিছনে internet মৃত। Track কি সাহায্য করে?", "না, track শুধু interface দেখে। IP SLA ব্যবহার করুন: router internet-এর একটি ঠিকানায় ping করে, আর track ফলটি দেখে।"],
        ["Router বদলালে খোলা connection-এর কী হয়?", "প্রতি router-এ আলাদা NAT, তাই public ঠিকানা বদলায়, আর খোলা session ভেঙে নতুন করে শুরু হয়। Stateful NAT বা cluster-এর firewall সেগুলি বাঁচায়।"],
        ["দ্বিতীয় line কি সবসময় ব্যবহার করা যায়?", "হ্যাঁ: দুটি HSRP group, আলাদা VLAN-এর জন্য আলাদা active router, বা GLBP, বা SD-WAN। তখন কোনো line-এর টাকা নষ্ট হয় না।"],
        ["বদল দশ সেকেন্ডের চেয়ে দ্রুত করবেন কীভাবে?", "Timer ছোট করুন, যেমন standby 1 timers 1 3, বা millisecond-এ। BFD মৃত প্রতিবেশীকে আরও তাড়াতাড়ি ধরে। খুব ছোট timer মিথ্যা alarm দিতে পারে।"]
      ]
    }
  };
}
