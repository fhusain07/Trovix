export type FailureKind = "network" | "offline" | "server" | "content";
export class RequestFailure extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "RequestFailure";
  }
}
export function failureKind(error: unknown, online = true): FailureKind {
  if (!online) return "offline";
  if (error instanceof RequestFailure)
    return error.status >= 500 ? "server" : "content";
  if (
    error instanceof TypeError &&
    /failed to fetch|networkerror|network request failed|load failed/i.test(
      error.message,
    )
  )
    return "network";
  return "content";
}
export function isChunkFailure(error: Error | null) {
  return (
    !!error &&
    /dynamically imported module|importing a module script|loading (css )?chunk|chunkloaderror/i.test(
      `${error.name} ${error.message}`,
    )
  );
}
