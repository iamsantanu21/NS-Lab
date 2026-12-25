{
  const F = ["Sensor1", "Sensor2", "MCU", "Display", "link"], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  window.LAB = {
    title: "Smart parking",
    goal: "Count the free parking places with two sensors and a small program, and show the number on a display.",
    example: "At the entrance of a car park a sign says: 2 places free. Nobody has to drive around and search.",
    need: "One MCU board, two metal sensors, one LCD display and two old cars",
    file: "83-smart-parking.pkt", audio: true, z: .74,
    nodes: { Sensor1: { x: 130, y: 112, kind: "thing", ip: "A0" }, Sensor2: { x: 130, y: 192, kind: "thing", ip: "A1" }, MCU: { x: 350, y: 152, kind: "mcu", ip: "JavaScript" }, Display: { x: 580, y: 152, kind: "thing", ip: "D0" } },
    links: [["Sensor1", "MCU"], ["Sensor2", "MCU"], ["MCU", "Display"]],
    idea: [
      { t: "Why do we need this?", say: "In big cities many cars drive around only because they are looking for a parking place. This costs time and fuel, and it makes the air bad. If every driver knew where a place is free, they would drive there directly. For this somebody must count the places, all the time.", w: ["Searching costs time", "Searching costs fuel", "A sign helps everybody"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 6 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7.5 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "The man with the notebook", say: "In the old days a man stood at the car park. He looked at every place and wrote down: taken, free, taken. Then he put the number on a board at the entrance. After one minute he began again. Our small computer does exactly this work, but it never gets tired.", w: ["Look", "Count", "Show"],
        draw: [{ k: "part", x: 130, y: 200, w: 160, h: 70, t: 0, at: 4 }, { k: "part", x: 320, y: 200, w: 160, h: 70, t: 1, key: true, at: 6 }, { k: "part", x: 510, y: 200, w: 160, h: 70, t: 2, at: 9 }] },
      { t: "Eyes, brain and mouth", say: "The eyes are two metal sensors. A car is made of metal, so the sensor feels it. The brain is an MCU, a tiny computer on a board, like an Arduino. The mouth is a display. They are joined by simple wires, without any network.", w: ["Eyes: metal sensors", "Brain: the MCU", "Mouth: the display"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "The program", say: "The program has two parts. Setup runs once, when the board gets power. Loop runs again and again. It reads both sensors. A sensor gives a number between 0 and 1023. Above 500 we say: here stands a car. Then it takes the cars away from two and writes the rest on the display.", w: ["setup: once", "loop: again and again", "Above 500: a car"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 6.5 }, { k: "row", x: 110, y: 290, t: 2, at: 13 }] },
      { t: "Our plan", say: "We join two sensors and a display to the board. We write the program and start it. Then we drive the cars to the sensors and watch the number: two, one, full.", w: ["Join the parts", "Write the program", "Drive the cars", "2, 1, full"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 5 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "The parts", img: "01-placed", hi: [30, 214, 340, 354], show: F, do: ["Components, Boards: MCU. Sensors: two Metal Sensors. Actuators: LCD.", "End Devices, Smart City: Old Car.", "Cable IoT Custom Cable: first sensor to A0, second sensor to A1, LCD to D0."], why: "A means analog: a number between 0 and 1023. D means digital. The program will use exactly these names." },
      { t: "Read the names of the ports", img: "08-slots", hi: [188, 402, 104, 204], show: F, do: ["Click the board with the cable and read the menu slowly."], why: "A port that is in use disappears from the menu, and the names below move up. So the next free name is easily hit by mistake. We wanted A1, clicked A2, and the second place was always free." },
      { t: "Make the car of metal", img: "02-carcode", hi: [416, 160, 650, 22], show: F, do: ["Old Car, Advanced, Programming, open Old Car, main.js.", "Write a new first line. Then Stop and Run."], cmd: "setDeviceProperty(getName(), \"ALLOY\", 1000);", why: "In Packet Tracer the old car does not say that it is made of metal. This line says it. A real car needs no program for that." },
      { t: "A new project", img: "03-newproject", hi: [560, 236, 368, 300], show: F, do: ["Click the MCU, Programming, New.", "Name: Parking. Template: Empty - JavaScript. Create."], why: "Inside the board there is room for programs. JavaScript is the language that also runs in websites." },
      { t: "Write the program", img: "04-code", hi: P(82, 218), show: F, do: ["Open main.js, delete everything and write this."], cmd: "function setup() {\n  pinMode(0, OUTPUT);          // LCD on D0\n}\n\nfunction loop() {\n  var car1 = analogRead(A0) > 500;   // sensor 1\n  var car2 = analogRead(A1) > 500;   // sensor 2\n  var free = 2;\n  if (car1) free = free - 1;\n  if (car2) free = free - 1;\n\n  if (free > 0) {\n    customWrite(0, \"Free slots: \" + free);\n  } else {\n    customWrite(0, \"PARKING FULL\");\n  }\n  Serial.println(\"free = \" + free);\n  delay(1000);\n}", why: "Read it like a story: read both sensors, begin with two, take one away for every car, write the result, wait one second." },
      { t: "Run", img: "05-run", hi: P(295, 330), show: F, do: ["Click Run.", "Look at the box below and at the display."], why: "Every second a new line: free = 2. The display outside says: Free slots: 2. No car has come yet." },
      { t: "The first car", img: "06-car1", hi: [14, 214, 344, 340], show: F, do: ["Drag the car beside the first sensor."], why: "After one second the display says 1. The sensor feels the metal, the number jumps over 500, and the program counts." },
      { t: "The second car, but nobody sees it", img: "07-wrongside", hi: [226, 226, 142, 308], show: F, do: ["Copy the car with Ctrl+C and Ctrl+V. The program is copied too.", "Put the copy to the right of the second sensor."], why: "Two cars, but still one free place. In our test the sensor did not feel the car on this side. In real car parks too, the place of the sensor decides whether it works." },
      { t: "Full", img: "09-full", hi: [14, 210, 344, 340], show: F, do: ["Put the car to the left of the sensor.", "Drive one car away and look what happens.", "Save the file."], why: "PARKING FULL. Drive a car away, and one second later a place is free again." }
    ],
    fix: [["The display stays empty", "Does the program run? The button must say Stop. And the LCD must hang on D0."], ["The number never changes", "The car has no metal property. Write the line in the program of the car and start it again."], ["One place is always free", "The sensor hangs on a wrong port, for example A2 instead of A1. Hold the mouse on the end of the cable, there you see the name."], ["The car is there but is not counted", "Move it nearer, and to the left side of the sensor."]],
    quiz: ["A third parking place is built. What do you change in the program?", "Join a third sensor to A2. In the program free begins with 3, and you add car3 with analogRead(A2) and one more if line. Everything else stays."],
    test: [
      { q: "What is an MCU?", o: ["A tiny computer on a board", "A kind of car", "A long cable"], a: 0, w: "An Arduino is a well-known example." },
      { q: "How often does loop run?", o: ["Once", "Again and again", "Only at night"], a: 1, w: "Setup runs once, loop without end." },
      { q: "What does the number 500 do in the program?", o: ["It is the border between free and taken", "It is the price for parking", "It is the number of cars"], a: 0, w: "The sensor gives 0 to 1023." },
      { q: "Why was the second car not counted at first?", o: ["It stood on the wrong side of the sensor", "It was red", "The display was too small"], a: 0, w: "The place of a sensor is important." },
      { q: "What does A0 mean?", o: ["An analog input", "A Wi-Fi name", "An IP address"], a: 0, w: "It reads a number, not only yes or no." }
    ],
    ask: [
      ["What is the difference between analog and digital inputs?", "A digital input knows only two states, high and low. An analog input measures a voltage and turns it into a number with a converter, with 10 bits from 0 to 1023."],
      ["What is a threshold?", "The border at which a measured value becomes a decision, here 500. You find it by measuring both cases and choosing a value with a safe distance to both."],
      ["What does the delay at the end of loop do?", "It lets the program rest, here for one second. Without it the board would write thousands of lines. But during the delay it sees nothing. For fast events you use interrupts."],
      ["Which sensors are used in real car parks?", "Magnetic sensors in the ground, ultrasound under the ceiling, or cameras. Each has weaknesses, for example dirt, snow or metal nearby."],
      ["How would you connect 500 places?", "Small sensors with a battery send by LoRaWAN or NB-IoT to a server. The server counts and sends the numbers to the signs and to an app."],
      ["Why is a serial output useful?", "It shows what the program is thinking. If the display is wrong, you see at once whether the counting or the display is the problem."]
    ],
    hi: {
      title: "Smart parking", goal: "दो sensor और छोटे program से parking की ख़ाली जगहें गिनें और नंबर display पर दिखाएँ।",
      example: "Parking के दरवाज़े पर लिखा है: 2 जगह ख़ाली। किसी को घूम-घूमकर ढूँढना नहीं पड़ता।", need: "एक MCU board, दो metal sensor, एक LCD display और दो पुरानी car",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "बड़े शहरों में बहुत-सी गाड़ियाँ सिर्फ़ इसलिए घूमती हैं कि उन्हें parking की जगह चाहिए। इसमें समय और तेल जाता है, और हवा ख़राब होती है। अगर हर driver को पता हो कि जगह कहाँ ख़ाली है, तो वह सीधे वहीं जाए। इसके लिए किसी को हर समय जगहें गिननी होंगी।", w: ["ढूँढने में समय जाता है", "ढूँढने में तेल जाता है", "Board सबकी मदद करता है"] },
        { t: "कॉपी वाला आदमी", say: "पहले parking में एक आदमी खड़ा रहता था। वह हर जगह देखता और लिखता: भरी, ख़ाली, भरी। फिर दरवाज़े के board पर नंबर लगाता। एक मिनट बाद फिर शुरू करता। हमारा छोटा computer ठीक यही काम करता है, पर वह कभी थकता नहीं।", w: ["देखो", "गिनो", "दिखाओ"] },
        { t: "आँख, दिमाग़ और मुँह", say: "आँखें हैं दो metal sensor। गाड़ी धातु की होती है, इसलिए sensor उसे महसूस करता है। दिमाग़ है MCU, यानी board पर बना छोटा computer, जैसे Arduino। मुँह है display। ये साधारण तारों से जुड़े हैं, बिना किसी नेटवर्क के।", w: ["आँख: metal sensor", "दिमाग़: MCU", "मुँह: display"] },
        { t: "Program", say: "Program के दो हिस्से हैं। setup एक बार चलता है, जब board को बिजली मिलती है। loop बार-बार चलता है। वह दोनों sensor पढ़ता है। Sensor 0 से 1023 तक का नंबर देता है। 500 से ऊपर मतलब यहाँ गाड़ी खड़ी है। फिर वह दो में से गाड़ियाँ घटाता है और बाक़ी display पर लिखता है।", w: ["setup: एक बार", "loop: बार-बार", "500 से ऊपर: गाड़ी"] },
        { t: "हमारी योजना", say: "हम board से दो sensor और एक display जोड़ते हैं। Program लिखकर चलाते हैं। फिर गाड़ियाँ sensor के पास ले जाते हैं और नंबर देखते हैं: दो, एक, भरी।", w: ["हिस्से जोड़ें", "Program लिखें", "गाड़ियाँ चलाएँ", "2, 1, भरी"] }
      ],
      steps: [
        { t: "सारे हिस्से", do: ["Components, Boards: MCU। Sensors: दो Metal Sensor। Actuators: LCD।", "End Devices, Smart City: Old Car।", "IoT Custom Cable: पहला sensor A0 पर, दूसरा A1 पर, LCD D0 पर।"], why: "A का मतलब analog: 0 से 1023 तक का नंबर। D का मतलब digital। Program ठीक यही नाम इस्तेमाल करेगा।" },
        { t: "पोर्ट के नाम पढ़ें", do: ["केबल से board पर क्लिक करें और menu आराम से पढ़ें।"], why: "जो पोर्ट लग चुका, वह menu से हट जाता है और नीचे के नाम ऊपर खिसक आते हैं। इसलिए ग़लती से अगला नाम दब जाता है। हमें A1 चाहिए था, A2 दब गया, और दूसरी जगह हमेशा ख़ाली दिखी।" },
        { t: "गाड़ी को धातु का बनाएँ", do: ["Old Car, Advanced, Programming, Old Car खोलें, main.js।", "नई पहली पंक्ति लिखें। फिर Stop और Run।"], why: "Packet Tracer में पुरानी गाड़ी नहीं बताती कि वह धातु की है। यह पंक्ति बताती है। असली गाड़ी को इसके लिए program नहीं चाहिए।" },
        { t: "नया project", do: ["MCU पर क्लिक करें, Programming, New।", "Name: Parking। Template: Empty - JavaScript। Create।"], why: "Board के अंदर program के लिए जगह है। JavaScript वही भाषा है जो website में भी चलती है।" },
        { t: "Program लिखें", do: ["main.js खोलें, सब मिटाएँ और यह लिखें।"], why: "इसे कहानी की तरह पढ़ें: दोनों sensor पढ़ो, दो से शुरू करो, हर गाड़ी पर एक घटाओ, नतीजा लिखो, एक सेकंड रुको।" },
        { t: "Run", do: ["Run पर क्लिक करें।", "नीचे का डिब्बा और display देखें।"], why: "हर सेकंड एक नई पंक्ति: free = 2। बाहर display पर लिखा है: Free slots: 2। अभी कोई गाड़ी नहीं आई।" },
        { t: "पहली गाड़ी", do: ["गाड़ी को खींचकर पहले sensor के पास रखें।"], why: "एक सेकंड बाद display 1 दिखाता है। Sensor धातु महसूस करता है, नंबर 500 से ऊपर जाता है, और program गिन लेता है।" },
        { t: "दूसरी गाड़ी, पर किसी ने नहीं देखी", do: ["Ctrl+C और Ctrl+V से गाड़ी की copy बनाएँ। Program भी साथ आता है।", "Copy को दूसरे sensor के दाईं तरफ़ रखें।"], why: "दो गाड़ियाँ हैं, फिर भी एक जगह ख़ाली दिखती है। हमारे test में sensor ने इस तरफ़ गाड़ी महसूस नहीं की। असली parking में भी sensor की जगह से ही तय होता है कि वह काम करेगा या नहीं।" },
        { t: "भर गई", do: ["गाड़ी को sensor के बाईं तरफ़ रखें।", "एक गाड़ी हटाएँ और देखें क्या होता है।", "फ़ाइल सेव करें।"], why: "PARKING FULL। एक गाड़ी हटाएँ, और एक सेकंड बाद फिर एक जगह ख़ाली है।" }
      ],
      fix: [["Display ख़ाली रहता है", "Program चल रहा है? बटन पर Stop लिखा होना चाहिए। और LCD D0 पर होना चाहिए।"], ["नंबर कभी नहीं बदलता", "गाड़ी में धातु वाली पंक्ति नहीं है। गाड़ी के program में लिखें और फिर चलाएँ।"], ["एक जगह हमेशा ख़ाली रहती है", "Sensor ग़लत पोर्ट पर है, जैसे A1 की जगह A2। केबल के सिरे पर mouse रखें, वहाँ नाम दिखता है।"], ["गाड़ी है पर गिनी नहीं जाती", "उसे और पास लाएँ, और sensor के बाईं तरफ़ रखें।"]],
      quiz: ["तीसरी parking जगह बनी। Program में क्या बदलेंगे?", "तीसरा sensor A2 पर लगाएँ। Program में free 3 से शुरू हो, और analogRead(A2) वाला car3 और एक if पंक्ति जोड़ें। बाक़ी सब वैसा ही रहता है।"],
      test: [
        { q: "MCU क्या है?", o: ["Board पर बना छोटा computer", "एक तरह की गाड़ी", "लंबी केबल"], w: "Arduino इसका जाना-माना उदाहरण है।" },
        { q: "loop कितनी बार चलता है?", o: ["एक बार", "बार-बार", "सिर्फ़ रात में"], w: "setup एक बार, loop बिना रुके।" },
        { q: "Program में 500 क्या करता है?", o: ["ख़ाली और भरी के बीच की सीमा है", "Parking का दाम है", "गाड़ियों की गिनती है"], w: "Sensor 0 से 1023 देता है।" },
        { q: "दूसरी गाड़ी पहले क्यों नहीं गिनी गई?", o: ["वह sensor की ग़लत तरफ़ थी", "वह लाल थी", "Display बहुत छोटा था"], w: "Sensor की जगह बहुत ज़रूरी है।" },
        { q: "A0 का मतलब क्या है?", o: ["Analog input", "Wi-Fi का नाम", "IP पता"], w: "वह नंबर पढ़ता है, सिर्फ़ हाँ या ना नहीं।" }
      ],
      ask: [
        ["Analog और digital input में क्या फ़र्क़ है?", "Digital input सिर्फ़ दो हालत जानता है, high और low। Analog input voltage नापता है और converter से उसे नंबर बनाता है, 10 bit में 0 से 1023।"],
        ["Threshold क्या है?", "वह सीमा जहाँ नापा हुआ मान फ़ैसला बन जाता है, यहाँ 500। दोनों हालत नापकर ऐसा मान चुनते हैं जो दोनों से सुरक्षित दूरी पर हो।"],
        ["loop के अंत में delay क्या करता है?", "वह program को आराम देता है, यहाँ एक सेकंड। इसके बिना board हज़ारों पंक्तियाँ लिखता। पर delay के दौरान वह कुछ नहीं देखता। तेज़ घटनाओं के लिए interrupt होते हैं।"],
        ["असली parking में कौन-से sensor लगते हैं?", "ज़मीन में magnetic sensor, छत के नीचे ultrasound, या camera। हर एक की कमज़ोरी है, जैसे धूल, बर्फ़ या पास की धातु।"],
        ["500 जगहें कैसे जोड़ेंगे?", "Battery वाले छोटे sensor LoRaWAN या NB-IoT से server को भेजते हैं। Server गिनता है और नंबर board और app को भेजता है।"],
        ["Serial output क्यों काम आता है?", "वह दिखाता है कि program क्या सोच रहा है। Display ग़लत हो तो तुरंत पता चलता है कि गिनती में गड़बड़ है या display में।"]
      ]
    },
    bn: {
      title: "Smart parking", goal: "দুটি sensor আর একটি ছোট program দিয়ে parking-এর খালি জায়গা গুনুন, আর সংখ্যাটি display-তে দেখান।",
      example: "Parking-এর দরজায় লেখা: 2টি জায়গা খালি। কাউকে ঘুরে ঘুরে খুঁজতে হয় না।", need: "একটি MCU board, দুটি metal sensor, একটি LCD display আর দুটি পুরোনো গাড়ি",
      idea: [
        { t: "এটি কেন দরকার?", say: "বড় শহরে অনেক গাড়ি ঘোরে শুধু parking-এর জায়গা খুঁজতে। এতে সময় আর তেল যায়, বাতাসও খারাপ হয়। কোথায় জায়গা খালি তা প্রতিটি চালক জানলে সোজা সেখানেই যেতেন। তার জন্য কাউকে সারাক্ষণ জায়গা গুনতে হবে।", w: ["খুঁজতে সময় যায়", "খুঁজতে তেল যায়", "Board সবাইকে সাহায্য করে"] },
        { t: "খাতা হাতে লোকটি", say: "আগে parking-এ একজন লোক দাঁড়িয়ে থাকতেন। তিনি প্রতিটি জায়গা দেখে লিখতেন: ভরা, খালি, ভরা। তারপর দরজার board-এ সংখ্যা বসাতেন। এক মিনিট পরে আবার শুরু করতেন। আমাদের ছোট computer ঠিক এই কাজটিই করে, কিন্তু কখনও ক্লান্ত হয় না।", w: ["দেখো", "গোনো", "দেখাও"] },
        { t: "চোখ, মাথা আর মুখ", say: "চোখ হলো দুটি metal sensor। গাড়ি ধাতুর তৈরি, তাই sensor তা টের পায়। মাথা হলো MCU, মানে board-এর উপর একটি ছোট computer, যেমন Arduino। মুখ হলো display। এগুলি সাধারণ তারে জোড়া, কোনো নেটওয়ার্ক ছাড়াই।", w: ["চোখ: metal sensor", "মাথা: MCU", "মুখ: display"] },
        { t: "Program", say: "Program-এর দুটি ভাগ। setup একবার চলে, যখন board বিদ্যুৎ পায়। loop বারবার চলে। সে দুটি sensor পড়ে। Sensor 0 থেকে 1023 পর্যন্ত একটি সংখ্যা দেয়। 500-এর উপরে মানে এখানে গাড়ি আছে। তারপর সে দুই থেকে গাড়ি বাদ দেয় আর বাকিটা display-তে লেখে।", w: ["setup: একবার", "loop: বারবার", "500-এর উপরে: গাড়ি"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা board-এ দুটি sensor আর একটি display জুড়ি। Program লিখে চালাই। তারপর গাড়িগুলি sensor-এর কাছে নিয়ে সংখ্যাটি দেখি: দুই, এক, ভরা।", w: ["অংশগুলি জুড়ুন", "Program লিখুন", "গাড়ি চালান", "2, 1, ভরা"] }
      ],
      steps: [
        { t: "সব অংশ", do: ["Components, Boards: MCU। Sensors: দুটি Metal Sensor। Actuators: LCD।", "End Devices, Smart City: Old Car।", "IoT Custom Cable: প্রথম sensor A0-তে, দ্বিতীয়টি A1-এ, LCD D0-তে।"], why: "A মানে analog: 0 থেকে 1023 পর্যন্ত সংখ্যা। D মানে digital। Program ঠিক এই নামগুলিই ব্যবহার করবে।" },
        { t: "পোর্টের নাম পড়ুন", do: ["কেবল নিয়ে board-এ ক্লিক করুন আর menu ধীরে পড়ুন।"], why: "যে পোর্ট লেগে গেছে, সেটি menu থেকে সরে যায়, আর নিচের নামগুলি উপরে উঠে আসে। তাই ভুল করে পরের নামটি টেপা হয়ে যায়। আমরা A1 চেয়েছিলাম, টিপেছি A2, আর দ্বিতীয় জায়গাটি সবসময় খালি দেখাত।" },
        { t: "গাড়িকে ধাতুর বানান", do: ["Old Car, Advanced, Programming, Old Car খুলুন, main.js।", "নতুন প্রথম লাইন লিখুন। তারপর Stop আর Run।"], why: "Packet Tracer-এ পুরোনো গাড়ি বলে না যে সে ধাতুর। এই লাইনটি তা বলে। আসল গাড়ির এর জন্য program লাগে না।" },
        { t: "নতুন project", do: ["MCU-তে ক্লিক করুন, Programming, New।", "Name: Parking। Template: Empty - JavaScript। Create।"], why: "Board-এর ভেতরে program রাখার জায়গা আছে। JavaScript সেই ভাষা, যা website-এও চলে।" },
        { t: "Program লিখুন", do: ["main.js খুলে সব মুছে এটি লিখুন।"], why: "গল্পের মতো পড়ুন: দুটি sensor পড়ো, দুই থেকে শুরু করো, প্রতি গাড়িতে এক কমাও, ফল লেখো, এক সেকেন্ড থামো।" },
        { t: "Run", do: ["Run-এ ক্লিক করুন।", "নিচের বাক্স আর display দেখুন।"], why: "প্রতি সেকেন্ডে নতুন একটি লাইন: free = 2। বাইরে display-তে লেখা: Free slots: 2। এখনও কোনো গাড়ি আসেনি।" },
        { t: "প্রথম গাড়ি", do: ["গাড়িটি টেনে প্রথম sensor-এর পাশে রাখুন।"], why: "এক সেকেন্ড পরে display 1 দেখায়। Sensor ধাতু টের পায়, সংখ্যা 500 ছাড়ায়, আর program গোনে।" },
        { t: "দ্বিতীয় গাড়ি, কিন্তু কেউ দেখে না", do: ["Ctrl+C আর Ctrl+V দিয়ে গাড়ির copy বানান। Program-ও সঙ্গে আসে।", "Copy-টি দ্বিতীয় sensor-এর ডান পাশে রাখুন।"], why: "দুটি গাড়ি, তবু একটি জায়গা খালি দেখায়। আমাদের পরীক্ষায় sensor এই পাশে গাড়ি টের পায়নি। আসল parking-এও sensor কোথায় বসানো, তাতেই ঠিক হয় সে কাজ করবে কি না।" },
        { t: "ভরা", do: ["গাড়িটি sensor-এর বাঁ পাশে রাখুন।", "একটি গাড়ি সরিয়ে দেখুন কী হয়।", "ফাইল সেভ করুন।"], why: "PARKING FULL। একটি গাড়ি সরান, এক সেকেন্ড পরে আবার একটি জায়গা খালি।" }
      ],
      fix: [["Display ফাঁকা থাকে", "Program কি চলছে? বোতামে Stop লেখা থাকতে হবে। আর LCD থাকতে হবে D0-তে।"], ["সংখ্যা কখনও বদলায় না", "গাড়িতে ধাতুর লাইনটি নেই। গাড়ির program-এ লিখে আবার চালান।"], ["একটি জায়গা সবসময় খালি", "Sensor ভুল পোর্টে, যেমন A1-এর বদলে A2। কেবলের মাথায় mouse রাখুন, নাম দেখা যাবে।"], ["গাড়ি আছে কিন্তু গোনা হয় না", "আরও কাছে আনুন, আর sensor-এর বাঁ পাশে রাখুন।"]],
      quiz: ["তৃতীয় একটি parking জায়গা হলো। Program-এ কী বদলাবেন?", "তৃতীয় sensor A2-তে জুড়ুন। Program-এ free শুরু হবে 3 থেকে, আর analogRead(A2) দিয়ে car3 ও আরেকটি if লাইন যোগ করুন। বাকি সব একই থাকে।"],
      test: [
        { q: "MCU কী?", o: ["Board-এর উপর ছোট computer", "এক ধরনের গাড়ি", "লম্বা কেবল"], w: "Arduino এর চেনা উদাহরণ।" },
        { q: "loop কতবার চলে?", o: ["একবার", "বারবার", "শুধু রাতে"], w: "setup একবার, loop অবিরাম।" },
        { q: "Program-এ 500 কী করে?", o: ["খালি আর ভরার মাঝের সীমা", "Parking-এর দাম", "গাড়ির সংখ্যা"], w: "Sensor 0 থেকে 1023 দেয়।" },
        { q: "দ্বিতীয় গাড়িটি প্রথমে গোনা হয়নি কেন?", o: ["সেটি sensor-এর ভুল পাশে ছিল", "সেটি লাল ছিল", "Display খুব ছোট ছিল"], w: "Sensor কোথায় বসানো, তা জরুরি।" },
        { q: "A0 মানে কী?", o: ["একটি analog input", "Wi-Fi-এর নাম", "IP ঠিকানা"], w: "এটি সংখ্যা পড়ে, শুধু হ্যাঁ বা না নয়।" }
      ],
      ask: [
        ["Analog আর digital input-এর তফাত কী?", "Digital input শুধু দুটি অবস্থা জানে, high আর low। Analog input voltage মাপে আর converter দিয়ে সংখ্যা বানায়, 10 bit-এ 0 থেকে 1023।"],
        ["Threshold কী?", "যে সীমায় মাপা মান সিদ্ধান্ত হয়ে যায়, এখানে 500। দুটি অবস্থাই মেপে এমন মান বাছতে হয়, যা দুটির থেকেই নিরাপদ দূরে।"],
        ["loop-এর শেষে delay কী করে?", "Program-কে বিশ্রাম দেয়, এখানে এক সেকেন্ড। এটি না থাকলে board হাজার হাজার লাইন লিখত। কিন্তু delay-এর সময় সে কিছু দেখে না। দ্রুত ঘটনার জন্য interrupt আছে।"],
        ["আসল parking-এ কোন sensor থাকে?", "মাটিতে magnetic sensor, ছাদের নিচে ultrasound, বা camera। প্রতিটির দুর্বলতা আছে, যেমন ধুলো, বরফ বা কাছের ধাতু।"],
        ["500টি জায়গা কীভাবে জুড়বেন?", "Battery-চালিত ছোট sensor LoRaWAN বা NB-IoT দিয়ে server-এ পাঠায়। Server গুনে সংখ্যাটি board আর app-এ পাঠায়।"],
        ["Serial output কেন কাজে লাগে?", "এটি দেখায় program কী ভাবছে। Display ভুল হলে সঙ্গে সঙ্গে বোঝা যায় গোনায় সমস্যা, না display-তে।"]
      ]
    }
  };
}
