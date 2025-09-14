import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import './Home.css'
import Space from "./Space.tsx";

type TabType = 'space' | 'smart' | 'mine';

function Home() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<TabType>('space');

    const handleLogout = () => {
        if (confirm('确定退出登录吗?')) {
            navigate('/login');
        }
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'space':
                return <Space/>
            case 'smart':
                return <div className='tab-content'>
                    <h2>智能</h2>
                    <div>
                        <div>
                            <div>🤖</div>
                            <h3>AI 助手</h3>
                            <p>智能问答和帮助</p>
                        </div>
                        <div>
                            <div>🔍</div>
                            <h3>智能推荐</h3>
                            <p>基于你的使用习惯推荐</p>
                        </div>
                    </div>
                </div>
            case 'mine':
                return <div className='tab-content'>
                    <h2>我的</h2>
                    <div>
                        <div>
                            <div>👤</div>
                            <h3>admin</h3>
                            <p>admin@example.com</p>
                        </div>
                        <div>
                            <div>⚙️</div>
                            <h3>设置</h3>
                            <p>帮助与支持</p>
                        </div>
                    </div>
                </div>
            default:
                return null;
        }
    };

    return (
        <div className='home-container'>
            <div className='home-header'/>
            <div>
                {renderTabContent()}
            </div>
            <div className="bottom-tabs">
                <div className={`tab-item ${activeTab === 'space' ? 'active' : ''}`}
                     onClick={() => setActiveTab('space')}>
                    <div className="tab-icon">🏠</div>
                    <span className="tab-label">空间</span>
                </div>
                <div className={`tab-item ${activeTab === 'smart' ? 'active' : ''}`}
                     onClick={() => setActiveTab('smart')}>
                    <div className="tab-icon">🤖</div>
                    <span className="tab-label">智能</span>
                </div>
                <div className={`tab-item ${activeTab === 'mine' ? 'active' : ''}`}
                     onClick={() => setActiveTab('mine')}>
                    <div className="tab-icon">👤</div>
                    <span className="tab-label">我的</span>
                </div>
            </div>
        </div>
    );
}

export default Home;
