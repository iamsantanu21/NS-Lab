{
  const N = ["Router0", "Switch0", "PC0", "PC1", "link"], R = [...N, "Router0.ip"], F = [...R, "PC0.ip", "PC1.ip"];
  const q = (k, t, m) => [["PC0", "Switch0", k, t, "req", ["PC0", "Router0", m]], ["Switch0", "Router0", k, t, "req", ["PC0", "Router0", m]]], a = (k, t, m) => [["Router0", "Switch0", k, t, "rep", ["Router0", "PC0", m]], ["Switch0", "PC0", k, t, "rep", ["Router0", "PC0", m]]];
  window.LAB = {
    title: "Router and switch hardening",
    goal: "Close all open doors of a router and a switch, and test that a stranger stays outside.",
    example: "A new house has many doors and windows. You lock those you do not need, and put good locks on the others.",
    need: "One 2811 router, one 2960 switch, two PCs",
    file: "58-hardening.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 350, y: 112, kind: "router", ip: "192.168.1.1", mac: "00E0.8F19.0301" }, Switch0: { x: 350, y: 186, kind: "switch" }, PC0: { x: 110, y: 170, ip: "192.168.1.10", mac: "000B.BEDC.AA2B" }, PC1: { x: 590, y: 170, ip: "192.168.1.20", mac: "0003.E4C2.4A06" } },
    links: [["Router0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "A router comes out of the box and works at once. That is nice, but nobody has locked it. Whoever controls the router controls the whole network: this person can read, change and switch off everything. So the router needs more protection than any PC.", w: ["Easy password", "Readable text", "Open sockets"],
        draw: [{ k: "row", x: 120, y: 110, t: 0, no: true, at: 3 }, { k: "row", x: 120, y: 200, t: 1, no: true, at: 6 }, { k: "row", x: 120, y: 290, t: 2, no: true, at: 9 }] },
      { t: "A new house", say: "You move into a new house. First you put a good lock on the front door. You close the windows that nobody uses. You do not write the code on the wall. And after some wrong tries the door stays shut for a while. Hardening means exactly this.", w: ["Good lock", "Unused windows closed", "Code not on the wall", "Pause after wrong tries"],
        draw: [{ k: "house", x: 510, y: 190, t: "", z: 1.2, at: .3 }, { k: "row", x: 40, y: 85, t: 0, at: 2.5 }, { k: "row", x: 40, y: 162, t: 1, at: 5 }, { k: "row", x: 40, y: 239, t: 2, at: 7.5 }, { k: "row", x: 40, y: 316, t: 3, at: 10 }] },
      { t: "Password and secret", say: "Cisco has two old friends that look the same. Enable password stands in the settings as plain text. Enable secret is turned into a long mix of characters. Nobody can read it back. So always use secret.", w: ["enable password abc", "enable secret 5 $1$mERr..."],
        draw: [{ k: "row", x: 90, y: 140, t: 0, no: true, at: 4 }, { k: "row", x: 90, y: 250, t: 1, at: 7 }] },
      { t: "Telnet or SSH?", say: "You manage a router over the network. Telnet sends everything as open text, like a postcard. Everybody on the way can read your password. SSH puts it into a locked box. So we close the Telnet door and open only SSH.", w: ["Telnet: a postcard", "SSH: a locked box"],
        draw: [{ k: "line", x: 130, y: 110, x2: 500, y2: 110, at: .3 }, { k: "pc", x: 90, y: 110, t: "PC0", at: .3 }, { k: "router", x: 545, y: 110, t: "Router", at: .3 }, { k: "go", icon: "letter", x: 150, y: 95, x2: 470, y2: 95, at: 3 }, { k: "text", x: 315, y: 160, t: 0, at: 3.5 },
          { k: "line", x: 130, y: 260, x2: 500, y2: 260, at: 8 }, { k: "pc", x: 90, y: 260, t: "PC0", at: 8 }, { k: "router", x: 545, y: 260, t: "Router", at: 8 }, { k: "go", icon: "box", x: 150, y: 245, x2: 470, y2: 245, at: 9 }, { k: "text", x: 315, y: 310, t: 1, at: 9.5 }] },
      { t: "Somebody tries and tries", say: "A program can try thousands of passwords in one minute. So the router counts. After three wrong tries within thirty seconds it says nothing at all for one minute. For you that is a short break. For the program it is the end.", w: ["Wrong", "Wrong", "Wrong", "60 seconds pause"],
        draw: [{ k: "row", x: 150, y: 85, t: 0, no: true, at: 5 }, { k: "row", x: 150, y: 162, t: 1, no: true, at: 6 }, { k: "row", x: 150, y: 239, t: 2, no: true, at: 7 }, { k: "row", x: 150, y: 316, t: 3, at: 9 }] },
      { t: "Our plan", say: "First we build a weak router and walk in without any trouble. Then we lock it step by step. At the end we attack it again and look at what happens. We do this only in our own practice network.", w: ["Weak router: we get in", "Lock everything", "Attack again: no", "Close the switch too"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "Place and connect", img: "01-cables", hi: [90, 176, 420, 316], show: N, cut: [["Router0", "Switch0"]], do: ["Place a 2811 router, a 2960 switch and two PCs.", "Router Fa0/0 to switch Gig0/1, PCs to Fa0/1 and Fa0/2."], why: "The marks at the router are red, because its ports are still off." },
      { t: "A weak router", img: "02-weak", hi: [418, 378, 650, 226], show: R, do: ["Open the router, CLI, and answer the first question with no.", "Give it a name, an address and a bad password."], cmd: "enable\nconf t\nhostname R1\nint fa0/0\nip address 192.168.1.1 255.255.255.0\nno shutdown\nexit\nenable password abc\nline vty 0 4\npassword abc\nlogin\nend", why: "The lines vty 0 4 are the doors for access over the network. Many real routers look just like this!" },
      { t: "The password is on the wall", img: "03-run", hi: [418, 486, 260, 24], show: R, do: ["Show the settings."], cmd: "show run", why: "enable password abc. Everybody who sees this screen or a saved copy knows the password." },
      { t: "The second one too", img: "04-lines", hi: [418, 486, 200, 62], show: R, do: ["Press the space bar until the end."], why: "The password of the network doors is readable as well." },
      { t: "Address of the PC", img: "05-pc0", hi: [416, 190, 654, 88], show: F, do: ["PC0: 192.168.1.10, gateway 192.168.1.1", "PC1: 192.168.1.20, the same gateway."], why: "Now we play the stranger who sits at PC0." },
      { t: "We walk in", img: "06-telnet", hi: [420, 152, 400, 156], show: F, do: ["Open the Command Prompt on PC0.", "Type the password abc two times. You do not see it while typing."], cmd: "telnet 192.168.1.1\nenable", why: "R1# means full control. It took ten seconds. And everything went over the cable as open text.",
        flow: [...q("TELNET", "Password: abc", "Password: abc"), ...a("TELNET", "Welcome, you may do anything.", "R1#")] },
      { t: "Strong passwords only", img: "07-secret", hi: [418, 488, 650, 144], show: F, do: ["Remove the old password and set a minimum length.", "Try the short one again, then a good one."], cmd: "conf t\nno enable password\nsecurity passwords min-length 8\nenable secret abc\nenable secret Lab58-Admin\nservice password-encryption\nusername asha secret Lab58-Asha", why: "The router refuses abc: too short. From now on every person has an own name. These passwords are only for practice, choose your own ones in real life." },
      { t: "Prepare SSH", img: "08-key", hi: [418, 448, 650, 174], show: F, do: ["Give a domain name and make the key.", "Answer the question with 1024."], cmd: "ip domain-name lab.local\ncrypto key generate rsa\n1024\nip ssh version 2", why: "SSH needs a key to lock its box. The name of the key is made from the router name and the domain name. On real devices take 2048 or more." },
      { t: "Lock the doors", img: "09-doors", hi: [418, 390, 650, 202], show: F, do: ["Lock the network doors and the console.", "Add the pause, a warning text, and switch off CDP."], cmd: "line vty 0 4\ntransport input ssh\nlogin local\nno password\nexec-timeout 5 0\nexit\nline con 0\nlogin local\nexec-timeout 5 0\nexit\nlogin block-for 60 attempts 3 within 30\nbanner motd #Only for office staff#\nno cdp run\nend\nwrite", why: "Only SSH, only with name and password. After five quiet minutes the door closes itself. CDP tells the neighbours everything about the router, so we stop it." },
      { t: "Nothing to read any more", img: "10-hidden", hi: [418, 398, 440, 144], show: F, do: ["Show the settings again."], cmd: "show run", why: "Instead of abc there is a long mix of characters. Nobody can turn it back into the password." },
      { t: "Check the doors", img: "11-check", hi: [418, 292, 440, 244], show: F, do: ["Go on to the end of the settings."], why: "You see no cdp run, the warning text, and transport input ssh. The router made the list sl_def_acl by itself, for the time of the pause." },
      { t: "Telnet no, SSH yes", img: "12-ssh", hi: [420, 380, 650, 276], show: F, do: ["Try Telnet on PC0 first, then SSH.", "The l is a small letter L."], cmd: "telnet 192.168.1.1\nssh -l asha 192.168.1.1\nenable\nshow ssh", why: "Telnet is closed at once. SSH asks for the password of asha, and the connection is encrypted with AES.",
        flow: [...q("TELNET", "May I come in?", "Hello"), ...a("TELNET", "This door is closed.", "Connection closed"), ...q("SSH", "I am asha. (locked)", "Encrypted"), ...a("SSH", "Welcome, asha. (locked)", "Encrypted")] },
      { t: "The stranger guesses", img: "13-refused", hi: [420, 434, 440, 240], show: F, do: ["Leave with exit.", "Connect again and type a wrong password three times.", "Then try once more."], cmd: "ssh -l asha 192.168.1.1", why: "Connection refused! Now even the right password would not help for one minute.",
        flow: [...q("SSH", "Password number 1, 2, 3?", "Encrypted"), ...a("SSH", "Enough. One minute pause.", "Connection refused")] },
      { t: "What the router noticed", img: "14-quiet", hi: [418, 374, 650, 236], show: F, do: ["Look at the router window."], cmd: "show login", why: "Quiet-Mode, still 29 seconds. The router also wrote down the address of the stranger: 192.168.1.10." },
      { t: "One minute later", img: "15-again", hi: [420, 532, 440, 146], show: F, do: ["Wait one minute and log in with the right password."], cmd: "ssh -l asha 192.168.1.1", why: "Asha gets in again. The warning text appears too." },
      { t: "Close the free sockets", img: "16-switch", hi: [418, 222, 610, 384], show: F, do: ["Open the switch, CLI.", "Put all free ports into an empty VLAN and switch them off."], cmd: "enable\nconf t\nhostname S1\nenable secret Lab58-Admin\nvlan 999\nname UNUSED\nexit\nint range fa0/3-24\nswitchport mode access\nswitchport access vlan 999\nshutdown\nint gi0/2\nshutdown\nend\nshow int status\nwrite", why: "Fa0/3 to Fa0/24 and Gig0/2 are disabled. A stranger with a cable finds no open socket. Only the three ports that we need are connected." },
      { t: "The finished network", img: "17-network", hi: [90, 176, 420, 316], show: F, do: ["Save the file with Ctrl+S."], why: "It looks the same as before, but now it is locked. Security is often invisible." }
    ],
    fix: [["You have locked yourself out", "Wait one minute, then use the right name. On the console log in as asha too."], ["crypto key generate rsa gives an error", "First you need hostname and ip domain-name. The name Router is not allowed."], ["SSH says that the connection is closed", "Look at transport input ssh and login local, and check that the user exists."], ["The router refuses my password", "It is shorter than eight characters. Take a longer one."]],
    quiz: ["The router is locked very well. But it stands on a table in the entrance hall. What is wrong?", "Whoever can touch the router can restart it and set a new password. Devices belong in a locked room or a locked cabinet."],
    test: [
      { q: "Which command hides the admin password well?", o: ["enable password", "enable secret", "show run"], a: 1, w: "secret stores only a mix of characters." },
      { q: "What is wrong with Telnet?", o: ["It is too slow", "It needs a key", "It sends everything as open text"], a: 2, w: "SSH encrypts everything." },
      { q: "What does login block-for do?", o: ["It makes a pause after wrong tries", "It blocks a cable", "It deletes the user"], a: 0, w: "After three wrong tries the router is quiet for one minute." },
      { q: "What do we do with free switch ports?", o: ["Nothing", "Switch them off", "Give them a password"], a: 1, w: "And we put them into an empty VLAN." },
      { q: "Why no cdp run?", o: ["CDP tells the neighbours too much", "CDP is too expensive", "SSH needs it"], a: 0, w: "Name, model and version help an attacker." }
    ],
    ask: [
      ["What is the difference between type 5, 7, 8 and 9 passwords?", "Type 7 can be turned back in seconds. Type 5 is MD5 and old. Type 8 is SHA-256 and type 9 is scrypt, both are good today."],
      ["What does service password-encryption really do?", "It only changes plain passwords into type 7. This helps against a look over the shoulder, not against a real attacker."],
      ["Why do we set exec-timeout?", "An open session at an empty desk is an open door. After the time the router closes it."],
      ["What is out-of-band management?", "You manage the devices over a separate network or line, away from the normal traffic."],
      ["Which services should be switched off?", "All that nobody needs, for example the HTTP server, finger, small servers, and CDP towards strangers."],
      ["What is AAA good for here?", "Names and rights stand on a central server such as TACACS+. Then you do not have to change a user on every router."]
    ],
    hi: {
      title: "Router और switch को मज़बूत बनाना", goal: "Router और switch के सब खुले दरवाज़े बंद करें, और जाँचें कि अजनबी बाहर रहता है।",
      example: "नए घर में कई दरवाज़े और खिड़कियाँ होती हैं। जो नहीं चाहिए उन्हें बंद करते हैं, और बाक़ी पर अच्छे ताले लगाते हैं।", need: "एक 2811 router, एक 2960 switch, दो PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Router डिब्बे से निकलते ही चलने लगता है। अच्छी बात है, पर उस पर किसी ने ताला नहीं लगाया। जिसके हाथ में router है, उसके हाथ में पूरा नेटवर्क है। वह सब कुछ पढ़ सकता है, बदल सकता है और बंद कर सकता है। इसलिए router को किसी भी PC से ज़्यादा सुरक्षा चाहिए।", w: ["आसान पासवर्ड", "पढ़ने लायक़ text", "खुले सॉकेट"] },
        { t: "एक नया घर", say: "आप नए घर में आते हैं। पहले मुख्य दरवाज़े पर अच्छा ताला लगाते हैं। जो खिड़कियाँ काम की नहीं, उन्हें बंद करते हैं। कोड दीवार पर नहीं लिखते। और कुछ ग़लत कोशिशों के बाद दरवाज़ा थोड़ी देर बंद रहता है। Hardening का मतलब ठीक यही है।", w: ["अच्छा ताला", "बेकार खिड़कियाँ बंद", "कोड दीवार पर नहीं", "ग़लती के बाद रुकना"] },
        { t: "Password और secret", say: "Cisco में दो पुराने दोस्त हैं जो एक जैसे दिखते हैं। enable password सेटिंग में साफ़ text बनकर रहता है। enable secret अक्षरों के लंबे मिश्रण में बदल जाता है। उसे कोई वापस नहीं पढ़ सकता। इसलिए हमेशा secret लें।", w: ["enable password abc", "enable secret 5 $1$mERr..."] },
        { t: "Telnet या SSH?", say: "आप router को नेटवर्क से चलाते हैं। Telnet सब कुछ खुले text में भेजता है, जैसे postcard। रास्ते में कोई भी आपका पासवर्ड पढ़ सकता है। SSH उसे ताले वाले डिब्बे में रखता है। इसलिए हम Telnet का दरवाज़ा बंद करते हैं और सिर्फ़ SSH खोलते हैं।", w: ["Telnet: postcard", "SSH: ताले वाला डिब्बा"] },
        { t: "कोई बार-बार कोशिश करता है", say: "एक program एक मिनट में हज़ारों पासवर्ड आज़मा सकता है। इसलिए router गिनता है। तीस सेकंड में तीन ग़लत कोशिशों के बाद वह एक मिनट तक कुछ नहीं बोलता। आपके लिए यह छोटा-सा रुकना है। उस program के लिए यह अंत है।", w: ["ग़लत", "ग़लत", "ग़लत", "60 सेकंड रुकना"] },
        { t: "हमारी योजना", say: "पहले हम एक कमज़ोर router बनाते हैं और आराम से अंदर घुस जाते हैं। फिर उसे एक-एक क़दम बंद करते हैं। आख़िर में फिर हमला करके देखते हैं कि क्या होता है। यह हम सिर्फ़ अपने अभ्यास नेटवर्क में करते हैं।", w: ["कमज़ोर router: हम अंदर", "सब बंद करें", "फिर हमला: नहीं", "Switch भी बंद करें"] }
      ],
      steps: [
        { t: "रखें और जोड़ें", do: ["एक 2811 router, एक 2960 switch और दो PC रखें।", "Router Fa0/0 को switch Gig0/1 से, PC को Fa0/1 और Fa0/2 से जोड़ें।"], why: "Router पर निशान लाल हैं, क्योंकि उसके पोर्ट अभी बंद हैं।" },
        { t: "एक कमज़ोर router", do: ["Router खोलें, CLI, और पहले सवाल का जवाब no दें।", "उसे नाम, पता और एक ख़राब पासवर्ड दें।"], why: "line vty 0 4 नेटवर्क से आने के दरवाज़े हैं। कई असली router ठीक ऐसे ही दिखते हैं!" },
        { t: "पासवर्ड दीवार पर लिखा है", do: ["सेटिंग दिखाएँ।"], why: "enable password abc। जो भी यह स्क्रीन या इसकी सेव की हुई कॉपी देखे, उसे पासवर्ड पता है।" },
        { t: "दूसरा भी", do: ["आख़िर तक space bar दबाएँ।"], why: "नेटवर्क वाले दरवाज़ों का पासवर्ड भी पढ़ा जा सकता है।" },
        { t: "PC का पता", do: ["PC0: 192.168.1.10, gateway 192.168.1.1", "PC1: 192.168.1.20, वही gateway।"], why: "अब हम उस अजनबी की भूमिका निभाते हैं जो PC0 पर बैठा है।" },
        { t: "हम अंदर घुस जाते हैं", do: ["PC0 पर Command Prompt खोलें।", "पासवर्ड abc दो बार लिखें। लिखते समय वह दिखता नहीं।"], why: "R1# का मतलब पूरा नियंत्रण। इसमें दस सेकंड लगे। और सब कुछ केबल पर खुले text में गया।", say: ["Password: abc", "Password: abc", "स्वागत है, कुछ भी कीजिए।", "स्वागत है, कुछ भी कीजिए।"] },
        { t: "सिर्फ़ मज़बूत पासवर्ड", do: ["पुराना पासवर्ड हटाएँ और कम से कम लंबाई तय करें।", "छोटा वाला फिर आज़माएँ, फिर अच्छा वाला।"], why: "Router abc को मना कर देता है: बहुत छोटा। अब से हर व्यक्ति का अपना नाम है। ये पासवर्ड सिर्फ़ अभ्यास के लिए हैं, असल में अपने चुनें।" },
        { t: "SSH तैयार करें", do: ["Domain name दें और key बनाएँ।", "सवाल का जवाब 1024 दें।"], why: "SSH को डिब्बा बंद करने के लिए key चाहिए। Key का नाम router के नाम और domain name से बनता है। असली डिवाइस पर 2048 या ज़्यादा लें।" },
        { t: "दरवाज़े बंद करें", do: ["नेटवर्क वाले दरवाज़े और console बंद करें।", "रुकने का नियम और चेतावनी जोड़ें, और CDP बंद करें।"], why: "सिर्फ़ SSH, सिर्फ़ नाम और पासवर्ड से। पाँच मिनट चुप रहने पर दरवाज़ा ख़ुद बंद हो जाता है। CDP पड़ोसियों को router की हर बात बता देता है, इसलिए हम उसे रोकते हैं।" },
        { t: "अब पढ़ने को कुछ नहीं", do: ["सेटिंग फिर दिखाएँ।"], why: "abc की जगह अक्षरों का लंबा मिश्रण है। कोई उसे वापस पासवर्ड में नहीं बदल सकता।" },
        { t: "दरवाज़े जाँचें", do: ["सेटिंग के आख़िर तक जाएँ।"], why: "no cdp run, चेतावनी और transport input ssh दिखते हैं। sl_def_acl सूची router ने ख़ुद बनाई, रुकने वाले समय के लिए।" },
        { t: "Telnet नहीं, SSH हाँ", do: ["PC0 पर पहले Telnet, फिर SSH आज़माएँ।", "l छोटा अक्षर L है।"], why: "Telnet तुरंत बंद हो जाता है। SSH asha का पासवर्ड पूछता है, और connection AES से encrypt है।", say: ["क्या मैं अंदर आऊँ?", "क्या मैं अंदर आऊँ?", "यह दरवाज़ा बंद है।", "यह दरवाज़ा बंद है।", "मैं asha हूँ। (बंद डिब्बा)", "मैं asha हूँ। (बंद डिब्बा)", "स्वागत है, asha। (बंद डिब्बा)", "स्वागत है, asha। (बंद डिब्बा)"] },
        { t: "अजनबी अंदाज़ा लगाता है", do: ["exit से बाहर आएँ।", "फिर जुड़ें और तीन बार ग़लत पासवर्ड लिखें।", "फिर एक बार और कोशिश करें।"], why: "Connection refused! अब एक मिनट तक सही पासवर्ड भी काम नहीं आएगा।", say: ["पासवर्ड नंबर 1, 2, 3?", "पासवर्ड नंबर 1, 2, 3?", "बस। एक मिनट रुको।", "बस। एक मिनट रुको।"] },
        { t: "Router ने क्या देखा", do: ["Router की विंडो देखें।"], why: "Quiet-Mode, अभी 29 सेकंड बाक़ी। Router ने अजनबी का पता भी लिख लिया: 192.168.1.10।" },
        { t: "एक मिनट बाद", do: ["एक मिनट रुकें और सही पासवर्ड से लॉगिन करें।"], why: "Asha फिर अंदर आ जाती है। चेतावनी भी दिखती है।" },
        { t: "ख़ाली सॉकेट बंद करें", do: ["Switch खोलें, CLI।", "सब ख़ाली पोर्ट एक ख़ाली VLAN में डालें और बंद करें।"], why: "Fa0/3 से Fa0/24 और Gig0/2 disabled हैं। केबल लेकर आए अजनबी को कोई खुला सॉकेट नहीं मिलता। सिर्फ़ काम के तीन पोर्ट connected हैं।" },
        { t: "तैयार नेटवर्क", do: ["Ctrl+S से फ़ाइल सेव करें।"], why: "दिखता पहले जैसा ही है, पर अब ताला लगा है। सुरक्षा अक्सर दिखती नहीं।" }
      ],
      fix: [["आपने ख़ुद को बाहर बंद कर लिया", "एक मिनट रुकें, फिर सही नाम लें। Console पर भी asha से लॉगिन करें।"], ["crypto key generate rsa में error आता है", "पहले hostname और ip domain-name चाहिए। Router नाम नहीं चलता।"], ["SSH कहता है कि connection बंद है", "transport input ssh और login local देखें, और जाँचें कि user बना है।"], ["Router मेरा पासवर्ड नहीं लेता", "वह आठ अक्षर से छोटा है। लंबा लें।"]],
      quiz: ["Router पर बहुत अच्छे ताले हैं। पर वह दरवाज़े के पास हॉल में मेज़ पर रखा है। ग़लत क्या है?", "जो router को छू सकता है, वह उसे restart करके नया पासवर्ड लगा सकता है। डिवाइस ताले वाले कमरे या अलमारी में होने चाहिए।"],
      test: [
        { q: "कौन-सा command admin पासवर्ड को अच्छे से छिपाता है?", o: ["enable password", "enable secret", "show run"], w: "secret सिर्फ़ अक्षरों का मिश्रण रखता है।" },
        { q: "Telnet में क्या ग़लत है?", o: ["वह बहुत धीमा है", "उसे key चाहिए", "वह सब कुछ खुले text में भेजता है"], w: "SSH सब कुछ encrypt करता है।" },
        { q: "login block-for क्या करता है?", o: ["ग़लत कोशिशों के बाद रुकता है", "केबल रोकता है", "User मिटाता है"], w: "तीन ग़लत कोशिशों के बाद router एक मिनट चुप रहता है।" },
        { q: "Switch के ख़ाली पोर्ट का क्या करते हैं?", o: ["कुछ नहीं", "बंद कर देते हैं", "पासवर्ड देते हैं"], w: "और उन्हें ख़ाली VLAN में डालते हैं।" },
        { q: "no cdp run क्यों?", o: ["CDP पड़ोसियों को बहुत कुछ बता देता है", "CDP महँगा है", "SSH को वह चाहिए"], w: "नाम, model और version हमलावर की मदद करते हैं।" }
      ],
      ask: [
        ["Type 5, 7, 8 और 9 पासवर्ड में क्या फ़र्क़ है?", "Type 7 कुछ सेकंड में वापस खुल जाता है। Type 5 MD5 है और पुराना है। Type 8 SHA-256 और type 9 scrypt है, दोनों आज अच्छे हैं।"],
        ["service password-encryption असल में क्या करता है?", "वह साफ़ पासवर्ड को सिर्फ़ type 7 में बदलता है। यह कंधे के ऊपर से झाँकने वाले को रोकता है, असली हमलावर को नहीं।"],
        ["exec-timeout क्यों लगाते हैं?", "ख़ाली मेज़ पर खुला session खुला दरवाज़ा है। समय पूरा होने पर router उसे बंद कर देता है।"],
        ["Out-of-band management क्या है?", "डिवाइस को अलग नेटवर्क या लाइन से चलाना, सामान्य traffic से दूर।"],
        ["कौन-सी service बंद करनी चाहिए?", "जो किसी को नहीं चाहिए, जैसे HTTP server, finger, small servers, और अजनबियों की तरफ़ CDP।"],
        ["यहाँ AAA का क्या फ़ायदा है?", "नाम और अधिकार एक central server पर रहते हैं, जैसे TACACS+। तब हर router पर user नहीं बदलना पड़ता।"]
      ]
    },
    bn: {
      title: "Router আর switch শক্ত করা", goal: "Router আর switch-এর সব খোলা দরজা বন্ধ করুন, আর দেখুন অচেনা লোক বাইরেই থাকে।",
      example: "নতুন বাড়িতে অনেক দরজা-জানালা থাকে। যেগুলি লাগে না সেগুলি বন্ধ করেন, বাকিগুলিতে ভালো তালা লাগান।", need: "একটি 2811 router, একটি 2960 switch, দুটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "Router বাক্স থেকে বেরিয়েই কাজ করে। ভালো কথা, কিন্তু কেউ তাতে তালা দেয়নি। যার হাতে router, তার হাতে পুরো নেটওয়ার্ক। সে সব পড়তে, বদলাতে আর বন্ধ করতে পারে। তাই router-এর যে কোনো PC-র চেয়ে বেশি সুরক্ষা চাই।", w: ["সহজ পাসওয়ার্ড", "পড়া যায় এমন লেখা", "খোলা সকেট"] },
        { t: "একটি নতুন বাড়ি", say: "আপনি নতুন বাড়িতে এলেন। আগে সদর দরজায় ভালো তালা লাগান। যে জানালা কেউ ব্যবহার করে না, তা বন্ধ করেন। কোড দেয়ালে লেখেন না। আর কয়েকবার ভুল হলে দরজা কিছুক্ষণ বন্ধ থাকে। Hardening মানে ঠিক এটাই।", w: ["ভালো তালা", "বাড়তি জানালা বন্ধ", "কোড দেয়ালে নয়", "ভুলের পরে বিরতি"] },
        { t: "Password আর secret", say: "Cisco-র দুই পুরোনো বন্ধু দেখতে একই রকম। enable password সেটিং-এ পরিষ্কার লেখা হয়ে থাকে। enable secret অক্ষরের লম্বা মিশ্রণ হয়ে যায়। তা কেউ ফিরে পড়তে পারে না। তাই সবসময় secret নিন।", w: ["enable password abc", "enable secret 5 $1$mERr..."] },
        { t: "Telnet না SSH?", say: "আপনি নেটওয়ার্ক দিয়ে router চালান। Telnet সব কিছু খোলা লেখায় পাঠায়, যেমন postcard। পথে যে কেউ আপনার পাসওয়ার্ড পড়তে পারে। SSH তা তালা দেওয়া বাক্সে রাখে। তাই আমরা Telnet-এর দরজা বন্ধ করি আর শুধু SSH খুলি।", w: ["Telnet: postcard", "SSH: তালা দেওয়া বাক্স"] },
        { t: "কেউ বারবার চেষ্টা করে", say: "একটি program এক মিনিটে হাজার হাজার পাসওয়ার্ড চেষ্টা করতে পারে। তাই router গোনে। তিরিশ সেকেন্ডে তিনবার ভুল হলে সে এক মিনিট কিছুই বলে না। আপনার জন্য সেটি ছোট বিরতি। ওই program-এর জন্য শেষ।", w: ["ভুল", "ভুল", "ভুল", "60 সেকেন্ড বিরতি"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে আমরা একটি দুর্বল router বানাই আর অনায়াসে ঢুকে পড়ি। তারপর ধাপে ধাপে তালা দিই। শেষে আবার আক্রমণ করে দেখি কী হয়। এটি আমরা শুধু নিজেদের অভ্যাসের নেটওয়ার্কে করি।", w: ["দুর্বল router: আমরা ভেতরে", "সব বন্ধ করুন", "আবার আক্রমণ: না", "Switch-ও বন্ধ করুন"] }
      ],
      steps: [
        { t: "রাখুন আর জুড়ুন", do: ["একটি 2811 router, একটি 2960 switch আর দুটি PC রাখুন।", "Router Fa0/0 থেকে switch Gig0/1, PC দুটি Fa0/1 আর Fa0/2-এ জুড়ুন।"], why: "Router-এর চিহ্ন লাল, কারণ তার পোর্ট এখনও বন্ধ।" },
        { t: "একটি দুর্বল router", do: ["Router খুলুন, CLI, আর প্রথম প্রশ্নের উত্তর দিন no।", "তাকে নাম, ঠিকানা আর একটি খারাপ পাসওয়ার্ড দিন।"], why: "line vty 0 4 হলো নেটওয়ার্ক দিয়ে ঢোকার দরজা। অনেক আসল router ঠিক এমনই দেখতে!" },
        { t: "পাসওয়ার্ড দেয়ালে লেখা", do: ["সেটিং দেখান।"], why: "enable password abc। যে এই পর্দা বা এর সেভ করা কপি দেখে, সে পাসওয়ার্ড জানে।" },
        { t: "দ্বিতীয়টিও", do: ["শেষ পর্যন্ত space bar চাপুন।"], why: "নেটওয়ার্কের দরজার পাসওয়ার্ডও পড়া যায়।" },
        { t: "PC-র ঠিকানা", do: ["PC0: 192.168.1.10, gateway 192.168.1.1", "PC1: 192.168.1.20, একই gateway।"], why: "এবার আমরা PC0-তে বসা অচেনা লোকের ভূমিকা নিই।" },
        { t: "আমরা ঢুকে পড়ি", do: ["PC0-তে Command Prompt খুলুন।", "পাসওয়ার্ড abc দুবার লিখুন। লেখার সময় তা দেখা যায় না।"], why: "R1# মানে পুরো নিয়ন্ত্রণ। সময় লাগল দশ সেকেন্ড। আর সব কিছু কেবল দিয়ে খোলা লেখায় গেল।", say: ["Password: abc", "Password: abc", "স্বাগতম, যা খুশি করুন।", "স্বাগতম, যা খুশি করুন।"] },
        { t: "শুধু শক্ত পাসওয়ার্ড", do: ["পুরোনো পাসওয়ার্ড সরান আর সবচেয়ে কম দৈর্ঘ্য ঠিক করুন।", "ছোটটি আবার চেষ্টা করুন, তারপর একটি ভালো।"], why: "Router abc নেয় না: খুব ছোট। এখন থেকে প্রত্যেকের নিজের নাম আছে। এই পাসওয়ার্ডগুলি শুধু অভ্যাসের জন্য, আসলে নিজেরটি বাছুন।" },
        { t: "SSH তৈরি করুন", do: ["Domain name দিন আর key বানান।", "প্রশ্নের উত্তর দিন 1024।"], why: "বাক্সে তালা দিতে SSH-এর key লাগে। Key-র নাম তৈরি হয় router-এর নাম আর domain name থেকে। আসল ডিভাইসে 2048 বা বেশি নিন।" },
        { t: "দরজায় তালা দিন", do: ["নেটওয়ার্কের দরজা আর console-এ তালা দিন।", "বিরতির নিয়ম আর সতর্কবার্তা যোগ করুন, আর CDP বন্ধ করুন।"], why: "শুধু SSH, শুধু নাম আর পাসওয়ার্ড দিয়ে। পাঁচ মিনিট চুপ থাকলে দরজা নিজেই বন্ধ হয়। CDP প্রতিবেশীদের router-এর সব কথা বলে দেয়, তাই আমরা তা থামাই।" },
        { t: "আর পড়ার কিছু নেই", do: ["সেটিং আবার দেখান।"], why: "abc-র জায়গায় অক্ষরের লম্বা মিশ্রণ। কেউ তা ফিরিয়ে পাসওয়ার্ড বানাতে পারে না।" },
        { t: "দরজাগুলি পরীক্ষা করুন", do: ["সেটিং-এর শেষ পর্যন্ত যান।"], why: "দেখা যায় no cdp run, সতর্কবার্তা আর transport input ssh। sl_def_acl তালিকাটি router নিজেই বানিয়েছে, বিরতির সময়ের জন্য।" },
        { t: "Telnet না, SSH হ্যাঁ", do: ["PC0-তে আগে Telnet, তারপর SSH চেষ্টা করুন।", "l হলো ছোট অক্ষর L।"], why: "Telnet সঙ্গে সঙ্গে বন্ধ হয়। SSH asha-র পাসওয়ার্ড চায়, আর connection AES দিয়ে encrypt করা।", say: ["আমি কি ঢুকতে পারি?", "আমি কি ঢুকতে পারি?", "এই দরজা বন্ধ।", "এই দরজা বন্ধ।", "আমি asha। (তালা দেওয়া)", "আমি asha। (তালা দেওয়া)", "স্বাগতম, asha। (তালা দেওয়া)", "স্বাগতম, asha। (তালা দেওয়া)"] },
        { t: "অচেনা লোক আন্দাজ করে", do: ["exit দিয়ে বেরোন।", "আবার জুড়ে তিনবার ভুল পাসওয়ার্ড লিখুন।", "তারপর আরেকবার চেষ্টা করুন।"], why: "Connection refused! এখন এক মিনিট ঠিক পাসওয়ার্ডও কাজে আসবে না।", say: ["পাসওয়ার্ড নম্বর 1, 2, 3?", "পাসওয়ার্ড নম্বর 1, 2, 3?", "যথেষ্ট। এক মিনিট বিরতি।", "যথেষ্ট। এক মিনিট বিরতি।"] },
        { t: "Router কী টের পেল", do: ["Router-এর উইন্ডো দেখুন।"], why: "Quiet-Mode, আরও 29 সেকেন্ড। Router অচেনা লোকের ঠিকানাও লিখে রেখেছে: 192.168.1.10।" },
        { t: "এক মিনিট পরে", do: ["এক মিনিট অপেক্ষা করে ঠিক পাসওয়ার্ডে লগইন করুন।"], why: "Asha আবার ঢুকতে পারে। সতর্কবার্তাও দেখা যায়।" },
        { t: "ফাঁকা সকেট বন্ধ করুন", do: ["Switch খুলুন, CLI।", "সব ফাঁকা পোর্ট একটি খালি VLAN-এ রেখে বন্ধ করুন।"], why: "Fa0/3 থেকে Fa0/24 আর Gig0/2 disabled। কেবল হাতে অচেনা লোক কোনো খোলা সকেট পায় না। শুধু দরকারি তিনটি পোর্ট connected।" },
        { t: "তৈরি নেটওয়ার্ক", do: ["Ctrl+S দিয়ে ফাইল সেভ করুন।"], why: "দেখতে আগের মতোই, কিন্তু এখন তালা দেওয়া। নিরাপত্তা প্রায়ই চোখে দেখা যায় না।" }
      ],
      fix: [["আপনি নিজেকেই বাইরে আটকে ফেলেছেন", "এক মিনিট অপেক্ষা করে ঠিক নাম দিন। Console-এও asha দিয়ে লগইন করুন।"], ["crypto key generate rsa-তে error আসে", "আগে hostname আর ip domain-name চাই। Router নামটি চলে না।"], ["SSH বলে connection বন্ধ", "transport input ssh আর login local দেখুন, আর user আছে কি না দেখুন।"], ["Router আমার পাসওয়ার্ড নেয় না", "সেটি আট অক্ষরের চেয়ে ছোট। লম্বা একটি নিন।"]],
      quiz: ["Router-এ খুব ভালো তালা দেওয়া। কিন্তু সেটি ঢোকার হলঘরে টেবিলের উপর রাখা। ভুল কোথায়?", "যে router ছুঁতে পারে, সে তা restart করে নতুন পাসওয়ার্ড দিতে পারে। ডিভাইস থাকবে তালা দেওয়া ঘরে বা আলমারিতে।"],
      test: [
        { q: "কোন command admin পাসওয়ার্ড ভালোভাবে লুকায়?", o: ["enable password", "enable secret", "show run"], w: "secret শুধু অক্ষরের মিশ্রণ রাখে।" },
        { q: "Telnet-এর সমস্যা কী?", o: ["সেটি খুব ধীর", "তার key লাগে", "সে সব খোলা লেখায় পাঠায়"], w: "SSH সব encrypt করে।" },
        { q: "login block-for কী করে?", o: ["ভুল চেষ্টার পরে বিরতি দেয়", "কেবল আটকায়", "User মোছে"], w: "তিনবার ভুলের পরে router এক মিনিট চুপ থাকে।" },
        { q: "Switch-এর ফাঁকা পোর্ট নিয়ে কী করি?", o: ["কিছুই না", "বন্ধ করি", "পাসওয়ার্ড দিই"], w: "আর সেগুলি খালি VLAN-এ রাখি।" },
        { q: "no cdp run কেন?", o: ["CDP প্রতিবেশীদের খুব বেশি বলে দেয়", "CDP খুব দামি", "SSH-এর তা লাগে"], w: "নাম, model আর version আক্রমণকারীকে সাহায্য করে।" }
      ],
      ask: [
        ["Type 5, 7, 8 আর 9 পাসওয়ার্ডের তফাত কী?", "Type 7 কয়েক সেকেন্ডেই ফিরিয়ে আনা যায়। Type 5 হলো MD5, পুরোনো। Type 8 SHA-256 আর type 9 scrypt, দুটিই আজ ভালো।"],
        ["service password-encryption আসলে কী করে?", "এটি শুধু খোলা পাসওয়ার্ডকে type 7 করে। এতে কাঁধের উপর দিয়ে দেখা আটকায়, আসল আক্রমণকারীকে নয়।"],
        ["exec-timeout কেন দিই?", "ফাঁকা টেবিলে খোলা session মানে খোলা দরজা। সময় শেষ হলে router তা বন্ধ করে।"],
        ["Out-of-band management কী?", "ডিভাইসগুলি আলাদা নেটওয়ার্ক বা লাইন দিয়ে চালানো, সাধারণ traffic থেকে দূরে।"],
        ["কোন service বন্ধ করা উচিত?", "যা কারও লাগে না, যেমন HTTP server, finger, small servers, আর অচেনাদের দিকে CDP।"],
        ["এখানে AAA কী কাজে লাগে?", "নাম আর অধিকার একটি central server-এ থাকে, যেমন TACACS+। তখন প্রতিটি router-এ user বদলাতে হয় না।"]
      ]
    }
  };
}
