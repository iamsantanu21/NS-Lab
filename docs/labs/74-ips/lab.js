{
  const F = ["Laptop0", "Server1", "Switch1", "Router0", "Switch0", "PC0", "Server0", "link", "Laptop0.ip", "Server1.ip", "Router0.ip", "PC0.ip", "Server0.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  const W = (p, k, t, r, q) => p.slice(1).map((n, i) => [p[i], n, k, t[i], r, q]), IN = ["Laptop0", "Switch1", "Router0", "Switch0", "Server0"];
  window.LAB = {
    title: "Intrusion prevention (IPS)",
    goal: "The router looks into the messages, raises an alarm, and then stops the bad ones.",
    example: "At the airport the guard checks not only your ticket. The bag also goes through the scanner.",
    need: "The network of Lab 70",
    file: "74-ips.pkt", audio: true, z: .74,
    nodes: { Laptop0: { x: 75, y: 108, kind: "laptop", ip: "203.0.113.66" }, Server1: { x: 75, y: 186, kind: "server", ip: "203.0.113.10" }, Switch1: { x: 215, y: 147, kind: "switch" }, Router0: { x: 350, y: 147, kind: "router", ip: "203.0.113.1 | 192.168.1.1" }, Switch0: { x: 485, y: 147, kind: "switch" }, PC0: { x: 625, y: 108, ip: "192.168.1.10" }, Server0: { x: 625, y: 186, kind: "server", ip: "192.168.1.100" } },
    links: [["Laptop0", "Switch1"], ["Server1", "Switch1"], ["Switch1", "Router0"], ["Router0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "A firewall looks at the envelope: who sends it, to whom, and to which port. But a bad letter can come in a perfectly normal envelope. If the door for the website is open, an attack on the website also comes through this door. Somebody has to look into the letter.", w: ["Envelope: looks fine", "Letter: bad", "Look inside too"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "The scanner at the airport", say: "Think of the airport. First a guard looks at your ticket. That is the firewall. Then your bag goes through the scanner. There sits somebody with pictures of forbidden things: a knife, a bottle, scissors. If something in the bag looks like one of the pictures, the alarm rings.", w: ["Ticket: firewall", "Bag: scanner", "Pictures of bad things"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 10 }] },
      { t: "Signatures", say: "In a network such a picture is called a signature. It describes how a known attack looks. The router compares every message with its signatures. There are thousands of them, and new ones come every week. So this list must be updated, like a virus scanner.", w: ["Message", "Signatures", "Match?"],
        draw: [{ k: "part", x: 130, y: 210, w: 160, h: 80, t: 0, at: 1 }, { k: "part", x: 500, y: 210, w: 180, h: 80, t: 1, key: true, at: 2 }, { k: "go", icon: "letter", x: 180, y: 130, x2: 460, y2: 130, at: 7 }, { k: "text", x: 320, y: 320, t: 2, at: 8 }] },
      { t: "Alarm or stop?", say: "There are two ways to react. An IDS only reports: something bad has just come in. An IPS stands in the middle of the way and throws the message away. You begin with the alarm only. If the alarm is right, you switch on the stop. Otherwise you would also stop good people.", w: ["IDS: only reports", "IPS: stops it", "First alarm, then stop"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2.5 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "Our plan", say: "We switch on the scanner on the outside port. As the forbidden thing we take something harmless: a ping from outside. First the router only reports it. Then it stops it. All alarms are also written down on our server.", w: ["Switch on the scanner", "Ping: alarm", "Ping: stopped", "Alarms on the server"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 8 }, { k: "row", y: 239, t: 2, no: true, at: 10.5 }, { k: "row", y: 316, t: 3, at: 12.5 }] }
    ],
    steps: [
      { t: "The same network", img: "01-network", hi: [50, 160, 290, 400], show: F, do: ["Take the network of Lab 70 without its firewall and save it under a new name."], why: "The router in the middle sees every message between the internet and the company. So it is the right place for the scanner." },
      { t: "Prepare the scanner", img: "02-setup", hi: C(158, 309), show: F, do: ["Router0, CLI. Make a folder, set the clock, and give the scanner a name.", "At the question about the changes press Enter."], cmd: "enable\nmkdir ipsdir\nclock set 10:00:00 25 december 2026\nconf t\nservice timestamps log datetime msec\nlogging host 192.168.1.100\nlogging on\nip ips config location flash:ipsdir\nip ips name WATCHMAN\nip ips notify log\nip ips signature-category\ncategory all\nretired true\nexit\ncategory ios_ips basic\nretired false\nexit\nexit", why: "Retired true puts all signatures to sleep, then we wake only the small basic group. All of them together would be too much for the memory of the router. The clock matters, because every alarm carries a time." },
      { t: "Put it on the port, choose a signature", img: "03-signature", hi: C(123, 221), show: F, do: ["Switch the scanner on at the outside port.", "Wake signature 2004 and let it raise an alarm. Press Enter at the question."], cmd: "int fa0/1\nip ips WATCHMAN in\nexit\nip ips signature-definition\nsignature 2004 0\nstatus\nretired false\nenabled true\nexit\nengine\nevent-action produce-alert\nexit\nexit\nexit", why: "Signature 2004 recognises a ping question. A ping is not really an attack. But it is easy to send, so we can test our scanner without any danger." },
      { t: "The stranger sends a ping", img: "04-pass", hi: P(111, 132), show: F, do: ["Laptop0, Command Prompt."], cmd: "ping 192.168.1.100", why: "Four answers. The stranger notices nothing. But look at the router now.",
        flow: W(IN, "ICMP", ["Is a server there?", "Into the company, please.", "This looks like picture 2004. Alarm! Go on.", "A question for you."], "req", ["Laptop0", "Server0"]) },
      { t: "The alarm rings", img: "05-alarm", hi: C(261, 310), show: F, do: ["Look at the window of Router0."], why: "Four pings, four alarms. Read it like this: Sig:2004 is the picture, 203.0.113.66 is the sender, 192.168.1.100 is the target. This is what an IDS does: it reports, but it does not stop." },
      { t: "Now stop it", img: "06-deny", hi: C(158, 214), show: F, do: ["Add a second action to the signature. Press Enter at the question."], cmd: "ip ips signature-definition\nsignature 2004 0\nengine\nevent-action produce-alert\nevent-action deny-packet-inline\nexit\nexit\nexit\nend\nwrite", why: "Deny-packet-inline means: throw the message away on the way. The alarm stays on too. Now the IDS has become an IPS." },
      { t: "The ping gets stuck", img: "07-stopped", hi: P(209, 230), show: F, do: ["Laptop0, the same ping again."], cmd: "ping 192.168.1.100", why: "Above it still worked, below four times no answer. No access list was changed. The scanner alone has stopped it.",
        flow: W(IN.slice(0, 3), "ICMP", ["Is a server there?", "Picture 2004. Alarm, and into the bin!"], "req", ["Laptop0", "Server0"]) },
      { t: "Our own people can work", img: "08-inside", hi: P(111, 132), show: F, do: ["PC0, Command Prompt."], cmd: "ping 203.0.113.10", why: "It works. The scanner checks only what comes in from outside, and an answer is not a question. The first one was lost while the MAC address was searched." },
      { t: "Ask the scanner", img: "09-show", hi: C(277, 291), show: F, do: ["Router0, CLI."], cmd: "show ip ips all", why: "One signature is active. Above it you see the newest alarms. The router also raised an alarm for the messages that it threw away." },
      { t: "All alarms in one place", img: "10-syslog", hi: [570, 178, 488, 324], show: F, do: ["Server0, Services, SYSLOG.", "Save the router with write, and then the file."], why: "Every alarm also stands here, with time and sender. If somebody clears the router, the list on the server is still there. In a company one such server collects the alarms of all devices." }
    ],
    fix: [["The command ip ips is not known", "The router needs the security features. In Packet Tracer the 2811 knows them. A 2911 needs the licence securityk9 first."], ["No alarm comes", "Check that ip ips WATCHMAN in is on fa0/1, that signature 2004 is retired false and enabled true, and that you confirmed the changes with Enter."], ["The ping still passes after the change", "Perhaps the changes were not confirmed. Do step 6 again and press Enter at the question."], ["The server shows no alarms", "Check logging host 192.168.1.100, and that the service SYSLOG is on."]],
    quiz: ["After an update the IPS suddenly stops the messages of your own payment program. What do you do?", "This is a false alarm. Set this signature back to alarm only, or make an exception for this one program. Do not switch off the whole IPS. Then find out which part of the message fits the picture."],
    test: [
      { q: "What does an IPS look at that a simple list does not?", o: ["The colour of the cable", "The content of the message", "The name of the user"], a: 1, w: "It looks into the letter, not only at the envelope." },
      { q: "What is a signature here?", o: ["A picture of a known attack", "A name under a letter", "A password"], a: 0, w: "Every message is compared with it." },
      { q: "What is the difference between IDS and IPS?", o: ["There is none", "IDS reports, IPS also stops", "IDS is faster"], a: 1, w: "The IPS stands in the middle of the way." },
      { q: "Why do you start with the alarm only?", o: ["To see whether good messages are hit too", "Because it is cheaper", "Because stopping is forbidden"], a: 0, w: "Otherwise you would stop your own people." },
      { q: "Why do the alarms go to a server too?", o: ["So that they are not lost", "So that the PC is faster", "So that the ping works"], a: 0, w: "And all devices can be read in one place." }
    ],
    ask: [
      ["What is the difference between an IDS and an IPS?", "An IDS gets a copy of the traffic, for example from a mirror port, and only alerts. An IPS stands inline, so that it can drop packets before they reach the target."],
      ["What is a false positive, and what is a false negative?", "A false positive is an alarm for harmless traffic. A false negative is a real attack without an alarm. The second one is more dangerous, but too many of the first make people ignore alarms."],
      ["What is the difference between signature-based and anomaly-based detection?", "Signature-based compares with known patterns, it is exact but blind to new attacks. Anomaly-based learns what is normal and reports what differs, so it can find new attacks, but it gives more false alarms."],
      ["What does an IPS see in encrypted traffic?", "Only the outside: addresses, ports, sizes and some data of the handshake. To see the content you must decrypt at a gateway or use protection on the end device."],
      ["Why are many signatures retired on a router?", "Every active signature needs memory and processor time. You keep only those that fit your systems."],
      ["What are fail-open and fail-close?", "They say what happens when the IPS itself fails. Fail-open lets all traffic pass without a check, fail-close stops all traffic. It is a choice between availability and safety."]
    ],
    hi: {
      title: "Intrusion prevention (IPS)", goal: "Router संदेशों के अंदर देखे, चेतावनी दे, और फिर बुरे संदेश रोक दे।",
      example: "हवाई अड्डे पर गार्ड सिर्फ़ टिकट नहीं देखता। बैग भी scanner से गुज़रता है।", need: "Lab 70 का नेटवर्क",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Firewall लिफ़ाफ़ा देखता है: कौन भेज रहा है, किसको, और किस पोर्ट पर। पर बुरी चिट्ठी बिल्कुल सामान्य लिफ़ाफ़े में भी आ सकती है। Website का दरवाज़ा खुला हो, तो website पर हमला भी उसी दरवाज़े से आता है। किसी को चिट्ठी के अंदर भी देखना होगा।", w: ["लिफ़ाफ़ा: ठीक लगता है", "चिट्ठी: बुरी", "अंदर भी देखें"] },
        { t: "हवाई अड्डे का scanner", say: "हवाई अड्डा सोचिए। पहले गार्ड टिकट देखता है। यह firewall है। फिर आपका बैग scanner से गुज़रता है। वहाँ बैठे आदमी के पास मना की हुई चीज़ों की तस्वीरें हैं: चाकू, बोतल, कैंची। बैग में कुछ वैसा दिखे, तो घंटी बजती है।", w: ["टिकट: firewall", "बैग: scanner", "बुरी चीज़ों की तस्वीरें"] },
        { t: "Signature", say: "नेटवर्क में ऐसी तस्वीर को signature कहते हैं। वह बताती है कि जाना-पहचाना हमला कैसा दिखता है। Router हर संदेश को अपनी signature से मिलाता है। ये हज़ारों होती हैं, और हर हफ़्ते नई आती हैं। इसलिए इस सूची को update करना पड़ता है, जैसे virus scanner को।", w: ["संदेश", "Signature", "मिलता है?"] },
        { t: "चेतावनी या रोक?", say: "जवाब देने के दो तरीक़े हैं। IDS सिर्फ़ बताता है: अभी कुछ बुरा अंदर आया। IPS रास्ते के बीच में खड़ा होता है और संदेश फेंक देता है। शुरू में सिर्फ़ चेतावनी रखते हैं। चेतावनी सही निकले, तो रोक लगाते हैं। नहीं तो अच्छे लोग भी रुक जाएँगे।", w: ["IDS: सिर्फ़ बताता है", "IPS: रोक देता है", "पहले चेतावनी, फिर रोक"] },
        { t: "हमारी योजना", say: "हम बाहर वाले पोर्ट पर scanner चालू करते हैं। मना की हुई चीज़ के तौर पर कुछ बेख़तर लेते हैं: बाहर से आया ping। पहले router सिर्फ़ बताता है। फिर वह उसे रोकता है। सारी चेतावनियाँ हमारे server पर भी लिखी जाती हैं।", w: ["Scanner चालू करें", "Ping: चेतावनी", "Ping: रुक गया", "Server पर चेतावनियाँ"] }
      ],
      steps: [
        { t: "वही नेटवर्क", do: ["Lab 70 का नेटवर्क बिना firewall के लें और नए नाम से सेव करें।"], why: "बीच वाला router internet और कंपनी के बीच का हर संदेश देखता है। इसलिए scanner के लिए यही सही जगह है।" },
        { t: "Scanner तैयार करें", do: ["Router0, CLI। एक folder बनाएँ, घड़ी मिलाएँ, और scanner को नाम दें।", "बदलाव वाले सवाल पर Enter दबाएँ।"], why: "Retired true सारी signature सुला देता है, फिर हम सिर्फ़ छोटा basic समूह जगाते हैं। सब एक साथ router की memory के लिए बहुत ज़्यादा होंगी। घड़ी ज़रूरी है, क्योंकि हर चेतावनी पर समय लिखा होता है।" },
        { t: "पोर्ट पर लगाएँ, signature चुनें", do: ["बाहर वाले पोर्ट पर scanner चालू करें।", "Signature 2004 जगाएँ और उससे चेतावनी दिलवाएँ। सवाल पर Enter दबाएँ।"], why: "Signature 2004 ping का सवाल पहचानती है। Ping असल में हमला नहीं है। पर उसे भेजना आसान है, इसलिए हम बिना ख़तरे के scanner जाँच सकते हैं।" },
        { t: "अजनबी ping भेजता है", do: ["Laptop0, Command Prompt।"], why: "चार जवाब। अजनबी को कुछ पता नहीं चलता। पर अब router देखें।", say: ["क्या वहाँ कोई server है?", "कंपनी के अंदर, कृपया।", "यह तस्वीर 2004 जैसा है। चेतावनी! आगे जाओ।", "आपके लिए एक सवाल।"] },
        { t: "घंटी बजती है", do: ["Router0 की खिड़की देखें।"], why: "चार ping, चार चेतावनियाँ। ऐसे पढ़ें: Sig:2004 तस्वीर है, 203.0.113.66 भेजने वाला है, 192.168.1.100 निशाना है। IDS यही करता है: बताता है, पर रोकता नहीं।" },
        { t: "अब रोकें", do: ["Signature में दूसरा काम जोड़ें। सवाल पर Enter दबाएँ।"], why: "Deny-packet-inline का मतलब है: संदेश को रास्ते में ही फेंक दो। चेतावनी भी चालू रहती है। अब IDS, IPS बन गया।" },
        { t: "Ping अटक जाता है", do: ["Laptop0, वही ping फिर से।"], why: "ऊपर वह चल रहा था, नीचे चार बार कोई जवाब नहीं। कोई access list नहीं बदली। अकेले scanner ने रोका है।", say: ["क्या वहाँ कोई server है?", "तस्वीर 2004। चेतावनी, और कूड़ेदान में!"] },
        { t: "हमारे लोग काम कर सकते हैं", do: ["PC0, Command Prompt।"], why: "यह चलता है। Scanner सिर्फ़ बाहर से आने वाला देखता है, और जवाब, सवाल नहीं होता। पहला MAC पता ढूँढते समय खो गया।" },
        { t: "Scanner से पूछें", do: ["Router0, CLI।"], why: "एक signature चालू है। उसके ऊपर सबसे नई चेतावनियाँ हैं। जो संदेश router ने फेंके, उनकी भी उसने चेतावनी दी।" },
        { t: "सारी चेतावनियाँ एक जगह", do: ["Server0, Services, SYSLOG।", "Router को write से सेव करें, फिर फ़ाइल।"], why: "हर चेतावनी यहाँ भी है, समय और भेजने वाले के साथ। कोई router साफ़ कर दे, तब भी server पर सूची बची रहती है। कंपनी में ऐसा एक server सब डिवाइस की चेतावनियाँ जमा करता है।" }
      ],
      fix: [["ip ips command पहचाना नहीं जाता", "Router में security वाली सुविधाएँ चाहिए। Packet Tracer में 2811 इन्हें जानता है। 2911 को पहले securityk9 licence चाहिए।"], ["कोई चेतावनी नहीं आती", "देखें कि ip ips WATCHMAN in, fa0/1 पर है, signature 2004 पर retired false और enabled true है, और बदलाव Enter से पक्के किए।"], ["बदलाव के बाद भी ping चलता है", "शायद बदलाव पक्के नहीं हुए। क़दम 6 दोहराएँ और सवाल पर Enter दबाएँ।"], ["Server पर चेतावनी नहीं दिखती", "logging host 192.168.1.100 देखें, और यह भी कि SYSLOG service चालू है।"]],
      quiz: ["Update के बाद IPS अचानक आपके अपने payment program के संदेश रोकने लगता है। क्या करेंगे?", "यह ग़लत चेतावनी है। इस signature को वापस सिर्फ़ चेतावनी पर रखें, या इसी एक program के लिए छूट बनाएँ। पूरा IPS बंद न करें। फिर पता करें कि संदेश का कौन-सा हिस्सा तस्वीर से मिलता है।"],
      test: [
        { q: "IPS ऐसा क्या देखता है जो साधारण सूची नहीं देखती?", o: ["केबल का रंग", "संदेश के अंदर की बात", "User का नाम"], w: "वह सिर्फ़ लिफ़ाफ़ा नहीं, चिट्ठी भी देखता है।" },
        { q: "यहाँ signature क्या है?", o: ["जाने-पहचाने हमले की तस्वीर", "चिट्ठी के नीचे नाम", "पासवर्ड"], w: "हर संदेश को इससे मिलाया जाता है।" },
        { q: "IDS और IPS में क्या फ़र्क़ है?", o: ["कोई नहीं", "IDS बताता है, IPS रोकता भी है", "IDS तेज़ है"], w: "IPS रास्ते के बीच में खड़ा होता है।" },
        { q: "शुरू में सिर्फ़ चेतावनी क्यों रखते हैं?", o: ["ताकि दिखे कि अच्छे संदेश तो नहीं फँसते", "क्योंकि वह सस्ता है", "क्योंकि रोकना मना है"], w: "नहीं तो आप अपने ही लोगों को रोक देंगे।" },
        { q: "चेतावनियाँ server पर भी क्यों जाती हैं?", o: ["ताकि वे खो न जाएँ", "ताकि PC तेज़ हो", "ताकि ping चले"], w: "और सब डिवाइस एक जगह पढ़े जा सकते हैं।" }
      ],
      ask: [
        ["IDS और IPS में क्या फ़र्क़ है?", "IDS को traffic की नक़ल मिलती है, जैसे mirror port से, और वह सिर्फ़ चेतावनी देता है। IPS रास्ते के बीच में होता है, इसलिए packet को निशाने तक पहुँचने से पहले फेंक सकता है।"],
        ["False positive और false negative क्या हैं?", "False positive है बेख़तर traffic पर चेतावनी। False negative है असली हमला, पर चेतावनी नहीं। दूसरा ज़्यादा ख़तरनाक है, पर पहला बहुत हो, तो लोग चेतावनी पर ध्यान देना छोड़ देते हैं।"],
        ["Signature-based और anomaly-based में क्या फ़र्क़ है?", "Signature-based जाने-पहचाने नमूनों से मिलाता है, सटीक है पर नए हमले नहीं देखता। Anomaly-based सीखता है कि सामान्य क्या है और अलग चीज़ बताता है, इसलिए नए हमले पकड़ सकता है, पर ग़लत चेतावनियाँ ज़्यादा देता है।"],
        ["Encrypted traffic में IPS क्या देख पाता है?", "सिर्फ़ बाहर का: पते, port, आकार और handshake की कुछ बातें। अंदर देखने के लिए gateway पर खोलना पड़ता है, या कंप्यूटर पर ही सुरक्षा रखनी पड़ती है।"],
        ["Router पर बहुत-सी signature retired क्यों रखते हैं?", "हर चालू signature को memory और processor चाहिए। सिर्फ़ वही रखते हैं जो आपके सिस्टम के काम की हों।"],
        ["Fail-open और fail-close क्या हैं?", "ये बताते हैं कि IPS ख़ुद ख़राब हो जाए, तो क्या हो। Fail-open सब कुछ बिना जाँच के जाने देता है, fail-close सब रोक देता है। यह चलते रहने और सुरक्षा के बीच का चुनाव है।"]
      ]
    },
    bn: {
      title: "Intrusion prevention (IPS)", goal: "Router বার্তার ভেতরে দেখুক, সতর্ক করুক, আর তারপর খারাপগুলি আটকাক।",
      example: "বিমানবন্দরে প্রহরী শুধু টিকিট দেখে না। ব্যাগও scanner দিয়ে যায়।", need: "Lab 70-এর নেটওয়ার্ক",
      idea: [
        { t: "এটি কেন দরকার?", say: "Firewall খামটি দেখে: কে পাঠায়, কাকে, আর কোন পোর্টে। কিন্তু খারাপ চিঠি একদম সাধারণ খামেও আসতে পারে। Website-এর দরজা খোলা থাকলে website-এর উপর আক্রমণও ওই দরজা দিয়েই আসে। কাউকে চিঠির ভেতরটাও দেখতে হবে।", w: ["খাম: ঠিকই লাগে", "চিঠি: খারাপ", "ভেতরেও দেখুন"] },
        { t: "বিমানবন্দরের scanner", say: "বিমানবন্দরের কথা ভাবুন। প্রথমে প্রহরী টিকিট দেখে। এটি firewall। তারপর আপনার ব্যাগ scanner দিয়ে যায়। সেখানে যে বসে, তার কাছে নিষিদ্ধ জিনিসের ছবি আছে: ছুরি, বোতল, কাঁচি। ব্যাগে তেমন কিছু দেখা গেলে ঘণ্টা বাজে।", w: ["টিকিট: firewall", "ব্যাগ: scanner", "খারাপ জিনিসের ছবি"] },
        { t: "Signature", say: "নেটওয়ার্কে এমন ছবিকে বলে signature। চেনা আক্রমণ কেমন দেখায়, এটি তা বলে। Router প্রতিটি বার্তা নিজের signature-এর সঙ্গে মেলায়। এগুলি হাজার হাজার, আর প্রতি সপ্তাহে নতুন আসে। তাই তালিকাটি update করতে হয়, virus scanner-এর মতো।", w: ["বার্তা", "Signature", "মেলে?"] },
        { t: "সতর্ক করা, না আটকানো?", say: "সাড়া দেওয়ার দুটি উপায়। IDS শুধু জানায়: এইমাত্র খারাপ কিছু ঢুকল। IPS পথের মাঝে দাঁড়ায় আর বার্তাটি ফেলে দেয়। শুরুতে শুধু সতর্কতা রাখা হয়। সতর্কতা ঠিক হলে আটকানো চালু করা হয়। নইলে ভালো মানুষও আটকে যাবে।", w: ["IDS: শুধু জানায়", "IPS: আটকায়", "আগে সতর্কতা, পরে আটকানো"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা বাইরের পোর্টে scanner চালু করি। নিষিদ্ধ জিনিস হিসেবে নিরীহ কিছু নিই: বাইরে থেকে আসা ping। প্রথমে router শুধু জানায়। তারপর সে তা আটকায়। সব সতর্কতা আমাদের server-এও লেখা হয়।", w: ["Scanner চালু করুন", "Ping: সতর্কতা", "Ping: আটকে গেল", "Server-এ সতর্কতা"] }
      ],
      steps: [
        { t: "একই নেটওয়ার্ক", do: ["Lab 70-এর নেটওয়ার্ক firewall ছাড়া নিয়ে নতুন নামে সেভ করুন।"], why: "মাঝের router internet আর কোম্পানির মাঝের প্রতিটি বার্তা দেখে। তাই scanner-এর জন্য এটিই ঠিক জায়গা।" },
        { t: "Scanner তৈরি করুন", do: ["Router0, CLI। একটি folder বানান, ঘড়ি মেলান, আর scanner-কে নাম দিন।", "বদলের প্রশ্নে Enter চাপুন।"], why: "Retired true সব signature ঘুম পাড়ায়, তারপর আমরা শুধু ছোট basic দলটি জাগাই। সব একসঙ্গে router-এর memory-র জন্য বেশি হবে। ঘড়ি জরুরি, কারণ প্রতিটি সতর্কতায় সময় লেখা থাকে।" },
        { t: "পোর্টে লাগান, signature বাছুন", do: ["বাইরের পোর্টে scanner চালু করুন।", "Signature 2004 জাগিয়ে তা দিয়ে সতর্ক করান। প্রশ্নে Enter চাপুন।"], why: "Signature 2004 ping-এর প্রশ্ন চেনে। Ping আসলে আক্রমণ নয়। কিন্তু পাঠানো সহজ, তাই বিপদ ছাড়াই scanner পরীক্ষা করা যায়।" },
        { t: "অচেনা লোক ping পাঠায়", do: ["Laptop0, Command Prompt।"], why: "চারটি উত্তর। অচেনা লোক কিছুই টের পায় না। কিন্তু এবার router দেখুন।", say: ["ওখানে কি কোনো server আছে?", "কোম্পানির ভেতরে, দয়া করে।", "এটি ছবি 2004-এর মতো। সতর্কতা! যাও।", "আপনার জন্য একটি প্রশ্ন।"] },
        { t: "ঘণ্টা বাজে", do: ["Router0-র জানালা দেখুন।"], why: "চারটি ping, চারটি সতর্কতা। এভাবে পড়ুন: Sig:2004 হলো ছবি, 203.0.113.66 প্রেরক, 192.168.1.100 লক্ষ্য। IDS এটিই করে: জানায়, কিন্তু আটকায় না।" },
        { t: "এবার আটকান", do: ["Signature-এ দ্বিতীয় কাজ যোগ করুন। প্রশ্নে Enter চাপুন।"], why: "Deny-packet-inline মানে: বার্তাটি পথেই ফেলে দাও। সতর্কতাও চালু থাকে। এখন IDS হয়ে গেল IPS।" },
        { t: "Ping আটকে যায়", do: ["Laptop0, একই ping আবার।"], why: "উপরে এটি চলছিল, নিচে চারবারই উত্তর নেই। কোনো access list বদলানো হয়নি। একা scanner-ই আটকেছে।", say: ["ওখানে কি কোনো server আছে?", "ছবি 2004। সতর্কতা, আর সোজা ডাস্টবিনে!"] },
        { t: "আমাদের লোক কাজ করতে পারে", do: ["PC0, Command Prompt।"], why: "এটি চলে। Scanner শুধু বাইরে থেকে যা আসে তা দেখে, আর উত্তর তো প্রশ্ন নয়। প্রথমটি MAC ঠিকানা খোঁজার সময় হারিয়েছে।" },
        { t: "Scanner-কে জিজ্ঞেস করুন", do: ["Router0, CLI।"], why: "একটি signature চালু আছে। তার উপরে সবচেয়ে নতুন সতর্কতা। Router যে বার্তাগুলি ফেলেছে, তার জন্যও সতর্ক করেছে।" },
        { t: "সব সতর্কতা এক জায়গায়", do: ["Server0, Services, SYSLOG।", "write দিয়ে router সেভ করুন, তারপর ফাইল।"], why: "প্রতিটি সতর্কতা এখানেও আছে, সময় আর প্রেরক সহ। কেউ router মুছে দিলেও server-এ তালিকা থেকে যায়। কোম্পানিতে এমন একটি server সব ডিভাইসের সতর্কতা জমা করে।" }
      ],
      fix: [["ip ips command চেনে না", "Router-এ security সুবিধা লাগে। Packet Tracer-এ 2811 এটি চেনে। 2911-এর আগে securityk9 licence লাগে।"], ["কোনো সতর্কতা আসে না", "দেখুন ip ips WATCHMAN in আছে fa0/1-এ, signature 2004-এ retired false আর enabled true আছে, আর বদলগুলি Enter দিয়ে পাকা করেছেন।"], ["বদলের পরেও ping চলে", "হয়তো বদল পাকা হয়নি। ধাপ 6 আবার করুন আর প্রশ্নে Enter চাপুন।"], ["Server-এ সতর্কতা দেখা যায় না", "logging host 192.168.1.100 দেখুন, আর SYSLOG service চালু আছে কি না।"]],
      quiz: ["Update-এর পরে IPS হঠাৎ আপনার নিজের payment program-এর বার্তা আটকাচ্ছে। কী করবেন?", "এটি ভুল সতর্কতা। এই signature-কে আবার শুধু সতর্কতায় রাখুন, বা এই একটি program-এর জন্য ছাড় দিন। পুরো IPS বন্ধ করবেন না। তারপর খুঁজুন বার্তার কোন অংশ ছবির সঙ্গে মেলে।"],
      test: [
        { q: "IPS এমন কী দেখে যা সাধারণ তালিকা দেখে না?", o: ["কেবলের রং", "বার্তার ভেতরের কথা", "User-এর নাম"], w: "সে শুধু খাম নয়, চিঠিও দেখে।" },
        { q: "এখানে signature কী?", o: ["চেনা আক্রমণের ছবি", "চিঠির নিচে নাম", "পাসওয়ার্ড"], w: "প্রতিটি বার্তা এর সঙ্গে মেলানো হয়।" },
        { q: "IDS আর IPS-এর তফাত কী?", o: ["কিছুই না", "IDS জানায়, IPS আটকায়ও", "IDS দ্রুত"], w: "IPS পথের মাঝে দাঁড়ায়।" },
        { q: "শুরুতে শুধু সতর্কতা রাখা হয় কেন?", o: ["ভালো বার্তাও ধরা পড়ে কি না দেখতে", "কারণ এটি সস্তা", "কারণ আটকানো মানা"], w: "নইলে নিজের লোককেই আটকে দেবেন।" },
        { q: "সতর্কতা server-এও যায় কেন?", o: ["যাতে হারিয়ে না যায়", "যাতে PC দ্রুত হয়", "যাতে ping চলে"], w: "আর সব ডিভাইস এক জায়গায় পড়া যায়।" }
      ],
      ask: [
        ["IDS আর IPS-এর তফাত কী?", "IDS traffic-এর নকল পায়, যেমন mirror port থেকে, আর শুধু সতর্ক করে। IPS পথের মাঝে থাকে, তাই packet লক্ষ্যে পৌঁছানোর আগেই ফেলে দিতে পারে।"],
        ["False positive আর false negative কী?", "False positive হলো নিরীহ traffic-এ সতর্কতা। False negative হলো আসল আক্রমণ, কিন্তু সতর্কতা নেই। দ্বিতীয়টি বেশি বিপজ্জনক, তবে প্রথমটি বেশি হলে মানুষ সতর্কতা দেখাই ছেড়ে দেয়।"],
        ["Signature-based আর anomaly-based-এর তফাত কী?", "Signature-based চেনা নমুনার সঙ্গে মেলায়, নিখুঁত কিন্তু নতুন আক্রমণ দেখে না। Anomaly-based শেখে স্বাভাবিক কী আর আলাদা কিছু হলে জানায়, তাই নতুন আক্রমণ ধরতে পারে, তবে ভুল সতর্কতা বেশি দেয়।"],
        ["Encrypted traffic-এ IPS কী দেখতে পায়?", "শুধু বাইরেটা: ঠিকানা, port, আকার আর handshake-এর কিছু তথ্য। ভেতর দেখতে gateway-তে খুলতে হয়, বা কম্পিউটারেই সুরক্ষা রাখতে হয়।"],
        ["Router-এ অনেক signature retired রাখা হয় কেন?", "প্রতিটি চালু signature-এর memory আর processor লাগে। শুধু সেগুলিই রাখা হয় যা আপনার সিস্টেমে কাজে লাগে।"],
        ["Fail-open আর fail-close কী?", "IPS নিজে খারাপ হলে কী হবে, এগুলি তা বলে। Fail-open যাচাই ছাড়াই সব যেতে দেয়, fail-close সব আটকে দেয়। এটি চালু থাকা আর নিরাপত্তার মধ্যে বেছে নেওয়া।"]
      ]
    }
  };
}
