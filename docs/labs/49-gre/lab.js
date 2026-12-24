{
  const N = ["PC0", "PC1", "Router0", "Router1", "Router2", "link"], D = [...N, "PC0.ip", "PC1.ip"];
  const A = "0030.F2D1.AE7C", B = "0001.42E8.DA72", H0 = "000C.8559.BC01", H1 = "000C.8559.BC02", I0 = "00D0.D387.1401", I1 = "00D0.D387.1402", B0 = "0003.E485.E601", B1 = "0003.E485.E602";
  const a = "192.168.1.10", b = "192.168.2.10", h = "203.0.113.1", r = "198.51.100.1", Q = ["PC0", "PC1"], R = ["PC1", "PC0"], G = ["Router0", "Router2", "inside: 192.168.1.10 to 192.168.2.10, ICMP"], g = ["Router2", "Router0", "inside: 192.168.2.10 to 192.168.1.10, ICMP"];
  window.LAB = {
    title: "GRE tunnel",
    goal: "Join two private office networks over the public internet, as if there were one cable between them.",
    example: "A company puts its internal letters into a normal envelope. The post reads only the envelope and never sees what is inside.",
    need: "Three 2911 routers, two PCs",
    file: "49-gre.pkt", audio: true, z: .72,
    nodes: { PC0: { x: 70, y: 176, ip: a, mac: A }, Router0: { x: 215, y: 130, kind: "router", mac: H0 }, Router1: { x: 350, y: 130, kind: "router", mac: I0 }, Router2: { x: 485, y: 130, kind: "router", mac: B1 }, PC1: { x: 630, y: 176, ip: b, mac: B } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "Router2"], ["Router2", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "A company has two offices in two cities. Both have internet. The people in one office want to open files in the other. But the offices use private addresses, and the internet does not carry them. A cable of your own between the cities is far too expensive. A tunnel is free.", w: ["Private addresses on the internet", "Your own cable between cities", "A tunnel through the internet"],
        draw: [{ k: "row", x: 100, y: 95, no: true, t: 0, at: 9 }, { k: "row", x: 100, y: 185, no: true, t: 1, at: 14 }, { k: "row", x: 100, y: 275, t: 2, at: 18 }] },
      { t: "The letter in the envelope", say: "Think of the internal post of a company. On the letter stands only: to Asha, second floor. The post office cannot do anything with that. So somebody puts the letter into a big envelope and writes the street and the city on it. In the other office the envelope is opened, and the letter goes to Asha.", w: ["To Asha", "Street and city", "Post"],
        draw: [{ k: "part", x: 200, y: 150, w: 270, h: 170, t: "", at: 9 }, { k: "text", x: 200, y: 90, t: 1, at: 11 }, { k: "part", x: 200, y: 170, w: 170, h: 66, key: 1, t: 0, at: 3 }, { k: "road", x: 340, y: 150, x2: 440, y2: 150, at: 13 }, { k: "part", x: 530, y: 150, w: 150, h: 80, t: 2, at: 6 }] },
      { t: "A packet inside a packet", say: "The router at the edge does the same. It takes the whole packet with the private addresses and puts it into a new packet with public addresses. Between them comes a small label: GRE. The internet reads only the outside. The router at the other end takes the outside away again.", w: ["203.0.113.1 to 198.51.100.1", "GRE", "192.168.1.10 to 192.168.2.10"],
        draw: [{ k: "part", x: 320, y: 180, w: 520, h: 260, t: "", at: 7 }, { k: "text", x: 320, y: 85, t: 0, at: 8 }, { k: "text", x: 320, y: 140, t: 1, at: 12 }, { k: "part", x: 320, y: 220, w: 400, h: 90, key: 1, t: 2, at: 3 }] },
      { t: "It looks like a cable", say: "For the two routers the tunnel looks like a real cable. Each end is a port called Tunnel zero, with its own small address. In truth many other routers can stand between them. But nobody sees them in the tunnel. It is like a subway: you get in here and get out there.", w: ["HQ", "BRANCH", "Tunnel0"],
        draw: [{ k: "cloud", x: 320, y: 230, z: 2, t: "Internet", at: 8 }, { k: "line", x: 180, y: 130, x2: 460, y2: 130, at: 3 }, { k: "part", x: 110, y: 130, w: 140, h: 70, t: 0, at: 1 }, { k: "part", x: 530, y: 130, w: 160, h: 70, t: 1, at: 1.5 }, { k: "text", x: 320, y: 105, t: 2, at: 5 }, { k: "go", x: 180, y: 130, x2: 460, y2: 130, icon: "letter", at: 14 }] },
      { t: "Not a secret", say: "One thing is important. GRE packs, but it does not lock. Whoever opens the envelope on the way can read everything. For real company data people put IPsec around the tunnel. That is the lock. GRE is the envelope, IPsec is the safe.", w: ["GRE: packs", "GRE: does not lock", "GRE with IPsec: safe"],
        draw: [{ k: "row", x: 110, y: 95, t: 0, at: 3 }, { k: "row", x: 110, y: 185, no: true, t: 1, at: 4 }, { k: "row", x: 110, y: 275, t: 2, at: 12 }] },
      { t: "Our plan", say: "We build two offices and one internet company between them. First we see that the PCs do not reach each other, although the public addresses do. Then we build both ends of the tunnel. At the end the PCs talk to each other, and the internet company knows nothing about it.", w: ["Two offices, one internet", "PCs: no answer", "Build both tunnel ends", "PCs reach each other"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, no: true, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Connect the devices", img: "01-cables", hi: [26, 176, 366, 304], show: N, do: ["Place three 2911 routers and two PCs.", "Connect Gig0/1 of Router0 with Gig0/0 of Router1, and Gig0/1 of Router1 with Gig0/1 of Router2.", "Connect the PCs with Gig0/0 of the outer routers."], why: "On the left is the head office, on the right the branch. The router in the middle is the internet." },
      { t: "Address of PC0", img: "02-pc0", hi: [420, 198, 652, 78], show: [...N, "PC0.ip"], do: ["PC0: 192.168.1.10, gateway 192.168.1.1."], why: "A private address. It counts only in the head office." },
      { t: "Address of PC1", img: "03-pc1", hi: [420, 198, 652, 78], show: D, do: ["PC1: 192.168.2.10, gateway 192.168.2.1."], why: "The branch has another private network. Two offices that you want to join must not have the same network." },
      { t: "The head office", img: "04-hq", hi: [418, 346, 638, 274], show: D, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\nhostname HQ\ninterface g0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\ninterface g0/1\nip address 203.0.113.1 255.255.255.0\nno shutdown\nexit\nip route 0.0.0.0 0.0.0.0 203.0.113.2", why: "Gig0/0 is inside, Gig0/1 is outside with a public address. HQ means headquarters, the head office." },
      { t: "The internet company", img: "05-isp", hi: [418, 276, 638, 190], show: D, do: ["Type the commands on Router1."], cmd: "enable\nconfigure terminal\nhostname ISP\ninterface g0/0\nip address 203.0.113.2 255.255.255.0\nno shutdown\ninterface g0/1\nip address 198.51.100.2 255.255.255.0\nno shutdown\nend\nwrite memory", why: "This router gets no way to the private networks. We do not touch it again after this step." },
      { t: "The branch", img: "06-branch", hi: [418, 318, 638, 302], show: D, do: ["Type the commands on Router2."], cmd: "enable\nconfigure terminal\nhostname BRANCH\ninterface g0/0\nip address 192.168.2.1 255.255.255.0\nno shutdown\ninterface g0/1\nip address 198.51.100.1 255.255.255.0\nno shutdown\nexit\nip route 0.0.0.0 0.0.0.0 198.51.100.2", why: "The same thing for the second office, with its own public address." },
      { t: "The PCs do not reach each other", img: "07-fails", hi: [421, 209, 430, 106], show: D, do: ["Ping PC1 from PC0."], cmd: "ping 192.168.2.10", why: "All four are lost. The head office sends the message to the internet company. There it ends, because nobody on the internet knows 192.168.2.0.",
        flow: [["PC0", "Router0", "ICMP", "Hello, PC1!", "req", Q, [A, H0, 128, a, b]], ["Router0", "Router1", "ICMP", "I do not know it. You try.", "req", Q, [H1, I0, 127, a, b]]] },
      { t: "But the public addresses work", img: "08-public", hi: [418, 416, 638, 190], show: D, do: ["Ping the branch router from Router0."], cmd: "do ping 198.51.100.1", why: "The two routers reach each other over the internet. That is all a tunnel needs. The word do lets you use the command without leaving the settings." },
      { t: "The first end of the tunnel", img: "09-tunnel0", hi: [418, 416, 638, 204], show: D, do: ["Type the commands on Router0."], cmd: "interface tunnel 0\nip address 172.16.0.1 255.255.255.0\ntunnel source g0/1\ntunnel destination 198.51.100.1\ntunnel mode gre ip\nexit\nip route 192.168.2.0 255.255.255.0 172.16.0.2\nend\nwrite memory", why: "Source is our own outside port, destination is the public address of the branch. The last line says: the network of the branch lies behind the tunnel." },
      { t: "The second end", img: "10-tunnel1", hi: [418, 416, 638, 204], show: D, do: ["Type the commands on Router2."], cmd: "interface tunnel 0\nip address 172.16.0.2 255.255.255.0\ntunnel source g0/1\ntunnel destination 203.0.113.1\ntunnel mode gre ip\nexit\nip route 192.168.1.0 255.255.255.0 172.16.0.1\nend\nwrite memory", why: "Everything is mirrored here. The destination of one side is the source of the other one." },
      { t: "Look at the tunnel", img: "11-show", hi: [418, 290, 638, 220], show: D, do: ["Type the command on Router2."], cmd: "show interface tunnel 0", why: "Up and up. You see both public addresses and the words GRE/IP. The number 1476 is the room inside: the envelope itself needs 24 bytes of the 1500." },
      { t: "The offices are joined", img: "12-works", hi: [421, 376, 430, 250], show: D, do: ["Ping PC1 from PC0. The very first messages may be lost, then ping again.", "Follow the way with tracert."], cmd: "ping 192.168.2.10\ntracert 192.168.2.10", why: "Four of four. And look at the way: after our router comes 172.16.0.2 at once. The internet company does not appear, because it sees only envelopes.",
        flow: [["PC0", "Router0", "ICMP", "Hello, PC1!", "req", Q, [A, H0, 128, a, b]], ["Router0", "Router1", "GRE", "Packed into an envelope.", "req", G, [H1, I0, 255, h, r]], ["Router1", "Router2", "GRE", "I read only the envelope.", "req", G, [I1, B1, 254, h, r]], ["Router2", "PC1", "ICMP", "Unpacked. For you, PC1.", "req", Q, [B0, B, 126, a, b]], ["PC1", "Router2", "ICMP", "Here is my answer.", "rep", R, [B, B0, 128, b, a]], ["Router2", "Router1", "GRE", "Packed again.", "rep", g, [B1, I1, 255, r, h]], ["Router1", "Router0", "GRE", "On to the head office.", "rep", g, [I0, H1, 254, r, h]], ["Router0", "PC0", "ICMP", "Unpacked. Your answer.", "rep", R, [H0, A, 126, b, a]]] },
      { t: "The table of the head office", img: "13-routes", hi: [418, 348, 638, 162], show: D, do: ["Type the command on Router0."], cmd: "show ip route", why: "Tunnel0 stands there like a normal port. The network 192.168.2.0 goes over 172.16.0.2, everything else goes to the internet." },
      { t: "The internet company knows nothing", img: "14-isp-routes", hi: [418, 500, 638, 108], show: D, do: ["Type the command on Router1."], cmd: "show ip route", why: "Only the two public networks are here. No 192.168, no 172.16. And still the messages of both offices run through this router." }
    ],
    fix: [["Tunnel0 is up, but the ping fails", "Look at the way: each side needs ip route to the network of the other side over the tunnel address."], ["The line protocol of the tunnel is down", "Check tunnel source and tunnel destination. The source port must be up, and there must be a way to the destination."], ["The tunnel goes up and down all the time", "The router tries to reach the destination of the tunnel through the tunnel itself. The public address must always go over the real port."], ["Small pings work, big pages do not", "The envelope needs room. On real routers type ip mtu 1400 and ip tcp adjust-mss 1360 on the tunnel."]],
    quiz: ["A stranger listens on a line of the internet company. Can this person read the messages in our GRE tunnel?", "Yes. GRE only packs, it does not lock. For that you need IPsec around it."],
    test: [
      { q: "What does GRE do?", o: ["It puts a packet into another packet", "It encrypts everything", "It gives out addresses"], a: 0, w: "It is the envelope around the letter." },
      { q: "Which address do you write as tunnel destination?", o: ["The address of PC1", "The public address of the other router", "172.16.0.2"], a: 1, w: "The envelope needs an address that the internet knows." },
      { q: "Why does the internet company not appear in tracert?", o: ["It is turned off", "It is too fast", "It sees only the envelope"], a: 2, w: "The packet inside does not change on the way." },
      { q: "Which networks may you join?", o: ["Two different ones", "Two equal ones", "Only public ones"], a: 0, w: "If both offices had 192.168.1.0, the router would not know where to send." },
      { q: "What do you add for secret data?", o: ["A second GRE", "IPsec", "A longer cable"], a: 1, w: "IPsec locks, GRE only packs." }
    ],
    ask: [
      ["Which protocol number does GRE have?", "IP protocol 47. It uses neither TCP nor UDP, so it has no ports."],
      ["Why use GRE, if IPsec already has a tunnel mode?", "Classic IPsec carries only unicast IP. GRE also carries multicast and broadcast, so routing protocols like OSPF and EIGRP work through it. That is why people combine them as GRE over IPsec."],
      ["What is the MTU of a GRE tunnel?", "1476 bytes. The new IP header needs 20 bytes and the GRE header 4 bytes."],
      ["What is recursive routing?", "The best route to the tunnel destination goes through the tunnel itself. The router notices it and shuts the tunnel down. A fixed route to the public address prevents it."],
      ["How does a router notice that the other end is gone?", "Without help it does not. You turn on keepalive on the tunnel, or a routing protocol notices the lost neighbour."],
      ["What is DMVPN?", "A way to build many tunnels automatically. It uses multipoint GRE, NHRP and IPsec, so that branches can talk to each other directly."]
    ],
    hi: {
      title: "GRE tunnel: दो दफ़्तर, एक नेटवर्क", goal: "दो निजी दफ़्तर नेटवर्क को सार्वजनिक इंटरनेट पर जोड़ें, जैसे उनके बीच एक केबल हो।",
      example: "एक कंपनी अपनी अंदर की चिट्ठी को सामान्य लिफ़ाफ़े में रखती है। डाक सिर्फ़ लिफ़ाफ़ा पढ़ती है, अंदर का कभी नहीं देखती।", need: "तीन 2911 router, दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी के दो शहरों में दो दफ़्तर हैं। दोनों में इंटरनेट है। एक दफ़्तर के लोग दूसरे की फ़ाइलें खोलना चाहते हैं। पर दफ़्तर निजी पते लेते हैं, और इंटरनेट उन्हें नहीं ले जाता। दो शहरों के बीच अपनी केबल बहुत महँगी है। Tunnel मुफ़्त है।", w: ["इंटरनेट पर निजी पते", "शहरों के बीच अपनी केबल", "इंटरनेट के अंदर tunnel"] },
        { t: "लिफ़ाफ़े में चिट्ठी", say: "कंपनी की अंदर की डाक सोचिए। चिट्ठी पर सिर्फ़ लिखा है: आशा को, दूसरी मंज़िल। डाकघर इससे कुछ नहीं कर सकता। इसलिए कोई चिट्ठी को बड़े लिफ़ाफ़े में रखकर उस पर सड़क और शहर लिखता है। दूसरे दफ़्तर में लिफ़ाफ़ा खुलता है, और चिट्ठी आशा तक जाती है।", w: ["आशा को", "सड़क और शहर", "डाक"] },
        { t: "Packet के अंदर packet", say: "किनारे वाला router भी यही करता है। वह निजी पतों वाला पूरा packet लेकर उसे सार्वजनिक पतों वाले नए packet में रखता है। बीच में एक छोटा निशान आता है: GRE। इंटरनेट सिर्फ़ बाहर वाला पढ़ता है। दूसरे सिरे का router बाहर वाला फिर हटा देता है।", w: ["203.0.113.1 to 198.51.100.1", "GRE", "192.168.1.10 to 192.168.2.10"] },
        { t: "यह केबल जैसा दिखता है", say: "दोनों router को tunnel असली केबल जैसा दिखता है। हर सिरा Tunnel ज़ीरो नाम का एक पोर्ट है, जिसका अपना छोटा पता है। असल में बीच में कई और router हो सकते हैं। पर tunnel में वे किसी को नहीं दिखते। यह मेट्रो जैसा है: यहाँ चढ़े, वहाँ उतरे।", w: ["HQ", "BRANCH", "Tunnel0"] },
        { t: "यह राज़ नहीं रखता", say: "एक बात ज़रूरी है। GRE पैक करता है, पर ताला नहीं लगाता। रास्ते में जो लिफ़ाफ़ा खोले, वह सब पढ़ सकता है। असली कंपनी data के लिए tunnel के ऊपर IPsec लगाते हैं। वही ताला है। GRE लिफ़ाफ़ा है, IPsec तिजोरी है।", w: ["GRE: पैक करता है", "GRE: ताला नहीं लगाता", "GRE और IPsec: सुरक्षित"] },
        { t: "हमारी योजना", say: "हम दो दफ़्तर और उनके बीच एक इंटरनेट कंपनी बनाते हैं। पहले देखेंगे कि PC एक-दूसरे तक नहीं पहुँचते, जबकि सार्वजनिक पते पहुँचते हैं। फिर tunnel के दोनों सिरे बनाएँगे। आख़िर में PC आपस में बात करेंगे, और इंटरनेट कंपनी को कुछ पता नहीं चलेगा।", w: ["दो दफ़्तर, एक इंटरनेट", "PC: जवाब नहीं", "Tunnel के दोनों सिरे", "PC आपस में पहुँचे"] }
      ],
      steps: [
        { t: "डिवाइस जोड़ें", do: ["तीन 2911 router और दो PC रखें।", "Router0 का Gig0/1, Router1 के Gig0/0 से जोड़ें, और Router1 का Gig0/1, Router2 के Gig0/1 से।", "PC को बाहर वाले router के Gig0/0 से जोड़ें।"], why: "बाईं तरफ़ मुख्य दफ़्तर है, दाईं तरफ़ शाखा। बीच का router इंटरनेट है।" },
        { t: "PC0 का पता", do: ["PC0: 192.168.1.10, gateway 192.168.1.1।"], why: "यह निजी पता है। यह सिर्फ़ मुख्य दफ़्तर में चलता है।" },
        { t: "PC1 का पता", do: ["PC1: 192.168.2.10, gateway 192.168.2.1।"], why: "शाखा का निजी नेटवर्क दूसरा है। जिन दो दफ़्तरों को जोड़ना हो, उनका नेटवर्क एक जैसा नहीं होना चाहिए।" },
        { t: "मुख्य दफ़्तर", do: ["Router0 पर कमांड लिखें।"], why: "Gig0/0 अंदर है, Gig0/1 सार्वजनिक पते के साथ बाहर। HQ का मतलब headquarters, यानी मुख्य दफ़्तर।" },
        { t: "इंटरनेट कंपनी", do: ["Router1 पर कमांड लिखें।"], why: "इस router को निजी नेटवर्क का कोई रास्ता नहीं मिलता। इस स्टेप के बाद हम इसे फिर नहीं छूते।" },
        { t: "शाखा", do: ["Router2 पर कमांड लिखें।"], why: "दूसरे दफ़्तर के लिए भी वही, उसके अपने सार्वजनिक पते के साथ।" },
        { t: "PC एक-दूसरे तक नहीं पहुँचते", do: ["PC0 से PC1 को ping करें।"], why: "चारों खो गए। मुख्य दफ़्तर संदेश को इंटरनेट कंपनी को भेजता है। वह वहीं रुक जाता है, क्योंकि इंटरनेट पर 192.168.2.0 को कोई नहीं जानता।", say: ["नमस्ते, PC1!", "मुझे नहीं पता। तुम देखो।"] },
        { t: "पर सार्वजनिक पते चलते हैं", do: ["Router0 से शाखा के router को ping करें।"], why: "दोनों router इंटरनेट पर एक-दूसरे तक पहुँचते हैं। Tunnel को बस इतना ही चाहिए। do शब्द से आप सेटिंग से निकले बिना कमांड चला सकते हैं।" },
        { t: "Tunnel का पहला सिरा", do: ["Router0 पर कमांड लिखें।"], why: "Source हमारा अपना बाहर वाला पोर्ट है, destination शाखा का सार्वजनिक पता। आख़िरी रास्ता कहता है: शाखा का नेटवर्क tunnel के पीछे है।" },
        { t: "दूसरा सिरा", do: ["Router2 पर कमांड लिखें।"], why: "यहाँ सब उलटा है। एक तरफ़ का destination दूसरी तरफ़ का source है।" },
        { t: "Tunnel को देखें", do: ["Router2 पर कमांड लिखें।"], why: "Up और up। दोनों सार्वजनिक पते और GRE/IP शब्द दिखते हैं। 1476 अंदर की जगह है: 1500 में से 24 byte लिफ़ाफ़ा ख़ुद लेता है।" },
        { t: "दफ़्तर जुड़ गए", do: ["PC0 से PC1 को ping करें। बिल्कुल पहले संदेश खो सकते हैं, तब फिर ping करें।", "tracert से रास्ता देखें।"], why: "चार में से चार। और रास्ता देखें: हमारे router के तुरंत बाद 172.16.0.2 है। इंटरनेट कंपनी नहीं दिखती, क्योंकि उसे सिर्फ़ लिफ़ाफ़े दिखते हैं।", say: ["नमस्ते, PC1!", "लिफ़ाफ़े में पैक किया।", "मैं सिर्फ़ लिफ़ाफ़ा पढ़ता हूँ।", "खोला। PC1, तुम्हारे लिए।", "यह रहा मेरा जवाब।", "फिर पैक किया।", "मुख्य दफ़्तर की तरफ़।", "खोला। आपका जवाब।"] },
        { t: "मुख्य दफ़्तर की table", do: ["Router0 पर कमांड लिखें।"], why: "Tunnel0 वहाँ सामान्य पोर्ट की तरह लिखा है। 192.168.2.0 नेटवर्क 172.16.0.2 से जाता है, बाक़ी सब इंटरनेट को।" },
        { t: "इंटरनेट कंपनी को कुछ पता नहीं", do: ["Router1 पर कमांड लिखें।"], why: "यहाँ सिर्फ़ दो सार्वजनिक नेटवर्क हैं। न 192.168, न 172.16। फिर भी दोनों दफ़्तरों के संदेश इसी router से गुज़रते हैं।" }
      ],
      fix: [["Tunnel0 up है, पर ping नहीं चलता", "रास्ता देखें: हर तरफ़ दूसरी तरफ़ के नेटवर्क का ip route चाहिए, tunnel वाले पते से।"], ["Tunnel का line protocol down है", "tunnel source और tunnel destination देखें। Source पोर्ट up होना चाहिए, और destination तक रास्ता होना चाहिए।"], ["Tunnel बार-बार चालू और बंद होता है", "Router tunnel के destination तक tunnel से ही जाना चाहता है। सार्वजनिक पता हमेशा असली पोर्ट से जाना चाहिए।"], ["छोटे ping चलते हैं, बड़े page नहीं", "लिफ़ाफ़े को जगह चाहिए। असली router पर tunnel में ip mtu 1400 और ip tcp adjust-mss 1360 लिखें।"]],
      quiz: ["कोई अजनबी इंटरनेट कंपनी की लाइन सुन रहा है। क्या वह हमारे GRE tunnel के संदेश पढ़ सकता है?", "हाँ। GRE सिर्फ़ पैक करता है, ताला नहीं लगाता। उसके लिए ऊपर से IPsec चाहिए।"],
      test: [
        { q: "GRE क्या करता है?", o: ["एक packet को दूसरे packet में रखता है", "सब कुछ encrypt करता है", "पते बाँटता है"], w: "यह चिट्ठी के ऊपर का लिफ़ाफ़ा है।" },
        { q: "tunnel destination में कौन-सा पता लिखते हैं?", o: ["PC1 का पता", "दूसरे router का सार्वजनिक पता", "172.16.0.2"], w: "लिफ़ाफ़े पर वही पता चाहिए जिसे इंटरनेट जानता है।" },
        { q: "tracert में इंटरनेट कंपनी क्यों नहीं दिखती?", o: ["वह बंद है", "वह बहुत तेज़ है", "उसे सिर्फ़ लिफ़ाफ़ा दिखता है"], w: "अंदर का packet रास्ते में नहीं बदलता।" },
        { q: "कैसे नेटवर्क जोड़ सकते हैं?", o: ["दो अलग-अलग", "दो एक जैसे", "सिर्फ़ सार्वजनिक"], w: "दोनों में 192.168.1.0 हो, तो router को पता नहीं चलेगा कि कहाँ भेजे।" },
        { q: "गुप्त data के लिए क्या जोड़ते हैं?", o: ["दूसरा GRE", "IPsec", "लंबी केबल"], w: "IPsec ताला लगाता है, GRE सिर्फ़ पैक करता है।" }
      ],
      ask: [
        ["GRE का protocol नंबर क्या है?", "IP protocol 47। यह न TCP लेता है न UDP, इसलिए इसमें पोर्ट नहीं होते।"],
        ["IPsec में tunnel mode पहले से है, फिर GRE क्यों?", "पुराना IPsec सिर्फ़ unicast IP ले जाता है। GRE multicast और broadcast भी ले जाता है, इसलिए OSPF और EIGRP जैसे routing protocol उसमें चलते हैं। इसी वजह से दोनों को मिलाकर GRE over IPsec बनाते हैं।"],
        ["GRE tunnel का MTU कितना है?", "1476 byte। नया IP header 20 byte लेता है और GRE header 4 byte।"],
        ["Recursive routing क्या है?", "Tunnel के destination का सबसे अच्छा रास्ता tunnel से ही होकर जाता है। Router यह पकड़कर tunnel बंद कर देता है। सार्वजनिक पते का पक्का रास्ता इसे रोकता है।"],
        ["Router को कैसे पता चलता है कि दूसरा सिरा चला गया?", "अपने आप नहीं चलता। Tunnel पर keepalive चालू करते हैं, या routing protocol खोए हुए neighbor को पकड़ लेता है।"],
        ["DMVPN क्या है?", "कई tunnel अपने आप बनाने का तरीक़ा। इसमें multipoint GRE, NHRP और IPsec होते हैं, ताकि शाखाएँ आपस में सीधे बात कर सकें।"]
      ]
    },
    bn: {
      title: "GRE tunnel: দুই অফিস, এক নেটওয়ার্ক", goal: "দুটি ব্যক্তিগত অফিস নেটওয়ার্ককে সর্বজনীন ইন্টারনেটের ওপর দিয়ে জুড়ুন, যেন মাঝে একটি কেবল আছে।",
      example: "একটি কোম্পানি ভেতরের চিঠি সাধারণ খামে ভরে। ডাক শুধু খামটি পড়ে, ভেতরে কী আছে কখনও দেখে না।", need: "তিনটি 2911 router, দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানির দুই শহরে দুটি অফিস। দুটিতেই ইন্টারনেট আছে। এক অফিসের লোক অন্য অফিসের ফাইল খুলতে চায়। কিন্তু অফিসগুলি ব্যক্তিগত ঠিকানা ব্যবহার করে, আর ইন্টারনেট সেগুলি বয় না। দুই শহরের মাঝে নিজের কেবলের খরচ অনেক বেশি। Tunnel বিনা খরচে হয়।", w: ["ইন্টারনেটে ব্যক্তিগত ঠিকানা", "শহরের মাঝে নিজের কেবল", "ইন্টারনেটের ভেতরে tunnel"] },
        { t: "খামের ভেতরে চিঠি", say: "কোম্পানির ভেতরের ডাক ভাবুন। চিঠিতে শুধু লেখা: আশাকে, দোতলা। ডাকঘর এটি দিয়ে কিছু করতে পারে না। তাই কেউ চিঠিটি বড় খামে ভরে তার ওপর রাস্তা আর শহর লেখে। অন্য অফিসে খামটি খোলা হয়, আর চিঠিটি আশার কাছে যায়।", w: ["আশাকে", "রাস্তা আর শহর", "ডাক"] },
        { t: "Packet-এর ভেতরে packet", say: "কিনারার router-ও একই কাজ করে। সে ব্যক্তিগত ঠিকানার পুরো packet নিয়ে সর্বজনীন ঠিকানার একটি নতুন packet-এ ভরে। মাঝে একটি ছোট চিহ্ন আসে: GRE। ইন্টারনেট শুধু বাইরেরটি পড়ে। অন্য মাথার router বাইরেরটি আবার খুলে ফেলে।", w: ["203.0.113.1 to 198.51.100.1", "GRE", "192.168.1.10 to 192.168.2.10"] },
        { t: "দেখতে কেবলের মতো", say: "দুটি router-এর কাছে tunnel আসল কেবলের মতো। প্রতিটি মাথা Tunnel জিরো নামের একটি পোর্ট, তার নিজের ছোট ঠিকানা আছে। আসলে মাঝে আরও অনেক router থাকতে পারে। কিন্তু tunnel-এ কেউ তাদের দেখে না। এটি মেট্রোর মতো: এখানে উঠলেন, ওখানে নামলেন।", w: ["HQ", "BRANCH", "Tunnel0"] },
        { t: "এটি গোপন রাখে না", say: "একটি কথা জরুরি। GRE ভরে দেয়, কিন্তু তালা দেয় না। পথে যে খাম খোলে সে সব পড়তে পারে। আসল কোম্পানির data-র জন্য tunnel-এর ওপর IPsec দেওয়া হয়। সেটিই তালা। GRE হলো খাম, IPsec হলো সিন্দুক।", w: ["GRE: ভরে দেয়", "GRE: তালা দেয় না", "GRE আর IPsec: নিরাপদ"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি অফিস আর তাদের মাঝে একটি ইন্টারনেট কোম্পানি বানাই। প্রথমে দেখব PC দুটি একে অন্যকে পায় না, যদিও সর্বজনীন ঠিকানাগুলি পায়। তারপর tunnel-এর দুটি মাথা বানাব। শেষে PC দুটি কথা বলবে, আর ইন্টারনেট কোম্পানি কিছুই জানবে না।", w: ["দুটি অফিস, এক ইন্টারনেট", "PC: উত্তর নেই", "Tunnel-এর দুই মাথা", "PC দুটি পৌঁছায়"] }
      ],
      steps: [
        { t: "ডিভাইসগুলি জুড়ুন", do: ["তিনটি 2911 router আর দুটি PC রাখুন।", "Router0-র Gig0/1 জুড়ুন Router1-এর Gig0/0-তে, আর Router1-এর Gig0/1 জুড়ুন Router2-র Gig0/1-এ।", "PC-দের বাইরের দুটি router-এর Gig0/0-তে জুড়ুন।"], why: "বাঁ দিকে প্রধান অফিস, ডান দিকে শাখা। মাঝের router হলো ইন্টারনেট।" },
        { t: "PC0-র ঠিকানা", do: ["PC0: 192.168.1.10, gateway 192.168.1.1।"], why: "এটি ব্যক্তিগত ঠিকানা। এটি শুধু প্রধান অফিসে চলে।" },
        { t: "PC1-এর ঠিকানা", do: ["PC1: 192.168.2.10, gateway 192.168.2.1।"], why: "শাখার ব্যক্তিগত নেটওয়ার্ক আলাদা। যে দুটি অফিস জুড়বেন তাদের নেটওয়ার্ক এক হওয়া চলবে না।" },
        { t: "প্রধান অফিস", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "Gig0/0 ভেতরে, Gig0/1 বাইরে, সর্বজনীন ঠিকানা নিয়ে। HQ মানে headquarters, প্রধান অফিস।" },
        { t: "ইন্টারনেট কোম্পানি", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "এই router ব্যক্তিগত নেটওয়ার্কের কোনো পথ পায় না। এই ধাপের পরে আমরা এটিকে আর ছুঁই না।" },
        { t: "শাখা", do: ["Router2-তে কমান্ডগুলো লিখুন।"], why: "দ্বিতীয় অফিসের জন্যও একই, তার নিজের সর্বজনীন ঠিকানা নিয়ে।" },
        { t: "PC দুটি একে অন্যকে পায় না", do: ["PC0 থেকে PC1-কে ping করুন।"], why: "চারটিই হারিয়েছে। প্রধান অফিস বার্তাটি ইন্টারনেট কোম্পানিকে পাঠায়। সেখানেই তা শেষ, কারণ ইন্টারনেটে 192.168.2.0-কে কেউ চেনে না।", say: ["নমস্কার, PC1!", "আমি চিনি না। তুমি দেখো।"] },
        { t: "কিন্তু সর্বজনীন ঠিকানা চলে", do: ["Router0 থেকে শাখার router-কে ping করুন।"], why: "দুটি router ইন্টারনেটে একে অন্যকে পায়। Tunnel-এর এটুকুই লাগে। do শব্দটি দিয়ে সেটিং থেকে না বেরিয়েই কমান্ড চালানো যায়।" },
        { t: "Tunnel-এর প্রথম মাথা", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "Source হলো আমাদের নিজের বাইরের পোর্ট, destination হলো শাখার সর্বজনীন ঠিকানা। শেষের পথটি বলে: শাখার নেটওয়ার্ক tunnel-এর পেছনে।" },
        { t: "দ্বিতীয় মাথা", do: ["Router2-তে কমান্ডগুলো লিখুন।"], why: "এখানে সব উল্টো। এক দিকের destination হলো অন্য দিকের source।" },
        { t: "Tunnel দেখুন", do: ["Router2-তে কমান্ডটি লিখুন।"], why: "Up আর up। দুটি সর্বজনীন ঠিকানা আর GRE/IP লেখাটি দেখা যায়। 1476 হলো ভেতরের জায়গা: 1500-এর মধ্যে 24 byte খাম নিজেই নেয়।" },
        { t: "অফিস দুটি জুড়ে গেল", do: ["PC0 থেকে PC1-কে ping করুন। একেবারে প্রথম বার্তাগুলি হারাতে পারে, তখন আবার ping করুন।", "tracert দিয়ে পথটি দেখুন।"], why: "চারটির মধ্যে চারটি। আর পথটি দেখুন: আমাদের router-এর ঠিক পরেই 172.16.0.2। ইন্টারনেট কোম্পানিকে দেখা যায় না, কারণ সে শুধু খাম দেখে।", say: ["নমস্কার, PC1!", "খামে ভরা হলো।", "আমি শুধু খামটি পড়ি।", "খোলা হলো। PC1, তোমার জন্য।", "এই যে আমার উত্তর।", "আবার ভরা হলো।", "প্রধান অফিসের দিকে।", "খোলা হলো। আপনার উত্তর।"] },
        { t: "প্রধান অফিসের table", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "Tunnel0 সেখানে সাধারণ পোর্টের মতোই আছে। 192.168.2.0 নেটওয়ার্ক যায় 172.16.0.2 দিয়ে, বাকি সব ইন্টারনেটে।" },
        { t: "ইন্টারনেট কোম্পানি কিছু জানে না", do: ["Router1-এ কমান্ডটি লিখুন।"], why: "এখানে শুধু দুটি সর্বজনীন নেটওয়ার্ক। 192.168 নেই, 172.16-ও নেই। তবু দুই অফিসের বার্তা এই router দিয়েই যায়।" }
      ],
      fix: [["Tunnel0 up, কিন্তু ping চলে না", "পথ দেখুন: প্রতিটি দিকে অন্য দিকের নেটওয়ার্কের ip route লাগে, tunnel-এর ঠিকানা দিয়ে।"], ["Tunnel-এর line protocol down", "tunnel source আর tunnel destination দেখুন। Source পোর্ট up থাকতে হবে, আর destination পর্যন্ত পথ থাকতে হবে।"], ["Tunnel বারবার চালু আর বন্ধ হয়", "Router tunnel-এর destination-এ tunnel দিয়েই যেতে চায়। সর্বজনীন ঠিকানা সবসময় আসল পোর্ট দিয়ে যেতে হবে।"], ["ছোট ping চলে, বড় page চলে না", "খামের জায়গা লাগে। আসল router-এ tunnel-এ ip mtu 1400 আর ip tcp adjust-mss 1360 লিখুন।"]],
      quiz: ["অচেনা কেউ ইন্টারনেট কোম্পানির লাইনে আড়ি পাতছে। সে কি আমাদের GRE tunnel-এর বার্তা পড়তে পারে?", "হ্যাঁ। GRE শুধু ভরে দেয়, তালা দেয় না। তার জন্য ওপরে IPsec লাগে।"],
      test: [
        { q: "GRE কী করে?", o: ["একটি packet-কে আরেকটি packet-এ ভরে", "সবকিছু encrypt করে", "ঠিকানা দেয়"], w: "এটি চিঠির ওপরের খাম।" },
        { q: "tunnel destination-এ কোন ঠিকানা লেখেন?", o: ["PC1-এর ঠিকানা", "অন্য router-এর সর্বজনীন ঠিকানা", "172.16.0.2"], w: "খামে সেই ঠিকানাই লাগে যা ইন্টারনেট চেনে।" },
        { q: "tracert-এ ইন্টারনেট কোম্পানি দেখা যায় না কেন?", o: ["সেটি বন্ধ", "সেটি খুব দ্রুত", "সে শুধু খাম দেখে"], w: "ভেতরের packet পথে বদলায় না।" },
        { q: "কেমন নেটওয়ার্ক জুড়তে পারেন?", o: ["দুটি আলাদা", "দুটি একই", "শুধু সর্বজনীন"], w: "দুই অফিসেই 192.168.1.0 থাকলে router বুঝত না কোথায় পাঠাবে।" },
        { q: "গোপন data-র জন্য কী যোগ করেন?", o: ["আরেকটি GRE", "IPsec", "লম্বা কেবল"], w: "IPsec তালা দেয়, GRE শুধু ভরে।" }
      ],
      ask: [
        ["GRE-র protocol নম্বর কত?", "IP protocol 47। এটি TCP বা UDP কোনোটিই ব্যবহার করে না, তাই এর পোর্ট নেই।"],
        ["IPsec-এ tunnel mode তো আছেই, তবে GRE কেন?", "পুরোনো IPsec শুধু unicast IP বয়। GRE multicast আর broadcast-ও বয়, তাই OSPF আর EIGRP-এর মতো routing protocol তার ভেতরে চলে। এজন্যই দুটিকে মিলিয়ে GRE over IPsec বানানো হয়।"],
        ["GRE tunnel-এর MTU কত?", "1476 byte। নতুন IP header নেয় 20 byte আর GRE header 4 byte।"],
        ["Recursive routing কী?", "Tunnel-এর destination-এর সেরা পথ tunnel দিয়েই যায়। Router এটি ধরে ফেলে tunnel বন্ধ করে। সর্বজনীন ঠিকানার বাঁধা পথ এটি আটকায়।"],
        ["অন্য মাথা চলে গেলে router কীভাবে জানে?", "নিজে থেকে জানে না। Tunnel-এ keepalive চালু করতে হয়, বা routing protocol হারানো neighbor-কে ধরে ফেলে।"],
        ["DMVPN কী?", "অনেক tunnel নিজে থেকে বানানোর উপায়। এতে multipoint GRE, NHRP আর IPsec থাকে, যাতে শাখাগুলি সরাসরি কথা বলতে পারে।"]
      ]
    }
  };
}
