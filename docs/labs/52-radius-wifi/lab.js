{
  const N = ["Router", "Asha", "Ravi", "Server0", "link"], O = [...N, "air1", "air2"], S = [...N, "Server0.ip", "Router.ip"], A = [...S, "air1", "Asha.ip"], F = [...A, "air2", "Ravi.ip"];
  const RM = "0004.9A93.482D", SM = "00D0.BA76.3967", r = "192.168.0.1", s = "192.168.0.10";
  const req = m => ["Router", "Server0", m], rep = m => ["Server0", "Router", m];
  window.LAB = {
    title: "WPA2-Enterprise with RADIUS",
    goal: "Give every person an own name and password for the Wi-Fi. A RADIUS server checks them.",
    example: "One key for the whole office is easy. But if one key gets lost, you must change the lock for everybody.",
    need: "One WRT300N wireless router, one server, two smartphones",
    file: "52-radius-wifi.pkt", audio: true, z: .72,
    nodes: { Router: { x: 300, y: 112, kind: "router", ip: r, mac: RM }, Asha: { x: 110, y: 186, kind: "phone", ip: "192.168.0.100", mac: "0090.2B71.9444" }, Ravi: { x: 420, y: 186, kind: "phone", ip: "192.168.0.101", mac: "0002.16E9.6334" }, Server0: { x: 590, y: 112, kind: "server", ip: s, mac: SM } },
    links: [["Router", "Asha", "air1"], ["Router", "Ravi", "air2"], ["Router", "Server0"]],
    idea: [
      { t: "Why do we need this?", say: "At home one Wi-Fi password is enough. But think of an office with a hundred people. One of them leaves the company and still knows the password. Now you must change it on a hundred phones. And you never know who is online, because everybody uses the same word.", w: ["100 people", "One password", "Who is online?"],
        draw: [{ k: "row", x: 120, y: 95, t: 0, at: 3 }, { k: "row", x: 120, y: 190, t: 1, no: true, at: 6 }, { k: "row", x: 120, y: 285, t: 2, no: true, at: 11 }] },
      { t: "The key card", say: "A modern office gives every person an own key card. If a card is lost, only this one card is blocked. All the others still work. And the door writes down who came in. We do the same with the Wi-Fi: everyone gets a name and a password.", w: ["Asha's card", "Ravi's card", "Lost card: blocked"],
        draw: [{ k: "house", x: 480, y: 170, t: "", z: 1.2, at: .3 }, { k: "row", x: 80, y: 95, t: 0, at: 1.5 }, { k: "row", x: 80, y: 185, t: 1, at: 2.5 }, { k: "row", x: 80, y: 275, t: 2, no: true, at: 5 }] },
      { t: "Three roles", say: "Three players work together. The phone wants to come in. The Wi-Fi router stands at the door, but it knows no names. It asks the RADIUS server. The server has the list with all names and passwords, and only the server decides.", w: ["Phone: wants in", "Router: the door", "RADIUS: the list"],
        draw: [{ k: "line", x: 140, y: 170, x2: 320, y2: 170, at: 2 }, { k: "line", x: 320, y: 170, x2: 530, y2: 170, at: 5 }, { k: "phone", x: 100, y: 170, t: "", at: 1 }, { k: "router", x: 320, y: 170, t: "Router", at: 3 }, { k: "server", x: 540, y: 170, t: "", at: 7 }, { k: "text", x: 100, y: 285, t: 0, at: 1.5 }, { k: "text", x: 320, y: 285, t: 1, at: 3.5 }, { k: "text", x: 540, y: 285, t: 2, at: 8 }] },
      { t: "Question and answer", say: "Asha types her name and her password. The router packs them into a question and sends it to the server: may this person come in? The server looks into its list and answers with yes or no. Only after a yes does the phone get an address.", w: ["May Asha come in?", "Yes!"],
        draw: [{ k: "line", x: 170, y: 220, x2: 470, y2: 220, at: .4 }, { k: "router", x: 110, y: 220, t: "Router", at: .2 }, { k: "server", x: 530, y: 220, t: "RADIUS", at: .3 }, { k: "say", x: 180, y: 110, t: 0, at: 4, end: 9 }, { k: "go", icon: "letter", x: 190, y: 205, x2: 470, y2: 205, at: 5 }, { k: "say", x: 480, y: 110, t: 1, at: 9.5 }, { k: "go", icon: "letter", x: 470, y: 205, x2: 190, y2: 205, at: 10 }] },
      { t: "Two kinds of secrets", say: "Do not mix up two things. Asha and Ravi have their own passwords. But router and server also share a secret word. With it the server knows that the question really comes from our router, and not from a stranger.", w: ["Password: person and server", "Shared secret: router and server"],
        draw: [{ k: "part", x: 320, y: 130, w: 520, h: 80, t: 0, key: 1, at: 2 }, { k: "part", x: 320, y: 260, w: 520, h: 80, t: 1, at: 6 }] },
      { t: "Our plan", say: "First we write two people into the RADIUS server. Then we switch the Wi-Fi to WPA2 Enterprise. Asha comes in at once. Ravi first types a wrong password and stays outside.", w: ["Names into the server", "Wi-Fi asks the server", "Asha comes in", "Ravi: wrong, then right"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 2.5 }, { k: "row", y: 239, t: 2, at: 5 }, { k: "row", y: 316, t: 3, at: 7 }] }
    ],
    steps: [
      { t: "Place the devices", img: "01-network", hi: [60, 180, 440, 312], show: O, do: ["Place a WRT300N router, a server and two smartphones.", "Connect the server with Ethernet 1 of the router."], why: "At the start the Wi-Fi is open, so both phones are connected. We change this now. Smartphone0 belongs to Asha, Smartphone1 to Ravi." },
      { t: "A fixed address for the server", img: "02-server", hi: [422, 174, 650, 50], show: [...O, "Server0.ip", "Router.ip"], do: ["Open the server, Desktop, IP Configuration.", "Address: 192.168.0.10"], why: "The router must always find the server at the same place. So the server gets a fixed address." },
      { t: "Write the names into the server", img: "03-aaa", hi: [562, 136, 500, 574], show: [...O, "Server0.ip", "Router.ip"], do: ["Open Services, then AAA, and click On.", "Client Name: WiFiRouter, Client IP: 192.168.0.1, Secret: labsecret, then Add.", "Add two users: asha with asha123, and ravi with ravi123."], why: "Above stands who may ask: our router. Below stand the people. The Client is the router here, not the phone! These passwords are only for practice." },
      { t: "Give the Wi-Fi a name", img: "04-ssid", hi: [372, 314, 552, 30], show: S, do: ["Click the router, open GUI, then Wireless.", "Network Name: OfficeNet", "Click Save Settings at the bottom."], why: "The phones still look for the name Default. So their lines are gone now." },
      { t: "Personal or Enterprise?", img: "05-modes", hi: [390, 278, 424, 114], show: S, do: ["Click Wireless Security and open the list Security Mode."], why: "Personal means one password for all. Enterprise means that a server checks every person." },
      { t: "Tell the router where to ask", img: "06-enterprise", hi: [392, 278, 524, 156], show: S, do: ["Choose WPA2 Enterprise and AES.", "RADIUS Server: 192.168.0.10", "Shared Secret: labsecret, then Save Settings."], why: "There is no Wi-Fi password on this page any more. There is only the way to the server. The port 1645 must be the same as on the server." },
      { t: "The phone before", img: "07-phone-old", hi: [560, 144, 512, 250], show: S, do: ["Click Asha's phone, open Config and click Wireless0."], why: "The phone still looks for the open Wi-Fi with the name Default." },
      { t: "Asha logs in", img: "08-asha", hi: [560, 144, 512, 250], show: A, do: ["SSID: OfficeNet", "Click WPA2, not WPA2-PSK.", "User ID: asha, Password: asha123, Encryption: AES"], why: "The router does not check the password itself. It asks the server and waits for the answer. A few seconds after the yes the phone gets its address.",
        flow: [["Asha", "Router", "EAP", "I am asha, here is my password.", "req", ["Asha", "Router", "Login: asha"]], ["Router", "Server0", "RADIUS", "May asha come in?", "req", req("Access-Request: asha")], ["Server0", "Router", "RADIUS", "Yes, the password is right.", "rep", rep("Access-Accept")], ["Router", "Asha", "EAP", "Welcome!", "rep", ["Router", "Asha", "Success"]]] },
      { t: "Ravi types a wrong password", img: "09-wrong", hi: [560, 148, 500, 244], show: A, do: ["Open Wireless0 on Ravi's phone.", "User ID: ravi, but type the password wrong999."], why: "Look at the address: it starts with 169.254. That means the phone is not in the network.",
        flow: [["Ravi", "Router", "EAP", "I am ravi, here is my password.", "req", ["Ravi", "Router", "Login: ravi"]], ["Router", "Server0", "RADIUS", "May ravi come in?", "req", req("Access-Request: ravi")], ["Server0", "Router", "RADIUS", "No, the password is wrong.", "rep", rep("Access-Reject")], ["Router", "Ravi", "EAP", "Sorry, not with me.", "rep", ["Router", "Ravi", "Failure"]]] },
      { t: "Only one phone is inside", img: "10-one", hi: [60, 180, 440, 312], show: A, do: ["Close the window and look at the lines."], why: "Asha has a line, Ravi has none. A wrong password of Ravi does not disturb Asha at all." },
      { t: "The right password", img: "11-right", hi: [560, 144, 512, 344], show: F, do: ["Change the password to ravi123 and press Tab."], why: "Now Ravi is in and gets the address 192.168.0.101.",
        flow: [["Router", "Server0", "RADIUS", "May ravi come in?", "req", req("Access-Request: ravi")], ["Server0", "Router", "RADIUS", "Yes, now it is right.", "rep", rep("Access-Accept")]] },
      { t: "Ravi reaches the server", img: "12-ping", hi: [420, 160, 400, 184], show: F, do: ["Open the Command Prompt on Ravi's phone.", "Ping the server."], cmd: "ping 192.168.0.10", why: "Four answers. After the login the Wi-Fi works like any other network.",
        flow: [["Ravi", "Router", "ICMP", "Server, are you there?", "req", ["Ravi", "Server0"]], ["Router", "Server0", "ICMP", "I pass it on.", "req", ["Ravi", "Server0"]], ["Server0", "Router", "ICMP", "Yes, I am here.", "rep", ["Server0", "Ravi"]], ["Router", "Ravi", "ICMP", "Your answer.", "rep", ["Server0", "Ravi"]]] },
      { t: "The finished network", img: "13-done", hi: [60, 180, 440, 312], show: F, do: ["Look at both lines and save the file."], why: "If Ravi leaves the company, you delete one line in the server. Asha notices nothing. If you open the file again later, wait about one minute until both phones are back." }
    ],
    fix: [["No phone gets in", "Look at the secret. It must be exactly the same on the router and on the server. Also check that AAA is On."], ["The phone has WPA2-PSK", "Choose WPA2 without PSK. Only there can you type a name and a password."], ["The server does not answer", "The Client IP must be the address of the router, 192.168.0.1. It is not the address of the phone."], ["The address starts with 169.254", "The login failed. Check name and password. Big and small letters count."]],
    quiz: ["A phone of the company is stolen. What do you do with WPA2 Personal, and what with WPA2 Enterprise?", "With Personal you need a new password on every device. With Enterprise you change or delete one user on the server, and nobody else notices it."],
    test: [
      { q: "Who decides if Asha may come in?", o: ["The router", "The RADIUS server", "The phone"], a: 1, w: "The router only asks and does what the server says." },
      { q: "Who is the Client in the AAA page?", o: ["The router", "Asha", "The internet"], a: 0, w: "The Client is the one who asks the server." },
      { q: "What is the shared secret for?", o: ["For all visitors", "For the internet", "For router and server"], a: 2, w: "With it they recognise each other." },
      { q: "What does the server answer to a wrong password?", o: ["Access-Accept", "Access-Reject", "Nothing"], a: 1, w: "The answer is a clear no." },
      { q: "Ravi leaves the company. What do you change?", o: ["Only his user on the server", "The Wi-Fi name", "All phones"], a: 0, w: "All others keep their own passwords." }
    ],
    ask: [
      ["What does AAA mean?", "Authentication: who are you? Authorization: what may you do? Accounting: what did you do, and for how long?"],
      ["What are the three roles in 802.1X?", "Supplicant is the device that wants in. Authenticator is the access point or switch. Authentication server is usually RADIUS."],
      ["Which ports does RADIUS use?", "UDP 1812 for authentication and 1813 for accounting. Older systems use 1645 and 1646, like Packet Tracer."],
      ["What is the difference between RADIUS and TACACS+?", "RADIUS uses UDP, hides only the password and joins authentication and authorization. TACACS+ uses TCP port 49, encrypts the whole body and keeps the three parts separate."],
      ["What are PEAP and EAP-TLS?", "Both are EAP methods. PEAP builds a TLS tunnel with a server certificate, and the user types a password inside. EAP-TLS uses certificates on both sides, so there is no password to steal."],
      ["Why is the server certificate important?", "Without checking it a phone may talk to a fake access point with the same name and give away the login."]
    ],
    hi: {
      title: "RADIUS के साथ WPA2-Enterprise", goal: "Wi-Fi के लिए हर व्यक्ति को अपना नाम और पासवर्ड दें। RADIUS server उन्हें जाँचता है।",
      example: "पूरे दफ़्तर की एक चाबी आसान है। पर एक चाबी खो जाए, तो सबके लिए ताला बदलना पड़ता है।", need: "एक WRT300N wireless router, एक server, दो smartphone",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "घर पर Wi-Fi का एक पासवर्ड काफ़ी है। पर सौ लोगों का एक दफ़्तर सोचिए। एक व्यक्ति कंपनी छोड़ता है और पासवर्ड अब भी जानता है। अब आपको सौ फ़ोन पर उसे बदलना होगा। और आपको कभी पता नहीं चलता कि कौन ऑनलाइन है, क्योंकि सबका शब्द एक ही है।", w: ["100 लोग", "एक पासवर्ड", "कौन ऑनलाइन है?"] },
        { t: "चाबी वाला कार्ड", say: "आज का दफ़्तर हर व्यक्ति को अपना कार्ड देता है। कार्ड खो जाए, तो सिर्फ़ वही एक कार्ड बंद होता है। बाक़ी सब चलते रहते हैं। और दरवाज़ा लिख लेता है कि कौन आया। Wi-Fi के साथ भी हम यही करते हैं: हर किसी को नाम और पासवर्ड मिलता है।", w: ["Asha का कार्ड", "Ravi का कार्ड", "खोया कार्ड: बंद"] },
        { t: "तीन भूमिकाएँ", say: "तीन खिलाड़ी साथ काम करते हैं। फ़ोन अंदर आना चाहता है। Wi-Fi router दरवाज़े पर खड़ा है, पर उसे कोई नाम नहीं पता। वह RADIUS server से पूछता है। Server के पास सब नामों और पासवर्ड की सूची है, और फ़ैसला सिर्फ़ server करता है।", w: ["फ़ोन: अंदर आना है", "Router: दरवाज़ा", "RADIUS: सूची"] },
        { t: "सवाल और जवाब", say: "Asha अपना नाम और पासवर्ड लिखती है। Router उन्हें एक सवाल में रखकर server को भेजता है: क्या यह व्यक्ति अंदर आ सकता है? Server अपनी सूची देखकर हाँ या ना कहता है। हाँ मिलने पर ही फ़ोन को पता मिलता है।", w: ["क्या Asha आ सकती है?", "हाँ!"] },
        { t: "दो तरह के राज़", say: "दो चीज़ों को न मिलाएँ। Asha और Ravi के अपने पासवर्ड हैं। पर router और server के बीच भी एक गुप्त शब्द है। उससे server जानता है कि सवाल सच में हमारे router से आया है, किसी अजनबी से नहीं।", w: ["पासवर्ड: व्यक्ति और server", "Shared secret: router और server"] },
        { t: "हमारी योजना", say: "पहले हम दो लोगों को RADIUS server में लिखते हैं। फिर Wi-Fi को WPA2 Enterprise पर बदलते हैं। Asha तुरंत अंदर आ जाती है। Ravi पहले ग़लत पासवर्ड लिखता है और बाहर रहता है।", w: ["Server में नाम", "Wi-Fi server से पूछता है", "Asha अंदर आती है", "Ravi: ग़लत, फिर सही"] }
      ],
      steps: [
        { t: "डिवाइस रखें", do: ["एक WRT300N router, एक server और दो smartphone रखें।", "Server को router के Ethernet 1 से जोड़ें।"], why: "शुरू में Wi-Fi खुला है, इसलिए दोनों फ़ोन जुड़े हैं। अब हम इसे बदलते हैं। Smartphone0 Asha का है, Smartphone1 Ravi का।" },
        { t: "Server का पक्का पता", do: ["Server खोलें, Desktop, IP Configuration।", "पता: 192.168.0.10"], why: "Router को server हमेशा एक ही जगह मिलना चाहिए। इसलिए server को पक्का पता मिलता है।" },
        { t: "Server में नाम लिखें", do: ["Services, फिर AAA खोलें और On पर क्लिक करें।", "Client Name: WiFiRouter, Client IP: 192.168.0.1, Secret: labsecret, फिर Add।", "दो user जोड़ें: asha के साथ asha123, और ravi के साथ ravi123।"], why: "ऊपर लिखा है कि कौन पूछ सकता है: हमारा router। नीचे लोग हैं। यहाँ Client router है, फ़ोन नहीं! ये पासवर्ड सिर्फ़ अभ्यास के लिए हैं।" },
        { t: "Wi-Fi को नाम दें", do: ["Router पर क्लिक करें, GUI, फिर Wireless खोलें।", "Network Name: OfficeNet", "नीचे Save Settings पर क्लिक करें।"], why: "फ़ोन अब भी Default नाम ढूँढते हैं। इसलिए उनकी लाइनें चली गईं।" },
        { t: "Personal या Enterprise?", do: ["Wireless Security पर क्लिक करें और Security Mode की सूची खोलें।"], why: "Personal यानी सबका एक पासवर्ड। Enterprise यानी एक server हर व्यक्ति को जाँचता है।" },
        { t: "Router को बताएँ कहाँ पूछना है", do: ["WPA2 Enterprise और AES चुनें।", "RADIUS Server: 192.168.0.10", "Shared Secret: labsecret, फिर Save Settings।"], why: "इस page पर अब कोई Wi-Fi पासवर्ड नहीं है। सिर्फ़ server तक का रास्ता है। पोर्ट 1645 वही होना चाहिए जो server पर है।" },
        { t: "पहले वाला फ़ोन", do: ["Asha के फ़ोन पर क्लिक करें, Config खोलें और Wireless0 पर क्लिक करें।"], why: "फ़ोन अब भी Default नाम का खुला Wi-Fi ढूँढता है।" },
        { t: "Asha लॉगिन करती है", do: ["SSID: OfficeNet", "WPA2 पर क्लिक करें, WPA2-PSK पर नहीं।", "User ID: asha, Password: asha123, Encryption: AES"], why: "Router ख़ुद पासवर्ड नहीं जाँचता। वह server से पूछकर जवाब का इंतज़ार करता है। हाँ मिलने के कुछ सेकंड बाद फ़ोन को पता मिलता है।", say: ["मैं asha हूँ, यह रहा मेरा पासवर्ड।", "क्या asha अंदर आ सकती है?", "हाँ, पासवर्ड सही है।", "स्वागत है!"] },
        { t: "Ravi ग़लत पासवर्ड लिखता है", do: ["Ravi के फ़ोन पर Wireless0 खोलें।", "User ID: ravi, पर पासवर्ड wrong999 लिखें।"], why: "पता देखें: वह 169.254 से शुरू होता है। मतलब फ़ोन नेटवर्क में नहीं है।", say: ["मैं ravi हूँ, यह रहा मेरा पासवर्ड।", "क्या ravi अंदर आ सकता है?", "नहीं, पासवर्ड ग़लत है।", "माफ़ कीजिए, यहाँ नहीं।"] },
        { t: "सिर्फ़ एक फ़ोन अंदर है", do: ["विंडो बंद करें और लाइनें देखें।"], why: "Asha की लाइन है, Ravi की नहीं। Ravi के ग़लत पासवर्ड से Asha को कोई फ़र्क़ नहीं पड़ता।" },
        { t: "सही पासवर्ड", do: ["पासवर्ड ravi123 कर दें और Tab दबाएँ।"], why: "अब Ravi अंदर है और उसे पता 192.168.0.101 मिलता है।", say: ["क्या ravi अंदर आ सकता है?", "हाँ, अब सही है।"] },
        { t: "Ravi server तक पहुँचता है", do: ["Ravi के फ़ोन पर Command Prompt खोलें।", "Server को ping करें।"], why: "चार जवाब। लॉगिन के बाद Wi-Fi किसी भी नेटवर्क की तरह चलता है।", say: ["Server, क्या आप वहाँ हैं?", "मैं आगे भेजता हूँ।", "हाँ, मैं यहाँ हूँ।", "आपका जवाब।"] },
        { t: "तैयार नेटवर्क", do: ["दोनों लाइनें देखें और फ़ाइल सेव करें।"], why: "Ravi कंपनी छोड़े, तो आप server में एक लाइन मिटाते हैं। Asha को पता भी नहीं चलता। फ़ाइल बाद में फिर खोलें, तो दोनों फ़ोन लौटने तक क़रीब एक मिनट रुकें।" }
      ],
      fix: [["कोई फ़ोन अंदर नहीं आता", "Secret देखें। वह router और server पर बिल्कुल एक जैसा होना चाहिए। यह भी देखें कि AAA On है।"], ["फ़ोन पर WPA2-PSK चुना है", "बिना PSK वाला WPA2 चुनें। नाम और पासवर्ड सिर्फ़ वहीं लिख सकते हैं।"], ["Server जवाब नहीं देता", "Client IP router का पता होना चाहिए, 192.168.0.1। वह फ़ोन का पता नहीं है।"], ["पता 169.254 से शुरू होता है", "लॉगिन नहीं हुआ। नाम और पासवर्ड देखें। बड़े और छोटे अक्षर मायने रखते हैं।"]],
      quiz: ["कंपनी का एक फ़ोन चोरी हो गया। WPA2 Personal में आप क्या करेंगे, और WPA2 Enterprise में क्या?", "Personal में हर डिवाइस पर नया पासवर्ड चाहिए। Enterprise में आप server पर एक user बदलते या मिटाते हैं, और किसी को पता नहीं चलता।"],
      test: [
        { q: "Asha अंदर आ सकती है या नहीं, यह कौन तय करता है?", o: ["Router", "RADIUS server", "फ़ोन"], w: "Router सिर्फ़ पूछता है और server की बात मानता है।" },
        { q: "AAA page में Client कौन है?", o: ["Router", "Asha", "इंटरनेट"], w: "जो server से पूछता है, वही Client है।" },
        { q: "Shared secret किसके लिए है?", o: ["सब मेहमानों के लिए", "इंटरनेट के लिए", "Router और server के लिए"], w: "इससे वे एक-दूसरे को पहचानते हैं।" },
        { q: "ग़लत पासवर्ड पर server क्या जवाब देता है?", o: ["Access-Accept", "Access-Reject", "कुछ नहीं"], w: "जवाब साफ़ ना है।" },
        { q: "Ravi कंपनी छोड़ता है। आप क्या बदलेंगे?", o: ["Server पर सिर्फ़ उसका user", "Wi-Fi का नाम", "सब फ़ोन"], w: "बाक़ी सबके अपने पासवर्ड वही रहते हैं।" }
      ],
      ask: [
        ["AAA का मतलब क्या है?", "Authentication: आप कौन हैं? Authorization: आप क्या कर सकते हैं? Accounting: आपने क्या किया, और कितनी देर?"],
        ["802.1X की तीन भूमिकाएँ कौन-सी हैं?", "Supplicant वह डिवाइस है जो अंदर आना चाहता है। Authenticator access point या switch है। Authentication server अक्सर RADIUS होता है।"],
        ["RADIUS कौन-से पोर्ट लेता है?", "Authentication के लिए UDP 1812 और accounting के लिए 1813। पुराने सिस्टम 1645 और 1646 लेते हैं, जैसे Packet Tracer।"],
        ["RADIUS और TACACS+ में क्या फ़र्क़ है?", "RADIUS UDP लेता है, सिर्फ़ पासवर्ड छिपाता है और authentication व authorization को साथ रखता है। TACACS+ TCP पोर्ट 49 लेता है, पूरा body encrypt करता है और तीनों हिस्से अलग रखता है।"],
        ["PEAP और EAP-TLS क्या हैं?", "दोनों EAP के तरीक़े हैं। PEAP server certificate से TLS tunnel बनाता है, और user अंदर पासवर्ड लिखता है। EAP-TLS में दोनों तरफ़ certificate होता है, इसलिए चुराने को पासवर्ड ही नहीं।"],
        ["Server certificate क्यों ज़रूरी है?", "उसे जाँचे बिना फ़ोन उसी नाम के नक़ली access point से बात कर सकता है और लॉगिन दे सकता है।"]
      ]
    },
    bn: {
      title: "RADIUS সহ WPA2-Enterprise", goal: "Wi-Fi-এর জন্য প্রত্যেককে নিজের নাম আর পাসওয়ার্ড দিন। RADIUS server সেগুলি যাচাই করে।",
      example: "পুরো অফিসের একটিই চাবি থাকলে সহজ। কিন্তু একটি চাবি হারালে সবার জন্য তালা বদলাতে হয়।", need: "একটি WRT300N wireless router, একটি server, দুটি smartphone",
      idea: [
        { t: "এটি কেন দরকার?", say: "বাড়িতে Wi-Fi-এর একটি পাসওয়ার্ডই যথেষ্ট। কিন্তু একশো জনের একটি অফিস ভাবুন। একজন কোম্পানি ছেড়ে গেলেন, অথচ পাসওয়ার্ড জানেন। এখন আপনাকে একশোটি ফোনে তা বদলাতে হবে। আর আপনি কখনও জানেন না কে অনলাইনে, কারণ সবার শব্দ একটাই।", w: ["100 জন মানুষ", "একটি পাসওয়ার্ড", "কে অনলাইনে?"] },
        { t: "চাবির কার্ড", say: "আজকের অফিস প্রত্যেককে নিজের কার্ড দেয়। কার্ড হারালে শুধু সেই একটি কার্ড বন্ধ হয়। বাকি সব চলতে থাকে। আর দরজা লিখে রাখে কে এলেন। Wi-Fi-তেও আমরা তাই করি: প্রত্যেকে একটি নাম আর পাসওয়ার্ড পায়।", w: ["Asha-র কার্ড", "Ravi-র কার্ড", "হারানো কার্ড: বন্ধ"] },
        { t: "তিনটি ভূমিকা", say: "তিনজন একসঙ্গে কাজ করে। ফোন ভেতরে আসতে চায়। Wi-Fi router দরজায় দাঁড়িয়ে, কিন্তু সে কোনো নাম জানে না। সে RADIUS server-কে জিজ্ঞেস করে। Server-এর কাছে সব নাম আর পাসওয়ার্ডের তালিকা আছে, আর সিদ্ধান্ত নেয় শুধু server।", w: ["ফোন: ঢুকতে চায়", "Router: দরজা", "RADIUS: তালিকা"] },
        { t: "প্রশ্ন আর উত্তর", say: "Asha নিজের নাম আর পাসওয়ার্ড লেখে। Router সেগুলি একটি প্রশ্নে ভরে server-কে পাঠায়: এই মানুষটি কি ঢুকতে পারে? Server তালিকা দেখে হ্যাঁ বা না বলে। হ্যাঁ পেলে তবেই ফোন ঠিকানা পায়।", w: ["Asha কি ঢুকতে পারে?", "হ্যাঁ!"] },
        { t: "দুই রকম গোপন কথা", say: "দুটি জিনিস গুলিয়ে ফেলবেন না। Asha আর Ravi-র নিজের নিজের পাসওয়ার্ড আছে। কিন্তু router আর server-এর মধ্যেও একটি গোপন শব্দ আছে। তা দিয়ে server বোঝে প্রশ্নটি সত্যিই আমাদের router থেকে এসেছে, কোনো অচেনা থেকে নয়।", w: ["পাসওয়ার্ড: মানুষ আর server", "Shared secret: router আর server"] },
        { t: "আমাদের পরিকল্পনা", say: "আগে আমরা দুজনকে RADIUS server-এ লিখি। তারপর Wi-Fi-কে WPA2 Enterprise-এ বদলাই। Asha সঙ্গে সঙ্গে ঢোকে। Ravi প্রথমে ভুল পাসওয়ার্ড লেখে আর বাইরে থাকে।", w: ["Server-এ নাম", "Wi-Fi server-কে জিজ্ঞেস করে", "Asha ঢোকে", "Ravi: ভুল, তারপর ঠিক"] }
      ],
      steps: [
        { t: "ডিভাইসগুলি রাখুন", do: ["একটি WRT300N router, একটি server আর দুটি smartphone রাখুন।", "Server-কে router-এর Ethernet 1-এ জুড়ুন।"], why: "শুরুতে Wi-Fi খোলা, তাই দুটি ফোনই জোড়া। এবার আমরা তা বদলাই। Smartphone0 Asha-র, Smartphone1 Ravi-র।" },
        { t: "Server-এর স্থায়ী ঠিকানা", do: ["Server খুলুন, Desktop, IP Configuration।", "ঠিকানা: 192.168.0.10"], why: "Router-কে server সবসময় একই জায়গায় পেতে হবে। তাই server স্থায়ী ঠিকানা পায়।" },
        { t: "Server-এ নাম লিখুন", do: ["Services, তারপর AAA খুলে On-এ ক্লিক করুন।", "Client Name: WiFiRouter, Client IP: 192.168.0.1, Secret: labsecret, তারপর Add।", "দুজন user যোগ করুন: asha-র সঙ্গে asha123, আর ravi-র সঙ্গে ravi123।"], why: "উপরে লেখা কে জিজ্ঞেস করতে পারে: আমাদের router। নিচে মানুষেরা। এখানে Client হলো router, ফোন নয়! এই পাসওয়ার্ডগুলি শুধু অভ্যাসের জন্য।" },
        { t: "Wi-Fi-কে নাম দিন", do: ["Router-এ ক্লিক করুন, GUI, তারপর Wireless খুলুন।", "Network Name: OfficeNet", "নিচে Save Settings-এ ক্লিক করুন।"], why: "ফোনগুলি এখনও Default নামটি খোঁজে। তাই তাদের লাইন চলে গেছে।" },
        { t: "Personal না Enterprise?", do: ["Wireless Security-তে ক্লিক করুন আর Security Mode-এর তালিকা খুলুন।"], why: "Personal মানে সবার একটি পাসওয়ার্ড। Enterprise মানে একটি server প্রত্যেককে যাচাই করে।" },
        { t: "Router-কে বলুন কোথায় জিজ্ঞেস করতে হবে", do: ["WPA2 Enterprise আর AES বেছে নিন।", "RADIUS Server: 192.168.0.10", "Shared Secret: labsecret, তারপর Save Settings।"], why: "এই page-এ আর কোনো Wi-Fi পাসওয়ার্ড নেই। আছে শুধু server-এর পথ। পোর্ট 1645 server-এর মতোই হতে হবে।" },
        { t: "আগের অবস্থায় ফোন", do: ["Asha-র ফোনে ক্লিক করুন, Config খুলুন আর Wireless0-তে ক্লিক করুন।"], why: "ফোনটি এখনও Default নামের খোলা Wi-Fi খোঁজে।" },
        { t: "Asha লগইন করে", do: ["SSID: OfficeNet", "WPA2-তে ক্লিক করুন, WPA2-PSK-তে নয়।", "User ID: asha, Password: asha123, Encryption: AES"], why: "Router নিজে পাসওয়ার্ড যাচাই করে না। সে server-কে জিজ্ঞেস করে উত্তরের অপেক্ষা করে। হ্যাঁ পাওয়ার কয়েক সেকেন্ড পরে ফোন ঠিকানা পায়।", say: ["আমি asha, এই যে আমার পাসওয়ার্ড।", "asha কি ঢুকতে পারে?", "হ্যাঁ, পাসওয়ার্ড ঠিক আছে।", "স্বাগতম!"] },
        { t: "Ravi ভুল পাসওয়ার্ড লেখে", do: ["Ravi-র ফোনে Wireless0 খুলুন।", "User ID: ravi, কিন্তু পাসওয়ার্ড লিখুন wrong999।"], why: "ঠিকানাটি দেখুন: 169.254 দিয়ে শুরু। মানে ফোনটি নেটওয়ার্কে নেই।", say: ["আমি ravi, এই যে আমার পাসওয়ার্ড।", "ravi কি ঢুকতে পারে?", "না, পাসওয়ার্ড ভুল।", "দুঃখিত, এখানে নয়।"] },
        { t: "শুধু একটি ফোন ভেতরে", do: ["উইন্ডো বন্ধ করে লাইনগুলি দেখুন।"], why: "Asha-র লাইন আছে, Ravi-র নেই। Ravi-র ভুল পাসওয়ার্ডে Asha-র কোনো অসুবিধা হয় না।" },
        { t: "ঠিক পাসওয়ার্ড", do: ["পাসওয়ার্ড বদলে ravi123 করুন আর Tab চাপুন।"], why: "এখন Ravi ভেতরে, ঠিকানা পেল 192.168.0.101।", say: ["ravi কি ঢুকতে পারে?", "হ্যাঁ, এবার ঠিক আছে।"] },
        { t: "Ravi server-এ পৌঁছায়", do: ["Ravi-র ফোনে Command Prompt খুলুন।", "Server-কে ping করুন।"], why: "চারটি উত্তর। লগইনের পরে Wi-Fi অন্য যে কোনো নেটওয়ার্কের মতোই চলে।", say: ["Server, আপনি কি আছেন?", "আমি এগিয়ে দিচ্ছি।", "হ্যাঁ, আমি আছি।", "আপনার উত্তর।"] },
        { t: "তৈরি নেটওয়ার্ক", do: ["দুটি লাইনই দেখুন আর ফাইলটি সেভ করুন।"], why: "Ravi কোম্পানি ছাড়লে আপনি server-এ একটি লাইন মোছেন। Asha টেরও পায় না। পরে ফাইলটি আবার খুললে দুটি ফোন ফিরতে প্রায় এক মিনিট অপেক্ষা করুন।" }
      ],
      fix: [["কোনো ফোন ঢুকতে পারে না", "Secret দেখুন। Router আর server-এ সেটি হুবহু এক হতে হবে। AAA On আছে কি না তাও দেখুন।"], ["ফোনে WPA2-PSK বাছা আছে", "PSK ছাড়া WPA2 বাছুন। নাম আর পাসওয়ার্ড শুধু সেখানেই লেখা যায়।"], ["Server উত্তর দেয় না", "Client IP হতে হবে router-এর ঠিকানা, 192.168.0.1। সেটি ফোনের ঠিকানা নয়।"], ["ঠিকানা 169.254 দিয়ে শুরু", "লগইন হয়নি। নাম আর পাসওয়ার্ড দেখুন। বড় আর ছোট অক্ষর আলাদা।"]],
      quiz: ["কোম্পানির একটি ফোন চুরি গেল। WPA2 Personal-এ আপনি কী করবেন, আর WPA2 Enterprise-এ কী?", "Personal-এ প্রতিটি ডিভাইসে নতুন পাসওয়ার্ড লাগবে। Enterprise-এ আপনি server-এ একজন user বদলান বা মোছেন, আর কেউ টের পায় না।"],
      test: [
        { q: "Asha ঢুকতে পারবে কি না, কে ঠিক করে?", o: ["Router", "RADIUS server", "ফোন"], w: "Router শুধু জিজ্ঞেস করে আর server-এর কথা মানে।" },
        { q: "AAA page-এ Client কে?", o: ["Router", "Asha", "ইন্টারনেট"], w: "যে server-কে জিজ্ঞেস করে সে-ই Client।" },
        { q: "Shared secret কার জন্য?", o: ["সব অতিথির জন্য", "ইন্টারনেটের জন্য", "Router আর server-এর জন্য"], w: "এতে তারা একে অপরকে চেনে।" },
        { q: "ভুল পাসওয়ার্ডে server কী উত্তর দেয়?", o: ["Access-Accept", "Access-Reject", "কিছুই না"], w: "উত্তরটি পরিষ্কার না।" },
        { q: "Ravi কোম্পানি ছাড়ল। আপনি কী বদলাবেন?", o: ["Server-এ শুধু তার user", "Wi-Fi-এর নাম", "সব ফোন"], w: "বাকি সবার নিজের পাসওয়ার্ড একই থাকে।" }
      ],
      ask: [
        ["AAA মানে কী?", "Authentication: আপনি কে? Authorization: আপনি কী করতে পারেন? Accounting: আপনি কী করলেন, আর কতক্ষণ?"],
        ["802.1X-এর তিনটি ভূমিকা কী কী?", "Supplicant হলো যে ডিভাইস ঢুকতে চায়। Authenticator হলো access point বা switch। Authentication server সাধারণত RADIUS।"],
        ["RADIUS কোন পোর্ট নেয়?", "Authentication-এর জন্য UDP 1812 আর accounting-এর জন্য 1813। পুরোনো সিস্টেম নেয় 1645 আর 1646, যেমন Packet Tracer।"],
        ["RADIUS আর TACACS+-এর তফাত কী?", "RADIUS নেয় UDP, শুধু পাসওয়ার্ড লুকায় আর authentication ও authorization একসঙ্গে রাখে। TACACS+ নেয় TCP পোর্ট 49, পুরো body encrypt করে আর তিনটি অংশ আলাদা রাখে।"],
        ["PEAP আর EAP-TLS কী?", "দুটিই EAP-এর পদ্ধতি। PEAP server certificate দিয়ে TLS tunnel বানায়, আর user তার ভেতরে পাসওয়ার্ড লেখে। EAP-TLS-এ দুদিকেই certificate, তাই চুরি করার মতো পাসওয়ার্ড নেই।"],
        ["Server certificate কেন জরুরি?", "সেটি যাচাই না করলে ফোন একই নামের নকল access point-এর সঙ্গে কথা বলে লগইন দিয়ে দিতে পারে।"]
      ]
    }
  };
}
