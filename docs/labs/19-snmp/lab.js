{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const P = "0040.0B04.5585", R1 = "00D0.97D7.A501", IR = "192.168.1.1", IP = "192.168.1.100", N = "sysName?", A = "sysName = R1";
  window.LAB = {
    title: "SNMP monitoring",
    goal: "Ask a router questions from your PC, and change a setting without opening its CLI.",
    example: "A nurse goes from bed to bed with the same form and writes down the temperature. SNMP does this with routers and switches.",
    need: "The finished network of Lab 18. No new device",
    file: "19-snmp.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: "000A.F326.C684" }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: P }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: "00D0.5891.E0C3" }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "A company has two hundred routers and switches. Is every one of them healthy? You cannot log in to two hundred devices every morning. You need one screen that asks all of them for you.", w: ["200 devices", "Log in to each one", "One screen asks them all"],
        draw: [{ k: "router", x: 130, y: 110, t: "R1", z: .8, at: .3 }, { k: "router", x: 320, y: 110, t: "R2", z: .8, at: .6 }, { k: "router", x: 510, y: 110, t: "R200", z: .8, at: .9 }, { k: "text", x: 320, y: 190, t: 0, at: 1.5 }, { k: "row", x: 170, y: 250, no: true, t: 1, at: 6 }, { k: "row", x: 170, y: 320, t: 2, at: 10 }] },
      { t: "The nurse and the form", say: "In a hospital a nurse goes from bed to bed with the same form. Question one: your temperature? Question two: did you sleep well? Every patient answers. In the evening the doctor reads one page and knows who needs help.", w: ["The form", "1. Temperature?", "2. Slept well?", "37 degrees"],
        draw: [{ k: "phone", x: 90, y: 190, t: "", z: 1.1, at: .2 }, { k: "win", x: 350, y: 220, w: 300, h: 200, t: 0, at: .8 }, { k: "text", x: 350, y: 215, t: 1, at: 5 }, { k: "text", x: 350, y: 265, t: 2, at: 7.5 }, { k: "say", x: 530, y: 85, t: 3, at: 10 }] },
      { t: "SNMP: the questions", say: "SNMP means Simple Network Management Protocol. The PC that asks is called the manager. The small program in the router that answers is called the agent. The manager asks: what is your name? The agent answers: R1.", w: ["What is your name?", "R1", "Manager", "Agent"],
        draw: [{ k: "pc", x: 110, y: 200, t: "PC0", at: .2 }, { k: "router", x: 530, y: 200, t: "Router0", at: .4 }, { k: "text", x: 110, y: 305, t: 2, at: 4.5 }, { k: "text", x: 530, y: 280, t: 3, at: 7.5 }, { k: "say", x: 150, y: 90, t: 0, at: 10 }, { k: "go", icon: "letter", x: 205, y: 180, x2: 430, y2: 180, at: 10.5 }, { k: "say", x: 530, y: 100, t: 1, at: 13 }, { k: "go", icon: "letter", x: 430, y: 225, x2: 205, y2: 225, at: 13.3 }] },
      { t: "Every question has a number", say: "The form of SNMP is called MIB. It is a big tree of questions. Every question has a long number, the OID. You do not learn these numbers. You click on the name in the tree, and the tool writes the number for you.", w: ["The MIB tree", "sysName: the name", "sysDescr: the software", "ifTable: the ports"],
        draw: [{ k: "text", x: 320, y: 60, t: 0, at: 1 }, { k: "row", x: 130, y: 125, t: 1, at: 3 }, { k: "row", x: 130, y: 195, t: 2, at: 4 }, { k: "row", x: 130, y: 265, t: 3, at: 5 }, { k: "text", x: 320, y: 345, t: ".1.3.6.1.2.1.1.5.0", at: 8 }] },
      { t: "The secret word", say: "Not everybody may ask. The manager must know a word, called the community. One word is only for reading. Another word is also for changing. If the word is wrong, the router stays silent.", w: ["Read only: ro", "Read and change: rw", "Wrong word: no answer"],
        draw: [{ k: "router", x: 320, y: 85, t: "Router0", at: .3 }, { k: "row", x: 170, y: 180, t: 0, at: 5 }, { k: "row", x: 170, y: 250, t: 1, at: 7.5 }, { k: "row", x: 170, y: 320, no: true, t: 2, at: 10 }] },
      { t: "Our plan", say: "We give the router two words, ask it questions from PC0, change its name from far away, and then look inside a message to see how safe the word is.", w: ["Set two words", "Ask for name and ports", "Change the name", "Look for the word in a message"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 18", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 18.", "Choose File, Save As and give it a new name."], why: "PC0 will ask the questions. Router0 will answer." },
      { t: "Give the router two words", img: "02-words", hi: [414, 458, 640, 171], show: FULL, do: ["Open the CLI of the router.", "Type the commands."], cmd: "enable\nconfigure terminal\nsnmp-server community labread ro\nsnmp-server community labwrite rw\nend\nwrite memory", why: "The first word can only read. The second word can also change things. They are practice words. In real work choose words that nobody can guess." },
      { t: "Open the MIB Browser", img: "03-desktop", hi: [815, 340, 98, 92], show: FULL, do: ["Click PC0, Desktop.", "Click MIB Browser."], why: "This is the tool that asks SNMP questions. Now PC0 is the manager." },
      { t: "Say whom you want to ask", img: "04-advanced", hi: [497, 208, 371, 130], show: FULL, do: ["Click Advanced.", "Address: 192.168.1.1.", "Read Community: labread. Write Community: labwrite.", "SNMP Version: v2. Click OK."], why: "The words must be the same as on the router, letter by letter. Port 161 is already filled in." },
      { t: "Ask for the name", img: "05-name", hi: [704, 272, 360, 55], show: FULL, do: ["Open the tree: MIB Tree, router_std MIBs, .iso, .org, .dod, .internet, .mgmt, .mib-2, .system.", "Click .sysName.", "Choose Get and click GO."], why: "The answer is R1. You did not log in to the router. You only asked.",
        flow: [["PC0", "Switch0", "SNMP", "What is your name? My word is labread.", "req", ["PC0", "Router0", N], [P, R1, 128, IP, IR]], ["Switch0", "Router0", "SNMP", "The word is right.", "req", ["PC0", "Router0", N], [P, R1, 128, IP, IR]], ["Router0", "Switch0", "SNMP", "My name is R1.", "rep", ["Router0", "PC0", A], [R1, P, 255, IR, IP]], ["Switch0", "PC0", "SNMP", "The answer goes into the table.", "rep", ["Router0", "PC0", A], [R1, P, 255, IR, IP]]] },
      { t: "Ask what it is", img: "06-about", hi: [704, 272, 360, 55], show: FULL, do: ["Click .sysDescr in the same list.", "Choose Get and click GO."], why: "The router tells its software and model. With this question a company can find all devices with old software in a few minutes." },
      { t: "Ask for all ports at once", img: "07-ports", hi: [704, 226, 360, 208], show: FULL, do: ["Open .interfaces and click .ifTable.", "Choose Get Bulk and click GO.", "Scroll down in the table."], why: "Get asks one question. Get Bulk asks for a whole list in one go. Here you see the number and the name of every port." },
      { t: "Change the name from the PC", img: "08-set", hi: [518, 264, 330, 80], show: FULL, do: ["Click .sysName again and choose Set. A small window opens.", "Data Type: OctetString.", "Value: Lab-Router. Click OK.", "Click GO."], why: "Set does not ask, it changes. So it needs the second word, labwrite. OctetString simply means text.",
        flow: [["PC0", "Switch0", "SNMP", "Your new name is Lab-Router.", "req", ["PC0", "Router0", "Lab-Router"], [P, R1, 128, IP, IR]], ["Switch0", "Router0", "SNMP", "The word for changing is right.", "req", ["PC0", "Router0", "Lab-Router"], [P, R1, 128, IP, IR]], ["Router0", "Switch0", "SNMP", "Done.", "rep", ["Router0", "PC0", "Lab-Router"], [R1, P, 255, IR, IP]], ["Switch0", "PC0", "SNMP", "The name is changed.", "rep", ["Router0", "PC0", "Lab-Router"], [R1, P, 255, IR, IP]]] },
      { t: "See it on the router, then change it back", img: "09-new-name", hi: [414, 599, 220, 34], show: FULL, do: ["Open the CLI of the router and press Enter.", "Look at the start of the line.", "Type the commands to get the old name back."], cmd: "configure terminal\nhostname R1\nend\nwrite memory", why: "The router now calls itself Lab-Router. Somebody with the second word can change your router from far away. So give it only to people who need it, or do not use it at all." },
      { t: "Try a wrong word", img: "10-wrong", hi: [597, 310, 297, 124], show: FULL, do: ["Click Advanced and type wrongword as Read Community.", "Ask for .sysName with Get.", "Wait some seconds.", "Then put labread back."], why: "The router does not say: wrong word. It says nothing, and the request times out. So a time out can mean a wrong word, a wrong address or a cable problem." },
      { t: "Get ready to look inside", img: "11-filter", hi: [726, 361, 60, 24], show: FULL, do: ["Go to Simulation, Edit Filters.", "Untick everything. In the Misc tab tick only SNMP.", "Ask for .sysName again.", "Click the envelope at PC0."], why: "Now Packet Tracer stops the message, and we can read it." },
      { t: "The word is not hidden", img: "12-word", hi: [434, 350, 452, 44], show: FULL, do: ["Open Outbound PDU Details.", "Scroll down to SNMP."], why: "Community: labread. Everybody who can catch this message can read the word. SNMP version 3 hides it. In real work use version 3, and let only the manager PC ask." }
    ],
    fix: [["SNMP request timed out", "Check the address and the Read Community in Advanced. Then try ping 192.168.1.1 from PC0."], ["Get works, but Set does not", "Check the Write Community. On the router it must end with rw, not ro."], ["Value for set dialog cannot be empty", "You clicked OK without a value. Write a value and choose the right data type."]],
    quiz: ["PC0 should also ask Switch0 for its name. What do you do?", "Give the switch an IP address on interface vlan 1, for example 192.168.1.2 with mask 255.255.255.0, and type no shutdown. Then type snmp-server community labread ro on the switch. In the MIB Browser write 192.168.1.2 as the address and ask for .sysName."],
    test: [
      { q: "What is SNMP used for?", o: ["To ask devices how they are and to manage them", "To send email", "To give IP addresses"], a: 0, w: "One manager can ask many devices." },
      { q: "What is the community?", o: ["A group of users", "A word that the manager must know", "The name of the router"], a: 1, w: "With a wrong word there is no answer." },
      { q: "Which operation changes something on the router?", o: ["Get", "Get Bulk", "Set"], a: 2, w: "Get and Get Bulk only read." },
      { q: "What does ro at the end of the command mean?", o: ["Read only", "Router online", "Remote office"], a: 0, w: "rw means read and write." },
      { q: "Why is SNMP version 3 better?", o: ["It needs no network", "It can encrypt, and it checks who is asking", "It works only at night"], a: 1, w: "In version 2 everybody on the way can read the word." }
    ],
    ask: [
      ["Which ports does SNMP use?", "UDP 161 for questions to the agent and UDP 162 for traps to the manager."],
      ["What is the difference between a MIB and an OID?", "The MIB is the list of all questions, built like a tree. The OID is the number of one point in this tree."],
      ["What is a trap?", "A message that the device sends by itself, without a question, for example when a port goes down. The manager does not need to wait for its next round."],
      ["What is the difference between SNMP v2c and v3?", "Version 2c uses only a community in plain text. Version 3 has users, checks who is asking, and can encrypt the message."],
      ["How do you make SNMP safer?", "Use version 3. Remove rw if you do not need it. Never use the words public and private. Allow only the address of the manager with an access list."]
    ],
    hi: {
      title: "SNMP से निगरानी", goal: "अपने PC से router से सवाल पूछें, और उसका CLI खोले बिना एक setting बदलें।",
      example: "एक नर्स एक ही फ़ॉर्म लेकर हर बिस्तर पर जाती है और बुख़ार लिखती है। SNMP यही काम router और switch के साथ करता है।", need: "Lab 18 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी के पास दो सौ router और switch हैं। क्या सब ठीक चल रहे हैं? आप हर सुबह दो सौ डिवाइस में login नहीं कर सकते। आपको एक ऐसी स्क्रीन चाहिए जो आपके लिए सबसे पूछ ले।", w: ["200 डिवाइस", "हर एक में login करें", "एक स्क्रीन सबसे पूछे"] },
        { t: "नर्स और फ़ॉर्म", say: "अस्पताल में एक नर्स एक ही फ़ॉर्म लेकर हर बिस्तर पर जाती है। पहला सवाल: बुख़ार कितना है? दूसरा सवाल: नींद अच्छी आई? हर मरीज़ जवाब देता है। शाम को डॉक्टर एक पन्ना पढ़कर जान लेते हैं कि किसे मदद चाहिए।", w: ["फ़ॉर्म", "1. बुख़ार कितना?", "2. नींद आई?", "37 डिग्री"] },
        { t: "SNMP: सवाल", say: "SNMP का मतलब है Simple Network Management Protocol। जो PC पूछता है, उसे manager कहते हैं। Router का जो छोटा प्रोग्राम जवाब देता है, उसे agent कहते हैं। Manager पूछता है: आपका नाम क्या है? Agent जवाब देता है: R1।", w: ["आपका नाम क्या है?", "R1", "Manager", "Agent"] },
        { t: "हर सवाल का एक नंबर है", say: "SNMP के फ़ॉर्म को MIB कहते हैं। यह सवालों का एक बड़ा पेड़ है। हर सवाल का एक लंबा नंबर होता है, जिसे OID कहते हैं। ये नंबर याद नहीं करने पड़ते। आप पेड़ में नाम पर क्लिक करते हैं, और नंबर अपने आप लिख जाता है।", w: ["MIB का पेड़", "sysName: नाम", "sysDescr: software", "ifTable: पोर्ट"] },
        { t: "गुप्त शब्द", say: "हर कोई नहीं पूछ सकता। Manager को एक शब्द मालूम होना चाहिए, जिसे community कहते हैं। एक शब्द सिर्फ़ पढ़ने के लिए है। दूसरा शब्द बदलने के लिए भी है। शब्द ग़लत हो, तो router चुप रहता है।", w: ["सिर्फ़ पढ़ना: ro", "पढ़ना और बदलना: rw", "ग़लत शब्द: जवाब नहीं"] },
        { t: "हमारी योजना", say: "हम router को दो शब्द देंगे, PC0 से सवाल पूछेंगे, दूर से उसका नाम बदलेंगे, और फिर एक संदेश के अंदर देखेंगे कि वह शब्द कितना सुरक्षित है।", w: ["दो शब्द सेट करें", "नाम और पोर्ट पूछें", "नाम बदलें", "संदेश में वह शब्द ढूँढें"] }
      ],
      steps: [
        { t: "Lab 18 का नेटवर्क खोलें", do: ["Lab 18 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "PC0 सवाल पूछेगा। Router0 जवाब देगा।" },
        { t: "Router को दो शब्द दें", do: ["Router का CLI खोलें।", "कमांड लिखें।"], why: "पहला शब्द सिर्फ़ पढ़ सकता है। दूसरा शब्द बदल भी सकता है। ये अभ्यास के शब्द हैं। असली काम में ऐसे शब्द चुनें जिनका कोई अंदाज़ा न लगा सके।" },
        { t: "MIB Browser खोलें", do: ["PC0, Desktop पर क्लिक करें।", "MIB Browser पर क्लिक करें।"], why: "यही tool SNMP के सवाल पूछता है। अब PC0 manager है।" },
        { t: "बताएँ कि किससे पूछना है", do: ["Advanced पर क्लिक करें।", "Address: 192.168.1.1।", "Read Community: labread। Write Community: labwrite।", "SNMP Version: v2। OK पर क्लिक करें।"], why: "शब्द बिल्कुल वही होने चाहिए जो router पर हैं, एक-एक अक्षर। Port 161 पहले से भरा है।" },
        { t: "नाम पूछें", do: ["पेड़ खोलें: MIB Tree, router_std MIBs, .iso, .org, .dod, .internet, .mgmt, .mib-2, .system।", ".sysName पर क्लिक करें।", "Get चुनें और GO पर क्लिक करें।"], why: "जवाब है R1। आपने router में login नहीं किया। सिर्फ़ पूछा।", say: ["आपका नाम क्या है? मेरा शब्द labread है।", "शब्द सही है।", "मेरा नाम R1 है।", "जवाब तालिका में आ जाता है।"] },
        { t: "पूछें कि यह क्या है", do: ["उसी सूची में .sysDescr पर क्लिक करें।", "Get चुनें और GO पर क्लिक करें।"], why: "Router अपना software और model बताता है। इस सवाल से कंपनी कुछ ही मिनट में पुराने software वाले सारे डिवाइस ढूँढ सकती है।" },
        { t: "सारे पोर्ट एक साथ पूछें", do: [".interfaces खोलें और .ifTable पर क्लिक करें।", "Get Bulk चुनें और GO पर क्लिक करें।", "तालिका में नीचे जाएँ।"], why: "Get एक सवाल पूछता है। Get Bulk एक बार में पूरी सूची माँगता है। यहाँ हर पोर्ट का नंबर और नाम दिखता है।" },
        { t: "PC से नाम बदलें", do: [".sysName पर फिर क्लिक करें और Set चुनें। एक छोटी विंडो खुलती है।", "Data Type: OctetString।", "Value: Lab-Router। OK पर क्लिक करें।", "GO पर क्लिक करें।"], why: "Set पूछता नहीं, बदलता है। इसलिए उसे दूसरा शब्द चाहिए, labwrite। OctetString का मतलब बस text है।", say: ["आपका नया नाम Lab-Router है।", "बदलने वाला शब्द सही है।", "हो गया।", "नाम बदल गया।"] },
        { t: "Router पर देखें, फिर वापस बदलें", do: ["Router का CLI खोलें और Enter दबाएँ।", "लाइन की शुरुआत देखें।", "पुराना नाम वापस लाने के लिए कमांड लिखें।"], why: "Router अब ख़ुद को Lab-Router कहता है। जिसके पास दूसरा शब्द है, वह दूर से आपका router बदल सकता है। इसलिए वह शब्द सिर्फ़ उन्हें दें जिन्हें ज़रूरत है, या उसे रखें ही नहीं।" },
        { t: "ग़लत शब्द आज़माएँ", do: ["Advanced पर क्लिक करें और Read Community में wrongword लिखें।", "Get से .sysName पूछें।", "कुछ सेकंड रुकें।", "फिर labread वापस लिखें।"], why: "Router यह नहीं कहता कि शब्द ग़लत है। वह चुप रहता है, और समय ख़त्म हो जाता है। यानी time out का मतलब ग़लत शब्द, ग़लत पता या केबल की दिक़्क़त हो सकता है।" },
        { t: "अंदर देखने की तैयारी", do: ["Simulation, Edit Filters पर जाएँ।", "सारे निशान हटाएँ। Misc टैब में सिर्फ़ SNMP पर निशान लगाएँ।", ".sysName फिर पूछें।", "PC0 के लिफ़ाफ़े पर क्लिक करें।"], why: "अब Packet Tracer संदेश को रोक लेता है, और हम उसे पढ़ सकते हैं।" },
        { t: "शब्द छिपा हुआ नहीं है", do: ["Outbound PDU Details खोलें।", "नीचे SNMP तक जाएँ।"], why: "Community: labread। जो भी यह संदेश पकड़ ले, वह शब्द पढ़ सकता है। SNMP version 3 उसे छिपा देता है। असली काम में version 3 इस्तेमाल करें, और सिर्फ़ manager PC को पूछने दें।" }
      ],
      fix: [["SNMP request timed out", "Advanced में पता और Read Community देखें। फिर PC0 से ping 192.168.1.1 करके देखें।"], ["Get चलता है, पर Set नहीं", "Write Community देखें। Router पर उसके अंत में rw होना चाहिए, ro नहीं।"], ["Value for set dialog cannot be empty", "आपने value लिखे बिना OK दबाया। Value लिखें और सही data type चुनें।"]],
      quiz: ["PC0 को Switch0 से भी उसका नाम पूछना है। क्या करेंगे?", "Switch को interface vlan 1 पर IP पता दें, जैसे 192.168.1.2, mask 255.255.255.0, और no shutdown लिखें। फिर switch पर snmp-server community labread ro लिखें। MIB Browser में पता 192.168.1.2 लिखें और .sysName पूछें।"],
      test: [
        { q: "SNMP किस काम आता है?", o: ["डिवाइस का हाल पूछने और उन्हें सँभालने के", "Email भेजने के", "IP पता देने के"], w: "एक manager कई डिवाइस से पूछ सकता है।" },
        { q: "Community क्या है?", o: ["लोगों का समूह", "एक शब्द जो manager को मालूम होना चाहिए", "Router का नाम"], w: "शब्द ग़लत हो, तो जवाब नहीं आता।" },
        { q: "कौन-सा operation router पर कुछ बदलता है?", o: ["Get", "Get Bulk", "Set"], w: "Get और Get Bulk सिर्फ़ पढ़ते हैं।" },
        { q: "कमांड के अंत में ro का क्या मतलब है?", o: ["Read only, यानी सिर्फ़ पढ़ना", "Router online", "Remote office"], w: "rw का मतलब है पढ़ना और लिखना।" },
        { q: "SNMP version 3 बेहतर क्यों है?", o: ["उसे नेटवर्क नहीं चाहिए", "वह encrypt कर सकता है और जाँचता है कि कौन पूछ रहा है", "वह सिर्फ़ रात में चलता है"], w: "Version 2 में रास्ते का हर कोई वह शब्द पढ़ सकता है।" }
      ],
      ask: [
        ["SNMP कौन-से पोर्ट इस्तेमाल करता है?", "Agent से सवाल के लिए UDP 161 और manager को trap भेजने के लिए UDP 162।"],
        ["MIB और OID में क्या फ़र्क़ है?", "MIB सारे सवालों की सूची है, पेड़ की तरह बनी हुई। OID उस पेड़ की एक जगह का नंबर है।"],
        ["Trap क्या है?", "वह संदेश जो डिवाइस बिना पूछे ख़ुद भेजता है, जैसे जब कोई पोर्ट बंद हो जाए। Manager को अगली बारी तक रुकना नहीं पड़ता।"],
        ["SNMP v2c और v3 में क्या फ़र्क़ है?", "Version 2c में सिर्फ़ community होती है, वह भी साफ़ text में। Version 3 में user होते हैं, वह जाँचता है कि कौन पूछ रहा है, और संदेश encrypt कर सकता है।"],
        ["SNMP को ज़्यादा सुरक्षित कैसे बनाएँ?", "Version 3 इस्तेमाल करें। ज़रूरत न हो तो rw हटा दें। public और private शब्द कभी न रखें। Access list से सिर्फ़ manager के पते को अनुमति दें।"]
      ]
    },
    bn: {
      title: "SNMP দিয়ে নজরদারি", goal: "নিজের PC থেকে router-কে প্রশ্ন করুন, আর তার CLI না খুলেই একটি setting বদলান।",
      example: "একজন নার্স একই ফর্ম নিয়ে প্রতিটি বিছানায় যান আর জ্বর লিখে রাখেন। SNMP ঠিক এই কাজ router আর switch-এর সঙ্গে করে।", need: "Lab 18-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানির দুইশো router আর switch আছে। সবগুলো কি ভালো আছে? প্রতিদিন সকালে দুইশো ডিভাইসে login করা যায় না। এমন একটি স্ক্রিন চাই, যা আপনার হয়ে সবাইকে জিজ্ঞেস করবে।", w: ["200 ডিভাইস", "প্রতিটিতে login করুন", "এক স্ক্রিন সবাইকে জিজ্ঞেস করে"] },
        { t: "নার্স আর ফর্ম", say: "হাসপাতালে একজন নার্স একই ফর্ম নিয়ে প্রতিটি বিছানায় যান। প্রথম প্রশ্ন: জ্বর কত? দ্বিতীয় প্রশ্ন: ঘুম ভালো হয়েছে? প্রত্যেক রোগী উত্তর দেন। সন্ধ্যায় ডাক্তার একটি পাতা পড়েই বোঝেন কার সাহায্য দরকার।", w: ["ফর্ম", "1. জ্বর কত?", "2. ঘুম হয়েছে?", "37 ডিগ্রি"] },
        { t: "SNMP: প্রশ্ন", say: "SNMP মানে Simple Network Management Protocol। যে PC প্রশ্ন করে, তাকে বলে manager। Router-এর যে ছোট প্রোগ্রাম উত্তর দেয়, তাকে বলে agent। Manager জিজ্ঞেস করে: আপনার নাম কী? Agent উত্তর দেয়: R1।", w: ["আপনার নাম কী?", "R1", "Manager", "Agent"] },
        { t: "প্রতিটি প্রশ্নের একটি নম্বর আছে", say: "SNMP-র ফর্মকে বলে MIB। এটি প্রশ্নের বড় একটি গাছ। প্রতিটি প্রশ্নের লম্বা একটি নম্বর আছে, তাকে বলে OID। এই নম্বর মুখস্থ করতে হয় না। আপনি গাছে নামের ওপর ক্লিক করেন, আর নম্বরটি নিজে থেকেই লেখা হয়ে যায়।", w: ["MIB গাছ", "sysName: নাম", "sysDescr: software", "ifTable: পোর্ট"] },
        { t: "গোপন শব্দ", say: "সবাই প্রশ্ন করতে পারে না। Manager-কে একটি শব্দ জানতে হয়, তাকে বলে community। একটি শব্দ শুধু পড়ার জন্য। আরেকটি শব্দ বদলানোর জন্যও। শব্দ ভুল হলে router চুপ করে থাকে।", w: ["শুধু পড়া: ro", "পড়া আর বদলানো: rw", "ভুল শব্দ: উত্তর নেই"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা router-কে দুটি শব্দ দেব, PC0 থেকে প্রশ্ন করব, দূর থেকে তার নাম বদলাব, তারপর একটি বার্তার ভেতরে দেখব শব্দটি কতটা নিরাপদ।", w: ["দুটি শব্দ সেট করুন", "নাম আর পোর্ট জিজ্ঞেস করুন", "নাম বদলান", "বার্তায় শব্দটি খুঁজুন"] }
      ],
      steps: [
        { t: "Lab 18-এর নেটওয়ার্ক খুলুন", do: ["Lab 18-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "PC0 প্রশ্ন করবে। Router0 উত্তর দেবে।" },
        { t: "Router-কে দুটি শব্দ দিন", do: ["Router-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "প্রথম শব্দ শুধু পড়তে পারে। দ্বিতীয় শব্দ বদলাতেও পারে। এগুলো অনুশীলনের শব্দ। আসল কাজে এমন শব্দ বাছুন যা কেউ আন্দাজ করতে পারবে না।" },
        { t: "MIB Browser খুলুন", do: ["PC0, Desktop-এ ক্লিক করুন।", "MIB Browser-এ ক্লিক করুন।"], why: "এই tool-ই SNMP প্রশ্ন করে। এখন PC0 হলো manager।" },
        { t: "কাকে জিজ্ঞেস করবেন তা বলুন", do: ["Advanced-এ ক্লিক করুন।", "Address: 192.168.1.1।", "Read Community: labread। Write Community: labwrite।", "SNMP Version: v2। OK-তে ক্লিক করুন।"], why: "শব্দগুলো router-এর শব্দের সঙ্গে অক্ষরে অক্ষরে মিলতে হবে। Port 161 আগে থেকেই লেখা আছে।" },
        { t: "নাম জিজ্ঞেস করুন", do: ["গাছটি খুলুন: MIB Tree, router_std MIBs, .iso, .org, .dod, .internet, .mgmt, .mib-2, .system।", ".sysName-এ ক্লিক করুন।", "Get বেছে GO-তে ক্লিক করুন।"], why: "উত্তর হলো R1। আপনি router-এ login করেননি। শুধু জিজ্ঞেস করেছেন।", say: ["আপনার নাম কী? আমার শব্দ labread।", "শব্দ ঠিক আছে।", "আমার নাম R1।", "উত্তর টেবিলে চলে আসে।"] },
        { t: "জিজ্ঞেস করুন এটি কী", do: ["একই তালিকায় .sysDescr-এ ক্লিক করুন।", "Get বেছে GO-তে ক্লিক করুন।"], why: "Router তার software আর model বলে দেয়। এই প্রশ্ন দিয়ে কোম্পানি কয়েক মিনিটেই পুরোনো software-এর সব ডিভাইস খুঁজে পেতে পারে।" },
        { t: "সব পোর্ট একসঙ্গে জিজ্ঞেস করুন", do: [".interfaces খুলে .ifTable-এ ক্লিক করুন।", "Get Bulk বেছে GO-তে ক্লিক করুন।", "টেবিলে নিচে নামুন।"], why: "Get একটি প্রশ্ন করে। Get Bulk একবারে পুরো তালিকা চায়। এখানে প্রতিটি পোর্টের নম্বর আর নাম দেখা যায়।" },
        { t: "PC থেকে নাম বদলান", do: ["আবার .sysName-এ ক্লিক করে Set বাছুন। ছোট একটি উইন্ডো খোলে।", "Data Type: OctetString।", "Value: Lab-Router। OK-তে ক্লিক করুন।", "GO-তে ক্লিক করুন।"], why: "Set প্রশ্ন করে না, বদলায়। তাই তার দ্বিতীয় শব্দ লাগে, labwrite। OctetString মানে শুধুই লেখা।", say: ["আপনার নতুন নাম Lab-Router।", "বদলানোর শব্দ ঠিক আছে।", "হয়ে গেছে।", "নাম বদলে গেছে।"] },
        { t: "Router-এ দেখুন, তারপর ফিরিয়ে আনুন", do: ["Router-এর CLI খুলে Enter চাপুন।", "লাইনের শুরুটা দেখুন।", "পুরোনো নাম ফিরিয়ে আনতে কমান্ডগুলো লিখুন।"], why: "Router এখন নিজেকে Lab-Router বলে। যার কাছে দ্বিতীয় শব্দটি আছে, সে দূর থেকে আপনার router বদলাতে পারে। তাই শব্দটি শুধু তাদের দিন যাদের দরকার, অথবা একেবারেই রাখবেন না।" },
        { t: "ভুল শব্দ দিয়ে দেখুন", do: ["Advanced-এ ক্লিক করে Read Community-তে wrongword লিখুন।", "Get দিয়ে .sysName জিজ্ঞেস করুন।", "কয়েক সেকেন্ড অপেক্ষা করুন।", "তারপর labread ফিরিয়ে লিখুন।"], why: "Router বলে না যে শব্দ ভুল। সে চুপ থাকে, আর সময় শেষ হয়ে যায়। তাই time out মানে ভুল শব্দ, ভুল ঠিকানা বা কেবলের সমস্যা হতে পারে।" },
        { t: "ভেতরে দেখার প্রস্তুতি", do: ["Simulation, Edit Filters-এ যান।", "সব টিক তুলে দিন। Misc ট্যাবে শুধু SNMP-তে টিক দিন।", "আবার .sysName জিজ্ঞেস করুন।", "PC0-র খামে ক্লিক করুন।"], why: "এখন Packet Tracer বার্তাটি থামিয়ে রাখে, আর আমরা তা পড়তে পারি।" },
        { t: "শব্দটি লুকানো নয়", do: ["Outbound PDU Details খুলুন।", "নিচে SNMP পর্যন্ত নামুন।"], why: "Community: labread। যে এই বার্তা ধরতে পারবে, সে শব্দটি পড়তে পারবে। SNMP version 3 তা লুকিয়ে রাখে। আসল কাজে version 3 ব্যবহার করুন, আর শুধু manager PC-কে প্রশ্ন করতে দিন।" }
      ],
      fix: [["SNMP request timed out", "Advanced-এ ঠিকানা আর Read Community দেখুন। তারপর PC0 থেকে ping 192.168.1.1 করে দেখুন।"], ["Get কাজ করে, কিন্তু Set করে না", "Write Community দেখুন। Router-এ তার শেষে rw থাকতে হবে, ro নয়।"], ["Value for set dialog cannot be empty", "আপনি value না লিখে OK চেপেছেন। Value লিখুন আর সঠিক data type বাছুন।"]],
      quiz: ["PC0-কে Switch0-র নামও জিজ্ঞেস করতে হবে। কী করবেন?", "Switch-এর interface vlan 1-এ একটি IP ঠিকানা দিন, যেমন 192.168.1.2, mask 255.255.255.0, আর no shutdown লিখুন। তারপর switch-এ snmp-server community labread ro লিখুন। MIB Browser-এ ঠিকানা 192.168.1.2 লিখে .sysName জিজ্ঞেস করুন।"],
      test: [
        { q: "SNMP কী কাজে লাগে?", o: ["ডিভাইসের অবস্থা জানতে আর সেগুলো সামলাতে", "Email পাঠাতে", "IP ঠিকানা দিতে"], w: "একটি manager অনেক ডিভাইসকে জিজ্ঞেস করতে পারে।" },
        { q: "Community কী?", o: ["একদল মানুষ", "একটি শব্দ যা manager-কে জানতে হয়", "Router-এর নাম"], w: "শব্দ ভুল হলে উত্তর আসে না।" },
        { q: "কোন operation router-এ কিছু বদলায়?", o: ["Get", "Get Bulk", "Set"], w: "Get আর Get Bulk শুধু পড়ে।" },
        { q: "কমান্ডের শেষে ro মানে কী?", o: ["Read only, মানে শুধু পড়া", "Router online", "Remote office"], w: "rw মানে পড়া আর লেখা।" },
        { q: "SNMP version 3 কেন ভালো?", o: ["তার নেটওয়ার্ক লাগে না", "সে encrypt করতে পারে আর দেখে নেয় কে প্রশ্ন করছে", "সে শুধু রাতে কাজ করে"], w: "Version 2-এ পথের যে কেউ শব্দটি পড়তে পারে।" }
      ],
      ask: [
        ["SNMP কোন পোর্ট ব্যবহার করে?", "Agent-কে প্রশ্ন করতে UDP 161, আর manager-কে trap পাঠাতে UDP 162।"],
        ["MIB আর OID-র পার্থক্য কী?", "MIB হলো সব প্রশ্নের তালিকা, গাছের মতো সাজানো। OID হলো সেই গাছের একটি জায়গার নম্বর।"],
        ["Trap কী?", "যে বার্তা ডিভাইস প্রশ্ন ছাড়াই নিজে পাঠায়, যেমন কোনো পোর্ট বন্ধ হলে। Manager-কে পরের পালার জন্য অপেক্ষা করতে হয় না।"],
        ["SNMP v2c আর v3-র পার্থক্য কী?", "Version 2c-তে শুধু community থাকে, তাও খোলা লেখায়। Version 3-এ user থাকে, সে দেখে নেয় কে প্রশ্ন করছে, আর বার্তা encrypt করতে পারে।"],
        ["SNMP-কে আরও নিরাপদ করবেন কীভাবে?", "Version 3 ব্যবহার করুন। দরকার না হলে rw তুলে দিন। public আর private শব্দ কখনও রাখবেন না। Access list দিয়ে শুধু manager-এর ঠিকানাকে অনুমতি দিন।"]
      ]
    }
  };
}
