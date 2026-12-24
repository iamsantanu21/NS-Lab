{
  const N = ["PC0", "PC1", "Server0", "Switch0", "Router0", "Router1", "Server1", "PC2", "link"], D = [...N, "PC0.ip", "PC1.ip", "Server0.ip", "Router0.ip", "Server1.ip", "PC2.ip"];
  const A = "0060.47C9.2BDE", B = "0090.2116.8BD3", S = "0010.11AA.551A", R00 = "0001.429E.4601", R01 = "0001.429E.4602", I0 = "0060.5C18.1E01", I1 = "0060.5C18.1E02", I2 = "0060.5C18.1E03", W = "000A.F362.E030", C = "0001.C9DC.52E1";
  const a = "192.168.1.10", s = "192.168.1.100", w = "198.51.100.10", c = "192.0.2.10", G = "203.0.113.1";
  const Q = ["PC2", "Server0", "GET /"], R = ["Server0", "PC2", "200 OK"], q = ["PC2", "Server0", "encrypted"], r = ["Server0", "PC2", "encrypted"];
  const trip = (K, Q, R, x) => [["PC2", "Router1", K, x[0], "req", Q, [C, I2, 128, c, G]], ["Router1", "Router0", K, x[1], "req", Q, [I1, R01, 127, c, G]], ["Router0", "Switch0", K, x[2], "req", Q, [R00, S, 126, c, s]], ["Switch0", "Server0", K, x[3], "req", Q, [R00, S, 126, c, s]], ["Server0", "Switch0", K, x[4], "rep", R, [S, R00, 128, s, c]], ["Switch0", "Router0", K, x[5], "rep", R, [S, R00, 128, s, c]], ["Router0", "Router1", K, x[6], "rep", R, [R01, I1, 127, G, c]], ["Router1", "PC2", K, x[7], "rep", R, [I2, C, 126, G, c]]];
  window.LAB = {
    title: "Port forwarding",
    goal: "Open exactly one door in your router, so that people outside reach your web server and nothing else.",
    example: "A block of flats has one entrance. The porter knows: visitors for the dentist go to door 80, everybody else stays out.",
    need: "The finished network of Lab 43 with PAT",
    file: "44-port-forwarding.pkt", audio: true, z: .6,
    nodes: { PC0: { x: 55, y: 112, ip: a, mac: A }, PC1: { x: 55, y: 186, ip: "192.168.1.11", mac: B }, Server0: { x: 195, y: 186, kind: "server", ip: s, mac: S }, Switch0: { x: 195, y: 110, kind: "switch" }, Router0: { x: 325, y: 146, kind: "router", ip: G, mac: R00 }, Router1: { x: 465, y: 146, kind: "router", mac: I0 }, Server1: { x: 615, y: 112, kind: "server", ip: w, mac: W }, PC2: { x: 615, y: 186, ip: c, mac: C } },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["Server0", "Switch0"], ["Switch0", "Router0"], ["Router0", "Router1"], ["Router1", "Server1"], ["Router1", "PC2"]],
    idea: [
      { t: "Why do we need this?", say: "With PAT everybody inside can go out. But nobody from outside can come in, because the router has no note for them. Mostly that is good. But maybe you have a web server, a camera or a game server at home. Then you want to let visitors in, but only to this one device.", w: ["From inside to outside", "From outside to inside", "One door for visitors"],
        draw: [{ k: "row", x: 110, y: 95, t: 0, at: 1 }, { k: "row", x: 110, y: 185, no: true, t: 1, at: 4 }, { k: "row", x: 110, y: 275, t: 2, at: 15 }] },
      { t: "The porter", say: "Think of a big house with one entrance. A porter sits there. A visitor says: I want to go to the dentist. The porter looks at the list and shows the way. Another visitor asks for somebody who is not on the list. The porter sends this person away. The people in the house can go out any time.", w: ["Porter", "Dentist?", "Third floor, please.", "Not on the list: no entry"],
        draw: [{ k: "house", x: 320, y: 160, t: 0, at: 1 }, { k: "say", x: 130, y: 110, t: 1, at: 4 }, { k: "say", x: 500, y: 110, t: 2, at: 7 }, { k: "row", x: 160, y: 320, no: true, t: 3, at: 12 }] },
      { t: "Doors with numbers", say: "In a network the doors have numbers. We call them ports. A normal web page comes to door eighty. A page with a lock comes to door four hundred and forty-three. So the router does not only look at the address. It also looks at the door number, and then decides.", w: ["80: web page", "443: web page with a lock", "All others: closed"],
        draw: [{ k: "part", x: 320, y: 90, w: 380, h: 64, key: 1, t: 0, at: 4 }, { k: "part", x: 320, y: 180, w: 380, h: 64, key: 1, t: 1, at: 7 }, { k: "part", x: 320, y: 270, w: 380, h: 64, t: 2, at: 14 }] },
      { t: "The rule", say: "We write one rule for each door. It says: whoever comes to my public address at door eighty goes to the server inside, also at door eighty. The visitor never learns the inside address. This is called port forwarding.", w: ["203.0.113.1 : 80", "192.168.1.100 : 80"],
        draw: [{ k: "part", x: 165, y: 130, w: 270, h: 70, t: 0, at: 4 }, { k: "part", x: 480, y: 130, w: 280, h: 70, key: 1, t: 1, at: 7 }, { k: "go", x: 165, y: 220, x2: 480, y2: 220, icon: "letter", at: 9 }, { k: "go", x: 165, y: 220, x2: 480, y2: 220, icon: "letter", at: 12 }] },
      { t: "Be careful", say: "Every open door can also bring a bad guest. So open only the doors that you really need. Never open the door for the control of the router or the server. Keep the server up to date. And close the door again when you do not need it any more.", w: ["Open only what you need", "Do not open Telnet", "Keep the server up to date"],
        draw: [{ k: "row", x: 110, y: 95, t: 0, at: 4 }, { k: "row", x: 110, y: 185, no: true, t: 1, at: 7 }, { k: "row", x: 110, y: 275, t: 2, at: 11 }] },
      { t: "Our plan", say: "First we remove the fixed address of the server from Lab 43. Then nobody outside can reach it. After that we open door eighty, and then door four hundred and forty-three. The PCs inside must still get out.", w: ["Remove static NAT: closed", "Open door 80", "Open door 443", "PCs still get out"],
        draw: [{ k: "row", y: 85, no: true, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 43", img: "01-network", hi: [10, 186, 376, 288], show: D, do: ["Open the file 43-nat.pkt.", "Save it under a new name, for example 44-port-forwarding.pkt."], why: "PAT is on already. Everybody inside shares the address 203.0.113.1." },
      { t: "Remove the fixed address", img: "02-remove", hi: [418, 472, 638, 150], show: D, do: ["Type the commands on Router0."], cmd: "enable\nconfigure terminal\nno ip nat inside source static 192.168.1.100 203.0.113.10\nend\nshow running-config | include nat", why: "In Lab 43 the server had a whole public address for itself. That opened all its doors. Now we have only the one address of the router." },
      { t: "The door is closed", img: "03-closed", hi: [416, 116, 660, 62], show: D, do: ["Open the Web Browser on PC2.", "Type http://203.0.113.1 and click Go."], why: "Server Reset Connection. The router has no rule for door 80, so nobody opens.",
        flow: [["PC2", "Router1", "HTTP", "The web page of 203.0.113.1, please.", "req", ["PC2", "Router0", "GET /"], [C, I2, 128, c, G]], ["Router1", "Router0", "HTTP", "This is for you.", "req", ["PC2", "Router0", "GET /"], [I1, R01, 127, c, G]], ["Router0", "Router1", "HTTP", "There is no web page here.", "rep", ["Router0", "PC2", "RST"], [R01, I1, 255, G, c]]] },
      { t: "Open door 80", img: "04-rule80", hi: [418, 542, 638, 22], show: D, do: ["Type the commands on Router0."], cmd: "configure terminal\nip nat inside source static tcp 192.168.1.100 80 203.0.113.1 80\nend", why: "Read the line from left to right: tcp, the server inside, its door 80, then the public address and the door 80 outside." },
      { t: "The web page opens", img: "05-opens", hi: [416, 116, 660, 204], show: D, do: ["Click Go again on PC2."], why: "PC2 thinks that it talks to the router. In truth Server0 answers. PC2 never sees the address 192.168.1.100.",
        flow: trip("HTTP", Q, R, ["The web page of 203.0.113.1, please.", "This is for you.", "Door 80? That goes to Server0.", "Server0, this is for you.", "Here is the page.", "Back to PC2.", "I write my own address as the sender.", "Here is your page."]) },
      { t: "The other door is still closed", img: "06-https-closed", hi: [416, 116, 660, 62], show: D, do: ["Type https://203.0.113.1 in the browser of PC2."], why: "With https the browser goes to door 443. We have not opened this one yet. One rule opens one door, not more." },
      { t: "Open door 443", img: "07-rule443", hi: [418, 542, 638, 22], show: D, do: ["Type the commands on Router0."], cmd: "configure terminal\nip nat inside source static tcp 192.168.1.100 443 203.0.113.1 443\nend\nwrite memory", why: "It is the same rule with another number. You could also send door 443 to a different server." },
      { t: "The page with the lock opens", img: "08-https-opens", hi: [416, 116, 660, 204], show: D, do: ["Click Go again on PC2."], why: "Now both doors work. All other doors, for example Telnet, are still closed.",
        flow: trip("HTTPS", q, r, ["The page with the lock, please.", "This is for you.", "Door 443? That goes to Server0 too.", "Server0, this is for you.", "Here is the page, locked.", "Back to PC2.", "I write my own address as the sender.", "Here is your page."]) },
      { t: "The people inside still get out", img: "09-pc0", hi: [421, 209, 430, 64], show: D, do: ["Ping Server1 from PC0."], cmd: "ping 198.51.100.10", why: "PAT and port forwarding live together on one address. The first message was lost, because the devices still had to find each other." },
      { t: "Look into the table", img: "10-table", hi: [418, 472, 638, 136], show: D, do: ["Type the command on Router0."], cmd: "show ip nat translations", why: "The two lines with dashes are our open doors. The last line is a real visitor: 192.0.2.10 is at door 80 right now. The icmp lines are the ping of PC0." }
    ],
    fix: [["The page does not open", "Test it inside first: open http://192.168.1.100 on PC0. If that works, check the rule on Router0."], ["The router does not accept the rule", "Remove the old rule for this server first, with no in front of the line."], ["It works inside, but not outside", "Look at ip nat inside and ip nat outside on the two ports. And use the public address outside."], ["You want to run two web servers", "Give the second one another door outside, for example 8080, and send it to door 80 of the second server."]],
    quiz: ["You want to open two web servers inside, but you have only one public address. How?", "Use two different doors outside. For example 80 goes to the first server and 8080 goes to the second one."],
    test: [
      { q: "Which door does a normal web page use?", o: ["23", "80", "443"], a: 1, w: "http comes to door 80, https to door 443." },
      { q: "What does PC2 see as the address of the server?", o: ["203.0.113.1", "192.168.1.100", "192.168.1.1"], a: 0, w: "The router hides the inside address." },
      { q: "Only door 80 is open. What happens with https?", o: ["It opens too", "It opens slowly", "It does not open"], a: 2, w: "Every door needs its own rule." },
      { q: "Which device gets the new rule?", o: ["PC2", "Router0", "Switch0"], a: 1, w: "The router at the edge decides who comes in." },
      { q: "Which door should you not open to the internet?", o: ["Telnet, 23", "The web page of your shop", "None, open all"], a: 0, w: "With Telnet a stranger could try to control your device." }
    ],
    ask: [
      ["What is port forwarding?", "A static PAT entry. Traffic to one port of the public address goes to a fixed address and port inside."],
      ["What is the difference between static NAT and port forwarding?", "Static NAT gives a device a whole public address with all ports. Port forwarding passes on only single ports, so many servers can share one address."],
      ["Can the outside port and the inside port be different?", "Yes. For example ip nat inside source static tcp 192.168.1.100 80 203.0.113.1 8080. Visitors then type the address with :8080."],
      ["Why does the public address often not work from inside?", "The packet goes out and must come straight back in. This needs hairpin NAT, also called NAT loopback, and not every router can do it. A DNS entry for the inside address helps too."],
      ["What are the risks?", "The service is open to the whole world. Attackers scan all addresses. Keep it up to date, put it into a DMZ, limit who may come in, or use a VPN instead."],
      ["What is UPnP?", "With it, programs open ports on a home router by themselves. That is comfortable, but bad software can do it too. Many people turn it off."]
    ],
    hi: {
      title: "Port forwarding", goal: "अपने router में ठीक एक दरवाज़ा खोलें, ताकि बाहर वाले सिर्फ़ आपके web server तक पहुँचें, और किसी चीज़ तक नहीं।",
      example: "एक बड़ी इमारत का एक ही फाटक है। चौकीदार जानता है: डॉक्टर के मेहमान दरवाज़ा 80 पर जाएँ, बाक़ी सब बाहर रहें।", need: "लैब 43 का PAT वाला पूरा नेटवर्क",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "PAT से अंदर वाले सब बाहर जा सकते हैं। पर बाहर से कोई अंदर नहीं आ सकता, क्योंकि router के पास उसके लिए कुछ लिखा नहीं है। ज़्यादातर यह अच्छा है। पर हो सकता है घर पर आपका web server, कैमरा या game server हो। तब आप मेहमानों को आने देना चाहते हैं, पर सिर्फ़ उसी एक डिवाइस तक।", w: ["अंदर से बाहर", "बाहर से अंदर", "मेहमानों के लिए एक दरवाज़ा"] },
        { t: "चौकीदार", say: "एक बड़ी इमारत सोचिए जिसका एक ही फाटक है। वहाँ चौकीदार बैठा है। एक मेहमान कहता है: मुझे डॉक्टर के पास जाना है। चौकीदार सूची देखता है और रास्ता बताता है। दूसरा मेहमान ऐसे आदमी को पूछता है जो सूची में नहीं है। चौकीदार उसे लौटा देता है। इमारत के लोग कभी भी बाहर जा सकते हैं।", w: ["चौकीदार", "डॉक्टर?", "तीसरी मंज़िल पर।", "सूची में नहीं: अंदर मना"] },
        { t: "नंबर वाले दरवाज़े", say: "नेटवर्क में दरवाज़ों के नंबर होते हैं। इन्हें पोर्ट कहते हैं। सामान्य web page दरवाज़ा अस्सी पर आता है। ताले वाला page दरवाज़ा चार सौ तैंतालीस पर आता है। इसलिए router सिर्फ़ पता नहीं देखता। वह दरवाज़े का नंबर भी देखता है, और तब फ़ैसला करता है।", w: ["80: web page", "443: ताले वाला web page", "बाक़ी सब: बंद"] },
        { t: "नियम", say: "हर दरवाज़े के लिए हम एक नियम लिखते हैं। वह कहता है: जो मेरे सार्वजनिक पते के दरवाज़ा अस्सी पर आए, वह अंदर के server के दरवाज़ा अस्सी पर जाए। मेहमान को अंदर का पता कभी नहीं पता चलता। इसे port forwarding कहते हैं।", w: ["203.0.113.1 : 80", "192.168.1.100 : 80"] },
        { t: "सावधान रहें", say: "हर खुला दरवाज़ा बुरे मेहमान को भी ला सकता है। इसलिए वही दरवाज़े खोलें जो सच में चाहिए। Router या server को चलाने वाला दरवाज़ा कभी न खोलें। Server को नया रखें। और जब ज़रूरत न रहे, तो दरवाज़ा फिर बंद कर दें।", w: ["सिर्फ़ ज़रूरी दरवाज़े खोलें", "Telnet न खोलें", "Server को नया रखें"] },
        { t: "हमारी योजना", say: "पहले हम लैब तैंतालीस वाला server का पक्का पता हटाएँगे। तब बाहर से कोई उस तक नहीं पहुँचेगा। फिर दरवाज़ा अस्सी खोलेंगे, और उसके बाद दरवाज़ा चार सौ तैंतालीस। अंदर के PC को फिर भी बाहर जाना चाहिए।", w: ["Static NAT हटाएँ: बंद", "दरवाज़ा 80 खोलें", "दरवाज़ा 443 खोलें", "PC अब भी बाहर जाते हैं"] }
      ],
      steps: [
        { t: "लैब 43 का नेटवर्क खोलें", do: ["फ़ाइल 43-nat.pkt खोलें।", "इसे नए नाम से सेव करें, जैसे 44-port-forwarding.pkt।"], why: "PAT पहले से चालू है। अंदर वाले सब 203.0.113.1 पता बाँटते हैं।" },
        { t: "पक्का पता हटाएँ", do: ["Router0 पर कमांड लिखें।"], why: "लैब 43 में server के पास अपना पूरा सार्वजनिक पता था। उससे उसके सारे दरवाज़े खुले थे। अब हमारे पास सिर्फ़ router का एक पता है।" },
        { t: "दरवाज़ा बंद है", do: ["PC2 पर Web Browser खोलें।", "http://203.0.113.1 लिखें और Go पर क्लिक करें।"], why: "Server Reset Connection। Router के पास दरवाज़ा 80 का कोई नियम नहीं है, इसलिए कोई नहीं खोलता।", say: ["203.0.113.1 का web page चाहिए।", "यह तुम्हारे लिए है।", "यहाँ कोई web page नहीं है।"] },
        { t: "दरवाज़ा 80 खोलें", do: ["Router0 पर कमांड लिखें।"], why: "लाइन को बाएँ से दाएँ पढ़ें: tcp, अंदर का server, उसका दरवाज़ा 80, फिर सार्वजनिक पता और बाहर का दरवाज़ा 80।" },
        { t: "Web page खुल गया", do: ["PC2 पर फिर Go पर क्लिक करें।"], why: "PC2 सोचता है कि वह router से बात कर रहा है। असल में Server0 जवाब देता है। PC2 को 192.168.1.100 पता कभी नहीं दिखता।", say: ["203.0.113.1 का web page चाहिए।", "यह तुम्हारे लिए है।", "दरवाज़ा 80? वह Server0 का है।", "Server0, यह तुम्हारे लिए है।", "यह रहा page।", "वापस PC2 को।", "भेजने वाले में मैं अपना पता लिखता हूँ।", "यह रहा आपका page।"] },
        { t: "दूसरा दरवाज़ा अब भी बंद है", do: ["PC2 के browser में https://203.0.113.1 लिखें।"], why: "https में browser दरवाज़ा 443 पर जाता है। वह हमने अभी नहीं खोला। एक नियम एक ही दरवाज़ा खोलता है।" },
        { t: "दरवाज़ा 443 खोलें", do: ["Router0 पर कमांड लिखें।"], why: "नियम वही है, बस नंबर दूसरा। आप दरवाज़ा 443 को किसी और server पर भी भेज सकते थे।" },
        { t: "ताले वाला page खुल गया", do: ["PC2 पर फिर Go पर क्लिक करें।"], why: "अब दोनों दरवाज़े चलते हैं। बाक़ी सब, जैसे Telnet, अब भी बंद हैं।", say: ["ताले वाला page चाहिए।", "यह तुम्हारे लिए है।", "दरवाज़ा 443? वह भी Server0 का है।", "Server0, यह तुम्हारे लिए है।", "यह रहा page, ताला लगाकर।", "वापस PC2 को।", "भेजने वाले में मैं अपना पता लिखता हूँ।", "यह रहा आपका page।"] },
        { t: "अंदर वाले अब भी बाहर जाते हैं", do: ["PC0 से Server1 को ping करें।"], why: "PAT और port forwarding एक ही पते पर साथ रहते हैं। पहला संदेश खो गया, क्योंकि डिवाइस को पहले एक-दूसरे को ढूँढना था।" },
        { t: "Table देखें", do: ["Router0 पर कमांड लिखें।"], why: "डैश वाली दो लाइनें हमारे खुले दरवाज़े हैं। आख़िरी लाइन एक असली मेहमान है: 192.0.2.10 अभी दरवाज़ा 80 पर है। icmp वाली लाइनें PC0 का ping हैं।" }
      ],
      fix: [["Page नहीं खुलता", "पहले अंदर जाँचें: PC0 पर http://192.168.1.100 खोलें। वह चले, तो Router0 का नियम देखें।"], ["Router नियम नहीं मानता", "पहले इस server का पुराना नियम हटाएँ, लाइन के आगे no लिखकर।"], ["अंदर चलता है, बाहर नहीं", "दोनों पोर्ट पर ip nat inside और ip nat outside देखें। और बाहर से सार्वजनिक पता ही लिखें।"], ["आप दो web server चलाना चाहते हैं", "दूसरे को बाहर कोई और दरवाज़ा दें, जैसे 8080, और उसे दूसरे server के दरवाज़ा 80 पर भेजें।"]],
      quiz: ["आप अंदर के दो web server खोलना चाहते हैं, पर सार्वजनिक पता एक ही है। कैसे?", "बाहर दो अलग दरवाज़े रखें। जैसे 80 पहले server पर जाए और 8080 दूसरे पर।"],
      test: [
        { q: "सामान्य web page कौन-सा दरवाज़ा लेता है?", o: ["23", "80", "443"], w: "http दरवाज़ा 80 पर आता है, https दरवाज़ा 443 पर।" },
        { q: "PC2 को server का कौन-सा पता दिखता है?", o: ["203.0.113.1", "192.168.1.100", "192.168.1.1"], w: "Router अंदर का पता छिपा लेता है।" },
        { q: "सिर्फ़ दरवाज़ा 80 खुला है। https का क्या होता है?", o: ["वह भी खुलता है", "धीरे खुलता है", "नहीं खुलता"], w: "हर दरवाज़े का अपना नियम चाहिए।" },
        { q: "नया नियम किस डिवाइस पर लिखते हैं?", o: ["PC2", "Router0", "Switch0"], w: "किनारे वाला router तय करता है कि कौन अंदर आए।" },
        { q: "कौन-सा दरवाज़ा इंटरनेट के लिए नहीं खोलना चाहिए?", o: ["Telnet, 23", "आपकी दुकान का web page", "कोई नहीं, सब खोलें"], w: "Telnet से कोई अजनबी आपका डिवाइस चलाने की कोशिश कर सकता है।" }
      ],
      ask: [
        ["Port forwarding क्या है?", "एक static PAT entry। सार्वजनिक पते के एक पोर्ट पर आया traffic अंदर के एक पक्के पते और पोर्ट पर जाता है।"],
        ["Static NAT और port forwarding में क्या फ़र्क़ है?", "Static NAT डिवाइस को सारे पोर्ट के साथ पूरा सार्वजनिक पता देता है। Port forwarding सिर्फ़ चुने हुए पोर्ट आगे भेजता है, इसलिए कई server एक पता बाँट सकते हैं।"],
        ["क्या बाहर और अंदर का पोर्ट अलग हो सकता है?", "हाँ। जैसे ip nat inside source static tcp 192.168.1.100 80 203.0.113.1 8080। तब मेहमान पते के बाद :8080 लिखते हैं।"],
        ["अंदर से सार्वजनिक पता अक्सर क्यों नहीं चलता?", "Packet बाहर जाकर तुरंत अंदर लौटना चाहता है। इसके लिए hairpin NAT यानी NAT loopback चाहिए, और हर router यह नहीं कर सकता। अंदर के पते की DNS entry से भी काम बन जाता है।"],
        ["इसमें ख़तरे क्या हैं?", "सेवा पूरी दुनिया के लिए खुली होती है। हमलावर सब पते जाँचते रहते हैं। उसे नया रखें, DMZ में रखें, तय करें कि कौन आ सके, या इसकी जगह VPN लें।"],
        ["UPnP क्या है?", "इससे program घर के router पर ख़ुद पोर्ट खोल लेते हैं। यह आसान है, पर बुरा software भी ऐसा कर सकता है। कई लोग इसे बंद रखते हैं।"]
      ]
    },
    bn: {
      title: "Port forwarding", goal: "আপনার router-এ ঠিক একটি দরজা খুলুন, যাতে বাইরের লোক শুধু আপনার web server-এ পৌঁছায়, আর কোথাও না।",
      example: "একটি বড় বাড়ির একটিই ফটক। দারোয়ান জানে: ডাক্তারের অতিথি 80 নম্বর দরজায় যাবে, বাকি সবাই বাইরে থাকবে।", need: "ল্যাব 43-এর PAT সহ পুরো নেটওয়ার্ক",
      idea: [
        { t: "এটি কেন দরকার?", say: "PAT দিয়ে ভেতরের সবাই বাইরে যেতে পারে। কিন্তু বাইরের কেউ ভেতরে আসতে পারে না, কারণ router-এর কাছে তাদের জন্য কিছু লেখা নেই। বেশিরভাগ সময় এটি ভালো। কিন্তু হয়তো বাড়িতে আপনার একটি web server, ক্যামেরা বা game server আছে। তখন আপনি অতিথিদের আসতে দিতে চান, তবে শুধু সেই একটি ডিভাইসে।", w: ["ভেতর থেকে বাইরে", "বাইরে থেকে ভেতরে", "অতিথিদের জন্য একটি দরজা"] },
        { t: "দারোয়ান", say: "একটি বড় বাড়ি ভাবুন, যার একটিই ফটক। সেখানে দারোয়ান বসে। এক অতিথি বলে: আমি ডাক্তারের কাছে যাব। দারোয়ান তালিকা দেখে পথ বলে দেয়। আরেক অতিথি এমন কাউকে খোঁজে যে তালিকায় নেই। দারোয়ান তাকে ফিরিয়ে দেয়। বাড়ির লোকেরা যখন খুশি বাইরে যেতে পারে।", w: ["দারোয়ান", "ডাক্তার?", "তিনতলায় যান।", "তালিকায় নেই: ঢোকা মানা"] },
        { t: "নম্বর দেওয়া দরজা", say: "নেটওয়ার্কে দরজার নম্বর থাকে। এগুলিকে বলে পোর্ট। সাধারণ web page আসে আশি নম্বর দরজায়। তালা দেওয়া page আসে চারশো তেতাল্লিশ নম্বর দরজায়। তাই router শুধু ঠিকানা দেখে না। সে দরজার নম্বরও দেখে, তারপর ঠিক করে।", w: ["80: web page", "443: তালা দেওয়া web page", "বাকি সব: বন্ধ"] },
        { t: "নিয়ম", say: "প্রতিটি দরজার জন্য আমরা একটি নিয়ম লিখি। সেটি বলে: যে আমার সর্বজনীন ঠিকানার আশি নম্বর দরজায় আসে, সে যাবে ভেতরের server-এর আশি নম্বর দরজায়। অতিথি কখনও ভেতরের ঠিকানা জানতে পারে না। একে বলে port forwarding।", w: ["203.0.113.1 : 80", "192.168.1.100 : 80"] },
        { t: "সাবধান থাকুন", say: "প্রতিটি খোলা দরজা দিয়ে খারাপ অতিথিও আসতে পারে। তাই শুধু যে দরজা সত্যিই দরকার সেটিই খুলুন। Router বা server চালানোর দরজা কখনও খুলবেন না। Server-কে হালনাগাদ রাখুন। আর দরকার ফুরোলে দরজাটি আবার বন্ধ করুন।", w: ["শুধু দরকারি দরজা খুলুন", "Telnet খুলবেন না", "Server হালনাগাদ রাখুন"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে আমরা ল্যাব তেতাল্লিশের server-এর বাঁধা ঠিকানাটি সরাব। তখন বাইরের কেউ সেখানে পৌঁছাবে না। তারপর আশি নম্বর দরজা খুলব, আর এরপর চারশো তেতাল্লিশ নম্বর। ভেতরের PC-দের তবু বাইরে যেতে পারতে হবে।", w: ["Static NAT সরান: বন্ধ", "80 নম্বর দরজা খুলুন", "443 নম্বর দরজা খুলুন", "PC-রা এখনও বাইরে যায়"] }
      ],
      steps: [
        { t: "ল্যাব 43-এর নেটওয়ার্ক খুলুন", do: ["43-nat.pkt ফাইলটি খুলুন।", "এটি নতুন নামে সেভ করুন, যেমন 44-port-forwarding.pkt।"], why: "PAT আগে থেকেই চালু। ভেতরের সবাই 203.0.113.1 ঠিকানাটি ভাগ করে।" },
        { t: "বাঁধা ঠিকানা সরান", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "ল্যাব 43-এ server-এর নিজের একটি পুরো সর্বজনীন ঠিকানা ছিল। তাতে তার সব দরজা খোলা ছিল। এখন আমাদের কাছে শুধু router-এর একটি ঠিকানা।" },
        { t: "দরজা বন্ধ", do: ["PC2-তে Web Browser খুলুন।", "http://203.0.113.1 লিখে Go-তে ক্লিক করুন।"], why: "Server Reset Connection। Router-এর কাছে 80 নম্বর দরজার কোনো নিয়ম নেই, তাই কেউ খোলে না।", say: ["203.0.113.1-এর web page চাই।", "এটি তোমার জন্য।", "এখানে কোনো web page নেই।"] },
        { t: "80 নম্বর দরজা খুলুন", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "লাইনটি বাঁ থেকে ডানে পড়ুন: tcp, ভেতরের server, তার 80 নম্বর দরজা, তারপর সর্বজনীন ঠিকানা আর বাইরের 80 নম্বর দরজা।" },
        { t: "Web page খুলল", do: ["PC2-তে আবার Go-তে ক্লিক করুন।"], why: "PC2 ভাবে সে router-এর সঙ্গে কথা বলছে। আসলে উত্তর দেয় Server0। PC2 কখনও 192.168.1.100 ঠিকানাটি দেখে না।", say: ["203.0.113.1-এর web page চাই।", "এটি তোমার জন্য।", "80 নম্বর দরজা? সেটি Server0-র।", "Server0, এটি তোমার জন্য।", "এই যে page।", "PC2-র কাছে ফেরত।", "প্রেরকের জায়গায় আমি নিজের ঠিকানা লিখি।", "এই যে আপনার page।"] },
        { t: "অন্য দরজাটি এখনও বন্ধ", do: ["PC2-র browser-এ https://203.0.113.1 লিখুন।"], why: "https দিলে browser যায় 443 নম্বর দরজায়। সেটি আমরা এখনও খুলিনি। একটি নিয়ম একটি দরজাই খোলে।" },
        { t: "443 নম্বর দরজা খুলুন", do: ["Router0-তে কমান্ডগুলো লিখুন।"], why: "নিয়ম একই, শুধু নম্বর আলাদা। 443 নম্বর দরজাটি আপনি অন্য server-এও পাঠাতে পারতেন।" },
        { t: "তালা দেওয়া page খুলল", do: ["PC2-তে আবার Go-তে ক্লিক করুন।"], why: "এখন দুটি দরজাই চলে। বাকি সব, যেমন Telnet, এখনও বন্ধ।", say: ["তালা দেওয়া page চাই।", "এটি তোমার জন্য।", "443 নম্বর দরজা? সেটিও Server0-র।", "Server0, এটি তোমার জন্য।", "এই যে page, তালা দেওয়া।", "PC2-র কাছে ফেরত।", "প্রেরকের জায়গায় আমি নিজের ঠিকানা লিখি।", "এই যে আপনার page।"] },
        { t: "ভেতরের লোক এখনও বাইরে যায়", do: ["PC0 থেকে Server1-কে ping করুন।"], why: "PAT আর port forwarding একটি ঠিকানাতেই একসঙ্গে থাকে। প্রথম বার্তাটি হারিয়েছে, কারণ ডিভাইসগুলিকে আগে একে অন্যকে খুঁজতে হয়েছে।" },
        { t: "Table দেখুন", do: ["Router0-তে কমান্ডটি লিখুন।"], why: "ড্যাশ দেওয়া দুটি লাইন আমাদের খোলা দরজা। শেষ লাইনটি একজন আসল অতিথি: 192.0.2.10 এখন 80 নম্বর দরজায়। icmp লাইনগুলি PC0-র ping।" }
      ],
      fix: [["Page খোলে না", "আগে ভেতরে পরীক্ষা করুন: PC0-তে http://192.168.1.100 খুলুন। সেটি চললে Router0-র নিয়মটি দেখুন।"], ["Router নিয়মটি নেয় না", "আগে এই server-এর পুরোনো নিয়মটি সরান, লাইনের আগে no লিখে।"], ["ভেতরে চলে, বাইরে চলে না", "দুটি পোর্টে ip nat inside আর ip nat outside দেখুন। আর বাইরে থেকে সর্বজনীন ঠিকানাই লিখুন।"], ["আপনি দুটি web server চালাতে চান", "দ্বিতীয়টিকে বাইরে অন্য দরজা দিন, যেমন 8080, আর সেটি দ্বিতীয় server-এর 80 নম্বর দরজায় পাঠান।"]],
      quiz: ["আপনি ভেতরের দুটি web server খুলতে চান, কিন্তু সর্বজনীন ঠিকানা একটিই। কীভাবে?", "বাইরে দুটি আলাদা দরজা নিন। যেমন 80 যাবে প্রথম server-এ আর 8080 যাবে দ্বিতীয়টিতে।"],
      test: [
        { q: "সাধারণ web page কোন দরজা নেয়?", o: ["23", "80", "443"], w: "http আসে 80 নম্বর দরজায়, https আসে 443 নম্বরে।" },
        { q: "PC2 server-এর কোন ঠিকানা দেখে?", o: ["203.0.113.1", "192.168.1.100", "192.168.1.1"], w: "Router ভেতরের ঠিকানা লুকিয়ে রাখে।" },
        { q: "শুধু 80 নম্বর দরজা খোলা। https-এর কী হয়?", o: ["সেটিও খোলে", "ধীরে খোলে", "খোলে না"], w: "প্রতিটি দরজার নিজের নিয়ম লাগে।" },
        { q: "নতুন নিয়ম কোন ডিভাইসে লেখেন?", o: ["PC2", "Router0", "Switch0"], w: "কিনারার router ঠিক করে কে ভেতরে আসবে।" },
        { q: "কোন দরজা ইন্টারনেটে খোলা উচিত নয়?", o: ["Telnet, 23", "আপনার দোকানের web page", "কোনোটি নয়, সব খুলুন"], w: "Telnet দিয়ে অচেনা কেউ আপনার ডিভাইস চালানোর চেষ্টা করতে পারে।" }
      ],
      ask: [
        ["Port forwarding কী?", "একটি static PAT entry। সর্বজনীন ঠিকানার একটি পোর্টে আসা traffic ভেতরের একটি বাঁধা ঠিকানা আর পোর্টে যায়।"],
        ["Static NAT আর port forwarding-এর পার্থক্য কী?", "Static NAT ডিভাইসকে সব পোর্ট সহ পুরো একটি সর্বজনীন ঠিকানা দেয়। Port forwarding শুধু বাছাই করা পোর্ট এগিয়ে দেয়, তাই অনেক server এক ঠিকানা ভাগ করতে পারে।"],
        ["বাইরের আর ভেতরের পোর্ট কি আলাদা হতে পারে?", "হ্যাঁ। যেমন ip nat inside source static tcp 192.168.1.100 80 203.0.113.1 8080। তখন অতিথিরা ঠিকানার পরে :8080 লেখে।"],
        ["ভেতর থেকে সর্বজনীন ঠিকানা প্রায়ই কেন চলে না?", "Packet বাইরে গিয়ে সঙ্গে সঙ্গে ভেতরে ফিরতে চায়। এর জন্য hairpin NAT বা NAT loopback লাগে, আর সব router তা পারে না। ভেতরের ঠিকানার একটি DNS entry-ও কাজ দেয়।"],
        ["ঝুঁকি কী কী?", "সেবাটি গোটা পৃথিবীর জন্য খোলা থাকে। আক্রমণকারীরা সব ঠিকানা খুঁজে দেখে। এটি হালনাগাদ রাখুন, DMZ-তে রাখুন, কে আসতে পারে তা বেঁধে দিন, বা এর বদলে VPN নিন।"],
        ["UPnP কী?", "এটি দিয়ে program নিজেই বাড়ির router-এ পোর্ট খোলে। এটি সুবিধাজনক, কিন্তু খারাপ software-ও তা করতে পারে। অনেকে এটি বন্ধ রাখে।"]
      ]
    }
  };
}
