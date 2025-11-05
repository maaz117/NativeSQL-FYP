export const preprocessSQL = (sql: string): string => {
  return sql
    .replace(/\/\*.*?\*\//gs, '') // Remove multi-line comments
    .replace(/--.*?(\r?\n|$)/g, '') // Remove single-line comments
    .replace(/SET\s.*?;/gi, '') // Remove SET commands
    .replace(/START\s+TRANSACTION;|COMMIT;/gi, '') // Remove transaction commands
    .replace(/\/\*![0-9]+.*?\*\//gs, '') // Remove special MySQL directives
    .trim();
};
