const axios = require('axios');
const readline = require('readline');
const crypto = require('crypto');

const COOKIE = 'fbsr_1862952583919182=PYo0OT13qNA08UOPGhyqbBxq46c1WOALGKkK8Kz7h1U.eyJ1c2VyX2lkIjoiMTIyMDkzNTgwMjMxNTg3Nzg3IiwiY29kZSI6IkFRSzRpM2xWNFRpRDUxcFN3OWhwSEZJLWYtWG14bGJPWDI4MFg0eFpIZ1FpaUlWT0N0MmZvX1phRmF4U0dwZXpVZDcxZkJSS2VyOXRFYVViR0Z4TlFfUy1LLWN0TFAzTzJraVY2U2Z6MXZCUjN1aVNZYVRKeGhTN0F4WXFpZHVmVFBkQ0pQTmMyYnMyNzdwWjBwcHZCOURkTnhkdXh1LXN2Z19wb2JfYnZpN29QOU53V1lPOTA1NFlURXFuZ0htWS1tYTdHdDVwb1NJTGFRZjFWWkNrNlZyS0FUYTdsYjRLNXBVdWp6ZjBHZmo2RHFlYmNpNVBOSFNDeDlKQWZCaGx5bTVmdmhLa1lCZWZmN0JIQ0lBTGYzeVZmYnY5RVd0UVpwQkdLQXZKc2g3bmF6TWdMZUJfbUlYdWdJZ29RaWlveV9UOHZXdi1Tb2hmd3U4bmI2YW4xV0ZYWDNLNGx1RHd5TDhyZzUyUzdqTERWdyIsImFsZ29yaXRobSI6IkhNQUMtU0hBMjU2IiwiaXNzdWVkX2F0IjoxNzk3NTIzODYzfQ;tt-target-idc-sign=oiWZuGjLAXaAaN1smAQC9H-2CmB65C6WWInZFg_lMtLz18JAAoprE1eHOVcsSCRfB-dK9yVqJr84vTyQvgpinpzQdAobolo56pMQJPwuA6lCTAADPWukdmgbmzzHrZOMIm6cTO4ljGJcjFScRYZ_KTpizpHCnIkg3AKMjxni4dbph6K-I0YOWaU4ESlstxaP4YLe4OZOlMAOXmnycgXk1VMHe_sAr399ZHr6gZElPKQjokx9t8lV0Vx7pX8u8yaB6sPR6PO4dPvBXCvHgjxKT19DTKJRleobYu1KhmK-8gKZxQV0MEpzygRGMk7ibnNcvlyjgybvkTpY7JkmQSX-2qQs3pKV3kRox0om1bjkDBlnGXqlFslhNWdmIdDflw-iprJwdTABENmbKCfI1RRQWGEepB5wWApUoVoNSFoH6lZf-51BynNc0i4op0fb6s3Zdv-Y0R0X8Uieax9UEBjr4q0ZwPMbV_RLez1NOfyJSX08-B1vJwHj5H2sIRI8jO;msToken=UNgmwMOYFOCCNdUszXtcJ7vAYWdAZbLrfAjLXYrxYz9qtd3TWwDOtf09_zunx3VxIApO7WAvRK6b4ez1GOg0IgAtKCwXHxEce-OGb4sZeIiWrrIA54JaT6f6TTGr8Tu96JM-ShRtOl5LRMkhVk_-lRUhQjbh;tt_session_tlb_tag=sttt%7C5%7CgGSwAZxheVYRekTAcDMbDv___OcKZo1aTmb59KnKGVcHKrOXHDjEEzZV2K846HysDBQ8s%3D;sid_guard=8064b0019c617956117a44c070331b0e%7C1797523867%7C15552000%7CTue%2C+15-Jun-2027+16%3A11%3A07+GMT;ttwid=1%7CVA2vz-5_Fr-FQLZno5WMXLLGbbY5TbVdsQeUsnTwoWA%7C1797525394%7C6149d31de1db52a95579910583f9789aadc25f7df5d406f4f405692f7917c065;store-country-code-src=uid;perf_feed_cache={%22expireTimestamp%22:1798128000000%2C%22itemIds%22:[%227694870002100473119%22%2C%227697766183465913607%22]};uid_tt=af05a5c63e8e272409ee267fa6b6c2cce194323fc662477080a8fe2b11c7d38f;store-country-sign=MEIEDBJnYVO5bch6eO-73QQgcsb6VmlhEVYSZ9if_72A1RXXfmk0LAEKLzMwF2HqHskEEPtaKQSoBA8bChT56EhlpBo;msToken=drf-lb14o9_z5tFl8fM1NKs17xnEUH1tSmSeCkf0BH3ZoDpxUD1opDE2iYD-tMoUbCqLJJvuAxWZRm2OjU7F3Lkqv9c91MXHuUe1LKt9DoyUkMFgZOh2r-H3syK2xdzleF3LcGknyE6_jB0v9xtBPN0hyBUq;store-idc=alisg;ssid_ucp_v1=1.0.1-KGM4NGMwZGI5N2U5ZTEzZTVmMTk0NTIxOWUwNmJmYmZmNTVjYmM3ODAKIQiBiKvw15WljWsQm5OQ2QYYswsgDDC3qerYBjgIQApIBBADGgNteTIiIDgwNjRiMDAxOWM2MTc5NTYxMTdhNDRjMDcwMzMxYjBlMk4KIHks1Lq9Vv1wGSC1ZCAjkDSKE6OMz22dQNOvx-1QnSKaEiBVTYMN76Us-EYUursVwK8-R7fASheV2z0i5H_XrT09ihgEIgZ0aWt0b2s;tiktok_webapp_theme=light;cmpl_token=AgQYAPOg_hfkTtK7JHoK9jgdOPFFkClKX7-XK2Cqur8;fbm_1862952583919182=base_domain=.www.tiktok.com;last_login_method=facebook;multi_sids=7717644384317654017%3A8064b0019c617956117a44c070331b0e;odin_tt=dd0a57343f733d6129154fe92554b4444eebaa6940013301bf47815449bc9da7718184f5b05581fd4fc9480a8de35ae37af39206328d0a4ba9d63c2995bf7dc27a38f173aef176a51fff0153db34de1f;passport_auth_status=696c0306469e7e9c654674ef6f7ee175%2C;passport_auth_status_ss=696c0306469e7e9c654674ef6f7ee175%2C;sessionid=8064b0019c617956117a44c070331b0e;sessionid_ss=8064b0019c617956117a44c070331b0e;sid_tt=8064b0019c617956117a44c070331b0e;sid_ucp_v1=1.0.1-KGM4NGMwZGI5N2U5ZTEzZTVmMTk0NTIxOWUwNmJmYmZmNTVjYmM3ODAKIQiBiKvw15WljWsQm5OQ2QYYswsgDDC3qerYBjgIQApIBBADGgNteTIiIDgwNjRiMDAxOWM2MTc5NTYxMTdhNDRjMDcwMzMxYjBlMk4KIHks1Lq9Vv1wGSC1ZCAjkDSKE6OMz22dQNOvx-1QnSKaEiBVTYMN76Us-EYUursVwK8-R7fASheV2z0i5H_XrT09ihgEIgZ0aWt0b2s;store-country-code=id;tiktok_webapp_theme_source=light;tt-target-idc=alisg;tt_chain_token=gVf4YrclVXhU6+OVBXv9Yg==;tt_csrf_token=2yxVol8s-8M-n5iPnAESy2DHJDUli8errFbI;uid_tt_ss=af05a5c63e8e272409ee267fa6b6c2cce194323fc662477080a8fe2b11c7d38f';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ALPHABET = 'Dkdpgh4ZKsQB80/Mfvw36XI1R25-WUAlEi7NLboqYTOPuzmFjJnryx9HVGcaStCe';
const md5 = s => crypto.createHash('md5').update(s).digest('hex');

