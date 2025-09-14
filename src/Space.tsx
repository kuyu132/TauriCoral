import React, {useState} from "react";
import './Space.css'
import {Format, scan} from "@tauri-apps/plugin-barcode-scanner"

function Space() {

    const [scanResult, setScanResult] = useState<string>('');
    const [isScanning, setIsScanning] = useState(false);
    const [scanHistory, setScanHistory] = useState<string[]>([]);

    const handleScan = async () => {
        try {
            setIsScanning(true);
            setScanResult('');

            const result = await scan({
                windowed: false,
            });

            if (result.content) {
                setScanResult(result.content);
                alert("扫描结果" + result.content)
                setScanHistory(prev => [result.content, ...prev.slice(0, 9)]);
            } else {
                alert("扫描结果为空");
            }
        } catch (error) {
            console.log('扫描失败：', error);
            alert('扫描失败，请重试');
        } finally {
            setIsScanning(false);
        }
    };

    return (
        <div className='space-content'>
            <div>
                <div>
                    <div className='header-actions'>
                        <button className={`scan-button ${isScanning ? 'scanning' : ''}`} onClick={handleScan}>
                            <div>{isScanning ? '⏳' : '📷'}</div>
                            <span>{isScanning ? '扫描中...' : '开始扫描'}</span>
                        </button>
                    </div>
                </div>
                <div>
                    <div>📁</div>
                    <h3>我的文档</h3>
                    <p>管理你的文档和文件xxx</p>
                </div>
                <div>
                    <div>📊</div>
                    <h3>数据统计</h3>
                    <p>查看使用情况和统计</p>
                </div>
            </div>
        </div>
    );
}

export default Space;
