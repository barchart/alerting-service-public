(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all3) => {
    for (var name in all3)
      __defProp(target, name, { get: all3[name], enumerable: true });
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/bind.js
  function bind(fn2, thisArg) {
    return function wrap() {
      return fn2.apply(thisArg, arguments);
    };
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/utils.js
  var { toString } = Object.prototype;
  var { getPrototypeOf } = Object;
  var { iterator, toStringTag } = Symbol;
  var hasOwnProperty = (({ hasOwnProperty: hasOwnProperty2 }) => (obj, prop) => hasOwnProperty2.call(obj, prop))(Object.prototype);
  var isUnsafeObjectKey = (prop) => typeof prop === "string" && (prop === "__proto__" || prop === "constructor" || prop === "prototype");
  var isPrototypeBoundary = (obj, prototype2, source) => obj === Object.prototype || !source && prototype2 === null;
  var isSafeAndFullyMutable = (obj) => {
    if (!Object.isExtensible(obj)) {
      return false;
    }
    const props = Object.getOwnPropertyNames(obj);
    if (Object.getOwnPropertySymbols) {
      props.push(...Object.getOwnPropertySymbols(obj));
    }
    return props.every((prop) => {
      if (isUnsafeObjectKey(prop)) {
        return false;
      }
      const descriptor = Object.getOwnPropertyDescriptor(obj, prop);
      return !!descriptor && descriptor.configurable && descriptor.writable === true;
    });
  };
  var hasOwnInPrototypeChain = (thing, prop) => {
    let obj = thing;
    const seen = [];
    while (obj != null) {
      if (seen.indexOf(obj) !== -1) {
        return false;
      }
      seen.push(obj);
      const prototype2 = getPrototypeOf(obj);
      if (isPrototypeBoundary(obj, prototype2, obj === thing)) {
        return false;
      }
      if (hasOwnProperty(obj, prop)) {
        return true;
      }
      obj = prototype2;
    }
    return false;
  };
  var getSafeProp = (obj, prop) => obj != null && hasOwnInPrototypeChain(obj, prop) ? obj[prop] : void 0;
  var toSafeFlatObject = (thing) => {
    if (thing == null || typeof thing !== "object" && typeof thing !== "function") {
      return thing;
    }
    const sourcePrototype = getPrototypeOf(thing);
    if (sourcePrototype === null && isSafeAndFullyMutable(thing)) {
      return thing;
    }
    const result = /* @__PURE__ */ Object.create(null);
    const merged = /* @__PURE__ */ Object.create(null);
    const seen = [];
    let current = thing;
    while (current != null) {
      if (seen.indexOf(current) !== -1) {
        break;
      }
      seen.push(current);
      const prototype2 = current === thing ? sourcePrototype : getPrototypeOf(current);
      if (isPrototypeBoundary(current, prototype2, current === thing)) {
        break;
      }
      const props = Object.getOwnPropertyNames(current);
      if (Object.getOwnPropertySymbols) {
        props.push(...Object.getOwnPropertySymbols(current));
      }
      for (const prop of props) {
        if (isUnsafeObjectKey(prop)) {
          continue;
        }
        if (!hasOwnProperty(merged, prop)) {
          result[prop] = thing[prop];
          merged[prop] = true;
        }
      }
      current = prototype2;
    }
    return result;
  };
  var kindOf = /* @__PURE__ */ ((cache) => (thing) => {
    const str = toString.call(thing);
    return cache[str] || (cache[str] = str.slice(8, -1).toLowerCase());
  })(/* @__PURE__ */ Object.create(null));
  var kindOfTest = (type) => {
    type = type.toLowerCase();
    return (thing) => kindOf(thing) === type;
  };
  var typeOfTest = (type) => (thing) => typeof thing === type;
  var { isArray } = Array;
  var isUndefined = typeOfTest("undefined");
  function isBuffer(val) {
    return val !== null && !isUndefined(val) && val.constructor !== null && !isUndefined(val.constructor) && isFunction(val.constructor.isBuffer) && val.constructor.isBuffer(val);
  }
  var isArrayBuffer = kindOfTest("ArrayBuffer");
  function isArrayBufferView(val) {
    let result;
    if (typeof ArrayBuffer !== "undefined" && ArrayBuffer.isView) {
      result = ArrayBuffer.isView(val);
    } else {
      result = val && val.buffer && isArrayBuffer(val.buffer);
    }
    return result;
  }
  var isString = typeOfTest("string");
  var isFunction = typeOfTest("function");
  var isNumber = typeOfTest("number");
  var isObject = (thing) => thing !== null && typeof thing === "object";
  var isBoolean = (thing) => thing === true || thing === false;
  var isPlainObject = (val) => {
    if (!isObject(val)) {
      return false;
    }
    const prototype2 = getPrototypeOf(val);
    return (prototype2 === null || prototype2 === Object.prototype || getPrototypeOf(prototype2) === null) && // Treat own Symbol.toStringTag or Symbol.iterator members as evidence the
    // value is tagged/iterable, ignoring members reachable only through shared
    // or terminal prototype boundaries. This is exactly what
    // hasOwnInPrototypeChain(val, prop) computes here: every prototype admitted
    // above (null, Object.prototype, or a terminal null-prototype template) is
    // a boundary, so the walk never inspects anything but `val`'s own members,
    // and stops before even those when `val` is itself the boundary
    // Object.prototype. Checking that inline avoids allocating the walker's
    // `seen` list twice per call on the mergeConfig / merge hot path.
    (isPrototypeBoundary(val, prototype2, true) || !hasOwnProperty(val, toStringTag) && !hasOwnProperty(val, iterator));
  };
  var isEmptyObject = (val) => {
    if (!isObject(val) || isBuffer(val)) {
      return false;
    }
    try {
      return Object.keys(val).length === 0 && Object.getPrototypeOf(val) === Object.prototype;
    } catch (e) {
      return false;
    }
  };
  var isDate = kindOfTest("Date");
  var isFile = kindOfTest("File");
  var isReactNativeBlob = (value) => {
    return !!(value && typeof value.uri !== "undefined");
  };
  var isReactNative = (formData) => formData && typeof formData.getParts !== "undefined";
  var isBlob = kindOfTest("Blob");
  var isFileList = kindOfTest("FileList");
  var isSet = kindOfTest("Set");
  var isStream = (val) => isObject(val) && isFunction(val.pipe);
  function getGlobal() {
    if (typeof globalThis !== "undefined") return globalThis;
    if (typeof self !== "undefined") return self;
    if (typeof window !== "undefined") return window;
    if (typeof global !== "undefined") return global;
    return {};
  }
  var G = getGlobal();
  var FormDataCtor = typeof G.FormData !== "undefined" ? G.FormData : void 0;
  var isFormData = (thing) => {
    if (!thing) return false;
    if (FormDataCtor && thing instanceof FormDataCtor) return true;
    const proto = getPrototypeOf(thing);
    if (!proto || proto === Object.prototype) return false;
    if (!isFunction(thing.append)) return false;
    const kind = kindOf(thing);
    return kind === "formdata" || // detect form-data instance
    kind === "object" && isFunction(thing.toString) && thing.toString() === "[object FormData]";
  };
  var isURLSearchParams = kindOfTest("URLSearchParams");
  var [isReadableStream, isRequest, isResponse, isHeaders] = [
    "ReadableStream",
    "Request",
    "Response",
    "Headers"
  ].map(kindOfTest);
  var trim = (str) => {
    return str.trim ? str.trim() : str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
  };
  function forEach(obj, fn2, { allOwnKeys = false } = {}) {
    if (obj === null || typeof obj === "undefined") {
      return;
    }
    let i;
    let l;
    if (typeof obj !== "object") {
      obj = [obj];
    }
    if (isArray(obj)) {
      for (i = 0, l = obj.length; i < l; i++) {
        fn2.call(null, obj[i], i, obj);
      }
    } else {
      if (isBuffer(obj)) {
        return;
      }
      const keys2 = allOwnKeys ? Object.getOwnPropertyNames(obj) : Object.keys(obj);
      const len = keys2.length;
      let key;
      for (i = 0; i < len; i++) {
        key = keys2[i];
        fn2.call(null, obj[key], key, obj);
      }
    }
  }
  function findKey(obj, key) {
    if (isBuffer(obj)) {
      return null;
    }
    key = key.toLowerCase();
    const keys2 = Object.keys(obj);
    let i = keys2.length;
    let _key;
    while (i-- > 0) {
      _key = keys2[i];
      if (key === _key.toLowerCase()) {
        return _key;
      }
    }
    return null;
  }
  var _global = (() => {
    if (typeof globalThis !== "undefined") return globalThis;
    return typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : global;
  })();
  var isContextDefined = (context) => !isUndefined(context) && context !== _global;
  function merge(...objs) {
    const { caseless, skipUndefined } = isContextDefined(this) && this || {};
    const result = {};
    const lowerCaseKeys = caseless ? /* @__PURE__ */ Object.create(null) : null;
    const assignValue = (val, key) => {
      if (key === "__proto__" || key === "constructor" || key === "prototype") {
        return;
      }
      let targetKey = key;
      if (lowerCaseKeys && typeof key === "string") {
        const lowerKey = key.toLowerCase();
        const knownKey = lowerCaseKeys[lowerKey];
        if (knownKey !== void 0 && hasOwnProperty(result, knownKey)) {
          targetKey = knownKey;
        } else {
          lowerCaseKeys[lowerKey] = key;
        }
      }
      const existing = hasOwnProperty(result, targetKey) ? result[targetKey] : void 0;
      if (isPlainObject(existing) && isPlainObject(val)) {
        result[targetKey] = merge(existing, val);
      } else if (isPlainObject(val)) {
        result[targetKey] = merge({}, val);
      } else if (isArray(val)) {
        result[targetKey] = val.slice();
      } else if (!skipUndefined || !isUndefined(val)) {
        result[targetKey] = val;
      }
    };
    for (let i = 0, l = objs.length; i < l; i++) {
      const source = objs[i];
      if (!source || isBuffer(source)) {
        continue;
      }
      forEach(source, assignValue);
      if (typeof source !== "object" || isArray(source) || !Object.getOwnPropertySymbols) {
        continue;
      }
      const symbols = Object.getOwnPropertySymbols(source);
      for (let j = 0; j < symbols.length; j++) {
        const symbol = symbols[j];
        if (propertyIsEnumerable.call(source, symbol)) {
          assignValue(source[symbol], symbol);
        }
      }
    }
    return result;
  }
  var extend = (a, b, thisArg, { allOwnKeys } = {}) => {
    forEach(
      b,
      (val, key) => {
        if (thisArg && isFunction(val)) {
          Object.defineProperty(a, key, {
            // Null-proto descriptor so a polluted Object.prototype.get cannot
            // hijack defineProperty's accessor-vs-data resolution.
            __proto__: null,
            value: bind(val, thisArg),
            writable: true,
            enumerable: true,
            configurable: true
          });
        } else {
          Object.defineProperty(a, key, {
            __proto__: null,
            value: val,
            writable: true,
            enumerable: true,
            configurable: true
          });
        }
      },
      { allOwnKeys }
    );
    return a;
  };
  var stripBOM = (content) => {
    if (content.charCodeAt(0) === 65279) {
      content = content.slice(1);
    }
    return content;
  };
  var inherits = (constructor, superConstructor, props, descriptors) => {
    constructor.prototype = Object.create(superConstructor.prototype, descriptors);
    Object.defineProperty(constructor.prototype, "constructor", {
      __proto__: null,
      value: constructor,
      writable: true,
      enumerable: false,
      configurable: true
    });
    Object.defineProperty(constructor, "super", {
      __proto__: null,
      value: superConstructor.prototype
    });
    props && Object.assign(constructor.prototype, props);
  };
  var toFlatObject = (sourceObj, destObj, filter2, propFilter) => {
    let props;
    let i;
    let prop;
    const merged = {};
    destObj = destObj || {};
    if (sourceObj == null) return destObj;
    do {
      props = Object.getOwnPropertyNames(sourceObj);
      i = props.length;
      while (i-- > 0) {
        prop = props[i];
        if ((!propFilter || propFilter(prop, sourceObj, destObj)) && !merged[prop]) {
          destObj[prop] = sourceObj[prop];
          merged[prop] = true;
        }
      }
      sourceObj = filter2 !== false && getPrototypeOf(sourceObj);
    } while (sourceObj && (!filter2 || filter2(sourceObj, destObj)) && sourceObj !== Object.prototype);
    return destObj;
  };
  var endsWith = (str, searchString, position) => {
    str = String(str);
    if (position === void 0 || position > str.length) {
      position = str.length;
    }
    position -= searchString.length;
    const lastIndex = str.indexOf(searchString, position);
    return lastIndex !== -1 && lastIndex === position;
  };
  var toArray = (thing) => {
    if (!thing) return null;
    if (isArray(thing)) return thing;
    let i = thing.length;
    if (!Number.isSafeInteger(i) || i < 0 || i > 4294967295) return null;
    const indexes = /* @__PURE__ */ new Set();
    const seen = /* @__PURE__ */ new Set();
    let source = thing;
    while (source != null && indexes.size < i) {
      if (seen.has(source)) return null;
      seen.add(source);
      const prototype2 = getPrototypeOf(source);
      if (isPrototypeBoundary(source, prototype2, source === thing)) break;
      Object.getOwnPropertyNames(source).forEach((key) => {
        const index = +key;
        if (Number.isInteger(index) && index >= 0 && index < i && String(index) === key && hasOwnProperty(source, key)) {
          indexes.add(index);
        }
      });
      source = prototype2;
    }
    if (indexes.size !== i) return null;
    const arr = new Array(i);
    while (i-- > 0) {
      arr[i] = thing[i];
    }
    return arr;
  };
  var isTypedArray = /* @__PURE__ */ ((TypedArray) => {
    return (thing) => {
      return TypedArray && thing instanceof TypedArray;
    };
  })(typeof Uint8Array !== "undefined" && getPrototypeOf(Uint8Array));
  var forEachEntry = (obj, fn2) => {
    const generator = obj && obj[iterator];
    const _iterator = generator.call(obj);
    let result;
    while ((result = _iterator.next()) && !result.done) {
      const pair = result.value;
      fn2.call(obj, pair[0], pair[1]);
    }
  };
  var matchAll = (regExp, str) => {
    let matches;
    const arr = [];
    while ((matches = regExp.exec(str)) !== null) {
      arr.push(matches);
    }
    return arr;
  };
  var isHTMLForm = kindOfTest("HTMLFormElement");
  var toCamelCase = (str) => {
    return str.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function replacer(m, p1, p2) {
      return p1.toUpperCase() + p2;
    });
  };
  var { propertyIsEnumerable } = Object.prototype;
  var isRegExp = kindOfTest("RegExp");
  var reduceDescriptors = (obj, reducer) => {
    const descriptors = Object.getOwnPropertyDescriptors(obj);
    const reducedDescriptors = {};
    forEach(descriptors, (descriptor, name) => {
      let ret;
      if ((ret = reducer(descriptor, name, obj)) !== false) {
        reducedDescriptors[name] = ret || descriptor;
      }
    });
    Object.defineProperties(obj, reducedDescriptors);
  };
  var freezeMethods = (obj) => {
    reduceDescriptors(obj, (descriptor, name) => {
      if (isFunction(obj) && ["arguments", "caller", "callee"].includes(name)) {
        return false;
      }
      const value = obj[name];
      if (!isFunction(value)) return;
      descriptor.enumerable = false;
      if ("writable" in descriptor) {
        descriptor.writable = false;
        return;
      }
      if (!descriptor.set) {
        descriptor.set = () => {
          throw Error("Can not rewrite read-only method '" + name + "'");
        };
      }
    });
  };
  var toObjectSet = (arrayOrString, delimiter) => {
    const obj = {};
    const define = (arr) => {
      arr.forEach((value) => {
        obj[value] = true;
      });
    };
    isArray(arrayOrString) ? define(arrayOrString) : define(String(arrayOrString).split(delimiter));
    return obj;
  };
  var noop = () => {
  };
  var toFiniteNumber = (value, defaultValue) => {
    return value != null && Number.isFinite(value = +value) ? value : defaultValue;
  };
  function isSpecCompliantForm(thing) {
    return !!(thing && isFunction(thing.append) && thing[toStringTag] === "FormData" && thing[iterator]);
  }
  var toJSONObject = (obj) => {
    const visited = /* @__PURE__ */ new WeakSet();
    const visit = (source) => {
      if (isObject(source)) {
        if (visited.has(source)) {
          return;
        }
        if (isBuffer(source)) {
          return source;
        }
        if (!("toJSON" in source)) {
          visited.add(source);
          let target;
          if (isSet(source)) {
            target = [];
            for (const value of source) {
              const reducedValue = visit(value);
              !isUndefined(reducedValue) && target.push(reducedValue);
            }
          } else {
            target = isArray(source) ? [] : {};
            forEach(source, (value, key) => {
              const reducedValue = visit(value);
              !isUndefined(reducedValue) && (target[key] = reducedValue);
            });
          }
          visited.delete(source);
          return target;
        }
      }
      return source;
    };
    return visit(obj);
  };
  var isAsyncFn = kindOfTest("AsyncFunction");
  var isThenable = (thing) => thing && (isObject(thing) || isFunction(thing)) && isFunction(thing.then) && isFunction(thing.catch);
  var _setImmediate = ((setImmediateSupported, postMessageSupported) => {
    if (setImmediateSupported) {
      return setImmediate;
    }
    return postMessageSupported ? ((token, callbacks) => {
      _global.addEventListener(
        "message",
        ({ source, data }) => {
          if (source === _global && data === token) {
            callbacks.length && callbacks.shift()();
          }
        },
        false
      );
      return (cb) => {
        callbacks.push(cb);
        _global.postMessage(token, "*");
      };
    })(`axios@${Math.random()}`, []) : (cb) => setTimeout(cb);
  })(typeof setImmediate === "function", isFunction(_global.postMessage));
  var asap = typeof queueMicrotask !== "undefined" ? queueMicrotask.bind(_global) : typeof process !== "undefined" && process.nextTick || _setImmediate;
  var isIterable = (thing) => thing != null && isFunction(thing[iterator]);
  var isSafeIterable = (thing) => thing != null && hasOwnInPrototypeChain(thing, iterator) && isIterable(thing);
  var utils_default = {
    isArray,
    isArrayBuffer,
    isBuffer,
    isFormData,
    isArrayBufferView,
    isString,
    isNumber,
    isBoolean,
    isObject,
    isPlainObject,
    isEmptyObject,
    isReadableStream,
    isRequest,
    isResponse,
    isHeaders,
    isUndefined,
    isDate,
    isFile,
    isReactNativeBlob,
    isReactNative,
    isBlob,
    isRegExp,
    isFunction,
    isStream,
    isURLSearchParams,
    isTypedArray,
    isFileList,
    forEach,
    merge,
    extend,
    trim,
    stripBOM,
    inherits,
    toFlatObject,
    kindOf,
    kindOfTest,
    endsWith,
    toArray,
    forEachEntry,
    matchAll,
    isHTMLForm,
    hasOwnProperty,
    hasOwnProp: hasOwnProperty,
    // an alias to avoid ESLint no-prototype-builtins detection
    hasOwnInPrototypeChain,
    getSafeProp,
    toSafeFlatObject,
    reduceDescriptors,
    freezeMethods,
    toObjectSet,
    toCamelCase,
    noop,
    toFiniteNumber,
    findKey,
    global: _global,
    isContextDefined,
    isSpecCompliantForm,
    toJSONObject,
    isAsyncFn,
    isThenable,
    setImmediate: _setImmediate,
    asap,
    isIterable,
    isSafeIterable
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/parseHeaders.js
  var ignoreDuplicateOf = utils_default.toObjectSet([
    "age",
    "authorization",
    "content-length",
    "content-type",
    "etag",
    "expires",
    "from",
    "host",
    "if-modified-since",
    "if-unmodified-since",
    "last-modified",
    "location",
    "max-forwards",
    "proxy-authorization",
    "referer",
    "retry-after",
    "user-agent"
  ]);
  var parseHeaders_default = (rawHeaders) => {
    const parsed = /* @__PURE__ */ Object.create(null);
    let key;
    let val;
    let i;
    rawHeaders && rawHeaders.split("\n").forEach(function parser(line) {
      i = line.indexOf(":");
      key = line.substring(0, i).trim().toLowerCase();
      val = line.substring(i + 1).trim();
      const hasKey = utils_default.hasOwnProp(parsed, key);
      if (!key || hasKey && utils_default.hasOwnProp(ignoreDuplicateOf, key)) {
        return;
      }
      if (key === "set-cookie") {
        if (hasKey) {
          parsed[key].push(val);
        } else {
          parsed[key] = [val];
        }
      } else {
        parsed[key] = hasKey ? parsed[key] + ", " + val : val;
      }
    });
    return parsed;
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/sanitizeHeaderValue.js
  function trimSPorHTAB(str) {
    let start = 0;
    let end = str.length;
    while (start < end) {
      const code = str.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = str.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
      end -= 1;
    }
    return start === 0 && end === str.length ? str : str.slice(start, end);
  }
  var INVALID_UNICODE_HEADER_VALUE_CHARS = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g");
  var INVALID_BYTE_STRING_HEADER_VALUE_CHARS = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
  function sanitizeValue(value, invalidChars) {
    if (utils_default.isArray(value)) {
      return value.map((item) => sanitizeValue(item, invalidChars));
    }
    return trimSPorHTAB(String(value).replace(invalidChars, ""));
  }
  var sanitizeHeaderValue = (value) => sanitizeValue(value, INVALID_UNICODE_HEADER_VALUE_CHARS);
  var sanitizeByteStringHeaderValue = (value) => sanitizeValue(value, INVALID_BYTE_STRING_HEADER_VALUE_CHARS);
  function toByteStringHeaderObject(headers) {
    const byteStringHeaders = /* @__PURE__ */ Object.create(null);
    utils_default.forEach(headers.toJSON(), (value, header) => {
      byteStringHeaders[header] = sanitizeByteStringHeaderValue(value);
    });
    return byteStringHeaders;
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/AxiosHeaders.js
  var $internals = /* @__PURE__ */ Symbol("internals");
  function normalizeHeader(header) {
    return header && String(header).trim().toLowerCase();
  }
  function normalizeValue(value) {
    if (value === false || value == null) {
      return value;
    }
    return utils_default.isArray(value) ? value.map(normalizeValue) : sanitizeHeaderValue(String(value));
  }
  function parseTokens(str) {
    const tokens = /* @__PURE__ */ Object.create(null);
    const tokensRE = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
    let match;
    while (match = tokensRE.exec(str)) {
      tokens[match[1]] = match[2];
    }
    return tokens;
  }
  var parameterNameRE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
  function trimOWS(value) {
    let start = 0;
    let end = value.length;
    while (start < end) {
      const code = value.charCodeAt(start);
      if (code !== 9 && code !== 32) {
        break;
      }
      start += 1;
    }
    while (end > start) {
      const code = value.charCodeAt(end - 1);
      if (code !== 9 && code !== 32) {
        break;
      }
      end -= 1;
    }
    return start === 0 && end === value.length ? value : value.slice(start, end);
  }
  function decodeQuotedString(value) {
    const last2 = value.length - 1;
    if (last2 < 1 || value.charCodeAt(0) !== 34 || value.charCodeAt(last2) !== 34) {
      return value;
    }
    let decoded = "";
    for (let i = 1; i < last2; i++) {
      const code = value.charCodeAt(i);
      if (code === 34) {
        return value;
      }
      if (code === 92) {
        i += 1;
        if (i >= last2) {
          return value;
        }
      }
      decoded += value[i];
    }
    return decoded;
  }
  function parseParameters(value) {
    const parameters = /* @__PURE__ */ Object.create(null);
    const str = String(value);
    let start = 0;
    let quoted = false;
    let escaped = false;
    function parseParameter(end) {
      const part = trimOWS(str.slice(start, end));
      const equals2 = part.indexOf("=");
      if (equals2 < 1) {
        return;
      }
      const name = trimOWS(part.slice(0, equals2));
      if (!parameterNameRE.test(name)) {
        return;
      }
      const normalizedName = name.toLowerCase();
      if (normalizedName === "__proto__" || normalizedName === "constructor" || normalizedName === "prototype") {
        return;
      }
      const parameterValue = trimOWS(part.slice(equals2 + 1));
      parameters[normalizedName] = decodeQuotedString(parameterValue);
    }
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i);
      if (quoted) {
        if (escaped) {
          escaped = false;
        } else if (code === 92) {
          escaped = true;
        } else if (code === 34) {
          quoted = false;
        }
      } else if (code === 34) {
        quoted = true;
      } else if (code === 44 || code === 59) {
        parseParameter(i);
        start = i + 1;
      }
    }
    parseParameter(str.length);
    return parameters;
  }
  var isValidHeaderName = (str) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(str.trim());
  var PROTO_HEADER_SLOT = "__Proto__";
  var headerSlot = (name) => name === "__proto__" ? PROTO_HEADER_SLOT : name;
  function matchHeaderValue(context, value, header, filter2, isHeaderNameFilter) {
    if (utils_default.isFunction(filter2)) {
      return filter2.call(context, value, header);
    }
    if (isHeaderNameFilter) {
      value = header;
    }
    if (!utils_default.isString(value)) return;
    if (utils_default.isString(filter2)) {
      return value.indexOf(filter2) !== -1;
    }
    if (utils_default.isRegExp(filter2)) {
      return filter2.test(value);
    }
  }
  function formatHeader(header) {
    return header.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (w, char, str) => {
      return char.toUpperCase() + str;
    });
  }
  function buildAccessors(obj, header) {
    const accessorName = utils_default.toCamelCase(" " + header);
    ["get", "set", "has"].forEach((methodName) => {
      Object.defineProperty(obj, methodName + accessorName, {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: function(arg1, arg2, arg3) {
          return this[methodName].call(this, header, arg1, arg2, arg3);
        },
        configurable: true
      });
    });
  }
  var AxiosHeaders = class {
    constructor(headers) {
      headers && this.set(headers);
    }
    set(header, valueOrRewrite, rewrite) {
      const self2 = this;
      function setHeader(_value, _header, _rewrite) {
        const lHeader = normalizeHeader(_header);
        if (!lHeader) {
          return;
        }
        const key = utils_default.findKey(self2, lHeader);
        if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
          self2[headerSlot(key || _header)] = normalizeValue(_value);
        }
      }
      const setHeaders = (headers, _rewrite) => utils_default.forEach(headers, (_value, _header) => setHeader(_value, _header, _rewrite));
      if (utils_default.isPlainObject(header) || header instanceof this.constructor) {
        setHeaders(header, valueOrRewrite);
      } else if (utils_default.isString(header) && (header = header.trim()) && !isValidHeaderName(header)) {
        setHeaders(parseHeaders_default(header), valueOrRewrite);
      } else if (utils_default.isObject(header) && utils_default.isSafeIterable(header)) {
        let obj = /* @__PURE__ */ Object.create(null), dest, key;
        for (const entry of header) {
          if (!utils_default.isArray(entry)) {
            throw new TypeError("Object iterator must return a key-value pair");
          }
          key = entry[0];
          if (utils_default.hasOwnProp(obj, key)) {
            dest = obj[key];
            obj[key] = utils_default.isArray(dest) ? [...dest, entry[1]] : [dest, entry[1]];
          } else {
            obj[key] = entry[1];
          }
        }
        setHeaders(obj, valueOrRewrite);
      } else {
        header != null && setHeader(valueOrRewrite, header, rewrite);
      }
      return this;
    }
    get(header, parser) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils_default.findKey(this, header);
        if (key) {
          const value = this[key];
          if (!parser) {
            return value;
          }
          if (parser === true) {
            return parseTokens(value);
          }
          if (utils_default.isFunction(parser)) {
            return parser.call(this, value, key);
          }
          if (utils_default.isRegExp(parser)) {
            return parser.exec(value);
          }
          throw new TypeError("parser must be boolean|regexp|function");
        }
      }
    }
    has(header, matcher) {
      header = normalizeHeader(header);
      if (header) {
        const key = utils_default.findKey(this, header);
        return !!(key && this[key] !== void 0 && (!matcher || matchHeaderValue(this, this[key], key, matcher)));
      }
      return false;
    }
    delete(header, matcher) {
      const self2 = this;
      let deleted = false;
      function deleteHeader(_header) {
        _header = normalizeHeader(_header);
        if (_header) {
          const key = utils_default.findKey(self2, _header);
          if (key && (!matcher || matchHeaderValue(self2, self2[key], key, matcher))) {
            delete self2[key];
            deleted = true;
          }
        }
      }
      if (utils_default.isArray(header)) {
        header.forEach(deleteHeader);
      } else {
        deleteHeader(header);
      }
      return deleted;
    }
    clear(matcher) {
      const keys2 = Object.keys(this);
      let i = keys2.length;
      let deleted = false;
      while (i--) {
        const key = keys2[i];
        if (!matcher || matchHeaderValue(this, this[key], key, matcher, true)) {
          delete this[key];
          deleted = true;
        }
      }
      return deleted;
    }
    normalize(format) {
      const self2 = this;
      const headers = /* @__PURE__ */ Object.create(null);
      utils_default.forEach(this, (value, header) => {
        const key = utils_default.findKey(headers, header);
        if (key) {
          self2[key] = normalizeValue(value);
          delete self2[header];
          return;
        }
        const normalized = headerSlot(format ? formatHeader(header) : String(header).trim());
        if (normalized !== header) {
          delete self2[header];
        }
        self2[normalized] = normalizeValue(value);
        headers[normalized] = true;
      });
      return this;
    }
    concat(...targets) {
      return this.constructor.concat(this, ...targets);
    }
    toJSON(asStrings) {
      const obj = /* @__PURE__ */ Object.create(null);
      utils_default.forEach(this, (value, header) => {
        value != null && value !== false && (obj[header] = asStrings && utils_default.isArray(value) ? value.join(", ") : value);
      });
      return obj;
    }
    [Symbol.iterator]() {
      return Object.entries(this.toJSON())[Symbol.iterator]();
    }
    toString() {
      return Object.entries(this.toJSON()).map(([header, value]) => header + ": " + value).join("\n");
    }
    getSetCookie() {
      const value = this.get("set-cookie");
      return utils_default.isArray(value) ? value : value == null || value === false ? [] : [value];
    }
    get [Symbol.toStringTag]() {
      return "AxiosHeaders";
    }
    static from(thing) {
      return thing instanceof this ? thing : new this(thing);
    }
    static parseParameters(value) {
      return parseParameters(value);
    }
    static concat(first, ...targets) {
      const computed = new this(first);
      targets.forEach((target) => computed.set(target));
      return computed;
    }
    static accessor(header) {
      const internals = this[$internals] = this[$internals] = {
        accessors: {}
      };
      const accessors = internals.accessors;
      const prototype2 = this.prototype;
      function defineAccessor(_header) {
        const lHeader = normalizeHeader(_header);
        if (!accessors[lHeader]) {
          buildAccessors(prototype2, _header);
          accessors[lHeader] = true;
        }
      }
      utils_default.isArray(header) ? header.forEach(defineAccessor) : defineAccessor(header);
      return this;
    }
  };
  AxiosHeaders.accessor([
    "Content-Type",
    "Content-Length",
    "Content-Encoding",
    "Accept",
    "Accept-Encoding",
    "User-Agent",
    "Authorization"
  ]);
  utils_default.reduceDescriptors(AxiosHeaders.prototype, ({ value }, key) => {
    let mapped = key[0].toUpperCase() + key.slice(1);
    return {
      get: () => value,
      set(headerValue) {
        this[mapped] = headerValue;
      }
    };
  });
  utils_default.freezeMethods(AxiosHeaders);
  var AxiosHeaders_default = AxiosHeaders;

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/AxiosError.js
  var REDACTED = "[REDACTED ****]";
  function hasOwnOrPrototypeToJSON(source) {
    if (utils_default.hasOwnProp(source, "toJSON")) {
      return true;
    }
    let prototype2 = Object.getPrototypeOf(source);
    while (prototype2 && prototype2 !== Object.prototype) {
      if (utils_default.hasOwnProp(prototype2, "toJSON")) {
        return true;
      }
      prototype2 = Object.getPrototypeOf(prototype2);
    }
    return false;
  }
  function redactConfig(config, redactKeys) {
    const lowerKeys = new Set(redactKeys.map((k) => String(k).toLowerCase()));
    const seen = [];
    const visit = (source) => {
      if (source === null || typeof source !== "object") return source;
      if (utils_default.isBuffer(source)) return source;
      if (seen.indexOf(source) !== -1) return void 0;
      if (source instanceof AxiosHeaders_default) {
        source = source.toJSON();
      }
      seen.push(source);
      let result;
      if (utils_default.isArray(source)) {
        result = [];
        source.forEach((v, i) => {
          const reducedValue = visit(v);
          if (!utils_default.isUndefined(reducedValue)) {
            result[i] = reducedValue;
          }
        });
      } else {
        if (!utils_default.isPlainObject(source) && hasOwnOrPrototypeToJSON(source)) {
          seen.pop();
          return source;
        }
        result = /* @__PURE__ */ Object.create(null);
        for (const [key, value] of Object.entries(source)) {
          const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(value);
          if (!utils_default.isUndefined(reducedValue)) {
            result[key] = reducedValue;
          }
        }
      }
      seen.pop();
      return result;
    };
    return visit(config);
  }
  function stringifySafely(value) {
    try {
      return String(value);
    } catch (err) {
      return "";
    }
  }
  function aggregateErrorMessage(error) {
    const message = error.errors.map((entry) => {
      try {
        return entry && entry.message ? stringifySafely(entry.message) : stringifySafely(entry);
      } catch (err) {
        return "";
      }
    }).filter(Boolean).join("; ");
    return message || error.name || "AggregateError";
  }
  var CAUSED_BY_SEPARATOR = "\nCaused by: ";
  var $causeStack = /* @__PURE__ */ Symbol("causeStack");
  function getCauseStackIndex(error, stack) {
    const causeStack = utils_default.hasOwnProp(error, $causeStack) && error[$causeStack];
    return causeStack && stack.endsWith(causeStack) ? stack.length - causeStack.length : -1;
  }
  function appendCauseStack(target, source) {
    try {
      const sourceStack = source && source.stack;
      if (typeof sourceStack !== "string" || !sourceStack) {
        return;
      }
      const targetStack = target.stack;
      if (typeof targetStack !== "string" || !targetStack) {
        return;
      }
      const causeStack = CAUSED_BY_SEPARATOR + sourceStack;
      target.stack = targetStack + causeStack;
      Object.defineProperty(target, $causeStack, { __proto__: null, value: causeStack });
    } catch (e) {
    }
  }
  var AxiosError = class _AxiosError extends Error {
    static from(error, code, config, request, response, customProps) {
      let message = error.message;
      if (!message && utils_default.isArray(error.errors) && error.errors.length) {
        message = aggregateErrorMessage(error);
      }
      const axiosError = new _AxiosError(message, code || error.code, config, request, response);
      Object.defineProperty(axiosError, "cause", {
        __proto__: null,
        value: error,
        writable: true,
        enumerable: false,
        configurable: true
      });
      axiosError.name = error.name;
      appendCauseStack(axiosError, error);
      if (error.status != null && axiosError.status == null) {
        axiosError.status = error.status;
      }
      customProps && Object.assign(axiosError, customProps);
      return axiosError;
    }
    /**
     * Create an Error with the specified message, config, error code, request and response.
     *
     * @param {string} message The error message.
     * @param {string} [code] The error code (for example, 'ECONNABORTED').
     * @param {Object} [config] The config.
     * @param {Object} [request] The request.
     * @param {Object} [response] The response.
     *
     * @returns {Error} The created error.
     */
    constructor(message, code, config, request, response) {
      super(message);
      Object.defineProperty(this, "message", {
        // Null-proto descriptor so a polluted Object.prototype.get cannot turn
        // this data descriptor into an accessor descriptor on the way in.
        __proto__: null,
        value: message,
        enumerable: true,
        writable: true,
        configurable: true
      });
      this.name = "AxiosError";
      this.isAxiosError = true;
      code && (this.code = code);
      config && (this.config = config);
      request && (this.request = request);
      if (response) {
        this.response = response;
        this.status = response.status;
      }
    }
    toJSON() {
      const config = this.config;
      const redactKeys = config && utils_default.hasOwnProp(config, "redact") ? config.redact : void 0;
      const serializedConfig = utils_default.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys) : utils_default.toJSONObject(config);
      return {
        // Standard
        message: this.message,
        name: this.name,
        // Microsoft
        description: this.description,
        number: this.number,
        // Mozilla
        fileName: this.fileName,
        lineNumber: this.lineNumber,
        columnNumber: this.columnNumber,
        stack: this.stack,
        // Axios
        config: serializedConfig,
        code: this.code,
        status: this.status
      };
    }
  };
  AxiosError.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
  AxiosError.ERR_BAD_OPTION = "ERR_BAD_OPTION";
  AxiosError.ECONNABORTED = "ECONNABORTED";
  AxiosError.ETIMEDOUT = "ETIMEDOUT";
  AxiosError.ECONNREFUSED = "ECONNREFUSED";
  AxiosError.ERR_NETWORK = "ERR_NETWORK";
  AxiosError.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
  AxiosError.ERR_DEPRECATED = "ERR_DEPRECATED";
  AxiosError.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
  AxiosError.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
  AxiosError.ERR_CANCELED = "ERR_CANCELED";
  AxiosError.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
  AxiosError.ERR_INVALID_URL = "ERR_INVALID_URL";
  AxiosError.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
  var AxiosError_default = AxiosError;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/null.js
  var null_default = null;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/toFormData.js
  var DEFAULT_FORM_DATA_MAX_DEPTH = 100;
  function isVisitable(thing) {
    return utils_default.isPlainObject(thing) || utils_default.isArray(thing);
  }
  function removeBrackets(key) {
    return utils_default.endsWith(key, "[]") ? key.slice(0, -2) : key;
  }
  function renderKey(path, key, dots) {
    if (!path) return key;
    return path.concat(key).map(function each(token, i) {
      token = removeBrackets(token);
      return !dots && i ? "[" + token + "]" : token;
    }).join(dots ? "." : "");
  }
  function isFlatArray(arr) {
    return utils_default.isArray(arr) && !arr.some(isVisitable);
  }
  var predicates = utils_default.toFlatObject(utils_default, {}, null, function filter(prop) {
    return /^is[A-Z]/.test(prop);
  });
  function toFormData(obj, formData, options) {
    if (!utils_default.isObject(obj)) {
      throw new TypeError("target must be an object");
    }
    formData = formData || new (null_default || FormData)();
    const option = (name, fallback) => {
      const value = utils_default.getSafeProp(options, name);
      return utils_default.isUndefined(value) ? fallback : value;
    };
    const metaTokens = option("metaTokens", true);
    const visitor = option("visitor") || defaultVisitor;
    const dots = option("dots", false);
    const indexes = option("indexes", false);
    const _Blob = option("Blob") || typeof Blob !== "undefined" && Blob;
    const maxDepth = option("maxDepth", DEFAULT_FORM_DATA_MAX_DEPTH);
    const useBlob = _Blob && utils_default.isSpecCompliantForm(formData);
    const stack = [];
    if (!utils_default.isFunction(visitor)) {
      throw new TypeError("visitor must be a function");
    }
    function convertValue(value) {
      if (value === null) return "";
      if (utils_default.isDate(value)) {
        return value.toISOString();
      }
      if (utils_default.isBoolean(value)) {
        return value.toString();
      }
      if (!useBlob && utils_default.isBlob(value)) {
        throw new AxiosError_default("Blob is not supported. Use a Buffer instead.");
      }
      if (utils_default.isArrayBuffer(value) || utils_default.isTypedArray(value)) {
        if (useBlob && typeof _Blob === "function") {
          return new _Blob([value]);
        }
        if (null_default && null_default.isBufferAvailable()) {
          return null_default.from(value);
        }
        throw new AxiosError_default(
          "Blob is not supported. Use a Buffer instead.",
          AxiosError_default.ERR_NOT_SUPPORT
        );
      }
      return value;
    }
    function throwIfMaxDepthExceeded(depth) {
      if (depth > maxDepth) {
        throw new AxiosError_default(
          "Object is too deeply nested (" + depth + " levels). Max depth: " + maxDepth,
          AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED
        );
      }
    }
    function stringifyWithDepthLimit(value, depth) {
      if (maxDepth === Infinity) {
        return JSON.stringify(value);
      }
      const ancestors = [];
      return JSON.stringify(value, function limitDepth(_key, currentValue) {
        if (!utils_default.isObject(currentValue)) {
          return currentValue;
        }
        while (ancestors.length && ancestors[ancestors.length - 1] !== this) {
          ancestors.pop();
        }
        ancestors.push(currentValue);
        throwIfMaxDepthExceeded(depth + ancestors.length - 1);
        return currentValue;
      });
    }
    function defaultVisitor(value, key, path) {
      let arr = value;
      if (utils_default.isReactNative(formData) && utils_default.isReactNativeBlob(value)) {
        formData.append(renderKey(path, key, dots), convertValue(value));
        return false;
      }
      if (value && !path && typeof value === "object") {
        if (utils_default.endsWith(key, "{}")) {
          key = metaTokens ? key : key.slice(0, -2);
          value = stringifyWithDepthLimit(value, 1);
        } else if (utils_default.isArray(value) && isFlatArray(value) || (utils_default.isFileList(value) || utils_default.endsWith(key, "[]")) && (arr = utils_default.toArray(value))) {
          key = removeBrackets(key);
          arr.forEach(function each(el, index) {
            !(utils_default.isUndefined(el) || el === null) && formData.append(
              // eslint-disable-next-line no-nested-ternary
              indexes === true ? renderKey([key], index, dots) : indexes === null ? key : key + "[]",
              convertValue(el)
            );
          });
          return false;
        }
      }
      if (isVisitable(value)) {
        return true;
      }
      formData.append(renderKey(path, key, dots), convertValue(value));
      return false;
    }
    const exposedHelpers = Object.assign(predicates, {
      defaultVisitor,
      convertValue,
      isVisitable
    });
    function build2(value, path, depth = 0) {
      if (utils_default.isUndefined(value)) return;
      throwIfMaxDepthExceeded(depth);
      if (stack.indexOf(value) !== -1) {
        throw new Error("Circular reference detected in " + path.join("."));
      }
      stack.push(value);
      utils_default.forEach(value, function each(el, key) {
        const result = !(utils_default.isUndefined(el) || el === null) && visitor.call(formData, el, utils_default.isString(key) ? key.trim() : key, path, exposedHelpers);
        if (result === true) {
          build2(el, path ? path.concat(key) : [key], depth + 1);
        }
      });
      stack.pop();
    }
    if (!utils_default.isObject(obj)) {
      throw new TypeError("data must be an object");
    }
    build2(obj);
    return formData;
  }
  var toFormData_default = toFormData;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/AxiosURLSearchParams.js
  function encode(str) {
    const charMap = {
      "!": "%21",
      "'": "%27",
      "(": "%28",
      ")": "%29",
      "~": "%7E",
      "%20": "+"
    };
    return encodeURIComponent(str).replace(/[!'()~]|%20/g, function replacer(match) {
      return charMap[match];
    });
  }
  function AxiosURLSearchParams(params, options) {
    this._pairs = [];
    params && toFormData_default(params, this, options);
  }
  var prototype = AxiosURLSearchParams.prototype;
  prototype.append = function append(name, value) {
    this._pairs.push([name, value]);
  };
  prototype.toString = function toString2(encoder) {
    const _encode = encoder ? (value) => encoder.call(this, value, encode) : encode;
    return this._pairs.map(function each(pair) {
      return _encode(pair[0]) + "=" + _encode(pair[1]);
    }, "").join("&");
  };
  var AxiosURLSearchParams_default = AxiosURLSearchParams;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/buildURL.js
  function encode2(val) {
    return encodeURIComponent(val).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
  }
  function buildURL(url, params, options) {
    if (!params) {
      return url;
    }
    url = url || "";
    const _options = utils_default.isFunction(options) ? {
      serialize: options
    } : options;
    const _encode = utils_default.getSafeProp(_options, "encode") || encode2;
    const serializeFn = utils_default.getSafeProp(_options, "serialize");
    let serializedParams;
    if (serializeFn) {
      serializedParams = serializeFn(params, _options);
    } else {
      serializedParams = utils_default.isURLSearchParams(params) ? params.toString() : new AxiosURLSearchParams_default(params, _options).toString(_encode);
    }
    if (serializedParams) {
      const hashmarkIndex = url.indexOf("#");
      if (hashmarkIndex !== -1) {
        url = url.slice(0, hashmarkIndex);
      }
      url += (url.indexOf("?") === -1 ? "?" : "&") + serializedParams;
    }
    return url;
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/InterceptorManager.js
  var $internals2 = /* @__PURE__ */ Symbol("internals");
  function countHandlers(handlers) {
    return handlers ? handlers.length : 0;
  }
  function trimHandlers(handlers) {
    if (!handlers) {
      return;
    }
    while (handlers.length && handlers[handlers.length - 1] === null) {
      handlers.pop();
    }
  }
  function normalizeHandlerId(id) {
    if (typeof id === "string" && id !== "" && String(Number(id)) === id) {
      return Number(id);
    }
    return id;
  }
  function syncHandlerEntries(manager, internals) {
    const handlers = manager.handlers;
    const length = countHandlers(handlers);
    if (handlers !== internals.handlersRef) {
      internals.handlersRef = handlers;
      internals.handlerEntries.clear();
    } else if (length !== internals.handlersLength) {
      if (!length) {
        internals.handlerEntries.clear();
      } else {
        internals.handlerEntries.forEach(function removeStaleEntry(entry, id) {
          if (handlers[entry.index] !== entry.handler) {
            internals.handlerEntries.delete(id);
          }
        });
      }
    }
    internals.handlersLength = length;
  }
  var InterceptorManager = class {
    constructor() {
      this.handlers = [];
      this[$internals2] = {
        handlersRef: this.handlers,
        handlersLength: this.handlers.length,
        handlerEntries: /* @__PURE__ */ new Map(),
        iterationDepth: 0,
        nextId: 0
      };
    }
    /**
     * Add a new interceptor to the stack
     *
     * @param {Function} fulfilled The function to handle `then` for a `Promise`
     * @param {Function} rejected The function to handle `reject` for a `Promise`
     * @param {Object} options The options for the interceptor, synchronous and runWhen
     *
     * @return {Number} An ID used to remove interceptor later
     */
    use(fulfilled, rejected, options) {
      const handler = {
        fulfilled,
        rejected,
        // Options from a class or template object are read as usual; a value
        // only inherited from Object.prototype is ignored.
        synchronous: options && utils_default.hasOwnInPrototypeChain(options, "synchronous") ? options.synchronous : false,
        runWhen: options && utils_default.hasOwnInPrototypeChain(options, "runWhen") ? options.runWhen : null
      };
      const internals = this[$internals2];
      if (this.handlers == null) {
        this.handlers = [];
      }
      syncHandlerEntries(this, internals);
      const id = internals.nextId++;
      this.handlers.push(handler);
      internals.handlerEntries.set(id, {
        handler,
        index: this.handlers.length - 1
      });
      internals.handlersLength = this.handlers.length;
      return id;
    }
    /**
     * Remove an interceptor from the stack
     *
     * @param {Number} id The ID that was returned by `use`
     *
     * @returns {void}
     */
    eject(id) {
      const internals = this[$internals2];
      syncHandlerEntries(this, internals);
      const handlerId = normalizeHandlerId(id);
      const entry = internals.handlerEntries.get(handlerId);
      if (entry) {
        internals.handlerEntries.delete(handlerId);
        if (this.handlers[entry.index] !== entry.handler) {
          return;
        }
        this.handlers[entry.index] = null;
        if (!internals.iterationDepth) {
          trimHandlers(this.handlers);
          internals.handlersLength = this.handlers.length;
        }
      }
    }
    /**
     * Clear all interceptors from the stack
     *
     * @returns {void}
     */
    clear() {
      if (this.handlers) {
        this.handlers = [];
        syncHandlerEntries(this, this[$internals2]);
      }
    }
    /**
     * Iterate over all the registered interceptors
     *
     * This method is particularly useful for skipping over any
     * interceptors that may have become `null` calling `eject`.
     *
     * @param {Function} fn The function to call for each interceptor
     *
     * @returns {void}
     */
    forEach(fn2) {
      const internals = this[$internals2];
      syncHandlerEntries(this, internals);
      internals.iterationDepth++;
      try {
        utils_default.forEach(this.handlers, function forEachHandler(h) {
          if (h !== null) {
            fn2(h);
          }
        });
      } finally {
        if (!--internals.iterationDepth) {
          syncHandlerEntries(this, internals);
          trimHandlers(this.handlers);
          internals.handlersLength = countHandlers(this.handlers);
        }
      }
    }
  };
  var InterceptorManager_default = InterceptorManager;

  // node_modules/@barchart/common-js/node_modules/axios/lib/defaults/transitional.js
  var transitional_default = {
    silentJSONParsing: true,
    forcedJSONParsing: true,
    clarifyTimeoutError: false,
    legacyInterceptorReqResOrdering: true,
    advertiseZstdAcceptEncoding: false,
    validateStatusUndefinedResolves: true,
    encodeBasicAuthUsername: false
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/classes/URLSearchParams.js
  var URLSearchParams_default = typeof URLSearchParams !== "undefined" ? URLSearchParams : AxiosURLSearchParams_default;

  // node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/classes/FormData.js
  var FormData_default = typeof FormData !== "undefined" ? FormData : null;

  // node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/classes/Blob.js
  var Blob_default = typeof Blob !== "undefined" ? Blob : null;

  // node_modules/@barchart/common-js/node_modules/axios/lib/platform/browser/index.js
  var browser_default = {
    isBrowser: true,
    classes: {
      URLSearchParams: URLSearchParams_default,
      FormData: FormData_default,
      Blob: Blob_default
    },
    protocols: ["http", "https", "file", "blob", "url", "data"]
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/platform/common/utils.js
  var utils_exports = {};
  __export(utils_exports, {
    hasBrowserEnv: () => hasBrowserEnv,
    hasStandardBrowserEnv: () => hasStandardBrowserEnv,
    hasStandardBrowserWebWorkerEnv: () => hasStandardBrowserWebWorkerEnv,
    navigator: () => _navigator,
    origin: () => origin
  });
  var hasBrowserEnv = typeof window !== "undefined" && typeof document !== "undefined";
  var _navigator = typeof navigator === "object" && navigator || void 0;
  var hasStandardBrowserEnv = hasBrowserEnv && (!_navigator || ["ReactNative", "NativeScript", "NS"].indexOf(_navigator.product) < 0);
  var hasStandardBrowserWebWorkerEnv = (() => {
    return typeof WorkerGlobalScope !== "undefined" && // eslint-disable-next-line no-undef
    self instanceof WorkerGlobalScope && typeof self.importScripts === "function";
  })();
  var origin = hasBrowserEnv && window.location.href || "http://localhost";

  // node_modules/@barchart/common-js/node_modules/axios/lib/platform/index.js
  var platform_default = {
    ...utils_exports,
    ...browser_default
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/toURLEncodedForm.js
  function toURLEncodedForm(data, options) {
    return toFormData_default(data, new platform_default.classes.URLSearchParams(), {
      visitor: function(value, key, path, helpers) {
        if (platform_default.isNode && utils_default.isBuffer(value)) {
          this.append(key, value.toString("base64"));
          return false;
        }
        return helpers.defaultVisitor.apply(this, arguments);
      },
      ...options
    });
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/formDataToJSON.js
  var MAX_DEPTH = DEFAULT_FORM_DATA_MAX_DEPTH;
  function throwIfDepthExceeded(index) {
    if (index > MAX_DEPTH) {
      throw new AxiosError_default(
        "FormData field is too deeply nested (" + index + " levels). Max depth: " + MAX_DEPTH,
        AxiosError_default.ERR_FORM_DATA_DEPTH_EXCEEDED
      );
    }
  }
  function parsePropPath(name) {
    const path = [];
    const pattern = /[^.[\]]+|\[([^.[\]]*)]/g;
    let match;
    while ((match = pattern.exec(name)) !== null) {
      throwIfDepthExceeded(path.length);
      path.push(match[0] === "[]" ? "" : match[1] || match[0]);
    }
    return path;
  }
  function arrayToObject(arr) {
    const obj = {};
    const keys2 = Object.keys(arr);
    let i;
    const len = keys2.length;
    let key;
    for (i = 0; i < len; i++) {
      key = keys2[i];
      obj[key] = arr[key];
    }
    return obj;
  }
  function normalizeArray(value) {
    if (!utils_default.isArray(value)) return value;
    const keys2 = Object.keys(value);
    return keys2.length !== value.length || keys2.some((key, index) => key !== String(index)) ? arrayToObject(value) : value;
  }
  function normalizeArrays(obj) {
    const pending = [obj];
    while (pending.length) {
      const target = pending.pop();
      Object.keys(target).forEach((key) => {
        const value = target[key] = normalizeArray(target[key]);
        if (utils_default.isArray(value) || utils_default.isPlainObject(value)) {
          pending.push(value);
        }
      });
    }
    return obj;
  }
  function formDataToJSON(formData) {
    function buildPath(path, value, target, index) {
      throwIfDepthExceeded(index);
      let name = path[index++];
      if (name === "__proto__") return true;
      const isNumericKey = Number.isFinite(+name);
      const isLast = index >= path.length;
      name = !name && utils_default.isArray(target) ? target.length : name;
      if (isLast) {
        if (utils_default.hasOwnProp(target, name)) {
          target[name] = normalizeArray(target[name]);
          target[name] = utils_default.isArray(target[name]) ? target[name].concat(value) : [target[name], value];
        } else {
          target[name] = value;
        }
        return !isNumericKey;
      }
      if (!utils_default.hasOwnProp(target, name) || !utils_default.isObject(target[name])) {
        target[name] = [];
      }
      const result = buildPath(path, value, target[name], index);
      if (result && utils_default.isArray(target[name])) {
        target[name] = arrayToObject(target[name]);
      }
      return !isNumericKey;
    }
    if (utils_default.isFormData(formData) && utils_default.isFunction(formData.entries)) {
      const obj = {};
      utils_default.forEachEntry(formData, (name, value) => {
        buildPath(parsePropPath(name), value, obj, 0);
      });
      return normalizeArrays(obj);
    }
    return null;
  }
  var formDataToJSON_default = formDataToJSON;

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/methodList.js
  var methodList = Object.freeze([
    "get",
    "delete",
    "head",
    "options",
    "post",
    "put",
    "patch",
    "purge",
    "link",
    "unlink",
    "query"
  ]);
  var methodList_default = methodList;

  // node_modules/@barchart/common-js/node_modules/axios/lib/defaults/index.js
  var own = (obj, key) => obj != null && utils_default.hasOwnProp(obj, key) ? obj[key] : void 0;
  function stringifySafely2(rawValue, parser, encoder) {
    if (utils_default.isString(rawValue)) {
      try {
        (parser || JSON.parse)(rawValue);
        return utils_default.trim(rawValue);
      } catch (e) {
        if (e.name !== "SyntaxError") {
          throw e;
        }
      }
    }
    return (encoder || JSON.stringify)(rawValue);
  }
  var defaults = {
    transitional: transitional_default,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [
      function transformRequest(data, headers) {
        const contentType = headers.getContentType() || "";
        const hasJSONContentType = contentType.indexOf("application/json") > -1;
        const isObjectPayload = utils_default.isObject(data);
        if (isObjectPayload && utils_default.isHTMLForm(data)) {
          data = new FormData(data);
        }
        const isFormData2 = utils_default.isFormData(data);
        if (isFormData2) {
          return hasJSONContentType ? JSON.stringify(formDataToJSON_default(data)) : data;
        }
        if (utils_default.isArrayBuffer(data) || utils_default.isBuffer(data) || utils_default.isStream(data) || utils_default.isFile(data) || utils_default.isBlob(data) || utils_default.isReadableStream(data)) {
          return data;
        }
        if (utils_default.isArrayBufferView(data)) {
          return data.buffer;
        }
        if (utils_default.isURLSearchParams(data)) {
          headers.setContentType("application/x-www-form-urlencoded;charset=utf-8", false);
          return data.toString();
        }
        let isFileList2;
        if (isObjectPayload) {
          const formSerializer = own(this, "formSerializer");
          if (contentType.indexOf("application/x-www-form-urlencoded") > -1) {
            return toURLEncodedForm(data, formSerializer).toString();
          }
          if ((isFileList2 = utils_default.isFileList(data)) || contentType.indexOf("multipart/form-data") > -1) {
            const env = own(this, "env");
            const _FormData = env && env.FormData;
            return toFormData_default(
              isFileList2 ? { "files[]": data } : data,
              _FormData && new _FormData(),
              formSerializer
            );
          }
        }
        if (isObjectPayload || hasJSONContentType) {
          headers.setContentType("application/json", false);
          return stringifySafely2(data);
        }
        return data;
      }
    ],
    transformResponse: [
      function transformResponse(data) {
        const transitional2 = own(this, "transitional") || defaults.transitional;
        const forcedJSONParsing = transitional2 && transitional2.forcedJSONParsing;
        const responseType = own(this, "responseType");
        const JSONRequested = responseType === "json";
        if (utils_default.isResponse(data) || utils_default.isReadableStream(data)) {
          return data;
        }
        if (data && utils_default.isString(data) && (forcedJSONParsing && !responseType || JSONRequested)) {
          const silentJSONParsing = transitional2 && transitional2.silentJSONParsing;
          const strictJSONParsing = !silentJSONParsing && JSONRequested;
          try {
            return JSON.parse(data, own(this, "parseReviver"));
          } catch (e) {
            if (strictJSONParsing) {
              if (e.name === "SyntaxError") {
                throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_RESPONSE, this, null, own(this, "response"));
              }
              throw e;
            }
          }
        }
        return data;
      }
    ],
    /**
     * A timeout in milliseconds to abort a request. If set to 0 (default) a
     * timeout is not created.
     */
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
      FormData: platform_default.classes.FormData,
      Blob: platform_default.classes.Blob
    },
    validateStatus: function validateStatus(status) {
      return status >= 200 && status < 300;
    },
    headers: {
      common: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": void 0
      }
    }
  };
  utils_default.forEach(methodList_default, (method) => {
    defaults.headers[method] = {};
  });
  var defaults_default = defaults;

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/transformData.js
  function transformData(fns, response) {
    const config = this || defaults_default;
    const context = response || config;
    const headers = AxiosHeaders_default.from(context.headers);
    let data = context.data;
    utils_default.forEach(fns, function transform(fn2) {
      data = fn2.call(config, data, headers.normalize(), response ? response.status : void 0);
    });
    headers.normalize();
    return data;
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/cancel/isCancel.js
  function isCancel(value) {
    return !!(value && value.__CANCEL__);
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/cancel/CanceledError.js
  var CanceledError = class extends AxiosError_default {
    /**
     * A `CanceledError` is an object that is thrown when an operation is canceled.
     *
     * @param {string=} message The message.
     * @param {Object=} config The config.
     * @param {Object=} request The request.
     *
     * @returns {CanceledError} The created error.
     */
    constructor(message, config, request) {
      super(message == null ? "canceled" : message, AxiosError_default.ERR_CANCELED, config, request);
      this.name = "CanceledError";
      this.__CANCEL__ = true;
    }
  };
  var CanceledError_default = CanceledError;

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/settle.js
  function settle(resolve, reject, response) {
    const validateStatus2 = response.config.validateStatus;
    if (!response.status || !validateStatus2 || validateStatus2(response.status)) {
      resolve(response);
    } else {
      reject(new AxiosError_default(
        "Request failed with status code " + response.status,
        response.status >= 400 && response.status < 500 ? AxiosError_default.ERR_BAD_REQUEST : AxiosError_default.ERR_BAD_RESPONSE,
        response.config,
        response.request,
        response
      ));
    }
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/normalizeURLForProtocolCheck.js
  var urlParserControlCharacters = /[\t\n\r]/g;
  function normalizeURLForProtocolCheck(url) {
    if (typeof url !== "string") {
      return url;
    }
    let start = 0;
    while (start < url.length && url.charCodeAt(start) <= 32) {
      start++;
    }
    return url.slice(start).replace(urlParserControlCharacters, "");
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/parseProtocol.js
  function parseProtocol(url) {
    const match = /^([-+\w]{1,25}):(?:\/\/)?/.exec(url);
    return match && match[1].toLowerCase() || "";
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/cookies.js
  var decodeCookieValue = (value) => {
    try {
      return decodeURIComponent(value);
    } catch (e) {
      return value;
    }
  };
  var cookies_default = platform_default.hasStandardBrowserEnv ? (
    // Standard browser envs support document.cookie
    {
      write(name, value, expires, path, domain, secure, sameSite) {
        if (typeof document === "undefined") return;
        const cookie = [`${name}=${encodeURIComponent(value)}`];
        if (utils_default.isNumber(expires)) {
          cookie.push(`expires=${new Date(expires).toUTCString()}`);
        }
        if (utils_default.isString(path)) {
          cookie.push(`path=${path}`);
        }
        if (utils_default.isString(domain)) {
          cookie.push(`domain=${domain}`);
        }
        if (secure === true) {
          cookie.push("secure");
        }
        if (utils_default.isString(sameSite)) {
          cookie.push(`SameSite=${sameSite}`);
        }
        document.cookie = cookie.join("; ");
      },
      read(name) {
        if (typeof document === "undefined") return null;
        const cookieString = document.cookie;
        if (!cookieString) return null;
        const cookies = cookieString.split(";");
        for (let i = 0; i < cookies.length; i++) {
          const cookie = cookies[i].replace(/^\s+/, "");
          const eq = cookie.indexOf("=");
          if (eq !== -1 && cookie.slice(0, eq) === name) {
            return decodeCookieValue(cookie.slice(eq + 1));
          }
        }
        return null;
      },
      async readAsync(name) {
        try {
          const store = typeof window !== "undefined" && window.cookieStore;
          if (store && utils_default.isFunction(store.get)) {
            const cookie = await store.get(name);
            return cookie ? decodeCookieValue(cookie.value) : null;
          }
        } catch (e) {
        }
        return this.read(name);
      },
      remove(name) {
        this.write(name, "", Date.now() - 864e5, "/");
      }
    }
  ) : (
    // Non-standard browser env (web workers, react-native) lack needed support.
    {
      write() {
      },
      read() {
        return null;
      },
      async readAsync() {
        return null;
      },
      remove() {
      }
    }
  );

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/speedometer.js
  function speedometer(samplesCount, min) {
    samplesCount = samplesCount || 10;
    const bytes = new Array(samplesCount);
    const timestamps = new Array(samplesCount);
    let head = 0;
    let tail = 0;
    let firstSampleTS;
    min = min !== void 0 ? min : 1e3;
    return function push(chunkLength) {
      const now = Date.now();
      const startedAt = timestamps[tail];
      if (!firstSampleTS) {
        firstSampleTS = now;
      }
      bytes[head] = chunkLength;
      timestamps[head] = now;
      let i = tail;
      let bytesCount = 0;
      while (i !== head) {
        bytesCount += bytes[i++];
        i = i % samplesCount;
      }
      head = (head + 1) % samplesCount;
      if (head === tail) {
        tail = (tail + 1) % samplesCount;
      }
      if (now - firstSampleTS < min) {
        return;
      }
      const passed = startedAt && now - startedAt;
      return passed ? Math.round(bytesCount * 1e3 / passed) : void 0;
    };
  }
  var speedometer_default = speedometer;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/throttle.js
  function throttle(fn2, freq) {
    let timestamp = 0;
    let threshold = 1e3 / freq;
    let lastArgs;
    let timer;
    const invoke = (args, now = Date.now()) => {
      timestamp = now;
      lastArgs = null;
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      fn2(...args);
    };
    const throttled = (...args) => {
      const now = Date.now();
      const passed = now - timestamp;
      if (passed >= threshold) {
        invoke(args, now);
      } else {
        lastArgs = args;
        if (!timer) {
          timer = setTimeout(() => {
            timer = null;
            invoke(lastArgs);
          }, threshold - passed);
        }
      }
    };
    const flush = () => lastArgs && invoke(lastArgs);
    const flushWith = (...args) => invoke(args);
    return [throttled, flush, flushWith];
  }
  var throttle_default = throttle;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/progressEventReducer.js
  var progressEventReducer = (listener, isDownloadStream, freq = 3) => {
    let bytesNotified = 0;
    const _speedometer = speedometer_default(50, 250);
    return throttle_default((e) => {
      if (!e || !utils_default.isNumber(e.loaded)) {
        return;
      }
      const rawLoaded = e.loaded;
      const total = e.lengthComputable ? e.total : void 0;
      const loaded = Math.max(0, total != null ? Math.min(rawLoaded, total) : rawLoaded);
      const progressBytes = Math.max(0, loaded - bytesNotified);
      const rate = _speedometer(progressBytes);
      bytesNotified = Math.max(bytesNotified, loaded);
      const data = {
        loaded,
        total,
        progress: total ? loaded / total : void 0,
        bytes: progressBytes,
        rate: rate ? rate : void 0,
        estimated: rate && total ? (total - loaded) / rate : void 0,
        event: e,
        lengthComputable: total != null,
        [isDownloadStream ? "download" : "upload"]: true
      };
      listener(data);
    }, freq);
  };
  var progressEventDecorator = (total, throttled) => {
    const lengthComputable = total != null;
    return [
      (loaded) => throttled[0]({
        lengthComputable,
        total,
        loaded
      }),
      throttled[1]
    ];
  };
  var asyncDecorator = (fn2, scheduler = utils_default.asap) => (...args) => scheduler(() => fn2(...args));

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/isURLSameOrigin.js
  var isURLSameOrigin_default = platform_default.hasStandardBrowserEnv ? /* @__PURE__ */ ((origin2) => (url) => {
    url = new URL(url, document.baseURI || platform_default.origin);
    return origin2.protocol === url.protocol && origin2.host === url.host && origin2.port === url.port;
  })(new URL(platform_default.origin)) : () => true;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/isAbsoluteURL.js
  function isAbsoluteURL(url) {
    if (typeof url !== "string") {
      return false;
    }
    return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(url);
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/combineURLs.js
  function combineURLs(baseURL, relativeURL) {
    if (!relativeURL) {
      return baseURL;
    }
    let end = baseURL.length;
    while (end > 0 && baseURL.charCodeAt(end - 1) === 47) {
      end--;
    }
    if (end === 0) {
      return "/" + relativeURL.replace(/^[/\\\t\n\r]+/, "");
    }
    return baseURL.slice(0, end) + "/" + relativeURL.replace(/^\/+/, "");
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/buildFullPath.js
  var malformedHttpProtocol = /^https?:(?!\/\/)/i;
  function redactFragment(fragment) {
    if (!fragment) {
      return fragment;
    }
    return fragment.replace(/(^|&)([^=&]*=)?[^&]+/g, (match, separator, parameterName = "") => {
      return `${separator}${parameterName}${REDACTED}`;
    });
  }
  function redactSensitiveURLParts(url) {
    const redactedURL = url.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${REDACTED}@`);
    const fragmentIndex = redactedURL.indexOf("#");
    const urlWithoutFragment = fragmentIndex === -1 ? redactedURL : redactedURL.slice(0, fragmentIndex);
    const redactedURLWithoutFragment = urlWithoutFragment.replace(
      /([?&][^=&#]*=)[^&#]*/g,
      `$1${REDACTED}`
    );
    if (fragmentIndex === -1) {
      return redactedURLWithoutFragment;
    }
    return `${redactedURLWithoutFragment}#${redactFragment(redactedURL.slice(fragmentIndex + 1))}`;
  }
  function assertValidHttpProtocolURL(url, config) {
    if (typeof url === "string") {
      const normalizedURL = normalizeURLForProtocolCheck(url);
      if (malformedHttpProtocol.test(normalizedURL)) {
        throw new AxiosError_default(
          `Invalid URL ${JSON.stringify(redactSensitiveURLParts(normalizedURL))}: missing "//" after protocol`,
          AxiosError_default.ERR_INVALID_URL,
          config
        );
      }
    }
  }
  function buildFullPath(baseURL, requestedURL, allowAbsoluteUrls, config) {
    assertValidHttpProtocolURL(requestedURL, config);
    let isRelativeUrl = !isAbsoluteURL(requestedURL);
    if (baseURL && (isRelativeUrl || allowAbsoluteUrls === false)) {
      assertValidHttpProtocolURL(baseURL, config);
      return combineURLs(baseURL, requestedURL);
    }
    return requestedURL;
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/assertParamsAcyclic.js
  function assertParamsAcyclic(params) {
    const pending = [{ value: params }];
    const active = /* @__PURE__ */ new WeakSet();
    const visited = /* @__PURE__ */ new WeakSet();
    while (pending.length) {
      const { value, done } = pending.pop();
      if (!utils_default.isPlainObject(value) && !utils_default.isArray(value)) continue;
      if (done) {
        active.delete(value);
        continue;
      }
      if (active.has(value)) {
        throw new AxiosError_default(
          "Circular reference detected in params",
          AxiosError_default.ERR_BAD_OPTION_VALUE
        );
      }
      if (visited.has(value)) continue;
      visited.add(value);
      active.add(value);
      pending.push({ value, done: true });
      const keys2 = Object.keys(value);
      if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
        Object.getOwnPropertySymbols(value).forEach((key) => {
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          if (descriptor && descriptor.enumerable) keys2.push(key);
        });
      }
      keys2.forEach((key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") {
          const descriptor = Object.getOwnPropertyDescriptor(value, key);
          if (descriptor && utils_default.hasOwnProp(descriptor, "value")) {
            pending.push({ value: descriptor.value });
          }
        } else {
          pending.push({ value: value[key] });
        }
      });
    }
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/mergeConfig.js
  var headersToObject = (thing) => thing instanceof AxiosHeaders_default ? { ...thing } : thing;
  var ownEnumerableKeys = (thing) => {
    if (Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor) {
      return Object.keys(thing).concat(
        Object.getOwnPropertySymbols(thing).filter((symbol) => {
          const descriptor = Object.getOwnPropertyDescriptor(thing, symbol);
          return descriptor && descriptor.enumerable;
        })
      );
    }
    return Object.keys(thing);
  };
  function mergeParams(a, b) {
    const pending = [];
    const copies = /* @__PURE__ */ new WeakMap();
    const empty = {};
    function copy(target, source) {
      if (!utils_default.isPlainObject(source)) {
        return utils_default.isArray(source) ? source.slice() : source;
      }
      const base = utils_default.isPlainObject(target) ? target : empty;
      let bases = copies.get(source);
      if (!bases) {
        bases = /* @__PURE__ */ new WeakMap();
        copies.set(source, bases);
      }
      if (bases.has(base)) return bases.get(base);
      const result2 = {};
      bases.set(base, result2);
      pending.push({ base, source, result: result2 });
      return result2;
    }
    const result = utils_default.isUndefined(b) ? copy(void 0, a) : copy(a, b);
    while (pending.length) {
      const { base, source, result: target } = pending.pop();
      const baseKeys = new Set(ownEnumerableKeys(base));
      const sourceKeys = new Set(ownEnumerableKeys(source));
      const keys2 = /* @__PURE__ */ new Set([...baseKeys, ...sourceKeys]);
      keys2.forEach((key) => {
        if (key === "__proto__" || key === "constructor" || key === "prototype") return;
        const hasSource = sourceKeys.has(key);
        const value = hasSource ? source[key] : void 0;
        const previous = (!hasSource || utils_default.isPlainObject(value)) && baseKeys.has(key) ? base[key] : void 0;
        target[key] = hasSource ? copy(previous, value) : copy(void 0, previous);
      });
    }
    assertParamsAcyclic(result);
    return result;
  }
  function getMergedValue(target, source, prop, caseless) {
    if (utils_default.isPlainObject(target) && utils_default.isPlainObject(source)) {
      return utils_default.merge.call({ caseless }, target, source);
    } else if (utils_default.isPlainObject(source)) {
      return utils_default.merge({}, source);
    } else if (utils_default.isArray(source)) {
      return source.slice();
    }
    return source;
  }
  function mergeDeepProperties(a, b, prop, caseless) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(a, b, prop, caseless);
    } else if (!utils_default.isUndefined(a)) {
      return getMergedValue(void 0, a, prop, caseless);
    }
  }
  function valueFromConfig2(a, b) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(void 0, b);
    }
  }
  function defaultToConfig2(a, b) {
    if (!utils_default.isUndefined(b)) {
      return getMergedValue(void 0, b);
    } else if (!utils_default.isUndefined(a)) {
      return getMergedValue(void 0, a);
    }
  }
  function getMergedTransitionalOption(config1, config2, prop) {
    const transitional2 = utils_default.hasOwnProp(config2, "transitional") ? config2.transitional : void 0;
    if (!utils_default.isUndefined(transitional2)) {
      if (utils_default.isPlainObject(transitional2)) {
        if (utils_default.hasOwnProp(transitional2, prop)) {
          return transitional2[prop];
        }
      } else {
        return void 0;
      }
    }
    const transitional1 = utils_default.hasOwnProp(config1, "transitional") ? config1.transitional : void 0;
    if (utils_default.isPlainObject(transitional1) && utils_default.hasOwnProp(transitional1, prop)) {
      return transitional1[prop];
    }
    return void 0;
  }
  function mergeDirectKeys(a, b, prop, config1, config2) {
    if (utils_default.hasOwnProp(config2, prop)) {
      return getMergedValue(a, b);
    } else if (utils_default.hasOwnProp(config1, prop)) {
      return getMergedValue(void 0, a);
    }
  }
  function mergeHeaders(a, b, prop) {
    return mergeDeepProperties(headersToObject(a), headersToObject(b), prop, true);
  }
  var hasOwnPropertyDescriptor = Object.freeze({
    __proto__: null,
    value: Object.prototype.hasOwnProperty,
    enumerable: false,
    writable: true,
    configurable: true
  });
  var mergeMap = {
    url: valueFromConfig2,
    method: valueFromConfig2,
    data: valueFromConfig2,
    baseURL: defaultToConfig2,
    transformRequest: defaultToConfig2,
    transformResponse: defaultToConfig2,
    params: mergeParams,
    paramsSerializer: defaultToConfig2,
    timeout: defaultToConfig2,
    timeoutErrorMessage: defaultToConfig2,
    withCredentials: defaultToConfig2,
    withXSRFToken: defaultToConfig2,
    adapter: defaultToConfig2,
    responseType: defaultToConfig2,
    xsrfCookieName: defaultToConfig2,
    xsrfHeaderName: defaultToConfig2,
    onUploadProgress: defaultToConfig2,
    onDownloadProgress: defaultToConfig2,
    decompress: defaultToConfig2,
    maxContentLength: defaultToConfig2,
    maxBodyLength: defaultToConfig2,
    beforeRedirect: defaultToConfig2,
    transport: defaultToConfig2,
    httpAgent: defaultToConfig2,
    httpsAgent: defaultToConfig2,
    cancelToken: defaultToConfig2,
    socketPath: defaultToConfig2,
    allowedSocketPaths: defaultToConfig2,
    responseEncoding: defaultToConfig2,
    validateStatus: mergeDirectKeys,
    headers: mergeHeaders
  };
  function mergeConfig(config1, config2) {
    config1 = config1 || {};
    config2 = config2 || {};
    const config = /* @__PURE__ */ Object.create(null);
    Object.defineProperty(config, "hasOwnProperty", hasOwnPropertyDescriptor);
    const keys2 = ownEnumerableKeys({ ...config1, ...config2 });
    for (let i = 0, len = keys2.length; i < len; i++) {
      const prop = keys2[i];
      if (prop === "__proto__" || prop === "constructor" || prop === "prototype") continue;
      const merge2 = utils_default.hasOwnProp(mergeMap, prop) ? mergeMap[prop] : mergeDeepProperties;
      const a = utils_default.hasOwnProp(config1, prop) ? config1[prop] : void 0;
      const b = utils_default.hasOwnProp(config2, prop) ? config2[prop] : void 0;
      const configValue = merge2 === mergeDirectKeys ? merge2(a, b, prop, config1, config2) : merge2(a, b, prop);
      utils_default.isUndefined(configValue) && merge2 !== mergeDirectKeys || (config[prop] = configValue);
    }
    if (utils_default.hasOwnProp(config2, "validateStatus") && utils_default.isUndefined(config2.validateStatus) && getMergedTransitionalOption(config1, config2, "validateStatusUndefinedResolves") === false) {
      if (utils_default.hasOwnProp(config1, "validateStatus")) {
        config.validateStatus = getMergedValue(void 0, config1.validateStatus);
      } else {
        delete config.validateStatus;
      }
    }
    return config;
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/setFormDataHeaders.js
  var FORM_DATA_CONTENT_HEADERS = ["content-type", "content-length"];
  function setFormDataHeaders(headers, formHeaders, policy) {
    if (policy !== "content-only") {
      headers.set(formHeaders);
      return;
    }
    Object.entries(formHeaders || {}).forEach(([key, val]) => {
      if (FORM_DATA_CONTENT_HEADERS.includes(key.toLowerCase())) {
        headers.set(key, val);
      }
    });
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/resolveConfig.js
  var encodeUTF8 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  var readCookie = (name) => cookies_default.read(name);
  function resolveConfig(config, readXsrfCookie = readCookie) {
    const newConfig = mergeConfig({}, config);
    const own2 = (key) => utils_default.hasOwnProp(newConfig, key) ? newConfig[key] : void 0;
    const data = own2("data");
    let withXSRFToken = own2("withXSRFToken");
    const xsrfHeaderName = own2("xsrfHeaderName");
    const xsrfCookieName = own2("xsrfCookieName");
    let headers = own2("headers");
    const auth = own2("auth");
    const baseURL = own2("baseURL");
    const allowAbsoluteUrls = own2("allowAbsoluteUrls");
    const url = own2("url");
    newConfig.headers = headers = AxiosHeaders_default.from(headers);
    newConfig.url = buildURL(
      buildFullPath(baseURL, url, allowAbsoluteUrls, newConfig),
      own2("params"),
      own2("paramsSerializer")
    );
    if (auth) {
      const username = utils_default.getSafeProp(auth, "username") || "";
      const password = utils_default.getSafeProp(auth, "password") || "";
      const transitional2 = own2("transitional");
      const encodeUsername = transitional2 && utils_default.hasOwnProp(transitional2, "encodeBasicAuthUsername") && transitional2.encodeBasicAuthUsername === true;
      try {
        headers.set(
          "Authorization",
          // Preserve legacy username bytes unless the caller opts in to UTF-8.
          "Basic " + btoa(
            (encodeUsername ? encodeUTF8(username) : username) + ":" + (password ? encodeUTF8(password) : "")
          )
        );
      } catch (e) {
        throw AxiosError_default.from(e, AxiosError_default.ERR_BAD_OPTION_VALUE, config);
      }
    }
    if (utils_default.isFormData(data)) {
      const getHeaders = utils_default.getSafeProp(data, "getHeaders");
      if (platform_default.hasStandardBrowserEnv || platform_default.hasStandardBrowserWebWorkerEnv || utils_default.isReactNative(data)) {
        headers.setContentType(void 0);
      } else if (utils_default.isFunction(getHeaders)) {
        setFormDataHeaders(headers, getHeaders.call(data), own2("formDataHeaderPolicy"));
      }
    }
    if (platform_default.hasStandardBrowserEnv) {
      if (utils_default.isFunction(withXSRFToken)) {
        withXSRFToken = withXSRFToken(newConfig);
      }
      const shouldSendXSRF = withXSRFToken === true || withXSRFToken == null && isURLSameOrigin_default(newConfig.url);
      if (shouldSendXSRF) {
        const xsrfValue = xsrfHeaderName && xsrfCookieName && readXsrfCookie(xsrfCookieName);
        if (xsrfValue) {
          headers.set(xsrfHeaderName, xsrfValue);
        }
      }
    }
    return newConfig;
  }
  var resolveConfig_default = resolveConfig;

  // node_modules/@barchart/common-js/node_modules/axios/lib/adapters/xhr.js
  var isXHRAdapterSupported = typeof XMLHttpRequest !== "undefined";
  var xhr_default = isXHRAdapterSupported && function(config) {
    return new Promise(function dispatchXhrRequest(resolve, reject) {
      let useAsyncXsrf;
      try {
        const store = platform_default.hasStandardBrowserEnv && typeof window !== "undefined" && window.cookieStore;
        useAsyncXsrf = store && utils_default.isFunction(store.get);
      } catch (e) {
      }
      let xsrfCookieName;
      const _config = resolveConfig_default(
        config,
        useAsyncXsrf ? (name) => {
          xsrfCookieName = name;
          return null;
        } : void 0
      );
      let requestData = _config.data;
      const requestHeaders = AxiosHeaders_default.from(_config.headers).normalize();
      let { responseType, onUploadProgress, onDownloadProgress } = _config;
      let onCanceled;
      let timeoutId;
      let uploadThrottled, downloadThrottled;
      let flushUpload, flushDownload, flushDownloadWithEvent;
      function done() {
        clearTimeout(timeoutId);
        try {
          flushUpload && flushUpload();
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        try {
          flushDownload && flushDownload();
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        if (request) {
          downloadThrottled && request.removeEventListener("progress", downloadThrottled);
          if (request.upload) {
            uploadThrottled && request.upload.removeEventListener("progress", uploadThrottled);
            flushUpload && request.upload.removeEventListener("loadend", flushUpload);
          }
        }
        _config.cancelToken && _config.cancelToken.unsubscribe(onCanceled);
        _config.signal && _config.signal.removeEventListener("abort", onCanceled);
      }
      let request = new XMLHttpRequest();
      request.open(_config.method.toUpperCase(), _config.url, true);
      request.timeout = _config.timeout;
      function onloadend(event) {
        if (!request) {
          return;
        }
        if (request.status === 0 && (parseProtocol(normalizeURLForProtocolCheck(_config.url)) || parseProtocol(platform_default.origin)) !== "file" && !(request.responseURL && request.responseURL.startsWith("file:"))) {
          reject(new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request));
          done();
          request = null;
          return;
        }
        try {
          if (event) {
            flushDownloadWithEvent && flushDownloadWithEvent(event);
          } else {
            flushDownload && flushDownload();
          }
        } catch (err) {
          setTimeout(() => {
            throw err;
          });
        }
        if (!request) {
          return;
        }
        const responseHeaders = AxiosHeaders_default.from(
          "getAllResponseHeaders" in request && request.getAllResponseHeaders()
        );
        const responseData = !responseType || responseType === "text" || responseType === "json" ? request.responseText : request.response;
        const response = {
          data: responseData,
          status: request.status,
          statusText: request.statusText,
          headers: responseHeaders,
          config,
          request
        };
        settle(
          function _resolve(value) {
            resolve(value);
            done();
          },
          function _reject(err) {
            reject(err);
            done();
          },
          response
        );
        request = null;
      }
      if ("onloadend" in request) {
        request.onloadend = onloadend;
      } else {
        request.onreadystatechange = function handleLoad() {
          if (!request || request.readyState !== 4) {
            return;
          }
          if (request.status === 0 && !(request.responseURL && request.responseURL.startsWith("file:"))) {
            return;
          }
          setTimeout(onloadend);
        };
      }
      request.onabort = function handleAbort() {
        if (!request) {
          return;
        }
        reject(new AxiosError_default("Request aborted", AxiosError_default.ECONNABORTED, config, request));
        done();
        request = null;
      };
      request.onerror = function handleError(event) {
        const msg = event && event.message ? event.message : "Network Error";
        const err = new AxiosError_default(msg, AxiosError_default.ERR_NETWORK, config, request);
        err.event = event || null;
        reject(err);
        done();
        request = null;
      };
      request.ontimeout = function handleTimeout() {
        if (!request) return;
        let timeoutErrorMessage = _config.timeout ? "timeout of " + _config.timeout + "ms exceeded" : "timeout exceeded";
        const transitional2 = _config.transitional || transitional_default;
        if (_config.timeoutErrorMessage) {
          timeoutErrorMessage = _config.timeoutErrorMessage;
        }
        reject(
          new AxiosError_default(
            timeoutErrorMessage,
            transitional2.clarifyTimeoutError ? AxiosError_default.ETIMEDOUT : AxiosError_default.ECONNABORTED,
            config,
            request
          )
        );
        done();
        request = null;
      };
      requestData === void 0 && requestHeaders.setContentType(null);
      if (!utils_default.isUndefined(_config.withCredentials)) {
        request.withCredentials = !!_config.withCredentials;
      }
      if (responseType && responseType !== "json") {
        request.responseType = _config.responseType;
      }
      if (onDownloadProgress) {
        [downloadThrottled, flushDownload, flushDownloadWithEvent] = progressEventReducer(
          onDownloadProgress,
          true
        );
        request.addEventListener("progress", downloadThrottled);
      }
      if (onUploadProgress && request.upload) {
        [uploadThrottled, flushUpload] = progressEventReducer(onUploadProgress);
        request.upload.addEventListener("progress", uploadThrottled);
        request.upload.addEventListener("loadend", flushUpload);
      }
      if (_config.cancelToken || _config.signal) {
        onCanceled = (cancel) => {
          if (!request) {
            return;
          }
          reject(!cancel || cancel.type ? new CanceledError_default(null, config, request) : cancel);
          const xhr = request;
          done();
          request = null;
          xhr.abort();
        };
        _config.cancelToken && _config.cancelToken.subscribe(onCanceled);
        if (!request) return;
        if (_config.signal) {
          _config.signal.aborted ? onCanceled() : _config.signal.addEventListener("abort", onCanceled);
        }
      }
      if (!request) return;
      const protocol = parseProtocol(_config.url);
      if (protocol && !platform_default.protocols.includes(protocol)) {
        reject(
          new AxiosError_default(
            "Unsupported protocol " + protocol + ":",
            AxiosError_default.ERR_BAD_REQUEST,
            config
          )
        );
        done();
        return;
      }
      const sendRequest = () => {
        if (!request) return;
        if ("setRequestHeader" in request) {
          utils_default.forEach(
            toByteStringHeaderObject(requestHeaders),
            function setRequestHeader(val, key) {
              request.setRequestHeader(key, val);
            }
          );
        }
        request.send(requestData || null);
      };
      if (xsrfCookieName) {
        const now = typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
        const deadline = request.timeout > 0 ? now() + Number(request.timeout) : void 0;
        const abortOnTimeout = () => {
          if (!request) return;
          const xhr = request;
          xhr.ontimeout();
          xhr.abort();
        };
        if (deadline !== void 0) {
          const scheduleTimeout = () => {
            const remaining = deadline - now();
            if (remaining > 0) {
              timeoutId = setTimeout(scheduleTimeout, Math.min(remaining, 2147483647));
            } else {
              abortOnTimeout();
            }
          };
          scheduleTimeout();
        }
        cookies_default.readAsync(xsrfCookieName).then((value) => {
          if (!request) return;
          if (deadline !== void 0 && now() >= deadline) {
            abortOnTimeout();
            return;
          }
          if (value) {
            const headerName = utils_default.hasOwnProp(_config, "xsrfHeaderName") && _config.xsrfHeaderName;
            requestHeaders.set(headerName, value);
          }
          sendRequest();
        }).catch((error) => {
          if (!request) return;
          reject(AxiosError_default.from(error, null, config, request));
          done();
          request = null;
        });
      } else {
        sendRequest();
      }
    });
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/composeSignals.js
  var composeSignals = (signals, timeout) => {
    signals = signals ? signals.filter(Boolean) : [];
    if (!timeout && !signals.length) {
      return;
    }
    const controller = new AbortController();
    let aborted = false;
    const onabort = function(reason) {
      if (!aborted) {
        aborted = true;
        unsubscribe();
        const err = reason instanceof Error ? reason : this.reason;
        controller.abort(
          err instanceof AxiosError_default ? err : new CanceledError_default(err instanceof Error ? err.message : err)
        );
      }
    };
    let timer = timeout && setTimeout(() => {
      timer = null;
      onabort(new AxiosError_default(`timeout of ${timeout}ms exceeded`, AxiosError_default.ETIMEDOUT));
    }, timeout);
    const unsubscribe = () => {
      if (!signals) {
        return;
      }
      timer && clearTimeout(timer);
      timer = null;
      signals.forEach((signal2) => {
        const unsubscribeSignal = utils_default.getSafeProp(signal2, "unsubscribe");
        utils_default.isFunction(unsubscribeSignal) ? unsubscribeSignal.call(signal2, onabort) : signal2.removeEventListener("abort", onabort);
      });
      signals = null;
    };
    signals.forEach((signal2) => {
      if (aborted) {
        return;
      }
      if (signal2.aborted) {
        onabort.call(signal2);
        return;
      }
      signal2.addEventListener("abort", onabort, { once: true });
    });
    const { signal } = controller;
    signal.unsubscribe = () => utils_default.asap(unsubscribe);
    return signal;
  };
  var composeSignals_default = composeSignals;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/trackStream.js
  var streamChunk = function* (chunk, chunkSize) {
    let len = chunk.byteLength;
    if (!chunkSize || len < chunkSize) {
      yield chunk;
      return;
    }
    let pos = 0;
    let end;
    while (pos < len) {
      end = pos + chunkSize;
      yield chunk.slice(pos, end);
      pos = end;
    }
  };
  var readBytes = async function* (iterable, chunkSize) {
    for await (const chunk of readStream(iterable)) {
      yield* streamChunk(chunk, chunkSize);
    }
  };
  var readStream = async function* (stream) {
    if (stream[Symbol.asyncIterator]) {
      yield* stream;
      return;
    }
    const reader = stream.getReader();
    try {
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        yield value;
      }
    } finally {
      await reader.cancel();
    }
  };
  var trackStream = (stream, chunkSize, onProgress, onFinish) => {
    const iterator2 = readBytes(stream, chunkSize);
    let bytes = 0;
    let done;
    let _onFinish = (e) => {
      if (!done) {
        done = true;
        onFinish && onFinish(e);
      }
    };
    return new ReadableStream(
      {
        async pull(controller) {
          try {
            const { done: done2, value } = await iterator2.next();
            if (done2) {
              _onFinish();
              controller.close();
              return;
            }
            let len = value.byteLength;
            if (onProgress) {
              let loadedBytes = bytes += len;
              onProgress(loadedBytes);
            }
            controller.enqueue(new Uint8Array(value));
          } catch (err) {
            iterator2.return().catch(() => {
            });
            _onFinish(err);
            throw err;
          }
        },
        cancel(reason) {
          _onFinish(reason);
          return iterator2.return();
        }
      },
      {
        highWaterMark: 2
      }
    );
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/formDataToBlob.js
  var CRLF = "\r\n";
  var normalizeLines = (value) => String(value).replace(/\r\n|\r|\n/g, CRLF);
  var escapeName = (value) => String(value).replace(
    /[\r\n"]/g,
    (char) => char === "\r" ? "%0D" : char === "\n" ? "%0A" : "%22"
  );
  var stringBytes = (value, normalize) => {
    let length = 0;
    for (let i = 0; i < value.length; i++) {
      const code = value.charCodeAt(i);
      if (normalize && (code === 13 || code === 10)) {
        if (code === 13 && value.charCodeAt(i + 1) === 10) i++;
        length += 2;
      } else if (code < 128) {
        length++;
      } else if (code < 2048) {
        length += 2;
      } else if (code >= 55296 && code <= 56319 && value.charCodeAt(i + 1) >= 56320 && value.charCodeAt(i + 1) <= 57343) {
        length += 4;
        i++;
      } else {
        length += 3;
      }
    }
    return length;
  };
  var FormDataError = class extends TypeError {
    constructor(message, reason) {
      super(message);
      this.name = "FormDataError";
      this.reason = reason;
    }
  };
  function formDataToBlob(form, Blob2, limit, limitError, boundary) {
    if (!utils_default.isFunction(Blob2)) {
      throw new FormDataError("Blob is not supported", "blob");
    }
    if (!utils_default.isString(boundary) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(boundary) || / $/.test(boundary)) {
      throw new FormDataError("Invalid multipart boundary", "boundary");
    }
    const footer = "--" + boundary + "--" + CRLF;
    let length = footer.length;
    const parts = [];
    const checkLength = (extra) => {
      if (length + extra > limit) throw limitError();
    };
    checkLength(0);
    for (const [name, value] of form) {
      const isString2 = utils_default.isString(value);
      const valueLength = isString2 ? stringBytes(value, true) : value.size;
      if (!Number.isFinite(valueLength) || valueLength < 0) {
        throw new FormDataError("Unsupported FormData part size", "part");
      }
      checkLength(
        valueLength + stringBytes(name, true) + (!isString2 && value.name ? stringBytes(value.name, false) : 0) + (!isString2 && value.type ? stringBytes(value.type, false) : 0)
      );
      let header = "--" + boundary + CRLF + 'Content-Disposition: form-data; name="' + escapeName(normalizeLines(name)) + '"';
      if (!isString2) {
        header += '; filename="' + escapeName(utils_default.isString(value.name) ? value.name : "blob") + '"' + CRLF + "Content-Type: " + String(value.type || "application/octet-stream").replace(/[\r\n]/g, "");
      }
      header += CRLF + CRLF;
      const partLength = stringBytes(header, false) + valueLength + CRLF.length;
      checkLength(partLength);
      length += partLength;
      parts.push({ header, value, isString: isString2 });
    }
    const blobParts = [];
    for (const part of parts) {
      blobParts.push(part.header, part.isString ? normalizeLines(part.value) : part.value, CRLF);
    }
    blobParts.push(footer);
    return new Blob2(blobParts, { type: "multipart/form-data; boundary=" + boundary });
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/createMultipartBody.js
  function createMultipartBody(form, Blob2, limit, limitError, boundary) {
    if (!utils_default.isFunction(Blob2)) {
      throw new AxiosError_default("Blob is not supported", AxiosError_default.ERR_NOT_SUPPORT);
    }
    if (boundary === void 0) {
      if (utils_default.isFunction(platform_default.generateString)) {
        boundary = "axios-" + platform_default.generateString(36, "0123456789abcdef");
      } else {
        const crypto = utils_default.global.crypto;
        if (!crypto || !utils_default.isFunction(crypto.getRandomValues)) {
          throw new AxiosError_default("Random byte generation is not supported", AxiosError_default.ERR_NOT_SUPPORT);
        }
        const random = new Uint8Array(18);
        crypto.getRandomValues(random);
        boundary = "axios-" + Array.from(random, (value) => ("0" + value.toString(16)).slice(-2)).join("");
      }
    }
    try {
      return formDataToBlob(form, Blob2, limit, limitError, boundary);
    } catch (error) {
      if (error instanceof FormDataError) {
        const code = error.reason === "boundary" ? AxiosError_default.ERR_BAD_OPTION_VALUE : AxiosError_default.ERR_BAD_REQUEST;
        throw new AxiosError_default(error.message, code);
      }
      throw error;
    }
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
  var isHexDigit = (charCode) => charCode >= 48 && charCode <= 57 || charCode >= 65 && charCode <= 70 || charCode >= 97 && charCode <= 102;
  var isPercentEncodedByte = (str, i, len) => i + 2 < len && isHexDigit(str.charCodeAt(i + 1)) && isHexDigit(str.charCodeAt(i + 2));
  var hexValue = (charCode) => charCode <= 57 ? charCode - 48 : (charCode & 223) - 55;
  var isBase64Char = (charCode) => charCode >= 65 && charCode <= 90 || // A-Z
  charCode >= 97 && charCode <= 122 || // a-z
  charCode >= 48 && charCode <= 57 || // 0-9
  charCode === 43 || // +
  charCode === 47 || // /
  charCode === 45 || // - (base64url)
  charCode === 95;
  var isBase64Whitespace = (charCode) => charCode === 9 || charCode === 10 || charCode === 12 || charCode === 13 || charCode === 32;
  var base64Bytes = (significant) => {
    const groups = Math.floor(significant / 4);
    const remainder = significant % 4;
    return groups * 3 + (remainder === 2 ? 1 : remainder === 3 ? 2 : 0);
  };
  var estimateBase64BufferAllocation = (body) => {
    const len = body.length;
    let padding = 0;
    if (len > 0 && body.charCodeAt(len - 1) === 61) {
      padding++;
      if (len > 1 && body.charCodeAt(len - 2) === 61) {
        padding++;
      }
    }
    return Math.floor((len - padding) * 3 / 4);
  };
  var estimatePercentDecodedBase64Bytes = (body) => {
    const len = body.length;
    let significant = 0;
    let padding = 0;
    let invalid = false;
    for (let i = 0; i < len; i++) {
      let code = body.charCodeAt(i);
      if (code === 37 && isPercentEncodedByte(body, i, len)) {
        code = hexValue(body.charCodeAt(i + 1)) * 16 + hexValue(body.charCodeAt(i + 2));
        i += 2;
      }
      if (isBase64Whitespace(code)) {
        continue;
      }
      if (code === 61) {
        padding++;
        continue;
      }
      if (!isBase64Char(code) || padding > 0) {
        invalid = true;
        continue;
      }
      significant++;
    }
    if (invalid || padding > 2 || padding > 0 && (significant + padding) % 4 !== 0 || significant % 4 === 1) {
      return estimateBase64BufferAllocation(body);
    }
    return base64Bytes(significant);
  };
  var estimateDataURLBytes = (url, estimateBase64, base64Pattern) => {
    if (!url || typeof url !== "string") return 0;
    if (!/^data:/i.test(url)) return 0;
    const comma = url.indexOf(",");
    if (comma < 0) return 0;
    const meta = url.slice(5, comma);
    const body = url.slice(comma + 1);
    const isBase64 = base64Pattern.test(meta);
    if (isBase64) {
      return estimateBase64(body);
    }
    let bytes = 0;
    for (let i = 0, len = body.length; i < len; i++) {
      const c = body.charCodeAt(i);
      if (c === 37 && isPercentEncodedByte(body, i, len)) {
        bytes += 1;
        i += 2;
      } else if (c < 128) {
        bytes += 1;
      } else if (c < 2048) {
        bytes += 2;
      } else if (c >= 55296 && c <= 56319 && i + 1 < len) {
        const next = body.charCodeAt(i + 1);
        if (next >= 56320 && next <= 57343) {
          bytes += 4;
          i++;
        } else {
          bytes += 3;
        }
      } else {
        bytes += 3;
      }
    }
    return bytes;
  };
  function estimateDataURLDecodedBytes(url) {
    const fragmentIndex = typeof url === "string" ? url.indexOf("#") : -1;
    return estimateDataURLBytes(
      fragmentIndex === -1 ? url : url.slice(0, fragmentIndex),
      estimatePercentDecodedBase64Bytes,
      /; *base64[\t\n\f\r ]*$/i
    );
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/env/data.js
  var VERSION = "1.22.0";

  // node_modules/@barchart/common-js/node_modules/axios/lib/adapters/fetch.js
  var DEFAULT_CHUNK_SIZE = 64 * 1024;
  var DEFAULT_REQUEST_OPTIONS = {
    cache: "default",
    redirect: "follow",
    referrer: "about:client",
    referrerPolicy: "",
    mode: "cors",
    integrity: "",
    keepalive: false,
    priority: "auto",
    window: null
  };
  var { isFunction: isFunction2 } = utils_default;
  var encodeUTF82 = (str) => encodeURIComponent(str).replace(
    /%([0-9A-F]{2})/gi,
    (_, hex) => String.fromCharCode(parseInt(hex, 16))
  );
  var decodeURIComponentSafe = (value) => {
    if (!utils_default.isString(value)) {
      return value;
    }
    try {
      return decodeURIComponent(value);
    } catch (error) {
      return value;
    }
  };
  var test = (fn2, ...args) => {
    try {
      return !!fn2(...args);
    } catch (e) {
      return false;
    }
  };
  var ignoreRejection = (result) => {
    try {
      if (result !== null && (typeof result === "object" || typeof result === "function")) {
        const then = result.then;
        if (isFunction2(then)) {
          then.call(result, void 0, utils_default.noop);
        }
      }
    } catch (e) {
    }
  };
  var cancelProbeBody = (body) => {
    if (body == null) {
      return;
    }
    try {
      const cancel = body.cancel;
      if (isFunction2(cancel)) {
        ignoreRejection(cancel.call(body));
      }
    } catch (e) {
    }
  };
  var maybeWithAuthCredentials = (url) => {
    const protocolIndex = url.indexOf("://");
    let urlToCheck = url;
    if (protocolIndex !== -1) {
      urlToCheck = urlToCheck.slice(protocolIndex + 3);
    }
    return urlToCheck.includes("@") || urlToCheck.includes(":");
  };
  var factory = (env) => {
    const globalObject = utils_default.global !== void 0 && utils_default.global !== null ? utils_default.global : globalThis;
    const { ReadableStream: ReadableStream2, TextEncoder } = globalObject;
    env = utils_default.merge.call(
      {
        skipUndefined: true
      },
      {
        Request: globalObject.Request,
        Response: globalObject.Response,
        Blob: globalObject.Blob
      },
      env
    );
    const envFetch = utils_default.hasOwnProp(env, "fetch") ? env.fetch : void 0;
    const { Request, Response, Blob: Blob2 } = env;
    const isFetchSupported = envFetch ? isFunction2(envFetch) : typeof fetch === "function";
    const isRequestSupported = isFunction2(Request);
    const isResponseSupported = isFunction2(Response);
    if (!isFetchSupported) {
      return false;
    }
    const isReadableStreamSupported = isFetchSupported && isFunction2(ReadableStream2);
    const encodeText = isFetchSupported && (typeof TextEncoder === "function" ? /* @__PURE__ */ ((encoder) => (str) => encoder.encode(str))(new TextEncoder()) : async (str) => new Uint8Array(await new Request(str).arrayBuffer()));
    const supportsRequestStream = isRequestSupported && isReadableStreamSupported && test(() => {
      let duplexAccessed = false;
      const request = new Request(platform_default.origin, {
        body: new ReadableStream2(),
        method: "POST",
        get duplex() {
          duplexAccessed = true;
          return "half";
        }
      });
      const hasContentType = request.headers.has("Content-Type");
      if (request.body != null) {
        ignoreRejection(request.body.cancel());
      }
      return duplexAccessed && !hasContentType;
    });
    const supportsResponseStream = isResponseSupported && isReadableStreamSupported && test(() => {
      const probeBody = new Response("").body;
      try {
        return utils_default.isReadableStream(probeBody);
      } finally {
        cancelProbeBody(probeBody);
      }
    });
    const requestDefaults = Object.assign(/* @__PURE__ */ Object.create(null), DEFAULT_REQUEST_OPTIONS);
    if (isRequestSupported && !test(() => new Request(platform_default.origin, requestDefaults))) {
      delete requestDefaults.cache;
      if (!test(() => new Request(platform_default.origin, requestDefaults))) {
        requestDefaults.cache = DEFAULT_REQUEST_OPTIONS.cache;
      }
    }
    const resolvers = {
      stream: supportsResponseStream && ((res) => res.body)
    };
    isFetchSupported && (() => {
      ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((type) => {
        !resolvers[type] && (resolvers[type] = (res, config) => {
          let method = res && res[type];
          if (method) {
            return method.call(res);
          }
          throw new AxiosError_default(
            `Response type '${type}' is not supported`,
            AxiosError_default.ERR_NOT_SUPPORT,
            config
          );
        });
      });
    })();
    const getBodyLength = async (body) => {
      if (body == null) {
        return 0;
      }
      if (utils_default.isBlob(body)) {
        return body.size;
      }
      if (utils_default.isArrayBufferView(body) || utils_default.isArrayBuffer(body)) {
        return body.byteLength;
      }
      if (utils_default.isURLSearchParams(body)) {
        body = body + "";
      }
      if (utils_default.isString(body)) {
        return (await encodeText(body)).byteLength;
      }
    };
    const resolveBodyLength = async (headers, body) => {
      const length = utils_default.toFiniteNumber(headers.getContentLength());
      return length == null ? getBodyLength(body) : length;
    };
    return async (config) => {
      let {
        url,
        method,
        data,
        signal,
        cancelToken,
        timeout,
        onDownloadProgress,
        onUploadProgress,
        responseType,
        headers,
        withCredentials = "same-origin",
        fetchOptions,
        maxContentLength,
        maxBodyLength,
        maxRedirects
      } = resolveConfig_default(config);
      const hasMaxContentLength = utils_default.isNumber(maxContentLength) && maxContentLength > -1;
      const hasMaxBodyLength = utils_default.isNumber(maxBodyLength) && maxBodyLength > -1;
      const own2 = (key) => utils_default.hasOwnProp(config, key) ? config[key] : void 0;
      let _fetch = envFetch || fetch;
      responseType = responseType ? (responseType + "").toLowerCase() : "text";
      let composedSignal = composeSignals_default(
        [signal, cancelToken && cancelToken.toAbortSignal()],
        timeout
      );
      let request = null;
      const unsubscribe = composedSignal && composedSignal.unsubscribe && (() => {
        composedSignal.unsubscribe();
      });
      let requestContentLength;
      let pendingBodyError = null;
      let pendingResponseError = null;
      const maxBodyLengthError = () => new AxiosError_default(
        "Request body larger than maxBodyLength limit",
        AxiosError_default.ERR_BAD_REQUEST,
        config,
        request
      );
      try {
        let auth = void 0;
        const configAuth = own2("auth");
        if (configAuth) {
          const username = utils_default.getSafeProp(configAuth, "username") || "";
          const password = utils_default.getSafeProp(configAuth, "password") || "";
          auth = {
            username,
            password
          };
        }
        let parsedURL;
        if (maybeWithAuthCredentials(url)) {
          parsedURL = new URL(url, platform_default.origin);
          if (!auth && (parsedURL.username || parsedURL.password)) {
            const urlUsername = decodeURIComponentSafe(parsedURL.username);
            const urlPassword = decodeURIComponentSafe(parsedURL.password);
            auth = {
              username: urlUsername,
              password: urlPassword
            };
          }
          if (parsedURL.username || parsedURL.password) {
            parsedURL.username = "";
            parsedURL.password = "";
            url = parsedURL.href;
          }
        }
        if (auth) {
          headers.delete("authorization");
          headers.set(
            "Authorization",
            "Basic " + btoa(encodeUTF82((auth.username || "") + ":" + (auth.password || "")))
          );
        }
        if (hasMaxContentLength && parsedURL && parsedURL.protocol === "data:") {
          const estimated = estimateDataURLDecodedBytes(parsedURL.href);
          if (estimated > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const formContentType = utils_default.isSpecCompliantForm(data) && AxiosHeaders_default.from(own2("headers")).getContentType();
        let formBoundary;
        if (utils_default.isString(formContentType) && /^multipart\/form-data(?:\s*;|$)/i.test(formContentType.trim())) {
          const parameters = AxiosHeaders_default.parseParameters(formContentType);
          if (utils_default.hasOwnProp(parameters, "boundary")) formBoundary = parameters.boundary;
        }
        if (utils_default.isSpecCompliantForm(data) && method !== "get" && method !== "head" && (hasMaxBodyLength || onUploadProgress && supportsRequestStream || formBoundary !== void 0)) {
          data = createMultipartBody(
            data,
            Blob2,
            hasMaxBodyLength ? maxBodyLength : Infinity,
            maxBodyLengthError,
            formBoundary
          );
          headers.setContentType(formBoundary === void 0 ? data.type : formContentType);
          requestContentLength = data.size;
        }
        if (hasMaxBodyLength && method !== "get" && method !== "head") {
          const outboundLength = await getBodyLength(data);
          if (typeof outboundLength === "number" && isFinite(outboundLength)) {
            requestContentLength = outboundLength;
            if (outboundLength > maxBodyLength) {
              throw maxBodyLengthError();
            }
          }
        }
        const mustEnforceStreamBody = hasMaxBodyLength && (utils_default.isReadableStream(data) || utils_default.isStream(data));
        const trackRequestStream = (stream, onProgress, flush) => trackStream(
          stream,
          DEFAULT_CHUNK_SIZE,
          (loadedBytes) => {
            if (hasMaxBodyLength && loadedBytes > maxBodyLength) {
              throw pendingBodyError = maxBodyLengthError();
            }
            onProgress && onProgress(loadedBytes);
          },
          flush
        );
        if (supportsRequestStream && method !== "get" && method !== "head" && (onUploadProgress || mustEnforceStreamBody)) {
          requestContentLength = requestContentLength == null ? await resolveBodyLength(headers, data) : requestContentLength;
          if (requestContentLength !== 0 || mustEnforceStreamBody) {
            let _request = new Request(url, {
              method: "POST",
              body: data,
              duplex: "half"
            });
            let contentTypeHeader;
            if (utils_default.isFormData(data) && (contentTypeHeader = _request.headers.get("content-type"))) {
              headers.setContentType(contentTypeHeader);
            }
            if (_request.body) {
              const [onProgress, flush] = onUploadProgress && progressEventDecorator(
                requestContentLength,
                progressEventReducer(asyncDecorator(onUploadProgress))
              ) || [];
              data = trackRequestStream(_request.body, onProgress, flush);
            }
          }
        } else if (mustEnforceStreamBody && !isRequestSupported && isReadableStreamSupported && method !== "get" && method !== "head") {
          data = trackRequestStream(data);
        } else if (mustEnforceStreamBody && isRequestSupported && !supportsRequestStream && method !== "get" && method !== "head") {
          throw new AxiosError_default(
            "Stream request bodies are not supported by the current fetch implementation",
            AxiosError_default.ERR_NOT_SUPPORT,
            config,
            request
          );
        }
        if (!utils_default.isString(withCredentials)) {
          withCredentials = withCredentials ? "include" : "omit";
        }
        const isCredentialsSupported = isRequestSupported && "credentials" in Request.prototype;
        if (utils_default.isFormData(data)) {
          const contentType = headers.getContentType();
          if (contentType && /^multipart\/form-data/i.test(contentType) && !/boundary=/i.test(contentType)) {
            headers.delete("content-type");
          }
        }
        headers.set("User-Agent", "axios/" + VERSION, false);
        const safeFetchOptions = fetchOptions == null ? fetchOptions : Object.assign(/* @__PURE__ */ Object.create(null), fetchOptions);
        if (safeFetchOptions) {
          delete safeFetchOptions.body;
          delete safeFetchOptions.headers;
          delete safeFetchOptions.method;
          delete safeFetchOptions.signal;
          delete safeFetchOptions.duplex;
          delete safeFetchOptions.credentials;
        }
        const resolvedOptions = Object.assign(/* @__PURE__ */ Object.create(null), safeFetchOptions, {
          signal: composedSignal,
          method: method.toUpperCase(),
          headers: toByteStringHeaderObject(headers.normalize()),
          body: data,
          duplex: "half",
          credentials: isCredentialsSupported ? withCredentials : void 0
        });
        if (isRequestSupported) {
          utils_default.forEach(requestDefaults, (value, key) => {
            if (resolvedOptions[key] === void 0) {
              resolvedOptions[key] = value;
            }
          });
          if (resolvedOptions.signal === void 0) {
            resolvedOptions.signal = null;
          }
          if (resolvedOptions.body === void 0) {
            resolvedOptions.body = null;
          }
        }
        if (maxRedirects === 0) {
          resolvedOptions.redirect = "manual";
          if (safeFetchOptions) {
            safeFetchOptions.redirect = "manual";
          }
        }
        request = isRequestSupported && new Request(url, resolvedOptions);
        let response = await (isRequestSupported ? _fetch(request, safeFetchOptions) : _fetch(url, resolvedOptions));
        const responseHeaders = AxiosHeaders_default.from(response.headers);
        if (hasMaxContentLength) {
          const declaredLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
          if (declaredLength != null && declaredLength > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        const isStreamResponse = supportsResponseStream && (responseType === "stream" || responseType === "response");
        if (supportsResponseStream && response.body && (onDownloadProgress || hasMaxContentLength || isStreamResponse && unsubscribe)) {
          const options = {};
          ["status", "statusText", "headers"].forEach((prop) => {
            options[prop] = response[prop];
          });
          const responseContentLength = utils_default.toFiniteNumber(responseHeaders.getContentLength());
          const [onProgress, flush] = onDownloadProgress && progressEventDecorator(
            responseContentLength,
            progressEventReducer(asyncDecorator(onDownloadProgress), true)
          ) || [];
          let bytesRead = 0;
          const onChunkProgress = (loadedBytes) => {
            if (hasMaxContentLength) {
              bytesRead = loadedBytes;
              if (bytesRead > maxContentLength) {
                throw pendingResponseError = new AxiosError_default(
                  "maxContentLength size of " + maxContentLength + " exceeded",
                  AxiosError_default.ERR_BAD_RESPONSE,
                  config,
                  request
                );
              }
            }
            onProgress && onProgress(loadedBytes);
          };
          response = new Response(
            trackStream(response.body, DEFAULT_CHUNK_SIZE, onChunkProgress, () => {
              flush && flush();
              unsubscribe && unsubscribe();
            }),
            options
          );
        }
        responseType = responseType || "text";
        let responseData = await resolvers[utils_default.findKey(resolvers, responseType) || "text"](
          response,
          config
        );
        if (hasMaxContentLength && !supportsResponseStream && !isStreamResponse) {
          let materializedSize;
          if (responseData != null) {
            if (typeof responseData.byteLength === "number") {
              materializedSize = responseData.byteLength;
            } else if (typeof responseData.size === "number") {
              materializedSize = responseData.size;
            } else if (typeof responseData === "string") {
              materializedSize = typeof TextEncoder === "function" ? new TextEncoder().encode(responseData).byteLength : responseData.length;
            }
          }
          if (typeof materializedSize === "number" && materializedSize > maxContentLength) {
            throw new AxiosError_default(
              "maxContentLength size of " + maxContentLength + " exceeded",
              AxiosError_default.ERR_BAD_RESPONSE,
              config,
              request
            );
          }
        }
        !isStreamResponse && unsubscribe && unsubscribe();
        return await new Promise((resolve, reject) => {
          settle(resolve, reject, {
            data: responseData,
            headers: AxiosHeaders_default.from(response.headers),
            status: response.status,
            statusText: response.statusText,
            config,
            request
          });
        });
      } catch (err) {
        unsubscribe && unsubscribe();
        if (composedSignal && composedSignal.aborted && composedSignal.reason instanceof AxiosError_default) {
          const canceledError = composedSignal.reason;
          canceledError.config = config;
          request && (canceledError.request = request);
          if (err !== canceledError) {
            Object.defineProperty(canceledError, "cause", {
              __proto__: null,
              value: err,
              writable: true,
              enumerable: false,
              configurable: true
            });
          }
          throw canceledError;
        }
        if (pendingBodyError) {
          request && !pendingBodyError.request && (pendingBodyError.request = request);
          throw pendingBodyError;
        }
        if (pendingResponseError) {
          throw pendingResponseError;
        }
        if (err instanceof AxiosError_default) {
          request && !err.request && (err.request = request);
          throw err;
        }
        if (err && err.name === "TypeError" && /Load failed|fetch/i.test(err.message)) {
          const networkError = new AxiosError_default(
            "Network Error",
            AxiosError_default.ERR_NETWORK,
            config,
            request,
            err && err.response
          );
          Object.defineProperty(networkError, "cause", {
            __proto__: null,
            value: err.cause || err,
            writable: true,
            enumerable: false,
            configurable: true
          });
          throw networkError;
        }
        throw AxiosError_default.from(err, err && err.code, config, request, err && err.response);
      }
    };
  };
  var seedCache = /* @__PURE__ */ new Map();
  var createdAdapters = /* @__PURE__ */ new WeakSet();
  var createAdapter = (env) => {
    const adapter2 = factory(env);
    adapter2 && createdAdapters.add(adapter2);
    return adapter2;
  };
  var isFetchAdapter = (adapter2) => createdAdapters.has(adapter2);
  var getFetch = (config) => {
    const env = /* @__PURE__ */ Object.create(null);
    const configuredEnv = config && utils_default.hasOwnProp(config, "env") && config.env;
    ["fetch", "Request", "Response", "Blob"].forEach((key) => {
      if (configuredEnv && utils_default.hasOwnProp(configuredEnv, key)) {
        env[key] = configuredEnv[key];
      }
    });
    const { fetch: fetch2, Request, Response, Blob: Blob2 } = env;
    const seeds = [Request, Response, fetch2, Blob2];
    let len = seeds.length, i = len, seed, target, map2 = seedCache;
    while (i--) {
      seed = seeds[i];
      target = map2.get(seed);
      target === void 0 && map2.set(seed, target = i ? /* @__PURE__ */ new Map() : createAdapter(env));
      map2 = target;
    }
    return target;
  };
  var adapter = getFetch();

  // node_modules/@barchart/common-js/node_modules/axios/lib/adapters/adapters.js
  var knownAdapters = {
    http: null_default,
    xhr: xhr_default,
    fetch: {
      get: getFetch
    }
  };
  utils_default.forEach(knownAdapters, (fn2, value) => {
    if (fn2) {
      try {
        Object.defineProperty(fn2, "name", { __proto__: null, value });
      } catch (e) {
      }
      Object.defineProperty(fn2, "adapterName", { __proto__: null, value });
    }
  });
  var renderReason = (reason) => `- ${reason}`;
  var isResolvedHandle = (adapter2) => utils_default.isFunction(adapter2) || adapter2 === null || adapter2 === false;
  function getAdapter(adapters, config) {
    adapters = utils_default.isArray(adapters) ? adapters : [adapters];
    const { length } = adapters;
    let nameOrAdapter;
    let adapter2;
    const rejectedReasons = {};
    for (let i = 0; i < length; i++) {
      nameOrAdapter = adapters[i];
      let id;
      adapter2 = nameOrAdapter;
      if (!isResolvedHandle(nameOrAdapter)) {
        adapter2 = knownAdapters[(id = String(nameOrAdapter)).toLowerCase()];
        if (adapter2 === void 0) {
          throw new AxiosError_default(`Unknown adapter '${id}'`);
        }
      }
      if (adapter2 && (utils_default.isFunction(adapter2) || (adapter2 = adapter2.get(config)))) {
        break;
      }
      rejectedReasons[id || "#" + i] = adapter2;
    }
    if (!adapter2) {
      const reasons = Object.entries(rejectedReasons).map(
        ([id, state]) => `adapter ${id} ` + (state === false ? "is not supported by the environment" : "is not available in the build")
      );
      let s = length ? reasons.length > 1 ? "since :\n" + reasons.map(renderReason).join("\n") : " " + renderReason(reasons[0]) : "as no adapter specified";
      throw new AxiosError_default(
        `There is no suitable adapter to dispatch the request ` + s,
        AxiosError_default.ERR_NOT_SUPPORT
      );
    }
    return adapter2;
  }
  function isBuiltinAdapter(adapter2) {
    return !!adapter2 && (adapter2 === knownAdapters.xhr || adapter2 === knownAdapters.http || isFetchAdapter(adapter2));
  }
  var adapters_default = {
    /**
     * Resolve an adapter from a list of adapter names or functions.
     * @type {Function}
     */
    getAdapter,
    /**
     * Check whether a resolved adapter is a built-in one.
     * @type {Function}
     */
    isBuiltinAdapter,
    /**
     * Exposes all known adapters
     * @type {Object<string, Function|Object>}
     */
    adapters: knownAdapters
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/assertValidRequestUrl.js
  function assertValidRequestUrl(config, resolveAdapter) {
    const url = utils_default.getSafeProp(config, "url");
    if (url !== null && url !== void 0) {
      return;
    }
    if (utils_default.getSafeProp(config, "baseURL")) {
      return;
    }
    const adapter2 = resolveAdapter();
    const httpAdapter = adapters_default.adapters.http;
    if (httpAdapter && adapter2 === httpAdapter && utils_default.getSafeProp(config, "socketPath")) {
      return;
    }
    if (!adapters_default.isBuiltinAdapter(adapter2)) {
      return;
    }
    throw new AxiosError_default(
      `Invalid URL: url cannot be ${url === null ? "null" : "undefined"} when baseURL is not set`,
      AxiosError_default.ERR_INVALID_URL,
      config
    );
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/dispatchRequest.js
  function throwIfCancellationRequested(config) {
    if (config.cancelToken) {
      config.cancelToken.throwIfRequested();
    }
    if (config.signal && config.signal.aborted) {
      throw new CanceledError_default(null, config);
    }
  }
  function resolveClock() {
    return typeof performance !== "undefined" && utils_default.isFunction(performance.now) ? () => performance.now() : Date.now;
  }
  function elapsedSince(now, start) {
    return Math.max(0, Math.round(now() - start));
  }
  function dispatchRequest(_config) {
    const config = utils_default.toSafeFlatObject(_config);
    throwIfCancellationRequested(config);
    config.headers = AxiosHeaders_default.from(utils_default.getSafeProp(config, "headers"));
    config.data = transformData.call(config, config.transformRequest);
    if (["post", "put", "patch"].indexOf(config.method) !== -1) {
      config.headers.setContentType("application/x-www-form-urlencoded", false);
    }
    const adapter2 = adapters_default.getAdapter(config.adapter || defaults_default.adapter, config);
    assertValidRequestUrl(config, () => adapter2);
    const now = resolveClock();
    const start = now();
    return adapter2(config).then(
      function onAdapterResolution(response) {
        throwIfCancellationRequested(config);
        response.duration = elapsedSince(now, start);
        config.response = response;
        try {
          response.data = transformData.call(config, config.transformResponse, response);
        } finally {
          delete config.response;
        }
        response.headers = AxiosHeaders_default.from(response.headers);
        return response;
      },
      function onAdapterRejection(reason) {
        if (!isCancel(reason)) {
          throwIfCancellationRequested(config);
          if (reason && reason.response) {
            reason.response.duration = elapsedSince(now, start);
            config.response = reason.response;
            try {
              reason.response.data = transformData.call(
                config,
                config.transformResponse,
                reason.response
              );
            } finally {
              delete config.response;
            }
            reason.response.headers = AxiosHeaders_default.from(reason.response.headers);
          }
        }
        return Promise.reject(reason);
      }
    );
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/validator.js
  var validators = {};
  ["object", "boolean", "number", "function", "string", "symbol"].forEach((type, i) => {
    validators[type] = function validator2(thing) {
      return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
    };
  });
  var deprecatedWarnings = {};
  validators.transitional = function transitional(validator2, version, message) {
    function formatMessage(opt, desc) {
      return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
    }
    return (value, opt, opts) => {
      if (validator2 === false) {
        throw new AxiosError_default(
          formatMessage(opt, " has been removed" + (version ? " in " + version : "")),
          AxiosError_default.ERR_DEPRECATED
        );
      }
      if (version && !deprecatedWarnings[opt]) {
        deprecatedWarnings[opt] = true;
        console.warn(
          formatMessage(
            opt,
            " has been deprecated since v" + version + " and will be removed in the near future"
          )
        );
      }
      return validator2 ? validator2(value, opt, opts) : true;
    };
  };
  validators.spelling = function spelling(correctSpelling) {
    return (value, opt) => {
      console.warn(`${opt} is likely a misspelling of ${correctSpelling}`);
      return true;
    };
  };
  function assertOptions(options, schema, allowUnknown) {
    if (typeof options !== "object" || options === null) {
      throw new AxiosError_default("options must be an object", AxiosError_default.ERR_BAD_OPTION_VALUE);
    }
    const keys2 = Object.keys(options);
    let i = keys2.length;
    while (i-- > 0) {
      const opt = keys2[i];
      const validator2 = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
      if (validator2) {
        const value = options[opt];
        const result = value === void 0 || validator2(value, opt, options);
        if (result !== true) {
          throw new AxiosError_default(
            "option " + opt + " must be " + result,
            AxiosError_default.ERR_BAD_OPTION_VALUE
          );
        }
        continue;
      }
      if (allowUnknown !== true) {
        throw new AxiosError_default("Unknown option " + opt, AxiosError_default.ERR_BAD_OPTION);
      }
    }
  }
  var validator_default = {
    assertOptions,
    validators
  };

  // node_modules/@barchart/common-js/node_modules/axios/lib/core/Axios.js
  var validators2 = validator_default.validators;
  var isHeadersBucket = (value) => {
    if (value == null || utils_default.isPlainObject(value) || value instanceof AxiosHeaders_default) {
      return true;
    }
    try {
      return utils_default.isObject(value) && utils_default.getSafeProp(value, Symbol.toStringTag) === "AxiosHeaders" && [
        "toJSON",
        "set",
        "get",
        "has",
        "delete",
        "clear",
        "normalize",
        "concat",
        "toString",
        Symbol.iterator
      ].every((method) => utils_default.isFunction(utils_default.getSafeProp(value, method)));
    } catch (e) {
      return false;
    }
  };
  var Axios = class {
    constructor(instanceConfig) {
      this.defaults = instanceConfig || {};
      this.interceptors = {
        request: new InterceptorManager_default(),
        response: new InterceptorManager_default()
      };
    }
    /**
     * Dispatch a request
     *
     * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
     * @param {?Object} config
     *
     * @returns {Promise} The Promise to be fulfilled
     */
    async request(configOrUrl, config) {
      try {
        return await this._request(configOrUrl, config);
      } catch (err) {
        if (err instanceof Error) {
          try {
            let dummy = {};
            Error.captureStackTrace ? Error.captureStackTrace(dummy) : dummy = new Error();
            const dummyStack = dummy.stack;
            let stack = "";
            if (typeof dummyStack === "string") {
              const firstNewlineIndex = dummyStack.indexOf("\n");
              stack = firstNewlineIndex === -1 ? "" : dummyStack.slice(firstNewlineIndex + 1);
            }
            if (!err.stack) {
              err.stack = stack;
            } else if (stack) {
              const firstNewlineIndex = stack.indexOf("\n");
              const secondNewlineIndex = firstNewlineIndex === -1 ? -1 : stack.indexOf("\n", firstNewlineIndex + 1);
              const duplicateCheckSuffix = secondNewlineIndex === -1 ? stack : stack.slice(secondNewlineIndex + 1);
              const currentStack = String(err.stack);
              const causeIndex = getCauseStackIndex(err, currentStack);
              const stackHead = causeIndex === -1 ? currentStack : currentStack.slice(0, causeIndex);
              const causeSection = causeIndex === -1 ? "" : currentStack.slice(causeIndex);
              if (!stackHead.endsWith(duplicateCheckSuffix)) {
                err.stack = stackHead + "\n" + stack + causeSection;
              }
            }
          } catch (e) {
          }
        }
        throw err;
      }
    }
    _request(configOrUrl, config) {
      if (typeof configOrUrl === "string") {
        config = config || {};
        config.url = configOrUrl;
      } else {
        config = configOrUrl || {};
      }
      config = mergeConfig(this.defaults, config);
      const { transitional: transitional2, paramsSerializer, headers } = config;
      if (transitional2 !== void 0) {
        validator_default.assertOptions(
          transitional2,
          {
            silentJSONParsing: validators2.transitional(validators2.boolean),
            forcedJSONParsing: validators2.transitional(validators2.boolean),
            clarifyTimeoutError: validators2.transitional(validators2.boolean),
            legacyInterceptorReqResOrdering: validators2.transitional(validators2.boolean),
            advertiseZstdAcceptEncoding: validators2.transitional(validators2.boolean),
            validateStatusUndefinedResolves: validators2.transitional(validators2.boolean),
            encodeBasicAuthUsername: validators2.transitional(validators2.boolean)
          },
          false
        );
      }
      if (paramsSerializer != null) {
        if (utils_default.isFunction(paramsSerializer)) {
          config.paramsSerializer = {
            serialize: paramsSerializer
          };
        } else {
          validator_default.assertOptions(
            paramsSerializer,
            {
              encode: validators2.function,
              serialize: validators2.function
            },
            true
          );
        }
      }
      if (config.allowAbsoluteUrls !== void 0) {
      } else if (utils_default.hasOwnProp(this.defaults, "allowAbsoluteUrls") && this.defaults.allowAbsoluteUrls !== void 0) {
        config.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls;
      } else {
        config.allowAbsoluteUrls = true;
      }
      validator_default.assertOptions(
        config,
        {
          baseUrl: validators2.spelling("baseURL"),
          withXsrfToken: validators2.spelling("withXSRFToken")
        },
        true
      );
      config.method = (utils_default.getSafeProp(config, "method") || utils_default.getSafeProp(this.defaults, "method") || "get").toLowerCase();
      const commonHeaders = utils_default.getSafeProp(headers, "common");
      const methodHeaders = utils_default.getSafeProp(headers, config.method);
      const contextHeaders = headers && utils_default.merge(
        isHeadersBucket(commonHeaders) ? commonHeaders : void 0,
        isHeadersBucket(methodHeaders) ? methodHeaders : void 0
      );
      headers && utils_default.forEach(methodList_default.concat("common"), (method) => {
        if (isHeadersBucket(utils_default.getSafeProp(headers, method))) {
          delete headers[method];
        }
      });
      config.headers = AxiosHeaders_default.concat(contextHeaders, headers);
      const requestInterceptorChain = [];
      let synchronousRequestInterceptors = true;
      this.interceptors.request.forEach(function unshiftRequestInterceptors(interceptor) {
        if (typeof interceptor.runWhen === "function" && interceptor.runWhen(config) === false) {
          return;
        }
        synchronousRequestInterceptors = synchronousRequestInterceptors && interceptor.synchronous;
        const transitional3 = config.transitional || transitional_default;
        const legacyInterceptorReqResOrdering = transitional3 && transitional3.legacyInterceptorReqResOrdering;
        if (legacyInterceptorReqResOrdering) {
          requestInterceptorChain.unshift(interceptor.fulfilled, interceptor.rejected);
        } else {
          requestInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
        }
      });
      const responseInterceptorChain = [];
      this.interceptors.response.forEach(function pushResponseInterceptors(interceptor) {
        responseInterceptorChain.push(interceptor.fulfilled, interceptor.rejected);
      });
      let promise;
      let i = 0;
      let len;
      if (!synchronousRequestInterceptors) {
        const chain = [dispatchRequest.bind(this), void 0];
        chain.unshift(...requestInterceptorChain);
        chain.push(...responseInterceptorChain);
        len = chain.length;
        promise = Promise.resolve(config);
        while (i < len) {
          promise = promise.then(chain[i++], chain[i++]);
        }
        return promise;
      }
      len = requestInterceptorChain.length;
      let newConfig = config;
      while (i < len) {
        const onFulfilled = requestInterceptorChain[i++];
        const onRejected = requestInterceptorChain[i++];
        try {
          newConfig = onFulfilled ? onFulfilled(newConfig) : newConfig;
        } catch (error) {
          if (!onRejected) {
            promise = Promise.reject(error);
            break;
          }
          try {
            const rejectedResult = onRejected.call(this, error);
            if (utils_default.isThenable(rejectedResult)) {
              promise = Promise.resolve(rejectedResult).then(
                () => dispatchRequest.call(this, newConfig)
              );
            }
          } catch (rejectedError) {
            promise = Promise.reject(rejectedError);
          }
          break;
        }
      }
      if (!promise) {
        try {
          promise = dispatchRequest.call(this, newConfig);
        } catch (error) {
          promise = Promise.reject(error);
        }
      }
      i = 0;
      len = responseInterceptorChain.length;
      while (i < len) {
        promise = promise.then(responseInterceptorChain[i++], responseInterceptorChain[i++]);
      }
      return promise;
    }
    getUri(config) {
      config = mergeConfig(this.defaults, config);
      assertValidRequestUrl(
        config,
        () => adapters_default.getAdapter(config.adapter || defaults_default.adapter, config)
      );
      const fullPath = buildFullPath(config.baseURL, config.url, config.allowAbsoluteUrls, config);
      return buildURL(fullPath, config.params, config.paramsSerializer);
    }
  };
  utils_default.forEach(["delete", "get", "head", "options"], function forEachMethodNoData(method) {
    Axios.prototype[method] = async function(url, config) {
      return this.request(
        mergeConfig(config || {}, {
          method,
          url,
          data: config && utils_default.hasOwnProp(config, "data") ? config.data : void 0
        })
      );
    };
  });
  utils_default.forEach(["post", "put", "patch", "query"], function forEachMethodWithData(method) {
    function generateHTTPMethod(isForm) {
      return async function httpMethod(url, data, config) {
        return this.request(
          mergeConfig(config || {}, {
            method,
            headers: isForm ? {
              "Content-Type": "multipart/form-data"
            } : {},
            url,
            data
          })
        );
      };
    }
    Axios.prototype[method] = generateHTTPMethod();
    if (method !== "query") {
      Axios.prototype[method + "Form"] = generateHTTPMethod(true);
    }
  });
  var Axios_default = Axios;

  // node_modules/@barchart/common-js/node_modules/axios/lib/cancel/CancelToken.js
  var CancelToken = class _CancelToken {
    constructor(executor) {
      if (typeof executor !== "function") {
        throw new TypeError("executor must be a function.");
      }
      let resolvePromise;
      this.promise = new Promise(function promiseExecutor(resolve) {
        resolvePromise = resolve;
      });
      const token = this;
      this.promise.then((cancel) => {
        if (!token._listeners) return;
        let i = token._listeners.length;
        while (i-- > 0) {
          token._listeners[i](cancel);
        }
        token._listeners = null;
      });
      this.promise.then = (onfulfilled) => {
        let _resolve;
        const promise = new Promise((resolve) => {
          token.subscribe(resolve);
          _resolve = resolve;
        }).then(onfulfilled);
        promise.cancel = function reject() {
          token.unsubscribe(_resolve);
        };
        return promise;
      };
      executor(function cancel(message, config, request) {
        if (token.reason) {
          return;
        }
        token.reason = new CanceledError_default(message, config, request);
        resolvePromise(token.reason);
      });
    }
    /**
     * Throws a `CanceledError` if cancellation has been requested.
     */
    throwIfRequested() {
      if (this.reason) {
        throw this.reason;
      }
    }
    /**
     * Subscribe to the cancel signal
     */
    subscribe(listener) {
      if (this.reason) {
        listener(this.reason);
        return;
      }
      if (this._listeners) {
        this._listeners.push(listener);
      } else {
        this._listeners = [listener];
      }
    }
    /**
     * Unsubscribe from the cancel signal
     */
    unsubscribe(listener) {
      if (!this._listeners) {
        return;
      }
      const index = this._listeners.indexOf(listener);
      if (index !== -1) {
        this._listeners.splice(index, 1);
      }
    }
    toAbortSignal() {
      const controller = new AbortController();
      const abort = (err) => {
        controller.abort(err);
      };
      this.subscribe(abort);
      controller.signal.unsubscribe = () => this.unsubscribe(abort);
      return controller.signal;
    }
    /**
     * Returns an object that contains a new `CancelToken` and a function that, when called,
     * cancels the `CancelToken`.
     */
    static source() {
      let cancel;
      const token = new _CancelToken(function executor(c) {
        cancel = c;
      });
      return {
        token,
        cancel
      };
    }
  };
  var CancelToken_default = CancelToken;

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/spread.js
  function spread(callback) {
    return function wrap(arr) {
      return callback.apply(null, arr);
    };
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/isAxiosError.js
  function isAxiosError(payload) {
    return utils_default.isObject(payload) && payload.isAxiosError === true;
  }

  // node_modules/@barchart/common-js/node_modules/axios/lib/helpers/HttpStatusCode.js
  var HttpStatusCode = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    /**
     * @deprecated Use `ContentTooLarge` instead.
     */
    PayloadTooLarge: 413,
    ContentTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    /**
     * @deprecated Use `UnprocessableContent` instead.
     */
    UnprocessableEntity: 422,
    UnprocessableContent: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerReturnsAnUnknownError: 520,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
  };
  Object.entries(HttpStatusCode).forEach(([key, value]) => {
    if (HttpStatusCode[value] === void 0) {
      HttpStatusCode[value] = key;
    }
  });
  var HttpStatusCode_default = HttpStatusCode;

  // node_modules/@barchart/common-js/node_modules/axios/lib/axios.js
  function createInstance(defaultConfig) {
    const context = new Axios_default(defaultConfig);
    const instance = bind(Axios_default.prototype.request, context);
    utils_default.extend(instance, Axios_default.prototype, context, { allOwnKeys: true });
    utils_default.extend(instance, context, null, { allOwnKeys: true });
    instance.create = function create2(instanceConfig) {
      return createInstance(mergeConfig(defaultConfig, instanceConfig));
    };
    return instance;
  }
  var axios = createInstance(defaults_default);
  axios.Axios = Axios_default;
  axios.CanceledError = CanceledError_default;
  axios.CancelToken = CancelToken_default;
  axios.isCancel = isCancel;
  axios.VERSION = VERSION;
  axios.toFormData = toFormData_default;
  axios.AxiosError = AxiosError_default;
  axios.Cancel = axios.CanceledError;
  axios.all = function all(promises) {
    return Promise.all(promises);
  };
  axios.spread = spread;
  axios.isAxiosError = isAxiosError;
  axios.mergeConfig = mergeConfig;
  axios.AxiosHeaders = AxiosHeaders_default;
  axios.formToJSON = (thing) => formDataToJSON_default(utils_default.isHTMLForm(thing) ? new FormData(thing) : thing);
  axios.getAdapter = adapters_default.getAdapter;
  axios.HttpStatusCode = HttpStatusCode_default;
  axios.default = axios;
  var axios_default = axios;

  // node_modules/@barchart/common-js/node_modules/axios/index.js
  var {
    Axios: Axios2,
    AxiosError: AxiosError2,
    CanceledError: CanceledError2,
    isCancel: isCancel2,
    CancelToken: CancelToken2,
    VERSION: VERSION2,
    all: all2,
    Cancel,
    isAxiosError: isAxiosError2,
    spread: spread2,
    toFormData: toFormData2,
    AxiosHeaders: AxiosHeaders2,
    HttpStatusCode: HttpStatusCode2,
    formToJSON,
    getAdapter: getAdapter2,
    mergeConfig: mergeConfig2,
    create
  } = axios_default;

  // node_modules/@barchart/common-js/lang/is.js
  function number(candidate) {
    return typeof candidate === "number" && !isNaN(candidate);
  }
  function integer(candidate) {
    return typeof candidate === "number" && !isNaN(candidate) && (candidate | 0) === candidate;
  }
  function string(candidate) {
    return typeof candidate === "string";
  }
  function date(candidate) {
    return candidate instanceof Date;
  }
  function regexp(candidate) {
    return candidate instanceof RegExp;
  }
  function fn(candidate) {
    return typeof candidate === "function";
  }
  function array(candidate) {
    return Array.isArray(candidate);
  }
  function boolean(candidate) {
    return typeof candidate === "boolean";
  }
  function object(candidate) {
    return typeof candidate === "object" && candidate !== null;
  }
  function nil(candidate) {
    return candidate === null;
  }
  function undef(candidate) {
    return candidate === void 0;
  }

  // node_modules/@barchart/common-js/lang/assert.js
  var nativeTypes = [String, Number, Function, Boolean, Date, Array, Object, RegExp];
  function checkArgumentType(variable, variableName, type, typeDescription, index) {
    if (type === String) {
      if (!string(variable)) {
        throwInvalidTypeError(variableName, "string", index);
      }
    } else if (type === Number) {
      if (!number(variable)) {
        throwInvalidTypeError(variableName, "number", index);
      }
    } else if (type === Function) {
      if (!fn(variable)) {
        throwInvalidTypeError(variableName, "function", index);
      }
    } else if (type === Boolean) {
      if (!boolean(variable)) {
        throwInvalidTypeError(variableName, "boolean", index);
      }
    } else if (type === Date) {
      if (!date(variable)) {
        throwInvalidTypeError(variableName, "date", index);
      }
    } else if (type === RegExp) {
      if (!regexp(variable)) {
        throwInvalidTypeError(variableName, "RegExp", index);
      }
    } else if (type === Array) {
      if (!array(variable)) {
        throwInvalidTypeError(variableName, "array", index);
      }
    } else if (!(variable instanceof (type || Object))) {
      throwInvalidTypeError(variableName, typeDescription, index);
    }
  }
  function throwInvalidTypeError(variableName, typeDescription, index) {
    let message;
    if (typeof index === "number") {
      message = `The argument [ ${variableName || "unspecified"} ], at index [ ${index.toString()} ] must be a [ ${typeDescription || "unknown"} ]`;
    } else {
      message = `The argument [ ${variableName || "unspecified"} ] must be a [ ${typeDescription || "Object"} ]`;
    }
    throw new Error(message);
  }
  function throwCustomValidationError(variableName, predicateDescription) {
    throw new Error(`The argument [ ${variableName || "unspecified"} ] failed a validation check [ ${predicateDescription || "No description available"} ]`);
  }
  function argumentIsRequired(variable, variableName, type, typeDescription) {
    checkArgumentType(variable, variableName, type, typeDescription);
  }
  function argumentIsOptional(variable, variableName, type, typeDescription, predicate, predicateDescription) {
    if (variable === null || variable === void 0) {
      return;
    }
    checkArgumentType(variable, variableName, type, typeDescription);
    if (fn(predicate) && !predicate(variable)) {
      throwCustomValidationError(variableName, predicateDescription);
    }
  }
  function argumentIsArray(variable, variableName, itemConstraint, itemConstraintDescription) {
    argumentIsRequired(variable, variableName, Array);
    if (itemConstraint) {
      let itemValidator;
      if (nativeTypes.includes(itemConstraint)) {
        itemValidator = (value, index) => checkArgumentType(value, variableName, itemConstraint, itemConstraintDescription, index);
      } else {
        itemValidator = (value, index) => {
          if (itemConstraint.prototype !== void 0 && value instanceof itemConstraint) {
            return;
          }
          itemConstraint(value, `${variableName}[${index}]`);
        };
      }
      variable.forEach((v, i) => {
        itemValidator(v, i);
      });
    }
  }
  function argumentIsValid(variable, variableName, predicate, predicateDescription) {
    if (!predicate(variable)) {
      throwCustomValidationError(variableName, predicateDescription);
    }
  }

  // node_modules/@barchart/common-js/lang/array.js
  function indexBy(a, keySelector) {
    argumentIsArray(a, "a");
    argumentIsRequired(keySelector, "keySelector", Function);
    return a.reduce((map2, item) => {
      const key = keySelector(item);
      if (Object.prototype.hasOwnProperty.call(map2, key)) {
        throw new Error("Unable to index array. A duplicate key exists.");
      }
      map2[key] = item;
      return map2;
    }, {});
  }
  function flatten(a, recursive) {
    argumentIsArray(a, "a");
    argumentIsOptional(recursive, "recursive", Boolean);
    const empty = [];
    let flat = empty.concat.apply(empty, a);
    if (recursive && flat.some((x) => array(x))) {
      flat = flatten(flat, true);
    }
    return flat;
  }
  function differenceBy(a, b, keySelector) {
    argumentIsArray(a, "a");
    argumentIsArray(b, "b");
    argumentIsRequired(keySelector, "keySelector", Function);
    const returnRef = [];
    a.forEach((candidate) => {
      const candidateKey = keySelector(candidate);
      const exclude = b.some((comparison) => candidateKey === keySelector(comparison));
      if (!exclude) {
        returnRef.push(candidate);
      }
    });
    return returnRef;
  }
  function differenceSymmetric(a, b) {
    return differenceSymmetricBy(a, b, (item) => item);
  }
  function differenceSymmetricBy(a, b, keySelector) {
    return unionBy(differenceBy(a, b, keySelector), differenceBy(b, a, keySelector), keySelector);
  }
  function unionBy(a, b, keySelector) {
    argumentIsArray(a, "a");
    argumentIsArray(b, "b");
    argumentIsRequired(keySelector, "keySelector", Function);
    const returnRef = a.slice();
    b.forEach((candidate) => {
      const candidateKey = keySelector(candidate);
      const exclude = returnRef.some((comparison) => candidateKey === keySelector(comparison));
      if (!exclude) {
        returnRef.push(candidate);
      }
    });
    return returnRef;
  }

  // node_modules/@barchart/common-js/lang/attributes.js
  function getPropertyNameArray(propertyNames, separator = ".") {
    let returnRef;
    if (array(propertyNames)) {
      returnRef = propertyNames;
    } else {
      returnRef = propertyNames.split(separator);
    }
    return returnRef;
  }
  function getPropertyTarget(target, propertyNameArray, create2) {
    let propertyTarget = target;
    for (let i = 0; i < propertyNameArray.length - 1; i++) {
      let propertyName = propertyNameArray[i];
      if (Object.prototype.hasOwnProperty.call(propertyTarget, propertyName) && !nil(propertyTarget[propertyName]) && !undef(propertyTarget[propertyName])) {
        propertyTarget = propertyTarget[propertyName];
      } else if (create2) {
        propertyTarget = propertyTarget[propertyName] = {};
      } else {
        propertyTarget = null;
        break;
      }
    }
    return propertyTarget;
  }
  function last(array2) {
    if (array2.length !== 0) {
      return array2[array2.length - 1];
    } else {
      return null;
    }
  }
  function has(target, propertyNames, separator) {
    argumentIsRequired(target, "target", Object);
    if (array(propertyNames)) {
      argumentIsArray(propertyNames, "propertyNames", String);
    } else {
      argumentIsRequired(propertyNames, "propertyNames", String);
    }
    const propertyNameArray = getPropertyNameArray(propertyNames, separator);
    const propertyTarget = getPropertyTarget(target, propertyNameArray, false);
    return propertyTarget !== null && Object.prototype.hasOwnProperty.call(propertyTarget, last(propertyNameArray));
  }
  function read(target, propertyNames, separator) {
    argumentIsRequired(target, "target", Object);
    if (array(propertyNames)) {
      argumentIsArray(propertyNames, "propertyNames", String);
    } else {
      argumentIsRequired(propertyNames, "propertyNames", String);
    }
    const propertyNameArray = getPropertyNameArray(propertyNames, separator);
    const propertyTarget = getPropertyTarget(target, propertyNameArray, false);
    let returnRef;
    if (propertyTarget) {
      const propertyName = last(propertyNameArray);
      returnRef = propertyTarget[propertyName];
    } else {
      returnRef = void 0;
    }
    return returnRef;
  }
  function write(target, propertyNames, value, separator) {
    argumentIsRequired(target, "target", Object);
    if (array(propertyNames)) {
      argumentIsArray(propertyNames, "propertyNames", String);
    } else {
      argumentIsRequired(propertyNames, "propertyNames", String);
    }
    const propertyNameArray = getPropertyNameArray(propertyNames, separator);
    const propertyTarget = getPropertyTarget(target, propertyNameArray, true);
    const propertyName = last(propertyNameArray);
    propertyTarget[propertyName] = value;
  }

  // node_modules/@barchart/common-js/lang/promise.js
  async function map(items, mapper, concurrency) {
    argumentIsArray(items, "items");
    argumentIsRequired(mapper, "mapper", Function);
    argumentIsOptional(concurrency, "concurrency", Number);
    const c = Math.max(0, concurrency || 0);
    let mapPromise;
    if (c === 0 || items.length === 0) {
      mapPromise = Promise.all(items.map((item) => mapper(item)));
    } else {
      const total = items.length;
      let active = 0;
      let complete = 0;
      let failure = false;
      const results = new Array(total);
      const executors = items.map((item, index) => {
        return async () => {
          const result = await mapper(item);
          results[index] = result;
        };
      });
      mapPromise = build((resolveCallback, rejectCallback) => {
        const execute = () => {
          if (!(executors.length > 0 && c > active && !failure)) {
            return;
          }
          active = active + 1;
          const executor = executors.shift();
          (async () => {
            try {
              await executor();
              if (failure) {
                return;
              }
              active = active - 1;
              complete = complete + 1;
              if (complete < total) {
                execute();
              } else {
                resolveCallback(results);
              }
            } catch (error) {
              failure = true;
              rejectCallback(error);
            }
          })();
          execute();
        };
        execute();
      });
    }
    return mapPromise;
  }
  async function pipeline(functions, input) {
    argumentIsArray(functions, "functions", Function);
    let result = await input;
    for (let i = 0; i < functions.length; i++) {
      result = await functions[i](result);
    }
    return result;
  }
  async function build(executor) {
    return new Promise((resolve, reject) => {
      try {
        executor(resolve, reject);
      } catch (e) {
        reject(e);
      }
    });
  }

  // node_modules/@barchart/common-js/api/http/definitions/Parameter.js
  var Parameter = class {
    #description;
    #key;
    #extractor;
    #optional;
    /**
     * @param {string} description
     * @param {string} key
     * @param {parameterValueCallback} extractor
     * @param {boolean=} optional
     */
    constructor(description, key, extractor, optional) {
      this.#description = description || null;
      this.#key = key || null;
      this.#extractor = extractor || null;
      this.#optional = boolean(optional) && optional;
    }
    /**
     * The human-readable description of the parameter.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * The name of the parameter.
     *
     * @public
     * @returns {string}
     */
    get key() {
      return this.#key;
    }
    /**
     * A function for extracting the parameter's value.
     *
     * @public
     * @returns {parameterValueCallback}
     */
    get extractor() {
      return this.#extractor;
    }
    /**
     * Indicates if the parameter is required.
     *
     * @public
     * @returns {boolean}
     */
    get optional() {
      return this.#optional;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!string(this.key) || this.key.length === 0) {
        throw new Error("Parameter key must be a non-zero length string");
      }
      if (!fn(this.#extractor)) {
        throw new Error("Parameter extractor must be a function.");
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Parameter]`;
    }
  };

  // node_modules/@barchart/common-js/api/http/definitions/Parameters.js
  var Parameters = class _Parameters {
    #parameters;
    /**
     * @param {Parameter[]=} parameters
     */
    constructor(parameters) {
      this.#parameters = parameters || [];
    }
    /**
     * The list of {@link Parameter} items.
     *
     * @public
     * @returns {Parameter[]}
     */
    get parameters() {
      return this.#parameters;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!array(this.#parameters)) {
        throw new Error("Parameters must be an array.");
      }
      if (this.#parameters.some((p) => !(p instanceof Parameter))) {
        throw new Error("All parameter items must be instances of Parameters.");
      }
      this.#parameters.forEach((p) => p.validate());
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Parameters]`;
    }
    /**
     * Merges two {@link Parameters} collections.
     *
     * @public
     * @static
     * @param {Parameters} a
     * @param {Parameters} b
     * @returns {Parameters}
     */
    static merge(a, b) {
      return new _Parameters(a.parameters.slice(0).concat(b.parameters.filter((candidate) => !a.parameters.some((existing) => existing.key === candidate.key))));
    }
  };

  // node_modules/@barchart/common-js/lang/Enum.js
  var types = /* @__PURE__ */ new Map();
  var Enum = class _Enum {
    #code;
    #description;
    #mapping;
    /**
     * @param {string} code - The unique code of the enumeration item.
     * @param {string} description - A description of the enumeration item.
     * @param {number=} mapping - An alternate key value (used when external systems identify enumeration items using integer values).
     */
    constructor(code, description, mapping) {
      argumentIsRequired(code, "code", String);
      argumentIsRequired(description, "description", String);
      argumentIsOptional(mapping, "mapping", Number);
      if (number(mapping)) {
        argumentIsValid(mapping, "mapping", integer, "must be an integer");
      }
      this.#code = code;
      this.#description = description;
      if (number(mapping)) {
        this.#mapping = mapping;
      } else {
        this.#mapping = null;
      }
      const c = this.constructor;
      if (!types.has(c)) {
        types.set(c, []);
      }
      const valid = _Enum.fromCode(c, this.#code) === null && (this.#mapping === null || _Enum.fromMapping(c, this.#mapping) === null);
      if (valid) {
        types.get(c).push(this);
      }
    }
    /**
     * The unique code.
     *
     * @public
     * @returns {string}
     */
    get code() {
      return this.#code;
    }
    /**
     * The description.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * An alternate key value (used when external systems identify enumeration items
     * using numeric values). This value will not be present for all enumerations.
     *
     * @public
     * @returns {number|null}
     */
    get mapping() {
      return this.#mapping;
    }
    /**
     * Returns true if the provided {@link Enum} argument is equal
     * to the instance.
     *
     * @public
     * @param {Enum} other
     * @returns {boolean}
     */
    equals(other) {
      return other === this || other instanceof _Enum && other.constructor === this.constructor && other.code === this.code;
    }
    /**
     * Returns the JSON representation.
     *
     * @public
     * @returns {string}
     */
    toJSON() {
      return this.code;
    }
    /**
     * Looks up an enumeration item; given the enumeration type and the enumeration
     * item's value. If no matching item can be found, a null value is returned.
     *
     * @public
     * @static
     * @param {Function} type - The enumeration type.
     * @param {string} code - The enumeration item's code.
     * @returns {Enum|null}
     */
    static fromCode(type, code) {
      return _Enum.getItems(type).find((x) => x.code === code) || null;
    }
    /**
     * Looks up an enumeration item; given the enumeration type and the enumeration
     * item's value. If no matching item can be found, a null value is returned.
     *
     * @public
     * @static
     * @param {Function} type - The enumeration type.
     * @param {number} mapping - The enumeration item's mapping value.
     * @returns {Enum|null}
     */
    static fromMapping(type, mapping) {
      if (mapping === null) {
        return null;
      }
      return _Enum.getItems(type).find((x) => x.mapping === mapping) || null;
    }
    /**
     * Returns the enumeration's items (given an enumeration type).
     *
     * @public
     * @static
     * @param {Function} type - The enumeration to list.
     * @returns {Array}
     */
    static getItems(type) {
      return types.get(type) || [];
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Enum]";
    }
  };

  // node_modules/@barchart/common-js/api/http/definitions/ProtocolType.js
  var ProtocolType = class _ProtocolType extends Enum {
    #defaultPort;
    #prefix;
    /**
     * @param {string} code
     * @param {number} defaultPort
     * @param {string} prefix
     */
    constructor(code, defaultPort, prefix) {
      super(code, code);
      argumentIsRequired(prefix, "prefix", String);
      argumentIsValid(defaultPort, "defaultPort", (p) => integer(p) && !(p < 0 || p > 65535));
      this.#defaultPort = defaultPort;
      this.#prefix = prefix;
    }
    /**
     * Returns the default TCP port used by the protocol.
     *
     * @public
     * @returns {number}
     */
    get defaultPort() {
      return this.#defaultPort;
    }
    /**
     * Returns the prefix used to compose a URL.
     *
     * @public
     * @returns {string}
     */
    get prefix() {
      return this.#prefix;
    }
    /**
     * Returns the {@link ProtocolType} associated with a specific code.
     *
     * @public
     * @static
     * @param {string} code
     * @returns {ProtocolType|null}
     */
    static parse(code) {
      const value = Enum.fromCode(_ProtocolType, code);
      return value instanceof _ProtocolType ? value : null;
    }
    /**
     * HTTP.
     *
     * @static
     * @returns {ProtocolType}
     */
    static get HTTP() {
      return protocolTypeHttp;
    }
    /**
     * HTTPS.
     *
     * @static
     * @returns {ProtocolType}
     */
    static get HTTPS() {
      return protocolTypeHttps;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[ProtocolType (description=${this.description})]`;
    }
  };
  var protocolTypeHttp = new ProtocolType("HTTP", 80, "http://");
  var protocolTypeHttps = new ProtocolType("HTTPS", 443, "https://");

  // node_modules/@barchart/common-js/api/http/definitions/VerbType.js
  var VerbType = class extends Enum {
    /**
     * @param {string} description
     */
    constructor(description) {
      super(description, description);
    }
    /**
     * DELETE.
     *
     * @static
     * @returns {VerbType}
     */
    static get DELETE() {
      return verbTypeDelete;
    }
    /**
     * GET.
     *
     * @static
     * @returns {VerbType}
     */
    static get GET() {
      return verbTypeGet;
    }
    /**
     * POST.
     *
     * @static
     * @returns {VerbType}
     */
    static get POST() {
      return verbTypePost;
    }
    /**
     * PUT.
     *
     * @static
     * @returns {VerbType}
     */
    static get PUT() {
      return verbTypePut;
    }
    /**
     * PATCH.
     *
     * @static
     * @returns {VerbType}
     */
    static get PATCH() {
      return verbTypePatch;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[VerbType (description=${this.description})]`;
    }
  };
  var verbTypeDelete = new VerbType("DELETE");
  var verbTypeGet = new VerbType("GET");
  var verbTypePost = new VerbType("POST");
  var verbTypePut = new VerbType("PUT");
  var verbTypePatch = new VerbType("PATCH");

  // node_modules/@barchart/common-js/api/failures/FailureType.js
  var FailureType = class _FailureType extends Enum {
    #template;
    #severe;
    #error;
    #verbose;
    /**
     * @param {string} code - The enumeration code (and description).
     * @param {string} template - The template string for formatting human-readable messages.
     * @param {boolean=} severe - Indicates if the failure is severe (default is true).
     * @param {number=} error - The HTTP error code which should be used as part of an HTTP response.
     * @param {boolean=} verbose - Indicates if data object should be included when serialized.
     */
    constructor(code, template, severe, error, verbose) {
      super(code, code);
      argumentIsRequired(template, "template", String);
      argumentIsOptional(severe, "severe", Boolean);
      argumentIsOptional(error, "error", Number);
      argumentIsOptional(verbose, "verbose", Boolean);
      this.#template = template;
      if (boolean(severe)) {
        this.#severe = severe;
      } else {
        this.#severe = true;
      }
      this.#error = error || null;
      this.#verbose = verbose || false;
    }
    /**
     * The template string for formatting human-readable messages.
     *
     * @public
     * @returns {string}
     */
    get template() {
      return this.#template;
    }
    /**
     * Indicates if the failure is serious.
     *
     * @public
     * @return {boolean}
     */
    get severe() {
      return this.#severe;
    }
    /**
     * The HTTP error code which should be used as part of an HTTP response.
     *
     * @public
     * @return {number|null}
     */
    get error() {
      return this.#error;
    }
    /**
     * Indicates if data object should be included when serialized.
     *
     * @public
     * @return {boolean}
     */
    get verbose() {
      return this.#verbose;
    }
    /**
     * One or more data points is missing.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_CONSTRUCTION_FAILURE() {
      return requestConstructionFailure;
    }
    /**
     * A data point is missing.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_PARAMETER_MISSING() {
      return requestParameterMissing;
    }
    /**
     * A data point is malformed.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_PARAMETER_MALFORMED() {
      return requestParameterMalformed;
    }
    /**
     * User identity could not be determined.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_IDENTITY_FAILURE() {
      return requestIdentifyFailure;
    }
    /**
     * User authorization failed.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_AUTHORIZATION_FAILURE() {
      return requestAuthorizationFailure;
    }
    /**
     * The request data cannot be parsed or interpreted.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_INPUT_MALFORMED() {
      return requestInputMalformed;
    }
    /**
     * The request failed for unspecified reasons.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get SCHEMA_VALIDATION_FAILURE() {
      return schemaValidationFailure;
    }
    /**
     * The request failed for unspecified reasons.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get REQUEST_GENERAL_FAILURE() {
      return requestGeneralFailure;
    }
    /**
     * Insufficient permission level to access the resource.
     *
     * @public
     * @static
     * @returns {FailureType}
     */
    static get ENTITLEMENTS_FAILED() {
      return entitlementsFailed;
    }
    /**
     * Returns an HTTP status code that would be suitable for use with the
     * failure type.
     *
     * @public
     * @static
     * @param {FailureType} type
     * @returns {number}
     */
    static getHttpStatusCode(type) {
      argumentIsRequired(type, "type", _FailureType, "FailureType");
      let returnVal;
      if (type === _FailureType.REQUEST_IDENTITY_FAILURE) {
        returnVal = 401;
      } else if (type === _FailureType.REQUEST_AUTHORIZATION_FAILURE) {
        returnVal = 403;
      } else {
        returnVal = 400;
      }
      return returnVal;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[FailureType (code=${this.code})]`;
    }
  };
  var requestConstructionFailure = new FailureType("REQUEST_CONSTRUCTION_FAILURE", "An attempt to {L|root.endpoint.description} failed because some required information is missing.");
  var requestParameterMissing = new FailureType("REQUEST_PARAMETER_MISSING", 'The "{L|name}" field is required.');
  var requestParameterMalformed = new FailureType("REQUEST_PARAMETER_MALFORMED", 'The "{L|name}" field cannot be interpreted.');
  var requestIdentifyFailure = new FailureType("REQUEST_IDENTITY_FAILURE", "An attempt to {L|root.endpoint.description} failed because your identity could not be determined.");
  var requestAuthorizationFailure = new FailureType("REQUEST_AUTHORIZATION_FAILURE", "An attempt to {L|root.endpoint.description} failed. You are not authorized to perform this action.");
  var requestInputMalformed = new FailureType("REQUEST_INPUT_MALFORMED", "An attempt to {L|root.endpoint.description} failed, the data structure is invalid.");
  var schemaValidationFailure = new FailureType("SCHEMA_VALIDATION_FAILURE", 'An attempt to read {U|schema} data failed (found "{L|key}" when expecting "{L|name}")');
  var requestGeneralFailure = new FailureType("REQUEST_GENERAL_FAILURE", "An attempt to {L|root.endpoint.description} failed for unspecified reason(s).");
  var entitlementsFailed = new FailureType("ENTITLEMENTS_FAILED", "Action blocked. The current user requires elevated permissions or the current user has exceeded a quota.", false, 403, true);

  // node_modules/@barchart/common-js/api/failures/FailureReasonItem.js
  var FailureReasonItem = class {
    #type;
    #data;
    /**
     * @param {FailureType} type
     * @param {object=} data
     */
    constructor(type, data) {
      argumentIsRequired(type, "type", FailureType, "FailureType");
      this.#type = type;
      this.#data = data || null;
    }
    /**
     * The {@link FailureType} of the item.
     *
     * @public
     * @returns {FailureType}
     */
    get type() {
      return this.#type;
    }
    /**
     * The data.
     *
     * @public
     * @return {object}
     */
    get data() {
      return this.#data;
    }
    /**
     * Formats a human-readable message, describing the failure.
     *
     * @public
     * @param {object=} root - Root data from the {@link FailureReason}.
     * @returns {string}
     */
    format(root) {
      return this.#type.template.replace(tokenRegex, (full, ignored, casing, token) => {
        let tokenToUse;
        let dataToRead;
        if (token.startsWith(rootPrefix)) {
          tokenToUse = token.slice(rootLength);
          dataToRead = root;
        } else {
          tokenToUse = token;
          dataToRead = this.#data;
        }
        let replacement = read(dataToRead, tokenToUse);
        if (replacement) {
          if (casing === "l") {
            replacement = `${replacement.slice(0, 1).toLowerCase()}${replacement.slice(1)}`;
          } else if (casing === "u") {
            replacement = `${replacement.slice(0, 1).toUpperCase()}${replacement.slice(1)}`;
          } else if (casing === "U") {
            replacement = `${replacement.toUpperCase()}`;
          } else if (casing === "L") {
            replacement = `${replacement.toLowerCase()}`;
          }
        }
        return replacement;
      });
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[FailureReasonItem]";
    }
  };
  var tokenRegex = /{(([U|L|l|u])\|)?([a-zA-Z.]*)}/g;
  var rootPrefix = "root.";
  var rootLength = rootPrefix.length;

  // node_modules/@barchart/common-js/lang/functions.js
  function tautology(x) {
    return x;
  }
  function getTautology() {
    return tautology;
  }

  // node_modules/@barchart/common-js/collections/LinkedList.js
  var LinkedList = class _LinkedList {
    #value;
    #next;
    /**
     * @param {*} value - The value of current node.
     */
    constructor(value) {
      this.#value = value;
      this.#next = null;
    }
    /**
     * Returns the value associated with the current node.
     *
     * @public
     * @returns {*}
     */
    getValue() {
      return this.#value;
    }
    /**
     * Returns the next node, if it exists; otherwise a null value is returned.
     *
     * @public
     * @returns {LinkedList|null}
     */
    getNext() {
      return this.#next;
    }
    /**
     * Returns true, if the node is the last one in the list.
     *
     * @public
     * @returns {boolean}
     */
    getIsTail() {
      return this.#next === null;
    }
    /**
     * Adds (or inserts) a value after the current node and returns
     * the newly added node.
     *
     * @public
     * @param {*} value
     * @returns {LinkedList}
     */
    insert(value) {
      const next = new _LinkedList(value);
      if (this.#next) {
        next.#next = this.#next;
      }
      this.#next = next;
      return next;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[LinkedList]";
    }
  };

  // node_modules/@barchart/common-js/collections/Tree.js
  var Tree = class _Tree {
    /**
     * @param {*} value - The value of the node.
     * @param {Tree=} parent - The parent node. If not supplied, this will be the root node.
     */
    constructor(value, parent) {
      this._value = value;
      this._parent = parent || null;
      this._children = [];
    }
    /**
     * Gets the root node.
     *
     * @public
     * @returns {Tree}
     */
    getRoot() {
      if (this.getIsRoot()) {
        return this;
      } else {
        return this._parent.getRoot();
      }
    }
    /**
     * Returns the parent node. If this is the root node, a null value is returned.
     *
     * @public
     * @returns {Tree|null}
     */
    getParent() {
      return this._parent;
    }
    /**
     * Returns the collection of children nodes.
     *
     * @public
     * @returns {Array<Tree>}
     */
    getChildren() {
      return this._children;
    }
    /**
     * Returns the value associated with the current node.
     *
     * @public
     * @returns {*}
     */
    getValue() {
      return this._value;
    }
    /**
     * Returns true if this node has no children; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsLeaf() {
      return this._children.length === 0;
    }
    /**
     * Returns true if this node has children; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsInner() {
      return this._children.length !== 0;
    }
    /**
     * Returns true if this node has no parent; otherwise false.
     *
     * @public
     * @returns {boolean}
     */
    getIsRoot() {
      return this._parent === null;
    }
    /**
     * Adds a child node to the current node and returns a reference
     * to the child node.
     *
     * @public
     * @param {*} value - The value of the child.
     * @returns {Tree}
     */
    addChild(value) {
      const returnRef = new _Tree(value, this);
      this._children.push(returnRef);
      return returnRef;
    }
    /**
     * Removes a child node.
     *
     * @public
     * @param {Tree} node - The child to remove.
     */
    removeChild(node) {
      for (let i = this._children.length - 1; !(i < 0); i--) {
        const child = this._children[i];
        if (child === node) {
          this._children.splice(i, 1);
          child._parent = null;
          child._children = [];
          break;
        }
      }
    }
    /**
     * Removes the current node from the parent tree. Use on a root node
     * has no effect.
     *
     * @public
     */
    sever() {
      if (this.getIsRoot()) {
        return;
      }
      this.getParent().removeChild(this);
    }
    /**
     * Searches the children nodes for the first child node that matches the
     * predicate.
     *
     * @public
     * @param {nodePredicate} predicate - A predicate that tests each child node. The predicate takes two arguments -- the node's value, and the node itself.
     * @returns {Tree|null}
     */
    findChild(predicate) {
      let returnRef = null;
      for (let i = 0; i < this._children.length; i++) {
        let child = this._children[i];
        if (predicate(child.getValue(), child)) {
          returnRef = child;
          break;
        }
      }
      return returnRef;
    }
    /**
     * Searches the tree recursively, starting with the current node.
     *
     * @public
     * @param {nodePredicate} predicate - A predicate that tests each child node. The predicate takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} parentFirst - If true, the tree will be searched from parent-to-child (breadth first). Otherwise, child-to-parent (depth first).
     * @param {boolean=} includeCurrentNode - True, if the current node should be checked against the predicate.
     * @returns {Tree|null}
     */
    search(predicate, parentFirst, includeCurrentNode) {
      let returnRef = null;
      if (parentFirst && includeCurrentNode && predicate(this.getValue(), this)) {
        returnRef = this;
      }
      if (returnRef === null) {
        for (let i = 0; i < this._children.length; i++) {
          const child = this._children[i];
          returnRef = child.search(predicate, parentFirst, true);
          if (returnRef !== null) {
            break;
          }
        }
      }
      if (returnRef === null && !parentFirst && includeCurrentNode && predicate(this.getValue(), this)) {
        returnRef = this;
      }
      return returnRef;
    }
    /**
     * Walks the children of the current node, running an action on each node.
     *
     * @public
     * @param {nodeAction} walkAction - A action to apply to each node. The action takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} parentFirst - If true, the tree will be searched from parent-to-child (breadth first). Otherwise, child-to-parent (depth first).
     * @param {boolean=} includeCurrentNode - True if the current node should be applied to the action.
     */
    walk(walkAction, parentFirst, includeCurrentNode) {
      const predicate = (value, node) => {
        walkAction(value, node);
        return false;
      };
      this.search(predicate, parentFirst, includeCurrentNode);
    }
    /**
     * Returns the count of all descendant nodes by walking the tree. Consequently, this
     * function is not efficient.
     *
     * @public
     * @returns {number}
     */
    count() {
      let count = 0;
      this.walk(() => count++, true, true);
      return count;
    }
    /**
     * Climbs the parents of the current node -- current node up to the root node, running an action on each node.
     *
     * @public
     * @param {nodeAction} climbAction - A action to apply to each node. The action takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} includeCurrentNode - True if the current node should be applied to the action.
     */
    climb(climbAction, includeCurrentNode) {
      if (includeCurrentNode) {
        climbAction(this.getValue(), this);
      }
      if (this._parent !== null) {
        this._parent.climb(climbAction, true);
      }
    }
    /**
     * Climbs the tree, evaluating each parent until a predicate is matched. Once matched,
     * the {@link Tree} node is returned. Otherwise, if the predicate cannot be matched,
     * a null value is returned.
     *
     * @public
     * @param {nodePredicate} predicate - A predicate that tests each child node. The predicate takes two arguments -- the node's value, and the node itself.
     * @param {boolean=} includeCurrentNode - If true, the predicate will be applied to the current node.
     * @returns {Tree|null}
     */
    findParent(predicate, includeCurrentNode) {
      let returnRef;
      if (boolean(includeCurrentNode) && includeCurrentNode && predicate(this.getValue(), this)) {
        returnRef = this;
      } else if (this._parent !== null) {
        returnRef = this._parent.findParent(predicate, true);
      } else {
        returnRef = null;
      }
      return returnRef;
    }
    /**
     * Creates a representation of the tree using JavaScript objects and arrays.
     *
     * @public
     * @param {Function=} valueConverter - An optional function for converting the value of each node.
     * @param {boolean=} omitEmptyChildren - If true, empty children arrays will be excluded from output.
     * @returns {object}
     */
    toJSObj(valueConverter, omitEmptyChildren) {
      let valueConverterToUse;
      if (fn(valueConverter)) {
        valueConverterToUse = valueConverter;
      } else {
        valueConverterToUse = (x) => x;
      }
      const converted = {
        value: valueConverterToUse(this._value)
      };
      if (!(boolean(omitEmptyChildren) && omitEmptyChildren && this._children.length === 0)) {
        converted.children = this._children.map((child) => child.toJSObj(valueConverter, omitEmptyChildren));
      }
      return converted;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Tree]";
    }
  };

  // node_modules/@barchart/common-js/serialization/json/Schema.js
  var Schema = class {
    #name;
    #fields;
    #components;
    #strict;
    #revivers;
    /**
     * @param {string} name - The name of the schema
     * @param {Field[]=} fields
     * @param {Component[]=} components
     * @param {boolean=} strict
     */
    constructor(name, fields, components, strict) {
      this.#name = name;
      this.#fields = fields || [];
      this.#components = components || [];
      this.#strict = boolean(strict) && strict;
      this.#revivers = getReviverItems(this.#fields, this.#components);
    }
    /**
     * Accepts data and returns a new object which (should) conform to
     * the schema.
     *
     * @public
     * @param {object} data
     * @returns {object}
     */
    format(data) {
      const returnRef = {};
      this.#fields.forEach((field) => {
        formatField(returnRef, field, data);
      });
      this.#components.forEach((component) => {
        component.fields.forEach((field) => {
          formatField(returnRef, field, data);
        });
      });
      return returnRef;
    }
    /**
     * Name of the table.
     *
     * @public
     * @returns {string}
     */
    get name() {
      return this.#name;
    }
    /**
     * The fields of the table.
     *
     * @public
     * @returns {Array<Field>}
     */
    get fields() {
      return [...this.#fields];
    }
    /**
     * The components of the table.
     *
     * @public
     * @returns {Array<Component>}
     */
    get components() {
      return [...this.#components];
    }
    /**
     * If true, only the explicitly defined fields and components will
     * be serialized.
     *
     * @public
     * @returns {boolean}
     */
    get strict() {
      return this.#strict;
    }
    /**
     * Returns true, if an object complies with the schema.
     *
     * @public
     * @param {*} candidate
     * @returns {boolean}
     */
    validate(candidate) {
      return !getCandidateIsInvalid(candidate) && this.getInvalidFields(candidate).length === 0;
    }
    /**
     * Returns an array of {@link Field} objects from the schema for which the
     * candidate object does not comply with.
     *
     * @public
     * @param {*} candidate
     * @returns {Field[]}
     */
    getInvalidFields(candidate) {
      if (getCandidateIsInvalid(candidate)) {
        return this.fields.filter((f) => !f.optional);
      }
      return this.fields.reduce((problems, field) => {
        let check = !field.optional || has(candidate, field.name);
        if (check) {
          const valid = field.dataType.validator.call(this, read(candidate, field.name));
          if (!valid) {
            problems.push(field);
          }
        }
        return problems;
      }, []);
    }
    /**
     * Generates a function suitable for use by {@link JSON.parse}.
     *
     * @public
     * @returns {Function}
     */
    getReviver() {
      let head = this.#revivers;
      let node = null;
      const advance = (key) => {
        const previous = node;
        if (node === null) {
          node = head;
        } else {
          node = node.getNext();
        }
        const item = node.getValue();
        if (key === item.name) {
          return item;
        } else if (item.reset || key === "" && node === head) {
          node = null;
          return item;
        } else if (item.array && integer(parseInt(key))) {
          node = previous;
          return item;
        } else if (item.optional) {
          return advance(key);
        } else {
          throw new SchemaError(key, item.name, `Schema parsing is using strict mode, unexpected key found [ found: ${key}, expected: ${item.name} ]`);
        }
      };
      return (key, value) => {
        const item = advance(key);
        if (key === "" || item.array && key === item.name) {
          return value;
        } else {
          return item.reviver(value);
        }
      };
    }
    /**
     * Returns a function that will generate a *new* reviver function
     * (see {@link Schema#getReviver}).
     *
     * @public
     * @returns {Function}
     */
    getReviverFactory() {
      return () => this.getReviver();
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Schema (name=${this.#name})]`;
    }
  };
  var SchemaError = class extends Error {
    constructor(key, name, message) {
      super(message);
      this.key = key;
      this.name = name;
    }
    toString() {
      return `[SchemaError]`;
    }
  };
  var ReviverItem = class {
    #name;
    #reviver;
    #optional;
    #reset;
    #array;
    constructor(name, reviver, optional, reset, array2) {
      this.#name = name;
      this.#reviver = reviver || getTautology();
      this.#optional = boolean(optional) && optional;
      this.#reset = boolean(reset) && reset;
      this.#array = boolean(array2) && array2;
    }
    get name() {
      return this.#name;
    }
    get reviver() {
      return this.#reviver;
    }
    get optional() {
      return this.#optional;
    }
    get reset() {
      return this.#reset;
    }
    get array() {
      return this.#array;
    }
  };
  function getReviverItems(fields, components) {
    const root = new Tree(new ReviverItem(null, null, false, true));
    fields.forEach((field) => {
      const names = field.name.split(".");
      let node = root;
      names.forEach((name, i) => {
        if (names.length === i + 1) {
          node.addChild(new ReviverItem(name, field.dataType.reviver, field.optional, false, field.array));
        } else {
          let child = node.findChild((n) => n.name === name);
          if (!child) {
            child = node.addChild(new ReviverItem(name));
          }
          node = child;
        }
      });
    });
    components.forEach((component) => {
      let node = root;
      const names = component.name.split(".");
      names.forEach((name, i) => {
        if (names.length === i + 1) {
          node = node.addChild(new ReviverItem(name, component.reviver));
        } else {
          let child = node.findChild((n) => n.name === name);
          if (!child) {
            child = node.addChild(new ReviverItem(name));
          }
          node = child;
        }
      });
      component.fields.forEach((f) => node.addChild(new ReviverItem(f.name, f.dataType.reviver)));
    });
    let head = null;
    let current = null;
    const addItemToList = (item, node) => {
      let itemToUse = item;
      if (!node.getIsLeaf()) {
        const required = node.search((i, n) => n.getIsLeaf() && !i.optional, true, false) !== null;
        if (!required) {
          itemToUse = new ReviverItem(item.name, item.reviver, true, item.reset, item.array);
        }
      } else {
        itemToUse = item;
      }
      if (current === null) {
        current = head = new LinkedList(itemToUse);
      } else {
        current = current.insert(itemToUse);
      }
    };
    root.walk(addItemToList, false, true);
    return head;
  }
  function formatField(target, field, data) {
    if (has(data, field.name)) {
      const value = read(data, field.name);
      const formatted = field.array && array(value) ? value.map((item) => field.dataType.convert(item)) : field.dataType.convert(value);
      write(target, field.name, formatted);
    }
  }
  function getCandidateIsInvalid(candidate) {
    return undef(candidate) || nil(candidate) || !object(candidate);
  }

  // node_modules/@barchart/common-js/api/failures/FailureReason.js
  var FailureReason = class _FailureReason {
    #data;
    #root;
    #current;
    /**
     * @param {object=} data - Data regarding the API request itself, likely independent of the failure data maintained in the tree structure.
     */
    constructor(data) {
      this.#data = data || null;
      this.#root = new Tree(null);
      this.#current = this.#root;
    }
    /**
     * Adds a {@link FailureReasonItem} to the tree of reasons at the current node.
     *
     * @public
     * @param {FailureType} type - The failure type.
     * @param {object=} data - The data associated with the failure type.
     * @param {boolean=} group - Whether the newly added item is expected to have children.
     * @returns {FailureReason} The current instance, allowing for method chaining.
     */
    addItem(type, data, group) {
      argumentIsRequired(type, "type", FailureType, "FailureType");
      argumentIsOptional(group, "group", Boolean);
      const node = this.#current.addChild(new FailureReasonItem(type, data));
      if (boolean(group) && group) {
        this.#current = node;
      }
      return this;
    }
    /**
     * Resets the current node to the head of the tree.
     *
     * @public
     * @param {boolean=} previous
     * @returns {FailureReason} The current instance, allowing for method chaining.
     */
    reset(previous) {
      argumentIsOptional(previous, "previous", Boolean);
      let node;
      if (previous && this.#current.getIsInner()) {
        node = this.#current.getParent();
      } else {
        node = this.#root;
      }
      this.#current = node;
      return this;
    }
    /**
     * Returns a tree of strings describing the reasons for API failure.
     *
     * @public
     * @returns {Array}
     */
    format() {
      const reasons = this.#root.toJSObj((item) => {
        const formatted = {};
        formatted.code = item ? item.type.code : null;
        formatted.message = item ? item.format(this.#data) : null;
        if (item && item.type.verbose) {
          formatted.data = item.data;
        }
        return formatted;
      }, true);
      return reasons.children;
    }
    /**
     * Indicates whether the tree of {@link FailureReasonItem} instances
     * contains at least one item with a matching {@link FailureType}.
     *
     * @public
     * @param {FailureType} type
     * @returns {boolean}
     */
    hasFailureType(type) {
      argumentIsRequired(type, "type", FailureType, "FailureType");
      return this.#root.search((item) => item.type === type, false, false) !== null;
    }
    /**
     * Indicates whether the tree of {@link FailureReasonItem} instances
     * contains at least one item considered severe.
     *
     * @public
     * @returns {boolean}
     */
    getIsSevere() {
      return this.#root.search((item) => item.type.severe, false, false) !== null;
    }
    /**
     * Searches the tree of {@link FailureReasonItem} instances for a
     * non-standard HTTP error code.
     *
     * @public
     * @returns {number|null}
     */
    getErrorCode() {
      const node = this.#root.search((item) => item.type.error !== null, true, false);
      if (node === null) {
        return null;
      }
      return node.getValue().type.error;
    }
    /**
     * A convenience function for creating a new {@link FailureReason}
     * with a single {@link FailureType}.
     *
     * @public
     * @static
     * @param {FailureType} type
     * @param {object=} data
     * @returns {FailureReason}
     */
    static from(type, data) {
      const reason = new _FailureReason();
      return reason.addItem(type, data);
    }
    /**
     * Factory function for creating instances of {@link FailureReason}.
     *
     * @public
     * @static
     * @param {object=} data
     * @returns {FailureReason}
     */
    static forRequest(data) {
      return new _FailureReason(data);
    }
    /**
     * Returns a JSON representation of the failure reason.
     *
     * @public
     * @returns {Array}
     */
    toJSON() {
      return this.format();
    }
    /**
     * Returns an HTTP status code suitable for use with the failure reason.
     *
     * @public
     * @static
     * @param {FailureReason} reason
     * @returns {number|null}
     */
    static getHttpStatusCode(reason) {
      argumentIsRequired(reason, "reason", _FailureReason, "FailureReason");
      let returnValue = null;
      reason.#root.walk((item) => {
        const code = FailureType.getHttpStatusCode(item.type);
        if (returnValue === null || returnValue !== 400) {
          returnValue = code;
        }
      }, false, false);
      return returnValue;
    }
    /**
     * Validates that a candidate conforms to a schema, returning a rejected
     * promise with a serialized {@link FailureReason} if a problem exists.
     *
     * The schema argument can be either a {@link Schema} instance or an
     * {@link Enum} instance that exposes a Schema through its schema property.
     *
     * @public
     * @static
     * @async
     * @param {Schema|EnumWithSchema} schema
     * @param {object} candidate
     * @param {string=} description
     * @returns {Promise<null>}
     */
    static async validateSchema(schema, candidate, description) {
      let schemaToUse;
      if (schema instanceof Schema) {
        schemaToUse = schema;
      } else if (schema.schema && schema.schema instanceof Schema) {
        schemaToUse = schema.schema;
      } else {
        throw new TypeError("The schema argument must be a Schema instance or an Enum instance containing a Schema.");
      }
      const fields = schemaToUse.getInvalidFields(candidate);
      if (fields.length === 0) {
        return null;
      }
      let failure = _FailureReason.forRequest({ endpoint: { description: description || `serialize data into ${schemaToUse.name}` } }).addItem(FailureType.REQUEST_INPUT_MALFORMED, {}, true);
      failure = fields.reduce((accumulator, field) => {
        accumulator.addItem(FailureType.REQUEST_PARAMETER_MALFORMED, { name: field.name });
        return accumulator;
      }, failure);
      throw failure.format();
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[FailureReason]";
    }
  };

  // node_modules/@barchart/common-js/api/http/interceptors/ErrorInterceptor.js
  var ErrorInterceptor = class {
    constructor() {
    }
    /**
     * Adjusts incoming error before the response is forwarded
     * back to the original caller.
     *
     * @public
     * @async
     * @param {object} error
     * @param {Endpoint} endpoint - The endpoint which is originating the request.
     * @returns {Promise<*>}
     */
    async process(error, endpoint) {
      return this._onProcess(error, endpoint);
    }
    /**
     * @protected
     * @async
     * @param {object} error
     * @param {Endpoint} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(error, endpoint) {
      throw error;
    }
    /**
     * A no-op error interceptor which rejects using raw response data.
     *
     * @public
     * @static
     * @returns {ErrorInterceptor}
     */
    static get EMPTY() {
      return errorInterceptorEmpty;
    }
    /**
     * An error interceptor that handles most server-side issues and rejects
     * using formatted {@link FailureReason} when an error is detected.
     *
     * @public
     * @static
     * @returns {ErrorInterceptor}
     */
    static get GENERAL() {
      return errorInterceptorGeneral;
    }
    /**
     * Returns a new {@link ErrorInterceptor} which delegates its work to another function.
     *
     * @public
     * @static
     * @param {Function} delegate
     * @returns {ErrorInterceptor}
     */
    static fromDelegate(delegate) {
      return new DelegateErrorInterceptor(delegate);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ErrorInterceptor]";
    }
  };
  var DelegateErrorInterceptor = class extends ErrorInterceptor {
    #delegate;
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      argumentIsRequired(delegate, "delegate", Function);
      this.#delegate = delegate;
    }
    /**
     * @protected
     * @override
     * @param {object} error
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(error, endpoint) {
      return this.#delegate(error, endpoint);
    }
    toString() {
      return "[DelegateErrorInterceptor]";
    }
  };
  var errorInterceptorEmpty = new ErrorInterceptor();
  var errorInterceptorGeneral = new DelegateErrorInterceptor(async (error, endpoint) => {
    const response = error.response;
    let rejection = null;
    if (object(response) && object(response.headers) && response.headers["content-type"] === "application/json") {
      let deserialized = null;
      if (object(response.data)) {
        deserialized = response.data;
      } else {
        try {
          deserialized = JSON.parse(response.data);
        } catch {
          deserialized = null;
        }
      }
      if (deserialized !== null) {
        rejection = deserialized;
      }
    }
    if (rejection === null && undef(response) && error.message === "Network Error") {
      rejection = FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_AUTHORIZATION_FAILURE).format();
    }
    if (rejection === null) {
      rejection = FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_GENERAL_FAILURE).format();
    }
    throw rejection;
  });

  // node_modules/@barchart/common-js/api/http/interceptors/RequestInterceptor.js
  var RequestInterceptor = class {
    constructor() {
    }
    /**
     * Adjusts outgoing requests data before the request is transmitted.
     *
     * @public
     * @async
     * @param {object} request
     * @param {Endpoint} endpoint - The endpoint which is originating the request.
     * @returns {Promise<*>}
     */
    async process(request, endpoint) {
      return this._onProcess(request, endpoint);
    }
    /**
     * @protected
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(request, endpoint) {
      return request;
    }
    /**
     * A no-op request interceptor.
     *
     * @public
     * @static
     * @returns {RequestInterceptor}
     */
    static get EMPTY() {
      return requestInterceptorEmpty;
    }
    /**
     * Returns a new {@link RequestInterceptor} which delegates its work to another function.
     *
     * @public
     * @static
     * @param {Function} delegate
     * @returns {RequestInterceptor}
     */
    static fromDelegate(delegate) {
      return new DelegateRequestInterceptor(delegate);
    }
    /**
     * A request interceptor that instructs the framework to skip parsing
     * of the response's data.
     *
     * @public
     * @static
     * @returns {RequestInterceptor}
     */
    static get PLAIN_TEXT_RESPONSE() {
      return requestInterceptorPlain;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[RequestInterceptor]";
    }
  };
  var DelegateRequestInterceptor = class extends RequestInterceptor {
    #delegate;
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      argumentIsRequired(delegate, "delegate", Function);
      this.#delegate = delegate;
    }
    /**
     * @protected
     * @override
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(request, endpoint) {
      return this.#delegate(request, endpoint);
    }
    toString() {
      return "[DelegateRequestInterceptor]";
    }
  };
  var requestInterceptorEmpty = new RequestInterceptor();
  var requestInterceptorPlain = new DelegateRequestInterceptor((request) => {
    request.transformResponse = (data) => data;
    return request;
  });

  // node_modules/@barchart/common-js/api/http/interceptors/ResponseInterceptor.js
  var ResponseInterceptor = class {
    constructor() {
    }
    /**
     * Adjusts incoming response data before the response is forwarded
     * back to the original caller.
     *
     * @public
     * @async
     * @param {object} response
     * @param {Endpoint} endpoint - The endpoint which is originating the request.
     * @returns {Promise<*>}
     */
    async process(response, endpoint) {
      return this._onProcess(response, endpoint);
    }
    /**
     * @protected
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(response, endpoint) {
      return response;
    }
    /**
     * A no-op request interceptor (which will return the raw response).
     *
     * @public
     * @static
     * @returns {ResponseInterceptor}
     */
    static get EMPTY() {
      return responseInterceptorEmpty;
    }
    /**
     * A response interceptor returns only the data payload in the format
     * specified by the response's "content-type" header.
     *
     * @public
     * @static
     * @returns {ResponseInterceptor}
     */
    static get DATA() {
      return responseInterceptorData;
    }
    /**
     * Returns a new {@link ResponseInterceptor} which delegates its work to another function.
     *
     * @public
     * @static
     * @param {Function} delegate
     * @returns {ResponseInterceptor}
     */
    static fromDelegate(delegate) {
      return new DelegateResponseInterceptor(delegate);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ResponseInterceptor]";
    }
  };
  var DelegateResponseInterceptor = class extends ResponseInterceptor {
    #delegate;
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      argumentIsRequired(delegate, "delegate", Function);
      this.#delegate = delegate;
    }
    /**
     * @protected
     * @override
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(response, endpoint) {
      return this.#delegate(response, endpoint);
    }
    toString() {
      return "[DelegateResponseInterceptor]";
    }
  };
  var responseInterceptorEmpty = new ResponseInterceptor();
  var responseInterceptorData = new DelegateResponseInterceptor((response, ignored) => {
    return response.data;
  });

  // node_modules/@barchart/common-js/api/http/definitions/Endpoint.js
  var Endpoint = class {
    #name;
    #description;
    #verb;
    #protocol;
    #host;
    #port;
    #path;
    #query;
    #headers;
    #body;
    #credentials;
    #requestInterceptor;
    #responseInterceptor;
    #errorInterceptor;
    /**
     * @param {string=} name
     * @param {string=} description
     * @param {VerbType=} verb
     * @param {ProtocolType=} protocol
     * @param {string=} host
     * @param {number=} port
     * @param {Parameters=} path
     * @param {Parameters=} query
     * @param {Parameters=} headers
     * @param {Parameters=} body
     * @param {Credentials=} credentials
     * @param {RequestInterceptor=} requestInterceptor
     * @param {ResponseInterceptor=} responseInterceptor
     * @param {ErrorInterceptor=} errorInterceptor
     */
    constructor(name, description, verb, protocol, host, port, path, query, headers, body, credentials, requestInterceptor, responseInterceptor, errorInterceptor) {
      this.#name = name || null;
      this.#description = description || null;
      this.#verb = verb || VerbType.GET;
      this.#protocol = protocol || ProtocolType.HTTPS;
      this.#host = host || null;
      this.#port = port || this.#protocol.defaultPort;
      this.#path = path || new Parameters();
      this.#query = query || new Parameters();
      this.#headers = headers || new Parameters();
      this.#body = body || new Parameters();
      this.#credentials = credentials || null;
      this.#requestInterceptor = requestInterceptor || RequestInterceptor.EMPTY;
      this.#responseInterceptor = responseInterceptor || ResponseInterceptor.EMPTY;
      this.#errorInterceptor = errorInterceptor || ErrorInterceptor.EMPTY;
    }
    /**
     * The name of the endpoint (used for internal purposes only).
     *
     * @public
     * @returns {string}
     */
    get name() {
      return this.#name;
    }
    /**
     * A description of the action performed by the endpoint, suitable for display to users.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return this.#description;
    }
    /**
     * The verb to use when making the request.
     *
     * @public
     * @returns {VerbType}
     */
    get verb() {
      return this.#verb;
    }
    /**
     * The protocol to use with the endpoint.
     *
     * @public
     * @returns {ProtocolType}
     */
    get protocol() {
      return this.#protocol;
    }
    /**
     * The host of the endpoint.
     *
     * @public
     * @returns {string}
     */
    get host() {
      return this.#host;
    }
    /**
     * The host of the endpoint.
     *
     * @public
     * @returns {number}
     */
    get port() {
      return this.#port;
    }
    /**
     * The path definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get path() {
      return this.#path;
    }
    /**
     * The query definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get query() {
      return this.#query;
    }
    /**
     * The header definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get headers() {
      return this.#headers;
    }
    /**
     * The body definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get body() {
      return this.#body;
    }
    /**
     * Credentials for the request.
     *
     * @public
     * @return {Credentials}
     */
    get credentials() {
      return this.#credentials;
    }
    /**
     * The request interceptor of the endpoint.
     *
     * @public
     * @returns {RequestInterceptor|null}
     */
    get requestInterceptor() {
      return this.#requestInterceptor;
    }
    /**
     * The response interceptor of the endpoint.
     *
     * @public
     * @returns {ResponseInterceptor|null}
     */
    get responseInterceptor() {
      return this.#responseInterceptor;
    }
    /**
     * The error interceptor of the endpoint.
     *
     * @public
     * @returns {ErrorInterceptor|null}
     */
    get errorInterceptor() {
      return this.#errorInterceptor;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!(this.protocol instanceof ProtocolType)) {
        throw new Error("Endpoint protocol must be an instance of ProtocolType.");
      }
      if (!string(this.#host) || this.#host.length === 0) {
        throw new Error("Endpoint host is invalid.");
      }
      if (!integer(this.#port) || this.#port < 0 || this.#port > 65535) {
        throw new Error("Endpoint port range is invalid.");
      }
      if (!(this.path instanceof Parameters)) {
        throw new Error("The path must be a Parameters collection.");
      }
      this.path.validate();
      if (!(this.query instanceof Parameters)) {
        throw new Error("The query must be a Parameters collection.");
      }
      this.query.validate();
      if (!(this.headers instanceof Parameters)) {
        throw new Error("The headers must be a Parameters collection.");
      }
      this.headers.validate();
      if (!(this.body instanceof Parameters)) {
        throw new Error("The body must be a Parameters collection.");
      }
      this.body.validate();
      if (this.credentials) {
        this.credentials.validate();
      }
      if (this.requestInterceptor && !(this.requestInterceptor instanceof RequestInterceptor)) {
        throw new Error("Endpoint request interceptor must be an instance of RequestInterceptor.");
      }
      if (this.responseInterceptor && !(this.responseInterceptor instanceof ResponseInterceptor)) {
        throw new Error("Endpoint response interceptor must be an instance of ResponseInterceptor.");
      }
      if (this.errorInterceptor && !(this.errorInterceptor instanceof ErrorInterceptor)) {
        throw new Error("Endpoint error interceptor must be an instance of ErrorInterceptor.");
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Endpoint (name=${this.#name})]`;
    }
  };

  // node_modules/@barchart/common-js/api/http/Gateway.js
  var Gateway = class {
    constructor() {
    }
    /**
     * Invokes a web service endpoint, given the payload supplied.
     *
     * @public
     * @static
     * @async
     * @param {Endpoint} endpoint
     * @param {*=} payload
     * @returns {Promise<object>}
     */
    static async invoke(endpoint, payload) {
      argumentIsRequired(endpoint, "endpoint", Endpoint, "Endpoint");
      const pathParameters = endpoint.path.parameters;
      const headerParameters = endpoint.headers.parameters;
      const queryParameters = endpoint.query.parameters;
      const bodyParameters = endpoint.body.parameters;
      const extractParameter = async (parameter) => {
        try {
          const value = await parameter.extractor(payload);
          return value;
        } catch {
          return null;
        }
      };
      const groups = await Promise.all([
        map(pathParameters, extractParameter),
        map(headerParameters, extractParameter),
        map(queryParameters, extractParameter),
        map(bodyParameters, extractParameter)
      ]);
      const pathValues = groups[0];
      const headerValues = groups[1];
      const queryValues = groups[2];
      const bodyValues = groups[3];
      const parameters = flatten([pathParameters, headerParameters, queryParameters, bodyParameters]);
      const values = flatten([pathValues, headerValues, queryValues, bodyValues]);
      const failure = values.reduce((accumulator, value, index) => {
        let updatedFailure = accumulator;
        const parameter = parameters[index];
        if (value === null && !parameter.optional) {
          if (accumulator === null) {
            updatedFailure = FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_CONSTRUCTION_FAILURE, null, true);
          }
          updatedFailure.addItem(FailureType.REQUEST_PARAMETER_MISSING, { name: parameter.description });
        }
        return updatedFailure;
      }, null);
      if (failure !== null) {
        throw failure.format();
      }
      const options = {};
      const url = [];
      url.push(endpoint.protocol.prefix);
      url.push(endpoint.host);
      if (endpoint.port !== endpoint.protocol.defaultPort) {
        url.push(":");
        url.push(endpoint.port);
      }
      url.push("/");
      const paths = await pipeline(pathValues.map((value) => (previous) => {
        let encodedValue;
        if (nil(value) || undef(value)) {
          encodedValue = value;
        } else {
          encodedValue = value.toString().replace(/\//g, "%2F");
        }
        previous.push(encodedValue);
        return previous;
      }), []);
      url.push(paths.join("/"));
      options.method = verbs.get(endpoint.verb);
      options.url = url.join("");
      if (headerParameters.length !== 0) {
        const headers = await pipeline(headerValues.map((value, i) => (accumulator) => {
          const parameter = headerParameters[i];
          accumulator[parameter.key] = value;
          return accumulator;
        }), {});
        options.headers = headers;
      }
      if (queryParameters.length !== 0) {
        const query = await pipeline(queryValues.map((value, i) => (accumulator) => {
          const parameter = queryParameters[i];
          accumulator[parameter.key] = value;
          return accumulator;
        }), {});
        options.params = query;
      }
      if (bodyParameters.length !== 0) {
        const body = await pipeline(bodyValues.map((value, i) => (accumulator) => {
          const parameter = bodyParameters[i];
          write(accumulator, parameter.key, value);
          return accumulator;
        }), {});
        options.data = body.body;
      }
      if (endpoint.credentials) {
        const credentials = await Promise.all([
          endpoint.credentials.usernameExtractor(payload),
          endpoint.credentials.passwordExtractor(payload)
        ]);
        options.auth = {
          username: credentials[0],
          password: credentials[1]
        };
      }
      const request = endpoint.requestInterceptor ? await endpoint.requestInterceptor.process(options, endpoint) : options;
      try {
        const response = await axios_default.request(request);
        if (endpoint.responseInterceptor) {
          return await endpoint.responseInterceptor.process(response, endpoint);
        }
        return response;
      } catch (error) {
        if (endpoint.errorInterceptor) {
          return await endpoint.errorInterceptor.process(error, endpoint);
        }
        throw error;
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Gateway]";
    }
  };
  var verbs = /* @__PURE__ */ new Map();
  verbs.set(VerbType.GET, "get");
  verbs.set(VerbType.DELETE, "delete");
  verbs.set(VerbType.POST, "post");
  verbs.set(VerbType.PUT, "put");
  verbs.set(VerbType.PATCH, "patch");

  // node_modules/@barchart/common-js/lang/object.js
  function equals(a, b) {
    let returnVal;
    if (a === b) {
      returnVal = true;
    } else if (array(a) && array(b)) {
      if (a.length === b.length) {
        returnVal = a.length === 0 || a.every((x, i) => equals(x, b[i]));
      } else {
        returnVal = false;
      }
    } else if (object(a) && object(b)) {
      if (fn(a.equals) && fn(b.equals)) {
        returnVal = a.equals(b);
      } else {
        const keysA = keys(a);
        const keysB = keys(b);
        returnVal = differenceSymmetric(keysA, keysB).length === 0 && keysA.every((key) => {
          const valueA = a[key];
          const valueB = b[key];
          return equals(valueA, valueB);
        });
      }
    } else {
      returnVal = false;
    }
    return returnVal;
  }
  function clone(source, canExtract, extractor) {
    let c;
    if (fn(canExtract) && canExtract(source)) {
      c = extractor(source);
    } else if (date(source)) {
      c = new Date(source.getTime());
    } else if (array(source)) {
      c = source.map((sourceItem) => {
        return clone(sourceItem, canExtract, extractor);
      });
    } else if (object(source)) {
      c = keys(source).reduce((accumulator, key) => {
        accumulator[key] = clone(source[key], canExtract, extractor);
        return accumulator;
      }, {});
    } else {
      c = source;
    }
    return c;
  }
  function keys(target) {
    const keys2 = [];
    for (let k in target) {
      if (Object.prototype.hasOwnProperty.call(target, k)) {
        keys2.push(k);
      }
    }
    return keys2;
  }

  // node_modules/@barchart/common-js/lang/Disposable.js
  var Disposable = class _Disposable {
    #disposed;
    constructor() {
      this.#disposed = false;
    }
    /**
     * Indicates if the dispose action has been executed.
     *
     * @public
     * @returns {boolean}
     */
    get disposed() {
      return this.#disposed;
    }
    /**
     * Invokes end-of-life logic. Once this function has been
     * invoked, further interaction with the object is not
     * recommended.
     *
     * @public
     */
    dispose() {
      if (this.#disposed) {
        return;
      }
      this.#disposed = true;
      this._onDispose();
    }
    /**
     * @protected
     * @abstract
     * @ignore
     */
    _onDispose() {
    }
    /**
     * Returns true if the {@link Disposable#dispose} function has been invoked.
     *
     * @public
     * @deprecated
     * @returns {boolean}
     */
    getIsDisposed() {
      return this.#disposed;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Disposable]";
    }
    /**
     * Creates and returns a {@link Disposable} object with end-of-life logic
     * delegated to a function.
     *
     * @public
     * @static
     * @param {Function} disposeAction
     * @returns {Disposable}
     */
    static fromAction(disposeAction) {
      argumentIsRequired(disposeAction, "disposeAction", Function);
      return new DisposableAction(disposeAction);
    }
    /**
     * Creates and returns a {@link Disposable} object whose end-of-life
     * logic does nothing.
     *
     * @public
     * @static
     * @returns {Disposable}
     */
    static getEmpty() {
      return _Disposable.fromAction(() => {
      });
    }
  };
  var DisposableAction = class extends Disposable {
    #disposeAction;
    /**
        * @param {Function} disposeAction
        */
    constructor(disposeAction) {
      super();
      this.#disposeAction = disposeAction;
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      this.#disposeAction();
      this.#disposeAction = null;
    }
    toString() {
      return "[DisposableAction]";
    }
  };

  // node_modules/@barchart/common-js/timing/Scheduler.js
  var Scheduler = class _Scheduler extends Disposable {
    #timeoutBindings;
    #intervalBindings;
    constructor() {
      super();
      this.#timeoutBindings = {};
      this.#intervalBindings = {};
    }
    /**
     * Schedules an action to execute in the future, returning a Promise.
     *
     * @public
     * @async
     * @param {Function} actionToSchedule - The action to execute.
     * @param {number} millisecondDelay - Milliseconds before the action can be started.
     * @param {string=} actionDescription - A description of the action, used for logging purposes.
     * @returns {Promise}
     */
    async schedule(actionToSchedule, millisecondDelay, actionDescription) {
      return new Promise((resolve, reject) => {
        argumentIsRequired(actionToSchedule, "actionToSchedule", Function);
        argumentIsRequired(millisecondDelay, "millisecondDelay", Number);
        argumentIsOptional(actionDescription, "actionDescription", String);
        if (this.disposed) {
          reject(new Error("The Scheduler has been disposed."));
          return;
        }
        let timeoutToken;
        let timeoutComplete = false;
        const timeoutAction = () => {
          if (this.disposed) {
            return;
          }
          timeoutComplete = true;
          const disposable = this.#timeoutBindings[timeoutToken];
          if (disposable) {
            disposable.dispose();
          }
          try {
            resolve(actionToSchedule());
          } catch (e) {
            reject(e);
          }
        };
        timeoutToken = setTimeout(timeoutAction, millisecondDelay);
        this.#timeoutBindings[timeoutToken] = Disposable.fromAction(() => {
          clearTimeout(timeoutToken);
          if (!timeoutComplete) {
            reject(new Error(`Failed to complete [ ${actionDescription || "unnamed action"} ], the scheduler was disposed before the timer elapsed.`));
          }
          delete this.#timeoutBindings[timeoutToken];
        });
      });
    }
    /**
     * @public
     * @param {Function} actionToRepeat
     * @param {number} millisecondInterval
     * @param {string=} actionDescription
     * @returns {Disposable}
     */
    repeat(actionToRepeat, millisecondInterval, actionDescription) {
      argumentIsRequired(actionToRepeat, "actionToRepeat", Function);
      argumentIsRequired(millisecondInterval, "millisecondInterval", Number);
      argumentIsOptional(actionDescription, "actionDescription", String);
      if (this.disposed) {
        throw new Error("The Scheduler has been disposed.");
      }
      const wrappedAction = () => {
        try {
          actionToRepeat();
        } catch {
        }
      };
      const token = setInterval(wrappedAction, millisecondInterval);
      this.#intervalBindings[token] = Disposable.fromAction(() => {
        clearInterval(token);
        delete this.#intervalBindings[token];
      });
      return this.#intervalBindings[token];
    }
    /**
     * Attempts an action, repeating if necessary, using an exponential backoff.
     *
     * @public
     * @async
     * @param {Function} actionToBackoff - The action to attempt. If it fails -- because an error is thrown, a promise is rejected, or the result matches the failureValue (if provided) -- the action will be invoked again.
     * @param {number=} millisecondDelay - The amount of time to wait to execute the action. Subsequent failures are multiply this value by 2 ^ [number of failures]. So, a 1000 millisecond backoff would schedule attempts using the following delays: 0, 1000, 2000, 4000, 8000, etc. If not specified, the first attempt will execute immediately, then a value of 1000 will be used.
     * @param {string=} actionDescription - Description of the action to attempt, used for logging purposes.
     * @param {number=} maximumAttempts - The number of attempts before giving up. If not provided (or not a positive number), the action will be retried indefinitely.
     * @param {Function=} failureCallback - If provided, will be invoked if a function is considered to be failing.
     * @param {object=} failureValue - If provided, will consider the result to have failed, if this value is returned (a deep equality check is used). If not provided, any result is considered successful.
     * @param {number=} maximumDelay - The maximum delay that can be used for the backoff. If not provided, the delay will continue to double until the maximum number of attempts is reached.
     * @returns {Promise}
     */
    async backoff(actionToBackoff, millisecondDelay, actionDescription, maximumAttempts, failureCallback, failureValue, maximumDelay) {
      argumentIsRequired(actionToBackoff, "actionToBackoff", Function);
      argumentIsOptional(millisecondDelay, "millisecondDelay", Number);
      argumentIsOptional(actionDescription, "actionDescription", String);
      argumentIsOptional(maximumAttempts, "maximumAttempts", Number);
      argumentIsOptional(failureCallback, "failureCallback", Function);
      argumentIsOptional(maximumDelay, "maximumDelay", Number);
      if (this.disposed) {
        throw new Error("The Scheduler has been disposed.");
      }
      const processAction = async (attempts2) => {
        let delay;
        if (attempts2 === 0) {
          delay = 0;
        } else {
          delay = (millisecondDelay || 1e3) * Math.pow(2, attempts2 - 1);
          if (maximumDelay && delay > maximumDelay) {
            delay = maximumDelay;
          }
        }
        try {
          let result;
          if (delay === 0) {
            result = await actionToBackoff();
          } else {
            result = await this.schedule(actionToBackoff, delay, `Attempt [ ${attempts2} ] for [ ${actionDescription || "unnamed action"} ]`);
          }
          if (!undef(failureValue) && equals(result, failureValue)) {
            throw `Attempt [ ${attempts2} ] for [ ${actionDescription || "unnamed action"} ] failed due to invalid result`;
          }
          return result;
        } catch (e) {
          if (fn(failureCallback)) {
            failureCallback(attempts2);
          }
          throw e;
        }
      };
      let attempts = 0;
      const processActionRecursive = async () => {
        let result;
        try {
          result = await processAction(attempts++);
        } catch (e) {
          let message = null;
          if (this.disposed) {
            message = `Stopping attempts for [ ${actionDescription || "unnamed action"} ] due to scheduler disposal`;
          }
          if (maximumAttempts > 0 && attempts === maximumAttempts) {
            message = `Maximum failures reached for [ ${actionDescription || "unnamed action"} ]`;
          }
          if (message === null) {
            return processActionRecursive();
          }
          if (object(e)) {
            e.backoff = message;
            throw e;
          }
          throw message;
        }
        return result;
      };
      return processActionRecursive();
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      keys(this.#timeoutBindings).forEach((key) => {
        this.#timeoutBindings[key].dispose();
      });
      keys(this.#intervalBindings).forEach((key) => {
        this.#intervalBindings[key].dispose();
      });
      this.#timeoutBindings = null;
      this.#intervalBindings = null;
    }
    /**
     * @public
     * @static
     * @async
     * @param {Function} actionToSchedule
     * @param {number} millisecondDelay
     * @param {string=} actionDescription
     * @returns {Promise}
     */
    static async schedule(actionToSchedule, millisecondDelay, actionDescription) {
      const scheduler = new _Scheduler();
      let result;
      try {
        result = await scheduler.schedule(actionToSchedule, millisecondDelay, actionDescription);
      } finally {
        scheduler.dispose();
      }
      return result;
    }
    /**
     * @public
     * @static
     * @async
     * @param {Function} actionToBackoff
     * @param {number} millisecondDelay
     * @param {string=} actionDescription
     * @param {number=} maximumAttempts
     * @param {Function=} failureCallback
     * @param {object=} failureValue
     * @param {number=} maximumDelay
     * @returns {Promise}
     */
    static async backoff(actionToBackoff, millisecondDelay, actionDescription, maximumAttempts, failureCallback, failureValue, maximumDelay) {
      const scheduler = new _Scheduler();
      let result;
      try {
        result = await scheduler.backoff(actionToBackoff, millisecondDelay, actionDescription, maximumAttempts, failureCallback, failureValue, maximumDelay);
      } finally {
        scheduler.dispose();
      }
      return result;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Scheduler]";
    }
  };

  // node_modules/@barchart/common-js/api/http/definitions/Credentials.js
  var Credentials = class {
    #usernameExtractor;
    #passwordExtractor;
    /**
     * @param {Function=} usernameExtractor
     * @param {Function=} passwordExtractor
     */
    constructor(usernameExtractor, passwordExtractor) {
      this.#usernameExtractor = usernameExtractor;
      this.#passwordExtractor = passwordExtractor;
    }
    /**
     * The password extractor.
     *
     * @public
     * @returns {Function}
     */
    get usernameExtractor() {
      return this.#usernameExtractor;
    }
    /**
     * The password extractor.
     *
     * @public
     * @returns {Function}
     */
    get passwordExtractor() {
      return this.#passwordExtractor;
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!fn(this.usernameExtractor)) {
        throw new Error("Credentials username extractor must be a function.");
      }
      if (!fn(this.passwordExtractor)) {
        throw new Error("Credentials password extractor must be a function.");
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return `[Credentials]`;
    }
  };

  // node_modules/@barchart/common-js/api/http/builders/CredentialsBuilder.js
  var CredentialsBuilder = class {
    #credentials;
    constructor() {
      this.#credentials = new Credentials();
    }
    /**
     * The {@link Credentials} object, given all the information provided thus far.
     *
     * @public
     * @returns {Credentials}
     */
    get credentials() {
      return this.#credentials;
    }
    /**
     * Sets a literal username.
     *
     * @public
     * @param {string} username
     * @returns {CredentialsBuilder}
     */
    withLiteralUsername(username) {
      argumentIsOptional(username, "username", String);
      return this.withDelegateUsername((ignored) => username);
    }
    /**
     * Sets a function which returns a username.
     *
     * @public
     * @param {Function} delegate
     * @returns {CredentialsBuilder}
     */
    withDelegateUsername(delegate) {
      this.#credentials = new Credentials(delegate, this.#credentials.passwordExtractor);
      return this;
    }
    /**
     * Sets a literal password.
     *
     * @public
     * @param {string} password
     * @returns {CredentialsBuilder}
     */
    withLiteralPassword(password) {
      argumentIsOptional(password, "password", String);
      return this.withDelegatePassword((ignored) => password);
    }
    /**
     * Sets a function which returns a password.
     *
     * @public
     * @param {Function} delegate
     * @returns {CredentialsBuilder}
     */
    withDelegatePassword(delegate) {
      this.#credentials = new Credentials(this.#credentials.usernameExtractor, delegate);
      return this;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CredentialsBuilder]";
    }
  };

  // node_modules/@barchart/common-js/api/http/builders/ParametersBuilder.js
  var ParametersBuilder = class {
    #parameters;
    #required;
    /**
     * @param {boolean=} required - If true, all parameters will be marked as required.
     */
    constructor(required) {
      this.#parameters = new Parameters();
      this.#required = boolean(required) && required;
    }
    /**
     * The {@link Parameters} collection, given all the information provided thus far.
     *
     * @public
     * @returns {Parameters}
     */
    get parameters() {
      return this.#parameters;
    }
    /**
     * Adds a new parameter that extracts its value from a delegate.
     *
     * @param {string} description
     * @param {string} key
     * @param {Function} delegate
     * @param {boolean=} optional
     * @param {Function=} serializer
     * @returns {ParametersBuilder}
     */
    withDelegateParameter(description, key, delegate, optional, serializer) {
      this.#addParameter(new Parameter(description, key, buildDelegateExtractor(delegate, buildSerializer(serializer)), optional || this.#required));
      return this;
    }
    /**
     * Adds a new parameter with a literal value.
     *
     * @param {string} description
     * @param {string} key
     * @param {*=} value
     * @param {boolean=} optional
     * @returns {ParametersBuilder}
     */
    withLiteralParameter(description, key, value, optional) {
      this.#addParameter(new Parameter(description, key, buildLiteralExtractor(value || key), optional || this.#required));
      return this;
    }
    /**
     * Adds a new parameter that reads its value from the variable
     * on the request payload.
     *
     * @param {string} description
     * @param {string} key
     * @param {string} variable
     * @param {boolean=} optional
     * @param {Function=} serializer
     * @returns {ParametersBuilder}
     */
    withVariableParameter(description, key, variable, optional, serializer) {
      this.#addParameter(new Parameter(description, key, buildVariableExtractor(variable, buildSerializer(serializer)), optional || this.#required));
      return this;
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ParametersBuilder]";
    }
    #addParameter(parameter) {
      const items = this.#parameters.parameters.slice(0);
      items.push(parameter);
      this.#parameters = new Parameters(items);
    }
  };
  function buildSerializer(serializer) {
    let returnRef;
    if (fn(serializer)) {
      returnRef = serializer;
    } else {
      returnRef = (x) => x;
    }
    return returnRef;
  }
  function buildDelegateExtractor(fn2, serializer) {
    argumentIsRequired(fn2, "fn", Function);
    return async (payload) => {
      return serializer(fn2(payload));
    };
  }
  function buildLiteralExtractor(value) {
    argumentIsRequired(value, "value", String);
    return async () => value;
  }
  function buildVariableExtractor(variable, serializer) {
    argumentIsRequired(variable, "variable", String);
    return buildDelegateExtractor((payload) => {
      if (object(payload) && has(payload, variable)) {
        return read(payload, variable);
      } else {
        return null;
      }
    }, serializer);
  }

  // node_modules/@barchart/common-js/api/http/interceptors/CompositeErrorInterceptor.js
  var CompositeErrorInterceptor = class extends ErrorInterceptor {
    #a;
    #b;
    /**
     * @param {ErrorInterceptor} a - The first interceptor to process.
     * @param {ErrorInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      argumentIsRequired(a, "a", ErrorInterceptor, "ErrorInterceptor");
      argumentIsRequired(b, "b", ErrorInterceptor, "ErrorInterceptor");
      this.#a = a;
      this.#b = b;
    }
    /**
     * @protected
     * @override
     * @async
     * @param {object} error
     * @param {*} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(error, endpoint) {
      try {
        const result = await this.#a.process(error, endpoint);
        return result;
      } catch (adjusted) {
        return this.#b.process(adjusted, endpoint);
      }
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CompositeErrorInterceptor]";
    }
  };

  // node_modules/@barchart/common-js/api/http/interceptors/CompositeResponseInterceptor.js
  var CompositeResponseInterceptor = class extends ResponseInterceptor {
    #a;
    #b;
    /**
     * @param {ResponseInterceptor} a - The first interceptor to process.
     * @param {ResponseInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      argumentIsRequired(a, "a", ResponseInterceptor, "ResponseInterceptor");
      argumentIsRequired(b, "b", ResponseInterceptor, "ResponseInterceptor");
      this.#a = a;
      this.#b = b;
    }
    /**
     * @protected
     * @override
     * @async
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(response, endpoint) {
      const adjusted = await this.#a.process(response, endpoint);
      return this.#b.process(adjusted, endpoint);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CompositeResponseInterceptor]";
    }
  };

  // node_modules/@barchart/common-js/api/http/interceptors/CompositeRequestInterceptor.js
  var CompositeRequestInterceptor = class extends RequestInterceptor {
    #a;
    #b;
    /**
     * @param {RequestInterceptor} a - The first interceptor to process.
     * @param {RequestInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      argumentIsRequired(a, "a", RequestInterceptor, "RequestInterceptor");
      argumentIsRequired(b, "b", RequestInterceptor, "RequestInterceptor");
      this.#a = a;
      this.#b = b;
    }
    /**
     * @protected
     * @override
     * @async
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {Promise<*>}
     */
    async _onProcess(request, endpoint) {
      const adjusted = await this.#a.process(request, endpoint);
      return this.#b.process(adjusted, endpoint);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[CompositeRequestInterceptor]";
    }
  };

  // node_modules/@barchart/common-js/api/http/builders/EndpointBuilder.js
  var EndpointBuilder = class _EndpointBuilder {
    #endpoint;
    /**
     * @param {string} name
     * @param {string=} description
     */
    constructor(name, description) {
      argumentIsRequired(name, "name", String);
      argumentIsOptional(description, "description", String);
      this.#endpoint = new Endpoint(name, description);
    }
    /**
     * The {@link Endpoint}, given all the information provided thus far.
     *
     * @public
     * @returns {Endpoint}
     */
    get endpoint() {
      return this.#endpoint;
    }
    /**
     * Sets the verb.
     *
     * @public
     * @param {VerbType} verb
     * @returns {EndpointBuilder}
     */
    withVerb(verb) {
      argumentIsRequired(verb, "verb", VerbType, "VerbType");
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Sets the host.
     *
     * @public
     * @param {ProtocolType} protocol
     * @returns {EndpointBuilder}
     */
    withProtocol(protocol) {
      argumentIsRequired(protocol, "protocol", ProtocolType, "ProtocolType");
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Sets the host.
     *
     * @public
     * @param {string} host
     * @returns {EndpointBuilder}
     */
    withHost(host) {
      argumentIsRequired(host, "host", String);
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Sets the port.
     *
     * @public
     * @param {number} port
     * @returns {EndpointBuilder}
     */
    withPort(port) {
      argumentIsRequired(port, "port", Number);
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request headers, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withHeadersBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder();
      callback(builder);
      const headers = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request path, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withPathBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder(true);
      callback(builder);
      const path = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request querystring, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withQueryBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder();
      callback(builder);
      const query = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link Parameters} collection, describing the request body, using a callback.
     *
     * @public
     * @param {parametersBuilderCallback} callback
     * @returns {EndpointBuilder}
     */
    withBodyBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new ParametersBuilder();
      callback(builder);
      const body = builder.parameters;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a body to the request.
     *
     * @public
     * @param {string=} description - The human-readable description of the request body.
     * @returns {EndpointBuilder}
     */
    withBody(description) {
      argumentIsOptional(description, "description", String);
      return this.withBodyBuilder((bodyBuilder) => {
        bodyBuilder.withDelegateParameter(description || "request payload", "body", (x) => x);
      });
    }
    /**
     * Adds basic authentication to the request.
     *
     * @public
     * @param {string} username
     * @param {string} password
     * @returns {EndpointBuilder}
     */
    withBasicAuthentication(username, password) {
      argumentIsRequired(username, "username", String);
      argumentIsRequired(password, "password", String);
      return this.withBasicAuthenticationBuilder((credentialsBuilder) => {
        credentialsBuilder.withLiteralUsername(username);
        credentialsBuilder.withLiteralPassword(password);
      });
    }
    /**
     * Adds basic authentication to the request, using a callback.
     *
     * @public
     * @param {Function} callback
     * @returns {EndpointBuilder}
     */
    withBasicAuthenticationBuilder(callback) {
      argumentIsRequired(callback, "callback", Function);
      const builder = new CredentialsBuilder();
      callback(builder);
      const credentials = builder.credentials;
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link RequestInterceptor}.
     *
     * @public
     * @param {RequestInterceptor} requestInterceptor
     * @returns {EndpointBuilder}
     */
    withRequestInterceptor(requestInterceptor) {
      argumentIsRequired(requestInterceptor, "requestInterceptor", RequestInterceptor, "RequestInterceptor");
      let existingRequestInterceptor = this.endpoint.requestInterceptor;
      let updatedRequestInterceptor;
      if (existingRequestInterceptor && existingRequestInterceptor !== RequestInterceptor.EMPTY) {
        updatedRequestInterceptor = new CompositeRequestInterceptor(existingRequestInterceptor, requestInterceptor);
      } else {
        updatedRequestInterceptor = requestInterceptor;
      }
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, updatedRequestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link ResponseInterceptor} for successful web service responses.
     *
     * @public
     * @param {ResponseInterceptor} responseInterceptor
     * @returns {EndpointBuilder}
     */
    withResponseInterceptor(responseInterceptor) {
      argumentIsRequired(responseInterceptor, "responseInterceptor", ResponseInterceptor, "ResponseInterceptor");
      let existingResponseInterceptor = this.endpoint.responseInterceptor;
      let updatedResponseInterceptor;
      if (existingResponseInterceptor && existingResponseInterceptor !== ResponseInterceptor.EMPTY) {
        updatedResponseInterceptor = new CompositeResponseInterceptor(existingResponseInterceptor, responseInterceptor);
      } else {
        updatedResponseInterceptor = responseInterceptor;
      }
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, updatedResponseInterceptor, this.endpoint.errorInterceptor);
      return this;
    }
    /**
     * Adds a {@link ErrorInterceptor} for handling remote web service errors.
     *
     * @public
     * @param {ErrorInterceptor} errorInterceptor
     * @returns {EndpointBuilder}
     */
    withErrorInterceptor(errorInterceptor) {
      argumentIsRequired(errorInterceptor, "errorInterceptor", ErrorInterceptor, "ErrorInterceptor");
      let existingErrorInterceptor = this.endpoint.errorInterceptor;
      let updatedErrorInterceptor;
      if (existingErrorInterceptor && existingErrorInterceptor !== ErrorInterceptor.EMPTY) {
        updatedErrorInterceptor = new CompositeErrorInterceptor(existingErrorInterceptor, errorInterceptor);
      } else {
        updatedErrorInterceptor = errorInterceptor;
      }
      this.#endpoint = new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, updatedErrorInterceptor);
      return this;
    }
    /**
     * Factory function for creating an {@link EndpointBuilder} instance.
     *
     * @public
     * @static
     * @param {string} name
     * @param {string=} description
     * @returns {EndpointBuilder}
     */
    static for(name, description) {
      return new _EndpointBuilder(name, description);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[EndpointBuilder]";
    }
  };

  // lib/adapters/AdapterBase.js
  var AdapterBase = class extends Disposable {
    #host;
    #port;
    #secure;
    constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
      super();
      argumentIsRequired(host, "host", String);
      argumentIsRequired(port, "port", Number);
      argumentIsRequired(secure, "secure", Boolean);
      argumentIsRequired(onAlertCreated, "onAlertCreated", Function);
      argumentIsRequired(onAlertMutated, "onAlertMutated", Function);
      argumentIsRequired(onAlertDeleted, "onAlertDeleted", Function);
      argumentIsRequired(onAlertTriggered, "onAlertTriggered", Function);
      argumentIsOptional(onTriggersCreated, "onTriggersCreated", Function);
      argumentIsOptional(onTriggersMutated, "onTriggersMutated", Function);
      argumentIsOptional(onTriggersDeleted, "onTriggersDeleted", Function);
      argumentIsOptional(onTemplateCreated, "onTemplateCreated", Function);
      argumentIsOptional(onTemplateMutated, "onTemplateMutated", Function);
      argumentIsOptional(onTemplateDeleted, "onTemplateDeleted", Function);
      argumentIsOptional(onTemplateDeleted, "onConnectionStatusChanged", Function);
      this.#host = host;
      this.#port = port;
      this.#secure = secure;
      this._onAlertCreated = onAlertCreated;
      this._onAlertMutated = onAlertMutated;
      this._onAlertDeleted = onAlertDeleted;
      this._onAlertTriggered = onAlertTriggered;
      this._onTriggersCreated = onTriggersCreated || emptyCallback;
      this._onTriggersMutated = onTriggersMutated || emptyCallback;
      this._onTriggersDeleted = onTriggersDeleted || emptyCallback;
      this._onTemplateCreated = onTemplateCreated || emptyCallback;
      this._onTemplateMutated = onTemplateMutated || emptyCallback;
      this._onTemplateDeleted = onTemplateDeleted || emptyCallback;
      this._onConnectionStatusChanged = onConnectionStatusChanged || emptyCallback;
    }
    /**
     * The hostname of the Barchart Alerting Service.
     *
     * @public
     * @returns {String}
     */
    get host() {
      return this.#host;
    }
    /**
     * The TCP port number of the Barchart Alerting Service.
     *
     * @public
     * @returns {String}
     */
    get port() {
      return this.#port;
    }
    /**
     * Indicates if encryption will be used (e.g. WSS, HTTPS).
     *
     * @public
     * @returns {String}
     */
    get secure() {
      return this.#secure;
    }
    /**
     * Connects to the backend.
     *
     * @public
     * @async
     * @param {JwtProvider} jwtProvider
     * @returns {Promise<AdapterBase>}
     */
    async connect(jwtProvider) {
      return Promise.reject();
    }
    async createAlert(alert) {
      return null;
    }
    async retrieveAlert(alert) {
      return null;
    }
    async retrieveAlerts(query) {
      return null;
    }
    async updateAlert(alert) {
      return null;
    }
    async updateAlertsForUser(query) {
      return null;
    }
    async deleteAlert(alert) {
      return null;
    }
    subscribeAlerts(query) {
      return null;
    }
    async retrieveTrigger(query) {
      return null;
    }
    async retrieveTriggers(query) {
      return null;
    }
    async updateTrigger(query) {
      return null;
    }
    async updateTriggers(query) {
      return null;
    }
    subscribeTriggers(query) {
      return null;
    }
    async createTemplate(template) {
      return null;
    }
    async retrieveTemplates(query) {
      return null;
    }
    async updateTemplate(template) {
      return null;
    }
    async updateTemplateOrder(templates) {
      return null;
    }
    async deleteTemplate(template) {
      return null;
    }
    subscribeTemplates(query) {
      return null;
    }
    async getTargets() {
      return null;
    }
    async getProperties() {
      return null;
    }
    async getOperators() {
      return null;
    }
    async getModifiers() {
      return null;
    }
    async getPublisherTypes() {
      return null;
    }
    async getPublisherTypeDefaults(query) {
      return null;
    }
    async assignPublisherTypeDefault(publisherTypeDefault) {
      return null;
    }
    async deletePublisherTypeDefault(publisherTypeDefault) {
      return null;
    }
    async getMarketDataConfiguration(query) {
      return null;
    }
    async assignMarketDataConfiguration(marketDataConfiguration) {
      return null;
    }
    async getUser() {
      return null;
    }
    async getServerVersion() {
      return null;
    }
    toString() {
      return "[AdapterBase]";
    }
  };
  function emptyCallback(data) {
  }

  // node_modules/@barchart/common-js/lang/random.js
  function range(minimum, maximum) {
    argumentIsRequired(minimum, "minimum", Number);
    argumentIsRequired(maximum, "maximum", Number);
    const mn = Math.trunc(minimum);
    const mx = Math.trunc(maximum);
    return Math.min(mn, mx) + Math.floor(Math.random() * Math.abs(mx - mn));
  }

  // lib/common/Configuration.js
  var Configuration = class {
    constructor() {
    }
    /**
     * The hostname of the REST API for the development environment (intended for Barchart use only).
     *
     * @public
     * @static
     * @returns {String}
     */
    static get demoHost() {
      return "alerts-management-demo.barchart.com";
    }
    /**
     * The hostname of the REST API for the staging environment (public use allowed).
     *
     * @public
     * @static
     * @returns {String}
     */
    static get stagingHost() {
      return "alerts-management-stage.barchart.com";
    }
    /**
     * The hostname of the REST API for the production environment (public use allowed).
     *
     * @public
     * @static
     * @returns {String}
     */
    static get productionHost() {
      return "alerts-management-prod.barchart.com";
    }
    /**
     * The hostname of the REST API for the admin environment.
     *
     * @public
     * @static
     * @returns {String}
     */
    static get adminHost() {
      return "alerts-management-admin.barchart.com";
    }
    /**
     * The hostname of REST API which generates impersonation tokens for non-secure
     * test and demo environments.
     *
     * @public
     * @static
     * @returns {string}
     */
    static get getJwtImpersonationHost() {
      return "jwt-public-prod.aws.barchart.com";
    }
    toString() {
      return "[Configuration]";
    }
  };

  // lib/security/JwtProvider.js
  var DEFAULT_REFRESH_INTERVAL_MILLISECONDS = 5 * 60 * 1e3;
  var JwtProvider = class _JwtProvider extends Disposable {
    #tokenGenerator;
    #tokenPromise;
    #refreshTimestamp;
    #refreshPending;
    #refreshInterval;
    #refreshJitter;
    #scheduler;
    constructor(tokenGenerator, refreshInterval) {
      super();
      argumentIsRequired(tokenGenerator, "tokenGenerator", Function);
      argumentIsOptional(refreshInterval, "refreshInterval", Number);
      this.#tokenGenerator = tokenGenerator;
      this.#tokenPromise = null;
      this.#refreshTimestamp = null;
      this.#refreshPending = false;
      if (number(refreshInterval)) {
        this.#refreshInterval = Math.max(refreshInterval || 0, 0);
        this.#refreshJitter = range(0, Math.floor(this.#refreshInterval / 10));
      } else {
        this.#refreshInterval = null;
        this.#refreshJitter = null;
      }
      this.#scheduler = new Scheduler();
    }
    /**
     * Reads the current token, refreshing if necessary.
     *
     * @public
     * @async
     * @returns {Promise<String>}
     */
    async getToken() {
      if (this.#refreshPending && this.#tokenPromise) {
        return this.#tokenPromise;
      }
      if (this.#tokenPromise === null || this.#refreshInterval === null || this.#refreshInterval > 0 && getTime() > this.#refreshTimestamp + this.#refreshInterval + this.#refreshJitter) {
        this.#refreshPending = true;
        this.#tokenPromise = (async () => {
          try {
            const token = await this.#scheduler.backoff(() => this.#tokenGenerator(), 100, "Read JWT", 3);
            this.#refreshTimestamp = getTime();
            return token;
          } catch (e) {
            this.#tokenPromise = null;
            this.#refreshTimestamp = null;
            throw e;
          } finally {
            this.#refreshPending = false;
          }
        })();
      }
      return this.#tokenPromise;
    }
    /**
     * A factory for {@link JwtProvider} which is an alternative to the constructor.
     *
     * @public
     * @static
     * @param {Callbacks.JwtTokenGenerator} tokenGenerator - An anonymous function which returns a signed JWT.
     * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A zero value means the token should never be refreshed. A null or undefined value means the token is not cached.
     * @returns {JwtProvider}
     */
    static fromTokenGenerator(tokenGenerator, refreshInterval) {
      return new _JwtProvider(tokenGenerator, refreshInterval);
    }
    /**
     * Builds a {@link JwtProvider} which will generate tokens impersonating the specified
     * user. These tokens will only work in the "test" environment.
     *
     * Recall, the "test" environment is not "secure" -- any data saved here can be accessed
     * by anyone (using this feature). Furthermore, data is periodically purged from the
     * test environment.
     *
     * @public
     * @static
     * @param {String} userId - The identifier of the user to impersonate.
     * @param {String} contextId - The context identifier of the user to impersonate.
     * @param {String} alertSystem - The domain of the user who will be impersonated.
     * @param {String=} permissions - The desired permission level.
     * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
     * @returns {JwtProvider}
     */
    static forDemo(userId, contextId, alertSystem, permissions, refreshInterval) {
      return _JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, "demo", userId, contextId, alertSystem, permissions, refreshInterval);
    }
    /**
     * Builds a {@link JwtProvider} which will generate tokens impersonating the specified
     * user. The "development" environment is for Barchart use only and access is restricted
     * to Barchart's internal network.
     *
     * @public
     * @static
     * @param {String} userId - The user identifier to impersonate.
     * @param {String} contextId - The context identifier of the user to impersonate.
     * @param {String} alertSystem - The domain of the user who will be impersonated.
     * @param {String=} permissions - The desired permission level.
     * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
     * @returns {JwtProvider}
     */
    static forDevelopment(userId, contextId, alertSystem, permissions, refreshInterval) {
      return _JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, "dev", userId, contextId, alertSystem, permissions, refreshInterval);
    }
    /**
     * Builds a {@link JwtProvider} which will generate tokens impersonating the specified
     * user. The "admin" environment is for Barchart use only and access is restricted
     * to Barchart's internal network.
     *
     * @public
     * @static
     * @param {String} userId - The user identifier to impersonate.
     * @param {String} contextId - The context identifier of the user to impersonate.
     * @param {String} alertSystem - The domain of the user who will be impersonated.
     * @param {String=} permissions - The desired permission level.
     * @param {Number=} refreshInterval - The number of milliseconds which must pass before a new JWT is generated. A null or undefined value means the token is not cached.
     * @returns {JwtProvider}
     */
    static forAdmin(userId, contextId, alertSystem, permissions, refreshInterval) {
      return _JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, "admin", userId, contextId, alertSystem, permissions, refreshInterval);
    }
    static forEnvironment(environment, userId, contextId, alertSystem, permissions, refreshInterval) {
      return _JwtProvider.#getJwtProviderForImpersonation(Configuration.getJwtImpersonationHost, environment, userId, contextId, alertSystem, permissions, refreshInterval);
    }
    _onDispose() {
      this.#scheduler.dispose();
      this.#scheduler = null;
    }
    static #getJwtProviderForImpersonation(host, environment, userId, contextId, alertSystem, permissions, refreshInterval) {
      argumentIsRequired(host, "host", String);
      argumentIsRequired(environment, "environment", String);
      argumentIsRequired(userId, "userId", String);
      argumentIsRequired(contextId, "contextId", String);
      argumentIsRequired(alertSystem, "alertSystem", String);
      argumentIsOptional(permissions, "permissions", String);
      argumentIsOptional(refreshInterval, "refreshInterval", Number);
      const tokenEndpoint = EndpointBuilder.for("generate-impersonation-jwt-for-test", "generate JWT for test environment").withVerb(VerbType.POST).withProtocol(ProtocolType.HTTPS).withHost(host).withPathBuilder(
        (pb) => pb.withLiteralParameter("version", "v1").withLiteralParameter("tokens", "tokens").withLiteralParameter("impersonate", "impersonate").withLiteralParameter("service", "alerts").withLiteralParameter("environment", environment)
      ).withQueryBuilder((qb) => {
        qb.withLiteralParameter("expirationInMinutes", "expirationInMinutes", "60");
      }).withBody().withResponseInterceptor(ResponseInterceptor.DATA).endpoint;
      const payload = {};
      payload.userId = userId;
      payload.user_id = userId;
      payload.contextId = contextId;
      payload.alert_system = alertSystem;
      if (permissions) {
        payload.permissions = permissions;
      }
      return new _JwtProvider(() => Gateway.invoke(tokenEndpoint, payload), refreshInterval || DEFAULT_REFRESH_INTERVAL_MILLISECONDS);
    }
    toString() {
      return "[JwtProvider]";
    }
  };
  function getTime() {
    return (/* @__PURE__ */ new Date()).getTime();
  }

  // lib/adapters/AdapterForHttp.js
  var AdapterForHttp = class extends AdapterBase {
    #jwtProvider;
    #createAlertEndpoint;
    #retrieveAlertEndpoint;
    #retrieveAlertsEndpoint;
    #updateAlertEndpoint;
    #updateAlertsForUserEndpoint;
    #deleteAlertEndpoint;
    #retrieveTriggerEndpoint;
    #retrieveTriggersEndpoint;
    #updateTriggerEndpoint;
    #updateTriggersEndpoint;
    #createTemplateEndpoint;
    #retrieveTemplatesEndpoint;
    #updateTemplateEndpoint;
    #updateTemplateOrderEndpoint;
    #deleteTemplateEndpoint;
    #retrieveTargetsEndpoint;
    #retrievePropertiesEndpoint;
    #retrieveOperatorsEndpoint;
    #retrieveModifiersEndpoint;
    #retrievePublisherTypesEndpoint;
    #retrievePublisherTypeDefaultsEndpoint;
    #assignPublisherTypeDefaultEndpoint;
    #deletePublisherTypeDefaultEndpoint;
    #retrieveMarketDataConfigurationEndpoint;
    #assignMarketDataConfigurationEndpoint;
    #retrieveUserEndpoint;
    #retrieveVersionEndpoint;
    #scheduler;
    #alertSubscriberMap;
    #triggerSubscriberMap;
    #templateSubscriberMap;
    constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
      super(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged);
      argumentIsOptional(host, "host", String);
      argumentIsOptional(port, "port", Number);
      argumentIsOptional(secure, "secure", Boolean);
      this.#jwtProvider = null;
      const requestInterceptor = this.#getRequestInterceptorForJwt();
      let protocolType;
      if (secure) {
        protocolType = ProtocolType.HTTPS;
      } else {
        protocolType = ProtocolType.HTTP;
      }
      this.#createAlertEndpoint = EndpointBuilder.for("create-alert", "Create alert").withVerb(VerbType.POST).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveAlertEndpoint = EndpointBuilder.for("query", "Query").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withVariableParameter("alert_id", "alert_id", "alert_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveAlertsEndpoint = EndpointBuilder.for("query", "Query").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#updateAlertEndpoint = EndpointBuilder.for("update-alert", "Update alert").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withVariableParameter("alert_id", "alert_id", "alert_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#updateAlertsForUserEndpoint = EndpointBuilder.for("update-alert", "Update alert").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#deleteAlertEndpoint = EndpointBuilder.for("delete-alert", "Delete alert").withVerb(VerbType.DELETE).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withVariableParameter("alert_id", "alert_id", "alert_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveTriggerEndpoint = EndpointBuilder.for("retrieve-alert-trigger", "Retrieve alert trigger").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withVariableParameter("alert_id", "alert_id", "alert_id").withVariableParameter("trigger_date", "trigger_date", "trigger_date");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveTriggersEndpoint = EndpointBuilder.for("retrieve-alert-triggers", "Retrieve alert triggers").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withQueryBuilder((pb) => {
        pb.withVariableParameter("trigger_date", "trigger_date", "trigger_date", true).withVariableParameter("trigger_status", "trigger_status", "trigger_status", true);
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#updateTriggerEndpoint = EndpointBuilder.for("update-trigger", "Update trigger").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withVariableParameter("alert_id", "alert_id", "alert_id").withVariableParameter("trigger_date", "trigger_date", "trigger_date");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#updateTriggersEndpoint = EndpointBuilder.for("update-triggers", "Update triggers").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#createTemplateEndpoint = EndpointBuilder.for("create-template", "Create template").withVerb(VerbType.POST).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveTemplatesEndpoint = EndpointBuilder.for("retrieve-templates", "Retrieve templates").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#updateTemplateEndpoint = EndpointBuilder.for("update-template", "Update template").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withVariableParameter("template_id", "template_id", "template_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#updateTemplateOrderEndpoint = EndpointBuilder.for("update-template-order", "Update template ordering").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withLiteralParameter("batch", "batch").withLiteralParameter("sorting", "sorting");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#deleteTemplateEndpoint = EndpointBuilder.for("delete-template", "Delete template").withVerb(VerbType.DELETE).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withVariableParameter("template_id", "template_id", "template_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveTargetsEndpoint = EndpointBuilder.for("retrieve-targets", "Retrieve targets").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("targets", "targets");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrievePropertiesEndpoint = EndpointBuilder.for("retrieve-properties", "Retrieve properties").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("targets", "targets").withLiteralParameter("properties", "properties");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveOperatorsEndpoint = EndpointBuilder.for("retrieve-operators", "Retrieve operators").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("operators", "operators");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveModifiersEndpoint = EndpointBuilder.for("retrieve-modifiers", "Retrieve modifiers").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("modifiers", "modifiers");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrievePublisherTypesEndpoint = EndpointBuilder.for("retrieve-publisher-types", "Retrieve publisher types").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrievePublisherTypeDefaultsEndpoint = EndpointBuilder.for("retrieve-publisher-type-defaults", "Retrieve publisher type defaults").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers").withLiteralParameter("default", "default").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#assignPublisherTypeDefaultEndpoint = EndpointBuilder.for("assign-publisher-type-default", "Assign default publisher type").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers").withLiteralParameter("default", "default").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id").withVariableParameter("publisher_type_id", "publisher_type_id", "publisher_type_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#deletePublisherTypeDefaultEndpoint = EndpointBuilder.for("delete-publisher-type-default", "Clear default publisher type").withVerb(VerbType.DELETE).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers").withLiteralParameter("default", "default").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id").withVariableParameter("publisher_type_id", "publisher_type_id", "publisher_type_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveMarketDataConfigurationEndpoint = EndpointBuilder.for("get-market-data-configuration", "Get market data configuration").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("market", "market").withLiteralParameter("configuration", "configuration").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#assignMarketDataConfigurationEndpoint = EndpointBuilder.for("assign-market-data-configuration", "Assign market data configuration").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("market", "market").withLiteralParameter("configuration", "configuration").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveUserEndpoint = EndpointBuilder.for("get-user", "Get user").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("user", "user");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#retrieveVersionEndpoint = EndpointBuilder.for("get-version", "Get version").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("server", "server").withLiteralParameter("version", "version");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
      this.#scheduler = new Scheduler();
      this.#alertSubscriberMap = {};
      this.#triggerSubscriberMap = {};
      this.#templateSubscriberMap = {};
    }
    async connect(jwtProvider) {
      argumentIsOptional(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      this.#jwtProvider = jwtProvider;
      try {
        await this.getServerVersion();
      } catch (e) {
        throw new Error(`Unable to connect to server using HTTP adapter [ ${this.host} ] [ ${this.port} ] [ ${this.secure} ]`);
      }
      this._onConnectionStatusChanged("connected");
      return this;
    }
    async createAlert(alert) {
      return Gateway.invoke(this.#createAlertEndpoint, alert);
    }
    async retrieveAlert(alert) {
      return Gateway.invoke(this.#retrieveAlertEndpoint, alert);
    }
    async retrieveAlerts(query) {
      let alerts;
      try {
        alerts = await Gateway.invoke(this.#retrieveAlertsEndpoint, query);
      } catch (e) {
        console.error(e);
        return [];
      }
      const subscriber = getSubscriber(this.#alertSubscriberMap, query);
      if (subscriber) {
        subscriber.processAlerts(alerts.map((a) => clone(a)));
      }
      return alerts;
    }
    async updateAlert(alert) {
      const subscribers = getSubscribers(this.#alertSubscriberMap);
      subscribers.forEach((subscriber) => {
        subscriber.synchronizeState(alert.alert_id, alert.alert_state);
      });
      return Gateway.invoke(this.#updateAlertEndpoint, alert);
    }
    async updateAlertsForUser(query) {
      return Gateway.invoke(this.#updateAlertsForUserEndpoint, query);
    }
    async deleteAlert(alert) {
      return Gateway.invoke(this.#deleteAlertEndpoint, alert);
    }
    subscribeAlerts(query) {
      if (getSubscriber(this.#alertSubscriberMap, query) !== null) {
        throw new Error("An alert subscriber already exists");
      }
      const subscriber = new AlertSubscriber(this, query, this.#schedulePoll.bind(this));
      subscriber.start();
      putSubscriber(this.#alertSubscriberMap, subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber(this.#alertSubscriberMap, subscriber);
        subscriber.dispose();
      });
    }
    async retrieveTrigger(query) {
      return Gateway.invoke(this.#retrieveTriggerEndpoint, query);
    }
    async retrieveTriggers(query) {
      const triggers = await Gateway.invoke(this.#retrieveTriggersEndpoint, query);
      const subscriber = getSubscriber(this.#triggerSubscriberMap, query);
      if (subscriber) {
        subscriber.processTriggers(triggers.map((t) => clone(t)));
      }
      return triggers;
    }
    async updateTrigger(query) {
      return Gateway.invoke(this.#updateTriggerEndpoint, query);
    }
    async updateTriggers(query) {
      return Gateway.invoke(this.#updateTriggersEndpoint, query);
    }
    subscribeTriggers(query) {
      if (getSubscriber(this.#triggerSubscriberMap, query) !== null) {
        throw new Error("A trigger subscriber already exists");
      }
      const subscriber = new TriggerSubscriber(this, query, this.#schedulePoll.bind(this));
      subscriber.start();
      putSubscriber(this.#triggerSubscriberMap, subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber(this.#triggerSubscriberMap, subscriber);
        subscriber.dispose();
      });
    }
    async createTemplate(template) {
      return Gateway.invoke(this.#createTemplateEndpoint, template);
    }
    async retrieveTemplates(query) {
      const templates = await Gateway.invoke(this.#retrieveTemplatesEndpoint, query);
      const subscriber = getSubscriber(this.#templateSubscriberMap, query);
      if (subscriber) {
        subscriber.processTemplates(templates.map((t) => clone(t)));
      }
      return templates;
    }
    async updateTemplate(template) {
      return Gateway.invoke(this.#updateTemplateEndpoint, template);
    }
    async updateTemplateOrder(templates) {
      return Gateway.invoke(this.#updateTemplateOrderEndpoint, templates);
    }
    async deleteTemplate(template) {
      return Gateway.invoke(this.#deleteTemplateEndpoint, template);
    }
    subscribeTemplates(query) {
      if (getSubscriber(this.#templateSubscriberMap, query) !== null) {
        throw new Error("A template subscriber already exists");
      }
      const subscriber = new TemplateSubscriber(this, query, this.#schedulePoll.bind(this));
      subscriber.start();
      putSubscriber(this.#templateSubscriberMap, subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber(this.#templateSubscriberMap, subscriber);
        subscriber.dispose();
      });
    }
    async getTargets() {
      return Gateway.invoke(this.#retrieveTargetsEndpoint);
    }
    async getProperties() {
      return Gateway.invoke(this.#retrievePropertiesEndpoint);
    }
    async getOperators() {
      return Gateway.invoke(this.#retrieveOperatorsEndpoint);
    }
    async getModifiers() {
      return Gateway.invoke(this.#retrieveModifiersEndpoint);
    }
    async getPublisherTypes() {
      return Gateway.invoke(this.#retrievePublisherTypesEndpoint);
    }
    async getPublisherTypeDefaults(query) {
      return Gateway.invoke(this.#retrievePublisherTypeDefaultsEndpoint, query);
    }
    async assignPublisherTypeDefault(publisherTypeDefault) {
      return Gateway.invoke(this.#assignPublisherTypeDefaultEndpoint, publisherTypeDefault);
    }
    async deletePublisherTypeDefault(publisherTypeDefault) {
      return Gateway.invoke(this.#deletePublisherTypeDefaultEndpoint, publisherTypeDefault);
    }
    async getMarketDataConfiguration(query) {
      return Gateway.invoke(this.#retrieveMarketDataConfigurationEndpoint, query);
    }
    async assignMarketDataConfiguration(marketDataConfiguration) {
      return Gateway.invoke(this.#assignMarketDataConfigurationEndpoint, marketDataConfiguration);
    }
    async getUser() {
      return Gateway.invoke(this.#retrieveUserEndpoint);
    }
    async getServerVersion() {
      return Gateway.invoke(this.#retrieveVersionEndpoint);
    }
    _onDispose() {
      getSubscribers(this.#alertSubscriberMap).forEach((subscriber) => {
        subscriber.dispose();
      });
      getSubscribers(this.#triggerSubscriberMap).forEach((subscriber) => {
        subscriber.dispose();
      });
      getSubscribers(this.#templateSubscriberMap).forEach((subscriber) => {
        subscriber.dispose();
      });
      this.#alertSubscriberMap = null;
      this.#triggerSubscriberMap = null;
      this.#templateSubscriberMap = null;
      this.#scheduler.dispose();
      this.#scheduler = null;
    }
    async #schedulePoll(action, delay) {
      const scheduler = this.#scheduler;
      let started = false;
      try {
        await scheduler.schedule(() => {
          started = true;
          return action();
        }, delay);
      } catch (error) {
        if (started || !scheduler.disposed) {
          console.error("Unable to schedule HTTP polling.", error);
        }
      }
    }
    #getRequestInterceptorForJwt() {
      return RequestInterceptor.fromDelegate(async (options, endpoint) => {
        try {
          const token = await this.#jwtProvider.getToken();
          options.headers = options.headers || {};
          options.headers.Authorization = `Bearer ${token}`;
          return options;
        } catch {
          throw FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_IDENTITY_FAILURE).format();
        }
      });
    }
    toString() {
      return "[AdapterForHttp]";
    }
  };
  function getSubscriber(subscribers, query) {
    const userId = query.user_id;
    const systemId = query.alert_system;
    let returnRef;
    if (subscribers.hasOwnProperty(userId) && subscribers[userId].hasOwnProperty(systemId)) {
      returnRef = subscribers[userId][systemId];
    } else {
      returnRef = null;
    }
    return returnRef;
  }
  function putSubscriber(subscribers, subscriber) {
    const query = subscriber.getQuery();
    const userId = query.user_id;
    const systemId = query.alert_system;
    if (!subscribers.hasOwnProperty(userId)) {
      subscribers[userId] = {};
    }
    subscribers[userId][systemId] = subscriber;
  }
  function deleteSubscriber(subscribers, subscriber) {
    const query = subscriber.getQuery();
    const userId = query.user_id;
    const systemId = query.alert_system;
    delete subscribers[userId][systemId];
  }
  function getSubscribers(subscribers) {
    return Object.keys(subscribers).reduce((array2, userId) => {
      const systems = subscribers[userId];
      return array2.concat(Object.keys(systems).map((systemId) => {
        return systems[systemId];
      }));
    }, []);
  }
  var AlertSubscriber = class extends Disposable {
    #parent;
    #schedule;
    #query;
    #alerts;
    #pollCounter;
    #started;
    constructor(parent, query, schedule) {
      super();
      this.#parent = parent;
      this.#schedule = schedule;
      this.#query = query;
      this.#alerts = {};
      this.#pollCounter = 0;
      this.#started = false;
    }
    getQuery() {
      return this.#query;
    }
    synchronizeState(alertId, alertState) {
      const alert = this.#alerts[alertId] || null;
      if (alert !== null) {
        alert.alert_state = alertState;
      }
    }
    processAlerts(alerts) {
      const currentAlerts = indexBy(alerts, (alert) => alert.alert_id);
      const createdAlerts = Object.keys(currentAlerts).filter((alertId) => !this.#alerts.hasOwnProperty(alertId)).map((alertId) => currentAlerts[alertId]);
      const deletedAlerts = Object.keys(this.#alerts).filter((alertId) => !currentAlerts.hasOwnProperty(alertId)).map((alertId) => this.#alerts[alertId]);
      const mutatedAlerts = alerts.filter((alert) => {
        let returnVal = true;
        const alertId = alert.alert_id;
        if (this.#alerts.hasOwnProperty(alertId)) {
          const existing = this.#alerts[alertId];
          returnVal = existing.alert_state !== alert.alert_state || existing.last_trigger_date !== alert.last_trigger_date;
        }
        return returnVal;
      });
      const triggeredAlerts = mutatedAlerts.filter((alert) => {
        let returnVal = false;
        const alertId = alert.alert_id;
        if (this.#alerts.hasOwnProperty(alertId)) {
          const existing = this.#alerts[alertId];
          returnVal = existing.last_trigger_date !== alert.last_trigger_date;
        }
        return returnVal;
      });
      createdAlerts.forEach((alert) => {
        this.#alerts[alert.alert_id] = alert;
      });
      mutatedAlerts.forEach((alert) => {
        this.#alerts[alert.alert_id] = alert;
      });
      deletedAlerts.forEach((alert) => {
        delete this.#alerts[alert.alert_id];
      });
      createdAlerts.forEach((alert) => {
        if (this.#pollCounter === 0) {
          this.#parent._onAlertMutated(alert);
        } else {
          this.#parent._onAlertCreated(alert);
        }
      });
      mutatedAlerts.forEach((alert) => {
        this.#parent._onAlertMutated(alert);
      });
      deletedAlerts.forEach((alert) => {
        this.#parent._onAlertDeleted(alert);
      });
      triggeredAlerts.forEach((alert) => {
        this.#parent._onAlertTriggered(alert);
      });
    }
    start() {
      if (this.#started) {
        throw new Error("The alert subscriber has already been started.");
      }
      if (this.disposed) {
        throw new Error("The alert subscriber has been disposed.");
      }
      this.#started = true;
      this.#poll(0);
    }
    #poll(delay) {
      if (!this.#started) {
        return;
      }
      this.#schedule(async () => {
        try {
          await this.#parent.retrieveAlerts(this.#query);
        } catch {
          return;
        } finally {
          this.#pollCounter++;
          this.#poll(delay || 5e3);
        }
      }, delay);
    }
    _onDispose() {
      this.#started = false;
    }
    toString() {
      return "[AdapterForHttp.AlertSubscriber]";
    }
  };
  var TriggerSubscriber = class extends Disposable {
    #parent;
    #schedule;
    #query;
    #triggers;
    #pollCounter;
    #started;
    constructor(parent, query, schedule) {
      super();
      this.#parent = parent;
      this.#schedule = schedule;
      this.#query = query;
      this.#triggers = {};
      this.#pollCounter = 0;
      this.#started = false;
    }
    getQuery() {
      return this.#query;
    }
    processTriggers(triggers) {
      const extractKey = (trigger) => `${trigger.alert_id}-${trigger.trigger_date}`;
      const currentTriggers = indexBy(triggers, (trigger) => extractKey(trigger));
      const createdTriggers = Object.keys(currentTriggers).filter((key) => !this.#triggers.hasOwnProperty(key)).map((key) => currentTriggers[key]);
      const deletedTriggers = Object.keys(this.#triggers).filter((key) => !currentTriggers.hasOwnProperty(key)).map((key) => this.#triggers[key]);
      const mutatedTriggers = triggers.filter((trigger) => {
        let returnVal = true;
        const key = extractKey(trigger);
        if (this.#triggers.hasOwnProperty(key)) {
          const existing = this.#triggers[key];
          returnVal = existing.trigger_status !== trigger.trigger_status || existing.trigger_status_date !== trigger.trigger_status_date;
        }
        return returnVal;
      });
      createdTriggers.forEach((trigger) => {
        this.#triggers[extractKey(trigger)] = trigger;
      });
      mutatedTriggers.forEach((trigger) => {
        this.#triggers[extractKey(trigger)] = trigger;
      });
      deletedTriggers.forEach((trigger) => {
        delete this.#triggers[extractKey(trigger)];
      });
      if (createdTriggers.length > 0) {
        if (this.#pollCounter === 0) {
          this.#parent._onTriggersMutated(createdTriggers);
        } else {
          this.#parent._onTriggersCreated(createdTriggers);
        }
      }
      if (mutatedTriggers.length > 0) {
        this.#parent._onTriggersMutated(mutatedTriggers);
      }
      if (deletedTriggers.length > 0) {
        this.#parent._onTriggersDeleted(deletedTriggers);
      }
    }
    start() {
      if (this.#started) {
        throw new Error("The trigger subscriber has already been started.");
      }
      if (this.disposed) {
        throw new Error("The trigger subscriber has been disposed.");
      }
      this.#started = true;
      this.#poll(0);
    }
    #poll(delay) {
      if (!this.#started) {
        return;
      }
      this.#schedule(async () => {
        try {
          await this.#parent.retrieveTriggers(this.#query);
        } catch {
          return;
        } finally {
          this.#pollCounter++;
          this.#poll(delay || 5e3);
        }
      }, delay);
    }
    _onDispose() {
      this.#started = false;
    }
    toString() {
      return "[AdapterForHttp.TriggerSubscriber]";
    }
  };
  var TemplateSubscriber = class extends Disposable {
    #parent;
    #schedule;
    #query;
    #templates;
    #pollCounter;
    #started;
    constructor(parent, query, schedule) {
      super();
      this.#parent = parent;
      this.#schedule = schedule;
      this.#query = query;
      this.#templates = {};
      this.#pollCounter = 0;
      this.#started = false;
    }
    getQuery() {
      return this.#query;
    }
    processTemplates(templates) {
      const currentTemplates = indexBy(templates, (template) => template.template_id);
      const createdTemplates = Object.keys(currentTemplates).filter((templateId) => !this.#templates.hasOwnProperty(templateId)).map((templateId) => currentTemplates[templateId]);
      const deletedTemplates = Object.keys(this.#templates).filter((templateId) => !currentTemplates.hasOwnProperty(templateId)).map((templateId) => this.#templates[templateId]);
      const mutatedTemplates = templates.filter((template) => {
        let returnVal = true;
        const templateId = template.template_id;
        if (this.#templates.hasOwnProperty(templateId)) {
          const existing = this.#templates[templateId];
          returnVal = existing.version !== template.version;
        }
        return returnVal;
      });
      createdTemplates.forEach((template) => {
        this.#templates[template.template_id] = template;
      });
      mutatedTemplates.forEach((template) => {
        this.#templates[template.template_id] = template;
      });
      deletedTemplates.forEach((template) => {
        delete this.#templates[template.template_id];
      });
      createdTemplates.forEach((template) => {
        if (this.#pollCounter === 0) {
          this.#parent._onTemplateMutated(template);
        } else {
          this.#parent._onTemplateCreated(template);
        }
      });
      mutatedTemplates.forEach((template) => {
        this.#parent._onTemplateMutated(template);
      });
      deletedTemplates.forEach((template) => {
        this.#parent._onTemplateDeleted(template);
      });
    }
    start() {
      if (this.#started) {
        throw new Error("The template subscriber has already been started.");
      }
      if (this.disposed) {
        throw new Error("The template subscriber has been disposed.");
      }
      this.#started = true;
      this.#poll(0);
    }
    #poll(delay) {
      if (!this.#started) {
        return;
      }
      this.#schedule(async () => {
        try {
          await this.#parent.retrieveTemplates(this.#query);
        } catch {
          return;
        } finally {
          this.#pollCounter++;
          this.#poll(delay || 5e3);
        }
      }, delay);
    }
    _onDispose() {
      this.#started = false;
    }
    toString() {
      return "[AdapterForHttp.TemplateSubscriber]";
    }
  };

  // test/specs/adapters/AdapterForHttpSpec.js
  describe("When shutting down HTTP polling", () => {
    const query = { user_id: "test-user", alert_system: "test-system" };
    const noop2 = () => {
    };
    let adapter2;
    beforeEach(() => {
      adapter2 = new AdapterForHttp("localhost", 80, false, noop2, noop2, noop2, noop2);
    });
    afterEach(() => {
      adapter2.dispose();
    });
    for (const method of ["subscribeAlerts", "subscribeTriggers", "subscribeTemplates"]) {
      it("cancels a queued poll without rejecting unhandled for " + method, async () => {
        const invoke = spyOn(Gateway, "invoke").and.resolveTo([]);
        const report = spyOn(console, "error");
        jasmine.clock().withMock(() => {
          adapter2[method](query);
          adapter2.dispose();
          jasmine.clock().tick(0);
        });
        await nextTurn();
        expect(invoke).not.toHaveBeenCalled();
        expect(report).not.toHaveBeenCalled();
      });
    }
    it("reports an unexpected scheduling failure", async () => {
      const error = new Error("Unexpected scheduling failure");
      const report = spyOn(console, "error");
      spyOn(Scheduler.prototype, "schedule").and.rejectWith(error);
      adapter2.subscribeAlerts(query);
      await nextTurn();
      expect(report).toHaveBeenCalledWith("Unable to schedule HTTP polling.", error);
    });
  });
  function nextTurn() {
    return build((resolve) => {
      setTimeout(resolve, 0);
    });
  }

  // lib/security/JwtPayload.js
  var JwtPayload = class {
    #userId;
    #alertSystem;
    constructor(userId, alertSystem) {
      argumentIsRequired(userId, "userId", String);
      argumentIsRequired(alertSystem, "alertSystem", String);
      this.#userId = userId;
      this.#alertSystem = alertSystem;
    }
    /**
     * The unique identifier of the authenticated user. This value must match
     * the {@link Schema.Alert#user_id} of any alert you attempt to create, edit, or delete.
     *
     * @public
     * @returns {String}
     */
    get userId() {
      return this.#userId;
    }
    /**
     * The authenticated user's domain. In the demo environment, use your company name. This value must
     * match the {@link Schema.Alert#alert_system} of any alert you attempt to create, edit, or delete.
     *
     * @public
     * @returns {String}
     */
    get alertSystem() {
      return this.#alertSystem;
    }
    /**
     * Returns the simple object representation, used for signing a token.
     *
     * @public
     * @returns {String}
     */
    forSigning() {
      const serialized = {};
      serialized.user_id = this.userId;
      serialized.userId = this.userId;
      serialized.alert_system = this.alertSystem;
      serialized.contextId = this.alertSystem;
      return serialized;
    }
    toString() {
      return "[JwtPayload]";
    }
  };

  // test/specs/security/JwtPayloadSpec.js
  describe("When constructing a JwtPayload", () => {
    "use strict";
    const userId = "me";
    const alertSystem = "mystery";
    let payload;
    beforeEach(() => {
      payload = new JwtPayload(userId, alertSystem);
    });
    it('the "userId" property should equal the value passed to the constructor', () => {
      expect(payload.userId).toEqual(userId);
    });
    it('the "alertSystem" property should equal the value passed to the constructor', () => {
      expect(payload.alertSystem).toEqual(alertSystem);
    });
    describe("and serialized the instance for signing purposes", () => {
      let serialized;
      beforeEach(() => {
        serialized = payload.forSigning();
      });
      it("the result should be an object", () => {
        expect(typeof serialized).toEqual("object");
      });
      it('the result should have a "user_id" property', () => {
        expect(serialized.hasOwnProperty("user_id")).toEqual(true);
      });
      it('the result should have a "alert_system" property', () => {
        expect(serialized.hasOwnProperty("alert_system")).toEqual(true);
      });
      it(`the result's "user_id" property should have the same value as the "userId" property`, () => {
        expect(serialized.user_id).toEqual(payload.userId);
      });
      it(`the result's "alert_system" property should have the same value as the "alertSystem" property`, () => {
        expect(serialized.alert_system).toEqual(payload.alertSystem);
      });
    });
  });

  // lib/data/validators/condition.js
  var condition_default = {
    forCreate: (condition, description) => {
      const d = getDescription(description);
      argumentIsRequired(condition.property, `${d}.property`, Object);
      argumentIsRequired(condition.property.property_id, `${d}.property.property_id`, Number);
      argumentIsRequired(condition.property.target, `${d}.property.target`, Object);
      argumentIsRequired(condition.property.target.identifier, `${d}.property.target.identifier`, String);
      argumentIsOptional(condition.property.target.display, `${d}.property.target.display`, String);
      argumentIsOptional(condition.property.target.kind, `${d}.property.target.kind`, String);
      argumentIsRequired(condition.operator, `${d}.operator`, Object);
      argumentIsRequired(condition.operator.operator_id, `${d}.operator.operator_id`, Number);
      if (Array.isArray(condition.operator.operand)) {
        argumentIsArray(condition.operator.operand, `${d}.operator.operand`, String);
      } else {
        argumentIsOptional(condition.operator.operand, `${d}.operator.operand`, String);
      }
      if (condition.operator.modifiers) {
        argumentIsArray(condition.operator.modifiers, `${d}.operator.modifiers`, validateModifier);
      }
    }
  };
  function getDescription(description) {
    if (string(description)) {
      return description;
    } else {
      return "condition";
    }
  }
  function validateModifier(modifier, d) {
    argumentIsRequired(modifier.modifier_id, `${d}.modifier_id`, Number);
    argumentIsRequired(modifier.value, `${d}.value`, String);
  }

  // lib/data/validators/publisher.js
  var publisher_default = {
    forCreate: (publisher, description) => {
      const d = getDescription2(description);
      argumentIsRequired(publisher.type, `${d}.type`, Object);
      argumentIsRequired(publisher.type.publisher_type_id, `${d}.type.publisher_type_id`, Number);
      argumentIsRequired(publisher.use_default_recipient, `${d}.use_default_recipient`, Boolean);
      if (publisher.use_default_recipient === void 0 || publisher.use_default_recipient === null) {
        publisher.use_default_recipient = false;
      }
      argumentIsRequired(publisher.use_default_recipient, `${d}.use_default_recipient`, Boolean);
      if (publisher.use_default_recipient) {
        publisher.recipient = null;
      } else {
        argumentIsRequired(publisher.recipient, `${d}.recipient`, String);
      }
      argumentIsOptional(publisher.format, `${d}.format`, String);
      argumentIsOptional(publisher.title, `${d}.title`, String);
    }
  };
  function getDescription2(description) {
    if (string(description)) {
      return description;
    } else {
      return "publisher";
    }
  }

  // lib/data/validators/alert.js
  var validator = {
    forCreate: (alert, description) => {
      const d = getDescription3(description);
      validator.forUser(alert, description);
      argumentIsOptional(alert.template_id, `${d}.template_id`, String);
      argumentIsOptional(alert.alert_type, `${d}.alert_type`, String);
      argumentIsOptional(alert.name, `${d}.name`, String);
      argumentIsOptional(alert.notes, `${d}.notes`, Object);
      argumentIsOptional(alert.user_notes, `${d}.user_notes`, String);
      argumentIsOptional(alert.alert_system_key, `${d}.alert_system_key`, String);
      argumentIsOptional(alert.alert_behavior, `${d}.alert_behavior`, String);
      argumentIsArray(alert.conditions, `${d}.conditions`, condition_default.forCreate);
      if (alert.hasOwnProperty("publishers")) {
        argumentIsArray(alert.publishers, `${d}.publishers`, publisher_default.forCreate);
      }
    },
    forEdit: (alert, description) => {
      const d = getDescription3(description);
      argumentIsRequired(alert.alert_id, `${d}.alert_id`, String);
      validator.forCreate(alert, description);
    },
    forQuery: (alert, description) => {
      const d = getDescription3(description);
      argumentIsRequired(alert, d, Object);
      argumentIsRequired(alert.alert_id, `${d}.alert_id`, String);
    },
    forUser: (alert, description) => {
      const d = getDescription3(description);
      argumentIsRequired(alert, d, Object);
      argumentIsRequired(alert.user_id, `${d}.user_id`, String);
      argumentIsRequired(alert.alert_system, `${d}.alert_system`, String);
    }
  };
  function getDescription3(description) {
    if (string(description)) {
      return description;
    } else {
      return "alert";
    }
  }
  var alert_default = validator;

  // test/specs/validators/alertSpec.js
  describe("When validating an alert object", () => {
    "use strict";
    describe("for queries", () => {
      let alert;
      beforeEach(() => {
        alert = {};
        alert.alert_id = "id";
      });
      it('an object having an "alert_id" property with a string value should be valid', () => {
        expect(() => alert_default.forQuery(alert)).not.toThrow();
      });
    });
  });
})();