// ═══════════════════════════════════════════════════════════════
// COUNTRIES (code → name + phone)
// ═══════════════════════════════════════════════════════════════
const COUNTRIES = {
  AL:['Albania',355],DZ:['Algeria',213],AF:['Afghanistan',93],AR:['Argentina',54],AE:['United Arab Emirates',971],
  AW:['Aruba',297],OM:['Oman',968],AZ:['Azerbaijan',994],EG:['Egypt',20],ET:['Ethiopia',251],
  IE:['Ireland',353],EE:['Estonia',372],AD:['Andorra',376],AO:['Angola',244],AI:['Anguilla',1264],
  AG:['Antigua',1268],AT:['Austria',43],AU:['Australia',61],MO:['Macau',853],BB:['Barbados',1246],
  PG:['Papua New Guinea',675],BS:['The Bahamas',1242],PK:['Pakistan',92],PY:['Paraguay',595],PS:['Palestine',970],
  BH:['Bahrain',973],PA:['Panama',507],BR:['Brazil',55],BY:['Belarus',375],BM:['Bermuda',1441],
  BG:['Bulgaria',359],MP:['Northern Mariana Islands',1670],BJ:['Benin',229],BE:['Belgium',32],IS:['Iceland',354],
  PR:['Puerto Rico',1],PL:['Poland',48],BA:['Bosnia and Herzegovina',387],BO:['Bolivia',591],BZ:['Belize',501],
  PW:['Palau',680],BW:['Botswana',267],BT:['Bhutan',975],BF:['Burkina Faso',226],BI:['Burundi',257],
  KP:['North Korea',850],GQ:['Equatorial Guinea',240],DK:['Denmark',45],TL:['Timor-Leste',670],TG:['Togo',228],
  DM:['Dominica',1767],DO:['Dominican Republic',1809],RU:['Russia',7],EC:['Ecuador',593],ER:['Eritrea',291],
  FO:['Faroe Islands',298],PF:['French Polynesia',689],GF:['French Guiana',594],PM:['Saint Pierre and Miquelon',508],
  VA:['Vatican City',39],PH:['Philippines',63],FJ:['Fiji',679],FI:['Finland',358],CV:['Cape Verde',238],
  FK:['Falkland Islands',500],GM:['The Gambia',220],CG:['Republic of the Congo',242],CD:['Democratic Republic of the Congo',243],
  CO:['Colombia',57],CR:['Costa Rica',506],GD:['Grenada',1473],GL:['Greenland',299],GE:['Georgia',995],
  GG:['Guernsey',44],CU:['Cuba',53],GP:['Guadeloupe',590],GU:['Guam',1671],GY:['Guyana',592],
  KZ:['Kazakhstan',7],HT:['Haiti',509],KR:['South Korea',82],NL:['Netherlands',31],BQ:['Bonaire, Sint Eustatius and Saba',599],
  ME:['Montenegro',382],HN:['Honduras',504],KI:['Kiribati',686],DJ:['Djibouti',253],KG:['Kyrgyzstan',996],
  GN:['Guinea',224],GW:['Guinea-Bissau',245],GH:['Ghana',233],GA:['Gabon',241],KH:['Cambodia',855],
  CZ:['Czech Republic',420],ZW:['Zimbabwe',263],CM:['Cameroon',237],QA:['Qatar',974],KY:['Cayman Islands',1345],
  KM:['Comoros',269],XK:['Kosovo',381],CI:["Côte d'Ivoire",225],KW:['Kuwait',965],HR:['Croatia',385],
  KE:['Kenya',254],CK:['Cook Islands',682],CW:['Curaçao',599],LV:['Latvia',371],LS:['Lesotho',266],
  LA:['Laos',856],LB:['Lebanon',961],LT:['Lithuania',370],LR:['Liberia',231],LY:['Libya',218],
  LI:['Liechtenstein',423],RE:['Réunion',262],LU:['Luxembourg',352],RW:['Rwanda',250],RO:['Romania',40],
  MG:['Madagascar',261],IM:['Isle Of Man',44],MV:['Maldives',960],MT:['Malta',356],MW:['Malawi',265],
  MY:['Malaysia',60],ML:['Mali',223],MK:['Macedonia',389],MH:['Marshall Islands',692],MQ:['Martinique',596],
  YT:['Mayotte',262],MU:['Mauritius',230],MR:['Mauritania',222],AS:['American Samoa',1684],VI:['US Virgin Islands',1340],
  MN:['Mongolia',976],MS:['Montserrat',1664],BD:['Bangladesh',880],PE:['Peru',51],FM:['Federated States of Micronesia',691],
  MM:['Myanmar',95],MD:['Moldova',373],MA:['Morocco',212],MC:['Monaco',377],MZ:['Mozambique',258],
  MX:['Mexico',52],NA:['Namibia',264],ZA:['South Africa',27],SS:['South Sudan',211],NR:['Nauru',674],
  NI:['Nicaragua',505],NP:['Nepal',977],NE:['Niger',227],NG:['Nigeria',234],NU:['Niue',683],
  NO:['Norway',47],NF:['Norfolk Island',672],PT:['Portugal',351],JP:['Japan',81],SE:['Sweden',46],
  SV:['El Salvador',503],WS:['Samoa',685],RS:['Serbia',381],SL:['Sierra Leone',232],SN:['Senegal',221],
  CY:['Cyprus',357],SC:['Seychelles',248],SA:['Saudi Arabia',966],BL:['Saint Barthélemy',590],ST:['Sao Tome and Principe',239],
  SH:['Saint Helena',290],KN:['Saint Kitts and Nevis',1869],LC:['Saint Lucia',1758],MF:['Saint Martin',590],
  SX:['Sint Maarten',599],SM:['San Marino',378],VC:['Saint Vincent and the Grenadines',1784],LK:['Sri Lanka',94],
  SK:['Slovakia',421],SI:['Slovenia',386],SZ:['Swaziland',268],SD:['Sudan',249],SR:['Suriname',597],
  SB:['Solomon Islands',677],SO:['Somalia',252],TJ:['Tajikistan',992],TW:['Taiwan',886],TH:['Thailand',66],
  TZ:['Tanzania',255],TO:['Tonga',676],TC:['Turks and Caicos Islands',1649],TT:['Trinidad and Tobago',1868],
  TN:['Tunisia',216],TV:['Tuvalu',688],TR:['Turkey',90],TM:['Turkmenistan',993],TK:['Tokelau',690],
  WF:['Wallis and Futuna',681],VU:['Vanuatu',678],GT:['Guatemala',502],VE:['Venezuela',58],BN:['Brunei',673],
  UG:['Uganda',256],UA:['Ukraine',380],UY:['Uruguay',598],UZ:['Uzbekistan',998],GR:['Greece',30],
  ES:['Spain',34],EH:['Western Sahara',212],HK:['Hong Kong',852],SG:['Singapore',65],NC:['New Caledonia',687],
  NZ:['New Zealand',64],HU:['Hungary',36],SY:['Syria',963],JM:['Jamaica',1876],AM:['Armenia',374],
  YE:['Yemen',967],IQ:['Iraq',964],IR:['Iran',98],IL:['Israel',972],IT:['Italy',39],
  IN:['India',91],ID:['Indonesia',62],VG:['British Virgin Islands',1284],IO:['British Indian Ocean Territory',246],
  JO:['Jordan',962],VN:['Vietnam',84],ZM:['Zambia',260],JE:['Jersey',44],TD:['Chad',235],
  GI:['Gibraltar',350],CL:['Chile',56],CF:['Central African Republic',236],CN:['China',86],US:['United States',1],
  CA:['Canada',1],CH:['Switzerland',41],GB:['United Kingdom',44],FR:['France',33],DE:['Germany',49],
};

