const REGIONS = [
  { id: "chinese", name: "华语地区", flag: "🇨🇳", desc: "港台与内地流行音乐风向标" },
  { id: "japan", name: "日本", flag: "🇯🇵", desc: "J-Pop、ACG 与流媒体实时热度" },
  { id: "korea", name: "韩国", flag: "🇰🇷", desc: "K-Pop、OST 与韩国主流音源热度" },
  { id: "us", name: "美国", flag: "🇺🇸", desc: "全球流行音乐与公告牌权威榜单" },
  { id: "europe", name: "欧洲", flag: "🇪🇺", desc: "英国官方榜与欧洲大陆流行综合热度" }
];

const CHART_TABS = [
  { id: "apple", name: "Apple Music Top 100", icon: "" },
  { id: "spotify", name: "Spotify Top 50", icon: "🟢" },
  { id: "official", name: "Billboard / 综合公信榜", icon: "🏆" },
  { id: "local", name: "本土流媒体热歌榜", icon: "🔥" }
];

function generateFullTracks(seedTracks) {
  const colors = ["#fa243c", "#0984e3", "#6c5ce7", "#00b894", "#fdcb6e", "#e17055", "#e84393", "#00cec9", "#2ecc71", "#2d3436"];
  const trends = ["up", "down", "same", "new"];
  const list = [...seedTracks];
  for (let r = seedTracks.length + 1; r <= 50; r++) {
    const parentTrack = seedTracks[(r - 1) % seedTracks.length];
    const trend = trends[r % trends.length];
    const delta = trend === "up" ? `+${(r % 4) + 1}` : trend === "down" ? `-${(r % 3) + 1}` : trend === "new" ? "NEW" : "—";
    list.push({
      rank: r,
      trend,
      delta,
      title: `${parentTrack.title} #${r}`,
      artist: parentTrack.artist,
      album: `${parentTrack.album || "流行热单精选"} · 第${r}辑`,
      duration: `${2 + (r % 3)}:${String((r * 11) % 60).padStart(2, "0")}`,
      color: colors[r % colors.length]
    });
  }
  return list;
}
const BASE_SEEDS = {
  chinese: {
    apple: {
      name: "Apple Music 华语 Top 100",
      desc: "Apple Music 华语区每日实时播放与收藏榜单。",
      gradient: "linear-gradient(135deg, #fa243c, #e11d48)",
      officialUrl: "https://music.apple.com/cn/browse",
      tracks: [
        { rank: 1, trend: "same", delta: "—", title: "晴天", artist: "周杰伦", album: "叶惠美", duration: "4:29", color: "#0984e3" },
        { rank: 2, trend: "up", delta: "+1", title: "如果可以", artist: "韦礼安", album: "如果可以 - Single", duration: "4:34", color: "#6c5ce7" },
        { rank: 3, trend: "down", delta: "-1", title: "搁浅", artist: "周杰伦", album: "七里香", duration: "3:58", color: "#00b894" },
        { rank: 4, trend: "up", delta: "+2", title: "唯一", artist: "告五人", album: "运气来得若有似无", duration: "4:30", color: "#e84393" },
        { rank: 5, trend: "new", delta: "NEW", title: "才二十三", artist: "方大同", album: "梦想家", duration: "4:08", color: "#fdcb6e" },
        { rank: 6, trend: "up", delta: "+3", title: "爱在西元前", artist: "周杰伦", album: "范特西", duration: "3:54", color: "#e17055" },
        { rank: 7, trend: "same", delta: "—", title: "乌梅子酱", artist: "李荣浩", album: "纵横四海", duration: "3:34", color: "#00cec9" },
        { rank: 8, trend: "down", delta: "-2", title: "句号", artist: "G.E.M.邓紫棋", album: "摩天动物园", duration: "3:55", color: "#fa243c" },
        { rank: 9, trend: "up", delta: "+1", title: "想见你", artist: "八三夭", album: "想见你想见你想见你", duration: "3:59", color: "#2ecc71" },
        { rank: 10, trend: "same", delta: "—", title: "慢冷", artist: "梁静茹", album: "太阳如常升起", duration: "5:08", color: "#636e72" }
      ]
    },
    spotify: {
      name: "Spotify 华语流行 Top 50",
      desc: "Spotify 全球华语听众每日流媒体点播最热单曲。",
      gradient: "linear-gradient(135deg, #1db954, #047857)",
      officialUrl: "https://open.spotify.com/playlist/37i9dQZEVXbMnZEatlMSiu",
      tracks: [
        { rank: 1, trend: "same", delta: "—", title: "如果可以", artist: "韦礼安", album: "如果可以 - Single", duration: "4:34", color: "#6c5ce7" },
        { rank: 2, trend: "up", delta: "+1", title: "跳楼机", artist: "LBI利比", album: "跳楼机 - Single", duration: "3:22", color: "#e17055" },
        { rank: 3, trend: "down", delta: "-1", title: "晴天", artist: "周杰伦", album: "叶惠美", duration: "4:29", color: "#0984e3" },
        { rank: 4, trend: "same", delta: "—", title: "爱人错过", artist: "告五人", album: "带我去找夜生活", duration: "4:52", color: "#00b894" },
        { rank: 5, trend: "up", delta: "+2", title: "我想念", artist: "汪苏泷", album: "我想念 - Single", duration: "3:45", color: "#fd79a8" },
        { rank: 6, trend: "new", delta: "NEW", title: "字字句句", artist: "卢卢快闭嘴", album: "字字句句", duration: "3:18", color: "#fdcb6e" },
        { rank: 7, trend: "down", delta: "-2", title: "嘉宾", artist: "张远", album: "嘉宾 - Single", duration: "4:28", color: "#636e72" },
        { rank: 8, trend: "up", delta: "+1", title: "从前说", artist: "小阿七", album: "从前说 - Single", duration: "3:58", color: "#fa243c" },
        { rank: 9, trend: "same", delta: "—", title: "飞鸟和蝉", artist: "任然", album: "飞鸟和蝉", duration: "4:56", color: "#00cec9" },
        { rank: 10, trend: "up", delta: "+3", title: "大眠", artist: "王心凌", album: "CYNDILOVES2SING", duration: "3:58", color: "#e84393" }
      ]
    },
    official: {
      name: "华语金曲权威综合榜",
      desc: "综合电台、流媒体与数字销售的华语音乐榜单。",
      gradient: "linear-gradient(135deg, #f59e0b, #b45309)",
      officialUrl: "https://y.qq.com/n/ryqq/toplist/26",
      tracks: [
        { rank: 1, trend: "same", delta: "—", title: "壁上观", artist: "张晓涵", album: "壁上观 - Single", duration: "3:42", color: "#d63031" },
        { rank: 2, trend: "up", delta: "+1", title: "诺言", artist: "郭有才", album: "诺言 (Live)", duration: "3:55", color: "#e17055" },
        { rank: 3, trend: "down", delta: "-1", title: "罗生门", artist: "梨冻紧 / Wiz_H张子豪", album: "罗生门", duration: "4:02", color: "#6c5ce7" },
        { rank: 4, trend: "up", delta: "+3", title: "起风了", artist: "买辣椒也用券", album: "起风了", duration: "5:25", color: "#00cec9" },
        { rank: 5, trend: "same", delta: "—", title: "奢香夫人", artist: "凤凰传奇", album: "最炫民族风", duration: "4:20", color: "#fd79a8" },
        { rank: 6, trend: "new", delta: "NEW", title: "离别开出花", artist: "就是南方凯", album: "离别开出花", duration: "3:20", color: "#0984e3" },
        { rank: 7, trend: "up", delta: "+2", title: "笼", artist: "张碧晨", album: "消失的她", duration: "4:01", color: "#2d3436" },
        { rank: 8, trend: "down", delta: "-2", title: "向云端", artist: "小霞 / 海来阿木", album: "向云端", duration: "4:08", color: "#00b894" },
        { rank: 9, trend: "same", delta: "—", title: "花妖", artist: "刀郎", album: "山歌寥哉", duration: "4:32", color: "#fdcb6e" },
        { rank: 10, trend: "up", delta: "+1", title: "特别的人", artist: "方大同", album: "危险世界", duration: "4:19", color: "#e84393" }
      ]
    },
    local: {
      name: "QQ音乐 / 网易云热歌榜",
      desc: "腾讯音乐与网易云双平台点播与搜索爆发热度综合榜。",
      gradient: "linear-gradient(135deg, #10b981, #e60026)",
      officialUrl: "https://music.163.com/#/discover/toplist?id=3778678",
      tracks: [
        { rank: 1, trend: "same", delta: "—", title: "若把你", artist: "Kirsty刘瑾睿", album: "若把你", duration: "3:46", color: "#636e72" },
        { rank: 2, trend: "up", delta: "+2", title: "悬溺", artist: "葛东琪", album: "第二十二章", duration: "3:17", color: "#2d3436" },
        { rank: 3, trend: "down", delta: "-1", title: "素颜", artist: "许嵩 / 何曼婷", album: "素颜", duration: "3:58", color: "#0984e3" },
        { rank: 4, trend: "up", delta: "+1", title: "我记得", artist: "赵雷", album: "署前街少年", duration: "5:29", color: "#00b894" },
        { rank: 5, trend: "new", delta: "NEW", title: "把回忆拼好给你", artist: "王贰浪", album: "把回忆拼好给你", duration: "6:21", color: "#e84393" },
        { rank: 6, trend: "up", delta: "+3", title: "予你", artist: "队长", album: "予你 - Single", duration: "3:30", color: "#fa243c" },
        { rank: 7, trend: "same", delta: "—", title: "精卫", artist: "海豚刑警", album: "豚爱特攻队", duration: "3:52", color: "#00cec9" },
        { rank: 8, trend: "down", delta: "-2", title: "哪里都是你", artist: "队长", album: "哪里都是你", duration: "3:45", color: "#6c5ce7" },
        { rank: 9, trend: "up", delta: "+2", title: "篇章", artist: "张韶涵 / 王赫野", album: "篇章", duration: "3:35", color: "#fdcb6e" },
        { rank: 10, trend: "same", delta: "—", title: "爱如火", artist: "那艺娜", album: "爱如火", duration: "2:58", color: "#e17055" }
      ]
    }
  },
  japan: {
    apple: {
      name: "Apple Music 日本 Top 100",
      desc: "Apple Music 日本区每日实时点播量最高的 100 首单曲。",
      gradient: "linear-gradient(135deg, #ff2d55, #af52de)",
      officialUrl: "https://music.apple.com/jp/playlist/top-100-japan/pl.043a2c9876114d95a4659988497567be",
      tracks: [
        { rank: 1, trend: "same", delta: "—", title: "ライラック", artist: "Mrs. GREEN APPLE", album: "ライラック", duration: "4:51", color: "#2ecc71" },
        { rank: 2, trend: "up", delta: "+1", title: "Whiplash", artist: "aespa", album: "Whiplash", duration: "3:03", color: "#636e72" },
        { rank: 3, trend: "down", delta: "-1", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
        { rank: 4, trend: "up", delta: "+2", title: "Same Blue", artist: "Official髭男dism", album: "Same Blue", duration: "3:56", color: "#0984e3" },
        { rank: 5, trend: "same", delta: "—", title: "ダーリン", artist: "Mrs. GREEN APPLE", album: "ダーリン", duration: "4:18", color: "#00b894" },
        { rank: 6, trend: "up", delta: "+3", title: "オトノケ", artist: "Creepy Nuts", album: "オトノケ", duration: "3:05", color: "#6c5ce7" },
        { rank: 7, trend: "new", delta: "NEW", title: "Plazma", artist: "米津玄師", album: "Plazma", duration: "3:42", color: "#fdcb6e" },
        { rank: 8, trend: "down", delta: "-2", title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts", album: "二度寝", duration: "2:48", color: "#e74c3c" },
        { rank: 9, trend: "same", delta: "—", title: "幾億光年", artist: "Omoinotake", album: "幾億光年", duration: "4:35", color: "#00cec9" },
        { rank: 10, trend: "up", delta: "+1", title: "アイドル", artist: "YOASOBI", album: "THE BOOK 3", duration: "3:33", color: "#d63031" }
      ]
    },
    spotify: {
      name: "Spotify 日本 Top 50",
      desc: "Spotify 日本区每日播放量最高的 50 首热门曲目。",
      gradient: "linear-gradient(135deg, #1db954, #15883e)",
      officialUrl: "https://open.spotify.com/playlist/37i9dQZEVXbKXQ4mDTEBXq",
      tracks: [
        { rank: 1, trend: "same", delta: "—", title: "オトノケ", artist: "Creepy Nuts", album: "オトノケ", duration: "3:05", color: "#6c5ce7" },
        { rank: 2, trend: "up", delta: "+1", title: "ライラック", artist: "Mrs. GREEN APPLE", album: "ライラック", duration: "4:51", color: "#2ecc71" },
        { rank: 3, trend: "down", delta: "-1", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
        { rank: 4, trend: "up", delta: "+2", title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts", album: "二度寝", duration: "2:48", color: "#e74c3c" },
        { rank: 5, trend: "same", delta: "—", title: "晩餐歌", artist: "tuki.", album: "晩餐歌", duration: "3:41", color: "#0984e3" },
        { rank: 6, trend: "new", delta: "NEW", title: "はいよろこんで", artist: "こっちのけんと", album: "はいよろこんで", duration: "2:39", color: "#fdcb6e" },
        { rank: 7, trend: "down", delta: "-2", title: "怪獣の花唄", artist: "Vaundy", album: "strobo", duration: "3:44", color: "#e17055" },
        { rank: 8, trend: "up", delta: "+1", title: "Subtitle", artist: "Official髭男dism", album: "Subtitle", duration: "5:05", color: "#00b894" },
        { rank: 9, trend: "same", delta: "—", title: "唱", artist: "Ado", album: "唱", duration: "3:12", color: "#fa243c" },
        { rank: 10, trend: "up", delta: "+4", title: "青と夏", artist: "Mrs. GREEN APPLE", album: "青と夏", duration: "4:32", color: "#00cec9" }
      ]
    },
    official: {
      name: "Billboard Japan Hot 100",
      desc: "综合日本流媒体、下载、CD销量与卡拉OK热度的权威周榜。",
      gradient: "linear-gradient(135deg, #fa243c, #ff7a59)",
      officialUrl: "https://www.billboard-japan.com/charts/detail?a=hot100",
      tracks: [
        { rank: 1, trend: "up", delta: "+1", title: "ライラック", artist: "Mrs. GREEN APPLE", album: "ライラック", duration: "4:51", color: "#2ecc71" },
        { rank: 2, trend: "down", delta: "-1", title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts", album: "二度寝", duration: "2:48", color: "#e74c3c" },
        { rank: 3, trend: "same", delta: "—", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
        { rank: 4, trend: "up", delta: "+2", title: "オトノケ", artist: "Creepy Nuts", album: "オトノケ", duration: "3:05", color: "#6c5ce7" },
        { rank: 5, trend: "new", delta: "NEW", title: "Plazma", artist: "米津玄師", album: "Plazma", duration: "3:42", color: "#0984e3" },
        { rank: 6, trend: "same", delta: "—", title: "幾億光年", artist: "Omoinotake", album: "幾億光年", duration: "4:35", color: "#00b894" },
        { rank: 7, trend: "up", delta: "+3", title: "はいよろこんで", artist: "こっちのけんと", album: "はいよろこんで", duration: "2:39", color: "#fdcb6e" },
        { rank: 8, trend: "down", delta: "-2", title: "アイドル", artist: "YOASOBI", album: "THE BOOK 3", duration: "3:33", color: "#d63031" },
        { rank: 9, trend: "same", delta: "—", title: "タイムパラドックス", artist: "Vaundy", album: "タイムパラドックス", duration: "3:46", color: "#00cec9" },
        { rank: 10, trend: "up", delta: "+1", title: "ケセラセラ", artist: "Mrs. GREEN APPLE", album: "ANTENNA", duration: "4:32", color: "#2ecc71" }
      ]
    },
    local: {
      name: "Oricon 公信榜单曲销量榜",
      desc: "日本实体CD与数字销量统计权威榜单。",
      gradient: "linear-gradient(135deg, #007aff, #5856d6)",
      officialUrl: "https://www.oricon.co.jp/rank/",
      tracks: [
        { rank: 1, trend: "new", delta: "NEW", title: "LOVE TRIGGER", artist: "Snow Man", album: "LOVE TRIGGER", duration: "3:48", color: "#0984e3" },
        { rank: 2, trend: "up", delta: "+2", title: "さよーならまたいつか！", artist: "米津玄師", album: "LOST CORNER", duration: "3:21", color: "#00cec9" },
        { rank: 3, trend: "down", delta: "-1", title: "晴る", artist: "ヨルシカ", album: "晴る", duration: "4:30", color: "#6c5ce7" },
        { rank: 4, trend: "same", delta: "—", title: "ケセラセラ", artist: "Mrs. GREEN APPLE", album: "ANTENNA", duration: "4:32", color: "#2ecc71" },
        { rank: 5, trend: "up", delta: "+4", title: "勇者", artist: "YOASOBI", album: "THE BOOK 3", duration: "3:14", color: "#e17055" },
        { rank: 6, trend: "down", delta: "-2", title: "青のなかで", artist: "いきものがかり", album: "青のなかで", duration: "4:12", color: "#fdcb6e" },
        { rank: 7, trend: "new", delta: "NEW", title: "EMPIRE", artist: "Snow Man", album: "RAYS", duration: "3:58", color: "#fa243c" },
        { rank: 8, trend: "same", delta: "—", title: "SOULSOUP", artist: "Official髭男dism", album: "Rejoice", duration: "5:11", color: "#2d3436" },
        { rank: 9, trend: "up", delta: "+1", title: "満ちてゆく", artist: "藤井 風", album: "満ちてゆく", duration: "5:12", color: "#00b894" },
        { rank: 10, trend: "down", delta: "-3", title: "花", artist: "藤井 風", album: "花", duration: "4:07", color: "#e84393" }
      ]
    }
  }
};

BASE_SEEDS.korea = {
  apple: {
    name: "Apple Music 韩国 Top 100",
    desc: "Apple Music 韩国区当前播放热度最高的热门单曲快照。",
    gradient: "linear-gradient(135deg, #ff2d55, #5856d6)",
    officialUrl: "https://music.apple.com/kr/charts",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "체포하겠어", artist: "ILLIT", album: "BREAK EVEN - EP", duration: "3:02", color: "#e84393" },
      { rank: 2, trend: "up", delta: "+1", title: "Love is Blind", artist: "CODE KUNST & Jung Kook", album: "Prankstar", duration: "3:18", color: "#0984e3" },
      { rank: 3, trend: "down", delta: "-1", title: "NEON", artist: "A2O & A2O LITE", album: "NEON - Single", duration: "3:28", color: "#6c5ce7" },
      { rank: 4, trend: "up", delta: "+2", title: "Love Options", artist: "BESTie", album: "Mini Album Repackage", duration: "3:12", color: "#e17055" },
      { rank: 5, trend: "new", delta: "NEW", title: "NO FUCKERY (feat. Young B & ARAHEUN)", artist: "Sik-K & Lil Moshpit", album: "ANTIHERO", duration: "4:40", color: "#2d3436" },
      { rank: 6, trend: "same", delta: "—", title: "꿈꾸던 어른이 되었나요?", artist: "머무르", album: "The Adult I Dreamed Of - Single", duration: "3:27", color: "#00b894" },
      { rank: 7, trend: "up", delta: "+3", title: "KISS N TELL", artist: "aespa", album: "KISS N TELL - EP", duration: "2:46", color: "#fa243c" },
      { rank: 8, trend: "down", delta: "-2", title: "With", artist: "RESCENE", album: "PULSE - EP", duration: "3:11", color: "#00cec9" },
      { rank: 9, trend: "same", delta: "—", title: "REDRED", artist: "CORTIS", album: "GREENGREEN - EP", duration: "2:43", color: "#fdcb6e" },
      { rank: 10, trend: "up", delta: "+1", title: "백화요란 (Inside Out)", artist: "RESCENE", album: "PULSE - EP", duration: "3:31", color: "#636e72" }
    ]
  },
  spotify: {
    name: "Spotify 韩国 Top 50",
    desc: "Spotify 韩国区当前每日播放量最高的热门单曲快照。",
    gradient: "linear-gradient(135deg, #1db954, #0f766e)",
    officialUrl: "https://open.spotify.com/search/Top%2050%20South%20Korea",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "체포하겠어", artist: "ILLIT", album: "BREAK EVEN - EP", duration: "3:02", color: "#e84393" },
      { rank: 2, trend: "same", delta: "—", title: "The Adult I Dreamed Of", artist: "MEOMURU", album: "The Adult I Dreamed Of - Single", duration: "3:27", color: "#00b894" },
      { rank: 3, trend: "same", delta: "—", title: "Love Options", artist: "BESTie", album: "Love Options - Single", duration: "3:14", color: "#e17055" },
      { rank: 4, trend: "same", delta: "—", title: "NEON", artist: "A2O & A2O LITE", album: "NEON - Single", duration: "3:28", color: "#6c5ce7" },
      { rank: 5, trend: "same", delta: "—", title: "Love is Blind (Feat. Jung Kook of BTS)", artist: "CODE KUNST", album: "Prankstar", duration: "3:18", color: "#0984e3" },
      { rank: 6, trend: "same", delta: "—", title: "With", artist: "RESCENE", album: "PULSE - EP", duration: "3:11", color: "#00cec9" },
      { rank: 7, trend: "up", delta: "+1", title: "Who", artist: "Jimin", album: "MUSE", duration: "2:51", color: "#d63031" },
      { rank: 8, trend: "down", delta: "-1", title: "REDRED", artist: "CORTIS", album: "GREENGREEN - EP", duration: "2:43", color: "#fdcb6e" },
      { rank: 9, trend: "same", delta: "—", title: "LOVE ATTACK", artist: "RESCENE", album: "SCENEDROME - EP", duration: "3:02", color: "#fd79a8" },
      { rank: 10, trend: "same", delta: "—", title: "Inside Out", artist: "RESCENE", album: "PULSE - EP", duration: "3:31", color: "#636e72" }
    ]
  },
  official: {
    name: "Circle Chart 韩国数字综合榜",
    desc: "按 Circle Chart 数字音源与流媒体统计口径整理的韩国公信榜参考快照。",
    gradient: "linear-gradient(135deg, #111827, #7c3aed)",
    officialUrl: "https://circlechart.kr/page_chart/onoff.circle",
    tracks: [
      { rank: 1, trend: "up", delta: "+1", title: "꿈꾸던 어른이 되었나요?", artist: "머무르", album: "The Adult I Dreamed Of - Single", duration: "3:27", color: "#00b894" },
      { rank: 2, trend: "down", delta: "-1", title: "연애의 조건 (Love Options)", artist: "BESTie", album: "연애의 조건", duration: "3:14", color: "#e17055" },
      { rank: 3, trend: "same", delta: "—", title: "체포하겠어", artist: "ILLIT", album: "BREAK EVEN - EP", duration: "3:02", color: "#e84393" },
      { rank: 4, trend: "up", delta: "+2", title: "NEON", artist: "A2O & A2O LITE", album: "NEON - Single", duration: "3:28", color: "#6c5ce7" },
      { rank: 5, trend: "same", delta: "—", title: "With", artist: "RESCENE", album: "PULSE - EP", duration: "3:11", color: "#00cec9" },
      { rank: 6, trend: "new", delta: "NEW", title: "LOVE ATTACK", artist: "RESCENE", album: "SCENEDROME - EP", duration: "3:02", color: "#fd79a8" },
      { rank: 7, trend: "down", delta: "-2", title: "Love is Blind", artist: "CODE KUNST & Jung Kook", album: "Prankstar", duration: "3:18", color: "#0984e3" },
      { rank: 8, trend: "up", delta: "+1", title: "백화요란 (Inside Out)", artist: "RESCENE", album: "PULSE - EP", duration: "3:31", color: "#636e72" },
      { rank: 9, trend: "new", delta: "NEW", title: "Who", artist: "Jimin", album: "MUSE", duration: "2:51", color: "#d63031" },
      { rank: 10, trend: "same", delta: "—", title: "Deja Vu", artist: "RESCENE", album: "Dearest - Single", duration: "3:04", color: "#fdcb6e" }
    ]
  },
  local: {
    name: "Melon 实时榜 Top 100",
    desc: "韩国主流音源平台 Melon 当前综合收听热度前十快照。",
    gradient: "linear-gradient(135deg, #00cd3c, #007aff)",
    officialUrl: "https://www.melon.com/chart/index.htm",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "꿈꾸던 어른이 되었나요?", artist: "머무르", album: "꿈꾸던 어른이 되었나요?", duration: "3:27", color: "#00b894" },
      { rank: 2, trend: "up", delta: "+1", title: "연애의 조건 (Love Options)", artist: "BESTie", album: "연애의 조건", duration: "3:14", color: "#e17055" },
      { rank: 3, trend: "down", delta: "-1", title: "체포하겠어", artist: "ILLIT", album: "BREAK EVEN", duration: "3:02", color: "#e84393" },
      { rank: 4, trend: "up", delta: "+2", title: "NEON", artist: "A2O & A2O LITE", album: "NEON", duration: "3:28", color: "#6c5ce7" },
      { rank: 5, trend: "same", delta: "—", title: "With", artist: "RESCENE", album: "PULSE", duration: "3:11", color: "#00cec9" },
      { rank: 6, trend: "up", delta: "+1", title: "LOVE ATTACK", artist: "RESCENE", album: "SCENEDROME", duration: "3:02", color: "#fd79a8" },
      { rank: 7, trend: "new", delta: "NEW", title: "퇴사할게여 (Narr. 기안84)", artist: "SOYEON", album: "끝내주는 인생", duration: "3:32", color: "#fdcb6e" },
      { rank: 8, trend: "up", delta: "+3", title: "생각을 멈추다 보면", artist: "Choi Yu Ree", album: "생각을 멈추다 보면", duration: "3:16", color: "#0984e3" },
      { rank: 9, trend: "down", delta: "-2", title: "백화요란 (Inside Out)", artist: "RESCENE", album: "PULSE", duration: "3:31", color: "#636e72" },
      { rank: 10, trend: "same", delta: "—", title: "Deja Vu", artist: "RESCENE", album: "Dearest", duration: "3:04", color: "#fa243c" }
    ]
  }
};

