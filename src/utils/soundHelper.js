
import notify from "devextreme/ui/notify";

export const playSound = (type) => {
  const audio = new Audio(
    type === "success" ? "/sounds/success.wav" : "/sounds/error.wav"
  );
  audio.play();
};

export const showNotification = (message, type) => {
  playSound(type);
  notify({
    message,
    type,
    displayTime: 2000,
    position: {
      at: "top center",
      my: "top center",
    },
  });
};
