/**
 * 显示透明背景的自定义提示
 * @param {string} message - 提示消息
 * @param {string} type - 类型: success/info/warning/error/custom
 * @param {Object} options - 自定义选项
 */
function showTransparentToast(message, type = 'info', options = {}) {
    // 默认配置
    const defaults = {
        duration: 2000,
        position: 'topRight',
        icon: null,
        closeButton: false,
        borderRadius: '8px',
        blur: '10px',
        onClose: null,
        stack: true,          // 新增：是否启用堆叠
        maxStack: 3,          // 新增：最大堆叠数量
        offset: 15            // 新增：每个toast的垂直偏移
    };
    
    const config = { ...defaults, ...options };
    
    // 图标映射
    const iconMap = {
        success: 'fa-circle-check',
        info: 'fa-circle-info',
        warning: 'fa-circle-exclamation',
        error: 'fa-circle-xmark',
        custom: 'fa-circle'
    };
    
    // 图标颜色映射
    const colorMap = {
        success: '#2ecc71',
        info: '#3498db',
        warning: '#f39c12',
        error: '#e74c3c',
        custom: '#9b59b6'
    };
    
    // 位置映射
    const positionMap = {
        topRight: { top: '20px', right: '20px' },
        topLeft: { top: '20px', left: '20px' },
        bottomRight: { bottom: '20px', right: '20px' },
        bottomLeft: { bottom: '20px', left: '20px' }
    };
    
    const position = positionMap[config.position] || positionMap.topRight;
    
    // 生成唯一ID
    const toastId = 'toast-' + Date.now();
    
    // 获取所有现有的toast
    const existingToasts = document.querySelectorAll('.transparent-toast');
    
    // 如果超过最大数量，移除最旧的
    if (existingToasts.length >= config.maxStack) {
        const oldestToast = existingToasts[0];
        if (oldestToast && oldestToast.parentNode) {
            oldestToast.style.transform = 'translateX(100%)';
            oldestToast.style.opacity = '0';
            setTimeout(() => {
                if (oldestToast && oldestToast.parentNode) {
                    oldestToast.remove();
                }
            }, 300);
        }
    }
    
    // 计算新toast的位置（堆叠效果）
    let topOffset = 0;
    if (config.stack && existingToasts.length > 0) {
        // 计算当前所有toast的总高度+间距
        let totalHeight = 0;
        existingToasts.forEach(toast => {
            totalHeight += toast.offsetHeight + config.offset;
        });
        topOffset = totalHeight;
    }
    
    // 创建提示HTML
    const toastHTML = `
        <div id="${toastId}" class="transparent-toast" style="
            position: fixed;
            ${position.top ? `top: calc(${position.top} + ${topOffset}px);` : ''}
            ${position.bottom ? `bottom: calc(${position.bottom} + ${topOffset}px);` : ''}
            ${position.left ? `left: ${position.left};` : ''}
            ${position.right ? `right: ${position.right};` : ''}
            background: rgba(40, 44, 52, 0.85);
            color: #f0f0f0;
            padding: 12px 18px;
            border-radius: ${config.borderRadius};
            display: flex;
            align-items: center;
            z-index: 99999;
            backdrop-filter: blur(${config.blur});
            -webkit-backdrop-filter: blur(${config.blur});
            border: 1px solid rgba(255, 255, 255, 0.1);
            box-shadow: 
                0 4px 20px rgba(0, 0, 0, 0.3),
                0 0 0 1px rgba(255, 255, 255, 0.05) inset;
            max-width: 350px;
            min-width: 200px;
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        ">
            <div style="display: flex; align-items: center; width: 100%;">
                ${config.icon || iconMap[type] ? 
                    `<i class="fa-solid ${config.icon || iconMap[type]}" style="
                        color: ${config.iconColor || colorMap[type]};
                        margin-right: 12px;
                        font-size: 16px;
                    "></i>` 
                    : ''
                }
                <span style="
                    flex: 1;
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 1.4;
                ">${message}</span>
                ${config.closeButton ? 
                    `<button class="toast-close" style="
                        background: none;
                        border: none;
                        color: rgba(255, 255, 255, 0.6);
                        cursor: pointer;
                        padding: 4px;
                        margin-left: 10px;
                        font-size: 14px;
                        transition: color 0.2s;
                    " onclick="closeToast('${toastId}')">
                        <i class="fa-solid fa-times"></i>
                    </button>` 
                    : ''
                }
            </div>
        </div>
    `;
    
    // 添加到页面
    document.body.insertAdjacentHTML('beforeend', toastHTML);
    
    // 获取新创建的toast
    const toastElement = document.getElementById(toastId);
    
    // 动画效果 - 滑入
    setTimeout(() => {
        toastElement.style.transform = 'translateX(0)';
        toastElement.style.opacity = '1';
        
        // 当新toast显示时，更新下方所有toast的位置
        updateToastPositions(toastElement, config.offset);
    }, 10);
    
    // 自动移除
    if (!config.closeButton) {
        setTimeout(() => {
            closeToast(toastId);
        }, config.duration);
    }
    
    // 返回toast元素引用
    return toastElement;
}

// 关闭toast函数
function closeToast(toastId) {
    const toastElement = document.getElementById(toastId);
    if (!toastElement) return;
    
    // 滑出动画
    toastElement.style.transform = 'translateX(100%)';
    toastElement.style.opacity = '0';
    
    // 移除元素
    setTimeout(() => {
        if (toastElement && toastElement.parentNode) {
            toastElement.remove();
            
            // 移除后更新剩余toast的位置
            const remainingToasts = document.querySelectorAll('.transparent-toast');
            updateAllToastPositions(15); // 使用默认偏移量
        }
    }, 300);
}

// 更新单个toast下方所有toast的位置
function updateToastPositions(newToast, offset = 15) {
    const allToasts = document.querySelectorAll('.transparent-toast');
    let cumulativeHeight = newToast.offsetHeight + offset;
    
    // 找到新toast之后的所有toast
    let foundNewToast = false;
    allToasts.forEach(toast => {
        if (toast === newToast) {
            foundNewToast = true;
        } else if (foundNewToast) {
            // 更新下方toast的位置
            const currentTop = parseInt(toast.style.top || '20');
            const newTop = parseInt(newToast.style.top || '20') + cumulativeHeight;
            
            toast.style.top = `${newTop}px`;
            cumulativeHeight += toast.offsetHeight + offset;
        }
    });
}

// 更新所有toast的位置
function updateAllToastPositions(offset = 15) {
    const allToasts = document.querySelectorAll('.transparent-toast');
    let cumulativeHeight = 0;
    
    allToasts.forEach((toast, index) => {
        const basePosition = 20; // 基础位置
        const newTop = basePosition + cumulativeHeight;
        
        toast.style.top = `${newTop}px`;
        toast.style.transition = 'top 0.3s ease';
        
        cumulativeHeight += toast.offsetHeight + offset;
        
        // 过渡结束后移除transition，避免鼠标hover时抖动
        setTimeout(() => {
            toast.style.transition = '';
        }, 300);
    });
}

// 添加动画样式
if (!document.getElementById('toast-animations')) {
    const style = document.createElement('style');
    style.id = 'toast-animations';
    style.textContent = `
        @keyframes toastSlideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        .transparent-toast {
            pointer-events: auto;
        }
        
        .transparent-toast:hover {
            transform: translateX(0) scale(1.02) !important;
            box-shadow: 
                0 6px 25px rgba(0, 0, 0, 0.4),
                0 0 0 1px rgba(255, 255, 255, 0.1) inset !important;
            transition: all 0.2s ease !important;
        }
        
        .toast-close:hover {
            color: rgba(255, 255, 255, 0.9) !important;
            transform: scale(1.1);
        }
        
        /* 移动端优化 */
        @media (max-width: 768px) {
            .transparent-toast {
                max-width: calc(100vw - 40px) !important;
                min-width: unset !important;
                left: 20px !important;
                right: 20px !important;
            }
        }
    `;
    document.head.appendChild(style);
}

// ==================== 快捷方法 ====================

const Toast = {
    // 成功提示
    success: (message, options = {}) => 
        showTransparentToast(message, 'success', { 
            duration: 2000,
            ...options 
        }),
    
    // 信息提示
    info: (message, options = {}) => 
        showTransparentToast(message, 'info', { 
            duration: 2000,
            ...options 
        }),
    
    // 警告提示
    warning: (message, options = {}) => 
        showTransparentToast(message, 'warning', { 
            duration: 2500,
            ...options 
        }),
    
    // 错误提示
    error: (message, options = {}) => 
        showTransparentToast(message, 'error', { 
            duration: 3000,
            ...options 
        }),
    
    // 自定义提示
    custom: (message, options = {}) => 
        showTransparentToast(message, 'custom', options),
    
    // 加载中提示（需要手动关闭）
    loading: (message = '加载中...') => {
        const toast = showTransparentToast(message, 'custom', {
            icon: 'fa-spinner fa-spin',
            iconColor: '#3498db',
            closeButton: true,
            duration: 0,
            stack: false // 加载提示不堆叠
        });
        return toast;
    },
    
    // 手动关闭提示
    close: (toastElement) => {
        if (toastElement && toastElement.id) {
            closeToast(toastElement.id);
        }
    },
    
    // 清空所有提示
    clearAll: () => {
        document.querySelectorAll('.transparent-toast').forEach(toast => {
            toast.style.transform = 'translateX(100%)';
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentNode) toast.remove();
            }, 300);
        });
    }
};

// 全局挂载
window.showTransparentToast = showTransparentToast;
window.Toast = Toast;
window.closeToast = closeToast;

// 加载成功日志
console.log('✅ Toast模块已加载 - 支持堆叠效果');