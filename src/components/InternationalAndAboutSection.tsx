import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Globe, Lock, Download, Printer, FileCheck2 } from 'lucide-react';
import { AUDIENCE_PATHWAYS, INTL_COPY, type LangCode } from '../data/jiupaiData';
import {
  buildPublicDossierMarkdown,
  buildInquiryReceiptMarkdown,
  loadSavedInquiries,
  saveInquiryRecord,
  triggerTextFileDownload,
  type CooperationInquiryRecord,
} from '../utils/exportBrief';
import { playDetent } from '../utils/soundEngine';

interface InternationalAndAboutSectionProps {
  wing: 'about' | 'international';
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  onNavigate: (anchor: string) => void;
  onOpenReviewGate: () => void;
}

const FORM_I18N: Record<
  LangCode,
  {
    roleLabel: string;
    orgLabel: string;
    orgPlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    emailLabel: string;
    volumeLabel: string;
    volumePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    errOrg: string;
    errEmail: string;
    downloadDossier: string;
    printDossier: string;
    downloadReceipt: string;
    submitAnother: string;
    archiveTitle: string;
    roles: { value: string; label: string }[];
  }
> = {
  en: {
    roleLabel: 'Visitor Track',
    orgLabel: 'Organization *',
    orgPlaceholder: 'Company / Utility / Institution',
    contactLabel: 'Contact Person',
    contactPlaceholder: 'Full Name & Title',
    emailLabel: 'Business Email *',
    volumeLabel: 'Annual Off-take / Scope',
    volumePlaceholder: 'e.g. 30,000 t/yr ENplus A1',
    notesLabel: 'Inquiry Focus (Compliance, Samples, Site Visit)',
    notesPlaceholder: 'Specify target port, METI / EUDR documentation needs, or sample request...',
    errOrg: 'Please enter your organization name.',
    errEmail: 'Please enter a valid business email.',
    downloadDossier: 'Download Technical Dossier (.md)',
    printDossier: 'Print / Save PDF',
    downloadReceipt: 'Download Inquiry Receipt (.md)',
    submitAnother: 'Submit Another Inquiry',
    archiveTitle: 'Recent Local Inquiry Receipts',
    roles: [
      { value: 'international_buyer', label: 'International Off-take Buyer (JP / EU / KR)' },
      { value: 'investor', label: 'Institutional / SOE Decision Partner' },
      { value: 'county_partner', label: 'County Biomass OEM & Supply Partner' },
      { value: 'engineering', label: 'Process Equipment / Research Institution' },
    ],
  },
  zh: {
    roleLabel: '来访身份',
    orgLabel: '机构 / 公司名称 *',
    orgPlaceholder: '请输入单位全称',
    contactLabel: '联系人及职务',
    contactPlaceholder: '姓名 / 职务',
    emailLabel: '商务联系邮箱 *',
    volumeLabel: '意向规模 / 合作方向',
    volumePlaceholder: '如：年采购 3 万吨颗粒 / 县域代工接入',
    notesLabel: '具体诉求（合规核验、寄样检测或现场考察）',
    notesPlaceholder: '请简述拟对接港口、METI/EUDR 核证文件、样品测试或调研日程...',
    errOrg: '请填写机构或公司名称。',
    errEmail: '请填写有效的商务联系邮箱。',
    downloadDossier: '下载公开版技术规格手册 (.md)',
    printDossier: '打印 / 另存 PDF',
    downloadReceipt: '下载接洽回执 (.md)',
    submitAnother: '提交新的合作登记',
    archiveTitle: '本机已存档的合作接洽回执',
    roles: [
      { value: 'international_buyer', label: '国际长协买家（日 / 欧 / 韩）' },
      { value: 'investor', label: '政企与投资决策机构' },
      { value: 'county_partner', label: '县域代工厂与林农合作社' },
      { value: 'engineering', label: '装备伙伴与科研院校' },
    ],
  },
  ja: {
    roleLabel: 'ご来場区分',
    orgLabel: '貴社名・団体名 *',
    orgPlaceholder: '株式会社 / 電力会社 / 研究機関',
    contactLabel: 'ご担当者名',
    contactPlaceholder: 'お名前・役職',
    emailLabel: '業務用メールアドレス *',
    volumeLabel: '年間調達目安・ご相談内容',
    volumePlaceholder: '例：ENplus A1 年間 30,000 t',
    notesLabel: 'ご要望詳細（METI 認証・サンプル・視察など）',
    notesPlaceholder: '対象発電所・港湾、METI/GHG 証跡、サンプル送付のご希望等をご記入ください...',
    errOrg: '貴社名または団体名をご入力ください。',
    errEmail: '有効な業務用メールアドレスをご入力ください。',
    downloadDossier: '公開技術仕様書ダウンロード (.md)',
    printDossier: '印刷 / PDF 保存',
    downloadReceipt: '受付控えをダウンロード (.md)',
    submitAnother: '別の問い合わせを送信',
    archiveTitle: 'ローカル保存済みの受付控え',
    roles: [
      { value: 'international_buyer', label: '海外長期オフテイク需要家（日本・欧州・韓国）' },
      { value: 'investor', label: '金融・国有投資パートナー' },
      { value: 'county_partner', label: '地域バイオマス委託加工パートナー' },
      { value: 'engineering', label: '設備メーカー・研究機関' },
    ],
  },
};