function countryName(code) {
  const c = COUNTRIES[code];
  return c ? c[0] : code;
}

// ═══════════════════════════════════════════════════════════════
// PROTON NODES (dari server list lo, 12 node)
// ═══════════════════════════════════════════════════════════════
const PROTON_NODES = [
  { name:'NO#17',      country:'NO', city:'Oslo',      domain:'no-17.protonvpn.net',     exitIP:'91.219.215.155', load:8,  tier:1 },
  { name:'NL-FREE#11', country:'NL', city:null,        domain:'nl-free-11.protonvpn.com',exitIP:'185.107.95.226', load:93, tier:0 },
  { name:'US-FL#18',   country:'US', city:'Miami',     domain:'us-fl-17.protonvpn.net',  exitIP:'45.87.214.196',  load:34, tier:1 },
  { name:'AU#38',      country:'AU', city:'Adelaide',  domain:'au-38.protonvpn.com',     exitIP:'116.206.231.188',load:69, tier:2 },
  { name:'US-FL#9',    country:'US', city:'Miami',     domain:'us-fl-09.protonvpn.com',  exitIP:'37.120.215.227', load:9,  tier:1 },
  { name:'MX#8',       country:'MX', city:'Chiapas',   domain:'node-mx-01.protonvpn.net',exitIP:'191.96.145.246', load:10, tier:2 },
  { name:'AU#26',      country:'AU', city:'Sydney',    domain:'au-26.protonvpn.com',     exitIP:'137.59.253.57',  load:58, tier:2 },
  { name:'US-FL#46',   country:'US', city:'Miami',     domain:'node-us-102.protonvpn.net',exitIP:'89.38.227.140',load:31, tier:2 },
  { name:'NL#44',      country:'NL', city:'Amsterdam', domain:'nl-44.protonvpn.com',     exitIP:'190.2.132.136',  load:15, tier:2 },
  { name:'US-WA#16',   country:'US', city:'Seattle',   domain:'us-wa-16.protonvpn.com',  exitIP:'199.187.211.107',load:35, tier:2 },
];

