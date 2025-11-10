import { useSettingStore } from "@/store/setting";

const Home = () => {
  const { isDark, setThemeDark } = useSettingStore();
  return (
    <div className={isDark ? "dark" : ""}>
      <h1>Home Page, Vite + React + TS</h1>
      <button
        onClick={() => setThemeDark(!isDark)} // ✅ 使用 setThemeDark 切换 isDark
      >
        切换暗黑模式 (当前: {isDark ? "暗色" : "亮色"})
      </button>
    </div>
  );
};

export default Home;
