{
  const A = ["Reader", "Door", "AP", "Server0", "link", "Server0.ip"], F = [...A, "air", "Reader.ip", "Door.ip"], S = [...F, "Stranger"], M = [...F, "Asha"];
  window.LAB = {
    title: "RFID door access",
    goal: "A door that opens only for the right card. A reader asks, the server decides.",
    example: "A hotel card opens your room, but not the room next door.",
    need: "The city server of Lab 84, an RFID reader, a door and two RFID cards",
    file: "86-rfid-door.pkt", audio: true, z: .74,
    nodes: { AP: { x: 350, y: 106, kind: "lwap" }, Server0: { x: 590, y: 106, kind: "server", ip: "10.0.0.1" }, Reader: { x: 270, y: 174, kind: "thing", ip: "DHCP" }, Door: { x: 500, y: 174, kind: "thing", ip: "DHCP" }, Stranger: { x: 100, y: 174, kind: "thing" }, Asha: { x: 100, y: 174, kind: "thing" } },
    links: [["AP", "Server0"], ["Reader", "AP", "air"], ["Door", "AP", "air"]],
    idea: [
      { t: "Why do we need this?", say: "A key made of metal has three problems. Anybody can copy it in a shop. If somebody loses it, you must change the lock. And in the evening nobody knows who came in. In an office with a hundred people this does not work.", w: ["Easy to copy", "Lost: change the lock", "Who came in? Nobody knows"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, no: true, at: 4 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 11 }] },
      { t: "The doorman with the list", say: "Imagine a doorman with a list of names. You say your name, they look at the list. If you are on it, they open the door. If you no longer work there, they cross out your name. Nobody has to change the lock. This is exactly what we build.", w: ["You", "Doorman with list", "Door"],
        draw: [{ k: "part", x: 110, y: 200, w: 120, h: 74, t: 0, at: 4 }, { k: "part", x: 320, y: 200, w: 210, h: 74, t: 1, key: true, at: 1 }, { k: "part", x: 540, y: 200, w: 130, h: 74, t: 2, at: 8 }, { k: "go", x: 170, y: 135, x2: 320, y2: 135, icon: "letter", at: 5 }] },
      { t: "RFID", say: "RFID means: recognise by radio. In the card is a tiny chip without a battery. When it comes near the reader, it gets a little power from the reader through the air. Then it says one thing: its number. The reader sends the number to the server, and the server decides.", w: ["Card: only a number", "Reader: asks", "Server: decides"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "Closed is the normal state", say: "For safety the most important question is: what happens with everybody else? Our second rule says: every other number, and also no card at all, means locked. So the door does not have to know the bad cards. It knows the good one, and all others stay outside.", w: ["Number 1001: open", "Any other number: locked", "No card: locked"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 13 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 6 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 8 }] },
      { t: "Our plan", say: "We give the reader a radio card, because it comes only with a cable port. We give two people a number. We write two rules: known and unknown. Then a stranger tries it, and after that Asha.", w: ["Reader gets radio", "Two cards, two numbers", "Rules: known, unknown", "Stranger, then Asha"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6.5 }, { k: "row", y: 316, t: 3, at: 9.5 }] }
    ],
    steps: [
      { t: "The parts", img: "01-placed", hi: [10, 158, 360, 384], show: A, do: ["Server, access point and account as in Lab 84.", "End Devices, Home: RFID Reader, two RFID Cards and a Door."], why: "The two cards look the same. Only the number inside will make the difference." },
      { t: "The reader gets a radio", img: "02-wificard", hi: [414, 92, 654, 124], show: A, do: ["Reader, Advanced, I/O Config.", "Network Adapter: PT-IOT-NM-1W"], why: "From the factory the reader has a port for a cable. 1W means one wireless port." },
      { t: "Reader and door log in", img: "03-server", hi: [586, 424, 456, 224], show: F, do: ["Config, Wireless0, SSID: City.", "Config, Settings: Remote Server 10.0.0.1, city, city123. Connect.", "Names: Reader and Door."], why: "By now you know these steps by heart." },
      { t: "Asha gets a number", img: "04-card", hi: [416, 388, 662, 60], show: F, do: ["First card, Attributes, Properties.", "CardID: 1001. Name in Config: Asha"], why: "The card knows only this number. It knows neither the name nor the door. The meaning is on the server." },
      { t: "The stranger too", img: "05-stranger", hi: [416, 388, 662, 60], show: F, do: ["Second card. CardID: 2002. Name: Stranger"], why: "A card from another building, for example. It works, but nobody here knows it." },
      { t: "What the server sees", img: "06-list", hi: [416, 166, 660, 204], show: F, do: ["Server0, Web Browser: 10.0.0.1, log in."], why: "Card ID 0 means: no card is there. Status has three values: Valid, Invalid and Waiting. The door is still unlocked." },
      { t: "Rule one: known", img: "07-known", hi: [450, 260, 590, 132], show: F, do: ["Conditions, Add. Name: Known", "If: Reader, Card ID, = 1001.", "Then set: Door Lock to Unlock, and Reader Status to Valid. OK."], why: "The reader also gets an answer, so that its small lamp becomes green. People want to see that it worked." },
      { t: "Rule two: everybody else", img: "08-unknown", hi: [450, 260, 590, 132], show: F, do: ["Add. Name: Unknown", "If: Reader, Card ID, != 1001.", "Then set: Door Lock to Lock, and Reader Status to Invalid. OK."], why: "The sign != means: not equal. This rule is short, but it stops every card in the world except one." },
      { t: "Both rules", img: "09-rules", hi: [414, 166, 662, 86], show: F, do: ["Compare the two lines."], why: "Together they cover every case. No number falls through a gap." },
      { t: "Too far away", img: "10-far", hi: [126, 200, 100, 200], show: S, do: ["Drag the card of the stranger next to the reader."], why: "Card ID stays 0. RFID works only at a short distance. This is wanted: otherwise the door would open for everybody who walks past with a card." },
      { t: "The stranger is refused", img: "11-refused", hi: [140, 206, 212, 136], show: S, do: ["Put the card directly on the reader."], why: "Card ID 2002, Status Invalid, and the lock is red. The stranger stays outside.",
        flow: [["Stranger", "Reader", "RFID", "My number is 2002.", "req", ["Stranger", "Reader", "2002"]], ["Reader", "Server0", "IoT", "Here is somebody with 2002.", "req", ["Reader", "Server0", "Card ID: 2002"]], ["Server0", "Door", "IoT", "I do not know them. Stay locked.", "req", ["Server0", "Door", "Lock"]]] },
      { t: "Asha gets in", img: "12-asha", hi: [140, 206, 212, 136], show: M, do: ["Take the card away and put Asha's card on the reader."], why: "Card ID 1001, Status Valid, green lamp, and the lock of the door is green. All in one second.",
        flow: [["Asha", "Reader", "RFID", "My number is 1001.", "req", ["Asha", "Reader", "1001"]], ["Reader", "Server0", "IoT", "Here is somebody with 1001.", "req", ["Reader", "Server0", "Card ID: 1001"]], ["Server0", "Door", "IoT", "This is Asha. Open.", "req", ["Server0", "Door", "Unlock"]]] },
      { t: "And it locks itself", img: "13-away", hi: [140, 200, 212, 140], show: F, do: ["Take the card away.", "Save the file."], why: "Card ID is 0 again. Zero is not 1001, so the rule Unknown locks the door. Nobody can forget to lock it." }
    ],
    fix: [["The reader has no Wireless0 in Config", "The radio card is missing. Advanced, I/O Config, Network Adapter: PT-IOT-NM-1W."], ["The card is there, but Card ID stays 0", "It must lie directly on the reader, not beside it."], ["Every card opens the door", "Look at the second rule. It must say != and Lock."], ["Asha stays outside too", "Check the number in the card and in both rules. It must be the same everywhere, 1001."]],
    quiz: ["Asha loses the card. What do you do, and why is it better than with a key?", "You give a new card with a new number, for example 1003, and change 1001 to 1003 in both rules. The old card is now worthless. The lock stays, and nobody else needs a new card."],
    test: [
      { q: "What does the card tell the reader?", o: ["Only its number", "The name and the photo", "The password of the server"], a: 0, w: "The meaning is on the server." },
      { q: "Who decides whether the door opens?", o: ["The card", "The server with its rules", "The door"], a: 1, w: "So one place controls all doors." },
      { q: "What does != mean?", o: ["Not equal", "Greater", "Very important"], a: 0, w: "Everybody except 1001." },
      { q: "Why does the door lock when the card is taken away?", o: ["The number becomes 0, and this is not 1001", "The door is tired", "The Wi-Fi is off"], a: 0, w: "Rule two covers this case too." },
      { q: "Why does RFID read only at a short distance?", o: ["So that nobody opens the door only by walking past", "Because radio is expensive", "Because the card is heavy"], a: 0, w: "You have to want to open it." }
    ],
    ask: [
      ["What is the weakness of our system?", "The number is not secret and not encrypted. Whoever reads the card can copy it. Good cards prove with a secret key that they are real, without giving the key away."],
      ["What is the difference between authentication and authorisation here?", "Authentication: whose card is it? Authorisation: may this person go through this door, now? A good system also checks the time, for example only on working days."],
      ["What does two-factor mean at a door?", "Something you have, the card, and something you know, a PIN. Or something you are, a fingerprint. A stolen card alone is then not enough."],
      ["What should happen to the doors in a power failure?", "This depends: emergency exits must open from inside, fail safe. The door of a server room stays locked from outside, fail secure, but people inside must always get out."],
      ["What is the difference between RFID and NFC?", "NFC is a kind of RFID with 13.56 MHz and a range of a few centimetres. It can talk in both directions, so phones use it for paying."],
      ["Why should the server write a log?", "Then you can see later who came in and when, and also the refused tries. Many refusals at one door may be an attack. But the log holds personal data, so keep it only as long as needed."]
    ],
    hi: {
      title: "RFID door access", goal: "ऐसा दरवाज़ा जो सिर्फ़ सही कार्ड से खुले। Reader पूछता है, server तय करता है।",
      example: "होटल का कार्ड आपका कमरा खोलता है, बग़ल वाला कमरा नहीं।", need: "Lab 84 वाला city server, एक RFID reader, एक दरवाज़ा और दो RFID card",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "धातु की चाबी में तीन दिक़्क़तें हैं। कोई भी दुकान पर उसकी नक़ल बनवा सकता है। खो जाए, तो ताला बदलना पड़ता है। और शाम को किसी को पता नहीं होता कि कौन अंदर आया। सौ लोगों के ऑफ़िस में यह नहीं चलता।", w: ["नक़ल आसान", "खोई: ताला बदलो", "कौन आया? पता नहीं"] },
        { t: "सूची वाला दरबान", say: "नामों की सूची वाला एक दरबान सोचिए। आप अपना नाम बताते हैं, वह सूची देखता है। नाम हो, तो दरवाज़ा खोलता है। आप नौकरी छोड़ दें, तो वह नाम काट देता है। ताला किसी को नहीं बदलना पड़ता। हम ठीक यही बनाते हैं।", w: ["आप", "सूची वाला दरबान", "दरवाज़ा"] },
        { t: "RFID", say: "RFID का मतलब है: radio से पहचानना। कार्ड में बिना battery का एक नन्हा chip है। Reader के पास आने पर उसे हवा से थोड़ी बिजली मिलती है। फिर वह एक ही बात कहता है: अपना नंबर। Reader नंबर server को भेजता है, और server तय करता है।", w: ["Card: सिर्फ़ एक नंबर", "Reader: पूछता है", "Server: तय करता है"] },
        { t: "बंद रहना ही सामान्य है", say: "सुरक्षा का सबसे ज़रूरी सवाल है: बाक़ी सबका क्या होगा? हमारा दूसरा नियम कहता है: कोई भी दूसरा नंबर, और कार्ड न हो तब भी, मतलब ताला बंद। इसलिए दरवाज़े को बुरे कार्ड जानने की ज़रूरत नहीं। वह अच्छे कार्ड को जानता है, बाक़ी सब बाहर रहते हैं।", w: ["नंबर 1001: खुला", "दूसरा नंबर: बंद", "कार्ड नहीं: बंद"] },
        { t: "हमारी योजना", say: "हम reader में radio card लगाते हैं, क्योंकि उसमें सिर्फ़ केबल का पोर्ट आता है। दो लोगों को नंबर देते हैं। दो नियम लिखते हैं: पहचाना और अनजान। फिर एक अजनबी कोशिश करता है, और उसके बाद आशा।", w: ["Reader को radio", "दो कार्ड, दो नंबर", "नियम: पहचाना, अनजान", "अजनबी, फिर आशा"] }
      ],
      steps: [
        { t: "सारे हिस्से", do: ["Server, access point और account Lab 84 जैसे।", "End Devices, Home: RFID Reader, दो RFID Card और एक Door।"], why: "दोनों कार्ड एक जैसे दिखते हैं। फ़र्क़ सिर्फ़ अंदर के नंबर से पड़ेगा।" },
        { t: "Reader को radio मिलता है", do: ["Reader, Advanced, I/O Config।", "Network Adapter: PT-IOT-NM-1W"], why: "Factory से reader में केबल का पोर्ट आता है। 1W का मतलब है एक wireless पोर्ट।" },
        { t: "Reader और दरवाज़ा login करते हैं", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "नाम: Reader और Door।"], why: "अब तक ये क़दम आपको याद हो गए होंगे।" },
        { t: "आशा को नंबर मिलता है", do: ["पहला कार्ड, Attributes, Properties।", "CardID: 1001। Config में नाम: Asha"], why: "कार्ड सिर्फ़ यह नंबर जानता है। न नाम जानता है, न दरवाज़ा। मतलब server पर लिखा है।" },
        { t: "अजनबी को भी", do: ["दूसरा कार्ड। CardID: 2002। नाम: Stranger"], why: "जैसे किसी दूसरी इमारत का कार्ड। वह चलता है, पर यहाँ उसे कोई नहीं जानता।" },
        { t: "Server क्या देखता है", do: ["Server0, Web Browser: 10.0.0.1, login करें।"], why: "Card ID 0 का मतलब: कोई कार्ड नहीं है। Status के तीन मान हैं: Valid, Invalid और Waiting। दरवाज़ा अभी खुला है।" },
        { t: "पहला नियम: पहचाना", do: ["Conditions, Add। Name: Known", "If: Reader, Card ID, = 1001।", "Then set: Door Lock to Unlock, और Reader Status to Valid। OK।"], why: "Reader को भी जवाब मिलता है, ताकि उसकी छोटी बत्ती हरी हो। लोग देखना चाहते हैं कि काम हुआ।" },
        { t: "दूसरा नियम: बाक़ी सब", do: ["Add। Name: Unknown", "If: Reader, Card ID, != 1001।", "Then set: Door Lock to Lock, और Reader Status to Invalid। OK।"], why: "!= का मतलब है: बराबर नहीं। यह नियम छोटा है, पर एक को छोड़कर दुनिया के हर कार्ड को रोकता है।" },
        { t: "दोनों नियम", do: ["दोनों पंक्तियाँ मिलाकर देखें।"], why: "दोनों मिलकर हर हालत सँभालते हैं। कोई नंबर बीच से नहीं निकलता।" },
        { t: "बहुत दूर", do: ["अजनबी का कार्ड खींचकर reader के बग़ल में रखें।"], why: "Card ID 0 ही रहता है। RFID सिर्फ़ थोड़ी दूरी पर चलता है। यह जानबूझकर है: वरना कार्ड लेकर पास से गुज़रने वाले हर आदमी के लिए दरवाज़ा खुल जाता।" },
        { t: "अजनबी को मना", do: ["कार्ड सीधे reader के ऊपर रखें।"], why: "Card ID 2002, Status Invalid, और ताला लाल है। अजनबी बाहर ही रहता है।", say: ["मेरा नंबर 2002 है।", "यहाँ 2002 वाला कोई है।", "मैं इन्हें नहीं जानता। बंद रहो।"] },
        { t: "आशा अंदर आती है", do: ["वह कार्ड हटाएँ और आशा का कार्ड reader पर रखें।"], why: "Card ID 1001, Status Valid, हरी बत्ती, और दरवाज़े का ताला हरा। सब एक सेकंड में।", say: ["मेरा नंबर 1001 है।", "यहाँ 1001 वाला कोई है।", "यह आशा है। खुलो।"] },
        { t: "और ख़ुद ताला लग जाता है", do: ["कार्ड हटाएँ।", "फ़ाइल सेव करें।"], why: "Card ID फिर 0 है। शून्य, 1001 नहीं है, इसलिए Unknown नियम ताला लगा देता है। ताला लगाना कोई भूल नहीं सकता।" }
      ],
      fix: [["Reader के Config में Wireless0 नहीं है", "Radio card नहीं लगा। Advanced, I/O Config, Network Adapter: PT-IOT-NM-1W।"], ["कार्ड है पर Card ID 0 रहता है", "वह सीधे reader के ऊपर होना चाहिए, बग़ल में नहीं।"], ["हर कार्ड से दरवाज़ा खुलता है", "दूसरा नियम देखें। वहाँ != और Lock होना चाहिए।"], ["आशा भी बाहर रह जाती है", "कार्ड और दोनों नियमों का नंबर मिलाएँ। हर जगह 1001 होना चाहिए।"]],
      quiz: ["आशा का कार्ड खो गया। आप क्या करेंगे, और यह चाबी से बेहतर क्यों है?", "नए नंबर वाला नया कार्ड दें, जैसे 1003, और दोनों नियमों में 1001 को 1003 कर दें। पुराना कार्ड अब बेकार है। ताला वही रहता है, और किसी और को नया कार्ड नहीं चाहिए।"],
      test: [
        { q: "कार्ड reader को क्या बताता है?", o: ["सिर्फ़ अपना नंबर", "नाम और फ़ोटो", "Server का पासवर्ड"], w: "मतलब server पर लिखा है।" },
        { q: "दरवाज़ा खुलेगा या नहीं, कौन तय करता है?", o: ["कार्ड", "Server अपने नियमों से", "दरवाज़ा"], w: "इस तरह एक जगह से सारे दरवाज़े चलते हैं।" },
        { q: "!= का मतलब क्या है?", o: ["बराबर नहीं", "बड़ा", "बहुत ज़रूरी"], w: "1001 को छोड़कर सब।" },
        { q: "कार्ड हटाने पर ताला क्यों लगता है?", o: ["नंबर 0 हो जाता है, जो 1001 नहीं है", "दरवाज़ा थक गया है", "Wi-Fi बंद है"], w: "दूसरा नियम यह हालत भी सँभालता है।" },
        { q: "RFID सिर्फ़ पास से क्यों पढ़ता है?", o: ["ताकि पास से गुज़रने भर से दरवाज़ा न खुले", "क्योंकि radio महँगा है", "क्योंकि कार्ड भारी है"], w: "खोलने का इरादा होना चाहिए।" }
      ],
      ask: [
        ["हमारे सिस्टम की कमज़ोरी क्या है?", "नंबर न गुप्त है, न encrypted। जो कार्ड पढ़ ले, वह उसकी नक़ल बना सकता है। अच्छे कार्ड गुप्त key से साबित करते हैं कि वे असली हैं, key बताए बिना।"],
        ["यहाँ authentication और authorisation में क्या फ़र्क़ है?", "Authentication: यह कार्ड किसका है? Authorisation: क्या यह आदमी अभी इस दरवाज़े से जा सकता है? अच्छा सिस्टम समय भी देखता है, जैसे सिर्फ़ काम के दिन।"],
        ["दरवाज़े पर two-factor का मतलब क्या है?", "कुछ जो आपके पास है, यानी कार्ड, और कुछ जो आप जानते हैं, यानी PIN। या कुछ जो आप हैं, यानी उँगली का निशान। तब चोरी का कार्ड अकेला काफ़ी नहीं।"],
        ["बिजली जाने पर दरवाज़ों का क्या होना चाहिए?", "यह दरवाज़े पर निर्भर है: आपातकालीन दरवाज़ा अंदर से खुलना चाहिए, यानी fail safe। Server room बाहर से बंद रहे, यानी fail secure, पर अंदर के लोग हमेशा निकल सकें।"],
        ["RFID और NFC में क्या फ़र्क़ है?", "NFC एक तरह का RFID है, 13.56 MHz पर, कुछ सेंटीमीटर की दूरी तक। वह दोनों तरफ़ बात कर सकता है, इसलिए phone इससे भुगतान करते हैं।"],
        ["Server को log क्यों लिखना चाहिए?", "ताकि बाद में दिखे कि कौन कब आया, और किसे मना किया गया। एक दरवाज़े पर बहुत-से इनकार हमला हो सकते हैं। पर log में निजी data है, इसलिए उसे ज़रूरत भर ही रखें।"]
      ]
    },
    bn: {
      title: "RFID door access", goal: "এমন দরজা, যা শুধু ঠিক কার্ডে খোলে। Reader জিজ্ঞেস করে, server ঠিক করে।",
      example: "হোটেলের কার্ড আপনার ঘর খোলে, পাশের ঘর নয়।", need: "Lab 84-এর city server, একটি RFID reader, একটি দরজা আর দুটি RFID card",
      idea: [
        { t: "এটি কেন দরকার?", say: "ধাতুর চাবির তিনটি সমস্যা। যে কেউ দোকানে তার নকল বানাতে পারে। হারিয়ে গেলে তালা বদলাতে হয়। আর সন্ধ্যায় কেউ জানে না কে ভেতরে এসেছিল। একশো জনের অফিসে এটি চলে না।", w: ["নকল করা সহজ", "হারালে: তালা বদলাও", "কে এল? কেউ জানে না"] },
        { t: "তালিকা হাতে দারোয়ান", say: "নামের তালিকা হাতে একজন দারোয়ানের কথা ভাবুন। আপনি নাম বলেন, তিনি তালিকা দেখেন। নাম থাকলে দরজা খোলেন। আপনি চাকরি ছাড়লে তিনি নামটি কেটে দেন। তালা কাউকে বদলাতে হয় না। আমরা ঠিক এটিই বানাই।", w: ["আপনি", "তালিকা হাতে দারোয়ান", "দরজা"] },
        { t: "RFID", say: "RFID মানে: radio দিয়ে চেনা। কার্ডে battery ছাড়া একটি ছোট্ট chip আছে। Reader-এর কাছে এলে সে বাতাসের মধ্য দিয়ে একটু বিদ্যুৎ পায়। তখন সে একটিই কথা বলে: নিজের নম্বর। Reader নম্বরটি server-কে পাঠায়, আর server ঠিক করে।", w: ["Card: শুধু একটি নম্বর", "Reader: জিজ্ঞেস করে", "Server: ঠিক করে"] },
        { t: "বন্ধ থাকাটাই স্বাভাবিক", say: "নিরাপত্তার সবচেয়ে জরুরি প্রশ্ন: বাকি সবার কী হবে? আমাদের দ্বিতীয় নিয়ম বলে: অন্য যেকোনো নম্বর, এমনকি কার্ড না থাকলেও, মানে তালাবন্ধ। তাই দরজাকে খারাপ কার্ড চিনতে হয় না। সে ভালো কার্ডটি চেনে, বাকি সব বাইরে থাকে।", w: ["নম্বর 1001: খোলা", "অন্য নম্বর: বন্ধ", "কার্ড নেই: বন্ধ"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা reader-এ radio card লাগাই, কারণ তাতে শুধু কেবলের পোর্ট আসে। দুজনকে নম্বর দিই। দুটি নিয়ম লিখি: চেনা আর অচেনা। তারপর একজন অচেনা মানুষ চেষ্টা করেন, আর তাঁর পরে আশা।", w: ["Reader পায় radio", "দুটি কার্ড, দুটি নম্বর", "নিয়ম: চেনা, অচেনা", "অচেনা, তারপর আশা"] }
      ],
      steps: [
        { t: "সব অংশ", do: ["Server, access point আর account Lab 84-এর মতো।", "End Devices, Home: RFID Reader, দুটি RFID Card আর একটি Door।"], why: "কার্ড দুটি দেখতে এক। তফাত গড়বে শুধু ভেতরের নম্বর।" },
        { t: "Reader পায় radio", do: ["Reader, Advanced, I/O Config।", "Network Adapter: PT-IOT-NM-1W"], why: "কারখানা থেকে reader-এ কেবলের পোর্ট আসে। 1W মানে একটি wireless পোর্ট।" },
        { t: "Reader আর দরজা login করে", do: ["Config, Wireless0, SSID: City।", "Config, Settings: Remote Server 10.0.0.1, city, city123। Connect।", "নাম: Reader আর Door।"], why: "এতক্ষণে এই ধাপগুলি আপনার মুখস্থ।" },
        { t: "আশা নম্বর পায়", do: ["প্রথম কার্ড, Attributes, Properties।", "CardID: 1001। Config-এ নাম: Asha"], why: "কার্ড শুধু এই নম্বরটি জানে। নামও জানে না, দরজাও না। মানেটি আছে server-এ।" },
        { t: "অচেনা জনও", do: ["দ্বিতীয় কার্ড। CardID: 2002। নাম: Stranger"], why: "যেমন অন্য কোনো বাড়ির কার্ড। সেটি কাজ করে, কিন্তু এখানে কেউ চেনে না।" },
        { t: "Server কী দেখে", do: ["Server0, Web Browser: 10.0.0.1, login করুন।"], why: "Card ID 0 মানে: কোনো কার্ড নেই। Status-এর তিনটি মান: Valid, Invalid আর Waiting। দরজা এখনও খোলা।" },
        { t: "প্রথম নিয়ম: চেনা", do: ["Conditions, Add। Name: Known", "If: Reader, Card ID, = 1001।", "Then set: Door Lock to Unlock, আর Reader Status to Valid। OK।"], why: "Reader-ও উত্তর পায়, যাতে তার ছোট আলোটি সবুজ হয়। মানুষ দেখতে চায় যে কাজ হয়েছে।" },
        { t: "দ্বিতীয় নিয়ম: বাকি সবাই", do: ["Add। Name: Unknown", "If: Reader, Card ID, != 1001।", "Then set: Door Lock to Lock, আর Reader Status to Invalid। OK।"], why: "!= মানে: সমান নয়। নিয়মটি ছোট, কিন্তু একটি বাদে দুনিয়ার সব কার্ড আটকায়।" },
        { t: "দুটি নিয়ম", do: ["দুটি লাইন মিলিয়ে দেখুন।"], why: "দুটি মিলে সব অবস্থা সামলায়। কোনো নম্বর ফাঁক গলে বেরোয় না।" },
        { t: "অনেক দূরে", do: ["অচেনা জনের কার্ডটি টেনে reader-এর পাশে রাখুন।"], why: "Card ID 0-ই থাকে। RFID শুধু অল্প দূরত্বে কাজ করে। এটি ইচ্ছে করেই: নইলে কার্ড নিয়ে পাশ দিয়ে যাওয়া প্রত্যেকের জন্য দরজা খুলে যেত।" },
        { t: "অচেনা জনকে মানা", do: ["কার্ডটি সোজা reader-এর উপরে রাখুন।"], why: "Card ID 2002, Status Invalid, আর তালা লাল। অচেনা জন বাইরেই থাকেন।", say: ["আমার নম্বর 2002।", "এখানে 2002 নম্বরের কেউ আছেন।", "আমি চিনি না। বন্ধ থাকো।"] },
        { t: "আশা ভেতরে আসেন", do: ["কার্ডটি সরিয়ে আশার কার্ড reader-এর উপরে রাখুন।"], why: "Card ID 1001, Status Valid, সবুজ আলো, আর দরজার তালা সবুজ। সব এক সেকেন্ডে।", say: ["আমার নম্বর 1001।", "এখানে 1001 নম্বরের কেউ আছেন।", "ইনি আশা। খোলো।"] },
        { t: "আর নিজেই তালা পড়ে", do: ["কার্ড সরিয়ে নিন।", "ফাইল সেভ করুন।"], why: "Card ID আবার 0। শূন্য তো 1001 নয়, তাই Unknown নিয়ম দরজায় তালা দেয়। তালা দিতে কেউ ভুলতে পারে না।" }
      ],
      fix: [["Reader-এর Config-এ Wireless0 নেই", "Radio card নেই। Advanced, I/O Config, Network Adapter: PT-IOT-NM-1W।"], ["কার্ড আছে, কিন্তু Card ID 0 থাকে", "এটি সোজা reader-এর উপরে থাকতে হবে, পাশে নয়।"], ["যেকোনো কার্ডে দরজা খোলে", "দ্বিতীয় নিয়ম দেখুন। সেখানে != আর Lock থাকতে হবে।"], ["আশাও বাইরে থেকে যান", "কার্ড আর দুটি নিয়মের নম্বর মেলান। সবখানে 1001 হতে হবে।"]],
      quiz: ["আশা কার্ড হারিয়েছেন। কী করবেন, আর এটি চাবির চেয়ে ভালো কেন?", "নতুন নম্বরের নতুন কার্ড দিন, যেমন 1003, আর দুটি নিয়মেই 1001 বদলে 1003 করুন। পুরোনো কার্ড এখন অকেজো। তালা একই থাকে, আর অন্য কারও নতুন কার্ড লাগে না।"],
      test: [
        { q: "কার্ড reader-কে কী বলে?", o: ["শুধু নিজের নম্বর", "নাম আর ছবি", "Server-এর পাসওয়ার্ড"], w: "মানেটি আছে server-এ।" },
        { q: "দরজা খুলবে কি না, কে ঠিক করে?", o: ["কার্ড", "Server, নিজের নিয়ম দিয়ে", "দরজা"], w: "এভাবে এক জায়গা থেকে সব দরজা চলে।" },
        { q: "!= মানে কী?", o: ["সমান নয়", "বড়", "খুব জরুরি"], w: "1001 বাদে সবাই।" },
        { q: "কার্ড সরালে দরজায় তালা পড়ে কেন?", o: ["নম্বর 0 হয়, আর তা 1001 নয়", "দরজা ক্লান্ত", "Wi-Fi বন্ধ"], w: "দ্বিতীয় নিয়ম এই অবস্থাও সামলায়।" },
        { q: "RFID শুধু কাছ থেকে পড়ে কেন?", o: ["যাতে শুধু পাশ দিয়ে গেলে দরজা না খোলে", "কারণ radio দামি", "কারণ কার্ড ভারী"], w: "খোলার ইচ্ছে থাকতে হবে।" }
      ],
      ask: [
        ["আমাদের সিস্টেমের দুর্বলতা কী?", "নম্বরটি গোপন নয়, encrypted-ও নয়। যে কার্ড পড়তে পারে, সে নকল করতে পারে। ভালো কার্ড গোপন key দিয়ে প্রমাণ করে সে আসল, key না জানিয়েই।"],
        ["এখানে authentication আর authorisation-এর তফাত কী?", "Authentication: কার্ডটি কার? Authorisation: এই মানুষটি এখন এই দরজা দিয়ে যেতে পারেন? ভালো সিস্টেম সময়ও দেখে, যেমন শুধু কাজের দিনে।"],
        ["দরজায় two-factor মানে কী?", "যা আপনার কাছে আছে, মানে কার্ড, আর যা আপনি জানেন, মানে PIN। কিংবা যা আপনি নিজে, মানে আঙুলের ছাপ। তখন শুধু চুরি করা কার্ডে হয় না।"],
        ["বিদ্যুৎ গেলে দরজার কী হওয়া উচিত?", "দরজার উপর নির্ভর করে: জরুরি দরজা ভেতর থেকে খোলা চাই, মানে fail safe। Server room বাইরে থেকে বন্ধ থাকে, মানে fail secure, কিন্তু ভেতরের মানুষ সবসময় বেরোতে পারবেন।"],
        ["RFID আর NFC-র তফাত কী?", "NFC এক ধরনের RFID, 13.56 MHz-এ, কয়েক সেন্টিমিটার দূর পর্যন্ত। এটি দুদিকেই কথা বলতে পারে, তাই phone দিয়ে টাকা মেটাতে কাজে লাগে।"],
        ["Server-এর log লেখা উচিত কেন?", "তাহলে পরে দেখা যায় কে কখন এসেছেন, আর কাকে মানা করা হয়েছে। একটি দরজায় অনেকবার মানা মানে আক্রমণ হতে পারে। তবে log-এ ব্যক্তিগত data থাকে, তাই যতদিন দরকার ততদিনই রাখুন।"]
      ]
    }
  };
}