function findNode(countryCode) {
  const matches = PROTON_NODES.filter(n => n.country === countryCode);
  if (!matches.length) return null;
  // pilih load paling rendah
  return matches.sort((a, b) => a.load - b.load)[0];
}

// ═══════════════════════════════════════════════════════════════
// CORE
// ═══════════════════════════════════════════════════════════════
function rc4(key, data) {
  const s = Array.from({ length: 256 }, (_, i) => i);
  let j = 0;
  for (let i = 0; i < 256; i++) { j = (j + s[i] + key[i % key.length]) & 0xff; [s[i], s[j]] = [s[j], s[i]]; }
  let i = 0; j = 0;
  const out = Buffer.alloc(data.length);
  for (let k = 0; k < data.length; k++) {
    i = (i + 1) & 0xff; j = (j + s[i]) & 0xff; [s[i], s[j]] = [s[j], s[i]];
    out[k] = data[k] ^ s[(s[i] + s[j]) & 0xff];
  }
  return out;
}

function b64(buf) {
  let out = '';
  for (let i = 0; i < buf.length; i += 3) {
    const b0 = buf[i], b1 = i + 1 < buf.length ? buf[i + 1] : 0, b2 = i + 2 < buf.length ? buf[i + 2] : 0;
    out += ALPHABET[b0 >> 2] + ALPHABET[((b0 & 3) << 4) | (b1 >> 4)];
    if (i + 1 < buf.length) out += ALPHABET[((b1 & 15) << 2) | (b2 >> 6)];
    if (i + 2 < buf.length) out += ALPHABET[b2 & 63];
  }
  return out;
}

