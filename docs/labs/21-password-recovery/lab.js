{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", R1 = "00D0.97D7.A501", R2 = "00D0.97D7.A502", Q = "00D0.5891.E0C3", IQ = "192.168.2.100", IS = "192.168.1.5";
  window.LAB = {
    title: "Router password recovery",
    goal: "Get back into a router when nobody knows its password, and keep all its settings.",
    example: "You lost the key of your own house. You call a locksmith, go in, and put in a new lock. The furniture inside stays the same.",
    need: "The finished network of Lab 20. No new device",
    file: "21-password-recovery.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: "0040.0B04.5585" }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: Q }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "The person who set up the router left the company two years ago. Today you must change something. The router asks for a password. Nobody knows it. Must you delete everything and start again? No.", w: ["Password?", "Nobody knows it"],
        draw: [{ k: "pc", x: 120, y: 200, t: "PC", at: .2 }, { k: "router", x: 500, y: 200, t: "Router0", at: .4 }, { k: "line", x: 190, y: 200, x2: 420, y2: 200, at: .8 }, { k: "say", x: 500, y: 100, t: 0, at: 7 }, { k: "row", x: 200, y: 330, no: true, t: 1, at: 9 }] },
      { t: "The lost key", say: "You lost the key of your own house. A locksmith comes to the door and opens it. You go in and put in a new lock. Your table and your bed are still there. But the locksmith must stand at your door. It does not work from far away.", w: ["My house", "New lock", "Everything inside stays"],
        draw: [{ k: "house", x: 125, y: 190, t: 0, z: 1.2, at: .3 }, { k: "row", x: 280, y: 160, t: 1, at: 6 }, { k: "row", x: 280, y: 235, t: 2, at: 8.5 }] },
      { t: "How a router starts", say: "When a router starts, it does two things. First it loads its system, IOS, from the flash memory. Then it reads its saved settings. The password is in these saved settings. So if the router does not read them, it does not ask for a password.", w: ["1. Load IOS", "2. Read saved settings", "The password is here"],
        draw: [{ k: "row", x: 170, y: 100, t: 0, at: 4 }, { k: "row", x: 170, y: 185, t: 1, at: 7.5 }, { k: "text", x: 330, y: 235, t: 2, at: 10 }] },
      { t: "Two numbers", say: "A number in the router says how it starts. It is called the configuration register. 0x2102 is normal: read the saved settings. 0x2142 means: do not read them this time. We change the number, go in, repair the password, and change the number back.", w: ["0x2102: normal start", "0x2142: skip the settings"],
        draw: [{ k: "router", x: 320, y: 95, t: "Router0", at: .3 }, { k: "row", x: 170, y: 205, t: 0, at: 6 }, { k: "row", x: 170, y: 285, no: true, t: 1, at: 11 }] },
      { t: "Is this allowed?", say: "Do this only on your own router, or when the owner asks you. And remember: everybody who can touch the router can do the same. So a real router belongs in a locked room.", w: ["Your own router", "The owner asked you", "Somebody else's router"],
        draw: [{ k: "row", x: 170, y: 110, t: 0, at: 1.5 }, { k: "row", x: 170, y: 190, t: 1, at: 3 }, { k: "row", x: 170, y: 270, no: true, t: 2, at: 5 }] },
      { t: "Our plan", say: "We lock ourselves out, stop the router while it starts, skip the saved settings, and then bring them back with a new password.", w: ["Lock the router", "Stop it while it starts", "Skip the settings, go in", "Settings back, new password"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 20", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 20.", "Choose File, Save As and give it a new name."], why: "We work on a copy. If something goes wrong, the old file is still there." },
      { t: "Lock the router", img: "02-lock", hi: [414, 501, 640, 132], show: FULL, do: ["Open the CLI of the router.", "Type the commands."], cmd: "enable\nconfigure terminal\nenable secret oldword99\nend\nwrite memory", why: "Now the router has a password, and it is saved. Let us pretend that nobody remembers it." },
      { t: "Nobody can get in", img: "03-locked", hi: [414, 528, 220, 104], show: FULL, do: ["Type exit and press Enter.", "Type enable and try three wrong passwords."], cmd: "exit\nenable", why: "Bad secrets. The sign > means that you can only look. To change something you need the sign #, and for that you need the password." },
      { t: "Switch the router off and on", img: "04-switch", hi: [602, 295, 82, 47], show: FULL, do: ["Open the Physical tab.", "Click the power switch. The links turn red.", "Click it again to switch the router on."], why: "Only a person who stands next to the router can do this. That is the protection." },
      { t: "Stop it while it starts", img: "05-rommon", hi: [414, 571, 420, 62], show: FULL, do: ["Go quickly to the CLI tab and click inside.", "While you see the signs ####, press Ctrl and C."], why: "The prompt is now rommon 1. This is a very small system for repairs. IOS is not running, so there is no password. On a real router you press the Break key." },
      { t: "Skip the saved settings", img: "06-register", hi: [414, 598, 250, 35], show: FULL, do: ["Type the two commands."], cmd: "confreg 0x2142\nreset", why: "The number 0x2142 says: start, but do not read the saved settings. They are not deleted. They only wait." },
      { t: "Go in without a password", img: "07-inside", hi: [414, 501, 510, 132], show: FULL, do: ["Wait until the router asks a question.", "Type no and press Enter two times.", "Type enable."], cmd: "no\nenable", why: "The name is Router, not R1, and there is no password. The router thinks that it is new. Do not type write memory now. That would write empty settings over the good ones." },
      { t: "Bring the settings back", img: "08-copy", hi: [414, 515, 640, 118], show: FULL, do: ["Type the command. Look carefully at the order of the words.", "Press Enter for the name."], cmd: "copy startup-config running-config", why: "The name is R1 again, and you are already inside. First comes startup-config, then running-config. The other way round deletes your saved settings." },
      { t: "New password, ports on, normal start", img: "09-new", hi: [414, 305, 650, 328], show: FULL, do: ["Type the commands."], cmd: "configure terminal\nenable secret newword77\ninterface gig0/0\nno shutdown\ninterface gig0/1\nno shutdown\nexit\nconfig-register 0x2102\nend\nwrite memory", why: "Three things: a new password, the ports on again, because this way of starting leaves them off, and the normal number 0x2102. Now write memory is right." },
      { t: "Check the number", img: "10-check", hi: [414, 569, 470, 26], show: FULL, do: ["Type the command and press the space bar until the end.", "Read the last line.", "Then type reload and press Enter."], cmd: "show version\nreload", why: "It is 0x2142 now, and it will be 0x2102 at the next start. If you forget this, the router starts empty every time." },
      { t: "Log in with the new password", img: "11-login", hi: [414, 501, 580, 132], show: FULL, do: ["Wait until the router has started. Press Enter.", "Type enable and the new password newword77.", "Look at the ports."], cmd: "enable\nshow ip interface brief", why: "The name, the addresses and the ports are all there. Only the password is new. You do not see it while you type. This is normal." },
      { t: "Test the network", img: "12-ping", hi: [420, 504, 430, 191], show: FULL, do: ["Ping the server from PC1.", "If the first answer is missing, ping again."], cmd: "ping 192.168.1.5", why: "PC1 reaches the server again. In real work the network was down for some minutes. So do this in the evening, and tell the people before.",
        flow: [["PC1", "Switch1", "ICMP", "Is the server there?", "req", ["PC1", "Server0"], [Q, R2, 128, IQ, IS]], ["Switch1", "Router0", "ICMP", "To the router, please.", "req", ["PC1", "Server0"], [Q, R2, 128, IQ, IS]], ["Router0", "Switch0", "ICMP", "I know the way. My settings are back.", "req", ["PC1", "Server0"], [R1, S, 127, IQ, IS]], ["Switch0", "Server0", "ICMP", "Received. The answer goes back the same way.", "req", ["PC1", "Server0"], [R1, S, 127, IQ, IS]]] }
    ],
    fix: [["The router starts normally and rommon does not appear", "You were too late. Switch it off and on again, click in the CLI at once and press Ctrl and C several times."], ["After the restart the router is empty again", "The number is still 0x2142. Type config-register 0x2102 in configuration mode, then write memory and reload."], ["The password works, but PC1 has no network", "The ports are off. Type no shutdown on gig0/0 and gig0/1, then write memory."]],
    quiz: ["Do the recovery once more, but this time give the router no new password. What must you type instead of enable secret newword77?", "no enable secret. Then the router has no password for full rights. This is fine for practice, but never leave a real router like this."],
    test: [
      { q: "Where is the password of the router saved?", o: ["In the saved settings, startup-config", "In the cable", "In the PC"], a: 0, w: "If the router does not read them, it does not ask." },
      { q: "What does 0x2142 do?", o: ["It deletes the settings", "It starts the router without reading the saved settings", "It sets a new password"], a: 1, w: "The settings stay in the memory." },
      { q: "Which command brings the settings back?", o: ["copy running-config startup-config", "erase startup-config", "copy startup-config running-config"], a: 2, w: "From the saved ones into the running ones." },
      { q: "What must you do at the end?", o: ["Set the number back to 0x2102", "Buy a new router", "Delete IOS"], a: 0, w: "Or the router starts empty every time." },
      { q: "What is the best protection against this trick?", o: ["A long cable", "A locked room for the router", "A bright light"], a: 1, w: "The trick works only for a person at the router." }
    ],
    ask: [
      ["What is ROMMON?", "The ROM monitor, a very small system in the router. It runs when IOS is stopped or damaged, and is used for repairs."],
      ["What is the difference between 0x2102 and 0x2142?", "0x2102 is a normal start with the startup-config. 0x2142 ignores the startup-config. The difference is bit 6."],
      ["Why are the ports off after copy startup-config running-config?", "The saved file has no line no shutdown, and the ports of an empty router are off. So you must switch them on yourself."],
      ["How can you stop password recovery?", "With the command no service password-recovery. Then nobody can read the settings through ROMMON. But if you forget the password, you can only delete everything."],
      ["Why is a locked room part of network security?", "Everybody who can touch the console port and the power switch can take over the router. A password alone does not help."]
    ],
    hi: {
      title: "Router का password वापस पाना", goal: "जब router का password किसी को याद न हो, तब उसमें फिर से जाएँ, और उसकी सारी settings बचाएँ।",
      example: "आपके अपने घर की चाबी खो गई। आप ताला बनाने वाले को बुलाते हैं, अंदर जाते हैं और नया ताला लगाते हैं। अंदर का सामान वैसा ही रहता है।", need: "Lab 20 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "जिसने router लगाया था, वह दो साल पहले कंपनी छोड़ चुका है। आज आपको कुछ बदलना है। Router password माँगता है। किसी को याद नहीं। क्या सब कुछ मिटाकर फिर से शुरू करना होगा? नहीं।", w: ["Password?", "किसी को याद नहीं"] },
        { t: "खोई हुई चाबी", say: "आपके अपने घर की चाबी खो गई। ताला बनाने वाला दरवाज़े पर आता है और उसे खोल देता है। आप अंदर जाते हैं और नया ताला लगाते हैं। आपकी मेज़ और पलंग वहीं हैं। पर उसे आपके दरवाज़े पर आना ही पड़ता है। यह काम दूर से नहीं होता।", w: ["मेरा घर", "नया ताला", "अंदर सब वैसा ही"] },
        { t: "Router कैसे चालू होता है", say: "चालू होते समय router दो काम करता है। पहले वह flash memory से अपना system, यानी IOS, चलाता है। फिर वह अपनी सेव की हुई settings पढ़ता है। Password इन्हीं settings में है। इसलिए अगर router उन्हें न पढ़े, तो वह password भी नहीं माँगता।", w: ["1. IOS चलाना", "2. सेव settings पढ़ना", "Password यहीं है"] },
        { t: "दो नंबर", say: "Router का एक नंबर तय करता है कि वह कैसे चालू होगा। उसे configuration register कहते हैं। 0x2102 सामान्य है: सेव settings पढ़ो। 0x2142 का मतलब है: इस बार उन्हें मत पढ़ो। हम नंबर बदलेंगे, अंदर जाएँगे, password ठीक करेंगे, और नंबर वापस रख देंगे।", w: ["0x2102: सामान्य शुरुआत", "0x2142: settings छोड़ो"] },
        { t: "क्या यह सही है?", say: "यह सिर्फ़ अपने router पर करें, या जब उसका मालिक आपसे कहे। और याद रखें: जो भी router को छू सकता है, वह यही कर सकता है। इसलिए असली router ताले वाले कमरे में होना चाहिए।", w: ["अपना router", "मालिक ने कहा है", "किसी और का router"] },
        { t: "हमारी योजना", say: "हम पहले ख़ुद को बाहर बंद करेंगे, चालू होते router को रोकेंगे, सेव settings छोड़ देंगे, और फिर नए password के साथ उन्हें वापस लाएँगे।", w: ["Router पर ताला लगाएँ", "चालू होते समय रोकें", "Settings छोड़ें, अंदर जाएँ", "Settings वापस, नया password"] }
      ],
      steps: [
        { t: "Lab 20 का नेटवर्क खोलें", do: ["Lab 20 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "हम कॉपी पर काम करते हैं। कुछ बिगड़ जाए, तो पुरानी फ़ाइल सुरक्षित है।" },
        { t: "Router पर ताला लगाएँ", do: ["Router का CLI खोलें।", "कमांड लिखें।"], why: "अब router पर password है और वह सेव भी है। मान लेते हैं कि वह किसी को याद नहीं।" },
        { t: "कोई अंदर नहीं जा सकता", do: ["exit लिखें और Enter दबाएँ।", "enable लिखें और तीन ग़लत password आज़माएँ।"], why: "Bad secrets। निशान > का मतलब है कि आप सिर्फ़ देख सकते हैं। कुछ बदलने के लिए निशान # चाहिए, और उसके लिए password।" },
        { t: "Router बंद करके चालू करें", do: ["Physical टैब खोलें।", "Power switch पर क्लिक करें। Link लाल हो जाते हैं।", "Router चालू करने के लिए फिर क्लिक करें।"], why: "यह सिर्फ़ वही कर सकता है जो router के पास खड़ा हो। यही सुरक्षा है।" },
        { t: "चालू होते समय रोकें", do: ["जल्दी से CLI टैब पर जाएँ और अंदर क्लिक करें।", "जब #### निशान दिखें, तब Ctrl और C दबाएँ।"], why: "अब prompt rommon 1 है। यह मरम्मत के लिए एक बहुत छोटा system है। IOS नहीं चल रहा, इसलिए password भी नहीं है। असली router पर Break बटन दबाते हैं।" },
        { t: "सेव settings छोड़ें", do: ["दोनों कमांड लिखें।"], why: "नंबर 0x2142 कहता है: चालू हो जाओ, पर सेव settings मत पढ़ो। वे मिटती नहीं। बस इंतज़ार करती हैं।" },
        { t: "बिना password अंदर जाएँ", do: ["Router के सवाल पूछने तक रुकें।", "no लिखें और दो बार Enter दबाएँ।", "enable लिखें।"], why: "नाम R1 नहीं, Router है, और password नहीं है। Router सोचता है कि वह नया है। अभी write memory न लिखें। उससे अच्छी settings के ऊपर ख़ाली settings लिख जाएँगी।" },
        { t: "Settings वापस लाएँ", do: ["कमांड लिखें। शब्दों का क्रम ध्यान से देखें।", "नाम के लिए Enter दबाएँ।"], why: "नाम फिर R1 है, और आप पहले से अंदर हैं। पहले startup-config, फिर running-config। उल्टा लिखने से सेव settings मिट जाती हैं।" },
        { t: "नया password, पोर्ट चालू, सामान्य शुरुआत", do: ["कमांड लिखें।"], why: "तीन काम: नया password, पोर्ट फिर चालू, क्योंकि ऐसे चालू होने पर वे बंद रहते हैं, और सामान्य नंबर 0x2102। अब write memory लिखना सही है।" },
        { t: "नंबर जाँचें", do: ["कमांड लिखें और अंत तक space दबाएँ।", "आख़िरी लाइन पढ़ें।", "फिर reload लिखें और Enter दबाएँ।"], why: "अभी 0x2142 है, और अगली बार चालू होने पर 0x2102 होगा। यह भूल गए, तो router हर बार ख़ाली चालू होगा।" },
        { t: "नए password से login करें", do: ["Router के चालू होने तक रुकें। Enter दबाएँ।", "enable और नया password newword77 लिखें।", "पोर्ट देखें।"], why: "नाम, पते और पोर्ट सब मौजूद हैं। सिर्फ़ password नया है। लिखते समय वह दिखता नहीं। यह सामान्य है।" },
        { t: "नेटवर्क जाँचें", do: ["PC1 से server को ping करें।", "पहला जवाब न आए, तो फिर ping करें।"], why: "PC1 फिर server तक पहुँचता है। असली काम में नेटवर्क कुछ मिनट बंद रहता। इसलिए यह शाम को करें, और लोगों को पहले बता दें।", say: ["क्या server वहाँ है?", "Router तक, कृपया।", "रास्ता मुझे मालूम है। मेरी settings वापस आ गई हैं।", "मिल गया। जवाब उसी रास्ते से लौटता है।"] }
      ],
      fix: [["Router सामान्य चालू हो जाता है और rommon नहीं आता", "आपको देर हो गई। उसे फिर बंद करके चालू करें, तुरंत CLI में क्लिक करें और Ctrl और C कई बार दबाएँ।"], ["फिर चालू होने पर router दोबारा ख़ाली है", "नंबर अब भी 0x2142 है। Configuration mode में config-register 0x2102 लिखें, फिर write memory और reload।"], ["Password चलता है, पर PC1 का नेटवर्क नहीं", "पोर्ट बंद हैं। gig0/0 और gig0/1 पर no shutdown लिखें, फिर write memory।"]],
      quiz: ["यह काम एक बार फिर करें, पर इस बार router को कोई नया password न दें। enable secret newword77 की जगह क्या लिखेंगे?", "no enable secret। तब पूरे अधिकार के लिए router कोई password नहीं माँगता। अभ्यास के लिए ठीक है, पर असली router को कभी ऐसे न छोड़ें।"],
      test: [
        { q: "Router का password कहाँ सेव रहता है?", o: ["सेव settings में, यानी startup-config", "केबल में", "PC में"], w: "Router उन्हें न पढ़े, तो password भी नहीं माँगता।" },
        { q: "0x2142 क्या करता है?", o: ["Settings मिटाता है", "सेव settings पढ़े बिना router चालू करता है", "नया password लगाता है"], w: "Settings memory में बनी रहती हैं।" },
        { q: "कौन-सी कमांड settings वापस लाती है?", o: ["copy running-config startup-config", "erase startup-config", "copy startup-config running-config"], w: "सेव वाली से चलने वाली में।" },
        { q: "अंत में क्या करना ज़रूरी है?", o: ["नंबर वापस 0x2102 रखना", "नया router ख़रीदना", "IOS मिटाना"], w: "नहीं तो router हर बार ख़ाली चालू होगा।" },
        { q: "इस तरीक़े से बचने का सबसे अच्छा उपाय क्या है?", o: ["लंबी केबल", "Router के लिए ताले वाला कमरा", "तेज़ रोशनी"], w: "यह तरीक़ा सिर्फ़ router के पास खड़े आदमी के काम आता है।" }
      ],
      ask: [
        ["ROMMON क्या है?", "ROM monitor, router का एक बहुत छोटा system। IOS रुक जाए या ख़राब हो जाए, तब यह चलता है और मरम्मत के काम आता है।"],
        ["0x2102 और 0x2142 में क्या फ़र्क़ है?", "0x2102 startup-config के साथ सामान्य शुरुआत है। 0x2142 startup-config को छोड़ देता है। फ़र्क़ bit 6 का है।"],
        ["copy startup-config running-config के बाद पोर्ट बंद क्यों रहते हैं?", "सेव फ़ाइल में no shutdown की लाइन नहीं होती, और ख़ाली router के पोर्ट बंद होते हैं। इसलिए उन्हें ख़ुद चालू करना पड़ता है।"],
        ["Password recovery को कैसे रोक सकते हैं?", "no service password-recovery कमांड से। तब ROMMON के रास्ते कोई settings नहीं पढ़ सकता। पर password भूल गए, तो सब कुछ मिटाना ही पड़ेगा।"],
        ["ताले वाला कमरा network security का हिस्सा क्यों है?", "जो console port और power switch को छू सकता है, वह router पर क़ब्ज़ा कर सकता है। अकेला password काफ़ी नहीं है।"]
      ]
    },
    bn: {
      title: "Router-এর password উদ্ধার", goal: "Router-এর password কারও মনে না থাকলেও আবার ভেতরে ঢুকুন, আর তার সব settings বাঁচান।",
      example: "নিজের বাড়ির চাবি হারিয়ে গেছে। তালা সারানোর লোক ডাকলেন, ভেতরে ঢুকলেন আর নতুন তালা লাগালেন। ভেতরের জিনিস যেমন ছিল তেমনই থাকে।", need: "Lab 20-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "যিনি router বসিয়েছিলেন, তিনি দুই বছর আগে কোম্পানি ছেড়েছেন। আজ আপনাকে কিছু বদলাতে হবে। Router password চায়। কারও মনে নেই। সব মুছে আবার শুরু করতে হবে? না।", w: ["Password?", "কারও মনে নেই"] },
        { t: "হারানো চাবি", say: "নিজের বাড়ির চাবি হারিয়ে গেছে। তালা সারানোর লোক দরজায় এসে তা খুলে দেন। আপনি ভেতরে ঢুকে নতুন তালা লাগান। আপনার টেবিল আর খাট সেখানেই আছে। কিন্তু তাঁকে আপনার দরজায় আসতেই হয়। এ কাজ দূর থেকে হয় না।", w: ["আমার বাড়ি", "নতুন তালা", "ভেতরে সব একই"] },
        { t: "Router কীভাবে চালু হয়", say: "চালু হওয়ার সময় router দুটি কাজ করে। প্রথমে flash memory থেকে নিজের system, মানে IOS, চালায়। তারপর সেভ করা settings পড়ে। Password এই settings-এর মধ্যেই থাকে। তাই router সেগুলো না পড়লে password-ও চায় না।", w: ["1. IOS চালানো", "2. সেভ settings পড়া", "Password এখানেই"] },
        { t: "দুটি সংখ্যা", say: "Router-এর একটি সংখ্যা ঠিক করে সে কীভাবে চালু হবে। তাকে বলে configuration register। 0x2102 স্বাভাবিক: সেভ করা settings পড়ো। 0x2142 মানে: এবার সেগুলো পড়ো না। আমরা সংখ্যাটি বদলাব, ভেতরে ঢুকব, password ঠিক করব, তারপর সংখ্যাটি ফিরিয়ে দেব।", w: ["0x2102: স্বাভাবিক শুরু", "0x2142: settings বাদ"] },
        { t: "এটি কি ঠিক কাজ?", say: "এটি শুধু নিজের router-এ করুন, অথবা মালিক বললে করুন। আর মনে রাখুন: যে router ছুঁতে পারে, সে-ই এটি করতে পারে। তাই আসল router তালা দেওয়া ঘরে থাকা উচিত।", w: ["নিজের router", "মালিক বলেছেন", "অন্য কারও router"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা নিজেদের বাইরে আটকাব, চালু হওয়ার সময় router থামাব, সেভ করা settings বাদ দেব, তারপর নতুন password দিয়ে সেগুলো ফিরিয়ে আনব।", w: ["Router-এ তালা দিন", "চালু হওয়ার সময় থামান", "Settings বাদ, ভেতরে ঢুকুন", "Settings ফেরত, নতুন password"] }
      ],
      steps: [
        { t: "Lab 20-এর নেটওয়ার্ক খুলুন", do: ["Lab 20-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "আমরা কপিতে কাজ করি। কিছু ভুল হলে পুরোনো ফাইল তো আছেই।" },
        { t: "Router-এ তালা দিন", do: ["Router-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "এখন router-এ password আছে, আর তা সেভও হয়েছে। ধরে নিই এটি কারও মনে নেই।" },
        { t: "কেউ ঢুকতে পারে না", do: ["exit লিখে Enter চাপুন।", "enable লিখে তিনটি ভুল password দিয়ে দেখুন।"], why: "Bad secrets। > চিহ্ন মানে আপনি শুধু দেখতে পারেন। কিছু বদলাতে # চিহ্ন চাই, আর তার জন্য password লাগে।" },
        { t: "Router বন্ধ করে চালু করুন", do: ["Physical ট্যাব খুলুন।", "Power switch-এ ক্লিক করুন। Link লাল হয়ে যায়।", "Router চালু করতে আবার ক্লিক করুন।"], why: "যে router-এর পাশে দাঁড়িয়ে আছে, শুধু সে-ই এটি করতে পারে। এটাই সুরক্ষা।" },
        { t: "চালু হওয়ার সময় থামান", do: ["তাড়াতাড়ি CLI ট্যাবে গিয়ে ভেতরে ক্লিক করুন।", "#### চিহ্ন দেখা গেলে Ctrl আর C চাপুন।"], why: "এখন prompt হলো rommon 1। এটি মেরামতের জন্য খুব ছোট একটি system। IOS চলছে না, তাই password-ও নেই। আসল router-এ Break বোতাম চাপতে হয়।" },
        { t: "সেভ করা settings বাদ দিন", do: ["কমান্ড দুটি লিখুন।"], why: "0x2142 সংখ্যাটি বলে: চালু হও, কিন্তু সেভ করা settings পড়ো না। সেগুলো মুছে যায় না। শুধু অপেক্ষা করে।" },
        { t: "Password ছাড়াই ঢুকুন", do: ["Router প্রশ্ন করা পর্যন্ত অপেক্ষা করুন।", "no লিখে দুবার Enter চাপুন।", "enable লিখুন।"], why: "নাম R1 নয়, Router, আর password নেই। Router ভাবছে সে নতুন। এখন write memory লিখবেন না। তাতে ভালো settings-এর ওপর খালি settings লেখা হয়ে যাবে।" },
        { t: "Settings ফিরিয়ে আনুন", do: ["কমান্ডটি লিখুন। শব্দের ক্রম ভালো করে দেখুন।", "নামের জন্য Enter চাপুন।"], why: "নাম আবার R1, আর আপনি আগে থেকেই ভেতরে। আগে startup-config, তারপর running-config। উল্টো লিখলে সেভ করা settings মুছে যায়।" },
        { t: "নতুন password, পোর্ট চালু, স্বাভাবিক শুরু", do: ["কমান্ডগুলো লিখুন।"], why: "তিনটি কাজ: নতুন password, পোর্ট আবার চালু, কারণ এভাবে চালু হলে সেগুলো বন্ধ থাকে, আর স্বাভাবিক সংখ্যা 0x2102। এখন write memory লেখা ঠিক।" },
        { t: "সংখ্যাটি দেখুন", do: ["কমান্ডটি লিখে শেষ পর্যন্ত space চাপুন।", "শেষ লাইনটি পড়ুন।", "তারপর reload লিখে Enter চাপুন।"], why: "এখন 0x2142, আর পরের বার চালু হলে 0x2102 হবে। এটি ভুলে গেলে router প্রতিবার খালি অবস্থায় চালু হবে।" },
        { t: "নতুন password দিয়ে login করুন", do: ["Router চালু হওয়া পর্যন্ত অপেক্ষা করুন। Enter চাপুন।", "enable আর নতুন password newword77 লিখুন।", "পোর্টগুলো দেখুন।"], why: "নাম, ঠিকানা আর পোর্ট সবই আছে। শুধু password নতুন। লেখার সময় তা দেখা যায় না। এটি স্বাভাবিক।" },
        { t: "নেটওয়ার্ক পরীক্ষা করুন", do: ["PC1 থেকে server-কে ping করুন।", "প্রথম উত্তর না এলে আবার ping করুন।"], why: "PC1 আবার server পর্যন্ত পৌঁছায়। আসল কাজে নেটওয়ার্ক কয়েক মিনিট বন্ধ থাকত। তাই এটি সন্ধ্যায় করুন, আর আগে সবাইকে জানান।", say: ["Server কি আছে?", "Router পর্যন্ত নিয়ে যান।", "পথ আমার জানা। আমার settings ফিরে এসেছে।", "পেয়েছি। উত্তর একই পথে ফিরে যায়।"] }
      ],
      fix: [["Router স্বাভাবিকভাবে চালু হয়, rommon আসে না", "দেরি হয়ে গেছে। আবার বন্ধ করে চালু করুন, সঙ্গে সঙ্গে CLI-তে ক্লিক করে Ctrl আর C কয়েকবার চাপুন।"], ["আবার চালু হওয়ার পরে router আবার খালি", "সংখ্যাটি এখনও 0x2142। Configuration mode-এ config-register 0x2102 লিখুন, তারপর write memory আর reload।"], ["Password কাজ করে, কিন্তু PC1-এর নেটওয়ার্ক নেই", "পোর্ট বন্ধ আছে। gig0/0 আর gig0/1-এ no shutdown লিখুন, তারপর write memory।"]],
      quiz: ["কাজটি আরেকবার করুন, কিন্তু এবার router-কে নতুন password দেবেন না। enable secret newword77-এর জায়গায় কী লিখবেন?", "no enable secret। তখন পুরো অধিকারের জন্য router আর password চায় না। অনুশীলনে ঠিক আছে, কিন্তু আসল router কখনও এভাবে রাখবেন না।"],
      test: [
        { q: "Router-এর password কোথায় সেভ থাকে?", o: ["সেভ করা settings-এ, মানে startup-config", "কেবলে", "PC-তে"], w: "Router সেগুলো না পড়লে password-ও চায় না।" },
        { q: "0x2142 কী করে?", o: ["Settings মুছে দেয়", "সেভ করা settings না পড়ে router চালু করে", "নতুন password বসায়"], w: "Settings memory-তেই থেকে যায়।" },
        { q: "কোন কমান্ড settings ফিরিয়ে আনে?", o: ["copy running-config startup-config", "erase startup-config", "copy startup-config running-config"], w: "সেভ করাটি থেকে চলমানটিতে।" },
        { q: "শেষে কী করতেই হবে?", o: ["সংখ্যাটি আবার 0x2102 করা", "নতুন router কেনা", "IOS মুছে ফেলা"], w: "না হলে router প্রতিবার খালি চালু হবে।" },
        { q: "এই কৌশল থেকে বাঁচার সবচেয়ে ভালো উপায় কী?", o: ["লম্বা কেবল", "Router-এর জন্য তালা দেওয়া ঘর", "উজ্জ্বল আলো"], w: "এটি শুধু router-এর পাশে থাকা মানুষের কাজে লাগে।" }
      ],
      ask: [
        ["ROMMON কী?", "ROM monitor, router-এর খুব ছোট একটি system। IOS থেমে গেলে বা নষ্ট হলে এটি চলে, আর মেরামতের কাজে লাগে।"],
        ["0x2102 আর 0x2142-এর পার্থক্য কী?", "0x2102 হলো startup-config সহ স্বাভাবিক শুরু। 0x2142 startup-config বাদ দেয়। পার্থক্য হলো bit 6।"],
        ["copy startup-config running-config-এর পরে পোর্ট বন্ধ থাকে কেন?", "সেভ করা ফাইলে no shutdown লাইনটি থাকে না, আর খালি router-এর পোর্ট বন্ধ থাকে। তাই নিজে চালু করতে হয়।"],
        ["Password recovery কীভাবে আটকানো যায়?", "no service password-recovery কমান্ড দিয়ে। তখন ROMMON দিয়ে কেউ settings পড়তে পারে না। কিন্তু password ভুলে গেলে সব মুছে ফেলা ছাড়া উপায় থাকে না।"],
        ["তালা দেওয়া ঘর network security-র অংশ কেন?", "যে console port আর power switch ছুঁতে পারে, সে router দখল করতে পারে। শুধু password যথেষ্ট নয়।"]
      ]
    }
  };
}
