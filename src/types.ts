export type AppEnv = {
  Bindings: Cloudflare.Env & {
    USER_AGENT: string;
  };
};

export type ArticleSummary = {
  article: string | null | undefined;
  summary: string | null | undefined;
};
