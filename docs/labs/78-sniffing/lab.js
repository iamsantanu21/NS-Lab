{
  const F = ["Laptop0", "Server1", "Switch1", "Router0", "Switch0", "Sniffer0", "PC0", "Server0", "link", "Laptop0.ip", "Server1.ip", "Router0.ip", "PC0.ip", "Server0.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20], D = [644, 528, 378, 34], T = ["192.168.1.10", "192.168.1.1"];
  window.LAB = {
    title: "Packet sniffing: Telnet vs SSH",
    goal: "See with your own eyes how a password travels over the cable, once open and once locked.",
    example: "Telnet is a postcard, everybody on the way can read it. SSH is a letter in a locked box.",
    need: "The network of Lab 70 and a Sniffer (End Devices)",
    file: "78-sniffing.pkt", audio: true, z: .74,
    nodes: { Laptop0: { x: 75, y: 108, kind: "laptop", ip: "203.0.113.66" }, Server1: { x: 75, y: 186, kind: "server", ip: "203.0.113.10" }, Switch1: { x: 215, y: 147, kind: "switch" }, Router0: { x: 350, y: 110, kind: "router", ip: "203.0.113.1 | 192.168.1.1" }, Switch0: { x: 485, y: 110, kind: "switch" }, Sniffer0: { x: 485, y: 195, kind: "hub" }, PC0: { x: 625, y: 108, ip: "192.168.1.10" }, Server0: { x: 625, y: 186, kind: "server", ip: "192.168.1.100" } },
    links: [["Laptop0", "Switch1"], ["Server1", "Switch1"], ["Switch1", "Router0"], ["Router0", "Switch0"], ["Sniffer0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "Since Lab 9 we have been saying: do not use Telnet, use SSH. But why? You can believe it, or you can see it. In this lab we listen to the cable while somebody logs in. After that you will never want to use Telnet again.", w: ["Telnet?", "SSH?", "Look for yourself"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 7 }] },
      { t: "Postcard and locked box", say: "Think of a postcard. The postman, the neighbour, everybody who has it in their hands can read it. Nobody has to break anything open. If you write your bank password on it, it is lost. A letter in a locked box takes the same way, but nobody can read it.", w: ["Postcard: everybody reads", "Locked box: nobody reads"],
        draw: [{ k: "row", x: 110, y: 150, t: 0, no: true, at: 2 }, { k: "row", x: 110, y: 250, t: 1, at: 13 }] },
      { t: "What is a sniffer?", say: "A sniffer is a device or a program that writes down all messages on a cable. Administrators use it to find faults, the best known one is Wireshark. But a thief can use the same tool. So the rule is: listen only in your own network, or with written permission.", w: ["Writes everything down", "Finds faults", "Only with permission"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1.5 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 13 }] },
      { t: "How does it hear anything?", say: "A switch sends a message only to the right port. So the sniffer normally hears almost nothing. In Lab 30 we learned the trick: a mirror port. The switch sends a copy of everything that PC0 says to the port of the sniffer.", w: ["PC0", "Switch", "Sniffer", "Copy"],
        draw: [{ k: "pc", x: 110, y: 130, t: 0, at: .5 }, { k: "part", x: 330, y: 130, w: 150, h: 70, t: 1, at: .8 }, { k: "part", x: 330, y: 300, w: 150, h: 70, t: 2, key: true, at: 3 }, { k: "line", x: 330, y: 170, x2: 330, y2: 262, at: 9 }, { k: "text", x: 400, y: 218, t: 3, at: 10 }] },
      { t: "Our plan", say: "PC0 logs in at the router with Telnet, and the sniffer listens. We read the password letter by letter. Then we change the router to SSH, log in again, and look once more.", w: ["Log in with Telnet", "Read the password", "Change to SSH", "Look again"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 4.5 }, { k: "row", y: 239, t: 2, at: 7 }, { k: "row", y: 316, t: 3, at: 9.5 }] }
    ],
    steps: [
      { t: "A listener in the network", img: "01-network", hi: [24, 160, 320, 400], show: F, do: ["Take the network of Lab 70 without its firewall and save it under a new name.", "Place a Sniffer (End Devices) and connect it to Fa0/4 of Switch0."], why: "The sniffer is a real thing in Packet Tracer. In real life it would be a laptop with Wireshark." },
      { t: "Allow Telnet at the router", img: "02-telnet", hi: C(186, 242), show: F, do: ["Router0, CLI. Make a user and allow only Telnet."], cmd: "enable\nconf t\nusername admin privilege 15 secret Lab78-Admin\nline vty 0 4\nlogin local\ntransport input telnet\nend\nwrite", why: "The password is long and is stored as secret. It will not help us at all, as you will see." },
      { t: "The mirror port", img: "03-mirror", hi: C(179, 277), show: F, do: ["Switch0, CLI. Copy everything that comes from PC0 to the sniffer."], cmd: "enable\nconf t\nmonitor session 1 source interface fa0/2 rx\nmonitor session 1 destination interface fa0/4\nend\nshow monitor", why: "PC0 is on Fa0/2. Rx means: what the switch receives there, so everything that PC0 sends. This is the copy trick of Lab 30." },
      { t: "Only what is interesting", img: "04-filter", hi: [780, 376, 60, 84], show: F, do: ["Sniffer0, GUI. Click Clear, then Edit Filters.", "First Show All/None, then on the page Misc tick only SSH and Telnet."], why: "Without a filter the list is full of STP and DTP. With these messages the switch looks for other switches. We do not need them now." },
      { t: "Somebody logs in", img: "05-login", hi: P(257, 327), show: F, do: ["PC0, Command Prompt. Log in, then type exit."], cmd: "telnet 192.168.1.1\nadmin\nLab78-Admin\nexit", why: "On the screen you do not see the password. It looks safe. But what went over the cable?",
        flow: [["PC0", "Switch0", "Telnet", "The first letter: L", "req", [...T, "port 23"]], ["Switch0", "Router0", "Telnet", "L, for the router.", "req", [...T, "port 23"]], ["Switch0", "Sniffer0", "Copy", "And one copy for the sniffer: L", "req", [...T, "port 23"]]] },
      { t: "The list is full", img: "06-list", hi: [424, 182, 216, 378], show: F, do: ["Look at Sniffer0."], why: "One message for almost every key. Telnet sends each letter alone, at once, when you press it." },
      { t: "The first letter", img: "07-letter", hi: D, show: F, do: ["Click on the messages one after another and scroll down to TELNET."], why: "TELNET DATA: L. Port 23, open and readable. This is the first letter of the password." },
      { t: "The next letter", img: "08-next", hi: D, show: F, do: ["Click on the next message."], why: "TELNET DATA: a. Then comes b, then 7, and so on. After eleven clicks the whole password lies in front of you: Lab78-Admin. We did not break anything, we only read." },
      { t: "Change to SSH", img: "09-ssh", hi: C(165, 249), show: F, do: ["Router0, CLI. Clear the list of the sniffer too."], cmd: "conf t\nip domain-name lab.local\ncrypto key generate rsa general-keys modulus 2048\nip ssh version 2\nline vty 0 4\ntransport input ssh\nend\nwrite\nshow ip ssh", why: "We know this from Lab 9. The router makes a pair of keys, and from now on only SSH may come in." },
      { t: "Log in again", img: "10-login2", hi: P(243, 327), show: F, do: ["PC0. First try Telnet, then SSH."], cmd: "telnet 192.168.1.1\nssh -l admin 192.168.1.1\nLab78-Admin\nexit", why: "Telnet is closed at once. SSH works, with the same user and the same password.",
        flow: [["PC0", "Switch0", "SSH", "?????", "req", [...T, "port 22"]], ["Switch0", "Router0", "SSH", "Only the router can open it.", "req", [...T, "port 22"]], ["Switch0", "Sniffer0", "Copy", "A copy of ?????", "req", [...T, "port 22"]]] },
      { t: "Nothing to read", img: "11-hidden", hi: D, show: F, do: ["Sniffer0. Click on the messages and scroll down.", "Save the file."], why: "ENCRYPTED DATA. The sniffer still sees that PC0 talks to the router on port 22. But what they say stays hidden. This is why we use SSH." }
    ],
    fix: [["The sniffer shows nothing", "Check show monitor on Switch0. The source must be the port of PC0, the destination the port of the sniffer. And the service must be On."], ["Only STP, CDP and DTP come", "Set the filter: only SSH and Telnet."], ["The list is full, new messages are missing", "The buffer holds 256 messages. Click Clear before you log in."], ["The sniffer has no connection any more", "A mirror destination no longer works as a normal port. This is right, it shall only listen."]],
    quiz: ["Your colleague says: our Telnet password has 30 characters, so it is safe. What do you answer?", "Length helps against guessing, not against reading. With Telnet every letter goes openly over the cable. Then the thief needs only 30 clicks. Only encryption helps, that is SSH."],
    test: [
      { q: "How does Telnet send the password?", o: ["Encrypted", "Letter by letter, open", "Not at all"], a: 1, w: "We could read each letter." },
      { q: "Which port does SSH use?", o: ["22", "23", "80"], a: 0, w: "Telnet uses 23." },
      { q: "Why does the sniffer hear PC0?", o: ["Because of the mirror port", "Because it is very loud", "Because it knows the password"], a: 0, w: "The switch sends it a copy." },
      { q: "What does the sniffer still see with SSH?", o: ["The password", "Who talks to whom, but not what", "Nothing at all"], a: 1, w: "Addresses and ports stay readable." },
      { q: "When may you use a sniffer?", o: ["Always and everywhere", "In your own network or with permission", "Only at night"], a: 1, w: "Listening to others is forbidden." }
    ],
    ask: [
      ["Which other old protocols send passwords openly?", "HTTP, FTP, POP3, IMAP and SMTP without TLS, SNMP version 1 and 2c, and TFTP, which has no password at all. Use HTTPS, SFTP, mail with TLS and SNMP version 3."],
      ["How could an attacker listen without a mirror port?", "With a hub or a tap in the cable, by MAC flooding, or with ARP spoofing as a man in the middle. Port security, DHCP snooping and dynamic ARP inspection work against this."],
      ["How does SSH protect the password?", "First both sides agree on a fresh key with Diffie-Hellman, and the server proves who it is with its host key. Only then the password is sent, inside the encrypted channel."],
      ["What does the message mean that the host key has changed?", "Either the device was newly set up, or somebody stands in the middle. Do not simply click it away, check the fingerprint another way."],
      ["What is better than a password with SSH?", "A key pair. The private key never leaves your computer, and nobody can guess it. In companies often together with AAA and a second factor."],
      ["What is the difference between a capture filter and a display filter in Wireshark?", "A capture filter decides what is recorded at all. A display filter only hides messages from what was already recorded."]
    ],
    hi: {
      title: "Packet sniffing: Telnet और SSH", goal: "अपनी आँखों से देखें कि पासवर्ड केबल पर कैसे जाता है, एक बार खुला और एक बार ताले में।",
      example: "Telnet पोस्टकार्ड है, रास्ते में हर कोई पढ़ सकता है। SSH ताले वाले बक्से में चिट्ठी है।", need: "Lab 70 का नेटवर्क और एक Sniffer (End Devices)",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 9 से हम कहते आ रहे हैं: Telnet मत लो, SSH लो। पर क्यों? आप मान सकते हैं, या ख़ुद देख सकते हैं। इस lab में कोई login करता है और हम केबल पर सुनते हैं। उसके बाद आप Telnet कभी नहीं लेना चाहेंगे।", w: ["Telnet?", "SSH?", "ख़ुद देखें"] },
        { t: "पोस्टकार्ड और ताले वाला बक्सा", say: "एक पोस्टकार्ड सोचिए। डाकिया, पड़ोसी, जिसके भी हाथ में आए, वह पढ़ सकता है। किसी को कुछ तोड़ना नहीं पड़ता। उस पर bank का पासवर्ड लिखा, तो वह गया। ताले वाले बक्से की चिट्ठी उसी रास्ते से जाती है, पर उसे कोई नहीं पढ़ सकता।", w: ["पोस्टकार्ड: सब पढ़ते हैं", "ताले वाला बक्सा: कोई नहीं"] },
        { t: "Sniffer क्या है?", say: "Sniffer एक डिवाइस या program है जो केबल के सारे संदेश लिख लेता है। Admin इससे ग़लतियाँ ढूँढते हैं, सबसे मशहूर Wireshark है। पर चोर भी यही औज़ार ले सकता है। इसलिए नियम है: सिर्फ़ अपने नेटवर्क में सुनें, या लिखी हुई इजाज़त के साथ।", w: ["सब लिख लेता है", "ग़लतियाँ ढूँढता है", "सिर्फ़ इजाज़त से"] },
        { t: "वह सुनता कैसे है?", say: "Switch संदेश सिर्फ़ सही पोर्ट पर भेजता है। इसलिए sniffer को आम तौर पर लगभग कुछ नहीं सुनाई देता। Lab 30 में हमने तरकीब सीखी थी: mirror port। PC0 जो भी कहे, switch उसकी एक नक़ल sniffer के पोर्ट पर भेजता है।", w: ["PC0", "Switch", "Sniffer", "नक़ल"] },
        { t: "हमारी योजना", say: "PC0 Telnet से router पर login करता है, और sniffer सुनता है। हम पासवर्ड एक-एक अक्षर पढ़ते हैं। फिर router को SSH पर बदलते हैं, दोबारा login करते हैं, और फिर देखते हैं।", w: ["Telnet से login", "पासवर्ड पढ़ें", "SSH पर बदलें", "फिर देखें"] }
      ],
      steps: [
        { t: "नेटवर्क में एक सुनने वाला", do: ["Lab 70 का नेटवर्क बिना firewall के लें और नए नाम से सेव करें।", "एक Sniffer (End Devices) रखें और उसे Switch0 के Fa0/4 से जोड़ें।"], why: "Packet Tracer में sniffer एक अलग डिवाइस है। असली ज़िंदगी में यह Wireshark वाला laptop होता।" },
        { t: "Router पर Telnet की इजाज़त", do: ["Router0, CLI। एक user बनाएँ और सिर्फ़ Telnet की इजाज़त दें।"], why: "पासवर्ड लंबा है और secret के रूप में रखा है। फिर भी इससे कोई मदद नहीं मिलेगी, यह आप देखेंगे।" },
        { t: "Mirror port", do: ["Switch0, CLI। PC0 से आने वाला सब sniffer पर नक़ल करें।"], why: "PC0, Fa0/2 पर है। Rx का मतलब है: switch को वहाँ जो मिले, यानी PC0 जो भी भेजे। यह Lab 30 वाली नक़ल की तरकीब है।" },
        { t: "सिर्फ़ काम की चीज़", do: ["Sniffer0, GUI। Clear पर क्लिक करें, फिर Edit Filters।", "पहले Show All/None, फिर Misc पन्ने पर सिर्फ़ SSH और Telnet चुनें।"], why: "बिना filter के सूची STP और DTP से भर जाती है। इन संदेशों से switch दूसरे switch खोजता है। अभी उनकी ज़रूरत नहीं।" },
        { t: "कोई login करता है", do: ["PC0, Command Prompt। Login करें, फिर exit लिखें।"], why: "Screen पर पासवर्ड नहीं दिखता। लगता है सब सुरक्षित है। पर केबल पर क्या गया?", say: ["पहला अक्षर: L", "L, router के लिए।", "और एक नक़ल sniffer के लिए: L"] },
        { t: "सूची भर गई", do: ["Sniffer0 देखें।"], why: "लगभग हर key के लिए एक संदेश। Telnet हर अक्षर अकेला भेजता है, उसी पल जब आप key दबाते हैं।" },
        { t: "पहला अक्षर", do: ["एक-एक संदेश पर क्लिक करें और नीचे TELNET तक जाएँ।"], why: "TELNET DATA: L। Port 23, खुला और पढ़ने लायक़। यह पासवर्ड का पहला अक्षर है।" },
        { t: "अगला अक्षर", do: ["अगले संदेश पर क्लिक करें।"], why: "TELNET DATA: a। फिर b, फिर 7, और इसी तरह आगे। ग्यारह क्लिक के बाद पूरा पासवर्ड सामने है: Lab78-Admin। हमने कुछ नहीं तोड़ा, सिर्फ़ पढ़ा।" },
        { t: "SSH पर बदलें", do: ["Router0, CLI। Sniffer की सूची भी साफ़ करें।"], why: "यह हमें Lab 9 से पता है। Router चाबियों की जोड़ी बनाता है, और अब से सिर्फ़ SSH अंदर आ सकता है।" },
        { t: "फिर login करें", do: ["PC0। पहले Telnet, फिर SSH आज़माएँ।"], why: "Telnet तुरंत बंद हो जाता है। SSH चलता है, उसी user और उसी पासवर्ड से।", say: ["?????", "इसे सिर्फ़ router खोल सकता है।", "????? की एक नक़ल"] },
        { t: "पढ़ने को कुछ नहीं", do: ["Sniffer0। संदेशों पर क्लिक करें और नीचे जाएँ।", "फ़ाइल सेव करें।"], why: "ENCRYPTED DATA। Sniffer अब भी देखता है कि PC0, port 22 पर router से बात कर रहा है। पर वे क्या कहते हैं, यह छिपा है। इसीलिए हम SSH लेते हैं।" }
      ],
      fix: [["Sniffer कुछ नहीं दिखाता", "Switch0 पर show monitor देखें। Source PC0 का पोर्ट हो, destination sniffer का। और service On हो।"], ["सिर्फ़ STP, CDP और DTP आते हैं", "Filter लगाएँ: सिर्फ़ SSH और Telnet।"], ["सूची भरी है, नए संदेश नहीं आते", "Buffer में 256 संदेश आते हैं। Login से पहले Clear दबाएँ।"], ["Sniffer अब किसी से बात नहीं कर पाता", "Mirror का destination सामान्य पोर्ट की तरह नहीं चलता। यह सही है, उसे सिर्फ़ सुनना है।"]],
      quiz: ["आपका साथी कहता है: हमारे Telnet पासवर्ड में 30 अक्षर हैं, इसलिए वह सुरक्षित है। आप क्या कहेंगे?", "लंबाई अंदाज़ा लगाने से बचाती है, पढ़ने से नहीं। Telnet में हर अक्षर केबल पर खुला जाता है। तब चोर को बस 30 क्लिक चाहिए। सिर्फ़ encryption मदद करता है, यानी SSH।"],
      test: [
        { q: "Telnet पासवर्ड कैसे भेजता है?", o: ["Encrypted", "एक-एक अक्षर, खुला", "भेजता ही नहीं"], w: "हम हर अक्षर पढ़ सके।" },
        { q: "SSH कौन-सा port लेता है?", o: ["22", "23", "80"], w: "Telnet 23 लेता है।" },
        { q: "Sniffer को PC0 क्यों सुनाई देता है?", o: ["Mirror port की वजह से", "क्योंकि वह बहुत ज़ोर से बोलता है", "क्योंकि उसे पासवर्ड पता है"], w: "Switch उसे नक़ल भेजता है।" },
        { q: "SSH में sniffer फिर भी क्या देखता है?", o: ["पासवर्ड", "कौन किससे बात करता है, पर क्या नहीं", "कुछ भी नहीं"], w: "पते और port पढ़े जा सकते हैं।" },
        { q: "Sniffer कब ले सकते हैं?", o: ["हमेशा, हर जगह", "अपने नेटवर्क में या इजाज़त से", "सिर्फ़ रात में"], w: "दूसरों की बातें सुनना मना है।" }
      ],
      ask: [
        ["और कौन-से पुराने protocol पासवर्ड खुला भेजते हैं?", "HTTP, FTP, बिना TLS वाले POP3, IMAP और SMTP, SNMP version 1 और 2c, और TFTP, जिसमें पासवर्ड होता ही नहीं। इनकी जगह HTTPS, SFTP, TLS वाला mail और SNMP version 3 लें।"],
        ["Mirror port के बिना हमलावर कैसे सुन सकता है?", "केबल में hub या tap लगाकर, MAC flooding से, या ARP spoofing से बीच में आकर। Port security, DHCP snooping और dynamic ARP inspection इससे बचाते हैं।"],
        ["SSH पासवर्ड को कैसे बचाता है?", "पहले दोनों Diffie-Hellman से नई चाबी तय करते हैं, और server अपनी host key से साबित करता है कि वह कौन है। उसके बाद ही पासवर्ड encrypted रास्ते के अंदर जाता है।"],
        ["Host key बदल गई, इस संदेश का मतलब क्या है?", "या तो डिवाइस नया लगाया गया है, या कोई बीच में खड़ा है। इसे यूँ ही न हटाएँ, fingerprint किसी और तरीक़े से जाँचें।"],
        ["SSH में पासवर्ड से बेहतर क्या है?", "Key की जोड़ी। Private key आपके कंप्यूटर से बाहर नहीं जाती, और कोई उसका अंदाज़ा नहीं लगा सकता। कंपनियों में अक्सर AAA और दूसरे factor के साथ।"],
        ["Wireshark में capture filter और display filter में क्या फ़र्क़ है?", "Capture filter तय करता है कि क्या रिकॉर्ड होगा। Display filter रिकॉर्ड हो चुके संदेशों में से सिर्फ़ कुछ छिपाता है।"]
      ]
    },
    bn: {
      title: "Packet sniffing: Telnet আর SSH", goal: "নিজের চোখে দেখুন পাসওয়ার্ড কেবলে কীভাবে যায়, একবার খোলা আর একবার তালাবন্ধ।",
      example: "Telnet একটি পোস্টকার্ড, পথে সবাই পড়তে পারে। SSH হলো তালা দেওয়া বাক্সে চিঠি।", need: "Lab 70-এর নেটওয়ার্ক আর একটি Sniffer (End Devices)",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 9 থেকে আমরা বলছি: Telnet নয়, SSH নিন। কিন্তু কেন? আপনি বিশ্বাস করতে পারেন, বা নিজে দেখতে পারেন। এই lab-এ কেউ login করে আর আমরা কেবলে কান পাতি। এরপর আপনি আর কখনও Telnet নিতে চাইবেন না।", w: ["Telnet?", "SSH?", "নিজে দেখুন"] },
        { t: "পোস্টকার্ড আর তালা দেওয়া বাক্স", say: "একটি পোস্টকার্ডের কথা ভাবুন। ডাকপিয়ন, প্রতিবেশী, যার হাতেই পড়ুক সে পড়তে পারে। কাউকে কিছু ভাঙতে হয় না। তাতে ব্যাংকের পাসওয়ার্ড লিখলে তা গেল। তালা দেওয়া বাক্সের চিঠি একই পথে যায়, কিন্তু কেউ পড়তে পারে না।", w: ["পোস্টকার্ড: সবাই পড়ে", "তালা দেওয়া বাক্স: কেউ না"] },
        { t: "Sniffer কী?", say: "Sniffer হলো এমন ডিভাইস বা program যা কেবলের সব বার্তা লিখে রাখে। Admin-রা এটি দিয়ে ভুল খোঁজেন, সবচেয়ে পরিচিত হলো Wireshark। কিন্তু চোরও একই যন্ত্র নিতে পারে। তাই নিয়ম: শুধু নিজের নেটওয়ার্কে শুনুন, বা লেখা অনুমতি নিয়ে।", w: ["সব লিখে রাখে", "ভুল খোঁজে", "শুধু অনুমতি নিয়ে"] },
        { t: "সে শোনে কীভাবে?", say: "Switch বার্তা শুধু ঠিক পোর্টে পাঠায়। তাই sniffer সাধারণত প্রায় কিছুই শোনে না। Lab 30-এ আমরা কৌশলটি শিখেছি: mirror port। PC0 যা বলে, switch তার একটি নকল sniffer-এর পোর্টে পাঠায়।", w: ["PC0", "Switch", "Sniffer", "নকল"] },
        { t: "আমাদের পরিকল্পনা", say: "PC0 Telnet দিয়ে router-এ login করে, আর sniffer শোনে। আমরা পাসওয়ার্ড একটি একটি অক্ষর পড়ি। তারপর router-কে SSH-এ বদলাই, আবার login করি, আর আবার দেখি।", w: ["Telnet দিয়ে login", "পাসওয়ার্ড পড়ুন", "SSH-এ বদলান", "আবার দেখুন"] }
      ],
      steps: [
        { t: "নেটওয়ার্কে একজন শ্রোতা", do: ["Lab 70-এর নেটওয়ার্ক firewall ছাড়া নিয়ে নতুন নামে সেভ করুন।", "একটি Sniffer (End Devices) রেখে Switch0-র Fa0/4-এ জুড়ুন।"], why: "Packet Tracer-এ sniffer একটি আলাদা ডিভাইস। বাস্তবে এটি হতো Wireshark সহ একটি laptop।" },
        { t: "Router-এ Telnet-এর অনুমতি", do: ["Router0, CLI। একটি user বানান আর শুধু Telnet-এর অনুমতি দিন।"], why: "পাসওয়ার্ডটি লম্বা আর secret হিসেবে রাখা। তবু এতে কোনো লাভ হবে না, আপনি দেখবেন।" },
        { t: "Mirror port", do: ["Switch0, CLI। PC0 থেকে আসা সবকিছুর নকল sniffer-এ পাঠান।"], why: "PC0 আছে Fa0/2-তে। Rx মানে: switch সেখানে যা পায়, মানে PC0 যা পাঠায় সব। এটি Lab 30-এর নকলের কৌশল।" },
        { t: "শুধু দরকারিটুকু", do: ["Sniffer0, GUI। Clear-এ ক্লিক করুন, তারপর Edit Filters।", "আগে Show All/None, তারপর Misc পাতায় শুধু SSH আর Telnet বাছুন।"], why: "Filter ছাড়া তালিকা STP আর DTP-তে ভরে যায়। এই বার্তা দিয়ে switch অন্য switch খোঁজে। এখন লাগবে না।" },
        { t: "কেউ login করে", do: ["PC0, Command Prompt। Login করুন, তারপর exit লিখুন।"], why: "পর্দায় পাসওয়ার্ড দেখা যায় না। মনে হয় সব নিরাপদ। কিন্তু কেবলে কী গেল?", say: ["প্রথম অক্ষর: L", "L, router-এর জন্য।", "আর sniffer-এর জন্য একটি নকল: L"] },
        { t: "তালিকা ভরা", do: ["Sniffer0 দেখুন।"], why: "প্রায় প্রতিটি key-র জন্য একটি বার্তা। Telnet প্রতিটি অক্ষর আলাদা পাঠায়, যে মুহূর্তে আপনি key চাপেন।" },
        { t: "প্রথম অক্ষর", do: ["একটি একটি বার্তায় ক্লিক করে নিচে TELNET পর্যন্ত যান।"], why: "TELNET DATA: L। Port 23, খোলা আর পড়ার মতো। এটি পাসওয়ার্ডের প্রথম অক্ষর।" },
        { t: "পরের অক্ষর", do: ["পরের বার্তায় ক্লিক করুন।"], why: "TELNET DATA: a। তারপর b, তারপর 7, আর এভাবেই চলে। এগারোটি ক্লিকের পরে পুরো পাসওয়ার্ড সামনে: Lab78-Admin। আমরা কিছুই ভাঙিনি, শুধু পড়েছি।" },
        { t: "SSH-এ বদলান", do: ["Router0, CLI। Sniffer-এর তালিকাও মুছুন।"], why: "এটি আমরা Lab 9 থেকে জানি। Router এক জোড়া চাবি বানায়, আর এখন থেকে শুধু SSH ঢুকতে পারে।" },
        { t: "আবার login করুন", do: ["PC0। আগে Telnet, তারপর SSH চেষ্টা করুন।"], why: "Telnet সঙ্গে সঙ্গে বন্ধ হয়। SSH চলে, একই user আর একই পাসওয়ার্ড দিয়ে।", say: ["?????", "এটি শুধু router খুলতে পারে।", "?????-এর একটি নকল"] },
        { t: "পড়ার কিছু নেই", do: ["Sniffer0। বার্তাগুলিতে ক্লিক করে নিচে যান।", "ফাইল সেভ করুন।"], why: "ENCRYPTED DATA। Sniffer এখনও দেখে যে PC0 port 22-এ router-এর সঙ্গে কথা বলছে। কিন্তু কী বলছে তা লুকানো। এই জন্যই আমরা SSH নিই।" }
      ],
      fix: [["Sniffer কিছুই দেখায় না", "Switch0-তে show monitor দেখুন। Source হবে PC0-র পোর্ট, destination sniffer-এর পোর্ট। আর service On থাকতে হবে।"], ["শুধু STP, CDP আর DTP আসে", "Filter দিন: শুধু SSH আর Telnet।"], ["তালিকা ভরা, নতুন বার্তা আসে না", "Buffer-এ 256টি বার্তা ধরে। Login-এর আগে Clear চাপুন।"], ["Sniffer আর কারও সঙ্গে কথা বলতে পারে না", "Mirror-এর destination সাধারণ পোর্টের মতো চলে না। এটিই ঠিক, তার কাজ শুধু শোনা।"]],
      quiz: ["আপনার সহকর্মী বলেন: আমাদের Telnet পাসওয়ার্ডে 30টি অক্ষর, তাই এটি নিরাপদ। আপনি কী বলবেন?", "লম্বা হলে অনুমান করা কঠিন, কিন্তু পড়া নয়। Telnet-এ প্রতিটি অক্ষর কেবলে খোলা যায়। তখন চোরের লাগে শুধু 30টি ক্লিক। একমাত্র encryption-ই কাজে লাগে, মানে SSH।"],
      test: [
        { q: "Telnet পাসওয়ার্ড কীভাবে পাঠায়?", o: ["Encrypted", "একটি একটি অক্ষর, খোলা", "পাঠায়ই না"], w: "আমরা প্রতিটি অক্ষর পড়তে পেরেছি।" },
        { q: "SSH কোন port নেয়?", o: ["22", "23", "80"], w: "Telnet নেয় 23।" },
        { q: "Sniffer PC0-কে শুনতে পায় কেন?", o: ["Mirror port-এর জন্য", "কারণ সে খুব জোরে কথা বলে", "কারণ সে পাসওয়ার্ড জানে"], w: "Switch তাকে নকল পাঠায়।" },
        { q: "SSH-এও sniffer কী দেখে?", o: ["পাসওয়ার্ড", "কে কার সঙ্গে কথা বলে, কিন্তু কী বলে তা নয়", "কিছুই না"], w: "ঠিকানা আর port পড়া যায়।" },
        { q: "Sniffer কখন নেওয়া যায়?", o: ["সবসময়, সব জায়গায়", "নিজের নেটওয়ার্কে বা অনুমতি নিয়ে", "শুধু রাতে"], w: "অন্যের কথা শোনা মানা।" }
      ],
      ask: [
        ["আর কোন পুরোনো protocol পাসওয়ার্ড খোলা পাঠায়?", "HTTP, FTP, TLS ছাড়া POP3, IMAP আর SMTP, SNMP version 1 আর 2c, আর TFTP, যাতে পাসওয়ার্ডই নেই। এর বদলে HTTPS, SFTP, TLS সহ mail আর SNMP version 3 নিন।"],
        ["Mirror port ছাড়া আক্রমণকারী কীভাবে শুনতে পারে?", "কেবলে hub বা tap বসিয়ে, MAC flooding দিয়ে, বা ARP spoofing করে মাঝখানে দাঁড়িয়ে। Port security, DHCP snooping আর dynamic ARP inspection এর বিরুদ্ধে কাজ করে।"],
        ["SSH পাসওয়ার্ড কীভাবে রক্ষা করে?", "প্রথমে দুজন Diffie-Hellman দিয়ে নতুন চাবি ঠিক করে, আর server নিজের host key দিয়ে প্রমাণ করে সে কে। তারপরই পাসওয়ার্ড encrypted পথের ভেতরে যায়।"],
        ["Host key বদলে গেছে, এই বার্তার মানে কী?", "হয় ডিভাইসটি নতুন করে বসানো হয়েছে, নয় কেউ মাঝখানে দাঁড়িয়ে। এমনি সরিয়ে দেবেন না, fingerprint অন্য উপায়ে মিলিয়ে দেখুন।"],
        ["SSH-এ পাসওয়ার্ডের চেয়ে ভালো কী?", "এক জোড়া key। Private key কখনও আপনার কম্পিউটারের বাইরে যায় না, আর কেউ তা অনুমান করতে পারে না। কোম্পানিতে প্রায়ই AAA আর দ্বিতীয় factor-এর সঙ্গে।"],
        ["Wireshark-এ capture filter আর display filter-এর তফাত কী?", "Capture filter ঠিক করে কী রেকর্ড হবে। Display filter রেকর্ড হওয়া বার্তার মধ্যে শুধু কিছু লুকিয়ে রাখে।"]
      ]
    }
  };
}