export const InternationalAndAboutSection: React.FC<InternationalAndAboutSectionProps> = ({
  wing,
  lang,
  onChangeLang,
  onNavigate,
  onOpenReviewGate,
}) => {
  const effectiveLang: LangCode = wing === 'about' ? 'zh' : lang;
  const copy = INTL_COPY[effectiveLang];
  const formCopy = FORM_I18N[effectiveLang];

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [role, setRole] = useState('international_buyer');
  const [orgName, setOrgName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [annualVolume, setAnnualVolume] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [latestReceipt, setLatestReceipt] = useState<CooperationInquiryRecord | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<CooperationInquiryRecord[]>(() =>
    loadSavedInquiries(),
  );

  const handleCopyEmail = async () => {
    playDetent('tick');
    try {
      await navigator.clipboard.writeText(copy.officialEmail);
    } catch {
      // Clipboard fallback in headless environments
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleDownloadDossier = (targetLang: LangCode) => {
    playDetent('switch');
    const md = buildPublicDossierMarkdown(targetLang);
    const suffix = targetLang.toUpperCase();
    triggerTextFileDownload(`JiuPai-STE-Public-Dossier-${suffix}.md`, md);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) {
      setErrorMsg(formCopy.errOrg);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(formCopy.errEmail);
      return;
    }
    playDetent('switch');
    setErrorMsg('');

    const roleObj = formCopy.roles.find((r) => r.value === role) ?? formCopy.roles[0];
    const record: CooperationInquiryRecord = {
      id: `JP-INQ-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC',
      lang: effectiveLang,
      role,
      roleLabel: roleObj.label,
      orgName: orgName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      annualVolume: annualVolume.trim(),
      notes: notes.trim(),
    };

    const updated = saveInquiryRecord(record);
    setSavedInquiries(updated);
    setLatestReceipt(record);
    setOrgName('');
    setContactName('');
    setEmail('');
    setAnnualVolume('');
    setNotes('');
  };

  const renderInquiryWorkbench = () => (
    <div className="border border-[#1A1713]/14 bg-[#FFFFFF] p-7 dark:border-[#FBF9F5]/14 dark:bg-[#171410]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1713]/10 pb-5 dark:border-[#FBF9F5]/10">
        <div>
          <p className="text-[11px] text-[#787166] dark:text-[#9A9386]">{copy.emailLabel}</p>
          <p className="mt-1 font-mono-tabular text-sm font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
            {copy.officialEmail}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 border border-[#1A1713]/16 px-3.5 py-2 text-xs font-medium hover:border-[#2C4A3B] dark:border-[#FBF9F5]/18 cursor-pointer whitespace-nowrap"
          >
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-[#5AA27D]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copiedEmail ? copy.copiedBtn : copy.copyBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownloadDossier(effectiveLang)}
            className="inline-flex items-center gap-1.5 border border-[#2C4A3B]/40 bg-[#2C4A3B]/8 px-3.5 py-2 text-xs font-medium text-[#2C4A3B] hover:bg-[#2C4A3B] hover:text-[#FBF9F5] dark:border-[#5AA27D]/45 dark:text-[#8FC7A9] dark:hover:bg-[#2C4A3B] dark:hover:text-[#FBF9F5] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{formCopy.downloadDossier}</span>
          </button>
        </div>
      </div>

      <h3 className="mt-6 font-serif-editorial text-lg font-semibold">{copy.formTitle}</h3>
      <p className="mt-1.5 text-xs text-[#534E46] dark:text-[#B5AEA1]">{copy.formDesc}</p>

      {latestReceipt ? (
        <div className="mt-5 space-y-4 border border-[#5AA27D]/50 bg-[#2C4A3B]/10 p-5 text-xs text-[#1A1713] dark:text-[#FBF9F5]">
          <div className="flex items-start gap-2.5">
            <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2C4A3B] dark:text-[#8FC7A9]" aria-hidden="true" />
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                {latestReceipt.id} · {latestReceipt.createdAt}
              </p>
              <p className="mt-1 leading-relaxed">{copy.submittedMsg}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                triggerTextFileDownload(
                  `${latestReceipt.id}.md`,
                  buildInquiryReceiptMarkdown(latestReceipt),
                );
              }}
              className="inline-flex items-center gap-1.5 bg-[#2C4A3B] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#1A1713] cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{formCopy.downloadReceipt}</span>
            </button>
            <button
              type="button"
              onClick={() => setLatestReceipt(null)}
              className="border border-[#1A1713]/20 px-4 py-2 text-xs hover:border-[#2C4A3B] dark:border-[#FBF9F5]/20 cursor-pointer whitespace-nowrap"
            >
              {formCopy.submitAnother}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`inq-role-${wing}`} className="block text-[11px] text-[#787166] dark:text-[#9A9386]">
                {formCopy.roleLabel}
              </label>
              <select
                id={`inq-role-${wing}`}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1.5 w-full border border-[#1A1713]/16 bg-transparent px-3 py-2 text-xs dark:border-[#FBF9F5]/18"
              >
                {formCopy.roles.map((r) => (
                  <option key={r.value} value={r.value} className="text-[#1A1713]">
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`inq-org-${wing}`} className="block text-[11px] text-[#787166] dark:text-[#9A9386]">
                {formCopy.orgLabel}
              </label>
              <input
                id={`inq-org-${wing}`}
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder={formCopy.orgPlaceholder}
                className="mt-1.5 w-full border border-[#1A1713]/16 bg-transparent px-3 py-2 text-xs dark:border-[#FBF9F5]/18"
              />
            </div>

            <div>
              <label htmlFor={`inq-contact-${wing}`} className="block text-[11px] text-[#787166] dark:text-[#9A9386]">
                {formCopy.contactLabel}
              </label>
              <input
                id={`inq-contact-${wing}`}
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder={formCopy.contactPlaceholder}
                className="mt-1.5 w-full border border-[#1A1713]/16 bg-transparent px-3 py-2 text-xs dark:border-[#FBF9F5]/18"
              />
            </div>

            <div>
              <label htmlFor={`inq-email-${wing}`} className="block text-[11px] text-[#787166] dark:text-[#9A9386]">
                {formCopy.emailLabel}
              </label>
              <input
                id={`inq-email-${wing}`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="mt-1.5 w-full border border-[#1A1713]/16 bg-transparent px-3 py-2 text-xs dark:border-[#FBF9F5]/18"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`inq-vol-${wing}`} className="block text-[11px] text-[#787166] dark:text-[#9A9386]">
                {formCopy.volumeLabel}
              </label>
              <input
                id={`inq-vol-${wing}`}
                type="text"
                value={annualVolume}
                onChange={(e) => setAnnualVolume(e.target.value)}
                placeholder={formCopy.volumePlaceholder}
                className="mt-1.5 w-full border border-[#1A1713]/16 bg-transparent px-3 py-2 text-xs dark:border-[#FBF9F5]/18"
              />
            </div>
            <div>
              <label htmlFor={`inq-notes-${wing}`} className="block text-[11px] text-[#787166] dark:text-[#9A9386]">
                {formCopy.notesLabel}
              </label>
              <input
                id={`inq-notes-${wing}`}
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={formCopy.notesPlaceholder}
                className="mt-1.5 w-full border border-[#1A1713]/16 bg-transparent px-3 py-2 text-xs dark:border-[#FBF9F5]/18"
              />
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#B83B2A] dark:text-[#E05A47]">
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-[#787166] dark:text-[#9A9386]">
              {copy.disclaimer}
            </span>
            <button
              type="submit"
              className="bg-[#2C4A3B] px-5 py-2.5 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#1A1713] cursor-pointer whitespace-nowrap"
            >
              {copy.submitText}
            </button>
          </div>
        </form>
      )}

      {savedInquiries.length > 0 && (
        <div className="mt-6 border-t border-[#1A1713]/10 pt-5 dark:border-[#FBF9F5]/10">
          <p className="font-mono-tabular text-[11px] text-[#787166] dark:text-[#9A9386]">
            {formCopy.archiveTitle} ({savedInquiries.length})
          </p>
          <ul className="mt-3 divide-y divide-[#1A1713]/8 text-xs dark:divide-[#FBF9F5]/10">
            {savedInquiries.slice(0, 3).map((rec) => (
              <li key={rec.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <div className="min-w-0">
                  <span className="font-mono-tabular font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                    {rec.id}
                  </span>
                  <span className="mx-2 text-[#787166]">·</span>
                  <span className="font-medium">{rec.orgName}</span>
                  <span className="ml-2 text-[#787166] dark:text-[#9A9386]">{rec.roleLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    triggerTextFileDownload(`${rec.id}.md`, buildInquiryReceiptMarkdown(rec))
                  }
                  className="inline-flex items-center gap-1 text-[11px] text-[#2C4A3B] hover:underline dark:text-[#8FC7A9] cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-3 w-3" aria-hidden="true" />
                  <span>.md</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderSubWingBar = () => (
    <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1713]/10 pb-5 text-xs text-[#787166] dark:border-[#FBF9F5]/12 dark:text-[#9A9386]">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {[
          { id: '#/organization', code: 'P07', label: '562 人组织矩阵', active: false },
          { id: '#/about', code: 'P08', label: '合作关于与指路', active: wing === 'about' },
          { id: '#/international', code: 'P09', label: 'International (EN)', active: wing === 'international' },
        ].map((sw) => (
          <button
            key={sw.id}
            type="button"
            onClick={() => {
              playDetent('tick');
              onNavigate(sw.id);
            }}
            aria-current={sw.active ? 'page' : undefined}
            className={`inline-flex items-baseline gap-2 py-1 transition-colors cursor-pointer whitespace-nowrap ${
              sw.active
                ? 'border-b-2 border-[#2C4A3B] font-semibold text-[#1A1713] dark:border-[#5AA27D] dark:text-[#FBF9F5]'
                : 'hover:text-[#1A1713] dark:hover:text-[#FBF9F5]'
            }`}
          >
            <span className="font-mono-tabular text-[11px] opacity-75">{sw.code}</span>
            <span>{sw.label}</span>
          </button>
        ))}
      </div>
      <span className="font-mono-tabular text-[11px] opacity-70">组织、合作与国际交付展区</span>
    </div>
  );

  /* =========================================================================
     PAGE P08 · 合作与关于 — 受众指路、公开隔离与国内合作登记台
     ========================================================================= */
  if (wing === 'about') {
    return (
      <section
        id="about"
        data-surface="light"
        className="bg-[#F8F7F4] py-14 text-[#1A1713] dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-16">
          {renderSubWingBar()}

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
                P08 · 合作与关于 · 受众指路
              </p>
              <h1 className="mt-3 font-serif-editorial text-3xl font-semibold sm:text-4xl">
                您从哪一方来？四条定制策展动线
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                九派项目服务国际长协能源买家、政企投资决策机构、县域代工伙伴与工艺研学专家。选择您的来访身份，直达最契合的核心展厅，或在下方直接登记合作意向与下载公开版技术规格手册。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleDownloadDossier('zh')}
                className="inline-flex items-center gap-2 border border-[#1A1713]/18 bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium hover:border-[#2C4A3B] dark:border-[#FBF9F5]/18 dark:bg-[#171410] cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-[#2C4A3B] dark:text-[#8FC7A9]" aria-hidden="true" />
                <span>下载中文技术规格书</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playDetent('tick');
                  window.print();
                }}
                className="inline-flex items-center gap-2 border border-[#1A1713]/18 bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium hover:border-[#2C4A3B] dark:border-[#FBF9F5]/18 dark:bg-[#171410] cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>打印 / 另存 PDF</span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {AUDIENCE_PATHWAYS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  playDetent('zoom');
                  if (p.autoLang) onChangeLang(p.autoLang);
                  onNavigate(p.targetAnchor);
                }}
                className="group flex flex-col justify-between border border-[#1A1713]/12 bg-[#FFFFFF] p-8 text-left transition-colors hover:border-[#2C4A3B] dark:border-[#FBF9F5]/12 dark:bg-[#171410] dark:hover:border-[#8FC7A9] cursor-pointer"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                    PATH {p.code}
                  </span>
                  <h2 className="mt-3 font-serif-editorial text-2xl font-semibold">
                    {p.role}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                    {p.need}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between gap-2 border-t border-[#1A1713]/10 pt-4 text-xs font-medium text-[#2C4A3B] dark:border-[#FBF9F5]/10 dark:text-[#8FC7A9]">
                  <span className="truncate">{p.recommendedRoute}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}
          </div>

          {/* Governance + Live Cooperation Inquiry Workbench */}
          <div className="grid gap-10 border-t border-[#1A1713]/12 pt-14 lg:grid-cols-12 dark:border-[#FBF9F5]/12">
            <div className="min-w-0 lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#787166] dark:text-[#9A9386]">
                  PROJECT GOVERNANCE · 实施主体与治理结构
                </p>
                <dl className="space-y-4 border-t border-[#1A1713]/10 pt-4 text-sm dark:border-[#FBF9F5]/10">
                  <div>
                    <dt className="text-xs text-[#787166] dark:text-[#9A9386]">项目投资主体</dt>
                    <dd className="mt-1 font-medium">九江市九派城乡发展集团</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#787166] dark:text-[#9A9386]">工艺规划与长效运营伙伴</dt>
                    <dd className="mt-1 font-medium">源裕兴能源 STE（Sino-Tao Energy）</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-4 border border-[#1A1713]/12 bg-[#FFFFFF] p-6 dark:border-[#FBF9F5]/12 dark:bg-[#171410]">
                <p className="font-mono-tabular text-[11px] text-[#787166] dark:text-[#9A9386]">
                  P10–P12 · 内部审议与尽调物理隔离区
                </p>
                <h2 className="font-serif-editorial text-lg font-semibold">
                  公开版不承载任何内部财务敏感底价
                </h2>
                <p className="text-xs leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  本项目财务测算模型（含 15% 高企税率、2044 年残值与设备询价单价）及 2,523 项原子底账仅限政企投委会与授权尽调专网访问。
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playDetent('switch');
                      onOpenReviewGate();
                    }}
                    className="inline-flex items-center gap-2 border border-[#1A1713]/20 bg-[#F8F7F4] px-4 py-2 text-xs font-medium hover:border-[#2C4A3B] dark:border-[#FBF9F5]/20 dark:bg-[#1D1914] cursor-pointer whitespace-nowrap"
                  >
                    <Lock className="h-3.5 w-3.5 text-[#B88B4A]" aria-hidden="true" />
                    <span>审议门禁说明</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playDetent('tick');
                      onChangeLang('en');
                      onNavigate('#/international');
                    }}
                    className="inline-flex items-center gap-2 bg-[#2C4A3B] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#1A1713] cursor-pointer whitespace-nowrap"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>P09 International</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">{renderInquiryWorkbench()}</div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================================
     PAGE P09 · INTERNATIONAL OVERVIEW (True English-First / Bilingual / JA)
     ========================================================================= */
  return (
    <section
      id="international"
      data-surface="light"
      className="bg-[#F8F7F4] py-14 text-[#1A1713] dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-14">
        {renderSubWingBar()}

        {/* Header + EN / 中文 / 日本語 Switcher + Dossier Export */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1A1713]/12 pb-10 dark:border-[#FBF9F5]/12">
          <div className="max-w-3xl">
            <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
              {copy.kicker}
            </p>
            <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div
              role="group"
              aria-label="国际概览语言切换"
              className="flex items-center border border-[#1A1713]/16 bg-[#FFFFFF] text-xs dark:border-[#FBF9F5]/16 dark:bg-[#171410]"
            >
              <span className="px-2.5 text-[#787166]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {(
                [
                  { id: 'en', label: 'English' },
                  { id: 'zh', label: '中文对照' },
                  { id: 'ja', label: '日本語' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playDetent('switch');
                    onChangeLang(item.id);
                  }}
                  aria-pressed={lang === item.id}
                  className={`px-3.5 py-2 font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    lang === item.id
                      ? 'bg-[#2C4A3B] text-[#FBF9F5]'
                      : 'text-[#534E46] hover:text-[#1A1713] dark:text-[#B5AEA1] dark:hover:text-[#FBF9F5]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleDownloadDossier(lang)}
                className="inline-flex items-center gap-1.5 border border-[#1A1713]/18 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium hover:border-[#2C4A3B] dark:border-[#FBF9F5]/18 dark:bg-[#171410] cursor-pointer whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-[#2C4A3B] dark:text-[#8FC7A9]" aria-hidden="true" />
                <span>{formCopy.downloadDossier}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playDetent('tick');
                  window.print();
                }}
                className="inline-flex items-center gap-1.5 border border-[#1A1713]/18 bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium hover:border-[#2C4A3B] dark:border-[#FBF9F5]/18 dark:bg-[#171410] cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{formCopy.printDossier}</span>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Column International Key Metrics */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.metrics.map((m) => (
            <div
              key={m.label}
              className="border border-[#1A1713]/12 bg-[#FFFFFF] p-6 dark:border-[#FBF9F5]/12 dark:bg-[#171410]"
            >
              <p className="text-xs text-[#787166] dark:text-[#9A9386]">{m.label}</p>
              <p className="mt-2.5 font-mono-tabular text-2xl font-semibold text-[#1A1713] dark:text-[#FBF9F5]">
                {m.value}
              </p>
              <p className="mt-2 text-xs text-[#534E46] dark:text-[#B5AEA1]">{m.note}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric Spread: Export Allocation + 7 Metric Products & Inquiry Desk */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-5 space-y-10">
            <dl className="grid grid-cols-1 gap-4 border-y border-[#1A1713]/12 py-5 text-xs sm:grid-cols-2 dark:border-[#FBF9F5]/12">
              <div>
                <dt className="text-[#787166] dark:text-[#9A9386]">{copy.sponsorLabel}</dt>
                <dd className="mt-1.5 font-medium">{copy.sponsorValue}</dd>
              </div>
              <div>
                <dt className="text-[#787166] dark:text-[#9A9386]">{copy.operatorLabel}</dt>
                <dd className="mt-1.5 font-medium">{copy.operatorValue}</dd>
              </div>
            </dl>

            <div>
              <h2 className="font-serif-editorial text-xl font-semibold">{copy.exportTitle}</h2>
              <p className="mt-1.5 text-xs text-[#787166] dark:text-[#9A9386]">{copy.exportDesc}</p>
              <div className="mt-5 space-y-5">
                {copy.exports.map((ex, i) => (
                  <div key={ex.market} className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs">
                      <span className="font-semibold">{ex.market}</span>
                      <span className="font-mono-tabular font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                        {ex.share}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1A1713]/10 dark:bg-[#FBF9F5]/12">
                      <div
                        className={i === 0 ? 'h-full bg-[#2C4A3B]' : i === 1 ? 'h-full bg-[#5AA27D]' : 'h-full bg-[#B88B4A]'}
                        style={{ width: i === 0 ? '68%' : i === 1 ? '24%' : '15%' }}
                      />
                    </div>
                    <p className="text-xs text-[#534E46] dark:text-[#B5AEA1]">{ex.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#1A1713]/12 pt-8 dark:border-[#FBF9F5]/12">
              <h2 className="font-serif-editorial text-xl font-semibold">{copy.productsTitle}</h2>
              <ul className="mt-4 divide-y divide-[#1A1713]/8 text-xs dark:divide-[#FBF9F5]/10">
                {copy.products.map((p) => (
                  <li key={p.code} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-medium">
                      <span className="mr-2 font-mono-tabular text-[#2C4A3B] dark:text-[#8FC7A9]">
                        {p.code}
                      </span>
                      {p.name}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#787166] dark:text-[#9A9386]">
                      {p.spec}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-serif-editorial text-xl font-semibold">{copy.pillarsTitle}</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {copy.pillars.map((pl) => (
                  <div
                    key={pl.code}
                    className="border border-[#1A1713]/12 bg-[#FFFFFF] p-6 dark:border-[#FBF9F5]/12 dark:bg-[#171410]"
                  >
                    <p className="font-mono-tabular text-[11px] font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                      {pl.code}
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-base font-semibold">
                      {pl.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#534E46] dark:text-[#B5AEA1]">
                      {pl.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {renderInquiryWorkbench()}
          </div>
        </div>
      </div>
    </section>
  );
};
