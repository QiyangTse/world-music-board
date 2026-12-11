const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "outputs", "data");
const OUT_FILE = path.join(DATA_DIR, "spotify.json");
const APP_JS = path.join(ROOT, "outputs", "app.js");
const IS_DEMO = process.argv.includes("--demo");

const PLAYLISTS = {
  chinese: { id: "37i9dQZEVXbMnZEatlMSiu", name: "Spotify 华语流行 Top 50" },
  japan: { id: "37i9dQZEVXbKXQ4mDTEBXq", name: "Spotify 日本 Top 50" },
  korea: { id: "37i9dQZEVXbJZGli0rRP3r", name: "Spotify 韩国 Top 50" },
  us: { id: "37i9dQZEVXbLRmgF1e5w47", name: "Spotify 美国 Top 50" },
  europe: { id: "37i9dQZEVXbLnolsZ8PSNw", name: "Spotify 英国 Top 50" }
};

const COLORS = ["#fa243c", "#0984e3", "#6c5ce7", "#00b894", "#fdcb6e", "#e17055", "#e84393", "#00cec9", "#2ecc71", "#2d3436"];

function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
}

function formatDuration(ms) {
  const total = Math.round(ms / 1000);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function trackKey(track) {
  return `${track.title}||${track.artist}`.toLowerCase();
}

function applyTrends(tracks, previous) {
  const oldRanks = new Map((previous?.tracks || []).map(t => [trackKey(t), t.rank]));
  return tracks.map(track => {
    const oldRank = oldRanks.get(trackKey(track));
    if (!oldRank) return { ...track, trend: "new", delta: "NEW" };
    if (oldRank > track.rank) return { ...track, trend: "up", delta: `+${oldRank - track.rank}` };
    if (oldRank < track.rank) return { ...track, trend: "down", delta: `-${track.rank - oldRank}` };
    return { ...track, trend: "same", delta: "—" };
  });
}

async function getToken() {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret) {
    throw new Error("缺少 SPOTIFY_CLIENT_ID / SPOTIFY_CLIENT_SECRET，请写在 scripts/.env 或环境变量中。");
  }
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });
  if (!res.ok) throw new Error(`获取 Spotify Token 失败：${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

async function fetchPlaylistTracks(token, playlistId) {
  const fields = encodeURIComponent("items(track(id,name,artists(name),album(name),duration_ms,external_urls.spotify))");
  const request = async endpoint => {
    const res = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/${endpoint}?limit=50&fields=${fields}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error(`${endpoint}: ${res.status} ${await res.text()}`);
    return (await res.json()).items || [];
  };

  let items;
  try {
    items = await request("items");
  } catch (error) {
    items = await request("tracks");
  }

  return items
    .map(item => item.track)
    .filter(track => track && track.name)
    .slice(0, 50)
    .map((track, index) => ({
      rank: index + 1,
      title: track.name,
      artist: track.artists.map(a => a.name).join(" & "),
      album: track.album?.name || "",
      duration: formatDuration(track.duration_ms || 0),
      url: track.external_urls?.spotify || "",
      color: COLORS[index % COLORS.length],
      trend: "same",
      delta: "—"
    }));
}

function loadSeedsFromAppJs() {
  const source = fs.readFileSync(APP_JS, "utf8");
  const element = {
    addEventListener() {},
    querySelectorAll() { return []; },
    classList: { toggle() {} },
    style: {},
    textContent: "",
    innerHTML: "",
    value: ""
  };
  const sandbox = {
    console,
    document: {
      getElementById: () => element,
      querySelectorAll: () => [],
      documentElement: { setAttribute() {} }
    },
    window: { addEventListener() {} }
  };
  vm.createContext(sandbox);
  vm.runInContext(`${source}\nglobalThis.__EXPORT__ = COMPILED_DATA;`, sandbox);
  return sandbox.__EXPORT__;
}

async function buildDemo() {
  const compiled = loadSeedsFromAppJs();
  const regions = {};
  for (const [regionId, playlist] of Object.entries(PLAYLISTS)) {
    const seed = compiled[regionId]?.spotify;
    regions[regionId] = {
      playlistId: playlist.id,
      name: seed?.name || playlist.name,
      tracks: (seed?.tracks || []).map((track, index) => ({ ...track, rank: index + 1 }))
    };
  }
  return { source: "内置示例（--demo，未联网）", demo: true, generatedAt: new Date().toISOString(), regions };
}

async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });

  let previous = null;
  if (fs.existsSync(OUT_FILE)) {
    try { previous = JSON.parse(fs.readFileSync(OUT_FILE, "utf8")); } catch { previous = null; }
  }

  if (IS_DEMO) {
    const demo = await buildDemo();
    fs.writeFileSync(OUT_FILE, JSON.stringify(demo, null, 2), "utf8");
    console.log(`已生成示例数据：${OUT_FILE}`);
    return;
  }

  loadEnvFile();
  const token = await getToken();
  const regions = {};
  for (const [regionId, playlist] of Object.entries(PLAYLISTS)) {
    console.log(`拉取 ${playlist.name} ...`);
    const tracks = await fetchPlaylistTracks(token, playlist.id);
    regions[regionId] = {
      playlistId: playlist.id,
      name: playlist.name,
      tracks: applyTrends(tracks, previous?.regions?.[regionId])
    };
    console.log(`  ${tracks.length} 首`);
  }

  const payload = { source: "Spotify Web API", demo: false, generatedAt: new Date().toISOString(), regions };
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2), "utf8");
  console.log(`已写入：${OUT_FILE}`);
}

main().catch(error => {
  console.error(`失败：${error.message}`);
  process.exit(1);
});
