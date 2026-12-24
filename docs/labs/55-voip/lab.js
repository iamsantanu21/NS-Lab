{
  const N = ["Router0", "Switch0", "Phone0", "Phone1", "link"], R = [...N, "Router0.ip"], F = [...R, "Phone0.ip", "Phone1.ip"];
  const RM = "00E0.F958.9701", r = "192.168.10.1", A = "0001.648D.43B7", B = "0060.3E18.383A";
  const s = (a, b, t, w, m) => [[a, "Switch0", "SCCP", t, w, [a, b, m]], ["Switch0", b, "SCCP", t, w, [a, b, m]]];
  window.LAB = {
    title: "VoIP with Call Manager Express",
    goal: "Turn a router into a telephone exchange. Two IP phones get numbers and call each other.",
    example: "In an old hotel a person at the desk connected every call. Today a router does this work.",
    need: "One 2811 router, one 3560-24PS switch, two IP Phones 7960",
    file: "55-voip.pkt", audio: true, z: .74,
    nodes: { Router0: { x: 350, y: 112, kind: "router", ip: r, mac: RM }, Switch0: { x: 350, y: 186, kind: "switch" }, Phone0: { x: 110, y: 170, kind: "ipphone", ip: "192.168.10.2", mac: A }, Phone1: { x: 590, y: 170, kind: "ipphone", ip: "192.168.10.3", mac: B } },
    links: [["Router0", "Switch0"], ["Phone0", "Switch0"], ["Phone1", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "In the past every office had two kinds of cables. One for the computers and one for the telephones. That means two networks, two bills and double the work. But a voice is also only data. So why not send it through the same cable?", w: ["Cable for computers", "Cable for phones", "One cable for both"],
        draw: [{ k: "row", x: 110, y: 100, t: 0, at: 2 }, { k: "row", x: 110, y: 185, t: 1, at: 3.5 }, { k: "row", x: 110, y: 285, t: 2, at: 11 }] },
      { t: "The person at the desk", say: "Think of an old hotel. Room one wants to talk to room two. The person at the desk has a list with all rooms and connects the call. Without this person nobody finds anybody. In our network the router sits at this desk.", w: ["1001", "1002", "Who is 1002? I connect you."],
        draw: [{ k: "line", x: 120, y: 260, x2: 320, y2: 180, at: 4 }, { k: "line", x: 520, y: 260, x2: 320, y2: 180, at: 6 }, { k: "phone", x: 110, y: 270, t: 0, at: 1 }, { k: "phone", x: 530, y: 270, t: 1, at: 2 }, { k: "router", x: 320, y: 180, t: "Router", at: 3 }, { k: "say", x: 320, y: 80, t: 2, at: 6.5 }] },
      { t: "Voice becomes packets", say: "VoIP means voice over IP. The phone cuts your voice into very small pieces. Each piece travels as a packet, fifty pieces in every second. The other phone puts them together, and you hear a normal voice.", w: ["Hello!", "Hello!"],
        draw: [{ k: "line", x: 150, y: 230, x2: 490, y2: 230, at: .5 }, { k: "phone", x: 100, y: 230, t: "", at: .3 }, { k: "phone", x: 540, y: 230, t: "", at: .4 }, { k: "say", x: 110, y: 110, t: 0, at: 1.5 }, { k: "go", icon: "box", x: 170, y: 230, x2: 470, y2: 230, at: 3 }, { k: "go", icon: "box", x: 170, y: 230, x2: 470, y2: 230, at: 4.5 }, { k: "go", icon: "box", x: 170, y: 230, x2: 470, y2: 230, at: 6 }, { k: "say", x: 530, y: 110, t: 1, at: 9 }] },
      { t: "How does a new phone start?", say: "A new phone is empty. First it gets power through the cable. Then it asks for an address. In the answer stands also: your exchange is at this address. The phone calls the exchange, says who it is, and gets its number.", w: ["Power", "Address", "Exchange", "Number"],
        draw: [{ k: "row", y: 85, t: 0, at: 2 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 6 }, { k: "row", y: 316, t: 3, at: 9 }] },
      { t: "Two words you will see", say: "In the commands you find two words. The ephone is the phone itself, the plastic box on the table. The ephone-dn is the number, like 1001. A number is put on a phone, like a name sign on a door.", w: ["ephone = the phone", "ephone-dn = the number"],
        draw: [{ k: "part", x: 320, y: 130, w: 480, h: 80, t: 0, at: 2 }, { k: "part", x: 320, y: 260, w: 480, h: 80, t: 1, key: 1, at: 6 }] },
      { t: "Our plan", say: "We give the router an address and make it the exchange. We create the numbers 1001 and 1002. Then we pick up one phone and call the other one.", w: ["Addresses for the phones", "Router becomes the exchange", "Numbers 1001 and 1002", "Call!"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.8 }, { k: "row", y: 239, t: 2, at: 3.5 }, { k: "row", y: 316, t: 3, at: 6 }] }
    ],
    steps: [
      { t: "Place and connect", img: "01-network", hi: [90, 176, 430, 340], show: N, do: ["Place a 2811 router, a 3560-24PS switch and two IP Phones 7960.", "Router Fa0/0 to switch Gig0/1, phones to Fa0/1 and Fa0/2."], why: "The phones have no power plug in this lab. They get power from the switch, because the 3560-24PS can do PoE." },
      { t: "Address of the router", img: "02-port", hi: [418, 442, 650, 190], show: R, do: ["Open the router, CLI, and answer the first question with no.", "Set the address of Fa0/0."], cmd: "enable\nconf t\nint fa0/0\nip address 192.168.10.1 255.255.255.0\nno shutdown\nexit", why: "This is the address of the coming exchange." },
      { t: "Addresses for the phones", img: "03-dhcp", hi: [418, 536, 650, 98], show: R, do: ["Create a DHCP pool with the name PHONES."], cmd: "ip dhcp pool PHONES\nnetwork 192.168.10.0 255.255.255.0\ndefault-router 192.168.10.1\noption 150 ip 192.168.10.1\nexit", why: "The new line is option 150. It tells the phones: your exchange is here. Without it they do not know whom to call." },
      { t: "The router becomes an exchange", img: "04-exchange", hi: [418, 528, 650, 106], show: R, do: ["Switch the exchange on."], cmd: "telephony-service\nmax-dn 5\nmax-ephones 5\nip source-address 192.168.10.1 port 2000\nauto assign 1 to 5\nexit", why: "Up to five numbers and five phones. Port 2000 is where the phones report. Auto assign puts free numbers on new phones by itself." },
      { t: "Create two numbers", img: "05-numbers", hi: [418, 474, 650, 158], show: R, do: ["Create the numbers 1001 and 1002."], cmd: "ephone-dn 1\nnumber 1001\nexit\nephone-dn 2\nnumber 1002\nend", why: "The first phone that reports gets 1001, the second gets 1002. A message of the router may appear in the middle of your line. Just go on typing." },
      { t: "Prepare the switch", img: "06-switch", hi: [418, 160, 650, 250], show: R, do: ["Open the switch, CLI. Answer the first question with no.", "Allow voice on the two ports, then look at the power."], cmd: "enable\nconf t\nint range fa0/1-2\nswitchport voice vlan 1\nend\nshow power inline", why: "The list shows both phones with 10 watts each. The switch has 370 watts for all ports together." },
      { t: "The phone wakes up", img: "07-waiting", hi: [728, 160, 220, 110], show: R, do: ["Click IP Phone0 and open GUI.", "Wait about one minute."], why: "The screen says Configuring VLAN. The phone asks for its address and looks for the exchange." },
      { t: "The number is there", img: "08-number", hi: [738, 156, 210, 20], show: F, do: ["Look at the top right corner of the screen."], why: "1001! The phone has reported at the exchange, and the exchange gave it a number.",
        flow: [["Phone0", "Switch0", "DHCP", "My address, please?", "req", ["Phone0", "Router0", "Discover"], [A, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Switch0", "Router0", "DHCP", "My address, please?", "req", ["Phone0", "Router0", "Discover"], [A, "all", 128, "0.0.0.0", "255.255.255.255"]], ["Router0", "Switch0", "DHCP", "192.168.10.2. I am your exchange.", "rep", ["Router0", "Phone0", "Offer: 192.168.10.2, option 150: 192.168.10.1"]], ["Switch0", "Phone0", "DHCP", "192.168.10.2. I am your exchange.", "rep", ["Router0", "Phone0", "Offer: 192.168.10.2, option 150: 192.168.10.1"]], ...s("Phone0", "Router0", "I am a new phone.", "req", "Register"), ...s("Router0", "Phone0", "Welcome. Your number is 1001.", "rep", "Register OK, number 1001")] },
      { t: "Call 1002", img: "09-ringout", hi: [740, 160, 206, 120], show: F, do: ["Click the numbers 1 0 0 2.", "Then click the receiver to pick it up."], why: "The screen shows To: 1002 and Ring Out. That means it rings on the other side.",
        flow: [...s("Phone0", "Router0", "1002, please.", "req", "Call to 1002"), ...s("Router0", "Phone1", "You have a call from 1001.", "rep", "Ring, from 1001")] },
      { t: "The other phone rings", img: "10-ringing", hi: [738, 104, 210, 90], show: F, do: ["Open IP Phone1 and look at the red light."], why: "The phone is ringing, and it shows who calls: From 1001." },
      { t: "Pick up", img: "11-connected", hi: [740, 156, 210, 124], show: F, do: ["Click the receiver of IP Phone1."], why: "Connected! With the buttons Do, Re and Mi you can play a sound to the other phone.",
        flow: [...s("Phone1", "Router0", "I have picked up.", "req", "Off hook"), ...s("Router0", "Phone0", "Connected with 1002.", "rep", "Connected")] },
      { t: "What does the exchange see?", img: "12-show", hi: [418, 342, 650, 292], show: F, do: ["Open the router during the call."], cmd: "show ephone", why: "Both phones are REGISTERED and CONNECTED. SCCP is the language between phone and exchange. G729 is the codec, the way in which the voice is made small." },
      { t: "The exchange wrote it down", img: "13-run", hi: [418, 270, 220, 170], show: F, do: ["Look at the end of the settings."], cmd: "show running-config", why: "We never typed ephone 1 and ephone 2. The auto assign did it. Button 1:1 means: button 1 of the phone has number 1." },
      { t: "The finished network", img: "14-network", hi: [90, 176, 430, 340], show: F, do: ["Hang up both phones.", "Save with Ctrl+S."], cmd: "write", why: "One router, one cable for every phone, and you have a small telephone network. After you open the file again, wait one or two minutes until the numbers are back." }
    ],
    fix: [["The phone stays dark", "It has no power. Use a switch with PoE, or drag the power adapter to the phone in the Physical tab."], ["The phone has no number", "Look at option 150 and at ip source-address. Both must be the address of the router. Then wait two minutes."], ["The screen stays at Configuring VLAN", "Type switchport voice vlan 1 on the port of the phone."], ["The phones got the wrong numbers", "The first phone to report gets the first number. It works all the same, only the order is different."]],
    quiz: ["The router is switched off during the day. Can 1001 still call 1002, although both are on the same switch?", "No. The router is the exchange. Without it no phone knows where 1002 is, and new calls are not possible."],
    test: [
      { q: "What does VoIP mean?", o: ["Voice over IP", "Video on phone", "Very old internet phone"], a: 0, w: "The voice travels in IP packets." },
      { q: "What does option 150 tell the phone?", o: ["Its number", "The address of the exchange", "The time"], a: 1, w: "The phone gets it together with its own address." },
      { q: "What is an ephone-dn?", o: ["The phone itself", "The cable", "The telephone number"], a: 2, w: "dn is short for directory number." },
      { q: "Where did the phones get their power?", o: ["From the switch", "From the router", "From a battery"], a: 0, w: "The 3560-24PS gives power over the cable." },
      { q: "What does auto assign do?", o: ["It calls all phones", "It puts free numbers on new phones", "It deletes old phones"], a: 1, w: "So you do not have to type every phone by hand." }
    ],
    ask: [
      ["What is the difference between signalling and media?", "Signalling sets up and ends the call, for example SCCP or SIP. Media is the voice itself, and it travels in RTP over UDP."],
      ["What is the difference between SCCP and SIP?", "SCCP is from Cisco and uses TCP port 2000. SIP is an open standard and uses port 5060, or 5061 with TLS."],
      ["What are G.711 and G.729?", "Two codecs. G.711 needs 64 kilobits per second and sounds very good. G.729 needs only 8 kilobits, but the voice is a little worse."],
      ["What does option 150 do?", "It gives Cisco phones one or more addresses of a TFTP server. From there the phone loads its settings."],
      ["Why do we use a voice VLAN?", "It separates voice from computers. This is safer, and the switch can give the voice priority."],
      ["Why does voice use UDP and not TCP?", "A lost piece of voice is not worth waiting for. A late packet is useless, so nobody sends it again."]
    ],
    hi: {
      title: "Call Manager Express के साथ VoIP", goal: "Router को टेलीफ़ोन एक्सचेंज बनाएँ। दो IP फ़ोन को नंबर मिलते हैं और वे आपस में कॉल करते हैं।",
      example: "पुराने होटल में desk पर बैठा व्यक्ति हर कॉल जोड़ता था। आज यह काम router करता है।", need: "एक 2811 router, एक 3560-24PS switch, दो IP Phone 7960",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पहले हर दफ़्तर में दो तरह की केबल होती थीं। एक computer के लिए और एक टेलीफ़ोन के लिए। मतलब दो नेटवर्क, दो बिल और दोगुना काम। पर आवाज़ भी तो data ही है। तो उसे उसी केबल से क्यों न भेजें?", w: ["Computer की केबल", "फ़ोन की केबल", "दोनों के लिए एक केबल"] },
        { t: "Desk पर बैठा व्यक्ति", say: "एक पुराना होटल सोचिए। कमरा एक, कमरा दो से बात करना चाहता है। Desk पर बैठे व्यक्ति के पास सब कमरों की सूची है और वह कॉल जोड़ता है। उसके बिना कोई किसी को नहीं पाता। हमारे नेटवर्क में इस desk पर router बैठता है।", w: ["1001", "1002", "1002 कौन? मैं जोड़ता हूँ।"] },
        { t: "आवाज़ packet बनती है", say: "VoIP का मतलब है voice over IP। फ़ोन आपकी आवाज़ को बहुत छोटे टुकड़ों में काटता है। हर टुकड़ा एक packet बनकर चलता है, हर सेकंड पचास टुकड़े। दूसरा फ़ोन उन्हें जोड़ देता है, और आप सामान्य आवाज़ सुनते हैं।", w: ["Hello!", "Hello!"] },
        { t: "नया फ़ोन कैसे शुरू होता है?", say: "नया फ़ोन ख़ाली होता है। पहले उसे केबल से बिजली मिलती है। फिर वह पता माँगता है। जवाब में यह भी लिखा है: तुम्हारा एक्सचेंज इस पते पर है। फ़ोन एक्सचेंज को बुलाता है, बताता है कि वह कौन है, और उसे नंबर मिलता है।", w: ["बिजली", "पता", "एक्सचेंज", "नंबर"] },
        { t: "दो शब्द जो आप देखेंगे", say: "Commands में दो शब्द मिलेंगे। ephone ख़ुद फ़ोन है, मेज़ पर रखा डिब्बा। ephone-dn नंबर है, जैसे 1001। नंबर फ़ोन पर लगाया जाता है, जैसे दरवाज़े पर नाम की तख़्ती।", w: ["ephone = फ़ोन", "ephone-dn = नंबर"] },
        { t: "हमारी योजना", say: "हम router को पता देते हैं और उसे एक्सचेंज बनाते हैं। नंबर 1001 और 1002 बनाते हैं। फिर एक फ़ोन उठाकर दूसरे को कॉल करते हैं।", w: ["फ़ोन के लिए पते", "Router एक्सचेंज बनता है", "नंबर 1001 और 1002", "कॉल करें!"] }
      ],
      steps: [
        { t: "रखें और जोड़ें", do: ["एक 2811 router, एक 3560-24PS switch और दो IP Phone 7960 रखें।", "Router Fa0/0 को switch Gig0/1 से, फ़ोन को Fa0/1 और Fa0/2 से जोड़ें।"], why: "इस लैब में फ़ोन का कोई बिजली प्लग नहीं है। उन्हें switch से बिजली मिलती है, क्योंकि 3560-24PS में PoE है।" },
        { t: "Router का पता", do: ["Router खोलें, CLI, और पहले सवाल का जवाब no दें।", "Fa0/0 का पता लिखें।"], why: "यही आने वाले एक्सचेंज का पता है।" },
        { t: "फ़ोन के लिए पते", do: ["PHONES नाम का DHCP pool बनाएँ।"], why: "नई लाइन option 150 है। वह फ़ोन को बताती है: तुम्हारा एक्सचेंज यहाँ है। उसके बिना उन्हें पता नहीं कि किसे बुलाएँ।" },
        { t: "Router एक्सचेंज बनता है", do: ["एक्सचेंज चालू करें।"], why: "पाँच नंबर और पाँच फ़ोन तक। पोर्ट 2000 पर फ़ोन हाज़िरी देते हैं। auto assign नए फ़ोन पर ख़ुद ख़ाली नंबर लगा देता है।" },
        { t: "दो नंबर बनाएँ", do: ["नंबर 1001 और 1002 बनाएँ।"], why: "जो फ़ोन पहले हाज़िर होता है उसे 1001 मिलता है, दूसरे को 1002। आपकी लाइन के बीच router का कोई संदेश आ सकता है। बस लिखते रहें।" },
        { t: "Switch तैयार करें", do: ["Switch खोलें, CLI। पहले सवाल का जवाब no दें।", "दोनों पोर्ट पर voice की अनुमति दें, फिर बिजली देखें।"], why: "सूची में दोनों फ़ोन 10-10 watt के साथ हैं। Switch के पास सब पोर्ट के लिए कुल 370 watt हैं।" },
        { t: "फ़ोन जागता है", do: ["IP Phone0 पर क्लिक करें और GUI खोलें।", "क़रीब एक मिनट रुकें।"], why: "स्क्रीन पर Configuring VLAN लिखा है। फ़ोन अपना पता माँगता है और एक्सचेंज ढूँढता है।" },
        { t: "नंबर आ गया", do: ["स्क्रीन का ऊपर दायाँ कोना देखें।"], why: "1001! फ़ोन एक्सचेंज में हाज़िर हुआ, और एक्सचेंज ने उसे नंबर दिया।", say: ["मेरा पता, प्लीज़?", "मेरा पता, प्लीज़?", "192.168.10.2। मैं तुम्हारा एक्सचेंज हूँ।", "192.168.10.2। मैं तुम्हारा एक्सचेंज हूँ।", "मैं नया फ़ोन हूँ।", "मैं नया फ़ोन हूँ।", "स्वागत है। तुम्हारा नंबर 1001 है।", "स्वागत है। तुम्हारा नंबर 1001 है।"] },
        { t: "1002 को कॉल करें", do: ["1 0 0 2 नंबर दबाएँ।", "फिर receiver पर क्लिक करके उसे उठाएँ।"], why: "स्क्रीन पर To: 1002 और Ring Out दिखता है। मतलब दूसरी तरफ़ घंटी बज रही है।", say: ["1002, प्लीज़।", "1002, प्लीज़।", "1001 से कॉल है।", "1001 से कॉल है।"] },
        { t: "दूसरा फ़ोन बजता है", do: ["IP Phone1 खोलें और लाल बत्ती देखें।"], why: "फ़ोन बज रहा है, और दिखाता है कि कौन बुला रहा है: From 1001।" },
        { t: "फ़ोन उठाएँ", do: ["IP Phone1 के receiver पर क्लिक करें।"], why: "Connected! Do, Re और Mi बटन से आप दूसरे फ़ोन को ध्वनि भेज सकते हैं।", say: ["मैंने उठा लिया।", "मैंने उठा लिया।", "1002 से जुड़ गए।", "1002 से जुड़ गए।"] },
        { t: "एक्सचेंज क्या देखता है?", do: ["कॉल के दौरान router खोलें।"], why: "दोनों फ़ोन REGISTERED और CONNECTED हैं। SCCP फ़ोन और एक्सचेंज के बीच की भाषा है। G729 codec है, यानी आवाज़ को छोटा करने का तरीक़ा।" },
        { t: "एक्सचेंज ने लिख लिया", do: ["सेटिंग का आख़िरी हिस्सा देखें।"], why: "हमने ephone 1 और ephone 2 कभी नहीं लिखा। यह auto assign ने किया। button 1:1 का मतलब: फ़ोन के बटन 1 पर नंबर 1 है।" },
        { t: "तैयार नेटवर्क", do: ["दोनों फ़ोन रख दें।", "Ctrl+S से सेव करें।"], why: "एक router, हर फ़ोन के लिए एक केबल, और छोटा टेलीफ़ोन नेटवर्क तैयार। फ़ाइल फिर खोलने पर नंबर लौटने तक एक-दो मिनट रुकें।" }
      ],
      fix: [["फ़ोन की स्क्रीन काली रहती है", "उसे बिजली नहीं मिलती। PoE वाला switch लें, या Physical tab में power adapter फ़ोन पर खींचें।"], ["फ़ोन को नंबर नहीं मिला", "option 150 और ip source-address देखें। दोनों में router का पता होना चाहिए। फिर दो मिनट रुकें।"], ["स्क्रीन Configuring VLAN पर रुकी है", "फ़ोन के पोर्ट पर switchport voice vlan 1 लिखें।"], ["फ़ोन को उलटे नंबर मिले", "जो पहले हाज़िर होता है उसे पहला नंबर मिलता है। सब वैसे ही चलता है, सिर्फ़ क्रम अलग है।"]],
      quiz: ["दिन में router बंद कर दिया गया। क्या 1001 अब भी 1002 को कॉल कर सकता है, जबकि दोनों एक ही switch पर हैं?", "नहीं। Router ही एक्सचेंज है। उसके बिना किसी फ़ोन को पता नहीं कि 1002 कहाँ है, और नई कॉल नहीं हो सकती।"],
      test: [
        { q: "VoIP का मतलब क्या है?", o: ["Voice over IP", "Video on phone", "Very old internet phone"], w: "आवाज़ IP packet में चलती है।" },
        { q: "option 150 फ़ोन को क्या बताता है?", o: ["उसका नंबर", "एक्सचेंज का पता", "समय"], w: "फ़ोन को यह अपने पते के साथ मिलता है।" },
        { q: "ephone-dn क्या है?", o: ["ख़ुद फ़ोन", "केबल", "टेलीफ़ोन नंबर"], w: "dn यानी directory number।" },
        { q: "फ़ोन को बिजली कहाँ से मिली?", o: ["Switch से", "Router से", "Battery से"], w: "3560-24PS केबल से बिजली देता है।" },
        { q: "auto assign क्या करता है?", o: ["सब फ़ोन को कॉल करता है", "नए फ़ोन पर ख़ाली नंबर लगाता है", "पुराने फ़ोन मिटाता है"], w: "इसलिए हर फ़ोन हाथ से नहीं लिखना पड़ता।" }
      ],
      ask: [
        ["Signalling और media में क्या फ़र्क़ है?", "Signalling कॉल शुरू और ख़त्म करता है, जैसे SCCP या SIP। Media ख़ुद आवाज़ है, और वह UDP पर RTP में चलती है।"],
        ["SCCP और SIP में क्या फ़र्क़ है?", "SCCP Cisco का है और TCP पोर्ट 2000 लेता है। SIP खुला मानक है और पोर्ट 5060 लेता है, TLS के साथ 5061।"],
        ["G.711 और G.729 क्या हैं?", "दो codec। G.711 को 64 kilobit प्रति सेकंड चाहिए और आवाज़ बहुत अच्छी है। G.729 को सिर्फ़ 8 kilobit चाहिए, पर आवाज़ थोड़ी कम अच्छी है।"],
        ["option 150 क्या करता है?", "वह Cisco फ़ोन को TFTP server के एक या ज़्यादा पते देता है। वहाँ से फ़ोन अपनी सेटिंग लेता है।"],
        ["Voice VLAN क्यों लगाते हैं?", "वह आवाज़ को computer से अलग करता है। यह ज़्यादा सुरक्षित है, और switch आवाज़ को पहले भेज सकता है।"],
        ["आवाज़ TCP नहीं, UDP क्यों लेती है?", "आवाज़ के खोए टुकड़े का इंतज़ार बेकार है। देर से आया packet किसी काम का नहीं, इसलिए उसे कोई दोबारा नहीं भेजता।"]
      ]
    },
    bn: {
      title: "Call Manager Express দিয়ে VoIP", goal: "Router-কে টেলিফোন এক্সচেঞ্জ বানান। দুটি IP ফোন নম্বর পায় আর একে অপরকে কল করে।",
      example: "পুরোনো হোটেলে desk-এর মানুষটি প্রতিটি কল জুড়ে দিতেন। আজ সেই কাজ করে router।", need: "একটি 2811 router, একটি 3560-24PS switch, দুটি IP Phone 7960",
      idea: [
        { t: "এটি কেন দরকার?", say: "আগে প্রতিটি অফিসে দুই রকম কেবল থাকত। একটি computer-এর জন্য, একটি টেলিফোনের জন্য। মানে দুটি নেটওয়ার্ক, দুটি বিল আর দ্বিগুণ কাজ। কিন্তু গলার আওয়াজও তো data। তাহলে একই কেবলে পাঠাই না কেন?", w: ["Computer-এর কেবল", "ফোনের কেবল", "দুটির জন্য একটি কেবল"] },
        { t: "Desk-এর মানুষটি", say: "একটি পুরোনো হোটেল ভাবুন। ঘর এক, ঘর দুইয়ের সঙ্গে কথা বলতে চায়। Desk-এর মানুষটির কাছে সব ঘরের তালিকা আছে, তিনি কল জুড়ে দেন। তাঁকে ছাড়া কেউ কাউকে পায় না। আমাদের নেটওয়ার্কে এই desk-এ বসে router।", w: ["1001", "1002", "1002 কে? জুড়ে দিচ্ছি।"] },
        { t: "আওয়াজ packet হয়", say: "VoIP মানে voice over IP। ফোন আপনার আওয়াজ খুব ছোট টুকরোয় কাটে। প্রতিটি টুকরো packet হয়ে চলে, প্রতি সেকেন্ডে পঞ্চাশটি। অন্য ফোন সেগুলি জোড়ে, আর আপনি স্বাভাবিক গলা শোনেন।", w: ["Hello!", "Hello!"] },
        { t: "নতুন ফোন কীভাবে শুরু হয়?", say: "নতুন ফোন ফাঁকা। আগে সে কেবল দিয়ে বিদ্যুৎ পায়। তারপর ঠিকানা চায়। উত্তরে এটিও লেখা থাকে: তোমার এক্সচেঞ্জ এই ঠিকানায়। ফোন এক্সচেঞ্জকে ডাকে, নিজের পরিচয় দেয়, আর নম্বর পায়।", w: ["বিদ্যুৎ", "ঠিকানা", "এক্সচেঞ্জ", "নম্বর"] },
        { t: "দুটি শব্দ যা দেখবেন", say: "Command-এ দুটি শব্দ পাবেন। ephone হলো ফোনটি নিজে, টেবিলের উপরের বাক্স। ephone-dn হলো নম্বর, যেমন 1001। নম্বর ফোনে লাগানো হয়, যেমন দরজায় নামের ফলক।", w: ["ephone = ফোন", "ephone-dn = নম্বর"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা router-কে ঠিকানা দিই আর তাকে এক্সচেঞ্জ বানাই। নম্বর 1001 আর 1002 বানাই। তারপর একটি ফোন তুলে অন্যটিকে কল করি।", w: ["ফোনের জন্য ঠিকানা", "Router হয় এক্সচেঞ্জ", "নম্বর 1001 আর 1002", "কল করুন!"] }
      ],
      steps: [
        { t: "রাখুন আর জুড়ুন", do: ["একটি 2811 router, একটি 3560-24PS switch আর দুটি IP Phone 7960 রাখুন।", "Router Fa0/0 থেকে switch Gig0/1, ফোন দুটি Fa0/1 আর Fa0/2-এ জুড়ুন।"], why: "এই ল্যাবে ফোনের কোনো বিদ্যুতের প্লাগ নেই। তারা switch থেকে বিদ্যুৎ পায়, কারণ 3560-24PS-এ PoE আছে।" },
        { t: "Router-এর ঠিকানা", do: ["Router খুলুন, CLI, আর প্রথম প্রশ্নের উত্তর দিন no।", "Fa0/0-এর ঠিকানা দিন।"], why: "এটিই হবে এক্সচেঞ্জের ঠিকানা।" },
        { t: "ফোনের জন্য ঠিকানা", do: ["PHONES নামে একটি DHCP pool বানান।"], why: "নতুন লাইনটি option 150। সে ফোনকে বলে: তোমার এক্সচেঞ্জ এখানে। এটি ছাড়া তারা জানে না কাকে ডাকবে।" },
        { t: "Router এক্সচেঞ্জ হয়", do: ["এক্সচেঞ্জ চালু করুন।"], why: "সর্বোচ্চ পাঁচটি নম্বর আর পাঁচটি ফোন। পোর্ট 2000-এ ফোনগুলি হাজিরা দেয়। auto assign নতুন ফোনে নিজেই ফাঁকা নম্বর লাগায়।" },
        { t: "দুটি নম্বর বানান", do: ["নম্বর 1001 আর 1002 বানান।"], why: "যে ফোন আগে হাজিরা দেয় সে পায় 1001, পরেরটি 1002। আপনার লাইনের মাঝে router-এর কোনো বার্তা আসতে পারে। লিখে যান।" },
        { t: "Switch তৈরি করুন", do: ["Switch খুলুন, CLI। প্রথম প্রশ্নের উত্তর দিন no।", "দুটি পোর্টে voice-এর অনুমতি দিন, তারপর বিদ্যুৎ দেখুন।"], why: "তালিকায় দুটি ফোনই আছে, প্রতিটি 10 watt। সব পোর্ট মিলিয়ে switch-এর আছে 370 watt।" },
        { t: "ফোন জাগে", do: ["IP Phone0-তে ক্লিক করে GUI খুলুন।", "প্রায় এক মিনিট অপেক্ষা করুন।"], why: "পর্দায় লেখা Configuring VLAN। ফোন তার ঠিকানা চায় আর এক্সচেঞ্জ খোঁজে।" },
        { t: "নম্বর এসে গেছে", do: ["পর্দার উপরের ডান কোণ দেখুন।"], why: "1001! ফোন এক্সচেঞ্জে হাজিরা দিয়েছে, আর এক্সচেঞ্জ তাকে নম্বর দিয়েছে।", say: ["আমার ঠিকানা দিন।", "আমার ঠিকানা দিন।", "192.168.10.2। আমি তোমার এক্সচেঞ্জ।", "192.168.10.2। আমি তোমার এক্সচেঞ্জ।", "আমি নতুন ফোন।", "আমি নতুন ফোন।", "স্বাগতম। তোমার নম্বর 1001।", "স্বাগতম। তোমার নম্বর 1001।"] },
        { t: "1002-কে কল করুন", do: ["1 0 0 2 নম্বরে ক্লিক করুন।", "তারপর receiver-এ ক্লিক করে তুলুন।"], why: "পর্দায় দেখায় To: 1002 আর Ring Out। মানে ওপাশে ঘণ্টা বাজছে।", say: ["1002 দিন।", "1002 দিন।", "1001 থেকে কল এসেছে।", "1001 থেকে কল এসেছে।"] },
        { t: "অন্য ফোন বাজে", do: ["IP Phone1 খুলুন আর লাল আলো দেখুন।"], why: "ফোন বাজছে, আর দেখাচ্ছে কে ডাকছে: From 1001।" },
        { t: "ফোন তুলুন", do: ["IP Phone1-এর receiver-এ ক্লিক করুন।"], why: "Connected! Do, Re আর Mi বোতাম দিয়ে অন্য ফোনে সুর পাঠাতে পারেন।", say: ["আমি তুলেছি।", "আমি তুলেছি।", "1002-এর সঙ্গে জোড়া হলো।", "1002-এর সঙ্গে জোড়া হলো।"] },
        { t: "এক্সচেঞ্জ কী দেখে?", do: ["কল চলাকালীন router খুলুন।"], why: "দুটি ফোনই REGISTERED আর CONNECTED। SCCP হলো ফোন আর এক্সচেঞ্জের ভাষা। G729 হলো codec, অর্থাৎ আওয়াজ ছোট করার উপায়।" },
        { t: "এক্সচেঞ্জ লিখে রেখেছে", do: ["সেটিং-এর শেষ অংশ দেখুন।"], why: "আমরা কখনও ephone 1 আর ephone 2 লিখিনি। তা করেছে auto assign। button 1:1 মানে: ফোনের বোতাম 1-এ আছে নম্বর 1।" },
        { t: "তৈরি নেটওয়ার্ক", do: ["দুটি ফোনই রেখে দিন।", "Ctrl+S দিয়ে সেভ করুন।"], why: "একটি router, প্রতি ফোনে একটি কেবল, আর ছোট একটি টেলিফোন নেটওয়ার্ক তৈরি। ফাইল আবার খুললে নম্বর ফিরতে এক-দুই মিনিট অপেক্ষা করুন।" }
      ],
      fix: [["ফোনের পর্দা কালো থাকে", "তাতে বিদ্যুৎ নেই। PoE সহ switch নিন, বা Physical tab-এ power adapter ফোনে টেনে আনুন।"], ["ফোন নম্বর পায়নি", "option 150 আর ip source-address দেখুন। দুটিতেই router-এর ঠিকানা চাই। তারপর দুই মিনিট অপেক্ষা করুন।"], ["পর্দা Configuring VLAN-এ আটকে আছে", "ফোনের পোর্টে লিখুন switchport voice vlan 1।"], ["ফোন দুটির নম্বর উল্টো", "যে আগে হাজিরা দেয় সে প্রথম নম্বর পায়। সব একইভাবে চলে, শুধু ক্রম আলাদা।"]],
      quiz: ["দিনের বেলা router বন্ধ করা হলো। 1001 কি তখনও 1002-কে কল করতে পারে, যদিও দুটি একই switch-এ?", "না। Router-ই এক্সচেঞ্জ। তাকে ছাড়া কোনো ফোন জানে না 1002 কোথায়, আর নতুন কল হয় না।"],
      test: [
        { q: "VoIP মানে কী?", o: ["Voice over IP", "Video on phone", "Very old internet phone"], w: "আওয়াজ IP packet-এ চলে।" },
        { q: "option 150 ফোনকে কী জানায়?", o: ["তার নম্বর", "এক্সচেঞ্জের ঠিকানা", "সময়"], w: "ফোন এটি নিজের ঠিকানার সঙ্গেই পায়।" },
        { q: "ephone-dn কী?", o: ["ফোনটি নিজে", "কেবল", "টেলিফোন নম্বর"], w: "dn মানে directory number।" },
        { q: "ফোনগুলি বিদ্যুৎ কোথায় পেল?", o: ["Switch থেকে", "Router থেকে", "Battery থেকে"], w: "3560-24PS কেবল দিয়ে বিদ্যুৎ দেয়।" },
        { q: "auto assign কী করে?", o: ["সব ফোনে কল করে", "নতুন ফোনে ফাঁকা নম্বর লাগায়", "পুরোনো ফোন মোছে"], w: "তাই প্রতিটি ফোন হাতে লিখতে হয় না।" }
      ],
      ask: [
        ["Signalling আর media-র তফাত কী?", "Signalling কল শুরু আর শেষ করে, যেমন SCCP বা SIP। Media হলো আওয়াজ নিজে, তা চলে UDP-র উপর RTP-তে।"],
        ["SCCP আর SIP-এর তফাত কী?", "SCCP Cisco-র, নেয় TCP পোর্ট 2000। SIP খোলা মান, নেয় পোর্ট 5060, TLS সহ 5061।"],
        ["G.711 আর G.729 কী?", "দুটি codec। G.711-এর লাগে প্রতি সেকেন্ডে 64 kilobit, আওয়াজ খুব ভালো। G.729-এর লাগে মাত্র 8 kilobit, তবে আওয়াজ একটু কম ভালো।"],
        ["option 150 কী করে?", "এটি Cisco ফোনকে TFTP server-এর এক বা একাধিক ঠিকানা দেয়। সেখান থেকে ফোন তার সেটিং নেয়।"],
        ["Voice VLAN কেন ব্যবহার করি?", "এটি আওয়াজকে computer থেকে আলাদা করে। এতে নিরাপত্তা বাড়ে, আর switch আওয়াজকে আগে পাঠাতে পারে।"],
        ["আওয়াজ TCP নয়, UDP নেয় কেন?", "হারানো টুকরোর জন্য অপেক্ষা করে লাভ নেই। দেরিতে আসা packet কাজে লাগে না, তাই কেউ তা আবার পাঠায় না।"]
      ]
    }
  };
}
