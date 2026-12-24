{
  const D = ["PC0", "PC1", "PC2", "Laptop0", "Printer0"], FULL = ["Switch0", ...D, "link", ...D.map(x => x + ".ip")];
  window.LAB = {
    title: "Packet analysis in Simulation mode",
    goal: "Open a message and read what is inside it, layer by layer.",
    example: "It is like opening a parcel. Outside is the courier's label, inside is an envelope with an address, and inside that is the letter.",
    need: "The office network from Lab 5 or Lab 6",
    file: "07-packet-analysis.pkt", audio: true, z: .72, ttl: 255,
    nodes: {
      Switch0: { x: 350, y: 104, kind: "switch" },
      PC0: { x: 70, y: 186, ip: "192.168.10.1", mac: "000C.8573.D2E0" }, PC1: { x: 210, y: 186, ip: "192.168.10.2", mac: "00D0.BC1D.70D4" }, PC2: { x: 350, y: 186, ip: "192.168.10.3", mac: "0090.0CA5.7560" },
      Laptop0: { x: 490, y: 186, kind: "laptop", ip: "192.168.10.4", mac: "0001.6425.1A2B" }, Printer0: { x: 630, y: 186, kind: "printer", ip: "192.168.10.5", mac: "0007.EC85.1295" }
    },
    links: D.map(x => [x, "Switch0"]),
    idea: [
      { t: "Why do we need this?", say: "Sometimes a network does not work, and nobody knows why. If we can open the message and look inside, we see where it goes and where it stops. This is how network engineers find problems.", w: ["Why is it not working?", "Let us look inside"],
        draw: [{ k: "line", x: 150, y: 170, x2: 490, y2: 170, at: .2 }, { k: "pc", x: 110, y: 170, t: "PC0", z: .85, at: .2 }, { k: "pc", x: 530, y: 170, t: "PC1", z: .85, at: .4 }, { k: "go", icon: "icmp", x: 170, y: 155, x2: 320, y2: 155, at: 1.2 }, { k: "row", x: 340, y: 170, no: true, at: 3 }, { k: "say", x: 340, y: 100, t: 0, at: 3.6 }, { k: "text", x: 320, y: 320, t: 1, at: 7 }] },
      { t: "Think of a parcel", say: "You write a letter and put it in an envelope. On the envelope you write the full address. The courier puts the envelope in a bag, with a label for the next office only. At each office the bag is changed, but the envelope stays the same.", w: ["Courier bag: next office", "Envelope: full address", "Letter"],
        draw: [{ k: "win", x: 320, y: 210, w: 300, h: 100, t: 2, at: .5 }, { k: "win", x: 320, y: 200, w: 420, h: 200, t: 1, at: 3 }, { k: "win", x: 320, y: 195, w: 560, h: 300, t: 0, at: 6 }, { k: "win", x: 320, y: 215, w: 420, h: 200, t: 1, at: 6 }, { k: "win", x: 320, y: 235, w: 300, h: 100, t: 2, at: 6 }] },
      { t: "Layers in a network", say: "A network message is packed in the same way. The letter is ICMP. The envelope is the IP packet, with the IP addresses. The bag is the Ethernet frame, with the MAC addresses. Each part is called a layer.", w: ["Ethernet frame: MAC addresses", "IP packet: IP addresses", "ICMP: Are you there?"],
        draw: [{ k: "win", x: 320, y: 195, w: 560, h: 300, t: 0, at: 8 }, { k: "win", x: 320, y: 215, w: 420, h: 200, t: 1, at: 5 }, { k: "win", x: 320, y: 235, w: 300, h: 100, t: 2, at: 2.5 }] },
      { t: "The OSI model", say: "Engineers use a map with seven layers. It is called the OSI model. In this lab we need only three. Layer 1 is the cable, layer 2 is the MAC address, and layer 3 is the IP address.", w: ["Application", "Presentation", "Session", "Transport", "Network: IP address", "Data Link: MAC address", "Physical: cable"],
        draw: [0, 1, 2, 3, 4, 5, 6].flatMap(i => [{ k: "text", x: 150, y: 55 + i * 50, t: String(7 - i), at: .3 + i * .3 }, { k: "text", x: 350, y: 55 + i * 50, t: i, at: .3 + i * .3 }]).concat([{ k: "row", x: 540, y: 349, at: 9 }, { k: "row", x: 540, y: 299, at: 11 }, { k: "row", x: 540, y: 249, at: 13 }]) },
      { t: "Who opens which layer?", say: "A switch reads only the bag. It looks at layer 2 and passes the message on. A PC opens everything, up to the letter. So the same message looks different at each device.", w: ["Switch: up to layer 2", "PC: up to layer 3"],
        draw: [{ k: "line", x: 130, y: 150, x2: 510, y2: 150, at: .2 }, { k: "pc", x: 110, y: 150, t: "PC0", z: .8, at: .2 }, { k: "sw", x: 320, y: 150, t: "Switch0", z: .85, at: .4 }, { k: "pc", x: 530, y: 150, t: "PC1", z: .8, at: .6 }, { k: "go", icon: "icmp", x: 160, y: 135, x2: 285, y2: 135, at: 1.5 }, { k: "text", x: 320, y: 230, t: 0, at: 3 }, { k: "go", icon: "icmp", x: 355, y: 135, x2: 480, y2: 135, at: 5 }, { k: "text", x: 500, y: 280, t: 1, at: 7 }] },
      { t: "Our plan", say: "We will stop the clock, open one message at every stop, and read its layers.", w: ["Send one message slowly", "Open it at PC0", "Open it at PC1 and the switch", "Compare it with ARP"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network", img: "09-open", hi: [410, 185, 560, 310], show: FULL, do: ["Open the file from Lab 5 or Lab 6.", "On PC0, open the Command Prompt and type the command below once."], cmd: "ping 192.168.10.2", why: "After this ping, PC0 knows the MAC address of PC1. So we will see only the ping message, without ARP." },
      { t: "Choose what to see", img: "00-filters", hi: [527, 164, 84, 70], show: FULL, do: ["Click Simulation at the bottom right.", "Click Show All/None once, then Edit Filters.", "Tick ARP and ICMP, then close the small window."], why: "A real network has many kinds of message. A filter shows only the ones you want." },
      { t: "Make one message", img: "01-ready", hi: [434, 203, 50, 32], show: FULL, do: ["Click Add Simple PDU, the closed envelope at the top.", "Click PC0, then PC1."], why: "The envelope waits at PC0. The clock is stopped, so we have time to look." },
      { t: "Open it at PC0", img: "02-osi-pc0", hi: [690, 262, 266, 96], show: FULL, do: ["Click the envelope on PC0.", "Look at Out Layers on the right side.", "Click Layer 3, then Layer 2, and read the text below."], why: "Layer 3 has the IP addresses: from 192.168.10.1 to 192.168.10.2. Layer 2 has the MAC addresses. Layers 4 to 7 are grey, because a ping does not use them." },
      { t: "See every field", img: "03-details", hi: [434, 300, 452, 246], show: FULL, do: ["Click the Outbound PDU Details tab.", "Find SRC IP, DST IP and TTL."], why: "This is the message as it really looks. TTL is 255: the message may pass at most 255 routers, and then it is thrown away. So a lost message cannot travel for ever." },
      { t: "Open it at PC1", img: "04-osi-pc1", hi: [412, 264, 544, 94], show: FULL, do: ["Close the window.", "Click the Capture then Forward button two times.", "Click the envelope on PC1."], why: "In Layers is the question, with ICMP type 8. Out Layers is the answer, with ICMP type 0. The two IP addresses have changed places.",
        flow: [["PC0", "Switch0", "ICMP", "Are you there?", "req", ["PC0", "PC1"]], ["Switch0", "PC1", "ICMP", "I read only layer 2.", "req", ["PC0", "PC1"]]] },
      { t: "Open it at the switch", img: "05-osi-switch", hi: [412, 294, 544, 52], show: FULL, do: ["Close the window and click the button once.", "Click the envelope on Switch0."], why: "The switch shows only Layer 1 and Layer 2. The message came in on FastEthernet0/2 and goes out on FastEthernet0/1. The switch never looks at the IP address.",
        flow: [["PC1", "Switch0", "ICMP", "Yes, I am here.", "rep", ["PC1", "PC0"]]] },
      { t: "The message is home", img: "06-done", hi: [1090, 185, 270, 130], show: FULL, do: ["Close the window and click the button once.", "Look at the Event List on the right."], why: "The list is like a diary: which device had the message, and when. You can click a line to open that message again.",
        flow: [["Switch0", "PC0", "ICMP", "Here is the answer.", "rep", ["PC1", "PC0"]]] },
      { t: "Send one to the printer", img: "07-arp-two", hi: [912, 203, 66, 34], show: FULL, do: ["Click Delete under Scenario 0.", "Add a Simple PDU from PC2 to Printer0.", "Now there are two envelopes at PC2."], why: "PC2 has never talked to the printer, so it must ask with ARP first." },
      { t: "Compare it with ARP", img: "08-arp-osi", hi: [690, 280, 266, 78], show: FULL, do: ["Click the green envelope.", "Read Layer 2."], why: "The destination is FFFF.FFFF.FFFF, which means everyone. There is no Layer 3, because ARP travels directly inside the Ethernet frame.",
        flow: [["PC2", "Switch0", "ARP", "Who has 192.168.10.5?", "req", ["PC2", "Printer0"]], ["Switch0", ["PC0", "PC1", "Laptop0", "Printer0"], "ARP", "A question for everyone.", "req", ["PC2", "Printer0"]]] }
    ],
    fix: [["Nothing happens when you click the envelope", "Click exactly on the envelope, not on the PC. You can also click the coloured square in the Event List."], ["The list is full of other messages", "Click Edit Filters and leave only ARP and ICMP ticked."], ["The buffer is full message appears", "Click Reset Simulation to clear the list, then send the message again."]],
    quiz: ["Let the ARP answer come back from Printer0 and open it. What is the destination MAC address now?", "It is the MAC address of PC2, 0090.0CA5.7560. The answer goes to one device only, so it is not FFFF.FFFF.FFFF any more."],
    test: [
      { q: "Which layer has the IP address?", o: ["Layer 1", "Layer 2", "Layer 3"], a: 2, w: "Layer 3, the Network layer, has the source and destination IP address." },
      { q: "Up to which layer does a normal switch read?", o: ["Layer 2", "Layer 3", "Layer 7"], a: 0, w: "It needs only the MAC address, and that is in layer 2." },
      { q: "Which ICMP type is a ping question?", o: ["Type 0", "Type 8", "Type 255"], a: 1, w: "Type 8 is the question (Echo Request) and type 0 is the answer (Echo Reply)." },
      { q: "What is TTL for?", o: ["It stops lost messages from travelling for ever", "It makes the message faster", "It hides the message"], a: 0, w: "Every router takes 1 away from TTL. At 0 the message is thrown away." },
      { q: "What is the data of layer 2 called?", o: ["Packet", "Frame", "Bit"], a: 1, w: "Layer 2 makes frames, layer 3 makes packets and layer 1 sends bits." }
    ],
    ask: [
      ["What are the seven layers of the OSI model?", "From the bottom: Physical, Data Link, Network, Transport, Session, Presentation, Application."],
      ["What is encapsulation?", "Each layer adds its own header around the data from the layer above. The receiver takes the headers off in the opposite order."],
      ["What is the difference between a frame, a packet and a segment?", "A segment is layer 4 data (TCP), a packet is layer 3 data (IP), and a frame is layer 2 data (Ethernet)."],
      ["Which addresses change when a packet passes through a router?", "The source and destination MAC addresses change at every hop. The IP addresses stay the same, unless NAT is used."],
      ["Which tool do you use to look at packets in a real network?", "Wireshark. It captures live packets and shows every field, much like PDU Details in Packet Tracer."]
    ],
    hi: {
      title: "Simulation मोड में packet की जाँच", goal: "एक संदेश खोलें और पढ़ें कि उसके अंदर परत-दर-परत क्या है।",
      example: "यह पार्सल खोलने जैसा है। बाहर कूरियर का लेबल, अंदर पते वाला लिफ़ाफ़ा और उसके अंदर चिट्ठी।", need: "Lab 5 या Lab 6 का दफ़्तर वाला नेटवर्क",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "कभी नेटवर्क काम नहीं करता और किसी को कारण पता नहीं होता। अगर हम संदेश को खोलकर देखें, तो पता चलता है कि वह कहाँ जाता है और कहाँ रुकता है। नेटवर्क इंजीनियर इसी तरह गड़बड़ी ढूँढते हैं।", w: ["यह काम क्यों नहीं कर रहा?", "चलिए अंदर देखते हैं"] },
        { t: "एक पार्सल सोचिए", say: "आप चिट्ठी लिखकर लिफ़ाफ़े में रखते हैं। लिफ़ाफ़े पर पूरा पता लिखते हैं। कूरियर उसे एक थैले में रखता है, जिस पर सिर्फ़ अगले दफ़्तर का लेबल होता है। हर दफ़्तर में थैला बदलता है, पर लिफ़ाफ़ा वही रहता है।", w: ["कूरियर का थैला: अगला दफ़्तर", "लिफ़ाफ़ा: पूरा पता", "चिट्ठी"] },
        { t: "नेटवर्क की परतें", say: "नेटवर्क का संदेश भी इसी तरह पैक होता है। चिट्ठी ICMP है। लिफ़ाफ़ा IP packet है, जिस पर IP पते होते हैं। थैला Ethernet frame है, जिस पर MAC पते होते हैं। हर हिस्से को layer यानी परत कहते हैं।", w: ["Ethernet frame: MAC पते", "IP packet: IP पते", "ICMP: क्या आप वहाँ हैं?"] },
        { t: "OSI model", say: "इंजीनियर सात परतों वाला एक नक़्शा इस्तेमाल करते हैं। इसे OSI model कहते हैं। इस लैब में हमें सिर्फ़ तीन चाहिए। Layer 1 केबल है, layer 2 MAC पता है और layer 3 IP पता है।", w: ["Application", "Presentation", "Session", "Transport", "Network: IP पता", "Data Link: MAC पता", "Physical: केबल"] },
        { t: "कौन कितनी परत खोलता है?", say: "Switch सिर्फ़ थैला पढ़ता है। वह layer 2 देखकर संदेश आगे भेज देता है। PC चिट्ठी तक सब कुछ खोलता है। इसलिए एक ही संदेश हर डिवाइस पर अलग दिखता है।", w: ["Switch: layer 2 तक", "PC: layer 3 तक"] },
        { t: "हमारी योजना", say: "हम घड़ी रोकेंगे, हर पड़ाव पर एक संदेश खोलेंगे और उसकी परतें पढ़ेंगे।", w: ["एक संदेश धीरे-धीरे भेजें", "उसे PC0 पर खोलें", "PC1 और switch पर खोलें", "ARP से तुलना करें"] }
      ],
      steps: [
        { t: "नेटवर्क खोलें", do: ["Lab 5 या Lab 6 की फ़ाइल खोलें।", "PC0 पर Command Prompt खोलें और नीचे दी गई कमांड एक बार लिखें।"], why: "इस ping के बाद PC0 को PC1 का MAC पता मालूम हो जाता है। इसलिए हमें ARP के बिना सिर्फ़ ping का संदेश दिखेगा।" },
        { t: "चुनें कि क्या देखना है", do: ["नीचे दाईं ओर Simulation पर क्लिक करें।", "Show All/None पर एक बार क्लिक करें, फिर Edit Filters पर।", "ARP और ICMP पर निशान लगाएँ, फिर छोटी विंडो बंद करें।"], why: "असली नेटवर्क में कई तरह के संदेश चलते हैं। Filter सिर्फ़ वही दिखाता है जो आप चाहते हैं।" },
        { t: "एक संदेश बनाएँ", do: ["ऊपर बंद लिफ़ाफ़े वाले Add Simple PDU पर क्लिक करें।", "PC0 पर क्लिक करें, फिर PC1 पर।"], why: "लिफ़ाफ़ा PC0 पर रुका है। घड़ी बंद है, इसलिए हमारे पास देखने का समय है।" },
        { t: "इसे PC0 पर खोलें", do: ["PC0 पर रखे लिफ़ाफ़े पर क्लिक करें।", "दाईं ओर Out Layers देखें।", "Layer 3 पर क्लिक करें, फिर Layer 2 पर, और नीचे लिखा हुआ पढ़ें।"], why: "Layer 3 में IP पते हैं: 192.168.10.1 से 192.168.10.2 तक। Layer 2 में MAC पते हैं। Layer 4 से 7 धुँधली हैं, क्योंकि ping उनका इस्तेमाल नहीं करता।" },
        { t: "हर हिस्सा देखें", do: ["Outbound PDU Details टैब पर क्लिक करें।", "SRC IP, DST IP और TTL ढूँढें।"], why: "संदेश असल में ऐसा ही दिखता है। TTL 255 है: संदेश ज़्यादा से ज़्यादा 255 router पार कर सकता है, फिर फेंक दिया जाता है। इसलिए भटका हुआ संदेश हमेशा नहीं घूमता।" },
        { t: "इसे PC1 पर खोलें", do: ["विंडो बंद करें।", "Capture then Forward बटन दो बार दबाएँ।", "PC1 पर रखे लिफ़ाफ़े पर क्लिक करें।"], why: "In Layers में सवाल है, जिसका ICMP type 8 है। Out Layers में जवाब है, जिसका ICMP type 0 है। दोनों IP पतों ने जगह बदल ली है।", say: ["क्या आप वहाँ हैं?", "मैं सिर्फ़ layer 2 पढ़ता हूँ।"] },
        { t: "इसे switch पर खोलें", do: ["विंडो बंद करें और बटन एक बार दबाएँ।", "Switch0 पर रखे लिफ़ाफ़े पर क्लिक करें।"], why: "Switch सिर्फ़ Layer 1 और Layer 2 दिखाता है। संदेश FastEthernet0/2 से आया और FastEthernet0/1 से जाएगा। Switch कभी IP पता नहीं देखता।", say: ["हाँ, मैं यहाँ हूँ।"] },
        { t: "संदेश घर पहुँच गया", do: ["विंडो बंद करें और बटन एक बार दबाएँ।", "दाईं ओर Event List देखें।"], why: "यह सूची डायरी जैसी है: संदेश कब किस डिवाइस के पास था। किसी पंक्ति पर क्लिक करके वह संदेश फिर खोल सकते हैं।", say: ["यह रहा जवाब।"] },
        { t: "प्रिंटर को एक संदेश भेजें", do: ["Scenario 0 के नीचे Delete पर क्लिक करें।", "PC2 से Printer0 के लिए Simple PDU जोड़ें।", "अब PC2 पर दो लिफ़ाफ़े हैं।"], why: "PC2 ने प्रिंटर से कभी बात नहीं की, इसलिए पहले उसे ARP से पूछना पड़ता है।" },
        { t: "ARP से तुलना करें", do: ["हरे लिफ़ाफ़े पर क्लिक करें।", "Layer 2 पढ़ें।"], why: "मंज़िल FFFF.FFFF.FFFF है, जिसका मतलब है सब। इसमें Layer 3 नहीं है, क्योंकि ARP सीधे Ethernet frame के अंदर चलता है।", say: ["192.168.10.5 किसके पास है?", "यह सवाल सबके लिए है।"] }
      ],
      fix: [["लिफ़ाफ़े पर क्लिक करने से कुछ नहीं होता", "ठीक लिफ़ाफ़े पर क्लिक करें, PC पर नहीं। Event List में रंगीन चौकोर पर भी क्लिक कर सकते हैं।"], ["सूची दूसरे संदेशों से भरी है", "Edit Filters पर क्लिक करें और सिर्फ़ ARP और ICMP पर निशान रहने दें।"], ["Buffer full का संदेश आता है", "Reset Simulation पर क्लिक करके सूची साफ़ करें, फिर संदेश दोबारा भेजें।"]],
      quiz: ["Printer0 से ARP का जवाब लौटने दें और उसे खोलें। अब destination MAC पता क्या है?", "वह PC2 का MAC पता है, 0090.0CA5.7560। जवाब एक ही डिवाइस को जाता है, इसलिए अब वह FFFF.FFFF.FFFF नहीं है।"],
      test: [
        { q: "IP पता किस layer में होता है?", o: ["Layer 1", "Layer 2", "Layer 3"], w: "Layer 3 यानी Network layer में भेजने वाले और पाने वाले का IP पता होता है।" },
        { q: "साधारण switch किस layer तक पढ़ता है?", o: ["Layer 2", "Layer 3", "Layer 7"], w: "उसे सिर्फ़ MAC पता चाहिए, और वह layer 2 में है।" },
        { q: "Ping का सवाल कौन-सा ICMP type है?", o: ["Type 0", "Type 8", "Type 255"], w: "Type 8 सवाल है (Echo Request) और type 0 जवाब है (Echo Reply)।" },
        { q: "TTL किसलिए है?", o: ["भटके हुए संदेश को हमेशा घूमने से रोकता है", "संदेश को तेज़ करता है", "संदेश को छिपाता है"], w: "हर router, TTL में से 1 घटाता है। 0 होने पर संदेश फेंक दिया जाता है।" },
        { q: "Layer 2 के डेटा को क्या कहते हैं?", o: ["Packet", "Frame", "Bit"], w: "Layer 2 frame बनाती है, layer 3 packet बनाती है और layer 1 bit भेजती है।" }
      ],
      ask: [
        ["OSI model की सात layer कौन-सी हैं?", "नीचे से: Physical, Data Link, Network, Transport, Session, Presentation, Application।"],
        ["Encapsulation क्या है?", "हर layer ऊपर वाली layer के डेटा के चारों ओर अपना header लगाती है। पाने वाला header उलटे क्रम में हटाता है।"],
        ["Frame, packet और segment में क्या फ़र्क़ है?", "Segment layer 4 का डेटा है (TCP), packet layer 3 का (IP) और frame layer 2 का (Ethernet)।"],
        ["Router से गुज़रने पर packet के कौन-से पते बदलते हैं?", "Source और destination MAC पते हर hop पर बदलते हैं। IP पते वही रहते हैं, जब तक NAT न लगा हो।"],
        ["असली नेटवर्क में packet देखने के लिए कौन-सा टूल है?", "Wireshark। यह चलते हुए packet पकड़ता है और हर हिस्सा दिखाता है, जैसे Packet Tracer में PDU Details।"]
      ]
    },
    bn: {
      title: "Simulation মোডে packet বিশ্লেষণ", goal: "একটি বার্তা খুলে স্তরে স্তরে পড়ুন তার ভেতরে কী আছে।",
      example: "এটি পার্সেল খোলার মতো। বাইরে কুরিয়ারের লেবেল, ভেতরে ঠিকানা লেখা খাম, আর তার ভেতরে চিঠি।", need: "Lab 5 বা Lab 6-এর অফিসের নেটওয়ার্ক",
      idea: [
        { t: "এটি কেন দরকার?", say: "কখনও নেটওয়ার্ক কাজ করে না, আর কেউ জানে না কেন। বার্তাটি খুলে ভেতরে দেখতে পারলে বোঝা যায় সেটি কোথায় যাচ্ছে আর কোথায় থামছে। নেটওয়ার্ক ইঞ্জিনিয়াররা এভাবেই সমস্যা খোঁজেন।", w: ["এটি কাজ করছে না কেন?", "চলুন ভেতরে দেখি"] },
        { t: "একটি পার্সেল ভাবুন", say: "আপনি চিঠি লিখে খামে ভরেন। খামের ওপর পুরো ঠিকানা লেখেন। কুরিয়ার খামটি একটি ব্যাগে রাখে, যার লেবেলে শুধু পরের অফিসের নাম থাকে। প্রতিটি অফিসে ব্যাগ বদলায়, কিন্তু খাম একই থাকে।", w: ["কুরিয়ারের ব্যাগ: পরের অফিস", "খাম: পুরো ঠিকানা", "চিঠি"] },
        { t: "নেটওয়ার্কের স্তর", say: "নেটওয়ার্কের বার্তাও এভাবেই প্যাক হয়। চিঠি হলো ICMP। খাম হলো IP packet, যাতে IP ঠিকানা থাকে। ব্যাগ হলো Ethernet frame, যাতে MAC ঠিকানা থাকে। প্রতিটি অংশকে layer বা স্তর বলে।", w: ["Ethernet frame: MAC ঠিকানা", "IP packet: IP ঠিকানা", "ICMP: আপনি কি আছেন?"] },
        { t: "OSI model", say: "ইঞ্জিনিয়াররা সাত স্তরের একটি নকশা ব্যবহার করেন। একে OSI model বলে। এই ল্যাবে আমাদের শুধু তিনটি লাগবে। Layer 1 হলো কেবল, layer 2 হলো MAC ঠিকানা, আর layer 3 হলো IP ঠিকানা।", w: ["Application", "Presentation", "Session", "Transport", "Network: IP ঠিকানা", "Data Link: MAC ঠিকানা", "Physical: কেবল"] },
        { t: "কে কোন স্তর খোলে?", say: "Switch শুধু ব্যাগটি পড়ে। সে layer 2 দেখে বার্তা এগিয়ে দেয়। PC চিঠি পর্যন্ত সব খোলে। তাই একই বার্তা প্রতিটি ডিভাইসে আলাদা দেখায়।", w: ["Switch: layer 2 পর্যন্ত", "PC: layer 3 পর্যন্ত"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা ঘড়ি থামাব, প্রতিটি জায়গায় একটি বার্তা খুলব, আর তার স্তরগুলো পড়ব।", w: ["একটি বার্তা ধীরে পাঠান", "সেটি PC0-তে খুলুন", "PC1 আর switch-এ খুলুন", "ARP-এর সঙ্গে তুলনা করুন"] }
      ],
      steps: [
        { t: "নেটওয়ার্ক খুলুন", do: ["Lab 5 বা Lab 6-এর ফাইল খুলুন।", "PC0-তে Command Prompt খুলে নিচের কমান্ডটি একবার লিখুন।"], why: "এই ping-এর পর PC0 জেনে যায় PC1-এর MAC ঠিকানা। তাই আমরা ARP ছাড়া শুধু ping-এর বার্তা দেখব।" },
        { t: "কী দেখবেন বাছুন", do: ["নিচে ডান দিকে Simulation-এ ক্লিক করুন।", "Show All/None-এ একবার ক্লিক করুন, তারপর Edit Filters-এ।", "ARP আর ICMP-তে টিক দিন, তারপর ছোট উইন্ডোটি বন্ধ করুন।"], why: "আসল নেটওয়ার্কে নানা রকম বার্তা চলে। Filter শুধু আপনার দরকারি বার্তাগুলো দেখায়।" },
        { t: "একটি বার্তা বানান", do: ["ওপরের বন্ধ খামের আইকন Add Simple PDU-তে ক্লিক করুন।", "PC0-তে ক্লিক করুন, তারপর PC1-এ।"], why: "খামটি PC0-তে অপেক্ষা করছে। ঘড়ি থেমে আছে, তাই দেখার সময় আছে।" },
        { t: "PC0-তে এটি খুলুন", do: ["PC0-র খামে ক্লিক করুন।", "ডান দিকে Out Layers দেখুন।", "Layer 3-তে ক্লিক করুন, তারপর Layer 2-তে, আর নিচের লেখা পড়ুন।"], why: "Layer 3-তে IP ঠিকানা আছে: 192.168.10.1 থেকে 192.168.10.2। Layer 2-তে আছে MAC ঠিকানা। Layer 4 থেকে 7 ধূসর, কারণ ping সেগুলো ব্যবহার করে না।" },
        { t: "প্রতিটি অংশ দেখুন", do: ["Outbound PDU Details ট্যাবে ক্লিক করুন।", "SRC IP, DST IP আর TTL খুঁজুন।"], why: "বার্তা আসলে এমনই দেখতে। TTL হলো 255: বার্তা সবচেয়ে বেশি 255টি router পার হতে পারে, তারপর ফেলে দেওয়া হয়। তাই হারানো বার্তা চিরকাল ঘোরে না।" },
        { t: "PC1-এ এটি খুলুন", do: ["উইন্ডো বন্ধ করুন।", "Capture then Forward বোতামটি দুবার চাপুন।", "PC1-এর খামে ক্লিক করুন।"], why: "In Layers হলো প্রশ্ন, যার ICMP type 8। Out Layers হলো উত্তর, যার ICMP type 0। দুটি IP ঠিকানা জায়গা বদল করেছে।", say: ["আপনি কি আছেন?", "আমি শুধু layer 2 পড়ি।"] },
        { t: "Switch-এ এটি খুলুন", do: ["উইন্ডো বন্ধ করে বোতামটি একবার চাপুন।", "Switch0-র খামে ক্লিক করুন।"], why: "Switch শুধু Layer 1 আর Layer 2 দেখায়। বার্তা এসেছে FastEthernet0/2 দিয়ে, যাবে FastEthernet0/1 দিয়ে। Switch কখনও IP ঠিকানা দেখে না।", say: ["হ্যাঁ, আমি আছি।"] },
        { t: "বার্তা ঘরে ফিরল", do: ["উইন্ডো বন্ধ করে বোতামটি একবার চাপুন।", "ডান দিকে Event List দেখুন।"], why: "তালিকাটি ডায়েরির মতো: কখন কোন ডিভাইসের কাছে বার্তা ছিল। কোনো সারিতে ক্লিক করে সেই বার্তা আবার খোলা যায়।", say: ["এই নিন উত্তর।"] },
        { t: "প্রিন্টারকে একটি বার্তা পাঠান", do: ["Scenario 0-র নিচে Delete-এ ক্লিক করুন।", "PC2 থেকে Printer0-তে একটি Simple PDU যোগ করুন।", "এখন PC2-তে দুটি খাম আছে।"], why: "PC2 কখনও প্রিন্টারের সঙ্গে কথা বলেনি, তাই আগে ARP দিয়ে জিজ্ঞাসা করতে হয়।" },
        { t: "ARP-এর সঙ্গে তুলনা করুন", do: ["সবুজ খামে ক্লিক করুন।", "Layer 2 পড়ুন।"], why: "গন্তব্য হলো FFFF.FFFF.FFFF, যার মানে সবাই। এতে Layer 3 নেই, কারণ ARP সরাসরি Ethernet frame-এর ভেতরে চলে।", say: ["192.168.10.5 কার?", "এই প্রশ্ন সবার জন্য।"] }
      ],
      fix: [["খামে ক্লিক করলে কিছু হয় না", "ঠিক খামের ওপর ক্লিক করুন, PC-র ওপর নয়। Event List-এর রঙিন ঘরেও ক্লিক করতে পারেন।"], ["তালিকা অন্য বার্তায় ভরা", "Edit Filters-এ ক্লিক করে শুধু ARP আর ICMP-তে টিক রাখুন।"], ["Buffer full বার্তা আসে", "Reset Simulation-এ ক্লিক করে তালিকা মুছুন, তারপর বার্তাটি আবার পাঠান।"]],
      quiz: ["Printer0 থেকে ARP-এর উত্তর ফিরতে দিন আর সেটি খুলুন। এখন destination MAC ঠিকানা কী?", "সেটি PC2-র MAC ঠিকানা, 0090.0CA5.7560। উত্তর একটিই ডিভাইসে যায়, তাই এখন আর FFFF.FFFF.FFFF নয়।"],
      test: [
        { q: "IP ঠিকানা কোন layer-এ থাকে?", o: ["Layer 1", "Layer 2", "Layer 3"], w: "Layer 3, মানে Network layer-এ প্রেরক আর প্রাপকের IP ঠিকানা থাকে।" },
        { q: "সাধারণ switch কোন layer পর্যন্ত পড়ে?", o: ["Layer 2", "Layer 3", "Layer 7"], w: "তার শুধু MAC ঠিকানা লাগে, আর সেটি layer 2-তে।" },
        { q: "Ping-এর প্রশ্ন কোন ICMP type?", o: ["Type 0", "Type 8", "Type 255"], w: "Type 8 হলো প্রশ্ন (Echo Request) আর type 0 হলো উত্তর (Echo Reply)।" },
        { q: "TTL কীসের জন্য?", o: ["হারানো বার্তাকে চিরকাল ঘুরতে দেয় না", "বার্তা দ্রুত করে", "বার্তা লুকায়"], w: "প্রতিটি router TTL থেকে 1 কমায়। 0 হলে বার্তা ফেলে দেওয়া হয়।" },
        { q: "Layer 2-র ডেটাকে কী বলে?", o: ["Packet", "Frame", "Bit"], w: "Layer 2 বানায় frame, layer 3 বানায় packet, আর layer 1 পাঠায় bit।" }
      ],
      ask: [
        ["OSI model-এর সাতটি layer কী কী?", "নিচ থেকে: Physical, Data Link, Network, Transport, Session, Presentation, Application।"],
        ["Encapsulation কী?", "প্রতিটি layer ওপরের layer-এর ডেটার চারপাশে নিজের header লাগায়। প্রাপক উল্টো ক্রমে header খোলে।"],
        ["Frame, packet আর segment-এর পার্থক্য কী?", "Segment হলো layer 4-এর ডেটা (TCP), packet হলো layer 3-এর (IP), আর frame হলো layer 2-র (Ethernet)।"],
        ["Router পার হলে packet-এর কোন ঠিকানা বদলায়?", "Source আর destination MAC ঠিকানা প্রতি hop-এ বদলায়। NAT না থাকলে IP ঠিকানা একই থাকে।"],
        ["আসল নেটওয়ার্কে packet দেখতে কোন টুল লাগে?", "Wireshark। এটি চলমান packet ধরে আর প্রতিটি অংশ দেখায়, অনেকটা Packet Tracer-এর PDU Details-এর মতো।"]
      ]
    }
  };
}
