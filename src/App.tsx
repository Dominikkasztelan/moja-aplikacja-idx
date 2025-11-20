import NavigationSidebar from "./components/NavigationSidebar";
import MobileNavigation from "./components/MobileNavigation";
import GlobalChat from "./components/GlobalChat";
import TopBanners from "./components/TopBanners";
import RecentWins from "./components/RecentWins";
import VocabularySections from "./components/VocabularySections";
import { ScrollArea } from "./components/ui/scroll-area";

export default function App() {
  return (
    <div className="dark min-h-screen bg-background text-foreground">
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
                <TopBanners />
                <RecentWins />
                <VocabularySections />
              </div>
            </ScrollArea>
          </div>
          
          {/* Right Sidebar - Learning Progress (hidden on mobile, visible on xl screens) */}
          <div className="hidden xl:block">
            <GlobalChat />
          </div>
        </div>
      </div>
    </div>
  );
}