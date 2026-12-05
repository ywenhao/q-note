import { mount } from "nsh";
import { isAvailable, Window } from "nsh/desktop";
import { QNote } from "./src/QNote";

function App() {
  return isAvailable ? (
    <Window id="main">
      <QNote />
    </Window>
  ) : (
    <QNote />
  );
}

mount(App);
