export interface PortInfo {
  port: number;
  service: string;
  description: string;
  group: PortGroup;
}

export type PortGroup = 'Web' | 'Database' | 'SSH/FTP' | 'Mail' | 'DNS' | 'File Sharing' | 'VPN/Proxy' | 'Monitoring' | 'Messaging' | 'Media' | 'Gaming' | 'IoT' | 'Other';

export type PortStatus = 'open' | 'closed' | 'filtered';

export interface ScanResult {
  port: number;
  status: PortStatus;
  service: string;
  description: string;
  group: PortGroup;
  latency?: number;
}

export interface ScanRecord {
  id: string;
  target: string;
  timestamp: number;
  results: ScanResult[];
  duration: number;
}

export const PORT_DATABASE: PortInfo[] = [
  // SSH/FTP
  { port: 20, service: 'FTP Data', description: 'File Transfer Protocol data transfer', group: 'SSH/FTP' },
  { port: 21, service: 'FTP', description: 'File Transfer Protocol control', group: 'SSH/FTP' },
  { port: 22, service: 'SSH', description: 'Secure Shell remote access', group: 'SSH/FTP' },
  { port: 23, service: 'Telnet', description: 'Unencrypted remote login (insecure)', group: 'SSH/FTP' },
  // Mail
  { port: 25, service: 'SMTP', description: 'Simple Mail Transfer Protocol', group: 'Mail' },
  { port: 110, service: 'POP3', description: 'Post Office Protocol v3', group: 'Mail' },
  { port: 143, service: 'IMAP', description: 'Internet Message Access Protocol', group: 'Mail' },
  { port: 465, service: 'SMTPS', description: 'SMTP over SSL', group: 'Mail' },
  { port: 587, service: 'SMTP Submission', description: 'Mail submission agent', group: 'Mail' },
  { port: 993, service: 'IMAPS', description: 'IMAP over SSL', group: 'Mail' },
  { port: 995, service: 'POP3S', description: 'POP3 over SSL', group: 'Mail' },
  // DNS
  { port: 53, service: 'DNS', description: 'Domain Name System', group: 'DNS' },
  { port: 5353, service: 'mDNS', description: 'Multicast DNS', group: 'DNS' },
  // Web
  { port: 80, service: 'HTTP', description: 'Hypertext Transfer Protocol', group: 'Web' },
  { port: 443, service: 'HTTPS', description: 'HTTP over TLS/SSL', group: 'Web' },
  { port: 8080, service: 'HTTP Proxy', description: 'HTTP alternate / proxy', group: 'Web' },
  { port: 8443, service: 'HTTPS Alt', description: 'HTTPS alternate', group: 'Web' },
  { port: 8888, service: 'HTTP Alt', description: 'HTTP alternate service', group: 'Web' },
  { port: 3000, service: 'Dev Server', description: 'Node.js / React dev server', group: 'Web' },
  { port: 3001, service: 'Dev Server Alt', description: 'Alternate dev server', group: 'Web' },
  { port: 4000, service: 'Dev Server', description: 'Phoenix / misc dev server', group: 'Web' },
  { port: 4200, service: 'Angular', description: 'Angular dev server', group: 'Web' },
  { port: 5000, service: 'Flask/Dev', description: 'Flask / development server', group: 'Web' },
  { port: 5173, service: 'Vite', description: 'Vite dev server', group: 'Web' },
  { port: 8000, service: 'HTTP Alt', description: 'Alternate HTTP / Django', group: 'Web' },
  { port: 8081, service: 'HTTP Alt', description: 'HTTP alternate', group: 'Web' },
  { port: 8180, service: 'HTTP Alt', description: 'HTTP alternate', group: 'Web' },
  { port: 9000, service: 'HTTP Alt', description: 'SonarQube / PHP-FPM', group: 'Web' },
  { port: 9090, service: 'Prometheus', description: 'Prometheus web UI', group: 'Web' },
  { port: 9443, service: 'HTTPS Alt', description: 'HTTPS alternate', group: 'Web' },
  // Database
  { port: 1433, service: 'MSSQL', description: 'Microsoft SQL Server', group: 'Database' },
  { port: 1434, service: 'MSSQL Browser', description: 'MS SQL Server Browser', group: 'Database' },
  { port: 1521, service: 'Oracle DB', description: 'Oracle Database listener', group: 'Database' },
  { port: 3306, service: 'MySQL', description: 'MySQL / MariaDB database', group: 'Database' },
  { port: 3307, service: 'MySQL Alt', description: 'MySQL alternate', group: 'Database' },
  { port: 5432, service: 'PostgreSQL', description: 'PostgreSQL database', group: 'Database' },
  { port: 5433, service: 'PostgreSQL Alt', description: 'PostgreSQL alternate', group: 'Database' },
  { port: 6379, service: 'Redis', description: 'Redis in-memory data store', group: 'Database' },
  { port: 6380, service: 'Redis SSL', description: 'Redis over SSL', group: 'Database' },
  { port: 9042, service: 'Cassandra', description: 'Apache Cassandra CQL', group: 'Database' },
  { port: 9200, service: 'Elasticsearch', description: 'Elasticsearch HTTP', group: 'Database' },
  { port: 9300, service: 'Elasticsearch', description: 'Elasticsearch transport', group: 'Database' },
  { port: 11211, service: 'Memcached', description: 'Memcached cache', group: 'Database' },
  { port: 27017, service: 'MongoDB', description: 'MongoDB database', group: 'Database' },
  { port: 27018, service: 'MongoDB', description: 'MongoDB shard server', group: 'Database' },
  { port: 28017, service: 'MongoDB Web', description: 'MongoDB web status', group: 'Database' },
  { port: 5984, service: 'CouchDB', description: 'Apache CouchDB', group: 'Database' },
  { port: 7474, service: 'Neo4j', description: 'Neo4j graph database', group: 'Database' },
  { port: 8529, service: 'ArangoDB', description: 'ArangoDB database', group: 'Database' },
  { port: 26257, service: 'CockroachDB', description: 'CockroachDB SQL', group: 'Database' },
  // File Sharing
  { port: 69, service: 'TFTP', description: 'Trivial File Transfer Protocol', group: 'File Sharing' },
  { port: 111, service: 'RPCbind', description: 'RPC port mapper', group: 'File Sharing' },
  { port: 135, service: 'MSRPC', description: 'Microsoft RPC', group: 'File Sharing' },
  { port: 137, service: 'NetBIOS NS', description: 'NetBIOS Name Service', group: 'File Sharing' },
  { port: 138, service: 'NetBIOS DGM', description: 'NetBIOS Datagram', group: 'File Sharing' },
  { port: 139, service: 'NetBIOS SSN', description: 'NetBIOS Session', group: 'File Sharing' },
  { port: 445, service: 'SMB', description: 'Server Message Block / CIFS', group: 'File Sharing' },
  { port: 548, service: 'AFP', description: 'Apple Filing Protocol', group: 'File Sharing' },
  { port: 873, service: 'rsync', description: 'Remote file sync', group: 'File Sharing' },
  { port: 2049, service: 'NFS', description: 'Network File System', group: 'File Sharing' },
  // VPN/Proxy
  { port: 500, service: 'IKE', description: 'Internet Key Exchange (VPN)', group: 'VPN/Proxy' },
  { port: 1080, service: 'SOCKS', description: 'SOCKS proxy', group: 'VPN/Proxy' },
  { port: 1194, service: 'OpenVPN', description: 'OpenVPN tunnel', group: 'VPN/Proxy' },
  { port: 1701, service: 'L2TP', description: 'Layer 2 Tunneling Protocol', group: 'VPN/Proxy' },
  { port: 1723, service: 'PPTP', description: 'Point-to-Point Tunneling', group: 'VPN/Proxy' },
  { port: 3128, service: 'Squid', description: 'Squid proxy cache', group: 'VPN/Proxy' },
  { port: 4500, service: 'IPsec NAT-T', description: 'IPsec NAT traversal', group: 'VPN/Proxy' },
  { port: 8118, service: 'Privoxy', description: 'Privoxy HTTP proxy', group: 'VPN/Proxy' },
  { port: 9050, service: 'Tor SOCKS', description: 'Tor SOCKS proxy', group: 'VPN/Proxy' },
  { port: 9150, service: 'Tor Browser', description: 'Tor Browser SOCKS', group: 'VPN/Proxy' },
  { port: 51820, service: 'WireGuard', description: 'WireGuard VPN', group: 'VPN/Proxy' },
  // Monitoring
  { port: 161, service: 'SNMP', description: 'Simple Network Management Protocol', group: 'Monitoring' },
  { port: 162, service: 'SNMP Trap', description: 'SNMP trap receiver', group: 'Monitoring' },
  { port: 199, service: 'SNMP Mux', description: 'SNMP multiplexer', group: 'Monitoring' },
  { port: 514, service: 'Syslog', description: 'System logging', group: 'Monitoring' },
  { port: 2003, service: 'Graphite', description: 'Graphite carbon', group: 'Monitoring' },
  { port: 3000, service: 'Grafana', description: 'Grafana dashboard', group: 'Monitoring' },
  { port: 5044, service: 'Logstash', description: 'Logstash Beats input', group: 'Monitoring' },
  { port: 5601, service: 'Kibana', description: 'Kibana dashboard', group: 'Monitoring' },
  { port: 8086, service: 'InfluxDB', description: 'InfluxDB HTTP API', group: 'Monitoring' },
  { port: 9100, service: 'Node Exporter', description: 'Prometheus node exporter', group: 'Monitoring' },
  { port: 10050, service: 'Zabbix Agent', description: 'Zabbix monitoring agent', group: 'Monitoring' },
  { port: 10051, service: 'Zabbix Server', description: 'Zabbix monitoring server', group: 'Monitoring' },
  // Messaging
  { port: 1883, service: 'MQTT', description: 'MQTT messaging', group: 'Messaging' },
  { port: 4222, service: 'NATS', description: 'NATS messaging', group: 'Messaging' },
  { port: 5222, service: 'XMPP Client', description: 'XMPP/Jabber client', group: 'Messaging' },
  { port: 5269, service: 'XMPP Server', description: 'XMPP server-to-server', group: 'Messaging' },
  { port: 5672, service: 'AMQP', description: 'RabbitMQ / AMQP', group: 'Messaging' },
  { port: 6660, service: 'IRC', description: 'Internet Relay Chat', group: 'Messaging' },
  { port: 6667, service: 'IRC', description: 'Internet Relay Chat', group: 'Messaging' },
  { port: 6697, service: 'IRC SSL', description: 'IRC over SSL', group: 'Messaging' },
  { port: 8883, service: 'MQTT SSL', description: 'MQTT over SSL', group: 'Messaging' },
  { port: 9092, service: 'Kafka', description: 'Apache Kafka broker', group: 'Messaging' },
  { port: 15672, service: 'RabbitMQ Mgmt', description: 'RabbitMQ management', group: 'Messaging' },
  { port: 61613, service: 'STOMP', description: 'STOMP messaging', group: 'Messaging' },
  { port: 61616, service: 'ActiveMQ', description: 'Apache ActiveMQ', group: 'Messaging' },
  // Media
  { port: 554, service: 'RTSP', description: 'Real Time Streaming Protocol', group: 'Media' },
  { port: 1935, service: 'RTMP', description: 'Real-Time Messaging Protocol', group: 'Media' },
  { port: 4070, service: 'Spotify', description: 'Spotify desktop', group: 'Media' },
  { port: 5004, service: 'RTP', description: 'Real-time Transport Protocol', group: 'Media' },
  { port: 5005, service: 'RTP', description: 'RTP alternate', group: 'Media' },
  { port: 8096, service: 'Jellyfin', description: 'Jellyfin media server', group: 'Media' },
  { port: 8920, service: 'Jellyfin SSL', description: 'Jellyfin HTTPS', group: 'Media' },
  { port: 32400, service: 'Plex', description: 'Plex Media Server', group: 'Media' },
  { port: 8554, service: 'RTSP Alt', description: 'RTSP alternate', group: 'Media' },
  // Gaming
  { port: 3074, service: 'Xbox Live', description: 'Xbox Live gaming', group: 'Gaming' },
  { port: 3478, service: 'PlayStation', description: 'PlayStation Network', group: 'Gaming' },
  { port: 3724, service: 'WoW', description: 'World of Warcraft', group: 'Gaming' },
  { port: 7777, service: 'Game Server', description: 'Common game server', group: 'Gaming' },
  { port: 25565, service: 'Minecraft', description: 'Minecraft server', group: 'Gaming' },
  { port: 27015, service: 'Source Engine', description: 'Steam / Source games', group: 'Gaming' },
  { port: 27016, service: 'Source RCON', description: 'Source engine RCON', group: 'Gaming' },
  // IoT
  { port: 502, service: 'Modbus', description: 'Modbus industrial protocol', group: 'IoT' },
  { port: 1900, service: 'UPnP/SSDP', description: 'Universal Plug and Play', group: 'IoT' },
  { port: 5683, service: 'CoAP', description: 'Constrained Application Protocol', group: 'IoT' },
  { port: 8266, service: 'ESP8266', description: 'ESP8266 OTA update', group: 'IoT' },
  { port: 47808, service: 'BACnet', description: 'Building automation', group: 'IoT' },
  // Other
  { port: 67, service: 'DHCP Server', description: 'Dynamic Host Configuration', group: 'Other' },
  { port: 68, service: 'DHCP Client', description: 'DHCP client', group: 'Other' },
  { port: 79, service: 'Finger', description: 'Finger user info', group: 'Other' },
  { port: 88, service: 'Kerberos', description: 'Kerberos authentication', group: 'Other' },
  { port: 113, service: 'Ident', description: 'Identification Protocol', group: 'Other' },
  { port: 119, service: 'NNTP', description: 'Network News Transfer', group: 'Other' },
  { port: 123, service: 'NTP', description: 'Network Time Protocol', group: 'Other' },
  { port: 179, service: 'BGP', description: 'Border Gateway Protocol', group: 'Other' },
  { port: 389, service: 'LDAP', description: 'Lightweight Directory Access', group: 'Other' },
  { port: 427, service: 'SLP', description: 'Service Location Protocol', group: 'Other' },
  { port: 464, service: 'Kerberos', description: 'Kerberos change/set password', group: 'Other' },
  { port: 515, service: 'LPD', description: 'Line Printer Daemon', group: 'Other' },
  { port: 530, service: 'RPC', description: 'Remote Procedure Call', group: 'Other' },
  { port: 543, service: 'Klogin', description: 'Kerberos login', group: 'Other' },
  { port: 544, service: 'Kshell', description: 'Kerberos shell', group: 'Other' },
  { port: 631, service: 'IPP/CUPS', description: 'Internet Printing Protocol', group: 'Other' },
  { port: 636, service: 'LDAPS', description: 'LDAP over SSL', group: 'Other' },
  { port: 749, service: 'Kerberos Admin', description: 'Kerberos administration', group: 'Other' },
  { port: 843, service: 'Flash Policy', description: 'Adobe Flash socket policy', group: 'Other' },
  { port: 902, service: 'VMware', description: 'VMware Server Console', group: 'Other' },
  { port: 903, service: 'VMware', description: 'VMware Remote Console', group: 'Other' },
  { port: 989, service: 'FTPS Data', description: 'FTP over TLS data', group: 'Other' },
  { port: 990, service: 'FTPS', description: 'FTP over TLS control', group: 'Other' },
  { port: 992, service: 'Telnet SSL', description: 'Telnet over SSL', group: 'Other' },
  { port: 1025, service: 'NFS/IIS', description: 'NFS or IIS', group: 'Other' },
  { port: 1026, service: 'Windows RPC', description: 'Windows RPC', group: 'Other' },
  { port: 1027, service: 'Windows RPC', description: 'Windows RPC', group: 'Other' },
  { port: 1028, service: 'Windows RPC', description: 'Windows RPC', group: 'Other' },
  { port: 1029, service: 'Windows RPC', description: 'Windows RPC', group: 'Other' },
  { port: 1099, service: 'Java RMI', description: 'Java Remote Method Invocation', group: 'Other' },
  { port: 1241, service: 'Nessus', description: 'Nessus vulnerability scanner', group: 'Other' },
  { port: 1311, service: 'Dell OMSA', description: 'Dell OpenManage', group: 'Other' },
  { port: 1337, service: 'WASTE', description: 'WASTE encrypted P2P', group: 'Other' },
  { port: 1414, service: 'IBM MQ', description: 'IBM MQ messaging', group: 'Other' },
  { port: 1443, service: 'IES Decoder', description: 'Integrated Engineering', group: 'Other' },
  { port: 1500, service: 'VP Admin', description: 'Virtual Places Admin', group: 'Other' },
  { port: 1503, service: 'NetMeeting', description: 'Windows NetMeeting', group: 'Other' },
  { port: 1720, service: 'H.323', description: 'H.323 video conferencing', group: 'Other' },
  { port: 1812, service: 'RADIUS Auth', description: 'RADIUS authentication', group: 'Other' },
  { port: 1813, service: 'RADIUS Acct', description: 'RADIUS accounting', group: 'Other' },
  { port: 2000, service: 'Cisco SCCP', description: 'Cisco Skinny Client', group: 'Other' },
  { port: 2082, service: 'cPanel', description: 'cPanel web hosting', group: 'Other' },
  { port: 2083, service: 'cPanel SSL', description: 'cPanel SSL', group: 'Other' },
  { port: 2086, service: 'WHM', description: 'Web Host Manager', group: 'Other' },
  { port: 2087, service: 'WHM SSL', description: 'Web Host Manager SSL', group: 'Other' },
  { port: 2181, service: 'ZooKeeper', description: 'Apache ZooKeeper', group: 'Other' },
  { port: 2222, service: 'SSH Alt', description: 'SSH alternate port', group: 'Other' },
  { port: 2375, service: 'Docker', description: 'Docker REST API (insecure)', group: 'Other' },
  { port: 2376, service: 'Docker SSL', description: 'Docker REST API (TLS)', group: 'Other' },
  { port: 3268, service: 'LDAP GC', description: 'LDAP Global Catalog', group: 'Other' },
  { port: 3269, service: 'LDAP GC SSL', description: 'LDAP GC over SSL', group: 'Other' },
  { port: 3389, service: 'RDP', description: 'Remote Desktop Protocol', group: 'Other' },
  { port: 4369, service: 'EPMD', description: 'Erlang Port Mapper', group: 'Other' },
  { port: 4443, service: 'Pharos', description: 'Pharos / HTTPS Alt', group: 'Other' },
  { port: 4848, service: 'GlassFish', description: 'GlassFish admin', group: 'Other' },
  { port: 5000, service: 'Docker Reg', description: 'Docker Registry', group: 'Other' },
  { port: 5060, service: 'SIP', description: 'Session Initiation Protocol', group: 'Other' },
  { port: 5061, service: 'SIP TLS', description: 'SIP over TLS', group: 'Other' },
  { port: 5432, service: 'PostgreSQL', description: 'PostgreSQL database', group: 'Database' },
  { port: 5500, service: 'VNC Server', description: 'VNC server listener', group: 'Other' },
  { port: 5800, service: 'VNC HTTP', description: 'VNC over HTTP', group: 'Other' },
  { port: 5900, service: 'VNC', description: 'Virtual Network Computing', group: 'Other' },
  { port: 5901, service: 'VNC :1', description: 'VNC display 1', group: 'Other' },
  { port: 6000, service: 'X11', description: 'X Window System', group: 'Other' },
  { port: 6443, service: 'Kubernetes', description: 'Kubernetes API server', group: 'Other' },
  { port: 6514, service: 'Syslog TLS', description: 'Syslog over TLS', group: 'Other' },
  { port: 7001, service: 'WebLogic', description: 'Oracle WebLogic', group: 'Other' },
  { port: 7002, service: 'WebLogic SSL', description: 'WebLogic SSL', group: 'Other' },
  { port: 8009, service: 'AJP', description: 'Apache JServ Protocol', group: 'Other' },
  { port: 8161, service: 'ActiveMQ Web', description: 'ActiveMQ web console', group: 'Other' },
  { port: 8200, service: 'Vault', description: 'HashiCorp Vault', group: 'Other' },
  { port: 8291, service: 'MikroTik', description: 'MikroTik Winbox', group: 'Other' },
  { port: 8500, service: 'Consul', description: 'HashiCorp Consul', group: 'Other' },
  { port: 8649, service: 'Ganglia', description: 'Ganglia monitoring', group: 'Other' },
  { port: 8834, service: 'Nessus', description: 'Nessus web UI', group: 'Other' },
  { port: 9001, service: 'Supervisor', description: 'Supervisord web', group: 'Other' },
  { port: 9418, service: 'Git', description: 'Git protocol', group: 'Other' },
  { port: 9999, service: 'Urchin', description: 'Urchin web analytics', group: 'Other' },
  { port: 10000, service: 'Webmin', description: 'Webmin admin panel', group: 'Other' },
  { port: 11210, service: 'Memcached', description: 'Memcached internal', group: 'Other' },
  { port: 11311, service: 'ROS Master', description: 'Robot Operating System', group: 'Other' },
  { port: 15000, service: 'Envoy Admin', description: 'Envoy proxy admin', group: 'Other' },
  { port: 16080, service: 'Mac Sharing', description: 'macOS Web Sharing', group: 'Other' },
  { port: 18080, service: 'Monero RPC', description: 'Monero JSON-RPC', group: 'Other' },
  { port: 19132, service: 'Bedrock', description: 'Minecraft Bedrock', group: 'Gaming' },
  { port: 20000, service: 'Usermin', description: 'Usermin web UI', group: 'Other' },
  { port: 25575, service: 'Minecraft RCON', description: 'Minecraft remote console', group: 'Gaming' },
  { port: 27017, service: 'MongoDB', description: 'MongoDB database', group: 'Database' },
  { port: 33848, service: 'Jenkins', description: 'Jenkins agent', group: 'Other' },
  { port: 44818, service: 'EtherNet/IP', description: 'EtherNet/IP industrial', group: 'IoT' },
  { port: 49152, service: 'Dynamic', description: 'Dynamic/private ports start', group: 'Other' },
  { port: 50000, service: 'SAP', description: 'SAP application server', group: 'Other' },
  { port: 50070, service: 'HDFS', description: 'Hadoop HDFS NameNode', group: 'Other' },
  { port: 61000, service: 'Dynamic', description: 'Dynamic/private range', group: 'Other' },
];

