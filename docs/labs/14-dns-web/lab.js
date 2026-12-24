{
  const D = ["Router0", "Switch0", "Switch1", "Server0", "PC0", "PC1"], FULL = [...D, "link", "Router0.ip", "Server0.ip", "PC0.ip", "PC1.ip"];
  const S = "000A.F326.C684", B = "00D0.5891.E0C3", R1 = "00D0.97D7.A501", R2 = "00D0.97D7.A502", Q = "www.mylab.com = ?", A = "www.mylab.com = 192.168.1.5";
  window.LAB = {
    title: "DNS and web server",
    goal: "Open a web page by its name, www.mylab.com, and not by its number.",
    example: "In your phone you tap the name Mum, not her number. The phone finds the number. DNS does the same for websites.",
    need: "The finished network of Lab 13. No new device",
    file: "14-dns-web.pkt", audio: true, z: .72,
    nodes: {
      Switch0: { x: 180, y: 104, kind: "switch" }, Router0: { x: 350, y: 104, kind: "router", ip: "192.168.1.1 | 192.168.2.1", mac: R1 }, Switch1: { x: 540, y: 104, kind: "switch" },
      Server0: { x: 90, y: 186, kind: "server", ip: "192.168.1.5", mac: S }, PC0: { x: 270, y: 186, ip: "192.168.1.100", mac: "0040.0B04.5585" }, PC1: { x: 540, y: 186, ip: "192.168.2.100", mac: B }
    },
    links: [["Server0", "Switch0"], ["PC0", "Switch0"], ["PC1", "Switch1"], ["Router0", "Switch0"], ["Router0", "Switch1"]],
    idea: [
      { t: "Why do we need this?", say: "Every website lives on a server, and every server has an IP address. But nobody wants to remember numbers like 192.168.1.5 for every website. People remember names. Computers need numbers. Something must turn the name into the number.", w: ["People like names", "Computers need numbers"],
        draw: [{ k: "win", x: 320, y: 100, w: 420, h: 100, t: "www.mylab.com", at: .4 }, { k: "text", x: 320, y: 180, t: 0, at: 5 }, { k: "ip", x: 320, y: 260, net: "192.168.1", host: ".5", at: 9 }, { k: "text", x: 320, y: 305, t: 1, at: 9 }] },
      { t: "The contact list in your phone", say: "You want to call Mum. You tap the name Mum. Your phone looks in the contact list, finds the number and calls it. You never type the number. DNS is the contact list of the network.", w: ["Mum", "Contact list", "Mum = 12345"],
        draw: [{ k: "phone", x: 130, y: 190, t: "", z: 1.3, at: .3 }, { k: "say", x: 130, y: 70, t: 0, at: 1.5 }, { k: "win", x: 430, y: 190, w: 320, h: 130, t: 1, at: 4 }, { k: "text", x: 430, y: 205, t: 2, at: 5 }, { k: "go", icon: "letter", x: 190, y: 190, x2: 260, y2: 190, at: 3 }] },
      { t: "The DNS server", say: "DNS means Domain Name System. The DNS server keeps a list with names and addresses. One line in this list is called an A record. The PC asks: what is the address of www.mylab.com? The server looks in the list and answers.", w: ["What is www.mylab.com?", "It is 192.168.1.5"],
        draw: [{ k: "pc", x: 100, y: 210, t: "PC1", at: .2 }, { k: "server", x: 540, y: 200, t: "Server0", at: .4 }, { k: "say", x: 150, y: 80, t: 0, at: 9 }, { k: "go", icon: "letter", x: 190, y: 180, x2: 460, y2: 180, at: 9.5 }, { k: "say", x: 480, y: 80, t: 1, at: 13 }, { k: "go", icon: "letter", x: 460, y: 240, x2: 190, y2: 240, at: 13.5 }] },
      { t: "First the name, then the page", say: "Opening a web page takes two steps. In step one the browser asks DNS for the address. In step two it goes to that address and asks for the page. The language for this second step is called HTTP. In our lab one server does both jobs.", w: ["Step 1: DNS, where is it?", "Step 2: HTTP, give me the page"],
        draw: [{ k: "row", x: 130, y: 110, t: 0, at: 2.5 }, { k: "row", x: 130, y: 190, t: 1, at: 6 }, { k: "win", x: 320, y: 300, w: 360, h: 100, t: "www.mylab.com", c: "Hello from my lab", at: 9 }] },
      { t: "How does the PC find the DNS server?", say: "The PC must know the address of the DNS server before it can ask anything. In Lab 13 the DHCP server gave the address, the mask and the gateway. Now it will also give the address of the DNS server.", w: ["IP address", "Subnet mask", "Default gateway", "DNS server: new!"],
        draw: [{ k: "server", x: 100, y: 200, t: "DHCP", at: .3 }, { k: "row", x: 260, y: 85, t: 0, at: 4 }, { k: "row", x: 260, y: 155, t: 1, at: 4.8 }, { k: "row", x: 260, y: 225, t: 2, at: 5.6 }, { k: "row", x: 260, y: 295, t: 3, at: 8 }] },
      { t: "Our plan", say: "We open the page by its number, give it a name, tell the PCs where to ask, and then watch the question travel.", w: ["Open the page by its number", "Write the name into DNS", "Tell the PCs through DHCP", "Open the page by its name"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, at: 1.5 }, { k: "row", y: 239, t: 2, at: 2.6 }, { k: "row", y: 316, t: 3, at: 3.7 }] }
    ],
    steps: [
      { t: "Open the network of Lab 13", img: "01-open", hi: [5, 175, 350, 350], show: FULL, do: ["Open your file from Lab 13, or download 13-dhcp.pkt there.", "Choose File, Save As and give it a new name."], why: "We build on what already works. The new name keeps the old file safe." },
      { t: "Look at the web service", img: "02-http", hi: [554, 123, 517, 264], show: FULL, do: ["Click Server0, Services, HTTP.", "Check that HTTP is On.", "Look at the list of files."], why: "The server already has a small website. The file index.html is the first page that visitors see." },
      { t: "Open the page by its number", img: "03-by-address", hi: [416, 116, 580, 24], show: FULL, do: ["Click PC1, Desktop, Web Browser.", "Type the address of the server and click Go."], cmd: "http://192.168.1.5", why: "It works, even from the other network. But who can remember this number?" },
      { t: "Write the name into DNS", img: "04-dns", hi: [554, 123, 513, 209], show: FULL, do: ["On the server open Services, DNS and turn it On.", "Name: www.mylab.com", "Address: 192.168.1.5", "Click Add."], why: "This line is an A record. It means: this name has this IPv4 address." },
      { t: "Try the name", img: "06-names", hi: [411, 304, 609, 39], show: FULL, do: ["Open the Command Prompt on PC1.", "Type the command and wait. It can take a minute."], cmd: "ping www.mylab.com", why: "Could not find host. The list is ready, but PC1 does not know whom to ask. The picture shows the whole test, so look only at the box now." },
      { t: "Tell the PCs through DHCP", img: "05-pools", hi: [554, 202, 515, 37], show: FULL, do: ["On the server open Services, DHCP.", "Click the pool serverPool in the list.", "DNS Server: 192.168.1.5, then click Save.", "Do the same for the pool net2."], why: "Now every PC gets the address of the DNS server together with its own address." },
      { t: "Get the new settings", img: "06-names", hi: [411, 359, 382, 96], show: FULL, do: ["Type the command on PC1.", "Do the same on PC0."], cmd: "ipconfig /renew", why: "The PC asks the DHCP server again. The last line is new: DNS Server 192.168.1.5." },
      { t: "Ping the name again", img: "06-names", hi: [411, 458, 409, 195], show: FULL, do: ["Type the same command as before."], cmd: "ping www.mylab.com", why: "Now it works. Look at the first line: the PC turned the name into 192.168.1.5 by itself." },
      { t: "Write your own page", img: "07-edit", hi: [550, 88, 524, 67], show: FULL, do: ["On the server open Services, HTTP.", "Click edit next to index.html.", "Delete the text and type the line below.", "Click Save, then Yes."], cmd: "<html><h1>Hello from my lab</h1>My first page</html>", why: "This is HTML, the language of web pages. The part between h1 and /h1 is a big heading." },
      { t: "Open the page by its name", img: "08-by-name", hi: [416, 116, 580, 112], show: FULL, do: ["Open the Web Browser on PC1.", "Type the name and click Go."], cmd: "www.mylab.com", why: "Your own page opens with a real name. This is how every website works." },
      { t: "Show only DNS and HTTP", img: "09-filter", hi: [726, 208, 108, 24], show: FULL, do: ["Click Simulation, then Show All/None.", "Click Edit Filters and tick DNS.", "Open the Misc tab and tick HTTP."], why: "We want to see the question about the name and the question for the page." },
      { t: "Click Go once more", img: "10-ask", hi: [286, 446, 56, 52], show: FULL, do: ["In the browser of PC1 click Go.", "Make the window small and look at PC1."], why: "The first envelope is not for the web page. It is the DNS question.",
        flow: [["PC1", "Switch1", "DNS", "What is www.mylab.com?", "req", ["PC1", "Server0", Q], [B, R2, 128]], ["Switch1", "Router0", "DNS", "To the gateway, please.", "req", ["PC1", "Server0", Q], [B, R2, 128]], ["Router0", "Switch0", "DNS", "The server is over there.", "req", ["PC1", "Server0", Q], [R1, S, 127]], ["Switch0", "Server0", "DNS", "Server, a question for you.", "req", ["PC1", "Server0", Q], [R1, S, 127]]] },
      { t: "The question reaches the server", img: "11-at-server", hi: [22, 440, 56, 62], show: FULL, do: ["Click the next step button four times.", "Click the envelope on the server."], why: "The question crossed the router like any other message." },
      { t: "Read the answer", img: "12-answer", hi: [436, 443, 450, 160], show: FULL, do: ["Open the tab Outbound PDU Details.", "Scroll down to DNS Answer."], why: "The answer says: www.mylab.com has the IP 192.168.1.5. Now PC1 knows the number, and only now it asks for the page with HTTP.",
        flow: [["Server0", "Switch0", "DNS", "It is 192.168.1.5.", "rep", ["Server0", "PC1", A], [S, R1, 128]], ["Switch0", "Router0", "DNS", "This goes to network 2.", "rep", ["Server0", "PC1", A], [S, R1, 128]], ["Router0", "Switch1", "DNS", "Here comes the answer.", "rep", ["Server0", "PC1", A], [R2, B, 127]], ["Switch1", "PC1", "DNS", "Now you know the number.", "rep", ["Server0", "PC1", A], [R2, B, 127]]] }
    ],
    fix: [["The number works, but the name does not", "Check that DNS is On, that the name is spelled correctly, and that the PC shows the DNS server in ipconfig /all."], ["The PC still shows DNS Server 0.0.0.0", "Type ipconfig /renew. The PC keeps the old settings until it asks again."], ["The browser shows the old page", "You did not click Save, or you answered No. Edit the page again and choose Yes."]],
    quiz: ["Give the same server a second name, shop.mylab.com. What do you add?", "One more A record in DNS: Name shop.mylab.com, Address 192.168.1.5. Two names may point to the same address."],
    test: [
      { q: "What does DNS do?", o: ["It makes pages faster", "It turns a name into an IP address", "It gives out IP addresses"], a: 1, w: "DNS is the contact list of the network. Giving out addresses is the job of DHCP." },
      { q: "What is an A record?", o: ["A name with its IPv4 address", "A web page", "A list of users"], a: 0, w: "It is one line in the DNS list." },
      { q: "The number opens the page, but the name does not. Where do you look first?", o: ["At the cable", "At the web page", "At the DNS settings"], a: 2, w: "If the number works, the network and the web server are fine." },
      { q: "What happens first when you open www.mylab.com?", o: ["The DNS question", "The HTTP question", "Nothing"], a: 0, w: "The browser needs the number before it can ask for the page." },
      { q: "What does ipconfig /renew do?", o: ["It deletes the page", "It restarts the server", "It gets the settings from DHCP again"], a: 2, w: "After a change in the pool the PC must ask again." }
    ],
    ask: [
      ["What happens when you type a website name in a browser?", "The PC asks a DNS server for the IP address of the name. Then the browser connects to that address on TCP port 80 or 443 and asks for the page."],
      ["Which port does DNS use?", "UDP 53 for normal questions, and TCP 53 for big answers and for copying the list between servers."],
      ["Which ports do HTTP and HTTPS use?", "HTTP uses TCP 80. HTTPS uses TCP 443 and encrypts the messages."],
      ["What is the difference between an A record and a CNAME record?", "An A record joins a name with an IPv4 address. A CNAME joins a name with another name."],
      ["A user says the internet is down, but ping 8.8.8.8 works. What do you check?", "DNS. The connection works, only the names are not turned into addresses. I check the DNS server setting and test with nslookup."]
    ],
    hi: {
      title: "DNS और web server", goal: "वेब पेज को नंबर से नहीं, उसके नाम www.mylab.com से खोलें।",
      example: "फ़ोन में आप माँ का नाम दबाते हैं, नंबर नहीं। नंबर फ़ोन ढूँढ लेता है। वेबसाइट के लिए यही काम DNS करता है।", need: "Lab 13 का तैयार नेटवर्क। कोई नया डिवाइस नहीं",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "हर वेबसाइट किसी server पर रहती है, और हर server का एक IP पता होता है। पर हर वेबसाइट के लिए 192.168.1.5 जैसे नंबर कोई याद नहीं रखना चाहता। लोग नाम याद रखते हैं। कंप्यूटर को नंबर चाहिए। नाम को नंबर में बदलने वाला कोई चाहिए।", w: ["लोगों को नाम पसंद हैं", "कंप्यूटर को नंबर चाहिए"] },
        { t: "आपके फ़ोन की contact list", say: "आप माँ को फ़ोन करना चाहते हैं। आप माँ का नाम दबाते हैं। फ़ोन सूची में देखता है, नंबर ढूँढता है और कॉल कर देता है। नंबर आप कभी नहीं लिखते। DNS नेटवर्क की वही सूची है।", w: ["माँ", "Contact list", "माँ = 12345"] },
        { t: "DNS server", say: "DNS का मतलब है Domain Name System। DNS server नामों और पतों की एक सूची रखता है। इस सूची की एक लाइन को A record कहते हैं। PC पूछता है: www.mylab.com का पता क्या है? Server सूची में देखता है और जवाब देता है।", w: ["www.mylab.com क्या है?", "यह 192.168.1.5 है"] },
        { t: "पहले नाम, फिर पेज", say: "वेब पेज खुलने में दो क़दम होते हैं। पहले क़दम में browser DNS से पता पूछता है। दूसरे क़दम में वह उस पते पर जाकर पेज माँगता है। इस दूसरे क़दम की भाषा को HTTP कहते हैं। हमारी lab में एक ही server दोनों काम करता है।", w: ["क़दम 1: DNS, वह कहाँ है?", "क़दम 2: HTTP, पेज दो"] },
        { t: "PC को DNS server कैसे मिलता है?", say: "कुछ भी पूछने से पहले PC को DNS server का पता मालूम होना चाहिए। Lab 13 में DHCP server ने पता, mask और gateway दिया था। अब वह DNS server का पता भी देगा।", w: ["IP पता", "Subnet mask", "Default gateway", "DNS server: नया!"] },
        { t: "हमारी योजना", say: "हम पेज को नंबर से खोलेंगे, उसे नाम देंगे, PC को बताएँगे कि किससे पूछना है, और फिर सवाल को चलते देखेंगे।", w: ["पेज को नंबर से खोलें", "नाम DNS में लिखें", "DHCP से PC को बताएँ", "पेज को नाम से खोलें"] }
      ],
      steps: [
        { t: "Lab 13 का नेटवर्क खोलें", do: ["Lab 13 की अपनी फ़ाइल खोलें, या वहाँ से 13-dhcp.pkt डाउनलोड करें।", "File, Save As चुनें और नया नाम दें।"], why: "जो पहले से चल रहा है, हम उसी पर आगे बनाते हैं। नए नाम से पुरानी फ़ाइल सुरक्षित रहती है।" },
        { t: "Web service देखें", do: ["Server0, Services, HTTP पर क्लिक करें।", "देखें कि HTTP On है।", "फ़ाइलों की सूची देखें।"], why: "Server पर एक छोटी वेबसाइट पहले से है। index.html वह पहला पेज है जो लोगों को दिखता है।" },
        { t: "पेज को नंबर से खोलें", do: ["PC1, Desktop, Web Browser पर क्लिक करें।", "Server का पता लिखें और Go दबाएँ।"], why: "यह चलता है, दूसरे नेटवर्क से भी। पर यह नंबर कौन याद रखेगा?" },
        { t: "नाम DNS में लिखें", do: ["Server पर Services, DNS खोलें और On करें।", "Name: www.mylab.com", "Address: 192.168.1.5", "Add पर क्लिक करें।"], why: "यह लाइन एक A record है। मतलब: इस नाम का IPv4 पता यह है।" },
        { t: "नाम आज़माएँ", do: ["PC1 पर Command Prompt खोलें।", "कमांड लिखें और रुकें। एक मिनट लग सकता है।"], why: "Could not find host। सूची तैयार है, पर PC1 नहीं जानता कि किससे पूछना है। चित्र में पूरी जाँच है, अभी सिर्फ़ बॉक्स वाला हिस्सा देखें।" },
        { t: "DHCP से PC को बताएँ", do: ["Server पर Services, DHCP खोलें।", "सूची में serverPool पर क्लिक करें।", "DNS Server: 192.168.1.5 लिखें, फिर Save दबाएँ।", "यही net2 pool के लिए करें।"], why: "अब हर PC को अपने पते के साथ DNS server का पता भी मिलेगा।" },
        { t: "नई सेटिंग लें", do: ["PC1 पर कमांड लिखें।", "PC0 पर भी यही करें।"], why: "PC फिर से DHCP server से पूछता है। आख़िरी लाइन नई है: DNS Server 192.168.1.5।" },
        { t: "नाम को फिर ping करें", do: ["पहले वाली कमांड फिर लिखें।"], why: "अब यह चलता है। पहली लाइन देखें: PC ने नाम को ख़ुद 192.168.1.5 में बदल दिया।" },
        { t: "अपना पेज लिखें", do: ["Server पर Services, HTTP खोलें।", "index.html के पास edit पर क्लिक करें।", "पुराना टेक्स्ट मिटाएँ और नीचे की लाइन लिखें।", "Save, फिर Yes दबाएँ।"], why: "यह HTML है, वेब पेज की भाषा। h1 और /h1 के बीच का हिस्सा बड़ा शीर्षक बनता है।" },
        { t: "पेज को नाम से खोलें", do: ["PC1 पर Web Browser खोलें।", "नाम लिखें और Go दबाएँ।"], why: "आपका अपना पेज असली नाम से खुलता है। हर वेबसाइट ऐसे ही चलती है।" },
        { t: "सिर्फ़ DNS और HTTP दिखाएँ", do: ["Simulation पर, फिर Show All/None पर क्लिक करें।", "Edit Filters पर क्लिक करें और DNS चुनें।", "Misc टैब खोलें और HTTP चुनें।"], why: "हम नाम वाला सवाल और पेज वाला सवाल, दोनों देखना चाहते हैं।" },
        { t: "एक बार फिर Go दबाएँ", do: ["PC1 के browser में Go दबाएँ।", "विंडो छोटी करें और PC1 को देखें।"], why: "पहला लिफ़ाफ़ा वेब पेज के लिए नहीं है। यह DNS का सवाल है।", say: ["www.mylab.com क्या है?", "कृपया gateway तक।", "Server उस तरफ़ है।", "Server, आपके लिए एक सवाल।"] },
        { t: "सवाल server तक पहुँचता है", do: ["अगले क़दम वाला बटन चार बार दबाएँ।", "Server पर रखे लिफ़ाफ़े पर क्लिक करें।"], why: "सवाल ने router को वैसे ही पार किया, जैसे कोई भी संदेश करता है।" },
        { t: "जवाब पढ़ें", do: ["Outbound PDU Details टैब खोलें।", "नीचे DNS Answer तक जाएँ।"], why: "जवाब कहता है: www.mylab.com का IP 192.168.1.5 है। अब PC1 को नंबर मालूम है, और अब जाकर वह HTTP से पेज माँगता है।", say: ["यह 192.168.1.5 है।", "यह नेटवर्क 2 को जाएगा।", "यह आ रहा है जवाब।", "अब आप नंबर जानते हैं।"] }
      ],
      fix: [["नंबर चलता है, नाम नहीं", "देखें कि DNS On है, नाम सही लिखा है, और PC पर ipconfig /all में DNS server दिखता है।"], ["PC पर अब भी DNS Server 0.0.0.0 है", "ipconfig /renew लिखें। PC पुरानी सेटिंग तब तक रखता है, जब तक वह फिर न पूछे।"], ["Browser पुराना पेज दिखाता है", "आपने Save नहीं दबाया, या No चुना। पेज फिर edit करें और Yes चुनें।"]],
      quiz: ["इसी server को दूसरा नाम shop.mylab.com दें। क्या जोड़ेंगे?", "DNS में एक और A record: Name shop.mylab.com, Address 192.168.1.5। दो नाम एक ही पते पर जा सकते हैं।"],
      test: [
        { q: "DNS क्या करता है?", o: ["पेज तेज़ करता है", "नाम को IP पते में बदलता है", "IP पते बाँटता है"], w: "DNS नेटवर्क की contact list है। पते बाँटना DHCP का काम है।" },
        { q: "A record क्या है?", o: ["नाम और उसका IPv4 पता", "एक वेब पेज", "लोगों की सूची"], w: "यह DNS की सूची की एक लाइन है।" },
        { q: "नंबर से पेज खुलता है, नाम से नहीं। पहले कहाँ देखेंगे?", o: ["केबल पर", "वेब पेज पर", "DNS की सेटिंग पर"], w: "नंबर चलता है, तो नेटवर्क और web server ठीक हैं।" },
        { q: "www.mylab.com खोलने पर सबसे पहले क्या होता है?", o: ["DNS का सवाल", "HTTP का सवाल", "कुछ नहीं"], w: "पेज माँगने से पहले browser को नंबर चाहिए।" },
        { q: "ipconfig /renew क्या करता है?", o: ["पेज मिटाता है", "Server दोबारा चालू करता है", "DHCP से सेटिंग फिर से लेता है"], w: "Pool में बदलाव के बाद PC को फिर पूछना पड़ता है।" }
      ],
      ask: [
        ["Browser में वेबसाइट का नाम लिखने पर क्या होता है?", "PC DNS server से उस नाम का IP पता पूछता है। फिर browser उस पते पर TCP पोर्ट 80 या 443 से जुड़ता है और पेज माँगता है।"],
        ["DNS कौन-सा पोर्ट इस्तेमाल करता है?", "सामान्य सवालों के लिए UDP 53, और बड़े जवाबों या server के बीच सूची कॉपी करने के लिए TCP 53।"],
        ["HTTP और HTTPS कौन-से पोर्ट इस्तेमाल करते हैं?", "HTTP TCP 80 पर चलता है। HTTPS TCP 443 पर चलता है और संदेश encrypt करता है।"],
        ["A record और CNAME record में क्या फ़र्क़ है?", "A record नाम को IPv4 पते से जोड़ता है। CNAME एक नाम को दूसरे नाम से जोड़ता है।"],
        ["कोई कहता है कि internet बंद है, पर ping 8.8.8.8 चलता है। क्या जाँचेंगे?", "DNS। कनेक्शन चल रहा है, सिर्फ़ नाम पतों में नहीं बदल रहे। मैं DNS server की सेटिंग देखूँगा और nslookup से जाँचूँगा।"]
      ]
    },
    bn: {
      title: "DNS ও web server", goal: "নম্বর দিয়ে নয়, নাম দিয়ে ওয়েব পেজ খুলুন: www.mylab.com।",
      example: "ফোনে আপনি মায়ের নামে চাপ দেন, নম্বর লেখেন না। নম্বর ফোন খুঁজে নেয়। ওয়েবসাইটের জন্য DNS এই কাজটিই করে।", need: "Lab 13-এর তৈরি নেটওয়ার্ক। নতুন কোনো ডিভাইস নয়",
      idea: [
        { t: "এটি কেন দরকার?", say: "প্রতিটি ওয়েবসাইট কোনো server-এ থাকে, আর প্রতিটি server-এর একটি IP ঠিকানা আছে। কিন্তু প্রতিটি ওয়েবসাইটের জন্য 192.168.1.5-এর মতো নম্বর কেউ মনে রাখতে চায় না। মানুষ নাম মনে রাখে। কম্পিউটারের লাগে নম্বর। নামকে নম্বরে বদলানোর কেউ একজন চাই।", w: ["মানুষের পছন্দ নাম", "কম্পিউটারের লাগে নম্বর"] },
        { t: "আপনার ফোনের contact list", say: "আপনি মাকে ফোন করতে চান। আপনি মায়ের নামে চাপ দেন। ফোন তালিকায় দেখে, নম্বর খুঁজে কল করে। নম্বর আপনি কখনও লেখেন না। DNS হলো নেটওয়ার্কের সেই তালিকা।", w: ["মা", "Contact list", "মা = 12345"] },
        { t: "DNS server", say: "DNS মানে Domain Name System। DNS server নাম আর ঠিকানার একটি তালিকা রাখে। এই তালিকার একটি লাইনকে বলে A record। PC জিজ্ঞেস করে: www.mylab.com-এর ঠিকানা কী? Server তালিকায় দেখে উত্তর দেয়।", w: ["www.mylab.com কী?", "এটি 192.168.1.5"] },
        { t: "আগে নাম, তারপর পেজ", say: "ওয়েব পেজ খুলতে দুটি ধাপ লাগে। প্রথম ধাপে browser DNS-এর কাছে ঠিকানা জানতে চায়। দ্বিতীয় ধাপে সে সেই ঠিকানায় গিয়ে পেজটি চায়। এই দ্বিতীয় ধাপের ভাষাকে বলে HTTP। আমাদের lab-এ একটি server দুটি কাজই করে।", w: ["ধাপ 1: DNS, এটি কোথায়?", "ধাপ 2: HTTP, পেজ দাও"] },
        { t: "PC কীভাবে DNS server খুঁজে পায়?", say: "কিছু জিজ্ঞেস করার আগে PC-কে DNS server-এর ঠিকানা জানতে হবে। Lab 13-এ DHCP server ঠিকানা, mask আর gateway দিয়েছিল। এবার সে DNS server-এর ঠিকানাও দেবে।", w: ["IP ঠিকানা", "Subnet mask", "Default gateway", "DNS server: নতুন!"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা পেজটি নম্বর দিয়ে খুলব, তাকে নাম দেব, PC-কে বলব কাকে জিজ্ঞেস করতে হবে, তারপর প্রশ্নটিকে চলতে দেখব।", w: ["নম্বর দিয়ে পেজ খুলুন", "নামটি DNS-এ লিখুন", "DHCP দিয়ে PC-কে জানান", "নাম দিয়ে পেজ খুলুন"] }
      ],
      steps: [
        { t: "Lab 13-এর নেটওয়ার্ক খুলুন", do: ["Lab 13-এর নিজের ফাইল খুলুন, বা সেখান থেকে 13-dhcp.pkt ডাউনলোড করুন।", "File, Save As বেছে নতুন নাম দিন।"], why: "যা চলছে, আমরা তার উপরেই গড়ি। নতুন নাম দিলে পুরোনো ফাইল নিরাপদ থাকে।" },
        { t: "Web service দেখুন", do: ["Server0, Services, HTTP-তে ক্লিক করুন।", "HTTP On আছে কি না দেখুন।", "ফাইলের তালিকা দেখুন।"], why: "Server-এ আগে থেকেই একটি ছোট ওয়েবসাইট আছে। index.html হলো প্রথম পেজ, যা দর্শক দেখে।" },
        { t: "নম্বর দিয়ে পেজ খুলুন", do: ["PC1, Desktop, Web Browser-এ ক্লিক করুন।", "Server-এর ঠিকানা লিখে Go চাপুন।"], why: "এটি চলে, অন্য নেটওয়ার্ক থেকেও। কিন্তু এই নম্বর কে মনে রাখবে?" },
        { t: "নামটি DNS-এ লিখুন", do: ["Server-এ Services, DNS খুলে On করুন।", "Name: www.mylab.com", "Address: 192.168.1.5", "Add-এ ক্লিক করুন।"], why: "এই লাইনটি একটি A record। এর মানে: এই নামের IPv4 ঠিকানা এটি।" },
        { t: "নামটি পরীক্ষা করুন", do: ["PC1-এ Command Prompt খুলুন।", "কমান্ডটি লিখে অপেক্ষা করুন। এক মিনিট লাগতে পারে।"], why: "Could not find host। তালিকা তৈরি, কিন্তু PC1 জানে না কাকে জিজ্ঞেস করবে। ছবিতে পুরো পরীক্ষাটি আছে, এখন শুধু বাক্সের অংশটি দেখুন।" },
        { t: "DHCP দিয়ে PC-কে জানান", do: ["Server-এ Services, DHCP খুলুন।", "তালিকায় serverPool-এ ক্লিক করুন।", "DNS Server: 192.168.1.5 লিখে Save চাপুন।", "net2 pool-এর জন্যও একই কাজ করুন।"], why: "এখন প্রতিটি PC নিজের ঠিকানার সঙ্গে DNS server-এর ঠিকানাও পাবে।" },
        { t: "নতুন সেটিং নিন", do: ["PC1-এ কমান্ডটি লিখুন।", "PC0-তেও একই কাজ করুন।"], why: "PC আবার DHCP server-কে জিজ্ঞেস করে। শেষ লাইনটি নতুন: DNS Server 192.168.1.5।" },
        { t: "নামটিকে আবার ping করুন", do: ["আগের কমান্ডটিই আবার লিখুন।"], why: "এবার চলে। প্রথম লাইনটি দেখুন: PC নিজেই নামটিকে 192.168.1.5-এ বদলে নিয়েছে।" },
        { t: "নিজের পেজ লিখুন", do: ["Server-এ Services, HTTP খুলুন।", "index.html-এর পাশে edit-এ ক্লিক করুন।", "পুরোনো লেখা মুছে নিচের লাইনটি লিখুন।", "Save, তারপর Yes চাপুন।"], why: "এটি HTML, ওয়েব পেজের ভাষা। h1 আর /h1-এর মাঝের অংশটি বড় শিরোনাম হয়।" },
        { t: "নাম দিয়ে পেজ খুলুন", do: ["PC1-এ Web Browser খুলুন।", "নামটি লিখে Go চাপুন।"], why: "আপনার নিজের পেজ আসল নামে খোলে। প্রতিটি ওয়েবসাইট এভাবেই চলে।" },
        { t: "শুধু DNS আর HTTP দেখান", do: ["Simulation-এ, তারপর Show All/None-এ ক্লিক করুন।", "Edit Filters-এ ক্লিক করে DNS বাছুন।", "Misc ট্যাব খুলে HTTP বাছুন।"], why: "আমরা নামের প্রশ্ন আর পেজের প্রশ্ন, দুটিই দেখতে চাই।" },
        { t: "আরেকবার Go চাপুন", do: ["PC1-এর browser-এ Go চাপুন।", "উইন্ডো ছোট করে PC1 দেখুন।"], why: "প্রথম খামটি ওয়েব পেজের জন্য নয়। এটি DNS-এর প্রশ্ন।", say: ["www.mylab.com কী?", "Gateway-তে দিন, দয়া করে।", "Server ওই দিকে।", "Server, আপনার জন্য একটি প্রশ্ন।"] },
        { t: "প্রশ্ন server-এ পৌঁছায়", do: ["পরের ধাপের বোতামে চারবার ক্লিক করুন।", "Server-এর খামে ক্লিক করুন।"], why: "প্রশ্নটি অন্য যেকোনো বার্তার মতোই router পার হয়েছে।" },
        { t: "উত্তরটি পড়ুন", do: ["Outbound PDU Details ট্যাব খুলুন।", "নিচে DNS Answer পর্যন্ত যান।"], why: "উত্তর বলে: www.mylab.com-এর IP হলো 192.168.1.5। এখন PC1 নম্বরটি জানে, আর এখনই সে HTTP দিয়ে পেজটি চায়।", say: ["এটি 192.168.1.5।", "এটি নেটওয়ার্ক 2-এ যাবে।", "এই যে উত্তর আসছে।", "এখন আপনি নম্বরটি জানেন।"] }
      ],
      fix: [["নম্বর চলে, নাম চলে না", "দেখুন DNS On আছে কি না, নামের বানান ঠিক কি না, আর PC-র ipconfig /all-এ DNS server দেখা যায় কি না।"], ["PC-তে এখনও DNS Server 0.0.0.0", "ipconfig /renew লিখুন। আবার জিজ্ঞেস না করা পর্যন্ত PC পুরোনো সেটিং রাখে।"], ["Browser পুরোনো পেজ দেখায়", "আপনি Save চাপেননি, বা No বেছেছেন। পেজটি আবার edit করে Yes বাছুন।"]],
      quiz: ["এই server-কেই দ্বিতীয় নাম shop.mylab.com দিন। কী যোগ করবেন?", "DNS-এ আরেকটি A record: Name shop.mylab.com, Address 192.168.1.5। দুটি নাম একই ঠিকানায় যেতে পারে।"],
      test: [
        { q: "DNS কী করে?", o: ["পেজ দ্রুত করে", "নামকে IP ঠিকানায় বদলায়", "IP ঠিকানা বিলি করে"], w: "DNS হলো নেটওয়ার্কের contact list। ঠিকানা বিলি করা DHCP-র কাজ।" },
        { q: "A record কী?", o: ["একটি নাম আর তার IPv4 ঠিকানা", "একটি ওয়েব পেজ", "ব্যবহারকারীর তালিকা"], w: "এটি DNS তালিকার একটি লাইন।" },
        { q: "নম্বরে পেজ খোলে, নামে খোলে না। আগে কোথায় দেখবেন?", o: ["কেবলে", "ওয়েব পেজে", "DNS সেটিং-এ"], w: "নম্বর চললে নেটওয়ার্ক আর web server ঠিক আছে।" },
        { q: "www.mylab.com খুললে সবার আগে কী হয়?", o: ["DNS-এর প্রশ্ন", "HTTP-র প্রশ্ন", "কিছুই না"], w: "পেজ চাওয়ার আগে browser-এর নম্বরটি লাগে।" },
        { q: "ipconfig /renew কী করে?", o: ["পেজ মুছে দেয়", "Server আবার চালু করে", "DHCP থেকে সেটিং আবার নেয়"], w: "Pool বদলানোর পরে PC-কে আবার জিজ্ঞেস করতে হয়।" }
      ],
      ask: [
        ["Browser-এ ওয়েবসাইটের নাম লিখলে কী হয়?", "PC DNS server-এর কাছে নামটির IP ঠিকানা জানতে চায়। তারপর browser সেই ঠিকানায় TCP পোর্ট 80 বা 443-এ যুক্ত হয়ে পেজটি চায়।"],
        ["DNS কোন পোর্ট ব্যবহার করে?", "সাধারণ প্রশ্নের জন্য UDP 53, আর বড় উত্তর বা server-দের মধ্যে তালিকা কপি করার জন্য TCP 53।"],
        ["HTTP আর HTTPS কোন পোর্ট ব্যবহার করে?", "HTTP চলে TCP 80-তে। HTTPS চলে TCP 443-এ আর বার্তা encrypt করে।"],
        ["A record আর CNAME record-এর পার্থক্য কী?", "A record নামকে IPv4 ঠিকানার সঙ্গে জোড়ে। CNAME একটি নামকে আরেকটি নামের সঙ্গে জোড়ে।"],
        ["একজন বলছেন internet বন্ধ, কিন্তু ping 8.8.8.8 চলছে। কী দেখবেন?", "DNS। সংযোগ চলছে, শুধু নামগুলো ঠিকানায় বদলাচ্ছে না। আমি DNS server-এর সেটিং দেখব আর nslookup দিয়ে পরীক্ষা করব।"]
      ]
    }
  };
}
