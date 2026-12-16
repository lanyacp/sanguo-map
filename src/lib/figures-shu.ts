/**
 * 蜀汉人物数据（13 人）
 * 正史以《三国志·蜀书》为主，裴注引《汉晋春秋》《襄阳记》等；演义情节标注 kind: 'novel'
 */
import type { Figure } from './types';

export const SHU_FIGURES: Figure[] = [
  // ===== 刘备 =====
  {
    id: 'liubei', name: '刘备', courtesyName: '玄德', faction: 'shu',
    birthYear: 161, deathYear: 223, birthplace: '涿郡涿县',
    color: '#15803d', tagline: '汉室之胄 · 从织席贩履到开国称帝',
    intro: '西汉中山靖王刘胜之后，蜀汉开国皇帝，谥号昭烈帝。出身寒微，半生颠沛流离，以弘毅宽厚、知人待士终成帝业。',
    events: [
      { year: 161, age: 1, location: '涿郡', modernLocation: '河北涿州', lon: 115.97, lat: 39.49, role: '出生', description: '刘备出生于涿郡涿县，少时家贫，与母贩履织席为业，所居东南角篱上有桑树高五丈余，遥望如小车盖。', quotes: [{ text: '吾必当乘此羽葆盖车。', source: '三国志·先主传', kind: 'history' }] },
      { year: 184, age: 24, location: '涿郡', modernLocation: '河北涿州', lon: 115.97, lat: 39.49, role: '率义兵讨黄巾', description: '黄巾起义爆发，刘备得中山大商张世平、苏双资助聚众，关羽、张飞来投，从此一生追随。', anecdotes: [{ title: '桃园三结义', content: '演义载刘关张在桃园结为异姓兄弟，立誓同生共死。正史仅载三人"寝则同床，恩若兄弟"，并未结拜。', source: '三国演义', kind: 'novel' }] },
      { year: 194, age: 34, location: '小沛', modernLocation: '江苏沛县', lon: 116.93, lat: 34.73, role: '豫州刺史', description: '曹操攻徐州陶谦，刘备率兵救援，陶谦表其为豫州刺史，屯小沛。陶谦病重，以徐州相让。' },
      { year: 199, age: 39, location: '许县', modernLocation: '河南许昌', lon: 113.85, lat: 34.04, role: '左将军·宜城亭侯', description: '刘备依附曹操，被表为左将军。曹操与之"煮酒论英雄"，刘备借机脱身。', quotes: [{ text: '今天下英雄，唯使君与操耳。本初之徒，不足数也。', source: '三国志·先主传（曹操语）', kind: 'history' }], anecdotes: [{ title: '煮酒论英雄', content: '曹操青梅煮酒，纵论天下英雄，一句"今天下英雄，唯使君与操耳"惊得刘备落箸，借雷声掩饰。', source: '三国演义', kind: 'novel' }] },
      { year: 207, age: 47, location: '新野', modernLocation: '河南新野', lon: 112.36, lat: 32.52, role: '屯兵新野', description: '刘备屯新野，三顾茅庐，请得诸葛亮出山，如鱼得水。', anecdotes: [{ title: '三顾茅庐', content: '刘备三次亲往隆中拜访诸葛亮，第三次才得见，留下"三顾频烦天下计"的千古佳话。正史确有"凡三往，乃见"。', source: '三国志·诸葛亮传', kind: 'history' }] },
      { year: 208, age: 48, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '联军一方', description: '刘备败走夏口，诸葛亮出使江东促成孙刘联盟，赤壁火攻大破曹操。', battle: 'battle_chibi' },
      { year: 214, age: 54, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '益州牧', description: '刘备入蜀，围攻成都，刘璋投降，自领益州牧，奠定蜀汉根基。' },
      { year: 219, age: 59, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '汉中王', description: '黄忠定军山斩夏侯渊，曹操退出汉中，刘备进位汉中王，势力达于顶峰。', battle: 'battle_hanzhong' },
      { year: 221, age: 61, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '蜀汉皇帝', description: '曹丕代汉后，刘备在成都称帝，国号汉，改元章武，继承汉室正统。' },
      { year: 222, age: 62, location: '夷陵', modernLocation: '湖北宜昌猇亭', lon: 111.44, lat: 30.53, role: '亲征伐吴', description: '为夺回荆州、报关羽之仇，刘备亲征东吴，被陆逊火烧连营大败。', battle: 'battle_yiling' },
      { year: 223, age: 63, location: '白帝城', modernLocation: '重庆奉节', lon: 109.46, lat: 31.03, role: '托孤而逝', description: '刘备退守白帝城，病重，召诸葛亮托付后事，"君才十倍曹丕，必能安国，终定大事"，夏四月病逝。', quotes: [{ text: '勿以恶小而为之，勿以善小而不为。惟贤惟德，能服于人。', source: '三国志·先主传裴注', kind: 'history' }] },
    ],
  },

  // ===== 关羽 =====
  {
    id: 'guanyu', name: '关羽', courtesyName: '云长', faction: 'shu',
    birthYear: 160, deathYear: 219, birthplace: '河东解县',
    color: '#b91c1c', tagline: '武圣 · 义薄云天',
    intro: '本字长生，后改云长。东汉末年名将，蜀汉前将军，与张飞并称"万人敌"。后世尊为"武圣""关公"，与"文圣"孔子并列。',
    events: [
      { year: 160, age: 1, location: '河东解县', modernLocation: '山西运城', lon: 110.99, lat: 35.03, role: '出生', description: '关羽出生于河东解县，后亡命奔涿郡，与刘备、张飞相聚。' },
      { year: 184, age: 25, location: '涿郡', modernLocation: '河北涿州', lon: 115.97, lat: 39.49, role: '随刘备起兵', description: '黄巾起义，关羽随刘备起兵，一生追随。' },
      { year: 200, age: 41, location: '下邳', modernLocation: '江苏睢宁古邳', lon: 118.01, lat: 34.09, role: '被曹操所擒', description: '刘备兵败投袁绍，关羽被曹操生擒，曹操厚待之，拜偏将军，关羽却心存刘备。', anecdotes: [{ title: '土山约三事', content: '演义载关羽屯土山约三事而降汉不降曹。正史只载曹操擒关羽而归，待之甚厚。', source: '三国演义', kind: 'novel' }] },
      { year: 200, age: 41, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '偏将军', description: '官渡之战前，关羽于白马望见颜良麾盖，策马刺良于万众之中，斩其首还，解白马围，封汉寿亭侯。', battle: 'battle_guandu', quotes: [{ text: '吾极知曹公待我厚，然吾受刘将军厚恩，誓以共死，不可背之。吾终不留，吾要当立效以报曹公乃去。', source: '三国志·关羽传', kind: 'history' }] },
      { year: 200, age: 41, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '封金挂印寻刘备', description: '关羽报曹之后尽封其所赐，拜书告辞，奔刘备于袁军，曹操左右欲追，曹操曰"彼各为其主，勿追也"。', anecdotes: [{ title: '千里走单骑·过五关斩六将', content: '演义写关羽护二位嫂嫂千里寻兄，过五关斩六将。正史中关羽直接自曹营离去，曹操未加阻拦，并无过关斩将之事。', source: '三国演义', kind: 'novel' }] },
      { year: 214, age: 55, location: '荆州', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '董督荆州事', description: '刘备入蜀取益州后，关羽镇守荆州，独当一面。' },
      { year: 215, age: 56, location: '长沙', modernLocation: '湖南长沙一带', lon: 112.94, lat: 28.23, role: '与鲁肃单刀相会', description: '孙刘为荆州对峙，鲁肃邀关羽相会，双方各驻兵马百步外。', anecdotes: [{ title: '单刀赴会', content: '演义写关羽只带一口单刀、数名随从赴东吴"鸿门宴"，全身而退。正史是双方将领单刀相会，鲁肃义正辞严责关羽。', source: '三国演义', kind: 'novel' }] },
      { year: 219, age: 60, location: '樊城', modernLocation: '湖北襄阳樊城', lon: 112.13, lat: 32.08, role: '前将军·假节钺', description: '关羽北伐，围曹仁于樊城，水淹七军，擒于禁、斩庞德，威震华夏。', battle: 'battle_xiangfan', anecdotes: [{ title: '水淹七军', content: '秋大霖雨，汉水泛溢，于禁等七军皆没，于禁降、庞德骂而被斩。此事正史有载，主要是天灾，关羽因利乘便。', source: '三国志·关羽传', kind: 'history' }, { title: '刮骨疗毒', content: '关羽尝为流矢所中，医言矢镞有毒，当破臂作创、刮骨去毒，关羽饮酒食肉、谈笑弈棋，全无惧色。正史有载，医者并非华佗。', source: '三国志·关羽传', kind: 'history' }] },
      { year: 219, age: 60, location: '麦城', modernLocation: '湖北当阳东南', lon: 111.79, lat: 30.82, role: '败走被杀', description: '吕蒙白衣渡江偷袭荆州，傅士仁、麋芳投降，关羽军心瓦解，败走麦城，在临沮章乡被吴军擒杀。', battle: 'battle_xiangfan' },
    ],
  },

  // ===== 张飞 =====
  {
    id: 'zhangfei', name: '张飞', courtesyName: '翼德', faction: 'shu',
    birthYear: 166, deathYear: 221, birthplace: '涿郡',
    color: '#166534', tagline: '万人敌 · 当阳桥上一声吼',
    intro: '蜀汉车骑将军，与关羽并称「万人敌」。雄壮威猛而又敬重君子，然刑杀过差、暴而无恩，终为部下所害。',
    events: [
      { year: 166, age: 1, location: '涿郡', modernLocation: '河北涿州', lon: 115.97, lat: 39.49, role: '出生', description: '张飞出生于涿郡，与刘备同郡。' },
      { year: 184, age: 19, location: '涿郡', modernLocation: '河北涿州', lon: 115.97, lat: 39.49, role: '随刘备起兵', description: '黄巾起义，张飞与关羽一同追随刘备起兵。' },
      { year: 208, age: 43, location: '当阳', modernLocation: '湖北当阳', lon: 111.79, lat: 30.83, role: '断后', description: '曹操追击刘备于当阳长坂，张飞率二十骑据水断桥，瞋目横矛，曹军无一人敢近，刘备得免。', battle: 'battle_chibi', quotes: [{ text: '身是张益德也，可来共决死！', source: '三国志·张飞传', kind: 'history' }] },
      { year: 214, age: 49, location: '江州', modernLocation: '重庆', lon: 106.55, lat: 29.56, role: '征虏将军', description: '张飞随诸葛亮溯江入蜀，擒巴郡太守严颜。', anecdotes: [{ title: '义释严颜', content: '严颜被擒后不肯降，曰「我州但有断头将军，无有降将军」，张飞壮而释之，引为上宾。正史有载。', source: '三国志·张飞传', kind: 'history' }] },
      { year: 218, age: 53, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '巴西太守', description: '张郃进攻巴西，张飞率精卒万余，从别道邀击，山道狭窄，张郃大败，仅与麾下十余人从间道退回南郑。', battle: 'battle_hanzhong' },
      { year: 221, age: 56, location: '阆中', modernLocation: '四川阆中', lon: 105.97, lat: 31.56, role: '车骑将军', description: '刘备伐吴，令张飞率万人自阆中会江州。临发，被部将张达、范强所害，持其首投奔孙权。' },
    ],
  },

  // ===== 诸葛亮 =====
  {
    id: 'zhugeliang', name: '诸葛亮', courtesyName: '孔明', pseudonym: '卧龙', faction: 'shu',
    birthYear: 181, deathYear: 234, birthplace: '徐州琅琊阳都',
    color: '#0f766e', tagline: '智慧化身 · 鞠躬尽瘁，死而后已',
    intro: '蜀汉丞相，杰出的政治家、军事家、发明家。隆中对策三分天下，辅佐刘备成帝业，后受遗诏辅佐刘禅，六出祁山北伐，病逝五丈原。谥忠武侯。',
    events: [
      { year: 181, age: 1, location: '琅琊阳都', modernLocation: '山东沂南', lon: 118.47, lat: 35.55, role: '出生', description: '诸葛亮出生于琅琊阳都官吏之家，早孤，随叔父诸葛玄避乱，后隐居荆州南阳隆中，躬耕陇亩，自比管乐。' },
      { year: 207, age: 27, location: '隆中', modernLocation: '湖北襄阳西', lon: 112.02, lat: 31.99, role: '布衣隐士', description: '刘备三顾茅庐，诸葛亮陈「隆中对」，规划跨有荆益、三分天下、徐图中原的战略，从此出山。', quotes: [{ text: '三顾臣于草庐之中，咨臣以当世之事，由是感激，遂许先帝以驱驰。', source: '出师表', kind: 'history' }] },
      { year: 208, age: 28, location: '柴桑', modernLocation: '江西九江', lon: 115.97, lat: 29.71, role: '军师中郎将', description: '诸葛亮奉命出使东吴，舌战群儒促成孙刘联盟，赤壁大破曹操。', battle: 'battle_chibi', anecdotes: [{ title: '舌战群儒·草船借箭·借东风', content: '演义中诸葛亮过江后的舌战群儒、草船借箭、登坛借东风皆为虚构。正史中诸葛亮仅以利害说服孙权结盟。', source: '三国演义', kind: 'novel' }] },
      { year: 214, age: 34, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '军师将军', description: '诸葛亮与张飞、赵云入蜀助攻，刘备得益州，诸葛亮常镇守成都，足食足兵。' },
      { year: 223, age: 43, location: '白帝城', modernLocation: '重庆奉节', lon: 109.46, lat: 31.03, role: '丞相·托孤大臣', description: '刘备临终托孤，谓「君才十倍曹丕，必能安国，终定大事。若嗣子可辅，辅之；如其不才，君可自取」，诸葛亮涕泣以死自誓。' },
      { year: 225, age: 45, location: '南中', modernLocation: '云南、贵州', lon: 103.8, lat: 25.49, role: '丞相', description: '南中诸郡叛乱，诸葛亮率军南征，七擒七纵孟获，攻心为上，平定南方，获取军资。', anecdotes: [{ title: '七擒孟获', content: '《汉晋春秋》载诸葛亮对孟获「七纵七禽」，孟获曰「公，天威也，南人不复反矣」。细节或有夸张，但攻心策略属实。', source: '汉晋春秋', kind: 'history' }] },
      { year: 227, age: 47, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '丞相·武乡侯', description: '诸葛亮北驻汉中，上《出师表》，准备北伐。', quotes: [{ text: '亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。', source: '前出师表', kind: 'history' }] },
      { year: 228, age: 48, location: '街亭', modernLocation: '甘肃庄浪东南', lon: 106.09, lat: 35.0, role: '北伐主帅', description: '第一次北伐声势最大，因马谡失街亭而退兵；同年冬再出散关围陈仓，粮尽而还。', battle: 'battle_jieting' },
      { year: 234, age: 54, location: '五丈原', modernLocation: '陕西岐山', lon: 107.62, lat: 34.38, role: '丞相', description: '诸葛亮第五次北伐，据五丈原与司马懿相持百余日，分兵屯田为久驻之基。八月病逝军中。', quotes: [{ text: '鞠躬尽瘁，死而后已。', source: '后出师表（作者存疑）', kind: 'history' }], anecdotes: [{ title: '星落秋风五丈原', content: '诸葛亮病重，八月薨于军中，年五十四。演义写「穰星延寿」「死诸葛走生仲达」，退兵计与「死诸葛吓走活仲达」《汉晋春秋》有载。', source: '汉晋春秋', kind: 'history' }] },
    ],
  },

  // ===== 赵云 =====
  {
    id: 'zhaoyun', name: '赵云', courtesyName: '子龙', faction: 'shu',
    birthYear: 168, deathYear: 229, birthplace: '常山真定',
    color: '#0d9488', tagline: '一身是胆 · 常胜将军',
    intro: '蜀汉镇东将军、永昌亭侯。身长八尺，姿颜雄伟，强挚壮猛，有古大臣局量，被后世誉为常胜将军。',
    events: [
      { year: 168, age: 1, location: '常山真定', modernLocation: '河北正定', lon: 114.57, lat: 38.15, role: '出生', description: '赵云出生于常山真定，本属公孙瓒，后归刘备。' },
      { year: 208, age: 41, location: '当阳', modernLocation: '湖北当阳', lon: 111.79, lat: 30.83, role: '牙门将军', description: '曹操追刘备于当阳长坂，刘备弃妻子南走，赵云身抱弱子刘禅、保护甘夫人，皆得免难。', battle: 'battle_chibi', anecdotes: [{ title: '长坂坡七进七出', content: '演义写赵云单枪匹马在曹营七进七出，斩将五十余员、夺青釭剑。正史载其「身抱弱子，保护甘夫人，皆得免难」，并无七进七出。', source: '三国演义', kind: 'novel' }] },
      { year: 214, age: 47, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '翊军将军', description: '刘备取益州，赵云从溯江入蜀。成都既定，赵云谏阻分赐田宅于诸将，主张归还百姓。' },
      { year: 219, age: 52, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '翊军将军', description: '汉水之战，赵云以数十骑遇曹军大军，且斗且却，开营门偃旗息鼓，曹军疑有伏兵退去，赵云以弩射其后，刘备叹「子龙一身都是胆也」。', battle: 'battle_hanzhong' },
      { year: 222, age: 55, location: '永安', modernLocation: '重庆奉节', lon: 109.47, lat: 31.04, role: '镇东将军', description: '刘备伐吴，赵云曾力谏并留守江州督后军，夷陵败后退守。' },
      { year: 228, age: 61, location: '箕谷', modernLocation: '陕西汉中北', lon: 107.0, lat: 33.2, role: '镇东将军', description: '第一次北伐，赵云与邓芝为疑兵据箕谷拒曹真，兵弱敌强失利于箕谷，然敛众固守，不至大败。', battle: 'battle_jieting' },
      { year: 229, age: 62, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '病逝', description: '赵云病逝，追谥顺平侯。蜀汉追谥者法正、诸葛亮等之外，武将仅关羽、张飞、马超、庞统、黄忠及赵云，时论以为荣。' },
    ],
  },

  // ===== 马超 =====
  {
    id: 'machao', name: '马超', courtesyName: '孟起', faction: 'shu',
    birthYear: 176, deathYear: 222, birthplace: '扶风茂陵',
    color: '#047857', tagline: '锦马超 · 曾杀得曹操割须弃袍',
    intro: '蜀汉骠骑将军、斄乡侯。东汉伏波将军马援之后，西凉军阀，曾联合韩遂起兵反曹，兵败后辗转归刘备，位列蜀汉武将之首。',
    events: [
      { year: 176, age: 1, location: '扶风茂陵', modernLocation: '陕西兴平', lon: 108.49, lat: 34.26, role: '出生', description: '马超出生于西凉军事世家，父马腾后入朝为卫尉。' },
      { year: 211, age: 36, location: '潼关', modernLocation: '陕西潼关', lon: 110.3, lat: 34.54, role: '西凉联军统帅', description: '曹操欲借道凉州征汉中，马超、韩遂等十部联军十万据潼关反曹。曹操用贾诩反间计，离间超、遂，大破之。', anecdotes: [{ title: '潼关之战', content: '正史载曹操渡河时马超率军突袭，许褚扶曹操上船、左手举马鞍挡箭得免；「割须弃袍」为演义虚构。', source: '三国志·武帝纪', kind: 'history' }] },
      { year: 213, age: 38, location: '冀城', modernLocation: '甘肃甘谷', lon: 105.34, lat: 34.74, role: '兵败奔汉中', description: '马超据凉州，杀凉州刺史韦康，后被杨阜、姜叙等合谋击败，妻子尽失，南奔汉中投张鲁。' },
      { year: 214, age: 39, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '平西将军', description: '刘备围成都，密书招降马超，马超率众到城下，城中震怖，刘璋随即投降。' },
      { year: 219, age: 44, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '左将军', description: '马超与诸葛亮、关羽等一百二十人联名上表刘备为汉中王。', battle: 'battle_hanzhong' },
      { year: 222, age: 47, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '骠骑将军', description: '马超迁骠骑将军，领凉州牧，封斄乡侯，次年病逝，临终唯托从弟马岱，年四十七。' },
    ],
  },

  // ===== 黄忠 =====
  {
    id: 'huangzhong', name: '黄忠', courtesyName: '汉升', faction: 'shu',
    birthYear: 147, deathYear: 220, birthplace: '南阳',
    color: '#65a30d', tagline: '老当益壮 · 定军山一战斩夏侯渊',
    intro: '蜀汉后将军、关内侯，与关羽、张飞、马超、赵云并称，后世列为五虎上将。常先登陷阵，勇毅冠三军。',
    events: [
      { year: 209, age: 63, location: '长沙', modernLocation: '湖南长沙', lon: 112.94, lat: 28.23, role: '韩玄部将', description: '黄忠本为荆州刘表部下，后属长沙太守韩玄，刘备平定荆南四郡后归刘备。', anecdotes: [{ title: '战长沙', content: '演义写关羽取长沙与黄忠大战、魏延杀韩玄献城。正史中黄忠随韩玄归降，并无此战。', source: '三国演义', kind: 'novel' }] },
      { year: 213, age: 67, location: '涪城', modernLocation: '四川绵阳', lon: 104.75, lat: 31.46, role: '讨虏将军', description: '黄忠随刘备入蜀，自葭萌受命还攻刘璋，常先登陷阵，勇毅冠三军。' },
      { year: 219, age: 73, location: '定军山', modernLocation: '陕西勉县', lon: 106.67, lat: 33.06, role: '征西将军', description: '汉中之战，黄忠乘高鼓噪攻夏侯渊军，一战斩杀曹军主帅夏侯渊及刺史赵颙。', battle: 'battle_hanzhong' },
      { year: 219, age: 73, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '后将军', description: '刘备称汉中王，拜黄忠为后将军，与关羽前将军、张飞右将军、马超左将军并列。' },
      { year: 220, age: 74, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '病逝', description: '黄忠病逝，追谥刚侯，并未参加夷陵之战。' },
    ],
  },

  // ===== 庞统 =====
  {
    id: 'pangtong', name: '庞统', courtesyName: '士元', pseudonym: '凤雏', faction: 'shu',
    birthYear: 179, deathYear: 214, birthplace: '襄阳',
    color: '#0891b2', tagline: '凤雏 · 与卧龙齐名',
    intro: '蜀汉军师中郎将，与诸葛亮同拜军师中郎将。雅好人流，经学思谋，荆楚谓之高俊。',
    events: [
      { year: 179, age: 1, location: '襄阳', modernLocation: '湖北襄阳', lon: 112.14, lat: 32.04, role: '出生', description: '庞统出生于襄阳，少时朴钝，司马徽称之为南州士之冠冕，由是渐显。', anecdotes: [{ title: '献连环计', content: '演义写庞统入曹营献连环计使曹军战船相连。正史无此事。', source: '三国演义', kind: 'novel' }] },
      { year: 210, age: 32, location: '荆州', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '治中从事', description: '庞统初任耒阳令不治事被免，鲁肃、诸葛亮力荐，刘备大器之，亲待亚于诸葛亮。' },
      { year: 211, age: 33, location: '涪城', modernLocation: '四川绵阳', lon: 104.75, lat: 31.46, role: '军师中郎将', description: '刘备入蜀，庞统随行，于涪城献取蜀上中下三策。' },
      { year: 214, age: 36, location: '雒城', modernLocation: '四川广汉', lon: 104.28, lat: 30.98, role: '军师中郎将', description: '庞统率众攻雒城，为流矢所中卒，年三十六，刘备言则流涕。', anecdotes: [{ title: '落凤坡', content: '演义写庞统在落凤坡中张任埋伏。正史载其围攻雒城时中流矢而死，并无落凤坡之事。', source: '三国演义', kind: 'novel' }] },
    ],
  },

  // ===== 法正 =====
  {
    id: 'fazheng', name: '法正', courtesyName: '孝直', faction: 'shu',
    birthYear: 176, deathYear: 220, birthplace: '扶风郿县',
    color: '#0e7490', tagline: '谋主 · 定军山之战幕后军师',
    intro: '蜀汉尚书令、护军将军。善出奇画策，是刘备取益州、夺汉中的核心谋主。谥翼侯，刘备生前唯一追谥者。',
    events: [
      { year: 176, age: 1, location: '扶风郿县', modernLocation: '陕西眉县', lon: 107.76, lat: 34.27, role: '出生', description: '法正出身名士之家，建安初入蜀依刘璋，久不得志。' },
      { year: 211, age: 36, location: '荆州', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '军议校尉', description: '法正奉命出使荆州，阴献策于刘备取益州，与张松为内应。' },
      { year: 214, age: 39, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '蜀郡太守', description: '刘备得益州，以法正为谋主，外统都畿、内为谋主。' },
      { year: 217, age: 42, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '扬武将军', description: '法正献策取汉中，论夏侯渊张郃才略不胜国之将帅，举众往讨必可克。' },
      { year: 219, age: 44, location: '定军山', modernLocation: '陕西勉县', lon: 106.67, lat: 33.06, role: '扬武将军', description: '法正声东击西，令黄忠居高突下斩夏侯渊。曹操闻之叹独不得法正。', battle: 'battle_hanzhong' },
      { year: 220, age: 45, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '病逝', description: '法正卒，刘备流涕累日。夷陵败后诸葛亮叹若法孝直在，必能制主上东行。' },
    ],
  },

  // ===== 姜维 =====
  {
    id: 'jiangwei', name: '姜维', courtesyName: '伯约', faction: 'shu',
    birthYear: 202, deathYear: 264, birthplace: '天水冀县',
    color: '#0d9488', tagline: '麒麟儿 · 九伐中原，蜀汉最后的守墓人',
    intro: '蜀汉大将军。本魏天水郡参军，诸葛亮第一次北伐时归蜀，深受器重，后继统蜀军，十一次北伐。蜀汉亡后图复国，事败被杀。',
    events: [
      { year: 202, age: 1, location: '天水冀县', modernLocation: '甘肃甘谷', lon: 105.34, lat: 34.74, role: '出生', description: '姜维出生于天水冀县，少孤，好郑氏学，仕郡为上计掾，参本郡军事。' },
      { year: 228, age: 27, location: '冀城', modernLocation: '甘肃甘谷', lon: 105.34, lat: 34.74, role: '魏郡从事', description: '诸葛亮一出祁山，天水太守疑姜维等有异心，姜维无所归，遂降诸葛亮。亮称其忠勤时事、思虑精密，凉州上士。', battle: 'battle_jieting' },
      { year: 234, age: 33, location: '五丈原', modernLocation: '陕西岐山', lon: 107.62, lat: 34.38, role: '辅汉将军', description: '诸葛亮病逝，姜维随杨仪等退兵，后渐统诸军，迁镇西大将军领凉州刺史。' },
      { year: 247, age: 46, location: '陇西', modernLocation: '甘肃临洮', lon: 103.86, lat: 35.39, role: '卫将军', description: '姜维迁卫将军与大将军费祎共录尚书事，率军出陇西、南安、金城，与郭淮、夏侯霸战于洮西。' },
      { year: 255, age: 54, location: '狄道', modernLocation: '甘肃临洮', lon: 103.86, lat: 35.38, role: '卫将军', description: '姜维大破魏雍州刺史王经于洮西，经众死者数万，围狄道，魏征西将军陈泰解围，此为北伐最大胜仗。' },
      { year: 256, age: 55, location: '段谷', modernLocation: '甘肃天水', lon: 105.72, lat: 34.58, role: '大将军', description: '姜维迁大将军，再出祁山，镇西大将军胡济失期不至，为邓艾大破于段谷，星散流离，死者甚众，蜀人怨之。' },
      { year: 262, age: 61, location: '沓中', modernLocation: '甘肃舟曲', lon: 104.38, lat: 33.78, role: '大将军', description: '姜维畏宦官黄皓谗害，不敢还成都，求种麦沓中以避祸。' },
      { year: 263, age: 62, location: '剑阁', modernLocation: '四川剑阁', lon: 105.43, lat: 32.29, role: '大将军', description: '魏大举伐蜀，姜维退保剑阁拒钟会，然邓艾偷渡阴平、刘禅出降，姜维将士咸怒拔刀砍石。', battle: 'battle_mieshu' },
      { year: 264, age: 63, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '假降钟会', description: '姜维伪降钟会，煽动其据蜀反魏以图复国，事泄，魏将士愤发，杀会及维，妻子皆伏诛。', battle: 'battle_mieshu' },
    ],
  },

  // ===== 廖化 =====
  {
    id: 'liaohua', name: '廖化', courtesyName: '元俭', faction: 'shu',
    birthYear: 186, deathYear: 264, birthplace: '襄阳中庐',
    color: '#166534', tagline: '蜀中无大将，廖化作先锋',
    intro: '蜀汉右车骑将军、并州刺史。本关羽主簿，流落东吴后用诈死之计携母西归，一生贯穿蜀汉始终，以果烈称。',
    events: [
      { year: 219, age: 34, location: '荆州', modernLocation: '湖北荆州', lon: 112.24, lat: 30.34, role: '关羽主簿', description: '廖化为关羽主簿，关羽败亡后属吴，后诈死携老母昼夜西行归蜀，与刘备东征大军遇于秭归。', battle: 'battle_xiangfan' },
      { year: 238, age: 53, location: '南安', modernLocation: '甘肃陇西', lon: 104.64, lat: 34.98, role: '丞相参军', description: '廖化随姜维北伐，攻守广魏、南安，曾击破魏郡太守游奕、射杀王赟。' },
      { year: 262, age: 77, location: '沓中', modernLocation: '甘肃舟曲', lon: 104.38, lat: 33.78, role: '右车骑将军', description: '廖化曾谏姜维兵不戢必自焚、智不出敌而力小于寇用之无厌，后果然。' },
      { year: 264, age: 79, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '迁徙途中病卒', description: '蜀汉亡，廖化与宗预被徙洛阳，于途中病逝。', battle: 'battle_mieshu' },
    ],
  },

  // ===== 魏延 =====
  {
    id: 'weiyan', name: '魏延', courtesyName: '文长', faction: 'shu',
    birthYear: 173, deathYear: 234, birthplace: '义阳',
    color: '#15803d', tagline: '子午谷奇谋 · 蜀汉一大冤案',
    intro: '蜀汉征西大将军、南郑侯。善养士卒，勇猛过人；性矜高，与杨仪不和，诸葛亮死后内讧被斩、夷三族。',
    events: [
      { year: 212, age: 40, location: '葭萌关', modernLocation: '四川广元昭化', lon: 105.72, lat: 32.33, role: '部曲', description: '魏延以部曲随刘备入蜀，数有战功，迁牙门将军。' },
      { year: 219, age: 47, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '汉中太守', description: '刘备拔魏延督汉中领汉中太守，一军尽惊，魏延称曹操举天下而来请为大王拒之。', battle: 'battle_hanzhong' },
      { year: 228, age: 56, location: '南安', modernLocation: '甘肃陇西', lon: 104.64, lat: 34.98, role: '前部督', description: '北伐中魏延西入羌中，大破魏将费曜郭淮于阳谿，迁征西大将军。', battle: 'battle_jieting', anecdotes: [{ title: '子午谷奇谋', content: '魏延请精兵五千从子午谷直取长安，诸葛亮以为悬危不许，此谋可行性至今争议。', source: '三国志·魏延传', kind: 'history' }] },
      { year: 234, age: 62, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '征西大将军', description: '诸葛亮病逝后，魏延与杨仪争权，王平叱散其众，魏延奔汉中被马岱追斩，夷三族。', anecdotes: [{ title: '反骨之说', content: '演义写诸葛亮谓魏延脑后有反骨、授马岱计斩之。正史载魏延无北降之意，仅欲杀杨仪代统大军，属内讧冤案。', source: '三国演义', kind: 'novel' }] },
    ],
  },

  // ===== 王平 =====
  {
    id: 'wangping', name: '王平', courtesyName: '子均', faction: 'shu',
    birthYear: 190, deathYear: 248, birthplace: '巴西宕渠',
    color: '#166534', tagline: '街亭唯一清醒者 · 汉中柱石',
    intro: '蜀汉镇北大将军。本魏军降将，忠勇严整，街亭直谏马谡，兴势以三万拒曹爽十万。',
    events: [
      { year: 219, age: 30, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '牙门将', description: '汉中之战王平随曹军来争，降刘备，拜牙门将。', battle: 'battle_hanzhong' },
      { year: 228, age: 39, location: '街亭', modernLocation: '甘肃庄浪东南', lon: 106.09, lat: 35.0, role: '裨将军', description: '马谡舍水上山，王平连规谏谡不用，蜀军大败，唯平所领千人鸣鼓自持、收合散卒而还。', battle: 'battle_jieting' },
      { year: 244, age: 55, location: '兴势', modernLocation: '陕西洋县', lon: 107.55, lat: 33.22, role: '镇北大将军', description: '曹爽十余万攻汉中，王平以不满三万据兴势拒险，与费祎援军夹击，魏军大败，死伤惨重。' },
      { year: 248, age: 59, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '病逝', description: '王平卒于任上，与镇守南中的马忠、防卫永安的邓芝并称蜀汉平安三侯。' },
    ],
  },
];