// De-duplicate by port (keep first occurrence)
const seen = new Set<number>();
export const UNIQUE_PORTS: PortInfo[] = PORT_DATABASE.filter(p => {
  if (seen.has(p.port)) return false;
  seen.add(p.port);
  return true;
});

export const COMMON_SCAN_PORTS = [
  20, 21, 22, 23, 25, 53, 80, 110, 111, 135, 139, 143, 443, 445, 465, 587,
  993, 995, 1433, 1521, 1723, 3306, 3389, 5432, 5672, 5900, 6379, 8080,
  8443, 9090, 9200, 27017, 32400, 51820
];

export const GROUP_COLORS: Record<PortGroup, string> = {
  'Web': '#3b82f6',
  'Database': '#8b5cf6',
  'SSH/FTP': '#10b981',
  'Mail': '#f59e0b',
  'DNS': '#06b6d4',
  'File Sharing': '#6366f1',
  'VPN/Proxy': '#ec4899',
  'Monitoring': '#14b8a6',
  'Messaging': '#f97316',
  'Media': '#a855f7',
  'Gaming': '#ef4444',
  'IoT': '#84cc16',
  'Other': '#6b7280',
};

export const STATUS_COLORS = {
  open: '#22c55e',
  closed: '#ef4444',
  filtered: '#f59e0b',
};

