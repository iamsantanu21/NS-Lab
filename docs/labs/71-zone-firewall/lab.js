{
  const F = ["Laptop0", "Server1", "Switch1", "Router0", "Switch0", "PC0", "Server0", "link", "Laptop0.ip", "Server1.ip", "Router0.ip", "PC0.ip", "Server0.ip"];
  const C = (a, b) => [418, 2 * a - 10, 654, 2 * (b - a) + 20], P = (a, b) => [420, 2 * a - 10, 634, 2 * (b - a) + 20];
  const W = (p, k, t, r, q) => p.slice(1).map((n, i) => [p[i], n, k, t[i], r, q]), OUT = ["PC0", "Switch0", "Router0", "Switch1", "Server1"], BACK = [...OUT].reverse(), IN = ["Laptop0", "Switch1", "Router0", "Switch0", "Server0"];
  window.LAB = {
    title: "Zone-based policy firewall",
    goal: "Put the ports of the router into zones, and write one rule for each direction.",
    example: "In an airport there is a public hall and a safe area. Between them is one door with a check. No check, no way through.",
    need: "The network of Lab 70",
    file: "71-zone-firewall.pkt", audio: true, z: .74,
    nodes: { Laptop0: { x: 75, y: 108, kind: "laptop", ip: "203.0.113.66" }, Server1: { x: 75, y: 186, kind: "server", ip: "203.0.113.10" }, Switch1: { x: 215, y: 147, kind: "switch" }, Router0: { x: 350, y: 147, kind: "router", ip: "OUTSIDE | INSIDE" }, Switch0: { x: 485, y: 147, kind: "switch" }, PC0: { x: 625, y: 108, ip: "192.168.1.10" }, Server0: { x: 625, y: 186, kind: "server", ip: "192.168.1.100" } },
    links: [["Laptop0", "Switch1"], ["Server1", "Switch1"], ["Switch1", "Router0"], ["Router0", "Switch0"], ["PC0", "Switch0"], ["Server0", "Switch0"]],
    idea: [
      { t: "Why do we need this?", say: "In the last lab we put a list on one port and the notebook on another one. With two ports this is easy. But a company has ten ports: offices, guests, servers, internet. If you forget the list on one of them, it stands wide open, and nobody notices.", w: ["2 ports: easy", "10 ports: many lists", "One forgotten: open"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 5 }, { k: "row", x: 110, y: 200, t: 1, at: 7 }, { k: "row", x: 110, y: 290, t: 2, no: true, at: 13 }] },
      { t: "The airport", say: "Think of an airport. There is the public hall, and there is the safe area with the planes. You can walk freely inside each area. But between them is only one door with a check. If no check stands there, the door simply stays closed.", w: ["Public hall", "Safe area", "Check"],
        draw: [{ k: "house", x: 130, y: 210, t: 0, at: 2 }, { k: "house", x: 510, y: 210, t: 1, at: 5 }, { k: "part", x: 320, y: 220, w: 120, h: 70, t: 2, key: true, at: 11 }] },
      { t: "Zones", say: "The zone-based firewall works in the same way. You put every port into a zone, for example INSIDE and OUTSIDE. Inside one zone everybody may talk. Between two zones nothing passes, until you allow it. So a forgotten rule is no hole any more, but a closed door.", w: ["Same zone: talk", "Two zones: nothing", "Forgotten rule: closed"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 7 }, { k: "row", x: 110, y: 200, t: 1, no: true, at: 10 }, { k: "row", x: 110, y: 290, t: 2, at: 14 }] },
      { t: "Three building blocks", say: "The rule has three parts. The class map says which messages we mean. The policy map says what happens to them: inspect, that is allow and remember, or drop. The zone pair says for which direction it is valid: from INSIDE to OUTSIDE.", w: ["class-map: which?", "policy-map: do what?", "zone-pair: which way?"],
        draw: [{ k: "row", x: 110, y: 110, t: 0, at: 2.5 }, { k: "row", x: 110, y: 200, t: 1, at: 6 }, { k: "row", x: 110, y: 290, t: 2, at: 13 }] },
      { t: "Our plan", say: "We make two zones and see that at once everything is closed. Then we write one rule from the inside to the outside. After that PC0 can go out again, and the stranger still cannot come in, although we never wrote a rule against them.", w: ["Two zones", "All closed", "One rule outwards", "The stranger stays out"],
        draw: [{ k: "row", y: 85, t: 0, at: .4 }, { k: "row", y: 162, t: 1, no: true, at: 3 }, { k: "row", y: 239, t: 2, at: 5.5 }, { k: "row", y: 316, t: 3, at: 11 }] }
    ],
    steps: [
      { t: "The network of Lab 70", img: "01-network", hi: [50, 160, 290, 400], show: F, do: ["Take the network of Lab 70 without its firewall and save it under a new name."], why: "Below is our company with the port Fa0/0, above the internet with the port Fa0/1. Everything is open now." },
      { t: "Make two zones", img: "02-zones", hi: C(116, 186), show: F, do: ["Router0, CLI. Make the zones and put the ports in."], cmd: "enable\nconf t\nzone security INSIDE\nexit\nzone security OUTSIDE\nexit\nint fa0/0\nzone-member security INSIDE\nint fa0/1\nzone-member security OUTSIDE\nend\nshow zone security", why: "Below you see three zones. The zone self is made by the router. It means the router itself." },
      { t: "At once it is silent", img: "03-silent", hi: P(111, 132), show: F, do: ["PC0, Command Prompt."], cmd: "ping 203.0.113.10", why: "No answer. We did not forbid anything, we only made two zones. No rule means closed.",
        flow: W(OUT.slice(0, 3), "ICMP", ["Are you there?", "To another zone. Is there a rule? No."], "req", ["PC0", "Server1"]) },
      { t: "Write the rule", img: "04-rules", hi: C(165, 270), show: F, do: ["Type the three parts one after another."], cmd: "conf t\nclass-map type inspect match-any ALLOWED\nmatch protocol icmp\nmatch protocol http\nmatch protocol tcp\nmatch protocol udp\nexit\npolicy-map type inspect IN-TO-OUT\nclass type inspect ALLOWED\ninspect\nexit\nexit\nzone-pair security PAIR1 source INSIDE destination OUTSIDE\nservice-policy type inspect IN-TO-OUT\nend\nwrite", why: "Match-any means: one of the four is enough. Inspect means: let it out, write it down, and let the answer in. The zone pair joins both zones, only in this one direction." },
      { t: "PC0 goes out", img: "05-works", hi: P(195, 209), show: F, do: ["Send the ping again."], cmd: "ping 203.0.113.10", why: "Above the time without a rule, below the replies. The first one was lost while the MAC address was searched.",
        flow: [...W(OUT, "ICMP", ["Are you there?", "From INSIDE to OUTSIDE.", "Rule found. I write it down.", "A question for you."], "req", ["PC0", "Server1"]), ...W(BACK, "ICMP", ["Yes, I am here!", "Here is the answer.", "I know this talk. Come in.", "Your answer."], "rep", ["Server1", "PC0"])] },
      { t: "The website too", img: "06-web", hi: [416, 110, 660, 210], show: F, do: ["PC0, Web Browser."], cmd: "http://203.0.113.10", why: "HTTP is also in the list ALLOWED." },
      { t: "The stranger does not come in", img: "07-stopped", hi: P(111, 132), show: F, do: ["Laptop0, Command Prompt."], cmd: "ping 192.168.1.100", why: "Four times silence. We never wrote anything against the laptop. There is simply no zone pair from OUTSIDE to INSIDE.",
        flow: W(IN.slice(0, 3), "ICMP", ["Is a server there?", "From OUTSIDE to INSIDE. No pair, no way."], "req", ["Laptop0", "Server0"]) },
      { t: "What the firewall is doing", img: "08-sessions", hi: C(240, 275), show: F, do: ["Start a long ping on PC0, and look at the router at once.", "Save the file."], cmd: "ping -n 25 203.0.113.10\nshow policy-map type inspect zone-pair sessions", why: "At the top the counters for every kind of message, below the open talk from 192.168.1.10 to 203.0.113.10. The last lines are important too: class-default, Drop. Everything that is not in the list falls away." }
    ],
    fix: [["After the zones nothing works any more", "This is normal. Write the class map, the policy map and the zone pair."], ["The zone pair is there, but the ping fails", "Perhaps the word inspect is missing under the class, or the source and destination are the wrong way round."], ["One port talks to nobody any more", "A port without a zone cannot talk to a port with a zone. Put it into a zone too."], ["The router does not know zone security", "You need a router with the security features. In Packet Tracer the 2811 knows it at once, a 2911 needs the licence securityk9."]],
    quiz: ["The guests get their own port and the zone GUESTS. They may go to the internet, but not to the company. What do you have to write?", "One zone pair from GUESTS to OUTSIDE with a policy that inspects. For the company you write nothing. Without a zone pair from GUESTS to INSIDE nothing passes."],
    test: [
      { q: "What passes between two zones without a rule?", o: ["Everything", "Nothing", "Only ping"], a: 1, w: "Closed is the normal state." },
      { q: "What does the class map say?", o: ["Which messages are meant", "Which direction", "Which password"], a: 0, w: "Here: icmp, http, tcp and udp." },
      { q: "What does inspect do?", o: ["Only look", "Let out, remember, let the answer in", "Delete the message"], a: 1, w: "It is the stateful action." },
      { q: "What is the zone self?", o: ["The router itself", "The PC", "A free zone"], a: 0, w: "Messages to and from the router belong to it." },
      { q: "Why does the laptop not get in?", o: ["We blocked its address", "There is no zone pair from OUTSIDE to INSIDE", "Its cable is broken"], a: 1, w: "No pair, no way." }
    ],
    ask: [
      ["What are the three actions in a policy map of type inspect?", "Inspect allows and tracks the session. Pass allows only one direction without tracking. Drop throws the packet away, and it can also be logged."],
      ["What is the advantage over CBAC?", "Rules belong to zones and not to single ports. New ports only need a zone, everything between zones is closed by default, and each direction has its own policy."],
      ["What happens with traffic to the router itself?", "It belongs to the zone self. By default it is allowed. To limit it, you write zone pairs with self as the source or the destination."],
      ["Can an interface be in two zones?", "No, only in one. But one zone may have many interfaces, and they may talk to each other freely."],
      ["What is the difference between match-any and match-all?", "With match-any one of the lines must fit. With match-all every line must fit, for example a protocol and an access list together."],
      ["What does class class-default do?", "It catches everything that did not fit into a class before. Its default action here is drop."]
    ],
    hi: {
      title: "Zone-based policy firewall", goal: "Router के पोर्ट को zone में रखें, और हर दिशा के लिए एक नियम लिखें।",
      example: "हवाई अड्डे पर सबके लिए एक हॉल है और एक सुरक्षित जगह। बीच में जाँच वाला एक ही दरवाज़ा है। जाँच नहीं, तो रास्ता नहीं।", need: "Lab 70 का नेटवर्क",
      idea: [
        { t: "इसकी ज़रूरत क्यों है?", say: "पिछले lab में हमने एक पोर्ट पर सूची लगाई और दूसरे पर कॉपी। दो पोर्ट हों, तो यह आसान है। पर कंपनी में दस पोर्ट होते हैं: ऑफ़िस, मेहमान, server, internet। एक पर भी सूची भूल गए, तो वह पूरा खुला रहता है, और किसी को पता नहीं चलता।", w: ["2 पोर्ट: आसान", "10 पोर्ट: बहुत सूचियाँ", "एक भूले: खुला"] },
        { t: "हवाई अड्डा", say: "एक हवाई अड्डा सोचिए। एक तरफ़ सबके लिए हॉल है, दूसरी तरफ़ जहाज़ों वाली सुरक्षित जगह। हर जगह के अंदर आप आराम से घूम सकते हैं। पर बीच में जाँच वाला सिर्फ़ एक दरवाज़ा है। वहाँ जाँच करने वाला न हो, तो दरवाज़ा बस बंद रहता है।", w: ["सबका हॉल", "सुरक्षित जगह", "जाँच"] },
        { t: "Zone", say: "Zone-based firewall भी ऐसे ही चलता है। हर पोर्ट को आप एक zone में रखते हैं, जैसे INSIDE और OUTSIDE। एक zone के अंदर सब बात कर सकते हैं। दो zone के बीच कुछ नहीं जाता, जब तक आप इजाज़त न दें। यानी भूला हुआ नियम अब छेद नहीं, बंद दरवाज़ा है।", w: ["एक zone: बात करें", "दो zone: कुछ नहीं", "नियम भूले: बंद"] },
        { t: "तीन हिस्से", say: "नियम के तीन हिस्से हैं। Class map बताता है कि कौन-से संदेश। Policy map बताता है कि उनका क्या करना है: inspect, यानी जाने दो और याद रखो, या drop। Zone pair बताता है कि किस दिशा में: INSIDE से OUTSIDE।", w: ["class-map: कौन-से?", "policy-map: क्या करना है?", "zone-pair: किधर?"] },
        { t: "हमारी योजना", say: "हम दो zone बनाते हैं और देखते हैं कि तुरंत सब बंद हो जाता है। फिर अंदर से बाहर का एक नियम लिखते हैं। उसके बाद PC0 फिर बाहर जा सकता है, और अजनबी अब भी अंदर नहीं आ सकता, जबकि हमने उसके ख़िलाफ़ कोई नियम लिखा ही नहीं।", w: ["दो zone", "सब बंद", "बाहर का एक नियम", "अजनबी बाहर रहता है"] }
      ],
      steps: [
        { t: "Lab 70 का नेटवर्क", do: ["Lab 70 का नेटवर्क बिना firewall के लें और नए नाम से सेव करें।"], why: "नीचे Fa0/0 पोर्ट वाली हमारी कंपनी है, ऊपर Fa0/1 पोर्ट वाला internet। अभी सब खुला है।" },
        { t: "दो zone बनाएँ", do: ["Router0, CLI। Zone बनाएँ और पोर्ट उनमें रखें।"], why: "नीचे तीन zone दिखते हैं। Self नाम का zone router ख़ुद बनाता है। उसका मतलब है router ख़ुद।" },
        { t: "तुरंत सब चुप", do: ["PC0, Command Prompt।"], why: "जवाब नहीं आता। हमने कुछ मना नहीं किया, सिर्फ़ दो zone बनाए। नियम नहीं, तो बंद।", say: ["क्या आप वहाँ हैं?", "दूसरे zone में। कोई नियम है? नहीं।"] },
        { t: "नियम लिखें", do: ["तीनों हिस्से एक के बाद एक लिखें।"], why: "Match-any का मतलब है: चार में से एक भी काफ़ी है। Inspect का मतलब है: बाहर जाने दो, लिख लो, और जवाब अंदर आने दो। Zone pair दोनों zone को जोड़ता है, सिर्फ़ इसी एक दिशा में।" },
        { t: "PC0 बाहर जाता है", do: ["Ping फिर भेजें।"], why: "ऊपर बिना नियम वाला समय, नीचे जवाब। पहला MAC पता ढूँढते समय खो गया।", say: ["क्या आप वहाँ हैं?", "INSIDE से OUTSIDE।", "नियम मिला। मैं लिख लेता हूँ।", "आपके लिए एक सवाल।", "हाँ, मैं यहाँ हूँ!", "यह रहा जवाब।", "यह बातचीत मुझे पता है। आओ।", "आपका जवाब।"] },
        { t: "Website भी", do: ["PC0, Web Browser।"], why: "HTTP भी ALLOWED सूची में है।" },
        { t: "अजनबी अंदर नहीं आता", do: ["Laptop0, Command Prompt।"], why: "चारों बार चुप्पी। Laptop के ख़िलाफ़ हमने कुछ नहीं लिखा। बस OUTSIDE से INSIDE का कोई zone pair है ही नहीं।", say: ["क्या वहाँ कोई server है?", "OUTSIDE से INSIDE। जोड़ी नहीं, तो रास्ता नहीं।"] },
        { t: "Firewall क्या कर रहा है", do: ["PC0 पर लंबा ping शुरू करें, और तुरंत router देखें।", "फ़ाइल सेव करें।"], why: "ऊपर हर तरह के संदेश की गिनती, नीचे 192.168.1.10 से 203.0.113.10 की खुली बातचीत। आख़िरी पंक्तियाँ भी ज़रूरी हैं: class-default, Drop। जो सूची में नहीं है, वह गिर जाता है।" }
      ],
      fix: [["Zone बनाने के बाद कुछ नहीं चलता", "यह सामान्य है। Class map, policy map और zone pair लिखें।"], ["Zone pair है, पर ping नहीं चलता", "शायद class के नीचे inspect शब्द नहीं है, या source और destination उलटे हैं।"], ["एक पोर्ट अब किसी से बात नहीं करता", "बिना zone वाला पोर्ट, zone वाले पोर्ट से बात नहीं कर सकता। उसे भी किसी zone में रखें।"], ["Router zone security नहीं जानता", "Security वाला router चाहिए। Packet Tracer में 2811 इसे तुरंत जानता है, 2911 को securityk9 licence चाहिए।"]],
      quiz: ["मेहमानों को अपना पोर्ट और GUESTS zone मिलता है। वे internet जा सकते हैं, पर कंपनी में नहीं। आपको क्या लिखना है?", "GUESTS से OUTSIDE का एक zone pair, inspect वाली policy के साथ। कंपनी के लिए कुछ नहीं लिखना। GUESTS से INSIDE का zone pair न हो, तो कुछ नहीं जाता।"],
      test: [
        { q: "बिना नियम के दो zone के बीच क्या जाता है?", o: ["सब कुछ", "कुछ नहीं", "सिर्फ़ ping"], w: "बंद होना ही सामान्य हालत है।" },
        { q: "Class map क्या बताता है?", o: ["कौन-से संदेश", "कौन-सी दिशा", "कौन-सा पासवर्ड"], w: "यहाँ: icmp, http, tcp और udp।" },
        { q: "Inspect क्या करता है?", o: ["सिर्फ़ देखता है", "बाहर जाने देता है, याद रखता है, जवाब आने देता है", "संदेश मिटाता है"], w: "यह stateful वाला काम है।" },
        { q: "Self zone क्या है?", o: ["Router ख़ुद", "PC", "एक ख़ाली zone"], w: "Router को और router से जाने वाले संदेश इसके हैं।" },
        { q: "Laptop अंदर क्यों नहीं आता?", o: ["हमने उसका पता रोका", "OUTSIDE से INSIDE का zone pair नहीं है", "उसकी केबल टूटी है"], w: "जोड़ी नहीं, तो रास्ता नहीं।" }
      ],
      ask: [
        ["Inspect प्रकार की policy map में तीन काम कौन-से हैं?", "Inspect इजाज़त देता है और session याद रखता है। Pass सिर्फ़ एक दिशा में, बिना याद रखे, जाने देता है। Drop packet फेंक देता है, और उसे log भी कर सकता है।"],
        ["CBAC से यह बेहतर क्यों है?", "नियम एक-एक पोर्ट के नहीं, zone के होते हैं। नए पोर्ट को सिर्फ़ zone चाहिए, zone के बीच सब पहले से बंद है, और हर दिशा की अपनी policy है।"],
        ["Router को ख़ुद भेजे गए संदेशों का क्या होता है?", "वे self zone के हैं। पहले से उनकी इजाज़त है। रोकना हो, तो self को source या destination रखकर zone pair लिखते हैं।"],
        ["क्या एक interface दो zone में हो सकता है?", "नहीं, सिर्फ़ एक में। पर एक zone में कई interface हो सकते हैं, और वे आपस में आज़ादी से बात करते हैं।"],
        ["match-any और match-all में क्या फ़र्क़ है?", "match-any में एक पंक्ति का मिलना काफ़ी है। match-all में हर पंक्ति मिलनी चाहिए, जैसे protocol और access list दोनों साथ।"],
        ["class class-default क्या करता है?", "वह सब पकड़ता है जो पहले किसी class में नहीं आया। यहाँ उसका काम है drop।"]
      ]
    },
    bn: {
      title: "Zone-based policy firewall", goal: "Router-এর পোর্টগুলি zone-এ রাখুন, আর প্রতিটি দিকের জন্য একটি নিয়ম লিখুন।",
      example: "বিমানবন্দরে সবার জন্য একটি হল আছে আর একটি নিরাপদ জায়গা। মাঝে যাচাই সহ একটিই দরজা। যাচাই নেই তো পথও নেই।", need: "Lab 70-এর নেটওয়ার্ক",
      idea: [
        { t: "এটি কেন দরকার?", say: "আগের lab-এ আমরা একটি পোর্টে তালিকা আর অন্যটিতে খাতা রেখেছিলাম। দুটি পোর্টে এটি সহজ। কিন্তু কোম্পানিতে দশটি পোর্ট থাকে: অফিস, অতিথি, server, internet। একটিতেও তালিকা ভুলে গেলে সেটি পুরো খোলা, আর কেউ টের পায় না।", w: ["2টি পোর্ট: সহজ", "10টি পোর্ট: অনেক তালিকা", "একটি ভুললে: খোলা"] },
        { t: "বিমানবন্দর", say: "একটি বিমানবন্দরের কথা ভাবুন। এক দিকে সবার হল, অন্য দিকে বিমানের নিরাপদ জায়গা। প্রতিটি জায়গার ভেতরে আপনি ইচ্ছেমতো হাঁটতে পারেন। কিন্তু মাঝে যাচাই সহ মাত্র একটি দরজা। সেখানে যাচাই করার কেউ না থাকলে দরজা বন্ধই থাকে।", w: ["সবার হল", "নিরাপদ জায়গা", "যাচাই"] },
        { t: "Zone", say: "Zone-based firewall-ও এভাবেই চলে। প্রতিটি পোর্ট আপনি একটি zone-এ রাখেন, যেমন INSIDE আর OUTSIDE। এক zone-এর ভেতরে সবাই কথা বলতে পারে। দুটি zone-এর মাঝে কিছুই যায় না, যতক্ষণ না আপনি অনুমতি দেন। তাই ভুলে যাওয়া নিয়ম আর ফাঁক নয়, বন্ধ দরজা।", w: ["এক zone: কথা চলে", "দুটি zone: কিছুই না", "নিয়ম ভুললে: বন্ধ"] },
        { t: "তিনটি অংশ", say: "নিয়মের তিনটি অংশ। Class map বলে কোন বার্তা। Policy map বলে সেগুলি নিয়ে কী হবে: inspect, মানে যেতে দাও আর মনে রাখো, বা drop। Zone pair বলে কোন দিকে: INSIDE থেকে OUTSIDE।", w: ["class-map: কোনটি?", "policy-map: কী করবে?", "zone-pair: কোন দিকে?"] },
        { t: "আমাদের পরিকল্পনা", say: "আমরা দুটি zone বানাই আর দেখি সঙ্গে সঙ্গে সব বন্ধ। তারপর ভেতর থেকে বাইরের একটি নিয়ম লিখি। এরপর PC0 আবার বাইরে যেতে পারে, আর অচেনা লোক এখনও ঢুকতে পারে না, যদিও তার বিরুদ্ধে আমরা কোনো নিয়মই লিখিনি।", w: ["দুটি zone", "সব বন্ধ", "বাইরের একটি নিয়ম", "অচেনা লোক বাইরে"] }
      ],
      steps: [
        { t: "Lab 70-এর নেটওয়ার্ক", do: ["Lab 70-এর নেটওয়ার্ক firewall ছাড়া নিয়ে নতুন নামে সেভ করুন।"], why: "নিচে Fa0/0 পোর্ট সহ আমাদের কোম্পানি, উপরে Fa0/1 পোর্ট সহ internet। এখন সব খোলা।" },
        { t: "দুটি zone বানান", do: ["Router0, CLI। Zone বানিয়ে পোর্টগুলি তাতে রাখুন।"], why: "নিচে তিনটি zone দেখা যায়। Self নামের zone router নিজেই বানায়। এর মানে router নিজে।" },
        { t: "সঙ্গে সঙ্গে চুপ", do: ["PC0, Command Prompt।"], why: "উত্তর নেই। আমরা কিছুই মানা করিনি, শুধু দুটি zone বানিয়েছি। নিয়ম নেই মানে বন্ধ।", say: ["আপনি কি আছেন?", "অন্য zone-এ। নিয়ম আছে? নেই।"] },
        { t: "নিয়ম লিখুন", do: ["তিনটি অংশ একে একে লিখুন।"], why: "Match-any মানে: চারটির একটি মিললেই হলো। Inspect মানে: বাইরে যেতে দাও, লিখে রাখো, আর উত্তর ভেতরে আসতে দাও। Zone pair দুটি zone-কে জোড়ে, শুধু এই এক দিকে।" },
        { t: "PC0 বাইরে যায়", do: ["Ping আবার পাঠান।"], why: "উপরে নিয়ম ছাড়া সময়, নিচে উত্তর। প্রথমটি MAC ঠিকানা খোঁজার সময় হারিয়েছে।", say: ["আপনি কি আছেন?", "INSIDE থেকে OUTSIDE।", "নিয়ম পেলাম। আমি লিখে রাখি।", "আপনার জন্য একটি প্রশ্ন।", "হ্যাঁ, আমি আছি!", "এই নিন উত্তর।", "এই কথাবার্তা আমি চিনি। এসো।", "আপনার উত্তর।"] },
        { t: "Website-ও", do: ["PC0, Web Browser।"], why: "HTTP-ও ALLOWED তালিকায় আছে।" },
        { t: "অচেনা লোক ঢোকে না", do: ["Laptop0, Command Prompt।"], why: "চারবারই চুপ। Laptop-এর বিরুদ্ধে আমরা কিছুই লিখিনি। OUTSIDE থেকে INSIDE-এর কোনো zone pair-ই নেই।", say: ["ওখানে কি কোনো server আছে?", "OUTSIDE থেকে INSIDE। জোড়া নেই, পথও নেই।"] },
        { t: "Firewall কী করছে", do: ["PC0-তে একটি লম্বা ping শুরু করে সঙ্গে সঙ্গে router দেখুন।", "ফাইল সেভ করুন।"], why: "উপরে প্রতিটি ধরনের বার্তার গণনা, নিচে 192.168.1.10 থেকে 203.0.113.10-এর খোলা কথাবার্তা। শেষ লাইনগুলিও জরুরি: class-default, Drop। যা তালিকায় নেই, তা ফেলে দেওয়া হয়।" }
      ],
      fix: [["Zone বানানোর পরে কিছুই চলে না", "এটি স্বাভাবিক। Class map, policy map আর zone pair লিখুন।"], ["Zone pair আছে, কিন্তু ping চলে না", "হয়তো class-এর নিচে inspect শব্দটি নেই, বা source আর destination উল্টো।"], ["একটি পোর্ট আর কারও সঙ্গে কথা বলে না", "Zone ছাড়া পোর্ট zone সহ পোর্টের সঙ্গে কথা বলতে পারে না। একেও কোনো zone-এ রাখুন।"], ["Router zone security চেনে না", "Security সুবিধা সহ router দরকার। Packet Tracer-এ 2811 এটি এমনিই চেনে, 2911-এর securityk9 licence লাগে।"]],
      quiz: ["অতিথিরা নিজের পোর্ট আর GUESTS zone পান। তাঁরা internet-এ যেতে পারেন, কিন্তু কোম্পানিতে নয়। আপনাকে কী লিখতে হবে?", "GUESTS থেকে OUTSIDE-এর একটি zone pair, inspect করা policy সহ। কোম্পানির জন্য কিছুই লিখতে হয় না। GUESTS থেকে INSIDE-এর zone pair না থাকলে কিছুই যায় না।"],
      test: [
        { q: "নিয়ম ছাড়া দুটি zone-এর মাঝে কী যায়?", o: ["সবকিছু", "কিছুই না", "শুধু ping"], w: "বন্ধ থাকাই স্বাভাবিক অবস্থা।" },
        { q: "Class map কী বলে?", o: ["কোন বার্তা", "কোন দিক", "কোন পাসওয়ার্ড"], w: "এখানে: icmp, http, tcp আর udp।" },
        { q: "Inspect কী করে?", o: ["শুধু দেখে", "যেতে দেয়, মনে রাখে, উত্তর আসতে দেয়", "বার্তা মোছে"], w: "এটিই stateful কাজ।" },
        { q: "Self zone কী?", o: ["Router নিজে", "PC", "একটি খালি zone"], w: "Router-এর কাছে আসা আর router থেকে যাওয়া বার্তা এর।" },
        { q: "Laptop ঢোকে না কেন?", o: ["আমরা তার ঠিকানা আটকেছি", "OUTSIDE থেকে INSIDE-এর zone pair নেই", "তার কেবল ছেঁড়া"], w: "জোড়া নেই, পথও নেই।" }
      ],
      ask: [
        ["Inspect ধরনের policy map-এ তিনটি কাজ কী কী?", "Inspect অনুমতি দেয় আর session মনে রাখে। Pass শুধু এক দিকে, মনে না রেখে, যেতে দেয়। Drop packet ফেলে দেয়, আর তা log-ও করতে পারে।"],
        ["CBAC-এর চেয়ে সুবিধা কী?", "নিয়ম একেকটি পোর্টের নয়, zone-এর। নতুন পোর্টের শুধু একটি zone লাগে, zone-এর মাঝে সব আগে থেকেই বন্ধ, আর প্রতিটি দিকের নিজের policy আছে।"],
        ["Router-এর নিজের কাছে আসা বার্তার কী হয়?", "সেগুলি self zone-এর। আগে থেকেই অনুমতি আছে। সীমা দিতে হলে self-কে source বা destination রেখে zone pair লিখতে হয়।"],
        ["একটি interface কি দুটি zone-এ থাকতে পারে?", "না, শুধু একটিতে। কিন্তু একটি zone-এ অনেক interface থাকতে পারে, আর তারা নিজেদের মধ্যে অবাধে কথা বলে।"],
        ["match-any আর match-all-এর তফাত কী?", "match-any-তে একটি লাইন মিললেই হয়। match-all-এ সব লাইন মিলতে হবে, যেমন একটি protocol আর একটি access list একসঙ্গে।"],
        ["class class-default কী করে?", "আগের কোনো class-এ যা পড়েনি, তা সব ধরে। এখানে তার কাজ drop।"]
      ]
    }
  };
}
