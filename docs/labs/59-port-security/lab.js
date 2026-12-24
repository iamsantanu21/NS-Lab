{
  const D = ["Switch0", "PC0", "PC1", "Laptop0"], N = [...D, "own", "link"], A = [...N, "PC0.ip", "PC1.ip"], B = [...D, "strange", "link", "PC0.ip", "PC1.ip", "Laptop0.ip"], F = [...A, "Laptop0.ip"], L = "00D0.583A.AC6C";
  const ping = [["PC0", "Switch0", "ICMP", "PC1, are you there?", "req", ["PC0", "PC1"]], ["Switch0", "PC1", "ICMP", "PC1, are you there?", "req", ["PC0", "PC1"]], ["PC1", "Switch0", "ICMP", "Yes, I am here.", "rep", ["PC1", "PC0"]], ["Switch0", "PC0", "ICMP", "Yes, I am here.", "rep", ["PC1", "PC0"]]];
  window.LAB = {
    title: "Port security",
    goal: "A switch port remembers its own PC. If a stranger plugs in a laptop, the port stops working for it.",
    example: "The guard at the door knows the faces of the people who live here. A strange face does not get in.",
    need: "One 2960 switch, two PCs and one laptop of a stranger",
    file: "59-port-security.pkt", audio: true, z: .74,
    nodes: { Switch0: { x: 380, y: 114, kind: "switch" }, PC0: { x: 90, y: 150, ip: "192.168.1.10", mac: "0002.16D0.89CB" }, Laptop0: { x: 250, y: 186, kind: "laptop", ip: "192.168.1.30", mac: L }, PC1: { x: 610, y: 170, ip: "192.168.1.20", mac: "00E0.A374.C97E" } },
    links: [["PC0", "Switch0", "own"], ["PC1", "Switch0"], ["Laptop0", "Switch0", "strange"]],
    idea: [
      { t: "Why do we need this?", say: "A visitor waits in the meeting room. There is a network socket in the wall. The visitor takes a cable, plugs in a laptop, and is inside your network. No password, no question. The Wi-Fi is well protected, but nobody thought of the socket in the wall.", w: ["Wi-Fi: protected", "Socket in the wall: open"],
        draw: [{ k: "row", x: 110, y: 140, t: 0, at: 9 }, { k: "row", x: 110, y: 250, t: 1, no: true, at: 11 }] },
      { t: "The guard at the door", say: "Think of a house with a good guard. The guard knows the faces of all people who live there. A known face goes in. A strange face stays outside, even if the door is open at this moment. A switch can be such a guard.", w: ["Known face: come in", "Strange face: stop"],
        draw: [{ k: "house", x: 510, y: 190, t: "", z: 1.2, at: .3 }, { k: "row", x: 50, y: 140, t: 0, at: 6 }, { k: "row", x: 50, y: 250, t: 1, no: true, at: 8 }] },
      { t: "What is the face of a PC?", say: "Every network card has a hardware address, the MAC address. It stands in every message, right at the front. So the switch sees it all the time. With port security it writes the address down and compares it.", w: ["0002.16D0.89CB", "PC0", "Fa0/1"],
        draw: [{ k: "pc", x: 130, y: 210, t: 1, at: .5 }, { k: "line", x: 180, y: 210, x2: 460, y2: 210, at: 1 }, { k: "sw", x: 520, y: 210, t: 2, at: 1.2 }, { k: "part", x: 320, y: 100, w: 300, h: 70, key: 1, t: 0, at: 3 }, { k: "go", icon: "letter", x: 190, y: 195, x2: 450, y2: 195, at: 6 }] },
      { t: "Sticky: it learns alone", say: "Must you type all the addresses by hand? No. With the word sticky the switch takes the first address that it sees and keeps it. Like glue. Save the settings, and it still knows the address after a restart.", w: ["First PC speaks", "Switch writes it down", "Saved for good"],
        draw: [{ k: "row", x: 120, y: 110, t: 0, at: 5 }, { k: "row", x: 120, y: 200, t: 1, at: 6.5 }, { k: "row", x: 120, y: 290, t: 2, at: 9.5 }] },
      { t: "What happens to a stranger?", say: "You can choose one of three ways. Protect throws the messages away and says nothing. Restrict throws them away too, but counts and reports it. Shutdown switches the whole port off, until you come and switch it on.", w: ["protect: quiet", "restrict: counts", "shutdown: port off"],
        draw: [{ k: "row", x: 120, y: 110, t: 0, at: 3 }, { k: "row", x: 120, y: 200, t: 1, at: 6 }, { k: "row", x: 120, y: 290, t: 2, no: true, at: 10 }] },
      { t: "Our plan", say: "First the two PCs work, and the switch learns them. Then a stranger takes the socket of PC0. We try two ways, shutdown and restrict, and compare them. At the end PC0 comes back.", w: ["Switch learns two PCs", "Stranger: port off", "Stranger: only counted", "PC0 comes back"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 3.5 }, { k: "row", y: 239, t: 2, no: true, at: 6 }, { k: "row", y: 316, t: 3, at: 8.5 }] }
    ],
    steps: [
      { t: "Place and connect", img: "01-cables", hi: [90, 200, 420, 360], show: N, do: ["Place a 2960 switch, two PCs and a laptop.", "PC0 to Fa0/1 and PC1 to Fa0/2. The laptop has no cable yet."], why: "The laptop belongs to the stranger. It waits." },
      { t: "Addresses", img: "02-pc0", hi: [416, 194, 654, 60], show: F, do: ["PC0: 192.168.1.10", "PC1: 192.168.1.20", "Laptop0: 192.168.1.30"], why: "The laptop has a good address. So the address cannot be the reason if it does not work later." },
      { t: "Switch the guard on", img: "03-security", hi: [418, 442, 650, 182], show: F, do: ["Open the switch, CLI."], cmd: "enable\nconf t\nint range fa0/1-2\nswitchport mode access\nswitchport port-security\nswitchport port-security maximum 1\nswitchport port-security mac-address sticky\nswitchport port-security violation shutdown\nend", why: "The line switchport port-security alone switches it on. Many people forget it! The other lines say: only one address, learn it alone, and switch the port off for strangers." },
      { t: "The PCs show their faces", img: "04-ping", hi: [420, 154, 420, 194], show: F, do: ["Ping PC1 from PC0."], cmd: "ping 192.168.1.20", why: "Four answers. While they talked, the switch saw both hardware addresses and wrote them down.",
        flow: ping },
      { t: "The list of the guard", img: "05-show", hi: [418, 362, 560, 272], show: F, do: ["Look into the list."], cmd: "show port-security\nshow port-security address", why: "Two addresses, SecureSticky, one for each port. The counter for violations is 0." },
      { t: "The stranger comes", img: "06-laptop", hi: [90, 200, 260, 360], show: B, do: ["Take the cable of PC0 out: click the red cross at the top and then the cable.", "Connect the laptop to Fa0/1."], why: "The marks are green! The switch does not know yet who it is. It sees the address only when the laptop sends something." },
      { t: "The stranger tries", img: "07-blocked", hi: [420, 156, 440, 160], show: B, cut: [["Laptop0", "Switch0"]], do: ["Ping PC1 from the laptop."], cmd: "ping 192.168.1.20", why: "No answer. The very first message was enough for the switch.",
        flow: [["Laptop0", "Switch0", "ARP", "Who has 192.168.1.20?", "req", ["Laptop0", "PC1"]]] },
      { t: "The port is off", img: "08-red", hi: [90, 200, 260, 360], show: B, cut: [["Laptop0", "Switch0"]], do: ["Close the window and look at the marks."], why: "Red on both sides. PC1 on the other port goes on working." },
      { t: "Who was it?", img: "09-shutdown", hi: [418, 320, 560, 286], show: B, cut: [["Laptop0", "Switch0"]], do: ["Ask the switch."], cmd: "show port-security\nshow port-security int fa0/1", why: "Secure-shutdown, one violation, and the address of the stranger: 00D0.583A.AC6C. In real life you now know which device to look for." },
      { t: "The softer way", img: "10-restrict", hi: [418, 388, 650, 236], show: B, do: ["Change the way to restrict.", "Switch the port off and on again."], cmd: "conf t\nint fa0/1\nswitchport port-security violation restrict\nshutdown\nno shutdown\nend", why: "A port in Secure-shutdown does not come back alone. You need shutdown and then no shutdown. The laptop is still plugged in, and the port is up again." },
      { t: "Outside, but counted", img: "11-count", hi: [418, 320, 560, 286], show: B, do: ["Ping PC1 from the laptop once more. It fails again.", "Then ask the switch."], cmd: "show port-security\nshow port-security int fa0/1", why: "Secure-up: this time the port stays on. But all messages of the stranger were thrown away, and the counter says 4.",
        flow: [["Laptop0", "Switch0", "ARP", "Who has 192.168.1.20?", "req", ["Laptop0", "PC1"]]] },
      { t: "The faces are saved", img: "12-run", hi: [418, 262, 440, 180], show: B, do: ["Show the settings and save them."], cmd: "show run\nwrite", why: "The sticky addresses stand in the settings like typed ones. Do not forget write, or they are gone after a restart." },
      { t: "PC0 comes back", img: "13-back", hi: [90, 200, 420, 360], show: F, do: ["Remove the cable of the laptop.", "Connect PC0 to Fa0/1 again."], why: "You do not have to change anything on the switch. It still knows PC0." },
      { t: "Everything works", img: "14-works", hi: [420, 352, 420, 188], show: F, do: ["Ping PC1 from PC0, then save the file."], cmd: "ping 192.168.1.20", why: "Four answers. In the saved file Fa0/1 uses restrict and Fa0/2 uses shutdown, so you can try both ways.",
        flow: ping }
    ],
    fix: [["The commands are there, but nothing happens", "The line switchport port-security without anything behind it is missing. It is the main switch."], ["The switch says that it is a dynamic port", "Type switchport mode access first."], ["The port stays red", "First remove the stranger, then type shutdown and no shutdown on the port."], ["Your new PC is blocked", "The old address is still sticky. Remove it with no switchport port-security mac-address sticky and the address, then connect the new PC."]],
    quiz: ["A clever attacker changes the hardware address of the laptop to the address of PC0. Does port security help?", "No. The switch sees a known face. Port security stops simple cases. For more safety use 802.1X, where a device needs a name and a password or a certificate."],
    test: [
      { q: "What does the switch use to know a PC?", o: ["The IP address", "The MAC address", "The name"], a: 1, w: "It stands at the front of every message." },
      { q: "What does sticky mean?", o: ["The switch learns the address alone and keeps it", "The cable is glued", "The port is always off"], a: 0, w: "So you do not type addresses by hand." },
      { q: "Which way switches the port off?", o: ["protect", "restrict", "shutdown"], a: 2, w: "It is also the normal way if you choose nothing." },
      { q: "Why was the port green first?", o: ["The laptop had not sent anything yet", "The guard was asleep", "The laptop was known"], a: 0, w: "The switch sees the address only in a message." },
      { q: "How do you bring back a port in Secure-shutdown?", o: ["Wait one minute", "shutdown, then no shutdown", "Take a new cable"], a: 1, w: "First remove the reason, then switch it on." }
    ],
    ask: [
      ["What are the three violation modes?", "Protect drops silently. Restrict drops, counts and sends a log message. Shutdown puts the port into err-disabled, and this is the default."],
      ["What does err-disabled mean?", "The switch has switched off a port because of an error. You bring it back by hand or with errdisable recovery."],
      ["Which attack does a maximum number of addresses stop?", "MAC flooding. An attacker fills the MAC table with false addresses, so the switch sends everything to all ports."],
      ["How many addresses do you allow with an IP phone and a PC?", "At least two, and often three, because the phone can show up in both VLANs."],
      ["On which ports do you not use port security?", "On trunks to other switches and on uplinks. Many addresses are normal there."],
      ["What is the difference to 802.1X?", "Port security looks only at the MAC address, and this can be copied. 802.1X checks a login or a certificate with a RADIUS server."]
    ],
    hi: {
      title: "Port security", goal: "Switch का पोर्ट अपने PC को याद रखता है। कोई अजनबी laptop लगाए, तो पोर्ट उसके लिए काम नहीं करता।",
      example: "दरवाज़े का पहरेदार यहाँ रहने वालों के चेहरे पहचानता है। अजनबी चेहरा अंदर नहीं जाता।", need: "एक 2960 switch, दो PC और अजनबी का एक laptop",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक मेहमान meeting room में इंतज़ार कर रहा है। दीवार में नेटवर्क का सॉकेट है। मेहमान केबल लेता है, laptop लगाता है, और आपके नेटवर्क के अंदर है। न पासवर्ड, न सवाल। Wi-Fi पर अच्छी सुरक्षा है, पर दीवार के सॉकेट के बारे में किसी ने नहीं सोचा।", w: ["Wi-Fi: सुरक्षित", "दीवार का सॉकेट: खुला"] },
        { t: "दरवाज़े का पहरेदार", say: "अच्छे पहरेदार वाला एक घर सोचिए। पहरेदार वहाँ रहने वाले सब लोगों के चेहरे पहचानता है। जाना-पहचाना चेहरा अंदर जाता है। अजनबी चेहरा बाहर रहता है, चाहे दरवाज़ा उस समय खुला हो। Switch भी ऐसा पहरेदार बन सकता है।", w: ["पहचाना चेहरा: आइए", "अजनबी चेहरा: रुकिए"] },
        { t: "PC का चेहरा क्या है?", say: "हर नेटवर्क कार्ड का एक hardware पता होता है, MAC पता। वह हर संदेश में सबसे आगे लिखा होता है। इसलिए switch उसे हर समय देखता है। Port security के साथ वह पता लिख लेता है और मिलाता है।", w: ["0002.16D0.89CB", "PC0", "Fa0/1"] },
        { t: "Sticky: वह ख़ुद सीखता है", say: "क्या सब पते हाथ से लिखने होंगे? नहीं। sticky शब्द के साथ switch जो पहला पता देखता है, उसे लेकर रख लेता है। जैसे गोंद। सेटिंग सेव कर दें, तो restart के बाद भी उसे पता याद रहता है।", w: ["पहला PC बोलता है", "Switch लिख लेता है", "हमेशा के लिए सेव"] },
        { t: "अजनबी के साथ क्या होता है?", say: "आप तीन में से एक तरीक़ा चुन सकते हैं। protect संदेश फेंक देता है और कुछ नहीं कहता। restrict भी फेंक देता है, पर गिनता और बताता है। shutdown पूरा पोर्ट बंद कर देता है, जब तक आप आकर उसे चालू न करें।", w: ["protect: चुप", "restrict: गिनता है", "shutdown: पोर्ट बंद"] },
        { t: "हमारी योजना", say: "पहले दोनों PC चलते हैं, और switch उन्हें सीखता है। फिर एक अजनबी PC0 का सॉकेट ले लेता है। हम दो तरीक़े आज़माते हैं, shutdown और restrict, और उनकी तुलना करते हैं। आख़िर में PC0 लौट आता है।", w: ["Switch दो PC सीखता है", "अजनबी: पोर्ट बंद", "अजनबी: सिर्फ़ गिना गया", "PC0 लौटता है"] }
      ],
      steps: [
        { t: "रखें और जोड़ें", do: ["एक 2960 switch, दो PC और एक laptop रखें।", "PC0 को Fa0/1 से और PC1 को Fa0/2 से जोड़ें। Laptop पर अभी केबल नहीं है।"], why: "Laptop अजनबी का है। वह इंतज़ार करता है।" },
        { t: "पते", do: ["PC0: 192.168.1.10", "PC1: 192.168.1.20", "Laptop0: 192.168.1.30"], why: "Laptop का पता ठीक है। तो बाद में वह न चले, तो वजह पता नहीं हो सकती।" },
        { t: "पहरेदार चालू करें", do: ["Switch खोलें, CLI।"], why: "अकेली लाइन switchport port-security उसे चालू करती है। बहुत लोग इसे भूल जाते हैं! बाक़ी लाइनें कहती हैं: सिर्फ़ एक पता, ख़ुद सीखो, और अजनबी के लिए पोर्ट बंद करो।" },
        { t: "PC अपना चेहरा दिखाते हैं", do: ["PC0 से PC1 को ping करें।"], why: "चार जवाब। जब वे बात कर रहे थे, switch ने दोनों hardware पते देखे और लिख लिए।", say: ["PC1, क्या आप वहाँ हैं?", "PC1, क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] },
        { t: "पहरेदार की सूची", do: ["सूची देखें।"], why: "दो पते, SecureSticky, हर पोर्ट पर एक। उल्लंघन का counter 0 है।" },
        { t: "अजनबी आता है", do: ["PC0 की केबल निकालें: ऊपर लाल क्रॉस पर, फिर केबल पर क्लिक करें।", "Laptop को Fa0/1 से जोड़ें।"], why: "निशान हरे हैं! Switch को अभी नहीं पता कि यह कौन है। वह पता तभी देखता है जब laptop कुछ भेजता है।" },
        { t: "अजनबी कोशिश करता है", do: ["Laptop से PC1 को ping करें।"], why: "कोई जवाब नहीं। Switch के लिए पहला ही संदेश काफ़ी था।", say: ["192.168.1.20 किसका है?"] },
        { t: "पोर्ट बंद है", do: ["विंडो बंद करें और निशान देखें।"], why: "दोनों तरफ़ लाल। दूसरे पोर्ट पर PC1 चलता रहता है।" },
        { t: "वह कौन था?", do: ["Switch से पूछें।"], why: "Secure-shutdown, एक उल्लंघन, और अजनबी का पता: 00D0.583A.AC6C। असल में अब आप जानते हैं कि कौन-सा डिवाइस ढूँढना है।" },
        { t: "नरम तरीक़ा", do: ["तरीक़ा बदलकर restrict करें।", "पोर्ट बंद करके फिर चालू करें।"], why: "Secure-shutdown वाला पोर्ट अपने आप नहीं लौटता। shutdown और फिर no shutdown चाहिए। Laptop अब भी लगा है, और पोर्ट फिर चालू है।" },
        { t: "बाहर, पर गिना गया", do: ["Laptop से PC1 को एक बार और ping करें। वह फिर नहीं चलता।", "फिर switch से पूछें।"], why: "Secure-up: इस बार पोर्ट चालू रहता है। पर अजनबी के सब संदेश फेंक दिए गए, और counter 4 दिखाता है।", say: ["192.168.1.20 किसका है?"] },
        { t: "चेहरे सेव हैं", do: ["सेटिंग दिखाएँ और सेव करें।"], why: "Sticky पते सेटिंग में ऐसे हैं जैसे हाथ से लिखे हों। write न भूलें, वरना restart के बाद वे चले जाते हैं।" },
        { t: "PC0 लौट आता है", do: ["Laptop की केबल हटाएँ।", "PC0 को फिर Fa0/1 से जोड़ें।"], why: "Switch पर कुछ बदलना नहीं पड़ता। उसे PC0 अब भी याद है।" },
        { t: "सब चलता है", do: ["PC0 से PC1 को ping करें, फिर फ़ाइल सेव करें।"], why: "चार जवाब। सेव की हुई फ़ाइल में Fa0/1 पर restrict और Fa0/2 पर shutdown है, ताकि आप दोनों तरीक़े आज़मा सकें।", say: ["PC1, क्या आप वहाँ हैं?", "PC1, क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।", "हाँ, मैं यहाँ हूँ।"] }
      ],
      fix: [["Command लिखे हैं, पर कुछ नहीं होता", "अकेली लाइन switchport port-security नहीं है। वही मुख्य बटन है।"], ["Switch कहता है कि यह dynamic पोर्ट है", "पहले switchport mode access लिखें।"], ["पोर्ट लाल रहता है", "पहले अजनबी को हटाएँ, फिर पोर्ट पर shutdown और no shutdown लिखें।"], ["आपका नया PC रुक जाता है", "पुराना पता अब भी sticky है। उसे no switchport port-security mac-address sticky और पते के साथ हटाएँ, फिर नया PC जोड़ें।"]],
      quiz: ["एक चालाक हमलावर laptop का hardware पता बदलकर PC0 वाला कर देता है। क्या port security मदद करता है?", "नहीं। Switch को जाना-पहचाना चेहरा दिखता है। Port security आसान मामले रोकता है। ज़्यादा सुरक्षा के लिए 802.1X लें, जहाँ डिवाइस को नाम और पासवर्ड या certificate चाहिए।"],
      test: [
        { q: "Switch PC को किससे पहचानता है?", o: ["IP पते से", "MAC पते से", "नाम से"], w: "वह हर संदेश में सबसे आगे होता है।" },
        { q: "sticky का मतलब क्या है?", o: ["Switch पता ख़ुद सीखकर रखता है", "केबल चिपकी है", "पोर्ट हमेशा बंद है"], w: "इसलिए पते हाथ से नहीं लिखने पड़ते।" },
        { q: "कौन-सा तरीक़ा पोर्ट बंद करता है?", o: ["protect", "restrict", "shutdown"], w: "आप कुछ न चुनें, तो भी यही होता है।" },
        { q: "पोर्ट पहले हरा क्यों था?", o: ["Laptop ने अभी कुछ भेजा नहीं था", "पहरेदार सो रहा था", "Laptop जाना-पहचाना था"], w: "Switch पता सिर्फ़ संदेश में देखता है।" },
        { q: "Secure-shutdown वाला पोर्ट कैसे लौटता है?", o: ["एक मिनट रुककर", "shutdown, फिर no shutdown", "नई केबल से"], w: "पहले वजह हटाएँ, फिर चालू करें।" }
      ],
      ask: [
        ["तीन violation mode कौन-से हैं?", "Protect चुपचाप गिराता है। Restrict गिराता है, गिनता है और log भेजता है। Shutdown पोर्ट को err-disabled करता है, और यही default है।"],
        ["err-disabled का मतलब क्या है?", "Switch ने किसी गड़बड़ी की वजह से पोर्ट बंद कर दिया। उसे हाथ से या errdisable recovery से वापस लाते हैं।"],
        ["पतों की अधिकतम संख्या कौन-सा हमला रोकती है?", "MAC flooding। हमलावर MAC table को नक़ली पतों से भर देता है, तब switch सब कुछ हर पोर्ट पर भेजता है।"],
        ["IP फ़ोन और PC साथ हों, तो कितने पते?", "कम से कम दो, अक्सर तीन, क्योंकि फ़ोन दोनों VLAN में दिख सकता है।"],
        ["किन पोर्ट पर port security नहीं लगाते?", "दूसरे switch वाले trunk और uplink पर। वहाँ कई पते सामान्य हैं।"],
        ["802.1X से क्या फ़र्क़ है?", "Port security सिर्फ़ MAC पता देखता है, जिसकी नक़ल हो सकती है। 802.1X RADIUS server से लॉगिन या certificate जाँचता है।"]
      ]
    },
    bn: {
      title: "Port security", goal: "Switch-এর পোর্ট তার নিজের PC-কে মনে রাখে। অচেনা কেউ laptop লাগালে পোর্ট তার জন্য কাজ করে না।",
      example: "দরজার পাহারাদার এখানকার বাসিন্দাদের মুখ চেনেন। অচেনা মুখ ঢুকতে পারে না।", need: "একটি 2960 switch, দুটি PC আর অচেনা লোকের একটি laptop",
      idea: [
        { t: "এটি কেন দরকার?", say: "একজন অতিথি meeting room-এ অপেক্ষা করছেন। দেয়ালে একটি নেটওয়ার্ক সকেট আছে। অতিথি একটি কেবল নেন, laptop লাগান, আর আপনার নেটওয়ার্কের ভেতরে। পাসওয়ার্ড নেই, প্রশ্ন নেই। Wi-Fi ভালোভাবে সুরক্ষিত, কিন্তু দেয়ালের সকেটের কথা কেউ ভাবেনি।", w: ["Wi-Fi: সুরক্ষিত", "দেয়ালের সকেট: খোলা"] },
        { t: "দরজার পাহারাদার", say: "ভালো পাহারাদার আছে এমন একটি বাড়ি ভাবুন। তিনি সেখানকার সব বাসিন্দার মুখ চেনেন। চেনা মুখ ভেতরে যায়। অচেনা মুখ বাইরে থাকে, সেই মুহূর্তে দরজা খোলা থাকলেও। Switch-ও এমন পাহারাদার হতে পারে।", w: ["চেনা মুখ: আসুন", "অচেনা মুখ: থামুন"] },
        { t: "PC-র মুখ কোনটি?", say: "প্রতিটি নেটওয়ার্ক কার্ডের একটি hardware ঠিকানা আছে, MAC ঠিকানা। প্রতিটি বার্তার একেবারে সামনে তা লেখা থাকে। তাই switch তা সবসময় দেখে। Port security থাকলে সে ঠিকানাটি লিখে রাখে আর মেলায়।", w: ["0002.16D0.89CB", "PC0", "Fa0/1"] },
        { t: "Sticky: সে নিজে শেখে", say: "সব ঠিকানা কি হাতে লিখতে হবে? না। sticky শব্দটি থাকলে switch প্রথম যে ঠিকানা দেখে, সেটি নিয়ে রেখে দেয়। আঠার মতো। সেটিং সেভ করুন, restart-এর পরেও সে ঠিকানাটি মনে রাখে।", w: ["প্রথম PC কথা বলে", "Switch লিখে রাখে", "সবসময়ের জন্য সেভ"] },
        { t: "অচেনার সঙ্গে কী হয়?", say: "তিনটি উপায়ের একটি বাছতে পারেন। protect বার্তা ফেলে দেয় আর কিছু বলে না। restrict-ও ফেলে দেয়, কিন্তু গোনে আর জানায়। shutdown পুরো পোর্ট বন্ধ করে, যতক্ষণ না আপনি এসে চালু করেন।", w: ["protect: চুপ", "restrict: গোনে", "shutdown: পোর্ট বন্ধ"] },
        { t: "আমাদের পরিকল্পনা", say: "প্রথমে দুটি PC কাজ করে, আর switch তাদের শেখে। তারপর একজন অচেনা লোক PC0-র সকেট নেয়। আমরা দুটি উপায় চেষ্টা করি, shutdown আর restrict, আর তুলনা করি। শেষে PC0 ফিরে আসে।", w: ["Switch দুটি PC শেখে", "অচেনা: পোর্ট বন্ধ", "অচেনা: শুধু গোনা হলো", "PC0 ফিরে আসে"] }
      ],
      steps: [
        { t: "রাখুন আর জুড়ুন", do: ["একটি 2960 switch, দুটি PC আর একটি laptop রাখুন।", "PC0 Fa0/1-এ আর PC1 Fa0/2-এ জুড়ুন। Laptop-এ এখনও কেবল নেই।"], why: "Laptop-টি অচেনা লোকের। সে অপেক্ষা করে।" },
        { t: "ঠিকানা", do: ["PC0: 192.168.1.10", "PC1: 192.168.1.20", "Laptop0: 192.168.1.30"], why: "Laptop-এর ঠিকানা ঠিক আছে। তাই পরে না চললে ঠিকানা তার কারণ হতে পারে না।" },
        { t: "পাহারাদার চালু করুন", do: ["Switch খুলুন, CLI।"], why: "শুধু switchport port-security লাইনটিই একে চালু করে। অনেকে এটি ভুলে যায়! বাকি লাইনগুলি বলে: শুধু একটি ঠিকানা, নিজে শেখো, আর অচেনার জন্য পোর্ট বন্ধ করো।" },
        { t: "PC-রা মুখ দেখায়", do: ["PC0 থেকে PC1-কে ping করুন।"], why: "চারটি উত্তর। তারা কথা বলার সময় switch দুটি hardware ঠিকানাই দেখে লিখে রেখেছে।", say: ["PC1, আপনি কি আছেন?", "PC1, আপনি কি আছেন?", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] },
        { t: "পাহারাদারের তালিকা", do: ["তালিকাটি দেখুন।"], why: "দুটি ঠিকানা, SecureSticky, প্রতি পোর্টে একটি। নিয়ম ভাঙার counter 0।" },
        { t: "অচেনা লোক আসে", do: ["PC0-র কেবল খুলুন: উপরে লাল ক্রসে, তারপর কেবলে ক্লিক করুন।", "Laptop-কে Fa0/1-এ জুড়ুন।"], why: "চিহ্নগুলি সবুজ! Switch এখনও জানে না এ কে। Laptop কিছু পাঠালে তবেই সে ঠিকানা দেখে।" },
        { t: "অচেনা লোক চেষ্টা করে", do: ["Laptop থেকে PC1-কে ping করুন।"], why: "কোনো উত্তর নেই। Switch-এর জন্য প্রথম বার্তাটিই যথেষ্ট ছিল।", say: ["192.168.1.20 কার?"] },
        { t: "পোর্ট বন্ধ", do: ["উইন্ডো বন্ধ করে চিহ্নগুলি দেখুন।"], why: "দুদিকেই লাল। অন্য পোর্টে PC1 কাজ করে চলে।" },
        { t: "সে কে ছিল?", do: ["Switch-কে জিজ্ঞেস করুন।"], why: "Secure-shutdown, একবার নিয়ম ভাঙা, আর অচেনার ঠিকানা: 00D0.583A.AC6C। আসল জীবনে এখন আপনি জানেন কোন ডিভাইস খুঁজতে হবে।" },
        { t: "নরম উপায়", do: ["উপায় বদলে restrict করুন।", "পোর্ট বন্ধ করে আবার চালু করুন।"], why: "Secure-shutdown পোর্ট নিজে থেকে ফেরে না। shutdown আর তারপর no shutdown লাগে। Laptop এখনও লাগানো, আর পোর্ট আবার চালু।" },
        { t: "বাইরে, কিন্তু গোনা", do: ["Laptop থেকে PC1-কে আরেকবার ping করুন। আবার হয় না।", "তারপর switch-কে জিজ্ঞেস করুন।"], why: "Secure-up: এবার পোর্ট চালু থাকে। কিন্তু অচেনার সব বার্তা ফেলে দেওয়া হয়েছে, আর counter দেখায় 4।", say: ["192.168.1.20 কার?"] },
        { t: "মুখগুলি সেভ আছে", do: ["সেটিং দেখান আর সেভ করুন।"], why: "Sticky ঠিকানাগুলি সেটিং-এ হাতে লেখার মতোই আছে। write ভুলবেন না, নইলে restart-এর পরে সেগুলি থাকে না।" },
        { t: "PC0 ফিরে আসে", do: ["Laptop-এর কেবল সরান।", "PC0-কে আবার Fa0/1-এ জুড়ুন।"], why: "Switch-এ কিছুই বদলাতে হয় না। সে PC0-কে এখনও চেনে।" },
        { t: "সব চলছে", do: ["PC0 থেকে PC1-কে ping করুন, তারপর ফাইল সেভ করুন।"], why: "চারটি উত্তর। সেভ করা ফাইলে Fa0/1-এ restrict আর Fa0/2-এ shutdown আছে, যাতে আপনি দুটি উপায়ই চেষ্টা করতে পারেন।", say: ["PC1, আপনি কি আছেন?", "PC1, আপনি কি আছেন?", "হ্যাঁ, আমি আছি।", "হ্যাঁ, আমি আছি।"] }
      ],
      fix: [["Command আছে, কিন্তু কিছু হয় না", "একা switchport port-security লাইনটি নেই। সেটিই মূল বোতাম।"], ["Switch বলে এটি dynamic পোর্ট", "আগে লিখুন switchport mode access।"], ["পোর্ট লাল থাকে", "আগে অচেনা ডিভাইস সরান, তারপর পোর্টে shutdown আর no shutdown লিখুন।"], ["আপনার নতুন PC আটকে যায়", "পুরোনো ঠিকানা এখনও sticky। no switchport port-security mac-address sticky আর ঠিকানাটি দিয়ে সরান, তারপর নতুন PC জুড়ুন।"]],
      quiz: ["একজন চালাক আক্রমণকারী laptop-এর hardware ঠিকানা বদলে PC0-র মতো করে। Port security কি সাহায্য করে?", "না। Switch চেনা মুখ দেখে। Port security সহজ ঘটনাগুলি আটকায়। বেশি নিরাপত্তার জন্য 802.1X নিন, যেখানে ডিভাইসের নাম আর পাসওয়ার্ড বা certificate লাগে।"],
      test: [
        { q: "Switch PC-কে কী দিয়ে চেনে?", o: ["IP ঠিকানা", "MAC ঠিকানা", "নাম"], w: "প্রতিটি বার্তার সামনে তা থাকে।" },
        { q: "sticky মানে কী?", o: ["Switch নিজে ঠিকানা শিখে রাখে", "কেবল আঠা দিয়ে লাগানো", "পোর্ট সবসময় বন্ধ"], w: "তাই ঠিকানা হাতে লিখতে হয় না।" },
        { q: "কোন উপায় পোর্ট বন্ধ করে?", o: ["protect", "restrict", "shutdown"], w: "কিছু না বাছলেও এটিই হয়।" },
        { q: "পোর্ট প্রথমে সবুজ ছিল কেন?", o: ["Laptop তখনও কিছু পাঠায়নি", "পাহারাদার ঘুমোচ্ছিল", "Laptop চেনা ছিল"], w: "Switch ঠিকানা দেখে শুধু বার্তায়।" },
        { q: "Secure-shutdown পোর্ট কীভাবে ফেরে?", o: ["এক মিনিট অপেক্ষায়", "shutdown, তারপর no shutdown", "নতুন কেবলে"], w: "আগে কারণ সরান, তারপর চালু করুন।" }
      ],
      ask: [
        ["তিনটি violation mode কী কী?", "Protect চুপচাপ ফেলে দেয়। Restrict ফেলে দেয়, গোনে আর log পাঠায়। Shutdown পোর্টকে err-disabled করে, আর এটিই default।"],
        ["err-disabled মানে কী?", "কোনো গোলমালের জন্য switch পোর্ট বন্ধ করেছে। হাতে বা errdisable recovery দিয়ে ফেরাতে হয়।"],
        ["ঠিকানার সর্বোচ্চ সংখ্যা কোন আক্রমণ আটকায়?", "MAC flooding। আক্রমণকারী MAC table নকল ঠিকানায় ভরে দেয়, তখন switch সব কিছু সব পোর্টে পাঠায়।"],
        ["IP ফোন আর PC একসঙ্গে থাকলে কটি ঠিকানা?", "অন্তত দুটি, প্রায়ই তিনটি, কারণ ফোনটি দুই VLAN-এই দেখা দিতে পারে।"],
        ["কোন পোর্টে port security দেন না?", "অন্য switch-এর দিকের trunk আর uplink-এ। সেখানে অনেক ঠিকানা স্বাভাবিক।"],
        ["802.1X-এর সঙ্গে তফাত কী?", "Port security শুধু MAC ঠিকানা দেখে, যা নকল করা যায়। 802.1X একটি RADIUS server দিয়ে লগইন বা certificate যাচাই করে।"]
      ]
    }
  };
}
