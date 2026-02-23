import React from "react";
import { createContext, useContext, useState } from "react";

const TabsContext = createContext();

function Tabs({ children, defaultIndex = 0 }) {
    const [activeIndex, setActiveIndex] = useState(defaultIndex);

    return (
        <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
            <div className="tabs"> {children}</div>
        </TabsContext.Provider>
    )
}

function TabList({ children }) {
    return <div className="tab-list">
        {children}
    </div>
}


function Tab({ index, children }) {
    const { activeIndex, setActiveIndex } = useContext(TabsContext);

    //console.log('currnet active index', activeIndex)
    return (
        <button style={{ fontWeight: activeIndex === index ? 'bold' : 'normal' }} onClick={() => setActiveIndex(index)}>
            {children}
        </button>
    )
}


function TabsPanels({ children }) {
    return <div className="tab-panels">
        {children}
    </div>
}

function TabPanel({ index, children }) {
    const { activeIndex } = useContext(TabsContext);

    if (activeIndex !== index) return null;

    return <div>{children}</div>
}

Tabs.List = TabList;
Tabs.Tab = Tab;
Tabs.Panels = TabsPanels;
Tabs.Panel = TabPanel;


export default Tabs;