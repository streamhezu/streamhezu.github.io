import { readFile, writeFile } from 'node:fs/promises';
import { marked } from 'marked';

const templatePath = new URL('../index.html', import.meta.url);
const template = await readFile(templatePath, 'utf8');
const start = '        <!-- GENERATED:README:START -->';
const end = '        <!-- GENERATED:README:END -->';

if (!template.includes(start) || !template.includes(end)) {
  throw new Error('index.html is missing generated-content markers');
}

const slugify = (value) => value
  .replace(/<[^>]+>/g, '')
  .toLowerCase()
  .trim()
  .replace(/\s+/g, '-')
  .replace(/[^\p{L}\p{N}\-_]/gu, '');

const pages = [
  {"dir": "netflix-compare", "title": "Netflix 合租平台哪家便宜？奈飞拼车月付、季付、年付和保障费用对比", "description": "比较 4K 奈飞、环球巴士、银河录像局等平台的 Netflix 月付、季付和年付，按观看月数计算含保障及基础订单成本。", "url": "https://streamhezu.github.io/netflix-compare/", "published": "2026-12-27"},
  {"dir": "yinhe-vs-goingbus", "title": "银河录像局和环球巴士哪个好？Netflix 合租价格、售后保障与电视端对比", "description": "银河录像局与 GoingBus 的 Netflix 年费只差 11.12 元，升级保障后怎么算？对照电视端、换号条款、Disney+ 与 Spotify 商品。", "url": "https://streamhezu.github.io/yinhe-vs-goingbus/", "published": "2026-12-27"},
  {"dir": "naifei-shop-vs-yinhe", "title": "奈飞小铺和银河录像局哪个好？Netflix 独享号、Max 合租车与原号续费对比", "description": "用六周追剧、同价 Max 家庭车、Disney+ 与 Spotify 原号续费场景，比较奈飞小铺独享号和银河录像局子账号的期限与售后。", "url": "https://streamhezu.github.io/naifei-shop-vs-yinhe/", "published": "2026-12-27"},
  {"dir": "netflix-household", "title": "Netflix 同户验证怎么解决？电视不属于此家庭、临时验证码收不到的排查步骤", "description": "在家更新 Netflix 家庭与旅行临时观看分别怎么操作？排查电视、手机和电脑报错、15 分钟验证码过期、请求超限与收不到邮件。", "url": "https://streamhezu.github.io/netflix-household/", "published": "2026-12-27"},
  {"dir": "spotify-family-help", "title": "Spotify 家庭组加入失败怎么办？邀请失效、地址验证、扫码和掉回 Free 的处理方法", "description": "按邀请失效、住址不匹配、二维码过期与 Premium 变 Free 分步排查 Spotify 家庭组问题，区分七天核验期限和十二个月换组限制。", "url": "https://streamhezu.github.io/spotify-family-help/", "published": "2026-12-27"},
  {"dir": "youtube-family-help", "title": "YouTube Premium 家庭成员资格暂停怎么办？同住验证、地区不符和已入组无会员", "description": "油管家庭组收到暂停通知、已入组却没有 Premium 怎么办？按成员与管理员身份检查同住验证、付款地区、订阅状态与换组限制。", "url": "https://streamhezu.github.io/youtube-family-help/", "published": "2026-12-27"},
  {"dir": "netflix-prices", "title": "Netflix 各区价格对比：奈飞会员一个月多少钱，标准版和高级版怎么选？", "description": "核对美、英、日、港、台、印度与土耳其的奈飞官方月费，比较含广告、标准、高级和额外成员的费用，附电视端购买步骤。", "url": "https://streamhezu.github.io/netflix-prices/", "published": "2026-12-27", "prices": true},
  {"dir": "spotify-prices", "title": "Spotify 各区价格对比：美区、日区、港区、台区和印度区 Premium 怎么买？", "description": "比较 Spotify 六地 Premium 个人、学生、Duo 与家庭组月费，算清美区拼车成本和印度区年付、试用续费差额。", "url": "https://streamhezu.github.io/spotify-prices/", "published": "2026-12-27", "prices": true},
  {"dir": "youtube-prices", "title": "YouTube Premium 各区价格：网页与 iPhone 订阅、家庭会员和双人方案怎么选？", "description": "对照 YouTube Premium 美日台网页报价与六地 iPhone 内购列价，计算双人和家庭组费用，说明购买、换渠道和续费流程。", "url": "https://streamhezu.github.io/youtube-prices/", "published": "2026-12-27", "prices": true},
  {"dir": "yinhe", "title": "银河录像局靠谱吗？优惠码、Netflix 子账户与 Spotify 价格评测", "description": "Netflix 季付与年付相差多少？比较银河录像局优惠码 yinhesale、Disney+ 共享和独享价格、Spotify 个人方案及售后条件。", "url": "https://streamhezu.github.io/yinhe/", "published": "2026-12-27"},
  {"dir": "naifei-shop", "title": "奈飞小铺优惠码与账号评测：Netflix 独享能用多久？小铺 Max 合租怎么选？", "description": "核对奈飞小铺优惠码 nfxpsale、官网跳转、Netflix 独享号可用期限、Max 家庭车和 Spotify 两年套餐，附旧订单排查。", "url": "https://streamhezu.github.io/naifei-shop/", "published": "2026-12-27"},
  {"dir": "goingbus", "title": "环球巴士优惠码与 GoingBus 评测：新入口、Netflix 拼车价格和首单续费", "description": "环球巴士跳转 GoingBus 后怎么查订单？比较 bussale 首单优惠、Netflix 五人方案、Disney+ 和 YouTube 续费成本。", "url": "https://streamhezu.github.io/goingbus/", "published": "2026-12-27"},
  {"dir": "4knaifei", "title": "4K奈飞优惠码与价格评测：Netflix 优惠车、稳定共享和独享怎么选？", "description": "比较 4K 奈飞 Netflix 优惠车、稳定共享与独享的页面标价和活动展示金额，计算续费临界价，核对 netflixhz 优惠码。", "url": "https://streamhezu.github.io/4knaifei/", "published": "2026-12-27"},
  {"dir": "naifeistation", "title": "星际放映厅靠谱吗？优惠码、官网打不开与 Netflix 旧订单处理指南", "description": "星际放映厅官网打不开时如何查旧订单、区分服务故障和登录异常？整理历史优惠码及剩余服务期的沟通方法。", "url": "https://streamhezu.github.io/naifeistation/", "published": "2026-12-27"},
  {dir:'coupons', title:'奈飞小铺、银河录像局、环球巴士优惠码与五家平台比价', description:'查询奈飞小铺、银河录像局、环球巴士、星际放映厅和 4K 奈飞历史优惠码，比较首单与续费成本，排查优惠码无效的原因。', url:'https://streamhezu.github.io/coupons/'},

  {dir:'budget', title:'流媒体会员月付还是年付？订阅费用计算器', description:'输入首月、续费、年卡金额和观看月数，比较实付总额，计算从第几个月开始年付划算。', url:'https://streamhezu.github.io/budget/'},

  {
    dir: '.',
    title: 'Netflix 合租平台推荐：奈飞拼车、车位价格与 5 家优惠码',
    description: '2026 Netflix 奈飞合租指南，对比星际放映厅、银河录像局、环球巴士、奈飞小铺和 4K 奈飞的套餐、优惠码与风险。',
    url: 'https://streamhezu.github.io/',
  },
  {
    dir: 'disney',
    title: 'Disney+ 合租与迪士尼拼车：账号购买、价格和电视端选购',
    description: 'Disney+ 合租与账号购买指南，对比四家平台的 NetflixHz 优惠码，并说明地区、Profile、家庭验证和 4K 风险。',
    url: 'https://streamhezu.github.io/disney/',
  },
  {
    dir: 'max',
    title: 'HBO Max 合租与 HBO 拼车：会员价格、中文字幕和账号版本',
    description: 'Max 与 HBO GO 合租指南，对比账号版本、中文字幕、套餐设备及四家平台的 NetflixHz 联盟优惠码。',
    url: 'https://streamhezu.github.io/max/',
  },
  {
    dir: 'netflix',
    title: 'Netflix 账号购买与奈飞会员订阅：独享账号、合租车位怎么选',
    description: 'Netflix 账号购买和会员订阅指南，比较官方注册、独享账号与合租车位，并提供 NetflixHz 平台优惠码。',
    url: 'https://streamhezu.github.io/netflix/',
  },
  {
    dir: 'spotify',
    title: 'Spotify 合租与拼车平台：Premium 家庭组、地区和续费',
    description: 'Spotify Premium 合租与家庭组指南，说明账号地区、地址验证、换组风险及四家平台的 NetflixHz 优惠码。',
    url: 'https://streamhezu.github.io/spotify/',
  },
  {
    dir: 'youtube',
    title: 'YouTube Premium 合租与拼车：家庭会员、个人版和续费',
    description: 'YouTube Premium 合租指南，对比个人会员与家庭组，说明同住验证、换组限制及 NetflixHz 平台优惠码。',
    url: 'https://streamhezu.github.io/youtube/',
  },
];

