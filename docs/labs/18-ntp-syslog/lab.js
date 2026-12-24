{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", R1 = "00D0.97D7.A501", IR = "192.168.1.1", IS = "192.168.1.5", E = "%LINK-5-CHANGED";
  window.LAB = {
    title: "NTP and Syslog",
    goal: "Give the router the right time, and collect its messages in one place.",
    example: "A guard writes every event in a book: what happened and at what time. Syslog is the book. NTP is the clock on the wall.",
    need: "The finished network of Lab 17. No new device",
    file: "18-ntp-syslog.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: "0040.0B04.5585" }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: "00D0.5891.E0C3" }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "In the night a part of the network stopped. In the morning everybody asks: what happened, and when? The router did write a message. But its clock says the year 1993, and after a restart the message is gone. So nobody can find the answer.", w: ["What happened?", "Wrong clock: 1993", "The messages are gone"],
        draw: [{ k: "router", x: 320, y: 170, t: "Router0", at: .3 }, { k: "say", x: 320, y: 80, t: 0, at: 3 }, { k: "row", x: 200, y: 270, no: true, t: 1, at: 8 }, { k: "row", x: 200, y: 335, no: true, t: 2, at: 11 }] },
      { t: "The guard and the book", say: "A guard sits at the gate of a school. Every event goes into a book: 9:02, a red car came in. 9:05, the car left. The book is useful only because of the time. And the time is right only because the guard looks at a good clock.", w: ["The book", "9:02 A red car came in", "9:05 The car left"],
        draw: [{ k: "win", x: 370, y: 190, w: 420, h: 220, t: 0, at: .4 }, { k: "phone", x: 90, y: 190, t: "", z: 1.1, at: .2 }, { k: "text", x: 370, y: 180, t: 1, at: 4 }, { k: "text", x: 370, y: 230, t: 2, at: 7 }] },
      { t: "NTP: the clock", say: "NTP means Network Time Protocol. One server knows the right time. All routers, switches and PCs ask it again and again, and correct their own clocks. So every device in the network has the same time.", w: ["What time is it?", "9:02:16, 24 December"],
        draw: [{ k: "router", x: 110, y: 210, t: "Router0", at: .2 }, { k: "server", x: 540, y: 200, t: "Server0", at: .4 }, { k: "say", x: 150, y: 90, t: 0, at: 5 }, { k: "go", icon: "letter", x: 205, y: 185, x2: 465, y2: 185, at: 5.5 }, { k: "say", x: 480, y: 80, t: 1, at: 9 }, { k: "go", icon: "letter", x: 465, y: 245, x2: 205, y2: 245, at: 9.5 }] },
      { t: "Syslog: the book", say: "Syslog is the language for log messages. When something happens, the router sends a short message to the server. The server writes it into a list. Even if the router breaks, the list is safe, and one server can keep the messages of a hundred devices.", w: ["Port is down", "The list on the server"],
        draw: [{ k: "router", x: 110, y: 200, t: "Router0", at: .2 }, { k: "server", x: 540, y: 190, t: "Server0", at: .4 }, { k: "say", x: 130, y: 90, t: 0, at: 4 }, { k: "go", icon: "letter", x: 205, y: 190, x2: 465, y2: 190, at: 5 }, { k: "text", x: 500, y: 330, t: 1, at: 7.5 }] },
      { t: "How serious is it?", say: "Every message has a number from 0 to 7. A small number means big trouble. Zero is an emergency. Seven is only a detail for experts. In the message LINK 5 CHANGED the 5 means: good to know, but no danger.", w: ["0: emergency", "3: error", "5: notice", "7: details"],
        draw: [{ k: "row", x: 200, y: 85, no: true, t: 0, at: 5 }, { k: "row", x: 200, y: 162, no: true, t: 1, at: 6 }, { k: "row", x: 200, y: 239, t: 2, at: 11 }, { k: "row", x: 200, y: 316, t: 3, at: 12 }] },
      { t: "Our plan", say: "We look at the wrong clock, correct it with NTP, send the messages to the server, and then turn a port off and on to see it in the book.", w: ["See the wrong clock", "Set NTP and Syslog", "Wait until the clock is right", "Turn a port off, read the list"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 17", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 17.", "Choose File, Save As and give it a new name."], why: "The same server will now be the clock and the book." },
      { t: "Look at the clock of the router", img: "02-clock", hi: [414, 582, 237, 39], show: FULL, do: ["Open the CLI of the router.", "Type the commands."], cmd: "enable\nshow clock", why: "The router thinks it is 1 March 1993. The star at the start of the line means: I am not sure about this time." },
      { t: "Check the clock of the server", img: "03-ntp", hi: [555, 121, 513, 145], show: FULL, do: ["Click Server0, Services, NTP.", "Check that the service is On.", "Look at the date and the time."], why: "The server takes the time from your computer, so it is right. Now it can tell the time to others." },
      { t: "Set NTP and Syslog on the router", img: "04-settings", hi: [414, 428, 621, 191], show: FULL, do: ["Type the commands."], cmd: "configure terminal\nntp server 192.168.1.5\nservice timestamps log datetime msec\nlogging host 192.168.1.5\nend\nwrite memory", why: "Line 2 says where the clock is. Line 3 puts the date and time on every message. Line 4 says where the book is." },
      { t: "Not yet", img: "05-not-yet", hi: [414, 470, 639, 151], show: FULL, do: ["Type the commands."], cmd: "show clock\nshow ntp status", why: "Clock is unsynchronized. This is normal. The router asks several times before it trusts a clock. Give it some minutes.",
        flow: [["Router0", "Switch0", "NTP", "What time is it, please?", "req", ["Router0", "Server0", "Time?"], [R1, S, 255, IR, IS]], ["Switch0", "Server0", "NTP", "The router wants to know the time.", "req", ["Router0", "Server0", "Time?"], [R1, S, 255, IR, IS]], ["Server0", "Switch0", "NTP", "It is 24 December 2026.", "rep", ["Server0", "Router0", "24 Dec 2026"], [S, R1, 128, IS, IR]], ["Switch0", "Router0", "NTP", "Now correct your clock.", "rep", ["Server0", "Router0", "24 Dec 2026"], [S, R1, 128, IS, IR]]] },
      { t: "The clock is right", img: "06-in-step", hi: [414, 470, 621, 151], show: FULL, do: ["Click the fast forward button in the main window several times and wait one minute.", "Open the router again and type the same commands."], cmd: "show clock\nshow ntp status", why: "The star is gone and the date is right. The status says: Clock is synchronized. Some other numbers in this list are not realistic in Packet Tracer, so read only the first line." },
      { t: "Make something happen", img: "07-port", hi: [414, 330, 643, 247], show: FULL, do: ["Turn a port off.", "Wait a moment and turn it on again."], cmd: "configure terminal\ninterface gig0/1\nshutdown\nno shutdown\nend", why: "Every change makes a message, now with the right date and time. PC1 has no network for a moment. So never try this on a real router while people work." },
      { t: "Read the book", img: "08-syslog", hi: [566, 172, 491, 245], show: FULL, do: ["On the server open Services, SYSLOG.", "Compare the times in the first two lines with the others."], why: "The server has all messages. The first two came before NTP worked and say 1993. The others show the real time. This is why the clock comes first.",
        flow: [["Router0", "Switch0", "SYSLOG", "Port 0/1 changed.", "req", ["Router0", "Server0", E], [R1, S, 255, IR, IS]], ["Switch0", "Server0", "SYSLOG", "Please write it in the book.", "req", ["Router0", "Server0", E], [R1, S, 255, IR, IS]]] }
    ],
    fix: [["The clock stays on 1993", "Wait longer or move the time forward. Then check with ping 192.168.1.5 and look at the address in the ntp server command."], ["The list on the server is empty", "Check that the SYSLOG service is On and that the logging host address is right. Then make a new event. Old messages are not sent again."], ["The messages have no date", "Type service timestamps log datetime msec on the router."]],
    quiz: ["Your boss also wants the messages of Switch0 on the server, with the right time. What do you type?", "First the switch needs an IP address on interface vlan 1. Then use the same three lines: ntp server 192.168.1.5, service timestamps log datetime msec and logging host 192.168.1.5. If a switch does not know one of the commands, type a question mark to see what it offers."],
    test: [
      { q: "What does NTP do?", o: ["It copies files", "It gives all devices the same right time", "It sends email"], a: 1, w: "The T in NTP stands for time." },
      { q: "Where do the messages go with logging host?", o: ["To every PC", "To the printer", "To the Syslog server"], a: 2, w: "One server keeps the messages of all devices." },
      { q: "Which message is the most serious?", o: ["Level 0", "Level 5", "Level 7"], a: 0, w: "A small number means big trouble." },
      { q: "What does the star before the time in show clock mean?", o: ["The time is perfect", "The router is not sure about the time", "It is night"], a: 1, w: "After NTP works, the star goes away." },
      { q: "Why should the clock be set first?", o: ["Without the right time the messages are hard to use", "The router starts faster", "The server costs less"], a: 0, w: "You want to know what happened and when." }
    ],
    ask: [
      ["Which ports do NTP and Syslog use?", "NTP uses UDP 123. Syslog uses UDP 514."],
      ["What is a stratum in NTP?", "The distance from an exact clock. Stratum 1 is joined directly to one, for example an atomic clock or GPS. Stratum 16 means not synchronized."],
      ["Name the eight Syslog levels.", "0 emergency, 1 alert, 2 critical, 3 error, 4 warning, 5 notification, 6 informational, 7 debugging."],
      ["What does the command logging trap warnings do?", "The device sends only messages of level 4 and more serious ones, so 0 to 4, to the server."],
      ["Why is a central log server important for security?", "An attacker can delete the messages on one device, but not so easily on another server. And with the same time everywhere, events on many devices can be put in order."]
    ],
    hi: {
      title: "NTP और Syslog", goal: "Router को सही समय दें और उसके संदेश एक जगह इकट्ठा करें।",
      example: "चौकीदार हर घटना किताब में लिखता है: क्या हुआ और कितने बजे। Syslog वह किताब है। NTP दीवार की घड़ी है।", need: "Lab 17 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "रात में नेटवर्क का एक हिस्सा रुक गया। सुबह सब पूछते हैं: क्या हुआ, और कब? Router ने संदेश तो लिखा था। पर उसकी घड़ी साल 1993 बताती है, और फिर से चालू होने पर संदेश मिट गया। इसलिए जवाब किसी को नहीं मिलता।", w: ["क्या हुआ?", "ग़लत घड़ी: 1993", "संदेश मिट गए"] },
        { t: "चौकीदार और किताब", say: "स्कूल के गेट पर एक चौकीदार बैठा है। हर घटना किताब में लिखी जाती है: 9:02 पर एक लाल कार आई। 9:05 पर कार चली गई। किताब समय की वजह से ही काम की है। और समय सही इसलिए है, क्योंकि चौकीदार अच्छी घड़ी देखता है।", w: ["किताब", "9:02 लाल कार आई", "9:05 कार चली गई"] },
        { t: "NTP: घड़ी", say: "NTP का मतलब है Network Time Protocol। एक server को सही समय मालूम है। सारे router, switch और PC उससे बार-बार पूछते हैं और अपनी घड़ी ठीक करते हैं। इस तरह नेटवर्क के हर डिवाइस में एक ही समय रहता है।", w: ["कितने बजे हैं?", "9:02:16, 24 दिसंबर"] },
        { t: "Syslog: किताब", say: "Syslog, log संदेशों की भाषा है। कुछ होता है, तो router server को एक छोटा संदेश भेजता है। Server उसे सूची में लिख लेता है। Router ख़राब हो जाए, तब भी सूची सुरक्षित रहती है, और एक server सौ डिवाइस के संदेश रख सकता है।", w: ["पोर्ट बंद हुआ", "Server की सूची"] },
        { t: "बात कितनी गंभीर है?", say: "हर संदेश पर 0 से 7 तक का एक नंबर होता है। छोटा नंबर यानी बड़ी मुसीबत। 0 आपातकाल है। 7 सिर्फ़ जानकारों के लिए बारीक़ी है। LINK 5 CHANGED संदेश में 5 का मतलब है: जानना अच्छा है, पर ख़तरा नहीं।", w: ["0: आपातकाल", "3: ग़लती", "5: सूचना", "7: बारीक़ी"] },
        { t: "हमारी योजना", say: "हम ग़लत घड़ी देखेंगे, NTP से उसे ठीक करेंगे, संदेश server को भेजेंगे, और फिर एक पोर्ट बंद और चालू करके उसे किताब में देखेंगे।", w: ["ग़लत घड़ी देखें", "NTP और Syslog सेट करें", "घड़ी सही होने तक रुकें", "पोर्ट बंद करें, सूची पढ़ें"] }
      ],
      steps: [
        { t: "Lab 17 का नेटवर्क खोलें", do: ["Lab 17 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "वही server अब घड़ी भी होगा और किताब भी।" },
        { t: "Router की घड़ी देखें", do: ["Router का CLI खोलें।", "कमांड लिखें।"], why: "Router सोचता है कि आज 1 मार्च 1993 है। लाइन की शुरुआत में तारे का मतलब है: मुझे इस समय पर भरोसा नहीं है।" },
        { t: "Server की घड़ी जाँचें", do: ["Server0, Services, NTP पर क्लिक करें।", "देखें कि service On है।", "तारीख़ और समय देखें।"], why: "Server समय आपके कंप्यूटर से लेता है, इसलिए वह सही है। अब वह दूसरों को समय बता सकता है।" },
        { t: "Router पर NTP और Syslog सेट करें", do: ["कमांड लिखें।"], why: "लाइन 2 बताती है कि घड़ी कहाँ है। लाइन 3 हर संदेश पर तारीख़ और समय लगाती है। लाइन 4 बताती है कि किताब कहाँ है।" },
        { t: "अभी नहीं", do: ["कमांड लिखें।"], why: "Clock is unsynchronized। यह सामान्य है। किसी घड़ी पर भरोसा करने से पहले router कई बार पूछता है। उसे कुछ मिनट दें।", say: ["कृपया बताइए, कितने बजे हैं?", "Router समय जानना चाहता है।", "आज 24 दिसंबर 2026 है।", "अब अपनी घड़ी ठीक करें।"] },
        { t: "घड़ी सही है", do: ["मुख्य विंडो में fast forward बटन कई बार दबाएँ और एक मिनट रुकें।", "Router फिर खोलें और वही कमांड लिखें।"], why: "तारा चला गया और तारीख़ सही है। Status कहता है: Clock is synchronized। इस सूची के कुछ दूसरे नंबर Packet Tracer में असली जैसे नहीं हैं, इसलिए सिर्फ़ पहली लाइन पढ़ें।" },
        { t: "कुछ होने दें", do: ["एक पोर्ट बंद करें।", "थोड़ा रुकें और उसे फिर चालू करें।"], why: "हर बदलाव एक संदेश बनाता है, अब सही तारीख़ और समय के साथ। PC1 का नेटवर्क थोड़ी देर के लिए चला जाता है। इसलिए असली router पर लोगों के काम के समय यह कभी न करें।" },
        { t: "किताब पढ़ें", do: ["Server पर Services, SYSLOG खोलें।", "पहली दो लाइनों का समय बाक़ी लाइनों से मिलाएँ।"], why: "सारे संदेश server के पास हैं। पहले दो NTP चलने से पहले आए और 1993 बताते हैं। बाक़ी में असली समय है। इसीलिए घड़ी पहले ठीक करते हैं।", say: ["पोर्ट 0/1 बदल गया।", "कृपया इसे किताब में लिखें।"] }
      ],
      fix: [["घड़ी 1993 पर ही रहती है", "थोड़ा और रुकें या समय आगे बढ़ाएँ। फिर ping 192.168.1.5 से जाँचें और ntp server कमांड का पता देखें।"], ["Server की सूची ख़ाली है", "देखें कि SYSLOG service On है और logging host का पता सही है। फिर कोई नई घटना करें। पुराने संदेश दोबारा नहीं भेजे जाते।"], ["संदेशों पर तारीख़ नहीं है", "Router पर service timestamps log datetime msec लिखें।"]],
      quiz: ["आपके boss Switch0 के संदेश भी server पर चाहते हैं, सही समय के साथ। क्या लिखेंगे?", "पहले switch को interface vlan 1 पर IP पता चाहिए। फिर वही तीन लाइनें: ntp server 192.168.1.5, service timestamps log datetime msec और logging host 192.168.1.5। कोई switch किसी कमांड को न पहचाने, तो प्रश्न चिह्न लिखकर देखें कि उसमें क्या-क्या है।"],
      test: [
        { q: "NTP क्या करता है?", o: ["फ़ाइलें कॉपी करता है", "सब डिवाइस को एक ही सही समय देता है", "Email भेजता है"], w: "NTP का T यानी time।" },
        { q: "logging host से संदेश कहाँ जाते हैं?", o: ["हर PC पर", "Printer पर", "Syslog server पर"], w: "एक server सारे डिवाइस के संदेश रखता है।" },
        { q: "सबसे गंभीर संदेश कौन-सा है?", o: ["Level 0", "Level 5", "Level 7"], w: "छोटा नंबर यानी बड़ी मुसीबत।" },
        { q: "show clock में समय से पहले तारे का क्या मतलब है?", o: ["समय बिल्कुल सही है", "Router को समय पर भरोसा नहीं है", "रात है"], w: "NTP चलने के बाद तारा चला जाता है।" },
        { q: "घड़ी पहले क्यों ठीक करनी चाहिए?", o: ["सही समय के बिना संदेश कम काम आते हैं", "Router जल्दी चालू होता है", "Server सस्ता पड़ता है"], w: "हम जानना चाहते हैं कि क्या हुआ और कब हुआ।" }
      ],
      ask: [
        ["NTP और Syslog कौन-से पोर्ट इस्तेमाल करते हैं?", "NTP UDP 123। Syslog UDP 514।"],
        ["NTP में stratum क्या है?", "सटीक घड़ी से दूरी। Stratum 1 सीधे ऐसी घड़ी से जुड़ा होता है, जैसे atomic clock या GPS। Stratum 16 का मतलब है synchronized नहीं।"],
        ["Syslog के आठ level बताइए।", "0 emergency, 1 alert, 2 critical, 3 error, 4 warning, 5 notification, 6 informational, 7 debugging।"],
        ["logging trap warnings कमांड क्या करती है?", "डिवाइस server को सिर्फ़ level 4 और उससे गंभीर संदेश भेजता है, यानी 0 से 4 तक।"],
        ["सुरक्षा के लिए एक केंद्रीय log server क्यों ज़रूरी है?", "हमलावर एक डिवाइस के संदेश मिटा सकता है, पर दूसरे server पर उतनी आसानी से नहीं। और सब जगह एक ही समय हो, तो कई डिवाइस की घटनाएँ क्रम में रखी जा सकती हैं।"]
      ]
    },
    bn: {
      title: "NTP ও Syslog", goal: "Router-কে সঠিক সময় দিন আর তার বার্তাগুলো এক জায়গায় জমা করুন।",
      example: "পাহারাদার প্রতিটি ঘটনা খাতায় লেখেন: কী হলো আর কখন হলো। Syslog হলো সেই খাতা। NTP হলো দেয়ালের ঘড়ি।", need: "Lab 17-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "রাতে নেটওয়ার্কের একটি অংশ থেমে গেল। সকালে সবাই জানতে চায়: কী হলো, আর কখন? Router একটি বার্তা লিখেছিল। কিন্তু তার ঘড়ি বলে সাল 1993, আর আবার চালু হওয়ার পরে বার্তাটি মুছে গেছে। তাই উত্তর কেউ পায় না।", w: ["কী হয়েছিল?", "ভুল ঘড়ি: 1993", "বার্তাগুলো মুছে গেছে"] },
        { t: "পাহারাদার আর খাতা", say: "স্কুলের গেটে একজন পাহারাদার বসে আছেন। প্রতিটি ঘটনা খাতায় লেখা হয়: 9:02-এ একটি লাল গাড়ি এল। 9:05-এ গাড়িটি চলে গেল। সময় লেখা আছে বলেই খাতাটি কাজের। আর সময় ঠিক, কারণ পাহারাদার ভালো একটি ঘড়ি দেখেন।", w: ["খাতা", "9:02 লাল গাড়ি এল", "9:05 গাড়ি চলে গেল"] },
        { t: "NTP: ঘড়ি", say: "NTP মানে Network Time Protocol। একটি server সঠিক সময় জানে। সব router, switch আর PC বারবার তাকে জিজ্ঞেস করে আর নিজের ঘড়ি ঠিক করে। এভাবে নেটওয়ার্কের প্রতিটি ডিভাইসে একই সময় থাকে।", w: ["কটা বাজে?", "9:02:16, 24 ডিসেম্বর"] },
        { t: "Syslog: খাতা", say: "Syslog হলো log বার্তার ভাষা। কিছু ঘটলে router server-কে ছোট একটি বার্তা পাঠায়। Server সেটি তালিকায় লিখে রাখে। Router নষ্ট হলেও তালিকা নিরাপদ থাকে, আর একটি server একশো ডিভাইসের বার্তা রাখতে পারে।", w: ["পোর্ট বন্ধ হয়েছে", "Server-এর তালিকা"] },
        { t: "ব্যাপারটি কত গুরুতর?", say: "প্রতিটি বার্তায় 0 থেকে 7 পর্যন্ত একটি নম্বর থাকে। ছোট নম্বর মানে বড় বিপদ। 0 মানে জরুরি অবস্থা। 7 শুধু বিশেষজ্ঞদের জন্য খুঁটিনাটি। LINK 5 CHANGED বার্তায় 5-এর মানে: জেনে রাখা ভালো, কিন্তু বিপদ নেই।", w: ["0: জরুরি অবস্থা", "3: ভুল", "5: খবর", "7: খুঁটিনাটি"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা ভুল ঘড়ি দেখব, NTP দিয়ে তা ঠিক করব, বার্তা server-এ পাঠাব, তারপর একটি পোর্ট বন্ধ আর চালু করে তা খাতায় দেখব।", w: ["ভুল ঘড়ি দেখুন", "NTP আর Syslog সেট করুন", "ঘড়ি ঠিক হওয়া পর্যন্ত থামুন", "পোর্ট বন্ধ করে তালিকা পড়ুন"] }
      ],
      steps: [
        { t: "Lab 17-এর নেটওয়ার্ক খুলুন", do: ["Lab 17-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "সেই একই server এখন ঘড়িও হবে, খাতাও হবে।" },
        { t: "Router-এর ঘড়ি দেখুন", do: ["Router-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "Router ভাবছে আজ 1 মার্চ 1993। লাইনের শুরুতে তারার মানে: এই সময় নিয়ে আমি নিশ্চিত নই।" },
        { t: "Server-এর ঘড়ি দেখুন", do: ["Server0, Services, NTP-তে ক্লিক করুন।", "Service On আছে কি না দেখুন।", "তারিখ আর সময় দেখুন।"], why: "Server আপনার কম্পিউটার থেকে সময় নেয়, তাই তা ঠিক। এখন সে অন্যদের সময় বলতে পারে।" },
        { t: "Router-এ NTP আর Syslog সেট করুন", do: ["কমান্ডগুলো লিখুন।"], why: "লাইন 2 বলে ঘড়ি কোথায়। লাইন 3 প্রতিটি বার্তায় তারিখ আর সময় বসায়। লাইন 4 বলে খাতা কোথায়।" },
        { t: "এখনও নয়", do: ["কমান্ডগুলো লিখুন।"], why: "Clock is unsynchronized। এটি স্বাভাবিক। কোনো ঘড়িকে বিশ্বাস করার আগে router কয়েকবার জিজ্ঞেস করে। তাকে কয়েক মিনিট দিন।", say: ["বলবেন, কটা বাজে?", "Router সময় জানতে চায়।", "আজ 24 ডিসেম্বর 2026।", "এবার নিজের ঘড়ি ঠিক করুন।"] },
        { t: "ঘড়ি ঠিক আছে", do: ["মূল উইন্ডোতে fast forward বোতাম কয়েকবার চেপে এক মিনিট অপেক্ষা করুন।", "Router আবার খুলে একই কমান্ড লিখুন।"], why: "তারাটি নেই, আর তারিখ ঠিক। Status বলে: Clock is synchronized। এই তালিকার আরও কিছু সংখ্যা Packet Tracer-এ বাস্তবের মতো নয়, তাই শুধু প্রথম লাইনটি পড়ুন।" },
        { t: "কিছু ঘটতে দিন", do: ["একটি পোর্ট বন্ধ করুন।", "একটু অপেক্ষা করে আবার চালু করুন।"], why: "প্রতিটি বদল একটি বার্তা তৈরি করে, এখন সঠিক তারিখ আর সময়সহ। PC1-এর নেটওয়ার্ক একটু সময়ের জন্য থাকে না। তাই মানুষ কাজ করার সময় আসল router-এ এটি কখনও করবেন না।" },
        { t: "খাতাটি পড়ুন", do: ["Server-এ Services, SYSLOG খুলুন।", "প্রথম দুটি লাইনের সময় বাকিগুলোর সঙ্গে মেলান।"], why: "সব বার্তা server-এর কাছে আছে। প্রথম দুটি NTP চালু হওয়ার আগে এসেছে, তাই 1993 বলে। বাকিগুলোতে আসল সময়। এ জন্যই আগে ঘড়ি ঠিক করি।", say: ["পোর্ট 0/1 বদলেছে।", "এটি খাতায় লিখে রাখুন।"] }
      ],
      fix: [["ঘড়ি 1993-এই থেকে যায়", "আরও অপেক্ষা করুন বা সময় এগিয়ে দিন। তারপর ping 192.168.1.5 করে দেখুন, আর ntp server কমান্ডের ঠিকানা মেলান।"], ["Server-এর তালিকা খালি", "দেখুন SYSLOG service On আছে কি না আর logging host-এর ঠিকানা ঠিক কি না। তারপর নতুন কিছু ঘটান। পুরোনো বার্তা আবার পাঠানো হয় না।"], ["বার্তায় তারিখ নেই", "Router-এ service timestamps log datetime msec লিখুন।"]],
      quiz: ["আপনার boss Switch0-র বার্তাও server-এ চান, সঠিক সময়সহ। কী লিখবেন?", "আগে switch-এর interface vlan 1-এ একটি IP ঠিকানা লাগবে। তারপর সেই তিনটি লাইন: ntp server 192.168.1.5, service timestamps log datetime msec আর logging host 192.168.1.5। কোনো switch একটি কমান্ড না চিনলে প্রশ্ন চিহ্ন লিখে দেখুন তাতে কী কী আছে।"],
      test: [
        { q: "NTP কী করে?", o: ["ফাইল কপি করে", "সব ডিভাইসকে একই সঠিক সময় দেয়", "Email পাঠায়"], w: "NTP-র T মানে time।" },
        { q: "logging host দিলে বার্তা কোথায় যায়?", o: ["প্রতিটি PC-তে", "Printer-এ", "Syslog server-এ"], w: "একটি server সব ডিভাইসের বার্তা রাখে।" },
        { q: "সবচেয়ে গুরুতর বার্তা কোনটি?", o: ["Level 0", "Level 5", "Level 7"], w: "ছোট নম্বর মানে বড় বিপদ।" },
        { q: "show clock-এ সময়ের আগে তারার মানে কী?", o: ["সময় একদম ঠিক", "Router সময় নিয়ে নিশ্চিত নয়", "এখন রাত"], w: "NTP কাজ করলে তারাটি চলে যায়।" },
        { q: "ঘড়ি আগে ঠিক করা উচিত কেন?", o: ["সঠিক সময় ছাড়া বার্তা কাজে লাগানো কঠিন", "Router দ্রুত চালু হয়", "Server-এর দাম কমে"], w: "আমরা জানতে চাই কী হয়েছে আর কখন হয়েছে।" }
      ],
      ask: [
        ["NTP আর Syslog কোন পোর্ট ব্যবহার করে?", "NTP UDP 123। Syslog UDP 514।"],
        ["NTP-তে stratum কী?", "নিখুঁত ঘড়ি থেকে দূরত্ব। Stratum 1 সরাসরি এমন ঘড়ির সঙ্গে যুক্ত, যেমন atomic clock বা GPS। Stratum 16 মানে synchronized নয়।"],
        ["Syslog-এর আটটি level বলুন।", "0 emergency, 1 alert, 2 critical, 3 error, 4 warning, 5 notification, 6 informational, 7 debugging।"],
        ["logging trap warnings কমান্ড কী করে?", "ডিভাইস server-এ শুধু level 4 আর তার চেয়ে গুরুতর বার্তা পাঠায়, মানে 0 থেকে 4।"],
        ["নিরাপত্তার জন্য একটি কেন্দ্রীয় log server কেন দরকার?", "হামলাকারী একটি ডিভাইসের বার্তা মুছতে পারে, কিন্তু অন্য server-এ তত সহজে নয়। আর সব জায়গায় একই সময় থাকলে অনেক ডিভাইসের ঘটনা পরপর সাজানো যায়।"]
      ]
    }
  };
}