function xbogus(query, ua) {
  const qh = md5(md5(query));
  const uaH = md5(md5(b64(rc4([0, 1, 14], Buffer.from(ua)))));
  const ts = Math.floor(Date.now() / 1000);
  const magic = 536919696;
  const salt = Buffer.from([
    ts & 0xff, (ts >> 8) & 0xff, (ts >> 16) & 0xff, (ts >> 24) & 0xff,
    magic & 0xff, (magic >> 8) & 0xff, (magic >> 16) & 0xff, (magic >> 24) & 0xff,
    ...qh.match(/../g).map(h => parseInt(h, 16)),
    ...uaH.match(/../g).map(h => parseInt(h, 16)),
  ]);
  return b64(Buffer.concat([Buffer.from([0x02, 0xff]), rc4([255], salt)]));
}

const COOKIE_MSTOKENS = [...COOKIE.matchAll(/msToken=([^;]+)/g)].map(m => m[1]);
function getMsToken() {
  if (COOKIE_MSTOKENS.length) return COOKIE_MSTOKENS[Math.floor(Math.random() * COOKIE_MSTOKENS.length)];
  const c = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let s = ''; for (let i = 0; i < 107; i++) s += c[Math.floor(Math.random() * c.length)]; return s;
}

const VERIFY_FP = 'verify_6f8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c_1';

