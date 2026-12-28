import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  ArrowDownUp,
  ChevronDown,
  Sigma,
  Info,
  Book,
  BarChart,
  Menu as MenuIcon,
  X,
  Code2,
  GraduationCap,
  Network,
  Code,
  ListChecks,
  LucideIcon,
  Timer,
} from "lucide-react";
import { memo, useState, useMemo, useCallback, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Add custom styles for the gradient animation
const routeModules: Record<string, () => Promise<unknown>> = {
  "/interview": () => import("@/components/features/interview/InterviewList"),
  "/algorithm-trainer": () =>
    import("@/components/features/algorithm-trainer/components/core/AlgorithmTrainer"),
  "/algo-guide": () => import("@/components/features/algorithm-practice/AlgoGuide"),
  "/cs-math": () => import("@/components/features/CSMath/CSMath"),
  "/tutorials": () => import("@/components/features/algorithm-tutorials/AlgorithmTutorials"),
  "/practice": () => import("@/components/features/practice/Practice"),
  "/python-techniques": () =>
    import("@/components/features/algorithm-trainer/components/core/PythonTechniques"),
  "/progress": () => import("@/components/features/progress/ProgressView"),
  "/algorithm-comparison": () =>
    import("@/components/features/algorithm-trainer/components/core/AlgorithmComparison"),
  "/systems-design": () => import("@/components/features/systemsDesign/SystemsDesign"),
  "/about": () => import("@/app/AboutPage"),
};

const styles = `
@keyframes gradient-x {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-1px);
  }
}

@keyframes wiggle {
  0%, 100% {
    transform: rotate(0);
  }
  25% {
    transform: rotate(-2deg);
  }
  75% {
    transform: rotate(2deg);
  }
}

.hamburger-animation {
  animation: bounce 1.5s ease-in-out infinite, wiggle 3s ease-in-out infinite;
}

.icon-hover {
  transition: all 0.2s ease-in-out;
}

.icon-hover:hover {
  transform: scale(1.1);
  filter: brightness(1.2);
}

.gradient-text {
  background-size: 200% auto;
  animation: gradient-x 8s linear infinite;
}

.gradient-text-light {
  background-image: linear-gradient(to right, #3b82f6, #8b5cf6, #3b82f6);
}

.gradient-text-solarized {
  background-image: linear-gradient(to right, #268bd2, #2aa198, #268bd2);
}

.gradient-text-dracula {
  background-image: linear-gradient(to right, #ff79c6, #bd93f9, #ff79c6);
}

.gradient-text-nord {
  background-image: linear-gradient(to right, #88c0d0, #81a1c1, #88c0d0);
}

.gradient-text-16-bit {
  background-image: linear-gradient(to right, #ff0000, #ffd700, #ff0000);
}

.gradient-text-memory-card {
  background-image: linear-gradient(to right, #0000ff, #00ff00, #0000ff);
}

.gradient-text-survival-horror {
  background-image: linear-gradient(to right, #8b0000, #ff0000, #8b0000);
}

.gradient-text-wilds {
  background-image: linear-gradient(to right, #ff4500, #ff8c00, #ff4500);
}

.gradient-text-starlight {
  background-image: linear-gradient(to right, #ff69b4, #9370db, #ff69b4);
}

.gradient-text-storm {
  background-image: linear-gradient(to right, #2ecc71, #3498db, #9b59b6, #f1c40f);
}

.gradient-text-gen-x-soft-club {
  background-image: linear-gradient(180deg, #2b5f7c 0%, #5f8fab 45%, #1d4a63 55%, #3a7698 100%);
}

.retro-nav-shadow {
  text-shadow: 0 1px 2px #fff, 0 2px 4px #4040e0, 0 0 2px #000a;
}
`;

interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  onClick?: (e: React.MouseEvent) => void;
  onMouseEnter?: () => void;
  isLoading?: boolean;
}

