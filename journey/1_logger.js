const LogLevel = Object.freeze({ DEBUG: 1, INFO: 2, WARN: 3, ERROR: 4 });

class ConsolePrinter {
  print(text) { console.log(text); }
}

class MemoryPrinter {
  #lines = [];
  print(text) { this.#lines.push(text); }
  get lines() { return [...this.#lines]; }
}

class Destination {
  #minLevel;
  #printer;
  constructor(minLevel, printer) {
    this.#minLevel = minLevel;
    this.#printer = printer;
  }
  receive(level, text) {
    if (level < this.#minLevel) return;
    this.#printer.print(text);
  }
}

class Logger {
  #level;
  #formatter;
  #destinations;

  constructor(level, formatter, destinations) {
    this.setLevel(level);
    this.#formatter = formatter;
    this.#destinations = [...destinations];
  }

  setLevel(level) {
    if (!Object.values(LogLevel).includes(level)) throw new Error("Unknown level");
    this.#level = level;
  }

  #log(levelName, msg) {
    const level = LogLevel[levelName];
    if (level < this.#level) return;
    const text = this.#formatter.format(levelName, msg);
    for (const destination of this.#destinations) {
      try {
        destination.receive(level, text);
      } catch (err) {
        console.error(`Destination failed: ${err.message}`);
      }
    }
  }

  info(msg) { this.#log("INFO", msg); } // debug, warn and error look the same
}