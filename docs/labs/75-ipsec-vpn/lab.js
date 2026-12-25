{
  const F = ["PC0", "Router0", "Router1", "Router2", "PC1", "link", "PC0.ip", "Router0.ip", "Router2.ip", "PC1.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  const A = "203.0.113.1", B = "198.51.100.1", I = ["192.168.1.10", "192.168.2.10"], J = [I[1], I[0]];
  window.LAB = {
    title: "Site-to-site IPsec VPN",
    goal: "Connect two offices over the internet, so that nobody on the way can read anything.",
    example: "Two shops send their letters in a locked box. The postman carries the box, but has no key.",
    need: "The network of Lab 49: three 2911 routers and two PCs",
    file: "75-ipsec-vpn.pkt", audio: true, z: .74,
    nodes: { PC0: { x: 60, y: 175, ip: "192.168.1.10" }, Router0: { x: 200, y: 175, kind: "router", ip: A }, Router1: { x: 350, y: 110, kind: "router" }, Router2: { x: 500, y: 175, kind: "router", ip: B }, PC1: { x: 640, y: 175, ip: "192.168.2.10" } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "Router2"], ["Router2", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "A company has two offices in two cities. Both are on the internet. But everything that goes over the internet passes through the machines of other people. In Lab 49 we built a tunnel, and in the middle we could still read who writes to whom. A tunnel alone is not a secret.", w: ["Two offices", "Internet in between", "Others can read it"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: .5 }, { k: "row", x: 110, y: 200, t: 1, at: 3 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 12 }] },
      { t: "The locked box", say: "Think of two shops that send letters to each other. They put all letters into a strong box and lock it. Only the two shops have the key. The postman sees two things: the box goes from shop one to shop two. Who writes to whom, and what is in it, stays hidden.", w: ["Shop 1", "Shop 2"],
        draw: [{ k: "house", x: 110, y: 210, t: 0, at: .5 }, { k: "house", x: 530, y: 210, t: 1, at: .8 }, { k: "go", icon: "letter", x: 190, y: 220, x2: 450, y2: 220, at: 10 }] },
      { t: "IPsec", say: "In a network the box is called IPsec. The router of the first office locks the whole message, with the inside addresses too, and writes only the two public addresses on the outside. The router of the second office opens it. The PCs notice nothing.", w: ["Office 1", "Office 2", "ESP: locked"],
        draw: [{ k: "router", x: 110, y: 210, t: 0, at: 3 }, { k: "router", x: 530, y: 210, t: 1, at: 11 }, { k: "part", x: 320, y: 130, w: 200, h: 70, t: 2, key: true, at: 5 }, { k: "go", icon: "letter", x: 170, y: 215, x2: 470, y2: 215, at: 7 }] },
      { t: "Two steps", say: "First the two routers talk about the lock. They check that both know the same password, and make a fresh key. This talk is called ISAKMP. Only then the real messages go through, locked with this key. That is why the very first pings get lost: the routers are still talking.", w: ["1. ISAKMP: who are you?", "2. ESP: locked messages", "First pings get lost"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 9 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 13 }] },
      { t: "Our plan", say: "The routers need the security part of their software, so we switch it on first. Then both sides get the same settings, like in a mirror. We test with a ping, and at the end we stand in the middle of the internet and try to read a message.", w: ["Switch on the security part", "Both sides the same", "Ping", "Try to read it"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 5 }, { k: "row", y: 239, t: 2, at: 8 }, { k: "row", y: 316, t: 3, no: true, at: 11 }] }
    ],
    steps: [
      { t: "Two offices and the internet", img: "01-network", hi: [30, 176, 350, 310], show: F, do: ["Open the file of Lab 49 and save it under a new name."], why: "Router0 is the head office HQ, Router2 is the BRANCH. Router1 in the middle is the internet provider. It knows nothing about our inside networks." },
      { t: "Switch on the security part", img: "02-licence", hi: [418, 610, 654, 22], show: F, do: ["Router0, CLI. A long text comes, at the end a question."], cmd: "enable\nconf t\nlicense boot module c2900 technology-package securityk9", why: "A 2911 can do IPsec, but this part is asleep at first. The text is the licence text of Cisco. On a real router read it, because the test time ends after 60 days." },
      { t: "Say yes and start again", img: "03-yes", hi: C(214, 309), show: F, do: ["Type yes, save, and restart the router. Press Enter at the last question."], cmd: "yes\nend\nwrite\nreload", why: "The new part is loaded only at the start. Do not forget write, otherwise the change is gone after the restart." },
      { t: "Is it awake?", img: "04-active", hi: C(298, 305), show: F, do: ["Wait until the router is back, then look.", "Do steps 2 to 4 also on Router2."], cmd: "enable\nshow version | include sec", why: "The line security shows securityk9, now and also after the next start. Router1 does not need it. It only carries the box." },
      { t: "The head office", img: "05-hq", hi: C(81, 242), show: F, do: ["Router0. First take away the old tunnel of Lab 49, then make the lock."], cmd: "conf t\nno ip route 192.168.2.0 255.255.255.0 172.16.0.2\nno interface tunnel 0\ncrypto isakmp policy 10\nencryption aes 256\nhash sha\nauthentication pre-share\ngroup 5\nexit\ncrypto isakmp key Lab75-Key address 198.51.100.1\ncrypto ipsec transform-set STRONG esp-aes 256 esp-sha-hmac\naccess-list 110 permit ip 192.168.1.0 0.0.0.255 192.168.2.0 0.0.0.255\ncrypto map VPN 10 ipsec-isakmp\nset peer 198.51.100.1\nset transform-set STRONG\nmatch address 110\nexit\nint g0/1\ncrypto map VPN\nend\nwrite", why: "The policy says how the two routers get to know each other. The key is the common password. The transform-set is the kind of lock. List 110 says which messages go into the box. The crypto map puts all this together and hangs it on the outside port." },
      { t: "The branch, like a mirror", img: "06-branch", hi: C(81, 242), show: F, do: ["Router2. The same, but the other address and the list the other way round."], cmd: "conf t\nno ip route 192.168.1.0 255.255.255.0 172.16.0.1\nno interface tunnel 0\ncrypto isakmp policy 10\nencryption aes 256\nhash sha\nauthentication pre-share\ngroup 5\nexit\ncrypto isakmp key Lab75-Key address 203.0.113.1\ncrypto ipsec transform-set STRONG esp-aes 256 esp-sha-hmac\naccess-list 110 permit ip 192.168.2.0 0.0.0.255 192.168.1.0 0.0.0.255\ncrypto map VPN 10 ipsec-isakmp\nset peer 203.0.113.1\nset transform-set STRONG\nmatch address 110\nexit\nint g0/1\ncrypto map VPN\nend\nwrite", why: "Key, policy and transform-set must be the same on both sides, letter by letter. Peer is always the address of the other side." },
      { t: "The first ping gets lost", img: "07-first", hi: P(111, 132), show: F, do: ["PC0, Command Prompt. Send it twice."], cmd: "ping 192.168.2.10", why: "This is normal. The first message wakes the routers. While they talk about the key, the pings fall away.",
        flow: [["PC0", "Router0", "ICMP", "To the branch, please.", "req", I], ["Router0", "Router1", "ISAKMP", "Hello, I want to make a tunnel.", "req", [A, B]], ["Router1", "Router2", "ISAKMP", "A letter for you.", "req", [A, B]], ["Router2", "Router1", "ISAKMP", "I know the password too.", "rep", [B, A]], ["Router1", "Router0", "ISAKMP", "Good. Here is our new key.", "rep", [B, A]]] },
      { t: "Is the tunnel there?", img: "08-check", hi: C(222, 228), show: F, do: ["Router0, CLI."], cmd: "show crypto isakmp sa\nshow crypto ipsec sa", why: "At the top stands QM_IDLE. That means: the talk is finished, the tunnel is ready. In the box: 3 messages were locked, 2 were opened. If these numbers grow, the VPN works." },
      { t: "Now it runs", img: "09-ping", hi: P(264, 285), show: F, do: ["PC0, ping again."], cmd: "ping 192.168.2.10", why: "Four answers. TTL 126 means only two routers on the way. The provider in the middle does not count, because the message was in the box there.",
        flow: [["PC0", "Router0", "ICMP", "Hello branch!", "req", I], ["Router0", "Router1", "ESP", "I lock it into the box.", "req", [A, B, "?????"]], ["Router1", "Router2", "ESP", "I only carry it.", "req", [A, B, "?????"]], ["Router2", "PC1", "ICMP", "Box open. This is for you.", "req", I], ["PC1", "Router2", "ICMP", "Hello head office!", "rep", J], ["Router2", "Router1", "ESP", "Locked again.", "rep", [B, A, "?????"]], ["Router1", "Router0", "ESP", "I only carry it.", "rep", [B, A, "?????"]], ["Router0", "PC0", "ICMP", "Your answer.", "rep", J]] },
      { t: "Stand in the middle of the internet", img: "10-envelope", hi: [130, 180, 110, 70], show: F, do: ["Simulation mode. Send one message from PC0 to PC1.", "Stop when the letter is at Router1, and click on it."], why: "Router1 belongs to the provider. We now look with the provider's eyes." },
      { t: "Only the two offices", img: "11-outside", hi: [412, 262, 542, 46], show: F, do: ["Look at Layer 3."], why: "203.0.113.1 to 198.51.100.1. The addresses of PC0 and PC1 are not there. In Lab 49 the provider could still read them." },
      { t: "The rest is locked", img: "12-esp", hi: [438, 386, 448, 120], show: F, do: ["Open Inbound PDU Details.", "Save the file."], why: "PRO 0x32 is the number 50, that is ESP, the locked box. Below it comes the ESP header with the number of the tunnel. The provider cannot read more." }
    ],
    fix: [["The command crypto isakmp is not known", "The security part is asleep. Do steps 2 to 4, with write and reload."], ["show crypto isakmp sa is empty", "The tunnel starts only when a message fits list 110. Send a ping from PC0 to PC1 first."], ["The tunnel does not come up", "Compare both sides: the same key, the same policy, the same transform-set. Set peer must be the address of the other side."], ["encaps grows, but decaps stays 0", "The other side does not answer through the tunnel. Usually list 110 there is not the mirror image."]],
    quiz: ["PC0 opens a website on the internet. Does this message also go into the box?", "No. List 110 fits only messages from 192.168.1.0 to 192.168.2.0. Everything else goes out normally. This is called split tunnelling. The website protects itself with HTTPS."],
    test: [
      { q: "What does the provider see of an IPsec message?", o: ["Everything", "Only the two public addresses", "The password"], a: 1, w: "The rest is in the locked box." },
      { q: "What is the pre-shared key?", o: ["A password that both routers know", "The address of the PC", "A cable"], a: 0, w: "With it they recognise each other." },
      { q: "What does list 110 say here?", o: ["Which messages go into the tunnel", "Who may log in", "Which port is off"], a: 0, w: "On the other side it stands the other way round." },
      { q: "Why do the first pings get lost?", o: ["The cable is broken", "The routers are still making the key", "The PC is too slow"], a: 1, w: "After that it runs without loss." },
      { q: "What does QM_IDLE mean?", o: ["An error", "The tunnel talk is finished, all is ready", "The router sleeps"], a: 1, w: "This is what you want to see." }
    ],
    ask: [
      ["What are the two phases of IKE version 1?", "Phase 1 builds a protected management channel: the peers authenticate each other and agree on a key. Phase 2 negotiates the IPsec security associations that carry the data."],
      ["What is the difference between AH and ESP?", "AH only protects against changes and proves the sender, it does not encrypt, and it breaks with NAT. ESP encrypts and can also prove that nothing was changed. In practice ESP is used."],
      ["What is the difference between tunnel mode and transport mode?", "Tunnel mode packs the whole IP packet into a new one, for two networks. Transport mode protects only the content and keeps the old IP header, for example for two hosts or for GRE."],
      ["What must be the same on both sides?", "In phase 1: encryption, hash, authentication and DH group, plus the key. In phase 2 the transform set. The crypto access lists must be mirror images."],
      ["What does Diffie-Hellman do?", "It lets both sides calculate the same secret key, although they exchange only public values. Today you take group 14 or higher. In Packet Tracer we use group 5, a real network should not."],
      ["What do you use instead of crypto maps today?", "Mostly route-based VPNs with a virtual tunnel interface and IKEv2. They are easier to read, work with routing protocols, and need no crypto access list."]
    ],
    hi: {
      title: "Site-to-site IPsec VPN", goal: "दो ऑफ़िस internet से ऐसे जोड़ें कि रास्ते में कोई कुछ न पढ़ सके।",
      example: "दो दुकानें अपनी चिट्ठियाँ ताले वाले बक्से में भेजती हैं। डाकिया बक्सा ले जाता है, पर उसके पास चाबी नहीं है।", need: "Lab 49 का नेटवर्क: तीन 2911 router और दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी के दो शहरों में दो ऑफ़िस हैं। दोनों internet पर हैं। पर internet से जाने वाली हर चीज़ दूसरों की मशीनों से गुज़रती है। Lab 49 में हमने सुरंग बनाई थी, फिर भी बीच में पढ़ा जा सकता था कि कौन किसको लिख रहा है। अकेली सुरंग कोई राज़ नहीं रखती।", w: ["दो ऑफ़िस", "बीच में internet", "दूसरे पढ़ सकते हैं"] },
        { t: "ताले वाला बक्सा", say: "दो दुकानें सोचिए जो एक-दूसरे को चिट्ठी भेजती हैं। वे सब चिट्ठियाँ मज़बूत बक्से में रखकर ताला लगाती हैं। चाबी सिर्फ़ दोनों दुकानों के पास है। डाकिया बस इतना देखता है: बक्सा दुकान एक से दुकान दो जा रहा है। कौन किसको लिखता है और अंदर क्या है, यह छिपा रहता है।", w: ["दुकान 1", "दुकान 2"] },
        { t: "IPsec", say: "नेटवर्क में इस बक्से को IPsec कहते हैं। पहले ऑफ़िस का router पूरे संदेश पर ताला लगाता है, अंदर के पतों पर भी, और बाहर सिर्फ़ दो public पते लिखता है। दूसरे ऑफ़िस का router उसे खोलता है। PC को कुछ पता नहीं चलता।", w: ["ऑफ़िस 1", "ऑफ़िस 2", "ESP: ताला बंद"] },
        { t: "दो क़दम", say: "पहले दोनों router ताले के बारे में बात करते हैं। वे देखते हैं कि दोनों वही पासवर्ड जानते हैं, और एक नई चाबी बनाते हैं। इस बातचीत को ISAKMP कहते हैं। उसके बाद ही असली संदेश इस चाबी से बंद होकर जाते हैं। इसीलिए सबसे पहले ping खो जाते हैं: router अभी बात कर रहे होते हैं।", w: ["1. ISAKMP: आप कौन हैं?", "2. ESP: बंद संदेश", "पहले ping खो जाते हैं"] },
        { t: "हमारी योजना", say: "Router को अपने software का security हिस्सा चाहिए, इसलिए पहले उसे चालू करते हैं। फिर दोनों तरफ़ एक जैसी settings, जैसे आईने में। हम ping से जाँचते हैं, और आख़िर में internet के बीच खड़े होकर एक संदेश पढ़ने की कोशिश करते हैं।", w: ["Security हिस्सा चालू करें", "दोनों तरफ़ एक जैसा", "Ping", "पढ़ने की कोशिश"] }
      ],
      steps: [
        { t: "दो ऑफ़िस और internet", do: ["Lab 49 की फ़ाइल खोलें और नए नाम से सेव करें।"], why: "Router0 मुख्य ऑफ़िस HQ है, Router2 शाखा BRANCH। बीच का Router1 internet कंपनी है। उसे हमारे अंदर के नेटवर्क का कुछ पता नहीं।" },
        { t: "Security हिस्सा चालू करें", do: ["Router0, CLI। लंबा text आता है, आख़िर में एक सवाल।"], why: "2911 IPsec कर सकता है, पर यह हिस्सा शुरू में सोया रहता है। यह Cisco का licence text है। असली router पर इसे पढ़ें, क्योंकि परीक्षण का समय 60 दिन बाद ख़त्म होता है।" },
        { t: "Yes लिखें और दोबारा चालू करें", do: ["yes लिखें, सेव करें, और router दोबारा चालू करें। आख़िरी सवाल पर Enter दबाएँ।"], why: "नया हिस्सा सिर्फ़ चालू होते समय लोड होता है। write न भूलें, नहीं तो दोबारा चालू होने पर बदलाव चला जाएगा।" },
        { t: "क्या वह जाग गया?", do: ["Router के वापस आने तक रुकें, फिर देखें।", "क़दम 2 से 4, Router2 पर भी करें।"], why: "Security वाली पंक्ति securityk9 दिखाती है, अभी भी और अगली बार भी। Router1 को इसकी ज़रूरत नहीं। वह सिर्फ़ बक्सा ले जाता है।" },
        { t: "मुख्य ऑफ़िस", do: ["Router0। पहले Lab 49 की पुरानी सुरंग हटाएँ, फिर ताला बनाएँ।"], why: "Policy बताती है कि दोनों router एक-दूसरे को कैसे पहचानते हैं। Key साझा पासवर्ड है। Transform-set ताले का प्रकार है। सूची 110 बताती है कि कौन-से संदेश बक्से में जाएँगे। Crypto map यह सब जोड़कर बाहर वाले पोर्ट पर लगाता है।" },
        { t: "शाखा, आईने की तरह", do: ["Router2। वही सब, पर दूसरा पता और सूची उलटी।"], why: "Key, policy और transform-set दोनों तरफ़ अक्षर-अक्षर एक जैसे होने चाहिए। Peer हमेशा दूसरी तरफ़ का पता होता है।" },
        { t: "पहला ping खो जाता है", do: ["PC0, Command Prompt। दो बार भेजें।"], why: "यह सामान्य है। पहला संदेश router को जगाता है। जब तक वे चाबी की बात करते हैं, ping गिर जाते हैं।", say: ["शाखा तक, कृपया।", "नमस्ते, मुझे सुरंग बनानी है।", "आपके लिए एक चिट्ठी।", "मैं भी पासवर्ड जानता हूँ।", "अच्छा। यह हमारी नई चाबी है।"] },
        { t: "क्या सुरंग बनी?", do: ["Router0, CLI।"], why: "ऊपर QM_IDLE लिखा है। मतलब: बातचीत पूरी, सुरंग तैयार। लाल खाने में: 3 संदेश बंद किए गए, 2 खोले गए। ये नंबर बढ़ें, तो VPN चल रहा है।" },
        { t: "अब चलता है", do: ["PC0, ping फिर से।"], why: "चार जवाब। TTL 126 का मतलब है रास्ते में सिर्फ़ दो router। बीच वाली कंपनी नहीं गिनी जाती, क्योंकि वहाँ संदेश बक्से में था।", say: ["नमस्ते शाखा!", "मैं इसे बक्से में बंद करता हूँ।", "मैं सिर्फ़ ले जाता हूँ।", "बक्सा खुला। यह आपके लिए है।", "नमस्ते मुख्य ऑफ़िस!", "फिर से ताला बंद।", "मैं सिर्फ़ ले जाता हूँ।", "आपका जवाब।"] },
        { t: "Internet के बीच खड़े हों", do: ["Simulation mode। PC0 से PC1 को एक संदेश भेजें।", "चिट्ठी Router1 पर हो, तब रुकें और उस पर क्लिक करें।"], why: "Router1 internet कंपनी का है। अब हम उस कंपनी की आँखों से देखते हैं।" },
        { t: "सिर्फ़ दो ऑफ़िस", do: ["Layer 3 देखें।"], why: "203.0.113.1 से 198.51.100.1। PC0 और PC1 के पते वहाँ नहीं हैं। Lab 49 में कंपनी उन्हें पढ़ सकती थी।" },
        { t: "बाक़ी सब ताले में", do: ["Inbound PDU Details खोलें।", "फ़ाइल सेव करें।"], why: "PRO 0x32 यानी नंबर 50, यह ESP है, ताले वाला बक्सा। उसके नीचे सुरंग के नंबर वाला ESP header है। इससे ज़्यादा internet कंपनी नहीं पढ़ सकती।" }
      ],
      fix: [["crypto isakmp command पहचाना नहीं जाता", "Security हिस्सा सोया है। क़दम 2 से 4 करें, write और reload के साथ।"], ["show crypto isakmp sa ख़ाली है", "सुरंग तभी बनती है जब कोई संदेश सूची 110 से मिले। पहले PC0 से PC1 को ping भेजें।"], ["सुरंग नहीं बनती", "दोनों तरफ़ मिलाएँ: वही key, वही policy, वही transform-set। Set peer में दूसरी तरफ़ का पता होना चाहिए।"], ["encaps बढ़ता है, पर decaps 0 रहता है", "दूसरी तरफ़ सुरंग से जवाब नहीं दे रही। अक्सर वहाँ सूची 110 उलटी नहीं लिखी होती।"]],
      quiz: ["PC0 internet पर कोई website खोलता है। क्या यह संदेश भी बक्से में जाता है?", "नहीं। सूची 110 सिर्फ़ 192.168.1.0 से 192.168.2.0 वाले संदेश पकड़ती है। बाक़ी सब सामान्य तरीक़े से जाता है। इसे split tunnelling कहते हैं। Website अपनी रक्षा HTTPS से करती है।"],
      test: [
        { q: "IPsec संदेश में internet कंपनी क्या देखती है?", o: ["सब कुछ", "सिर्फ़ दो public पते", "पासवर्ड"], w: "बाक़ी ताले वाले बक्से में है।" },
        { q: "Pre-shared key क्या है?", o: ["पासवर्ड जो दोनों router जानते हैं", "PC का पता", "केबल"], w: "इससे वे एक-दूसरे को पहचानते हैं।" },
        { q: "यहाँ सूची 110 क्या बताती है?", o: ["कौन-से संदेश सुरंग में जाएँ", "कौन login करे", "कौन-सा पोर्ट बंद है"], w: "दूसरी तरफ़ वह उलटी लिखी होती है।" },
        { q: "पहले ping क्यों खो जाते हैं?", o: ["केबल टूटी है", "Router अभी चाबी बना रहे हैं", "PC धीमा है"], w: "उसके बाद बिना नुक़सान चलता है।" },
        { q: "QM_IDLE का मतलब क्या है?", o: ["ग़लती", "सुरंग की बातचीत पूरी, सब तैयार", "Router सो रहा है"], w: "आपको यही देखना है।" }
      ],
      ask: [
        ["IKE version 1 के दो phase कौन-से हैं?", "Phase 1 एक सुरक्षित रास्ता बनाता है: दोनों एक-दूसरे को पहचानते हैं और चाबी तय करते हैं। Phase 2 वे IPsec security association तय करता है जिनसे data जाता है।"],
        ["AH और ESP में क्या फ़र्क़ है?", "AH सिर्फ़ बदलाव से बचाता है और भेजने वाले को साबित करता है, encrypt नहीं करता, और NAT के साथ टूट जाता है। ESP encrypt करता है और यह भी साबित कर सकता है कि कुछ बदला नहीं। असल में ESP ही चलता है।"],
        ["Tunnel mode और transport mode में क्या फ़र्क़ है?", "Tunnel mode पूरे IP packet को नए packet में रखता है, दो नेटवर्क के लिए। Transport mode सिर्फ़ अंदर की चीज़ बचाता है और पुराना IP header रखता है, जैसे दो host या GRE के लिए।"],
        ["दोनों तरफ़ क्या एक जैसा होना चाहिए?", "Phase 1 में: encryption, hash, authentication और DH group, साथ में key। Phase 2 में transform set। Crypto access list एक-दूसरे की उलटी होनी चाहिए।"],
        ["Diffie-Hellman क्या करता है?", "दोनों तरफ़ वही गुप्त चाबी निकल आती है, जबकि वे सिर्फ़ खुले नंबर भेजते हैं। आज group 14 या उससे ऊपर लेते हैं। Packet Tracer में हम group 5 लेते हैं, असली नेटवर्क में नहीं लेना चाहिए।"],
        ["आज crypto map की जगह क्या लेते हैं?", "ज़्यादातर route-based VPN, जिसमें virtual tunnel interface और IKEv2 होता है। इसे पढ़ना आसान है, यह routing protocol के साथ चलता है, और crypto access list नहीं चाहिए।"]
      ]
    },
    bn: {
      title: "Site-to-site IPsec VPN", goal: "দুটি অফিস internet দিয়ে এমনভাবে জুড়ুন যাতে পথে কেউ কিছু পড়তে না পারে।",
      example: "দুটি দোকান তালা দেওয়া বাক্সে চিঠি পাঠায়। ডাকপিয়ন বাক্স বয়ে নেয়, কিন্তু তার কাছে চাবি নেই।", need: "Lab 49-এর নেটওয়ার্ক: তিনটি 2911 router আর দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানির দুই শহরে দুটি অফিস। দুটিই internet-এ আছে। কিন্তু internet দিয়ে যা যায়, সবই অন্যদের মেশিন পেরিয়ে যায়। Lab 49-এ আমরা সুড়ঙ্গ বানিয়েছিলাম, তবু মাঝখানে পড়া যেত কে কাকে লিখছে। শুধু সুড়ঙ্গ কিছু গোপন রাখে না।", w: ["দুটি অফিস", "মাঝে internet", "অন্যরা পড়তে পারে"] },
        { t: "তালা দেওয়া বাক্স", say: "দুটি দোকানের কথা ভাবুন, যারা একে অন্যকে চিঠি পাঠায়। তারা সব চিঠি একটি শক্ত বাক্সে রেখে তালা দেয়। চাবি আছে শুধু দুই দোকানের কাছে। ডাকপিয়ন শুধু দেখে: বাক্স এক নম্বর দোকান থেকে দুই নম্বরে যাচ্ছে। কে কাকে লেখে আর ভেতরে কী আছে, তা লুকানো থাকে।", w: ["দোকান 1", "দোকান 2"] },
        { t: "IPsec", say: "নেটওয়ার্কে এই বাক্সের নাম IPsec। প্রথম অফিসের router পুরো বার্তায় তালা দেয়, ভেতরের ঠিকানা সহ, আর বাইরে লেখে শুধু দুটি public ঠিকানা। দ্বিতীয় অফিসের router তা খোলে। PC-রা কিছুই টের পায় না।", w: ["অফিস 1", "অফিস 2", "ESP: তালা দেওয়া"] },
        { t: "দুটি ধাপ", say: "প্রথমে দুই router তালা নিয়ে কথা বলে। তারা দেখে দুজনেই একই পাসওয়ার্ড জানে কি না, আর একটি নতুন চাবি বানায়। এই কথাবার্তার নাম ISAKMP। তারপরই আসল বার্তা এই চাবি দিয়ে বন্ধ হয়ে যায়। তাই একেবারে প্রথম ping-গুলি হারায়: router-রা তখনও কথা বলছে।", w: ["1. ISAKMP: আপনি কে?", "2. ESP: তালা দেওয়া বার্তা", "প্রথম ping হারায়"] },
        { t: "আমাদের পরিকল্পনা", say: "Router-দের software-এর security অংশ লাগে, তাই আগে সেটি চালু করি। তারপর দুই দিকে একই settings, আয়নার মতো। আমরা ping দিয়ে দেখি, আর শেষে internet-এর মাঝখানে দাঁড়িয়ে একটি বার্তা পড়ার চেষ্টা করি।", w: ["Security অংশ চালু করুন", "দুই দিকে একই", "Ping", "পড়ার চেষ্টা"] }
      ],
      steps: [
        { t: "দুটি অফিস আর internet", do: ["Lab 49-এর ফাইল খুলে নতুন নামে সেভ করুন।"], why: "Router0 হলো প্রধান অফিস HQ, Router2 শাখা BRANCH। মাঝের Router1 হলো internet কোম্পানি। সে আমাদের ভেতরের নেটওয়ার্কের কিছুই জানে না।" },
        { t: "Security অংশ চালু করুন", do: ["Router0, CLI। লম্বা লেখা আসে, শেষে একটি প্রশ্ন।"], why: "2911 IPsec পারে, কিন্তু এই অংশটি শুরুতে ঘুমিয়ে থাকে। লেখাটি Cisco-র licence। আসল router-এ এটি পড়ুন, কারণ পরীক্ষার সময় 60 দিন পরে শেষ হয়।" },
        { t: "Yes লিখে আবার চালু করুন", do: ["yes লিখুন, সেভ করুন, আর router আবার চালু করুন। শেষ প্রশ্নে Enter চাপুন।"], why: "নতুন অংশ শুধু চালু হওয়ার সময় লোড হয়। write ভুলবেন না, নইলে আবার চালু হলে বদল থাকবে না।" },
        { t: "জেগেছে কি?", do: ["Router ফেরা পর্যন্ত অপেক্ষা করে দেখুন।", "ধাপ 2 থেকে 4 Router2-তেও করুন।"], why: "Security লাইনটি securityk9 দেখায়, এখন আর পরের বারও। Router1-এর এটি লাগে না। সে শুধু বাক্স বয়ে নেয়।" },
        { t: "প্রধান অফিস", do: ["Router0। আগে Lab 49-এর পুরোনো সুড়ঙ্গ সরান, তারপর তালা বানান।"], why: "Policy বলে দুই router কীভাবে একে অন্যকে চেনে। Key হলো দুজনের একই পাসওয়ার্ড। Transform-set হলো তালার ধরন। তালিকা 110 বলে কোন বার্তা বাক্সে যাবে। Crypto map সব জুড়ে বাইরের পোর্টে লাগায়।" },
        { t: "শাখা, আয়নার মতো", do: ["Router2। একই সব, কিন্তু অন্য ঠিকানা আর তালিকা উল্টো।"], why: "Key, policy আর transform-set দুই দিকে অক্ষরে অক্ষরে এক হতে হবে। Peer সবসময় অন্য দিকের ঠিকানা।" },
        { t: "প্রথম ping হারায়", do: ["PC0, Command Prompt। দুবার পাঠান।"], why: "এটি স্বাভাবিক। প্রথম বার্তা router-দের জাগায়। তারা চাবি নিয়ে কথা বলার সময় ping-গুলি পড়ে যায়।", say: ["শাখায়, দয়া করে।", "নমস্কার, আমি একটি সুড়ঙ্গ বানাতে চাই।", "আপনার জন্য একটি চিঠি।", "আমিও পাসওয়ার্ড জানি।", "ভালো। এই আমাদের নতুন চাবি।"] },
        { t: "সুড়ঙ্গ হয়েছে কি?", do: ["Router0, CLI।"], why: "উপরে QM_IDLE লেখা। মানে: কথা শেষ, সুড়ঙ্গ তৈরি। লাল ঘরে: 3টি বার্তায় তালা পড়েছে, 2টি খোলা হয়েছে। এই নম্বর বাড়লে VPN চলছে।" },
        { t: "এবার চলে", do: ["PC0, ping আবার।"], why: "চারটি উত্তর। TTL 126 মানে পথে মাত্র দুটি router। মাঝের কোম্পানি গোনা হয় না, কারণ সেখানে বার্তা বাক্সের ভেতরে ছিল।", say: ["নমস্কার শাখা!", "আমি এটি বাক্সে তালা দিই।", "আমি শুধু বয়ে নিই।", "বাক্স খোলা। এটি আপনার জন্য।", "নমস্কার প্রধান অফিস!", "আবার তালা দেওয়া।", "আমি শুধু বয়ে নিই।", "আপনার উত্তর।"] },
        { t: "Internet-এর মাঝখানে দাঁড়ান", do: ["Simulation mode। PC0 থেকে PC1-এ একটি বার্তা পাঠান।", "চিঠি Router1-এ এলে থামুন আর তাতে ক্লিক করুন।"], why: "Router1 internet কোম্পানির। এখন আমরা সেই কোম্পানির চোখে দেখি।" },
        { t: "শুধু দুটি অফিস", do: ["Layer 3 দেখুন।"], why: "203.0.113.1 থেকে 198.51.100.1। PC0 আর PC1-এর ঠিকানা সেখানে নেই। Lab 49-এ কোম্পানি সেগুলি পড়তে পারত।" },
        { t: "বাকিটা তালাবন্ধ", do: ["Inbound PDU Details খুলুন।", "ফাইল সেভ করুন।"], why: "PRO 0x32 মানে নম্বর 50, এটি ESP, তালা দেওয়া বাক্স। তার নিচে সুড়ঙ্গের নম্বর সহ ESP header। এর বেশি internet কোম্পানি পড়তে পারে না।" }
      ],
      fix: [["crypto isakmp command চেনে না", "Security অংশ ঘুমিয়ে আছে। write আর reload সহ ধাপ 2 থেকে 4 করুন।"], ["show crypto isakmp sa খালি", "তালিকা 110-এর সঙ্গে কোনো বার্তা মিললে তবেই সুড়ঙ্গ হয়। আগে PC0 থেকে PC1-এ ping পাঠান।"], ["সুড়ঙ্গ হয় না", "দুই দিক মেলান: একই key, একই policy, একই transform-set। Set peer-এ অন্য দিকের ঠিকানা থাকতে হবে।"], ["encaps বাড়ে, কিন্তু decaps 0 থাকে", "অন্য দিক সুড়ঙ্গ দিয়ে উত্তর দিচ্ছে না। সাধারণত সেখানে তালিকা 110 উল্টো করে লেখা হয়নি।"]],
      quiz: ["PC0 internet-এ একটি website খোলে। এই বার্তাও কি বাক্সে যায়?", "না। তালিকা 110 শুধু 192.168.1.0 থেকে 192.168.2.0-এর বার্তা ধরে। বাকি সব স্বাভাবিকভাবে যায়। একে বলে split tunnelling। Website নিজেকে HTTPS দিয়ে রক্ষা করে।"],
      test: [
        { q: "IPsec বার্তার কতটা internet কোম্পানি দেখে?", o: ["সবকিছু", "শুধু দুটি public ঠিকানা", "পাসওয়ার্ড"], w: "বাকিটা তালা দেওয়া বাক্সে।" },
        { q: "Pre-shared key কী?", o: ["দুই router-ই জানে এমন পাসওয়ার্ড", "PC-র ঠিকানা", "কেবল"], w: "এটি দিয়ে তারা একে অন্যকে চেনে।" },
        { q: "এখানে তালিকা 110 কী বলে?", o: ["কোন বার্তা সুড়ঙ্গে যাবে", "কে login করবে", "কোন পোর্ট বন্ধ"], w: "অন্য দিকে এটি উল্টো করে লেখা।" },
        { q: "প্রথম ping-গুলি হারায় কেন?", o: ["কেবল ছেঁড়া", "Router-রা তখনও চাবি বানাচ্ছে", "PC ধীর"], w: "তারপর ক্ষতি ছাড়াই চলে।" },
        { q: "QM_IDLE মানে কী?", o: ["ভুল", "সুড়ঙ্গের কথা শেষ, সব তৈরি", "Router ঘুমাচ্ছে"], w: "এটিই আপনি দেখতে চান।" }
      ],
      ask: [
        ["IKE version 1-এর দুটি phase কী?", "Phase 1 একটি সুরক্ষিত পথ বানায়: দুজন একে অন্যকে যাচাই করে আর চাবি ঠিক করে। Phase 2 ঠিক করে সেই IPsec security association যা data বয়ে নেয়।"],
        ["AH আর ESP-র তফাত কী?", "AH শুধু বদল থেকে বাঁচায় আর প্রেরককে প্রমাণ করে, encrypt করে না, আর NAT-এর সঙ্গে ভেঙে যায়। ESP encrypt করে, আর কিছু বদলায়নি তাও প্রমাণ করতে পারে। বাস্তবে ESP-ই চলে।"],
        ["Tunnel mode আর transport mode-এর তফাত কী?", "Tunnel mode পুরো IP packet-কে নতুন packet-এ ভরে, দুটি নেটওয়ার্কের জন্য। Transport mode শুধু ভেতরের জিনিস রক্ষা করে আর পুরোনো IP header রাখে, যেমন দুটি host বা GRE-র জন্য।"],
        ["দুই দিকে কী এক হতে হবে?", "Phase 1-এ: encryption, hash, authentication আর DH group, সঙ্গে key। Phase 2-তে transform set। Crypto access list একে অন্যের উল্টো হতে হবে।"],
        ["Diffie-Hellman কী করে?", "দুই দিকই একই গোপন চাবি হিসাব করে পায়, যদিও তারা শুধু খোলা সংখ্যা পাঠায়। আজ group 14 বা তার বেশি নেওয়া হয়। Packet Tracer-এ আমরা group 5 নিই, আসল নেটওয়ার্কে নেওয়া উচিত নয়।"],
        ["আজ crypto map-এর বদলে কী নেওয়া হয়?", "বেশিরভাগ route-based VPN, যাতে virtual tunnel interface আর IKEv2 থাকে। এটি পড়া সহজ, routing protocol-এর সঙ্গে চলে, আর crypto access list লাগে না।"]
      ]
    }
  };
}
