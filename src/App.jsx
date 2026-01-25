import Header from "./components/Header";

// 為了方便預覽，我們將 Header 包裝在 App 中導出
const App = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      {/* 僅供預覽滾動效果的空白區域 */}
      <div className="h-[200vh] pt-32 px-10">
        <p className="text-slate-400">Header 已獨立，滾動頁面測試效果...</p>
      </div>
    </div>
  );
};

export default App;