// current region — di-set dari checkVPN
let CURRENT_REGION = 'ID';
let CURRENT_COUNTRY = 'ID';

function baseParams(extra = {}) {
  return {
    aid: '1988', app_name: 'tiktok_web', device_platform: 'web_pc',
    app_language: 'en', browser_language: 'en', browser_name: 'Mozilla',
    browser_online: 'true', browser_platform: 'Win32', cookie_enabled: 'true',
    screen_height: '1080', screen_width: '1920', os: 'windows',
    priority_region: CURRENT_REGION, ...extra,
  };
}

const headers = (username) => ({
  'User-Agent': UA, 'Cookie': COOKIE,
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'en-US,en;q=0.9,id;q=0.8',
  'Referer': username ? `https://www.tiktok.com/@${username}/live` : 'https://www.tiktok.com/',
  'Origin': 'https://www.tiktok.com',
  'Sec-Fetch-Dest': 'empty', 'Sec-Fetch-Mode': 'cors', 'Sec-Fetch-Site': 'same-site',
  'sec-ch-ua': '"Chromium";v="131", "Not_A Brand";v="24"',
  'sec-ch-ua-mobile': '?0', 'sec-ch-ua-platform': '"Windows"',
});

// ═══════════════════════════════════════════════════════════════
// VPN / IP CHECK
// ═══════════════════════════════════════════════════════════════
async function checkVPN() {
  try {
    const res = await axios.get('https://ipinfo.io/json', { timeout: 8000 });
    const d = res.data || {};
    const org = (d.org || '').toLowerCase();
    const isProton = org.includes('proton') || org.includes('m247') || org.includes('datacamp');
    const isVPN = isProton || /vpn|hosting|server|cloud|data center|datacenter/.test(org);
    const cc = (d.country || 'ID').toUpperCase();
    return {
      ip: d.ip || '?', country: cc, city: d.city || '?', org: d.org || '?',
      isProton, isVPN, ok: true,
    };
  } catch (err) {
    return { ip: '?', country: 'ID', city: '?', org: '?', isProton: false, isVPN: false, ok: false, err: err.message };
  }
}

// ═══════════════════════════════════════════════════════════════
// BANNER
// ═══════════════════════════════════════════════════════════════
function banner() {
  const B = 'DGXOENHOZOOMD';
  const line = '═'.repeat(58);
  console.log('\n' + line);
  console.log('  ' + B.split('').join(' '));
  console.log('  ' + B);
  console.log('  ' + line);
  console.log('  TikTok LIVE Report — VPN Guard Edition v5');
  console.log('  ' + line + '\n');
}

// ═══════════════════════════════════════════════════════════════
// STATUS BAR
// ═══════════════════════════════════════════════════════════════
let statusWritten = false;
const counters = { total: 0, ok: 0, fail: 0, ban: 'BELUM', last: '-', lastMsg: '' };

function drawStatus() {
  const bar1 = `\x1b[2K[REPORT] total=${String(counters.total).padStart(5,'0')}  ok=${String(counters.ok).padStart(5,'0')}  fail=${String(counters.fail).padStart(5,'0')}  last=${counters.last}`;
  const bar2 = `\x1b[2K${'─'.repeat(64)}\n\x1b[2K[HASILBANLIVE] ${counters.ban}  |  ${counters.lastMsg}`;
  process.stdout.write(`${bar1}\n${bar2}\x1b[2A`);
  statusWritten = true;
}

