{
  const A = ["Smoke", "Siren", "Exit", "AP", "Server0", "link", "Server0.ip"], F = [...A, "air", "Smoke.ip", "Siren.ip", "Exit.ip"];
  window.LAB = {
    title: "Fire and smoke alarm",
    goal: "Build an alarm that smells smoke, sounds the siren and opens the emergency exit by itself.",
    example: "At night the kitchen of a hotel begins to smoke. Everybody is asleep, but the alarm is awake.",
    need: "The city server of Lab 84, a smoke detector, a siren, a garage door and an old car",
    file: "85-fire-alarm.pkt", audio: true, z: .74,
    nodes: { AP: { x: 350, y: 106, kind: "lwap" }, Server0: { x: 590, y: 106, kind: "server", ip: "10.0.0.1" }, Smoke: { x: 130, y: 174, kind: "thing", ip: "DHCP" }, Siren: { x: 350, y: 174, kind: "thing", ip: "DHCP" }, Exit: { x: 570, y: 174, kind: "thing", ip: "DHCP" } },
    links: [["AP", "Server0"], ["Smoke", "AP", "air"], ["Siren", "AP", "air"], ["Exit", "AP", "air"]],
    idea: [
      { t: "Why do we need this?", say: "Smoke is more dangerous than fire. It comes quietly, and after a few breaths people faint. At night nobody smells it, because the nose sleeps too. A smoke detector never sleeps. It gives people the few minutes that they need to get out.", w: ["Smoke comes quietly", "The nose sleeps too", "The detector is awake"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 3 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "The night watchman", say: "Think of a night watchman in a hotel. They walk around and smell. If there is smoke, they do two things at the same time: they ring the bell, so that everybody wakes up, and they open the emergency door, so that everybody can get out. Only one of the two would not be enough.", w: ["Watchman", "Bell", "Open door"],
        draw: [{ k: "part", x: 130, y: 200, w: 170, h: 74, t: 0, key: true, at: 1 }, { k: "line", x: 220, y: 185, x2: 400, y2: 125, at: 9 }, { k: "part", x: 500, y: 120, w: 180, h: 74, t: 1, at: 10 }, { k: "line", x: 220, y: 215, x2: 400, y2: 275, at: 13 }, { k: "part", x: 500, y: 280, w: 180, h: 74, t: 2, at: 14 }] },
      { t: "Nose, bell and door", say: "In our lab the nose is a smoke detector. The bell is a siren. The door is a garage door, we call it Exit. The server is the head and knows the rule. For the smoke we take an old car, because its engine smokes a lot.", w: ["Nose: smoke detector", "Bell: siren", "Door: Exit"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 4 }, { k: "row", x: 110, y: 290, t: 2, at: 6 }] },
      { t: "The right border", say: "How much smoke is a fire? If the border is too high, the alarm comes too late. If it is too low, every piece of toast calls the fire brigade. After three false alarms nobody runs any more. So you do not guess the border. You test it.", w: ["Too high: too late", "Too low: false alarm", "Test, do not guess"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 3 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 15 }] },
      { t: "Our plan", say: "We join the three things to the server. We write the rule Fire and test it with real smoke. The first test will fail, and that is good, because a test must find the mistakes. We make the rule better and test again.", w: ["Join three things", "Rule: Fire", "The test fails", "Improve, test again"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, no: true, at: 6.5 }, { k: "row", y: 316, t: 3, at: 11 }] }
    ],
    steps: [
      { t: "The parts", img: "01-placed", hi: [20, 184, 356, 360], show: A, do: ["Server, access point and account as in Lab 84.", "End Devices, Home: Smoke Detector, Siren, Garage Door.", "End Devices, Smart City: Old Car."], why: "The car is our fire. Never test a real alarm with a real fire. There are test sprays for that." },
      { t: "Read what the detector does", img: "02-spec", hi: [420, 182, 640, 280], show: A, do: ["Click the Smoke Detector and read Specifications."], why: "Its own alarm comes only at 40 percent smoke. Remember this number. It will soon be a problem." },
      { t: "Everybody logs in", img: "03-server", hi: [584, 424, 456, 224], show: F, do: ["Config, Wireless0, SSID: City.", "Config, Settings: Remote Server 10.0.0.1, city, city123. Connect.", "Names: Smoke, Siren and Exit."], why: "The same steps as with the street lamps. Refresh on the button means: logged in." },
      { t: "All three are there", img: "04-list", hi: [416, 166, 660, 270], show: F, do: ["Server0, Web Browser: 10.0.0.1, log in."], why: "Siren off, Exit closed, no smoke. The detector reports two things: Alarm, yes or no, and Level, a number." },
      { t: "The first rule", img: "05-rule", hi: [450, 260, 590, 132], show: F, do: ["Conditions, Add. Name: Fire", "If: Smoke, Alarm, is true.", "Then set: Siren On to true, and Exit On to true. OK."], why: "This looks right: if the detector gives alarm, ring the bell and open the door." },
      { t: "The rule is in the list", img: "06-saved", hi: [414, 166, 662, 54], show: F, do: ["Check the rule."], why: "One condition, two actions. Many people would stop here and go home. We test." },
      { t: "Fire!", img: "07-smoke", hi: [16, 176, 66, 176], show: F, do: ["Hold ALT and click the old car."], why: "The engine runs and it smokes. Siren and door do nothing. Is the alarm broken?" },
      { t: "The test finds the mistake", img: "08-low", hi: [416, 338, 660, 90], show: F, do: ["Look at the level of the smoke on the server."], why: "Level 0.18, but the alarm of the detector comes only at 40 percent. One car cannot fill so much air. In a real fire we would now be sleeping.",
        flow: [["Smoke", "AP", "IoT", "There is a little smoke, 0.18.", "req", ["Smoke", "Server0", "Level: 0.18"]], ["AP", "Server0", "IoT", "I pass it on.", "req", ["Smoke", "Server0", "Level: 0.18"]]] },
      { t: "A better rule", img: "09-edit", hi: [450, 260, 590, 132], show: F, do: ["Conditions, Edit at Fire.", "If: Smoke, Level, greater than or equal to 0.1. OK."], why: "Now we do not ask for the alarm of the detector, but for the number itself. So we choose the border." },
      { t: "And a rule for the end", img: "10-rules", hi: [414, 166, 662, 80], show: F, do: ["Add. Name: Safe", "If: Smoke, Level, smaller than 0.05.", "Then set: Siren On to false. OK."], why: "Only the siren goes off. The exit stays open on purpose. Perhaps somebody is still inside." },
      { t: "Now it works", img: "11-alarm", hi: [16, 176, 360, 178], show: F, do: ["Start the car again with ALT and click."], why: "The siren is red, the exit is open. Look at the level: 0.09. The open door lets smoke out. It is below 0.1, but not below 0.05, so the siren goes on. The gap from Lab 82 helps here too.",
        flow: [["Smoke", "Server0", "IoT", "More smoke, over 0.1!", "req", ["Smoke", "Server0", "Level: 0.1"]], ["Server0", ["Siren", "Exit"], "IoT", "Fire! Ring and open.", "req", ["Server0", "Siren", "On: true"]]] },
      { t: "The danger is over", img: "12-safe", hi: [416, 166, 660, 270], show: F, do: ["Turn off the car with ALT and click. Wait.", "Save the file."], why: "Level 0, the siren is quiet, the exit is still open. A person must look first, and then close the door." }
    ],
    fix: [["The car smokes, but the siren stays quiet", "Look at the level on the server. Is the border in the rule higher than the level?"], ["The siren never goes off", "The rule Safe is missing, or its border is too low. The car must also be off."], ["The car does not start", "Hold ALT while clicking. The first click sometimes only brings the window to the front."], ["The detector is not on the list", "Check the SSID City, then the server address and the password. The button must show Refresh."]],
    quiz: ["The kitchen of a restaurant always has a little smoke. The siren sounds ten times a day. What do you do?", "Do not switch it off. Measure how high the level is during normal cooking, and put the border clearly above it. Better still: ask for two signs together, for example smoke and heat. With Match All both must be true."],
    test: [
      { q: "Why did the first test fail?", o: ["The level never reached the 40 percent of the detector", "The siren was broken", "The car was red"], a: 0, w: "It was only 0.18." },
      { q: "Which two things does the rule Fire do?", o: ["It rings the siren and opens the exit", "It calls a taxi and turns off the light", "It closes all doors"], a: 0, w: "Waking up and getting out belong together." },
      { q: "Why does the exit stay open after the alarm?", o: ["Somebody may still be inside", "The door is broken", "To let the cat in"], a: 0, w: "A person must look first." },
      { q: "What happens with a border that is too low?", o: ["Many false alarms", "No alarm at all", "The server gets hot"], a: 0, w: "Then nobody takes the alarm seriously." },
      { q: "What is a test good for?", o: ["It finds mistakes before the real fire", "It costs time", "It makes noise"], a: 0, w: "A rule that was never tested is only a hope." }
    ],
    ask: [
      ["Why must a real fire alarm not depend only on Wi-Fi and a server?", "In a fire the electricity and the network fail first. Real detectors have a battery and their own siren, and in big buildings they are wired in a loop with a certified fire panel. The network only informs in addition."],
      ["What does fail safe mean?", "If something breaks, the system goes into the safe state. For an emergency exit this is open: without electricity the magnet lets go and the door can be opened."],
      ["What is a false positive and a false negative?", "A false positive is an alarm without a fire. A false negative is a fire without an alarm. In fire protection the second is much worse, but too many of the first make people careless."],
      ["Why do you combine several sensors?", "Smoke, heat and carbon monoxide together tell steam or toast from a real fire. This is called sensor fusion, and it reduces false alarms."],
      ["How often should an alarm be tested?", "Regularly and by a fixed plan, for example monthly with the test button, and yearly by a specialist. The result is written down."],
      ["How do you give IoT alarms priority in the network?", "An own VLAN, quality of service with high priority for the alarm messages, two ways to the server, and power from a UPS."]
    ],
    hi: {
      title: "Fire और smoke alarm", goal: "ऐसा alarm बनाएँ जो धुआँ पहचाने, siren बजाए और आपातकालीन दरवाज़ा ख़ुद खोले।",
      example: "रात में होटल की रसोई से धुआँ उठता है। सब सो रहे हैं, पर alarm जाग रहा है।", need: "Lab 84 वाला city server, एक smoke detector, एक siren, एक garage door और एक पुरानी car",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "धुआँ आग से ज़्यादा ख़तरनाक है। वह चुपचाप आता है, और कुछ साँसों में लोग बेहोश हो जाते हैं। रात में किसी को गंध नहीं आती, क्योंकि नाक भी सोती है। Smoke detector कभी नहीं सोता। वह लोगों को बाहर निकलने के लिए ज़रूरी कुछ मिनट देता है।", w: ["धुआँ चुपचाप आता है", "नाक भी सोती है", "Detector जागता है"] },
        { t: "रात का चौकीदार", say: "होटल के रात के चौकीदार को सोचिए। वह घूमता है और सूँघता है। धुआँ हो, तो वह एक साथ दो काम करता है: घंटी बजाता है ताकि सब जागें, और आपातकालीन दरवाज़ा खोलता है ताकि सब निकल सकें। दोनों में से सिर्फ़ एक काम काफ़ी नहीं होता।", w: ["चौकीदार", "घंटी", "खुला दरवाज़ा"] },
        { t: "नाक, घंटी और दरवाज़ा", say: "हमारे Lab में नाक है smoke detector। घंटी है siren। दरवाज़ा है garage door, उसका नाम हम Exit रखते हैं। Server दिमाग़ है और नियम जानता है। धुएँ के लिए हम पुरानी गाड़ी लेते हैं, क्योंकि उसका इंजन बहुत धुआँ देता है।", w: ["नाक: smoke detector", "घंटी: siren", "दरवाज़ा: Exit"] },
        { t: "सही सीमा", say: "कितना धुआँ आग माना जाए? सीमा बहुत ऊँची हो, तो alarm देर से बजता है। बहुत नीची हो, तो जली हुई रोटी भी दमकल बुला लेती है। तीन झूठे alarm के बाद कोई नहीं भागता। इसलिए सीमा का अंदाज़ा नहीं लगाते। उसे जाँचते हैं।", w: ["बहुत ऊँची: देर", "बहुत नीची: झूठा alarm", "जाँचें, अंदाज़ा नहीं"] },
        { t: "हमारी योजना", say: "हम तीनों चीज़ें server से जोड़ते हैं। Fire नियम लिखते हैं और असली धुएँ से जाँचते हैं। पहली जाँच असफल होगी, और यह अच्छा है, क्योंकि जाँच का काम ही ग़लती पकड़ना है। हम नियम सुधारते हैं और फिर जाँचते हैं।", w: ["तीन चीज़ें जोड़ें", "नियम: Fire", "जाँच असफल", "सुधारें, फिर जाँचें"] }
      ],
      steps: [
        { t: "सारे हिस्से", do: ["Server, access point और account Lab 84 जैसे।", "End Devices, Home: Smoke Detector, Siren, Garage Door।", "End Devices, Smart City: Old Car।"], why: "गाड़ी हमारी आग है। असली alarm को कभी असली आग से न जाँचें। उसके लिए test spray आते हैं।" },
        { t: "पढ़ें कि detector क्या करता है", do: ["Smoke Detector पर क्लिक करें और Specifications पढ़ें।"], why: "उसका अपना alarm 40 प्रतिशत धुएँ पर ही बजता है। यह नंबर याद रखें। यही जल्दी समस्या बनेगा।" },
        { t: "सब login करते हैं", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "नाम: Smoke, Siren और Exit।"], why: "वही क़दम जो सड़क की बत्तियों में थे। बटन पर Refresh का मतलब है: login हो गया।" },
        { t: "तीनों मौजूद हैं", do: ["Server0, Web Browser: 10.0.0.1, login करें।"], why: "Siren बंद, Exit बंद, धुआँ नहीं। Detector दो बातें बताता है: Alarm, हाँ या ना, और Level, एक नंबर।" },
        { t: "पहला नियम", do: ["Conditions, Add। Name: Fire", "If: Smoke, Alarm, is true।", "Then set: Siren On to true, और Exit On to true। OK।"], why: "यह सही लगता है: detector alarm दे, तो घंटी बजाओ और दरवाज़ा खोलो।" },
        { t: "नियम सूची में है", do: ["नियम जाँचें।"], why: "एक शर्त, दो काम। बहुत-से लोग यहीं रुककर घर चले जाते। हम जाँचते हैं।" },
        { t: "आग!", do: ["ALT दबाए रखें और पुरानी गाड़ी पर क्लिक करें।"], why: "इंजन चलता है और धुआँ निकलता है। Siren और दरवाज़ा कुछ नहीं करते। क्या alarm ख़राब है?" },
        { t: "जाँच ने ग़लती पकड़ी", do: ["Server पर धुएँ का level देखें।"], why: "Level 0.18 है, पर detector का alarm 40 प्रतिशत पर ही बजता है। एक गाड़ी इतनी हवा नहीं भर सकती। असली आग में हम अब भी सो रहे होते।", say: ["थोड़ा धुआँ है, 0.18।", "मैं आगे भेजता हूँ।"] },
        { t: "बेहतर नियम", do: ["Conditions, Fire पर Edit।", "If: Smoke, Level, 0.1 या उससे ज़्यादा। OK।"], why: "अब हम detector के alarm को नहीं, सीधे नंबर को देखते हैं। इस तरह सीमा हम तय करते हैं।" },
        { t: "और ख़त्म होने का नियम", do: ["Add। Name: Safe", "If: Smoke, Level, 0.05 से कम।", "Then set: Siren On to false। OK।"], why: "सिर्फ़ siren बंद होता है। दरवाज़ा जानबूझकर खुला रहता है। शायद कोई अभी अंदर हो।" },
        { t: "अब काम करता है", do: ["ALT और क्लिक से गाड़ी फिर चलाएँ।"], why: "Siren लाल है, दरवाज़ा खुला है। Level देखें: 0.09। खुले दरवाज़े से धुआँ निकल रहा है। वह 0.1 से कम है पर 0.05 से कम नहीं, इसलिए siren बजता रहता है। Lab 82 वाली ख़ाली जगह यहाँ भी काम आती है।", say: ["ज़्यादा धुआँ, 0.1 से ऊपर!", "आग! बजो और खुलो।"] },
        { t: "ख़तरा टल गया", do: ["ALT और क्लिक से गाड़ी बंद करें। रुकें।", "फ़ाइल सेव करें।"], why: "Level 0, siren चुप, दरवाज़ा अब भी खुला। पहले कोई इंसान देखे, फिर दरवाज़ा बंद करे।" }
      ],
      fix: [["गाड़ी धुआँ देती है पर siren चुप है", "Server पर level देखें। क्या नियम की सीमा level से ऊँची है?"], ["Siren कभी बंद नहीं होता", "Safe नियम नहीं है, या उसकी सीमा बहुत नीची है। गाड़ी भी बंद होनी चाहिए।"], ["गाड़ी चालू नहीं होती", "क्लिक करते समय ALT दबाए रखें। पहला क्लिक कभी-कभी सिर्फ़ window को आगे लाता है।"], ["Detector सूची में नहीं है", "पहले SSID City देखें, फिर server का पता और पासवर्ड। बटन पर Refresh होना चाहिए।"]],
      quiz: ["Restaurant की रसोई में हमेशा थोड़ा धुआँ रहता है। Siren दिन में दस बार बजता है। आप क्या करेंगे?", "उसे बंद न करें। नापें कि सामान्य खाना बनाते समय level कितना रहता है, और सीमा उससे साफ़ ऊपर रखें। और बेहतर: दो निशान साथ देखें, जैसे धुआँ और गर्मी। Match All में दोनों सही होने चाहिए।"],
      test: [
        { q: "पहली जाँच असफल क्यों हुई?", o: ["Level, detector के 40 प्रतिशत तक पहुँचा ही नहीं", "Siren ख़राब था", "गाड़ी लाल थी"], w: "वह सिर्फ़ 0.18 था।" },
        { q: "Fire नियम कौन-से दो काम करता है?", o: ["Siren बजाता है और दरवाज़ा खोलता है", "Taxi बुलाता है और बत्ती बुझाता है", "सब दरवाज़े बंद करता है"], w: "जगाना और निकालना साथ चलते हैं।" },
        { q: "Alarm के बाद दरवाज़ा खुला क्यों रहता है?", o: ["शायद कोई अभी अंदर हो", "दरवाज़ा ख़राब है", "बिल्ली के लिए"], w: "पहले कोई इंसान देखे।" },
        { q: "सीमा बहुत नीची हो तो क्या होता है?", o: ["बहुत-से झूठे alarm", "कोई alarm नहीं", "Server गरम हो जाता है"], w: "फिर कोई alarm को गंभीरता से नहीं लेता।" },
        { q: "जाँच किस काम की है?", o: ["असली आग से पहले ग़लती पकड़ती है", "समय लेती है", "शोर करती है"], w: "जो नियम कभी जाँचा न गया हो, वह सिर्फ़ उम्मीद है।" }
      ],
      ask: [
        ["असली fire alarm सिर्फ़ Wi-Fi और server पर क्यों न टिका हो?", "आग में बिजली और नेटवर्क सबसे पहले जाते हैं। असली detector में battery और अपना siren होता है, और बड़ी इमारतों में वे प्रमाणित fire panel से तार के घेरे में जुड़े रहते हैं। नेटवर्क सिर्फ़ ऊपर से ख़बर देता है।"],
        ["Fail safe का मतलब क्या है?", "कुछ ख़राब हो, तो सिस्टम सुरक्षित हालत में चला जाए। आपातकालीन दरवाज़े के लिए यह खुला रहना है: बिजली जाए, तो magnet छूट जाता है और दरवाज़ा खुल सकता है।"],
        ["False positive और false negative क्या हैं?", "False positive मतलब बिना आग के alarm। False negative मतलब आग पर alarm नहीं। आग की सुरक्षा में दूसरा कहीं बुरा है, पर पहला बहुत हो, तो लोग लापरवाह हो जाते हैं।"],
        ["कई sensor साथ क्यों लगाते हैं?", "धुआँ, गर्मी और carbon monoxide साथ देखकर भाप या जली रोटी को असली आग से अलग पहचानते हैं। इसे sensor fusion कहते हैं और इससे झूठे alarm घटते हैं।"],
        ["Alarm कितनी बार जाँचना चाहिए?", "नियमित रूप से, तय योजना के अनुसार, जैसे हर महीने test बटन से और हर साल विशेषज्ञ से। नतीजा लिखा जाता है।"],
        ["नेटवर्क में IoT alarm को प्राथमिकता कैसे देते हैं?", "अलग VLAN, alarm के संदेशों के लिए ऊँची प्राथमिकता वाला quality of service, server तक दो रास्ते, और UPS से बिजली।"]
      ]
    },
    bn: {
      title: "Fire আর smoke alarm", goal: "এমন alarm বানান, যা ধোঁয়া টের পায়, siren বাজায় আর জরুরি দরজা নিজেই খোলে।",
      example: "রাতে হোটেলের রান্নাঘরে ধোঁয়া উঠছে। সবাই ঘুমিয়ে, কিন্তু alarm জেগে আছে।", need: "Lab 84-এর city server, একটি smoke detector, একটি siren, একটি garage door আর একটি পুরোনো গাড়ি",
      idea: [
        { t: "এটি কেন দরকার?", say: "ধোঁয়া আগুনের চেয়েও বিপজ্জনক। চুপচাপ আসে, আর কয়েক নিঃশ্বাসেই মানুষ অজ্ঞান হয়ে যায়। রাতে কেউ গন্ধ পায় না, কারণ নাকও ঘুমায়। Smoke detector কখনও ঘুমায় না। বেরোনোর জন্য দরকারি কয়েকটি মিনিট সে মানুষকে দেয়।", w: ["ধোঁয়া চুপচাপ আসে", "নাকও ঘুমায়", "Detector জেগে থাকে"] },
        { t: "রাতের পাহারাদার", say: "হোটেলের রাতের পাহারাদারের কথা ভাবুন। তিনি ঘোরেন আর গন্ধ শোঁকেন। ধোঁয়া থাকলে একসঙ্গে দুটি কাজ করেন: ঘণ্টা বাজান, যাতে সবাই জাগে, আর জরুরি দরজা খোলেন, যাতে সবাই বেরোতে পারে। দুটির মধ্যে শুধু একটি যথেষ্ট হতো না।", w: ["পাহারাদার", "ঘণ্টা", "খোলা দরজা"] },
        { t: "নাক, ঘণ্টা আর দরজা", say: "আমাদের Lab-এ নাক হলো smoke detector। ঘণ্টা হলো siren। দরজা হলো garage door, আমরা তার নাম দিই Exit। Server হলো মাথা, সে নিয়ম জানে। ধোঁয়ার জন্য একটি পুরোনো গাড়ি নিই, কারণ তার ইঞ্জিন অনেক ধোঁয়া ছাড়ে।", w: ["নাক: smoke detector", "ঘণ্টা: siren", "দরজা: Exit"] },
        { t: "ঠিক সীমা", say: "কতটা ধোঁয়া হলে আগুন? সীমা খুব উঁচু হলে alarm দেরিতে বাজে। খুব নিচু হলে পোড়া রুটিও দমকল ডাকে। তিনবার মিথ্যা alarm-এর পরে আর কেউ দৌড়ায় না। তাই সীমা আন্দাজ করবেন না। পরীক্ষা করবেন।", w: ["খুব উঁচু: দেরি", "খুব নিচু: মিথ্যা alarm", "পরীক্ষা, আন্দাজ নয়"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা তিনটি জিনিস server-এ জুড়ি। Fire নিয়ম লিখে আসল ধোঁয়া দিয়ে পরীক্ষা করি। প্রথম পরীক্ষা ব্যর্থ হবে, আর সেটাই ভালো, কারণ পরীক্ষার কাজই ভুল ধরা। আমরা নিয়মটি শুধরে আবার পরীক্ষা করি।", w: ["তিনটি জিনিস জুড়ুন", "নিয়ম: Fire", "পরীক্ষা ব্যর্থ", "শুধরে আবার পরীক্ষা"] }
      ],
      steps: [
        { t: "সব অংশ", do: ["Server, access point আর account Lab 84-এর মতো।", "End Devices, Home: Smoke Detector, Siren, Garage Door।", "End Devices, Smart City: Old Car।"], why: "গাড়িটি আমাদের আগুন। আসল alarm কখনও আসল আগুন দিয়ে পরীক্ষা করবেন না। তার জন্য test spray আছে।" },
        { t: "Detector কী করে পড়ুন", do: ["Smoke Detector-এ ক্লিক করে Specifications পড়ুন।"], why: "এর নিজের alarm বাজে 40 শতাংশ ধোঁয়া হলে তবেই। সংখ্যাটি মনে রাখুন। একটু পরেই এটি সমস্যা হবে।" },
        { t: "সবাই login করে", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "নাম: Smoke, Siren আর Exit।"], why: "রাস্তার আলোর মতো একই ধাপ। বোতামে Refresh মানে: login হয়েছে।" },
        { t: "তিনটিই আছে", do: ["Server0, Web Browser: 10.0.0.1, login করুন।"], why: "Siren বন্ধ, Exit বন্ধ, ধোঁয়া নেই। Detector দুটি কথা জানায়: Alarm, হ্যাঁ বা না, আর Level, একটি সংখ্যা।" },
        { t: "প্রথম নিয়ম", do: ["Conditions, Add। Name: Fire", "If: Smoke, Alarm, is true।", "Then set: Siren On to true, আর Exit On to true। OK।"], why: "দেখতে ঠিকই লাগে: detector alarm দিলে ঘণ্টা বাজাও আর দরজা খোলো।" },
        { t: "নিয়মটি তালিকায়", do: ["নিয়মটি যাচাই করুন।"], why: "একটি শর্ত, দুটি কাজ। অনেকে এখানেই থেমে বাড়ি চলে যেতেন। আমরা পরীক্ষা করি।" },
        { t: "আগুন!", do: ["ALT চেপে ধরে পুরোনো গাড়িতে ক্লিক করুন।"], why: "ইঞ্জিন চলে, ধোঁয়া বেরোয়। Siren আর দরজা কিছুই করে না। Alarm কি খারাপ?" },
        { t: "পরীক্ষা ভুল ধরল", do: ["Server-এ ধোঁয়ার level দেখুন।"], why: "Level 0.18, কিন্তু detector-এর alarm বাজে 40 শতাংশে। একটি গাড়ি এত বাতাস ভরাতে পারে না। আসল আগুনে আমরা এখনও ঘুমিয়ে থাকতাম।", say: ["একটু ধোঁয়া আছে, 0.18।", "আমি এগিয়ে দিচ্ছি।"] },
        { t: "আরও ভালো নিয়ম", do: ["Conditions, Fire-এ Edit।", "If: Smoke, Level, 0.1 বা তার বেশি। OK।"], why: "এখন আমরা detector-এর alarm নয়, সরাসরি সংখ্যাটি দেখি। তাই সীমা আমরাই ঠিক করি।" },
        { t: "আর শেষ হওয়ার নিয়ম", do: ["Add। Name: Safe", "If: Smoke, Level, 0.05-এর কম।", "Then set: Siren On to false। OK।"], why: "শুধু siren বন্ধ হয়। দরজা ইচ্ছে করেই খোলা থাকে। হয়তো কেউ এখনও ভেতরে।" },
        { t: "এবার কাজ করে", do: ["ALT আর ক্লিক দিয়ে গাড়ি আবার চালান।"], why: "Siren লাল, দরজা খোলা। Level দেখুন: 0.09। খোলা দরজা দিয়ে ধোঁয়া বেরোচ্ছে। এটি 0.1-এর কম, কিন্তু 0.05-এর কম নয়, তাই siren বাজতেই থাকে। Lab 82-র ফাঁকটি এখানেও কাজে লাগে।", say: ["আরও ধোঁয়া, 0.1-এর বেশি!", "আগুন! বাজো আর খোলো।"] },
        { t: "বিপদ কেটে গেছে", do: ["ALT আর ক্লিক দিয়ে গাড়ি বন্ধ করুন। অপেক্ষা করুন।", "ফাইল সেভ করুন।"], why: "Level 0, siren চুপ, দরজা এখনও খোলা। আগে একজন মানুষ দেখবেন, তারপর দরজা বন্ধ করবেন।" }
      ],
      fix: [["গাড়ি ধোঁয়া ছাড়ে, কিন্তু siren চুপ", "Server-এ level দেখুন। নিয়মের সীমা কি level-এর চেয়ে উঁচু?"], ["Siren কখনও থামে না", "Safe নিয়মটি নেই, বা তার সীমা খুব নিচু। গাড়িও বন্ধ থাকতে হবে।"], ["গাড়ি চালু হয় না", "ক্লিক করার সময় ALT চেপে ধরুন। প্রথম ক্লিকটি কখনও শুধু window সামনে আনে।"], ["Detector তালিকায় নেই", "SSID City দেখুন, তারপর server-এর ঠিকানা আর পাসওয়ার্ড। বোতামে Refresh থাকতে হবে।"]],
      quiz: ["Restaurant-এর রান্নাঘরে সবসময় একটু ধোঁয়া থাকে। Siren দিনে দশবার বাজে। কী করবেন?", "বন্ধ করে দেবেন না। সাধারণ রান্নার সময় level কত থাকে মাপুন, আর সীমা তার চেয়ে স্পষ্ট উপরে রাখুন। আরও ভালো: দুটি লক্ষণ একসঙ্গে দেখুন, যেমন ধোঁয়া আর তাপ। Match All হলে দুটিই সত্যি হতে হয়।"],
      test: [
        { q: "প্রথম পরীক্ষা ব্যর্থ হলো কেন?", o: ["Level কখনও detector-এর 40 শতাংশে পৌঁছায়নি", "Siren খারাপ ছিল", "গাড়িটি লাল ছিল"], w: "ছিল মাত্র 0.18।" },
        { q: "Fire নিয়ম কোন দুটি কাজ করে?", o: ["Siren বাজায় আর দরজা খোলে", "Taxi ডাকে আর আলো নেভায়", "সব দরজা বন্ধ করে"], w: "জাগানো আর বেরোনো একসঙ্গে চলে।" },
        { q: "Alarm-এর পরে দরজা খোলা থাকে কেন?", o: ["হয়তো কেউ এখনও ভেতরে", "দরজা খারাপ", "বিড়ালের জন্য"], w: "আগে একজন মানুষ দেখবেন।" },
        { q: "সীমা খুব নিচু হলে কী হয়?", o: ["অনেক মিথ্যা alarm", "কোনো alarm নেই", "Server গরম হয়"], w: "তখন কেউ আর alarm-কে গুরুত্ব দেয় না।" },
        { q: "পরীক্ষা কী কাজে লাগে?", o: ["আসল আগুনের আগে ভুল ধরে", "সময় নেয়", "শব্দ করে"], w: "যে নিয়ম কখনও পরীক্ষা হয়নি, তা শুধু একটি আশা।" }
      ],
      ask: [
        ["আসল fire alarm শুধু Wi-Fi আর server-এর উপর ভরসা করবে না কেন?", "আগুনে বিদ্যুৎ আর নেটওয়ার্ক সবার আগে যায়। আসল detector-এর battery আর নিজের siren থাকে, আর বড় বাড়িতে সেগুলি অনুমোদিত fire panel-এর সঙ্গে তারের ঘেরে জোড়া। নেটওয়ার্ক শুধু বাড়তি খবর দেয়।"],
        ["Fail safe মানে কী?", "কিছু খারাপ হলে সিস্টেম নিরাপদ অবস্থায় চলে যায়। জরুরি দরজার জন্য সেটি হলো খোলা: বিদ্যুৎ গেলে magnet ছেড়ে দেয় আর দরজা খোলা যায়।"],
        ["False positive আর false negative কী?", "False positive মানে আগুন ছাড়াই alarm। False negative মানে আগুন, কিন্তু alarm নেই। আগুনের সুরক্ষায় দ্বিতীয়টি অনেক খারাপ, তবে প্রথমটি বেশি হলে মানুষ অসাবধান হয়।"],
        ["একাধিক sensor একসঙ্গে কেন?", "ধোঁয়া, তাপ আর carbon monoxide একসঙ্গে দেখলে ভাপ বা পোড়া রুটিকে আসল আগুন থেকে আলাদা করা যায়। একে বলে sensor fusion, এতে মিথ্যা alarm কমে।"],
        ["Alarm কতদিন পরপর পরীক্ষা করা উচিত?", "নিয়মিত, বাঁধা পরিকল্পনা ধরে, যেমন প্রতি মাসে test বোতামে আর প্রতি বছর বিশেষজ্ঞ দিয়ে। ফল লিখে রাখা হয়।"],
        ["নেটওয়ার্কে IoT alarm-কে অগ্রাধিকার দেবেন কীভাবে?", "আলাদা VLAN, alarm-এর বার্তার জন্য উঁচু অগ্রাধিকার সহ quality of service, server পর্যন্ত দুটি পথ, আর UPS থেকে বিদ্যুৎ।"]
      ]
    }
  };
}
