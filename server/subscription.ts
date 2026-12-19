import { parse } from "yaml";
import type { ClashConfig } from "../types/clash.ts";

export default async function fetchSubscription(
	url: string,
	ua: string = "mihomo/v1.19.35"
): Promise<ClashConfig> {
	const response = await fetch(url, {
		headers: {
			"User-Agent": ua,
		},
	});
	if (!response.ok) throw new Error(`请求失败，HTTP ${response.status}`);
	const parsedObject = parseClashObject(await response.text());
	return parsedObject;
}

function parseClashObject(text: string): ClashConfig {
	const parsedClashConfigObject = parse(text) as ClashConfig;
	if (!Array.isArray(parsedClashConfigObject.proxies))
		throw new Error("解析后的文件非有效 Mihomo 订阅。");
	return parsedClashConfigObject;
}
