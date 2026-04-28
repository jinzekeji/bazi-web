/* ===== 六爻·64卦完整数据 ===== */
var BA_GUA = ["乾","兑","离","震","巽","坎","艮","坤"];
var BA_GUA_NATURE = ["天","泽","火","雷","风","水","山","地"];
var BA_GUA_SYMBOL = ["☰","☱","☲","☳","☴","☵","☶","☷"];

var HEXAGRAMS = [{"n":1,"na":"乾为天","py":"qian","sym":"䷀","u":0,"d":0,"judg":"乾，元亨利贞。","lines":["潜龙勿用","见龙在田，利见大人","君子终日乾乾，夕惕若厉，无咎","或跃在渊，无咎","飞龙在天，利见大人","亢龙有悔"],"txt":"乾卦象征天，刚健中正。","career":"事业如日中天。","love":"感情运势强劲。","health":"精力充沛。"},{"n":2,"na":"坤为地","py":"kun","sym":"䷁","u":7,"d":7,"judg":"坤，元亨，利牝马之贞。","lines":["履霜，坚冰至","直方大，不习无不利","含章可贞","括囊，无咎无誉","黄裳，元吉","龙战于野，其血玄黄"],"txt":"坤卦象征地，柔顺包容。","career":"宜守不宜攻。","love":"柔顺包容。","health":"注意脾胃。"},{"n":3,"na":"水雷屯","py":"zhun","sym":"䷂","u":5,"d":3,"judg":"屯，元亨利贞。勿用有攸往。","lines":["磐桓，利居贞","屯如邅如，乘马班如","即鹿无虞","乘马班如，求婚媾","屯其膏","乘马班如，泣血涟如"],"txt":"屯卦象征创始艰难。","career":"创业困难，需坚韧。","love":"缘分需时间考验。","health":"注意调理。"},{"n":4,"na":"山水蒙","py":"meng","sym":"䷃","u":6,"d":3,"judg":"蒙，亨。匪我求童蒙，童蒙求我。","lines":["发蒙","包蒙，吉","勿用取女","困蒙，吝","童蒙，吉","击蒙"],"txt":"蒙卦象征启蒙。","career":"虚心学习。","love":"时间了解。","health":"检查身体。"},{"n":5,"na":"水天需","py":"xu","sym":"䷄","u":5,"d":0,"judg":"需，有孚，光亨，贞吉。","lines":["需于郊","需于沙","需于泥","需于血","需于酒食","入于穴"],"txt":"需卦象征等待。","career":"耐心等待时机。","love":"缘分未到。","health":"静养恢复。"},{"n":6,"na":"天水讼","py":"song","sym":"䷅","u":0,"d":5,"judg":"讼，有孚，窒惕，中吉，终凶。","lines":["不永所事","不克讼","食旧德","不克讼","讼，元吉","或锡之鞶带"],"txt":"讼卦象征争讼。","career":"以和为贵。","love":"冷静沟通。","health":"注意压力。"},{"n":7,"na":"地水师","py":"shi","sym":"䷆","u":7,"d":5,"judg":"师，贞，丈人吉。","lines":["师出以律","在师中","师或舆尸","师左次","田有禽","大君有命"],"txt":"师卦象征军队。","career":"团队协作。","love":"共同努力。","health":"需要治疗。"},{"n":8,"na":"水地比","py":"bi","sym":"䷇","u":5,"d":7,"judg":"比，吉。原筮，元永贞。","lines":["有孚比之","比之自内","比之匪人","外比之","显比","比之无首"],"txt":"比卦象征亲附。","career":"人际关系好。","love":"亲密和谐。","health":"身体良好。"},{"n":9,"na":"风天小畜","py":"xiao xu","sym":"䷈","u":4,"d":0,"judg":"小畜，亨。密云不雨。","lines":["复自道","牵复","舆说辐","有孚","有孚挛如","既雨既处"],"txt":"小畜卦小有积蓄。","career":"积累实力。","love":"互相包容。","health":"小病调理。"},{"n":10,"na":"天泽履","py":"lu","sym":"䷉","u":0,"d":1,"judg":"履，履虎尾，不咥人。","lines":["素履","履道坦坦","眇能视","履虎尾","夬履","视履考祥"],"txt":"履卦践行礼仪。","career":"谨慎前行。","love":"尊重对方。","health":"防摔倒。"},{"n":11,"na":"地天泰","py":"tai","sym":"䷊","u":7,"d":0,"judg":"泰，小往大来，吉亨。","lines":["拔茅茹","包荒","无平不陂","翩翩","帝乙归妹","城复于隍"],"txt":"泰卦通达和谐。","career":"万事如意。","love":"甜蜜美满。","health":"百病不生。"},{"n":12,"na":"天地否","py":"pi","sym":"䷋","u":0,"d":7,"judg":"否之匪人，不利君子贞。","lines":["拔茅茹","包承","包羞","有命无咎","休否","倾否"],"txt":"否卦闭塞不通。","career":"事业受阻。","love":"感情低谷。","health":"心情郁闷。"},{"n":13,"na":"天火同人","py":"tong ren","sym":"䷌","u":0,"d":2,"judg":"同人于野，亨。","lines":["同人于门","同人于宗","伏戎于莽","乘其墉","同人先号咷而后笑","同人于郊"],"txt":"同人卦团结大同。","career":"合作顺利。","love":"遇到知心人。","health":"心情开朗。"},{"n":14,"na":"火天大有","py":"da you","sym":"䷍","u":2,"d":0,"judg":"大有，元亨。","lines":["无交害","大车以载","公用亨于天子","匪其彭","厥孚交如","自天佑之"],"txt":"大有卦大丰收。","career":"财运亨通。","love":"关系稳定。","health":"身体健康。"},{"n":15,"na":"地山谦","py":"qian","sym":"䷎","u":7,"d":6,"judg":"谦，亨，君子有终。","lines":["谦谦君子","鸣谦","劳谦君子","无不利","不富以其邻","鸣谦"],"txt":"谦卦谦虚。","career":"谦虚受益。","love":"谦让和谐。","health":"心态平和。"},{"n":16,"na":"雷地豫","py":"yu","sym":"䷏","u":3,"d":7,"judg":"豫，利建侯行师。","lines":["鸣豫","介于石","盱豫","由豫","贞疾","冥豫"],"txt":"豫卦快乐预备。","career":"居安思危。","love":"愉快欢乐。","health":"享乐有度。"},{"n":17,"na":"泽雷随","py":"sui","sym":"䷐","u":1,"d":3,"judg":"随，元亨利贞。","lines":["官有渝","系小子","系丈夫","随有获","孚于嘉","拘系之"],"txt":"随卦随从顺应。","career":"顺应变化。","love":"顺其自然。","health":"调整作息。"},{"n":18,"na":"山风蛊","py":"gu","sym":"䷑","u":6,"d":4,"judg":"蛊，元亨。利涉大川。","lines":["干父之蛊","干母之蛊","干父之蛊","裕父之蛊","干父之蛊","不事王侯"],"txt":"蛊卦整顿革新。","career":"改革势在必行。","love":"解决老问题。","health":"排毒调理。"},{"n":19,"na":"地泽临","py":"lin","sym":"䷒","u":7,"d":1,"judg":"临，元亨利贞。","lines":["咸临","咸临","甘临","至临","知临","敦临"],"txt":"临卦临近监督。","career":"领导力发挥。","love":"关系密切。","health":"临近康复。"},{"n":20,"na":"风地观","py":"guan","sym":"䷓","u":4,"d":7,"judg":"观，盥而不荐。","lines":["童观","窥观","观我生","观国之光","观我生","观其生"],"txt":"观卦观察。","career":"审时度势。","love":"多观察。","health":"做体检。"},{"n":21,"na":"火雷噬嗑","py":"shi he","sym":"䷔","u":2,"d":3,"judg":"噬嗑，亨。利用狱。","lines":["屦校灭趾","噬肤灭鼻","噬腊肉","噬干胏","噬干肉","何校灭耳"],"txt":"噬嗑卦咬合审判。","career":"果断处理。","love":"打破隔阂。","health":"消化问题。"},{"n":22,"na":"山火贲","py":"bi","sym":"䷕","u":6,"d":2,"judg":"贲，亨。小利有攸往。","lines":["贲其趾","贲其须","贲如濡如","贲如皤如","贲于丘园","白贲"],"txt":"贲卦装饰文采。","career":"注重包装。","love":"浪漫仪式感。","health":"皮肤保养。"},{"n":23,"na":"山地剥","py":"bo","sym":"䷖","u":6,"d":7,"judg":"剥，不利有攸往。","lines":["剥床以足","剥床以辨","剥之","剥床以肤","贯鱼","硕果不食"],"txt":"剥卦剥落衰落。","career":"守住成果。","love":"耐心关怀。","health":"滋补休息。"},{"n":24,"na":"地雷复","py":"fu","sym":"䷗","u":7,"d":3,"judg":"复，亨。出入无疾。","lines":["不远复","休复","频复","中行独复","敦复","迷复"],"txt":"复卦复归重生。","career":"事业回暖。","love":"重归于好。","health":"身体恢复。"},{"n":25,"na":"天雷无妄","py":"wu wang","sym":"䷘","u":0,"d":3,"judg":"无妄，元亨利贞。","lines":["无妄","不耕获","无妄之灾","可贞","无妄之疾","无妄行"],"txt":"无妄卦不妄为。","career":"踏实做事。","love":"真诚对待。","health":"小病自愈。"},{"n":26,"na":"山天大畜","py":"da xu","sym":"䷙","u":6,"d":0,"judg":"大畜，利贞。不家食吉。","lines":["有厉","舆说輹","良马逐","童牛之牿","豮豕之牙","何天之衢"],"txt":"大畜卦大有积蓄。","career":"大展宏图。","love":"基础牢固。","health":"精力充沛。"},{"n":27,"na":"山雷颐","py":"yi","sym":"䷚","u":6,"d":3,"judg":"颐，贞吉。观颐，自求口实。","lines":["舍尔灵龟","颠颐","拂颐","颠颐","拂经","由颐"],"txt":"颐卦颐养。","career":"韬光养晦。","love":"滋养维护。","health":"饮食养生。"},{"n":28,"na":"泽风大过","py":"da guo","sym":"䷛","u":1,"d":4,"judg":"大过，栋桡。","lines":["藉用白茅","枯杨生稊","栋桡","栋隆","枯杨生华","过涉灭顶"],"txt":"大过卦过度。","career":"超常勇气。","love":"理性判断。","health":"超负荷。"},{"n":29,"na":"坎为水","py":"kan","sym":"䷜","u":5,"d":5,"judg":"习坎，有孚，维心亨。","lines":["习坎","坎有险","来之坎坎","樽酒簋贰","坎不盈","上六失道"],"txt":"坎卦重重险阻。","career":"坚定信念。","love":"共渡难关。","health":"坚持治疗。"},{"n":30,"na":"离为火","py":"li","sym":"䷝","u":2,"d":2,"judg":"离，利贞，亨。","lines":["履错然","黄离","日昃之离","突如其来如","出涕沱若","王用出征"],"txt":"离卦光明依附。","career":"蒸蒸日上。","love":"热烈奔放。","health":"心火过旺。"},{"n":31,"na":"泽山咸","py":"xian","sym":"䷞","u":1,"d":6,"judg":"咸，亨，利贞，取女吉。","lines":["咸其拇","咸其腓","咸其股","贞吉悔亡","咸其脢","咸其辅颊舌"],"txt":"咸卦感应爱情。","career":"配合默契。","love":"心心相印。","health":"协调良好。"},{"n":32,"na":"雷风恒","py":"heng","sym":"䷟","u":3,"d":4,"judg":"恒，亨，无咎，利贞。","lines":["浚恒","悔亡","不恒其德","田无禽","恒其德","振恒"],"txt":"恒卦恒久坚持。","career":"长期坚持。","love":"持久经营。","health":"坚持锻炼。"},{"n":33,"na":"天山遁","py":"dun","sym":"䷠","u":0,"d":6,"judg":"遁，亨，小利贞。","lines":["遁尾","执之用黄牛之革","系遁","好遁","嘉遁","肥遁"],"txt":"遁卦退避隐退。","career":"适时退让。","love":"及时放手。","health":"休养。"},{"n":34,"na":"雷天大壮","py":"da zhuang","sym":"䷡","u":3,"d":0,"judg":"大壮，利贞。","lines":["壮于趾","贞吉","小人用壮","贞吉悔亡","丧羊于易","羝羊触藩"],"txt":"大壮卦盛大强壮。","career":"积极推进。","love":"不要自我。","health":"不过度。"},{"n":35,"na":"火地晋","py":"jin","sym":"䷢","u":2,"d":7,"judg":"晋，康侯用锡马蕃庶。","lines":["晋如摧如","晋如愁如","众允","晋如鼫鼠","悔亡","晋其角"],"txt":"晋卦前进晋升。","career":"晋升机会。","love":"进展顺利。","health":"逐渐好转。"},{"n":36,"na":"地火明夷","py":"ming yi","sym":"䷣","u":7,"d":2,"judg":"明夷，利艰贞。","lines":["明夷于飞","明夷于左股","明夷于南狩","入于左腹","箕子之明夷","不明晦"],"txt":"明夷卦光明受伤。","career":"隐忍保存实力。","love":"疗愈。","health":"检查眼睛。"},{"n":37,"na":"风火家人","py":"jia ren","sym":"䷤","u":4,"d":2,"judg":"家人，利女贞。","lines":["闲有家","无攸遂","家人嗃嗃","富家","王假有家","有孚威如"],"txt":"家人卦家庭亲情。","career":"小型团队。","love":"家庭和睦。","health":"关怀照顾。"},{"n":38,"na":"火泽睽","py":"kui","sym":"䷥","u":2,"d":1,"judg":"睽，小事吉。","lines":["悔亡","遇主于巷","见舆曳","睽孤","悔亡","睽孤"],"txt":"睽卦对立分歧。","career":"求同存异。","love":"耐心沟通。","health":"身体检查。"},{"n":39,"na":"水山蹇","py":"jian","sym":"䷦","u":5,"d":6,"judg":"蹇，利西南，不利东北。","lines":["往蹇","王臣蹇蹇","往蹇","往蹇","大蹇","往蹇"],"txt":"蹇卦艰难跋涉。","career":"寻求帮助。","love":"坚持耐心。","health":"防滑防摔。"},{"n":40,"na":"雷水解","py":"xie","sym":"䷧","u":3,"d":5,"judg":"解，利西南。","lines":["无咎","田获三狐","负且乘","解而拇","君子维有解","公用射隼"],"txt":"解卦解除释放。","career":"困境解除。","love":"打破僵局。","health":"病情好转。"},{"n":41,"na":"山泽损","py":"sun","sym":"䷨","u":6,"d":1,"judg":"损，有孚，元吉。","lines":["已事遄往","利贞","三人行","损其疾","或益之十朋之龟","弗损益之"],"txt":"损卦减损取舍。","career":"舍小保大。","love":"牺牲成全。","health":"补充营养。"},{"n":42,"na":"风雷益","py":"yi","sym":"䷩","u":4,"d":3,"judg":"益，利有攸往。","lines":["利用为大作","或益之十朋之龟","益之用凶事","中行","有孚惠心","莫益之"],"txt":"益卦增益。","career":"适合投资。","love":"日益增进。","health":"日益健康。"},{"n":43,"na":"泽天夬","py":"guai","sym":"䷪","u":1,"d":0,"judg":"夬，扬于王庭。","lines":["壮于前趾","惕号","壮于頄","臀无肤","苋陆夬夬","无号"],"txt":"夬卦决断果敢。","career":"果断决策。","love":"明确态度。","health":"解决积压。"},{"n":44,"na":"天风姤","py":"gou","sym":"䷫","u":0,"d":4,"judg":"姤，女壮，勿用取女。","lines":["系于金柅","包有鱼","臀无肤","包无鱼","以杞包瓜","姤其角"],"txt":"姤卦相遇邂逅。","career":"把握机遇。","love":"意外缘分。","health":"注意感冒。"},{"n":45,"na":"泽地萃","py":"cui","sym":"䷬","u":1,"d":7,"judg":"萃，亨。王假有庙。","lines":["有孚不终","引吉","萃如嗟如","大吉","萃有位","赍咨涕洟"],"txt":"萃卦聚集荟萃。","career":"团队合作。","love":"社交活跃。","health":"注意卫生。"},{"n":46,"na":"地风升","py":"sheng","sym":"䷭","u":7,"d":4,"judg":"升，元亨。用见大人。","lines":["允升","孚乃利用禴","升虚邑","王用亨于岐山","贞吉","冥升"],"txt":"升卦上升晋升。","career":"步步高升。","love":"渐入佳境。","health":"恢复良好。"},{"n":47,"na":"泽水困","py":"kun","sym":"䷮","u":1,"d":5,"judg":"困，亨，贞，大人吉。","lines":["臀困于株木","困于酒食","困于石","来徐徐","劓刖","困于葛藟"],"txt":"困卦困境。","career":"守住本分。","love":"需要沟通。","health":"调养补气。"},{"n":48,"na":"水风井","py":"jing","sym":"䷯","u":5,"d":4,"judg":"井，改邑不改井。","lines":["井泥不食","井谷射鲋","井渫不食","井甃","井冽","井收勿幕"],"txt":"井卦源泉滋养。","career":"根基稳固。","love":"精心维护。","health":"养生好期。"},{"n":49,"na":"泽火革","py":"ge","sym":"䷰","u":1,"d":2,"judg":"革，己日乃孚。","lines":["巩用黄牛之革","己日乃革之","征凶","悔亡","大人虎变","君子豹变"],"txt":"革卦变革革新。","career":"大胆改革。","love":"改变模式。","health":"改变习惯。"},{"n":50,"na":"火风鼎","py":"ding","sym":"䷱","u":2,"d":4,"judg":"鼎，元吉，亨。","lines":["鼎颠趾","鼎有实","鼎耳革","鼎折足","鼎黄耳金铉","鼎玉铉"],"txt":"鼎卦鼎立成就。","career":"大展宏图。","love":"成熟稳定。","health":"健康良好。"},{"n":51,"na":"震为雷","py":"zhen","sym":"䷲","u":3,"d":3,"judg":"震，亨。","lines":["震来虩虩","震来厉","震苏苏","震遂泥","震往来厉","震索索"],"txt":"震卦雷震警醒。","career":"冷静应对。","love":"经受考验。","health":"注意意外。"},{"n":52,"na":"艮为山","py":"gen","sym":"䷳","u":6,"d":6,"judg":"艮，艮其背，不获其身。","lines":["艮其趾","艮其腓","艮其限","艮其身","艮其辅","敦艮"],"txt":"艮卦静止止息。","career":"适合休整。","love":"给空间。","health":"彻底休息。"},{"n":53,"na":"风山渐","py":"jian","sym":"䷴","u":4,"d":6,"judg":"渐，女归吉，利贞。","lines":["鸿渐于干","鸿渐于磐","鸿渐于陆","鸿渐于木","鸿渐于陵","鸿渐于阿"],"txt":"渐卦渐进。","career":"按部就班。","love":"慢慢培养。","health":"渐进恢复。"},{"n":54,"na":"雷泽归妹","py":"gui mei","sym":"䷵","u":3,"d":1,"judg":"归妹，征凶。","lines":["归妹以娣","眇能视","归妹以须","归妹愆期","帝乙归妹","女承筐无实"],"txt":"归妹卦结合婚姻。","career":"谨慎合作。","love":"多加考量。","health":"生育健康。"},{"n":55,"na":"雷火丰","py":"feng","sym":"䷶","u":3,"d":2,"judg":"丰，亨，王假之。","lines":["遇其配主","丰其蔀","丰其沛","丰其蔀","来章","丰其屋"],"txt":"丰卦丰盛盈满。","career":"鼎盛态势。","love":"热烈甜蜜。","health":"状态好。"},{"n":56,"na":"火山旅","py":"lu","sym":"䷷","u":2,"d":6,"judg":"旅，小亨，旅贞吉。","lines":["旅琐琐","旅即次","旅焚其次","旅于处","射雉一矢亡","鸟焚其巢"],"txt":"旅卦旅行漂泊。","career":"变动期。","love":"不太稳定。","health":"注意休息。"},{"n":57,"na":"巽为风","py":"xun","sym":"䷸","u":4,"d":4,"judg":"巽，小亨，利有攸往。","lines":["进退","巽在床下","频巽","悔亡","贞吉","巽在床下"],"txt":"巽卦顺从渗透。","career":"灵活应变。","love":"多沟通。","health":"防风保暖。"},{"n":58,"na":"兑为泽","py":"dui","sym":"䷹","u":1,"d":1,"judg":"兑，亨，利贞。","lines":["和兑","孚兑","来兑","商兑","孚于剥","引兑"],"txt":"兑卦喜悦交流。","career":"融洽顺利。","love":"甜蜜喜悦。","health":"心情愉悦。"},{"n":59,"na":"风水涣","py":"huan","sym":"䷺","u":4,"d":5,"judg":"涣，亨。王假有庙。","lines":["用拯马壮","涣奔其机","涣其躬","涣其群","涣汗其大号","涣其血"],"txt":"涣卦涣散。","career":"加强凝聚力。","love":"主动拉近。","health":"水分代谢。"},{"n":60,"na":"水泽节","py":"jie","sym":"䷻","u":5,"d":1,"judg":"节，亨。苦节不可贞。","lines":["不出户庭","不出门庭","不节若","安节","甘节","苦节"],"txt":"节卦节制约束。","career":"量力而行。","love":"适当边界。","health":"节制饮食。"},{"n":61,"na":"风泽中孚","py":"zhong fu","sym":"䷼","u":4,"d":1,"judg":"中孚，豚鱼吉。","lines":["虞吉","鸣鹤在阴","得敌","月几望","有孚挛如","翰音登于天"],"txt":"中孚卦内心诚信。","career":"以诚待人。","love":"贵在真诚。","health":"心态平和。"},{"n":62,"na":"雷山小过","py":"xiao guo","sym":"䷽","u":3,"d":6,"judg":"小过，亨，利贞。","lines":["飞鸟以凶","过其祖","弗过防之","无咎","密云不雨","弗遇过之"],"txt":"小过卦小过。","career":"大方向不能错。","love":"小事不计较。","health":"小病无碍。"},{"n":63,"na":"水火既济","py":"ji ji","sym":"䷾","u":5,"d":2,"judg":"既济，亨小，利贞。","lines":["曳其轮","妇丧其茀","高宗伐鬼方","繻有衣袽","东邻杀牛","濡其首"],"txt":"既济卦成功完成。","career":"守成比创业难。","love":"用心经营。","health":"注意保养。"},{"n":64,"na":"火水未济","py":"wei ji","sym":"䷿","u":2,"d":5,"judg":"未济，亨。小狐汔济。","lines":["濡其尾","曳其轮","未济","贞吉","贞吉","有孚于饮酒"],"txt":"未济卦未完成。","career":"仍需努力。","love":"还在发展。","health":"坚持治疗。"}];


