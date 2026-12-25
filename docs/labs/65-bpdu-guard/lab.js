{
  const N = ["Switch0", "Switch1", "Switch2", "PC0", "PC1", "link"], D = [...N, "PC0.ip", "PC1.ip"], S = [...D, "Switch3"], P = [...S, "plug"];
  const A = "0001.6363.1E4B", B = "0000.0CB9.2C2B", IA = "192.168.1.10", IB = "192.168.1.20", LOW = [["Switch1", "Switch2"]], BAD = [["Switch3", "Switch1"]], GO = [A, B, 128, IA, IB], BACK = [B, A, 128, IB, IA], Q = ["PC0", "PC1"], R = ["PC1", "PC0"];
  window.LAB = {
    title: "BPDU Guard and Root Guard",
    goal: "A strange switch on a wall socket must not become the boss of the network.",
    example: "In a class the teacher leads. A new boy walks in and shouts: I am the teacher now! If nobody checks, everybody listens to him.",
    need: "The three switches of Lab 27 and one more 2960 switch",
    file: "65-bpdu-guard.pkt", audio: true, z: .74,
    nodes: { PC0: { x: 62, y: 186, ip: IA, mac: A }, Switch1: { x: 205, y: 160, kind: "switch" }, Switch0: { x: 350, y: 104, kind: "switch" }, Switch2: { x: 495, y: 160, kind: "switch" }, PC1: { x: 638, y: 186, ip: IB, mac: B }, Switch3: { x: 350, y: 188, kind: "switch" } },
    links: [["PC0", "Switch1"], ["Switch0", "Switch1"], ["Switch0", "Switch2"], ["Switch2", "Switch1"], ["PC1", "Switch2"], ["Switch3", "Switch1", "plug"]],
    idea: [
      { t: "Why do we need this?", say: "In Lab 27 the switches chose a boss, the root bridge. All ways in the network lead to this boss. But every switch may say: I want to be the boss. Even a cheap switch that somebody brings from home and plugs into a wall socket. Then the messages take a wrong way.", w: ["The root bridge is the boss", "Every switch may ask", "Wrong way for all"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2 }, { k: "row", x: 110, y: 200, t: 1, at: 9 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 16 }] },
      { t: "The false teacher", say: "Think of a class with a good teacher. A new boy walks in and shouts: I am the teacher now! Nobody asks for a paper, and everybody turns to him. From this moment he hears all questions, and the lesson is spoiled. The school needs a rule at the door.", w: ["Class", "I am the teacher now!", "Nobody checks"],
        draw: [{ k: "house", x: 510, y: 200, t: 0, z: 1.1, at: .3 }, { k: "say", x: 190, y: 90, t: 1, at: 4, end: 10 }, { k: "row", x: 60, y: 230, t: 2, no: true, at: 10.5 }] },
      { t: "How a switch becomes the boss", say: "Switches talk with small messages, called BPDU. In every BPDU stands a number, the priority. The smallest number wins. Our boss has 24577. A stranger sends a BPDU with a number near zero, and wins at once. No password is needed.", w: ["Our root", "Stranger", "24577", "1"],
        draw: [{ k: "sw", x: 130, y: 250, t: 0, at: .3 }, { k: "sw", x: 510, y: 250, t: 1, at: .5 }, { k: "text", x: 130, y: 140, t: 2, at: 9 }, { k: "text", x: 510, y: 140, t: 3, at: 13 }, { k: "go", icon: "letter", x: 430, y: 250, x2: 210, y2: 250, at: 14 }] },
      { t: "Root Guard", say: "Root Guard sits on a port behind which another switch may stand, but never the boss. The other switch may talk. But if it says, I am the boss, the port is blocked. When it stops saying that, the port opens again by itself.", w: ["You may talk", "You may not be the boss", "Opens again by itself"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 4 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 8 }, { k: "row", x: 110, y: 290, t: 2, at: 12 }] },
      { t: "BPDU Guard", say: "BPDU Guard is stricter. It belongs on a port for a PC. A PC never sends a BPDU. So if one arrives, there must be a switch, and the port is switched off at once. It stays off until a person looks at it and switches it on again.", w: ["Port for a PC", "A BPDU arrives", "Port off"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 3 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 10 }] },
      { t: "Our plan", say: "First we bring a strange switch and see how it becomes the boss. Then we try Root Guard on the port, and after that BPDU Guard. At the end our own boss is back, and the PCs still talk to each other.", w: ["A stranger becomes root", "Root Guard", "BPDU Guard", "Our root is back"],
        draw: [{ k: "row", y: 85, t: 0, no: true, at: .4 }, { k: "row", y: 162, t: 1, at: 5 }, { k: "row", y: 239, t: 2, at: 7.5 }, { k: "row", y: 316, t: 3, at: 10 }] }
    ],
    steps: [
      { t: "The network of Lab 27", img: "01-network", hi: [50, 175, 290, 360], show: D, wait: LOW, do: ["Open the file of Lab 27 and save it under a new name."], why: "Three switches in a triangle. Switch0 on top is the boss. One cable waits as a spare, so its light is orange." },
      { t: "A strange switch", img: "02-stranger", hi: [130, 405, 125, 70], show: S, wait: LOW, do: ["Place one more 2960 switch in the middle.", "Do not connect it yet."], why: "This is the switch that somebody brings from home." },
      { t: "It wants to be the boss", img: "03-conf", hi: [418, 445, 654, 92], show: S, wait: LOW, do: ["Open Switch3, CLI, and type the commands."], cmd: "enable\nconf t\nhostname Stranger\nspanning-tree mode rapid-pvst\nspanning-tree vlan 1 priority 0\nend\nshow spanning-tree", why: "Priority 0 is the smallest number that exists. It means: I want to win every time. There is no tree yet, because no cable is plugged in." },
      { t: "Who is the boss now?", img: "04-root", hi: [418, 405, 654, 48], show: S, wait: LOW, do: ["Look at Switch0 before we connect the stranger."], cmd: "enable\nshow spanning-tree", why: "This bridge is the root. Its priority is 24577. Remember this picture." },
      { t: "Plug it in", img: "05-plug", hi: [60, 325, 180, 145], show: P, wait: LOW, do: ["Take a cross-over cable.", "Connect Fa0/1 of Switch3 to Fa0/5 of Switch1 and wait for green."], why: "Fa0/5 stands for a wall socket in an office." },
      { t: "The boss is gone", img: "06-stolen", hi: [418, 391, 654, 64], show: P, wait: LOW, do: ["Type the same command on Switch0 again."], cmd: "show spanning-tree", why: "Above is the old answer, below the new one. Now the root has priority 1 and an address that we do not know. The way to it goes over Gi0/1. One cable was enough, nobody asked for a password.",
        flow: [["Switch3", "Switch1", "STP", "My number is 1. I am the boss.", "req", ["Switch3", "all switches", "BPDU, priority 1"]], ["Switch1", ["Switch0", "Switch2"], "STP", "New boss, number 1!", "req", ["Switch3", "all switches", "BPDU, priority 1"]]] },
      { t: "Set Root Guard", img: "07-rootguard", hi: [418, 153, 654, 148], show: P, wait: LOW, do: ["Open Switch1 and go to the port of the stranger."], cmd: "enable\nconf t\nint fa0/5\nspanning-tree guard root\nend\nshow spanning-tree inconsistentports\nshow spanning-tree", why: "The command is there, but nothing happens yet, and the stranger is still the root. In Packet Tracer the guard starts to work only when the port comes up new." },
      { t: "The guard wakes up", img: "08-blocked", hi: [418, 503, 654, 118], show: P, wait: [...LOW, ...BAD], do: ["Switch the port off and on again, then look."], cmd: "conf t\nint fa0/5\nshutdown\nno shutdown\nend\nshow spanning-tree\nshow spanning-tree inconsistentports", why: "Fa0/5 is BLK, blocked, and the list says Root Inconsistent. The root is 24577 again. The stranger may shout as much as it wants.",
        flow: [["Switch3", "Switch1", "STP", "I am the boss!", "req", ["Switch3", "all switches", "BPDU, priority 1"]], ["Switch1", "Switch3", "STP", "Not on this port. Blocked.", "rep", ["Switch1", "Switch3", "Root Guard"]]] },
      { t: "Now the stricter guard", img: "09-bpduguard", hi: [418, 137, 654, 176], show: P, wait: LOW, cut: BAD, do: ["Fa0/5 is really a port for a PC. So change it to BPDU Guard."], cmd: "conf t\nint fa0/5\nshutdown\nno spanning-tree guard\nswitchport mode access\nspanning-tree portfast\nspanning-tree bpduguard enable\nno shutdown\nend\nwrite", why: "The port comes up, one BPDU arrives, and the port is off again. Read the lines below: Received BPDU, putting 0/5 in err-disable state. The light is red." },
      { t: "Read the state", img: "10-status", hi: [418, 377, 654, 20], show: P, wait: LOW, cut: BAD, do: ["Look at the list of all ports."], cmd: "show int status", why: "Err-disabled means: the switch itself switched the port off, because something was wrong. The other free ports only say notconnect." },
      { t: "Our boss is back", img: "11-back", hi: [418, 405, 654, 48], show: P, wait: LOW, cut: BAD, do: ["Look at Switch0 again."], cmd: "show spanning-tree", why: "Above you see the time with the strange root, below our own root: This bridge is the root." },
      { t: "The PCs do not notice", img: "12-ping", hi: [420, 213, 634, 64], show: P, wait: LOW, cut: BAD, do: ["Send a ping from PC0 to PC1."], cmd: "ping 192.168.1.20", why: "Four answers. The way goes over Switch0, just as we planned it.",
        flow: [["PC0", "Switch1", "ICMP", "Are you there?", "req", Q, GO], ["Switch1", "Switch0", "ICMP", "Over the root, as always.", "req", Q, GO], ["Switch0", "Switch2", "ICMP", "On to Switch2.", "req", Q, GO], ["Switch2", "PC1", "ICMP", "This is for you.", "req", Q, GO], ["PC1", "Switch2", "ICMP", "I am here!", "rep", R, BACK]] },
      { t: "Switching it on is not enough", img: "13-again", hi: [418, 489, 654, 64], show: P, wait: LOW, cut: BAD, do: ["Switch the port on again while the stranger is still plugged in.", "Then save the file."], cmd: "conf t\nint fa0/5\nshutdown\nno shutdown\nend", why: "After a moment it is err-disabled again. So first take out the wrong cable, and only then type shutdown and no shutdown." }
    ],
    fix: [["The stranger does not become the root", "Check the priority on Switch3 with show spanning-tree. It must be 0, and the cable must be green."], ["Root Guard does nothing", "Type shutdown and no shutdown on the port. In Packet Tracer the guard works only after the port comes up new."], ["The port stays red, although the stranger is gone", "This is normal for err-disable. Type shutdown and then no shutdown on the port."], ["A port to one of our own switches went off", "You set BPDU Guard on the wrong port. It belongs only on ports for PCs, never on cables between switches."]],
    quiz: ["Behind port Gi0/2 stands a switch of another department. It may join, but never be the root. Which guard do you take?", "Root Guard. BPDU Guard would switch the port off at once, because every switch sends BPDUs. Root Guard lets the switch join and blocks only if it wants to be the root."],
    test: [
      { q: "Which switch becomes the root?", o: ["The one with the smallest priority number", "The newest one", "The one with the most cables"], a: 0, w: "If the numbers are the same, the smaller MAC address wins." },
      { q: "What does BPDU Guard do when a BPDU arrives?", o: ["It sends an answer", "It switches the port off", "It makes the port faster"], a: 1, w: "The port goes to err-disable." },
      { q: "Where does BPDU Guard belong?", o: ["On ports for PCs", "On cables between switches", "On the router"], a: 0, w: "A PC never sends BPDUs, a switch always does." },
      { q: "What does Root Guard do?", o: ["It chooses a new root", "It blocks a port if the other side wants to be the root", "It deletes VLANs"], a: 1, w: "The port opens by itself when the other side stops." },
      { q: "How do you repair an err-disabled port?", o: ["Remove the cause, then shutdown and no shutdown", "Only wait", "Buy a new switch"], a: 0, w: "If the cause is still there, the port goes off again." }
    ],
    ask: [
      ["What is the difference between BPDU Guard and Root Guard?", "BPDU Guard switches the port off when any BPDU arrives. Root Guard allows BPDUs, but blocks the port when a better BPDU arrives, one that would make the other side the root."],
      ["What is the difference between BPDU Guard and BPDU Filter?", "BPDU Guard reacts and disables the port. BPDU Filter simply does not send or read BPDUs. The filter can cause a loop, so use it with great care."],
      ["How do you turn on BPDU Guard for all PC ports at once?", "Use spanning-tree portfast bpduguard default in global configuration. It works on every port that runs PortFast."],
      ["How can an err-disabled port recover by itself?", "On real switches with errdisable recovery cause bpduguard and errdisable recovery interval. Without it a person has to use shutdown and no shutdown."],
      ["Why is a strange root dangerous?", "The traffic goes through the strange switch, so its owner can read it. The way can also be slow, and every change makes the network stop for a moment."],
      ["What priority should your own root have?", "A low one. The command spanning-tree vlan 1 root primary sets it for you, usually to 24576, or you type a number such as 4096 yourself. Make a second switch root secondary. Guards are still needed, because a stranger can also use 0 with a smaller MAC address."]
    ],
    hi: {
      title: "BPDU Guard और Root Guard", goal: "दीवार के सॉकेट पर लगा अजनबी switch नेटवर्क का मुखिया न बन सके।",
      example: "कक्षा में शिक्षक पढ़ाते हैं। एक नया लड़का आकर चिल्लाता है: अब मैं शिक्षक हूँ! कोई जाँच न करे, तो सब उसी की सुनते हैं।", need: "Lab 27 के तीन switch और एक और 2960 switch",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "Lab 27 में switch ने मिलकर एक मुखिया चुना था, root bridge। नेटवर्क के सब रास्ते उसी तक जाते हैं। पर हर switch कह सकता है: मुझे मुखिया बनना है। वह सस्ता switch भी, जो कोई घर से लाकर दीवार के सॉकेट में लगा दे। तब संदेश ग़लत रास्ते से जाते हैं।", w: ["Root bridge मुखिया है", "कोई भी switch माँग सकता है", "सबका रास्ता ग़लत"] },
        { t: "नक़ली शिक्षक", say: "एक कक्षा सोचिए जिसमें अच्छे शिक्षक हैं। एक नया लड़का आकर चिल्लाता है: अब मैं शिक्षक हूँ! कोई काग़ज़ नहीं माँगता, और सब उसकी तरफ़ मुड़ जाते हैं। उसी पल से सारे सवाल वही सुनता है, और पढ़ाई बिगड़ जाती है। स्कूल को दरवाज़े पर एक नियम चाहिए।", w: ["कक्षा", "अब मैं शिक्षक हूँ!", "कोई जाँच नहीं करता"] },
        { t: "Switch मुखिया कैसे बनता है", say: "Switch छोटे संदेशों से बात करते हैं, जिन्हें BPDU कहते हैं। हर BPDU में एक नंबर होता है, priority। सबसे छोटा नंबर जीतता है। हमारे मुखिया का नंबर 24577 है। अजनबी शून्य के पास वाला नंबर भेजता है और तुरंत जीत जाता है। पासवर्ड नहीं लगता।", w: ["हमारा root", "अजनबी", "24577", "1"] },
        { t: "Root Guard", say: "Root Guard उस पोर्ट पर लगता है जिसके पीछे दूसरा switch हो सकता है, पर मुखिया कभी नहीं। दूसरा switch बात कर सकता है। पर अगर वह कहे, मैं मुखिया हूँ, तो पोर्ट रोक दिया जाता है। जब वह यह कहना छोड़ दे, तो पोर्ट अपने आप खुल जाता है।", w: ["बात कर सकते हो", "मुखिया नहीं बन सकते", "अपने आप फिर खुलता है"] },
        { t: "BPDU Guard", say: "BPDU Guard ज़्यादा सख़्त है। यह PC वाले पोर्ट पर लगता है। PC कभी BPDU नहीं भेजता। इसलिए BPDU आए, तो वहाँ ज़रूर कोई switch है, और पोर्ट तुरंत बंद हो जाता है। वह तब तक बंद रहता है जब तक कोई इंसान देखकर उसे चालू न करे।", w: ["PC का पोर्ट", "BPDU आता है", "पोर्ट बंद"] },
        { t: "हमारी योजना", say: "पहले हम एक अजनबी switch लाते हैं और देखते हैं कि वह मुखिया कैसे बनता है। फिर पोर्ट पर Root Guard आज़माते हैं, और उसके बाद BPDU Guard। आख़िर में हमारा मुखिया वापस आता है, और PC अब भी आपस में बात करते हैं।", w: ["अजनबी root बनता है", "Root Guard", "BPDU Guard", "हमारा root वापस"] }
      ],
      steps: [
        { t: "Lab 27 का नेटवर्क", do: ["Lab 27 की फ़ाइल खोलें और नए नाम से सेव करें।"], why: "तिकोने में तीन switch। ऊपर वाला Switch0 मुखिया है। एक केबल अतिरिक्त है और इंतज़ार करती है, इसलिए उसकी लाइट नारंगी है।" },
        { t: "एक अजनबी switch", do: ["बीच में एक और 2960 switch रखें।", "उसे अभी न जोड़ें।"], why: "यह वही switch है जो कोई घर से ले आया है।" },
        { t: "वह मुखिया बनना चाहता है", do: ["Switch3 खोलें, CLI, और commands लिखें।"], why: "Priority 0 सबसे छोटा नंबर है। इसका मतलब है: मैं हर बार जीतना चाहता हूँ। अभी कोई केबल नहीं लगी, इसलिए सूची ख़ाली है।" },
        { t: "अभी मुखिया कौन है?", do: ["अजनबी को जोड़ने से पहले Switch0 देखें।"], why: "This bridge is the root, यानी यही मुखिया है। इसकी priority 24577 है। यह तस्वीर याद रखें।" },
        { t: "केबल लगाएँ", do: ["Cross-over केबल लें।", "Switch3 के Fa0/1 को Switch1 के Fa0/5 से जोड़ें और हरी लाइट का इंतज़ार करें।"], why: "Fa0/5 ऑफ़िस की दीवार के सॉकेट की तरह है।" },
        { t: "मुखिया बदल गया", do: ["Switch0 पर वही command फिर लिखें।"], why: "ऊपर पुराना जवाब है, नीचे नया। अब root की priority 1 है और पता अनजान है। उस तक रास्ता Gi0/1 से जाता है। एक केबल काफ़ी थी, किसी ने पासवर्ड नहीं पूछा।", say: ["मेरा नंबर 1 है। मैं मुखिया हूँ।", "नया मुखिया, नंबर 1!"] },
        { t: "Root Guard लगाएँ", do: ["Switch1 खोलें और अजनबी वाले पोर्ट पर जाएँ।"], why: "Command लग गई, पर अभी कुछ नहीं होता, और अजनबी अब भी root है। Packet Tracer में पहरेदार तभी काम शुरू करता है जब पोर्ट नए सिरे से चालू हो।" },
        { t: "पहरेदार जागता है", do: ["पोर्ट बंद करके फिर चालू करें, और देखें।"], why: "Fa0/5 पर BLK लिखा है, यानी रोका गया, और सूची में Root Inconsistent है। Root फिर 24577 है। अजनबी जितना चाहे चिल्लाए।", say: ["मैं मुखिया हूँ!", "इस पोर्ट पर नहीं। रोक दिया।"] },
        { t: "अब ज़्यादा सख़्त पहरेदार", do: ["Fa0/5 असल में PC का पोर्ट है। इसलिए इस पर BPDU Guard लगाएँ।"], why: "पोर्ट चालू होता है, एक BPDU आता है, और पोर्ट फिर बंद। नीचे की पंक्तियाँ पढ़ें: Received BPDU, putting 0/5 in err-disable state। लाइट लाल है।" },
        { t: "हालत पढ़ें", do: ["सब पोर्ट की सूची देखें।"], why: "Err-disabled का मतलब है: कुछ ग़लत था, इसलिए switch ने ख़ुद पोर्ट बंद किया। बाक़ी ख़ाली पोर्ट पर सिर्फ़ notconnect लिखा है।" },
        { t: "हमारा मुखिया वापस", do: ["Switch0 फिर देखें।"], why: "ऊपर अजनबी root वाला समय दिखता है, नीचे हमारा अपना root: This bridge is the root।" },
        { t: "PC को कुछ पता नहीं चलता", do: ["PC0 से PC1 को ping भेजें।"], why: "चार जवाब। रास्ता Switch0 से होकर जाता है, जैसा हमने सोचा था।", say: ["क्या आप वहाँ हैं?", "हमेशा की तरह root से होकर।", "आगे Switch2 को।", "यह आपके लिए है।", "मैं यहाँ हूँ!"] },
        { t: "सिर्फ़ चालू करना काफ़ी नहीं", do: ["अजनबी की केबल लगी रहने दें और पोर्ट फिर चालू करें।", "फिर फ़ाइल सेव करें।"], why: "थोड़ी देर में वह फिर err-disabled हो जाता है। इसलिए पहले ग़लत केबल निकालें, और तभी shutdown और no shutdown लिखें।" }
      ],
      fix: [["अजनबी root नहीं बनता", "Switch3 पर show spanning-tree से priority देखें। वह 0 होनी चाहिए, और केबल हरी।"], ["Root Guard कुछ नहीं करता", "पोर्ट पर shutdown और no shutdown लिखें। Packet Tracer में पहरेदार पोर्ट के दोबारा चालू होने पर ही काम करता है।"], ["अजनबी हट गया, फिर भी पोर्ट लाल है", "Err-disable में यह सामान्य है। पोर्ट पर shutdown और फिर no shutdown लिखें।"], ["हमारे अपने switch वाला पोर्ट बंद हो गया", "आपने BPDU Guard ग़लत पोर्ट पर लगाया। यह सिर्फ़ PC वाले पोर्ट पर लगता है, switch के बीच की केबल पर कभी नहीं।"]],
      quiz: ["पोर्ट Gi0/2 के पीछे दूसरे विभाग का switch है। वह जुड़ सकता है, पर root कभी न बने। कौन-सा guard लेंगे?", "Root Guard। BPDU Guard पोर्ट को तुरंत बंद कर देता, क्योंकि हर switch BPDU भेजता है। Root Guard उसे जुड़ने देता है और तभी रोकता है जब वह root बनना चाहे।"],
      test: [
        { q: "कौन-सा switch root बनता है?", o: ["जिसका priority नंबर सबसे छोटा हो", "जो सबसे नया हो", "जिसमें सबसे ज़्यादा केबल हों"], w: "नंबर बराबर हों, तो छोटा MAC पता जीतता है।" },
        { q: "BPDU आने पर BPDU Guard क्या करता है?", o: ["जवाब भेजता है", "पोर्ट बंद कर देता है", "पोर्ट तेज़ कर देता है"], w: "पोर्ट err-disable में चला जाता है।" },
        { q: "BPDU Guard कहाँ लगता है?", o: ["PC वाले पोर्ट पर", "Switch के बीच की केबल पर", "Router पर"], w: "PC कभी BPDU नहीं भेजता, switch हमेशा भेजता है।" },
        { q: "Root Guard क्या करता है?", o: ["नया root चुनता है", "सामने वाला root बनना चाहे, तो पोर्ट रोक देता है", "VLAN मिटाता है"], w: "सामने वाला रुक जाए, तो पोर्ट अपने आप खुलता है।" },
        { q: "Err-disabled पोर्ट कैसे ठीक करें?", o: ["कारण हटाएँ, फिर shutdown और no shutdown", "सिर्फ़ इंतज़ार करें", "नया switch ख़रीदें"], w: "कारण बना रहे, तो पोर्ट फिर बंद हो जाता है।" }
      ],
      ask: [
        ["BPDU Guard और Root Guard में क्या फ़र्क़ है?", "BPDU Guard कोई भी BPDU आते ही पोर्ट बंद कर देता है। Root Guard BPDU आने देता है, पर ऐसा बेहतर BPDU आए जिससे सामने वाला root बन जाए, तो पोर्ट रोक देता है।"],
        ["BPDU Guard और BPDU Filter में क्या फ़र्क़ है?", "BPDU Guard पोर्ट बंद करता है। BPDU Filter बस BPDU भेजता और पढ़ता नहीं। Filter से loop बन सकता है, इसलिए बहुत सावधानी से लगाएँ।"],
        ["सब PC पोर्ट पर एक साथ BPDU Guard कैसे लगाते हैं?", "Global configuration में spanning-tree portfast bpduguard default। यह हर PortFast वाले पोर्ट पर काम करता है।"],
        ["Err-disabled पोर्ट अपने आप कैसे ठीक हो सकता है?", "असली switch पर errdisable recovery cause bpduguard और errdisable recovery interval से। नहीं तो इंसान को shutdown और no shutdown लिखना पड़ता है।"],
        ["अजनबी root ख़तरनाक क्यों है?", "डेटा उसके switch से होकर जाता है, इसलिए वह उसे पढ़ सकता है। रास्ता धीमा भी हो सकता है, और हर बदलाव पर नेटवर्क थोड़ी देर रुकता है।"],
        ["अपने root की priority क्या रखें?", "छोटी। spanning-tree vlan 1 root primary उसे अपने-आप रखता है, आम तौर पर 24576, या 4096 जैसी संख्या ख़ुद लिखें। दूसरे switch को root secondary बनाएँ। Guard फिर भी चाहिए, क्योंकि अजनबी 0 के साथ छोटा MAC पता ला सकता है।"]
      ]
    },
    bn: {
      title: "BPDU Guard আর Root Guard", goal: "দেয়ালের সকেটে লাগানো অচেনা switch যেন নেটওয়ার্কের প্রধান হতে না পারে।",
      example: "ক্লাসে শিক্ষক পড়ান। একটি নতুন ছেলে এসে চেঁচিয়ে বলে: এখন আমিই শিক্ষক! কেউ যাচাই না করলে সবাই তার কথাই শোনে।", need: "Lab 27-এর তিনটি switch আর আরও একটি 2960 switch",
      idea: [
        { t: "এটি কেন দরকার?", say: "Lab 27-এ switch-রা মিলে একজন প্রধান বেছেছিল, root bridge। নেটওয়ার্কের সব পথ তার কাছেই যায়। কিন্তু যেকোনো switch বলতে পারে: আমি প্রধান হতে চাই। এমনকি সেই সস্তা switch-ও, যা কেউ বাড়ি থেকে এনে দেয়ালের সকেটে লাগায়। তখন বার্তা ভুল পথে যায়।", w: ["Root bridge হলো প্রধান", "যেকোনো switch চাইতে পারে", "সবার পথ ভুল"] },
        { t: "নকল শিক্ষক", say: "একটি ক্লাসের কথা ভাবুন, সেখানে ভালো শিক্ষক আছেন। একটি নতুন ছেলে এসে চেঁচিয়ে বলে: এখন আমিই শিক্ষক! কেউ কাগজ চায় না, আর সবাই তার দিকে ঘুরে যায়। সেই মুহূর্ত থেকে সব প্রশ্ন সে-ই শোনে, আর পড়া নষ্ট হয়। স্কুলের দরজায় একটি নিয়ম দরকার।", w: ["ক্লাস", "এখন আমিই শিক্ষক!", "কেউ যাচাই করে না"] },
        { t: "Switch কীভাবে প্রধান হয়", say: "Switch-রা ছোট বার্তায় কথা বলে, তার নাম BPDU। প্রতিটি BPDU-তে একটি নম্বর থাকে, priority। সবচেয়ে ছোট নম্বর জেতে। আমাদের প্রধানের নম্বর 24577। অচেনা switch শূন্যের কাছের একটি নম্বর পাঠায় আর সঙ্গে সঙ্গে জিতে যায়। পাসওয়ার্ড লাগে না।", w: ["আমাদের root", "অচেনা", "24577", "1"] },
        { t: "Root Guard", say: "Root Guard সেই পোর্টে বসে যার পেছনে অন্য switch থাকতে পারে, কিন্তু প্রধান কখনও নয়। অন্য switch কথা বলতে পারে। কিন্তু সে যদি বলে, আমি প্রধান, তাহলে পোর্ট আটকে যায়। সে এ কথা বলা বন্ধ করলে পোর্ট নিজে থেকেই আবার খোলে।", w: ["কথা বলতে পারো", "প্রধান হতে পারো না", "নিজে থেকেই আবার খোলে"] },
        { t: "BPDU Guard", say: "BPDU Guard আরও কড়া। এটি PC-র পোর্টের জন্য। PC কখনও BPDU পাঠায় না। তাই একটি এলে বোঝা যায় সেখানে switch আছে, আর পোর্ট সঙ্গে সঙ্গে বন্ধ হয়। কোনো মানুষ দেখে আবার চালু না করা পর্যন্ত তা বন্ধই থাকে।", w: ["PC-র পোর্ট", "BPDU আসে", "পোর্ট বন্ধ"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে আমরা একটি অচেনা switch আনি আর দেখি সে কীভাবে প্রধান হয়। তারপর পোর্টে Root Guard পরীক্ষা করি, আর তার পরে BPDU Guard। শেষে আমাদের প্রধান ফিরে আসে, আর PC-রা এখনও একে অন্যের সঙ্গে কথা বলে।", w: ["অচেনা switch root হয়", "Root Guard", "BPDU Guard", "আমাদের root ফিরে আসে"] }
      ],
      steps: [
        { t: "Lab 27-এর নেটওয়ার্ক", do: ["Lab 27-এর ফাইল খুলে নতুন নামে সেভ করুন।"], why: "ত্রিভুজে তিনটি switch। উপরের Switch0 হলো প্রধান। একটি কেবল বাড়তি হিসেবে অপেক্ষা করে, তাই তার আলো কমলা।" },
        { t: "একটি অচেনা switch", do: ["মাঝখানে আরও একটি 2960 switch রাখুন।", "এখনও জুড়বেন না।"], why: "এটি সেই switch যা কেউ বাড়ি থেকে এনেছে।" },
        { t: "সে প্রধান হতে চায়", do: ["Switch3 খুলুন, CLI, আর command-গুলি লিখুন।"], why: "Priority 0 হলো সবচেয়ে ছোট নম্বর। এর মানে: আমি প্রতিবার জিততে চাই। এখনও কোনো কেবল লাগানো নেই, তাই তালিকা খালি।" },
        { t: "এখন প্রধান কে?", do: ["অচেনা switch জোড়ার আগে Switch0 দেখুন।"], why: "This bridge is the root, মানে এটিই প্রধান। এর priority 24577। এই ছবিটি মনে রাখুন।" },
        { t: "কেবল লাগান", do: ["Cross-over কেবল নিন।", "Switch3-এর Fa0/1 জুড়ুন Switch1-এর Fa0/5-এ, আর সবুজ আলোর জন্য অপেক্ষা করুন।"], why: "Fa0/5 হলো অফিসের দেয়ালের একটি সকেটের মতো।" },
        { t: "প্রধান বদলে গেছে", do: ["Switch0-এ একই command আবার লিখুন।"], why: "উপরে পুরোনো উত্তর, নিচে নতুন। এখন root-এর priority 1 আর ঠিকানাটি অচেনা। তার কাছে পথ যায় Gi0/1 দিয়ে। একটি কেবলই যথেষ্ট ছিল, কেউ পাসওয়ার্ড চায়নি।", say: ["আমার নম্বর 1। আমিই প্রধান।", "নতুন প্রধান, নম্বর 1!"] },
        { t: "Root Guard লাগান", do: ["Switch1 খুলে অচেনা switch-এর পোর্টে যান।"], why: "Command লেগেছে, কিন্তু এখনও কিছু হয় না, আর অচেনা switch-ই root। Packet Tracer-এ পাহারাদার তখনই কাজ শুরু করে যখন পোর্ট নতুন করে চালু হয়।" },
        { t: "পাহারাদার জেগে ওঠে", do: ["পোর্ট বন্ধ করে আবার চালু করুন, তারপর দেখুন।"], why: "Fa0/5-এ লেখা BLK, মানে আটকানো, আর তালিকায় Root Inconsistent। Root আবার 24577। অচেনা switch যত খুশি চেঁচাক।", say: ["আমিই প্রধান!", "এই পোর্টে নয়। আটকানো হলো।"] },
        { t: "এবার আরও কড়া পাহারা", do: ["Fa0/5 আসলে PC-র পোর্ট। তাই এতে BPDU Guard লাগান।"], why: "পোর্ট চালু হয়, একটি BPDU আসে, আর পোর্ট আবার বন্ধ। নিচের লাইনগুলি পড়ুন: Received BPDU, putting 0/5 in err-disable state। আলো লাল।" },
        { t: "অবস্থা পড়ুন", do: ["সব পোর্টের তালিকা দেখুন।"], why: "Err-disabled মানে: কিছু ভুল ছিল, তাই switch নিজেই পোর্ট বন্ধ করেছে। অন্য খালি পোর্টে শুধু notconnect লেখা।" },
        { t: "আমাদের প্রধান ফিরে এসেছে", do: ["Switch0 আবার দেখুন।"], why: "উপরে অচেনা root-এর সময়, নিচে আমাদের নিজের root: This bridge is the root।" },
        { t: "PC-রা টেরই পায় না", do: ["PC0 থেকে PC1-কে ping পাঠান।"], why: "চারটি উত্তর। পথ যায় Switch0 হয়ে, ঠিক যেমন আমরা ভেবেছিলাম।", say: ["আপনি কি আছেন?", "বরাবরের মতো root হয়ে।", "এগিয়ে যাও Switch2-এ।", "এটি আপনার জন্য।", "আমি আছি!"] },
        { t: "শুধু চালু করাই যথেষ্ট নয়", do: ["অচেনা switch-এর কেবল লাগানো রেখেই পোর্ট আবার চালু করুন।", "তারপর ফাইল সেভ করুন।"], why: "একটু পরেই তা আবার err-disabled। তাই আগে ভুল কেবলটি খুলুন, তারপরেই shutdown আর no shutdown লিখুন।" }
      ],
      fix: [["অচেনা switch root হয় না", "Switch3-এ show spanning-tree দিয়ে priority দেখুন। তা 0 হতে হবে, আর কেবল সবুজ।"], ["Root Guard কিছুই করে না", "পোর্টে shutdown আর no shutdown লিখুন। Packet Tracer-এ পোর্ট নতুন করে চালু হলে তবেই পাহারা কাজ করে।"], ["অচেনা switch সরে গেছে, তবু পোর্ট লাল", "Err-disable-এ এটি স্বাভাবিক। পোর্টে shutdown আর তারপর no shutdown লিখুন।"], ["আমাদের নিজের switch-এর পোর্ট বন্ধ হয়ে গেছে", "আপনি BPDU Guard ভুল পোর্টে লাগিয়েছেন। এটি শুধু PC-র পোর্টের জন্য, switch-এর মাঝের কেবলে কখনও নয়।"]],
      quiz: ["পোর্ট Gi0/2-এর পেছনে অন্য বিভাগের switch আছে। সে যোগ দিতে পারে, কিন্তু কখনও root হবে না। কোন guard নেবেন?", "Root Guard। BPDU Guard পোর্ট সঙ্গে সঙ্গে বন্ধ করে দিত, কারণ সব switch-ই BPDU পাঠায়। Root Guard তাকে যোগ দিতে দেয় আর root হতে চাইলে তবেই আটকায়।"],
      test: [
        { q: "কোন switch root হয়?", o: ["যার priority নম্বর সবচেয়ে ছোট", "যেটি সবচেয়ে নতুন", "যাতে সবচেয়ে বেশি কেবল"], w: "নম্বর সমান হলে ছোট MAC ঠিকানা জেতে।" },
        { q: "BPDU এলে BPDU Guard কী করে?", o: ["উত্তর পাঠায়", "পোর্ট বন্ধ করে দেয়", "পোর্ট দ্রুত করে"], w: "পোর্ট err-disable অবস্থায় যায়।" },
        { q: "BPDU Guard কোথায় লাগে?", o: ["PC-র পোর্টে", "Switch-এর মাঝের কেবলে", "Router-এ"], w: "PC কখনও BPDU পাঠায় না, switch সবসময় পাঠায়।" },
        { q: "Root Guard কী করে?", o: ["নতুন root বাছে", "ওপাশ root হতে চাইলে পোর্ট আটকায়", "VLAN মোছে"], w: "ওপাশ থামলে পোর্ট নিজে থেকেই খোলে।" },
        { q: "Err-disabled পোর্ট কীভাবে ঠিক করবেন?", o: ["কারণ সরিয়ে shutdown আর no shutdown", "শুধু অপেক্ষা করে", "নতুন switch কিনে"], w: "কারণ থেকে গেলে পোর্ট আবার বন্ধ হয়।" }
      ],
      ask: [
        ["BPDU Guard আর Root Guard-এর তফাত কী?", "BPDU Guard যেকোনো BPDU এলেই পোর্ট বন্ধ করে। Root Guard BPDU আসতে দেয়, কিন্তু এমন ভালো BPDU এলে যাতে ওপাশ root হয়ে যাবে, পোর্ট আটকায়।"],
        ["BPDU Guard আর BPDU Filter-এর তফাত কী?", "BPDU Guard পোর্ট বন্ধ করে। BPDU Filter শুধু BPDU পাঠায় না আর পড়েও না। Filter থেকে loop হতে পারে, তাই খুব সাবধানে ব্যবহার করুন।"],
        ["সব PC পোর্টে একসঙ্গে BPDU Guard কীভাবে লাগান?", "Global configuration-এ spanning-tree portfast bpduguard default। এটি প্রতিটি PortFast পোর্টে কাজ করে।"],
        ["Err-disabled পোর্ট নিজে থেকে কীভাবে ঠিক হতে পারে?", "আসল switch-এ errdisable recovery cause bpduguard আর errdisable recovery interval দিয়ে। নইলে মানুষকেই shutdown আর no shutdown লিখতে হয়।"],
        ["অচেনা root বিপজ্জনক কেন?", "ডেটা তার switch হয়ে যায়, তাই সে তা পড়তে পারে। পথ ধীরও হতে পারে, আর প্রতিটি বদলে নেটওয়ার্ক একটু থামে।"],
        ["নিজের root-এর priority কত রাখবেন?", "ছোট। spanning-tree vlan 1 root primary নিজেই তা বসায়, সাধারণত 24576, অথবা 4096-এর মতো সংখ্যা নিজে লিখুন। দ্বিতীয় switch-কে root secondary করুন। Guard তবু লাগে, কারণ অচেনা লোক 0 আর ছোট MAC ঠিকানা আনতে পারে।"]
      ]
    }
  };
}
