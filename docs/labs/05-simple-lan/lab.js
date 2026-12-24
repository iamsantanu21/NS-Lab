{
  const D = ["PC0", "PC1", "PC2", "Laptop0", "Printer0"], ALL = ["Switch0", ...D, "link"], IPS = D.map(x => x + ".ip"), FULL = [...ALL, ...IPS], bad = {}; for (let i = 7; i < 13; i++) bad[i] = "192.168.20.4";
  // Five devices under one switch, for the drawings before the steps
  const office = (t, top, z = .55) => [70, 195, 320, 445, 570].map((x, i) => ({ k: "line", x: 320, y: 100, x2: x, y2: 250, at: 1 + i * .3 })).concat([{ k: "sw", x: 320, y: 95, t: top, z: .8, at: .1 }], [70, 195, 320, 445, 570].map((x, i) => ({ k: i === 4 ? "printer" : "pc", x, y: 265, t: t[i], z, at: .3 + i * .2 })));
  window.LAB = {
    title: "Simple LAN and ping test",
    goal: "Build a small office network with three PCs, a laptop and a printer. Then find and fix a wrong address.",
    example: "It is like a small office where everyone sits in one room and shares one printer.",
    need: "One 2960 switch, three PCs, one laptop, one printer and straight-through cables",
    file: "05-simple-lan.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 350, y: 104, kind: "switch" },
      PC0: { x: 70, y: 186, ip: "192.168.10.1", mac: "000C.8573.D2E0" }, PC1: { x: 210, y: 186, ip: "192.168.10.2", mac: "00D0.BC1D.70D4" }, PC2: { x: 350, y: 186, ip: "192.168.10.3", mac: "0090.0CA5.7560" },
      Laptop0: { x: 490, y: 186, kind: "laptop", ip: "192.168.10.4", mac: "0001.6425.1A2B", now: bad }, Printer0: { x: 630, y: 186, kind: "printer", ip: "192.168.10.5", mac: "0007.EC85.1295" }
    },
    links: D.map(x => [x, "Switch0"]),
    idea: [
      { t: "Why do we need this?", say: "In an office, people share files and one printer. Buying a printer for every person costs a lot. If all the devices are in one network, everyone can use the same printer.", w: ["One printer each?", "Share one printer"],
        draw: [{ k: "pc", x: 110, y: 110, t: "PC0", z: .7, at: .2 }, { k: "pc", x: 320, y: 110, t: "PC1", z: .7, at: .5 }, { k: "pc", x: 530, y: 110, t: "PC2", z: .7, at: .8 }, { k: "text", x: 320, y: 190, t: 0, at: 3, end: 6 }, { k: "line", x: 110, y: 155, x2: 300, y2: 265, at: 6.5 }, { k: "line", x: 320, y: 155, x2: 320, y2: 265, at: 6.8 }, { k: "line", x: 530, y: 155, x2: 340, y2: 265, at: 7.1 }, { k: "printer", x: 320, y: 290, t: "Printer0", z: .8, at: 6 }, { k: "text", x: 320, y: 365, t: 1, at: 7.5 }] },
      { t: "Think of houses on one street", say: "On one street, neighbours can walk to each other. All these houses have the same street name, and each has its own number. If one house has the wrong street name on its door, nobody can find it.", w: ["Street 10", "House 1", "House 2", "Street 20?", "Where is house 4?"],
        draw: [{ k: "road", x: 40, y: 270, x2: 600, y2: 270, at: .2 }, { k: "house", x: 110, y: 190, t: 1, at: .5 }, { k: "house", x: 290, y: 190, t: 2, at: .9 }, { k: "house", x: 500, y: 190, t: 3, at: 1.3 }, { k: "text", x: 200, y: 310, t: 0, at: 2.5 }, { k: "say", x: 290, y: 85, t: 4, at: 8 }, { k: "row", x: 500, y: 100, no: true, at: 7 }] },
      { t: "What is a LAN?", say: "A network inside one place, such as a home, a school or an office, is called a LAN. This means Local Area Network. A switch in the middle joins all the devices.", w: ["LAN", "One place, one network"],
        draw: [...office(["PC0", "PC1", "PC2", "Laptop0", "Printer0"], "Switch0"), { k: "text", x: 320, y: 345, t: 1, at: 3.5 }] },
      { t: "Same street, different house", say: "In a LAN, the first part of every IP address must be the same. Here it is 192.168.10. The last number must be different for each device. This is how they find each other.", w: ["Street", "House", "Same for all", "Different for each"],
        draw: [{ k: "ip", x: 320, y: 90, net: "192.168.10", host: ".1", at: .4 }, { k: "ip", x: 320, y: 160, net: "192.168.10", host: ".2", at: 1.2 }, { k: "ip", x: 320, y: 230, net: "192.168.10", host: ".3", at: 2 }, { k: "text", x: 230, y: 300, t: 2, at: 3.5 }, { k: "text", x: 460, y: 300, t: 3, at: 6.5 }] },
      { t: "Ping finds the problem", say: "When something does not work, we ask with ping. If the answer comes back, the path is good. If there is no answer, we check the cable and the address. We will make one mistake on purpose, and then find it.", w: ["Are you there?", "Yes, I am here.", "No answer", "Check the address"],
        draw: [{ k: "line", x: 130, y: 120, x2: 510, y2: 120, at: .3 }, { k: "pc", x: 110, y: 120, t: "PC0", z: .75, at: .1 }, { k: "pc", x: 530, y: 120, t: "PC1", z: .75, at: .2 }, { k: "go", icon: "icmp", x: 170, y: 105, x2: 470, y2: 105, at: 1.5 }, { k: "say", x: 530, y: 48, t: 1, at: 3.2 }, { k: "line", x: 130, y: 280, x2: 510, y2: 280, at: 5 }, { k: "pc", x: 110, y: 280, t: "PC0", z: .75, at: 5 }, { k: "pc", x: 530, y: 280, t: "Laptop0", z: .75, at: 5 }, { k: "go", icon: "icmp", x: 170, y: 265, x2: 300, y2: 265, at: 6 }, { k: "row", x: 320, y: 280, no: true, at: 7.6 }, { k: "text", x: 320, y: 335, t: 2, at: 8 }, { k: "text", x: 320, y: 368, t: 3, at: 9.5 }] },
      { t: "Our plan", say: "We will build the office network, test it, and fix one wrong address.", w: ["Place a switch and five devices", "Join them with cables", "Give each one an address", "Ping, find the mistake, fix it"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Place the switch", img: "01-switch", hi: [645, 300, 70, 65], show: ["Switch0"], do: ["Click Network Devices, then Switches, then 2960.", "Click the middle of the white area."], why: "The switch is the meeting point. Every device will join it." },
      { t: "Open the end devices", img: "02-end-devices", hi: [212, 618, 240, 40], show: ["Switch0"], do: ["Click End Devices.", "Look at the list. The first is PC, the second is Laptop, and Printer is a little to the right."], why: "End devices are the things people use." },
      { t: "Place five devices", img: "03-placed", hi: [405, 180, 555, 330], show: ALL.slice(0, 6), do: ["Place three PCs above the switch.", "Place a Laptop at the bottom left.", "Place a Printer at the bottom right."], why: "This is our small office." },
      { t: "Take a cable to PC0", img: "04-port-pc0", hi: [441, 275, 139, 22], show: ALL.slice(0, 6), do: ["Click Connections, then Copper Straight-Through.", "Click PC0 and choose FastEthernet0."], why: "A PC and a switch are different kinds of device, so the cable is straight-through." },
      { t: "Choose a port on the switch", img: "05-port-switch", hi: [682, 26, 158, 21], show: ALL.slice(0, 6), do: ["Click Switch0.", "Choose FastEthernet0/1."], why: "The switch has 24 FastEthernet ports. We use them in order, so it is easy to remember who is where." },
      { t: "Join the others", img: "06-green", hi: [405, 185, 560, 325], show: ALL, do: ["Join PC1 to FastEthernet0/2 and PC2 to FastEthernet0/3.", "Join Laptop0 to FastEthernet0/4 and Printer0 to FastEthernet0/5.", "Click Fast Forward Time and wait for green lights."], why: "Green on both ends means the cable and the port are fine." },
      { t: "Give PC0 an address", img: "07-ip-pc0", hi: [420, 199, 646, 50], show: [...ALL, "PC0.ip"], do: ["Open PC0, then Desktop, then IP Configuration.", "Type 192.168.10.1 and press Tab."], why: "Tab fills in the subnet mask for you: 255.255.255.0" },
      { t: "Make one mistake on purpose", img: "08-ip-laptop", hi: [420, 199, 646, 50], show: FULL.filter(x => x !== "Printer0.ip"), do: ["PC1 gets 192.168.10.2 and PC2 gets 192.168.10.3", "On Laptop0 type 192.168.20.4, which is wrong."], why: "The laptop now has street 20, but everyone else is on street 10. This is a very common mistake in real offices." },
      { t: "Give the printer an address", img: "09-printer", hi: [545, 300, 516, 52], show: FULL, do: ["Open Printer0 and click the Config tab.", "Click FastEthernet0 on the left.", "Type 192.168.10.5 in the IPv4 Address box."], why: "A printer has no Desktop tab, so its address goes in Config." },
      { t: "Check your own address", img: "10-ipconfig", hi: [420, 155, 440, 160], show: FULL, do: ["Open PC0, then Desktop, then Command Prompt.", "Type the command below."], cmd: "ipconfig", why: "Always check your own address first. This command shows the address and the mask." },
      { t: "Ping PC1", img: "11-ping", hi: [420, 465, 420, 190], show: FULL, do: ["Type the command below on PC0."], cmd: "ping 192.168.10.2", why: "Four answers came back, so PC0 and PC1 can talk.",
        flow: [["PC0", "Switch0", "ICMP", "Are you there?", "req", ["PC0", "PC1"]], ["Switch0", "PC1", "ICMP", "This is for you.", "req", ["PC0", "PC1"]], ["PC1", "Switch0", "ICMP", "Yes, I am here.", "rep", ["PC1", "PC0"]], ["Switch0", "PC0", "ICMP", "Here is the answer.", "rep", ["PC1", "PC0"]]] },
      { t: "The laptop does not answer", img: "12-failed", hi: [420, 490, 420, 175], show: FULL, do: ["Ping the printer at 192.168.10.5. It answers.", "Now ping the laptop with the command below.", "You see Request timed out four times."], cmd: "ping 192.168.10.4", why: "The printer works, so PC0 and the switch are fine. The problem must be at the laptop.",
        flow: [["PC0", "Switch0", "ARP", "Who has 192.168.10.4?", "req", ["PC0", "Laptop0"]], ["Switch0", ["PC1", "PC2", "Laptop0", "Printer0"], "ARP", "Nobody has this address.", "req", ["PC0", "Laptop0"]]] },
      { t: "Find the mistake", img: "13-find", hi: [420, 252, 440, 36], show: FULL, do: ["Open the Command Prompt on Laptop0.", "Type the command below and read the address."], cmd: "ipconfig", why: "It says 192.168.20.4, but it should say 192.168.10.4. The street is wrong." },
      { t: "Fix the address", img: "14-fixed", hi: [420, 199, 646, 26], show: FULL, do: ["Close the Command Prompt and open IP Configuration.", "Change the address to 192.168.10.4"], why: "Now all five devices are on the same street." },
      { t: "Test again", img: "15-works", hi: [420, 268, 420, 200], show: FULL, do: ["Go back to PC0 and send the same ping again.", "This time you get four answers."], cmd: "ping 192.168.10.4", why: "After every repair, do the same test again. Only then is the job finished.",
        flow: [["PC0", "Switch0", "ICMP", "Are you there?", "req", ["PC0", "Laptop0"]], ["Switch0", "Laptop0", "ICMP", "This is for you.", "req", ["PC0", "Laptop0"]], ["Laptop0", "Switch0", "ICMP", "Yes, I am here.", "rep", ["Laptop0", "PC0"]], ["Switch0", "PC0", "ICMP", "Here is the answer.", "rep", ["Laptop0", "PC0"]]] },
      { t: "Save your work", img: "16-save", hi: [63, 45, 32, 31], show: FULL, do: ["Click the Save icon, or press Ctrl+S.", "Keep this file. The next two labs use it."], why: "You can also download our finished file and compare." }
    ],
    fix: [["Every ping fails", "Check that all lights are green, then type ipconfig on PC0 and check its address."], ["You cannot find the address box on the printer", "Click the Config tab, then FastEthernet0 on the left."], ["Two devices have the same address", "Each device needs its own last number. Change one of them."]],
    quiz: ["Add a second laptop to this LAN. Which address can you give it?", "Any address from 192.168.10.6 to 192.168.10.254. The first part stays 192.168.10 and the last number must be free."],
    test: [
      { q: "What does LAN mean?", o: ["Local Area Network", "Long Area Network", "Laptop And Network"], a: 0, w: "A LAN is a network inside one place, such as a home or an office." },
      { q: "Which address is on the same network as 192.168.10.1, with mask 255.255.255.0?", o: ["192.168.20.1", "192.168.10.77", "10.168.192.1"], a: 1, w: "The first three numbers must be the same: 192.168.10" },
      { q: "Which command shows the address of your own PC?", o: ["ping", "show", "ipconfig"], a: 2, w: "ipconfig shows the address and the subnet mask." },
      { q: "PC0 can reach the printer but not the laptop. Where do you look first?", o: ["At the laptop", "At PC0", "At the printer"], a: 0, w: "PC0 and the switch already work, so the laptop is the likely place." },
      { q: "Where do you set the address of a printer in Packet Tracer?", o: ["Desktop tab", "Config tab", "CLI tab"], a: 1, w: "A printer has no Desktop tab. Use Config, then FastEthernet0." }
    ],
    ask: [
      ["What is a LAN?", "A Local Area Network joins devices in a small place, such as a home, an office or a school. It is fast and is usually managed by its owner."],
      ["What is the difference between LAN and WAN?", "A LAN covers one place. A WAN, or Wide Area Network, joins LANs in different cities or countries, often through a service provider. The internet is the largest WAN."],
      ["A PC cannot reach another PC in the same LAN. What do you check?", "First the cable and lights, then ipconfig on both PCs. The network part and the mask must match, and the addresses must be different. Then ping again and look at the firewall."],
      ["Do two PCs in the same subnet need a default gateway to talk?", "No. They find each other with ARP and talk directly through the switch. A gateway is needed only for other networks."],
      ["What does Request timed out mean?", "No reply came back in time. The other device may be off, have a different address, block ping, or the path may be broken."]
    ],
    hi: {
      title: "सरल LAN और ping जाँच", goal: "तीन PC, एक लैपटॉप और एक प्रिंटर से छोटे दफ़्तर का नेटवर्क बनाएँ। फिर एक ग़लत पता ढूँढकर ठीक करें।",
      example: "यह ऐसा छोटा दफ़्तर है जहाँ सब एक कमरे में बैठते हैं और एक ही प्रिंटर इस्तेमाल करते हैं।", need: "एक 2960 switch, तीन PC, एक लैपटॉप, एक प्रिंटर और straight-through केबल",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "दफ़्तर में लोग फ़ाइलें और प्रिंटर मिलकर इस्तेमाल करते हैं। हर एक के लिए अलग प्रिंटर ख़रीदना महँगा है। सारे डिवाइस एक नेटवर्क में हों तो सब एक ही प्रिंटर से काम चला सकते हैं।", w: ["सबका अलग प्रिंटर?", "सबका एक प्रिंटर"] },
        { t: "एक गली के घर सोचिए", say: "एक गली के पड़ोसी एक-दूसरे के घर पैदल जा सकते हैं। सबकी गली का नाम एक है और हर घर का नंबर अलग। अगर किसी घर पर ग़लत गली का नाम लिखा हो, तो उसे कोई नहीं ढूँढ पाएगा।", w: ["गली 10", "घर 1", "घर 2", "गली 20?", "घर 4 कहाँ है?"] },
        { t: "LAN क्या है?", say: "एक ही जगह के नेटवर्क को LAN कहते हैं, जैसे घर, स्कूल या दफ़्तर का नेटवर्क। इसका पूरा नाम Local Area Network है। बीच में एक switch सारे डिवाइस जोड़ता है।", w: ["LAN", "एक जगह, एक नेटवर्क"] },
        { t: "गली एक, घर अलग", say: "LAN में हर IP पते का पहला हिस्सा एक जैसा होना चाहिए। यहाँ वह 192.168.10 है। आख़िरी नंबर हर डिवाइस का अलग होना चाहिए। इसी से वे एक-दूसरे को ढूँढते हैं।", w: ["गली", "घर", "सबका एक जैसा", "हर एक का अलग"] },
        { t: "Ping गड़बड़ी ढूँढता है", say: "कुछ काम न करे तो हम ping से पूछते हैं। जवाब आए तो रास्ता ठीक है। जवाब न आए तो हम केबल और पता जाँचते हैं। हम जान-बूझकर एक ग़लती करेंगे और फिर उसे ढूँढेंगे।", w: ["क्या आप वहाँ हैं?", "हाँ, मैं यहाँ हूँ।", "जवाब नहीं आया", "पता जाँचें"] },
        { t: "हमारी योजना", say: "हम दफ़्तर का नेटवर्क बनाएँगे, उसे जाँचेंगे और एक ग़लत पता ठीक करेंगे।", w: ["एक switch और पाँच डिवाइस रखें", "केबल से जोड़ें", "हर एक को पता दें", "Ping करें, ग़लती ढूँढें, ठीक करें"] }
      ],
      steps: [
        { t: "Switch रखें", do: ["Network Devices पर क्लिक करें, फिर Switches, फिर 2960।", "सफ़ेद जगह के बीच में क्लिक करें।"], why: "Switch मिलने की जगह है। हर डिवाइस इसी से जुड़ेगा।" },
        { t: "End devices खोलें", do: ["End Devices पर क्लिक करें।", "सूची देखें। पहला PC है, दूसरा Laptop, और Printer थोड़ा दाईं ओर है।"], why: "End devices वे चीज़ें हैं जिन्हें लोग इस्तेमाल करते हैं।" },
        { t: "पाँच डिवाइस रखें", do: ["तीन PC switch के ऊपर रखें।", "नीचे बाईं ओर एक Laptop रखें।", "नीचे दाईं ओर एक Printer रखें।"], why: "यही हमारा छोटा दफ़्तर है।" },
        { t: "PC0 पर केबल लगाएँ", do: ["Connections पर क्लिक करें, फिर Copper Straight-Through पर।", "PC0 पर क्लिक करें और FastEthernet0 चुनें।"], why: "PC और switch अलग तरह के डिवाइस हैं, इसलिए केबल straight-through है।" },
        { t: "Switch पर पोर्ट चुनें", do: ["Switch0 पर क्लिक करें।", "FastEthernet0/1 चुनें।"], why: "Switch में 24 FastEthernet पोर्ट हैं। हम इन्हें क्रम से लगाते हैं, ताकि याद रहे कि कौन कहाँ है।" },
        { t: "बाक़ी डिवाइस जोड़ें", do: ["PC1 को FastEthernet0/2 और PC2 को FastEthernet0/3 से जोड़ें।", "Laptop0 को FastEthernet0/4 और Printer0 को FastEthernet0/5 से जोड़ें।", "Fast Forward Time पर क्लिक करें और हरी लाइट का इंतज़ार करें।"], why: "दोनों सिरों पर हरा मतलब केबल और पोर्ट ठीक हैं।" },
        { t: "PC0 को पता दें", do: ["PC0 खोलें, फिर Desktop, फिर IP Configuration।", "192.168.10.1 लिखें और Tab दबाएँ।"], why: "Tab दबाने पर subnet mask अपने-आप भर जाता है: 255.255.255.0" },
        { t: "जान-बूझकर एक ग़लती करें", do: ["PC1 को 192.168.10.2 और PC2 को 192.168.10.3 दें", "Laptop0 पर 192.168.20.4 लिखें, जो ग़लत है।"], why: "अब लैपटॉप की गली 20 है, पर बाक़ी सब गली 10 में हैं। असली दफ़्तरों में यह ग़लती बहुत होती है।" },
        { t: "प्रिंटर को पता दें", do: ["Printer0 खोलें और Config टैब पर क्लिक करें।", "बाईं ओर FastEthernet0 पर क्लिक करें।", "IPv4 Address के डिब्बे में 192.168.10.5 लिखें।"], why: "प्रिंटर में Desktop टैब नहीं होता, इसलिए उसका पता Config में लिखते हैं।" },
        { t: "पहले अपना पता देखें", do: ["PC0 खोलें, फिर Desktop, फिर Command Prompt।", "नीचे दी गई कमांड लिखें।"], why: "हमेशा पहले अपना पता जाँचें। यह कमांड पता और mask दिखाती है।" },
        { t: "PC1 को ping करें", do: ["PC0 पर नीचे दी गई कमांड लिखें।"], why: "चार जवाब वापस आए, यानी PC0 और PC1 बात कर सकते हैं।", say: ["क्या आप वहाँ हैं?", "यह आपके लिए है।", "हाँ, मैं यहाँ हूँ।", "यह रहा जवाब।"] },
        { t: "लैपटॉप जवाब नहीं देता", do: ["प्रिंटर को 192.168.10.5 पर ping करें। वह जवाब देता है।", "अब नीचे दी गई कमांड से लैपटॉप को ping करें।", "चार बार Request timed out लिखा आता है।"], why: "प्रिंटर चल रहा है, यानी PC0 और switch ठीक हैं। गड़बड़ी लैपटॉप में होगी।", say: ["192.168.10.4 किसके पास है?", "यह पता किसी के पास नहीं है।"] },
        { t: "ग़लती ढूँढें", do: ["Laptop0 पर Command Prompt खोलें।", "नीचे दी गई कमांड लिखें और पता पढ़ें।"], why: "यहाँ 192.168.20.4 लिखा है, जबकि 192.168.10.4 होना चाहिए। गली ग़लत है।" },
        { t: "पता ठीक करें", do: ["Command Prompt बंद करें और IP Configuration खोलें।", "पता बदलकर 192.168.10.4 करें"], why: "अब पाँचों डिवाइस एक ही गली में हैं।" },
        { t: "फिर से जाँचें", do: ["PC0 पर लौटें और वही ping फिर भेजें।", "इस बार चार जवाब आते हैं।"], why: "ठीक करने के बाद हर बार वही जाँच दोबारा करें। काम तभी पूरा होता है।", say: ["क्या आप वहाँ हैं?", "यह आपके लिए है।", "हाँ, मैं यहाँ हूँ।", "यह रहा जवाब।"] },
        { t: "काम सेव करें", do: ["Save आइकन पर क्लिक करें या Ctrl+S दबाएँ।", "यह फ़ाइल सँभालकर रखें। अगली दो लैब में यही काम आएगी।"], why: "आप हमारी पूरी फ़ाइल डाउनलोड करके मिला भी सकते हैं।" }
      ],
      fix: [["हर ping नाकाम होता है", "देखें कि सारी लाइट हरी हैं, फिर PC0 पर ipconfig लिखकर उसका पता जाँचें।"], ["प्रिंटर में पते का डिब्बा नहीं मिल रहा", "Config टैब पर क्लिक करें, फिर बाईं ओर FastEthernet0 पर।"], ["दो डिवाइस का पता एक जैसा है", "हर डिवाइस का आख़िरी नंबर अलग होना चाहिए। एक का नंबर बदलें।"]],
      quiz: ["इस LAN में दूसरा लैपटॉप जोड़ें। उसे कौन-सा पता दे सकते हैं?", "192.168.10.6 से 192.168.10.254 तक कोई भी पता। पहला हिस्सा 192.168.10 ही रहेगा और आख़िरी नंबर ख़ाली होना चाहिए।"],
      test: [
        { q: "LAN का पूरा नाम क्या है?", o: ["Local Area Network", "Long Area Network", "Laptop And Network"], w: "LAN एक ही जगह का नेटवर्क है, जैसे घर या दफ़्तर का।" },
        { q: "Mask 255.255.255.0 हो तो 192.168.10.1 वाले नेटवर्क में कौन-सा पता है?", o: ["192.168.20.1", "192.168.10.77", "10.168.192.1"], w: "पहले तीन नंबर एक जैसे होने चाहिए: 192.168.10" },
        { q: "अपने PC का पता कौन-सी कमांड दिखाती है?", o: ["ping", "show", "ipconfig"], w: "ipconfig पता और subnet mask दिखाती है।" },
        { q: "PC0 प्रिंटर तक पहुँचता है, पर लैपटॉप तक नहीं। पहले कहाँ देखेंगे?", o: ["लैपटॉप पर", "PC0 पर", "प्रिंटर पर"], w: "PC0 और switch तो चल रहे हैं, इसलिए गड़बड़ी लैपटॉप में हो सकती है।" },
        { q: "Packet Tracer में प्रिंटर का पता कहाँ लिखते हैं?", o: ["Desktop टैब", "Config टैब", "CLI टैब"], w: "प्रिंटर में Desktop टैब नहीं होता। Config में FastEthernet0 चुनें।" }
      ],
      ask: [
        ["LAN क्या है?", "Local Area Network छोटी जगह के डिवाइस जोड़ता है, जैसे घर, दफ़्तर या स्कूल। यह तेज़ होता है और आम तौर पर इसका मालिक ही इसे सँभालता है।"],
        ["LAN और WAN में क्या फ़र्क़ है?", "LAN एक जगह का होता है। WAN यानी Wide Area Network अलग शहरों या देशों के LAN जोड़ता है, अक्सर किसी service provider के ज़रिये। इंटरनेट सबसे बड़ा WAN है।"],
        ["एक ही LAN में एक PC दूसरे तक नहीं पहुँच रहा। क्या जाँचेंगे?", "पहले केबल और लाइट, फिर दोनों PC पर ipconfig। Network वाला हिस्सा और mask मिलने चाहिए और पते अलग होने चाहिए। फिर ping करें और firewall देखें।"],
        ["एक ही subnet के दो PC को बात करने के लिए default gateway चाहिए?", "नहीं। वे ARP से एक-दूसरे को ढूँढते हैं और switch से होकर सीधे बात करते हैं। Gateway सिर्फ़ दूसरे नेटवर्क के लिए चाहिए।"],
        ["Request timed out का क्या मतलब है?", "समय पर जवाब नहीं आया। दूसरा डिवाइस बंद हो सकता है, उसका पता अलग हो सकता है, वह ping रोक रहा हो सकता है या रास्ता टूटा हो सकता है।"]
      ]
    },
    bn: {
      title: "সহজ LAN ও ping পরীক্ষা", goal: "তিনটি PC, একটি ল্যাপটপ আর একটি প্রিন্টার দিয়ে ছোট অফিসের নেটওয়ার্ক বানান। তারপর একটি ভুল ঠিকানা খুঁজে ঠিক করুন।",
      example: "এটি এমন একটি ছোট অফিসের মতো, যেখানে সবাই এক ঘরে বসে আর একটিই প্রিন্টার ব্যবহার করে।", need: "একটি 2960 switch, তিনটি PC, একটি ল্যাপটপ, একটি প্রিন্টার ও straight-through কেবল",
      idea: [
        { t: "এটি কেন দরকার?", say: "অফিসে সবাই ফাইল আর প্রিন্টার ভাগ করে ব্যবহার করে। প্রত্যেকের জন্য আলাদা প্রিন্টার কিনলে অনেক খরচ। সব ডিভাইস এক নেটওয়ার্কে থাকলে সবাই একই প্রিন্টার ব্যবহার করতে পারে।", w: ["সবার আলাদা প্রিন্টার?", "সবার একটি প্রিন্টার"] },
        { t: "এক রাস্তার বাড়ি ভাবুন", say: "এক রাস্তার প্রতিবেশীরা হেঁটেই একে অন্যের বাড়ি যেতে পারে। সবার রাস্তার নাম এক, আর প্রতিটি বাড়ির নম্বর আলাদা। কোনো বাড়িতে ভুল রাস্তার নাম লেখা থাকলে কেউ তাকে খুঁজে পায় না।", w: ["রাস্তা ১০", "বাড়ি ১", "বাড়ি ২", "রাস্তা ২০?", "বাড়ি ৪ কোথায়?"] },
        { t: "LAN কী?", say: "একটি জায়গার ভেতরের নেটওয়ার্ককে LAN বলে, যেমন বাড়ি, স্কুল বা অফিসের নেটওয়ার্ক। পুরো নাম Local Area Network। মাঝখানে একটি switch সব ডিভাইস জোড়ে।", w: ["LAN", "এক জায়গা, এক নেটওয়ার্ক"] },
        { t: "রাস্তা এক, বাড়ি আলাদা", say: "LAN-এ প্রতিটি IP ঠিকানার প্রথম অংশ একই হতে হবে। এখানে সেটি 192.168.10। শেষ নম্বরটি প্রতিটি ডিভাইসের আলাদা হতে হবে। এভাবেই তারা একে অন্যকে খুঁজে পায়।", w: ["রাস্তা", "বাড়ি", "সবার একই", "প্রত্যেকের আলাদা"] },
        { t: "Ping সমস্যা খুঁজে দেয়", say: "কিছু কাজ না করলে আমরা ping দিয়ে জিজ্ঞাসা করি। উত্তর এলে পথ ঠিক আছে। উত্তর না এলে কেবল আর ঠিকানা দেখি। আমরা ইচ্ছে করে একটি ভুল করব, তারপর সেটি খুঁজব।", w: ["আপনি কি আছেন?", "হ্যাঁ, আমি আছি।", "উত্তর আসেনি", "ঠিকানা দেখুন"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা অফিসের নেটওয়ার্ক বানাব, পরীক্ষা করব, আর একটি ভুল ঠিকানা ঠিক করব।", w: ["একটি switch ও পাঁচটি ডিভাইস রাখুন", "কেবল দিয়ে জুড়ুন", "প্রত্যেককে ঠিকানা দিন", "Ping করুন, ভুল খুঁজুন, ঠিক করুন"] }
      ],
      steps: [
        { t: "Switch রাখুন", do: ["Network Devices-এ ক্লিক করুন, তারপর Switches, তারপর 2960।", "সাদা জায়গার মাঝখানে ক্লিক করুন।"], why: "Switch হলো মিলনের জায়গা। সব ডিভাইস এতেই জুড়বে।" },
        { t: "End devices খুলুন", do: ["End Devices-এ ক্লিক করুন।", "তালিকা দেখুন। প্রথমটি PC, দ্বিতীয়টি Laptop, আর Printer একটু ডান দিকে।"], why: "মানুষ যেসব জিনিস ব্যবহার করে, সেগুলোই end devices।" },
        { t: "পাঁচটি ডিভাইস রাখুন", do: ["তিনটি PC রাখুন switch-এর ওপরে।", "নিচে বাঁ দিকে একটি Laptop রাখুন।", "নিচে ডান দিকে একটি Printer রাখুন।"], why: "এটিই আমাদের ছোট অফিস।" },
        { t: "PC0-তে কেবল লাগান", do: ["Connections-এ ক্লিক করুন, তারপর Copper Straight-Through-এ।", "PC0-তে ক্লিক করে FastEthernet0 বাছুন।"], why: "PC আর switch আলাদা ধরনের ডিভাইস, তাই কেবল straight-through।" },
        { t: "Switch-এ পোর্ট বাছুন", do: ["Switch0-তে ক্লিক করুন।", "FastEthernet0/1 বাছুন।"], why: "Switch-এ ২৪টি FastEthernet পোর্ট আছে। আমরা পরপর ব্যবহার করি, যাতে কে কোথায় তা মনে থাকে।" },
        { t: "বাকি ডিভাইস জুড়ুন", do: ["PC1-কে FastEthernet0/2-তে আর PC2-কে FastEthernet0/3-তে জুড়ুন।", "Laptop0-কে FastEthernet0/4-এ আর Printer0-কে FastEthernet0/5-এ জুড়ুন।", "Fast Forward Time-এ ক্লিক করে সবুজ আলোর অপেক্ষা করুন।"], why: "দুই মাথায় সবুজ মানে কেবল আর পোর্ট ঠিক আছে।" },
        { t: "PC0-কে ঠিকানা দিন", do: ["PC0 খুলুন, তারপর Desktop, তারপর IP Configuration।", "192.168.10.1 লিখে Tab চাপুন।"], why: "Tab চাপলে subnet mask নিজে থেকেই ভরে যায়: 255.255.255.0" },
        { t: "ইচ্ছে করে একটি ভুল করুন", do: ["PC1-কে 192.168.10.2 আর PC2-কে 192.168.10.3 দিন", "Laptop0-তে 192.168.20.4 লিখুন, যেটি ভুল।"], why: "এখন ল্যাপটপের রাস্তা ২০, কিন্তু বাকি সবাই রাস্তা ১০-এ। আসল অফিসে এই ভুল খুব হয়।" },
        { t: "প্রিন্টারকে ঠিকানা দিন", do: ["Printer0 খুলে Config ট্যাবে ক্লিক করুন।", "বাঁ দিকে FastEthernet0-তে ক্লিক করুন।", "IPv4 Address ঘরে 192.168.10.5 লিখুন।"], why: "প্রিন্টারে Desktop ট্যাব নেই, তাই তার ঠিকানা Config-এ লিখতে হয়।" },
        { t: "আগে নিজের ঠিকানা দেখুন", do: ["PC0 খুলুন, তারপর Desktop, তারপর Command Prompt।", "নিচের কমান্ডটি লিখুন।"], why: "সব সময় আগে নিজের ঠিকানা দেখুন। এই কমান্ড ঠিকানা আর mask দেখায়।" },
        { t: "PC1-কে ping করুন", do: ["PC0-তে নিচের কমান্ডটি লিখুন।"], why: "চারটি উত্তর ফিরেছে, মানে PC0 আর PC1 কথা বলতে পারে।", say: ["আপনি কি আছেন?", "এটি আপনার জন্য।", "হ্যাঁ, আমি আছি।", "এই নিন উত্তর।"] },
        { t: "ল্যাপটপ উত্তর দেয় না", do: ["প্রিন্টারকে 192.168.10.5 ঠিকানায় ping করুন। সে উত্তর দেয়।", "এবার নিচের কমান্ড দিয়ে ল্যাপটপকে ping করুন।", "চারবার Request timed out লেখা আসে।"], why: "প্রিন্টার চলছে, মানে PC0 আর switch ঠিক আছে। সমস্যা নিশ্চয়ই ল্যাপটপে।", say: ["192.168.10.4 কার?", "এই ঠিকানা কারও নয়।"] },
        { t: "ভুলটি খুঁজুন", do: ["Laptop0-তে Command Prompt খুলুন।", "নিচের কমান্ডটি লিখে ঠিকানা পড়ুন।"], why: "এখানে 192.168.20.4 লেখা, কিন্তু হওয়ার কথা 192.168.10.4। রাস্তাটি ভুল।" },
        { t: "ঠিকানা ঠিক করুন", do: ["Command Prompt বন্ধ করে IP Configuration খুলুন।", "ঠিকানা বদলে 192.168.10.4 করুন"], why: "এখন পাঁচটি ডিভাইসই এক রাস্তায়।" },
        { t: "আবার পরীক্ষা করুন", do: ["PC0-তে ফিরে একই ping আবার পাঠান।", "এবার চারটি উত্তর আসে।"], why: "প্রতিবার ঠিক করার পর একই পরীক্ষা আবার করুন। তবেই কাজ শেষ।", say: ["আপনি কি আছেন?", "এটি আপনার জন্য।", "হ্যাঁ, আমি আছি।", "এই নিন উত্তর।"] },
        { t: "কাজ সেভ করুন", do: ["Save আইকনে ক্লিক করুন বা Ctrl+S চাপুন।", "ফাইলটি রেখে দিন। পরের দুটি ল্যাবে এটিই লাগবে।"], why: "আমাদের তৈরি ফাইলটি ডাউনলোড করে মিলিয়েও দেখতে পারেন।" }
      ],
      fix: [["সব ping ব্যর্থ হয়", "সব আলো সবুজ কি না দেখুন, তারপর PC0-তে ipconfig লিখে তার ঠিকানা দেখুন।"], ["প্রিন্টারে ঠিকানার ঘর পাচ্ছি না", "Config ট্যাবে ক্লিক করুন, তারপর বাঁ দিকে FastEthernet0-তে।"], ["দুটি ডিভাইসের ঠিকানা একই", "প্রতিটি ডিভাইসের শেষ নম্বর আলাদা হতে হবে। একটির নম্বর বদলান।"]],
      quiz: ["এই LAN-এ দ্বিতীয় একটি ল্যাপটপ যোগ করুন। তাকে কোন ঠিকানা দেওয়া যায়?", "192.168.10.6 থেকে 192.168.10.254 পর্যন্ত যেকোনো ঠিকানা। প্রথম অংশ 192.168.10 থাকবে, আর শেষ নম্বরটি খালি হতে হবে।"],
      test: [
        { q: "LAN-এর পুরো নাম কী?", o: ["Local Area Network", "Long Area Network", "Laptop And Network"], w: "LAN হলো একটি জায়গার ভেতরের নেটওয়ার্ক, যেমন বাড়ি বা অফিসের।" },
        { q: "Mask 255.255.255.0 হলে 192.168.10.1-এর নেটওয়ার্কে কোন ঠিকানা আছে?", o: ["192.168.20.1", "192.168.10.77", "10.168.192.1"], w: "প্রথম তিনটি নম্বর একই হতে হবে: 192.168.10" },
        { q: "নিজের PC-র ঠিকানা কোন কমান্ড দেখায়?", o: ["ping", "show", "ipconfig"], w: "ipconfig ঠিকানা আর subnet mask দেখায়।" },
        { q: "PC0 প্রিন্টারে পৌঁছায়, কিন্তু ল্যাপটপে নয়। আগে কোথায় দেখবেন?", o: ["ল্যাপটপে", "PC0-তে", "প্রিন্টারে"], w: "PC0 আর switch তো চলছে, তাই সমস্যা ল্যাপটপেই থাকার কথা।" },
        { q: "Packet Tracer-এ প্রিন্টারের ঠিকানা কোথায় লেখে?", o: ["Desktop ট্যাব", "Config ট্যাব", "CLI ট্যাব"], w: "প্রিন্টারে Desktop ট্যাব নেই। Config-এ FastEthernet0 বাছুন।" }
      ],
      ask: [
        ["LAN কী?", "Local Area Network ছোট জায়গার ডিভাইস জোড়ে, যেমন বাড়ি, অফিস বা স্কুল। এটি দ্রুত, আর সাধারণত মালিকই এটি সামলায়।"],
        ["LAN আর WAN-এর পার্থক্য কী?", "LAN এক জায়গার। WAN মানে Wide Area Network, এটি আলাদা শহর বা দেশের LAN জোড়ে, প্রায়ই কোনো service provider-এর মাধ্যমে। ইন্টারনেট সবচেয়ে বড় WAN।"],
        ["একই LAN-এ একটি PC অন্যটিতে পৌঁছাচ্ছে না। কী দেখবেন?", "আগে কেবল আর আলো, তারপর দুই PC-তেই ipconfig। Network অংশ আর mask মিলতে হবে, ঠিকানা আলাদা হতে হবে। তারপর ping করুন আর firewall দেখুন।"],
        ["একই subnet-এর দুটি PC-র কথা বলতে default gateway লাগে?", "না। তারা ARP দিয়ে একে অন্যকে খোঁজে আর switch দিয়ে সরাসরি কথা বলে। Gateway লাগে শুধু অন্য নেটওয়ার্কের জন্য।"],
        ["Request timed out মানে কী?", "সময়মতো উত্তর আসেনি। অন্য ডিভাইসটি বন্ধ থাকতে পারে, তার ঠিকানা আলাদা হতে পারে, ping আটকাতে পারে, বা পথ ভাঙা হতে পারে।"]
      ]
    }
  };
}
