export const lessonContext = {
  lessonName: '白杨', grade: '六年级', semester: '下册', textbook: '人教版小学语文', unit: '第二单元',
  textType: '托物言志散文', coreAbilities: ['阅读理解', '人物品质分析', '借物喻人', '写作迁移'],
  curriculum: '2022版义务教育语文课程标准',
  textEvidence: '《白杨》中描写白杨特点以及爸爸介绍白杨意义的相关段落',
};
export const taskTypes = ['新课备课', '阅读训练设计', '单元复习', '试卷命制', '教研资料整理'];
export const reportEvidence = [['课程标准', lessonContext.curriculum], ['教材依据', `${lessonContext.textbook}${lessonContext.grade}${lessonContext.semester}${lessonContext.unit}`], ['文本依据', lessonContext.textEvidence]];
export const questions = [
  { type:'基础理解', q:'文中“白杨树从来就这么直”反复出现，有什么作用？', answer:'反复强调白杨树坚强不屈的特点，并为理解父亲借白杨表达的精神品质作铺垫。', standard:'答出“强调特点”2分，“深化主题或铺垫”2分。', ability:'写法赏析', basis:'第1、2自然段反复句', standardLink:'梳理文章脉络，体会表达效果', stars:'★★' },
  { type:'阅读理解', q:'爸爸的脸色为什么由“微笑”变得“严肃”？请结合上下文说明。', answer:'白杨树让父亲想到边疆建设者扎根奉献的处境，他由景及人，情感变得庄重。', standard:'指出情感变化原因2分；结合白杨特点或人物精神2分。', ability:'人物分析', basis:'父亲神态与语言描写', standardLink:'联系上下文理解人物情感', stars:'★★★' },
  { type:'开放表达', q:'生活中哪些人也像白杨树？请结合一个具体事例谈谈你的理解。', answer:'示例：边防战士常年驻守边疆，保卫祖国，他们像白杨一样坚守岗位、默默奉献。', standard:'事例具体2分；能建立白杨品质与人物精神的联系2分。', ability:'主旨理解', basis:'托物言志主题', standardLink:'形成积极的价值判断与表达', stars:'★★★' },
];
export const assets = [
  { title:`《${lessonContext.lessonName}》备课方案`, tags:[lessonContext.grade,'托物言志','人物品质'], items:['教材分析','教学目标','课堂活动','教学反思'], updated:'今天 10:32', used:'4 次', state:'已保存' },
  { title:`《${lessonContext.lessonName}》阅读训练包`, tags:[lessonContext.grade,'阅读理解','人物分析'], items:['训练题','评分标准','错因分析'], updated:'昨天 16:10', used:'8 次', state:'已保存' },
  { title:`《${lessonContext.lessonName}》精神思维导图`, tags:[lessonContext.grade,'课堂活动','文本证据'], items:['活动流程','教师指导语','思维导图'], updated:'2026-07-18', used:'12 次', state:'已收藏' },
];
