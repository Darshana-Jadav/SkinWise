/*
  Small helpers shared by the login and forgot-password screens.
*/

/* john.doe@gmail.com  ->  jo••••oe@gmail.com */
export const maskEmail = (email = "") => {
  const [name, domain] = email.split("@");

  if (!domain) return email;

  if (name.length <= 2) {
    return `${name[0] || ""}••@${domain}`;
  }

  const head = name.slice(0, 2);
  const tail = name.length > 4 ? name.slice(-2) : "";
  const dots = "•".repeat(Math.max(2, name.length - head.length - tail.length));

  return `${head}${dots}${tail}@${domain}`;
};

/*
  Turns any failed request into something a user can read.
  Backend stack traces and axios internals never reach the UI.
*/
export const readableError = (err, fallback = "Something went wrong. Please try again.") => {
  const message = err?.response?.data?.message;

  if (typeof message === "string" && message.trim()) {
    return message;
  }

  if (err?.response) {
    return fallback;
  }

  return "Unable to reach the server. Please check your connection.";
};

export const formatCooldown = (seconds) => {
  if (seconds >= 60) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins}:${String(secs).padStart(2, "0")}`;
  }

  return `${seconds}s`;
};
