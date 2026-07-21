import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { lessonContext } from '../data/mockResearchData';
export const PageHeader = ({ eyebrow, title, desc, action }) => <div className="page-header"><div>{eyebrow&&<div className="eyebrow"><Sparkles size={13}/>{eyebrow}</div>}<h1>{title}</h1>{desc&&<p>{desc}</p>}</div>{action}</div>;
export const Evidence = () => <div className="evidence"><b><CheckCircle2 size={14}/> AI 生成依据</b><span>课程标准：{lessonContext.curriculum}</span><span>教材依据：{lessonContext.textbook}{lessonContext.grade}{lessonContext.semester}{lessonContext.unit}</span><span>文本依据：{lessonContext.textEvidence}</span></div>;
export const Card = ({children, className='', ...props}) => <section className={'card '+className} {...props}>{children}</section>;