function logAbove(line) {
  if (statusWritten) process.stdout.write('\x1b[2A\r\x1b[2K\n\x1b[2K\r');
  process.stdout.write(line + '\n');
  drawStatus();
}

// ═══════════════════════════════════════════════════════════════
// TIKTOK API
// ═══════════════════════════════════════════════════════════════
async function getRoom(username) {
  const qs = new URLSearchParams(baseParams({ uniqueId: username, sourceType: '54', staleTime: '600000', msToken: getMsToken(), verifyFp: VERIFY_FP })).toString();
  const res = await axios.get(`https://www.tiktok.com/api-live/user/room/?${qs}&X-Bogus=${xbogus(qs, UA)}`, { headers: headers(username), timeout: 15000, validateStatus: () => true });
  const d = res.data?.data || res.data;
  const user = d?.user || d?.data?.user;
  const live = d?.liveRoom || d?.data?.liveRoom;
  return { roomId: user?.roomId || live?.roomId, status: live?.status ?? user?.status, secUid: user?.secUid, viewers: live?.liveRoomStats?.userCount ?? null };
}

async function fetchLiveReasons(roomId, username) {
  const qs = new URLSearchParams(baseParams({ target_type: 'live', report_type: 'live', object_id: roomId, reason_source: 'report', msToken: getMsToken(), verifyFp: VERIFY_FP })).toString();
  const res = await axios.get(`https://www.tiktok.com/aweme/v1/report/reason/list/?${qs}&X-Bogus=${xbogus(qs, UA)}`, { headers: headers(username), timeout: 15000, validateStatus: () => true });
  return res.data?.reason_list || res.data?.data?.reason_list || [];
}

async function submitReport(roomId, reasonId, secUid, username) {
  const qs = new URLSearchParams(baseParams({ object_id: roomId, target_type: 'live', report_type: 'live', reason_id: String(reasonId), additional_info: '', sec_uid: secUid || '', msToken: getMsToken(), verifyFp: VERIFY_FP })).toString();
  const res = await axios.post(`https://www.tiktok.com/aweme/v1/report/submit/?${qs}&X-Bogus=${xbogus(qs, UA)}`, null, { headers: { ...headers(username), 'Content-Type': 'application/x-www-form-urlencoded' }, timeout: 10000, validateStatus: () => true });
  const sc = res.data?.status_code;
  const msg = res.data?.status_msg || res.data?.errMsg || '';
  return { ok: res.status === 200 && (sc === 0 || sc === undefined), http: res.status, sc, msg };
}

function pickReason(reasons, keyword) {
  const kw = (keyword || '').toLowerCase();
  const match = reasons.find(r => {
    const t = (r.reason_text || '').toLowerCase();
    return kw && (t.includes(kw) || kw.includes(t));
  });
  return match || reasons.find(r => /spam|other/i.test(r.reason_text || '')) || reasons[reasons.length - 1];
}

const FALLBACK = [
  { reason_id: 13, reason_text: 'Underage' },
  { reason_id: 14, reason_text: 'Sexual content' },
  { reason_id: 15, reason_text: 'Violence' },
  { reason_id: 16, reason_text: 'Illegal activity' },
  { reason_id: 17, reason_text: 'Spam / Other' },
];

