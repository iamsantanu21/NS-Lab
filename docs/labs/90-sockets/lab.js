{
  const F = ["PC0", "PC1", "Switch0", "link", "PC0.ip", "PC1.ip"], O = [416, 576, 660, 108], K = (a, b) => [574, 2 * a - 10, 498, 2 * (b - a) + 20];
  window.LAB = {
    title: "TCP and UDP sockets",
    goal: "Write your own server and your own client: one asks for a price, the other answers. First with TCP, then with UDP.",
    example: "Every chat app and every online game begins with these few lines.",
    need: "Two PCs and one 2960 switch",
    file: "90-sockets.pkt", audio: true, z: .74,
    nodes: { Switch0: { x: 350, y: 106, kind: "switch" }, PC0: { x: 150, y: 190, ip: "192.168.1.1" }, PC1: { x: 550, y: 190, ip: "192.168.1.2" } },
    links: [["PC0", "Switch0"], ["Switch0", "PC1"]],
    idea: [
      { t: "Why do we need this?", say: "Until now you have used finished programs: browser, mail, ping. But somebody wrote these programs. How do two programs on two computers talk to each other? Whoever understands this understands every app on the phone. And it needs only about twenty lines.", w: ["You know: browser, mail", "Somebody wrote them", "Today: you"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 5 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "Telephone and postcard", say: "With a telephone you first dial, and the other person says hello. Then you talk, and you know that they hear you. A postcard you simply throw into the box. It is faster, but nobody tells you whether it arrived. TCP is the telephone. UDP is the postcard.", w: ["TCP: telephone", "UDP: postcard"],
        draw: [{ k: "phone", x: 120, y: 130, s: .9, at: .5 }, { k: "part", x: 380, y: 130, w: 330, h: 76, t: 0, at: 13 }, { k: "go", x: 60, y: 275, x2: 150, y2: 275, icon: "letter", at: 7 }, { k: "part", x: 380, y: 275, w: 330, h: 76, t: 1, at: 15 }] },
      { t: "Socket, address and port", say: "A socket is a plug for programs. The program puts its plug into the network, and data can flow. To find each other you need two things: the IP address says which computer, and the port says which program on this computer. Like a house and a flat number.", w: ["Socket: the plug", "IP address: which house", "Port: which flat"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 1 }, { k: "row", x: 110, y: 200, t: 1, at: 9 }, { k: "row", x: 110, y: 290, t: 2, at: 11 }] },
      { t: "Server and client", say: "One of the two must wait. This is the server. It opens a port and listens, like a shop that opens its door in the morning. The other one comes when it needs something. This is the client. If the shop is closed, the client stands in front of the door for nothing.", w: ["Client: comes and asks", "Server: waits and answers"],
        draw: [{ k: "part", x: 170, y: 200, w: 260, h: 80, t: 0, at: 9 }, { k: "part", x: 480, y: 200, w: 270, h: 80, t: 1, key: true, at: 1 }, { k: "go", x: 170, y: 130, x2: 460, y2: 130, icon: "letter", at: 10 }] },
      { t: "Our plan", say: "PC1 is a small tea shop and knows two prices. PC0 is the guest and asks. We write both programs with TCP. Then we switch the server off and look at the guest. After that we do the same with UDP and compare.", w: ["Server with prices", "Client asks", "Server off: what now?", "The same with UDP"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, no: true, at: 8 }, { k: "row", y: 316, t: 3, at: 11 }] }
    ],
    steps: [
      { t: "Two computers", img: "01-placed", hi: [416, 196, 654, 52], show: F, do: ["PC0: 192.168.1.1, mask 255.255.255.0", "PC1: 192.168.1.2, mask 255.255.255.0"], why: "More is not needed. No router, no DNS, no finished service." },
      { t: "Choose the right template", img: "02-template", hi: [574, 366, 246, 326], show: F, do: ["PC1, Programming, New. Name: Server.", "Template: TCP Server - Python. Create."], why: "Watch out: the templates that begin with Real speak with the real network of your computer. We take those without Real. They stay inside Packet Tracer." },
      { t: "What the template brings", img: "03-ready", hi: K(84, 273), show: F, do: ["Open main.py and look at it."], why: "The template is an echo: it sends back what it receives. We make a shop out of it." },
      { t: "The shop opens", img: "04-server", hi: O, show: F, do: ["Delete everything, write this program, click Run."], cmd: "from tcp import *\nfrom time import *\n\nprice = {\"tea\": \"10\", \"cake\": \"40\"}\nserver = TCPServer()\n\ndef newClient(client):\n    print(\"New client: \" + client.remoteIP())\n\n    def receive(data):\n        print(\"Question: \" + data)\n        client.send(data + \" costs \" + price[data])\n\n    client.onReceive(receive)\n\nserver.onNewClient(newClient)\nprint(\"Listening: \" + str(server.listen(1234)))\n\nwhile True:\n    sleep(3600)", why: "Listening: True means that the door with the number 1234 is open. The last two lines only keep the program awake." },
      { t: "The guest", img: "05-client", hi: K(84, 224), show: F, do: ["PC0, Programming, New. Name: Client. Template: TCP Client - Python.", "Write the program."], cmd: "from tcp import *\nfrom time import *\n\nclient = TCPClient()\n\ndef change(state):\n    print(\"Connection state: \" + str(state))\n\ndef receive(data):\n    print(\"Answer: \" + data)\n\nclient.onConnectionChange(change)\nclient.onReceive(receive)\nprint(\"Calling: \" + str(client.connect(\"192.168.1.2\", 1234)))\nsleep(3)\n\nclient.send(\"tea\")\nsleep(3)\nclient.send(\"cake\")\nsleep(3)\nclient.close()", why: "Read it aloud: call, wait, ask, wait, ask, wait, hang up. Exactly like on the telephone." },
      { t: "The answer comes", img: "06-answers", hi: O, show: F, do: ["Click Run on PC0."], why: "Tea costs 10, cake costs 40. Your two programs have spoken with each other.",
        flow: [["PC0", "PC1", "TCP", "May I speak with you?", "req", ["PC0", "PC1", "SYN"]], ["PC1", "PC0", "TCP", "Yes, go ahead.", "rep", ["PC1", "PC0", "SYN, ACK"]], ["PC0", "PC1", "TCP", "What does tea cost?", "req", ["PC0", "PC1", "tea"]], ["PC1", "PC0", "TCP", "Tea costs 10.", "rep", ["PC1", "PC0", "tea costs 10"]]] },
      { t: "The view of the shop", img: "07-serverlog", hi: O, show: F, do: ["Look at the output on PC1."], why: "The server knows who came, 192.168.1.1, and what they asked. Many web servers write such a list." },
      { t: "The shop is closed", img: "08-noserver", hi: O, show: F, do: ["PC1: Stop. PC0: Run again."], why: "The line Connection state is missing. Nobody picked up the phone, so there was no connection and no answer. With TCP the program can notice this.",
        flow: [["PC0", "PC1", "TCP", "May I speak with you?", "req", ["PC0", "PC1", "SYN"]], ["PC1", "PC0", "TCP", "Nobody is behind this door.", "rep", ["PC1", "PC0", "RST"]]] },
      { t: "Now with a postcard", img: "09-udpnobody", hi: O, show: F, do: ["PC0: New. Name: UdpClient. Template: UDP Socket - Python.", "Write the program and click Run."], cmd: "from udp import *\nfrom time import *\n\nsocket = UDPSocket()\n\ndef receive(ip, port, data):\n    print(\"Answer from \" + ip + \": \" + data)\n\nsocket.onReceive(receive)\nprint(\"Ready: \" + str(socket.begin(5001)))\n\nfor item in [\"tea\", \"cake\"]:\n    socket.send(\"192.168.1.2\", 5000, item)\n    print(\"Sent: \" + item)\n    sleep(3)", why: "Sent: tea, Sent: cake. It looks good, but nobody is listening at all. UDP does not notice. There is no connect line in this program." },
      { t: "The UDP shop", img: "11-udpserver", hi: O, show: F, do: ["PC1: New. Name: UdpServer. Template: UDP Socket - Python.", "Write the program and click Run."], cmd: "from udp import *\nfrom time import *\n\nprice = {\"tea\": \"10\", \"cake\": \"40\"}\nsocket = UDPSocket()\n\ndef receive(ip, port, data):\n    print(\"Question from \" + ip + \": \" + data)\n    socket.send(ip, port, data + \" costs \" + price[data])\n\nsocket.onReceive(receive)\nprint(\"Ready: \" + str(socket.begin(5000)))\n\nwhile True:\n    sleep(3600)", why: "Every postcard carries the sender, ip and port. So the server knows where to send the answer. The questions in the picture come in the next step." },
      { t: "Postcards with an answer", img: "10-udpanswers", hi: O, show: F, do: ["PC0: click Run once more.", "Save the file."], why: "The same answers, but without dialling and without hanging up. Fewer messages, but no guarantee.",
        flow: [["PC0", "PC1", "UDP", "Tea?", "req", ["PC0", "PC1", "tea"]], ["PC1", "PC0", "UDP", "Tea costs 10.", "rep", ["PC1", "PC0", "tea costs 10"]]] }
    ],
    fix: [["Listening: False", "The port is already in use. Perhaps the old program is still running. Click Stop, or take another number."], ["The client calls, but no answer comes", "Is the server running? Do the address and the port agree in both programs?"], ["Nothing happens in Packet Tracer, or a strange error comes", "Did you choose a template with Real? Then the program speaks with your real computer."], ["The server stops at once", "The last two lines are missing. Without the endless loop the program is finished and the door is closed."]],
    quiz: ["A guest asks for coffee. Coffee is not in the price list. What happens, and how do you make it better?", "The program looks for a price that is not there, and this is an error. A good server never trusts what comes from outside. Write: if data in price, send the price, else send the words: we do not have this. This is called checking the input."],
    test: [
      { q: "Which one is the telephone?", o: ["TCP", "UDP", "The switch"], a: 0, w: "First connect, then talk." },
      { q: "What does the port tell?", o: ["Which program on the computer", "Which country", "How fast"], a: 0, w: "The IP address is the house, the port is the flat." },
      { q: "Who must be started first?", o: ["The server", "The client", "It does not matter"], a: 0, w: "A closed shop cannot serve anybody." },
      { q: "UDP says Sent. What do you know then?", o: ["Only that it was sent", "That it arrived", "That it was read"], a: 0, w: "A postcard has no receipt." },
      { q: "For what would you take UDP?", o: ["For a video call", "For a bank transfer", "For a contract by mail"], a: 0, w: "There, late is worse than lost." }
    ],
    ask: [
      ["What exactly is a socket?", "An end point for communication, provided by the operating system. A TCP connection is identified by four values: source address, source port, destination address and destination port."],
      ["Can a server serve many clients on one port?", "Yes. Each connection has a different source address or source port, so each gets its own socket. The listening port remains the same."],
      ["Which well-known services use UDP?", "DNS, DHCP, TFTP, NTP, SNMP, syslog, voice and video with RTP, and also QUIC, on which HTTP/3 is built."],
      ["If UDP has no guarantee, who takes care of it?", "The application. It can number the messages, repeat them after a timeout, or simply live with the loss. TFTP and QUIC do it themselves."],
      ["Which ports may you use for your own programs?", "0 to 1023 are well known and usually need administrator rights. 1024 to 49151 are registered. 49152 to 65535 are free for short use, mostly by clients."],
      ["How do you make our shop secure?", "Check every input, limit length and number of questions, put TLS on top so that nobody can read along, and open the port in the firewall only for those who need it."]
    ],
    hi: {
      title: "TCP और UDP socket", goal: "अपना server और अपना client लिखें: एक दाम पूछता है, दूसरा जवाब देता है। पहले TCP से, फिर UDP से।",
      example: "हर chat app और हर online game इन्हीं कुछ पंक्तियों से शुरू होता है।", need: "दो PC और एक 2960 switch",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "अब तक आपने तैयार program इस्तेमाल किए: browser, mail, ping। पर ये किसी ने लिखे हैं। दो computer पर दो program आपस में बात कैसे करते हैं? जो यह समझ ले, वह phone का हर app समझ लेता है। और इसके लिए बस लगभग बीस पंक्तियाँ चाहिए।", w: ["आप जानते हैं: browser, mail", "किसी ने इन्हें लिखा", "आज: आप"] },
        { t: "टेलीफ़ोन और पोस्टकार्ड", say: "टेलीफ़ोन में आप पहले नंबर मिलाते हैं, और सामने वाला hello कहता है। फिर बात होती है, और आपको पता है कि वह सुन रहा है। पोस्टकार्ड बस डिब्बे में डाल देते हैं। वह जल्दी होता है, पर कोई नहीं बताता कि पहुँचा या नहीं। TCP टेलीफ़ोन है। UDP पोस्टकार्ड है।", w: ["TCP: टेलीफ़ोन", "UDP: पोस्टकार्ड"] },
        { t: "Socket, पता और port", say: "Socket, program के लिए एक plug है। Program अपना plug नेटवर्क में लगाता है और data बहने लगता है। एक-दूसरे को ढूँढ़ने के लिए दो चीज़ें चाहिए: IP पता बताता है कौन-सा computer, और port बताता है उस पर कौन-सा program। जैसे मकान और फ़्लैट का नंबर।", w: ["Socket: plug", "IP पता: कौन-सा मकान", "Port: कौन-सा फ़्लैट"] },
        { t: "Server और client", say: "दोनों में से एक को इंतज़ार करना होता है। वह server है। वह port खोलकर सुनता है, जैसे दुकान सुबह दरवाज़ा खोलती है। दूसरा तब आता है जब उसे कुछ चाहिए। वह client है। दुकान बंद हो, तो client दरवाज़े पर बेकार खड़ा रहता है।", w: ["Client: आकर पूछता है", "Server: रुककर जवाब देता है"] },
        { t: "हमारी योजना", say: "PC1 एक छोटी चाय की दुकान है और दो दाम जानता है। PC0 ग्राहक है और पूछता है। दोनों program हम TCP से लिखते हैं। फिर server बंद करके ग्राहक को देखते हैं। उसके बाद यही UDP से करके मिलाते हैं।", w: ["दाम वाला server", "Client पूछता है", "Server बंद: अब क्या?", "यही UDP से"] }
      ],
      steps: [
        { t: "दो computer", do: ["PC0: 192.168.1.1, mask 255.255.255.0", "PC1: 192.168.1.2, mask 255.255.255.0"], why: "इससे ज़्यादा नहीं चाहिए। न router, न DNS, न कोई तैयार service।" },
        { t: "सही template चुनें", do: ["PC1, Programming, New। Name: Server।", "Template: TCP Server - Python। Create।"], why: "ध्यान दें: Real से शुरू होने वाले template आपके computer के असली नेटवर्क से बात करते हैं। हम बिना Real वाले लेते हैं। वे Packet Tracer के अंदर ही रहते हैं।" },
        { t: "Template में क्या मिलता है", do: ["main.py खोलें और देखें।"], why: "यह template एक गूँज है: जो मिलता है, वही लौटा देता है। हम इसे दुकान बनाते हैं।" },
        { t: "दुकान खुलती है", do: ["सब मिटाएँ, यह program लिखें, Run दबाएँ।"], why: "Listening: True का मतलब है कि 1234 नंबर का दरवाज़ा खुला है। आख़िरी दो पंक्तियाँ बस program को जगाए रखती हैं।" },
        { t: "ग्राहक", do: ["PC0, Programming, New। Name: Client। Template: TCP Client - Python।", "Program लिखें।"], why: "इसे ज़ोर से पढ़ें: नंबर मिलाओ, रुको, पूछो, रुको, पूछो, रुको, फ़ोन रखो। ठीक टेलीफ़ोन जैसा।" },
        { t: "जवाब आता है", do: ["PC0 पर Run दबाएँ।"], why: "चाय 10 की, केक 40 का। आपके दो program ने आपस में बात की।", say: ["क्या आपसे बात हो सकती है?", "हाँ, बोलिए।", "चाय कितने की है?", "चाय 10 की है।"] },
        { t: "दुकान की नज़र से", do: ["PC1 का output देखें।"], why: "Server जानता है कि कौन आया, 192.168.1.1, और उसने क्या पूछा। कई web server ऐसी ही सूची लिखते हैं।" },
        { t: "दुकान बंद है", do: ["PC1: Stop। PC0: फिर Run।"], why: "Connection state वाली पंक्ति नहीं है। किसी ने फ़ोन नहीं उठाया, इसलिए न connection बना, न जवाब आया। TCP में program यह जान सकता है।", say: ["क्या आपसे बात हो सकती है?", "इस दरवाज़े के पीछे कोई नहीं है।"] },
        { t: "अब पोस्टकार्ड से", do: ["PC0: New। Name: UdpClient। Template: UDP Socket - Python।", "Program लिखें और Run दबाएँ।"], why: "Sent: tea, Sent: cake। देखने में ठीक है, पर सुनने वाला कोई है ही नहीं। UDP को पता नहीं चलता। इस program में connect की कोई पंक्ति नहीं है।" },
        { t: "UDP वाली दुकान", do: ["PC1: New। Name: UdpServer। Template: UDP Socket - Python।", "Program लिखें और Run दबाएँ।"], why: "हर पोस्टकार्ड पर भेजने वाले का ip और port होता है। इसलिए server जानता है कि जवाब कहाँ भेजना है। तस्वीर वाले सवाल अगले क़दम में आते हैं।" },
        { t: "पोस्टकार्ड का जवाब", do: ["PC0: एक बार फिर Run दबाएँ।", "फ़ाइल सेव करें।"], why: "वही जवाब, पर न नंबर मिलाना, न फ़ोन रखना। संदेश कम, पर कोई पक्का भरोसा नहीं।", say: ["चाय?", "चाय 10 की है।"] }
      ],
      fix: [["Listening: False", "Port पहले से इस्तेमाल में है। शायद पुराना program चल रहा है। Stop दबाएँ या दूसरा नंबर लें।"], ["Client पुकारता है पर जवाब नहीं आता", "क्या server चल रहा है? क्या दोनों program में पता और port एक ही हैं?"], ["Packet Tracer में कुछ नहीं होता, या अजीब ग़लती आती है", "क्या आपने Real वाला template चुना? तब program आपके असली computer से बात करता है।"], ["Server तुरंत बंद हो जाता है", "आख़िरी दो पंक्तियाँ नहीं हैं। लगातार चलने वाले loop के बिना program ख़त्म और दरवाज़ा बंद।"]],
      quiz: ["ग्राहक कॉफ़ी माँगता है। कॉफ़ी दाम की सूची में नहीं है। क्या होगा, और इसे बेहतर कैसे करेंगे?", "Program ऐसा दाम ढूँढ़ता है जो है ही नहीं, और यह ग़लती है। अच्छा server बाहर से आई चीज़ पर कभी भरोसा नहीं करता। लिखें: अगर data सूची में है, तो दाम भेजो, वरना लिखो: यह हमारे पास नहीं है। इसे input की जाँच कहते हैं।"],
      test: [
        { q: "टेलीफ़ोन कौन-सा है?", o: ["TCP", "UDP", "Switch"], w: "पहले जुड़ो, फिर बात करो।" },
        { q: "Port क्या बताता है?", o: ["Computer पर कौन-सा program", "कौन-सा देश", "कितनी तेज़ी"], w: "IP पता मकान है, port फ़्लैट।" },
        { q: "पहले किसे चलाना चाहिए?", o: ["Server को", "Client को", "फ़र्क़ नहीं पड़ता"], w: "बंद दुकान किसी को कुछ नहीं दे सकती।" },
        { q: "UDP कहता है Sent। तब आप क्या जानते हैं?", o: ["सिर्फ़ यह कि भेजा गया", "कि पहुँच गया", "कि पढ़ लिया गया"], w: "पोस्टकार्ड की रसीद नहीं होती।" },
        { q: "UDP किसके लिए लेंगे?", o: ["Video call के लिए", "बैंक से पैसे भेजने के लिए", "Mail से समझौते के लिए"], w: "वहाँ देर होना, खो जाने से बुरा है।" }
      ],
      ask: [
        ["Socket ठीक-ठीक क्या है?", "बातचीत का एक सिरा, जो operating system देता है। TCP connection चार चीज़ों से पहचाना जाता है: भेजने वाले का पता और port, पाने वाले का पता और port।"],
        ["क्या server एक ही port पर कई client सँभाल सकता है?", "हाँ। हर connection का source पता या source port अलग होता है, इसलिए हर एक को अपना socket मिलता है। सुनने वाला port वही रहता है।"],
        ["कौन-सी जानी-मानी service UDP लेती हैं?", "DNS, DHCP, TFTP, NTP, SNMP, syslog, RTP से आवाज़ और video, और QUIC भी, जिस पर HTTP/3 बना है।"],
        ["UDP में भरोसा नहीं है, तो ध्यान कौन रखता है?", "Application। वह संदेशों को नंबर दे सकता है, timeout पर दोहरा सकता है, या खोना सह सकता है। TFTP और QUIC यह ख़ुद करते हैं।"],
        ["अपने program के लिए कौन-से port लें?", "0 से 1023 जाने-माने हैं और अक्सर administrator अधिकार माँगते हैं। 1024 से 49151 registered हैं। 49152 से 65535 थोड़ी देर के इस्तेमाल के लिए खुले हैं, ज़्यादातर client के लिए।"],
        ["हमारी दुकान को सुरक्षित कैसे बनाएँ?", "हर input जाँचें, सवालों की लंबाई और गिनती सीमित करें, ऊपर TLS लगाएँ ताकि कोई पढ़ न सके, और firewall में port सिर्फ़ ज़रूरत वालों के लिए खोलें।"]
      ]
    },
    bn: {
      title: "TCP আর UDP socket", goal: "নিজের server আর নিজের client লিখুন: একজন দাম জিজ্ঞেস করে, অন্যজন উত্তর দেয়। আগে TCP, তারপর UDP।",
      example: "প্রতিটি chat app আর online game এই কয়েকটি লাইন দিয়েই শুরু হয়।", need: "দুটি PC আর একটি 2960 switch",
      idea: [
        { t: "এটি কেন দরকার?", say: "এতদিন আপনি তৈরি program ব্যবহার করেছেন: browser, mail, ping। কিন্তু কেউ তো এগুলি লিখেছে। দুটি computer-এর দুটি program নিজেদের মধ্যে কথা বলে কীভাবে? যে এটি বোঝে, সে phone-এর সব app বোঝে। আর এর জন্য লাগে মোটামুটি কুড়িটি লাইন।", w: ["আপনি জানেন: browser, mail", "কেউ এগুলি লিখেছে", "আজ: আপনি"] },
        { t: "টেলিফোন আর পোস্টকার্ড", say: "টেলিফোনে আপনি আগে নম্বর ডায়াল করেন, আর অন্যজন hello বলেন। তারপর কথা হয়, আর আপনি জানেন যে তিনি শুনছেন। পোস্টকার্ড শুধু বাক্সে ফেলে দেন। সেটি তাড়াতাড়ি হয়, কিন্তু পৌঁছাল কি না কেউ বলে না। TCP হলো টেলিফোন। UDP হলো পোস্টকার্ড।", w: ["TCP: টেলিফোন", "UDP: পোস্টকার্ড"] },
        { t: "Socket, ঠিকানা আর port", say: "Socket হলো program-এর জন্য একটি plug। Program নিজের plug নেটওয়ার্কে লাগায়, আর data বইতে থাকে। একে অন্যকে খুঁজে পেতে দুটি জিনিস লাগে: IP ঠিকানা বলে কোন computer, আর port বলে সেখানে কোন program। যেমন বাড়ি আর ফ্ল্যাটের নম্বর।", w: ["Socket: plug", "IP ঠিকানা: কোন বাড়ি", "Port: কোন ফ্ল্যাট"] },
        { t: "Server আর client", say: "দুজনের একজনকে অপেক্ষা করতে হয়। সে server। সে port খুলে কান পেতে থাকে, যেমন দোকান সকালে দরজা খোলে। অন্যজন আসে যখন কিছু দরকার। সে client। দোকান বন্ধ থাকলে client দরজায় মিছিমিছি দাঁড়িয়ে থাকে।", w: ["Client: এসে জিজ্ঞেস করে", "Server: থাকে, উত্তর দেয়"] },
        { t: "আমাদের পরিকল্পনা", say: "PC1 একটি ছোট চায়ের দোকান, দুটি দাম জানে। PC0 খদ্দের, সে জিজ্ঞেস করে। দুটি program-ই আমরা TCP দিয়ে লিখি। তারপর server বন্ধ করে খদ্দেরকে দেখি। এরপর একই কাজ UDP দিয়ে করে মেলাই।", w: ["দাম জানা server", "Client জিজ্ঞেস করে", "Server বন্ধ: এবার?", "একই কাজ UDP দিয়ে"] }
      ],
      steps: [
        { t: "দুটি computer", do: ["PC0: 192.168.1.1, mask 255.255.255.0", "PC1: 192.168.1.2, mask 255.255.255.0"], why: "এর বেশি লাগে না। Router নয়, DNS নয়, কোনো তৈরি service নয়।" },
        { t: "ঠিক template বাছুন", do: ["PC1, Programming, New। Name: Server।", "Template: TCP Server - Python। Create।"], why: "খেয়াল রাখুন: Real দিয়ে শুরু হওয়া template আপনার computer-এর আসল নেটওয়ার্কের সঙ্গে কথা বলে। আমরা Real ছাড়াগুলি নিই। এগুলি Packet Tracer-এর ভেতরেই থাকে।" },
        { t: "Template-এ কী আছে", do: ["main.py খুলে দেখুন।"], why: "এই template একটি প্রতিধ্বনি: যা পায়, তা-ই ফেরত পাঠায়। আমরা একে দোকান বানাই।" },
        { t: "দোকান খোলে", do: ["সব মুছুন, এই program লিখুন, Run টিপুন।"], why: "Listening: True মানে 1234 নম্বর দরজাটি খোলা। শেষ দুটি লাইন শুধু program-কে জাগিয়ে রাখে।" },
        { t: "খদ্দের", do: ["PC0, Programming, New। Name: Client। Template: TCP Client - Python।", "Program লিখুন।"], why: "জোরে পড়ুন: ডায়াল করো, থামো, জিজ্ঞেস করো, থামো, জিজ্ঞেস করো, থামো, ফোন রাখো। ঠিক টেলিফোনের মতো।" },
        { t: "উত্তর আসে", do: ["PC0-তে Run টিপুন।"], why: "চায়ের দাম 10, কেকের 40। আপনার দুটি program নিজেদের মধ্যে কথা বলেছে।", say: ["আপনার সঙ্গে কথা বলতে পারি?", "হ্যাঁ, বলুন।", "চায়ের দাম কত?", "চায়ের দাম 10।"] },
        { t: "দোকানের চোখে", do: ["PC1-এর output দেখুন।"], why: "Server জানে কে এসেছিল, 192.168.1.1, আর কী জানতে চেয়েছিল। অনেক web server এমন তালিকা লেখে।" },
        { t: "দোকান বন্ধ", do: ["PC1: Stop। PC0: আবার Run।"], why: "Connection state লাইনটি নেই। কেউ ফোন তোলেনি, তাই connection-ও হয়নি, উত্তরও আসেনি। TCP-তে program এটি টের পেতে পারে।", say: ["আপনার সঙ্গে কথা বলতে পারি?", "এই দরজার পেছনে কেউ নেই।"] },
        { t: "এবার পোস্টকার্ডে", do: ["PC0: New। Name: UdpClient। Template: UDP Socket - Python।", "Program লিখে Run টিপুন।"], why: "Sent: tea, Sent: cake। দেখতে ভালো, কিন্তু শোনার কেউই নেই। UDP তা টের পায় না। এই program-এ connect-এর কোনো লাইন নেই।" },
        { t: "UDP-র দোকান", do: ["PC1: New। Name: UdpServer। Template: UDP Socket - Python।", "Program লিখে Run টিপুন।"], why: "প্রতিটি পোস্টকার্ডে প্রেরকের ip আর port থাকে। তাই server জানে উত্তর কোথায় পাঠাতে হবে। ছবির প্রশ্নগুলি আসে পরের ধাপে।" },
        { t: "পোস্টকার্ডের উত্তর", do: ["PC0: আরেকবার Run টিপুন।", "ফাইল সেভ করুন।"], why: "একই উত্তর, কিন্তু ডায়াল করা নেই, ফোন রাখাও নেই। বার্তা কম, তবে কোনো নিশ্চয়তা নেই।", say: ["চা?", "চায়ের দাম 10।"] }
      ],
      fix: [["Listening: False", "Port আগে থেকেই ব্যস্ত। হয়তো পুরোনো program এখনও চলছে। Stop টিপুন, বা অন্য নম্বর নিন।"], ["Client ডাকে, কিন্তু উত্তর আসে না", "Server চলছে তো? দুটি program-এ ঠিকানা আর port এক?"], ["Packet Tracer-এ কিছু হয় না, বা অদ্ভুত ভুল আসে", "Real লেখা template বেছেছেন? তাহলে program আপনার আসল computer-এর সঙ্গে কথা বলে।"], ["Server সঙ্গে সঙ্গে থেমে যায়", "শেষ দুটি লাইন নেই। একটানা loop না থাকলে program শেষ আর দরজা বন্ধ।"]],
      quiz: ["এক খদ্দের কফি চান। দামের তালিকায় কফি নেই। কী হবে, আর কীভাবে ভালো করবেন?", "Program এমন দাম খোঁজে যা নেই, আর সেটি একটি ভুল। ভালো server বাইরে থেকে আসা কিছু কখনও বিশ্বাস করে না। লিখুন: data তালিকায় থাকলে দাম পাঠাও, নইলে লেখো: এটি আমাদের নেই। একে বলে input যাচাই করা।"],
      test: [
        { q: "টেলিফোন কোনটি?", o: ["TCP", "UDP", "Switch"], w: "আগে জোড়া, তারপর কথা।" },
        { q: "Port কী বলে?", o: ["Computer-এর কোন program", "কোন দেশ", "কত দ্রুত"], w: "IP ঠিকানা হলো বাড়ি, port হলো ফ্ল্যাট।" },
        { q: "আগে কাকে চালাতে হয়?", o: ["Server-কে", "Client-কে", "একই কথা"], w: "বন্ধ দোকান কাউকে কিছু দিতে পারে না।" },
        { q: "UDP বলে Sent। তখন আপনি কী জানেন?", o: ["শুধু যে পাঠানো হয়েছে", "যে পৌঁছেছে", "যে পড়া হয়েছে"], w: "পোস্টকার্ডের রসিদ হয় না।" },
        { q: "UDP কীসের জন্য নেবেন?", o: ["Video call-এর জন্য", "ব্যাংকে টাকা পাঠাতে", "Mail-এ চুক্তির জন্য"], w: "সেখানে দেরি হওয়া হারানোর চেয়ে খারাপ।" }
      ],
      ask: [
        ["Socket ঠিক কী?", "যোগাযোগের একটি প্রান্ত, যা operating system দেয়। একটি TCP connection চেনা যায় চারটি মান দিয়ে: প্রেরকের ঠিকানা আর port, প্রাপকের ঠিকানা আর port।"],
        ["এক port-এ server অনেক client সামলাতে পারে?", "হ্যাঁ। প্রতিটি connection-এর source ঠিকানা বা source port আলাদা, তাই প্রত্যেকে নিজের socket পায়। শোনার port একই থাকে।"],
        ["কোন কোন চেনা service UDP নেয়?", "DNS, DHCP, TFTP, NTP, SNMP, syslog, RTP দিয়ে কণ্ঠ আর video, আর QUIC-ও, যার উপরে HTTP/3 তৈরি।"],
        ["UDP-তে নিশ্চয়তা নেই, তাহলে খেয়াল রাখে কে?", "Application। সে বার্তায় নম্বর দিতে পারে, timeout হলে আবার পাঠাতে পারে, বা হারানোটা মেনে নিতে পারে। TFTP আর QUIC নিজেরাই তা করে।"],
        ["নিজের program-এর জন্য কোন port নেবেন?", "0 থেকে 1023 চেনা port, সাধারণত administrator অধিকার লাগে। 1024 থেকে 49151 registered। 49152 থেকে 65535 অল্প সময়ের ব্যবহারে খোলা, বেশিরভাগ client-এর জন্য।"],
        ["আমাদের দোকান নিরাপদ করবেন কীভাবে?", "প্রতিটি input যাচাই করুন, প্রশ্নের দৈর্ঘ্য আর সংখ্যা সীমিত রাখুন, উপরে TLS দিন যাতে কেউ পড়তে না পারে, আর firewall-এ port শুধু যাদের দরকার তাদের জন্য খুলুন।"]
      ]
    }
  };
}