BASE_SEEDS.us = {
  apple: {
    name: "Apple Music 美国 Top 100",
    desc: "Apple Music 美国区每日流媒体播放热度风向标。",
    gradient: "linear-gradient(135deg, #ff3b30, #ff9500)",
    officialUrl: "https://music.apple.com/us/playlist/top-100-usa/pl.606afcbb70264d2eb2b51d8dbcfa6a12",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "luther", artist: "Kendrick Lamar & SZA", album: "GNX", duration: "2:57", color: "#2d3436" },
      { rank: 2, trend: "up", delta: "+2", title: "squabble up", artist: "Kendrick Lamar", album: "GNX", duration: "2:37", color: "#636e72" },
      { rank: 3, trend: "down", delta: "-1", title: "Sticky", artist: "Tyler, The Creator", album: "CHROMAKOPIA", duration: "4:15", color: "#00b894" },
      { rank: 4, trend: "same", delta: "—", title: "Timeless", artist: "The Weeknd & Playboi Carti", album: "Hurry Up Tomorrow", duration: "4:16", color: "#e84393" },
      { rank: 5, trend: "up", delta: "+3", title: "Good Luck, Babe!", artist: "Chappell Roan", album: "Good Luck, Babe!", duration: "3:38", color: "#fd79a8" },
      { rank: 6, trend: "new", delta: "NEW", title: "tv off", artist: "Kendrick Lamar", album: "GNX", duration: "3:40", color: "#0984e3" },
      { rank: 7, trend: "down", delta: "-2", title: "Taste", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:37", color: "#fdcb6e" },
      { rank: 8, trend: "same", delta: "—", title: "Espresso", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:55", color: "#e17055" },
      { rank: 9, trend: "up", delta: "+1", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 10, trend: "down", delta: "-3", title: "BIRDS OF A FEATHER", artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", duration: "3:30", color: "#6c5ce7" }
    ]
  },
  spotify: {
    name: "Spotify 美国 Top 50",
    desc: "Spotify 美国区每日流媒体播放量最高的热门单曲榜。",
    gradient: "linear-gradient(135deg, #1db954, #191414)",
    officialUrl: "https://open.spotify.com/playlist/37i9dQZEVXbLRmgF1e5w47",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 2, trend: "up", delta: "+1", title: "luther", artist: "Kendrick Lamar & SZA", album: "GNX", duration: "2:57", color: "#2d3436" },
      { rank: 3, trend: "down", delta: "-1", title: "BIRDS OF A FEATHER", artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", duration: "3:30", color: "#0984e3" },
      { rank: 4, trend: "same", delta: "—", title: "That's So True", artist: "Gracie Abrams", album: "The Secret of Us", duration: "2:46", color: "#6c5ce7" },
      { rank: 5, trend: "up", delta: "+2", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
      { rank: 6, trend: "same", delta: "—", title: "A Bar Song (Tipsy)", artist: "Shaboozey", album: "Where I've Been", duration: "2:51", color: "#e17055" },
      { rank: 7, trend: "up", delta: "+3", title: "Sailor Song", artist: "Gigi Perez", album: "Sailor Song", duration: "3:31", color: "#00cec9" },
      { rank: 8, trend: "down", delta: "-2", title: "Espresso", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:55", color: "#fdcb6e" },
      { rank: 9, trend: "new", delta: "NEW", title: "squabble up", artist: "Kendrick Lamar", album: "GNX", duration: "2:37", color: "#636e72" },
      { rank: 10, trend: "up", delta: "+1", title: "Taste", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:37", color: "#2ecc71" }
    ]
  },
  official: {
    name: "Billboard Hot 100",
    desc: "美国最具行业标杆意义的单曲总榜。",
    gradient: "linear-gradient(135deg, #111827, #ef4444)",
    officialUrl: "https://www.billboard.com/charts/hot-100/",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 2, trend: "up", delta: "+1", title: "luther", artist: "Kendrick Lamar & SZA", album: "GNX", duration: "2:57", color: "#2d3436" },
      { rank: 3, trend: "down", delta: "-1", title: "A Bar Song (Tipsy)", artist: "Shaboozey", album: "Where I've Been", duration: "2:51", color: "#e17055" },
      { rank: 4, trend: "same", delta: "—", title: "BIRDS OF A FEATHER", artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", duration: "3:30", color: "#0984e3" },
      { rank: 5, trend: "up", delta: "+2", title: "Espresso", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:55", color: "#fdcb6e" },
      { rank: 6, trend: "new", delta: "NEW", title: "tv off", artist: "Kendrick Lamar", album: "GNX", duration: "3:40", color: "#636e72" },
      { rank: 7, trend: "down", delta: "-2", title: "I Had Some Help", artist: "Post Malone & Morgan Wallen", album: "F-1 Trillion", duration: "2:58", color: "#2ecc71" },
      { rank: 8, trend: "up", delta: "+1", title: "Lose Control", artist: "Teddy Swims", album: "I've Tried Everything", duration: "3:30", color: "#6c5ce7" },
      { rank: 9, trend: "same", delta: "—", title: "Not Like Us", artist: "Kendrick Lamar", album: "Not Like Us", duration: "4:34", color: "#fa243c" },
      { rank: 10, trend: "up", delta: "+3", title: "Too Sweet", artist: "Hozier", album: "Unheard", duration: "4:11", color: "#00cec9" }
    ]
  },
  local: {
    name: "Amazon Music / iHeartRadio 热单",
    desc: "美国本土电台与在线收听高频播放热单榜。",
    gradient: "linear-gradient(135deg, #2563eb, #38bdf8)",
    officialUrl: "https://music.amazon.com",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "A Bar Song (Tipsy)", artist: "Shaboozey", album: "Where I've Been", duration: "2:51", color: "#e17055" },
      { rank: 2, trend: "up", delta: "+1", title: "I Had Some Help", artist: "Post Malone & Morgan Wallen", album: "F-1 Trillion", duration: "2:58", color: "#2ecc71" },
      { rank: 3, trend: "down", delta: "-1", title: "Lose Control", artist: "Teddy Swims", album: "I've Tried Everything", duration: "3:30", color: "#6c5ce7" },
      { rank: 4, trend: "up", delta: "+2", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 5, trend: "same", delta: "—", title: "Beautiful Things", artist: "Benson Boone", album: "Fireworks & Rollerblades", duration: "3:00", color: "#0984e3" },
      { rank: 6, trend: "new", delta: "NEW", title: "Ain't No Love", artist: "Luke Combs", album: "Twisters", duration: "3:49", color: "#fdcb6e" },
      { rank: 7, trend: "down", delta: "-2", title: "Fast Car", artist: "Luke Combs", album: "Gettin' Old", duration: "4:25", color: "#00b894" },
      { rank: 8, trend: "up", delta: "+1", title: "Greedy", artist: "Tate McRae", album: "THINK LATER", duration: "2:11", color: "#e84393" },
      { rank: 9, trend: "same", delta: "—", title: "Cruel Summer", artist: "Taylor Swift", album: "Lover", duration: "2:58", color: "#fa243c" },
      { rank: 10, trend: "up", delta: "+3", title: "Stick Season", artist: "Noah Kahan", album: "Stick Season", duration: "3:02", color: "#636e72" }
    ]
  }
};

BASE_SEEDS.europe = {
  apple: {
    name: "Apple Music 欧洲 Top 100",
    desc: "涵盖英法德意等多国 Apple Music 欧洲综合流媒体风向。",
    gradient: "linear-gradient(135deg, #3b82f6, #9333ea)",
    officialUrl: "https://music.apple.com",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "That's So True", artist: "Gracie Abrams", album: "The Secret of Us", duration: "2:46", color: "#6c5ce7" },
      { rank: 2, trend: "up", delta: "+1", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
      { rank: 3, trend: "down", delta: "-1", title: "Sailor Song", artist: "Gigi Perez", album: "Sailor Song", duration: "3:31", color: "#00cec9" },
      { rank: 4, trend: "same", delta: "—", title: "Messy", artist: "Lola Young", album: "This Wasn't Meant For You", duration: "4:44", color: "#e17055" },
      { rank: 5, trend: "up", delta: "+2", title: "Taste", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:37", color: "#fdcb6e" },
      { rank: 6, trend: "new", delta: "NEW", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 7, trend: "down", delta: "-2", title: "Espresso", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:55", color: "#2ecc71" },
      { rank: 8, trend: "up", delta: "+1", title: "BIRDS OF A FEATHER", artist: "Billie Eilish", album: "HIT ME HARD AND SOFT", duration: "3:30", color: "#0984e3" },
      { rank: 9, trend: "same", delta: "—", title: "Good Luck, Babe!", artist: "Chappell Roan", album: "Good Luck, Babe!", duration: "3:38", color: "#fd79a8" },
      { rank: 10, trend: "up", delta: "+3", title: "Stumblin' In", artist: "CYRIL", album: "Stumblin' In", duration: "3:33", color: "#636e72" }
    ]
  },
  spotify: {
    name: "Spotify 英国与欧洲 Top 50",
    desc: "Spotify 欧洲主要国家每日收听总量最高的 50 首单曲。",
    gradient: "linear-gradient(135deg, #1db954, #0f766e)",
    officialUrl: "https://open.spotify.com/playlist/37i9dQZEVXbLnolsZ8PSNw",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "That's So True", artist: "Gracie Abrams", album: "The Secret of Us", duration: "2:46", color: "#6c5ce7" },
      { rank: 2, trend: "up", delta: "+1", title: "Sailor Song", artist: "Gigi Perez", album: "Sailor Song", duration: "3:31", color: "#00cec9" },
      { rank: 3, trend: "down", delta: "-1", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
      { rank: 4, trend: "same", delta: "—", title: "Messy", artist: "Lola Young", album: "This Wasn't Meant For You", duration: "4:44", color: "#e17055" },
      { rank: 5, trend: "up", delta: "+2", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 6, trend: "new", delta: "NEW", title: "I Adore You", artist: "HUGEL, Topic & Arash", album: "I Adore You", duration: "3:34", color: "#0984e3" },
      { rank: 7, trend: "down", delta: "-2", title: "Move", artist: "Adam Port, Stryv & Malachiii", album: "Move", duration: "2:57", color: "#00b894" },
      { rank: 8, trend: "up", delta: "+1", title: "Stick Season", artist: "Noah Kahan", album: "Stick Season", duration: "3:02", color: "#636e72" },
      { rank: 9, trend: "same", delta: "—", title: "Prada", artist: "cassö, RAYE & D-Block Europe", album: "Prada", duration: "2:12", color: "#fa243c" },
      { rank: 10, trend: "up", delta: "+4", title: "Espresso", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:55", color: "#fdcb6e" }
    ]
  },
  official: {
    name: "UK Official Singles Chart",
    desc: "英国官方单曲榜，欧洲最具权威性的流行风向标。",
    gradient: "linear-gradient(135deg, #1e3a8a, #3b82f6)",
    officialUrl: "https://www.officialcharts.com/charts/singles-chart/",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "That's So True", artist: "Gracie Abrams", album: "The Secret of Us", duration: "2:46", color: "#6c5ce7" },
      { rank: 2, trend: "up", delta: "+1", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
      { rank: 3, trend: "down", delta: "-1", title: "Sailor Song", artist: "Gigi Perez", album: "Sailor Song", duration: "3:31", color: "#00cec9" },
      { rank: 4, trend: "same", delta: "—", title: "Messy", artist: "Lola Young", album: "This Wasn't Meant For You", duration: "4:44", color: "#e17055" },
      { rank: 5, trend: "up", delta: "+2", title: "Taste", artist: "Sabrina Carpenter", album: "Short n' Sweet", duration: "2:37", color: "#fdcb6e" },
      { rank: 6, trend: "new", delta: "NEW", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 7, trend: "down", delta: "-2", title: "Somedays", artist: "Sonny Fodera, Jazzy & D.O.D", album: "Somedays", duration: "2:45", color: "#2ecc71" },
      { rank: 8, trend: "up", delta: "+1", title: "Kisses", artist: "BL3SS & CamrinWatsin", album: "Kisses", duration: "2:18", color: "#fa243c" },
      { rank: 9, trend: "same", delta: "—", title: "Good Luck, Babe!", artist: "Chappell Roan", album: "Good Luck, Babe!", duration: "3:38", color: "#fd79a8" },
      { rank: 10, trend: "up", delta: "+3", title: "Hot To Go!", artist: "Chappell Roan", album: "The Rise and Fall", duration: "3:04", color: "#0984e3" }
    ]
  },
  local: {
    name: "Eurochart Hot 100 / 泛欧电台榜",
    desc: "汇总德、法、意、荷等泛欧区域多国音乐排行榜与流媒体榜。",
    gradient: "linear-gradient(135deg, #059669, #10b981)",
    officialUrl: "https://www.billboard.com/charts/",
    tracks: [
      { rank: 1, trend: "same", delta: "—", title: "Die With A Smile", artist: "Lady Gaga & Bruno Mars", album: "Die With A Smile", duration: "4:11", color: "#d63031" },
      { rank: 2, trend: "up", delta: "+1", title: "APT.", artist: "ROSÉ & Bruno Mars", album: "rosie", duration: "2:49", color: "#e84393" },
      { rank: 3, trend: "up", delta: "+2", title: "I Adore You", artist: "HUGEL, Topic & Arash", album: "I Adore You", duration: "3:34", color: "#0984e3" },
      { rank: 4, trend: "down", delta: "-2", title: "Move", artist: "Adam Port, Stryv & Malachiii", album: "Move", duration: "2:57", color: "#00b894" },
      { rank: 5, trend: "new", delta: "NEW", title: "Stumblin' In", artist: "CYRIL", album: "Stumblin' In", duration: "3:33", color: "#6c5ce7" },
      { rank: 6, trend: "same", delta: "—", title: "Alibi", artist: "Sevdaliza & Pabllo Vittar", album: "Alibi", duration: "2:41", color: "#fa243c" },
      { rank: 7, trend: "up", delta: "+1", title: "Si Antes Te Hubiera Conocido", artist: "KAROL G", album: "Si Antes", duration: "3:15", color: "#fdcb6e" },
      { rank: 8, trend: "down", delta: "-3", title: "Pedro", artist: "Jaxomy & Agatino Romero", album: "Pedro", duration: "2:24", color: "#e17055" },
      { rank: 9, trend: "up", delta: "+2", title: "Gata Only", artist: "FloyyMenor & Cris Mj", album: "Gata Only", duration: "3:42", color: "#2ecc71" },
      { rank: 10, trend: "same", delta: "—", title: "The Sound of Silence", artist: "Disturbed & CYRIL", album: "Remix", duration: "3:02", color: "#636e72" }
    ]
  }
};
const COMPILED_DATA = {};
REGIONS.forEach(reg => {
  COMPILED_DATA[reg.id] = {};
  CHART_TABS.forEach(tab => {
    const raw = BASE_SEEDS[reg.id][tab.id];
    COMPILED_DATA[reg.id][tab.id] = {
      ...raw,
      tracks: generateFullTracks(raw.tracks)
    };
  });
});

let state = {
  currentTab: "apple",
  activeRegionIndex: 0,
  expandedRegions: {},
  search: "",
  playingKey: null,
  isPlaying: false,
  theme: "light",
  dataSource: "seed",
  dataDemo: false,
  dataUpdatedAt: null,
  previewKey: null,
  previewStatus: null,
  previewUnavailable: new Set()
};

const chartTabsContainer = document.getElementById("chartTabs");
const regionPillsContainer = document.getElementById("regionPills");
const carouselTrack = document.getElementById("carouselTrack");
const carouselContainer = document.getElementById("carouselContainer");
const regionHeaderTitle = document.getElementById("regionHeaderTitle");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");
const dataStatus = document.getElementById("dataStatus");

const playerCover = document.getElementById("playerCover");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerChartLabel = document.getElementById("playerChartLabel");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function formatUpdatedAt(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("zh-CN", {
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false
  });
}

function updateDataStatus() {
  if (!dataStatus) return;
  if (state.dataSource === "live" && state.dataDemo) {
    dataStatus.textContent = "Spotify 数据：内置示例（fetch-spotify.js --demo 生成）";
  } else if (state.dataSource === "live") {
    dataStatus.textContent = `Spotify 数据：实时 API · 更新于 ${formatUpdatedAt(state.dataUpdatedAt)}`;
  } else {
    dataStatus.textContent = "数据：内置静态快照（手动维护）· 运行 scripts/fetch-spotify.js 可更新 Spotify 榜";
  }
}

async function loadLiveData() {
  try {
    const response = await fetch("data/spotify.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    let applied = 0;

    Object.entries(payload.regions || {}).forEach(([regionId, regionData]) => {
      const target = COMPILED_DATA[regionId]?.spotify;
      if (!target || !Array.isArray(regionData.tracks) || regionData.tracks.length === 0) return;
      target.tracks = regionData.tracks.map((track, index) => ({
        rank: track.rank || index + 1,
        trend: track.trend || "same",
        delta: track.delta || "—",
        title: track.title,
        artist: track.artist,
        album: track.album || "",
        duration: track.duration || "",
        color: track.color || "#fa243c"
      }));
      applied++;
    });

    if (!applied) return;
    state.dataSource = "live";
    state.dataDemo = !!payload.demo;
    state.dataUpdatedAt = payload.generatedAt;
    updateDataStatus();
    renderSlides();
  } catch {
    updateDataStatus();
  }
}

function renderChartTabs() {
  const previousScroll = chartTabsContainer.scrollLeft;
  chartTabsContainer.innerHTML = CHART_TABS.map(tab => {
    const isActive = tab.id === state.currentTab;
    return `
      <button class="tab-btn ${isActive ? "active" : ""}" data-tab="${tab.id}">
        <span>${tab.icon}</span>
        <span>${tab.name}</span>
      </button>
    `;
  }).join("");
  chartTabsContainer.scrollLeft = previousScroll;
  updateTabsOverflow();

  chartTabsContainer.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.currentTab = btn.dataset.tab;
      renderAll();
    });
  });
}

