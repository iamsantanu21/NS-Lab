{
  const FULL = ["Switch0", "Switch1", "PC0", "PC1", "PC2", "PC3", "link", "PC0.ip", "PC1.ip", "PC2.ip", "PC3.ip"];
  const M1 = "00E0.8F8D.2BE8", M3 = "000A.4140.E692", B = "192.168.1.2", E = "192.168.1.4";
  window.LAB = {
    title: "VTP and DTP",
    goal: "Let two switches agree on a trunk, and let one switch send its VLAN list to the other. See also why this can be dangerous.",
    example: "The main office writes a list of all rooms and sends a copy to every branch. When the main office removes a room from the list, it is gone in every branch.",
    need: "The finished network of Lab 22. No new device",
    file: "23-vtp-dtp.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Switch1: { x: 460, y: 104, kind: "switch" },
      PC0: { x: 100, y: 186, ip: "192.168.1.1", mac: "00D0.FFD4.0303" }, PC1: { x: 250, y: 186, ip: B, mac: M1 },
      PC2: { x: 390, y: 186, ip: "192.168.1.3", mac: "000A.4190.DC5B" }, PC3: { x: 540, y: 186, ip: E, mac: M3 }
    },
    links: [["PC0", "Switch0"], ["PC1", "Switch0"], ["PC2", "Switch1"], ["PC3", "Switch1"], ["Switch0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "In Lab 22 we typed the same VLANs on two switches. That was easy. But a big company has fifty switches. Do you want to type every new VLAN fifty times? You would be tired, and one day you would make a mistake.", w: ["2 switches: easy", "50 switches?"],
        draw: [{ k: "row", x: 200, y: 100, t: 0, at: 1 }, { k: "row", x: 200, y: 175, no: true, t: 1, at: 5 }, { k: "sw", x: 130, y: 290, t: "Switch0", at: 5.5 }, { k: "sw", x: 320, y: 290, t: "Switch1", at: 6 }, { k: "sw", x: 510, y: 290, t: "Switch49", at: 6.5 }] },
      { t: "The list from the main office", say: "A bank has a main office and many branches. The main office writes one list of all rooms. It sends a copy to every branch. The branches only read the list. They may not change it. So everybody has the same list.", w: ["Main office", "Branch", "The list"],
        draw: [{ k: "house", x: 130, y: 190, t: 0, z: 1.1, at: .4 }, { k: "house", x: 510, y: 190, t: 1, z: 1.1, at: 1.5 }, { k: "go", x: 200, y: 180, x2: 440, y2: 180, icon: "letter", at: 6 }, { k: "text", x: 320, y: 140, t: 2, at: 6 }] },
      { t: "VTP: one list for all", say: "VTP does the same with VLANs. One switch is the server. There we make and delete the VLANs. The other switches are clients. They take the list over the trunk. All switches must have the same group name, the domain.", w: ["Server: writes the list", "Client: only copies it", "Same domain name"],
        draw: [{ k: "row", x: 170, y: 100, t: 0, at: 3 }, { k: "row", x: 170, y: 185, t: 1, at: 8 }, { k: "row", x: 170, y: 270, t: 2, at: 12 }] },
      { t: "DTP: shall we make a trunk?", say: "VTP needs a trunk. With DTP, two ports can agree on it alone. A port in the mode desirable asks: shall we make a trunk? A port in the mode auto never asks, but it says yes. When both are auto, nobody asks, and there is no trunk.", w: ["Shall we make a trunk?", "Yes!", "auto + auto: no trunk"],
        draw: [{ k: "sw", x: 130, y: 190, t: "Switch0", at: .3 }, { k: "sw", x: 510, y: 190, t: "Switch1", at: .5 }, { k: "say", x: 150, y: 110, t: 0, at: 6 }, { k: "say", x: 510, y: 110, t: 1, at: 11 }, { k: "line", x: 195, y: 190, x2: 445, y2: 190, at: 12 }, { k: "row", x: 200, y: 310, no: true, t: 2, at: 14 }] },
      { t: "The danger", say: "Every change makes a counter bigger, the revision number. The list with the bigger number wins. So imagine an old switch from another place. It has a bigger number and an empty list. You connect it, and all your VLANs disappear. This has really happened in companies.", w: ["Our list: number 6", "Old switch: number 40, empty", "Bigger number wins"],
        draw: [{ k: "row", x: 150, y: 110, t: 0, at: 4 }, { k: "row", x: 150, y: 195, no: true, t: 1, at: 9 }, { k: "text", x: 320, y: 290, t: 2, at: 12 }] },
      { t: "Our plan", say: "We let the ports agree on a trunk, make one server and one client, and send a new VLAN. Then we delete one and see the danger. At the end we make it safe.", w: ["Trunk with DTP", "VTP: server and client", "Send and delete a VLAN", "Make it safe"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 22", img: "01-open", hi: [15, 240, 360, 245], show: FULL, do: ["Open your file from Lab 22.", "Choose File, Save As and give it a new name."], why: "Two switches, four PCs, and VLAN 10 and 20 on both switches. The cable between them is a trunk." },
      { t: "Set the cable back to automatic", img: "02-auto", hi: [416, 177, 446, 235], show: FULL, do: ["Type the first four commands on Switch1.", "Then type them on Switch0, and look at the port."], cmd: "configure terminal\ninterface gig0/1\nno switchport mode\nend\nshow interfaces gig0/1 switchport", why: "Administrative Mode is dynamic auto: I do not ask, but I say yes. Now both sides wait, and nobody asks. So the Operational Mode is static access. There is no trunk." },
      { t: "One side asks", img: "03-ask", hi: [416, 219, 640, 391], show: FULL, do: ["Type the commands on Switch0. Change nothing on Switch1.", "Wait half a minute before the last command."], cmd: "configure terminal\ninterface gig0/1\nswitchport mode dynamic desirable\nend\nshow interfaces trunk", why: "Switch0 asks, Switch1 says yes. The trunk is there. The letter n before 802.1q means negotiated: the two switches agreed on it." },
      { t: "Make Switch0 the VTP server", img: "04-server", hi: [416, 191, 540, 403], show: FULL, do: ["Type the commands."], cmd: "configure terminal\nvtp domain LAB\nvtp mode server\nvtp password labword\nend\nshow vtp status", why: "Every switch is a server at the start. The domain is the name of our group. Look at the last lines: 7 VLANs, and the revision number is 4." },
      { t: "Make Switch1 the client", img: "05-client", hi: [416, 443, 446, 135], show: FULL, do: ["Type the commands on Switch1."], cmd: "configure terminal\nvtp domain LAB\nvtp mode client\nvtp password labword\nend", why: "Domain name already set to LAB. We did not type it before. Switch0 has already sent it over the trunk. The password must be the same on both." },
      { t: "Make a new VLAN on Switch0", img: "06-new-vlan", hi: [416, 499, 446, 79], show: FULL, do: ["Type the commands only on Switch0."], cmd: "configure terminal\nvlan 30\nname GUEST\nend", why: "A VLAN for guests. We type it one time, on the server." },
      { t: "It is already on Switch1", img: "07-arrived", hi: [416, 373, 570, 193], show: FULL, do: ["Open Switch1 and type the command."], cmd: "show vlan brief", why: "VLAN 30, GUEST, is in the list. Nobody typed it here. But look: it has no ports. VTP sends the names of the rooms. Which port belongs to which room, you still set on each switch." },
      { t: "The client may not change the list", img: "08-not-allowed", hi: [416, 499, 480, 79], show: FULL, do: ["Try to make a VLAN on Switch1."], cmd: "configure terminal\nvlan 40\nend", why: "Not allowed when the device is in client mode. This is good. There is one list, and only one place to change it." },
      { t: "The revision number", img: "09-revision", hi: [416, 373, 540, 221], show: FULL, do: ["Type the command on Switch1."], cmd: "show vtp status", why: "The number was 4. Now it is 6: one step for the new VLAN, one step for its name. Switch1 has the same number as Switch0, so its list is new." },
      { t: "Delete one VLAN, lose it everywhere", img: "10-gone", hi: [416, 387, 570, 179], show: FULL, do: ["Type the first three commands on Switch0.", "Type the last command on Switch1."], cmd: "configure terminal\nno vlan 20\nend\nshow vlan brief", why: "VLAN 20 is gone on Switch1 too. Port Fa0/2 is not in the list any more, and its light is orange. PC1 and PC3 have no network. One wrong command, and a whole team stops working." },
      { t: "Bring it back and make it safe", img: "11-fixed", hi: [416, 345, 446, 277], show: FULL, do: ["Make VLAN 20 again on Switch0.", "Type the commands for Gig0/1 on both switches."], cmd: "configure terminal\nvlan 20\nname OFFICE\nend\nconfigure terminal\ninterface gig0/1\nswitchport mode trunk\nswitchport nonegotiate\nend\nwrite memory", why: "A fixed trunk is better than an automatic one. nonegotiate switches DTP off. So nobody can connect a computer and ask your switch for a trunk." },
      { t: "Test the office team", img: "12-ping", hi: [420, 207, 446, 197], show: FULL, do: ["Wait until all lights are green.", "Ping PC3 from PC1."], cmd: "ping 192.168.1.4", why: "VLAN 20 is back on both switches, and we typed it only on one. The ports remembered their VLAN number the whole time.",
        flow: [["PC1", "Switch0", "ICMP", "PC3, are you there?", "req", ["PC1", "PC3"], [M1, M3, 128, B, E]], ["Switch0", "Switch1", "ICMP", "I put on the label: VLAN 20.", "req", ["PC1", "PC3"], [M1, M3, 128, B, E, 20]], ["Switch1", "PC3", "ICMP", "VLAN 20 is on my list. Here it is.", "req", ["PC1", "PC3"], [M1, M3, 128, B, E]]] }
    ],
    fix: [["The new VLAN does not arrive on the other switch", "Check three things: the trunk with show interfaces trunk, the same domain name, and the same password. Capital and small letters count."], ["There is no trunk, although both ports are automatic", "Both are in the mode auto, and nobody asks. Set one side to dynamic desirable, or better both sides to trunk."], ["You cannot make a VLAN on a switch", "It is a VTP client. Make the VLAN on the server."]],
    quiz: ["Make Switch1 transparent with vtp mode transparent. Then make VLAN 40 on Switch0 and VLAN 50 on Switch1. Which switch has which VLAN?", "VLAN 40 is only on Switch0, and VLAN 50 is only on Switch1. A transparent switch keeps its own list and does not take the list of the server."],
    test: [
      { q: "What does VTP do?", o: ["It sends the VLAN list to other switches", "It gives addresses to PCs", "It makes the cable faster"], a: 0, w: "One list, many copies." },
      { q: "Both ports are in the mode dynamic auto. What happens?", o: ["A trunk is made", "No trunk is made", "The switch restarts"], a: 1, w: "Both wait, and nobody asks." },
      { q: "On which switch can you make a VLAN?", o: ["Only on a client", "On none", "On a server"], a: 2, w: "A client only copies the list." },
      { q: "Which VLAN list wins in VTP?", o: ["The one with the higher revision number", "The longest one", "The one of the newest switch"], a: 0, w: "So an old switch can be dangerous." },
      { q: "What does switchport nonegotiate do?", o: ["It deletes all VLANs", "It switches the port off", "It switches DTP off"], a: 2, w: "The port does not ask and does not answer." }
    ],
    ask: [
      ["What are the VTP modes?", "Server, client and transparent. A server can change the VLAN list. A client only copies it. A transparent switch keeps its own list and passes the messages on. Version 3 also has the mode off."],
      ["Which DTP modes make a trunk together?", "Desirable with desirable, desirable with auto, and trunk with auto, desirable or trunk. Auto with auto makes no trunk."],
      ["Why can VTP be dangerous?", "A switch with the same domain and password but a higher revision number can overwrite all VLANs. Many companies use the mode transparent for this reason."],
      ["How do you set the revision number back to 0?", "Change the switch to transparent mode and back, or change the domain name. Do this before you connect a used switch."],
      ["Why do we switch DTP off?", "An attacker could connect a computer, ask for a trunk and reach all VLANs. This is called VLAN hopping. So we use fixed modes and nonegotiate."]
    ],
    hi: {
      title: "VTP और DTP", goal: "दो switch को आपस में trunk तय करने दें, और एक switch से VLAN की सूची दूसरे तक भेजें। साथ ही देखें कि इसमें ख़तरा क्या है।",
      example: "मुख्य दफ़्तर सारे कमरों की एक सूची बनाता है और हर शाखा को उसकी कॉपी भेजता है। मुख्य दफ़्तर सूची से एक कमरा हटाए, तो वह हर शाखा में हट जाता है।", need: "Lab 22 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 22 में हमने वही VLAN दो switch पर लिखे थे। वह आसान था। पर बड़ी कंपनी में पचास switch होते हैं। क्या आप हर नया VLAN पचास बार लिखेंगे? आप थक जाएँगे, और एक दिन ग़लती भी होगी।", w: ["2 switch: आसान", "50 switch?"] },
        { t: "मुख्य दफ़्तर की सूची", say: "एक बैंक का एक मुख्य दफ़्तर है और कई शाखाएँ। मुख्य दफ़्तर सारे कमरों की एक सूची लिखता है। वह हर शाखा को कॉपी भेजता है। शाखाएँ सूची सिर्फ़ पढ़ती हैं। वे उसे बदल नहीं सकतीं। इसलिए सबके पास एक ही सूची रहती है।", w: ["मुख्य दफ़्तर", "शाखा", "सूची"] },
        { t: "VTP: सबके लिए एक सूची", say: "VTP यही काम VLAN के साथ करता है। एक switch server होता है। वहीं हम VLAN बनाते और मिटाते हैं। बाक़ी switch client होते हैं। वे trunk से सूची ले लेते हैं। सारे switch में समूह का नाम एक जैसा होना चाहिए। उसे domain कहते हैं।", w: ["Server: सूची लिखता है", "Client: सिर्फ़ कॉपी करता है", "एक ही domain नाम"] },
        { t: "DTP: क्या हम trunk बनाएँ?", say: "VTP को trunk चाहिए। DTP से दो पोर्ट यह ख़ुद तय कर सकते हैं। Desirable mode वाला पोर्ट पूछता है: क्या हम trunk बनाएँ? Auto mode वाला पोर्ट कभी नहीं पूछता, पर हाँ कह देता है। दोनों auto हों, तो कोई नहीं पूछता, और trunk नहीं बनता।", w: ["क्या हम trunk बनाएँ?", "हाँ!", "auto + auto: trunk नहीं"] },
        { t: "ख़तरा", say: "हर बदलाव से एक गिनती बढ़ती है। उसे revision number कहते हैं। जिस सूची का नंबर बड़ा, वही जीतती है। अब सोचिए, किसी और जगह से एक पुराना switch आया। उसका नंबर बड़ा है और सूची ख़ाली। आपने उसे जोड़ा, और आपके सारे VLAN ग़ायब। कंपनियों में ऐसा सच में हुआ है।", w: ["हमारी सूची: नंबर 6", "पुराना switch: नंबर 40, ख़ाली", "बड़ा नंबर जीतता है"] },
        { t: "हमारी योजना", say: "हम पोर्ट को trunk तय करने देंगे, एक server और एक client बनाएँगे, और नया VLAN भेजेंगे। फिर एक VLAN मिटाकर ख़तरा देखेंगे। अंत में इसे सुरक्षित करेंगे।", w: ["DTP से trunk", "VTP: server और client", "VLAN भेजें और मिटाएँ", "इसे सुरक्षित करें"] }
      ],
      steps: [
        { t: "Lab 22 का नेटवर्क खोलें", do: ["Lab 22 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "दो switch, चार PC, और दोनों switch पर VLAN 10 और 20। बीच की केबल trunk है।" },
        { t: "केबल को वापस automatic करें", do: ["पहली चार कमांड Switch1 पर लिखें।", "फिर उन्हें Switch0 पर लिखें, और पोर्ट देखें।"], why: "Administrative Mode है dynamic auto: मैं पूछता नहीं, पर हाँ कह देता हूँ। अब दोनों तरफ़ इंतज़ार है और कोई नहीं पूछता। इसलिए Operational Mode है static access। Trunk नहीं है।" },
        { t: "एक तरफ़ से पूछें", do: ["कमांड Switch0 पर लिखें। Switch1 पर कुछ न बदलें।", "आख़िरी कमांड से पहले आधा मिनट रुकें।"], why: "Switch0 पूछता है, Switch1 हाँ कहता है। Trunk बन गया। 802.1q के पहले n का मतलब है negotiated: दोनों switch ने इसे आपस में तय किया।" },
        { t: "Switch0 को VTP server बनाएँ", do: ["कमांड लिखें।"], why: "शुरू में हर switch server होता है। Domain हमारे समूह का नाम है। आख़िरी लाइनें देखें: 7 VLAN हैं, और revision number 4 है।" },
        { t: "Switch1 को client बनाएँ", do: ["Switch1 पर कमांड लिखें।"], why: "लिखा है कि domain का नाम पहले से LAB है। हमने उसे यहाँ नहीं लिखा था। Switch0 ने उसे trunk से पहले ही भेज दिया। Password दोनों पर एक जैसा होना चाहिए।" },
        { t: "Switch0 पर नया VLAN बनाएँ", do: ["कमांड सिर्फ़ Switch0 पर लिखें।"], why: "मेहमानों के लिए एक VLAN। हम उसे एक ही बार लिखते हैं, server पर।" },
        { t: "वह Switch1 पर पहुँच चुका है", do: ["Switch1 खोलें और कमांड लिखें।"], why: "VLAN 30, GUEST, सूची में है। यहाँ किसी ने उसे नहीं लिखा। पर देखिए: उसमें कोई पोर्ट नहीं है। VTP कमरों के नाम भेजता है। कौन-सा पोर्ट किस कमरे का है, यह हर switch पर ख़ुद लिखना पड़ता है।" },
        { t: "Client सूची नहीं बदल सकता", do: ["Switch1 पर एक VLAN बनाने की कोशिश करें।"], why: "Client mode में इसकी अनुमति नहीं है। यह अच्छा है। सूची एक है, और उसे बदलने की जगह भी एक है।" },
        { t: "Revision number", do: ["Switch1 पर कमांड लिखें।"], why: "नंबर 4 था। अब 6 है: एक क़दम नए VLAN का, एक क़दम उसके नाम का। Switch1 का नंबर Switch0 जितना ही है, यानी उसकी सूची नई है।" },
        { t: "एक जगह मिटाएँ, हर जगह ग़ायब", do: ["पहली तीन कमांड Switch0 पर लिखें।", "आख़िरी कमांड Switch1 पर लिखें।"], why: "VLAN 20 Switch1 से भी चला गया। पोर्ट Fa0/2 अब सूची में नहीं है, और उसकी बत्ती नारंगी है। PC1 और PC3 का नेटवर्क बंद है। एक ग़लत कमांड, और पूरी टीम का काम रुक गया।" },
        { t: "उसे वापस लाएँ और सुरक्षित करें", do: ["Switch0 पर VLAN 20 फिर बनाएँ।", "Gig0/1 वाली कमांड दोनों switch पर लिखें।"], why: "पक्का trunk, automatic trunk से बेहतर है। nonegotiate DTP को बंद कर देता है। तब कोई अपना कंप्यूटर जोड़कर आपके switch से trunk नहीं माँग सकता।" },
        { t: "Office टीम की जाँच", do: ["सारी बत्तियाँ हरी होने तक रुकें।", "PC1 से PC3 को ping करें।"], why: "VLAN 20 दोनों switch पर वापस है, जबकि हमने उसे एक ही पर लिखा। पोर्ट को अपना VLAN नंबर पूरे समय याद था।", say: ["PC3, क्या आप वहाँ हैं?", "मैं लेबल लगाता हूँ: VLAN 20।", "VLAN 20 मेरी सूची में है। यह लीजिए।"] }
      ],
      fix: [["नया VLAN दूसरे switch पर नहीं पहुँचता", "तीन चीज़ें जाँचें: show interfaces trunk से trunk, एक जैसा domain नाम, और एक जैसा password। छोटे और बड़े अक्षर अलग गिने जाते हैं।"], ["दोनों पोर्ट automatic हैं, फिर भी trunk नहीं है", "दोनों auto mode में हैं, और कोई नहीं पूछता। एक तरफ़ dynamic desirable करें, या बेहतर है कि दोनों तरफ़ trunk करें।"], ["एक switch पर VLAN नहीं बनता", "वह VTP client है। VLAN server पर बनाएँ।"]],
      quiz: ["vtp mode transparent से Switch1 को transparent बनाएँ। फिर Switch0 पर VLAN 40 और Switch1 पर VLAN 50 बनाएँ। किस switch पर कौन-सा VLAN है?", "VLAN 40 सिर्फ़ Switch0 पर है, और VLAN 50 सिर्फ़ Switch1 पर। Transparent switch अपनी सूची रखता है और server की सूची नहीं लेता।"],
      test: [
        { q: "VTP क्या करता है?", o: ["VLAN की सूची दूसरे switch को भेजता है", "PC को पते देता है", "केबल को तेज़ करता है"], w: "एक सूची, कई कॉपी।" },
        { q: "दोनों पोर्ट dynamic auto mode में हैं। क्या होगा?", o: ["Trunk बनेगा", "Trunk नहीं बनेगा", "Switch फिर से चालू होगा"], w: "दोनों इंतज़ार करते हैं, कोई नहीं पूछता।" },
        { q: "VLAN किस switch पर बना सकते हैं?", o: ["सिर्फ़ client पर", "किसी पर नहीं", "Server पर"], w: "Client सिर्फ़ सूची की कॉपी करता है।" },
        { q: "VTP में कौन-सी VLAN सूची जीतती है?", o: ["जिसका revision number बड़ा है", "जो सबसे लंबी है", "जो सबसे नए switch की है"], w: "इसलिए पुराना switch ख़तरनाक हो सकता है।" },
        { q: "switchport nonegotiate क्या करता है?", o: ["सारे VLAN मिटाता है", "पोर्ट बंद करता है", "DTP बंद करता है"], w: "पोर्ट न पूछता है, न जवाब देता है।" }
      ],
      ask: [
        ["VTP के mode कौन-से हैं?", "Server, client और transparent। Server VLAN सूची बदल सकता है। Client सिर्फ़ कॉपी करता है। Transparent switch अपनी सूची रखता है और संदेश आगे भेज देता है। Version 3 में off mode भी है।"],
        ["कौन-से DTP mode मिलकर trunk बनाते हैं?", "Desirable के साथ desirable, desirable के साथ auto, और trunk के साथ auto, desirable या trunk। Auto के साथ auto से trunk नहीं बनता।"],
        ["VTP ख़तरनाक क्यों हो सकता है?", "वही domain और password, पर बड़े revision number वाला switch सारे VLAN के ऊपर अपनी सूची लिख सकता है। इसलिए कई कंपनियाँ transparent mode रखती हैं।"],
        ["Revision number को वापस 0 कैसे करते हैं?", "Switch को transparent mode में डालकर वापस लाएँ, या domain का नाम बदलें। पुराना switch जोड़ने से पहले यह ज़रूर करें।"],
        ["हम DTP बंद क्यों करते हैं?", "कोई हमलावर कंप्यूटर जोड़कर trunk माँग सकता है और सारे VLAN तक पहुँच सकता है। इसे VLAN hopping कहते हैं। इसलिए हम पक्का mode और nonegotiate रखते हैं।"]
      ]
    },
    bn: {
      title: "VTP আর DTP", goal: "দুটি switch-কে নিজেরা trunk ঠিক করতে দিন, আর এক switch থেকে VLAN-এর তালিকা অন্যটিতে পাঠান। এতে বিপদ কোথায়, তাও দেখুন।",
      example: "প্রধান অফিস সব ঘরের একটি তালিকা লেখে আর প্রতিটি শাখায় তার কপি পাঠায়। প্রধান অফিস তালিকা থেকে একটি ঘর বাদ দিলে সব শাখা থেকেই তা বাদ যায়।", need: "Lab 22-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 22-এ আমরা একই VLAN দুটি switch-এ লিখেছি। সেটা সহজ ছিল। কিন্তু বড় কোম্পানিতে পঞ্চাশটি switch থাকে। প্রতিটি নতুন VLAN কি পঞ্চাশবার লিখবেন? আপনি ক্লান্ত হবেন, আর একদিন ভুলও হবে।", w: ["2টি switch: সহজ", "50টি switch?"] },
        { t: "প্রধান অফিসের তালিকা", say: "একটি ব্যাঙ্কের একটি প্রধান অফিস আর অনেক শাখা আছে। প্রধান অফিস সব ঘরের একটি তালিকা লেখে। প্রতিটি শাখায় তার কপি পাঠায়। শাখাগুলো তালিকা শুধু পড়ে। তারা তা বদলাতে পারে না। তাই সবার কাছে একই তালিকা থাকে।", w: ["প্রধান অফিস", "শাখা", "তালিকা"] },
        { t: "VTP: সবার জন্য এক তালিকা", say: "VTP একই কাজ করে VLAN নিয়ে। একটি switch হলো server। সেখানেই আমরা VLAN বানাই আর মুছি। বাকি switch হলো client। তারা trunk দিয়ে তালিকা নিয়ে নেয়। সব switch-এ দলের নাম একই হতে হবে। তাকে বলে domain।", w: ["Server: তালিকা লেখে", "Client: শুধু কপি করে", "একই domain নাম"] },
        { t: "DTP: আমরা কি trunk বানাব?", say: "VTP-র trunk লাগে। DTP দিয়ে দুটি পোর্ট নিজেরাই তা ঠিক করতে পারে। Desirable mode-এর পোর্ট জিজ্ঞেস করে: আমরা কি trunk বানাব? Auto mode-এর পোর্ট কখনও জিজ্ঞেস করে না, কিন্তু হ্যাঁ বলে। দুটিই auto হলে কেউ জিজ্ঞেস করে না, আর trunk হয় না।", w: ["আমরা কি trunk বানাব?", "হ্যাঁ!", "auto + auto: trunk নয়"] },
        { t: "বিপদ", say: "প্রতিটি বদলে একটি সংখ্যা বাড়ে। তাকে বলে revision number। যে তালিকার সংখ্যা বড়, সেটিই জেতে। এবার ভাবুন, অন্য জায়গা থেকে একটি পুরোনো switch এল। তার সংখ্যা বড়, কিন্তু তালিকা খালি। আপনি সেটি লাগালেন, আর আপনার সব VLAN উধাও। কোম্পানিতে এমন সত্যিই হয়েছে।", w: ["আমাদের তালিকা: সংখ্যা 6", "পুরোনো switch: সংখ্যা 40, খালি", "বড় সংখ্যা জেতে"] },
        { t: "আমাদের পরিকল্পনা", say: "পোর্টগুলোকে trunk ঠিক করতে দেব, একটি server আর একটি client বানাব, আর নতুন একটি VLAN পাঠাব। তারপর একটি মুছে বিপদটা দেখব। শেষে সব সুরক্ষিত করব।", w: ["DTP দিয়ে trunk", "VTP: server আর client", "VLAN পাঠান আর মুছুন", "সুরক্ষিত করুন"] }
      ],
      steps: [
        { t: "Lab 22-এর নেটওয়ার্ক খুলুন", do: ["Lab 22-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "দুটি switch, চারটি PC, আর দুটি switch-এই VLAN 10 আর 20। মাঝের কেবলটি trunk।" },
        { t: "কেবল আবার automatic করুন", do: ["প্রথম চারটি কমান্ড Switch1-এ লিখুন।", "তারপর Switch0-তে লিখুন, আর পোর্টটি দেখুন।"], why: "Administrative Mode হলো dynamic auto: আমি জিজ্ঞেস করি না, কিন্তু হ্যাঁ বলি। এখন দুই দিকই অপেক্ষা করছে, কেউ জিজ্ঞেস করছে না। তাই Operational Mode হলো static access। Trunk নেই।" },
        { t: "এক দিক জিজ্ঞেস করুক", do: ["কমান্ডগুলো Switch0-তে লিখুন। Switch1-এ কিছু বদলাবেন না।", "শেষ কমান্ডের আগে আধ মিনিট অপেক্ষা করুন।"], why: "Switch0 জিজ্ঞেস করে, Switch1 হ্যাঁ বলে। Trunk হয়ে গেছে। 802.1q-এর আগে n মানে negotiated: দুটি switch নিজেরা এটি ঠিক করেছে।" },
        { t: "Switch0-কে VTP server বানান", do: ["কমান্ডগুলো লিখুন।"], why: "শুরুতে প্রতিটি switch-ই server। Domain হলো আমাদের দলের নাম। শেষ লাইনগুলো দেখুন: 7টি VLAN আছে, আর revision number 4।" },
        { t: "Switch1-কে client বানান", do: ["Switch1-এ কমান্ডগুলো লিখুন।"], why: "লেখা আছে, domain-এর নাম আগে থেকেই LAB। আমরা এখানে তা লিখিনি। Switch0 আগেই trunk দিয়ে তা পাঠিয়েছে। Password দুটিতে একই হতে হবে।" },
        { t: "Switch0-তে নতুন VLAN বানান", do: ["কমান্ডগুলো শুধু Switch0-তে লিখুন।"], why: "অতিথিদের জন্য একটি VLAN। আমরা এটি একবারই লিখি, server-এ।" },
        { t: "এটি Switch1-এ পৌঁছে গেছে", do: ["Switch1 খুলে কমান্ডটি লিখুন।"], why: "VLAN 30, GUEST, তালিকায় আছে। এখানে কেউ তা লেখেনি। কিন্তু দেখুন: এতে কোনো পোর্ট নেই। VTP ঘরের নাম পাঠায়। কোন পোর্ট কোন ঘরের, তা প্রতিটি switch-এ নিজে লিখতে হয়।" },
        { t: "Client তালিকা বদলাতে পারে না", do: ["Switch1-এ একটি VLAN বানানোর চেষ্টা করুন।"], why: "Client mode-এ এর অনুমতি নেই। এটা ভালো। তালিকা একটি, আর তা বদলানোর জায়গাও একটি।" },
        { t: "Revision number", do: ["Switch1-এ কমান্ডটি লিখুন।"], why: "সংখ্যাটি ছিল 4। এখন 6: নতুন VLAN-এর জন্য এক ধাপ, তার নামের জন্য এক ধাপ। Switch1-এর সংখ্যা Switch0-র সমান, মানে তার তালিকা নতুন।" },
        { t: "এক জায়গায় মুছলে সব জায়গায় উধাও", do: ["প্রথম তিনটি কমান্ড Switch0-তে লিখুন।", "শেষ কমান্ডটি Switch1-এ লিখুন।"], why: "VLAN 20 Switch1 থেকেও চলে গেছে। পোর্ট Fa0/2 আর তালিকায় নেই, আর তার আলো কমলা। PC1 আর PC3-র নেটওয়ার্ক বন্ধ। একটি ভুল কমান্ড, আর গোটা দলের কাজ থেমে গেল।" },
        { t: "ফিরিয়ে আনুন আর সুরক্ষিত করুন", do: ["Switch0-তে VLAN 20 আবার বানান।", "Gig0/1-এর কমান্ডগুলো দুটি switch-এই লিখুন।"], why: "পাকা trunk automatic trunk-এর চেয়ে ভালো। nonegotiate DTP বন্ধ করে দেয়। তখন কেউ নিজের কম্পিউটার লাগিয়ে আপনার switch-এর কাছে trunk চাইতে পারে না।" },
        { t: "Office দলের পরীক্ষা", do: ["সব আলো সবুজ হওয়া পর্যন্ত অপেক্ষা করুন।", "PC1 থেকে PC3-কে ping করুন।"], why: "VLAN 20 দুটি switch-এই ফিরে এসেছে, যদিও আমরা একটিতেই লিখেছি। পোর্টগুলো নিজের VLAN নম্বর সারাক্ষণ মনে রেখেছিল।", say: ["PC3, আপনি কি আছেন?", "আমি লেবেল লাগাই: VLAN 20।", "VLAN 20 আমার তালিকায় আছে। এই নিন।"] }
      ],
      fix: [["নতুন VLAN অন্য switch-এ পৌঁছায় না", "তিনটি জিনিস দেখুন: show interfaces trunk দিয়ে trunk, একই domain নাম, আর একই password। বড় আর ছোট হাতের অক্ষর আলাদা ধরা হয়।"], ["দুটি পোর্টই automatic, তবু trunk নেই", "দুটিই auto mode-এ, আর কেউ জিজ্ঞেস করে না। এক দিকে dynamic desirable দিন, অথবা আরও ভালো, দুই দিকেই trunk দিন।"], ["একটি switch-এ VLAN বানানো যায় না", "এটি VTP client। VLAN server-এ বানান।"]],
      quiz: ["vtp mode transparent দিয়ে Switch1-কে transparent করুন। তারপর Switch0-তে VLAN 40 আর Switch1-এ VLAN 50 বানান। কোন switch-এ কোন VLAN আছে?", "VLAN 40 শুধু Switch0-তে, আর VLAN 50 শুধু Switch1-এ। Transparent switch নিজের তালিকা রাখে আর server-এর তালিকা নেয় না।"],
      test: [
        { q: "VTP কী করে?", o: ["VLAN-এর তালিকা অন্য switch-এ পাঠায়", "PC-কে ঠিকানা দেয়", "কেবল দ্রুত করে"], w: "একটি তালিকা, অনেক কপি।" },
        { q: "দুটি পোর্টই dynamic auto mode-এ। কী হবে?", o: ["Trunk হবে", "Trunk হবে না", "Switch আবার চালু হবে"], w: "দুটিই অপেক্ষা করে, কেউ জিজ্ঞেস করে না।" },
        { q: "কোন switch-এ VLAN বানানো যায়?", o: ["শুধু client-এ", "কোনোটিতেই নয়", "Server-এ"], w: "Client শুধু তালিকা কপি করে।" },
        { q: "VTP-তে কোন VLAN তালিকা জেতে?", o: ["যার revision number বড়", "যেটি সবচেয়ে লম্বা", "যেটি সবচেয়ে নতুন switch-এর"], w: "তাই পুরোনো switch বিপজ্জনক হতে পারে।" },
        { q: "switchport nonegotiate কী করে?", o: ["সব VLAN মুছে দেয়", "পোর্ট বন্ধ করে", "DTP বন্ধ করে"], w: "পোর্ট জিজ্ঞেসও করে না, উত্তরও দেয় না।" }
      ],
      ask: [
        ["VTP-র mode কী কী?", "Server, client আর transparent। Server VLAN তালিকা বদলাতে পারে। Client শুধু কপি করে। Transparent switch নিজের তালিকা রাখে আর বার্তা এগিয়ে দেয়। Version 3-এ off mode-ও আছে।"],
        ["কোন DTP mode মিলে trunk হয়?", "Desirable-এর সঙ্গে desirable, desirable-এর সঙ্গে auto, আর trunk-এর সঙ্গে auto, desirable বা trunk। Auto-র সঙ্গে auto হলে trunk হয় না।"],
        ["VTP কেন বিপজ্জনক হতে পারে?", "একই domain আর password, কিন্তু বড় revision number-এর switch সব VLAN-এর ওপর নিজের তালিকা লিখে দিতে পারে। তাই অনেক কোম্পানি transparent mode রাখে।"],
        ["Revision number আবার 0 কীভাবে করবেন?", "Switch-কে transparent mode-এ নিয়ে আবার ফিরিয়ে আনুন, অথবা domain-এর নাম বদলান। পুরোনো switch লাগানোর আগে এটি অবশ্যই করুন।"],
        ["আমরা DTP বন্ধ করি কেন?", "কোনো আক্রমণকারী কম্পিউটার লাগিয়ে trunk চাইতে পারে আর সব VLAN-এ পৌঁছে যেতে পারে। একে বলে VLAN hopping। তাই আমরা পাকা mode আর nonegotiate রাখি।"]
      ]
    }
  };
}