// ═══════════════════════════════════════════════════════════════
// REPORT FLOW
// ═══════════════════════════════════════════════════════════════
async function runReport() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = q => new Promise(r => rl.question(q, a => r(a.trim())));

  const url = await ask('LIVE URL > ');
  const m = url.match(/@([^\/\?]+)/);
  if (!m) { console.error('no username'); rl.close(); return; }
  const username = m[1];

  const room = await getRoom(username);
  if (!room.roomId) { console.error('roomId null — stream offline'); rl.close(); return; }
  console.log(`[room] ${room.roomId} | status=${room.status} | viewers=${room.viewers}`);

  let reasons = await fetchLiveReasons(room.roomId, username);
  if (!reasons.length) { console.log('[WARN] fallback reasons'); reasons = FALLBACK; }
  console.log('[reasons]', reasons.map(r => `${r.reason_id}:${r.reason_text}`).slice(0, 8).join(' | '));

  const kw = await ask('Reason keyword (e.g. sexual, spam, violence) > ');
  const target = pickReason(reasons, kw);
  console.log(`[target] reason_id=${target.reason_id} (${target.reason_text})`);
  rl.close();

  drawStatus();

  for (let i = 0; i < 3; i++) {
    (async () => {
      while (true) {
        counters.total++;
        const r = await submitReport(room.roomId, target.reason_id, room.secUid, username);
        if (r.ok) counters.ok++; else counters.fail++;
        counters.last = r.ok ? 'ok' : 'fail';
        counters.lastMsg = r.msg || `sc=${r.sc}`;
        logAbove(`#${counters.total} ${r.ok?'OK ':'FAIL'} reason=${target.reason_id} http=${r.http} sc=${r.sc} msg=${r.msg}`);
        await new Promise(x => setTimeout(x, 1000 + Math.random() * 500));
      }
    })();
  }

  (async () => {
    while (true) {
      await new Promise(x => setTimeout(x, 2000));
      try {
        const r = await getRoom(username);
        if (!r.roomId || r.status !== 2) {
          counters.ban = 'BAN ✓ (stream off)';
          process.stdout.write('\x1b[2A\r'); drawStatus();
          console.log('\n[!] LIVE OFF — stop reporting.');
          process.exit(0);
        }
        counters.ban = `LIVE (status=${r.status}, viewers=${r.viewers ?? '?'})`;
      } catch { counters.ban = 'UNKNOWN'; }
      process.stdout.write('\x1b[2A\r'); drawStatus();
    }
  })();
}

// ═══════════════════════════════════════════════════════════════
// MENU
// ═══════════════════════════════════════════════════════════════
(async () => {
  banner();

  const vpn = await checkVPN();
  CURRENT_COUNTRY = vpn.country;
  // priority_region pakai country IP kalau ada di COUNTRIES, fallback ID
  CURRENT_REGION = COUNTRIES[vpn.country] ? vpn.country : 'ID';

  const vpnLabel = vpn.isProton ? 'PROTON VPN ✓'
    : vpn.isVPN ? 'VPN / HOSTING DETECTED'
    : vpn.ok ? 'NO VPN' : 'VPN CHECK FAILED';

  const node = findNode(vpn.country);
  const nodeLine = node
    ? `${node.name} — ${node.city || countryName(node.country)} — exit ${node.exitIP} — load ${node.load}%`
    : `tidak ada node Proton untuk ${vpn.country} (${countryName(vpn.country)}) di list lo`;

  console.log('  ┌─ NETWORK ─────────────────────────────────────────────────┐');
  console.log(`  │ IP         : ${vpn.ip}`);
  console.log(`  │ COUNTRY    : ${vpn.country} — ${countryName(vpn.country)}${vpn.city !== '?' ? ' / ' + vpn.city : ''}`);
  console.log(`  │ ORG        : ${(vpn.org || '?').slice(0, 48)}`);
  console.log(`  │ VPN        : ${vpnLabel}`);
  console.log(`  │ REGION     : priority_region=${CURRENT_REGION}  (dari IP lo)`);
  console.log(`  │ PROTON NODE: ${nodeLine}`);
  console.log('  └───────────────────────────────────────────────────────────┘\n');

  if (!vpn.ok) console.log('  [WARN] VPN check gagal — lanjut tanpa info VPN.\n');

  console.log('  ┌─ MENU ────────────────────────────────────────────────────┐');
  console.log('  │ 1. Report LIVE streaming                                  │');
  console.log('  └───────────────────────────────────────────────────────────┘\n');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const ask = q => new Promise(r => rl.question(q, a => r(a.trim())));
  const choice = await ask('Pilih menu [1] > ');
  rl.close();

  if (choice === '1' || choice === '') await runReport();
  else console.log('Menu tidak ada.');
})();
