// import { useEffect } from "react";
// import { Keyboard, KeyboardResize } from "@capacitor/keyboard";
// import { Capacitor } from "@capacitor/core";

// export const useKeyboard = () => {
//   useEffect(() => {
//     if (Capacitor.getPlatform() === "android") {
//       Keyboard.setResizeMode({ mode: KeyboardResize.None });
//       Keyboard.addListener("keyboardWillShow", (info) => {
//         console.log("KEYBOARD: " + info.keyboardHeight);

//         document
//           .getElementById("root")
//           ?.style.setProperty("--keyboard-height", `${info.keyboardHeight}px`);
//       });
//       Keyboard.addListener("keyboardWillHide", () => {
//         document
//           .getElementById("root")
//           ?.style.setProperty("--keyboard-height", "0px");
//       });
//     }

//     if (Capacitor.getPlatform() === "ios") {
//       Keyboard.setResizeMode({ mode: KeyboardResize.None });
//       Keyboard.addListener("keyboardWillShow", (info) => {
//         console.log("KEYBOARD: " + info.keyboardHeight);

//         document
//           .getElementById("root")
//           ?.style.setProperty("--keyboard-height", `${info.keyboardHeight}px`);
//       });
//       Keyboard.addListener("keyboardWillHide", () => {
//         document
//           .getElementById("root")
//           ?.style.setProperty("--keyboard-height", "0px");
//       });
//     }

//     return () => {
//       if (Capacitor.getPlatform() !== "web") {
//         Keyboard.removeAllListeners();
//       }
//     };
//   }, []);
// };

import { useEffect } from "react";
import { Keyboard, KeyboardResize } from "@capacitor/keyboard";
import { Capacitor } from "@capacitor/core";

const setKeyboardHeight = (px: number) => {
  document
    .getElementById("root")
    ?.style.setProperty("--keyboard-height", `${px}px`);
};

export const useKeyboard = () => {
  useEffect(() => {
    if (Capacitor.getPlatform() !== "ios") return;

    Keyboard.setResizeMode({ mode: KeyboardResize.None });

    const show = Keyboard.addListener("keyboardWillShow", (info) =>
      setKeyboardHeight(info.keyboardHeight),
    );
    const hide = Keyboard.addListener("keyboardWillHide", () =>
      setKeyboardHeight(0),
    );

    return () => {
      show.then((h) => h.remove());
      hide.then((h) => h.remove());
    };
  }, []);
};