/**
 * 菜鸟 App 响应体净化脚本 v2.0.0
 * 适用: Egern / Surge / Loon / Quantumult X
 * Repository: https://github.com/ReLIFE-1/egern-modules
 */
const url = $request.url || "";
let body = $response.body;

function cleanHomepageDataList(dataList) {
  if (!Array.isArray(dataList)) return dataList;
  const blockedIcons = new Set([
    "618cjhb",
    "bgxq",
    "cncy",
    "cngy",
    "cngreen",
    "cnhs",
    "dtxb",
    "gjjf",
    "jkymd",
    "ljjq",
    "ttlhb",
    "xybg"
  ]);
  const result = [];
  for (const item of dataList) {
    const type = item?.type || "";
    if (
      type === "big_banner_area_v870" ||
      type === "todo_list_v860" ||
      type.includes("banner_area") ||
      type.includes("promotion")
    ) {
      continue;
    }
    if (type.includes("kingkong") && Array.isArray(item?.bizData?.items)) {
      for (const entry of item.bizData.items) {
        if (entry && typeof entry === "object") {
          entry.rightIcon = null;
          entry.bubbleText = null;
        }
      }
    } else if (type.includes("icons_scroll") && Array.isArray(item?.bizData?.items)) {
      item.bizData.items = item.bizData.items.filter((entry) => !blockedIcons.has(entry?.key));
      for (const entry of item.bizData.items) {
        if (entry && typeof entry === "object") {
          entry.rightIcon = null;
          entry.bubbleText = null;
        }
      }
    }
    result.push(item);
  }
  return result;
}

if (body) {
  try {
    const obj = JSON.parse(body);

    if (obj && typeof obj === "object") {
      // 1. 开屏 RTB / 批量广告 / 信息流广告（保留设置页 materialId=39017 / pitId=1329）
      if (url.includes("mtop.cainiao.guoguo.nbnetflow.ads")) {
        const apiName = String(obj.api || "");
        if (
          url.includes("nbnetflow.ads.index") ||
          apiName.startsWith("mtop.cainiao.guoguo.nbnetflow.ads.index")
        ) {
          obj.data = { result: [] };
        } else {
          const first = Array.isArray(obj.data?.result) ? obj.data.result[0] : null;
          const matId = first?.materialId != null ? String(first.materialId) : "";
          const pitId = first?.pitId != null ? String(first.pitId) : "";
          if (matId !== "39017" && pitId !== "1329") {
            obj.data = {};
          }
        }
      }
      // 2. 菜鸟 ADX FlyAd 开屏广告
      else if (url.includes("mtop.cainiao.adx.flyad.getad")) {
        obj.data = {};
      }
      // 3. 首页底部商品瀑布流（使用官方隐藏标记避免 8.11+ 显示加载失败占位卡）
      else if (url.includes("mtop.cainiao.nbcps.presentation.fetch")) {
        obj.data = {
          component: {
            properties: { visible: "false" },
            type: "nbcps"
          }
        };
      }
      // 4. 首页与个人中心端到端页面（兼容 2025/2026 数组结构与旧版对象结构）
      else if (url.includes("mtop.cainiao.app.e2e.engine")) {
        if (Array.isArray(obj.data?.data)) {
          for (const block of obj.data.data) {
            if (
              block?.config?.type === "search_2025" &&
              block?.data?.search?.data?.data &&
              typeof block.data.search.data.data === "object"
            ) {
              block.data.search.data.data.items = [];
            }
          }
        } else if (obj.data?.data && typeof obj.data.data === "object") {
          for (const key of ["banner", "activity", "asset", "vip", "wallet"]) {
            if (key in obj.data.data) {
              delete obj.data.data[key];
            }
          }
          if (obj.data.data.data && typeof obj.data.data.data === "object") {
            delete obj.data.data.data.operationList;
            if (obj.data.data.data.mainSearch?.bizData) {
              delete obj.data.data.data.mainSearch.bizData.searchContents;
            }
          }
        }
      }
      // 5. 发现页固定资源卡片 780001
      else if (url.includes("mtop.com.cainiao.longquan.place.getpageresourcecontent")) {
        if (obj.data?.result?.placeContentMap?.["780001"]) {
          delete obj.data.result.placeContentMap["780001"].contentList;
        }
      }
      // 6. 首页协议配置接口
      else if (url.includes("mtop.cainiao.nbpresentation.protocol.homepage.get")) {
        if (obj.data?.result?.dataList) {
          obj.data.result.dataList = cleanHomepageDataList(obj.data.result.dataList);
        }
      }
      // 7. 首页聚合接口
      else if (url.includes("mtop.cainiao.nbpresentation.homepage.merge.get")) {
        for (let i = 0; i < 6; i++) {
          const key = `mtop.cainiao.nbpresentation.protocol.homepage.get.cn@${i}`;
          if (obj.data?.[key]?.data?.result?.dataList) {
            obj.data[key].data.result.dataList = cleanHomepageDataList(
              obj.data[key].data.result.dataList
            );
          }
        }
      }
      // 8. 取件空页面推广组件
      else if (url.includes("mtop.cainiao.nbpresentation.pickup.empty.page.get")) {
        if (Array.isArray(obj.data?.result?.content?.middle)) {
          const blockedTemplates = new Set([
            "guoguo_pickup_empty_page_relation_add",
            "guoguo_pickup_helper_feedback",
            "guoguo_pickup_helper_tip_view"
          ]);
          obj.data.result.content.middle = obj.data.result.content.middle.filter(
            (item) => !blockedTemplates.has(item?.template?.name)
          );
        }
      }
      // 9. 消息中心营销消息
      else if (url.includes("mtop.nbfriend.message.conversation.list")) {
        if (Array.isArray(obj.data?.data)) {
          obj.data.data = obj.data.data.filter((item) =>
            item?.conversationId?.includes("logistic_message")
          );
        }
      }
      // 10. 搜索栏热词兜底
      else if (url.includes("mtop.cainiao.adkeyword")) {
        if (obj.data?.result?.adHotKeywords) {
          obj.data.result.adHotKeywords = [];
        }
      }

      body = JSON.stringify(obj);
    }
  } catch (err) {
    // 保持原始数据，避免影响正常查件
  }
  $done({ body });
} else {
  $done({});
}
