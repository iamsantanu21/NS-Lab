{
  const A = ["Motion", "Siren", "Camera", "AP", "Server0", "link", "Server0.ip"], F = [...A, "air", "Motion.ip", "Siren.ip", "Camera.ip"];
  window.LAB = {
    title: "Motion-detection security",
    goal: "Guard a shop at night: a sensor feels a movement, the siren sounds, and the camera records.",
    example: "At three in the morning somebody walks through a closed shop. The camera already has their picture.",
    need: "The city server of Lab 84, a motion detector, a siren and a webcam",
    file: "87-motion.pkt", audio: true, z: .74,
    nodes: { AP: { x: 350, y: 106, kind: "lwap" }, Server0: { x: 590, y: 106, kind: "server", ip: "10.0.0.1" }, Motion: { x: 130, y: 174, kind: "thing", ip: "DHCP" }, Siren: { x: 350, y: 174, kind: "thing", ip: "DHCP" }, Camera: { x: 570, y: 174, kind: "thing", ip: "DHCP" } },
    links: [["AP", "Server0"], ["Motion", "AP", "air"], ["Siren", "AP", "air"], ["Camera", "AP", "air"]],
    idea: [
      { t: "Why do we need this?", say: "A shop is closed at night, and nobody is there. If a thief comes, the owner sees it only in the morning. A guard for the whole night is expensive. And a camera that always records fills the disk with hours of pictures of an empty room.", w: ["Seen only in the morning", "A guard is expensive", "Hours of empty pictures"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 3 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 10 }] },
      { t: "The watchdog", say: "Think of a good watchdog. It sleeps in the corner with one ear open. If something moves, it wakes up and barks. The thief is frightened, the neighbours look out of the window. And the dog remembers the smell. We build such a dog from three small devices.", w: ["Ear: feels movement", "Bark: makes noise", "Memory: keeps the picture"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 5 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "How a motion detector works", say: "Real motion detectors see warmth. A person is warmer than the wall. If the warm spot moves, the detector reports it. It does not know who it is, it only says: something is moving. In Packet Tracer your mouse is the person: hold ALT and move it over the detector.", w: ["A person is warm", "The warm spot moves", "It does not know who"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 9 }] },
      { t: "Two endings", say: "When the movement stops, the siren should become quiet, otherwise nobody can sleep. But the camera must go on recording. Perhaps the thief is only standing still behind the shelf. So the two devices need different rules for the end.", w: ["Siren: off again", "Camera: goes on"],
        draw: [{ k: "part", x: 320, y: 140, w: 400, h: 76, t: 0, at: 2 }, { k: "part", x: 320, y: 270, w: 400, h: 76, t: 1, key: true, at: 7 }] },
      { t: "Our plan", say: "We join the detector, the siren and the camera to the server. We write two rules: thief and quiet. Then we play the thief ourselves, and at the end we look at our own picture on the server.", w: ["Three devices", "Rules: Thief, Quiet", "Play the thief", "Look at the picture"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 7 }, { k: "row", y: 316, t: 3, at: 9 }] }
    ],
    steps: [
      { t: "Ear, voice and eye", img: "01-placed", hi: [40, 184, 336, 360], show: A, do: ["Server, access point and account as in Lab 84.", "End Devices, Home: Motion Detector, Siren and Webcam."], why: "The siren may stay from Lab 85. The other two are new." },
      { t: "Read the instructions", img: "02-spec", hi: [420, 182, 654, 400], show: A, do: ["Click the Motion Detector and read Specifications."], why: "It feels the movement of the mouse, with the ALT key. Five seconds without movement, and it reports: quiet." },
      { t: "All three log in", img: "03-server", hi: [584, 424, 456, 224], show: F, do: ["Config, Wireless0, SSID: City.", "Config, Settings: Remote Server 10.0.0.1, city, city123. Connect.", "Names: Motion, Siren and Camera."], why: "Refresh on the button means: this device is logged in." },
      { t: "The page of the owner", img: "04-list", hi: [416, 166, 660, 380], show: F, do: ["Server0, Web Browser: 10.0.0.1, log in."], why: "Everything is off. The picture of the camera is black, because a camera that is off sees nothing." },
      { t: "The rule for the thief", img: "05-rule", hi: [450, 260, 590, 132], show: F, do: ["Conditions, Add. Name: Thief", "If: Motion, On, is true.", "Then set: Siren On to true, and Camera On to true. OK."], why: "One movement starts noise and recording together." },
      { t: "The rule for quiet", img: "06-rules", hi: [414, 166, 662, 80], show: F, do: ["Add. Name: Quiet", "If: Motion, On, is false.", "Then set: Siren On to false. OK."], why: "Only the siren is in this rule. We leave the camera out on purpose." },
      { t: "Play the thief", img: "07-thief", hi: [48, 184, 320, 114], show: F, do: ["Hold ALT and move the mouse over the motion detector."], why: "The detector shows red, the siren is red, and the camera has a small red lamp. It is recording.",
        flow: [["Motion", "Server0", "IoT", "Something is moving here!", "req", ["Motion", "Server0", "On: true"]], ["Server0", ["Siren", "Camera"], "IoT", "Thief! Make noise and record.", "req", ["Server0", "Siren", "On: true"]]] },
      { t: "The picture", img: "08-server", hi: [416, 400, 660, 148], show: F, do: ["Look at the camera on the page of the server."], why: "There somebody is walking through the shop. The owner sees it at home on the phone and can call the police.",
        flow: [["Camera", "AP", "IoT", "Here is my picture.", "req", ["Camera", "Server0", "Image"]], ["AP", "Server0", "IoT", "For you.", "req", ["Camera", "Server0", "Image"]]] },
      { t: "Quiet, but still awake", img: "09-quiet", hi: [416, 166, 660, 380], show: F, do: ["Do not move the mouse for five seconds.", "Save the file."], why: "Motion off, siren off, but the camera is still green. It records until the owner switches it off here. So no second is lost." }
    ],
    fix: [["The detector does not react", "Hold the ALT key and really move the mouse over the device. Clicking is not needed."], ["The siren sounds, but the picture is black", "The camera is not in the rule Thief, or it is not logged in. Look at the list."], ["The siren never stops", "The rule Quiet is missing. Or your mouse is still moving over the detector."], ["The camera never stops", "This is wanted. Click its green button on the page of the server."]],
    quiz: ["The owner comes at eight in the morning, and the siren sounds every day. How do you solve this?", "The alarm must be armed and disarmed. Add a second condition with Match All: Motion is true and, for example, the door is locked. When the owner unlocks the door, the rule no longer fires."],
    test: [
      { q: "What does a motion detector report?", o: ["Something is moving", "The name of the thief", "The time"], a: 0, w: "It does not know who it is." },
      { q: "Why does the camera stay on in the rule Quiet?", o: ["The thief may only be standing still", "It cannot be switched off", "To save electricity"], a: 0, w: "So no important second is lost." },
      { q: "Why is the picture black at first?", o: ["The camera is off", "It is night", "The server is broken"], a: 0, w: "Only the rule switches it on." },
      { q: "What is the advantage over recording all the time?", o: ["Only important pictures are saved", "The pictures are more colourful", "There is no advantage"], a: 0, w: "Nobody looks at hours of an empty room." },
      { q: "After how many seconds without movement does the detector become quiet?", o: ["5", "60", "Never"], a: 0, w: "It is written in the Specifications." }
    ],
    ask: [
      ["What does PIR mean?", "Passive infrared: the sensor only receives warmth and sends nothing itself. It reacts when a source of warmth moves from one field of its lens to another."],
      ["How do you avoid false alarms by cats?", "With pet-immune sensors, by mounting and aiming the sensor correctly, by combining infrared with microwave, or by letting software look for people in the picture."],
      ["Why should cameras be in their own VLAN?", "They are small computers with often old software. In their own VLAN they reach only the recording server, not the PCs and not the internet."],
      ["What must you think of with cameras and privacy?", "Film only your own property, put up a sign, save the pictures only as long as necessary, and control who may look at them. The exact rules depend on the country."],
      ["What happens if the thief cuts the internet line?", "The recording must also be saved locally, and the siren must work without a cloud. A good system reports over mobile radio when the line is gone."],
      ["How much bandwidth does a camera need?", "A Full HD camera with H.264 needs roughly 2 to 6 Mbit per second. With twenty cameras you must plan switch, uplink and storage for this."]
    ],
    hi: {
      title: "Motion-detection security", goal: "रात में दुकान की रखवाली करें: sensor हलचल पहचाने, siren बजे और camera record करे।",
      example: "रात के तीन बजे कोई बंद दुकान में घूम रहा है। Camera के पास उसकी तस्वीर आ चुकी है।", need: "Lab 84 वाला city server, एक motion detector, एक siren और एक webcam",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "रात में दुकान बंद होती है और वहाँ कोई नहीं होता। चोर आ जाए, तो मालिक को सुबह ही पता चलता है। पूरी रात का चौकीदार महँगा पड़ता है। और जो camera हर समय record करे, वह ख़ाली कमरे की घंटों की तस्वीरों से disk भर देता है।", w: ["सुबह ही पता चलता है", "चौकीदार महँगा है", "घंटों ख़ाली तस्वीरें"] },
        { t: "रखवाली करने वाला कुत्ता", say: "एक अच्छे रखवाले कुत्ते को सोचिए। वह कोने में सोता है, पर एक कान खुला रहता है। कुछ हिले, तो वह जागता है और भौंकता है। चोर डर जाता है, पड़ोसी खिड़की से देखते हैं। और कुत्ता गंध याद रखता है। हम तीन छोटे डिवाइस से ऐसा ही कुत्ता बनाते हैं।", w: ["कान: हलचल पहचाने", "भौंकना: शोर करे", "याद: तस्वीर रखे"] },
        { t: "Motion detector कैसे काम करता है", say: "असली motion detector गर्मी देखते हैं। इंसान दीवार से गरम होता है। गरम धब्बा हिले, तो detector ख़बर देता है। वह नहीं जानता कि कौन है, सिर्फ़ कहता है: कुछ हिल रहा है। Packet Tracer में आपका mouse वह इंसान है: ALT दबाकर उसे detector के ऊपर घुमाएँ।", w: ["इंसान गरम होता है", "गरम धब्बा हिलता है", "कौन है, पता नहीं"] },
        { t: "दो अलग अंत", say: "हलचल रुके, तो siren चुप होना चाहिए, वरना कोई सो नहीं पाएगा। पर camera को record करते रहना चाहिए। शायद चोर अलमारी के पीछे चुपचाप खड़ा हो। इसलिए दोनों डिवाइस को अंत के लिए अलग नियम चाहिए।", w: ["Siren: फिर बंद", "Camera: चलता रहे"] },
        { t: "हमारी योजना", say: "हम detector, siren और camera को server से जोड़ते हैं। दो नियम लिखते हैं: चोर और शांति। फिर ख़ुद चोर बनते हैं, और आख़िर में server पर तस्वीर देखते हैं।", w: ["तीन डिवाइस", "नियम: Thief, Quiet", "चोर बनें", "तस्वीर देखें"] }
      ],
      steps: [
        { t: "कान, आवाज़ और आँख", do: ["Server, access point और account Lab 84 जैसे।", "End Devices, Home: Motion Detector, Siren और Webcam।"], why: "Siren Lab 85 वाला रह सकता है। बाक़ी दो नए हैं।" },
        { t: "निर्देश पढ़ें", do: ["Motion Detector पर क्लिक करें और Specifications पढ़ें।"], why: "वह ALT के साथ mouse की हलचल पहचानता है। पाँच सेकंड कोई हलचल न हो, तो वह बताता है: शांति।" },
        { t: "तीनों login करते हैं", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "नाम: Motion, Siren और Camera।"], why: "बटन पर Refresh का मतलब है: यह डिवाइस login हो गया।" },
        { t: "मालिक का पेज", do: ["Server0, Web Browser: 10.0.0.1, login करें।"], why: "सब बंद है। Camera की तस्वीर काली है, क्योंकि बंद camera कुछ नहीं देखता।" },
        { t: "चोर का नियम", do: ["Conditions, Add। Name: Thief", "If: Motion, On, is true।", "Then set: Siren On to true, और Camera On to true। OK।"], why: "एक हलचल से शोर और recording साथ शुरू होते हैं।" },
        { t: "शांति का नियम", do: ["Add। Name: Quiet", "If: Motion, On, is false।", "Then set: Siren On to false। OK।"], why: "इस नियम में सिर्फ़ siren है। Camera को हमने जानबूझकर छोड़ा है।" },
        { t: "चोर बनें", do: ["ALT दबाए रखें और mouse को motion detector के ऊपर घुमाएँ।"], why: "Detector लाल दिखता है, siren लाल है, और camera पर छोटी लाल बत्ती है। वह record कर रहा है।", say: ["यहाँ कुछ हिल रहा है!", "चोर! शोर करो और record करो।"] },
        { t: "तस्वीर", do: ["Server के पेज पर camera देखें।"], why: "वहाँ कोई दुकान में चल रहा है। मालिक यह घर पर phone में देखकर पुलिस को बुला सकता है।", say: ["यह रही मेरी तस्वीर।", "आपके लिए।"] },
        { t: "शांत, पर जागता हुआ", do: ["पाँच सेकंड mouse न हिलाएँ।", "फ़ाइल सेव करें।"], why: "Motion बंद, siren बंद, पर camera अब भी हरा है। वह तब तक record करता है जब तक मालिक यहाँ से बंद न करे। इस तरह एक सेकंड भी नहीं छूटता।" }
      ],
      fix: [["Detector कुछ नहीं करता", "ALT दबाए रखें और mouse को सच में डिवाइस के ऊपर हिलाएँ। क्लिक की ज़रूरत नहीं।"], ["Siren बजता है पर तस्वीर काली है", "Camera, Thief नियम में नहीं है या login नहीं है। सूची देखें।"], ["Siren कभी नहीं रुकता", "Quiet नियम नहीं है। या आपका mouse अब भी detector पर हिल रहा है।"], ["Camera कभी बंद नहीं होता", "यह जानबूझकर है। Server के पेज पर उसका हरा बटन दबाएँ।"]],
      quiz: ["मालिक सुबह आठ बजे आता है, और siren रोज़ बज जाता है। इसे कैसे सुलझाएँगे?", "Alarm को चालू और बंद करने का तरीक़ा चाहिए। Match All के साथ दूसरी शर्त जोड़ें: Motion true हो और, जैसे, दरवाज़ा Lock हो। मालिक ताला खोलेगा, तो नियम नहीं चलेगा।"],
      test: [
        { q: "Motion detector क्या बताता है?", o: ["कुछ हिल रहा है", "चोर का नाम", "समय"], w: "वह नहीं जानता कि कौन है।" },
        { q: "Quiet नियम में camera चालू क्यों रहता है?", o: ["शायद चोर सिर्फ़ चुपचाप खड़ा हो", "वह बंद नहीं हो सकता", "बिजली बचाने के लिए"], w: "कोई ज़रूरी सेकंड नहीं छूटता।" },
        { q: "शुरू में तस्वीर काली क्यों है?", o: ["Camera बंद है", "रात है", "Server ख़राब है"], w: "नियम ही उसे चालू करता है।" },
        { q: "हर समय record करने से यह बेहतर क्यों है?", o: ["सिर्फ़ ज़रूरी तस्वीरें सेव होती हैं", "तस्वीरें रंगीन होती हैं", "कोई फ़ायदा नहीं"], w: "ख़ाली कमरे के घंटे कोई नहीं देखता।" },
        { q: "कितने सेकंड बिना हलचल के detector शांत होता है?", o: ["5", "60", "कभी नहीं"], w: "Specifications में लिखा है।" }
      ],
      ask: [
        ["PIR का मतलब क्या है?", "Passive infrared: sensor सिर्फ़ गर्मी लेता है, ख़ुद कुछ नहीं भेजता। जब गर्मी का स्रोत उसके lens के एक हिस्से से दूसरे में जाता है, तब वह प्रतिक्रिया करता है।"],
        ["बिल्ली से होने वाले झूठे alarm कैसे रोकें?", "Pet-immune sensor से, सही ऊँचाई और दिशा से, infrared के साथ microwave जोड़कर, या software से तस्वीर में इंसान पहचानकर।"],
        ["Camera अपने अलग VLAN में क्यों हों?", "वे छोटे computer हैं, जिनका software अक्सर पुराना होता है। अलग VLAN में वे सिर्फ़ recording server तक पहुँचते हैं, PC और internet तक नहीं।"],
        ["Camera और निजता में किन बातों का ध्यान रखें?", "सिर्फ़ अपनी जगह film करें, सूचना का board लगाएँ, तस्वीरें ज़रूरत भर ही रखें, और तय करें कि उन्हें कौन देख सकता है। पक्के नियम देश पर निर्भर हैं।"],
        ["चोर internet की तार काट दे तो?", "Recording पास में भी सेव होनी चाहिए, और siren cloud के बिना चलना चाहिए। अच्छा सिस्टम तार कटने पर mobile radio से ख़बर देता है।"],
        ["एक camera को कितना bandwidth चाहिए?", "H.264 वाला Full HD camera लगभग 2 से 6 Mbit प्रति सेकंड लेता है। बीस camera हों, तो switch, uplink और storage की योजना इसी हिसाब से करें।"]
      ]
    },
    bn: {
      title: "Motion-detection security", goal: "রাতে দোকান পাহারা দিন: sensor নড়াচড়া টের পাক, siren বাজুক আর camera record করুক।",
      example: "রাত তিনটেয় কেউ বন্ধ দোকানে হাঁটছে। Camera-র কাছে তার ছবি এসে গেছে।", need: "Lab 84-এর city server, একটি motion detector, একটি siren আর একটি webcam",
      idea: [
        { t: "এটি কেন দরকার?", say: "রাতে দোকান বন্ধ, সেখানে কেউ থাকে না। চোর এলে মালিক তা জানেন সকালে। সারারাতের পাহারাদার রাখা দামি। আর যে camera সবসময় record করে, সে খালি ঘরের ঘণ্টার পর ঘণ্টা ছবিতে disk ভরিয়ে ফেলে।", w: ["জানা যায় সকালে", "পাহারাদার দামি", "ঘণ্টা ঘণ্টা খালি ছবি"] },
        { t: "পাহারাদার কুকুর", say: "একটি ভালো পাহারাদার কুকুরের কথা ভাবুন। সে কোণে ঘুমায়, কিন্তু এক কান খোলা। কিছু নড়লে জেগে ওঠে আর ঘেউ ঘেউ করে। চোর ভয় পায়, পাড়ার লোক জানালা দিয়ে দেখে। আর কুকুর গন্ধটি মনে রাখে। আমরা তিনটি ছোট ডিভাইস দিয়ে এমন কুকুর বানাই।", w: ["কান: নড়াচড়া টের পায়", "ডাক: শব্দ করে", "স্মৃতি: ছবি রাখে"] },
        { t: "Motion detector কীভাবে কাজ করে", say: "আসল motion detector তাপ দেখে। মানুষ দেয়ালের চেয়ে গরম। গরম দাগটি নড়লে detector খবর দেয়। সে জানে না কে, শুধু বলে: কিছু নড়ছে। Packet Tracer-এ আপনার mouse হলো সেই মানুষ: ALT চেপে সেটি detector-এর উপরে নাড়ান।", w: ["মানুষ গরম", "গরম দাগ নড়ে", "কে, তা জানে না"] },
        { t: "দুটি আলাদা শেষ", say: "নড়াচড়া থামলে siren চুপ হওয়া উচিত, নইলে কেউ ঘুমাতে পারবে না। কিন্তু camera-কে record করে যেতে হবে। হয়তো চোর তাকের পেছনে চুপ করে দাঁড়িয়ে আছে। তাই শেষের জন্য দুটি ডিভাইসের আলাদা নিয়ম চাই।", w: ["Siren: আবার বন্ধ", "Camera: চলতে থাকে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা detector, siren আর camera-কে server-এ জুড়ি। দুটি নিয়ম লিখি: চোর আর শান্ত। তারপর নিজেরাই চোর সাজি, আর শেষে server-এ ছবিটি দেখি।", w: ["তিনটি ডিভাইস", "নিয়ম: Thief, Quiet", "চোর সাজুন", "ছবি দেখুন"] }
      ],
      steps: [
        { t: "কান, গলা আর চোখ", do: ["Server, access point আর account Lab 84-এর মতো।", "End Devices, Home: Motion Detector, Siren আর Webcam।"], why: "Siren Lab 85 থেকেই থাকতে পারে। বাকি দুটি নতুন।" },
        { t: "নির্দেশ পড়ুন", do: ["Motion Detector-এ ক্লিক করে Specifications পড়ুন।"], why: "এটি ALT সহ mouse-এর নড়াচড়া টের পায়। পাঁচ সেকেন্ড কিছু না নড়লে জানায়: শান্ত।" },
        { t: "তিনটিই login করে", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "নাম: Motion, Siren আর Camera।"], why: "বোতামে Refresh মানে: এই ডিভাইস login করেছে।" },
        { t: "মালিকের পাতা", do: ["Server0, Web Browser: 10.0.0.1, login করুন।"], why: "সব বন্ধ। Camera-র ছবি কালো, কারণ বন্ধ camera কিছু দেখে না।" },
        { t: "চোরের নিয়ম", do: ["Conditions, Add। Name: Thief", "If: Motion, On, is true।", "Then set: Siren On to true, আর Camera On to true। OK।"], why: "একবার নড়লেই শব্দ আর recording একসঙ্গে শুরু হয়।" },
        { t: "শান্ত হওয়ার নিয়ম", do: ["Add। Name: Quiet", "If: Motion, On, is false।", "Then set: Siren On to false। OK।"], why: "এই নিয়মে শুধু siren আছে। Camera-কে আমরা ইচ্ছে করেই বাদ রেখেছি।" },
        { t: "চোর সাজুন", do: ["ALT চেপে ধরে mouse-টি motion detector-এর উপরে নাড়ান।"], why: "Detector লাল দেখায়, siren লাল, আর camera-য় ছোট একটি লাল আলো। সে record করছে।", say: ["এখানে কিছু নড়ছে!", "চোর! শব্দ করো আর record করো।"] },
        { t: "ছবি", do: ["Server-এর পাতায় camera দেখুন।"], why: "সেখানে কেউ দোকানের ভেতর হাঁটছে। মালিক বাড়িতে phone-এ তা দেখে পুলিশ ডাকতে পারেন।", say: ["এই আমার ছবি।", "আপনার জন্য।"] },
        { t: "শান্ত, তবু জেগে", do: ["পাঁচ সেকেন্ড mouse নাড়াবেন না।", "ফাইল সেভ করুন।"], why: "Motion বন্ধ, siren বন্ধ, কিন্তু camera এখনও সবুজ। মালিক এখান থেকে বন্ধ না করা পর্যন্ত সে record করে। তাই একটি সেকেন্ডও হারায় না।" }
      ],
      fix: [["Detector সাড়া দেয় না", "ALT চেপে ধরে mouse সত্যিই ডিভাইসের উপরে নাড়ান। ক্লিক লাগে না।"], ["Siren বাজে, কিন্তু ছবি কালো", "Camera Thief নিয়মে নেই, বা login করেনি। তালিকা দেখুন।"], ["Siren কখনও থামে না", "Quiet নিয়ম নেই। কিংবা আপনার mouse এখনও detector-এর উপরে নড়ছে।"], ["Camera কখনও থামে না", "এটি ইচ্ছে করেই। Server-এর পাতায় তার সবুজ বোতামে ক্লিক করুন।"]],
      quiz: ["মালিক সকাল আটটায় আসেন, আর রোজ siren বেজে ওঠে। কীভাবে মেটাবেন?", "Alarm চালু আর বন্ধ করার উপায় চাই। Match All দিয়ে দ্বিতীয় শর্ত দিন: Motion true, আর যেমন দরজা Lock। মালিক তালা খুললে নিয়মটি আর চলে না।"],
      test: [
        { q: "Motion detector কী জানায়?", o: ["কিছু নড়ছে", "চোরের নাম", "সময়"], w: "কে, তা সে জানে না।" },
        { q: "Quiet নিয়মে camera চালু থাকে কেন?", o: ["চোর হয়তো শুধু চুপ করে দাঁড়িয়ে", "এটি বন্ধ করা যায় না", "বিদ্যুৎ বাঁচাতে"], w: "তাই কোনো জরুরি সেকেন্ড হারায় না।" },
        { q: "শুরুতে ছবি কালো কেন?", o: ["Camera বন্ধ", "রাত হয়েছে", "Server খারাপ"], w: "নিয়মই তাকে চালু করে।" },
        { q: "সবসময় record করার চেয়ে এটি ভালো কেন?", o: ["শুধু জরুরি ছবি জমা হয়", "ছবি বেশি রঙিন", "কোনো সুবিধা নেই"], w: "খালি ঘরের ঘণ্টাগুলি কেউ দেখে না।" },
        { q: "কত সেকেন্ড না নড়লে detector শান্ত হয়?", o: ["5", "60", "কখনও না"], w: "Specifications-এ লেখা আছে।" }
      ],
      ask: [
        ["PIR মানে কী?", "Passive infrared: sensor শুধু তাপ নেয়, নিজে কিছু পাঠায় না। তাপের উৎস তার lens-এর এক অংশ থেকে অন্য অংশে গেলে সে সাড়া দেয়।"],
        ["বিড়ালের জন্য মিথ্যা alarm কীভাবে আটকাবেন?", "Pet-immune sensor দিয়ে, ঠিক উচ্চতা আর দিকে বসিয়ে, infrared-এর সঙ্গে microwave জুড়ে, বা software দিয়ে ছবিতে মানুষ চিনে।"],
        ["Camera আলাদা VLAN-এ থাকবে কেন?", "এগুলি ছোট computer, যার software প্রায়ই পুরোনো। আলাদা VLAN-এ এগুলি শুধু recording server-এ পৌঁছায়, PC বা internet-এ নয়।"],
        ["Camera আর গোপনীয়তা নিয়ে কী মাথায় রাখবেন?", "শুধু নিজের জায়গা film করুন, একটি নোটিস লাগান, ছবি যতদিন দরকার ততদিনই রাখুন, আর কে দেখতে পারবে তা ঠিক করুন। সঠিক নিয়ম দেশের উপর নির্ভর করে।"],
        ["চোর internet-এর তার কাটলে কী হবে?", "Recording কাছেও সেভ হতে হবে, আর siren cloud ছাড়াই চলতে হবে। ভালো সিস্টেম তার কাটা গেলে mobile radio দিয়ে খবর দেয়।"],
        ["একটি camera-র কত bandwidth লাগে?", "H.264 সহ Full HD camera মোটামুটি প্রতি সেকেন্ডে 2 থেকে 6 Mbit নেয়। কুড়িটি camera হলে switch, uplink আর storage সেই হিসাবে পরিকল্পনা করুন।"]
      ]
    }
  };
}
