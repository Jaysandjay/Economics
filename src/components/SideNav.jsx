import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import data from "../cardData";

export default function SideNav() {
  const location = useLocation();
  const currentPath = location.pathname;

  // Find which module the current path belongs to
  const currentModuleIndex = data.findIndex(m =>
    Object.values(m.links).includes(currentPath)
  );

  // Each module open/closed — open the active one by default
  const [openModules, setOpenModules] = useState(() => {
    const initial = {};
    data.forEach((_, i) => { initial[i] = i === currentModuleIndex; });
    return initial;
  });

  const [collapsed, setCollapsed] = useState(false);

  // When route changes, ensure the active module is open
  useEffect(() => {
    if (currentModuleIndex !== -1) {
      setOpenModules(prev => ({ ...prev, [currentModuleIndex]: true }));
    }
  }, [currentPath, currentModuleIndex]);

  const toggleModule = (i) => {
    setOpenModules(prev => ({ ...prev, [i]: !prev[i] }));
  };

  return (
    <aside className={`sidenav${collapsed ? " sidenav--collapsed" : ""}`}>
      <button
        className="sidenav__toggle"
        onClick={() => setCollapsed(!collapsed)}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {collapsed
            ? <polyline points="9 18 15 12 9 6" />
            : <polyline points="15 18 9 12 15 6" />}
        </svg>
      </button>

      {!collapsed && (
        <nav className="sidenav__nav">
          <Link to="/" className="sidenav__home">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            All Modules
          </Link>

          <div className="sidenav__divider" />

          {data.map((module, moduleIdx) => {
            const lessons = Object.entries(module.links);
            const isActiveModule = moduleIdx === currentModuleIndex;
            const isOpen = openModules[moduleIdx];
            const moduleNum = moduleIdx + 1;
            const moduleShortTitle = module.title.replace(/^Module \d+: /, "");

            return (
              <div key={moduleIdx} className={`sidenav__module${isActiveModule ? " sidenav__module--active" : ""}`}>
                <button
                  className="sidenav__module-btn"
                  onClick={() => toggleModule(moduleIdx)}
                  aria-expanded={isOpen}
                >
                  <span className="sidenav__module-num">{moduleNum}</span>
                  <span className="sidenav__module-title">{moduleShortTitle}</span>
                  <svg
                    className={`sidenav__chevron${isOpen ? " open" : ""}`}
                    width="12" height="12" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2.5"
                    strokeLinecap="round" strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div className={`sidenav__lessons${isOpen ? " open" : ""}`}>
                  <div className="sidenav__lessons-inner">
                    {lessons.map(([label, path], lessonIdx) => {
                      const isActive = path === currentPath;
                      return (
                        <Link
                          key={path}
                          to={path}
                          className={`sidenav__lesson${isActive ? " sidenav__lesson--active" : ""}`}
                        >
                          <span className="sidenav__lesson-num">{lessonIdx + 1}</span>
                          <span className="sidenav__lesson-label">{label}</span>
                          {isActive && <span className="sidenav__lesson-dot" />}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>
      )}
    </aside>
  );
}
