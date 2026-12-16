/**
 * 三国城池 / 要地经纬度表
 * 古今地名对照参考《中国历史地图集》第三册
 */
import type { City } from './types';

export const CITIES: City[] = [
  // ===== 司隶 · 京畿 =====
  { name: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62 },
  { name: '长安', modernLocation: '陕西西安', lon: 108.94, lat: 34.27 },
  { name: '弘农', modernLocation: '河南灵宝北', lon: 110.88, lat: 34.53 },
  { name: '潼关', modernLocation: '陕西潼关', lon: 110.3, lat: 34.54, pass: true },
  { name: '武关', modernLocation: '陕西丹凤', lon: 110.4, lat: 33.6, pass: true },
  { name: '虎牢关', modernLocation: '河南荥阳汜水', lon: 113.23, lat: 34.85, pass: true },
  { name: '蓝田', modernLocation: '陕西蓝田', lon: 109.32, lat: 34.15 },
  { name: '新安', modernLocation: '河南渑池东', lon: 111.77, lat: 34.76 },

  // ===== 豫州 · 兖州 =====
  { name: '许县', modernLocation: '河南许昌', lon: 113.85, lat: 34.04 },
  { name: '陈留', modernLocation: '河南开封陈留', lon: 114.48, lat: 34.75 },
  { name: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76 },
  { name: '中牟', modernLocation: '河南中牟', lon: 113.98, lat: 34.72 },
  { name: '荥阳', modernLocation: '河南荥阳', lon: 113.38, lat: 34.79 },
  { name: '成皋', modernLocation: '河南荥阳汜水', lon: 113.21, lat: 34.84 },
  { name: '陈国', modernLocation: '河南淮阳', lon: 114.88, lat: 33.73 },
  { name: '汝南', modernLocation: '河南汝南', lon: 114.36, lat: 33.01 },
  { name: '谯县', modernLocation: '安徽亳州', lon: 115.78, lat: 33.87 },
  { name: '小沛', modernLocation: '江苏沛县', lon: 116.93, lat: 34.73 },
  { name: '濮阳', modernLocation: '河南濮阳', lon: 115.03, lat: 35.77 },
  { name: '鄄城', modernLocation: '山东鄄城', lon: 115.51, lat: 35.57 },
  { name: '定陶', modernLocation: '山东菏泽定陶', lon: 115.56, lat: 35.07 },
  { name: '昌邑', modernLocation: '山东巨野南', lon: 116.03, lat: 35.24 },
  { name: '东阿', modernLocation: '山东阳谷东北', lon: 116.21, lat: 36.12 },

  // ===== 冀州 · 并州 · 幽州 =====
  { name: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27 },
  { name: '魏郡', modernLocation: '河北磁县南', lon: 114.37, lat: 36.37 },
  { name: '黎阳', modernLocation: '河南浚县', lon: 114.54, lat: 35.67 },
  { name: '邯郸', modernLocation: '河北邯郸', lon: 114.54, lat: 36.63 },
  { name: '界桥', modernLocation: '河北威县东', lon: 115.13, lat: 36.97 },
  { name: '南皮', modernLocation: '河北南皮', lon: 117.03, lat: 38.04 },
  { name: '渤海', modernLocation: '河北南皮一带', lon: 117.0, lat: 38.0 },
  { name: '平原', modernLocation: '山东平原', lon: 116.44, lat: 37.16 },
  { name: '阳武', modernLocation: '河南原阳', lon: 113.96, lat: 35.01 },
  { name: '白马', modernLocation: '河南滑县东', lon: 114.92, lat: 35.58 },
  { name: '延津', modernLocation: '河南延津北', lon: 114.19, lat: 35.31 },
  { name: '仓亭', modernLocation: '山东阳谷北', lon: 115.79, lat: 36.12 },
  { name: '太原', modernLocation: '山西太原', lon: 112.55, lat: 37.87 },
  { name: '晋阳', modernLocation: '山西太原西南', lon: 112.5, lat: 37.78 },
  { name: '雁门', modernLocation: '山西代县', lon: 112.96, lat: 39.07, pass: true },
  { name: '蓟城', modernLocation: '北京西南', lon: 116.36, lat: 39.86 },
  { name: '涿郡', modernLocation: '河北涿州', lon: 115.97, lat: 39.49 },
  { name: '柳城', modernLocation: '辽宁朝阳南', lon: 120.45, lat: 41.57 },
  { name: '白狼山', modernLocation: '辽宁喀左', lon: 119.78, lat: 41.12 },
  { name: '易京', modernLocation: '河北雄县', lon: 116.11, lat: 38.99 },

  // ===== 徐州 · 青州 =====
  { name: '下邳', modernLocation: '江苏睢宁古邳', lon: 118.01, lat: 34.09 },
  { name: '彭城', modernLocation: '江苏徐州', lon: 117.18, lat: 34.26 },
  { name: '广陵', modernLocation: '江苏扬州', lon: 119.42, lat: 32.39 },
  { name: '淮阴', modernLocation: '江苏淮安', lon: 119.02, lat: 33.62 },
  { name: '北海', modernLocation: '山东昌乐', lon: 118.84, lat: 36.7 },
  { name: '临淄', modernLocation: '山东淄博临淄', lon: 118.3, lat: 36.83 },
  { name: '即墨', modernLocation: '山东平度', lon: 120.45, lat: 36.39 },

  // ===== 荆州（三国争夺最激烈之地） =====
  { name: '襄阳', modernLocation: '湖北襄阳', lon: 112.14, lat: 32.04 },
  { name: '樊城', modernLocation: '湖北襄阳樊城', lon: 112.13, lat: 32.08 },
  { name: '南阳', modernLocation: '河南南阳', lon: 112.53, lat: 33.0 },
  { name: '宛城', modernLocation: '河南南阳宛城', lon: 112.53, lat: 33.01 },
  { name: '新野', modernLocation: '河南新野', lon: 112.36, lat: 32.52 },
  { name: '江夏', modernLocation: '湖北武汉新洲', lon: 114.32, lat: 30.84 },
  { name: '夏口', modernLocation: '湖北武汉汉口', lon: 114.29, lat: 30.58 },
  { name: '江陵', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34 },
  { name: '南郡', modernLocation: '湖北荆州', lon: 112.23, lat: 30.35 },
  { name: '公安', modernLocation: '湖北公安', lon: 112.22, lat: 29.93 },
  { name: '乌林', modernLocation: '湖北洪湖', lon: 113.46, lat: 29.85 },
  { name: '赤壁', modernLocation: '湖北赤壁市西北', lon: 113.93, lat: 29.72 },
  { name: '华容', modernLocation: '湖北监利', lon: 112.91, lat: 29.82 },
  { name: '夷陵', modernLocation: '湖北宜昌', lon: 111.29, lat: 30.73 },
  { name: '猇亭', modernLocation: '湖北宜昌猇亭', lon: 111.44, lat: 30.53 },
  { name: '秭归', modernLocation: '湖北秭归', lon: 110.98, lat: 30.83 },
  { name: '麦城', modernLocation: '湖北当阳东南', lon: 111.79, lat: 30.82 },
  { name: '当阳', modernLocation: '湖北当阳', lon: 111.79, lat: 30.83 },
  { name: '长沙', modernLocation: '湖南长沙', lon: 112.94, lat: 28.23 },
  { name: '桂阳', modernLocation: '湖南郴州', lon: 113.03, lat: 25.79 },
  { name: '零陵', modernLocation: '湖南永州', lon: 111.61, lat: 26.43 },
  { name: '武陵', modernLocation: '湖南常德', lon: 111.69, lat: 29.04 },

  // ===== 扬州 · 江东 =====
  { name: '寿春', modernLocation: '安徽寿县', lon: 116.79, lat: 32.58 },
  { name: '合肥', modernLocation: '安徽合肥', lon: 117.23, lat: 31.82 },
  { name: '逍遥津', modernLocation: '安徽合肥东北', lon: 117.31, lat: 31.87 },
  { name: '庐江', modernLocation: '安徽庐江', lon: 117.29, lat: 31.26 },
  { name: '皖城', modernLocation: '安徽潜山', lon: 116.57, lat: 30.63 },
  { name: '濡须口', modernLocation: '安徽含山', lon: 118.04, lat: 31.49 },
  { name: '建业', modernLocation: '江苏南京', lon: 118.8, lat: 32.06 },
  { name: '秣陵', modernLocation: '江苏南京', lon: 118.82, lat: 32.0 },
  { name: '京口', modernLocation: '江苏镇江', lon: 119.45, lat: 32.2 },
  { name: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3 },
  { name: '会稽', modernLocation: '浙江绍兴', lon: 120.58, lat: 30.0 },
  { name: '丹阳', modernLocation: '安徽当涂', lon: 118.49, lat: 31.57 },
  { name: '豫章', modernLocation: '江西南昌', lon: 115.89, lat: 28.68 },
  { name: '柴桑', modernLocation: '江西九江', lon: 115.97, lat: 29.71 },
  { name: '鄱阳', modernLocation: '江西鄱阳', lon: 116.67, lat: 29.0 },

  // ===== 益州 · 汉中 =====
  { name: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67 },
  { name: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07 },
  { name: '南郑', modernLocation: '陕西汉中', lon: 107.03, lat: 33.0 },
  { name: '阳平关', modernLocation: '陕西勉县', lon: 106.66, lat: 33.16, pass: true },
  { name: '定军山', modernLocation: '陕西勉县', lon: 106.67, lat: 33.06 },
  { name: '葭萌关', modernLocation: '四川广元昭化', lon: 105.72, lat: 32.33, pass: true },
  { name: '剑阁', modernLocation: '四川剑阁', lon: 105.43, lat: 32.29, pass: true },
  { name: '绵竹', modernLocation: '四川绵竹', lon: 104.2, lat: 31.33 },
  { name: '雒城', modernLocation: '四川广汉', lon: 104.28, lat: 30.98 },
  { name: '江州', modernLocation: '重庆', lon: 106.55, lat: 29.56 },
  { name: '白帝城', modernLocation: '重庆奉节', lon: 109.46, lat: 31.03 },
  { name: '永安', modernLocation: '重庆奉节', lon: 109.47, lat: 31.04 },
  { name: '街亭', modernLocation: '甘肃庄浪东南', lon: 106.09, lat: 35.0 },
  { name: '天水', modernLocation: '甘肃甘谷', lon: 105.35, lat: 34.73 },
  { name: '冀城', modernLocation: '甘肃甘谷', lon: 105.34, lat: 34.74 },
  { name: '祁山', modernLocation: '甘肃礼县', lon: 105.16, lat: 33.76 },
  { name: '五丈原', modernLocation: '陕西岐山', lon: 107.62, lat: 34.38 },
  { name: '陈仓', modernLocation: '陕西宝鸡', lon: 107.24, lat: 34.37 },
  { name: '散关', modernLocation: '陕西宝鸡西南', lon: 106.9, lat: 34.3, pass: true },
  { name: '上邽', modernLocation: '甘肃天水', lon: 105.72, lat: 34.58 },
  { name: '狄道', modernLocation: '甘肃临洮', lon: 103.86, lat: 35.38 },
  { name: '南中', modernLocation: '云南曲靖一带', lon: 103.8, lat: 25.49 },
  { name: '建宁', modernLocation: '云南曲靖', lon: 103.8, lat: 25.5 },
  { name: '越嶲', modernLocation: '四川西昌', lon: 102.27, lat: 27.9 },

  // ===== 凉州 · 雍凉 =====
  { name: '武威', modernLocation: '甘肃武威', lon: 102.64, lat: 37.93 },
  { name: '姑臧', modernLocation: '甘肃武威', lon: 102.63, lat: 37.94 },
  { name: '金城', modernLocation: '甘肃兰州', lon: 103.83, lat: 36.06 },
  { name: '陇西', modernLocation: '甘肃临洮', lon: 103.85, lat: 35.39 },
  { name: '枹罕', modernLocation: '甘肃临夏', lon: 103.21, lat: 35.6 },

  // ===== 交州 =====
  { name: '交趾', modernLocation: '越南河内', lon: 105.85, lat: 21.03 },
  { name: '番禺', modernLocation: '广东广州', lon: 113.27, lat: 23.13 },
];

/** 按名称查找城池 */
export function getCity(name: string): City | undefined {
  return CITIES.find((c) => c.name === name);
}
