declare namespace NodeJS {
  interface ProcessEnv {
    PORT: string;
    HOST: string;
    PRIVATEKEY: string;
    RESET_PASSWORD_KEY: string;
    DB_NAME: string;
  }
}