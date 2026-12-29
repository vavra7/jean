const isDev = process.env.NODE_ENV !== "production"

export const logger = isDev
  ? {
      level: "info",
      transport: {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:HH:MM:ss",
          ignore: "pid,hostname"
        }
      }
    }
  : true
