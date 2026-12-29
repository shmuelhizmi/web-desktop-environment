import { createRoot } from "react-dom/client";
import { cards } from "./gen";

createRoot(document.getElementById("root")!).render(<main>{cards}</main>);
