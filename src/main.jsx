import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Provider, useSelector } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider, App as AntApp } from "antd";
import store from "./redux/store";
import App from "./App.jsx";
import { getAntdTheme } from "./theme";
import "./styles.css";

function ThemedApp() {
  const theme = useSelector((state) => state.ui.theme);
  return (
    <ConfigProvider theme={getAntdTheme(theme)}>
      <AntApp>
        <App />
      </AntApp>
    </ConfigProvider>
  );
}

async function bootstrap() {
  if (import.meta.env.VITE_USE_MOCK_API === "true") {
    const { installMockServer } = await import("./mock/mockServer.js");
    installMockServer();
  }

  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Provider store={store}>
        <BrowserRouter>
          <ThemedApp />
        </BrowserRouter>
      </Provider>
    </StrictMode>
  );
}

bootstrap();