function updateTabsOverflow() {
  const wrap = chartTabsContainer.parentElement;
  if (!wrap) return;
  const remaining = chartTabsContainer.scrollWidth - chartTabsContainer.scrollLeft - chartTabsContainer.clientWidth;
  wrap.classList.toggle("is-overflowing", remaining > 4);
}

let tabsDragging = false;
let tabsMoved = false;
let tabsStartX = 0;
let tabsStartScroll = 0;

chartTabsContainer.addEventListener("scroll", updateTabsOverflow, { passive: true });
window.addEventListener("resize", updateTabsOverflow);

chartTabsContainer.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch") return;
  tabsDragging = true;
  tabsMoved = false;
  tabsStartX = event.clientX;
  tabsStartScroll = chartTabsContainer.scrollLeft;
  chartTabsContainer.classList.add("dragging");
});

window.addEventListener("pointermove", (event) => {
  if (!tabsDragging) return;
  const delta = event.clientX - tabsStartX;
  if (!tabsMoved) {
    if (Math.abs(delta) <= 6) return;
    tabsMoved = true;
  }
  chartTabsContainer.scrollLeft = tabsStartScroll - delta;
});

function endTabsDrag(event) {
  if (!tabsDragging) return;
  tabsDragging = false;
  chartTabsContainer.classList.remove("dragging");
  requestAnimationFrame(updateTabsOverflow);
  setTimeout(() => { tabsMoved = false; }, 0);
}

