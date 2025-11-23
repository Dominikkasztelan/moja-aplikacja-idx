import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationSidebar from "./components/NavigationSidebar";
import MobileNavigation from "./components/MobileNavigation";
import TopBanners from "./components/TopBanners";
import RecentWins from "./components/RecentWins";
import Settings from "./components/Settings";
import AllWords from "./components/AllWords";
import Favorites from "./components/Favorites";
import Categories from "./components/Categories";
import Achievements from "./components/Achievements";
import Statistics from "./components/Statistics";
import Community from "./components/Community";
import Practice from "./components/Practice";
import { ScrollArea } from "./components/ui/scroll-area";
import i18n from "./i18n";
import { I18nextProvider } from "react-i18next";
import CategoryPage from "./components/CategoryPage";
import { useTheme } from "./contexts/ThemeContext";
import ContactPage from "./components/ContactPage"; // Import nowej strony

function MainContent() {
  return (
    <div className="space-y-6">
      <TopBanners />
      <div className="xl:hidden">
        <Statistics />
        <RecentWins />
      </div>
      <AllWords />
    </div>
  )
}

function RightSidebar() {
  return (
    <div className="space-y-6">
      <Statistics />
      <RecentWins />
    </div>
  )
}

export default function App() {
  const { theme } = useTheme();

  return (
    <Router>
      <I18nextProvider i18n={i18n}>
        <div className={`${theme} min-h-screen bg-background text-foreground`}>
          <div className="flex flex-col h-screen">
            {/* Mobile Navigation - visible only on small screens */}
            <div className="lg:hidden">
              <MobileNavigation />
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* Left Sidebar - Navigation (hidden on mobile, visible on lg screens) */}
              <div className="hidden lg:block">
                <NavigationSidebar />
              </div>

              {/* Main Content */}
              <div className="flex-1 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="p-4 md:p-6">
                    <Routes>
                      <Route path="/" element={<MainContent />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="/all-words" element={<AllWords />} />
                      <Route path="/favorites" element={<Favorites />} />
                      <Route path="/categories" element={<Categories />} />
                      <Route path="/achievements" element={<Achievements />} />
                      <Route path="/statistics" element={<Statistics />} />
                      <Route path="/community" element={<Community />} />
                      <Route path="/practice" element={<Practice />} />
                      <Route path="/category/:id" element={<CategoryPage />} />
                      <Route path="/contact" element={<ContactPage />} /> {/* Nowa trasa */}
                    </Routes>
                  </div>
                </ScrollArea>
              </div>

              {/* Right Sidebar - Learning Progress (hidden on mobile, visible on xl screens) */}
              <div className="hidden xl:block w-80 p-4 border-l">
                <ScrollArea className="h-full">
                  <RightSidebar />
                </ScrollArea>
              </div>
            </div>
          </div>
        </div>
      </I18nextProvider>
    </Router>
  );
}
