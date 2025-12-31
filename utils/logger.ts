import pino from "pino";

const logger = pino({
  level: "trace",
  base: {
    service: "nextjs",
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});

export default logger;
