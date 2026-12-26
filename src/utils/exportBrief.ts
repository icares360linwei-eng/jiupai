import { INTL_COPY, type LangCode } from '../data/jiupaiData';

export interface CooperationInquiryRecord {
  id: string;
  createdAt: string;
  lang: LangCode;
  role: string;
  roleLabel: string;
  orgName: string;
  contactName: string;
  email: string;
  annualVolume: string;
  notes: string;
}

const STORAGE_KEY = 'jiupai_public_inquiries_v6';

export function loadSavedInquiries(): CooperationInquiryRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiryRecord(record: CooperationInquiryRecord): CooperationInquiryRecord[] {
  const next = [record, ...loadSavedInquiries()].slice(0, 20);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function buildPublicDossierMarkdown(lang: LangCode): string {
  const copy = INTL_COPY[lang];
  const dateStr = new Date().toISOString().slice(0, 10);

  const headerLines =
    lang === 'en'
      ? [
          `# ${copy.title}`,
          `> ${copy.kicker} | Public Technical & Compliance Dossier (${dateStr})`,
          '',
          copy.subtitle,
          '',
          `- **${copy.sponsorLabel}**: ${copy.sponsorValue}`,
          `- **${copy.operatorLabel}**: ${copy.operatorValue}`,
          `- **Official Desk**: ${copy.officialEmail}`,
          '',
          '## Key Public Engineering Indicators',
        ]
      : lang === 'ja'
        ? [
            `# ${copy.title}`,
            `> ${copy.kicker} | 公開技術・コンプライアンス仕様書 (${dateStr})`,
            '',
            copy.subtitle,
            '',
            `- **${copy.sponsorLabel}**: ${copy.sponsorValue}`,
            `- **${copy.operatorLabel}**: ${copy.operatorValue}`,
            `- **公式窓口**: ${copy.officialEmail}`,
            '',
            '## 主要公開エンジニアリング指標',
          ]
        : [
            `# ${copy.title}`,
            `> ${copy.kicker} ｜ 公开版技术与合规规格手册 (${dateStr})`,
            '',
            copy.subtitle,
            '',
            `- **${copy.sponsorLabel}**：${copy.sponsorValue}`,
            `- **${copy.operatorLabel}**：${copy.operatorValue}`,
            `- **官方接洽邮箱**：${copy.officialEmail}`,
            '',
            '## 核心公开工程指标',
          ];

  const metricLines = copy.metrics.map((m) => `- **${m.label}**: \`${m.value}\` — ${m.note}`);
  const exportLines = [
    '',
    `## ${copy.exportTitle}`,
    ...copy.exports.map((ex) => `- **${ex.market} (${ex.share})**: ${ex.detail}`),
  ];
  const productLines = [
    '',
    `## ${copy.productsTitle}`,
    ...copy.products.map((p) => `- **${p.code} · ${p.name}**: ${p.spec}`),
  ];
  const pillarLines = [
    '',
    `## ${copy.pillarsTitle}`,
    ...copy.pillars.map((pl) => `- **${pl.code} · ${pl.title}**: ${pl.body}`),
  ];
  const footerLines = [
    '',
    '---',
    copy.disclaimer,
    'Public Edition Notice: Commercially sensitive unit pricing, internal financial models (P10–P12), and atomic cost ledgers are physically isolated from this document.',
  ];

  return [...headerLines, ...metricLines, ...exportLines, ...productLines, ...pillarLines, ...footerLines].join('\n');
}

export function buildInquiryReceiptMarkdown(record: CooperationInquiryRecord): string {
  return [
    `# 九派项目合作接洽回执 / Cooperation Inquiry Receipt`,
    `- **Receipt ID**: ${record.id}`,
    `- **Submitted At**: ${record.createdAt}`,
    `- **Visitor Track**: ${record.roleLabel}`,
    `- **Organization**: ${record.orgName}`,
    `- **Contact**: ${record.contactName || '—'}`,
    `- **Business Email**: ${record.email}`,
    `- **Estimated Demand / Scope**: ${record.annualVolume || '—'}`,
    `- **Notes**: ${record.notes || '—'}`,
    '',
    '---',
    'Official Desk: cooperation@jiupai-ste.example',
    'Note: Saved locally in browser archive for handover; no internal pricing or confidential ledgers are attached.',
  ].join('\n');
}

export function triggerTextFileDownload(filename: string, content: string, mimeType = 'text/markdown;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