var _coinStep = 0;
var _coinResults = [];
var _coinTimer = null;
var _coinInterval = null;

function startCast() {
  _coinStep = 0;
  _coinResults = [];
  document.getElementById("ichingResult").style.display = "none";
  document.getElementById("yaoResults").style.display = "none";
  document.getElementById("yaoList").innerHTML = "";
  document.getElementById("coinArea").style.display = "block";
  document.getElementById("ichingBtn").disabled = true;
  document.getElementById("ichingBtn").innerHTML = "摇卦中...";
  document.getElementById("coinArea").scrollIntoView({behavior:"smooth"});
  doCoinShake();
}

function doCoinShake() {
  if (_coinStep >= 6) { finishCast(); return; }
  document.getElementById("coinStep").textContent = (_coinStep + 1);
  document.getElementById("coinResultHint").textContent = "正在摇动铜钱...";
  
    // Shake all 3 coins with flip animation
  for (var i = 0; i < 3; i++) {
    document.getElementById("coin" + i).className = "coin yang shk";
  }
  
  var shakeCount = 0;
  _coinInterval = setInterval(function() {
    shakeCount++;
    for (var i = 0; i < 3; i++) {
      var c = document.getElementById("coin" + i);
      var isHead = Math.random() > 0.5;
      c.className = "coin " + (isHead ? "yang" : "yin") + " shk";
    }
    if (shakeCount >= 6) {
      clearInterval(_coinInterval);
      showCoinResult();
    }
  }, 180);
}