export function getPortInfo(port: number): PortInfo | undefined {
  return UNIQUE_PORTS.find(p => p.port === port);
}

export function getSecurityRecommendations(results: ScanResult[]): string[] {
  const openPorts = results.filter(r => r.status === 'open');
  const recs: string[] = [];

  const hasPort = (p: number) => openPorts.some(r => r.port === p);

  if (hasPort(23)) recs.push('⚠️ Telnet (23) is open — use SSH instead. Telnet transmits credentials in plaintext.');
  if (hasPort(21)) recs.push('⚠️ FTP (21) is open — consider SFTP or FTPS. FTP is unencrypted.');
  if (hasPort(25)) recs.push('📧 SMTP (25) is open — ensure relay is restricted to prevent spam abuse.');
  if (hasPort(3389)) recs.push('🖥️ RDP (3389) is open — enable NLA, use VPN, and apply strong passwords.');
  if (hasPort(445)) recs.push('📁 SMB (445) is open — restrict to internal network. SMB is heavily targeted.');
  if (hasPort(3306)) recs.push('🗄️ MySQL (3306) is open — bind to localhost or use SSH tunneling.');
  if (hasPort(5432)) recs.push('🗄️ PostgreSQL (5432) is open — restrict pg_hba.conf and use SSL.');
  if (hasPort(27017)) recs.push('🗄️ MongoDB (27017) is open — enable authentication and bind to localhost.');
  if (hasPort(6379)) recs.push('🗄️ Redis (6379) is open — enable AUTH and bind to localhost. Redis has no default password!');
  if (hasPort(9200)) recs.push('🔍 Elasticsearch (9200) is open — enable X-Pack security or restrict access.');
  if (hasPort(5900)) recs.push('🖥️ VNC (5900) is open — use SSH tunnel or VPN. VNC is often weakly secured.');
  if (hasPort(2375)) recs.push('🐳 Docker API (2375) is open WITHOUT TLS — this gives full host access!');
  if (hasPort(8080)) recs.push('🌐 HTTP proxy (8080) is open — verify it\'s not an open relay.');
  if (hasPort(1883)) recs.push('📡 MQTT (1883) is open without TLS — use port 8883 with TLS instead.');
  if (hasPort(502)) recs.push('🏭 Modbus (502) is open — industrial control protocol should never face the internet!');
  if (hasPort(11211)) recs.push('💾 Memcached (11211) is open — restrict to localhost to prevent amplification attacks.');

  if (openPorts.length > 20) {
    recs.push('🔒 Many open ports detected — review if all services are necessary. Minimize attack surface.');
  }

  if (openPorts.length === 0) {
    recs.push('✅ No open ports detected — host appears well-firewalled or unreachable.');
  }

  if (recs.length === 0 && openPorts.length > 0) {
    recs.push('✅ No critical security concerns found for the detected open ports.');
    recs.push('💡 General: Keep services updated, use firewalls, and apply principle of least privilege.');
  }

  return recs;
}
