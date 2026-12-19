/**
 * 京东 App 响应体净化脚本 v3.0.0
 * 适用: Egern / Surge / Loon / Quantumult X
 * 仓库: https://github.com/ReLIFE-1/egern-modules
 */
(function () {
  const req = typeof $request !== "undefined" ? $request : (typeof ctx !== "undefined" && ctx?.request ? ctx.request : null);
  const resp = typeof $response !== "undefined" ? $response : (typeof ctx !== "undefined" && ctx?.response ? ctx.response : null);
  const url = req?.url || "";
  const body = resp?.body;

  function done(result) {
    if (typeof $done === "function") {
      $done(result);
    }
  }

  function extractFunctionId(rawUrl) {
    if (!rawUrl) return "";
    const match = /[?&]functionId=([^&#]+)/.exec(rawUrl);
    if (!match) return "";
    try {
      return decodeURIComponent(match[1]);
    } catch (_) {
      return match[1];
    }
  }

  if (!body || typeof body !== "string") {
    done({});
    return;
  }

  const functionId = extractFunctionId(url);

  // 极速版广告：直接字符串替换，无需额外解析开销
  if (functionId === "lite_advertising") {
    try {
      const nextBody = body.replace(/jdLiteAdvertisingVO/g, "sooyaaabo");
      done({ body: nextBody });
    } catch (e) {
      console.log("[京东去广告] lite_advertising error: " + e);
      done({ body });
    }
    return;
  }

  try {
    const obj = JSON.parse(body);
    if (!obj || typeof obj !== "object") {
      done({ body });
      return;
    }

    if (functionId === "start") {
      // 开屏广告
      if (Array.isArray(obj.images) && obj.images.length > 0) {
        obj.images = [];
      }
      if (Array.isArray(obj.adList) && obj.adList.length > 0) {
        obj.adList = [];
      }
      if (obj.showTimesDaily !== undefined) {
        obj.showTimesDaily = 0;
      }
    } else if (functionId === "welcomeHome") {
      // 首页配置
      if (Array.isArray(obj.floorList) && obj.floorList.length > 0) {
        const delItems = new Set([
          "bottomXview",       // 底部悬浮通栏推广
          "float",             // 悬浮推广小圆图
          "photoCeiling",      // 顶部通栏动图推广
          "ruleFloat",         // 资质与规则
          "searchIcon",        // 右上角消费券
          "topRotate",         // 左上角logo
          "tabBarAtmosphere"   // 底部悬浮通栏推广
        ]);
        obj.floorList = obj.floorList.filter((i) => !delItems.has(i?.type));
      }
      if (Array.isArray(obj.webViewFloorList) && obj.webViewFloorList.length > 0) {
        obj.webViewFloorList = [];
      }
      if (obj.promotionTabs !== undefined) {
        delete obj.promotionTabs;
      }
    } else if (functionId === "deliverLayer" || functionId === "orderTrackBusiness") {
      // 物流页面
      if (obj.bannerInfo) {
        delete obj.bannerInfo;
      }
      if (Array.isArray(obj.floors) && obj.floors.length > 0) {
        const blocked = new Set(["banner", "jdDeliveryBanner"]);
        obj.floors = obj.floors.filter((i) => !blocked.has(i?.mId));
      }
    } else if (functionId === "getTabHomeInfo") {
      // 新品页面
      if (obj.result?.iconInfo) {
        delete obj.result.iconInfo;
      }
      if (obj.result?.roofTop) {
        delete obj.result.roofTop;
      }
    } else if (functionId === "myOrderInfo") {
      // 订单页面
      if (Array.isArray(obj.floors) && obj.floors.length > 0) {
        const blocked = new Set(["bannerFloor", "bpDynamicFloor", "plusFloor"]);
        const newFloors = [];
        for (const floor of obj.floors) {
          if (blocked.has(floor?.mId)) {
            continue;
          }
          if (floor?.mId === "virtualServiceCenter" && Array.isArray(floor?.data?.virtualServiceCenters)) {
            for (const item of floor.data.virtualServiceCenters) {
              if (Array.isArray(item?.serviceList)) {
                item.serviceList = item.serviceList.filter((card) => card?.serviceTitle !== "精选特惠");
              }
            }
          } else if (floor?.mId === "customerServiceFloor" && floor?.data?.moreText) {
            delete floor.data.moreIcon;
            delete floor.data.moreIcon_dark;
            floor.data.moreText = " ";
          }
          newFloors.push(floor);
        }
        obj.floors = newFloors;
      }
    } else if (functionId === "personinfoBusiness") {
      // 个人页面（兼容旧版 obj.floors 与新版 obj.others.floors）
      const blockedMids = new Set([
        "bigSaleFloor",            // 大促活动
        "buyOften",                // 常买常逛
        "marketTNFloor",           // 商业推广
        "newAttentionCard",        // 关注的频道
        "newBigSaleFloor",         // 新版大促活动
        "newStyleAttentionCard",   // 新版关注的频道
        "newsFloor",               // 京东快讯
        "noticeFloor",             // 顶部横幅
        "recommendfloor"           // 我的推荐
      ]);

      const cleanPersonFloors = (floors) => {
        if (!Array.isArray(floors) || floors.length === 0) return floors;
        const result = [];
        for (const floor of floors) {
          if (blockedMids.has(floor?.mId)) {
            continue;
          }
          if (floor?.mId === "basefloorinfo" && floor?.data) {
            delete floor.data.commonPopup;
            delete floor.data.commonPopup_dynamic;
            delete floor.data.floatLayer;
            if (Array.isArray(floor.data.commonTips)) {
              floor.data.commonTips = [];
            }
            if (Array.isArray(floor.data.commonWindows)) {
              floor.data.commonWindows = [];
            }
          } else if (floor?.mId === "orderIdFloor" && Array.isArray(floor?.data?.commentRemindInfo?.infos)) {
            floor.data.commentRemindInfo.infos = [];
          } else if (floor?.mId === "userinfo" && floor?.data) {
            delete floor.data.newPlusBlackCard;
          }
          result.push(floor);
        }
        return result;
      };

      if (Array.isArray(obj.floors)) {
        obj.floors = cleanPersonFloors(obj.floors);
      }
      if (Array.isArray(obj.others?.floors)) {
        obj.others.floors = cleanPersonFloors(obj.others.floors);
      }
    } else if (functionId === "basicConfig") {
      // 禁用内部 Socket 监控、HTTPDNS 与直连 VIP
      if (obj.data?.JDMessage?.socketmonitor) {
        obj.data.JDMessage.socketmonitor.isSocketEstablishedAhead = 0;
        obj.data.JDMessage.socketmonitor.isSocketReport = 0;
      }
      if (obj.data?.JDHttpToolKit) {
        if (obj.data.JDHttpToolKit.httpdns && typeof obj.data.JDHttpToolKit.httpdns === "object") {
          obj.data.JDHttpToolKit.httpdns.httpdns = 0;
        } else if ("httpdns" in obj.data.JDHttpToolKit) {
          delete obj.data.JDHttpToolKit.httpdns;
        }
        delete obj.data.JDHttpToolKit.dnsvipV6;
        delete obj.data.JDHttpToolKit.dnsvip;
      }
    } else if (functionId === "serverConfig") {
      // 禁用 serverConfig 中的 HTTPDNS 与直连 VIP
      if (obj.serverConfig && typeof obj.serverConfig === "object") {
        delete obj.serverConfig.httpdns;
        delete obj.serverConfig.dnsvip;
        delete obj.serverConfig.dnsvip_v6;
      }
    } else if (functionId === "cart") {
      // 购物车空状态推荐楼层
      if (obj.cartLocationMap?.loc_emptyCartFloor2) {
        delete obj.cartLocationMap.loc_emptyCartFloor2;
      }
      if (obj.emptyCartRecommendFloor) {
        delete obj.emptyCartRecommendFloor;
      }
    }

    done({ body: JSON.stringify(obj) });
  } catch (e) {
    console.log("[京东去广告] purge error: " + e);
    done({ body });
  }
})();
