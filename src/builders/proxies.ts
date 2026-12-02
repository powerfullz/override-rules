// 构建 proxies 节点列表，目前只有 forceUDP 选项，影响节点的 udp 字段。
import type { ProxyNode } from "../types/proxy";
import type { ForceUDP } from "../types/args";

export function buildProxies(nodes: ProxyNode[], forceUDP: ForceUDP): ProxyNode[] {
    return nodes.map((node) => {
        switch (forceUDP) {
            case 0:
                node.udp = false;
                break;
            case 1:
                break;
            case 2:
                node.udp = true;
                break;
        }
        return node;
    });
}
