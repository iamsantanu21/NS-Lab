{
  const A = ["Router0", "Router1", "Router2", "Switch0", "PC1", "ATM0", "Server0", "link", "PC1.ip", "ATM0.ip", "Server0.ip"], F = A, C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Bank with branches",
    goal: "Connect a bank branch to the head office through an encrypted tunnel, and let the cash machine speak only to one server.",
    example: "At night a man pulls the cable out of the cash machine and plugs in his own laptop. In a good network he gets nothing.",
    need: "The network of Lab 76 with its encrypted tunnel, one 2960 switch, one server and one more PC as cash machine",
    file: "95-bank.pkt", audio: true, z: .66,
    nodes: { Server0: { x: 65, y: 106, kind: "server", ip: "192.168.1.10" }, Router0: { x: 200, y: 106, kind: "router" }, Router1: { x: 325, y: 106, kind: "router" }, Router2: { x: 450, y: 106, kind: "router" }, Switch0: { x: 560, y: 106, kind: "switch" }, PC1: { x: 500, y: 190, ip: "192.168.2.10" }, ATM0: { x: 630, y: 190, ip: "192.168.50.10" } },
    links: [["Server0", "Router0"], ["Router0", "Router1"], ["Router1", "Router2"], ["Router2", "Switch0"], ["Switch0", "PC1"], ["Switch0", "ATM0"]],
    idea: [
      { t: "Why do we need this?", say: "A bank has one head office and a hundred branches. Each branch needs the accounts, every minute. But between them lies the public internet, where anybody could listen. And in each branch stands a machine full of money that also hangs on the network.", w: ["Many branches", "Public internet", "A machine full of money"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "The armoured van", say: "How does a bank bring cash through the city? Not in a shopping bag. It uses an armoured van with a lock. The road is public and everybody sees the van, but nobody sees what is inside. Our van is the encrypted tunnel from Lab 76.", w: ["Head office", "Public road", "Branch"],
        draw: [{ k: "part", x: 110, y: 190, w: 160, h: 80, t: 0, at: 1 }, { k: "part", x: 320, y: 190, w: 170, h: 80, t: 1, key: true, at: 8 }, { k: "part", x: 530, y: 190, w: 160, h: 80, t: 2, at: 1 }] },
      { t: "The cash machine is shy", say: "The cash machine needs exactly one friend: the server that knows the accounts. It does not need the internet and it does not need the PC at the desk. So we give it an own network and one single permission. Everything that is not needed is forbidden.", w: ["To the bank server: yes", "To the desk PC: no", "To the internet: no"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 5 }] },
      { t: "Four locks, one behind the other", say: "The port knows only the card of the cash machine. The network of the machine is separate. The list lets only one way through. And on the road everything is encrypted. If a thief opens one lock, three more are waiting.", w: ["Port: only this device", "VLAN: a separate network", "List: only one way", "Tunnel: encrypted"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] },
      { t: "Our plan", say: "The tunnel is already there. We add the switch in the branch, the network for the cash machine and its strict list. Then we test what the machine may do. At the end a thief plugs in his laptop.", w: ["Switch in the branch", "Network for the machine", "Test the strict list", "The thief comes"],
        draw: [{ k: "row", y: 85, t: 0, at: 1.5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 9 }] }
    ],
    steps: [
      { t: "The branch of the bank", img: "01-network", hi: [26, 176, 371, 379], show: F, do: ["Open the file of Lab 76. The tunnel is in it.", "In the head office a Server0 takes the place of the PC.", "In the branch: a Switch 2960 on G0/0 of Router2, G0/1 on the switch. PC1 to Fa0/1, and a PC called ATM0 to Fa0/2."], why: "Packet Tracer has no cash machine, so a PC plays it. For the network there is no difference." },
      { t: "Lock number one: the port", img: "02-switch", hi: C(72, 171), show: F, do: ["Switch0, CLI. Paste the text."], cmd: "enable\nconf t\nhostname BranchSwitch\nvlan 10\nname DESK\nvlan 50\nname ATM\nint fa0/1\nswitchport mode access\nswitchport access vlan 10\nswitchport port-security\nswitchport port-security mac-address sticky\nint fa0/2\nswitchport mode access\nswitchport access vlan 50\nswitchport port-security\nswitchport port-security mac-address sticky\nint gi0/1\nswitchport mode trunk\nint range fa0/3 - 24 , gi0/2\nshutdown\nend\nwrite", why: "Desk and cash machine each get a VLAN. Sticky means: the first card that speaks is learned, and no other one is allowed. All empty ports are off." },
      { t: "Locks two and three", img: "03-router", hi: C(74, 193), show: F, do: ["Router2, CLI. Paste the text."], cmd: "enable\nconf t\nint g0/0\nno ip address\nno shutdown\nint g0/0.10\nencapsulation dot1Q 10\nip address 192.168.2.1 255.255.255.0\nint g0/0.50\nencapsulation dot1Q 50\nip address 192.168.50.1 255.255.255.0\nexit\nrouter ospf 1\nnetwork 192.168.50.0 0.0.0.255 area 0\nexit\nip access-list extended ATM\npermit tcp 192.168.50.0 0.0.0.255 host 192.168.1.10 eq 443\ndeny ip any any\nint g0/0.50\nip access-group ATM in\nend\nwrite", why: "G0/0 is split into two rooms, 10 and 50. The list ATM has only two lines: HTTPS to the bank server is allowed, all the rest is forbidden." },
      { t: "The cash machine", img: "04-atm", hi: [418, 196, 654, 106], show: F, do: ["ATM0: 192.168.50.10, mask 255.255.255.0, gateway 192.168.50.1"], why: "It has a fixed address in its own room. The PC at the desk keeps 192.168.2.10." },
      { t: "The accounts in the head office", img: "05-server", hi: [418, 172, 654, 108], show: F, do: ["Server0: 192.168.1.10, gateway 192.168.1.1", "Services, HTTP: change index.html. HTTPS stays on."], cmd: "<html><h1>Bank server</h1><p>Card accepted. You may take 100.</p></html>", why: "This server knows how much money is in the account. It stands far away, behind the tunnel." },
      { t: "The desk reaches the head office", img: "06-desk-ok", hi: P(181, 251), show: F, do: ["PC1, Command Prompt."], cmd: "ping 192.168.1.10", why: "The very first message was lost, because the tunnel had to be built. After that four of four.",
        flow: [["PC1", "Switch0", "ICMP", "To the head office, please.", "req", ["PC1", "Server0"]], ["Router2", "Router1", "ESP", "Everything is locked in the van.", "req", ["198.51.100.1", "203.0.113.1", "encrypted"]], ["Router0", "Server0", "ICMP", "Unlocked. Good morning!", "req", ["PC1", "Server0"]]] },
      { t: "The cash machine may not even ping", img: "07-atm-ping-no", hi: P(83, 237), show: F, do: ["ATM0, Command Prompt."], cmd: "ping 192.168.2.10\nping 192.168.1.10", why: "Not the desk, and not even the bank server. The router refuses both. Ping is not needed, so it is forbidden.",
        flow: [["ATM0", "Switch0", "ICMP", "Hello, desk! Hello, server!", "req", ["ATM0", "PC1"]], ["Router2", "ATM0", "ICMP", "Ping is not on your list.", "rep", ["192.168.50.1", "ATM0"]]] },
      { t: "But it may do its job", img: "08-atm-https", hi: [418, 104, 654, 124], show: F, do: ["ATM0, Web Browser: https://192.168.1.10"], why: "The bank answers: card accepted. The message was locked twice, once by HTTPS and once by the tunnel.",
        flow: [["ATM0", "Switch0", "HTTPS", "May this card take 100?", "req", ["ATM0", "Server0", "encrypted"]], ["Router2", "Router1", "ESP", "HTTPS to the bank server: yes.", "req", ["198.51.100.1", "203.0.113.1", "encrypted"]], ["Server0", "Router0", "HTTPS", "Card accepted.", "rep", ["Server0", "ATM0", "encrypted"]]] },
      { t: "The proof at the router", img: "09-proof", hi: C(158, 270), show: F, do: ["Router2, CLI."], cmd: "show access-lists ATM\nshow ip route ospf\nshow crypto isakmp sa", why: "Five messages with HTTPS allowed, eight pings refused. The way to the head office goes over Tunnel0. And the encryption is ACTIVE." },
      { t: "The switch knows its cards", img: "10-sticky", hi: C(186, 284), show: F, do: ["Switch0, CLI."], cmd: "write\nshow port-security\nshow port-security address", why: "On Fa0/1 the desk, on Fa0/2 the cash machine. Both are SecureSticky. With write it remembers this after a power cut too." },
      { t: "The thief", img: "11-thief", hi: P(83, 153), show: F, do: ["Pull the cable out of ATM0. Put a Laptop on Fa0/2.", "Give it the same address 192.168.50.10. Command Prompt."], cmd: "ping 192.168.1.10", why: "The thief has copied the address. But the network card has its own number, and that is another one. No answer at all.",
        flow: [["ATM0", "Switch0", "ICMP", "I am the cash machine. Really!", "req", ["Laptop", "Server0"]], ["Switch0", "ATM0", "ICMP", "I do not know your card. Door closed.", "rep", ["Switch0", "Laptop"]]] },
      { t: "The port has closed itself", img: "12-closed", hi: C(138, 298), show: F, do: ["Switch0, CLI."], cmd: "show port-security\nshow interfaces fa0/2 status\nshow port-security interface fa0/2", why: "One violation, the state is err-disabled, and the switch wrote down the strange card. In a real bank an alarm would ring now." },
      { t: "Everything back in its place", img: "13-done", hi: [26, 176, 371, 379], show: F, do: ["Remove the laptop. Put ATM0 back on Fa0/2.", "Switch0: open the port again. Save the file."], cmd: "conf t\nint fa0/2\nshutdown\nno shutdown\nend\nwrite", why: "The port does not open by itself. A person must come and look first. That is what we want." }
    ],
    fix: [["The first ping fails, the next ones work", "This is normal. The tunnel is only built when the first packet comes."], ["The branch does not reach the head office any more", "After the change g0/0 has no address of its own. It sits on g0/0.10. Is the port of the switch a trunk?"], ["The cash machine does not reach the server", "Is HTTPS switched on at the server? Is the way to 192.168.50.0 known at the head office? Look at show ip route ospf."], ["The port is red and stays red", "Port security has closed it. Plug the right device in, then shutdown and no shutdown on the port."]],
    quiz: ["The bank wants to watch the cash machine from the head office with ping. The list forbids it. What do you add?", "One line above the deny: permit icmp 192.168.50.0 0.0.0.255 host 192.168.1.10 echo-reply. So the machine may only answer the ping of this one server. It still cannot start a ping to anybody."],
    test: [
      { q: "What may the cash machine reach?", o: ["Only the bank server, with HTTPS", "Everything", "Only the desk PC"], a: 0, w: "One permission is enough for its work." },
      { q: "What sees somebody who listens on the internet?", o: ["Only encrypted packets", "The account numbers", "The PIN"], a: 0, w: "That is our armoured van." },
      { q: "What happens to the thief's laptop?", o: ["The port closes", "It gets money", "It gets an address"], a: 0, w: "Port security knows only the machine." },
      { q: "Why several locks?", o: ["If one breaks, the others still hold", "It looks better", "The law of gravity"], a: 0, w: "This is called defence in depth." },
      { q: "What do we do with unused ports?", o: ["We switch them off", "We leave them open", "We paint them"], a: 0, w: "A closed door needs no guard." }
    ],
    ask: [
      ["What does least privilege mean?", "Each person and each device gets exactly the rights needed for the work, and not more. Our cash machine is an example: one server, one port."],
      ["Is port security enough against a thief?", "No. A MAC address can be copied. It stops the simple case. 802.1X with certificates is stronger, together with a locked cable duct and an alarm when a port changes."],
      ["Why GRE and IPsec together?", "IPsec alone with crypto maps does not carry OSPF multicast. GRE carries it, and IPsec encrypts the GRE. Newer networks use VTI, DMVPN or SD-WAN."],
      ["How do you connect a hundred branches without a hundred tunnels by hand?", "With DMVPN or SD-WAN: a template, central keys or certificates, and branches that find each other when they need to."],
      ["What happens to the cash machine if the line fails?", "It must stop paying out, or work with small limits. So banks use a second line, often mobile, with its own tunnel."],
      ["Why should the pre-shared key not be the same everywhere?", "If it leaks in one branch, all branches are open. Better is an own key for each branch, best are certificates."]
    ],
    hi: {
      title: "शाखाओं वाला बैंक", goal: "बैंक की शाखा को encrypted tunnel से मुख्य दफ़्तर से जोड़ें, और cash machine को सिर्फ़ एक server से बात करने दें।",
      example: "रात में कोई cash machine की केबल निकालकर अपना laptop लगा देता है। अच्छे नेटवर्क में उसे कुछ नहीं मिलता।", need: "Lab 76 का नेटवर्क अपने encrypted tunnel के साथ, एक 2960 switch, एक server और cash machine की जगह एक और PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "बैंक का एक मुख्य दफ़्तर और सौ शाखाएँ होती हैं। हर शाखा को हर मिनट खातों की ज़रूरत है। पर बीच में public internet है, जहाँ कोई भी सुन सकता है। और हर शाखा में पैसों से भरी एक मशीन है, जो उसी नेटवर्क से जुड़ी है।", w: ["बहुत-सी शाखाएँ", "Public internet", "पैसों से भरी मशीन"] },
        { t: "बख़्तरबंद गाड़ी", say: "बैंक शहर से होकर नक़द कैसे ले जाता है? थैले में नहीं। ताले वाली बख़्तरबंद गाड़ी में। सड़क सबकी है और गाड़ी सबको दिखती है, पर अंदर क्या है, कोई नहीं देखता। हमारी गाड़ी है Lab 76 का encrypted tunnel।", w: ["मुख्य दफ़्तर", "Public सड़क", "शाखा"] },
        { t: "Cash machine शर्मीली है", say: "Cash machine को बस एक दोस्त चाहिए: वह server जो खातों को जानता है। उसे internet नहीं चाहिए, और डेस्क वाला PC भी नहीं। इसलिए हम उसे अलग नेटवर्क और सिर्फ़ एक इजाज़त देते हैं। जिसकी ज़रूरत नहीं, वह मना है।", w: ["Bank server तक: हाँ", "डेस्क PC तक: नहीं", "Internet तक: नहीं"] },
        { t: "एक के पीछे एक, चार ताले", say: "पोर्ट सिर्फ़ cash machine का card पहचानता है। मशीन का नेटवर्क अलग है। सूची बस एक रास्ता खोलती है। और सड़क पर सब कुछ encrypted है। चोर एक ताला खोल ले, तो तीन और इंतज़ार कर रहे हैं।", w: ["पोर्ट: सिर्फ़ यही डिवाइस", "VLAN: अलग नेटवर्क", "सूची: एक ही रास्ता", "Tunnel: encrypted"] },
        { t: "हमारी योजना", say: "Tunnel पहले से है। हम शाखा का switch, cash machine का नेटवर्क और उसकी कड़ी सूची जोड़ते हैं। फिर जाँचते हैं कि मशीन क्या कर सकती है। आख़िर में एक चोर अपना laptop लगाता है।", w: ["शाखा का switch", "मशीन का नेटवर्क", "कड़ी सूची की जाँच", "चोर आता है"] }
      ],
      steps: [
        { t: "बैंक की शाखा", do: ["Lab 76 की फ़ाइल खोलें। उसमें tunnel है।", "मुख्य दफ़्तर में PC की जगह Server0 लगाएँ।", "शाखा में: Router2 के G0/0 पर Switch 2960, switch का G0/1। PC1 को Fa0/1, और ATM0 नाम के PC को Fa0/2 से।"], why: "Packet Tracer में ATM मशीन नहीं है, इसलिए एक PC उसकी जगह है। नेटवर्क के लिए कोई फ़र्क़ नहीं।" },
        { t: "पहला ताला: पोर्ट", do: ["Switch0, CLI। यह text paste करें।"], why: "काउंटर और ATM, दोनों को अपना VLAN मिलता है। Sticky का मतलब: जो card पहले बोला, वही याद रहता है, दूसरा कोई नहीं चलेगा। सारे ख़ाली पोर्ट बंद हैं।" },
        { t: "दूसरा और तीसरा ताला", do: ["Router2, CLI। यह text paste करें।"], why: "G0/0 दो कमरों में बँटता है, 10 और 50। ATM सूची में सिर्फ़ दो लाइनें हैं: बैंक server तक HTTPS की इजाज़त, बाक़ी सब मना।" },
        { t: "ATM मशीन", do: ["ATM0: 192.168.50.10, mask 255.255.255.0, gateway 192.168.50.1"], why: "अपने कमरे में इसका पक्का पता है। काउंटर का PC 192.168.2.10 ही रखता है।" },
        { t: "मुख्य दफ़्तर में खाते", do: ["Server0: 192.168.1.10, gateway 192.168.1.1", "Services, HTTP: index.html बदलें। HTTPS चालू रहे।"], why: "यह server जानता है कि खाते में कितना पैसा है। वह बहुत दूर है, tunnel के उस पार।" },
        { t: "काउंटर मुख्य दफ़्तर तक पहुँचता है", do: ["PC1, Command Prompt।"], why: "सबसे पहला संदेश खो गया, क्योंकि tunnel बनना बाक़ी था। उसके बाद चार में से चार।", say: ["मुख्य दफ़्तर तक, कृपया।", "गाड़ी में सब ताले में बंद है।", "ताला खुला। सुप्रभात!"] },
        { t: "ATM ping भी नहीं कर सकता", do: ["ATM0, Command Prompt।"], why: "न काउंटर, न बैंक server। Router दोनों को मना करता है। Ping की ज़रूरत नहीं, इसलिए वह मना है।", say: ["नमस्ते काउंटर! नमस्ते server!", "Ping आपकी सूची में नहीं है।"] },
        { t: "पर अपना काम कर सकता है", do: ["ATM0, Web Browser: https://192.168.1.10"], why: "बैंक का जवाब: card मंज़ूर। संदेश दो बार ताले में था, एक बार HTTPS से और एक बार tunnel से।", say: ["क्या यह card 100 ले सकता है?", "बैंक server तक HTTPS: हाँ।", "Card मंज़ूर।"] },
        { t: "Router पर सबूत", do: ["Router2, CLI।"], why: "HTTPS के पाँच संदेश गए, आठ ping रुके। मुख्य दफ़्तर का रास्ता Tunnel0 से है। और encryption ACTIVE है।" },
        { t: "Switch अपने card पहचानता है", do: ["Switch0, CLI।"], why: "Fa0/1 पर काउंटर, Fa0/2 पर ATM। दोनों SecureSticky हैं। Write के बाद बिजली जाने पर भी यह याद रहता है।" },
        { t: "चोर", do: ["ATM0 से केबल निकालें। Fa0/2 पर एक Laptop लगाएँ।", "उसे वही पता दें, 192.168.50.10। Command Prompt।"], why: "चोर ने पता नक़ल कर लिया। पर network card का अपना नंबर होता है, और वह अलग है। कोई जवाब नहीं आता।", say: ["मैं ATM हूँ। सच में!", "आपका card मैं नहीं जानता। दरवाज़ा बंद।"] },
        { t: "पोर्ट ने ख़ुद को बंद कर लिया", do: ["Switch0, CLI।"], why: "एक violation, हालत err-disabled, और switch ने अजनबी card लिख लिया। असली बैंक में अब अलार्म बजता।" },
        { t: "सब कुछ वापस जगह पर", do: ["Laptop हटाएँ। ATM0 को फिर Fa0/2 पर लगाएँ।", "Switch0: पोर्ट फिर खोलें। फ़ाइल सेव करें।"], why: "पोर्ट अपने आप नहीं खुलता। पहले किसी को आकर देखना पड़ता है। हम यही चाहते हैं।" }
      ],
      fix: [["पहला ping नहीं जाता, अगले चलते हैं", "यह सामान्य है। Tunnel पहला packet आने पर ही बनता है।"], ["शाखा अब मुख्य दफ़्तर तक नहीं पहुँचती", "बदलाव के बाद g0/0 का अपना पता नहीं है। वह g0/0.10 पर है। क्या switch का पोर्ट trunk है?"], ["Cash machine server तक नहीं पहुँचती", "क्या server पर HTTPS चालू है? क्या मुख्य दफ़्तर 192.168.50.0 का रास्ता जानता है? show ip route ospf देखें।"], ["पोर्ट लाल है और लाल ही रहता है", "Port security ने उसे बंद किया है। सही डिवाइस लगाएँ, फिर पोर्ट पर shutdown और no shutdown करें।"]],
      quiz: ["बैंक मुख्य दफ़्तर से ping करके cash machine पर नज़र रखना चाहता है। सूची मना करती है। क्या जोड़ेंगे?", "Deny के ऊपर एक पंक्ति: permit icmp 192.168.50.0 0.0.0.255 host 192.168.1.10 echo-reply। तब मशीन बस इस एक server के ping का जवाब दे सकती है। ख़ुद वह अब भी किसी को ping नहीं कर सकती।"],
      test: [
        { q: "Cash machine कहाँ पहुँच सकती है?", o: ["सिर्फ़ bank server तक, HTTPS से", "हर जगह", "सिर्फ़ डेस्क PC तक"], w: "उसके काम के लिए एक इजाज़त काफ़ी है।" },
        { q: "Internet पर सुनने वाला क्या देखता है?", o: ["सिर्फ़ encrypted packet", "खाता नंबर", "PIN"], w: "यही हमारी बख़्तरबंद गाड़ी है।" },
        { q: "चोर के laptop के साथ क्या होता है?", o: ["पोर्ट बंद हो जाता है", "उसे पैसे मिलते हैं", "उसे पता मिलता है"], w: "Port security सिर्फ़ मशीन को पहचानता है।" },
        { q: "कई ताले क्यों?", o: ["एक टूटे, तो बाक़ी बचाते हैं", "सुंदर दिखता है", "गुरुत्वाकर्षण का नियम"], w: "इसे defence in depth कहते हैं।" },
        { q: "ख़ाली पोर्ट का क्या करते हैं?", o: ["बंद कर देते हैं", "खुला छोड़ते हैं", "रंग देते हैं"], w: "बंद दरवाज़े को पहरेदार नहीं चाहिए।" }
      ],
      ask: [
        ["Least privilege का मतलब क्या है?", "हर व्यक्ति और हर डिवाइस को उतने ही अधिकार मिलें जितने काम के लिए चाहिए, ज़्यादा नहीं। हमारी cash machine इसका उदाहरण है: एक server, एक port।"],
        ["क्या चोर के ख़िलाफ़ port security काफ़ी है?", "नहीं। MAC पता copy किया जा सकता है। यह आसान मामला रोकता है। Certificate वाला 802.1X ज़्यादा मज़बूत है, साथ में बंद केबल-नली और पोर्ट बदलने पर alarm।"],
        ["GRE और IPsec साथ क्यों?", "Crypto map वाला अकेला IPsec, OSPF का multicast नहीं ले जाता। GRE ले जाता है, और IPsec उस GRE को encrypt करता है। नए नेटवर्क VTI, DMVPN या SD-WAN लेते हैं।"],
        ["सौ tunnel हाथ से बनाए बिना सौ शाखाएँ कैसे जोड़ेंगे?", "DMVPN या SD-WAN से: एक template, एक जगह से key या certificate, और शाखाएँ ज़रूरत पड़ने पर एक-दूसरे को ख़ुद ढूँढ़ती हैं।"],
        ["Line टूट जाए, तो cash machine का क्या होता है?", "वह पैसे देना बंद करे, या छोटी सीमा से काम करे। इसलिए बैंक दूसरी line रखते हैं, अक्सर mobile, अपने अलग tunnel के साथ।"],
        ["Pre-shared key हर जगह एक ही क्यों न हो?", "एक शाखा से निकली, तो सारी शाखाएँ खुल गईं। हर शाखा की अपनी key बेहतर है, सबसे अच्छे certificate हैं।"]
      ]
    },
    bn: {
      title: "শাখা সহ ব্যাংক", goal: "ব্যাংকের শাখাকে encrypted tunnel দিয়ে প্রধান অফিসে জুড়ুন, আর cash machine-কে শুধু একটি server-এর সঙ্গে কথা বলতে দিন।",
      example: "রাতে কেউ cash machine-এর কেবল খুলে নিজের laptop লাগাল। ভালো নেটওয়ার্কে সে কিছুই পায় না।", need: "Lab 76-এর নেটওয়ার্ক তার encrypted tunnel সহ, একটি 2960 switch, একটি server আর cash machine হিসেবে আরও একটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "ব্যাংকের একটি প্রধান অফিস আর একশো শাখা। প্রতিটি শাখার প্রতি মিনিটে হিসাবের খাতা দরকার। কিন্তু মাঝখানে public internet, যেখানে যে কেউ শুনতে পারে। আর প্রতিটি শাখায় আছে টাকা ভরা একটি মেশিন, সেটিও এই নেটওয়ার্কে জোড়া।", w: ["অনেক শাখা", "Public internet", "টাকা ভরা মেশিন"] },
        { t: "সাঁজোয়া গাড়ি", say: "ব্যাংক শহরের মধ্য দিয়ে নগদ টাকা নেয় কীভাবে? থলিতে নয়। তালা দেওয়া সাঁজোয়া গাড়িতে। রাস্তা সবার, গাড়ি সবাই দেখে, কিন্তু ভেতরে কী আছে কেউ দেখে না। আমাদের গাড়ি হলো Lab 76-এর encrypted tunnel।", w: ["প্রধান অফিস", "Public রাস্তা", "শাখা"] },
        { t: "Cash machine লাজুক", say: "Cash machine-এর একজনই বন্ধু চাই: যে server হিসাব জানে। তার internet লাগে না, ডেস্কের PC-ও লাগে না। তাই তাকে দিই আলাদা নেটওয়ার্ক আর একটিমাত্র অনুমতি। যা দরকার নেই, তা নিষেধ।", w: ["Bank server-এ: হ্যাঁ", "ডেস্কের PC-তে: না", "Internet-এ: না"] },
        { t: "একের পর এক চারটি তালা", say: "পোর্ট শুধু cash machine-এর card চেনে। মেশিনের নেটওয়ার্ক আলাদা। তালিকা একটিমাত্র পথ খোলে। আর রাস্তায় সবকিছু encrypted। চোর একটি তালা খুললেও আরও তিনটি অপেক্ষা করছে।", w: ["পোর্ট: শুধু এই ডিভাইস", "VLAN: আলাদা নেটওয়ার্ক", "তালিকা: একটিই পথ", "Tunnel: encrypted"] },
        { t: "আমাদের পরিকল্পনা", say: "Tunnel আগে থেকেই আছে। আমরা যোগ করি শাখার switch, cash machine-এর নেটওয়ার্ক আর তার কড়া তালিকা। তারপর পরীক্ষা করি মেশিন কী করতে পারে। শেষে এক চোর তার laptop লাগায়।", w: ["শাখার switch", "মেশিনের নেটওয়ার্ক", "কড়া তালিকার পরীক্ষা", "চোর আসে"] }
      ],
      steps: [
        { t: "ব্যাংকের শাখা", do: ["Lab 76-এর ফাইল খুলুন। তাতে tunnel আছে।", "হেড অফিসে PC-র জায়গায় Server0 বসান।", "শাখায়: Router2-এর G0/0-তে Switch 2960, switch-এর G0/1। PC1 Fa0/1-এ, আর ATM0 নামের PC Fa0/2-তে।"], why: "Packet Tracer-এ ATM মেশিন নেই, তাই একটি PC তার জায়গায় আছে। নেটওয়ার্কের কাছে কোনো তফাত নেই।" },
        { t: "প্রথম তালা: পোর্ট", do: ["Switch0, CLI। Text-টি paste করুন।"], why: "কাউন্টার আর ATM, দুটিই নিজের VLAN পায়। Sticky মানে: যে card প্রথম কথা বলে তাকেই মনে রাখা হয়, আর কেউ চলবে না। সব খালি পোর্ট বন্ধ।" },
        { t: "দ্বিতীয় আর তৃতীয় তালা", do: ["Router2, CLI। Text-টি paste করুন।"], why: "G0/0 দুটি ঘরে ভাগ হয়, 10 আর 50। ATM তালিকায় মাত্র দুটি লাইন: ব্যাংকের server-এ HTTPS চলবে, বাকি সব মানা।" },
        { t: "ATM মেশিন", do: ["ATM0: 192.168.50.10, mask 255.255.255.0, gateway 192.168.50.1"], why: "নিজের ঘরে তার বাঁধা ঠিকানা আছে। কাউন্টারের PC 192.168.2.10-ই রাখে।" },
        { t: "হেড অফিসে হিসাব", do: ["Server0: 192.168.1.10, gateway 192.168.1.1", "Services, HTTP: index.html বদলান। HTTPS চালু থাকুক।"], why: "এই server জানে হিসাবে কত টাকা আছে। সে অনেক দূরে, tunnel-এর ওপারে।" },
        { t: "কাউন্টার হেড অফিসে পৌঁছায়", do: ["PC1, Command Prompt।"], why: "একেবারে প্রথম বার্তাটি হারিয়েছে, কারণ tunnel তখনও তৈরি হচ্ছিল। তারপর চারে চার।", say: ["হেড অফিসে, দয়া করে।", "গাড়িতে সব তালাবন্ধ।", "তালা খুলেছে। সুপ্রভাত!"] },
        { t: "ATM ping-ও করতে পারে না", do: ["ATM0, Command Prompt।"], why: "কাউন্টারও নয়, ব্যাংকের server-ও নয়। Router দুটিই মানা করে। Ping দরকার নেই, তাই মানা।", say: ["নমস্কার কাউন্টার! নমস্কার server!", "Ping আপনার তালিকায় নেই।"] },
        { t: "কিন্তু নিজের কাজ করতে পারে", do: ["ATM0, Web Browser: https://192.168.1.10"], why: "ব্যাংক বলে: card মঞ্জুর। বার্তাটি দুবার তালাবন্ধ ছিল, একবার HTTPS দিয়ে, একবার tunnel দিয়ে।", say: ["এই card কি 100 নিতে পারে?", "ব্যাংকের server-এ HTTPS: হ্যাঁ।", "Card মঞ্জুর।"] },
        { t: "Router-এ প্রমাণ", do: ["Router2, CLI।"], why: "HTTPS-এর পাঁচটি বার্তা গেছে, আটটি ping আটকেছে। হেড অফিসের পথ Tunnel0 দিয়ে। আর encryption ACTIVE।" },
        { t: "Switch নিজের card চেনে", do: ["Switch0, CLI।"], why: "Fa0/1-এ কাউন্টার, Fa0/2-তে ATM। দুটিই SecureSticky। Write দিলে বিদ্যুৎ গেলেও সে মনে রাখে।" },
        { t: "চোর", do: ["ATM0 থেকে কেবল খুলুন। Fa0/2-তে একটি Laptop লাগান।", "তাকে একই ঠিকানা দিন, 192.168.50.10। Command Prompt।"], why: "চোর ঠিকানা নকল করেছে। কিন্তু network card-এর নিজের নম্বর থাকে, আর সেটি আলাদা। কোনো উত্তরই আসে না।", say: ["আমিই ATM। সত্যি!", "আপনার card আমি চিনি না। দরজা বন্ধ।"] },
        { t: "পোর্ট নিজেকে বন্ধ করেছে", do: ["Switch0, CLI।"], why: "একটি violation, অবস্থা err-disabled, আর switch অচেনা card-টি লিখে রেখেছে। আসল ব্যাংকে এখন অ্যালার্ম বাজত।" },
        { t: "সব আবার নিজের জায়গায়", do: ["Laptop সরান। ATM0 আবার Fa0/2-তে লাগান।", "Switch0: পোর্টটি আবার খুলুন। ফাইল সেভ করুন।"], why: "পোর্ট নিজে থেকে খোলে না। আগে কাউকে এসে দেখতে হয়। আমরা এটাই চাই।" }
      ],
      fix: [["প্রথম ping যায় না, পরেরগুলি যায়", "এটি স্বাভাবিক। প্রথম packet এলে তবেই tunnel তৈরি হয়।"], ["শাখা আর প্রধান অফিসে পৌঁছায় না", "বদলের পরে g0/0-এর নিজের ঠিকানা নেই। সেটি আছে g0/0.10-তে। Switch-এর পোর্ট trunk তো?"], ["Cash machine server-এ পৌঁছায় না", "Server-এ HTTPS চালু তো? প্রধান অফিস 192.168.50.0-এর পথ জানে তো? show ip route ospf দেখুন।"], ["পোর্ট লাল, লালই থাকে", "Port security সেটি বন্ধ করেছে। ঠিক ডিভাইস লাগান, তারপর পোর্টে shutdown আর no shutdown দিন।"]],
      quiz: ["ব্যাংক প্রধান অফিস থেকে ping করে cash machine-এ নজর রাখতে চায়। তালিকা নিষেধ করে। কী যোগ করবেন?", "Deny-র উপরে একটি লাইন: permit icmp 192.168.50.0 0.0.0.255 host 192.168.1.10 echo-reply। তখন মেশিন শুধু এই একটি server-এর ping-এর উত্তর দিতে পারে। নিজে থেকে সে এখনও কাউকে ping করতে পারে না।"],
      test: [
        { q: "Cash machine কোথায় পৌঁছাতে পারে?", o: ["শুধু bank server-এ, HTTPS দিয়ে", "সবখানে", "শুধু ডেস্কের PC-তে"], w: "তার কাজের জন্য একটি অনুমতিই যথেষ্ট।" },
        { q: "Internet-এ যে শোনে, সে কী দেখে?", o: ["শুধু encrypted packet", "হিসাবের নম্বর", "PIN"], w: "এটাই আমাদের সাঁজোয়া গাড়ি।" },
        { q: "চোরের laptop-এর কী হয়?", o: ["পোর্ট বন্ধ হয়ে যায়", "সে টাকা পায়", "সে ঠিকানা পায়"], w: "Port security শুধু মেশিনকে চেনে।" },
        { q: "এতগুলি তালা কেন?", o: ["একটি ভাঙলে বাকিগুলি ধরে রাখে", "দেখতে ভালো", "মহাকর্ষের নিয়ম"], w: "একে বলে defence in depth।" },
        { q: "খালি পোর্ট নিয়ে কী করি?", o: ["বন্ধ করে দিই", "খোলা রাখি", "রং করি"], w: "বন্ধ দরজায় পাহারাদার লাগে না।" }
      ],
      ask: [
        ["Least privilege মানে কী?", "প্রতিটি মানুষ আর ডিভাইস ঠিক ততটুকু অধিকার পাবে যতটুকু কাজের জন্য লাগে, তার বেশি নয়। আমাদের cash machine তার উদাহরণ: একটি server, একটি port।"],
        ["চোরের বিরুদ্ধে port security কি যথেষ্ট?", "না। MAC ঠিকানা copy করা যায়। এটি সহজ ঘটনা আটকায়। Certificate সহ 802.1X বেশি শক্ত, সঙ্গে তালা দেওয়া কেবলের নালি আর পোর্ট বদলালে alarm।"],
        ["GRE আর IPsec একসঙ্গে কেন?", "Crypto map-এর IPsec একা OSPF-এর multicast বহন করে না। GRE করে, আর IPsec সেই GRE-কে encrypt করে। নতুন নেটওয়ার্কে থাকে VTI, DMVPN বা SD-WAN।"],
        ["হাতে একশো tunnel না বানিয়ে একশো শাখা জুড়বেন কীভাবে?", "DMVPN বা SD-WAN দিয়ে: একটি template, এক জায়গা থেকে key বা certificate, আর শাখাগুলি দরকার হলে একে অন্যকে নিজেই খুঁজে নেয়।"],
        ["Line গেলে cash machine-এর কী হয়?", "সে টাকা দেওয়া বন্ধ করবে, বা ছোট সীমায় চলবে। তাই ব্যাংক দ্বিতীয় line রাখে, প্রায়ই mobile, তার নিজের tunnel সহ।"],
        ["Pre-shared key সবখানে এক হওয়া উচিত নয় কেন?", "এক শাখা থেকে ফাঁস হলে সব শাখা খোলা। প্রতিটি শাখার নিজের key ভালো, সবচেয়ে ভালো certificate।"]
      ]
    }
  };
}
