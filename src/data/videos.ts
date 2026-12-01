// 代表・川原拓馬の YouTube チャンネル「社長、その数字ヤバいです。」の動画。
// サイト内に埋め込む動画だけをここに登録する。uploadDate と duration は YouTube の動画ページの値。
// 公募回・年度で内容が古くなる動画（「第○回」「2025年版」など）は常設ページに埋め込まない。
export interface Video {
  title: string;
  description: string;
  uploadDate: string;
  duration: string;
}

export const CHANNEL_URL = 'https://www.youtube.com/@takuma_kawahara';
export const CHANNEL_NAME = '社長、その数字ヤバいです。川原拓馬';

export const videos: Record<string, Video> = {
  qSYON8hZzjo: {
    title: '数字の力であなたの会社は変わる！数字が苦手な社長でも今すぐ取り組める実践ノウハウを発信します。',
    description: '実際の経営改善事例や企業の数字を題材に、財務・経営管理・DXを使って、経営の問題と可能性を読み解くチャンネルの紹介です。',
    uploadDate: '2026-11-06T01:00:28-08:00',
    duration: 'PT5M19S',
  },
  CdypBjEhsiI: {
    title: '大赤字から黒字安定企業に！V字回復ノウハウ11選',
    description: '大赤字から黒字が安定する会社に立て直すための、再現性の高いV字回復のノウハウを11個に絞って解説します。',
    uploadDate: '2025-01-06T01:00:22-08:00',
    duration: 'PT32M29S',
  },
  '0IAMOP6r56w': {
    title: '【経営が劇的に変わる】キャッシュフロー経営',
    description: '経営者が知っておきたいキャッシュフロー経営を、基礎の基礎から解説します。',
    uploadDate: '2024-10-18T03:00:02-07:00',
    duration: 'PT34M38S',
  },
  yfL1tEcBN1I: {
    title: '値上げシミュレーション！　知らないとヤバい経営の超重要スキル',
    description: '物価高で迫られる価格の見直しを根拠をもって決めるために、エクセルでできる値上げのシミュレーション方法を解説します。',
    uploadDate: '2024-02-12T14:30:06-08:00',
    duration: 'PT13M58S',
  },
  WpbgLBnQAVE: {
    title: '【数字に弱い人は損をする！】努力が無駄にならないための強力かつシンプルな分析法',
    description: '変動費の考え方をもとに、どこに力を入れれば成果が一番上がるかを事前に見極めるシンプルな分析法を解説します。',
    uploadDate: '2024-09-27T03:24:59-07:00',
    duration: 'PT26M16S',
  },
  JYuV83zyfSI: {
    title: '大型補助金に採択されるために不可欠なこと',
    description: '補助金が広く浅い支援から大型・選抜型の支援に移るなかで、大型補助金に採択されるために欠かせないポイントを解説します。',
    uploadDate: '2025-09-29T17:39:14-07:00',
    duration: 'PT13M6S',
  },
  TJcmdIUDREk: {
    title: '【省力化補助金】これを見れば申請書が書ける！計画書のストーリー作り',
    description: '省力化補助金のカタログ注文型と一般型の違いと、審査で伝わる計画書のストーリーの作り方を解説します。',
    uploadDate: '2025-03-13T17:11:16-07:00',
    duration: 'PT26M55S',
  },
  '33IO7-iR96s': {
    title: '知らないと怖い「融資面談」の３つのポイントを元政府系銀行員が完全解説！',
    description: '融資面談に自信をもって臨むための3つのポイントを、政府系金融機関で法人営業と融資の審査を担当した経験から解説します。',
    uploadDate: '2023-10-05T01:50:10-07:00',
    duration: 'PT23M24S',
  },
  '77-Dy-kw4DE': {
    title: '知ってるだけで有利な融資を引き出せる！　金融機関の使い分け方　完全ガイド',
    description: '金融機関の種類ごとの違いと、どの金融機関とどう付き合うかを、2つのポイントに絞って解説します。',
    uploadDate: '2024-03-22T03:53:50-07:00',
    duration: 'PT31M3S',
  },
};
