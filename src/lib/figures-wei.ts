/**
 * 曹魏人物数据（14 人）
 * 正史以《三国志·魏书》为主，裴注引《魏略》《世语》等；演义情节标注 kind: 'novel'
 */
import type { Figure } from './types';

export const WEI_FIGURES: Figure[] = [
  // ===== 曹操 =====
  {
    id: 'caocao', name: '曹操', courtesyName: '孟德', pseudonym: '阿瞒', faction: 'wei',
    birthYear: 155, deathYear: 220, birthplace: '沛国谯县',
    color: '#1d4ed8', tagline: '治世之能臣，乱世之奸雄',
    intro: '东汉末年杰出的政治家、军事家、文学家，曹魏政权奠基人。挟天子以令诸侯，先后扫平群雄统一北方。子曹丕称帝后追尊为魏武帝。',
    events: [
      { year: 155, age: 1, location: '谯县', modernLocation: '安徽亳州', lon: 115.78, lat: 33.87, role: '出生', description: '曹操出生于宦官家庭，父曹嵩为大宦官曹腾养子。少机警有权数，任侠放荡。', quotes: [{ text: '子治世之能臣，乱世之奸雄也。', source: '魏书·世语（许劭评）', kind: 'history' }] },
      { year: 189, age: 35, location: '陈留', modernLocation: '河南开封陈留', lon: 114.48, lat: 34.75, role: '起兵讨董', description: '董卓入京乱政，曹操散家财合义兵于陈留，首倡天下共讨董卓。' },
      { year: 196, age: 42, location: '许县', modernLocation: '河南许昌', lon: 113.85, lat: 34.04, role: '司空·行车骑将军事', description: '曹操迎汉献帝迁都于许，奉天子以令不臣，开始屯田，解决军粮。' },
      { year: 200, age: 46, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '大将军·武平侯', description: '曹操以两万兵力在官渡奇袭乌巢，大败袁绍十万大军，奠定北方。', battle: 'battle_guandu' },
      { year: 207, age: 53, location: '白狼山', modernLocation: '辽宁喀左', lon: 119.78, lat: 41.12, role: '丞相', description: '曹操北征乌桓，张辽为先锋斩乌桓单于蹋顿，胡汉降者二十余万，统一北方。' },
      { year: 208, age: 54, location: '赤壁', modernLocation: '湖北赤壁西北', lon: 113.93, lat: 29.72, role: '丞相', description: '曹操南征，刘琮降，追击刘备；孙权刘备联军于赤壁火攻，曹操大败北归。', battle: 'battle_chibi' },
      { year: 213, age: 59, location: '濡须口', modernLocation: '安徽含山', lon: 118.04, lat: 31.49, role: '魏公', description: '曹操攻濡须口，望东吴军容叹生子当如孙仲谋，退兵；同年封魏公加九锡。', battle: 'battle_ruxu' },
      { year: 216, age: 62, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '魏王', description: '曹操进爵魏王，位在诸侯王之上，设天子旌旗，实已具帝王之实。' },
      { year: 219, age: 65, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '魏王', description: '关羽围樊城威震华夏，曹操一度欲迁都避之，用司马懿蒋济计联吴夹击，关羽败亡。', battle: 'battle_xiangfan' },
      { year: 220, age: 66, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '病逝洛阳', description: '正月曹操病逝于洛阳，年六十六，遗令薄葬。曹丕继位魏王，同年十月代汉称帝。', quotes: [{ text: '老骥伏枥，志在千里；烈士暮年，壮心不已。', source: '步出夏门行·龟虽寿', kind: 'history' }] },
    ],
  },

  // ===== 荀彧 =====
  {
    id: 'xunyu', name: '荀彧', courtesyName: '文若', faction: 'wei',
    birthYear: 163, deathYear: 212, birthplace: '颍川颍阴',
    color: '#1e40af', tagline: '王佐之才 · 曹操的首席谋士',
    intro: '东汉末年著名政治家、战略家，曹操统一北方的首席谋臣和功臣，被曹操称为吾之子房。官至侍中守尚书令，封万岁亭侯，人称荀令君。',
    events: [
      { year: 163, age: 1, location: '颍川颍阴', modernLocation: '河南许昌', lon: 113.85, lat: 34.03, role: '出生', description: '荀彧出身颍川大族荀氏，祖父荀淑号神君，年少时何颙称其有王佐才。' },
      { year: 191, age: 29, location: '东郡', modernLocation: '河南濮阳', lon: 115.03, lat: 35.77, role: '曹操司马', description: '荀彧弃袁绍归曹操，曹操大悦曰吾之子房也，任司马。' },
      { year: 194, age: 32, location: '鄄城', modernLocation: '山东鄄城', lon: 115.51, lat: 35.57, role: '守尚书令', description: '曹操征陶谦，张邈陈宫叛迎吕布，荀彧与程昱死守鄄城、东阿、范三城，保住曹操根本。' },
      { year: 196, age: 34, location: '许县', modernLocation: '河南许昌', lon: 113.85, lat: 34.04, role: '尚书令', description: '荀彧力主迎奉天子，曹操遂奉迎汉献帝都许，挟天子以令诸侯。' },
      { year: 200, age: 38, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '尚书令', description: '官渡相持，曹操粮尽欲退，荀彧回信力主坚持，后许攸来投、奇袭乌巢，果如所料。', battle: 'battle_guandu' },
      { year: 212, age: 50, location: '寿春', modernLocation: '安徽寿县', lon: 116.79, lat: 32.58, role: '侍中', description: '董昭等欲推曹操进爵国公加九锡，荀彧反对，认为应秉忠贞之诚、守退让之实，曹操心不能平。荀彧忧薨于寿春，年五十，一说曹操馈食，发之空器，饮药而卒。' },
    ],
  },

  // ===== 郭嘉 =====
  {
    id: 'guojia', name: '郭嘉', courtesyName: '奉孝', faction: 'wei',
    birthYear: 170, deathYear: 207, birthplace: '颍川阳翟',
    color: '#2563eb', tagline: '鬼才 · 算无遗策的奇佐',
    intro: '曹操早期核心谋士，以奇谋善断、洞察人心著称，官至军师祭酒，封洧阳亭侯。三十八岁早逝，曹操赤壁败后叹郭奉孝在不使孤至此。',
    events: [
      { year: 170, age: 1, location: '颍川阳翟', modernLocation: '河南禹州', lon: 113.47, lat: 34.14, role: '出生', description: '郭嘉少有远量，初见袁绍认为其好谋无决难济大事，离去闲居六年。' },
      { year: 196, age: 27, location: '许县', modernLocation: '河南许昌', lon: 113.85, lat: 34.04, role: '军师祭酒', description: '荀彧荐郭嘉，曹操与论天下事，喜曰使孤成大业者必此人也，表为司空军祭酒。' },
      { year: 200, age: 31, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '军师祭酒', description: '曹操与袁绍相持，郭嘉提出十胜十败之论，断言曹操必胜，极大鼓舞士气。', battle: 'battle_guandu', anecdotes: [{ title: '十胜十败', content: '郭嘉论曹操道胜、义胜、治胜、度胜、谋胜、德胜、仁胜、明胜、文胜、武胜，正史有载。', source: '三国志·郭嘉传裴注', kind: 'history' }] },
      { year: 202, age: 33, location: '黎阳', modernLocation: '河南浚县', lon: 114.54, lat: 35.67, role: '洧阳亭侯', description: '袁绍病死，郭嘉力排众议，主张缓攻以待袁谭袁尚兄弟自相内讧，后袁氏果内乱。' },
      { year: 207, age: 38, location: '柳城', modernLocation: '辽宁朝阳南', lon: 120.45, lat: 41.57, role: '军师祭酒', description: '郭嘉力主曹操千里奔袭乌桓，兵贵神速，出卢龙塞大破乌桓，归途郭嘉病卒，年三十八。', quotes: [{ text: '哀哉奉孝！痛哉奉孝！惜哉奉孝！', source: '三国志·郭嘉传裴注（曹操哭）', kind: 'history' }] },
    ],
  },

  // ===== 司马懿 =====
  {
    id: 'simayi', name: '司马懿', courtesyName: '仲达', faction: 'wei',
    birthYear: 179, deathYear: 251, birthplace: '河内温县',
    color: '#1e3a8a', tagline: '鹰视狼顾 · 三国最后的赢家',
    intro: '曹魏权臣、军事家，西晋奠基人。历仕四代，御诸葛、平辽东，高平陵之变后司马氏专权。孙司马炎追尊宣皇帝。',
    events: [
      { year: 179, age: 1, location: '河内温县', modernLocation: '河南温县', lon: 113.08, lat: 34.94, role: '出生', description: '司马懿出身河内名门，博学洽闻，伏膺儒教。' },
      { year: 208, age: 30, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '文学掾', description: '曹操强制征辟司马懿，察其有狼顾相，曾告诫曹丕提防。', anecdotes: [{ title: '鹰视狼顾', content: '正史载曹操令懿反顾，面正向后而身不动；又梦三马同槽，甚恶之。', source: '晋书·宣帝纪', kind: 'history' }] },
      { year: 220, age: 42, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '丞相长史', description: '曹丕继位，司马懿深受信重，与陈群、吴质、朱铄号四友。' },
      { year: 227, age: 49, location: '宛城', modernLocation: '河南南阳', lon: 112.53, lat: 33.0, role: '骠骑将军', description: '司马懿八日奔袭新城，斩反复的孟达。' },
      { year: 234, age: 56, location: '五丈原', modernLocation: '陕西岐山', lon: 107.62, lat: 34.38, role: '大将军', description: '与诸葛亮相持百余日，坚壁不战，诸葛亮送巾帼辱之亦不出，亮病逝蜀军退。' },
      { year: 238, age: 60, location: '辽东', modernLocation: '辽宁辽阳', lon: 123.18, lat: 41.27, role: '太尉', description: '司马懿四千里远征辽东，破襄平斩公孙渊，平定割据五十年的辽东。' },
      { year: 249, age: 71, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '太傅', description: '司马懿趁曹爽谒高平陵发动政变，族诛曹爽一党，司马氏专权。', anecdotes: [{ title: '诈病赚曹爽', content: '司马懿装病垂危麻痹曹爽，李胜见其饮粥衣落、语无伦次，后突然起事。正史有载。', source: '三国志·曹爽传', kind: 'history' }] },
      { year: 251, age: 73, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '病逝', description: '司马懿平王凌后病逝，年七十三，子师、昭相继专权。' },
    ],
  },

  // ===== 张辽 =====
  {
    id: 'zhangliao', name: '张辽', courtesyName: '文远', faction: 'wei',
    birthYear: 169, deathYear: 222, birthplace: '雁门马邑',
    color: '#3b82f6', tagline: '八百破十万 · 威震逍遥津',
    intro: '曹魏五子良将之首，官至前将军、晋阳侯。本吕布部将，合肥以八百勇士破孙权十万众。',
    events: [
      { year: 169, age: 1, location: '雁门马邑', modernLocation: '山西朔州', lon: 112.43, lat: 39.33, role: '出生', description: '张辽少为郡吏，先后从属丁原、董卓、吕布。' },
      { year: 198, age: 30, location: '下邳', modernLocation: '江苏睢宁古邳', lon: 118.01, lat: 34.09, role: '降曹', description: '曹操破吕布，张辽率众降，拜中郎将，赐关内侯。' },
      { year: 207, age: 39, location: '白狼山', modernLocation: '辽宁喀左', lon: 119.78, lat: 41.12, role: '荡寇将军', description: '北征乌桓，曹操以麾授张辽，辽率先锋斩单于蹋顿。' },
      { year: 215, age: 47, location: '合肥', modernLocation: '安徽合肥', lon: 117.23, lat: 31.82, role: '荡寇将军', description: '孙权率十万围合肥，张辽八百勇士突袭至权麾下，追击逍遥津，权几被擒。', battle: 'battle_xiaoyaojin', quotes: [{ text: '自古用兵，未之有也。', source: '三国志·张辽传（曹丕诏）', kind: 'history' }] },
      { year: 222, age: 54, location: '江都', modernLocation: '江苏扬州江都', lon: 119.56, lat: 32.44, role: '前将军', description: '张辽病重，孙权仍甚惮之，敕诸将张辽虽病不可当也，同年病逝。' },
    ],
  },

  // ===== 夏侯惇 =====
  {
    id: 'xiahoudun', name: '夏侯惇', courtesyName: '元让', faction: 'wei',
    birthYear: 157, deathYear: 220, birthplace: '沛国谯县',
    color: '#1d4ed8', tagline: '盲夏侯 · 曹操最信任的宗室',
    intro: '曹魏开国元勋，官至大将军。与曹操同起兵，虽在军旅亲迎师受业，性清俭，余财辄分施。',
    events: [
      { year: 157, age: 1, location: '谯县', modernLocation: '安徽亳州', lon: 115.78, lat: 33.87, role: '出生', description: '夏侯惇十四岁时人辱其师，惇杀之，由是以烈气闻。' },
      { year: 190, age: 34, location: '陈留', modernLocation: '河南开封陈留', lon: 114.48, lat: 34.75, role: '司马', description: '曹操起兵，夏侯惇为裨将，是最早的追随者之一。' },
      { year: 194, age: 38, location: '濮阳', modernLocation: '河南濮阳', lon: 115.03, lat: 35.77, role: '东郡太守', description: '吕布叛，夏侯惇被诈降者劫持，为韩浩所救；反攻时为流矢伤左目。', anecdotes: [{ title: '拔矢啖睛', content: '演义写惇拔矢啖睛、枪挑曹性。正史仅载为流矢伤左目，军中号盲夏侯。', source: '三国演义', kind: 'novel' }] },
      { year: 216, age: 60, location: '居巢', modernLocation: '安徽巢湖', lon: 117.87, lat: 31.6, role: '伏波将军', description: '夏侯惇都督二十六军屯居巢，曹操赐伎乐名倡，诸将莫及。' },
      { year: 220, age: 64, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '大将军', description: '曹丕拜惇为大将军，数月后病逝，丕素服至城门发哀，谥忠侯。' },
    ],
  },

  // ===== 夏侯渊 =====
  {
    id: 'xiahouyuan', name: '夏侯渊', courtesyName: '妙才', faction: 'wei',
    birthYear: 159, deathYear: 219, birthplace: '沛国谯县',
    color: '#2563eb', tagline: '虎步关右 · 三日五百，六日一千',
    intro: '曹魏名将，官至征西将军、博昌亭侯。作战擅长急行军奔袭，官渡督粮、平定凉州，逐马超、破韩遂，后定军山为黄忠所斩。',
    events: [
      { year: 190, age: 32, location: '陈留', modernLocation: '河南开封陈留', lon: 114.48, lat: 34.75, role: '别部司马', description: '夏侯渊为曹操内妹夫，随曹操起兵于陈留。' },
      { year: 200, age: 42, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '督军校尉', description: '官渡之战夏侯渊督领兖州、豫州、徐州军粮，及时转运补给，军势复振。', battle: 'battle_guandu' },
      { year: 211, age: 53, location: '长安', modernLocation: '陕西西安', lon: 108.94, lat: 34.27, role: '征西护军', description: '夏侯渊随曹操破马超于渭南，后督徐晃等屯长安。' },
      { year: 215, age: 57, location: '枹罕', modernLocation: '甘肃临夏', lon: 103.21, lat: 35.6, role: '征西将军', description: '夏侯渊长途奔袭，攻破枹罕，斩自号河首平汉王的割据者宋建，虎步关右，所向无前。' },
      { year: 219, age: 61, location: '定军山', modernLocation: '陕西勉县', lon: 106.67, lat: 33.06, role: '征西将军', description: '刘备率黄忠攻定军山，夏侯渊分兵救张郃、亲率轻兵修鹿角，被黄忠居高突袭斩杀。', battle: 'battle_hanzhong' },
    ],
  },

  // ===== 曹丕 =====
  {
    id: 'caopi', name: '曹丕', courtesyName: '子桓', faction: 'wei',
    birthYear: 187, deathYear: 226, birthplace: '沛国谯县',
    color: '#1e40af', tagline: '魏文帝 · 三国第一位称帝的人',
    intro: '曹魏开国皇帝，曹操次子。文武双全，建安文学领袖之一，220 年代汉称帝，建立曹魏，确立九品中正制。在位七年，四十岁早逝。',
    events: [
      { year: 187, age: 1, location: '谯县', modernLocation: '安徽亳州', lon: 115.78, lat: 33.87, role: '出生', description: '曹丕为曹操次子，母卞夫人，生于曹操起兵前。' },
      { year: 208, age: 22, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '五官中郎将', description: '曹丕为五官中郎将、副丞相，与弟曹植争嗣，司马懿、吴质等为其羽翼。' },
      { year: 217, age: 31, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '魏王世子', description: '曹丕在储位之争中胜出，被立为魏王太子。' },
      { year: 220, age: 34, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '魏文帝', description: '曹操病逝，曹丕继位魏王，同年十月逼汉献帝禅让，正式称帝，国号魏，改元黄初，东汉灭亡，三国正式开始。' },
      { year: 222, age: 36, location: '宛城', modernLocation: '河南南阳', lon: 112.53, lat: 33.0, role: '魏文帝', description: '夷陵之战后孙权复叛，曹丕三次亲征伐吴，皆因东吴凭江固守无功而返。', battle: 'battle_yiling' },
      { year: 226, age: 40, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '病逝', description: '曹丕病重，托孤曹真、司马懿、陈群、曹休，五月病逝，子曹叡继位。文学上著有《典论·论文》，为中国最早的文学批评专论。' },
    ],
  },

  // ===== 曹植 =====
  {
    id: 'caozhi', name: '曹植', courtesyName: '子建', faction: 'wei',
    birthYear: 192, deathYear: 232, birthplace: '东武阳',
    color: '#3b82f6', tagline: '才高八斗 · 建安文学之杰',
    intro: '曹操第三子，建安文学最杰出的代表，谢灵运称天下才有一石曹子建独占八斗。与曹丕争嗣失败，后屡遭贬徙，郁郁而终，谥思王。',
    events: [
      { year: 192, age: 1, location: '东武阳', modernLocation: '山东莘县', lon: 115.67, lat: 36.03, role: '出生', description: '曹植为曹操第三子，自幼聪慧，年十岁余诵读诗论及辞赋数十万言，善属文。' },
      { year: 210, age: 19, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '平原侯', description: '曹操于邺城筑铜雀台成，命诸子登台作赋，曹植援笔立成《登台赋》，曹操甚异之，几为太子者数矣。' },
      { year: 217, age: 26, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '临淄侯', description: '曹植任性而行、不自雕励，司马门私行、醉不能受命救曹仁，曹操失望，立曹丕为世子。' },
      { year: 220, age: 29, location: '临淄', modernLocation: '山东淄博临淄', lon: 118.3, lat: 36.83, role: '临淄侯', description: '曹丕称帝后对诸弟严加防范，曹植屡遭贬爵徙封。', anecdotes: [{ title: '七步成诗', content: '演义与《世说新语》载曹丕命曹植七步成诗，植应声作煮豆持作羹、漉菽以为汁，萁在釜下燃、豆在釜中泣，本自同根生、相煎何太急。此事正史不载，或为附会。', source: '世说新语', kind: 'novel' }] },
      { year: 223, age: 32, location: '雍丘', modernLocation: '河南杞县', lon: 114.78, lat: 34.55, role: '雍丘王', description: '曹植多次上疏求自试、希望为国效力，皆不获用，名为王侯实则囚徒。' },
      { year: 232, age: 41, location: '陈郡', modernLocation: '河南淮阳', lon: 114.88, lat: 33.73, role: '陈王', description: '曹叡即位后曹植处境稍宽但仍不受重用，十一月病逝陈郡，年四十一，谥思，世称陈思王。代表作《洛神赋》《白马篇》。' },
    ],
  },

  // ===== 邓艾 =====
  {
    id: 'dengai', name: '邓艾', courtesyName: '士载', faction: 'wei',
    birthYear: 197, deathYear: 264, birthplace: '义阳棘阳',
    color: '#2563eb', tagline: '口吃名将 · 偷渡阴平灭蜀汉',
    intro: '曹魏后期杰出军事家，官至太尉。出身寒门、有口吃，为司马懿所拔，长期与姜维对峙，263 年偷渡阴平奇袭灭蜀，后遭钟会诬陷被杀。',
    events: [
      { year: 197, age: 1, location: '义阳棘阳', modernLocation: '河南南阳', lon: 112.53, lat: 32.42, role: '出生', description: '邓艾少孤家贫，有口吃，为农民养犊，每见高山大泽辄规度指画军营处所。' },
      { year: 235, age: 39, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '尚书郎', description: '邓艾上济河论建议淮南广开屯田、兴修水利，为司马懿采纳。' },
      { year: 249, age: 53, location: '雍州', modernLocation: '陕西关中', lon: 108.94, lat: 34.27, role: '安西将军', description: '邓艾与郭淮拒姜维，后长期为曹魏西线统帅，与姜维多次交锋。' },
      { year: 256, age: 60, location: '段谷', modernLocation: '甘肃天水', lon: 105.72, lat: 34.58, role: '镇西将军', description: '邓艾大破姜维于段谷，因功封邓侯，蜀军星散流离。' },
      { year: 263, age: 67, location: '阴平', modernLocation: '甘肃文县', lon: 104.48, lat: 32.95, role: '征西将军', description: '钟会被阻剑阁，邓艾率军偷渡七百里无人阴平小道，艾以毡自裹推转而下，将士攀木缘崖鱼贯而进，直捣江油、破绵竹。', battle: 'battle_mieshu' },
      { year: 263, age: 67, location: '成都', modernLocation: '四川成都', lon: 104.07, lat: 30.67, role: '太尉', description: '邓艾兵临成都，刘禅面缚舆榇出降，蜀汉亡。', battle: 'battle_mieshu' },
      { year: 264, age: 68, location: '绵竹', modernLocation: '四川绵竹', lon: 104.2, lat: 31.33, role: '被囚遇害', description: '钟会、卫瓘诬陷邓艾谋反，钟会乱死后，监军卫瓘遣田续追杀邓艾、邓忠于绵竹西。', battle: 'battle_mieshu' },
    ],
  },

  // ===== 贾诩 =====
  {
    id: 'jiaxu', name: '贾诩', courtesyName: '文和', faction: 'wei',
    birthYear: 147, deathYear: 223, birthplace: '武威姑臧',
    color: '#1e40af', tagline: '毒士 · 算无遗策的凉州智者',
    intro: '曹魏著名谋士，官至太尉，封寿乡侯。奇谋百出、深通人性，归曹后在官渡、渭南立功，以低调善终，享年七十七。',
    events: [
      { year: 147, age: 1, location: '武威姑臧', modernLocation: '甘肃武威', lon: 102.63, lat: 37.94, role: '出生', description: '贾诩出生凉州，察孝廉为郎。' },
      { year: 192, age: 46, location: '长安', modernLocation: '陕西西安', lon: 108.94, lat: 34.27, role: '左冯翊', description: '董卓被杀，贾诩劝李傕郭汜反攻长安，王允死、汉廷再乱，裴松之批评其为罪祸之首。' },
      { year: 197, age: 51, location: '宛城', modernLocation: '河南南阳', lon: 112.53, lat: 33.0, role: '张绣谋士', description: '贾诩助张绣以降复叛之计大败曹操，曹昂、典韦皆死此役；后又力主张绣再降曹操。' },
      { year: 200, age: 54, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '执金吾', description: '官渡粮尽，贾诩劝曹操果断决战，后奇袭乌巢获胜。', battle: 'battle_guandu' },
      { year: 211, age: 65, location: '潼关', modernLocation: '陕西潼关', lon: 110.3, lat: 34.54, role: '太中大夫', description: '贾诩献反间计，曹操涂改韩遂书信使马超生疑，联军内乱大败。', anecdotes: [{ title: '抹书间韩遂', content: '正史载曹操用贾诩谋离间超遂，更相猜疑，军以大败。', source: '三国志·贾诩传', kind: 'history' }] },
      { year: 217, age: 71, location: '邺城', modernLocation: '河北临漳', lon: 114.61, lat: 36.27, role: '太中大夫', description: '曹操问立嗣，贾诩曰思袁本初、刘景升父子也，曹操大笑，遂定曹丕。' },
      { year: 223, age: 77, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '太尉', description: '贾诩阖门自守、退无私交，当年病逝，谥肃侯。' },
    ],
  },

  // ===== 程昱 =====
  {
    id: 'chengyu', name: '程昱', courtesyName: '仲德', faction: 'wei',
    birthYear: 141, deathYear: 220, birthplace: '东郡东阿',
    color: '#3b82f6', tagline: '冷面谋士 · 死守三城',
    intro: '曹魏重要谋臣，官至卫尉，封安乡侯。长八尺三寸，美须髯，性刚戾有胆识，与荀彧共保鄄城三城，年八十卒，追赠车骑将军。',
    events: [
      { year: 141, age: 1, location: '东阿', modernLocation: '山东阳谷东北', lon: 116.21, lat: 36.12, role: '出生', description: '程昱出生东郡东阿，早年曾率吏民坚守东阿拒黄巾。' },
      { year: 192, age: 52, location: '东郡', modernLocation: '河南濮阳', lon: 115.03, lat: 35.77, role: '寿张令', description: '曹操临兖州辟程昱，与之语大悦，昱从此追随。' },
      { year: 194, age: 54, location: '鄄城', modernLocation: '山东鄄城', lon: 115.51, lat: 35.57, role: '东平相', description: '吕布之乱，程昱与荀彧死守鄄城，又亲赴范县、东阿，保全三城，曹操执其手曰微子之力吾无所归矣。' },
      { year: 200, age: 60, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '振威将军', description: '程昱以七百兵守鄄城，拒绝曹操增兵，料袁绍见兵少必不攻，果如其言。', battle: 'battle_guandu' },
      { year: 220, age: 80, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '卫尉', description: '曹丕代汉，程昱进封安乡侯，方欲以为公，会薨，年八十，曹丕流涕，追赠车骑将军，谥肃侯。' },
    ],
  },

  // ===== 张郃 =====
  {
    id: 'zhanghe', name: '张郃', courtesyName: '儁乂', faction: 'wei',
    birthYear: 166, deathYear: 231, birthplace: '河间鄚县',
    color: '#2563eb', tagline: '五子良将 · 诸葛亮北伐的劲敌',
    intro: '曹魏五子良将之一，官至征西车骑将军、鄚侯。本袁绍部将，官渡降曹，以用兵巧变、善列营阵、长于利用地形著称，街亭大破马谡，后木门中伏阵亡。',
    events: [
      { year: 191, age: 26, location: '冀州', modernLocation: '河北', lon: 114.57, lat: 38.04, role: '袁绍校尉', description: '张郃应募讨黄巾，属冀州牧韩馥，后归袁绍，在击破公孙瓒中立功，迁宁国中郎将。' },
      { year: 200, age: 35, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '降曹·偏将军', description: '官渡之战张郃建议急救乌巢不被采纳，郭图谗言加害，张郃愤而降曹，曹操大喜比作韩信归汉，封都亭侯。', battle: 'battle_guandu' },
      { year: 219, age: 54, location: '汉中', modernLocation: '陕西汉中', lon: 107.03, lat: 33.07, role: '荡寇将军', description: '夏侯渊定军山战死后，张郃被郭淮、杜袭等推举为临时主帅，勒兵安阵，稳住曹军，曹操授以假节。', battle: 'battle_hanzhong' },
      { year: 228, age: 63, location: '街亭', modernLocation: '甘肃庄浪东南', lon: 106.09, lat: 35.0, role: '右将军', description: '诸葛亮第一次北伐，魏明帝以张郃督诸军拒马谡于街亭，郃绝其汲道，大破之，又收复三郡，诸葛亮第一次北伐失败。', battle: 'battle_jieting' },
      { year: 231, age: 66, location: '木门', modernLocation: '甘肃天水', lon: 105.72, lat: 34.4, role: '征西车骑将军', description: '诸葛亮第四次北伐粮尽退兵，司马懿强令张郃追击，郃追至木门道，蜀军乘高布伏，弓弩乱发，郃中右膝阵亡。谥壮侯。' },
    ],
  },

  // ===== 徐晃 =====
  {
    id: 'xuhuang', name: '徐晃', courtesyName: '公明', faction: 'wei',
    birthYear: 169, deathYear: 227, birthplace: '河东杨县',
    color: '#1e40af', tagline: '五子良将 · 长驱直入解樊城之围',
    intro: '曹魏五子良将之一，官至右将军、阳平侯。治军严整，有周亚夫之风。官渡劫烧韩猛粮车，樊城之战长驱直入击退关羽，解曹仁之围。',
    events: [
      { year: 196, age: 28, location: '许县', modernLocation: '河南许昌', lon: 113.85, lat: 34.04, role: '裨将军', description: '徐晃本杨奉部将，曹操讨杨奉，徐晃归降曹操。' },
      { year: 200, age: 32, location: '官渡', modernLocation: '河南中牟东北', lon: 113.92, lat: 34.76, role: '偏将军', description: '官渡之战徐晃与史涣邀击袁绍运粮将韩猛于故市，烧其辎重，因功封都亭侯。', battle: 'battle_guandu' },
      { year: 211, age: 43, location: '潼关', modernLocation: '陕西潼关', lon: 110.3, lat: 34.54, role: '平寇将军', description: '徐晃随曹操破马超于潼关、渭南，又渡黄河取蒲阪，粉碎马超联军。' },
      { year: 219, age: 51, location: '樊城', modernLocation: '湖北襄阳樊城', lon: 112.13, lat: 32.08, role: '右将军', description: '关羽水淹七军围曹仁，徐晃率新军救援，声东击西攻破关羽围堑四塅，长驱直入，关羽退走，樊城围解。曹操出迎七里，称其功逾孙武司马穰苴。', battle: 'battle_xiangfan' },
      { year: 227, age: 59, location: '洛阳', modernLocation: '河南洛阳', lon: 112.45, lat: 34.62, role: '右将军', description: '徐晃病逝，谥壮侯。临终遗令敛以时服。性俭约畏慎，治军甚严。' },
    ],
  },
];
