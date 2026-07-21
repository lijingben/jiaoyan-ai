import React,{useState}from'react';import{Check,Lightbulb,Save,Sparkles}from'lucide-react';import{Card,Evidence,PageHeader}from'../components/UI';
const types=['小组竞赛','情境任务','角色扮演','思维导图挑战','快速抢答','课堂游戏'];
const activities={
 '小组竞赛':['白杨成长挑战赛','理解人物品质与象征意义','4人小组竞赛','学生分组寻找文本证据，完成任务卡，最终总结白杨精神。','“请让每一个观点，都能在课文里找到依据。”'],
 '课堂游戏':['白杨身份卡','理解人物品质与象征意义','4人小组合作','1. 学生领取人物卡；2. 根据文本寻找证据；3. 小组讨论；4. 分享观点。','“如果你是文中的爸爸，你为什么选择介绍白杨树？”'],
 '情境任务':['边疆来信','联系文本理解建设者精神','小组情境创作','假设自己是边疆建设者，写一封给孩子的短信，说明白杨对自己的意义。','“写作时请从白杨的一个特点出发，联系建设者的生活。”'],
 '角色扮演':['爸爸的心声','体会人物情感与深层表达','角色对话','学生分别扮演爸爸和孩子，围绕“白杨”展开问答。','“注意：爸爸没有直接说出的心里话是什么？”'],
 '思维导图挑战':['白杨精神图谱','梳理文本到主题的逻辑','个人建构','完成“白杨特点—白杨精神—建设者品质”思维导图。','“从一棵树到一群人，作者想表达什么？”'],
 '快速抢答':['白杨知识快问快答','巩固文本信息与表达方法','同桌竞答','围绕白杨特点、爸爸语言和象征意义完成快速问答。','“抢答前先回到课文，答案必须有文本依据。”']
};
export default function ClassroomPage(){const[type,setType]=useState('课堂游戏');const[saved,setSaved]=useState(false);const a=activities[type];return <div className="page"><PageHeader eyebrow="AI CLASSROOM DESIGN CENTER" title="AI 课堂活动设计中心" desc="选择适合课堂目标的活动形式，椒研 AI 帮助教师把教学目标转化为学生任务。" action={<button className="primary" onClick={()=>setSaved(true)}>{saved?<><Check size={16}/>已保存至教学资产</>:<><Save size={16}/>保存为教学资产</>}</button>}/><Card className="activity-picker"><div><b>当前课文</b><span>《白杨》 · 六年级</span></div><div><b>选择活动类型</b><section>{types.map(x=><button className={type===x?'active':''} onClick={()=>{setType(x);setSaved(false)}} key={x}>{x}</button>)}</section></div></Card><Card className="generated-activity"><div className="activity-label"><Sparkles size={15}/> 已根据教学目标设计</div><div className="activity-content"><div><span>课堂活动</span><h2>{a[0]}</h2></div><Info title="活动目标" text={a[1]}/><Info title="组织形式" text={a[2]}/><Info title="学生任务" text={a[3]}/><div className="teacher-guide"><Lightbulb size={15}/><div><b>教师指导语</b><p>{a[4]}</p></div></div></div></Card><Evidence/></div>}
function Info({title,text}){return <div className="activity-info"><b>{title}</b><p>{text}</p></div>}
