{
  const F = ["Router0", "Switch0", "PC0", "Server0", "link", "Router0.ip", "PC0.ip", "Server0.ip"];
  const go = (t, m) => [["PC0", "Switch0", "SSH", t, "req", ["PC0", "Router0", m]], ["Switch0", "Router0", "SSH", t, "req", ["PC0", "Router0", m]]], re = (t, m) => [["Router0", "Switch0", "SSH", t, "rep", ["Router0", "PC0", m]], ["Switch0", "PC0", "SSH", t, "rep", ["Router0", "PC0", m]]];
  window.LAB = {
    title: "Role-based CLI access",
    goal: "Give every person only the commands that belong to their work.",
    example: "In a hospital the cleaner has a key too. But it opens the rooms, not the medicine cupboard.",
    need: "The network of Lab 66: one 2911 router, one switch, one PC, one server",
    file: "67-rbac.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 350, y: 106, kind: "router", ip: "192.168.1.1" }, Switch0: { x: 350, y: 184, kind: "switch" }, PC0: { x: 110, y: 170, ip: "192.168.1.10" }, Server0: { x: 590, y: 170, kind: "server", ip: "192.168.1.100" } },
    links: [["Router0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "Whoever knows the enable password may do everything: read passwords, change addresses, delete the whole router. But the helpdesk only wants to test whether a line is up. If you give them the big password, one small mistake can stop the whole company.", w: ["Enable: may do everything", "Helpdesk: wants to look", "One mistake stops all"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 13 }] },
      { t: "Keys in a hospital", say: "Think of a hospital. The cleaner gets a key for the rooms. The nurse gets a key for the medicine cupboard. Only the chief doctor has the key for everything. Nobody is angry about it, because everybody has exactly the key for their own work.", w: ["Hospital", "Cleaner: rooms", "Nurse: medicine", "Chief: everything"],
        draw: [{ k: "house", x: 510, y: 200, t: 0, z: 1.1, at: .3 }, { k: "row", x: 60, y: 90, t: 1, at: 3 }, { k: "row", x: 60, y: 180, t: 2, at: 6 }, { k: "row", x: 60, y: 270, t: 3, at: 9 }] },
      { t: "A view", say: "On a router such a key is called a view. A view is a short list of commands with its own password. Whoever is inside a view sees only these commands. All others do not exist there, not even in the help with the question mark.", w: ["View HELPDESK", "ping", "show version", "conf t"],
        draw: [{ k: "win", x: 320, y: 200, w: 360, h: 230, t: 0, at: .3 }, { k: "text", x: 320, y: 170, t: 1, at: 5 }, { k: "text", x: 320, y: 215, t: 2, at: 6.5 }, { k: "row", x: 190, y: 270, t: 3, no: true, at: 10 }] },
      { t: "The root view", say: "Somebody must write these lists. This works only from the root view. You enter it with the enable secret, and two things must be there first: an enable secret, and the command aaa new model from the last lab.", w: ["enable secret", "aaa new-model", "enable view = root"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 8 }, { k: "row", x: 110, y: 200, t: 1, at: 10 }, { k: "row", x: 110, y: 290, t: 2, at: 4 }] },
      { t: "Our plan", say: "We make two views. The helpdesk may ping and look. The network team may also switch ports on and off, but not change the name of the router. Then we go into each view and test what works, and also what must not work.", w: ["HELPDESK: look", "NETWORK: ports too", "Test what works", "Test what must not"],
        draw: [{ k: "row", y: 85, t: 0, at: 1.5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 9 }, { k: "row", y: 316, t: 3, no: true, at: 12 }] }
    ],
    steps: [
      { t: "The network of Lab 66", img: "01-network", hi: [60, 190, 270, 350], show: F, do: ["Open the file of Lab 66 before AAA was set, or build it new.", "Save it under a new name."], why: "We only need the router and one PC. The addresses are the same as before." },
      { t: "Prepare the router", img: "02-aaa", hi: [418, 488, 654, 104], show: F, do: ["Open Router0, CLI."], cmd: "enable\nconf t\nno ip domain-lookup\nenable secret Lab67-Admin\naaa new-model\nend\nenable view", why: "Without an enable secret and aaa new-model there are no views. The router now asks for a password." },
      { t: "Into the root view", img: "03-root", hi: [418, 530, 654, 90], show: F, do: ["Type the password Lab67-Admin by hand.", "Check where you are."], cmd: "enable view\nshow parser view", why: "Current view is root. Only from here can you make new views. In the picture the first try failed, because we were too fast with the password." },
      { t: "Make two views", img: "04-views", hi: [418, 138, 654, 118], show: F, do: ["Write the two lists. The picture shows the second one."], cmd: "conf t\nparser view HELPDESK\nsecret Lab67-Help\ncommands exec include ping\ncommands exec include show version\ncommands exec include show ip interface brief\nexit\nparser view NETWORK\nsecret Lab67-Net\ncommands exec include configure terminal\ncommands exec include show running-config\ncommands configure include interface\ncommands interface include shutdown\ncommands interface include no shutdown\nend\nwrite", why: "Exec means: commands after the sign with the hash. Configure means: commands in the settings. Below the router says that both views are ready. We also tried a superview, a view made of other views. Real routers have it, Packet Tracer does not know it." },
      { t: "Add two people and check", img: "05-config", hi: [418, 320, 654, 272], show: F, do: ["Make user names and open SSH, then read both lists."], cmd: "conf t\nusername asha secret Lab67-Asha\nusername ravi secret Lab67-Ravi\naaa authentication login default local\nip domain-name lab.local\ncrypto key generate rsa general-keys modulus 1024\nip ssh version 2\nline vty 0 4\ntransport input ssh\nlogin authentication default\nend\nwrite\nshow run | section view", why: "The router added some lines by itself, for example show and show ip. They are the way to show ip interface brief." },
      { t: "Test the helpdesk", img: "06-helpdesk", hi: [418, 250, 654, 356], show: F, do: ["Go into the view. The password is Lab67-Help.", "Type a question mark, then try some commands."], cmd: "enable view HELPDESK\n?\nconf t\nshow ip int brief\nshow run", why: "The help shows only a few words. The list of ports works. But conf t and show run are invalid: for the helpdesk these commands do not exist." },
      { t: "The network team can do too little", img: "07-too-little", hi: [418, 180, 654, 328], show: F, do: ["Go into the second view with Lab67-Net and try to open a port."], cmd: "enable view NETWORK\nconf t\n?\nhostname X\nint g0/1", why: "The name cannot be changed, that is good. But int g0/1 is refused too, and that is not what we wanted. The list allows the word interface, but not what comes after it." },
      { t: "Repair the list", img: "08-fix", hi: [418, 180, 654, 76], show: F, do: ["Go back to the root view and add one line with the word all.", "Then test the view again."], cmd: "enable view\nconf t\nparser view NETWORK\ncommands configure include all interface\nend\nwrite\nenable view NETWORK\nconf t\nint g0/1\nno shutdown\nshutdown\nexit\nhostname X", why: "All means: the word and everything after it. Now ports can be switched on and off, and hostname is still refused. A list that is too short is no danger, you extend it. A list that is too long is a danger." },
      { t: "Over the network", img: "09-ssh", hi: [420, 156, 634, 272], show: F, do: ["PC0, Command Prompt. Log in as asha with Lab67-Asha, then go into the view with Lab67-Help.", "Save the file."], cmd: "ssh -l asha 192.168.1.1\nenable view HELPDESK\nconf t\nping 192.168.1.100", why: "Asha can ping the server, and that is all she needs. The first point is only the search for the MAC address.",
        flow: [...go("I am asha, view HELPDESK. (locked)", "Encrypted"), ...re("Good, here is your short list.", "Encrypted"), ...go("conf t (locked)", "Encrypted"), ...re("I do not know this command.", "Encrypted")] }
    ],
    fix: [["enable view says: Authentication failed", "Type the enable secret, not the password of a view. Type it by hand, a pasted text is often too fast."], ["parser view is an invalid command", "You are not in the root view, or aaa new-model is missing. Check with show parser view."], ["A command in the view is refused, although it is in the list", "Perhaps the part after the first word is missing. Use include all, for example commands configure include all interface."], ["You do not get out of the view", "Type enable view and the enable secret, then you are root again. Exit closes the login."]],
    quiz: ["A new person watches the network at night. They should only see the running configuration and use ping. Which lines do you need?", "parser view NIGHT, then secret, then commands exec include show running-config, and commands exec include ping. Nothing else. In a view everything is forbidden that you do not allow."],
    test: [
      { q: "What is a view?", o: ["A list of allowed commands with a password", "A picture of the network", "A new VLAN"], a: 0, w: "Everything outside the list does not exist there." },
      { q: "Where do you make a new view?", o: ["On the PC", "In the root view", "In the view HELPDESK"], a: 1, w: "You enter it with enable view." },
      { q: "What must be there before views work?", o: ["aaa new-model and an enable secret", "A second router", "DHCP"], a: 0, w: "Without them the router refuses parser view." },
      { q: "What does the word all do?", o: ["It allows every command", "It allows a word and everything after it", "It deletes the view"], a: 1, w: "So interface g0/1 works, not only the word interface." },
      { q: "What is the main idea of this lab?", o: ["Everybody gets only what they need", "Everybody gets the enable password", "Nobody may log in"], a: 0, w: "This is called least privilege." }
    ],
    ask: [
      ["What is the difference between privilege levels and parser views?", "Privilege levels go from 0 to 15, and a higher level has everything of the lower ones. A view is a free list of commands, independent of other views. So views are more exact."],
      ["What is a superview?", "A view that joins several normal views. It has its own secret and no own commands. Packet Tracer does not support it, real IOS does."],
      ["How do you put a user into a view directly at login?", "On real IOS with username asha view HELPDESK secret, and aaa authorization exec default local. With TACACS+ the server can send the name of the view."],
      ["What is least privilege?", "Every person and every program gets only the rights that the work needs, and only as long as it needs them. Mistakes and stolen passwords then do less harm."],
      ["Can an attacker with the helpdesk password read the other passwords?", "Not from the view, because show running-config is not in the list. That is one of the main reasons for views."],
      ["Why should you also test what must not work?", "Because a missing command is noticed at once, but one command too many is noticed by nobody until somebody uses it."]
    ],
    hi: {
      title: "Role-based CLI access", goal: "हर व्यक्ति को सिर्फ़ उसके काम के commands दें।",
      example: "अस्पताल में सफ़ाई वाले के पास भी चाबी होती है। पर वह कमरे खोलती है, दवाओं की अलमारी नहीं।", need: "Lab 66 का नेटवर्क: एक 2911 router, एक switch, एक PC, एक server",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "जिसे enable पासवर्ड पता है, वह सब कुछ कर सकता है: पासवर्ड पढ़ना, पते बदलना, पूरा router मिटाना। पर helpdesk को सिर्फ़ देखना है कि लाइन चालू है या नहीं। उन्हें बड़ा पासवर्ड दे दें, तो एक छोटी ग़लती पूरी कंपनी रोक सकती है।", w: ["Enable: सब कुछ कर सकता है", "Helpdesk: सिर्फ़ देखना है", "एक ग़लती सब रोक दे"] },
        { t: "अस्पताल की चाबियाँ", say: "एक अस्पताल सोचिए। सफ़ाई वाले को कमरों की चाबी मिलती है। नर्स को दवाओं की अलमारी की चाबी मिलती है। सब कुछ खोलने वाली चाबी सिर्फ़ बड़े डॉक्टर के पास है। इस पर कोई नाराज़ नहीं होता, क्योंकि हर एक के पास ठीक अपने काम की चाबी है।", w: ["अस्पताल", "सफ़ाई: कमरे", "नर्स: दवाएँ", "बड़े डॉक्टर: सब कुछ"] },
        { t: "एक view", say: "Router पर ऐसी चाबी को view कहते हैं। View यानी commands की एक छोटी सूची, जिसका अपना पासवर्ड है। जो view के अंदर है, उसे सिर्फ़ यही commands दिखते हैं। बाक़ी सब वहाँ होते ही नहीं, प्रश्न चिह्न वाली मदद में भी नहीं।", w: ["View HELPDESK", "ping", "show version", "conf t"] },
        { t: "Root view", say: "ये सूचियाँ किसी को लिखनी पड़ती हैं। यह सिर्फ़ root view से होता है। उसमें enable secret से जाते हैं, और दो चीज़ें पहले चाहिए: एक enable secret, और पिछले lab वाला command aaa new model।", w: ["enable secret", "aaa new-model", "enable view = root"] },
        { t: "हमारी योजना", say: "हम दो view बनाते हैं। Helpdesk ping कर सकता है और देख सकता है। Network टीम पोर्ट चालू और बंद भी कर सकती है, पर router का नाम नहीं बदल सकती। फिर हम हर view में जाकर जाँचते हैं कि क्या चलता है, और यह भी कि क्या नहीं चलना चाहिए।", w: ["HELPDESK: देखना", "NETWORK: पोर्ट भी", "क्या चलता है, जाँचें", "क्या न चले, जाँचें"] }
      ],
      steps: [
        { t: "Lab 66 का नेटवर्क", do: ["Lab 66 की AAA से पहले वाली फ़ाइल खोलें, या नया बनाएँ।", "उसे नए नाम से सेव करें।"], why: "हमें सिर्फ़ router और एक PC चाहिए। पते पहले जैसे ही हैं।" },
        { t: "Router तैयार करें", do: ["Router0 खोलें, CLI।"], why: "Enable secret और aaa new-model के बिना view नहीं बनते। अब router पासवर्ड पूछता है।" },
        { t: "Root view में जाएँ", do: ["पासवर्ड Lab67-Admin हाथ से लिखें।", "देखें कि आप कहाँ हैं।"], why: "Current view is root। सिर्फ़ यहीं से नए view बनते हैं। तस्वीर में पहली कोशिश असफल रही, क्योंकि हमने पासवर्ड बहुत जल्दी लिखा।" },
        { t: "दो view बनाएँ", do: ["दोनों सूचियाँ लिखें। तस्वीर में दूसरी दिखती है।"], why: "Exec का मतलब है: hash चिह्न के बाद वाले commands। Configure का मतलब है: settings वाले commands। नीचे router बताता है कि दोनों view तैयार हैं। हमने superview भी आज़माया, यानी दूसरे view से बना view। असली router में वह है, Packet Tracer उसे नहीं जानता।" },
        { t: "दो लोग जोड़ें और जाँचें", do: ["User नाम बनाएँ और SSH खोलें, फिर दोनों सूचियाँ पढ़ें।"], why: "कुछ पंक्तियाँ router ने ख़ुद जोड़ीं, जैसे show और show ip। वे show ip interface brief तक का रास्ता हैं।" },
        { t: "Helpdesk को जाँचें", do: ["View में जाएँ। पासवर्ड है Lab67-Help।", "प्रश्न चिह्न लिखें, फिर कुछ commands आज़माएँ।"], why: "मदद में सिर्फ़ कुछ शब्द दिखते हैं। पोर्ट की सूची चलती है। पर conf t और show run invalid हैं: helpdesk के लिए ये commands हैं ही नहीं।" },
        { t: "Network टीम बहुत कम कर पाती है", do: ["Lab67-Net से दूसरे view में जाएँ और एक पोर्ट खोलने की कोशिश करें।"], why: "नाम नहीं बदलता, यह अच्छा है। पर int g0/1 भी मना हो गया, और हम यह नहीं चाहते थे। सूची interface शब्द को इजाज़त देती है, पर उसके बाद की बात को नहीं।" },
        { t: "सूची ठीक करें", do: ["Root view में लौटें और all शब्द वाली एक पंक्ति जोड़ें।", "फिर view दोबारा जाँचें।"], why: "All का मतलब है: वह शब्द और उसके बाद का सब कुछ। अब पोर्ट चालू और बंद होते हैं, और hostname अब भी मना है। सूची छोटी रह जाए, तो ख़तरा नहीं, उसे बढ़ा दें। सूची ज़्यादा लंबी हो, तो ख़तरा है।" },
        { t: "नेटवर्क के रास्ते", do: ["PC0, Command Prompt। asha नाम और Lab67-Asha से login करें, फिर Lab67-Help से view में जाएँ।", "फ़ाइल सेव करें।"], why: "आशा server को ping कर सकती हैं, और उन्हें बस यही चाहिए। पहला बिंदु सिर्फ़ MAC पते की खोज है।", say: ["मैं asha हूँ, view HELPDESK। (बंद)", "मैं asha हूँ, view HELPDESK। (बंद)", "ठीक है, यह रही आपकी छोटी सूची।", "ठीक है, यह रही आपकी छोटी सूची।", "conf t (बंद)", "conf t (बंद)", "मैं यह command नहीं जानता।", "मैं यह command नहीं जानता।"] }
      ],
      fix: [["enable view कहता है: Authentication failed", "Enable secret लिखें, किसी view का पासवर्ड नहीं। हाथ से लिखें, paste किया शब्द अक्सर बहुत जल्दी पहुँचता है।"], ["parser view को invalid बताता है", "आप root view में नहीं हैं, या aaa new-model नहीं लिखा। show parser view से देखें।"], ["Command सूची में है, फिर भी view में मना है", "शायद पहले शब्द के बाद का हिस्सा नहीं है। include all लिखें, जैसे commands configure include all interface।"], ["View से बाहर नहीं निकल पाते", "enable view और enable secret लिखें, तब आप फिर root हैं। exit से login बंद हो जाता है।"]],
      quiz: ["एक नया व्यक्ति रात में नेटवर्क देखता है। उसे सिर्फ़ running configuration देखना और ping करना है। कौन-सी पंक्तियाँ चाहिए?", "parser view NIGHT, फिर secret, फिर commands exec include show running-config, और commands exec include ping। और कुछ नहीं। View में जो आप नहीं देते, वह सब मना है।"],
      test: [
        { q: "View क्या है?", o: ["पासवर्ड वाली commands की सूची", "नेटवर्क की तस्वीर", "नया VLAN"], w: "सूची के बाहर का कुछ भी वहाँ नहीं होता।" },
        { q: "नया view कहाँ बनाते हैं?", o: ["PC पर", "Root view में", "View HELPDESK में"], w: "वहाँ enable view से जाते हैं।" },
        { q: "View चलने से पहले क्या चाहिए?", o: ["aaa new-model और एक enable secret", "दूसरा router", "DHCP"], w: "इनके बिना router parser view नहीं मानता।" },
        { q: "all शब्द क्या करता है?", o: ["हर command की इजाज़त देता है", "एक शब्द और उसके बाद का सब मानता है", "View मिटाता है"], w: "तब सिर्फ़ interface नहीं, interface g0/1 भी चलता है।" },
        { q: "इस lab का मुख्य विचार क्या है?", o: ["हर एक को सिर्फ़ उसकी ज़रूरत जितना", "हर एक को enable पासवर्ड", "कोई login न करे"], w: "इसे least privilege कहते हैं।" }
      ],
      ask: [
        ["Privilege level और parser view में क्या फ़र्क़ है?", "Privilege level 0 से 15 तक होते हैं, और ऊँचे level में नीचे वालों का सब कुछ होता है। View commands की आज़ाद सूची है, दूसरे view से अलग। इसलिए view ज़्यादा सटीक है।"],
        ["Superview क्या है?", "ऐसा view जो कई सामान्य view जोड़ता है। उसका अपना secret होता है, पर अपने commands नहीं। Packet Tracer में नहीं है, असली IOS में है।"],
        ["User को login पर सीधे view में कैसे डालते हैं?", "असली IOS में username asha view HELPDESK secret, और aaa authorization exec default local से। TACACS+ में server view का नाम भेज सकता है।"],
        ["Least privilege क्या है?", "हर व्यक्ति और हर प्रोग्राम को सिर्फ़ उतने अधिकार, जितने काम के लिए चाहिए, और उतनी ही देर। तब ग़लती या चोरी हुए पासवर्ड से कम नुक़सान होता है।"],
        ["Helpdesk का पासवर्ड मिल जाए, तो क्या हमलावर बाक़ी पासवर्ड पढ़ सकता है?", "View से नहीं, क्योंकि show running-config सूची में नहीं है। View बनाने का यह एक बड़ा कारण है।"],
        ["जो नहीं चलना चाहिए, उसे भी क्यों जाँचें?", "क्योंकि command कम हो, तो तुरंत पता चलता है। एक command ज़्यादा हो, तो तब तक पता नहीं चलता जब तक कोई उसे चला न दे।"]
      ]
    },
    bn: {
      title: "Role-based CLI access", goal: "প্রত্যেক মানুষকে শুধু তার কাজের command-গুলি দিন।",
      example: "হাসপাতালে পরিষ্কারকর্মীর কাছেও চাবি থাকে। কিন্তু তা ঘর খোলে, ওষুধের আলমারি নয়।", need: "Lab 66-এর নেটওয়ার্ক: একটি 2911 router, একটি switch, একটি PC, একটি server",
      idea: [
        { t: "এটি কেন দরকার?", say: "যে enable পাসওয়ার্ড জানে, সে সবকিছু করতে পারে: পাসওয়ার্ড পড়া, ঠিকানা বদলানো, পুরো router মুছে ফেলা। কিন্তু helpdesk শুধু দেখতে চায় লাইন চালু আছে কি না। তাদের বড় পাসওয়ার্ড দিলে একটি ছোট ভুলেই পুরো কোম্পানি থেমে যেতে পারে।", w: ["Enable: সব করতে পারে", "Helpdesk: শুধু দেখতে চায়", "একটি ভুলে সব থামে"] },
        { t: "হাসপাতালের চাবি", say: "একটি হাসপাতালের কথা ভাবুন। পরিষ্কারকর্মী পান ঘরের চাবি। নার্স পান ওষুধের আলমারির চাবি। সব খোলার চাবি শুধু প্রধান ডাক্তারের কাছে। এতে কেউ রাগ করে না, কারণ প্রত্যেকের কাছে ঠিক নিজের কাজের চাবিটিই আছে।", w: ["হাসপাতাল", "পরিষ্কার: ঘর", "নার্স: ওষুধ", "প্রধান: সবকিছু"] },
        { t: "একটি view", say: "Router-এ এমন চাবিকে বলে view। View মানে command-এর একটি ছোট তালিকা, যার নিজের পাসওয়ার্ড আছে। যে view-এর ভেতরে, সে শুধু এই command-গুলিই দেখে। বাকিগুলি সেখানে নেই, প্রশ্নচিহ্নের সাহায্যেও নেই।", w: ["View HELPDESK", "ping", "show version", "conf t"] },
        { t: "Root view", say: "এই তালিকাগুলি কাউকে লিখতে হয়। তা শুধু root view থেকেই হয়। সেখানে ঢুকতে হয় enable secret দিয়ে, আর আগে দুটি জিনিস চাই: একটি enable secret, আর আগের lab-এর command aaa new model।", w: ["enable secret", "aaa new-model", "enable view = root"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি view বানাই। Helpdesk ping করতে আর দেখতে পারে। Network দল পোর্ট চালু আর বন্ধও করতে পারে, কিন্তু router-এর নাম বদলাতে পারে না। তারপর প্রতিটি view-এ গিয়ে দেখি কী চলে, আর কী চলা উচিত নয়।", w: ["HELPDESK: দেখা", "NETWORK: পোর্টও", "কী চলে, দেখুন", "কী চলবে না, দেখুন"] }
      ],
      steps: [
        { t: "Lab 66-এর নেটওয়ার্ক", do: ["Lab 66-এর AAA লাগানোর আগের ফাইল খুলুন, বা নতুন বানান।", "নতুন নামে সেভ করুন।"], why: "আমাদের শুধু router আর একটি PC দরকার। ঠিকানাগুলি আগের মতোই।" },
        { t: "Router তৈরি করুন", do: ["Router0 খুলুন, CLI।"], why: "Enable secret আর aaa new-model ছাড়া view হয় না। এখন router পাসওয়ার্ড চাইছে।" },
        { t: "Root view-এ ঢুকুন", do: ["পাসওয়ার্ড Lab67-Admin হাতে লিখুন।", "দেখুন আপনি কোথায় আছেন।"], why: "Current view is root। শুধু এখান থেকেই নতুন view বানানো যায়। ছবিতে প্রথম চেষ্টাটি ব্যর্থ, কারণ আমরা পাসওয়ার্ড খুব তাড়াতাড়ি লিখেছিলাম।" },
        { t: "দুটি view বানান", do: ["দুটি তালিকা লিখুন। ছবিতে দ্বিতীয়টি দেখা যাচ্ছে।"], why: "Exec মানে: hash চিহ্নের পরের command। Configure মানে: settings-এর command। নিচে router বলছে দুটি view-ই তৈরি। আমরা superview-ও চেষ্টা করেছি, মানে অন্য view দিয়ে গড়া view। আসল router-এ তা আছে, Packet Tracer চেনে না।" },
        { t: "দুজন মানুষ যোগ করে দেখুন", do: ["User নাম বানিয়ে SSH খুলুন, তারপর দুটি তালিকা পড়ুন।"], why: "কয়েকটি লাইন router নিজেই যোগ করেছে, যেমন show আর show ip। এগুলি show ip interface brief পর্যন্ত যাওয়ার পথ।" },
        { t: "Helpdesk পরীক্ষা করুন", do: ["View-এ ঢুকুন। পাসওয়ার্ড Lab67-Help।", "একটি প্রশ্নচিহ্ন লিখুন, তারপর কয়েকটি command চেষ্টা করুন।"], why: "সাহায্যে শুধু কয়েকটি শব্দ দেখা যায়। পোর্টের তালিকা চলে। কিন্তু conf t আর show run invalid: helpdesk-এর জন্য এই command-গুলি নেই-ই।" },
        { t: "Network দল খুব কম পারে", do: ["Lab67-Net দিয়ে দ্বিতীয় view-এ ঢুকে একটি পোর্ট খোলার চেষ্টা করুন।"], why: "নাম বদলানো যায় না, এটি ভালো। কিন্তু int g0/1-ও মানা হলো না, আর তা আমরা চাইনি। তালিকা interface শব্দটির অনুমতি দেয়, কিন্তু তার পরের অংশের নয়।" },
        { t: "তালিকা ঠিক করুন", do: ["Root view-এ ফিরে all শব্দ সহ একটি লাইন যোগ করুন।", "তারপর view আবার পরীক্ষা করুন।"], why: "All মানে: শব্দটি আর তার পরের সবকিছু। এখন পোর্ট চালু আর বন্ধ হয়, আর hostname এখনও মানা। তালিকা ছোট হলে বিপদ নেই, বাড়িয়ে নিন। তালিকা বেশি লম্বা হলে বিপদ।" },
        { t: "নেটওয়ার্কের পথে", do: ["PC0, Command Prompt। asha নামে Lab67-Asha দিয়ে login করুন, তারপর Lab67-Help দিয়ে view-এ ঢুকুন।", "ফাইল সেভ করুন।"], why: "আশা server-কে ping করতে পারেন, আর তাঁর এটুকুই দরকার। প্রথম বিন্দুটি শুধু MAC ঠিকানা খোঁজার জন্য।", say: ["আমি asha, view HELPDESK। (তালাবন্ধ)", "আমি asha, view HELPDESK। (তালাবন্ধ)", "ঠিক আছে, এই আপনার ছোট তালিকা।", "ঠিক আছে, এই আপনার ছোট তালিকা।", "conf t (তালাবন্ধ)", "conf t (তালাবন্ধ)", "এই command আমি চিনি না।", "এই command আমি চিনি না।"] }
      ],
      fix: [["enable view বলে: Authentication failed", "Enable secret লিখুন, কোনো view-এর পাসওয়ার্ড নয়। হাতে লিখুন, paste করা লেখা প্রায়ই খুব দ্রুত পৌঁছায়।"], ["parser view-কে invalid বলে", "আপনি root view-এ নেই, বা aaa new-model নেই। show parser view দিয়ে দেখুন।"], ["Command তালিকায় আছে, তবু view-এ মানা", "হয়তো প্রথম শব্দের পরের অংশটি নেই। include all লিখুন, যেমন commands configure include all interface।"], ["View থেকে বেরোতে পারছেন না", "enable view আর enable secret লিখুন, তখন আবার root। exit দিলে login বন্ধ হয়ে যায়।"]],
      quiz: ["একজন নতুন মানুষ রাতে নেটওয়ার্ক দেখেন। তিনি শুধু running configuration দেখবেন আর ping করবেন। কোন লাইনগুলি লাগবে?", "parser view NIGHT, তারপর secret, তারপর commands exec include show running-config, আর commands exec include ping। আর কিছু নয়। View-এ আপনি যা দেন না, তা সবই মানা।"],
      test: [
        { q: "View কী?", o: ["পাসওয়ার্ড সহ command-এর তালিকা", "নেটওয়ার্কের ছবি", "নতুন VLAN"], w: "তালিকার বাইরের কিছুই সেখানে নেই।" },
        { q: "নতুন view কোথায় বানান?", o: ["PC-তে", "Root view-এ", "View HELPDESK-এ"], w: "সেখানে enable view দিয়ে ঢোকেন।" },
        { q: "View চলার আগে কী লাগে?", o: ["aaa new-model আর একটি enable secret", "দ্বিতীয় router", "DHCP"], w: "এগুলি ছাড়া router parser view মানে না।" },
        { q: "all শব্দটি কী করে?", o: ["সব command-এর অনুমতি দেয়", "একটি শব্দ আর তার পরের সব মানে", "View মুছে দেয়"], w: "তখন শুধু interface নয়, interface g0/1-ও চলে।" },
        { q: "এই lab-এর মূল ধারণা কী?", o: ["প্রত্যেকে শুধু যা দরকার তাই পাবে", "প্রত্যেকে enable পাসওয়ার্ড পাবে", "কেউ login করবে না"], w: "একে বলে least privilege।" }
      ],
      ask: [
        ["Privilege level আর parser view-এর তফাত কী?", "Privilege level 0 থেকে 15, আর উঁচু level-এ নিচের সবকিছু থাকে। View হলো command-এর স্বাধীন তালিকা, অন্য view থেকে আলাদা। তাই view বেশি নিখুঁত।"],
        ["Superview কী?", "এমন view যা কয়েকটি সাধারণ view জোড়ে। তার নিজের secret আছে, কিন্তু নিজের command নেই। Packet Tracer-এ নেই, আসল IOS-এ আছে।"],
        ["User-কে login-এর সময় সরাসরি view-এ কীভাবে রাখবেন?", "আসল IOS-এ username asha view HELPDESK secret, আর aaa authorization exec default local দিয়ে। TACACS+-এ server view-এর নাম পাঠাতে পারে।"],
        ["Least privilege কী?", "প্রতিটি মানুষ আর প্রোগ্রাম শুধু কাজের জন্য যতটুকু দরকার ততটুকু অধিকার পায়, আর ততক্ষণই। তখন ভুল বা চুরি যাওয়া পাসওয়ার্ডে ক্ষতি কম হয়।"],
        ["Helpdesk-এর পাসওয়ার্ড পেলে আক্রমণকারী কি অন্য পাসওয়ার্ড পড়তে পারে?", "View থেকে নয়, কারণ show running-config তালিকায় নেই। View বানানোর এটি একটি বড় কারণ।"],
        ["যা চলা উচিত নয় তাও কেন পরীক্ষা করবেন?", "কারণ command কম থাকলে সঙ্গে সঙ্গে ধরা পড়ে। একটি command বেশি থাকলে কেউ ব্যবহার না করা পর্যন্ত ধরা পড়ে না।"]
      ]
    }
  };
}
