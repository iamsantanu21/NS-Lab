{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", R1 = "00D0.97D7.A501", IR = "192.168.1.1", IS = "192.168.1.5", N = "c2900-universalk9-mz.SPA.155-3.M4a.bin";
  window.LAB = {
    title: "TFTP backup and IOS upgrade",
    goal: "Save a copy of the router's settings on a server, bring them back after a mistake, and give the router a newer system.",
    example: "You save the photos of your phone on a computer. If the phone breaks, the photos are safe. Then you update the phone. We do the same with a router.",
    need: "The finished network of Lab 16. No new device",
    file: "17-tftp.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: "0040.0B04.5585" }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: "00D0.5891.E0C3" }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "A company worked for months on the settings of its router. One night the router burns out. A new router comes in the morning, but it is empty. Without a copy, somebody must type everything again from memory. With a copy, it takes one minute.", w: ["The router is broken", "The new one is empty", "A copy saves the day"],
        draw: [{ k: "router", x: 320, y: 90, t: "Router0", at: .3 }, { k: "row", x: 200, y: 190, no: true, t: 0, at: 3 }, { k: "row", x: 200, y: 260, no: true, t: 1, at: 6 }, { k: "row", x: 200, y: 330, t: 2, at: 11 }] },
      { t: "Photos on your phone", say: "Your phone has many photos. You copy them to a computer at home. Now you have them twice. If the phone falls into water, you take the photos back from the computer. A backup is a copy in another place.", w: ["Photos", "Backup", "Bring them back"],
        draw: [{ k: "phone", x: 120, y: 190, t: 0, z: 1.1, at: .3 }, { k: "pc", x: 500, y: 190, t: 1, z: 1.1, at: .7 }, { k: "go", icon: "box", x: 190, y: 160, x2: 410, y2: 160, at: 3 }, { k: "text", x: 320, y: 290, t: 2, at: 8 }, { k: "go", icon: "box", x: 410, y: 230, x2: 190, y2: 230, at: 8 }] },
      { t: "TFTP: small and simple", say: "TFTP means Trivial File Transfer Protocol. Trivial means very simple. It has no user name and no password. It can only write a file and read a file. That is enough for a router. But because it has no lock, we use it only inside our own network.", w: ["Write a file", "Read a file", "No password"],
        draw: [{ k: "router", x: 120, y: 110, t: "Router0", at: .3 }, { k: "server", x: 530, y: 120, t: "Server0", at: .5 }, { k: "go", icon: "box", x: 210, y: 110, x2: 460, y2: 110, at: 7 }, { k: "row", x: 200, y: 210, t: 0, at: 7 }, { k: "row", x: 200, y: 275, t: 1, at: 8.5 }, { k: "row", x: 200, y: 340, no: true, t: 2, at: 11 }] },
      { t: "Two different things", say: "A router has two things worth copying. The first is the settings: names, addresses and passwords that you typed. This file is very small. The second is the system itself. It is called IOS and lies in the flash memory. This file is very big.", w: ["Settings", "System (IOS)", "running-config: 742 bytes", "flash: 33 MB"],
        draw: [{ k: "win", x: 170, y: 180, w: 260, h: 150, t: 0, at: 1.5 }, { k: "text", x: 170, y: 200, t: 2, at: 6 }, { k: "win", x: 470, y: 180, w: 260, h: 150, t: 1, at: 9 }, { k: "text", x: 470, y: 200, t: 3, at: 12 }] },
      { t: "Update the system", say: "Your phone gets updates. They repair mistakes and close security holes. A router needs this too. We copy the new system next to the old one, tell the router which one to use, and restart it. The old file stays, in case the new one has a problem.", w: ["Copy the new IOS", "Choose it for the next start", "Restart", "Keep the old one"],
        draw: [{ k: "row", y: 85, t: 0, at: 6 }, { k: "row", y: 162, t: 1, at: 8 }, { k: "row", y: 239, t: 2, at: 10 }, { k: "row", y: 316, t: 3, at: 12 }] },
      { t: "Our plan", say: "We save the settings, make a mistake on purpose, repair it from the copy, and then update the system.", w: ["Copy the settings to the server", "Break something on purpose", "Bring the settings back", "Update IOS and restart"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 16", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 16.", "Choose File, Save As and give it a new name."], why: "The router already has settings, and the server is ready. That is all we need." },
      { t: "Open the TFTP service", img: "02-tftp", hi: [557, 125, 509, 381], show: FULL, do: ["Click Server0, Services, TFTP.", "Check that the service is On.", "Find the line that begins with c2900 in the list."], why: "Packet Tracer puts system files for many Cisco devices here. The c2900 file is for our router, the 2911." },
      { t: "Look at the system of the router", img: "03-flash", hi: [414, 456, 429, 136], show: FULL, do: ["Open the CLI of the router.", "Type the commands."], cmd: "enable\nshow flash:", why: "The big file is the system, IOS. The numbers 151-4 in its name mean version 15.1(4). There is still a lot of free space for a second one." },
      { t: "Copy the settings to the server", img: "04-backup", hi: [414, 498, 339, 122], show: FULL, do: ["Type the command.", "Give the address of the server.", "Give the file a clear name."], cmd: "copy running-config tftp:\n192.168.1.5\nR1-backup", why: "OK, 742 bytes. All settings of the router are now safe on the server.",
        flow: [["Router0", "Switch0", "TFTP", "Please keep my settings.", "req", ["Router0", "Server0", "WRITE R1-backup"], [R1, S, 255, IR, IS]], ["Switch0", "Server0", "TFTP", "A file from the router.", "req", ["Router0", "Server0", "WRITE R1-backup"], [R1, S, 255, IR, IS]]] },
      { t: "Find the copy on the server", img: "05-file", hi: [557, 186, 493, 30], show: FULL, do: ["Open Services, TFTP on the server again.", "Look at the first line."], why: "R1-backup is there. In real life put the date into the name too, so you know which copy is the newest." },
      { t: "Make a mistake and repair it", img: "06-restore", hi: [414, 342, 450, 250], show: FULL, do: ["First give the router a wrong name on purpose.", "Then copy the settings back from the server.", "Press Enter when it asks for the destination file name."], cmd: "configure terminal\nhostname Oops\nend\ncopy tftp: running-config\n192.168.1.5\nR1-backup", why: "Look at the start of the lines. First it is R1, then Oops, and after the copy it is R1 again. Good to know: this copy adds the old lines to the settings of now. It does not first delete everything." },
      { t: "Copy the new system", img: "07-copy", hi: [414, 359, 641, 261], show: FULL, do: ["Type the command and answer the questions.", "Press Enter when it asks for the destination file name.", "Wait. Each sign ! is one good piece of the file."], cmd: "copy tftp: flash:\n192.168.1.5\n" + N, why: "33 million bytes are now in the flash memory. Never turn a real router off during this copy.",
        flow: [["Router0", "Switch0", "TFTP", "Please give me the new IOS.", "req", ["Router0", "Server0", "READ " + N], [R1, S, 255, IR, IS]], ["Switch0", "Server0", "TFTP", "The router wants a file.", "req", ["Router0", "Server0", "READ " + N], [R1, S, 255, IR, IS]], ["Server0", "Switch0", "TFTP", "Here is piece number 1.", "rep", ["Server0", "Router0", "DATA 1"], [S, R1, 128, IS, IR]], ["Switch0", "Router0", "TFTP", "There are many more to come.", "rep", ["Server0", "Router0", "DATA 1"], [S, R1, 128, IS, IR]]] },
      { t: "Choose the new system and restart", img: "08-boot", hi: [414, 456, 487, 177], show: FULL, do: ["Type the commands.", "Press Enter when it asks: Proceed with reload?"], cmd: "configure terminal\nboot system flash:" + N + "\nend\nwrite memory\nreload", why: "boot system tells the router which file to start. write memory saves this choice. Without saving, the router would start the old system again." },
      { t: "Check the version", img: "09-version", hi: [414, 274, 615, 165], show: FULL, do: ["Wait until the router is ready and press Enter.", "Type the commands."], cmd: "enable\nshow version", why: "Version 15.5(3)M4a. The router runs the new system, and its settings are still there." }
    ],
    fix: [["The copy ends with a timeout", "The router cannot reach the server. Try ping 192.168.1.5 first, and check that the TFTP service is On."], ["The router says: No such file or directory", "The file name is not exactly right. Copy it letter by letter. Capital and small letters matter."], ["After the restart the old version still runs", "Look at show running-config. The boot system line is missing or has a mistake. Type it again and save with write memory."]],
    quiz: ["Save the settings of Switch0 on the server too. What does the switch need first?", "An IP address on interface vlan 1, for example 192.168.1.2 255.255.255.0, and no shutdown. Then type copy running-config tftp: and give the address 192.168.1.5."],
    test: [
      { q: "What is a backup?", o: ["A faster cable", "A copy in another place", "A second password"], a: 1, w: "If the first one is lost, you still have the copy." },
      { q: "What does TFTP not have?", o: ["A way to read files", "A way to write files", "A login with a password"], a: 2, w: "TFTP is very simple. Use it only inside your own network." },
      { q: "Where does the system IOS lie?", o: ["In the flash memory", "In the running-config", "On PC0"], a: 0, w: "show flash: shows it." },
      { q: "What does the command boot system do?", o: ["It deletes the old IOS", "It chooses the IOS file for the next start", "It restarts the router"], a: 1, w: "The restart is done by reload." },
      { q: "Why do we keep the old IOS file?", o: ["It makes the router faster", "Nobody can delete it", "To go back if the new one has a problem"], a: 2, w: "If there is enough space, keep both." }
    ],
    ask: [
      ["Which port and protocol does TFTP use?", "UDP port 69 for the first request. It has no login and no encryption."],
      ["How do you back up a router configuration?", "With copy running-config tftp: and then the server address and a file name. FTP or SCP are better when the way is not safe."],
      ["What are the steps of an IOS upgrade?", "Check the free space and the memory, save the settings, copy the new file to flash, check it with verify /md5, set boot system, save and reload, then look at show version."],
      ["What is the difference between running-config, startup-config and flash?", "running-config is in RAM and works now. startup-config is in NVRAM and is read at the start. flash holds the IOS files."],
      ["What does copy tftp: running-config really do?", "It merges the file with the current settings. Lines that are not in the file stay. To replace everything, use configure replace, or copy to startup-config and reload."]
    ],
    hi: {
      title: "TFTP backup और IOS upgrade", goal: "Router की सेटिंग की कॉपी server पर रखें, ग़लती के बाद उसे वापस लाएँ, और router को नया सिस्टम दें।",
      example: "आप फ़ोन की फ़ोटो कंप्यूटर पर रखते हैं। फ़ोन टूटे, तो भी फ़ोटो सुरक्षित हैं। फिर आप फ़ोन अपडेट करते हैं। Router के साथ भी यही करते हैं।", need: "Lab 16 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "एक कंपनी ने अपने router की सेटिंग पर महीनों काम किया। एक रात router जल गया। सुबह नया router आया, पर वह ख़ाली है। कॉपी न हो, तो किसी को सब कुछ याद करके फिर से लिखना होगा। कॉपी हो, तो एक मिनट लगता है।", w: ["Router ख़राब हो गया", "नया router ख़ाली है", "कॉपी काम आती है"] },
        { t: "फ़ोन की फ़ोटो", say: "आपके फ़ोन में बहुत-सी फ़ोटो हैं। आप उन्हें घर के कंप्यूटर पर कॉपी करते हैं। अब वे दो जगह हैं। फ़ोन पानी में गिर जाए, तो आप कंप्यूटर से फ़ोटो वापस ले लेते हैं। Backup यानी दूसरी जगह रखी कॉपी।", w: ["फ़ोटो", "Backup", "वापस लाएँ"] },
        { t: "TFTP: छोटा और सरल", say: "TFTP का मतलब है Trivial File Transfer Protocol। Trivial यानी बहुत सरल। इसमें न user का नाम है, न पासवर्ड। यह सिर्फ़ फ़ाइल लिख और पढ़ सकता है। Router के लिए इतना काफ़ी है। पर इसमें ताला नहीं है, इसलिए हम इसे सिर्फ़ अपने नेटवर्क के अंदर चलाते हैं।", w: ["फ़ाइल लिखना", "फ़ाइल पढ़ना", "पासवर्ड नहीं"] },
        { t: "दो अलग चीज़ें", say: "Router में दो चीज़ें कॉपी करने लायक़ हैं। पहली है सेटिंग: नाम, पते और पासवर्ड, जो आपने लिखे। यह फ़ाइल बहुत छोटी है। दूसरी है ख़ुद सिस्टम। इसे IOS कहते हैं और यह flash memory में रहता है। यह फ़ाइल बहुत बड़ी है।", w: ["सेटिंग", "सिस्टम (IOS)", "running-config: 742 bytes", "flash: 33 MB"] },
        { t: "सिस्टम अपडेट करें", say: "आपके फ़ोन में अपडेट आते हैं। वे ग़लतियाँ सुधारते हैं और सुरक्षा के छेद बंद करते हैं। Router को भी यह चाहिए। हम नया सिस्टम पुराने के पास कॉपी करते हैं, router को बताते हैं कि कौन-सा चलाना है, और उसे फिर से चालू करते हैं। पुरानी फ़ाइल रहती है, ताकि नई में दिक़्क़त हो तो काम आए।", w: ["नया IOS कॉपी करें", "अगली बार के लिए उसे चुनें", "फिर से चालू करें", "पुराना भी रखें"] },
        { t: "हमारी योजना", say: "हम सेटिंग की कॉपी रखेंगे, जान-बूझकर ग़लती करेंगे, कॉपी से उसे सुधारेंगे, और फिर सिस्टम अपडेट करेंगे।", w: ["सेटिंग server पर कॉपी करें", "जान-बूझकर कुछ बिगाड़ें", "सेटिंग वापस लाएँ", "IOS अपडेट करें"] }
      ],
      steps: [
        { t: "Lab 16 का नेटवर्क खोलें", do: ["Lab 16 की अपनी फ़ाइल खोलें।", "File, Save As चुनें और नया नाम दें।"], why: "Router में सेटिंग पहले से हैं और server तैयार है। हमें बस इतना ही चाहिए।" },
        { t: "TFTP service खोलें", do: ["Server0, Services, TFTP पर क्लिक करें।", "देखें कि service On है।", "सूची में c2900 से शुरू होने वाली लाइन ढूँढें।"], why: "Packet Tracer यहाँ कई Cisco डिवाइस की सिस्टम फ़ाइलें रखता है। c2900 वाली फ़ाइल हमारे 2911 router के लिए है।" },
        { t: "Router का सिस्टम देखें", do: ["Router का CLI खोलें।", "कमांड लिखें।"], why: "बड़ी फ़ाइल ही सिस्टम है, IOS। उसके नाम में 151-4 का मतलब है version 15.1(4)। दूसरी फ़ाइल के लिए अभी बहुत जगह ख़ाली है।" },
        { t: "सेटिंग server पर कॉपी करें", do: ["कमांड लिखें।", "Server का पता दें।", "फ़ाइल को साफ़ नाम दें।"], why: "OK, 742 bytes। Router की सारी सेटिंग अब server पर सुरक्षित हैं।", say: ["कृपया मेरी सेटिंग रख लें।", "Router से एक फ़ाइल।"] },
        { t: "Server पर कॉपी ढूँढें", do: ["Server पर फिर Services, TFTP खोलें।", "पहली लाइन देखें।"], why: "R1-backup वहाँ है। असल में नाम में तारीख़ भी लिखें, ताकि पता रहे कि सबसे नई कॉपी कौन-सी है।" },
        { t: "ग़लती करें और सुधारें", do: ["पहले जान-बूझकर router को ग़लत नाम दें।", "फिर server से सेटिंग वापस कॉपी करें।", "Destination फ़ाइल का नाम पूछे, तो Enter दबाएँ।"], why: "लाइनों की शुरुआत देखें। पहले R1 है, फिर Oops, और कॉपी के बाद फिर R1। याद रखें: यह कॉपी पुरानी लाइनों को अभी की सेटिंग में जोड़ती है। यह पहले सब कुछ मिटाती नहीं।" },
        { t: "नया सिस्टम कॉपी करें", do: ["कमांड लिखें और सवालों के जवाब दें।", "Destination फ़ाइल का नाम पूछे, तो Enter दबाएँ।", "रुकें। हर ! चिह्न फ़ाइल का एक सही टुकड़ा है।"], why: "अब flash memory में 3 करोड़ 30 लाख bytes आ गए। असली router को इस कॉपी के बीच कभी बंद न करें।", say: ["कृपया मुझे नया IOS दें।", "Router को एक फ़ाइल चाहिए।", "यह रहा टुकड़ा नंबर 1।", "अभी और भी बहुत आएँगे।"] },
        { t: "नया सिस्टम चुनें और फिर चालू करें", do: ["कमांड लिखें।", "जब वह पूछे Proceed with reload?, तो Enter दबाएँ।"], why: "boot system बताता है कि कौन-सी फ़ाइल चलानी है। write memory इस चुनाव को सेव करता है। सेव न करें, तो router फिर पुराना सिस्टम चलाएगा।" },
        { t: "Version जाँचें", do: ["Router के तैयार होने तक रुकें और Enter दबाएँ।", "कमांड लिखें।"], why: "Version 15.5(3)M4a। Router नया सिस्टम चला रहा है, और उसकी सेटिंग भी बनी हुई हैं।" }
      ],
      fix: [["कॉपी timeout पर रुक जाती है", "Router server तक नहीं पहुँचता। पहले ping 192.168.1.5 करें, और देखें कि TFTP service On है।"], ["Router कहता है: No such file or directory", "फ़ाइल का नाम पूरी तरह सही नहीं है। एक-एक अक्षर देखकर लिखें। छोटे और बड़े अक्षर अलग माने जाते हैं।"], ["फिर से चालू होने पर भी पुराना version चलता है", "show running-config देखें। boot system वाली लाइन नहीं है या उसमें ग़लती है। उसे फिर लिखें और write memory से सेव करें।"]],
      quiz: ["Switch0 की सेटिंग भी server पर रखें। Switch को पहले क्या चाहिए?", "interface vlan 1 पर IP पता, जैसे 192.168.1.2 255.255.255.0, और no shutdown। फिर copy running-config tftp: लिखें और पता 192.168.1.5 दें।"],
      test: [
        { q: "Backup क्या है?", o: ["तेज़ केबल", "दूसरी जगह रखी कॉपी", "दूसरा पासवर्ड"], w: "पहली खो जाए, तो भी कॉपी आपके पास रहती है।" },
        { q: "TFTP में क्या नहीं होता?", o: ["फ़ाइल पढ़ना", "फ़ाइल लिखना", "पासवर्ड वाला login"], w: "TFTP बहुत सरल है। इसे सिर्फ़ अपने नेटवर्क के अंदर चलाएँ।" },
        { q: "IOS सिस्टम कहाँ रहता है?", o: ["Flash memory में", "running-config में", "PC0 पर"], w: "show flash: उसे दिखाता है।" },
        { q: "boot system कमांड क्या करती है?", o: ["पुराना IOS मिटाती है", "अगली शुरुआत के लिए IOS फ़ाइल चुनती है", "Router को फिर चालू करती है"], w: "फिर से चालू करने का काम reload करता है।" },
        { q: "हम पुरानी IOS फ़ाइल क्यों रखते हैं?", o: ["Router तेज़ होता है", "उसे कोई मिटा नहीं सकता", "नई में दिक़्क़त हो, तो वापस जा सकें"], w: "जगह हो, तो दोनों रखें।" }
      ],
      ask: [
        ["TFTP कौन-सा पोर्ट और protocol इस्तेमाल करता है?", "पहले अनुरोध के लिए UDP पोर्ट 69। इसमें न login है, न encryption।"],
        ["Router की सेटिंग का backup कैसे लेते हैं?", "copy running-config tftp: से, फिर server का पता और फ़ाइल का नाम। रास्ता सुरक्षित न हो, तो FTP या SCP बेहतर है।"],
        ["IOS upgrade के क़दम क्या हैं?", "ख़ाली जगह और memory जाँचें, सेटिंग सेव करें, नई फ़ाइल flash में कॉपी करें, verify /md5 से जाँचें, boot system लिखें, सेव करके reload करें, फिर show version देखें।"],
        ["running-config, startup-config और flash में क्या फ़र्क़ है?", "running-config RAM में है और अभी चल रहा है। startup-config NVRAM में है और शुरू होते समय पढ़ा जाता है। flash में IOS फ़ाइलें होती हैं।"],
        ["copy tftp: running-config असल में क्या करता है?", "यह फ़ाइल को अभी की सेटिंग में मिला देता है। जो लाइनें फ़ाइल में नहीं हैं, वे बनी रहती हैं। सब कुछ बदलने के लिए configure replace करें, या startup-config में कॉपी करके reload करें।"]
      ]
    },
    bn: {
      title: "TFTP backup ও IOS upgrade", goal: "Router-এর সেটিং-এর কপি server-এ রাখুন, ভুলের পরে তা ফিরিয়ে আনুন, আর router-কে নতুন সিস্টেম দিন।",
      example: "আপনি ফোনের ছবি কম্পিউটারে রাখেন। ফোন ভাঙলেও ছবি নিরাপদ। তারপর আপনি ফোন আপডেট করেন। Router-এর সঙ্গেও আমরা তাই করি।", need: "Lab 16-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "একটি কোম্পানি তাদের router-এর সেটিং নিয়ে কয়েক মাস কাজ করেছে। এক রাতে router পুড়ে গেল। সকালে নতুন router এল, কিন্তু সেটি খালি। কপি না থাকলে কাউকে মনে করে করে সব আবার লিখতে হবে। কপি থাকলে লাগে এক মিনিট।", w: ["Router নষ্ট হয়ে গেছে", "নতুনটি খালি", "কপি কাজে লাগে"] },
        { t: "ফোনের ছবি", say: "আপনার ফোনে অনেক ছবি আছে। আপনি সেগুলো বাড়ির কম্পিউটারে কপি করেন। এখন সেগুলো দুই জায়গায় আছে। ফোন জলে পড়ে গেলে কম্পিউটার থেকে ছবি ফিরিয়ে নেন। Backup মানে অন্য জায়গায় রাখা কপি।", w: ["ছবি", "Backup", "ফিরিয়ে আনুন"] },
        { t: "TFTP: ছোট আর সরল", say: "TFTP মানে Trivial File Transfer Protocol। Trivial মানে খুব সরল। এতে user-এর নাম নেই, পাসওয়ার্ডও নেই। এটি শুধু ফাইল লিখতে আর পড়তে পারে। Router-এর জন্য এটুকুই যথেষ্ট। কিন্তু এতে তালা নেই, তাই আমরা এটি শুধু নিজের নেটওয়ার্কের ভেতরে ব্যবহার করি।", w: ["ফাইল লেখা", "ফাইল পড়া", "পাসওয়ার্ড নেই"] },
        { t: "দুটি আলাদা জিনিস", say: "Router-এ কপি করার মতো দুটি জিনিস আছে। প্রথমটি সেটিং: নাম, ঠিকানা আর পাসওয়ার্ড, যা আপনি লিখেছেন। এই ফাইল খুব ছোট। দ্বিতীয়টি সিস্টেম নিজেই। একে বলে IOS, আর এটি flash memory-তে থাকে। এই ফাইল খুব বড়।", w: ["সেটিং", "সিস্টেম (IOS)", "running-config: 742 bytes", "flash: 33 MB"] },
        { t: "সিস্টেম আপডেট করুন", say: "আপনার ফোনে আপডেট আসে। সেগুলো ভুল ঠিক করে আর নিরাপত্তার ফাঁক বন্ধ করে। Router-এরও এটি দরকার। আমরা নতুন সিস্টেম পুরোনোটির পাশে কপি করি, router-কে বলি কোনটি চালাতে হবে, আর তাকে আবার চালু করি। পুরোনো ফাইল থেকে যায়, যদি নতুনটিতে সমস্যা হয়।", w: ["নতুন IOS কপি করুন", "পরের বারের জন্য বাছুন", "আবার চালু করুন", "পুরোনোটিও রাখুন"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা সেটিং-এর কপি রাখব, ইচ্ছে করে একটি ভুল করব, কপি থেকে তা ঠিক করব, তারপর সিস্টেম আপডেট করব।", w: ["সেটিং server-এ কপি করুন", "ইচ্ছে করে কিছু ভুল করুন", "সেটিং ফিরিয়ে আনুন", "IOS আপডেট করুন"] }
      ],
      steps: [
        { t: "Lab 16-এর নেটওয়ার্ক খুলুন", do: ["Lab 16-এর নিজের ফাইল খুলুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "Router-এ সেটিং আগে থেকেই আছে, আর server তৈরি। আমাদের এটুকুই লাগবে।" },
        { t: "TFTP service খুলুন", do: ["Server0, Services, TFTP-তে ক্লিক করুন।", "Service On আছে কি না দেখুন।", "তালিকায় c2900 দিয়ে শুরু লাইনটি খুঁজুন।"], why: "Packet Tracer এখানে অনেক Cisco ডিভাইসের সিস্টেম ফাইল রাখে। c2900 ফাইলটি আমাদের 2911 router-এর জন্য।" },
        { t: "Router-এর সিস্টেম দেখুন", do: ["Router-এর CLI খুলুন।", "কমান্ডগুলো লিখুন।"], why: "বড় ফাইলটিই সিস্টেম, IOS। তার নামের 151-4 মানে version 15.1(4)। দ্বিতীয় ফাইলের জন্য এখনও অনেক জায়গা খালি আছে।" },
        { t: "সেটিং server-এ কপি করুন", do: ["কমান্ডটি লিখুন।", "Server-এর ঠিকানা দিন।", "ফাইলটিকে স্পষ্ট একটি নাম দিন।"], why: "OK, 742 bytes। Router-এর সব সেটিং এখন server-এ নিরাপদ।", say: ["আমার সেটিং রেখে দিন, দয়া করে।", "Router থেকে একটি ফাইল।"] },
        { t: "Server-এ কপিটি খুঁজুন", do: ["Server-এ আবার Services, TFTP খুলুন।", "প্রথম লাইনটি দেখুন।"], why: "R1-backup সেখানে আছে। আসলে নামে তারিখও লিখুন, যাতে বোঝা যায় সবচেয়ে নতুন কপি কোনটি।" },
        { t: "ভুল করুন আর ঠিক করুন", do: ["আগে ইচ্ছে করে router-কে ভুল নাম দিন।", "তারপর server থেকে সেটিং ফিরিয়ে কপি করুন।", "Destination ফাইলের নাম চাইলে Enter চাপুন।"], why: "লাইনগুলোর শুরু দেখুন। প্রথমে R1, তারপর Oops, আর কপির পরে আবার R1। মনে রাখুন: এই কপি পুরোনো লাইনগুলো এখনকার সেটিং-এর সঙ্গে যোগ করে। এটি আগে সব মুছে দেয় না।" },
        { t: "নতুন সিস্টেম কপি করুন", do: ["কমান্ডটি লিখে প্রশ্নগুলোর উত্তর দিন।", "Destination ফাইলের নাম চাইলে Enter চাপুন।", "অপেক্ষা করুন। প্রতিটি ! চিহ্ন ফাইলের একটি ঠিকঠাক টুকরো।"], why: "এখন flash memory-তে 3 কোটি 30 লাখ bytes এসে গেছে। আসল router-কে এই কপির মাঝে কখনও বন্ধ করবেন না।", say: ["আমাকে নতুন IOS দিন, দয়া করে।", "Router একটি ফাইল চায়।", "এই নিন টুকরো নম্বর 1।", "আরও অনেক আসবে।"] },
        { t: "নতুন সিস্টেম বেছে আবার চালু করুন", do: ["কমান্ডগুলো লিখুন।", "Proceed with reload? জিজ্ঞেস করলে Enter চাপুন।"], why: "boot system বলে দেয় কোন ফাইল চালাতে হবে। write memory এই পছন্দ সেভ করে। সেভ না করলে router আবার পুরোনো সিস্টেম চালাবে।" },
        { t: "Version দেখুন", do: ["Router তৈরি হওয়া পর্যন্ত অপেক্ষা করে Enter চাপুন।", "কমান্ডগুলো লিখুন।"], why: "Version 15.5(3)M4a। Router নতুন সিস্টেম চালাচ্ছে, আর তার সেটিংও আছে।" }
      ],
      fix: [["কপি timeout দিয়ে থেমে যায়", "Router server-এ পৌঁছায় না। আগে ping 192.168.1.5 করুন, আর দেখুন TFTP service On আছে কি না।"], ["Router বলে: No such file or directory", "ফাইলের নাম হুবহু ঠিক নেই। একটি একটি করে অক্ষর দেখে লিখুন। বড় আর ছোট হাতের অক্ষর আলাদা ধরা হয়।"], ["আবার চালু হওয়ার পরেও পুরোনো version চলে", "show running-config দেখুন। boot system লাইনটি নেই বা ভুল আছে। আবার লিখে write memory দিয়ে সেভ করুন।"]],
      quiz: ["Switch0-র সেটিং-ও server-এ রাখুন। Switch-এর আগে কী লাগবে?", "interface vlan 1-এ একটি IP ঠিকানা, যেমন 192.168.1.2 255.255.255.0, আর no shutdown। তারপর copy running-config tftp: লিখে ঠিকানা দিন 192.168.1.5।"],
      test: [
        { q: "Backup কী?", o: ["দ্রুত কেবল", "অন্য জায়গায় রাখা কপি", "দ্বিতীয় পাসওয়ার্ড"], w: "প্রথমটি হারালেও কপিটি আপনার কাছে থাকে।" },
        { q: "TFTP-তে কী নেই?", o: ["ফাইল পড়া", "ফাইল লেখা", "পাসওয়ার্ড দিয়ে login"], w: "TFTP খুব সরল। এটি শুধু নিজের নেটওয়ার্কের ভেতরে ব্যবহার করুন।" },
        { q: "IOS সিস্টেম কোথায় থাকে?", o: ["Flash memory-তে", "running-config-এ", "PC0-তে"], w: "show flash: সেটি দেখায়।" },
        { q: "boot system কমান্ড কী করে?", o: ["পুরোনো IOS মুছে দেয়", "পরের বার চালুর জন্য IOS ফাইল বাছে", "Router আবার চালু করে"], w: "আবার চালু করার কাজটি করে reload।" },
        { q: "আমরা পুরোনো IOS ফাইল রাখি কেন?", o: ["Router দ্রুত হয়", "সেটি কেউ মুছতে পারে না", "নতুনটিতে সমস্যা হলে ফিরে যেতে"], w: "জায়গা থাকলে দুটিই রাখুন।" }
      ],
      ask: [
        ["TFTP কোন পোর্ট আর protocol ব্যবহার করে?", "প্রথম অনুরোধের জন্য UDP পোর্ট 69। এতে login নেই, encryption-ও নেই।"],
        ["Router-এর সেটিং-এর backup কীভাবে নেন?", "copy running-config tftp: দিয়ে, তারপর server-এর ঠিকানা আর ফাইলের নাম। পথ নিরাপদ না হলে FTP বা SCP ভালো।"],
        ["IOS upgrade-এর ধাপগুলো কী?", "খালি জায়গা আর memory দেখুন, সেটিং সেভ করুন, নতুন ফাইল flash-এ কপি করুন, verify /md5 দিয়ে পরীক্ষা করুন, boot system লিখুন, সেভ করে reload করুন, তারপর show version দেখুন।"],
        ["running-config, startup-config আর flash-এর পার্থক্য কী?", "running-config থাকে RAM-এ আর এখন চলছে। startup-config থাকে NVRAM-এ আর চালুর সময় পড়া হয়। flash-এ থাকে IOS ফাইল।"],
        ["copy tftp: running-config আসলে কী করে?", "এটি ফাইলটিকে এখনকার সেটিং-এর সঙ্গে মেশায়। যে লাইন ফাইলে নেই, তা থেকে যায়। সব বদলাতে configure replace করুন, বা startup-config-এ কপি করে reload করুন।"]
      ]
    }
  };
}
