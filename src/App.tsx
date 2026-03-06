import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useTheme } from "@/hooks/useTheme";
import { useToolsStore } from "@/hooks/useToolsStore";
import Header from "@/components/Header";
import IndexPage from "./pages/Index";
import ToolDetailPage from "./pages/ToolDetail";
import SubmitToolPage from "./pages/SubmitTool";
import BookmarksPage from "./pages/Bookmarks";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AppContent = () => {
  const { dark, toggle } = useTheme();
  const { tools, addTool, rateTool, visitTool, bookmarks, toggleBookmark, recentIds, addRecent } = useToolsStore();

  return (
    <>
      <Header dark={dark} toggleTheme={toggle} />
      <Routes>
        <Route path="/" element={<IndexPage tools={tools} bookmarks={bookmarks} recentIds={recentIds} onToggleBookmark={toggleBookmark} />} />
        <Route
          path="/tool/:id"
          element={
            <ToolDetailPage
              tools={tools}
              bookmarks={bookmarks}
              onToggleBookmark={toggleBookmark}
              onRate={rateTool}
              onVisit={visitTool}
              onView={addRecent}
            />
          }
        />
        <Route path="/submit" element={<SubmitToolPage onSubmit={addTool} />} />
        <Route path="/bookmarks" element={<BookmarksPage tools={tools} bookmarks={bookmarks} onToggleBookmark={toggleBookmark} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
