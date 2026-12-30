(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all3) => {
    for (var name in all3)
      __defProp(target, name, { get: all3[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/is.js
  var require_is = __commonJS({
    "node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/is.js"(exports, module) {
      module.exports = (() => {
        "use strict";
        return {
          /**
           * Returns true if the argument is a number. NaN will return false.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          number(candidate) {
            return typeof candidate === "number" && !isNaN(candidate);
          },
          /**
           * Returns true if the argument is NaN.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          nan(candidate) {
            return typeof candidate === "number" && isNaN(candidate);
          },
          /**
           * Returns true if the argument is a valid 32-bit integer.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          integer(candidate) {
            return typeof candidate === "number" && !isNaN(candidate) && (candidate | 0) === candidate;
          },
          /**
           * Returns true if the argument is a valid integer (which can exceed 32 bits); however,
           * the check can fail above the value of Number.MAX_SAFE_INTEGER.
           *
           * @static
           * @public
           * @param {*) candidate
           * @returns {boolean}
           */
          large(candidate) {
            return typeof candidate === "number" && !isNaN(candidate) && isFinite(candidate) && Math.floor(candidate) === candidate;
          },
          /**
           * Returns true if the argument is a number that is positive.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          positive(candidate) {
            return this.number(candidate) && candidate > 0;
          },
          /**
           * Returns true if the argument is a number that is negative.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          negative(candidate) {
            return this.number(candidate) && candidate < 0;
          },
          /**
           * Returns true if the argument is iterable.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          iterable(candidate) {
            return !this.null(candidate) && !this.undefined(candidate) && this.fn(candidate[Symbol.iterator]);
          },
          /**
           * Returns true if the argument is a string.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          string(candidate) {
            return typeof candidate === "string";
          },
          /**
           * Returns true if the argument is a JavaScript Date instance.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          date(candidate) {
            return candidate instanceof Date;
          },
          /**
           * Returns true if the argument is a function.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          fn(candidate) {
            return typeof candidate === "function";
          },
          /**
           * Returns true if the argument is an array.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          array(candidate) {
            return Array.isArray(candidate);
          },
          /**
           * Returns true if the argument is a Boolean value.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          boolean(candidate) {
            return typeof candidate === "boolean";
          },
          /**
           * Returns true if the argument is an object.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          object(candidate) {
            return typeof candidate === "object" && candidate !== null;
          },
          /**
           * Returns true if the argument is a null value.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          null(candidate) {
            return candidate === null;
          },
          /**
           * Returns true if the argument is an undefined value.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          undefined(candidate) {
            return candidate === void 0;
          },
          /**
           * Returns true if the argument is a zero-length string.
           *
           * @static
           * @public
           * @param {*} candidate
           * @returns {boolean}
           */
          zeroLengthString(candidate) {
            return this.string(candidate) && candidate.length === 0;
          },
          /**
           * Given two classes, determines if the "child" class extends
           * the "parent" class (without instantiation).
           *
           * @param {Function} parent
           * @param {Function} child
           * @returns {Boolean}
           */
          extension(parent, child) {
            return this.fn(parent) && this.fn(child) && child.prototype instanceof parent;
          }
        };
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/assert.js
  var require_assert = __commonJS({
    "node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/assert.js"(exports, module) {
      var is = require_is();
      module.exports = (() => {
        "use strict";
        function checkArgumentType2(variable, variableName, type, typeDescription, index) {
          if (type === String) {
            if (!is.string(variable)) {
              throwInvalidTypeError2(variableName, "string", index);
            }
          } else if (type === Number) {
            if (!is.number(variable)) {
              throwInvalidTypeError2(variableName, "number", index);
            }
          } else if (type === Function) {
            if (!is.fn(variable)) {
              throwInvalidTypeError2(variableName, "function", index);
            }
          } else if (type === Boolean) {
            if (!is.boolean(variable)) {
              throwInvalidTypeError2(variableName, "boolean", index);
            }
          } else if (type === Date) {
            if (!is.date(variable)) {
              throwInvalidTypeError2(variableName, "date", index);
            }
          } else if (type === Array) {
            if (!is.array(variable)) {
              throwInvalidTypeError2(variableName, "array", index);
            }
          } else if (!(variable instanceof (type || Object))) {
            throwInvalidTypeError2(variableName, typeDescription, index);
          }
        }
        function throwInvalidTypeError2(variableName, typeDescription, index) {
          let message;
          if (typeof index === "number") {
            message = `The argument [ ${variableName || "unspecified"} ], at index [ ${index.toString()} ] must be a [ ${typeDescription || "unknown"} ]`;
          } else {
            message = `The argument [ ${variableName || "unspecified"} ] must be a [ ${typeDescription || "Object"} ]`;
          }
          throw new Error(message);
        }
        function throwCustomValidationError2(variableName, predicateDescription) {
          throw new Error(`The argument [ ${variableName || "unspecified"} ] failed a validation check [ ${predicateDescription || "No description available"} ]`);
        }
        return {
          /**
           * Throws an error if an argument doesn't conform to the desired specification (as
           * determined by a type check).
           *
           * @static
           * @param {*} variable - The value to check.
           * @param {String=} variableName - The name of the value (used for formatting an error message).
           * @param {*=} type - The expected type of the argument.
           * @param {String=} typeDescription - The description of the expected type (used for formatting an error message).
           */
          argumentIsRequired(variable, variableName, type, typeDescription) {
            checkArgumentType2(variable, variableName, type, typeDescription);
          },
          /**
           * A relaxed version of the "argumentIsRequired" function that will not throw if
           * the value is undefined or null.
           *
           * @static
           * @param {*} variable - The value to check.
           * @param {String=} variableName - The name of the value (used for formatting an error message).
           * @param {*=} type - The expected type of the argument.
           * @param {String=} typeDescription - The description of the expected type (used for formatting an error message).
           */
          argumentIsOptional(variable, variableName, type, typeDescription, predicate, predicateDescription) {
            if (variable === null || variable === void 0) {
              return;
            }
            checkArgumentType2(variable, variableName, type, typeDescription);
            if (is.fn(predicate) && !predicate(variable)) {
              throwCustomValidationError2(variableName, predicateDescription);
            }
          },
          argumentIsArray(variable, variableName, itemConstraint, itemConstraintDescription) {
            this.argumentIsRequired(variable, variableName, Array);
            if (itemConstraint) {
              let itemValidator;
              if (typeof itemConstraint === "function" && itemConstraint !== Function) {
                itemValidator = (value, index) => itemConstraint.prototype !== void 0 && value instanceof itemConstraint || itemConstraint(value, `${variableName}[${index}]`);
              } else {
                itemValidator = (value, index) => checkArgumentType2(value, variableName, itemConstraint, itemConstraintDescription, index);
              }
              variable.forEach((v, i) => {
                itemValidator(v, i);
              });
            }
          },
          /**
           * Throws an error if an argument doesn't conform to the desired specification
           * (as determined by a predicate).
           *
           * @static
           * @param {*} variable - The value to check.
           * @param {String=} variableName - The name of the value (used for formatting an error message).
           * @param {Function=} predicate - A function used to validate the item (beyond type checking).
           * @param {String=} predicateDescription - A description of the assertion made by the predicate (e.g. "is an integer") that is used for formatting an error message.
           */
          argumentIsValid(variable, variableName, predicate, predicateDescription) {
            if (!predicate(variable)) {
              throwCustomValidationError2(variableName, predicateDescription);
            }
          },
          areEqual(a, b, descriptionA, descriptionB) {
            if (a !== b) {
              throw new Error(`The objects must be equal [${descriptionA || a.toString()}] and [${descriptionB || b.toString()}]`);
            }
          },
          areNotEqual(a, b, descriptionA, descriptionB) {
            if (a === b) {
              throw new Error(`The objects cannot be equal [${descriptionA || a.toString()}] and [${descriptionB || b.toString()}]`);
            }
          }
        };
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Enum.js
  var require_Enum = __commonJS({
    "node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Enum.js"(exports, module) {
      var assert = require_assert();
      var is = require_is();
      module.exports = (() => {
        "use strict";
        const types2 = /* @__PURE__ */ new Map();
        class Enum2 {
          constructor(code, description, mapping) {
            assert.argumentIsRequired(code, "code", String);
            assert.argumentIsRequired(description, "description", String);
            assert.argumentIsOptional(mapping, "mapping", Number);
            if (is.number(mapping)) {
              assert.argumentIsValid(mapping, "mapping", is.integer, "must be an integer");
            }
            this._code = code;
            this._description = description;
            if (is.number(mapping)) {
              this._mapping = mapping;
            } else {
              this._mapping = null;
            }
            const c = this.constructor;
            if (!types2.has(c)) {
              types2.set(c, []);
            }
            const valid = Enum2.fromCode(c, this._code) === null && (this._mapping === null || Enum2.fromMapping(c, this._mapping) === null);
            if (valid) {
              types2.get(c).push(this);
            }
          }
          /**
           * The unique code.
           *
           * @public
           * @returns {String}
           */
          get code() {
            return this._code;
          }
          /**
           * The description.
           *
           * @public
           * @returns {String}
           */
          get description() {
            return this._description;
          }
          /**
           * An alternate key value (used when external systems identify enumeration items
           * using numeric values). This value will not be present for all enumerations.
           *
           * @public
           * @returns {Number|null}
           */
          get mapping() {
            return this._mapping;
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
            return other === this || other instanceof Enum2 && other.constructor === this.constructor && other.code === this.code;
          }
          /**
           * Returns the JSON representation.
           *
           * @public
           * @returns {String}
           */
          toJSON() {
            return this.code;
          }
          /**
           * Looks up a enumeration item; given the enumeration type and the enumeration
           * item's value. If no matching item can be found, a null value is returned.
           *
           * @public
           * @static
           * @param {Function} type - The enumeration type.
           * @param {String} code - The enumeration item's code.
           * @returns {Enum|null}
           */
          static fromCode(type, code) {
            return Enum2.getItems(type).find((x) => x.code === code) || null;
          }
          /**
           * Looks up a enumeration item; given the enumeration type and the enumeration
           * item's value. If no matching item can be found, a null value is returned.
           *
           * @public
           * @static
           * @param {Function} type - The enumeration type.
           * @param {String} mapping - The enumeration item's mapping value.
           * @returns {Enum|null}
           */
          static fromMapping(type, mapping) {
            if (mapping === null) {
              return null;
            }
            return Enum2.getItems(type).find((x) => x.mapping === mapping) || null;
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
            return types2.get(type) || [];
          }
          toString() {
            return "[Enum]";
          }
        }
        return Enum2;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/node_modules/big.js/big.js
  var require_big = __commonJS({
    "node_modules/@barchart/marketdata-api-js/node_modules/big.js/big.js"(exports, module) {
      (function(GLOBAL) {
        "use strict";
        var Big, DP = 20, RM = 1, MAX_DP = 1e6, MAX_POWER = 1e6, NE = -7, PE = 21, STRICT = false, NAME = "[big.js] ", INVALID = NAME + "Invalid ", INVALID_DP = INVALID + "decimal places", INVALID_RM = INVALID + "rounding mode", DIV_BY_ZERO = NAME + "Division by zero", P = {}, UNDEFINED = void 0, NUMERIC = /^-?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
        function _Big_() {
          function Big2(n) {
            var x = this;
            if (!(x instanceof Big2)) return n === UNDEFINED ? _Big_() : new Big2(n);
            if (n instanceof Big2) {
              x.s = n.s;
              x.e = n.e;
              x.c = n.c.slice();
            } else {
              if (typeof n !== "string") {
                if (Big2.strict === true && typeof n !== "bigint") {
                  throw TypeError(INVALID + "value");
                }
                n = n === 0 && 1 / n < 0 ? "-0" : String(n);
              }
              parse(x, n);
            }
            x.constructor = Big2;
          }
          Big2.prototype = P;
          Big2.DP = DP;
          Big2.RM = RM;
          Big2.NE = NE;
          Big2.PE = PE;
          Big2.strict = STRICT;
          Big2.roundDown = 0;
          Big2.roundHalfUp = 1;
          Big2.roundHalfEven = 2;
          Big2.roundUp = 3;
          return Big2;
        }
        function parse(x, n) {
          var e, i, nl;
          if (!NUMERIC.test(n)) {
            throw Error(INVALID + "number");
          }
          x.s = n.charAt(0) == "-" ? (n = n.slice(1), -1) : 1;
          if ((e = n.indexOf(".")) > -1) n = n.replace(".", "");
          if ((i = n.search(/e/i)) > 0) {
            if (e < 0) e = i;
            e += +n.slice(i + 1);
            n = n.substring(0, i);
          } else if (e < 0) {
            e = n.length;
          }
          nl = n.length;
          for (i = 0; i < nl && n.charAt(i) == "0"; ) ++i;
          if (i == nl) {
            x.c = [x.e = 0];
          } else {
            for (; nl > 0 && n.charAt(--nl) == "0"; ) ;
            x.e = e - i - 1;
            x.c = [];
            for (e = 0; i <= nl; ) x.c[e++] = +n.charAt(i++);
          }
          return x;
        }
        function round(x, sd, rm, more) {
          var xc = x.c;
          if (rm === UNDEFINED) rm = x.constructor.RM;
          if (rm !== 0 && rm !== 1 && rm !== 2 && rm !== 3) {
            throw Error(INVALID_RM);
          }
          if (sd < 1) {
            more = rm === 3 && (more || !!xc[0]) || sd === 0 && (rm === 1 && xc[0] >= 5 || rm === 2 && (xc[0] > 5 || xc[0] === 5 && (more || xc[1] !== UNDEFINED)));
            xc.length = 1;
            if (more) {
              x.e = x.e - sd + 1;
              xc[0] = 1;
            } else {
              xc[0] = x.e = 0;
            }
          } else if (sd < xc.length) {
            more = rm === 1 && xc[sd] >= 5 || rm === 2 && (xc[sd] > 5 || xc[sd] === 5 && (more || xc[sd + 1] !== UNDEFINED || xc[sd - 1] & 1)) || rm === 3 && (more || !!xc[0]);
            xc.length = sd;
            if (more) {
              for (; ++xc[--sd] > 9; ) {
                xc[sd] = 0;
                if (sd === 0) {
                  ++x.e;
                  xc.unshift(1);
                  break;
                }
              }
            }
            for (sd = xc.length; !xc[--sd]; ) xc.pop();
          }
          return x;
        }
        function stringify(x, doExponential, isNonzero) {
          var e = x.e, s = x.c.join(""), n = s.length;
          if (doExponential) {
            s = s.charAt(0) + (n > 1 ? "." + s.slice(1) : "") + (e < 0 ? "e" : "e+") + e;
          } else if (e < 0) {
            for (; ++e; ) s = "0" + s;
            s = "0." + s;
          } else if (e > 0) {
            if (++e > n) {
              for (e -= n; e--; ) s += "0";
            } else if (e < n) {
              s = s.slice(0, e) + "." + s.slice(e);
            }
          } else if (n > 1) {
            s = s.charAt(0) + "." + s.slice(1);
          }
          return x.s < 0 && isNonzero ? "-" + s : s;
        }
        P.abs = function() {
          var x = new this.constructor(this);
          x.s = 1;
          return x;
        };
        P.cmp = function(y) {
          var isneg, x = this, xc = x.c, yc = (y = new x.constructor(y)).c, i = x.s, j = y.s, k = x.e, l = y.e;
          if (!xc[0] || !yc[0]) return !xc[0] ? !yc[0] ? 0 : -j : i;
          if (i != j) return i;
          isneg = i < 0;
          if (k != l) return k > l ^ isneg ? 1 : -1;
          j = (k = xc.length) < (l = yc.length) ? k : l;
          for (i = -1; ++i < j; ) {
            if (xc[i] != yc[i]) return xc[i] > yc[i] ^ isneg ? 1 : -1;
          }
          return k == l ? 0 : k > l ^ isneg ? 1 : -1;
        };
        P.div = function(y) {
          var x = this, Big2 = x.constructor, a = x.c, b = (y = new Big2(y)).c, k = x.s == y.s ? 1 : -1, dp = Big2.DP;
          if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
            throw Error(INVALID_DP);
          }
          if (!b[0]) {
            throw Error(DIV_BY_ZERO);
          }
          if (!a[0]) {
            y.s = k;
            y.c = [y.e = 0];
            return y;
          }
          var bl, bt, n, cmp, ri, bz = b.slice(), ai = bl = b.length, al = a.length, r = a.slice(0, bl), rl = r.length, q = y, qc = q.c = [], qi = 0, p = dp + (q.e = x.e - y.e) + 1;
          q.s = k;
          k = p < 0 ? 0 : p;
          bz.unshift(0);
          for (; rl++ < bl; ) r.push(0);
          do {
            for (n = 0; n < 10; n++) {
              if (bl != (rl = r.length)) {
                cmp = bl > rl ? 1 : -1;
              } else {
                for (ri = -1, cmp = 0; ++ri < bl; ) {
                  if (b[ri] != r[ri]) {
                    cmp = b[ri] > r[ri] ? 1 : -1;
                    break;
                  }
                }
              }
              if (cmp < 0) {
                for (bt = rl == bl ? b : bz; rl; ) {
                  if (r[--rl] < bt[rl]) {
                    ri = rl;
                    for (; ri && !r[--ri]; ) r[ri] = 9;
                    --r[ri];
                    r[rl] += 10;
                  }
                  r[rl] -= bt[rl];
                }
                for (; !r[0]; ) r.shift();
              } else {
                break;
              }
            }
            qc[qi++] = cmp ? n : ++n;
            if (r[0] && cmp) r[rl] = a[ai] || 0;
            else r = [a[ai]];
          } while ((ai++ < al || r[0] !== UNDEFINED) && k--);
          if (!qc[0] && qi != 1) {
            qc.shift();
            q.e--;
            p--;
          }
          if (qi > p) round(q, p, Big2.RM, r[0] !== UNDEFINED);
          return q;
        };
        P.eq = function(y) {
          return this.cmp(y) === 0;
        };
        P.gt = function(y) {
          return this.cmp(y) > 0;
        };
        P.gte = function(y) {
          return this.cmp(y) > -1;
        };
        P.lt = function(y) {
          return this.cmp(y) < 0;
        };
        P.lte = function(y) {
          return this.cmp(y) < 1;
        };
        P.minus = P.sub = function(y) {
          var i, j, t, xlty, x = this, Big2 = x.constructor, a = x.s, b = (y = new Big2(y)).s;
          if (a != b) {
            y.s = -b;
            return x.plus(y);
          }
          var xc = x.c.slice(), xe = x.e, yc = y.c, ye = y.e;
          if (!xc[0] || !yc[0]) {
            if (yc[0]) {
              y.s = -b;
            } else if (xc[0]) {
              y = new Big2(x);
            } else {
              y.s = 1;
            }
            return y;
          }
          if (a = xe - ye) {
            if (xlty = a < 0) {
              a = -a;
              t = xc;
            } else {
              ye = xe;
              t = yc;
            }
            t.reverse();
            for (b = a; b--; ) t.push(0);
            t.reverse();
          } else {
            j = ((xlty = xc.length < yc.length) ? xc : yc).length;
            for (a = b = 0; b < j; b++) {
              if (xc[b] != yc[b]) {
                xlty = xc[b] < yc[b];
                break;
              }
            }
          }
          if (xlty) {
            t = xc;
            xc = yc;
            yc = t;
            y.s = -y.s;
          }
          if ((b = (j = yc.length) - (i = xc.length)) > 0) for (; b--; ) xc[i++] = 0;
          for (b = i; j > a; ) {
            if (xc[--j] < yc[j]) {
              for (i = j; i && !xc[--i]; ) xc[i] = 9;
              --xc[i];
              xc[j] += 10;
            }
            xc[j] -= yc[j];
          }
          for (; xc[--b] === 0; ) xc.pop();
          for (; xc[0] === 0; ) {
            xc.shift();
            --ye;
          }
          if (!xc[0]) {
            y.s = 1;
            xc = [ye = 0];
          }
          y.c = xc;
          y.e = ye;
          return y;
        };
        P.mod = function(y) {
          var ygtx, x = this, Big2 = x.constructor, a = x.s, b = (y = new Big2(y)).s;
          if (!y.c[0]) {
            throw Error(DIV_BY_ZERO);
          }
          x.s = y.s = 1;
          ygtx = y.cmp(x) == 1;
          x.s = a;
          y.s = b;
          if (ygtx) return new Big2(x);
          a = Big2.DP;
          b = Big2.RM;
          Big2.DP = Big2.RM = 0;
          x = x.div(y);
          Big2.DP = a;
          Big2.RM = b;
          return this.minus(x.times(y));
        };
        P.neg = function() {
          var x = new this.constructor(this);
          x.s = -x.s;
          return x;
        };
        P.plus = P.add = function(y) {
          var e, k, t, x = this, Big2 = x.constructor;
          y = new Big2(y);
          if (x.s != y.s) {
            y.s = -y.s;
            return x.minus(y);
          }
          var xe = x.e, xc = x.c, ye = y.e, yc = y.c;
          if (!xc[0] || !yc[0]) {
            if (!yc[0]) {
              if (xc[0]) {
                y = new Big2(x);
              } else {
                y.s = x.s;
              }
            }
            return y;
          }
          xc = xc.slice();
          if (e = xe - ye) {
            if (e > 0) {
              ye = xe;
              t = yc;
            } else {
              e = -e;
              t = xc;
            }
            t.reverse();
            for (; e--; ) t.push(0);
            t.reverse();
          }
          if (xc.length - yc.length < 0) {
            t = yc;
            yc = xc;
            xc = t;
          }
          e = yc.length;
          for (k = 0; e; xc[e] %= 10) k = (xc[--e] = xc[e] + yc[e] + k) / 10 | 0;
          if (k) {
            xc.unshift(k);
            ++ye;
          }
          for (e = xc.length; xc[--e] === 0; ) xc.pop();
          y.c = xc;
          y.e = ye;
          return y;
        };
        P.pow = function(n) {
          var x = this, one = new x.constructor("1"), y = one, isneg = n < 0;
          if (n !== ~~n || n < -MAX_POWER || n > MAX_POWER) {
            throw Error(INVALID + "exponent");
          }
          if (isneg) n = -n;
          for (; ; ) {
            if (n & 1) y = y.times(x);
            n >>= 1;
            if (!n) break;
            x = x.times(x);
          }
          return isneg ? one.div(y) : y;
        };
        P.prec = function(sd, rm) {
          if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
            throw Error(INVALID + "precision");
          }
          return round(new this.constructor(this), sd, rm);
        };
        P.round = function(dp, rm) {
          if (dp === UNDEFINED) dp = 0;
          else if (dp !== ~~dp || dp < -MAX_DP || dp > MAX_DP) {
            throw Error(INVALID_DP);
          }
          return round(new this.constructor(this), dp + this.e + 1, rm);
        };
        P.sqrt = function() {
          var r, c, t, x = this, Big2 = x.constructor, s = x.s, e = x.e, half = new Big2("0.5");
          if (!x.c[0]) return new Big2(x);
          if (s < 0) {
            throw Error(NAME + "No square root");
          }
          s = Math.sqrt(+stringify(x, true, true));
          if (s === 0 || s === 1 / 0) {
            c = x.c.join("");
            if (!(c.length + e & 1)) c += "0";
            s = Math.sqrt(c);
            e = ((e + 1) / 2 | 0) - (e < 0 || e & 1);
            r = new Big2((s == 1 / 0 ? "5e" : (s = s.toExponential()).slice(0, s.indexOf("e") + 1)) + e);
          } else {
            r = new Big2(s + "");
          }
          e = r.e + (Big2.DP += 4);
          do {
            t = r;
            r = half.times(t.plus(x.div(t)));
          } while (t.c.slice(0, e).join("") !== r.c.slice(0, e).join(""));
          return round(r, (Big2.DP -= 4) + r.e + 1, Big2.RM);
        };
        P.times = P.mul = function(y) {
          var c, x = this, Big2 = x.constructor, xc = x.c, yc = (y = new Big2(y)).c, a = xc.length, b = yc.length, i = x.e, j = y.e;
          y.s = x.s == y.s ? 1 : -1;
          if (!xc[0] || !yc[0]) {
            y.c = [y.e = 0];
            return y;
          }
          y.e = i + j;
          if (a < b) {
            c = xc;
            xc = yc;
            yc = c;
            j = a;
            a = b;
            b = j;
          }
          for (c = new Array(j = a + b); j--; ) c[j] = 0;
          for (i = b; i--; ) {
            b = 0;
            for (j = a + i; j > i; ) {
              b = c[j] + yc[i] * xc[j - i - 1] + b;
              c[j--] = b % 10;
              b = b / 10 | 0;
            }
            c[j] = b;
          }
          if (b) ++y.e;
          else c.shift();
          for (i = c.length; !c[--i]; ) c.pop();
          y.c = c;
          return y;
        };
        P.toExponential = function(dp, rm) {
          var x = this, n = x.c[0];
          if (dp !== UNDEFINED) {
            if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
              throw Error(INVALID_DP);
            }
            x = round(new x.constructor(x), ++dp, rm);
            for (; x.c.length < dp; ) x.c.push(0);
          }
          return stringify(x, true, !!n);
        };
        P.toFixed = function(dp, rm) {
          var x = this, n = x.c[0];
          if (dp !== UNDEFINED) {
            if (dp !== ~~dp || dp < 0 || dp > MAX_DP) {
              throw Error(INVALID_DP);
            }
            x = round(new x.constructor(x), dp + x.e + 1, rm);
            for (dp = dp + x.e + 1; x.c.length < dp; ) x.c.push(0);
          }
          return stringify(x, false, !!n);
        };
        P.toJSON = P.toString = function() {
          var x = this, Big2 = x.constructor;
          return stringify(x, x.e <= Big2.NE || x.e >= Big2.PE, !!x.c[0]);
        };
        P.toNumber = function() {
          var n = +stringify(this, true, true);
          if (this.constructor.strict === true && !this.eq(n.toString())) {
            throw Error(NAME + "Imprecise conversion");
          }
          return n;
        };
        P.toPrecision = function(sd, rm) {
          var x = this, Big2 = x.constructor, n = x.c[0];
          if (sd !== UNDEFINED) {
            if (sd !== ~~sd || sd < 1 || sd > MAX_DP) {
              throw Error(INVALID + "precision");
            }
            x = round(new Big2(x), sd, rm);
            for (; x.c.length < sd; ) x.c.push(0);
          }
          return stringify(x, sd <= x.e || x.e <= Big2.NE || x.e >= Big2.PE, !!n);
        };
        P.valueOf = function() {
          var x = this, Big2 = x.constructor;
          if (Big2.strict === true) {
            throw Error(NAME + "valueOf disallowed");
          }
          return stringify(x, x.e <= Big2.NE || x.e >= Big2.PE, true);
        };
        Big = _Big_();
        Big["default"] = Big.Big = Big;
        if (typeof define === "function" && define.amd) {
          define(function() {
            return Big;
          });
        } else if (typeof module !== "undefined" && module.exports) {
          module.exports = Big;
        } else {
          GLOBAL.Big = Big;
        }
      })(exports);
    }
  });

  // node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Decimal.js
  var require_Decimal = __commonJS({
    "node_modules/@barchart/marketdata-api-js/node_modules/@barchart/common-js/lang/Decimal.js"(exports, module) {
      var assert = require_assert();
      var Enum2 = require_Enum();
      var is = require_is();
      var Big = require_big();
      module.exports = (() => {
        "use strict";
        class Decimal {
          constructor(value) {
            this._big = getBig(value);
          }
          /**
           * Returns a new {@link Decimal} instance that is the sum of the
           * current instance's value and the value supplied.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to add.
           * @returns {Decimal}
           */
          add(other) {
            return new Decimal(this._big.plus(getBig(other)));
          }
          /**
           * Returns a new {@link Decimal} instance with a value that results
           * from the subtraction of the value supplied from the current instance's
           * value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to subtract.
           * @returns {Decimal}
           */
          subtract(other) {
            return new Decimal(this._big.minus(getBig(other)));
          }
          /**
           * Returns a new {@link Decimal} instance that is the product of the
           * current instance's value and the value supplied.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to multiply the current instance by.
           * @returns {Decimal}
           */
          multiply(other) {
            return new Decimal(this._big.times(getBig(other)));
          }
          /**
           * Returns a new {@link Decimal} instance with a value that results
           * from the division of the current instance's value by the value
           * supplied.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to divide the current instance by.
           * @returns {Decimal}
           */
          divide(other) {
            return new Decimal(this._big.div(getBig(other)));
          }
          /**
           * Returns a new {@link Decimal} instance with a value that results
           * from raising the current instance to the power of the exponent
           * provided.
           *
           * @public
           * @param {Number} exponent
           * @returns {Decimal}
           */
          raise(exponent) {
            assert.argumentIsRequired(exponent, "exponent", Number);
            return new Decimal(this._big.pow(exponent));
          }
          /**
           * Returns a new {@link Decimal} with a value resulting from a rounding
           * operation on the current value.
           *
           * @public
           * @param {Number} places - The number of decimal places to retain.
           * @param {RoundingMode=} mode - The strategy to use for rounding.
           * @returns {Decimal}
           */
          round(places, mode) {
            assert.argumentIsRequired(places, "places", Number);
            assert.argumentIsOptional(mode, "mode", RoundingMode, "RoundingMode");
            const modeToUse = mode || RoundingMode.NORMAL;
            return new Decimal(this._big.round(places, modeToUse.value));
          }
          /**
           * Returns a new {@link Decimal} instance with of the remainder when
           * dividing the current instance by the value supplied.
           *
           * @public
           * @param {Decimal|Number|String} other
           * @returns {Decimal}
           */
          mod(other) {
            return new Decimal(this._big.mod(getBig(other)));
          }
          /**
           * Returns a new {@link Decimal} instance having the absolute value of
           * the current instance's value.
           *
           * @public
           * @returns {Decimal}
           */
          absolute() {
            return new Decimal(this._big.abs());
          }
          /**
           * Returns a new {@link Decimal} instance the opposite sign as the
           * current instance's value.
           *
           * @public
           * @returns {Decimal}
           */
          opposite() {
            return this.multiply(-1);
          }
          /**
           * Returns a Boolean value, indicating if the current instance's value is
           * equal to zero (or approximately equal to zero).
           *
           * @public
           * @param {Boolean=} approximate
           * @param {Number=} places
           * @returns {Boolean}
           */
          getIsZero(approximate, places) {
            assert.argumentIsOptional(approximate, "approximate", Boolean);
            assert.argumentIsOptional(places, "places", Number);
            return this._big.eq(zero) || is.boolean(approximate) && approximate && this.round(places || Big.DP, RoundingMode.NORMAL).getIsZero();
          }
          /**
           * Returns true if the current instance is positive; otherwise false.
           *
           * @public
           * @returns {Boolean}
           */
          getIsPositive() {
            return this._big.gt(zero);
          }
          /**
           * Returns true if the current instance is negative; otherwise false.
           *
           * @public
           * @returns {Boolean}
           */
          getIsNegative() {
            return this._big.lt(zero);
          }
          /**
           * Returns true if the current instance is greater than the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsGreaterThan(other) {
            return this._big.gt(getBig(other));
          }
          /**
           * Returns true if the current instance is greater than or equal to the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsGreaterThanOrEqual(other) {
            return this._big.gte(getBig(other));
          }
          /**
           * Returns true if the current instance is less than the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsLessThan(other) {
            return this._big.lt(getBig(other));
          }
          /**
           * Returns true if the current instance is less than or equal to the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsLessThanOrEqual(other) {
            return this._big.lte(getBig(other));
          }
          /**
           * Returns true if the current instance between two other values. The
           * test is inclusive, by default.
           *
           * @public
           * @param {Decimal|Number|String} minimum - The minimum value.
           * @param {Decimal|Number|String} minimum - The maximum value.
           * @param {Boolean=} exclusive - If true, the value cannot equal the minimum or maximum value and still be considered "between" the other values.
           * @returns {Boolean}
           */
          getIsBetween(minimum, maximum, exclusive) {
            assert.argumentIsOptional(exclusive, "exclusive", Boolean);
            if (is.boolean(exclusive) && exclusive) {
              return this.getIsGreaterThan(minimum) && this.getIsLessThan(maximum);
            } else {
              return this.getIsGreaterThanOrEqual(minimum) && this.getIsLessThanOrEqual(maximum);
            }
          }
          /**
           * Returns true if the current instance is equal to the value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @returns {Boolean}
           */
          getIsEqual(other) {
            return this._big.eq(getBig(other));
          }
          /**
           * Returns true is close to another value.
           *
           * @public
           * @param {Decimal|Number|String} other - The value to compare.
           * @param {Number} places - The significant digits.
           * @returns {Boolean}
           */
          getIsApproximate(other, places) {
            if (places === 0) {
              return this.getIsEqual(other);
            }
            const difference = this.subtract(other).absolute();
            const tolerance = Decimal.ONE.divide(new Decimal(10).raise(places));
            return difference.getIsLessThan(tolerance);
          }
          /**
           * Returns true if the current instance is an integer (i.e. has no decimal
           * component).
           *
           * @public
           * @return {Boolean}
           */
          getIsInteger() {
            return this.getIsEqual(this.round(0));
          }
          /**
           * Returns the number of decimal places used.
           *
           * @public
           * @returns {Number}
           */
          getDecimalPlaces() {
            const matches = this.toFixed().match(/-?\d*\.(\d*)/);
            let returnVal;
            if (matches === null) {
              returnVal = 0;
            } else {
              returnVal = matches[1].length;
            }
            return returnVal;
          }
          /**
           * Emits a floating point value that approximates the value of the current
           * instance.
           *
           * @public
           * @param {Number=} places
           * @returns {Number}
           */
          toFloat(places) {
            assert.argumentIsOptional(places, "places", Number);
            return parseFloat(this._big.toFixed(places || 16));
          }
          /**
           * Returns a string-based representation of the instance's value.
           *
           * @public
           * @returns {String}
           */
          toFixed() {
            return this._big.toFixed();
          }
          /**
           * Returns a {@link Number} that is approximately equal to the value of
           * this {@link Decimal} instance.
           *
           * @public
           * @returns {Number}
           */
          toNumber() {
            return this._big.toNumber();
          }
          /**
           * Returns the JSON representation.
           *
           * @public
           * @returns {String}
           */
          toJSON() {
            return this.toFixed();
          }
          /**
           * Clones a {@link Decimal} instance.
           *
           * @public
           * @static
           * @param {Decimal} value
           * @returns {Decimal}
           */
          static clone(value) {
            assert.argumentIsRequired(value, "value", Decimal, "Decimal");
            return new Decimal(value._big);
          }
          /**
           * An alias for the constructor. Creates a new instance. Suitable for
           * use with the value emitted by {@link Decimal#toJSON}.
           *
           * @public
           * @static
           * @param {Decimal|Number|String} value
           * @returns {Decimal}
           */
          static parse(value) {
            return new Decimal(value);
          }
          /**
           * Returns an instance with the value of zero.
           *
           * @public
           * @static
           * @returns {Decimal}
           */
          static get ZERO() {
            return decimalZero;
          }
          /**
           * Returns an instance with the value of one.
           *
           * @public
           * @static
           * @returns {Decimal}
           */
          static get ONE() {
            return decimalOne;
          }
          /**
           * Returns an instance with the value of one.
           *
           * @public
           * @static
           * @returns {Decimal}
           */
          static get NEGATIVE_ONE() {
            return decimalNegativeOne;
          }
          /**
           * Return the {@link RoundingMode} enumeration.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get ROUNDING_MODE() {
            return RoundingMode;
          }
          /**
           * Runs {@link Decimal#getIsZero} and returns the result.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsZero(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal, "Decimal");
            return instance.getIsZero();
          }
          /**
           * Runs {@link Decimal#getIsZero} and returns the inverse.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNotZero(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal, "Decimal");
            return !instance.getIsZero();
          }
          /**
           * Runs {@link Decimal#getIsPositive} and returns the result.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsPositive(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal, "Decimal");
            return instance.getIsPositive();
          }
          /**
           * Checks an instance to see if its negative or zero.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNotPositive(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal, "Decimal");
            return instance.getIsNegative() || instance.getIsZero();
          }
          /**
           * Runs {@link Decimal#getIsNegative} and returns the result.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNegative(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal, "Decimal");
            return instance.getIsNegative();
          }
          /**
           * Checks an instance to see if its positive or zero.
           *
           * @public
           * @static
           * @param {Decimal} instance
           * @returns {Boolean}
           */
          static getIsNotNegative(instance) {
            assert.argumentIsRequired(instance, "instance", Decimal, "Decimal");
            return instance.getIsPositive() || instance.getIsZero();
          }
          /**
           * A comparator function for {@link Decimal} instances.
           *
           * @public
           * @static
           * @param {Decimal} a
           * @param {Decimal} b
           * @returns {Number}
           */
          static compareDecimals(a, b) {
            assert.argumentIsRequired(a, "a", Decimal, "Decimal");
            assert.argumentIsRequired(b, "b", Decimal, "Decimal");
            if (a._big.gt(b._big)) {
              return 1;
            } else if (a._big.lt(b._big)) {
              return -1;
            } else {
              return 0;
            }
          }
          toString() {
            return "[Decimal]";
          }
        }
        const zero = new Big(0);
        const positiveOne = new Big(1);
        const negativeOne = new Big(-1);
        const decimalZero = new Decimal(zero);
        const decimalOne = new Decimal(positiveOne);
        const decimalNegativeOne = new Decimal(negativeOne);
        function getBig(value) {
          if (value instanceof Big) {
            return value;
          } else if (value instanceof Decimal) {
            return value._big;
          } else {
            return new Big(value);
          }
        }
        class RoundingMode extends Enum2 {
          constructor(value, description) {
            super(value.toString(), description);
            this._value = value;
          }
          /**
           * The code used by the Big.js library.
           *
           * @ignore
           * @returns {Number}
           */
          get value() {
            return this._value;
          }
          /**
           * Rounds away from zero.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get UP() {
            return up;
          }
          /**
           * Rounds towards zero.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get DOWN() {
            return down;
          }
          /**
           * Rounds towards nearest neighbor. If equidistant, rounds away from zero.
           *
           * @public
           * @static
           * @returns {RoundingMode}
           */
          static get NORMAL() {
            return normal;
          }
          toString() {
            return "[RoundingMode]";
          }
        }
        const up = new RoundingMode(3, "up");
        const down = new RoundingMode(0, "down");
        const normal = new RoundingMode(1, "normal");
        return Decimal;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/lib/utilities/data/UnitCode.js
  var require_UnitCode = __commonJS({
    "node_modules/@barchart/marketdata-api-js/lib/utilities/data/UnitCode.js"(exports, module) {
      var assert = require_assert();
      var Decimal = require_Decimal();
      var is = require_is();
      var Enum2 = require_Enum();
      module.exports = (() => {
        "use strict";
        class UnitCode extends Enum2 {
          constructor(code, baseCode, decimalDigits, supportsFractions, fractionFactor, fractionDigits, fractionFactorSpecial, fractionDigitsSpecial) {
            super(code, code);
            this._baseCode = baseCode;
            this._decimalDigits = decimalDigits;
            this._supportsFractions = supportsFractions;
            if (supportsFractions) {
              this._fractionFactor = fractionFactor;
              this._fractionDigits = fractionDigits;
              this._fractionFactorSpecial = fractionFactorSpecial || fractionFactor;
              this._fractionDigitsSpecial = fractionDigitsSpecial || fractionDigits;
            } else {
              this._fractionFactor = void 0;
              this._fractionDigits = void 0;
              this._fractionFactorSpecial = void 0;
              this._fractionDigitsSpecial = void 0;
            }
          }
          /**
           * The numeric counterpart of a "unit" code.
           *
           * @public
           * @returns {Number}
           */
          get baseCode() {
            return this._baseCode;
          }
          /**
           * The single character "unit" code.
           *
           * @public
           * @returns {String}
           */
          get unitCode() {
            return this._code;
          }
          /**
           * When formatting in decimal mode, the number of digits to show after the
           * decimal point.
           *
           * @public
           * @returns {Number}
           */
          get decimalDigits() {
            return this._decimalDigits;
          }
          /**
           * Indicates if formatting can use the alternative to decimal notation -- that
           * is, fractional notation.
           *
           * @public
           * @returns {Boolean}
           */
          get supportsFractions() {
            return this._supportsFractions;
          }
          /**
           * The count of discrete prices which a unit can be divided into (e.g. a US dollar can be divided
           * into 100 cents). By default, this is also the implied denominator in fractional notation (e.g. 3.6875
           * equals 3 and 22/32 — which is represented in fractional notation as "3-22", where the denominator of 32
           * is implied).
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionFactor() {
            return this._fractionFactor;
          }
          /**
           * The number of digits of the fraction's numerator to display (e.g. using two digits, the fraction 22/32 is
           * shown as "0-22"; using three digits, the fraction 22.375/32 is shown as "0-223").
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionDigits() {
            return this._fractionDigits;
          }
          /**
           * Special fraction factors refer to the CME tick notation scheme (read more [here](https://www.cmegroup.com/confluence/display/EPICSANDBOX/Fractional+Pricing+-+Tick+and+Decimal+Conversions)).
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionFactorSpecial() {
            return this._fractionFactorSpecial;
          }
          /**
           * Same as {@link UnitCode#fractionDigits} for "special" fractions.
           *
           * @public
           * @returns {Number|undefined}
           */
          get fractionDigitsSpecial() {
            return this._fractionDigitsSpecial;
          }
          /**
           * The number of digits of the fraction's numerator to display, when formatting
           * in CME tick notation. For example, the notation "0-163" (in 1/8ths of 1/32nds) equates
           * to the fraction of 16.375/32. This notation is limited to three digits (163)
           * and omits the trailing two digits (75).
           *
           * @public
           * @param {Boolean=} special
           * @returns {Number|undefined}
           */
          getFractionFactor(special) {
            return special === true ? this._fractionFactorSpecial : this._fractionFactor;
          }
          /**
           * Returns the {@link UnitCode#fractionDigits} or {@link UnitCode#fractionDigitsSpecial} value.
           *
           * @public
           * @param {Boolean=} special
           * @returns {Number|undefined}
           */
          getFractionDigits(special) {
            return special === true ? this._fractionDigitsSpecial : this._fractionDigits;
          }
          /**
           * Determines the minimum price fluctuation. In other words, multiples
           * of this value determine the set of valid quote and trade prices
           * for an instrument.
           *
           * @public
           * @param {Number} tickIncrement - Taken from a {@link Profile} instance.
           * @returns {Number}
           */
          getMinimumTick(tickIncrement) {
            assert.argumentIsValid(tickIncrement, "tickIncrement", is.integer, "must be an integer");
            const one = new Decimal(1);
            const ten = new Decimal(10);
            let discretePrice;
            if (this.supportsFractions) {
              discretePrice = one.divide(this._fractionFactor);
            } else {
              discretePrice = one.divide(ten.raise(this._decimalDigits));
            }
            const minimumTick = discretePrice.multiply(tickIncrement);
            return minimumTick.toFloat();
          }
          /**
           * Returns the change in value of a position when the instrument's price moves
           * up by the minimum tick.
           *
           * @public
           * @param {Number} tickIncrement - Taken from a {@link Profile} instance.
           * @param {Number} pointValue - Taken from a {@link Profile} instance.
           * @returns {Number}
           */
          getMinimumTickValue(tickIncrement, pointValue) {
            assert.argumentIsValid(tickIncrement, "tickIncrement", is.integer, "must be an integer");
            assert.argumentIsValid(pointValue, "pointValue", is.number, "must be a number");
            const minimumTick = new Decimal(this.getMinimumTick(tickIncrement));
            const minimumTickValue = minimumTick.multiply(pointValue);
            return minimumTickValue.toFloat();
          }
          /**
           * Rounds a value to the nearest valid tick.
           *
           * @param {Number|Decimal} value - The price to round.
           * @param {Number|Decimal} minimumTick - The minimum tick size (see {@link UnitCode#getMinimumTick})
           * @param {Boolean=} roundToZero - When true, the rounding will always go towards zero.
           * @returns {Number}
           */
          roundToNearestTick(value, minimumTick, roundToZero) {
            assert.argumentIsValid(value, "value", (x) => is.number(x) || x instanceof Decimal, "must be a number primitive or a Decimal instance");
            assert.argumentIsValid(minimumTick, "minimumTick", (x) => is.number(x) || x instanceof Decimal, "must be a number primitive or a Decimal instance");
            assert.argumentIsOptional(roundToZero, "roundToZero", Boolean);
            let valueToUse;
            if (value instanceof Decimal) {
              valueToUse = value;
            } else {
              valueToUse = new Decimal(value);
            }
            let ticks = valueToUse.divide(minimumTick);
            let remainder = valueToUse.mod(minimumTick);
            if (!remainder.getIsZero()) {
              ticks = ticks.round(0, is.boolean(roundToZero) && roundToZero ? Decimal.ROUNDING_MODE.DOWN : Decimal.ROUNDING_MODE.NORMAL);
            }
            return ticks.multiply(minimumTick).toFloat();
          }
          toString() {
            return `[UnitCode (code=${this.code})]`;
          }
          /**
           * Converts a unit code character into a {@link UnitCode} enumeration item.
           *
           * @public
           * @static
           * @param {String} code
           * @returns {UnitCode|null}
           */
          static parse(code) {
            return Enum2.fromCode(UnitCode, code);
          }
          /**
           * Converts a numeric "base" code into a {@link UnitCode} item.
           *
           * @public
           * @static
           * @param {Number} code
           * @returns {UnitCode|null}
           */
          static fromBaseCode(code) {
            return Enum2.getItems(UnitCode).find((x) => x.baseCode === code) || null;
          }
        }
        const TWO = new UnitCode("2", -1, 3, true, 8, 1);
        const THREE = new UnitCode("3", -2, 4, true, 16, 2);
        const FOUR = new UnitCode("4", -3, 5, true, 32, 2);
        const FIVE = new UnitCode("5", -4, 6, true, 64, 2, 320, 3);
        const SIX = new UnitCode("6", -5, 7, true, 128, 3, 320, 3);
        const SEVEN = new UnitCode("7", -6, 8, true, 256, 3, 320, 3);
        const EIGHT = new UnitCode("8", 0, 0, false);
        const NINE = new UnitCode("9", 1, 1, false);
        const A = new UnitCode("A", 2, 2, false);
        const B = new UnitCode("B", 3, 3, false);
        const C = new UnitCode("C", 4, 4, false);
        const D = new UnitCode("D", 5, 5, false);
        const E = new UnitCode("E", 6, 6, false);
        const F = new UnitCode("F", 7, 7, false);
        return UnitCode;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/lib/utilities/convert/baseCodeToUnitCode.js
  var require_baseCodeToUnitCode = __commonJS({
    "node_modules/@barchart/marketdata-api-js/lib/utilities/convert/baseCodeToUnitCode.js"(exports, module) {
      var is = require_is();
      var UnitCode = require_UnitCode();
      module.exports = (() => {
        "use strict";
        function convertBaseCodeToUnitCode2(baseCode) {
          if (!is.number(baseCode)) {
            return "0";
          }
          const unitCodeItem = UnitCode.fromBaseCode(baseCode);
          return unitCodeItem === null ? "0" : unitCodeItem.unitCode;
        }
        return convertBaseCodeToUnitCode2;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/lib/utilities/format/decimal.js
  var require_decimal = __commonJS({
    "node_modules/@barchart/marketdata-api-js/lib/utilities/format/decimal.js"(exports, module) {
      var is = require_is();
      module.exports = (() => {
        "use strict";
        function formatDecimal(value, digits, thousandsSeparator, useParenthesis) {
          if (!is.number(value)) {
            return "";
          }
          if (!is.string(thousandsSeparator) || thousandsSeparator.length > 1) {
            thousandsSeparator = "";
          }
          const applyParenthesis = value < 0 && useParenthesis === true;
          if (applyParenthesis) {
            value = 0 - value;
          }
          let formatted = value.toFixed(digits);
          if (thousandsSeparator && (value < -999 || value > 999)) {
            const length = formatted.length;
            const negative = value < 0;
            let found = digits === 0;
            let counter = 0;
            const buffer = [];
            for (let i = length - 1; !(i < 0); i--) {
              if (counter === 3 && !(negative && i === 0)) {
                buffer.unshift(thousandsSeparator);
                counter = 0;
              }
              const character = formatted.charAt(i);
              buffer.unshift(character);
              if (found) {
                counter = counter + 1;
              } else if (character === ".") {
                found = true;
              }
            }
            if (applyParenthesis) {
              buffer.unshift("(");
              buffer.push(")");
            }
            formatted = buffer.join("");
          } else if (applyParenthesis) {
            formatted = "(" + formatted + ")";
          }
          return formatted;
        }
        return formatDecimal;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/lib/utilities/format/fraction.js
  var require_fraction = __commonJS({
    "node_modules/@barchart/marketdata-api-js/lib/utilities/format/fraction.js"(exports, module) {
      var is = require_is();
      module.exports = (() => {
        "use strict";
        function getIntegerPart(value, fractionSeparator) {
          const floor = Math.floor(value);
          if (floor === 0 && fractionSeparator === "") {
            return "";
          } else {
            return floor;
          }
        }
        function getDecimalPart(absoluteValue) {
          return absoluteValue - Math.floor(absoluteValue);
        }
        function frontPad(value, digits) {
          return ["000", Math.floor(value)].join("").substr(-1 * digits);
        }
        function formatFraction(value, fractionFactor, fractionDigits, fractionSeparator, useParenthesis) {
          if (!is.number(value)) {
            return "";
          }
          if (!is.number(fractionFactor)) {
            return "";
          }
          if (!is.number(fractionDigits)) {
            return "";
          }
          if (!is.string(fractionSeparator) || fractionSeparator.length > 1) {
            fractionSeparator = ".";
          }
          const absoluteValue = Math.abs(value);
          const integerPart = getIntegerPart(absoluteValue, fractionSeparator);
          const decimalPart = getDecimalPart(absoluteValue);
          const denominator = fractionFactor;
          const numerator = decimalPart * denominator;
          const roundedNumerator = Math.floor(parseFloat(numerator.toFixed(1)));
          const formattedNumerator = frontPad(roundedNumerator, fractionDigits);
          let prefix;
          let suffix;
          if (value < 0) {
            useParenthesis = is.boolean(useParenthesis) && useParenthesis;
            if (useParenthesis) {
              prefix = "(";
              suffix = ")";
            } else {
              prefix = "-";
              suffix = "";
            }
          } else {
            prefix = "";
            suffix = "";
          }
          return [prefix, integerPart, fractionSeparator, formattedNumerator, suffix].join("");
        }
        return formatFraction;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/lib/utilities/format/price.js
  var require_price = __commonJS({
    "node_modules/@barchart/marketdata-api-js/lib/utilities/format/price.js"(exports, module) {
      var is = require_is();
      var formatDecimal = require_decimal();
      var formatFraction = require_fraction();
      var UnitCode = require_UnitCode();
      module.exports = (() => {
        "use strict";
        function formatPrice2(value, unitCode, fractionSeparator, specialFractions, thousandsSeparator, useParenthesis) {
          if (!is.number(value)) {
            return "";
          }
          const unitCodeItem = UnitCode.parse(unitCode);
          if (unitCodeItem === null) {
            return "";
          }
          if (!is.string(fractionSeparator) || fractionSeparator.length > 1) {
            fractionSeparator = ".";
          }
          specialFractions = is.boolean(specialFractions) && specialFractions;
          useParenthesis = is.boolean(useParenthesis) && useParenthesis;
          if (!unitCodeItem.supportsFractions || fractionSeparator === ".") {
            return formatDecimal(value, unitCodeItem.decimalDigits, thousandsSeparator, useParenthesis);
          } else {
            const fractionFactor = unitCodeItem.getFractionFactor(specialFractions);
            const fractionDigits = unitCodeItem.getFractionDigits(specialFractions);
            return formatFraction(value, fractionFactor, fractionDigits, fractionSeparator, useParenthesis);
          }
        }
        return formatPrice2;
      })();
    }
  });

  // node_modules/@barchart/marketdata-api-js/lib/utilities/parse/ddf/value.js
  var require_value = __commonJS({
    "node_modules/@barchart/marketdata-api-js/lib/utilities/parse/ddf/value.js"(exports, module) {
      module.exports = (() => {
        "use strict";
        const replaceExpressions = {};
        function getReplaceExpression(thousandsSeparator) {
          if (!replaceExpressions.hasOwnProperty(thousandsSeparator)) {
            replaceExpressions[thousandsSeparator] = new RegExp(thousandsSeparator, "g");
          }
          return replaceExpressions[thousandsSeparator];
        }
        function parseValue(str, unitCode, thousandsSeparator) {
          if (str.length < 1) {
            return void 0;
          } else if (str === "-") {
            return null;
          }
          if (thousandsSeparator) {
            str = str.replace(getReplaceExpression(thousandsSeparator), "");
          }
          if (!(str.indexOf(".") < 0)) {
            return parseFloat(str);
          }
          const sign = str.substr(0, 1) === "-" ? -1 : 1;
          if (sign === -1) {
            str = str.substr(1);
          }
          switch (unitCode) {
            case "2":
              return sign * ((str.length > 1 ? parseInt(str.substr(0, str.length - 1)) : 0) + parseInt(str.substr(-1)) / 8);
            case "3":
              return sign * ((str.length > 2 ? parseInt(str.substr(0, str.length - 2)) : 0) + parseInt(str.substr(-2)) / 16);
            case "4":
              return sign * ((str.length > 2 ? parseInt(str.substr(0, str.length - 2)) : 0) + parseInt(str.substr(-2)) / 32);
            case "5":
              return sign * ((str.length > 2 ? parseInt(str.substr(0, str.length - 2)) : 0) + parseInt(str.substr(-2)) / 64);
            case "6":
              return sign * ((str.length > 3 ? parseInt(str.substr(0, str.length - 3)) : 0) + parseInt(str.substr(-3)) / 128);
            case "7":
              return sign * ((str.length > 3 ? parseInt(str.substr(0, str.length - 3)) : 0) + parseInt(str.substr(-3)) / 256);
            case "8":
              return sign * parseInt(str);
            case "9":
              return sign * (parseInt(str) / 10);
            case "A":
              return sign * (parseInt(str) / 100);
            case "B":
              return sign * (parseInt(str) / 1e3);
            case "C":
              return sign * (parseInt(str) / 1e4);
            case "D":
              return sign * (parseInt(str) / 1e5);
            case "E":
              return sign * (parseInt(str) / 1e6);
            case "F":
              return sign * (parseInt(str) / 1e7);
            default:
              return sign * parseInt(str);
          }
        }
        return parseValue;
      })();
    }
  });

  // node_modules/parseuri/index.js
  var require_parseuri = __commonJS({
    "node_modules/parseuri/index.js"(exports, module) {
      var re = /^(?:(?![^:@]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@]*)(?::([^:@]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/;
      var parts = [
        "source",
        "protocol",
        "authority",
        "userInfo",
        "user",
        "password",
        "host",
        "port",
        "relative",
        "path",
        "directory",
        "file",
        "query",
        "anchor"
      ];
      module.exports = function parseuri(str) {
        var src = str, b = str.indexOf("["), e = str.indexOf("]");
        if (b != -1 && e != -1) {
          str = str.substring(0, b) + str.substring(b, e).replace(/:/g, ";") + str.substring(e, str.length);
        }
        var m = re.exec(str || ""), uri = {}, i = 14;
        while (i--) {
          uri[parts[i]] = m[i] || "";
        }
        if (b != -1 && e != -1) {
          uri.source = src;
          uri.host = uri.host.substring(1, uri.host.length - 1).replace(/;/g, ":");
          uri.authority = uri.authority.replace("[", "").replace("]", "").replace(/;/g, ":");
          uri.ipv6uri = true;
        }
        uri.pathNames = pathNames(uri, uri["path"]);
        uri.queryKey = queryKey(uri, uri["query"]);
        return uri;
      };
      function pathNames(obj, path) {
        var regx = /\/{2,9}/g, names = path.replace(regx, "/").split("/");
        if (path.substr(0, 1) == "/" || path.length === 0) {
          names.splice(0, 1);
        }
        if (path.substr(path.length - 1, 1) == "/") {
          names.splice(names.length - 1, 1);
        }
        return names;
      }
      function queryKey(uri, query) {
        var data = {};
        query.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function($0, $1, $2) {
          if ($1) {
            data[$1] = $2;
          }
        });
        return data;
      }
    }
  });

  // node_modules/socket.io-client/node_modules/ms/index.js
  var require_ms = __commonJS({
    "node_modules/socket.io-client/node_modules/ms/index.js"(exports, module) {
      var s = 1e3;
      var m = s * 60;
      var h = m * 60;
      var d = h * 24;
      var y = d * 365.25;
      module.exports = function(val, options) {
        options = options || {};
        var type = typeof val;
        if (type === "string" && val.length > 0) {
          return parse(val);
        } else if (type === "number" && isNaN(val) === false) {
          return options.long ? fmtLong(val) : fmtShort(val);
        }
        throw new Error(
          "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
        );
      };
      function parse(str) {
        str = String(str);
        if (str.length > 100) {
          return;
        }
        var match = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
          str
        );
        if (!match) {
          return;
        }
        var n = parseFloat(match[1]);
        var type = (match[2] || "ms").toLowerCase();
        switch (type) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return n * y;
          case "days":
          case "day":
          case "d":
            return n * d;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return n * h;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return n * m;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return n * s;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return n;
          default:
            return void 0;
        }
      }
      function fmtShort(ms) {
        if (ms >= d) {
          return Math.round(ms / d) + "d";
        }
        if (ms >= h) {
          return Math.round(ms / h) + "h";
        }
        if (ms >= m) {
          return Math.round(ms / m) + "m";
        }
        if (ms >= s) {
          return Math.round(ms / s) + "s";
        }
        return ms + "ms";
      }
      function fmtLong(ms) {
        return plural(ms, d, "day") || plural(ms, h, "hour") || plural(ms, m, "minute") || plural(ms, s, "second") || ms + " ms";
      }
      function plural(ms, n, name) {
        if (ms < n) {
          return;
        }
        if (ms < n * 1.5) {
          return Math.floor(ms / n) + " " + name;
        }
        return Math.ceil(ms / n) + " " + name + "s";
      }
    }
  });

  // node_modules/socket.io-client/node_modules/debug/src/debug.js
  var require_debug = __commonJS({
    "node_modules/socket.io-client/node_modules/debug/src/debug.js"(exports, module) {
      exports = module.exports = createDebug.debug = createDebug["default"] = createDebug;
      exports.coerce = coerce;
      exports.disable = disable;
      exports.enable = enable;
      exports.enabled = enabled;
      exports.humanize = require_ms();
      exports.instances = [];
      exports.names = [];
      exports.skips = [];
      exports.formatters = {};
      function selectColor(namespace) {
        var hash = 0, i;
        for (i in namespace) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return exports.colors[Math.abs(hash) % exports.colors.length];
      }
      function createDebug(namespace) {
        var prevTime;
        function debug() {
          if (!debug.enabled) return;
          var self2 = debug;
          var curr = +/* @__PURE__ */ new Date();
          var ms = curr - (prevTime || curr);
          self2.diff = ms;
          self2.prev = prevTime;
          self2.curr = curr;
          prevTime = curr;
          var args = new Array(arguments.length);
          for (var i = 0; i < args.length; i++) {
            args[i] = arguments[i];
          }
          args[0] = exports.coerce(args[0]);
          if ("string" !== typeof args[0]) {
            args.unshift("%O");
          }
          var index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, function(match, format) {
            if (match === "%%") return match;
            index++;
            var formatter = exports.formatters[format];
            if ("function" === typeof formatter) {
              var val = args[index];
              match = formatter.call(self2, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          exports.formatArgs.call(self2, args);
          var logFn = debug.log || exports.log || console.log.bind(console);
          logFn.apply(self2, args);
        }
        debug.namespace = namespace;
        debug.enabled = exports.enabled(namespace);
        debug.useColors = exports.useColors();
        debug.color = selectColor(namespace);
        debug.destroy = destroy;
        if ("function" === typeof exports.init) {
          exports.init(debug);
        }
        exports.instances.push(debug);
        return debug;
      }
      function destroy() {
        var index = exports.instances.indexOf(this);
        if (index !== -1) {
          exports.instances.splice(index, 1);
          return true;
        } else {
          return false;
        }
      }
      function enable(namespaces) {
        exports.save(namespaces);
        exports.names = [];
        exports.skips = [];
        var i;
        var split = (typeof namespaces === "string" ? namespaces : "").split(/[\s,]+/);
        var len = split.length;
        for (i = 0; i < len; i++) {
          if (!split[i]) continue;
          namespaces = split[i].replace(/\*/g, ".*?");
          if (namespaces[0] === "-") {
            exports.skips.push(new RegExp("^" + namespaces.substr(1) + "$"));
          } else {
            exports.names.push(new RegExp("^" + namespaces + "$"));
          }
        }
        for (i = 0; i < exports.instances.length; i++) {
          var instance = exports.instances[i];
          instance.enabled = exports.enabled(instance.namespace);
        }
      }
      function disable() {
        exports.enable("");
      }
      function enabled(name) {
        if (name[name.length - 1] === "*") {
          return true;
        }
        var i, len;
        for (i = 0, len = exports.skips.length; i < len; i++) {
          if (exports.skips[i].test(name)) {
            return false;
          }
        }
        for (i = 0, len = exports.names.length; i < len; i++) {
          if (exports.names[i].test(name)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) return val.stack || val.message;
        return val;
      }
    }
  });

  // node_modules/socket.io-client/node_modules/debug/src/browser.js
  var require_browser = __commonJS({
    "node_modules/socket.io-client/node_modules/debug/src/browser.js"(exports, module) {
      exports = module.exports = require_debug();
      exports.log = log;
      exports.formatArgs = formatArgs;
      exports.save = save;
      exports.load = load;
      exports.useColors = useColors;
      exports.storage = "undefined" != typeof chrome && "undefined" != typeof chrome.storage ? chrome.storage.local : localstorage();
      exports.colors = [
        "#0000CC",
        "#0000FF",
        "#0033CC",
        "#0033FF",
        "#0066CC",
        "#0066FF",
        "#0099CC",
        "#0099FF",
        "#00CC00",
        "#00CC33",
        "#00CC66",
        "#00CC99",
        "#00CCCC",
        "#00CCFF",
        "#3300CC",
        "#3300FF",
        "#3333CC",
        "#3333FF",
        "#3366CC",
        "#3366FF",
        "#3399CC",
        "#3399FF",
        "#33CC00",
        "#33CC33",
        "#33CC66",
        "#33CC99",
        "#33CCCC",
        "#33CCFF",
        "#6600CC",
        "#6600FF",
        "#6633CC",
        "#6633FF",
        "#66CC00",
        "#66CC33",
        "#9900CC",
        "#9900FF",
        "#9933CC",
        "#9933FF",
        "#99CC00",
        "#99CC33",
        "#CC0000",
        "#CC0033",
        "#CC0066",
        "#CC0099",
        "#CC00CC",
        "#CC00FF",
        "#CC3300",
        "#CC3333",
        "#CC3366",
        "#CC3399",
        "#CC33CC",
        "#CC33FF",
        "#CC6600",
        "#CC6633",
        "#CC9900",
        "#CC9933",
        "#CCCC00",
        "#CCCC33",
        "#FF0000",
        "#FF0033",
        "#FF0066",
        "#FF0099",
        "#FF00CC",
        "#FF00FF",
        "#FF3300",
        "#FF3333",
        "#FF3366",
        "#FF3399",
        "#FF33CC",
        "#FF33FF",
        "#FF6600",
        "#FF6633",
        "#FF9900",
        "#FF9933",
        "#FFCC00",
        "#FFCC33"
      ];
      function useColors() {
        if (typeof window !== "undefined" && window.process && window.process.type === "renderer") {
          return true;
        }
        if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
          return false;
        }
        return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
        typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
        // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
      }
      exports.formatters.j = function(v) {
        try {
          return JSON.stringify(v);
        } catch (err) {
          return "[UnexpectedJSONParseError]: " + err.message;
        }
      };
      function formatArgs(args) {
        var useColors2 = this.useColors;
        args[0] = (useColors2 ? "%c" : "") + this.namespace + (useColors2 ? " %c" : " ") + args[0] + (useColors2 ? "%c " : " ") + "+" + exports.humanize(this.diff);
        if (!useColors2) return;
        var c = "color: " + this.color;
        args.splice(1, 0, c, "color: inherit");
        var index = 0;
        var lastC = 0;
        args[0].replace(/%[a-zA-Z%]/g, function(match) {
          if ("%%" === match) return;
          index++;
          if ("%c" === match) {
            lastC = index;
          }
        });
        args.splice(lastC, 0, c);
      }
      function log() {
        return "object" === typeof console && console.log && Function.prototype.apply.call(console.log, console, arguments);
      }
      function save(namespaces) {
        try {
          if (null == namespaces) {
            exports.storage.removeItem("debug");
          } else {
            exports.storage.debug = namespaces;
          }
        } catch (e) {
        }
      }
      function load() {
        var r;
        try {
          r = exports.storage.debug;
        } catch (e) {
        }
        if (!r && typeof process !== "undefined" && "env" in process) {
          r = process.env.DEBUG;
        }
        return r;
      }
      exports.enable(load());
      function localstorage() {
        try {
          return window.localStorage;
        } catch (e) {
        }
      }
    }
  });

  // node_modules/socket.io-client/lib/url.js
  var require_url = __commonJS({
    "node_modules/socket.io-client/lib/url.js"(exports, module) {
      var parseuri = require_parseuri();
      var debug = require_browser()("socket.io-client:url");
      module.exports = url;
      function url(uri, loc) {
        var obj = uri;
        loc = loc || typeof location !== "undefined" && location;
        if (null == uri) uri = loc.protocol + "//" + loc.host;
        if ("string" === typeof uri) {
          if ("/" === uri.charAt(0)) {
            if ("/" === uri.charAt(1)) {
              uri = loc.protocol + uri;
            } else {
              uri = loc.host + uri;
            }
          }
          if (!/^(https?|wss?):\/\//.test(uri)) {
            debug("protocol-less url %s", uri);
            if ("undefined" !== typeof loc) {
              uri = loc.protocol + "//" + uri;
            } else {
              uri = "https://" + uri;
            }
          }
          debug("parse %s", uri);
          obj = parseuri(uri);
        }
        if (!obj.port) {
          if (/^(http|ws)$/.test(obj.protocol)) {
            obj.port = "80";
          } else if (/^(http|ws)s$/.test(obj.protocol)) {
            obj.port = "443";
          }
        }
        obj.path = obj.path || "/";
        var ipv6 = obj.host.indexOf(":") !== -1;
        var host = ipv6 ? "[" + obj.host + "]" : obj.host;
        obj.id = obj.protocol + "://" + host + ":" + obj.port;
        obj.href = obj.protocol + "://" + host + (loc && loc.port === obj.port ? "" : ":" + obj.port);
        return obj;
      }
    }
  });

  // node_modules/socket.io-parser/node_modules/ms/index.js
  var require_ms2 = __commonJS({
    "node_modules/socket.io-parser/node_modules/ms/index.js"(exports, module) {
      var s = 1e3;
      var m = s * 60;
      var h = m * 60;
      var d = h * 24;
      var y = d * 365.25;
      module.exports = function(val, options) {
        options = options || {};
        var type = typeof val;
        if (type === "string" && val.length > 0) {
          return parse(val);
        } else if (type === "number" && isNaN(val) === false) {
          return options.long ? fmtLong(val) : fmtShort(val);
        }
        throw new Error(
          "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
        );
      };
      function parse(str) {
        str = String(str);
        if (str.length > 100) {
          return;
        }
        var match = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
          str
        );
        if (!match) {
          return;
        }
        var n = parseFloat(match[1]);
        var type = (match[2] || "ms").toLowerCase();
        switch (type) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return n * y;
          case "days":
          case "day":
          case "d":
            return n * d;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return n * h;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return n * m;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return n * s;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return n;
          default:
            return void 0;
        }
      }
      function fmtShort(ms) {
        if (ms >= d) {
          return Math.round(ms / d) + "d";
        }
        if (ms >= h) {
          return Math.round(ms / h) + "h";
        }
        if (ms >= m) {
          return Math.round(ms / m) + "m";
        }
        if (ms >= s) {
          return Math.round(ms / s) + "s";
        }
        return ms + "ms";
      }
      function fmtLong(ms) {
        return plural(ms, d, "day") || plural(ms, h, "hour") || plural(ms, m, "minute") || plural(ms, s, "second") || ms + " ms";
      }
      function plural(ms, n, name) {
        if (ms < n) {
          return;
        }
        if (ms < n * 1.5) {
          return Math.floor(ms / n) + " " + name;
        }
        return Math.ceil(ms / n) + " " + name + "s";
      }
    }
  });

  // node_modules/socket.io-parser/node_modules/debug/src/debug.js
  var require_debug2 = __commonJS({
    "node_modules/socket.io-parser/node_modules/debug/src/debug.js"(exports, module) {
      exports = module.exports = createDebug.debug = createDebug["default"] = createDebug;
      exports.coerce = coerce;
      exports.disable = disable;
      exports.enable = enable;
      exports.enabled = enabled;
      exports.humanize = require_ms2();
      exports.instances = [];
      exports.names = [];
      exports.skips = [];
      exports.formatters = {};
      function selectColor(namespace) {
        var hash = 0, i;
        for (i in namespace) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return exports.colors[Math.abs(hash) % exports.colors.length];
      }
      function createDebug(namespace) {
        var prevTime;
        function debug() {
          if (!debug.enabled) return;
          var self2 = debug;
          var curr = +/* @__PURE__ */ new Date();
          var ms = curr - (prevTime || curr);
          self2.diff = ms;
          self2.prev = prevTime;
          self2.curr = curr;
          prevTime = curr;
          var args = new Array(arguments.length);
          for (var i = 0; i < args.length; i++) {
            args[i] = arguments[i];
          }
          args[0] = exports.coerce(args[0]);
          if ("string" !== typeof args[0]) {
            args.unshift("%O");
          }
          var index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, function(match, format) {
            if (match === "%%") return match;
            index++;
            var formatter = exports.formatters[format];
            if ("function" === typeof formatter) {
              var val = args[index];
              match = formatter.call(self2, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          exports.formatArgs.call(self2, args);
          var logFn = debug.log || exports.log || console.log.bind(console);
          logFn.apply(self2, args);
        }
        debug.namespace = namespace;
        debug.enabled = exports.enabled(namespace);
        debug.useColors = exports.useColors();
        debug.color = selectColor(namespace);
        debug.destroy = destroy;
        if ("function" === typeof exports.init) {
          exports.init(debug);
        }
        exports.instances.push(debug);
        return debug;
      }
      function destroy() {
        var index = exports.instances.indexOf(this);
        if (index !== -1) {
          exports.instances.splice(index, 1);
          return true;
        } else {
          return false;
        }
      }
      function enable(namespaces) {
        exports.save(namespaces);
        exports.names = [];
        exports.skips = [];
        var i;
        var split = (typeof namespaces === "string" ? namespaces : "").split(/[\s,]+/);
        var len = split.length;
        for (i = 0; i < len; i++) {
          if (!split[i]) continue;
          namespaces = split[i].replace(/\*/g, ".*?");
          if (namespaces[0] === "-") {
            exports.skips.push(new RegExp("^" + namespaces.substr(1) + "$"));
          } else {
            exports.names.push(new RegExp("^" + namespaces + "$"));
          }
        }
        for (i = 0; i < exports.instances.length; i++) {
          var instance = exports.instances[i];
          instance.enabled = exports.enabled(instance.namespace);
        }
      }
      function disable() {
        exports.enable("");
      }
      function enabled(name) {
        if (name[name.length - 1] === "*") {
          return true;
        }
        var i, len;
        for (i = 0, len = exports.skips.length; i < len; i++) {
          if (exports.skips[i].test(name)) {
            return false;
          }
        }
        for (i = 0, len = exports.names.length; i < len; i++) {
          if (exports.names[i].test(name)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) return val.stack || val.message;
        return val;
      }
    }
  });

  // node_modules/socket.io-parser/node_modules/debug/src/browser.js
  var require_browser2 = __commonJS({
    "node_modules/socket.io-parser/node_modules/debug/src/browser.js"(exports, module) {
      exports = module.exports = require_debug2();
      exports.log = log;
      exports.formatArgs = formatArgs;
      exports.save = save;
      exports.load = load;
      exports.useColors = useColors;
      exports.storage = "undefined" != typeof chrome && "undefined" != typeof chrome.storage ? chrome.storage.local : localstorage();
      exports.colors = [
        "#0000CC",
        "#0000FF",
        "#0033CC",
        "#0033FF",
        "#0066CC",
        "#0066FF",
        "#0099CC",
        "#0099FF",
        "#00CC00",
        "#00CC33",
        "#00CC66",
        "#00CC99",
        "#00CCCC",
        "#00CCFF",
        "#3300CC",
        "#3300FF",
        "#3333CC",
        "#3333FF",
        "#3366CC",
        "#3366FF",
        "#3399CC",
        "#3399FF",
        "#33CC00",
        "#33CC33",
        "#33CC66",
        "#33CC99",
        "#33CCCC",
        "#33CCFF",
        "#6600CC",
        "#6600FF",
        "#6633CC",
        "#6633FF",
        "#66CC00",
        "#66CC33",
        "#9900CC",
        "#9900FF",
        "#9933CC",
        "#9933FF",
        "#99CC00",
        "#99CC33",
        "#CC0000",
        "#CC0033",
        "#CC0066",
        "#CC0099",
        "#CC00CC",
        "#CC00FF",
        "#CC3300",
        "#CC3333",
        "#CC3366",
        "#CC3399",
        "#CC33CC",
        "#CC33FF",
        "#CC6600",
        "#CC6633",
        "#CC9900",
        "#CC9933",
        "#CCCC00",
        "#CCCC33",
        "#FF0000",
        "#FF0033",
        "#FF0066",
        "#FF0099",
        "#FF00CC",
        "#FF00FF",
        "#FF3300",
        "#FF3333",
        "#FF3366",
        "#FF3399",
        "#FF33CC",
        "#FF33FF",
        "#FF6600",
        "#FF6633",
        "#FF9900",
        "#FF9933",
        "#FFCC00",
        "#FFCC33"
      ];
      function useColors() {
        if (typeof window !== "undefined" && window.process && window.process.type === "renderer") {
          return true;
        }
        if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
          return false;
        }
        return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
        typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
        // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
      }
      exports.formatters.j = function(v) {
        try {
          return JSON.stringify(v);
        } catch (err) {
          return "[UnexpectedJSONParseError]: " + err.message;
        }
      };
      function formatArgs(args) {
        var useColors2 = this.useColors;
        args[0] = (useColors2 ? "%c" : "") + this.namespace + (useColors2 ? " %c" : " ") + args[0] + (useColors2 ? "%c " : " ") + "+" + exports.humanize(this.diff);
        if (!useColors2) return;
        var c = "color: " + this.color;
        args.splice(1, 0, c, "color: inherit");
        var index = 0;
        var lastC = 0;
        args[0].replace(/%[a-zA-Z%]/g, function(match) {
          if ("%%" === match) return;
          index++;
          if ("%c" === match) {
            lastC = index;
          }
        });
        args.splice(lastC, 0, c);
      }
      function log() {
        return "object" === typeof console && console.log && Function.prototype.apply.call(console.log, console, arguments);
      }
      function save(namespaces) {
        try {
          if (null == namespaces) {
            exports.storage.removeItem("debug");
          } else {
            exports.storage.debug = namespaces;
          }
        } catch (e) {
        }
      }
      function load() {
        var r;
        try {
          r = exports.storage.debug;
        } catch (e) {
        }
        if (!r && typeof process !== "undefined" && "env" in process) {
          r = process.env.DEBUG;
        }
        return r;
      }
      exports.enable(load());
      function localstorage() {
        try {
          return window.localStorage;
        } catch (e) {
        }
      }
    }
  });

  // node_modules/component-emitter/index.js
  var require_component_emitter = __commonJS({
    "node_modules/component-emitter/index.js"(exports, module) {
      if (typeof module !== "undefined") {
        module.exports = Emitter;
      }
      function Emitter(obj) {
        if (obj) return mixin(obj);
      }
      function mixin(obj) {
        for (var key in Emitter.prototype) {
          obj[key] = Emitter.prototype[key];
        }
        return obj;
      }
      Emitter.prototype.on = Emitter.prototype.addEventListener = function(event, fn2) {
        this._callbacks = this._callbacks || {};
        (this._callbacks["$" + event] = this._callbacks["$" + event] || []).push(fn2);
        return this;
      };
      Emitter.prototype.once = function(event, fn2) {
        function on() {
          this.off(event, on);
          fn2.apply(this, arguments);
        }
        on.fn = fn2;
        this.on(event, on);
        return this;
      };
      Emitter.prototype.off = Emitter.prototype.removeListener = Emitter.prototype.removeAllListeners = Emitter.prototype.removeEventListener = function(event, fn2) {
        this._callbacks = this._callbacks || {};
        if (0 == arguments.length) {
          this._callbacks = {};
          return this;
        }
        var callbacks = this._callbacks["$" + event];
        if (!callbacks) return this;
        if (1 == arguments.length) {
          delete this._callbacks["$" + event];
          return this;
        }
        var cb;
        for (var i = 0; i < callbacks.length; i++) {
          cb = callbacks[i];
          if (cb === fn2 || cb.fn === fn2) {
            callbacks.splice(i, 1);
            break;
          }
        }
        if (callbacks.length === 0) {
          delete this._callbacks["$" + event];
        }
        return this;
      };
      Emitter.prototype.emit = function(event) {
        this._callbacks = this._callbacks || {};
        var args = new Array(arguments.length - 1), callbacks = this._callbacks["$" + event];
        for (var i = 1; i < arguments.length; i++) {
          args[i - 1] = arguments[i];
        }
        if (callbacks) {
          callbacks = callbacks.slice(0);
          for (var i = 0, len = callbacks.length; i < len; ++i) {
            callbacks[i].apply(this, args);
          }
        }
        return this;
      };
      Emitter.prototype.listeners = function(event) {
        this._callbacks = this._callbacks || {};
        return this._callbacks["$" + event] || [];
      };
      Emitter.prototype.hasListeners = function(event) {
        return !!this.listeners(event).length;
      };
    }
  });

  // node_modules/isarray/index.js
  var require_isarray = __commonJS({
    "node_modules/isarray/index.js"(exports, module) {
      var toString3 = {}.toString;
      module.exports = Array.isArray || function(arr) {
        return toString3.call(arr) == "[object Array]";
      };
    }
  });

  // node_modules/socket.io-parser/is-buffer.js
  var require_is_buffer = __commonJS({
    "node_modules/socket.io-parser/is-buffer.js"(exports, module) {
      module.exports = isBuf;
      var withNativeBuffer = typeof Buffer === "function" && typeof Buffer.isBuffer === "function";
      var withNativeArrayBuffer = typeof ArrayBuffer === "function";
      var isView = function(obj) {
        return typeof ArrayBuffer.isView === "function" ? ArrayBuffer.isView(obj) : obj.buffer instanceof ArrayBuffer;
      };
      function isBuf(obj) {
        return withNativeBuffer && Buffer.isBuffer(obj) || withNativeArrayBuffer && (obj instanceof ArrayBuffer || isView(obj));
      }
    }
  });

  // node_modules/socket.io-parser/binary.js
  var require_binary = __commonJS({
    "node_modules/socket.io-parser/binary.js"(exports) {
      var isArray2 = require_isarray();
      var isBuf = require_is_buffer();
      var toString3 = Object.prototype.toString;
      var withNativeBlob = typeof Blob === "function" || typeof Blob !== "undefined" && toString3.call(Blob) === "[object BlobConstructor]";
      var withNativeFile = typeof File === "function" || typeof File !== "undefined" && toString3.call(File) === "[object FileConstructor]";
      exports.deconstructPacket = function(packet) {
        var buffers = [];
        var packetData = packet.data;
        var pack = packet;
        pack.data = _deconstructPacket(packetData, buffers);
        pack.attachments = buffers.length;
        return { packet: pack, buffers };
      };
      function _deconstructPacket(data, buffers) {
        if (!data) return data;
        if (isBuf(data)) {
          var placeholder = { _placeholder: true, num: buffers.length };
          buffers.push(data);
          return placeholder;
        } else if (isArray2(data)) {
          var newData = new Array(data.length);
          for (var i = 0; i < data.length; i++) {
            newData[i] = _deconstructPacket(data[i], buffers);
          }
          return newData;
        } else if (typeof data === "object" && !(data instanceof Date)) {
          var newData = {};
          for (var key in data) {
            newData[key] = _deconstructPacket(data[key], buffers);
          }
          return newData;
        }
        return data;
      }
      exports.reconstructPacket = function(packet, buffers) {
        packet.data = _reconstructPacket(packet.data, buffers);
        packet.attachments = void 0;
        return packet;
      };
      function _reconstructPacket(data, buffers) {
        if (!data) return data;
        if (data && data._placeholder === true) {
          var isIndexValid = typeof data.num === "number" && data.num >= 0 && data.num < buffers.length;
          if (isIndexValid) {
            return buffers[data.num];
          } else {
            throw new Error("illegal attachments");
          }
        } else if (isArray2(data)) {
          for (var i = 0; i < data.length; i++) {
            data[i] = _reconstructPacket(data[i], buffers);
          }
        } else if (typeof data === "object") {
          for (var key in data) {
            data[key] = _reconstructPacket(data[key], buffers);
          }
        }
        return data;
      }
      exports.removeBlobs = function(data, callback) {
        function _removeBlobs(obj, curKey, containingObject) {
          if (!obj) return obj;
          if (withNativeBlob && obj instanceof Blob || withNativeFile && obj instanceof File) {
            pendingBlobs++;
            var fileReader = new FileReader();
            fileReader.onload = function() {
              if (containingObject) {
                containingObject[curKey] = this.result;
              } else {
                bloblessData = this.result;
              }
              if (!--pendingBlobs) {
                callback(bloblessData);
              }
            };
            fileReader.readAsArrayBuffer(obj);
          } else if (isArray2(obj)) {
            for (var i = 0; i < obj.length; i++) {
              _removeBlobs(obj[i], i, obj);
            }
          } else if (typeof obj === "object" && !isBuf(obj)) {
            for (var key in obj) {
              _removeBlobs(obj[key], key, obj);
            }
          }
        }
        var pendingBlobs = 0;
        var bloblessData = data;
        _removeBlobs(bloblessData);
        if (!pendingBlobs) {
          callback(bloblessData);
        }
      };
    }
  });

  // node_modules/socket.io-parser/index.js
  var require_socket = __commonJS({
    "node_modules/socket.io-parser/index.js"(exports) {
      var debug = require_browser2()("socket.io-parser");
      var Emitter = require_component_emitter();
      var binary = require_binary();
      var isArray2 = require_isarray();
      var isBuf = require_is_buffer();
      exports.protocol = 4;
      exports.types = [
        "CONNECT",
        "DISCONNECT",
        "EVENT",
        "ACK",
        "ERROR",
        "BINARY_EVENT",
        "BINARY_ACK"
      ];
      exports.CONNECT = 0;
      exports.DISCONNECT = 1;
      exports.EVENT = 2;
      exports.ACK = 3;
      exports.ERROR = 4;
      exports.BINARY_EVENT = 5;
      exports.BINARY_ACK = 6;
      exports.Encoder = Encoder;
      exports.Decoder = Decoder;
      function Encoder() {
      }
      var ERROR_PACKET = exports.ERROR + '"encode error"';
      Encoder.prototype.encode = function(obj, callback) {
        debug("encoding packet %j", obj);
        if (exports.BINARY_EVENT === obj.type || exports.BINARY_ACK === obj.type) {
          encodeAsBinary(obj, callback);
        } else {
          var encoding = encodeAsString(obj);
          callback([encoding]);
        }
      };
      function encodeAsString(obj) {
        var str = "" + obj.type;
        if (exports.BINARY_EVENT === obj.type || exports.BINARY_ACK === obj.type) {
          str += obj.attachments + "-";
        }
        if (obj.nsp && "/" !== obj.nsp) {
          str += obj.nsp + ",";
        }
        if (null != obj.id) {
          str += obj.id;
        }
        if (null != obj.data) {
          var payload = tryStringify(obj.data);
          if (payload !== false) {
            str += payload;
          } else {
            return ERROR_PACKET;
          }
        }
        debug("encoded %j as %s", obj, str);
        return str;
      }
      function tryStringify(str) {
        try {
          return JSON.stringify(str);
        } catch (e) {
          return false;
        }
      }
      function encodeAsBinary(obj, callback) {
        function writeEncoding(bloblessData) {
          var deconstruction = binary.deconstructPacket(bloblessData);
          var pack = encodeAsString(deconstruction.packet);
          var buffers = deconstruction.buffers;
          buffers.unshift(pack);
          callback(buffers);
        }
        binary.removeBlobs(obj, writeEncoding);
      }
      function Decoder(opts) {
        this.reconstructor = null;
        opts = opts || {};
        this.opts = {
          maxAttachments: opts.maxAttachments || 10
        };
      }
      Emitter(Decoder.prototype);
      Decoder.prototype.add = function(obj) {
        var packet;
        if (typeof obj === "string") {
          if (this.reconstructor) {
            throw new Error("got plaintext data when reconstructing a packet");
          }
          packet = decodeString(obj, this.opts.maxAttachments);
          if (exports.BINARY_EVENT === packet.type || exports.BINARY_ACK === packet.type) {
            this.reconstructor = new BinaryReconstructor(packet);
          } else {
            this.emit("decoded", packet);
          }
        } else if (isBuf(obj) || obj.base64) {
          if (!this.reconstructor) {
            throw new Error("got binary data when not reconstructing a packet");
          } else {
            packet = this.reconstructor.takeBinaryData(obj);
            if (packet) {
              this.reconstructor = null;
              this.emit("decoded", packet);
            }
          }
        } else {
          throw new Error("Unknown type: " + obj);
        }
      };
      function isPayloadValid(type, payload) {
        switch (type) {
          case 0:
            return typeof payload === "object";
          case 1:
            return payload === void 0;
          case 4:
            return typeof payload === "string" || typeof payload === "object";
          case 2:
          // EVENT
          case 5:
            return isArray2(payload) && (typeof payload[0] === "string" || typeof payload[0] === "number");
          case 3:
          // ACK
          case 6:
            return isArray2(payload);
        }
      }
      function decodeString(str, maxAttachments) {
        var i = 0;
        var p = {
          type: Number(str.charAt(0))
        };
        if (null == exports.types[p.type]) {
          return error("unknown packet type " + p.type);
        }
        if (exports.BINARY_EVENT === p.type || exports.BINARY_ACK === p.type) {
          var start = i + 1;
          while (str.charAt(++i) !== "-" && i != str.length) {
          }
          var buf = str.substring(start, i);
          if (buf != Number(buf) || str.charAt(i) !== "-") {
            throw new Error("Illegal attachments");
          }
          var n = Number(buf);
          if (!isInteger(n) || n < 1) {
            throw new Error("Illegal attachments");
          } else if (n > maxAttachments) {
            throw new Error("too many attachments");
          }
          p.attachments = n;
        }
        if ("/" === str.charAt(i + 1)) {
          var start = i + 1;
          while (++i) {
            var c = str.charAt(i);
            if ("," === c) break;
            if (i === str.length) break;
          }
          p.nsp = str.substring(start, i);
        } else {
          p.nsp = "/";
        }
        var next = str.charAt(i + 1);
        if ("" !== next && Number(next) == next) {
          var start = i + 1;
          while (++i) {
            var c = str.charAt(i);
            if (null == c || Number(c) != c) {
              --i;
              break;
            }
            if (i === str.length) break;
          }
          p.id = Number(str.substring(start, i + 1));
        }
        if (str.charAt(++i)) {
          var payload = tryParse(str.substr(i));
          if (isPayloadValid(p.type, payload)) {
            p.data = payload;
          } else {
            throw new Error("invalid payload");
          }
        }
        debug("decoded %s as %j", str, p);
        return p;
      }
      function tryParse(str) {
        try {
          return JSON.parse(str);
        } catch (e) {
          return false;
        }
      }
      Decoder.prototype.destroy = function() {
        if (this.reconstructor) {
          this.reconstructor.finishedReconstruction();
        }
      };
      function BinaryReconstructor(packet) {
        this.reconPack = packet;
        this.buffers = [];
      }
      BinaryReconstructor.prototype.takeBinaryData = function(binData) {
        this.buffers.push(binData);
        if (this.buffers.length === this.reconPack.attachments) {
          var packet = binary.reconstructPacket(this.reconPack, this.buffers);
          this.finishedReconstruction();
          return packet;
        }
        return null;
      };
      BinaryReconstructor.prototype.finishedReconstruction = function() {
        this.reconPack = null;
        this.buffers = [];
      };
      function error(msg) {
        return {
          type: exports.ERROR,
          data: "parser error: " + msg
        };
      }
      var isInteger = Number.isInteger || function(value) {
        return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
      };
    }
  });

  // node_modules/has-cors/index.js
  var require_has_cors = __commonJS({
    "node_modules/has-cors/index.js"(exports, module) {
      try {
        module.exports = typeof XMLHttpRequest !== "undefined" && "withCredentials" in new XMLHttpRequest();
      } catch (err) {
        module.exports = false;
      }
    }
  });

  // node_modules/engine.io-client/lib/globalThis.browser.js
  var require_globalThis_browser = __commonJS({
    "node_modules/engine.io-client/lib/globalThis.browser.js"(exports, module) {
      module.exports = (function() {
        if (typeof self !== "undefined") {
          return self;
        } else if (typeof window !== "undefined") {
          return window;
        } else {
          return Function("return this")();
        }
      })();
    }
  });

  // node_modules/engine.io-client/lib/transports/xmlhttprequest.browser.js
  var require_xmlhttprequest_browser = __commonJS({
    "node_modules/engine.io-client/lib/transports/xmlhttprequest.browser.js"(exports, module) {
      var hasCORS = require_has_cors();
      var globalThis2 = require_globalThis_browser();
      module.exports = function(opts) {
        var xdomain = opts.xdomain;
        var xscheme = opts.xscheme;
        var enablesXDR = opts.enablesXDR;
        try {
          if ("undefined" !== typeof XMLHttpRequest && (!xdomain || hasCORS)) {
            return new XMLHttpRequest();
          }
        } catch (e) {
        }
        try {
          if ("undefined" !== typeof XDomainRequest && !xscheme && enablesXDR) {
            return new XDomainRequest();
          }
        } catch (e) {
        }
        if (!xdomain) {
          try {
            return new globalThis2[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
          } catch (e) {
          }
        }
      };
    }
  });

  // node_modules/engine.io-parser/lib/keys.js
  var require_keys = __commonJS({
    "node_modules/engine.io-parser/lib/keys.js"(exports, module) {
      module.exports = Object.keys || function keys2(obj) {
        var arr = [];
        var has2 = Object.prototype.hasOwnProperty;
        for (var i in obj) {
          if (has2.call(obj, i)) {
            arr.push(i);
          }
        }
        return arr;
      };
    }
  });

  // node_modules/has-binary2/index.js
  var require_has_binary2 = __commonJS({
    "node_modules/has-binary2/index.js"(exports, module) {
      var isArray2 = require_isarray();
      var toString3 = Object.prototype.toString;
      var withNativeBlob = typeof Blob === "function" || typeof Blob !== "undefined" && toString3.call(Blob) === "[object BlobConstructor]";
      var withNativeFile = typeof File === "function" || typeof File !== "undefined" && toString3.call(File) === "[object FileConstructor]";
      module.exports = hasBinary;
      function hasBinary(obj) {
        if (!obj || typeof obj !== "object") {
          return false;
        }
        if (isArray2(obj)) {
          for (var i = 0, l = obj.length; i < l; i++) {
            if (hasBinary(obj[i])) {
              return true;
            }
          }
          return false;
        }
        if (typeof Buffer === "function" && Buffer.isBuffer && Buffer.isBuffer(obj) || typeof ArrayBuffer === "function" && obj instanceof ArrayBuffer || withNativeBlob && obj instanceof Blob || withNativeFile && obj instanceof File) {
          return true;
        }
        if (obj.toJSON && typeof obj.toJSON === "function" && arguments.length === 1) {
          return hasBinary(obj.toJSON(), true);
        }
        for (var key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key) && hasBinary(obj[key])) {
            return true;
          }
        }
        return false;
      }
    }
  });

  // node_modules/arraybuffer.slice/index.js
  var require_arraybuffer = __commonJS({
    "node_modules/arraybuffer.slice/index.js"(exports, module) {
      module.exports = function(arraybuffer, start, end) {
        var bytes = arraybuffer.byteLength;
        start = start || 0;
        end = end || bytes;
        if (arraybuffer.slice) {
          return arraybuffer.slice(start, end);
        }
        if (start < 0) {
          start += bytes;
        }
        if (end < 0) {
          end += bytes;
        }
        if (end > bytes) {
          end = bytes;
        }
        if (start >= bytes || start >= end || bytes === 0) {
          return new ArrayBuffer(0);
        }
        var abv = new Uint8Array(arraybuffer);
        var result = new Uint8Array(end - start);
        for (var i = start, ii = 0; i < end; i++, ii++) {
          result[ii] = abv[i];
        }
        return result.buffer;
      };
    }
  });

  // node_modules/after/index.js
  var require_after = __commonJS({
    "node_modules/after/index.js"(exports, module) {
      module.exports = after;
      function after(count, callback, err_cb) {
        var bail = false;
        err_cb = err_cb || noop2;
        proxy.count = count;
        return count === 0 ? callback() : proxy;
        function proxy(err, result) {
          if (proxy.count <= 0) {
            throw new Error("after called too many times");
          }
          --proxy.count;
          if (err) {
            bail = true;
            callback(err);
            callback = err_cb;
          } else if (proxy.count === 0 && !bail) {
            callback(null, result);
          }
        }
      }
      function noop2() {
      }
    }
  });

  // node_modules/engine.io-parser/lib/utf8.js
  var require_utf8 = __commonJS({
    "node_modules/engine.io-parser/lib/utf8.js"(exports, module) {
      var stringFromCharCode = String.fromCharCode;
      function ucs2decode(string2) {
        var output = [];
        var counter = 0;
        var length = string2.length;
        var value;
        var extra;
        while (counter < length) {
          value = string2.charCodeAt(counter++);
          if (value >= 55296 && value <= 56319 && counter < length) {
            extra = string2.charCodeAt(counter++);
            if ((extra & 64512) == 56320) {
              output.push(((value & 1023) << 10) + (extra & 1023) + 65536);
            } else {
              output.push(value);
              counter--;
            }
          } else {
            output.push(value);
          }
        }
        return output;
      }
      function ucs2encode(array2) {
        var length = array2.length;
        var index = -1;
        var value;
        var output = "";
        while (++index < length) {
          value = array2[index];
          if (value > 65535) {
            value -= 65536;
            output += stringFromCharCode(value >>> 10 & 1023 | 55296);
            value = 56320 | value & 1023;
          }
          output += stringFromCharCode(value);
        }
        return output;
      }
      function checkScalarValue(codePoint, strict) {
        if (codePoint >= 55296 && codePoint <= 57343) {
          if (strict) {
            throw Error(
              "Lone surrogate U+" + codePoint.toString(16).toUpperCase() + " is not a scalar value"
            );
          }
          return false;
        }
        return true;
      }
      function createByte(codePoint, shift) {
        return stringFromCharCode(codePoint >> shift & 63 | 128);
      }
      function encodeCodePoint(codePoint, strict) {
        if ((codePoint & 4294967168) == 0) {
          return stringFromCharCode(codePoint);
        }
        var symbol = "";
        if ((codePoint & 4294965248) == 0) {
          symbol = stringFromCharCode(codePoint >> 6 & 31 | 192);
        } else if ((codePoint & 4294901760) == 0) {
          if (!checkScalarValue(codePoint, strict)) {
            codePoint = 65533;
          }
          symbol = stringFromCharCode(codePoint >> 12 & 15 | 224);
          symbol += createByte(codePoint, 6);
        } else if ((codePoint & 4292870144) == 0) {
          symbol = stringFromCharCode(codePoint >> 18 & 7 | 240);
          symbol += createByte(codePoint, 12);
          symbol += createByte(codePoint, 6);
        }
        symbol += stringFromCharCode(codePoint & 63 | 128);
        return symbol;
      }
      function utf8encode(string2, opts) {
        opts = opts || {};
        var strict = false !== opts.strict;
        var codePoints = ucs2decode(string2);
        var length = codePoints.length;
        var index = -1;
        var codePoint;
        var byteString = "";
        while (++index < length) {
          codePoint = codePoints[index];
          byteString += encodeCodePoint(codePoint, strict);
        }
        return byteString;
      }
      function readContinuationByte() {
        if (byteIndex >= byteCount) {
          throw Error("Invalid byte index");
        }
        var continuationByte = byteArray[byteIndex] & 255;
        byteIndex++;
        if ((continuationByte & 192) == 128) {
          return continuationByte & 63;
        }
        throw Error("Invalid continuation byte");
      }
      function decodeSymbol(strict) {
        var byte1;
        var byte2;
        var byte3;
        var byte4;
        var codePoint;
        if (byteIndex > byteCount) {
          throw Error("Invalid byte index");
        }
        if (byteIndex == byteCount) {
          return false;
        }
        byte1 = byteArray[byteIndex] & 255;
        byteIndex++;
        if ((byte1 & 128) == 0) {
          return byte1;
        }
        if ((byte1 & 224) == 192) {
          byte2 = readContinuationByte();
          codePoint = (byte1 & 31) << 6 | byte2;
          if (codePoint >= 128) {
            return codePoint;
          } else {
            throw Error("Invalid continuation byte");
          }
        }
        if ((byte1 & 240) == 224) {
          byte2 = readContinuationByte();
          byte3 = readContinuationByte();
          codePoint = (byte1 & 15) << 12 | byte2 << 6 | byte3;
          if (codePoint >= 2048) {
            return checkScalarValue(codePoint, strict) ? codePoint : 65533;
          } else {
            throw Error("Invalid continuation byte");
          }
        }
        if ((byte1 & 248) == 240) {
          byte2 = readContinuationByte();
          byte3 = readContinuationByte();
          byte4 = readContinuationByte();
          codePoint = (byte1 & 7) << 18 | byte2 << 12 | byte3 << 6 | byte4;
          if (codePoint >= 65536 && codePoint <= 1114111) {
            return codePoint;
          }
        }
        throw Error("Invalid UTF-8 detected");
      }
      var byteArray;
      var byteCount;
      var byteIndex;
      function utf8decode(byteString, opts) {
        opts = opts || {};
        var strict = false !== opts.strict;
        byteArray = ucs2decode(byteString);
        byteCount = byteArray.length;
        byteIndex = 0;
        var codePoints = [];
        var tmp;
        while ((tmp = decodeSymbol(strict)) !== false) {
          codePoints.push(tmp);
        }
        return ucs2encode(codePoints);
      }
      module.exports = {
        version: "2.1.2",
        encode: utf8encode,
        decode: utf8decode
      };
    }
  });

  // node_modules/base64-arraybuffer/lib/base64-arraybuffer.js
  var require_base64_arraybuffer = __commonJS({
    "node_modules/base64-arraybuffer/lib/base64-arraybuffer.js"(exports) {
      (function(chars) {
        "use strict";
        exports.encode = function(arraybuffer) {
          var bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";
          for (i = 0; i < len; i += 3) {
            base64 += chars[bytes[i] >> 2];
            base64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];
            base64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];
            base64 += chars[bytes[i + 2] & 63];
          }
          if (len % 3 === 2) {
            base64 = base64.substring(0, base64.length - 1) + "=";
          } else if (len % 3 === 1) {
            base64 = base64.substring(0, base64.length - 2) + "==";
          }
          return base64;
        };
        exports.decode = function(base64) {
          var bufferLength = base64.length * 0.75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
          if (base64[base64.length - 1] === "=") {
            bufferLength--;
            if (base64[base64.length - 2] === "=") {
              bufferLength--;
            }
          }
          var arraybuffer = new ArrayBuffer(bufferLength), bytes = new Uint8Array(arraybuffer);
          for (i = 0; i < len; i += 4) {
            encoded1 = chars.indexOf(base64[i]);
            encoded2 = chars.indexOf(base64[i + 1]);
            encoded3 = chars.indexOf(base64[i + 2]);
            encoded4 = chars.indexOf(base64[i + 3]);
            bytes[p++] = encoded1 << 2 | encoded2 >> 4;
            bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
            bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
          }
          return arraybuffer;
        };
      })("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/");
    }
  });

  // node_modules/blob/index.js
  var require_blob = __commonJS({
    "node_modules/blob/index.js"(exports, module) {
      var BlobBuilder = typeof BlobBuilder !== "undefined" ? BlobBuilder : typeof WebKitBlobBuilder !== "undefined" ? WebKitBlobBuilder : typeof MSBlobBuilder !== "undefined" ? MSBlobBuilder : typeof MozBlobBuilder !== "undefined" ? MozBlobBuilder : false;
      var blobSupported = (function() {
        try {
          var a = new Blob(["hi"]);
          return a.size === 2;
        } catch (e) {
          return false;
        }
      })();
      var blobSupportsArrayBufferView = blobSupported && (function() {
        try {
          var b = new Blob([new Uint8Array([1, 2])]);
          return b.size === 2;
        } catch (e) {
          return false;
        }
      })();
      var blobBuilderSupported = BlobBuilder && BlobBuilder.prototype.append && BlobBuilder.prototype.getBlob;
      function mapArrayBufferViews(ary) {
        return ary.map(function(chunk) {
          if (chunk.buffer instanceof ArrayBuffer) {
            var buf = chunk.buffer;
            if (chunk.byteLength !== buf.byteLength) {
              var copy = new Uint8Array(chunk.byteLength);
              copy.set(new Uint8Array(buf, chunk.byteOffset, chunk.byteLength));
              buf = copy.buffer;
            }
            return buf;
          }
          return chunk;
        });
      }
      function BlobBuilderConstructor(ary, options) {
        options = options || {};
        var bb = new BlobBuilder();
        mapArrayBufferViews(ary).forEach(function(part) {
          bb.append(part);
        });
        return options.type ? bb.getBlob(options.type) : bb.getBlob();
      }
      function BlobConstructor(ary, options) {
        return new Blob(mapArrayBufferViews(ary), options || {});
      }
      if (typeof Blob !== "undefined") {
        BlobBuilderConstructor.prototype = Blob.prototype;
        BlobConstructor.prototype = Blob.prototype;
      }
      module.exports = (function() {
        if (blobSupported) {
          return blobSupportsArrayBufferView ? Blob : BlobConstructor;
        } else if (blobBuilderSupported) {
          return BlobBuilderConstructor;
        } else {
          return void 0;
        }
      })();
    }
  });

  // node_modules/engine.io-parser/lib/browser.js
  var require_browser3 = __commonJS({
    "node_modules/engine.io-parser/lib/browser.js"(exports) {
      var keys2 = require_keys();
      var hasBinary = require_has_binary2();
      var sliceBuffer = require_arraybuffer();
      var after = require_after();
      var utf8 = require_utf8();
      var base64encoder;
      if (typeof ArrayBuffer !== "undefined") {
        base64encoder = require_base64_arraybuffer();
      }
      var isAndroid = typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);
      var isPhantomJS = typeof navigator !== "undefined" && /PhantomJS/i.test(navigator.userAgent);
      var dontSendBlobs = isAndroid || isPhantomJS;
      exports.protocol = 3;
      var packets = exports.packets = {
        open: 0,
        close: 1,
        ping: 2,
        pong: 3,
        message: 4,
        upgrade: 5,
        noop: 6
      };
      var packetslist = keys2(packets);
      var err = { type: "error", data: "parser error" };
      var Blob2 = require_blob();
      exports.encodePacket = function(packet, supportsBinary, utf8encode, callback) {
        if (typeof supportsBinary === "function") {
          callback = supportsBinary;
          supportsBinary = false;
        }
        if (typeof utf8encode === "function") {
          callback = utf8encode;
          utf8encode = null;
        }
        var data = packet.data === void 0 ? void 0 : packet.data.buffer || packet.data;
        if (typeof ArrayBuffer !== "undefined" && data instanceof ArrayBuffer) {
          return encodeArrayBuffer(packet, supportsBinary, callback);
        } else if (typeof Blob2 !== "undefined" && data instanceof Blob2) {
          return encodeBlob(packet, supportsBinary, callback);
        }
        if (data && data.base64) {
          return encodeBase64Object(packet, callback);
        }
        var encoded = packets[packet.type];
        if (void 0 !== packet.data) {
          encoded += utf8encode ? utf8.encode(String(packet.data), { strict: false }) : String(packet.data);
        }
        return callback("" + encoded);
      };
      function encodeBase64Object(packet, callback) {
        var message = "b" + exports.packets[packet.type] + packet.data.data;
        return callback(message);
      }
      function encodeArrayBuffer(packet, supportsBinary, callback) {
        if (!supportsBinary) {
          return exports.encodeBase64Packet(packet, callback);
        }
        var data = packet.data;
        var contentArray = new Uint8Array(data);
        var resultBuffer = new Uint8Array(1 + data.byteLength);
        resultBuffer[0] = packets[packet.type];
        for (var i = 0; i < contentArray.length; i++) {
          resultBuffer[i + 1] = contentArray[i];
        }
        return callback(resultBuffer.buffer);
      }
      function encodeBlobAsArrayBuffer(packet, supportsBinary, callback) {
        if (!supportsBinary) {
          return exports.encodeBase64Packet(packet, callback);
        }
        var fr = new FileReader();
        fr.onload = function() {
          exports.encodePacket({ type: packet.type, data: fr.result }, supportsBinary, true, callback);
        };
        return fr.readAsArrayBuffer(packet.data);
      }
      function encodeBlob(packet, supportsBinary, callback) {
        if (!supportsBinary) {
          return exports.encodeBase64Packet(packet, callback);
        }
        if (dontSendBlobs) {
          return encodeBlobAsArrayBuffer(packet, supportsBinary, callback);
        }
        var length = new Uint8Array(1);
        length[0] = packets[packet.type];
        var blob = new Blob2([length.buffer, packet.data]);
        return callback(blob);
      }
      exports.encodeBase64Packet = function(packet, callback) {
        var message = "b" + exports.packets[packet.type];
        if (typeof Blob2 !== "undefined" && packet.data instanceof Blob2) {
          var fr = new FileReader();
          fr.onload = function() {
            var b64 = fr.result.split(",")[1];
            callback(message + b64);
          };
          return fr.readAsDataURL(packet.data);
        }
        var b64data;
        try {
          b64data = String.fromCharCode.apply(null, new Uint8Array(packet.data));
        } catch (e) {
          var typed = new Uint8Array(packet.data);
          var basic = new Array(typed.length);
          for (var i = 0; i < typed.length; i++) {
            basic[i] = typed[i];
          }
          b64data = String.fromCharCode.apply(null, basic);
        }
        message += btoa(b64data);
        return callback(message);
      };
      exports.decodePacket = function(data, binaryType, utf8decode) {
        if (data === void 0) {
          return err;
        }
        if (typeof data === "string") {
          if (data.charAt(0) === "b") {
            return exports.decodeBase64Packet(data.substr(1), binaryType);
          }
          if (utf8decode) {
            data = tryDecode(data);
            if (data === false) {
              return err;
            }
          }
          var type = data.charAt(0);
          if (Number(type) != type || !packetslist[type]) {
            return err;
          }
          if (data.length > 1) {
            return { type: packetslist[type], data: data.substring(1) };
          } else {
            return { type: packetslist[type] };
          }
        }
        var asArray = new Uint8Array(data);
        var type = asArray[0];
        var rest = sliceBuffer(data, 1);
        if (Blob2 && binaryType === "blob") {
          rest = new Blob2([rest]);
        }
        return { type: packetslist[type], data: rest };
      };
      function tryDecode(data) {
        try {
          data = utf8.decode(data, { strict: false });
        } catch (e) {
          return false;
        }
        return data;
      }
      exports.decodeBase64Packet = function(msg, binaryType) {
        var type = packetslist[msg.charAt(0)];
        if (!base64encoder) {
          return { type, data: { base64: true, data: msg.substr(1) } };
        }
        var data = base64encoder.decode(msg.substr(1));
        if (binaryType === "blob" && Blob2) {
          data = new Blob2([data]);
        }
        return { type, data };
      };
      exports.encodePayload = function(packets2, supportsBinary, callback) {
        if (typeof supportsBinary === "function") {
          callback = supportsBinary;
          supportsBinary = null;
        }
        var isBinary = hasBinary(packets2);
        if (supportsBinary && isBinary) {
          if (Blob2 && !dontSendBlobs) {
            return exports.encodePayloadAsBlob(packets2, callback);
          }
          return exports.encodePayloadAsArrayBuffer(packets2, callback);
        }
        if (!packets2.length) {
          return callback("0:");
        }
        function setLengthHeader(message) {
          return message.length + ":" + message;
        }
        function encodeOne(packet, doneCallback) {
          exports.encodePacket(packet, !isBinary ? false : supportsBinary, false, function(message) {
            doneCallback(null, setLengthHeader(message));
          });
        }
        map2(packets2, encodeOne, function(err2, results) {
          return callback(results.join(""));
        });
      };
      function map2(ary, each, done) {
        var result = new Array(ary.length);
        var next = after(ary.length, done);
        var eachWithIndex = function(i2, el, cb) {
          each(el, function(error, msg) {
            result[i2] = msg;
            cb(error, result);
          });
        };
        for (var i = 0; i < ary.length; i++) {
          eachWithIndex(i, ary[i], next);
        }
      }
      exports.decodePayload = function(data, binaryType, callback) {
        if (typeof data !== "string") {
          return exports.decodePayloadAsBinary(data, binaryType, callback);
        }
        if (typeof binaryType === "function") {
          callback = binaryType;
          binaryType = null;
        }
        var packet;
        if (data === "") {
          return callback(err, 0, 1);
        }
        var length = "", n, msg;
        for (var i = 0, l = data.length; i < l; i++) {
          var chr = data.charAt(i);
          if (chr !== ":") {
            length += chr;
            continue;
          }
          if (length === "" || length != (n = Number(length))) {
            return callback(err, 0, 1);
          }
          msg = data.substr(i + 1, n);
          if (length != msg.length) {
            return callback(err, 0, 1);
          }
          if (msg.length) {
            packet = exports.decodePacket(msg, binaryType, false);
            if (err.type === packet.type && err.data === packet.data) {
              return callback(err, 0, 1);
            }
            var ret = callback(packet, i + n, l);
            if (false === ret) return;
          }
          i += n;
          length = "";
        }
        if (length !== "") {
          return callback(err, 0, 1);
        }
      };
      exports.encodePayloadAsArrayBuffer = function(packets2, callback) {
        if (!packets2.length) {
          return callback(new ArrayBuffer(0));
        }
        function encodeOne(packet, doneCallback) {
          exports.encodePacket(packet, true, true, function(data) {
            return doneCallback(null, data);
          });
        }
        map2(packets2, encodeOne, function(err2, encodedPackets) {
          var totalLength = encodedPackets.reduce(function(acc, p) {
            var len;
            if (typeof p === "string") {
              len = p.length;
            } else {
              len = p.byteLength;
            }
            return acc + len.toString().length + len + 2;
          }, 0);
          var resultArray = new Uint8Array(totalLength);
          var bufferIndex = 0;
          encodedPackets.forEach(function(p) {
            var isString2 = typeof p === "string";
            var ab = p;
            if (isString2) {
              var view = new Uint8Array(p.length);
              for (var i = 0; i < p.length; i++) {
                view[i] = p.charCodeAt(i);
              }
              ab = view.buffer;
            }
            if (isString2) {
              resultArray[bufferIndex++] = 0;
            } else {
              resultArray[bufferIndex++] = 1;
            }
            var lenStr = ab.byteLength.toString();
            for (var i = 0; i < lenStr.length; i++) {
              resultArray[bufferIndex++] = parseInt(lenStr[i]);
            }
            resultArray[bufferIndex++] = 255;
            var view = new Uint8Array(ab);
            for (var i = 0; i < view.length; i++) {
              resultArray[bufferIndex++] = view[i];
            }
          });
          return callback(resultArray.buffer);
        });
      };
      exports.encodePayloadAsBlob = function(packets2, callback) {
        function encodeOne(packet, doneCallback) {
          exports.encodePacket(packet, true, true, function(encoded) {
            var binaryIdentifier = new Uint8Array(1);
            binaryIdentifier[0] = 1;
            if (typeof encoded === "string") {
              var view = new Uint8Array(encoded.length);
              for (var i = 0; i < encoded.length; i++) {
                view[i] = encoded.charCodeAt(i);
              }
              encoded = view.buffer;
              binaryIdentifier[0] = 0;
            }
            var len = encoded instanceof ArrayBuffer ? encoded.byteLength : encoded.size;
            var lenStr = len.toString();
            var lengthAry = new Uint8Array(lenStr.length + 1);
            for (var i = 0; i < lenStr.length; i++) {
              lengthAry[i] = parseInt(lenStr[i]);
            }
            lengthAry[lenStr.length] = 255;
            if (Blob2) {
              var blob = new Blob2([binaryIdentifier.buffer, lengthAry.buffer, encoded]);
              doneCallback(null, blob);
            }
          });
        }
        map2(packets2, encodeOne, function(err2, results) {
          return callback(new Blob2(results));
        });
      };
      exports.decodePayloadAsBinary = function(data, binaryType, callback) {
        if (typeof binaryType === "function") {
          callback = binaryType;
          binaryType = null;
        }
        var bufferTail = data;
        var buffers = [];
        while (bufferTail.byteLength > 0) {
          var tailArray = new Uint8Array(bufferTail);
          var isString2 = tailArray[0] === 0;
          var msgLength = "";
          for (var i = 1; ; i++) {
            if (tailArray[i] === 255) break;
            if (msgLength.length > 310) {
              return callback(err, 0, 1);
            }
            msgLength += tailArray[i];
          }
          bufferTail = sliceBuffer(bufferTail, 2 + msgLength.length);
          msgLength = parseInt(msgLength);
          var msg = sliceBuffer(bufferTail, 0, msgLength);
          if (isString2) {
            try {
              msg = String.fromCharCode.apply(null, new Uint8Array(msg));
            } catch (e) {
              var typed = new Uint8Array(msg);
              msg = "";
              for (var i = 0; i < typed.length; i++) {
                msg += String.fromCharCode(typed[i]);
              }
            }
          }
          buffers.push(msg);
          bufferTail = sliceBuffer(bufferTail, msgLength);
        }
        var total = buffers.length;
        buffers.forEach(function(buffer, i2) {
          callback(exports.decodePacket(buffer, binaryType, true), i2, total);
        });
      };
    }
  });

  // node_modules/engine.io-client/lib/transport.js
  var require_transport = __commonJS({
    "node_modules/engine.io-client/lib/transport.js"(exports, module) {
      var parser = require_browser3();
      var Emitter = require_component_emitter();
      module.exports = Transport;
      function Transport(opts) {
        this.path = opts.path;
        this.hostname = opts.hostname;
        this.port = opts.port;
        this.secure = opts.secure;
        this.query = opts.query;
        this.timestampParam = opts.timestampParam;
        this.timestampRequests = opts.timestampRequests;
        this.readyState = "";
        this.agent = opts.agent || false;
        this.socket = opts.socket;
        this.enablesXDR = opts.enablesXDR;
        this.withCredentials = opts.withCredentials;
        this.pfx = opts.pfx;
        this.key = opts.key;
        this.passphrase = opts.passphrase;
        this.cert = opts.cert;
        this.ca = opts.ca;
        this.ciphers = opts.ciphers;
        this.rejectUnauthorized = opts.rejectUnauthorized;
        this.forceNode = opts.forceNode;
        this.isReactNative = opts.isReactNative;
        this.extraHeaders = opts.extraHeaders;
        this.localAddress = opts.localAddress;
      }
      Emitter(Transport.prototype);
      Transport.prototype.onError = function(msg, desc) {
        var err = new Error(msg);
        err.type = "TransportError";
        err.description = desc;
        this.emit("error", err);
        return this;
      };
      Transport.prototype.open = function() {
        if ("closed" === this.readyState || "" === this.readyState) {
          this.readyState = "opening";
          this.doOpen();
        }
        return this;
      };
      Transport.prototype.close = function() {
        if ("opening" === this.readyState || "open" === this.readyState) {
          this.doClose();
          this.onClose();
        }
        return this;
      };
      Transport.prototype.send = function(packets) {
        if ("open" === this.readyState) {
          this.write(packets);
        } else {
          throw new Error("Transport not open");
        }
      };
      Transport.prototype.onOpen = function() {
        this.readyState = "open";
        this.writable = true;
        this.emit("open");
      };
      Transport.prototype.onData = function(data) {
        var packet = parser.decodePacket(data, this.socket.binaryType);
        this.onPacket(packet);
      };
      Transport.prototype.onPacket = function(packet) {
        this.emit("packet", packet);
      };
      Transport.prototype.onClose = function() {
        this.readyState = "closed";
        this.emit("close");
      };
    }
  });

  // node_modules/parseqs/index.js
  var require_parseqs = __commonJS({
    "node_modules/parseqs/index.js"(exports) {
      exports.encode = function(obj) {
        var str = "";
        for (var i in obj) {
          if (obj.hasOwnProperty(i)) {
            if (str.length) str += "&";
            str += encodeURIComponent(i) + "=" + encodeURIComponent(obj[i]);
          }
        }
        return str;
      };
      exports.decode = function(qs) {
        var qry = {};
        var pairs = qs.split("&");
        for (var i = 0, l = pairs.length; i < l; i++) {
          var pair = pairs[i].split("=");
          qry[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]);
        }
        return qry;
      };
    }
  });

  // node_modules/component-inherit/index.js
  var require_component_inherit = __commonJS({
    "node_modules/component-inherit/index.js"(exports, module) {
      module.exports = function(a, b) {
        var fn2 = function() {
        };
        fn2.prototype = b.prototype;
        a.prototype = new fn2();
        a.prototype.constructor = a;
      };
    }
  });

  // node_modules/yeast/index.js
  var require_yeast = __commonJS({
    "node_modules/yeast/index.js"(exports, module) {
      "use strict";
      var alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_".split("");
      var length = 64;
      var map2 = {};
      var seed = 0;
      var i = 0;
      var prev;
      function encode3(num) {
        var encoded = "";
        do {
          encoded = alphabet[num % length] + encoded;
          num = Math.floor(num / length);
        } while (num > 0);
        return encoded;
      }
      function decode(str) {
        var decoded = 0;
        for (i = 0; i < str.length; i++) {
          decoded = decoded * length + map2[str.charAt(i)];
        }
        return decoded;
      }
      function yeast() {
        var now = encode3(+/* @__PURE__ */ new Date());
        if (now !== prev) return seed = 0, prev = now;
        return now + "." + encode3(seed++);
      }
      for (; i < length; i++) map2[alphabet[i]] = i;
      yeast.encode = encode3;
      yeast.decode = decode;
      module.exports = yeast;
    }
  });

  // node_modules/engine.io-client/node_modules/ms/index.js
  var require_ms3 = __commonJS({
    "node_modules/engine.io-client/node_modules/ms/index.js"(exports, module) {
      var s = 1e3;
      var m = s * 60;
      var h = m * 60;
      var d = h * 24;
      var y = d * 365.25;
      module.exports = function(val, options) {
        options = options || {};
        var type = typeof val;
        if (type === "string" && val.length > 0) {
          return parse(val);
        } else if (type === "number" && isNaN(val) === false) {
          return options.long ? fmtLong(val) : fmtShort(val);
        }
        throw new Error(
          "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
        );
      };
      function parse(str) {
        str = String(str);
        if (str.length > 100) {
          return;
        }
        var match = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
          str
        );
        if (!match) {
          return;
        }
        var n = parseFloat(match[1]);
        var type = (match[2] || "ms").toLowerCase();
        switch (type) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return n * y;
          case "days":
          case "day":
          case "d":
            return n * d;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return n * h;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return n * m;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return n * s;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return n;
          default:
            return void 0;
        }
      }
      function fmtShort(ms) {
        if (ms >= d) {
          return Math.round(ms / d) + "d";
        }
        if (ms >= h) {
          return Math.round(ms / h) + "h";
        }
        if (ms >= m) {
          return Math.round(ms / m) + "m";
        }
        if (ms >= s) {
          return Math.round(ms / s) + "s";
        }
        return ms + "ms";
      }
      function fmtLong(ms) {
        return plural(ms, d, "day") || plural(ms, h, "hour") || plural(ms, m, "minute") || plural(ms, s, "second") || ms + " ms";
      }
      function plural(ms, n, name) {
        if (ms < n) {
          return;
        }
        if (ms < n * 1.5) {
          return Math.floor(ms / n) + " " + name;
        }
        return Math.ceil(ms / n) + " " + name + "s";
      }
    }
  });

  // node_modules/engine.io-client/node_modules/debug/src/debug.js
  var require_debug3 = __commonJS({
    "node_modules/engine.io-client/node_modules/debug/src/debug.js"(exports, module) {
      exports = module.exports = createDebug.debug = createDebug["default"] = createDebug;
      exports.coerce = coerce;
      exports.disable = disable;
      exports.enable = enable;
      exports.enabled = enabled;
      exports.humanize = require_ms3();
      exports.instances = [];
      exports.names = [];
      exports.skips = [];
      exports.formatters = {};
      function selectColor(namespace) {
        var hash = 0, i;
        for (i in namespace) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return exports.colors[Math.abs(hash) % exports.colors.length];
      }
      function createDebug(namespace) {
        var prevTime;
        function debug() {
          if (!debug.enabled) return;
          var self2 = debug;
          var curr = +/* @__PURE__ */ new Date();
          var ms = curr - (prevTime || curr);
          self2.diff = ms;
          self2.prev = prevTime;
          self2.curr = curr;
          prevTime = curr;
          var args = new Array(arguments.length);
          for (var i = 0; i < args.length; i++) {
            args[i] = arguments[i];
          }
          args[0] = exports.coerce(args[0]);
          if ("string" !== typeof args[0]) {
            args.unshift("%O");
          }
          var index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, function(match, format) {
            if (match === "%%") return match;
            index++;
            var formatter = exports.formatters[format];
            if ("function" === typeof formatter) {
              var val = args[index];
              match = formatter.call(self2, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          exports.formatArgs.call(self2, args);
          var logFn = debug.log || exports.log || console.log.bind(console);
          logFn.apply(self2, args);
        }
        debug.namespace = namespace;
        debug.enabled = exports.enabled(namespace);
        debug.useColors = exports.useColors();
        debug.color = selectColor(namespace);
        debug.destroy = destroy;
        if ("function" === typeof exports.init) {
          exports.init(debug);
        }
        exports.instances.push(debug);
        return debug;
      }
      function destroy() {
        var index = exports.instances.indexOf(this);
        if (index !== -1) {
          exports.instances.splice(index, 1);
          return true;
        } else {
          return false;
        }
      }
      function enable(namespaces) {
        exports.save(namespaces);
        exports.names = [];
        exports.skips = [];
        var i;
        var split = (typeof namespaces === "string" ? namespaces : "").split(/[\s,]+/);
        var len = split.length;
        for (i = 0; i < len; i++) {
          if (!split[i]) continue;
          namespaces = split[i].replace(/\*/g, ".*?");
          if (namespaces[0] === "-") {
            exports.skips.push(new RegExp("^" + namespaces.substr(1) + "$"));
          } else {
            exports.names.push(new RegExp("^" + namespaces + "$"));
          }
        }
        for (i = 0; i < exports.instances.length; i++) {
          var instance = exports.instances[i];
          instance.enabled = exports.enabled(instance.namespace);
        }
      }
      function disable() {
        exports.enable("");
      }
      function enabled(name) {
        if (name[name.length - 1] === "*") {
          return true;
        }
        var i, len;
        for (i = 0, len = exports.skips.length; i < len; i++) {
          if (exports.skips[i].test(name)) {
            return false;
          }
        }
        for (i = 0, len = exports.names.length; i < len; i++) {
          if (exports.names[i].test(name)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) return val.stack || val.message;
        return val;
      }
    }
  });

  // node_modules/engine.io-client/node_modules/debug/src/browser.js
  var require_browser4 = __commonJS({
    "node_modules/engine.io-client/node_modules/debug/src/browser.js"(exports, module) {
      exports = module.exports = require_debug3();
      exports.log = log;
      exports.formatArgs = formatArgs;
      exports.save = save;
      exports.load = load;
      exports.useColors = useColors;
      exports.storage = "undefined" != typeof chrome && "undefined" != typeof chrome.storage ? chrome.storage.local : localstorage();
      exports.colors = [
        "#0000CC",
        "#0000FF",
        "#0033CC",
        "#0033FF",
        "#0066CC",
        "#0066FF",
        "#0099CC",
        "#0099FF",
        "#00CC00",
        "#00CC33",
        "#00CC66",
        "#00CC99",
        "#00CCCC",
        "#00CCFF",
        "#3300CC",
        "#3300FF",
        "#3333CC",
        "#3333FF",
        "#3366CC",
        "#3366FF",
        "#3399CC",
        "#3399FF",
        "#33CC00",
        "#33CC33",
        "#33CC66",
        "#33CC99",
        "#33CCCC",
        "#33CCFF",
        "#6600CC",
        "#6600FF",
        "#6633CC",
        "#6633FF",
        "#66CC00",
        "#66CC33",
        "#9900CC",
        "#9900FF",
        "#9933CC",
        "#9933FF",
        "#99CC00",
        "#99CC33",
        "#CC0000",
        "#CC0033",
        "#CC0066",
        "#CC0099",
        "#CC00CC",
        "#CC00FF",
        "#CC3300",
        "#CC3333",
        "#CC3366",
        "#CC3399",
        "#CC33CC",
        "#CC33FF",
        "#CC6600",
        "#CC6633",
        "#CC9900",
        "#CC9933",
        "#CCCC00",
        "#CCCC33",
        "#FF0000",
        "#FF0033",
        "#FF0066",
        "#FF0099",
        "#FF00CC",
        "#FF00FF",
        "#FF3300",
        "#FF3333",
        "#FF3366",
        "#FF3399",
        "#FF33CC",
        "#FF33FF",
        "#FF6600",
        "#FF6633",
        "#FF9900",
        "#FF9933",
        "#FFCC00",
        "#FFCC33"
      ];
      function useColors() {
        if (typeof window !== "undefined" && window.process && window.process.type === "renderer") {
          return true;
        }
        if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
          return false;
        }
        return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
        typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
        // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
        typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
      }
      exports.formatters.j = function(v) {
        try {
          return JSON.stringify(v);
        } catch (err) {
          return "[UnexpectedJSONParseError]: " + err.message;
        }
      };
      function formatArgs(args) {
        var useColors2 = this.useColors;
        args[0] = (useColors2 ? "%c" : "") + this.namespace + (useColors2 ? " %c" : " ") + args[0] + (useColors2 ? "%c " : " ") + "+" + exports.humanize(this.diff);
        if (!useColors2) return;
        var c = "color: " + this.color;
        args.splice(1, 0, c, "color: inherit");
        var index = 0;
        var lastC = 0;
        args[0].replace(/%[a-zA-Z%]/g, function(match) {
          if ("%%" === match) return;
          index++;
          if ("%c" === match) {
            lastC = index;
          }
        });
        args.splice(lastC, 0, c);
      }
      function log() {
        return "object" === typeof console && console.log && Function.prototype.apply.call(console.log, console, arguments);
      }
      function save(namespaces) {
        try {
          if (null == namespaces) {
            exports.storage.removeItem("debug");
          } else {
            exports.storage.debug = namespaces;
          }
        } catch (e) {
        }
      }
      function load() {
        var r;
        try {
          r = exports.storage.debug;
        } catch (e) {
        }
        if (!r && typeof process !== "undefined" && "env" in process) {
          r = process.env.DEBUG;
        }
        return r;
      }
      exports.enable(load());
      function localstorage() {
        try {
          return window.localStorage;
        } catch (e) {
        }
      }
    }
  });

  // node_modules/engine.io-client/lib/transports/polling.js
  var require_polling = __commonJS({
    "node_modules/engine.io-client/lib/transports/polling.js"(exports, module) {
      var Transport = require_transport();
      var parseqs = require_parseqs();
      var parser = require_browser3();
      var inherit = require_component_inherit();
      var yeast = require_yeast();
      var debug = require_browser4()("engine.io-client:polling");
      module.exports = Polling;
      var hasXHR2 = (function() {
        var XMLHttpRequest2 = require_xmlhttprequest_browser();
        var xhr = new XMLHttpRequest2({ xdomain: false });
        return null != xhr.responseType;
      })();
      function Polling(opts) {
        var forceBase64 = opts && opts.forceBase64;
        if (!hasXHR2 || forceBase64) {
          this.supportsBinary = false;
        }
        Transport.call(this, opts);
      }
      inherit(Polling, Transport);
      Polling.prototype.name = "polling";
      Polling.prototype.doOpen = function() {
        this.poll();
      };
      Polling.prototype.pause = function(onPause) {
        var self2 = this;
        this.readyState = "pausing";
        function pause() {
          debug("paused");
          self2.readyState = "paused";
          onPause();
        }
        if (this.polling || !this.writable) {
          var total = 0;
          if (this.polling) {
            debug("we are currently polling - waiting to pause");
            total++;
            this.once("pollComplete", function() {
              debug("pre-pause polling complete");
              --total || pause();
            });
          }
          if (!this.writable) {
            debug("we are currently writing - waiting to pause");
            total++;
            this.once("drain", function() {
              debug("pre-pause writing complete");
              --total || pause();
            });
          }
        } else {
          pause();
        }
      };
      Polling.prototype.poll = function() {
        debug("polling");
        this.polling = true;
        this.doPoll();
        this.emit("poll");
      };
      Polling.prototype.onData = function(data) {
        var self2 = this;
        debug("polling got data %s", data);
        var callback = function(packet, index, total) {
          if ("opening" === self2.readyState && packet.type === "open") {
            self2.onOpen();
          }
          if ("close" === packet.type) {
            self2.onClose();
            return false;
          }
          self2.onPacket(packet);
        };
        parser.decodePayload(data, this.socket.binaryType, callback);
        if ("closed" !== this.readyState) {
          this.polling = false;
          this.emit("pollComplete");
          if ("open" === this.readyState) {
            this.poll();
          } else {
            debug('ignoring poll - transport state "%s"', this.readyState);
          }
        }
      };
      Polling.prototype.doClose = function() {
        var self2 = this;
        function close() {
          debug("writing close packet");
          self2.write([{ type: "close" }]);
        }
        if ("open" === this.readyState) {
          debug("transport open - closing");
          close();
        } else {
          debug("transport not open - deferring close");
          this.once("open", close);
        }
      };
      Polling.prototype.write = function(packets) {
        var self2 = this;
        this.writable = false;
        var callbackfn = function() {
          self2.writable = true;
          self2.emit("drain");
        };
        parser.encodePayload(packets, this.supportsBinary, function(data) {
          self2.doWrite(data, callbackfn);
        });
      };
      Polling.prototype.uri = function() {
        var query = this.query || {};
        var schema = this.secure ? "https" : "http";
        var port = "";
        if (false !== this.timestampRequests) {
          query[this.timestampParam] = yeast();
        }
        if (!this.supportsBinary && !query.sid) {
          query.b64 = 1;
        }
        query = parseqs.encode(query);
        if (this.port && ("https" === schema && Number(this.port) !== 443 || "http" === schema && Number(this.port) !== 80)) {
          port = ":" + this.port;
        }
        if (query.length) {
          query = "?" + query;
        }
        var ipv6 = this.hostname.indexOf(":") !== -1;
        return schema + "://" + (ipv6 ? "[" + this.hostname + "]" : this.hostname) + port + this.path + query;
      };
    }
  });

  // node_modules/engine.io-client/lib/transports/polling-xhr.js
  var require_polling_xhr = __commonJS({
    "node_modules/engine.io-client/lib/transports/polling-xhr.js"(exports, module) {
      var XMLHttpRequest2 = require_xmlhttprequest_browser();
      var Polling = require_polling();
      var Emitter = require_component_emitter();
      var inherit = require_component_inherit();
      var debug = require_browser4()("engine.io-client:polling-xhr");
      var globalThis2 = require_globalThis_browser();
      module.exports = XHR;
      module.exports.Request = Request;
      function empty2() {
      }
      function XHR(opts) {
        Polling.call(this, opts);
        this.requestTimeout = opts.requestTimeout;
        this.extraHeaders = opts.extraHeaders;
        if (typeof location !== "undefined") {
          var isSSL = "https:" === location.protocol;
          var port = location.port;
          if (!port) {
            port = isSSL ? 443 : 80;
          }
          this.xd = typeof location !== "undefined" && opts.hostname !== location.hostname || port !== opts.port;
          this.xs = opts.secure !== isSSL;
        }
      }
      inherit(XHR, Polling);
      XHR.prototype.supportsBinary = true;
      XHR.prototype.request = function(opts) {
        opts = opts || {};
        opts.uri = this.uri();
        opts.xd = this.xd;
        opts.xs = this.xs;
        opts.agent = this.agent || false;
        opts.supportsBinary = this.supportsBinary;
        opts.enablesXDR = this.enablesXDR;
        opts.withCredentials = this.withCredentials;
        opts.pfx = this.pfx;
        opts.key = this.key;
        opts.passphrase = this.passphrase;
        opts.cert = this.cert;
        opts.ca = this.ca;
        opts.ciphers = this.ciphers;
        opts.rejectUnauthorized = this.rejectUnauthorized;
        opts.requestTimeout = this.requestTimeout;
        opts.extraHeaders = this.extraHeaders;
        return new Request(opts);
      };
      XHR.prototype.doWrite = function(data, fn2) {
        var isBinary = typeof data !== "string" && data !== void 0;
        var req = this.request({ method: "POST", data, isBinary });
        var self2 = this;
        req.on("success", fn2);
        req.on("error", function(err) {
          self2.onError("xhr post error", err);
        });
        this.sendXhr = req;
      };
      XHR.prototype.doPoll = function() {
        debug("xhr poll");
        var req = this.request();
        var self2 = this;
        req.on("data", function(data) {
          self2.onData(data);
        });
        req.on("error", function(err) {
          self2.onError("xhr poll error", err);
        });
        this.pollXhr = req;
      };
      function Request(opts) {
        this.method = opts.method || "GET";
        this.uri = opts.uri;
        this.xd = !!opts.xd;
        this.xs = !!opts.xs;
        this.async = false !== opts.async;
        this.data = void 0 !== opts.data ? opts.data : null;
        this.agent = opts.agent;
        this.isBinary = opts.isBinary;
        this.supportsBinary = opts.supportsBinary;
        this.enablesXDR = opts.enablesXDR;
        this.withCredentials = opts.withCredentials;
        this.requestTimeout = opts.requestTimeout;
        this.pfx = opts.pfx;
        this.key = opts.key;
        this.passphrase = opts.passphrase;
        this.cert = opts.cert;
        this.ca = opts.ca;
        this.ciphers = opts.ciphers;
        this.rejectUnauthorized = opts.rejectUnauthorized;
        this.extraHeaders = opts.extraHeaders;
        this.create();
      }
      Emitter(Request.prototype);
      Request.prototype.create = function() {
        var opts = { agent: this.agent, xdomain: this.xd, xscheme: this.xs, enablesXDR: this.enablesXDR };
        opts.pfx = this.pfx;
        opts.key = this.key;
        opts.passphrase = this.passphrase;
        opts.cert = this.cert;
        opts.ca = this.ca;
        opts.ciphers = this.ciphers;
        opts.rejectUnauthorized = this.rejectUnauthorized;
        var xhr = this.xhr = new XMLHttpRequest2(opts);
        var self2 = this;
        try {
          debug("xhr open %s: %s", this.method, this.uri);
          xhr.open(this.method, this.uri, this.async);
          try {
            if (this.extraHeaders) {
              xhr.setDisableHeaderCheck && xhr.setDisableHeaderCheck(true);
              for (var i in this.extraHeaders) {
                if (this.extraHeaders.hasOwnProperty(i)) {
                  xhr.setRequestHeader(i, this.extraHeaders[i]);
                }
              }
            }
          } catch (e) {
          }
          if ("POST" === this.method) {
            try {
              if (this.isBinary) {
                xhr.setRequestHeader("Content-type", "application/octet-stream");
              } else {
                xhr.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
              }
            } catch (e) {
            }
          }
          try {
            xhr.setRequestHeader("Accept", "*/*");
          } catch (e) {
          }
          if ("withCredentials" in xhr) {
            xhr.withCredentials = this.withCredentials;
          }
          if (this.requestTimeout) {
            xhr.timeout = this.requestTimeout;
          }
          if (this.hasXDR()) {
            xhr.onload = function() {
              self2.onLoad();
            };
            xhr.onerror = function() {
              self2.onError(xhr.responseText);
            };
          } else {
            xhr.onreadystatechange = function() {
              if (xhr.readyState === 2) {
                try {
                  var contentType = xhr.getResponseHeader("Content-Type");
                  if (self2.supportsBinary && contentType === "application/octet-stream" || contentType === "application/octet-stream; charset=UTF-8") {
                    xhr.responseType = "arraybuffer";
                  }
                } catch (e) {
                }
              }
              if (4 !== xhr.readyState) return;
              if (200 === xhr.status || 1223 === xhr.status) {
                self2.onLoad();
              } else {
                setTimeout(function() {
                  self2.onError(typeof xhr.status === "number" ? xhr.status : 0);
                }, 0);
              }
            };
          }
          debug("xhr data %s", this.data);
          xhr.send(this.data);
        } catch (e) {
          setTimeout(function() {
            self2.onError(e);
          }, 0);
          return;
        }
        if (typeof document !== "undefined") {
          this.index = Request.requestsCount++;
          Request.requests[this.index] = this;
        }
      };
      Request.prototype.onSuccess = function() {
        this.emit("success");
        this.cleanup();
      };
      Request.prototype.onData = function(data) {
        this.emit("data", data);
        this.onSuccess();
      };
      Request.prototype.onError = function(err) {
        this.emit("error", err);
        this.cleanup(true);
      };
      Request.prototype.cleanup = function(fromError) {
        if ("undefined" === typeof this.xhr || null === this.xhr) {
          return;
        }
        if (this.hasXDR()) {
          this.xhr.onload = this.xhr.onerror = empty2;
        } else {
          this.xhr.onreadystatechange = empty2;
        }
        if (fromError) {
          try {
            this.xhr.abort();
          } catch (e) {
          }
        }
        if (typeof document !== "undefined") {
          delete Request.requests[this.index];
        }
        this.xhr = null;
      };
      Request.prototype.onLoad = function() {
        var data;
        try {
          var contentType;
          try {
            contentType = this.xhr.getResponseHeader("Content-Type");
          } catch (e) {
          }
          if (contentType === "application/octet-stream" || contentType === "application/octet-stream; charset=UTF-8") {
            data = this.xhr.response || this.xhr.responseText;
          } else {
            data = this.xhr.responseText;
          }
        } catch (e) {
          this.onError(e);
        }
        if (null != data) {
          this.onData(data);
        }
      };
      Request.prototype.hasXDR = function() {
        return typeof XDomainRequest !== "undefined" && !this.xs && this.enablesXDR;
      };
      Request.prototype.abort = function() {
        this.cleanup();
      };
      Request.requestsCount = 0;
      Request.requests = {};
      if (typeof document !== "undefined") {
        if (typeof attachEvent === "function") {
          attachEvent("onunload", unloadHandler);
        } else if (typeof addEventListener === "function") {
          terminationEvent = "onpagehide" in globalThis2 ? "pagehide" : "unload";
          addEventListener(terminationEvent, unloadHandler, false);
        }
      }
      var terminationEvent;
      function unloadHandler() {
        for (var i in Request.requests) {
          if (Request.requests.hasOwnProperty(i)) {
            Request.requests[i].abort();
          }
        }
      }
    }
  });

  // node_modules/engine.io-client/lib/transports/polling-jsonp.js
  var require_polling_jsonp = __commonJS({
    "node_modules/engine.io-client/lib/transports/polling-jsonp.js"(exports, module) {
      var Polling = require_polling();
      var inherit = require_component_inherit();
      var globalThis2 = require_globalThis_browser();
      module.exports = JSONPPolling;
      var rNewline = /\n/g;
      var rEscapedNewline = /\\n/g;
      var callbacks;
      function empty2() {
      }
      function JSONPPolling(opts) {
        Polling.call(this, opts);
        this.query = this.query || {};
        if (!callbacks) {
          callbacks = globalThis2.___eio = globalThis2.___eio || [];
        }
        this.index = callbacks.length;
        var self2 = this;
        callbacks.push(function(msg) {
          self2.onData(msg);
        });
        this.query.j = this.index;
        if (typeof addEventListener === "function") {
          addEventListener("beforeunload", function() {
            if (self2.script) self2.script.onerror = empty2;
          }, false);
        }
      }
      inherit(JSONPPolling, Polling);
      JSONPPolling.prototype.supportsBinary = false;
      JSONPPolling.prototype.doClose = function() {
        if (this.script) {
          this.script.parentNode.removeChild(this.script);
          this.script = null;
        }
        if (this.form) {
          this.form.parentNode.removeChild(this.form);
          this.form = null;
          this.iframe = null;
        }
        Polling.prototype.doClose.call(this);
      };
      JSONPPolling.prototype.doPoll = function() {
        var self2 = this;
        var script = document.createElement("script");
        if (this.script) {
          this.script.parentNode.removeChild(this.script);
          this.script = null;
        }
        script.async = true;
        script.src = this.uri();
        script.onerror = function(e) {
          self2.onError("jsonp poll error", e);
        };
        var insertAt = document.getElementsByTagName("script")[0];
        if (insertAt) {
          insertAt.parentNode.insertBefore(script, insertAt);
        } else {
          (document.head || document.body).appendChild(script);
        }
        this.script = script;
        var isUAgecko = "undefined" !== typeof navigator && /gecko/i.test(navigator.userAgent);
        if (isUAgecko) {
          setTimeout(function() {
            var iframe = document.createElement("iframe");
            document.body.appendChild(iframe);
            document.body.removeChild(iframe);
          }, 100);
        }
      };
      JSONPPolling.prototype.doWrite = function(data, fn2) {
        var self2 = this;
        if (!this.form) {
          var form = document.createElement("form");
          var area = document.createElement("textarea");
          var id = this.iframeId = "eio_iframe_" + this.index;
          var iframe;
          form.className = "socketio";
          form.style.position = "absolute";
          form.style.top = "-1000px";
          form.style.left = "-1000px";
          form.target = id;
          form.method = "POST";
          form.setAttribute("accept-charset", "utf-8");
          area.name = "d";
          form.appendChild(area);
          document.body.appendChild(form);
          this.form = form;
          this.area = area;
        }
        this.form.action = this.uri();
        function complete() {
          initIframe();
          fn2();
        }
        function initIframe() {
          if (self2.iframe) {
            try {
              self2.form.removeChild(self2.iframe);
            } catch (e) {
              self2.onError("jsonp polling iframe removal error", e);
            }
          }
          try {
            var html = '<iframe src="javascript:0" name="' + self2.iframeId + '">';
            iframe = document.createElement(html);
          } catch (e) {
            iframe = document.createElement("iframe");
            iframe.name = self2.iframeId;
            iframe.src = "javascript:0";
          }
          iframe.id = self2.iframeId;
          self2.form.appendChild(iframe);
          self2.iframe = iframe;
        }
        initIframe();
        data = data.replace(rEscapedNewline, "\\\n");
        this.area.value = data.replace(rNewline, "\\n");
        try {
          this.form.submit();
        } catch (e) {
        }
        if (this.iframe.attachEvent) {
          this.iframe.onreadystatechange = function() {
            if (self2.iframe.readyState === "complete") {
              complete();
            }
          };
        } else {
          this.iframe.onload = complete;
        }
      };
    }
  });

  // (disabled):node_modules/engine.io-client/node_modules/ws/browser.js
  var require_browser5 = __commonJS({
    "(disabled):node_modules/engine.io-client/node_modules/ws/browser.js"() {
    }
  });

  // node_modules/engine.io-client/lib/transports/websocket.js
  var require_websocket = __commonJS({
    "node_modules/engine.io-client/lib/transports/websocket.js"(exports, module) {
      var Transport = require_transport();
      var parser = require_browser3();
      var parseqs = require_parseqs();
      var inherit = require_component_inherit();
      var yeast = require_yeast();
      var debug = require_browser4()("engine.io-client:websocket");
      var BrowserWebSocket;
      var NodeWebSocket;
      if (typeof WebSocket !== "undefined") {
        BrowserWebSocket = WebSocket;
      } else if (typeof self !== "undefined") {
        BrowserWebSocket = self.WebSocket || self.MozWebSocket;
      }
      if (typeof window === "undefined") {
        try {
          NodeWebSocket = require_browser5();
        } catch (e) {
        }
      }
      var WebSocketImpl = BrowserWebSocket || NodeWebSocket;
      module.exports = WS;
      function WS(opts) {
        var forceBase64 = opts && opts.forceBase64;
        if (forceBase64) {
          this.supportsBinary = false;
        }
        this.perMessageDeflate = opts.perMessageDeflate;
        this.usingBrowserWebSocket = BrowserWebSocket && !opts.forceNode;
        this.protocols = opts.protocols;
        if (!this.usingBrowserWebSocket) {
          WebSocketImpl = NodeWebSocket;
        }
        Transport.call(this, opts);
      }
      inherit(WS, Transport);
      WS.prototype.name = "websocket";
      WS.prototype.supportsBinary = true;
      WS.prototype.doOpen = function() {
        if (!this.check()) {
          return;
        }
        var uri = this.uri();
        var protocols = this.protocols;
        var opts = {};
        if (!this.isReactNative) {
          opts.agent = this.agent;
          opts.perMessageDeflate = this.perMessageDeflate;
          opts.pfx = this.pfx;
          opts.key = this.key;
          opts.passphrase = this.passphrase;
          opts.cert = this.cert;
          opts.ca = this.ca;
          opts.ciphers = this.ciphers;
          opts.rejectUnauthorized = this.rejectUnauthorized;
        }
        if (this.extraHeaders) {
          opts.headers = this.extraHeaders;
        }
        if (this.localAddress) {
          opts.localAddress = this.localAddress;
        }
        try {
          this.ws = this.usingBrowserWebSocket && !this.isReactNative ? protocols ? new WebSocketImpl(uri, protocols) : new WebSocketImpl(uri) : new WebSocketImpl(uri, protocols, opts);
        } catch (err) {
          return this.emit("error", err);
        }
        if (this.ws.binaryType === void 0) {
          this.supportsBinary = false;
        }
        if (this.ws.supports && this.ws.supports.binary) {
          this.supportsBinary = true;
          this.ws.binaryType = "nodebuffer";
        } else {
          this.ws.binaryType = "arraybuffer";
        }
        this.addEventListeners();
      };
      WS.prototype.addEventListeners = function() {
        var self2 = this;
        this.ws.onopen = function() {
          self2.onOpen();
        };
        this.ws.onclose = function() {
          self2.onClose();
        };
        this.ws.onmessage = function(ev) {
          self2.onData(ev.data);
        };
        this.ws.onerror = function(e) {
          self2.onError("websocket error", e);
        };
      };
      WS.prototype.write = function(packets) {
        var self2 = this;
        this.writable = false;
        var total = packets.length;
        for (var i = 0, l = total; i < l; i++) {
          (function(packet) {
            parser.encodePacket(packet, self2.supportsBinary, function(data) {
              if (!self2.usingBrowserWebSocket) {
                var opts = {};
                if (packet.options) {
                  opts.compress = packet.options.compress;
                }
                if (self2.perMessageDeflate) {
                  var len = "string" === typeof data ? Buffer.byteLength(data) : data.length;
                  if (len < self2.perMessageDeflate.threshold) {
                    opts.compress = false;
                  }
                }
              }
              try {
                if (self2.usingBrowserWebSocket) {
                  self2.ws.send(data);
                } else {
                  self2.ws.send(data, opts);
                }
              } catch (e) {
                debug("websocket closed before onclose event");
              }
              --total || done();
            });
          })(packets[i]);
        }
        function done() {
          self2.emit("flush");
          setTimeout(function() {
            self2.writable = true;
            self2.emit("drain");
          }, 0);
        }
      };
      WS.prototype.onClose = function() {
        Transport.prototype.onClose.call(this);
      };
      WS.prototype.doClose = function() {
        if (typeof this.ws !== "undefined") {
          this.ws.onerror = function() {
          };
          this.ws.close();
        }
      };
      WS.prototype.uri = function() {
        var query = this.query || {};
        var schema = this.secure ? "wss" : "ws";
        var port = "";
        if (this.port && ("wss" === schema && Number(this.port) !== 443 || "ws" === schema && Number(this.port) !== 80)) {
          port = ":" + this.port;
        }
        if (this.timestampRequests) {
          query[this.timestampParam] = yeast();
        }
        if (!this.supportsBinary) {
          query.b64 = 1;
        }
        query = parseqs.encode(query);
        if (query.length) {
          query = "?" + query;
        }
        var ipv6 = this.hostname.indexOf(":") !== -1;
        return schema + "://" + (ipv6 ? "[" + this.hostname + "]" : this.hostname) + port + this.path + query;
      };
      WS.prototype.check = function() {
        return !!WebSocketImpl && !("__initialize" in WebSocketImpl && this.name === WS.prototype.name);
      };
    }
  });

  // node_modules/engine.io-client/lib/transports/index.js
  var require_transports = __commonJS({
    "node_modules/engine.io-client/lib/transports/index.js"(exports) {
      var XMLHttpRequest2 = require_xmlhttprequest_browser();
      var XHR = require_polling_xhr();
      var JSONP = require_polling_jsonp();
      var websocket = require_websocket();
      exports.polling = polling;
      exports.websocket = websocket;
      function polling(opts) {
        var xhr;
        var xd = false;
        var xs = false;
        var jsonp = false !== opts.jsonp;
        if (typeof location !== "undefined") {
          var isSSL = "https:" === location.protocol;
          var port = location.port;
          if (!port) {
            port = isSSL ? 443 : 80;
          }
          xd = opts.hostname !== location.hostname || port !== opts.port;
          xs = opts.secure !== isSSL;
        }
        opts.xdomain = xd;
        opts.xscheme = xs;
        xhr = new XMLHttpRequest2(opts);
        if ("open" in xhr && !opts.forceJSONP) {
          return new XHR(opts);
        } else {
          if (!jsonp) throw new Error("JSONP disabled");
          return new JSONP(opts);
        }
      }
    }
  });

  // node_modules/indexof/index.js
  var require_indexof = __commonJS({
    "node_modules/indexof/index.js"(exports, module) {
      var indexOf = [].indexOf;
      module.exports = function(arr, obj) {
        if (indexOf) return arr.indexOf(obj);
        for (var i = 0; i < arr.length; ++i) {
          if (arr[i] === obj) return i;
        }
        return -1;
      };
    }
  });

  // node_modules/engine.io-client/lib/socket.js
  var require_socket2 = __commonJS({
    "node_modules/engine.io-client/lib/socket.js"(exports, module) {
      var transports = require_transports();
      var Emitter = require_component_emitter();
      var debug = require_browser4()("engine.io-client:socket");
      var index = require_indexof();
      var parser = require_browser3();
      var parseuri = require_parseuri();
      var parseqs = require_parseqs();
      module.exports = Socket;
      function Socket(uri, opts) {
        if (!(this instanceof Socket)) return new Socket(uri, opts);
        opts = opts || {};
        if (uri && "object" === typeof uri) {
          opts = uri;
          uri = null;
        }
        if (uri) {
          uri = parseuri(uri);
          opts.hostname = uri.host;
          opts.secure = uri.protocol === "https" || uri.protocol === "wss";
          opts.port = uri.port;
          if (uri.query) opts.query = uri.query;
        } else if (opts.host) {
          opts.hostname = parseuri(opts.host).host;
        }
        this.secure = null != opts.secure ? opts.secure : typeof location !== "undefined" && "https:" === location.protocol;
        if (opts.hostname && !opts.port) {
          opts.port = this.secure ? "443" : "80";
        }
        this.agent = opts.agent || false;
        this.hostname = opts.hostname || (typeof location !== "undefined" ? location.hostname : "localhost");
        this.port = opts.port || (typeof location !== "undefined" && location.port ? location.port : this.secure ? 443 : 80);
        this.query = opts.query || {};
        if ("string" === typeof this.query) this.query = parseqs.decode(this.query);
        this.upgrade = false !== opts.upgrade;
        this.path = (opts.path || "/engine.io").replace(/\/$/, "") + "/";
        this.forceJSONP = !!opts.forceJSONP;
        this.jsonp = false !== opts.jsonp;
        this.forceBase64 = !!opts.forceBase64;
        this.enablesXDR = !!opts.enablesXDR;
        this.withCredentials = false !== opts.withCredentials;
        this.timestampParam = opts.timestampParam || "t";
        this.timestampRequests = opts.timestampRequests;
        this.transports = opts.transports || ["polling", "websocket"];
        this.transportOptions = opts.transportOptions || {};
        this.readyState = "";
        this.writeBuffer = [];
        this.prevBufferLen = 0;
        this.policyPort = opts.policyPort || 843;
        this.rememberUpgrade = opts.rememberUpgrade || false;
        this.binaryType = null;
        this.onlyBinaryUpgrades = opts.onlyBinaryUpgrades;
        this.perMessageDeflate = false !== opts.perMessageDeflate ? opts.perMessageDeflate || {} : false;
        if (true === this.perMessageDeflate) this.perMessageDeflate = {};
        if (this.perMessageDeflate && null == this.perMessageDeflate.threshold) {
          this.perMessageDeflate.threshold = 1024;
        }
        this.pfx = opts.pfx || void 0;
        this.key = opts.key || void 0;
        this.passphrase = opts.passphrase || void 0;
        this.cert = opts.cert || void 0;
        this.ca = opts.ca || void 0;
        this.ciphers = opts.ciphers || void 0;
        this.rejectUnauthorized = opts.rejectUnauthorized === void 0 ? true : opts.rejectUnauthorized;
        this.forceNode = !!opts.forceNode;
        this.isReactNative = typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";
        if (typeof self === "undefined" || this.isReactNative) {
          if (opts.extraHeaders && Object.keys(opts.extraHeaders).length > 0) {
            this.extraHeaders = opts.extraHeaders;
          }
          if (opts.localAddress) {
            this.localAddress = opts.localAddress;
          }
        }
        this.id = null;
        this.upgrades = null;
        this.pingInterval = null;
        this.pingTimeout = null;
        this.pingIntervalTimer = null;
        this.pingTimeoutTimer = null;
        this.open();
      }
      Socket.priorWebsocketSuccess = false;
      Emitter(Socket.prototype);
      Socket.protocol = parser.protocol;
      Socket.Socket = Socket;
      Socket.Transport = require_transport();
      Socket.transports = require_transports();
      Socket.parser = require_browser3();
      Socket.prototype.createTransport = function(name) {
        debug('creating transport "%s"', name);
        var query = clone2(this.query);
        query.EIO = parser.protocol;
        query.transport = name;
        var options = this.transportOptions[name] || {};
        if (this.id) query.sid = this.id;
        var transport = new transports[name]({
          query,
          socket: this,
          agent: options.agent || this.agent,
          hostname: options.hostname || this.hostname,
          port: options.port || this.port,
          secure: options.secure || this.secure,
          path: options.path || this.path,
          forceJSONP: options.forceJSONP || this.forceJSONP,
          jsonp: options.jsonp || this.jsonp,
          forceBase64: options.forceBase64 || this.forceBase64,
          enablesXDR: options.enablesXDR || this.enablesXDR,
          withCredentials: options.withCredentials || this.withCredentials,
          timestampRequests: options.timestampRequests || this.timestampRequests,
          timestampParam: options.timestampParam || this.timestampParam,
          policyPort: options.policyPort || this.policyPort,
          pfx: options.pfx || this.pfx,
          key: options.key || this.key,
          passphrase: options.passphrase || this.passphrase,
          cert: options.cert || this.cert,
          ca: options.ca || this.ca,
          ciphers: options.ciphers || this.ciphers,
          rejectUnauthorized: options.rejectUnauthorized || this.rejectUnauthorized,
          perMessageDeflate: options.perMessageDeflate || this.perMessageDeflate,
          extraHeaders: options.extraHeaders || this.extraHeaders,
          forceNode: options.forceNode || this.forceNode,
          localAddress: options.localAddress || this.localAddress,
          requestTimeout: options.requestTimeout || this.requestTimeout,
          protocols: options.protocols || void 0,
          isReactNative: this.isReactNative
        });
        return transport;
      };
      function clone2(obj) {
        var o = {};
        for (var i in obj) {
          if (obj.hasOwnProperty(i)) {
            o[i] = obj[i];
          }
        }
        return o;
      }
      Socket.prototype.open = function() {
        var transport;
        if (this.rememberUpgrade && Socket.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1) {
          transport = "websocket";
        } else if (0 === this.transports.length) {
          var self2 = this;
          setTimeout(function() {
            self2.emit("error", "No transports available");
          }, 0);
          return;
        } else {
          transport = this.transports[0];
        }
        this.readyState = "opening";
        try {
          transport = this.createTransport(transport);
        } catch (e) {
          this.transports.shift();
          this.open();
          return;
        }
        transport.open();
        this.setTransport(transport);
      };
      Socket.prototype.setTransport = function(transport) {
        debug("setting transport %s", transport.name);
        var self2 = this;
        if (this.transport) {
          debug("clearing existing transport %s", this.transport.name);
          this.transport.removeAllListeners();
        }
        this.transport = transport;
        transport.on("drain", function() {
          self2.onDrain();
        }).on("packet", function(packet) {
          self2.onPacket(packet);
        }).on("error", function(e) {
          self2.onError(e);
        }).on("close", function() {
          self2.onClose("transport close");
        });
      };
      Socket.prototype.probe = function(name) {
        debug('probing transport "%s"', name);
        var transport = this.createTransport(name, { probe: 1 });
        var failed = false;
        var self2 = this;
        Socket.priorWebsocketSuccess = false;
        function onTransportOpen() {
          if (self2.onlyBinaryUpgrades) {
            var upgradeLosesBinary = !this.supportsBinary && self2.transport.supportsBinary;
            failed = failed || upgradeLosesBinary;
          }
          if (failed) return;
          debug('probe transport "%s" opened', name);
          transport.send([{ type: "ping", data: "probe" }]);
          transport.once("packet", function(msg) {
            if (failed) return;
            if ("pong" === msg.type && "probe" === msg.data) {
              debug('probe transport "%s" pong', name);
              self2.upgrading = true;
              self2.emit("upgrading", transport);
              if (!transport) return;
              Socket.priorWebsocketSuccess = "websocket" === transport.name;
              debug('pausing current transport "%s"', self2.transport.name);
              self2.transport.pause(function() {
                if (failed) return;
                if ("closed" === self2.readyState) return;
                debug("changing transport and sending upgrade packet");
                cleanup();
                self2.setTransport(transport);
                transport.send([{ type: "upgrade" }]);
                self2.emit("upgrade", transport);
                transport = null;
                self2.upgrading = false;
                self2.flush();
              });
            } else {
              debug('probe transport "%s" failed', name);
              var err = new Error("probe error");
              err.transport = transport.name;
              self2.emit("upgradeError", err);
            }
          });
        }
        function freezeTransport() {
          if (failed) return;
          failed = true;
          cleanup();
          transport.close();
          transport = null;
        }
        function onerror(err) {
          var error = new Error("probe error: " + err);
          error.transport = transport.name;
          freezeTransport();
          debug('probe transport "%s" failed because of error: %s', name, err);
          self2.emit("upgradeError", error);
        }
        function onTransportClose() {
          onerror("transport closed");
        }
        function onclose() {
          onerror("socket closed");
        }
        function onupgrade(to) {
          if (transport && to.name !== transport.name) {
            debug('"%s" works - aborting "%s"', to.name, transport.name);
            freezeTransport();
          }
        }
        function cleanup() {
          transport.removeListener("open", onTransportOpen);
          transport.removeListener("error", onerror);
          transport.removeListener("close", onTransportClose);
          self2.removeListener("close", onclose);
          self2.removeListener("upgrading", onupgrade);
        }
        transport.once("open", onTransportOpen);
        transport.once("error", onerror);
        transport.once("close", onTransportClose);
        this.once("close", onclose);
        this.once("upgrading", onupgrade);
        transport.open();
      };
      Socket.prototype.onOpen = function() {
        debug("socket open");
        this.readyState = "open";
        Socket.priorWebsocketSuccess = "websocket" === this.transport.name;
        this.emit("open");
        this.flush();
        if ("open" === this.readyState && this.upgrade && this.transport.pause) {
          debug("starting upgrade probes");
          for (var i = 0, l = this.upgrades.length; i < l; i++) {
            this.probe(this.upgrades[i]);
          }
        }
      };
      Socket.prototype.onPacket = function(packet) {
        if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
          debug('socket receive: type "%s", data "%s"', packet.type, packet.data);
          this.emit("packet", packet);
          this.emit("heartbeat");
          switch (packet.type) {
            case "open":
              this.onHandshake(JSON.parse(packet.data));
              break;
            case "pong":
              this.setPing();
              this.emit("pong");
              break;
            case "error":
              var err = new Error("server error");
              err.code = packet.data;
              this.onError(err);
              break;
            case "message":
              this.emit("data", packet.data);
              this.emit("message", packet.data);
              break;
          }
        } else {
          debug('packet received with socket readyState "%s"', this.readyState);
        }
      };
      Socket.prototype.onHandshake = function(data) {
        this.emit("handshake", data);
        this.id = data.sid;
        this.transport.query.sid = data.sid;
        this.upgrades = this.filterUpgrades(data.upgrades);
        this.pingInterval = data.pingInterval;
        this.pingTimeout = data.pingTimeout;
        this.onOpen();
        if ("closed" === this.readyState) return;
        this.setPing();
        this.removeListener("heartbeat", this.onHeartbeat);
        this.on("heartbeat", this.onHeartbeat);
      };
      Socket.prototype.onHeartbeat = function(timeout2) {
        clearTimeout(this.pingTimeoutTimer);
        var self2 = this;
        self2.pingTimeoutTimer = setTimeout(function() {
          if ("closed" === self2.readyState) return;
          self2.onClose("ping timeout");
        }, timeout2 || self2.pingInterval + self2.pingTimeout);
      };
      Socket.prototype.setPing = function() {
        var self2 = this;
        clearTimeout(self2.pingIntervalTimer);
        self2.pingIntervalTimer = setTimeout(function() {
          debug("writing ping packet - expecting pong within %sms", self2.pingTimeout);
          self2.ping();
          self2.onHeartbeat(self2.pingTimeout);
        }, self2.pingInterval);
      };
      Socket.prototype.ping = function() {
        var self2 = this;
        this.sendPacket("ping", function() {
          self2.emit("ping");
        });
      };
      Socket.prototype.onDrain = function() {
        this.writeBuffer.splice(0, this.prevBufferLen);
        this.prevBufferLen = 0;
        if (0 === this.writeBuffer.length) {
          this.emit("drain");
        } else {
          this.flush();
        }
      };
      Socket.prototype.flush = function() {
        if ("closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
          debug("flushing %d packets in socket", this.writeBuffer.length);
          this.transport.send(this.writeBuffer);
          this.prevBufferLen = this.writeBuffer.length;
          this.emit("flush");
        }
      };
      Socket.prototype.write = Socket.prototype.send = function(msg, options, fn2) {
        this.sendPacket("message", msg, options, fn2);
        return this;
      };
      Socket.prototype.sendPacket = function(type, data, options, fn2) {
        if ("function" === typeof data) {
          fn2 = data;
          data = void 0;
        }
        if ("function" === typeof options) {
          fn2 = options;
          options = null;
        }
        if ("closing" === this.readyState || "closed" === this.readyState) {
          return;
        }
        options = options || {};
        options.compress = false !== options.compress;
        var packet = {
          type,
          data,
          options
        };
        this.emit("packetCreate", packet);
        this.writeBuffer.push(packet);
        if (fn2) this.once("flush", fn2);
        this.flush();
      };
      Socket.prototype.close = function() {
        if ("opening" === this.readyState || "open" === this.readyState) {
          this.readyState = "closing";
          var self2 = this;
          if (this.writeBuffer.length) {
            this.once("drain", function() {
              if (this.upgrading) {
                waitForUpgrade();
              } else {
                close();
              }
            });
          } else if (this.upgrading) {
            waitForUpgrade();
          } else {
            close();
          }
        }
        function close() {
          self2.onClose("forced close");
          debug("socket closing - telling transport to close");
          self2.transport.close();
        }
        function cleanupAndClose() {
          self2.removeListener("upgrade", cleanupAndClose);
          self2.removeListener("upgradeError", cleanupAndClose);
          close();
        }
        function waitForUpgrade() {
          self2.once("upgrade", cleanupAndClose);
          self2.once("upgradeError", cleanupAndClose);
        }
        return this;
      };
      Socket.prototype.onError = function(err) {
        debug("socket error %j", err);
        Socket.priorWebsocketSuccess = false;
        this.emit("error", err);
        this.onClose("transport error", err);
      };
      Socket.prototype.onClose = function(reason, desc) {
        if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
          debug('socket close with reason: "%s"', reason);
          var self2 = this;
          clearTimeout(this.pingIntervalTimer);
          clearTimeout(this.pingTimeoutTimer);
          this.transport.removeAllListeners("close");
          this.transport.close();
          this.transport.removeAllListeners();
          this.readyState = "closed";
          this.id = null;
          this.emit("close", reason, desc);
          self2.writeBuffer = [];
          self2.prevBufferLen = 0;
        }
      };
      Socket.prototype.filterUpgrades = function(upgrades) {
        var filteredUpgrades = [];
        for (var i = 0, j = upgrades.length; i < j; i++) {
          if (~index(this.transports, upgrades[i])) filteredUpgrades.push(upgrades[i]);
        }
        return filteredUpgrades;
      };
    }
  });

  // node_modules/engine.io-client/lib/index.js
  var require_lib = __commonJS({
    "node_modules/engine.io-client/lib/index.js"(exports, module) {
      module.exports = require_socket2();
      module.exports.parser = require_browser3();
    }
  });

  // node_modules/to-array/index.js
  var require_to_array = __commonJS({
    "node_modules/to-array/index.js"(exports, module) {
      module.exports = toArray2;
      function toArray2(list, index) {
        var array2 = [];
        index = index || 0;
        for (var i = index || 0; i < list.length; i++) {
          array2[i - index] = list[i];
        }
        return array2;
      }
    }
  });

  // node_modules/socket.io-client/lib/on.js
  var require_on = __commonJS({
    "node_modules/socket.io-client/lib/on.js"(exports, module) {
      module.exports = on;
      function on(obj, ev, fn2) {
        obj.on(ev, fn2);
        return {
          destroy: function() {
            obj.removeListener(ev, fn2);
          }
        };
      }
    }
  });

  // node_modules/component-bind/index.js
  var require_component_bind = __commonJS({
    "node_modules/component-bind/index.js"(exports, module) {
      var slice = [].slice;
      module.exports = function(obj, fn2) {
        if ("string" == typeof fn2) fn2 = obj[fn2];
        if ("function" != typeof fn2) throw new Error("bind() requires a function");
        var args = slice.call(arguments, 2);
        return function() {
          return fn2.apply(obj, args.concat(slice.call(arguments)));
        };
      };
    }
  });

  // node_modules/socket.io-client/lib/socket.js
  var require_socket3 = __commonJS({
    "node_modules/socket.io-client/lib/socket.js"(exports, module) {
      var parser = require_socket();
      var Emitter = require_component_emitter();
      var toArray2 = require_to_array();
      var on = require_on();
      var bind2 = require_component_bind();
      var debug = require_browser()("socket.io-client:socket");
      var parseqs = require_parseqs();
      var hasBin = require_has_binary2();
      module.exports = exports = Socket;
      var events = {
        connect: 1,
        connect_error: 1,
        connect_timeout: 1,
        connecting: 1,
        disconnect: 1,
        error: 1,
        reconnect: 1,
        reconnect_attempt: 1,
        reconnect_failed: 1,
        reconnect_error: 1,
        reconnecting: 1,
        ping: 1,
        pong: 1
      };
      var emit = Emitter.prototype.emit;
      function Socket(io2, nsp, opts) {
        this.io = io2;
        this.nsp = nsp;
        this.json = this;
        this.ids = 0;
        this.acks = {};
        this.receiveBuffer = [];
        this.sendBuffer = [];
        this.connected = false;
        this.disconnected = true;
        this.flags = {};
        if (opts && opts.query) {
          this.query = opts.query;
        }
        if (this.io.autoConnect) this.open();
      }
      Emitter(Socket.prototype);
      Socket.prototype.subEvents = function() {
        if (this.subs) return;
        var io2 = this.io;
        this.subs = [
          on(io2, "open", bind2(this, "onopen")),
          on(io2, "packet", bind2(this, "onpacket")),
          on(io2, "close", bind2(this, "onclose"))
        ];
      };
      Socket.prototype.open = Socket.prototype.connect = function() {
        if (this.connected) return this;
        this.subEvents();
        if (!this.io.reconnecting) this.io.open();
        if ("open" === this.io.readyState) this.onopen();
        this.emit("connecting");
        return this;
      };
      Socket.prototype.send = function() {
        var args = toArray2(arguments);
        args.unshift("message");
        this.emit.apply(this, args);
        return this;
      };
      Socket.prototype.emit = function(ev) {
        if (events.hasOwnProperty(ev)) {
          emit.apply(this, arguments);
          return this;
        }
        var args = toArray2(arguments);
        var packet = {
          type: (this.flags.binary !== void 0 ? this.flags.binary : hasBin(args)) ? parser.BINARY_EVENT : parser.EVENT,
          data: args
        };
        packet.options = {};
        packet.options.compress = !this.flags || false !== this.flags.compress;
        if ("function" === typeof args[args.length - 1]) {
          debug("emitting packet with ack id %d", this.ids);
          this.acks[this.ids] = args.pop();
          packet.id = this.ids++;
        }
        if (this.connected) {
          this.packet(packet);
        } else {
          this.sendBuffer.push(packet);
        }
        this.flags = {};
        return this;
      };
      Socket.prototype.packet = function(packet) {
        packet.nsp = this.nsp;
        this.io.packet(packet);
      };
      Socket.prototype.onopen = function() {
        debug("transport is open - connecting");
        if ("/" !== this.nsp) {
          if (this.query) {
            var query = typeof this.query === "object" ? parseqs.encode(this.query) : this.query;
            debug("sending connect packet with query %s", query);
            this.packet({ type: parser.CONNECT, query });
          } else {
            this.packet({ type: parser.CONNECT });
          }
        }
      };
      Socket.prototype.onclose = function(reason) {
        debug("close (%s)", reason);
        this.connected = false;
        this.disconnected = true;
        delete this.id;
        this.emit("disconnect", reason);
      };
      Socket.prototype.onpacket = function(packet) {
        var sameNamespace = packet.nsp === this.nsp;
        var rootNamespaceError = packet.type === parser.ERROR && packet.nsp === "/";
        if (!sameNamespace && !rootNamespaceError) return;
        switch (packet.type) {
          case parser.CONNECT:
            this.onconnect();
            break;
          case parser.EVENT:
            this.onevent(packet);
            break;
          case parser.BINARY_EVENT:
            this.onevent(packet);
            break;
          case parser.ACK:
            this.onack(packet);
            break;
          case parser.BINARY_ACK:
            this.onack(packet);
            break;
          case parser.DISCONNECT:
            this.ondisconnect();
            break;
          case parser.ERROR:
            this.emit("error", packet.data);
            break;
        }
      };
      Socket.prototype.onevent = function(packet) {
        var args = packet.data || [];
        debug("emitting event %j", args);
        if (null != packet.id) {
          debug("attaching ack callback to event");
          args.push(this.ack(packet.id));
        }
        if (this.connected) {
          emit.apply(this, args);
        } else {
          this.receiveBuffer.push(args);
        }
      };
      Socket.prototype.ack = function(id) {
        var self2 = this;
        var sent = false;
        return function() {
          if (sent) return;
          sent = true;
          var args = toArray2(arguments);
          debug("sending ack %j", args);
          self2.packet({
            type: hasBin(args) ? parser.BINARY_ACK : parser.ACK,
            id,
            data: args
          });
        };
      };
      Socket.prototype.onack = function(packet) {
        var ack = this.acks[packet.id];
        if ("function" === typeof ack) {
          debug("calling ack %s with %j", packet.id, packet.data);
          ack.apply(this, packet.data);
          delete this.acks[packet.id];
        } else {
          debug("bad ack %s", packet.id);
        }
      };
      Socket.prototype.onconnect = function() {
        this.connected = true;
        this.disconnected = false;
        this.emitBuffered();
        this.emit("connect");
      };
      Socket.prototype.emitBuffered = function() {
        var i;
        for (i = 0; i < this.receiveBuffer.length; i++) {
          emit.apply(this, this.receiveBuffer[i]);
        }
        this.receiveBuffer = [];
        for (i = 0; i < this.sendBuffer.length; i++) {
          this.packet(this.sendBuffer[i]);
        }
        this.sendBuffer = [];
      };
      Socket.prototype.ondisconnect = function() {
        debug("server disconnect (%s)", this.nsp);
        this.destroy();
        this.onclose("io server disconnect");
      };
      Socket.prototype.destroy = function() {
        if (this.subs) {
          for (var i = 0; i < this.subs.length; i++) {
            this.subs[i].destroy();
          }
          this.subs = null;
        }
        this.io.destroy(this);
      };
      Socket.prototype.close = Socket.prototype.disconnect = function() {
        if (this.connected) {
          debug("performing disconnect (%s)", this.nsp);
          this.packet({ type: parser.DISCONNECT });
        }
        this.destroy();
        if (this.connected) {
          this.onclose("io client disconnect");
        }
        return this;
      };
      Socket.prototype.compress = function(compress) {
        this.flags.compress = compress;
        return this;
      };
      Socket.prototype.binary = function(binary) {
        this.flags.binary = binary;
        return this;
      };
    }
  });

  // node_modules/backo2/index.js
  var require_backo2 = __commonJS({
    "node_modules/backo2/index.js"(exports, module) {
      module.exports = Backoff;
      function Backoff(opts) {
        opts = opts || {};
        this.ms = opts.min || 100;
        this.max = opts.max || 1e4;
        this.factor = opts.factor || 2;
        this.jitter = opts.jitter > 0 && opts.jitter <= 1 ? opts.jitter : 0;
        this.attempts = 0;
      }
      Backoff.prototype.duration = function() {
        var ms = this.ms * Math.pow(this.factor, this.attempts++);
        if (this.jitter) {
          var rand = Math.random();
          var deviation = Math.floor(rand * this.jitter * ms);
          ms = (Math.floor(rand * 10) & 1) == 0 ? ms - deviation : ms + deviation;
        }
        return Math.min(ms, this.max) | 0;
      };
      Backoff.prototype.reset = function() {
        this.attempts = 0;
      };
      Backoff.prototype.setMin = function(min) {
        this.ms = min;
      };
      Backoff.prototype.setMax = function(max) {
        this.max = max;
      };
      Backoff.prototype.setJitter = function(jitter) {
        this.jitter = jitter;
      };
    }
  });

  // node_modules/socket.io-client/lib/manager.js
  var require_manager = __commonJS({
    "node_modules/socket.io-client/lib/manager.js"(exports, module) {
      var eio = require_lib();
      var Socket = require_socket3();
      var Emitter = require_component_emitter();
      var parser = require_socket();
      var on = require_on();
      var bind2 = require_component_bind();
      var debug = require_browser()("socket.io-client:manager");
      var indexOf = require_indexof();
      var Backoff = require_backo2();
      var has2 = Object.prototype.hasOwnProperty;
      module.exports = Manager;
      function Manager(uri, opts) {
        if (!(this instanceof Manager)) return new Manager(uri, opts);
        if (uri && "object" === typeof uri) {
          opts = uri;
          uri = void 0;
        }
        opts = opts || {};
        opts.path = opts.path || "/socket.io";
        this.nsps = {};
        this.subs = [];
        this.opts = opts;
        this.reconnection(opts.reconnection !== false);
        this.reconnectionAttempts(opts.reconnectionAttempts || Infinity);
        this.reconnectionDelay(opts.reconnectionDelay || 1e3);
        this.reconnectionDelayMax(opts.reconnectionDelayMax || 5e3);
        this.randomizationFactor(opts.randomizationFactor || 0.5);
        this.backoff = new Backoff({
          min: this.reconnectionDelay(),
          max: this.reconnectionDelayMax(),
          jitter: this.randomizationFactor()
        });
        this.timeout(null == opts.timeout ? 2e4 : opts.timeout);
        this.readyState = "closed";
        this.uri = uri;
        this.connecting = [];
        this.lastPing = null;
        this.encoding = false;
        this.packetBuffer = [];
        var _parser = opts.parser || parser;
        this.encoder = new _parser.Encoder();
        this.decoder = new _parser.Decoder();
        this.autoConnect = opts.autoConnect !== false;
        if (this.autoConnect) this.open();
      }
      Manager.prototype.emitAll = function() {
        this.emit.apply(this, arguments);
        for (var nsp in this.nsps) {
          if (has2.call(this.nsps, nsp)) {
            this.nsps[nsp].emit.apply(this.nsps[nsp], arguments);
          }
        }
      };
      Manager.prototype.updateSocketIds = function() {
        for (var nsp in this.nsps) {
          if (has2.call(this.nsps, nsp)) {
            this.nsps[nsp].id = this.generateId(nsp);
          }
        }
      };
      Manager.prototype.generateId = function(nsp) {
        return (nsp === "/" ? "" : nsp + "#") + this.engine.id;
      };
      Emitter(Manager.prototype);
      Manager.prototype.reconnection = function(v) {
        if (!arguments.length) return this._reconnection;
        this._reconnection = !!v;
        return this;
      };
      Manager.prototype.reconnectionAttempts = function(v) {
        if (!arguments.length) return this._reconnectionAttempts;
        this._reconnectionAttempts = v;
        return this;
      };
      Manager.prototype.reconnectionDelay = function(v) {
        if (!arguments.length) return this._reconnectionDelay;
        this._reconnectionDelay = v;
        this.backoff && this.backoff.setMin(v);
        return this;
      };
      Manager.prototype.randomizationFactor = function(v) {
        if (!arguments.length) return this._randomizationFactor;
        this._randomizationFactor = v;
        this.backoff && this.backoff.setJitter(v);
        return this;
      };
      Manager.prototype.reconnectionDelayMax = function(v) {
        if (!arguments.length) return this._reconnectionDelayMax;
        this._reconnectionDelayMax = v;
        this.backoff && this.backoff.setMax(v);
        return this;
      };
      Manager.prototype.timeout = function(v) {
        if (!arguments.length) return this._timeout;
        this._timeout = v;
        return this;
      };
      Manager.prototype.maybeReconnectOnOpen = function() {
        if (!this.reconnecting && this._reconnection && this.backoff.attempts === 0) {
          this.reconnect();
        }
      };
      Manager.prototype.open = Manager.prototype.connect = function(fn2, opts) {
        debug("readyState %s", this.readyState);
        if (~this.readyState.indexOf("open")) return this;
        debug("opening %s", this.uri);
        this.engine = eio(this.uri, this.opts);
        var socket = this.engine;
        var self2 = this;
        this.readyState = "opening";
        this.skipReconnect = false;
        var openSub = on(socket, "open", function() {
          self2.onopen();
          fn2 && fn2();
        });
        var errorSub = on(socket, "error", function(data) {
          debug("connect_error");
          self2.cleanup();
          self2.readyState = "closed";
          self2.emitAll("connect_error", data);
          if (fn2) {
            var err = new Error("Connection error");
            err.data = data;
            fn2(err);
          } else {
            self2.maybeReconnectOnOpen();
          }
        });
        if (false !== this._timeout) {
          var timeout2 = this._timeout;
          debug("connect attempt will timeout after %d", timeout2);
          if (timeout2 === 0) {
            openSub.destroy();
          }
          var timer = setTimeout(function() {
            debug("connect attempt timed out after %d", timeout2);
            openSub.destroy();
            socket.close();
            socket.emit("error", "timeout");
            self2.emitAll("connect_timeout", timeout2);
          }, timeout2);
          this.subs.push({
            destroy: function() {
              clearTimeout(timer);
            }
          });
        }
        this.subs.push(openSub);
        this.subs.push(errorSub);
        return this;
      };
      Manager.prototype.onopen = function() {
        debug("open");
        this.cleanup();
        this.readyState = "open";
        this.emit("open");
        var socket = this.engine;
        this.subs.push(on(socket, "data", bind2(this, "ondata")));
        this.subs.push(on(socket, "ping", bind2(this, "onping")));
        this.subs.push(on(socket, "pong", bind2(this, "onpong")));
        this.subs.push(on(socket, "error", bind2(this, "onerror")));
        this.subs.push(on(socket, "close", bind2(this, "onclose")));
        this.subs.push(on(this.decoder, "decoded", bind2(this, "ondecoded")));
      };
      Manager.prototype.onping = function() {
        this.lastPing = /* @__PURE__ */ new Date();
        this.emitAll("ping");
      };
      Manager.prototype.onpong = function() {
        this.emitAll("pong", /* @__PURE__ */ new Date() - this.lastPing);
      };
      Manager.prototype.ondata = function(data) {
        this.decoder.add(data);
      };
      Manager.prototype.ondecoded = function(packet) {
        this.emit("packet", packet);
      };
      Manager.prototype.onerror = function(err) {
        debug("error", err);
        this.emitAll("error", err);
      };
      Manager.prototype.socket = function(nsp, opts) {
        var socket = this.nsps[nsp];
        if (!socket) {
          socket = new Socket(this, nsp, opts);
          this.nsps[nsp] = socket;
          var self2 = this;
          socket.on("connecting", onConnecting);
          socket.on("connect", function() {
            socket.id = self2.generateId(nsp);
          });
          if (this.autoConnect) {
            onConnecting();
          }
        }
        function onConnecting() {
          if (!~indexOf(self2.connecting, socket)) {
            self2.connecting.push(socket);
          }
        }
        return socket;
      };
      Manager.prototype.destroy = function(socket) {
        var index = indexOf(this.connecting, socket);
        if (~index) this.connecting.splice(index, 1);
        if (this.connecting.length) return;
        this.close();
      };
      Manager.prototype.packet = function(packet) {
        debug("writing packet %j", packet);
        var self2 = this;
        if (packet.query && packet.type === 0) packet.nsp += "?" + packet.query;
        if (!self2.encoding) {
          self2.encoding = true;
          this.encoder.encode(packet, function(encodedPackets) {
            for (var i = 0; i < encodedPackets.length; i++) {
              self2.engine.write(encodedPackets[i], packet.options);
            }
            self2.encoding = false;
            self2.processPacketQueue();
          });
        } else {
          self2.packetBuffer.push(packet);
        }
      };
      Manager.prototype.processPacketQueue = function() {
        if (this.packetBuffer.length > 0 && !this.encoding) {
          var pack = this.packetBuffer.shift();
          this.packet(pack);
        }
      };
      Manager.prototype.cleanup = function() {
        debug("cleanup");
        var subsLength = this.subs.length;
        for (var i = 0; i < subsLength; i++) {
          var sub = this.subs.shift();
          sub.destroy();
        }
        this.packetBuffer = [];
        this.encoding = false;
        this.lastPing = null;
        this.decoder.destroy();
      };
      Manager.prototype.close = Manager.prototype.disconnect = function() {
        debug("disconnect");
        this.skipReconnect = true;
        this.reconnecting = false;
        if ("opening" === this.readyState) {
          this.cleanup();
        }
        this.backoff.reset();
        this.readyState = "closed";
        if (this.engine) this.engine.close();
      };
      Manager.prototype.onclose = function(reason) {
        debug("onclose");
        this.cleanup();
        this.backoff.reset();
        this.readyState = "closed";
        this.emit("close", reason);
        if (this._reconnection && !this.skipReconnect) {
          this.reconnect();
        }
      };
      Manager.prototype.reconnect = function() {
        if (this.reconnecting || this.skipReconnect) return this;
        var self2 = this;
        if (this.backoff.attempts >= this._reconnectionAttempts) {
          debug("reconnect failed");
          this.backoff.reset();
          this.emitAll("reconnect_failed");
          this.reconnecting = false;
        } else {
          var delay = this.backoff.duration();
          debug("will wait %dms before reconnect attempt", delay);
          this.reconnecting = true;
          var timer = setTimeout(function() {
            if (self2.skipReconnect) return;
            debug("attempting reconnect");
            self2.emitAll("reconnect_attempt", self2.backoff.attempts);
            self2.emitAll("reconnecting", self2.backoff.attempts);
            if (self2.skipReconnect) return;
            self2.open(function(err) {
              if (err) {
                debug("reconnect attempt error");
                self2.reconnecting = false;
                self2.reconnect();
                self2.emitAll("reconnect_error", err.data);
              } else {
                debug("reconnect success");
                self2.onreconnect();
              }
            });
          }, delay);
          this.subs.push({
            destroy: function() {
              clearTimeout(timer);
            }
          });
        }
      };
      Manager.prototype.onreconnect = function() {
        var attempt = this.backoff.attempts;
        this.reconnecting = false;
        this.backoff.reset();
        this.updateSocketIds();
        this.emitAll("reconnect", attempt);
      };
    }
  });

  // node_modules/socket.io-client/lib/index.js
  var require_lib2 = __commonJS({
    "node_modules/socket.io-client/lib/index.js"(exports, module) {
      var url = require_url();
      var parser = require_socket();
      var Manager = require_manager();
      var debug = require_browser()("socket.io-client");
      module.exports = exports = lookup;
      var cache = exports.managers = {};
      function lookup(uri, opts) {
        if (typeof uri === "object") {
          opts = uri;
          uri = void 0;
        }
        opts = opts || {};
        var parsed = url(uri);
        var source = parsed.source;
        var id = parsed.id;
        var path = parsed.path;
        var sameNamespace = cache[id] && path in cache[id].nsps;
        var newConnection = opts.forceNew || opts["force new connection"] || false === opts.multiplex || sameNamespace;
        var io2;
        if (newConnection) {
          debug("ignoring socket cache for %s", source);
          io2 = Manager(source, opts);
        } else {
          if (!cache[id]) {
            debug("new io instance for %s", source);
            cache[id] = Manager(source, opts);
          }
          io2 = cache[id];
        }
        if (parsed.query && !opts.query) {
          opts.query = parsed.query;
        }
        return io2.socket(parsed.path, opts);
      }
      exports.protocol = parser.protocol;
      exports.connect = lookup;
      exports.Manager = require_manager();
      exports.Socket = require_socket3();
    }
  });

  // node_modules/@barchart/common-js/lang/is.js
  function number(candidate) {
    return typeof candidate === "number" && !isNaN(candidate);
  }
  function integer(candidate) {
    return typeof candidate === "number" && !isNaN(candidate) && (candidate | 0) === candidate;
  }
  function positive(candidate) {
    return number(candidate) && candidate > 0;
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
  function extension(parent, child) {
    return fn(parent) && fn(child) && child.prototype instanceof parent;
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
    const empty2 = [];
    let flat = empty2.concat.apply(empty2, a);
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

  // node_modules/@barchart/common-js/lang/Disposable.js
  var _disposed;
  var _Disposable = class _Disposable {
    constructor() {
      __privateAdd(this, _disposed);
      __privateSet(this, _disposed, false);
    }
    /**
     * Indicates if the dispose action has been executed.
     *
     * @public
     * @returns {boolean}
     */
    get disposed() {
      return __privateGet(this, _disposed);
    }
    /**
     * Invokes end-of-life logic. Once this function has been
     * invoked, further interaction with the object is not
     * recommended.
     *
     * @public
     */
    dispose() {
      if (__privateGet(this, _disposed)) {
        return;
      }
      __privateSet(this, _disposed, true);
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
      return __privateGet(this, _disposed);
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
  _disposed = new WeakMap();
  var Disposable = _Disposable;
  var _disposeAction;
  var DisposableAction = class extends Disposable {
    /**
        * @param {Function} disposeAction
        */
    constructor(disposeAction) {
      super();
      __privateAdd(this, _disposeAction);
      __privateSet(this, _disposeAction, disposeAction);
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      __privateGet(this, _disposeAction).call(this);
      __privateSet(this, _disposeAction, null);
    }
    toString() {
      return "[DisposableAction]";
    }
  };
  _disposeAction = new WeakMap();

  // node_modules/@barchart/common-js/messaging/Event.js
  var _sender, _observers, _Event_instances, addRegistration_fn, removeRegistration_fn;
  var Event = class extends Disposable {
    /**
     * @param {*} sender - The object which owns the event.
     */
    constructor(sender) {
      super();
      __privateAdd(this, _Event_instances);
      __privateAdd(this, _sender);
      __privateAdd(this, _observers);
      __privateSet(this, _sender, sender || null);
      __privateSet(this, _observers, []);
    }
    /**
     * Registers an event handler which will receive a notification when
     * {@link Event#fire} is called.
     *
     * @public
     * @param {Function} handler - The function which will be called each time the event fires. The first argument will be the event data. The second argument will be the event owner (i.e. sender).
     * @returns {Disposable}
     */
    register(handler) {
      argumentIsRequired(handler, "handler", Function);
      __privateMethod(this, _Event_instances, addRegistration_fn).call(this, handler);
      return Disposable.fromAction(() => {
        if (this.disposed) {
          return;
        }
        __privateMethod(this, _Event_instances, removeRegistration_fn).call(this, handler);
      });
    }
    /**
     * Removes registration for an event handler. That is, the handler will
     * no longer be called if the event fires.
     *
     * @public
     * @param {Function} handler
     */
    unregister(handler) {
      argumentIsRequired(handler, "handler", Function);
      __privateMethod(this, _Event_instances, removeRegistration_fn).call(this, handler);
    }
    /**
     * Removes all handlers from the event.
     *
     * @public
     */
    clear() {
      __privateSet(this, _observers, []);
    }
    /**
     * Triggers the event, calling all previously registered handlers.
     *
     * @public
     * @param {*} data - The data to pass each handler.
     */
    fire(data) {
      let observers = __privateGet(this, _observers);
      for (let i = 0; i < observers.length; i++) {
        let observer = observers[i];
        observer(data, __privateGet(this, _sender));
      }
    }
    /**
     * Returns true if no handlers are currently registered.
     *
     * @public
     * @returns {boolean}
     */
    getIsEmpty() {
      return __privateGet(this, _observers).length === 0;
    }
    /**
     * @protected
     * @override
     */
    _onDispose() {
      __privateSet(this, _observers, null);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[Event]";
    }
  };
  _sender = new WeakMap();
  _observers = new WeakMap();
  _Event_instances = new WeakSet();
  addRegistration_fn = function(handler) {
    let copiedObservers = __privateGet(this, _observers).slice();
    copiedObservers.push(handler);
    __privateSet(this, _observers, copiedObservers);
  };
  removeRegistration_fn = function(handler) {
    const indicesToRemove = [];
    for (let i = 0; i < __privateGet(this, _observers).length; i++) {
      let candidate = __privateGet(this, _observers)[i];
      if (candidate === handler) {
        indicesToRemove.push(i);
      }
    }
    if (indicesToRemove.length > 0) {
      const copiedObservers = __privateGet(this, _observers).slice();
      for (let j = indicesToRemove.length - 1; !(j < 0); j--) {
        copiedObservers.splice(indicesToRemove[j], 1);
      }
      __privateSet(this, _observers, copiedObservers);
    }
  };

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

  // node_modules/@barchart/common-js/lang/promise.js
  async function timeout(promise, milliseconds, description) {
    argumentIsRequired(promise, "promise", Promise, "Promise");
    argumentIsRequired(milliseconds, "milliseconds", Number);
    argumentIsOptional(description, "description", String);
    if (!(milliseconds > 0)) {
      throw 'Unable to configure promise timeout, the "milliseconds" argument must be positive';
    }
    let timeoutToken = null;
    const timeoutPromise = build((resolveCallback, rejectCallback) => {
      timeoutToken = setTimeout(() => {
        rejectCallback(description || `Promise timed out after ${milliseconds} milliseconds`);
      }, milliseconds);
    });
    const userPromise = (async () => {
      try {
        const result = await promise;
        if (timeoutToken !== null) {
          clearTimeout(timeoutToken);
        }
        return result;
      } catch (e) {
        if (timeoutToken !== null) {
          clearTimeout(timeoutToken);
        }
        throw e;
      }
    })();
    return Promise.race([userPromise, timeoutPromise]);
  }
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

  // node_modules/@barchart/common-js/collections/specialized/TimeMap.js
  var _duration, _map;
  var TimeMap = class {
    /**
     * @param {number} duration - The time to live, in milliseconds.
     */
    constructor(duration) {
      __privateAdd(this, _duration);
      __privateAdd(this, _map);
      argumentIsValid(duration, "duration", (x) => positive(x), "is positive");
      __privateSet(this, _duration, duration);
      __privateSet(this, _map, {});
    }
    /**
     * Returns true, if the map contains the item; otherwise false.
     *
     * @public
     * @param {string} key
     * @returns {boolean}
     */
    has(key) {
      argumentIsRequired(key, "key", String);
      let exists = Object.prototype.hasOwnProperty.call(__privateGet(this, _map), key);
      if (exists) {
        const item = __privateGet(this, _map)[key];
        if (!item.valid) {
          this.remove(key);
          exists = false;
        }
      }
      return exists;
    }
    /**
     * Puts an item into the map.
     *
     * @public
     * @param {string} key
     * @param {*} value
     */
    put(key, value) {
      argumentIsRequired(key, "key", String);
      __privateGet(this, _map)[key] = new Item(key, value, (/* @__PURE__ */ new Date()).getTime() + __privateGet(this, _duration));
    }
    /**
     * Puts an item into the map.
     *
     * @public
     * @param {string} key
     * @param {*} value
     */
    set(key, value) {
      this.put(key, value);
    }
    /**
     * Gets an item from the map, returning a null value if the no item
     * for the given key exists.
     *
     * @public
     * @param {string} key
     * @returns {*|null}
     */
    get(key) {
      argumentIsRequired(key, "key", String);
      let returnRef = null;
      if (this.has(key)) {
        returnRef = __privateGet(this, _map)[key].value;
      }
      return returnRef;
    }
    /**
     * Removes an item from the map.
     *
     * @public
     * @param {string} key
     */
    remove(key) {
      argumentIsRequired(key, "key", String);
      delete __privateGet(this, _map)[key];
    }
    /**
     * Removes an item from the map.
     *
     * @public
     * @param {string} key
     */
    delete(key) {
      this.remove(key);
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[TimeMap]";
    }
  };
  _duration = new WeakMap();
  _map = new WeakMap();
  var _key, _value, _expiration;
  var Item = class {
    constructor(key, value, expiration) {
      __privateAdd(this, _key);
      __privateAdd(this, _value);
      __privateAdd(this, _expiration);
      __privateSet(this, _key, key);
      __privateSet(this, _value, value);
      __privateSet(this, _expiration, expiration);
    }
    get key() {
      return __privateGet(this, _key);
    }
    get value() {
      return __privateGet(this, _value);
    }
    get valid() {
      return __privateGet(this, _expiration) > (/* @__PURE__ */ new Date()).getTime();
    }
  };
  _key = new WeakMap();
  _value = new WeakMap();
  _expiration = new WeakMap();

  // node_modules/@barchart/common-js/api/http/definitions/Credentials.js
  var _usernameExtractor, _passwordExtractor;
  var Credentials = class {
    /**
     * @param {Function=} usernameExtractor
     * @param {Function=} passwordExtractor
     */
    constructor(usernameExtractor, passwordExtractor) {
      __privateAdd(this, _usernameExtractor);
      __privateAdd(this, _passwordExtractor);
      __privateSet(this, _usernameExtractor, usernameExtractor);
      __privateSet(this, _passwordExtractor, passwordExtractor);
    }
    /**
     * The password extractor.
     *
     * @public
     * @returns {Function}
     */
    get usernameExtractor() {
      return __privateGet(this, _usernameExtractor);
    }
    /**
     * The password extractor.
     *
     * @public
     * @returns {Function}
     */
    get passwordExtractor() {
      return __privateGet(this, _passwordExtractor);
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
  _usernameExtractor = new WeakMap();
  _passwordExtractor = new WeakMap();

  // node_modules/@barchart/common-js/api/http/builders/CredentialsBuilder.js
  var _credentials;
  var CredentialsBuilder = class {
    constructor() {
      __privateAdd(this, _credentials);
      __privateSet(this, _credentials, new Credentials());
    }
    /**
     * The {@link Credentials} object, given all the information provided thus far.
     *
     * @public
     * @returns {Credentials}
     */
    get credentials() {
      return __privateGet(this, _credentials);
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
      __privateSet(this, _credentials, new Credentials(delegate, __privateGet(this, _credentials).passwordExtractor));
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
      __privateSet(this, _credentials, new Credentials(__privateGet(this, _credentials).usernameExtractor, delegate));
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
  _credentials = new WeakMap();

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

  // node_modules/@barchart/common-js/api/http/definitions/Parameter.js
  var _description, _key2, _extractor, _optional;
  var Parameter = class {
    /**
     * @param {string} description
     * @param {string} key
     * @param {parameterValueCallback} extractor
     * @param {boolean=} optional
     */
    constructor(description, key, extractor, optional) {
      __privateAdd(this, _description);
      __privateAdd(this, _key2);
      __privateAdd(this, _extractor);
      __privateAdd(this, _optional);
      __privateSet(this, _description, description || null);
      __privateSet(this, _key2, key || null);
      __privateSet(this, _extractor, extractor || null);
      __privateSet(this, _optional, boolean(optional) && optional);
    }
    /**
     * The human-readable description of the parameter.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return __privateGet(this, _description);
    }
    /**
     * The name of the parameter.
     *
     * @public
     * @returns {string}
     */
    get key() {
      return __privateGet(this, _key2);
    }
    /**
     * A function for extracting the parameter's value.
     *
     * @public
     * @returns {parameterValueCallback}
     */
    get extractor() {
      return __privateGet(this, _extractor);
    }
    /**
     * Indicates if the parameter is required.
     *
     * @public
     * @returns {boolean}
     */
    get optional() {
      return __privateGet(this, _optional);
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
      if (!fn(__privateGet(this, _extractor))) {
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
  _description = new WeakMap();
  _key2 = new WeakMap();
  _extractor = new WeakMap();
  _optional = new WeakMap();

  // node_modules/@barchart/common-js/api/http/definitions/Parameters.js
  var _parameters;
  var _Parameters = class _Parameters {
    /**
     * @param {Parameter[]=} parameters
     */
    constructor(parameters) {
      __privateAdd(this, _parameters);
      __privateSet(this, _parameters, parameters || []);
    }
    /**
     * The list of {@link Parameter} items.
     *
     * @public
     * @returns {Parameter[]}
     */
    get parameters() {
      return __privateGet(this, _parameters);
    }
    /**
     * Throws an {@link Error} if the instance is invalid.
     *
     * @public
     */
    validate() {
      if (!array(__privateGet(this, _parameters))) {
        throw new Error("Parameters must be an array.");
      }
      if (__privateGet(this, _parameters).some((p) => !(p instanceof Parameter))) {
        throw new Error("All parameter items must be instances of Parameters.");
      }
      __privateGet(this, _parameters).forEach((p) => p.validate());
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
  _parameters = new WeakMap();
  var Parameters = _Parameters;

  // node_modules/@barchart/common-js/api/http/builders/ParametersBuilder.js
  var _parameters2, _required, _ParametersBuilder_instances, addParameter_fn;
  var ParametersBuilder = class {
    /**
     * @param {boolean=} required - If true, all parameters will be marked as required.
     */
    constructor(required) {
      __privateAdd(this, _ParametersBuilder_instances);
      __privateAdd(this, _parameters2);
      __privateAdd(this, _required);
      __privateSet(this, _parameters2, new Parameters());
      __privateSet(this, _required, boolean(required) && required);
    }
    /**
     * The {@link Parameters} collection, given all the information provided thus far.
     *
     * @public
     * @returns {Parameters}
     */
    get parameters() {
      return __privateGet(this, _parameters2);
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
      __privateMethod(this, _ParametersBuilder_instances, addParameter_fn).call(this, new Parameter(description, key, buildDelegateExtractor(delegate, buildSerializer(serializer)), optional || __privateGet(this, _required)));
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
      __privateMethod(this, _ParametersBuilder_instances, addParameter_fn).call(this, new Parameter(description, key, buildLiteralExtractor(value || key), optional || __privateGet(this, _required)));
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
      __privateMethod(this, _ParametersBuilder_instances, addParameter_fn).call(this, new Parameter(description, key, buildVariableExtractor(variable, buildSerializer(serializer)), optional || __privateGet(this, _required)));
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
  };
  _parameters2 = new WeakMap();
  _required = new WeakMap();
  _ParametersBuilder_instances = new WeakSet();
  addParameter_fn = function(parameter) {
    const items = __privateGet(this, _parameters2).parameters.slice(0);
    items.push(parameter);
    __privateSet(this, _parameters2, new Parameters(items));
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

  // node_modules/@barchart/common-js/lang/Enum.js
  var types = /* @__PURE__ */ new Map();
  var _code, _description2, _mapping;
  var _Enum = class _Enum {
    /**
     * @param {string} code - The unique code of the enumeration item.
     * @param {string} description - A description of the enumeration item.
     * @param {number=} mapping - An alternate key value (used when external systems identify enumeration items using integer values).
     */
    constructor(code, description, mapping) {
      __privateAdd(this, _code);
      __privateAdd(this, _description2);
      __privateAdd(this, _mapping);
      argumentIsRequired(code, "code", String);
      argumentIsRequired(description, "description", String);
      argumentIsOptional(mapping, "mapping", Number);
      if (number(mapping)) {
        argumentIsValid(mapping, "mapping", integer, "must be an integer");
      }
      __privateSet(this, _code, code);
      __privateSet(this, _description2, description);
      if (number(mapping)) {
        __privateSet(this, _mapping, mapping);
      } else {
        __privateSet(this, _mapping, null);
      }
      const c = this.constructor;
      if (!types.has(c)) {
        types.set(c, []);
      }
      const valid = _Enum.fromCode(c, __privateGet(this, _code)) === null && (__privateGet(this, _mapping) === null || _Enum.fromMapping(c, __privateGet(this, _mapping)) === null);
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
      return __privateGet(this, _code);
    }
    /**
     * The description.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return __privateGet(this, _description2);
    }
    /**
     * An alternate key value (used when external systems identify enumeration items
     * using numeric values). This value will not be present for all enumerations.
     *
     * @public
     * @returns {number|null}
     */
    get mapping() {
      return __privateGet(this, _mapping);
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
  _code = new WeakMap();
  _description2 = new WeakMap();
  _mapping = new WeakMap();
  var Enum = _Enum;

  // node_modules/@barchart/common-js/api/http/definitions/ProtocolType.js
  var _defaultPort, _prefix;
  var _ProtocolType = class _ProtocolType extends Enum {
    /**
     * @param {string} code
     * @param {number} defaultPort
     * @param {string} prefix
     */
    constructor(code, defaultPort, prefix) {
      super(code, code);
      __privateAdd(this, _defaultPort);
      __privateAdd(this, _prefix);
      argumentIsRequired(prefix, "prefix", String);
      argumentIsValid(defaultPort, "defaultPort", (p) => integer(p) && !(p < 0 || p > 65535));
      __privateSet(this, _defaultPort, defaultPort);
      __privateSet(this, _prefix, prefix);
    }
    /**
     * Returns the default TCP port used by the protocol.
     *
     * @public
     * @returns {number}
     */
    get defaultPort() {
      return __privateGet(this, _defaultPort);
    }
    /**
     * Returns the prefix used to compose a URL.
     *
     * @public
     * @returns {string}
     */
    get prefix() {
      return __privateGet(this, _prefix);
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
  _defaultPort = new WeakMap();
  _prefix = new WeakMap();
  var ProtocolType = _ProtocolType;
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
  var _template, _severe, _error, _verbose;
  var _FailureType = class _FailureType extends Enum {
    /**
     * @param {string} code - The enumeration code (and description).
     * @param {string} template - The template string for formatting human-readable messages.
     * @param {boolean=} severe - Indicates if the failure is severe (default is true).
     * @param {number=} error - The HTTP error code which should be used as part of an HTTP response.
     * @param {boolean=} verbose - Indicates if data object should be included when serialized.
     */
    constructor(code, template, severe, error, verbose) {
      super(code, code);
      __privateAdd(this, _template);
      __privateAdd(this, _severe);
      __privateAdd(this, _error);
      __privateAdd(this, _verbose);
      argumentIsRequired(template, "template", String);
      argumentIsOptional(severe, "severe", Boolean);
      argumentIsOptional(error, "error", Number);
      argumentIsOptional(verbose, "verbose", Boolean);
      __privateSet(this, _template, template);
      if (boolean(severe)) {
        __privateSet(this, _severe, severe);
      } else {
        __privateSet(this, _severe, true);
      }
      __privateSet(this, _error, error || null);
      __privateSet(this, _verbose, verbose || false);
    }
    /**
     * The template string for formatting human-readable messages.
     *
     * @public
     * @returns {string}
     */
    get template() {
      return __privateGet(this, _template);
    }
    /**
     * Indicates if the failure is serious.
     *
     * @public
     * @return {boolean}
     */
    get severe() {
      return __privateGet(this, _severe);
    }
    /**
     * The HTTP error code which should be used as part of an HTTP response.
     *
     * @public
     * @return {number|null}
     */
    get error() {
      return __privateGet(this, _error);
    }
    /**
     * Indicates if data object should be included when serialized.
     *
     * @public
     * @return {boolean}
     */
    get verbose() {
      return __privateGet(this, _verbose);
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
  _template = new WeakMap();
  _severe = new WeakMap();
  _error = new WeakMap();
  _verbose = new WeakMap();
  var FailureType = _FailureType;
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
  var _type, _data;
  var FailureReasonItem = class {
    /**
     * @param {FailureType} type
     * @param {object=} data
     */
    constructor(type, data) {
      __privateAdd(this, _type);
      __privateAdd(this, _data);
      argumentIsRequired(type, "type", FailureType, "FailureType");
      __privateSet(this, _type, type);
      __privateSet(this, _data, data || null);
    }
    /**
     * The {@link FailureType} of the item.
     *
     * @public
     * @returns {FailureType}
     */
    get type() {
      return __privateGet(this, _type);
    }
    /**
     * The data.
     *
     * @public
     * @return {object}
     */
    get data() {
      return __privateGet(this, _data);
    }
    /**
     * Formats a human-readable message, describing the failure.
     *
     * @public
     * @param {object=} root - Root data from the {@link FailureReason}.
     * @returns {string}
     */
    format(root) {
      return __privateGet(this, _type).template.replace(tokenRegex, (full, ignored, casing, token) => {
        let tokenToUse;
        let dataToRead;
        if (token.startsWith(rootPrefix)) {
          tokenToUse = token.slice(rootLength);
          dataToRead = root;
        } else {
          tokenToUse = token;
          dataToRead = __privateGet(this, _data);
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
  _type = new WeakMap();
  _data = new WeakMap();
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
  var _value2, _next;
  var _LinkedList = class _LinkedList {
    /**
     * @param {*} value - The value of current node.
     */
    constructor(value) {
      __privateAdd(this, _value2);
      __privateAdd(this, _next);
      __privateSet(this, _value2, value);
      __privateSet(this, _next, null);
    }
    /**
     * Returns the value associated with the current node.
     *
     * @public
     * @returns {*}
     */
    getValue() {
      return __privateGet(this, _value2);
    }
    /**
     * Returns the next node, if it exists; otherwise a null value is returned.
     *
     * @public
     * @returns {LinkedList|null}
     */
    getNext() {
      return __privateGet(this, _next);
    }
    /**
     * Returns true, if the node is the last one in the list.
     *
     * @public
     * @returns {boolean}
     */
    getIsTail() {
      return __privateGet(this, _next) === null;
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
      if (__privateGet(this, _next)) {
        __privateSet(next, _next, __privateGet(this, _next));
      }
      __privateSet(this, _next, next);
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
  _value2 = new WeakMap();
  _next = new WeakMap();
  var LinkedList = _LinkedList;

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
  var _name, _fields, _components, _strict, _revivers;
  var Schema = class {
    /**
     * @param {string} name - The name of the schema
     * @param {Field[]=} fields
     * @param {Component[]=} components
     * @param {boolean=} strict
     */
    constructor(name, fields, components, strict) {
      __privateAdd(this, _name);
      __privateAdd(this, _fields);
      __privateAdd(this, _components);
      __privateAdd(this, _strict);
      __privateAdd(this, _revivers);
      __privateSet(this, _name, name);
      __privateSet(this, _fields, fields || []);
      __privateSet(this, _components, components || []);
      __privateSet(this, _strict, boolean(strict) && strict);
      __privateSet(this, _revivers, getReviverItems(__privateGet(this, _fields), __privateGet(this, _components)));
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
      __privateGet(this, _fields).forEach((field) => {
        formatField(returnRef, field, data);
      });
      __privateGet(this, _components).forEach((component) => {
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
      return __privateGet(this, _name);
    }
    /**
     * The fields of the table.
     *
     * @public
     * @returns {Array<Field>}
     */
    get fields() {
      return [...__privateGet(this, _fields)];
    }
    /**
     * The components of the table.
     *
     * @public
     * @returns {Array<Component>}
     */
    get components() {
      return [...__privateGet(this, _components)];
    }
    /**
     * If true, only the explicitly defined fields and components will
     * be serialized.
     *
     * @public
     * @returns {boolean}
     */
    get strict() {
      return __privateGet(this, _strict);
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
      let head = __privateGet(this, _revivers);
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
      return `[Schema (name=${__privateGet(this, _name)})]`;
    }
  };
  _name = new WeakMap();
  _fields = new WeakMap();
  _components = new WeakMap();
  _strict = new WeakMap();
  _revivers = new WeakMap();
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
  var _name2, _reviver, _optional2, _reset, _array;
  var ReviverItem = class {
    constructor(name, reviver, optional, reset2, array2) {
      __privateAdd(this, _name2);
      __privateAdd(this, _reviver);
      __privateAdd(this, _optional2);
      __privateAdd(this, _reset);
      __privateAdd(this, _array);
      __privateSet(this, _name2, name);
      __privateSet(this, _reviver, reviver || getTautology());
      __privateSet(this, _optional2, boolean(optional) && optional);
      __privateSet(this, _reset, boolean(reset2) && reset2);
      __privateSet(this, _array, boolean(array2) && array2);
    }
    get name() {
      return __privateGet(this, _name2);
    }
    get reviver() {
      return __privateGet(this, _reviver);
    }
    get optional() {
      return __privateGet(this, _optional2);
    }
    get reset() {
      return __privateGet(this, _reset);
    }
    get array() {
      return __privateGet(this, _array);
    }
  };
  _name2 = new WeakMap();
  _reviver = new WeakMap();
  _optional2 = new WeakMap();
  _reset = new WeakMap();
  _array = new WeakMap();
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
  var _data2, _root, _current;
  var _FailureReason = class _FailureReason {
    /**
     * @param {object=} data - Data regarding the API request itself, likely independent of the failure data maintained in the tree structure.
     */
    constructor(data) {
      __privateAdd(this, _data2);
      __privateAdd(this, _root);
      __privateAdd(this, _current);
      __privateSet(this, _data2, data || null);
      __privateSet(this, _root, new Tree(null));
      __privateSet(this, _current, __privateGet(this, _root));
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
      const node = __privateGet(this, _current).addChild(new FailureReasonItem(type, data));
      if (boolean(group) && group) {
        __privateSet(this, _current, node);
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
      if (previous && __privateGet(this, _current).getIsInner()) {
        node = __privateGet(this, _current).getParent();
      } else {
        node = __privateGet(this, _root);
      }
      __privateSet(this, _current, node);
      return this;
    }
    /**
     * Returns a tree of strings describing the reasons for API failure.
     *
     * @public
     * @returns {Array}
     */
    format() {
      const reasons = __privateGet(this, _root).toJSObj((item) => {
        const formatted = {};
        formatted.code = item ? item.type.code : null;
        formatted.message = item ? item.format(__privateGet(this, _data2)) : null;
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
      return __privateGet(this, _root).search((item) => item.type === type, false, false) !== null;
    }
    /**
     * Indicates whether the tree of {@link FailureReasonItem} instances
     * contains at least one item considered severe.
     *
     * @public
     * @returns {boolean}
     */
    getIsSevere() {
      return __privateGet(this, _root).search((item) => item.type.severe, false, false) !== null;
    }
    /**
     * Searches the tree of {@link FailureReasonItem} instances for a
     * non-standard HTTP error code.
     *
     * @public
     * @returns {number|null}
     */
    getErrorCode() {
      const node = __privateGet(this, _root).search((item) => item.type.error !== null, true, false);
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
      __privateGet(reason, _root).walk((item) => {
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
  _data2 = new WeakMap();
  _root = new WeakMap();
  _current = new WeakMap();
  var FailureReason = _FailureReason;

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
  var _delegate;
  var DelegateErrorInterceptor = class extends ErrorInterceptor {
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      __privateAdd(this, _delegate);
      argumentIsRequired(delegate, "delegate", Function);
      __privateSet(this, _delegate, delegate);
    }
    /**
     * @protected
     * @override
     * @param {object} error
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(error, endpoint) {
      return __privateGet(this, _delegate).call(this, error, endpoint);
    }
    toString() {
      return "[DelegateErrorInterceptor]";
    }
  };
  _delegate = new WeakMap();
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
        } catch (e) {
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
  var _delegate2;
  var DelegateRequestInterceptor = class extends RequestInterceptor {
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      __privateAdd(this, _delegate2);
      argumentIsRequired(delegate, "delegate", Function);
      __privateSet(this, _delegate2, delegate);
    }
    /**
     * @protected
     * @override
     * @param {object} request
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(request, endpoint) {
      return __privateGet(this, _delegate2).call(this, request, endpoint);
    }
    toString() {
      return "[DelegateRequestInterceptor]";
    }
  };
  _delegate2 = new WeakMap();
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
  var _delegate3;
  var DelegateResponseInterceptor = class extends ResponseInterceptor {
    /**
     * @param {Function} delegate
     */
    constructor(delegate) {
      super();
      __privateAdd(this, _delegate3);
      argumentIsRequired(delegate, "delegate", Function);
      __privateSet(this, _delegate3, delegate);
    }
    /**
     * @protected
     * @override
     * @param {object} response
     * @param {Endpoint} endpoint
     * @returns {*}
     */
    _onProcess(response, endpoint) {
      return __privateGet(this, _delegate3).call(this, response, endpoint);
    }
    toString() {
      return "[DelegateResponseInterceptor]";
    }
  };
  _delegate3 = new WeakMap();
  var responseInterceptorEmpty = new ResponseInterceptor();
  var responseInterceptorData = new DelegateResponseInterceptor((response, ignored) => {
    return response.data;
  });

  // node_modules/@barchart/common-js/api/http/definitions/Endpoint.js
  var _name3, _description3, _verb, _protocol, _host, _port, _path, _query, _headers, _body, _credentials2, _requestInterceptor, _responseInterceptor, _errorInterceptor;
  var Endpoint = class {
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
      __privateAdd(this, _name3);
      __privateAdd(this, _description3);
      __privateAdd(this, _verb);
      __privateAdd(this, _protocol);
      __privateAdd(this, _host);
      __privateAdd(this, _port);
      __privateAdd(this, _path);
      __privateAdd(this, _query);
      __privateAdd(this, _headers);
      __privateAdd(this, _body);
      __privateAdd(this, _credentials2);
      __privateAdd(this, _requestInterceptor);
      __privateAdd(this, _responseInterceptor);
      __privateAdd(this, _errorInterceptor);
      __privateSet(this, _name3, name || null);
      __privateSet(this, _description3, description || null);
      __privateSet(this, _verb, verb || VerbType.GET);
      __privateSet(this, _protocol, protocol || ProtocolType.HTTPS);
      __privateSet(this, _host, host || null);
      __privateSet(this, _port, port || __privateGet(this, _protocol).defaultPort);
      __privateSet(this, _path, path || new Parameters());
      __privateSet(this, _query, query || new Parameters());
      __privateSet(this, _headers, headers || new Parameters());
      __privateSet(this, _body, body || new Parameters());
      __privateSet(this, _credentials2, credentials || null);
      __privateSet(this, _requestInterceptor, requestInterceptor || RequestInterceptor.EMPTY);
      __privateSet(this, _responseInterceptor, responseInterceptor || ResponseInterceptor.EMPTY);
      __privateSet(this, _errorInterceptor, errorInterceptor || ErrorInterceptor.EMPTY);
    }
    /**
     * The name of the endpoint (used for internal purposes only).
     *
     * @public
     * @returns {string}
     */
    get name() {
      return __privateGet(this, _name3);
    }
    /**
     * A description of the action performed by the endpoint, suitable for display to users.
     *
     * @public
     * @returns {string}
     */
    get description() {
      return __privateGet(this, _description3);
    }
    /**
     * The verb to use when making the request.
     *
     * @public
     * @returns {VerbType}
     */
    get verb() {
      return __privateGet(this, _verb);
    }
    /**
     * The protocol to use with the endpoint.
     *
     * @public
     * @returns {ProtocolType}
     */
    get protocol() {
      return __privateGet(this, _protocol);
    }
    /**
     * The host of the endpoint.
     *
     * @public
     * @returns {string}
     */
    get host() {
      return __privateGet(this, _host);
    }
    /**
     * The host of the endpoint.
     *
     * @public
     * @returns {number}
     */
    get port() {
      return __privateGet(this, _port);
    }
    /**
     * The path definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get path() {
      return __privateGet(this, _path);
    }
    /**
     * The query definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get query() {
      return __privateGet(this, _query);
    }
    /**
     * The header definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get headers() {
      return __privateGet(this, _headers);
    }
    /**
     * The body definition of the endpoint.
     *
     * @public
     * @returns {Parameters}
     */
    get body() {
      return __privateGet(this, _body);
    }
    /**
     * Credentials for the request.
     *
     * @public
     * @return {Credentials}
     */
    get credentials() {
      return __privateGet(this, _credentials2);
    }
    /**
     * The request interceptor of the endpoint.
     *
     * @public
     * @returns {RequestInterceptor|null}
     */
    get requestInterceptor() {
      return __privateGet(this, _requestInterceptor);
    }
    /**
     * The response interceptor of the endpoint.
     *
     * @public
     * @returns {ResponseInterceptor|null}
     */
    get responseInterceptor() {
      return __privateGet(this, _responseInterceptor);
    }
    /**
     * The error interceptor of the endpoint.
     *
     * @public
     * @returns {ErrorInterceptor|null}
     */
    get errorInterceptor() {
      return __privateGet(this, _errorInterceptor);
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
      if (!string(__privateGet(this, _host)) || __privateGet(this, _host).length === 0) {
        throw new Error("Endpoint host is invalid.");
      }
      if (!integer(__privateGet(this, _port)) || __privateGet(this, _port) < 0 || __privateGet(this, _port) > 65535) {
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
      return `[Endpoint (name=${__privateGet(this, _name3)})]`;
    }
  };
  _name3 = new WeakMap();
  _description3 = new WeakMap();
  _verb = new WeakMap();
  _protocol = new WeakMap();
  _host = new WeakMap();
  _port = new WeakMap();
  _path = new WeakMap();
  _query = new WeakMap();
  _headers = new WeakMap();
  _body = new WeakMap();
  _credentials2 = new WeakMap();
  _requestInterceptor = new WeakMap();
  _responseInterceptor = new WeakMap();
  _errorInterceptor = new WeakMap();

  // node_modules/@barchart/common-js/api/http/interceptors/CompositeErrorInterceptor.js
  var _a, _b;
  var CompositeErrorInterceptor = class extends ErrorInterceptor {
    /**
     * @param {ErrorInterceptor} a - The first interceptor to process.
     * @param {ErrorInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      __privateAdd(this, _a);
      __privateAdd(this, _b);
      argumentIsRequired(a, "a", ErrorInterceptor, "ErrorInterceptor");
      argumentIsRequired(b, "b", ErrorInterceptor, "ErrorInterceptor");
      __privateSet(this, _a, a);
      __privateSet(this, _b, b);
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
        const result = await __privateGet(this, _a).process(error, endpoint);
        return result;
      } catch (adjusted) {
        return __privateGet(this, _b).process(adjusted, endpoint);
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
  _a = new WeakMap();
  _b = new WeakMap();

  // node_modules/@barchart/common-js/api/http/interceptors/CompositeResponseInterceptor.js
  var _a2, _b2;
  var CompositeResponseInterceptor = class extends ResponseInterceptor {
    /**
     * @param {ResponseInterceptor} a - The first interceptor to process.
     * @param {ResponseInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      __privateAdd(this, _a2);
      __privateAdd(this, _b2);
      argumentIsRequired(a, "a", ResponseInterceptor, "ResponseInterceptor");
      argumentIsRequired(b, "b", ResponseInterceptor, "ResponseInterceptor");
      __privateSet(this, _a2, a);
      __privateSet(this, _b2, b);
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
      const adjusted = await __privateGet(this, _a2).process(response, endpoint);
      return __privateGet(this, _b2).process(adjusted, endpoint);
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
  _a2 = new WeakMap();
  _b2 = new WeakMap();

  // node_modules/@barchart/common-js/api/http/interceptors/CompositeRequestInterceptor.js
  var _a3, _b3;
  var CompositeRequestInterceptor = class extends RequestInterceptor {
    /**
     * @param {RequestInterceptor} a - The first interceptor to process.
     * @param {RequestInterceptor} b - The second interceptor to process.
     */
    constructor(a, b) {
      super();
      __privateAdd(this, _a3);
      __privateAdd(this, _b3);
      argumentIsRequired(a, "a", RequestInterceptor, "RequestInterceptor");
      argumentIsRequired(b, "b", RequestInterceptor, "RequestInterceptor");
      __privateSet(this, _a3, a);
      __privateSet(this, _b3, b);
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
      const adjusted = await __privateGet(this, _a3).process(request, endpoint);
      return __privateGet(this, _b3).process(adjusted, endpoint);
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
  _a3 = new WeakMap();
  _b3 = new WeakMap();

  // node_modules/@barchart/common-js/api/http/builders/EndpointBuilder.js
  var _endpoint;
  var _EndpointBuilder = class _EndpointBuilder {
    /**
     * @param {string} name
     * @param {string=} description
     */
    constructor(name, description) {
      __privateAdd(this, _endpoint);
      argumentIsRequired(name, "name", String);
      argumentIsOptional(description, "description", String);
      __privateSet(this, _endpoint, new Endpoint(name, description));
    }
    /**
     * The {@link Endpoint}, given all the information provided thus far.
     *
     * @public
     * @returns {Endpoint}
     */
    get endpoint() {
      return __privateGet(this, _endpoint);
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, updatedRequestInterceptor, this.endpoint.responseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, updatedResponseInterceptor, this.endpoint.errorInterceptor));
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
      __privateSet(this, _endpoint, new Endpoint(this.endpoint.name, this.endpoint.description, this.endpoint.verb, this.endpoint.protocol, this.endpoint.host, this.endpoint.port, this.endpoint.path, this.endpoint.query, this.endpoint.headers, this.endpoint.body, this.endpoint.credentials, this.endpoint.requestInterceptor, this.endpoint.responseInterceptor, updatedErrorInterceptor));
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
  _endpoint = new WeakMap();
  var EndpointBuilder = _EndpointBuilder;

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
    let _key3;
    while (i-- > 0) {
      _key3 = keys2[i];
      if (key === _key3.toLowerCase()) {
        return _key3;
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
      if (typeof source !== "object" || isArray(source)) {
        forEach(source, assignValue);
        continue;
      }
      const keys2 = Object.keys(source);
      for (let j = 0, len = keys2.length; j < len; j++) {
        assignValue(source[keys2[j]], keys2[j]);
      }
      if (!Object.getOwnPropertySymbols) {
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
    const define2 = (arr) => {
      arr.forEach((value) => {
        obj[value] = true;
      });
    };
    isArray(arrayOrString) ? define2(arrayOrString) : define2(String(arrayOrString).split(delimiter));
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
  var toJSONObject = (obj, replacer) => {
    const visited = /* @__PURE__ */ new WeakSet();
    const replace = isFunction(replacer) ? replacer : null;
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
              const reducedValue = visit(replace ? replace(value, void 0) : value);
              !isUndefined(reducedValue) && target.push(reducedValue);
            }
          } else {
            target = isArray(source) ? [] : {};
            forEach(source, (value, key) => {
              const reducedValue = visit(replace ? replace(value, key) : value);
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
      function setHeader(_value3, _header, _rewrite) {
        const lHeader = normalizeHeader(_header);
        if (!lHeader) {
          return;
        }
        const key = utils_default.findKey(self2, lHeader);
        if (!key || self2[key] === void 0 || _rewrite === true || _rewrite === void 0 && self2[key] !== false) {
          self2[headerSlot(key || _header)] = normalizeValue(_value3);
        }
      }
      const setHeaders = (headers, _rewrite) => utils_default.forEach(headers, (_value3, _header) => setHeader(_value3, _header, _rewrite));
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
    concat(...targets2) {
      return this.constructor.concat(this, ...targets2);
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
    static concat(first, ...targets2) {
      const computed = new this(first);
      targets2.forEach((target) => computed.set(target));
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
  var AGENT_KEYS = ["httpAgent", "httpsAgent"];
  var MAX_AGENT_LABEL_LENGTH = 100;
  function hasOwnOrPrototypeToJSON(source) {
    if (utils_default.hasOwnProp(source, "toJSON")) {
      return true;
    }
    const seen = /* @__PURE__ */ new Set([source]);
    let prototype2 = Object.getPrototypeOf(source);
    while (prototype2 && prototype2 !== Object.prototype && prototype2 !== Array.prototype && !seen.has(prototype2)) {
      if (utils_default.hasOwnProp(prototype2, "toJSON")) {
        return true;
      }
      seen.add(prototype2);
      prototype2 = Object.getPrototypeOf(prototype2);
    }
    return false;
  }
  function isAgentLike(value) {
    if (!utils_default.isObject(value)) {
      return false;
    }
    try {
      return !(utils_default.isPlainObject(value) || utils_default.isArray(value) || hasOwnOrPrototypeToJSON(value) || utils_default.isDate(value) || utils_default.isRegExp(value) || utils_default.isURLSearchParams(value));
    } catch (e) {
      return true;
    }
  }
  function readDataProperty(source, key, inherited) {
    const seen = /* @__PURE__ */ new Set();
    let target = source;
    while (target && !seen.has(target)) {
      seen.add(target);
      const descriptor = Object.getOwnPropertyDescriptor(target, key);
      if (descriptor) {
        return "value" in descriptor ? descriptor.value : void 0;
      }
      if (!inherited) {
        return void 0;
      }
      target = Object.getPrototypeOf(target);
    }
    return void 0;
  }
  function hasAgentShape(value) {
    try {
      return utils_default.isObject(readDataProperty(value, "sockets")) && utils_default.isObject(readDataProperty(value, "freeSockets")) && utils_default.isObject(readDataProperty(value, "requests")) && utils_default.isFunction(readDataProperty(value, "addRequest", true)) && !utils_default.isPlainObject(value) && !hasOwnOrPrototypeToJSON(value);
    } catch (e) {
      return false;
    }
  }
  function agentLabel(value) {
    let name;
    try {
      const ctor = value.constructor;
      name = ctor && ctor.name;
    } catch (e) {
    }
    const isUsableName = typeof name === "string" && name.length > 0 && name.length <= MAX_AGENT_LABEL_LENGTH;
    return `[${isUsableName ? name : "Agent"}]`;
  }
  function createAgentReplacer(config) {
    const knownAgents = /* @__PURE__ */ new Set();
    if (utils_default.isObject(config)) {
      for (const key of AGENT_KEYS) {
        let descriptor;
        try {
          descriptor = Object.getOwnPropertyDescriptor(config, key);
        } catch (e) {
          continue;
        }
        if (descriptor && "value" in descriptor && isAgentLike(descriptor.value)) {
          knownAgents.add(descriptor.value);
        }
      }
    }
    return (value, key) => {
      if (utils_default.isObject(value) && (knownAgents.has(value) || AGENT_KEYS.includes(key) && isAgentLike(value) || hasAgentShape(value))) {
        return agentLabel(value);
      }
      return value;
    };
  }
  function redactConfig(config, redactKeys, replaceAgent) {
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
          const reducedValue = visit(replaceAgent(v, i));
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
        for (const key of Object.keys(source)) {
          const reducedValue = lowerKeys.has(key.toLowerCase()) ? REDACTED : visit(replaceAgent(source[key], key));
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
  function isAxiosErrorLike(value) {
    if (value instanceof AxiosError) {
      return true;
    }
    if (!(value instanceof Error) && Object.prototype.toString.call(value) !== "[object Error]") {
      return false;
    }
    return utils_default.hasOwnProp(value, "isAxiosError") && value.isAxiosError === true;
  }
  function isUnsafeSnapshotKey(key) {
    return key === "__proto__" || key === "constructor" || key === "prototype";
  }
  var MAX_SNAPSHOT_DEPTH = 100;
  function isBinarySnapshotValue(value) {
    return utils_default.isArrayBuffer(value) || utils_default.isArrayBufferView(value) || utils_default.isBlob(value) || utils_default.isFile(value);
  }
  function createSnapshotArray(length) {
    const array2 = new Array(length);
    Object.defineProperty(array2, "toJSON", { __proto__: null, value: void 0 });
    return array2;
  }
  function setSnapshotElement(array2, index, value) {
    Object.defineProperty(array2, index, {
      __proto__: null,
      value,
      writable: true,
      enumerable: true,
      configurable: true
    });
  }
  var setValues = typeof Set !== "undefined" ? Set.prototype.values : null;
  var boxedPrimitiveValueOf = {
    "[object Number]": Number.prototype.valueOf,
    "[object String]": String.prototype.valueOf,
    "[object Boolean]": Boolean.prototype.valueOf
  };
  if (utils_default.isFunction(utils_default.global.BigInt)) {
    boxedPrimitiveValueOf["[object BigInt]"] = utils_default.global.BigInt.prototype.valueOf;
  }
  function unboxPrimitive(value) {
    const valueOf = boxedPrimitiveValueOf[Object.prototype.toString.call(value)];
    if (!valueOf) {
      return void 0;
    }
    try {
      return { value: valueOf.call(value) };
    } catch (err) {
      return void 0;
    }
  }
  function snapshotErrorResponseValue(source, rootKey, redactKeys) {
    const lowerKeys = new Set((redactKeys || []).map((k) => String(k).toLowerCase()));
    const seen = /* @__PURE__ */ new Set();
    const visit = (value, key, depth, isToJSONResult) => {
      if (typeof value === "bigint") {
        return value.toString();
      }
      if (typeof value === "function" || typeof value === "symbol") {
        return void 0;
      }
      if (value === null || typeof value !== "object") {
        return value;
      }
      if (depth > MAX_SNAPSHOT_DEPTH || isBinarySnapshotValue(value) || utils_default.isStream(value) || utils_default.isReadableStream(value) || isAxiosErrorLike(value) || seen.has(value)) {
        return void 0;
      }
      let hook;
      if (!isToJSONResult && hasOwnOrPrototypeToJSON(value)) {
        try {
          hook = value.toJSON;
        } catch (err) {
          return void 0;
        }
      }
      if (utils_default.isFunction(hook)) {
        let expanded;
        try {
          expanded = hook.call(value, key);
        } catch (err) {
          return void 0;
        }
        if (expanded !== value) {
          seen.add(value);
          const result2 = visit(expanded, key, depth, true);
          seen.delete(value);
          return result2;
        }
      }
      const unboxed = unboxPrimitive(value);
      if (unboxed) {
        return visit(unboxed.value, key, depth, true);
      }
      let setIterator;
      if (setValues && (value instanceof Set || Object.prototype.toString.call(value) === "[object Set]")) {
        try {
          setIterator = setValues.call(value);
        } catch (err) {
        }
      }
      seen.add(value);
      const toElement = (element, index) => {
        const elementKey = String(index);
        if (lowerKeys.has(elementKey)) {
          return REDACTED;
        }
        const reducedValue = visit(element, elementKey, depth + 1, false);
        return utils_default.isUndefined(reducedValue) ? null : reducedValue;
      };
      let result;
      if (setIterator) {
        result = createSnapshotArray(0);
        for (const element of setIterator) {
          setSnapshotElement(result, result.length, toElement(element, result.length));
        }
      } else if (utils_default.isArray(value)) {
        result = createSnapshotArray(value.length);
        for (let i = 0; i < result.length; i++) {
          setSnapshotElement(result, i, utils_default.hasOwnProp(value, i) ? toElement(value[i], i) : null);
        }
      } else {
        result = /* @__PURE__ */ Object.create(null);
        for (const [entryKey, nested] of Object.entries(value)) {
          if (isUnsafeSnapshotKey(entryKey)) {
            continue;
          }
          const reducedValue = lowerKeys.has(entryKey.toLowerCase()) ? REDACTED : visit(nested, entryKey, depth + 1, false);
          if (!utils_default.isUndefined(reducedValue)) {
            result[entryKey] = reducedValue;
          }
        }
      }
      seen.delete(value);
      return result;
    };
    try {
      return visit(source, rootKey, 0, false);
    } catch (err) {
      return void 0;
    }
  }
  function serializeErrorResponse(response, redactKeys) {
    if (!response || typeof response !== "object") {
      return void 0;
    }
    const keys2 = utils_default.isArray(redactKeys) ? redactKeys : [];
    const lowerKeys = new Set(keys2.map((k) => String(k).toLowerCase()));
    const snapshot = /* @__PURE__ */ Object.create(null);
    if (utils_default.hasOwnProp(response, "status")) {
      snapshot.status = response.status;
    }
    if (utils_default.hasOwnProp(response, "statusText")) {
      snapshot.statusText = lowerKeys.has("statustext") ? REDACTED : response.statusText;
    }
    if (utils_default.hasOwnProp(response, "headers") && response.headers != null) {
      if (lowerKeys.has("headers")) {
        snapshot.headers = REDACTED;
      } else {
        const serializedHeaders = snapshotErrorResponseValue(response.headers, "headers", keys2);
        if (!utils_default.isUndefined(serializedHeaders)) {
          snapshot.headers = serializedHeaders;
        }
      }
    }
    if (utils_default.hasOwnProp(response, "data")) {
      if (lowerKeys.has("data")) {
        snapshot.data = REDACTED;
      } else {
        const serializedData = snapshotErrorResponseValue(response.data, "data", keys2);
        if (!utils_default.isUndefined(serializedData)) {
          snapshot.data = serializedData;
        }
      }
    }
    return snapshot;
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
      const replaceAgent = createAgentReplacer(config);
      const serializedConfig = utils_default.isArray(redactKeys) && redactKeys.length > 0 ? redactConfig(config, redactKeys, replaceAgent) : utils_default.toJSONObject(config, replaceAgent);
      const serializeResponse = config && utils_default.hasOwnProp(config, "serializeErrorResponse") && config.serializeErrorResponse === true;
      const json = {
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
      if (serializeResponse) {
        let serializedResponse;
        try {
          const response = this.response;
          serializedResponse = response ? serializeErrorResponse(response, redactKeys) : void 0;
        } catch (err) {
          serializedResponse = void 0;
        }
        if (serializedResponse !== void 0) {
          json.response = serializedResponse;
        }
      }
      return json;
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
      return JSON.stringify(value, function limitDepth(_key3, currentValue) {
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
  var { propertyIsEnumerable: propertyIsEnumerable2 } = Object.prototype;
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
  var ownEnumerableKeysOfBoth = (a, b) => {
    const keys2 = ownEnumerableKeys(a);
    const keysOfB = ownEnumerableKeys(b);
    if (keys2.length === 0) return keysOfB;
    for (let i = 0, len = keysOfB.length; i < len; i++) {
      if (!propertyIsEnumerable2.call(a, keysOfB[i])) keys2.push(keysOfB[i]);
    }
    return keys2;
  };
  function mergeParams(a, b) {
    const pending = [];
    const copies = /* @__PURE__ */ new WeakMap();
    const empty2 = {};
    function copy(target, source) {
      if (!utils_default.isPlainObject(source)) {
        return utils_default.isArray(source) ? source.slice() : source;
      }
      const base = utils_default.isPlainObject(target) ? target : empty2;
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
    return mergeConfigs(config1, config2, false);
  }
  function mergeConfigWithUrl(config1, config2, url) {
    const config = mergeConfigs(config1, config2, true);
    config.url = url;
    return config;
  }
  function mergeConfigs(config1, config2, skipUrl) {
    config1 = config1 || {};
    config2 = config2 || {};
    const config = /* @__PURE__ */ Object.create(null);
    Object.defineProperty(config, "hasOwnProperty", hasOwnPropertyDescriptor);
    const keys2 = ownEnumerableKeysOfBoth(config1, config2);
    for (let i = 0, len = keys2.length; i < len; i++) {
      const prop = keys2[i];
      if (prop === "__proto__" || prop === "constructor" || prop === "prototype") continue;
      if (skipUrl && prop === "url") continue;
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
    (_2, hex) => String.fromCharCode(parseInt(hex, 16))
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
  var composeSignals = (signals, timeout2) => {
    signals = signals ? signals.filter(Boolean) : [];
    if (!timeout2 && !signals.length) {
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
    let timer = timeout2 && setTimeout(() => {
      timer = null;
      onabort(new AxiosError_default(`timeout of ${timeout2}ms exceeded`, AxiosError_default.ETIMEDOUT));
    }, timeout2);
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
        const crypto2 = utils_default.global.crypto;
        if (!crypto2 || !utils_default.isFunction(crypto2.getRandomValues)) {
          throw new AxiosError_default("Random byte generation is not supported", AxiosError_default.ERR_NOT_SUPPORT);
        }
        const random = new Uint8Array(18);
        crypto2.getRandomValues(random);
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
  var VERSION = "1.23.0";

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
    (_2, hex) => String.fromCharCode(parseInt(hex, 16))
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
  var getMultipartBoundary = (contentType) => {
    if (!utils_default.isString(contentType) || !/^multipart\/form-data(?:\s*;|$)/i.test(contentType.trim())) {
      return void 0;
    }
    const parameters = AxiosHeaders_default.parseParameters(contentType);
    return utils_default.hasOwnProp(parameters, "boundary") && parameters.boundary !== "" ? parameters.boundary : void 0;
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
        timeout: timeout2,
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
        timeout2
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
        const formBoundary = getMultipartBoundary(formContentType);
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
        if (utils_default.isFormData(data) && getMultipartBoundary(headers.getContentType()) === void 0) {
          headers.delete("content-type");
        }
        if (!platform_default.hasStandardBrowserEnv && !platform_default.hasStandardBrowserWebWorkerEnv) {
          headers.set("User-Agent", "axios/" + VERSION, false);
        }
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
      const data = config.data;
      config.headers.setContentType(
        utils_default.isBlob(data) || utils_default.isFile(data) ? data.type || "application/octet-stream" : "application/x-www-form-urlencoded",
        false
      );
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
    validators[type] = function validator5(thing) {
      return typeof thing === type || "a" + (i < 1 ? "n " : " ") + type;
    };
  });
  var deprecatedWarnings = {};
  validators.transitional = function transitional(validator5, version2, message) {
    function formatMessage(opt, desc) {
      return "[Axios v" + VERSION + "] Transitional option '" + opt + "'" + desc + (message ? ". " + message : "");
    }
    return (value, opt, opts) => {
      if (validator5 === false) {
        throw new AxiosError_default(
          formatMessage(opt, " has been removed" + (version2 ? " in " + version2 : "")),
          AxiosError_default.ERR_DEPRECATED
        );
      }
      if (version2 && !deprecatedWarnings[opt]) {
        deprecatedWarnings[opt] = true;
        console.warn(
          formatMessage(
            opt,
            " has been deprecated since v" + version2 + " and will be removed in the near future"
          )
        );
      }
      return validator5 ? validator5(value, opt, opts) : true;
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
      const validator5 = Object.prototype.hasOwnProperty.call(schema, opt) ? schema[opt] : void 0;
      if (validator5) {
        const value = options[opt];
        const result = value === void 0 || validator5(value, opt, options);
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
        config = mergeConfigWithUrl(
          this.defaults,
          utils_default.isObject(config) || utils_default.isFunction(config) ? config : {},
          configOrUrl
        );
      } else {
        config = mergeConfig(this.defaults, configOrUrl || {});
      }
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
          withXsrfToken: validators2.spelling("withXSRFToken"),
          serializeErrorResponse: validators2.boolean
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
        } catch (e) {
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

  // lib/AlertManager.js
  var import_baseCodeToUnitCode = __toESM(require_baseCodeToUnitCode(), 1);
  var import_price = __toESM(require_price(), 1);
  var import_value = __toESM(require_value(), 1);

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

  // lib/data/validators/instrument.js
  var instrument_default = {
    forCreate: (symbol, instrument, property) => {
      argumentIsRequired(symbol, symbol, String);
      if (nil(instrument) || undef(instrument)) {
        throw new Error(`${symbol} does not appear to be a valid symbol.`);
      }
      if (boolean(instrument.expired) && instrument.expired) {
        throw new Error(`${symbol} appears to be expired.`);
      }
      if (number(instrument.symbolType) && instrument.symbolType === 34) {
        throw new Error(`${symbol} appears to be an equity option. Equity options are unsupported.`);
      }
      if (property) {
        if (number(instrument.symbolType) && instrument.symbolType === 12 && (property.property_id < 1 || property.property_id > 8)) {
          throw new Error(`${symbol} appears to be a futures option. Alerts for futures options can only target price and volume attributes.`);
        }
        if ((property.property_id === 238 || property.property_id === 239) && !instrument.hasOptions) {
          throw new Error(`${symbol} does not have options and cannot be used for option flow alerts`);
        }
        if ((property.property_id === 238 || property.property_id === 239) && !(instrument.symbolType === 1 || instrument.symbolType === 7 || instrument.symbolType === 9)) {
          throw new Error(`${symbol} does not support option flow alerts`);
        }
      }
    }
  };

  // lib/data/validators/publisherTypeDefault.js
  var validator2 = {
    forCreate: (publisherTypeDefault, description) => {
      const ptd = publisherTypeDefault;
      const d = getDescription4(description);
      validator2.forUser(ptd, description);
      argumentIsRequired(ptd.publisher_type_id, `${d}.publisher_type_id`, Number);
      argumentIsRequired(ptd.default_recipient, `${d}.default_recipient`, String);
      argumentIsOptional(ptd.allow_window_timezone, `${d}.allow_window_timezone`, String);
      argumentIsOptional(ptd.allow_window_start, `${d}.allow_window_start`, String);
      argumentIsOptional(ptd.allow_window_end, `${d}.allow_window_end`, String);
      if (ptd.allow_window_start === "") {
        ptd.allow_window_start = null;
      }
      if (ptd.allow_window_end === "") {
        ptd.allow_window_end = null;
      }
      if (ptd.active_alert_types === void 0 || ptd.active_alert_types === null) {
        delete ptd.active_alert_types;
      }
      if (ptd.active_alert_types) {
        argumentIsArray(ptd.active_alert_types, `${d}.active_alert_types`, String);
      }
    },
    forClear: (publisherTypeDefault, description) => {
      const ptd = publisherTypeDefault;
      const d = getDescription4(description);
      validator2.forUser(ptd, description);
      argumentIsRequired(ptd.publisher_type_id, `${d}.publisher_type_id`, Number);
    },
    forUser: (publisherTypeDefault, description) => {
      const ptd = publisherTypeDefault;
      const d = getDescription4(description);
      argumentIsRequired(ptd, d, Object);
      argumentIsOptional(ptd.user_id, `${d}.user_id`, String);
      argumentIsOptional(ptd.alert_system, `${d}.alert_system`, String);
    }
  };
  function getDescription4(description) {
    if (string(description)) {
      return description;
    } else {
      return "publisherTypeDefault";
    }
  }
  var publisherTypeDefault_default = validator2;

  // lib/data/validators/templateCondition.js
  var templateCondition_default = {
    forCreate: (condition, description) => {
      const d = getDescription5(description);
      argumentIsRequired(condition.property, `${d}.property`, Object);
      argumentIsRequired(condition.property.property_id, `${d}.property.property_id`, Number);
      argumentIsRequired(condition.operator, `${d}.operator`, Object);
      argumentIsRequired(condition.operator.operator_id, `${d}.operator.operator_id`, Number);
      if (Array.isArray(condition.operator.operand)) {
        argumentIsArray(condition.operator.operand, `${d}.operator.operand`, String);
      } else {
        argumentIsOptional(condition.operator.operand, `${d}.operator.operand`, String);
      }
      if (condition.operator.modifiers) {
        argumentIsArray(condition.operator.modifiers, `${d}.operator.modifiers`, validateModifier2);
      }
    }
  };
  function getDescription5(description) {
    if (string(description)) {
      return description;
    } else {
      return "template condition";
    }
  }
  function validateModifier2(modifier, d) {
    argumentIsRequired(modifier.modifier_id, `${d}.modifier_id`, Number);
    argumentIsRequired(modifier.value, `${d}.value`, String);
  }

  // lib/data/validators/template.js
  var validator3 = {
    forCreate: (template, description) => {
      const d = getDescription6(description);
      validator3.forUser(template, description);
      argumentIsOptional(template.name, `${d}.name`, String);
      argumentIsOptional(template.description, `${d}.description`, String);
      argumentIsOptional(template.frequency, `${d}.frequency`, String);
      argumentIsOptional(template.alert_type, `${d}.alert_type`, String);
      argumentIsOptional(template.use_as_default, `${d}.use_as_default`, Boolean);
      argumentIsArray(template.conditions, `${d}.conditions`, templateCondition_default.forCreate);
    },
    forQuery: (template, description) => {
      const d = getDescription6(description);
      argumentIsRequired(template, d, Object);
      argumentIsRequired(template.template_id, `${d}.template_id`, String);
    },
    forUpdate: (template, description) => {
      const d = getDescription6(description);
      argumentIsRequired(template, d, Object);
      argumentIsRequired(template.template_id, `${d}.template_id`, String);
      argumentIsOptional(template.name, `${d}.name`, String);
      argumentIsOptional(template.description, `${d}.description`, String);
      argumentIsOptional(template.frequency, `${d}.frequency`, String);
      argumentIsOptional(template.use_as_default, `${d}.use_as_default`, Boolean);
      argumentIsOptional(template.sort_order, `${d}.sort_order`, Number);
    },
    forUser: (template, description) => {
      const d = getDescription6(description);
      argumentIsRequired(template, d, Object);
      argumentIsRequired(template.user_id, `${d}.user_id`, String);
      argumentIsRequired(template.alert_system, `${d}.alert_system`, String);
    }
  };
  function getDescription6(description) {
    if (string(description)) {
      return description;
    } else {
      return "template";
    }
  }
  var template_default = validator3;

  // lib/data/validators/trigger.js
  var validator4 = {
    forLookup: (query, description) => {
      const d = getDescription7(description);
      argumentIsRequired(query.alert_id, `${d}.alert_id`, String);
      argumentIsRequired(query.trigger_date, `${d}.trigger_date`, Number);
    },
    forQuery: (query, description) => {
      const d = getDescription7(description);
      validator4.forUser(query, description);
      argumentIsOptional(query.trigger_date, `${d}.trigger_date`, Number);
      argumentIsOptional(query.trigger_status, `${d}.trigger_status`, String);
    },
    forUpdate: (query, description) => {
      const d = getDescription7(description);
      argumentIsRequired(query.alert_id, `${d}.alert_id`, String);
      argumentIsRequired(query.trigger_date, `${d}.trigger_date`, String);
      argumentIsOptional(query.trigger_status, `${d}.trigger_status`, String);
    },
    forBatch: (query, description) => {
      const d = getDescription7(description);
      validator4.forUser(query, description);
      argumentIsOptional(query.trigger_status, `${d}.trigger_status`, String);
    },
    forUser: (query, description) => {
      const d = getDescription7(description);
      argumentIsRequired(query, d, Object);
      argumentIsRequired(query.user_id, `${d}.user_id`, String);
      argumentIsRequired(query.alert_system, `${d}.alert_system`, String);
    }
  };
  function getDescription7(description) {
    if (string(description)) {
      return description;
    } else {
      return "trigger";
    }
  }
  var trigger_default = validator4;

  // lib/data/validators/validate.js
  var validate_default = {
    alert: alert_default,
    condition: condition_default,
    instrument: instrument_default,
    publisher: publisher_default,
    publisherTypeDefault: publisherTypeDefault_default,
    template: template_default,
    templateCondition: templateCondition_default,
    trigger: trigger_default
  };

  // lib/adapters/AdapterBase.js
  var _host2, _port2, _secure;
  var AdapterBase = class extends Disposable {
    constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
      super();
      __privateAdd(this, _host2);
      __privateAdd(this, _port2);
      __privateAdd(this, _secure);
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
      __privateSet(this, _host2, host);
      __privateSet(this, _port2, port);
      __privateSet(this, _secure, secure);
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
      return __privateGet(this, _host2);
    }
    /**
     * The TCP port number of the Barchart Alerting Service.
     *
     * @public
     * @returns {String}
     */
    get port() {
      return __privateGet(this, _port2);
    }
    /**
     * Indicates if encryption will be used (e.g. WSS, HTTPS).
     *
     * @public
     * @returns {String}
     */
    get secure() {
      return __privateGet(this, _secure);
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
    async assignMarketDataConfiguration(marketDataConfiguration2) {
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
  _host2 = new WeakMap();
  _port2 = new WeakMap();
  _secure = new WeakMap();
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

  // node_modules/@barchart/common-js/timing/Scheduler.js
  var _timeoutBindings, _intervalBindings;
  var _Scheduler = class _Scheduler extends Disposable {
    constructor() {
      super();
      __privateAdd(this, _timeoutBindings);
      __privateAdd(this, _intervalBindings);
      __privateSet(this, _timeoutBindings, {});
      __privateSet(this, _intervalBindings, {});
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
          const disposable = __privateGet(this, _timeoutBindings)[timeoutToken];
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
        __privateGet(this, _timeoutBindings)[timeoutToken] = Disposable.fromAction(() => {
          clearTimeout(timeoutToken);
          if (!timeoutComplete) {
            reject(new Error(`Failed to complete [ ${actionDescription || "unnamed action"} ], the scheduler was disposed before the timer elapsed.`));
          }
          delete __privateGet(this, _timeoutBindings)[timeoutToken];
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
        } catch (e) {
        }
      };
      const token = setInterval(wrappedAction, millisecondInterval);
      __privateGet(this, _intervalBindings)[token] = Disposable.fromAction(() => {
        clearInterval(token);
        delete __privateGet(this, _intervalBindings)[token];
      });
      return __privateGet(this, _intervalBindings)[token];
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
      keys(__privateGet(this, _timeoutBindings)).forEach((key) => {
        __privateGet(this, _timeoutBindings)[key].dispose();
      });
      keys(__privateGet(this, _intervalBindings)).forEach((key) => {
        __privateGet(this, _intervalBindings)[key].dispose();
      });
      __privateSet(this, _timeoutBindings, null);
      __privateSet(this, _intervalBindings, null);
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
  _timeoutBindings = new WeakMap();
  _intervalBindings = new WeakMap();
  var Scheduler = _Scheduler;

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
  var _tokenGenerator, _tokenPromise, _refreshTimestamp, _refreshPending, _refreshInterval, _refreshJitter, _scheduler, _JwtProvider_static, getJwtProviderForImpersonation_fn;
  var _JwtProvider = class _JwtProvider extends Disposable {
    constructor(tokenGenerator, refreshInterval) {
      super();
      __privateAdd(this, _tokenGenerator);
      __privateAdd(this, _tokenPromise);
      __privateAdd(this, _refreshTimestamp);
      __privateAdd(this, _refreshPending);
      __privateAdd(this, _refreshInterval);
      __privateAdd(this, _refreshJitter);
      __privateAdd(this, _scheduler);
      argumentIsRequired(tokenGenerator, "tokenGenerator", Function);
      argumentIsOptional(refreshInterval, "refreshInterval", Number);
      __privateSet(this, _tokenGenerator, tokenGenerator);
      __privateSet(this, _tokenPromise, null);
      __privateSet(this, _refreshTimestamp, null);
      __privateSet(this, _refreshPending, false);
      if (number(refreshInterval)) {
        __privateSet(this, _refreshInterval, Math.max(refreshInterval || 0, 0));
        __privateSet(this, _refreshJitter, range(0, Math.floor(__privateGet(this, _refreshInterval) / 10)));
      } else {
        __privateSet(this, _refreshInterval, null);
        __privateSet(this, _refreshJitter, null);
      }
      __privateSet(this, _scheduler, new Scheduler());
    }
    /**
     * Reads the current token, refreshing if necessary.
     *
     * @public
     * @async
     * @returns {Promise<String>}
     */
    async getToken() {
      if (__privateGet(this, _refreshPending) && __privateGet(this, _tokenPromise)) {
        return __privateGet(this, _tokenPromise);
      }
      if (__privateGet(this, _tokenPromise) === null || __privateGet(this, _refreshInterval) === null || __privateGet(this, _refreshInterval) > 0 && getTime() > __privateGet(this, _refreshTimestamp) + __privateGet(this, _refreshInterval) + __privateGet(this, _refreshJitter)) {
        __privateSet(this, _refreshPending, true);
        __privateSet(this, _tokenPromise, (async () => {
          try {
            const token = await __privateGet(this, _scheduler).backoff(() => __privateGet(this, _tokenGenerator).call(this), 100, "Read JWT", 3);
            __privateSet(this, _refreshTimestamp, getTime());
            return token;
          } catch (e) {
            __privateSet(this, _tokenPromise, null);
            __privateSet(this, _refreshTimestamp, null);
            throw e;
          } finally {
            __privateSet(this, _refreshPending, false);
          }
        })());
      }
      return __privateGet(this, _tokenPromise);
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
      var _a4;
      return __privateMethod(_a4 = _JwtProvider, _JwtProvider_static, getJwtProviderForImpersonation_fn).call(_a4, Configuration.getJwtImpersonationHost, "demo", userId, contextId, alertSystem, permissions, refreshInterval);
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
      var _a4;
      return __privateMethod(_a4 = _JwtProvider, _JwtProvider_static, getJwtProviderForImpersonation_fn).call(_a4, Configuration.getJwtImpersonationHost, "dev", userId, contextId, alertSystem, permissions, refreshInterval);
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
      var _a4;
      return __privateMethod(_a4 = _JwtProvider, _JwtProvider_static, getJwtProviderForImpersonation_fn).call(_a4, Configuration.getJwtImpersonationHost, "admin", userId, contextId, alertSystem, permissions, refreshInterval);
    }
    static forEnvironment(environment, userId, contextId, alertSystem, permissions, refreshInterval) {
      var _a4;
      return __privateMethod(_a4 = _JwtProvider, _JwtProvider_static, getJwtProviderForImpersonation_fn).call(_a4, Configuration.getJwtImpersonationHost, environment, userId, contextId, alertSystem, permissions, refreshInterval);
    }
    _onDispose() {
      __privateGet(this, _scheduler).dispose();
      __privateSet(this, _scheduler, null);
    }
    toString() {
      return "[JwtProvider]";
    }
  };
  _tokenGenerator = new WeakMap();
  _tokenPromise = new WeakMap();
  _refreshTimestamp = new WeakMap();
  _refreshPending = new WeakMap();
  _refreshInterval = new WeakMap();
  _refreshJitter = new WeakMap();
  _scheduler = new WeakMap();
  _JwtProvider_static = new WeakSet();
  getJwtProviderForImpersonation_fn = function(host, environment, userId, contextId, alertSystem, permissions, refreshInterval) {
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
  };
  __privateAdd(_JwtProvider, _JwtProvider_static);
  var JwtProvider = _JwtProvider;
  function getTime() {
    return (/* @__PURE__ */ new Date()).getTime();
  }

  // lib/adapters/AdapterForHttp.js
  var _jwtProvider, _createAlertEndpoint, _retrieveAlertEndpoint, _retrieveAlertsEndpoint, _updateAlertEndpoint, _updateAlertsForUserEndpoint, _deleteAlertEndpoint, _retrieveTriggerEndpoint, _retrieveTriggersEndpoint, _updateTriggerEndpoint, _updateTriggersEndpoint, _createTemplateEndpoint, _retrieveTemplatesEndpoint, _updateTemplateEndpoint, _updateTemplateOrderEndpoint, _deleteTemplateEndpoint, _retrieveTargetsEndpoint, _retrievePropertiesEndpoint, _retrieveOperatorsEndpoint, _retrieveModifiersEndpoint, _retrievePublisherTypesEndpoint, _retrievePublisherTypeDefaultsEndpoint, _assignPublisherTypeDefaultEndpoint, _deletePublisherTypeDefaultEndpoint, _retrieveMarketDataConfigurationEndpoint, _assignMarketDataConfigurationEndpoint, _retrieveUserEndpoint, _retrieveVersionEndpoint, _scheduler2, _alertSubscriberMap, _triggerSubscriberMap, _templateSubscriberMap, _AdapterForHttp_instances, schedulePoll_fn, getRequestInterceptorForJwt_fn;
  var AdapterForHttp = class extends AdapterBase {
    constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
      super(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged);
      __privateAdd(this, _AdapterForHttp_instances);
      __privateAdd(this, _jwtProvider);
      __privateAdd(this, _createAlertEndpoint);
      __privateAdd(this, _retrieveAlertEndpoint);
      __privateAdd(this, _retrieveAlertsEndpoint);
      __privateAdd(this, _updateAlertEndpoint);
      __privateAdd(this, _updateAlertsForUserEndpoint);
      __privateAdd(this, _deleteAlertEndpoint);
      __privateAdd(this, _retrieveTriggerEndpoint);
      __privateAdd(this, _retrieveTriggersEndpoint);
      __privateAdd(this, _updateTriggerEndpoint);
      __privateAdd(this, _updateTriggersEndpoint);
      __privateAdd(this, _createTemplateEndpoint);
      __privateAdd(this, _retrieveTemplatesEndpoint);
      __privateAdd(this, _updateTemplateEndpoint);
      __privateAdd(this, _updateTemplateOrderEndpoint);
      __privateAdd(this, _deleteTemplateEndpoint);
      __privateAdd(this, _retrieveTargetsEndpoint);
      __privateAdd(this, _retrievePropertiesEndpoint);
      __privateAdd(this, _retrieveOperatorsEndpoint);
      __privateAdd(this, _retrieveModifiersEndpoint);
      __privateAdd(this, _retrievePublisherTypesEndpoint);
      __privateAdd(this, _retrievePublisherTypeDefaultsEndpoint);
      __privateAdd(this, _assignPublisherTypeDefaultEndpoint);
      __privateAdd(this, _deletePublisherTypeDefaultEndpoint);
      __privateAdd(this, _retrieveMarketDataConfigurationEndpoint);
      __privateAdd(this, _assignMarketDataConfigurationEndpoint);
      __privateAdd(this, _retrieveUserEndpoint);
      __privateAdd(this, _retrieveVersionEndpoint);
      __privateAdd(this, _scheduler2);
      __privateAdd(this, _alertSubscriberMap);
      __privateAdd(this, _triggerSubscriberMap);
      __privateAdd(this, _templateSubscriberMap);
      argumentIsOptional(host, "host", String);
      argumentIsOptional(port, "port", Number);
      argumentIsOptional(secure, "secure", Boolean);
      __privateSet(this, _jwtProvider, null);
      const requestInterceptor = __privateMethod(this, _AdapterForHttp_instances, getRequestInterceptorForJwt_fn).call(this);
      let protocolType;
      if (secure) {
        protocolType = ProtocolType.HTTPS;
      } else {
        protocolType = ProtocolType.HTTP;
      }
      __privateSet(this, _createAlertEndpoint, EndpointBuilder.for("create-alert", "Create alert").withVerb(VerbType.POST).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveAlertEndpoint, EndpointBuilder.for("query", "Query").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withVariableParameter("alert_id", "alert_id", "alert_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveAlertsEndpoint, EndpointBuilder.for("query", "Query").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _updateAlertEndpoint, EndpointBuilder.for("update-alert", "Update alert").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withVariableParameter("alert_id", "alert_id", "alert_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _updateAlertsForUserEndpoint, EndpointBuilder.for("update-alert", "Update alert").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _deleteAlertEndpoint, EndpointBuilder.for("delete-alert", "Delete alert").withVerb(VerbType.DELETE).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alerts", "alerts").withVariableParameter("alert_id", "alert_id", "alert_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveTriggerEndpoint, EndpointBuilder.for("retrieve-alert-trigger", "Retrieve alert trigger").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withVariableParameter("alert_id", "alert_id", "alert_id").withVariableParameter("trigger_date", "trigger_date", "trigger_date");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveTriggersEndpoint, EndpointBuilder.for("retrieve-alert-triggers", "Retrieve alert triggers").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withQueryBuilder((pb) => {
        pb.withVariableParameter("trigger_date", "trigger_date", "trigger_date", true).withVariableParameter("trigger_status", "trigger_status", "trigger_status", true);
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _updateTriggerEndpoint, EndpointBuilder.for("update-trigger", "Update trigger").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withVariableParameter("alert_id", "alert_id", "alert_id").withVariableParameter("trigger_date", "trigger_date", "trigger_date");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _updateTriggersEndpoint, EndpointBuilder.for("update-triggers", "Update triggers").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("triggers", "triggers").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _createTemplateEndpoint, EndpointBuilder.for("create-template", "Create template").withVerb(VerbType.POST).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveTemplatesEndpoint, EndpointBuilder.for("retrieve-templates", "Retrieve templates").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withLiteralParameter("users", "users").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _updateTemplateEndpoint, EndpointBuilder.for("update-template", "Update template").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withVariableParameter("template_id", "template_id", "template_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _updateTemplateOrderEndpoint, EndpointBuilder.for("update-template-order", "Update template ordering").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withLiteralParameter("batch", "batch").withLiteralParameter("sorting", "sorting");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _deleteTemplateEndpoint, EndpointBuilder.for("delete-template", "Delete template").withVerb(VerbType.DELETE).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("templates", "templates").withVariableParameter("template_id", "template_id", "template_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveTargetsEndpoint, EndpointBuilder.for("retrieve-targets", "Retrieve targets").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("targets", "targets");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrievePropertiesEndpoint, EndpointBuilder.for("retrieve-properties", "Retrieve properties").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("targets", "targets").withLiteralParameter("properties", "properties");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveOperatorsEndpoint, EndpointBuilder.for("retrieve-operators", "Retrieve operators").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("operators", "operators");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveModifiersEndpoint, EndpointBuilder.for("retrieve-modifiers", "Retrieve modifiers").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("modifiers", "modifiers");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrievePublisherTypesEndpoint, EndpointBuilder.for("retrieve-publisher-types", "Retrieve publisher types").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrievePublisherTypeDefaultsEndpoint, EndpointBuilder.for("retrieve-publisher-type-defaults", "Retrieve publisher type defaults").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers").withLiteralParameter("default", "default").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _assignPublisherTypeDefaultEndpoint, EndpointBuilder.for("assign-publisher-type-default", "Assign default publisher type").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers").withLiteralParameter("default", "default").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id").withVariableParameter("publisher_type_id", "publisher_type_id", "publisher_type_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _deletePublisherTypeDefaultEndpoint, EndpointBuilder.for("delete-publisher-type-default", "Clear default publisher type").withVerb(VerbType.DELETE).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("publishers", "publishers").withLiteralParameter("default", "default").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id").withVariableParameter("publisher_type_id", "publisher_type_id", "publisher_type_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveMarketDataConfigurationEndpoint, EndpointBuilder.for("get-market-data-configuration", "Get market data configuration").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("market", "market").withLiteralParameter("configuration", "configuration").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _assignMarketDataConfigurationEndpoint, EndpointBuilder.for("assign-market-data-configuration", "Assign market data configuration").withVerb(VerbType.PUT).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("alert", "alert").withLiteralParameter("market", "market").withLiteralParameter("configuration", "configuration").withVariableParameter("alert_system", "alert_system", "alert_system").withVariableParameter("user_id", "user_id", "user_id");
      }).withBody().withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveUserEndpoint, EndpointBuilder.for("get-user", "Get user").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("user", "user");
      }).withRequestInterceptor(requestInterceptor).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _retrieveVersionEndpoint, EndpointBuilder.for("get-version", "Get version").withVerb(VerbType.GET).withProtocol(protocolType).withHost(host).withPort(port).withPathBuilder((pb) => {
        pb.withLiteralParameter("server", "server").withLiteralParameter("version", "version");
      }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint);
      __privateSet(this, _scheduler2, new Scheduler());
      __privateSet(this, _alertSubscriberMap, {});
      __privateSet(this, _triggerSubscriberMap, {});
      __privateSet(this, _templateSubscriberMap, {});
    }
    async connect(jwtProvider) {
      argumentIsOptional(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      __privateSet(this, _jwtProvider, jwtProvider);
      try {
        await this.getServerVersion();
      } catch (e) {
        throw new Error(`Unable to connect to server using HTTP adapter [ ${this.host} ] [ ${this.port} ] [ ${this.secure} ]`);
      }
      this._onConnectionStatusChanged("connected");
      return this;
    }
    async createAlert(alert) {
      return Gateway.invoke(__privateGet(this, _createAlertEndpoint), alert);
    }
    async retrieveAlert(alert) {
      return Gateway.invoke(__privateGet(this, _retrieveAlertEndpoint), alert);
    }
    async retrieveAlerts(query) {
      const subscriber = getSubscriber(__privateGet(this, _alertSubscriberMap), query);
      const alerts = await Gateway.invoke(__privateGet(this, _retrieveAlertsEndpoint), query);
      if (subscriber && !subscriber.disposed) {
        subscriber.processAlerts(alerts.map((a) => clone(a)));
      }
      return alerts;
    }
    async updateAlert(alert) {
      const subscribers = getSubscribers(__privateGet(this, _alertSubscriberMap));
      subscribers.forEach((subscriber) => {
        subscriber.synchronizeState(alert.alert_id, alert.alert_state);
      });
      return Gateway.invoke(__privateGet(this, _updateAlertEndpoint), alert);
    }
    async updateAlertsForUser(query) {
      return Gateway.invoke(__privateGet(this, _updateAlertsForUserEndpoint), query);
    }
    async deleteAlert(alert) {
      return Gateway.invoke(__privateGet(this, _deleteAlertEndpoint), alert);
    }
    subscribeAlerts(query) {
      if (getSubscriber(__privateGet(this, _alertSubscriberMap), query) !== null) {
        throw new Error("An alert subscriber already exists");
      }
      const subscriber = new AlertSubscriber(this, query, __privateMethod(this, _AdapterForHttp_instances, schedulePoll_fn).bind(this));
      subscriber.start();
      putSubscriber(__privateGet(this, _alertSubscriberMap), subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber(__privateGet(this, _alertSubscriberMap), subscriber);
        subscriber.dispose();
      });
    }
    async retrieveTrigger(query) {
      return Gateway.invoke(__privateGet(this, _retrieveTriggerEndpoint), query);
    }
    async retrieveTriggers(query) {
      return Gateway.invoke(__privateGet(this, _retrieveTriggersEndpoint), query);
    }
    async updateTrigger(query) {
      return Gateway.invoke(__privateGet(this, _updateTriggerEndpoint), query);
    }
    async updateTriggers(query) {
      return Gateway.invoke(__privateGet(this, _updateTriggersEndpoint), query);
    }
    subscribeTriggers(query) {
      if (getSubscriber(__privateGet(this, _triggerSubscriberMap), query) !== null) {
        throw new Error("A trigger subscriber already exists");
      }
      const subscriber = new TriggerSubscriber(this, query, __privateMethod(this, _AdapterForHttp_instances, schedulePoll_fn).bind(this));
      subscriber.start();
      putSubscriber(__privateGet(this, _triggerSubscriberMap), subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber(__privateGet(this, _triggerSubscriberMap), subscriber);
        subscriber.dispose();
      });
    }
    async createTemplate(template) {
      return Gateway.invoke(__privateGet(this, _createTemplateEndpoint), template);
    }
    async retrieveTemplates(query) {
      const subscriber = getSubscriber(__privateGet(this, _templateSubscriberMap), query);
      const templates = await Gateway.invoke(__privateGet(this, _retrieveTemplatesEndpoint), query);
      if (subscriber && !subscriber.disposed) {
        subscriber.processTemplates(templates.map((t) => clone(t)));
      }
      return templates;
    }
    async updateTemplate(template) {
      return Gateway.invoke(__privateGet(this, _updateTemplateEndpoint), template);
    }
    async updateTemplateOrder(templates) {
      return Gateway.invoke(__privateGet(this, _updateTemplateOrderEndpoint), templates);
    }
    async deleteTemplate(template) {
      return Gateway.invoke(__privateGet(this, _deleteTemplateEndpoint), template);
    }
    subscribeTemplates(query) {
      if (getSubscriber(__privateGet(this, _templateSubscriberMap), query) !== null) {
        throw new Error("A template subscriber already exists");
      }
      const subscriber = new TemplateSubscriber(this, query, __privateMethod(this, _AdapterForHttp_instances, schedulePoll_fn).bind(this));
      subscriber.start();
      putSubscriber(__privateGet(this, _templateSubscriberMap), subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber(__privateGet(this, _templateSubscriberMap), subscriber);
        subscriber.dispose();
      });
    }
    async getTargets() {
      return Gateway.invoke(__privateGet(this, _retrieveTargetsEndpoint));
    }
    async getProperties() {
      return Gateway.invoke(__privateGet(this, _retrievePropertiesEndpoint));
    }
    async getOperators() {
      return Gateway.invoke(__privateGet(this, _retrieveOperatorsEndpoint));
    }
    async getModifiers() {
      return Gateway.invoke(__privateGet(this, _retrieveModifiersEndpoint));
    }
    async getPublisherTypes() {
      return Gateway.invoke(__privateGet(this, _retrievePublisherTypesEndpoint));
    }
    async getPublisherTypeDefaults(query) {
      return Gateway.invoke(__privateGet(this, _retrievePublisherTypeDefaultsEndpoint), query);
    }
    async assignPublisherTypeDefault(publisherTypeDefault) {
      return Gateway.invoke(__privateGet(this, _assignPublisherTypeDefaultEndpoint), publisherTypeDefault);
    }
    async deletePublisherTypeDefault(publisherTypeDefault) {
      return Gateway.invoke(__privateGet(this, _deletePublisherTypeDefaultEndpoint), publisherTypeDefault);
    }
    async getMarketDataConfiguration(query) {
      return Gateway.invoke(__privateGet(this, _retrieveMarketDataConfigurationEndpoint), query);
    }
    async assignMarketDataConfiguration(marketDataConfiguration2) {
      return Gateway.invoke(__privateGet(this, _assignMarketDataConfigurationEndpoint), marketDataConfiguration2);
    }
    async getUser() {
      return Gateway.invoke(__privateGet(this, _retrieveUserEndpoint));
    }
    async getServerVersion() {
      return Gateway.invoke(__privateGet(this, _retrieveVersionEndpoint));
    }
    _onDispose() {
      getSubscribers(__privateGet(this, _alertSubscriberMap)).forEach((subscriber) => {
        subscriber.dispose();
      });
      getSubscribers(__privateGet(this, _triggerSubscriberMap)).forEach((subscriber) => {
        subscriber.dispose();
      });
      getSubscribers(__privateGet(this, _templateSubscriberMap)).forEach((subscriber) => {
        subscriber.dispose();
      });
      __privateSet(this, _alertSubscriberMap, null);
      __privateSet(this, _triggerSubscriberMap, null);
      __privateSet(this, _templateSubscriberMap, null);
      __privateGet(this, _scheduler2).dispose();
      __privateSet(this, _scheduler2, null);
    }
    toString() {
      return "[AdapterForHttp]";
    }
  };
  _jwtProvider = new WeakMap();
  _createAlertEndpoint = new WeakMap();
  _retrieveAlertEndpoint = new WeakMap();
  _retrieveAlertsEndpoint = new WeakMap();
  _updateAlertEndpoint = new WeakMap();
  _updateAlertsForUserEndpoint = new WeakMap();
  _deleteAlertEndpoint = new WeakMap();
  _retrieveTriggerEndpoint = new WeakMap();
  _retrieveTriggersEndpoint = new WeakMap();
  _updateTriggerEndpoint = new WeakMap();
  _updateTriggersEndpoint = new WeakMap();
  _createTemplateEndpoint = new WeakMap();
  _retrieveTemplatesEndpoint = new WeakMap();
  _updateTemplateEndpoint = new WeakMap();
  _updateTemplateOrderEndpoint = new WeakMap();
  _deleteTemplateEndpoint = new WeakMap();
  _retrieveTargetsEndpoint = new WeakMap();
  _retrievePropertiesEndpoint = new WeakMap();
  _retrieveOperatorsEndpoint = new WeakMap();
  _retrieveModifiersEndpoint = new WeakMap();
  _retrievePublisherTypesEndpoint = new WeakMap();
  _retrievePublisherTypeDefaultsEndpoint = new WeakMap();
  _assignPublisherTypeDefaultEndpoint = new WeakMap();
  _deletePublisherTypeDefaultEndpoint = new WeakMap();
  _retrieveMarketDataConfigurationEndpoint = new WeakMap();
  _assignMarketDataConfigurationEndpoint = new WeakMap();
  _retrieveUserEndpoint = new WeakMap();
  _retrieveVersionEndpoint = new WeakMap();
  _scheduler2 = new WeakMap();
  _alertSubscriberMap = new WeakMap();
  _triggerSubscriberMap = new WeakMap();
  _templateSubscriberMap = new WeakMap();
  _AdapterForHttp_instances = new WeakSet();
  schedulePoll_fn = async function(action, delay) {
    const scheduler = __privateGet(this, _scheduler2);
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
  };
  getRequestInterceptorForJwt_fn = function() {
    return RequestInterceptor.fromDelegate(async (options, endpoint) => {
      try {
        const token = await __privateGet(this, _jwtProvider).getToken();
        options.headers = options.headers || {};
        options.headers.Authorization = `Bearer ${token}`;
        return options;
      } catch (e) {
        throw FailureReason.forRequest({ endpoint }).addItem(FailureType.REQUEST_IDENTITY_FAILURE).format();
      }
    });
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
    if (subscribers === null) {
      return;
    }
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
  var _parent, _schedule, _query2, _alerts, _initialized, _started, _AlertSubscriber_instances, poll_fn;
  var AlertSubscriber = class extends Disposable {
    constructor(parent, query, schedule) {
      super();
      __privateAdd(this, _AlertSubscriber_instances);
      __privateAdd(this, _parent);
      __privateAdd(this, _schedule);
      __privateAdd(this, _query2);
      __privateAdd(this, _alerts);
      __privateAdd(this, _initialized);
      __privateAdd(this, _started);
      __privateSet(this, _parent, parent);
      __privateSet(this, _schedule, schedule);
      __privateSet(this, _query2, query);
      __privateSet(this, _alerts, {});
      __privateSet(this, _initialized, false);
      __privateSet(this, _started, false);
    }
    getQuery() {
      return __privateGet(this, _query2);
    }
    synchronizeState(alertId, alertState) {
      const alert = __privateGet(this, _alerts)[alertId] || null;
      if (alert !== null) {
        alert.alert_state = alertState;
      }
    }
    processAlerts(alerts) {
      const currentAlerts = indexBy(alerts, (alert) => alert.alert_id);
      const createdAlerts = Object.keys(currentAlerts).filter((alertId) => !__privateGet(this, _alerts).hasOwnProperty(alertId)).map((alertId) => currentAlerts[alertId]);
      const deletedAlerts = Object.keys(__privateGet(this, _alerts)).filter((alertId) => !currentAlerts.hasOwnProperty(alertId)).map((alertId) => __privateGet(this, _alerts)[alertId]);
      const mutatedAlerts = alerts.filter((alert) => {
        const alertId = alert.alert_id;
        const existing = __privateGet(this, _alerts)[alertId];
        return __privateGet(this, _alerts).hasOwnProperty(alertId) && (existing.alert_state !== alert.alert_state || existing.last_trigger_date !== alert.last_trigger_date);
      });
      const triggeredAlerts = mutatedAlerts.filter((alert) => {
        let returnVal = false;
        const alertId = alert.alert_id;
        if (__privateGet(this, _alerts).hasOwnProperty(alertId)) {
          const existing = __privateGet(this, _alerts)[alertId];
          returnVal = existing.last_trigger_date !== alert.last_trigger_date;
        }
        return returnVal;
      });
      createdAlerts.forEach((alert) => {
        __privateGet(this, _alerts)[alert.alert_id] = alert;
      });
      mutatedAlerts.forEach((alert) => {
        __privateGet(this, _alerts)[alert.alert_id] = alert;
      });
      deletedAlerts.forEach((alert) => {
        delete __privateGet(this, _alerts)[alert.alert_id];
      });
      const initialSnapshot = !__privateGet(this, _initialized);
      __privateSet(this, _initialized, true);
      createdAlerts.forEach((alert) => {
        if (initialSnapshot) {
          __privateGet(this, _parent)._onAlertMutated(alert);
        } else {
          __privateGet(this, _parent)._onAlertCreated(alert);
        }
      });
      mutatedAlerts.forEach((alert) => {
        __privateGet(this, _parent)._onAlertMutated(alert);
      });
      deletedAlerts.forEach((alert) => {
        __privateGet(this, _parent)._onAlertDeleted(alert);
      });
      triggeredAlerts.forEach((alert) => {
        __privateGet(this, _parent)._onAlertTriggered(alert);
      });
    }
    start() {
      if (__privateGet(this, _started)) {
        throw new Error("The alert subscriber has already been started.");
      }
      if (this.disposed) {
        throw new Error("The alert subscriber has been disposed.");
      }
      __privateSet(this, _started, true);
      __privateMethod(this, _AlertSubscriber_instances, poll_fn).call(this, 0);
    }
    _onDispose() {
      __privateSet(this, _started, false);
    }
    toString() {
      return "[AdapterForHttp.AlertSubscriber]";
    }
  };
  _parent = new WeakMap();
  _schedule = new WeakMap();
  _query2 = new WeakMap();
  _alerts = new WeakMap();
  _initialized = new WeakMap();
  _started = new WeakMap();
  _AlertSubscriber_instances = new WeakSet();
  poll_fn = function(delay) {
    if (!__privateGet(this, _started)) {
      return;
    }
    __privateGet(this, _schedule).call(this, async () => {
      if (!__privateGet(this, _started)) {
        return;
      }
      try {
        await __privateGet(this, _parent).retrieveAlerts(__privateGet(this, _query2));
      } catch (e) {
        console.error("Unable to retrieve alerts during HTTP polling.");
      } finally {
        __privateMethod(this, _AlertSubscriber_instances, poll_fn).call(this, delay || 5e3);
      }
    }, delay);
  };
  var _parent2, _schedule2, _query3, _triggers, _initialized2, _started2, _TriggerSubscriber_instances, processTriggers_fn, poll_fn2;
  var TriggerSubscriber = class extends Disposable {
    constructor(parent, query, schedule) {
      super();
      __privateAdd(this, _TriggerSubscriber_instances);
      __privateAdd(this, _parent2);
      __privateAdd(this, _schedule2);
      __privateAdd(this, _query3);
      __privateAdd(this, _triggers);
      __privateAdd(this, _initialized2);
      __privateAdd(this, _started2);
      __privateSet(this, _parent2, parent);
      __privateSet(this, _schedule2, schedule);
      __privateSet(this, _query3, query);
      __privateSet(this, _triggers, {});
      __privateSet(this, _initialized2, false);
      __privateSet(this, _started2, false);
    }
    getQuery() {
      return __privateGet(this, _query3);
    }
    start() {
      if (__privateGet(this, _started2)) {
        throw new Error("The trigger subscriber has already been started.");
      }
      if (this.disposed) {
        throw new Error("The trigger subscriber has been disposed.");
      }
      __privateSet(this, _started2, true);
      __privateMethod(this, _TriggerSubscriber_instances, poll_fn2).call(this, 0);
    }
    _onDispose() {
      __privateSet(this, _started2, false);
    }
    toString() {
      return "[AdapterForHttp.TriggerSubscriber]";
    }
  };
  _parent2 = new WeakMap();
  _schedule2 = new WeakMap();
  _query3 = new WeakMap();
  _triggers = new WeakMap();
  _initialized2 = new WeakMap();
  _started2 = new WeakMap();
  _TriggerSubscriber_instances = new WeakSet();
  processTriggers_fn = function(triggers) {
    const extractKey = (trigger) => `${trigger.alert_id}-${trigger.trigger_date}`;
    const currentTriggers = indexBy(triggers, (trigger) => extractKey(trigger));
    const createdTriggers = Object.keys(currentTriggers).filter((key) => !__privateGet(this, _triggers).hasOwnProperty(key)).map((key) => currentTriggers[key]);
    const deletedTriggers = Object.keys(__privateGet(this, _triggers)).filter((key) => !currentTriggers.hasOwnProperty(key)).map((key) => __privateGet(this, _triggers)[key]);
    const mutatedTriggers = triggers.filter((trigger) => {
      const key = extractKey(trigger);
      const existing = __privateGet(this, _triggers)[key];
      return __privateGet(this, _triggers).hasOwnProperty(key) && (existing.trigger_status !== trigger.trigger_status || existing.trigger_status_date !== trigger.trigger_status_date);
    });
    createdTriggers.forEach((trigger) => {
      __privateGet(this, _triggers)[extractKey(trigger)] = trigger;
    });
    mutatedTriggers.forEach((trigger) => {
      __privateGet(this, _triggers)[extractKey(trigger)] = trigger;
    });
    deletedTriggers.forEach((trigger) => {
      delete __privateGet(this, _triggers)[extractKey(trigger)];
    });
    const initialSnapshot = !__privateGet(this, _initialized2);
    __privateSet(this, _initialized2, true);
    if (createdTriggers.length > 0) {
      if (initialSnapshot) {
        __privateGet(this, _parent2)._onTriggersMutated(createdTriggers);
      } else {
        __privateGet(this, _parent2)._onTriggersCreated(createdTriggers);
      }
    }
    if (mutatedTriggers.length > 0) {
      __privateGet(this, _parent2)._onTriggersMutated(mutatedTriggers);
    }
    if (deletedTriggers.length > 0) {
      __privateGet(this, _parent2)._onTriggersDeleted(deletedTriggers);
    }
  };
  poll_fn2 = function(delay) {
    if (!__privateGet(this, _started2)) {
      return;
    }
    __privateGet(this, _schedule2).call(this, async () => {
      if (!__privateGet(this, _started2)) {
        return;
      }
      try {
        const triggers = await __privateGet(this, _parent2).retrieveTriggers(__privateGet(this, _query3));
        if (__privateGet(this, _started2)) {
          __privateMethod(this, _TriggerSubscriber_instances, processTriggers_fn).call(this, triggers.map((t) => clone(t)));
        }
      } catch (e) {
        return;
      } finally {
        __privateMethod(this, _TriggerSubscriber_instances, poll_fn2).call(this, delay || 5e3);
      }
    }, delay);
  };
  var _parent3, _schedule3, _query4, _templates, _initialized3, _started3, _TemplateSubscriber_instances, poll_fn3;
  var TemplateSubscriber = class extends Disposable {
    constructor(parent, query, schedule) {
      super();
      __privateAdd(this, _TemplateSubscriber_instances);
      __privateAdd(this, _parent3);
      __privateAdd(this, _schedule3);
      __privateAdd(this, _query4);
      __privateAdd(this, _templates);
      __privateAdd(this, _initialized3);
      __privateAdd(this, _started3);
      __privateSet(this, _parent3, parent);
      __privateSet(this, _schedule3, schedule);
      __privateSet(this, _query4, query);
      __privateSet(this, _templates, {});
      __privateSet(this, _initialized3, false);
      __privateSet(this, _started3, false);
    }
    getQuery() {
      return __privateGet(this, _query4);
    }
    processTemplates(templates) {
      const currentTemplates = indexBy(templates, (template) => template.template_id);
      const createdTemplates = Object.keys(currentTemplates).filter((templateId) => !__privateGet(this, _templates).hasOwnProperty(templateId)).map((templateId) => currentTemplates[templateId]);
      const deletedTemplates = Object.keys(__privateGet(this, _templates)).filter((templateId) => !currentTemplates.hasOwnProperty(templateId)).map((templateId) => __privateGet(this, _templates)[templateId]);
      const mutatedTemplates = templates.filter((template) => {
        const templateId = template.template_id;
        const existing = __privateGet(this, _templates)[templateId];
        return __privateGet(this, _templates).hasOwnProperty(templateId) && existing.version !== template.version;
      });
      createdTemplates.forEach((template) => {
        __privateGet(this, _templates)[template.template_id] = template;
      });
      mutatedTemplates.forEach((template) => {
        __privateGet(this, _templates)[template.template_id] = template;
      });
      deletedTemplates.forEach((template) => {
        delete __privateGet(this, _templates)[template.template_id];
      });
      const initialSnapshot = !__privateGet(this, _initialized3);
      __privateSet(this, _initialized3, true);
      createdTemplates.forEach((template) => {
        if (initialSnapshot) {
          __privateGet(this, _parent3)._onTemplateMutated(template);
        } else {
          __privateGet(this, _parent3)._onTemplateCreated(template);
        }
      });
      mutatedTemplates.forEach((template) => {
        __privateGet(this, _parent3)._onTemplateMutated(template);
      });
      deletedTemplates.forEach((template) => {
        __privateGet(this, _parent3)._onTemplateDeleted(template);
      });
    }
    start() {
      if (__privateGet(this, _started3)) {
        throw new Error("The template subscriber has already been started.");
      }
      if (this.disposed) {
        throw new Error("The template subscriber has been disposed.");
      }
      __privateSet(this, _started3, true);
      __privateMethod(this, _TemplateSubscriber_instances, poll_fn3).call(this, 0);
    }
    _onDispose() {
      __privateSet(this, _started3, false);
    }
    toString() {
      return "[AdapterForHttp.TemplateSubscriber]";
    }
  };
  _parent3 = new WeakMap();
  _schedule3 = new WeakMap();
  _query4 = new WeakMap();
  _templates = new WeakMap();
  _initialized3 = new WeakMap();
  _started3 = new WeakMap();
  _TemplateSubscriber_instances = new WeakSet();
  poll_fn3 = function(delay) {
    if (!__privateGet(this, _started3)) {
      return;
    }
    __privateGet(this, _schedule3).call(this, async () => {
      if (!__privateGet(this, _started3)) {
        return;
      }
      try {
        await __privateGet(this, _parent3).retrieveTemplates(__privateGet(this, _query4));
      } catch (e) {
        return;
      } finally {
        __privateMethod(this, _TemplateSubscriber_instances, poll_fn3).call(this, delay || 5e3);
      }
    }, delay);
  };

  // lib/adapters/AdapterForSocketIo.js
  var import_socket = __toESM(require_lib2(), 1);

  // node_modules/uuid/dist/stringify.js
  var byteToHex = [];
  for (let i = 0; i < 256; ++i) {
    byteToHex.push((i + 256).toString(16).slice(1));
  }
  function unsafeStringify(arr, offset = 0) {
    return (byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]]).toLowerCase();
  }

  // node_modules/uuid/dist/rng.js
  var rnds8 = new Uint8Array(16);
  function rng() {
    return crypto.getRandomValues(rnds8);
  }

  // node_modules/uuid/dist/v4.js
  function v4(options, buf, offset) {
    if (!buf && !options && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return _v4(options, buf, offset);
  }
  function _v4(options, buf, offset) {
    var _a4, _b4, _c;
    options = options || {};
    const rnds = (_c = (_b4 = options.random) != null ? _b4 : (_a4 = options.rng) == null ? void 0 : _a4.call(options)) != null ? _c : rng();
    if (rnds.length < 16) {
      throw new Error("Random bytes length must be >= 16");
    }
    rnds[6] = rnds[6] & 15 | 64;
    rnds[8] = rnds[8] & 63 | 128;
    if (buf) {
      offset = offset || 0;
      if (offset < 0 || offset + 16 > buf.length) {
        throw new RangeError(`UUID byte range ${offset}:${offset + 15} is out of buffer bounds`);
      }
      for (let i = 0; i < 16; ++i) {
        buf[offset + i] = rnds[i];
      }
      return buf;
    }
    return unsafeStringify(rnds);
  }
  var v4_default = v4;

  // lib/adapters/AdapterForSocketIo.js
  var REQUEST_TIMEOUT_MILLISECONDS = 15e4;
  var _description4, _canTransmit, _canReceive, _canConnect, _canDisconnect;
  var ConnectionState = class {
    constructor(description, canTransmit, canReceive, canConnect, canDisconnect) {
      __privateAdd(this, _description4);
      __privateAdd(this, _canTransmit);
      __privateAdd(this, _canReceive);
      __privateAdd(this, _canConnect);
      __privateAdd(this, _canDisconnect);
      argumentIsRequired(description, "description", String);
      argumentIsRequired(canTransmit, "canTransmit", Boolean);
      argumentIsRequired(canReceive, "canReceive", Boolean);
      argumentIsRequired(canConnect, "canConnect", Boolean);
      argumentIsRequired(canDisconnect, "canDisconnect", Boolean);
      __privateSet(this, _description4, description);
      __privateSet(this, _canTransmit, canTransmit);
      __privateSet(this, _canReceive, canReceive);
      __privateSet(this, _canConnect, canConnect);
      __privateSet(this, _canDisconnect, canDisconnect);
    }
    getDescription() {
      return __privateGet(this, _description4);
    }
    getCanTransmit() {
      return __privateGet(this, _canTransmit);
    }
    getCanReceive() {
      return __privateGet(this, _canReceive);
    }
    getCanConnect() {
      return __privateGet(this, _canConnect);
    }
    getCanDisconnect() {
      return __privateGet(this, _canDisconnect);
    }
    toString() {
      return `[ConnectionState (description: ${__privateGet(this, _description4)})]`;
    }
  };
  _description4 = new WeakMap();
  _canTransmit = new WeakMap();
  _canReceive = new WeakMap();
  _canConnect = new WeakMap();
  _canDisconnect = new WeakMap();
  ConnectionState.Connecting = new ConnectionState("connecting", false, false, false, true);
  ConnectionState.Connected = new ConnectionState("connected", true, true, false, true);
  ConnectionState.Disconnecting = new ConnectionState("disconnecting", false, false, false, false);
  ConnectionState.Disconnected = new ConnectionState("disconnected", false, false, true, false);
  var _socket, _connectionState, _rejectConnection, _requestMap, _alertSubscriberMap2, _triggerSubscriberMap2, _templateSubscriberMap2, _jwtProvider2, _AdapterForSocketIo_instances, sendToServer_fn, sendRequestToServer_fn, rejectRequests_fn, subscribe_fn, sendSubscriptionToServer_fn, changeConnectionState_fn;
  var AdapterForSocketIo = class extends AdapterBase {
    constructor(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged) {
      super(host, port, secure, onAlertCreated, onAlertMutated, onAlertDeleted, onAlertTriggered, onTriggersCreated, onTriggersMutated, onTriggersDeleted, onTemplateCreated, onTemplateMutated, onTemplateDeleted, onConnectionStatusChanged);
      __privateAdd(this, _AdapterForSocketIo_instances);
      __privateAdd(this, _socket);
      __privateAdd(this, _connectionState);
      __privateAdd(this, _rejectConnection);
      __privateAdd(this, _requestMap);
      __privateAdd(this, _alertSubscriberMap2);
      __privateAdd(this, _triggerSubscriberMap2);
      __privateAdd(this, _templateSubscriberMap2);
      __privateAdd(this, _jwtProvider2);
      __privateSet(this, _socket, null);
      __privateSet(this, _connectionState, ConnectionState.Disconnected);
      __privateSet(this, _rejectConnection, null);
      __privateSet(this, _requestMap, /* @__PURE__ */ new Map());
      __privateSet(this, _alertSubscriberMap2, {});
      __privateSet(this, _triggerSubscriberMap2, {});
      __privateSet(this, _templateSubscriberMap2, {});
      __privateSet(this, _jwtProvider2, null);
    }
    async connect(jwtProvider) {
      return build((resolve, reject) => {
        argumentIsOptional(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
        if (this.disposed || !__privateGet(this, _connectionState).getCanConnect()) {
          throw new Error("Unable to connect.");
        }
        __privateSet(this, _jwtProvider2, jwtProvider || null);
        __privateSet(this, _rejectConnection, reject);
        __privateMethod(this, _AdapterForSocketIo_instances, changeConnectionState_fn).call(this, ConnectionState.Connecting);
        if (this.disposed) {
          return;
        }
        let protocol;
        if (this.secure) {
          protocol = "https";
        } else {
          protocol = "http";
        }
        const socket = import_socket.default.connect(`${protocol}://${this.host}:${this.port}`, { transports: ["websocket"], secure: this.secure, forceNew: true });
        __privateSet(this, _socket, socket);
        let previouslyConnected = false;
        socket.on("connect", () => {
          if (socket !== __privateGet(this, _socket)) {
            return;
          }
          __privateMethod(this, _AdapterForSocketIo_instances, changeConnectionState_fn).call(this, ConnectionState.Connected);
          __privateSet(this, _rejectConnection, null);
          resolve(this);
          if (previouslyConnected && !this.disposed) {
            const subscribers = [...getSubscribers2(__privateGet(this, _alertSubscriberMap2)), ...getSubscribers2(__privateGet(this, _triggerSubscriberMap2)), ...getSubscribers2(__privateGet(this, _templateSubscriberMap2))];
            subscribers.forEach((subscriber) => __privateMethod(this, _AdapterForSocketIo_instances, subscribe_fn).call(this, subscriber));
          }
          previouslyConnected = true;
        });
        socket.on("disconnect", () => {
          if (socket === __privateGet(this, _socket)) {
            __privateMethod(this, _AdapterForSocketIo_instances, rejectRequests_fn).call(this, new Error("The Socket.IO connection was disconnected."));
          }
        });
        socket.on("reconnecting", () => {
          __privateMethod(this, _AdapterForSocketIo_instances, changeConnectionState_fn).call(this, ConnectionState.Connecting);
        });
        socket.on("response", (data) => {
          const request = __privateGet(this, _requestMap).get(data.requestId);
          if (request) {
            __privateGet(this, _requestMap).delete(data.requestId);
            request.resolve(data.response);
          }
        });
        __privateGet(this, _socket).on("alert/created", (alert) => {
          this._onAlertCreated(alert);
        });
        __privateGet(this, _socket).on("alert/mutated", (alert) => {
          this._onAlertMutated(alert);
        });
        __privateGet(this, _socket).on("alert/deleted", (alert) => {
          this._onAlertDeleted(alert);
        });
        __privateGet(this, _socket).on("alert/triggered", (alert) => {
          this._onAlertTriggered(alert);
        });
        __privateGet(this, _socket).on("template/created", (template) => {
          this._onTemplateCreated(template);
        });
        __privateGet(this, _socket).on("template/mutated", (template) => {
          this._onTemplateMutated(template);
        });
        __privateGet(this, _socket).on("template/deleted", (template) => {
          this._onTemplateDeleted(template);
        });
        __privateGet(this, _socket).on("triggers/created", (triggers) => {
          this._onTriggersCreated(triggers);
        });
        __privateGet(this, _socket).on("triggers/mutated", (triggers) => {
          this._onTriggersMutated(triggers);
        });
        __privateGet(this, _socket).on("triggers/deleted", (triggers) => {
          this._onTriggersDeleted(triggers);
        });
      });
    }
    async createAlert(alert) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alerts/create", alert, true);
    }
    async retrieveAlert(alert) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alerts/retrieve", alert, true);
    }
    async retrieveAlerts(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alerts/retrieve/user", query, true);
    }
    async updateAlert(alert) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alerts/update", alert, true);
    }
    async updateAlertsForUser(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alerts/update/user", query, true);
    }
    async deleteAlert(alert) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alerts/delete", alert, true);
    }
    subscribeAlerts(query) {
      if (getSubscriber2(__privateGet(this, _alertSubscriberMap2), query) !== null) {
        throw new Error("An alert subscriber already exists");
      }
      const subscriber = new AlertSubscriber2(this, query, __privateMethod(this, _AdapterForSocketIo_instances, sendSubscriptionToServer_fn).bind(this));
      __privateMethod(this, _AdapterForSocketIo_instances, subscribe_fn).call(this, subscriber);
      putSubscriber2(__privateGet(this, _alertSubscriberMap2), subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber2(__privateGet(this, _alertSubscriberMap2), subscriber);
        subscriber.dispose();
      });
    }
    async retrieveTrigger(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/triggers/retrieve", query, true);
    }
    async retrieveTriggers(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/triggers/retrieve/user", query, true);
    }
    async updateTrigger(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/triggers/update", query, true);
    }
    async updateTriggers(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/triggers/update/user", query, true);
    }
    subscribeTriggers(query) {
      if (getSubscriber2(__privateGet(this, _triggerSubscriberMap2), query) !== null) {
        throw new Error("A trigger subscriber already exists");
      }
      const subscriber = new TriggerSubscriber2(this, query, __privateMethod(this, _AdapterForSocketIo_instances, sendSubscriptionToServer_fn).bind(this));
      __privateMethod(this, _AdapterForSocketIo_instances, subscribe_fn).call(this, subscriber);
      putSubscriber2(__privateGet(this, _triggerSubscriberMap2), subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber2(__privateGet(this, _triggerSubscriberMap2), subscriber);
        subscriber.dispose();
      });
    }
    async createTemplate(template) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "templates/create", template, true);
    }
    async retrieveTemplates(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "templates/retrieve/user", query, true);
    }
    async updateTemplate(template) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "templates/update", template, true);
    }
    async updateTemplateOrder(template) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "templates/batch/sorting", template, true);
    }
    async deleteTemplate(template) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "templates/delete", template, true);
    }
    subscribeTemplates(query) {
      if (getSubscriber2(__privateGet(this, _templateSubscriberMap2), query) !== null) {
        throw new Error("A template subscriber already exists");
      }
      const subscriber = new TemplateSubscriber2(this, query, __privateMethod(this, _AdapterForSocketIo_instances, sendSubscriptionToServer_fn).bind(this));
      __privateMethod(this, _AdapterForSocketIo_instances, subscribe_fn).call(this, subscriber);
      putSubscriber2(__privateGet(this, _templateSubscriberMap2), subscriber);
      return Disposable.fromAction(() => {
        deleteSubscriber2(__privateGet(this, _templateSubscriberMap2), subscriber);
        subscriber.dispose();
      });
    }
    async getTargets() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/targets/retrieve", {});
    }
    async getProperties() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/targets/properties/retrieve", {});
    }
    async getOperators() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/operators/retrieve", {});
    }
    async getModifiers() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/modifiers/retrieve", {});
    }
    async getPublisherTypes() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/publishers/retrieve", {});
    }
    async getPublisherTypeDefaults(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/publishers/default/retrieve", query, true);
    }
    async assignPublisherTypeDefault(publisherTypeDefault) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/publishers/default/update", publisherTypeDefault, true);
    }
    async deletePublisherTypeDefault(publisherTypeDefault) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/publishers/default/delete", publisherTypeDefault, true);
    }
    async getMarketDataConfiguration(query) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/market/configuration/retrieve", query, true);
    }
    async assignMarketDataConfiguration(marketDataConfiguration2) {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "alert/market/configuration/update", marketDataConfiguration2, true);
    }
    async getUser() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "user/retrieve", {}, true);
    }
    async getServerVersion() {
      return __privateMethod(this, _AdapterForSocketIo_instances, sendRequestToServer_fn).call(this, "server/version", {});
    }
    _onDispose() {
      var _a4;
      const error = new Error("The Socket.IO adapter was disposed.");
      (_a4 = __privateGet(this, _rejectConnection)) == null ? void 0 : _a4.call(this, error);
      __privateSet(this, _rejectConnection, null);
      __privateMethod(this, _AdapterForSocketIo_instances, rejectRequests_fn).call(this, error);
      const socket = __privateGet(this, _socket);
      __privateSet(this, _socket, null);
      socket == null ? void 0 : socket.disconnect();
      __privateSet(this, _alertSubscriberMap2, null);
      __privateSet(this, _triggerSubscriberMap2, null);
      __privateSet(this, _templateSubscriberMap2, null);
    }
    toString() {
      return "[AdapterForSocketIo]";
    }
  };
  _socket = new WeakMap();
  _connectionState = new WeakMap();
  _rejectConnection = new WeakMap();
  _requestMap = new WeakMap();
  _alertSubscriberMap2 = new WeakMap();
  _triggerSubscriberMap2 = new WeakMap();
  _templateSubscriberMap2 = new WeakMap();
  _jwtProvider2 = new WeakMap();
  _AdapterForSocketIo_instances = new WeakSet();
  sendToServer_fn = async function(channel, payload, secure) {
    const socket = __privateGet(this, _socket);
    if (!(socket == null ? void 0 : socket.connected) || !__privateGet(this, _connectionState).getCanTransmit()) {
      throw new Error("Unable to send data. The socket is not connected.");
    }
    const requests = __privateGet(this, _requestMap);
    let jwtData = null;
    if (!(__privateGet(this, _jwtProvider2) === null || !secure)) {
      const token = await __privateGet(this, _jwtProvider2).getToken();
      jwtData = {};
      jwtData.token = token;
      jwtData.source = __privateGet(this, _jwtProvider2).source;
    }
    if (requests !== __privateGet(this, _requestMap)) {
      throw new Error("The Socket.IO connection was disconnected before sending data.");
    }
    if (jwtData !== null) {
      payload.context = jwtData;
    }
    return socket.emit(channel, payload);
  };
  sendRequestToServer_fn = async function(channel, payload, secure) {
    const requestId = v4_default();
    const requests = __privateGet(this, _requestMap);
    let timeoutToken;
    const response = build((resolve, reject) => {
      requests.set(requestId, { resolve, reject });
      timeoutToken = setTimeout(() => reject(new Error("The Socket.IO request timed out.")), REQUEST_TIMEOUT_MILLISECONDS);
    });
    try {
      const [result] = await Promise.all([response, __privateMethod(this, _AdapterForSocketIo_instances, sendToServer_fn).call(this, "request/" + channel, { requestId, request: payload }, secure)]);
      return result;
    } finally {
      clearTimeout(timeoutToken);
      requests.delete(requestId);
    }
  };
  rejectRequests_fn = function(error) {
    const requests = __privateGet(this, _requestMap);
    __privateSet(this, _requestMap, /* @__PURE__ */ new Map());
    requests.forEach((request) => request.reject(error));
    requests.clear();
  };
  subscribe_fn = async function(subscriber) {
    try {
      await subscriber.subscribe();
    } catch (e) {
      if (!this.disposed) {
        console.error("Unable to initialize a Socket.IO subscription.");
      }
    }
  };
  sendSubscriptionToServer_fn = async function(channel, payload, secure) {
    return __privateMethod(this, _AdapterForSocketIo_instances, sendToServer_fn).call(this, "subscribe/" + channel, payload, secure);
  };
  changeConnectionState_fn = function(connectionState) {
    if (__privateGet(this, _connectionState) !== connectionState) {
      __privateSet(this, _connectionState, connectionState);
      this._onConnectionStatusChanged(__privateGet(this, _connectionState).getDescription());
    }
  };
  function getSubscriber2(subscribers, query) {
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
  function putSubscriber2(subscribers, subscriber) {
    const query = subscriber.getQuery();
    const userId = query.user_id;
    const systemId = query.alert_system;
    if (!subscribers.hasOwnProperty(userId)) {
      subscribers[userId] = {};
    }
    subscribers[userId][systemId] = subscriber;
  }
  function deleteSubscriber2(subscribers, subscriber) {
    if (subscribers === null) {
      return;
    }
    const query = subscriber.getQuery();
    const userId = query.user_id;
    const systemId = query.alert_system;
    delete subscribers[userId][systemId];
  }
  function getSubscribers2(subscribers) {
    return Object.keys(subscribers).reduce((array2, userId) => {
      const systems = subscribers[userId];
      return array2.concat(Object.keys(systems).map((systemId) => {
        return systems[systemId];
      }));
    }, []);
  }
  var _parent4, _query5, _sendSubscription;
  var AlertSubscriber2 = class extends Disposable {
    constructor(parent, query, sendSubscription) {
      super();
      __privateAdd(this, _parent4);
      __privateAdd(this, _query5);
      __privateAdd(this, _sendSubscription);
      __privateSet(this, _parent4, parent);
      __privateSet(this, _query5, query);
      __privateSet(this, _sendSubscription, sendSubscription);
    }
    getQuery() {
      return __privateGet(this, _query5);
    }
    async subscribe() {
      if (this.disposed) {
        throw new Error("The alert subscriber has been disposed.");
      }
      await __privateGet(this, _sendSubscription).call(this, "alerts/events", __privateGet(this, _query5), true);
      if (this.disposed) {
        return;
      }
      const alerts = await __privateGet(this, _parent4).retrieveAlerts(__privateGet(this, _query5));
      if (this.disposed) {
        return;
      }
      alerts.forEach((alert) => {
        __privateGet(this, _parent4)._onAlertMutated(alert);
      });
    }
    toString() {
      return "[AdapterForSocketIo.AlertSubscriber]";
    }
  };
  _parent4 = new WeakMap();
  _query5 = new WeakMap();
  _sendSubscription = new WeakMap();
  var _parent5, _query6, _sendSubscription2;
  var TriggerSubscriber2 = class extends Disposable {
    constructor(parent, query, sendSubscription) {
      super();
      __privateAdd(this, _parent5);
      __privateAdd(this, _query6);
      __privateAdd(this, _sendSubscription2);
      __privateSet(this, _parent5, parent);
      __privateSet(this, _query6, query);
      __privateSet(this, _sendSubscription2, sendSubscription);
    }
    getQuery() {
      return __privateGet(this, _query6);
    }
    async subscribe() {
      if (this.disposed) {
        throw new Error("The trigger subscriber has been disposed.");
      }
      await __privateGet(this, _sendSubscription2).call(this, "triggers/events", __privateGet(this, _query6), true);
      if (this.disposed) {
        return;
      }
      const triggers = await __privateGet(this, _parent5).retrieveTriggers(__privateGet(this, _query6));
      if (this.disposed) {
        return;
      }
      __privateGet(this, _parent5)._onTriggersMutated(triggers);
    }
    toString() {
      return "[AdapterForSocketIo.TriggerSubscriber]";
    }
  };
  _parent5 = new WeakMap();
  _query6 = new WeakMap();
  _sendSubscription2 = new WeakMap();
  var _parent6, _query7, _sendSubscription3;
  var TemplateSubscriber2 = class extends Disposable {
    constructor(parent, query, sendSubscription) {
      super();
      __privateAdd(this, _parent6);
      __privateAdd(this, _query7);
      __privateAdd(this, _sendSubscription3);
      __privateSet(this, _parent6, parent);
      __privateSet(this, _query7, query);
      __privateSet(this, _sendSubscription3, sendSubscription);
    }
    getQuery() {
      return __privateGet(this, _query7);
    }
    async subscribe() {
      if (this.disposed) {
        throw new Error("The template subscriber has been disposed.");
      }
      await __privateGet(this, _sendSubscription3).call(this, "templates/events", __privateGet(this, _query7), true);
      if (this.disposed) {
        return;
      }
      const templates = await __privateGet(this, _parent6).retrieveTemplates(__privateGet(this, _query7));
      if (this.disposed) {
        return;
      }
      templates.forEach((alert) => {
        __privateGet(this, _parent6)._onTemplateMutated(alert);
      });
    }
    toString() {
      return "[AdapterForSocketIo.TemplateSubscriber]";
    }
  };
  _parent6 = new WeakMap();
  _query7 = new WeakMap();
  _sendSubscription3 = new WeakMap();

  // lib/security/JwtPayload.js
  var _userId, _alertSystem;
  var JwtPayload = class {
    constructor(userId, alertSystem) {
      __privateAdd(this, _userId);
      __privateAdd(this, _alertSystem);
      argumentIsRequired(userId, "userId", String);
      argumentIsRequired(alertSystem, "alertSystem", String);
      __privateSet(this, _userId, userId);
      __privateSet(this, _alertSystem, alertSystem);
    }
    /**
     * The unique identifier of the authenticated user. This value must match
     * the {@link Schema.Alert#user_id} of any alert you attempt to create, edit, or delete.
     *
     * @public
     * @returns {String}
     */
    get userId() {
      return __privateGet(this, _userId);
    }
    /**
     * The authenticated user's domain. In the demo environment, use your company name. This value must
     * match the {@link Schema.Alert#alert_system} of any alert you attempt to create, edit, or delete.
     *
     * @public
     * @returns {String}
     */
    get alertSystem() {
      return __privateGet(this, _alertSystem);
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
  _userId = new WeakMap();
  _alertSystem = new WeakMap();

  // lib/security/demo/getJwtGenerator.js
  function getJwtGenerator(userId, alertSystem, environment) {
    const endpoint = getTokenEndpoint(environment);
    const payload = new JwtPayload(userId, alertSystem);
    return async () => {
      const response = await Gateway.invoke(endpoint, payload.forSigning());
      return response.toString();
    };
  }
  function getTokenEndpoint(e) {
    let environment = e || "demo";
    return EndpointBuilder.for(`generate-impersonation-jwt-for-${environment}-environment`, `generate impersonation JWT for ${environment} environment`).withVerb(VerbType.POST).withProtocol(ProtocolType.HTTPS).withHost("jwt-public-prod.aws.barchart.com").withPathBuilder((pb) => {
      pb.withLiteralParameter("version", "v1").withLiteralParameter("tokens", "tokens").withLiteralParameter("impersonate", "impersonate").withLiteralParameter("service", "alerts").withLiteralParameter("environment", environment);
    }).withQueryBuilder((qb) => {
      qb.withLiteralParameter("expirationInMinutes", "expirationInMinutes", "60");
    }).withBody().withResponseInterceptor(ResponseInterceptor.DATA).endpoint;
  }

  // lib/index.js
  var version = "4.22.0";

  // lib/AlertManager.js
  var DEFAULT_SECURE_PORT = 443;
  var CONNECTION_TIMEOUT_MILLISECONDS = 1e4;
  var _instrumentLookupCache, _instrumentLookupEndpoints, _host3, _port3, _secure2, _adapter, _adapterClazz, _connectingAdapter, _pendingConnection, _alertSubscriptionMap, _triggerSubscriptionMap, _templateSubscriptionMap, _connectionChangedEvent, _AlertManager_instances, connectAdapter_fn, prepareAlert_fn, checkDispose_fn, checkStatus_fn, onAlertCreated_fn, onAlertMutated_fn, onAlertDeleted_fn, onAlertTriggered_fn, onTemplateCreated_fn, onTemplateMutated_fn, onTemplateDeleted_fn, onTriggersCreated_fn, onTriggersMutated_fn, onTriggersDeleted_fn, onConnectionStatusChanged_fn, _AlertManager_static, start_fn, getMutationEvents_fn, cloneAlert_fn, buildInstrumentLookupEndpoint_fn, lookupInstrument_fn;
  var _AlertManager = class _AlertManager extends Disposable {
    constructor(host, port, secure, adapterClazz) {
      super();
      __privateAdd(this, _AlertManager_instances);
      __privateAdd(this, _host3);
      __privateAdd(this, _port3);
      __privateAdd(this, _secure2);
      __privateAdd(this, _adapter);
      __privateAdd(this, _adapterClazz);
      __privateAdd(this, _connectingAdapter);
      __privateAdd(this, _pendingConnection);
      __privateAdd(this, _alertSubscriptionMap);
      __privateAdd(this, _triggerSubscriptionMap);
      __privateAdd(this, _templateSubscriptionMap);
      __privateAdd(this, _connectionChangedEvent);
      argumentIsRequired(host, "host", String);
      argumentIsRequired(port, "port", Number);
      argumentIsRequired(secure, "secure", Boolean);
      argumentIsRequired(adapterClazz, "adapterClazz", Function);
      if (!extension(AdapterBase, adapterClazz)) {
        throw new Error('The "adapterClazz" argument must be the constructor for a class which extends AdapterBase.');
      }
      __privateSet(this, _host3, host);
      __privateSet(this, _port3, port);
      __privateSet(this, _secure2, secure);
      __privateSet(this, _adapter, null);
      __privateSet(this, _adapterClazz, adapterClazz);
      __privateSet(this, _connectingAdapter, null);
      __privateSet(this, _pendingConnection, null);
      __privateSet(this, _alertSubscriptionMap, {});
      __privateSet(this, _triggerSubscriptionMap, {});
      __privateSet(this, _templateSubscriptionMap, {});
      __privateSet(this, _connectionChangedEvent, new Event(this));
    }
    /**
     * Attempts to establish a connection to the backend. This function should be invoked
     * immediately following instantiation. Once the resulting promise resolves, a
     * connection has been established and other instance methods can be used.
     *
     * @public
     * @async
     * @param {JwtProvider} jwtProvider - Your implementation of {@link JwtProvider}.
     * @returns {Promise<AlertManager>}
     */
    async connect(jwtProvider) {
      argumentIsRequired(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      __privateMethod(this, _AlertManager_instances, checkDispose_fn).call(this, "connect");
      if (__privateGet(this, _adapter) !== null) {
        return this;
      }
      if (__privateGet(this, _pendingConnection) !== null) {
        return __privateGet(this, _pendingConnection);
      }
      let resolveAttempt;
      const attempt = new Promise((resolve) => {
        resolveAttempt = resolve;
      });
      __privateSet(this, _pendingConnection, attempt);
      resolveAttempt(__privateMethod(this, _AlertManager_instances, connectAdapter_fn).call(this, jwtProvider));
      return attempt;
    }
    /**
     * Registers a callback which will be invoked when the status of the
     * connection to the remote service changes. The callback will be invoked
     * with one of four possible values: connecting, connected, disconnecting,
     * disconnected.
     *
     * @public
     * @param {Callbacks.ConnectionStatusChangedCallback} connectionStatusChangedCallback
     * @returns {Disposable}
     */
    subscribeConnectionStatus(connectionStatusChangedCallback) {
      return __privateGet(this, _connectionChangedEvent).register(connectionStatusChangedCallback);
    }
    /**
     * Gets a single alert by its identifier.
     *
     * @public
     * @async
     * @param {Schema.Alert|Schema.AlertIdentifier} alert
     * @returns {Promise<Schema.Alert>}
     */
    async retrieveAlert(alert) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "retrieve alert");
      validate_default.alert.forQuery(alert);
      return __privateGet(this, _adapter).retrieveAlert(alert);
    }
    /**
     * Gets a set of alerts, matching query criteria.
     *
     * @public
     * @async
     * @param {Schema.AlertQuery} query
     * @returns {Promise<Schema.Alert[]>}
     */
    async retrieveAlerts(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "retrieve alerts");
      validate_default.alert.forUser(query);
      let results = await __privateGet(this, _adapter).retrieveAlerts(query);
      if (query.filter && query.filter.alert_type) {
        results = results.filter((result) => result.alert_type === query.filter.alert_type);
      }
      if (query.filter && query.filter.symbol) {
        results = results.filter((result) => result.conditions.some((c) => c.property.target.type === "symbol" && c.property.target.identifier === query.filter.symbol || c.property.type === "symbol" && c.operator.operand === query.filter.symbol));
      }
      if (query.filter && query.filter.target && query.filter.target.identifier) {
        results = results.filter((result) => result.conditions.some((c) => c.property.target.identifier === query.filter.target.identifier));
      }
      if (query.filter && query.filter.condition && (typeof query.filter.condition.operand === "string" || typeof query.filter.condition.operand === "number")) {
        results = results.filter((result) => result.conditions.some((c) => c.operator.operand === query.filter.condition.operand.toString()));
      }
      return results;
    }
    /**
     * Registers four separate callbacks which will be invoked when alerts are created,
     * deleted, changed, or triggered. Soon after a subscription is first established, all
     * existing alerts will be sent to the "change" callback.
     *
     * @public
     * @param {Object} query
     * @param {String} query.user_id
     * @param {String} query.alert_system
     * @param {Callbacks.AlertMutatedCallback} changeCallback
     * @param {Callbacks.AlertDeletedCallback} deleteCallback
     * @param {Callbacks.AlertCreatedCallback} createCallback
     * @param {Callbacks.AlertTriggeredCallback} triggerCallback
     * @returns {Disposable}
     */
    subscribeAlerts(query, changeCallback, deleteCallback, createCallback, triggerCallback) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "subscribe alerts");
      validate_default.alert.forUser(query);
      argumentIsRequired(changeCallback, "changeCallback", Function);
      argumentIsRequired(deleteCallback, "deleteCallback", Function);
      argumentIsRequired(createCallback, "createCallback", Function);
      argumentIsRequired(triggerCallback, "triggerCallback", Function);
      const userId = query.user_id;
      const alertSystem = query.alert_system;
      if (!__privateGet(this, _alertSubscriptionMap).hasOwnProperty(userId)) {
        __privateGet(this, _alertSubscriptionMap)[userId] = {};
      }
      if (!__privateGet(this, _alertSubscriptionMap)[userId].hasOwnProperty(alertSystem)) {
        __privateGet(this, _alertSubscriptionMap)[userId][alertSystem] = {
          createEvent: new Event(this),
          changeEvent: new Event(this),
          deleteEvent: new Event(this),
          triggerEvent: new Event(this),
          subscribers: 0
        };
      }
      const subscriptionData = __privateGet(this, _alertSubscriptionMap)[userId][alertSystem];
      if (subscriptionData.subscribers === 0) {
        subscriptionData.implementationBinding = __privateGet(this, _adapter).subscribeAlerts(query);
      }
      subscriptionData.subscribers = subscriptionData.subscribers + 1;
      const createRegistration = subscriptionData.createEvent.register(createCallback);
      const changeRegistration = subscriptionData.changeEvent.register(changeCallback);
      const deleteRegistration = subscriptionData.deleteEvent.register(deleteCallback);
      const triggerRegistration = subscriptionData.triggerEvent.register(triggerCallback);
      return Disposable.fromAction(() => {
        subscriptionData.subscribers = subscriptionData.subscribers - 1;
        if (subscriptionData.subscribers === 0) {
          subscriptionData.implementationBinding.dispose();
        }
        createRegistration.dispose();
        changeRegistration.dispose();
        deleteRegistration.dispose();
        triggerRegistration.dispose();
      });
    }
    /**
     * Creates a new alert.
     *
     * @public
     * @async
     * @param {Schema.Alert} alert
     * @returns {Promise<Schema.Alert>}
     */
    async createAlert(alert) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "create alert");
      validate_default.alert.forCreate(alert);
      await __privateMethod(this, _AlertManager_instances, prepareAlert_fn).call(this, alert);
      return __privateGet(this, _adapter).createAlert(alert);
    }
    /**
     * Validates and prepares a replacement for an existing alert before
     * deleting it. Then, the replacement is created. The backend assigns a new
     * identifier to the replacement, use the ```alert_id``` of the returned alert.
     *
     * @public
     * @async
     * @param {Schema.Alert} alert
     * @returns {Promise<Schema.Alert>}
     */
    async editAlert(alert) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "edit alert");
      validate_default.alert.forEdit(alert);
      await __privateMethod(this, _AlertManager_instances, prepareAlert_fn).call(this, alert);
      await this.deleteAlert(alert);
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "create alert");
      return __privateGet(this, _adapter).createAlert(alert);
    }
    /**
     * Deletes an existing alert.
     *
     * @public
     * @async
     * @param {Schema.Alert} alert
     * @returns {Promise<Schema.Alert>}
     */
    async deleteAlert(alert) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "delete alert");
      validate_default.alert.forQuery(alert);
      return __privateGet(this, _adapter).deleteAlert({ alert_id: alert.alert_id });
    }
    /**
     * Sends a request to transition an alert to the ```Active``` state.
     *
     * @public
     * @async
     * @param {Schema.Alert|Schema.AlertIdentifier} alert
     * @returns {Promise<Schema.Alert>}
     */
    async enableAlert(alert) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "enable alert");
      validate_default.alert.forQuery(alert);
      const clone2 = Object.assign({}, alert);
      clone2.alert_state = "Starting";
      __privateMethod(this, _AlertManager_instances, onAlertMutated_fn).call(this, clone2);
      return __privateGet(this, _adapter).updateAlert({ alert_id: alert.alert_id, alert_state: "Starting" });
    }
    /**
     * Sends a request to transition all alerts owned by a user to the ```Active``` state.
     *
     * @public
     * @async
     * @param {Schema.AlertQuery} query
     * @returns {Promise<Boolean>}
     */
    async enableAlerts(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "enable alerts");
      validate_default.alert.forUser(query);
      await __privateGet(this, _adapter).updateAlertsForUser({ user_id: query.user_id, alert_system: query.alert_system, alert_state: "Starting" });
      return true;
    }
    /**
     * Sends a request to transition an alert to the ```Inactive``` state.
     *
     * @public
     * @async
     * @param {Schema.Alert|Schema.AlertIdentifier} alert
     * @returns {Promise<Schema.Alert>}
     */
    async disableAlert(alert) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "disable alert");
      validate_default.alert.forQuery(alert);
      const clone2 = Object.assign({}, alert);
      clone2.alert_state = "Stopping";
      __privateMethod(this, _AlertManager_instances, onAlertMutated_fn).call(this, clone2);
      return __privateGet(this, _adapter).updateAlert({ alert_id: alert.alert_id, alert_state: "Stopping" });
    }
    /**
     * Sends a request to transition all alerts owned by a user to the ```Inactive``` state.
     *
     * @public
     * @async
     * @param {Schema.AlertQuery} query
     * @returns {Promise<Boolean>}
     */
    async disableAlerts(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "disable alerts");
      validate_default.alert.forUser(query);
      await __privateGet(this, _adapter).updateAlertsForUser({ user_id: query.user_id, alert_system: query.alert_system, alert_state: "Stopping" });
      return true;
    }
    /**
     * Gets a single alert trigger.
     *
     * @public
     * @async
     * @param {Object} query
     * @param {String} query.alert_id
     * @param {Number} query.trigger_date
     * @returns {Promise<Schema.Trigger|null>}
     */
    async retrieveTrigger(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "retrieve alert trigger");
      validate_default.trigger.forLookup(query);
      const response = await __privateGet(this, _adapter).retrieveTrigger(query);
      if (response.length !== 1) {
        return null;
      }
      return response[0];
    }
    /**
     * Gets a set of alert triggers, matching query criteria.
     *
     * @public
     * @async
     * @param {Object} query
     * @param {String} query.user_id
     * @param {String} query.alert_system
     * @param {Number=} query.trigger_date
     * @param {String=} query.trigger_status
     * @returns {Promise<Schema.Trigger[]>}
     */
    async retrieveTriggers(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "retrieve alert triggers");
      validate_default.trigger.forQuery(query);
      return __privateGet(this, _adapter).retrieveTriggers(query);
    }
    /**
     * Registers three separate callbacks which will be invoked when triggers are created,
     * deleted, changed. Soon after a subscription is first established, all existing
     * triggers will be sent to the "change" callback.
     *
     * @public
     * @param {Object} query
     * @param {String} query.user_id
     * @param {String} query.alert_system
     * @param {Callbacks.TriggersMutatedCallback} changeCallback
     * @param {Callbacks.TriggersDeletedCallback} deleteCallback
     * @param {Callbacks.TriggersCreatedCallback} createCallback
     * @returns {Disposable}
     */
    subscribeTriggers(query, changeCallback, deleteCallback, createCallback) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "subscribe triggers");
      validate_default.trigger.forUser(query);
      argumentIsRequired(changeCallback, "changeCallback", Function);
      argumentIsRequired(deleteCallback, "deleteCallback", Function);
      argumentIsRequired(createCallback, "createCallback", Function);
      const userId = query.user_id;
      const alertSystem = query.alert_system;
      if (!__privateGet(this, _triggerSubscriptionMap).hasOwnProperty(userId)) {
        __privateGet(this, _triggerSubscriptionMap)[userId] = {};
      }
      if (!__privateGet(this, _triggerSubscriptionMap)[userId].hasOwnProperty(alertSystem)) {
        __privateGet(this, _triggerSubscriptionMap)[userId][alertSystem] = {
          createEvent: new Event(this),
          changeEvent: new Event(this),
          deleteEvent: new Event(this),
          subscribers: 0
        };
      }
      const subscriptionData = __privateGet(this, _triggerSubscriptionMap)[userId][alertSystem];
      if (subscriptionData.subscribers === 0) {
        subscriptionData.implementationBinding = __privateGet(this, _adapter).subscribeTriggers(query);
      }
      subscriptionData.subscribers = subscriptionData.subscribers + 1;
      const createRegistration = subscriptionData.createEvent.register(createCallback);
      const changeRegistration = subscriptionData.changeEvent.register(changeCallback);
      const deleteRegistration = subscriptionData.deleteEvent.register(deleteCallback);
      return Disposable.fromAction(() => {
        subscriptionData.subscribers = subscriptionData.subscribers - 1;
        if (subscriptionData.subscribers === 0) {
          subscriptionData.implementationBinding.dispose();
        }
        createRegistration.dispose();
        changeRegistration.dispose();
        deleteRegistration.dispose();
      });
    }
    /**
     * Updates the status (i.e. read/unread) for a single alert trigger.
     *
     * @public
     * @async
     * @param {Object} query
     * @param {String} query.alert_id
     * @param {String} query.trigger_date
     * @param {String=} query.trigger_status
     * @returns {Promise<Schema.Trigger>}
     */
    async updateTrigger(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "updates alert trigger");
      validate_default.trigger.forUpdate(query);
      return __privateGet(this, _adapter).updateTrigger(query);
    }
    /**
     * Updates the status (i.e. read/unread) for all alert triggers which match
     * the query criteria.
     *
     * @public
     * @async
     * @param {Object} query
     * @param {String} query.user_id
     * @param {String} query.alert_system
     * @param {String=} query.trigger_status
     * @returns {Promise<Schema.Trigger[]>}
     */
    async updateTriggers(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "updates alert triggers");
      validate_default.trigger.forBatch(query);
      return __privateGet(this, _adapter).updateTriggers(query);
    }
    /**
     * Gets all templates owned by the current user.
     *
     * @public
     * @async
     * @param {Schema.TemplateQuery} query
     * @returns {Promise<Schema.Template[]>}
     */
    async retrieveTemplates(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get templates");
      validate_default.template.forUser(query);
      return __privateGet(this, _adapter).retrieveTemplates(query);
    }
    /**
     * Registers three separate callbacks which will be invoked when templates are created,
     * deleted, or changed. Soon after a subscription is first established, all existing
     * templates will be sent to the "change" callback.
     *
     * @public
     * @param {Object} query
     * @param {String} query.user_id
     * @param {String} query.alert_system
     * @param {Callbacks.TemplateMutatedCallback} changeCallback
     * @param {Callbacks.TemplateDeletedCallback} deleteCallback
     * @param {Callbacks.TemplateCreatedCallback} createCallback
     * @returns {Disposable}
     */
    subscribeTemplates(query, changeCallback, deleteCallback, createCallback) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "subscribe templates");
      validate_default.template.forUser(query);
      argumentIsRequired(changeCallback, "changeCallback", Function);
      argumentIsRequired(deleteCallback, "deleteCallback", Function);
      argumentIsRequired(createCallback, "createCallback", Function);
      const userId = query.user_id;
      const alertSystem = query.alert_system;
      if (!__privateGet(this, _templateSubscriptionMap).hasOwnProperty(userId)) {
        __privateGet(this, _templateSubscriptionMap)[userId] = {};
      }
      if (!__privateGet(this, _templateSubscriptionMap)[userId].hasOwnProperty(alertSystem)) {
        __privateGet(this, _templateSubscriptionMap)[userId][alertSystem] = {
          createEvent: new Event(this),
          changeEvent: new Event(this),
          deleteEvent: new Event(this),
          subscribers: 0
        };
      }
      const subscriptionData = __privateGet(this, _templateSubscriptionMap)[userId][alertSystem];
      if (subscriptionData.subscribers === 0) {
        subscriptionData.implementationBinding = __privateGet(this, _adapter).subscribeTemplates(query);
      }
      subscriptionData.subscribers = subscriptionData.subscribers + 1;
      const createRegistration = subscriptionData.createEvent.register(createCallback);
      const changeRegistration = subscriptionData.changeEvent.register(changeCallback);
      const deleteRegistration = subscriptionData.deleteEvent.register(deleteCallback);
      return Disposable.fromAction(() => {
        subscriptionData.subscribers = subscriptionData.subscribers - 1;
        if (subscriptionData.subscribers === 0) {
          subscriptionData.implementationBinding.dispose();
        }
        createRegistration.dispose();
        changeRegistration.dispose();
        deleteRegistration.dispose();
      });
    }
    /**
     * Creates a new template.
     *
     * @public
     * @async
     * @param {Schema.Template} template
     * @returns {Promise<Schema.Template>}
     */
    async createTemplate(template) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "create template");
      validate_default.template.forCreate(template);
      return __privateGet(this, _adapter).createTemplate(template);
    }
    /**
     * Update an existing template.
     *
     * @public
     * @async
     * @param {Schema.Template} template
     * @returns {Promise<Schema.Template>}
     */
    async updateTemplate(template) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "update template");
      validate_default.template.forUpdate(template);
      return __privateGet(this, _adapter).updateTemplate(template);
    }
    /**
     * Updates the sort_order property for one (or more) templates.
     *
     * @public
     * @async
     * @param {TemplateSortOrderDefinition[]} templates
     * @returns {Promise<Schema.Template[]>}
     */
    async updateTemplateOrder(templates) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "update template order");
      return __privateGet(this, _adapter).updateTemplateOrder({ templates });
    }
    /**
     * Deletes an existing template.
     *
     * @public
     * @async
     * @param {Schema.Template} template
     * @returns {Promise<Schema.Template>}
     */
    async deleteTemplate(template) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "delete template");
      validate_default.template.forQuery(template);
      return __privateGet(this, _adapter).deleteTemplate({ template_id: template.template_id });
    }
    /**
     * When constructing alert conditions, we often refer to a stock by
     * its symbol. This function will validate the symbol before you
     * attempt to assign it to the ```identifier``` property of a
     * ```Target``` object. In some cases, an alternate (alias) symbol
     * will be returned. If the symbol returned is different, you must
     * use the alternate symbol.
     *
     * @public
     * @async
     * @param {String} symbol - The value intended to be assigned to the `property.target.identifier` attribute of a condition.
     * @param {String=} alertSystem - The value intended to be assigned to the `alert.alert_system` attribute of an alert (some symbols are considered invalid given the user's domain).
     * @returns {Promise<String>}
     */
    async checkSymbol(symbol, alertSystem) {
      var _a4;
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "check symbol");
      argumentIsRequired(symbol, "symbol", String);
      argumentIsOptional(alertSystem, "alertSystem", String);
      const result = await __privateMethod(_a4 = _AlertManager, _AlertManager_static, lookupInstrument_fn).call(_a4, symbol, alertSystem || null);
      validate_default.instrument.forCreate(symbol, result.instrument);
      return result.instrument.symbol;
    }
    /**
     * Retrieves the entire list of targets which are available to the
     * system.
     *
     * @public
     * @async
     * @returns {Promise<Schema.Target[]>}
     */
    async getTargets() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get targets");
      return __privateGet(this, _adapter).getTargets();
    }
    /**
     * Retrieves the entire list of properties which are available to the
     * system.
     *
     * @public
     * @async
     * @returns {Promise<Schema.Property[]>}
     */
    async getProperties() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get properties");
      return __privateGet(this, _adapter).getProperties();
    }
    /**
     * Retrieves the entire list of operators which are available to the
     * system.
     *
     * @public
     * @async
     * @returns {Promise<Schema.Operator[]>}
     */
    async getOperators() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get operators");
      return __privateGet(this, _adapter).getOperators();
    }
    /**
     * Retrieves the modifiers available to the system.
     *
     * @public
     * @async
     * @returns {Promise<Object[]>}
     */
    async getModifiers() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get modifiers");
      return __privateGet(this, _adapter).getModifiers();
    }
    /**
     * Retrieves the entire list of strategies that can be used to notify
     * users when an alert is triggered.
     *
     * @public
     * @async
     * @returns {Promise<Schema.PublisherType[]>}
     */
    async getPublisherTypes() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get publisher types");
      return __privateGet(this, _adapter).getPublisherTypes();
    }
    /**
     * Retrieves the notification preferences for a user.
     *
     * @public
     * @async
     * @param {Object} query
     * @param {String} query.user_id
     * @param {String} query.alert_system
     * @returns {Promise<Schema.PublisherTypeDefault[]>}
     */
    async getPublisherTypeDefaults(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get publisher type defaults");
      validate_default.publisherTypeDefault.forUser(query);
      return __privateGet(this, _adapter).getPublisherTypeDefaults(query);
    }
    /**
     * Saves a user's notification preferences for a single notification strategy (e.g. email
     * or text message).
     *
     * @public
     * @async
     * @param {Schema.PublisherTypeDefault} publisherTypeDefault
     * @returns {Promise<Schema.PublisherTypeDefault[]>}
     */
    async assignPublisherTypeDefault(publisherTypeDefault) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "assign publisher type default");
      validate_default.publisherTypeDefault.forCreate(publisherTypeDefault);
      return __privateGet(this, _adapter).assignPublisherTypeDefault(publisherTypeDefault);
    }
    /**
     * Removes a user's notification preferences for a single notification strategy (e.g. email
     * or text message).
     *
     * @public
     * @async
     * @param {Schema.PublisherTypeDefault} publisherTypeDefault
     * @returns {Promise<Schema.PublisherTypeDefault[]>}
     */
    async deletePublisherTypeDefault(publisherTypeDefault) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "clear publisher type default");
      validate_default.publisherTypeDefault.forClear(publisherTypeDefault);
      const payload = {};
      payload.user_id = publisherTypeDefault.user_id;
      payload.alert_system = publisherTypeDefault.alert_system;
      payload.publisher_type_id = publisherTypeDefault.publisher_type_id;
      return __privateGet(this, _adapter).deletePublisherTypeDefault(payload);
    }
    /**
     * Retrieves a user's market data configuration.
     *
     * @public
     * @async
     * @param {{user_id: String, alert_system: String}} query
     * @returns {Promise<Object>}
     */
    async getMarketDataConfiguration(query) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get market data configuration");
      return __privateGet(this, _adapter).getMarketDataConfiguration(query);
    }
    /**
     * Updates a user's market data configuration.
     *
     * @public
     * @async
     * @param {{user_id: String, alert_system: String, market_data_id: (String|null)}} marketDataConfiguration
     * @returns {Promise<Object>}
     */
    async assignMarketDataConfiguration(marketDataConfiguration2) {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "assign market data configuration");
      return __privateGet(this, _adapter).assignMarketDataConfiguration(marketDataConfiguration2);
    }
    /**
     * Returns the version number of the remote service you are connected to.
     *
     * @public
     * @async
     * @returns {Promise<{semver: String}>}
     */
    async getServerVersion() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get server version");
      return __privateGet(this, _adapter).getServerVersion();
    }
    /**
     * Returns the current user (according to the JWT which is embedded
     * in the request).
     *
     * @public
     * @async
     * @returns {Promise<Schema.UserIdentifier>}
     */
    async getUser() {
      __privateMethod(this, _AlertManager_instances, checkStatus_fn).call(this, "get authenticated user");
      return __privateGet(this, _adapter).getUser();
    }
    /**
     * Creates an alert object from template and symbol identifier.
     *
     * @public
     * @static
     * @param {Schema.Template} template
     * @param {String} symbol
     * @param {Schema.Alert=} alert
     * @returns {Schema.Alert}
     */
    static createAlertFromTemplate(template, symbol, alert) {
      const newAlert = {};
      if (object(alert)) {
        const properties2 = ["alert_type", "alert_behavior", "user_notes"];
        properties2.forEach((property) => {
          if (alert.hasOwnProperty(property)) {
            newAlert[property] = clone(alert[property]);
          }
        });
      }
      if (template.user_id) {
        newAlert.user_id = template.user_id;
      }
      if (template.alert_system) {
        newAlert.alert_system = template.alert_system;
      }
      if (template.template_id) {
        newAlert.template_id = template.template_id;
      }
      newAlert.conditions = template.conditions.map((c) => {
        const condition = clone(c);
        const property = condition.property;
        property.target = {};
        property.target.identifier = symbol;
        return condition;
      });
      return newAlert;
    }
    /**
     * Given an array of property objects, returns the properties which are valid for
     * use with a given symbol.
     *
     * @public
     * @static
     * @async
     * @ignore
     * @param {Array<Object>} properties
     * @param {String} symbol
     * @param {Number=} target
     * @param {String=} alertSystem
     * @returns {Promise<Array<Object>>}
     */
    static async filterPropertiesForSymbol(properties2, symbol, target, alertSystem) {
      var _a4;
      argumentIsArray(properties2, properties2);
      argumentIsRequired(symbol, "symbol", String);
      argumentIsOptional(target, "target", Number);
      argumentIsOptional(alertSystem, "alertSystem", String);
      const { instrument } = await __privateMethod(_a4 = _AlertManager, _AlertManager_static, lookupInstrument_fn).call(_a4, symbol, alertSystem || null);
      return properties2.filter((property) => {
        let valid = instrument !== null;
        if (valid && instrument.symbolType === 12) {
          valid = property.property_id > 0 && property.property_id < 9;
        }
        if (valid && instrument.symbolType === 34) {
          valid = false;
        }
        if (valid && (property.property_id === 238 || property.property_id === 239)) {
          valid = instrument.hasOptions && (instrument.symbolType === 1 || instrument.symbolType === 7 || instrument.symbolType === 9);
        }
        if (valid && number(target)) {
          valid = property.target.target_id === target;
        }
        return valid;
      });
    }
    static getPropertiesForTarget(properties2, target) {
      return properties2.filter((property) => property.target.target_id === target.target_id);
    }
    static getOperatorsForProperty(operators2, property) {
      const operatorMap = _AlertManager.getOperatorMap(operators2);
      return property.valid_operators.map((operatorId) => operatorMap[operatorId]);
    }
    static getPropertyTree(properties2, short) {
      let descriptionSelector;
      if (boolean(short) && short) {
        descriptionSelector = (p) => p.descriptionShort;
      } else {
        descriptionSelector = (p) => p.description;
      }
      const root = properties2.reduce((tree, property) => {
        const descriptionPath = (property.category || []).concat(descriptionSelector(property) || []);
        const descriptionPathLast = descriptionPath.length - 1;
        let node = tree;
        descriptionPath.forEach((description, i) => {
          node.items = node.items || [];
          let child = node.items.find((candidate) => candidate.description === description);
          if (!child) {
            let sortOrder;
            if (i === descriptionPathLast && typeof property.sortOrder === "number") {
              sortOrder = property.sortOrder;
            } else {
              sortOrder = property.sortOrder;
            }
            child = {
              description,
              sortOrder
            };
            node.items.push(child);
          }
          node = child;
        });
        node.item = property;
        return tree;
      }, {});
      const sortTree = (node) => {
        if (!Array.isArray(node.items)) {
          return;
        }
        node.items.sort((a, b) => {
          let returnVal = a.sortOrder - b.sortOrder;
          if (returnVal === 0) {
            returnVal = a.description.localeCompare(b.description);
          }
          return returnVal;
        });
        node.items.forEach((child) => {
          sortTree(child);
        });
      };
      sortTree(root);
      return root.items;
    }
    static getPropertyMap(properties2) {
      return indexBy(properties2, (property) => property.property_id);
    }
    static getOperatorMap(operators2) {
      return indexBy(operators2, (operator) => operator.operator_id);
    }
    /**
     * Given an array of template objects, returns the templates which are valid for
     * use with a given symbol.
     *
     * @public
     * @static
     * @async
     * @ignore
     * @param {Array<Object>} templates
     * @param {String} symbol
     * @param {String=} alertSystem
     * @returns {Promise<Array<Object>>}
     */
    static async filterTemplatesForSymbol(templates, symbol, alertSystem) {
      var _a4;
      argumentIsArray(templates, templates);
      argumentIsRequired(symbol, "symbol", String);
      argumentIsOptional(alertSystem, "alertSystem", String);
      const { instrument } = await __privateMethod(_a4 = _AlertManager, _AlertManager_static, lookupInstrument_fn).call(_a4, symbol, alertSystem || null);
      return templates.filter((template) => {
        let valid = instrument !== null;
        const properties2 = template.conditions.map((condition) => {
          return condition.property.property_id;
        });
        if (valid && instrument.symbolType === 12) {
          valid = properties2.every((p) => p > 0 && p < 9);
        }
        if (valid && instrument.symbolType === 34) {
          valid = false;
        }
        if (valid && properties2.some((p) => p === 238 || p === 239)) {
          valid = instrument.hasOptions && (instrument.symbolType === 1 || instrument.symbolType === 7 || instrument.symbolType === 9);
        }
        return valid;
      });
    }
    /**
     * Returns the version of the SDK.
     *
     * @public
     * @static
     * @returns {String}
     */
    static get version() {
      return version;
    }
    /**
     * Creates and starts a new {@link AlertManager} for use in the private staging environment.
     *
     * @public
     * @static
     * @async
     * @param {JwtProvider} jwtProvider
     * @param {AdapterBase} adapterClazz
     * @returns {Promise<AlertManager>}
     */
    static async forStaging(jwtProvider, adapterClazz) {
      var _a4;
      argumentIsRequired(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      argumentIsRequired(adapterClazz, "adapter", Function);
      return __privateMethod(_a4 = _AlertManager, _AlertManager_static, start_fn).call(_a4, new _AlertManager(Configuration.stagingHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
    }
    /**
     * Creates and starts a new {@link AlertManager} for use in the private production environment.
     *
     * @public
     * @static
     * @async
     * @param {JwtProvider} jwtProvider
     * @param {AdapterBase} adapterClazz
     * @returns {Promise<AlertManager>}
     */
    static async forProduction(jwtProvider, adapterClazz) {
      var _a4;
      argumentIsRequired(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      argumentIsRequired(adapterClazz, "adapter", Function);
      return __privateMethod(_a4 = _AlertManager, _AlertManager_static, start_fn).call(_a4, new _AlertManager(Configuration.productionHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
    }
    /**
     * Creates and starts a new {@link AlertManager} for use in the private admin environment.
     *
     * @public
     * @static
     * @async
     * @param {JwtProvider} jwtProvider
     * @param {AdapterBase} adapterClazz
     * @returns {Promise<AlertManager>}
     */
    static async forAdmin(jwtProvider, adapterClazz) {
      var _a4;
      argumentIsRequired(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      argumentIsRequired(adapterClazz, "adapter", Function);
      return __privateMethod(_a4 = _AlertManager, _AlertManager_static, start_fn).call(_a4, new _AlertManager(Configuration.adminHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
    }
    /**
     * Creates and starts a new {@link AlertManager} for use in the private demo environment.
     *
     * @public
     * @static
     * @async
     * @param {JwtProvider} jwtProvider
     * @param {AdapterBase} adapterClazz
     * @returns {Promise<AlertManager>}
     */
    static async forDemo(jwtProvider, adapterClazz) {
      var _a4;
      argumentIsRequired(jwtProvider, "jwtProvider", JwtProvider, "JwtProvider");
      argumentIsRequired(adapterClazz, "adapter", Function);
      return __privateMethod(_a4 = _AlertManager, _AlertManager_static, start_fn).call(_a4, new _AlertManager(Configuration.demoHost, DEFAULT_SECURE_PORT, true, adapterClazz), jwtProvider);
    }
    _onDispose() {
      var _a4;
      (_a4 = __privateGet(this, _connectingAdapter)) == null ? void 0 : _a4.dispose();
      if (__privateGet(this, _adapter)) {
        __privateGet(this, _adapter).dispose();
        __privateSet(this, _adapter, null);
      }
      __privateSet(this, _alertSubscriptionMap, null);
      __privateSet(this, _triggerSubscriptionMap, null);
      __privateSet(this, _templateSubscriptionMap, null);
      __privateSet(this, _connectionChangedEvent, null);
    }
    toString() {
      return "[AlertManager]";
    }
  };
  _instrumentLookupCache = new WeakMap();
  _instrumentLookupEndpoints = new WeakMap();
  _host3 = new WeakMap();
  _port3 = new WeakMap();
  _secure2 = new WeakMap();
  _adapter = new WeakMap();
  _adapterClazz = new WeakMap();
  _connectingAdapter = new WeakMap();
  _pendingConnection = new WeakMap();
  _alertSubscriptionMap = new WeakMap();
  _triggerSubscriptionMap = new WeakMap();
  _templateSubscriptionMap = new WeakMap();
  _connectionChangedEvent = new WeakMap();
  _AlertManager_instances = new WeakSet();
  connectAdapter_fn = async function(jwtProvider) {
    var _a4;
    try {
      const AdapterClazz = __privateGet(this, _adapterClazz);
      const adapter2 = new AdapterClazz(__privateGet(this, _host3), __privateGet(this, _port3), __privateGet(this, _secure2), __privateMethod(this, _AlertManager_instances, onAlertCreated_fn).bind(this), __privateMethod(this, _AlertManager_instances, onAlertMutated_fn).bind(this), __privateMethod(this, _AlertManager_instances, onAlertDeleted_fn).bind(this), __privateMethod(this, _AlertManager_instances, onAlertTriggered_fn).bind(this), __privateMethod(this, _AlertManager_instances, onTriggersCreated_fn).bind(this), __privateMethod(this, _AlertManager_instances, onTriggersMutated_fn).bind(this), __privateMethod(this, _AlertManager_instances, onTriggersDeleted_fn).bind(this), __privateMethod(this, _AlertManager_instances, onTemplateCreated_fn).bind(this), __privateMethod(this, _AlertManager_instances, onTemplateMutated_fn).bind(this), __privateMethod(this, _AlertManager_instances, onTemplateDeleted_fn).bind(this), __privateMethod(this, _AlertManager_instances, onConnectionStatusChanged_fn).bind(this));
      __privateSet(this, _connectingAdapter, adapter2);
      __privateMethod(this, _AlertManager_instances, checkDispose_fn).call(this, "connect");
      await timeout(adapter2.connect(jwtProvider), CONNECTION_TIMEOUT_MILLISECONDS, "Alert service is temporarily unavailable. Please try again later.");
      __privateMethod(this, _AlertManager_instances, checkDispose_fn).call(this, "connect");
      __privateSet(this, _adapter, adapter2);
      return this;
    } catch (error) {
      try {
        (_a4 = __privateGet(this, _connectingAdapter)) == null ? void 0 : _a4.dispose();
      } catch (e) {
        console.error("Unable to dispose the adapter after connecting failed.");
      }
      throw error;
    } finally {
      __privateSet(this, _connectingAdapter, null);
      __privateSet(this, _pendingConnection, null);
    }
  };
  prepareAlert_fn = async function(alert) {
    const [properties2, operators2] = await Promise.all([
      this.getProperties(),
      this.getOperators()
    ]);
    const propertyMap = alert.conditions.reduce((map2, c) => {
      const property = properties2.find((p) => p.property_id === c.property.property_id);
      map2[property.property_id] = property;
      return map2;
    }, {});
    const operatorMap = alert.conditions.reduce((map2, c) => {
      const operator = operators2.find((o) => o.operator_id === c.operator.operator_id);
      map2[operator.operator_id] = operator;
      return map2;
    }, {});
    const instrumentMap = alert.conditions.reduce((map2, c) => {
      var _a4;
      const property = propertyMap[c.property.property_id];
      if (property.target.type === "symbol") {
        const symbol = c.property.target.identifier;
        if (!map2.hasOwnProperty(symbol)) {
          map2[symbol] = __privateMethod(_a4 = _AlertManager, _AlertManager_static, lookupInstrument_fn).call(_a4, symbol, alert.alert_system);
        }
      }
      return map2;
    }, {});
    await Promise.all(alert.conditions.map(async (c, i) => {
      const property = propertyMap[c.property.property_id];
      const operator = operatorMap[c.operator.operator_id];
      if (property.target.type !== "symbol") {
        return;
      }
      const symbol = c.property.target.identifier;
      const { instrument } = await instrumentMap[symbol];
      validate_default.instrument.forCreate(symbol, instrument, property);
      if (property.format === "price" && operator.operand_type === "number" && operator.operand_literal) {
        let operandToParse = c.operator.operand;
        if (string(operandToParse) && operandToParse.match(/^(-?)([0-9,]+)$/) !== null) {
          operandToParse = operandToParse + ".0";
        }
        const unitcode = (0, import_baseCodeToUnitCode.default)(instrument.unitcode);
        const price = (0, import_value.default)(operandToParse, unitcode, ",");
        if (!number(price)) {
          throw new Error("Condition [" + i + "] is invalid. The price cannot be parsed.");
        }
        c.operator.operand_display = c.operator.operand;
        c.operator.operand_format = (0, import_price.default)(price, unitcode, "-", false, ",");
        c.operator.operand = price;
      }
    }));
  };
  checkDispose_fn = function(operation) {
    if (this.disposed) {
      throw new Error(`Unable to perform ${operation}, the alert manager has been disposed`);
    }
  };
  checkStatus_fn = function(operation) {
    __privateMethod(this, _AlertManager_instances, checkDispose_fn).call(this, operation);
    if (__privateGet(this, _adapter) === null) {
      throw new Error(`Unable to perform ${operation}, the alert manager has not connected to the server`);
    }
  };
  onAlertCreated_fn = function(alert) {
    var _a4, _b4;
    if (!alert) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _alertSubscriptionMap), alert);
    if (data) {
      try {
        data.createEvent.fire(__privateMethod(_b4 = _AlertManager, _AlertManager_static, cloneAlert_fn).call(_b4, alert));
      } catch (e) {
        console.error("An error was thrown by a subscriber of the alert creation event.", e);
      }
    }
  };
  onAlertMutated_fn = function(alert) {
    var _a4, _b4;
    if (!alert) {
      return;
    }
    const data = __privateMethod(_b4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_b4, __privateGet(this, _alertSubscriptionMap), __privateMethod(_a4 = _AlertManager, _AlertManager_static, cloneAlert_fn).call(_a4, alert));
    if (data) {
      try {
        data.changeEvent.fire(alert);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the alert mutation event.", e);
      }
    }
  };
  onAlertDeleted_fn = function(alert) {
    var _a4, _b4;
    if (!alert) {
      return;
    }
    const data = __privateMethod(_b4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_b4, __privateGet(this, _alertSubscriptionMap), __privateMethod(_a4 = _AlertManager, _AlertManager_static, cloneAlert_fn).call(_a4, alert));
    if (data) {
      try {
        data.deleteEvent.fire(alert);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the alert deletion event.", e);
      }
    }
  };
  onAlertTriggered_fn = function(alert) {
    var _a4, _b4;
    if (!alert) {
      return;
    }
    const data = __privateMethod(_b4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_b4, __privateGet(this, _alertSubscriptionMap), __privateMethod(_a4 = _AlertManager, _AlertManager_static, cloneAlert_fn).call(_a4, alert));
    if (data) {
      try {
        data.triggerEvent.fire(alert);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the alert trigger event.", e);
      }
    }
  };
  onTemplateCreated_fn = function(template) {
    var _a4;
    if (!template) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _templateSubscriptionMap), template);
    if (data) {
      try {
        data.createEvent.fire(template);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the template creation event.", e);
      }
    }
  };
  onTemplateMutated_fn = function(template) {
    var _a4;
    if (!template) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _templateSubscriptionMap), template);
    if (data) {
      try {
        data.changeEvent.fire(template);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the template mutation event.", e);
      }
    }
  };
  onTemplateDeleted_fn = function(template) {
    var _a4;
    if (!template) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _templateSubscriptionMap), template);
    if (data) {
      try {
        data.deleteEvent.fire(template);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the template deletion event.", e);
      }
    }
  };
  onTriggersCreated_fn = function(triggers) {
    var _a4;
    if (!triggers || triggers.length === 0) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _triggerSubscriptionMap), triggers[0]);
    if (data) {
      try {
        data.createEvent.fire(triggers);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the triggers creation event.", e);
      }
    }
  };
  onTriggersMutated_fn = function(triggers) {
    var _a4;
    if (!triggers || triggers.length === 0) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _triggerSubscriptionMap), triggers[0]);
    if (data) {
      try {
        data.changeEvent.fire(triggers);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the triggers mutation event.", e);
      }
    }
  };
  onTriggersDeleted_fn = function(triggers) {
    var _a4;
    if (!triggers || triggers.length === 0) {
      return;
    }
    const data = __privateMethod(_a4 = _AlertManager, _AlertManager_static, getMutationEvents_fn).call(_a4, __privateGet(this, _triggerSubscriptionMap), triggers[0]);
    if (data) {
      try {
        data.deleteEvent.fire(triggers);
      } catch (e) {
        console.error("An error was thrown by a subscriber of the triggers deletion event.", e);
      }
    }
  };
  onConnectionStatusChanged_fn = function(status) {
    if (this.disposed) {
      return;
    }
    try {
      __privateGet(this, _connectionChangedEvent).fire(status);
    } catch (e) {
      console.error("An error was thrown by a subscriber of the connection status changed event.", e);
    }
  };
  _AlertManager_static = new WeakSet();
  start_fn = async function(gateway, jwtProvider) {
    await gateway.connect(jwtProvider);
    return gateway;
  };
  getMutationEvents_fn = function(map2, alert) {
    let returnRef = null;
    const userId = alert.user_id;
    const alertSystem = alert.alert_system;
    if (map2.hasOwnProperty(userId)) {
      const systemMap = map2[userId];
      if (systemMap.hasOwnProperty(alertSystem)) {
        returnRef = systemMap[alertSystem];
      }
    }
    return returnRef;
  };
  cloneAlert_fn = function(alert) {
    return alert;
  };
  buildInstrumentLookupEndpoint_fn = function(host) {
    return EndpointBuilder.for("lookup-instrument", "lookup instrument").withVerb(VerbType.GET).withProtocol(ProtocolType.HTTPS).withHost(host).withPort(DEFAULT_SECURE_PORT).withPathBuilder((pb) => {
      pb.withLiteralParameter("instruments", "instruments").withVariableParameter("symbol", "symbol", "symbol");
    }).withResponseInterceptor(ResponseInterceptor.DATA).withErrorInterceptor(ErrorInterceptor.GENERAL).endpoint;
  };
  lookupInstrument_fn = async function(symbol, alertSystem) {
    var _a4;
    let host;
    if (string(alertSystem) && (alertSystem === "webstation.barchart.com" || alertSystem === "webstation")) {
      host = "instruments-cmdtyview.aws.barchart.com";
    } else {
      host = "instruments-prod.aws.barchart.com";
    }
    if (!__privateGet(_AlertManager, _instrumentLookupEndpoints).has(host)) {
      __privateGet(_AlertManager, _instrumentLookupEndpoints).set(host, __privateMethod(_a4 = _AlertManager, _AlertManager_static, buildInstrumentLookupEndpoint_fn).call(_a4, host));
    }
    const endpoint = __privateGet(_AlertManager, _instrumentLookupEndpoints).get(host);
    const cache = __privateGet(_AlertManager, _instrumentLookupCache);
    let lookup = cache.get(symbol);
    if (lookup === null) {
      lookup = Gateway.invoke(endpoint, { symbol });
      cache.set(symbol, lookup);
    }
    try {
      return await lookup;
    } catch (error) {
      if (cache.get(symbol) === lookup) {
        cache.delete(symbol);
      }
      throw error;
    }
  };
  __privateAdd(_AlertManager, _AlertManager_static);
  __privateAdd(_AlertManager, _instrumentLookupCache, new TimeMap(60 * 60 * 1e3));
  __privateAdd(_AlertManager, _instrumentLookupEndpoints, /* @__PURE__ */ new Map());
  var AlertManager = _AlertManager;

  // node_modules/@barchart/common-js/lang/timezone.js
  function getTimezones() {
    return timezoneNames;
  }
  function guessTimezone() {
    let guess;
    try {
      guess = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch (e) {
      guess = null;
    }
    return guess;
  }
  var timezoneData = [
    [
      "Africa",
      "Abidjan",
      "Accra",
      "Addis_Ababa",
      "Algiers",
      "Asmara",
      "Asmera",
      "Bamako",
      "Bangui",
      "Banjul",
      "Bissau",
      "Blantyre",
      "Brazzaville",
      "Bujumbura",
      "Cairo",
      "Casablanca",
      "Ceuta",
      "Conakry",
      "Dakar",
      "Dar_es_Salaam",
      "Djibouti",
      "Douala",
      "El_Aaiun",
      "Freetown",
      "Gaborone",
      "Harare",
      "Johannesburg",
      "Juba",
      "Kampala",
      "Khartoum",
      "Kigali",
      "Kinshasa",
      "Lagos",
      "Libreville",
      "Lome",
      "Luanda",
      "Lubumbashi",
      "Lusaka",
      "Malabo",
      "Maputo",
      "Maseru",
      "Mbabane",
      "Mogadishu",
      "Monrovia",
      "Nairobi",
      "Ndjamena",
      "Niamey",
      "Nouakchott",
      "Ouagadougou",
      "Porto-Novo",
      "Sao_Tome",
      "Timbuktu",
      "Tripoli",
      "Tunis",
      "Windhoek"
    ],
    [
      "America",
      "Adak",
      "Anchorage",
      "Anguilla",
      "Antigua",
      "Araguaina",
      "Argentina/Buenos_Aires",
      "Argentina/Catamarca",
      "Argentina/ComodRivadavia",
      "Argentina/Cordoba",
      "Argentina/Jujuy",
      "Argentina/La_Rioja",
      "Argentina/Mendoza",
      "Argentina/Rio_Gallegos",
      "Argentina/Salta",
      "Argentina/San_Juan",
      "Argentina/San_Luis",
      "Argentina/Tucuman",
      "Argentina/Ushuaia",
      "Aruba",
      "Asuncion",
      "Atikokan",
      "Atka",
      "Bahia",
      "Bahia_Banderas",
      "Barbados",
      "Belem",
      "Belize",
      "Blanc-Sablon",
      "Boa_Vista",
      "Bogota",
      "Boise",
      "Buenos_Aires",
      "Cambridge_Bay",
      "Campo_Grande",
      "Cancun",
      "Caracas",
      "Catamarca",
      "Cayenne",
      "Cayman",
      "Chicago",
      "Chihuahua",
      "Ciudad_Juarez",
      "Coral_Harbour",
      "Cordoba",
      "Costa_Rica",
      "Creston",
      "Cuiaba",
      "Curacao",
      "Danmarkshavn",
      "Dawson",
      "Dawson_Creek",
      "Denver",
      "Detroit",
      "Dominica",
      "Edmonton",
      "Eirunepe",
      "El_Salvador",
      "Ensenada",
      "Fort_Nelson",
      "Fort_Wayne",
      "Fortaleza",
      "Glace_Bay",
      "Godthab",
      "Goose_Bay",
      "Grand_Turk",
      "Grenada",
      "Guadeloupe",
      "Guatemala",
      "Guayaquil",
      "Guyana",
      "Halifax",
      "Havana",
      "Hermosillo",
      "Indiana/Indianapolis",
      "Indiana/Knox",
      "Indiana/Marengo",
      "Indiana/Petersburg",
      "Indiana/Tell_City",
      "Indiana/Vevay",
      "Indiana/Vincennes",
      "Indiana/Winamac",
      "Indianapolis",
      "Inuvik",
      "Iqaluit",
      "Jamaica",
      "Jujuy",
      "Juneau",
      "Kentucky/Louisville",
      "Kentucky/Monticello",
      "Knox_IN",
      "Kralendijk",
      "La_Paz",
      "Lima",
      "Los_Angeles",
      "Louisville",
      "Lower_Princes",
      "Maceio",
      "Managua",
      "Manaus",
      "Marigot",
      "Martinique",
      "Matamoros",
      "Mazatlan",
      "Mendoza",
      "Menominee",
      "Merida",
      "Metlakatla",
      "Mexico_City",
      "Miquelon",
      "Moncton",
      "Monterrey",
      "Montevideo",
      "Montreal",
      "Montserrat",
      "Nassau",
      "New_York",
      "Nipigon",
      "Nome",
      "Noronha",
      "North_Dakota/Beulah",
      "North_Dakota/Center",
      "North_Dakota/New_Salem",
      "Nuuk",
      "Ojinaga",
      "Panama",
      "Pangnirtung",
      "Paramaribo",
      "Phoenix",
      "Port-au-Prince",
      "Port_of_Spain",
      "Porto_Acre",
      "Porto_Velho",
      "Puerto_Rico",
      "Punta_Arenas",
      "Rainy_River",
      "Rankin_Inlet",
      "Recife",
      "Regina",
      "Resolute",
      "Rio_Branco",
      "Rosario",
      "Santa_Isabel",
      "Santarem",
      "Santiago",
      "Santo_Domingo",
      "Sao_Paulo",
      "Scoresbysund",
      "Shiprock",
      "Sitka",
      "St_Barthelemy",
      "St_Johns",
      "St_Kitts",
      "St_Lucia",
      "St_Thomas",
      "St_Vincent",
      "Swift_Current",
      "Tegucigalpa",
      "Thule",
      "Thunder_Bay",
      "Tijuana",
      "Toronto",
      "Tortola",
      "Vancouver",
      "Virgin",
      "Whitehorse",
      "Winnipeg",
      "Yakutat",
      "Yellowknife"
    ],
    [
      "Antarctica",
      "Casey",
      "Davis",
      "DumontDUrville",
      "Macquarie",
      "Mawson",
      "McMurdo",
      "Palmer",
      "Rothera",
      "South_Pole",
      "Syowa",
      "Troll",
      "Vostok"
    ],
    [
      "Arctic",
      "Longyearbyen"
    ],
    [
      "Asia",
      "Aden",
      "Almaty",
      "Amman",
      "Anadyr",
      "Aqtau",
      "Aqtobe",
      "Ashgabat",
      "Ashkhabad",
      "Atyrau",
      "Baghdad",
      "Bahrain",
      "Baku",
      "Bangkok",
      "Barnaul",
      "Beirut",
      "Bishkek",
      "Brunei",
      "Calcutta",
      "Chita",
      "Choibalsan",
      "Chongqing",
      "Chungking",
      "Colombo",
      "Dacca",
      "Damascus",
      "Dhaka",
      "Dili",
      "Dubai",
      "Dushanbe",
      "Famagusta",
      "Gaza",
      "Harbin",
      "Hebron",
      "Ho_Chi_Minh",
      "Hong_Kong",
      "Hovd",
      "Irkutsk",
      "Istanbul",
      "Jakarta",
      "Jayapura",
      "Jerusalem",
      "Kabul",
      "Kamchatka",
      "Karachi",
      "Kashgar",
      "Kathmandu",
      "Katmandu",
      "Khandyga",
      "Kolkata",
      "Krasnoyarsk",
      "Kuala_Lumpur",
      "Kuching",
      "Kuwait",
      "Macao",
      "Macau",
      "Magadan",
      "Makassar",
      "Manila",
      "Muscat",
      "Nicosia",
      "Novokuznetsk",
      "Novosibirsk",
      "Omsk",
      "Oral",
      "Phnom_Penh",
      "Pontianak",
      "Pyongyang",
      "Qatar",
      "Qostanay",
      "Qyzylorda",
      "Rangoon",
      "Riyadh",
      "Saigon",
      "Sakhalin",
      "Samarkand",
      "Seoul",
      "Shanghai",
      "Singapore",
      "Srednekolymsk",
      "Taipei",
      "Tashkent",
      "Tbilisi",
      "Tehran",
      "Tel_Aviv",
      "Thimbu",
      "Thimphu",
      "Tokyo",
      "Tomsk",
      "Ujung_Pandang",
      "Ulaanbaatar",
      "Ulan_Bator",
      "Urumqi",
      "Ust-Nera",
      "Vientiane",
      "Vladivostok",
      "Yakutsk",
      "Yangon",
      "Yekaterinburg",
      "Yerevan"
    ],
    [
      "Atlantic",
      "Azores",
      "Bermuda",
      "Canary",
      "Cape_Verde",
      "Faeroe",
      "Faroe",
      "Jan_Mayen",
      "Madeira",
      "Reykjavik",
      "South_Georgia",
      "St_Helena",
      "Stanley"
    ],
    [
      "Australia",
      "ACT",
      "Adelaide",
      "Brisbane",
      "Broken_Hill",
      "Canberra",
      "Currie",
      "Darwin",
      "Eucla",
      "Hobart",
      "LHI",
      "Lindeman",
      "Lord_Howe",
      "Melbourne",
      "NSW",
      "North",
      "Perth",
      "Queensland",
      "South",
      "Sydney",
      "Tasmania",
      "Victoria",
      "West",
      "Yancowinna"
    ],
    [
      "Brazil",
      "Acre",
      "DeNoronha",
      "East",
      "West"
    ],
    [
      "Canada",
      "Atlantic",
      "Central",
      "Eastern",
      "Mountain",
      "Newfoundland",
      "Pacific",
      "Saskatchewan",
      "Yukon"
    ],
    ["CET"],
    [
      "Chile",
      "Continental",
      "EasterIsland"
    ],
    ["CST6CDT"],
    ["Cuba"],
    ["EET"],
    ["Egypt"],
    ["Eire"],
    ["EST"],
    ["EST5EDT"],
    [
      "Etc",
      "GMT",
      "GMT+0",
      "GMT+1",
      "GMT+10",
      "GMT+11",
      "GMT+12",
      "GMT+2",
      "GMT+3",
      "GMT+4",
      "GMT+5",
      "GMT+6",
      "GMT+7",
      "GMT+8",
      "GMT+9",
      "GMT-0",
      "GMT-1",
      "GMT-10",
      "GMT-11",
      "GMT-12",
      "GMT-13",
      "GMT-14",
      "GMT-2",
      "GMT-3",
      "GMT-4",
      "GMT-5",
      "GMT-6",
      "GMT-7",
      "GMT-8",
      "GMT-9",
      "GMT0",
      "Greenwich",
      "UCT",
      "UTC",
      "Universal",
      "Zulu"
    ],
    [
      "Europe",
      "Amsterdam",
      "Andorra",
      "Astrakhan",
      "Athens",
      "Belfast",
      "Belgrade",
      "Berlin",
      "Bratislava",
      "Brussels",
      "Bucharest",
      "Budapest",
      "Busingen",
      "Chisinau",
      "Copenhagen",
      "Dublin",
      "Gibraltar",
      "Guernsey",
      "Helsinki",
      "Isle_of_Man",
      "Istanbul",
      "Jersey",
      "Kaliningrad",
      "Kiev",
      "Kirov",
      "Kyiv",
      "Lisbon",
      "Ljubljana",
      "London",
      "Luxembourg",
      "Madrid",
      "Malta",
      "Mariehamn",
      "Minsk",
      "Monaco",
      "Moscow",
      "Nicosia",
      "Oslo",
      "Paris",
      "Podgorica",
      "Prague",
      "Riga",
      "Rome",
      "Samara",
      "San_Marino",
      "Sarajevo",
      "Saratov",
      "Simferopol",
      "Skopje",
      "Sofia",
      "Stockholm",
      "Tallinn",
      "Tirane",
      "Tiraspol",
      "Ulyanovsk",
      "Uzhgorod",
      "Vaduz",
      "Vatican",
      "Vienna",
      "Vilnius",
      "Volgograd",
      "Warsaw",
      "Zagreb",
      "Zaporozhye",
      "Zurich"
    ],
    ["GB"],
    ["GB-Eire"],
    ["GMT"],
    ["GMT-0"],
    ["GMT+0"],
    ["GMT0"],
    ["Greenwich"],
    ["Hongkong"],
    ["HST"],
    ["Iceland"],
    [
      "Indian",
      "Antananarivo",
      "Chagos",
      "Christmas",
      "Cocos",
      "Comoro",
      "Kerguelen",
      "Mahe",
      "Maldives",
      "Mauritius",
      "Mayotte",
      "Reunion"
    ],
    ["Iran"],
    ["Israel"],
    ["Jamaica"],
    ["Japan"],
    ["Kwajalein"],
    ["Libya"],
    ["MET"],
    [
      "Mexico",
      "BajaNorte",
      "BajaSur",
      "General"
    ],
    ["MST"],
    ["MST7MDT"],
    ["Navajo"],
    ["NZ"],
    ["NZ-CHAT"],
    [
      "Pacific",
      "Apia",
      "Auckland",
      "Bougainville",
      "Chatham",
      "Chuuk",
      "Easter",
      "Efate",
      "Enderbury",
      "Fakaofo",
      "Fiji",
      "Funafuti",
      "Galapagos",
      "Gambier",
      "Guadalcanal",
      "Guam",
      "Honolulu",
      "Johnston",
      "Kanton",
      "Kiritimati",
      "Kosrae",
      "Kwajalein",
      "Majuro",
      "Marquesas",
      "Midway",
      "Nauru",
      "Niue",
      "Norfolk",
      "Noumea",
      "Pago_Pago",
      "Palau",
      "Pitcairn",
      "Pohnpei",
      "Ponape",
      "Port_Moresby",
      "Rarotonga",
      "Saipan",
      "Samoa",
      "Tahiti",
      "Tarawa",
      "Tongatapu",
      "Truk",
      "Wake",
      "Wallis",
      "Yap"
    ],
    ["Poland"],
    ["Portugal"],
    ["PRC"],
    ["PST8PDT"],
    ["ROC"],
    ["ROK"],
    ["Singapore"],
    ["Turkey"],
    ["UCT"],
    ["Universal"],
    [
      "US",
      "Alaska",
      "Aleutian",
      "Arizona",
      "Central",
      "East-Indiana",
      "Eastern",
      "Hawaii",
      "Indiana-Starke",
      "Michigan",
      "Mountain",
      "Pacific",
      "Samoa"
    ],
    ["UTC"],
    ["W-SU"],
    ["WET"],
    ["Zulu"]
  ];
  var timezoneNames = timezoneData.reduce((accumulator, a) => {
    if (a.length === 1) {
      accumulator.push(a[0]);
    } else {
      a.forEach((b, i) => {
        if (i === 0) {
          return;
        }
        accumulator.push(`${a[0]}/${b}`);
      });
    }
    return accumulator;
  }, []);

  // node_modules/@barchart/common-js/collections/sorting/comparators.js
  function compareDates(a, b) {
    argumentIsRequired(a, "a", Date);
    argumentIsRequired(b, "b", Date);
    return a.getTime() - b.getTime();
  }
  function compareStrings(a, b) {
    argumentIsRequired(a, "a", String);
    argumentIsRequired(b, "b", String);
    return a.localeCompare(b);
  }
  function empty(a, b) {
    return 0;
  }

  // node_modules/@barchart/common-js/collections/sorting/ComparatorBuilder.js
  var _comparator, _invert, _previous;
  var _ComparatorBuilder = class _ComparatorBuilder {
    /**
     * @param {Function} comparator - The initial comparator.
     * @param {boolean=} invert - Indicates if the comparator should sort in descending order.
     * @param {ComparatorBuilder=} previous - The previous comparator builder in the chain.
     */
    constructor(comparator, invert, previous) {
      __privateAdd(this, _comparator);
      __privateAdd(this, _invert);
      __privateAdd(this, _previous);
      argumentIsRequired(comparator, "comparator", Function);
      argumentIsOptional(invert, "invert", Boolean);
      __privateSet(this, _comparator, comparator);
      __privateSet(this, _invert, invert || false);
      __privateSet(this, _previous, previous || null);
    }
    /**
     * Adds a new comparator to the list of comparators to use.
     *
     * @public
     * @param {Function} comparator - The next comparator function.
     * @param {boolean=} invert - Indicates if the comparator should sort in descending order.
     * @returns {ComparatorBuilder}
     */
    thenBy(comparator, invert) {
      argumentIsRequired(comparator, "comparator", Function);
      argumentIsOptional(invert, "invert", Boolean);
      return new _ComparatorBuilder(comparator, invert, this);
    }
    /**
     * Flips the order of the comparator (e.g. ascending to descending).
     *
     * @public
     * @returns {ComparatorBuilder}
     */
    invert() {
      let previous;
      if (__privateGet(this, _previous)) {
        previous = __privateGet(this, _previous).invert();
      } else {
        previous = null;
      }
      return new _ComparatorBuilder(__privateGet(this, _comparator), !__privateGet(this, _invert), previous);
    }
    /**
     * Returns the comparator function.
     *
     * @public
     * @returns {Function}
     */
    toComparator() {
      let previousComparator;
      if (__privateGet(this, _previous)) {
        previousComparator = __privateGet(this, _previous).toComparator();
      } else {
        previousComparator = empty;
      }
      return (a, b) => {
        let result = previousComparator(a, b);
        if (result === 0) {
          let sortA;
          let sortB;
          if (__privateGet(this, _invert)) {
            sortA = b;
            sortB = a;
          } else {
            sortA = a;
            sortB = b;
          }
          result = __privateGet(this, _comparator).call(this, sortA, sortB);
        }
        return result;
      };
    }
    /**
     * Returns a string representation.
     *
     * @public
     * @returns {string}
     */
    toString() {
      return "[ComparatorBuilder]";
    }
    /**
     * Creates a {@link ComparatorBuilder}, given an initial comparator function.
     *
     * @public
     * @static
     * @param {Function} comparator - The initial comparator.
     * @param {boolean=} invert - Indicates if the comparator should sort in descending order.
     * @returns {ComparatorBuilder}
     */
    static startWith(comparator, invert) {
      return new _ComparatorBuilder(comparator, invert);
    }
  };
  _comparator = new WeakMap();
  _invert = new WeakMap();
  _previous = new WeakMap();
  var ComparatorBuilder = _ComparatorBuilder;

  // example/browser/js/startup.js
  var alertManager;
  var utilities = AlertManager;
  var targets = ko.observable();
  var properties = ko.observable();
  var operators = ko.observable();
  var modifiers = ko.observable();
  var publisherTypes = ko.observable();
  var marketDataConfiguration = ko.observable();
  var currentSystem = null;
  var currentUserId = null;
  function PageModel(host, system, userId) {
    const that = this;
    that.host = ko.observable(host || "alerts-management-demo.barchart.com");
    that.system = ko.observable(system || "barchart.com");
    that.userId = ko.observable(userId || "me");
    that.mode = ko.observable("socket.io");
    currentSystem = system;
    currentUserId = userId;
    that.version = ko.observable({});
    that.authenticatedUser = ko.observable("Unsecure");
    that.connecting = ko.observable(false);
    that.connected = ko.observable(false);
    that.message = ko.observable("Waiting to connect...");
    that.alert = ko.observable();
    that.alerts = ko.observableArray([]);
    that.alertsFormatted = ko.computed(function() {
      const models = that.alerts().slice(0);
      models.sort(comparatorForAlerts);
      return models;
    });
    that.publisherSettings = ko.observable();
    that.marketDataSettings = ko.observable();
    that.providerDescription = ko.observable(alertManager !== null ? alertManager.toString() : "");
    that.triggers = ko.observableArray([]);
    that.triggersSortOptions = ko.observableArray([triggersOrderOptions.BY_ALERT, triggersOrderOptions.BY_DATE]);
    that.triggersSelectedSort = ko.observable(triggersOrderOptions.BY_DATE);
    that.triggersFormatted = ko.computed(function() {
      const models = that.triggers().slice(0);
      let sorted;
      if (that.triggersSelectedSort() === triggersOrderOptions.BY_ALERT) {
        models.sort(comparatorForTriggersByAlert);
        models.forEach((model) => {
          model.display.first(false);
          model.display.rowSpan(1);
        });
        const grouped = models.reduce((accumulator, model) => {
          const group = accumulator.find((a) => a.alert_id === model.trigger().alert_id) || null;
          if (group === null) {
            accumulator.push({ alert_id: model.trigger().alert_id, triggers: [model] });
          } else {
            group.triggers.push(model);
          }
          return accumulator;
        }, []);
        grouped.forEach((group) => {
          group.triggers[0].display.first(true);
          group.triggers[0].display.rowSpan(group.triggers.length);
        });
        sorted = grouped.reduce((acc, g) => {
          return acc.concat(g.triggers);
        }, []);
      } else if (that.triggersSelectedSort() === triggersOrderOptions.BY_DATE) {
        models.sort(comparatorForTriggersByDate);
        models.forEach((model) => {
          model.display.first(true);
          model.display.rowSpan(1);
        });
        sorted = models;
      } else {
        sorted = models;
      }
      return sorted;
    });
    that.triggersFormatted.extend({ rateLimit: 100 });
    that.activeTemplate = ko.observable("alert-disconnected");
    const getAlertModel = function(alert) {
      return _.find(that.alerts(), function(model) {
        return model.alert().alert_id === alert.alert_id;
      });
    };
    const sortAlertModels = function() {
      that.alerts.sort(function(a, b) {
        return a.alert().name.localeCompare(b.alert().name);
      });
    };
    const getTriggerModel = function(trigger) {
      return _.find(that.triggers(), function(model) {
        return model.trigger().alert_id === trigger.alert_id && model.trigger().trigger_date === trigger.trigger_date;
      });
    };
    that.canConnect = ko.computed(function() {
      return !that.connecting() && !that.connected();
    });
    that.canDisconnect = ko.computed(function() {
      return that.connected();
    });
    that.setSocketTransport = () => {
      that.mode("socket.io");
    };
    that.setRestTransport = () => {
      that.mode("rest");
    };
    that.handleConnectKeypress = function(d, e) {
      if (e.keyCode === 13 && !that.connected()) {
        that.connect();
      }
      return true;
    };
    that.connect = function() {
      if (!that.connected() && !that.connecting()) {
        that.message("Attempting to connect...");
        reset(that.host(), that.system(), that.userId(), that.mode());
      }
    };
    that.disconnect = function() {
      if (that.connected()) {
        that.activeTemplate("alert-disconnected");
        currentSystem = null;
        currentUserId = null;
        that.connected(false);
        that.alerts([]);
        alertManager.dispose();
        alertManager = null;
      }
    };
    that.changeToGrid = function() {
      if (!that.connected()) {
        return;
      }
      that.activeTemplate("alert-grid-template");
    };
    that.changeToCreate = function() {
      if (!that.connected()) {
        return;
      }
      that.alert = new AlertEntryModel();
      that.activeTemplate("alert-entry-template");
    };
    that.changeToView = function(alertEntryModel) {
      if (!that.connected()) {
        return;
      }
      that.alert = new AlertEntryModel(alertEntryModel.alert());
      that.activeTemplate("alert-entry-template");
    };
    that.changeToPreferences = function() {
      if (!that.connected()) {
        return;
      }
      that.publisherSettings = new AlertPublisherTypeDefaultsModel(publisherTypes());
      that.marketDataSettings = new MarketDataConfigurationModel(marketDataConfiguration());
      that.activeTemplate("alert-preferences-template");
    };
    that.changeToHistory = function() {
      if (!that.connected()) {
        return;
      }
      that.activeTemplate("trigger-history-template");
    };
    that.deleteAlert = async function(alertDisplayModel) {
      alertDisplayModel.processing(true);
      await alertManager.deleteAlert(alertDisplayModel.alert());
      that.alerts.remove(alertDisplayModel);
    };
    that.enableAlerts = function() {
      alertManager.enableAlerts({ alert_system: currentSystem, user_id: currentUserId });
    };
    that.disableAlerts = function() {
      alertManager.disableAlerts({ alert_system: currentSystem, user_id: currentUserId });
    };
    that.handleAlertCreate = function(createdAlert) {
      const existingModel = getAlertModel(createdAlert);
      if (!existingModel) {
        that.alerts.push(new AlertDisplayModel(createdAlert));
        sortAlertModels();
      }
    };
    that.handleAlertChange = function(changedAlert) {
      const existingModel = getAlertModel(changedAlert);
      if (existingModel) {
        existingModel.alert(changedAlert);
      } else {
        that.alerts.push(new AlertDisplayModel(changedAlert));
        sortAlertModels();
      }
    };
    that.handleAlertTrigger = function(triggeredAlert) {
      that.handleAlertChange(triggeredAlert);
    };
    that.handleAlertDelete = function(deletedAlert) {
      const modelToRemove = getAlertModel(deletedAlert);
      that.alerts.remove(modelToRemove);
      that.triggers.remove(function(triggerModel) {
        return triggerModel.trigger().alert_id === modelToRemove.alert().alert_id;
      });
    };
    that.handleTemplateCreate = function(template) {
      console.log("Template created", template);
    };
    that.handleTemplateChange = function(template) {
      console.log("Template changed", template);
    };
    that.handleTemplateDelete = function(template) {
      console.log("Template deleted", template);
    };
    that.handleTriggersCreate = function(triggers) {
      let model;
      triggers.forEach((trigger) => {
        model = new AlertTriggerModel(trigger);
        that.triggers.push(model);
        if (trigger.trigger_status === "Unread") {
          const onclick = /* @__PURE__ */ (() => {
            let clicked = false;
            return () => {
              if (!clicked) {
                model.toggle();
                clicked = true;
              }
            };
          })();
          toastr.info(trigger.trigger_description, trigger.trigger_title, { onclick, progressBar: true });
        }
      });
    };
    that.handleTriggersChange = function(triggers) {
      triggers.forEach((trigger) => {
        const existingModel = getTriggerModel(trigger);
        if (existingModel) {
          existingModel.trigger(trigger);
        } else {
          that.triggers.push(new AlertTriggerModel(trigger));
        }
      });
    };
    that.handleTriggersDelete = function(triggers) {
      const existingModels = triggers.map((t) => getTriggerModel(t) || null).filter((t) => t !== null);
      that.triggers.removeAll(existingModels);
    };
    that.updateTriggers = function(status) {
      return alertManager.updateTriggers({ user_id: currentUserId, alert_system: currentSystem, trigger_status: status });
    };
  }
  function AlertTriggerModel(trigger) {
    const that = this;
    that.trigger = ko.observable(trigger);
    that.date = ko.computed(function() {
      return new Date(parseInt(that.trigger().trigger_date));
    });
    that.statusDate = ko.computed(function() {
      return new Date(parseInt(that.trigger().trigger_status_date));
    });
    that.loading = ko.observable(false);
    const formatDate = function(date2) {
      let returnRef;
      if (date2) {
        returnRef = date2.toLocaleString();
      } else {
        returnRef = "never";
      }
      return returnRef;
    };
    that.display = {
      date: ko.computed(function() {
        return formatDate(that.date());
      }),
      first: ko.observable(1),
      read: ko.computed(function() {
        return that.trigger().trigger_status === "Read";
      }),
      rowSpan: ko.observable(1),
      statusDate: ko.computed(function() {
        return formatDate(that.statusDate());
      })
    };
    that.news = {
      isExist: false
    };
    if (that.trigger().trigger_additional_data && that.trigger().trigger_additional_data.type === "news" && that.trigger().trigger_additional_data.data.link) {
      that.news.isExist = true;
    }
    that.toggle = async function() {
      that.loading(true);
      const payload = {};
      payload.alert_id = that.trigger().alert_id;
      payload.trigger_date = that.date().getTime().toString();
      payload.trigger_status = getOppositeStatus(that.trigger().trigger_status);
      await alertManager.updateTrigger(payload);
      that.loading(false);
    };
    function getOppositeStatus(status) {
      return status === "Read" ? "Unread" : "Read";
    }
  }
  function AlertDisplayModel(alert) {
    const that = this;
    that.alert = ko.observable(alert);
    that.processing = ko.observable(false);
    that.createDate = ko.computed(function() {
      const alert2 = that.alert();
      let returnRef;
      if (alert2.create_date) {
        returnRef = new Date(parseInt(alert2.create_date));
      } else {
        returnRef = /* @__PURE__ */ new Date(0);
      }
      return returnRef;
    });
    that.createDateDisplay = ko.computed(function() {
      const nullDate = /* @__PURE__ */ new Date(0);
      let returnRef;
      if (that.createDate().getTime() === nullDate.getTime()) {
        returnRef = "Undefined";
      } else {
        returnRef = that.createDate().toLocaleString();
      }
      return returnRef;
    });
    that.lastTriggerDateDisplay = ko.computed(function() {
      const alert2 = that.alert();
      let returnRef;
      if (alert2.last_trigger_date) {
        const lastTriggerDate = new Date(parseInt(alert2.last_trigger_date));
        returnRef = lastTriggerDate.toLocaleString();
      } else {
        returnRef = "never";
      }
      return returnRef;
    });
    that.canStart = ko.computed(function() {
      const alert2 = that.alert();
      return alert2.alert_state === "Inactive" || alert2.alert_state === "Triggered" || alert2.alert_state === "Orphaned" || alert2.alert_state === "Expired";
    });
    that.canPause = ko.computed(function() {
      const alert2 = that.alert();
      return alert2.alert_state === "Active";
    });
    that.canRefresh = ko.computed(function() {
      return !that.canStart() && !that.canPause();
    });
    that.start = function() {
      alertManager.enableAlert(that.alert());
    };
    that.pause = function() {
      alertManager.disableAlert(that.alert());
    };
    that.refresh = async function() {
      const refreshedAlert = await alertManager.retrieveAlert(that.alert());
      that.alert(refreshedAlert);
    };
  }
  function AlertEntryModel(alert) {
    const that = this;
    that.alert = ko.observable(alert || null);
    that.alertType = ko.observable("none");
    that.alertBehavior = ko.observable("terminate");
    that.name = ko.observable(null);
    that.userNotes = ko.observable(null);
    that.createDate = ko.observable(null);
    that.alertSystemKey = ko.observable(null);
    that.conditions = ko.observableArray([]);
    that.publishers = ko.observableArray([]);
    that.schedules = ko.observableArray([]);
    that.processing = ko.observable(false);
    that.error = ko.observable(null);
    that.alertBehaviors = ko.observable(["continue", "continue_daily", "schedule", "schedule_once", "terminate"]);
    that.alertTypes = ko.observable(["none", "news", "price", "calendar", "match"]);
    that.showSchedules = ko.computed(function() {
      const ab = that.alertBehavior();
      return ab === "schedule" || ab === "schedule_once";
    });
    that.clearAlert = function() {
      that.alert(null);
      that.alertType("none");
      that.alertBehavior("terminate");
      that.name(null);
      that.userNotes(null);
      that.createDate(null);
      that.alertSystemKey(null);
      that.conditions([]);
      that.publishers([]);
      that.schedules([]);
      that.processing(false);
      that.error(null);
    };
    that.createAlert = async function() {
      that.processing(true);
      that.error(null);
      let alertType = that.alertType();
      if (alertType === "none") {
        alertType = null;
      }
      let alertBehavior2 = that.alertBehavior();
      if (alertType === "news" && alertBehavior2 === "automatic") {
        alertBehavior2 = null;
      }
      if (alertBehavior2 === "automatic") {
        alertBehavior2 = "terminate";
      }
      let schedules;
      if (that.showSchedules()) {
        schedules = _.map(that.schedules(), function(schedule) {
          return {
            time: schedule.time(),
            day: schedule.day(),
            timezone: schedule.timezone()
          };
        });
      } else {
        schedules = [];
      }
      const alert2 = {
        alert_type: alertType,
        user_notes: that.userNotes() || null,
        user_id: currentUserId,
        alert_system: currentSystem,
        conditions: _.map(that.conditions(), function(condition) {
          const property = condition.property();
          const operator = condition.operator();
          let operand = condition.operand();
          if (operator.operand_literal) {
            operand = condition.operand();
            if (operator.operand_type === "Array" && _.isString(operand)) {
              operand = _.map(operand.split(","), function(item) {
                return _.trim(item);
              });
            }
            if (property.type === "percent") {
              operand = parseFloat(operand) / 100;
              operand = operand.toString();
            }
          }
          const conditionData = {
            property: {
              property_id: property.property_id,
              target: {
                identifier: condition.targetIdentifier()
              }
            },
            operator: {
              operator_id: operator.operator_id,
              operand
            }
          };
          const modifiers2 = _.filter(condition.modifiers(), function(modifier) {
            return modifier.modifier() !== null;
          });
          if (_.isArray(modifiers2) && modifiers2.length > 0) {
            conditionData.operator.modifiers = _.map(modifiers2, function(modifier) {
              let value = modifier.value();
              const m = modifier.modifier();
              if (m.type === "percent") {
                value = parseFloat(value) / 100;
                value = value.toString();
              }
              return {
                modifier_id: m.modifier_id,
                value
              };
            });
          }
          const qualifiers = condition.qualifiers();
          if (qualifiers.length > 0) {
            conditionData.property.target.qualifiers = _.map(qualifiers, function(qualifier) {
              return qualifier.qualifierValue();
            });
          }
          return conditionData;
        }),
        publishers: _.map(that.publishers(), function(publisher) {
          return {
            type: {
              publisher_type_id: publisher.publisherType().publisher_type_id
            },
            use_default_recipient: publisher.useDefaultRecipient(),
            recipient: publisher.recipient(),
            format: publisher.format()
          };
        }),
        schedules
      };
      const name = that.name();
      if (_.isString(name) && name.length !== 0) {
        alert2.name = name;
      }
      const alertSystemKey = that.alertSystemKey();
      if (_.isString(alertSystemKey) && alertSystemKey !== 0) {
        alert2.alert_system_key = alertSystemKey;
      }
      if (alertBehavior2 !== null) {
        alert2.alert_behavior = alertBehavior2;
      }
      try {
        const symbolConditions = that.conditions().filter((condition) => condition.property().target.type === "symbol");
        await Promise.all(symbolConditions.map(async (condition) => {
          const translatedSymbol = await alertManager.checkSymbol(condition.targetIdentifier(), currentSystem);
          const userSymbol = condition.targetIdentifier();
          if (userSymbol !== translatedSymbol) {
            alert2.conditions.forEach((candidate) => {
              if (candidate.property.target.identifier === userSymbol) {
                candidate.property.target.identifier = translatedSymbol;
              }
            });
          }
        }));
        that.alert(await alertManager.createAlert(alert2));
      } catch (e) {
        that.error(e);
      } finally {
        that.processing(false);
      }
    };
    that.selectAlertType = function(alertType) {
      that.alertType(alertType);
    };
    that.selectAlertBehavior = function(alertBehavior2) {
      that.alertBehavior(alertBehavior2);
    };
    that.addCondition = function(conditionToAdd) {
      that.conditions.push(new AlertConditionModel(that.ready, conditionToAdd || null));
    };
    that.removeCondition = function(conditionToRemove) {
      that.conditions.remove(conditionToRemove);
    };
    that.addPublisher = function(publisherToAdd) {
      that.publishers.push(new AlertPublisherModel(that.ready, publisherToAdd || null));
    };
    that.removePublisher = function(publisherToRemove) {
      that.publishers.remove(publisherToRemove);
    };
    that.addSchedule = function(scheduleToAdd) {
      that.schedules.push(new AlertScheduleModel(that.ready, scheduleToAdd || null));
    };
    that.removeSchedule = function(scheduleToRemove) {
      that.schedules.remove(scheduleToRemove);
    };
    that.complete = ko.computed(function() {
      return _.isObject(that.alert());
    });
    that.ready = ko.computed(function() {
      return !that.complete() && !that.processing();
    });
    that.canSave = ko.computed(function() {
      return that.ready();
    });
    if (_.isObject(alert)) {
      that.name(alert.name);
      var alertBehavior = alert.alert_behavior || "terminate";
      that.alertBehavior(alertBehavior);
      if (_.isString(alert.user_notes)) {
        that.userNotes(alert.user_notes);
      }
      if (_.isString(alert.alert_system_key)) {
        that.alertSystemKey(alert.alert_system_key);
      }
      that.alertType(alert.alert_type || "none");
      that.createDate(new Date(parseInt(alert.create_date)));
      _.forEach(alert.conditions, function(condition) {
        that.addCondition(condition);
      });
      _.forEach(alert.publishers, function(publisher) {
        that.addPublisher(publisher);
      });
      _.forEach(alert.schedules, function(schedule) {
        that.addSchedule(schedule);
      });
    }
  }
  function AlertScheduleModel(ready, schedule) {
    const that = this;
    that.time = ko.observable(null);
    that.day = ko.observable("Monday");
    that.days = ko.observable(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]);
    that.timezones = ko.observable(getTimezones());
    that.timezone = ko.observable(guessTimezone());
    that.selectDay = function(day) {
      that.day(day);
    };
    that.selectTimezone = function(timezone) {
      that.timezone(timezone);
    };
    that.ready = ready;
    if (_.isObject(schedule)) {
      that.time(schedule.time);
      that.day(schedule.day);
      that.timezone(schedule.timezone);
    }
  }
  function AlertConditionModel(ready, condition) {
    const that = this;
    that.target = ko.observable(null);
    that.targetIdentifier = ko.observable(null);
    that.properties = ko.observableArray([]);
    that.property = ko.observable(null);
    that.operator = ko.observable(null);
    that.operand = ko.observable(null);
    that.modifiers = ko.observableArray([]);
    that.ready = ready;
    that.targets = ko.computed(function() {
      return targets();
    });
    that.operators = ko.computed(function() {
      const p2 = that.property();
      const o = operators() || [];
      let returnRef;
      if (p2) {
        returnRef = utilities.getOperatorsForProperty(o, p2);
      } else {
        returnRef = [];
      }
      that.operator(_.first(returnRef) || null);
      return returnRef;
    });
    that.qualifiers = ko.computed(function() {
      const target = that.target();
      let returnRef;
      if (target) {
        return _.map(target.qualifier_descriptions || [], function(description, index) {
          let value;
          if (_.isObject(condition) && _.isArray(condition.property.target.qualifiers)) {
            value = condition.property.target.qualifiers[index];
          } else {
            value = null;
          }
          return new AlertTargetQualifierModel(ready, description, value);
        });
      } else {
        returnRef = [];
      }
      return returnRef;
    });
    that.propertyTree = ko.computed(function() {
      const target = that.target();
      let targetProperties;
      if (target) {
        targetProperties = utilities.getPropertiesForTarget(properties(), that.target());
      } else {
        targetProperties = [];
      }
      return utilities.getPropertyTree(targetProperties, true);
    });
    that.selectTarget = function(target) {
      that.target(target);
      that.properties([]);
      that.properties.push(new AlertConditionTreeModel(that, that.propertyTree(), "Property", 0));
      that.property(null);
      that.operator(null);
    };
    that.selectPropertyTree = function(tree, index) {
      if (tree.items) {
        const next = index + 1;
        that.properties.splice(next);
        that.properties.push(new AlertConditionTreeModel(that, tree.items, "Property", next));
        that.property(null);
        that.operand(null);
      } else {
        that.property(tree.item);
        that.selectOperator(that.operator());
      }
    };
    that.selectOperator = function(operator) {
      that.operator(operator);
      that.operand(_.first(that.operator().operand_options) || null);
      that.modifiers([]);
      if (operator.modifiers.length !== 0) {
        const all3 = modifiers();
        let eligible;
        if (all3.length > 0 && operator.modifiers.length > 0) {
          eligible = _.filter(all3, function(x) {
            return _.some(operator.modifiers, function(e) {
              return x.modifier_id === e;
            });
          });
        } else {
          eligible = [];
        }
        that.modifiers.push(new AlertConditionModifierModel(that, eligible));
      }
    };
    that.selectOperand = function(operand2) {
      that.operand(operand2);
    };
    if (_.isObject(condition)) {
      that.target(_.find(targets(), function(target) {
        return target.target_id === condition.property.target.target_id;
      }));
      that.property(_.find(properties(), function(property) {
        return property.property_id === condition.property.property_id;
      }));
      that.operator(_.find(operators(), function(operator) {
        return operator.operator_id === condition.operator.operator_id;
      }));
      that.targetIdentifier(condition.property.target.identifier);
      var operand = condition.operator.operand_display || condition.operator.operand;
      if (_.isArray(operand)) {
        operand = operand.join(",");
      }
      var p = that.property();
      if (p && p.type === "percent") {
        operand = parseFloat(operand) * 100;
      }
      that.operand(operand);
      _.forEach(condition.operator.modifiers || [], function(modifier) {
        that.modifiers.push(new AlertConditionModifierModel(that, [modifier], modifier));
      });
      const getNode = function(items, description) {
        return _.find(items, function(item) {
          return item.description === description;
        });
      };
      let node = { items: that.propertyTree() };
      const descriptionPath = [].concat(condition.property.category || []).concat(condition.property.description);
      for (let i = 0; i < descriptionPath.length; i++) {
        const n = getNode(node.items, descriptionPath[i]);
        that.properties.push(new AlertConditionTreeModel(that, node.items, "Property", i, n));
        node = n;
      }
    } else {
      that.selectTarget(_.first(that.targets()));
    }
  }
  function AlertConditionModifierModel(parent, eligible, m) {
    const that = this;
    that.parent = parent;
    that.modifiers = ko.observable(eligible);
    that.modifier = ko.observable(null);
    that.value = ko.observable(null);
    if (eligible.length > 0) {
      that.modifier(eligible[0]);
    }
    that.selectModifier = function(modifier) {
      that.modifier(modifier);
    };
    that.modifierDisplay = ko.computed(function() {
      const modifier = that.modifier();
      let returnRef;
      if (modifier) {
        returnRef = modifier.display;
      } else {
        returnRef = "--none--";
      }
      return returnRef;
    });
    that.showValue = ko.computed(function() {
      const modifier = that.modifier();
      return modifier !== null;
    });
    that.showPercent = ko.computed(function() {
      const modifier = that.modifier();
      return modifier !== null && modifier.type === "percent";
    });
    if (_.isObject(m) && m.value) {
      let v = m.value;
      if (m.type === "percent") {
        v = parseFloat(v) * 100;
      }
      that.modifier(m);
      that.value(v);
    }
  }
  function AlertTargetQualifierModel(ready, description, value) {
    const that = this;
    that.ready = ready;
    that.qualifierDescription = ko.observable(description);
    that.qualifierValue = ko.observable(value || null);
  }
  function AlertConditionTreeModel(parent, tree, description, index, node) {
    const that = this;
    that.parent = parent;
    that.tree = ko.observable(tree);
    that.node = ko.observable(node || null);
    that.description = ko.computed(function() {
      const property = that.node();
      let returnRef;
      if (property) {
        returnRef = property.description;
      } else {
        returnRef = "Select " + description;
      }
      return returnRef;
    });
    that.selectTree = function(node2) {
      that.node(node2);
      that.parent.selectPropertyTree(node2, index);
    };
    that.showOperator = ko.computed(function() {
      const node2 = that.node();
      const property = that.parent.property();
      const operator = that.parent.operator();
      return _.isObject(node2) && _.isObject(node2.item) && node2.item === property && _.isObject(operator);
    });
    that.showOperandOptions = ko.computed(function() {
      const operator = that.parent.operator();
      return _.isObject(operator) && operator.operator_type === "binary" && !!!operator.operand_assumed && _.isArray(operator.operand_options) && operator.operand_options.length > 0;
    });
    that.showOperandInput = ko.computed(function() {
      const operator = that.parent.operator();
      return _.isObject(operator) && operator.operator_type === "binary" && !!!operator.operand_assumed && !(_.isArray(operator.operand_options) && operator.operand_options.length > 0);
    });
    that.hideOperand = ko.computed(function() {
      return !that.showOperandOptions() && !that.showOperandInput();
    });
    that.showModifiers = ko.computed(function() {
      const node2 = that.node();
      const property = that.parent.property();
      const operator = that.parent.operator();
      return _.isObject(node2) && _.isObject(node2.item) && node2.item === property && _.isObject(operator) && operator.modifiers.length > 0;
    });
    that.showPercent = ko.computed(function() {
      const property = that.parent.property();
      return property !== null && property.type === "percent";
    });
  }
  function AlertPublisherModel(ready, publisher) {
    const that = this;
    that.publisherTypes = publisherTypes;
    that.publisherType = ko.observable(_.first(that.publisherTypes()));
    that.useDefaultRecipient = ko.observable(false);
    that.recipient = ko.observable();
    that.format = ko.observable();
    that.ready = ready;
    that.selectPublisherType = function(publisherType) {
      that.publisherType(publisherType);
    };
    that.toggleDefaultRecipient = function() {
      if (!ready() || !_.isString(that.publisherType().default_recipient)) {
        return;
      }
      that.useDefaultRecipient(!that.useDefaultRecipient());
      if (that.useDefaultRecipient()) {
        that.recipient(that.publisherType().default_recipient);
      } else {
        that.recipient("");
      }
    };
    that.recipientReady = ko.computed(function() {
      const ready2 = that.ready();
      const useDefaultRecipient = that.useDefaultRecipient();
      return ready2 && !useDefaultRecipient;
    });
    if (_.isObject(publisher)) {
      that.publisherType(_.find(publisherTypes(), function(candidate) {
        return candidate.publisher_type_id === publisher.type.publisher_type_id;
      }));
      that.useDefaultRecipient(publisher.use_default_recipient);
      that.recipient(publisher.recipient);
      that.format(publisher.format);
    }
  }
  function AlertPublisherTypeDefaultsModel(publisherTypeDefaults) {
    const that = this;
    that.processing = ko.observable(false);
    that.ready = ko.computed(function() {
      return !that.processing();
    });
    that.publisherTypeDefaults = ko.observable(_.map(publisherTypeDefaults, function(publisherTypeDefault) {
      return new AlertPublisherTypeDefaultModel(publisherTypeDefault, that.ready);
    }));
    that.savePreferences = async function() {
      const defaultPublisherTypes = that.publisherTypeDefaults();
      if (defaultPublisherTypes.length === 0) {
        return;
      }
      that.processing(true);
      try {
        await Promise.all(defaultPublisherTypes.map(async (defaultPublisherType) => {
          if (!_.isString(defaultPublisherType.defaultRecipient())) {
            return;
          }
          const activeAlertTypes = [];
          if (defaultPublisherType.priceActive()) {
            activeAlertTypes.push("price");
          }
          if (defaultPublisherType.newsActive()) {
            activeAlertTypes.push("news");
          }
          if (defaultPublisherType.calendarActive()) {
            activeAlertTypes.push("calendar");
          }
          if (defaultPublisherType.matchActive()) {
            activeAlertTypes.push("match");
          }
          const ptd = {
            publisher_type_id: defaultPublisherType.publisherTypeId(),
            alert_system: currentSystem,
            user_id: currentUserId,
            default_recipient: defaultPublisherType.defaultRecipient(),
            allow_window_timezone: defaultPublisherType.allowTimezone() || null,
            allow_window_start: defaultPublisherType.allowStartTime() || null,
            allow_window_end: defaultPublisherType.allowEndTime() || null,
            active_alert_types: activeAlertTypes
          };
          if (ptd.default_recipient) {
            await alertManager.assignPublisherTypeDefault(ptd);
          } else {
            await alertManager.deletePublisherTypeDefault(ptd);
          }
        }));
        const saved = await alertManager.getPublisherTypeDefaults({ user_id: currentUserId, alert_system: currentSystem });
        _.forEach(saved, function(s) {
          _.forEach(that.publisherTypeDefaults(), function(m) {
            if (s.publisher_type_id === m.publisherTypeId()) {
              m.update(s);
            }
          });
        });
      } finally {
        that.processing(false);
      }
    };
  }
  function AlertPublisherTypeDefaultModel(publisherTypeDefault, ready) {
    const that = this;
    that.publisherTypeId = ko.observable(publisherTypeDefault.publisher_type_id);
    that.transport = ko.observable(publisherTypeDefault.transport);
    that.provider = ko.observable(publisherTypeDefault.provider);
    that.defaultRecipient = ko.observable();
    that.allowTimezone = ko.observable();
    that.allowStartTime = ko.observable();
    that.allowEndTime = ko.observable();
    that.priceActive = ko.observable();
    that.newsActive = ko.observable();
    that.calendarActive = ko.observable();
    that.matchActive = ko.observable();
    that.update = function(ptd) {
      that.defaultRecipient(ptd.default_recipient);
      that.allowTimezone(ptd.allow_window_timezone || guessTimezone());
      that.allowStartTime(ptd.allow_window_start);
      that.allowEndTime(ptd.allow_window_end);
      that.priceActive(_.includes(ptd.active_alert_types, "price"));
      that.newsActive(_.includes(ptd.active_alert_types, "news"));
      that.calendarActive(_.includes(ptd.active_alert_types, "calendar"));
      that.matchActive(_.includes(ptd.active_alert_types, "match"));
    };
    that.selectTimezone = function(timezone) {
      that.allowTimezone(timezone);
    };
    that.ready = ready;
    that.timezones = ko.observable(getTimezones());
    that.update(publisherTypeDefault);
  }
  function MarketDataConfigurationModel(mdc) {
    const that = this;
    that.processing = ko.observable(false);
    that.ready = ko.computed(function() {
      return !that.processing();
    });
    that.userId = ko.observable(currentUserId);
    that.systemId = ko.observable(currentSystem);
    that.marketDataId = ko.observable(null);
    that.savePreferences = async function() {
      that.processing(true);
      try {
        const configuration = await alertManager.assignMarketDataConfiguration({ user_id: currentUserId, alert_system: currentSystem, market_data_id: that.marketDataId() });
        marketDataConfiguration(configuration);
      } finally {
        that.processing(false);
      }
    };
    if (mdc && mdc.market_data_id) {
      that.marketDataId(mdc.market_data_id);
    }
  }
  var reset = async function(host, system, userId, mode) {
    ko.cleanNode($("body")[0]);
    let port;
    let secure;
    if (host && host === "localhost") {
      port = 3010;
      secure = false;
    } else {
      port = 443;
      secure = true;
    }
    let adapterClazz;
    if (mode === "socket.io") {
      adapterClazz = AdapterForSocketIo;
    } else {
      adapterClazz = AdapterForHttp;
    }
    if (host) {
      alertManager = new AlertManager(host, port, secure, adapterClazz);
    } else {
      alertManager = null;
    }
    const pageModel = new PageModel(host, system, userId);
    if (mode) {
      pageModel.mode(mode);
    }
    if (alertManager) {
      pageModel.connecting(true);
      let environment;
      const regex = /tgam/i;
      if (regex.test(host)) {
        environment = "tgam_stage";
      } else if (host === "localhost") {
        environment = "dev";
      } else {
        environment = "demo";
      }
      const jwtGenerator = getJwtGenerator(userId, system, environment);
      const jwtProvider = new JwtProvider(jwtGenerator, 6e4);
      const query = { user_id: userId, alert_system: system };
      alertManager.subscribeConnectionStatus(function(status) {
        console.log("Connection status changed to [", status, "]");
      });
      try {
        await alertManager.connect(jwtProvider);
        if (!(system === "barchart.com" || system === "grains.com" || system === "webstation.barchart.com" || system === "gos.agricharts.com" || system === "gbemembers.com" || system === "cmdtymarketplace.com" || system === "theglobeandmail.com")) {
          throw "Invalid system, please re-enter...";
        }
        if (!userId) {
          throw "Invalid user, please re-enter...";
        }
        alertManager.subscribeAlerts(
          { user_id: userId, alert_system: system },
          function(changedAlert) {
            pageModel.handleAlertChange(changedAlert);
          },
          function(deletedAlert) {
            pageModel.handleAlertDelete(deletedAlert);
          },
          function(createdAlert) {
            pageModel.handleAlertCreate(createdAlert);
          },
          function(triggeredAlert) {
            pageModel.handleAlertTrigger(triggeredAlert);
          }
        );
        alertManager.subscribeTemplates(
          { user_id: userId, alert_system: system },
          function(changedTemplate) {
            pageModel.handleTemplateChange(changedTemplate);
          },
          function(deletedTemplate) {
            pageModel.handleTemplateDelete(deletedTemplate);
          },
          function(createdTemplate) {
            pageModel.handleTemplateCreate(createdTemplate);
          }
        );
        alertManager.subscribeTriggers(
          { user_id: userId, alert_system: system, trigger_date: getDateBackwards(7).getTime() },
          function(changedTriggers) {
            pageModel.handleTriggersChange(changedTriggers);
          },
          function(deletedTriggers) {
            pageModel.handleTriggersDelete(deletedTriggers);
          },
          function(createdTriggers) {
            pageModel.handleTriggersCreate(createdTriggers);
          }
        );
        const [user, version2, availableTargets, availableProperties, availableOperators, availableModifiers, defaults2, configuration] = await Promise.all([
          alertManager.getUser(),
          alertManager.getServerVersion(),
          alertManager.getTargets(),
          alertManager.getProperties(),
          alertManager.getOperators(),
          alertManager.getModifiers(),
          alertManager.getPublisherTypeDefaults(query),
          alertManager.getMarketDataConfiguration(query)
        ]);
        if (user.user_id && user.alert_system) {
          pageModel.authenticatedUser(`${user.user_id}@${user.alert_system}`);
        }
        pageModel.version({ api: version2.semver, sdk: AlertManager.version });
        targets(availableTargets);
        properties(availableProperties);
        availableOperators.forEach((item) => {
          item.display.compound = item.display.short;
          if (item.operator_type === "binary") {
            if (item.operand_literal) {
              item.display.compound = item.display.compound + " [ value ]";
            } else {
              item.display.compound = item.display.compound + " [ field ]";
            }
          }
        });
        operators(availableOperators);
        modifiers(availableModifiers);
        publisherTypes(defaults2);
        marketDataConfiguration(configuration);
        pageModel.connected(true);
        pageModel.changeToGrid();
      } catch (e) {
        console.log(e);
        alertManager.dispose();
        alertManager = null;
        pageModel.connected(false);
        pageModel.activeTemplate("alert-disconnected");
        if (typeof e === "string") {
          pageModel.message(e);
        } else {
          pageModel.message("Unable to connect. Try again...");
        }
      } finally {
        pageModel.connecting(false);
      }
    }
    ko.applyBindings(pageModel, $("body")[0]);
  };
  var triggersOrderOptions = {
    BY_ALERT: "Order by Alert",
    BY_DATE: "Order by Date"
  };
  var comparatorForAlerts = ComparatorBuilder.startWith((modelA, modelB) => compareDates(modelB.createDate(), modelA.createDate())).toComparator();
  var comparatorForTriggersByAlert = ComparatorBuilder.startWith((modelA, modelB) => compareStrings(modelA.trigger().alert_id, modelB.trigger().alert_id)).thenBy((modelA, modelB) => compareDates(modelB.date(), modelA.date())).toComparator();
  var comparatorForTriggersByDate = ComparatorBuilder.startWith((modelA, modelB) => compareDates(modelB.date(), modelA.date())).toComparator();
  var getDateBackwards = function(days) {
    const now = /* @__PURE__ */ new Date();
    const past = now.getDate() - days;
    now.setDate(past);
    return now;
  };
  $(document).ready(function() {
    reset(null, null, null, null);
  });
})();
/*! Bundled license information:

engine.io-parser/lib/utf8.js:
  (*! https://mths.be/utf8js v2.1.2 by @mathias *)
*/
