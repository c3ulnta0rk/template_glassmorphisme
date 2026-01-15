import { getCurrentWindow } from '@tauri-apps/api/window';
import { Minus, X, Maximize2 } from 'lucide-react';
import './TitleBar.css';

export default function TitleBar() {
    const appWindow = getCurrentWindow();

    return (
        <div data-tauri-drag-region className="titlebar">

            <div className="titlebar-actions">
                {/* Placeholder for left-side actions/icon if needed */}
            </div>
            <div className="titlebar-title" data-tauri-drag-region>
            </div>
            <div className="titlebar-controls">
                <button className="titlebar-button minimize" onClick={() => appWindow.minimize()}>
                    <Minus size={10} />
                </button>
                <button className="titlebar-button maximize" onClick={() => appWindow.toggleMaximize()}>
                    <Maximize2 size={10} />
                </button>
                <button className="titlebar-button close" onClick={() => appWindow.close()}>
                    <X size={10} />
                </button>
            </div>
        </div>
    );
}
