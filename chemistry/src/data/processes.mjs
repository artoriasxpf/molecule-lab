// Original teaching summaries; stage order is conceptual, not an engineering flowsheet.
const S=(id,title,kind,input,output,principle,equation='',reactionId='')=>({id,title,kind,input,output,principle,equation,reactionId});
const E=(from,to,label,type='main')=>({from,to,label,type});
const P=(id,name,category,keywords,summary,stages,edges,question,source)=>({id,name,category,keywords,summary,stages,edges,question,source});
const catalysis={title:'Chemistry LibreTexts · 工业催化示例',url:'https://chem.libretexts.org/Bookshelves/Inorganic_Chemistry/Supplemental_Modules_and_Websites_%28Inorganic_Chemistry%29/Catalysis/Examples/Examples_of_Catalysis/2._Examples_of_Catalysis_in_the_Inorganic_Chemical_Industry'};
const metals={title:'OpenStax · 代表性金属的制备',url:'https://openstax.org/books/chemistry-2e/pages/18-2-occurrence-and-preparation-of-the-representative-metals'};
export const processes=[
P('bromine','海水提溴','海洋资源',['溴','Br2','Br-','卤素','海水'],'从含溴离子的水体认识氧化还原、相间分离与资源回收。此为历史海水提溴路线的概念教学，不是装置操作流程。',[
 S('raw','含溴资源','tank','含溴离子的盐水','含溴原料','海水及部分盐卤中含有溴离子；资源回收需要从混合体系中分离目标物种。'),
 S('oxidation','氧化转化','reactor','含溴离子的原料','含单质溴的混合体系','溴元素从 −1 价转为 0 价，是失电子的氧化过程。用半反应表达价态变化。','2Br⁻ → Br₂ + 2e⁻'),
 S('separation','相间分离','column','含溴混合体系','富溴中间物流','物质的挥发性及相间分配差异可用于类别分离。这里将具体回收环节合并成概念模块。'),
 S('refine','产品分离','separator','富溴中间物流','溴产品与剩余物流','工业分离与精制需要控制物种的纯度，并对含卤余物流进行专业处理。'),
 S('product','产品与回收','tank','分离所得溴','溴产品','深红棕色单质溴具有危险性。模型只呈现资源去向，不提供工业操作参数。')
],[E('raw','oxidation','含溴原料'),E('oxidation','separation','含溴体系'),E('separation','refine','富溴物流'),E('refine','product','目标产品')],'为何要同时考虑氧化还原和分离，而不能只看一个反应方程式？',{title:'npj Clean Water · 海水浓缩液资源回收综述',url:'https://www.nature.com/articles/s41545-022-00153-6'}),
P('magnesium','海水提镁','海洋资源',['镁','Mg','MgCl2','海水'],'以海水资源为起点，认识沉淀分离、化合物转化和电解冶金。',[
 S('raw','含镁原料','tank','含 Mg²⁺ 的水体','含镁原料','海水中的镁以离子形式存在，不是金属镁。'),
 S('precip','选择性沉淀','clarifier','含 Mg²⁺ 的体系','含镁沉淀','难溶氢氧化物的生成体现离子反应；沉淀与母液可以分离。','Mg²⁺ + 2OH⁻ → Mg(OH)₂'),
 S('salt','含镁盐转化','reactor','含镁沉淀','镁盐体系','通过化合物转化获得适于后续工业处理的含镁原料；水溶液体系与熔融盐体系不同。'),
 S('cell','电解冶金','smelter','适用的含镁原料','金属镁及其他物流','镁离子接受电子形成金属镁，体现还原反应。','Mg²⁺ + 2e⁻ → Mg'),
 S('product','金属产品','solid','金属镁','镁产品','金属产品与其他物流应分开管理；这不是生产现场的控制界面。')
],[E('raw','precip','含镁水体'),E('precip','salt','含镁固相','solid'),E('salt','cell','含镁原料'),E('cell','product','金属镁','solid')],'为什么电解水溶液和熔融盐不能简单等同？',metals),
P('ammonia','工业合成氨','基本化工',['氨','NH3','Haber','合成氨'],'Haber–Bosch 合成氨的概念流程，重点认识催化、可逆反应、分离和循环。',[
 S('feed','原料汇集','tank','含氮、含氢原料','合成原料','氮和氢是合成氨的元素来源。气体的纯化等环节在本教学图中概括。'),
 S('reaction','合成反应','reactor','氮、氢','含氨平衡混合物','合成氨为放热可逆反应，催化剂改变达到平衡的速率，不改变平衡常数。','N₂ + 3H₂ ⇌ 2NH₃','ammonia'),
 S('cool','产物分离','separator','含氨混合物','氨产品及未反应气体','利用物性差异将产品与未反应气体分开，分离不等于化学反应。'),
 S('product','产品汇集','tank','氨产品','氨产品','本模块仅说明产品去向，不提供储运和操作条件。'),
 S('recycle','循环物流','compressor','未反应气体','返回合成系统的物流','循环利用未反应物可提高原料总体利用率；单程转化与总体利用率不同。')
],[E('feed','reaction','合成原料'),E('reaction','cool','平衡混合物'),E('cool','product','氨产品'),E('cool','recycle','未反应气体','branch'),E('recycle','reaction','循环气','recycle')],'为什么催化剂不能直接提高平衡转化率？',catalysis),
P('sulfuric','工业制硫酸','基本化工',['硫酸','H2SO4','SO2','SO3','接触法'],'接触法的概念教学，认识硫氧化态变化、催化与吸收。',[
 S('source','含硫原料','solid','含硫资源','含硫原料','硫资源可来自不同工业来源；本图不限定原料路线。'),
 S('sulfur','氧化阶段','furnace','含硫原料','含 SO₂ 的体系','硫的氧化态变化可用氧化还原解释；本图不提供危险气体制备操作。'),
 S('conversion','催化转化','reactor','含 SO₂ 的气体','含 SO₃ 的体系','催化转化涉及可逆氧化反应，催化剂不改变平衡常数。','2SO₂ + O₂ ⇌ 2SO₃','sulfur-trioxide'),
 S('absorption','吸收与产品化','column','含 SO₃ 的体系','硫酸体系','吸收与反应处理属于专业工业环节；不能将教材总式当作实际吸收设备操作。'),
 S('product','产品汇集','tank','硫酸体系','硫酸产品','硫酸具有腐蚀性，工业储运需专门管理。')
],[E('source','sulfur','含硫原料','solid'),E('sulfur','conversion','含硫氧化物'),E('conversion','absorption','转化物流'),E('absorption','product','产品体系')],'硫的不同氧化态怎样联系到工业转化过程？',catalysis),
P('nitric','工业制硝酸','基本化工',['硝酸','HNO3','Ostwald','氮氧化物'],'奥斯特瓦尔德法概念流程，认识氮元素价态变化和反应、分离的组合。',[
 S('feed','含氮原料','tank','含氮原料','反应原料','本主题以氨为概念起点，研究氮的价态变化。'),
 S('oxidation','催化转化','reactor','含氮原料','含氮氧化物的体系','氮由低氧化态向高氧化态变化；催化剂影响反应路径与速率。'),
 S('transition','氧化物转化','reactor','含氮氧化物','待吸收的物流','不同氮氧化物之间存在转化；模型仅展示物种类别。'),
 S('absorption','吸收与产品化','column','含氮氧化物体系','硝酸体系','吸收和化学转化协同完成产品化，实际工况不包含在模型内。'),
 S('product','产品与尾物流管理','tank','分离后的产品体系','硝酸产品','含氮余物流需专业治理；本图不作为生产指南。')
],[E('feed','oxidation','含氮原料'),E('oxidation','transition','含氮氧化物'),E('transition','absorption','转化物流'),E('absorption','product','产品体系')],'工业催化和吸收分别体现哪些化学知识？',catalysis),
P('chloralkali','氯碱工业','基本化工',['NaCl','NaOH','Cl2','盐水','氯碱','电解'],'电解工业的概念图，突出氧化还原、电荷转移与多产品分离。',[
 S('feed','盐水资源','tank','含盐水体','含盐电解体系','工业原料经过专门处理，图中只展示主要元素来源。'),
 S('cell','电化学转化','membrane','含盐电解体系','阴极与阳极的不同产物','电极上分别发生还原和氧化；离子迁移与外电路电子传递不同。'),
 S('alkali','碱产品','tank','阴极产品体系','氢氧化钠产品','碱是重要的基础化工产品，产品路径与气体产物路径独立。'),
 S('gasA','阳极产物','tank','阳极产物体系','含氯产品路径','含氯产品具有危险性，图中仅展示去向。'),
 S('gasB','阴极气体','tank','阴极气体体系','含氢产品路径','氢气产品与阳极产物需要严格隔离；概念图不提供制取条件。')
],[E('feed','cell','原料'),E('cell','alkali','碱产品','branch'),E('cell','gasA','阳极产物','branch'),E('cell','gasB','阴极气体','branch')],'为什么电解装置的两极产物必须分别管理？',{title:'Chemistry LibreTexts · 工业电解',url:'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Supplemental_Modules_%28Analytical_Chemistry%29/Electrochemistry/Exemplars/Case_Study%253A_Industrial_Electrolysis'}),
P('iron','高炉炼铁','金属冶金',['Fe','Fe2O3','铁','高炉','冶金'],'以高炉为核心，认识还原冶金、造渣和固液分离。',[
 S('ore','含铁矿石','solid','含铁矿石','含铁原料','铁矿石中铁主要以化合物形式存在；炼铁的目标之一是将铁氧化物还原。'),
 S('furnace','高炉还原','furnace','含铁原料及其他炉料','含铁金属相和炉渣','铁元素得到电子发生还原。简化总反应不是高炉内所有反应的完整集合。','Fe₂O₃ + 3CO → 2Fe + 3CO₂','iron-reduction'),
 S('metal','铁水路径','solid','高炉金属相','生铁产品','高炉所得通常为含碳生铁，并非纯铁。'),
 S('slag','炉渣路径','solid','炉渣相','炉渣','杂质与熔剂形成炉渣，与金属相分开。'),
 S('gas','炉气回收','separator','高炉气体物流','可利用气体与处理物流','能量与副产气利用也是冶金生产中的重要主题。')
],[E('ore','furnace','含铁原料','solid'),E('furnace','metal','金属相','solid'),E('furnace','slag','炉渣相','branch'),E('furnace','gas','气体物流','branch')],'高炉产物为什么是生铁而不是直接得到纯铁？',{title:'IIT Kanpur SATHEE · 金属冶炼',url:'https://satheejee.iitk.ac.in/important-formula/chemistry/metallurgy/'}),
P('aluminum','工业炼铝','金属冶金',['Al','Al2O3','铝','拜耳法','Hall-Héroult'],'认识铝土矿提纯的物料分离与电解冶金之间的区别。',[
 S('ore','铝土矿资源','solid','含铝矿石','含铝原料','铝主要存在于含铝矿物中，需要先获得适合冶金的原料。'),
 S('refine','氧化铝提取','clarifier','含铝矿石','含铝中间物与剩余固体','拜耳法利用化合物化学性质差异分离含铝组分，具体操作条件省略。'),
 S('alumina','氧化铝原料','solid','含铝中间物','氧化铝','氧化铝为电解冶铝的主要含铝原料，而非金属铝。'),
 S('cell','熔盐电解','smelter','氧化铝原料','金属铝及阳极相关产物','铝离子得到电子成为金属；熔盐电解与水溶液电解不同。','Al³⁺ + 3e⁻ → Al'),
 S('metal','铝产品','solid','金属铝','铝产品','电解冶铝需要能量，产品分离与电解反应是不同概念。')
],[E('ore','refine','含铝矿石','solid'),E('refine','alumina','氧化铝原料','solid'),E('alumina','cell','含铝原料','solid'),E('cell','metal','金属铝','solid')],'为何不能套用铁矿石的简单还原路线来解释工业炼铝？',metals),
P('petroleum','石油分馏与裂化','有机化工',['石油','分馏','裂化','烃','原油','汽油'],'把混合物的物理分离与烃类分子的化学转化区分开。',[
 S('oil','原油资源','tank','原油混合物','混合烃原料','石油由多种化合物组成，没有单一化学式。'),
 S('distill','分馏塔','fractionator','混合烃','不同沸程馏分','不同沸程的组分在分馏系统中分开；这是物理分离，不生成新物质。'),
 S('light','轻质馏分','tank','轻质馏分','轻质组分产品','产品组分的分离与后续加工不是同一过程。'),
 S('crack','裂化转化','reactor','较重馏分','更小的烃分子混合物','较大烃分子发生化学转化，实际产品不是单一固定比例。','C₁₆H₃₄ → C₈H₁₈ + C₈H₁₆（示意）'),
 S('product','转化产品分离','separator','转化混合物','分离后的产品物流','转化后的混合物仍需分离；图中省略复杂炼厂分支。')
],[E('oil','distill','混合烃'),E('distill','light','轻质馏分','branch'),E('distill','crack','较重馏分'),E('crack','product','转化物流')],'为什么分馏是物理变化，而裂化是化学变化？',{title:'美国 EIA · 炼油过程',url:'https://www.eia.gov/energyexplained/oil-and-petroleum-products/refining-crude-oil-the-refining-process.php'}),
P('methanol','CO₂ 加氢合成甲醇','有机化工',['CO2','CH3OH','甲醇','碳利用','二氧化碳'],'可持续化工拓展：理解碳源转化、可逆反应、分离与循环。',[
 S('source','原料汇集','tank','CO₂、H₂ 等来源','合成原料','二氧化碳是碳源，氢是还原组分；全生命周期排放还取决于能源和原料来源。'),
 S('reaction','甲醇合成','reactor','含碳氢原料','含甲醇的混合体系','简化总式用于理解原子守恒；真实工业系统还包含其他反应。','CO₂ + 3H₂ ⇌ CH₃OH + H₂O'),
 S('separation','产品分离','separator','反应混合物','粗产品与未反应气体','产品分离与反应系统相互关联。这里不模拟热力学或具体运行条件。'),
 S('product','产品精制概念','column','粗产品体系','甲醇产品','产品纯度依赖分离过程；没有提供可操作的具体工况。'),
 S('recycle','循环物流','compressor','未反应气体','循环物流','未反应气体可在概念流程中循环，以说明原料利用和循环结构。')
],[E('source','reaction','合成原料'),E('reaction','separation','反应混合物'),E('separation','product','粗产品'),E('separation','recycle','未反应气体','branch'),E('recycle','reaction','循环气','recycle')],'为什么 CO₂ 被用作原料，并不自动意味着整个流程零排放？',{title:'IRENA · Renewable Methanol',url:'https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2021/Jan/IRENA_Innovation_Renewable_Methanol_2021.pdf?rev=ca7ec52e824041e8b20407ab2e6c7341'})
];
export const processKinds={tank:'储罐',reactor:'反应塔',column:'分离／吸收塔',separator:'分离器',clarifier:'沉降分离装置',furnace:'炉体',smelter:'熔盐电解槽',membrane:'电化学槽',solid:'固体物料单元',fractionator:'分馏塔',compressor:'循环压缩设备'};
export function findProcesses(query=''){const q=query.trim().toLowerCase().replace(/[₂₃₄⁻]/g,c=>({'₂':'2','₃':'3','₄':'4','⁻':'-'})[c]).replace(/\s/g,'');return processes.filter(p=>[p.name,p.category,...p.keywords].some(v=>v.toLowerCase().replace(/\s/g,'').includes(q)));}
