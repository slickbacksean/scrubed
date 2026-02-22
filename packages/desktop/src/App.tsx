import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { getCurrent, onOpenUrl } from "@tauri-apps/plugin-deep-link";
import "./App.css";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");
  const [deepLinkUrl, setDeepLinkUrl] = useState<string | null>(null);

  useEffect(() => {
    getCurrent().then((urls) => {
      if (urls?.length) {
        setDeepLinkUrl(urls[0]);
      }
    });

    const unlisten = onOpenUrl((urls) => {
      if (urls.length) {
        setDeepLinkUrl(urls[0]);
      }
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, []);

  async function greet() {
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="container">
      <h1>Scrubed</h1>
      <p className="tagline">Mass Delete Your Messages</p>

      {deepLinkUrl && (
        <p className="deep-link">
          Deep link received: <code>{deepLinkUrl}</code>
        </p>
      )}

      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Enter your name..."
        />
        <button type="submit">Greet</button>
      </form>
      <p>{greetMsg}</p>
    </main>
  );
}

export default App;
