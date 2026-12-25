{
  const F = ["PC0", "Router0", "Router1", "Router2", "PC1", "link", "PC0.ip", "Router0.ip", "Router2.ip", "PC1.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  const A = "203.0.113.1", B = "198.51.100.1", I = ["192.168.1.10", "192.168.2.10"], J = [I[1], I[0]];
  window.LAB = {
    title: "GRE over IPsec",
    goal: "Lock a whole tunnel, so that the two offices can also exchange their routes in secret.",
    example: "A pipe carries everything, but it is made of glass. So we put a steel cover around it.",
    need: "The network of Lab 49 with its GRE tunnel",
    file: "76-gre-ipsec.pkt", audio: true, z: .74,
    nodes: { PC0: { x: 60, y: 175, ip: "192.168.1.10" }, Router0: { x: 200, y: 175, kind: "router", ip: A }, Router1: { x: 350, y: 110, kind: "router" }, Router2: { x: 500, y: 175, kind: "router", ip: B }, PC1: { x: 640, y: 175, ip: "192.168.2.10" } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "Router2"], ["Router2", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "In the last lab we locked the messages between two offices. That works well for normal messages. But a routing protocol like OSPF talks to everybody at once, with multicast. The simple IPsec box takes only messages from one address to one address. So OSPF does not get through.", w: ["IPsec: normal messages", "OSPF: talks to all", "Does not fit in"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 12 }] },
      { t: "The pipe and the cover", say: "Think of a pipe between two houses. You can send everything through it: letters, water, even your voice. But the pipe is made of glass, and everybody on the street looks in. So you put a steel cover around it. Now everything still goes through, and nobody sees it.", w: ["House 1", "House 2", "Glass pipe", "Steel cover"],
        draw: [{ k: "house", x: 90, y: 220, t: 0, at: .5 }, { k: "house", x: 550, y: 220, t: 1, at: .8 }, { k: "part", x: 320, y: 230, w: 240, h: 60, t: 2, at: 6 }, { k: "part", x: 320, y: 140, w: 240, h: 60, t: 3, key: true, at: 11 }] },
      { t: "GRE and IPsec", say: "GRE is the glass pipe. It carries everything, also OSPF, but it locks nothing. IPsec is the steel cover. It locks well, but it does not take everything. Together they are good: first the message goes into the pipe, then the pipe goes into the box.", w: ["GRE: carries everything", "IPsec: locks", "Together: both"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: .5 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "Only one line is different", say: "The settings are nearly the same as in Lab 75. Only the list looks different. There it said: lock everything from office one to office two. Now it says: lock the pipe, that is GRE from router to router. What is inside the pipe does not matter.", w: ["Lab 75: permit ip, office to office", "Lab 76: permit gre, router to router"],
        draw: [{ k: "row", x: 110, y: 150, t: 0, at: 6 }, { k: "row", x: 110, y: 250, t: 1, at: 10.5 }] },
      { t: "Our plan", say: "First we read a message in the open pipe. Then we lock the pipe on both sides. After that we throw away the fixed routes, and let OSPF run through the tunnel. At the end we try to read again.", w: ["Read the open pipe", "Lock it", "OSPF through the tunnel", "Read again: nothing"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 5 }, { k: "row", y: 316, t: 3, at: 10 }] }
    ],
    steps: [
      { t: "The tunnel of Lab 49", img: "01-network", hi: [30, 176, 350, 310], show: F, do: ["Open the file of Lab 49 and save it under a new name.", "Switch on securityk9 on Router0 and Router2, as in Lab 75, steps 2 to 4."], why: "Router0 is HQ, Router2 is BRANCH. The GRE tunnel is already there: 172.16.0.1 on one side, 172.16.0.2 on the other." },
      { t: "The pipe is made of glass", img: "02-open", hi: [438, 464, 448, 78], show: F, do: ["Simulation mode. Send a message from PC0 to PC1.", "Click on the letter at Router1, open Inbound PDU Details and scroll down to GRE."], why: "Under GRE stands a complete second message: from 192.168.1.10 to 192.168.2.10. The provider can read all of it.",
        flow: [["PC0", "Router0", "ICMP", "Hello branch!", "req", I], ["Router0", "Router1", "GRE", "Into the pipe.", "req", [A, B, "GRE: " + I[0]]], ["Router1", "Router2", "GRE", "I can read everything.", "req", [A, B, "GRE: " + I[0]]], ["Router2", "PC1", "ICMP", "Out of the pipe.", "req", I]] },
      { t: "The cover at the head office", img: "03-hq", hi: C(123, 270), show: F, do: ["Router0, CLI."], cmd: "enable\nconf t\ncrypto isakmp policy 10\nencryption aes 256\nhash sha\nauthentication pre-share\ngroup 5\nexit\ncrypto isakmp key Lab76-Key address 198.51.100.1\ncrypto ipsec transform-set STRONG esp-aes 256 esp-sha-hmac\naccess-list 110 permit gre host 203.0.113.1 host 198.51.100.1\ncrypto map VPN 10 ipsec-isakmp\nset peer 198.51.100.1\nset transform-set STRONG\nmatch address 110\nexit\nint g0/1\ncrypto map VPN\nend\nwrite", why: "Look at list 110: permit gre, from host to host. So the whole pipe goes into the box, no matter what is in it." },
      { t: "The cover at the branch", img: "04-branch", hi: C(123, 270), show: F, do: ["Router2, the same like in a mirror."], cmd: "enable\nconf t\ncrypto isakmp policy 10\nencryption aes 256\nhash sha\nauthentication pre-share\ngroup 5\nexit\ncrypto isakmp key Lab76-Key address 203.0.113.1\ncrypto ipsec transform-set STRONG esp-aes 256 esp-sha-hmac\naccess-list 110 permit gre host 198.51.100.1 host 203.0.113.1\ncrypto map VPN 10 ipsec-isakmp\nset peer 203.0.113.1\nset transform-set STRONG\nmatch address 110\nexit\nint g0/1\ncrypto map VPN\nend\nwrite", why: "Peer and list are the other way round. Everything else must be the same." },
      { t: "The offices can talk", img: "05-ping", hi: P(264, 285), show: F, do: ["PC0, Command Prompt. Send it three times."], cmd: "ping 192.168.2.10", why: "The first ones are lost while the routers make the key. Then four of four." },
      { t: "OSPF through the tunnel", img: "06-ospf", hi: C(208, 250), show: F, do: ["Take away the fixed route on both routers and start OSPF. The picture shows Router2."], cmd: "Router0:\nconf t\nno ip route 192.168.2.0 255.255.255.0 172.16.0.2\nrouter ospf 1\nnetwork 192.168.1.0 0.0.0.255 area 0\nnetwork 172.16.0.0 0.0.0.255 area 0\nend\nwrite\n\nRouter2:\nconf t\nno ip route 192.168.1.0 255.255.255.0 172.16.0.1\nrouter ospf 1\nnetwork 192.168.2.0 0.0.0.255 area 0\nnetwork 172.16.0.0 0.0.0.255 area 0\nend\nwrite", why: "The network 172.16.0.0 is the tunnel itself. So the two routers find each other through the pipe. The public addresses do not belong in OSPF." },
      { t: "Neighbours over the internet", img: "07-check", hi: C(186, 207), show: F, do: ["Router0, CLI."], cmd: "show ip ospf neighbor\nshow ip route ospf\nshow crypto isakmp sa", why: "FULL over Tunnel0: they are neighbours, although the internet lies in between. And the line with O: Router0 has learned the network of the branch by itself. With the simple VPN of Lab 75 this would not work.",
        flow: [["Router0", "Router1", "ESP", "Inside is a hello from OSPF.", "req", [A, B, "?????"]], ["Router1", "Router2", "ESP", "I only carry it.", "req", [A, B, "?????"]], ["Router2", "Router1", "ESP", "Hello, I have 192.168.2.0.", "rep", [B, A, "?????"]], ["Router1", "Router0", "ESP", "I only carry it.", "rep", [B, A, "?????"]]] },
      { t: "Look at the letter again", img: "08-letter", hi: [130, 180, 110, 70], show: F, do: ["Simulation mode, the same message as in step 2.", "Click on the letter at Router1."], why: "The same place, the same message. Only the cover is new." },
      { t: "Now the pipe is closed", img: "09-closed", hi: [438, 244, 448, 352], show: F, do: ["Open Inbound PDU Details and scroll down.", "Save the file."], why: "PRO 0x32 means ESP. Below it stands ENCRYPTED DATA. There is no GRE any more, and no address of PC0 or PC1. The provider sees only two routers that send each other a box." }
    ],
    fix: [["OSPF finds no neighbour", "Is the network 172.16.0.0 in OSPF on both sides? Does a ping from 172.16.0.1 to 172.16.0.2 work?"], ["The letter still shows GRE", "List 110 does not fit. It must say permit gre host 203.0.113.1 host 198.51.100.1, and the crypto map must be on g0/1."], ["The tunnel flaps up and down", "The way to the other public address must never go through the tunnel itself. Do not put the public networks into OSPF."], ["Big files hang, small pings work", "The extra envelopes need space. On the tunnel set ip mtu 1400 and ip tcp adjust-mss 1360."]],
    quiz: ["A third office comes. It gets a tunnel to HQ, too. What do you have to change in the routing at BRANCH?", "Nothing. OSPF tells BRANCH the new network by itself. This is the great advantage over fixed routes and over the simple VPN of Lab 75."],
    test: [
      { q: "What can GRE do?", o: ["Carry everything, but lock nothing", "Lock everything", "Only pings"], a: 0, w: "It is the glass pipe." },
      { q: "Why does OSPF not run through the simple VPN of Lab 75?", o: ["It is too slow", "It uses multicast, and the box takes only normal messages", "It has no password"], a: 1, w: "In the GRE pipe it is packed like a normal message." },
      { q: "What does list 110 say in this lab?", o: ["permit gre from router to router", "permit ip from office to office", "deny all"], a: 0, w: "The whole pipe goes into the box." },
      { q: "What is packed first?", o: ["GRE, then IPsec around it", "IPsec, then GRE around it", "Both at once"], a: 0, w: "That is why it is called GRE over IPsec." },
      { q: "What does the provider see at the end?", o: ["PC0 and PC1", "Only the two routers and encrypted data", "The OSPF messages"], a: 1, w: "Everything else is in the box." }
    ],
    ask: [
      ["Why do you combine GRE with IPsec?", "GRE can carry multicast, broadcast and other protocols, but it gives no protection. IPsec protects, but the classic crypto map takes only unicast IP. Together you get both."],
      ["Which IPsec mode fits for GRE over IPsec?", "Transport mode, because GRE has already added a new IP header with the same addresses. This saves 20 bytes per packet. Tunnel mode works too."],
      ["What is the difference between a crypto map and tunnel protection?", "A crypto map hangs on the outside port and needs an access list. With tunnel protection you put an IPsec profile directly on the tunnel interface. That is shorter and has no list to go wrong."],
      ["What is recursive routing?", "The router learns the way to the tunnel destination through the tunnel itself. Then the tunnel goes down, the route disappears, it comes up again, and so on. The destination must be reachable outside the tunnel."],
      ["What is DMVPN?", "A technique with multipoint GRE, NHRP and IPsec. Many branches connect to a hub with one tunnel interface, and they can build direct tunnels to each other when they need them."],
      ["Why do you lower the MTU on the tunnel?", "GRE and IPsec add headers. If the packet becomes bigger than 1500 bytes, it is cut into pieces or thrown away. A smaller MTU and MSS avoid this."]
    ],
    hi: {
      title: "GRE over IPsec", goal: "पूरी सुरंग पर ताला लगाएँ, ताकि दोनों ऑफ़िस अपने रास्ते भी चुपचाप बता सकें।",
      example: "एक पाइप सब कुछ ले जाता है, पर वह काँच का है। इसलिए उस पर लोहे का ढक्कन चढ़ाते हैं।", need: "GRE सुरंग वाला Lab 49 का नेटवर्क",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पिछले lab में हमने दो ऑफ़िस के बीच के संदेशों पर ताला लगाया। सामान्य संदेशों के लिए यह अच्छा है। पर OSPF जैसा routing protocol, multicast से एक साथ सबसे बात करता है। सादा IPsec बक्सा सिर्फ़ एक पते से एक पते वाले संदेश लेता है। इसलिए OSPF पार नहीं जाता।", w: ["IPsec: सामान्य संदेश", "OSPF: सबसे बात", "इसमें नहीं आता"] },
        { t: "पाइप और ढक्कन", say: "दो घरों के बीच एक पाइप सोचिए। उससे आप सब कुछ भेज सकते हैं: चिट्ठी, पानी, आवाज़ भी। पर पाइप काँच का है, और सड़क पर हर कोई अंदर देखता है। इसलिए आप उस पर लोहे का ढक्कन चढ़ाते हैं। अब भी सब पार जाता है, और किसी को दिखता नहीं।", w: ["घर 1", "घर 2", "काँच का पाइप", "लोहे का ढक्कन"] },
        { t: "GRE और IPsec", say: "GRE काँच का पाइप है। वह सब कुछ ले जाता है, OSPF भी, पर ताला नहीं लगाता। IPsec लोहे का ढक्कन है। वह अच्छा ताला लगाता है, पर सब कुछ नहीं लेता। दोनों साथ अच्छे हैं: पहले संदेश पाइप में जाता है, फिर पाइप बक्से में।", w: ["GRE: सब ले जाता है", "IPsec: ताला लगाता है", "साथ में: दोनों"] },
        { t: "सिर्फ़ एक पंक्ति अलग है", say: "Settings लगभग Lab 75 जैसी हैं। सिर्फ़ सूची अलग है। वहाँ लिखा था: ऑफ़िस एक से ऑफ़िस दो तक सब पर ताला लगाओ। अब लिखा है: पाइप पर ताला लगाओ, यानी router से router तक का GRE। पाइप के अंदर क्या है, इससे फ़र्क़ नहीं पड़ता।", w: ["Lab 75: permit ip, ऑफ़िस से ऑफ़िस", "Lab 76: permit gre, router से router"] },
        { t: "हमारी योजना", say: "पहले हम खुले पाइप में एक संदेश पढ़ते हैं। फिर दोनों तरफ़ से पाइप पर ताला लगाते हैं। उसके बाद पक्के रास्ते हटाते हैं, और OSPF को सुरंग से चलाते हैं। आख़िर में फिर पढ़ने की कोशिश करते हैं।", w: ["खुला पाइप पढ़ें", "ताला लगाएँ", "सुरंग से OSPF", "फिर पढ़ें: कुछ नहीं"] }
      ],
      steps: [
        { t: "Lab 49 की सुरंग", do: ["Lab 49 की फ़ाइल खोलें और नए नाम से सेव करें।", "Router0 और Router2 पर securityk9 चालू करें, जैसे Lab 75 के क़दम 2 से 4 में।"], why: "Router0 मुख्य ऑफ़िस HQ है, Router2 शाखा BRANCH। GRE सुरंग पहले से है: एक तरफ़ 172.16.0.1, दूसरी तरफ़ 172.16.0.2।" },
        { t: "पाइप काँच का है", do: ["Simulation mode। PC0 से PC1 को संदेश भेजें।", "Router1 पर चिट्ठी पर क्लिक करें, Inbound PDU Details खोलें और नीचे GRE तक जाएँ।"], why: "GRE के नीचे पूरा दूसरा संदेश है: 192.168.1.10 से 192.168.2.10। Internet कंपनी सब पढ़ सकती है।", say: ["नमस्ते शाखा!", "पाइप के अंदर।", "मैं सब पढ़ सकता हूँ।", "पाइप से बाहर।"] },
        { t: "मुख्य ऑफ़िस में ढक्कन", do: ["Router0, CLI।"], why: "सूची 110 देखें: permit gre, host से host तक। यानी पूरा पाइप बक्से में जाता है, अंदर चाहे जो हो।" },
        { t: "शाखा में ढक्कन", do: ["Router2, वही सब आईने की तरह।"], why: "Peer और सूची उलटी हैं। बाक़ी सब एक जैसा होना चाहिए।" },
        { t: "दोनों ऑफ़िस बात करते हैं", do: ["PC0, Command Prompt। तीन बार भेजें।"], why: "Router जब चाबी बनाते हैं, तब पहले वाले खो जाते हैं। फिर चार में से चार।" },
        { t: "सुरंग से OSPF", do: ["दोनों router पर पक्का रास्ता हटाएँ और OSPF चालू करें। तस्वीर में Router2 है।"], why: "172.16.0.0 नेटवर्क सुरंग ख़ुद है। इसलिए दोनों router पाइप से एक-दूसरे को ढूँढ लेते हैं। Public पते OSPF में नहीं डालते।" },
        { t: "Internet के पार पड़ोसी", do: ["Router0, CLI।"], why: "Tunnel0 पर FULL: वे पड़ोसी हैं, जबकि बीच में internet है। और O वाली पंक्ति: Router0 ने शाखा का नेटवर्क ख़ुद सीखा। Lab 75 के सादे VPN से यह नहीं होता।", say: ["अंदर OSPF का नमस्ते है।", "मैं सिर्फ़ ले जाता हूँ।", "नमस्ते, मेरे पास 192.168.2.0 है।", "मैं सिर्फ़ ले जाता हूँ।"] },
        { t: "चिट्ठी फिर देखें", do: ["Simulation mode, क़दम 2 वाला ही संदेश।", "Router1 पर चिट्ठी पर क्लिक करें।"], why: "वही जगह, वही संदेश। सिर्फ़ ढक्कन नया है।" },
        { t: "अब पाइप बंद है", do: ["Inbound PDU Details खोलें और नीचे जाएँ।", "फ़ाइल सेव करें।"], why: "PRO 0x32 का मतलब ESP है। नीचे ENCRYPTED DATA लिखा है। अब GRE नहीं दिखता, और PC0 या PC1 का पता भी नहीं। Internet कंपनी बस दो router देखती है जो एक-दूसरे को बक्सा भेजते हैं।" }
      ],
      fix: [["OSPF को पड़ोसी नहीं मिलता", "क्या 172.16.0.0 नेटवर्क दोनों तरफ़ OSPF में है? क्या 172.16.0.1 से 172.16.0.2 का ping चलता है?"], ["चिट्ठी में अब भी GRE दिखता है", "सूची 110 सही नहीं। उसमें permit gre host 203.0.113.1 host 198.51.100.1 होना चाहिए, और crypto map g0/1 पर।"], ["सुरंग बार-बार बनती और टूटती है", "दूसरे public पते का रास्ता कभी सुरंग से ही नहीं जाना चाहिए। Public नेटवर्क OSPF में न डालें।"], ["बड़ी फ़ाइलें अटकती हैं, छोटे ping चलते हैं", "अतिरिक्त लिफ़ाफ़ों को जगह चाहिए। सुरंग पर ip mtu 1400 और ip tcp adjust-mss 1360 लगाएँ।"]],
      quiz: ["तीसरा ऑफ़िस आता है। उसे भी HQ तक सुरंग मिलती है। BRANCH की routing में क्या बदलना होगा?", "कुछ नहीं। OSPF ख़ुद BRANCH को नया नेटवर्क बता देता है। पक्के रास्तों और Lab 75 के सादे VPN से यही बड़ा फ़ायदा है।"],
      test: [
        { q: "GRE क्या कर सकता है?", o: ["सब ले जाता है, पर ताला नहीं लगाता", "सब पर ताला लगाता है", "सिर्फ़ ping"], w: "वह काँच का पाइप है।" },
        { q: "OSPF Lab 75 के सादे VPN से क्यों नहीं चलता?", o: ["वह बहुत धीमा है", "वह multicast है, और बक्सा सिर्फ़ सामान्य संदेश लेता है", "उसके पास पासवर्ड नहीं"], w: "GRE पाइप में वह सामान्य संदेश की तरह पैक होता है।" },
        { q: "इस lab में सूची 110 क्या कहती है?", o: ["permit gre, router से router", "permit ip, ऑफ़िस से ऑफ़िस", "सब मना"], w: "पूरा पाइप बक्से में जाता है।" },
        { q: "पहले क्या पैक होता है?", o: ["GRE, फिर उस पर IPsec", "IPsec, फिर उस पर GRE", "दोनों साथ"], w: "इसीलिए नाम GRE over IPsec है।" },
        { q: "आख़िर में internet कंपनी क्या देखती है?", o: ["PC0 और PC1", "सिर्फ़ दो router और बंद data", "OSPF के संदेश"], w: "बाक़ी सब बक्से में है।" }
      ],
      ask: [
        ["GRE और IPsec को साथ क्यों लेते हैं?", "GRE multicast, broadcast और दूसरे protocol ले जा सकता है, पर सुरक्षा नहीं देता। IPsec सुरक्षा देता है, पर पुराना crypto map सिर्फ़ unicast IP लेता है। साथ में दोनों मिलते हैं।"],
        ["GRE over IPsec के लिए कौन-सा mode ठीक है?", "Transport mode, क्योंकि GRE पहले ही उन्हीं पतों वाला नया IP header लगा चुका है। इससे हर packet में 20 byte बचते हैं। Tunnel mode भी चलता है।"],
        ["Crypto map और tunnel protection में क्या फ़र्क़ है?", "Crypto map बाहर वाले पोर्ट पर लगता है और उसे access list चाहिए। Tunnel protection में IPsec profile सीधे tunnel interface पर लगता है। यह छोटा है और ग़लत होने वाली सूची ही नहीं है।"],
        ["Recursive routing क्या है?", "Router सुरंग के अंत का रास्ता उसी सुरंग से सीख लेता है। तब सुरंग गिरती है, रास्ता चला जाता है, सुरंग फिर बनती है, और यही चलता रहता है। अंत का पता सुरंग के बाहर से मिलना चाहिए।"],
        ["DMVPN क्या है?", "Multipoint GRE, NHRP और IPsec से बनी तकनीक। बहुत-सी शाखाएँ hub के एक ही tunnel interface से जुड़ती हैं, और ज़रूरत पड़ने पर आपस में सीधी सुरंग बना लेती हैं।"],
        ["सुरंग पर MTU कम क्यों करते हैं?", "GRE और IPsec अपने header जोड़ते हैं। Packet 1500 byte से बड़ा हो जाए, तो उसके टुकड़े होते हैं या वह फेंका जाता है। छोटा MTU और MSS इससे बचाते हैं।"]
      ]
    },
    bn: {
      title: "GRE over IPsec", goal: "পুরো সুড়ঙ্গে তালা দিন, যাতে দুই অফিস নিজেদের পথও গোপনে জানাতে পারে।",
      example: "একটি পাইপ সবকিছু বয়ে নেয়, কিন্তু সেটি কাচের। তাই তার উপর লোহার ঢাকনা দিই।", need: "GRE সুড়ঙ্গ সহ Lab 49-এর নেটওয়ার্ক",
      idea: [
        { t: "এটি কেন দরকার?", say: "আগের lab-এ আমরা দুই অফিসের মাঝের বার্তায় তালা দিয়েছি। সাধারণ বার্তার জন্য এটি ভালো। কিন্তু OSPF-এর মতো routing protocol, multicast দিয়ে একসঙ্গে সবার সঙ্গে কথা বলে। সাদামাটা IPsec বাক্স শুধু এক ঠিকানা থেকে এক ঠিকানার বার্তা নেয়। তাই OSPF পার হয় না।", w: ["IPsec: সাধারণ বার্তা", "OSPF: সবার সঙ্গে কথা", "এতে ঢোকে না"] },
        { t: "পাইপ আর ঢাকনা", say: "দুটি বাড়ির মাঝে একটি পাইপের কথা ভাবুন। তা দিয়ে সবকিছু পাঠানো যায়: চিঠি, জল, এমনকি গলার আওয়াজও। কিন্তু পাইপটি কাচের, আর রাস্তার সবাই ভেতরে দেখে। তাই আপনি তার উপর লোহার ঢাকনা দেন। এখনও সব পার হয়, আর কেউ দেখে না।", w: ["বাড়ি 1", "বাড়ি 2", "কাচের পাইপ", "লোহার ঢাকনা"] },
        { t: "GRE আর IPsec", say: "GRE হলো কাচের পাইপ। এটি সব বয়ে নেয়, OSPF-ও, কিন্তু তালা দেয় না। IPsec হলো লোহার ঢাকনা। এটি ভালো তালা দেয়, কিন্তু সবকিছু নেয় না। একসঙ্গে দুটি ভালো: আগে বার্তা যায় পাইপে, তারপর পাইপ যায় বাক্সে।", w: ["GRE: সব বয়ে নেয়", "IPsec: তালা দেয়", "একসঙ্গে: দুটোই"] },
        { t: "শুধু একটি লাইন আলাদা", say: "Settings প্রায় Lab 75-এর মতোই। শুধু তালিকাটি আলাদা। সেখানে লেখা ছিল: এক নম্বর অফিস থেকে দুই নম্বরে সবকিছুতে তালা দাও। এখন লেখা: পাইপে তালা দাও, মানে router থেকে router-এর GRE। পাইপের ভেতরে কী আছে তাতে কিছু যায় আসে না।", w: ["Lab 75: permit ip, অফিস থেকে অফিস", "Lab 76: permit gre, router থেকে router"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে খোলা পাইপে একটি বার্তা পড়ি। তারপর দুই দিক থেকে পাইপে তালা দিই। এরপর স্থায়ী পথগুলি সরাই, আর OSPF-কে সুড়ঙ্গ দিয়ে চালাই। শেষে আবার পড়ার চেষ্টা করি।", w: ["খোলা পাইপ পড়ুন", "তালা দিন", "সুড়ঙ্গ দিয়ে OSPF", "আবার পড়ুন: কিছু নেই"] }
      ],
      steps: [
        { t: "Lab 49-এর সুড়ঙ্গ", do: ["Lab 49-এর ফাইল খুলে নতুন নামে সেভ করুন।", "Router0 আর Router2-তে securityk9 চালু করুন, Lab 75-এর ধাপ 2 থেকে 4-এর মতো।"], why: "Router0 প্রধান অফিস HQ, Router2 শাখা BRANCH। GRE সুড়ঙ্গ আগেই আছে: এক দিকে 172.16.0.1, অন্য দিকে 172.16.0.2।" },
        { t: "পাইপটি কাচের", do: ["Simulation mode। PC0 থেকে PC1-এ বার্তা পাঠান।", "Router1-এ চিঠিতে ক্লিক করুন, Inbound PDU Details খুলে নিচে GRE পর্যন্ত যান।"], why: "GRE-র নিচে পুরো একটি দ্বিতীয় বার্তা: 192.168.1.10 থেকে 192.168.2.10। Internet কোম্পানি সব পড়তে পারে।", say: ["নমস্কার শাখা!", "পাইপের ভেতরে।", "আমি সব পড়তে পারি।", "পাইপ থেকে বাইরে।"] },
        { t: "প্রধান অফিসে ঢাকনা", do: ["Router0, CLI।"], why: "তালিকা 110 দেখুন: permit gre, host থেকে host। তাই পুরো পাইপ বাক্সে যায়, ভেতরে যা-ই থাকুক।" },
        { t: "শাখায় ঢাকনা", do: ["Router2, একই সব, আয়নার মতো।"], why: "Peer আর তালিকা উল্টো। বাকি সব এক হতে হবে।" },
        { t: "দুই অফিস কথা বলে", do: ["PC0, Command Prompt। তিনবার পাঠান।"], why: "Router-রা চাবি বানানোর সময় প্রথমগুলি হারায়। তারপর চারটির চারটিই।" },
        { t: "সুড়ঙ্গ দিয়ে OSPF", do: ["দুই router-এ স্থায়ী পথ সরিয়ে OSPF চালু করুন। ছবিতে Router2।"], why: "172.16.0.0 নেটওয়ার্কটি সুড়ঙ্গ নিজেই। তাই দুই router পাইপ দিয়ে একে অন্যকে খুঁজে পায়। Public ঠিকানা OSPF-এ দেওয়া হয় না।" },
        { t: "Internet পেরিয়ে প্রতিবেশী", do: ["Router0, CLI।"], why: "Tunnel0-তে FULL: তারা প্রতিবেশী, যদিও মাঝে internet। আর O সহ লাইনটি: Router0 শাখার নেটওয়ার্ক নিজেই শিখেছে। Lab 75-এর সাদামাটা VPN-এ এটি হতো না।", say: ["ভেতরে OSPF-এর নমস্কার আছে।", "আমি শুধু বয়ে নিই।", "নমস্কার, আমার কাছে 192.168.2.0 আছে।", "আমি শুধু বয়ে নিই।"] },
        { t: "চিঠিটি আবার দেখুন", do: ["Simulation mode, ধাপ 2-এর একই বার্তা।", "Router1-এ চিঠিতে ক্লিক করুন।"], why: "একই জায়গা, একই বার্তা। শুধু ঢাকনাটি নতুন।" },
        { t: "এবার পাইপ বন্ধ", do: ["Inbound PDU Details খুলে নিচে যান।", "ফাইল সেভ করুন।"], why: "PRO 0x32 মানে ESP। নিচে লেখা ENCRYPTED DATA। আর GRE দেখা যায় না, PC0 বা PC1-এর ঠিকানাও নয়। Internet কোম্পানি শুধু দুটি router দেখে যারা একে অন্যকে বাক্স পাঠায়।" }
      ],
      fix: [["OSPF প্রতিবেশী খুঁজে পায় না", "172.16.0.0 নেটওয়ার্ক কি দুই দিকেই OSPF-এ আছে? 172.16.0.1 থেকে 172.16.0.2-তে ping চলে?"], ["চিঠিতে এখনও GRE দেখা যায়", "তালিকা 110 ঠিক নেই। তাতে permit gre host 203.0.113.1 host 198.51.100.1 থাকতে হবে, আর crypto map থাকবে g0/1-এ।"], ["সুড়ঙ্গ বারবার হয় আর ভাঙে", "অন্য public ঠিকানার পথ কখনও সুড়ঙ্গ দিয়েই যাওয়া চলবে না। Public নেটওয়ার্ক OSPF-এ দেবেন না।"], ["বড় ফাইল আটকায়, ছোট ping চলে", "বাড়তি খামগুলির জায়গা লাগে। সুড়ঙ্গে ip mtu 1400 আর ip tcp adjust-mss 1360 দিন।"]],
      quiz: ["তৃতীয় অফিস এল। সেও HQ পর্যন্ত সুড়ঙ্গ পেল। BRANCH-এর routing-এ কী বদলাতে হবে?", "কিছুই না। OSPF নিজেই BRANCH-কে নতুন নেটওয়ার্ক জানিয়ে দেয়। স্থায়ী পথ আর Lab 75-এর সাদামাটা VPN-এর তুলনায় এটিই বড় সুবিধা।"],
      test: [
        { q: "GRE কী পারে?", o: ["সব বয়ে নিতে, কিন্তু তালা দেয় না", "সবকিছুতে তালা দিতে", "শুধু ping"], w: "এটি কাচের পাইপ।" },
        { q: "OSPF Lab 75-এর সাদামাটা VPN দিয়ে চলে না কেন?", o: ["এটি খুব ধীর", "এটি multicast, আর বাক্স শুধু সাধারণ বার্তা নেয়", "এর পাসওয়ার্ড নেই"], w: "GRE পাইপে এটি সাধারণ বার্তার মতো মোড়া হয়।" },
        { q: "এই lab-এ তালিকা 110 কী বলে?", o: ["permit gre, router থেকে router", "permit ip, অফিস থেকে অফিস", "সব মানা"], w: "পুরো পাইপ বাক্সে যায়।" },
        { q: "আগে কী মোড়া হয়?", o: ["GRE, তারপর তার উপর IPsec", "IPsec, তারপর তার উপর GRE", "দুটি একসঙ্গে"], w: "তাই এর নাম GRE over IPsec।" },
        { q: "শেষে internet কোম্পানি কী দেখে?", o: ["PC0 আর PC1", "শুধু দুটি router আর তালাবন্ধ data", "OSPF-এর বার্তা"], w: "বাকি সব বাক্সে।" }
      ],
      ask: [
        ["GRE আর IPsec একসঙ্গে নেওয়া হয় কেন?", "GRE multicast, broadcast আর অন্য protocol বইতে পারে, কিন্তু সুরক্ষা দেয় না। IPsec সুরক্ষা দেয়, কিন্তু পুরোনো crypto map শুধু unicast IP নেয়। একসঙ্গে দুটোই পাওয়া যায়।"],
        ["GRE over IPsec-এর জন্য কোন mode মানায়?", "Transport mode, কারণ GRE আগেই একই ঠিকানা সহ নতুন IP header লাগিয়েছে। এতে প্রতি packet-এ 20 byte বাঁচে। Tunnel mode-ও চলে।"],
        ["Crypto map আর tunnel protection-এর তফাত কী?", "Crypto map বাইরের পোর্টে লাগে আর তার access list লাগে। Tunnel protection-এ IPsec profile সরাসরি tunnel interface-এ লাগে। এটি ছোট, আর ভুল হওয়ার মতো তালিকাই নেই।"],
        ["Recursive routing কী?", "Router সুড়ঙ্গের শেষ প্রান্তের পথ ওই সুড়ঙ্গ দিয়েই শেখে। তখন সুড়ঙ্গ ভাঙে, পথ চলে যায়, সুড়ঙ্গ আবার হয়, আর এভাবেই চলতে থাকে। শেষ প্রান্তের পথ সুড়ঙ্গের বাইরে দিয়ে থাকতে হবে।"],
        ["DMVPN কী?", "Multipoint GRE, NHRP আর IPsec দিয়ে তৈরি কৌশল। অনেক শাখা hub-এর একটি tunnel interface-এ যুক্ত হয়, আর দরকার হলে নিজেদের মধ্যে সরাসরি সুড়ঙ্গ বানায়।"],
        ["সুড়ঙ্গে MTU কমানো হয় কেন?", "GRE আর IPsec নিজের header যোগ করে। Packet 1500 byte-এর বেশি হলে টুকরো হয় বা ফেলে দেওয়া হয়। ছোট MTU আর MSS এটি এড়ায়।"]
      ]
    }
  };
}
