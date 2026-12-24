import { TechnicalManualModule } from '../../types/manual';

export const MANUAL_A3_M1: TechnicalManualModule = {
  id: 'a3-m1',
  code: 'A3-M1',
  areaNumber: 3,
  title: 'Princípios, Criptografia, PKI e Controlo de Acessos',
  subtitle:
    'Tríade CIA, autenticidade e não-repúdio, hash vs. KDF vs. AEAD, criptografia assimétrica, X.509/PKI (CRL/OCSP), MFA e modelos RBAC/ABAC/MAC/DAC.',
  status: 'completo',
  estimatedReadingMinutes: 60,
  officialScopeNote:
    'Cobre integralmente os tópicos oficiais do Anexo II na Área 3: «Segurança da informação (princípios)», «Funções de hash, criptografia assimétrica e simétrica», «Certificados digitais e PKI» e «Controlo de acessos e autenticação».',
  relatedPecArea: 3,
  introduction: [
    'A criptografia aplicada e o controlo de acessos sustentam a confidencialidade, integridade e autenticidade de sistemas de informação e provas digitais. Confundir funções de hash com cifragem ou encriptação com assinatura digital leva a falhas graves de desenho e resposta.',
    'Este módulo aprofunda as propriedades fundamentais de segurança, primitivas simétricas modernas (AEAD), criptografia assimétrica e troca de chaves (ECDH/RSA/Ed25519), cadeias de confiança X.509/PKI, derivação segura de palavras-passe (Argon2id/scrypt) e modelos formais de autorização.',
  ],
  learningObjectives: [
    'Distinguir confidencialidade, integridade, disponibilidade, autenticidade e não-repúdio com exemplos práticos.',
    'Diferenciar função de hash (SHA-256/SHA-3), HMAC, KDF de palavra-passe (Argon2id/PBKDF2), cifragem simétrica (AES-GCM, ChaCha20-Poly1305) e assimétrica.',
    'Explicar a estrutura e validação de um certificado X.509, cadeia CA e mecanismos de revogação (CRL, OCSP, OCSP Stapling).',
    'Comparar MFA (incluindo FIDO2/WebAuthn resistente a phishing), federação (OAuth 2.0/OIDC/SAML) e modelos DAC, MAC, RBAC e ABAC.',
  ],
  fundamentalConcepts: [
    {
      heading: 'Propriedades Fundamentais (CIA + A + NR)',
      origin: 'oficial',
      body: '**Confidencialidade** protege contra leitura não autorizada; **Integridade** garante deteção de alteração indevida; **Disponibilidade** assegura acesso tempestivo; **Autenticidade** prova a origem/identidade; **Não-repúdio** dificulta negar autoria através de assinatura digital ligada a uma chave privada exclusiva.',
    },
    {
      heading: 'Hash vs. Cifragem vs. Assinatura Digital',
      origin: 'oficial',
      body: 'Uma **função de hash** é unidirecional (sem chave) e verifica integridade. **Cifragem** é reversível com chave (confidencialidade). **Assinatura digital** assina o hash com a *chave privada* do autor e qualquer pessoa verifica com a *chave pública* (integridade + autenticidade + suporte ao não-repúdio).',
    },
    {
      heading: 'Derivação de Palavras-passe (KDF)',
      origin: 'oficial',
      body: 'Palavras-passe **nunca** se guardam em texto claro nem apenas com SHA-256 rápido. Usam-se KDFs lentas com *salt* aleatório único por utilizador (**Argon2id**, **scrypt**, **bcrypt** ou **PBKDF2**) para encarecer ataques offline por força bruta.',
    },
  ],
  deepExplanation: [
    {
      heading: '1. Criptografia Simétrica e Modos Autenticados (AEAD)',
      origin: 'oficial',
      body: 'Na cifragem simétrica a mesma chave secreta cifra e decifra. Modos antigos como ECB (revela padrões) ou CBC sem MAC (vulnerável a *padding oracle*) são desaconselhados em protocolos novos.',
      bulletPoints: [
        'AEAD (Authenticated Encryption with Associated Data): **AES-256-GCM** e **ChaCha20-Poly1305** fornecem confidencialidade + integridade numa só primitiva.',
        'Regra crítica de segurança: nunca reutilizar o mesmo `nonce`/IV com a mesma chave em AES-GCM ou ChaCha20 (quebra confidencialidade e autenticidade).',
      ],
    },
    {
      heading: '2. Criptografia Assimétrica, Cifragem Híbrida e Forward Secrecy',
      origin: 'oficial',
      body: 'Operações assimétricas (RSA, curvas elípticas ECDSA/Ed25519/X25519) são computacionalmente mais lentas e usadas para troca de chaves e assinaturas; o volume de dados é sempre cifrado por uma chave simétrica de sessão (*cifragem híbrida*).',
      bulletPoints: [
        'ECDHE (Elliptic Curve Diffie-Hellman Ephemeral): gera chaves de sessão efémeras para garantir **Perfect Forward Secrecy (PFS)** — se a chave privada de longo prazo do servidor vazar no futuro, sessões passadas gravadas não podem ser decifradas.',
        'Criptografia pós-quântica (nota complementar): o NIST padronizou algoritmos como ML-KEM (FIPS 203) e ML-DSA (FIPS 204) para mitigar ameaças futuras («harvest now, decrypt later»).',
      ],
    },
    {
      heading: '3. Certificados Digitais e PKI (X.509)',
      origin: 'oficial',
      body: 'Um certificado X.509 vincula uma identidade (CN/SAN — Subject Alternative Name) a uma chave pública, assinado por uma Autoridade Certificadora (CA).',
      bulletPoints: [
        'Validação completa: assinatura criptográfica até à Root CA confiável instalada no sistema, período de validade (`notBefore`/`notAfter`), correspondência do nome DNS no campo **SAN**, `KeyUsage`/`ExtendedKeyUsage` e estado de revogação.',
        'Revogação: **CRL** (lista assinada descarregada periodicamente) vs. **OCSP** (consulta em tempo real) vs. **OCSP Stapling** (o próprio servidor anexa a resposta assinada pela CA, protegendo privacidade e disponibilidade).',
      ],
    },
    {
      heading: '4. Autenticação Moderna e Modelos de Controlo de Acessos',
      origin: 'oficial',
      body: 'Autenticação verifica identidade (AuthN); autorização define permissões (AuthZ). O MFA combina pelo menos duas categorias independentes: conhecimento, posse ou inerência (ex.: FIDO2/WebAuthn usa criptografia assimétrica ligada ao domínio, sendo resistente a phishing).',
      bulletPoints: [
        'DAC (Discretionary Access Control): o proprietário do recurso decide permissões (ex.: permissões POSIX básicas).',
        'MAC (Mandatory Access Control): o sistema impõe rótulos/políticas obrigatórias (ex.: SELinux, AppArmor).',
        'RBAC (Role-Based Access Control): permissões agrupadas por função/perfil profissional.',
        'ABAC (Attribute-Based Access Control): decisões dinâmicas baseadas em atributos (utilizador, hora, IP, sensibilidade do documento).',
      ],
    },
  ],
  architectureComponents: [
    {
      heading: 'Hierarquia de confiança PKI',
      origin: 'oficial',
      body: 'Minimiza exposição mantendo a chave raiz offline.',
      bulletPoints: [
        'Root CA (offline, HSM): âncora de confiança de longa duração.',
        'Intermediate CA (online/operacional): emite certificados finais de servidores, clientes ou assinatura de código.',
        'Registration Authority (RA): valida a identidade do requerente antes da emissão.',
        'CRL/OCSP Responder: publica estado de revogação.',
      ],
    },
  ],
  systemOperation: [
    { step: 1, title: 'Negociação TLS 1.3 (1-RTT)', detail: 'Cliente envia `ClientHello` com versões, ciphers AEAD e chave pública efémera ECDHE.' },
    { step: 2, title: 'Autenticação do servidor', detail: 'Servidor devolve `ServerHello`, certificado X.509 e `CertificateVerify` assinado pela chave privada correspondente.' },
    { step: 3, title: 'Derivação de chaves de sessão', detail: 'Ambos derivam chaves simétricas efémeras (HKDF) e passam a cifrar todo o tráfego com AEAD (AES-GCM ou ChaCha20-Poly1305).' },
  ],
  protocolsAndStandards: [
    { name: 'NIST FIPS 180-4 / 202', scope: 'SHA-2 (SHA-256/512) e SHA-3', relevance: 'Selagem de integridade e assinaturas digitais.' },
    { name: 'RFC 5280', scope: 'Certificados X.509 e CRL', relevance: 'Formato padrão da PKI da Internet.' },
    { name: 'RFC 8446', scope: 'TLS 1.3', relevance: 'Transporte seguro moderno com PFS obrigatório e apenas suites AEAD.' },
    { name: 'NIST SP 800-63B', scope: 'Identidade digital e autenticação', relevance: 'Recomendações de palavras-passe, MFA e proteção contra phishing.' },
  ],
  technicalExamples: [
    {
      title: 'Inspeção de certificado X.509, hash SHA-256 e geração de par Ed25519',
      language: 'bash',
      origin: 'oficial',
      code: `# Gerar hash SHA-256 de uma evidência digital
sha256sum imagem_forense.dd > imagem_forense.sha256
sha256sum -c imagem_forense.sha256

# Inspecionar campos críticos de um certificado X.509 (SAN, emissor, validade)
openssl x509 -in servidor.crt -noout -subject -issuer -dates -ext subjectAltName

# Verificar cadeia de confiança até à CA
openssl verify -CAfile ca_bundle.pem servidor.crt

# Gerar par de chaves Ed25519 moderno
openssl genpkey -algorithm ED25519 -out chave_privada.pem
openssl pkey -in chave_privada.pem -pubout -out chave_publica.pem`,
      explanation: 'Comandos fundamentais com `sha256sum` e `openssl` para integridade, validação de certificados e criptografia assimétrica moderna.',
    },
  ],
  practicalCases: [
    {
      title: 'Validação de armazenamento de palavras-passe após fuga de base de dados',
      context: 'Uma auditoria detetou que uma aplicação interna guardava palavras-passe como `MD5(password)` sem *salt*.',
      analysisSteps: [
        'Identificar três falhas graves: MD5 é obsoleto e extremamente rápido; ausência de salt permite ataques por rainbow tables e revela imediatamente utilizadores com a mesma palavra-passe.',
        'Planear migração segura para **Argon2id** (ou scrypt/bcrypt) com salt aleatório único de ≥16 bytes por utilizador e redefinição gradual ou re-hash no próximo login autenticado.',
      ],
      outcome: 'Redução drástica do risco de reversão offline caso ocorra exfiltração da base de dados.',
      legalSecurityNote: 'Incidentes com exposição de credenciais exigem avaliação de notificação nos termos do RGPD e revogação imediata de sessões.',
    },
  ],
  diagrams: [
    {
      id: 'a3-m1-pki',
      title: 'Cadeia de Confiança PKI (X.509)',
      caption: 'A Root CA permanece offline; a Intermediate CA assina certificados operacionais.',
      layout: 'layers',
      nodes: [
        { id: 'root', label: 'Root CA (Offline / HSM)', sublabel: 'Autoassinada · instalada no Trust Store', tone: 'primary' },
        { id: 'inter', label: 'Intermediate CA', sublabel: 'Assinada pela Root CA · emite certificados', tone: 'accent' },
        { id: 'leaf', label: 'Certificado Final (Leaf / End-Entity)', sublabel: 'DNS no SAN · TLS, assinatura de código, cliente', tone: 'success' },
      ],
    },
  ],
  comparativeTables: [
    {
      title: 'Primitivas Criptográficas Essenciais',
      headers: ['Primitiva', 'Chaves', 'Reversível?', 'Uso Principal', 'Exemplos Atuais'],
      rows: [
        ['Hash criptográfico', 'Nenhuma', 'Não', 'Integridade de ficheiros/provas', 'SHA-256, SHA-512, SHA-3'],
        ['MAC / HMAC', 'Simétrica', 'Não', 'Integridade + autenticidade de msg', 'HMAC-SHA256'],
        ['KDF de password', 'Password + salt', 'Não', 'Armazenamento seguro de credenciais', 'Argon2id, scrypt, bcrypt'],
        ['Simétrica (AEAD)', 'Simétrica única', 'Sim', 'Confidencialidade + integridade de dados', 'AES-256-GCM, ChaCha20-Poly1305'],
        ['Assinatura digital', 'Privada (assina) / Pública (valida)', 'N/A', 'Autenticidade, integridade, não-repúdio', 'Ed25519, ECDSA, RSA-PSS'],
      ],
    },
  ],
  bilingualGlossary: [
    { pt: 'Não-repúdio', en: 'Non-repudiation', definition: 'Propriedade que dificulta ao autor negar a emissão de uma mensagem assinada digitalmente.' },
    { pt: 'Sigilo futuro perfeito', en: 'Perfect Forward Secrecy (PFS)', definition: 'Propriedade onde o compromisso futuro da chave de longo prazo não revela sessões passadas.' },
    { pt: 'Cifragem autenticada', en: 'AEAD', definition: 'Modo que une confidencialidade e verificação de integridade (ex.: AES-GCM).' },
    { pt: 'Sal criptográfico', en: 'Salt', definition: 'Valor aleatório único adicionado antes do hash de cada palavra-passe.' },
  ],
  commonErrors: [
    {
      misconception: 'Base64 é um método de encriptação.',
      correction: 'Base64 é apenas **codificação reversível sem chave** usada para transportar bytes binários em texto. Não oferece confidencialidade alguma.',
      examTip: 'Distinguir sempre codificação (Base64/Hex) de hash (SHA-256) e de encriptação (AES-GCM).',
    },
    {
      misconception: 'SHA-256 é bom para guardar palavras-passe diretamente.',
      correction: 'SHA-256 foi desenhado para ser **muito rápido** — ideal para integridade de discos/imagens, mas fraco para proteger palavras-passe curtas contra GPUs. Usar Argon2id/scrypt/bcrypt.',
      examTip: 'Integridade de ficheiro = SHA-256. Palavra-passe = KDF lenta com salt.',
    },
  ],
  summary: [
    'CIA + autenticidade e não-repúdio estruturam o desenho e auditoria de segurança da informação.',
    'Hash (SHA-256) verifica integridade; KDF (Argon2id) protege palavras-passe; AEAD (AES-GCM/ChaCha20) cifra dados com autenticidade.',
    'PKI X.509 liga identidades (SAN) a chaves públicas através de cadeias Root→Intermediate→Leaf com revogação CRL/OCSP.',
    'Autenticação moderna privilegia MFA resistente a phishing (FIDO2) e autorização pelo menor privilégio (RBAC/ABAC/MAC).',
  ],
  consolidationQuestions: [
    {
      id: 'a3-m1-q1',
      kind: 'tecnica',
      question: 'Explique a diferença entre uma função de hash criptográfica (SHA-256), uma KDF de palavras-passe (Argon2id) e cifragem autenticada (AES-256-GCM).',
      expectedPoints: [
        'SHA-256: unidirecional, sem chave, muito rápida, usada para integridade de ficheiros/provas.',
        'Argon2id: unidirecional, deliberadamente lenta e intensiva em memória, com salt único, para proteger palavras-passe.',
        'AES-256-GCM: reversível com chave secreta, garante simultaneamente confidencialidade e autenticidade dos dados.',
      ],
    },
    {
      id: 'a3-m1-q2',
      kind: 'desenvolvimento',
      question: 'Descreva o que acontece criptograficamente se a chave privada RSA de um servidor web for comprometida no caso de ligações TLS 1.2 antigas (troca RSA) versus TLS 1.3 (ECDHE obrigatório).',
      expectedPoints: [
        'Em TLS 1.2 com troca de chaves estática RSA, tráfego cifrado gravado anteriormente pode ser decifrado retrospetivamente.',
        'Em TLS 1.3 (ECDHE), a chave privada serve apenas para assinar o handshake; as chaves de sessão são efémeras (PFS), protegendo sessões passadas.',
      ],
    },
  ],
  references: [
    { title: 'RFC 8446 — TLS Protocol Version 1.3', source: 'IETF', category: 'norma', detail: 'Handshake moderno, AEAD obrigatório e forward secrecy.' },
    { title: 'RFC 5280 — X.509 PKI Certificate and CRL Profile', source: 'IETF', category: 'norma', detail: 'Estrutura e regras de validação de certificados digitais.' },
    { title: 'NIST SP 800-63B — Authentication and Lifecycle Management', source: 'NIST', category: 'norma', detail: 'Diretrizes atuais de palavras-passe e MFA.' },
    { title: 'NIST FIPS 180-4 & FIPS 203/204', source: 'NIST', category: 'norma', detail: 'SHA-2 e normas de criptografia pós-quântica (ML-KEM, ML-DSA).' },
  ],
};