function showCoinResult() {
  // Random 3 coins: 0=face(字/阴), 1=back(背/阳)
  var coins = [];
  for (var i = 0; i < 3; i++) {
    coins[i] = Math.random() > 0.5 ? 1 : 0;
    var c = document.getElementById("coin" + i);
    c.className = "coin " + (coins[i] === 1 ? "yang" : "yin") + " ld";
  }
  
  // Calculate yao (line)
  var sum = coins[0] + coins[1] + coins[2];
  var yaoName, yaoSymbol, isOld;
  if (sum === 0) { yaoName = "老阴（变爻）"; yaoSymbol = "─ ─ ×"; isOld = true; }  // 三字
  else if (sum === 1) { yaoName = "少阳（不变）"; yaoSymbol = "─────"; isOld = false; }  // 一字两背
  else if (sum === 2) { yaoName = "少阴（不变）"; yaoSymbol = "─ ─"; isOld = false; }  // 两字一背
  else { yaoName = "老阳（变爻）"; yaoSymbol = "───── ○"; isOld = true; }  // 三背
  
  var yao = {coins:coins, sum:sum, name:yaoName, symbol:yaoSymbol, isOld:isOld};
  _coinResults.push(yao);
  
  var coinDesc = coins.map(function(c){return c===1?"背":"字";}).join(" ");
  document.getElementById("coinResultHint").innerHTML = '<b style="font-size:18px">' + coinDesc + ' → ' + yaoName + '</b>';
  
  _coinStep++;
  
  if (_coinStep >= 6) {
    setTimeout(finishCast, 800);
  } else {
    document.getElementById("coinStep").textContent = (_coinStep + 1);
    setTimeout(doCoinShake, 600);
  }
}

