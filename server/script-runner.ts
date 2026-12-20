// 接受一个 Script URL 和 脚本 URL， 输出一个转换以后的 ClashConfig。

import type { ClashConfig } from "../types/clash";

// export default async function scriptRunner(scriptUrl: string, clashConfig: ClashConfig): Promise<ClashConfig> {
// 	 const script = fetchScript(scriptUrl);
//	 return convertedClashConfig as ClashConfig;
// }

async function fetchScript(scriptUrl: string): Promise<string> {
	const response = await fetch(scriptUrl);
	if (!response.ok) throw new Error(`请求失败，HTTP ${response.status}`);
	return response.text();
}
