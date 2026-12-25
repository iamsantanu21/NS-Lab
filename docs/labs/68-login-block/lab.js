{
  const F = ["Router0", "Switch0", "PC0", "Laptop0", "Server0", "link", "Router0.ip", "PC0.ip", "Laptop0.ip", "Server0.ip"];
  const go = (p, t) => [[p, "Switch0", "SSH", t, "req", [p, "Router0", "Encrypted"]], ["Switch0", "Router0", "SSH", t, "req", [p, "Router0", "Encrypted"]]], re = (p, t, m = "Encrypted") => [["Router0", "Switch0", "SSH", t, "rep", ["Router0", p, m]], ["Switch0", p, "SSH", t, "rep", ["Router0", p, m]]];
  window.LAB = {
    title: "Login brute-force protection",
    goal: "Nobody should be able to try one password after another on our router.",
    example: "Your phone does it too: after a few wrong numbers it says, please wait one minute.",
    need: "One 2911 router, one 2960 switch, one PC, one laptop and one server",
    file: "68-login-block.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 350, y: 106, kind: "router", ip: "192.168.1.1" }, Switch0: { x: 350, y: 182, kind: "switch" }, PC0: { x: 130, y: 120, ip: "192.168.1.10" }, Laptop0: { x: 130, y: 188, kind: "laptop", ip: "192.168.1.66" }, Server0: { x: 590, y: 170, kind: "server", ip: "192.168.1.100" } },
    links: [["Router0", "Switch0"], ["PC0", "Switch0"], ["Laptop0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "The door of our router has a lock, the password. But a stranger has time. They try one password, then the next, then the next. A small program does this a thousand times a minute, and it never gets tired. This is called brute force.", w: ["password", "123456", "asha123", "Next, next, next"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: 5 }, { k: "row", y: 162, t: 1, no: true, at: 7 }, { k: "row", y: 239, t: 2, no: true, at: 9 }, { k: "row", y: 316, t: 3, at: 11 }] },
      { t: "The phone that waits", say: "You know this from your phone. Somebody types a wrong number, and again, and again. Then the phone says: please wait one minute. For you this is only a small trouble. But whoever wants to try ten thousand numbers now needs many days.", w: ["Phone", "Please wait one minute", "10 000 numbers: many days"],
        draw: [{ k: "phone", x: 510, y: 200, t: 0, at: .3 }, { k: "say", x: 210, y: 90, t: 1, at: 7, end: 12 }, { k: "row", x: 60, y: 230, t: 2, at: 13 }] },
      { t: "One line on the router", say: "The router can do the same with one line: login block for 120, attempts 3, within 60. Read it like a sentence. Whoever is wrong three times within sixty seconds makes the door close for one hundred and twenty seconds. This time is called quiet mode.", w: ["3 mistakes", "within 60 s", "120 s closed"],
        draw: [{ k: "part", x: 130, y: 200, w: 160, h: 80, t: 0, at: 6 }, { k: "part", x: 320, y: 200, w: 180, h: 80, t: 1, at: 9 }, { k: "part", x: 520, y: 200, w: 180, h: 80, t: 2, key: true, at: 11 }] },
      { t: "A new problem", say: "But in quiet mode the door is closed for everybody, also for you. A nasty person can use that: three wrong passwords every two minutes, and the real admin never gets in. So we need a second rule: only the computer of the admin may come to the door at all.", w: ["Closed for the stranger", "Closed for the admin too", "Only the admin may knock"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 15 }] },
      { t: "Our plan", say: "First we let a stranger guess without any limit. Then we set the pause and see that the door closes, for everybody. After that we allow only the computer of the admin. And the server writes down everything, so we can read later what happened.", w: ["Guess without a limit", "Set the pause", "Only the admin PC", "Read the log"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 9 }, { k: "row", y: 316, t: 3, at: 12 }] }
    ],
    steps: [
      { t: "A stranger in the office", img: "01-network", hi: [636, 198, 432, 50], show: F, do: ["Connect a laptop to the switch.", "Give it the address 192.168.1.66."], why: "PC0 belongs to the admin and has 192.168.1.10. The laptop plays the stranger, only in our own practice network." },
      { t: "The router as it was until now", img: "02-base", hi: [418, 516, 654, 62], show: F, do: ["Set a password, a name and SSH."], cmd: "enable\nconf t\nno ip domain-lookup\nenable secret Lab68-Admin\nusername asha secret Lab68-Asha\nip domain-name lab.local\ncrypto key generate rsa general-keys modulus 1024\nip ssh version 2\nline vty 0 4\ntransport input ssh\nlogin local\nend\nwrite\nshow login", why: "Read the last lines: Router NOT enabled to watch for login attacks. So it does not count wrong passwords." },
      { t: "The stranger guesses", img: "03-guess", hi: [420, 156, 634, 370], show: F, do: ["Laptop0, Command Prompt. Type wrong passwords, for example password, 123456, asha123."], cmd: "ssh -l asha 192.168.1.1", why: "After three wrong ones the connection closes. But the stranger simply connects again and gets three new tries. This can go on all night.",
        flow: [...go("Laptop0", "Password 1, 2, 3? (locked)"), ...re("Laptop0", "Wrong. I close the connection."), ...go("Laptop0", "Then once more: 4, 5, 6!"), ...re("Laptop0", "Wrong, but you may go on.")] },
      { t: "Set the pause", img: "04-block", hi: [418, 114, 654, 186], show: F, do: ["Type the commands on the router."], cmd: "conf t\naccess-list 10 permit host 192.168.1.10\nlogin block-for 120 attempts 3 within 60\nlogin on-failure log\nlogin on-success log\nservice timestamps log datetime msec\nlogging host 192.168.1.100\nend\nwrite\nshow login", why: "Now the router watches. We also send every login to the server. In the picture two lines are refused: login quiet-mode access-class and login delay exist on real routers, but not in Packet Tracer. We solve the first one in another way in a moment." },
      { t: "Three mistakes, door closed", img: "05-refused", hi: [420, 338, 634, 48], show: F, do: ["Guess wrong three times again, then connect once more."], cmd: "ssh -l asha 192.168.1.1", why: "Connection refused by remote host. The router does not even ask for a password now.",
        flow: [...go("Laptop0", "Password 1, 2, 3? (locked)"), ...re("Laptop0", "Three mistakes. 120 seconds pause."), ...go("Laptop0", "Once more?"), ...re("Laptop0", "Nobody comes in now.", "Connection refused")] },
      { t: "The admin stands outside too", img: "06-admin", hi: [420, 156, 634, 48], show: F, do: ["Try the same from PC0 at once."], cmd: "ssh -l asha 192.168.1.1", why: "Refused too, although Asha knows the right password. The stranger closed the door for everybody. This is the weak side of the pause.",
        flow: [...go("PC0", "I am the real Asha!"), ...re("PC0", "Pause for everybody. Sorry.", "Connection refused")] },
      { t: "Quiet mode on the router", img: "07-quiet", hi: [418, 558, 654, 48], show: F, do: ["Look at the router window."], cmd: "enable\nshow login", why: "Quiet-Mode, still 61 seconds, denying logins from all sources. The console cable still works. So you can always get in when you stand next to the router." },
      { t: "Who was it?", img: "08-failures", hi: [418, 516, 654, 90], show: F, do: ["Ask the router for the wrong logins."], cmd: "show login failures", why: "Three mistakes for the name asha, all from 192.168.1.66. Now you know which computer you have to look for." },
      { t: "Only the admin may knock", img: "09-acl", hi: [418, 362, 654, 76], show: F, do: ["Put the list number 10 on the network doors."], cmd: "conf t\nline vty 0 4\naccess-class 10 in\nend\nwrite\nshow access-lists", why: "In list 10 stands only 192.168.1.10. All other computers are sent away before they can type a password, so they can no longer start the pause. The other list, sl_def_acl, was made by the router itself for the quiet mode." },
      { t: "The stranger gets nothing", img: "10-stranger", hi: [420, 506, 634, 48], show: F, do: ["Try again from the laptop, although the two minutes are over."], cmd: "ssh -l asha 192.168.1.1", why: "Refused at once, without a single try.",
        flow: [...go("Laptop0", "May I guess?"), ...re("Laptop0", "You are not on the list.", "Connection refused")] },
      { t: "The admin comes in", img: "11-admin-in", hi: [420, 198, 634, 104], show: F, do: ["Log in from PC0 with Lab68-Asha."], cmd: "ssh -l asha 192.168.1.1", why: "Above you see the refusal from before, below the login that works.",
        flow: [...go("PC0", "I am asha. (locked)"), ...re("PC0", "Welcome, asha.")] },
      { t: "The diary on the server", img: "12-syslog", hi: [572, 196, 482, 186], show: F, do: ["Server0, Services, SYSLOG.", "Save the file."], why: "Read from top to bottom: login failed, login failed, quiet mode on, quiet mode off, our change, login success. The whole story with times.",
        flow: [["Router0", "Switch0", "SYSLOG", "Login failed, from 192.168.1.66.", "req", ["Router0", "Server0", "LOGIN_FAILED"]], ["Switch0", "Server0", "SYSLOG", "Please write this down.", "req", ["Router0", "Server0", "LOGIN_FAILED"]]] }
    ],
    fix: [["The door never closes", "Check with show login. The three mistakes must happen within 60 seconds, so type fast."], ["You locked yourself out", "Wait two minutes, or use the console. The pause counts only for logins over the network."], ["Nobody gets in after access-class", "Look at list 10 with show access-lists. The address of your own PC must be in it."], ["The server shows no lines", "Check logging host 192.168.1.100 and that the service SYSLOG is on."]],
    quiz: ["You want: whoever is wrong 5 times within 2 minutes has to wait 10 minutes. How do you write the line?", "login block-for 600 attempts 5 within 120. All times are in seconds."],
    test: [
      { q: "What is brute force?", o: ["Trying very many passwords one after another", "A strong cable", "A new kind of router"], a: 0, w: "A program does it without a pause." },
      { q: "What does login block-for 120 attempts 3 within 60 mean?", o: ["After 60 mistakes wait 3 seconds", "After 3 mistakes in 60 seconds, 120 seconds closed", "Every 120 seconds a new password"], a: 1, w: "Read the line like a sentence." },
      { q: "Who can log in over the network in quiet mode?", o: ["Nobody", "Only the stranger", "Everybody"], a: 0, w: "That is why we also need the list with the admin PC." },
      { q: "What does access-class 10 in do?", o: ["It allows only the addresses of list 10 to the doors", "It makes 10 users", "It waits 10 seconds"], a: 0, w: "All others are refused before the password." },
      { q: "Where do you see the address of the attacker?", o: ["show version", "show login failures", "show vlan brief"], a: 1, w: "The syslog server knows it too." }
    ],
    ask: [
      ["What does login quiet-mode access-class do on a real router?", "It names a list of addresses that may still log in during quiet mode. So the admin gets in while everybody else is blocked."],
      ["What is the difference between brute force, a dictionary attack and password spraying?", "Brute force tries all combinations. A dictionary attack tries a list of common passwords. Password spraying tries one common password with many user names, so no account reaches the limit."],
      ["Why can a login limit become a danger itself?", "An attacker can cause the block on purpose and keep the admins out. This is a denial of service. So combine it with an address list and out-of-band access."],
      ["What helps against stolen or guessed passwords in general?", "Long passwords, SSH keys, a second factor, AAA with a central server, a management network and an alarm on failed logins."],
      ["Is the console also blocked in quiet mode?", "No. The quiet mode is for logins over the network, that is Telnet, SSH and HTTP."],
      ["Why do you log successful logins too?", "Many failures and then one success from the same address is the most important alarm of all. Without the success line you would miss it."]
    ],
    hi: {
      title: "Login पर brute-force से बचाव", goal: "कोई हमारे router पर एक के बाद एक पासवर्ड न आज़मा सके।",
      example: "आपका फ़ोन भी यही करता है: कुछ ग़लत नंबर के बाद कहता है, कृपया एक मिनट रुकें।", need: "एक 2911 router, एक 2960 switch, एक PC, एक laptop और एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हमारे router के दरवाज़े पर ताला है, यानी पासवर्ड। पर अजनबी के पास समय है। वह एक पासवर्ड आज़माता है, फिर अगला, फिर अगला। एक छोटा प्रोग्राम यह एक मिनट में हज़ार बार करता है और कभी थकता नहीं। इसे brute force कहते हैं।", w: ["password", "123456", "asha123", "अगला, अगला, अगला"] },
        { t: "रुकने वाला फ़ोन", say: "यह आप अपने फ़ोन से जानते हैं। कोई ग़लत नंबर डालता है, फिर से, और फिर से। तब फ़ोन कहता है: कृपया एक मिनट रुकें। आपके लिए यह छोटी-सी परेशानी है। पर जिसे दस हज़ार नंबर आज़माने हैं, उसे अब कई दिन लगेंगे।", w: ["फ़ोन", "कृपया एक मिनट रुकें", "10 000 नंबर: कई दिन"] },
        { t: "Router पर एक पंक्ति", say: "Router भी यही एक पंक्ति से करता है: login block for 120, attempts 3, within 60। इसे वाक्य की तरह पढ़ें। जो साठ सेकंड में तीन बार ग़लत हो, उसकी वजह से दरवाज़ा एक सौ बीस सेकंड के लिए बंद हो जाता है। इस समय को quiet mode कहते हैं।", w: ["3 ग़लतियाँ", "60 सेकंड के अंदर", "120 सेकंड बंद"] },
        { t: "एक नई मुश्किल", say: "पर quiet mode में दरवाज़ा सबके लिए बंद है, आपके लिए भी। कोई शरारती इसका फ़ायदा उठा सकता है: हर दो मिनट में तीन ग़लत पासवर्ड, और असली admin कभी अंदर नहीं जा पाता। इसलिए दूसरा नियम चाहिए: दरवाज़े तक सिर्फ़ admin का कंप्यूटर आ सके।", w: ["अजनबी के लिए बंद", "Admin के लिए भी बंद", "सिर्फ़ admin खटखटाए"] },
        { t: "हमारी योजना", say: "पहले हम अजनबी को बिना रोक के आज़माने देते हैं। फिर रुकने का नियम लगाते हैं और देखते हैं कि दरवाज़ा सबके लिए बंद होता है। उसके बाद सिर्फ़ admin के कंप्यूटर को इजाज़त देते हैं। और server सब लिखता है, ताकि बाद में पढ़ सकें कि क्या हुआ।", w: ["बिना रोक के आज़माना", "रुकने का नियम", "सिर्फ़ admin का PC", "Log पढ़ें"] }
      ],
      steps: [
        { t: "ऑफ़िस में एक अजनबी", do: ["एक laptop switch से जोड़ें।", "उसे पता 192.168.1.66 दें।"], why: "PC0 admin का है और उसका पता 192.168.1.10 है। Laptop अजनबी बनता है, सिर्फ़ हमारे अपने अभ्यास वाले नेटवर्क में।" },
        { t: "Router, जैसा अब तक था", do: ["एक पासवर्ड, एक नाम और SSH लगाएँ।"], why: "आख़िरी पंक्तियाँ पढ़ें: Router NOT enabled to watch for login attacks। यानी वह ग़लत पासवर्ड गिनता ही नहीं।" },
        { t: "अजनबी आज़माता है", do: ["Laptop0, Command Prompt। ग़लत पासवर्ड लिखें, जैसे password, 123456, asha123।"], why: "तीन ग़लत के बाद connection बंद हो जाता है। पर अजनबी बस दोबारा जुड़ता है और उसे तीन नए मौक़े मिलते हैं। यह पूरी रात चल सकता है।", say: ["पासवर्ड 1, 2, 3? (बंद)", "पासवर्ड 1, 2, 3? (बंद)", "ग़लत। मैं connection बंद करता हूँ।", "ग़लत। मैं connection बंद करता हूँ।", "तो एक बार और: 4, 5, 6!", "तो एक बार और: 4, 5, 6!", "ग़लत, पर आप आज़माते रहिए।", "ग़लत, पर आप आज़माते रहिए।"] },
        { t: "रुकने का नियम लगाएँ", do: ["Router पर commands लिखें।"], why: "अब router ध्यान रखता है। हर login की ख़बर हम server को भी भेजते हैं। तस्वीर में दो पंक्तियाँ मना हुईं: login quiet-mode access-class और login delay असली router में हैं, पर Packet Tracer में नहीं। पहली का हल हम थोड़ी देर में दूसरे तरीक़े से करते हैं।" },
        { t: "तीन ग़लतियाँ, दरवाज़ा बंद", do: ["फिर तीन बार ग़लत लिखें, और एक बार और जुड़ें।"], why: "Connection refused by remote host। अब router पासवर्ड पूछता भी नहीं।", say: ["पासवर्ड 1, 2, 3? (बंद)", "पासवर्ड 1, 2, 3? (बंद)", "तीन ग़लतियाँ। 120 सेकंड रुको।", "तीन ग़लतियाँ। 120 सेकंड रुको।", "एक बार और?", "एक बार और?", "अभी कोई अंदर नहीं आएगा।", "अभी कोई अंदर नहीं आएगा।"] },
        { t: "Admin भी बाहर खड़ा है", do: ["तुरंत यही PC0 से आज़माएँ।"], why: "यह भी मना, हालाँकि आशा को सही पासवर्ड पता है। अजनबी ने दरवाज़ा सबके लिए बंद करवा दिया। यही इस नियम की कमज़ोरी है।", say: ["मैं असली आशा हूँ!", "मैं असली आशा हूँ!", "अभी सबके लिए बंद। माफ़ कीजिए।", "अभी सबके लिए बंद। माफ़ कीजिए।"] },
        { t: "Router पर quiet mode", do: ["Router की window देखें।"], why: "Quiet-Mode, अभी 61 सेकंड बाक़ी, और हर जगह से login मना है। Console केबल अब भी चलती है। यानी router के पास खड़े हों, तो आप हमेशा अंदर जा सकते हैं।" },
        { t: "यह कौन था?", do: ["Router से ग़लत login पूछें।"], why: "asha नाम पर तीन ग़लतियाँ, सब 192.168.1.66 से। अब आप जानते हैं कि कौन-सा कंप्यूटर ढूँढना है।" },
        { t: "सिर्फ़ admin खटखटाए", do: ["सूची नंबर 10 को नेटवर्क वाले दरवाज़ों पर लगाएँ।"], why: "सूची 10 में सिर्फ़ 192.168.1.10 है। बाक़ी कंप्यूटर पासवर्ड लिखने से पहले ही लौटा दिए जाते हैं, इसलिए वे दरवाज़ा बंद नहीं करवा सकते। दूसरी सूची, sl_def_acl, router ने quiet mode के लिए ख़ुद बनाई।" },
        { t: "अजनबी को कुछ नहीं मिलता", do: ["दो मिनट बीत गए हैं, फिर भी laptop से दोबारा आज़माएँ।"], why: "तुरंत मना, एक भी मौक़ा नहीं।", say: ["क्या मैं आज़माऊँ?", "क्या मैं आज़माऊँ?", "आप सूची में नहीं हैं।", "आप सूची में नहीं हैं।"] },
        { t: "Admin अंदर आता है", do: ["PC0 से Lab68-Asha के साथ login करें।"], why: "ऊपर पहले वाली मनाही दिखती है, नीचे वह login जो चल गया।", say: ["मैं asha हूँ। (बंद)", "मैं asha हूँ। (बंद)", "स्वागत है, asha।", "स्वागत है, asha।"] },
        { t: "Server की डायरी", do: ["Server0, Services, SYSLOG।", "फ़ाइल सेव करें।"], why: "ऊपर से नीचे पढ़ें: login failed, login failed, quiet mode on, quiet mode off, हमारा बदलाव, login success। पूरी कहानी, समय के साथ।", say: ["192.168.1.66 से ग़लत login।", "कृपया इसे लिख लें।"] }
      ],
      fix: [["दरवाज़ा कभी बंद नहीं होता", "show login से देखें। तीनों ग़लतियाँ 60 सेकंड के अंदर हों, इसलिए जल्दी लिखें।"], ["आप ख़ुद बाहर रह गए", "दो मिनट रुकें, या console से जाएँ। यह रोक सिर्फ़ नेटवर्क वाले login पर है।"], ["access-class के बाद कोई अंदर नहीं जा पाता", "show access-lists से सूची 10 देखें। आपके अपने PC का पता उसमें होना चाहिए।"], ["Server पर कोई पंक्ति नहीं दिखती", "logging host 192.168.1.100 देखें, और यह भी कि SYSLOG service चालू है।"]],
      quiz: ["आप चाहते हैं: जो 2 मिनट में 5 बार ग़लत हो, वह 10 मिनट रुके। पंक्ति कैसे लिखेंगे?", "login block-for 600 attempts 5 within 120। सब समय सेकंड में हैं।"],
      test: [
        { q: "Brute force क्या है?", o: ["एक के बाद एक बहुत सारे पासवर्ड आज़माना", "मज़बूत केबल", "नए तरह का router"], w: "प्रोग्राम यह बिना रुके करता है।" },
        { q: "login block-for 120 attempts 3 within 60 का मतलब क्या है?", o: ["60 ग़लतियों पर 3 सेकंड रुको", "60 सेकंड में 3 ग़लतियाँ, तो 120 सेकंड बंद", "हर 120 सेकंड में नया पासवर्ड"], w: "पंक्ति को वाक्य की तरह पढ़ें।" },
        { q: "Quiet mode में नेटवर्क से कौन login कर सकता है?", o: ["कोई नहीं", "सिर्फ़ अजनबी", "सब"], w: "इसीलिए admin के PC वाली सूची भी चाहिए।" },
        { q: "access-class 10 in क्या करता है?", o: ["दरवाज़ों तक सिर्फ़ सूची 10 के पते आने देता है", "10 user बनाता है", "10 सेकंड रुकता है"], w: "बाक़ी सब पासवर्ड से पहले ही मना।" },
        { q: "हमलावर का पता कहाँ दिखता है?", o: ["show version", "show login failures", "show vlan brief"], w: "Syslog server को भी पता है।" }
      ],
      ask: [
        ["असली router पर login quiet-mode access-class क्या करता है?", "वह उन पतों की सूची बताता है जो quiet mode में भी login कर सकते हैं। तब admin अंदर जाता है और बाक़ी सब रुके रहते हैं।"],
        ["Brute force, dictionary attack और password spraying में क्या फ़र्क़ है?", "Brute force हर संभव शब्द आज़माता है। Dictionary attack आम पासवर्ड की सूची आज़माता है। Password spraying एक आम पासवर्ड को बहुत सारे नामों पर आज़माता है, इसलिए किसी नाम की सीमा पूरी नहीं होती।"],
        ["Login की सीमा ख़ुद ख़तरा कैसे बन सकती है?", "हमलावर जान-बूझकर रोक लगवा सकता है और admin को बाहर रख सकता है। यह denial of service है। इसलिए साथ में पतों की सूची और out-of-band रास्ता रखें।"],
        ["चोरी हुए या पकड़े गए पासवर्ड से आम तौर पर क्या बचाता है?", "लंबे पासवर्ड, SSH key, second factor, central server वाला AAA, अलग management नेटवर्क और ग़लत login पर alarm।"],
        ["क्या quiet mode में console भी बंद है?", "नहीं। Quiet mode नेटवर्क वाले login के लिए है, यानी Telnet, SSH और HTTP।"],
        ["सफल login भी क्यों लिखते हैं?", "एक ही पते से बहुत सारी असफल कोशिशें और फिर एक सफल, यही सबसे ज़रूरी alarm है। सफल वाली पंक्ति न हो, तो यह छूट जाएगा।"]
      ]
    },
    bn: {
      title: "Login-এ brute-force থেকে সুরক্ষা", goal: "কেউ যেন আমাদের router-এ একের পর এক পাসওয়ার্ড চেষ্টা করতে না পারে।",
      example: "আপনার ফোনও তা-ই করে: কয়েকটি ভুল নম্বরের পরে বলে, এক মিনিট অপেক্ষা করুন।", need: "একটি 2911 router, একটি 2960 switch, একটি PC, একটি laptop আর একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "আমাদের router-এর দরজায় তালা আছে, মানে পাসওয়ার্ড। কিন্তু অচেনা লোকের হাতে সময় আছে। সে একটি পাসওয়ার্ড চেষ্টা করে, তারপর পরেরটি, তারপর আরও একটি। একটি ছোট প্রোগ্রাম মিনিটে হাজার বার তা করে আর কখনও ক্লান্ত হয় না। একে বলে brute force।", w: ["password", "123456", "asha123", "পরেরটি, আবার পরেরটি"] },
        { t: "যে ফোন অপেক্ষা করায়", say: "আপনি এটি নিজের ফোন থেকেই জানেন। কেউ ভুল নম্বর দেয়, আবার, আর আবার। তখন ফোন বলে: এক মিনিট অপেক্ষা করুন। আপনার জন্য এটি সামান্য ঝামেলা। কিন্তু যে দশ হাজার নম্বর চেষ্টা করতে চায়, তার এখন অনেক দিন লাগবে।", w: ["ফোন", "এক মিনিট অপেক্ষা করুন", "10 000 নম্বর: অনেক দিন"] },
        { t: "Router-এ একটি লাইন", say: "Router-ও একটি লাইনেই তা পারে: login block for 120, attempts 3, within 60। একটি বাক্যের মতো পড়ুন। কেউ ষাট সেকেন্ডের মধ্যে তিনবার ভুল করলে দরজা একশো কুড়ি সেকেন্ডের জন্য বন্ধ হয়। এই সময়ের নাম quiet mode।", w: ["3টি ভুল", "60 সেকেন্ডের মধ্যে", "120 সেকেন্ড বন্ধ"] },
        { t: "একটি নতুন সমস্যা", say: "কিন্তু quiet mode-এ দরজা সবার জন্য বন্ধ, আপনার জন্যও। কোনো দুষ্টু লোক এর সুযোগ নিতে পারে: প্রতি দুই মিনিটে তিনটি ভুল পাসওয়ার্ড, আর আসল admin কখনও ঢুকতে পারে না। তাই দ্বিতীয় নিয়ম দরকার: শুধু admin-এর কম্পিউটারই দরজা পর্যন্ত আসতে পারবে।", w: ["অচেনার জন্য বন্ধ", "Admin-এর জন্যও বন্ধ", "শুধু admin টোকা দেবে"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে অচেনা লোককে কোনো সীমা ছাড়া চেষ্টা করতে দিই। তারপর বিরতির নিয়ম লাগাই আর দেখি দরজা সবার জন্যই বন্ধ হয়। এরপর শুধু admin-এর কম্পিউটারকে অনুমতি দিই। আর server সব লিখে রাখে, যাতে পরে পড়া যায় কী হয়েছিল।", w: ["সীমা ছাড়া চেষ্টা", "বিরতির নিয়ম", "শুধু admin-এর PC", "Log পড়ুন"] }
      ],
      steps: [
        { t: "অফিসে এক অচেনা লোক", do: ["একটি laptop switch-এ জুড়ুন।", "তাকে 192.168.1.66 ঠিকানা দিন।"], why: "PC0 admin-এর, তার ঠিকানা 192.168.1.10। Laptop অচেনা লোকের অভিনয় করে, শুধু আমাদের নিজের অনুশীলনের নেটওয়ার্কে।" },
        { t: "Router, এতদিন যেমন ছিল", do: ["একটি পাসওয়ার্ড, একটি নাম আর SSH লাগান।"], why: "শেষ লাইনগুলি পড়ুন: Router NOT enabled to watch for login attacks। মানে সে ভুল পাসওয়ার্ড গোনেই না।" },
        { t: "অচেনা লোক আন্দাজ করে", do: ["Laptop0, Command Prompt। ভুল পাসওয়ার্ড লিখুন, যেমন password, 123456, asha123।"], why: "তিনটি ভুলের পরে connection বন্ধ হয়। কিন্তু সে আবার জুড়ে যায় আর তিনটি নতুন সুযোগ পায়। সারা রাত এমন চলতে পারে।", say: ["পাসওয়ার্ড 1, 2, 3? (তালাবন্ধ)", "পাসওয়ার্ড 1, 2, 3? (তালাবন্ধ)", "ভুল। আমি connection বন্ধ করি।", "ভুল। আমি connection বন্ধ করি।", "তাহলে আরেকবার: 4, 5, 6!", "তাহলে আরেকবার: 4, 5, 6!", "ভুল, তবে চালিয়ে যেতে পারেন।", "ভুল, তবে চালিয়ে যেতে পারেন।"] },
        { t: "বিরতির নিয়ম লাগান", do: ["Router-এ command-গুলি লিখুন।"], why: "এখন router নজর রাখে। প্রতিটি login-এর খবর আমরা server-কেও পাঠাই। ছবিতে দুটি লাইন মানা হয়নি: login quiet-mode access-class আর login delay আসল router-এ আছে, Packet Tracer-এ নেই। প্রথমটির সমাধান একটু পরে অন্যভাবে করব।" },
        { t: "তিনটি ভুল, দরজা বন্ধ", do: ["আবার তিনবার ভুল লিখুন, তারপর আরেকবার জুড়ুন।"], why: "Connection refused by remote host। এখন router পাসওয়ার্ডও চায় না।", say: ["পাসওয়ার্ড 1, 2, 3? (তালাবন্ধ)", "পাসওয়ার্ড 1, 2, 3? (তালাবন্ধ)", "তিনটি ভুল। 120 সেকেন্ড বিরতি।", "তিনটি ভুল। 120 সেকেন্ড বিরতি।", "আরেকবার?", "আরেকবার?", "এখন কেউ ঢুকবে না।", "এখন কেউ ঢুকবে না।"] },
        { t: "Admin-ও বাইরে দাঁড়িয়ে", do: ["সঙ্গে সঙ্গে PC0 থেকেও একই চেষ্টা করুন।"], why: "এটিও মানা, যদিও আশা ঠিক পাসওয়ার্ড জানেন। অচেনা লোকটি সবার জন্য দরজা বন্ধ করিয়েছে। এটিই এই বিরতির দুর্বল দিক।", say: ["আমিই আসল আশা!", "আমিই আসল আশা!", "সবার জন্য বিরতি। দুঃখিত।", "সবার জন্য বিরতি। দুঃখিত।"] },
        { t: "Router-এ quiet mode", do: ["Router-এর window দেখুন।"], why: "Quiet-Mode, আরও 61 সেকেন্ড, সব জায়গা থেকে login মানা। Console কেবল এখনও চলে। তাই router-এর পাশে দাঁড়ালে আপনি সবসময় ঢুকতে পারেন।" },
        { t: "কে ছিল?", do: ["Router-কে ভুল login-গুলির কথা জিজ্ঞেস করুন।"], why: "asha নামে তিনটি ভুল, সবই 192.168.1.66 থেকে। এখন জানেন কোন কম্পিউটারটি খুঁজতে হবে।" },
        { t: "শুধু admin টোকা দেবে", do: ["10 নম্বর তালিকাটি নেটওয়ার্কের দরজায় লাগান।"], why: "তালিকা 10-এ শুধু 192.168.1.10 আছে। বাকি সব কম্পিউটার পাসওয়ার্ড লেখার আগেই ফিরে যায়, তাই তারা আর বিরতি চালু করাতে পারে না। অন্য তালিকাটি, sl_def_acl, router নিজেই quiet mode-এর জন্য বানিয়েছে।" },
        { t: "অচেনা লোক কিছুই পায় না", do: ["দুই মিনিট কেটে গেছে, তবু laptop থেকে আবার চেষ্টা করুন।"], why: "সঙ্গে সঙ্গে মানা, একটি সুযোগও নেই।", say: ["আমি কি আন্দাজ করব?", "আমি কি আন্দাজ করব?", "আপনি তালিকায় নেই।", "আপনি তালিকায় নেই।"] },
        { t: "Admin ভেতরে আসে", do: ["PC0 থেকে Lab68-Asha দিয়ে login করুন।"], why: "উপরে আগের মানা, নিচে যে login চলেছে।", say: ["আমি asha। (তালাবন্ধ)", "আমি asha। (তালাবন্ধ)", "স্বাগতম, asha।", "স্বাগতম, asha।"] },
        { t: "Server-এর ডায়েরি", do: ["Server0, Services, SYSLOG।", "ফাইল সেভ করুন।"], why: "উপর থেকে নিচে পড়ুন: login failed, login failed, quiet mode on, quiet mode off, আমাদের বদল, login success। সময় সহ পুরো গল্প।", say: ["192.168.1.66 থেকে ভুল login।", "দয়া করে এটি লিখে রাখুন।"] }
      ],
      fix: [["দরজা কখনও বন্ধ হয় না", "show login দিয়ে দেখুন। তিনটি ভুলই 60 সেকেন্ডের মধ্যে হতে হবে, তাই তাড়াতাড়ি লিখুন।"], ["আপনি নিজেই বাইরে আটকে গেছেন", "দুই মিনিট অপেক্ষা করুন, বা console দিয়ে ঢুকুন। বিরতি শুধু নেটওয়ার্কের login-এর জন্য।"], ["access-class-এর পরে কেউ ঢুকতে পারে না", "show access-lists দিয়ে তালিকা 10 দেখুন। আপনার নিজের PC-র ঠিকানা তাতে থাকতে হবে।"], ["Server-এ কোনো লাইন দেখা যায় না", "logging host 192.168.1.100 দেখুন, আর SYSLOG service চালু আছে কি না।"]],
      quiz: ["আপনি চান: কেউ 2 মিনিটে 5 বার ভুল করলে 10 মিনিট অপেক্ষা করবে। লাইনটি কীভাবে লিখবেন?", "login block-for 600 attempts 5 within 120। সব সময় সেকেন্ডে।"],
      test: [
        { q: "Brute force কী?", o: ["একের পর এক অনেক পাসওয়ার্ড চেষ্টা করা", "শক্ত কেবল", "নতুন ধরনের router"], w: "প্রোগ্রাম এটি না থেমে করে।" },
        { q: "login block-for 120 attempts 3 within 60 মানে কী?", o: ["60টি ভুলে 3 সেকেন্ড অপেক্ষা", "60 সেকেন্ডে 3টি ভুল হলে 120 সেকেন্ড বন্ধ", "প্রতি 120 সেকেন্ডে নতুন পাসওয়ার্ড"], w: "লাইনটি বাক্যের মতো পড়ুন।" },
        { q: "Quiet mode-এ নেটওয়ার্ক দিয়ে কে login করতে পারে?", o: ["কেউ না", "শুধু অচেনা লোক", "সবাই"], w: "তাই admin-এর PC-র তালিকাটিও দরকার।" },
        { q: "access-class 10 in কী করে?", o: ["দরজায় শুধু তালিকা 10-এর ঠিকানা আসতে দেয়", "10 জন user বানায়", "10 সেকেন্ড অপেক্ষা করে"], w: "বাকি সবাই পাসওয়ার্ডের আগেই মানা।" },
        { q: "আক্রমণকারীর ঠিকানা কোথায় দেখেন?", o: ["show version", "show login failures", "show vlan brief"], w: "Syslog server-ও তা জানে।" }
      ],
      ask: [
        ["আসল router-এ login quiet-mode access-class কী করে?", "Quiet mode-এও যেসব ঠিকানা login করতে পারে, তাদের তালিকা বলে দেয়। তখন admin ঢোকে আর বাকি সবাই আটকে থাকে।"],
        ["Brute force, dictionary attack আর password spraying-এর তফাত কী?", "Brute force সব সম্ভাবনা চেষ্টা করে। Dictionary attack প্রচলিত পাসওয়ার্ডের তালিকা চেষ্টা করে। Password spraying একটি প্রচলিত পাসওয়ার্ড অনেক নামে চেষ্টা করে, তাই কোনো নামের সীমা পূর্ণ হয় না।"],
        ["Login-এর সীমা নিজেই কীভাবে বিপদ হতে পারে?", "আক্রমণকারী ইচ্ছে করে বিরতি চালু করিয়ে admin-দের বাইরে রাখতে পারে। এটি denial of service। তাই সঙ্গে ঠিকানার তালিকা আর out-of-band পথ রাখুন।"],
        ["চুরি যাওয়া বা আন্দাজ করা পাসওয়ার্ডের বিরুদ্ধে সাধারণভাবে কী সাহায্য করে?", "লম্বা পাসওয়ার্ড, SSH key, second factor, central server সহ AAA, আলাদা management নেটওয়ার্ক আর ভুল login-এ alarm।"],
        ["Quiet mode-এ console-ও কি বন্ধ?", "না। Quiet mode নেটওয়ার্কের login-এর জন্য, মানে Telnet, SSH আর HTTP।"],
        ["সফল login-ও কেন লিখে রাখেন?", "একই ঠিকানা থেকে অনেক ব্যর্থ চেষ্টা আর তারপর একটি সফল, এটিই সবচেয়ে জরুরি alarm। সফলের লাইন না থাকলে তা চোখ এড়িয়ে যেত।"]
      ]
    }
  };
}
