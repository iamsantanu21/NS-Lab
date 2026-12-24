{
  const D = ["PC0", "PC1", "Router0", "Router1", "link", "PC0.ip", "PC1.ip"];
  const A = "0030.A3C1.91A4", B = "000A.F36A.7E22", IA = "2001:DB8:1::10", IB = "2001:DB8:2::10", A4 = "192.168.1.10", B4 = "192.168.2.10";
  const R00 = "00E0.B06C.D301", R01 = "00E0.B06C.D302", R10 = "0005.5EBD.2E01", R11 = "0005.5EBD.2E02";
  const Q = ["PC0", "PC1"], R = ["PC1", "PC0"];
  window.LAB = {
    title: "Dual stack and IPv6 tunnelling",
    goal: "Use old and new addresses side by side, and carry IPv6 through a part that speaks only IPv4.",
    example: "Your car cannot swim. But it can drive onto a ferry, cross the river, and drive on at the other side.",
    need: "The network of Lab 40: two 2911 routers and two PCs",
    file: "42-dual-stack.pkt", audio: true, z: .72,
    nodes: { PC0: { x: 85, y: 176, ip: A4, mac: A }, Router0: { x: 260, y: 130, kind: "router", mac: R00 }, Router1: { x: 440, y: 130, kind: "router", mac: R10 }, PC1: { x: 610, y: 176, ip: B4, mac: B } },
    links: [["PC0", "Router0"], ["Router0", "Router1"], ["Router1", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "The whole world cannot change from the old addresses to the new ones in one night. For many years both must work. Some places already speak IPv6, others only IPv4. So we need two tricks. The first is to speak both languages. The second is a tunnel.", w: ["Change all in one night", "Speak both languages", "Go through a tunnel"],
        draw: [{ k: "row", x: 110, y: 95, no: true, t: 0, at: 2 }, { k: "row", x: 110, y: 185, t: 1, at: 13 }, { k: "row", x: 110, y: 275, t: 2, at: 16 }] },
      { t: "The person with two languages", say: "Think of a shop at a border. The seller speaks two languages. A customer from the left side speaks the first one, and a customer from the right side speaks the second one. The seller answers each of them in the right language. Nobody has to learn anything new.", w: ["Seller", "Hello!", "Namaste!", "Two languages, one person"],
        draw: [{ k: "house", x: 320, y: 150, t: 0, at: .5 }, { k: "say", x: 130, y: 140, t: 1, at: 4 }, { k: "say", x: 510, y: 140, t: 2, at: 8 }, { k: "row", x: 160, y: 310, t: 3, at: 11 }] },
      { t: "Dual stack", say: "In a network this is called dual stack. Every PC and every router gets two addresses, an old one and a new one. The two do not disturb each other. If the other side knows IPv6, they talk with IPv6. If not, they take IPv4.", w: ["PC0", "IPv4: 192.168.1.10", "IPv6: 2001:DB8:1::10"],
        draw: [{ k: "pc", x: 170, y: 160, t: 0, at: .5 }, { k: "part", x: 430, y: 120, w: 330, h: 62, t: 1, at: 4 }, { k: "part", x: 430, y: 205, w: 330, h: 62, key: 1, t: 2, at: 6 }] },
      { t: "The car on the ferry", say: "Now the harder case. Between the two sides there is a part that knows only IPv4. Think of a car and a river. The car cannot swim. So it drives onto a ferry. The ferry crosses the river, and on the other side the car drives on. For the river there was only a ferry. It did not see the car.", w: ["Left side", "River", "Right side", "The car travels inside the ferry"],
        draw: [{ k: "part", x: 120, y: 130, w: 150, h: 76, t: 0, at: 1 }, { k: "part", x: 320, y: 130, w: 180, h: 76, key: 1, t: 1, at: 5 }, { k: "part", x: 525, y: 130, w: 160, h: 76, t: 2, at: 7 }, { k: "go", x: 120, y: 215, x2: 525, y2: 215, icon: "box", at: 11 }, { k: "row", x: 130, y: 300, t: 3, at: 14 }] },
      { t: "The tunnel", say: "The router at the edge does the same. It takes the IPv6 packet and puts it whole into an IPv4 packet. The middle carries this like any other. The second router takes the packet out again. For the IPv6 packet the whole way looks like one single step.", w: ["R0", "R1", "IPv4", "IPv6 inside", "Pack, carry, unpack"],
        draw: [{ k: "line", x: 170, y: 110, x2: 470, y2: 110, at: .8 }, { k: "part", x: 110, y: 110, w: 100, h: 64, t: 0, at: .4 }, { k: "part", x: 530, y: 110, w: 100, h: 64, t: 1, at: .6 }, { k: "part", x: 200, y: 210, w: 110, h: 60, t: 2, at: 4 }, { k: "part", x: 370, y: 210, w: 210, h: 60, key: 1, t: 3, at: 5 }, { k: "row", x: 170, y: 310, t: 4, at: 10 }] },
      { t: "Our plan", say: "We give the IPv6 network of Lab 40 also IPv4 addresses. Then we take IPv6 away from the cable between the routers, so the new addresses stop working. At the end we build a tunnel, and they work again.", w: ["Add IPv4 everywhere", "Both pings work", "The middle: only IPv4", "Build the tunnel"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, no: true, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 40", img: "01-network", hi: [26, 222, 366, 228], show: D, do: ["Open the file 40-ipv6.pkt.", "Save it under a new name, for example 42-dual-stack.pkt."], why: "This network has only IPv6 addresses so far. Everything works, but only with the new language." },
      { t: "IPv4 on Router0", img: "02-ipv4-r0", hi: [418, 486, 512, 78], show: D, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\ninterface g0/0\nip address 192.168.1.1 255.255.255.0\ninterface g0/1\nip address 10.0.0.1 255.255.255.0\nip route 192.168.2.0 255.255.255.0 10.0.0.2\nend", why: "We do not delete the IPv6 addresses. One port can carry both kinds at the same time." },
      { t: "IPv4 on Router1", img: "03-ipv4-r1", hi: [418, 486, 512, 78], show: D, do: ["Type the commands on Router1."], cmd: "enable\nconfigure terminal\ninterface g0/0\nip address 192.168.2.1 255.255.255.0\ninterface g0/1\nip address 10.0.0.2 255.255.255.0\nip route 192.168.1.0 255.255.255.0 10.0.0.1\nend", why: "IPv4 needs its own way in the table. The IPv6 way does not help it. They are two separate worlds in one box." },
      { t: "PC0 gets a second address", img: "04-pc0", hi: [420, 198, 652, 236], show: D, do: ["Open PC0, Desktop, IP Configuration.", "Type the IPv4 address 192.168.1.10 and the gateway 192.168.1.1."], why: "Look at the picture: IPv4 above, IPv6 below. This is dual stack. The PC speaks both languages now." },
      { t: "PC1 too", img: "05-pc1", hi: [420, 198, 652, 236], show: D, do: ["Give PC1 the address 192.168.2.10 and the gateway 192.168.2.1."], why: "Both ends must speak the same language. If only one side has IPv6, the two use IPv4." },
      { t: "Both pings work", img: "06-both", hi: [421, 238, 430, 234], show: D, do: ["Send two pings from PC0 to PC1, first with the old address, then with the new one."], cmd: "ping 192.168.2.10\nping 2001:db8:2::10", why: "The same PC, the same cable, two languages. In the first ping some messages are lost, because the devices still look for each other's hardware address.",
        flow: [["PC0", "Router0", "ICMP", "Hello in IPv4!", "req", Q, [A, R00, 128, A4, B4]], ["PC0", "Router0", "ICMP", "And hello in IPv6!", "req", Q, [A, R00, 128, IA, IB]]] },
      { t: "The middle forgets IPv6", img: "07-remove0", hi: [418, 514, 512, 50], show: D, do: ["Type the commands on Router0."], cmd: "configure terminal\nno ipv6 route 2001:db8:2::/64 2001:db8:12::2\ninterface g0/1\nno ipv6 address\nend", why: "In real life the middle often belongs to another company, and it knows only IPv4. We play this here." },
      { t: "The same on Router1", img: "08-remove1", hi: [418, 514, 512, 50], show: D, do: ["Type the commands on Router1."], cmd: "configure terminal\nno ipv6 route 2001:db8:1::/64 2001:db8:12::1\ninterface g0/1\nno ipv6 address\nend", why: "Now the cable between the routers has only IPv4 addresses." },
      { t: "IPv6 stops at the river", img: "09-fails", hi: [421, 349, 560, 302], show: D, do: ["Send both pings from PC0 again."], cmd: "ping 192.168.2.10\nping 2001:db8:2::10", why: "IPv4 works, four out of four. IPv6 fails: Destination host unreachable. Router0 does not know any way for the new address.",
        flow: [["PC0", "Router0", "ICMP", "To 2001:DB8:2::10, please.", "req", Q, [A, R00, 128, IA, IB]], ["Router0", "PC0", "ICMP", "Sorry, I have no way there.", "rep", ["Router0", "PC0", "Destination unreachable (type 1)"], [R00, A, 255, "2001:DB8:1::1", IA]]] },
      { t: "The tunnel on Router0", img: "10-tunnel0", hi: [418, 402, 638, 162], show: D, do: ["Type the commands on Router0."], cmd: "configure terminal\ninterface tunnel 0\nipv6 address 2001:db8:100::1/64\ntunnel source g0/1\ntunnel destination 10.0.0.2\ntunnel mode ipv6ip\nipv6 route 2001:db8:2::/64 2001:db8:100::2\nend\nwrite memory", why: "Tunnel 0 is a port that you cannot touch. The source and the destination are IPv4, that is the ferry. The address inside is IPv6. The last line sends network 2 into the tunnel." },
      { t: "The tunnel on Router1", img: "11-tunnel1", hi: [418, 402, 638, 162], show: D, do: ["Type the commands on Router1. Destination and addresses are the other way round."], cmd: "configure terminal\ninterface tunnel 0\nipv6 address 2001:db8:100::2/64\ntunnel source g0/1\ntunnel destination 10.0.0.1\ntunnel mode ipv6ip\nipv6 route 2001:db8:1::/64 2001:db8:100::1\nend\nwrite memory", why: "A tunnel has two ends. Each end must point to the IPv4 address of the other one." },
      { t: "Look at the tunnel", img: "12-show", hi: [418, 290, 638, 134], show: D, do: ["Type the command on Router0."], cmd: "show interface tunnel 0", why: "Tunnel 0 is up. Below you see from where to where it goes, and what kind it is: IPv6 inside IPv4." },
      { t: "IPv6 crosses the river", img: "13-works", hi: [421, 377, 430, 246], show: D, do: ["Send the IPv6 ping from PC0 again and look at the way."], cmd: "ping 2001:db8:2::10\ntracert 2001:db8:2::10", why: "Four answers. The trace shows the tunnel as one step, 2001:DB8:100::2. The IPv4 addresses in the middle are not in the list. The car did not see the river.",
        flow: [["PC0", "Router0", "ICMP", "To network 2, please.", "req", Q, [A, R00, 128, IA, IB]], ["Router0", "Router1", "IPv6", "I pack it into IPv4.", "req", ["Router0", "Router1", "ICMPv6: " + IA + " → " + IB], [R01, R11, 255, "10.0.0.1", "10.0.0.2"]], ["Router1", "PC1", "ICMP", "Unpacked. PC1, this is for you.", "req", Q, [R10, B, 126, IA, IB]], ["PC1", "Router1", "ICMP", "I am here!", "rep", R, [B, R10, 128, IB, IA]], ["Router1", "Router0", "IPv6", "Into the tunnel again.", "rep", ["Router1", "Router0", "ICMPv6: " + IB + " → " + IA], [R11, R01, 255, "10.0.0.2", "10.0.0.1"]], ["Router0", "PC0", "ICMP", "Here is your answer.", "rep", R, [R00, A, 126, IB, IA]]] }
    ],
    fix: [["The tunnel is down", "The routers must reach each other with IPv4 first. Ping 10.0.0.2 from Router0. Then check tunnel source and tunnel destination."], ["The tunnel is up, but the ping fails", "The IPv6 way through the tunnel is missing on one side. Look for it with show ipv6 route on both routers."], ["IPv6 is not possible at the tunnel", "Type ipv6 unicast-routing on the router, and tunnel mode ipv6ip at the tunnel."], ["Only IPv4 works between the PCs", "Check that both PCs have an IPv6 address and an IPv6 gateway, in the lower half of the window."]],
    quiz: ["Between two offices with IPv6 there is a provider that knows only IPv4. What do you build?", "A tunnel. The router puts the IPv6 packet into an IPv4 packet, and the other router takes it out."],
    test: [
      { q: "What does dual stack mean?", o: ["Two PCs on one desk", "IPv4 and IPv6 at the same time on one device", "Two cables to one switch"], a: 1, w: "Every device has two addresses and speaks both languages." },
      { q: "What is inside the packet in our tunnel?", o: ["A whole IPv6 packet", "Only a password", "A hardware address"], a: 0, w: "The IPv6 packet travels complete inside an IPv4 packet." },
      { q: "Which address do you type for tunnel destination?", o: ["The IPv6 address of PC1", "The own address", "The IPv4 address of the other router"], a: 2, w: "The ferry needs a harbour in the IPv4 world." },
      { q: "How many steps is the tunnel in the trace?", o: ["One", "Three", "Ten"], a: 0, w: "For the packet inside, the whole tunnel is one single step." },
      { q: "Does an IPv4 way help an IPv6 packet?", o: ["Yes, always", "No, each has its own table", "Only at night"], a: 1, w: "That is why the IPv6 ping failed although IPv4 worked." }
    ],
    ask: [
      ["Which ways are there to move from IPv4 to IPv6?", "Dual stack, tunnels and translation, for example NAT64. Dual stack is the first choice. Tunnels cross parts with only IPv4. Translation lets IPv6-only devices reach IPv4 servers."],
      ["What is a 6in4 tunnel?", "A tunnel that you configure by hand. It carries IPv6 directly in IPv4 with the protocol number 41. On Cisco it is tunnel mode ipv6ip."],
      ["What does a tunnel cost?", "At least 20 bytes more per packet for the extra IPv4 header. So the biggest packet inside is smaller, for example 1480 instead of 1500 bytes."],
      ["Which address does a dual stack computer use first?", "Normally IPv6, if DNS gives an AAAA record and the way works. Browsers try both quickly and take the faster one. This is called Happy Eyeballs."],
      ["What is a disadvantage of dual stack?", "You run two networks at once: two address plans, two routing tables, two sets of security rules. And you still need IPv4 addresses."],
      ["Is a tunnel like this safe?", "No. It only packs, it does not encrypt. For secret data you add IPsec."]
    ],
    hi: {
      title: "Dual stack और IPv6 tunnel", goal: "पुराने और नए पते साथ-साथ चलाएँ, और IPv6 को ऐसे हिस्से से पार कराएँ जो सिर्फ़ IPv4 जानता है।",
      example: "आपकी कार तैर नहीं सकती। पर वह नाव पर चढ़ सकती है, नदी पार कर सकती है, और दूसरी तरफ़ फिर चल सकती है।", need: "लैब 40 का नेटवर्क: दो 2911 router और दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पूरी दुनिया एक रात में पुराने पतों से नए पतों पर नहीं जा सकती। कई साल तक दोनों को चलना होगा। कुछ जगहें IPv6 बोलती हैं, कुछ सिर्फ़ IPv4। इसलिए हमें दो तरकीबें चाहिए। पहली, दोनों भाषाएँ बोलना। दूसरी, एक tunnel।", w: ["एक रात में सब बदलना", "दोनों भाषाएँ बोलें", "Tunnel से जाएँ"] },
        { t: "दो भाषाओं वाला इंसान", say: "सीमा पर एक दुकान सोचिए। दुकानदार दो भाषाएँ बोलता है। बाईं तरफ़ का ग्राहक पहली भाषा बोलता है, और दाईं तरफ़ का दूसरी। दुकानदार हर एक को उसी की भाषा में जवाब देता है। किसी को कुछ नया नहीं सीखना पड़ता।", w: ["दुकान", "Hello!", "नमस्ते!", "दो भाषाएँ, एक इंसान"] },
        { t: "Dual stack", say: "नेटवर्क में इसे dual stack कहते हैं। हर PC और हर router को दो पते मिलते हैं, एक पुराना और एक नया। दोनों एक-दूसरे को परेशान नहीं करते। सामने वाला IPv6 जानता हो, तो बात IPv6 में होती है। नहीं तो IPv4 में।", w: ["PC0", "IPv4: 192.168.1.10", "IPv6: 2001:DB8:1::10"] },
        { t: "नाव पर कार", say: "अब मुश्किल हालत। दोनों तरफ़ के बीच एक हिस्सा है जो सिर्फ़ IPv4 जानता है। एक कार और एक नदी सोचिए। कार तैर नहीं सकती। इसलिए वह नाव पर चढ़ती है। नाव नदी पार करती है, और दूसरी तरफ़ कार फिर चल पड़ती है। नदी ने सिर्फ़ नाव देखी। उसने कार नहीं देखी।", w: ["बायाँ किनारा", "नदी", "दायाँ किनारा", "कार नाव के अंदर जाती है"] },
        { t: "Tunnel", say: "किनारे वाला router भी यही करता है। वह IPv6 के packet को पूरा उठाकर IPv4 के packet में रख देता है। बीच वाला हिस्सा इसे किसी भी दूसरे packet की तरह ले जाता है। दूसरा router उसे फिर बाहर निकालता है। IPv6 के packet को पूरा रास्ता एक ही कदम लगता है।", w: ["R0", "R1", "IPv4", "अंदर IPv6", "भरो, ले जाओ, निकालो"] },
        { t: "हमारी योजना", say: "हम लैब चालीस के IPv6 नेटवर्क को IPv4 पते भी देंगे। फिर router के बीच की केबल से IPv6 हटा देंगे, तो नए पते चलना बंद कर देंगे। आख़िर में हम tunnel बनाएँगे, और वे फिर चलेंगे।", w: ["सब जगह IPv4 जोड़ें", "दोनों ping चलते हैं", "बीच में सिर्फ़ IPv4", "Tunnel बनाएँ"] }
      ],
      steps: [
        { t: "लैब 40 का नेटवर्क खोलें", do: ["फ़ाइल 40-ipv6.pkt खोलें।", "इसे नए नाम से सेव करें, जैसे 42-dual-stack.pkt।"], why: "इस नेटवर्क में अभी सिर्फ़ IPv6 पते हैं। सब चलता है, पर सिर्फ़ नई भाषा में।" },
        { t: "Router0 पर IPv4", do: ["Router0 पर कमांड लिखें।"], why: "हम IPv6 पते नहीं हटाते। एक ही पोर्ट पर दोनों तरह के पते साथ रह सकते हैं।" },
        { t: "Router1 पर IPv4", do: ["Router1 पर कमांड लिखें।"], why: "IPv4 को table में अपना रास्ता चाहिए। IPv6 का रास्ता उसके काम नहीं आता। ये एक ही डिब्बे में दो अलग दुनिया हैं।" },
        { t: "PC0 को दूसरा पता", do: ["PC0 खोलें, Desktop, IP Configuration।", "IPv4 पता 192.168.1.10 और gateway 192.168.1.1 लिखें।"], why: "तस्वीर देखें: ऊपर IPv4, नीचे IPv6। यही dual stack है। अब PC दोनों भाषाएँ बोलता है।" },
        { t: "PC1 को भी", do: ["PC1 को पता 192.168.2.10 और gateway 192.168.2.1 दें।"], why: "दोनों सिरों को एक ही भाषा बोलनी होगी। सिर्फ़ एक तरफ़ IPv6 हो, तो दोनों IPv4 में बात करते हैं।" },
        { t: "दोनों ping चलते हैं", do: ["PC0 से PC1 को दो ping भेजें, पहले पुराने पते से, फिर नए पते से।"], why: "वही PC, वही केबल, दो भाषाएँ। पहले ping में कुछ संदेश खो जाते हैं, क्योंकि डिवाइस अभी एक-दूसरे का हार्डवेयर पता ढूँढ रहे हैं।", say: ["IPv4 में नमस्ते!", "और IPv6 में भी नमस्ते!"] },
        { t: "बीच वाला IPv6 भूल गया", do: ["Router0 पर कमांड लिखें।"], why: "असल में बीच का हिस्सा अक्सर दूसरी कंपनी का होता है, और वह सिर्फ़ IPv4 जानता है। हम यहाँ यही दिखा रहे हैं।" },
        { t: "Router1 पर भी यही", do: ["Router1 पर कमांड लिखें।"], why: "अब router के बीच की केबल पर सिर्फ़ IPv4 पते हैं।" },
        { t: "IPv6 नदी पर रुक गया", do: ["PC0 से दोनों ping फिर भेजें।"], why: "IPv4 चलता है, चार में से चार। IPv6 नहीं चलता: Destination host unreachable। Router0 को नए पते का कोई रास्ता नहीं पता।", say: ["2001:DB8:2::10 तक जाना है।", "माफ़ करें, वहाँ का रास्ता नहीं है।"] },
        { t: "Router0 पर tunnel", do: ["Router0 पर कमांड लिखें।"], why: "Tunnel 0 ऐसा पोर्ट है जिसे आप छू नहीं सकते। Source और destination IPv4 के हैं, यही नाव है। अंदर का पता IPv6 का है। आख़िरी लाइन नेटवर्क 2 को tunnel में भेजती है।" },
        { t: "Router1 पर tunnel", do: ["Router1 पर कमांड लिखें। यहाँ destination और पते उलटे हैं।"], why: "Tunnel के दो सिरे होते हैं। हर सिरे को दूसरे का IPv4 पता बताना होता है।" },
        { t: "Tunnel को देखें", do: ["Router0 पर कमांड लिखें।"], why: "Tunnel 0 चालू है। नीचे दिखता है कि वह कहाँ से कहाँ जाता है, और किस तरह का है: IPv4 के अंदर IPv6।" },
        { t: "IPv6 ने नदी पार की", do: ["PC0 से IPv6 वाला ping फिर भेजें और रास्ता देखें।"], why: "चार जवाब। Trace में tunnel एक ही कदम है, 2001:DB8:100::2। बीच के IPv4 पते सूची में नहीं हैं। कार ने नदी देखी ही नहीं।", say: ["नेटवर्क 2 के लिए है।", "मैं इसे IPv4 में बंद करता हूँ।", "खोल दिया। PC1, यह तुम्हारे लिए है।", "मैं यहाँ हूँ!", "फिर से tunnel में।", "यह रहा आपका जवाब।"] }
      ],
      fix: [["Tunnel बंद है", "पहले router को IPv4 से एक-दूसरे तक पहुँचना चाहिए। Router0 से 10.0.0.2 को ping करें। फिर tunnel source और tunnel destination जाँचें।"], ["Tunnel चालू है, पर ping नहीं चलता", "एक तरफ़ tunnel से जाने वाला IPv6 रास्ता नहीं है। दोनों router पर show ipv6 route से देखें।"], ["Tunnel पर IPv6 नहीं चलता", "Router पर ipv6 unicast-routing लिखें, और tunnel पर tunnel mode ipv6ip।"], ["PC के बीच सिर्फ़ IPv4 चलता है", "देखें कि दोनों PC पर IPv6 पता और IPv6 gateway हैं, खिड़की के निचले हिस्से में।"]],
      quiz: ["IPv6 वाले दो दफ़्तरों के बीच एक कंपनी है जो सिर्फ़ IPv4 जानती है। आप क्या बनाएँगे?", "एक tunnel। Router IPv6 के packet को IPv4 के packet में रखता है, और दूसरा router उसे बाहर निकालता है।"],
      test: [
        { q: "Dual stack का मतलब क्या है?", o: ["एक मेज़ पर दो PC", "एक डिवाइस पर IPv4 और IPv6 साथ-साथ", "एक switch में दो केबल"], w: "हर डिवाइस के दो पते हैं और वह दोनों भाषाएँ बोलता है।" },
        { q: "हमारे tunnel के packet के अंदर क्या है?", o: ["एक पूरा IPv6 packet", "सिर्फ़ पासवर्ड", "एक हार्डवेयर पता"], w: "IPv6 का packet पूरा का पूरा IPv4 packet के अंदर जाता है।" },
        { q: "Tunnel destination में कौन-सा पता लिखते हैं?", o: ["PC1 का IPv6 पता", "अपना ही पता", "दूसरे router का IPv4 पता"], w: "नाव को IPv4 की दुनिया में एक किनारा चाहिए।" },
        { q: "Trace में tunnel कितने कदम का है?", o: ["एक", "तीन", "दस"], w: "अंदर के packet के लिए पूरा tunnel एक ही कदम है।" },
        { q: "क्या IPv4 का रास्ता IPv6 packet के काम आता है?", o: ["हाँ, हमेशा", "नहीं, दोनों की अपनी table है", "सिर्फ़ रात में"], w: "इसीलिए IPv4 चलने पर भी IPv6 का ping नहीं चला।" }
      ],
      ask: [
        ["IPv4 से IPv6 पर जाने के कौन-से तरीक़े हैं?", "Dual stack, tunnel और translation, जैसे NAT64। पहली पसंद dual stack है। Tunnel सिर्फ़ IPv4 वाले हिस्से पार कराते हैं। Translation से सिर्फ़ IPv6 वाले डिवाइस IPv4 server तक पहुँचते हैं।"],
        ["6in4 tunnel क्या है?", "हाथ से बनाया गया tunnel। यह IPv6 को सीधे IPv4 में ले जाता है, protocol नंबर 41 के साथ। Cisco पर यह tunnel mode ipv6ip है।"],
        ["Tunnel की क़ीमत क्या है?", "हर packet में कम से कम 20 byte ज़्यादा, नए IPv4 header के लिए। इसलिए अंदर का सबसे बड़ा packet छोटा होता है, जैसे 1500 की जगह 1480 byte।"],
        ["Dual stack वाला कंप्यूटर पहले कौन-सा पता लेता है?", "आम तौर पर IPv6, अगर DNS से AAAA record मिले और रास्ता चले। Browser दोनों को जल्दी से आज़माते हैं और तेज़ वाला लेते हैं। इसे Happy Eyeballs कहते हैं।"],
        ["Dual stack की कमी क्या है?", "आप एक साथ दो नेटवर्क चलाते हैं: दो पता-योजनाएँ, दो routing table, सुरक्षा के दो नियम-समूह। और IPv4 पते फिर भी चाहिए।"],
        ["क्या ऐसा tunnel सुरक्षित है?", "नहीं। यह सिर्फ़ बंद करता है, encrypt नहीं करता। गुप्त data के लिए IPsec जोड़ते हैं।"]
      ]
    },
    bn: {
      title: "Dual stack আর IPv6 tunnel", goal: "পুরোনো আর নতুন ঠিকানা পাশাপাশি চালান, আর IPv6-কে এমন অংশ পার করান যা শুধু IPv4 জানে।",
      example: "আপনার গাড়ি সাঁতার কাটতে পারে না। কিন্তু সে ফেরিতে উঠতে পারে, নদী পার হতে পারে, আর ওপারে আবার চলতে পারে।", need: "ল্যাব 40-এর নেটওয়ার্ক: দুটি 2911 router আর দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "গোটা পৃথিবী এক রাতে পুরোনো ঠিকানা থেকে নতুন ঠিকানায় যেতে পারে না। অনেক বছর দুটোকেই চলতে হবে। কিছু জায়গা IPv6 বলে, কিছু শুধু IPv4। তাই আমাদের দুটি কৌশল চাই। প্রথমটি হলো দুটি ভাষাই বলা। দ্বিতীয়টি একটি tunnel।", w: ["এক রাতে সব বদলানো", "দুটি ভাষাই বলুন", "Tunnel দিয়ে যান"] },
        { t: "দুই ভাষার মানুষ", say: "সীমান্তের একটি দোকান ভাবুন। দোকানদার দুটি ভাষা বলেন। বাঁ দিকের ক্রেতা প্রথম ভাষাটি বলে, আর ডান দিকের ক্রেতা দ্বিতীয়টি। দোকানদার প্রত্যেককে তার নিজের ভাষায় উত্তর দেন। কাউকে নতুন কিছু শিখতে হয় না।", w: ["দোকান", "Hello!", "নমস্কার!", "দুটি ভাষা, একজন মানুষ"] },
        { t: "Dual stack", say: "নেটওয়ার্কে একে বলে dual stack। প্রতিটি PC আর প্রতিটি router দুটি ঠিকানা পায়, একটি পুরোনো আর একটি নতুন। দুটি একে অন্যকে বিরক্ত করে না। অন্য দিক IPv6 জানলে কথা হয় IPv6-এ। না জানলে IPv4-এ।", w: ["PC0", "IPv4: 192.168.1.10", "IPv6: 2001:DB8:1::10"] },
        { t: "ফেরিতে গাড়ি", say: "এবার কঠিন অবস্থা। দুই দিকের মাঝে একটি অংশ আছে যা শুধু IPv4 জানে। একটি গাড়ি আর একটি নদী ভাবুন। গাড়ি সাঁতার কাটতে পারে না। তাই সে ফেরিতে ওঠে। ফেরি নদী পার হয়, আর ওপারে গাড়ি আবার চলে। নদী শুধু ফেরিটি দেখেছে। গাড়িটি দেখেনি।", w: ["বাঁ পার", "নদী", "ডান পার", "গাড়ি যায় ফেরির ভেতরে"] },
        { t: "Tunnel", say: "কিনারার router-ও তাই করে। সে IPv6-এর packet-টি পুরো তুলে একটি IPv4 packet-এ ভরে। মাঝের অংশ এটিকে অন্য যে কোনো packet-এর মতোই নিয়ে যায়। দ্বিতীয় router আবার সেটি বের করে। IPv6-এর packet-এর কাছে পুরো পথটি একটিই ধাপ।", w: ["R0", "R1", "IPv4", "ভেতরে IPv6", "ভরো, নিয়ে যাও, বের করো"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা ল্যাব চল্লিশের IPv6 নেটওয়ার্ককে IPv4 ঠিকানাও দেব। তারপর router-দের মাঝের কেবল থেকে IPv6 সরাব, তখন নতুন ঠিকানা আর চলবে না। শেষে একটি tunnel বানাব, আর সেগুলি আবার চলবে।", w: ["সব জায়গায় IPv4 দিন", "দুটি ping-ই চলে", "মাঝখানে শুধু IPv4", "Tunnel বানান"] }
      ],
      steps: [
        { t: "ল্যাব 40-এর নেটওয়ার্ক খুলুন", do: ["40-ipv6.pkt ফাইলটি খুলুন।", "এটি নতুন নামে সেভ করুন, যেমন 42-dual-stack.pkt।"], why: "এই নেটওয়ার্কে এখন শুধু IPv6 ঠিকানা আছে। সবই চলে, কিন্তু শুধু নতুন ভাষায়।" },
        { t: "Router0-তে IPv4", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "আমরা IPv6 ঠিকানা মুছি না। একটি পোর্টে দুই রকম ঠিকানাই একসঙ্গে থাকতে পারে।" },
        { t: "Router1-এ IPv4", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "IPv4-এর table-এ নিজের পথ চাই। IPv6-এর পথ তার কাজে লাগে না। এগুলি এক বাক্সে দুটি আলাদা জগৎ।" },
        { t: "PC0 দ্বিতীয় ঠিকানা পেল", do: ["PC0 খুলুন, Desktop, IP Configuration।", "IPv4 ঠিকানা 192.168.1.10 আর gateway 192.168.1.1 লিখুন।"], why: "ছবিটি দেখুন: ওপরে IPv4, নিচে IPv6। এটাই dual stack। এখন PC দুটি ভাষাই বলে।" },
        { t: "PC1-ও", do: ["PC1-কে ঠিকানা 192.168.2.10 আর gateway 192.168.2.1 দিন।"], why: "দুই মাথাকে একই ভাষা বলতে হবে। শুধু এক দিকে IPv6 থাকলে দুজনে IPv4-এ কথা বলে।" },
        { t: "দুটি ping-ই চলে", do: ["PC0 থেকে PC1-কে দুটি ping পাঠান, আগে পুরোনো ঠিকানায়, তারপর নতুন ঠিকানায়।"], why: "একই PC, একই কেবল, দুটি ভাষা। প্রথম ping-এ কিছু বার্তা হারায়, কারণ ডিভাইসগুলি তখনও একে অন্যের হার্ডওয়্যার ঠিকানা খুঁজছে।", say: ["IPv4-এ নমস্কার!", "আর IPv6-এও নমস্কার!"] },
        { t: "মাঝখান IPv6 ভুলে গেল", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "বাস্তবে মাঝের অংশটি প্রায়ই অন্য কোম্পানির, আর সেটি শুধু IPv4 জানে। আমরা এখানে সেটাই দেখাচ্ছি।" },
        { t: "Router1-এও একই কাজ", do: ["Router1-এ কমান্ডগুলো লিখুন।"], why: "এখন router-দের মাঝের কেবলে শুধু IPv4 ঠিকানা।" },
        { t: "IPv6 নদীতে আটকে গেল", do: ["PC0 থেকে দুটি ping আবার পাঠান।"], why: "IPv4 চলে, চারটির মধ্যে চারটি। IPv6 চলে না: Destination host unreachable। Router0 নতুন ঠিকানার কোনো পথ জানে না।", say: ["2001:DB8:2::10-এ যেতে চাই।", "দুঃখিত, সেখানে যাওয়ার পথ নেই।"] },
        { t: "Router0-তে tunnel", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "Tunnel 0 এমন পোর্ট যা ছোঁয়া যায় না। Source আর destination হলো IPv4, সেটাই ফেরি। ভেতরের ঠিকানা IPv6। শেষ লাইনটি নেটওয়ার্ক 2-কে tunnel-এ পাঠায়।" },
        { t: "Router1-এ tunnel", do: ["Router1-এ কমান্ডগুলো লিখুন। এখানে destination আর ঠিকানা উল্টো।"], why: "Tunnel-এর দুটি মাথা। প্রতিটি মাথাকে অন্যটির IPv4 ঠিকানা বলতে হয়।" },
        { t: "Tunnel দেখুন", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "Tunnel 0 চালু। নিচে দেখা যায় সেটি কোথা থেকে কোথায় যায়, আর কী ধরনের: IPv4-এর ভেতরে IPv6।" },
        { t: "IPv6 নদী পার হলো", do: ["PC0 থেকে IPv6-এর ping আবার পাঠান আর পথটি দেখুন।"], why: "চারটি উত্তর। Trace-এ tunnel একটিই ধাপ, 2001:DB8:100::2। মাঝের IPv4 ঠিকানা তালিকায় নেই। গাড়ি নদীটি দেখেইনি।", say: ["নেটওয়ার্ক 2-এর জন্য।", "আমি এটি IPv4-এ ভরছি।", "খুলেছি। PC1, এটি তোমার জন্য।", "আমি এখানে!", "আবার tunnel-এ।", "এই যে আপনার উত্তর।"] }
      ],
      fix: [["Tunnel বন্ধ", "আগে router-দের IPv4 দিয়ে একে অন্যের কাছে পৌঁছাতে হবে। Router0 থেকে 10.0.0.2-কে ping করুন। তারপর tunnel source আর tunnel destination দেখুন।"], ["Tunnel চালু, কিন্তু ping চলে না", "এক দিকে tunnel দিয়ে যাওয়ার IPv6 পথ নেই। দুটি router-এই show ipv6 route দিয়ে দেখুন।"], ["Tunnel-এ IPv6 চলে না", "Router-এ ipv6 unicast-routing লিখুন, আর tunnel-এ tunnel mode ipv6ip।"], ["PC-দের মাঝে শুধু IPv4 চলে", "দেখুন দুটি PC-তেই IPv6 ঠিকানা আর IPv6 gateway আছে কি না, জানালার নিচের অংশে।"]],
      quiz: ["IPv6-এর দুটি অফিসের মাঝে একটি কোম্পানি শুধু IPv4 জানে। আপনি কী বানাবেন?", "একটি tunnel। Router IPv6-এর packet একটি IPv4 packet-এ ভরে, আর অন্য router সেটি বের করে।"],
      test: [
        { q: "Dual stack মানে কী?", o: ["এক টেবিলে দুটি PC", "এক ডিভাইসে একসঙ্গে IPv4 আর IPv6", "এক switch-এ দুটি কেবল"], w: "প্রতিটি ডিভাইসের দুটি ঠিকানা, আর সে দুটি ভাষাই বলে।" },
        { q: "আমাদের tunnel-এর packet-এর ভেতরে কী আছে?", o: ["একটি পুরো IPv6 packet", "শুধু পাসওয়ার্ড", "একটি হার্ডওয়্যার ঠিকানা"], w: "IPv6-এর packet পুরোটাই একটি IPv4 packet-এর ভেতরে যায়।" },
        { q: "Tunnel destination-এ কোন ঠিকানা লেখেন?", o: ["PC1-এর IPv6 ঠিকানা", "নিজের ঠিকানা", "অন্য router-এর IPv4 ঠিকানা"], w: "ফেরির IPv4-এর জগতে একটি ঘাট চাই।" },
        { q: "Trace-এ tunnel কত ধাপ?", o: ["এক", "তিন", "দশ"], w: "ভেতরের packet-এর কাছে পুরো tunnel একটিই ধাপ।" },
        { q: "IPv4-এর পথ কি IPv6 packet-এর কাজে লাগে?", o: ["হ্যাঁ, সবসময়", "না, দুটির নিজের table আছে", "শুধু রাতে"], w: "তাই IPv4 চললেও IPv6-এর ping চলেনি।" }
      ],
      ask: [
        ["IPv4 থেকে IPv6-এ যাওয়ার কী কী উপায় আছে?", "Dual stack, tunnel আর translation, যেমন NAT64। প্রথম পছন্দ dual stack। Tunnel শুধু IPv4-এর অংশ পার করায়। Translation দিয়ে শুধু IPv6-এর ডিভাইস IPv4 server-এ পৌঁছায়।"],
        ["6in4 tunnel কী?", "হাতে বানানো tunnel। এটি IPv6-কে সরাসরি IPv4-এ বয়ে নেয়, protocol নম্বর 41 দিয়ে। Cisco-তে এটি tunnel mode ipv6ip।"],
        ["Tunnel-এর দাম কী?", "প্রতি packet-এ কমপক্ষে 20 byte বেশি, নতুন IPv4 header-এর জন্য। তাই ভেতরের সবচেয়ে বড় packet ছোট হয়, যেমন 1500-র বদলে 1480 byte।"],
        ["Dual stack কম্পিউটার আগে কোন ঠিকানা নেয়?", "সাধারণত IPv6, যদি DNS থেকে AAAA record মেলে আর পথ চলে। Browser দুটোই তাড়াতাড়ি চেষ্টা করে আর দ্রুতটি নেয়। একে বলে Happy Eyeballs।"],
        ["Dual stack-এর অসুবিধা কী?", "একসঙ্গে দুটি নেটওয়ার্ক চালাতে হয়: দুটি ঠিকানার পরিকল্পনা, দুটি routing table, দুই দল নিরাপত্তার নিয়ম। আর IPv4 ঠিকানা তবু লাগে।"],
        ["এমন tunnel কি নিরাপদ?", "না। এটি শুধু ভরে, encrypt করে না। গোপন data-র জন্য IPsec যোগ করা হয়।"]
      ]
    }
  };
}
