{
  const A = ["PC0", "Ctrl", "S1", "R1", "link"], F = [...A, "PC0.ip", "Ctrl.ip", "S1.ip", "R1.ip"], C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], B = (x, y, w, h) => [2 * x, 2 * y, 2 * w, 2 * h];
  window.LAB = {
    title: "Network Controller and REST API",
    goal: "Let one controller find and watch all devices, and then ask it with your own Python program.",
    example: "In a company with 500 switches nobody logs in 500 times. One program asks one controller.",
    need: "A network controller, a 4331 router, a 2960 switch and a PC",
    file: "91-controller.pkt", audio: true, z: .74,
    nodes: { PC0: { x: 130, y: 106, ip: "192.168.1.10" }, Ctrl: { x: 570, y: 106, kind: "server", ip: "192.168.1.5" }, S1: { x: 350, y: 102, kind: "switch", ip: "192.168.1.253" }, R1: { x: 350, y: 174, kind: "router", ip: "192.168.1.254" } },
    links: [["PC0", "S1"], ["S1", "Ctrl"], ["S1", "R1"]],
    idea: [
      { t: "Why do we need this?", say: "Until now you have gone to every device by hand: open the window, log in, type. With two devices this is fine. With two hundred you need a whole week, and on Friday somebody makes a typing mistake. Big networks therefore need one place that knows everything.", w: ["2 devices: by hand", "200 devices: a week", "One place for everything"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 7 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 9 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "The tower at the airport", say: "At an airport every pilot could look out of the window alone. That would end badly. So there is a tower. It sees all planes at the same time, and it knows who has a problem. The network controller is the tower of your network.", w: ["Tower", "Plane", "Plane", "Plane"],
        draw: [{ k: "part", x: 320, y: 100, w: 220, h: 74, t: 0, key: true, at: 5 }, { k: "line", x: 260, y: 140, x2: 130, y2: 225, at: 7 }, { k: "part", x: 120, y: 265, w: 150, h: 70, t: 1, at: 7 }, { k: "line", x: 320, y: 140, x2: 320, y2: 225, at: 7.4 }, { k: "part", x: 320, y: 265, w: 150, h: 70, t: 2, at: 7.4 }, { k: "line", x: 380, y: 140, x2: 510, y2: 225, at: 7.8 }, { k: "part", x: 520, y: 265, w: 150, h: 70, t: 3, at: 7.8 }] },
      { t: "The API: a counter for programs", say: "People look at the controller with a browser. Programs do not need colours and buttons. For them there is a second counter, the API. The program sends a short question, for example: which devices are there? It gets back a tidy list that it can read at once.", w: ["Person: browser", "Program: API", "Controller"],
        draw: [{ k: "part", x: 150, y: 115, w: 230, h: 74, t: 0, at: 1 }, { k: "line", x: 270, y: 125, x2: 420, y2: 180, at: 2 }, { k: "part", x: 150, y: 285, w: 230, h: 74, t: 1, at: 7 }, { k: "line", x: 270, y: 275, x2: 420, y2: 220, at: 8 }, { k: "part", x: 520, y: 200, w: 190, h: 84, t: 2, key: true, at: 1 }] },
      { t: "First the ticket", say: "Not every program may ask. It is like in the cinema. First you go to the cash desk and show who you are. There you get a ticket. With the ticket you go to the door, and they let you in. Without a ticket the answer is only a number: 403, forbidden.", w: ["Name and password", "Ticket", "Ask with the ticket", "Without: 403"],
        draw: [{ k: "row", y: 85, t: 0, at: 4 }, { k: "row", y: 162, t: 1, at: 7 }, { k: "row", y: 239, t: 2, at: 9 }, { k: "row", y: 316, t: 3, no: true, at: 12 }] },
      { t: "Our plan", say: "We prepare router and switch so that the controller may log in. The controller finds both and shows how they feel. At the end fourteen lines of Python fetch the same list, without any browser.", w: ["Prepare the devices", "Controller finds them", "Look at the health", "Ask with Python"],
        draw: [{ k: "row", y: 85, t: 0, at: .5 }, { k: "row", y: 162, t: 1, at: 4 }, { k: "row", y: 239, t: 2, at: 5.5 }, { k: "row", y: 316, t: 3, at: 7.5 }] }
    ],
    steps: [
      { t: "The network", img: "01-placed", hi: [40, 176, 346, 366], show: A, do: ["End Devices: Network Controller and PC. Router 4331, switch 2960.", "Everything to the switch. PC0: 192.168.1.10"], why: "Really take the 4331. Step 10 shows why. In some pictures you still see our first router." },
      { t: "The router opens the door", img: "02-router", hi: C(81, 249), show: F, do: ["Router, CLI."], cmd: "enable\nconfigure terminal\nhostname R1\nno ip domain-lookup\ninterface g0/0/0\nip address 192.168.1.254 255.255.255.0\nno shutdown\nexit\nenable secret class123\nusername admin privilege 15 secret admin123\nip domain-name lab.local\ncrypto key generate rsa general-keys modulus 1024\nip ssh version 2\nline vty 0 4\nlogin local\ntransport input ssh\nend\nwrite", why: "The controller logs in over SSH, exactly like you in Lab 9. It needs a name, a password and the enable password." },
      { t: "The switch too", img: "03-switch", hi: C(67, 249), show: F, do: ["Switch, CLI. The same, only with an address for VLAN 1."], cmd: "enable\nconfigure terminal\nhostname S1\nno ip domain-lookup\ninterface vlan 1\nip address 192.168.1.253 255.255.255.0\nno shutdown\nexit\nip default-gateway 192.168.1.254\nenable secret class123\nusername admin privilege 15 secret admin123\nip domain-name lab.local\ncrypto key generate rsa general-keys modulus 1024\nip ssh version 2\nline vty 0 4\nlogin local\ntransport input ssh\nend\nwrite", why: "Everywhere the same name and password. In a company a central AAA server does this, as in Lab 66." },
      { t: "An address for the controller", img: "04-ip", hi: [572, 210, 498, 104], show: F, do: ["Controller, Config, GigabitEthernet0: 192.168.1.5, mask 255.255.255.0"], why: "Everybody will ask this address, people and programs." },
      { t: "The first account", img: "05-setup", hi: B(280, 75, 185, 205), show: F, do: ["PC0, Web Browser: 192.168.1.5", "User name netadmin, password cisco123, SETUP. Then log in."], why: "Take care: this account belongs to the controller. The account admin belongs to the devices. Two different doors." },
      { t: "Still empty", img: "06-dashboard", hi: B(219, 110, 297, 112), show: F, do: ["Look at the dashboard."], why: "0 percent. The tower is built, but it does not know a single plane yet." },
      { t: "The key ring", img: "07-credential", hi: B(298, 124, 150, 162), show: F, do: ["Menu, Provisioning, CREDENTIALS, + CREDENTIAL.", "admin, admin123, enable password class123, description office."], why: "Now the controller has the key with which it may enter router and switch." },
      { t: "Search", img: "08-discovery", hi: B(257, 85, 223, 250), show: F, do: ["DISCOVERY, + DISCOVERY.", "Type CDP, name Office, IP address 192.168.1.253, choose the credential. ADD."], why: "We give only the address of the switch. CDP from Lab 29 tells the names of the neighbours. So the controller finds the router by itself.",
        flow: [["Ctrl", "S1", "SSH", "I am the controller. Who are your neighbours?", "req", ["Ctrl", "S1", "show cdp neighbors"]], ["S1", "Ctrl", "SSH", "R1 is behind my port.", "rep", ["S1", "Ctrl", "R1, 192.168.1.254"]], ["Ctrl", "R1", "SSH", "Good day, R1!", "req", ["Ctrl", "R1", "admin"]]] },
      { t: "Found", img: "09-complete", hi: B(220, 134, 305, 98), show: F, do: ["Wait until the green tick comes."], why: "Complete means: the search is over. It does not yet mean that everything is good. Look at the list of devices too." },
      { t: "A nasty surprise", img: "10-unsupported", hi: B(220, 134, 306, 112), show: F, do: ["NETWORK DEVICE, move the list to the right: Collection Status."], why: "Our first router was a 2911, and the controller says Unsupported. It knows only certain models. So we took a 4331. This is also an important question in real life before you buy a controller." },
      { t: "Both are there", img: "11-devices", hi: B(220, 134, 306, 112), show: F, do: ["4331 with the same settings, the search once more."], why: "S1 and R1, with address and running time. If a device is unreachable: send one ping from it to 192.168.1.5, then the gear, Update." },
      { t: "How do they feel?", img: "12-health", hi: B(220, 134, 296, 206), show: F, do: ["Menu, Assurance."], why: "Router 100 percent, switches 100 percent. One look in the morning is enough, instead of two hundred logins." },
      { t: "The map draws itself", img: "13-topology", hi: B(220, 134, 296, 206), show: F, do: ["TOPOLOGY"], why: "Do you remember drawing the network by hand? The controller asks the devices, so the map is always up to date." },
      { t: "The menu for programs", img: "14-apidocs", hi: B(219, 110, 113, 220), show: F, do: ["Menu, API Docs."], why: "Here is every question that a program may ask. We need two: addTicket and getNetworkDevices." },
      { t: "Fourteen lines of Python", img: "15-program", hi: [574, 158, 500, 268], show: F, do: ["PC0, Programming, New. Name: Inventory. Template: Empty - Python.", "Write the program."], cmd: "import json\nimport requests\n\nbase = \"http://192.168.1.5/api/v1\"\nlogin = {\"username\": \"netadmin\", \"password\": \"cisco123\"}\nkind = {\"content-type\": \"application/json\"}\n\nr = requests.get(base + \"/network-device\")\nprint(\"Without ticket: \" + str(r.status_code))\n\nr = requests.post(base + \"/ticket\", data=json.dumps(login), headers=kind)\nprint(\"Ticket: \" + str(r.status_code))\nticket = r.json()[\"response\"][\"serviceTicket\"]\n\nr = requests.get(base + \"/network-device\", headers={\"X-Auth-Token\": ticket})\nprint(\"With ticket: \" + str(r.status_code))\nfor d in r.json()[\"response\"]:\n    print(d[\"hostname\"] + \"  \" + d[\"type\"] + \"  \" + d[\"managementIpAddress\"])", why: "GET means: give me. POST means: here is something for you, namely name and password. We try it first without a ticket, on purpose." },
      { t: "The program gets the list", img: "17-noticket", hi: [416, 576, 660, 108], show: F, do: ["Click Run.", "Save the file."], why: "403: forbidden. 201: here is your ticket. 200: everything good, here is the list. The same three numbers you will find everywhere on the internet.",
        flow: [["PC0", "Ctrl", "HTTP", "Which devices are there?", "req", ["PC0", "Ctrl", "GET /network-device"]], ["Ctrl", "PC0", "HTTP", "403. Where is your ticket?", "rep", ["Ctrl", "PC0", "403"]], ["PC0", "Ctrl", "HTTP", "Here are my name and password.", "req", ["PC0", "Ctrl", "POST /ticket"]], ["Ctrl", "PC0", "HTTP", "201. Your ticket.", "rep", ["Ctrl", "PC0", "201"]], ["PC0", "Ctrl", "HTTP", "Which devices? With ticket.", "req", ["PC0", "Ctrl", "GET /network-device"]], ["Ctrl", "PC0", "HTTP", "200. S1 and R1.", "rep", ["Ctrl", "PC0", "200, JSON"]]] }
    ],
    fix: [["The controller says Unsupported", "It does not know the model. In Packet Tracer the 4331 works, the 2911 does not."], ["The controller says Unreachable", "Can it ping the device? After changing a router it may still remember the old hardware address. One ping from the new router helps, then Update."], ["Only the switch is found, not the router", "CDP must be running on both, and the credential must also fit the router."], ["The program ends with a KeyError", "Then no ticket came. Print r.status_code and compare name and password. They are those of the controller, not those of the switch."]],
    quiz: ["How many logins do you save if you want to know every morning whether 200 devices are running?", "Without a controller there are 200 logins. With a controller it is one look or one program. And the program can run by itself every morning and send a mail only if something is not good."],
    test: [
      { q: "What does a controller do?", o: ["It sees and manages all devices from one place", "It makes the cable faster", "It replaces the switch"], a: 0, w: "It is the tower of the network." },
      { q: "What is an API?", o: ["A counter for programs", "A cable", "A virus"], a: 0, w: "Programs ask, and get data back." },
      { q: "What does the number 403 mean?", o: ["Forbidden", "All good", "Not found"], a: 0, w: "Not found would be 404." },
      { q: "Why was the 2911 not managed?", o: ["The controller does not support this model", "It was switched off", "The password was wrong"], a: 0, w: "Always check the list of supported devices." },
      { q: "What do you do with GET?", o: ["You read something", "You delete something", "You create something"], a: 0, w: "Creating is POST, deleting is DELETE." }
    ],
    ask: [
      ["What does SDN mean?", "Software-defined networking. The brain, the control plane, is separated from the devices and moves to a controller. The devices mostly only forward, that is the data plane."],
      ["What are northbound and southbound?", "Northbound is the interface upwards, from the controller to programs, usually REST. Southbound is downwards to the devices, for example with SSH, NETCONF, RESTCONF or OpenFlow."],
      ["What is JSON?", "A simple text format made of names and values, with braces for objects and square brackets for lists. People can read it, and almost every language understands it."],
      ["Which HTTP methods belong to CRUD?", "Create is POST, Read is GET, Update is PUT or PATCH, Delete is DELETE."],
      ["What is the danger of a controller?", "Whoever has the controller has the whole network. So: HTTPS, two factors, few accounts with limited rights, an own management network, logs and a second controller in case of failure."],
      ["Our program sends the password over HTTP. What would you change?", "HTTPS in any case, so that nobody can read along. And the password does not belong in the program, but in a secret store or an environment variable."]
    ],
    hi: {
      title: "Network Controller और REST API", goal: "एक controller से सारे डिवाइस खोजें और देखें, फिर अपने Python program से उससे पूछें।",
      example: "500 switch वाली कंपनी में कोई 500 बार login नहीं करता। एक program एक controller से पूछता है।", need: "एक network controller, एक 4331 router, एक 2960 switch और एक PC",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "अब तक आप हर डिवाइस पर हाथ से गए: window खोली, login किया, लिखा। दो डिवाइस में यह ठीक है। दो सौ में पूरा हफ़्ता लगेगा, और शुक्रवार को कोई लिखने में ग़लती कर देगा। इसलिए बड़े नेटवर्क को एक ऐसी जगह चाहिए जो सब जानती हो।", w: ["2 डिवाइस: हाथ से", "200 डिवाइस: एक हफ़्ता", "सबके लिए एक जगह"] },
        { t: "हवाई अड्डे का tower", say: "हवाई अड्डे पर हर pilot अकेले खिड़की से देख सकता था। नतीजा बुरा होता। इसलिए वहाँ एक tower है। वह सारे जहाज़ एक साथ देखता है और जानता है कि किसे दिक़्क़त है। Network controller आपके नेटवर्क का tower है।", w: ["Tower", "जहाज़", "जहाज़", "जहाज़"] },
        { t: "API: program के लिए खिड़की", say: "लोग controller को browser से देखते हैं। Program को रंग और बटन नहीं चाहिए। उनके लिए दूसरी खिड़की है, API। Program एक छोटा सवाल भेजता है, जैसे: कौन-कौन से डिवाइस हैं? बदले में उसे साफ़ सूची मिलती है जिसे वह तुरंत पढ़ सकता है।", w: ["इंसान: browser", "Program: API", "Controller"] },
        { t: "पहले टिकट", say: "हर program नहीं पूछ सकता। यह cinema जैसा है। पहले आप खिड़की पर जाकर बताते हैं कि आप कौन हैं। वहाँ टिकट मिलता है। टिकट लेकर दरवाज़े पर जाते हैं और अंदर जाने देते हैं। बिना टिकट जवाब में बस एक नंबर मिलता है: 403, मना है।", w: ["नाम और पासवर्ड", "टिकट", "टिकट के साथ पूछें", "बिना टिकट: 403"] },
        { t: "हमारी योजना", say: "हम router और switch को ऐसे तैयार करते हैं कि controller login कर सके। Controller दोनों को खोजता है और उनका हाल दिखाता है। आख़िर में Python की चौदह पंक्तियाँ वही सूची लाती हैं, बिना browser के।", w: ["डिवाइस तैयार करें", "Controller खोजे", "सेहत देखें", "Python से पूछें"] }
      ],
      steps: [
        { t: "नेटवर्क", do: ["End Devices: Network Controller और PC। Router 4331, switch 2960।", "सब switch से जोड़ें। PC0: 192.168.1.10"], why: "4331 ही लें। क़दम 10 बताता है क्यों। कुछ तस्वीरों में हमारा पहला router दिखता है।" },
        { t: "Router दरवाज़ा खोलता है", do: ["Router, CLI।"], why: "Controller SSH से login करता है, ठीक वैसे जैसे Lab 9 में आपने किया। उसे नाम, पासवर्ड और enable पासवर्ड चाहिए।" },
        { t: "Switch भी", do: ["Switch, CLI। वही सब, बस VLAN 1 को पता मिलता है।"], why: "हर जगह एक ही नाम और पासवर्ड। कंपनी में यह काम केंद्रीय AAA server करता है, जैसे Lab 66 में।" },
        { t: "Controller का पता", do: ["Controller, Config, GigabitEthernet0: 192.168.1.5, mask 255.255.255.0"], why: "सब इसी पते से पूछेंगे, लोग भी और program भी।" },
        { t: "पहला account", do: ["PC0, Web Browser: 192.168.1.5", "User name netadmin, password cisco123, SETUP। फिर login करें।"], why: "ध्यान दें: यह account controller का है। admin वाला account डिवाइस का है। दो अलग दरवाज़े।" },
        { t: "अभी ख़ाली", do: ["Dashboard देखें।"], why: "0 प्रतिशत। Tower बन गया है, पर अभी एक भी जहाज़ नहीं जानता।" },
        { t: "चाबी का गुच्छा", do: ["Menu, Provisioning, CREDENTIALS, + CREDENTIAL।", "admin, admin123, enable password class123, description office।"], why: "अब controller के पास वह चाबी है जिससे वह router और switch में जा सकता है।" },
        { t: "खोज", do: ["DISCOVERY, + DISCOVERY।", "Type CDP, name Office, IP address 192.168.1.253, credential चुनें। ADD।"], why: "हम सिर्फ़ switch का पता देते हैं। Lab 29 वाला CDP पड़ोसियों के नाम बताता है। इस तरह controller router को ख़ुद खोज लेता है।", say: ["मैं controller हूँ। आपके पड़ोसी कौन हैं?", "मेरे पोर्ट के पीछे R1 है।", "नमस्ते, R1!"] },
        { t: "मिल गए", do: ["हरा निशान आने तक रुकें।"], why: "Complete का मतलब है: खोज पूरी हुई। इसका मतलब यह नहीं कि सब ठीक है। डिवाइस की सूची भी देखें।" },
        { t: "एक बुरी ख़बर", do: ["NETWORK DEVICE, सूची को दाएँ खिसकाएँ: Collection Status।"], why: "हमारा पहला router 2911 था, और controller कहता है Unsupported। वह सिर्फ़ कुछ model जानता है। इसलिए हमने 4331 लिया। असल में भी controller ख़रीदने से पहले यह ज़रूरी सवाल है।" },
        { t: "दोनों मौजूद हैं", do: ["उन्हीं settings वाला 4331, और खोज फिर से।"], why: "S1 और R1, पते और चलने के समय के साथ। कोई डिवाइस unreachable हो, तो उससे 192.168.1.5 को एक ping भेजें, फिर gear, Update।" },
        { t: "उनका हाल कैसा है?", do: ["Menu, Assurance।"], why: "Router 100 प्रतिशत, switch 100 प्रतिशत। दो सौ login के बजाय सुबह एक नज़र काफ़ी है।" },
        { t: "नक़्शा ख़ुद बनता है", do: ["TOPOLOGY"], why: "याद है, नेटवर्क का नक़्शा हाथ से बनाना? Controller डिवाइस से पूछता है, इसलिए नक़्शा हमेशा ताज़ा रहता है।" },
        { t: "Program के लिए menu", do: ["Menu, API Docs।"], why: "यहाँ हर वह सवाल है जो program पूछ सकता है। हमें दो चाहिए: addTicket और getNetworkDevices।" },
        { t: "Python की चौदह पंक्तियाँ", do: ["PC0, Programming, New। Name: Inventory। Template: Empty - Python।", "Program लिखें।"], why: "GET का मतलब है: मुझे दो। POST का मतलब है: यह लो, यानी नाम और पासवर्ड। पहले हम जानबूझकर बिना टिकट कोशिश करते हैं।" },
        { t: "Program को सूची मिलती है", do: ["Run दबाएँ।", "फ़ाइल सेव करें।"], why: "403: मना है। 201: यह रहा आपका टिकट। 200: सब ठीक, यह रही सूची। यही तीन नंबर आपको internet पर हर जगह मिलेंगे।", say: ["कौन-कौन से डिवाइस हैं?", "403। टिकट कहाँ है?", "यह रहा मेरा नाम और पासवर्ड।", "201। आपका टिकट।", "कौन-से डिवाइस? टिकट के साथ।", "200। S1 और R1।"] }
      ],
      fix: [["Controller कहता है Unsupported", "वह इस model को नहीं जानता। Packet Tracer में 4331 चलता है, 2911 नहीं।"], ["Controller कहता है Unreachable", "क्या वह डिवाइस को ping कर सकता है? Router बदलने के बाद उसे पुराना hardware पता याद रह सकता है। नए router से एक ping भेजें, फिर Update।"], ["सिर्फ़ switch मिलता है, router नहीं", "CDP दोनों पर चलना चाहिए, और credential router पर भी सही होना चाहिए।"], ["Program KeyError पर रुकता है", "मतलब टिकट नहीं मिला। r.status_code print करें और नाम, पासवर्ड मिलाएँ। वे controller के हैं, switch के नहीं।"]],
      quiz: ["हर सुबह जानना है कि 200 डिवाइस चल रहे हैं या नहीं। कितने login बचेंगे?", "Controller के बिना 200 login। Controller के साथ एक नज़र या एक program। और program हर सुबह ख़ुद चलकर सिर्फ़ तब mail भेज सकता है जब कुछ ठीक न हो।"],
      test: [
        { q: "Controller क्या करता है?", o: ["एक जगह से सारे डिवाइस देखता और सँभालता है", "केबल तेज़ करता है", "Switch की जगह लेता है"], w: "वह नेटवर्क का tower है।" },
        { q: "API क्या है?", o: ["Program के लिए खिड़की", "एक केबल", "एक virus"], w: "Program पूछते हैं और data पाते हैं।" },
        { q: "403 नंबर का मतलब क्या है?", o: ["मना है", "सब ठीक", "नहीं मिला"], w: "नहीं मिला होता तो 404।" },
        { q: "2911 को controller ने क्यों नहीं सँभाला?", o: ["Controller इस model को नहीं जानता", "वह बंद था", "पासवर्ड ग़लत था"], w: "हमेशा supported डिवाइस की सूची देखें।" },
        { q: "GET से क्या करते हैं?", o: ["कुछ पढ़ते हैं", "कुछ मिटाते हैं", "कुछ बनाते हैं"], w: "बनाना POST है, मिटाना DELETE।" }
      ],
      ask: [
        ["SDN का मतलब क्या है?", "Software-defined networking। दिमाग़, यानी control plane, डिवाइस से अलग होकर controller में चला जाता है। डिवाइस ज़्यादातर सिर्फ़ आगे भेजते हैं, यह data plane है।"],
        ["Northbound और southbound क्या हैं?", "Northbound ऊपर की तरफ़ है, controller से program तक, ज़्यादातर REST। Southbound नीचे डिवाइस की तरफ़ है, जैसे SSH, NETCONF, RESTCONF या OpenFlow।"],
        ["JSON क्या है?", "नाम और मान से बना सरल text format, object के लिए मुड़े कोष्ठक और सूची के लिए चौकोर कोष्ठक। इंसान पढ़ सकता है, और लगभग हर भाषा समझती है।"],
        ["CRUD में कौन-से HTTP method आते हैं?", "Create है POST, Read है GET, Update है PUT या PATCH, Delete है DELETE।"],
        ["Controller का ख़तरा क्या है?", "जिसके पास controller है, उसके पास पूरा नेटवर्क है। इसलिए: HTTPS, two-factor, सीमित अधिकार वाले कम account, अलग management नेटवर्क, log, और ख़राबी के लिए दूसरा controller।"],
        ["हमारा program HTTP से पासवर्ड भेजता है। आप क्या बदलेंगे?", "हर हाल में HTTPS, ताकि कोई पढ़ न सके। और पासवर्ड program में नहीं, secret store या environment variable में होना चाहिए।"]
      ]
    },
    bn: {
      title: "Network Controller আর REST API", goal: "একটি controller দিয়ে সব ডিভাইস খুঁজুন আর দেখুন, তারপর নিজের Python program দিয়ে তাকে জিজ্ঞেস করুন।",
      example: "500 switch-এর কোম্পানিতে কেউ 500 বার login করে না। একটি program একটি controller-কে জিজ্ঞেস করে।", need: "একটি network controller, একটি 4331 router, একটি 2960 switch আর একটি PC",
      idea: [
        { t: "এটি কেন দরকার?", say: "এতদিন আপনি প্রতিটি ডিভাইসে হাতে গেছেন: window খোলা, login, লেখা। দুটি ডিভাইসে এটি ঠিক আছে। দুশোটিতে পুরো সপ্তাহ লাগবে, আর শুক্রবারে কেউ লিখতে ভুল করবে। তাই বড় নেটওয়ার্কের এমন একটি জায়গা দরকার, যা সব জানে।", w: ["2 ডিভাইস: হাতে", "200 ডিভাইস: এক সপ্তাহ", "সবকিছুর এক জায়গা"] },
        { t: "বিমানবন্দরের tower", say: "বিমানবন্দরে প্রতিটি pilot একা জানালা দিয়ে দেখতে পারতেন। ফল ভালো হতো না। তাই সেখানে একটি tower আছে। সে সব বিমান একসঙ্গে দেখে, আর জানে কার সমস্যা। Network controller হলো আপনার নেটওয়ার্কের tower।", w: ["Tower", "বিমান", "বিমান", "বিমান"] },
        { t: "API: program-এর জানালা", say: "মানুষ controller দেখে browser দিয়ে। Program-এর রং আর বোতাম লাগে না। তাদের জন্য দ্বিতীয় জানালা আছে, API। Program ছোট একটি প্রশ্ন পাঠায়, যেমন: কোন কোন ডিভাইস আছে? ফেরত পায় একটি গোছানো তালিকা, যা সে সঙ্গে সঙ্গে পড়তে পারে।", w: ["মানুষ: browser", "Program: API", "Controller"] },
        { t: "আগে টিকিট", say: "সব program জিজ্ঞেস করতে পারে না। ব্যাপারটি সিনেমা হলের মতো। আগে কাউন্টারে গিয়ে বলেন আপনি কে। সেখানে টিকিট পান। টিকিট নিয়ে দরজায় যান, আর ঢুকতে দেয়। টিকিট ছাড়া উত্তর শুধু একটি সংখ্যা: 403, নিষেধ।", w: ["নাম আর পাসওয়ার্ড", "টিকিট", "টিকিট নিয়ে জিজ্ঞেস", "টিকিট ছাড়া: 403"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা router আর switch এমনভাবে তৈরি করি, যাতে controller login করতে পারে। Controller দুটিকেই খুঁজে পায় আর তাদের অবস্থা দেখায়। শেষে Python-এর চোদ্দোটি লাইন একই তালিকা আনে, browser ছাড়াই।", w: ["ডিভাইস তৈরি করুন", "Controller খোঁজে", "স্বাস্থ্য দেখুন", "Python দিয়ে জিজ্ঞেস"] }
      ],
      steps: [
        { t: "নেটওয়ার্ক", do: ["End Devices: Network Controller আর PC। Router 4331, switch 2960।", "সব switch-এ জুড়ুন। PC0: 192.168.1.10"], why: "সত্যিই 4331 নিন। কেন, তা ধাপ 10 দেখায়। কিছু ছবিতে আমাদের প্রথম router-টি দেখা যায়।" },
        { t: "Router দরজা খোলে", do: ["Router, CLI।"], why: "Controller SSH দিয়ে login করে, ঠিক যেমন Lab 9-এ আপনি করেছেন। তার নাম, পাসওয়ার্ড আর enable পাসওয়ার্ড লাগে।" },
        { t: "Switch-ও", do: ["Switch, CLI। একই জিনিস, শুধু VLAN 1 ঠিকানা পায়।"], why: "সবখানে একই নাম আর পাসওয়ার্ড। কোম্পানিতে এই কাজ করে কেন্দ্রীয় AAA server, যেমন Lab 66-এ।" },
        { t: "Controller-এর ঠিকানা", do: ["Controller, Config, GigabitEthernet0: 192.168.1.5, mask 255.255.255.0"], why: "সবাই এই ঠিকানাতেই জিজ্ঞেস করবে, মানুষও, program-ও।" },
        { t: "প্রথম account", do: ["PC0, Web Browser: 192.168.1.5", "User name netadmin, password cisco123, SETUP। তারপর login করুন।"], why: "খেয়াল রাখুন: এই account controller-এর। admin account-টি ডিভাইসের। দুটি আলাদা দরজা।" },
        { t: "এখনও খালি", do: ["Dashboard দেখুন।"], why: "0 শতাংশ। Tower তৈরি, কিন্তু সে এখনও একটি বিমানও চেনে না।" },
        { t: "চাবির গোছা", do: ["Menu, Provisioning, CREDENTIALS, + CREDENTIAL।", "admin, admin123, enable password class123, description office।"], why: "এখন controller-এর কাছে সেই চাবি আছে, যা দিয়ে সে router আর switch-এ ঢুকতে পারে।" },
        { t: "খোঁজা", do: ["DISCOVERY, + DISCOVERY।", "Type CDP, name Office, IP address 192.168.1.253, credential বাছুন। ADD।"], why: "আমরা শুধু switch-এর ঠিকানা দিই। Lab 29-এর CDP প্রতিবেশীদের নাম বলে। তাই controller router-টি নিজেই খুঁজে পায়।", say: ["আমি controller। আপনার প্রতিবেশী কারা?", "আমার পোর্টের পেছনে R1।", "নমস্কার, R1!"] },
        { t: "পাওয়া গেছে", do: ["সবুজ চিহ্ন আসা পর্যন্ত অপেক্ষা করুন।"], why: "Complete মানে: খোঁজা শেষ। এর মানে এই নয় যে সব ঠিক আছে। ডিভাইসের তালিকাও দেখুন।" },
        { t: "একটি খারাপ খবর", do: ["NETWORK DEVICE, তালিকাটি ডানদিকে সরান: Collection Status।"], why: "আমাদের প্রথম router ছিল 2911, আর controller বলে Unsupported। সে শুধু কিছু model চেনে। তাই আমরা 4331 নিয়েছি। আসল জীবনেও controller কেনার আগে এটি জরুরি প্রশ্ন।" },
        { t: "দুটিই আছে", do: ["একই settings সহ 4331, আর আবার খোঁজা।"], why: "S1 আর R1, ঠিকানা আর চলার সময় সহ। কোনো ডিভাইস unreachable হলে সেখান থেকে 192.168.1.5-এ একটি ping পাঠান, তারপর gear, Update।" },
        { t: "তারা কেমন আছে?", do: ["Menu, Assurance।"], why: "Router 100 শতাংশ, switch 100 শতাংশ। দুশোবার login-এর বদলে সকালে একবার তাকালেই হয়।" },
        { t: "মানচিত্র নিজেই আঁকা হয়", do: ["TOPOLOGY"], why: "মনে আছে, হাতে নেটওয়ার্ক আঁকা? Controller ডিভাইসদের জিজ্ঞেস করে, তাই মানচিত্র সবসময় টাটকা।" },
        { t: "Program-এর menu", do: ["Menu, API Docs।"], why: "Program যত প্রশ্ন করতে পারে, সব এখানে আছে। আমাদের দুটি লাগে: addTicket আর getNetworkDevices।" },
        { t: "Python-এর চোদ্দোটি লাইন", do: ["PC0, Programming, New। Name: Inventory। Template: Empty - Python।", "Program লিখুন।"], why: "GET মানে: আমাকে দাও। POST মানে: এই নাও, অর্থাৎ নাম আর পাসওয়ার্ড। প্রথমে আমরা ইচ্ছে করেই টিকিট ছাড়া চেষ্টা করি।" },
        { t: "Program তালিকা পায়", do: ["Run টিপুন।", "ফাইল সেভ করুন।"], why: "403: নিষেধ। 201: এই আপনার টিকিট। 200: সব ঠিক, এই তালিকা। এই তিনটি সংখ্যা internet-এর সবখানে পাবেন।", say: ["কোন কোন ডিভাইস আছে?", "403। টিকিট কোথায়?", "এই আমার নাম আর পাসওয়ার্ড।", "201। আপনার টিকিট।", "কোন ডিভাইস? টিকিট সহ।", "200। S1 আর R1।"] }
      ],
      fix: [["Controller বলে Unsupported", "সে এই model চেনে না। Packet Tracer-এ 4331 চলে, 2911 চলে না।"], ["Controller বলে Unreachable", "সে কি ডিভাইসকে ping করতে পারে? Router বদলালে তার পুরোনো hardware ঠিকানা মনে থাকতে পারে। নতুন router থেকে একটি ping পাঠান, তারপর Update।"], ["শুধু switch পাওয়া যায়, router নয়", "CDP দুটিতেই চলতে হবে, আর credential router-এও ঠিক হতে হবে।"], ["Program KeyError দিয়ে থামে", "মানে টিকিট আসেনি। r.status_code print করুন আর নাম, পাসওয়ার্ড মেলান। এগুলি controller-এর, switch-এর নয়।"]],
      quiz: ["রোজ সকালে জানতে চান 200 ডিভাইস চলছে কি না। কতগুলি login বাঁচে?", "Controller ছাড়া 200 বার login। Controller থাকলে একবার তাকানো বা একটি program। আর program রোজ সকালে নিজে চলে শুধু তখনই mail পাঠাতে পারে, যখন কিছু ঠিক নেই।"],
      test: [
        { q: "Controller কী করে?", o: ["এক জায়গা থেকে সব ডিভাইস দেখে আর সামলায়", "কেবল দ্রুত করে", "Switch-এর জায়গা নেয়"], w: "সে নেটওয়ার্কের tower।" },
        { q: "API কী?", o: ["Program-এর জানালা", "একটি কেবল", "একটি virus"], w: "Program জিজ্ঞেস করে আর data পায়।" },
        { q: "403 সংখ্যার মানে কী?", o: ["নিষেধ", "সব ঠিক", "পাওয়া যায়নি"], w: "পাওয়া না গেলে হতো 404।" },
        { q: "2911 সামলানো গেল না কেন?", o: ["Controller এই model চেনে না", "সেটি বন্ধ ছিল", "পাসওয়ার্ড ভুল ছিল"], w: "সবসময় supported ডিভাইসের তালিকা দেখুন।" },
        { q: "GET দিয়ে কী করেন?", o: ["কিছু পড়েন", "কিছু মোছেন", "কিছু বানান"], w: "বানানো হলো POST, মোছা হলো DELETE।" }
      ],
      ask: [
        ["SDN মানে কী?", "Software-defined networking। মগজ, মানে control plane, ডিভাইস থেকে আলাদা হয়ে controller-এ চলে যায়। ডিভাইস মূলত শুধু এগিয়ে দেয়, সেটি data plane।"],
        ["Northbound আর southbound কী?", "Northbound উপরের দিকে, controller থেকে program পর্যন্ত, সাধারণত REST। Southbound নিচে ডিভাইসের দিকে, যেমন SSH, NETCONF, RESTCONF বা OpenFlow।"],
        ["JSON কী?", "নাম আর মান দিয়ে তৈরি সরল text format, object-এর জন্য দ্বিতীয় বন্ধনী আর তালিকার জন্য তৃতীয় বন্ধনী। মানুষ পড়তে পারে, আর প্রায় সব ভাষা বোঝে।"],
        ["CRUD-এ কোন কোন HTTP method?", "Create হলো POST, Read হলো GET, Update হলো PUT বা PATCH, Delete হলো DELETE।"],
        ["Controller-এর বিপদ কী?", "যার হাতে controller, তার হাতে পুরো নেটওয়ার্ক। তাই: HTTPS, two-factor, সীমিত অধিকারের অল্প account, আলাদা management নেটওয়ার্ক, log, আর বিকল হলে দ্বিতীয় controller।"],
        ["আমাদের program HTTP-তে পাসওয়ার্ড পাঠায়। আপনি কী বদলাবেন?", "অবশ্যই HTTPS, যাতে কেউ পড়তে না পারে। আর পাসওয়ার্ড program-এ নয়, secret store বা environment variable-এ থাকবে।"]
      ]
    }
  };
}
