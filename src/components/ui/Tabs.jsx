import React, { useState } from 'react';
import '../../styles/tabs.css';

const Tabs = ({
  tabs = [],
  defaultTab = 0,
  onChange,
  variant = 'default', // 'default' | 'pills' | 'underline'
  fullWidth = false,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultTab);

  const handleTabClick = (index) => {
    setActiveIndex(index);
    onChange && onChange(index, tabs[index]);
  };

  return (
    <div
      className={[
        'tabs',
        `tabs--${variant}`,
        fullWidth ? 'tabs--full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Tab Headers */}
      <div className="tabs__header" role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={index}
            role="tab"
            type="button"
            aria-selected={activeIndex === index}
            aria-controls={`tab-panel-${index}`}
            id={`tab-${index}`}
            className={[
              'tabs__tab',
              activeIndex === index ? 'tabs__tab--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => handleTabClick(index)}
          >
            {tab.icon && (
              <span className="tabs__tab-icon">{tab.icon}</span>
            )}
            <span className="tabs__tab-label">{tab.label}</span>
            {tab.count !== undefined && (
              <span className="tabs__tab-count">{tab.count}</span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="tabs__panels">
        {tabs.map((tab, index) => (
          <div
            key={index}
            role="tabpanel"
            id={`tab-panel-${index}`}
            aria-labelledby={`tab-${index}`}
            className={[
              'tabs__panel',
              activeIndex === index ? 'tabs__panel--active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            hidden={activeIndex !== index}
          >
            {activeIndex === index && tab.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tabs;