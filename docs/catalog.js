// The full lab list. A lab opens once its number has a folder in READY.
const READY = { 1: "01-install", 2: "02-two-pcs", 3: "03-hub-switch", 4: "04-topologies", 5: "05-simple-lan", 6: "06-arp-mac", 7: "07-packet-analysis", 8: "08-router-switch-setup", 9: "09-telnet-ssh", 10: "10-two-networks", 11: "11-subnetting-vlsm", 12: "12-home-wireless", 13: "13-dhcp", 14: "14-dns-web", 15: "15-ftp", 16: "16-email", 17: "17-tftp", 18: "18-ntp-syslog", 19: "19-snmp", 20: "20-netflow", 21: "21-password-recovery", 22: "22-vlans", 23: "23-vtp-dtp", 24: "24-router-on-a-stick", 25: "25-layer3-switch", 26: "26-voice-vlan", 27: "27-stp" };
// Translated names of finished labs.
const NAMES = { 1: { hi: "Cisco Packet Tracer इंस्टॉल करना और चलाना", bn: "Cisco Packet Tracer ইনস্টল ও ব্যবহার করা" }, 2: { hi: "दो PC को सीधे जोड़ना", bn: "দুটি PC সরাসরি জোড়া" },
  3: { hi: "Hub और switch में फ़र्क़", bn: "Hub আর switch-এর পার্থক্য" },
  4: { hi: "नेटवर्क टोपोलॉजी", bn: "নেটওয়ার্ক টপোলজি" },
  5: { hi: "सरल LAN और ping जाँच", bn: "সহজ LAN ও ping পরীক্ষা" },
  6: { hi: "ARP और MAC address table", bn: "ARP ও MAC address table" },
  7: { hi: "Simulation मोड में packet की जाँच", bn: "Simulation মোডে packet বিশ্লেষণ" },
  8: { hi: "Router और switch की पहली सेटिंग", bn: "Router ও switch-এর প্রথম সেটিং" },
  9: { hi: "Telnet और SSH", bn: "Telnet ও SSH" },
  10: { hi: "दो नेटवर्क जोड़ना", bn: "দুটি নেটওয়ার্ক জোড়া" },
  11: { hi: "Subnetting और VLSM", bn: "Subnetting ও VLSM" },
  12: { hi: "घर का वायरलेस नेटवर्क", bn: "বাড়ির ওয়্যারলেস নেটওয়ার্ক" },
  13: { hi: "DHCP server और relay", bn: "DHCP server ও relay" },
  14: { hi: "DNS और web server", bn: "DNS ও web server" },
  15: { hi: "FTP server", bn: "FTP server" },
  16: { hi: "Email server", bn: "Email server" },
  17: { hi: "TFTP backup और IOS upgrade", bn: "TFTP backup ও IOS upgrade" },
  18: { hi: "NTP और Syslog", bn: "NTP ও Syslog" },
  19: { hi: "SNMP से निगरानी", bn: "SNMP দিয়ে নজরদারি" },
  20: { hi: "NetFlow विश्लेषण", bn: "NetFlow বিশ্লেষণ" }, 21: { hi: "Router का password वापस पाना", bn: "Router-এর password উদ্ধার" },
  22: { hi: "VLAN और trunk", bn: "VLAN আর trunk" }, 23: { hi: "VTP और DTP", bn: "VTP আর DTP" }, 24: { hi: "Router-on-a-stick: एक केबल से कई VLAN जोड़ना", bn: "Router-on-a-stick: এক কেবলে অনেক VLAN জোড়া" }, 25: { hi: "Layer 3 switch से routing", bn: "Layer 3 switch দিয়ে routing" }, 26: { hi: "Voice VLAN: फ़ोन के लिए अलग रास्ता", bn: "Voice VLAN: ফোনের জন্য আলাদা পথ" },
  27: { hi: "STP और Rapid PVST+: फ़ालतू रास्ता", bn: "STP আর Rapid PVST+: বাড়তি পথ" } };
const CATALOG = [
["Beginner", ["Install and use Cisco Packet Tracer","Two PCs connected directly","Hub vs switch","Network topologies","Simple LAN and ping test","ARP and MAC address table","Packet analysis in Simulation mode","Basic router and switch setup","Telnet and SSH","Connecting two networks","Subnetting and VLSM","Home wireless network"]],
["Network services", ["DHCP server and relay","DNS and web server","FTP server","Email server","TFTP backup and IOS upgrade","NTP and Syslog","SNMP monitoring","NetFlow analysis","Router password recovery"]],
["Switching", ["VLANs and trunking","VTP and DTP","Router-on-a-stick","Layer 3 switch routing","Voice VLAN","STP and Rapid PVST+","EtherChannel","CDP and LLDP","SPAN port mirroring"]],
["Routing", ["Static, default and floating routes","RIPv2","EIGRP","Single-area OSPF","Multi-area OSPF","Route summarisation","Route redistribution","Basic eBGP","HSRP","IPv6 addressing and static routing","RIPng, EIGRP for IPv6 and OSPFv3","Dual stack and IPv6 tunnelling"]],
["WAN", ["Static NAT, dynamic NAT and PAT","Port forwarding","PPP with PAP and CHAP","Frame Relay","PPPoE","DSL and cable internet","GRE tunnel","ISP simulation"]],
["Wireless and voice", ["WPA2 and guest Wi-Fi","WPA2-Enterprise with RADIUS","Wireless LAN Controller","Cellular network","VoIP with Call Manager Express","VoIP between two sites","QoS for voice"]],
["Cybersecurity", ["Router and switch hardening","Port security","Standard, extended and named ACLs","IPv6 ACLs","DHCP snooping","Dynamic ARP Inspection","VLAN hopping prevention","BPDU Guard and Root Guard","AAA with RADIUS and TACACS+","Role-based CLI access","Login brute-force protection","OSPF authentication","CBAC firewall","Zone-based policy firewall","ASA firewall with NAT","DMZ","Intrusion prevention (IPS)","Site-to-site IPsec VPN","GRE over IPsec","Remote access VPN","Packet sniffing: Telnet vs SSH","Network segmentation","Security audit: before and after"]],
["IoT and automation", ["Smart home","Smart garden","Smart parking","Smart street lighting","Fire and smoke alarm","RFID door access","Motion-detection security","Smart factory","MCU and SBC programming","TCP and UDP sockets","Network Controller and REST API"]],
["Full projects", ["Small office","School or university campus","Hospital","Bank with branches","Hotel","Airport","Shopping mall","Data centre","Company HQ and branches","ISP with customers","E-commerce company with DMZ","Government office","Smart city","High-availability enterprise network","IPv4 to IPv6 migration","Disaster recovery site","Secure enterprise network","Troubleshooting challenge"]]
];
