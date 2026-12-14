/**
 * DNS 相关的静态默认值。
 */

/**
 * 默认的 fake-ip 过滤域名列表：这些域名不会被 fake-ip 机制代理。
 *
 * 部分条目同步自 ShellCrash 的 fake_ip_filter.list：
 * https://github.com/juewuy/ShellCrash/blob/dev/public/fake_ip_filter.list
 */
export const FAKE_IP_FILTER: readonly string[] = [
	// 规则集
	"geosite:connectivity-check",
	"geosite:cn",

	// 局域网与保留域名
	"*.lan",
	"*.localdomain",
	"*.example",
	"*.invalid",
	"*.localhost",
	"*.test",
	"*.local",
	"*.home.arpa",
	"*.direct",

	// NTP 时间同步
	"time.*.com",
	"time.*.gov",
	"time.*.edu.cn",
	"time.*.apple.com",
	"time-ios.apple.com",
	"time1.*.com",
	"time2.*.com",
	"time3.*.com",
	"time4.*.com",
	"time5.*.com",
	"time6.*.com",
	"time7.*.com",
	"ntp.*.com",
	"ntp1.*.com",
	"ntp2.*.com",
	"ntp3.*.com",
	"ntp4.*.com",
	"ntp5.*.com",
	"ntp6.*.com",
	"ntp7.*.com",
	"*.time.edu.cn",
	"*.ntp.org.cn",
	"+.pool.ntp.org",
	"time1.cloud.tencent.com",

	// STUN / Teredo
	"*.stun.*.*",
	"*.stun.*.*.*",
	"+.stun.*.*",
	"+.stun.*.*.*",
	"+.stun.*.*.*.*",
	"+.stun.*.*.*.*.*",
	"stun.*.*",
	"stun.*.*.*",
	"*.*.stun.playstation.net",
	"teredo.*.*.*",
	"teredo.*.*",

	// Apple 软件更新与 iCloud
	"*.icloud.com",
	"swscan.apple.com",
	"mesu.apple.com",
	"swquery.apple.com",
	"swdownload.apple.com",
	"swcdn.apple.com",
	"swdist.apple.com",

	// 网易云音乐
	"music.163.com",
	"*.music.163.com",
	"*.126.net",

	// 百度音乐
	"musicapi.taihe.com",
	"music.taihe.com",

	// 酷狗音乐
	"songsearch.kugou.com",
	"trackercdn.kugou.com",

	// 酷我音乐
	"*.kuwo.cn",

	// JOOX 音乐
	"api-jooxtt.sanook.com",
	"api.joox.com",
	"joox.com",

	// QQ 音乐
	"y.qq.com",
	"*.y.qq.com",
	"streamoc.music.tc.qq.com",
	"mobileoc.music.tc.qq.com",
	"isure.stream.qqmusic.qq.com",
	"dl.stream.qqmusic.qq.com",
	"aqqmusic.tc.qq.com",
	"amobile.music.tc.qq.com",

	// 虾米音乐
	"*.xiami.com",

	// 咪咕音乐
	"*.music.migu.cn",
	"music.migu.cn",

	// Windows 网络连接检测
	"*.msftconnecttest.com",
	"+.msftconnecttest.com",
	"*.msftncsi.com",
	"+.msftncsi.com",

	// QQ / 微信登录
	"localhost.ptlogin2.qq.com",
	"localhost.sec.qq.com",
	"localhost.*.weixin.qq.com",
	"+.kk-rays.com",

	// Steam
	"+.steamcontent.com",

	// Nintendo Switch
	"*.*.*.srv.nintendo.net",
	"+.srv.nintendo.net",
	"*.n.n.srv.nintendo.net",
	"+.cdn.nintendo.net",

	// Microsoft Xbox
	"xbox.*.*.microsoft.com",
	"xbox.*.microsoft.com",
	"*.*.xboxlive.com",
	"xnotify.xboxlive.com",
	"*.ipv6.microsoft.com",

	// Wotgame / Battle.net
	"+.battle.net",
	"+.battlenet.com.cn",
	"+.wotgame.cn",
	"+.wggames.cn",
	"+.wowsgame.cn",
	"+.wargaming.net",

	// Golang 模块代理
	"proxy.golang.org",

	// Linksys 路由器
	"heartbeat.belkin.com",
	"*.linksys.com",
	"*.linksyssmartwifi.com",

	// ASUS 路由器
	"*.router.asus.com",

	// Google
	"lens.l.google.com",
	"na.b.g-tun.com",

	// Final Fantasy XIV
	"*.square-enix.com",
	"*.finalfantasyxiv.com",
	"*.ffxiv.com",
	"*.ff14.sdo.com",
	"ff.dorado.sdo.com",

	// Bilibili
	"*.mcdn.bilivideo.cn",
	"www.bilibili.com",
	"api.bilibili.com",
	"a.w.bilicdn1.com",

	// Disney Plus
	"+.media.dssott.com",

	// shark007 Codecs
	"shark007.net",

	// 米家 / 小米
	"Mijia Cloud",
	"dig.io.mi.com",
	"+.market.xiaomi.com",

	// 招商银行
	"+.cmbchina.com",
	"+.cmbimg.com",

	// AdGuard
	"adguardteam.github.io",
	"adrules.top",
	"anti-ad.net",
	"local.adguard.org",
	"static.adtidy.org",

	// 迅雷
	"+.sandai.net",
	"+.n0808.com",

	// T-Mobile / Ultra Mobile VoWiFi
	"+.3gppnetwork.org",
	"+.pub.3gppnetwork.org",

	// 网易 UU 加速器
	"+.uu.163.com",
	"ps.res.netease.com",

	// 向日葵远程控制
	"+.oray.com",
	"+.orayimg.com",

	// LOL 语音
	"+.gcloudcs.com",
	"+.gcloudsdk.com",

	// DDNS
	"+.dynv6.net",

	// 国内直播
	"+.jjvip8.com",
	"www.douyu.com",
	"activityapi.huya.com",
	"activityapi.huya.com.w.cdngslb.com",

	// 其他
	"speedtest.cros.wr.pvp.net",
	"+.apt-agent.com",
	"tailscale.com",
	"*.tailscale.com",
];

/** 默认 DNS 服务器（已经足够）。 */
export const DEFAULT_NAMESERVERS: readonly string[] = [
	"223.5.5.5",
	"119.29.29.29",
	"180.184.1.1",
	"180.76.76.76",
	"101.226.4.6",
	"1.2.4.8",
];
