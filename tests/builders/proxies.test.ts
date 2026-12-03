import { buildProxies } from "../../src/builders/proxies";
import { it, describe } from "node:test";
import assert from "node:assert/strict";
import type { ProxyNode } from "../../src/types/proxy";

function createProxies(): ProxyNode[] {
    return [
        {
            name: "HK01",
            udp: true,
        },
        {
            name: "SG01",
        },
        {
            name: "JP01",
            udp: false,
        },
    ] as ProxyNode[];
}

describe("buildProxies", () => {
    it("udp=0时强制关闭节点udp功能", () => {
        const proxies = buildProxies(createProxies(), 0);
        for (const proxy of proxies) {
            assert.strictEqual(proxy.udp, false);
        }
    });

    it("udp=1时保留节点原始配置,", () => {
        const proxies = buildProxies(createProxies(), 1);
        assert.strictEqual(proxies[0].udp, true);
        assert.strictEqual(proxies[1].udp, undefined);
        assert.strictEqual(proxies[2].udp, false);
    });

    it("udp=2时强制开启节点udp功能", () => {
        const proxies = buildProxies(createProxies(), 2);
        for (const proxy of proxies) {
            assert.strictEqual(proxy.udp, true);
        }
    });
});
