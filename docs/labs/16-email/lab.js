{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", A = "0040.0B04.5585", B = "00D0.5891.E0C3", R1 = "00D0.97D7.A501", R2 = "00D0.97D7.A502", M = "ravi@mylab.com > asha@mylab.com";
  window.LAB = {
    title: "Email server",
    goal: "Build your own mail server and send an email from one PC to another.",
    example: "You drop a letter at the post office. It waits in the post box of your friend until your friend takes it. A mail server is that post office.",
    need: "The finished network of Lab 15. No new device",
    file: "16-email.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: A }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: B }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "Ravi wants to write to Asha. But the PC of Asha is turned off now. If Ravi sends the message directly, nobody takes it and it is lost. We need a place that is always awake and keeps the message until Asha comes.", w: ["Asha is away", "Who keeps the message?"],
        draw: [{ k: "pc", x: 110, y: 150, t: "PC1", at: .3 }, { k: "pc", x: 530, y: 150, t: "PC0", at: .6 }, { k: "go", icon: "letter", x: 200, y: 150, x2: 440, y2: 150, at: 2 }, { k: "row", x: 200, y: 260, no: true, t: 0, at: 4 }, { k: "say", x: 320, y: 340, t: 1, at: 10 }] },
      { t: "The post office", say: "You write a letter and drop it at the post office. Your work is done. The post office puts it into the post box of your friend. Your friend opens the box when there is time. You two never have to meet.", w: ["Ravi", "Post office", "Asha"],
        draw: [{ k: "phone", x: 90, y: 190, t: 0, z: .9, at: .3 }, { k: "house", x: 320, y: 190, t: 1, z: 1.2, at: .6 }, { k: "phone", x: 550, y: 190, t: 2, z: .9, at: .9 }, { k: "go", icon: "letter", x: 140, y: 170, x2: 235, y2: 170, at: 2 }, { k: "go", icon: "letter", x: 405, y: 170, x2: 500, y2: 170, at: 9 }] },
      { t: "Two languages: SMTP and POP3", say: "Email uses two languages. SMTP sends the mail to the server. POP3 brings the mail from the server to you. An easy way to remember: S in SMTP is for send. POP pulls it out of the box.", w: ["SMTP: send", "POP3: receive"],
        draw: [{ k: "pc", x: 90, y: 210, t: "PC1", at: .2 }, { k: "server", x: 320, y: 200, t: "Server0", at: .4 }, { k: "pc", x: 550, y: 210, t: "PC0", at: .6 }, { k: "say", x: 180, y: 95, t: 0, at: 3 }, { k: "go", icon: "letter", x: 170, y: 170, x2: 265, y2: 170, at: 3.5 }, { k: "say", x: 460, y: 95, t: 1, at: 7 }, { k: "go", icon: "letter", x: 375, y: 170, x2: 470, y2: 170, at: 7.5 }] },
      { t: "Read an email address", say: "An address has two parts. Before the sign @ stands the name of the user. After it stands the domain, that means the name of the post office. So asha@mylab.com means: the box of Asha at the post office mylab.com.", w: ["The user", "The domain"],
        draw: [{ k: "part", x: 190, y: 150, w: 170, h: 80, t: "asha", f: 30, key: true, at: .5 }, { k: "part", x: 310, y: 150, w: 60, h: 80, t: "@", f: 30, at: .9 }, { k: "part", x: 455, y: 150, w: 220, h: 80, t: "mylab.com", f: 30, at: 1.3 }, { k: "text", x: 190, y: 235, t: 0, at: 3.5 }, { k: "text", x: 455, y: 235, t: 1, at: 7 }] },
      { t: "DNS helps here too", say: "The mail program on the PC must find the post office. We give the server one more name: mail.mylab.com. So the PC first asks DNS for the number, just as in Lab 14, and then sends the mail.", w: ["mail.mylab.com = 192.168.1.5", "Then the mail goes there"],
        draw: [{ k: "row", x: 110, y: 100, t: 0, at: 4 }, { k: "row", x: 110, y: 170, t: 1, at: 9 }, { k: "pc", x: 130, y: 285, t: "PC1", z: .8, at: .3 }, { k: "server", x: 510, y: 275, t: "Server0", z: .8, at: .5 }, { k: "go", icon: "letter", x: 210, y: 285, x2: 440, y2: 285, at: 10 }] },
      { t: "Our plan", say: "We open the post office, make two post boxes, set up the mail program on both PCs and send the first mail.", w: ["Set the domain and two users", "Add the name to DNS", "Set up Asha and Ravi", "Send and receive"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 15", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 15.", "Choose File, Save As and give it a new name."], why: "PC0 will belong to Asha. PC1, in the other network, will belong to Ravi." },
      { t: "Open the email service", img: "02-services", hi: [557, 121, 509, 107], show: FULL, do: ["Click Server0, Services, EMAIL.", "Check that SMTP and POP3 are both ON."], why: "SMTP takes the mail that people send. POP3 gives the mail to the people who ask for it." },
      { t: "Set the domain and the users", img: "03-users", hi: [557, 195, 509, 125], show: FULL, do: ["Domain Name: mylab.com, then click Set.", "User: asha, Password: lab123, then click the plus button.", "User: ravi, Password: lab123, then click the plus button."], why: "Now there are two post boxes: asha@mylab.com and ravi@mylab.com. The passwords are only for practice." },
      { t: "Give the mail server a name", img: "04-dns", hi: [559, 293, 505, 69], show: FULL, do: ["Open Services, DNS.", "Name: mail.mylab.com", "Address: 192.168.1.5", "Click Add."], why: "The same server now has two names: one for the website and one for the mail." },
      { t: "Check the DNS server on the PCs", img: "05-renew", hi: [414, 555, 382, 96], show: FULL, do: ["Open the Command Prompt on PC0.", "Type the command and read the last line.", "Do the same on PC1."], cmd: "ipconfig /renew", why: "DNS Server must be 192.168.1.5. Without it the PC cannot find mail.mylab.com." },
      { t: "Set up the mail of Asha", img: "06-asha", hi: [416, 122, 658, 286], show: FULL, do: ["Click PC0, Desktop, Email.", "Your Name: Asha, Email Address: asha@mylab.com", "Incoming and Outgoing Mail Server: mail.mylab.com", "User Name: asha, Password: lab123, then click Save."], why: "Incoming is the server for POP3. Outgoing is the server for SMTP. In our lab both are the same machine." },
      { t: "Set up the mail of Ravi", img: "07-ravi", hi: [416, 122, 658, 286], show: FULL, do: ["Open Email on PC1.", "Fill in the same form with Ravi and ravi@mylab.com.", "Click Save."], why: "Only the name, the address and the user name are different. The server stays the same." },
      { t: "Write the first mail", img: "08-write", hi: [410, 116, 667, 99], show: FULL, do: ["On PC1 click Compose.", "To: asha@mylab.com", "Subject: Hello", "Write a short text."], why: "This mail lives only inside your lab. It never goes to the real internet." },
      { t: "Send it", img: "09-sent", hi: [410, 600, 377, 83], show: FULL, do: ["Click Send.", "Read the lines at the bottom."], why: "First the PC asked DNS for mail.mylab.com. Then it sent the mail. Send Success means that the server has it. Asha has not seen it yet.",
        flow: [["PC1", "Switch1", "SMTP", "A mail for Asha.", "req", ["PC1", "Server0", M], [B, R2, 128]], ["Switch1", "Router0", "SMTP", "To the gateway, please.", "req", ["PC1", "Server0", M], [B, R2, 128]], ["Router0", "Switch0", "SMTP", "The post office is over there.", "req", ["PC1", "Server0", M], [R1, S, 127]], ["Switch0", "Server0", "SMTP", "Please keep this for Asha.", "req", ["PC1", "Server0", M], [R1, S, 127]]] },
      { t: "Receive it", img: "10-received", hi: [410, 215, 667, 299], show: FULL, do: ["Open Email on PC0.", "Click Receive.", "Click the new line in the list."], why: "The mail from Ravi is here. Asha had to ask for it: the server does not bring it by itself.",
        flow: [["PC0", "Switch0", "POP3", "Is there any mail for Asha?", "req", ["PC0", "Server0", "USER asha"]], ["Switch0", "Server0", "POP3", "Asha is asking.", "req", ["PC0", "Server0", "USER asha"]], ["Server0", "Switch0", "POP3", "Yes, one mail from Ravi.", "rep", ["Server0", "PC0", M]], ["Switch0", "PC0", "POP3", "Here is your mail.", "rep", ["Server0", "PC0", M]]] }
    ],
    fix: [["Send says that the name cannot be resolved", "The PC does not know mail.mylab.com. Check the A record in DNS, and the DNS server of the PC with ipconfig /all."], ["Receive says that the login failed", "The user name or the password in the form is not the same as on the server. Click Configure Mail and correct it."], ["The mail is sent, but Asha gets nothing", "Look at the address in To. A small mistake there sends it to a box that does not exist. Then click Receive again."]],
    quiz: ["Now Asha wants to answer. What does she click, and which server does her mail go to?", "She clicks the mail, then Reply, writes a text and clicks Send. Her mail goes to mail.mylab.com with SMTP. Ravi then clicks Receive on PC1."],
    test: [
      { q: "Which protocol sends mail to the server?", o: ["POP3", "DHCP", "SMTP"], a: 2, w: "S as in send." },
      { q: "Which protocol brings mail from the server to the PC?", o: ["POP3", "SMTP", "ARP"], a: 0, w: "POP3 pulls the mail out of the box." },
      { q: "In ravi@mylab.com, what is mylab.com?", o: ["The user", "The domain", "The password"], a: 1, w: "It is the name of the post office." },
      { q: "PC0 is turned off when Ravi sends the mail. What happens?", o: ["The mail is lost", "The server keeps it", "PC1 keeps sending forever"], a: 1, w: "The server is always awake. Asha can take the mail later." },
      { q: "Why did we add mail.mylab.com to DNS?", o: ["So that the PC finds the mail server", "To make the mail faster", "To hide the password"], a: 0, w: "The mail program knows only the name. DNS gives the number." }
    ],
    ask: [
      ["Which ports do SMTP, POP3 and IMAP use?", "SMTP uses TCP 25, or 587 for sending from a mail program. POP3 uses TCP 110 and IMAP uses TCP 143. With encryption POP3 uses 995 and IMAP uses 993."],
      ["What is the difference between POP3 and IMAP?", "POP3 normally takes the mail to one device. IMAP keeps the mail on the server, so the phone and the laptop show the same box."],
      ["What is an MX record?", "A DNS record that says which server takes the mail for a domain."],
      ["Describe the way of an email.", "The sender gives the mail to a mail server with SMTP. That server finds the server of the other domain with the MX record and sends it on with SMTP. The receiver takes it with POP3 or IMAP."],
      ["A user can send mail but cannot receive it. What do you check?", "The incoming server setting, the POP3 or IMAP port in the firewall, the password, and whether the POP3 service runs."]
    ],
    hi: {
      title: "Email server", goal: "अपना mail server बनाएँ और एक PC से दूसरे PC को email भेजें।",
      example: "आप चिट्ठी डाकघर में डालते हैं। वह दोस्त के डिब्बे में तब तक रहती है, जब तक दोस्त उसे न ले। Mail server वही डाकघर है।", need: "Lab 15 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Ravi को Asha को लिखना है। पर Asha का PC अभी बंद है। Ravi संदेश सीधे भेजे, तो उसे लेने वाला कोई नहीं होगा और वह खो जाएगा। हमें ऐसी जगह चाहिए जो हमेशा जागती रहे और Asha के आने तक संदेश रखे।", w: ["Asha अभी नहीं है", "संदेश कौन रखेगा?"] },
        { t: "डाकघर", say: "आप चिट्ठी लिखकर डाकघर में डाल देते हैं। आपका काम पूरा हुआ। डाकघर उसे आपके दोस्त के डिब्बे में रखता है। दोस्त समय मिलने पर डिब्बा खोलता है। आप दोनों का मिलना ज़रूरी नहीं।", w: ["Ravi", "डाकघर", "Asha"] },
        { t: "दो भाषाएँ: SMTP और POP3", say: "Email दो भाषाओं में चलता है। SMTP mail को server तक भेजता है। POP3 mail को server से आपके पास लाता है। याद रखने का आसान तरीक़ा: SMTP का S यानी send। POP उसे डिब्बे से निकालता है।", w: ["SMTP: भेजना", "POP3: लेना"] },
        { t: "Email पता पढ़ें", say: "पते के दो हिस्से होते हैं। @ चिह्न से पहले user का नाम होता है। उसके बाद domain होता है, यानी डाकघर का नाम। तो asha@mylab.com का मतलब है: mylab.com डाकघर में Asha का डिब्बा।", w: ["User", "Domain"] },
        { t: "DNS यहाँ भी मदद करता है", say: "PC के mail program को डाकघर ढूँढना होता है। हम server को एक और नाम देते हैं: mail.mylab.com। तो PC पहले DNS से नंबर पूछता है, जैसे Lab 14 में, और फिर mail भेजता है।", w: ["mail.mylab.com = 192.168.1.5", "फिर mail वहाँ जाता है"] },
        { t: "हमारी योजना", say: "हम डाकघर खोलेंगे, दो डिब्बे बनाएँगे, दोनों PC पर mail program सेट करेंगे और पहला mail भेजेंगे।", w: ["Domain और दो user सेट करें", "DNS में नाम जोड़ें", "Asha और Ravi को सेट करें", "भेजें और लें"] }
      ],
      steps: [
        { t: "Lab 15 का नेटवर्क खोलें", do: ["Lab 15 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "PC0 Asha का होगा। PC1, जो दूसरे नेटवर्क में है, Ravi का होगा।" },
        { t: "Email service खोलें", do: ["Server0, Services, EMAIL पर क्लिक करें।", "देखें कि SMTP और POP3 दोनों ON हैं।"], why: "SMTP लोगों का भेजा हुआ mail लेता है। POP3 माँगने वालों को उनका mail देता है।" },
        { t: "Domain और user सेट करें", do: ["Domain Name: mylab.com लिखें, फिर Set दबाएँ।", "User: asha, Password: lab123 लिखें, फिर प्लस वाला बटन दबाएँ।", "User: ravi, Password: lab123 लिखें, फिर प्लस वाला बटन दबाएँ।"], why: "अब दो डिब्बे हैं: asha@mylab.com और ravi@mylab.com। ये पासवर्ड सिर्फ़ अभ्यास के लिए हैं।" },
        { t: "Mail server को नाम दें", do: ["Services, DNS खोलें।", "Name: mail.mylab.com", "Address: 192.168.1.5", "Add पर क्लिक करें।"], why: "उसी server के अब दो नाम हैं: एक वेबसाइट के लिए और एक mail के लिए।" },
        { t: "PC पर DNS server जाँचें", do: ["PC0 पर Command Prompt खोलें।", "कमांड लिखें और आख़िरी लाइन पढ़ें।", "PC1 पर भी यही करें।"], why: "DNS Server 192.168.1.5 होना चाहिए। इसके बिना PC को mail.mylab.com नहीं मिलेगा।" },
        { t: "Asha का mail सेट करें", do: ["PC0, Desktop, Email पर क्लिक करें।", "Your Name: Asha, Email Address: asha@mylab.com", "Incoming और Outgoing Mail Server: mail.mylab.com", "User Name: asha, Password: lab123 लिखें, फिर Save दबाएँ।"], why: "Incoming वाला server POP3 के लिए है। Outgoing वाला SMTP के लिए। हमारी lab में दोनों एक ही मशीन हैं।" },
        { t: "Ravi का mail सेट करें", do: ["PC1 पर Email खोलें।", "वही फ़ॉर्म Ravi और ravi@mylab.com से भरें।", "Save दबाएँ।"], why: "सिर्फ़ नाम, पता और user का नाम अलग है। Server वही रहता है।" },
        { t: "पहला mail लिखें", do: ["PC1 पर Compose दबाएँ।", "To: asha@mylab.com", "Subject: Hello", "छोटा-सा संदेश लिखें।"], why: "यह mail सिर्फ़ आपकी lab के अंदर रहता है। यह असली internet पर कभी नहीं जाता।" },
        { t: "भेजें", do: ["Send दबाएँ।", "नीचे की लाइनें पढ़ें।"], why: "PC ने पहले DNS से mail.mylab.com पूछा। फिर mail भेजा। Send Success का मतलब है कि mail server के पास है। Asha ने उसे अभी नहीं देखा।", say: ["Asha के लिए एक mail।", "कृपया gateway तक।", "डाकघर उस तरफ़ है।", "कृपया इसे Asha के लिए रखें।"] },
        { t: "लें", do: ["PC0 पर Email खोलें।", "Receive दबाएँ।", "सूची में नई लाइन पर क्लिक करें।"], why: "Ravi का mail आ गया। Asha को उसे माँगना पड़ा: server उसे ख़ुद नहीं लाता।", say: ["Asha के लिए कोई mail है?", "Asha पूछ रही हैं।", "हाँ, Ravi का एक mail है।", "यह रहा आपका mail।"] }
      ],
      fix: [["Send पर नाम resolve नहीं होता", "PC mail.mylab.com को नहीं जानता। DNS में A record जाँचें, और PC पर ipconfig /all से DNS server देखें।"], ["Receive पर login failed आता है", "फ़ॉर्म में user का नाम या पासवर्ड server से अलग है। Configure Mail दबाकर ठीक करें।"], ["Mail चला गया, पर Asha को कुछ नहीं मिला", "To में पता देखें। छोटी-सी ग़लती से mail ऐसे डिब्बे को जाता है जो है ही नहीं। फिर दोबारा Receive दबाएँ।"]],
      quiz: ["अब Asha जवाब देना चाहती हैं। वे क्या दबाएँगी, और उनका mail किस server पर जाएगा?", "वे mail चुनकर Reply दबाएँगी, संदेश लिखेंगी और Send दबाएँगी। उनका mail SMTP से mail.mylab.com पर जाएगा। फिर Ravi PC1 पर Receive दबाएँगे।"],
      test: [
        { q: "कौन-सा protocol mail को server तक भेजता है?", o: ["POP3", "DHCP", "SMTP"], w: "S यानी send।" },
        { q: "कौन-सा protocol mail को server से PC पर लाता है?", o: ["POP3", "SMTP", "ARP"], w: "POP3 mail को डिब्बे से निकालता है।" },
        { q: "ravi@mylab.com में mylab.com क्या है?", o: ["User", "Domain", "पासवर्ड"], w: "यह डाकघर का नाम है।" },
        { q: "Ravi के mail भेजते समय PC0 बंद है। क्या होगा?", o: ["Mail खो जाएगा", "Server उसे रखेगा", "PC1 हमेशा भेजता रहेगा"], w: "Server हमेशा जागता है। Asha mail बाद में ले सकती हैं।" },
        { q: "हमने mail.mylab.com को DNS में क्यों जोड़ा?", o: ["ताकि PC को mail server मिले", "Mail तेज़ करने के लिए", "पासवर्ड छिपाने के लिए"], w: "Mail program सिर्फ़ नाम जानता है। नंबर DNS देता है।" }
      ],
      ask: [
        ["SMTP, POP3 और IMAP कौन-से पोर्ट इस्तेमाल करते हैं?", "SMTP TCP 25, या mail program से भेजने के लिए 587। POP3 TCP 110 और IMAP TCP 143। Encryption के साथ POP3 995 और IMAP 993।"],
        ["POP3 और IMAP में क्या फ़र्क़ है?", "POP3 आम तौर पर mail को एक डिवाइस पर ले आता है। IMAP mail को server पर रखता है, इसलिए फ़ोन और laptop में एक ही डिब्बा दिखता है।"],
        ["MX record क्या है?", "DNS का वह record जो बताता है कि किसी domain का mail कौन-सा server लेता है।"],
        ["Email का रास्ता बताइए।", "भेजने वाला SMTP से mail अपने mail server को देता है। वह server MX record से दूसरे domain का server ढूँढता है और SMTP से आगे भेजता है। पाने वाला उसे POP3 या IMAP से लेता है।"],
        ["कोई mail भेज सकता है पर ले नहीं सकता। क्या जाँचेंगे?", "Incoming server की सेटिंग, firewall में POP3 या IMAP का पोर्ट, पासवर्ड, और यह कि POP3 service चल रही है या नहीं।"]
      ]
    },
    bn: {
      title: "Email server", goal: "নিজের mail server বানান আর এক PC থেকে অন্য PC-তে email পাঠান।",
      example: "আপনি ডাকঘরে চিঠি ফেলেন। বন্ধু না নেওয়া পর্যন্ত সেটি বন্ধুর বাক্সে থাকে। Mail server হলো সেই ডাকঘর।", need: "Lab 15-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "Ravi Asha-কে লিখতে চান। কিন্তু Asha-র PC এখন বন্ধ। Ravi সরাসরি বার্তা পাঠালে নেওয়ার কেউ থাকবে না, আর সেটি হারিয়ে যাবে। আমাদের এমন জায়গা চাই, যা সব সময় জেগে থাকে আর Asha আসা পর্যন্ত বার্তাটি রাখে।", w: ["Asha এখন নেই", "বার্তাটি কে রাখবে?"] },
        { t: "ডাকঘর", say: "আপনি চিঠি লিখে ডাকঘরে ফেলেন। আপনার কাজ শেষ। ডাকঘর সেটি আপনার বন্ধুর বাক্সে রাখে। বন্ধু সময় পেলে বাক্স খোলে। আপনাদের দুজনের দেখা হওয়ার দরকার নেই।", w: ["Ravi", "ডাকঘর", "Asha"] },
        { t: "দুটি ভাষা: SMTP আর POP3", say: "Email দুটি ভাষায় চলে। SMTP mail-কে server-এ পাঠায়। POP3 mail-কে server থেকে আপনার কাছে আনে। মনে রাখার সহজ উপায়: SMTP-র S মানে send। POP সেটিকে বাক্স থেকে বের করে।", w: ["SMTP: পাঠানো", "POP3: নেওয়া"] },
        { t: "Email ঠিকানা পড়ুন", say: "ঠিকানার দুটি অংশ। @ চিহ্নের আগে থাকে user-এর নাম। তার পরে থাকে domain, মানে ডাকঘরের নাম। তাই asha@mylab.com মানে: mylab.com ডাকঘরে Asha-র বাক্স।", w: ["User", "Domain"] },
        { t: "DNS এখানেও সাহায্য করে", say: "PC-র mail program-কে ডাকঘর খুঁজে পেতে হয়। আমরা server-কে আরেকটি নাম দিই: mail.mylab.com। তাই PC আগে DNS-এর কাছে নম্বর জানতে চায়, যেমন Lab 14-তে, তারপর mail পাঠায়।", w: ["mail.mylab.com = 192.168.1.5", "তারপর mail সেখানে যায়"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা ডাকঘর খুলব, দুটি বাক্স বানাব, দুটি PC-তেই mail program সেট করব আর প্রথম mail পাঠাব।", w: ["Domain আর দুজন user সেট করুন", "DNS-এ নাম যোগ করুন", "Asha আর Ravi-কে সেট করুন", "পাঠান আর নিন"] }
      ],
      steps: [
        { t: "Lab 15-এর নেটওয়ার্ক খুলুন", do: ["Lab 15-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "PC0 হবে Asha-র। PC1, যেটি অন্য নেটওয়ার্কে আছে, হবে Ravi-র।" },
        { t: "Email service খুলুন", do: ["Server0, Services, EMAIL-এ ক্লিক করুন।", "SMTP আর POP3 দুটিই ON আছে কি না দেখুন।"], why: "মানুষ যে mail পাঠায়, SMTP তা নেয়। যে চায়, POP3 তাকে তার mail দেয়।" },
        { t: "Domain আর user সেট করুন", do: ["Domain Name: mylab.com লিখে Set চাপুন।", "User: asha, Password: lab123 লিখে প্লাস বোতাম চাপুন।", "User: ravi, Password: lab123 লিখে প্লাস বোতাম চাপুন।"], why: "এখন দুটি বাক্স আছে: asha@mylab.com আর ravi@mylab.com। এই পাসওয়ার্ড শুধু অনুশীলনের জন্য।" },
        { t: "Mail server-কে নাম দিন", do: ["Services, DNS খুলুন।", "Name: mail.mylab.com", "Address: 192.168.1.5", "Add-এ ক্লিক করুন।"], why: "একই server-এর এখন দুটি নাম: একটি ওয়েবসাইটের জন্য, একটি mail-এর জন্য।" },
        { t: "PC-তে DNS server দেখুন", do: ["PC0-তে Command Prompt খুলুন।", "কমান্ডটি লিখে শেষ লাইনটি পড়ুন।", "PC1-এও একই কাজ করুন।"], why: "DNS Server 192.168.1.5 হতে হবে। তা না হলে PC mail.mylab.com খুঁজে পাবে না।" },
        { t: "Asha-র mail সেট করুন", do: ["PC0, Desktop, Email-এ ক্লিক করুন।", "Your Name: Asha, Email Address: asha@mylab.com", "Incoming আর Outgoing Mail Server: mail.mylab.com", "User Name: asha, Password: lab123 লিখে Save চাপুন।"], why: "Incoming হলো POP3-র server। Outgoing হলো SMTP-র server। আমাদের lab-এ দুটি একই মেশিন।" },
        { t: "Ravi-র mail সেট করুন", do: ["PC1-এ Email খুলুন।", "একই ফর্ম Ravi আর ravi@mylab.com দিয়ে ভরুন।", "Save চাপুন।"], why: "শুধু নাম, ঠিকানা আর user-এর নাম আলাদা। Server একই থাকে।" },
        { t: "প্রথম mail লিখুন", do: ["PC1-এ Compose চাপুন।", "To: asha@mylab.com", "Subject: Hello", "ছোট একটি বার্তা লিখুন।"], why: "এই mail শুধু আপনার lab-এর ভেতরেই থাকে। আসল internet-এ এটি কখনও যায় না।" },
        { t: "পাঠান", do: ["Send চাপুন।", "নিচের লাইনগুলো পড়ুন।"], why: "PC আগে DNS-এর কাছে mail.mylab.com জানতে চেয়েছে। তারপর mail পাঠিয়েছে। Send Success মানে mail এখন server-এর কাছে। Asha এখনও সেটি দেখেননি।", say: ["Asha-র জন্য একটি mail।", "Gateway-তে দিন, দয়া করে।", "ডাকঘর ওই দিকে।", "এটি Asha-র জন্য রেখে দিন।"] },
        { t: "নিন", do: ["PC0-তে Email খুলুন।", "Receive চাপুন।", "তালিকার নতুন লাইনে ক্লিক করুন।"], why: "Ravi-র mail এসে গেছে। Asha-কে এটি চাইতে হয়েছে: server নিজে থেকে এনে দেয় না।", say: ["Asha-র জন্য কোনো mail আছে?", "Asha জানতে চাইছেন।", "হ্যাঁ, Ravi-র একটি mail আছে।", "এই নিন আপনার mail।"] }
      ],
      fix: [["Send-এ নাম resolve হয় না", "PC mail.mylab.com চেনে না। DNS-এ A record দেখুন, আর PC-তে ipconfig /all দিয়ে DNS server দেখুন।"], ["Receive-এ login failed আসে", "ফর্মের user-এর নাম বা পাসওয়ার্ড server-এর সঙ্গে মেলে না। Configure Mail চেপে ঠিক করুন।"], ["Mail গেছে, কিন্তু Asha কিছু পাননি", "To-তে ঠিকানাটি দেখুন। ছোট একটি ভুলে mail এমন বাক্সে যায়, যা নেই। তারপর আবার Receive চাপুন।"]],
      quiz: ["এবার Asha উত্তর দিতে চান। তিনি কী চাপবেন, আর তাঁর mail কোন server-এ যাবে?", "তিনি mail-টি বেছে Reply চাপবেন, বার্তা লিখে Send চাপবেন। তাঁর mail SMTP দিয়ে mail.mylab.com-এ যাবে। তারপর Ravi PC1-এ Receive চাপবেন।"],
      test: [
        { q: "কোন protocol mail-কে server-এ পাঠায়?", o: ["POP3", "DHCP", "SMTP"], w: "S মানে send।" },
        { q: "কোন protocol mail-কে server থেকে PC-তে আনে?", o: ["POP3", "SMTP", "ARP"], w: "POP3 mail-কে বাক্স থেকে বের করে।" },
        { q: "ravi@mylab.com-এ mylab.com কী?", o: ["User", "Domain", "পাসওয়ার্ড"], w: "এটি ডাকঘরের নাম।" },
        { q: "Ravi যখন mail পাঠান, তখন PC0 বন্ধ। কী হয়?", o: ["Mail হারিয়ে যায়", "Server সেটি রেখে দেয়", "PC1 সারাক্ষণ পাঠাতে থাকে"], w: "Server সব সময় জেগে থাকে। Asha পরে mail নিতে পারেন।" },
        { q: "আমরা mail.mylab.com DNS-এ যোগ করলাম কেন?", o: ["যাতে PC mail server খুঁজে পায়", "Mail দ্রুত করতে", "পাসওয়ার্ড লুকাতে"], w: "Mail program শুধু নামটি জানে। নম্বর দেয় DNS।" }
      ],
      ask: [
        ["SMTP, POP3 আর IMAP কোন পোর্ট ব্যবহার করে?", "SMTP TCP 25, বা mail program থেকে পাঠাতে 587। POP3 TCP 110 আর IMAP TCP 143। Encryption থাকলে POP3 995 আর IMAP 993।"],
        ["POP3 আর IMAP-এর পার্থক্য কী?", "POP3 সাধারণত mail একটি ডিভাইসে নিয়ে আসে। IMAP mail server-এই রাখে, তাই ফোন আর laptop-এ একই বাক্স দেখা যায়।"],
        ["MX record কী?", "DNS-এর যে record বলে দেয়, কোনো domain-এর mail কোন server নেয়।"],
        ["একটি email-এর পথ বলুন।", "প্রেরক SMTP দিয়ে mail নিজের mail server-কে দেন। সেই server MX record দিয়ে অন্য domain-এর server খুঁজে SMTP দিয়ে পাঠিয়ে দেয়। প্রাপক POP3 বা IMAP দিয়ে তা নেন।"],
        ["একজন mail পাঠাতে পারেন, কিন্তু নিতে পারেন না। কী দেখবেন?", "Incoming server-এর সেটিং, firewall-এ POP3 বা IMAP-এর পোর্ট, পাসওয়ার্ড, আর POP3 service চলছে কি না।"]
      ]
    }
  };
}
