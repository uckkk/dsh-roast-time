import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "烤箱时间估算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "roast_time",
    description: "烤箱时间估算：按参数精确计算，返回详细结果（经验参考）。",
    parameters: {"kind":{"type":"string","description":"食材：整鸡/烤牛排/烤猪排/烤鱼，默认整鸡"},"weight_kg":{"type":"number","description":"重量（公斤），默认1.5"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const kind = a.kind || "整鸡";
  const w = Number(a.weight_kg || 1.5);
  let perKg, base;
  if (kind === "整鸡") { perKg = 22; base = 20; }
  else if (kind === "烤牛排") { perKg = 15; base = 0; }
  else if (kind === "烤猪排") { perKg = 25; base = 15; }
  else if (kind === "烤鱼") { perKg = 12; base = 10; }
  else { perKg = 20; base = 15; }
  const minutes = Math.round(base + w * perKg);
  return { output: { food: kind, weight_kg: w, minutes: minutes, note: "烤箱180-200°C经验时间（整鸡按每公斤22分钟+20分钟预热余量），请用温度计确认中心温度。" } };
})(args),
  }));
}

export { apply, inject, name };
