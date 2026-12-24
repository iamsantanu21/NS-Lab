{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", R1 = "00D0.97D7.A501", IR = "192.168.1.1", IS = "192.168.1.5", F = "192.168.1.5:80 > 192.168.2.100";
  window.LAB = {
    title: "NetFlow analysis",
    goal: "See who talks to whom in your network, and which program uses it most.",
    example: "A phone bill shows who called whom, when and how long. It does not show what they said. NetFlow is the phone bill of a network.",
    need: "The finished network of Lab 19. No new device",
    file: "20-netflow.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: "0040.0B04.5585" }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: "00D0.5891.E0C3" }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "The internet in the office is very slow today. Everybody complains. Is it a big download? A video? A virus? The cable is full, but nobody knows who fills it.", w: ["So slow today!", "Who fills the cable?"],
        draw: [{ k: "pc", x: 100, y: 200, t: "PC1", z: .85, at: .2 }, { k: "router", x: 330, y: 200, t: "Router0", at: .4 }, { k: "server", x: 560, y: 190, t: "", at: .6 }, { k: "say", x: 110, y: 100, t: 0, at: 2 }, { k: "go", icon: "box", x: 170, y: 200, x2: 245, y2: 200, z: .7, at: 5 }, { k: "go", icon: "box", x: 170, y: 200, x2: 245, y2: 200, z: .7, at: 6 }, { k: "go", icon: "box", x: 170, y: 200, x2: 245, y2: 200, z: .7, at: 7 }, { k: "say", x: 330, y: 100, t: 1, at: 9 }] },
      { t: "The phone bill", say: "Think of a phone bill. It shows who called whom, at what time, and how long. It does not show what they said. But you see at once who made the longest calls.", w: ["The bill", "Asha > Ravi  2 min", "Asha > Mina  45 min"],
        draw: [{ k: "phone", x: 90, y: 190, t: "", z: 1.1, at: .2 }, { k: "win", x: 370, y: 190, w: 420, h: 220, t: 0, at: 1 }, { k: "text", x: 370, y: 180, t: 1, at: 3.5 }, { k: "text", x: 370, y: 230, t: 2, at: 8 }] },
      { t: "What is a flow?", say: "A flow is one talk between two devices. All packets with the same sender, the same receiver, the same ports and the same protocol belong together. The router does not write down every packet. It writes one line for the whole talk.", w: ["From 192.168.2.100", "To 192.168.1.5", "Port 80, TCP", "= 1 flow, 5 packets"],
        draw: [{ k: "row", x: 150, y: 85, t: 0, at: 4 }, { k: "row", x: 150, y: 162, t: 1, at: 5.5 }, { k: "row", x: 150, y: 239, t: 2, at: 7 }, { k: "text", x: 320, y: 320, t: 3, at: 13 }] },
      { t: "The router and the collector", say: "The router counts the flows. When a talk is over, it sends the line to a server. The server is called the collector. It keeps all lines and draws a picture from them.", w: ["Counts", "Collects and draws"],
        draw: [{ k: "router", x: 110, y: 190, t: "Router0", at: .2 }, { k: "server", x: 540, y: 180, t: "Server0", at: .4 }, { k: "text", x: 110, y: 270, t: 0, at: 1 }, { k: "go", icon: "letter", x: 205, y: 190, x2: 465, y2: 190, at: 4 }, { k: "text", x: 520, y: 320, t: 1, at: 8 }] },
      { t: "SNMP or NetFlow?", say: "In the last lab SNMP told us how the device is. NetFlow tells us who uses the network. A company needs both. SNMP says: the cable is full. NetFlow says: PC1 fills it.", w: ["SNMP: the cable is full", "NetFlow: PC1 fills it"],
        draw: [{ k: "router", x: 320, y: 100, t: "Router0", at: .3 }, { k: "row", x: 170, y: 205, t: 0, at: 6 }, { k: "row", x: 170, y: 280, t: 1, at: 8.5 }] },
      { t: "Our plan", say: "We tell the router to count, switch on the collector, make some traffic from PC1, and then read the bill.", w: ["Router: count the flows", "Server: switch on the collector", "Ping and open a page", "Read the bill"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 19", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 19.", "Choose File, Save As and give it a new name."], why: "All traffic between the two networks goes through Router0. So the router is the best place to count." },
      { t: "Tell the router to count", img: "02-settings", hi: [414, 430, 640, 204], show: FULL, do: ["Open the CLI of the router.", "Type the commands."], cmd: "enable\nconfigure terminal\ninterface gig0/0\nip flow ingress\nip flow egress\nexit\nip flow-export destination 192.168.1.5 9996\nip flow-export version 9\nend\nwrite memory", why: "Ingress means traffic that comes in, egress means traffic that goes out. Then we say where the lines go: to the server, port 9996." },
      { t: "Switch on the collector", img: "03-collector", hi: [986, 168, 88, 24], show: FULL, do: ["Click Server0, Desktop.", "Scroll down and click Netflow Collector.", "Choose On.", "Do not close the window. Only minimize it."], why: "It is empty now. The router has nothing to report yet." },
      { t: "Make traffic: ping", img: "04-ping", hi: [420, 420, 430, 276], show: FULL, do: ["Click PC1, Desktop, Command Prompt.", "Type the command."], cmd: "ping -n 10 192.168.1.5", why: "The option -n 10 sends ten pings. PC1 and the server are in two networks, so every ping goes through the router." },
      { t: "Make traffic: a web page", img: "05-web", hi: [416, 115, 656, 115], show: FULL, do: ["On PC1 open Web Browser.", "Type 192.168.1.5 and click Go."], why: "This is a different talk with another protocol, so the router starts new lines." },
      { t: "Read the list on the router", img: "06-list", hi: [414, 556, 570, 65], show: FULL, do: ["Open the CLI of the router soon after the page.", "Type the command and look at the last lines."], cmd: "show ip cache flow", why: "First line: PC1 talks to the server. Pr 06 means TCP. The ports are written in hexadecimal: 0050 is port 80, a web page. The second line is the answer. Pr 11 with port 007b is UDP 123, the clock from Lab 18." },
      { t: "Look at the picture", img: "07-pie", hi: [430, 157, 556, 325], show: FULL, do: ["Open the window of the server again.", "Click the biggest slice."], why: "Surprise! Half of the talks are not from us. Port 123 is the router asking for the time. Every slice counts talks, not their size. So a big slice can be many small messages.",
        flow: [["Router0", "Switch0", "NETFLOW", "One talk is over. Here is the line for it.", "req", ["Router0", "Server0", F], [R1, S, 255, IR, IS]], ["Switch0", "Server0", "NETFLOW", "The collector adds it to the picture.", "req", ["Router0", "Server0", F], [R1, S, 255, IR, IS]]] },
      { t: "Find the web page", img: "08-slice", hi: [748, 156, 260, 325], show: FULL, do: ["Click the small slices one by one.", "Find the one with port 80."], why: "From 192.168.1.5, port 80, to 192.168.2.100: this is the web page going to PC1. You see who, when and how much. You do not see what was on the page." }
    ],
    fix: [["The picture stays empty", "Wait about 20 seconds after the ping. The router sends a line only when the talk is over. Then check that the collector is On and that the address and port are right."], ["The list on the router shows no web page", "The line stays there only for about 15 seconds after the talk. Load the page again and type the command at once."], ["Cannot configure Identical Destination address", "The router already has this line. You do not need to type it again."]],
    quiz: ["PC0 opens the web page of Server0. Can you see this talk in NetFlow? Try it and say why.", "No. PC0 and Server0 are in the same network. The switch carries the packets, and they never go through the router. So the router cannot count them."],
    test: [
      { q: "What does NetFlow show?", o: ["The text of every message", "Who talks to whom and how much", "The passwords"], a: 1, w: "It is like a phone bill." },
      { q: "What is a flow?", o: ["One cable", "One router", "One talk between two devices"], a: 2, w: "The same sender, receiver, ports and protocol." },
      { q: "What does the collector do?", o: ["It keeps the lines and draws a picture", "It gives IP addresses", "It blocks bad websites"], a: 0, w: "The router counts, the server collects." },
      { q: "In the router's list the port is 0050. Which port is this?", o: ["Port 50", "Port 80", "Port 5"], a: 1, w: "The list uses hexadecimal numbers. 5 times 16 is 80." },
      { q: "Which command counts traffic that comes in?", o: ["ip flow ingress", "ip flow egress", "ip address"], a: 0, w: "Ingress is in, egress is out." }
    ],
    ask: [
      ["Which fields make a flow?", "Seven fields: source IP, destination IP, source port, destination port, protocol, type of service and the interface where the packet came in."],
      ["What is the difference between SNMP and NetFlow?", "SNMP shows the state of a device and how full a port is. NetFlow shows who uses the port and for what."],
      ["What are the parts of a NetFlow system?", "The exporter, a router that counts and sends, the collector that keeps the data, and the analyzer that shows it. Often the last two are one program."],
      ["How does NetFlow help with security?", "It shows unusual talks. For example one PC that contacts thousands of addresses, or sends a lot of data at night."],
      ["What is IPFIX?", "The open standard that grew out of NetFlow version 9. Devices of many companies can use it."]
    ],
    hi: {
      title: "NetFlow विश्लेषण", goal: "देखें कि आपके नेटवर्क में कौन किससे बात करता है, और सबसे ज़्यादा कौन-सा प्रोग्राम चलता है।",
      example: "फ़ोन का बिल दिखाता है कि किसने किसे फ़ोन किया, कब और कितनी देर। यह नहीं दिखाता कि क्या बात हुई। NetFlow नेटवर्क का फ़ोन बिल है।", need: "Lab 19 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "आज दफ़्तर का internet बहुत धीमा है। सब शिकायत कर रहे हैं। कोई बड़ा download है? कोई वीडियो? कोई virus? केबल भरी हुई है, पर किसी को नहीं पता कि उसे कौन भर रहा है।", w: ["आज कितना धीमा है!", "केबल कौन भर रहा है?"] },
        { t: "फ़ोन का बिल", say: "फ़ोन के बिल के बारे में सोचें। वह दिखाता है कि किसने किसे फ़ोन किया, कितने बजे और कितनी देर। यह नहीं दिखाता कि क्या बात हुई। पर तुरंत दिख जाता है कि सबसे लंबी बात किसने की।", w: ["बिल", "Asha > Ravi  2 मिनट", "Asha > Mina  45 मिनट"] },
        { t: "Flow क्या है?", say: "Flow यानी दो डिवाइस के बीच एक बातचीत। एक ही भेजने वाला, एक ही पाने वाला, एक जैसे पोर्ट और एक ही protocol, ऐसे सारे packet एक साथ गिने जाते हैं। Router हर packet नहीं लिखता। वह पूरी बातचीत के लिए एक लाइन लिखता है।", w: ["192.168.2.100 से", "192.168.1.5 को", "पोर्ट 80, TCP", "= 1 flow, 5 packet"] },
        { t: "Router और collector", say: "Router बातचीत गिनता है। बातचीत ख़त्म होने पर वह लाइन server को भेज देता है। इस server को collector कहते हैं। वह सारी लाइनें रखता है और उनसे एक चित्र बनाता है।", w: ["गिनता है", "जमा करता और चित्र बनाता है"] },
        { t: "SNMP या NetFlow?", say: "पिछले lab में SNMP ने बताया कि डिवाइस का हाल कैसा है। NetFlow बताता है कि नेटवर्क कौन इस्तेमाल कर रहा है। कंपनी को दोनों चाहिए। SNMP कहता है: केबल भरी है। NetFlow कहता है: PC1 उसे भर रहा है।", w: ["SNMP: केबल भरी है", "NetFlow: PC1 भर रहा है"] },
        { t: "हमारी योजना", say: "हम router को गिनने को कहेंगे, collector चालू करेंगे, PC1 से कुछ traffic बनाएँगे, और फिर बिल पढ़ेंगे।", w: ["Router: flow गिनो", "Server: collector चालू करें", "Ping करें और पेज खोलें", "बिल पढ़ें"] }
      ],
      steps: [
        { t: "Lab 19 का नेटवर्क खोलें", do: ["Lab 19 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "दोनों नेटवर्क के बीच का सारा traffic Router0 से गुज़रता है। इसलिए गिनने की सबसे अच्छी जगह router है।" },
        { t: "Router को गिनने को कहें", do: ["Router का CLI खोलें।", "कमांड लिखें।"], why: "Ingress यानी अंदर आने वाला traffic, egress यानी बाहर जाने वाला। फिर हम बताते हैं कि लाइनें कहाँ जाएँगी: server पर, पोर्ट 9996।" },
        { t: "Collector चालू करें", do: ["Server0, Desktop पर क्लिक करें।", "नीचे जाएँ और Netflow Collector पर क्लिक करें।", "On चुनें।", "विंडो बंद न करें। सिर्फ़ छोटी करें।"], why: "अभी यह ख़ाली है। Router के पास बताने को कुछ नहीं है।" },
        { t: "Traffic बनाएँ: ping", do: ["PC1, Desktop, Command Prompt पर क्लिक करें।", "कमांड लिखें।"], why: "-n 10 से दस ping जाते हैं। PC1 और server दो अलग नेटवर्क में हैं, इसलिए हर ping router से गुज़रता है।" },
        { t: "Traffic बनाएँ: वेब पेज", do: ["PC1 पर Web Browser खोलें।", "192.168.1.5 लिखें और Go पर क्लिक करें।"], why: "यह दूसरे protocol की अलग बातचीत है, इसलिए router नई लाइनें शुरू करता है।" },
        { t: "Router की सूची पढ़ें", do: ["पेज खुलने के तुरंत बाद router का CLI खोलें।", "कमांड लिखें और आख़िरी लाइनें देखें।"], why: "पहली लाइन: PC1 server से बात कर रहा है। Pr 06 यानी TCP। पोर्ट hexadecimal में लिखे हैं: 0050 यानी पोर्ट 80, वेब पेज। दूसरी लाइन उसका जवाब है। Pr 11 और पोर्ट 007b यानी UDP 123, Lab 18 वाली घड़ी।" },
        { t: "चित्र देखें", do: ["Server की विंडो फिर खोलें।", "सबसे बड़े टुकड़े पर क्लिक करें।"], why: "हैरानी की बात! आधी बातचीत हमारी नहीं है। पोर्ट 123 यानी router समय पूछ रहा है। हर टुकड़ा बातचीत गिनता है, उसका आकार नहीं। इसलिए बड़ा टुकड़ा बहुत-से छोटे संदेश भी हो सकता है।", say: ["एक बातचीत ख़त्म हुई। यह उसकी लाइन है।", "Collector इसे चित्र में जोड़ता है।"] },
        { t: "वेब पेज ढूँढें", do: ["छोटे टुकड़ों पर एक-एक करके क्लिक करें।", "पोर्ट 80 वाला ढूँढें।"], why: "192.168.1.5, पोर्ट 80 से 192.168.2.100 को: यह PC1 को जाता हुआ वेब पेज है। कौन, कब और कितना, यह दिखता है। पेज पर क्या था, यह नहीं दिखता।" }
      ],
      fix: [["चित्र ख़ाली रहता है", "Ping के बाद क़रीब 20 सेकंड रुकें। Router बातचीत ख़त्म होने पर ही लाइन भेजता है। फिर देखें कि collector On है और पता व पोर्ट सही हैं।"], ["Router की सूची में वेब पेज नहीं है", "बातचीत के बाद लाइन वहाँ सिर्फ़ क़रीब 15 सेकंड रहती है। पेज फिर खोलें और तुरंत कमांड लिखें।"], ["Cannot configure Identical Destination address", "Router में यह लाइन पहले से है। दोबारा लिखने की ज़रूरत नहीं।"]],
      quiz: ["PC0 Server0 का वेब पेज खोलता है। क्या यह बातचीत NetFlow में दिखेगी? करके देखें और कारण बताएँ।", "नहीं। PC0 और Server0 एक ही नेटवर्क में हैं। Packet switch से ही पहुँच जाते हैं, router से गुज़रते ही नहीं। इसलिए router उन्हें गिन नहीं सकता।"],
      test: [
        { q: "NetFlow क्या दिखाता है?", o: ["हर संदेश का text", "कौन किससे और कितनी बात करता है", "Password"], w: "यह फ़ोन के बिल जैसा है।" },
        { q: "Flow क्या है?", o: ["एक केबल", "एक router", "दो डिवाइस के बीच एक बातचीत"], w: "एक ही भेजने वाला, पाने वाला, पोर्ट और protocol।" },
        { q: "Collector क्या करता है?", o: ["लाइनें जमा करता है और चित्र बनाता है", "IP पता देता है", "बुरी वेबसाइट रोकता है"], w: "Router गिनता है, server जमा करता है।" },
        { q: "Router की सूची में पोर्ट 0050 लिखा है। यह कौन-सा पोर्ट है?", o: ["पोर्ट 50", "पोर्ट 80", "पोर्ट 5"], w: "सूची में hexadecimal नंबर हैं। 5 गुणा 16 यानी 80।" },
        { q: "अंदर आने वाला traffic कौन-सी कमांड गिनती है?", o: ["ip flow ingress", "ip flow egress", "ip address"], w: "Ingress यानी अंदर, egress यानी बाहर।" }
      ],
      ask: [
        ["Flow किन चीज़ों से बनता है?", "सात चीज़ें: source IP, destination IP, source port, destination port, protocol, type of service और वह interface जिससे packet अंदर आया।"],
        ["SNMP और NetFlow में क्या फ़र्क़ है?", "SNMP डिवाइस का हाल और पोर्ट कितना भरा है, यह बताता है। NetFlow बताता है कि पोर्ट कौन और किस काम के लिए इस्तेमाल कर रहा है।"],
        ["NetFlow system के हिस्से क्या हैं?", "Exporter, यानी router जो गिनता और भेजता है, collector जो data रखता है, और analyzer जो उसे दिखाता है। अक्सर आख़िरी दोनों एक ही प्रोग्राम होते हैं।"],
        ["NetFlow सुरक्षा में कैसे मदद करता है?", "यह अजीब बातचीत दिखा देता है। जैसे एक PC जो हज़ारों पतों से जुड़ रहा हो, या रात में बहुत सारा data भेज रहा हो।"],
        ["IPFIX क्या है?", "NetFlow version 9 से बना खुला standard। कई कंपनियों के डिवाइस इसे इस्तेमाल कर सकते हैं।"]
      ]
    },
    bn: {
      title: "NetFlow বিশ্লেষণ", goal: "দেখুন আপনার নেটওয়ার্কে কে কার সঙ্গে কথা বলে, আর কোন প্রোগ্রাম সবচেয়ে বেশি চলে।",
      example: "ফোনের বিলে দেখা যায় কে কাকে, কখন আর কতক্ষণ ফোন করেছে। কী কথা হয়েছে তা দেখা যায় না। NetFlow হলো নেটওয়ার্কের ফোন বিল।", need: "Lab 19-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "আজ অফিসের internet খুব ধীর। সবাই অভিযোগ করছে। কোনো বড় download? কোনো ভিডিও? কোনো virus? কেবল ভর্তি, কিন্তু কে ভর্তি করছে কেউ জানে না।", w: ["আজ কী ধীর!", "কেবল কে ভর্তি করছে?"] },
        { t: "ফোনের বিল", say: "ফোনের বিলের কথা ভাবুন। তাতে দেখা যায় কে কাকে ফোন করেছে, কটার সময় আর কতক্ষণ। কী কথা হয়েছে তা দেখা যায় না। কিন্তু কে সবচেয়ে বেশি সময় কথা বলেছে, তা সঙ্গে সঙ্গে বোঝা যায়।", w: ["বিল", "Asha > Ravi  2 মিনিট", "Asha > Mina  45 মিনিট"] },
        { t: "Flow কী?", say: "Flow মানে দুটি ডিভাইসের মধ্যে একটি আলাপ। একই প্রেরক, একই প্রাপক, একই পোর্ট আর একই protocol, এমন সব packet একসঙ্গে ধরা হয়। Router প্রতিটি packet লেখে না। পুরো আলাপের জন্য একটি লাইন লেখে।", w: ["192.168.2.100 থেকে", "192.168.1.5-এ", "পোর্ট 80, TCP", "= 1 flow, 5 packet"] },
        { t: "Router আর collector", say: "Router আলাপগুলো গোনে। আলাপ শেষ হলে সে লাইনটি server-এ পাঠায়। এই server-কে বলে collector। সে সব লাইন রাখে আর তা থেকে একটি ছবি আঁকে।", w: ["গোনে", "জমা করে আর ছবি আঁকে"] },
        { t: "SNMP না NetFlow?", say: "আগের lab-এ SNMP বলেছিল ডিভাইস কেমন আছে। NetFlow বলে নেটওয়ার্ক কে ব্যবহার করছে। কোম্পানির দুটোই লাগে। SNMP বলে: কেবল ভর্তি। NetFlow বলে: PC1 তা ভর্তি করছে।", w: ["SNMP: কেবল ভর্তি", "NetFlow: PC1 ভর্তি করছে"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা router-কে গুনতে বলব, collector চালু করব, PC1 থেকে কিছু traffic তৈরি করব, তারপর বিল পড়ব।", w: ["Router: flow গোনো", "Server: collector চালু করুন", "Ping করুন, পেজ খুলুন", "বিল পড়ুন"] }
      ],
      steps: [
        { t: "Lab 19-এর নেটওয়ার্ক খুলুন", do: ["Lab 19-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "দুই নেটওয়ার্কের মধ্যের সব traffic Router0 দিয়ে যায়। তাই গোনার সবচেয়ে ভালো জায়গা router।" },
        { t: "Router-কে গুনতে বলুন", do: ["Router-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "Ingress মানে ভেতরে আসা traffic, egress মানে বাইরে যাওয়া traffic। তারপর বলি লাইনগুলো কোথায় যাবে: server-এ, পোর্ট 9996।" },
        { t: "Collector চালু করুন", do: ["Server0, Desktop-এ ক্লিক করুন।", "নিচে নেমে Netflow Collector-এ ক্লিক করুন।", "On বাছুন।", "উইন্ডো বন্ধ করবেন না। শুধু ছোট করে রাখুন।"], why: "এখন এটি খালি। Router-এর এখনও জানানোর কিছু নেই।" },
        { t: "Traffic তৈরি করুন: ping", do: ["PC1, Desktop, Command Prompt-এ ক্লিক করুন।", "কমান্ডটি লিখুন।"], why: "-n 10 দিলে দশটি ping যায়। PC1 আর server দুটি আলাদা নেটওয়ার্কে, তাই প্রতিটি ping router দিয়ে যায়।" },
        { t: "Traffic তৈরি করুন: ওয়েব পেজ", do: ["PC1-এ Web Browser খুলুন।", "192.168.1.5 লিখে Go-তে ক্লিক করুন।"], why: "এটি অন্য protocol-এর আলাদা আলাপ, তাই router নতুন লাইন শুরু করে।" },
        { t: "Router-এর তালিকা পড়ুন", do: ["পেজ খোলার পরেই router-এর CLI খুলুন।", "কমান্ডটি লিখে শেষ লাইনগুলো দেখুন।"], why: "প্রথম লাইন: PC1 server-এর সঙ্গে কথা বলছে। Pr 06 মানে TCP। পোর্ট hexadecimal-এ লেখা: 0050 মানে পোর্ট 80, ওয়েব পেজ। দ্বিতীয় লাইন তার উত্তর। Pr 11 আর পোর্ট 007b মানে UDP 123, Lab 18-এর ঘড়ি।" },
        { t: "ছবিটি দেখুন", do: ["Server-এর উইন্ডো আবার খুলুন।", "সবচেয়ে বড় টুকরোতে ক্লিক করুন।"], why: "অবাক কাণ্ড! অর্ধেক আলাপ আমাদের নয়। পোর্ট 123 মানে router সময় জিজ্ঞেস করছে। প্রতিটি টুকরো আলাপের সংখ্যা দেখায়, আকার নয়। তাই বড় টুকরো মানে অনেক ছোট বার্তাও হতে পারে।", say: ["একটি আলাপ শেষ। এই তার লাইন।", "Collector এটি ছবিতে যোগ করে।"] },
        { t: "ওয়েব পেজটি খুঁজুন", do: ["ছোট টুকরোগুলোতে একে একে ক্লিক করুন।", "পোর্ট 80 আছে এমনটি খুঁজুন।"], why: "192.168.1.5, পোর্ট 80 থেকে 192.168.2.100-তে: এটি PC1-এ যাওয়া ওয়েব পেজ। কে, কখন আর কতটা, তা দেখা যায়। পেজে কী ছিল তা দেখা যায় না।" }
      ],
      fix: [["ছবি খালি থাকে", "Ping-এর পরে প্রায় 20 সেকেন্ড অপেক্ষা করুন। আলাপ শেষ হলে তবেই router লাইন পাঠায়। তারপর দেখুন collector On আছে কি না আর ঠিকানা ও পোর্ট ঠিক কি না।"], ["Router-এর তালিকায় ওয়েব পেজ নেই", "আলাপের পরে লাইনটি সেখানে মাত্র প্রায় 15 সেকেন্ড থাকে। পেজ আবার খুলে সঙ্গে সঙ্গে কমান্ডটি লিখুন।"], ["Cannot configure Identical Destination address", "Router-এ এই লাইন আগে থেকেই আছে। আবার লেখার দরকার নেই।"]],
      quiz: ["PC0 Server0-র ওয়েব পেজ খোলে। এই আলাপ কি NetFlow-তে দেখা যাবে? করে দেখুন আর কারণ বলুন।", "না। PC0 আর Server0 একই নেটওয়ার্কে। Packet switch দিয়েই পৌঁছে যায়, router দিয়ে যায় না। তাই router সেগুলো গুনতে পারে না।"],
      test: [
        { q: "NetFlow কী দেখায়?", o: ["প্রতিটি বার্তার লেখা", "কে কার সঙ্গে কতটা কথা বলে", "Password"], w: "এটি ফোনের বিলের মতো।" },
        { q: "Flow কী?", o: ["একটি কেবল", "একটি router", "দুটি ডিভাইসের মধ্যে একটি আলাপ"], w: "একই প্রেরক, প্রাপক, পোর্ট আর protocol।" },
        { q: "Collector কী করে?", o: ["লাইন জমা করে আর ছবি আঁকে", "IP ঠিকানা দেয়", "খারাপ ওয়েবসাইট আটকায়"], w: "Router গোনে, server জমা করে।" },
        { q: "Router-এর তালিকায় পোর্ট 0050 লেখা। এটি কোন পোর্ট?", o: ["পোর্ট 50", "পোর্ট 80", "পোর্ট 5"], w: "তালিকায় hexadecimal সংখ্যা থাকে। 5 গুণ 16 মানে 80।" },
        { q: "ভেতরে আসা traffic কোন কমান্ড গোনে?", o: ["ip flow ingress", "ip flow egress", "ip address"], w: "Ingress মানে ভেতরে, egress মানে বাইরে।" }
      ],
      ask: [
        ["কোন কোন তথ্য দিয়ে flow হয়?", "সাতটি: source IP, destination IP, source port, destination port, protocol, type of service আর যে interface দিয়ে packet ঢুকেছে।"],
        ["SNMP আর NetFlow-র পার্থক্য কী?", "SNMP দেখায় ডিভাইস কেমন আছে আর পোর্ট কতটা ভর্তি। NetFlow দেখায় পোর্টটি কে আর কী কাজে ব্যবহার করছে।"],
        ["NetFlow system-এর অংশ কী কী?", "Exporter, মানে যে router গোনে আর পাঠায়, collector যে data রাখে, আর analyzer যে তা দেখায়। অনেক সময় শেষ দুটি একই প্রোগ্রাম।"],
        ["NetFlow নিরাপত্তায় কীভাবে সাহায্য করে?", "এটি অস্বাভাবিক আলাপ দেখিয়ে দেয়। যেমন একটি PC হাজার হাজার ঠিকানায় যোগাযোগ করছে, বা রাতে অনেক data পাঠাচ্ছে।"],
        ["IPFIX কী?", "NetFlow version 9 থেকে তৈরি খোলা standard। অনেক কোম্পানির ডিভাইস এটি ব্যবহার করতে পারে।"]
      ]
    }
  };
}
