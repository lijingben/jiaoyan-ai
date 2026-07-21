import React,{useState}from'react';import{BookOpen,ChevronRight,FileQuestion,Network,Target}from'lucide-react';import{Card,PageHeader}from'../components/UI';
const graphData={
 '信息提取':{definition:'从文本中提取人物、事件、环境等关键信息。',question:'《白杨》中爸爸介绍白杨树有哪些特点？',analysis:'文本信息：高大挺秀、生命力强、坚强不屈。',score:'是否找到对应的文本依据，并概括出主要特点。',training:'找出文章中的关键信息',lessons:'《白杨》 · 《草原》 · 《少年闰土》'},
 '内容概括':{definition:'整合文本信息，形成完整表达。',question:'文章围绕白杨写了哪几件事情？',analysis:'先定位各段要点，再按“人物—事件—结果”组织表达。',score:'是否包含人物、事件、结果，信息完整且表达有序。',training:'完成段落概括',lessons:'《白杨》 · 《狼牙山五壮士》'},
 '人物分析':{definition:'结合文本证据分析人物品质。',question:'爸爸为什么介绍白杨树？',analysis:'表层：介绍植物特点；深层：借白杨表达建设者精神。',score:'答出文本依据与象征意义，能关联建设者品质。',training:'人物品质分析',lessons:'《白杨》 · 《少年闰土》 · 《我的伯父鲁迅先生》'},
 '写法赏析':{definition:'理解作者的表达方式及其效果。',question:'反复写白杨“这么直”有什么表达效果？',analysis:'象征手法与借物喻人：强化白杨品质，深化对建设者的赞美。',score:'指出写法，并结合文本说明强调的内容与情感。',training:'分析表达效果',lessons:'《白杨》 · 《匆匆》'},
 '主旨理解':{definition:'理解文章表达的思想感情。',question:'白杨象征什么？',analysis:'白杨象征扎根边疆、坚强不屈、无私奉献的建设者。',score:'结合文本证据回答白杨象征的品质和作者情感。',training:'结合文本证据回答',lessons:'《白杨》 · 《为人民服务》'}
};
const writingData={
 '审题':{definition:'识别题目中的对象、范围、重点和表达要求。',question:'“我的老师”这道题要写清哪些内容？',analysis:'圈出人物对象，确定一件具体事例和“敬爱”的情感方向。',score:'对象明确、要求完整、不偏题。',training:'题目关键词圈画练习',lessons:'《白杨》：学习用品质表达人物'},
 '选材':{definition:'从真实经历中选择能表达中心的典型材料。',question:'写“难忘的一件事”，哪些材料更有表现力？',analysis:'优先选择有细节、有变化、能表达真情实感的事件。',score:'材料真实、具体，并服务于中心。',training:'素材筛选卡练习',lessons:'《白杨》：借物表达品质'},
 '结构':{definition:'围绕中心安排开头、主体和结尾，使文章有清晰层次。',question:'怎样把一次活动写得有条理？',analysis:'按活动前、活动中、活动后组织，并突出最能表现主题的片段。',score:'层次清晰，详略得当，首尾呼应。',training:'三段式结构搭建',lessons:'《白杨》：观察段落间的表达推进'},
 '细节描写':{definition:'用语言、动作、心理等具体描写让人物和场景更真实。',question:'怎样写出老师批改作业时的认真？',analysis:'从动作、神态和细节物品中选择两处可观察的描写。',score:'细节具体，能服务人物品质和情感。',training:'动作—心理补写',lessons:'《白杨》：抓住关键语句体会品质'},
 '情感表达':{definition:'通过具体事例和细节自然表达真实情感。',question:'怎样表达对父母的感谢而不空泛？',analysis:'少用直接抒情，多用一件事和一个细节承载情感。',score:'情感真实，有具体内容支撑。',training:'细节承载情感训练',lessons:'《白杨》：景物中寄寓情感'}
};
const basicData={
 '字词积累':{definition:'积累、理解并准确运用课文中的重点字词。',question:'“高大挺秀”在文中怎样形容白杨？',analysis:'联系前后句理解词语，再用自己的话解释。',score:'词义准确，能联系语境。',training:'语境选词与造句',lessons:'《白杨》重点词语积累'},
 '病句修改':{definition:'发现句子成分、语序和搭配中的问题并修改。',question:'“通过学习白杨，使我懂得了奉献精神。”如何修改？',analysis:'主语残缺，删除“通过”或“使”。',score:'能定位错误类型并正确修改。',training:'病句诊断卡',lessons:'句式表达基础'},
 '修辞赏析':{definition:'识别常见修辞，理解其表达效果。',question:'“白杨树像卫士一样挺立”有什么表达效果？',analysis:'比喻使白杨形象更鲜明，突出坚强挺立的品质。',score:'指出修辞并联系内容说明效果。',training:'修辞—效果连线',lessons:'《白杨》表达方式'},
 '句式训练':{definition:'理解并运用不同句式表达更准确、更有力量的语言。',question:'把“白杨树很坚强”改写成更有表现力的句子。',analysis:'可用反问、排比或强调句式，突出白杨坚强不屈的特点。',score:'句式正确，表达效果与语境匹配。',training:'句式改写训练',lessons:'《白杨》关键语句赏析'}
};
const branches=[['阅读能力',Object.keys(graphData)],['写作能力',['审题','选材','结构','细节描写','情感表达']],['语文基础能力',['字词积累','病句修改','修辞赏析','句式训练']]];
const fallback={definition:'该能力模块正在完善中。',question:'暂无典型案例。',analysis:'椒研 AI 会在后续版本补充对应的教学分析。',score:'暂无评分标准。',training:'敬请期待',lessons:'暂无关联课文'};
export default function KnowledgeTreePage(){const[selected,setSelected]=useState('人物分析');const d=graphData[selected]||writingData[selected]||basicData[selected]||fallback;return <div className="page"><PageHeader eyebrow="CHINESE KNOWLEDGE GRAPH" title="语文能力知识图谱" desc="把课文、能力、典型题型和训练任务连接成可使用的教学知识网络。"/><Card className="graph-card"><div className="graph-title"><div><span>当前文本能力关联</span><h2>《白杨》知识图谱</h2></div><small>节点连接基于教材文本与阅读能力要求</small></div><div className="graph-chain"><div>《白杨》</div><i/><div>语文能力</div><i/><div className="selected-node">{selected}</div><i/><div>典型题型</div><i/><div>训练任务</div></div></Card><div className="tree-layout"><Card className="tree"><div className="tree-root"><Network size={18}/>小学语文能力地图</div>{branches.map(([name,nodes])=><div className="branch" key={name}><b>{name}</b>{nodes.map(x=><button className={selected===x?'selected':''} onClick={()=>setSelected(x)} key={x}><i/>{x}<ChevronRight size={14}/></button>)}</div>)}</Card><Card className="node-detail rich"><span>能力节点</span><h2>{selected}</h2><Detail icon={<BookOpen size={15}/>} title="能力定义" text={d.definition}/><Detail icon={<FileQuestion size={15}/>} title="案例 / 典型题型" text={d.question}/><Detail icon={<Target size={15}/>} title="AI 分析" text={d.analysis}/><Detail title="评分标准" text={d.score}/><Detail title="训练任务" text={d.training}/><Detail title="关联课文" text={d.lessons}/><button className="primary">设计 {d.training} <ChevronRight size={15}/></button></Card></div></div>}
function Detail({icon,title,text}){return <div className="detail-block"><b>{icon}{title}</b><p>{text}</p></div>}
