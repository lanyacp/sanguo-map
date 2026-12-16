/**
 * 东吴人物数据（14 人）
 * 正史以《三国志·吴书》为主，裴注引《江表传》《吴录》等；演义情节标注 kind: 'novel'
 */
import type { Figure } from './types';

export const WU_FIGURES: Figure[] = [
  // ===== 孙策 =====
  {
    id: 'sunce', name: '孙策', courtesyName: '伯符', faction: 'wu',
    birthYear: 175, deathYear: 200, birthplace: '吴郡富春',
    color: '#dc2626', tagline: '小霸王 · 六年平定江东',
    intro: '孙坚长子，孙权长兄，东吴基业的实际开创者。容貌俊美、好笑语，性阔达听受，善于用人。短短六年扫平江东，遇刺重伤而死，年仅二十六。弟称帝后追尊长沙桓王。',
    events: [
      { year: 175, age: 1, location: '吴郡富春', modernLocation: '浙江杭州富阳', lon: 119.95, lat: 30.05, role: '出生', description: '孙策为孙坚长子，母吴氏梦月入怀而生策。' },
      { year: 191, age: 17, location: '曲阿', modernLocation: '江苏丹阳', lon: 119.57, lat: 31.99, role: '葬父·守孝', description: '孙坚攻刘表被黄祖军士射杀，孙策十七岁，迎葬父于曲阿，渡江居江都，结纳豪俊，立志复仇。' },
      { year: 194, age: 20, location: '寿春', modernLocation: '安徽寿县', lon: 116.79, lat: 32.58, role: '袁术部将', description: '孙策以玉玺为质向袁术借兵三千、马数百匹，开始渡江创业，与周瑜合兵。' },
      { year: 195, age: 21, location: '牛渚', modernLocation: '安徽马鞍山', lon: 118.47, lat: 31.7, role: '折冲校尉', description: '孙策渡江攻刘繇，破牛渚营、下秣陵、入曲阿，所向披靡，旬日之间聚众两万、马千余匹，威震江东。' },
      { year: 196, age: 22, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '会稽太守', description: '孙策攻取吴郡、会稽，自领会稽太守，以张昭、张纮、秦松、陈端为谋主，周瑜、朱治等为将。' },
      { year: 199, age: 25, location: '皖城', modernLocation: '安徽潜山', lon: 116.57, lat: 30.63, role: '讨逆将军·吴侯', description: '孙策与周瑜攻皖城，破庐江太守刘勋，得乔公二女，策自纳大乔、瑜纳小乔。' },
      { year: 200, age: 26, location: '丹徒', modernLocation: '江苏镇江', lon: 119.45, lat: 32.2, role: '讨逆将军', description: '孙策单骑出猎，被原吴郡太守许贡的门客伏击，面颊中箭，创甚。', quotes: [{ text: '举江东之众，决机于两陈之间，与天下争衡，卿不如我；举贤任能，各尽其心，以保江东，我不知卿。', source: '三国志·孙策传（临终语孙权）', kind: 'history' }] },
      { year: 200, age: 26, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '伤重而逝', description: '孙策召张昭等嘱以后事，以印绶授弟孙权，当夜去世，年二十六。', anecdotes: [{ title: '小霸王', content: '演义与正史皆称孙策勇盖一世，曹操听闻孙策平定江南，呼猘儿难与争锋；于吉事件正史载策杀道士于吉后常见其幻影。', source: '三国志·孙策传', kind: 'history' }] },
    ],
  },

  // ===== 孙权 =====
  {
    id: 'sunquan', name: '孙权', courtesyName: '仲谋', faction: 'wu',
    birthYear: 182, deathYear: 252, birthplace: '吴郡富春',
    color: '#b91c1c', tagline: '生子当如孙仲谋 · 东吴大帝',
    intro: '三国时期孙吴开国皇帝，孙坚次子。十九岁继承兄业，据江东五十二年，任才尚计，故能自擅江表，成鼎峙之业。晚年立储之争致朝政动荡。',
    events: [
      { year: 182, age: 1, location: '下邳', modernLocation: '江苏睢宁古邳', lon: 118.01, lat: 34.09, role: '出生', description: '孙权出生时任下邳丞的孙坚任上，方颐大口，目有精光，孙坚以为异相。' },
      { year: 200, age: 19, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '讨虏将军·会稽太守', description: '孙策遇刺身亡，临终以事授权，孙权哭未息，张昭扶其上马巡军，周瑜将兵赴丧，局面初定。' },
      { year: 208, age: 27, location: '柴桑', modernLocation: '江西九江', lon: 115.97, lat: 29.71, role: '讨虏将军', description: '曹操大军南下，张昭等主降，鲁肃、周瑜主战，孙权拔刀斫前奏案曰诸将吏敢复有言当迎操者与此案同，决意联刘抗曹。', battle: 'battle_chibi', quotes: [{ text: '老贼欲废汉自立久矣，徒忌二袁、吕布、刘表与孤耳。今数雄已灭，惟孤尚存，孤与老贼势不两立。', source: '三国志·吴主传裴注', kind: 'history' }] },
      { year: 213, age: 32, location: '濡须口', modernLocation: '安徽含山', lon: 118.04, lat: 31.49, role: '行车骑将军', description: '孙权以吕蒙濡须坞抵御曹操四十万大军，相持月余，曹操望东吴舟船军伍整肃，叹生子当如孙仲谋而退。', battle: 'battle_ruxu' },
      { year: 215, age: 34, location: '合肥', modernLocation: '安徽合肥', lon: 117.23, lat: 31.82, role: '行车骑将军', description: '孙权率十万众围合肥，被张辽八百勇士突袭，逍遥津撤退时险些被擒，凌统、甘宁死战、骏马跃津桥得脱。', battle: 'battle_xiaoyaojin' },
      { year: 219, age: 38, location: '公安', modernLocation: '湖北公安', lon: 112.22, lat: 29.93, role: '骠骑将军·荆州牧', description: '孙权乘关羽北伐，命吕蒙白衣渡江偷袭荆州，擒杀关羽，全据长江。', battle: 'battle_xiangfan' },
      { year: 222, age: 41, location: '夷陵', modernLocation: '湖北宜昌猇亭', lon: 111.44, lat: 30.53, role: '吴王', description: '陆逊火烧连营大败刘备。孙权向魏称臣受封吴王，改元黄武，实际独立。', battle: 'battle_yiling' },
      { year: 229, age: 48, location: '武昌', modernLocation: '湖北鄂州', lon: 114.89, lat: 30.4, role: '东吴皇帝', description: '孙权在武昌称帝，国号吴，改元黄龙，九月迁都建业，三国鼎立正式完成。' },
      { year: 252, age: 71, location: '建业', modernLocation: '江苏南京', lon: 118.8, lat: 32.06, role: '病逝', description: '孙权病逝建业，年七十一，谥大皇帝，在位二十四年（称帝后），是三国在位最久的统治者。晚年二宫之争废太子和、赐死鲁王霸，国本动摇。' },
    ],
  },

  // ===== 周瑜 =====
  {
    id: 'zhouyu', name: '周瑜', courtesyName: '公瑾', faction: 'wu',
    birthYear: 175, deathYear: 210, birthplace: '庐江舒县',
    color: '#ef4444', tagline: '美周郎 · 赤壁之战的吴军统帅',
    intro: '东吴名将，杰出军事家，官至偏将军、南郡太守。壮有姿貌、精意于音乐，与孙策总角之好，辅佐孙策平定江东。赤壁之战指挥孙刘联军大破曹操，奠定三分天下。年仅三十六岁病卒于巴丘。',
    events: [
      { year: 175, age: 1, location: '庐江舒县', modernLocation: '安徽庐江', lon: 117.29, lat: 31.26, role: '出生', description: '周瑜出身庐江大族，从祖父周景、周忠皆为汉太尉，与孙策同岁，推道南大宅让与孙策，有无通共。' },
      { year: 195, age: 21, location: '历阳', modernLocation: '安徽和县', lon: 118.36, lat: 31.72, role: '建威中郎将', description: '孙策东渡，周瑜将兵迎之，助策渡江攻横江、当利，下秣陵、湖孰、江乘，入曲阿。' },
      { year: 199, age: 25, location: '皖城', modernLocation: '安徽潜山', lon: 116.57, lat: 30.63, role: '中护军', description: '孙策与周瑜攻皖城，破刘勋，得乔公二女皆国色，策纳大乔、瑜纳小乔。' },
      { year: 200, age: 26, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '中护军', description: '孙策遇刺，周瑜将兵赴丧，与张昭共掌众事辅佐孙权。' },
      { year: 208, age: 34, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '左都督', description: '曹操南下，周瑜自鄱阳还，为孙权分析曹军弱点：北土未安、马超韩遂为后患；舍鞍马仗舟楫非其所长；盛寒无马草；中原兵远涉江湖不习水土必生疾病；荆州降兵狐疑未附。随后与程普为左右督，率三万人溯江，火攻大破曹操二十余万。', battle: 'battle_chibi', quotes: [{ text: '操虽托名汉相，其实汉贼也。', source: '三国志·周瑜传', kind: 'history' }] },
      { year: 209, age: 35, location: '南郡', modernLocation: '湖北荆州', lon: 112.24, lat: 30.35, role: '偏将军·南郡太守', description: '赤壁后周瑜乘胜进攻江陵的曹仁，大战一年，亲自跨马掠阵，右胁中箭，仍舆案行营激扬将士，逼退曹仁，夺得南郡。' },
      { year: 210, age: 36, location: '巴丘', modernLocation: '湖南岳阳', lon: 113.13, lat: 29.37, role: '偏将军', description: '周瑜提出取蜀并张鲁、联马超、以襄阳蹙曹操的隆中对级战略，整军途经巴丘时箭创复发，病卒，年三十六。孙权素服举哀。', anecdotes: [{ title: '三气周瑜', content: '演义写周瑜气量狭小、被诸葛亮三气而死，临终既生瑜何生亮。正史中周瑜性度恢廓，与诸葛亮交集不多，周瑜之死是箭伤复发，与亮无关。', source: '三国演义', kind: 'novel' }, { title: '群英会·苦肉计', content: '演义的群英会蒋干中计、连环计多为虚构。黄盖诈降火攻正史有载，但苦肉计细节、曹操杀蔡瑁张允为虚构。', source: '三国演义', kind: 'novel' }] },
    ],
  },

  // ===== 鲁肃 =====
  {
    id: 'lusu', name: '鲁肃', courtesyName: '子敬', faction: 'wu',
    birthYear: 172, deathYear: 217, birthplace: '临淮东城',
    color: '#dc2626', tagline: '榻上对策 · 孙刘联盟的守护者',
    intro: '东吴杰出的战略家、外交家，官至横江将军。最早提出鼎足江东、竟长江所极的榻上策，早于隆中对七年，一生力主孙刘联盟。',
    events: [
      { year: 172, age: 1, location: '临淮东城', modernLocation: '安徽定远', lon: 117.69, lat: 32.52, role: '出生', description: '鲁肃家富于财，性好施与，周瑜过求粮，肃指一囷三千斛米与之，遂结至亲。' },
      { year: 200, age: 29, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '宾客', description: '周瑜荐鲁肃，孙权合榻对饮，肃陈榻上策：汉室不可复兴、曹操不可卒除，惟有鼎足江东、剿黄祖伐刘表、竟长江所极据而有之，然后建号帝王以图天下。' },
      { year: 208, age: 37, location: '柴桑', modernLocation: '江西九江', lon: 115.97, lat: 29.71, role: '赞军校尉', description: '众皆主降，鲁肃独追孙权于廊下，曰将军迎操欲安所归，又建议召周瑜，促成抗曹。', battle: 'battle_chibi' },
      { year: 210, age: 39, location: '江陵', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '汉昌太守', description: '周瑜卒，鲁肃代其兵，力主借南郡给刘备共拒曹操，曹操闻之落笔于地。' },
      { year: 215, age: 44, location: '长沙', modernLocation: '湖南长沙', lon: 112.94, lat: 28.23, role: '汉昌太守', description: '孙刘争荆州，鲁肃邀关羽单刀相会，数责之，后刘备惧曹操取汉中，以湘水为界议和。' },
      { year: 217, age: 46, location: '陆口', modernLocation: '湖北嘉鱼', lon: 113.92, lat: 29.92, role: '横江将军', description: '鲁肃病逝陆口，年四十六，诸葛亮为发哀。治军整顿、禁令必行。' },
    ],
  },

  // ===== 吕蒙 =====
  {
    id: 'lvmeng', name: '吕蒙', courtesyName: '子明', faction: 'wu',
    birthYear: 178, deathYear: 220, birthplace: '汝南富陂',
    color: '#b91c1c', tagline: '士别三日当刮目相待 · 白衣渡江',
    intro: '东吴名将，官至虎威将军、南郡太守，封孱陵侯。少年从军，后发愤读书、学识英博，白衣渡江擒关羽、全据荆州。',
    events: [
      { year: 178, age: 1, location: '汝南富陂', modernLocation: '安徽阜南', lon: 115.6, lat: 32.58, role: '出生', description: '吕蒙少南渡依姊夫邓当，年十五六窃随当击山越。' },
      { year: 207, age: 30, location: '江夏', modernLocation: '湖北武汉', lon: 114.32, lat: 30.84, role: '平北都尉', description: '吕蒙从孙权征黄祖，先登斩都督陈就，黄祖弃城走被擒，封横野中郎将。' },
      { year: 208, age: 31, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '横野中郎将', description: '随周瑜大破曹操于赤壁，又围曹仁于江陵、救甘宁于夷陵。', battle: 'battle_chibi' },
      { year: 210, age: 33, location: '寻阳', modernLocation: '湖北黄梅', lon: 115.95, lat: 29.9, role: '偏将军', description: '孙权劝蒙读书，蒙笃志不倦，鲁肃过寻阳拊其背曰非复吴下阿蒙，蒙答士别三日即更刮目相待。', anecdotes: [{ title: '刮目相看', content: '孙权劝学之事正史有载，为中国劝学经典。', source: '三国志·吕蒙传裴注', kind: 'history' }] },
      { year: 217, age: 40, location: '濡须口', modernLocation: '安徽含山', lon: 118.04, lat: 31.49, role: '虎威将军', description: '吕蒙筑濡须坞拒曹操，又献计赚零陵郝普。', battle: 'battle_ruxu' },
      { year: 219, age: 42, location: '江陵', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '汉昌太守', description: '吕蒙称病，以陆逊麻痹关羽，使精兵白衣摇橹扮商贾尽除江边屯候，士仁麋芳降，入江陵抚慰家属、严明军纪，关羽军无战心，荆州遂定。', battle: 'battle_xiangfan' },
      { year: 220, age: 43, location: '公安', modernLocation: '湖北公安', lon: 112.22, lat: 29.93, role: '孱陵侯', description: '吕蒙擒关羽后封孱陵侯，未受爵即疾病发，孙权迎置内殿多方医治，年四十二卒，遗令丧事务从简约。' },
    ],
  },

  // ===== 陆逊 =====
  {
    id: 'luxun', name: '陆逊', courtesyName: '伯言', faction: 'wu',
    birthYear: 183, deathYear: 245, birthplace: '吴郡吴县',
    color: '#ef4444', tagline: '火烧连营 · 出将入相',
    intro: '东吴杰出的政治家、军事家，官至上大将军、丞相，封江陵侯。孙策女婿。夷陵书生拜将大破刘备，石亭破曹休，后卷入二宫之争，愤恚而卒。',
    events: [
      { year: 183, age: 1, location: '吴郡吴县', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '出生', description: '陆逊出身江东大族，少孤，年二十一仕孙权幕府，后娶孙策女。' },
      { year: 219, age: 37, location: '陆口', modernLocation: '湖北嘉鱼', lon: 113.92, lat: 29.92, role: '偏将军', description: '吕蒙荐逊代己，谓其未有远名非羽所忌，逊卑辞赞美关羽，羽尽撤守兵，白衣渡江得以实现。', battle: 'battle_xiangfan' },
      { year: 222, age: 40, location: '夷陵', modernLocation: '湖北宜昌猇亭', lon: 111.44, lat: 30.53, role: '大都督·假节', description: '陆逊统朱然潘璋等五万拒刘备，诸将不服，逊案剑明纪，相持七八月待蜀军兵疲、处处结营，乃令各持茅草火攻，破四十余营，死者万数，刘备夜遁白帝。', battle: 'battle_yiling', quotes: [{ text: '臣初嫌之水陆俱进，今反舍船就步，处处结营，察其布置必无他变，伏愿至尊高枕不以为念。', source: '三国志·陆逊传', kind: 'history' }] },
      { year: 228, age: 46, location: '石亭', modernLocation: '安徽潜山', lon: 116.31, lat: 30.81, role: '上大将军', description: '周鲂诈降，陆逊三道俱进大破曹休于石亭，斩获万余，次年孙权称帝。', battle: 'battle_dongkou_shiting' },
      { year: 245, age: 63, location: '建业', modernLocation: '江苏南京', lon: 118.8, lat: 32.06, role: '丞相', description: '陆逊任丞相，力陈太子孙和为正统、鲁王宜有秩差，辞情危切，孙权累遣中使责让，逊愤恚卒，家无余财，孙休时追谥昭侯。' },
    ],
  },

  // ===== 甘宁 =====
  {
    id: 'ganning', name: '甘宁', courtesyName: '兴霸', faction: 'wu',
    birthYear: 175, deathYear: 220, birthplace: '巴郡临江',
    color: '#dc2626', tagline: '锦帆贼 · 百骑劫曹营',
    intro: '东吴名将，官至西陵太守、折冲将军。少年好游侠，聚少年带铃劫掠，人称锦帆贼，归吴后屡立奇功。',
    events: [
      { year: 175, age: 1, location: '巴郡临江', modernLocation: '重庆忠县', lon: 108.04, lat: 30.29, role: '锦帆贼', description: '甘宁少聚轻薄少年，负毦带铃，民闻铃声即知，接待隆厚者与之交欢，否则夺其资货。' },
      { year: 207, age: 33, location: '江东', modernLocation: '江苏', lon: 119.0, lat: 32.0, role: '归孙权', description: '宁不得志于黄祖，于是归吴，周瑜吕蒙共荐，权加异同旧臣，宁劝权早取黄祖渐规巴蜀。' },
      { year: 208, age: 34, location: '夷陵', modernLocation: '湖北宜昌', lon: 111.29, lat: 30.73, role: '升城督', description: '甘宁以数百人据夷陵，曹仁五六千围攻，宁谈笑自若，周瑜用吕蒙计解围。', battle: 'battle_chibi' },
      { year: 213, age: 39, location: '濡须口', modernLocation: '安徽含山', lon: 118.04, lat: 31.49, role: '前部督', description: '宁选百余人夜入曹营，斩数十级而还，作鼓吹称万岁，北军惊骇。', battle: 'battle_ruxu', quotes: [{ text: '孟德有张辽，孤有兴霸，足相敌也。', source: '三国志·甘宁传裴注（孙权语）', kind: 'history' }] },
      { year: 215, age: 41, location: '合肥', modernLocation: '安徽合肥', lon: 117.23, lat: 31.82, role: '折冲将军', description: '逍遥津甘宁与凌统死战，厉声问鼓吹何以不作，壮气毅然，护孙权得脱。', battle: 'battle_xiaoyaojin' },
      { year: 220, age: 46, location: '西陵', modernLocation: '湖北宜昌', lon: 111.3, lat: 30.7, role: '西陵太守', description: '甘宁约此时病逝，孙权痛惜。演义写其夷陵被沙摩柯射杀为虚构。' },
    ],
  },

  // ===== 太史慈 =====
  {
    id: 'taishici', name: '太史慈', courtesyName: '子义', faction: 'wu',
    birthYear: 166, deathYear: 206, birthplace: '东莱黄县',
    color: '#ef4444', tagline: '笃烈信义 · 猿臂善射',
    intro: '东汉末年名将，官至建昌都尉。身长七尺七寸，美须髯，善射弦不虚发，曾单骑突围救孔融、神亭战孙策，年四十一早逝。',
    events: [
      { year: 166, age: 1, location: '东莱黄县', modernLocation: '山东龙口', lon: 120.51, lat: 37.64, role: '郡曹史', description: '慈少好学，仕郡奏曹史，以毁州章知名，避祸辽东。' },
      { year: 193, age: 28, location: '都昌', modernLocation: '山东昌邑', lon: 116.07, lat: 34.71, role: '求救刘备', description: '孔融被黄巾围，慈连日出壕射敌以麻痹，第三日突围至平原，请刘备发兵三千，围解。' },
      { year: 195, age: 30, location: '神亭岭', modernLocation: '江苏丹阳', lon: 119.4, lat: 31.85, role: '刘繇部将', description: '慈与一骑遇孙策十三骑，便前斗，策揽得慈手戟，慈亦得策兜鍪，会救兵至解散。', anecdotes: [{ title: '神亭岭大战', content: '演义写慈与策酣斗数百回合、互换兜鍪，正史有载。', source: '三国志·太史慈传', kind: 'history' }] },
      { year: 196, age: 31, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '折冲中郎将', description: '孙策解缚拜慈，令往豫章安抚刘繇余众，左右疑其不还，策独信之，慈果如期返。' },
      { year: 206, age: 41, location: '建昌', modernLocation: '江西奉新', lon: 115.4, lat: 28.7, role: '建昌都尉', description: '慈督诸将拒刘磐，磐绝迹。年四十一卒，临终呼大丈夫当带三尺剑立不世之功。', quotes: [{ text: '大丈夫生于乱世，当带三尺之剑，立不世之功；今所志未遂，奈何死乎！', source: '三国志·太史慈传裴注', kind: 'history' }] },
    ],
  },

  // ===== 黄盖 =====
  {
    id: 'huanggai', name: '黄盖', courtesyName: '公覆', faction: 'wu',
    birthYear: 145, deathYear: 215, birthplace: '零陵泉陵',
    color: '#b91c1c', tagline: '赤壁火攻的实际执行者',
    intro: '东吴三代元老，官至偏将军、武陵太守。随孙坚、策、权三代，赤壁献火攻诈降计、亲行纵火，为赤壁首功。',
    events: [
      { year: 145, age: 1, location: '零陵泉陵', modernLocation: '湖南永州', lon: 111.61, lat: 26.42, role: '出生', description: '黄盖少孤，辛苦备尝，有壮志，好读书讲兵事。' },
      { year: 190, age: 46, location: '长沙', modernLocation: '湖南长沙', lon: 112.94, lat: 28.23, role: '别部司马', description: '孙坚举义，盖从之，随孙策渡江，擐甲周旋、蹈刃屠城。' },
      { year: 208, age: 64, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '丹阳都尉', description: '盖建议火攻，先书诈降，预备走舸系大船后，同时发火，时风盛猛延烧岸上营落，曹军败退。盖中流矢堕水，为韩当救起。', battle: 'battle_chibi', quotes: [{ text: '今寇众我寡，难与持久。然观操军船舰首尾相接，可烧而走也。', source: '三国志·周瑜传（黄盖语）', kind: 'history' }] },
      { year: 215, age: 71, location: '武陵', modernLocation: '湖南常德', lon: 111.69, lat: 29.04, role: '偏将军', description: '武陵蛮反，盖以五百人开城门半入乃击，平定郡境，后病卒官，国人图画祠祭。', anecdotes: [{ title: '苦肉计', content: '演义写盖当众受杖、阚泽下诈降书。正史载诈降属实，无挨打与阚泽之事。', source: '三国演义', kind: 'novel' }] },
    ],
  },

  // ===== 程普 =====
  {
    id: 'chengpu', name: '程普', courtesyName: '德谋', faction: 'wu',
    birthYear: 138, deathYear: 215, birthplace: '右北平土垠',
    color: '#dc2626', tagline: '程公 · 东吴最老宿将',
    intro: '东吴三代名将，官至荡寇将军、江夏太守。有容貌计略，攻城野战身被创夷，诸将中年最长，皆呼程公。',
    events: [
      { year: 138, age: 1, location: '右北平土垠', modernLocation: '河北丰润', lon: 118.15, lat: 39.83, role: '州郡吏', description: '程普初为州郡吏，有容貌计略，善于应对。' },
      { year: 190, age: 53, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '孙坚部将', description: '普从坚破黄巾、破董卓于阳人，身被创夷。' },
      { year: 208, age: 71, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '右督', description: '普先以年长数侮瑜，瑜折节不校，普后敬服，告人曰与周公瑾交若饮醇醪不觉自醉。与瑜破曹操于乌林。', battle: 'battle_chibi' },
      { year: 210, age: 73, location: '南郡', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '荡寇将军', description: '瑜卒，普代南郡太守，还镇江夏，迁荡寇将军后卒，性好施与喜士大夫。' },
    ],
  },

  // ===== 周泰 =====
  {
    id: 'zhoutai', name: '周泰', courtesyName: '幼平', faction: 'wu',
    birthYear: 167, deathYear: 229, birthplace: '九江下蔡',
    color: '#dc2626', tagline: '宣城救主 · 一身伤痕十二处',
    intro: '东吴名将，官至平虏将军、汉中太守（遥领）、奋威将军，封陵阳侯。与蒋钦随孙策左右，数战有功，宣城曾以肉身护孙权身被十二创，肤如刻画。',
    events: [
      { year: 195, age: 29, location: '会稽', modernLocation: '浙江绍兴', lon: 120.58, lat: 30.0, role: '别部司马', description: '泰与蒋钦随孙策为左右，服事恭敬，数战有功，策入会稽，署别部司马，授兵。' },
      { year: 197, age: 31, location: '宣城', modernLocation: '安徽宣城', lon: 118.76, lat: 30.95, role: '宜春长', description: '孙权爱泰为人，请以自给。策讨六县山贼，权住宣城，使士自卫不能千人，意尚忽略，不治围落，而山贼数千人卒至，权始得上马，而贼锋刃已交于左右，或斫中马鞍，众莫能自定，惟泰奋激投身卫权，胆气倍人，左右由泰并能就战，贼既解散，泰身被十二创，良久乃苏，是日无泰，权几危殆。' },
      { year: 208, age: 42, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '平虏将军', description: '泰与周瑜程普拒曹操于赤壁，又从攻曹仁于南郡，荆州平定，将兵屯岑。', battle: 'battle_chibi' },
      { year: 217, age: 51, location: '濡须口', modernLocation: '安徽含山', lon: 118.04, lat: 31.49, role: '平虏将军', description: '曹操出濡须，泰复赴击，退，留督濡须，拜平虏将军。时朱然、徐盛等皆在所部，并不伏，权特为案行至濡须坞，因会诸将，大为酣乐，权自行酒到泰前，命泰解衣，权手自指其创痕，问以所起，泰辄记昔战斗处以对，毕，使复服，欢宴极夜，其明日，遣使者授以御盖，于是盛等乃伏。', battle: 'battle_ruxu' },
      { year: 219, age: 53, location: '荆州', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '奋威将军', description: '后权破关羽，欲进图蜀，拜泰汉中太守、奋威将军，封陵阳侯，黄武中卒。', battle: 'battle_xiangfan' },
    ],
  },

  // ===== 凌统 =====
  {
    id: 'lingtong', name: '凌统', courtesyName: '公绩', faction: 'wu',
    birthYear: 189, deathYear: 217, birthplace: '吴郡余杭',
    color: '#ef4444', tagline: '国士之风 · 逍遥津三百死士断后',
    intro: '东吴名将，官至偏将军。父凌操从孙策征黄祖中矢死，统年十五袭父兵。虽在军旅，亲贤接士，轻财重义，有国士之风。逍遥津率亲近三百人陷阵护权，左右尽死、身亦被创，度权已免乃还。',
    events: [
      { year: 203, age: 15, location: '夏口', modernLocation: '湖北武汉', lon: 114.29, lat: 30.58, role: '别部司马', description: '父操从权伐黄祖，中流矢死，统年十五，左右多称述者，权亦以操死国事，拜统别部司马，行破贼都尉，使摄父兵。后从击山贼，权使统与督陈勤会饮酒，勤刚任气，轻侮统，统流涕不答，众因罢出，勤道路悖傲，统不忍，引刀斫勤，数日乃死，军还，统自拘于军正，权壮其果毅，使得以功赎罪。' },
      { year: 208, age: 20, location: '江夏', modernLocation: '湖北武汉', lon: 114.32, lat: 30.84, role: '承烈都尉', description: '权复征江夏，统为前锋，与所厚健儿数十人共乘一船，常去大兵数十里，行入右江，斩黄祖将张硕，尽获船人，还以白权，引军兼道，水陆并集，祖将陈就逆拒，统先搏其城，于是大获，权以统为承烈都尉。' },
      { year: 208, age: 20, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '承烈都尉', description: '与周瑜等拒破曹公于乌林，遂攻曹仁，迁为校尉。', battle: 'battle_chibi' },
      { year: 215, age: 27, location: '逍遥津', modernLocation: '安徽合肥东北', lon: 117.31, lat: 31.87, role: '偏将军', description: '权彻军，前部已发，魏将张辽等奄至津北，权使追还前兵，兵去已远，势不相及，统率亲近三百人陷阵，扶捍权出，敌已毁桥，桥之属者两版，权策马驱驰，统复还战，左右尽死，身亦被创，所杀数十人，度权已免乃还，统痛亲近无反者，悲不自胜，权引袂拭之，谓曰公绩，亡者已矣，苟使卿在，何患无人。', battle: 'battle_xiaoyaojin' },
      { year: 217, age: 29, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '偏将军', description: '统得精兵万余，过本县恭敬尽礼，事毕当出，会病卒，年二十九，权拊床哀坐，数日减膳。' },
    ],
  },

  // ===== 徐盛 =====
  {
    id: 'xusheng', name: '徐盛', courtesyName: '文向', faction: 'wu',
    birthYear: 177, deathYear: 228, birthplace: '琅邪莒县',
    color: '#dc2626', tagline: '疑城退曹丕 · 建计火攻破曹休',
    intro: '东吴名将，官至建武将军、安东将军，封芜湖侯。遭乱客居吴，以勇气闻。濡须、洞口诸役身当矢石，黄武三年于长江以百里疑城、浮船假楼退魏文帝曹丕大军，诸将所不及。',
    events: [
      { year: 200, age: 24, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '别部司马', description: '盛遭乱客居吴，以勇气闻，孙权统事，以为别部司马，授兵五百人，守柴桑长，拒黄祖。' },
      { year: 208, age: 32, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '校尉', description: '盛随周瑜拒曹公于赤壁。后从攻合肥，会遇疫疾，兵皆尽，盛独将兵上赴突阵，张辽奄至，陈武斗死，盛被创失矛，齐举兵拒之，盛还得矛。', battle: 'battle_chibi' },
      { year: 222, age: 46, location: '洞口', modernLocation: '安徽和县', lon: 118.36, lat: 31.72, role: '建武将军', description: '曹休出洞口，盛与吕范、全琮渡江拒守，遭大风船人多丧，盛收余兵与休夹江，休使兵就船攻盛，盛以少御多，敌不能克，各引军退，迁安东将军，封芜湖侯。' },
      { year: 224, age: 48, location: '建业', modernLocation: '江苏南京', lon: 118.8, lat: 32.06, role: '安东将军', description: '魏文帝大出有渡江之志，盛建计从建业筑围，作薄落，围上设假楼，江中浮船，诸将以为无益，盛不听，固立之。文帝到广陵，望围愕然，弥漫数百里，而江水盛长，便引军退，诸将乃伏。', quotes: [{ text: '魏人虽众，而不敢逼，盛之功也。', source: '三国志·徐盛传裴注', kind: 'history' }] },
      { year: 228, age: 52, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '安东将军', description: '黄武中盛卒，子楷袭爵领兵。盛忠而勤强，有胆略器用，好为万人督，诸将莫及。' },
    ],
  },

  // ===== 丁奉 =====
  {
    id: 'dingfeng', name: '丁奉', courtesyName: '承渊', faction: 'wu',
    birthYear: 186, deathYear: 271, birthplace: '庐江安丰',
    color: '#ef4444', tagline: '雪中奋短兵 · 四朝元老定内乱',
    intro: '东吴后期柱石，官至右大司马、左军师，封安丰侯。少以骁勇为小将，属甘宁、陆逊、潘璋等，数随征伐，战斗常冠军，每斩将搴旗，身被创夷。后官至极品，定孙綝之乱，历孙权、孙亮、孙休、孙皓四朝。',
    events: [
      { year: 220, age: 35, location: '吴郡', modernLocation: '江苏苏州', lon: 120.62, lat: 31.3, role: '偏将军', description: '奉少以骁勇为小将，属甘宁、陆逊、潘璋等，数随征伐，战斗常冠军，每斩将搴旗，身被创夷，稍迁偏将军。' },
      { year: 252, age: 67, location: '东兴', modernLocation: '安徽含山', lon: 118.04, lat: 31.49, role: '冠军将军', description: '魏遣诸葛诞、胡遵等攻东兴，诸葛恪率军拒之，诸将皆曰敌闻太傅自来必遁，奉独不然。奉辟诸军使下道，帅麾下三千人径进，时北风吹，奉举帆二日至，遂据徐塘，天寒雪，敌诸将置酒高会，奉见其前部兵少，相谓取封侯爵赏正在今日，乃使兵皆解铠、着兜鍪、持短兵，敌人从楼上望见笑之，不即设备，奉率兵破敌前屯，会吕据等至，魏军遂溃，迁灭寇将军，进封都乡侯。', quotes: [{ text: '取封侯爵赏，正在今日！', source: '三国志·丁奉传', kind: 'history' }] },
      { year: 253, age: 68, location: '淮南', modernLocation: '安徽寿县', lon: 116.79, lat: 32.58, role: '虎威将军', description: '魏将文钦来降，以奉为虎威将军，从孙峻至寿春迎之，与敌追军战于高亭，奉跨马持矛突入其阵中，斩首数百，获其军器，进封安丰侯。' },
      { year: 258, age: 73, location: '建业', modernLocation: '江苏南京', lon: 118.8, lat: 32.06, role: '大将军', description: '孙休即位，与张布谋，欲诛权臣孙綝，布曰丁奉虽不能吏书而计略过人、能断大事，休召奉，奉献计以腊会，请綝拜，陛下但勿忧，乃斩綝，奉迁大将军，加左右都护。' },
      { year: 271, age: 86, location: '建业', modernLocation: '江苏南京', lon: 118.8, lat: 32.06, role: '右大司马', description: '建衡三年奉卒。奉贵而有功，渐以骄矜，或有毁之者，皓追以前出军事，徙奉家于临川，然其一生定乱功高，为东吴后期第一名将。' },
    ],
  },
];