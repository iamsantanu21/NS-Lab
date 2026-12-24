{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", A = "0040.0B04.5585", B = "00D0.5891.E0C3", R1 = "00D0.97D7.A501", R2 = "00D0.97D7.A502", F = "STOR sampleFile.txt", W = "PASS lab123";
  window.LAB = {
    title: "FTP server",
    goal: "Send a file from one PC to a server, and take it from there on another PC.",
    example: "A teacher puts homework on a shelf in the school office, and each student takes a copy. The FTP server is that shelf.",
    need: "The finished network of Lab 14. No new device",
    file: "15-ftp.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: A }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: B }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "You have a file on one PC, and your friend needs it on another PC. You can carry it on a USB stick. But what if the friend sits in another building, or ten people need the same file? It is better to keep the file in one place that everyone can reach.", w: ["Carry a USB stick?", "One place for all files"],
        draw: [{ k: "pc", x: 110, y: 130, t: "PC1", at: .3 }, { k: "pc", x: 530, y: 130, t: "PC0", at: .6 }, { k: "go", icon: "box", x: 200, y: 130, x2: 440, y2: 130, at: 3 }, { k: "row", x: 200, y: 245, no: true, t: 0, at: 6 }, { k: "row", x: 200, y: 320, t: 1, at: 11 }] },
      { t: "The shelf in the office", say: "A teacher puts the homework on a shelf in the school office. Each student comes and takes a copy. The office worker looks at your card first. Some people may only read. Some may also put new papers on the shelf. Nobody may throw papers away, except the boss.", w: ["Teacher", "Shelf", "Student"],
        draw: [{ k: "house", x: 320, y: 190, t: 1, z: 1.2, at: .3 }, { k: "phone", x: 90, y: 190, t: 0, z: .9, at: .6 }, { k: "phone", x: 550, y: 190, t: 2, z: .9, at: .9 }, { k: "go", icon: "letter", x: 140, y: 170, x2: 235, y2: 170, at: 2 }, { k: "go", icon: "letter", x: 405, y: 170, x2: 500, y2: 170, at: 5 }] },
      { t: "FTP: put and get", say: "FTP means File Transfer Protocol. It is the language for moving files. The word put sends a file to the server. The word get brings a file from the server. You only have to remember these two words.", w: ["put", "get"],
        draw: [{ k: "pc", x: 100, y: 200, t: "PC1", at: .2 }, { k: "server", x: 320, y: 190, t: "Server0", at: .4 }, { k: "pc", x: 540, y: 200, t: "PC0", at: .6 }, { k: "say", x: 205, y: 95, t: 0, at: 5 }, { k: "go", icon: "box", x: 180, y: 160, x2: 265, y2: 160, at: 5.5 }, { k: "say", x: 440, y: 95, t: 1, at: 9 }, { k: "go", icon: "box", x: 375, y: 160, x2: 460, y2: 160, at: 9.5 }] },
      { t: "Who may do what?", say: "Every user has a name, a password and rights. There are five rights: write, read, delete, rename and list. We give our student only three of them. This is a good habit: give people only what they really need.", w: ["Write", "Read", "List", "Delete", "Rename"],
        draw: [{ k: "row", x: 110, y: 100, t: 0, at: 4 }, { k: "row", x: 110, y: 180, t: 1, at: 4.6 }, { k: "row", x: 110, y: 260, t: 2, at: 5.2 }, { k: "row", x: 390, y: 100, no: true, t: 3, at: 8 }, { k: "row", x: 390, y: 180, no: true, t: 4, at: 8.6 }] },
      { t: "A postcard, not a closed letter", say: "FTP is old, and it hides nothing. The password travels like words on a postcard. Anyone on the way can read it. In this lab we will see it with our own eyes. In real work we use SFTP, which closes the letter.", w: ["FTP: everyone can read it", "SFTP: encrypted"],
        draw: [{ k: "win", x: 320, y: 110, w: 380, h: 110, t: "FTP", c: "PASS lab123", at: .5 }, { k: "row", x: 150, y: 220, no: true, t: 0, at: 4 }, { k: "row", x: 150, y: 300, t: 1, at: 11 }] },
      { t: "Our plan", say: "We make a user, send a file, try to delete it, take it on the other PC, and look at the password on its way.", w: ["Make a user with three rights", "Send a file with put", "See the password on its way", "Take the file with get"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 14", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 14.", "Choose File, Save As and give it a new name."], why: "The server, the router and the PCs are ready. We only add one more service." },
      { t: "Open the FTP service", img: "02-ftp", hi: [554, 123, 497, 174], show: FULL, do: ["Click Server0, Services, FTP.", "Check that the service is On."], why: "One user is already there: cisco. The letters RWDNL are the rights: Read, Write, Delete, reName and List." },
      { t: "Make a new user", img: "03-user", hi: [557, 182, 485, 55], show: FULL, do: ["Username: student", "Password: lab123", "Tick only Write, Read and List."], why: "This password is only for practice. In real life take a long one that nobody can guess." },
      { t: "Add the user", img: "04-added", hi: [566, 290, 393, 35], show: FULL, do: ["Click Add.", "Read the new line."], why: "The rights of student are RWL. The letter D is missing, so this user cannot delete anything." },
      { t: "Look for a file on PC1", img: "05-dir", hi: [414, 542, 411, 123], show: FULL, do: ["Open the Command Prompt on PC1.", "Type the command."], cmd: "dir", why: "dir shows the files of the PC. There is one: sampleFile.txt. It is small, only 26 bytes." },
      { t: "Log in to the server", img: "06-login", hi: [414, 528, 245, 151], show: FULL, do: ["Type the command.", "Type the user name and the password. You will not see the password while you type."], cmd: "ftp 192.168.1.5\nstudent\nlab123", why: "The line changes to ftp>. From now on you talk to the server, not to your PC." },
      { t: "Send the file", img: "07-put", hi: [414, 542, 339, 121], show: FULL, do: ["Type the command."], cmd: "put sampleFile.txt", why: "Transfer complete. The file is now on the server too. PC1 still has its own copy.",
        flow: [["PC1", "Switch1", "FTP", "Here is a file for the server.", "req", ["PC1", "Server0", F], [B, R2, 128]], ["Switch1", "Router0", "FTP", "To the gateway, please.", "req", ["PC1", "Server0", F], [B, R2, 128]], ["Router0", "Switch0", "FTP", "The server is over there.", "req", ["PC1", "Server0", F], [R1, S, 127]], ["Switch0", "Server0", "FTP", "Please keep this file.", "req", ["PC1", "Server0", F], [R1, S, 127]]] },
      { t: "Try to delete it", img: "08-delete", hi: [414, 529, 633, 81], show: FULL, do: ["Type the first command and read the answer.", "Then leave FTP with quit."], cmd: "delete sampleFile.txt\nquit", why: "Permission denied. The server protects the file, because student has no right to delete." },
      { t: "Find the file on the server", img: "09-on-server", hi: [558, 612, 477, 34], show: FULL, do: ["Open Services, FTP on the server again.", "Scroll down to the end of the file list."], why: "The last line is sampleFile.txt. The other files are system files for Cisco devices. We use them in Lab 17." },
      { t: "Prepare PC0", img: "10-pc0", hi: [414, 151, 331, 221], show: FULL, do: ["Open the Command Prompt on PC0.", "Delete its own sample file, so that the folder is empty.", "Connect to the server and type the user name, but not the password yet."], cmd: "delete sampleFile.txt\ndir\nftp 192.168.1.5\nstudent", why: "PC0 has no file now. So we can be sure that the next file really comes from the server." },
      { t: "Show only FTP", img: "11-filter", hi: [526, 208, 92, 24], show: FULL, do: ["Click Simulation, then Show All/None.", "Click Edit Filters, open the Misc tab and tick FTP."], why: "We want to catch the message with the password." },
      { t: "Read the password on its way", img: "12-password", hi: [436, 514, 444, 80], show: FULL, do: ["Type the password on PC0 and press Enter.", "Click the envelope at PC0.", "Open Outbound PDU Details and scroll down."], why: "FTP Command: PASS. FTP Argument: lab123. The password is there for everyone to read. That is why FTP is not safe on a network you do not trust.",
        flow: [["PC0", "Switch0", "FTP", "My password is lab123.", "req", ["PC0", "Server0", W]], ["Switch0", "Server0", "FTP", "Everyone on the way can read it.", "req", ["PC0", "Server0", W]]] },
      { t: "Take the file", img: "13-get", hi: [414, 388, 401, 277], show: FULL, do: ["Click Realtime.", "Type the commands on PC0."], cmd: "get sampleFile.txt\nquit\ndir", why: "The file is on PC0 now. It went from PC1 to the server, and from the server to PC0." }
    ],
    fix: [["The server says 530 or asks for the password again", "The user name or the password is wrong. Capital and small letters matter."], ["put or get says permission denied", "The user does not have this right. put needs Write, and get needs Read. Look at the letters on the server."], ["The file is not found", "Type dir and copy the name exactly. sampleFile.txt has a capital F."]],
    quiz: ["Make a user guest who can look at files and take them, but cannot change anything. Which boxes do you tick?", "Only Read and List. Then try put with this user: the server refuses."],
    test: [
      { q: "Which command sends a file to the FTP server?", o: ["get", "put", "dir"], a: 1, w: "put sends, get brings." },
      { q: "Why could student not delete the file?", o: ["The file was open", "The network was slow", "The right Delete was not given"], a: 2, w: "The rights were only RWL." },
      { q: "What did we see inside the FTP message?", o: ["The password in plain letters", "Only secret signs", "Nothing"], a: 0, w: "FTP does not encrypt. Anyone on the way can read it." },
      { q: "What is a safer choice than FTP?", o: ["Telnet", "SFTP", "HTTP"], a: 1, w: "SFTP works through SSH and encrypts everything." },
      { q: "PC1 sends a file with put. What happens to the file on PC1?", o: ["It stays there", "It is deleted", "It is renamed"], a: 0, w: "put makes a copy." }
    ],
    ask: [
      ["Which ports does FTP use?", "TCP 21 for the commands and TCP 20 for the data in active mode. In passive mode the server opens another port for the data."],
      ["What is the difference between FTP and TFTP?", "FTP uses TCP and has user names and rights. TFTP uses UDP port 69, is very simple and has no login."],
      ["What is the difference between active and passive mode?", "In active mode the server opens the data connection to the client. In passive mode the client opens it. Passive works better behind a firewall."],
      ["Why is FTP not safe?", "The user name, the password and the files travel without encryption. SFTP or FTPS should be used."],
      ["What does least privilege mean?", "Every user gets only the rights that are needed for the work, and nothing more."]
    ],
    hi: {
      title: "FTP server", goal: "एक PC से फ़ाइल server पर भेजें और दूसरे PC पर वहाँ से लें।",
      example: "शिक्षक होमवर्क को स्कूल के दफ़्तर की अलमारी में रखते हैं और हर छात्र वहाँ से एक कॉपी लेता है। FTP server वही अलमारी है।", need: "Lab 14 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक PC पर आपकी फ़ाइल है और दोस्त को वह दूसरे PC पर चाहिए। आप उसे USB stick में ले जा सकते हैं। पर दोस्त दूसरी इमारत में हो, या दस लोगों को वही फ़ाइल चाहिए, तो? फ़ाइल को एक ऐसी जगह रखना बेहतर है जहाँ सब पहुँच सकें।", w: ["USB stick ले जाएँ?", "सब फ़ाइलों की एक जगह"] },
        { t: "दफ़्तर की अलमारी", say: "शिक्षक होमवर्क को स्कूल के दफ़्तर की अलमारी में रखते हैं। हर छात्र आकर एक कॉपी लेता है। दफ़्तर में पहले आपका कार्ड देखा जाता है। कुछ लोग सिर्फ़ पढ़ सकते हैं। कुछ नए काग़ज़ भी रख सकते हैं। काग़ज़ कोई फेंक नहीं सकता, सिर्फ़ मुखिया फेंक सकते हैं।", w: ["शिक्षक", "अलमारी", "छात्र"] },
        { t: "FTP: put और get", say: "FTP का मतलब है File Transfer Protocol। यह फ़ाइलें भेजने की भाषा है। put फ़ाइल को server पर भेजता है। get फ़ाइल को server से लाता है। बस ये दो शब्द याद रखने हैं।", w: ["put", "get"] },
        { t: "कौन क्या कर सकता है?", say: "हर user का एक नाम, एक पासवर्ड और कुछ अधिकार होते हैं। पाँच अधिकार हैं: write, read, delete, rename और list। हम अपने student को सिर्फ़ तीन देंगे। यह अच्छी आदत है: लोगों को उतना ही दें, जितना सच में चाहिए।", w: ["Write", "Read", "List", "Delete", "Rename"] },
        { t: "पोस्टकार्ड, बंद चिट्ठी नहीं", say: "FTP पुराना है और कुछ नहीं छिपाता। पासवर्ड पोस्टकार्ड पर लिखे शब्दों की तरह जाता है। रास्ते में कोई भी उसे पढ़ सकता है। इस lab में हम यह अपनी आँखों से देखेंगे। असली काम में हम SFTP लेते हैं, जो चिट्ठी को बंद करता है।", w: ["FTP: सब पढ़ सकते हैं", "SFTP: encrypted"] },
        { t: "हमारी योजना", say: "हम एक user बनाएँगे, फ़ाइल भेजेंगे, उसे मिटाने की कोशिश करेंगे, दूसरे PC पर लेंगे, और रास्ते में पासवर्ड देखेंगे।", w: ["तीन अधिकारों वाला user बनाएँ", "put से फ़ाइल भेजें", "रास्ते में पासवर्ड देखें", "get से फ़ाइल लें"] }
      ],
      steps: [
        { t: "Lab 14 का नेटवर्क खोलें", do: ["Lab 14 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "Server, router और PC तैयार हैं। हम सिर्फ़ एक और सेवा जोड़ेंगे।" },
        { t: "FTP service खोलें", do: ["Server0, Services, FTP पर क्लिक करें।", "देखें कि service On है।"], why: "एक user पहले से है: cisco। RWDNL अक्षर अधिकार बताते हैं: Read, Write, Delete, reName और List।" },
        { t: "नया user बनाएँ", do: ["Username: student", "Password: lab123", "सिर्फ़ Write, Read और List चुनें।"], why: "यह पासवर्ड सिर्फ़ अभ्यास के लिए है। असल में लंबा पासवर्ड रखें, जिसका कोई अंदाज़ा न लगा सके।" },
        { t: "User जोड़ें", do: ["Add पर क्लिक करें।", "नई लाइन पढ़ें।"], why: "Student के अधिकार RWL हैं। अक्षर D नहीं है, इसलिए यह user कुछ मिटा नहीं सकता।" },
        { t: "PC1 पर फ़ाइल देखें", do: ["PC1 पर Command Prompt खोलें।", "कमांड लिखें।"], why: "dir इस PC की फ़ाइलें दिखाता है। यहाँ एक है: sampleFile.txt। यह छोटी है, सिर्फ़ 26 bytes की।" },
        { t: "Server में login करें", do: ["कमांड लिखें।", "User का नाम और पासवर्ड लिखें। लिखते समय पासवर्ड दिखेगा नहीं।"], why: "लाइन अब ftp> हो जाती है। अब से आप अपने PC से नहीं, server से बात कर रहे हैं।" },
        { t: "फ़ाइल भेजें", do: ["कमांड लिखें।"], why: "Transfer complete। फ़ाइल अब server पर भी है। PC1 के पास अपनी कॉपी अब भी है।", say: ["यह server के लिए एक फ़ाइल है।", "कृपया gateway तक।", "Server उस तरफ़ है।", "कृपया यह फ़ाइल रख लें।"] },
        { t: "उसे मिटाने की कोशिश करें", do: ["पहली कमांड लिखें और जवाब पढ़ें।", "फिर quit से FTP से निकलें।"], why: "Permission denied। Server फ़ाइल को बचाता है, क्योंकि student को मिटाने का अधिकार नहीं है।" },
        { t: "Server पर फ़ाइल ढूँढें", do: ["Server पर फिर Services, FTP खोलें।", "फ़ाइलों की सूची में सबसे नीचे जाएँ।"], why: "आख़िरी लाइन sampleFile.txt है। बाकी फ़ाइलें Cisco डिवाइस की सिस्टम फ़ाइलें हैं। हम उन्हें Lab 17 में इस्तेमाल करेंगे।" },
        { t: "PC0 तैयार करें", do: ["PC0 पर Command Prompt खोलें।", "उसकी अपनी sample फ़ाइल मिटाएँ, ताकि फ़ोल्डर ख़ाली हो जाए।", "Server से जुड़ें और user का नाम लिखें, पर पासवर्ड अभी नहीं।"], why: "PC0 के पास अब कोई फ़ाइल नहीं है। इसलिए पक्का रहेगा कि अगली फ़ाइल सच में server से आई है।" },
        { t: "सिर्फ़ FTP दिखाएँ", do: ["Simulation पर, फिर Show All/None पर क्लिक करें।", "Edit Filters पर क्लिक करें, Misc टैब खोलें और FTP चुनें।"], why: "हम पासवर्ड वाला संदेश पकड़ना चाहते हैं।" },
        { t: "रास्ते में पासवर्ड पढ़ें", do: ["PC0 पर पासवर्ड लिखें और Enter दबाएँ।", "PC0 के पास के लिफ़ाफ़े पर क्लिक करें।", "Outbound PDU Details खोलें और नीचे जाएँ।"], why: "FTP Command: PASS। FTP Argument: lab123। पासवर्ड वहाँ है और कोई भी पढ़ सकता है। इसलिए जिस नेटवर्क पर भरोसा न हो, वहाँ FTP सुरक्षित नहीं है।", say: ["मेरा पासवर्ड lab123 है।", "रास्ते में सब इसे पढ़ सकते हैं।"] },
        { t: "फ़ाइल लें", do: ["Realtime पर क्लिक करें।", "PC0 पर कमांड लिखें।"], why: "फ़ाइल अब PC0 पर है। वह PC1 से server पर गई, और server से PC0 पर आई।" }
      ],
      fix: [["Server 530 कहता है या पासवर्ड फिर माँगता है", "User का नाम या पासवर्ड ग़लत है। छोटे और बड़े अक्षर अलग माने जाते हैं।"], ["put या get पर permission denied आता है", "User के पास यह अधिकार नहीं है। put को Write चाहिए और get को Read। Server पर अक्षर देखें।"], ["फ़ाइल नहीं मिलती", "dir लिखें और नाम ठीक वैसे ही लिखें। sampleFile.txt में F बड़ा है।"]],
      quiz: ["guest नाम का user बनाएँ, जो फ़ाइलें देख और ले सके, पर कुछ बदल न सके। कौन-से बॉक्स चुनेंगे?", "सिर्फ़ Read और List। फिर इस user से put आज़माएँ: server मना कर देगा।"],
      test: [
        { q: "कौन-सी कमांड FTP server पर फ़ाइल भेजती है?", o: ["get", "put", "dir"], w: "put भेजता है, get लाता है।" },
        { q: "Student फ़ाइल क्यों नहीं मिटा सका?", o: ["फ़ाइल खुली थी", "नेटवर्क धीमा था", "Delete का अधिकार नहीं दिया गया था"], w: "अधिकार सिर्फ़ RWL थे।" },
        { q: "FTP संदेश के अंदर हमने क्या देखा?", o: ["पासवर्ड साफ़ अक्षरों में", "सिर्फ़ गुप्त चिह्न", "कुछ नहीं"], w: "FTP encrypt नहीं करता। रास्ते में कोई भी पढ़ सकता है।" },
        { q: "FTP से ज़्यादा सुरक्षित क्या है?", o: ["Telnet", "SFTP", "HTTP"], w: "SFTP, SSH के ज़रिए चलता है और सब कुछ encrypt करता है।" },
        { q: "PC1 put से फ़ाइल भेजता है। PC1 पर फ़ाइल का क्या होता है?", o: ["वहीं रहती है", "मिट जाती है", "नाम बदल जाता है"], w: "put एक कॉपी बनाता है।" }
      ],
      ask: [
        ["FTP कौन-से पोर्ट इस्तेमाल करता है?", "कमांड के लिए TCP 21, और active mode में डेटा के लिए TCP 20। Passive mode में server डेटा के लिए दूसरा पोर्ट खोलता है।"],
        ["FTP और TFTP में क्या फ़र्क़ है?", "FTP TCP पर चलता है और उसमें user और अधिकार होते हैं। TFTP UDP पोर्ट 69 पर चलता है, बहुत सरल है और उसमें login नहीं होता।"],
        ["Active और passive mode में क्या फ़र्क़ है?", "Active mode में server client की ओर डेटा कनेक्शन खोलता है। Passive mode में client उसे खोलता है। Firewall के पीछे passive बेहतर चलता है।"],
        ["FTP सुरक्षित क्यों नहीं है?", "User का नाम, पासवर्ड और फ़ाइलें बिना encryption के जाती हैं। SFTP या FTPS इस्तेमाल करना चाहिए।"],
        ["Least privilege का क्या मतलब है?", "हर user को सिर्फ़ उतने अधिकार मिलें जितने काम के लिए ज़रूरी हैं, उससे ज़्यादा नहीं।"]
      ]
    },
    bn: {
      title: "FTP server", goal: "এক PC থেকে server-এ ফাইল পাঠান, আর অন্য PC-তে সেখান থেকে নিন।",
      example: "শিক্ষক স্কুলের অফিসের তাকে হোমওয়ার্ক রাখেন, আর প্রতিটি ছাত্র একটি কপি নেয়। FTP server হলো সেই তাক।", need: "Lab 14-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি PC-তে আপনার ফাইল আছে, আর বন্ধুর সেটি অন্য PC-তে চাই। আপনি USB stick-এ করে নিয়ে যেতে পারেন। কিন্তু বন্ধু যদি অন্য বাড়িতে থাকে, বা দশজনের একই ফাইল লাগে? তার চেয়ে ফাইলটি এমন এক জায়গায় রাখা ভালো, যেখানে সবাই পৌঁছাতে পারে।", w: ["USB stick নিয়ে যাব?", "সব ফাইলের এক জায়গা"] },
        { t: "অফিসের তাক", say: "শিক্ষক স্কুলের অফিসের তাকে হোমওয়ার্ক রাখেন। প্রতিটি ছাত্র এসে একটি কপি নেয়। অফিসে আগে আপনার কার্ড দেখা হয়। কেউ শুধু পড়তে পারে। কেউ নতুন কাগজও রাখতে পারে। কাগজ কেউ ফেলতে পারে না, শুধু প্রধান পারেন।", w: ["শিক্ষক", "তাক", "ছাত্র"] },
        { t: "FTP: put আর get", say: "FTP মানে File Transfer Protocol। এটি ফাইল আদান-প্রদানের ভাষা। put ফাইলকে server-এ পাঠায়। get ফাইলকে server থেকে আনে। শুধু এই দুটি শব্দ মনে রাখলেই হবে।", w: ["put", "get"] },
        { t: "কে কী করতে পারে?", say: "প্রতিটি user-এর একটি নাম, একটি পাসওয়ার্ড আর কিছু অধিকার থাকে। অধিকার পাঁচটি: write, read, delete, rename আর list। আমরা আমাদের student-কে শুধু তিনটি দেব। এটি ভালো অভ্যাস: মানুষকে ততটুকুই দিন, যতটুকু সত্যি দরকার।", w: ["Write", "Read", "List", "Delete", "Rename"] },
        { t: "পোস্টকার্ড, বন্ধ চিঠি নয়", say: "FTP পুরোনো, আর সে কিছুই লুকায় না। পাসওয়ার্ড যায় পোস্টকার্ডে লেখা শব্দের মতো। পথে যে কেউ তা পড়তে পারে। এই lab-এ আমরা নিজের চোখে তা দেখব। আসল কাজে আমরা SFTP নিই, যা চিঠিটি বন্ধ করে দেয়।", w: ["FTP: সবাই পড়তে পারে", "SFTP: encrypted"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা একটি user বানাব, ফাইল পাঠাব, সেটি মোছার চেষ্টা করব, অন্য PC-তে নেব, আর পথে পাসওয়ার্ডটি দেখব।", w: ["তিন অধিকারের user বানান", "put দিয়ে ফাইল পাঠান", "পথে পাসওয়ার্ড দেখুন", "get দিয়ে ফাইল নিন"] }
      ],
      steps: [
        { t: "Lab 14-এর নেটওয়ার্ক খুলুন", do: ["Lab 14-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "Server, router আর PC তৈরি আছে। আমরা শুধু আরেকটি সেবা যোগ করব।" },
        { t: "FTP service খুলুন", do: ["Server0, Services, FTP-তে ক্লিক করুন।", "Service On আছে কি না দেখুন।"], why: "একজন user আগে থেকেই আছে: cisco। RWDNL অক্ষরগুলো অধিকার বোঝায়: Read, Write, Delete, reName আর List।" },
        { t: "নতুন user বানান", do: ["Username: student", "Password: lab123", "শুধু Write, Read আর List বাছুন।"], why: "এই পাসওয়ার্ড শুধু অনুশীলনের জন্য। আসলে লম্বা পাসওয়ার্ড নিন, যা কেউ আন্দাজ করতে পারবে না।" },
        { t: "User যোগ করুন", do: ["Add-এ ক্লিক করুন।", "নতুন লাইনটি পড়ুন।"], why: "Student-এর অধিকার RWL। D অক্ষরটি নেই, তাই এই user কিছু মুছতে পারে না।" },
        { t: "PC1-এ ফাইল দেখুন", do: ["PC1-এ Command Prompt খুলুন।", "কমান্ডটি লিখুন।"], why: "dir এই PC-র ফাইলগুলো দেখায়। একটিই আছে: sampleFile.txt। এটি ছোট, মাত্র 26 bytes।" },
        { t: "Server-এ login করুন", do: ["কমান্ডটি লিখুন।", "User-এর নাম আর পাসওয়ার্ড লিখুন। লেখার সময় পাসওয়ার্ড দেখা যাবে না।"], why: "লাইনটি বদলে ftp> হয়। এখন থেকে আপনি নিজের PC-র সঙ্গে নয়, server-এর সঙ্গে কথা বলছেন।" },
        { t: "ফাইল পাঠান", do: ["কমান্ডটি লিখুন।"], why: "Transfer complete। ফাইলটি এখন server-এও আছে। PC1-এর নিজের কপি এখনও আছে।", say: ["এই নিন, server-এর জন্য একটি ফাইল।", "Gateway-তে দিন, দয়া করে।", "Server ওই দিকে।", "ফাইলটি রেখে দিন, দয়া করে।"] },
        { t: "মোছার চেষ্টা করুন", do: ["প্রথম কমান্ডটি লিখে উত্তর পড়ুন।", "তারপর quit দিয়ে FTP থেকে বেরোন।"], why: "Permission denied। Server ফাইলটিকে রক্ষা করে, কারণ student-এর মোছার অধিকার নেই।" },
        { t: "Server-এ ফাইলটি খুঁজুন", do: ["Server-এ আবার Services, FTP খুলুন।", "ফাইলের তালিকার শেষে যান।"], why: "শেষ লাইনটি sampleFile.txt। বাকিগুলো Cisco ডিভাইসের সিস্টেম ফাইল। আমরা সেগুলো Lab 17-তে ব্যবহার করব।" },
        { t: "PC0 তৈরি করুন", do: ["PC0-তে Command Prompt খুলুন।", "তার নিজের sample ফাইলটি মুছুন, যাতে ফোল্ডার খালি হয়।", "Server-এ যুক্ত হয়ে user-এর নাম লিখুন, কিন্তু পাসওয়ার্ড এখনই নয়।"], why: "PC0-তে এখন কোনো ফাইল নেই। তাই নিশ্চিত থাকা যাবে, পরের ফাইলটি সত্যিই server থেকে এসেছে।" },
        { t: "শুধু FTP দেখান", do: ["Simulation-এ, তারপর Show All/None-এ ক্লিক করুন।", "Edit Filters-এ ক্লিক করে Misc ট্যাবে FTP বাছুন।"], why: "আমরা পাসওয়ার্ডের বার্তাটি ধরতে চাই।" },
        { t: "পথে পাসওয়ার্ড পড়ুন", do: ["PC0-তে পাসওয়ার্ড লিখে Enter চাপুন।", "PC0-র খামে ক্লিক করুন।", "Outbound PDU Details খুলে নিচে যান।"], why: "FTP Command: PASS। FTP Argument: lab123। পাসওয়ার্ডটি সেখানেই আছে, যে কেউ পড়তে পারে। তাই যে নেটওয়ার্কে ভরসা নেই, সেখানে FTP নিরাপদ নয়।", say: ["আমার পাসওয়ার্ড lab123।", "পথে সবাই এটি পড়তে পারে।"] },
        { t: "ফাইলটি নিন", do: ["Realtime-এ ক্লিক করুন।", "PC0-তে কমান্ডগুলো লিখুন।"], why: "ফাইলটি এখন PC0-তে আছে। সেটি PC1 থেকে server-এ গেছে, আর server থেকে PC0-তে এসেছে।" }
      ],
      fix: [["Server 530 বলে বা আবার পাসওয়ার্ড চায়", "User-এর নাম বা পাসওয়ার্ড ভুল। বড় আর ছোট হাতের অক্ষর আলাদা ধরা হয়।"], ["put বা get-এ permission denied আসে", "User-এর এই অধিকার নেই। put-এর লাগে Write, get-এর লাগে Read। Server-এ অক্ষরগুলো দেখুন।"], ["ফাইল পাওয়া যায় না", "dir লিখে নামটি হুবহু লিখুন। sampleFile.txt-এ F বড় হাতের।"]],
      quiz: ["guest নামে একজন user বানান, যে ফাইল দেখতে আর নিতে পারে, কিন্তু কিছু বদলাতে পারে না। কোন বাক্সগুলো বাছবেন?", "শুধু Read আর List। তারপর এই user দিয়ে put চেষ্টা করুন: server রাজি হবে না।"],
      test: [
        { q: "কোন কমান্ড FTP server-এ ফাইল পাঠায়?", o: ["get", "put", "dir"], w: "put পাঠায়, get আনে।" },
        { q: "Student ফাইলটি মুছতে পারল না কেন?", o: ["ফাইল খোলা ছিল", "নেটওয়ার্ক ধীর ছিল", "Delete অধিকার দেওয়া হয়নি"], w: "অধিকার ছিল শুধু RWL।" },
        { q: "FTP বার্তার ভেতরে আমরা কী দেখলাম?", o: ["স্পষ্ট অক্ষরে পাসওয়ার্ড", "শুধু গোপন চিহ্ন", "কিছুই না"], w: "FTP encrypt করে না। পথে যে কেউ পড়তে পারে।" },
        { q: "FTP-র চেয়ে নিরাপদ কোনটি?", o: ["Telnet", "SFTP", "HTTP"], w: "SFTP চলে SSH দিয়ে আর সব কিছু encrypt করে।" },
        { q: "PC1 put দিয়ে ফাইল পাঠায়। PC1-এর ফাইলটির কী হয়?", o: ["সেখানেই থাকে", "মুছে যায়", "নাম বদলে যায়"], w: "put একটি কপি বানায়।" }
      ],
      ask: [
        ["FTP কোন পোর্ট ব্যবহার করে?", "কমান্ডের জন্য TCP 21, আর active mode-এ ডেটার জন্য TCP 20। Passive mode-এ server ডেটার জন্য অন্য পোর্ট খোলে।"],
        ["FTP আর TFTP-র পার্থক্য কী?", "FTP চলে TCP-তে, আর তাতে user ও অধিকার আছে। TFTP চলে UDP পোর্ট 69-এ, খুব সরল আর তাতে login নেই।"],
        ["Active আর passive mode-এর পার্থক্য কী?", "Active mode-এ server client-এর দিকে ডেটার সংযোগ খোলে। Passive mode-এ client তা খোলে। Firewall-এর পেছনে passive ভালো চলে।"],
        ["FTP নিরাপদ নয় কেন?", "User-এর নাম, পাসওয়ার্ড আর ফাইল encryption ছাড়াই যায়। SFTP বা FTPS ব্যবহার করা উচিত।"],
        ["Least privilege মানে কী?", "প্রতিটি user শুধু কাজের জন্য দরকারি অধিকারটুকুই পাবে, তার বেশি নয়।"]
      ]
    }
  };
}
