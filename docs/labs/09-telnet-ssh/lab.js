{
  const FULL = ["Switch0", "Router0", "PC0", "link", "con", "Router0.ip", "Switch0.ip", "PC0.ip"], go = (kind, a, b) => [["PC0", "Switch0", kind, a, "req", ["PC0", "Router0", "k"]], ["Switch0", "Router0", kind, b, "req", ["PC0", "Router0", "k"]]];
  window.LAB = {
    title: "Telnet and SSH",
    goal: "Control a router from far away. First with Telnet, then with SSH, and see why SSH is safe.",
    example: "Telnet is like a postcard: everyone on the way can read it. SSH is like a locked box: only the receiver can open it.",
    need: "The network from Lab 8, with the router set up",
    file: "09-telnet-ssh.pkt", audio: true, z: .8,
    nodes: {
      Switch0: { x: 150, y: 104, kind: "switch", ip: "192.168.1.2", mac: "00D0.D38C.33B5" }, Router0: { x: 550, y: 104, kind: "router", ip: "192.168.1.1", mac: "000C.CFD3.8401" },
      PC0: { x: 350, y: 186, ip: "192.168.1.10", mac: "00D0.D3E8.07A2" }
    },
    links: [["PC0", "Switch0"], ["Router0", "Switch0"], ["PC0", "Router0", "con"]],
    idea: [
      { t: "Why do we need this?", say: "In Lab 8 we used a console cable. But what if the router is in another city? You cannot travel there for every small change. You need a way to control it from your own desk.", w: ["You are here", "Router in another city", "Too far for a cable"],
        draw: [{ k: "road", x: 150, y: 210, x2: 490, y2: 210, at: 1 }, { k: "pc", x: 110, y: 190, t: "PC", at: .2 }, { k: "router", x: 530, y: 195, t: "Router", at: .6 }, { k: "text", x: 110, y: 300, t: 0, at: 1.5 }, { k: "text", x: 510, y: 300, t: 1, at: 2 }, { k: "say", x: 320, y: 120, t: 2, at: 4 }] },
      { t: "A postcard and a locked box", say: "You want to send a secret to a friend. If you write it on a postcard, everyone on the way can read it. If you put it in a locked box, they see only the box. Telnet is the postcard. SSH is the locked box.", w: ["Postcard: my secret is 1234", "Locked box", "Easy to read!", "I see only a box"],
        draw: [{ k: "house", x: 80, y: 190, t: "A", z: .9, at: .2 }, { k: "house", x: 560, y: 190, t: "B", z: .9, at: .4 }, { k: "go", icon: "letter", x: 140, y: 130, x2: 500, y2: 130, at: 3 }, { k: "text", x: 320, y: 85, t: 0, at: 3 }, { k: "say", x: 320, y: 190, t: 2, at: 4.5, end: 8 }, { k: "go", icon: "box", x: 140, y: 270, x2: 500, y2: 270, at: 8.5 }, { k: "text", x: 320, y: 325, t: 1, at: 8.5 }, { k: "say", x: 320, y: 215, t: 3, at: 10 }] },
      { t: "Telnet", say: "Telnet is old and simple. Every letter you type goes to the router as plain text. The password goes the same way. Anyone who can see the cable can read it. Telnet uses port 23.", w: ["Every letter is open", "I can read: c i s c o"],
        draw: [{ k: "line", x: 170, y: 230, x2: 460, y2: 230, at: .4 }, { k: "pc", x: 110, y: 230, t: "PC0", z: .9, at: .2 }, { k: "router", x: 530, y: 230, t: "R1", at: .4 }, ...["c", "i", "s", "c", "o"].map((c, i) => ({ k: "text", x: 230 + i * 45, y: 205, t: c, z: 1.5, at: 3 + i * .5 })), { k: "say", x: 320, y: 110, t: 1, at: 7 }, { k: "text", x: 320, y: 330, t: 0, at: 9 }] },
      { t: "SSH", say: "SSH does the same job, but first it scrambles every letter with a secret key. Only the PC and the router have this key. Someone in the middle sees only nonsense. SSH uses port 22.", w: ["Every letter is scrambled", "What is this?"],
        draw: [{ k: "line", x: 170, y: 230, x2: 460, y2: 230, at: .4 }, { k: "pc", x: 110, y: 230, t: "PC0", z: .9, at: .2 }, { k: "router", x: 530, y: 230, t: "R1", at: .4 }, ...["#", "7", "x", "?", "%"].map((c, i) => ({ k: "text", x: 230 + i * 45, y: 205, t: c, z: 1.5, at: 3 + i * .5 })), { k: "say", x: 320, y: 110, t: 1, at: 7 }, { k: "text", x: 320, y: 330, t: 0, at: 9 }] },
      { t: "What does SSH need?", say: "SSH needs four things on the router. A name and a domain name, because the key gets its name from them. A user with a password. A key. And a rule that only SSH may come in.", w: ["Name and domain name", "A user with a password", "A key", "Rule: only SSH may come in"],
        draw: [{ k: "row", y: 85, t: 0, at: 2 }, { k: "row", y: 162, t: 1, at: 5 }, { k: "row", y: 239, t: 2, at: 7 }, { k: "row", y: 316, t: 3, at: 8.5 }] },
      { t: "Our plan", say: "We will log in with Telnet and look inside the message. Then we do the same with SSH and compare.", w: ["Log in with Telnet", "Read the letter in the message", "Set up SSH and close Telnet", "Look again: nothing to read"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network", img: "01-open", hi: [68, 220, 272, 290], show: FULL, do: ["Open the file from Lab 8.", "Click Router0 and open the CLI tab.", "Log in: cisco, then enable, then class."], why: "The router already has its name, its passwords and its address. Without an address, nobody can reach it over the network." },
      { t: "Allow Telnet", img: "02-telnet-on", hi: [416, 485, 446, 109], show: FULL, do: ["Type the commands.", "Then type end."], cmd: "configure terminal\nline vty 0 4\npassword cisco\nlogin\ntransport input telnet", why: "The vty lines are the doors for people who come over the network. The numbers 0 to 4 mean five doors, so five people can work at the same time." },
      { t: "Call the router from the PC", img: "03-telnet-ask", hi: [418, 571, 286, 109], show: FULL, do: ["Click PC0, Desktop, Command Prompt.", "Type the command."], cmd: "telnet 192.168.1.1", why: "You see the warning Staff only, and the router asks for the password. This time we came through the network, not through the console cable." },
      { t: "You are inside", img: "04-telnet-in", hi: [418, 557, 506, 123], show: FULL, do: ["Type the password cisco and press Enter.", "Type the command below."], cmd: "show users", why: "The line starts with R1, so you are on the router now. The line with the star is you: vty 0, coming from 192.168.1.10." },
      { t: "Get ready to look inside", img: "05-filter", hi: [527, 385, 70, 64], show: FULL, do: ["Click Simulation at the bottom right.", "Click Show All/None, then Edit Filters.", "Open Misc and tick SSH and Telnet. Close the small window."], why: "The clock is stopped now. We will see only the messages of Telnet and SSH." },
      { t: "Type one letter", img: "06-letter", hi: [178, 438, 54, 48], show: FULL, do: ["Click PC0 to see the Command Prompt again.", "Type the letter k. Do not press Enter.", "An envelope appears on PC0."], cmd: "k", why: "Telnet sends every letter at once, one by one. This envelope carries only one letter." },
      { t: "Open the envelope", img: "07-telnet-osi", hi: [690, 203, 262, 70], show: FULL, do: ["Click the envelope on PC0.", "Look at Layer 7 and Layer 4 on the right."], why: "Layer 7 says TELNET. Layer 4 says Dst Port: 23. A port number is like a room number: it tells the router which program the message is for." },
      { t: "Read the secret", img: "08-telnet-data", hi: [433, 479, 456, 81], show: FULL, do: ["Click the Outbound PDU Details tab.", "Scroll down to the end."], why: "There it is: TELNET DATA:k. Anyone on the way can read it. A password travels in the same way, letter by letter.",
        flow: go("TELNET", "Here is a letter: k", "I can read it: k") },
      { t: "Make the keys for SSH", img: "09-keys", hi: [416, 457, 526, 151], show: FULL, do: ["Go back to Realtime. Delete the letter k and type exit on the PC.", "On the router, type the commands.", "When it asks for the size, type 2048."], cmd: "configure terminal\nip domain-name lab.local\nusername admin secret cisco\ncrypto key generate rsa\n2048", why: "The key gets the name R1.lab.local. That is why the router needs a name and a domain name first. A longer key is safer, so do not take the old size 512." },
      { t: "Close Telnet, open SSH", img: "10-ssh-only", hi: [416, 387, 436, 181], show: FULL, do: ["Type the commands.", "Then type end, and check with show ip ssh.", "Save with copy running-config startup-config."], cmd: "ip ssh version 2\nline vty 0 4\nlogin local\ntransport input ssh", why: "The words login local mean: use the names saved on this router, such as admin. The last command lets only SSH in. Version 2 is the safe version." },
      { t: "Telnet is closed", img: "11-telnet-closed", hi: [418, 571, 376, 109], show: FULL, do: ["On PC0, try Telnet again. The router closes it at once.", "Now try SSH. The letter l stands for login name."], cmd: "telnet 192.168.1.1\nssh -l admin 192.168.1.1", why: "The postcard is refused. The locked box is welcome, and the router asks for the password of admin." },
      { t: "Inside with SSH", img: "12-ssh-in", hi: [418, 571, 638, 81], show: FULL, do: ["Type the password cisco.", "Type the command below."], cmd: "show ssh", why: "You see your user name, admin, and the word aes. AES is the method that scrambles every message." },
      { t: "Type the same letter", img: "13-ssh-osi", hi: [690, 203, 262, 70], show: FULL, do: ["Click Simulation again.", "On PC0, type the letter k and open the envelope."], cmd: "k", why: "Layer 7 says SSH now, and the port is 22. So far it looks almost the same." },
      { t: "Nothing to read", img: "14-ssh-data", hi: [433, 479, 456, 81], show: FULL, do: ["Click the Outbound PDU Details tab.", "Scroll down to the end and compare."], why: "Now it says ENCRYPTED DATA. The letter k is inside, but nobody on the way can read it. That is why engineers use SSH and not Telnet.",
        flow: go("SSH", "Here is a locked box.", "I cannot read it.") }
    ],
    fix: [["Telnet or SSH does not connect at all", "First ping 192.168.1.1. If the ping fails, check the cables, the address and no shutdown."], ["The router says: Please define a hostname other than Router", "The key needs a name. Type hostname R1 and ip domain-name lab.local, then make the key again."], ["SSH asks for a password but refuses it", "Check that you typed ssh -l admin with a small letter L, and that login local is on the vty lines."]],
    quiz: ["Set up SSH on Switch0 too. Which commands do you need?", "The same ones: ip domain-name, username admin secret, crypto key generate rsa, ip ssh version 2, and on the vty lines login local and transport input ssh. A 2960 switch has lines 0 to 15, so use line vty 0 15."],
    test: [
      { q: "What is the main problem with Telnet?", o: ["It is slow", "It sends everything as plain text", "It needs a console cable"], a: 1, w: "Anyone on the way can read the letters, even the password." },
      { q: "Which port does SSH use?", o: ["22", "23", "80"], a: 0, w: "SSH uses port 22 and Telnet uses port 23." },
      { q: "What does transport input ssh do?", o: ["It turns off the router", "It lets only SSH in", "It makes a key"], a: 1, w: "After this command, Telnet is refused." },
      { q: "Which command makes the keys?", o: ["login local", "ip ssh version 2", "crypto key generate rsa"], a: 2, w: "The router needs a name and a domain name before you use it." },
      { q: "How many people can use line vty 0 4 at the same time?", o: ["4", "5", "1"], a: 1, w: "The lines are 0, 1, 2, 3 and 4. That is five lines." }
    ],
    ask: [
      ["What is the difference between Telnet and SSH?", "Both give a command line over the network. Telnet sends plain text on TCP port 23. SSH encrypts everything and uses TCP port 22."],
      ["What do you need before SSH works on a Cisco router?", "A hostname, a domain name, an RSA key, a local user, and vty lines with login local and transport input ssh."],
      ["What is the difference between login and login local?", "Login asks only for the password set on the line. Login local asks for a user name and password from the list on the device."],
      ["Why is SSH version 2 better than version 1?", "Version 1 has known security holes. Version 2 has stronger encryption and a safer way to exchange keys."],
      ["How can you limit who may use SSH?", "Make an access list with the allowed addresses and put it on the vty lines with access-class."]
    ],
    hi: {
      title: "Telnet और SSH", goal: "दूर से router को चलाएँ। पहले Telnet से, फिर SSH से, और देखें कि SSH सुरक्षित क्यों है।",
      example: "Telnet पोस्टकार्ड जैसा है: रास्ते में कोई भी पढ़ सकता है। SSH ताला लगे डिब्बे जैसा है: सिर्फ़ पाने वाला खोल सकता है।", need: "Lab 8 का नेटवर्क, जिसमें router सेट हो चुका है",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 8 में हमने console केबल लगाई थी। पर अगर router दूसरे शहर में हो, तो क्या करें? हर छोटे बदलाव के लिए वहाँ नहीं जा सकते। उसे अपनी मेज़ से चलाने का तरीक़ा चाहिए।", w: ["आप यहाँ हैं", "दूसरे शहर का router", "केबल के लिए बहुत दूर"] },
        { t: "पोस्टकार्ड और ताला लगा डिब्बा", say: "आपको दोस्त को एक गुप्त बात भेजनी है। पोस्टकार्ड पर लिखेंगे, तो रास्ते में हर कोई पढ़ लेगा। ताला लगे डिब्बे में रखेंगे, तो लोगों को सिर्फ़ डिब्बा दिखेगा। Telnet पोस्टकार्ड है। SSH ताला लगा डिब्बा है।", w: ["पोस्टकार्ड: मेरा कोड 1234 है", "ताला लगा डिब्बा", "पढ़ना आसान है!", "मुझे सिर्फ़ डिब्बा दिखता है"] },
        { t: "Telnet", say: "Telnet पुराना और सरल है। आप जो भी अक्षर लिखते हैं, वह router तक खुला जाता है। पासवर्ड भी इसी तरह जाता है। जो केबल देख सकता है, वह इसे पढ़ सकता है। Telnet पोर्ट 23 इस्तेमाल करता है।", w: ["हर अक्षर खुला है", "मैं पढ़ सकता हूँ: c i s c o"] },
        { t: "SSH", say: "SSH भी यही काम करता है, पर पहले हर अक्षर को एक गुप्त चाबी से उलझा देता है। यह चाबी सिर्फ़ PC और router के पास होती है। बीच वाले को सिर्फ़ बेमतलब अक्षर दिखते हैं। SSH पोर्ट 22 इस्तेमाल करता है।", w: ["हर अक्षर उलझा हुआ है", "यह क्या है?"] },
        { t: "SSH को क्या चाहिए?", say: "SSH के लिए router पर चार चीज़ें चाहिए। नाम और domain name, क्योंकि चाबी का नाम इन्हीं से बनता है। पासवर्ड वाला एक user। एक चाबी। और यह नियम कि सिर्फ़ SSH अंदर आ सकता है।", w: ["नाम और domain name", "पासवर्ड वाला user", "एक चाबी", "नियम: सिर्फ़ SSH आ सकता है"] },
        { t: "हमारी योजना", say: "हम Telnet से login करेंगे और संदेश के अंदर देखेंगे। फिर यही काम SSH से करके तुलना करेंगे।", w: ["Telnet से login करें", "संदेश में अक्षर पढ़ें", "SSH लगाएँ, Telnet बंद करें", "फिर देखें: पढ़ने को कुछ नहीं"] }
      ],
      steps: [
        { t: "नेटवर्क खोलें", do: ["Lab 8 की फ़ाइल खोलें।", "Router0 पर क्लिक करें और CLI टैब खोलें।", "Login करें: cisco, फिर enable, फिर class।"], why: "Router के पास नाम, पासवर्ड और पता पहले से है। पते के बिना नेटवर्क से कोई उस तक नहीं पहुँच सकता।" },
        { t: "Telnet की अनुमति दें", do: ["कमांड लिखें।", "फिर end लिखें।"], why: "vty लाइनें उन लोगों के दरवाज़े हैं जो नेटवर्क से आते हैं। 0 से 4 का मतलब है पाँच दरवाज़े, यानी पाँच लोग एक साथ काम कर सकते हैं।" },
        { t: "PC से router को बुलाएँ", do: ["PC0, Desktop, फिर Command Prompt पर क्लिक करें।", "कमांड लिखें।"], why: "Staff only की चेतावनी दिखती है और router पासवर्ड माँगता है। इस बार हम console केबल से नहीं, नेटवर्क से आए हैं।" },
        { t: "आप अंदर हैं", do: ["पासवर्ड cisco लिखें और Enter दबाएँ।", "नीचे दी गई कमांड लिखें।"], why: "पंक्ति R1 से शुरू होती है, यानी अब आप router पर हैं। तारे वाली पंक्ति आपकी है: vty 0, जो 192.168.1.10 से आई है।" },
        { t: "अंदर देखने की तैयारी", do: ["नीचे दाईं ओर Simulation पर क्लिक करें।", "Show All/None पर क्लिक करें, फिर Edit Filters पर।", "Misc खोलें और SSH और Telnet पर निशान लगाएँ। छोटी विंडो बंद करें।"], why: "अब घड़ी रुकी है। हमें सिर्फ़ Telnet और SSH के संदेश दिखेंगे।" },
        { t: "एक अक्षर लिखें", do: ["Command Prompt फिर से देखने के लिए PC0 पर क्लिक करें।", "अक्षर k लिखें। Enter न दबाएँ।", "PC0 पर एक लिफ़ाफ़ा दिखता है।"], why: "Telnet हर अक्षर तुरंत भेजता है, एक-एक करके। इस लिफ़ाफ़े में सिर्फ़ एक अक्षर है।" },
        { t: "लिफ़ाफ़ा खोलें", do: ["PC0 पर रखे लिफ़ाफ़े पर क्लिक करें।", "दाईं ओर Layer 7 और Layer 4 देखें।"], why: "Layer 7 पर TELNET लिखा है। Layer 4 पर Dst Port: 23 लिखा है। पोर्ट नंबर कमरे के नंबर जैसा है: वह बताता है कि संदेश किस प्रोग्राम के लिए है।" },
        { t: "गुप्त बात पढ़ें", do: ["Outbound PDU Details टैब पर क्लिक करें।", "नीचे आख़िर तक जाएँ।"], why: "यह रहा: TELNET DATA:k। रास्ते में कोई भी इसे पढ़ सकता है। पासवर्ड भी इसी तरह जाता है, एक-एक अक्षर करके।", say: ["यह लीजिए एक अक्षर: k", "मैं इसे पढ़ सकता हूँ: k"] },
        { t: "SSH के लिए चाबी बनाएँ", do: ["Realtime पर लौटें। PC पर k मिटाएँ और exit लिखें।", "Router पर कमांड लिखें।", "जब आकार पूछे, तो 2048 लिखें।"], why: "चाबी का नाम R1.lab.local बनता है। इसीलिए पहले router का नाम और domain name चाहिए। लंबी चाबी ज़्यादा सुरक्षित है, इसलिए पुराना आकार 512 न लें।" },
        { t: "Telnet बंद, SSH चालू", do: ["कमांड लिखें।", "फिर end लिखें और show ip ssh से जाँचें।", "copy running-config startup-config से सेव करें।"], why: "login local का मतलब है: इसी router पर सेव किए गए नाम इस्तेमाल करो, जैसे admin। आख़िरी कमांड सिर्फ़ SSH को अंदर आने देती है। Version 2 सुरक्षित version है।" },
        { t: "Telnet बंद है", do: ["PC0 पर फिर से Telnet आज़माएँ। Router उसे तुरंत बंद कर देता है।", "अब SSH आज़माएँ। अक्षर l का मतलब है login name।"], why: "पोस्टकार्ड लौटा दिया गया। ताला लगा डिब्बा मंज़ूर है, और router, admin का पासवर्ड माँगता है।" },
        { t: "SSH से अंदर", do: ["पासवर्ड cisco लिखें।", "नीचे दी गई कमांड लिखें।"], why: "आपका user name, admin, दिखता है और aes शब्द भी। AES वह तरीक़ा है जो हर संदेश को उलझा देता है।" },
        { t: "वही अक्षर लिखें", do: ["फिर से Simulation पर क्लिक करें।", "PC0 पर अक्षर k लिखें और लिफ़ाफ़ा खोलें।"], why: "अब Layer 7 पर SSH लिखा है और पोर्ट 22 है। अभी तक सब लगभग एक जैसा दिखता है।" },
        { t: "पढ़ने को कुछ नहीं", do: ["Outbound PDU Details टैब पर क्लिक करें।", "नीचे आख़िर तक जाएँ और तुलना करें।"], why: "अब ENCRYPTED DATA लिखा है। अक्षर k अंदर है, पर रास्ते में कोई उसे पढ़ नहीं सकता। इसीलिए इंजीनियर Telnet नहीं, SSH इस्तेमाल करते हैं।", say: ["यह लीजिए ताला लगा डिब्बा।", "मैं इसे पढ़ नहीं सकता।"] }
      ],
      fix: [["Telnet या SSH जुड़ता ही नहीं", "पहले 192.168.1.1 को ping करें। Ping न चले, तो केबल, पता और no shutdown जाँचें।"], ["Router कहता है: Please define a hostname other than Router", "चाबी को नाम चाहिए। hostname R1 और ip domain-name lab.local लिखें, फिर चाबी दोबारा बनाएँ।"], ["SSH पासवर्ड माँगता है पर मानता नहीं", "देखें कि ssh -l admin में छोटा L लिखा है, और vty लाइनों पर login local लगा है।"]],
      quiz: ["Switch0 पर भी SSH लगाएँ। कौन-सी कमांड चाहिए?", "वही: ip domain-name, username admin secret, crypto key generate rsa, ip ssh version 2, और vty लाइनों पर login local और transport input ssh। 2960 switch में 0 से 15 तक लाइनें होती हैं, इसलिए line vty 0 15 लिखें।"],
      test: [
        { q: "Telnet की सबसे बड़ी दिक़्क़त क्या है?", o: ["वह धीमा है", "वह सब कुछ खुला भेजता है", "उसे console केबल चाहिए"], w: "रास्ते में कोई भी अक्षर पढ़ सकता है, पासवर्ड भी।" },
        { q: "SSH कौन-सा पोर्ट इस्तेमाल करता है?", o: ["22", "23", "80"], w: "SSH पोर्ट 22 और Telnet पोर्ट 23 इस्तेमाल करता है।" },
        { q: "transport input ssh क्या करता है?", o: ["Router बंद करता है", "सिर्फ़ SSH को अंदर आने देता है", "चाबी बनाता है"], w: "इस कमांड के बाद Telnet लौटा दिया जाता है।" },
        { q: "चाबी किस कमांड से बनती है?", o: ["login local", "ip ssh version 2", "crypto key generate rsa"], w: "इससे पहले router को नाम और domain name चाहिए।" },
        { q: "line vty 0 4 पर एक साथ कितने लोग काम कर सकते हैं?", o: ["4", "5", "1"], w: "लाइनें 0, 1, 2, 3 और 4 हैं, यानी पाँच।" }
      ],
      ask: [
        ["Telnet और SSH में क्या फ़र्क़ है?", "दोनों नेटवर्क से command line देते हैं। Telnet, TCP पोर्ट 23 पर खुला टेक्स्ट भेजता है। SSH सब कुछ encrypt करता है और TCP पोर्ट 22 इस्तेमाल करता है।"],
        ["Cisco router पर SSH चलाने से पहले क्या चाहिए?", "Hostname, domain name, RSA key, एक local user, और vty लाइनों पर login local और transport input ssh।"],
        ["Login और login local में क्या फ़र्क़ है?", "Login सिर्फ़ लाइन पर लगा पासवर्ड माँगता है। Login local डिवाइस की सूची से user name और पासवर्ड माँगता है।"],
        ["SSH version 2, version 1 से बेहतर क्यों है?", "Version 1 में सुरक्षा की जानी-मानी कमज़ोरियाँ हैं। Version 2 में मज़बूत encryption और चाबी बदलने का सुरक्षित तरीक़ा है।"],
        ["SSH कौन इस्तेमाल करे, यह कैसे सीमित करेंगे?", "जिन पतों को अनुमति है, उनकी access list बनाएँ और उसे access-class से vty लाइनों पर लगाएँ।"]
      ]
    },
    bn: {
      title: "Telnet ও SSH", goal: "দূর থেকে router চালান। আগে Telnet দিয়ে, তারপর SSH দিয়ে, আর দেখুন SSH কেন নিরাপদ।",
      example: "Telnet পোস্টকার্ডের মতো: পথে যে কেউ পড়তে পারে। SSH তালা দেওয়া বাক্সের মতো: শুধু প্রাপকই খুলতে পারে।", need: "Lab 8-এর নেটওয়ার্ক, যেখানে router সেট করা আছে",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 8-এ আমরা console কেবল লাগিয়েছিলাম। কিন্তু router যদি অন্য শহরে থাকে? প্রতিটি ছোট বদলের জন্য সেখানে যাওয়া যায় না। নিজের টেবিল থেকেই সেটি চালানোর উপায় চাই।", w: ["আপনি এখানে", "অন্য শহরের router", "কেবলের জন্য অনেক দূর"] },
        { t: "পোস্টকার্ড আর তালা দেওয়া বাক্স", say: "আপনি বন্ধুকে একটি গোপন কথা পাঠাতে চান। পোস্টকার্ডে লিখলে পথে সবাই পড়ে ফেলবে। তালা দেওয়া বাক্সে রাখলে তারা শুধু বাক্সটাই দেখবে। Telnet হলো পোস্টকার্ড। SSH হলো তালা দেওয়া বাক্স।", w: ["পোস্টকার্ড: আমার কোড 1234", "তালা দেওয়া বাক্স", "পড়া খুব সহজ!", "আমি শুধু বাক্স দেখি"] },
        { t: "Telnet", say: "Telnet পুরোনো আর সহজ। আপনি যে অক্ষরই লেখেন, সেটি router-এর কাছে খোলা যায়। পাসওয়ার্ডও একইভাবে যায়। যে কেবলটি দেখতে পায়, সে এটি পড়তে পারে। Telnet ব্যবহার করে পোর্ট 23।", w: ["প্রতিটি অক্ষর খোলা", "আমি পড়তে পারি: c i s c o"] },
        { t: "SSH", say: "SSH-ও একই কাজ করে, কিন্তু আগে প্রতিটি অক্ষর একটি গোপন চাবি দিয়ে এলোমেলো করে দেয়। এই চাবি শুধু PC আর router-এর কাছে থাকে। মাঝখানের কেউ শুধু অর্থহীন অক্ষর দেখে। SSH ব্যবহার করে পোর্ট 22।", w: ["প্রতিটি অক্ষর এলোমেলো", "এটা কী?"] },
        { t: "SSH-এর কী কী লাগে?", say: "SSH-এর জন্য router-এ চারটি জিনিস লাগে। নাম আর domain name, কারণ চাবির নাম এগুলো থেকেই হয়। পাসওয়ার্ডসহ একজন user। একটি চাবি। আর এই নিয়ম যে শুধু SSH ঢুকতে পারবে।", w: ["নাম আর domain name", "পাসওয়ার্ডসহ user", "একটি চাবি", "নিয়ম: শুধু SSH ঢুকবে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা Telnet দিয়ে login করে বার্তার ভেতরে দেখব। তারপর একই কাজ SSH দিয়ে করে তুলনা করব।", w: ["Telnet দিয়ে login করুন", "বার্তায় অক্ষরটি পড়ুন", "SSH চালু, Telnet বন্ধ করুন", "আবার দেখুন: পড়ার কিছু নেই"] }
      ],
      steps: [
        { t: "নেটওয়ার্ক খুলুন", do: ["Lab 8-এর ফাইল খুলুন।", "Router0-তে ক্লিক করে CLI ট্যাব খুলুন।", "Login করুন: cisco, তারপর enable, তারপর class।"], why: "Router-এর নাম, পাসওয়ার্ড আর ঠিকানা আগে থেকেই আছে। ঠিকানা না থাকলে নেটওয়ার্ক দিয়ে কেউ তার কাছে যেতে পারে না।" },
        { t: "Telnet-এর অনুমতি দিন", do: ["কমান্ডগুলো লিখুন।", "তারপর end লিখুন।"], why: "vty লাইন হলো নেটওয়ার্ক দিয়ে আসা মানুষের দরজা। 0 থেকে 4 মানে পাঁচটি দরজা, তাই পাঁচজন একসঙ্গে কাজ করতে পারে।" },
        { t: "PC থেকে router-কে ডাকুন", do: ["PC0, Desktop, তারপর Command Prompt-এ ক্লিক করুন।", "কমান্ডটি লিখুন।"], why: "Staff only সতর্কবার্তা দেখা যায়, আর router পাসওয়ার্ড চায়। এবার আমরা console কেবল দিয়ে নয়, নেটওয়ার্ক দিয়ে এসেছি।" },
        { t: "আপনি ভেতরে", do: ["পাসওয়ার্ড cisco লিখে Enter চাপুন।", "নিচের কমান্ডটি লিখুন।"], why: "সারি R1 দিয়ে শুরু, মানে আপনি এখন router-এ আছেন। তারা চিহ্নের সারিটি আপনার: vty 0, এসেছে 192.168.1.10 থেকে।" },
        { t: "ভেতরে দেখার প্রস্তুতি", do: ["নিচে ডান দিকে Simulation-এ ক্লিক করুন।", "Show All/None-এ ক্লিক করুন, তারপর Edit Filters-এ।", "Misc খুলে SSH আর Telnet-এ টিক দিন। ছোট উইন্ডোটি বন্ধ করুন।"], why: "এখন ঘড়ি থেমে আছে। আমরা শুধু Telnet আর SSH-এর বার্তা দেখব।" },
        { t: "একটি অক্ষর লিখুন", do: ["Command Prompt আবার দেখতে PC0-তে ক্লিক করুন।", "k অক্ষরটি লিখুন। Enter চাপবেন না।", "PC0-তে একটি খাম দেখা যায়।"], why: "Telnet প্রতিটি অক্ষর সঙ্গে সঙ্গে পাঠায়, একটি একটি করে। এই খামে শুধু একটি অক্ষর আছে।" },
        { t: "খামটি খুলুন", do: ["PC0-র খামে ক্লিক করুন।", "ডান দিকে Layer 7 আর Layer 4 দেখুন।"], why: "Layer 7-এ লেখা TELNET। Layer 4-এ লেখা Dst Port: 23। পোর্ট নম্বর ঘরের নম্বরের মতো: বার্তাটি কোন প্রোগ্রামের জন্য, তা বলে দেয়।" },
        { t: "গোপন কথা পড়ুন", do: ["Outbound PDU Details ট্যাবে ক্লিক করুন।", "নিচে একদম শেষ পর্যন্ত যান।"], why: "এই তো: TELNET DATA:k। পথে যে কেউ এটি পড়তে পারে। পাসওয়ার্ডও এভাবেই যায়, একটি একটি অক্ষর করে।", say: ["এই নিন একটি অক্ষর: k", "আমি এটি পড়তে পারি: k"] },
        { t: "SSH-এর জন্য চাবি বানান", do: ["Realtime-এ ফিরুন। PC-তে k মুছে exit লিখুন।", "Router-এ কমান্ডগুলো লিখুন।", "মাপ জিজ্ঞেস করলে 2048 লিখুন।"], why: "চাবির নাম হয় R1.lab.local। তাই আগে router-এর নাম আর domain name লাগে। লম্বা চাবি বেশি নিরাপদ, তাই পুরোনো মাপ 512 নেবেন না।" },
        { t: "Telnet বন্ধ, SSH চালু", do: ["কমান্ডগুলো লিখুন।", "তারপর end লিখে show ip ssh দিয়ে দেখে নিন।", "copy running-config startup-config দিয়ে সেভ করুন।"], why: "login local মানে: এই router-এ সেভ করা নাম ব্যবহার করো, যেমন admin। শেষ কমান্ডটি শুধু SSH-কে ঢুকতে দেয়। Version 2 হলো নিরাপদ version।" },
        { t: "Telnet বন্ধ", do: ["PC0-তে আবার Telnet চেষ্টা করুন। Router সঙ্গে সঙ্গে বন্ধ করে দেয়।", "এবার SSH চেষ্টা করুন। l অক্ষরটির মানে login name।"], why: "পোস্টকার্ড ফিরিয়ে দেওয়া হলো। তালা দেওয়া বাক্স চলবে, আর router admin-এর পাসওয়ার্ড চায়।" },
        { t: "SSH দিয়ে ভেতরে", do: ["পাসওয়ার্ড cisco লিখুন।", "নিচের কমান্ডটি লিখুন।"], why: "আপনার user name, admin, দেখা যায়, আর aes শব্দটিও। AES হলো সেই পদ্ধতি, যা প্রতিটি বার্তা এলোমেলো করে দেয়।" },
        { t: "একই অক্ষর লিখুন", do: ["আবার Simulation-এ ক্লিক করুন।", "PC0-তে k অক্ষরটি লিখে খামটি খুলুন।"], why: "এবার Layer 7-এ লেখা SSH, আর পোর্ট 22। এখন পর্যন্ত সব প্রায় একই রকম।" },
        { t: "পড়ার কিছু নেই", do: ["Outbound PDU Details ট্যাবে ক্লিক করুন।", "নিচে শেষ পর্যন্ত গিয়ে তুলনা করুন।"], why: "এবার লেখা ENCRYPTED DATA। k অক্ষরটি ভেতরে আছে, কিন্তু পথে কেউ পড়তে পারে না। তাই ইঞ্জিনিয়াররা Telnet নয়, SSH ব্যবহার করেন।", say: ["এই নিন তালা দেওয়া বাক্স।", "আমি এটি পড়তে পারি না।"] }
      ],
      fix: [["Telnet বা SSH একেবারেই জোড়ে না", "আগে 192.168.1.1-কে ping করুন। Ping না চললে কেবল, ঠিকানা আর no shutdown দেখুন।"], ["Router বলে: Please define a hostname other than Router", "চাবির একটি নাম লাগে। hostname R1 আর ip domain-name lab.local লিখুন, তারপর আবার চাবি বানান।"], ["SSH পাসওয়ার্ড চায় কিন্তু মানে না", "দেখুন ssh -l admin-এ ছোট হাতের L আছে কি না, আর vty লাইনে login local দেওয়া আছে কি না।"]],
      quiz: ["Switch0-তেও SSH চালু করুন। কোন কমান্ড লাগবে?", "একই কমান্ড: ip domain-name, username admin secret, crypto key generate rsa, ip ssh version 2, আর vty লাইনে login local ও transport input ssh। 2960 switch-এ 0 থেকে 15 পর্যন্ত লাইন থাকে, তাই line vty 0 15 লিখুন।"],
      test: [
        { q: "Telnet-এর প্রধান সমস্যা কী?", o: ["এটি ধীর", "এটি সব কিছু খোলা পাঠায়", "এর console কেবল লাগে"], w: "পথে যে কেউ অক্ষরগুলো পড়তে পারে, পাসওয়ার্ডও।" },
        { q: "SSH কোন পোর্ট ব্যবহার করে?", o: ["22", "23", "80"], w: "SSH ব্যবহার করে পোর্ট 22, আর Telnet পোর্ট 23।" },
        { q: "transport input ssh কী করে?", o: ["Router বন্ধ করে", "শুধু SSH-কে ঢুকতে দেয়", "চাবি বানায়"], w: "এই কমান্ডের পর Telnet ফিরিয়ে দেওয়া হয়।" },
        { q: "কোন কমান্ড চাবি বানায়?", o: ["login local", "ip ssh version 2", "crypto key generate rsa"], w: "এর আগে router-এর নাম আর domain name লাগে।" },
        { q: "line vty 0 4-এ একসঙ্গে কতজন কাজ করতে পারে?", o: ["4", "5", "1"], w: "লাইনগুলো হলো 0, 1, 2, 3 আর 4, মানে পাঁচটি।" }
      ],
      ask: [
        ["Telnet আর SSH-এর পার্থক্য কী?", "দুটিই নেটওয়ার্ক দিয়ে command line দেয়। Telnet TCP পোর্ট 23-এ খোলা লেখা পাঠায়। SSH সব কিছু encrypt করে আর TCP পোর্ট 22 ব্যবহার করে।"],
        ["Cisco router-এ SSH চালানোর আগে কী কী লাগে?", "Hostname, domain name, RSA key, একজন local user, আর vty লাইনে login local ও transport input ssh।"],
        ["Login আর login local-এর পার্থক্য কী?", "Login শুধু লাইনে দেওয়া পাসওয়ার্ড চায়। Login local ডিভাইসের তালিকা থেকে user name আর পাসওয়ার্ড চায়।"],
        ["SSH version 2 কেন version 1-এর চেয়ে ভালো?", "Version 1-এ নিরাপত্তার জানা দুর্বলতা আছে। Version 2-তে শক্তিশালী encryption আর চাবি বদলের নিরাপদ উপায় আছে।"],
        ["কে SSH ব্যবহার করতে পারবে, তা কীভাবে সীমিত করবেন?", "অনুমতি পাওয়া ঠিকানার একটি access list বানিয়ে access-class দিয়ে vty লাইনে লাগান।"]
      ]
    }
  };
}
