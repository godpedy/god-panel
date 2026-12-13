Object.defineProperty;
var _godD1 = null,
  _godD1kv = null,
  _godD1ready = !1,
  _godD1broken = !1,
  _godD1bootP = null,
  _godD1pend = {},
  _godD1cache = {},
  _godD1cacheAt = {},
  _godD1flushed = {},
  _godD1lastFlush = 0,
  _godD1flushing = null,
  _kvHotLast = {},
  _kvHotPend = {},
  _godD1q = { d: "", rowsRead: 0, rowsWritten: 0, saved: 0, hist: [] };
function _godD1QTick() {
  const t = new Date().toISOString().slice(0, 10);
  _godD1q.d !== t &&
    (_godD1q.d &&
      (_godD1q.hist.push({ d: _godD1q.d, rowsRead: _godD1q.rowsRead, rowsWritten: _godD1q.rowsWritten }),
      (_godD1q.hist = _godD1q.hist.slice(-7))),
    (_godD1q.d = t),
    (_godD1q.rowsRead = 0),
    (_godD1q.rowsWritten = 0));
}
function _godD1QReset() {
  const n = new Date();
  return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + 1) - n.getTime();
}
function _godD1Boot() {
  return _godD1ready || _godD1broken
    ? Promise.resolve()
    : _godD1bootP ||
        ((_godD1bootP = (async function () {
          try {
            const d1 = _godD1;
            await d1.batch([
              d1.prepare(
                "CREATE TABLE IF NOT EXISTS usage (uuid TEXT PRIMARY KEY, up INTEGER NOT NULL DEFAULT 0, down INTEGER NOT NULL DEFAULT 0, f INTEGER NOT NULL DEFAULT 0)",
              ),
              d1.prepare("CREATE TABLE IF NOT EXISTS state (k TEXT PRIMARY KEY, v TEXT NOT NULL)"),
            ]);
            const kv = _godD1kv,
              stmts = [];
            try {
              const pu = await kv.get("panel_users"),
                j = pu ? JSON.parse(pu) : null,
                users = ((j && j.users) || [])
                  .map(function (u) {
                    return u && u.uuid;
                  })
                  .filter(Boolean);
              for (const uuid of users)
                try {
                  const s5 = await kv.get("usage_" + uuid);
                  if (s5) {
                    const o5 = JSON.parse(s5);
                    o5 &&
                      "object" == typeof o5 &&
                      stmts.push(
                        d1
                          .prepare("INSERT OR IGNORE INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4)")
                          .bind(
                            uuid,
                            Math.max(0, Math.floor(Number(o5.up) || 0)),
                            Math.max(0, Math.floor(Number(o5.down) || 0)),
                            Math.floor(Number(o5.f) || 0),
                          ),
                      );
                  }
                } catch {}
            } catch {}
            for (const k of ["god_day", "panel_stats"])
              try {
                const s6 = await kv.get(k);
                s6 && stmts.push(d1.prepare("INSERT OR IGNORE INTO state (k, v) VALUES (?1, ?2)").bind(k, s6));
              } catch {}
            if (stmts.length) {
              await d1.batch(stmts);
              try {
                (_godD1QTick(), (_godD1q.rowsWritten += stmts.length));
              } catch {}
            }
            try {
              const qr = await d1.prepare("SELECT v FROM state WHERE k = ?1").bind("panel_d1stats").first(),
                qo = qr ? JSON.parse(qr.v) : null,
                qt = new Date().toISOString().slice(0, 10);
              qo && "object" == typeof qo
                ? qo.d === qt
                  ? ((_godD1q.d = qt),
                    (_godD1q.rowsRead = qo.rowsRead || 0),
                    (_godD1q.rowsWritten = qo.rowsWritten || 0),
                    (_godD1q.hist = Array.isArray(qo.hist) ? qo.hist : []))
                  : ((_godD1q.hist = Array.isArray(qo.hist) ? qo.hist : []),
                    _godD1q.hist.push({ d: qo.d, rowsRead: qo.rowsRead || 0, rowsWritten: qo.rowsWritten || 0 }),
                    (_godD1q.hist = _godD1q.hist.slice(-7)),
                    (_godD1q.d = qt),
                    (_godD1q.rowsRead = 0),
                    (_godD1q.rowsWritten = 0))
                : (_godD1q.d = qt);
              try {
                _godD1q._fr = _godD1q.rowsRead;
              } catch {}
              _godD1q.saved = Date.now();
            } catch {}
            _godD1ready = !0;
          } catch {
            _godD1broken = !0;
          }
        })()),
        _godD1bootP);
}
var _accKV = { d: new Date().toISOString().slice(0, 10), r: 0, w: 0, x: 0, fr: 0, fw: 0, fx: 0 },
  _accInflight = { r: 0, w: 0, x: 0 };
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
function notImplemented(name) {
  return Object.assign(
    () => {
      throw createNotImplementedError(name);
    },
    { __unenv__: !0 },
  );
}
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now(),
  _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin,
  nodeTiming = {
    name: "node",
    entryType: "node",
    startTime: 0,
    duration: 0,
    nodeStart: 0,
    v8Start: 0,
    bootstrapComplete: 0,
    environment: 0,
    loopStart: 0,
    loopExit: 0,
    idleTime: 0,
    uvMetricsInfo: { loopCount: 0, events: 0, eventsWaiting: 0 },
    detail: void 0,
    toJSON() {
      return this;
    },
  },
  PerformanceEntry = class {
    __unenv__ = !0;
    detail;
    entryType = "event";
    name;
    startTime;
    constructor(name, options) {
      ((this.name = name), (this.startTime = options?.startTime || _performanceNow()), (this.detail = options?.detail));
    }
    get duration() {
      return _performanceNow() - this.startTime;
    }
    toJSON() {
      return { name: this.name, entryType: this.entryType, startTime: this.startTime, duration: this.duration, detail: this.detail };
    }
  },
  PerformanceMark = class extends PerformanceEntry {
    entryType = "mark";
    constructor() {
      super(...arguments);
    }
    get duration() {
      return 0;
    }
  },
  PerformanceMeasure = class extends PerformanceEntry {
    entryType = "measure";
  },
  PerformanceResourceTiming = class extends PerformanceEntry {
    entryType = "resource";
    serverTiming = [];
    connectEnd = 0;
    connectStart = 0;
    decodedBodySize = 0;
    domainLookupEnd = 0;
    domainLookupStart = 0;
    encodedBodySize = 0;
    fetchStart = 0;
    initiatorType = "";
    name = "";
    nextHopProtocol = "";
    redirectEnd = 0;
    redirectStart = 0;
    requestStart = 0;
    responseEnd = 0;
    responseStart = 0;
    secureConnectionStart = 0;
    startTime = 0;
    transferSize = 0;
    workerStart = 0;
    responseStatus = 0;
  },
  Performance = class {
    __unenv__ = !0;
    timeOrigin = _timeOrigin;
    eventCounts = new Map();
    _entries = [];
    _resourceTimingBufferSize = 0;
    navigation = void 0;
    timing = void 0;
    timerify(_, _2) {
      throw createNotImplementedError("Performance.timerify");
    }
    get nodeTiming() {
      return nodeTiming;
    }
    eventLoopUtilization() {
      return {};
    }
    markResourceTiming() {
      return new PerformanceResourceTiming("");
    }
    onresourcetimingbufferfull = null;
    now() {
      return this.timeOrigin === _timeOrigin ? _performanceNow() : Date.now() - this.timeOrigin;
    }
    clearMarks(markName) {
      this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => "mark" !== e.entryType);
    }
    clearMeasures(measureName) {
      this._entries = measureName
        ? this._entries.filter((e) => e.name !== measureName)
        : this._entries.filter((e) => "measure" !== e.entryType);
    }
    clearResourceTimings() {
      this._entries = this._entries.filter((e) => "resource" !== e.entryType || "navigation" !== e.entryType);
    }
    getEntries() {
      return this._entries;
    }
    getEntriesByName(name, type) {
      return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
    }
    getEntriesByType(type) {
      return this._entries.filter((e) => e.entryType === type);
    }
    mark(name, options) {
      const entry = new PerformanceMark(name, options);
      return (this._entries.push(entry), entry);
    }
    measure(measureName, startOrMeasureOptions, endMark) {
      let start, end;
      "string" == typeof startOrMeasureOptions
        ? ((start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime),
          (end = this.getEntriesByName(endMark, "mark")[0]?.startTime))
        : ((start = Number.parseFloat(startOrMeasureOptions?.start) || this.now()),
          (end = Number.parseFloat(startOrMeasureOptions?.end) || this.now()));
      const entry = new PerformanceMeasure(measureName, { startTime: start, detail: { start: start, end: end } });
      return (this._entries.push(entry), entry);
    }
    setResourceTimingBufferSize(maxSize) {
      this._resourceTimingBufferSize = maxSize;
    }
    addEventListener(_, _2, _3) {
      throw createNotImplementedError("Performance.addEventListener");
    }
    removeEventListener(_, _2, _3) {
      throw createNotImplementedError("Performance.removeEventListener");
    }
    dispatchEvent(_) {
      throw createNotImplementedError("Performance.dispatchEvent");
    }
    toJSON() {
      return this;
    }
  },
  performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto))
    if ("constructor" !== key && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      desc && Object.defineProperty(performance, key, desc);
    }
}
((globalThis.performance = performance),
  (globalThis.Performance = Performance),
  (globalThis.PerformanceEntry = PerformanceEntry),
  (globalThis.PerformanceMark = PerformanceMark),
  (globalThis.PerformanceMeasure = PerformanceMeasure),
  (globalThis.PerformanceObserver = class {
    __unenv__ = !0;
    static supportedEntryTypes = [];
    _callback = null;
    constructor(callback) {
      this._callback = callback;
    }
    takeRecords() {
      return [];
    }
    disconnect() {
      throw createNotImplementedError("PerformanceObserver.disconnect");
    }
    observe(_) {
      throw createNotImplementedError("PerformanceObserver.observe");
    }
    bind(fn) {
      return fn;
    }
    runInAsyncScope(fn, thisArg, ...args) {
      return fn.call(thisArg, ...args);
    }
    asyncId() {
      return 0;
    }
    triggerAsyncId() {
      return 0;
    }
    emitDestroy() {
      return this;
    }
  }),
  (globalThis.PerformanceObserverEntryList = class {
    __unenv__ = !0;
    getEntries() {
      return [];
    }
    getEntriesByName(_, _2) {
      return [];
    }
    getEntriesByType(_) {
      return [];
    }
  }),
  (globalThis.PerformanceResourceTiming = PerformanceResourceTiming));
import { Writable } from "node:stream";
var noop_default = Object.assign(() => {}, { __unenv__: !0 }),
  _console = globalThis.console,
  _stderr = new Writable(),
  _stdout = new Writable(),
  Console =
    _console?.Console ??
    class {
      __unenv__ = !0;
      constructor() {
        throw new Error("[unenv] console.Console is not implemented yet!");
      }
    },
  _times = new Map(),
  _stdoutErrorHandler = noop_default,
  _stderrErrorHandler = noop_default,
  workerdConsole = globalThis.console;
Object.assign(workerdConsole, {
  Console: Console,
  _ignoreErrors: !0,
  _stderr: _stderr,
  _stderrErrorHandler: _stderrErrorHandler,
  _stdout: _stdout,
  _stdoutErrorHandler: _stdoutErrorHandler,
  _times: _times,
});
var console_default = workerdConsole;
globalThis.console = console_default;
var hrtime = Object.assign(
  function (startTime) {
    const now = Date.now(),
      seconds = Math.trunc(now / 1e3),
      nanos = (now % 1e3) * 1e6;
    if (startTime) {
      let diffSeconds = seconds - startTime[0],
        diffNanos = nanos - startTime[0];
      return (diffNanos < 0 && ((diffSeconds -= 1), (diffNanos = 1e9 + diffNanos)), [diffSeconds, diffNanos]);
    }
    return [seconds, nanos];
  },
  {
    bigint: function () {
      return BigInt(1e6 * Date.now());
    },
  },
);
import { EventEmitter } from "node:events";
var ReadStream = class {
    fd;
    isRaw = !1;
    isTTY = !1;
    constructor(fd) {
      this.fd = fd;
    }
    setRawMode(mode) {
      return ((this.isRaw = mode), this);
    }
  },
  WriteStream = class {
    fd;
    columns = 80;
    rows = 24;
    isTTY = !1;
    constructor(fd) {
      this.fd = fd;
    }
    clearLine(_, callback) {
      return (callback && callback(), !1);
    }
    clearScreenDown(callback) {
      return (callback && callback(), !1);
    }
    cursorTo(_, _2, callback) {
      return (callback && "function" == typeof callback && callback(), !1);
    }
    moveCursor(_, _2, callback) {
      return (callback && callback(), !1);
    }
    getColorDepth(_) {
      return 1;
    }
    hasColors(_, _2) {
      return !1;
    }
    getWindowSize() {
      return [this.columns, this.rows];
    }
    write(str, _, cb) {
      str instanceof Uint8Array && (str = new TextDecoder().decode(str));
      try {
        console.log(str);
      } catch {}
      return (cb && "function" == typeof cb && cb(), !1);
    }
  },
  globalProcess = globalThis.process,
  getBuiltinModule = globalProcess.getBuiltinModule,
  workerdProcess = getBuiltinModule("node:process"),
  unenvProcess = new (class _Process extends EventEmitter {
    env;
    hrtime;
    nextTick;
    constructor(impl) {
      (super(), (this.env = impl.env), (this.hrtime = impl.hrtime), (this.nextTick = impl.nextTick));
      for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
        const value = this[prop];
        "function" == typeof value && (this[prop] = value.bind(this));
      }
    }
    emitWarning(warning, type, code) {
      console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
    }
    emit(...args) {
      return super.emit(...args);
    }
    listeners(eventName) {
      return super.listeners(eventName);
    }
    #stdin;
    #stdout;
    #stderr;
    get stdin() {
      return (this.#stdin ??= new ReadStream(0));
    }
    get stdout() {
      return (this.#stdout ??= new WriteStream(1));
    }
    get stderr() {
      return (this.#stderr ??= new WriteStream(2));
    }
    #cwd = "/";
    chdir(cwd2) {
      this.#cwd = cwd2;
    }
    cwd() {
      return this.#cwd;
    }
    arch = "";
    platform = "";
    argv = [];
    argv0 = "";
    execArgv = [];
    execPath = "";
    title = "";
    pid = 200;
    ppid = 100;
    get version() {
      return "v22.14.0";
    }
    get versions() {
      return { node: "22.14.0" };
    }
    get allowedNodeEnvironmentFlags() {
      return new Set();
    }
    get sourceMapsEnabled() {
      return !1;
    }
    get debugPort() {
      return 0;
    }
    get throwDeprecation() {
      return !1;
    }
    get traceDeprecation() {
      return !1;
    }
    get features() {
      return {};
    }
    get release() {
      return {};
    }
    get connected() {
      return !1;
    }
    get config() {
      return {};
    }
    get moduleLoadList() {
      return [];
    }
    constrainedMemory() {
      return 0;
    }
    availableMemory() {
      return 0;
    }
    uptime() {
      return 0;
    }
    resourceUsage() {
      return {};
    }
    ref() {}
    unref() {}
    umask() {
      throw createNotImplementedError("process.umask");
    }
    getBuiltinModule() {}
    getActiveResourcesInfo() {
      throw createNotImplementedError("process.getActiveResourcesInfo");
    }
    exit() {
      throw createNotImplementedError("process.exit");
    }
    reallyExit() {
      throw createNotImplementedError("process.reallyExit");
    }
    kill() {
      throw createNotImplementedError("process.kill");
    }
    abort() {
      throw createNotImplementedError("process.abort");
    }
    dlopen() {
      throw createNotImplementedError("process.dlopen");
    }
    setSourceMapsEnabled() {
      throw createNotImplementedError("process.setSourceMapsEnabled");
    }
    loadEnvFile() {
      throw createNotImplementedError("process.loadEnvFile");
    }
    disconnect() {
      throw createNotImplementedError("process.disconnect");
    }
    cpuUsage() {
      throw createNotImplementedError("process.cpuUsage");
    }
    setUncaughtExceptionCaptureCallback() {
      throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
    }
    hasUncaughtExceptionCaptureCallback() {
      throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
    }
    initgroups() {
      throw createNotImplementedError("process.initgroups");
    }
    openStdin() {
      throw createNotImplementedError("process.openStdin");
    }
    assert() {
      throw createNotImplementedError("process.assert");
    }
    binding() {
      throw createNotImplementedError("process.binding");
    }
    permission = { has: notImplemented("process.permission.has") };
    report = {
      directory: "",
      filename: "",
      signal: "SIGUSR2",
      compact: !1,
      reportOnFatalError: !1,
      reportOnSignal: !1,
      reportOnUncaughtException: !1,
      getReport: notImplemented("process.report.getReport"),
      writeReport: notImplemented("process.report.writeReport"),
    };
    finalization = {
      register: notImplemented("process.finalization.register"),
      unregister: notImplemented("process.finalization.unregister"),
      registerBeforeExit: notImplemented("process.finalization.registerBeforeExit"),
    };
    memoryUsage = Object.assign(() => ({ arrayBuffers: 0, rss: 0, external: 0, heapTotal: 0, heapUsed: 0 }), { rss: () => 0 });
    mainModule = void 0;
    domain = void 0;
    send = void 0;
    exitCode = void 0;
    channel = void 0;
    getegid = void 0;
    geteuid = void 0;
    getgid = void 0;
    getgroups = void 0;
    getuid = void 0;
    setegid = void 0;
    seteuid = void 0;
    setgid = void 0;
    setgroups = void 0;
    setuid = void 0;
    _events = void 0;
    _eventsCount = void 0;
    _exiting = void 0;
    _maxListeners = void 0;
    _debugEnd = void 0;
    _debugProcess = void 0;
    _fatalException = void 0;
    _getActiveHandles = void 0;
    _getActiveRequests = void 0;
    _kill = void 0;
    _preload_modules = void 0;
    _rawDebug = void 0;
    _startProfilerIdleNotifier = void 0;
    _stopProfilerIdleNotifier = void 0;
    _tickCallback = void 0;
    _disconnect = void 0;
    _handleQueue = void 0;
    _pendingMessage = void 0;
    _channel = void 0;
    _send = void 0;
    _linkedBinding = void 0;
  })({ env: globalProcess.env, hrtime: hrtime, nextTick: workerdProcess.nextTick }),
  { exit: exit, features: features, platform: platform } = workerdProcess,
  {
    _channel: _channel,
    _debugEnd: _debugEnd,
    _debugProcess: _debugProcess,
    _disconnect: _disconnect,
    _events: _events,
    _eventsCount: _eventsCount,
    _exiting: _exiting,
    _fatalException: _fatalException,
    _getActiveHandles: _getActiveHandles,
    _getActiveRequests: _getActiveRequests,
    _handleQueue: _handleQueue,
    _kill: _kill,
    _linkedBinding: _linkedBinding,
    _maxListeners: _maxListeners,
    _pendingMessage: _pendingMessage,
    _preload_modules: _preload_modules,
    _rawDebug: _rawDebug,
    _send: _send,
    _startProfilerIdleNotifier: _startProfilerIdleNotifier,
    _stopProfilerIdleNotifier: _stopProfilerIdleNotifier,
    _tickCallback: _tickCallback,
    abort: abort,
    addListener: addListener,
    allowedNodeEnvironmentFlags: allowedNodeEnvironmentFlags,
    arch: arch,
    argv: argv,
    argv0: argv0,
    assert: assert2,
    availableMemory: availableMemory,
    binding: binding,
    channel: channel,
    chdir: chdir,
    config: config,
    connected: connected,
    constrainedMemory: constrainedMemory,
    cpuUsage: cpuUsage,
    cwd: cwd,
    debugPort: debugPort,
    disconnect: disconnect,
    dlopen: dlopen,
    domain: domain,
    emit: emit,
    emitWarning: emitWarning,
    env: env,
    eventNames: eventNames,
    execArgv: execArgv,
    execPath: execPath,
    exitCode: exitCode,
    finalization: finalization,
    getActiveResourcesInfo: getActiveResourcesInfo,
    getegid: getegid,
    geteuid: geteuid,
    getgid: getgid,
    getgroups: getgroups,
    getMaxListeners: getMaxListeners,
    getuid: getuid,
    hasUncaughtExceptionCaptureCallback: hasUncaughtExceptionCaptureCallback,
    hrtime: hrtime3,
    initgroups: initgroups,
    kill: kill,
    listenerCount: listenerCount,
    listeners: listeners,
    loadEnvFile: loadEnvFile,
    mainModule: mainModule,
    memoryUsage: memoryUsage,
    moduleLoadList: moduleLoadList,
    nextTick: nextTick,
    off: off,
    on: on,
    once: once,
    openStdin: openStdin,
    permission: permission,
    pid: pid,
    ppid: ppid,
    prependListener: prependListener,
    prependOnceListener: prependOnceListener,
    rawListeners: rawListeners,
    reallyExit: reallyExit,

    release: release,
    removeAllListeners: removeAllListeners,
    removeListener: removeListener,
    report: report,
    resourceUsage: resourceUsage,
    send: send,
    setegid: setegid,
    seteuid: seteuid,
    setgid: setgid,
    setgroups: setgroups,
    setMaxListeners: setMaxListeners,
    setSourceMapsEnabled: setSourceMapsEnabled,
    setuid: setuid,
    setUncaughtExceptionCaptureCallback: setUncaughtExceptionCaptureCallback,
    sourceMapsEnabled: sourceMapsEnabled,
    stderr: stderr,
    stdin: stdin,
    stdout: stdout,
    throwDeprecation: throwDeprecation,
    title: title,
    traceDeprecation: traceDeprecation,
    umask: umask,

    uptime: uptime,
    version: version,
    versions: versions,
  } = unenvProcess,
  process_default = {
    abort: abort,
    addListener: addListener,
    allowedNodeEnvironmentFlags: allowedNodeEnvironmentFlags,
    hasUncaughtExceptionCaptureCallback: hasUncaughtExceptionCaptureCallback,
    setUncaughtExceptionCaptureCallback: setUncaughtExceptionCaptureCallback,
    loadEnvFile: loadEnvFile,
    sourceMapsEnabled: sourceMapsEnabled,
    arch: arch,
    argv: argv,
    argv0: argv0,
    chdir: chdir,
    config: config,
    connected: connected,
    constrainedMemory: constrainedMemory,
    availableMemory: availableMemory,
    cpuUsage: cpuUsage,
    cwd: cwd,
    debugPort: debugPort,
    dlopen: dlopen,
    disconnect: disconnect,
    emit: emit,
    emitWarning: emitWarning,
    env: env,
    eventNames: eventNames,
    execArgv: execArgv,
    execPath: execPath,
    exit: exit,
    finalization: finalization,
    features: features,
    getBuiltinModule: getBuiltinModule,
    getActiveResourcesInfo: getActiveResourcesInfo,
    getMaxListeners: getMaxListeners,
    hrtime: hrtime3,
    kill: kill,
    listeners: listeners,
    listenerCount: listenerCount,
    memoryUsage: memoryUsage,
    nextTick: nextTick,
    on: on,
    off: off,
    once: once,
    pid: pid,
    platform: platform,
    ppid: ppid,
    prependListener: prependListener,
    prependOnceListener: prependOnceListener,
    rawListeners: rawListeners,
    release: release,
    removeAllListeners: removeAllListeners,
    removeListener: removeListener,
    report: report,
    resourceUsage: resourceUsage,
    setMaxListeners: setMaxListeners,
    setSourceMapsEnabled: setSourceMapsEnabled,
    stderr: stderr,
    stdin: stdin,
    stdout: stdout,
    title: title,
    throwDeprecation: throwDeprecation,
    traceDeprecation: traceDeprecation,
    umask: umask,
    uptime: uptime,
    version: version,
    versions: versions,
    domain: domain,
    initgroups: initgroups,
    moduleLoadList: moduleLoadList,
    reallyExit: reallyExit,
    openStdin: openStdin,
    assert: assert2,
    binding: binding,
    send: send,
    exitCode: exitCode,
    channel: channel,
    getegid: getegid,
    geteuid: geteuid,
    getgid: getgid,
    getgroups: getgroups,
    getuid: getuid,
    setegid: setegid,
    seteuid: seteuid,
    setgid: setgid,
    setgroups: setgroups,
    setuid: setuid,
    permission: permission,
    mainModule: mainModule,
    _events: _events,
    _eventsCount: _eventsCount,
    _exiting: _exiting,
    _maxListeners: _maxListeners,
    _debugEnd: _debugEnd,
    _debugProcess: _debugProcess,
    _fatalException: _fatalException,
    _getActiveHandles: _getActiveHandles,
    _getActiveRequests: _getActiveRequests,
    _kill: _kill,
    _preload_modules: _preload_modules,
    _rawDebug: _rawDebug,
    _startProfilerIdleNotifier: _startProfilerIdleNotifier,
    _stopProfilerIdleNotifier: _stopProfilerIdleNotifier,
    _tickCallback: _tickCallback,
    _disconnect: _disconnect,
    _handleQueue: _handleQueue,
    _pendingMessage: _pendingMessage,
    _channel: _channel,
    _send: _send,
    _linkedBinding: _linkedBinding,
  };
globalThis.process = process_default;
import { connect as Wa } from "cloudflare:sockets";
var N = "2.7.0",
  It = "God",
  fr = {
    blue: { fa: "آبی اقیانوسی" },
    purple: { fa: "بنفش کهکشانی" },
    emerald: { fa: "سبز زمردی" },
    sunset: { fa: "نارنجی غروب" },
    rose: { fa: "رز گلد" },
    cyan: { fa: "فیروزه‌ای" },
    gold: { fa: "طلایی سلطنتی" },
    rainbow: { fa: "رنگین‌کمان جادویی" },
  };
function Yt(p1) {
  let v1 = String(((v2 = p1), v2 || ""))
    .trim()
    .toLowerCase();
  var v2;
  return fr[v1] ? v1 : "";
}
var mt = "panel_settings",
  kt = "panel_users",
  he = ["proxyip.nl.cmliussss.net", "178.62.206.22", "46.30.41.73", "185.130.224.105", "proxyip.cmliussss.net", "proxyip.sg.cmliussss.net"],
  gr = ["proxyip.nl.cmliussss.net", "178.62.206.22", "46.30.41.73", "185.130.224.105"],
  be = ["104.21.66.69", "172.64.147.22", "162.159.135.42", "104.19.192.41"],
  z = "https://t.me/godp_panel",
  Zt = {
    mci: { fa: "همراه اول" },
    irancell: { fa: "ایرانسل" },
    rightel: { fa: "رایتل" },
    mkb: { fa: "مخابرات" },
    fiber: { fa: "فیبر نوری" },
    modem: { fa: "مودم TD-LTE" },
  };
function Jt(p2) {
  let v4 = String(((v5 = p2), v5 || ""))
    .trim()
    .toLowerCase();
  var v5;
  return Zt[v4] ? v4 : "";
}
var te = {
  chrome: { fa: "کروم (Chrome)" },
  firefox: { fa: "فایرفاکس (Firefox)" },
  safari: { fa: "سافاری (Safari)" },
  ios: { fa: "آیفون (iOS)" },
  android: { fa: "اندروید (Android)" },
  edge: { fa: "اج (Edge)" },
  random: { fa: "تصادفی (Random)" },
};
function dt(p3) {
  let v6 = ((v7 = String), (v8 = p3 || ""), v7(v8)).trim().toLowerCase();
  var v7, v8;
  return te[v6] ? v6 : "chrome";
}
var ft = new TextEncoder();
function _t(p4) {
  const f1 = function (p5, p6) {
    return p5 < p6;
  };
  let v9 = "";
  for (let v10 = 0; f1(v10, p4.length); v10++) v9 += p4[v10].toString(16).padStart(2, "0");
  return v9;
}
function br(p7) {
  const f2 = function (p8, p9) {
      return p8 + p9;
    },
    f3 = function (p10, p11) {
      return p10 + p11;
    };
  let v11 = _t(p7);
  return f2(f3(f2(f3(v11.slice(0, 8) + "-" + v11.slice(8, 12), "-"), v11.slice(12, 16)) + "-", v11.slice(16, 20)), "-") + v11.slice(20, 32);
}
function vr(p12, p13) {
  let v12 = new Uint8Array(p12.length + p13.length);
  return (v12.set(p12, 0), v12.set(p13, p12.length), v12);
}
function pt(p14) {
  let v15 = new Uint8Array(p14 || 16);
  return (crypto.getRandomValues(v15), _t(v15));
}
function g(p15, p16, p17) {
  let v18 = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
  return (p17 && Object.assign(v18, p17), new Response(JSON.stringify(p15), { status: p16 || 200, headers: v18 }));
}
function ve(p20) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(p20);
}
function me(p21) {
  const f4 = function (p22, p23) {
    return p22 > p23;
  };
  if (!p21) return { h: "", p: null };
  if (f4(p21.indexOf("::"), -1)) return { h: p21, p: null };
  let v19 = p21.lastIndexOf(":");
  return f4(v19, -1) && /^\d+$/.test(p21.slice(v19 + 1)) ? { h: p21.slice(0, v19), p: +p21.slice(v19 + 1) } : { h: p21, p: null };
}
function Y(p26) {
  return ((v20 = p26), v20 || "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+.*$/, "");
  var v20;
}
async function F(p27) {
  try {
    return await p27.json();
  } catch {
    return {};
  }
}
function Nt(p28) {
  return new Promise(function (p29) {
    setTimeout(p29, p28);
  });
}
function xe(p30) {
  const v21_XBRsZ = function (p37, p38) {
    return p37 - p38;
  };
  p30 = +p30 || 0;
  let v22 = ["B", "KB", "MB", "GB", "TB", "PB"],
    v23 = 0;
  for (; Math.abs(p30) >= 1024 && v23 < v21_XBRsZ(v22.length, 1);) ((p30 /= 1024), v23++);
  return (v23 === 0 ? p30 : p30.toFixed(2)) + " " + v22[v23];
}
function Ot(p43) {
  const v24_ADSqz = function (p56, p57) {
    return p56 * p57;
  };
  let v25 = (p43 || "").split(".");
  if (4 !== v25.length) return null;
  let v26 = 0;
  for (let v27 = 0; v27 < 4; v27++) {
    let v28 = +v25[v27];
    if (!(v28 >= 0 && v28 <= 255)) return null;
    v26 = v24_ADSqz(v26, 256) + v28;
  }
  return v26 >>> 0;
}
function ee(p60) {
  const f6 = function (p61, p62) {
      return p61(p62);
    },
    f7 = function (p63, p64, p65) {
      return p63(p64, p65);
    };
  if (((p60 = (p60 || "").toLowerCase()).includes("%") && (p60 = p60.split("%")[0]), !p60.includes(":"))) return null;
  let v29 = p60.includes("::"),
    v30 = [],
    v31 = [];
  if (v29) {
    let v36 = p60.split("::");
    if (v36.length > 2) return null;
    ((v30 = v36[0] ? v36[0].split(":") : []), (v31 = v36[1] ? v36[1].split(":") : []));
  }
  let v32,
    f8 = function (p66) {
      if (p66.length && p66[p66.length - 1].includes(".")) {
        let v41 = Ot(p66[((v39 = p66.length), v39 - 1)]);
        if (null === v41) return null;
        (p66 = p66.slice(0, -1)).push((65535 & ((v37 = v41), v37 >>> 16)).toString(16), (65535 & v41).toString(16));
      }
      var v37, v39;
      return p66;
    };
  if (((v30 = f8(v30)), (v31 = f8(v31)), null === v30 || null === v31)) return null;
  if (v29) {
    let v42 = 8 - v30.length - v31.length;
    if (v42 < 1) return null;
    v32 = v30.concat(Array(v42).fill("0"), v31);
  } else {
    if (8 !== v30.length) return null;
    v32 = v30;
  }
  let v35 = 0x0n;
  for (let v43 = 0; v43 < v32.length; v43++) {
    let v44 = v32[v43];
    if (!/^[0-9a-f]{1,4}$/.test(v44)) return null;
    v35 = (v35 << 0x10n) | f6(BigInt, f7(parseInt, v44, 16));
  }
  return v35;
}
new TextDecoder();
var yr =
  "162.158.0.0/15 172.64.0.0/13 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 131.0.72.0/22 104.16.0.0/13 104.24.0.0/14"
    .split(" ")
    .map(function (p67) {
      let v45 = p67.split("/");
      return [Ot(v45[0]), 32 - +v45[1]];
    });
function re(p68) {
  const f9 = function (p69, p70) {
    return p69 >>> p70;
  };
  return yr.some(function (p71) {
    return f9(p68, p71[1]) === f9(p71[0], p71[1]);
  });
}
var wr = ["2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32", "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32"].map(
  function (p72) {
    let v46 = p72.split("/"),
      v47 = BigInt(128 - +v46[1]);
    var v50, v51;
    return [((v50 = ee), (v51 = v46[0]), v50(v51) >> v47), v47];
  },
);
function ye(p73) {
  return p73 >> 0x20n == 0xffffn
    ? re(Number(0xffffffffn & p73))
    : wr.some(function (p74) {
        return p73 >> p74[1] === p74[0];
      });
}
var Bt = new Map();
function _r(p75) {
  const f10 = function (p76, p77) {
    return p76 + p77;
  };
  if (p75.length < 24) return { need: 24 };
  let v54 = 18 + p75[17];
  if (p75.length < f10(v54, 3)) return { need: v54 + 3 };
  let v55,
    v56,
    v57 = p75[v54],
    v58 = (p75[f10(v54, 1)] << 8) | p75[f10(v54, 2)],
    v59 = v54 + 3,
    v60 = p75[v59];
  if (1 === v60) v55 = 4;
  else if (2 === v60) {
    if (p75.length < v59 + 2) return { need: v59 + 2 };
    v55 = p75[v59 + 1];
  } else if (3 === v60) v55 = 16;
  else throw new Error("bad atyp");
  let v61 = v59 + 1 + (2 === v60 ? 1 : 0),
    v62 = v61 + v55;
  return p75.length < v62
    ? { need: v62 }
    : (1 === v60 && (v56 = Array.from(p75.slice(v61, v61 + 4)).join(".")),
      2 === v60 && (v56 = new TextDecoder().decode(p75.slice(v61, v61 + v55))),
      3 === v60 &&
        (v56 = (function (p86, p87) {
          const v663 = [];
          for (let v664 = 0; v664 < 8; v664++) v663.push(((p86[p87 + 2 * v664] << 8) | p86[p87 + 2 * v664 + 1]).toString(16));
          let v665 = 0,
            v666 = 0,
            v667 = -1,
            v668 = 0;
          for (let v669 = 0; v669 < 8; v669++) {
            if ("0" === v663[v669]) {
              if (v667 < 0) v667 = v669;
              v668++;
              if (v668 > v666) (v666 = v668), (v665 = v667);
            } else (v667 = -1), (v668 = 0);
          }
          return v666 >= 2 ? v663.slice(0, v665).join(":") + "::" + v663.slice(v665 + v666).join(":") : v663.join(":");
        })(p75, v61)),
      { uuid: br(p75.slice(1, 17)), cmd: v57, port: v58, address: v56, headerLen: v62 });
}
function we(p78, p79) {
  const v63 = {};
  ((v63.hostname = p78.h), (v63.port = p78.p || p79));
  let v64 = Wa(v63);
  return v64.opened
    .then(function () {
      return v64;
    })
    .catch(function (p80) {
      try {
        v64.close();
      } catch {}
      throw p80;
    });
}
function _godSelfHeal(primary, makeFallback, port) {
  try {
    const _TLS_PORT = { 443: 1, 8443: 1 };
    let downCtl = null;
    const downReadable = new ReadableStream({
      start(c) {
        downCtl = c;
      },
    });
    const upTs = new TransformStream();
    let active = primary,
      activeW = null,
      gotDown = 0,
      firstByte = false,
      buffered = [],
      switching = false,
      dead = false,
      tried = false,
      downR = null;
    const exposed = {
      opened: primary.opened,
      readable: downReadable,
      writable: upTs.writable,
      close: async function () {
        dead = true;
        try {
          if (downR) downR.cancel();
        } catch {}
        try {
          await active.close();
        } catch {}
      },
    };
    async function switchToFallback() {
      if (switching || firstByte || dead || tried) return;
      tried = true;
      switching = true;
      try {
        if (downR) downR.cancel();
      } catch {}
      try {
        await active.close();
      } catch {}
      try {
        activeW = null;
        const fb = await makeFallback();
        active = fb;
        activeW = active.writable.getWriter();
        for (const b of buffered) await activeW.write(b);
      } catch (e) {
        switching = false;
        return;
      }
      switching = false;
      pumpDown();
    }
    async function pumpDown() {
      try {
        const r = active.readable.getReader();
        downR = r;
        for (;;) {
          const res = await r.read();
          if (res.done) {
            if (gotDown === 0 && !firstByte && !dead) await switchToFallback();
            else {
              try {
                downCtl.close();
              } catch {}
            }
            break;
          }
          if (res.value && res.value.length) {
            if (gotDown === 0 && _TLS_PORT[port] && res.value[0] !== 0x16) {
              await switchToFallback();
              return;
            }
            gotDown += res.value.length;
            if (!firstByte) {
              firstByte = true;
              buffered.length = 0;
            }
            downCtl.enqueue(res.value);
          }
        }
      } catch (e) {}
    }
    pumpDown();
    (async function () {
      const t0 = Date.now();
      while (!dead && !firstByte && !switching && gotDown === 0 && Date.now() - t0 < 2500) await Nt(120);
      if (!dead && !firstByte && gotDown === 0) await switchToFallback();
    })();
    (async function () {
      try {
        const r = upTs.readable.getReader();
        for (;;) {
          const res = await r.read();
          if (res.done) break;
          if (!res.value || !res.value.length) continue;
          if (switching || !firstByte) buffered.push(res.value);
          if (switching) continue;
          try {
            if (!activeW) activeW = active.writable.getWriter();
            await activeW.write(res.value);
          } catch (e) {
            if (firstByte) {
              dead = true;
              break;
            }
            await switchToFallback();
            while (switching) await Nt(80);
          }
        }
      } catch (e) {}
    })();
    return exposed;
  } catch (e) {
    return primary;
  }
}
function ke(p81, p82) {
  return new Promise(function (p83, p84) {
    {
      let v65 = p81.length,
        v66 = !1,
        v67 = [];
      if (!v65) return void p84(new Error("no candidates"));
      p81.forEach(function (p87) {
        const f12 = function (p88, p89) {
          return p88 + p89;
        };
        var v70, v71, v72;
        ((v70 = we), (v71 = p87), (v72 = p82), v70(v71, v72))
          .then(function (p94) {
            if (v66)
              try {
                p94.close();
              } catch {}
            else ((v66 = !0), p83(p94));
          })
          .catch(function (p95) {
            (v67.push(f12(f12(p87.h, "("), (p95 && p95.message) || p95) + ")"),
              0 === --v65 && !v66 && ((v66 = !0), p84(new Error("connect failed: " + v67.join(" | ")))));
          });
      });
    }
  });
}
function Mr(p96) {
  let v73 = "";
  for (let v74 = 0; v74 < p96.length; v74++) v73 += String.fromCharCode(p96[v74]);
  return btoa(v73).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
var Lt = new Map(),
  Q = new Map(),
  _e = new Map(),
  Ct = new Map(),
  jt = new Map();
function qt(p97, p98, p99) {
  let v75 = Q.get(p97);
  (v75 || ((v75 = { up: 0, down: 0 }), Q.set(p97, v75)), (v75.up += p98), (v75.down += p99));
}
function Ut(p100) {
  return "usage_" + p100;
}
function Ce(p103) {
  (Q.set(p103, { up: 0, down: 0 }), Ct.delete(p103), jt.delete(p103));
}
async function nt(p104, p105, p106) {
  let v77 = (function (p107) {
    let v83 = Q.get(p107);
    const v84 = { up: (v83 && v83.up) || 0 };
    return ((v84.down = (v83 && v83.down) || 0), v84);
  })(p105);
  const v78 = { up: v77.up };
  if (((v78.down = v77.down), !p104.KV)) return v78;
  let v79 = Date.now(),
    v80 = Ct.get(p105);
  if (!p106 && v80 && v79 - v80.t < 3e4) return { up: v80.v.up + v77.up, down: v80.v.down + v77.down, f: v80.v.f || 0 };
  try {
    {
      E("r");
      let v85 = await p104.KV.get(Ut(p105), "json"),
        v86 = { up: (v85 && v85.up) || 0, down: (v85 && v85.down) || 0, f: (v85 && v85.f) || 0 };
      const v87 = { v: v86, t: v79 };
      return (Ct.set(p105, v87), { up: v86.up + v77.up, down: v86.down + v77.down, f: v86.f });
    }
  } catch {
    return v80 ? { up: v80.v.up + v77.up, down: v80.v.down + v77.down } : { up: v77.up, down: v77.down };
  }
}
function At(p108, p109, p110) {
  const f15 = function (p111, p112) {
      return p111 - p112;
    },
    f16 = function (p113, p114) {
      return p113(p114);
    },
    f17 = function (p115, p116) {
      return p115 * p116;
    };
  let v88 = Q.get(p109);
  if (!v88 || (!v88.up && !v88.down)) return Promise.resolve();
  let v89 = Date.now(),
    v90 = v88.up + v88.down > 10485760,
    v91 = p110 ? 6e5 : v90 ? 9e5 : 18e5;
  if (v89 - (jt.get(p109) || 0) < v91) return Promise.resolve();
  (jt.set(p109, v89), Q.set(p109, { up: 0, down: 0 }));
  let v94 = v88.up,
    v95 = v88.down;
  if (!p108.KV) return Promise.resolve();
  let v96 = (_e.get(p109) || Promise.resolve()).then(async function () {
    for (let v97 = 0; v97 < 3; v97++)
      try {
        let v98 = await nt(p108, p109, !0);
        if (v98.f && f15(Date.now(), v98.f) < 6e5) {
          let v100 = Q.get(p109) || { up: 0, down: 0 };
          return (
            (v100.up += v94),
            (v100.down += v95),
            Q.set(p109, v100),
            void Ct.set(p109, { v: { up: v98.up, down: v98.down, f: v98.f }, t: Date.now() })
          );
        }
        let v99 = { up: v98.up + v94, down: v98.down + v95, f: Date.now() };
        return (
          await ie(p108, f16(Ut, p109), JSON.stringify(v99), 2),
          void Ct.set(p109, { v: { up: v99.up, down: v99.down, f: v99.f }, t: Date.now() })
        );
      } catch (e1) {
        if (2 === v97) {
          let v101 = Q.get(p109) || { up: 0, down: 0 };
          ((v101.up += v94),
            (v101.down += v95),
            Q.set(p109, v101),
            jt.set(p109, 0),
            console.log("[god] usage flush err " + ((e1 && e1.message) || e1)));
        } else await Nt(f17(400, v97 + 1));
      }
  });
  return (_e.set(p109, v96), v96);
}
var it = 0,
  ae = 0;
function ne(p117) {
  let v102 = String((p117 && p117.message) || p117 || "");
  return v102.indexOf("10048") >= 0 || /usage limit/i.test(v102) || /limit exceeded/i.test(v102);
}
function R(p118) {
  ne(p118) && ((ae = Date.now()), (it = Math.max(it, Date.now() + 12e4)));
}
async function st(p119, p120, p121) {
  const f18 = function (p122, p123) {
    return p122 - p123;
  };
  if (Date.now() < it) return { ok: !1, err: "10048 KV daily usage limit exceeded (cached)" };
  E("r");
  let v103 = p121 || 2;
  for (let v104 = 0; v104 < v103; v104++)
    try {
      return { ok: !0, v: await p119.KV.get(p120, "json") };
    } catch (e2) {
      if (ne(e2)) return ((it = Date.now() + 12e4), { ok: !1, err: (e2 && e2.message) || String(e2) });
      if (v104 === f18(v103, 1)) return { ok: !1, err: (e2 && e2.message) || String(e2) };
      await Nt(300);
    }
}
async function ie(p124, p125, p126, p127) {
  const f19 = function (p128, p129) {
      return p128 * p129;
    },
    f20 = function (p130, p131) {
      return p130 + p131;
    };
  if (Date.now() < it) throw new Error("10048 KV daily usage limit exceeded (cached)");
  E("w");
  let v105,
    v106 = p127 || 4;
  for (let v107 = 0; v107 < v106; v107++)
    try {
      return (await p124.KV.put(p125, p126), (it = 0), (ae = 0), !0);
    } catch (e3) {
      if (((v105 = e3), ne(e3))) throw ((ae = Date.now()), (it = Date.now() + 12e4), v105);
      v107 < v106 - 1 && (await Nt(f19(350, f20(v107, 1))));
    }
  throw v105;
}
function J(p132) {
  let v108 = String((p132 && p132.message) || p132 || "");
  return v108.indexOf("10048") >= 0 || /usage limit/i.test(v108) || /limit exceeded/i.test(v108)
    ? "سهمیه نوشتن KV امروز واقعاً تمام شده (۱٬۰۰۰ نوشتن/روز — پلن رایگان؛ شمارش دقیق کلادفلر). بعد از ریست ۰۰:۰۰ UTC (۰۳:۳۰ بامداد به وقت تهران) دوباره امتحان کنید — تا آن موقع خواندن، اشتراک و تانل سالم کار می‌کنند"
    : v108.indexOf("KV_NOT_BOUND") >= 0
      ? "فضای KV متصل نیست"
      : "ذخیره‌سازی ناموفق: " + v108.slice(0, 90);
}
var wt = "panel_stats",
  L = { req: 0, reads: 0, writes: 0, dels: 0 },
  Me = 0,
  ue = !1,
  dr = null,
  Za = 0,
  pr = !1;
function E(p133) {
  "r" === p133 ? L.reads++ : "w" === p133 ? L.writes++ : L.dels++;
}
function St(p138) {
  return new Date(p138 || Date.now()).toISOString().slice(0, 10);
}
function Gr(p139) {
  const f21 = function (p140, p141) {
    return p140 + p141;
  };
  let v110 = p139 || Date.now();
  return Math.max(0, f21(Date.parse(f21(St(v110), "T00:00:00.000Z")), 864e5) - v110);
}
var Et = null,
  Ja = -6e5,
  tn = 0;
function Te(p142) {
  L.reads += p142;
}
function Be(p143, p144, p145) {
  const f22 = function (p146, p147) {
    return p146 + p147;
  };
  if (p143.CF_STATS_TOKEN && p143.CF_ACCOUNT_ID) return;
  let v111 = f22(f22(L.req, L.reads), L.writes) + L.dels;
  if (!v111 || ue || !p143.KV) return;
  let v112 = Date.now();
  if (v111 < 50 && v112 - Me < (p145 || 48e4)) return;
  ue = !0;
  let v114 = (async function (p148) {
    if (!p148.KV) return ((L.req = 0), (L.reads = 0), (L.writes = 0), void (L.dels = 0));
    let v115 = St();
    E("r");
    let v116 = null;
    try {
      v116 = await p148.KV.get(wt, "json");
    } catch {}
    const v117 = { v: 1 };
    if (
      ((v117.d = v115),
      (v117.req = 0),
      (v117.reads = 0),
      (v117.writes = 0),
      (v117.dels = 0),
      (v117.hist = []),
      (!v116 || "object" != typeof v116 || Array.isArray(v116)) && (v116 = v117),
      v116.d !== v115)
    ) {
      let v118 = Array.isArray(v116.hist) ? v116.hist.slice() : [];
      for ((v116.req || 0) > 0 && v118.push({ d: v116.d, req: v116.req || 0 }); v118.length > 7;) v118.shift();
      ((v116.d = v115), (v116.req = 0), (v116.reads = 0), (v116.writes = 0), (v116.dels = 0), (v116.hist = v118));
    }
    if (
      ((v116.req = (v116.req || 0) + L.req),
      (v116.reads = (v116.reads || 0) + L.reads),
      (v116.writes = (v116.writes || 0) + L.writes),
      (v116.dels = (v116.dels || 0) + L.dels),
      (L.req = 0),
      (L.reads = 0),
      (L.writes = 0),
      (L.dels = 0),
      (Me = Date.now()),
      !((v116.writes || 0) >= 850))
    )
      try {
        (await p148.KV.put(wt, JSON.stringify(v116)), E("w"));
      } catch (e4) {
        R(e4);
      }
  })(p143)
    .catch(function () {})
    .then(function () {
      ue = !1;
    });
  try {
    p144.waitUntil(v114);
  } catch {
    ue = !1;
  }
}
var xt = new Map(),
  ot = new Map(),
  gt = new Map();
function Zr(p149) {
  return ot.get(p149) || 0;
}
function oe(p150) {
  if (!p150) return "";
  let v119 = String(p150).slice(0, 45);
  if (v119.indexOf(":") < 0) return v119;
  let v120 = v119.split("::"),
    v121 = v120[0] ? v120[0].split(":") : [],
    v122 = v120.length > 1 && v120[1] ? v120[1].split(":") : [],
    v123 = 8 - v121.length - v122.length,
    v124 = v121.concat(new Array(Math.max(0, v123)).fill("0"), v122);
  if (8 === v124.length) {
    let v127 = v124.slice(0, 4).join(":");
    if (v127) return "v6:" + v127;
  }
  return "v6:" + v119;
}
function Ae(p151, p152) {
  let v128 = oe(p152);
  if (!v128) return;
  let v129 = gt.get(p151);
  if ((v129 || ((v129 = new Map()), gt.set(p151, v129)), !v129.has(v128) && v129.size >= 64)) {
    let v130 = null,
      v131 = 1 / 0;
    for (let [v132, v133] of v129) v133 < v131 && ((v131 = v133), (v130 = v132));
    v130 && v129.delete(v130);
  }
  v129.set(v128, Date.now());
}
function ta(p153) {
  const v134_FEYnB = function (p156, p157) {
    return p156 - p157;
  };
  let v135 = gt.get(p153);
  if (!v135) return 0;
  let v136 = Date.now(),
    v137 = 0;
  for (let v138 of v135.values()) v134_FEYnB(v136, v138) <= 95e3 && v137++;
  return v137;
}
var Kt = null;
function ht(p158) {
  try {
    if (p158 && p158.LIVECTR) return ((Kt ||= p158.LIVECTR.idFromName("g")), p158.LIVECTR.get(Kt));
  } catch {}
  return null;
}
var Ft = 0,
  fe = null;
async function Mt(p159) {
  let v139 = ht(p159);
  if (v139) {
    let v144 = Date.now();
    if (fe && v144 - Ft < 2e3) return fe;
    try {
      {
        let v145 = await (await v139.fetch("https://do/snapshot")).json();
        if (v145 && "object" == typeof v145 && v145.c && v145.p) return ((fe = v145), (Ft = v144), v145);
        if (v145 && "object" == typeof v145) {
          let v146 = {};
          for (let v148 in v145) "number" == typeof v145[v148] && (v146[v148] = v145[v148]);
          let v147 = { c: v146, p: Object.assign({}, v146) };
          return ((fe = v147), (Ft = v144), v147);
        }
      }
    } catch {}
  }
  let v140 = Date.now(),
    v141 = (function () {
      let v151 = {};
      return (
        ot.forEach(function (p162, p163) {
          v151[p163] = p162;
        }),
        v151
      );
    })(),
    v142 = {};
  for (let [v152, v153] of gt) {
    let v154 = 0;
    for (let v155 of v153.values()) v140 - v155 <= 95e3 && v154++;
    v154 ? (v142[v152] = v154) : gt.delete(v152);
  }
  const v143 = { c: v141 };
  return ((v143.p = v142), v143);
}
function Re(p215, p216) {
  return p215
    ? !1 === p215.enabled
      ? "user disabled"
      : p215.expiry && Date.now() >= p215.expiry
        ? "user expired"
        : Array.isArray(p215.ports) && p215.ports.length && void 0 !== p216 && p215.ports.indexOf(p216) < 0
          ? "port " + p216 + " not allowed"
          : null
    : "auth";
}
var G =
    "data:image/webp;base64,UklGRmIuAABXRUJQVlA4IFYuAACwkQCdASoAAQABPm0wk0akIyGhrBkqcIANiWxu3VyNr+siSpYv8X/bPuC90nfx1H5VPR/nK/43q2/WfsEfsv00P3Q9Tn7j/uB7vv/F/Z33W/2//fewJ/W/9F///a7/8nsff5X/rewf+8Hp0+yT/cf/B6Wf///83uAf+31AP/HfSXj30r+f/u/7pf4r3S89fX7qQfI/vf/B/w3pj4C/KzUI/Lf6V/v+Abt56Bfv9+H77jVQ8Q+wD/OP7L/2fYj/ieGH9y/3f7Z/AD/Sf8n/5P9F7tP99/9P9b6Ev0n/Vf/L3Cf59/eP2D9uv2Z+ix+8LRd0SUmmDJ0udOYsEnuJOsZ+ah3yf/lAsT/xGF/f+G6ROFQUIQlbPJuqQveq+SNSeyUFyX7/O0z08f+M1RBGHKCkWEfmv/i9+eOdrMLlpWrWE2bufWc+eR2gNcDrPM7kBkf4i0F+oIVcdvh+8mwHOiYSnkTAqMhiRFjmk8i1ndqux57vwNdET9taO7rzHV2n6vnhJ25+gVssvmqgHHhJ0GhZzxFfpuTe+H/CjhDbUr9roUBHk+IfGHQmFlrthC6eDGW8HcFMYtFjNrV/UXVSVhaj9s0eijCAXHsbpEHP34vR3F5glHEHXkV/TcqtiYgWPQhZJYYnb3XG9zBUq6TfW2JWWPnUppr06leNWSz+OgE2w7rmgDr0R8WcqDTY511OYRHssmn8h77X+bnTS2SipD5OL6ldT3D/FNrYmH5ulXJWQzScdg88FVkdaG1zuRPsvfhzNPGOoay5EJVMA5EGdluxIm1UpaIbyyvnzNO90b3M4EDELt4x4ZLof+eRnjfFvudfJnokZmC1CmGvVY2DLH+6YdmcbTjUpJFLSbS2/q2OZSuf/pvowikmy0QV+umtStf4+ffbGlOCutjJGnX5lYa1t14VW4ctPQY23C3/7vppodeU+5uaID2/ZWt+5ECUvg5C0TLs9fSFnztN1P4tcOnjC3kIMiYUWM9OGTpCy+HCfo2UJDm4XwRAzD/ncrOPHMxdFzSq4evdYm+Sg+1ymAfuL1z1stFe3A2O6UH7P7d1ypK5tmXEEMsnaT3V7aoB/86CY2PNZGqi2rAPLePrbfJZv14nFH/U2l3sk+B7EgNoAasHCdYBVUlEUQIVogC8mQ8IvaQesxMSofMZhSJKSfqukZNbsosKxWimyRKZ5q5yUR0QyBpDE8vRtNPMlTbzAxIPiYwag5Gw76R2hEgsKOGN7vcS5SfzYsYg9U7+SGJChKngu/tgwekpQLOrlu4h6pdh3uVbMkadjMa/r0110RBFCw9zzWazas5QwAlGR/rqkq5g0D5pQZYpQrukxqKKLxm/KEqwxnWCIqIgdx6fLT2BtHby/lXn+KLQvPssjKyVHd/QeCmlrB5emcAWhgS0PSG1qflRqp/C6P+mZYLsTZ/wytOYoIm/eujN8boZ/CfLOYwRiv8KGIjRr6IBGWr5HyhzvX7cfrd2LwtXaJ8vudH5QxxGAxe+9suTX2y7D3nnuZz9iK7D22F9AQyuHwpQwr11r2lJ8SBn4NgKbloDOr919fSoHh8AAP7+R4BawlB8CoQRuGxfPTj3JrPo0KAUFLUAANZB+/aS0y3twqZjhtDAFaVNBwrZlweEuUhRI6klLmj4C6und1SJURlK7zdMqvu7NqqWTy9zKAOOCrqV/YokCtKedlosfleX/EOkGOiKEmbnssRV51e3lSHlBXf155PFXUaU36BH1qLjuQ2r5hT3dON2eAHUxBYmZS0uLFvFB00L5ktYdgDxpm3BPu7aujg3CQW7MHcHNA6w7hHwMtEB5+XKU0Li1Hlpl2IhLGN8KBQ6fuc2hBpvfTj/T4ty1EXkaRetTh+WPBrynfU1gl9KZTCnLLl2/oef6+kZAmGUYXXrKCbzKiJa4jSf9K+940LyXaGewBRz/4Q+hPZoSNRjwt+DEQ8NDApurV48QuGepiKdaRLXEPsGxDP3Oq0D4SifXKxD9TUPHZRAL/DerjRYItrczt5iIEPFLOcCHTMCNH+CLztc8GjdJ6ZkW5nYrR7Yl+KsoKzJ+kjzEwS6uL/P7PzGGL6WZIs5DLAC6B/wSMO5NH4uk61um7sfjo4MTlPY/vaR8HQgLwisLkPoIwSBzaTaS/8ifzkuGoPYchmw0fz5Ch3kplH+CGLr6GPqxaxO4hKMJ+Mky7Q1gO6f4H39wOhKTVim8uGgh2K0VaW9H0N376gligNGZK7VOGbkTgoMWneTaJ1EIHCJOG6V3SJ4Nfjcgd3LIP7A8ipvhTLnPF2K4OqU2G3foVFuM2okBCWTjW4BTGTJCxeXJC1+tCnxKOywD8r84JpJ6kpB4jXa29mPwnUIzANupQld97zeUn67OaMnIQwCz3fIgxGzr6A6gqkujWwdgp/9ujiWksMiS/jdOs6RggAZe7Sn2HD/eN9oMFYTo/Ybnz7OB1HqRbf1gkEzB6S+8M5++Wj2o3dUB2LW7gQOGkIMiVMJjowhL8fk3cRHMHtqbj0FM9s30WgcDrG5/MuhycgcslBIkKp+9dLx7J1nTnJRRP21iPQnISR4r0buOJZEu0vlpWpRiCnbAL+tR7uai5tFK+azLRBCCsJ86uPpNes+QJt5M20lhBQ6Z7df3W+bh4C/MkTU2RVzvDOnDW8ZXRnSYhF421c23GitYfvsTna/t0QaOhV140Szj018BoDt5YDhf1PDQ2jCL3TayXH1A+TN+hJb/ruo2kyYvYfwJ6K7cN2J7b8LALcpFX+95TL68voZ4n/NMMCYVRGijEA2myQPwgnbF/dkIuep+LFpCey3tjZzKG1fd8QA/inqw5wIyzAygj7aRA9KApLF8FpwYkDGjm/QkVR81+zcaRpaapLN+OrKt0B/rZQj/8CxqBPU9aSgoEwopvE1wBBwzhYd2h7cci+1DqEcu3zeX+JocOJ83K7NKHHrkkXaXQ2czCYi0voq+X+Jc/tvEQdwasVYGKz80LX95u9zcniuFJv6oXsVtBFwmfN+yGpO5/6tBpgteIawJncbnjQiOjkJFM62UtIF30DdIPQEoKOH+TMRqcQOffxbSxbXVOd7Mt1ZUco5tb5r1w8Q7ET7iSjnJlDfEuXpNk+UZAvEqT3ajFrKntgn9eltx2BScRKJDts6/L/jXy/N/3w6/Kv1cD9tW5R7RMcK8kK4/SeYITbBgWXcfa2ossYJ4/8m+B/Xiiv75M0EN4EUXFimmUT0qOJWgMpebRjjnnAVypcLznKyU9deK/LvqrxAvwy4bBDcxaDff/i0c91k8qY5wosAywRx+1/x5EvV12VTWtyje188NHp0O/Q51267LkuLz1A0Z/LPi5nsVnnUCGlGmsgsMk4a2R2h6H+zoPJMlXW4A+zHgb42dxzQHiqWzlK6KsKkTTzh5QwIuReptxzKDA0WLhgD+9puRg0jUO2dgrODP1LareyVQrxzUyVz6ukXC3Uy9wvV0jOZTlVkuei6UqShcreps6eArsDEFNxCUO6vYdG20Ffbn/WtiUhM7W3hvfk0eMV3ObHD0bo7zaair2jglDvOsbjZjLXCmMw98Cbjn2Fop25hpqkzL8h5BCnhrAd4qr94J6svy+nA2lsNYUTOFWJfjLdLo2dVZyqkCEsKJ7Gcur+uUwVg6HooYILogAkZfGNVlfZMEay76TwfkuVYafJqCHjL+uVNnJpHPhC3UdFdcb2m+C3nkeGRTTL88lAW0wWRyRqzm8PGvX8wHE0Gl6PWejbFoTwu9mquPzooisZeuq0TVRkAda4g+cNl/SedwvdGHj2BfMaVwVU/vy58nsv2gwvKP+zZgOUQyKkGunMkIZEDpaEBnIFZ+2FW86KSS6hNCyXM7jK+/rSHNddsb6f7SfJHFWEYvfoR12PIKz1fyxOp6l9d7AQFeIH3fP7lni2VVnMS0MI2rpalp3UGLUaafOYmSli98O2ymaK3niRyKkKbJ35MQ9sycu5Lf+gdEDi50OW73u51lnn4mnvyQx95xQlyN38mp8RMOqoT8e7b22fA5zkpP6sunrDFl5JqwZviJPJQcKKE2STB+lI+j7sHJPQxomB+05NMj0leqvJno8N+YGy51DSGOZsMCn0QqAaI4ThXXuJiAn+MY2JAlygKmRh8DN295/fep7hFW+YOnOGTzBPIRMjx+PwIwmbxw/W93yUhqaDlAxOFHdjlp1KsRnVt/RUZ4xhWRj+HRHZ7nzrdWnpGRyF/g/wstgB1eiPhqQf4tsULq9DpF/bmsDiuEK2jVzDOXl510sUG6kMHmULXiILNwukg5Rb+UcfEX2bBWJiB6nghfuw1/4Gkv0gfG2OoBb7zRntT6F36SjaX0YU6ifG5ck3sfhB+A7x7apAZJGLgkKAi6dhlBaIhyLtwKT7IE7G68zxfRkUWaTpFoaJtnPUxaNuAIjhwBWWXg6/r5hzi8M17vLPk4ZcyT0xgtVNLIS/JjwU3UXMR+KYOLgs+XV7YeGoJxAw1BYgjkLF3bMbktXmE8J99wL1obk3yQwg8AgM2PGTSD4kpFezd4EKPzD98OL/QIOdZDXRZTGqO1hNVQK3WmFWqaZyocpbTFPgSCZa9hfbTJRCWX91YzioWeBH84Zb3PhmBG9Rq0kBQsZw+6/BPc7NrDXLHnJmsxDmcXLmxU+vSaf8HXtQVwzf8C1P7NZVJHVVFEhDzmOi5z56GY6+SkDNtZEZh+EGNEaxShgsDGZF27ZSyRJUgaVDXOPdvKAQqxUoLSHTr+1re1ur0ry5Oq9+19vcGZs7m+zfLFJ2K6UU7AqVovTex9XZjtmUgN5OD6RC7+y0+n6sXSsFOj0MM5hBro6APYpK2YR0+9PYYpM5p1pLUNNsHGrz/+FzQvr+twLqmF54AO4jjYiqPzu9ScDNAPiG6h1ehv/kgo/4im8vimgo7BJx8BaWWCg/iOUXmBlGDjw7vHzRVG0sQRMJmOpUsXbxiWEtuK3+Z/AO6j5jWS/107W4WaMfH/aDrjRKaM4YlGXPbtzyS0ITJWjq9dHJYWX7IpfiiveAxNeABg4rJPBvdtt2ZnNnDBbKgoiHzpJBBmtkg9trlf4J7zBX99fMRRkS9VggPsvNLF6ldcvCVVXb1Bb1Wyoa5VQ4bKX0+OhuYoUqQpAF3iJou5dAeF3rehSJgM6dEiDiPLoTdFvce6pLN3+vzqyP97+6E5seTo/k5w7RnD6bN0CohwF4C70XEaOG3QZQWKdnAO9OYwqk/FSBZU/a5WjMj6X3Xq46NrpYfNlZ5jl++/MqoI00waY4t/WG0WrtasQCqMuQlMQXRWJJPgk+2Ql145HASJp61qHcCjEFcz4i4TjiTw4SfPL5RbMjhFPcUKl6XIQkuRlOAFJHaYyxScm0+IHmlVl4hIt+i16xIqbEtxzzGB6arWMVzfLcRtk5mUb1vguTsNtCjG8IM47UXzC4ATgtfFNNolbO9luLGXmQkkOxm3H06sQ3JKXB/FFCdPYrBjCaee1YDvxCvYvRLwEOWGqiCmvbaNKjVSZyKBDaapDTC4kRhMXK6LZDsmv7mM5Qmbikm5pvvo5vZOxGs3MNb2t0Zx3GrasF22/aW2a0f2TAlPQ6QwZbDnot1Iu0j+cI/YUiZvvZp6Oxjv/fnvCfLJaJmMThITqSXU2bA68t7qjEMRKFqS3TKYEgX1LDO3HFOBA21ncN2LwgwS63uapkH9IGJB5eJU4p91bF8cJf1r6oYGvQty4sU/QqlVzeVR9fJd/pJZgnIiN7CewKNH7Q8IYf9j68fTQxasFJjiEueTfh+cWzakKuCJrc2Ln7M1enM0O/Kehk8qjTwOKQfFGh/Tq2+jZBvkiraYMutxxnx1PZ0mbq3+WTncj9FRyDrzJAWMKMdJxSV8patco3oGGrVYe29luTrV6dxHxxaE7B6N75NzrKjOkxCvZ3DmFuXKFMHtRXnZSzIqKyGm01xIslDX5VcIcHgkLWM7KEaIVvMsJ1gPLPaiA6AurbJ4xZ0FWPqGijZ+2feSbfPiydYzSi9u8YVa3caX/YYXL+ovF9sGep9KI2+OOrH0fWAAXIjLzzz/4W8PvGkIpPrPT8WISPw6UQXfFsp0D/tEJT1nvMMKy1r6Jvf1gJEglgT31DDhnIjgqvvET+r0IU/V2pmp+S2l4pLXa/FbH/xbTCBhUwM/1kNEx+Nlj3IjEpmntBU2KaeD2JnAk/F6PSeAyyDIB7KF1/DJiX6Oivesudj7Bpt+ZgH+765lt0T/kW0DgLLfA6tDyqaBAV2EK098WB2OsheTC2WvHJtRru+W/afJ8u9C/TcaS/CRfbdjGsckZ524/qIZLeogltB1Y2cXwzfSNq8SQVkfE3BtSr+yUVahPILVCTVsVPHiNPjdGGlvmBHA+jQZU8rg8VTHxAxJ4TzPv6filAR4JCRwginLwopkWT3Zc9fcr3FTUztWaf6ExZCf02UX7trEZpoRDVh925x/WH3fpcl+hZWIbY41R5u6EcOSjkGuTuXj+eZ01hCb50XeWluTplqv+ECU/R0jGmVexK/YLhqYrJ+6QXa7fwu2LywPviN/3tRtltcB1kCwOCW7eyaQByidf1gvuBejtlkOBjbcd8g4abJBKzJXeG6gPbNvMUCu53zOk06Pz1Gr3rVrek8+HhhG5RxghnhYIkVkGUmtkQeqiDdqJNLt4xsQlz1UlxWZUQkdWZ29YMIos+lfnKJVZdh/oGQUuj/PQfKS5pE5dK+f833AqpOT6jigooheFKJdFTO/X4tDLPQ1Cp4Xt1teISxRZZwYv0afT/p5exSoIQ27992XqWLp0953wtDi93/G0+xGKFA5RlhBdaPMDtfZa+KX3krEuqkzezVCzGkBkZsfNkdh71q1U6Ln5h6S0hrh/rnGJdsxaZoy/PEX2+fnIdZjFEEBoV1Z+i8VeSIfVNWgc1Maie+3C6vmbR1iOv7aOxx1UWGHNiKcbVoBH0tkRSmTHY6NVivG2ccD+itR8v5B9H7hWCnp74AJXjrx2TARiG4z2YuOY+dZUhq/wm1JUQXSOepuZjrN8WT6jOsDwdv+XvT5uHFsf4aCuQFKUpmgvr6Fgn0ahXpd0/LDqAY85rsTFHF6pndCtNjeV6HASopcRsPPuJGdVX/f4S7oIxxXFwxVszeLHmWZe0geq/tcEU9UJhtJpzewzyoOLe7fCTtykfkM0Fp+ip3O8TiVRlmKgJVOO3RHUPKZLQsAtOQ7ckkAq7QIJn0/+jw7rHreY3AXkdJt/9ZLSCweuktjC0DKloxhLAVv+4P64X1CR21GjCr0aLa0eHzkIyKUnRtdXTBv45L+3qZ6dbvUa9eiELEkHq/8eO1yffiG2Z1x47h0ivw2yidGetJPddnHldm3lSOZS7893qrE66nBM4R3q2+qH3+1spaoa0dDVbyemmX+OUE5+TJjVX4OA7SJ/kZwqZl6Lp7Gs67KXwn0Jrxpdy7nZw9XAZ6STmZSrxEgaSdPIbLum9ub9X5rF4hcvCyqeMBVD7Ih9jxiPIjoMTI7vveDC14KtsJEwevqtxZ+xNSI42z/Pn9IGrW31ZG+V17qT/xqcm6fYNwejn3EWA0Vj9WSfpPph38CWhHNLIBl4VsXMtFXGjyUNh2u6JNtJ/PGlrIXkkBDYcyHOvE7HnrGdql2zIqQAH6Q/xTbmJBF+p+mspCSrk9kI+gI6PFh1t7QD7vMgifYq6/B5GCL+bOjN/VFQztwHEk1UkQY8OjDyB+a7JlrGCOQKpC9UOWKExi5DzQsdatM1FHoULf4oQvXMo//C4pVYBbXAKHqknTN2ztqn5DxTqv0LuUUVLtUh/m4o4Utlz7F9RTzT7E+lcW5nGOJUDs5grOsRs16e9i8AtFoq9zVEzU/9+AQTFaP3bxL7MkuL0SO49NKrQoe8FGZCCczPTll+Yh45ufmbuTDM3kr0cbFNOQZt0A0gEQdPFe8KNK2DaohLtaJmGXTNJ1T3MvBXLKAY8XuWLmwt0ZpbXbU4bKW0Yl+ZLipcRUU4CNN7zpcraz6MMUzfJtFkuAkkDz+i1LCPaCW9cdZiKVMuSjX6z7PaTBRyfw9y/6w6vym/rXtxtBX0yVTvAGjXQT1b7qel2sWL7YHWtpA2d8ockY1l+4me76b3NMg8eIwMAZNBV7vOnPwQu1sOZPM4m8dSv4WSWP1FD7DBsLZEY9+MnrZ5dWxe6AlIw7gcKyaIvhAW5hH2Fg7qI5gT5GK6TVQKBMykmWnkGvtS9L1wno7mOjQPsduI5Rq+0qAeV5Uf5e6qKj5JpLScLH9JugmpahW+NTE8uN1Y1OK6Wub2gNIhB1NnLlxYPWAwO9X0DrSHdOy9jJ8qr68pBxUn9QRKk3mt6sZR8H310QuMmf16ZNMJdWJ4WtUAjmy3W3r9GiL/WYn+5t0oSxlP43apfgyyNTAiBAN1JQHH9u9Cd1/K6TcDR199oQyfrfO9Z0qKVaDX/YY3Cv74BXPMhnTAUVKWDHWZ4Z5aCFhFBE3HaJxSwok3ZZVY/T0LM//89ygZASuTSApGg4ib1khY4nsaRUrp6CaredAqg49lnb+swlmpRRB4/ldMnIITfx5Q+Kuyhj8dp8iRz6CzLTZsJ//lz81wHYEs/kZMxvJ4lPP8R93bCd1um6A0bjHLlFoy9plX4IVmiKX8YRGZJ79kwVVpRwxdrvniZsDumo1nNn0D7myvx94TxKbJwDIqee1uqzMOzD/v6RkJanbdjK7CaMa4mOyc1mqFn7S15zmWft4+Z2CPo7rhoUi0z5w0Hkni7GKmJgiND6Nu4+T65sMm8zL8JNwktTZVhzNEHtNkXLIXWPzE7V63P8tFkea86pIqCTf4c3c1Hxb+Ej9HVX8fQLIRhI3Wg2m1l6la5nnCt5SHHlhKhFaGTOM7C90SE/5nV0Lk/fWcOj0Q9MODb2wyy4RdWLB0mucrGEajQHM5fbQv/9Nl5id72wDytPAPbLhwYdBhjydaMIxms9+LUagxadmvP8/cKWsEX7S+yHYm71H4Ttysj+tzZ05uhzy/rkecQ81LXB1mRgNkh98AFEYuBKklRsjScftF99bVeZrqOItTOfWC5xt9aFnPDPIvJt7zN/D+/QkW9rvF2C8XlWWbnVwwpQtLNCIl/XsVtb5s1tgd4ucScnjUqbN0HWH1NdOq4vWbol5DTj4cxpb66CFAjmNT1qlmQpStQ7mXpMiAENKf9IC4VwJbXvL+vGlzNogVDFjFWrJNTviI8Wd1DH4Xq1om7+pCttecFLp4hz4Hw6lpuO3TlIsXjGEmJteY8WRoYXgZfqIp+B4Pg+0Mkthlorys9X698gSripfz/OjQipKMZbq8sIx7Myu3j/n2KJthAlLjtEZO+LNjqyE3exs8aIEEeXrtYepm6QsI37nhQi587T9L3v34Re1JYY2YRgku0QqrzSR/09fuUejC+1iyJidKpeONViN/cDX431DMoNLcpFKYJyiMRSpXVhgkIfrfHXKlPxhTZKWEFerk1hWlfGgCXAjPDPpg1sHDP5N1akyEHhYQFfBlyxxJddM9J1a30bo6S7pw2QEEY33aIf+kfial7ZBUCMDPOWGIpsm4ZVjMHQEoHIpl0N4VJWOGqkbVgBzXBgNAfk1stk9enVFNXUancIB6CsYUjHUg9gPqA3nNHLghYMq6QhgvZ4mbiWz0F4paceaAgeGjvICR1yOirvyMtelb0t6Z2QfYtlDr/l/rcf1eEdFppeM2bfwosSPFkAMNEWY8mhHzSkUPFXlLE/Yj5FpL1TF0e2PXyae2M2vngDvq4q2x+Kzgabw/eI0A7Byo0jxGBN9gzaz/Z6yE9wzCTcm2j5qkP2oFUKnCpRTQOFpSN2q79QyPvSbQlvbyh9/Igh4aGfKRHTFfFvFlih+dCgKiZjw2uMVoo/wevqircZ9y/vnEZ5uCPyX7bgLuoKT+RGv2oc9KFytimZCf9v9B6Y9Ar8WW8MBh7hnx8N50kJFGAI+IXzQVjtvY8DZkdo2FEvopFe1DP1CvNoH4U0kWgT5PHH7mmMs7kdgmuXkCnky6KRJV4FHIs71gsL39MmIT/mUzHgdZ1AQCNZb6nRf+sXdolIx++AF/kb74ec+fj1s0A1Yn+Rt7ez2v9L2cba8jktGB9MuajGZ5Qh9xgw+VRf4JOYk0z78Rjgh42MY6ZzkSNNpMEMM7sSX2/GDb7/OMtSh0vP3wOq13G9PW7Sc/1cMt9qjTSC62ST99609impwAvj/y7weZlT1WyEKb/uCUzy9WEz0AUy8WCc16j4fwsc651CLiMD4Jx6MVxGIL5opIc8fkE9iWmgZGksvuU3nudBMlUCrt7GJAfI2EdMt+uM290Oy66nMjKN1UtjBRoqRgQZE5Gu1k5+ygia7dO3VKC7xuxvw2zyO8CQXAzWljebTI2yufndcwyzUX2Gy+EhNmIKQNTg7U6w0teSJ3qE1MpRGjlW4i6gY6z827KIZPF1KAulTPCKOKohr+ULf7lr15zFMpTylooHjvo3Y9s11XCa8QZx7P1G4G0bexu0Xb8uwCts3Il6372fmLAhsPU7CEr2sF3zql/o7vuG/U2iOo7CfahFITQuEUz1eAPZgF3lZqEKGhQuyLUibvyLzym/GhhRjrP1hXeyCAJ1gNvnMSd0TXPiEevd4EyQ4/FN97rBh6sqCbT88Z6HFebf/HaWb3fGQgMzjax+hT8c4VlqUbbnZnTo+z+hi7Idhq8kzZL96Bi52phSKSE6fq8CsFWyqj2OzUtnvDV2JUcVnlDbKm9vqXFffhr0s9M0BwOtPrlN5k444qQzo1vkvFFQeOTUoYR+UCdC9NzHTj18jsBM+8RYOBPWEocKEKPT3S9Xn0CJgAAc0xaikqinI4+cGA8iU7WPrVpj8VCgEWgvAXJ5OopLqSpl981pZ+eAyuq1Lv+xL1qjy/STpgnRwUHdfiK9l7PRnfZ/4lonh43Df6dVU0R3GFEfV/ZpDbLMBqLv7N1AHA17jzNT5Xd29LzxWTF/3aqWohKc1SNVnw/GXG5MXhGqU+c+W8IKO2f2Iw+69AY+6MzEjiYZS5PGl4rIr0Xoqoh6gTZXR+7v3/KJ9OQBehfH1XFeYl7krvtrgVp0RNAqafnB8TDY+W25+3zvp9HpFMzcCKovaMAYSyAv7EiKB9k/opQzwBKy56KkLGMIm8qmKnNa4rBys0vqnnigGZYoAbEFZOk3sBwq4odIW/XJX/rcpw0AJ8quBCeCWYV8BaImQa50b9diOmhiWa/ET2TlIORosoT3fSUbyurUKhS1xb5ow7Vk3EvOdPnZ9OdyLC/nqHiZflpInx49w4gU3X9E+jJcFtfHUKECPGbnyzJro8Po/MAOQXnXJMQPuvS5Qwgm3HbPrtpLutsutAQmbgeovK1LY39RZKOaHwbVyRT0fqGtFlKUay79Dj6u19OkO3krnEqkhfzRj0P7iPoSGWDQfX4QkqOVm7WgDSVOMWC5gcrFWEp8VwmtaCmeG96Rgna2Az/G53HYLVwpvn0Srjvo5eNxLogzrURigbwxpkfakGsaAJoLGEj+VEX99IwV9aggzy8U+j5ezbWeZNsgv/rkE79Ee2P8za0glvIswN/rrCsmbORIjQnlMuP/5RZBXlz74MadB4iG4N4rmz6xkaGQqydeJuc6lLS13EBMhyxHxkp9uFz632JFsIo8qC+9phJmQbJgJ0RL1H4Ief77vK6S7F8tVK4TsInN0bbCLG1tibU6uHy3Yfkl+ncHt0OynmwqoPuAVTf49xlo7VOH7QEnASk4KY1NHRQBXJiMP8zgtX3OOsVfsTfg3YVydvzOcs5euNdBnbF++ywsVVzRTqa5Lc9er9xEdHhpxnSbdoPUsSPhUbj53t4FI0cAzmjKpm58JUwE8VWWzIKEBoC55qiGzLl5jvatWP0K71RezMVFMizu7Ql4J8M6uf+u2gVeIfWA/jPSkRf2OxkZy6r+zNZE+YMnffquVqMO6/Ic+FUt/Ht8cngQAWgYH2j5NGXxeHAdCD1bBhwEf5qU/fZPhS0Px2+3yc/f9qE7ex0N2lPf7hVcpG8FmhZvE6BNXRjT/L4WKpB/oz3ui989ziN9b0/6kFsOuZsdFT4EX0LT2fyQZ8C93oAkBwr/sVFbVEMLZlob41+IjIeXhHGdOe1tg1WxJ1KDn/FuOjhWosQk1lq4jNuM71kH0Q2jDN9c3xKKjhnMmMpqIHh+ahVeyMzJBxhqOiB4W3bdnhQz3d87FJF4XfyQ+nDz/Y1y5otMCWBdXiASeKVgS1Bm3k1IZIIK+30BpW9yjMTtg+2msMmxwFjcbzcYSD6BUGkYqnBY1Ow+qWfKPm0V61doYOsVtRGrgCWkvanw1rL7Xa2+J9wLJoXJ+zurVD21MijpmyLQ6HRnLDKzue+beg5l69Uc5cijOx+4B6qGIi07QINmyWywoi6jpfV1xxDq+VtjzdwEv/jNLwHrv5sOmW2pUdM8Z493aPu+YOmgOJ6TMuZJe8M5bQdBgDrHeiRuzmhlKAFldlTB9tpdnyx6OXo/WxzD9aXNaQ4df+SCzdZLz2NPC4i9OUA4bGpZNN7HD9ED5Dhm/wWC1UvGUDCyxJF3kZo73YVQI3ULbK9tHpMnKKPvek6ADK2SpG3/RoQ58hbtV8sn8RiaO/vs1DGusGcqcnwX9Ju3qTAn277S0t4eGrni0X873oC3yi+H04eTsDLfu17wcTOcrRqGB/Is3xAvQ7pzFd9ZxQnslVjprc4uwLqjOPZn2PQypk260neDvKhzoNOTUx7D1iNBoxh+2LWLuPWzqFk0t37sGfxAkbmk3yCiq2d6yPFf/KtHBadYC8znE2f8gWv8GE+2e1pqAR7DCaQ29m+fgiK57VDtz/pPhHawdNxChKNTxyB0j9NR76w7HWQhxnT3cnGfaWJhXSoYgOoLZHAM/AgPJT1Le/S3QMbWZnzzofmaKr3/aNF2cwD1aHxNJsz6F4LvXWKxZURV5xrqj8g+FwW7zC8obMcDsVZ11vpYuyj/OowvC9JxwM9Lzg+dcHCZmx1UWe1MmD7D2bM7bHxrlR9j9mDYgIXny93AeIR/pKr2OvMRQA9cvmkqJd+yU8kfgYZeQ8whlwg1dVLmhGu2p9jFfVz+h+mXUyL+FSxdBMwISAZIu5kndi/PY+3A3ZVqJdjnVqpMd/8V5QdWhul0GLFLcjOxSI0psc4IKy1UZbaIECts8wWW9ulG9/JAO8mtyQzUxMabjeUONCHQNTHBUwI3ot/JUzpTTpqgXQGeQR6BD5tJoBfbolAGP35HRB//r1sJxuGVkT/R+5AdGKM9/nHMUomcb/1MnxpVTV6ZC9QdfhQ3xPJCgMm4yS0tbx1SYRZnwtpsXOPLjBnMKSisR/l/dLGLK7dtIsfX4FvFJd2hVRBtSAAxWiLRG4bYoRsWXOxZHfkZSdz/RaXSKiqQ2WjCokr2EMU6qzvtooM+ZKiPQsRrN+Lno/NUXI4v1PfGLxxY5haEc7TTi767+gFjan82EDEjQ3abRWtxJP5DniPjgUiZTeFHZ1tkO1U+TwdHfHpEsHk9aE4YmP8LEKcaDvJo1HNI+Au1mWavKhaaMD6nfwFItKpMfIe3LudtYwd3r5NBrMMZcPf8gyi8aZ2aSwq4CZRDPcMBYkgsliq1pTUZSv7AnaqmIophIFiF5jcbb6YT37SNT0hGwjc3cpLyKO6H+V98Xf4pxp3+3Ls0NYLwgGMseIqN2hDlBbxmwG3ZEgq0Qyi+UhSejWLTHOO8YGmWZcZm9nn0n8FeAlEd8+/9el8GsgkmM/mn1ASnXdnUOfm9zC2qiE/5+55UQW7pEjWrpWnAuc1dofEBELAEai679mn7Zln4yOjfEt2i/w+cL3iGEH1/3cLv4tBLipTCihk8CQW196rf9YINeWzJAB5fsflIyjhJ6bONQOPXOsb6jzMg1CpYQSmRBwGJmoso4wCieXhkxN8au25Sanb7ZizzzBS6B9tCK7vSAY1PN97VaC4ZV88es6DUhbkoTBd064JOOsAkjPo/B5rBLLmWmqej+jzKgaFM3daCcfTMhMBcHle/IrxyJHvwaCOUYGDis085IVYTbCn4xtQTzlQQ5k7xH5RNGiChuJzQ68KZcfxM5wOja+5JojxmMV6oNd5Ji22lzjjSHx5GnmW4vpliVLf19RlT+OIn46XwQC9ucUneint32JtqHkoBHRvDpMA9Mv4o3skKYN3/2IwucVsetxmvrK4TebimPVJHs4boQlGx0ojIoB0c9UcNWfZdo8B6iK19D/2JFWOG/SRhhl7O2GX0J/3C4WoQLf/CZTVd6jkQK0WsajF6pAUvyuT0V48xwfGglvlgvqPoHWr+Wi65e/TLB3gTGOz7w+SRi+HUGD/YeCpG/NFh/W8kbGdxOCHapOWn7MHanLjml8K7UO6QRLvgw1bWElZPs6mt+qhsauO3AFYrjynhLkChvd3WLDb6yXpz1BWTVUXJMVJeoR31f2pW2D7+FtXIg5mWIPs3Ti6jEBS77Ch8keNjoGTOxYk6SU13rk6Ts6aPgFq2ZBw8ts6O16SJW9qrwkTf1GoTYItywPkKHS6RWMTfFrcMK502agHYj0jb4PhTDkkKjcjamnLfxMjgQbE+5FLaVIAQ3N3Jv2rYgLuS6/kWvpIPq2APn80BKqDpoal/Y6Q7jNNOYk3qlQPJXgk1Vc2XwHb8tyz1X1snsM+EgQNTFwdZQaCjhbWX4Bn9N11hYkLOY6OHtPnqf0LFC9VARCYq3+kuKH9BYbKqJNYl5N6SSGPh0qAF4Gv4PmSs9TZQZm0E5J7Eljf1JXztgMFVhRShYsM82ryFQ4l9ai+XgqlV0dxuVP3QsfKBaZ9jlPoepBR7gew0xL1lkdqxJ18t9XSV/Ft2hJT5ase+wmaOTwVNTW4FASezdCbVArLnDiogF0mYXFLlB5Ib5tU9BASDfmygnoGPxRNVy85vGnO91L/CvcePZIsrVBUlpfWQa4h4thucX9gZG4IUC5B+aKo5NhSwMYrWL6KMaU0z387jKw2tMFlsA1Aks0YDQntbk4l5BpXDztp+8KETz2N4b0miF0xPIoBlZt+L0HIObLiDyZEmglDPQNAGYQLYSJ/lPUo7CWhnbU7pQxoTig9JqhzCYB7rjxiMYcV6Ie/ws94jUaWkukn105a/ySbxMOS+hNfjTwoHrIffnIJZXZ7yvM6zJGkvVk9cE2ziAej5yiEBBGvr1upWerfyYDtBZTVPw+GQFQ/EHZooaLcQCV8nWFp7NuMnUbNXzdf2ayYlP2p6YqokV1o6aloRyLyL+KH5MDW2vjprl8tuLnnWjIamdydsXpdpEyR6fqnUj70hMXV6BKGq9nz0tRba845JNvkngYQhw1jdSJlDa51A17jTq8SAdSjHn6Oi5Az+YL/dpfUqTqO5hgcq/sNPvqhZapCymi1rs4fa/02Al9qE+S+lS7caVggkC5quN7l6U9wyaAbH6o84X7fpEhV/OULpIqf3Ub0MM13mjmmY2Tz5fYh+Fdf76G0nHAGdtOpWhvNyJmdjouchgLvnJW1excvjgg7osSU79F/k2vOjfm9P7ga1AnbuUMQKTxhAu/G5sLFVSnfTToG8j6jnv/lrm03G+FDQGi/3isvRIYgWYOWeVHZEbsm/wUStKbYuSGZRU0I8qRgyQFk1ddoetfEksk28Om0YasvcI4GPnhXNz72slsCpkAClm7BXAfHcdWEZfkDFOkB/SAc0wuDsQPBTtUfEbdPMCOzIPWY9gDNc6BukU9u3UCf6wVgGyoppWwJx/cdlNtDyaHgQM/jIHglqU1JOuo3DVLmPAgjYCEAAAAAD2SayzwAEitEvlbND7FgS6KUdQwAQAAA=",
  Ie =
    '<!doctype html>\n<html dir="rtl" lang="fa">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="theme-color" content="#050b18">\n<title>گاد — پنل مدیریت</title>\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">\n<link rel="icon" href="'
      .concat(
        G,
        '">\n<style>\n*{box-sizing:border-box;margin:0;padding:0}\n:root{\n  --bg0:#04060e;--bg1:#060b1a;--card:rgba(12,21,44,.78);--card2:rgba(9,16,36,.92);\n  --line:rgba(64,134,255,.17);--line2:rgba(64,134,255,.34);\n  --blue:#2f7bff;--cyan:#19c8ff;--txt:#d9e6ff;--mut:#7e93c4;--mut2:#54679a;\n  --ok:#2fd98a;--warn:#ffb020;--bad:#ff5470;\n  --glow:0 0 22px rgba(47,123,255,.32);--rad:16px;\n  --accLt:#bcd3ff;--accHi:#7db4ff;\n  --accGrad:linear-gradient(135deg,#2563eb,#0ea5e9);\n  --accGrad2:linear-gradient(90deg,#2563eb,#19c8ff);\n  --numGrad:linear-gradient(135deg,#7db4ff,#19c8ff);\n  --accTextGrad:linear-gradient(135deg,#e8f2ff,#6db3ff 55%,#19c8ff);\n  --cardGrad:linear-gradient(160deg,rgba(16,28,58,.92),rgba(7,12,28,.94));\n  --sideGrad:linear-gradient(180deg,rgba(10,18,40,.9),rgba(6,11,26,.94));\n  --ringGrad:linear-gradient(135deg,rgba(56,146,255,.55),rgba(56,146,255,0) 38%,rgba(25,200,255,.4) 82%);\n  --conic:conic-gradient(from 0deg,#2f7bff,#19c8ff,#7c3aed,#2f7bff);\n  --orbA:#1741a8;--orbB:#0b7fb0;--orbC:#2f7bff;\n  --aurA:#1d4ed8;--aurB:#0891b2;--aurC:#6d28d9;--star:#7db4ff;\n}\n/* ---------- تم‌های رنگی ---------- */\n[data-theme="purple"]{\n  --bg0:#070512;--bg1:#0b0719;--card:rgba(26,17,48,.78);--card2:rgba(17,11,33,.92);\n  --line:rgba(167,139,250,.18);--line2:rgba(167,139,250,.36);\n  --blue:#a78bfa;--cyan:#e879f9;--txt:#ece4ff;--mut:#a394c9;--mut2:#6f6194;\n  --glow:0 0 22px rgba(167,139,250,.35);--accLt:#d8ccff;--accHi:#c4b5fd;\n  --accGrad:linear-gradient(135deg,#7c3aed,#d946ef);--accGrad2:linear-gradient(90deg,#7c3aed,#e879f9);\n  --numGrad:linear-gradient(135deg,#c4b5fd,#e879f9);\n  --accTextGrad:linear-gradient(135deg,#f3edff,#c4b5fd 55%,#e879f9);\n  --cardGrad:linear-gradient(160deg,rgba(30,20,54,.92),rgba(14,9,28,.94));\n  --sideGrad:linear-gradient(180deg,rgba(22,14,42,.9),rgba(11,7,24,.94));\n  --ringGrad:linear-gradient(135deg,rgba(196,181,253,.55),rgba(196,181,253,0) 38%,rgba(232,121,249,.42) 82%);\n  --conic:conic-gradient(from 0deg,#a78bfa,#e879f9,#60a5fa,#a78bfa);\n  --orbA:#5b21b6;--orbB:#7e22ce;--orbC:#a78bfa;\n  --aurA:#6d28d9;--aurB:#9333ea;--aurC:#db2777;--star:#c4b5fd;\n}\n[data-theme="emerald"]{\n  --bg0:#03100b;--bg1:#051a12;--card:rgba(11,37,28,.78);--card2:rgba(6,24,18,.92);\n  --line:rgba(52,211,153,.17);--line2:rgba(52,211,153,.34);\n  --blue:#34d399;--cyan:#2dd4bf;--txt:#d7f5e9;--mut:#7fb5a0;--mut2:#4f7a68;\n  --glow:0 0 22px rgba(52,211,153,.3);--accLt:#b9ecd7;--accHi:#6ee7b7;\n  --accGrad:linear-gradient(135deg,#059669,#0d9488);--accGrad2:linear-gradient(90deg,#059669,#2dd4bf);\n  --numGrad:linear-gradient(135deg,#6ee7b7,#2dd4bf);\n  --accTextGrad:linear-gradient(135deg,#ecfdf5,#6ee7b7 55%,#2dd4bf);\n  --cardGrad:linear-gradient(160deg,rgba(14,40,31,.92),rgba(5,17,13,.94));\n  --sideGrad:linear-gradient(180deg,rgba(9,28,22,.9),rgba(4,14,11,.94));\n  --ringGrad:linear-gradient(135deg,rgba(110,231,183,.5),rgba(110,231,183,0) 38%,rgba(45,212,191,.4) 82%);\n  --conic:conic-gradient(from 0deg,#34d399,#2dd4bf,#a3e635,#34d399);\n  --orbA:#065f46;--orbB:#0f766e;--orbC:#34d399;\n  --aurA:#047857;--aurB:#0d9488;--aurC:#4d7c0f;--star:#6ee7b7;\n}\n[data-theme="sunset"]{\n  --bg0:#130803;--bg1:#1a0c05;--card:rgba(48,24,10,.78);--card2:rgba(30,15,6,.92);\n  --line:rgba(251,146,60,.18);--line2:rgba(251,146,60,.36);\n  --blue:#fb923c;--cyan:#fbbf24;--txt:#ffe9d9;--mut:#c9a184;--mut2:#8c6c52;\n  --glow:0 0 22px rgba(251,146,60,.32);--accLt:#ffd9b8;--accHi:#fdba74;\n  --accGrad:linear-gradient(135deg,#ea580c,#f59e0b);--accGrad2:linear-gradient(90deg,#ea580c,#fbbf24);\n  --numGrad:linear-gradient(135deg,#fdba74,#fbbf24);\n  --accTextGrad:linear-gradient(135deg,#fff7ed,#fdba74 55%,#fbbf24);\n  --cardGrad:linear-gradient(160deg,rgba(46,23,10,.92),rgba(24,11,4,.94));\n  --sideGrad:linear-gradient(180deg,rgba(36,17,7,.9),rgba(20,9,4,.94));\n  --ringGrad:linear-gradient(135deg,rgba(253,186,116,.55),rgba(253,186,116,0) 38%,rgba(251,191,36,.42) 82%);\n  --conic:conic-gradient(from 0deg,#fb923c,#fbbf24,#ef4444,#fb923c);\n  --orbA:#9a3412;--orbB:#c2410c;--orbC:#fb923c;\n  --aurA:#c2410c;--aurB:#ea580c;--aurC:#b45309;--star:#fdba74;\n}\n[data-theme="rose"]{\n  --bg0:#12060a;--bg1:#180910;--card:rgba(45,14,28,.78);--card2:rgba(28,9,18,.92);\n  --line:rgba(244,114,182,.18);--line2:rgba(244,114,182,.36);\n  --blue:#f472b6;--cyan:#fb7185;--txt:#ffe4ee;--mut:#c391a9;--mut2:#836074;\n  --glow:0 0 22px rgba(244,114,182,.32);--accLt:#ffd3e4;--accHi:#fda4af;\n  --accGrad:linear-gradient(135deg,#e11d48,#ec4899);--accGrad2:linear-gradient(90deg,#e11d48,#f472b6);\n  --numGrad:linear-gradient(135deg,#fda4af,#f472b6);\n  --accTextGrad:linear-gradient(135deg,#fff1f5,#fda4af 55%,#f472b6);\n  --cardGrad:linear-gradient(160deg,rgba(43,14,27,.92),rgba(22,8,15,.94));\n  --sideGrad:linear-gradient(180deg,rgba(34,11,21,.9),rgba(17,6,12,.94));\n  --ringGrad:linear-gradient(135deg,rgba(253,164,175,.55),rgba(253,164,175,0) 38%,rgba(244,114,182,.42) 82%);\n  --conic:conic-gradient(from 0deg,#f472b6,#fb7185,#c084fc,#f472b6);\n  --orbA:#9f1239;--orbB:#be185d;--orbC:#f472b6;\n  --aurA:#be123c;--aurB:#e11d48;--aurC:#a21caf;--star:#fda4af;\n}\n[data-theme="cyan"]{\n  --bg0:#02101a;--bg1:#041a26;--card:rgba(10,36,50,.78);--card2:rgba(6,24,34,.92);\n  --line:rgba(34,211,238,.17);--line2:rgba(34,211,238,.34);\n  --blue:#22d3ee;--cyan:#2dd4bf;--txt:#d7f4ff;--mut:#7fb3c9;--mut2:#4f768a;\n  --glow:0 0 22px rgba(34,211,238,.32);--accLt:#b5ecff;--accHi:#67e8f9;\n  --accGrad:linear-gradient(135deg,#0891b2,#0d9488);--accGrad2:linear-gradient(90deg,#0891b2,#2dd4bf);\n  --numGrad:linear-gradient(135deg,#67e8f9,#2dd4bf);\n  --accTextGrad:linear-gradient(135deg,#ecfeff,#67e8f9 55%,#2dd4bf);\n  --cardGrad:linear-gradient(160deg,rgba(12,38,52,.92),rgba(5,16,24,.94));\n  --sideGrad:linear-gradient(180deg,rgba(8,26,37,.9),rgba(3,12,18,.94));\n  --ringGrad:linear-gradient(135deg,rgba(103,232,249,.55),rgba(103,232,249,0) 38%,rgba(45,212,191,.42) 82%);\n  --conic:conic-gradient(from 0deg,#22d3ee,#2dd4bf,#818cf8,#22d3ee);\n  --orbA:#155e75;--orbB:#0e7490;--orbC:#22d3ee;\n  --aurA:#0e7490;--aurB:#0891b2;--aurC:#4f46e5;--star:#67e8f9;\n}\n[data-theme="gold"]{\n  --bg0:#0f0b02;--bg1:#150f04;--card:rgba(46,36,10,.78);--card2:rgba(28,22,6,.92);\n  --line:rgba(234,179,8,.18);--line2:rgba(234,179,8,.36);\n  --blue:#eab308;--cyan:#facc15;--txt:#fdf3d7;--mut:#c2ad7e;--mut2:#83744e;\n  --glow:0 0 22px rgba(234,179,8,.3);--accLt:#fde9a8;--accHi:#fde047;\n  --accGrad:linear-gradient(135deg,#b45309,#d97706);--accGrad2:linear-gradient(90deg,#b45309,#facc15);\n  --numGrad:linear-gradient(135deg,#fde047,#facc15);\n  --accTextGrad:linear-gradient(135deg,#fefce8,#fde047 55%,#facc15);\n  --cardGrad:linear-gradient(160deg,rgba(44,34,10,.92),rgba(22,17,5,.94));\n  --sideGrad:linear-gradient(180deg,rgba(32,25,8,.9),rgba(17,13,4,.94));\n  --ringGrad:linear-gradient(135deg,rgba(253,224,71,.5),rgba(253,224,71,0) 38%,rgba(250,204,21,.4) 82%);\n  --conic:conic-gradient(from 0deg,#eab308,#facc15,#f97316,#eab308);\n  --orbA:#854d0e;--orbB:#a16207;--orbC:#eab308;\n  --aurA:#a16207;--aurB:#ca8a04;--aurC:#b45309;--star:#fde047;\n}\nhtml,body{height:100%}\nbody{font-family:Vazirmatn,\'Segoe UI\',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);overflow-x:hidden}\nbody::before{content:\'\';position:fixed;inset:0;z-index:-2;background:\n radial-gradient(1000px 500px at 85% -10%,color-mix(in srgb,var(--blue) 20%,transparent),transparent 60%),\n radial-gradient(800px 420px at -10% 110%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),\n linear-gradient(180deg,var(--bg0),var(--bg1))}\nbody::after{content:\'\';position:fixed;inset:0;z-index:-1;opacity:.5;pointer-events:none;\n background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}\na{color:var(--cyan);text-decoration:none}\n.hide{display:none!important}\n::-webkit-scrollbar{width:9px;height:9px}::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 42%,#050a18);border-radius:9px}\ninput,textarea,select{font-family:inherit;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:10px 13px;font-size:14px;outline:none;transition:border .2s,box-shadow .2s;width:100%}\ninput:focus,textarea:focus,select:focus{border-color:var(--blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 18%,transparent)}\nlabel{font-size:12.5px;color:var(--mut);display:block;margin:0 0 6px}\nimg.av{object-fit:cover;object-position:center;display:block}\n\n/* ---------- آیکون‌های SVG (جایگزین ایموجی) ---------- */\n.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}\n.btn .icn{width:16px;height:16px}\n.btn.icon .icn{width:15px;height:15px}\n.eye{position:absolute;left:8px;top:50%;transform:translateY(-50%);background:transparent;border:none;cursor:pointer;color:var(--mut);padding:7px;display:flex;border-radius:8px}\n.eye:hover{color:var(--accLt);background:color-mix(in srgb,var(--blue) 10%,transparent)}\n.eye .icn{width:17px;height:17px}\n\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:12px;\n padding:11px 20px;font-size:14px;font-weight:700;font-family:inherit;color:#fff;\n background:var(--accGrad);box-shadow:var(--glow);transition:transform .15s,filter .2s,box-shadow .2s}\n.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}\n.btn:active{transform:translateY(0)}\n.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}\n.btn.danger{background:linear-gradient(135deg,#e11d48,#f43f5e);box-shadow:0 0 18px rgba(244,63,94,.3)}\n.btn.sm{padding:6px 12px;font-size:12.5px;border-radius:9px}\n.btn.icon{padding:6px 10px;font-size:13px;border-radius:9px}\n.chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;padding:4px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}\n.chip.on{color:var(--ok);border-color:rgba(47,217,138,.4)}\n.chip.off{color:var(--bad);border-color:rgba(255,84,112,.4)}\n.chip .dot{width:7px;height:7px;border-radius:99px;background:currentColor;box-shadow:0 0 8px currentColor}\n\n/* ---------- صفحه ورود سه‌بعدی ---------- */\n.scene{min-height:100vh;display:flex;align-items:center;justify-content:center;perspective:1200px;padding:22px;position:relative;overflow:hidden}\n.orb{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55;pointer-events:none;animation:drift 16s ease-in-out infinite alternate}\n.orb.a{width:380px;height:380px;background:var(--orbA);top:-110px;right:-90px}\n.orb.b{width:300px;height:300px;background:var(--orbB);bottom:-90px;left:-70px;animation-delay:-7s}\n.orb.c{width:170px;height:170px;background:var(--orbC);top:55%;left:12%;opacity:.32;animation-delay:-3s}\n@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-46px,34px) scale(1.14)}}\n.stars{position:absolute;inset:0;pointer-events:none}\n.stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--star);opacity:.55;animation:tw 3.4s ease-in-out infinite}\n@keyframes tw{0%,100%{opacity:.15;transform:scale(.7)}50%{opacity:.8;transform:scale(1.25)}}\n.card3d{width:408px;max-width:96vw;border-radius:26px;padding:40px 34px 30px;background:var(--cardGrad);\n border:1px solid var(--line2);box-shadow:0 34px 90px rgba(2,6,18,.8),0 0 46px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(150,190,255,.14);\n transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;text-align:center}\n.card3d::before{content:\'\';position:absolute;inset:-1px;border-radius:27px;padding:1px;pointer-events:none;\n background:var(--ringGrad);\n -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n/* لوگوی سه‌بعدی شناور — کاملاً سنتر داخل حلقه */\n.halo{width:118px;height:118px;margin:0 auto 16px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.6s ease-in-out infinite}\n.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}\n.halo::before{content:\'\';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;\n background:var(--conic) border-box;\n -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;\n animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}\n.halo::after{content:\'\';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;\n background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.4s ease-in-out infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes logofloat{0%,100%{transform:translateZ(46px) rotateY(-9deg) rotateX(5deg) translateY(0)}50%{transform:translateZ(46px) rotateY(9deg) rotateX(-5deg) translateY(-9px)}}\n@keyframes pulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}\n.brand{font-size:34px;font-weight:900;letter-spacing:5px;transform:translateZ(34px);\n background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent;\n text-shadow:0 0 34px color-mix(in srgb,var(--blue) 35%,transparent)}\n.brand-sub{font-size:12.5px;color:var(--mut);margin:7px 0 26px;transform:translateZ(24px)}\n.field{transform:translateZ(20px);margin-bottom:15px;text-align:right}\n.pwrap-lg{position:relative;transform:translateZ(20px)}\n.pwrap-lg input{padding-left:46px}\n.card3d .btn{width:100%;padding:13px;font-size:15.5px;transform:translateZ(28px)}\n.err{color:var(--bad);font-size:12.5px;min-height:17px;margin-top:9px}\n.lg-chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:13px;transform:translateZ(16px)}\n.lg-note{font-size:11px;color:var(--mut2);margin-top:11px;line-height:1.9;transform:translateZ(10px);display:flex;align-items:flex-start;gap:7px;text-align:right}\n.lg-note .icn{width:15px;height:15px;margin-top:3px;flex-shrink:0;color:var(--accHi)}\n.auth-foot{margin-top:22px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:12px;color:var(--mut2);transform:translateZ(14px)}\n.auth-foot img{width:17px;height:17px;object-fit:cover;border-radius:50%;opacity:.9}\n.ver-chip{display:inline-block;font-size:10.5px;padding:2.5px 9px;border:1px solid var(--line2);border-radius:99px;color:var(--accHi);margin-top:14px;transform:translateZ(12px)}\n.shine{position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);\n background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);animation:shine 5.2s ease-in-out infinite}\n@keyframes shine{0%{left:-60%}55%,100%{left:130%}}\n\n/* ---------- چیدمان پنل ---------- */\n.app{display:flex;min-height:100vh}\naside{width:236px;flex-shrink:0;position:sticky;top:0;height:100vh;padding:20px 14px;display:flex;flex-direction:column;gap:5px;\n background:var(--sideGrad);border-left:1px solid var(--line);backdrop-filter:blur(12px)}\n.side-brand{display:flex;align-items:center;gap:11px;padding:6px 8px 18px}\n.side-brand img{width:46px;height:46px;object-fit:cover;border-radius:50%;box-shadow:0 0 20px color-mix(in srgb,var(--blue) 50%,transparent)}\n.side-brand .nm{font-size:21px;font-weight:900;letter-spacing:2.5px;background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}\n.side-brand .tg{font-size:10.5px;color:var(--mut2)}\n.nav{display:flex;flex-direction:column;gap:4px}\n.nav button{display:flex;align-items:center;gap:11px;padding:11.5px 13px;border:none;border-radius:12px;background:transparent;color:var(--mut);\n font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:right;transition:background .18s,color .18s;position:relative}\n.nav button svg{width:19px;height:19px;flex-shrink:0}\n.nav button:hover{background:color-mix(in srgb,var(--blue) 9%,transparent);color:var(--accLt)}\n.nav button.act{background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 28%,transparent),color-mix(in srgb,var(--cyan) 16%,transparent));color:#fff;box-shadow:inset 0 0 0 1px var(--line2),0 0 18px color-mix(in srgb,var(--blue) 16%,transparent)}\n.nav .cnt{margin-right:auto;background:color-mix(in srgb,var(--blue) 20%,transparent);border:1px solid var(--line2);color:var(--accLt);font-size:10.5px;border-radius:99px;padding:1px 8px}\n.side-foot{margin-top:auto;padding:13px 9px 4px;border-top:1px solid var(--line);font-size:11.5px;color:var(--mut2);display:flex;flex-direction:column;gap:7px}\n.side-foot a{display:inline-flex;align-items:center;gap:6px}\nmain{flex:1;padding:22px 26px 40px;min-width:0}\n.topbar{display:flex;align-items:center;gap:13px;margin-bottom:20px}\n.topbar h1{font-size:20px;font-weight:800}\n.topbar .sp{flex:1}\nsection.sec{display:none;animation:fadein .28s ease}\nsection.sec.act{display:block}\n@keyframes fadein{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}\n.grid{display:grid;gap:14px}\n.g-stats{grid-template-columns:repeat(auto-fit,minmax(168px,1fr))}\n.g2{grid-template-columns:1.15fr .95fr}\n.card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:19px;backdrop-filter:blur(10px)}\n.panel-card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:22px;backdrop-filter:blur(10px)}\n.panel-card h2{font-size:15.5px;font-weight:800;margin-bottom:15px;display:flex;align-items:center;gap:9px}\n.panel-card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}\n.panel-card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}\n.panel-card h2 .hic .icn{width:16px;height:16px}\n\n/* ---------- کارت‌های سه‌بعدی ---------- */\n.t3d{transform-style:preserve-3d;transition:transform .18s ease-out,box-shadow .25s;will-change:transform;position:relative;overflow:hidden}\n.t3d:hover{box-shadow:0 18px 44px rgba(2,6,18,.5),0 0 30px color-mix(in srgb,var(--blue) 16%,transparent)}\n.stat{position:relative}\n.stat .stat-top{display:flex;align-items:center;gap:10px}\n.stat .lbl{font-size:12.5px;color:var(--mut);display:flex;align-items:center;gap:8px}\n.sic{width:37px;height:37px;border-radius:11px;display:grid;place-items:center;color:var(--accLt);flex-shrink:0;\n background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 34%,transparent),color-mix(in srgb,var(--cyan) 15%,transparent));border:1px solid var(--line2);\n box-shadow:0 8px 22px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(255,255,255,.14);transform:translateZ(24px)}\n.sic .icn{width:18px;height:18px}\n.stat .val{font-size:24px;font-weight:900;margin-top:10px;letter-spacing:.3px;transform:translateZ(14px)}\n.stat .sub{font-size:11px;color:var(--mut2);margin-top:4px;transform:translateZ(8px)}\n.stat.hl .val{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}\n.stat::after{content:\'\';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;\n background:linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent);animation:shine 6.5s ease-in-out infinite}\n.stat:nth-child(2n)::after{animation-delay:-3s}\n@media (hover:none){\n .stat{animation:cardfloat 6s ease-in-out infinite}\n .stat:nth-child(2n){animation-delay:-2s}.stat:nth-child(3n){animation-delay:-4s}\n}\n@keyframes cardfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}\n\n/* ---------- هیرو داشبورد ---------- */\n.hero3d{perspective:1100px}\n.hero-in{display:flex;align-items:center;gap:17px;padding:19px 21px;transform-style:preserve-3d;animation:herofloat 7s ease-in-out infinite}\n@keyframes herofloat{0%,100%{transform:rotateX(1.3deg) rotateY(-1.7deg)}50%{transform:rotateX(-1.1deg) rotateY(1.9deg) translateY(-3px)}}\n.hero-logo{width:66px;height:66px;border-radius:50%;padding:2.5px;flex-shrink:0;transform:translateZ(30px);\n background:var(--conic);box-shadow:0 12px 32px color-mix(in srgb,var(--blue) 40%,transparent)}\n.hero-logo img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}\n.hero-t1{font-size:16.5px;font-weight:800}\n.hero-t1 b{color:var(--accHi)}\n.hero-t2{font-size:12px;color:var(--mut);margin-top:4px}\n.hero-chips{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}\n/* بیشترین مصرف */\n.tu{margin-bottom:12px}\n.tu:last-child{margin-bottom:2px}\n.tu-h{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;margin-bottom:5px;gap:9px}\n.tu-n{font-weight:800;color:var(--txt);display:flex;align-items:center;gap:7px}\n.tu-n .rk{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}\n.tu-v{font-size:11.5px;color:var(--mut);white-space:nowrap}\n/* وضعیت سیستم */\n.sysrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}\n.sysrow:last-child{border-bottom:none}\n.sysrow .k{color:var(--mut);display:flex;align-items:center;gap:8px}\n.sysrow .k .icn{width:15px;height:15px;color:var(--accHi)}\n.sysrow .v{font-weight:700;color:var(--accLt);display:flex;align-items:center;gap:6px;direction:ltr}\n.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}\n.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}\n.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}\n.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}\n.stt.ok{color:#34d399;background:rgba(52,211,153,.1)}\n.stt.warn{color:#fbbf24;background:rgba(251,191,36,.1)}\n.stt.bad{color:#f43f5e;background:rgba(244,63,94,.1)}\n\n/* ---------- سهمیه‌های کلادفلر (پلن رایگان) ---------- */\n.qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(218px,1fr));gap:11px}\n.qitem{border:1px solid var(--line);border-radius:14px;padding:13px 14px 12px;background:linear-gradient(160deg,rgba(6,11,26,.55),rgba(4,9,22,.4));position:relative;overflow:hidden}\n.qitem::after{content:\'\';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.045),transparent);animation:shine 7.5s ease-in-out infinite}\n.qitem:nth-child(2n)::after{animation-delay:-2.6s}\n.qitem:nth-child(3n)::after{animation-delay:-4.4s}\n.qh{display:flex;align-items:center;gap:8px;font-size:12.5px}\n.qh .icn{width:16px;height:16px;color:var(--accHi)}\n.qh .qn{font-weight:800;color:var(--txt)}\n.qv{margin-right:auto;font-size:10.5px;color:var(--mut);direction:ltr;white-space:nowrap}\n.qbar{height:9px;border-radius:99px;background:color-mix(in srgb,var(--blue) 12%,transparent);overflow:hidden;position:relative;margin:9px 0 8px}\n.qbar i{display:block;height:100%;border-radius:99px;width:0;transition:width .9s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden}\n.qbar i::after{content:\'\';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transform:translateX(-110%);animation:qshine 2.8s ease-in-out infinite}\n@keyframes qshine{0%{transform:translateX(-110%)}55%,100%{transform:translateX(110%)}}\n.qbar i.ok{background:linear-gradient(90deg,#059669,#34d399);box-shadow:0 0 10px rgba(52,211,153,.4)}\n.qbar i.warn{background:linear-gradient(90deg,#d97706,#fbbf24);box-shadow:0 0 10px rgba(251,191,36,.4)}\n.qbar i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e);box-shadow:0 0 10px rgba(244,63,94,.45)}\n.qfoot{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.qpct{font-size:11px;font-weight:800;direction:ltr}\n.qpct.ok{color:#34d399}.qpct.warn{color:#fbbf24}.qpct.bad{color:#f43f5e}\n.qsub{font-size:10.5px;color:var(--mut2);margin-top:7px;line-height:1.7}\n.qst{font-size:10px;padding:2.5px 9px;border-radius:99px;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}\n.qst::before{content:\'\';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor}\n.qst.ok{color:#34d399;background:rgba(52,211,153,.1)}\n.qst.warn{color:#fbbf24;background:rgba(251,191,36,.1)}\n.qst.bad{color:#f43f5e;background:rgba(244,63,94,.1)}\n.qhist{display:flex;align-items:flex-end;gap:5px;height:52px;margin-top:7px}\n.qhist .hb{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;height:100%;justify-content:flex-end}\n.qhist .hb i{display:block;width:100%;max-width:30px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,var(--accHi),color-mix(in srgb,var(--blue) 70%,transparent));min-height:3px;opacity:.85;transition:height .7s cubic-bezier(.22,1,.36,1)}\n.qhist .hb.today i{box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 45%,transparent);opacity:1}\n.qhist .hb span{font-size:8.5px;color:var(--mut2);white-space:nowrap}\n.qmeta{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:13px;padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--blue) 16%,transparent);font-size:11.5px;color:var(--mut)}\n.qmeta .icn{width:14px;height:14px;color:var(--accHi);vertical-align:-2px}\n.qmeta b{color:var(--accLt);font-weight:800}\n.livchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(47,217,138,.4);color:var(--ok);background:rgba(47,217,138,.08);font-weight:700;display:inline-flex;align-items:center;gap:5px}\n.livchip::before{content:\'\';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor;animation:tw 2.2s ease-in-out infinite}\n.qbanner{display:none;margin-top:13px;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,99,99,.35);background:linear-gradient(135deg,rgba(255,99,99,.13),rgba(255,140,60,.06));font-size:12px;line-height:2;color:#ffb9b9;align-items:flex-start;gap:9px}\n.qbanner b{color:#ff8f8f;font-weight:800}\n.qbanner .icn{width:16px;height:16px;color:#ff8f8f;flex:none;margin-top:5px}\n.qbanner .qb-cd{font-variant-numeric:tabular-nums;letter-spacing:.5px}\n.qbanner.ok{border-color:rgba(47,217,138,.3);background:linear-gradient(135deg,rgba(47,217,138,.1),rgba(47,217,138,.04));color:#9fe8c4}\n.qbanner.ok b,.qbanner.ok .icn{color:var(--ok)}\n.frow{display:grid;gap:13px;margin-bottom:13px}\n.f3{grid-template-columns:1fr 1fr 1fr}.f2{grid-template-columns:1fr 1fr}\n.tblwrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px}\ntable{width:100%;border-collapse:collapse;font-size:13px;min-width:820px}\nth{background:rgba(10,19,42,.95);color:#9db7ea;font-size:11.5px;font-weight:700;text-align:right;padding:11px 13px;border-bottom:1px solid var(--line2);white-space:nowrap;position:sticky;top:0}\ntd{padding:11px 13px;border-bottom:1px solid color-mix(in srgb,var(--blue) 8%,transparent);vertical-align:middle}\ntr:hover td{background:color-mix(in srgb,var(--blue) 4.5%,transparent)}\ntr:last-child td{border-bottom:none}\nth .icn{width:13px;height:13px;color:var(--accHi)}\n.uname{font-weight:800;color:var(--txt)}\n.uuuid{font-size:10.5px;color:var(--mut2);direction:ltr;text-align:right;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;min-width:90px}\n.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);transition:width .4s}\n.pb i.warn{background:linear-gradient(90deg,#d97706,#fbbf24)}\n.pb i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e)}\n.pb i.inf{background:linear-gradient(90deg,#0d9488,#2fd98a)}\n.badge{display:inline-block;font-size:10px;padding:2.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt);margin:1.5px 0 1.5px 4px;direction:ltr}\n.badge.tls{color:#7ee2b8;border-color:rgba(47,217,138,.35)}\n.badge.p{color:#fcd34d;border-color:rgba(251,191,36,.3)}\n.badge.op{color:#93c5fd;border-color:rgba(124,58,237,.45);background:rgba(124,58,237,.12);direction:rtl}\n.badge.fp{color:#a5b4fc;border-color:rgba(99,102,241,.45);background:rgba(99,102,241,.12);direction:rtl;margin-right:4px}\n.btn:disabled{opacity:.55;cursor:wait;transform:none;filter:none}\n.row-acts .btn.icon{transition:transform .15s}\n.row-acts .btn.icon:hover{transform:translateY(-2px) scale(1.06)}\n.row-acts{display:flex;gap:5px;flex-wrap:wrap}\n.mut{color:var(--mut2);font-size:12px}\n.note{font-size:12.5px;line-height:1.9;color:var(--mut)}\n.notice{border:1px solid rgba(255,176,32,.35);background:rgba(255,176,32,.07);color:#ffd88a;border-radius:13px;padding:13px 16px;font-size:13px;margin-bottom:15px;line-height:1.9}\n.locknote{display:flex;gap:11px;align-items:flex-start;border:1px solid color-mix(in srgb,var(--blue) 30%,transparent);background:color-mix(in srgb,var(--blue) 8%,transparent);border-radius:14px;padding:13px 15px;font-size:12.5px;line-height:1.95;color:var(--accLt);margin-bottom:15px}\n.locknote .icn{width:19px;height:19px;margin-top:4px;flex-shrink:0;color:var(--accHi)}\n.lockchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(255,176,32,.45);color:#ffd88a;background:rgba(255,176,32,.09);font-weight:700;letter-spacing:.4px}\n.roitem{display:inline-block;font-size:11px;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3.5px 10px;color:var(--accLt);background:rgba(4,9,22,.6);margin:0 0 5px 5px;font-family:ui-monospace,monospace}\n.tgcard{display:flex;align-items:center;gap:13px;margin-top:15px}\n.tgcard img{width:44px;height:44px;object-fit:cover;border-radius:50%;box-shadow:0 0 16px color-mix(in srgb,var(--blue) 40%,transparent)}\n.tgi{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--accHi);background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0}\n.tgi .icn{width:20px;height:20px}\n.chk{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--txt);cursor:pointer;user-select:none}\n.chk input{width:16px;height:16px;accent-color:var(--blue)}\n.pgrid{display:flex;flex-wrap:wrap;gap:7px}\n.popt{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:10px;padding:6px 11px;font-size:12.5px;cursor:pointer;transition:all .15s;color:var(--mut)}\n.popt input{width:14px;height:14px;accent-color:var(--blue)}\n.popt:has(input:checked){border-color:var(--blue);color:var(--txt);background:color-mix(in srgb,var(--blue) 13%,transparent);box-shadow:0 0 10px color-mix(in srgb,var(--blue) 15%,transparent)}\n.lg{font-size:12px;color:var(--mut);margin-top:7px;line-height:1.9}\n\n/* ---------- تم رنگی: انتخابگر ---------- */\n.themegrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:9px}\n.tsw{cursor:pointer;border:1px solid var(--line);border-radius:12px;padding:11px 8px 9px;text-align:center;background:rgba(4,9,22,.5);transition:transform .16s,border .16s,box-shadow .16s;position:relative}\n.tsw:hover{transform:translateY(-2px);border-color:var(--line2)}\n.tsw .sw{width:34px;height:34px;border-radius:50%;margin:0 auto 8px;box-shadow:0 4px 12px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.28)}\n.tsw .sn1{font-size:11px;font-weight:800;color:var(--txt);line-height:1.5}\n.tsw.act{border-color:var(--blue);box-shadow:0 0 0 2px color-mix(in srgb,var(--blue) 35%,transparent)}\n.tsw .stchip{position:absolute;top:5px;left:7px;font-size:8.5px;padding:1px 6px;border-radius:99px;background:var(--accGrad);color:#fff;font-weight:800}\n\n/* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */\n.pkfield{display:flex;align-items:center;gap:10px;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:8px 13px;font-size:14px;cursor:pointer;transition:border .2s,box-shadow .2s;user-select:none;min-height:47px}\n.pkfield:hover,.pkfield.open{border-color:var(--blue);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 18%,transparent)}\n.pkfield .pkic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0;color:var(--accHi)}\n.pkfield .pkic .icn{width:16px;height:16px}\n.pkfield .pklbl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;font-size:13.5px}\n.pkfield .pklbl.ph{color:var(--mut);font-weight:400}\n.pkfield .pkchev{color:var(--mut);transition:transform .25s;flex-shrink:0;display:grid}\n.pkfield.open .pkchev{transform:rotate(180deg)}\n.pks-mask{position:fixed;inset:0;background:rgba(2,5,14,.72);backdrop-filter:blur(7px);z-index:70;display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .22s}\n.pks-mask.show{opacity:1;pointer-events:auto}\n.pks{width:560px;max-width:100%;max-height:76vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-bottom:none;border-radius:22px 22px 0 0;padding:9px 16px 22px;transform:translateY(46px);transition:transform .26s cubic-bezier(.2,.9,.3,1.1);box-shadow:0 -18px 50px rgba(0,0,0,.55)}\n.pks-mask.show .pks{transform:translateY(0)}\n.pks-grip{width:44px;height:4.5px;border-radius:99px;background:var(--line2);margin:4px auto 8px}\n.pks-hd{display:flex;align-items:center;gap:9px;padding:4px 2px 11px;position:sticky;top:0;background:var(--card2);z-index:2}\n.pks-hd b{font-size:14.5px}\n.pks-hd .sp{flex:1}\n.pks-hd .pkx{cursor:pointer;color:var(--mut);display:grid;padding:5px;border-radius:9px;border:1px solid var(--line);transition:all .15s}\n.pks-hd .pkx:hover{color:var(--txt);border-color:var(--line2)}\n.pkopt{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid transparent;border-radius:13px;cursor:pointer;transition:all .15s;margin-bottom:4px}\n.pkopt:hover{background:color-mix(in srgb,var(--blue) 8%,transparent)}\n.pkopt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 14%,transparent)}\n.pkopt .pkic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex-shrink:0;color:var(--accHi);background:color-mix(in srgb,var(--blue) 13%,transparent);border:1px solid var(--line2)}\n.pkopt .pkic .icn{width:18px;height:18px}\n.pkopt .pkt{flex:1;min-width:0}\n.pkopt .pkt b{display:block;font-size:13.5px;color:var(--txt)}\n.pkopt .pkt span{display:block;font-size:10.5px;color:var(--mut);margin-top:2px;line-height:1.7}\n.pkopt .pkck{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--accGrad);color:#fff;flex-shrink:0}\n.pkopt .pkck .icn{width:12px;height:12px}\n@media(min-width:640px){.pks-mask{align-items:center;padding:18px}.pks{border-radius:20px;border-bottom:1px solid var(--line2);max-height:80vh}}\n/* ---------- مخزن آی‌پی پرسرعت ---------- */\n.rpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:8px;margin-top:9px}\n.rpit{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:11px;padding:8px 10px;background:rgba(5,10,24,.55);transition:border .15s,transform .15s}\n.rpit:hover{border-color:var(--line2);transform:translateY(-1px)}\n.rpit .rpi{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--cyan) 13%,transparent);border:1px solid var(--line2);color:var(--accHi);flex-shrink:0}\n.rpit .rpi .icn{width:14px;height:14px}\n.rpit .rpt{flex:1;min-width:0}\n.rpit .rpt b{display:block;font-size:10.8px;direction:ltr;text-align:right;font-family:ui-monospace,monospace;color:var(--accLt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rpit .rpt span{display:block;font-size:9.3px;color:var(--mut);margin-top:1.5px}\n.rpit .rpa{font-size:9.5px;font-weight:800;padding:4px 10px;border-radius:99px;border:1px solid var(--blue);color:var(--accHi);cursor:pointer;background:transparent;transition:all .15s;flex-shrink:0}\n.rpit .rpa:hover{background:color-mix(in srgb,var(--blue) 16%,transparent)}\n.rpit.in{border-color:color-mix(in srgb,var(--ok) 55%,transparent)}\n.rpfl{font-style:normal;font-size:11px;margin-inline-end:3px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}\n#rp-cc{font-size:10px;color:var(--accLt)}\n#rp-cc b{color:var(--accHi)}\n.rpit.in .rpa{border-color:var(--ok);color:var(--ok)}\n.rpit.testing .rpa{opacity:.55;pointer-events:none}\n\n/* ---------- فرم ساخت کاربر گروه‌بندی‌شده ---------- */\n.fgrp{border:1px solid var(--line);border-radius:14px;padding:15px 15px 9px;margin-bottom:13px;background:rgba(6,11,26,.45);position:relative}\n.fgrp::before{content:\'\';position:absolute;inset:0;border-radius:14px;pointer-events:none;opacity:0;transition:opacity .25s;\n background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 12%,transparent),transparent 45%,color-mix(in srgb,var(--cyan) 9%,transparent));}\n.fgrp:hover::before{opacity:1}\n.fgtitle{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:var(--accLt);margin-bottom:12px}\n.fgtitle .icn{width:15px;height:15px;color:var(--accHi)}\n.fgtitle .fnum{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}\n.nu-preview{border:1px dashed var(--line2);border-radius:14px;padding:13px 15px;margin-top:6px;background:color-mix(in srgb,var(--blue) 5%,transparent)}\n.nvp-title{font-size:12px;font-weight:800;color:var(--accLt);display:flex;align-items:center;gap:7px;margin-bottom:9px}\n.nvp-grid{display:flex;gap:7px;flex-wrap:wrap}\n.nvp{display:inline-flex;flex-direction:column;background:rgba(4,9,22,.6);border:1px solid var(--line);border-radius:10px;padding:6px 12px;min-width:88px}\n.nvp .n1{font-size:9.5px;color:var(--mut2)}\n.nvp .n2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:2px}\n.spin{animation:spin .9s linear infinite}\n\n/* ---------- زیباسازی: اورورا متحرک + رینگ مصرف + آواتار + کارت‌های تازه ---------- */\n.aurora{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}\n.aurora i{position:absolute;border-radius:50%;filter:blur(85px);opacity:.15;animation:aur 24s ease-in-out infinite alternate}\n.aurora i:nth-child(1){width:540px;height:540px;background:var(--aurA);top:-170px;right:-130px}\n.aurora i:nth-child(2){width:430px;height:430px;background:var(--aurB);bottom:-150px;left:-110px;animation-delay:-9s}\n.aurora i:nth-child(3){width:300px;height:300px;background:var(--aurC);top:42%;left:32%;opacity:.09;animation-delay:-15s}\n@keyframes aur{from{transform:translate(0,0) scale(1)}to{transform:translate(-72px,52px) scale(1.2)}}\n.ring3d{position:relative;width:88px;height:88px;flex-shrink:0;margin-right:auto;transform:translateZ(26px)}\n.ring3d svg{width:88px;height:88px;transform:rotate(-90deg);display:block}\n.ring3d circle{fill:none;stroke-width:7.5;stroke-linecap:round}\n.ring3d .bgc{stroke:color-mix(in srgb,var(--blue) 14%,transparent)}\n.ring3d .fgc{stroke:url(#rg);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--cyan) 50%,transparent));transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)}\n#rg stop:nth-child(1){stop-color:var(--blue)}\n#rg stop:nth-child(2){stop-color:var(--cyan)}\n.ring3d .rlbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center}\n.ring3d .rlbl b{font-size:15px;font-weight:900;color:var(--accHi);display:block;line-height:1.1}\n.ring3d .rlbl span{font-size:8.5px;color:var(--mut2);display:block;margin-top:1px}\n.rct{display:flex;align-items:center;gap:10px;padding:8.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}\n.rct:last-child{border-bottom:none}\n.uav{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:14px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}\n.rct .rn{font-weight:800;color:var(--txt)}\n.rct .rv{margin-right:auto;font-size:11px;color:var(--mut);white-space:nowrap;display:flex;align-items:center;gap:6px}\n.step{display:flex;align-items:flex-start;gap:10px;padding:8px 2px;font-size:12.5px;line-height:1.8}\n.step .sn{width:22px;height:22px;border-radius:8px;display:grid;place-items:center;font-size:10.5px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2);flex-shrink:0;margin-top:2px}\n.step .st-x{color:var(--mut)}\n.step .st-x b{color:var(--accLt)}\n.gstrow{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}\n.gst{flex:1;min-width:110px;background:rgba(6,11,26,.65);border:1px solid var(--line);border-radius:11px;padding:9px 12px;text-align:center}\n.gst .g1{font-size:10.5px;color:var(--mut2)}\n.gst .g2v{font-size:13.5px;font-weight:800;color:var(--accLt);margin-top:3px}\n.gst .g2v.hl{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}\n.panel-card.hoverglow{position:relative}\n.panel-card.hoverglow::before{content:\'\';position:absolute;inset:-1px;border-radius:var(--rad);padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;\n background:var(--ringGrad);\n -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.panel-card.hoverglow:hover::before{opacity:1}\n\n/* ---------- مودال ---------- */\n.mask{position:fixed;inset:0;background:rgba(2,5,14,.78);backdrop-filter:blur(6px);z-index:50;display:flex;align-items:center;justify-content:center;padding:18px}\n.modal{width:620px;max-width:97vw;max-height:92vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-radius:20px;padding:23px;\n box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px color-mix(in srgb,var(--blue) 14%,transparent);animation:fadein .22s ease}\n.modal h3{font-size:16px;margin-bottom:15px;display:flex;align-items:center;gap:9px}\n.mfoot{display:flex;gap:9px;justify-content:flex-start;margin-top:17px}\n.linkbox{display:flex;align-items:center;gap:8px;background:rgba(4,9,22,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:8px}\n.linkbox code{flex:1;direction:ltr;text-align:left;font-size:11px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}\n.linkbox .cp{cursor:pointer;font-size:11px;padding:4px 10px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;display:inline-flex;align-items:center;gap:5px}\n.linkbox .cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}\n.linkbox .cp .icn{width:12px;height:12px}\n.qrwrap{display:flex;justify-content:center;padding:16px;background:#fff;border-radius:14px;margin:13px 0}\n.qrwrap svg{width:230px;height:230px}\n#toast{position:fixed;bottom:26px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;\n padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:99;animation:fadein .2s ease}\n.sechd{display:flex;align-items:center;gap:11px;margin-bottom:14px;flex-wrap:wrap}\n.sechd .sp{flex:1}\n.inp-sm{max-width:220px}\n.kbd{direction:ltr;display:inline-block;background:color-mix(in srgb,var(--blue) 12%,transparent);border:1px solid var(--line);border-radius:7px;padding:2px 8px;font-size:11px;color:var(--accLt)}\n@media (max-width:900px){\n .app{flex-direction:column}\n aside{width:100%;height:auto;position:static;flex-direction:row;align-items:center;overflow-x:auto;padding:11px 13px;gap:9px}\n .side-brand{padding:0 5px 0 0}.side-brand .tg{display:none}\n .nav{flex-direction:row}.nav button{padding:9px 12px;font-size:12.5px;white-space:nowrap}.nav button span.txt{display:none}\n .nav .cnt{position:absolute;top:-4px;left:-4px;margin:0}\n .side-foot{margin:0;border:none;flex-direction:row;padding:0 0 0 8px}\n main{padding:17px 13px 34px}\n .f3,.f2{grid-template-columns:1fr}\n .g2{grid-template-columns:1fr}\n .hero-in{flex-direction:column;text-align:center}\n .hero-chips{justify-content:center}\n}\n/* ===== v2.6: انیمیشن‌های میکرو + بخش تلگرام + تم رنگین‌کمان ===== */\n@keyframes fadeUp{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}\n@keyframes popIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}\n@keyframes rippleX{to{transform:scale(3);opacity:0}}\n@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}\n@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}\n@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}\n@keyframes shakeX{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}\n@keyframes spinIn{from{opacity:0;transform:rotate(-120deg) scale(.6)}to{opacity:1;transform:rotate(0) scale(1)}}\n/* دکمه‌ها: ریپل + فشردن + درخشش */\n.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s,box-shadow .2s}\n.btn:hover{transform:translateY(-2px)}\n.btn:active{transform:translateY(0) scale(.94)}\n.btn:focus-visible{outline:2px solid var(--accHi);outline-offset:2px}\n.btn:not(.ghost):not(.danger)::before{content:\'\';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.34) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}\n.btn:not(.ghost):not(.danger):hover::before{animation:shineMove .9s ease}\n.btn.danger::before{content:\'\';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}\n.btn.danger:hover::before{animation:shineMove .9s ease}\n.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.38);pointer-events:none;animation:rippleX .65s ease-out forwards;z-index:1}\n.ghost .ripple{background:color-mix(in srgb,var(--blue) 26%,transparent)}\n.pkopt,.cp,.tsw,.roitem{position:relative;overflow:hidden}\n/* ورود کارت‌ها با تاخیر پلکانی */\nsection.sec.act>*{animation:fadeUp .5s cubic-bezier(.22,.9,.36,1) both}\nsection.sec.act>*:nth-child(2){animation-delay:.06s}\nsection.sec.act>*:nth-child(3){animation-delay:.12s}\nsection.sec.act>*:nth-child(4){animation-delay:.18s}\nsection.sec.act>*:nth-child(5){animation-delay:.24s}\nsection.sec.act>*:nth-child(6){animation-delay:.3s}\nsection.sec.act>*:nth-child(7){animation-delay:.36s}\n#login-card,#setup-card{animation:popIn .6s cubic-bezier(.34,1.56,.64,1)}\n.card3d.shake{animation:shakeX .5s ease}\n/* ردیف جدول + ناوبری */\ntbody tr{transition:background .18s,transform .18s}\ntbody tr:hover{background:color-mix(in srgb,var(--blue) 7%,transparent)}\n.nav button{transition:transform .18s,background .18s,color .18s}\n.nav button:hover{transform:translateX(-4px)}\n.nav button.act{transform:none}\n/* چیپ متصلین */\n.conns{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;padding:4px 12px;border-radius:99px;border:1px solid var(--line2);color:var(--mut);background:rgba(4,9,22,.5)}\n.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}\n.conns i{width:8px;height:8px;border-radius:99px;background:currentColor;flex-shrink:0}\n.conns.on i{animation:livePulse 1.7s infinite}\n/* ===== بخش پروکسی تلگرام ===== */\n.tg-gen{display:flex;flex-direction:column;gap:12px}\n.tg-big{width:100%;padding:15px;font-size:15.5px}\n.tgres{border:1px dashed var(--line2);border-radius:15px;padding:15px;animation:popIn .4s cubic-bezier(.34,1.56,.64,1) both;background:rgba(4,9,22,.45)}\n.tg-host{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:11px}\n.tg-host b{font-family:ui-monospace,monospace;font-size:13.5px;color:var(--accLt);direction:ltr}\n.tg-ms{font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}\n.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}\n.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}\n.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}\n.tg-ok{font-size:11px;color:var(--ok);border:1px solid rgba(47,217,138,.4);background:rgba(47,217,138,.08);border-radius:99px;padding:3px 10px;font-weight:700}\n.tg-links{display:flex;flex-direction:column;gap:8px}\n.tg-hist{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px}\n.tg-hist span{font-size:10.5px;font-family:ui-monospace,monospace;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3px 9px;color:var(--mut);background:rgba(4,9,22,.55);animation:fadeUp .4s both}\n.tg-sponsor{display:flex;align-items:center;gap:13px;border:1px solid color-mix(in srgb,#229ED9 36%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:15px;padding:14px}\n.tg-sponsor img{width:46px;height:46px;border-radius:50%;box-shadow:0 0 18px rgba(34,158,217,.45)}\n.bot-status{display:flex;flex-direction:column;gap:7px;font-size:12.5px}\n.bot-status .k{color:var(--mut);min-width:92px;display:inline-block}\n.bot-status .v{font-weight:700;color:var(--txt)}\n.stt-b{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}\n.stt-b.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}\n.stt-b.off{color:var(--mut);border-color:var(--line2);background:rgba(4,9,22,.5)}\n/* تم رنگین‌کمان */\n[data-theme="rainbow"]{--bg0:#0b0618;--bg1:#120a24;--card:rgba(28,17,58,.78);--card2:rgba(20,12,42,.92);\n  --line:rgba(190,160,255,.16);--line2:rgba(190,160,255,.34);--txt:#f0e9ff;--mut:#a89ac9;--mut2:#6f6194;\n  --ok:#2fd98a;--warn:#ffb020;--bad:#ff5470;--blue:#a78bfa;--cyan:#f0abfc;\n  --accLt:#e8dcff;--accHi:#c4b5fd;--glow:0 0 22px rgba(167,139,250,.4);\n  --accGrad:linear-gradient(135deg,#ff5f6d,#ffc371 30%,#7ee8fa 65%,#a88bff);\n  --accGrad2:linear-gradient(90deg,#ff5f6d,#a88bff,#7ee8fa);\n  --accTextGrad:linear-gradient(135deg,#ffd6a5,#ffadad 30%,#bdb2ff 65%,#a0f0ed)}\n[data-theme="rainbow"] .btn,[data-theme="rainbow"] .hero-in{background-size:200% 200%;animation:gradShift 7s ease infinite}\n[data-theme="rainbow"] .ring3d svg .fgc{stroke:url(#rg)}\n[data-theme="rainbow"] .hero-t1 b{background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}\n/* اسکرول‌بار و انتخاب رنگی */\n::selection{background:color-mix(in srgb,var(--blue) 40%,transparent);color:#fff}\n::-webkit-scrollbar{width:9px;height:9px}\n::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 32%,transparent);border-radius:99px;border:2px solid var(--bg0)}\n::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--blue) 55%,transparent)}\n::-webkit-scrollbar-track{background:transparent}\n/* آیکون‌های رنگی متنوع (تنوع رنگی کارت‌ها) */\n.panel-card:nth-child(4n) .hic{filter:hue-rotate(75deg)}\n.panel-card:nth-child(4n+1) .hic{filter:hue-rotate(160deg)}\n.panel-card:nth-child(4n+2) .hic{filter:hue-rotate(240deg)}\n.card.stat:nth-child(6n) .sic{filter:hue-rotate(70deg)}\n.card.stat:nth-child(6n+2) .sic{filter:hue-rotate(150deg)}\n.card.stat:nth-child(6n+4) .sic{filter:hue-rotate(230deg)}\n</style>\n</head>\n<body>\n\n\x3c!-- ================= اسپرایت آیکون‌های SVG ================= --\x3e\n<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>\n<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></symbol>\n<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>\n<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>\n<symbol id="i-act" viewBox="0 0 24 24"><path d="M3 12h4l2.5-7 4.5 14 2.5-7H21"/></symbol>\n<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>\n<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>\n<symbol id="i-chart" viewBox="0 0 24 24"><path d="M5 20v-9M12 20V4M19 20v-6"/></symbol>\n<symbol id="i-db" viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13"/><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8"/></symbol>\n<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>\n<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>\n<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>\n<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>\n<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="3.8"/><path d="M10.2 12.8 20 3M15.5 4.8l3.6 3.6M12.4 8l2.5 2.5"/></symbol>\n<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>\n<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>\n<symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20l4.5-1 11-11a2.12 2.12 0 0 0-3-3l-11 11z"/><path d="M13.5 6.5l3 3"/></symbol>\n<symbol id="i-pause" viewBox="0 0 24 24"><path d="M9 5.5v13M15 5.5v13"/></symbol>\n<symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5z"/></symbol>\n<symbol id="i-reset" viewBox="0 0 24 24"><path d="M4 4.5v5.2h5.2"/><path d="M4.6 13.8a8 8 0 1 0 1.7-7.6L4 9.7"/></symbol>\n<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 6.5h16"/><path d="M8.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h4.4a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l1 13A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5l1-13"/><path d="M10 10.5v6M14 10.5v6"/></symbol>\n<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>\n<symbol id="i-out" viewBox="0 0 24 24"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M9 6H5.5A1.5 1.5 0 0 0 4 7.5v11A1.5 1.5 0 0 0 5.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/></symbol>\n<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>\n<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>\n<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>\n<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>\n<symbol id="i-eyeoff" viewBox="0 0 24 24"><path d="M4 4l16 16"/><path d="M10.6 5.9a9.8 9.8 0 0 1 1.4-.4c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-2.4 3.2M6.6 6.9A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9.4 9.4 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></symbol>\n<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></symbol>\n<symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></symbol>\n<symbol id="i-x" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></symbol>\n<symbol id="i-wifi" viewBox="0 0 24 24"><path d="M3 9.5C8 4.8 16 4.8 21 9.5"/><path d="M6.5 13.5C9.9 10.6 14.1 10.6 17.5 13.5"/><path d="M10 17.2c1.2-1 2.8-1 4 0"/><circle cx="12" cy="19.6" r=".9"/></symbol>\n<symbol id="i-unit" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.3h16M9.3 9.3V20"/></symbol>\n<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>\n<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>\n<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>\n<symbol id="i-server" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="6.5" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.8h.01M17 10.5h.01"/></symbol>\n<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>\n<symbol id="i-pal" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .4 18c1.4 0 2.2-.9 2.2-2 0-.6-.3-1.1-.6-1.5-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.2A4.3 4.3 0 0 0 21 9.9C20.6 6.1 16.7 3 12 3z"/><circle cx="7.6" cy="10.6" r="1"/><circle cx="12" cy="7.4" r="1"/><circle cx="16.4" cy="10.6" r="1"/></symbol>\n<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>\n<symbol id="i-bot" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4.5M9.5 4.5h5"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M9.5 16.2h5"/><path d="M1.8 12.5v3M22.2 12.5v3"/></symbol>\n<symbol id="i-plane" viewBox="0 0 24 24"><path d="M21 4 3 11.2l6 2.1L11.2 20l2.6-5.4L21 4z"/><path d="M9 13.3 21 4"/></symbol>\n</defs></svg>\n\n\x3c!-- ================= ورود ================= --\x3e\n<div id="view-login" class="scene">\n  <div class="orb a"></div><div class="orb b"></div><div class="orb c"></div>\n  <div class="stars" id="stars"></div>\n  <div class="card3d" id="login-card">\n    <div class="shine"></div>\n    <div class="halo"><img class="av" src="',
      )
      .concat(
        G,
        '" alt="God"></div>\n    <div class="brand">GOD</div>\n    <div class="brand-sub">پنل مدیریت کانفیگ — ورود مدیر</div>\n    <div class="pwrap-lg"><input id="login-pass" type="password" placeholder="رمز عبور پنل" autocomplete="current-password"><button class="eye" id="login-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button></div>\n    <button class="btn" id="btn-login" style="margin-top:13px"><svg class="icn"><use href="#i-key"/></svg>ورود به پنل</button>\n    <div class="err" id="login-err"></div>\n    <div class="lg-chips">\n      <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>\n      <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="login-clock" dir="ltr">--:--:--</span></span>\n      <span class="chip on"><span class="dot"></span>اتصال امن TLS</span>\n    </div>\n    <div class="lg-note"><svg class="icn"><use href="#i-shield"/></svg><span>اتصال شما از دامنه رسمی Cloudflare با رمزگذاری انجام می‌شود؛ رمز پنل را فقط در اختیار افراد مورد اعتماد قرار دهید.</span></div>\n    <div class="auth-foot"><img class="av" src="',
      )
      .concat(G, '" alt=""><a href="')
      .concat(z, '" target="_blank">کانال تلگرام God</a></div>\n    <div class="ver-chip">نسخه ')
      .concat(
        N,
        '<span id="login-colo"></span></div>\n  </div>\n</div>\n\n\x3c!-- ================= راه‌اندازی اولیه ================= --\x3e\n<div id="view-setup" class="scene hide">\n  <div class="orb a"></div><div class="orb b"></div>\n  <div class="card3d" id="setup-card">\n    <div class="shine"></div>\n    <div class="halo"><img class="av" src="',
      )
      .concat(
        G,
        '" alt="God"></div>\n    <div class="brand">GOD</div>\n    <div class="brand-sub">راه‌اندازی اولیه — رمز مدیر را تعیین کنید</div>\n    <div class="field"><input id="setup-pass" type="password" placeholder="رمز عبور (حداقل ۵ کاراکتر)"></div>\n    <div class="field"><input id="setup-pass2" type="password" placeholder="تکرار رمز عبور"></div>\n    <button class="btn" id="btn-setup"><svg class="icn"><use href="#i-zap"/></svg>شروع پنل</button>\n    <div class="err" id="setup-err"></div>\n    <div class="ver-chip">نسخه ',
      )
      .concat(
        N,
        '</div>\n  </div>\n</div>\n\x3c!-- ================= اپلیکیشن ================= --\x3e\n<div id="view-app" class="app hide">\n  <div class="aurora"><i></i><i></i><i></i></div>\n  <aside>\n    <div class="side-brand">\n      <img class="av" src="',
      )
      .concat(
        G,
        '" alt="">\n      <div><div class="nm">GOD</div><div class="tg">پنل مدیریت کانفیگ</div></div>\n    </div>\n    <nav class="nav">\n      <button data-sec="dash" class="act"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="txt">داشبورد</span></button>\n      <button data-sec="users"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></svg><span class="txt">کاربران</span><span class="cnt hide" id="nav-users-count">0</span></button>\n      <button data-sec="add"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.6"/><path d="M3.2 19.6c.9-3.2 3.4-5 6.8-5s5.9 1.8 6.8 5"/><path d="M18.5 6.5v6M15.5 9.5h6"/></svg><span class="txt">ساخت کاربر</span></button>\n      <button data-sec="traffic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4.5v13M7.5 17.5l-3.2-3.4M7.5 17.5l3.2-3.4"/><path d="M16.5 19.5v-13M16.5 6.5l-3.2 3.4M16.5 6.5l3.2 3.4"/></svg><span class="txt">آپلود / دانلود</span></button>\n      \n      <button data-sec="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h0a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg><span class="txt">تنظیمات</span></button>\n    </nav>\n    <div class="side-foot">\n      <a href="',
      )
      .concat(z, '" target="_blank" id="side-telegram"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام</a>\n      <span>نسخه ')
      .concat(
        N,
        '</span>\n    </div>\n  </aside>\n\n  <main>\n    <div class="topbar">\n      <h1 id="page-title">داشبورد</h1>\n      <div class="sp"></div>\n      <span class="chip" id="kvchip"><span class="dot"></span>…</span>\n      <button class="btn ghost sm" id="btn-logout">خروج</button>\n    </div>\n\n    \x3c!-- ===== داشبورد ===== --\x3e\n    <section class="sec act" id="sec-dash">\n      <div class="notice hide" id="no-kv">اتصال KV تشخیص داده نشد — ساخت کاربر و ذخیره‌سازی دائمی غیرفعال است. در تنظیمات ورکر یک فضای KV با نام <span class="kbd">KV</span> متصل کنید.</div>\n\n      <div class="hero3d">\n        <div class="card hero-in">\n          <div class="hero-logo"><img class="av" src="',
      )
      .concat(
        G,
        ("\" alt=\"God\"></div>\n          <div style=\"min-width:0\">\n            <div class=\"hero-t1\">خوش آمدید به <b>گاد</b></div>\n            <div class=\"hero-t2\">پنل مدیریت کانفیگ "+atob('VkxFU1M=')+" over WebSocket — نسخه "),
      )
      .concat(
        N,
        ("</div>\n            <div class=\"hero-chips\">\n              <span class=\"chip on\"><span class=\"dot\"></span>پنل آنلاین است</span>\n              <span class=\"chip\"><svg class=\"icn\"><use href=\"#i-cal\"/></svg><span data-fadate>—</span></span>\n              <span class=\"chip\"><svg class=\"icn\"><use href=\"#i-clock\"/></svg><span id=\"dash-clock\" dir=\"ltr\">--:--:--</span></span>\n              <span class=\"chip\" id=\"hero-users\"><svg class=\"icn\"><use href=\"#i-users\"/></svg>۰ کاربر</span>\n              <span class=\"chip\" id=\"hero-req\" title=\"درخواست‌های امروز کلادفلر — بخش سهمیه‌ها را ببینید\"><svg class=\"icn\"><use href=\"#i-gauge\"/></svg>…</span>\n              <span class=\"chip\" id=\"hero-colo\" title=\"دیتاسنتر کلادفلر که به شما پاسخ می‌دهد — خودکار انتخاب می‌شود و بسته به اپراتور متفاوت است\"><svg class=\"icn\"><use href=\"#i-server\"/></svg><span dir=\"ltr\">…</span></span>\n              <span class=\"chip\" id=\"hero-host\"><svg class=\"icn\"><use href=\"#i-globe\"/></svg><span dir=\"ltr\">…</span></span>\n            </div>\n          </div>\n          <div class=\"ring3d\" title=\"مصرف کل از سهمیه تعیین‌شده\">\n            <svg viewBox=\"0 0 88 88\"><defs><linearGradient id=\"rg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2563eb\"/><stop offset=\"1\" stop-color=\"#19c8ff\"/></linearGradient></defs><circle class=\"bgc\" cx=\"44\" cy=\"44\" r=\"37\"/><circle class=\"fgc\" id=\"ring-fg\" cx=\"44\" cy=\"44\" r=\"37\" stroke-dasharray=\"232.5\" stroke-dashoffset=\"232.5\"/></svg>\n            <div class=\"rlbl\"><div><b id=\"ring-pct\">۰٪</b><span>مصرف کل</span></div></div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"grid g-stats\" style=\"margin-top:14px\">\n        <div class=\"card stat t3d hl\" data-tilt>\n          <div class=\"stat-top\"><span class=\"sic\"><svg class=\"icn\"><use href=\"#i-users\"/></svg></span><span class=\"lbl\">کاربران ساخته‌شده</span></div>\n          <div class=\"val\" id=\"st-users\">۰</div><div class=\"sub\">مجموع کاربران پنل</div>\n        </div>\n        <div class=\"card stat t3d hl\" data-tilt>\n          <div class=\"stat-top\"><span class=\"sic\"><svg class=\"icn\"><use href=\"#i-act\"/></svg></span><span class=\"lbl\">کاربران فعال</span></div>\n          <div class=\"val\" id=\"st-active\">۰</div><div class=\"sub\" id=\"st-off-sub\">غیرفعال: ۰ — منقضی: ۰</div>\n        </div>\n        <div class=\"card stat t3d\" data-tilt>\n          <div class=\"stat-top\"><span class=\"sic\"><svg class=\"icn\"><use href=\"#i-up\"/></svg></span><span class=\"lbl\">آپلود کل</span></div>\n          <div class=\"val\" id=\"st-up\">0 B</div><div class=\"sub\">از سمت کاربران به اینترنت</div>\n        </div>\n        <div class=\"card stat t3d\" data-tilt>\n          <div class=\"stat-top\"><span class=\"sic\"><svg class=\"icn\"><use href=\"#i-down\"/></svg></span><span class=\"lbl\">دانلود کل</span></div>\n          <div class=\"val\" id=\"st-down\">0 B</div><div class=\"sub\">از اینترنت به کاربران</div>\n        </div>\n        <div class=\"card stat t3d\" data-tilt>\n          <div class=\"stat-top\"><span class=\"sic\"><svg class=\"icn\"><use href=\"#i-chart\"/></svg></span><span class=\"lbl\">ترافیک کل</span></div>\n          <div class=\"val\" id=\"st-total\">0 B</div><div class=\"sub\" id=\"st-usage-sub\">آپلود + دانلود</div>\n        </div>\n        <div class=\"card stat t3d\" data-tilt>\n          <div class=\"stat-top\"><span class=\"sic\"><svg class=\"icn\"><use href=\"#i-db\"/></svg></span><span class=\"lbl\">سهمیه کل تعیین‌شده</span></div>\n          <div class=\"val\" id=\"st-quota\">∞</div><div class=\"sub\" id=\"st-quota-sub\">مجموع حجم کاربران</div>\n        </div>\n      </div>\n\n      <div class=\"grid g2\" style=\"margin-top:14px\">\n        <div class=\"panel-card t3d\" data-tilt>\n          <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-chart\"/></svg></span>بیشترین مصرف <span class=\"ln\"></span></h2>\n          <div id=\"dash-top\"></div>\n        </div>\n        <div class=\"panel-card t3d hoverglow\" data-tilt>\n          <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-info\"/></svg></span>وضعیت سیستم <span class=\"ln\"></span></h2>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-zap\"/></svg>موتور</span><span class=\"v\">"+atob('VkxFU1M=')+" over WS</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-info\"/></svg>نسخه پنل</span><span class=\"v\" id=\"si-ver\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-globe\"/></svg>دامنه اتصال</span><span class=\"v\" id=\"si-host\" title=\"کلیک = کپی دامنه\" style=\"cursor:pointer\">—</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-db\"/></svg>فضای KV</span><span class=\"v\" id=\"si-kv\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-gauge\"/></svg>درخواست‌های امروز</span><span class=\"v\" id=\"si-req\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-db\"/></svg>حجم مصرفی KV</span><span class=\"v\" id=\"si-kvsz\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-shield\"/></svg>ProxyIP پشتیبان</span><span class=\"v\" id=\"si-proxy\">—</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-globe\"/></svg>آی‌پی‌های دلخواه</span><span class=\"v\" id=\"si-addrs\">—</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-pal\"/></svg>تم فعال</span><span class=\"v\" id=\"si-theme\">—</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-gauge\"/></svg>تأخیر پاسخ پنل</span><span class=\"v\" id=\"si-ping\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-clock\"/></svg>زمان سرور</span><span class=\"v\" id=\"si-time\">--:--:--</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-edit\"/></svg>نوشتن KV امروز</span><span class=\"v\" id=\"si-wr\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\"><svg class=\"icn\"><use href=\"#i-gauge\"/></svg>بازنشانی سهمیه تا</span><span class=\"v\" id=\"si-reset\">--:--:--</span></div>\n        </div>\n      </div>\n\n      <div class=\"panel-card t3d hoverglow\" data-tilt style=\"margin-top:14px\">\n        <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-gauge\"/></svg></span>سهمیه‌های کلادفلر — پلن رایگان <span class=\"ln\"></span><span class=\"livchip\" id=\"q-srcchip\">زنده</span></h2>\n        <div class=\"qgrid\">\n          <div class=\"qitem\">\n            <div class=\"qh\"><svg class=\"icn\"><use href=\"#i-globe\"/></svg><span class=\"qn\">درخواست‌های امروز</span></div>\n            <div class=\"qv\" id=\"qv-req\">— / —</div>\n            <div class=\"qbar\"><i id=\"qb-req\"></i></div>\n            <div class=\"qfoot\"><span class=\"qst ok\" id=\"qs-req\">آزاد</span><span class=\"qpct ok\" id=\"qp-req\">۰٪</span></div>\n            <div class=\"qsub\">سقف پلن رایگان: ۱۰۰٬۰۰۰ درخواست در روز — پنل، ساب و اتصال‌های همه‌ی کاربران شمرده می‌شوند.</div>\n          </div>\n          <div class=\"qitem\">\n            <div class=\"qh\"><svg class=\"icn\"><use href=\"#i-db\"/></svg><span class=\"qn\">حجم مصرفی KV</span></div>\n            <div class=\"qv\" id=\"qv-kv\">— / —</div>\n            <div class=\"qbar\"><i id=\"qb-kv\"></i></div>\n            <div class=\"qfoot\"><span class=\"qst ok\" id=\"qs-kv\">آزاد</span><span class=\"qpct ok\" id=\"qp-kv\">۰٪</span></div>\n            <div class=\"qsub\" id=\"qs2-kv\">سقف: ۱ گیگابایت — داده‌های کاربران و تنظیمات پنل.</div>\n          </div>\n          <div class=\"qitem\">\n            <div class=\"qh\"><svg class=\"icn\"><use href=\"#i-edit\"/></svg><span class=\"qn\">نوشتن KV امروز</span></div>\n            <div class=\"qv\" id=\"qv-wr\">— / —</div>\n            <div class=\"qbar\"><i id=\"qb-wr\"></i></div>\n            <div class=\"qfoot\"><span class=\"qst ok\" id=\"qs-wr\">آزاد</span><span class=\"qpct ok\" id=\"qp-wr\">۰٪</span></div>\n            <div class=\"qsub\">سقف: ۱٬۰۰۰ نوشتن در روز — ساخت کاربر، ذخیره تنظیمات و ثبت مصرف.</div>\n          </div>\n          <div class=\"qitem\">\n            <div class=\"qh\"><svg class=\"icn\"><use href=\"#i-eye\"/></svg><span class=\"qn\">خواندن KV امروز</span></div>\n            <div class=\"qv\" id=\"qv-rd\">— / —</div>\n            <div class=\"qbar\"><i id=\"qb-rd\"></i></div>\n            <div class=\"qfoot\"><span class=\"qst ok\" id=\"qs-rd\">آزاد</span><span class=\"qpct ok\" id=\"qp-rd\">۰٪</span></div>\n            <div class=\"qsub\">سقف: ۱۰۰٬۰۰۰ خواندن در روز — نمایش لیست کاربران و صفحه‌ی اشتراک.</div>\n          </div>\n        </div>\n        <div class=\"qbanner\" id=\"q-banner\" style=\"display:none\"></div>\n        <div style=\"margin-top:14px\">\n          <div style=\"font-size:12px;color:var(--mut);display:flex;align-items:center;gap:7px;font-weight:700\"><svg class=\"icn\"><use href=\"#i-chart\"/></svg>روند درخواست‌های ۷ روز اخیر</div>\n          <div class=\"qhist\" id=\"q-hist\"></div>\n        </div>\n        <div class=\"qmeta\">\n          <span><svg class=\"icn\"><use href=\"#i-clock\"/></svg> بازنشانی سهمیه تا <b id=\"q-reset-in\">--:--:--</b></span>\n          <span id=\"q-scan\">…</span>\n          <span class=\"mut\" id=\"q-srcnote\">شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند</span>\n        </div>\n      </div>\n\n      <div class=\"grid g2\" style=\"margin-top:14px\">\n        <div class=\"panel-card t3d hoverglow\" data-tilt>\n          <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-user\"/></svg></span>کاربران تازه <span class=\"ln\"></span></h2>\n          <div id=\"dash-recent\"></div>\n        </div>\n        <div class=\"panel-card t3d hoverglow\" data-tilt>\n          <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-key\"/></svg></span>راهنمای سریع اتصال <span class=\"ln\"></span></h2>\n          <div class=\"step\"><span class=\"sn\">۱</span><span class=\"st-x\">در بخش <b>ساخت کاربر</b> یک کاربر با حجم و مدت اعتبار بسازید.</span></div>\n          <div class=\"step\"><span class=\"sn\">۲</span><span class=\"st-x\">روی آیکون <b>QR</b> بزنید و لینک اشتراک اختصاصی را کپی کنید.</span></div>\n          <div class=\"step\"><span class=\"sn\">۳</span><span class=\"st-x\">در نرم‌افزار ("+atob('djJyYXk=')+"NG، "+atob('SGlkZGlmeQ==')+"، "+atob('U3RyZWlzYW5k')+"…) اشتراک را <b>ایمپورت</b> کنید.</span></div>\n          <div class=\"step\"><span class=\"sn\">۴</span><span class=\"st-x\">یک بار <b>به‌روزرسانی اشتراک</b> بزنید و وصل شوید.</span></div>\n          <div class=\"gstrow\">\n            <div class=\"gst\"><div class=\"g1\">پروتکل</div><div class=\"g2v\">"+atob('VkxFU1M=')+"</div></div>\n            <div class=\"gst\"><div class=\"g1\">شبکه</div><div class=\"g2v\">WebSocket</div></div>\n            <div class=\"gst\"><div class=\"g1\">امنیت</div><div class=\"g2v hl\">TLS</div></div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"panel-card\" style=\"margin-top:14px\">\n        <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-zap\"/></svg></span>دسترسی سریع <span class=\"ln\"></span></h2>\n        <div style=\"display:flex;gap:9px;flex-wrap:wrap\">\n          <button class=\"btn\" id=\"q-add\"><svg class=\"icn\"><use href=\"#i-plus\"/></svg>ساخت کاربر جدید</button>\n          <button class=\"btn ghost\" id=\"q-users\"><svg class=\"icn\"><use href=\"#i-users\"/></svg>مشاهده کاربران</button>\n          <button class=\"btn ghost\" id=\"q-refresh\"><svg class=\"icn\"><use href=\"#i-refresh\"/></svg>به‌روزرسانی آمار</button>\n          <button class=\"btn ghost\" id=\"q-subcopy\"><svg class=\"icn\"><use href=\"#i-link\"/></svg>کپی اشتراک مدیر</button>\n          <button class=\"btn ghost\" id=\"q-theme\"><svg class=\"icn\"><use href=\"#i-pal\"/></svg>تم رنگی</button>\n        </div>\n        <div class=\"tgcard\">\n          <img class=\"av\" src=\""),
      )
      .concat(
        G,
        '" alt="">\n          <div>\n            <div style="font-weight:800;font-size:13.5px">کانال پشتیبانی God</div>\n            <a href="',
      )
      .concat(z, '" target="_blank" id="dash-telegram" dir="ltr">')
      .concat(
        z,
        '</a>\n          </div>\n        </div>\n      </div>\n    </section>\n\n    \x3c!-- ===== کاربران ===== --\x3e\n    <section class="sec" id="sec-users">\n      <div class="sechd">\n        <input class="inp-sm" id="user-search" placeholder="جستجوی کاربر…">\n        <div class="sp"></div>\n        <button class="btn sm" id="u-add"><svg class="icn"><use href="#i-plus"/></svg>کاربر جدید</button>\n        <button class="btn ghost sm" id="u-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی</button>\n      </div>\n      <div class="tblwrap">\n        <table>\n          <thead><tr><th>کاربر</th><th>وضعیت</th><th>متصل</th><th>حجم مصرفی / سهمیه</th><th>انقضا</th><th>سرعت</th><th>پورت‌ها</th><th>عملیات</th></tr></thead>\n          <tbody id="users-body"></tbody>\n        </table>\n      </div>\n    </section>\n\n    \x3c!-- ===== ساخت کاربر (فرم گروه‌بندی‌شده + پیش‌نمایش زنده) ===== --\x3e\n    <section class="sec" id="sec-add">\n      <div class="panel-card" style="max-width:880px">\n        <h2><span class="hic"><svg class="icn"><use href="#i-plus"/></svg></span>ساخت کاربر جدید <span class="ln"></span></h2>\n\n        <div class="fgrp">\n          <div class="fgtitle"><span class="fnum">۱</span><svg class="icn"><use href="#i-user"/></svg>مشخصات کاربر</div>\n          <div class="frow f2">\n            <div><label>نام کاربری (لاتین، ۲ تا ۲۴ کاراکتر)</label><input id="nu-name" placeholder="مثلاً: ali1" dir="ltr"></div>\n            <div><label>یادداشت (اختیاری)</label><input id="nu-note" placeholder="مثلاً: مخصوص گوشی علی"></div>\n          </div>\n        </div>\n\n        <div class="fgrp">\n          <div class="fgtitle"><span class="fnum">۲</span><svg class="icn"><use href="#i-sim"/></svg>اپراتور و اثر انگشت TLS</div>\n          <div class="frow f2">\n            <div>\n              <label>سیم‌کارت / اپراتور (اختیاری)</label>\n              <div class="pkfield" id="nu-op"></div>\n            </div>\n            <div>\n              <label>اثر انگشت TLS (فینگرپرینت)</label>\n              <div class="pkfield" id="nu-fp"></div>\n            </div>\n          </div>\n          <div class="lg">اپراتور به‌عنوان <b>برچسب</b> روی کاربر ثبت می‌شود (در جدول، تگ کانفیگ‌ها و صفحه اشتراک دیده می‌شود). اثر انگشت TLS هم مثل پنل‌های حرفه‌ای انتخاب می‌شود — کروم، فایرفاکس، سافاری، iOS، اندروید، اج یا تصادفی — و در لینک‌ها با پارامتر <b>fp</b> اعمال می‌شود. اتصال همیشه از دامنه خودِ کلادفلر انجام می‌گیرد.</div>\n        </div>\n\n        <div class="fgrp">\n          <div class="fgtitle"><span class="fnum">۳</span><svg class="icn"><use href="#i-db"/></svg>حجم و مدت اعتبار</div>\n          <div class="frow f2">\n            <div>\n              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-unlimited"> حجم نامحدود</label>\n              <div style="display:flex;gap:8px"><input id="nu-quota" type="number" min="0" step="any" placeholder="حجم" dir="ltr"><div class="pkfield" id="nu-unit" style="max-width:148px;flex-shrink:0"></div></div>\n            </div>\n            <div>\n              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-noexpiry"> بدون انقضا</label>\n              <div style="display:flex;gap:8px">\n                <input id="nu-days" type="number" min="0" placeholder="روز" dir="ltr">\n                <input id="nu-hours" type="number" min="0" placeholder="ساعت" dir="ltr">\n                <input id="nu-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">\n              </div>\n            </div>\n          </div>\n        </div>\n\n        <div class="fgrp">\n          <div class="fgtitle"><span class="fnum">۴</span><svg class="icn"><use href="#i-zap"/></svg>سرعت، پورت‌ها و تعداد افراد</div>\n          <div class="frow f3">\n            <div>\n              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-nospeed" checked> سرعت نامحدود</label>\n              <input id="nu-speed" type="number" min="0" step="any" placeholder="محدودیت سرعت (مگابیت بر ثانیه)" disabled dir="ltr">\n            </div>\n            <div>\n              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-allports" checked> همه پورت‌ها</label>\n              <div class="pgrid" id="nu-ports"></div>\n            </div>\n            <div>\n              <label>حداکثر اتصال همزمان (تعداد افراد)</label>\n              <input id="nu-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="چند نفر می‌توانند همزمان با این کانفیگ وصل باشند">\n            </div>\n          </div>\n          <div class="lg">راهنما: حجم = سقف مصرف کل (آپلود + دانلود). انقضا = مهلت استفاده. سرعت به‌ازای هر کاربر اعمال می‌شود. «تعداد افراد» یعنی حداکثر چند نفر (بر اساس IP یکتا) همزمان با این کانفیگ مجازند — هر نفر ممکن است چندین اتصال همزمان باز کند و شمارش دقیقاً بر پایه‌ی نفر است، نه تعداد اتصال. تعداد متصلینِ لحظه‌ای در جدول کاربران و صفحه اشتراک نمایش داده می‌شود. اگر پورت‌های خاصی انتخاب شوند، اتصال فقط از همان پورت‌ها پذیرفته می‌شود.</div>\n        </div>\n\n        <div class="nu-preview">\n          <div class="nvp-title"><svg class="icn"><use href="#i-info"/></svg>پیش‌نمایش زنده کاربر</div>\n          <div class="nvp-grid" id="nu-preview-grid"></div>\n        </div>\n\n        <div class="err" id="nu-err"></div>\n        <div class="mfoot">\n          <button class="btn" id="btn-nu-create" style="min-width:170px"><svg class="icn"><use href="#i-plus"/></svg><span>ساخت کاربر</span></button>\n          <button class="btn ghost" id="btn-nu-reset"><svg class="icn"><use href="#i-reset"/></svg>خالی کردن فرم</button>\n        </div>\n      </div>\n    </section>\n\n    \x3c!-- ===== ترافیک ===== --\x3e\n    <section class="sec" id="sec-traffic">\n      <div class="sechd">\n        <span class="mut">تفکیک آپلود و دانلود به‌ازای هر کاربر</span>\n        <div class="sp"></div>\n        <button class="btn ghost sm" id="t-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی</button>\n      </div>\n      <div class="tblwrap">\n        <table>\n          <thead><tr><th>کاربر</th><th><svg class="icn"><use href="#i-up"/></svg> آپلود</th><th><svg class="icn"><use href="#i-down"/></svg> دانلود</th><th>جمع</th><th>سهمیه</th><th>عملیات</th></tr></thead>\n          <tbody id="traffic-body"></tbody>\n          <tfoot><tr style="background:rgba(10,19,42,.9)"><td style="font-weight:800">جمع کل</td><td id="tr-total-up" style="font-weight:700">0 B</td><td id="tr-total-down" style="font-weight:700">0 B</td><td id="tr-total-all" style="font-weight:800;color:#7db4ff">0 B</td><td colspan="2"></td></tr></tfoot>\n        </table>\n      </div>\n    </section>\n\n    \n\n    \x3c!-- ===== تنظیمات (رمز + تم رنگی + پروکسی/آی‌پی) ===== --\x3e\n    <section class="sec" id="sec-settings">\n      <div class="locknote">\n        <svg class="icn"><use href="#i-shield"/></svg>\n        <span>پارت‌های فنی پنل (پورت‌ها، کانال تلگرام و توکن اشتراک) <b>قفل</b> شده‌اند و فقط نمایش داده می‌شوند. موارد قابل تغییر: <b>رمز پنل</b>، <b>تم رنگی</b>، <b>پروکسی‌ها</b> و <b>آی‌پی‌های دلخواه</b>.</span>\n      </div>\n      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(330px,1fr))">\n        <div class="panel-card t3d" data-tilt id="theme-card">\n          <h2><span class="hic"><svg class="icn"><use href="#i-pal"/></svg></span>تم رنگی <span class="ln"></span></h2>\n          <div class="note" style="margin-bottom:12px">تم دلخواه را انتخاب کنید — بلافاصله روی پنل اعمال و برای همه‌ی بازدیدها (شامل صفحه اشتراک) ذخیره می‌شود.</div>\n          <div class="themegrid" id="theme-grid"></div>\n          <div class="err" id="theme-msg"></div>\n        </div>\n        <div class="panel-card t3d" data-tilt>\n          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>تغییر رمز پنل <span class="ln"></span></h2>\n          <label>رمز جدید (حداقل ۵ کاراکتر)</label>\n          <div class="pwrap-lg" style="display:flex;gap:8px;align-items:stretch">\n            <div style="position:relative;flex:1">\n              <input id="set-newpass" type="password" placeholder="رمز جدید" style="padding-left:46px">\n              <button class="eye" id="set-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button>\n            </div>\n            <button class="btn sm" id="btn-set-pass">ثبت رمز</button>\n          </div>\n          <div class="err" id="set-err"></div>\n          <div class="note" style="margin-top:10px">پس از تغییر رمز، در ورود بعدی از رمز جدید استفاده کنید.</div>\n        </div>\n        <div class="panel-card t3d" data-tilt>\n          <h2><span class="hic"><svg class="icn"><use href="#i-globe"/></svg></span>پورت‌ها <span class="ln"></span><span class="lockchip">قفل</span></h2>\n          <label>پورت‌های TLS</label><div class="pgrid" id="ro-tlsports" style="margin-bottom:11px"></div>\n          <label>پورت‌های بدون TLS</label><div class="pgrid" id="ro-plainports"></div>\n        </div>\n        <div class="panel-card t3d" data-tilt>\n          <h2><span class="hic"><svg class="icn"><use href="#i-shield"/></svg></span>پروکسی‌ها و آی‌پی‌ها <span class="ln"></span></h2>\n          <label>ProxyIP ها — برای بازکردن سایت‌هایی که پشت کلادفلرند</label>\n          <div id="ed-proxyips" style="margin-bottom:9px"></div>\n          <div style="display:flex;gap:8px;align-items:center">\n            <input id="add-proxyip" placeholder="host یا host:port" dir="ltr" style="max-width:220px">\n            <button class="btn ghost sm" id="btn-add-proxyip">افزودن</button>\n          </div>\n          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">\n            <button class="btn sm" id="btn-save-proxyips">ذخیره پروکسی‌ها</button>\n            <span class="mut" id="savep-msg"></span>\n          </div>\n          <div style="margin-top:16px;padding-top:13px;border-top:1px dashed var(--line)">\n            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-zap"/></svg>مخزن آی‌پی‌های پرسرعت — <span id="rp-count">۱۰</span> آی‌پی آماده <span id="rp-cc" class="mut" style="margin-inline-start:6px">کشور خروجی غالب: هلند 🇳🇱</span></label>\n            <div class="lg" style="margin-top:4px">هر آی‌پی با یک ضربه به پنل اضافه می‌شود؛ دکمه «تست» زمان اتصال واقعی را از سرور پنل اندازه می‌گیرد. سرورهای هلند با relay واقعی SNI تأیید شده‌اند (خروجی cf-ray=AMS) و روی اجرای تازه‌ی پنل، ۴ آی‌پی هلند + ۲ پشتیبان به‌صورت خودکار ثبت می‌شوند.</div>\n            <div class="rpgrid" id="proxyrepo"></div>\n            <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">\n              <button class="btn ghost sm" id="btn-repo-testall"><svg class="icn"><use href="#i-zap"/></svg>تست همه</button>\n              <button class="btn ghost sm" id="btn-repo-addall"><svg class="icn"><use href="#i-plus"/></svg>افزودن همه</button>\n              <span class="mut" id="repo-msg"></span>\n            </div>\n          </div>\n          <label style="margin-top:14px;display:block">آی‌پی‌های دلخواه — هر آی‌پی یک لینک اضافه در اشتراک می‌سازد</label>\n          <div id="ed-addresses" style="margin-bottom:9px"></div>\n          <div style="display:flex;gap:8px;align-items:center">\n            <input id="add-address" placeholder="آی‌پی یا دامنه" dir="ltr" style="max-width:220px">\n            <button class="btn ghost sm" id="btn-add-address">افزودن</button>\n          </div>\n          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">\n            <button class="btn sm" id="btn-save-addresses">ذخیره آی‌پی‌ها</button>\n            <span class="mut" id="savea-msg"></span>\n          </div>\n          <label style="margin-top:14px;display:block">تست اتصال</label>\n          <div style="display:flex;gap:8px;align-items:center">\n            <input id="set-testip" placeholder="تست ProxyIP (host:port)" dir="ltr" style="max-width:210px">\n            <button class="btn ghost sm" id="btn-test">تست اتصال</button>\n            <span class="mut" id="test-result"></span>\n          </div>\n        </div>\n        <div class="panel-card t3d" data-tilt>\n          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>کانال تلگرام <span class="ln"></span><span class="lockchip">قفل</span></h2>\n          <div class="tgcard" style="margin-top:4px">\n            <span class="tgi"><svg class="icn"><use href="#i-send"/></svg></span>\n            <div>\n              <div style="font-weight:800;font-size:13.5px">کانال پشتیبانی God</div>\n              <a id="ro-telegram" href="',
      )
      .concat(z, '" target="_blank" dir="ltr" style="font-size:12px">')
      .concat(
        z,
        '</a>\n            </div>\n          </div>\n          <div class="note" style="margin-top:12px">این لینک در صفحه ورود، داشبورد و صفحه اشتراک نمایش داده می‌شود و از تنظیمات قابل تغییر نیست.</div>\n        </div>\n        <div class="panel-card t3d" data-tilt>\n          <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>اشتراک مدیر <span class="ln"></span></h2>\n          <label>لینک اشتراک کل (همه کاربران)</label>\n          <div class="linkbox"><code id="set-suburl"></code><span class="cp" id="cp-suball"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>\n          <div class="note" style="margin-top:11px">این لینک را فقط برای خودتان نگه دارید؛ شامل کانفیگ همه کاربران فعال است.</div>\n        </div>\n        <div class="panel-card t3d" data-tilt>\n          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>درباره پنل <span class="ln"></span></h2>\n          <div class="sysrow"><span class="k">نام پنل</span><span class="v">God</span></div>\n          <div class="sysrow"><span class="k">نسخه</span><span class="v">',
      )
      .concat(
        N,
        ("</span></div>\n          <div class=\"sysrow\"><span class=\"k\">موتور</span><span class=\"v\">"+atob('VkxFU1M=')+" over WebSocket</span></div>\n          <div class=\"sysrow\"><span class=\"k\">اجرا روی</span><span class=\"v\">Cloudflare Workers</span></div>\n          <div class=\"sysrow\"><span class=\"k\">تعداد تم‌های رنگی</span><span class=\"v\" id=\"ab-themes\">۸</span></div>\n          <div class=\"sysrow\"><span class=\"k\">سهمیه درخواست روزانه</span><span class=\"v\">۱۰۰٬۰۰۰</span></div>\n          <div class=\"sysrow\"><span class=\"k\">سهمیه حجم KV</span><span class=\"v\">۱ گیگابایت</span></div>\n          <div class=\"sysrow\"><span class=\"k\">درخواست‌های امروز</span><span class=\"v\" id=\"ab-req\">…</span></div>\n          <div class=\"sysrow\"><span class=\"k\">دیتاسنتر</span><span class=\"v\" id=\"ab-colo\">—</span></div>\n          <div class=\"sysrow\"><span class=\"k\">مسیرهای مستقیم IP</span><span class=\"v\" id=\"ab-entries\">—</span></div>\n          <div class=\"sysrow\"><span class=\"k\">تأخیر پاسخ پنل</span><span class=\"v\" id=\"ab-ping\">—</span></div>\n          <div class=\"lg\">راهنمای کشور و پینگ: کلادفلر خودکار و نزدیک‌ترین دیتاسنتر را به شما اختصاص می‌دهد (بسته به اپراتور، معمولاً هنگ‌کنگ یا اروپا). روی Cloudflare Workers امکان ثابت‌کردن کشور دیتاسنتر (مثلاً هلند) وجود ندارد — این محدودیت خودِ کلادفلر است، نه پنل. پینگ نمایش‌داده‌شده «بهترین از ۳ اندازه‌گیری» است تا نوسان شبکه عددها را خراب نکند؛ کیفیت اتصال کاربرانتان به اپراتور و مسیر بین‌الملل آن‌ها بستگی دارد.</div>\n        </div>\n      </div>\n    </section>\n  </main>\n</div>\n\n<!-- ================= مودال لینک‌ها ================= -->\n<div class=\"mask hide\" id=\"m-links\">\n  <div class=\"modal\">\n    <h3>کانفیگ‌های <span id=\"ml-title\" style=\"color:#7db4ff\"></span></h3>\n    <label>لینک اشتراک اختصاصی این کاربر (برای نرم‌افزارهای "+atob('djJyYXk=')+")</label>\n    <div class=\"linkbox\"><code id=\"ml-sub\" dir=\"ltr\"></code><span class=\"cp\" id=\"cp-sub\"><svg class=\"icn\"><use href=\"#i-copy\"/></svg>کپی</span></div>\n    <label style=\"margin-top:6px\">UUID کاربر</label>\n    <div class=\"linkbox\"><code id=\"ml-uuid\" dir=\"ltr\"></code><span class=\"cp\" id=\"cp-uuid\"><svg class=\"icn\"><use href=\"#i-copy\"/></svg>کپی</span></div>\n    <div style=\"display:flex;gap:8px;margin:9px 0 13px;flex-wrap:wrap\">\n      <a class=\"btn ghost sm\" id=\"ml-web\" target=\"_blank\"><svg class=\"icn\"><use href=\"#i-out\"/></svg>صفحه اشتراک</a>\n      <button class=\"btn ghost sm\" id=\"ml-copyall\"><svg class=\"icn\"><use href=\"#i-copy\"/></svg>کپی همه لینک‌ها</button>\n      <button class=\"btn ghost sm\" id=\"ml-subqr\"><svg class=\"icn\"><use href=\"#i-qr\"/></svg>QR اشتراک</button>\n    </div>\n    <div id=\"ml-list\"></div>\n    <div class=\"qrwrap hide\" id=\"ml-qr\"></div>\n    <div class=\"mfoot\"><button class=\"btn ghost\" id=\"ml-close\">بستن</button></div>\n  </div>\n</div>\n\n<!-- ================= مودال ویرایش ================= -->\n<div class=\"mask hide\" id=\"m-edit\">\n  <div class=\"modal\">\n    <h3>ویرایش کاربر <span id=\"ed-name\" style=\"color:#7db4ff\"></span></h3>\n    <div class=\"frow f2\">\n      <div>\n        <label class=\"chk\" style=\"margin-bottom:7px\"><input type=\"checkbox\" id=\"ed-unlimited\"> حجم نامحدود</label>\n        <div style=\"display:flex;gap:8px\"><input id=\"ed-quota\" type=\"number\" min=\"0\" step=\"any\" dir=\"ltr\"><div class=\"pkfield\" id=\"ed-unit\" style=\"max-width:148px;flex-shrink:0\"></div></div>\n      </div>\n      <div>\n        <label class=\"chk\" style=\"margin-bottom:7px\"><input type=\"checkbox\" id=\"ed-noexpiry\"> بدون انقضا</label>\n        <div style=\"display:flex;gap:8px\">\n          <input id=\"ed-days\" type=\"number\" min=\"0\" placeholder=\"روز\" dir=\"ltr\">\n          <input id=\"ed-hours\" type=\"number\" min=\"0\" placeholder=\"ساعت\" dir=\"ltr\">\n          <input id=\"ed-mins\" type=\"number\" min=\"0\" placeholder=\"دقیقه\" dir=\"ltr\">\n        </div>\n      </div>\n    </div>\n    <div class=\"frow f2\">\n      <div>\n        <label class=\"chk\" style=\"margin-bottom:7px\"><input type=\"checkbox\" id=\"ed-nospeed\"> سرعت نامحدود</label>\n        <input id=\"ed-speed\" type=\"number\" min=\"0\" step=\"any\" placeholder=\"مگابیت بر ثانیه\" dir=\"ltr\">\n      </div>\n      <div>\n        <label class=\"chk\" style=\"margin-bottom:7px\"><input type=\"checkbox\" id=\"ed-enabled\"> کاربر فعال باشد</label>\n        <label>حداکثر اتصال همزمان (تعداد افراد)</label>\n        <input id=\"ed-maxconn\" type=\"number\" min=\"1\" max=\"50\" value=\"10\" dir=\"ltr\" style=\"max-width:120px\">\n        <label class=\"chk\" style=\"margin-top:7px\"><input type=\"checkbox\" id=\"ed-allports\"> همه پورت‌ها</label>\n      </div>\n    </div>\n    <div><label>پورت‌های مجاز</label><div class=\"pgrid\" id=\"ed-ports\"></div></div>\n    <div style=\"margin-top:13px\"><label>یادداشت</label><input id=\"ed-note\"></div>\n    <div class=\"frow f2\" style=\"margin-top:13px\">\n      <div><label>سیم‌کارت / اپراتور</label><div class=\"pkfield\" id=\"ed-op\"></div></div>\n      <div><label>اثر انگشت TLS (فینگرپرینت)</label><div class=\"pkfield\" id=\"ed-fp\"></div></div>\n    </div>\n    <div class=\"err\" id=\"ed-err\"></div>\n    <div class=\"mfoot\"><button class=\"btn\" id=\"btn-ed-save\"><svg class=\"icn\"><use href=\"#i-check\"/></svg>ذخیره تغییرات</button><button class=\"btn ghost\" id=\"ed-close\">انصراف</button></div>\n  </div>\n</div>\n\n<!-- ================= مودال تأیید ================= -->\n<div class=\"mask hide\" id=\"m-confirm\">\n  <div class=\"modal\" style=\"width:430px\">\n    <h3>تأیید عملیات</h3>\n    <div class=\"note\" id=\"mc-text\"></div>\n    <div class=\"mfoot\"><button class=\"btn danger\" id=\"mc-yes\">بله، انجام بده</button><button class=\"btn ghost\" id=\"mc-no\">انصراف</button></div>\n  </div>\n</div>\n\n<!-- ================= انتخابگر سفارشی (شیت) ================= -->\n<div class=\"pks-mask\" id=\"pks-mask\"><div class=\"pks\" id=\"pks-box\"></div></div>\n\n<div id=\"toast\" class=\"hide\"></div>\n\n<script>//---------------------------------------------------------------------\n//\n// QR Code Generator for JavaScript\n//\n// Copyright (c) 2009 Kazuhiko Arase\n//\n// URL: http://www.d-project.com/\n//\n// Licensed under the MIT license:\n//  http://www.opensource.org/licenses/mit-license.php\n//\n// The word 'QR Code' is registered trademark of\n// DENSO WAVE INCORPORATED\n//  http://www.denso-wave.com/qrcode/faqpatent-e.html\n//\n//---------------------------------------------------------------------\n\nvar qrcode = function() {\n\n  //---------------------------------------------------------------------\n  // qrcode\n  //---------------------------------------------------------------------\n\n  /**\n   * qrcode\n   * @param typeNumber 1 to 40\n   * @param errorCorrectionLevel 'L','M','Q','H'\n   */\n  var qrcode = function(typeNumber, errorCorrectionLevel) {\n\n    var PAD0 = 0xEC;\n    var PAD1 = 0x11;\n\n    var _typeNumber = typeNumber;\n    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];\n    var _modules = null;\n    var _moduleCount = 0;\n    var _dataCache = null;\n    var _dataList = [];\n\n    var _this = {};\n\n    var makeImpl = function(test, maskPattern) {\n\n      _moduleCount = _typeNumber * 4 + 17;\n      _modules = function(moduleCount) {\n        var modules = new Array(moduleCount);\n        for (var row = 0; row < moduleCount; row += 1) {\n          modules[row] = new Array(moduleCount);\n          for (var col = 0; col < moduleCount; col += 1) {\n            modules[row][col] = null;\n          }\n        }\n        return modules;\n      }(_moduleCount);\n\n      setupPositionProbePattern(0, 0);\n      setupPositionProbePattern(_moduleCount - 7, 0);\n      setupPositionProbePattern(0, _moduleCount - 7);\n      setupPositionAdjustPattern();\n      setupTimingPattern();\n      setupTypeInfo(test, maskPattern);\n\n      if (_typeNumber >= 7) {\n        setupTypeNumber(test);\n      }\n\n      if (_dataCache == null) {\n        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);\n      }\n\n      mapData(_dataCache, maskPattern);\n    };\n\n    var setupPositionProbePattern = function(row, col) {\n\n      for (var r = -1; r <= 7; r += 1) {\n\n        if (row + r <= -1 || _moduleCount <= row + r) continue;\n\n        for (var c = -1; c <= 7; c += 1) {\n\n          if (col + c <= -1 || _moduleCount <= col + c) continue;\n\n          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )\n              || (0 <= c && c <= 6 && (r == 0 || r == 6) )\n              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {\n            _modules[row + r][col + c] = true;\n          } else {\n            _modules[row + r][col + c] = false;\n          }\n        }\n      }\n    };\n\n    var getBestMaskPattern = function() {\n\n      var minLostPoint = 0;\n      var pattern = 0;\n\n      for (var i = 0; i < 8; i += 1) {\n\n        makeImpl(true, i);\n\n        var lostPoint = QRUtil.getLostPoint(_this);\n\n        if (i == 0 || minLostPoint > lostPoint) {\n          minLostPoint = lostPoint;\n          pattern = i;\n        }\n      }\n\n      return pattern;\n    };\n\n    var setupTimingPattern = function() {\n\n      for (var r = 8; r < _moduleCount - 8; r += 1) {\n        if (_modules[r][6] != null) {\n          continue;\n        }\n        _modules[r][6] = (r % 2 == 0);\n      }\n\n      for (var c = 8; c < _moduleCount - 8; c += 1) {\n        if (_modules[6][c] != null) {\n          continue;\n        }\n        _modules[6][c] = (c % 2 == 0);\n      }\n    };\n\n    var setupPositionAdjustPattern = function() {\n\n      var pos = QRUtil.getPatternPosition(_typeNumber);\n\n      for (var i = 0; i < pos.length; i += 1) {\n\n        for (var j = 0; j < pos.length; j += 1) {\n\n          var row = pos[i];\n          var col = pos[j];\n\n          if (_modules[row][col] != null) {\n            continue;\n          }\n\n          for (var r = -2; r <= 2; r += 1) {\n\n            for (var c = -2; c <= 2; c += 1) {\n\n              if (r == -2 || r == 2 || c == -2 || c == 2\n                  || (r == 0 && c == 0) ) {\n                _modules[row + r][col + c] = true;\n              } else {\n                _modules[row + r][col + c] = false;\n              }\n            }\n          }\n        }\n      }\n    };\n\n    var setupTypeNumber = function(test) {\n\n      var bits = QRUtil.getBCHTypeNumber(_typeNumber);\n\n      for (var i = 0; i < 18; i += 1) {\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;\n      }\n\n      for (var i = 0; i < 18; i += 1) {\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;\n      }\n    };\n\n    var setupTypeInfo = function(test, maskPattern) {\n\n      var data = (_errorCorrectionLevel << 3) | maskPattern;\n      var bits = QRUtil.getBCHTypeInfo(data);\n\n      // vertical\n      for (var i = 0; i < 15; i += 1) {\n\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n\n        if (i < 6) {\n          _modules[i][8] = mod;\n        } else if (i < 8) {\n          _modules[i + 1][8] = mod;\n        } else {\n          _modules[_moduleCount - 15 + i][8] = mod;\n        }\n      }\n\n      // horizontal\n      for (var i = 0; i < 15; i += 1) {\n\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n\n        if (i < 8) {\n          _modules[8][_moduleCount - i - 1] = mod;\n        } else if (i < 9) {\n          _modules[8][15 - i - 1 + 1] = mod;\n        } else {\n          _modules[8][15 - i - 1] = mod;\n        }\n      }\n\n      // fixed module\n      _modules[_moduleCount - 8][8] = (!test);\n    };\n\n    var mapData = function(data, maskPattern) {\n\n      var inc = -1;\n      var row = _moduleCount - 1;\n      var bitIndex = 7;\n      var byteIndex = 0;\n      var maskFunc = QRUtil.getMaskFunction(maskPattern);\n\n      for (var col = _moduleCount - 1; col > 0; col -= 2) {\n\n        if (col == 6) col -= 1;\n\n        while (true) {\n\n          for (var c = 0; c < 2; c += 1) {\n\n            if (_modules[row][col - c] == null) {\n\n              var dark = false;\n\n              if (byteIndex < data.length) {\n                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);\n              }\n\n              var mask = maskFunc(row, col - c);\n\n              if (mask) {\n                dark = !dark;\n              }\n\n              _modules[row][col - c] = dark;\n              bitIndex -= 1;\n\n              if (bitIndex == -1) {\n                byteIndex += 1;\n                bitIndex = 7;\n              }\n            }\n          }\n\n          row += inc;\n\n          if (row < 0 || _moduleCount <= row) {\n            row -= inc;\n            inc = -inc;\n            break;\n          }\n        }\n      }\n    };\n\n    var createBytes = function(buffer, rsBlocks) {\n\n      var offset = 0;\n\n      var maxDcCount = 0;\n      var maxEcCount = 0;\n\n      var dcdata = new Array(rsBlocks.length);\n      var ecdata = new Array(rsBlocks.length);\n\n      for (var r = 0; r < rsBlocks.length; r += 1) {\n\n        var dcCount = rsBlocks[r].dataCount;\n        var ecCount = rsBlocks[r].totalCount - dcCount;\n\n        maxDcCount = Math.max(maxDcCount, dcCount);\n        maxEcCount = Math.max(maxEcCount, ecCount);\n\n        dcdata[r] = new Array(dcCount);\n\n        for (var i = 0; i < dcdata[r].length; i += 1) {\n          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];\n        }\n        offset += dcCount;\n\n        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);\n        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);\n\n        var modPoly = rawPoly.mod(rsPoly);\n        ecdata[r] = new Array(rsPoly.getLength() - 1);\n        for (var i = 0; i < ecdata[r].length; i += 1) {\n          var modIndex = i + modPoly.getLength() - ecdata[r].length;\n          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;\n        }\n      }\n\n      var totalCodeCount = 0;\n      for (var i = 0; i < rsBlocks.length; i += 1) {\n        totalCodeCount += rsBlocks[i].totalCount;\n      }\n\n      var data = new Array(totalCodeCount);\n      var index = 0;\n\n      for (var i = 0; i < maxDcCount; i += 1) {\n        for (var r = 0; r < rsBlocks.length; r += 1) {\n          if (i < dcdata[r].length) {\n            data[index] = dcdata[r][i];\n            index += 1;\n          }\n        }\n      }\n\n      for (var i = 0; i < maxEcCount; i += 1) {\n        for (var r = 0; r < rsBlocks.length; r += 1) {\n          if (i < ecdata[r].length) {\n            data[index] = ecdata[r][i];\n            index += 1;\n          }\n        }\n      }\n\n      return data;\n    };\n\n    var createData = function(typeNumber, errorCorrectionLevel, dataList) {\n\n      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);\n\n      var buffer = qrBitBuffer();\n\n      for (var i = 0; i < dataList.length; i += 1) {\n        var data = dataList[i];\n        buffer.put(data.getMode(), 4);\n        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );\n        data.write(buffer);\n      }\n\n      // calc num max data.\n      var totalDataCount = 0;\n      for (var i = 0; i < rsBlocks.length; i += 1) {\n        totalDataCount += rsBlocks[i].dataCount;\n      }\n\n      if (buffer.getLengthInBits() > totalDataCount * 8) {\n        throw 'code length overflow. ('\n          + buffer.getLengthInBits()\n          + '>'\n          + totalDataCount * 8\n          + ')';\n      }\n\n      // end code\n      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {\n        buffer.put(0, 4);\n      }\n\n      // padding\n      while (buffer.getLengthInBits() % 8 != 0) {\n        buffer.putBit(false);\n      }\n\n      // padding\n      while (true) {\n\n        if (buffer.getLengthInBits() >= totalDataCount * 8) {\n          break;\n        }\n        buffer.put(PAD0, 8);\n\n        if (buffer.getLengthInBits() >= totalDataCount * 8) {\n          break;\n        }\n        buffer.put(PAD1, 8);\n      }\n\n      return createBytes(buffer, rsBlocks);\n    };\n\n    _this.addData = function(data, mode) {\n\n      mode = mode || 'Byte';\n\n      var newData = null;\n\n      switch(mode) {\n      case 'Numeric' :\n        newData = qrNumber(data);\n        break;\n      case 'Alphanumeric' :\n        newData = qrAlphaNum(data);\n        break;\n      case 'Byte' :\n        newData = qr8BitByte(data);\n        break;\n      case 'Kanji' :\n        newData = qrKanji(data);\n        break;\n      default :\n        throw 'mode:' + mode;\n      }\n\n      _dataList.push(newData);\n      _dataCache = null;\n    };\n\n    _this.isDark = function(row, col) {\n      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {\n        throw row + ',' + col;\n      }\n      return _modules[row][col];\n    };\n\n    _this.getModuleCount = function() {\n      return _moduleCount;\n    };\n\n    _this.make = function() {\n      if (_typeNumber < 1) {\n        var typeNumber = 1;\n\n        for (; typeNumber < 40; typeNumber++) {\n          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);\n          var buffer = qrBitBuffer();\n\n          for (var i = 0; i < _dataList.length; i++) {\n            var data = _dataList[i];\n            buffer.put(data.getMode(), 4);\n            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );\n            data.write(buffer);\n          }\n\n          var totalDataCount = 0;\n          for (var i = 0; i < rsBlocks.length; i++) {\n            totalDataCount += rsBlocks[i].dataCount;\n          }\n\n          if (buffer.getLengthInBits() <= totalDataCount * 8) {\n            break;\n          }\n        }\n\n        _typeNumber = typeNumber;\n      }\n\n      makeImpl(false, getBestMaskPattern() );\n    };\n\n    _this.createTableTag = function(cellSize, margin) {\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      var qrHtml = '';\n\n      qrHtml += '<table style=\"';\n      qrHtml += ' border-width: 0px; border-style: none;';\n      qrHtml += ' border-collapse: collapse;';\n      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';\n      qrHtml += '\">';\n      qrHtml += '<tbody>';\n\n      for (var r = 0; r < _this.getModuleCount(); r += 1) {\n\n        qrHtml += '<tr>';\n\n        for (var c = 0; c < _this.getModuleCount(); c += 1) {\n          qrHtml += '<td style=\"';\n          qrHtml += ' border-width: 0px; border-style: none;';\n          qrHtml += ' border-collapse: collapse;';\n          qrHtml += ' padding: 0px; margin: 0px;';\n          qrHtml += ' width: ' + cellSize + 'px;';\n          qrHtml += ' height: ' + cellSize + 'px;';\n          qrHtml += ' background-color: ';\n          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';\n          qrHtml += ';';\n          qrHtml += '\"/>';\n        }\n\n        qrHtml += '</tr>';\n      }\n\n      qrHtml += '</tbody>';\n      qrHtml += '</table>';\n\n      return qrHtml;\n    };\n\n    _this.createSvgTag = function(cellSize, margin, alt, title) {\n\n      var opts = {};\n      if (typeof arguments[0] == 'object') {\n        // Called by options.\n        opts = arguments[0];\n        // overwrite cellSize and margin.\n        cellSize = opts.cellSize;\n        margin = opts.margin;\n        alt = opts.alt;\n        title = opts.title;\n      }\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      // Compose alt property surrogate\n      alt = (typeof alt === 'string') ? {text: alt} : alt || {};\n      alt.text = alt.text || null;\n      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;\n\n      // Compose title property surrogate\n      title = (typeof title === 'string') ? {text: title} : title || {};\n      title.text = title.text || null;\n      title.id = (title.text) ? title.id || 'qrcode-title' : null;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var c, mc, r, mr, qrSvg='', rect;\n\n      rect = 'l' + cellSize + ',0 0,' + cellSize +\n        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';\n\n      qrSvg += '<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"';\n      qrSvg += !opts.scalable ? ' width=\"' + size + 'px\" height=\"' + size + 'px\"' : '';\n      qrSvg += ' viewBox=\"0 0 ' + size + ' ' + size + '\" ';\n      qrSvg += ' preserveAspectRatio=\"xMinYMin meet\"';\n      qrSvg += (title.text || alt.text) ? ' role=\"img\" aria-labelledby=\"' +\n          escapeXml([title.id, alt.id].join(' ').trim() ) + '\"' : '';\n      qrSvg += '>';\n      qrSvg += (title.text) ? '<title id=\"' + escapeXml(title.id) + '\">' +\n          escapeXml(title.text) + '</title>' : '';\n      qrSvg += (alt.text) ? '<description id=\"' + escapeXml(alt.id) + '\">' +\n          escapeXml(alt.text) + '</description>' : '';\n      qrSvg += '<rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/>';\n      qrSvg += '<path d=\"';\n\n      for (r = 0; r < _this.getModuleCount(); r += 1) {\n        mr = r * cellSize + margin;\n        for (c = 0; c < _this.getModuleCount(); c += 1) {\n          if (_this.isDark(r, c) ) {\n            mc = c*cellSize+margin;\n            qrSvg += 'M' + mc + ',' + mr + rect;\n          }\n        }\n      }\n\n      qrSvg += '\" stroke=\"transparent\" fill=\"black\"/>';\n      qrSvg += '</svg>';\n\n      return qrSvg;\n    };\n\n    _this.createDataURL = function(cellSize, margin) {\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var min = margin;\n      var max = size - margin;\n\n      return createDataURL(size, size, function(x, y) {\n        if (min <= x && x < max && min <= y && y < max) {\n          var c = Math.floor( (x - min) / cellSize);\n          var r = Math.floor( (y - min) / cellSize);\n          return _this.isDark(r, c)? 0 : 1;\n        } else {\n          return 1;\n        }\n      } );\n    };\n\n    _this.createImgTag = function(cellSize, margin, alt) {\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n\n      var img = '';\n      img += '<img';\n      img += '\\u0020src=\"';\n      img += _this.createDataURL(cellSize, margin);\n      img += '\"';\n      img += '\\u0020width=\"';\n      img += size;\n      img += '\"';\n      img += '\\u0020height=\"';\n      img += size;\n      img += '\"';\n      if (alt) {\n        img += '\\u0020alt=\"';\n        img += escapeXml(alt);\n        img += '\"';\n      }\n      img += '/>';\n\n      return img;\n    };\n\n    var escapeXml = function(s) {\n      var escaped = '';\n      for (var i = 0; i < s.length; i += 1) {\n        var c = s.charAt(i);\n        switch(c) {\n        case '<': escaped += '&lt;'; break;\n        case '>': escaped += '&gt;'; break;\n        case '&': escaped += '&amp;'; break;\n        case '\"': escaped += '&quot;'; break;\n        default : escaped += c; break;\n        }\n      }\n      return escaped;\n    };\n\n    var _createHalfASCII = function(margin) {\n      var cellSize = 1;\n      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var min = margin;\n      var max = size - margin;\n\n      var y, x, r1, r2, p;\n\n      var blocks = {\n        '██': '█',\n        '█ ': '▀',\n        ' █': '▄',\n        '  ': ' '\n      };\n\n      var blocksLastLineNoMargin = {\n        '██': '▀',\n        '█ ': '▀',\n        ' █': ' ',\n        '  ': ' '\n      };\n\n      var ascii = '';\n      for (y = 0; y < size; y += 2) {\n        r1 = Math.floor((y - min) / cellSize);\n        r2 = Math.floor((y + 1 - min) / cellSize);\n        for (x = 0; x < size; x += 1) {\n          p = '█';\n\n          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {\n            p = ' ';\n          }\n\n          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {\n            p += ' ';\n          }\n          else {\n            p += '█';\n          }\n\n          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.\n          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];\n        }\n\n        ascii += '\\n';\n      }\n\n      if (size % 2 && margin > 0) {\n        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');\n      }\n\n      return ascii.substring(0, ascii.length-1);\n    };\n\n    _this.createASCII = function(cellSize, margin) {\n      cellSize = cellSize || 1;\n\n      if (cellSize < 2) {\n        return _createHalfASCII(margin);\n      }\n\n      cellSize -= 1;\n      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var min = margin;\n      var max = size - margin;\n\n      var y, x, r, p;\n\n      var white = Array(cellSize+1).join('██');\n      var black = Array(cellSize+1).join('  ');\n\n      var ascii = '';\n      var line = '';\n      for (y = 0; y < size; y += 1) {\n        r = Math.floor( (y - min) / cellSize);\n        line = '';\n        for (x = 0; x < size; x += 1) {\n          p = 1;\n\n          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {\n            p = 0;\n          }\n\n          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.\n          line += p ? white : black;\n        }\n\n        for (r = 0; r < cellSize; r += 1) {\n          ascii += line + '\\n';\n        }\n      }\n\n      return ascii.substring(0, ascii.length-1);\n    };\n\n    _this.renderTo2dContext = function(context, cellSize) {\n      cellSize = cellSize || 2;\n      var length = _this.getModuleCount();\n      for (var row = 0; row < length; row++) {\n        for (var col = 0; col < length; col++) {\n          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';\n          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);\n        }\n      }\n    }\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrcode.stringToBytes\n  //---------------------------------------------------------------------\n\n  qrcode.stringToBytesFuncs = {\n    'default' : function(s) {\n      var bytes = [];\n      for (var i = 0; i < s.length; i += 1) {\n        var c = s.charCodeAt(i);\n        bytes.push(c & 0xff);\n      }\n      return bytes;\n    }\n  };\n\n  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];\n\n  //---------------------------------------------------------------------\n  // qrcode.createStringToBytes\n  //---------------------------------------------------------------------\n\n  /**\n   * @param unicodeData base64 string of byte array.\n   * [16bit Unicode],[16bit Bytes], ...\n   * @param numChars\n   */\n  qrcode.createStringToBytes = function(unicodeData, numChars) {\n\n    // create conversion map.\n\n    var unicodeMap = function() {\n\n      var bin = base64DecodeInputStream(unicodeData);\n      var read = function() {\n        var b = bin.read();\n        if (b == -1) throw 'eof';\n        return b;\n      };\n\n      var count = 0;\n      var unicodeMap = {};\n      while (true) {\n        var b0 = bin.read();\n        if (b0 == -1) break;\n        var b1 = read();\n        var b2 = read();\n        var b3 = read();\n        var k = String.fromCharCode( (b0 << 8) | b1);\n        var v = (b2 << 8) | b3;\n        unicodeMap[k] = v;\n        count += 1;\n      }\n      if (count != numChars) {\n        throw count + ' != ' + numChars;\n      }\n\n      return unicodeMap;\n    }();\n\n    var unknownChar = '?'.charCodeAt(0);\n\n    return function(s) {\n      var bytes = [];\n      for (var i = 0; i < s.length; i += 1) {\n        var c = s.charCodeAt(i);\n        if (c < 128) {\n          bytes.push(c);\n        } else {\n          var b = unicodeMap[s.charAt(i)];\n          if (typeof b == 'number') {\n            if ( (b & 0xff) == b) {\n              // 1byte\n              bytes.push(b);\n            } else {\n              // 2bytes\n              bytes.push(b >>> 8);\n              bytes.push(b & 0xff);\n            }\n          } else {\n            bytes.push(unknownChar);\n          }\n        }\n      }\n      return bytes;\n    };\n  };\n\n  //---------------------------------------------------------------------\n  // QRMode\n  //---------------------------------------------------------------------\n\n  var QRMode = {\n    MODE_NUMBER :    1 << 0,\n    MODE_ALPHA_NUM : 1 << 1,\n    MODE_8BIT_BYTE : 1 << 2,\n    MODE_KANJI :     1 << 3\n  };\n\n  //---------------------------------------------------------------------\n  // QRErrorCorrectionLevel\n  //---------------------------------------------------------------------\n\n  var QRErrorCorrectionLevel = {\n    L : 1,\n    M : 0,\n    Q : 3,\n    H : 2\n  };\n\n  //---------------------------------------------------------------------\n  // QRMaskPattern\n  //---------------------------------------------------------------------\n\n  var QRMaskPattern = {\n    PATTERN000 : 0,\n    PATTERN001 : 1,\n    PATTERN010 : 2,\n    PATTERN011 : 3,\n    PATTERN100 : 4,\n    PATTERN101 : 5,\n    PATTERN110 : 6,\n    PATTERN111 : 7\n  };\n\n  //---------------------------------------------------------------------\n  // QRUtil\n  //---------------------------------------------------------------------\n\n  var QRUtil = function() {\n\n    var PATTERN_POSITION_TABLE = [\n      [],\n      [6, 18],\n      [6, 22],\n      [6, 26],\n      [6, 30],\n      [6, 34],\n      [6, 22, 38],\n      [6, 24, 42],\n      [6, 26, 46],\n      [6, 28, 50],\n      [6, 30, 54],\n      [6, 32, 58],\n      [6, 34, 62],\n      [6, 26, 46, 66],\n      [6, 26, 48, 70],\n      [6, 26, 50, 74],\n      [6, 30, 54, 78],\n      [6, 30, 56, 82],\n      [6, 30, 58, 86],\n      [6, 34, 62, 90],\n      [6, 28, 50, 72, 94],\n      [6, 26, 50, 74, 98],\n      [6, 30, 54, 78, 102],\n      [6, 28, 54, 80, 106],\n      [6, 32, 58, 84, 110],\n      [6, 30, 58, 86, 114],\n      [6, 34, 62, 90, 118],\n      [6, 26, 50, 74, 98, 122],\n      [6, 30, 54, 78, 102, 126],\n      [6, 26, 52, 78, 104, 130],\n      [6, 30, 56, 82, 108, 134],\n      [6, 34, 60, 86, 112, 138],\n      [6, 30, 58, 86, 114, 142],\n      [6, 34, 62, 90, 118, 146],\n      [6, 30, 54, 78, 102, 126, 150],\n      [6, 24, 50, 76, 102, 128, 154],\n      [6, 28, 54, 80, 106, 132, 158],\n      [6, 32, 58, 84, 110, 136, 162],\n      [6, 26, 54, 82, 110, 138, 166],\n      [6, 30, 58, 86, 114, 142, 170]\n    ];\n    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);\n    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);\n    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);\n\n    var _this = {};\n\n    var getBCHDigit = function(data) {\n      var digit = 0;\n      while (data != 0) {\n        digit += 1;\n        data >>>= 1;\n      }\n      return digit;\n    };\n\n    _this.getBCHTypeInfo = function(data) {\n      var d = data << 10;\n      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {\n        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );\n      }\n      return ( (data << 10) | d) ^ G15_MASK;\n    };\n\n    _this.getBCHTypeNumber = function(data) {\n      var d = data << 12;\n      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {\n        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );\n      }\n      return (data << 12) | d;\n    };\n\n    _this.getPatternPosition = function(typeNumber) {\n      return PATTERN_POSITION_TABLE[typeNumber - 1];\n    };\n\n    _this.getMaskFunction = function(maskPattern) {\n\n      switch (maskPattern) {\n\n      case QRMaskPattern.PATTERN000 :\n        return function(i, j) { return (i + j) % 2 == 0; };\n      case QRMaskPattern.PATTERN001 :\n        return function(i, j) { return i % 2 == 0; };\n      case QRMaskPattern.PATTERN010 :\n        return function(i, j) { return j % 3 == 0; };\n      case QRMaskPattern.PATTERN011 :\n        return function(i, j) { return (i + j) % 3 == 0; };\n      case QRMaskPattern.PATTERN100 :\n        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };\n      case QRMaskPattern.PATTERN101 :\n        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };\n      case QRMaskPattern.PATTERN110 :\n        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };\n      case QRMaskPattern.PATTERN111 :\n        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };\n\n      default :\n        throw 'bad maskPattern:' + maskPattern;\n      }\n    };\n\n    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {\n      var a = qrPolynomial([1], 0);\n      for (var i = 0; i < errorCorrectLength; i += 1) {\n        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );\n      }\n      return a;\n    };\n\n    _this.getLengthInBits = function(mode, type) {\n\n      if (1 <= type && type < 10) {\n\n        // 1 - 9\n\n        switch(mode) {\n        case QRMode.MODE_NUMBER    : return 10;\n        case QRMode.MODE_ALPHA_NUM : return 9;\n        case QRMode.MODE_8BIT_BYTE : return 8;\n        case QRMode.MODE_KANJI     : return 8;\n        default :\n          throw 'mode:' + mode;\n        }\n\n      } else if (type < 27) {\n\n        // 10 - 26\n\n        switch(mode) {\n        case QRMode.MODE_NUMBER    : return 12;\n        case QRMode.MODE_ALPHA_NUM : return 11;\n        case QRMode.MODE_8BIT_BYTE : return 16;\n        case QRMode.MODE_KANJI     : return 10;\n        default :\n          throw 'mode:' + mode;\n        }\n\n      } else if (type < 41) {\n\n        // 27 - 40\n\n        switch(mode) {\n        case QRMode.MODE_NUMBER    : return 14;\n        case QRMode.MODE_ALPHA_NUM : return 13;\n        case QRMode.MODE_8BIT_BYTE : return 16;\n        case QRMode.MODE_KANJI     : return 12;\n        default :\n          throw 'mode:' + mode;\n        }\n\n      } else {\n        throw 'type:' + type;\n      }\n    };\n\n    _this.getLostPoint = function(qrcode) {\n\n      var moduleCount = qrcode.getModuleCount();\n\n      var lostPoint = 0;\n\n      // LEVEL1\n\n      for (var row = 0; row < moduleCount; row += 1) {\n        for (var col = 0; col < moduleCount; col += 1) {\n\n          var sameCount = 0;\n          var dark = qrcode.isDark(row, col);\n\n          for (var r = -1; r <= 1; r += 1) {\n\n            if (row + r < 0 || moduleCount <= row + r) {\n              continue;\n            }\n\n            for (var c = -1; c <= 1; c += 1) {\n\n              if (col + c < 0 || moduleCount <= col + c) {\n                continue;\n              }\n\n              if (r == 0 && c == 0) {\n                continue;\n              }\n\n              if (dark == qrcode.isDark(row + r, col + c) ) {\n                sameCount += 1;\n              }\n            }\n          }\n\n          if (sameCount > 5) {\n            lostPoint += (3 + sameCount - 5);\n          }\n        }\n      };\n\n      // LEVEL2\n\n      for (var row = 0; row < moduleCount - 1; row += 1) {\n        for (var col = 0; col < moduleCount - 1; col += 1) {\n          var count = 0;\n          if (qrcode.isDark(row, col) ) count += 1;\n          if (qrcode.isDark(row + 1, col) ) count += 1;\n          if (qrcode.isDark(row, col + 1) ) count += 1;\n          if (qrcode.isDark(row + 1, col + 1) ) count += 1;\n          if (count == 0 || count == 4) {\n            lostPoint += 3;\n          }\n        }\n      }\n\n      // LEVEL3\n\n      for (var row = 0; row < moduleCount; row += 1) {\n        for (var col = 0; col < moduleCount - 6; col += 1) {\n          if (qrcode.isDark(row, col)\n              && !qrcode.isDark(row, col + 1)\n              &&  qrcode.isDark(row, col + 2)\n              &&  qrcode.isDark(row, col + 3)\n              &&  qrcode.isDark(row, col + 4)\n              && !qrcode.isDark(row, col + 5)\n              &&  qrcode.isDark(row, col + 6) ) {\n            lostPoint += 40;\n          }\n        }\n      }\n\n      for (var col = 0; col < moduleCount; col += 1) {\n        for (var row = 0; row < moduleCount - 6; row += 1) {\n          if (qrcode.isDark(row, col)\n              && !qrcode.isDark(row + 1, col)\n              &&  qrcode.isDark(row + 2, col)\n              &&  qrcode.isDark(row + 3, col)\n              &&  qrcode.isDark(row + 4, col)\n              && !qrcode.isDark(row + 5, col)\n              &&  qrcode.isDark(row + 6, col) ) {\n            lostPoint += 40;\n          }\n        }\n      }\n\n      // LEVEL4\n\n      var darkCount = 0;\n\n      for (var col = 0; col < moduleCount; col += 1) {\n        for (var row = 0; row < moduleCount; row += 1) {\n          if (qrcode.isDark(row, col) ) {\n            darkCount += 1;\n          }\n        }\n      }\n\n      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;\n      lostPoint += ratio * 10;\n\n      return lostPoint;\n    };\n\n    return _this;\n  }();\n\n  //---------------------------------------------------------------------\n  // QRMath\n  //---------------------------------------------------------------------\n\n  var QRMath = function() {\n\n    var EXP_TABLE = new Array(256);\n    var LOG_TABLE = new Array(256);\n\n    // initialize tables\n    for (var i = 0; i < 8; i += 1) {\n      EXP_TABLE[i] = 1 << i;\n    }\n    for (var i = 8; i < 256; i += 1) {\n      EXP_TABLE[i] = EXP_TABLE[i - 4]\n        ^ EXP_TABLE[i - 5]\n        ^ EXP_TABLE[i - 6]\n        ^ EXP_TABLE[i - 8];\n    }\n    for (var i = 0; i < 255; i += 1) {\n      LOG_TABLE[EXP_TABLE[i] ] = i;\n    }\n\n    var _this = {};\n\n    _this.glog = function(n) {\n\n      if (n < 1) {\n        throw 'glog(' + n + ')';\n      }\n\n      return LOG_TABLE[n];\n    };\n\n    _this.gexp = function(n) {\n\n      while (n < 0) {\n        n += 255;\n      }\n\n      while (n >= 256) {\n        n -= 255;\n      }\n\n      return EXP_TABLE[n];\n    };\n\n    return _this;\n  }();\n\n  //---------------------------------------------------------------------\n  // qrPolynomial\n  //---------------------------------------------------------------------\n\n  function qrPolynomial(num, shift) {\n\n    if (typeof num.length == 'undefined') {\n      throw num.length + '/' + shift;\n    }\n\n    var _num = function() {\n      var offset = 0;\n      while (offset < num.length && num[offset] == 0) {\n        offset += 1;\n      }\n      var _num = new Array(num.length - offset + shift);\n      for (var i = 0; i < num.length - offset; i += 1) {\n        _num[i] = num[i + offset];\n      }\n      return _num;\n    }();\n\n    var _this = {};\n\n    _this.getAt = function(index) {\n      return _num[index];\n    };\n\n    _this.getLength = function() {\n      return _num.length;\n    };\n\n    _this.multiply = function(e) {\n\n      var num = new Array(_this.getLength() + e.getLength() - 1);\n\n      for (var i = 0; i < _this.getLength(); i += 1) {\n        for (var j = 0; j < e.getLength(); j += 1) {\n          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );\n        }\n      }\n\n      return qrPolynomial(num, 0);\n    };\n\n    _this.mod = function(e) {\n\n      if (_this.getLength() - e.getLength() < 0) {\n        return _this;\n      }\n\n      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );\n\n      var num = new Array(_this.getLength() );\n      for (var i = 0; i < _this.getLength(); i += 1) {\n        num[i] = _this.getAt(i);\n      }\n\n      for (var i = 0; i < e.getLength(); i += 1) {\n        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);\n      }\n\n      // recursive call\n      return qrPolynomial(num, 0).mod(e);\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // QRRSBlock\n  //---------------------------------------------------------------------\n\n  var QRRSBlock = function() {\n\n    var RS_BLOCK_TABLE = [\n\n      // L\n      // M\n      // Q\n      // H\n\n      // 1\n      [1, 26, 19],\n      [1, 26, 16],\n      [1, 26, 13],\n      [1, 26, 9],\n\n      // 2\n      [1, 44, 34],\n      [1, 44, 28],\n      [1, 44, 22],\n      [1, 44, 16],\n\n      // 3\n      [1, 70, 55],\n      [1, 70, 44],\n      [2, 35, 17],\n      [2, 35, 13],\n\n      // 4\n      [1, 100, 80],\n      [2, 50, 32],\n      [2, 50, 24],\n      [4, 25, 9],\n\n      // 5\n      [1, 134, 108],\n      [2, 67, 43],\n      [2, 33, 15, 2, 34, 16],\n      [2, 33, 11, 2, 34, 12],\n\n      // 6\n      [2, 86, 68],\n      [4, 43, 27],\n      [4, 43, 19],\n      [4, 43, 15],\n\n      // 7\n      [2, 98, 78],\n      [4, 49, 31],\n      [2, 32, 14, 4, 33, 15],\n      [4, 39, 13, 1, 40, 14],\n\n      // 8\n      [2, 121, 97],\n      [2, 60, 38, 2, 61, 39],\n      [4, 40, 18, 2, 41, 19],\n      [4, 40, 14, 2, 41, 15],\n\n      // 9\n      [2, 146, 116],\n      [3, 58, 36, 2, 59, 37],\n      [4, 36, 16, 4, 37, 17],\n      [4, 36, 12, 4, 37, 13],\n\n      // 10\n      [2, 86, 68, 2, 87, 69],\n      [4, 69, 43, 1, 70, 44],\n      [6, 43, 19, 2, 44, 20],\n      [6, 43, 15, 2, 44, 16],\n\n      // 11\n      [4, 101, 81],\n      [1, 80, 50, 4, 81, 51],\n      [4, 50, 22, 4, 51, 23],\n      [3, 36, 12, 8, 37, 13],\n\n      // 12\n      [2, 116, 92, 2, 117, 93],\n      [6, 58, 36, 2, 59, 37],\n      [4, 46, 20, 6, 47, 21],\n      [7, 42, 14, 4, 43, 15],\n\n      // 13\n      [4, 133, 107],\n      [8, 59, 37, 1, 60, 38],\n      [8, 44, 20, 4, 45, 21],\n      [12, 33, 11, 4, 34, 12],\n\n      // 14\n      [3, 145, 115, 1, 146, 116],\n      [4, 64, 40, 5, 65, 41],\n      [11, 36, 16, 5, 37, 17],\n      [11, 36, 12, 5, 37, 13],\n\n      // 15\n      [5, 109, 87, 1, 110, 88],\n      [5, 65, 41, 5, 66, 42],\n      [5, 54, 24, 7, 55, 25],\n      [11, 36, 12, 7, 37, 13],\n\n      // 16\n      [5, 122, 98, 1, 123, 99],\n      [7, 73, 45, 3, 74, 46],\n      [15, 43, 19, 2, 44, 20],\n      [3, 45, 15, 13, 46, 16],\n\n      // 17\n      [1, 135, 107, 5, 136, 108],\n      [10, 74, 46, 1, 75, 47],\n      [1, 50, 22, 15, 51, 23],\n      [2, 42, 14, 17, 43, 15],\n\n      // 18\n      [5, 150, 120, 1, 151, 121],\n      [9, 69, 43, 4, 70, 44],\n      [17, 50, 22, 1, 51, 23],\n      [2, 42, 14, 19, 43, 15],\n\n      // 19\n      [3, 141, 113, 4, 142, 114],\n      [3, 70, 44, 11, 71, 45],\n      [17, 47, 21, 4, 48, 22],\n      [9, 39, 13, 16, 40, 14],\n\n      // 20\n      [3, 135, 107, 5, 136, 108],\n      [3, 67, 41, 13, 68, 42],\n      [15, 54, 24, 5, 55, 25],\n      [15, 43, 15, 10, 44, 16],\n\n      // 21\n      [4, 144, 116, 4, 145, 117],\n      [17, 68, 42],\n      [17, 50, 22, 6, 51, 23],\n      [19, 46, 16, 6, 47, 17],\n\n      // 22\n      [2, 139, 111, 7, 140, 112],\n      [17, 74, 46],\n      [7, 54, 24, 16, 55, 25],\n      [34, 37, 13],\n\n      // 23\n      [4, 151, 121, 5, 152, 122],\n      [4, 75, 47, 14, 76, 48],\n      [11, 54, 24, 14, 55, 25],\n      [16, 45, 15, 14, 46, 16],\n\n      // 24\n      [6, 147, 117, 4, 148, 118],\n      [6, 73, 45, 14, 74, 46],\n      [11, 54, 24, 16, 55, 25],\n      [30, 46, 16, 2, 47, 17],\n\n      // 25\n      [8, 132, 106, 4, 133, 107],\n      [8, 75, 47, 13, 76, 48],\n      [7, 54, 24, 22, 55, 25],\n      [22, 45, 15, 13, 46, 16],\n\n      // 26\n      [10, 142, 114, 2, 143, 115],\n      [19, 74, 46, 4, 75, 47],\n      [28, 50, 22, 6, 51, 23],\n      [33, 46, 16, 4, 47, 17],\n\n      // 27\n      [8, 152, 122, 4, 153, 123],\n      [22, 73, 45, 3, 74, 46],\n      [8, 53, 23, 26, 54, 24],\n      [12, 45, 15, 28, 46, 16],\n\n      // 28\n      [3, 147, 117, 10, 148, 118],\n      [3, 73, 45, 23, 74, 46],\n      [4, 54, 24, 31, 55, 25],\n      [11, 45, 15, 31, 46, 16],\n\n      // 29\n      [7, 146, 116, 7, 147, 117],\n      [21, 73, 45, 7, 74, 46],\n      [1, 53, 23, 37, 54, 24],\n      [19, 45, 15, 26, 46, 16],\n\n      // 30\n      [5, 145, 115, 10, 146, 116],\n      [19, 75, 47, 10, 76, 48],\n      [15, 54, 24, 25, 55, 25],\n      [23, 45, 15, 25, 46, 16],\n\n      // 31\n      [13, 145, 115, 3, 146, 116],\n      [2, 74, 46, 29, 75, 47],\n      [42, 54, 24, 1, 55, 25],\n      [23, 45, 15, 28, 46, 16],\n\n      // 32\n      [17, 145, 115],\n      [10, 74, 46, 23, 75, 47],\n      [10, 54, 24, 35, 55, 25],\n      [19, 45, 15, 35, 46, 16],\n\n      // 33\n      [17, 145, 115, 1, 146, 116],\n      [14, 74, 46, 21, 75, 47],\n      [29, 54, 24, 19, 55, 25],\n      [11, 45, 15, 46, 46, 16],\n\n      // 34\n      [13, 145, 115, 6, 146, 116],\n      [14, 74, 46, 23, 75, 47],\n      [44, 54, 24, 7, 55, 25],\n      [59, 46, 16, 1, 47, 17],\n\n      // 35\n      [12, 151, 121, 7, 152, 122],\n      [12, 75, 47, 26, 76, 48],\n      [39, 54, 24, 14, 55, 25],\n      [22, 45, 15, 41, 46, 16],\n\n      // 36\n      [6, 151, 121, 14, 152, 122],\n      [6, 75, 47, 34, 76, 48],\n      [46, 54, 24, 10, 55, 25],\n      [2, 45, 15, 64, 46, 16],\n\n      // 37\n      [17, 152, 122, 4, 153, 123],\n      [29, 74, 46, 14, 75, 47],\n      [49, 54, 24, 10, 55, 25],\n      [24, 45, 15, 46, 46, 16],\n\n      // 38\n      [4, 152, 122, 18, 153, 123],\n      [13, 74, 46, 32, 75, 47],\n      [48, 54, 24, 14, 55, 25],\n      [42, 45, 15, 32, 46, 16],\n\n      // 39\n      [20, 147, 117, 4, 148, 118],\n      [40, 75, 47, 7, 76, 48],\n      [43, 54, 24, 22, 55, 25],\n      [10, 45, 15, 67, 46, 16],\n\n      // 40\n      [19, 148, 118, 6, 149, 119],\n      [18, 75, 47, 31, 76, 48],\n      [34, 54, 24, 34, 55, 25],\n      [20, 45, 15, 61, 46, 16]\n    ];\n\n    var qrRSBlock = function(totalCount, dataCount) {\n      var _this = {};\n      _this.totalCount = totalCount;\n      _this.dataCount = dataCount;\n      return _this;\n    };\n\n    var _this = {};\n\n    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {\n\n      switch(errorCorrectionLevel) {\n      case QRErrorCorrectionLevel.L :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];\n      case QRErrorCorrectionLevel.M :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];\n      case QRErrorCorrectionLevel.Q :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];\n      case QRErrorCorrectionLevel.H :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];\n      default :\n        return undefined;\n      }\n    };\n\n    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {\n\n      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);\n\n      if (typeof rsBlock == 'undefined') {\n        throw 'bad rs block @ typeNumber:' + typeNumber +\n            '/errorCorrectionLevel:' + errorCorrectionLevel;\n      }\n\n      var length = rsBlock.length / 3;\n\n      var list = [];\n\n      for (var i = 0; i < length; i += 1) {\n\n        var count = rsBlock[i * 3 + 0];\n        var totalCount = rsBlock[i * 3 + 1];\n        var dataCount = rsBlock[i * 3 + 2];\n\n        for (var j = 0; j < count; j += 1) {\n          list.push(qrRSBlock(totalCount, dataCount) );\n        }\n      }\n\n      return list;\n    };\n\n    return _this;\n  }();\n\n  //---------------------------------------------------------------------\n  // qrBitBuffer\n  //---------------------------------------------------------------------\n\n  var qrBitBuffer = function() {\n\n    var _buffer = [];\n    var _length = 0;\n\n    var _this = {};\n\n    _this.getBuffer = function() {\n      return _buffer;\n    };\n\n    _this.getAt = function(index) {\n      var bufIndex = Math.floor(index / 8);\n      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;\n    };\n\n    _this.put = function(num, length) {\n      for (var i = 0; i < length; i += 1) {\n        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);\n      }\n    };\n\n    _this.getLengthInBits = function() {\n      return _length;\n    };\n\n    _this.putBit = function(bit) {\n\n      var bufIndex = Math.floor(_length / 8);\n      if (_buffer.length <= bufIndex) {\n        _buffer.push(0);\n      }\n\n      if (bit) {\n        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );\n      }\n\n      _length += 1;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrNumber\n  //---------------------------------------------------------------------\n\n  var qrNumber = function(data) {\n\n    var _mode = QRMode.MODE_NUMBER;\n    var _data = data;\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return _data.length;\n    };\n\n    _this.write = function(buffer) {\n\n      var data = _data;\n\n      var i = 0;\n\n      while (i + 2 < data.length) {\n        buffer.put(strToNum(data.substring(i, i + 3) ), 10);\n        i += 3;\n      }\n\n      if (i < data.length) {\n        if (data.length - i == 1) {\n          buffer.put(strToNum(data.substring(i, i + 1) ), 4);\n        } else if (data.length - i == 2) {\n          buffer.put(strToNum(data.substring(i, i + 2) ), 7);\n        }\n      }\n    };\n\n    var strToNum = function(s) {\n      var num = 0;\n      for (var i = 0; i < s.length; i += 1) {\n        num = num * 10 + chatToNum(s.charAt(i) );\n      }\n      return num;\n    };\n\n    var chatToNum = function(c) {\n      if ('0' <= c && c <= '9') {\n        return c.charCodeAt(0) - '0'.charCodeAt(0);\n      }\n      throw 'illegal char :' + c;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrAlphaNum\n  //---------------------------------------------------------------------\n\n  var qrAlphaNum = function(data) {\n\n    var _mode = QRMode.MODE_ALPHA_NUM;\n    var _data = data;\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return _data.length;\n    };\n\n    _this.write = function(buffer) {\n\n      var s = _data;\n\n      var i = 0;\n\n      while (i + 1 < s.length) {\n        buffer.put(\n          getCode(s.charAt(i) ) * 45 +\n          getCode(s.charAt(i + 1) ), 11);\n        i += 2;\n      }\n\n      if (i < s.length) {\n        buffer.put(getCode(s.charAt(i) ), 6);\n      }\n    };\n\n    var getCode = function(c) {\n\n      if ('0' <= c && c <= '9') {\n        return c.charCodeAt(0) - '0'.charCodeAt(0);\n      } else if ('A' <= c && c <= 'Z') {\n        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;\n      } else {\n        switch (c) {\n        case ' ' : return 36;\n        case '$' : return 37;\n        case '%' : return 38;\n        case '*' : return 39;\n        case '+' : return 40;\n        case '-' : return 41;\n        case '.' : return 42;\n        case '/' : return 43;\n        case ':' : return 44;\n        default :\n          throw 'illegal char :' + c;\n        }\n      }\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qr8BitByte\n  //---------------------------------------------------------------------\n\n  var qr8BitByte = function(data) {\n\n    var _mode = QRMode.MODE_8BIT_BYTE;\n    var _data = data;\n    var _bytes = qrcode.stringToBytes(data);\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return _bytes.length;\n    };\n\n    _this.write = function(buffer) {\n      for (var i = 0; i < _bytes.length; i += 1) {\n        buffer.put(_bytes[i], 8);\n      }\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrKanji\n  //---------------------------------------------------------------------\n\n  var qrKanji = function(data) {\n\n    var _mode = QRMode.MODE_KANJI;\n    var _data = data;\n\n    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];\n    if (!stringToBytes) {\n      throw 'sjis not supported.';\n    }\n    !function(c, code) {\n      // self test for sjis support.\n      var test = stringToBytes(c);\n      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {\n        throw 'sjis not supported.';\n      }\n    }('\\u53cb', 0x9746);\n\n    var _bytes = stringToBytes(data);\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return ~~(_bytes.length / 2);\n    };\n\n    _this.write = function(buffer) {\n\n      var data = _bytes;\n\n      var i = 0;\n\n      while (i + 1 < data.length) {\n\n        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);\n\n        if (0x8140 <= c && c <= 0x9FFC) {\n          c -= 0x8140;\n        } else if (0xE040 <= c && c <= 0xEBBF) {\n          c -= 0xC140;\n        } else {\n          throw 'illegal char at ' + (i + 1) + '/' + c;\n        }\n\n        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);\n\n        buffer.put(c, 13);\n\n        i += 2;\n      }\n\n      if (i < data.length) {\n        throw 'illegal char at ' + (i + 1);\n      }\n    };\n\n    return _this;\n  };\n\n  //=====================================================================\n  // GIF Support etc.\n  //\n\n  //---------------------------------------------------------------------\n  // byteArrayOutputStream\n  //---------------------------------------------------------------------\n\n  var byteArrayOutputStream = function() {\n\n    var _bytes = [];\n\n    var _this = {};\n\n    _this.writeByte = function(b) {\n      _bytes.push(b & 0xff);\n    };\n\n    _this.writeShort = function(i) {\n      _this.writeByte(i);\n      _this.writeByte(i >>> 8);\n    };\n\n    _this.writeBytes = function(b, off, len) {\n      off = off || 0;\n      len = len || b.length;\n      for (var i = 0; i < len; i += 1) {\n        _this.writeByte(b[i + off]);\n      }\n    };\n\n    _this.writeString = function(s) {\n      for (var i = 0; i < s.length; i += 1) {\n        _this.writeByte(s.charCodeAt(i) );\n      }\n    };\n\n    _this.toByteArray = function() {\n      return _bytes;\n    };\n\n    _this.toString = function() {\n      var s = '';\n      s += '[';\n      for (var i = 0; i < _bytes.length; i += 1) {\n        if (i > 0) {\n          s += ',';\n        }\n        s += _bytes[i];\n      }\n      s += ']';\n      return s;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // base64EncodeOutputStream\n  //---------------------------------------------------------------------\n\n  var base64EncodeOutputStream = function() {\n\n    var _buffer = 0;\n    var _buflen = 0;\n    var _length = 0;\n    var _base64 = '';\n\n    var _this = {};\n\n    var writeEncoded = function(b) {\n      _base64 += String.fromCharCode(encode(b & 0x3f) );\n    };\n\n    var encode = function(n) {\n      if (n < 0) {\n        // error.\n      } else if (n < 26) {\n        return 0x41 + n;\n      } else if (n < 52) {\n        return 0x61 + (n - 26);\n      } else if (n < 62) {\n        return 0x30 + (n - 52);\n      } else if (n == 62) {\n        return 0x2b;\n      } else if (n == 63) {\n        return 0x2f;\n      }\n      throw 'n:' + n;\n    };\n\n    _this.writeByte = function(n) {\n\n      _buffer = (_buffer << 8) | (n & 0xff);\n      _buflen += 8;\n      _length += 1;\n\n      while (_buflen >= 6) {\n        writeEncoded(_buffer >>> (_buflen - 6) );\n        _buflen -= 6;\n      }\n    };\n\n    _this.flush = function() {\n\n      if (_buflen > 0) {\n        writeEncoded(_buffer << (6 - _buflen) );\n        _buffer = 0;\n        _buflen = 0;\n      }\n\n      if (_length % 3 != 0) {\n        // padding\n        var padlen = 3 - _length % 3;\n        for (var i = 0; i < padlen; i += 1) {\n          _base64 += '=';\n        }\n      }\n    };\n\n    _this.toString = function() {\n      return _base64;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // base64DecodeInputStream\n  //---------------------------------------------------------------------\n\n  var base64DecodeInputStream = function(str) {\n\n    var _str = str;\n    var _pos = 0;\n    var _buffer = 0;\n    var _buflen = 0;\n\n    var _this = {};\n\n    _this.read = function() {\n\n      while (_buflen < 8) {\n\n        if (_pos >= _str.length) {\n          if (_buflen == 0) {\n            return -1;\n          }\n          throw 'unexpected end of file./' + _buflen;\n        }\n\n        var c = _str.charAt(_pos);\n        _pos += 1;\n\n        if (c == '=') {\n          _buflen = 0;\n          return -1;\n        } else if (c.match(/^\\s$/) ) {\n          // ignore if whitespace.\n          continue;\n        }\n\n        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );\n        _buflen += 6;\n      }\n\n      var n = (_buffer >>> (_buflen - 8) ) & 0xff;\n      _buflen -= 8;\n      return n;\n    };\n\n    var decode = function(c) {\n      if (0x41 <= c && c <= 0x5a) {\n        return c - 0x41;\n      } else if (0x61 <= c && c <= 0x7a) {\n        return c - 0x61 + 26;\n      } else if (0x30 <= c && c <= 0x39) {\n        return c - 0x30 + 52;\n      } else if (c == 0x2b) {\n        return 62;\n      } else if (c == 0x2f) {\n        return 63;\n      } else {\n        throw 'c:' + c;\n      }\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // gifImage (B/W)\n  //---------------------------------------------------------------------\n\n  var gifImage = function(width, height) {\n\n    var _width = width;\n    var _height = height;\n    var _data = new Array(width * height);\n\n    var _this = {};\n\n    _this.setPixel = function(x, y, pixel) {\n      _data[y * _width + x] = pixel;\n    };\n\n    _this.write = function(out) {\n\n      //---------------------------------\n      // GIF Signature\n\n      out.writeString('GIF87a');\n\n      //---------------------------------\n      // Screen Descriptor\n\n      out.writeShort(_width);\n      out.writeShort(_height);\n\n      out.writeByte(0x80); // 2bit\n      out.writeByte(0);\n      out.writeByte(0);\n\n      //---------------------------------\n      // Global Color Map\n\n      // black\n      out.writeByte(0x00);\n      out.writeByte(0x00);\n      out.writeByte(0x00);\n\n      // white\n      out.writeByte(0xff);\n      out.writeByte(0xff);\n      out.writeByte(0xff);\n\n      //---------------------------------\n      // Image Descriptor\n\n      out.writeString(',');\n      out.writeShort(0);\n      out.writeShort(0);\n      out.writeShort(_width);\n      out.writeShort(_height);\n      out.writeByte(0);\n\n      //---------------------------------\n      // Local Color Map\n\n      //---------------------------------\n      // Raster Data\n\n      var lzwMinCodeSize = 2;\n      var raster = getLZWRaster(lzwMinCodeSize);\n\n      out.writeByte(lzwMinCodeSize);\n\n      var offset = 0;\n\n      while (raster.length - offset > 255) {\n        out.writeByte(255);\n        out.writeBytes(raster, offset, 255);\n        offset += 255;\n      }\n\n      out.writeByte(raster.length - offset);\n      out.writeBytes(raster, offset, raster.length - offset);\n      out.writeByte(0x00);\n\n      //---------------------------------\n      // GIF Terminator\n      out.writeString(';');\n    };\n\n    var bitOutputStream = function(out) {\n\n      var _out = out;\n      var _bitLength = 0;\n      var _bitBuffer = 0;\n\n      var _this = {};\n\n      _this.write = function(data, length) {\n\n        if ( (data >>> length) != 0) {\n          throw 'length over';\n        }\n\n        while (_bitLength + length >= 8) {\n          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );\n          length -= (8 - _bitLength);\n          data >>>= (8 - _bitLength);\n          _bitBuffer = 0;\n          _bitLength = 0;\n        }\n\n        _bitBuffer = (data << _bitLength) | _bitBuffer;\n        _bitLength = _bitLength + length;\n      };\n\n      _this.flush = function() {\n        if (_bitLength > 0) {\n          _out.writeByte(_bitBuffer);\n        }\n      };\n\n      return _this;\n    };\n\n    var getLZWRaster = function(lzwMinCodeSize) {\n\n      var clearCode = 1 << lzwMinCodeSize;\n      var endCode = (1 << lzwMinCodeSize) + 1;\n      var bitLength = lzwMinCodeSize + 1;\n\n      // Setup LZWTable\n      var table = lzwTable();\n\n      for (var i = 0; i < clearCode; i += 1) {\n        table.add(String.fromCharCode(i) );\n      }\n      table.add(String.fromCharCode(clearCode) );\n      table.add(String.fromCharCode(endCode) );\n\n      var byteOut = byteArrayOutputStream();\n      var bitOut = bitOutputStream(byteOut);\n\n      // clear code\n      bitOut.write(clearCode, bitLength);\n\n      var dataIndex = 0;\n\n      var s = String.fromCharCode(_data[dataIndex]);\n      dataIndex += 1;\n\n      while (dataIndex < _data.length) {\n\n        var c = String.fromCharCode(_data[dataIndex]);\n        dataIndex += 1;\n\n        if (table.contains(s + c) ) {\n\n          s = s + c;\n\n        } else {\n\n          bitOut.write(table.indexOf(s), bitLength);\n\n          if (table.size() < 0xfff) {\n\n            if (table.size() == (1 << bitLength) ) {\n              bitLength += 1;\n            }\n\n            table.add(s + c);\n          }\n\n          s = c;\n        }\n      }\n\n      bitOut.write(table.indexOf(s), bitLength);\n\n      // end code\n      bitOut.write(endCode, bitLength);\n\n      bitOut.flush();\n\n      return byteOut.toByteArray();\n    };\n\n    var lzwTable = function() {\n\n      var _map = {};\n      var _size = 0;\n\n      var _this = {};\n\n      _this.add = function(key) {\n        if (_this.contains(key) ) {\n          throw 'dup key:' + key;\n        }\n        _map[key] = _size;\n        _size += 1;\n      };\n\n      _this.size = function() {\n        return _size;\n      };\n\n      _this.indexOf = function(key) {\n        return _map[key];\n      };\n\n      _this.contains = function(key) {\n        return typeof _map[key] != 'undefined';\n      };\n\n      return _this;\n    };\n\n    return _this;\n  };\n\n  var createDataURL = function(width, height, getPixel) {\n    var gif = gifImage(width, height);\n    for (var y = 0; y < height; y += 1) {\n      for (var x = 0; x < width; x += 1) {\n        gif.setPixel(x, y, getPixel(x, y) );\n      }\n    }\n\n    var b = byteArrayOutputStream();\n    gif.write(b);\n\n    var base64 = base64EncodeOutputStream();\n    var bytes = b.toByteArray();\n    for (var i = 0; i < bytes.length; i += 1) {\n      base64.writeByte(bytes[i]);\n    }\n    base64.flush();\n\n    return 'data:image/gif;base64,' + base64;\n  };\n\n  //---------------------------------------------------------------------\n  // returns qrcode function.\n\n  return qrcode;\n}();\n\n// multibyte support\n!function() {\n\n  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {\n    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array\n    function toUTF8Array(str) {\n      var utf8 = [];\n      for (var i=0; i < str.length; i++) {\n        var charcode = str.charCodeAt(i);\n        if (charcode < 0x80) utf8.push(charcode);\n        else if (charcode < 0x800) {\n          utf8.push(0xc0 | (charcode >> 6),\n              0x80 | (charcode & 0x3f));\n        }\n        else if (charcode < 0xd800 || charcode >= 0xe000) {\n          utf8.push(0xe0 | (charcode >> 12),\n              0x80 | ((charcode>>6) & 0x3f),\n              0x80 | (charcode & 0x3f));\n        }\n        // surrogate pair\n        else {\n          i++;\n          // UTF-16 encodes 0x10000-0x10FFFF by\n          // subtracting 0x10000 and splitting the\n          // 20 bits of 0x0-0xFFFFF into two halves\n          charcode = 0x10000 + (((charcode & 0x3ff)<<10)\n            | (str.charCodeAt(i) & 0x3ff));\n          utf8.push(0xf0 | (charcode >>18),\n              0x80 | ((charcode>>12) & 0x3f),\n              0x80 | ((charcode>>6) & 0x3f),\n              0x80 | (charcode & 0x3f));\n        }\n      }\n      return utf8;\n    }\n    return toUTF8Array(s);\n  };\n\n}();\n\n(function (factory) {\n  if (typeof define === 'function' && define.amd) {\n      define([], factory);\n  } else if (typeof exports === 'object') {\n      module.exports = factory();\n  }\n}(function () {\n    return qrcode;\n}));\n</script>\n<script>(function () {\n  var S = { session: null, users: [], tlsPorts: [], plainPorts: [], editName: null, confirmCb: null, filter: '', ops: {}, fps: {}, host: '' };\n\n  /* ---------- تم رنگی (۷ تم — اعمال فوری + ذخیره در سرور) ---------- */\n  var THEMES = [\n    { id: 'blue', fa: 'آبی اقیانوسی', c1: '#2563eb', c2: '#19c8ff' },\n    { id: 'purple', fa: 'بنفش کهکشانی', c1: '#7c3aed', c2: '#e879f9' },\n    { id: 'emerald', fa: 'سبز زمردی', c1: '#059669', c2: '#2dd4bf' },\n    { id: 'sunset', fa: 'نارنجی غروب', c1: '#ea580c', c2: '#fbbf24' },\n    { id: 'rose', fa: 'رز گلد', c1: '#e11d48', c2: '#f472b6' },\n    { id: 'cyan', fa: 'فیروزه‌ای', c1: '#0891b2', c2: '#22d3ee' },\n    { id: 'gold', fa: 'طلایی سلطنتی', c1: '#b45309', c2: '#facc15' },\n    { id: 'rainbow', fa: 'رنگین‌کمان جادویی', c1: '#ff5f6d', c2: '#a88bff' }\n  ];\n  var CUR_THEME = 'blue';\n  function themeFa(id) { for (var k = 0; k < THEMES.length; k++) if (THEMES[k].id === id) return THEMES[k].fa; return id; }\n  function syncThemeChips() {\n    document.querySelectorAll('.tsw').forEach(function (s) {\n      var on = s.getAttribute('data-t') === CUR_THEME;\n      s.classList.toggle('act', on);\n      var chip = s.querySelector('.stchip');\n      if (chip) chip.classList.toggle('hide', !on);\n    });\n  }\n  function applyTheme(id, save) {\n    var found = false;\n    for (var k = 0; k < THEMES.length; k++) if (THEMES[k].id === id) { found = true; break; }\n    if (!found) id = 'blue';\n    CUR_THEME = id;\n    document.documentElement.setAttribute('data-theme', id);\n    try { localStorage.setItem('god-theme', id); } catch (e) {}\n    var st = $('si-theme');\n    if (st) st.textContent = themeFa(id);\n    syncThemeChips();\n    if (save) api('POST', '/api/settings', { theme: id }, function (j, s2) { if (s2 !== 200 && j && j.error) toast(j.error); });\n  }\n  function buildThemeGrid() {\n    var g = $('theme-grid'); if (!g || g.childElementCount) return;\n    THEMES.forEach(function (t) {\n      var d = document.createElement('div');\n      d.className = 'tsw'; d.setAttribute('data-t', t.id);\n      d.innerHTML = '<div class=\"sw\" style=\"background:linear-gradient(135deg,' + t.c1 + ',' + t.c2 + ')\"></div><div class=\"sn1\">' + t.fa + '</div>';\n      var chip = document.createElement('span'); chip.className = 'stchip hide'; chip.textContent = 'فعال'; d.appendChild(chip);\n      d.onclick = function () { applyTheme(t.id, true); toast('تم «' + t.fa + '» اعمال شد'); };\n      g.appendChild(d);\n    });\n    syncThemeChips();\n  }\n  (function () { var t = 'blue'; try { t = localStorage.getItem('god-theme') || 'blue'; } catch (e) {} applyTheme(t, false); })();\n\n  function $(id) { return document.getElementById(id); }\n  function show(v) { ['view-login', 'view-setup', 'view-app'].forEach(function (x) { $(x).classList.add('hide'); }); $(v).classList.remove('hide'); }\n  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;'); }\n  function ic(n) { return '<svg class=\"icn\" aria-hidden=\"true\"><use href=\"#i-' + n + '\"></use></svg>'; }\n  function faN(n) { try { return (+n || 0).toLocaleString('fa-IR'); } catch (e) { return String(n); } }\n  var tT;\n  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.remove('hide'); clearTimeout(tT); tT = setTimeout(function () { t.classList.add('hide'); }, 2600); }\n  function copy(txt, msg) {\n    var fb = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); };\n    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(msg || 'کپی شد'); }, function () { fb(); toast(msg || 'کپی شد'); });\n    else { fb(); toast(msg || 'کپی شد'); }\n  }\n  function api(m, p, body, cb) {\n    fetch(p, { method: m, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : null })\n      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: {} }; }); })\n      .then(function (o) { if (o.s === 401 && p !== '/api/login') { show('view-login'); return; } cb(o.j, o.s); })\n      .catch(function () { toast('خطای شبکه'); });\n  }\n\n  /* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */\n  var PK_OPS = {\n    mci: { fa: 'همراه اول', ic: 'sim', sub: 'MCI — خط اپراتور اول' },\n    irancell: { fa: 'ایرانسل', ic: 'sim', sub: 'Irancell — خط اپراتور دوم' },\n    rightel: { fa: 'رایتل', ic: 'sim', sub: 'Rightel — خط مخصوص رایتل' },\n    mkb: { fa: 'مخابرات', ic: 'server', sub: 'TIC — خط ثابت مخابرات' },\n    fiber: { fa: 'فیبر نوری', ic: 'zap', sub: 'FTTH — اینترنت پرسرعت فیبر' },\n    modem: { fa: 'مودم TD-LTE', ic: 'wifi', sub: 'اینترنت بی‌سیم ثابت' }\n  };\n  var PK_FPS = {\n    chrome: { fa: 'کروم (Chrome)', ic: 'globe', sub: 'پیشنهاد پنل — سازگار با همه سرویس‌ها' },\n    firefox: { fa: 'فایرفاکس (Firefox)', ic: 'globe', sub: 'مخصوص مرورگر فایرفاکس' },\n    safari: { fa: 'سافاری (Safari)', ic: 'globe', sub: 'مرورگر اپل' },\n    ios: { fa: 'آیفون (iOS)', ic: 'user', sub: 'مناسب کلاینت‌های آیفون ("+atob('U3RyZWlzYW5k')+"، "+atob('VjJCb3g=')+")' },\n    android: { fa: 'اندروید (Android)', ic: 'user', sub: 'مناسب "+atob('djJyYXk=')+"NG و "+atob('aGlkZGlmeQ==')+" اندروید' },\n    edge: { fa: 'اج (Edge)', ic: 'globe', sub: 'مرورگر مایکروسافت اج' },\n    random: { fa: 'تصادفی (Random)', ic: 'refresh', sub: 'هر بار یک اثر انگشت متفاوت' }\n  };\n  function pkDef(kind) {\n    if (kind === 'op') {\n      var items = [{ v: '', fa: 'پیش‌فرض — بدون اپراتور خاص', sub: 'برای همه سیم‌کارت‌ها و خطوط', ic: 'globe' }];\n      var src = S.ops && Object.keys(S.ops).length ? S.ops : PK_OPS;\n      Object.keys(src).forEach(function (k) { items.push({ v: k, fa: (src[k] || {}).fa || k, sub: (PK_OPS[k] || {}).sub || ('خط مخصوص ' + ((src[k] || {}).fa || k)), ic: (PK_OPS[k] || {}).ic || 'sim' }); });\n      return { title: 'انتخاب سیم‌کارت / اپراتور', items: items };\n    }\n    if (kind === 'fp') {\n      var src2 = S.fps && Object.keys(S.fps).length ? S.fps : PK_FPS;\n      var items2 = [];\n      Object.keys(src2).forEach(function (k) { items2.push({ v: k, fa: (src2[k] || {}).fa || k, sub: (PK_FPS[k] || {}).sub || '', ic: (PK_FPS[k] || {}).ic || 'fp' }); });\n      return { title: 'انتخاب اثر انگشت TLS', items: items2 };\n    }\n    return { title: 'انتخاب واحد حجم', items: [\n      { v: '1073741824', fa: 'گیگابایت (GB)', sub: 'مناسب حجم‌های ماهانه — پیشنهاد پنل', ic: 'unit' },\n      { v: '1048576', fa: 'مگابایت (MB)', sub: 'برای حجم‌های کوچک تست', ic: 'unit' },\n      { v: '1099511627776', fa: 'ترابایت (TB)', sub: 'برای حجم‌های خیلی بزرگ', ic: 'unit' }\n    ] };\n  }\n  function pkRender(el) {\n    var v = el.value || '';\n    var items = el._items || [];\n    var cur = null;\n    for (var k = 0; k < items.length; k++) if (items[k].v === v) cur = items[k];\n    var lbl = el.querySelector('.pklbl');\n    var pi = el.querySelector('.pkic');\n    if (!lbl || !pi) return;\n    if (cur) { lbl.textContent = cur.fa; lbl.classList.remove('ph'); pi.innerHTML = ic(cur.ic || 'sim'); }\n    else { lbl.textContent = el._ph || '—'; lbl.classList.add('ph'); }\n  }\n  function pkSet(el, v) { el.value = v; pkRender(el); }\n  function pkLabel(el) {\n    var items = el._items || [];\n    for (var k = 0; k < items.length; k++) if (items[k].v === (el.value || '')) return items[k].fa;\n    return '';\n  }\n  function pkFill(el, kind, val) {\n    var d = pkDef(kind);\n    el._items = d.items;\n    pkSet(el, val === undefined ? (el.value || (d.items[0] ? d.items[0].v : '')) : val);\n  }\n  var PK_CUR = null;\n  function pkClose() {\n    var m = $('pks-mask'); if (m) m.classList.remove('show');\n    if (PK_CUR) PK_CUR.classList.remove('open');\n    PK_CUR = null;\n  }\n  function pkOpen(el) {\n    var d = pkDef(el._kind);\n    PK_CUR = el;\n    var box = $('pks-box'); if (!box) return;\n    var h = '<div class=\"pks-grip\"></div><div class=\"pks-hd\"><b>' + esc(d.title) + '</b><span class=\"sp\"></span><span class=\"pkx\" id=\"pks-x\">' + ic('x') + '</span></div>';\n    d.items.forEach(function (it) {\n      var sel = it.v === (el.value || '');\n      h += '<div class=\"pkopt' + (sel ? ' sel' : '') + '\" data-v=\"' + esc(String(it.v)) + '\"><span class=\"pkic\">' + ic(it.ic || 'sim') + '</span><span class=\"pkt\"><b>' + esc(it.fa) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') + '</span>' + (sel ? '<span class=\"pkck\">' + ic('check') + '</span>' : '') + '</div>';\n    });\n    box.innerHTML = h;\n    $('pks-mask').classList.add('show');\n    el.classList.add('open');\n    box.querySelectorAll('.pkopt').forEach(function (o) {\n      o.addEventListener('click', function () {\n        var v = o.getAttribute('data-v');\n        pkSet(el, v);\n        pkClose();\n        if (el._onChange) el._onChange(v);\n      });\n    });\n    var x = $('pks-x'); if (x) x.onclick = pkClose;\n  }\n  function pkInit(el, kind, ph, onChange) {\n    if (!el) return;\n    el._kind = kind; el._ph = ph || '—'; el._onChange = onChange || null; el._items = [];\n    el.innerHTML = '<span class=\"pkic\">' + ic('sim') + '</span><span class=\"pklbl ph\">' + esc(el._ph) + '</span><span class=\"pkchev\">' + ic('chev') + '</span>';\n    el.addEventListener('click', function () { pkOpen(el); });\n  }\n  $('pks-mask').addEventListener('click', function (e) { if (e.target === this) pkClose(); });\n  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pkClose(); });\n\n  /* ---------- مخزن آی‌پی‌های پرسرعت (کشور خروجی: هلند 🇳🇱) ----------\n   * سرورهای هلند با relay واقعی SNI تأیید شده‌اند (cf-ray=AMS)؛\n   * سرورهای SoftEther ژاپن حذف شدند چون relay نیستند و در مسابقه اتصال ترافیک را خراب می‌کنند */\n  var IPREPO = [\n    { h: 'proxyip.nl.cmliussss.net', fa: 'هلند — مخزن چرخشی (۲۵ سرور NL)' },\n    { h: '178.62.206.22', fa: 'هلند — DigitalOcean آمستردام' },\n    { h: '46.30.41.73', fa: 'هلند — Iron Hosting' },\n    { h: '185.130.224.105', fa: 'هلند — Hostkey' },\n    { h: '147.45.117.151', fa: 'هلند — مخزن NL' },\n    { h: '147.90.11.46', fa: 'هلند — مخزن NL' },\n    { h: 'proxyip.cmliussss.net', fa: 'پروژه CM — جهانی (پشتیبان)' },\n    { h: 'proxyip.sg.cmliussss.net', fa: 'پروژه CM — سنگاپور' },\n    { h: 'proxyip.jp.cmliussss.net', fa: 'پروژه CM — ژاپن' },\n    { h: 'proxyip.fxxk.dedyn.io', fa: 'پروژه CM — جهانی' }\n  ];\n  function curProxyList() { return (S.session && S.session.settings && S.session.settings.proxyips) || []; }\n  function applyProxyList(list) {\n    if (S.session && S.session.settings) S.session.settings.proxyips = list;\n    edProxy.set(list);\n    renderRepo();\n  }\n  function saveProxyList(list, okMsg) {\n    api('POST', '/api/settings', { proxyips: list }, function (j, s2) {\n      if (s2 === 200) { applyProxyList(j.proxyips || list); fetchGeo(); if (okMsg) toast(okMsg); }\n      else { var m = $('repo-msg'); if (m) m.textContent = (j && j.error) || 'خطا در ذخیره'; toast((j && j.error) || 'خطا در ذخیره پروکسی‌ها'); }\n    });\n  }\n  function renderRepo() {\n    var g = $('proxyrepo'); if (!g) return;\n    var cur = curProxyList();\n    var cnt = $('rp-count'); if (cnt) cnt.textContent = faN(IPREPO.length);\n    /* چیپ کشور خروجی غالب: هلند 🇳🇱 */\n    var ccEl = $('rp-cc');\n    if (ccEl) {\n      var nlCount = cur.filter(function (h) { return GEO[h] && GEO[h].cc === 'NL'; }).length;\n      var firstG = cur.length && GEO[cur[0]] ? GEO[cur[0]] : null;\n      ccEl.innerHTML = firstG && firstG.cc ? ('کشور خروجی غالب: <b dir=\"ltr\">' + (firstG.flag || '') + ' ' + esc(firstG.fa || firstG.cc) + '</b>' + (nlCount ? ' — ' + faN(nlCount) + ' سرور هلند فعال' : '')) : 'کشور خروجی غالب: هلند 🇳🇱';\n    }\n    g.innerHTML = '';\n    IPREPO.forEach(function (r) {\n      var inList = cur.indexOf(r.h) > -1;\n      var geo = GEO[r.h] || null;\n      var d = document.createElement('div');\n      d.className = 'rpit' + (inList ? ' in' : '');\n      d.innerHTML = '<span class=\"rpi\">' + ic('shield') + '</span><span class=\"rpt\"><b>' + (geo && geo.flag ? '<i class=\"rpfl\" title=\"' + esc(geo.fa || geo.cc) + '\">' + geo.flag + '</i> ' : '') + esc(r.h) + '</b><span>' + (geo && geo.fa && geo.cc ? esc(geo.fa) + ' — ' : '') + esc(r.fa) + '</span></span>';\n      var b = document.createElement('button'); b.className = 'rpa'; b.type = 'button';\n      if (inList) { b.textContent = 'در پنل ✓'; }\n      else {\n        b.textContent = '+ افزودن';\n        b.onclick = function () { var list = curProxyList().slice(); list.push(r.h); b.textContent = '…'; saveProxyList(list, 'آی‌پی به پروکسی‌ها اضافه و ذخیره شد'); };\n      }\n      d.appendChild(b);\n      g.appendChild(d);\n    });\n  }\n  /* ---------- جغرافیای ProxyIPها از سرور (فلگ + کشور) ---------- */\n  var GEO = {};\n  var geoTimer = null;\n  function fetchGeo() {\n    clearTimeout(geoTimer);\n    geoTimer = setTimeout(function () {\n      var hosts = curProxyList().slice();\n      IPREPO.forEach(function (r) { if (hosts.indexOf(r.h) < 0) hosts.push(r.h); });\n      hosts = hosts.filter(Boolean).slice(0, 40);\n      if (!hosts.length) return;\n      api('POST', '/api/geoip', { hosts: hosts }, function (j) {\n        if (j && j.geo) { GEO = j.geo || {}; renderRepo(); edProxy.set(curProxyList()); }\n      });\n    }, 250);\n  }\n  function fmtB(n) {\n    n = +n || 0; var u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'], i = 0;\n    while (Math.abs(n) >= 1024 && i < u.length - 1) { n /= 1024; i++; }\n    return (i === 0 ? n : n.toFixed(2)) + ' ' + u[i];\n  }\n  function fmtDate(ts) {\n    if (!ts) return '—';\n    try { return new Date(ts).toLocaleDateString('fa-IR') + ' ' + new Date(ts).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ts).toISOString().slice(0, 16).replace('T', ' '); }\n  }\n  function fmtLeft(ts) {\n    if (!ts) return '∞';\n    var ms = ts - Date.now();\n    if (ms <= 0) return 'منقضی شده';\n    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;\n    var out = [];\n    if (d) out.push(d + ' روز');\n    if (h) out.push(h + ' ساعت');\n    if (mm && !d) out.push(mm + ' دقیقه');\n    return out.length ? out.join(' و ') + ' مانده' : 'کمتر از یک دقیقه';\n  }\n\n  /* ---------- پس‌زمینه ورود: ستاره‌ها + افکت سه‌بعدی ---------- */\n  function initFx() {\n    var st = $('stars');\n    if (st && !st.childElementCount) {\n      for (var i = 0; i < 44; i++) {\n        var d = document.createElement('i');\n        d.style.left = (Math.random() * 100) + '%';\n        d.style.top = (Math.random() * 100) + '%';\n        d.style.animationDelay = (Math.random() * 3.4) + 's';\n        d.style.transform = 'scale(' + (0.5 + Math.random()) + ')';\n        st.appendChild(d);\n      }\n    }\n    ['login-card', 'setup-card'].forEach(function (id) {\n      var card = $(id); if (!card) return;\n      var scene = card.parentElement;\n      scene.addEventListener('mousemove', function (e) {\n        var r = scene.getBoundingClientRect();\n        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;\n        card.style.transform = 'rotateY(' + (x * 13) + 'deg) rotateX(' + (-y * 13) + 'deg)';\n      });\n      scene.addEventListener('mouseleave', function () { card.style.transform = 'rotateY(0) rotateX(0)'; });\n    });\n  }\n\n  /* ---------- افکت سه‌بعدی کارت‌های داشبورد ---------- */\n  function initTilt() {\n    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return;\n    document.querySelectorAll('[data-tilt]').forEach(function (el) {\n      if (el.__tilt) return; el.__tilt = true;\n      el.addEventListener('mousemove', function (e) {\n        var r = el.getBoundingClientRect();\n        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;\n        el.style.transform = 'perspective(950px) rotateY(' + (x * 7).toFixed(2) + 'deg) rotateX(' + (-y * 7).toFixed(2) + 'deg) translateY(-2px)';\n      });\n      el.addEventListener('mouseleave', function () { el.style.transform = ''; });\n    });\n  }\n\n  /* ---------- ساعت زنده سرور ---------- */\n  function tickClock() {\n    var s;\n    try { s = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }\n    catch (e) { s = new Date().toTimeString().slice(0, 8); }\n    var a = $('dash-clock'), b = $('si-time'), c = $('login-clock');\n    if (a) a.textContent = s;\n    if (b) b.textContent = s;\n    if (c) c.textContent = s;\n    var ds = '';\n    try { ds = new Date().toLocaleDateString('fa-IR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) {}\n    if (ds && ds !== tickClock.__d) {\n      tickClock.__d = ds;\n      document.querySelectorAll('[data-fadate]').forEach(function (el) { el.textContent = ds; });\n    }\n  }\n  setInterval(tickClock, 1000);\n\n  /* ---------- پینگ زنده پنل (RTT واقعی شبکه با Performance Timing + کد کولو) ----------\n   * قبلاً کل طول fetch (شامل DNS/TLS سرد و هندلر) اندازه گرفته می‌شد؛ حالا\n   * responseStart-requestStart فقط RTT واقعی شبکه را می‌دهد — عدد پایین‌تر و صادقانه‌تر */\n  function pingOnce() {\n    return new Promise(function (resolve) {\n      var t0 = performance.now();\n      fetch('/health?_p=' + Date.now() + Math.random().toString(36).slice(2, 6), { cache: 'no-store' }).then(function (r) {\n        return r.json().then(function (j) { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: j && j.colo || '' }); }, function () { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: '' }); });\n      }).catch(function () { resolve({ ms: -1, colo: '' }); });\n    });\n  }\n  function pingPanel() {\n    /* سه اندازه‌گیری پشت‌سرهم؛ کمترین = پینگ واقعی شبکه بدون نوسان */\n    Promise.all([pingOnce(), pingOnce(), pingOnce()]).then(function (rs) {\n      var ok = rs.filter(function (x) { return x.ms > 0; });\n      if (!ok.length) { ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class=\"stt off\">ناموفق</span>'; }); return; }\n      var ms = Math.min.apply(null, ok.map(function (x) { return x.ms; }));\n      var colo = '';\n      ok.forEach(function (x) { if (x.colo) colo = x.colo; });\n      try {\n        /* RTT واقعی از PerformanceResourceTiming — فقط اندازه‌گیری‌های تازه (۶۰s اخیر) */\n        var now = performance.now();\n        var rtts = performance.getEntriesByType('resource').filter(function (e) { return e.name.indexOf('/health?_p=') > -1 && e.requestStart > 0 && e.responseStart > e.requestStart && now - e.startTime < 65000; }).map(function (e) { return Math.round(e.responseStart - e.requestStart); });\n        if (rtts.length) ms = Math.min(ms, Math.min.apply(null, rtts));\n      } catch (e) {}\n      var cls = ms < 150 ? 'on' : (ms < 350 ? 'exp' : 'off');\n      var q = cls === 'on' ? 'عالی' : (cls === 'exp' ? 'متوسط' : 'دور');\n      var txt = faN(ms) + ' میلی‌ثانیه — بهترین از ۳ (' + q + ')' + (colo ? ' · کولو ' + colo : '');\n      ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class=\"stt ' + cls + '\">' + txt + '</span>'; });\n    });\n  }\n  setInterval(pingPanel, 60000);\n\n  /* ---------- سهمیه‌های کلادفلر (درخواست‌ها + حجم KV + عملیات) ----------\n   * سه رنگ: زیر ۶۰٪ سبز (آزاد) — ۶۰ تا ۸۵٪ زرد (مصرف متوسط) — بالای ۸۵٪ قرمز (کم مانده) */\n  function qCls(p) { return p >= 85 ? 'bad' : (p >= 60 ? 'warn' : 'ok'); }\n  function qTxt(c) { return c === 'bad' ? 'کم مانده' : (c === 'warn' ? 'مصرف متوسط' : 'آزاد'); }\n  var _qTimer = null, _qEnd = 0;\n  function setBar(p, used, lim, fmt, force) {\n    var pct = lim > 0 ? Math.min(100, Math.round((used || 0) * 100 / lim)) : 0;\n    var c = qCls(pct);\n    if (force) { if (force.cls) c = force.cls; if (typeof force.pct === 'number') pct = force.pct; }\n    var bar = $('qb-' + p);\n    if (bar) { bar.className = c; bar.style.width = (pct > 0 ? Math.max(2.5, pct) : 0) + '%'; }\n    var v = $('qv-' + p);\n    if (v) v.textContent = fmt(used || 0) + ' / ' + fmt(lim);\n    var st = $('qs-' + p);\n    if (st) { st.className = 'qst ' + c; st.textContent = (force && force.txt) || qTxt(c); }\n    var pc = $('qp-' + p);\n    if (pc) { pc.className = 'qpct ' + c; pc.textContent = faN(pct) + '٪'; }\n    return pct;\n  }\n  function renderQuota(j) {\n    if (!j || typeof j !== 'object') return;\n    var dead = !!j.kvWriteDead;\n    setBar('req', j.requests && j.requests.used, (j.requests && j.requests.limit) || 100000, faN);\n    setBar('kv', j.kv && j.kv.bytes, (j.kv && j.kv.limit) || 1073741824, fmtB);\n    setBar('wr', j.ops && j.ops.writes, (j.ops && j.ops.writeLimit) || 1000, faN, dead ? { cls: 'bad', pct: 100, txt: 'تمام شده' } : null);\n    setBar('rd', j.ops && j.ops.reads, (j.ops && j.ops.readLimit) || 100000, faN);\n    /* منبع داده: شمارش دقیق کلادفلر یا برآورد پنل */\n    var scchip = $('q-srcchip');\n    if (scchip) scchip.textContent = j.source === 'cloudflare' ? 'داده دقیق کلادفلر' : 'برآورد پنل';\n    var srcnote = $('q-srcnote');\n    if (srcnote) srcnote.textContent = j.source === 'cloudflare' ? 'شمارش دقیق از GraphQL کلادفلر — کل اکانت، همه‌ی ورکرها' : 'شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند';\n    /* هشدار تمام‌شدن واقعی سهمیه نوشتن KV */\n    var bn = $('q-banner');\n    if (bn) {\n      if (dead) {\n        var wrU = (j.ops && j.ops.writes) || 0, wrL = (j.ops && j.ops.writeLimit) || 1000;\n        bn.innerHTML = ic('zap') + '<span>سهمیه نوشتن KV امروز <b>واقعاً تمام شده</b> — <b>' + faN(wrU) + ' از ' + faN(wrL) + '</b> (شمارش دقیق کلادفلر). تا بازنشانی <b class=\"qb-cd\">--:--:--</b> ذخیره تنظیمات / ساخت و ویرایش کاربر کار نمی‌کند؛ خواندن، اشتراک و تانل کاملاً سالم‌اند. ریست: ۰۰:۰۰ UTC (۰۳:۳۰ بامداد تهران).</span>';\n        bn.style.display = 'flex';\n      } else { bn.style.display = 'none'; bn.innerHTML = ''; }\n    }\n    var swr = $('si-wr');\n    if (swr) {\n      var wu = (j.ops && j.ops.writes) || 0, wl = (j.ops && j.ops.writeLimit) || 1000;\n      var wp = Math.round(wu * 100 / wl);\n      swr.innerHTML = '<span class=\"stt ' + (dead ? 'bad' : qCls(wp)) + '\">' + (dead ? 'تمام شده — ' : '') + faN(wu) + ' از ' + faN(wl) + '</span>';\n    }\n    /* سطرهای وضعیت سیستم */\n    var rq = j.requests || {};\n    var p1 = rq.limit ? Math.round((rq.used || 0) * 100 / rq.limit) : 0;\n    var sr = $('si-req');\n    if (sr) sr.innerHTML = '<span class=\"stt ' + qCls(p1) + '\">' + faN(rq.used || 0) + ' از ' + faN(rq.limit || 0) + '</span>';\n    var kv = j.kv || {};\n    var p2 = kv.limit ? Math.round((kv.bytes || 0) * 100 / kv.limit) : 0;\n    var sz = $('si-kvsz');\n    if (sz) sz.innerHTML = '<span class=\"stt ' + qCls(p2) + '\">' + fmtB(kv.bytes || 0) + ' — ' + faN(kv.keys || 0) + ' کلید</span>';\n    var hr = $('hero-req');\n    if (hr) hr.innerHTML = ic('gauge') + faN((j.requests && j.requests.used) || 0) + ' درخواست امروز';\n    var ab = $('ab-req'); if (ab) ab.textContent = faN((j.requests && j.requests.used) || 0);\n    /* روند ۷ روز اخیر */\n    var hb = $('q-hist');\n    if (hb) {\n      var h = (j.history || []).slice(-7);\n      var mx = 1;\n      h.forEach(function (d) { mx = Math.max(mx, d.req || 0); });\n      while (h.length < 7) h.unshift(null);\n      hb.innerHTML = h.map(function (d, i) {\n        if (!d) return '<div class=\"hb\"><i style=\"height:3px;opacity:.22\"></i><span>—</span></div>';\n        var pct = d.req ? Math.max(8, Math.round((d.req || 0) / mx * 100)) : 3;\n        var today = i === h.length - 1;\n        var lbl = today ? 'امروز' : String(d.d || '').slice(5).replace('-', '/');\n        return '<div class=\"hb' + (today ? ' today' : '') + '\" title=\"' + faN(d.req || 0) + ' درخواست\"><i style=\"height:' + pct + '%\"></i><span>' + lbl + '</span></div>';\n      }).join('');\n    }\n    var qs = $('q-scan');\n    if (qs) qs.innerHTML = kv.scanAt ? ('آخرین اسکن حجم KV: <b>' + fmtDate(kv.scanAt) + '</b>') : 'اسکن حجم KV در اولین بازدید انجام می‌شود';\n    /* شمارش معکوس بازنشانی (۰۰:۰۰ UTC) */\n    _qEnd = Date.now() + (j.resetInMs || 0);\n    if (_qTimer) { clearInterval(_qTimer); _qTimer = null; }\n    function tickQ() {\n      var ms = Math.max(0, _qEnd - Date.now());\n      var s = Math.floor(ms / 1000), h2 = Math.floor(s / 3600), m2 = Math.floor((s % 3600) / 60), s2 = s % 60;\n      function pp(n) { return (n < 10 ? '0' : '') + n; }\n      var txt = pp(h2) + ':' + pp(m2) + ':' + pp(s2);\n      var a = $('q-reset-in'), b = $('si-reset'), c2 = document.querySelector('#q-banner .qb-cd');\n      if (a) a.textContent = txt;\n      if (b) b.textContent = txt;\n      if (c2) c2.textContent = txt;\n    }\n    tickQ();\n    _qTimer = setInterval(tickQ, 1000);\n  }\n  function loadCachedStats() {\n    try {\n      var c = JSON.parse(localStorage.getItem('god-stats') || 'null');\n      var today = new Date().toISOString().slice(0, 10);\n      if (c && c.j && c.j.date === today && Date.now() - c.at < 600000) renderQuota(c.j);\n    } catch (e) {}\n  }\n  function loadStats() {\n    api('GET', '/api/stats', null, function (j, s) {\n      if (s !== 200 || !j || !j.requests) return;\n      try { localStorage.setItem('god-stats', JSON.stringify({ at: Date.now(), j: j })); } catch (e) {}\n      renderQuota(j);\n    });\n  }\n  setInterval(function () { if (S.session) loadStats(); }, 120000);\n\n  /* ---------- شمارنده متحرک ---------- */\n  function animNum(el, to) {\n    if (!el) return;\n    var from = +(el.getAttribute('data-v') || 0);\n    el.setAttribute('data-v', to);\n    if (from === to) { el.textContent = faN(to); return; }\n    var t0 = performance.now();\n    function step(t) {\n      var k = Math.min(1, (t - t0) / 620);\n      k = 1 - Math.pow(1 - k, 3);\n      el.textContent = faN(Math.round(from + (to - from) * k));\n      if (k < 1) requestAnimationFrame(step);\n    }\n    requestAnimationFrame(step);\n  }\n\n  /* ---------- ناوبری ---------- */\n  var TITLES = { dash: 'داشبورد', users: 'کاربران', add: 'ساخت کاربر', traffic: 'آپلود / دانلود', settings: 'تنظیمات' };\n  function go(sec) {\n    document.querySelectorAll('.nav button').forEach(function (b) { b.classList.toggle('act', b.getAttribute('data-sec') === sec); });\n    document.querySelectorAll('section.sec').forEach(function (s) { s.classList.remove('act'); });\n    $('sec-' + sec).classList.add('act');\n    $('page-title').textContent = TITLES[sec] || '';\n    if (sec === 'settings') fillSettings();\n    if (sec === 'dash') { initTilt(); if (S.session) loadStats(); }\n  }\n  document.querySelectorAll('.nav button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-sec')); }; });\n\n  /* ---------- ورود / راه‌اندازی ---------- */\n  function boot() {\n    api('GET', '/api/session', null, function (j) {\n      if (j.setup) { show('view-setup'); return; }\n      if (j.authed) { S.session = j; renderApp(j); show('view-app'); loadCachedUsers(); loadUsers(); }\n      else { var lc = $('login-colo'); if (lc && j.colo) lc.textContent = ' • ' + j.colo; show('view-login'); }\n    });\n  }\n  $('btn-login').onclick = function () {\n    $('login-err').textContent = '';\n    var btn = this;\n    if (btn.disabled) return;\n    btn.disabled = true;\n    var orig = btn.innerHTML;\n    btn.innerHTML = ic('refresh').replace('class=\"icn\"', 'class=\"icn spin\"') + 'در حال ورود…';\n    api('POST', '/api/login', { pass: $('login-pass').value }, function (j, s) {\n      btn.disabled = false; btn.innerHTML = orig;\n      if (s === 200) { $('login-pass').value = ''; boot(); } else {\n        $('login-err').textContent = j.error || 'رمز اشتباه است';\n        var lc = $('login-card');\n        lc.classList.remove('shake'); void lc.offsetWidth; lc.classList.add('shake');\n      }\n    });\n  };\n  $('btn-setup').onclick = function () {\n    $('setup-err').textContent = '';\n    var p = $('setup-pass').value;\n    if (!p || p.length < 5) { $('setup-err').textContent = 'رمز حداقل ۵ کاراکتر باشد'; return; }\n    if (p !== $('setup-pass2').value) { $('setup-err').textContent = 'تکرار رمز مطابقت ندارد'; return; }\n    api('POST', '/api/setup', { pass: p }, function (j, s) { if (s === 200) { $('setup-pass').value = ''; $('setup-pass2').value = ''; boot(); } else $('setup-err').textContent = j.error || 'خطا'; });\n  };\n  $('btn-logout').onclick = function () { api('POST', '/api/logout', null, function () { location.reload(); }); };\n  $('login-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-login').click(); });\n  $('setup-pass2').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-setup').click(); });\n\n  /* ---------- نمایش/مخفی کردن رمز ---------- */\n  function bindEye(btnId, inpId) {\n    var b = $(btnId); if (!b) return;\n    b.onclick = function () {\n      var i = $(inpId), on = i.type === 'password';\n      i.type = on ? 'text' : 'password';\n      b.innerHTML = ic(on ? 'eyeoff' : 'eye');\n      b.title = on ? 'مخفی کردن رمز' : 'نمایش رمز';\n    };\n  }\n  bindEye('login-eye', 'login-pass');\n  bindEye('set-eye', 'set-newpass');\n\n  /* ---------- کشور/شهر دیتاسنتر‌های کلادفلر (نمایش فارسی) ---------- */\n  var COLO_FA = {\n    HKG: 'هنگ‌کنگ — چین', NRT: 'توکیو — ژاپن', KIX: 'اوساکا — ژاپن', SIN: 'سنگاپور', ICN: 'سئول — کره جنوبی',\n    FRA: 'فرانکفورت — آلمان', AMS: 'آمستردام — هلند', LHR: 'لندن — انگلیس', CDG: 'پاریس — فرانسه',\n    MXP: 'میلان — ایتالیا', MRS: 'مارسی — فرانسه', VIE: 'وین — اتریش', ZRH: 'زوریخ — سوئیس', MAD: 'مادرید — اسپانیا',\n    WAW: 'ورشو — لهستان', BUC: 'بخارست — رومانی', OTP: 'بخارست — رومانی', ARN: 'استکهلم — سوئد', CPH: 'کپنهاگ — دانمارک',\n    IST: 'استانبول — ترکیه', DXB: 'دبی — امارات', DOH: 'دوحه — قطر', BAH: 'بحرین', RUH: 'ریاض — عربستان',\n    BOM: 'بمبئی — هند', DEL: 'دهلی — هند', MAA: 'چنای — هند', CGP: 'چیتاگونگ — بنگلادش',\n    KHI: 'کراچی — پاکستان', ISB: 'اسلام‌آباد — پاکستان', LHE: 'لاهور — پاکستان',\n    IAD: 'واشنگتن — آمریکا', MIA: 'میامی — آمریکا', LAX: 'لس‌آنجلس — آمریکا', ORD: 'شیکاگو — آمریکا', ATL: 'آتلانتا — آمریکا',\n    YYZ: 'تورنتو — کانادا', GRU: 'سائوپائولو — برزیل', JNB: 'ژوهانسبورگ — آفریقای جنوبی', SYD: 'سیدنی — استرالیا'\n  };\n  function coloFa(code) { return COLO_FA[String(code || '').toUpperCase()] || ''; }\n\n  function renderApp(j) {\n    $('kvchip').innerHTML = '<span class=\"dot\"></span>' + (j.kvBound ? 'KV متصل' : 'KV غیرفعال');\n    $('kvchip').className = 'chip ' + (j.kvBound ? 'on' : 'off');\n    $('no-kv').classList.toggle('hide', !!j.kvBound);\n    var tg = (j.settings && j.settings.telegram) || j.telegram || '#';\n    $('dash-telegram').textContent = tg;\n    $('dash-telegram').href = tg;\n    $('side-telegram').href = tg;\n    $('ro-telegram').href = tg;\n    $('ro-telegram').textContent = tg;\n    /* دیتاسنتر کلادفلر + پینگ زنده */\n    var colo = j.colo || '—';\n    var coloTxt = colo !== '—' ? (colo + (coloFa(colo) ? ' — ' + coloFa(colo) : '')) : '—';\n    var hc = $('hero-colo'); if (hc) { var hsp = hc.querySelector('span[dir=ltr]'); if (hsp) hsp.textContent = coloTxt; }\n    var ab = $('ab-colo'); if (ab) ab.textContent = coloTxt;\n    var ae = $('ab-entries'); if (ae) ae.textContent = j.entryIps ? faN(j.entryIps) + ' مسیر مستقیم IP در اشتراک' : '—';\n    /* تم سرور + جزئیات سیستم */\n    if (j.settings && j.settings.theme) applyTheme(j.settings.theme, false);\n    var sv = $('si-ver'); if (sv) sv.textContent = j.version || '';\n    var sa = $('si-addrs');\n    if (sa) sa.textContent = faN(((j.settings && j.settings.addresses) || []).length) + ' آیتم';\n    pingPanel();\n    loadCachedStats();\n    loadStats();\n  }\n\n  /* ---------- شبکه پورت‌ها (فرم‌ها) ---------- */\n  function portsGrid(cid, selected, allId) {\n    var box = $(cid); box.innerHTML = '';\n    var all = [];\n    (S.tlsPorts || []).forEach(function (p) { all.push({ p: p, tls: true }); });\n    (S.plainPorts || []).forEach(function (p) { all.push({ p: p, tls: false }); });\n    all.forEach(function (x) {\n      var l = document.createElement('label'); l.className = 'popt';\n      var c = document.createElement('input'); c.type = 'checkbox'; c.value = x.p;\n      c.checked = !!(selected && selected.length && selected.indexOf(x.p) > -1);\n      l.appendChild(c);\n      var s = document.createElement('span'); s.textContent = x.p;\n      l.appendChild(s);\n      var b = document.createElement('span'); b.style.cssText = 'font-size:9.5px;color:' + (x.tls ? '#7ee2b8' : '#fcd34d') + ';font-weight:700';\n      b.textContent = x.tls ? 'TLS' : 'P';\n      l.appendChild(b);\n      box.appendChild(l);\n    });\n    var sync = function () {\n      var any = Array.prototype.some.call(box.querySelectorAll('input'), function (i) { return i.checked; });\n      if (allId) $(allId).checked = !any;\n    };\n    box.addEventListener('change', sync);\n    sync();\n  }\n  function portsFrom(cid, allId) {\n    if ($(allId).checked) return [];\n    var out = [];\n    $(cid).querySelectorAll('input').forEach(function (i) { if (i.checked) out.push(+i.value); });\n    return out;\n  }\n\n  /* ---------- بارگذاری کاربران (کش محلی برای سرعت + به‌روزرسانی پس‌زمینه) ---------- */\n  function cacheUsers(j) {\n    try { localStorage.setItem('god-users', JSON.stringify({ at: Date.now(), j: { users: j.users, tlsPorts: j.tlsPorts, plainPorts: j.plainPorts, totals: j.totals, operators: j.operators, fingerprints: j.fingerprints, host: j.host } })); } catch (e) {}\n  }\n  function applyUsers(j) {\n    S.users = j.users || [];\n    S.tlsPorts = j.tlsPorts || [];\n    S.plainPorts = j.plainPorts || [];\n    S.ops = j.operators || {};\n    S.fps = j.fingerprints || {};\n    if (j.host) S.host = j.host;\n    fillFpSelects();\n    renderStats(j.totals || {});\n    renderUsers();\n    renderTraffic();\n  }\n  function loadCachedUsers() {\n    try {\n      var c = JSON.parse(localStorage.getItem('god-users') || 'null');\n      if (!c || !c.j || !c.j.users || Date.now() - c.at > 3600000) return;\n      applyUsers(c.j);\n    } catch (e) {}\n  }\n  function loadUsers() {\n    api('GET', '/api/users', null, function (j, s) {\n      if (s !== 200) return;\n      cacheUsers(j);\n      applyUsers(j);\n    });\n  }\n  /* ---------- اثر انگشت TLS و اپراتور: پرکردن انتخابگرها ---------- */\n  function faFp(id) { return (S.fps[id] || PK_FPS[id] || {}).fa || id || 'chrome'; }\n  function faOp(id) { return (S.ops[id] || PK_OPS[id] || {}).fa || ''; }\n  function fillFpSelects() {\n    ['nu-fp', 'ed-fp'].forEach(function (id) {\n      var el = $(id); if (!el) return;\n      var cur = el.value || 'chrome';\n      var def = pkDef('fp');\n      var ok = false;\n      def.items.forEach(function (it) { if (it.v === cur) ok = true; });\n      pkFill(el, 'fp', ok ? cur : 'chrome');\n    });\n    ['nu-op', 'ed-op'].forEach(function (id) {\n      var el = $(id); if (!el) return;\n      pkFill(el, 'op', el.value || '');\n    });\n  }\n  /* ---------- رینگ مصرف کل ---------- */\n  function renderRing(t) {\n    var c = $('ring-fg'), p = $('ring-pct');\n    if (!c || !p) return;\n    var tot = (t.up || 0) + (t.down || 0);\n    var q = t.quotaSum || 0;\n    var pct = q > 0 ? Math.min(100, Math.round(tot * 100 / q)) : 0;\n    c.setAttribute('stroke-dashoffset', String(232.5 - 232.5 * pct / 100));\n    p.textContent = q > 0 ? faN(pct) + '٪' : '∞';\n  }\n  /* ---------- کاربران تازه ---------- */\n  function renderRecent() {\n    var box = $('dash-recent'); if (!box) return;\n    var arr = S.users.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 4);\n    if (!arr.length) { box.innerHTML = '<div class=\"mut\" style=\"padding:6px 0\">هنوز کاربری ساخته نشده است — از بخش «ساخت کاربر» شروع کنید</div>'; return; }\n    box.innerHTML = arr.map(function (u) {\n      var stt = statusOf(u);\n      var opFa = (S.ops[u.operator] || {}).fa || '';\n      return '<div class=\"rct\"><span class=\"uav\">' + esc((u.name[0] || '?').toUpperCase()) + '</span><span class=\"rn\">' + esc(u.name) + '</span>' + (opFa ? '<span class=\"badge op\">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class=\"rv\"><span class=\"stt ' + stt[0] + '\">' + stt[1] + '</span>' + fmtB(u.total) + '</span></div>';\n    }).join('');\n  }\n  function renderStats(t) {\n    animNum($('st-users'), t.count || 0);\n    animNum($('st-active'), t.active || 0);\n    $('st-up').textContent = fmtB(t.up);\n    $('st-down').textContent = fmtB(t.down);\n    var tot = (t.up || 0) + (t.down || 0);\n    $('st-total').textContent = fmtB(tot);\n    $('st-quota').textContent = t.quotaSum ? fmtB(t.quotaSum) : '∞';\n    $('st-off-sub').textContent = 'غیرفعال: ' + faN(t.disabled || 0) + ' — منقضی: ' + faN(t.expired || 0);\n    $('st-usage-sub').textContent = t.quotaSum ? ('مصرف از سهمیه: ' + faN(Math.min(100, Math.round(tot * 100 / t.quotaSum))) + '٪') : 'آپلود + دانلود';\n    $('st-quota-sub').textContent = 'مصرف‌شده کل: ' + fmtB(tot);\n    var c = $('nav-users-count'); c.textContent = faN(t.count || 0); c.classList.remove('hide');\n    var hu = $('hero-users');\n    if (hu) hu.innerHTML = ic('users') + faN(t.count || 0) + ' کاربر — ' + faN(t.active || 0) + ' فعال';\n    renderRing(t);\n    renderTop();\n    renderSys(t);\n    renderRecent();\n  }\n  function renderTop() {\n    var box = $('dash-top');\n    var arr = S.users.slice().sort(function (a, b) { return (b.total || 0) - (a.total || 0); }).slice(0, 5);\n    if (!arr.length) { box.innerHTML = '<div class=\"mut\" style=\"padding:6px 0\">هنوز داده‌ای ثبت نشده است</div>'; return; }\n    var mx = Math.max.apply(null, arr.map(function (u) { return u.total || 0; })) || 1;\n    box.innerHTML = arr.map(function (u, i) {\n      var w = Math.max(3, Math.round((u.total || 0) / mx * 100));\n      return '<div class=\"tu\"><div class=\"tu-h\"><span class=\"tu-n\"><span class=\"rk\">' + faN(i + 1) + '</span>' + esc(u.name) + '</span><span class=\"tu-v\">' + fmtB(u.total) + (u.quota ? ' <span class=\"mut\">/ ' + faN(u.pct) + '٪</span>' : '') + '</span></div><div class=\"pb\"><i class=\"' + barCls(u) + '\" style=\"width:' + w + '%\"></i></div></div>';\n    }).join('');\n  }\n  function renderSys(t) {\n    var kv = $('si-kv');\n    if (kv) kv.innerHTML = (S.session && S.session.kvBound) ? '<span class=\"stt on\">متصل</span>' : '<span class=\"stt off\">غیرفعال</span>';\n    var ho = (S.session && S.session.host) || '';\n    var pi = ho.indexOf('://'); if (pi > -1) ho = ho.slice(pi + 3);\n    var h = ho || location.host;\n    var sh = $('si-host');\n    if (sh) { sh.textContent = h; sh.onclick = function () { copy(h, 'دامنه کپی شد'); }; }\n    var hh = $('hero-host');\n    if (hh) { var sp = hh.querySelector('span[dir=ltr]'); if (sp) sp.textContent = h; }\n    var pr = $('si-proxy');\n    if (pr) {\n      var n = ((S.session && S.session.settings && S.session.settings.proxyips) || []).length;\n      pr.textContent = faN(n) + ' آیتم';\n    }\n  }\n  function statusOf(u) {\n    if (u.enabled === false) return ['off', 'غیرفعال'];\n    if (u.expiry && Date.now() >= u.expiry) return ['exp', 'منقضی'];\n    if (u.quota > 0 && u.total >= u.quota) return ['exp', 'اتمام حجم'];\n    return ['on', 'فعال'];\n  }\n  function barCls(u) {\n    if (!u.quota) return 'inf';\n    if (u.pct >= 100) return 'bad';\n    if (u.pct >= 80) return 'warn';\n    return '';\n  }\n  function renderUsers() {\n    var tb = $('users-body'); tb.innerHTML = '';\n    var f = S.filter.toLowerCase();\n    S.users.filter(function (u) { return !f || (u.name + ' ' + (u.note || '') + ' ' + u.uuid).toLowerCase().indexOf(f) > -1; })\n      .forEach(function (u) {\n        var tr = document.createElement('tr');\n        var stt = statusOf(u);\n        var opFa = (S.ops[u.operator] || {}).fa || '';\n        var fpFa = faFp(u.fp || 'chrome');\n        var maxC = u.maxConn || 10;\n        var conn = u.conns || 0;\n        var portHtml = (u.ports && u.ports.length)\n          ? u.ports.map(function (p) { var tls = S.tlsPorts.indexOf(p) > -1; return '<span class=\"badge ' + (tls ? 'tls' : 'p') + '\">' + p + '</span>'; }).join('')\n          : '<span class=\"mut\">همه پورت‌ها</span>';\n        tr.innerHTML =\n          '<td><div style=\"display:flex;align-items:center;gap:9px\"><span class=\"uav\">' + esc((u.name[0] || '?').toUpperCase()) + '</span><div style=\"min-width:0\"><div class=\"uname\">' + esc(u.name) + '</div><div class=\"uuuid\" title=\"کلیک=کپی UUID\" data-act=\"cpuuid\">' + esc(u.uuid) + '</div>' + (opFa ? '<span class=\"badge op\">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class=\"badge fp\" title=\"اثر انگشت TLS\">' + ic('fp') + esc(fpFa) + '</span>' + (u.note ? '<div class=\"mut\" style=\"font-size:11px\">' + esc(u.note) + '</div>' : '') + '</div></div></td>' +\n          '<td><span class=\"stt ' + stt[0] + '\">' + stt[1] + '</span></td>' +\n          '<td><span class=\"conns' + (conn > 0 ? ' on' : '') + '\" title=\"افراد آنلاین (IP یکتا) — سقف: ' + faN(maxC) + ' نفر\"><i></i>' + faN(conn) + ' / ' + faN(maxC) + '</span></td>' +\n          '<td><div style=\"display:flex;align-items:center;gap:9px\"><div class=\"pb\" style=\"flex:1\"><i class=\"' + barCls(u) + '\" style=\"width:' + (u.quota ? u.pct : 100) + '%\"></i></div><span style=\"font-size:11.5px;white-space:nowrap\">' + fmtB(u.total) + (u.quota ? ' / ' + fmtB(u.quota) : ' / ∞') + '</span></div></td>' +\n          '<td><div style=\"font-size:11.5px\">' + (u.expiry ? fmtDate(u.expiry) : '∞') + '</div><div class=\"mut\" style=\"font-size:10.5px\">' + fmtLeft(u.expiry) + '</div></td>' +\n          '<td>' + (u.speed ? u.speed + ' Mb/s' : '∞') + '</td>' +\n          '<td>' + portHtml + '</td>' +\n          '<td><div class=\"row-acts\">' +\n            '<button class=\"btn icon\" data-act=\"links\" title=\"لینک‌ها و QR\">' + ic('qr') + '</button>' +\n            '<button class=\"btn ghost icon\" data-act=\"edit\" title=\"ویرایش\">' + ic('edit') + '</button>' +\n            '<button class=\"btn ghost icon\" data-act=\"toggle\" title=\"' + (u.enabled ? 'غیرفعال‌سازی' : 'فعال‌سازی') + '\">' + ic(u.enabled ? 'pause' : 'play') + '</button>' +\n            '<button class=\"btn ghost icon\" data-act=\"reset\" title=\"صفر کردن ترافیک\">' + ic('reset') + '</button>' +\n            '<button class=\"btn danger icon\" data-act=\"del\" title=\"حذف\">' + ic('trash') + '</button>' +\n          '</div></td>';\n        tr.querySelectorAll('[data-act]').forEach(function (el) {\n          var act = el.getAttribute('data-act');\n          if (act === 'cpuuid') { el.style.cursor = 'pointer'; el.onclick = function () { copy(u.uuid, 'UUID کپی شد'); }; return; }\n          el.onclick = function () { rowAction(act, u); };\n        });\n        tb.appendChild(tr);\n      });\n    if (!S.users.length) tb.innerHTML = '<tr><td colspan=\"8\" style=\"text-align:center;color:var(--mut2);padding:26px\">هنوز کاربری ساخته نشده — از بخش «ساخت کاربر» شروع کنید</td></tr>';\n  }\n  function rowAction(act, u) {\n    if (act === 'links') openLinks(u.name);\n    else if (act === 'edit') openEdit(u);\n    else if (act === 'toggle') actUser(u.name, 'toggle', 'وضعیت تغییر کرد');\n    else if (act === 'reset') showConfirm('ترافیک کاربر «' + u.name + '» صفر شود؟', function () { actUser(u.name, 'reset', 'ترافیک صفر شد'); });\n    else if (act === 'del') showConfirm('کاربر «' + u.name + '» برای همیشه حذف شود؟', function () {\n      api('DELETE', '/api/users/' + u.name, null, function (j, s) { if (s === 200) { toast('کاربر حذف شد'); loadUsers(); } else toast(j.error || 'خطا'); });\n    });\n  }\n  function actUser(name, action, msg) {\n    api('POST', '/api/users/' + name, { action: action }, function (j, s) { if (s === 200) { toast(msg || 'انجام شد'); loadUsers(); } else toast(j.error || 'خطا'); });\n  }\n  $('user-search').addEventListener('input', function () { S.filter = this.value; renderUsers(); });\n  $('u-refresh').onclick = loadUsers;\n  $('t-refresh').onclick = loadUsers;\n  $('q-refresh').onclick = loadUsers;\n  $('u-add').onclick = function () { go('add'); };\n  $('q-add').onclick = function () { go('add'); };\n  $('q-users').onclick = function () { go('users'); };\n  $('q-theme').onclick = function () { go('settings'); setTimeout(function () { var c = $('theme-card'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 90); };\n  $('q-subcopy').onclick = function () {\n    var st = (S.session && S.session.settings) || {};\n    copy((S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || ''), 'لینک اشتراک مدیر کپی شد');\n  };\n\n  /* ---------- ساخت کاربر (پیش‌نمایش زنده + حالت لودینگ + ریست فرم) ---------- */\n  function updateNuPreview() {\n    var g = $('nu-preview-grid'); if (!g) return;\n    var name = $('nu-name').value.trim();\n    var op = $('nu-op') ? $('nu-op').value : '';\n    var fp = $('nu-fp') ? $('nu-fp').value : 'chrome';\n    var unitTxt = $('nu-unit') ? (pkLabel($('nu-unit')) || 'گیگابایت') : 'گیگابایت';\n    var quota = $('nu-unlimited').checked ? '∞ نامحدود' : (($('nu-quota').value || '۰') + ' ' + unitTxt);\n    var exp;\n    if ($('nu-noexpiry').checked) exp = '∞ بدون انقضا';\n    else {\n      var d = +$('nu-days').value || 0, h = +$('nu-hours').value || 0, m = +$('nu-mins').value || 0;\n      var parts = [];\n      if (d) parts.push(faN(d) + ' روز');\n      if (h) parts.push(faN(h) + ' ساعت');\n      if (m && !d) parts.push(faN(m) + ' دقیقه');\n      exp = parts.length ? parts.join(' و ') : '—';\n    }\n    var ports = $('nu-allports').checked ? 'همه پورت‌ها' : faN(portsFrom('nu-ports', 'nu-allports').length) + ' پورت';\n    var speed = $('nu-nospeed').checked ? '∞' : (faN(+$('nu-speed').value || 0) + ' Mb/s');\n    var maxC = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));\n    var items = [['نام', name ? esc(name) : '—'], ['اپراتور', op ? esc(faOp(op)) : 'پیش‌فرض'], ['اثر انگشت', esc(faFp(fp))], ['حجم', esc(quota)], ['اعتبار', esc(exp)], ['پورت‌ها', esc(ports)], ['سرعت', esc(speed)], ['تعداد افراد', faN(maxC) + ' نفر']];\n    g.innerHTML = items.map(function (it) { return '<span class=\"nvp\"><span class=\"n1\">' + it[0] + '</span><span class=\"n2\">' + it[1] + '</span></span>'; }).join('');\n  }\n  ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-maxconn'].forEach(function (id) {\n    var el = $(id); if (el) el.addEventListener('input', updateNuPreview);\n  });\n  ['nu-unlimited', 'nu-noexpiry', 'nu-nospeed', 'nu-allports'].forEach(function (id) {\n    var el = $(id); if (el) el.addEventListener('change', updateNuPreview);\n  });\n  var nuPortsBox = $('nu-ports');\n  if (nuPortsBox) nuPortsBox.addEventListener('change', updateNuPreview);\n  /* ---------- راه‌اندازی انتخابگرهای سفارشی ---------- */\n  pkInit($('nu-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', updateNuPreview);\n  pkInit($('nu-fp'), 'fp', 'کروم (Chrome)', updateNuPreview);\n  pkInit($('nu-unit'), 'unit', 'گیگابایت', updateNuPreview);\n  pkInit($('ed-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', null);\n  pkInit($('ed-fp'), 'fp', 'کروم (Chrome)', null);\n  pkInit($('ed-unit'), 'unit', 'گیگابایت', null);\n  pkFill($('nu-op'), 'op', '');\n  pkFill($('nu-fp'), 'fp', 'chrome');\n  pkFill($('nu-unit'), 'unit', '1073741824');\n  pkFill($('ed-op'), 'op', '');\n  pkFill($('ed-fp'), 'fp', 'chrome');\n  pkFill($('ed-unit'), 'unit', '1073741824');\n  updateNuPreview();\n  $('nu-allports').addEventListener('change', function () { if (this.checked) $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });\n  $('nu-nospeed').addEventListener('change', function () { $('nu-speed').disabled = this.checked; if (this.checked) $('nu-speed').value = ''; });\n  $('nu-unlimited').addEventListener('change', function () { $('nu-quota').disabled = this.checked; if (this.checked) $('nu-quota').value = ''; });\n  $('nu-noexpiry').addEventListener('change', function () {\n    var off = this.checked;\n    ['nu-days', 'nu-hours', 'nu-mins'].forEach(function (id) { var el = $(id); el.disabled = off; if (off) el.value = ''; });\n  });\n  function resetNuForm() {\n    ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed'].forEach(function (id) { var el = $(id); if (el) { el.value = ''; el.disabled = false; } });\n    if ($('nu-maxconn')) $('nu-maxconn').value = 5;\n    $('nu-unlimited').checked = false;\n    $('nu-noexpiry').checked = false;\n    $('nu-nospeed').checked = true; $('nu-speed').disabled = true;\n    $('nu-allports').checked = true;\n    $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; });\n    if ($('nu-op')) pkSet($('nu-op'), '');\n    if ($('nu-fp')) pkSet($('nu-fp'), 'chrome');\n    if ($('nu-unit')) pkSet($('nu-unit'), '1073741824');\n    $('nu-err').textContent = '';\n    updateNuPreview();\n  }\n  $('btn-nu-reset').onclick = resetNuForm;\n  var nuBusy = false;\n  $('btn-nu-create').onclick = function () {\n    if (nuBusy) return;\n    $('nu-err').textContent = '';\n    var name = $('nu-name').value.trim();\n    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(name)) { $('nu-err').textContent = 'نام کاربری نامعتبر است (۲ تا ۲۴ کاراکتر لاتین)'; return; }\n    var quota = $('nu-unlimited').checked ? 0 : Math.round((+$('nu-quota').value || 0) * (+$('nu-unit').value));\n    if (!$('nu-unlimited').checked && quota <= 0) { $('nu-err').textContent = 'حجم را تعیین کنید یا «حجم نامحدود» را بزنید'; return; }\n    var expiry = 0;\n    if (!$('nu-noexpiry').checked) {\n      var mins = (+$('nu-days').value || 0) * 1440 + (+$('nu-hours').value || 0) * 60 + (+$('nu-mins').value || 0);\n      if (mins <= 0) { $('nu-err').textContent = 'مدت اعتبار را تعیین کنید یا «بدون انقضا» را بزنید'; return; }\n      expiry = Date.now() + mins * 60000;\n    }\n    var speed = $('nu-nospeed').checked ? 0 : (+$('nu-speed').value || 0);\n    var maxConn = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));\n    var operator = $('nu-op') ? $('nu-op').value : '';\n    var fpSel = $('nu-fp');\n    var fp = fpSel ? fpSel.value : 'chrome';\n    var body = { name: name, quota: quota, expiry: expiry, speed: speed, maxConn: maxConn, ports: portsFrom('nu-ports', 'nu-allports'), note: $('nu-note').value.trim(), operator: operator, fp: fp };\n    var btn = $('btn-nu-create');\n    nuBusy = true;\n    btn.disabled = true;\n    btn.innerHTML = ic('refresh').replace('class=\"icn\"', 'class=\"icn spin\"') + '<span>در حال ساخت…</span>';\n    api('POST', '/api/users', body, function (j, s) {\n      nuBusy = false;\n      btn.disabled = false;\n      btn.innerHTML = ic('plus') + '<span>ساخت کاربر</span>';\n      if (s === 200) {\n        toast('کاربر «' + name + '» ساخته شد');\n        resetNuForm();\n        loadUsers();\n        go('users');\n        openLinks(name);\n      } else $('nu-err').textContent = j.error || 'خطا در ساخت کاربر';\n    });\n  };\n\n  /* ---------- ویرایش ---------- */\n  function openEdit(u) {\n    S.editName = u.name;\n    $('ed-name').textContent = u.name;\n    $('ed-err').textContent = '';\n    $('ed-unlimited').checked = !u.quota;\n    $('ed-quota').disabled = !u.quota;\n    $('ed-quota').value = u.quota ? +(u.quota / 1073741824).toFixed(3) : '';\n    pkSet($('ed-unit'), '1073741824');\n    $('ed-noexpiry').checked = !u.expiry;\n    if (u.expiry) {\n      var ms = Math.max(0, u.expiry - Date.now());\n      var m = Math.round(ms / 60000);\n      $('ed-days').value = Math.floor(m / 1440);\n      $('ed-hours').value = Math.floor((m % 1440) / 60);\n      $('ed-mins').value = m % 60;\n    } else { $('ed-days').value = ''; $('ed-hours').value = ''; $('ed-mins').value = ''; }\n    $('ed-nospeed').checked = !u.speed;\n    $('ed-speed').value = u.speed || '';\n    $('ed-maxconn').value = u.maxConn || 10;\n    $('ed-enabled').checked = u.enabled !== false;\n    $('ed-note').value = u.note || '';\n    if ($('ed-op')) pkSet($('ed-op'), u.operator || '');\n    if ($('ed-fp')) pkSet($('ed-fp'), u.fp || 'chrome');\n    portsGrid('ed-ports', u.ports, 'ed-allports');\n    $('ed-allports').checked = !(u.ports && u.ports.length);\n    $('m-edit').classList.remove('hide');\n  }\n  $('ed-allports').addEventListener('change', function () { if (this.checked) $('ed-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });\n  $('ed-close').onclick = function () { $('m-edit').classList.add('hide'); };\n  $('btn-ed-save').onclick = function () {\n    $('ed-err').textContent = '';\n    var quota = $('ed-unlimited').checked ? 0 : Math.round((+$('ed-quota').value || 0) * (+$('ed-unit').value));\n    var expiry = 0;\n    if (!$('ed-noexpiry').checked) {\n      var mins = (+$('ed-days').value || 0) * 1440 + (+$('ed-hours').value || 0) * 60 + (+$('ed-mins').value || 0);\n      expiry = Date.now() + mins * 60000;\n    }\n    var body = {\n      quota: quota, expiry: expiry,\n      speed: $('ed-nospeed').checked ? 0 : (+$('ed-speed').value || 0),\n      maxConn: Math.max(1, Math.min(50, +$('ed-maxconn').value || 10)),\n      ports: $('ed-allports').checked ? [] : portsFrom('ed-ports', 'ed-allports'),\n      enabled: $('ed-enabled').checked,\n      note: $('ed-note').value.trim(),\n      operator: $('ed-op') ? $('ed-op').value : undefined,\n      fp: $('ed-fp') ? $('ed-fp').value : 'chrome'\n    };\n    api('PUT', '/api/users/' + S.editName, body, function (j, s) {\n      if (s === 200) { toast('تغییرات ذخیره شد'); $('m-edit').classList.add('hide'); loadUsers(); }\n      else $('ed-err').textContent = j.error || 'خطا';\n    });\n  };\n\n  /* ---------- لینک‌ها و QR ---------- */\n  function showQrIn(uri) {\n    var q = $('ml-qr'); q.classList.remove('hide'); q.innerHTML = '';\n    try {\n      var qr = qrcode(0, 'M'); qr.addData(uri); qr.make();\n      q.innerHTML = qr.createSvgTag(4, 2);\n    } catch (e) { q.textContent = 'QR error'; }\n  }\n  function openLinks(name) {\n    api('GET', '/api/userlinks?name=' + encodeURIComponent(name), null, function (j, s) {\n      if (s !== 200) { toast(j.error || 'خطا'); return; }\n      $('ml-title').textContent = j.name;\n      $('ml-sub').textContent = j.subUrl;\n      $('ml-uuid').textContent = j.uuid || '';\n      $('ml-web').href = j.webUrl;\n      $('cp-uuid').onclick = function () { copy(j.uuid, 'UUID کپی شد'); };\n      $('ml-subqr').onclick = function () { showQrIn(j.subUrl); };\n      var list = $('ml-list'); list.innerHTML = '';\n      $('ml-qr').classList.add('hide');\n      j.links.forEach(function (l) {\n        var d = document.createElement('div'); d.className = 'linkbox';\n        var c = document.createElement('code'); c.textContent = l.uri;\n        var b1 = document.createElement('span'); b1.className = 'cp'; b1.innerHTML = ic('qr') + 'QR';\n        b1.onclick = function () { showQrIn(l.uri); };\n        var b2 = document.createElement('span'); b2.className = 'cp'; b2.innerHTML = ic('copy') + 'کپی';\n        b2.onclick = function () { copy(l.uri, 'لینک کپی شد'); };\n        d.appendChild(c); d.appendChild(b1); d.appendChild(b2);\n        list.appendChild(d);\n      });\n      $('cp-sub').onclick = function () { copy(j.subUrl, 'لینک اشتراک کپی شد'); };\n      $('ml-copyall').onclick = function () { copy(j.links.map(function (x) { return x.uri; }).join('\\n'), 'همه لینک‌ها کپی شد'); };\n      $('m-links').classList.remove('hide');\n    });\n  }\n  $('ml-close').onclick = function () { $('m-links').classList.add('hide'); };\n\n  /* ---------- ترافیک ---------- */\n  function renderTraffic() {\n    var tb = $('traffic-body'); tb.innerHTML = '';\n    var tU = 0, tD = 0;\n    S.users.forEach(function (u) {\n      tU += u.up; tD += u.down;\n      var tr = document.createElement('tr');\n      tr.innerHTML =\n        '<td><span class=\"uname\">' + esc(u.name) + '</span></td>' +\n        '<td style=\"color:#7ee2b8\">' + fmtB(u.up) + '</td>' +\n        '<td style=\"color:#7db4ff\">' + fmtB(u.down) + '</td>' +\n        '<td style=\"font-weight:700\">' + fmtB(u.total) + '</td>' +\n        '<td>' + (u.quota ? fmtB(u.quota) + ' (' + faN(u.pct) + '٪)' : '∞') + '</td>' +\n        '<td><button class=\"btn ghost sm\" data-nm=\"' + esc(u.name) + '\">' + ic('reset') + 'صفر کردن</button></td>';\n      tr.querySelector('button').onclick = function () { showConfirm('ترافیک «' + u.name + '» صفر شود؟', function () { actUser(u.name, 'reset', 'ترافیک صفر شد'); }); };\n      tb.appendChild(tr);\n    });\n    $('tr-total-up').textContent = fmtB(tU);\n    $('tr-total-down').textContent = fmtB(tD);\n    $('tr-total-all').textContent = fmtB(tU + tD);\n    if (!S.users.length) tb.innerHTML = '<tr><td colspan=\"6\" style=\"text-align:center;color:var(--mut2);padding:26px\">داده‌ای نیست</td></tr>';\n  }\n\n  /* ---------- تنظیمات (نمایشی — فقط رمز قابل تغییر) ---------- */\n  function fillBadges(cid, arr, tls) {\n    var b = $(cid); if (!b) return;\n    b.innerHTML = '';\n    (arr || []).forEach(function (p) {\n      var s = document.createElement('span');\n      s.className = 'badge ' + (tls ? 'tls' : 'p');\n      s.textContent = p;\n      b.appendChild(s);\n    });\n    if (!(arr || []).length) b.innerHTML = '<span class=\"mut\">—</span>';\n  }\n  function listEditor(cid, inputId, addBtnId, saveBtnId, msgId, key) {\n    var arr = [];\n    var saveTimer = null;\n    function render() {\n      var b = $(cid); if (!b) return;\n      b.innerHTML = '';\n      if (!arr.length) { b.innerHTML = '<span class=\"mut\">— خالی — از فرم پایین اضافه کنید —</span>'; return; }\n      arr.forEach(function (x, i) {\n        var s = document.createElement('span');\n        s.className = 'roitem'; s.dir = 'ltr';\n        /* فلگ کشور کنار هاست (وقتی geo سرور آمده باشد) */\n        var gg = key === 'proxyips' ? (GEO[String(x).toLowerCase()] || null) : null;\n        if (gg && gg.flag) { var fl = document.createElement('i'); fl.className = 'rpfl'; fl.title = gg.fa || gg.cc; fl.textContent = gg.flag; fl.style.fontStyle = 'normal'; fl.style.marginInlineEnd = '4px'; s.appendChild(fl); }\n        var tx = document.createElement('span'); tx.textContent = x; s.appendChild(tx);\n        var rm = document.createElement('span');\n        rm.textContent = ' ×'; rm.style.cursor = 'pointer'; rm.style.fontWeight = '700'; rm.style.marginInlineStart = '6px'; rm.style.color = '#e5484d';\n        rm.onclick = function () { arr.splice(i, 1); render(); scheduleSave(); };\n        s.appendChild(rm);\n        b.appendChild(s);\n      });\n    }\n    function scheduleSave() {\n      /* ذخیره خودکار: با حذف/افزودن، ۷۰۰ms بعد خودکار ذخیره می‌شود تا با خروج از پنل چیزی گم نشود */\n      clearTimeout(saveTimer);\n      saveTimer = setTimeout(function () { doSave(true); }, 700);\n    }\n    function applySaved(list) {\n      if (S.session && S.session.settings) S.session.settings[key] = list;\n      renderRepo();\n    }\n    function doSave(quiet) {\n      $(saveBtnId).disabled = true;\n      var body = {}; body[key] = arr;\n      api('POST', '/api/settings', body, function (j, s) {\n        $(saveBtnId).disabled = false;\n        if (s === 200) {\n          applySaved(j[key] || arr);\n          $(msgId).textContent = quiet ? 'ذخیره خودکار ✓' : 'ذخیره شد ✓';\n          if (!quiet) toast(key === 'proxyips' ? 'پروکسی‌ها ذخیره شد' : 'آی‌پی‌ها ذخیره شد');\n          setTimeout(function () { $(msgId).textContent = ''; }, 2500);\n        } else {\n          $(msgId).textContent = (j && j.error) || 'خطا در ذخیره';\n          if (quiet) toast((j && j.error) || 'خطا در ذخیره خودکار');\n        }\n      });\n    }\n    $(addBtnId).onclick = function () {\n      var v = ($(inputId).value || '').trim();\n      if (!v) return;\n      if (arr.indexOf(v) >= 0) { $(inputId).value = ''; return; }\n      if (arr.length >= 30) { $(msgId).textContent = 'حداکثر ۳۰ مورد'; return; }\n      arr.push(v); $(inputId).value = ''; render(); $(msgId).textContent = ''; scheduleSave();\n    };\n    $(inputId).onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $(addBtnId).onclick(); } };\n    $(saveBtnId).onclick = function () { clearTimeout(saveTimer); doSave(false); };\n    return { set: function (a) { arr = (a || []).slice(); render(); } };\n  }\n  var edProxy = listEditor('ed-proxyips', 'add-proxyip', 'btn-add-proxyip', 'btn-save-proxyips', 'savep-msg', 'proxyips');\n  var edAddr = listEditor('ed-addresses', 'add-address', 'btn-add-address', 'btn-save-addresses', 'savea-msg', 'addresses');\n  function fillSettings() {\n    var st = (S.session && S.session.settings) || {};\n    buildThemeGrid();\n    fillBadges('ro-tlsports', st.tlsPorts, true);\n    fillBadges('ro-plainports', st.plainPorts, false);\n    edProxy.set(st.proxyips);\n    edAddr.set(st.addresses);\n    renderRepo();\n    var tg = st.telegram || (S.session && S.session.telegram) || '#';\n    $('ro-telegram').href = tg;\n    $('ro-telegram').textContent = tg;\n    $('set-suburl').textContent = (S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || '');\n    fetchGeo();\n  }\n  $('btn-set-pass').onclick = function () {\n    $('set-err').textContent = '';\n    var v = $('set-newpass').value;\n    if (!v || v.length < 5) { $('set-err').textContent = 'رمز حداقل ۵ کاراکتر باشد'; return; }\n    api('POST', '/api/settings', { pass: v }, function (j, s) {\n      if (s === 200) { toast('رمز پنل تغییر کرد'); $('set-newpass').value = ''; }\n      else $('set-err').textContent = j.error || 'خطا';\n    });\n  };\n  $('btn-test').onclick = function () {\n    $('test-result').textContent = '…';\n    api('POST', '/api/proxytest', { proxyip: $('set-testip').value }, function (j) {\n      $('test-result').textContent = j.ok ? 'وصل شد (' + j.ms + ' میلی‌ثانیه)' : 'ناموفق: ' + (j.err || '');\n    });\n  };\n  /* ---------- مخزن آی‌پی: تست همه + افزودن همه ---------- */\n  $('btn-repo-testall').onclick = function () {\n    var btn = this;\n    var items = Array.prototype.slice.call(($('proxyrepo') || {}).querySelectorAll ? $('proxyrepo').querySelectorAll('.rpit') : []);\n    if (!items.length) return;\n    btn.disabled = true;\n    $('repo-msg').textContent = 'در حال تست…';\n    var i = 0;\n    (function next() {\n      if (i >= items.length) { $('repo-msg').textContent = 'تست همه انجام شد — زمان‌ها زیر هر آی‌پی نمایش داده شد'; btn.disabled = false; return; }\n      var it = items[i++];\n      var host = it.querySelector('.rpt b').textContent;\n      var sp = it.querySelector('.rpt span');\n      it.classList.add('testing');\n      api('POST', '/api/proxytest', { proxyip: host }, function (j) {\n        it.classList.remove('testing');\n        sp.textContent = j && j.ok ? 'وصل شد — ' + faN(j.ms || 0) + ' ms' : 'قطع یا ناموفق';\n        next();\n      });\n    })();\n  };\n  $('btn-repo-addall').onclick = function () {\n    var list = curProxyList().slice();\n    IPREPO.forEach(function (r) { if (list.indexOf(r.h) < 0 && list.length < 30) list.push(r.h); });\n    saveProxyList(list, 'همه آی‌پی‌های مخزن اضافه و ذخیره شد');\n  };\n  $('cp-suball').onclick = function () { copy($('set-suburl').textContent, 'لینک اشتراک مدیر کپی شد'); };\n\n  /* ---------- تأیید ---------- */\n  function showConfirm(text, cb) { $('mc-text').textContent = text; S.confirmCb = cb; $('m-confirm').classList.remove('hide'); }\n  $('mc-yes').onclick = function () { $('m-confirm').classList.add('hide'); if (S.confirmCb) S.confirmCb(); };\n  $('mc-no').onclick = function () { $('m-confirm').classList.add('hide'); };\n  ['m-links', 'm-edit', 'm-confirm'].forEach(function (id) {\n    $(id).addEventListener('click', function (e) { if (e.target === this && id !== 'm-links') this.classList.add('hide'); });\n  });\n\n  /* ---------- ریپل کلیک روی همه دکمه‌ها ---------- */\n  function initRipple() {\n    document.addEventListener('pointerdown', function (e) {\n      var b = e.target && e.target.closest ? e.target.closest('.btn, .pkopt, .cp, .tsw, .nav button') : null;\n      if (!b) return;\n      try {\n        var r = b.getBoundingClientRect();\n        var s = document.createElement('span');\n        s.className = 'ripple';\n        var d = Math.max(r.width, r.height);\n        s.style.width = s.style.height = d + 'px';\n        s.style.left = (e.clientX - r.left - d / 2) + 'px';\n        s.style.top = (e.clientY - r.top - d / 2) + 'px';\n        b.appendChild(s);\n        setTimeout(function () { s.remove(); }, 700);\n      } catch (err) {}\n    }, { passive: true });\n  }\n\n  /* ---------- تازه‌سازی خودکار تعداد متصلین ---------- */\n  setInterval(function () {\n    if (!S.session || document.hidden) return;\n    loadUsers();\n  }, 120000);\n\n  initFx();\n  initTilt();\n  initRipple();\n  tickClock();\n  boot();\n})();</script>\n</body>\n</html>"),
      ),
  fa =
    '<!doctype html>\n<html dir="rtl" lang="fa">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="theme-color" content="#04060e">\n<title>God — اشتراک</title>\n<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">\n<link rel="icon" href="'
      .concat(
        G,
        '">\n<style>\n*{box-sizing:border-box;margin:0;padding:0}\n:root{\n  --bg0:#04060e;--line:rgba(64,134,255,.17);--line2:rgba(64,134,255,.34);\n  --blue:#2f7bff;--cyan:#19c8ff;--txt:#d9e6ff;--mut:#7e93c4;--mut2:#54679a;\n  --ok:#2fd98a;--warn:#ffb020;--bad:#ff5470;\n  --accLt:#bcd3ff;--accHi:#7db4ff;\n  --accGrad:linear-gradient(135deg,#2563eb,#0ea5e9);\n  --accGrad2:linear-gradient(90deg,#2563eb,#19c8ff);\n  --numGrad:linear-gradient(135deg,#7db4ff,#19c8ff);\n  --accTextGrad:linear-gradient(135deg,#e8f2ff,#6db3ff 55%,#19c8ff);\n  --conic:conic-gradient(from 0deg,#2f7bff,#19c8ff,#7c3aed,#2f7bff);\n  --ringGrad:linear-gradient(135deg,rgba(56,146,255,.5),rgba(56,146,255,0) 40%,rgba(25,200,255,.35) 80%);\n  --orbA:#1741a8;--orbB:#0b7fb0;--star:#7db4ff;\n}\n/* ---------- تم‌های رنگی صفحه اشتراک ---------- */\n[data-theme="purple"]{\n  --bg0:#070512;--line:rgba(167,139,250,.18);--line2:rgba(167,139,250,.36);\n  --blue:#a78bfa;--cyan:#e879f9;--txt:#ece4ff;--mut:#a394c9;--mut2:#6f6194;\n  --accLt:#d8ccff;--accHi:#c4b5fd;\n  --accGrad:linear-gradient(135deg,#7c3aed,#d946ef);--accGrad2:linear-gradient(90deg,#7c3aed,#e879f9);\n  --numGrad:linear-gradient(135deg,#c4b5fd,#e879f9);\n  --accTextGrad:linear-gradient(135deg,#f3edff,#c4b5fd 55%,#e879f9);\n  --conic:conic-gradient(from 0deg,#a78bfa,#e879f9,#60a5fa,#a78bfa);\n  --ringGrad:linear-gradient(135deg,rgba(196,181,253,.5),rgba(196,181,253,0) 40%,rgba(232,121,249,.37) 80%);\n  --orbA:#5b21b6;--orbB:#7e22ce;--star:#c4b5fd;\n}\n[data-theme="emerald"]{\n  --bg0:#03100b;--line:rgba(52,211,153,.17);--line2:rgba(52,211,153,.34);\n  --blue:#34d399;--cyan:#2dd4bf;--txt:#d7f5e9;--mut:#7fb5a0;--mut2:#4f7a68;\n  --accLt:#b9ecd7;--accHi:#6ee7b7;\n  --accGrad:linear-gradient(135deg,#059669,#0d9488);--accGrad2:linear-gradient(90deg,#059669,#2dd4bf);\n  --numGrad:linear-gradient(135deg,#6ee7b7,#2dd4bf);\n  --accTextGrad:linear-gradient(135deg,#ecfdf5,#6ee7b7 55%,#2dd4bf);\n  --conic:conic-gradient(from 0deg,#34d399,#2dd4bf,#a3e635,#34d399);\n  --ringGrad:linear-gradient(135deg,rgba(110,231,183,.5),rgba(110,231,183,0) 40%,rgba(45,212,191,.35) 80%);\n  --orbA:#065f46;--orbB:#0f766e;--star:#6ee7b7;\n}\n[data-theme="sunset"]{\n  --bg0:#130803;--line:rgba(251,146,60,.18);--line2:rgba(251,146,60,.36);\n  --blue:#fb923c;--cyan:#fbbf24;--txt:#ffe9d9;--mut:#c9a184;--mut2:#8c6c52;\n  --accLt:#ffd9b8;--accHi:#fdba74;\n  --accGrad:linear-gradient(135deg,#ea580c,#f59e0b);--accGrad2:linear-gradient(90deg,#ea580c,#fbbf24);\n  --numGrad:linear-gradient(135deg,#fdba74,#fbbf24);\n  --accTextGrad:linear-gradient(135deg,#fff7ed,#fdba74 55%,#fbbf24);\n  --conic:conic-gradient(from 0deg,#fb923c,#fbbf24,#ef4444,#fb923c);\n  --ringGrad:linear-gradient(135deg,rgba(253,186,116,.5),rgba(253,186,116,0) 40%,rgba(251,191,36,.37) 80%);\n  --orbA:#9a3412;--orbB:#c2410c;--star:#fdba74;\n}\n[data-theme="rose"]{\n  --bg0:#12060a;--line:rgba(244,114,182,.18);--line2:rgba(244,114,182,.36);\n  --blue:#f472b6;--cyan:#fb7185;--txt:#ffe4ee;--mut:#c391a9;--mut2:#836074;\n  --accLt:#ffd3e4;--accHi:#fda4af;\n  --accGrad:linear-gradient(135deg,#e11d48,#ec4899);--accGrad2:linear-gradient(90deg,#e11d48,#f472b6);\n  --numGrad:linear-gradient(135deg,#fda4af,#f472b6);\n  --accTextGrad:linear-gradient(135deg,#fff1f5,#fda4af 55%,#f472b6);\n  --conic:conic-gradient(from 0deg,#f472b6,#fb7185,#c084fc,#f472b6);\n  --ringGrad:linear-gradient(135deg,rgba(253,164,175,.5),rgba(253,164,175,0) 40%,rgba(244,114,182,.37) 80%);\n  --orbA:#9f1239;--orbB:#be185d;--star:#fda4af;\n}\n[data-theme="cyan"]{\n  --bg0:#02101a;--line:rgba(34,211,238,.17);--line2:rgba(34,211,238,.34);\n  --blue:#22d3ee;--cyan:#2dd4bf;--txt:#d7f4ff;--mut:#7fb3c9;--mut2:#4f768a;\n  --accLt:#b5ecff;--accHi:#67e8f9;\n  --accGrad:linear-gradient(135deg,#0891b2,#0d9488);--accGrad2:linear-gradient(90deg,#0891b2,#2dd4bf);\n  --numGrad:linear-gradient(135deg,#67e8f9,#2dd4bf);\n  --accTextGrad:linear-gradient(135deg,#ecfeff,#67e8f9 55%,#2dd4bf);\n  --conic:conic-gradient(from 0deg,#22d3ee,#2dd4bf,#818cf8,#22d3ee);\n  --ringGrad:linear-gradient(135deg,rgba(103,232,249,.5),rgba(103,232,249,0) 40%,rgba(45,212,191,.37) 80%);\n  --orbA:#155e75;--orbB:#0e7490;--star:#67e8f9;\n}\n[data-theme="gold"]{\n  --bg0:#0f0b02;--line:rgba(234,179,8,.18);--line2:rgba(234,179,8,.36);\n  --blue:#eab308;--cyan:#facc15;--txt:#fdf3d7;--mut:#c2ad7e;--mut2:#83744e;\n  --accLt:#fde9a8;--accHi:#fde047;\n  --accGrad:linear-gradient(135deg,#b45309,#d97706);--accGrad2:linear-gradient(90deg,#b45309,#facc15);\n  --numGrad:linear-gradient(135deg,#fde047,#facc15);\n  --accTextGrad:linear-gradient(135deg,#fefce8,#fde047 55%,#facc15);\n  --conic:conic-gradient(from 0deg,#eab308,#facc15,#f97316,#eab308);\n  --ringGrad:linear-gradient(135deg,rgba(253,224,71,.5),rgba(253,224,71,0) 40%,rgba(250,204,21,.35) 80%);\n  --orbA:#854d0e;--orbB:#a16207;--star:#fde047;\n}\nbody{font-family:Vazirmatn,\'Segoe UI\',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);min-height:100vh;padding:26px 14px 60px;overflow-x:hidden}\nbody::before{content:\'\';position:fixed;inset:0;z-index:-2;background:\n radial-gradient(900px 460px at 50% -8%,color-mix(in srgb,var(--blue) 22%,transparent),transparent 62%),\n radial-gradient(700px 400px at 100% 105%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),var(--bg0)}\nbody::after{content:\'\';position:fixed;inset:0;z-index:-1;opacity:.45;pointer-events:none;\n background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}\n.wrap{max-width:780px;margin:0 auto}\n.hide{display:none!important}\na{color:var(--cyan);text-decoration:none}\n.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}\n/* پس‌زمینه: ستاره‌ها + اورورا */\n.stars{position:fixed;inset:0;z-index:-1;pointer-events:none}\n.stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:var(--star);opacity:.5;animation:tw 3.4s ease-in-out infinite}\n@keyframes tw{0%,100%{opacity:.12;transform:scale(.7)}50%{opacity:.75;transform:scale(1.25)}}\n.orb{position:fixed;border-radius:50%;filter:blur(80px);opacity:.22;pointer-events:none;z-index:-1;animation:drift 18s ease-in-out infinite alternate}\n.orb.a{width:420px;height:420px;background:var(--orbA);top:-140px;right:-110px}\n.orb.b{width:330px;height:330px;background:var(--orbB);bottom:-120px;left:-90px;animation-delay:-8s}\n@keyframes drift{from{transform:translate(0,0) scale(1)}to{transform:translate(-50px,40px) scale(1.15)}}\n.head{text-align:center;margin-bottom:22px;perspective:900px}\n/* لوگوی سه‌بعدی شناور — کاملاً سنتر داخل حلقه */\n.hwrap{display:grid;place-items:center;transform-style:preserve-3d;transition:transform .25s ease-out}\n.halo{width:104px;height:104px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.2s ease-in-out infinite}\n.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}\n.halo::before{content:\'\';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;\n background:var(--conic) border-box;\n -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;\n animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}\n.halo::after{content:\'\';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;\n background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.2s ease-in-out infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n@keyframes logofloat{0%,100%{transform:rotateY(-10deg) rotateX(6deg) translateY(0)}50%{transform:rotateY(10deg) rotateX(-6deg) translateY(-9px)}}\n@keyframes pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}\n.brand{font-size:31px;font-weight:900;letter-spacing:5px;\n background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}\n.subt{color:var(--mut);font-size:12.5px;margin-top:6px}\n.chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;padding:3.5px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--accHi);margin:3px;background:color-mix(in srgb,var(--bg0) 60%,transparent)}\n.chip .icn{width:12px;height:12px}\n.chip.clk{cursor:pointer;transition:background .2s}\n.chip.clk:hover{background:color-mix(in srgb,var(--blue) 16%,transparent);color:var(--accLt)}\n.card{background:color-mix(in srgb,var(--blue) 7%,#0a1120);border:1px solid var(--line);border-radius:17px;padding:20px;margin-bottom:15px;backdrop-filter:blur(10px);position:relative}\n.card::before{content:\'\';position:absolute;inset:-1px;border-radius:18px;padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;\n background:var(--ringGrad);\n -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}\n.card:hover::before{opacity:1}\n.card h2{font-size:15.5px;font-weight:800;display:flex;align-items:center;gap:9px;margin-bottom:13px;flex-wrap:wrap}\n.card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}\n.card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}\n.card h2 .hic .icn{width:16px;height:16px}\n.badge{display:inline-block;font-size:10px;padding:2.5px 9px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt)}\n.strow{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:12px}\n.st{flex:1;min-width:118px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px}\n.st .l{font-size:10.5px;color:var(--mut);display:flex;align-items:center;gap:6px}\n.st .l .icn{width:13px;height:13px;color:var(--accHi)}\n.st .v{font-size:14.5px;font-weight:800;margin-top:4px}\n.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;margin:6px 0 2px}\n.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);position:relative;overflow:hidden;transition:width .8s cubic-bezier(.2,.8,.2,1)}\n.pb i::after{content:\'\';position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);\n background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:sweep 3.4s ease-in-out infinite}\n@keyframes sweep{0%{left:-60%}55%,100%{left:130%}}\n/* کارت بالای کاربر: رینگ + آمار */\n.ucard-top{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:13px}\n.uring{position:relative;width:96px;height:96px;flex-shrink:0;margin:0 auto}\n.uring svg{width:96px;height:96px;transform:rotate(-90deg);display:block}\n.uring circle{fill:none;stroke-width:8;stroke-linecap:round}\n.uring .bgc{stroke:color-mix(in srgb,var(--blue) 14%,transparent)}\n.uring .fgc{stroke:url(#rg2);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--cyan) 50%,transparent));transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)}\n#rg2 stop:nth-child(1){stop-color:var(--blue)}\n#rg2 stop:nth-child(2){stop-color:var(--cyan)}\n.uring .ulbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center}\n.uring .ulbl b{font-size:16px;font-weight:900;color:var(--accHi);display:block;line-height:1.1}\n.uring .ulbl span{font-size:8.5px;color:var(--mut2);display:block;margin-top:1px}\n.ustats{flex:1;min-width:210px}\n.uav{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:15px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}\n.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}\n.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}\n.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}\n.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}\n/* کاشی‌های مشخصات کانفیگ */\n.ctrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px;margin:4px 0 13px}\n.ct{background:color-mix(in srgb,var(--bg0) 65%,transparent);border:1px solid var(--line);border-radius:11px;padding:8.5px 11px;text-align:center}\n.ct .c1{font-size:10px;color:var(--mut2)}\n.ct .c2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:3px;direction:ltr}\n.ct .c2.fa{direction:rtl}\n.lb{display:flex;align-items:center;gap:8px;background:rgba(2,5,12,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:7px;transition:border .2s}\n.ltag{display:flex;align-items:center;gap:6px;margin:13px 0 5px;font-size:10.3px;color:var(--accHi);direction:rtl}\n.ltag .lbar{flex:1;height:1px;background:var(--line)}\n.ltag b{font-weight:700;font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.2px}\n.ltag span.kind{font-size:8.8px;font-weight:800;padding:1.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}\n.ltag.k-ip span.kind{color:#7ee2b8;border-color:rgba(46,217,138,.4)}\n.ltag.k-ex span.kind{color:#fcd34d;border-color:rgba(255,176,32,.4)}\n.lb:hover{border-color:var(--line2)}\n.lb code{flex:1;direction:ltr;text-align:left;font-size:10.5px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}\n.cp{cursor:pointer;font-size:11px;padding:4.5px 11px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:5px}\n.cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}\n.cp .icn{width:12px;height:12px}\n.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:5px}\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:11px;\n padding:10px 19px;font-size:13.5px;font-weight:700;font-family:inherit;color:#fff;\n background:var(--accGrad);box-shadow:0 0 20px color-mix(in srgb,var(--blue) 30%,transparent);transition:filter .2s,transform .15s}\n.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}\n.btn .icn{width:15px;height:15px}\n.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}\n/* دانلود کلاینت‌ها */\n.clrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}\n.cl{display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px;color:var(--txt);transition:all .2s}\n.cl:hover{border-color:var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);transform:translateY(-2px)}\n.cl .ci{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--accLt);background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 30%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);flex-shrink:0}\n.cl .cn{font-size:12.5px;font-weight:800}\n.cl .cp2{font-size:10px;color:var(--mut);margin-top:2px}\n/* هشدار */\n.warnb{display:flex;gap:11px;align-items:flex-start;border:1px solid rgba(255,176,32,.4);background:rgba(255,176,32,.08);border-radius:13px;padding:13px 15px;font-size:12.5px;line-height:1.9;color:#ffd88a;margin-bottom:15px}\n.warnb .icn{width:19px;height:19px;margin-top:3px;flex-shrink:0}\n.warnb a{color:#ffd88a;text-decoration:underline}\n.qbox{background:#fff;border-radius:15px;padding:15px;box-shadow:0 24px 70px rgba(0,0,0,.7)}\n.qbox svg{width:230px;height:230px;display:block}\n.qrline{display:flex;justify-content:center;padding:14px;background:#fff;border-radius:14px;margin-top:13px}\n.qrline svg{width:200px;height:200px}\n.mask{position:fixed;inset:0;background:rgba(2,5,14,.8);backdrop-filter:blur(6px);z-index:50;display:flex;align-items:center;justify-content:center;padding:18px}\n#toast{position:fixed;bottom:24px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;\n padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:99}\n.foot{text-align:center;color:var(--mut2);font-size:11.5px;margin-top:26px;line-height:2.2}\n.foot .flogo{width:20px;height:20px;object-fit:cover;border-radius:50%;vertical-align:-5px;margin-left:5px}\n.foot .flink{display:inline-flex;align-items:center;gap:6px}\n.foot .flink .icn{width:13px;height:13px}\n.hint{background:color-mix(in srgb,var(--blue) 7%,transparent);border:1px solid color-mix(in srgb,var(--blue) 20%,transparent);border-radius:12px;padding:11px 14px;font-size:12px;color:#9db7ea;line-height:1.9;margin-bottom:15px}\n.uhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}\n.uhead .un{font-size:15px;font-weight:900;color:var(--txt)}\n/* تست پینگ + نکات سرعت */\n.tips{display:flex;flex-direction:column;gap:9px;margin-top:6px}\n.tip{display:flex;gap:9px;align-items:flex-start;font-size:12px;color:#9db7ea;line-height:1.85;background:color-mix(in srgb,var(--bg0) 55%,transparent);border:1px solid var(--line);border-radius:11px;padding:9px 12px;transition:border .2s}\n.tip:hover{border-color:var(--line2)}\n.tip .icn{width:15px;height:15px;color:var(--accHi);margin-top:4px;flex-shrink:0}\n.tip b{color:var(--accLt)}\n#ping-val{font-size:16px;font-weight:900}\n.pingrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:11px}\n/* ===== v2.6: متصلین زنده + پروکسی تلگرام + انیمیشن ===== */\n@keyframes fadeUp2{from{opacity:0;transform:translateY(13px)}to{opacity:1;transform:none}}\n@keyframes popIn2{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}\n@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}\n@keyframes rippleX{to{transform:scale(3);opacity:0}}\n@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}\n#users .card{animation:fadeUp2 .55s cubic-bezier(.22,.9,.36,1) both}\n#users .card:nth-child(2){animation-delay:.08s}#users .card:nth-child(3){animation-delay:.16s}#users .card:nth-child(4){animation-delay:.24s}\n.cp{position:relative;overflow:hidden}\n.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s}\n.btn:active{transform:translateY(0) scale(.94)}\n.btn::before{content:\'\';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}\n.btn:hover::before{animation:shineMove .9s ease}\n.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.4);pointer-events:none;animation:rippleX .65s ease-out forwards}\n.conns{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}\n.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}\n.conns i{width:7px;height:7px;border-radius:99px;background:currentColor}\n.conns.on i{animation:livePulse 1.7s infinite}\n.tgcard2{border:1px solid color-mix(in srgb,#229ED9 34%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:17px;padding:17px;margin-bottom:16px;animation:fadeUp2 .5s both}\n.tgcard2 h2{display:flex;align-items:center;gap:9px;font-size:14.5px;margin-bottom:10px}\n.tgres{border:1px dashed var(--line2);border-radius:14px;padding:13px;margin-top:12px;animation:popIn2 .4s cubic-bezier(.34,1.56,.64,1) both}\n.tg-host{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:10px}\n.tg-host b{font-family:ui-monospace,monospace;font-size:12.5px;color:var(--accLt);direction:ltr}\n.tg-ms{font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;border:1px solid}\n.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}\n.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}\n.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}\n.linkbox{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-top:8px;background:color-mix(in srgb,var(--bg0) 55%,transparent);flex-wrap:wrap}\n.linkbox code{font-size:10.5px;color:var(--accLt);word-break:break-all;flex:1;min-width:140px}\n@media (max-width:560px){.ucard-top{flex-direction:column}.ustats{width:100%}}\n</style>\n</head>\n<body>\n<div class="orb a"></div><div class="orb b"></div>\n<div class="stars" id="stars"></div>\n<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>\n<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>\n<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>\n<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>\n<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>\n<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>\n<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>\n<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>\n<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>\n<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>\n<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>\n<symbol id="i-dl" viewBox="0 0 24 24"><path d="M12 3.5v12M6.5 10 12 15.5 17.5 10"/><path d="M4 19.5h16"/></symbol>\n<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>\n<symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/></symbol>\n<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>\n<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>\n<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>\n<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>\n<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>\n<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>\n<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>\n</defs></svg>\n<div class="wrap">\n  <div class="head" id="head3d">\n    <div class="hwrap" id="hwrap"><div class="halo"><img src="',
      )
      .concat(G, '" alt="God"></div></div>\n    <div class="brand">GOD</div>\n    <div class="subt">صفحه اشتراک کانفیگ — نسخه ')
      .concat(
        N,
        ("</div>\n    <div id=\"chips\"></div>\n  </div>\n\n  <div id=\"warnbox\"></div>\n\n  <div class=\"hint\">برای اتصال: لینک اشتراک پایین را در نرم‌افزار ("+atob('VjJyYXk=')+"NG، "+atob('SGlkZGlmeQ==')+"، "+atob('TmVrb0JveA==')+"، "+atob('U3RyZWlzYW5k')+" و…) وارد کنید یا لینک هر کانفیگ را جداگانه کپی و با QR اسکن کنید. اولین بار «به‌روزرسانی اشتراک» را در نرم‌افزار بزنید. اتصال از دامنه رسمی Cloudflare انجام می‌شود.</div>\n\n  <div class=\"card\" id=\"subcard\">\n    <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-link\"/></svg></span>لینک اشتراک <span class=\"ln\"></span></h2>\n    <div class=\"lb\"><code id=\"suburl\" dir=\"ltr\"></code><span class=\"cp\" id=\"cp-sub\"><svg class=\"icn\"><use href=\"#i-copy\"/></svg>کپی</span></div>\n    <div class=\"acts\">\n      <button class=\"btn\" id=\"copy-all\"><svg class=\"icn\"><use href=\"#i-copy\"/></svg>کپی همه کانفیگ‌ها</button>\n      <a class=\"btn ghost\" id=\"dl-base64\" download=\"god-sub.txt\"><svg class=\"icn\"><use href=\"#i-down\"/></svg>دانلود فایل اشتراک</a>\n      <button class=\"btn ghost\" id=\"qr-sub\"><svg class=\"icn\"><use href=\"#i-qr\"/></svg>QR اشتراک</button>\n      <button class=\"btn ghost\" id=\"btn-reload\"><svg class=\"icn\"><use href=\"#i-refresh\"/></svg>بازآوری</button>\n    </div>\n    <div class=\"qrline hide\" id=\"subqr\"></div>\n  </div>\n\n  <div class=\"card\">\n    <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-info\"/></svg></span>مشخصات فنی اشتراک <span class=\"ln\"></span></h2>\n    <div class=\"ctrow\" style=\"margin-bottom:9px\">\n      <div class=\"ct\"><div class=\"c1\">پروتکل</div><div class=\"c2\">"+atob('VkxFU1M=')+"</div></div>\n      <div class=\"ct\"><div class=\"c1\">انتقال</div><div class=\"c2\">WebSocket</div></div>\n      <div class=\"ct\"><div class=\"c1\">امنیت</div><div class=\"c2\">TLS</div></div>\n      <div class=\"ct\"><div class=\"c1\">پورت‌های TLS</div><div class=\"c2\" id=\"nt-tls\">…</div></div>\n      <div class=\"ct\"><div class=\"c1\">پورت‌های ساده</div><div class=\"c2\" id=\"nt-plain\">…</div></div>\n      <div class=\"ct\"><div class=\"c1\">مسیر</div><div class=\"c2\" style=\"font-size:10px\">/?ed=2048</div></div>\n      <div class=\"ct\"><div class=\"c1\">Early Data</div><div class=\"c2\">فعال</div></div>\n      <div class=\"ct\"><div class=\"c1\">دامنه</div><div class=\"c2\" style=\"font-size:9.5px\" id=\"nt-host\">…</div></div>\n    </div>\n    <div class=\"hint\" style=\"margin-bottom:0\" id=\"nt-upd\">…</div>\n  </div>\n\n  <div class=\"card\">\n    <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span>دانلود نرم‌افزارهای اتصال <span class=\"ln\"></span></h2>\n    <div class=\"clrow\">\n      <a class=\"cl\" href=\"https://play.google.com/store/apps/details?id=com."+atob('djJyYXk=')+".ang\" target=\"_blank\" rel=\"noopener\"><span class=\"ci\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span><span><span class=\"cn\">"+atob('djJyYXk=')+"NG</span><span class=\"cp2\" style=\"display:block\">اندروید</span></span></a>\n      <a class=\"cl\" href=\"https://github.com/"+atob('aGlkZGlmeQ==')+"/"+atob('aGlkZGlmeQ==')+"-app/releases/latest\" target=\"_blank\" rel=\"noopener\"><span class=\"ci\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span><span><span class=\"cn\">"+atob('SGlkZGlmeQ==')+"</span><span class=\"cp2\" style=\"display:block\">اندروید / iOS / PC</span></span></a>\n      <a class=\"cl\" href=\"https://github.com/MatsuriDayo/"+atob('TmVrb0JveA==')+"ForAndroid/releases/latest\" target=\"_blank\" rel=\"noopener\"><span class=\"ci\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span><span><span class=\"cn\">"+atob('TmVrb0JveA==')+"</span><span class=\"cp2\" style=\"display:block\">اندروید</span></span></a>\n      <a class=\"cl\" href=\"https://apps.apple.com/us/app/"+atob('c3RyZWlzYW5k')+"/id6450534064\" target=\"_blank\" rel=\"noopener\"><span class=\"ci\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span><span><span class=\"cn\">"+atob('U3RyZWlzYW5k')+"</span><span class=\"cp2\" style=\"display:block\">آیفون</span></span></a>\n      <a class=\"cl\" href=\"https://apps.apple.com/us/app/"+atob('djJib3g=')+"/id6446822711\" target=\"_blank\" rel=\"noopener\"><span class=\"ci\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span><span><span class=\"cn\">"+atob('VjJCb3g=')+"</span><span class=\"cp2\" style=\"display:block\">آیفون</span></span></a>\n      <a class=\"cl\" href=\"https://github.com/2dust/"+atob('djJyYXk=')+"N/releases/latest\" target=\"_blank\" rel=\"noopener\"><span class=\"ci\"><svg class=\"icn\"><use href=\"#i-dl\"/></svg></span><span><span class=\"cn\">"+atob('djJyYXk=')+"N</span><span class=\"cp2\" style=\"display:block\">ویندوز</span></span></a>\n    </div>\n  </div>\n\n  <div class=\"card\">\n    <h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-gauge\"/></svg></span>تست پینگ و بهینه‌سازی سرعت <span class=\"ln\"></span></h2>\n    <div class=\"pingrow\">\n      <div class=\"st\" style=\"min-width:190px;flex:1\">\n        <div class=\"l\"><svg class=\"icn\"><use href=\"#i-zap\"/></svg>تأخیر پاسخ سرور (زنده)</div>\n        <div class=\"v\" id=\"ping-val\" style=\"font-size:16px\">…</div>\n        <div class=\"pb\" style=\"margin-top:8px\"><i id=\"ping-bar\" style=\"width:4%\"></i></div>\n      </div>\n      <button class=\"btn ghost\" id=\"btn-ping\" style=\"flex-shrink:0\"><svg class=\"icn\"><use href=\"#i-refresh\"/></svg>تست مجدد پینگ</button>\n    </div>\n    <div class=\"tips\">\n      <div class=\"tip\"><svg class=\"icn\"><use href=\"#i-bulb\"/></svg><span>پورت‌های <b>۴۴۳</b> و <b>۲۰۵۳</b> (TLS) معمولاً بهترین پایداری و سرعت را دارند؛ اگر یک پورت کند بود، کانفیگ پورت دیگری را امتحان کنید.</span></div>\n      <div class=\"tip\"><svg class=\"icn\"><use href=\"#i-bulb\"/></svg><span>در نرم‌افزار اتصال، گزینه <b>Mux</b> را خاموش نگه دارید — این سرور از Mux پشتیبانی نمی‌کند و روشن‌بودنش سرعت را کم می‌کند.</span></div>\n      <div class=\"tip\"><svg class=\"icn\"><use href=\"#i-bulb\"/></svg><span>در ساعت‌های شلوغ شبکه (۲۱ تا ۲۴)، اگر سرعت کم شد، یک بار اشتراک را <b>به‌روزرسانی</b> کنید یا کانفیگ بدون TLS (پورت ۸۰) را تست کنید.</span></div>\n      <div class=\"tip\"><svg class=\"icn\"><use href=\"#i-bulb\"/></svg><span>اگر هیچ‌کدام جواب نداد، از <b>پشتیبانی تلگرام</b> بخواهید اپراتور سیم‌کارت شما را روی کانفیگ ثبت کند.</span></div>\n    </div>\n  </div>\n\n  <div class=\"tgcard2\" id=\"tgpx-card\">\n    <h2><svg class=\"icn\" style=\"width:18px;height:18px;color:#4cb8f0\"><use href=\"#i-send\"/></svg>پروکسی تلگرام (MTProto)</h2>\n    <div style=\"font-size:12px;color:var(--mut);line-height:1.9;margin-bottom:12px\">هر بار دکمه را بزنید یک <b style=\"color:var(--accLt)\">پروکسی متفاوت</b> با پینگ تست‌شده به شما داده می‌شود — لینک را باز کنید تا تلگرام خودکار وصل شود. برای دریافت کانفیگ‌های جدید هم همین صفحه را دوباره باز کنید.</div>\n    <button class=\"btn\" id=\"btn-subtg\" style=\"width:100%;padding:13px;font-size:14.5px\"><svg class=\"icn\"><use href=\"#i-send\"/></svg>🔄 ساخت پروکسی جدید تلگرام</button>\n    <div class=\"tgres\" id=\"subtg-result\" style=\"display:none\"></div>\n    <div style=\"display:flex;align-items:center;gap:10px;margin-top:13px;flex-wrap:wrap\">\n      <img class=\"flogo\" src=\""),
      )
      .concat(
        G,
        '" alt="" style="width:38px;height:38px;border-radius:50%;box-shadow:0 0 14px rgba(34,158,217,.5)">\n      <div style="font-size:11.5px;color:var(--mut);line-height:1.8">📢 <b style="color:var(--accLt)">کانال اسپانسر:</b> <a href="',
      )
      .concat(z, '" target="_blank" dir="ltr" style="color:#4cb8f0">')
      .concat(z, '</a></div>\n    </div>\n  </div>\n\n  <div id="users"></div>\n\n  <div class="foot">\n    <div><img class="flogo" src="')
      .concat(
        G,
        '" alt=""><a id="tg-link" class="flink" href="#" target="_blank"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام God</a></div>\n    <div>God Panel v',
      )
      .concat(
        N,
        (" — ساخته‌شده روی Cloudflare Workers</div>\n  </div>\n</div>\n\n<div class=\"mask hide\" id=\"mask\"><div class=\"qbox\" id=\"qbox\"></div></div>\n<div id=\"toast\" class=\"hide\"></div>\n\n<script>//---------------------------------------------------------------------\n//\n// QR Code Generator for JavaScript\n//\n// Copyright (c) 2009 Kazuhiko Arase\n//\n// URL: http://www.d-project.com/\n//\n// Licensed under the MIT license:\n//  http://www.opensource.org/licenses/mit-license.php\n//\n// The word 'QR Code' is registered trademark of\n// DENSO WAVE INCORPORATED\n//  http://www.denso-wave.com/qrcode/faqpatent-e.html\n//\n//---------------------------------------------------------------------\n\nvar qrcode = function() {\n\n  //---------------------------------------------------------------------\n  // qrcode\n  //---------------------------------------------------------------------\n\n  /**\n   * qrcode\n   * @param typeNumber 1 to 40\n   * @param errorCorrectionLevel 'L','M','Q','H'\n   */\n  var qrcode = function(typeNumber, errorCorrectionLevel) {\n\n    var PAD0 = 0xEC;\n    var PAD1 = 0x11;\n\n    var _typeNumber = typeNumber;\n    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];\n    var _modules = null;\n    var _moduleCount = 0;\n    var _dataCache = null;\n    var _dataList = [];\n\n    var _this = {};\n\n    var makeImpl = function(test, maskPattern) {\n\n      _moduleCount = _typeNumber * 4 + 17;\n      _modules = function(moduleCount) {\n        var modules = new Array(moduleCount);\n        for (var row = 0; row < moduleCount; row += 1) {\n          modules[row] = new Array(moduleCount);\n          for (var col = 0; col < moduleCount; col += 1) {\n            modules[row][col] = null;\n          }\n        }\n        return modules;\n      }(_moduleCount);\n\n      setupPositionProbePattern(0, 0);\n      setupPositionProbePattern(_moduleCount - 7, 0);\n      setupPositionProbePattern(0, _moduleCount - 7);\n      setupPositionAdjustPattern();\n      setupTimingPattern();\n      setupTypeInfo(test, maskPattern);\n\n      if (_typeNumber >= 7) {\n        setupTypeNumber(test);\n      }\n\n      if (_dataCache == null) {\n        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);\n      }\n\n      mapData(_dataCache, maskPattern);\n    };\n\n    var setupPositionProbePattern = function(row, col) {\n\n      for (var r = -1; r <= 7; r += 1) {\n\n        if (row + r <= -1 || _moduleCount <= row + r) continue;\n\n        for (var c = -1; c <= 7; c += 1) {\n\n          if (col + c <= -1 || _moduleCount <= col + c) continue;\n\n          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )\n              || (0 <= c && c <= 6 && (r == 0 || r == 6) )\n              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {\n            _modules[row + r][col + c] = true;\n          } else {\n            _modules[row + r][col + c] = false;\n          }\n        }\n      }\n    };\n\n    var getBestMaskPattern = function() {\n\n      var minLostPoint = 0;\n      var pattern = 0;\n\n      for (var i = 0; i < 8; i += 1) {\n\n        makeImpl(true, i);\n\n        var lostPoint = QRUtil.getLostPoint(_this);\n\n        if (i == 0 || minLostPoint > lostPoint) {\n          minLostPoint = lostPoint;\n          pattern = i;\n        }\n      }\n\n      return pattern;\n    };\n\n    var setupTimingPattern = function() {\n\n      for (var r = 8; r < _moduleCount - 8; r += 1) {\n        if (_modules[r][6] != null) {\n          continue;\n        }\n        _modules[r][6] = (r % 2 == 0);\n      }\n\n      for (var c = 8; c < _moduleCount - 8; c += 1) {\n        if (_modules[6][c] != null) {\n          continue;\n        }\n        _modules[6][c] = (c % 2 == 0);\n      }\n    };\n\n    var setupPositionAdjustPattern = function() {\n\n      var pos = QRUtil.getPatternPosition(_typeNumber);\n\n      for (var i = 0; i < pos.length; i += 1) {\n\n        for (var j = 0; j < pos.length; j += 1) {\n\n          var row = pos[i];\n          var col = pos[j];\n\n          if (_modules[row][col] != null) {\n            continue;\n          }\n\n          for (var r = -2; r <= 2; r += 1) {\n\n            for (var c = -2; c <= 2; c += 1) {\n\n              if (r == -2 || r == 2 || c == -2 || c == 2\n                  || (r == 0 && c == 0) ) {\n                _modules[row + r][col + c] = true;\n              } else {\n                _modules[row + r][col + c] = false;\n              }\n            }\n          }\n        }\n      }\n    };\n\n    var setupTypeNumber = function(test) {\n\n      var bits = QRUtil.getBCHTypeNumber(_typeNumber);\n\n      for (var i = 0; i < 18; i += 1) {\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;\n      }\n\n      for (var i = 0; i < 18; i += 1) {\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;\n      }\n    };\n\n    var setupTypeInfo = function(test, maskPattern) {\n\n      var data = (_errorCorrectionLevel << 3) | maskPattern;\n      var bits = QRUtil.getBCHTypeInfo(data);\n\n      // vertical\n      for (var i = 0; i < 15; i += 1) {\n\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n\n        if (i < 6) {\n          _modules[i][8] = mod;\n        } else if (i < 8) {\n          _modules[i + 1][8] = mod;\n        } else {\n          _modules[_moduleCount - 15 + i][8] = mod;\n        }\n      }\n\n      // horizontal\n      for (var i = 0; i < 15; i += 1) {\n\n        var mod = (!test && ( (bits >> i) & 1) == 1);\n\n        if (i < 8) {\n          _modules[8][_moduleCount - i - 1] = mod;\n        } else if (i < 9) {\n          _modules[8][15 - i - 1 + 1] = mod;\n        } else {\n          _modules[8][15 - i - 1] = mod;\n        }\n      }\n\n      // fixed module\n      _modules[_moduleCount - 8][8] = (!test);\n    };\n\n    var mapData = function(data, maskPattern) {\n\n      var inc = -1;\n      var row = _moduleCount - 1;\n      var bitIndex = 7;\n      var byteIndex = 0;\n      var maskFunc = QRUtil.getMaskFunction(maskPattern);\n\n      for (var col = _moduleCount - 1; col > 0; col -= 2) {\n\n        if (col == 6) col -= 1;\n\n        while (true) {\n\n          for (var c = 0; c < 2; c += 1) {\n\n            if (_modules[row][col - c] == null) {\n\n              var dark = false;\n\n              if (byteIndex < data.length) {\n                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);\n              }\n\n              var mask = maskFunc(row, col - c);\n\n              if (mask) {\n                dark = !dark;\n              }\n\n              _modules[row][col - c] = dark;\n              bitIndex -= 1;\n\n              if (bitIndex == -1) {\n                byteIndex += 1;\n                bitIndex = 7;\n              }\n            }\n          }\n\n          row += inc;\n\n          if (row < 0 || _moduleCount <= row) {\n            row -= inc;\n            inc = -inc;\n            break;\n          }\n        }\n      }\n    };\n\n    var createBytes = function(buffer, rsBlocks) {\n\n      var offset = 0;\n\n      var maxDcCount = 0;\n      var maxEcCount = 0;\n\n      var dcdata = new Array(rsBlocks.length);\n      var ecdata = new Array(rsBlocks.length);\n\n      for (var r = 0; r < rsBlocks.length; r += 1) {\n\n        var dcCount = rsBlocks[r].dataCount;\n        var ecCount = rsBlocks[r].totalCount - dcCount;\n\n        maxDcCount = Math.max(maxDcCount, dcCount);\n        maxEcCount = Math.max(maxEcCount, ecCount);\n\n        dcdata[r] = new Array(dcCount);\n\n        for (var i = 0; i < dcdata[r].length; i += 1) {\n          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];\n        }\n        offset += dcCount;\n\n        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);\n        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);\n\n        var modPoly = rawPoly.mod(rsPoly);\n        ecdata[r] = new Array(rsPoly.getLength() - 1);\n        for (var i = 0; i < ecdata[r].length; i += 1) {\n          var modIndex = i + modPoly.getLength() - ecdata[r].length;\n          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;\n        }\n      }\n\n      var totalCodeCount = 0;\n      for (var i = 0; i < rsBlocks.length; i += 1) {\n        totalCodeCount += rsBlocks[i].totalCount;\n      }\n\n      var data = new Array(totalCodeCount);\n      var index = 0;\n\n      for (var i = 0; i < maxDcCount; i += 1) {\n        for (var r = 0; r < rsBlocks.length; r += 1) {\n          if (i < dcdata[r].length) {\n            data[index] = dcdata[r][i];\n            index += 1;\n          }\n        }\n      }\n\n      for (var i = 0; i < maxEcCount; i += 1) {\n        for (var r = 0; r < rsBlocks.length; r += 1) {\n          if (i < ecdata[r].length) {\n            data[index] = ecdata[r][i];\n            index += 1;\n          }\n        }\n      }\n\n      return data;\n    };\n\n    var createData = function(typeNumber, errorCorrectionLevel, dataList) {\n\n      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);\n\n      var buffer = qrBitBuffer();\n\n      for (var i = 0; i < dataList.length; i += 1) {\n        var data = dataList[i];\n        buffer.put(data.getMode(), 4);\n        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );\n        data.write(buffer);\n      }\n\n      // calc num max data.\n      var totalDataCount = 0;\n      for (var i = 0; i < rsBlocks.length; i += 1) {\n        totalDataCount += rsBlocks[i].dataCount;\n      }\n\n      if (buffer.getLengthInBits() > totalDataCount * 8) {\n        throw 'code length overflow. ('\n          + buffer.getLengthInBits()\n          + '>'\n          + totalDataCount * 8\n          + ')';\n      }\n\n      // end code\n      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {\n        buffer.put(0, 4);\n      }\n\n      // padding\n      while (buffer.getLengthInBits() % 8 != 0) {\n        buffer.putBit(false);\n      }\n\n      // padding\n      while (true) {\n\n        if (buffer.getLengthInBits() >= totalDataCount * 8) {\n          break;\n        }\n        buffer.put(PAD0, 8);\n\n        if (buffer.getLengthInBits() >= totalDataCount * 8) {\n          break;\n        }\n        buffer.put(PAD1, 8);\n      }\n\n      return createBytes(buffer, rsBlocks);\n    };\n\n    _this.addData = function(data, mode) {\n\n      mode = mode || 'Byte';\n\n      var newData = null;\n\n      switch(mode) {\n      case 'Numeric' :\n        newData = qrNumber(data);\n        break;\n      case 'Alphanumeric' :\n        newData = qrAlphaNum(data);\n        break;\n      case 'Byte' :\n        newData = qr8BitByte(data);\n        break;\n      case 'Kanji' :\n        newData = qrKanji(data);\n        break;\n      default :\n        throw 'mode:' + mode;\n      }\n\n      _dataList.push(newData);\n      _dataCache = null;\n    };\n\n    _this.isDark = function(row, col) {\n      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {\n        throw row + ',' + col;\n      }\n      return _modules[row][col];\n    };\n\n    _this.getModuleCount = function() {\n      return _moduleCount;\n    };\n\n    _this.make = function() {\n      if (_typeNumber < 1) {\n        var typeNumber = 1;\n\n        for (; typeNumber < 40; typeNumber++) {\n          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);\n          var buffer = qrBitBuffer();\n\n          for (var i = 0; i < _dataList.length; i++) {\n            var data = _dataList[i];\n            buffer.put(data.getMode(), 4);\n            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );\n            data.write(buffer);\n          }\n\n          var totalDataCount = 0;\n          for (var i = 0; i < rsBlocks.length; i++) {\n            totalDataCount += rsBlocks[i].dataCount;\n          }\n\n          if (buffer.getLengthInBits() <= totalDataCount * 8) {\n            break;\n          }\n        }\n\n        _typeNumber = typeNumber;\n      }\n\n      makeImpl(false, getBestMaskPattern() );\n    };\n\n    _this.createTableTag = function(cellSize, margin) {\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      var qrHtml = '';\n\n      qrHtml += '<table style=\"';\n      qrHtml += ' border-width: 0px; border-style: none;';\n      qrHtml += ' border-collapse: collapse;';\n      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';\n      qrHtml += '\">';\n      qrHtml += '<tbody>';\n\n      for (var r = 0; r < _this.getModuleCount(); r += 1) {\n\n        qrHtml += '<tr>';\n\n        for (var c = 0; c < _this.getModuleCount(); c += 1) {\n          qrHtml += '<td style=\"';\n          qrHtml += ' border-width: 0px; border-style: none;';\n          qrHtml += ' border-collapse: collapse;';\n          qrHtml += ' padding: 0px; margin: 0px;';\n          qrHtml += ' width: ' + cellSize + 'px;';\n          qrHtml += ' height: ' + cellSize + 'px;';\n          qrHtml += ' background-color: ';\n          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';\n          qrHtml += ';';\n          qrHtml += '\"/>';\n        }\n\n        qrHtml += '</tr>';\n      }\n\n      qrHtml += '</tbody>';\n      qrHtml += '</table>';\n\n      return qrHtml;\n    };\n\n    _this.createSvgTag = function(cellSize, margin, alt, title) {\n\n      var opts = {};\n      if (typeof arguments[0] == 'object') {\n        // Called by options.\n        opts = arguments[0];\n        // overwrite cellSize and margin.\n        cellSize = opts.cellSize;\n        margin = opts.margin;\n        alt = opts.alt;\n        title = opts.title;\n      }\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      // Compose alt property surrogate\n      alt = (typeof alt === 'string') ? {text: alt} : alt || {};\n      alt.text = alt.text || null;\n      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;\n\n      // Compose title property surrogate\n      title = (typeof title === 'string') ? {text: title} : title || {};\n      title.text = title.text || null;\n      title.id = (title.text) ? title.id || 'qrcode-title' : null;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var c, mc, r, mr, qrSvg='', rect;\n\n      rect = 'l' + cellSize + ',0 0,' + cellSize +\n        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';\n\n      qrSvg += '<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"';\n      qrSvg += !opts.scalable ? ' width=\"' + size + 'px\" height=\"' + size + 'px\"' : '';\n      qrSvg += ' viewBox=\"0 0 ' + size + ' ' + size + '\" ';\n      qrSvg += ' preserveAspectRatio=\"xMinYMin meet\"';\n      qrSvg += (title.text || alt.text) ? ' role=\"img\" aria-labelledby=\"' +\n          escapeXml([title.id, alt.id].join(' ').trim() ) + '\"' : '';\n      qrSvg += '>';\n      qrSvg += (title.text) ? '<title id=\"' + escapeXml(title.id) + '\">' +\n          escapeXml(title.text) + '</title>' : '';\n      qrSvg += (alt.text) ? '<description id=\"' + escapeXml(alt.id) + '\">' +\n          escapeXml(alt.text) + '</description>' : '';\n      qrSvg += '<rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/>';\n      qrSvg += '<path d=\"';\n\n      for (r = 0; r < _this.getModuleCount(); r += 1) {\n        mr = r * cellSize + margin;\n        for (c = 0; c < _this.getModuleCount(); c += 1) {\n          if (_this.isDark(r, c) ) {\n            mc = c*cellSize+margin;\n            qrSvg += 'M' + mc + ',' + mr + rect;\n          }\n        }\n      }\n\n      qrSvg += '\" stroke=\"transparent\" fill=\"black\"/>';\n      qrSvg += '</svg>';\n\n      return qrSvg;\n    };\n\n    _this.createDataURL = function(cellSize, margin) {\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var min = margin;\n      var max = size - margin;\n\n      return createDataURL(size, size, function(x, y) {\n        if (min <= x && x < max && min <= y && y < max) {\n          var c = Math.floor( (x - min) / cellSize);\n          var r = Math.floor( (y - min) / cellSize);\n          return _this.isDark(r, c)? 0 : 1;\n        } else {\n          return 1;\n        }\n      } );\n    };\n\n    _this.createImgTag = function(cellSize, margin, alt) {\n\n      cellSize = cellSize || 2;\n      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n\n      var img = '';\n      img += '<img';\n      img += '\\u0020src=\"';\n      img += _this.createDataURL(cellSize, margin);\n      img += '\"';\n      img += '\\u0020width=\"';\n      img += size;\n      img += '\"';\n      img += '\\u0020height=\"';\n      img += size;\n      img += '\"';\n      if (alt) {\n        img += '\\u0020alt=\"';\n        img += escapeXml(alt);\n        img += '\"';\n      }\n      img += '/>';\n\n      return img;\n    };\n\n    var escapeXml = function(s) {\n      var escaped = '';\n      for (var i = 0; i < s.length; i += 1) {\n        var c = s.charAt(i);\n        switch(c) {\n        case '<': escaped += '&lt;'; break;\n        case '>': escaped += '&gt;'; break;\n        case '&': escaped += '&amp;'; break;\n        case '\"': escaped += '&quot;'; break;\n        default : escaped += c; break;\n        }\n      }\n      return escaped;\n    };\n\n    var _createHalfASCII = function(margin) {\n      var cellSize = 1;\n      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var min = margin;\n      var max = size - margin;\n\n      var y, x, r1, r2, p;\n\n      var blocks = {\n        '██': '█',\n        '█ ': '▀',\n        ' █': '▄',\n        '  ': ' '\n      };\n\n      var blocksLastLineNoMargin = {\n        '██': '▀',\n        '█ ': '▀',\n        ' █': ' ',\n        '  ': ' '\n      };\n\n      var ascii = '';\n      for (y = 0; y < size; y += 2) {\n        r1 = Math.floor((y - min) / cellSize);\n        r2 = Math.floor((y + 1 - min) / cellSize);\n        for (x = 0; x < size; x += 1) {\n          p = '█';\n\n          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {\n            p = ' ';\n          }\n\n          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {\n            p += ' ';\n          }\n          else {\n            p += '█';\n          }\n\n          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.\n          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];\n        }\n\n        ascii += '\\n';\n      }\n\n      if (size % 2 && margin > 0) {\n        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');\n      }\n\n      return ascii.substring(0, ascii.length-1);\n    };\n\n    _this.createASCII = function(cellSize, margin) {\n      cellSize = cellSize || 1;\n\n      if (cellSize < 2) {\n        return _createHalfASCII(margin);\n      }\n\n      cellSize -= 1;\n      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;\n\n      var size = _this.getModuleCount() * cellSize + margin * 2;\n      var min = margin;\n      var max = size - margin;\n\n      var y, x, r, p;\n\n      var white = Array(cellSize+1).join('██');\n      var black = Array(cellSize+1).join('  ');\n\n      var ascii = '';\n      var line = '';\n      for (y = 0; y < size; y += 1) {\n        r = Math.floor( (y - min) / cellSize);\n        line = '';\n        for (x = 0; x < size; x += 1) {\n          p = 1;\n\n          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {\n            p = 0;\n          }\n\n          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.\n          line += p ? white : black;\n        }\n\n        for (r = 0; r < cellSize; r += 1) {\n          ascii += line + '\\n';\n        }\n      }\n\n      return ascii.substring(0, ascii.length-1);\n    };\n\n    _this.renderTo2dContext = function(context, cellSize) {\n      cellSize = cellSize || 2;\n      var length = _this.getModuleCount();\n      for (var row = 0; row < length; row++) {\n        for (var col = 0; col < length; col++) {\n          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';\n          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);\n        }\n      }\n    }\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrcode.stringToBytes\n  //---------------------------------------------------------------------\n\n  qrcode.stringToBytesFuncs = {\n    'default' : function(s) {\n      var bytes = [];\n      for (var i = 0; i < s.length; i += 1) {\n        var c = s.charCodeAt(i);\n        bytes.push(c & 0xff);\n      }\n      return bytes;\n    }\n  };\n\n  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];\n\n  //---------------------------------------------------------------------\n  // qrcode.createStringToBytes\n  //---------------------------------------------------------------------\n\n  /**\n   * @param unicodeData base64 string of byte array.\n   * [16bit Unicode],[16bit Bytes], ...\n   * @param numChars\n   */\n  qrcode.createStringToBytes = function(unicodeData, numChars) {\n\n    // create conversion map.\n\n    var unicodeMap = function() {\n\n      var bin = base64DecodeInputStream(unicodeData);\n      var read = function() {\n        var b = bin.read();\n        if (b == -1) throw 'eof';\n        return b;\n      };\n\n      var count = 0;\n      var unicodeMap = {};\n      while (true) {\n        var b0 = bin.read();\n        if (b0 == -1) break;\n        var b1 = read();\n        var b2 = read();\n        var b3 = read();\n        var k = String.fromCharCode( (b0 << 8) | b1);\n        var v = (b2 << 8) | b3;\n        unicodeMap[k] = v;\n        count += 1;\n      }\n      if (count != numChars) {\n        throw count + ' != ' + numChars;\n      }\n\n      return unicodeMap;\n    }();\n\n    var unknownChar = '?'.charCodeAt(0);\n\n    return function(s) {\n      var bytes = [];\n      for (var i = 0; i < s.length; i += 1) {\n        var c = s.charCodeAt(i);\n        if (c < 128) {\n          bytes.push(c);\n        } else {\n          var b = unicodeMap[s.charAt(i)];\n          if (typeof b == 'number') {\n            if ( (b & 0xff) == b) {\n              // 1byte\n              bytes.push(b);\n            } else {\n              // 2bytes\n              bytes.push(b >>> 8);\n              bytes.push(b & 0xff);\n            }\n          } else {\n            bytes.push(unknownChar);\n          }\n        }\n      }\n      return bytes;\n    };\n  };\n\n  //---------------------------------------------------------------------\n  // QRMode\n  //---------------------------------------------------------------------\n\n  var QRMode = {\n    MODE_NUMBER :    1 << 0,\n    MODE_ALPHA_NUM : 1 << 1,\n    MODE_8BIT_BYTE : 1 << 2,\n    MODE_KANJI :     1 << 3\n  };\n\n  //---------------------------------------------------------------------\n  // QRErrorCorrectionLevel\n  //---------------------------------------------------------------------\n\n  var QRErrorCorrectionLevel = {\n    L : 1,\n    M : 0,\n    Q : 3,\n    H : 2\n  };\n\n  //---------------------------------------------------------------------\n  // QRMaskPattern\n  //---------------------------------------------------------------------\n\n  var QRMaskPattern = {\n    PATTERN000 : 0,\n    PATTERN001 : 1,\n    PATTERN010 : 2,\n    PATTERN011 : 3,\n    PATTERN100 : 4,\n    PATTERN101 : 5,\n    PATTERN110 : 6,\n    PATTERN111 : 7\n  };\n\n  //---------------------------------------------------------------------\n  // QRUtil\n  //---------------------------------------------------------------------\n\n  var QRUtil = function() {\n\n    var PATTERN_POSITION_TABLE = [\n      [],\n      [6, 18],\n      [6, 22],\n      [6, 26],\n      [6, 30],\n      [6, 34],\n      [6, 22, 38],\n      [6, 24, 42],\n      [6, 26, 46],\n      [6, 28, 50],\n      [6, 30, 54],\n      [6, 32, 58],\n      [6, 34, 62],\n      [6, 26, 46, 66],\n      [6, 26, 48, 70],\n      [6, 26, 50, 74],\n      [6, 30, 54, 78],\n      [6, 30, 56, 82],\n      [6, 30, 58, 86],\n      [6, 34, 62, 90],\n      [6, 28, 50, 72, 94],\n      [6, 26, 50, 74, 98],\n      [6, 30, 54, 78, 102],\n      [6, 28, 54, 80, 106],\n      [6, 32, 58, 84, 110],\n      [6, 30, 58, 86, 114],\n      [6, 34, 62, 90, 118],\n      [6, 26, 50, 74, 98, 122],\n      [6, 30, 54, 78, 102, 126],\n      [6, 26, 52, 78, 104, 130],\n      [6, 30, 56, 82, 108, 134],\n      [6, 34, 60, 86, 112, 138],\n      [6, 30, 58, 86, 114, 142],\n      [6, 34, 62, 90, 118, 146],\n      [6, 30, 54, 78, 102, 126, 150],\n      [6, 24, 50, 76, 102, 128, 154],\n      [6, 28, 54, 80, 106, 132, 158],\n      [6, 32, 58, 84, 110, 136, 162],\n      [6, 26, 54, 82, 110, 138, 166],\n      [6, 30, 58, 86, 114, 142, 170]\n    ];\n    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);\n    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);\n    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);\n\n    var _this = {};\n\n    var getBCHDigit = function(data) {\n      var digit = 0;\n      while (data != 0) {\n        digit += 1;\n        data >>>= 1;\n      }\n      return digit;\n    };\n\n    _this.getBCHTypeInfo = function(data) {\n      var d = data << 10;\n      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {\n        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );\n      }\n      return ( (data << 10) | d) ^ G15_MASK;\n    };\n\n    _this.getBCHTypeNumber = function(data) {\n      var d = data << 12;\n      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {\n        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );\n      }\n      return (data << 12) | d;\n    };\n\n    _this.getPatternPosition = function(typeNumber) {\n      return PATTERN_POSITION_TABLE[typeNumber - 1];\n    };\n\n    _this.getMaskFunction = function(maskPattern) {\n\n      switch (maskPattern) {\n\n      case QRMaskPattern.PATTERN000 :\n        return function(i, j) { return (i + j) % 2 == 0; };\n      case QRMaskPattern.PATTERN001 :\n        return function(i, j) { return i % 2 == 0; };\n      case QRMaskPattern.PATTERN010 :\n        return function(i, j) { return j % 3 == 0; };\n      case QRMaskPattern.PATTERN011 :\n        return function(i, j) { return (i + j) % 3 == 0; };\n      case QRMaskPattern.PATTERN100 :\n        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };\n      case QRMaskPattern.PATTERN101 :\n        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };\n      case QRMaskPattern.PATTERN110 :\n        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };\n      case QRMaskPattern.PATTERN111 :\n        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };\n\n      default :\n        throw 'bad maskPattern:' + maskPattern;\n      }\n    };\n\n    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {\n      var a = qrPolynomial([1], 0);\n      for (var i = 0; i < errorCorrectLength; i += 1) {\n        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );\n      }\n      return a;\n    };\n\n    _this.getLengthInBits = function(mode, type) {\n\n      if (1 <= type && type < 10) {\n\n        // 1 - 9\n\n        switch(mode) {\n        case QRMode.MODE_NUMBER    : return 10;\n        case QRMode.MODE_ALPHA_NUM : return 9;\n        case QRMode.MODE_8BIT_BYTE : return 8;\n        case QRMode.MODE_KANJI     : return 8;\n        default :\n          throw 'mode:' + mode;\n        }\n\n      } else if (type < 27) {\n\n        // 10 - 26\n\n        switch(mode) {\n        case QRMode.MODE_NUMBER    : return 12;\n        case QRMode.MODE_ALPHA_NUM : return 11;\n        case QRMode.MODE_8BIT_BYTE : return 16;\n        case QRMode.MODE_KANJI     : return 10;\n        default :\n          throw 'mode:' + mode;\n        }\n\n      } else if (type < 41) {\n\n        // 27 - 40\n\n        switch(mode) {\n        case QRMode.MODE_NUMBER    : return 14;\n        case QRMode.MODE_ALPHA_NUM : return 13;\n        case QRMode.MODE_8BIT_BYTE : return 16;\n        case QRMode.MODE_KANJI     : return 12;\n        default :\n          throw 'mode:' + mode;\n        }\n\n      } else {\n        throw 'type:' + type;\n      }\n    };\n\n    _this.getLostPoint = function(qrcode) {\n\n      var moduleCount = qrcode.getModuleCount();\n\n      var lostPoint = 0;\n\n      // LEVEL1\n\n      for (var row = 0; row < moduleCount; row += 1) {\n        for (var col = 0; col < moduleCount; col += 1) {\n\n          var sameCount = 0;\n          var dark = qrcode.isDark(row, col);\n\n          for (var r = -1; r <= 1; r += 1) {\n\n            if (row + r < 0 || moduleCount <= row + r) {\n              continue;\n            }\n\n            for (var c = -1; c <= 1; c += 1) {\n\n              if (col + c < 0 || moduleCount <= col + c) {\n                continue;\n              }\n\n              if (r == 0 && c == 0) {\n                continue;\n              }\n\n              if (dark == qrcode.isDark(row + r, col + c) ) {\n                sameCount += 1;\n              }\n            }\n          }\n\n          if (sameCount > 5) {\n            lostPoint += (3 + sameCount - 5);\n          }\n        }\n      };\n\n      // LEVEL2\n\n      for (var row = 0; row < moduleCount - 1; row += 1) {\n        for (var col = 0; col < moduleCount - 1; col += 1) {\n          var count = 0;\n          if (qrcode.isDark(row, col) ) count += 1;\n          if (qrcode.isDark(row + 1, col) ) count += 1;\n          if (qrcode.isDark(row, col + 1) ) count += 1;\n          if (qrcode.isDark(row + 1, col + 1) ) count += 1;\n          if (count == 0 || count == 4) {\n            lostPoint += 3;\n          }\n        }\n      }\n\n      // LEVEL3\n\n      for (var row = 0; row < moduleCount; row += 1) {\n        for (var col = 0; col < moduleCount - 6; col += 1) {\n          if (qrcode.isDark(row, col)\n              && !qrcode.isDark(row, col + 1)\n              &&  qrcode.isDark(row, col + 2)\n              &&  qrcode.isDark(row, col + 3)\n              &&  qrcode.isDark(row, col + 4)\n              && !qrcode.isDark(row, col + 5)\n              &&  qrcode.isDark(row, col + 6) ) {\n            lostPoint += 40;\n          }\n        }\n      }\n\n      for (var col = 0; col < moduleCount; col += 1) {\n        for (var row = 0; row < moduleCount - 6; row += 1) {\n          if (qrcode.isDark(row, col)\n              && !qrcode.isDark(row + 1, col)\n              &&  qrcode.isDark(row + 2, col)\n              &&  qrcode.isDark(row + 3, col)\n              &&  qrcode.isDark(row + 4, col)\n              && !qrcode.isDark(row + 5, col)\n              &&  qrcode.isDark(row + 6, col) ) {\n            lostPoint += 40;\n          }\n        }\n      }\n\n      // LEVEL4\n\n      var darkCount = 0;\n\n      for (var col = 0; col < moduleCount; col += 1) {\n        for (var row = 0; row < moduleCount; row += 1) {\n          if (qrcode.isDark(row, col) ) {\n            darkCount += 1;\n          }\n        }\n      }\n\n      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;\n      lostPoint += ratio * 10;\n\n      return lostPoint;\n    };\n\n    return _this;\n  }();\n\n  //---------------------------------------------------------------------\n  // QRMath\n  //---------------------------------------------------------------------\n\n  var QRMath = function() {\n\n    var EXP_TABLE = new Array(256);\n    var LOG_TABLE = new Array(256);\n\n    // initialize tables\n    for (var i = 0; i < 8; i += 1) {\n      EXP_TABLE[i] = 1 << i;\n    }\n    for (var i = 8; i < 256; i += 1) {\n      EXP_TABLE[i] = EXP_TABLE[i - 4]\n        ^ EXP_TABLE[i - 5]\n        ^ EXP_TABLE[i - 6]\n        ^ EXP_TABLE[i - 8];\n    }\n    for (var i = 0; i < 255; i += 1) {\n      LOG_TABLE[EXP_TABLE[i] ] = i;\n    }\n\n    var _this = {};\n\n    _this.glog = function(n) {\n\n      if (n < 1) {\n        throw 'glog(' + n + ')';\n      }\n\n      return LOG_TABLE[n];\n    };\n\n    _this.gexp = function(n) {\n\n      while (n < 0) {\n        n += 255;\n      }\n\n      while (n >= 256) {\n        n -= 255;\n      }\n\n      return EXP_TABLE[n];\n    };\n\n    return _this;\n  }();\n\n  //---------------------------------------------------------------------\n  // qrPolynomial\n  //---------------------------------------------------------------------\n\n  function qrPolynomial(num, shift) {\n\n    if (typeof num.length == 'undefined') {\n      throw num.length + '/' + shift;\n    }\n\n    var _num = function() {\n      var offset = 0;\n      while (offset < num.length && num[offset] == 0) {\n        offset += 1;\n      }\n      var _num = new Array(num.length - offset + shift);\n      for (var i = 0; i < num.length - offset; i += 1) {\n        _num[i] = num[i + offset];\n      }\n      return _num;\n    }();\n\n    var _this = {};\n\n    _this.getAt = function(index) {\n      return _num[index];\n    };\n\n    _this.getLength = function() {\n      return _num.length;\n    };\n\n    _this.multiply = function(e) {\n\n      var num = new Array(_this.getLength() + e.getLength() - 1);\n\n      for (var i = 0; i < _this.getLength(); i += 1) {\n        for (var j = 0; j < e.getLength(); j += 1) {\n          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );\n        }\n      }\n\n      return qrPolynomial(num, 0);\n    };\n\n    _this.mod = function(e) {\n\n      if (_this.getLength() - e.getLength() < 0) {\n        return _this;\n      }\n\n      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );\n\n      var num = new Array(_this.getLength() );\n      for (var i = 0; i < _this.getLength(); i += 1) {\n        num[i] = _this.getAt(i);\n      }\n\n      for (var i = 0; i < e.getLength(); i += 1) {\n        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);\n      }\n\n      // recursive call\n      return qrPolynomial(num, 0).mod(e);\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // QRRSBlock\n  //---------------------------------------------------------------------\n\n  var QRRSBlock = function() {\n\n    var RS_BLOCK_TABLE = [\n\n      // L\n      // M\n      // Q\n      // H\n\n      // 1\n      [1, 26, 19],\n      [1, 26, 16],\n      [1, 26, 13],\n      [1, 26, 9],\n\n      // 2\n      [1, 44, 34],\n      [1, 44, 28],\n      [1, 44, 22],\n      [1, 44, 16],\n\n      // 3\n      [1, 70, 55],\n      [1, 70, 44],\n      [2, 35, 17],\n      [2, 35, 13],\n\n      // 4\n      [1, 100, 80],\n      [2, 50, 32],\n      [2, 50, 24],\n      [4, 25, 9],\n\n      // 5\n      [1, 134, 108],\n      [2, 67, 43],\n      [2, 33, 15, 2, 34, 16],\n      [2, 33, 11, 2, 34, 12],\n\n      // 6\n      [2, 86, 68],\n      [4, 43, 27],\n      [4, 43, 19],\n      [4, 43, 15],\n\n      // 7\n      [2, 98, 78],\n      [4, 49, 31],\n      [2, 32, 14, 4, 33, 15],\n      [4, 39, 13, 1, 40, 14],\n\n      // 8\n      [2, 121, 97],\n      [2, 60, 38, 2, 61, 39],\n      [4, 40, 18, 2, 41, 19],\n      [4, 40, 14, 2, 41, 15],\n\n      // 9\n      [2, 146, 116],\n      [3, 58, 36, 2, 59, 37],\n      [4, 36, 16, 4, 37, 17],\n      [4, 36, 12, 4, 37, 13],\n\n      // 10\n      [2, 86, 68, 2, 87, 69],\n      [4, 69, 43, 1, 70, 44],\n      [6, 43, 19, 2, 44, 20],\n      [6, 43, 15, 2, 44, 16],\n\n      // 11\n      [4, 101, 81],\n      [1, 80, 50, 4, 81, 51],\n      [4, 50, 22, 4, 51, 23],\n      [3, 36, 12, 8, 37, 13],\n\n      // 12\n      [2, 116, 92, 2, 117, 93],\n      [6, 58, 36, 2, 59, 37],\n      [4, 46, 20, 6, 47, 21],\n      [7, 42, 14, 4, 43, 15],\n\n      // 13\n      [4, 133, 107],\n      [8, 59, 37, 1, 60, 38],\n      [8, 44, 20, 4, 45, 21],\n      [12, 33, 11, 4, 34, 12],\n\n      // 14\n      [3, 145, 115, 1, 146, 116],\n      [4, 64, 40, 5, 65, 41],\n      [11, 36, 16, 5, 37, 17],\n      [11, 36, 12, 5, 37, 13],\n\n      // 15\n      [5, 109, 87, 1, 110, 88],\n      [5, 65, 41, 5, 66, 42],\n      [5, 54, 24, 7, 55, 25],\n      [11, 36, 12, 7, 37, 13],\n\n      // 16\n      [5, 122, 98, 1, 123, 99],\n      [7, 73, 45, 3, 74, 46],\n      [15, 43, 19, 2, 44, 20],\n      [3, 45, 15, 13, 46, 16],\n\n      // 17\n      [1, 135, 107, 5, 136, 108],\n      [10, 74, 46, 1, 75, 47],\n      [1, 50, 22, 15, 51, 23],\n      [2, 42, 14, 17, 43, 15],\n\n      // 18\n      [5, 150, 120, 1, 151, 121],\n      [9, 69, 43, 4, 70, 44],\n      [17, 50, 22, 1, 51, 23],\n      [2, 42, 14, 19, 43, 15],\n\n      // 19\n      [3, 141, 113, 4, 142, 114],\n      [3, 70, 44, 11, 71, 45],\n      [17, 47, 21, 4, 48, 22],\n      [9, 39, 13, 16, 40, 14],\n\n      // 20\n      [3, 135, 107, 5, 136, 108],\n      [3, 67, 41, 13, 68, 42],\n      [15, 54, 24, 5, 55, 25],\n      [15, 43, 15, 10, 44, 16],\n\n      // 21\n      [4, 144, 116, 4, 145, 117],\n      [17, 68, 42],\n      [17, 50, 22, 6, 51, 23],\n      [19, 46, 16, 6, 47, 17],\n\n      // 22\n      [2, 139, 111, 7, 140, 112],\n      [17, 74, 46],\n      [7, 54, 24, 16, 55, 25],\n      [34, 37, 13],\n\n      // 23\n      [4, 151, 121, 5, 152, 122],\n      [4, 75, 47, 14, 76, 48],\n      [11, 54, 24, 14, 55, 25],\n      [16, 45, 15, 14, 46, 16],\n\n      // 24\n      [6, 147, 117, 4, 148, 118],\n      [6, 73, 45, 14, 74, 46],\n      [11, 54, 24, 16, 55, 25],\n      [30, 46, 16, 2, 47, 17],\n\n      // 25\n      [8, 132, 106, 4, 133, 107],\n      [8, 75, 47, 13, 76, 48],\n      [7, 54, 24, 22, 55, 25],\n      [22, 45, 15, 13, 46, 16],\n\n      // 26\n      [10, 142, 114, 2, 143, 115],\n      [19, 74, 46, 4, 75, 47],\n      [28, 50, 22, 6, 51, 23],\n      [33, 46, 16, 4, 47, 17],\n\n      // 27\n      [8, 152, 122, 4, 153, 123],\n      [22, 73, 45, 3, 74, 46],\n      [8, 53, 23, 26, 54, 24],\n      [12, 45, 15, 28, 46, 16],\n\n      // 28\n      [3, 147, 117, 10, 148, 118],\n      [3, 73, 45, 23, 74, 46],\n      [4, 54, 24, 31, 55, 25],\n      [11, 45, 15, 31, 46, 16],\n\n      // 29\n      [7, 146, 116, 7, 147, 117],\n      [21, 73, 45, 7, 74, 46],\n      [1, 53, 23, 37, 54, 24],\n      [19, 45, 15, 26, 46, 16],\n\n      // 30\n      [5, 145, 115, 10, 146, 116],\n      [19, 75, 47, 10, 76, 48],\n      [15, 54, 24, 25, 55, 25],\n      [23, 45, 15, 25, 46, 16],\n\n      // 31\n      [13, 145, 115, 3, 146, 116],\n      [2, 74, 46, 29, 75, 47],\n      [42, 54, 24, 1, 55, 25],\n      [23, 45, 15, 28, 46, 16],\n\n      // 32\n      [17, 145, 115],\n      [10, 74, 46, 23, 75, 47],\n      [10, 54, 24, 35, 55, 25],\n      [19, 45, 15, 35, 46, 16],\n\n      // 33\n      [17, 145, 115, 1, 146, 116],\n      [14, 74, 46, 21, 75, 47],\n      [29, 54, 24, 19, 55, 25],\n      [11, 45, 15, 46, 46, 16],\n\n      // 34\n      [13, 145, 115, 6, 146, 116],\n      [14, 74, 46, 23, 75, 47],\n      [44, 54, 24, 7, 55, 25],\n      [59, 46, 16, 1, 47, 17],\n\n      // 35\n      [12, 151, 121, 7, 152, 122],\n      [12, 75, 47, 26, 76, 48],\n      [39, 54, 24, 14, 55, 25],\n      [22, 45, 15, 41, 46, 16],\n\n      // 36\n      [6, 151, 121, 14, 152, 122],\n      [6, 75, 47, 34, 76, 48],\n      [46, 54, 24, 10, 55, 25],\n      [2, 45, 15, 64, 46, 16],\n\n      // 37\n      [17, 152, 122, 4, 153, 123],\n      [29, 74, 46, 14, 75, 47],\n      [49, 54, 24, 10, 55, 25],\n      [24, 45, 15, 46, 46, 16],\n\n      // 38\n      [4, 152, 122, 18, 153, 123],\n      [13, 74, 46, 32, 75, 47],\n      [48, 54, 24, 14, 55, 25],\n      [42, 45, 15, 32, 46, 16],\n\n      // 39\n      [20, 147, 117, 4, 148, 118],\n      [40, 75, 47, 7, 76, 48],\n      [43, 54, 24, 22, 55, 25],\n      [10, 45, 15, 67, 46, 16],\n\n      // 40\n      [19, 148, 118, 6, 149, 119],\n      [18, 75, 47, 31, 76, 48],\n      [34, 54, 24, 34, 55, 25],\n      [20, 45, 15, 61, 46, 16]\n    ];\n\n    var qrRSBlock = function(totalCount, dataCount) {\n      var _this = {};\n      _this.totalCount = totalCount;\n      _this.dataCount = dataCount;\n      return _this;\n    };\n\n    var _this = {};\n\n    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {\n\n      switch(errorCorrectionLevel) {\n      case QRErrorCorrectionLevel.L :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];\n      case QRErrorCorrectionLevel.M :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];\n      case QRErrorCorrectionLevel.Q :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];\n      case QRErrorCorrectionLevel.H :\n        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];\n      default :\n        return undefined;\n      }\n    };\n\n    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {\n\n      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);\n\n      if (typeof rsBlock == 'undefined') {\n        throw 'bad rs block @ typeNumber:' + typeNumber +\n            '/errorCorrectionLevel:' + errorCorrectionLevel;\n      }\n\n      var length = rsBlock.length / 3;\n\n      var list = [];\n\n      for (var i = 0; i < length; i += 1) {\n\n        var count = rsBlock[i * 3 + 0];\n        var totalCount = rsBlock[i * 3 + 1];\n        var dataCount = rsBlock[i * 3 + 2];\n\n        for (var j = 0; j < count; j += 1) {\n          list.push(qrRSBlock(totalCount, dataCount) );\n        }\n      }\n\n      return list;\n    };\n\n    return _this;\n  }();\n\n  //---------------------------------------------------------------------\n  // qrBitBuffer\n  //---------------------------------------------------------------------\n\n  var qrBitBuffer = function() {\n\n    var _buffer = [];\n    var _length = 0;\n\n    var _this = {};\n\n    _this.getBuffer = function() {\n      return _buffer;\n    };\n\n    _this.getAt = function(index) {\n      var bufIndex = Math.floor(index / 8);\n      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;\n    };\n\n    _this.put = function(num, length) {\n      for (var i = 0; i < length; i += 1) {\n        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);\n      }\n    };\n\n    _this.getLengthInBits = function() {\n      return _length;\n    };\n\n    _this.putBit = function(bit) {\n\n      var bufIndex = Math.floor(_length / 8);\n      if (_buffer.length <= bufIndex) {\n        _buffer.push(0);\n      }\n\n      if (bit) {\n        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );\n      }\n\n      _length += 1;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrNumber\n  //---------------------------------------------------------------------\n\n  var qrNumber = function(data) {\n\n    var _mode = QRMode.MODE_NUMBER;\n    var _data = data;\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return _data.length;\n    };\n\n    _this.write = function(buffer) {\n\n      var data = _data;\n\n      var i = 0;\n\n      while (i + 2 < data.length) {\n        buffer.put(strToNum(data.substring(i, i + 3) ), 10);\n        i += 3;\n      }\n\n      if (i < data.length) {\n        if (data.length - i == 1) {\n          buffer.put(strToNum(data.substring(i, i + 1) ), 4);\n        } else if (data.length - i == 2) {\n          buffer.put(strToNum(data.substring(i, i + 2) ), 7);\n        }\n      }\n    };\n\n    var strToNum = function(s) {\n      var num = 0;\n      for (var i = 0; i < s.length; i += 1) {\n        num = num * 10 + chatToNum(s.charAt(i) );\n      }\n      return num;\n    };\n\n    var chatToNum = function(c) {\n      if ('0' <= c && c <= '9') {\n        return c.charCodeAt(0) - '0'.charCodeAt(0);\n      }\n      throw 'illegal char :' + c;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrAlphaNum\n  //---------------------------------------------------------------------\n\n  var qrAlphaNum = function(data) {\n\n    var _mode = QRMode.MODE_ALPHA_NUM;\n    var _data = data;\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return _data.length;\n    };\n\n    _this.write = function(buffer) {\n\n      var s = _data;\n\n      var i = 0;\n\n      while (i + 1 < s.length) {\n        buffer.put(\n          getCode(s.charAt(i) ) * 45 +\n          getCode(s.charAt(i + 1) ), 11);\n        i += 2;\n      }\n\n      if (i < s.length) {\n        buffer.put(getCode(s.charAt(i) ), 6);\n      }\n    };\n\n    var getCode = function(c) {\n\n      if ('0' <= c && c <= '9') {\n        return c.charCodeAt(0) - '0'.charCodeAt(0);\n      } else if ('A' <= c && c <= 'Z') {\n        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;\n      } else {\n        switch (c) {\n        case ' ' : return 36;\n        case '$' : return 37;\n        case '%' : return 38;\n        case '*' : return 39;\n        case '+' : return 40;\n        case '-' : return 41;\n        case '.' : return 42;\n        case '/' : return 43;\n        case ':' : return 44;\n        default :\n          throw 'illegal char :' + c;\n        }\n      }\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qr8BitByte\n  //---------------------------------------------------------------------\n\n  var qr8BitByte = function(data) {\n\n    var _mode = QRMode.MODE_8BIT_BYTE;\n    var _data = data;\n    var _bytes = qrcode.stringToBytes(data);\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return _bytes.length;\n    };\n\n    _this.write = function(buffer) {\n      for (var i = 0; i < _bytes.length; i += 1) {\n        buffer.put(_bytes[i], 8);\n      }\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // qrKanji\n  //---------------------------------------------------------------------\n\n  var qrKanji = function(data) {\n\n    var _mode = QRMode.MODE_KANJI;\n    var _data = data;\n\n    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];\n    if (!stringToBytes) {\n      throw 'sjis not supported.';\n    }\n    !function(c, code) {\n      // self test for sjis support.\n      var test = stringToBytes(c);\n      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {\n        throw 'sjis not supported.';\n      }\n    }('\\u53cb', 0x9746);\n\n    var _bytes = stringToBytes(data);\n\n    var _this = {};\n\n    _this.getMode = function() {\n      return _mode;\n    };\n\n    _this.getLength = function(buffer) {\n      return ~~(_bytes.length / 2);\n    };\n\n    _this.write = function(buffer) {\n\n      var data = _bytes;\n\n      var i = 0;\n\n      while (i + 1 < data.length) {\n\n        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);\n\n        if (0x8140 <= c && c <= 0x9FFC) {\n          c -= 0x8140;\n        } else if (0xE040 <= c && c <= 0xEBBF) {\n          c -= 0xC140;\n        } else {\n          throw 'illegal char at ' + (i + 1) + '/' + c;\n        }\n\n        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);\n\n        buffer.put(c, 13);\n\n        i += 2;\n      }\n\n      if (i < data.length) {\n        throw 'illegal char at ' + (i + 1);\n      }\n    };\n\n    return _this;\n  };\n\n  //=====================================================================\n  // GIF Support etc.\n  //\n\n  //---------------------------------------------------------------------\n  // byteArrayOutputStream\n  //---------------------------------------------------------------------\n\n  var byteArrayOutputStream = function() {\n\n    var _bytes = [];\n\n    var _this = {};\n\n    _this.writeByte = function(b) {\n      _bytes.push(b & 0xff);\n    };\n\n    _this.writeShort = function(i) {\n      _this.writeByte(i);\n      _this.writeByte(i >>> 8);\n    };\n\n    _this.writeBytes = function(b, off, len) {\n      off = off || 0;\n      len = len || b.length;\n      for (var i = 0; i < len; i += 1) {\n        _this.writeByte(b[i + off]);\n      }\n    };\n\n    _this.writeString = function(s) {\n      for (var i = 0; i < s.length; i += 1) {\n        _this.writeByte(s.charCodeAt(i) );\n      }\n    };\n\n    _this.toByteArray = function() {\n      return _bytes;\n    };\n\n    _this.toString = function() {\n      var s = '';\n      s += '[';\n      for (var i = 0; i < _bytes.length; i += 1) {\n        if (i > 0) {\n          s += ',';\n        }\n        s += _bytes[i];\n      }\n      s += ']';\n      return s;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // base64EncodeOutputStream\n  //---------------------------------------------------------------------\n\n  var base64EncodeOutputStream = function() {\n\n    var _buffer = 0;\n    var _buflen = 0;\n    var _length = 0;\n    var _base64 = '';\n\n    var _this = {};\n\n    var writeEncoded = function(b) {\n      _base64 += String.fromCharCode(encode(b & 0x3f) );\n    };\n\n    var encode = function(n) {\n      if (n < 0) {\n        // error.\n      } else if (n < 26) {\n        return 0x41 + n;\n      } else if (n < 52) {\n        return 0x61 + (n - 26);\n      } else if (n < 62) {\n        return 0x30 + (n - 52);\n      } else if (n == 62) {\n        return 0x2b;\n      } else if (n == 63) {\n        return 0x2f;\n      }\n      throw 'n:' + n;\n    };\n\n    _this.writeByte = function(n) {\n\n      _buffer = (_buffer << 8) | (n & 0xff);\n      _buflen += 8;\n      _length += 1;\n\n      while (_buflen >= 6) {\n        writeEncoded(_buffer >>> (_buflen - 6) );\n        _buflen -= 6;\n      }\n    };\n\n    _this.flush = function() {\n\n      if (_buflen > 0) {\n        writeEncoded(_buffer << (6 - _buflen) );\n        _buffer = 0;\n        _buflen = 0;\n      }\n\n      if (_length % 3 != 0) {\n        // padding\n        var padlen = 3 - _length % 3;\n        for (var i = 0; i < padlen; i += 1) {\n          _base64 += '=';\n        }\n      }\n    };\n\n    _this.toString = function() {\n      return _base64;\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // base64DecodeInputStream\n  //---------------------------------------------------------------------\n\n  var base64DecodeInputStream = function(str) {\n\n    var _str = str;\n    var _pos = 0;\n    var _buffer = 0;\n    var _buflen = 0;\n\n    var _this = {};\n\n    _this.read = function() {\n\n      while (_buflen < 8) {\n\n        if (_pos >= _str.length) {\n          if (_buflen == 0) {\n            return -1;\n          }\n          throw 'unexpected end of file./' + _buflen;\n        }\n\n        var c = _str.charAt(_pos);\n        _pos += 1;\n\n        if (c == '=') {\n          _buflen = 0;\n          return -1;\n        } else if (c.match(/^\\s$/) ) {\n          // ignore if whitespace.\n          continue;\n        }\n\n        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );\n        _buflen += 6;\n      }\n\n      var n = (_buffer >>> (_buflen - 8) ) & 0xff;\n      _buflen -= 8;\n      return n;\n    };\n\n    var decode = function(c) {\n      if (0x41 <= c && c <= 0x5a) {\n        return c - 0x41;\n      } else if (0x61 <= c && c <= 0x7a) {\n        return c - 0x61 + 26;\n      } else if (0x30 <= c && c <= 0x39) {\n        return c - 0x30 + 52;\n      } else if (c == 0x2b) {\n        return 62;\n      } else if (c == 0x2f) {\n        return 63;\n      } else {\n        throw 'c:' + c;\n      }\n    };\n\n    return _this;\n  };\n\n  //---------------------------------------------------------------------\n  // gifImage (B/W)\n  //---------------------------------------------------------------------\n\n  var gifImage = function(width, height) {\n\n    var _width = width;\n    var _height = height;\n    var _data = new Array(width * height);\n\n    var _this = {};\n\n    _this.setPixel = function(x, y, pixel) {\n      _data[y * _width + x] = pixel;\n    };\n\n    _this.write = function(out) {\n\n      //---------------------------------\n      // GIF Signature\n\n      out.writeString('GIF87a');\n\n      //---------------------------------\n      // Screen Descriptor\n\n      out.writeShort(_width);\n      out.writeShort(_height);\n\n      out.writeByte(0x80); // 2bit\n      out.writeByte(0);\n      out.writeByte(0);\n\n      //---------------------------------\n      // Global Color Map\n\n      // black\n      out.writeByte(0x00);\n      out.writeByte(0x00);\n      out.writeByte(0x00);\n\n      // white\n      out.writeByte(0xff);\n      out.writeByte(0xff);\n      out.writeByte(0xff);\n\n      //---------------------------------\n      // Image Descriptor\n\n      out.writeString(',');\n      out.writeShort(0);\n      out.writeShort(0);\n      out.writeShort(_width);\n      out.writeShort(_height);\n      out.writeByte(0);\n\n      //---------------------------------\n      // Local Color Map\n\n      //---------------------------------\n      // Raster Data\n\n      var lzwMinCodeSize = 2;\n      var raster = getLZWRaster(lzwMinCodeSize);\n\n      out.writeByte(lzwMinCodeSize);\n\n      var offset = 0;\n\n      while (raster.length - offset > 255) {\n        out.writeByte(255);\n        out.writeBytes(raster, offset, 255);\n        offset += 255;\n      }\n\n      out.writeByte(raster.length - offset);\n      out.writeBytes(raster, offset, raster.length - offset);\n      out.writeByte(0x00);\n\n      //---------------------------------\n      // GIF Terminator\n      out.writeString(';');\n    };\n\n    var bitOutputStream = function(out) {\n\n      var _out = out;\n      var _bitLength = 0;\n      var _bitBuffer = 0;\n\n      var _this = {};\n\n      _this.write = function(data, length) {\n\n        if ( (data >>> length) != 0) {\n          throw 'length over';\n        }\n\n        while (_bitLength + length >= 8) {\n          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );\n          length -= (8 - _bitLength);\n          data >>>= (8 - _bitLength);\n          _bitBuffer = 0;\n          _bitLength = 0;\n        }\n\n        _bitBuffer = (data << _bitLength) | _bitBuffer;\n        _bitLength = _bitLength + length;\n      };\n\n      _this.flush = function() {\n        if (_bitLength > 0) {\n          _out.writeByte(_bitBuffer);\n        }\n      };\n\n      return _this;\n    };\n\n    var getLZWRaster = function(lzwMinCodeSize) {\n\n      var clearCode = 1 << lzwMinCodeSize;\n      var endCode = (1 << lzwMinCodeSize) + 1;\n      var bitLength = lzwMinCodeSize + 1;\n\n      // Setup LZWTable\n      var table = lzwTable();\n\n      for (var i = 0; i < clearCode; i += 1) {\n        table.add(String.fromCharCode(i) );\n      }\n      table.add(String.fromCharCode(clearCode) );\n      table.add(String.fromCharCode(endCode) );\n\n      var byteOut = byteArrayOutputStream();\n      var bitOut = bitOutputStream(byteOut);\n\n      // clear code\n      bitOut.write(clearCode, bitLength);\n\n      var dataIndex = 0;\n\n      var s = String.fromCharCode(_data[dataIndex]);\n      dataIndex += 1;\n\n      while (dataIndex < _data.length) {\n\n        var c = String.fromCharCode(_data[dataIndex]);\n        dataIndex += 1;\n\n        if (table.contains(s + c) ) {\n\n          s = s + c;\n\n        } else {\n\n          bitOut.write(table.indexOf(s), bitLength);\n\n          if (table.size() < 0xfff) {\n\n            if (table.size() == (1 << bitLength) ) {\n              bitLength += 1;\n            }\n\n            table.add(s + c);\n          }\n\n          s = c;\n        }\n      }\n\n      bitOut.write(table.indexOf(s), bitLength);\n\n      // end code\n      bitOut.write(endCode, bitLength);\n\n      bitOut.flush();\n\n      return byteOut.toByteArray();\n    };\n\n    var lzwTable = function() {\n\n      var _map = {};\n      var _size = 0;\n\n      var _this = {};\n\n      _this.add = function(key) {\n        if (_this.contains(key) ) {\n          throw 'dup key:' + key;\n        }\n        _map[key] = _size;\n        _size += 1;\n      };\n\n      _this.size = function() {\n        return _size;\n      };\n\n      _this.indexOf = function(key) {\n        return _map[key];\n      };\n\n      _this.contains = function(key) {\n        return typeof _map[key] != 'undefined';\n      };\n\n      return _this;\n    };\n\n    return _this;\n  };\n\n  var createDataURL = function(width, height, getPixel) {\n    var gif = gifImage(width, height);\n    for (var y = 0; y < height; y += 1) {\n      for (var x = 0; x < width; x += 1) {\n        gif.setPixel(x, y, getPixel(x, y) );\n      }\n    }\n\n    var b = byteArrayOutputStream();\n    gif.write(b);\n\n    var base64 = base64EncodeOutputStream();\n    var bytes = b.toByteArray();\n    for (var i = 0; i < bytes.length; i += 1) {\n      base64.writeByte(bytes[i]);\n    }\n    base64.flush();\n\n    return 'data:image/gif;base64,' + base64;\n  };\n\n  //---------------------------------------------------------------------\n  // returns qrcode function.\n\n  return qrcode;\n}();\n\n// multibyte support\n!function() {\n\n  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {\n    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array\n    function toUTF8Array(str) {\n      var utf8 = [];\n      for (var i=0; i < str.length; i++) {\n        var charcode = str.charCodeAt(i);\n        if (charcode < 0x80) utf8.push(charcode);\n        else if (charcode < 0x800) {\n          utf8.push(0xc0 | (charcode >> 6),\n              0x80 | (charcode & 0x3f));\n        }\n        else if (charcode < 0xd800 || charcode >= 0xe000) {\n          utf8.push(0xe0 | (charcode >> 12),\n              0x80 | ((charcode>>6) & 0x3f),\n              0x80 | (charcode & 0x3f));\n        }\n        // surrogate pair\n        else {\n          i++;\n          // UTF-16 encodes 0x10000-0x10FFFF by\n          // subtracting 0x10000 and splitting the\n          // 20 bits of 0x0-0xFFFFF into two halves\n          charcode = 0x10000 + (((charcode & 0x3ff)<<10)\n            | (str.charCodeAt(i) & 0x3ff));\n          utf8.push(0xf0 | (charcode >>18),\n              0x80 | ((charcode>>12) & 0x3f),\n              0x80 | ((charcode>>6) & 0x3f),\n              0x80 | (charcode & 0x3f));\n        }\n      }\n      return utf8;\n    }\n    return toUTF8Array(s);\n  };\n\n}();\n\n(function (factory) {\n  if (typeof define === 'function' && define.amd) {\n      define([], factory);\n  } else if (typeof exports === 'object') {\n      module.exports = factory();\n  }\n}(function () {\n    return qrcode;\n}));\n</script>\n<script>\nvar D = __SUBDATA__;\nif (D && D.theme) { try { document.documentElement.setAttribute('data-theme', D.theme); } catch (e) {} }\nfunction $(i){return document.getElementById(i)}\nfunction esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;')}\nfunction fmtB(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++}return (i===0?n:n.toFixed(2))+' '+u[i]}\nfunction faN(n){try{return (+n||0).toLocaleString('fa-IR')}catch(e){return String(n)}}\nvar tT;\nfunction toast(m){var t=$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(tT);tT=setTimeout(function(){t.classList.add('hide')},2400)}\nfunction copy(txt,msg){\n  var fb=function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta)};\n  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast(msg||'کپی شد')},function(){fb();toast(msg||'کپی شد')});\n  else{fb();toast(msg||'کپی شد')}\n}\nfunction makeQr(uri,el){\n  try{var qr=qrcode(0,'M');qr.addData(uri);qr.make();el.innerHTML=qr.createSvgTag(4,2)}\n  catch(e){el.textContent='QR error'}\n}\nfunction leftOf(ts){if(!ts)return '∞';var ms=ts-Date.now();if(ms<=0)return 'منقضی شده';\n var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60),ss=s%60;var o=[];\n if(d)o.push(faN(d)+' روز');if(h)o.push(faN(h)+' ساعت');if(m&&!d)o.push(faN(m)+' دقیقه');if(!d&&!h&&ss)o.push(faN(ss)+' ثانیه');\n return o.length?o.join(' و '):'کمتر از یک دقیقه'}\n\n/* ستاره‌های پس‌زمینه */\n(function(){var st=$('stars');for(var i=0;i<36;i++){var d=document.createElement('i');d.style.left=(Math.random()*100)+'%';d.style.top=(Math.random()*100)+'%';d.style.animationDelay=(Math.random()*3.4)+'s';d.style.transform='scale('+(0.5+Math.random())+')';st.appendChild(d)}})();\n\nvar multi = D.users.length > 1;\nvar allLinks = [];\nD.users.forEach(function(g){ g.links.forEach(function(l){ allLinks.push(l.uri) }) });\n\nvar subUrl = location.origin + location.pathname + location.search.replace('&web=1','');\n$('suburl').textContent = subUrl;\n$('cp-sub').onclick = function(){ copy(subUrl,'لینک اشتراک کپی شد') };\n$('copy-all').onclick = function(){ copy(allLinks.join('\\n'),'همه کانفیگ‌ها کپی شد ('+allLinks.length+' عدد)') };\n$('dl-base64').href = subUrl + '&raw=0';\n$('qr-sub').onclick = function(){ var q=$('subqr'); q.classList.remove('hide'); makeQr(subUrl,q); };\n$('btn-reload').onclick = function(){ location.reload() };\n$('tg-link').href = D.telegram || '#';\n\n/* مشخصات فنی اشتراک */\n(function(){\n  var tl=$('nt-tls'),pl=$('nt-plain');\n  if(tl)tl.textContent=faN(D.tlsCount||0)+' پورت';\n  if(pl)pl.textContent=faN(D.plainCount||0)+' پورت';\n  var nh=$('nt-host');if(nh)nh.textContent=D.host||'';\n  var up='';\n  try{up=new Date(D.generatedAt).toLocaleString('fa-IR')}catch(e){}\n  var nu=$('nt-upd');\n  if(nu)nu.innerHTML='این صفحه وضعیت لحظه‌ای مصرف و اعتبار شما را نشان می‌دهد و با هر بار باز شدن تازه می‌شود. آخرین به‌روزرسانی: <b>'+up+'</b> — نسخه پنل: <b>'+esc(D.version||'')+'</b>';\n})();\n\n/* تست پینگ زنده به سرور */\nfunction pingTest(){\n  var el=$('ping-val');if(!el)return;\n  el.textContent='در حال تست…';el.style.color='';\n  var t0=performance.now();\n  fetch('/health?_p='+Date.now(),{cache:'no-store'}).then(function(){\n    var ms=Math.max(1,Math.round(performance.now()-t0));\n    el.textContent=faN(ms)+' میلی‌ثانیه';\n    el.style.color=ms<250?'#2fd98a':(ms<700?'#ffb020':'#ff5470');\n    var bar=$('ping-bar');if(bar)bar.style.width=Math.max(4,Math.min(100,Math.round(100-ms/14)))+'%';\n  }).catch(function(){el.textContent='ناموفق';el.style.color='#ff5470'});\n}\n$('btn-ping').onclick=pingTest;pingTest();\n\n/* ساعت زنده + تاریخ شمسی + پارالاکس سه‌بعدی لوگو */\nfunction tickClock(){\n  var s;try{s=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){s=new Date().toTimeString().slice(0,8)}\n  var c=$('live-clock');if(c)c.textContent=s;\n  var ds='';\n  try{ds=new Date().toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}catch(e){}\n  if(ds&&ds!==tickClock.__d){tickClock.__d=ds;document.querySelectorAll('[data-fadate]').forEach(function(el){el.textContent=ds})}\n}\nsetInterval(tickClock,1000);tickClock();\n(function(){\n  var hw=$('hwrap');\n  function onMove(x,y){\n    if(!hw)return;\n    var rx=(y-0.5)*-22,ry=(x-0.5)*22;\n    hw.style.transform='rotateX('+rx.toFixed(1)+'deg) rotateY('+ry.toFixed(1)+'deg)';\n  }\n  window.addEventListener('mousemove',function(e){onMove(e.clientX/window.innerWidth,e.clientY/window.innerHeight)});\n  window.addEventListener('touchmove',function(e){\n    if(!e.touches||!e.touches[0])return;\n    var t=e.touches[0];onMove(t.clientX/window.innerWidth,t.clientY/window.innerHeight);\n  },{passive:true});\n  window.addEventListener('mouseout',function(){if(hw)hw.style.transform='rotateX(0) rotateY(0)'});\n})();\n\n/* چیپ‌های بالای صفحه */\nvar chips = $('chips');\nvar upd = '—';\ntry{upd=new Date(D.generatedAt).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}catch(e){}\nif (multi) chips.innerHTML += '<span class=\"chip\"><svg class=\"icn\"><use href=\"#i-user\"></use></svg>'+faN(D.users.length)+' کاربر</span>';\nchips.innerHTML += '<span class=\"chip\"><svg class=\"icn\"><use href=\"#i-cal\"></use></svg><span data-fadate>—</span></span>'\n + '<span class=\"chip\"><svg class=\"icn\"><use href=\"#i-link\"></use></svg>'+faN(allLinks.length)+' کانفیگ</span>'\n + '<span class=\"chip\"><svg class=\"icn\"><use href=\"#i-globe\"></use></svg><span dir=\"ltr\">'+esc(D.host||'')+'</span></span>'\n + '<span class=\"chip\"><svg class=\"icn\"><use href=\"#i-clock\"></use></svg>ساعت سرور: <span id=\"live-clock\" dir=\"ltr\">--:--:--</span></span>'\n + '<span class=\"chip clk\" id=\"chip-reload\" title=\"بازآوری صفحه\"><svg class=\"icn\"><use href=\"#i-refresh\"></use></svg>به‌روزرسانی: '+upd+'</span>';\n$('chip-reload').onclick=function(){location.reload()};\ntickClock();\n\n/* شمارش معکوس زنده */\nvar CD = [];\nfunction tickCd(){\n  var now = Date.now();\n  CD.forEach(function(o){\n    if(!o.el)return;\n    var ms=(+o.exp||0)-now;\n    if(!o.exp){o.el.textContent='∞';return}\n    if(ms<=0){o.el.textContent='منقضی شده';o.el.style.color='#ffb020';return}\n    o.el.textContent=leftOf(+o.exp);\n  });\n}\nsetInterval(tickCd,1000);\n\nvar OPN = D.operators || {};\nvar FPS = D.fingerprints || {};\nfunction opFa(id){ return (OPN[id]||{}).fa || ''; }\nfunction fpFa(id){ return (FPS[id||'chrome']||{}).fa || (id||'chrome'); }\nfunction statusOf(g){\n  var total=(g.up||0)+(g.down||0);\n  if (g.expiry && Date.now()>=g.expiry) return ['exp','منقضی شده'];\n  if (g.quota>0 && total>=g.quota) return ['exp','اتمام حجم'];\n  return ['on','فعال'];\n}\n\n/* هشدار انقضا / اتمام حجم */\n(function(){\n  var bad=D.users.filter(function(g){return statusOf(g)[0]==='exp'});\n  if(!bad.length)return;\n  var w=$('warnbox');\n  var names=bad.map(function(g){return esc(g.name)}).join('، ');\n  w.innerHTML='<div class=\"warnb\"><svg class=\"icn\"><use href=\"#i-warn\"></use></svg><span><b>هشدار:</b> اشتراک '+names+' منقضی شده یا حجم آن به پایان رسیده است. برای تمدید با <a href=\"'+esc(D.telegram||'#')+'\" target=\"_blank\">پشتیبانی تلگرام</a> در تماس باشید.</span></div>';\n})();\n\n/* کارت هر کاربر */\nvar box = $('users');\nvar CIRC = 2*Math.PI*37;\nD.users.forEach(function(g, gi){\n  var pct = g.quota ? Math.min(100, Math.round((g.up+g.down)*100/g.quota)) : 0;\n  var stt = statusOf(g);\n  var c = document.createElement('div'); c.className = 'card';\n  var h = '<h2><span class=\"hic\"><svg class=\"icn\"><use href=\"#i-user\"></use></svg></span><span class=\"uhead\"><span class=\"uav\">'+esc((g.name[0]||'?').toUpperCase())+'</span><span class=\"un\">'+(multi?esc(g.name):'کانفیگ‌های شما')+'</span></span> <span class=\"ln\"></span><span class=\"conns'+((g.conns||0)>0?' on':'')+'\" id=\"conns-'+gi+'\" title=\"افراد آنلاین (بر اساس IP یکتا)\"><i></i>متصل: '+faN(g.conns||0)+' / '+faN(g.maxConn||10)+'</span><span class=\"stt '+stt[0]+'\">'+stt[1]+'</span><span class=\"badge\">'+faN(g.links.length)+' لینک</span></h2>';\n  if (g.operator && opFa(g.operator)) h += '<div style=\"margin:-4px 0 12px\"><span class=\"chip\" style=\"color:#93c5fd;border-color:rgba(124,58,237,.5)\"><svg class=\"icn\"><use href=\"#i-sim\"></use></svg>مخصوص سیم‌کارت '+esc(opFa(g.operator))+'</span></div>';\n  h += '<div class=\"ucard-top\">';\n  h += '<div class=\"uring\"><svg viewBox=\"0 0 96 96\"><defs><linearGradient id=\"rg2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2563eb\"/><stop offset=\"1\" stop-color=\"#19c8ff\"/></linearGradient></defs><circle class=\"bgc\" cx=\"48\" cy=\"48\" r=\"37\"/><circle class=\"fgc\" id=\"ring-'+gi+'\" cx=\"48\" cy=\"48\" r=\"37\" stroke-dasharray=\"'+CIRC.toFixed(1)+'\" stroke-dashoffset=\"'+CIRC.toFixed(1)+'\"/></svg><div class=\"ulbl\"><div><b id=\"ringp-'+gi+'\">'+(g.quota?faN(pct)+'٪':'∞')+'</b><span>مصرف</span></div></div></div>';\n  h += '<div class=\"ustats\"><div class=\"strow\" style=\"margin-bottom:0\">';\n  h += '<div class=\"st\"><div class=\"l\"><svg class=\"icn\"><use href=\"#i-up\"></use></svg>آپلود</div><div class=\"v\" style=\"color:#7ee2b8\">'+fmtB(g.up)+'</div></div>';\n  h += '<div class=\"st\"><div class=\"l\"><svg class=\"icn\"><use href=\"#i-down\"></use></svg>دانلود</div><div class=\"v\" style=\"color:#7db4ff\">'+fmtB(g.down)+'</div></div>';\n  h += '<div class=\"st\"><div class=\"l\">حجم کل</div><div class=\"v\">'+(g.quota?fmtB(g.quota):'∞ نامحدود')+'</div></div>';\n  h += '<div class=\"st\"><div class=\"l\">حجم باقی‌مانده</div><div class=\"v\">'+(g.quota?fmtB(Math.max(0,g.quota-g.up-g.down)):'∞')+'</div></div>';\n  h += '</div></div></div>';\n  if (g.quota) h += '<div class=\"pb\"><i style=\"width:'+pct+'%\"></i></div><div style=\"font-size:10.5px;color:var(--mut);margin-bottom:11px\">'+faN(pct)+'٪ مصرف شده از '+fmtB(g.quota)+'</div>';\n  h += '<div class=\"strow\"><div class=\"st\" style=\"min-width:180px\"><div class=\"l\"><svg class=\"icn\"><use href=\"#i-clock\"></use></svg>زمان باقی‌مانده (زنده)</div><div class=\"v\" style=\"font-size:13px\" data-cd=\"'+(g.expiry||0)+'\">'+leftOf(g.expiry)+'</div></div>' +\n       (g.speed?'<div class=\"st\"><div class=\"l\"><svg class=\"icn\"><use href=\"#i-zap\"></use></svg>محدودیت سرعت</div><div class=\"v\">'+faN(g.speed)+' Mb/s</div></div>':'') + '</div>';\n  h += '<div class=\"ctrow\">';\n  h += '<div class=\"ct\"><div class=\"c1\">پروتکل</div><div class=\"c2\">"+atob('VkxFU1M=')+"</div></div>';\n  h += '<div class=\"ct\"><div class=\"c1\">امنیت</div><div class=\"c2\">TLS</div></div>';\n  h += '<div class=\"ct\"><div class=\"c1\">شبکه</div><div class=\"c2\">WebSocket</div></div>';\n  h += '<div class=\"ct\"><div class=\"c1\">اثر انگشت TLS</div><div class=\"c2 fa\" style=\"font-size:10px\">'+esc(fpFa(g.fp))+'</div></div>';\n  h += '<div class=\"ct\"><div class=\"c1\">دامنه اتصال</div><div class=\"c2\" style=\"font-size:10.5px\">'+esc(D.host||'')+'</div></div>';\n  h += '<div class=\"ct\"><div class=\"c1\">مسیر</div><div class=\"c2\" style=\"font-size:10.5px\">/?ed=2048</div></div>';\n  h += '</div>';\n  h += '<div id=\"links-'+gi+'\"></div>';\n  c.innerHTML = h;\n  var ring=c.querySelector('#ring-'+gi);\n  if(ring){var off=CIRC-(CIRC*(g.quota?pct:0)/100);if(!g.quota&&pct===0)off=CIRC;ring.setAttribute('stroke-dashoffset',String(off));}\n  CD.push({el:c.querySelector('[data-cd]'),exp:g.expiry||0});\n  var lk = c.querySelector('#links-'+gi);\n  var lastKind = null;\n  g.links.forEach(function(l){\n    /* سرگروه هر کانفیگ: IP = اتصال مستقیم به آی‌پی کلادفلر، EX = خروجی مشخص، بقیه = اصلی */\n    var kind = l.tag.indexOf('-IP-') > 0 ? 'ip' : (l.tag.indexOf('-EX-') > 0 ? 'ex' : 'main');\n    if (kind !== lastKind) {\n      var hd = document.createElement('div');\n      var ktxt = kind === 'ip' ? 'اتصال مستقیم IP — برای وقتی دامنه باز نمی‌شود (سامسونگ/وای‌فای)' : (kind === 'ex' ? 'خروجی‌های ProxyIP — کشور هلند 🇳🇱 (برای مقصدهای پشت کلادفلر)' : 'کانفیگ‌های اصلی');\n      var kcl = kind === 'ip' ? 'k-ip' : (kind === 'ex' ? 'k-ex' : '');\n      hd.className = 'ltag ' + kcl;\n      hd.innerHTML = '<span class=\"kind\">' + (kind === 'ip' ? 'IP' : (kind === 'ex' ? 'EX' : 'اصلی')) + '</span><span>' + ktxt + '</span><span class=\"lbar\"></span>';\n      lk.appendChild(hd);\n      lastKind = kind;\n    }\n    var d = document.createElement('div'); d.className='lb';\n    d.innerHTML = '<code dir=\"ltr\"></code>';\n    d.querySelector('code').textContent = l.uri;\n    var b1=document.createElement('span');b1.className='cp';b1.innerHTML='<svg class=\"icn\"><use href=\"#i-qr\"></use></svg>QR';\n    b1.onclick=function(){\n      var q=$('qbox');q.innerHTML='';\n      makeQr(l.uri,q);\n      $('mask').classList.remove('hide');\n    };\n    var b2=document.createElement('span');b2.className='cp';b2.innerHTML='<svg class=\"icn\"><use href=\"#i-copy\"></use></svg>کپی';\n    b2.onclick=function(){copy(l.uri,'لینک کپی شد')};\n    d.appendChild(b1);d.appendChild(b2);\n    lk.appendChild(d);\n  });\n  box.appendChild(c);\n});\ntickCd();\n\n/* ---------- v2.6: متصلین زنده (تازه‌سازی هر ۳۰ ثانیه) + پروکسی تلگرام ---------- */\n(function(){\n  var tk='';\n  try{ tk=new URLSearchParams(location.search).get('token')||'' }catch(e){}\n  if(!tk) return;\n  function tickLive(){\n    fetch('/sub?token='+encodeURIComponent(tk)+'&live=1',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){\n      if(!j||!j.live)return;\n      D.users.forEach(function(g,gi){\n        var el=document.getElementById('conns-'+gi); if(!el)return;\n        var v=(j.live[g.name]||{}).conns||0;\n        el.className='conns'+(v>0?' on':'');\n        el.innerHTML='<i></i>متصل: '+faN(v)+' / '+faN((j.live[g.name]||{}).maxConn||5);\n      });\n    }).catch(function(){});\n  }\n  setInterval(tickLive,30000); setTimeout(tickLive,4000);\n  /* ریپل دکمه‌ها */\n  document.addEventListener('pointerdown',function(e){\n    var b=e.target&&e.target.closest?e.target.closest('.btn,.cp'):null; if(!b)return;\n    try{\n      var r=b.getBoundingClientRect(); var s=document.createElement('span'); s.className='ripple';\n      var d=Math.max(r.width,r.height); s.style.width=s.style.height=d+'px';\n      s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';\n      b.appendChild(s); setTimeout(function(){s.remove()},700);\n    }catch(err){}\n  },{passive:true});\n  \n\n$('mask').onclick = function(){ this.classList.add('hide') };\n</script>\n</body>\n</html>"),
      ),
  yt = null,
  ge = 0,
  et = null,
  Rt = 0,
  ga = 45e3,
  an = 45e3,
  Ne = [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084],
  Oe = [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081];
function Ht(p372, p373) {
  if (!Array.isArray(p372)) return p373.slice();
  let v372 = [];
  for (let v373 of p372) {
    let v374 = +v373;
    v374 >= 1 && v374 <= 65535 && v372.indexOf(v374) < 0 && v372.push(v374);
  }
  return v372.length ? v372 : p373.slice();
}
function se(p374, p375) {
  let v375 = [];
  return (
    (Array.isArray(p374) ? p374 : []).forEach(function (p376) {
      (p376 = Y(p376)) && v375.indexOf(p376) < 0 && v375.length < (p375 || 30) && v375.push(p376);
    }),
    v375
  );
}
function bt(p377, p378, p379) {
  return Object.assign(
    {
      name: p377,
      uuid: p378 || crypto.randomUUID(),
      subToken: pt(10),
      quota: 0,
      expiry: 0,
      speed: 0,
      ports: [],
      operator: "",
      fp: "chrome",
      maxConn: 10,
      enabled: !0,
      note: "",
      createdAt: Date.now(),
    },
    p379 || {},
  );
}
async function I(p380, p381) {
  let v377 = Date.now();
  if (!p381 && et && v377 - Rt < an) return et;
  let v378,
    v379 = null,
    v380 = !1;
  if (p380.KV) {
    let v381 = await st(p380, kt, 2);
    v381.ok ? (v379 = v381.v) : (v380 = !0);
  }
  return v380 && et ? ((Rt = v377), et) : (v379 && Array.isArray(v379.users) && (v378 = v379), (et = v378), (Rt = v377), v378);
}
async function lt(p382, p383) {
  if (!p382.KV) throw new Error("KV_NOT_BOUND");
  (await ie(p382, kt, JSON.stringify({ users: p383.users, updatedAt: Date.now() }), 4), (et = { users: p383.users }), (Rt = Date.now()));
}
async function ce(p384, p385) {
  let v382 = Date.now();
  if (!p385 && yt && v382 - ge < ga) return yt;
  let v383 = null,
    v384 = !1;
  if (p384.KV) {
    let v388 = await st(p384, mt, 2);
    v388.ok ? (v383 = v388.v) : (v384 = !0);
  }
  let v385 = (p384.PROXYIP || p384.PROXY_IP || "").split(",").map(Y).filter(Boolean);
  if (v383 && !v383.v) {
    let v389 = {
        v: 2,
        panelPass: v383.panelPass || p384.PANEL_PASS || "GOD",
        subToken: v383.subToken || p384.SUB_TOKEN || pt(12),
        proxyips:
          Array.isArray(v383.proxyips) && v383.proxyips.length
            ? v383.proxyips.map(Y).filter(Boolean)
            : v385.length
              ? v385.slice()
              : he.slice(),
        addresses: Array.isArray(v383.addresses) ? v383.addresses.map(Y).filter(Boolean) : [],
        tlsPorts: Ne.slice(),
        plainPorts: Oe.slice(),
        telegram: v383.telegram || z,
        theme: Yt(v383.theme),
        tgBot: "",
        tgBotSecret: "",
        tgBotHookToken: "",
        tgBotUser: null,
        tgBotUrl: "",
        tgBotAdmin: 0,
        updatedAt: Date.now(),
      },
      v390 = await I(p384);
    if (!v390.users.length) {
      let v391 = (Array.isArray(v383.uuids) ? v383.uuids : [])
        .map(function (p386) {
          return String(p386).toLowerCase();
        })
        .filter(ve);
      if (
        (v391.length || v391.push(crypto.randomUUID()),
        (v390.users = v391.map(function (p387, p388) {
          return bt(0 === p388 ? "main" : "user" + (p388 + 1), p387);
        })),
        p384.KV)
      )
        try {
          (E("w"), await p384.KV.put(kt, JSON.stringify({ users: v390.users, updatedAt: Date.now() })));
        } catch (e12) {
          R(e12);
        }
      ((et = v390), (Rt = Date.now()));
    }
    if (p384.KV)
      try {
        (E("w"), await p384.KV.put(mt, JSON.stringify(v389)));
      } catch (e13) {
        R(e13);
      }
    return ((yt = v389), (ge = v382), v389);
  }
  let v386 = v383 && v383.v ? v383 : {},
    v387 = {
      v: 2,
      panelPass: v386.panelPass || p384.PANEL_PASS || "GOD",
      subToken: v386.subToken || p384.SUB_TOKEN || pt(12),
      proxyips:
        Array.isArray(v386.proxyips) && v386.proxyips.length
          ? v386.proxyips.map(Y).filter(Boolean)
          : v385.length
            ? v385.slice()
            : he.slice(),
      addresses: Array.isArray(v386.addresses) ? v386.addresses.map(Y).filter(Boolean) : [],
      tlsPorts: Ht(v386.tlsPorts, Ne),
      plainPorts: Ht(v386.plainPorts, Oe),
      telegram: v386.telegram || z,
      theme: Yt(v386.theme),
      pxSeed2: v386.pxSeed2 || 0,
      tgBot: String(v386.tgBot || ""),
      tgBotSecret: String(v386.tgBotSecret || ""),
      tgBotHookToken: String(v386.tgBotHookToken || ""),
      tgBotUser: v386.tgBotUser || null,
      tgBotUrl: String(v386.tgBotUrl || ""),
      tgBotAdmin: +v386.tgBotAdmin || 0,
      updatedAt: v386.updatedAt || Date.now(),
    };
  if (p384.KV && v383 && v383.v && !v387.pxSeed2) {
    v387.pxSeed2 = 1;
    let v392 = v387.proxyips.length;
    if (((v387.proxyips = se(gr.concat(v387.proxyips), 30)), v387.proxyips.length !== v392))
      try {
        (E("w"), await p384.KV.put(mt, JSON.stringify(Object.assign({}, v387, { updatedAt: Date.now() }))));
      } catch (e14) {
        R(e14);
      }
  }
  if (p384.KV && !v383 && !v384) {
    let v393 = await I(p384);
    if (!v393.users.length) {
      v393.users = [bt("main")];
      try {
        (E("w"), await p384.KV.put(kt, JSON.stringify({ users: v393.users, updatedAt: Date.now() })));
      } catch (e15) {
        R(e15);
      }
      ((et = v393), (Rt = Date.now()));
    }
    try {
      (E("w"), await p384.KV.put(mt, JSON.stringify(v387)));
    } catch (e16) {
      R(e16);
    }
  }
  return ((v387.setupMode = !v387.panelPass), (yt = v387), (ge = v382), v387);
}
async function W(p389, p390) {
  if (!p389.KV) throw new Error("KV_NOT_BOUND");
  let v394 = {
    v: 2,
    panelPass: p390.panelPass,
    subToken: p390.subToken,
    proxyips: p390.proxyips,
    addresses: p390.addresses,
    tlsPorts: p390.tlsPorts,
    plainPorts: p390.plainPorts,
    telegram: p390.telegram,
    theme: p390.theme || "",
    pxSeed2: 1,
    tgBot: p390.tgBot || "",
    tgBotSecret: p390.tgBotSecret || "",
    tgBotHookToken: p390.tgBotHookToken || "",
    tgBotUser: p390.tgBotUser || null,
    tgBotUrl: p390.tgBotUrl || "",
    tgBotAdmin: +p390.tgBotAdmin || 0,
    updatedAt: Date.now(),
  };
  (await ie(p389, mt, JSON.stringify(v394), 4), (v394.setupMode = !1), (yt = v394), (ge = Date.now()));
}
async function Ue(p391, p392) {
  let v395 = await crypto.subtle.importKey("raw", ft.encode(String(p391)), { name: "HMAC", hash: "SHA-256" }, !1, ["sign"]),
    v396 = await crypto.subtle.sign("HMAC", v395, ft.encode(String(p392)));
  return _t(new Uint8Array(v396)).slice(0, 32);
}
async function He(p393) {
  let v397 = Date.now() + 6048e5;
  return "pauth=" + v397 + "." + (await Ue(p393, v397)) + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800";
}
async function Ge(p394, p395) {
  if (!p395.panelPass) return !1;
  let v399 = (function (p396) {
    let v405 = {};
    return (
      (p396 || "").split(";").forEach(function (p397) {
        {
          let v406 = p397.indexOf("=");
          v406 > -1 && (v405[p397.slice(0, v406).trim()] = p397.slice(v406 + 1).trim());
        }
      }),
      v405
    );
  })(p394.headers.get("cookie")).pauth;
  if (!v399) return !1;
  let v400 = v399.indexOf(".");
  if (v400 < 1) return !1;
  let v401 = +v399.slice(0, v400);
  if (!v401 || v401 < Date.now()) return !1;
  let v402 = await Ue(p395.panelPass, v401),
    v403 = v399.slice(v400 + 1);
  if (v402.length !== v403.length) return !1;
  let v404 = 0;
  for (let v407 = 0; v407 < v402.length; v407++) v404 |= v402.charCodeAt(v407) ^ v403.charCodeAt(v407);
  return 0 === v404;
}
var Gt = new Map();
function Qt(p398, p399, p400, p401, p402, p403, p404, p405) {
  const f79 = function (p406, p407) {
      return p406 + p407;
    },
    f80 = function (p408, p409) {
      return p408 + p409;
    },
    f81 = function (p410, p411) {
      return p410 + p411;
    };
  let v408 = new URLSearchParams();
  (v408.set("encryption", "none"),
    v408.set("security", p401 ? "tls" : "none"),
    p401 && (v408.set("sni", p402), v408.set("alpn", "http/1.1")),
    v408.set("fp", dt(p405)),
    v408.set("type", "ws"),
    v408.set("host", p402),
    v408.set("path", "/?ed=2048" + (p404 ? "&" + p404 : "")));
  let v409 =
    p403 || f79(f80("GOD-", p401 ? "TLS" : "P") + "-", p400) + (p399 === p402 ? "" : f80("-", p399.replace(/[^A-Za-z0-9.-]/g, "")));
  return f79(f80(f81(f81((""+atob('dmxlc3M=')+"://"), p398) + "@" + p399, ":"), p400) + "?", v408.toString()) + "#" + encodeURIComponent(v409);
}
var va = {
  "178.62.206.22": "nl22",
  "46.30.41.73": "nl73",
  "185.130.224.105": "nl105",
  "147.45.117.151": "nl151",
  "147.90.11.46": "nl146",
  "66.151.33.31": "nl31",
  "77.238.228.195": "nl195",
};
function ma(p412) {
  let v410 = String(((v411 = p412), v411 || "")).toLowerCase();
  var v411;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(v410)) return va[v410] || "ip-" + v410.split(".").slice(2).join("-");
  let v412 = v410.match(/public-vpn-(\d+)/);
  if (v412) return "vpn" + v412[1];
  let v413 = v410.replace(/[^a-z0-9.]/g, "").split(".");
  return v413.length > 2 && v413[1].length <= 3 ? ((v414 = v413[0]), v414 + "-" + v413[1]).slice(0, 14) : (v413[0] || "px").slice(0, 12);
  var v414;
}
var xa = {
    NL: "هلند",
    IR: "ایران",
    DE: "آلمان",
    FR: "فرانسه",
    GB: "بریتانیا",
    US: "آمریکا",
    CA: "کانادا",
    SG: "سنگاپور",
    JP: "ژاپن",
    HK: "هنگ‌کنگ",
    KR: "کره جنوبی",
    TW: "تایوان",
    TR: "ترکیه",
    AE: "امارات",
    RU: "روسیه",
    RO: "رومانی",
    SE: "سوئد",
    FI: "فنلاند",
    NO: "نروژ",
    DK: "دانمارک",
    AT: "اتریش",
    BE: "بلژیک",
    IT: "ایتالیا",
    ES: "اسپانیا",
    PT: "پرتغال",
    PL: "لهستان",
    CH: "سوئیس",
    CZ: "چک",
    UA: "اوکراین",
    IN: "هند",
    BR: "برزیل",
    AU: "استرالیا",
    BG: "بلغارستان",
    GR: "یونان",
    HU: "مجارستان",
    SA: "عربستان",
    QA: "قطر",
    MY: "مالزی",
    ID: "اندونزی",
    VN: "ویتنام",
    TH: "تایلند",
    KZ: "قزاقستان",
    AM: "ارمنستان",
    GE: "گرجستان",
    AZ: "آذربایجان",
    LT: "لیتوانی",
    LV: "لتونی",
    EE: "استونی",
    AL: "آلبانی",
    RS: "صربستان",
    CY: "قبرس",
    IE: "ایرلند",
    IS: "ایسلند",
    LU: "لوکزامبورگ",
    NZ: "نیوزیلند",
    MX: "مکزیک",
    AR: "آرژانتین",
    ZA: "آفریقای جنوبی",
    EG: "مصر",
  },
  Ve = new Map();
async function Ke(p418) {
  const f82 = function (p419, p420) {
    return p419 + p420;
  };
  let v417 = await (
    await fetch(f82(f82("http://ip-api.com/json/", p418), "?fields=status,countryCode,country"), { signal: AbortSignal.timeout(6e3) })
  ).json();
  const v418 = { cc: "", fa: "", flag: "" };
  if (((v418.ip = p418), !v417 || "success" !== v417.status)) return v418;
  let v419 = String(v417.countryCode || "").toUpperCase();
  return {
    cc: v419,
    fa: xa[v419] || v417.country || "",
    flag:
      ((p413 = v419),
      p413 && 2 === p413.length && /^[A-Za-z]{2}$/.test(p413)
        ? String.fromCodePoint(p413.toUpperCase().charCodeAt(0) + 127397, p413.toUpperCase().charCodeAt(1) + 127397)
        : ""),
    ip: p418,
  };
  var p413;
}
function Fe(p421, p422, p423) {
  const f83 = function (p424, p425) {
      return p424(p425);
    },
    f84 = function (p426, p427) {
      return p426 + p427;
    },
    f85 = function (p428, p429) {
      return p428 + p429;
    },
    f86 = function (p430, p431) {
      return p430 + p431;
    },
    f87 = function (p432, p433) {
      return p432 + p433;
    },
    f88 = function (p434, p435) {
      return p434 + p435;
    },
    f89 = function (p436, p437) {
      return p436 + p437;
    },
    f90 = function (p438, p439) {
      return p438 + p439;
    },
    f91 = function (p440, p441) {
      return p440 + p441;
    },
    f92 = function (p442, p443) {
      return p442 + p443;
    },
    f93 = function (p444, p445) {
      return p444 + p445;
    },
    f94 = function (p446, p447) {
      return p446(p447);
    };
  let v420 = Jt(p421.operator),
    v421 = v420 ? "-" + v420.toUpperCase() : "",
    v422 = [p423];
  for (let v427 of p422.addresses) v427 && v422.indexOf(v427) < 0 && v422.push(v427);
  let v423 = (function (p448, p449) {
      let v428 = [];
      return (
        (p449.tlsPorts || []).forEach(function (p450) {
          const v429 = {};
          ((v429.port = p450), (v429.tls = !0), v428.push(v429));
        }),
        (p449.plainPorts || []).forEach(function (p451) {
          {
            const v430 = { port: p451, tls: !1 };
            v428.push(v430);
          }
        }),
        Array.isArray(p448.ports) && p448.ports.length
          ? v428.filter(function (p452) {
              return p448.ports.indexOf(p452.port) > -1;
            })
          : v428
      );
    })(p421, p422),
    v424 = [],
    v425 = dt(p421.fp);
  for (let v431 of v422)
    for (let v432 of v423) {
      let v433 =
        f85(f86(f86(f84(f87(f88("GOD", v421), "-") + p421.name, "-"), v432.tls ? "TLS" : "P"), "-"), v432.port) +
        (v431 === p423 ? "" : f89("-", v431.replace(/[^A-Za-z0-9.-]/g, "")));
      v424.push(Qt(p421.uuid, v431, v432.port, v432.tls, p423, v433, null, v425));
    }
  let v426 =
    (
      v423.find(function (p453) {
        return p453.tls;
      }) || {}
    ).port || 0;
  if (v426) {
    for (let v435 of be) {
      let v436 = f84(f84(f85(f84("GOD", v421), "-"), p421.name), "-IP-") + v435;
      v424.push(Qt(p421.uuid, v435, v426, !0, p423, v436, null, v425));
    }
    let v434 = (p422.proxyips || []).slice(0, 4);
    for (let v437 of v434) {
      let v438 = f90(f91(f92(f93("GOD", v421), "-"), p421.name), "-EX-") + f94(ma, v437);
      v424.push(Qt(p421.uuid, p423, v426, !0, p423, v438, f90("proxyip=", f83(encodeURIComponent, v437)), v425));
    }
  }
  return v424;
}
var Sa = { "worker.js": "asset:worker.js", "readme.md": "asset:readme.md" },
  Wt = null,
  sn = {
    fetch: async (p959, p960, p961) => {
      let v1081;
      (await void 0,
        (function (p1040) {
          if (p1040.KV) return p1040;
          let v1082 = p1040.REST_KV_TOKEN,
            v1083 = p1040.REST_KV_ACC,
            v1084 = p1040.REST_KV_NS;
          if (v1082 && v1083 && v1084)
            try {
              p1040.KV = (function (p1041, p1042, p1043) {
                const f253 = function (p1044, p1045) {
                    return p1044 + p1045;
                  },
                  f254 = function (p1046, p1047) {
                    return p1046 + p1047;
                  },
                  f255 = function (p1048, p1049) {
                    return p1048 + p1049;
                  };
                let v1085 = "https://api.cloudflare.com/client/v4/accounts/" + p1041 + "/storage/kv/namespaces/" + p1043,
                  v1086 = { authorization: "Bearer " + p1042 };
                function f256(p1050, p1051) {
                  {
                    let v1087 = new Error(f253("kvrest " + p1051, " ") + p1050);
                    throw ((v1087.status = p1050), v1087);
                  }
                }
                return {
                  async get(p1052, p1053) {
                    const v1088 = {};
                    v1088.headers = v1086;
                    let v1089 = await fetch(
                      f254(f255(v1085, "/values/"), ((v1090 = encodeURIComponent), (v1091 = p1052), v1090(v1091))),
                      v1088,
                    );
                    var v1090, v1091;
                    if (404 === v1089.status) return null;
                    v1089.ok || f256(v1089.status, "get");
                    let v1092 = await v1089.text();
                    if ("json" === p1053)
                      try {
                        return JSON.parse(v1092);
                      } catch {
                        return null;
                      }
                    return v1092;
                  },
                  async put(p1054, p1055) {
                    let v1093 = await fetch(f255(v1085 + "/values/", ((v1096 = encodeURIComponent), (v1097 = p1054), v1096(v1097))), {
                      method: "PUT",
                      headers: Object.assign({ "content-type": "text/plain" }, v1086),
                      body: ((v1094 = String), (v1095 = p1055), v1094(v1095)),
                    });
                    var v1094, v1095, v1096, v1097;
                    v1093.ok || f256(v1093.status, "put");
                  },
                  async delete(p1056) {
                    {
                      let v1098 = await fetch(f253(f253(v1085, "/values/"), encodeURIComponent(p1056)), {
                        method: "DELETE",
                        headers: v1086,
                      });
                      !v1098.ok && 404 !== v1098.status && f256(v1098.status, "delete");
                    }
                  },
                  async list(p1057) {
                    let v1099 = [],
                      v1100 = p1057 || {};
                    (v1100.limit && v1099.push("limit=" + v1100.limit),
                      v1100.cursor && v1099.push("cursor=" + encodeURIComponent(v1100.cursor)),
                      v1100.prefix && v1099.push("prefix=" + encodeURIComponent(v1100.prefix)));
                    const v1101 = { headers: v1086 };
                    let v1102 = await fetch(
                      f254(((v1105 = v1085), v1105 + "/keys"), v1099.length ? ((v1104 = v1099.join("&")), "?" + v1104) : ""),
                      v1101,
                    );
                    var v1104, v1105;
                    v1102.ok || f256(v1102.status, "list");
                    let v1107 = await v1102.json(),
                      v1108 = (v1107 && v1107.result_info) || {};
                    return {
                      keys: ((v1107 && v1107.result) || []).map(function (p1058) {
                        {
                          const v1109 = {};
                          return ((v1109.name = p1058.name), v1109);
                        }
                      }),
                      list_complete: !!v1108.list_complete,
                      cursor: v1108.cursor || "",
                    };
                  },
                };
              })(v1083, v1082, v1084);
            } catch {}
        })(p960),
        L.req++,
        Be(p960, p961));
      try {
        v1081 = new URL(p959.url);
      } catch {
        return new Response("bad request", { status: 400 });
      }
      try {
        {
          if ("/health" === v1081.pathname) {
            if ("do" === v1081.searchParams.get("dbg")) {
              let v1114 = Date.now(),
                v1115 = !1,
                v1116 = "",
                v1117 = null,
                v1118 = null;
              try {
                {
                  let v1119 = ht(p960);
                  ((v1115 = !!v1119),
                    v1119 &&
                      ((v1117 = await (await v1119.fetch("https://do/snapshot")).json()),
                      (v1118 = await (await v1119.fetch("https://do/acquire?uuid=__dbg__&max=2")).json()),
                      v1118 &&
                        v1118.token &&
                        (await v1119.fetch(
                          "https://do/release?token=" + ((p991 = encodeURIComponent), (p992 = v1118.token), p991(p992)),
                        ))));
                }
              } catch (e38) {
                v1116 = String((e38 && e38.message) || e38);
              }
              return g({ ok: !0, dbg: "do", stubOk: v1115, err: v1116, snap: v1117, acq: v1118, ms: Date.now() - v1114 });
            }
            if ("doreset" === v1081.searchParams.get("dbg")) {
              let v1120 = "";
              try {
                {
                  let v1124 = ht(p960);
                  v1124 && (await v1124.fetch("https://do/reset"));
                }
              } catch (e39) {
                v1120 = String((e39 && e39.message) || e39);
              }
              return g({ ok: !v1120, reset: !v1120, err: v1120 });
            }
            return g({ ok: !0, app: It, version: N, time: Date.now(), colo: (p959.cf && p959.cf.colo) || "" });
          }
          if ("websocket" === (p959.headers.get("upgrade") || "").toLowerCase())
            return (function (p368, p369, p370) {
              let v365 = p368.headers.get("sec-websocket-protocol") || "",
                v366 = new Uint8Array(0);
              if (v365)
                try {
                  let v368 = v365.split(",")[0].trim();
                  v368 &&
                    (v366 = (function (p371) {
                      for (p371 = p371.replace(/-/g, "+").replace(/_/g, "/"); p371.length % 4;) p371 += "=";
                      let v369 = atob(p371),
                        v370 = new Uint8Array(v369.length);
                      for (let v371 = 0; v371 < v369.length; v371++) v370[v371] = v369.charCodeAt(v371);
                      return v370;
                    })(v368));
                } catch {}
              let v367 = new WebSocketPair();
              return (
                p370.waitUntil(
                  (async function (p229, p230, p231, p232) {
                    const f34 = function (p233, p234) {
                        return p233 + p234;
                      },
                      f35 = function (p235, p236) {
                        return p235 + p236;
                      },
                      f36 = function (p237, p238) {
                        return p237 + p238;
                      },
                      f37 = function (p239, p240) {
                        return p239 + p240;
                      },
                      f38 = function (p241, p242) {
                        return p241 + p242;
                      };
                    let v241, v242;
                    try {
                      ((v241 = await ce(p232)), (v242 = await I(p232)));
                    } catch {
                      try {
                        p230.close(1011);
                      } catch {}
                      return;
                    }
                    try {
                      p230.accept();
                    } catch {}
                    let f39 = function (p243) {
                        console.log("[god] " + p243);
                      },
                      f40 = function (p244, p245) {
                        f39(f35("denied: ", p245));
                        try {
                          p230.close(p244, p245);
                        } catch {}
                      },
                      v243 = ((v245 = p230),
                      (v246 = p231),
                      new ReadableStream({
                        start(p248) {
                          (v246 && v246.length && p248.enqueue(v246),
                            v245.addEventListener("message", function (p249) {
                              let v268 = p249.data;
                              try {
                                p248.enqueue("string" == typeof v268 ? ft.encode(v268) : new Uint8Array(v268));
                              } catch {}
                            }),
                            v245.addEventListener("close", function () {
                              try {
                                p248.close();
                              } catch {}
                            }),
                            v245.addEventListener("error", function () {
                              try {
                                p248.error(new Error("ws error"));
                              } catch {}
                            }));
                        },
                        cancel() {
                          try {
                            v245.close();
                          } catch {}
                        },
                      })).getReader(),
                      v244 = new Uint8Array(0);
                    var v245, v246, v255, v256, v257, v260, v263, v264, v265;
                    try {
                      {
                        let v269,
                          v270 = null,
                          v271 = !0;
                        for (;;) {
                          if (!v271) {
                            let v281 = await v243.read();
                            if (v281.done) {
                              try {
                                p230.close(1e3);
                              } catch {}
                              return;
                            }
                            v244 = vr(v244, v281.value);
                          }
                          v271 = !1;
                          try {
                            v270 = _r(v244);
                          } catch (e6) {
                            f39("bad header: " + e6.message);
                            try {
                              p230.close(1007, "bad header");
                            } catch {}
                            return;
                          }
                          if (!v270.need) break;
                          if (v244.length > 8192) return void f40(1007, "header too big");
                        }
                        if (!v270 || !v270.uuid) return void f40(1007, "no uuid");
                        try {
                          v269 = new URL(p229.url);
                        } catch {
                          v269 = null;
                        }
                        let v272 = v269 ? +v269.port || ("https:" === v269.protocol ? 443 : 80) : 443,
                          v273 = v241;
                        if (v269) {
                          let v282 = Y(v269.searchParams.get("proxyip") || "").slice(0, 100);
                          v282 && (v273 = Object.assign({}, v241, { proxyips: [v282].concat(v241.proxyips), pxLock: v282 }));
                        }
                        let v274 = v242.users.find(function (p250) {
                            return p250.uuid === v270.uuid;
                          }),
                          v275 = Re(v274, v272);
                        if (
                          (!v275 ||
                            !(function (p251) {
                              let v283 = xt.get(p251);
                              return !!v283 && !!(Date.now() - v283 < 9e4);
                            })(v270.uuid)) &&
                          v275
                        ) {
                          let v284 = (await I(p232, !0)).users.find(function (p256) {
                            return p256.uuid === v270.uuid;
                          });
                          Re(v284, v272)
                            ? (function (p257) {
                                const f44 = function (p260, p261) {
                                  return p260 < p261;
                                };
                                if ((xt.set(p257, Date.now()), xt.size > 400)) {
                                  let v285 = Date.now() - 9e4;
                                  for (let [v286, v287] of xt) f44(v287, v285) && xt.delete(v286);
                                }
                              })(v270.uuid)
                            : ((v274 = v284), (v275 = null));
                        }
                        if (v275) {
                          f39("denied: " + v275 + ("auth" === v275 ? f35(" ", v270.uuid) : f36(" (", v274 && v274.name) + ")"));
                          try {
                            p230.close(1008, "denied");
                          } catch {}
                          return;
                        }
                        let v276 = v274.quota || 0;
                        if (v276 > 0) {
                          let v288 = await nt(p232, v274.uuid);
                          if (v288.up + v288.down >= v276) {
                            let v289 = (await I(p232, !0)).users.find(function (p262) {
                                return p262.uuid === v274.uuid;
                              }),
                              v290 = (v289 && v289.quota) || 0;
                            if (
                              !v289 ||
                              (v290 > 0 &&
                                (v288 = await ((v263 = nt), (v264 = p232), (v265 = v274.uuid), v263(v264, v265))).up + v288.down >= v290)
                            )
                              return void f40(1008, ((v260 = v274.name), "quota exhausted for " + v260));
                            v274.quota = v290;
                          }
                        }
                        let v277 = v244.slice(v270.headerLen);
                        if (3 === v270.cmd) return void f40(1008, "mux unsupported");
                        if (2 === v270.cmd && 53 !== v270.port) return void f40(1008, "udp: dns only");
                        let v278 = v274.maxConn || 10,
                          v279 = oe((p229.headers.get("cf-connecting-ip") || p229.headers.get("x-real-ip") || "").slice(0, 45)),
                          v280 = await (async function (p263, p264, p265, p266, p267) {
                            const f45 = function (p268, p269) {
                                return p268 + p269;
                              },
                              f46 = function (p270, p271) {
                                return p270(p271);
                              },
                              f48 = function (p274, p275) {
                                return p274 + p275;
                              };
                            let v296 = ht(p263);
                            if (v296)
                              try {
                                {
                                  let v299 = await (
                                    await v296.fetch(
                                      f45(
                                        f48(
                                          f45(
                                            ((p272 = f48(
                                              "https://do/acquire?uuid=",
                                              ((p276 = encodeURIComponent), (p277 = p264), p276(p277)),
                                            )),
                                            p272 + "&max="),
                                            p265,
                                          ),
                                          p266 ? f45("&ip=", f46(encodeURIComponent, p266)) : "",
                                        ),
                                        "&tmax=",
                                      ) + ((p278 = +p267), p278 || 40),
                                    )
                                  ).json();
                                  if (v299 && "boolean" == typeof v299.ok) return (v299.ok && v299.token) || null;
                                }
                              } catch {}
                            var p278, p272, p276, p277;
                            let v297 = Math.max(30, Math.min(200, +p267 || 40));
                            return f46(Zr, p264) >= v297 ||
                              (p266 &&
                                !(function (p280, p281) {
                                  let v300 = oe(p281),
                                    v301 = v300 && gt.get(p280);
                                  return !!v301 && !!v301.has(v300);
                                })(p264, p266) &&
                                f46(ta, p264) >= p265)
                              ? null
                              : ((v298 = p264), ot.set(v298, (ot.get(v298) || 0) + 1), p266 && Ae(p264, p266), { local: !0, uuid: p264 });
                            var v298;
                          })(p232, v270.uuid, v278, v279, Math.max(30, Math.min(200, ((v257 = v278), 5 * v257))));
                        if (!v280)
                          return void f40(1008, ((v255 = f36(f34("max persons (", v278), ") for ")), (v256 = v274.name), v255 + v256));
                        try {
                          const v302 = {};
                          v302.n = v277.length;
                          let v303 = (function (p282, p283) {
                              const f57 = function (p294, p295) {
                                return p294 * p295;
                              };
                              if (!p283 || p283 <= 0) return async function () {};
                              let v314 = f57(p283, 125e3);
                              Lt.size > 2e3 && Lt.clear();
                              let v315 = Lt.get(p282);
                              return (
                                v315 || ((v315 = { next: ((p302 = Date.now()), p302 - 1e3) }), Lt.set(p282, v315)),
                                async function (p306) {
                                  {
                                    if (!p306) return;
                                    let v317 = Date.now();
                                    (v315.next < v317 - 1e3 && (v315.next = v317 - 1e3), (v315.next += f57(p306 / v314, 1e3)));
                                    let v318 = v315.next - Date.now();
                                    v318 > 0 && (await Nt(v318));
                                  }
                                }
                              );
                              var p302;
                            })(v274.uuid, v274.speed),
                            v304 = v302,
                            v305 = { n: 0 };
                          qt(v274.uuid, v277.length, 0);
                          let v306,
                            v307 = Date.now(),
                            f51 = async function () {
                              if (Date.now() - v307 < 3e4) return !0;
                              var v319, v320;
                              if (
                                ((v307 = Date.now()),
                                (async function (p309, p310, p311) {
                                  if (!p310) return;
                                  if (p310.local) return void (p311 && Ae(p310.uuid, p311));
                                  let v325 = ht(p309);
                                  if (v325)
                                    try {
                                      await v325.fetch(
                                        ((p320 = encodeURIComponent),
                                        (p321 = p310),
                                        (p319 = p320(p321)),
                                        "https://do/touch?token=" +
                                          p319 +
                                          (p311 ? ((p324 = encodeURIComponent), (p325 = p311), (p323 = p324(p325)), "&ip=" + p323) : "")),
                                      );
                                    } catch {}
                                  var p323, p324, p325, p319, p320, p321;
                                })(p232, v280, v279),
                                v276 > 0)
                              ) {
                                let v328 = await nt(p232, v274.uuid),
                                  v329 = v328.up + v328.down;
                                if ((await At(p232, v274.uuid, ((v319 = v329), (v320 = v276), v319 >= v320)), v329 >= v276)) return !1;
                              } else await At(p232, v274.uuid);
                              return !(v274.expiry && Date.now() >= v274.expiry);
                            };
                          if (2 === v270.cmd)
                            return (
                              await (async function (p332, p333, p334, p335) {
                                const f69 = function (p336, p337) {
                                    return p336 + p337;
                                  },
                                  f70 = function (p338, p339) {
                                    return p338 >> p339;
                                  };
                                (p332.send(new Uint8Array([0, 0])), p335 && p335(0, 2));
                                let v330 = p334 && p334.length ? p334 : null;
                                try {
                                  for (;;) {
                                    let v331 = v330;
                                    if (((v330 = null), !v331)) {
                                      let v333 = await p333.read();
                                      if (v333.done) break;
                                      v331 = v333.value;
                                    }
                                    if (!v331 || !v331.length) continue;
                                    p335 && p335(v331.length, 0);
                                    let v332 = null;
                                    try {
                                      let v334 = await fetch("https://1.1.1.1/dns-query", {
                                        method: "POST",
                                        headers: { "content-type": "application/dns-message", accept: "application/dns-message" },
                                        body: v331,
                                        signal: AbortSignal.timeout(8e3),
                                      });
                                      v334.ok && (v332 = new Uint8Array(await v334.arrayBuffer()));
                                    } catch {}
                                    if (!v332 || !v332.length)
                                      try {
                                        let v335 = await fetch(f69("https://8.8.8.8/resolve?dns=", Mr(v331)), {
                                          headers: { accept: "application/dns-message" },
                                          signal: AbortSignal.timeout(8e3),
                                        });
                                        v335.ok && (v332 = new Uint8Array(await v335.arrayBuffer()));
                                      } catch {}
                                    if (!v332 || !v332.length) {
                                      console.log("[god] dns resolve failed (both resolvers)");
                                      break;
                                    }
                                    (p332.send(new Uint8Array([255 & f70(v332.length, 8), 255 & v332.length])),
                                      p332.send(v332),
                                      p335 && p335(0, f69(v332.length, 2)));
                                  }
                                } catch (e7) {
                                  console.log("[god] dns err " + ((e7 && e7.message) || e7));
                                }
                                try {
                                  p332.close();
                                } catch {}
                              })(p230, v243, v277, function (p340, p341) {
                                (p340 || p341) && qt(v274.uuid, p340, p341);
                              }),
                              void (await At(p232, v274.uuid))
                            );
                          try {
                            var _godConn = async function (p342, p343, p344, p345) {
                              const f72 = function (p348, p349) {
                                  return p348 + p349;
                                },
                                f73 = function (p350, p351) {
                                  return p350 + p351;
                                };
                              if (p344.pxLock) {
                                let _lp = me(p344.pxLock);
                                if (_lp && _lp.h) {
                                  try {
                                    let _lc = await we({ h: _lp.h, p: _lp.p || null }, p343);
                                    p345(f73(f73(f73("connect " + p342, ":"), p343) + " via locked proxy ", _lp.h));
                                    return _godSelfHeal(_lc, function () {
                                      return _godConn(p342, p343, Object.assign({}, p344, { pxLock: null }), p345);
                                    }, p343);
                                  } catch (_le) {
                                    p345("locked proxy " + _lp.h + " failed → pool fallback");
                                  }
                                }
                              }
                              let v338 = !1,
                                v339 = Ot(p342);
                              if (null !== v339) v338 = re(v339);
                              else if (p342.indexOf(":") > -1) {
                                let v342 = ee(p342);
                                v338 = null !== v342 && ye(v342);
                              } else
                                v338 = await (async function (p352) {
                                  const f74 = function (p353, p354) {
                                      return p353(p354);
                                    },
                                    f75 = function (p355, p356) {
                                      return p355 + p356;
                                    },
                                    f76 = function (p357, p358) {
                                      return p357 + p358;
                                    },
                                    f77 = function (p359, p360) {
                                      return p359 + p360;
                                    };
                                  let v343 = Date.now(),
                                    v344 = Bt.get(p352);
                                  if (v344 && v344.exp > v343) return v344.v;
                                  let v345 = !1;
                                  try {
                                    for (let v346 of ["A", "AAAA"]) {
                                      const v347 = { accept: "application/dns-json" };
                                      let v348 = await fetch(
                                        f75(f76(f77("https://1.1.1.1/dns-query?name=", f74(encodeURIComponent, p352)), "&type="), v346),
                                        { headers: v347, signal: AbortSignal.timeout(4e3) },
                                      );
                                      if (!v348.ok) continue;
                                      let v349 = ((await v348.json()).Answer || [])
                                        .filter(function (p361) {
                                          return "A" === v346 ? 1 === p361.type : 28 === p361.type;
                                        })
                                        .map(function (p362) {
                                          return p362.data;
                                        });
                                      for (let v350 of v349)
                                        if ("A" === v346) {
                                          let v351 = Ot(v350);
                                          if (null !== v351 && re(v351)) {
                                            v345 = !0;
                                            break;
                                          }
                                        } else {
                                          let v352 = ee(v350);
                                          if (null !== v352 && ye(v352)) {
                                            v345 = !0;
                                            break;
                                          }
                                        }
                                      if (v345 || v349.length) break;
                                    }
                                  } catch {
                                    v345 = !1;
                                  }
                                  return (Bt.size > 500 && Bt.clear(), Bt.set(p352, { v: v345, exp: v343 + 6e5 }), v345);
                                })(p342);
                              let v340 = [];
                              for (let v353 of p344.proxyips) {
                                let v354 = me(v353);
                                v354.h && v340.push(v354);
                              }
                              let v341 = { h: p342, p: null };
                              try {
                                if (v338) {
                                  let v355 = v340.concat([v341]),
                                    v356 = await ke(v355, p343);
                                  return (p345(f72("connect " + p342 + ":" + p343, " via raced candidates (") + v355.length + ")"), v356);
                                }
                                try {
                                  return await we(v341, p343);
                                } catch (e8) {
                                  {
                                    if (!v340.length) throw e8;
                                    let v357 = await ke(v340, p343);
                                    return (
                                      p345(
                                        f72("connect " + p342 + ":", p343) + " via proxyIP race (" + v340.length + ") after direct fail",
                                      ),
                                      v357
                                    );
                                  }
                                }
                              } catch (e9) {
                                throw new Error(f73(f73("connect to " + p342, ":"), p343) + " — " + ((e9 && e9.message) || e9));
                              }
                            };
                          v306 = await _godConn(v270.address, v270.port, v273, f39);
                          } catch (e10) {
                            f39(e10.message || String(e10));
                            try {
                              p230.close(1011, "connect failed");
                            } catch {}
                            return;
                          }
                          p230.send(new Uint8Array([0, 0]));
                          let v308 = v306.writable.getWriter(),
                            v309 = (async function () {
                              try {
                                v277.length && (await v308.write(v277));
                              } catch {}
                              try {
                                for (;;) {
                                  let v358 = await v243.read();
                                  if (v358.done) break;
                                  v358.value &&
                                    v358.value.length &&
                                    (qt(v274.uuid, v358.value.length, 0),
                                    (v304.n += v358.value.length),
                                    await v303(v358.value.length),
                                    await v308.write(v358.value));
                                }
                              } catch {}
                              try {
                                await v308.close();
                              } catch {}
                            })(),
                            v310 = (async function () {
                              {
                                let v359 = v306.readable.getReader();
                                try {
                                  for (;;) {
                                    let v360 = await v359.read();
                                    if (v360.done) break;
                                    if (
                                      (v360.value &&
                                        v360.value.length &&
                                        (qt(v274.uuid, 0, v360.value.length),
                                        (v305.n += v360.value.length),
                                        await v303(v360.value.length),
                                        p230.send(v360.value)),
                                      !(await f51()))
                                    ) {
                                      f39(f38("limit hit mid-conn (", v274.name) + ")");
                                      break;
                                    }
                                  }
                                } catch {}
                                try {
                                  p230.close();
                                } catch {}
                                try {
                                  v306.close();
                                } catch {}
                              }
                            })();
                          (await Promise.allSettled([v309, v310]),
                            await At(p232, v274.uuid),
                            f39(f34(f37(f37("session " + v274.name + " up=", xe(v304.n)), " down="), xe(v305.n))));
                        } finally {
                          try {
                            await (async function (p363, p364) {
                              if (!p364) return;
                              if (p364.local)
                                return void (function (p365) {
                                  let v364 = (ot.get(p365) || 0) - 1;
                                  v364 <= 0 ? ot.delete(p365) : ot.set(p365, v364);
                                })(p364.uuid);
                              let v361 = ht(p363);
                              if (v361)
                                try {
                                  return void (await v361.fetch(
                                    "https://do/release?token=" + ((v362 = encodeURIComponent), (v363 = p364), v362(v363)),
                                  ));
                                } catch {}
                              var v362, v363;
                            })(p232, v280);
                          } catch {}
                        }
                      }
                    } catch (e11) {
                      f39((""+atob('dmxlc3M=')+" err ") + ((e11 && e11.message) || e11));
                      try {
                        p230.close(1011);
                      } catch {}
                    }
                  })(p368, v367[1], v366, p369).catch(function () {}),
                ),
                new Response(null, { status: 101, webSocket: v367[0] })
              );
            })(p959, p960, p961);
          if ("/gh" === v1081.pathname || "/gh/" === v1081.pathname)
            return (async function (p513) {
              let v659 = null;
              try {
                v659 = JSON.parse((await p513.KV.get("asset:info")) || "null");
              } catch {
                v659 = null;
              }
              let v660 = (v659 && v659.version) || N,
                v661 = v659 && v659.workerSize ? ((p516 = v659.workerSize), (p517 = 1048576), p516 / p517).toFixed(2) + " MB" : "—",
                v662 = (v659 && v659.builtAt) || "—",
                v663 =
                  '<!doctype html>\n<html lang="fa" dir="rtl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>پنل گاد — دانلود فایل نصب</title>\n<style>\n:root{--bg0:#04060e;--bg1:#060b1a;--card:rgba(12,21,44,.78);--line:rgba(120,160,255,.16);--acc:#2563eb;--acc2:#0ea5e9;--accLt:#bcd3ff;--txt:#e8f0ff;--mut:#8fa3c8}\n*{box-sizing:border-box;margin:0;padding:0}\nbody{font-family:\'Segoe UI\',Tahoma,Vazirmatn,sans-serif;background:radial-gradient(1200px 700px at 70% -10%,rgba(37,99,235,.22),transparent 60%),radial-gradient(900px 600px at 10% 110%,rgba(14,165,233,.14),transparent 55%),linear-gradient(180deg,var(--bg0),var(--bg1));min-height:100vh;color:var(--txt);display:flex;align-items:flex-start;justify-content:center;padding:28px 14px}\n.wrap{width:100%;max-width:680px}\n.hero{text-align:center;padding:26px 8px 18px}\n.logo{width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,var(--acc),var(--acc2));display:flex;align-items:center;justify-content:center;font-size:34px;margin:0 auto 14px;box-shadow:0 10px 34px rgba(37,99,235,.45)}\nh1{font-size:22px;font-weight:800;background:linear-gradient(135deg,#e8f2ff,#6db3ff 55%,#19c8ff);-webkit-background-clip:text;background-clip:text;color:transparent}\n.sub{color:var(--mut);font-size:13px;margin-top:8px;line-height:1.9}\n.chips{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}\n.chip{background:rgba(37,99,235,.16);border:1px solid var(--line);color:var(--accLt);font-size:11.5px;padding:5px 12px;border-radius:999px}\n.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:20px;margin-top:14px;backdrop-filter:blur(8px)}\n.card h2{font-size:15px;font-weight:700;margin-bottom:12px;display:flex;align-items:center;gap:8px}\n.btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;padding:14px 16px;border-radius:13px;font-size:14.5px;font-weight:700;text-decoration:none;transition:filter .15s}\n.btn:hover{filter:brightness(1.12)}\n.btn-p{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;box-shadow:0 8px 26px rgba(14,120,235,.4)}\n.btn-s{background:rgba(120,160,255,.1);border:1px solid var(--line);color:var(--accLt);margin-top:10px}\n.btn .bnote{font-weight:400;font-size:11.5px;opacity:.85}\nol{padding-right:20px;color:var(--txt);font-size:13.5px;line-height:2.2}\nol b{color:var(--accLt)}\n.note{background:rgba(14,165,233,.08);border:1px dashed rgba(14,165,233,.35);border-radius:12px;padding:10px 14px;font-size:12px;color:var(--accLt);line-height:2;margin-top:14px}\n.tg{background:linear-gradient(135deg,#229ED9,#1a7fb0)}\n.foot{text-align:center;color:var(--mut);font-size:11.5px;padding:20px 0 8px;line-height:2}\n</style>\n</head>\n<body>\n<div class="wrap">\n  <div class="hero">\n    <div class="logo">🛡️</div>\n    <h1>پنل گاد — دانلود فایل نصب</h1>\n    <div class="sub">آینه‌ی رسمی دانلود فایل <b>worker.js</b> — همیشه در دسترس، حتی وقتی گیت‌هاب باز نمی‌شود</div>\n    <div class="chips"><span class="chip">نسخه @@VER@@</span><span class="chip">حجم @@SIZE@@</span><span class="chip">بیلد @@BUILT@@</span><span class="chip">🇳🇱 خروجی هلند</span></div>\n  </div>\n  <div class="card">\n    <h2>⬇️ فایل نصب</h2>\n    <a class="btn btn-p" href="/gh/worker.js" download="god-panel-worker.js">دانلود worker.js <span class="bnote">(@@SIZE@@)</span></a>\n    <a class="btn btn-s" href="/gh/readme.md" target="_blank">📄 مشاهده راهنمای کامل (README)</a>\n  </div>\n  <div class="card">\n    <h2>🤖 نصب با هوش مصنوعی z.ai — فقط ۳ قدم</h2>\n    <ol>\n      <li>به <b>dash.cloudflare.com</b> بروید و یک <b>API Token</b> بسازید (مجوزها: <b>Workers Scripts : Edit</b> و <b>Workers KV Storage : Edit</b>).</li>\n      <li>وارد <b>z.ai</b> شوید و فایل <b>worker.js</b> را به همراه توکن کلادفلر به هوش مصنوعی بدهید.</li>\n      <li>به آن بگویید: <b>«پنل را برایم بالا بیاور و لینک بده»</b> — بقیه‌ی کار با هوش مصنوعی است.</li>\n    </ol>\n  </div>\n  <div class="card">\n    <h2>📢 کانال رسمی</h2>\n    <a class="btn tg" href="@@TG@@" target="_blank">✈️ عضویت در کانال تلگرام</a>\n  </div>\n  <div class="note">💡 اگر گیت‌هاب برای شما خطای <b>404</b> نشان می‌دهد، مشکل از فایل نیست — حساب گیت‌هابِ صاحب ریپو ممکن است موقتاً برای بازدیدکنندگان مخفی شده باشد. از همین صفحه همیشه می‌توانید آخرین نسخه را دانلود کنید.</div>\n  <div class="foot">God Panel v@@VER@@ — اجرا روی Cloudflare Workers</div>\n</div>\n</body>\n</html>'
                    .replace(/@@VER@@/g, v660)
                    .replace(/@@SIZE@@/g, v661)
                    .replace(/@@BUILT@@/g, v662)
                    .replace(/@@TG@@/g, "https://t.me/godp_panel");
              var p516, p517;
              const v665 = { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=120" } };
              return new Response(v663, v665);
            })(p960);
          if (0 === v1081.pathname.indexOf("/gh/"))
            return (async function (p520, p521) {
              let v667 = Sa[(p521 || "").toLowerCase()];
              if (!v667) return new Response("Not Found", { status: 404 });
              let v668 = null;
              try {
                v668 = await p520.KV.get(v667);
              } catch {
                v668 = null;
              }
              if (null == v668)
                return new Response("فایل هنوز در مخزن دانلود بارگذاری نشده است — کمی بعد دوباره تلاش کنید.", {
                  status: 503,
                  headers: { "content-type": "text/plain; charset=utf-8" },
                });
              let v669 = "asset:worker.js" === v667;
              const v670 = {};
              return (
                (v670["content-type"] = v669 ? "application/javascript; charset=utf-8" : "text/markdown; charset=utf-8"),
                (v670["content-disposition"] = v669 ? 'attachment; filename="god-panel-worker.js"' : 'inline; filename="README.md"'),
                (v670["cache-control"] = "public, max-age=300"),
                new Response(v668, { headers: v670 })
              );
            })(p960, v1081.pathname.slice(4));
          let v1110 = await ce(p960),
            v1111 = await I(p960);
          const v1112 = { status: 204 },
            v1113 = { status: 404 };
          return "/sub" === v1081.pathname || 0 === v1081.pathname.indexOf("/sub/")
            ? await (async function (p454, p455, p456, p457, p458) {
                let v439 = p455.searchParams.get("token") || p455.searchParams.get("key") || p455.searchParams.get("t") || "";
                if ((!v439 && 0 === p455.pathname.indexOf("/sub/") && (v439 = p455.pathname.slice(5)), !v439))
                  return new Response("not found", { status: 404 });
                let v440 = !1,
                  v441 = null;
                if (
                  (v439 === p457.subToken
                    ? (v440 = !0)
                    : (v441 = p458.users.find(function (p459) {
                        return p459.subToken === v439;
                      })),
                  v440 ||
                    v441 ||
                    (v441 = (p458 = await I(p456, !0)).users.find(function (p460) {
                      return p460.subToken === v439;
                    })),
                  !v440 && !v441)
                )
                  return new Response("not found", { status: 404 });
                let v442 = p455.hostname;
                if ("1" === p455.searchParams.get("live")) {
                  let v457 = await Mt(p456),
                    v458 = v457.c || {},
                    v459 = v457.p || {},
                    v460 = {};
                  return (
                    (v440
                      ? p458.users.filter(function (p461) {
                          return !1 !== p461.enabled;
                        })
                      : [v441]
                    ).forEach(function (p462) {
                      v460[p462.name] = { conns: v459[p462.uuid] || 0, tunnels: v458[p462.uuid] || 0, maxConn: p462.maxConn || 10 };
                    }),
                    g({ ok: !0, live: v460, t: Date.now() })
                  );
                }
                let v443 = v440
                  ? p458.users.filter(function (p464) {
                      return !1 !== p464.enabled;
                    })
                  : [v441];
                if (!v443.length) return new Response("no users", { status: 404 });
                let v444 = [],
                  v445 = await Mt(p456);
                for (let v463 of v443) {
                  let v464 = await nt(p456, v463.uuid);
                  v444.push({
                    name: v463.name,
                    quota: v463.quota || 0,
                    expiry: v463.expiry || 0,
                    speed: v463.speed || 0,
                    operator: v463.operator || "",
                    fp: dt(v463.fp),
                    maxConn: v463.maxConn || 10,
                    conns: (v445.p && v445.p[v463.uuid]) || 0,
                    tunnels: (v445.c && v445.c[v463.uuid]) || 0,
                    up: v464.up,
                    down: v464.down,
                    links: Fe(v463, p457, v442).map(function (p465) {
                      let v465 = p465.indexOf("#");
                      return { tag: v465 > 0 ? decodeURIComponent(p465.slice(((v466 = v465), v466 + 1))) : "config", uri: p465 };
                      var v466;
                    }),
                  });
                }
                let v446 = {
                    app: It,
                    version: N,
                    telegram: p457.telegram || z,
                    host: v442,
                    generatedAt: 3e4 * Math.floor(((v449 = Date.now()), v449 / 3e4)),
                    operators: Zt,
                    fingerprints: te,
                    users: v444,
                    theme: p457.theme || "",
                    tlsCount: (p457.tlsPorts || []).length,
                    plainCount: (p457.plainPorts || []).length,
                    updatedAt: p457.updatedAt || 0,
                  },
                  v447 = "1" === p455.searchParams.get("raw"),
                  v448 = (p454.headers.get("accept") || "").toLowerCase();
                var v449, v453, v454;
                if ("1" === p455.searchParams.get("web") || (!v447 && "text/html" === v448.slice(0, 9))) {
                  let v468 = (function (p466) {
                      let v477 = JSON.stringify(p466)
                        .replace(/</g, "\\u003c")
                        .replace(/\u2028/g, "\\u2028")
                        .replace(/\u2029/g, "\\u2029");
                      return fa.split("__SUBDATA__").join(v477);
                    })(v446),
                    v469 = await crypto.subtle.digest("SHA-256", ft.encode(v468)),
                    v470 = '"' + ((v453 = _t), (v454 = new Uint8Array(v469)), v453(v454)).slice(0, 32) + '"',
                    v471 = "private, max-age=15, must-revalidate",
                    v472 = p454.headers.get("if-none-match");
                  return v472 && v472 === v470
                    ? new Response(null, { status: 304, headers: { etag: v470, "cache-control": v471 } })
                    : new Response(v468, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": v471, etag: v470 } });
                }
                let v455 = [];
                for (let v478 of v444) for (let v479 of v478.links) v455.push(v479.uri);
                return v447
                  ? new Response(v455.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } })
                  : new Response(btoa(v455.join("\n")), { headers: { "content-type": "text/plain; charset=utf-8" } });
              })(p959, v1081, p960, v1110, v1111)
            : 0 === v1081.pathname.indexOf("/api/")
              ? await (async function (p467, p468, p469, p470, p471, p472) {
                  const f95 = function (p473, p474) {
                      return p473 + p474;
                    },
                    f96 = function (p475, p476) {
                      return p475 * p476;
                    },
                    v480 = "این عملیات نیازمند اتصال KV است";
                  let v481 = p467.headers.get("cf-connecting-ip") || "0",
                    v482 = p468.pathname;
                  if ("/api/session" === v482 && "GET" === p467.method) {
                    let v513 = (p467.cf && p467.cf.colo) || "";
                    return (await Ge(p467, p470))
                      ? g({
                          authed: !0,
                          host: p468.origin,
                          kvBound: !!p469.KV,
                          version: N,
                          app: It,
                          colo: v513,
                          entryIps: be.length,
                          settings: {
                            proxyips: p470.proxyips,
                            addresses: p470.addresses,
                            tlsPorts: p470.tlsPorts,
                            plainPorts: p470.plainPorts,
                            subToken: p470.subToken,
                            telegram: p470.telegram,
                            theme: p470.theme || "",
                          },
                        })
                      : g({
                          authed: !1,
                          setup: !!p470.setupMode,
                          kvBound: !!p469.KV,
                          version: N,
                          app: It,
                          telegram: p470.telegram || z,
                          colo: v513,
                        });
                  }
                  if ("/api/login" === v482 && "POST" === p467.method) {
                    const v514 = { error: "تلاش زیاد — یک دقیقه صبر کنید" };
                    if (
                      (function (p477) {
                        let v517 = Gt.get(p477);
                        return !!v517 && (Date.now() - v517.t > 6e4 ? (Gt.delete(p477), !1) : v517.n >= 8);
                      })(v481)
                    )
                      return g(v514, 429);
                    if (!p470.panelPass) return g({ error: "پنل هنوز راه‌اندازی نشده است" }, 400);
                    let v515 = await F(p467);
                    const v516 = { ok: !0 };
                    return v515 && v515.pass === p470.panelPass
                      ? g(v516, 200, { "set-cookie": await He(p470.panelPass) })
                      : ((function (p484) {
                          let v518 = Gt.get(p484) || { n: 0, t: Date.now() };
                          (v518.n++, (v518.t = Date.now()), Gt.set(p484, v518));
                        })(v481),
                        g({ error: "رمز عبور اشتباه است" }, 401));
                  }
                  if ("/api/setup" === v482 && "POST" === p467.method) {
                    if (!p470.setupMode) return g({ error: "راه‌اندازی قبلاً انجام شده است" }, 400);
                    if (!p469.KV)
                      return g(
                        { error: "برای ذخیره رمز باید فضای KV با نام KV به ورکر متصل باشد؛ یا متغیر PANEL_PASS را تعیین کنید" },
                        400,
                      );
                    let v519 = await F(p467),
                      v520 = String((v519 && v519.pass) || "").trim();
                    if (v520.length < 5 || v520.length > 64) return g({ error: "رمز باید ۵ تا ۶۴ کاراکتر باشد" }, 400);
                    ((p470.panelPass = v520), await W(p469, p470));
                    let v521 = await I(p469);
                    return (
                      v521.users.length || ((v521.users = [bt("main")]), await lt(p469, v521)),
                      g({ ok: !0 }, 200, { "set-cookie": await ((v483 = He), (v484 = v520), v483(v484)) })
                    );
                  }
                  var v483, v484, v485, v486;
                  if ("/api/logout" === v482 && "POST" === p467.method)
                    return g({ ok: !0 }, 200, { "set-cookie": "pauth=; Path=/; Max-Age=0" });
                  if (!(await Ge(p467, p470))) return g({ error: "unauthorized" }, 401);
                  if ("/api/stats" === v482 && "GET" === p467.method) {
                    let v522 = await (async function (p485) {
                      const f100 = function (p486, p487) {
                        return p486 - p487;
                      };
                      let v523 = Date.now();
                      if (dr && f100(v523, Za) < 15e3) return dr;
                      let v524 = St(),
                        v525 = null;
                      if (p485.KV) {
                        E("r");
                        try {
                          v525 = await p485.KV.get(wt, "json");
                        } catch {}
                      }
                      const v526 = { v: 1, d: v524, req: 0, reads: 0, writes: 0, dels: 0, hist: [] };
                      (!v525 || "object" != typeof v525 || Array.isArray(v525)) && (v525 = v526);
                      let v527 = !1;
                      v525.d !== v524 &&
                        ((v527 = !0),
                        (v525 = { v: 1, d: v524, req: 0, reads: 0, writes: 0, dels: 0, hist: Array.isArray(v525.hist) ? v525.hist : [] }));
                      const v528 = {};
                      ((v528.bytes = v525.kvBytes || 0), (v528.keys = v525.kvKeys || 0), (v528.at = v525.kvScanAt || 0));
                      let v529 = v528;
                      if (p485.KV && (!p485.CF_STATS_TOKEN || !p485.CF_ACCOUNT_ID) && f100(v523, v525.kvScanAt || 0) > 6e5 && !pr) {
                        pr = !0;
                        let v533 = await (async function (p488) {
                          let v538 = 0,
                            v539 = 0,
                            v540 = 0;
                          try {
                            {
                              let v541;
                              for (let v542 = 0; v542 < 5; v542++) {
                                const v543 = { cursor: v541, limit: 500 };
                                let v544 = await p488.KV.list(v543);
                                (v540++, (v539 += (v544.keys || []).length));
                                for (let v545 of v544.keys || [])
                                  try {
                                    {
                                      let v546 = await p488.KV.get(v545.name);
                                      (v540++, v546 && (v538 += v546.length));
                                    }
                                  } catch {}
                                if (v544.list_complete || !v544.cursor) break;
                                v541 = v544.cursor;
                              }
                            }
                          } catch {
                            return (Te(v540), null);
                          }
                          return (Te(v540), { bytes: v538, keys: v539, at: Date.now() });
                        })(p485);
                        if (((pr = !1), v533)) {
                          ((v529.bytes = v533.bytes), (v529.keys = v533.keys), (v529.at = v533.at));
                          try {
                            {
                              E("r");
                              let v548 = await p485.KV.get(wt, "json"),
                                v549 = v548 && "object" == typeof v548 && !Array.isArray(v548) ? v548 : Object.assign({}, v525);
                              ((v549.kvBytes = v533.bytes),
                                (v549.kvKeys = v533.keys),
                                (v549.kvScanAt = v533.at),
                                f100(Date.now(), ae) > 6e5 && (await p485.KV.put(wt, JSON.stringify(v549)), E("w")));
                            }
                          } catch (e17) {
                            R(e17);
                          }
                        }
                      }
                      const v530 = {};
                      ((v530.bytes = v529.bytes), (v530.keys = v529.keys), (v530.limit = 1073741824), (v530.scanAt = v529.at));
                      let v531 = {
                          date: v524,
                          requests: { used: (v525.req || 0) + L.req, limit: 1e5 },
                          kv: v530,
                          ops: {
                            reads: (v525.reads || 0) + L.reads,
                            writes: (v525.writes || 0) + L.writes,
                            dels: (v525.dels || 0) + L.dels,
                            readLimit: 1e5,
                            writeLimit: 1e3,
                            delLimit: 1e3,
                          },
                          resetInMs: Gr(v523),
                          history: Array.isArray(v525.hist) ? v525.hist.slice(-7) : [],
                          rollover: v527,
                          version: N,
                          live: !!p485.KV,
                        },
                        v532 = await (async function (p493) {
                          const f102 = function (p494, p495) {
                              return p494 + p495;
                            },
                            f103 = function (p496, p497) {
                              return p496 + p497;
                            };
                          let v550 = p493.CF_STATS_TOKEN,
                            v551 = p493.CF_ACCOUNT_ID,
                            v552 = Date.now();
                          if (!v550 || !v551) return null;
                          if (Et && v552 - Ja < 9e4) return Et;
                          if (v552 - tn < 6e4) return null;
                          let v553 = St(v552) + "T00:00:00Z",
                            v554 = St(v552 - 5184e5) + "T00:00:00Z",
                            v555 =
                              f102(
                                f102(
                                  f103(
                                    f103('query { viewer { accounts(filter: {accountTag: "', v551) +
                                      '"}) { req: workersInvocationsAdaptive(limit: 48, filter: {datetime_geq: "' +
                                      v553,
                                    '"}) { sum { requests } dimensions { datetimeHour } } kv: kvOperationsAdaptiveGroups(limit: 10, filter: {datetime_geq: "',
                                  ),
                                  v553,
                                ),
                                '"}) { sum { requests } dimensions { actionType } } hist: workersInvocationsAdaptive(limit: 200, filter: {datetime_geq: "',
                              ) +
                              v554 +
                              '"}) { sum { requests } dimensions { datetimeHour } } } } }',
                            v556 = new AbortController(),
                            v557 = setTimeout(function () {
                              try {
                                v556.abort();
                              } catch {}
                            }, 8e3);
                          var v559;
                          try {
                            {
                              const v560 = { query: v555 };
                              let v561 = await fetch("https://api.cloudflare.com/client/v4/graphql", {
                                  method: "POST",
                                  headers: { authorization: ((v559 = v550), "Bearer " + v559), "content-type": "application/json" },
                                  body: JSON.stringify(v560),
                                  signal: v556.signal,
                                }),
                                v562 = await v561.json();
                              if (!v561.ok || !v562 || !v562.data || v562.errors) throw new Error("graphql bad response");
                              let v563 = v562.data.viewer.accounts && v562.data.viewer.accounts[0];
                              if (!v563) throw new Error("graphql empty account");
                              let v564 = 0,
                                v565 = 0,
                                v566 = 0,
                                v567 = 0;
                              for (let v570 of v563.req || []) v564 += (v570.sum && v570.sum.requests) || 0;
                              for (let v571 of v563.kv || []) {
                                let v572 = (v571.sum && v571.sum.requests) || 0,
                                  v573 = v571.dimensions && v571.dimensions.actionType;
                                "write" === v573 ? (v566 += v572) : "read" === v573 ? (v565 += v572) : (v567 += v572);
                              }
                              let v568 = {};
                              for (let v574 of v563.hist || []) {
                                let v575 = v574.dimensions && v574.dimensions.datetimeHour;
                                if (!v575) continue;
                                let v576 = String(v575).slice(0, 10);
                                v568[v576] = (v568[v576] || 0) + ((v574.sum && v574.sum.requests) || 0);
                              }
                              let v569 = Object.keys(v568)
                                .sort()
                                .slice(-7)
                                .map(function (p498) {
                                  return { d: p498, req: v568[p498] };
                                });
                              return ((Ja = v552), (Et = { req: v564, reads: v565, writes: v566, dels: v567, hist: v569 }));
                            }
                          } catch {
                            return ((tn = v552), null);
                          } finally {
                            clearTimeout(v557);
                          }
                        })(p485);
                      return (
                        v532
                          ? ((v531.requests.used = v532.req),
                            (v531.ops.reads = v532.reads),
                            (v531.ops.writes = v532.writes),
                            (v531.ops.dels = v532.dels),
                            v532.hist && v532.hist.length && (v531.history = v532.hist),
                            (v531.source = "cloudflare"),
                            (v531.kvWriteDead = v532.writes >= 1e3))
                          : ((v531.source = "panel"), (v531.kvWriteDead = f100(v523, ae) < 18e5)),
                        (dr = v531),
                        (Za = v523),
                        v531
                      );
                    })(p469);
                    return (Be(p469, p472, 48e4), g(v522));
                  }
                  if ("/api/users" === v482 && "GET" === p467.method) {
                    let v577 = [],
                      v578 = await Mt(p469),
                      v579 = 0,
                      v580 = 0,
                      v581 = 0,
                      v582 = 0,
                      v583 = 0,
                      v584 = 0,
                      v585 = Date.now();
                    for (let v587 of p471.users) {
                      let v588 = await nt(p469, v587.uuid),
                        v589 = v588.up + v588.down;
                      ((v579 += v588.up),
                        (v580 += v588.down),
                        v587.quota > 0 && (v584 += v587.quota),
                        !1 === v587.enabled ? v583++ : v587.expiry && v585 >= v587.expiry && v582++);
                      let v590 = !(!1 === v587.enabled || (v587.expiry && v585 >= v587.expiry) || (v587.quota > 0 && v589 >= v587.quota));
                      (v590 && v581++,
                        v577.push({
                          name: v587.name,
                          uuid: v587.uuid,
                          subToken: v587.subToken,
                          quota: v587.quota || 0,
                          expiry: v587.expiry || 0,
                          speed: v587.speed || 0,
                          ports: v587.ports || [],
                          operator: v587.operator || "",
                          fp: dt(v587.fp),
                          enabled: !1 !== v587.enabled,
                          note: v587.note || "",
                          createdAt: v587.createdAt || 0,
                          up: v588.up,
                          down: v588.down,
                          total: v589,
                          pct: v587.quota > 0 ? Math.min(100, Math.round(f96(v589, 100) / v587.quota)) : 0,
                          live: v590,
                          conns: (v578.p && v578.p[v587.uuid]) || 0,
                          tunnels: (v578.c && v578.c[v587.uuid]) || 0,
                          maxConn: v587.maxConn || 10,
                        }));
                    }
                    const v586 = { users: v577, totals: {}, serverTime: v585 };
                    return (
                      (v586.tlsPorts = p470.tlsPorts),
                      (v586.plainPorts = p470.plainPorts),
                      (v586.operators = Zt),
                      (v586.fingerprints = te),
                      (v586.host = p468.hostname),
                      (v586.totals.count = v577.length),
                      (v586.totals.active = v581),
                      (v586.totals.expired = v582),
                      (v586.totals.disabled = v583),
                      (v586.totals.quotaSum = v584),
                      (v586.totals.up = v579),
                      (v586.totals.down = v580),
                      g(v586)
                    );
                  }
                  if ("/api/users" === v482 && "POST" === p467.method) {
                    if (!p469.KV) return g({ error: v480 }, 400);
                    p471 = await I(p469, !0);
                    let v591 = await F(p467),
                      v592 = String((v591 && v591.name) || "").trim();
                    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(v592)) return g({ error: "نام کاربری: ۲ تا ۲۴ کاراکتر لاتین/عدد/خط تیره" }, 400);
                    if (
                      p471.users.some(function (p499) {
                        return p499.name === v592;
                      })
                    )
                      return g({ error: "این نام قبلاً ثبت شده است" }, 400);
                    if (p471.users.length >= 200) return g({ error: "حداکثر ۲۰۰ کاربر" }, 400);
                    let v593 = Math.max(0, Math.min(1e15, +v591.quota || 0)),
                      v594 = Math.max(0, Math.min(41024448e5, +v591.expiry || 0)),
                      v595 = Math.max(0, Math.min(1e4, +v591.speed || 0)),
                      v596 = Math.max(1, Math.min(50, Math.round(+v591.maxConn || 10))),
                      v597 = Ht(v591.ports, []),
                      v598 = String(v591.note || "").slice(0, 200),
                      v599 = Jt(v591.operator),
                      v600 = dt(v591.fp),
                      v601 = bt(v592, null, {
                        quota: v593,
                        expiry: v594,
                        speed: v595,
                        maxConn: v596,
                        ports: v597,
                        note: v598,
                        operator: v599,
                        fp: v600,
                      });
                    p471.users.push(v601);
                    try {
                      await lt(p469, p471);
                    } catch (e18) {
                      return (p471.users.pop(), g({ error: ((v485 = J), (v486 = e18), v485(v486)) }, 500));
                    }
                    return g({ ok: !0, user: v601 });
                  }
                  let v487 = v482.match(/^\/api\/users\/([a-zA-Z0-9_-]{2,24})$/);
                  if (v487) {
                    let v602 = v487[1],
                      v603 = (p471 = await I(p469, !0)).users.findIndex(function (p500) {
                        return p500.name === v602;
                      });
                    if (v603 < 0) return g({ error: "کاربر پیدا نشد" }, 404);
                    let v604 = p471.users[v603];
                    if ("PUT" === p467.method) {
                      if (!p469.KV) return g({ error: v480 }, 400);
                      let v605 = await F(p467),
                        v606 = Object.assign({}, v604);
                      ("quota" in v605 && (v604.quota = Math.max(0, Math.min(1e15, +v605.quota || 0))),
                        "expiry" in v605 && (v604.expiry = Math.max(0, Math.min(41024448e5, +v605.expiry || 0))),
                        "speed" in v605 && (v604.speed = Math.max(0, Math.min(1e4, +v605.speed || 0))),
                        "maxConn" in v605 && (v604.maxConn = Math.max(1, Math.min(50, Math.round(+v605.maxConn || 10)))),
                        "ports" in v605 && (v604.ports = Ht(v605.ports, [])),
                        "note" in v605 && (v604.note = String(v605.note || "").slice(0, 200)),
                        "operator" in v605 && (v604.operator = Jt(v605.operator)),
                        "fp" in v605 && (v604.fp = dt(v605.fp)),
                        "enabled" in v605 && (v604.enabled = !!v605.enabled));
                      try {
                        await lt(p469, p471);
                      } catch (e19) {
                        return ((p471.users[v603] = v606), g({ error: J(e19) }, 500));
                      }
                      return g({ ok: !0, user: v604 });
                    }
                    if ("DELETE" === p467.method) {
                      if (!p469.KV) return g({ error: v480 }, 400);
                      p471.users.splice(v603, 1);
                      try {
                        await lt(p469, p471);
                      } catch (e20) {
                        return g({ error: ((v490 = J), (v491 = e20), v490(v491)) }, 500);
                      }
                      try {
                        p469.KV && (E("d"), await p469.KV.delete(Ut(v604.uuid)));
                      } catch (e21) {
                        R(e21);
                      }
                      return (Ce(v604.uuid), g({ ok: !0 }));
                    }
                    if ("POST" === p467.method) {
                      if (!p469.KV) return g({ error: v480 }, 400);
                      let v607 = await F(p467),
                        v608 = (v607 && v607.action) || "";
                      const v609 = { error: "عملیات نامشخص" };
                      if ("toggle" === v608) v604.enabled = !1 === v604.enabled;
                      else if ("reset" === v608) {
                        Ce(v604.uuid);
                        try {
                          (E("w"), await p469.KV.put(Ut(v604.uuid), JSON.stringify({ up: 0, down: 0 })));
                        } catch (e22) {
                          R(e22);
                        }
                      } else if ("regen-uuid" === v608) v604.uuid = crypto.randomUUID();
                      else {
                        if ("regen-sub" !== v608) return g(v609, 400);
                        v604.subToken = pt(10);
                      }
                      try {
                        await lt(p469, p471);
                      } catch (e23) {
                        return g({ error: ((v488 = J), (v489 = e23), v488(v489)) }, 500);
                      }
                      return g({ ok: !0, user: v604 });
                    }
                  }
                  var v488,
                    v489,
                    v490,
                    v491,
                    v492,
                    v494,
                    v495,
                    v496,
                    v497,
                    v498,
                    v500,
                    v501,
                    v502,
                    v503,
                    v504,
                    v505,
                    v506,
                    v507,
                    v508,
                    v509;
                  if ("/api/userlinks" === v482 && "GET" === p467.method) {
                    let v610 = p468.searchParams.get("name") || "",
                      v611 = p471.users.find(function (p501) {
                        return p501.name === v610;
                      });
                    if (
                      (v611 ||
                        (v611 = (p471 = await I(p469, !0)).users.find(function (p502) {
                          return p502.name === v610;
                        })),
                      !v611)
                    )
                      return g({ error: "کاربر پیدا نشد" }, 404);
                    let v612 = Fe(v611, p470, p468.hostname).map(function (p503) {
                      {
                        let v613 = p503.indexOf("#");
                        return { name: v613 > 0 ? decodeURIComponent(p503.slice(f95(v613, 1))) : "config", uri: p503 };
                      }
                    });
                    return g({
                      name: v611.name,
                      uuid: v611.uuid,
                      links: v612,
                      subUrl: ((v498 = p468.origin), (v496 = v498 + "/sub?token="), (v497 = v611.subToken), v496 + v497),
                      webUrl: ((v494 = f95(p468.origin, "/sub?token=")), (v495 = v611.subToken), (v492 = v494 + v495), v492 + "&web=1"),
                    });
                  }
                  if ("/api/settings" === v482 && "POST" === p467.method) {
                    let v614 = (await F(p467)) || {};
                    if (
                      ["tlsPorts", "plainPorts", "telegram", "subToken"].some(function (p504) {
                        return p504 in v614;
                      })
                    )
                      return g({ error: "پورت‌ها، تلگرام و توکن اشتراک قفل هستند — فقط رمز، پروکسی‌ها و آی‌پی‌ها قابل تغییرند" }, 403);
                    if ("pass" in v614) {
                      if (!p469.KV) return g({ error: "تغییر رمز نیازمند اتصال KV است" }, 400);
                      let v615 = String(v614.pass || "").trim();
                      if (v615.length < 5 || v615.length > 64) return g({ error: "رمز باید ۵ تا ۶۴ کاراکتر باشد" }, 400);
                      try {
                        const v616 = { panelPass: v615 };
                        await W(p469, Object.assign({}, p470, v616));
                      } catch (e24) {
                        return g({ error: ((v504 = J), (v505 = e24), v504(v505)) }, 500);
                      }
                      return g({ ok: !0 });
                    }
                    if (Array.isArray(v614.proxyips) || Array.isArray(v614.addresses)) {
                      if (!p469.KV) return g({ error: v480 }, 400);
                      let v617 = Object.assign({}, p470);
                      (Array.isArray(v614.proxyips) && (v617.proxyips = se(v614.proxyips, 30)),
                        Array.isArray(v614.addresses) && (v617.addresses = se(v614.addresses, 30)));
                      try {
                        await W(p469, v617);
                      } catch (e25) {
                        return g({ error: ((v502 = J), (v503 = e25), v502(v503)) }, 500);
                      }
                      const v618 = { ok: !0 };
                      return ((v618.proxyips = v617.proxyips), (v618.addresses = v617.addresses), g(v618));
                    }
                    if ("theme" in v614) {
                      let v619 = Yt(v614.theme);
                      if (!v619) return g({ error: "تم نامعتبر است" }, 400);
                      if (((p470.theme = v619), p469.KV))
                        try {
                          await W(p469, p470);
                        } catch (e26) {
                          return g({ error: ((v500 = J), (v501 = e26), v500(v501)) }, 500);
                        }
                      return g({ ok: !0, theme: v619 });
                    }
                    return g({ error: "درخواست نامعتبر است" }, 400);
                  }
                  if ("/api/secret" === v482 && "POST" === p467.method) {
                    if (!p469.KV) return g({ error: "این عملیات نیازمند KV است" }, 400);
                    let v620 = await F(p467);
                    if ("pass" === v620.action) {
                      let v621 = String(v620.value || "").trim();
                      if (v621.length < 5 || v621.length > 64) return g({ error: "رمز باید ۵ تا ۶۴ کاراکتر باشد" }, 400);
                      try {
                        {
                          const v622 = { panelPass: v621 };
                          await W(p469, Object.assign({}, p470, v622));
                        }
                      } catch (e27) {
                        return g({ error: ((v506 = J), (v507 = e27), v506(v507)) }, 500);
                      }
                      return g({ ok: !0 });
                    }
                    return "subtoken" === v620.action
                      ? g({ error: "تغییر توکن اشتراک مدیر قفل شده است" }, 403)
                      : g({ error: "unknown action" }, 400);
                  }
                  if ("/api/geoip" === v482 && "POST" === p467.method) {
                    let v623 = await F(p467),
                      v624 = Array.isArray(v623.hosts) ? v623.hosts.map(Y).filter(Boolean).slice(0, 40) : [],
                      v625 = {};
                    return (
                      await Promise.all(
                        v624.map(async function (p505) {
                          v625[p505] = await (async function (p506) {
                            let v626 = String(p506 || "")
                              .toLowerCase()
                              .trim();
                            if (!v626) return { cc: "", fa: "", flag: "" };
                            let v627,
                              v628 = Ve.get(v626);
                            if (v628 && Date.now() - v628.t < 216e5) return v628.v;
                            try {
                              if (/^\d+\.\d+\.\d+\.\d+$/.test(v626)) v627 = await Ke(v626);
                              else {
                                let v629 = await (async function (p507) {
                                  try {
                                    {
                                      let v637 = (
                                        (
                                          await (
                                            await fetch(
                                              ((v635 = encodeURIComponent),
                                              (v636 = p507),
                                              (v634 = v635(v636)),
                                              (v631 = "https://1.1.1.1/dns-query?name=" + v634),
                                              v631 + "&type=A"),
                                              { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(4e3) },
                                            )
                                          ).json()
                                        ).Answer || []
                                      )
                                        .filter(function (p508) {
                                          return 1 === p508.type;
                                        })
                                        .map(function (p509) {
                                          return p509.data;
                                        });
                                      return v637.length ? v637[0] : "";
                                    }
                                  } catch {
                                    return "";
                                  }
                                  var v631, v634, v635, v636;
                                })(v626);
                                const v630 = { cc: "", fa: "", flag: "" };
                                v627 = v629 ? await Ke(v629) : v630;
                              }
                            } catch {
                              v627 = { cc: "", fa: "", flag: "" };
                            }
                            return (Ve.set(v626, { t: Date.now(), v: v627 }), v627);
                          })(p505);
                        }),
                      ),
                      g({ ok: !0, geo: v625 })
                    );
                  }
                  if ("/api/proxytest" === v482 && "POST" === p467.method) {
                    let v638 = me(Y((await F(p467)).proxyip));
                    if (!v638.h) return g({ error: "empty" }, 400);
                    let v639 = Date.now();
                    try {
                      {
                        const v640 = { hostname: v638.h, port: v638.p || 443 };
                        let v641 = Wa(v640);
                        await v641.opened;
                        try {
                          v641.close();
                        } catch {}
                        return g({ ok: !0, ms: ((v508 = Date.now()), (v509 = v639), v508 - v509) });
                      }
                    } catch (e28) {
                      return g({ ok: !1, err: String((e28 && e28.message) || e28) });
                    }
                  }
                  return g({ error: "not found" }, 404);
                })(p959, v1081, p960, v1110, v1111, p961)
              : "/" === v1081.pathname || "/panel" === v1081.pathname || "/index.html" === v1081.pathname
                ? (async function (p957) {
                    let v1073 = await ((Wt ||= crypto.subtle.digest("SHA-256", ft.encode(Ie)).then(function (p958) {
                        return '"' + ((v1078 = _t), (v1079 = new Uint8Array(p958)), v1078(v1079)).slice(0, 32) + '"';
                        var v1078, v1079;
                      })),
                      Wt),
                      v1074 = "public, max-age=120, must-revalidate",
                      v1075 = p957.headers.get("if-none-match");
                    return v1075 && v1075 === v1073
                      ? new Response(null, { status: 304, headers: { etag: v1073, "cache-control": v1074 } })
                      : new Response(Ie, {
                          headers: {
                            "content-type": "text/html; charset=utf-8",
                            "cache-control": v1074,
                            etag: v1073,
                            "x-frame-options": "DENY",
                            "referrer-policy": "no-referrer",
                          },
                        });
                  })(p959)
                : "/favicon.ico" === v1081.pathname
                  ? new Response(null, v1112)
                  : new Response("Not Found", v1113);
        }
      } catch (e40) {
        return (console.log("[god] fatal " + ((e40 && e40.message) || e40)), g({ error: "internal error" }, 500));
      }
      var p991, p992;
    },
  },
  JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };
function jout(obj, status) {
  return new Response(JSON.stringify(obj), { status: status || 200, headers: JSON_HEADERS });
}
async function kvGet(env2, key, dflt) {
  if (!env2 || !env2.KV) return dflt;
  try {
    const v2 = await env2.KV.get(key);
    return null == v2 ? dflt : JSON.parse(v2);
  } catch {
    return dflt;
  }
}
async function kvSet(env2, key, val) {
  if (!env2 || !env2.KV) return !1;
  try {
    return (await env2.KV.put(key, JSON.stringify(val)), !0);
  } catch {
    return !1;
  }
}
var _coreFetch = null,
  _coreCk = "",
  _coreCkAt = 0,
  _selfDay = "";
async function nodeCoreGet(env2, ctx, path) {
  try {
    const st2 = await kvGet(env2, "panel_settings", null);
    if (!st2 || !st2.panelPass || !_coreFetch) return null;
    const base = "https://node.internal",
      day = new Date().toISOString().slice(0, 10);
    _selfDay !== day && (_selfDay = day);
    for (let k = 0; k < 2; k++) {
      if (!_coreCk || Date.now() - _coreCkAt > 6e5 || k) {
        const lr = await _coreFetch(
          new Request(base + "/api/login", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ pass: st2.panelPass }),
          }),
          env2,
          ctx,
        );
        if (((_coreCk = (lr.headers.get("set-cookie") || "").split(";")[0]), (_coreCkAt = Date.now()), !_coreCk)) return null;
      }
      const r = await _coreFetch(new Request(base + path, { headers: { cookie: _coreCk } }), env2, ctx);
      if (401 !== r.status && 403 !== r.status) return r.ok ? await r.json() : null;
      _coreCk = "";
    }
  } catch {}
  return null;
}
var _als = null,
  _meterReady = !1;
function meterSize(d) {
  return null == d ? 0 : (d.byteLength ?? d.size ?? (d.length || 0));
}
function meterFlush(m, end) {
  const du = m.up - m.fu,
    dd = m.down - m.fd;
  if (!m.uuid || (!du && !dd && !end)) return;
  ((m.fu = m.up), (m.fd = m.down));
  const p = (async function (m, du, dd, end) {
    const env2 = m.env;
    if (
      !(await (async function (env2, uuid) {
        if (!_known.set || Date.now() - _known.at > 6e4) {
          const us = (await kvGet(env2, "panel_users", { users: [] })).users || [];
          _known = {
            at: Date.now(),
            set: new Set(
              us.map(function (u) {
                return u.uuid;
              }),
            ),
          };
        }
        return _known.set.has(uuid);
      })(env2, m.uuid))
    )
      return;
    let pu = 0,
      pd = 0;
    if (!_meterSeen[m.uuid]) {
      _meterSeen[m.uuid] = 1;
      const x = await kvGet(env2, "usage_" + m.uuid, null);
      x && ((pu = x.up || 0), (pd = x.down || 0));
    }
    try {
      const stub = env2.LiveCounter.get(env2.LiveCounter.idFromName("god-meter"));
      if (
        (
          await stub.fetch(
            "https://do/use/add?uuid=" +
              m.uuid +
              "&up=" +
              du +
              "&down=" +
              dd +
              "&c=" +
              m.id +
              "&end=" +
              (end ? 1 : 0) +
              "&pu=" +
              pu +
              "&pd=" +
              pd,
          )
        ).ok
      )
        return;
    } catch {}
    const k = "god_use_" + m.uuid,
      c = (await kvGet(env2, k, null)) || { up: 0, down: 0, pu: pu, pd: pd };
    ((c.up += du), (c.down += dd), await kvSet(env2, k, c));
  })(m, du, dd, end).catch(function () {});
  m.ctx && m.ctx.waitUntil && m.ctx.waitUntil(p);
}
var _meterSeen = {},
  _known = { at: 0, set: null };
async function nodeLiveUsers(env2, ctx) {
  const lu = await nodeCoreGet(env2, ctx, "/api/users"),
    live = {},
    usage = {},
    mt2 = await (async function (env2) {
      const out = {};
      try {
        const stub = env2.LiveCounter.get(env2.LiveCounter.idFromName("god-meter")),
          r = await stub.fetch("https://do/use/all"),
          j = await r.json();
        j && j.ok && Object.assign(out, j.use);
      } catch {}
      const us = (await kvGet(env2, "panel_users", { users: [] })).users || [];
      return (
        await Promise.all(
          us.map(async function (u) {
            if (out[u.uuid]) return;
            const c = await kvGet(env2, "god_use_" + u.uuid, null);
            c && (out[u.uuid] = { up: c.up + (c.pu || 0), down: c.down + (c.pd || 0), act: 0 });
          }),
        ),
        out
      );
    })(env2);
  lu &&
    Array.isArray(lu.users) &&
    lu.users.forEach(function (u) {
      live[u.uuid] = { up: u.up || 0, down: u.down || 0, conns: u.conns || 0, tunnels: u.tunnels || 0, maxConn: u.maxConn || 0 };
    });
  const pu = (await kvGet(env2, "panel_users", { users: [] })).users || [];
  return (
    await Promise.all(
      pu.map(async function (u) {
        let L2 = live[u.uuid];
        if (!L2) {
          const x = await kvGet(env2, "usage_" + u.uuid, null);
          L2 = live[u.uuid] = { up: (x && x.up) || 0, down: (x && x.down) || 0, conns: 0, tunnels: 0, maxConn: 0 };
        }
        const M = mt2[u.uuid];
        (M && ((L2.up = Math.max(L2.up, M.up)), (L2.down = Math.max(L2.down, M.down)), (L2.tunnels = Math.max(L2.tunnels, M.act))),
          (L2.conns = Math.max(L2.conns, L2.tunnels > 0 ? 1 : 0)),
          (usage[u.uuid] = { up: L2.up, down: L2.down, f: Date.now() }));
      }),
    ),
    { ok: !!lu || Object.keys(mt2).length > 0, live: live, usage: usage }
  );
}
async function nodeDayBytes(env2, live) {
  const today = new Date().toISOString().slice(0, 10),
    cur = {};
  let total = 0;
  Object.keys(live).forEach(function (k) {
    ((cur[k] = (live[k].up || 0) + (live[k].down || 0)), (total += cur[k]));
  });
  let g2 = await kvGet(env2, "god_day", null),
    dirty = !1;
  if ((!g2 || ("object" == typeof g2.base && g2.base) || (g2 = null), g2)) {
    if (g2.d !== today) {
      let t2 = 0;
      (Object.keys(cur).forEach(function (k) {
        t2 += Math.max(0, cur[k] - (g2.base[k] ?? cur[k]));
      }),
        g2.hist.push({ d: g2.d, bytes: t2 }),
        (g2.hist = g2.hist.slice(-14)),
        (g2.d = today),
        (g2.base = Object.assign({}, cur)),
        (dirty = !0));
    }
  } else ((g2 = { d: today, base: Object.assign({}, cur), hist: [] }), (dirty = !0));
  let t = 0;
  const per = {};
  return (
    Object.keys(cur).forEach(function (k) {
      (null == g2.base[k] && ((g2.base[k] = cur[k]), (dirty = !0)),
        cur[k] < g2.base[k] && ((g2.base[k] = cur[k]), (dirty = !0)),
        (per[k] = cur[k] - g2.base[k]),
        (t += per[k]));
    }),
    dirty && (await kvSet(env2, "god_day", g2)),
    { today: t, hist: g2.hist, total: total, perUser: per }
  );
}
!(function () {
  const _origFetch = sn.fetch;
  if ("function" != typeof _origFetch) return;
  let _godInit = !1,
    _nodeDay = "";
  const _realFetch = globalThis.fetch;
  ((globalThis.fetch = function (input, init) {
    return _realFetch.call(globalThis, input, init);
  }),
    (sn.fetch = async function (req, env2, ctx) {
      const nu = new URL(req.url);
      if (
        ((_coreFetch = _origFetch.bind(sn)),
        (env2.KV = (function (kv, d1, cfg) {
          if (!kv) return kv;
          kv.__godKvRaw && (kv = kv.__godKvRaw);
          const FLUSHMS = (cfg && cfg.flushMs) || 6e4,
            CACHEMS = (cfg && cfg.cacheMs) || 6e4,
            MAXPEND = (cfg && cfg.maxPend) || 40;
          if (d1 && !_godD1broken) {
            try {
              _godD1q.persistMs = (cfg && cfg.persistMs) || 6e4;
            } catch {}
            return (
              _godD1 || ((_godD1 = d1), (_godD1kv = kv)),
              _godD1Boot(),
              new Proxy(kv, {
                get: function (t, p) {
                  if ("__godKvRaw" === p) return kv;
                  if ("get" === p)
                    return function (key, opts) {
                      if (_godD1broken || "string" != typeof key) return t.get(key, opts);
                      const isU = 0 === key.indexOf("usage_");
                      if (!isU && "god_day" !== key && "panel_stats" !== key) {
                        try {
                          _accKV.r++;
                        } catch {}
                        return t.get(key, opts);
                      }
                      return (async function () {
                        try {
                          if ((await _godD1Boot(), _godD1broken)) return t.get(key, opts);
                          let raw = null;
                          if (void 0 !== _godD1pend[key]) raw = _godD1pend[key];
                          else {
                            const now = Date.now();
                            if (void 0 !== _godD1cache[key] && now - (_godD1cacheAt[key] || 0) < CACHEMS) raw = _godD1cache[key];
                            else {
                              let v = null;
                              if (isU) {
                                const r = await _godD1.prepare("SELECT up, down, f FROM usage WHERE uuid = ?1").bind(key.slice(6)).first();
                                r && (v = JSON.stringify({ up: r.up || 0, down: r.down || 0, f: r.f || 0 }));
                              } else {
                                const r = await _godD1.prepare("SELECT v FROM state WHERE k = ?1").bind(key).first();
                                r && (v = r.v);
                              }
                              if (null != v && ((_godD1cache[key] = v), (_godD1cacheAt[key] = Date.now()), isU))
                                try {
                                  const o = JSON.parse(v);
                                  _godD1flushed[key] = { up: Math.floor(Number(o.up) || 0), down: Math.floor(Number(o.down) || 0) };
                                } catch {}
                              raw = v;
                              try {
                                (_godD1QTick(), _godD1q.rowsRead++);
                              } catch {}
                            }
                          }
                          if (null == raw) return null;
                          if ("json" === opts)
                            try {
                              return JSON.parse(raw);
                            } catch {
                              return null;
                            }
                          return raw;
                        } catch {
                          try {
                            _accKV.r++;
                          } catch {}
                          return t.get(key, opts);
                        }
                      })();
                    };
                  if ("put" === p)
                    return function (key, val) {
                      if (_godD1broken || "string" != typeof key) return t.put(key, val);
                      if (0 !== key.indexOf("usage_") && "god_day" !== key && "panel_stats" !== key) {
                        try {
                          _accKV.w++;
                        } catch {}
                        return t.put(key, val);
                      }
                      try {
                        _godD1pend[key] = String(val);
                      } catch {
                        try {
                          _accKV.w++;
                        } catch {}
                        return t.put(key, val);
                      }
                      const now = Date.now();
                      return Object.keys(_godD1pend).length >= MAXPEND || now - _godD1lastFlush >= FLUSHMS
                        ? (function () {
                            if (_godD1flushing) return _godD1flushing;
                            const job = (async function () {
                              try {
                                try {
                                  await _godD1Boot();
                                } catch {}
                                _godD1lastFlush = Date.now();
                                const keys = Object.keys(_godD1pend),
                                  _accDelta13 = _accKV.r - _accKV.fr + (_accKV.w - _accKV.fw) + (_accKV.x - _accKV.fx);
                                if (!keys.length && !_accDelta13) return;
                                const stmts = [],
                                  done = [];
                                for (const key of keys) {
                                  const val = _godD1pend[key];
                                  if (0 === key.indexOf("usage_")) {
                                    let o = null;
                                    try {
                                      o = JSON.parse(val);
                                    } catch {}
                                    if (!o || "object" != typeof o) {
                                      done.push(key);
                                      continue;
                                    }
                                    const up = Math.max(0, Math.floor(Number(o.up) || 0)),
                                      down = Math.max(0, Math.floor(Number(o.down) || 0)),
                                      f = Math.floor(Number(o.f) || 0),
                                      base = _godD1flushed[key];
                                    if ((base && base.up, base && base.down, base)) {
                                      const eu = Math.max(up, base.up),
                                        ed = Math.max(down, base.down),
                                        adu = eu - base.up,
                                        add = ed - base.down;
                                      (adu || add) &&
                                        stmts.push(
                                          _godD1
                                            .prepare(
                                              "INSERT INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(uuid) DO UPDATE SET up = up + ?5, down = down + ?6, f = ?7",
                                            )
                                            .bind(key.slice(6), adu, add, f, adu, add, f),
                                        );
                                    } else
                                      stmts.push(
                                        _godD1
                                          .prepare(
                                            "INSERT INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(uuid) DO UPDATE SET up = ?2, down = ?3, f = ?4",
                                          )
                                          .bind(key.slice(6), up, down, f),
                                      );
                                    _godD1flushed[key] = { up: up, down: down };
                                  } else
                                    stmts.push(
                                      _godD1
                                        .prepare("INSERT INTO state (k, v) VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET v = ?2")
                                        .bind(key, val),
                                    );
                                  done.push(key);
                                }
                                try {
                                  _godD1QTick();
                                  const dr = Math.max(0, _godD1q.rowsRead - (_godD1q._fr || 0)),
                                    dw = stmts.length;
                                  ((dr > 0 || dw > 0 || !_godD1q._fp) &&
                                    ((_godD1q._fr = _godD1q.rowsRead),
                                    (_godD1q._fp = 1),
                                    stmts.push(
                                      _godD1
                                        .prepare(
                                          "INSERT INTO state (k, v) VALUES ('panel_d1stats', json_object('v',1,'d',?1,'rowsRead',?2,'rowsWritten',?3,'hist','[]')) ON CONFLICT(k) DO UPDATE SET v = CASE WHEN json_extract(state.v,'$.d') = ?1 THEN json_set(state.v,'$.rowsRead',CAST(json_extract(state.v,'$.rowsRead') AS INTEGER) + ?2,'$.rowsWritten',CAST(json_extract(state.v,'$.rowsWritten') AS INTEGER) + ?3) ELSE json_object('v',1,'d',?1,'rowsRead',?2,'rowsWritten',?3,'hist',json_insert(COALESCE(json_extract(state.v,'$.hist'),json_array()),'$[#]',json_object('d',json_extract(state.v,'$.d'),'rowsRead',json_extract(state.v,'$.rowsRead'),'rowsWritten',json_extract(state.v,'$.rowsWritten')))) END",
                                        )
                                        .bind(_godD1q.d || new Date().toISOString().slice(0, 10), dr, dw),
                                    )),
                                    (_godD1q.rowsWritten += dw));
                                } catch {}
                                try {
                                  const _t13n = new Date().toISOString().slice(0, 10),
                                    ar13 = Math.max(0, _accKV.r - _accKV.fr),
                                    aw13 = Math.max(0, _accKV.w - _accKV.fw),
                                    ax13 = Math.max(0, _accKV.x - _accKV.fx);
                                  (ar13 > 0 || aw13 > 0 || ax13 > 0) &&
                                    ((_accInflight = { r: ar13, w: aw13, x: ax13 }),
                                    stmts.push(
                                      _godD1
                                        .prepare(
                                          "INSERT INTO state (k, v) VALUES ('acc_kvops', json_object('v',1,'d',?1,'reads',?2,'writes',?3,'dels',?4)) ON CONFLICT(k) DO UPDATE SET v = CASE WHEN json_extract(state.v,'$.d') = ?1 THEN json_set(state.v,'$.reads',CAST(json_extract(state.v,'$.reads') AS INTEGER) + ?2,'$.writes',CAST(json_extract(state.v,'$.writes') AS INTEGER) + ?3,'$.dels',CAST(json_extract(state.v,'$.dels') AS INTEGER) + ?4) ELSE json_object('v',1,'d',?1,'reads',?2,'writes',?3,'dels',?4) END",
                                        )
                                        .bind(_t13n, ar13, aw13, ax13),
                                    ));
                                } catch {}
                                if (stmts.length)
                                  try {
                                    (await _godD1.batch(stmts),
                                      (_accKV.fr += _accInflight.r),
                                      (_accKV.fw += _accInflight.w),
                                      (_accKV.fx += _accInflight.x),
                                      (_accInflight = { r: 0, w: 0, x: 0 }));
                                  } catch {
                                    return void (_accInflight = { r: 0, w: 0, x: 0 });
                                  }
                                for (const key of done)
                                  ((_godD1cache[key] = _godD1pend[key]), (_godD1cacheAt[key] = Date.now()), delete _godD1pend[key]);
                              } catch {}
                            })();
                            return (
                              (_godD1flushing = job),
                              job.then(
                                function () {
                                  _godD1flushing === job && (_godD1flushing = null);
                                },
                                function () {
                                  _godD1flushing === job && (_godD1flushing = null);
                                },
                              ),
                              job
                            );
                          })().then(function () {})
                        : Promise.resolve();
                    };
                  if ("delete" === p)
                    return function (key) {
                      if (_godD1broken || "string" != typeof key || 0 !== key.indexOf("usage_")) {
                        try {
                          _accKV.x++;
                        } catch {}
                        return t.delete(key);
                      }
                      return (
                        delete _godD1pend[key],
                        delete _godD1cache[key],
                        delete _godD1flushed[key],
                        (async function () {
                          try {
                            if ((await _godD1Boot(), !_godD1broken)) {
                              await _godD1.prepare("DELETE FROM usage WHERE uuid = ?1").bind(key.slice(6)).run();
                              try {
                                (_godD1QTick(), _godD1q.rowsWritten++);
                              } catch {}
                            }
                          } catch {}
                          return t.delete(key);
                        })()
                      );
                    };
                  const v = t[p];
                  return "function" == typeof v ? v.bind(t) : v;
                },
              })
            );
          }
          const HOT = /^(usage_|god_use_|god_day$|panel_stats$)/;
          return new Proxy(kv, {
            get: function (t, p) {
              if ("__godKvRaw" === p) return kv;
              if ("put" === p)
                return function (key, val) {
                  try {
                    if ("string" == typeof key && HOT.test(key)) {
                      const now = Date.now();
                      if (now - (_kvHotLast[key] || 0) < 6e5) return ((_kvHotPend[key] = val), Promise.resolve());
                      ((_kvHotLast[key] = now), delete _kvHotPend[key]);
                    }
                  } catch {}
                  return t.put(key, val);
                };
              if ("get" === p)
                return function (key, opts) {
                  try {
                    if ("string" == typeof key && HOT.test(key) && void 0 !== _kvHotPend[key]) {
                      const v = _kvHotPend[key];
                      if ("json" === opts)
                        try {
                          return Promise.resolve(JSON.parse(v));
                        } catch {
                          return Promise.resolve(null);
                        }
                      return Promise.resolve(v);
                    }
                  } catch {}
                  return t.get(key, opts);
                };
              const v = t[p];
              return "function" == typeof v ? v.bind(t) : v;
            },
          });
        })(env2.KV, env2.D1, env2._godD1Cfg)),
        await (async function (env2) {
          const hex = function (n) {
            return Array.from(crypto.getRandomValues(new Uint8Array(n)))
              .map(function (x) {
                return x.toString(16).padStart(2, "0");
              })
              .join("");
          };
          if (!_godInit)
            try {
              if (await env2.KV.get("god_init")) return void (_godInit = !0);
              let st2 = await kvGet(env2, "panel_settings", null);
              if (!st2) {
                const rnd = Array.from(crypto.getRandomValues(new Uint8Array(12)))
                  .map(function (x) {
                    return x.toString(16).padStart(2, "0");
                  })
                  .join("");
                ((st2 = {
                  v: 2,
                  panelPass: hex(16),
                  subToken: rnd,
                  proxyips: [
                    "proxyip.nl.cmliussss.net",
                    "178.62.206.22",
                    "46.30.41.73",
                    "185.130.224.105",
                    "proxyip.cmliussss.net",
                    "proxyip.sg.cmliussss.net",
                  ],
                  addresses: [],
                  tlsPorts: [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084],
                  plainPorts: [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081],
                  telegram: "https://t.me/godp_panel",
                  theme: "gold",
                  pxSeed2: 0,
                  tgBot: "",
                  tgBotSecret: "",
                  tgBotHookToken: "",
                  tgBotUser: null,
                  tgBotUrl: "",
                  tgBotAdmin: 0,
                  updatedAt: Date.now(),
                }),
                  await kvSet(env2, "panel_settings", st2));
              }
              (await kvSet(env2, "panel_user", { name: hex(8) }), await env2.KV.put("god_init", "1"), (_godInit = !0));
            } catch {}
        })(env2),
        0 === nu.pathname.indexOf("/_my/api/node/"))
      )
        return (async function (req, env2, url, ctx) {
          try {
            return await (async function (req, env2, url, ctx) {
              if (
                !(function (a, b) {
                  if (((a = String(a || "")), (b = String(b || "")), a.length !== b.length)) return !1;
                  let r = 0;
                  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
                  return 0 === r;
                })(req.headers.get("authorization") || "", "Bearer " + env2.NODE_SECRET)
              )
                return jout({ ok: !1, error: "unauthorized" }, 401);
              const p = url.pathname;
              if ("/_my/api/node/ping" === p) return jout({ ok: !0, node: !0 });
              if ("/_my/api/node/sync" === p && "POST" === req.method) {
                const body = await (async function (req) {
                    try {
                      return await req.json();
                    } catch {
                      return {};
                    }
                  })(req),
                  incoming = Array.isArray(body.users) ? body.users : [],
                  inUsage = body.usage && "object" == typeof body.usage ? body.usage : {},
                  cur = await kvGet(env2, "panel_users", { users: [] }),
                  out = incoming.filter(function (u) {
                    return u && "string" == typeof u.uuid && u.uuid;
                  });
                let g2 = await kvGet(env2, "god_day", null),
                  gd = !1;
                if (
                  (!g2 || ("object" == typeof g2.base && g2.base) || (g2 = null),
                  await Promise.all(
                    out.map(async function (u) {
                      const x = inUsage[u.uuid],
                        have = await kvGet(env2, "usage_" + u.uuid, null);
                      (x &&
                        (!have || (x.up || 0) > (have.up || 0) || (x.down || 0) > (have.down || 0)) &&
                        (await kvSet(env2, "usage_" + u.uuid, x)),
                        g2 && null == g2.base[u.uuid] && ((g2.base[u.uuid] = x ? (x.up || 0) + (x.down || 0) : 0), (gd = !0)));
                    }),
                  ),
                  gd && (await kvSet(env2, "god_day", g2)),
                  await kvSet(env2, "panel_users", Object.assign({}, cur, { users: out })),
                  Array.isArray(body.proxyips) && body.proxyips.length)
                ) {
                  const pst = await kvGet(env2, "panel_settings", null);
                  if (pst && "object" == typeof pst && !Array.isArray(pst)) {
                    const pl = [];
                    (body.proxyips.forEach(function (x) {
                      const t = String(null == x ? "" : x).trim();
                      t && pl.indexOf(t) < 0 && pl.length < 30 && pl.push(t);
                    }),
                      JSON.stringify(pst.proxyips || []) !== JSON.stringify(pl) &&
                        ((pst.proxyips = pl), await kvSet(env2, "panel_settings", pst)));
                  }
                }
                return jout({ ok: !0, count: out.length });
              }
              if ("/_my/api/node/stats" === p) {
                const q = url.searchParams.get("uuid"),
                  L2 = await nodeLiveUsers(env2, ctx);
                if (q) {
                  if (
                    !((await kvGet(env2, "panel_users", { users: [] })).users || []).some(function (u) {
                      return u.uuid === q;
                    })
                  )
                    return jout({ ok: !0, live: {}, usage: {} });
                  const o = { ok: !0, live: {}, usage: {} };
                  if (L2.live[q]) ((o.live[q] = L2.live[q]), (o.usage[q] = L2.usage[q]));
                  else {
                    const x = await kvGet(env2, "usage_" + q, null);
                    x && ((o.usage[q] = x), (o.live[q] = { up: x.up || 0, down: x.down || 0, conns: 0, tunnels: 0, maxConn: 0 }));
                  }
                  return jout(o);
                }
                const st2 = await nodeCoreGet(env2, ctx, "/api/stats"),
                  used = (st2 && st2.requests && st2.requests.used) || 0,
                  hist = ((st2 && st2.history) || []).map(function (h) {
                    return { d: h.d, req: h.req };
                  });
                let _kvs = await kvGet(env2, "panel_stats", null);
                try {
                  const _accrow = await env2.D1.prepare("SELECT v FROM state WHERE k = ?1").bind("acc_kvops").first(),
                    _ao = _accrow && _accrow.v ? JSON.parse(_accrow.v) : null,
                    _t13n = new Date().toISOString().slice(0, 10),
                    _ai = _ao && _ao.d === _t13n ? _ao : { d: _t13n, reads: 0, writes: 0, dels: 0 },
                    _live13 = {
                      r: Math.max(0, _accKV.r - _accKV.fr - _accInflight.r),
                      w: Math.max(0, _accKV.w - _accKV.fw - _accInflight.w),
                      x: Math.max(0, _accKV.x - _accKV.fx - _accInflight.x),
                    };
                  ((_kvs && "object" == typeof _kvs) || (_kvs = { v: 1, d: _t13n, req: 0, hist: [] }),
                    (_kvs.reads = (_ai.reads || 0) + _live13.r),
                    (_kvs.writes = (_ai.writes || 0) + _live13.w),
                    (_kvs.dels = (_ai.dels || 0) + _live13.x),
                    (_kvs.acc = "real"));
                } catch {}
                let _d1s = null;
                try {
                  if (env2.D1) {
                    const r1 = await env2.D1.prepare(
                        "SELECT COUNT(*) AS n, COALESCE(SUM(up),0) AS tu, COALESCE(SUM(down),0) AS td FROM usage",
                      ).first(),
                      r2 = await env2.D1.prepare("SELECT COUNT(*) AS n FROM state").first();
                    await _godD1Boot();
                    let _qs = null;
                    try {
                      const _qr = await env2.D1.prepare("SELECT v FROM state WHERE k = ?1").bind("panel_d1stats").first();
                      _qs = _qr ? JSON.parse(_qr.v) : null;
                    } catch {}
                    if (!_qs)
                      try {
                        (_godD1QTick(), (_qs = { rowsRead: _godD1q.rowsRead, rowsWritten: _godD1q.rowsWritten, hist: _godD1q.hist }));
                      } catch {
                        _qs = null;
                      }
                    _d1s = {
                      ok: !0,
                      usageRows: (r1 && r1.n) || 0,
                      totalUp: (r1 && r1.tu) || 0,
                      totalDown: (r1 && r1.td) || 0,
                      stateRows: (r2 && r2.n) || 0,
                      today: { rowsRead: (_qs && _qs.rowsRead) || 0, rowsWritten: (_qs && _qs.rowsWritten) || 0 },
                      readLimit: 5e6,
                      writeLimit: 1e5,
                      resetInMs: _godD1QReset(),
                      hist: _qs && Array.isArray(_qs.hist) ? _qs.hist.slice(-7) : [],
                    };
                  }
                } catch {}
                return jout({
                  ok: L2.ok,
                  usage: L2.usage,
                  live: L2.live,
                  requests: used,
                  history: hist,
                  bytes: await nodeDayBytes(env2, L2.live),
                  kvstats: _kvs || null,
                  d1stats: _d1s,
                });
              }
              return jout({ ok: !1, error: "not found" }, 404);
            })(req, env2, url, ctx);
          } catch (e) {
            return jout({ ok: !1, error: "خطای نود: " + String((e && e.message) || e) }, 500);
          }
        })(req, env2, nu, ctx);
      const day = new Date().toISOString().slice(0, 10);
      if (
        (_nodeDay !== day &&
          ((_nodeDay = day),
          ctx.waitUntil(
            nodeLiveUsers(env2, ctx)
              .then(function (L2) {
                return L2.ok ? nodeDayBytes(env2, L2.live) : null;
              })
              .catch(function () {}),
          )),
        "websocket" === (req.headers.get("Upgrade") || "").toLowerCase())
      ) {
        await (async function () {
          if (_meterReady) return;
          _meterReady = !0;
          try {
            const m = await import("node:async_hooks");
            _als = new m.AsyncLocalStorage();
          } catch {
            _als = null;
          }
          const Orig = globalThis.WebSocketPair;
          "function" == typeof Orig &&
            (globalThis.WebSocketPair = function () {
              const pair = new Orig();
              try {
                !(function (server, st2) {
                  if (!st2 || !st2.env) return;
                  const m = {
                      uuid: st2.uuid || "",
                      up: st2.early || 0,
                      down: 0,
                      fu: 0,
                      fd: 0,
                      id: Math.random().toString(36).slice(2, 10),
                      first: !0,
                      env: st2.env,
                      ctx: st2.ctx,
                      tm: 0,
                    },
                    aEL = server.addEventListener.bind(server);
                  server.addEventListener = function (t, f, o) {
                    return aEL(
                      t,
                      "message" === t && "function" == typeof f
                        ? function (ev) {
                            try {
                              const d = ev && ev.data;
                              if (((m.up += meterSize(d)), m.first && ((m.first = !1), !m.uuid && d && d.byteLength >= 17))) {
                                const u8 =
                                  d instanceof ArrayBuffer ? new Uint8Array(d) : new Uint8Array(d.buffer, d.byteOffset, d.byteLength);
                                if (0 === u8[0]) {
                                  let x = "";
                                  for (let i = 1; i <= 16; i++) x += u8[i].toString(16).padStart(2, "0");
                                  m.uuid =
                                    x.slice(0, 8) +
                                    "-" +
                                    x.slice(8, 12) +
                                    "-" +
                                    x.slice(12, 16) +
                                    "-" +
                                    x.slice(16, 20) +
                                    "-" +
                                    x.slice(20);
                                }
                              }
                            } catch {}
                            return (m.up + m.down - m.fu - m.fd > 2097152 && meterFlush(m, !1), f.apply(this, arguments));
                          }
                        : f,
                      o,
                    );
                  };
                  const snd = server.send.bind(server);
                  server.send = function (d) {
                    try {
                      ((m.down += meterSize(d)), m.up + m.down - m.fu - m.fd > 2097152 && meterFlush(m, !1));
                    } catch {}
                    return snd(d);
                  };
                  const fin = function () {
                    (m.tm && (clearInterval(m.tm), (m.tm = 0)), meterFlush(m, !0));
                  };
                  (aEL("close", fin),
                    aEL("error", fin),
                    (m.tm = setInterval(function () {
                      meterFlush(m, !1);
                    }, 3e4)));
                })(pair[1], _als && _als.getStore ? _als.getStore() : null);
              } catch {}
              return pair;
            });
        })();
        const self = this;
        return (
          (store = (function (req, env2, ctx) {
            let uuid = "",
              early = 0;
            try {
              const h = req.headers.get("sec-websocket-protocol");
              if (h) {
                let b = h.split(",")[0].trim().replace(/-/g, "+").replace(/_/g, "/");
                for (; b.length % 4;) b += "=";
                const bin = atob(b);
                if (((early = bin.length), bin.length >= 17 && 0 === bin.charCodeAt(0))) {
                  let x = "";
                  for (let i = 1; i <= 16; i++) x += bin.charCodeAt(i).toString(16).padStart(2, "0");
                  uuid = x.slice(0, 8) + "-" + x.slice(8, 12) + "-" + x.slice(12, 16) + "-" + x.slice(16, 20) + "-" + x.slice(20);
                }
              }
            } catch {}
            return { uuid: uuid, early: early, env: env2, ctx: ctx };
          })(req, env2, ctx)),
          (fn = function () {
            return _origFetch.call(self, req, env2, ctx);
          }),
          _als ? _als.run(store, fn) : fn()
        );
      }
      var store, fn;
      return new Response("Not Found", { status: 404, headers: { "content-type": "text/plain" } });
    }));
})();
var LiveCounter = class {
  constructor(state, env2) {
    ((this.state = state), (this.env = env2), (this.tokens = new Map()), (this.ips = new Map()));
  }
  janitor() {
    const now = Date.now();
    for (const [k, v2] of this.tokens) v2.exp < now && this.tokens.delete(k);
    for (const [uu, m] of this.ips) {
      for (const [ip, t] of m) now - t > 95e3 && m.delete(ip);
      m.size || this.ips.delete(uu);
    }
  }
  async useOp(op, url, uuid, rj) {
    this.useD || ((this.useD = (await this.state.storage.get("use")) || {}), (this.useAct = new Map()));
    const now = Date.now(),
      q = url.searchParams;
    if ("/use/add" === op) {
      if (!uuid) return rj({ ok: !1 }, 400);
      let r = this.useD[uuid];
      (r || (r = this.useD[uuid] = { up: 0, down: 0, pu: +q.get("pu") || 0, pd: +q.get("pd") || 0 }),
        (r.up += Math.max(0, +q.get("up") || 0)),
        (r.down += Math.max(0, +q.get("down") || 0)));
      let a = this.useAct.get(uuid);
      a || ((a = new Map()), this.useAct.set(uuid, a));
      const c = q.get("c") || "";
      return ("1" === q.get("end") ? a.delete(c) : a.set(c, now), await this.state.storage.put("use", this.useD), rj({ ok: !0 }));
    }
    if ("/use/all" === op) {
      const out = {};
      for (const k of Object.keys(this.useD)) {
        const r = this.useD[k];
        let n = 0;
        const a = this.useAct.get(k);
        if (a) for (const [c, t] of a) now - t > 9e4 ? a.delete(c) : n++;
        out[k] = { up: r.up + r.pu, down: r.down + r.pd, act: n };
      }
      return rj({ ok: !0, use: out });
    }
    return "/use/reset" === op
      ? (uuid ? delete this.useD[uuid] : (this.useD = {}), await this.state.storage.put("use", this.useD), rj({ ok: !0 }))
      : rj({ ok: !1 }, 404);
  }
  ipMark(uuid, ip) {
    if (!ip) return;
    let m = this.ips.get(uuid);
    if ((m || ((m = new Map()), this.ips.set(uuid, m)), !m.has(ip) && m.size >= 64)) {
      let old = null,
        ot2 = 1 / 0;
      for (const [k, t] of m) t < ot2 && ((ot2 = t), (old = k));
      old && m.delete(old);
    }
    m.set(ip, Date.now());
  }
  people(uuid) {
    const m = this.ips.get(uuid);
    if (!m) return 0;
    const now = Date.now();
    let n = 0;
    for (const t of m.values()) now - t <= 95e3 && n++;
    return n;
  }
  count(uuid) {
    let n = 0;
    for (const v2 of this.tokens.values()) v2.uuid === uuid && n++;
    return n;
  }
  async fetch(req) {
    let url;
    try {
      url = new URL(req.url);
    } catch {
      return new Response('{"error":"bad request"}', { status: 400, headers: { "content-type": "application/json" } });
    }
    const op = url.pathname,
      uuid = (url.searchParams.get("uuid") || "").slice(0, 80),
      ip = (url.searchParams.get("ip") || "").slice(0, 64),
      rj = function (o, s) {
        return new Response(JSON.stringify(o), { status: s || 200, headers: { "content-type": "application/json" } });
      };
    if ("/acquire" === op) {
      (Math.max(1, Math.min(50, +url.searchParams.get("max") || 5)),
        Math.max(30, Math.min(200, +url.searchParams.get("tmax") || 40)),
        this.janitor());
      const n = this.count(uuid),
        tok =
          (!!ip && !!this.ips.get(uuid) && this.ips.get(uuid).has(ip),
          uuid.slice(0, 8) + "." + Date.now().toString(36) + "." + Math.random().toString(36).slice(2, 10));
      return (
        this.tokens.set(tok, { uuid: uuid, exp: Date.now() + 95e3 }),
        ip && this.ipMark(uuid, ip),
        rj({ ok: !0, token: tok, count: n + 1, people: this.people(uuid) })
      );
    }
    if ("/touch" === op) {
      const tok = url.searchParams.get("token") || "",
        t = this.tokens.get(tok);
      return (t && ((t.exp = Date.now() + 95e3), ip && this.ipMark(t.uuid, ip)), rj({ ok: !0, live: !!t }));
    }
    if ("/release" === op) return (this.tokens.delete(url.searchParams.get("token") || ""), rj({ ok: !0 }));
    if (0 === op.indexOf("/use/")) return await this.useOp(op, url, uuid, rj);
    if ("/snapshot" === op) return (this.janitor(), rj({ c: {}, p: {} }));
    if ("/reset" === op) {
      if (uuid) {
        for (const [k, v2] of this.tokens) v2.uuid === uuid && this.tokens.delete(k);
        const m = this.ips.get(uuid);
        m && m.clear();
      } else (this.tokens.clear(), this.ips.clear());
      return rj({ ok: !0 });
    }
    return rj({ error: "not found" }, 404);
  }
};
export { LiveCounter, sn as default };
