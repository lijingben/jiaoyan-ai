import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, BrainCircuit, ClipboardCheck, Dumbbell, FolderArchive, LayoutDashboard, Presentation, TreePine } from 'lucide-react';
import './styles/global.css';
import './styles/teacher.css';
import './styles/workbench.css';
import { Sidebar, Topbar } from './components/Shell';
import DashboardPage from './pages/DashboardPage';
import PrepAssistantPage from './pages/PrepAssistantPage';
import ClassroomPage from './pages/ClassroomPage';
import TrainingPage from './pages/TrainingPage';
import KnowledgeTreePage from './pages/KnowledgeTreePage';
import AssetLibraryPage from './pages/AssetLibraryPage';
import QualityReviewPage from './pages/QualityReviewPage';
import ExperienceFlowPage from './pages/ExperienceFlowPage';
import ExportReportPage from './pages/ExportReportPage';

const pages = [
  { id: 'dashboard', label: '首页工作台', icon: LayoutDashboard },
  { id: 'prep', label: 'AI 备课助手', icon: BookOpen },
  { id: 'classroom', label: 'AI 课堂设计助手', icon: Presentation },
  { id: 'training', label: '个性化训练中心', icon: Dumbbell },
  { id: 'quality', label: 'AI生成质量评估', icon: ClipboardCheck },
  { id: 'tree', label: '语文能力知识树', icon: TreePine },
  { id: 'assets', label: '我的教学资产', icon: FolderArchive },
];

function App() {
  const [page, setPage] = useState('dashboard');
  const [role, setRole] = useState('一线教师');
  const [article, setArticle] = useState('白杨树从来就这么直。哪儿需要它，它就在哪儿很快地生根发芽，长出粗壮的枝干。不管遇到风沙还是雨雪，不管遇到干旱还是洪水，它总是那么直，那么坚强，不软弱，也不动摇。\n\n爸爸的微笑消失了，脸色变得严肃起来。他想了一会儿，对儿子和小女儿说：“白杨树从来就这么直。哪儿需要它，它就在哪儿很快地生根发芽，长出粗壮的枝干。”\n\n爸爸只是向孩子们介绍白杨树吗？不是的，他也在表白着自己的心。');
  const [taskType, setTaskType] = useState('新课备课');
  const [optimized, setOptimized] = useState(false);
  const [toast, setToast] = useState('');
  const go = (next) => { setPage(next); window.scrollTo(0, 0); };
  const startGeneration = () => { setToast('备课方案已完成教材分析与教学设计'); setTimeout(()=>setToast(''),2200); };
  const completeGeneration = () => go('prep');
  const applyOptimization = () => { setOptimized(true); setToast('第 2 题优化已应用，并同步至审核记录'); setTimeout(() => setToast(''), 2600); };
  const props = { go, role, setRole, article, setArticle, taskType, setTaskType, startGeneration, completeGeneration, optimized, applyOptimization };
  const content = page === 'dashboard' ? <DashboardPage {...props} /> : page === 'experience' ? <ExperienceFlowPage {...props} /> : page === 'export' ? <ExportReportPage {...props} /> : page === 'prep' ? <PrepAssistantPage {...props} /> : page === 'classroom' ? <ClassroomPage {...props} /> : page === 'training' ? <TrainingPage {...props} /> : page === 'quality' ? <QualityReviewPage {...props} /> : page === 'tree' ? <KnowledgeTreePage {...props} /> : <AssetLibraryPage {...props} />;
  return <div className="app-shell"><Sidebar pages={pages} page={page} go={go}/><main className="main"><Topbar page={page==='experience'?'体验 AI 教学流程':page==='export'?'《白杨》AI教研报告':pages.find(x=>x.id===page)?.label}/>{content}</main>{toast && <div className="toast"><BrainCircuit size={17}/>{toast}</div>}</div>;
}
createRoot(document.getElementById('root')).render(<App/>);
