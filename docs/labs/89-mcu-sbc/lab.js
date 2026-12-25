{
  const A = ["MCU0", "LED0", "Switch0", "SBC0", "LED1", "link"], O = [416, 576, 660, 108], K = (a, b) => [574, 2 * a - 10, 498, 2 * (b - a) + 20];
  window.LAB = {
    title: "MCU and SBC programming",
    goal: "Write your first two programs for things: a switch that turns on a lamp, and a lamp that blinks.",
    example: "In every washing machine and every toy car there is a tiny computer that runs one single program.",
    need: "One MCU board, one SBC board, two LEDs and a rocker switch",
    file: "89-mcu-sbc.pkt", audio: true, z: .74,
    nodes: { Switch0: { x: 120, y: 106, kind: "thing" }, MCU0: { x: 350, y: 106, kind: "mcu" }, LED0: { x: 580, y: 106, kind: "thing" }, SBC0: { x: 350, y: 192, kind: "mcu" }, LED1: { x: 580, y: 192, kind: "thing" } },
    links: [["Switch0", "MCU0"], ["MCU0", "LED0"], ["SBC0", "LED1"]],
    idea: [
      { t: "Why do we need this?", say: "In the last labs we bought finished things: a finished lamp, a finished door. But what if you need something that nobody sells? Then you build it yourself: a small computer board, a few parts, and a program with ten lines. This is easier than most people think.", w: ["Finished things: limited", "Board, parts, program", "Ten lines are enough"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 10 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "The cook with one recipe", say: "Imagine a cook who knows only one recipe. All day they do the same: look into the pot, stir, wait one minute, look again. They cannot do anything else, but this they do without a mistake and never get tired. Such a cook is a microcontroller.", w: ["Look", "Act", "Wait"],
        draw: [{ k: "part", x: 110, y: 200, w: 140, h: 74, t: 0, at: 5 }, { k: "part", x: 320, y: 200, w: 140, h: 74, t: 1, key: true, at: 6 }, { k: "part", x: 530, y: 200, w: 140, h: 74, t: 2, at: 7 }, { k: "line", x: 184, y: 200, x2: 246, y2: 200, at: 6 }, { k: "line", x: 394, y: 200, x2: 456, y2: 200, at: 7 }, { k: "line", x: 530, y: 245, x2: 530, y2: 310, at: 9 }, { k: "line", x: 530, y: 310, x2: 110, y2: 310, at: 9.4 }, { k: "line", x: 110, y: 310, x2: 110, y2: 245, at: 9.8 }] },
      { t: "Two kinds of board", say: "MCU means microcontroller. It has one program, it is ready at once and needs very little power. A well-known example is the Arduino. SBC means single-board computer. It is a complete small computer with files and a desktop. A well-known example is the Raspberry Pi.", w: ["MCU: one program, like Arduino", "SBC: a small PC, like Raspberry Pi"],
        draw: [{ k: "part", x: 320, y: 140, w: 520, h: 76, t: 0, at: 1 }, { k: "part", x: 320, y: 270, w: 520, h: 76, t: 1, at: 9 }] },
      { t: "Pins: the fingers of the board", say: "The board touches the world with its pins. Each pin has a number. A pin can either feel, then it is an input, or act, then it is an output. High means: there is voltage. Low means: there is none. More words you do not need today.", w: ["Input: feels", "Output: acts", "HIGH: voltage, LOW: none"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, at: 9 }] },
      { t: "Our plan", say: "On the first board we write a program in JavaScript: when the switch is on, the lamp is on. On the second board we write one in Python: the lamp blinks and counts. So you see both boards and both languages.", w: ["Connect the parts", "MCU: switch and lamp", "SBC: lamp blinks", "Read what they say"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 2 }, { k: "row", y: 239, t: 2, at: 6.5 }, { k: "row", y: 316, t: 3, at: 10 }] }
    ],
    steps: [
      { t: "Boards and parts", img: "01-placed", hi: [54, 168, 310, 350], show: A, do: ["Components, Boards: MCU and SBC.", "Components: two LEDs and a Rocker Switch.", "Connections: IoT Custom Cable."], why: "There is no network here at all. The cables are simple wires with a voltage." },
      { t: "The pins", img: "02-ports", hi: [86, 246, 110, 232], show: A, do: ["LED0 at D0 of the MCU, the switch at D1.", "LED1 at D0 of the SBC.", "On the side of the parts always choose D0."], why: "D means digital: only on or off. A means analog: also values in between, for example a temperature. Remember the numbers. The program will use them." },
      { t: "A new project", img: "03-newproject", hi: [562, 238, 366, 298], show: A, do: ["MCU0, Programming, New.", "Name: Button. Template: Empty - JavaScript. Create."], why: "The list also shows a finished example with the name Blink. In the picture you see a push button. Later we took a switch, and the box at the end tells you why." },
      { t: "The program", img: "04-code", hi: K(84, 196), show: A, do: ["Double-click main.js and write the program."], cmd: "function setup() {\n    pinMode(0, OUTPUT);\n    pinMode(1, INPUT);\n    Serial.println(\"Ready. Use the switch.\");\n}\n\nfunction loop() {\n    if (digitalRead(1) == HIGH) {\n        digitalWrite(0, HIGH);\n        Serial.println(\"Switch on, light on\");\n    } else {\n        digitalWrite(0, LOW);\n        Serial.println(\"Switch off, light off\");\n    }\n    delay(1000);\n}", why: "Setup runs once at the start. Loop runs again and again, like the cook. Look, act, wait one second." },
      { t: "Run", img: "05-run", hi: O, show: A, do: ["Click Run."], why: "At the bottom the board talks to you. These lines are the best help when you look for a mistake.",
        flow: [["Switch0", "MCU0", "SIGNAL", "I am off.", "req", ["Switch0", "MCU0", "D1: LOW"]], ["MCU0", "LED0", "SIGNAL", "Then stay dark.", "req", ["MCU0", "LED0", "D0: LOW"]]] },
      { t: "Turn the switch", img: "06-switchon", hi: [264, 164, 104, 218], show: A, do: ["Hold ALT and click the rocker switch."], why: "The lamp is green. In between there is no wire from the switch to the lamp. The program has decided it.",
        flow: [["Switch0", "MCU0", "SIGNAL", "I am on!", "req", ["Switch0", "MCU0", "D1: HIGH"]], ["MCU0", "LED0", "SIGNAL", "Light!", "req", ["MCU0", "LED0", "D0: HIGH"]]] },
      { t: "The board says it too", img: "07-output", hi: O, show: A, do: ["Read the Serial Outputs."], why: "One line per second, because delay(1000) waits 1000 milliseconds." },
      { t: "Now the big sister", img: "08-templates", hi: [574, 354, 246, 338], show: A, do: ["SBC0, Programming, New.", "Name: Traffic. Template: Empty - Python. Create."], why: "Look at the list: TCP, UDP, HTTP, Email. These templates are ready examples for talking in the network. We need them in the next lab." },
      { t: "The same idea in Python", img: "09-python", hi: K(84, 176), show: A, do: ["Double-click main.py and write the program."], cmd: "from gpio import *\nfrom time import *\n\npinMode(0, OUT)\ncount = 0\n\nwhile True:\n    count = count + 1\n    print(\"Blink number \" + str(count))\n    digitalWrite(0, HIGH)\n    delay(1000)\n    digitalWrite(0, LOW)\n    delay(1000)", why: "While True means: for ever. The spaces at the beginning of the line are important in Python. They show what belongs to the loop." },
      { t: "It blinks", img: "10-blinkon", hi: [266, 416, 104, 98], show: A, do: ["Click Run and look at LED1."], why: "One second on, one second off. So blink number 60 comes after about two minutes. A simple clock.",
        flow: [["SBC0", "LED1", "SIGNAL", "On. One second later: off.", "req", ["SBC0", "LED1", "D0: HIGH"]]] },
      { t: "And off again", img: "11-blinkoff", hi: O, show: A, do: ["Compare the number and the lamp."], why: "Number 3, and the lamp is already dark. The board writes first and then switches." },
      { t: "The difference", img: "12-desktop", hi: [416, 80, 660, 330], show: A, do: ["SBC0, Desktop.", "Save the file."], why: "The SBC has a command prompt, a browser and mail. The MCU has nothing of this. It is a small PC, and the MCU is a cook with one recipe." }
    ],
    fix: [["A short press on the push button does nothing", "This happened to us. The program looks only once per second, and the press was already over. A rocker switch stays on. Or you make the delay much shorter, for example 50."], ["The lamp stays dark", "Compare the numbers of the pins in the program with the cable. The LED must be at D0."], ["Python reports an error in the indentation", "Use the same number of spaces everywhere, always four. Never mix tab and spaces."], ["Nothing happens after a change", "The old program is still running. Click Stop, then Run."]],
    quiz: ["The lamp should go out by itself ten seconds after you turn it on. Which line do you add, and what do you notice?", "After digitalWrite(0, HIGH) you write delay(10000) and then digitalWrite(0, LOW). You notice: during these ten seconds the board sees nothing else, because delay stops everything. Good programs therefore look at the clock instead of sleeping."],
    test: [
      { q: "How often does setup run?", o: ["Once at the start", "Every second", "Never"], a: 0, w: "After that only loop runs." },
      { q: "What does pinMode(1, INPUT) mean?", o: ["Pin 1 feels", "Pin 1 lights up", "Pin 1 is broken"], a: 0, w: "The switch is there." },
      { q: "What is the big difference between SBC and MCU?", o: ["The SBC is a complete small computer", "The SBC is blue", "There is none"], a: 0, w: "It has files, a desktop and a browser." },
      { q: "How long does delay(1000) wait?", o: ["One second", "1000 seconds", "One hour"], a: 0, w: "The number is in milliseconds." },
      { q: "What is the line A0 for?", o: ["For values in between, such as temperature", "For on and off only", "For the internet"], a: 0, w: "A stands for analog." }
    ],
    ask: [
      ["When do you take an MCU and when an SBC?", "MCU for simple, fast tasks with little power, often from a battery: sensors, motors, lamps. SBC when you need an operating system, a database, camera pictures or several programs at the same time."],
      ["What is GPIO?", "General purpose input output: pins whose task the program decides. The same pin can be an input or an output."],
      ["What is polling, and what is an interrupt?", "With polling the program asks again and again and can miss short events. With an interrupt the pin itself interrupts the program at once when something changes."],
      ["What does debouncing mean?", "A mechanical button bounces for a few milliseconds and gives many signals. The program waits a short time and counts them as one press."],
      ["What is PWM?", "Pulse width modulation: the pin switches on and off very quickly. The relation of on to off gives the brightness of a lamp or the speed of a motor, although the pin is only digital."],
      ["What must you think of for the security of such devices?", "No fixed passwords in the program, signed updates, encrypted connections, services that are not needed switched off, and an own VLAN for the devices."]
    ],
    hi: {
      title: "MCU और SBC programming", goal: "चीज़ों के लिए अपने पहले दो program लिखें: एक switch जो बत्ती जलाए, और एक बत्ती जो टिमटिमाए।",
      example: "हर washing machine और हर खिलौना गाड़ी में एक नन्हा computer है जो बस एक ही program चलाता है।", need: "एक MCU board, एक SBC board, दो LED और एक rocker switch",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पिछले Lab में हमने तैयार चीज़ें लीं: तैयार बत्ती, तैयार दरवाज़ा। पर अगर ऐसी चीज़ चाहिए जो कोई बेचता ही नहीं? तब आप ख़ुद बनाते हैं: एक छोटा computer board, कुछ पुर्ज़े और दस पंक्तियों का program। यह उससे आसान है जितना लोग सोचते हैं।", w: ["तैयार चीज़ें: सीमित", "Board, पुर्ज़े, program", "दस पंक्तियाँ काफ़ी"] },
        { t: "एक ही recipe वाला रसोइया", say: "एक रसोइया सोचिए जो सिर्फ़ एक recipe जानता है। दिन भर वही करता है: पतीले में देखो, चलाओ, एक मिनट रुको, फिर देखो। वह और कुछ नहीं कर सकता, पर यह काम बिना ग़लती करता है और कभी नहीं थकता। ऐसा रसोइया microcontroller है।", w: ["देखो", "करो", "रुको"] },
        { t: "दो तरह के board", say: "MCU का मतलब है microcontroller। उसमें एक program होता है, वह तुरंत तैयार होता है और बहुत कम बिजली लेता है। जाना-पहचाना उदाहरण Arduino है। SBC का मतलब है single-board computer। वह फ़ाइलों और desktop वाला पूरा छोटा computer है। जाना-पहचाना उदाहरण Raspberry Pi है।", w: ["MCU: एक program, जैसे Arduino", "SBC: छोटा PC, जैसे Raspberry Pi"] },
        { t: "Pin: board की उँगलियाँ", say: "Board अपने pin से दुनिया को छूता है। हर pin का एक नंबर है। Pin या तो महसूस करता है, तब वह input है, या काम करता है, तब वह output है। High का मतलब: बिजली है। Low का मतलब: नहीं है। आज इससे ज़्यादा शब्द नहीं चाहिए।", w: ["Input: महसूस करता है", "Output: काम करता है", "HIGH: बिजली, LOW: नहीं"] },
        { t: "हमारी योजना", say: "पहले board पर हम JavaScript में program लिखते हैं: switch चालू, तो बत्ती चालू। दूसरे board पर Python में: बत्ती टिमटिमाती है और गिनती है। इस तरह आप दोनों board और दोनों भाषाएँ देखते हैं।", w: ["पुर्ज़े जोड़ें", "MCU: switch और बत्ती", "SBC: बत्ती टिमटिमाए", "पढ़ें, वे क्या कहते हैं"] }
      ],
      steps: [
        { t: "Board और पुर्ज़े", do: ["Components, Boards: MCU और SBC।", "Components: दो LED और एक Rocker Switch।", "Connections: IoT Custom Cable।"], why: "यहाँ कोई नेटवर्क है ही नहीं। केबल सिर्फ़ बिजली वाले सादे तार हैं।" },
        { t: "Pin", do: ["LED0 को MCU के D0 पर, switch को D1 पर।", "LED1 को SBC के D0 पर।", "पुर्ज़ों की तरफ़ हमेशा D0 चुनें।"], why: "D मतलब digital: सिर्फ़ चालू या बंद। A मतलब analog: बीच के मान भी, जैसे तापमान। नंबर याद रखें। Program इन्हीं का इस्तेमाल करेगा।" },
        { t: "नया project", do: ["MCU0, Programming, New।", "Name: Button। Template: Empty - JavaScript। Create।"], why: "सूची में Blink नाम का तैयार उदाहरण भी है। तस्वीर में push button दिखता है। बाद में हमने switch लिया, क्यों, यह आख़िर वाला डिब्बा बताता है।" },
        { t: "Program", do: ["main.js पर दो बार क्लिक करें और program लिखें।"], why: "Setup शुरू में एक बार चलता है। Loop बार-बार चलता है, रसोइए की तरह। देखो, करो, एक सेकंड रुको।" },
        { t: "Run", do: ["Run दबाएँ।"], why: "नीचे board आपसे बात करता है। ग़लती ढूँढ़ते समय ये पंक्तियाँ सबसे अच्छी मदद हैं।", say: ["मैं बंद हूँ।", "तो अँधेरा रखो।"] },
        { t: "Switch दबाएँ", do: ["ALT दबाए रखें और rocker switch पर क्लिक करें।"], why: "बत्ती हरी है। Switch से बत्ती तक कोई सीधा तार नहीं है। यह फ़ैसला program ने किया।", say: ["मैं चालू हूँ!", "रोशनी!"] },
        { t: "Board भी यही कहता है", do: ["Serial Outputs पढ़ें।"], why: "हर सेकंड एक पंक्ति, क्योंकि delay(1000) 1000 मिलीसेकंड रुकता है।" },
        { t: "अब बड़ी बहन", do: ["SBC0, Programming, New।", "Name: Traffic। Template: Empty - Python। Create।"], why: "सूची देखें: TCP, UDP, HTTP, Email। ये नेटवर्क में बात करने के तैयार उदाहरण हैं। अगले Lab में इनकी ज़रूरत होगी।" },
        { t: "वही विचार Python में", do: ["main.py पर दो बार क्लिक करें और program लिखें।"], why: "While True का मतलब: हमेशा। Python में पंक्ति के शुरू की ख़ाली जगह ज़रूरी है। वही बताती है कि loop में क्या-क्या आता है।" },
        { t: "बत्ती टिमटिमाती है", do: ["Run दबाएँ और LED1 देखें।"], why: "एक सेकंड चालू, एक सेकंड बंद। यानी 60वीं बार लगभग दो मिनट बाद। एक सरल घड़ी।", say: ["चालू। एक सेकंड बाद: बंद।"] },
        { t: "और फिर बंद", do: ["नंबर और बत्ती मिलाकर देखें।"], why: "नंबर 3 है, और बत्ती बुझ चुकी है। Board पहले लिखता है, फिर switch करता है।" },
        { t: "फ़र्क़", do: ["SBC0, Desktop।", "फ़ाइल सेव करें।"], why: "SBC में command prompt, browser और mail हैं। MCU में इनमें से कुछ नहीं। SBC छोटा PC है, और MCU एक ही recipe वाला रसोइया।" }
      ],
      fix: [["Push button को थोड़ा-सा दबाने पर कुछ नहीं होता", "हमारे साथ भी यही हुआ। Program सेकंड में एक ही बार देखता है, और तब तक बटन छूट चुका था। Rocker switch दबा रहता है। या delay बहुत छोटा करें, जैसे 50।"], ["बत्ती नहीं जलती", "Program के pin नंबर को केबल से मिलाएँ। LED, D0 पर होनी चाहिए।"], ["Python indentation की ग़लती बताता है", "हर जगह बराबर ख़ाली जगह रखें, हमेशा चार। Tab और space कभी न मिलाएँ।"], ["बदलाव के बाद कुछ नहीं होता", "पुराना program अब भी चल रहा है। Stop दबाएँ, फिर Run।"]],
      quiz: ["बत्ती चालू करने के दस सेकंड बाद ख़ुद बुझनी चाहिए। कौन-सी पंक्ति जोड़ेंगे, और क्या दिखेगा?", "digitalWrite(0, HIGH) के बाद delay(10000) और फिर digitalWrite(0, LOW) लिखें। आप देखेंगे: इन दस सेकंड में board और कुछ नहीं देखता, क्योंकि delay सब रोक देता है। इसलिए अच्छे program सोने के बजाय घड़ी देखते हैं।"],
      test: [
        { q: "Setup कितनी बार चलता है?", o: ["शुरू में एक बार", "हर सेकंड", "कभी नहीं"], w: "उसके बाद सिर्फ़ loop चलता है।" },
        { q: "pinMode(1, INPUT) का मतलब क्या है?", o: ["Pin 1 महसूस करता है", "Pin 1 जलता है", "Pin 1 ख़राब है"], w: "वहाँ switch लगा है।" },
        { q: "SBC और MCU में बड़ा फ़र्क़ क्या है?", o: ["SBC पूरा छोटा computer है", "SBC नीला है", "कोई नहीं"], w: "उसमें फ़ाइलें, desktop और browser हैं।" },
        { q: "delay(1000) कितना रुकता है?", o: ["एक सेकंड", "1000 सेकंड", "एक घंटा"], w: "नंबर मिलीसेकंड में है।" },
        { q: "A0 pin किस काम का है?", o: ["बीच के मानों के लिए, जैसे तापमान", "सिर्फ़ चालू और बंद के लिए", "Internet के लिए"], w: "A मतलब analog।" }
      ],
      ask: [
        ["MCU कब लें और SBC कब?", "MCU सरल, तेज़ और कम बिजली वाले काम के लिए, अक्सर battery पर: sensor, motor, बत्ती। SBC तब, जब operating system, database, camera की तस्वीरें या एक साथ कई program चाहिए।"],
        ["GPIO क्या है?", "General purpose input output: ऐसे pin जिनका काम program तय करता है। वही pin input भी हो सकता है, output भी।"],
        ["Polling क्या है और interrupt क्या है?", "Polling में program बार-बार पूछता है और छोटी घटना छूट सकती है। Interrupt में कुछ बदलते ही pin ख़ुद program को तुरंत रोकता है।"],
        ["Debouncing का मतलब क्या है?", "असली बटन कुछ मिलीसेकंड उछलता है और कई signal देता है। Program थोड़ा रुककर उन्हें एक ही बार दबाना गिनता है।"],
        ["PWM क्या है?", "Pulse width modulation: pin बहुत तेज़ी से चालू और बंद होता है। चालू और बंद के अनुपात से बत्ती की चमक या motor की गति बनती है, जबकि pin सिर्फ़ digital है।"],
        ["ऐसे डिवाइस की सुरक्षा में क्या ध्यान रखें?", "Program में पक्का लिखा पासवर्ड नहीं, signed update, encrypted connection, बेकार service बंद, और डिवाइस के लिए अलग VLAN।"]
      ]
    },
    bn: {
      title: "MCU আর SBC programming", goal: "জিনিসের জন্য আপনার প্রথম দুটি program লিখুন: একটি switch যা আলো জ্বালায়, আর একটি আলো যা মিটমিট করে।",
      example: "প্রতিটি washing machine আর খেলনা গাড়িতে একটি ছোট্ট computer আছে, যা একটিমাত্র program চালায়।", need: "একটি MCU board, একটি SBC board, দুটি LED আর একটি rocker switch",
      idea: [
        { t: "এটি কেন দরকার?", say: "আগের Lab-গুলিতে আমরা তৈরি জিনিস নিয়েছি: তৈরি আলো, তৈরি দরজা। কিন্তু যদি এমন কিছু চাই, যা কেউ বেচে না? তখন নিজেই বানান: একটি ছোট computer board, কয়েকটি যন্ত্রাংশ আর দশ লাইনের program। লোকে যা ভাবে, তার চেয়ে এটি সহজ।", w: ["তৈরি জিনিস: সীমিত", "Board, যন্ত্রাংশ, program", "দশ লাইনই যথেষ্ট"] },
        { t: "এক recipe-র রাঁধুনি", say: "এমন একজন রাঁধুনির কথা ভাবুন যিনি একটিই recipe জানেন। সারাদিন একই কাজ: হাঁড়িতে দেখো, নাড়ো, এক মিনিট থামো, আবার দেখো। আর কিছু পারেন না, কিন্তু এটি বিনা ভুলে করেন আর কখনও ক্লান্ত হন না। এমন রাঁধুনিই microcontroller।", w: ["দেখো", "করো", "থামো"] },
        { t: "দুই রকম board", say: "MCU মানে microcontroller। এতে একটি program থাকে, সঙ্গে সঙ্গে তৈরি হয় আর খুব কম বিদ্যুৎ নেয়। চেনা উদাহরণ Arduino। SBC মানে single-board computer। এটি ফাইল আর desktop সহ একটি পুরো ছোট computer। চেনা উদাহরণ Raspberry Pi।", w: ["MCU: একটি program, যেমন Arduino", "SBC: ছোট PC, যেমন Raspberry Pi"] },
        { t: "Pin: board-এর আঙুল", say: "Board তার pin দিয়ে দুনিয়াকে ছোঁয়। প্রতিটি pin-এর একটি নম্বর আছে। Pin হয় টের পায়, তখন সেটি input, নয়তো কাজ করে, তখন output। High মানে: বিদ্যুৎ আছে। Low মানে: নেই। আজ এর বেশি শব্দ লাগবে না।", w: ["Input: টের পায়", "Output: কাজ করে", "HIGH: বিদ্যুৎ, LOW: নেই"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথম board-এ আমরা JavaScript-এ program লিখি: switch চালু হলে আলো চালু। দ্বিতীয় board-এ Python-এ লিখি: আলো মিটমিট করে আর গোনে। এভাবে আপনি দুটি board আর দুটি ভাষা, সবই দেখেন।", w: ["যন্ত্রাংশ জুড়ুন", "MCU: switch আর আলো", "SBC: আলো মিটমিট করে", "পড়ুন, তারা কী বলে"] }
      ],
      steps: [
        { t: "Board আর যন্ত্রাংশ", do: ["Components, Boards: MCU আর SBC।", "Components: দুটি LED আর একটি Rocker Switch।", "Connections: IoT Custom Cable।"], why: "এখানে কোনো নেটওয়ার্কই নেই। কেবলগুলি বিদ্যুতের সাধারণ তার।" },
        { t: "Pin", do: ["LED0 MCU-র D0-তে, switch D1-এ।", "LED1 SBC-র D0-তে।", "যন্ত্রাংশের দিকে সবসময় D0 বাছুন।"], why: "D মানে digital: শুধু চালু বা বন্ধ। A মানে analog: মাঝের মানও, যেমন তাপমাত্রা। নম্বরগুলি মনে রাখুন। Program এগুলিই ব্যবহার করবে।" },
        { t: "নতুন project", do: ["MCU0, Programming, New।", "Name: Button। Template: Empty - JavaScript। Create।"], why: "তালিকায় Blink নামের একটি তৈরি উদাহরণও আছে। ছবিতে একটি push button দেখা যায়। পরে আমরা switch নিয়েছি, কেন, তা শেষের বাক্সটি বলে।" },
        { t: "Program", do: ["main.js-এ দুবার ক্লিক করে program লিখুন।"], why: "Setup শুরুতে একবার চলে। Loop বারবার চলে, রাঁধুনির মতো। দেখো, করো, এক সেকেন্ড থামো।" },
        { t: "Run", do: ["Run টিপুন।"], why: "নিচে board আপনার সঙ্গে কথা বলে। ভুল খোঁজার সময় এই লাইনগুলিই সেরা সাহায্য।", say: ["আমি বন্ধ।", "তাহলে অন্ধকার থাকো।"] },
        { t: "Switch টিপুন", do: ["ALT চেপে ধরে rocker switch-এ ক্লিক করুন।"], why: "আলো সবুজ। Switch থেকে আলো পর্যন্ত কোনো সোজা তার নেই। সিদ্ধান্তটি program নিয়েছে।", say: ["আমি চালু!", "আলো জ্বলো!"] },
        { t: "Board-ও তাই বলে", do: ["Serial Outputs পড়ুন।"], why: "প্রতি সেকেন্ডে একটি লাইন, কারণ delay(1000) 1000 মিলিসেকেন্ড থামে।" },
        { t: "এবার বড় বোন", do: ["SBC0, Programming, New।", "Name: Traffic। Template: Empty - Python। Create।"], why: "তালিকাটি দেখুন: TCP, UDP, HTTP, Email। এগুলি নেটওয়ার্কে কথা বলার তৈরি উদাহরণ। পরের Lab-এ লাগবে।" },
        { t: "একই ভাবনা Python-এ", do: ["main.py-তে দুবার ক্লিক করে program লিখুন।"], why: "While True মানে: চিরকাল। Python-এ লাইনের শুরুর ফাঁকা জায়গা জরুরি। সেটিই দেখায় loop-এর ভেতরে কী কী আছে।" },
        { t: "আলো মিটমিট করে", do: ["Run টিপে LED1 দেখুন।"], why: "এক সেকেন্ড চালু, এক সেকেন্ড বন্ধ। মানে 60 নম্বর আসবে প্রায় দুই মিনিট পরে। একটি সরল ঘড়ি।", say: ["চালু। এক সেকেন্ড পরে: বন্ধ।"] },
        { t: "আর আবার বন্ধ", do: ["নম্বর আর আলো মিলিয়ে দেখুন।"], why: "নম্বর 3, আর আলো ততক্ষণে নিভে গেছে। Board আগে লেখে, তারপর switch করে।" },
        { t: "তফাত", do: ["SBC0, Desktop।", "ফাইল সেভ করুন।"], why: "SBC-তে command prompt, browser আর mail আছে। MCU-তে এর কিছুই নেই। SBC একটি ছোট PC, আর MCU এক recipe-র রাঁধুনি।" }
      ],
      fix: [["Push button একটু টিপলে কিছু হয় না", "আমাদেরও তাই হয়েছিল। Program সেকেন্ডে একবারই দেখে, আর ততক্ষণে বোতাম ছাড়া হয়ে গেছে। Rocker switch চালু থাকে। কিংবা delay অনেক ছোট করুন, যেমন 50।"], ["আলো জ্বলে না", "Program-এর pin নম্বর কেবলের সঙ্গে মেলান। LED থাকবে D0-তে।"], ["Python indentation-এর ভুল দেখায়", "সবখানে সমান ফাঁকা জায়গা রাখুন, সবসময় চার। Tab আর space কখনও মেশাবেন না।"], ["বদলের পরে কিছু হয় না", "পুরোনো program এখনও চলছে। Stop টিপুন, তারপর Run।"]],
      quiz: ["আলো চালু করার দশ সেকেন্ড পরে নিজেই নিভুক। কোন লাইন যোগ করবেন, আর কী লক্ষ করবেন?", "digitalWrite(0, HIGH)-এর পরে delay(10000), তারপর digitalWrite(0, LOW) লিখুন। লক্ষ করবেন: এই দশ সেকেন্ড board আর কিছুই দেখে না, কারণ delay সব থামিয়ে দেয়। তাই ভালো program ঘুমিয়ে না থেকে ঘড়ি দেখে।"],
      test: [
        { q: "Setup কতবার চলে?", o: ["শুরুতে একবার", "প্রতি সেকেন্ডে", "কখনও না"], w: "তারপর শুধু loop চলে।" },
        { q: "pinMode(1, INPUT) মানে কী?", o: ["Pin 1 টের পায়", "Pin 1 জ্বলে", "Pin 1 খারাপ"], w: "সেখানে switch লাগানো।" },
        { q: "SBC আর MCU-র বড় তফাত কী?", o: ["SBC একটি পুরো ছোট computer", "SBC নীল", "কোনোটিই না"], w: "এতে ফাইল, desktop আর browser আছে।" },
        { q: "delay(1000) কতক্ষণ থামে?", o: ["এক সেকেন্ড", "1000 সেকেন্ড", "এক ঘণ্টা"], w: "সংখ্যাটি মিলিসেকেন্ডে।" },
        { q: "A0 pin কীসের জন্য?", o: ["মাঝের মানের জন্য, যেমন তাপমাত্রা", "শুধু চালু আর বন্ধের জন্য", "Internet-এর জন্য"], w: "A মানে analog।" }
      ],
      ask: [
        ["কখন MCU আর কখন SBC নেবেন?", "MCU সরল, দ্রুত আর কম বিদ্যুতের কাজে, প্রায়ই battery-তে: sensor, motor, আলো। SBC তখন, যখন operating system, database, camera-র ছবি বা একসঙ্গে অনেক program দরকার।"],
        ["GPIO কী?", "General purpose input output: এমন pin যার কাজ program ঠিক করে। একই pin input হতে পারে, output-ও হতে পারে।"],
        ["Polling কী আর interrupt কী?", "Polling-এ program বারবার জিজ্ঞেস করে, ছোট ঘটনা বাদ পড়তে পারে। Interrupt-এ কিছু বদলালেই pin নিজে program-কে সঙ্গে সঙ্গে থামায়।"],
        ["Debouncing মানে কী?", "আসল বোতাম কয়েক মিলিসেকেন্ড লাফায় আর অনেক signal দেয়। Program একটু থেমে সেগুলিকে একবার টেপা হিসেবে গোনে।"],
        ["PWM কী?", "Pulse width modulation: pin খুব দ্রুত চালু আর বন্ধ হয়। চালু আর বন্ধের অনুপাতে আলোর উজ্জ্বলতা বা motor-এর গতি ঠিক হয়, যদিও pin শুধু digital।"],
        ["এমন ডিভাইসের নিরাপত্তায় কী মাথায় রাখবেন?", "Program-এ বাঁধা পাসওয়ার্ড নয়, signed update, encrypted connection, অদরকারি service বন্ধ, আর ডিভাইসের জন্য আলাদা VLAN।"]
      ]
    }
  };
}