export function Navigation() {
  const { theme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

  // Add effect to handle body scroll lock
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to ensure scrolling is turned back on when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const preloadRoute = useCallback(
    (path: string) => routeModules[path]?.() ?? Promise.resolve(),
    []
  );

  // Handle navigation with loading state
  const handleNavClick = useCallback(
    async (path: string, e: React.MouseEvent) => {
      e.preventDefault();
      setLoadingStates((prev) => ({ ...prev, [path]: true }));
      try {
        await preloadRoute(path);
        navigate(path);
      } catch (error) {
        console.error(`Failed to load route: ${path}`, error);
        // Still navigate even if preload fails
        navigate(path);
      } finally {
        setLoadingStates((prev) => ({ ...prev, [path]: false }));
      }
    },
    [navigate, preloadRoute]
  );

  // Memoize scroll handler
  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const navGroups = useMemo(() => {
    const build = (items: [string, string, LucideIcon][]): NavItem[] =>
      items.map(([path, label, icon]) => ({
        path,
        label,
        icon,
        onClick: (e: React.MouseEvent) => handleNavClick(path, e),
        onMouseEnter: () => preloadRoute(path),
        isLoading: loadingStates[path],
      }));
    return {
      practice: build([
        ["/interview", "Interview Practice", Timer],
        ["/algorithm-trainer", "Algorithm Trainer", Code],
        ["/progress", "Progress", BarChart],
      ]),
      learn: build([
        ["/tutorials", "Tutorials", Book],
        ["/algo-guide", "Algo Guide", GraduationCap],
        ["/python-techniques", "Python", Code2],
        ["/cs-math", "CS Math", Sigma],
        ["/systems-design", "Systems Design", Network],
      ]),
      extras: build([
        ["/algorithm-comparison", "Sort Race", ArrowDownUp],
        ["/practice", "Python Scratchpad", ListChecks],
      ]),
      about: build([["/about", "About", Info]]),
    };
  }, [handleNavClick, preloadRoute, loadingStates]);

  // Memoize active state check
  const isActive = useCallback(
    (path: string) => location.pathname === path || location.pathname.startsWith(`${path}/`),
    [location.pathname]
  );

  // Memoize theme checks

  // Memoize mobile menu toggle
  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  // Memoize mobile menu close
  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  // Memoize link click handler
  const handleLinkClick = useCallback(() => {
    scrollToTop();
    closeMobileMenu();
  }, [scrollToTop, closeMobileMenu]);

  // Map each theme to its text class
  const themeTextClass = (() => {
    switch (theme) {
      case "dracula":
        return "text-accent";
      case "nord":
        return "text-accent2";
      case "solarized":
        return "text-accent";
      case "light":
        return "text-blue-600";
      case "16-bit":
        return "text-accent retro-nav-shadow";
      case "memory-card":
        return "text-accent";
      case "survival-horror":
        return "text-accent";
      case "wilds":
        return "text-accent";
      case "starlight":
        return "text-accent";
      case "storm":
        return "text-accent4";
      default:
        return "text-accent";
    }
  })();

  // Update the Link rendering in both desktop and mobile menus
  const renderNavLink = useCallback(
    (item: NavItem) => {
      return (
        <Link
          key={item.path}
          to={item.path}
          onClick={(e) => {
            if (item.onClick) {
              item.onClick(e);
            } else {
              scrollToTop();
            }
          }}
          onMouseEnter={item.onMouseEnter}
          className={cn(
            "flex items-center whitespace-nowrap px-2 py-2 rounded-md text-sm font-medium transition-colors relative focus-visible:ring-2 focus-visible:ring-accent",
            isActive(item.path)
              ? `bg-accent/20 ${themeTextClass} font-semibold`
              : `${themeTextClass}/80 hover:${themeTextClass} hover:bg-accent/20`
          )}
        >
          {item.label}
          {item.isLoading && (
            <span className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </span>
          )}
        </Link>
      );
    },
    [isActive, themeTextClass, scrollToTop]
  );

  const renderMenu = (label: string, items: NavItem[]) => {
    const current = items.some((item) => isActive(item.path));
    return (
      <Menu as="div" className="relative">
        <MenuButton
          data-current={current ? "true" : "false"}
          className={cn(
            "flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent",
            current
              ? `bg-accent/20 ${themeTextClass} font-semibold`
              : `${themeTextClass}/80 hover:bg-accent/20`
          )}
        >
          {label}
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </MenuButton>
        <MenuItems className="absolute left-0 z-[60] mt-1 w-52 rounded-lg border border-border bg-card p-1 shadow-lg focus:outline-none">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <MenuItem key={item.path}>
                {({ close }) => (
                  <Link
                    to={item.path}
                    onClick={(e) => {
                      close();
                      item.onClick?.(e);
                    }}
                    onMouseEnter={item.onMouseEnter}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground data-[focus]:bg-accent/15",
                      isActive(item.path) && "font-semibold"
                    )}
                  >
                    <Icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    {item.label}
                  </Link>
                )}
              </MenuItem>
            );
          })}
        </MenuItems>
      </Menu>
    );
  };

  const phoneSections: [string | null, NavItem[]][] = [
    ["Practice", navGroups.practice],
    ["Learn", navGroups.learn],
    ["Extras", navGroups.extras],
    [null, navGroups.about],
  ];

  return (
    <>
      <style>{styles}</style>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/50">
        <nav aria-label="Main" className="max-w-screen-2xl mx-auto px-2 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center" onClick={scrollToTop}>
                <span
                  className={cn(
                    "text-lg font-bold text-transparent bg-clip-text gradient-text",
                    `gradient-text-${theme}`
                  )}
                >
                  AlgoTrainer
                </span>
              </Link>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {navGroups.practice.map(renderNavLink)}
              <span className="mx-2 h-5 w-px bg-border/60" />
              {renderMenu("Learn", navGroups.learn)}
              {renderMenu("Extras", navGroups.extras)}
              <span className="mx-2 h-5 w-px bg-border/60" />
              {navGroups.about.map(renderNavLink)}
            </div>

            <div className="lg:hidden flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMobileMenu}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                className="h-9 w-9 p-2 text-foreground hover:bg-accent/20 hover:text-accent-foreground"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <MenuIcon className="h-5 w-5 hamburger-animation" />
                )}
              </Button>
            </div>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <nav aria-label="Phone" className="lg:hidden max-h-[calc(100vh-3.5rem)] overflow-y-auto">
            <div className="px-3 pt-2 pb-4 space-y-3">
              {phoneSections.map(([heading, items]) => (
                <div key={heading ?? "more"} className="space-y-1">
                  {heading && (
                    <h2 className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-foreground/70">
                      {heading}
                    </h2>
                  )}
                  {items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={handleLinkClick}
                        className={cn(
                          "flex items-center px-3 py-2.5 rounded-md text-base font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent",
                          isActive(item.path)
                            ? `bg-accent/20 ${themeTextClass} font-semibold`
                            : `${themeTextClass}/80 hover:${themeTextClass} hover:bg-accent/20`
                        )}
                      >
                        <Icon className="h-5 w-5 mr-3" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

export default memo(Navigation);
