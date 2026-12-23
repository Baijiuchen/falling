(function () {
  "use strict";

  var POEMS = [
    {
      id: "xiakexing",
      title: "侠客行",
      author: "李白",
      dynasty: "唐",
      form: "五言古诗",
      mood: "侠",
      seal: "侠",
      excerpt: "十步杀一人，千里不留行。",
      lines: [
        "赵客缦胡缨，", "吴钩霜雪明。", "银鞍照白马，", "飒沓如流星。",
        "十步杀一人，", "千里不留行。", "事了拂衣去，", "深藏身与名。",
        "闲过信陵饮，", "脱剑膝前横。", "将炙啖朱亥，", "持觞劝侯嬴。",
        "三杯吐然诺，", "五岳倒为轻。", "眼花耳热后，", "意气素霓生。",
        "救赵挥金槌，", "邯郸先震惊。", "千秋二壮士，", "烜赫大梁城。",
        "纵死侠骨香，", "不惭世上英。", "谁能书阁下，", "白首太玄经。"
      ],
      notes: [
        ["赵客", "燕赵一带的侠客。缦胡缨：没有花纹的粗布帽带，写侠客装束朴素。"],
        ["吴钩", "春秋时吴国所铸的弯形宝刀，后泛指锋利的刀剑。"],
        ["飒沓", "迅疾的样子，这里形容白马飞驰。"],
        ["信陵", "信陵君魏无忌，战国时魏国公子，以礼贤下士闻名。"],
        ["朱亥、侯嬴", "信陵君的门客。侯嬴献窃符救赵之计，朱亥以铁椎击杀晋鄙，助信陵君夺军救赵。"],
        ["素霓", "白虹。古人以白虹贯日为精诚感天之象，这里形容侠客意气昂扬。"],
        ["金槌", "铁椎。邯郸：赵国都城。"],
        ["太玄经", "西汉扬雄所著《太玄》，这里借指皓首穷经的书斋生活。"]
      ],
      translation: [
        "燕赵的侠客系着粗朴的帽带，腰间的吴钩宝刀如霜雪般明亮。银鞍映照着白马，飞驰而来，迅疾如流星。",
        "十步之内可取人性命，千里之遥也挡不住他的行迹。大事了结，拂衣而去，把声名深深藏起。",
        "闲暇时与信陵君畅饮，解下长剑横放在膝前。把烤肉递给朱亥，举杯向侯嬴劝酒。",
        "三杯酒下肚便许下诺言，五岳之重也显得轻了。眼花耳热之际，豪情意气如白虹般腾起。",
        "为救赵国挥起金槌，邯郸上下为之震惊。千秋之后，这两位壮士仍显赫于大梁城。",
        "纵然身死，侠骨仍留芳香，不愧为世间英杰。谁愿守在书阁之中，对着《太玄经》直到白头？"
      ],
      appreciation: [
        "李白以战国信陵君窃符救赵的故事为骨架，塑造了一位来去如风的赵地侠客。开篇从帽带、吴钩、银鞍、白马一路写来，色彩明丽，光影飞动；“飒沓如流星”一句，把侠客的迅疾写得几乎要破纸而出。“十步杀一人，千里不留行”以极端的空间对照写其剑术与胆气，“事了拂衣去，深藏身与名”则转入收势，功成不居，侠者的风神由此立住。",
        "后段借信陵君、侯嬴、朱亥的旧事，把个人的剑术之义提升为救危济难的侠义。三杯然诺、五岳为轻，是李白式的夸张，也是他对知己与承诺的看重。结尾以“纵死侠骨香”与“白首太玄经”对举：与其在书阁中皓首穷经，不如在天地间活出一段侠骨。全诗奔放跌宕，以古题写新意，成为后世武侠文学重要的精神源头。"
      ]
    },
    {
      id: "jianke",
      title: "剑客",
      author: "贾岛",
      dynasty: "唐",
      form: "五言绝句",
      mood: "侠",
      seal: "锋",
      excerpt: "十年磨一剑，霜刃未曾试。",
      lines: [
        "十年磨一剑，", "霜刃未曾试。", "今日把示君，", "谁有不平事？"
      ],
      notes: [
        ["剑客", "行侠仗义的人，这里也是诗人自喻。"],
        ["霜刃", "剑刃寒光如霜，形容锋利。"],
        ["未曾试", "还没有试过锋芒。"],
        ["把示君", "拿给您看。把，持；示，给人看。"],
        ["不平事", "不公平、令人愤慨的事。"]
      ],
      translation: [
        "十年光阴磨成这一把剑，剑刃寒光如霜，却还从未一试锋芒。",
        "今日将它取出来给您看：这世上，还有谁遭遇着不公不平之事？"
      ],
      appreciation: [
        "二十个字，写尽一把剑与一个人的十年。前两句是蓄势：十年光阴只为磨成一剑，霜刃已成，却“未曾试”锋芒。一个“未”字，压住了剑的寒光，也压住了诗人的怀抱。",
        "后两句陡然发问。“今日把示君”是亮剑，更是自荐；“谁有不平事”把个人的才具与世间的公义连在一起。贾岛以苦吟著称，此诗却以极简的二十字写出凌厉之气。剑客是剑，也是诗人自己：十年磨砺，不为炫技，只为在需要的时候，替不平之事出一剑。"
      ]
    },
    {
      id: "jiangxue",
      title: "江雪",
      author: "柳宗元",
      dynasty: "唐",
      form: "五言绝句",
      mood: "静",
      seal: "雪",
      excerpt: "孤舟蓑笠翁，独钓寒江雪。",
      lines: [
        "千山鸟飞绝，", "万径人踪灭。", "孤舟蓑笠翁，", "独钓寒江雪。"
      ],
      notes: [
        ["绝", "尽，没有。"],
        ["万径", "虚指，极言道路之多。人踪：人的足迹。"],
        ["蓑笠", "蓑衣和斗笠，渔人遮风避雨的用具。"],
        ["寒江雪", "寒冷的江面上风雪弥漫。"]
      ],
      translation: [
        "千山万岭之间，飞鸟的影子全然不见；万千道路之上，行人的足迹也已消失。",
        "只剩江面一叶孤舟，披着蓑衣、戴着斗笠的老翁，独自在寒江风雪中垂钓。"
      ],
      appreciation: [
        "柳宗元被贬永州后写下这首诗。前两句用“千山”“万径”铺开一个极辽阔的背景，再用“鸟飞绝”“人踪灭”将一切生机与烟火一一抹去；天地之间，只剩下白茫茫的雪与寂静。",
        "后两句笔锋收拢到一叶孤舟、一位蓑笠翁。“孤”与“独”对峙着千山万径，“钓”又把静止的画面点活：他钓的不是鱼，而是寒江上的漫天风雪。前两句愈写愈空，后两句愈写愈坚定，空与有、冷与热形成强烈反差。渔翁是柳宗元孤傲不屈的人格投影，也是中国诗歌中最著名的孤独形象之一。"
      ]
    },
    {
      id: "shanjv",
      title: "山居秋暝",
      author: "王维",
      dynasty: "唐",
      form: "五言律诗",
      mood: "静",
      seal: "山",
      excerpt: "明月松间照，清泉石上流。",
      lines: [
        "空山新雨后，", "天气晚来秋。", "明月松间照，", "清泉石上流。",
        "竹喧归浣女，", "莲动下渔舟。", "随意春芳歇，", "王孙自可留。"
      ],
      notes: [
        ["暝", "日落时分，天色将晚。"],
        ["空山", "幽静少人的山林，并非空无一人。"],
        ["新", "刚刚。"],
        ["竹喧", "竹林里的喧响。浣女：洗衣的女子。"],
        ["随意", "任凭。春芳歇：春天的花草凋谢。"],
        ["王孙", "原指贵族子弟，此处是诗人自指，反用《楚辞·招隐士》“王孙兮归来，山中兮不可以久留”之意。"]
      ],
      translation: [
        "空旷的山间刚下过一场新雨，傍晚的凉意浸透秋山。",
        "明月从松林间洒下清辉，清泉在山石上潺潺流淌。",
        "竹林喧响，是洗衣女子归来；莲叶晃动，是渔舟顺流而下。",
        "任凭春天的芳菲凋谢吧，这秋色已足以让我留居山中。"
      ],
      appreciation: [
        "这是王维“诗中有画”的代表作。首联以“空山”点出幽静，以“新雨”洗净尘埃；一个“空”字并非空无一物，而是滤去了尘世喧嚣的清空。颔联写明月与清泉，一上一下，一静一动，光与水在松林山石间相互映照。",
        "颈联由景及人：竹林喧响，是浣女归来；莲叶摇动，是渔舟下行。诗人不直接写人，而先写竹林与莲叶的动静，以声衬静、以动写静，山居的生气便自然流出。尾联反用《楚辞·招隐士》“王孙兮归来，山中兮不可以久留”的典故，偏偏说“王孙自可留”：春芳尽可凋谢，秋山已足以安放身心。画面清润，归意从容，禅意与画意浑然一体。"
      ]
    },
    {
      id: "denggao",
      title: "登高",
      author: "杜甫",
      dynasty: "唐",
      form: "七言律诗",
      mood: "悲",
      seal: "悲",
      excerpt: "无边落木萧萧下，不尽长江滚滚来。",
      lines: [
        "风急天高猿啸哀，", "渚清沙白鸟飞回。", "无边落木萧萧下，", "不尽长江滚滚来。",
        "万里悲秋常作客，", "百年多病独登台。", "艰难苦恨繁霜鬓，", "潦倒新停浊酒杯。"
      ],
      notes: [
        ["登高", "此诗作于唐代宗大历二年（767）夔州重阳节，杜甫时年五十六岁。"],
        ["渚", "水中的小洲。回：回旋。"],
        ["落木", "落叶。萧萧：风吹落叶声。"],
        ["万里", "指远离故乡。常作客：长久漂泊他乡。"],
        ["百年", "犹言一生，这里借指晚年。"],
        ["艰难", "兼指国运与自身命运。苦恨：极恨。"],
        ["繁霜鬓", "鬓边白发如繁霜。"],
        ["潦倒", "衰颓失意。新停：刚刚停下。杜甫晚年因肺病戒酒，故云“新停浊酒杯”。"]
      ],
      translation: [
        "秋风劲急，天色高远，猿声凄切哀转；沙洲清冷，白沙遍布，飞鸟盘旋回还。",
        "无边无际的树叶萧萧落下，望不到尽头的长江滚滚奔来。",
        "万里之外悲秋感伤，长年漂泊异乡；一生多病，如今独自登上高台。",
        "历尽艰难，苦恨交加，鬓边白发如霜；衰颓潦倒中，又刚刚停下了消愁的浊酒杯。"
      ],
      appreciation: [
        "登高作于大历二年（767）夔州重阳，杜甫时年五十六岁，漂泊西南，多病登台。前四句写所见：风急、天高、猿啸、渚清、沙白、鸟回，首联一句之中连用六个意象，节奏紧促；颔联“无边落木”与“不尽长江”一横一纵、一落一涌，将秋天的肃杀与时间的无穷推至天地之间。",
        "后四句由景入情。“万里”写离家之远，“百年”写生命之暮，“常作客”是长年漂泊，“独登台”是无人相伴；宋人罗大经《鹤林玉露》曾指出“万里悲秋常作客，百年多病独登台”十四字中含八层悲意。尾联又添一层：国运身世之“艰难”与鬓边繁霜相映，连借以消愁的浊酒也刚刚停下。全诗八句皆对，沉郁顿挫，胡应麟《诗薮》推为“古今七律第一”。"
      ]
    },
    {
      id: "pozhenzi",
      title: "破阵子·为陈同甫赋壮词以寄之",
      author: "辛弃疾",
      dynasty: "宋",
      form: "词",
      mood: "侠",
      seal: "壮",
      excerpt: "醉里挑灯看剑，梦回吹角连营。",
      lines: [
        "醉里挑灯看剑，", "梦回吹角连营。", "八百里分麾下炙，", "五十弦翻塞外声。",
        "沙场秋点兵。", "马作的卢飞快，", "弓如霹雳弦惊。", "了却君王天下事，",
        "赢得生前身后名。", "可怜白发生！"
      ],
      notes: [
        ["破阵子", "词牌名。陈同甫：陈亮，字同甫，辛弃疾的好友，力主抗金。"],
        ["挑灯", "拨亮灯芯。"],
        ["梦回", "梦中回到。吹角连营：各个军营接连响起号角声。"],
        ["八百里", "指牛。典出《世说新语》，王恺有一头名牛叫“八百里驳”。麾下：部下。炙：烤熟的肉。"],
        ["五十弦", "原指瑟，这里泛指军中乐器。翻：演奏。"],
        ["的卢", "额上有白色斑纹的骏马，相传刘备曾乘的卢跃过檀溪。"],
        ["了却", "了结，完成。君王天下事：指收复中原的大业。"],
        ["可怜", "可惜。"]
      ],
      translation: [
        "醉意中拨亮灯芯，端详手中宝剑；梦中回到军营，号角声响彻连绵营帐。",
        "将烤牛肉分给部下，让边塞的军乐奏响；秋日沙场上，正在检阅兵马。",
        "战马像的卢一般飞驰，弓弦如霹雳般惊响。",
        "要完成君王收复中原的大业，赢得生前身后的英名。",
        "可惜啊，如今白发已生！"
      ],
      appreciation: [
        "这首词是辛弃疾闲居上饶时寄给好友陈亮（字同甫）的。前九句全写梦境：挑灯看剑、号角连营、分炙奏乐、沙场点兵、的卢飞驰、霹雳弦惊，直到“了却君王天下事，赢得生前身后名”，一气奔涌，读来如战阵推进，酣畅淋漓。",
        "最后一句“可怜白发生”却如平地惊雷，将前面所有的豪壮一笔击碎。原来那金戈铁马只是醉里梦回，醒来依旧是闲居的白发人。全词以虚实相生的结构，把“壮”写到极处，再把“悲”落得极重。豪放与沉痛并置，构成了辛弃疾爱国词中最动人的张力。"
      ]
    },
    {
      id: "dingfengpo",
      title: "定风波·莫听穿林打叶声",
      author: "苏轼",
      dynasty: "宋",
      form: "词",
      mood: "达",
      seal: "达",
      excerpt: "竹杖芒鞋轻胜马，谁怕？一蓑烟雨任平生。",
      preface: "三月七日，沙湖道中遇雨。雨具先去，同行皆狼狈，余独不觉。已而遂晴，故作此词。",
      lines: [
        "莫听穿林打叶声，", "何妨吟啸且徐行。", "竹杖芒鞋轻胜马，", "谁怕？",
        "一蓑烟雨任平生。", "料峭春风吹酒醒，", "微冷，", "山头斜照却相迎。",
        "回首向来萧瑟处，", "归去，", "也无风雨也无晴。"
      ],
      notes: [
        ["三月七日", "指宋神宗元丰五年（1082）三月七日。当时苏轼因“乌台诗案”被贬黄州。"],
        ["沙湖", "在黄州东南三十里处。"],
        ["雨具先去", "带雨具的人先走了。"],
        ["吟啸", "吟咏长啸。"],
        ["芒鞋", "草鞋。"],
        ["一蓑烟雨", "披一身蓑衣，任烟雨笼罩。既写眼前风雨，也暗指人生风雨。"],
        ["料峭", "形容微寒。"],
        ["向来", "刚刚、刚才。萧瑟处：指遇雨的地方。"]
      ],
      translation: [
        "三月七日，在沙湖道上遇雨。带雨具的人已先走了，同行的人都狼狈不堪，唯独我不觉得。不久天晴，于是写下这首词。",
        "不要听那穿林打叶的雨声，不妨一边吟啸一边慢慢前行。",
        "竹杖草鞋比骑马还轻快，有什么可怕的？披一身蓑衣，任烟雨笼罩一生。",
        "料峭的春风吹醒酒意，身上微微发冷，山头的斜阳却来相迎。",
        "回头看刚才风雨萧瑟的地方，归去时，已无所谓风雨，也无所谓天晴。"
      ],
      appreciation: [
        "元丰五年（1082）三月七日，苏轼在黄州沙湖道中遇雨。同行者狼狈，他独不觉，雨后作此词。一件寻常的淋雨小事，被他写成了关于人生态度的寓言。",
        "上片从“莫听”起笔，不避风雨，反而“吟啸且徐行”；“竹杖芒鞋”与“马”对照，“谁怕”一问掷地有声。“一蓑烟雨任平生”既写眼前烟雨，也写仕途与人生的风雨，旷达之中有一种不肯被风雨打乱的从容。下片写雨住风停：料峭春风、山头斜照，心境也随之转暖。“回首向来萧瑟处，归去，也无风雨也无晴”，将晴雨、得失、荣辱一并看淡。这不是麻木，而是经历风浪之后的通透。"
      ]
    },
    {
      id: "shengshengman",
      title: "声声慢·寻寻觅觅",
      author: "李清照",
      dynasty: "宋",
      form: "词",
      mood: "悲",
      seal: "愁",
      excerpt: "寻寻觅觅，冷冷清清，凄凄惨惨戚戚。",
      lines: [
        "寻寻觅觅，", "冷冷清清，", "凄凄惨惨戚戚。", "乍暖还寒时候，", "最难将息。",
        "三杯两盏淡酒，", "怎敌他、晚来风急！", "雁过也，正伤心，", "却是旧时相识。",
        "满地黄花堆积，", "憔悴损，", "如今有谁堪摘？", "守着窗儿，", "独自怎生得黑！",
        "梧桐更兼细雨，", "到黄昏、点点滴滴。", "这次第，", "怎一个愁字了得！"
      ],
      notes: [
        ["寻寻觅觅", "反复寻找，若有所失的样子。"],
        ["将息", "调养，休养。"],
        ["乍暖还寒", "天气忽暖忽冷，指深秋时节。"],
        ["敌", "抵挡。"],
        ["旧时相识", "指曾为词人传递书信的归雁。如今北方沦陷，书信难达。"],
        ["黄花", "菊花。憔悴损：枯萎凋零。"],
        ["怎生", "怎样。得黑：挨到天黑。"],
        ["次第", "光景，情形。"],
        ["了得", "概括得了。"]
      ],
      translation: [
        "寻了又寻，找了又找，四周只有冷冷清清；心中凄凄惨惨，悲戚难平。",
        "天气忽暖忽冷，最难调养休息。",
        "三杯两盏淡酒，怎能抵挡傍晚急来的秋风？",
        "大雁飞过，正令人伤心，偏偏还是旧时相识。",
        "满地菊花堆积凋零，憔悴枯损，如今还有谁可采摘？",
        "守着窗儿，独自一人怎捱到天黑！梧桐叶上又落细雨，直到黄昏，点点滴滴。",
        "这般光景，又岂是一个“愁”字概括得了的！"
      ],
      appreciation: [
        "李清照的《声声慢》写于南渡之后。彼时国破家亡、丈夫去世，她辗转流离，晚年境况孤苦。词一起便连下十四个叠字：“寻寻觅觅”写动作，“冷冷清清”写环境，“凄凄惨惨戚戚”写心境，由外而内，层层递进，声情凄切，成为汉语中写愁的绝唱。",
        "接下来，天气的乍暖还寒、淡酒的无力、晚风的急冷、旧识的归雁、憔悴的黄花、独守的窗、梧桐上的细雨，一路铺排到黄昏。“雁过也，正伤心，却是旧时相识”把个人的漂泊与家国的破碎叠在一起；满地黄花无人可摘，又把孤独写得具体。结句“这次第，怎一个愁字了得”不再解释，也不收束，只把万千滋味留给读者。全词以寻常口语入词，却字字锤炼，是宋词中平淡见工的典范。"
      ]
    },
    {
      id: "tianjingsha",
      title: "天净沙·秋思",
      author: "马致远",
      dynasty: "元",
      form: "散曲",
      mood: "悲",
      seal: "秋",
      excerpt: "夕阳西下，断肠人在天涯。",
      lines: [
        "枯藤老树昏鸦，", "小桥流水人家，", "古道西风瘦马。", "夕阳西下，", "断肠人在天涯。"
      ],
      notes: [
        ["天净沙", "曲牌名。秋思：题目。"],
        ["昏鸦", "黄昏时归巢的乌鸦。"],
        ["人家", "农家，指炊烟人家。"],
        ["古道", "古老荒凉的道路。"],
        ["断肠人", "形容悲伤到极点的人，这里指漂泊天涯的游子。"]
      ],
      translation: [
        "枯干的藤蔓缠绕着老树，黄昏的乌鸦栖息枝头；小桥下流水潺潺，旁边有几户人家。",
        "荒凉古道上，西风萧瑟，一匹瘦马缓缓前行。",
        "夕阳向西沉落，极度悲伤的游子仍漂泊在天涯。"
      ],
      appreciation: [
        "全曲只有二十八字，却列出一串看似不经意的景物：枯藤、老树、昏鸦，小桥、流水、人家，古道、西风、瘦马。前三句几乎不用动词，纯以名词意象并置，像三组电影镜头：第一组萧瑟，第二组温暖，第三组苍凉。“小桥流水人家”的烟火气，恰恰反衬出游子的无家可归。",
        "“夕阳西下”给了画面一个将暮未暮的时间，“断肠人在天涯”才让所有景物有了主人。原来枯藤老树是他眼中的秋，小桥流水是他心里的家，瘦马古道是他脚下的路。情景高度交融，语言天然去雕饰，周德清《中原音韵》称之为“秋思之祖”，并非过誉。"
      ]
    },
    {
      id: "linjiangxian",
      title: "临江仙·滚滚长江东逝水",
      author: "杨慎",
      dynasty: "明",
      form: "词",
      mood: "达",
      seal: "江",
      excerpt: "青山依旧在，几度夕阳红。",
      lines: [
        "滚滚长江东逝水，", "浪花淘尽英雄。", "是非成败转头空。", "青山依旧在，", "几度夕阳红。",
        "白发渔樵江渚上，", "惯看秋月春风。", "一壶浊酒喜相逢。", "古今多少事，", "都付笑谈中。"
      ],
      notes: [
        ["临江仙", "词牌名。此词是杨慎《廿一史弹词》第三段《说秦汉》的开场词，后常被置于《三国演义》卷首。"],
        ["淘尽", "荡涤一空。"],
        ["渔樵", "渔夫和樵夫。江渚：江边沙洲。"],
        ["惯看", "看惯。"],
        ["浊酒", "用糯米、黄米等酿成的酒，颜色浑浊。"],
        ["笑谈", "谈笑。"]
      ],
      translation: [
        "滚滚长江向东流去，浪花淘尽了千古英雄。是非成败，转眼成空。",
        "只有青山依旧耸立，见证了几度夕阳红了又红。",
        "江边沙洲上，白发苍苍的渔夫樵夫，早已看惯秋月春风。一壶浊酒，相逢便喜。",
        "古往今来多少兴亡旧事，都付于谈笑之中。"
      ],
      appreciation: [
        "杨慎因“大礼议”触怒嘉靖帝，被廷杖后谪戍云南，终身未得赦还。这首《临江仙》是《廿一史弹词》第三段《说秦汉》的开场词，原本用来弹唱历史兴亡，后来被置于《三国演义》卷首，遂家喻户晓。",
        "上片从滚滚长江写起，以“东逝水”写时间之不可挽，以“淘尽英雄”写功业之易逝；是非成败“转头空”，而青山夕阳却年年如故。下片出现一位白发渔樵，他看惯秋月春风，以一壶浊酒与相逢之喜，把古今兴亡都化入笑谈。词的妙处在于不枯坐说理：青山、夕阳、浊酒、笑谈，都是具体可感的事物，旷达中藏着苍凉，超脱里仍有人间温度。"
      ]
    }
  ];

  var CN_NUM = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

  var els = {};
  var state = {
    activeId: "xiakexing",
    dynasty: "all",
    query: "",
    visible: [],
    renderedId: ""
  };

  var enterTimer = null;
  var composing = false;
  var scrollTicking = false;
  var prefersReduced = false;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $all(selector, root) {
    return Array.from((root || document).querySelectorAll(selector));
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function pad2(number) {
    return String(number).padStart(2, "0");
  }

  function getPoem(id) {
    return POEMS.find(function (poem) {
      return poem.id === id;
    }) || null;
  }

  function getPoemIndex(id) {
    return POEMS.findIndex(function (poem) {
      return poem.id === id;
    });
  }

  function searchText(poem) {
    return [
      poem.title,
      poem.author,
      poem.dynasty,
      poem.form,
      poem.mood,
      poem.excerpt,
      poem.preface || "",
      poem.lines.join("")
    ].join(" ").toLowerCase();
  }

  function filterPoems() {
    var tokens = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    return POEMS.filter(function (poem) {
      if (state.dynasty !== "all" && poem.dynasty !== state.dynasty) {
        return false;
      }
      if (!tokens.length) {
        return true;
      }
      var haystack = searchText(poem);
      return tokens.every(function (token) {
        return haystack.indexOf(token) !== -1;
      });
    });
  }

  function init() {
    els = {
      header: $("#siteHeader"),
      nav: $("#mainNav"),
      navToggle: $("#navToggle"),
      navLinks: $all(".nav-link"),
      progress: $("#scrollProgress"),
      search: $("#poemSearch"),
      poemList: $("#poemList"),
      indexCount: $("#indexCount"),
      indexEmpty: $("#indexEmpty"),
      clearSearch: $("#clearSearch"),
      filterButtons: $all(".filter-btn"),
      paper: $("#poemPaper"),
      commentary: $("#commentary"),
      reader: $("#reader"),
      readerStatus: $("#readerStatus"),
      readerPos: $("#readerPos"),
      prevPoem: $("#prevPoem"),
      nextPoem: $("#nextPoem"),
      prevPoemTitle: $("#prevPoemTitle"),
      nextPoemTitle: $("#nextPoemTitle"),
      toTop: $("#toTop"),
      year: $("#year"),
      footerFilters: $all("[data-filter-dynasty]")
    };

    prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.year.textContent = String(new Date().getFullYear());

    var hash = "";
    try {
      hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    } catch (error) {
      hash = "";
    }
    if (hash.indexOf("poem=") === 0) {
      var hashId = hash.slice(5);
      if (getPoem(hashId)) {
        state.activeId = hashId;
      }
    }

    bindEvents();
    refreshCatalog({ animate: false });
    initReveal();
    updateOnScroll();
    window.setTimeout(updateOnScroll, 120);
  }

  function bindEvents() {
    els.search.addEventListener("compositionstart", function () {
      composing = true;
    });

    els.search.addEventListener("compositionend", function () {
      composing = false;
      handleSearch();
    });

    els.search.addEventListener("input", function () {
      if (!composing) {
        handleSearch();
      }
    });

    els.search.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && els.search.value) {
        els.search.value = "";
        handleSearch();
      }
    });

    els.clearSearch.addEventListener("click", function () {
      clearQuery();
      refreshCatalog({ animate: true });
      els.search.focus();
    });

    els.filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        setDynasty(button.dataset.dynasty);
      });
    });

    els.footerFilters.forEach(function (button) {
      button.addEventListener("click", function () {
        browseDynasty(button.dataset.filterDynasty);
        scrollToSection("poems");
      });
    });

    els.poemList.addEventListener("click", function (event) {
      var item = event.target.closest(".poem-item");
      if (!item) {
        return;
      }
      selectPoem(item.dataset.poemId);
    });

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open-poem]");
      if (!trigger) {
        return;
      }
      openPoem(trigger.dataset.openPoem);
    });

    ["#headerRandom", "#heroRandom"].forEach(function (selector) {
      var button = $(selector);
      if (button) {
        button.addEventListener("click", openRandomPoem);
      }
    });

    els.prevPoem.addEventListener("click", function () {
      var navigation = getNavigationList();
      var index = navigation.findIndex(function (poem) {
        return poem.id === state.activeId;
      });
      if (index > 0) {
        openPoem(navigation[index - 1].id, { resetFilters: false });
      }
    });

    els.nextPoem.addEventListener("click", function () {
      var navigation = getNavigationList();
      var index = navigation.findIndex(function (poem) {
        return poem.id === state.activeId;
      });
      if (index > -1 && index < navigation.length - 1) {
        openPoem(navigation[index + 1].id, { resetFilters: false });
      }
    });

    els.navToggle.addEventListener("click", function () {
      toggleNav(!els.header.classList.contains("nav-open"));
    });

    els.navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        toggleNav(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (!els.header.classList.contains("nav-open")) {
        return;
      }
      if (!els.header.contains(event.target)) {
        toggleNav(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && els.header.classList.contains("nav-open")) {
        toggleNav(false);
        els.navToggle.focus();
        return;
      }

      var activeElement = document.activeElement;
      var isTyping = activeElement && (
        activeElement.tagName === "INPUT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.tagName === "SELECT" ||
        activeElement.isContentEditable
      );

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        toggleNav(false);
        els.search.focus();
        els.search.select();
      }
    });

    els.toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });

    window.addEventListener("scroll", function () {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(function () {
          updateOnScroll();
          scrollTicking = false;
        });
      }
    }, { passive: true });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        toggleNav(false);
      }
      if (scrollTicking) {
        return;
      }
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        updateOnScroll();
        scrollTicking = false;
      });
    });
  }

  function handleSearch() {
    var value = els.search.value;
    if (value === state.query) {
      return;
    }
    state.query = value.trim();
    refreshCatalog({ animate: true });
  }

  function clearQuery() {
    state.query = "";
    els.search.value = "";
  }

  function setDynasty(dynasty) {
    if (state.dynasty === dynasty) {
      return;
    }
    state.dynasty = dynasty;
    syncFilterButtons();
    refreshCatalog({ animate: true });
  }

  function browseDynasty(dynasty) {
    resetFilterState();
    state.dynasty = dynasty;
    syncFilterButtons();
    refreshCatalog({ animate: true });
  }

  function syncFilterButtons() {
    els.filterButtons.forEach(function (button) {
      var active = button.dataset.dynasty === state.dynasty;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function resetFilterState() {
    state.dynasty = "all";
    state.query = "";
    els.search.value = "";
    syncFilterButtons();
  }

  function refreshCatalog(options) {
    options = options || {};
    state.visible = filterPoems();

    if (!options.preserveActive && state.visible.length && !state.visible.some(function (poem) { return poem.id === state.activeId; })) {
      state.activeId = state.visible[0].id;
    }

    renderList();
    var activePoem = getPoem(state.activeId);
    if (activePoem) {
      updateReaderNav(activePoem);
    }

    if (options.forceReader || state.activeId !== state.renderedId) {
      renderReader({ animate: Boolean(options.animate) });
    }
  }

  function renderList() {
    var activePoemIsVisible = state.visible.some(function (poem) {
      return poem.id === state.activeId;
    });

    els.poemList.innerHTML = state.visible.map(function (poem) {
      var index = getPoemIndex(poem.id);
      var active = poem.id === state.activeId;
      return (
        '<button type="button" class="poem-item' + (active ? " is-active" : "") + '"' +
        ' data-poem-id="' + escapeHtml(poem.id) + '"' +
        ' title="' + escapeHtml(poem.title) + '"' +
        (active ? ' aria-current="true"' : "") + ">" +
          '<span class="index-no" aria-hidden="true">' + pad2(index + 1) + "</span>" +
          '<span class="index-info">' +
            "<strong>" + escapeHtml(poem.title) + "</strong>" +
            "<small>" + escapeHtml(poem.author) + " · " + escapeHtml(poem.dynasty) + "</small>" +
            "<em>" + escapeHtml(poem.excerpt) + "</em>" +
          "</span>" +
          '<span class="index-arrow" aria-hidden="true">→</span>' +
        "</button>"
      );
    }).join("");

    els.poemList.hidden = state.visible.length === 0;
    els.indexEmpty.hidden = state.visible.length !== 0;
    els.indexCount.textContent = state.visible.length + " 卷";

    if (activePoemIsVisible) {
      updateListActive();
    }
  }

  function updateListActive() {
    $all(".poem-item", els.poemList).forEach(function (item) {
      var active = item.dataset.poemId === state.activeId;
      item.classList.toggle("is-active", active);
      if (active) {
        item.setAttribute("aria-current", "true");
      } else {
        item.removeAttribute("aria-current");
      }
    });
  }

  function buildPoemLines(poem) {
    if (poem.lines.length > 20) {
      var middle = Math.ceil(poem.lines.length / 2);
      var column = function (lines) {
        return '<div class="poem-col">' + lines.map(function (line) {
          return '<span class="poem-line">' + escapeHtml(line) + "</span>";
        }).join("") + "</div>";
      };
      return column(poem.lines.slice(0, middle)) + column(poem.lines.slice(middle));
    }
    return poem.lines.map(function (line) {
      return '<span class="poem-line">' + escapeHtml(line) + "</span>";
    }).join("");
  }

  function renderReader(options) {
    options = options || {};
    var poem = getPoem(state.activeId);
    if (!poem) {
      return;
    }

    var index = getPoemIndex(poem.id);
    var total = POEMS.length;
    var number = index + 1;
    var titleClass = poem.title.length > 12 ? " is-long-title" : "";
    var textClass = "";
    if (poem.lines.length > 20) {
      textClass = " is-long";
    } else if (poem.lines.length > 12) {
      textClass = " is-dense";
    }

    els.paper.innerHTML =
      '<img class="paper-branch" src="image/plum-branch.svg" width="360" height="360" alt="" aria-hidden="true">' +
      '<div class="paper-frame">' +
        '<div class="paper-head">' +
          "<span>墨刃诗境 · 卷之" + CN_NUM[number] + "</span>" +
          "<span>NO. " + pad2(number) + " — " + pad2(total) + "</span>" +
        "</div>" +
        '<h2 class="poem-title' + titleClass + '">' + escapeHtml(poem.title) + "</h2>" +
        '<p class="poem-meta">' +
          "<span>" + escapeHtml(poem.dynasty) + " · " + escapeHtml(poem.author) + "</span>" +
          '<i class="meta-dot" aria-hidden="true"></i>' +
          '<span class="meta-form">' + escapeHtml(poem.form) + "</span>" +
        "</p>" +
        (poem.preface ? '<p class="poem-preface">' + escapeHtml(poem.preface) + "</p>" : "") +
        '<div class="paper-divider" aria-hidden="true"><span></span><b>◆</b><span></span></div>' +
        '<div class="poem-text' + textClass + '">' + buildPoemLines(poem) + "</div>" +
        '<div class="paper-sign">' +
          '<span class="paper-sign-text">墨刃诗境 · 藏卷</span>' +
          '<span class="paper-seal" aria-hidden="true">' + escapeHtml(poem.seal) + "</span>" +
        "</div>" +
      "</div>";

    els.commentary.innerHTML =
      '<section class="comment-card comment-card--notes" aria-labelledby="notesTitle">' +
        '<div class="comment-head"><h3 id="notesTitle">注释</h3><span>ANNOTATIONS</span></div>' +
        '<div class="notes-list">' +
          poem.notes.map(function (note) {
            return '<p class="note-item"><strong>' + escapeHtml(note[0]) + "：</strong>" + escapeHtml(note[1]) + "</p>";
          }).join("") +
        "</div>" +
      "</section>" +
      '<section class="comment-card comment-card--translation" aria-labelledby="translationTitle">' +
        '<div class="comment-head"><h3 id="translationTitle">译文</h3><span>TRANSLATION</span></div>' +
        '<div class="translation">' +
          poem.translation.map(function (paragraph) {
            return "<p>" + escapeHtml(paragraph) + "</p>";
          }).join("") +
        "</div>" +
      "</section>" +
      '<section class="comment-card comment-card--appreciation" aria-labelledby="appreciationTitle">' +
        '<div class="comment-head"><h3 id="appreciationTitle">赏析</h3><span>APPRECIATION</span></div>' +
        '<div class="appreciation">' +
          poem.appreciation.map(function (paragraph) {
            return "<p>" + escapeHtml(paragraph) + "</p>";
          }).join("") +
        "</div>" +
      "</section>";

    updateReaderNav(poem);
    els.readerPos.textContent = pad2(number) + " / " + pad2(total);
    els.readerStatus.textContent = "已展开《" + poem.title + "》，" + poem.dynasty + " · " + poem.author + "。";
    document.title = "《" + poem.title + "》" + poem.author + " · 墨刃诗境";
    state.renderedId = poem.id;

    if (options.animate) {
      els.paper.classList.remove("is-entering");
      els.commentary.classList.remove("is-entering");
      void els.paper.offsetWidth;
      els.paper.classList.add("is-entering");
      els.commentary.classList.add("is-entering");
      window.clearTimeout(enterTimer);
      enterTimer = window.setTimeout(function () {
        els.paper.classList.remove("is-entering");
        els.commentary.classList.remove("is-entering");
      }, 950);
    }

    bringActiveIntoView();
  }

  function bringActiveIntoView() {
    var activeItem = $all(".poem-item", els.poemList).find(function (item) {
      return item.classList.contains("is-active");
    });
    if (!activeItem) {
      return;
    }

    var listRect = els.poemList.getBoundingClientRect();
    var itemRect = activeItem.getBoundingClientRect();
    var horizontal = window.matchMedia("(max-width: 1060px)").matches;
    var nextTop = els.poemList.scrollTop;
    var nextLeft = els.poemList.scrollLeft;
    var changed = false;

    if (horizontal) {
      if (itemRect.left < listRect.left) {
        nextLeft -= listRect.left - itemRect.left + 16;
        changed = true;
      } else if (itemRect.right > listRect.right) {
        nextLeft += itemRect.right - listRect.right + 16;
        changed = true;
      }
    } else {
      if (itemRect.top < listRect.top) {
        nextTop -= listRect.top - itemRect.top + 10;
        changed = true;
      } else if (itemRect.bottom > listRect.bottom) {
        nextTop += itemRect.bottom - listRect.bottom + 10;
        changed = true;
      }
    }

    if (changed) {
      els.poemList.scrollTo({
        top: Math.max(0, nextTop),
        left: Math.max(0, nextLeft),
        behavior: prefersReduced ? "auto" : "smooth"
      });
    }
  }

  function selectPoem(id) {
    if (!getPoem(id)) {
      return;
    }
    if (id === state.activeId) {
      scrollToReader();
      return;
    }
    state.activeId = id;
    updateListActive();
    renderReader({ animate: true });
    scrollToReader();
  }

  function openPoem(id, options) {
    if (!getPoem(id)) {
      return;
    }
    options = options || {};
    toggleNav(false);
    if (options.resetFilters !== false) {
      resetFilterState();
    }
    state.activeId = id;
    refreshCatalog({
      animate: true,
      forceReader: true,
      preserveActive: options.resetFilters === false
    });
    scrollToReader();
  }

  function getNavigationList() {
    var activeIsVisible = state.visible.some(function (poem) {
      return poem.id === state.activeId;
    });
    return activeIsVisible ? state.visible : POEMS;
  }

  function updateReaderNav(poem) {
    var navigation = getNavigationList();
    var index = navigation.findIndex(function (item) {
      return item.id === poem.id;
    });
    var previous = index > 0 ? navigation[index - 1] : null;
    var next = index > -1 && index < navigation.length - 1 ? navigation[index + 1] : null;
    els.prevPoem.disabled = !previous;
    els.nextPoem.disabled = !next;
    els.prevPoemTitle.textContent = previous ? previous.title : "已至卷首";
    els.nextPoemTitle.textContent = next ? next.title : "已至卷末";
  }

  function openRandomPoem() {
    toggleNav(false);
    var candidates = POEMS.filter(function (poem) {
      return poem.id !== state.activeId;
    });
    if (!candidates.length) {
      candidates = POEMS;
    }
    var choice = candidates[Math.floor(Math.random() * candidates.length)];
    state.activeId = choice.id;

    var visibleIds = state.visible.map(function (poem) {
      return poem.id;
    });
    if (visibleIds.indexOf(choice.id) === -1) {
      resetFilterState();
    }

    refreshCatalog({ animate: true, forceReader: true });
    scrollToReader();
  }

  function scrollToReader() {
    var headerHeight = els.header.offsetHeight;
    var top = getDocumentTop(els.reader) - headerHeight - 20;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? "auto" : "smooth"
    });
  }

  function getDocumentTop(element) {
    var top = 0;
    var node = element;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    return top;
  }

  function scrollToSection(id) {
    var section = document.getElementById(id);
    if (!section) {
      return;
    }
    var top = getDocumentTop(section) - els.header.offsetHeight - 12;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReduced ? "auto" : "smooth"
    });
  }

  function toggleNav(open) {
    var navOpen = Boolean(open);
    els.header.classList.toggle("nav-open", navOpen);
    document.body.classList.toggle("nav-open", navOpen);
    els.navToggle.setAttribute("aria-expanded", navOpen ? "true" : "false");
    els.navToggle.setAttribute("aria-label", navOpen ? "关闭导航菜单" : "打开导航菜单");
  }

  function updateOnScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    els.header.classList.toggle("is-scrolled", y > 24);
    els.toTop.classList.toggle("is-visible", y > 720);

    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
    els.progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";

    var headerHeight = els.header.offsetHeight;
    var probe = y + headerHeight + Math.min(window.innerHeight * 0.26, 240);
    var current = "top";
    els.navLinks.forEach(function (link) {
      var section = document.getElementById(link.dataset.section);
      if (section && section.getBoundingClientRect().top + y <= probe) {
        current = link.dataset.section;
      }
    });
    els.navLinks.forEach(function (link) {
      var active = link.dataset.section === current;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initReveal() {
    var elements = $all(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries, instance) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -6% 0px"
    });

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
