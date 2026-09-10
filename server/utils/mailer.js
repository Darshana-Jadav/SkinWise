import nodemailer from "nodemailer";

/* =========================================================
   EMAIL TRANSPORT

   The transporter is created lazily on the first send so that
   dotenv has definitely populated process.env by then.
========================================================= */

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;

  const user = process.env.EMAIL_USER?.trim();

  /* Google shows app passwords as "abcd efgh ijkl mnop".
     The spaces are display only and must not be sent. */
  const pass = process.env.EMAIL_PASS?.replace(/\s/g, "");

  if (!user || !pass) {
    // Never log the values themselves.
    throw new Error("Email transport is not configured");
  }

  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  return transporter;
};

/* =========================================================
   TEMPLATE
========================================================= */

const codeEmailTemplate = ({ heading, intro, code, minutes, footer }) => `
  <div style="
    font-family: Arial, sans-serif;
    max-width: 520px;
    margin: 0 auto;
    padding: 30px;
    background: #f7f4ea;
    border-radius: 12px;
  ">

    <h2 style="color: #4F8F82; margin-bottom: 10px;">
      SkinWise
    </h2>

    <p style="color: #333;">
      ${intro}
    </p>

    <p style="color: #333;">
      ${heading}
    </p>

    <div style="
      font-size: 32px;
      font-weight: bold;
      letter-spacing: 8px;
      color: #4F8F82;
      background: #ffffff;
      padding: 18px;
      text-align: center;
      border-radius: 10px;
      margin: 20px 0;
    ">
      ${code}
    </div>

    <p style="color: #555;">
      This code will expire in <strong>${minutes} minutes</strong>.
    </p>

    <p style="color: #777; font-size: 13px; margin-top: 25px;">
      ${footer}
    </p>

  </div>
`;

/* =========================================================
   LOGIN VERIFICATION CODE
========================================================= */

export const sendLoginCodeEmail = async (email, code, minutes) => {
  await getTransporter().sendMail({
    from: `"SkinWise" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your SkinWise Verification Code",

    text:
      `Your SkinWise verification code is ${code}. ` +
      `This code will expire in ${minutes} minutes.`,

    html: codeEmailTemplate({
      intro: "We received a login request for your SkinWise account.",
      heading: "Your verification code is:",
      code,
      minutes,
      footer:
        "If you didn't try to log in to SkinWise, you can safely ignore this email.",
    }),
  });
};

/* =========================================================
   PASSWORD RESET CODE
========================================================= */

export const sendPasswordResetCodeEmail = async (email, code, minutes) => {
  await getTransporter().sendMail({
    from: `"SkinWise" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Reset Your SkinWise Password",

    text:
      `Your SkinWise password reset code is ${code}. ` +
      `This code will expire in ${minutes} minutes.`,

    html: codeEmailTemplate({
      intro: "We received a request to reset your SkinWise password.",
      heading: "Your password reset code is:",
      code,
      minutes,
      footer:
        "If you didn't request a password reset, you can safely ignore this email. Your password will stay the same.",
    }),
  });
};