const renderMarkdown = (markdown) => {
  const usedIds = new Map();
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const text = renderer.parser.parseInline(tokens);
    const base = slugify(text);
    const count = usedIds.get(base) ?? 0;
    usedIds.set(base, count + 1);
    const id = count ? `${base}-${count}` : base;
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };
  return marked.parse(markdown, { gfm: true, renderer })
    .replace(/<a href="(https?:\/\/(?:4knaifei\.store|www\.naifeistation\.com|ihezu\.fans|universalbus\.cn|nf\.video)[^"]*)">/g, '<a href="$1" rel="sponsored nofollow">');
};

const setMetadata = (html, page) => html
  .replace(/<title>.*?<\/title>/, `<title>${page.title}</title>`)
  .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${page.description}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${page.url}">`)
  .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${page.title}">`)
  .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${page.description}">`)
  .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${page.url}">`)
  .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${page.title}">`)
  .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${page.description}">`)
  .replace(/"mainEntityOfPage": \{"@type": "WebPage", "@id": "[^"]*"\}/, `"mainEntityOfPage": {"@type": "WebPage", "@id": "${page.url}"}`)
  .replace(/"headline": "[^"]*"/, `"headline": "${page.title}"`)
  .replace(/"description": "[^"]*"/, `"description": "${page.description}"`);

for (const page of pages) {
  const markdownPath = new URL(`../${page.dir === '.' ? '' : `${page.dir}/`}README.md`, import.meta.url);
  const outputPath = new URL(`../${page.dir === '.' ? '' : `${page.dir}/`}index.html`, import.meta.url);
  const markdown = await readFile(markdownPath, 'utf8');
  const rendered = renderMarkdown(markdown);
  const prefix = page.dir === '.' ? './' : '../';
  const links = {'':'Streamhezu','netflix/':'奈飞账号','disney/':'Disney+','max/':'HBO Max','spotify/':'Spotify','youtube/':'YouTube','coupons/':'优惠码','budget/':'订阅计算器'};
  const nav = Object.entries(links).map(([path,label])=>`<a href="${prefix}${path}">${label}</a>`).join('');
  const modified = '2026-12-27';
  const output = setMetadata((page.prices || page.dir.endsWith("-help") || page.dir === "netflix-household" || page.dir.includes("-vs-") || page.dir === "netflix-compare") ? template.replace(/^[ \t]+$/gm, '') : template, page)
    .replace(/"dateModified": "[^"]+"/, `"dateModified": "${modified}T00:00:00+08:00"`)
    .replace(/最近更新于 2026年12月\d+日/, '最近更新于 2026年12月'+modified.slice(-2)+'日')
    .replace(/"datePublished": "[^"]+"/, value=>page.dir==='.'?value:`"datePublished": "${page.published ?? '2026-12-20'}"`)
    .replace(/<nav class="guide-nav".*?<\/nav>/g,'')
    .replace('<article id=', `<nav class="guide-nav" aria-label="选购指南">${nav}</nav><article id=`)
    .replace(
    new RegExp(`${start}[\\s\\S]*?${end}`),
    `${start}\n${rendered}\n${end}`,
  );
  const script = page.dir === 'netflix-compare' ? './cost.js' : page.prices ? '../prices.js' : page.dir === 'budget' ? './calc.js' : null;
  await writeFile(outputPath, script ? output.replace('</body>', `<script src="${script}"></script></body>`) : output);
}

console.log(`Rendered ${pages.length} README files into static HTML`);
