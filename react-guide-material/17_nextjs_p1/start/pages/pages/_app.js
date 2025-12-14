//　POINT _app.jsにはページ全体で共通化したい処理を記述
import "../../src/styles/globals.css";
import { AppProvider } from "../../src/context/AppContext";
import Layout1 from "../../src/components/layout/layout1";

function MyApp({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? ((page) => <Layout1>{page}</Layout1>)
  return (
    <AppProvider>
      {getLayout(<Component {...pageProps} />)}
    </AppProvider>
  );
}

export default MyApp;
