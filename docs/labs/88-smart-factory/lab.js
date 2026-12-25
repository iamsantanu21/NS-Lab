{
  const A = ["Laser", "Siren", "Machine", "AP", "Server0", "link", "Server0.ip"], F = [...A, "air", "Laser.ip", "Siren.ip", "Machine.ip"];
  window.LAB = {
    title: "Smart factory",
    goal: "Protect people from a machine: whoever steps through the laser beam stops the machine at once.",
    example: "The door of a lift opens again when somebody holds a hand in between. An invisible beam has seen the hand.",
    need: "The city server of Lab 84, a trip sensor, a siren and a fan as the machine",
    file: "88-smart-factory.pkt", audio: true, z: .74,
    nodes: { AP: { x: 350, y: 106, kind: "lwap" }, Server0: { x: 590, y: 106, kind: "server", ip: "10.0.0.1" }, Laser: { x: 130, y: 174, kind: "thing", ip: "DHCP" }, Siren: { x: 350, y: 174, kind: "thing", ip: "DHCP" }, Machine: { x: 570, y: 174, kind: "thing", ip: "DHCP" } },
    links: [["AP", "Server0"], ["Laser", "AP", "air"], ["Siren", "AP", "air"], ["Machine", "AP", "air"]],
    idea: [
      { t: "Why do we need this?", say: "Machines in a factory are strong and fast. A saw does not notice whether there is wood or a hand in front of it. People are tired, or they think of something else. So the machine itself must notice that somebody is too near, and stop before something happens.", w: ["Strong and fast", "People get tired", "The machine must stop itself"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "A line on the floor", say: "In many workshops there is a yellow line on the floor. It says: do not go further. But a line cannot do anything. Now imagine that the line can feel. As soon as a foot crosses it, all machines stand still. This is our laser beam.", w: ["Person", "Line that feels", "Machine"],
        draw: [{ k: "part", x: 110, y: 200, w: 140, h: 74, t: 0, at: 2 }, { k: "part", x: 320, y: 200, w: 210, h: 74, t: 1, key: true, at: 9 }, { k: "part", x: 540, y: 200, w: 150, h: 74, t: 2, at: 11 }, { k: "go", x: 130, y: 130, x2: 330, y2: 130, icon: "letter", at: 10 }] },
      { t: "The trip sensor", say: "The trip sensor has two parts. One sends a beam of light, the other receives it. As long as the light arrives, everything is good. When somebody stands in the beam, no light arrives, and the sensor reports: On. This is simple, and simple things seldom break.", w: ["Light arrives: good", "No light: somebody is there"],
        draw: [{ k: "part", x: 110, y: 130, w: 120, h: 70, t: "", at: 1 }, { k: "part", x: 530, y: 130, w: 120, h: 70, t: "", at: 3 }, { k: "line", x: 170, y: 130, x2: 470, y2: 130, at: 4 }, { k: "row", x: 110, y: 240, t: 0, at: 6 }, { k: "row", x: 110, y: 310, t: 1, no: true, at: 9 }] },
      { t: "Stop alone, start by hand", say: "The machine may stop by itself, but it must never start again by itself. Perhaps the person has only bent down and is still there. So a person looks first, and then presses the button. This rule is found in every real factory.", w: ["Stop: automatic", "Start: only by a person"],
        draw: [{ k: "part", x: 320, y: 140, w: 420, h: 76, t: 0, at: 1 }, { k: "part", x: 320, y: 270, w: 420, h: 76, t: 1, key: true, at: 4 }] },
      { t: "Our plan", say: "We give the laser a radio card and log everything in. We write the rule for stopping and a rule for the siren. Then we start the machine, step into the beam and see what happens.", w: ["Laser gets radio", "Rule: Stop", "Rule: Clear", "Step into the beam"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 5.5 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "The hall", img: "01-placed", hi: [10, 184, 384, 360], show: A, do: ["Server, access point and account as in Lab 84.", "End Devices, Home: Trip Sensor, Siren and Ceiling Fan."], why: "The fan is our machine. It turns, and that is enough for the test." },
      { t: "Read about the sensor", img: "02-spec", hi: [420, 182, 654, 400], show: A, do: ["Click the Trip Sensor and read Specifications."], why: "It reports a movement across the laser beam. With ALT and the mouse you play the person." },
      { t: "The laser gets a radio", img: "03-wificard", hi: [414, 90, 654, 28], show: A, do: ["Trip Sensor, Advanced, I/O Config.", "Network Adapter: PT-IOT-NM-1W"], why: "You know this from the RFID reader. From the factory there is only a port for a cable." },
      { t: "Everybody logs in", img: "04-server", hi: [586, 424, 456, 224], show: F, do: ["Config, Wireless0, SSID: City.", "Config, Settings: Remote Server 10.0.0.1, city, city123. Connect.", "Names: Laser, Siren and Machine."], why: "With clear names even somebody from the workshop can read the rules." },
      { t: "The control room", img: "05-list", hi: [416, 166, 660, 250], show: F, do: ["Server0, Web Browser: 10.0.0.1, log in."], why: "Laser off means: the beam is free. The machine knows Off, Low and High." },
      { t: "The rule for stopping", img: "06-rule", hi: [450, 260, 590, 132], show: F, do: ["Conditions, Add. Name: Stop", "If: Laser, On, is true.", "Then set: Machine Status to Off, and Siren On to true. OK."], why: "First the machine, then the noise. The most important action stands at the top." },
      { t: "The rule for the siren", img: "07-rules", hi: [414, 166, 662, 80], show: F, do: ["Add. Name: Clear", "If: Laser, On, is false.", "Then set: Siren On to false. OK."], why: "In the rule Clear there is no word about the machine. It must not start by itself. What is missing here is important." },
      { t: "The machine is running", img: "08-running", hi: [274, 180, 116, 122], show: F, do: ["On the page of the server: Machine, High."], why: "The fan turns fast. The beam is free, and everything is fine." },
      { t: "Somebody steps into the beam", img: "09-stop", hi: [10, 180, 380, 122], show: F, do: ["Hold ALT and move the mouse over the red beam."], why: "The machine stands still, and the siren is red. On the page the laser is green, which here means: somebody is in the beam.",
        flow: [["Laser", "Server0", "IoT", "Somebody is in my beam!", "req", ["Laser", "Server0", "On: true"]], ["Server0", ["Machine", "Siren"], "IoT", "Stop at once. Make noise.", "req", ["Server0", "Machine", "Status: Off"]]] },
      { t: "Why does it stay red?", img: "10-program", hi: [416, 160, 660, 414], show: F, do: ["Take the mouse away. The siren goes on.", "Laser, Advanced, Programming: read main.js."], why: "Every thing has a readable program. This one keeps its state until the mouse, with ALT, touches the black case of the sensor. If something surprises you, read before you guess." },
      { t: "The beam is free again", img: "11-clear", hi: [416, 166, 660, 250], show: F, do: ["Hold ALT and move the mouse over the black case.", "Start the machine by hand with High. Save the file."], why: "Laser off, siren quiet, but the machine still stands. It waits for a person. This is exactly how it should be.",
        flow: [["Laser", "Server0", "IoT", "The beam is free again.", "req", ["Laser", "Server0", "On: false"]], ["Server0", "Siren", "IoT", "Be quiet. The machine waits.", "req", ["Server0", "Siren", "On: false"]]] }
    ],
    fix: [["The laser has no Wireless0", "The radio card is missing. Advanced, I/O Config, Network Adapter: PT-IOT-NM-1W."], ["The laser stays on", "Hold ALT and move the mouse over the black case of the sensor, not over the beam."], ["The machine does not stop", "Look at the rule Stop: Machine, Status, to Off. And is the machine logged in at all?"], ["Refresh does not appear", "One field is empty. Read the address, the name and the password once more and click Connect again."]],
    quiz: ["The boss wants the machine to start again by itself, to save time. What do you say?", "No. The beam sees only the line, not the space behind it. A person may already stand behind the beam, right at the machine. An automatic start could injure them. A person has to look and then press the button."],
    test: [
      { q: "When does the trip sensor report On?", o: ["When somebody stands in the beam", "When the light arrives", "At night"], a: 0, w: "Then no light arrives at the other side." },
      { q: "Why does the machine not start again by itself?", o: ["Somebody may still be near it", "The electricity is gone", "We forgot the rule"], a: 0, w: "A person must look first." },
      { q: "What is written in the rule Clear?", o: ["Only the siren goes off", "The machine starts", "The laser is sold"], a: 0, w: "What is missing is on purpose." },
      { q: "How did we find out why the laser stayed on?", o: ["We read its program", "We bought a new one", "We guessed"], a: 0, w: "Every thing in Packet Tracer can be read." },
      { q: "What was the machine in our lab?", o: ["A ceiling fan", "A saw", "A car"], a: 0, w: "It turns, and that is enough for the test." }
    ],
    ask: [
      ["May a real safety stop run over Wi-Fi and a web server?", "No. A real emergency stop is wired directly or uses certified safety systems with fixed reaction times. The network only informs in addition. Our lab shows the idea, not a certified solution."],
      ["What is the difference between IT and OT?", "IT works with data: mail, files, databases. OT controls machines and processes. In OT availability and safety come first, updates are rare, and devices often run for twenty years."],
      ["What is a PLC?", "A programmable logic controller, a robust industrial computer. It reads sensors, runs its program in a fixed cycle and switches outputs, with a guaranteed reaction time."],
      ["What is Modbus or OPC UA?", "Protocols with which machines exchange data. Modbus is old and simple and has no protection. OPC UA is modern, with encryption and descriptions of the data."],
      ["How do you separate factory and office?", "With zones and firewalls after the Purdue model or IEC 62443. Between the two there is a DMZ. No direct way leads from the office PC to the controller."],
      ["What is predictive maintenance?", "Sensors measure vibration, temperature and current. If the values change slowly, the part is replaced before it breaks. This saves unplanned stops."]
    ],
    hi: {
      title: "Smart factory", goal: "लोगों को मशीन से बचाएँ: जो laser की किरण में क़दम रखे, मशीन तुरंत रुक जाए।",
      example: "Lift के दरवाज़े में कोई हाथ रख दे, तो वह फिर खुल जाता है। एक अनदेखी किरण ने हाथ देख लिया।", need: "Lab 84 वाला city server, एक trip sensor, एक siren और मशीन की जगह एक पंखा",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Factory की मशीनें ताक़तवर और तेज़ होती हैं। आरी को नहीं पता चलता कि सामने लकड़ी है या हाथ। लोग थक जाते हैं, या कुछ और सोचने लगते हैं। इसलिए मशीन को ख़ुद पहचानना होगा कि कोई बहुत पास है, और कुछ होने से पहले रुकना होगा।", w: ["ताक़तवर और तेज़", "लोग थक जाते हैं", "मशीन ख़ुद रुके"] },
        { t: "फ़र्श पर एक रेखा", say: "कई कारख़ानों में फ़र्श पर पीली रेखा होती है। वह कहती है: आगे मत जाओ। पर रेखा कुछ कर नहीं सकती। अब सोचिए कि रेखा महसूस कर सकती है। जैसे ही कोई पैर उसे पार करे, सारी मशीनें रुक जाएँ। यही हमारी laser किरण है।", w: ["इंसान", "महसूस करने वाली रेखा", "मशीन"] },
        { t: "Trip sensor", say: "Trip sensor के दो हिस्से हैं। एक रोशनी की किरण भेजता है, दूसरा उसे लेता है। जब तक रोशनी पहुँचती है, सब ठीक है। कोई किरण में खड़ा हो जाए, तो रोशनी नहीं पहुँचती, और sensor बताता है: On। यह सरल है, और सरल चीज़ें कम ख़राब होती हैं।", w: ["रोशनी आई: ठीक", "रोशनी नहीं: कोई है"] },
        { t: "रुके ख़ुद, चले हाथ से", say: "मशीन ख़ुद रुक सकती है, पर ख़ुद फिर कभी चलनी नहीं चाहिए। शायद वह आदमी बस झुका हो और अभी वहीं हो। इसलिए पहले कोई इंसान देखता है, फिर बटन दबाता है। यह नियम हर असली factory में मिलता है।", w: ["रुकना: अपने-आप", "चलना: सिर्फ़ इंसान से"] },
        { t: "हमारी योजना", say: "हम laser में radio card लगाते हैं और सबको login कराते हैं। रोकने का नियम और siren का नियम लिखते हैं। फिर मशीन चलाते हैं, किरण में क़दम रखते हैं और देखते हैं क्या होता है।", w: ["Laser को radio", "नियम: Stop", "नियम: Clear", "किरण में क़दम"] }
      ],
      steps: [
        { t: "कारख़ाना", do: ["Server, access point और account Lab 84 जैसे।", "End Devices, Home: Trip Sensor, Siren और Ceiling Fan।"], why: "पंखा हमारी मशीन है। वह घूमता है, और जाँच के लिए इतना काफ़ी है।" },
        { t: "Sensor के बारे में पढ़ें", do: ["Trip Sensor पर क्लिक करें और Specifications पढ़ें।"], why: "वह laser किरण पार होने की ख़बर देता है। ALT और mouse से आप वह इंसान बनते हैं।" },
        { t: "Laser को radio मिलता है", do: ["Trip Sensor, Advanced, I/O Config।", "Network Adapter: PT-IOT-NM-1W"], why: "यह आप RFID reader से जानते हैं। Factory से इसमें सिर्फ़ केबल का पोर्ट आता है।" },
        { t: "सब login करते हैं", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "नाम: Laser, Siren और Machine।"], why: "साफ़ नाम हों, तो कारख़ाने का कोई भी आदमी नियम पढ़ सकता है।" },
        { t: "Control room", do: ["Server0, Web Browser: 10.0.0.1, login करें।"], why: "Laser बंद का मतलब: किरण ख़ाली है। मशीन Off, Low और High जानती है।" },
        { t: "रोकने का नियम", do: ["Conditions, Add। Name: Stop", "If: Laser, On, is true।", "Then set: Machine Status to Off, और Siren On to true। OK।"], why: "पहले मशीन, फिर शोर। सबसे ज़रूरी काम सबसे ऊपर है।" },
        { t: "Siren का नियम", do: ["Add। Name: Clear", "If: Laser, On, is false।", "Then set: Siren On to false। OK।"], why: "Clear नियम में मशीन का कोई ज़िक्र नहीं। उसे ख़ुद नहीं चलना चाहिए। यहाँ जो नहीं लिखा, वही ज़रूरी है।" },
        { t: "मशीन चल रही है", do: ["Server के पेज पर: Machine, High।"], why: "पंखा तेज़ घूम रहा है। किरण ख़ाली है और सब ठीक है।" },
        { t: "कोई किरण में आ जाता है", do: ["ALT दबाए रखें और mouse को लाल किरण के ऊपर घुमाएँ।"], why: "मशीन रुक गई और siren लाल है। पेज पर laser हरा है, यहाँ इसका मतलब है: कोई किरण में है।", say: ["कोई मेरी किरण में है!", "तुरंत रुको। शोर करो।"] },
        { t: "यह लाल क्यों रहता है?", do: ["Mouse हटाएँ। Siren बजता रहता है।", "Laser, Advanced, Programming: main.js पढ़ें।"], why: "हर चीज़ का program पढ़ा जा सकता है। यह अपनी हालत तब तक रखता है जब तक ALT के साथ mouse, sensor के काले डिब्बे को न छुए। कुछ अजीब लगे, तो अंदाज़ा लगाने से पहले पढ़ें।" },
        { t: "किरण फिर ख़ाली है", do: ["ALT दबाएँ और mouse को काले डिब्बे के ऊपर घुमाएँ।", "High से मशीन हाथ से चलाएँ। फ़ाइल सेव करें।"], why: "Laser बंद, siren चुप, पर मशीन अब भी रुकी है। वह इंसान का इंतज़ार कर रही है। ठीक ऐसा ही होना चाहिए।", say: ["किरण फिर ख़ाली है।", "चुप हो जाओ। मशीन रुकी रहेगी।"] }
      ],
      fix: [["Laser में Wireless0 नहीं है", "Radio card नहीं लगा। Advanced, I/O Config, Network Adapter: PT-IOT-NM-1W।"], ["Laser चालू ही रहता है", "ALT दबाकर mouse को sensor के काले डिब्बे पर घुमाएँ, किरण पर नहीं।"], ["मशीन नहीं रुकती", "Stop नियम देखें: Machine, Status, to Off। और क्या मशीन login है?"], ["Refresh नहीं आता", "कोई ख़ाना ख़ाली है। पता, नाम और पासवर्ड फिर पढ़ें और Connect दोबारा दबाएँ।"]],
      quiz: ["मालिक चाहता है कि समय बचाने के लिए मशीन ख़ुद फिर चल पड़े। आप क्या कहेंगे?", "नहीं। किरण सिर्फ़ रेखा देखती है, उसके पीछे की जगह नहीं। कोई किरण के पीछे, ठीक मशीन के पास खड़ा हो सकता है। अपने-आप चलने से उसे चोट लग सकती है। इंसान पहले देखे, फिर बटन दबाए।"],
      test: [
        { q: "Trip sensor On कब बताता है?", o: ["जब कोई किरण में खड़ा हो", "जब रोशनी पहुँचे", "रात में"], w: "तब दूसरी तरफ़ रोशनी नहीं पहुँचती।" },
        { q: "मशीन ख़ुद फिर क्यों नहीं चलती?", o: ["शायद कोई अभी पास हो", "बिजली चली गई", "हम नियम भूल गए"], w: "पहले कोई इंसान देखे।" },
        { q: "Clear नियम में क्या लिखा है?", o: ["सिर्फ़ siren बंद हो", "मशीन चले", "Laser बिक जाए"], w: "जो नहीं लिखा, वह जानबूझकर है।" },
        { q: "Laser चालू क्यों रहा, हमने कैसे जाना?", o: ["उसका program पढ़ा", "नया ख़रीदा", "अंदाज़ा लगाया"], w: "Packet Tracer की हर चीज़ पढ़ी जा सकती है।" },
        { q: "हमारे Lab में मशीन क्या थी?", o: ["पंखा", "आरी", "गाड़ी"], w: "वह घूमता है, जाँच के लिए इतना काफ़ी है।" }
      ],
      ask: [
        ["क्या असली safety stop Wi-Fi और web server पर चल सकता है?", "नहीं। असली emergency stop सीधे तार से जुड़ा होता है या तय समय में रुकने वाले प्रमाणित safety system पर चलता है। नेटवर्क सिर्फ़ ऊपर से ख़बर देता है। हमारा Lab विचार दिखाता है, प्रमाणित हल नहीं।"],
        ["IT और OT में क्या फ़र्क़ है?", "IT data सँभालता है: mail, फ़ाइल, database। OT मशीनें और प्रक्रियाएँ चलाता है। OT में चालू रहना और सुरक्षा सबसे पहले हैं, update कम होते हैं, और डिवाइस अक्सर बीस साल चलते हैं।"],
        ["PLC क्या है?", "Programmable logic controller, यानी कारख़ाने का मज़बूत computer। वह sensor पढ़ता है, तय चक्कर में program चलाता है और output बदलता है, पक्के समय के अंदर।"],
        ["Modbus या OPC UA क्या है?", "ऐसे protocol जिनसे मशीनें data बाँटती हैं। Modbus पुराना और सरल है, उसमें कोई सुरक्षा नहीं। OPC UA नया है, encryption और data के विवरण के साथ।"],
        ["Factory और ऑफ़िस को कैसे अलग करते हैं?", "Purdue model या IEC 62443 के अनुसार zone और firewall से। दोनों के बीच DMZ होता है। ऑफ़िस के PC से controller तक कोई सीधा रास्ता नहीं।"],
        ["Predictive maintenance क्या है?", "Sensor कंपन, तापमान और बिजली नापते हैं। मान धीरे-धीरे बदलें, तो पुर्ज़ा टूटने से पहले बदल दिया जाता है। इससे अचानक रुकना बचता है।"]
      ]
    },
    bn: {
      title: "Smart factory", goal: "মানুষকে যন্ত্র থেকে বাঁচান: কেউ laser রশ্মিতে পা দিলেই যন্ত্র সঙ্গে সঙ্গে থামবে।",
      example: "Lift-এর দরজায় কেউ হাত দিলে তা আবার খুলে যায়। একটি অদৃশ্য রশ্মি হাতটি দেখেছে।", need: "Lab 84-এর city server, একটি trip sensor, একটি siren আর যন্ত্রের জায়গায় একটি পাখা",
      idea: [
        { t: "এটি কেন দরকার?", say: "কারখানার যন্ত্র শক্তিশালী আর দ্রুত। করাত বোঝে না সামনে কাঠ, নাকি হাত। মানুষ ক্লান্ত হয়, বা অন্য কিছু ভাবে। তাই যন্ত্রকেই বুঝতে হবে যে কেউ খুব কাছে, আর কিছু ঘটার আগেই থামতে হবে।", w: ["শক্তিশালী আর দ্রুত", "মানুষ ক্লান্ত হয়", "যন্ত্র নিজেই থামুক"] },
        { t: "মেঝের একটি রেখা", say: "অনেক কারখানায় মেঝেতে হলুদ রেখা থাকে। সেটি বলে: আর এগোবেন না। কিন্তু রেখা কিছু করতে পারে না। এবার ভাবুন রেখাটি টের পায়। কোনো পা সেটি পেরোলেই সব যন্ত্র থেমে যায়। এটিই আমাদের laser রশ্মি।", w: ["মানুষ", "টের পাওয়া রেখা", "যন্ত্র"] },
        { t: "Trip sensor", say: "Trip sensor-এর দুটি অংশ। একটি আলোর রশ্মি পাঠায়, অন্যটি তা নেয়। যতক্ষণ আলো পৌঁছায়, সব ঠিক। কেউ রশ্মিতে দাঁড়ালে আলো পৌঁছায় না, আর sensor জানায়: On। এটি সরল, আর সরল জিনিস কম খারাপ হয়।", w: ["আলো এল: ঠিক", "আলো নেই: কেউ আছে"] },
        { t: "থামে নিজে, চলে হাতে", say: "যন্ত্র নিজে থামতে পারে, কিন্তু নিজে আবার কখনও চলা উচিত নয়। হয়তো মানুষটি শুধু ঝুঁকেছেন, এখনও ওখানেই আছেন। তাই আগে একজন মানুষ দেখেন, তারপর বোতাম টেপেন। এই নিয়ম প্রতিটি আসল কারখানায় আছে।", w: ["থামা: নিজে নিজে", "চলা: শুধু মানুষের হাতে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা laser-এ radio card লাগাই আর সবাইকে login করাই। থামানোর নিয়ম আর siren-এর নিয়ম লিখি। তারপর যন্ত্র চালাই, রশ্মিতে পা দিই আর দেখি কী হয়।", w: ["Laser পায় radio", "নিয়ম: Stop", "নিয়ম: Clear", "রশ্মিতে পা দিন"] }
      ],
      steps: [
        { t: "কারখানার ঘর", do: ["Server, access point আর account Lab 84-এর মতো।", "End Devices, Home: Trip Sensor, Siren আর Ceiling Fan।"], why: "পাখাটি আমাদের যন্ত্র। এটি ঘোরে, পরীক্ষার জন্য এটুকুই যথেষ্ট।" },
        { t: "Sensor নিয়ে পড়ুন", do: ["Trip Sensor-এ ক্লিক করে Specifications পড়ুন।"], why: "এটি laser রশ্মি পেরোনোর খবর দেয়। ALT আর mouse দিয়ে আপনি সেই মানুষ সাজেন।" },
        { t: "Laser পায় radio", do: ["Trip Sensor, Advanced, I/O Config।", "Network Adapter: PT-IOT-NM-1W"], why: "এটি আপনি RFID reader থেকে জানেন। কারখানা থেকে এতে শুধু কেবলের পোর্ট আসে।" },
        { t: "সবাই login করে", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "নাম: Laser, Siren আর Machine।"], why: "নাম স্পষ্ট হলে কারখানার যে কেউ নিয়ম পড়তে পারেন।" },
        { t: "Control room", do: ["Server0, Web Browser: 10.0.0.1, login করুন।"], why: "Laser বন্ধ মানে: রশ্মি ফাঁকা। যন্ত্র জানে Off, Low আর High।" },
        { t: "থামানোর নিয়ম", do: ["Conditions, Add। Name: Stop", "If: Laser, On, is true।", "Then set: Machine Status to Off, আর Siren On to true। OK।"], why: "আগে যন্ত্র, তারপর শব্দ। সবচেয়ে জরুরি কাজটি সবার উপরে।" },
        { t: "Siren-এর নিয়ম", do: ["Add। Name: Clear", "If: Laser, On, is false।", "Then set: Siren On to false। OK।"], why: "Clear নিয়মে যন্ত্রের কথা একেবারেই নেই। সেটি নিজে চলা উচিত নয়। এখানে যা নেই, সেটাই জরুরি।" },
        { t: "যন্ত্র চলছে", do: ["Server-এর পাতায়: Machine, High।"], why: "পাখা জোরে ঘুরছে। রশ্মি ফাঁকা, সব ঠিক।" },
        { t: "কেউ রশ্মিতে পা দিল", do: ["ALT চেপে ধরে mouse-টি লাল রশ্মির উপরে নিন।"], why: "যন্ত্র থেমে গেছে, siren লাল। পাতায় laser সবুজ, এখানে তার মানে: কেউ রশ্মিতে আছে।", say: ["কেউ আমার রশ্মিতে!", "এখনই থামো। শব্দ করো।"] },
        { t: "লাল থেকে যায় কেন?", do: ["Mouse সরান। Siren বাজতেই থাকে।", "Laser, Advanced, Programming: main.js পড়ুন।"], why: "প্রতিটি জিনিসের program পড়া যায়। এটি নিজের অবস্থা ধরে রাখে, যতক্ষণ না ALT সহ mouse sensor-এর কালো বাক্স ছোঁয়। কিছু অবাক করলে আন্দাজের আগে পড়ুন।" },
        { t: "রশ্মি আবার ফাঁকা", do: ["ALT চেপে mouse-টি কালো বাক্সের উপরে নিন।", "High দিয়ে যন্ত্র হাতে চালান। ফাইল সেভ করুন।"], why: "Laser বন্ধ, siren চুপ, কিন্তু যন্ত্র এখনও থেমে। সে একজন মানুষের অপেক্ষায়। ঠিক এমনটাই হওয়া উচিত।", say: ["রশ্মি আবার ফাঁকা।", "চুপ করো। যন্ত্র অপেক্ষা করবে।"] }
      ],
      fix: [["Laser-এ Wireless0 নেই", "Radio card নেই। Advanced, I/O Config, Network Adapter: PT-IOT-NM-1W।"], ["Laser চালুই থাকে", "ALT চেপে mouse-টি sensor-এর কালো বাক্সে নিন, রশ্মিতে নয়।"], ["যন্ত্র থামে না", "Stop নিয়ম দেখুন: Machine, Status, to Off। আর যন্ত্রটি আদৌ login করেছে?"], ["Refresh আসে না", "কোনো একটি ঘর ফাঁকা। ঠিকানা, নাম আর পাসওয়ার্ড আবার পড়ুন, তারপর Connect টিপুন।"]],
      quiz: ["মালিক চান সময় বাঁচাতে যন্ত্র নিজেই আবার চলুক। আপনি কী বলবেন?", "না। রশ্মি শুধু রেখাটি দেখে, তার পেছনের জায়গা নয়। কেউ হয়তো রশ্মির পেছনে, একদম যন্ত্রের কাছে দাঁড়িয়ে। নিজে চললে তিনি আহত হতে পারেন। আগে একজন মানুষ দেখবেন, তারপর বোতাম টিপবেন।"],
      test: [
        { q: "Trip sensor কখন On জানায়?", o: ["কেউ রশ্মিতে দাঁড়ালে", "আলো পৌঁছালে", "রাতে"], w: "তখন অন্য দিকে আলো পৌঁছায় না।" },
        { q: "যন্ত্র নিজে আবার চলে না কেন?", o: ["কেউ হয়তো এখনও কাছে", "বিদ্যুৎ নেই", "আমরা নিয়ম ভুলেছি"], w: "আগে একজন মানুষ দেখবেন।" },
        { q: "Clear নিয়মে কী লেখা?", o: ["শুধু siren বন্ধ হবে", "যন্ত্র চলবে", "Laser বিক্রি হবে"], w: "যা নেই, তা ইচ্ছে করেই নেই।" },
        { q: "Laser চালু রইল কেন, আমরা জানলাম কীভাবে?", o: ["তার program পড়ে", "নতুন কিনে", "আন্দাজ করে"], w: "Packet Tracer-এর সব জিনিসই পড়া যায়।" },
        { q: "আমাদের Lab-এ যন্ত্রটি কী ছিল?", o: ["একটি পাখা", "একটি করাত", "একটি গাড়ি"], w: "এটি ঘোরে, পরীক্ষার জন্য তাতেই হয়।" }
      ],
      ask: [
        ["আসল safety stop কি Wi-Fi আর web server দিয়ে চলতে পারে?", "না। আসল emergency stop সরাসরি তারে জোড়া, বা বাঁধা সময়ে সাড়া দেওয়া অনুমোদিত safety system-এ চলে। নেটওয়ার্ক শুধু বাড়তি খবর দেয়। আমাদের Lab ভাবনাটি দেখায়, অনুমোদিত সমাধান নয়।"],
        ["IT আর OT-র তফাত কী?", "IT data নিয়ে কাজ করে: mail, ফাইল, database। OT যন্ত্র আর প্রক্রিয়া চালায়। OT-তে চালু থাকা আর নিরাপত্তা সবার আগে, update কম হয়, আর ডিভাইস প্রায়ই কুড়ি বছর চলে।"],
        ["PLC কী?", "Programmable logic controller, কারখানার মজবুত computer। এটি sensor পড়ে, বাঁধা চক্রে program চালায় আর output বদলায়, নিশ্চিত সময়ের মধ্যে।"],
        ["Modbus বা OPC UA কী?", "যে protocol দিয়ে যন্ত্রেরা data আদানপ্রদান করে। Modbus পুরোনো আর সরল, তাতে সুরক্ষা নেই। OPC UA আধুনিক, encryption আর data-র বর্ণনা সহ।"],
        ["কারখানা আর অফিস আলাদা করবেন কীভাবে?", "Purdue model বা IEC 62443 মেনে zone আর firewall দিয়ে। দুটির মাঝে থাকে DMZ। অফিসের PC থেকে controller পর্যন্ত কোনো সোজা পথ নেই।"],
        ["Predictive maintenance কী?", "Sensor কাঁপুনি, তাপমাত্রা আর বিদ্যুৎ মাপে। মান ধীরে ধীরে বদলালে যন্ত্রাংশ ভাঙার আগেই বদলানো হয়। এতে হঠাৎ থেমে যাওয়া বাঁচে।"]
      ]
    }
  };
}
