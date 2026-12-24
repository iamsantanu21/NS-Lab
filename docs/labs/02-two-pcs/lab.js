// hi = highlight box on the 1366x728 screenshot. show = what is on the drawing. flow = messages that travel.
window.LAB = {
  title: "Two PCs connected directly",
  goal: "Join two computers with one cable and prove they can talk.",
  example: "Think of two houses joined by one road. Each house needs its own address. Once both have one, a letter can go there and a reply can come back.",
  need: "Two PCs and one copper cross-over cable",
  file: "02-two-pcs.pkt", audio: true,
  nodes: { PC0: { x: 130, y: 170, ip: "192.168.1.1", mac: "0005.5E6A.5517" }, PC1: { x: 570, y: 170, ip: "192.168.1.2", mac: "0060.3E39.BEB0" } },
  links: [["PC0", "PC1"]],
  idea: [
    { t: "Why do we need this?", say: "Two friends live in two houses, but there is no road. A letter cannot get across. Computers are the same: with no connection, they cannot share anything.", w: ["House 1", "House 2", "How do I send this?", "No road, no letter"],
      draw: [{ k: "house", x: 130, y: 180, t: 0, at: .2 }, { k: "house", x: 510, y: 180, t: 1, at: .6 }, { k: "say", x: 130, y: 85, t: 2, at: 1.2 }, { k: "go", icon: "letter", x: 225, y: 226, x2: 330, y2: 226, at: 2.6 }, { k: "text", x: 320, y: 345, t: 3, at: 4.4 }] },
    { t: "Think of two houses", say: "One road joins two houses. A letter goes out and a reply comes back. The PCs are the houses, and the cable is the road.", w: ["House 1", "House 2", "A letter goes", "A reply comes back", "House = PC, road = cable"],
      draw: [{ k: "road", x: 215, y: 226, x2: 425, y2: 226, at: 1 }, { k: "house", x: 130, y: 180, t: 0, at: .2 }, { k: "house", x: 510, y: 180, t: 1, at: .6 }, { k: "go", icon: "letter", x: 240, y: 226, x2: 400, y2: 226, at: 2.3 }, { k: "say", x: 320, y: 150, t: 2, at: 2.3, end: 4.2 }, { k: "go", icon: "letter", x: 400, y: 226, x2: 240, y2: 226, at: 4.6 }, { k: "say", x: 320, y: 150, t: 3, at: 4.6 }, { k: "text", x: 320, y: 345, t: 4, at: 6.5 }] },
    { t: "What are we making?", say: "Now the technical part. The houses become two computers and the road becomes one cable. This is the smallest network there is.", w: ["one cable", "Hello!"],
      draw: [{ k: "pc", x: 130, y: 190, t: "PC0", at: 0.2 }, { k: "pc", x: 510, y: 190, t: "PC1", at: 0.7 }, { k: "line", x: 204, y: 190, x2: 436, y2: 190, at: 1.4 }, { k: "text", x: 320, y: 168, t: 0, at: 2.2 }, { k: "say", x: 130, y: 105, t: 1, at: 3 }, { k: "say", x: 510, y: 105, t: 1, at: 4.2 }] },
    { t: "Every house needs an address", say: "The address of a PC is its IP address. Here the first three numbers are the street, so they must match. The last number is the house, so it must be different.", w: ["Street: the same", "House: different"],
      draw: [{ k: "pc", x: 130, y: 190, t: "PC0", at: 0 }, { k: "pc", x: 510, y: 190, t: "PC1", at: 0 }, { k: "line", x: 204, y: 190, x2: 436, y2: 190, at: 0 }, { k: "ip", x: 130, y: 300, net: "192.168.1.", host: "1", at: 1 }, { k: "ip", x: 510, y: 300, net: "192.168.1.", host: "2", at: 2 }, { k: "ip", x: 200, y: 60, net: "192.168.1", host: "", at: 3.4 }, { k: "text", x: 200, y: 92, t: 0, at: 3.4 }, { k: "ip", x: 470, y: 60, net: "", host: ".1  .2", at: 5.2 }, { k: "text", x: 470, y: 92, t: 1, at: 5.2 }] },
    { t: "How the PCs talk", say: "PC0 first asks who has the address. PC1 answers with its MAC address, the number of its network card. Then PC0 sends a ping, and PC1 replies.", w: ["Who has 192.168.1.2?", "I do. Here is my MAC.", "Are you there?", "Yes, I am here."],
      draw: [{ k: "pc", x: 130, y: 190, t: "PC0", at: 0 }, { k: "pc", x: 510, y: 190, t: "PC1", at: 0 }, { k: "line", x: 204, y: 190, x2: 436, y2: 190, at: 0 }, { k: "ip", x: 130, y: 300, net: "192.168.1.", host: "1", at: 0 }, { k: "ip", x: 510, y: 300, net: "192.168.1.", host: "2", at: 0 }, { k: "go", icon: "arp", x: 240, y: 190, x2: 400, y2: 190, at: 1.2 }, { k: "say", x: 130, y: 105, t: 0, at: .8, end: 3.2 }, { k: "go", icon: "arp", x: 400, y: 190, x2: 240, y2: 190, at: 4 }, { k: "say", x: 510, y: 105, t: 1, at: 3.6, end: 6.2 }, { k: "go", icon: "icmp", x: 240, y: 190, x2: 400, y2: 190, at: 7 }, { k: "say", x: 130, y: 105, t: 2, at: 6.6, end: 9 }, { k: "go", icon: "icmp", x: 400, y: 190, x2: 240, y2: 190, at: 9.8 }, { k: "say", x: 510, y: 105, t: 3, at: 9.4 }] },
    { t: "Our plan", say: "Now we will do the same in Packet Tracer, one small step at a time.", w: ["Place two PCs", "Join them with a cable", "Give each PC an address", "Send a ping to test"],
      draw: [{ k: "row", y: 85, t: 0, at: 0.4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
  ],
  steps: [
    { t: "Open End Devices", img: "01-end-devices", hi: [36, 624, 214, 38], show: [], do: ["Look at the bottom-left corner of Packet Tracer.", "Click the End Devices icon (a small computer).", "The PC is the first item in the row beside it."], why: "End devices are the things people use: PCs, laptops, phones and printers." },
    { t: "Place two PCs", img: "02-two-pcs", hi: [420, 304, 462, 78], show: ["PC0", "PC1"], do: ["Click PC, then click an empty space on the white area.", "Click PC again and place the second one to the right."], why: "Packet Tracer names them PC0 and PC1 for you." },
    { t: "Choose the cable", img: "03-cables", hi: [331, 619, 39, 39], show: ["PC0", "PC1"], do: ["Click the orange lightning icon, called Connections.", "Click the dashed black line. This is Copper Cross-Over."], why: "Two devices of the same kind send on the same wires. A cross-over cable swaps the wires, so one side's sending reaches the other side's listening. Many modern devices swap them automatically." },
    { t: "Plug into PC0", img: "04-port-pc0", hi: [451, 399, 140, 23], show: ["PC0", "PC1"], do: ["With the cable selected, click PC0.", "Choose FastEthernet0."], why: "FastEthernet0 is the PC's network socket." },
    { t: "Plug into PC1", img: "05-port-pc1", hi: [851, 399, 140, 23], show: ["PC0", "PC1"], do: ["Click PC1.", "Choose FastEthernet0."], why: "The cable now has a device at both ends." },
    { t: "Check the lights", img: "06-green-lights", hi: [476, 317, 346, 28], show: ["PC0", "PC1", "link"], do: ["Look at the two small triangles on the cable.", "Both should be green."], why: "Green means the cable works. It does not mean the PCs can talk yet, because they still have no addresses." },
    { t: "Open PC0's settings", img: "07-desktop", hi: [428, 98, 106, 144], show: ["PC0", "PC1", "link"], do: ["Click PC0.", "Open the Desktop tab.", "Click IP Configuration."], why: "This is where you give the PC its address." },
    { t: "Give PC0 an address", img: "08-ip-pc0", hi: [420, 199, 646, 50], show: ["PC0", "PC1", "link", "PC0.ip"], do: ["In IPv4 Address, type 192.168.1.1", "Press Tab. The subnet mask fills in as 255.255.255.0", "Close the window."], why: "The mask says which part of the address is the street. Here 192.168.1 is the street and the last number is the house." },
    { t: "Give PC1 an address", img: "09-ip-pc1", hi: [420, 199, 646, 50], show: ["PC0", "PC1", "link", "PC0.ip", "PC1.ip"], do: ["Open PC1, then Desktop, then IP Configuration.", "Type 192.168.1.2 and press Tab.", "Close the window."], why: "Same street, different house. If both PCs had the same address, they would clash. No default gateway is needed, because nothing leaves this street." },
    { t: "Confirm the address", img: "10-ipconfig", hi: [422, 256, 362, 29], show: ["PC0", "PC1", "link", "PC0.ip", "PC1.ip"], do: ["Open PC0, then Desktop, then Command Prompt.", "Type the command below and press Enter."], cmd: "ipconfig", why: "It shows the address the PC is really using, so you can catch typing mistakes." },
    { t: "Send a ping", img: "11-ping-arp", hi: [418, 404, 410, 192], show: ["PC0", "PC1", "link", "PC0.ip", "PC1.ip"], do: ["In the same window, type the command below.", "Wait for four replies."], cmd: "ping 192.168.1.2", why: "Ping asks \"are you there?\" and waits for \"yes\". We sent 4 and got 4 back, with 0% loss. The lab works.",
      flow: [["PC0", "PC1", "ARP", "Who has 192.168.1.2?", "req"], ["PC1", "PC0", "ARP", "I do. Here is my MAC address.", "rep"], ["PC0", "PC1", "ICMP", "Are you there?", "req"], ["PC1", "PC0", "ICMP", "Yes, I am here.", "rep"]] },
    { t: "See what PC0 learned", img: "11-ping-arp", hi: [422, 604, 380, 46], show: ["PC0", "PC1", "link", "PC0.ip", "PC1.ip"], do: ["Type the command below."], cmd: "arp -a", why: "Before the first ping, PC0 had to find PC1's hardware (MAC) address. It asked once and remembered the answer. The IP is the address on the letter; the MAC is the actual door.",
      flow: [["PC0", "PC1", "ARP", "Who has 192.168.1.2?", "req"], ["PC1", "PC0", "ARP", "I do. Here is my MAC address.", "rep"]] },
    { t: "Save your work", img: "06-green-lights", hi: [63, 45, 32, 31], show: ["PC0", "PC1", "link", "PC0.ip", "PC1.ip"], do: ["Close the PC window.", "Click the Save icon, or press Ctrl+S.", "Pick a folder and a clear name."], why: "The .pkt file keeps the devices, cable and addresses. You can also download our finished file and compare." }
  ],
  fix: [["Request timed out", "Check both addresses start with 192.168.1 and end in different numbers."], ["Red triangles", "The wrong cable or port was used. Delete the cable and use Copper Cross-Over between the FastEthernet0 ports."], ["Invalid command", "Type the command in the PC's Command Prompt and check the spelling."]],
  quiz: ["Change PC1 to 192.168.2.2 and ping it from PC0. What happens?", "It fails. 192.168.2 is a different street, and there is no router to connect the two. Change it back to 192.168.1.2."],
  // test = quiz: q question, o options, a index of the right one, w why. ask = interview questions.
  test: [
    { q: "Which cable joins the two PCs in this lab?", o: ["Console", "Copper Cross-Over", "Fiber", "Phone"], a: 1, w: "Two devices of the same kind need their sending and receiving wires swapped." },
    { q: "PC0 is 192.168.1.1 with mask 255.255.255.0. Which address lets PC1 talk to it directly?", o: ["192.168.2.2", "192.168.1.1", "192.168.1.2", "10.0.0.2"], a: 2, w: "It is on the same street (192.168.1) and no other device has it." },
    { q: "What do the green triangles tell you?", o: ["The cable link works", "The IP addresses are right", "Ping will always work", "The internet is on"], a: 0, w: "Green only means the link is up. The addresses still have to be right." },
    { q: "What does ARP find?", o: ["A website's name", "The MAC address for an IP address", "A password", "The fastest cable"], a: 1, w: "PC0 knew PC1's IP address and used ARP to learn its MAC address." },
    { q: "Ping shows: Sent = 4, Received = 4. What is the loss?", o: ["100%", "50%", "4%", "0%"], a: 3, w: "Every message was answered, so nothing was lost." }
  ],
  ask: [
    ["What is the difference between an IP address and a MAC address?", "An IP address is given by the network and can change. It says which network the device is on. A MAC address comes with the network card and is used to deliver data on the local network."],
    ["What happens when you type ping?", "The PC sends an ICMP echo request. The other device answers with an echo reply. If the PC does not know the MAC address yet, it uses ARP first."],
    ["When do you use a cross-over cable?", "Traditionally between two devices of the same kind, such as PC to PC or switch to switch. Many modern ports have Auto-MDIX and work with either cable."],
    ["The link lights are green but ping fails. What do you check?", "Check the IP address and subnet mask on both PCs, that both are in the same network, that the addresses are not the same, and that a firewall is not blocking ping."],
    ["Why does this lab need no default gateway?", "Both PCs are in the same network, so they talk directly. A gateway is only needed to reach another network."]
  ],
  // Hindi. Button names stay in English because Packet Tracer shows them in English.
  hi: {
    title: "दो PC को सीधे जोड़ना",
    goal: "दो कंप्यूटरों को एक केबल से जोड़ें और साबित करें कि वे आपस में बात कर सकते हैं।",
    example: "सोचिए दो घर एक सड़क से जुड़े हैं। हर घर का अपना पता होना चाहिए। पता होने पर चिट्ठी वहाँ जा सकती है और जवाब वापस आ सकता है।",
    need: "दो PC और एक Copper Cross-Over केबल",
    idea: [
      { t: "इसकी ज़रूरत क्यों है?", say: "दो दोस्त दो घरों में रहते हैं, पर बीच में सड़क नहीं है। चिट्ठी पहुँच नहीं सकती। कंप्यूटर भी ऐसे ही हैं: जुड़े बिना वे कुछ साझा नहीं कर सकते।", w: ["घर 1", "घर 2", "इसे कैसे भेजूँ?", "सड़क नहीं, तो चिट्ठी नहीं"] },
      { t: "सोचिए दो घर हैं", say: "एक सड़क दो घरों को जोड़ती है। एक चिट्ठी जाती है और जवाब वापस आता है। PC घर हैं और केबल सड़क है।", w: ["घर 1", "घर 2", "चिट्ठी जाती है", "जवाब वापस आता है", "घर = PC, सड़क = केबल"] },
      { t: "हम क्या बना रहे हैं?", say: "अब तकनीकी हिस्सा। घर अब दो कंप्यूटर हैं और सड़क एक केबल। यह सबसे छोटा नेटवर्क है।", w: ["एक केबल", "नमस्ते!"] },
      { t: "हर घर का पता चाहिए", say: "PC का पता उसका IP पता होता है। यहाँ पहले तीन नंबर गली हैं, इसलिए वे एक जैसे होने चाहिए। आख़िरी नंबर घर है, इसलिए वह अलग होना चाहिए।", w: ["गली: एक जैसी", "घर: अलग"] },
      { t: "PC कैसे बात करते हैं", say: "PC0 पहले पूछता है कि यह पता किसका है। PC1 अपना MAC पता बताता है, जो उसके नेटवर्क कार्ड का नंबर है। फिर PC0 ping भेजता है और PC1 जवाब देता है।", w: ["192.168.1.2 किसका है?", "मेरा। यह मेरा MAC है।", "क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।"] },
      { t: "हमारी योजना", say: "अब हम यही काम Packet Tracer में करेंगे, एक-एक छोटे कदम में।", w: ["दो PC रखें", "उन्हें केबल से जोड़ें", "हर PC को पता दें", "जाँचने के लिए ping भेजें"] }
    ],
    steps: [
      { t: "End Devices खोलें", do: ["Packet Tracer के नीचे बाएँ कोने में देखें।", "End Devices आइकन (छोटा कंप्यूटर) पर क्लिक करें।", "बगल की पंक्ति में सबसे पहला PC है।"], why: "End devices वे चीज़ें हैं जिन्हें लोग इस्तेमाल करते हैं: PC, लैपटॉप, फ़ोन और प्रिंटर।" },
      { t: "दो PC रखें", do: ["PC पर क्लिक करें, फिर सफ़ेद खाली जगह पर क्लिक करें।", "फिर से PC पर क्लिक करें और दूसरा PC दाईं ओर रखें।"], why: "Packet Tracer ख़ुद इनका नाम PC0 और PC1 रख देता है।" },
      { t: "केबल चुनें", do: ["नारंगी बिजली वाले आइकन (Connections) पर क्लिक करें।", "काली टूटी रेखा पर क्लिक करें। यही Copper Cross-Over है।"], why: "एक जैसे दो डिवाइस एक ही तारों पर भेजते हैं। Cross-over केबल तारों को बदल देती है, ताकि एक का भेजा हुआ दूसरे के सुनने वाले तार तक पहुँचे। कई नए डिवाइस यह काम अपने आप कर लेते हैं।" },
      { t: "PC0 में केबल लगाएँ", do: ["केबल चुनी हुई हो, तब PC0 पर क्लिक करें।", "FastEthernet0 चुनें।"], why: "FastEthernet0 PC का नेटवर्क सॉकेट है।" },
      { t: "PC1 में केबल लगाएँ", do: ["PC1 पर क्लिक करें।", "FastEthernet0 चुनें।"], why: "अब केबल के दोनों सिरों पर एक-एक डिवाइस है।" },
      { t: "लाइट देखें", do: ["केबल पर बने दो छोटे त्रिकोण देखें।", "दोनों हरे होने चाहिए।"], why: "हरा मतलब केबल ठीक है। PC अभी बात नहीं कर सकते, क्योंकि उनके पास पता नहीं है।" },
      { t: "PC0 की सेटिंग खोलें", do: ["PC0 पर क्लिक करें।", "Desktop टैब खोलें।", "IP Configuration पर क्लिक करें।"], why: "यहीं पर PC को उसका पता दिया जाता है।" },
      { t: "PC0 को पता दें", do: ["IPv4 Address में 192.168.1.1 लिखें", "Tab दबाएँ। Subnet mask अपने आप 255.255.255.0 भर जाता है", "विंडो बंद करें।"], why: "Mask बताता है कि पते का कौन-सा हिस्सा गली है। यहाँ 192.168.1 गली है और आख़िरी नंबर घर है।" },
      { t: "PC1 को पता दें", do: ["PC1 खोलें, फिर Desktop, फिर IP Configuration।", "192.168.1.2 लिखें और Tab दबाएँ।", "विंडो बंद करें।"], why: "गली वही, घर अलग। दोनों का पता एक जैसा होता तो टकराव होता। Default gateway नहीं चाहिए, क्योंकि कुछ भी इस गली से बाहर नहीं जाता।" },
      { t: "पता जाँचें", do: ["PC0 खोलें, फिर Desktop, फिर Command Prompt।", "नीचे दी गई कमांड लिखें और Enter दबाएँ।"], why: "यह वही पता दिखाती है जो PC सच में इस्तेमाल कर रहा है, इसलिए टाइपिंग की ग़लती पकड़ में आ जाती है।" },
      { t: "Ping भेजें", do: ["उसी विंडो में नीचे दी गई कमांड लिखें।", "चार जवाब आने तक रुकें।"], why: "Ping पूछता है \"क्या आप वहाँ हैं?\" और \"हाँ\" का इंतज़ार करता है। हमने 4 भेजे और 4 वापस मिले, 0% loss। लैब काम कर रही है।", say: ["192.168.1.2 किसके पास है?", "मेरे पास। यह मेरा MAC पता है।", "क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।"] },
      { t: "PC0 ने क्या सीखा", do: ["नीचे दी गई कमांड लिखें।"], why: "पहले ping से पहले PC0 को PC1 का हार्डवेयर (MAC) पता ढूँढना पड़ा। उसने एक बार पूछा और जवाब याद रखा। IP चिट्ठी पर लिखा पता है, MAC असली दरवाज़ा है।", say: ["192.168.1.2 किसके पास है?", "मेरे पास। यह मेरा MAC पता है।"] },
      { t: "काम सेव करें", do: ["PC की विंडो बंद करें।", "Save आइकन पर क्लिक करें या Ctrl+S दबाएँ।", "फ़ोल्डर और साफ़ नाम चुनें।"], why: ".pkt फ़ाइल डिवाइस, केबल और पते सब याद रखती है। आप हमारी पूरी फ़ाइल डाउनलोड करके मिला भी सकते हैं।" }
    ],
    test: [
      { q: "इस लैब में दो PC को कौन-सी केबल जोड़ती है?", o: ["Console", "Copper Cross-Over", "Fiber", "Phone"], w: "एक जैसे दो डिवाइस में भेजने और पाने वाले तार बदलने पड़ते हैं।" },
      { q: "PC0 का पता 192.168.1.1 और mask 255.255.255.0 है। PC1 को कौन-सा पता दें कि वह सीधे बात कर सके?", o: ["192.168.2.2", "192.168.1.1", "192.168.1.2", "10.0.0.2"], w: "यह उसी गली (192.168.1) में है और किसी और के पास नहीं है।" },
      { q: "हरे त्रिकोण क्या बताते हैं?", o: ["केबल का लिंक चालू है", "IP पते सही हैं", "Ping हमेशा चलेगा", "इंटरनेट चालू है"], w: "हरा मतलब सिर्फ़ लिंक चालू है। पते फिर भी सही होने चाहिए।" },
      { q: "ARP क्या ढूँढता है?", o: ["वेबसाइट का नाम", "IP पते का MAC पता", "पासवर्ड", "सबसे तेज़ केबल"], w: "PC0 को PC1 का IP पता मालूम था। ARP से उसने MAC पता जाना।" },
      { q: "Ping दिखाता है: Sent = 4, Received = 4। Loss कितना है?", o: ["100%", "50%", "4%", "0%"], w: "हर संदेश का जवाब आया, इसलिए कुछ नहीं खोया।" }
    ],
    ask: [
      ["IP पते और MAC पते में क्या फ़र्क है?", "IP पता नेटवर्क के हिसाब से दिया जाता है और बदल सकता है। यह बताता है कि डिवाइस किस नेटवर्क में है। MAC पता नेटवर्क कार्ड के साथ आता है और लोकल नेटवर्क में डेटा पहुँचाने के काम आता है।"],
      ["Ping लिखने पर क्या होता है?", "PC एक ICMP echo request भेजता है। दूसरा डिवाइस echo reply से जवाब देता है। MAC पता मालूम न हो तो पहले ARP चलता है।"],
      ["Cross-over केबल कब लगाते हैं?", "आम तौर पर एक जैसे दो डिवाइस के बीच, जैसे PC से PC या switch से switch। कई नए पोर्ट में Auto-MDIX होता है और वे दोनों केबल से चल जाते हैं।"],
      ["लाइट हरी है पर ping नहीं चलता। क्या जाँचेंगे?", "दोनों PC का IP पता और subnet mask देखें, दोनों एक ही नेटवर्क में हों, पते एक जैसे न हों, और firewall ping को रोक न रहा हो।"],
      ["इस लैब में default gateway क्यों नहीं चाहिए?", "दोनों PC एक ही नेटवर्क में हैं, इसलिए सीधे बात करते हैं। Gateway सिर्फ़ दूसरे नेटवर्क तक जाने के लिए चाहिए।"]
    ],
    fix: [["Request timed out", "देखें कि दोनों पते 192.168.1 से शुरू हों और आख़िरी नंबर अलग हो।"], ["लाल त्रिकोण", "ग़लत केबल या पोर्ट लगा है। केबल हटाएँ और FastEthernet0 पोर्ट के बीच Copper Cross-Over लगाएँ।"], ["Invalid command", "कमांड PC के Command Prompt में लिखें और स्पेलिंग जाँचें।"]],
    quiz: ["PC1 का पता 192.168.2.2 करें और PC0 से ping करें। क्या होता है?", "Ping नहीं पहुँचता। 192.168.2 दूसरी गली है और दोनों को जोड़ने वाला कोई राउटर नहीं है। इसे वापस 192.168.1.2 कर दें।"]
  },
  // Bengali
  bn: {
    title: "দুটি PC সরাসরি জোড়া",
    goal: "একটি কেবল দিয়ে দুটি কম্পিউটার জুড়ুন এবং প্রমাণ করুন যে তারা কথা বলতে পারে।",
    example: "ভাবুন, একটি রাস্তা দিয়ে দুটি বাড়ি জোড়া। প্রতিটি বাড়ির নিজের ঠিকানা দরকার। ঠিকানা থাকলে চিঠি সেখানে যেতে পারে আর উত্তর ফিরে আসতে পারে।",
    need: "দুটি PC এবং একটি Copper Cross-Over কেবল",
    idea: [
      { t: "এটি কেন দরকার?", say: "দুই বন্ধু দুটি বাড়িতে থাকে, কিন্তু মাঝে রাস্তা নেই। চিঠি পৌঁছাতে পারে না। কম্পিউটারও তেমনই: জোড়া না থাকলে কিছুই ভাগ করা যায় না।", w: ["বাড়ি ১", "বাড়ি ২", "এটি পাঠাব কীভাবে?", "রাস্তা নেই, চিঠিও নেই"] },
      { t: "ভাবুন দুটি বাড়ি", say: "একটি রাস্তা দুটি বাড়িকে জোড়ে। একটি চিঠি যায় আর উত্তর ফিরে আসে। PC হলো বাড়ি, আর কেবল হলো রাস্তা।", w: ["বাড়ি ১", "বাড়ি ২", "চিঠি যাচ্ছে", "উত্তর ফিরে আসছে", "বাড়ি = PC, রাস্তা = কেবল"] },
      { t: "আমরা কী বানাচ্ছি?", say: "এবার প্রযুক্তির দিক। বাড়িগুলো হলো দুটি কম্পিউটার, আর রাস্তা হলো একটি কেবল। এটি সবচেয়ে ছোট নেটওয়ার্ক।", w: ["একটি কেবল", "হ্যালো!"] },
      { t: "প্রতিটি বাড়ির ঠিকানা দরকার", say: "PC-র ঠিকানা হলো তার IP ঠিকানা। এখানে প্রথম তিনটি সংখ্যা হলো পাড়ার রাস্তা, তাই সেগুলো একই হতে হবে। শেষ সংখ্যাটি বাড়ি, তাই সেটি আলাদা হতে হবে।", w: ["রাস্তা: একই", "বাড়ি: আলাদা"] },
      { t: "PC কীভাবে কথা বলে", say: "PC0 আগে জিজ্ঞেস করে ঠিকানাটি কার। PC1 তার MAC ঠিকানা জানায়, যা তার নেটওয়ার্ক কার্ডের নম্বর। তারপর PC0 ping পাঠায় আর PC1 উত্তর দেয়।", w: ["192.168.1.2 কার?", "আমার। এই আমার MAC।", "আপনি কি আছেন?", "হ্যাঁ, আমি আছি।"] },
      { t: "আমাদের পরিকল্পনা", say: "এবার আমরা একই কাজ Packet Tracer-এ করব, এক এক করে ছোট ধাপে।", w: ["দুটি PC রাখুন", "কেবল দিয়ে জুড়ুন", "প্রতিটি PC-কে ঠিকানা দিন", "পরীক্ষা করতে ping পাঠান"] }
    ],
    steps: [
      { t: "End Devices খুলুন", do: ["Packet Tracer-এর নিচে বাঁ কোণে দেখুন।", "End Devices আইকনে (ছোট কম্পিউটার) ক্লিক করুন।", "পাশের সারিতে প্রথমেই PC আছে।"], why: "End devices হলো মানুষ যা ব্যবহার করে: PC, ল্যাপটপ, ফোন ও প্রিন্টার।" },
      { t: "দুটি PC রাখুন", do: ["PC-তে ক্লিক করে সাদা ফাঁকা জায়গায় ক্লিক করুন।", "আবার PC-তে ক্লিক করে দ্বিতীয়টি ডান দিকে রাখুন।"], why: "Packet Tracer নিজেই এদের নাম দেয় PC0 আর PC1।" },
      { t: "কেবল বাছুন", do: ["কমলা বিদ্যুৎ চিহ্নের আইকনে (Connections) ক্লিক করুন।", "কালো কাটা-কাটা দাগে ক্লিক করুন। এটিই Copper Cross-Over।"], why: "একই ধরনের দুটি ডিভাইস একই তারে পাঠায়। Cross-over কেবল তার অদলবদল করে দেয়, তাই একজনের পাঠানো অন্যজনের শোনার তারে পৌঁছায়। অনেক আধুনিক ডিভাইস এটি নিজেই করে নেয়।" },
      { t: "PC0-তে কেবল লাগান", do: ["কেবল বাছা অবস্থায় PC0-তে ক্লিক করুন।", "FastEthernet0 বাছুন।"], why: "FastEthernet0 হলো PC-র নেটওয়ার্ক সকেট।" },
      { t: "PC1-এ কেবল লাগান", do: ["PC1-এ ক্লিক করুন।", "FastEthernet0 বাছুন।"], why: "এখন কেবলের দুই মাথায় একটি করে ডিভাইস আছে।" },
      { t: "আলো দেখুন", do: ["কেবলের ওপর দুটি ছোট ত্রিভুজ দেখুন।", "দুটিই সবুজ হওয়া উচিত।"], why: "সবুজ মানে কেবল ঠিক আছে। PC দুটি এখনও কথা বলতে পারে না, কারণ তাদের ঠিকানা নেই।" },
      { t: "PC0-র সেটিং খুলুন", do: ["PC0-তে ক্লিক করুন।", "Desktop ট্যাব খুলুন।", "IP Configuration-এ ক্লিক করুন।"], why: "এখানেই PC-কে তার ঠিকানা দেওয়া হয়।" },
      { t: "PC0-কে ঠিকানা দিন", do: ["IPv4 Address-এ 192.168.1.1 লিখুন", "Tab চাপুন। Subnet mask নিজে থেকেই 255.255.255.0 হয়ে যায়", "উইন্ডো বন্ধ করুন।"], why: "Mask বলে দেয় ঠিকানার কোন অংশ রাস্তা। এখানে 192.168.1 হলো রাস্তা, আর শেষ সংখ্যাটি বাড়ি।" },
      { t: "PC1-কে ঠিকানা দিন", do: ["PC1 খুলুন, তারপর Desktop, তারপর IP Configuration।", "192.168.1.2 লিখে Tab চাপুন।", "উইন্ডো বন্ধ করুন।"], why: "একই রাস্তা, আলাদা বাড়ি। দুটির ঠিকানা এক হলে সংঘর্ষ হতো। Default gateway লাগে না, কারণ কিছুই এই রাস্তার বাইরে যায় না।" },
      { t: "ঠিকানা মিলিয়ে নিন", do: ["PC0 খুলুন, তারপর Desktop, তারপর Command Prompt।", "নিচের কমান্ডটি লিখে Enter চাপুন।"], why: "PC আসলে কোন ঠিকানা ব্যবহার করছে তা এটি দেখায়, তাই টাইপের ভুল ধরা পড়ে।" },
      { t: "Ping পাঠান", do: ["একই উইন্ডোতে নিচের কমান্ডটি লিখুন।", "চারটি উত্তর আসা পর্যন্ত অপেক্ষা করুন।"], why: "Ping জিজ্ঞেস করে \"আপনি কি আছেন?\" আর \"হ্যাঁ\"-র অপেক্ষা করে। আমরা ৪টি পাঠিয়ে ৪টিই ফেরত পেয়েছি, 0% loss। ল্যাব কাজ করছে।", say: ["192.168.1.2 কার?", "আমার। এই আমার MAC ঠিকানা।", "আপনি কি আছেন?", "হ্যাঁ, আমি আছি।"] },
      { t: "PC0 কী শিখল দেখুন", do: ["নিচের কমান্ডটি লিখুন।"], why: "প্রথম ping-এর আগে PC0-কে PC1-এর হার্ডওয়্যার (MAC) ঠিকানা খুঁজতে হয়েছে। সে একবার জিজ্ঞেস করে উত্তরটি মনে রেখেছে। IP হলো চিঠির ওপরের ঠিকানা, MAC হলো আসল দরজা।", say: ["192.168.1.2 কার?", "আমার। এই আমার MAC ঠিকানা।"] },
      { t: "কাজ সেভ করুন", do: ["PC-র উইন্ডো বন্ধ করুন।", "Save আইকনে ক্লিক করুন বা Ctrl+S চাপুন।", "একটি ফোল্ডার ও পরিষ্কার নাম দিন।"], why: ".pkt ফাইলে ডিভাইস, কেবল ও ঠিকানা সব থাকে। আমাদের তৈরি ফাইলটি ডাউনলোড করে মিলিয়েও দেখতে পারেন।" }
    ],
    test: [
      { q: "এই ল্যাবে কোন কেবল দুটি PC-কে জোড়ে?", o: ["Console", "Copper Cross-Over", "Fiber", "Phone"], w: "একই ধরনের দুটি ডিভাইসে পাঠানোর ও গ্রহণের তার অদলবদল করতে হয়।" },
      { q: "PC0-র ঠিকানা 192.168.1.1, mask 255.255.255.0। PC1-কে কোন ঠিকানা দিলে সরাসরি কথা বলতে পারবে?", o: ["192.168.2.2", "192.168.1.1", "192.168.1.2", "10.0.0.2"], w: "এটি একই রাস্তায় (192.168.1) এবং অন্য কোনো ডিভাইসের নয়।" },
      { q: "সবুজ ত্রিভুজ কী বোঝায়?", o: ["কেবলের লিঙ্ক চালু", "IP ঠিকানা ঠিক আছে", "Ping সব সময় চলবে", "ইন্টারনেট চালু"], w: "সবুজ মানে শুধু লিঙ্ক চালু। ঠিকানাও ঠিক হতে হবে।" },
      { q: "ARP কী খুঁজে দেয়?", o: ["ওয়েবসাইটের নাম", "IP ঠিকানার MAC ঠিকানা", "পাসওয়ার্ড", "সবচেয়ে দ্রুত কেবল"], w: "PC0 জানত PC1-এর IP ঠিকানা। ARP দিয়ে সে MAC ঠিকানা জেনেছে।" },
      { q: "Ping দেখাচ্ছে: Sent = 4, Received = 4। Loss কত?", o: ["100%", "50%", "4%", "0%"], w: "সব বার্তার উত্তর এসেছে, তাই কিছুই হারায়নি।" }
    ],
    ask: [
      ["IP ঠিকানা আর MAC ঠিকানার পার্থক্য কী?", "IP ঠিকানা নেটওয়ার্ক অনুযায়ী দেওয়া হয় এবং বদলাতে পারে। ডিভাইস কোন নেটওয়ার্কে আছে তা এটি বলে। MAC ঠিকানা নেটওয়ার্ক কার্ডের সঙ্গে আসে এবং লোকাল নেটওয়ার্কে ডেটা পৌঁছাতে লাগে।"],
      ["Ping লিখলে কী হয়?", "PC একটি ICMP echo request পাঠায়। অন্য ডিভাইস echo reply দিয়ে উত্তর দেয়। MAC ঠিকানা জানা না থাকলে আগে ARP চলে।"],
      ["Cross-over কেবল কখন ব্যবহার করবেন?", "সাধারণত একই ধরনের দুটি ডিভাইসের মধ্যে, যেমন PC থেকে PC বা switch থেকে switch। অনেক আধুনিক পোর্টে Auto-MDIX থাকে, তাই যেকোনো কেবলেই চলে।"],
      ["আলো সবুজ, কিন্তু ping চলছে না। কী কী দেখবেন?", "দুটি PC-র IP ঠিকানা ও subnet mask দেখুন, দুটি একই নেটওয়ার্কে কি না, ঠিকানা এক হয়ে গেছে কি না, আর firewall ping আটকাচ্ছে কি না।"],
      ["এই ল্যাবে default gateway লাগে না কেন?", "দুটি PC একই নেটওয়ার্কে, তাই সরাসরি কথা বলে। Gateway লাগে শুধু অন্য নেটওয়ার্কে যেতে।"]
    ],
    fix: [["Request timed out", "দেখুন দুটি ঠিকানাই 192.168.1 দিয়ে শুরু এবং শেষ সংখ্যা আলাদা কি না।"], ["লাল ত্রিভুজ", "ভুল কেবল বা পোর্ট লেগেছে। কেবল মুছে FastEthernet0 পোর্ট দুটির মধ্যে Copper Cross-Over লাগান।"], ["Invalid command", "কমান্ডটি PC-র Command Prompt-এ লিখুন এবং বানান দেখুন।"]],
    quiz: ["PC1-এর ঠিকানা 192.168.2.2 করে PC0 থেকে ping করুন। কী হয়?", "Ping পৌঁছায় না। 192.168.2 অন্য রাস্তা, আর দুটিকে জোড়ার মতো কোনো রাউটার নেই। আবার 192.168.1.2 করে দিন।"]
  }
};
