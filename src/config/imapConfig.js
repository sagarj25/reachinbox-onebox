export const imapConfig = (email, password) => ({
  imap: {
    user: email,
    password: password,
    host: "imap.gmail.com",   // Change if using other provider
    port: 993,
    tls: true,
    authTimeout: 3000,
    tlsOptions: { rejectUnauthorized: false } // <-- add this line
  }
});