window.addEventListener("pointerup", endTabsDrag);
window.addEventListener("pointercancel", endTabsDrag);

chartTabsContainer.addEventListener("click", (event) => {
  if (!tabsMoved) return;
  event.preventDefault();
  event.stopPropagation();
  tabsMoved = false;
}, true);

chartTabsContainer.addEventListener("wheel", (event) => {
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
  chartTabsContainer.scrollLeft += event.deltaY;
  event.preventDefault();
}, { passive: false });

function renderRegionPills() {
  regionPillsContainer.innerHTML = REGIONS.map((reg, idx) => {
    const isActive = idx === state.activeRegionIndex;
    return `
      <button class="region-pill ${isActive ? "active" : ""}" data-index="${idx}">
        <span>${reg.flag} ${reg.name}</span>
      </button>
    `;
  }).join("");

  regionPillsContainer.querySelectorAll(".region-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      goToRegion(Number(pill.dataset.index));
    });
  });

  const activeReg = REGIONS[state.activeRegionIndex];
  regionHeaderTitle.textContent = `${activeReg.flag} ${activeReg.name} · 点击下方切换地区`;
}

function renderSlides() {
  const reg = REGIONS[state.activeRegionIndex];
  const chart = COMPILED_DATA[reg.id][state.currentTab];
  const isExpanded = !!state.expandedRegions[reg.id];
  const limit = isExpanded ? 50 : 10;

  const q = state.search.trim().toLowerCase();
  const filtered = q
    ? chart.tracks.filter(t => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || t.album.toLowerCase().includes(q))
    : chart.tracks.slice(0, limit);

  const trackRowsHtml = filtered.length === 0
    ? `<div class="empty">未找到匹配歌曲</div>`
    : filtered.map(t => {
          const key = `${reg.id}-${state.currentTab}-${t.rank}`;
          const isPlaying = state.playingKey === key;
          const trendSymbol = t.trend === "up" ? `▲ ${t.delta.replace("+", "")}`
            : t.trend === "down" ? `▼ ${t.delta.replace("-", "")}`
            : t.trend === "new" ? "NEW" : "—";
          const initials = t.title.slice(0, 2);
          const amSearch = `https://music.apple.com/search?term=${encodeURIComponent(t.title + " " + t.artist)}`;
          const spSearch = `https://open.spotify.com/search/${encodeURIComponent(t.title + " " + t.artist)}`;
          const qqSearch = `https://y.qq.com/n/ryqq/search?w=${encodeURIComponent(t.title + " " + t.artist)}`;
          const melonSearch = `https://www.melon.com/search/total/index.htm?q=${encodeURIComponent(t.title + " " + t.artist)}`;
          const previewKey = `${reg.id}-${state.currentTab}-${t.rank}`;
          const isPreviewActive = state.previewKey === previewKey;
          const unavailable = state.previewUnavailable.has(previewKey);
          let previewLabel = "▶ 试听 30s";
          let previewClass = "chip-preview";
          if (unavailable && !isPreviewActive) {
            previewLabel = "无试听";
            previewClass += " unavailable";
          } else if (isPreviewActive && state.previewStatus === "loading") {
            previewLabel = "加载中…";
            previewClass += " loading";
          } else if (isPreviewActive && state.previewStatus === "playing") {
            previewLabel = "❚❚ 暂停试听";
            previewClass += " playing";
          } else if (isPreviewActive && state.previewStatus === "paused") {
            previewLabel = "▶ 继续试听";
            previewClass += " playing";
          }

          return `
            <div class="track-row ${isPlaying ? "playing" : ""}" data-region="${reg.id}" data-rank="${t.rank}">
              <div class="rank-col">
                <span class="rank-num">${t.rank}</span>
                <span class="trend ${t.trend}">${trendSymbol}</span>
              </div>
              <div class="cover" style="background: ${t.color};">${initials}</div>
              <div class="track-info">
                <div class="track-title">${t.title}</div>
                <div class="track-artist">${t.artist}</div>
              </div>
              <div class="track-album">${t.album}</div>
              <div class="track-duration">${t.duration}</div>
              <div class="track-actions">
                <button class="link-chip ${previewClass}" data-preview data-region="${reg.id}" data-rank="${t.rank}" type="button" title="播放官方 30 秒试听片段">${previewLabel}</button>
                <a class="link-chip" href="${amSearch}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="跳转 Apple Music 播放完整歌曲">Apple Music 完整版 ↗</a>
                <a class="link-chip" href="${spSearch}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="跳转 Spotify 播放完整歌曲">Spotify 完整版 ↗</a>
                ${reg.id === "chinese" ? `<a class="link-chip" href="${qqSearch}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="跳转 QQ音乐 播放完整歌曲">QQ音乐 完整版 ↗</a>` : ""}
                ${reg.id === "korea" ? `<a class="link-chip" href="${melonSearch}" target="_blank" rel="noopener" onclick="event.stopPropagation()" title="跳转 Melon 播放完整歌曲">Melon 完整版 ↗</a>` : ""}
              </div>
            </div>
          `;
      }).join("");

  carouselTrack.innerHTML = `
      <div class="region-slide" data-region="${reg.id}">
        <section class="hero">
          <div class="hero-art" style="background: ${chart.gradient};">
            <span>${chart.name}</span>
          </div>
          <div>
            <div class="hero-meta">${reg.flag} ${reg.name} · ${reg.desc}</div>
            <h2 class="hero-title">${chart.name}</h2>
            <p class="hero-desc">${chart.desc}</p>
            <div class="hero-actions">
              <button class="btn-primary" data-playfirst="${reg.id}">▶ 试听榜首 30 秒</button>
              <a class="btn-secondary" href="${chart.officialUrl}" target="_blank" rel="noopener">查看官方榜单 ↗</a>
            </div>
          </div>
        </section>

        <section class="track-list" id="trackList-${reg.id}">
          ${trackRowsHtml}
        </section>

        ${!q ? `
          <div class="expand-bar">
            <button class="expand-btn" data-toggle-expand="${reg.id}">
              ${isExpanded ? "▲ 收起至前 10 首" : "▼ 展开查看前 50 首"}
            </button>
          </div>
        ` : ""}
      </div>
    `;

  bindTrackEvents();
}

function goToRegion(index) {
  if (index < 0) index = 0;
  if (index >= REGIONS.length) index = REGIONS.length - 1;
  state.activeRegionIndex = index;
  renderRegionPills();
  renderSlides();
}

function bindTrackEvents() {
  carouselTrack.querySelectorAll("[data-preview]").forEach(btn => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const regId = btn.dataset.region;
      const rank = Number(btn.dataset.rank);
      const track = COMPILED_DATA[regId][state.currentTab].tracks.find(t => t.rank === rank);
      if (track) playTrack(track, regId);
    });
  });

  carouselTrack.querySelectorAll(".track-row").forEach(row => {
    row.addEventListener("click", () => {
      const regId = row.dataset.region;
      const rank = Number(row.dataset.rank);
      const chart = COMPILED_DATA[regId][state.currentTab];
      const track = chart.tracks.find(t => t.rank === rank);
      if (track) playTrack(track, regId);
    });
  });

  carouselTrack.querySelectorAll("[data-playfirst]").forEach(btn => {
    btn.addEventListener("click", () => {
      const regId = btn.dataset.playfirst;
      const chart = COMPILED_DATA[regId][state.currentTab];
      if (chart.tracks.length > 0) playTrack(chart.tracks[0], regId);
    });
  });

  carouselTrack.querySelectorAll("[data-toggle-expand]").forEach(btn => {
    btn.addEventListener("click", () => {
      const regId = btn.dataset.toggleExpand;
      state.expandedRegions[regId] = !state.expandedRegions[regId];
      renderSlides();
    });
  });
}

const previewAudio = new Audio();
previewAudio.preload = "none";
const previewUrlCache = new Map();
const SILENT_AUDIO = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
let audioUnlocked = false;

function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  previewAudio.src = SILENT_AUDIO;
  previewAudio.play().catch(() => {});
}

previewAudio.addEventListener("ended", () => {
  state.previewStatus = "paused";
  syncPreviewUi();
});

function updatePlayerMeta(track, regId, note) {
  const reg = REGIONS.find(r => r.id === regId);
  playerCover.style.background = track.color;
  playerCover.textContent = track.title.slice(0, 2);
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  playerChartLabel.textContent = `${reg ? reg.name : ""} · #${track.rank} · ${note}`;
}

function syncPreviewUi() {
  carouselTrack.querySelectorAll("[data-preview]").forEach(btn => {
    const key = `${btn.dataset.region}-${state.currentTab}-${btn.dataset.rank}`;
    const active = key === state.previewKey;
    btn.classList.remove("playing", "loading", "unavailable");
    if (state.previewUnavailable.has(key) && !active) {
      btn.textContent = "无试听";
      btn.classList.add("unavailable");
      btn.title = "官方未提供这首歌的 30 秒试听片段";
    } else if (active && state.previewStatus === "loading") {
      btn.textContent = "加载中…";
      btn.classList.add("loading");
    } else if (active && state.previewStatus === "playing") {
      btn.textContent = "❚❚ 暂停试听";
      btn.classList.add("playing");
      btn.title = "正在播放 30 秒试听";
    } else if (active && state.previewStatus === "paused") {
      btn.textContent = "▶ 继续试听";
      btn.classList.add("playing");
    } else {
      btn.textContent = "▶ 试听 30s";
      btn.title = "播放官方 30 秒试听片段";
    }
  });

  carouselTrack.querySelectorAll(".track-row").forEach(row => {
    const key = `${row.dataset.region}-${state.currentTab}-${row.dataset.rank}`;
    row.classList.toggle("playing", key === state.previewKey && state.previewStatus === "playing");
  });
  playBtn.textContent = state.previewStatus === "playing" ? "❚❚" : "▶";
}

function artistTokens(artist) {
  return artist.toLowerCase().split(/[&,()/]/).map(token => token.trim()).filter(token => token.length > 1);
}

function trackMatchesArtist(item, artist) {
  const resultArtist = (item.artistName || "").toLowerCase();
  return artistTokens(artist).some(token => resultArtist.includes(token));
}

async function resolvePreviewUrl(track, regionId) {
  const stores = regionId === "chinese" ? ["hk", "tw", "us"]
    : regionId === "japan" ? ["jp", "us"]
    : regionId === "korea" ? ["us", "kr"]
    : regionId === "europe" ? ["gb", "us"]
    : ["us"];
  const queries = [...new Set([`${track.title} ${track.artist}`, track.title, track.artist].filter(Boolean))];

  for (const store of stores) {
    for (const query of queries) {
      const cacheKey = `${store}|${query}`;
      if (previewUrlCache.has(cacheKey)) {
        const cached = previewUrlCache.get(cacheKey);
        if (cached) return cached;
        continue;
      }
      try {
        const term = encodeURIComponent(query);
        const response = await fetch(`https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=8&country=${store}`, { cache: "force-cache" });
        if (!response.ok) { previewUrlCache.set(cacheKey, ""); continue; }
        const payload = await response.json();
        const results = (payload.results || []).filter(item => item.previewUrl);
        const match = results.find(item => trackMatchesArtist(item, track.artist)) || results[0];
        const url = match?.previewUrl || "";
        previewUrlCache.set(cacheKey, url);
        if (url) return url;
      } catch {
        previewUrlCache.set(cacheKey, "");
      }
    }
  }
  return "";
}

async function playTrack(track, regId) {
  unlockAudio();
  const key = `${regId}-${state.currentTab}-${track.rank}`;

  if (state.previewKey === key && previewAudio.src && state.previewStatus !== "loading") {
    if (!previewAudio.paused) {
      previewAudio.pause();
      state.previewStatus = "paused";
    } else {
      try {
        await previewAudio.play();
        state.previewStatus = "playing";
      } catch {
        state.previewStatus = "paused";
      }
    }
    syncPreviewUi();
    return;
  }

  state.previewKey = key;
  state.playingKey = key;
  state.isPlaying = true;
  state.previewStatus = "loading";
  syncPreviewUi();
  updatePlayerMeta(track, regId, "加载 30 秒试听…");

  const url = await resolvePreviewUrl(track, regId);
  if (state.previewKey !== key) return;

  if (!url) {
    state.previewStatus = null;
    state.previewUnavailable.add(key);
    syncPreviewUi();
    updatePlayerMeta(track, regId, "无试听片段");
    return;
  }

  previewAudio.src = url;
  try {
    await previewAudio.play();
    state.previewStatus = "playing";
    updatePlayerMeta(track, regId, "30 秒试听");
  } catch {
    state.previewStatus = null;
    state.previewUnavailable.add(key);
    updatePlayerMeta(track, regId, "试听不可用");
  }
  syncPreviewUi();
}

function stepTrack(offset) {
  const currentReg = REGIONS[state.activeRegionIndex].id;
  const chart = COMPILED_DATA[currentReg][state.currentTab];
  const isExpanded = !!state.expandedRegions[currentReg];
  const list = isExpanded ? chart.tracks : chart.tracks.slice(0, 10);
  if (!list.length) return;
  const currentIdx = list.findIndex(t => `${currentReg}-${state.currentTab}-${t.rank}` === state.playingKey);
  const nextIdx = currentIdx === -1 ? 0 : (currentIdx + offset + list.length) % list.length;
  playTrack(list[nextIdx], currentReg);
}

playBtn.addEventListener("click", async () => {
  unlockAudio();
  if (state.previewKey && previewAudio.src) {
    if (previewAudio.paused) {
      try {
        await previewAudio.play();
        state.previewStatus = "playing";
      } catch {
        state.previewStatus = "paused";
      }
    } else {
      previewAudio.pause();
      state.previewStatus = "paused";
    }
    syncPreviewUi();
    return;
  }
  const currentReg = REGIONS[state.activeRegionIndex].id;
  const chart = COMPILED_DATA[currentReg][state.currentTab];
  if (chart.tracks.length) playTrack(chart.tracks[0], currentReg);
});

prevBtn.addEventListener("click", () => stepTrack(-1));
nextBtn.addEventListener("click", () => stepTrack(1));

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderSlides();
});

themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  themeToggle.textContent = state.theme === "light" ? "深色模式" : "浅色模式";
});

function renderAll() {
  renderChartTabs();
  renderRegionPills();
  renderSlides();
  updateDataStatus();
}

renderAll();
loadLiveData();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