function finishCast() {
  document.getElementById("coinArea").style.display = "none";
  document.getElementById("ichingBtn").disabled = false;
  document.getElementById("ichingBtn").innerHTML = "☯ 再摇一次";
  
  // Display yao results (from bottom to top)
  document.getElementById("yaoResults").style.display = "block";
  var yaoHtml = "";
  for (var i = _coinResults.length - 1; i >= 0; i--) {
    var y = _coinResults[i];
    yaoHtml += "<div style=\"padding:8px 0;border-bottom:1px solid #f5f0e8;display:flex;justify-content:space-between\">";
    yaoHtml += "<span style=\"color:#999;font-size:12px\">" + (i+1) + "爻</span>";
    yaoHtml += "<span style=\"font-size:18px;font-weight:bold\">" + y.symbol + "</span>";
    yaoHtml += "<span>" + y.coins.map(function(c){return c===1?"背":"字";}).join(" ") + "</span>";
    yaoHtml += "<span style=\"color:var(--primary)\">" + y.name + "</span>";
    yaoHtml += "</div>";
  }
  document.getElementById("yaoList").innerHTML = yaoHtml;
  document.getElementById("yaoResults").scrollIntoView({behavior:"smooth"});
  
  // Build hexagram bitmask from results (bottom to top)
  // 0=yin(阴), 1=yang(阳) for the upper/lower trigrams
  var hexBits = _coinResults.map(function(y) { return y.sum >= 2 ? 0 : 1; });
  
  // Find matching hexagram from the 64
  // We match by the full hexagram structure using bit pattern
  // Since our data uses u/d trigram indices, we need to convert
  // Lower trigram = bottom 3 bits (0-2), upper trigram = top 3 bits (3-5)
  var lowerBits = (hexBits[0] ? 1 : 0) + (hexBits[1] ? 2 : 0) + (hexBits[2] ? 4 : 0);
  var upperBits = (hexBits[3] ? 1 : 0) + (hexBits[4] ? 2 : 0) + (hexBits[5] ? 4 : 0);
  
  // Trigram mapping: our index 0-7 maps to bit patterns
  // Qian=0(111), Dui=1(110), Li=2(101), Zhen=3(100), Xun=4(011), Kan=5(010), Gen=6(001), Kun=7(000)
  var bitToIndex = {"7":0,"6":1,"5":2,"4":3,"3":4,"2":5,"1":6,"0":7};
  var lowerTri = bitToIndex[lowerBits.toString()] || 0;
  var upperTri = bitToIndex[upperBits.toString()] || 0;
  
  // Find matching hex
  var matched;
  for (var i = 0; i < HEXAGRAMS.length; i++) {
    if (HEXAGRAMS[i].u === upperTri && HEXAGRAMS[i].d === lowerTri) {
      matched = HEXAGRAMS[i];
      break;
    }
  }
  if (!matched) matched = HEXAGRAMS[11]; // fallback
  
  displayHexagram(matched);
}

