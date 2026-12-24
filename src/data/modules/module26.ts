import { ModuleData } from '../../types/knowledge';
import { module26ChaptersPart1 } from './module26Part1';
import { module26ChaptersPart2 } from './module26Part2';

export const module26: ModuleData = {
  id: 'areas-tematicas-tecnicas-integradas',
  number: '26',
  slug: 'areas-tematicas-tecnicas-integradas',
  title: 'Áreas Temáticas Técnicas Integradas (1–10)',
  shortTitle: 'Áreas Temáticas (1–10)',
  domain: 'protecao-continuidade',
  domainLabel: 'Proteção & Continuidade',
  iconName: 'ShieldCheck',
  description:
    'Manual técnico aprofundado em dez áreas nucleares integradas: (1) Sistemas Operativos, Virtualização e Sistemas de Ficheiros (APFS, ext4, NTFS, exFAT, FAT, AD/GPO); (2) Redes Informáticas (OSI/TCP-IP, OSPF/BGP, QUIC, 802.11, PCAP); (3) Cibersegurança (Criptografia, PKI, OWASP, Malware, TTPs, IR, Risco); (4) Telecomunicações (2G–5G, IMEI/IMSI/MSISDN/SUPI, IMS/VoIP, TETRA/SIRESP, LI 3GPP/ETSI); (5) Software, BD/Oracle/NoSQL e ITSM; (6) Inteligência de Dados e OSINT; (7) Eletrónica, RF, SDR e Metalomecânica; (8) Segurança Física, CCTV, Alarmes e TSCM; (9) Multimédia (Som, Imagem, Vídeo, Autenticidade); e (10) Geolocalização (GNSS, Redes Móveis e Cartografia).',
  objectives: [
    'Dominar em profundidade a pilha de execução (hardware, SO, sistemas de ficheiros APFS/ext4/NTFS/exFAT/FAT, AD/GPO, virtualização/contentores) e redes (OSI/TCP-IP, VLAN, IPv4/IPv6, OSPF/BGP, QUIC, PCAP).',
    'Aplicar princípios de cibersegurança, criptografia moderna/PKI, resposta a incidentes (NIST 800-61r3) e gestão de risco em alinhamento com normas técnicas.',
    'Compreender redes móveis 2G–5G, identificadores (IMEI, IMSI, MSISDN, SUPI/SUCI), TETRA/SIRESP e arquitetura legal de Lawful Interception (ETSI/3GPP HI1/HI2/HI3).',
    'Integrar engenharia de software/SQL/Oracle/NoSQL/ITSM com inteligência de dados, técnicas estruturadas (ACH), link analysis e OSINT rigoroso.',
    'Projetar e avaliar sistemas de eletrónica/RF/SDR, segurança física/TSCM, cadeia multimédia (áudio/vídeo/autenticidade) e geolocalização multi-constelação (GNSS/redes móveis/EPSG).',
  ],
  chapters: [...module26ChaptersPart1, ...module26ChaptersPart2],
};
