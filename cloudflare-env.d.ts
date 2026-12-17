declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    CLASS_CODE?: string;
    BUCKET?: R2Bucket;
  }
}
