{
  const F = ["Sprinkler", "Soil", "Gateway", "air", "Gateway.ip"], G = [...F, "Phone", "Phone.ip"];
  window.LAB = {
    title: "Smart garden",
    goal: "Let the garden water itself: a sensor measures the water, and a rule turns the sprinkler on and off.",
    example: "You are on holiday for two weeks, and the flowers still get their water on time.",
    need: "One Home Gateway, a lawn sprinkler, a water level monitor and a smartphone",
    file: "82-smart-garden.pkt", audio: true, z: .74,
    nodes: { Gateway: { x: 350, y: 106, kind: "modem", ip: "192.168.25.1" }, Phone: { x: 590, y: 106, kind: "phone", ip: "192.168.25.104" }, Sprinkler: { x: 170, y: 192, kind: "thing", ip: "DHCP" }, Soil: { x: 530, y: 192, kind: "thing", ip: "DHCP" } },
    links: [["Sprinkler", "Gateway", "air"], ["Soil", "Gateway", "air"], ["Gateway", "Phone", "air"]],
    idea: [
      { t: "Why do we need this?", say: "Plants need the right amount of water. With too little they dry out, with too much the roots rot. People forget the garden, or they water it although it rained yesterday. That wastes water and money. A garden that measures by itself does it better.", w: ["Too little: dry", "Too much: rotten", "Measured: just right"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 3 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 13 }] },
      { t: "The good gardener", say: "A good gardener does not water by the clock. They put a finger into the soil first. Dry? Then they open the tap. Wet enough? Then they close it. Our garden does the same: the sensor is the finger, the sprinkler is the tap, and the gateway is the head.", w: ["Finger: the sensor", "Head: the gateway", "Tap: the sprinkler"],
        draw: [{ k: "part", x: 320, y: 100, w: 380, h: 64, t: 0, at: 9 }, { k: "part", x: 320, y: 200, w: 380, h: 64, t: 1, key: true, at: 13 }, { k: "part", x: 320, y: 300, w: 380, h: 64, t: 2, at: 11 }] },
      { t: "Measure, decide, act", say: "Every automatic machine works in a circle. First it measures. Then it decides. Then it acts. After that it measures again and sees what has changed. The heating at home, the fridge and the cruise control of a car work in exactly the same way.", w: ["Measure", "Decide", "Act"],
        draw: [{ k: "part", x: 130, y: 200, w: 160, h: 70, t: 0, at: 4 }, { k: "part", x: 320, y: 200, w: 160, h: 70, t: 1, key: true, at: 6 }, { k: "part", x: 510, y: 200, w: 160, h: 70, t: 2, at: 8 }, { k: "go", x: 510, y: 280, x2: 130, y2: 280, icon: "letter", at: 11 }] },
      { t: "Two borders, not one", say: "With only one border the sprinkler would go mad. At one centimetre it would switch on, a moment later off, then on again, many times in a minute. So we take two borders: on below one centimetre, off from three centimetres. Between them nothing changes.", w: ["Below 1 cm: on", "Between: leave it", "From 3 cm: off"],
        draw: [{ k: "row", x: 110, y: 290, t: 0, at: 11 }, { k: "row", x: 110, y: 200, t: 1, at: 16 }, { k: "row", x: 110, y: 110, t: 2, no: true, at: 13.5 }] },
      { t: "Our plan", say: "We take a sprinkler and a water sensor. We register both at the gateway. We write the two rules, dry and wet. Then we sit back and watch how the garden looks after itself.", w: ["Sprinkler and sensor", "Register both", "Rules: dry and wet", "Only watch"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 3 }, { k: "row", y: 239, t: 2, at: 5.5 }, { k: "row", y: 316, t: 3, at: 8 }] }
    ],
    steps: [
      { t: "The garden", img: "01-placed", hi: [50, 188, 300, 360], show: ["Sprinkler", "Soil", "Gateway"], do: ["One Home Gateway and one Smartphone.", "End Devices, Home: Lawn Sprinkler and Water Level Monitor."], why: "The monitor shows 0.00 cm. The garden is completely dry." },
      { t: "Register both", img: "02-soil", hi: [584, 516, 454, 112], show: F, do: ["Water Level Monitor, Config, Settings. Display Name: Soil", "IoT Server: Home Gateway.", "The same with the Lawn Sprinkler. Name: Sprinkler"], why: "You know this from Lab 81. Good names make the rules easy to read." },
      { t: "The phone joins", img: "03-phone", hi: [562, 194, 512, 26], show: G, do: ["Smartphone0, Config, Wireless0.", "SSID: HomeGateway"], why: "The phone gets its address from the gateway, here 192.168.25.104." },
      { t: "Log in", img: "04-login", hi: [586, 120, 316, 96], show: G, do: ["Smartphone0, Desktop, IoT Monitor.", "192.168.25.1, admin, admin. Login."], why: "The same page as in the smart home. The same gateway can look after house and garden." },
      { t: "Sensor and tap", img: "05-list", hi: [416, 142, 660, 160], show: G, do: ["Open Soil and Sprinkler."], why: "Soil only reports a number: 0.0 cm. You cannot press anything there. The sprinkler has a button. Red means off, green means on." },
      { t: "Rule one: dry", img: "06-dry", hi: [450, 260, 590, 104], show: G, do: ["Conditions, Add. Name: Dry", "If: Soil, Water Level, smaller than 1.", "Then set: Sprinkler, Status, to true. OK."], why: "This time the condition is not yes or no, but a comparison with a number.",
        flow: [["Soil", "Gateway", "IoT", "I have only 0.8 centimetres.", "req", ["Soil", "Gateway", "Water Level: 0.8"]], ["Gateway", "Sprinkler", "IoT", "Too dry. Water, please.", "req", ["Gateway", "Sprinkler", "Status: true"]]] },
      { t: "Rule two: wet", img: "07-wet", hi: [450, 260, 590, 104], show: G, do: ["Conditions, Add. Name: Wet", "If: Soil, Water Level, greater than or equal to 3.", "Then set: Sprinkler, Status, to false. OK."], why: "Without this second rule the sprinkler would run until the garden is a lake.",
        flow: [["Soil", "Gateway", "IoT", "Now I have 3.4 centimetres.", "req", ["Soil", "Gateway", "Water Level: 3.4"]], ["Gateway", "Sprinkler", "IoT", "That is enough. Stop.", "req", ["Gateway", "Sprinkler", "Status: false"]]] },
      { t: "Two rules, one gap", img: "08-rules", hi: [414, 142, 662, 78], show: G, do: ["Read the table once more."], why: "Below 1 on, from 3 off. The gap between them keeps the sprinkler calm. This has a name: hysteresis." },
      { t: "The first push", img: "09-first", hi: [416, 142, 660, 160], show: G, do: ["Wait. Nothing happens.", "Click the red button of the sprinkler once.", "Wait until it stops by itself."], why: "The gateway looks at a rule only when a value changes. The level stood still at zero, so nobody asked. After our push the water rises to 3.42 and the rule stops it." },
      { t: "The sun dries the soil", img: "10-drains", hi: [230, 190, 120, 110], show: G, do: ["Only watch."], why: "Now 1.80. The water goes away slowly. The sprinkler stays off, because we are in the gap." },
      { t: "It starts alone", img: "11-dryagain", hi: [36, 186, 314, 120], show: G, do: ["Go on watching."], why: "0.80 is smaller than 1. The sprinkler starts, and nobody touched anything. The phone still shows 1.1, it is always a little behind." },
      { t: "And stops alone", img: "12-stops", hi: [36, 186, 314, 120], show: G, do: ["Watch until it stops.", "Save the file."], why: "It stopped at 3.96, not exactly at 3. The sensor reports only in steps, and in between more water comes. Real machines also go a little too far. Plan for it." }
    ],
    fix: [["Nothing happens after saving the rules", "The level stands still. Turn the sprinkler on once by hand, then the circle begins."], ["The sprinkler never stops", "Look at the rule Wet. It must say greater than or equal to, and Status must be false."], ["The sprinkler flickers on and off", "The two borders are too close together. Make the gap bigger."], ["The number on the phone is a bit old", "This is normal. The display on the monitor is always the newest."]],
    quiz: ["The flowers need more water. How do you change the garden?", "Edit the rule Dry and take 2 instead of 1. Edit the rule Wet and take 5 instead of 3. The gap between the two stays, so that the sprinkler does not flicker."],
    test: [
      { q: "What does the sensor do in this lab?", o: ["It measures the water", "It opens the tap", "It calls the gardener"], a: 0, w: "It is the finger in the soil." },
      { q: "In which order does an automatic machine work?", o: ["Act, sleep, measure", "Measure, decide, act", "Decide, act, forget"], a: 1, w: "And then again from the beginning." },
      { q: "Why do we use two borders?", o: ["So that the sprinkler does not switch all the time", "Because the gateway likes two", "To save paper"], a: 0, w: "Between the borders nothing changes." },
      { q: "Why did nothing happen at first?", o: ["The gateway was broken", "The value did not change, so no rule was checked", "It was night"], a: 1, w: "One push by hand was enough." },
      { q: "What happens without the rule Wet?", o: ["The sprinkler runs on and on", "It never starts", "The phone goes off"], a: 0, w: "Somebody must also say stop." }
    ],
    ask: [
      ["What is a closed control loop?", "The result of the action is measured again and has an influence on the next decision. An open loop, such as a simple timer, acts without looking at the result."],
      ["What is hysteresis and why is it used?", "Different borders for switching on and off. It prevents fast switching to and fro around one value, which wears out pumps, relays and compressors."],
      ["What would you do if the sensor fails and always reports 0?", "A safety limit: the sprinkler may run for ten minutes at most, then alarm. Also check whether the values are possible and change at all."],
      ["Why does the level go above the limit?", "Because of the delay: the sensor measures only now and then, the message needs time, and the water still flows. This is called overshoot."],
      ["How could the weather forecast help?", "The gateway asks a weather service over an API. If rain is likely, it waits with the watering. So local sensors and data from the internet work together."],
      ["Which radio suits sensors in a big field?", "LoRaWAN or NB-IoT: a range of kilometres and years with one battery, but only small amounts of data. Wi-Fi reaches only a few dozen metres and needs much power."]
    ],
    hi: {
      title: "Smart garden", goal: "बग़ीचा ख़ुद को पानी दे: sensor पानी नापता है और नियम sprinkler को चालू और बंद करता है।",
      example: "आप दो हफ़्ते की छुट्टी पर हैं, और फूलों को फिर भी समय पर पानी मिलता है।", need: "एक Home Gateway, एक sprinkler, पानी नापने वाला monitor और एक smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पौधों को ठीक मात्रा में पानी चाहिए। कम हो तो वे सूख जाते हैं, ज़्यादा हो तो जड़ें सड़ जाती हैं। लोग बग़ीचा भूल जाते हैं, या कल बारिश होने पर भी पानी दे देते हैं। इससे पानी और पैसा बर्बाद होता है। जो बग़ीचा ख़ुद नापे, वह यह काम बेहतर करता है।", w: ["बहुत कम: सूखा", "बहुत ज़्यादा: सड़ा", "नापकर: ठीक"] },
        { t: "अच्छा माली", say: "अच्छा माली घड़ी देखकर पानी नहीं देता। वह पहले मिट्टी में उँगली डालता है। सूखी है? तो नल खोलता है। काफ़ी गीली है? तो नल बंद करता है। हमारा बग़ीचा भी यही करता है: sensor उँगली है, sprinkler नल है और gateway दिमाग़ है।", w: ["उँगली: sensor", "दिमाग़: gateway", "नल: sprinkler"] },
        { t: "नापो, सोचो, करो", say: "हर अपने-आप चलने वाली मशीन एक चक्कर में काम करती है। पहले नापती है। फिर फ़ैसला करती है। फिर काम करती है। उसके बाद फिर नापती है और देखती है कि क्या बदला। घर का fridge, AC और car का cruise control ठीक ऐसे ही चलते हैं।", w: ["नापो", "सोचो", "करो"] },
        { t: "एक नहीं, दो सीमाएँ", say: "सिर्फ़ एक सीमा हो तो sprinkler पागल हो जाए। एक सेंटीमीटर पर चालू, पल भर में बंद, फिर चालू, एक मिनट में कई बार। इसलिए हम दो सीमाएँ रखते हैं: एक सेंटीमीटर से नीचे चालू, तीन सेंटीमीटर से बंद। बीच में कुछ नहीं बदलता।", w: ["1 cm से कम: चालू", "बीच में: वैसे ही", "3 cm से: बंद"] },
        { t: "हमारी योजना", say: "हम एक sprinkler और एक पानी वाला sensor लेते हैं। दोनों को gateway में दर्ज करते हैं। दो नियम लिखते हैं, सूखा और गीला। फिर आराम से बैठकर देखते हैं कि बग़ीचा अपना ध्यान कैसे रखता है।", w: ["Sprinkler और sensor", "दोनों दर्ज करें", "नियम: सूखा और गीला", "बस देखें"] }
      ],
      steps: [
        { t: "बग़ीचा", do: ["एक Home Gateway और एक Smartphone।", "End Devices, Home: Lawn Sprinkler और Water Level Monitor।"], why: "Monitor 0.00 cm दिखाता है। बग़ीचा पूरा सूखा है।" },
        { t: "दोनों को दर्ज करें", do: ["Water Level Monitor, Config, Settings। Display Name: Soil", "IoT Server: Home Gateway।", "Lawn Sprinkler में भी यही। नाम: Sprinkler"], why: "यह आप Lab 81 से जानते हैं। अच्छे नाम से नियम पढ़ना आसान होता है।" },
        { t: "Phone जुड़ता है", do: ["Smartphone0, Config, Wireless0।", "SSID: HomeGateway"], why: "Phone को gateway से पता मिलता है, यहाँ 192.168.25.104।" },
        { t: "Login करें", do: ["Smartphone0, Desktop, IoT Monitor।", "192.168.25.1, admin, admin। Login।"], why: "वही पेज जो smart home में था। एक ही gateway घर और बग़ीचा दोनों सँभाल सकता है।" },
        { t: "Sensor और नल", do: ["Soil और Sprinkler खोलें।"], why: "Soil सिर्फ़ एक नंबर बताता है: 0.0 cm। वहाँ कुछ दबा नहीं सकते। Sprinkler में एक बटन है। लाल मतलब बंद, हरा मतलब चालू।" },
        { t: "पहला नियम: सूखा", do: ["Conditions, Add। Name: Dry", "If: Soil, Water Level, 1 से कम।", "Then set: Sprinkler, Status, to true। OK।"], why: "इस बार शर्त हाँ या ना नहीं, बल्कि एक नंबर से तुलना है।", say: ["मेरे पास सिर्फ़ 0.8 सेंटीमीटर है।", "बहुत सूखा है। पानी दो।"] },
        { t: "दूसरा नियम: गीला", do: ["Conditions, Add। Name: Wet", "If: Soil, Water Level, 3 या उससे ज़्यादा।", "Then set: Sprinkler, Status, to false। OK।"], why: "इस दूसरे नियम के बिना sprinkler तब तक चलता जब तक बग़ीचा तालाब न बन जाए।", say: ["अब मेरे पास 3.4 सेंटीमीटर है।", "इतना काफ़ी है। रुको।"] },
        { t: "दो नियम, एक ख़ाली जगह", do: ["तालिका एक बार फिर पढ़ें।"], why: "1 से नीचे चालू, 3 से बंद। बीच की ख़ाली जगह sprinkler को शांत रखती है। इसका नाम है hysteresis।" },
        { t: "पहला धक्का", do: ["रुकें। कुछ नहीं होता।", "Sprinkler के लाल बटन पर एक बार क्लिक करें।", "रुकें, जब तक वह ख़ुद बंद न हो।"], why: "Gateway नियम तभी देखता है जब कोई मान बदलता है। पानी शून्य पर ठहरा था, इसलिए किसी ने नहीं पूछा। हमारे धक्के के बाद पानी 3.42 तक चढ़ता है और नियम उसे रोकता है।" },
        { t: "धूप मिट्टी सुखाती है", do: ["बस देखते रहें।"], why: "अब 1.80। पानी धीरे-धीरे घटता है। Sprinkler बंद रहता है, क्योंकि हम बीच वाली जगह में हैं।" },
        { t: "ख़ुद चालू होता है", do: ["आगे देखते रहें।"], why: "0.80, 1 से कम है। Sprinkler चल पड़ता है और किसी ने छुआ तक नहीं। Phone अभी 1.1 दिखाता है, वह हमेशा थोड़ा पीछे रहता है।" },
        { t: "और ख़ुद रुकता है", do: ["रुकने तक देखें।", "फ़ाइल सेव करें।"], why: "वह 3.96 पर रुका, ठीक 3 पर नहीं। Sensor थोड़ी-थोड़ी देर में बताता है, और बीच में पानी आता रहता है। असली मशीनें भी थोड़ा आगे निकल जाती हैं। इसका हिसाब रखें।" }
      ],
      fix: [["नियम सेव करने पर कुछ नहीं होता", "पानी ठहरा हुआ है। Sprinkler को एक बार हाथ से चलाएँ, फिर चक्कर शुरू होगा।"], ["Sprinkler कभी नहीं रुकता", "Wet नियम देखें। वहाँ 3 या ज़्यादा और Status false होना चाहिए।"], ["Sprinkler बार-बार चालू-बंद होता है", "दोनों सीमाएँ बहुत पास हैं। बीच की जगह बढ़ाएँ।"], ["Phone का नंबर थोड़ा पुराना है", "यह सामान्य है। Monitor का display हमेशा सबसे नया होता है।"]],
      quiz: ["फूलों को ज़्यादा पानी चाहिए। बग़ीचा कैसे बदलेंगे?", "Dry नियम में 1 की जगह 2 लिखें। Wet नियम में 3 की जगह 5। दोनों के बीच की जगह बनी रहती है, ताकि sprinkler बार-बार चालू-बंद न हो।"],
      test: [
        { q: "इस Lab में sensor क्या करता है?", o: ["पानी नापता है", "नल खोलता है", "माली को बुलाता है"], w: "वह मिट्टी में उँगली है।" },
        { q: "अपने-आप चलने वाली मशीन किस क्रम में काम करती है?", o: ["करो, सोओ, नापो", "नापो, सोचो, करो", "सोचो, करो, भूल जाओ"], w: "और फिर शुरू से।" },
        { q: "हम दो सीमाएँ क्यों रखते हैं?", o: ["ताकि sprinkler बार-बार चालू-बंद न हो", "क्योंकि gateway को दो पसंद हैं", "काग़ज़ बचाने के लिए"], w: "सीमाओं के बीच कुछ नहीं बदलता।" },
        { q: "शुरू में कुछ क्यों नहीं हुआ?", o: ["Gateway ख़राब था", "मान नहीं बदला, इसलिए कोई नियम नहीं देखा गया", "रात थी"], w: "हाथ से एक धक्का काफ़ी था।" },
        { q: "Wet नियम के बिना क्या होगा?", o: ["Sprinkler चलता ही रहेगा", "कभी चालू नहीं होगा", "Phone बंद हो जाएगा"], w: "किसी को रुकने के लिए भी कहना होता है।" }
      ],
      ask: [
        ["Closed control loop क्या है?", "काम का नतीजा फिर नापा जाता है और अगले फ़ैसले पर असर डालता है। Open loop, जैसे साधारण timer, नतीजा देखे बिना काम करता है।"],
        ["Hysteresis क्या है और क्यों इस्तेमाल होता है?", "चालू और बंद करने की अलग-अलग सीमाएँ। इससे एक ही मान के आसपास बार-बार चालू-बंद होना रुकता है, जो pump, relay और compressor को घिसता है।"],
        ["Sensor ख़राब होकर हमेशा 0 बताए तो क्या करेंगे?", "सुरक्षा सीमा: sprinkler ज़्यादा से ज़्यादा दस मिनट चले, फिर alarm। यह भी जाँचें कि मान मुमकिन है और बदलता भी है या नहीं।"],
        ["पानी सीमा से ऊपर क्यों जाता है?", "देरी के कारण: sensor थोड़ी-थोड़ी देर में नापता है, संदेश को समय लगता है, और पानी बहता रहता है। इसे overshoot कहते हैं।"],
        ["मौसम की जानकारी कैसे मदद कर सकती है?", "Gateway API से मौसम सेवा से पूछता है। बारिश के आसार हों तो वह पानी देना टाल देता है। इस तरह अपने sensor और internet का data साथ काम करते हैं।"],
        ["बड़े खेत के sensor के लिए कौन-सा radio ठीक है?", "LoRaWAN या NB-IoT: कई किलोमीटर की पहुँच और एक battery पर कई साल, पर data कम। Wi-Fi कुछ दर्जन मीटर तक ही पहुँचता है और बिजली ज़्यादा लेता है।"]
      ]
    },
    bn: {
      title: "Smart garden", goal: "বাগান নিজেই জল দিক: sensor জল মাপে, আর নিয়ম sprinkler চালু ও বন্ধ করে।",
      example: "আপনি দুই সপ্তাহের ছুটিতে, তবু ফুলগাছ ঠিক সময়ে জল পায়।", need: "একটি Home Gateway, একটি sprinkler, জল মাপার monitor আর একটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "গাছের ঠিক পরিমাণ জল চাই। কম হলে শুকিয়ে যায়, বেশি হলে শিকড় পচে। মানুষ বাগানের কথা ভুলে যায়, কিংবা কাল বৃষ্টি হলেও জল দেয়। এতে জল আর টাকা নষ্ট হয়। যে বাগান নিজে মাপে, সে কাজটি ভালো করে।", w: ["খুব কম: শুকনো", "খুব বেশি: পচা", "মেপে: একদম ঠিক"] },
        { t: "ভালো মালী", say: "ভালো মালী ঘড়ি দেখে জল দেন না। তিনি আগে মাটিতে আঙুল দেন। শুকনো? তাহলে কল খোলেন। যথেষ্ট ভেজা? তাহলে কল বন্ধ করেন। আমাদের বাগানও তা-ই করে: sensor হলো আঙুল, sprinkler হলো কল, আর gateway হলো মাথা।", w: ["আঙুল: sensor", "মাথা: gateway", "কল: sprinkler"] },
        { t: "মাপো, ভাবো, করো", say: "নিজে চলা প্রতিটি যন্ত্র একটি চক্রে কাজ করে। আগে মাপে। তারপর সিদ্ধান্ত নেয়। তারপর কাজ করে। এরপর আবার মাপে আর দেখে কী বদলাল। বাড়ির fridge, AC আর গাড়ির cruise control ঠিক এভাবেই চলে।", w: ["মাপো", "ভাবো", "করো"] },
        { t: "একটি নয়, দুটি সীমা", say: "একটিমাত্র সীমা থাকলে sprinkler পাগল হয়ে যেত। এক সেন্টিমিটারে চালু, একটু পরেই বন্ধ, আবার চালু, মিনিটে বহুবার। তাই আমরা দুটি সীমা নিই: এক সেন্টিমিটারের নিচে চালু, তিন সেন্টিমিটার থেকে বন্ধ। মাঝখানে কিছু বদলায় না।", w: ["1 cm-এর কম: চালু", "মাঝে: যেমন আছে", "3 cm থেকে: বন্ধ"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা একটি sprinkler আর একটি জলের sensor নিই। দুটিকেই gateway-তে নথিভুক্ত করি। দুটি নিয়ম লিখি, শুকনো আর ভেজা। তারপর আরাম করে বসে দেখি বাগান কীভাবে নিজের যত্ন নেয়।", w: ["Sprinkler আর sensor", "দুটিই নথিভুক্ত করুন", "নিয়ম: শুকনো আর ভেজা", "শুধু দেখুন"] }
      ],
      steps: [
        { t: "বাগান", do: ["একটি Home Gateway আর একটি Smartphone।", "End Devices, Home: Lawn Sprinkler আর Water Level Monitor।"], why: "Monitor 0.00 cm দেখায়। বাগান একেবারে শুকনো।" },
        { t: "দুটিকে নথিভুক্ত করুন", do: ["Water Level Monitor, Config, Settings। Display Name: Soil", "IoT Server: Home Gateway।", "Lawn Sprinkler-এও একই। নাম: Sprinkler"], why: "এটি আপনি Lab 81 থেকে জানেন। ভালো নাম থাকলে নিয়ম পড়া সহজ।" },
        { t: "Phone যোগ দেয়", do: ["Smartphone0, Config, Wireless0।", "SSID: HomeGateway"], why: "Phone gateway থেকে ঠিকানা পায়, এখানে 192.168.25.104।" },
        { t: "Login করুন", do: ["Smartphone0, Desktop, IoT Monitor।", "192.168.25.1, admin, admin। Login।"], why: "Smart home-এর সেই একই পাতা। একই gateway বাড়ি আর বাগান দুটোই দেখতে পারে।" },
        { t: "Sensor আর কল", do: ["Soil আর Sprinkler খুলুন।"], why: "Soil শুধু একটি সংখ্যা জানায়: 0.0 cm। সেখানে কিছু টেপা যায় না। Sprinkler-এ একটি বোতাম আছে। লাল মানে বন্ধ, সবুজ মানে চালু।" },
        { t: "প্রথম নিয়ম: শুকনো", do: ["Conditions, Add। Name: Dry", "If: Soil, Water Level, 1-এর কম।", "Then set: Sprinkler, Status, to true। OK।"], why: "এবার শর্তটি হ্যাঁ বা না নয়, একটি সংখ্যার সঙ্গে তুলনা।", say: ["আমার আছে মাত্র 0.8 সেন্টিমিটার।", "খুব শুকনো। জল দাও।"] },
        { t: "দ্বিতীয় নিয়ম: ভেজা", do: ["Conditions, Add। Name: Wet", "If: Soil, Water Level, 3 বা তার বেশি।", "Then set: Sprinkler, Status, to false। OK।"], why: "এই দ্বিতীয় নিয়ম না থাকলে বাগান পুকুর না হওয়া পর্যন্ত sprinkler চলত।", say: ["এখন আমার 3.4 সেন্টিমিটার।", "এতেই হবে। থামো।"] },
        { t: "দুটি নিয়ম, একটি ফাঁক", do: ["তালিকাটি আরেকবার পড়ুন।"], why: "1-এর নিচে চালু, 3 থেকে বন্ধ। মাঝের ফাঁকটি sprinkler-কে শান্ত রাখে। এর নাম hysteresis।" },
        { t: "প্রথম ধাক্কা", do: ["অপেক্ষা করুন। কিছুই হয় না।", "Sprinkler-এর লাল বোতামে একবার ক্লিক করুন।", "নিজে থামা পর্যন্ত অপেক্ষা করুন।"], why: "Gateway নিয়ম দেখে শুধু যখন কোনো মান বদলায়। জল শূন্যে দাঁড়িয়ে ছিল, তাই কেউ জিজ্ঞেস করেনি। আমাদের ধাক্কার পরে জল 3.42 পর্যন্ত ওঠে, আর নিয়ম তাকে থামায়।" },
        { t: "রোদ মাটি শুকায়", do: ["শুধু দেখুন।"], why: "এখন 1.80। জল ধীরে ধীরে কমে। Sprinkler বন্ধই থাকে, কারণ আমরা মাঝের ফাঁকে।" },
        { t: "নিজেই চালু হয়", do: ["দেখতে থাকুন।"], why: "0.80 হলো 1-এর কম। Sprinkler চলতে শুরু করে, কেউ ছোঁয়ওনি। Phone এখনও 1.1 দেখায়, সে সবসময় একটু পিছিয়ে থাকে।" },
        { t: "আর নিজেই থামে", do: ["থামা পর্যন্ত দেখুন।", "ফাইল সেভ করুন।"], why: "এটি 3.96-এ থামল, ঠিক 3-এ নয়। Sensor একটু পরপর জানায়, আর মাঝে আরও জল আসে। আসল যন্ত্রও একটু বেশি এগিয়ে যায়। সেটি হিসাবে রাখুন।" }
      ],
      fix: [["নিয়ম সেভ করার পরে কিছু হয় না", "জল স্থির হয়ে আছে। Sprinkler একবার হাতে চালু করুন, তাহলেই চক্র শুরু হবে।"], ["Sprinkler কখনও থামে না", "Wet নিয়মটি দেখুন। সেখানে 3 বা বেশি আর Status false থাকতে হবে।"], ["Sprinkler বারবার চালু-বন্ধ হয়", "দুটি সীমা খুব কাছাকাছি। ফাঁকটি বাড়ান।"], ["Phone-এর সংখ্যাটি একটু পুরোনো", "এটি স্বাভাবিক। Monitor-এর display সবসময় সবচেয়ে নতুন।"]],
      quiz: ["ফুলগাছের আরও জল চাই। বাগান কীভাবে বদলাবেন?", "Dry নিয়মে 1-এর বদলে 2 দিন। Wet নিয়মে 3-এর বদলে 5 দিন। দুটির মাঝের ফাঁক থাকে, যাতে sprinkler বারবার চালু-বন্ধ না হয়।"],
      test: [
        { q: "এই Lab-এ sensor কী করে?", o: ["জল মাপে", "কল খোলে", "মালীকে ডাকে"], w: "এটি মাটিতে দেওয়া আঙুল।" },
        { q: "নিজে চলা যন্ত্র কোন ক্রমে কাজ করে?", o: ["করো, ঘুমাও, মাপো", "মাপো, ভাবো, করো", "ভাবো, করো, ভুলে যাও"], w: "আর তারপর আবার শুরু থেকে।" },
        { q: "আমরা দুটি সীমা রাখি কেন?", o: ["যাতে sprinkler বারবার চালু-বন্ধ না হয়", "Gateway দুটি পছন্দ করে বলে", "কাগজ বাঁচাতে"], w: "সীমা দুটির মাঝে কিছু বদলায় না।" },
        { q: "শুরুতে কিছু হলো না কেন?", o: ["Gateway খারাপ ছিল", "মান বদলায়নি, তাই কোনো নিয়ম দেখা হয়নি", "রাত ছিল"], w: "হাতে একবার ধাক্কাই যথেষ্ট ছিল।" },
        { q: "Wet নিয়ম না থাকলে কী হয়?", o: ["Sprinkler চলতেই থাকে", "কখনও চালু হয় না", "Phone বন্ধ হয়ে যায়"], w: "কাউকে থামতেও বলতে হয়।" }
      ],
      ask: [
        ["Closed control loop কী?", "কাজের ফল আবার মাপা হয় আর পরের সিদ্ধান্তে প্রভাব ফেলে। Open loop, যেমন সাধারণ timer, ফল না দেখেই কাজ করে।"],
        ["Hysteresis কী আর কেন ব্যবহার হয়?", "চালু আর বন্ধ করার আলাদা সীমা। এতে একটি মানের আশেপাশে বারবার চালু-বন্ধ হওয়া আটকায়, যা pump, relay আর compressor ক্ষয় করে।"],
        ["Sensor খারাপ হয়ে সবসময় 0 জানালে কী করবেন?", "নিরাপত্তা সীমা: sprinkler বড়জোর দশ মিনিট চলবে, তারপর alarm। মানটি সম্ভব কি না আর আদৌ বদলায় কি না, তাও যাচাই করুন।"],
        ["জল সীমার উপরে যায় কেন?", "দেরির জন্য: sensor মাঝে মাঝে মাপে, বার্তার সময় লাগে, আর জল বইতেই থাকে। একে বলে overshoot।"],
        ["আবহাওয়ার খবর কীভাবে সাহায্য করতে পারে?", "Gateway API দিয়ে আবহাওয়া সেবাকে জিজ্ঞেস করে। বৃষ্টির সম্ভাবনা থাকলে সে জল দেওয়া পিছিয়ে দেয়। এভাবে নিজের sensor আর internet-এর data একসঙ্গে কাজ করে।"],
        ["বড় মাঠের sensor-এর জন্য কোন radio মানায়?", "LoRaWAN বা NB-IoT: কয়েক কিলোমিটার পৌঁছায় আর এক battery-তে বহু বছর চলে, তবে data কম। Wi-Fi কয়েক ডজন মিটার যায় আর বিদ্যুৎ বেশি নেয়।"]
      ]
    }
  };
}