function displayHexagram(h) {
  var upSym = BA_GUA_SYMBOL[h.u];
  var downSym = BA_GUA_SYMBOL[h.d];
  var upName = BA_GUA[h.u];
  var downName = BA_GUA[h.d];
  document.getElementById("ichingResult").style.display = "block";
  document.getElementById("hexSymbol").textContent = h.sym;
  document.getElementById("hexName").textContent = h.na + " (" + upSym + downSym + ")";
  document.getElementById("hexPinyin").textContent = upName + "上 " + downName + "下";
  document.getElementById("hexJudgment").textContent = h.judg;
  var lineStr = "";
  for (var i = 0; i < h.lines.length; i++) {
    lineStr += "<div class=\"hex-line\"><b>" + (i+1) + "爻</b> " + h.lines[i] + "</div>";
  }
  document.getElementById("hexLines").innerHTML = lineStr;
  document.getElementById("hexText").textContent = h.txt;
  document.getElementById("hexCareer").textContent = h.career;
  document.getElementById("hexLove").textContent = h.love;
  document.getElementById("hexHealth").textContent = h.health;
  document.getElementById("ichingResult").scrollIntoView({behavior:"smooth"});
  
  // AI deep analysis
  var aiDiv = document.getElementById("ichingAI");
  aiDiv.style.display = "block";
  aiDiv.innerHTML = '<div style="text-align:center;padding:10px;color:#999">🤔 AI 生成深度解析中...</div>';
  
  // Build yao info for AI
  var movingYao = [];
  for (var i = 0; i < _coinResults.length; i++) {
    var y = _coinResults[i];
    if (y.isOld) {
      movingYao.push((i+1) + "爻" + "(" + y.coins.map(function(c){return c===1?"背":"字";}).join("") + ":" + y.name + ")");
    }
  }
  var yaoStr = movingYao.length > 0 ? "变爻：" + movingYao.join("，") : "无变爻（静卦）";
  var questionText = document.getElementById("ichingQuestion") ? document.getElementById("ichingQuestion").value.trim() : "";
  var sysPrompt = "你是一位精通《周易》的命理大师。请根据用户摇到的卦象，结合卦辞爻辞和铜钱结果，给出深度解析。用中文回答，语气专业而亲切，200-300字。先解释卦象含义，再针对用户的具体问题给出建议。";
  var userPrompt = "摇到的卦是：" + h.na + "（第" + h.num + "卦）。卦辞：" + h.judg + "。" + yaoStr + "。用户的问题：" + (questionText || "未提供具体问题，请给出通用指引");
  callDeepSeek(sysPrompt, userPrompt).then(function(txt) {
    aiDiv.innerHTML = '<div class="card"><div class="card-title">🤖 AI 深度解析</div><div style="font-size:14px;color:#333;line-height:1.8;white-space:pre-wrap">' + txt + '</div></div>';
  }).catch(function() {
    aiDiv.innerHTML = "";
  });
}

// Legacy single-shot (not used in new UI, kept for reference)
function castHexagram() { startCast(); }
