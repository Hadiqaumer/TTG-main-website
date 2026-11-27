// lib/vendor.js – Third-party runtime used by the whole site (React, router, animation, forms, icons, UI primitives).
function oN(e, t) {
  for (var s = 0; s < t.length; s++) {
    const i = t[s];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const r in i) if (r !== "default" && !(r in e)) {
        const l = Object.getOwnPropertyDescriptor(i, r);
        l && Object.defineProperty(e, r, l.get ? l : { enumerable: true, get: () => i[r] });
      }
    }
  }
  return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }));
}
(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) i(r);
  new MutationObserver((r) => {
    for (const l of r) if (l.type === "childList") for (const u of l.addedNodes) u.tagName === "LINK" && u.rel === "modulepreload" && i(u);
  }).observe(document, { childList: true, subtree: true });
  function s(r) {
    const l = {};
    return r.integrity && (l.integrity = r.integrity), r.referrerPolicy && (l.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? l.credentials = "include" : r.crossOrigin === "anonymous" ? l.credentials = "omit" : l.credentials = "same-origin", l;
  }
  function i(r) {
    if (r.ep) return;
    r.ep = true;
    const l = s(r);
    fetch(r.href, l);
  }
})();
function lw(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var sh = { exports: {} }, So = {};
var W0;
function lN() {
  if (W0) return So;
  W0 = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), t = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(i, r, l) {
    var u = null;
    if (l !== void 0 && (u = "" + l), r.key !== void 0 && (u = "" + r.key), "key" in r) {
      l = {};
      for (var d in r) d !== "key" && (l[d] = r[d]);
    } else l = r;
    return r = l.ref, { $$typeof: e, type: i, key: u, ref: r !== void 0 ? r : null, props: l };
  }
  return So.Fragment = t, So.jsx = s, So.jsxs = s, So;
}
var J0;
function cN() {
  return J0 || (J0 = 1, sh.exports = lN()), sh.exports;
}
var p = cN(), ih = { exports: {} }, To = {}, ah = { exports: {} }, rh = {};
var ex;
function uN() {
  return ex || (ex = 1, (function(e) {
    function t(V, I) {
      var L = V.length;
      V.push(I);
      e: for (; 0 < L; ) {
        var te = L - 1 >>> 1, N = V[te];
        if (0 < r(N, I)) V[te] = I, V[L] = N, L = te;
        else break e;
      }
    }
    function s(V) {
      return V.length === 0 ? null : V[0];
    }
    function i(V) {
      if (V.length === 0) return null;
      var I = V[0], L = V.pop();
      if (L !== I) {
        V[0] = L;
        e: for (var te = 0, N = V.length, ee = N >>> 1; te < ee; ) {
          var de = 2 * (te + 1) - 1, ue = V[de], we = de + 1, Ne = V[we];
          if (0 > r(ue, L)) we < N && 0 > r(Ne, ue) ? (V[te] = Ne, V[we] = L, te = we) : (V[te] = ue, V[de] = L, te = de);
          else if (we < N && 0 > r(Ne, L)) V[te] = Ne, V[we] = L, te = we;
          else break e;
        }
      }
      return I;
    }
    function r(V, I) {
      var L = V.sortIndex - I.sortIndex;
      return L !== 0 ? L : V.id - I.id;
    }
    if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var l = performance;
      e.unstable_now = function() {
        return l.now();
      };
    } else {
      var u = Date, d = u.now();
      e.unstable_now = function() {
        return u.now() - d;
      };
    }
    var f = [], m = [], y = 1, v = null, b = 3, x = false, T = false, S = false, C = false, _ = typeof setTimeout == "function" ? setTimeout : null, M = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function P(V) {
      for (var I = s(m); I !== null; ) {
        if (I.callback === null) i(m);
        else if (I.startTime <= V) i(m), I.sortIndex = I.expirationTime, t(f, I);
        else break;
        I = s(m);
      }
    }
    function O(V) {
      if (S = false, P(V), !T) if (s(f) !== null) T = true, B || (B = true, Q());
      else {
        var I = s(m);
        I !== null && re(O, I.startTime - V);
      }
    }
    var B = false, H = -1, k = 5, J = -1;
    function G() {
      return C ? true : !(e.unstable_now() - J < k);
    }
    function K() {
      if (C = false, B) {
        var V = e.unstable_now();
        J = V;
        var I = true;
        try {
          e: {
            T = false, S && (S = false, M(H), H = -1), x = true;
            var L = b;
            try {
              t: {
                for (P(V), v = s(f); v !== null && !(v.expirationTime > V && G()); ) {
                  var te = v.callback;
                  if (typeof te == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var N = te(v.expirationTime <= V);
                    if (V = e.unstable_now(), typeof N == "function") {
                      v.callback = N, P(V), I = true;
                      break t;
                    }
                    v === s(f) && i(f), P(V);
                  } else i(f);
                  v = s(f);
                }
                if (v !== null) I = true;
                else {
                  var ee = s(m);
                  ee !== null && re(O, ee.startTime - V), I = false;
                }
              }
              break e;
            } finally {
              v = null, b = L, x = false;
            }
            I = void 0;
          }
        } finally {
          I ? Q() : B = false;
        }
      }
    }
    var Q;
    if (typeof j == "function") Q = function() {
      j(K);
    };
    else if (typeof MessageChannel < "u") {
      var ae = new MessageChannel(), W = ae.port2;
      ae.port1.onmessage = K, Q = function() {
        W.postMessage(null);
      };
    } else Q = function() {
      _(K, 0);
    };
    function re(V, I) {
      H = _(function() {
        V(e.unstable_now());
      }, I);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(V) {
      V.callback = null;
    }, e.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : k = 0 < V ? Math.floor(1e3 / V) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, e.unstable_next = function(V) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = b;
      }
      var L = b;
      b = I;
      try {
        return V();
      } finally {
        b = L;
      }
    }, e.unstable_requestPaint = function() {
      C = true;
    }, e.unstable_runWithPriority = function(V, I) {
      switch (V) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          V = 3;
      }
      var L = b;
      b = V;
      try {
        return I();
      } finally {
        b = L;
      }
    }, e.unstable_scheduleCallback = function(V, I, L) {
      var te = e.unstable_now();
      switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? te + L : te) : L = te, V) {
        case 1:
          var N = -1;
          break;
        case 2:
          N = 250;
          break;
        case 5:
          N = 1073741823;
          break;
        case 4:
          N = 1e4;
          break;
        default:
          N = 5e3;
      }
      return N = L + N, V = { id: y++, callback: I, priorityLevel: V, startTime: L, expirationTime: N, sortIndex: -1 }, L > te ? (V.sortIndex = L, t(m, V), s(f) === null && V === s(m) && (S ? (M(H), H = -1) : S = true, re(O, L - te))) : (V.sortIndex = N, t(f, V), T || x || (T = true, B || (B = true, Q()))), V;
    }, e.unstable_shouldYield = G, e.unstable_wrapCallback = function(V) {
      var I = b;
      return function() {
        var L = b;
        b = I;
        try {
          return V.apply(this, arguments);
        } finally {
          b = L;
        }
      };
    };
  })(rh)), rh;
}
var tx;
function dN() {
  return tx || (tx = 1, ah.exports = uN()), ah.exports;
}
var oh = { exports: {} }, De = {};
var nx;
function fN() {
  if (nx) return De;
  nx = 1;
  var e = /* @__PURE__ */ Symbol.for("react.transitional.element"), t = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), i = /* @__PURE__ */ Symbol.for("react.strict_mode"), r = /* @__PURE__ */ Symbol.for("react.profiler"), l = /* @__PURE__ */ Symbol.for("react.consumer"), u = /* @__PURE__ */ Symbol.for("react.context"), d = /* @__PURE__ */ Symbol.for("react.forward_ref"), f = /* @__PURE__ */ Symbol.for("react.suspense"), m = /* @__PURE__ */ Symbol.for("react.memo"), y = /* @__PURE__ */ Symbol.for("react.lazy"), v = Symbol.iterator;
  function b(N) {
    return N === null || typeof N != "object" ? null : (N = v && N[v] || N["@@iterator"], typeof N == "function" ? N : null);
  }
  var x = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, T = Object.assign, S = {};
  function C(N, ee, de) {
    this.props = N, this.context = ee, this.refs = S, this.updater = de || x;
  }
  C.prototype.isReactComponent = {}, C.prototype.setState = function(N, ee) {
    if (typeof N != "object" && typeof N != "function" && N != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, N, ee, "setState");
  }, C.prototype.forceUpdate = function(N) {
    this.updater.enqueueForceUpdate(this, N, "forceUpdate");
  };
  function _() {
  }
  _.prototype = C.prototype;
  function M(N, ee, de) {
    this.props = N, this.context = ee, this.refs = S, this.updater = de || x;
  }
  var j = M.prototype = new _();
  j.constructor = M, T(j, C.prototype), j.isPureReactComponent = true;
  var P = Array.isArray, O = { H: null, A: null, T: null, S: null, V: null }, B = Object.prototype.hasOwnProperty;
  function H(N, ee, de, ue, we, Ne) {
    return de = Ne.ref, { $$typeof: e, type: N, key: ee, ref: de !== void 0 ? de : null, props: Ne };
  }
  function k(N, ee) {
    return H(N.type, ee, void 0, void 0, void 0, N.props);
  }
  function J(N) {
    return typeof N == "object" && N !== null && N.$$typeof === e;
  }
  function G(N) {
    var ee = { "=": "=0", ":": "=2" };
    return "$" + N.replace(/[=:]/g, function(de) {
      return ee[de];
    });
  }
  var K = /\/+/g;
  function Q(N, ee) {
    return typeof N == "object" && N !== null && N.key != null ? G("" + N.key) : ee.toString(36);
  }
  function ae() {
  }
  function W(N) {
    switch (N.status) {
      case "fulfilled":
        return N.value;
      case "rejected":
        throw N.reason;
      default:
        switch (typeof N.status == "string" ? N.then(ae, ae) : (N.status = "pending", N.then(function(ee) {
          N.status === "pending" && (N.status = "fulfilled", N.value = ee);
        }, function(ee) {
          N.status === "pending" && (N.status = "rejected", N.reason = ee);
        })), N.status) {
          case "fulfilled":
            return N.value;
          case "rejected":
            throw N.reason;
        }
    }
    throw N;
  }
  function re(N, ee, de, ue, we) {
    var Ne = typeof N;
    (Ne === "undefined" || Ne === "boolean") && (N = null);
    var pe = false;
    if (N === null) pe = true;
    else switch (Ne) {
      case "bigint":
      case "string":
      case "number":
        pe = true;
        break;
      case "object":
        switch (N.$$typeof) {
          case e:
          case t:
            pe = true;
            break;
          case y:
            return pe = N._init, re(pe(N._payload), ee, de, ue, we);
        }
    }
    if (pe) return we = we(N), pe = ue === "" ? "." + Q(N, 0) : ue, P(we) ? (de = "", pe != null && (de = pe.replace(K, "$&/") + "/"), re(we, ee, de, "", function(Ze) {
      return Ze;
    })) : we != null && (J(we) && (we = k(we, de + (we.key == null || N && N.key === we.key ? "" : ("" + we.key).replace(K, "$&/") + "/") + pe)), ee.push(we)), 1;
    pe = 0;
    var it = ue === "" ? "." : ue + ":";
    if (P(N)) for (var Fe = 0; Fe < N.length; Fe++) ue = N[Fe], Ne = it + Q(ue, Fe), pe += re(ue, ee, de, Ne, we);
    else if (Fe = b(N), typeof Fe == "function") for (N = Fe.call(N), Fe = 0; !(ue = N.next()).done; ) ue = ue.value, Ne = it + Q(ue, Fe++), pe += re(ue, ee, de, Ne, we);
    else if (Ne === "object") {
      if (typeof N.then == "function") return re(W(N), ee, de, ue, we);
      throw ee = String(N), Error("Objects are not valid as a React child (found: " + (ee === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : ee) + "). If you meant to render a collection of children, use an array instead.");
    }
    return pe;
  }
  function V(N, ee, de) {
    if (N == null) return N;
    var ue = [], we = 0;
    return re(N, ue, "", "", function(Ne) {
      return ee.call(de, Ne, we++);
    }), ue;
  }
  function I(N) {
    if (N._status === -1) {
      var ee = N._result;
      ee = ee(), ee.then(function(de) {
        (N._status === 0 || N._status === -1) && (N._status = 1, N._result = de);
      }, function(de) {
        (N._status === 0 || N._status === -1) && (N._status = 2, N._result = de);
      }), N._status === -1 && (N._status = 0, N._result = ee);
    }
    if (N._status === 1) return N._result.default;
    throw N._result;
  }
  var L = typeof reportError == "function" ? reportError : function(N) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var ee = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N), error: N });
      if (!window.dispatchEvent(ee)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", N);
      return;
    }
    console.error(N);
  };
  function te() {
  }
  return De.Children = { map: V, forEach: function(N, ee, de) {
    V(N, function() {
      ee.apply(this, arguments);
    }, de);
  }, count: function(N) {
    var ee = 0;
    return V(N, function() {
      ee++;
    }), ee;
  }, toArray: function(N) {
    return V(N, function(ee) {
      return ee;
    }) || [];
  }, only: function(N) {
    if (!J(N)) throw Error("React.Children.only expected to receive a single React element child.");
    return N;
  } }, De.Component = C, De.Fragment = s, De.Profiler = r, De.PureComponent = M, De.StrictMode = i, De.Suspense = f, De.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = O, De.__COMPILER_RUNTIME = { __proto__: null, c: function(N) {
    return O.H.useMemoCache(N);
  } }, De.cache = function(N) {
    return function() {
      return N.apply(null, arguments);
    };
  }, De.cloneElement = function(N, ee, de) {
    if (N == null) throw Error("The argument must be a React element, but you passed " + N + ".");
    var ue = T({}, N.props), we = N.key, Ne = void 0;
    if (ee != null) for (pe in ee.ref !== void 0 && (Ne = void 0), ee.key !== void 0 && (we = "" + ee.key), ee) !B.call(ee, pe) || pe === "key" || pe === "__self" || pe === "__source" || pe === "ref" && ee.ref === void 0 || (ue[pe] = ee[pe]);
    var pe = arguments.length - 2;
    if (pe === 1) ue.children = de;
    else if (1 < pe) {
      for (var it = Array(pe), Fe = 0; Fe < pe; Fe++) it[Fe] = arguments[Fe + 2];
      ue.children = it;
    }
    return H(N.type, we, void 0, void 0, Ne, ue);
  }, De.createContext = function(N) {
    return N = { $$typeof: u, _currentValue: N, _currentValue2: N, _threadCount: 0, Provider: null, Consumer: null }, N.Provider = N, N.Consumer = { $$typeof: l, _context: N }, N;
  }, De.createElement = function(N, ee, de) {
    var ue, we = {}, Ne = null;
    if (ee != null) for (ue in ee.key !== void 0 && (Ne = "" + ee.key), ee) B.call(ee, ue) && ue !== "key" && ue !== "__self" && ue !== "__source" && (we[ue] = ee[ue]);
    var pe = arguments.length - 2;
    if (pe === 1) we.children = de;
    else if (1 < pe) {
      for (var it = Array(pe), Fe = 0; Fe < pe; Fe++) it[Fe] = arguments[Fe + 2];
      we.children = it;
    }
    if (N && N.defaultProps) for (ue in pe = N.defaultProps, pe) we[ue] === void 0 && (we[ue] = pe[ue]);
    return H(N, Ne, void 0, void 0, null, we);
  }, De.createRef = function() {
    return { current: null };
  }, De.forwardRef = function(N) {
    return { $$typeof: d, render: N };
  }, De.isValidElement = J, De.lazy = function(N) {
    return { $$typeof: y, _payload: { _status: -1, _result: N }, _init: I };
  }, De.memo = function(N, ee) {
    return { $$typeof: m, type: N, compare: ee === void 0 ? null : ee };
  }, De.startTransition = function(N) {
    var ee = O.T, de = {};
    O.T = de;
    try {
      var ue = N(), we = O.S;
      we !== null && we(de, ue), typeof ue == "object" && ue !== null && typeof ue.then == "function" && ue.then(te, L);
    } catch (Ne) {
      L(Ne);
    } finally {
      O.T = ee;
    }
  }, De.unstable_useCacheRefresh = function() {
    return O.H.useCacheRefresh();
  }, De.use = function(N) {
    return O.H.use(N);
  }, De.useActionState = function(N, ee, de) {
    return O.H.useActionState(N, ee, de);
  }, De.useCallback = function(N, ee) {
    return O.H.useCallback(N, ee);
  }, De.useContext = function(N) {
    return O.H.useContext(N);
  }, De.useDebugValue = function() {
  }, De.useDeferredValue = function(N, ee) {
    return O.H.useDeferredValue(N, ee);
  }, De.useEffect = function(N, ee, de) {
    var ue = O.H;
    if (typeof de == "function") throw Error("useEffect CRUD overload is not enabled in this build of React.");
    return ue.useEffect(N, ee);
  }, De.useId = function() {
    return O.H.useId();
  }, De.useImperativeHandle = function(N, ee, de) {
    return O.H.useImperativeHandle(N, ee, de);
  }, De.useInsertionEffect = function(N, ee) {
    return O.H.useInsertionEffect(N, ee);
  }, De.useLayoutEffect = function(N, ee) {
    return O.H.useLayoutEffect(N, ee);
  }, De.useMemo = function(N, ee) {
    return O.H.useMemo(N, ee);
  }, De.useOptimistic = function(N, ee) {
    return O.H.useOptimistic(N, ee);
  }, De.useReducer = function(N, ee, de) {
    return O.H.useReducer(N, ee, de);
  }, De.useRef = function(N) {
    return O.H.useRef(N);
  }, De.useState = function(N) {
    return O.H.useState(N);
  }, De.useSyncExternalStore = function(N, ee, de) {
    return O.H.useSyncExternalStore(N, ee, de);
  }, De.useTransition = function() {
    return O.H.useTransition();
  }, De.version = "19.1.0", De;
}
var sx;
function Su() {
  return sx || (sx = 1, oh.exports = fN()), oh.exports;
}
var lh = { exports: {} }, Ht = {};
var ix;
function hN() {
  if (ix) return Ht;
  ix = 1;
  var e = Su();
  function t(f) {
    var m = "https://react.dev/errors/" + f;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var y = 2; y < arguments.length; y++) m += "&args[]=" + encodeURIComponent(arguments[y]);
    }
    return "Minified React error #" + f + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var i = { d: { f: s, r: function() {
    throw Error(t(522));
  }, D: s, C: s, L: s, m: s, X: s, S: s, M: s }, p: 0, findDOMNode: null }, r = /* @__PURE__ */ Symbol.for("react.portal");
  function l(f, m, y) {
    var v = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: r, key: v == null ? null : "" + v, children: f, containerInfo: m, implementation: y };
  }
  var u = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function d(f, m) {
    if (f === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, Ht.createPortal = function(f, m) {
    var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11) throw Error(t(299));
    return l(f, m, null, y);
  }, Ht.flushSync = function(f) {
    var m = u.T, y = i.p;
    try {
      if (u.T = null, i.p = 2, f) return f();
    } finally {
      u.T = m, i.p = y, i.d.f();
    }
  }, Ht.preconnect = function(f, m) {
    typeof f == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, i.d.C(f, m));
  }, Ht.prefetchDNS = function(f) {
    typeof f == "string" && i.d.D(f);
  }, Ht.preinit = function(f, m) {
    if (typeof f == "string" && m && typeof m.as == "string") {
      var y = m.as, v = d(y, m.crossOrigin), b = typeof m.integrity == "string" ? m.integrity : void 0, x = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      y === "style" ? i.d.S(f, typeof m.precedence == "string" ? m.precedence : void 0, { crossOrigin: v, integrity: b, fetchPriority: x }) : y === "script" && i.d.X(f, { crossOrigin: v, integrity: b, fetchPriority: x, nonce: typeof m.nonce == "string" ? m.nonce : void 0 });
    }
  }, Ht.preinitModule = function(f, m) {
    if (typeof f == "string") if (typeof m == "object" && m !== null) {
      if (m.as == null || m.as === "script") {
        var y = d(m.as, m.crossOrigin);
        i.d.M(f, { crossOrigin: y, integrity: typeof m.integrity == "string" ? m.integrity : void 0, nonce: typeof m.nonce == "string" ? m.nonce : void 0 });
      }
    } else m == null && i.d.M(f);
  }, Ht.preload = function(f, m) {
    if (typeof f == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var y = m.as, v = d(y, m.crossOrigin);
      i.d.L(f, y, { crossOrigin: v, integrity: typeof m.integrity == "string" ? m.integrity : void 0, nonce: typeof m.nonce == "string" ? m.nonce : void 0, type: typeof m.type == "string" ? m.type : void 0, fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0, referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0, imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0, imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0, media: typeof m.media == "string" ? m.media : void 0 });
    }
  }, Ht.preloadModule = function(f, m) {
    if (typeof f == "string") if (m) {
      var y = d(m.as, m.crossOrigin);
      i.d.m(f, { as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0, crossOrigin: y, integrity: typeof m.integrity == "string" ? m.integrity : void 0 });
    } else i.d.m(f);
  }, Ht.requestFormReset = function(f) {
    i.d.r(f);
  }, Ht.unstable_batchedUpdates = function(f, m) {
    return f(m);
  }, Ht.useFormState = function(f, m, y) {
    return u.H.useFormState(f, m, y);
  }, Ht.useFormStatus = function() {
    return u.H.useHostTransitionStatus();
  }, Ht.version = "19.1.0", Ht;
}
var ax;
function cw() {
  if (ax) return lh.exports;
  ax = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
    } catch (t) {
      console.error(t);
    }
  }
  return e(), lh.exports = hN(), lh.exports;
}
var rx;
function mN() {
  if (rx) return To;
  rx = 1;
  var e = dN(), t = Su(), s = cw();
  function i(n) {
    var a = "https://react.dev/errors/" + n;
    if (1 < arguments.length) {
      a += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var o = 2; o < arguments.length; o++) a += "&args[]=" + encodeURIComponent(arguments[o]);
    }
    return "Minified React error #" + n + "; visit " + a + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function l(n) {
    var a = n, o = n;
    if (n.alternate) for (; a.return; ) a = a.return;
    else {
      n = a;
      do
        a = n, (a.flags & 4098) !== 0 && (o = a.return), n = a.return;
      while (n);
    }
    return a.tag === 3 ? o : null;
  }
  function u(n) {
    if (n.tag === 13) {
      var a = n.memoizedState;
      if (a === null && (n = n.alternate, n !== null && (a = n.memoizedState)), a !== null) return a.dehydrated;
    }
    return null;
  }
  function d(n) {
    if (l(n) !== n) throw Error(i(188));
  }
  function f(n) {
    var a = n.alternate;
    if (!a) {
      if (a = l(n), a === null) throw Error(i(188));
      return a !== n ? null : n;
    }
    for (var o = n, c = a; ; ) {
      var h = o.return;
      if (h === null) break;
      var g = h.alternate;
      if (g === null) {
        if (c = h.return, c !== null) {
          o = c;
          continue;
        }
        break;
      }
      if (h.child === g.child) {
        for (g = h.child; g; ) {
          if (g === o) return d(h), n;
          if (g === c) return d(h), a;
          g = g.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== c.return) o = h, c = g;
      else {
        for (var w = false, E = h.child; E; ) {
          if (E === o) {
            w = true, o = h, c = g;
            break;
          }
          if (E === c) {
            w = true, c = h, o = g;
            break;
          }
          E = E.sibling;
        }
        if (!w) {
          for (E = g.child; E; ) {
            if (E === o) {
              w = true, o = g, c = h;
              break;
            }
            if (E === c) {
              w = true, c = g, o = h;
              break;
            }
            E = E.sibling;
          }
          if (!w) throw Error(i(189));
        }
      }
      if (o.alternate !== c) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? n : a;
  }
  function m(n) {
    var a = n.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return n;
    for (n = n.child; n !== null; ) {
      if (a = m(n), a !== null) return a;
      n = n.sibling;
    }
    return null;
  }
  var y = Object.assign, v = /* @__PURE__ */ Symbol.for("react.element"), b = /* @__PURE__ */ Symbol.for("react.transitional.element"), x = /* @__PURE__ */ Symbol.for("react.portal"), T = /* @__PURE__ */ Symbol.for("react.fragment"), S = /* @__PURE__ */ Symbol.for("react.strict_mode"), C = /* @__PURE__ */ Symbol.for("react.profiler"), _ = /* @__PURE__ */ Symbol.for("react.provider"), M = /* @__PURE__ */ Symbol.for("react.consumer"), j = /* @__PURE__ */ Symbol.for("react.context"), P = /* @__PURE__ */ Symbol.for("react.forward_ref"), O = /* @__PURE__ */ Symbol.for("react.suspense"), B = /* @__PURE__ */ Symbol.for("react.suspense_list"), H = /* @__PURE__ */ Symbol.for("react.memo"), k = /* @__PURE__ */ Symbol.for("react.lazy"), J = /* @__PURE__ */ Symbol.for("react.activity"), G = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), K = Symbol.iterator;
  function Q(n) {
    return n === null || typeof n != "object" ? null : (n = K && n[K] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var ae = /* @__PURE__ */ Symbol.for("react.client.reference");
  function W(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.$$typeof === ae ? null : n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case T:
        return "Fragment";
      case C:
        return "Profiler";
      case S:
        return "StrictMode";
      case O:
        return "Suspense";
      case B:
        return "SuspenseList";
      case J:
        return "Activity";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case x:
        return "Portal";
      case j:
        return (n.displayName || "Context") + ".Provider";
      case M:
        return (n._context.displayName || "Context") + ".Consumer";
      case P:
        var a = n.render;
        return n = n.displayName, n || (n = a.displayName || a.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case H:
        return a = n.displayName || null, a !== null ? a : W(n.type) || "Memo";
      case k:
        a = n._payload, n = n._init;
        try {
          return W(n(a));
        } catch {
        }
    }
    return null;
  }
  var re = Array.isArray, V = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, L = { pending: false, data: null, method: null, action: null }, te = [], N = -1;
  function ee(n) {
    return { current: n };
  }
  function de(n) {
    0 > N || (n.current = te[N], te[N] = null, N--);
  }
  function ue(n, a) {
    N++, te[N] = n.current, n.current = a;
  }
  var we = ee(null), Ne = ee(null), pe = ee(null), it = ee(null);
  function Fe(n, a) {
    switch (ue(pe, a), ue(Ne, n), ue(we, null), a.nodeType) {
      case 9:
      case 11:
        n = (n = a.documentElement) && (n = n.namespaceURI) ? A0(n) : 0;
        break;
      default:
        if (n = a.tagName, a = a.namespaceURI) a = A0(a), n = N0(a, n);
        else switch (n) {
          case "svg":
            n = 1;
            break;
          case "math":
            n = 2;
            break;
          default:
            n = 0;
        }
    }
    de(we), ue(we, n);
  }
  function Ze() {
    de(we), de(Ne), de(pe);
  }
  function Cn(n) {
    n.memoizedState !== null && ue(it, n);
    var a = we.current, o = N0(a, n.type);
    a !== o && (ue(Ne, n), ue(we, o));
  }
  function Jt(n) {
    Ne.current === n && (de(we), de(Ne)), it.current === n && (de(it), yo._currentValue = L);
  }
  var en = Object.prototype.hasOwnProperty, Bt = e.unstable_scheduleCallback, Wn = e.unstable_cancelCallback, cl = e.unstable_shouldYield, Fu = e.unstable_requestPaint, un = e.unstable_now, ul = e.unstable_getCurrentPriorityLevel, dl = e.unstable_ImmediatePriority, fl = e.unstable_UserBlockingPriority, Cr = e.unstable_NormalPriority, hl = e.unstable_LowPriority, D = e.unstable_IdlePriority, F = e.log, Z = e.unstable_setDisableYieldValue, fe = null, oe = null;
  function le(n) {
    if (typeof F == "function" && Z(n), oe && typeof oe.setStrictMode == "function") try {
      oe.setStrictMode(fe, n);
    } catch {
    }
  }
  var he = Math.clz32 ? Math.clz32 : Pt, Pe = Math.log, $e = Math.LN2;
  function Pt(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (Pe(n) / $e | 0) | 0;
  }
  var Ft = 256, St = 4194304;
  function gs(n) {
    var a = n & 42;
    if (a !== 0) return a;
    switch (n & -n) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return n & 4194048;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return n & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return n;
    }
  }
  function Us(n, a, o) {
    var c = n.pendingLanes;
    if (c === 0) return 0;
    var h = 0, g = n.suspendedLanes, w = n.pingedLanes;
    n = n.warmLanes;
    var E = c & 134217727;
    return E !== 0 ? (c = E & ~g, c !== 0 ? h = gs(c) : (w &= E, w !== 0 ? h = gs(w) : o || (o = E & ~n, o !== 0 && (h = gs(o))))) : (E = c & ~g, E !== 0 ? h = gs(E) : w !== 0 ? h = gs(w) : o || (o = c & ~n, o !== 0 && (h = gs(o)))), h === 0 ? 0 : a !== 0 && a !== h && (a & g) === 0 && (g = h & -h, o = a & -a, g >= o || g === 32 && (o & 4194048) !== 0) ? a : h;
  }
  function ys(n, a) {
    return (n.pendingLanes & ~(n.suspendedLanes & ~n.pingedLanes) & a) === 0;
  }
  function qu(n, a) {
    switch (n) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return a + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return a + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Er() {
    var n = Ft;
    return Ft <<= 1, (Ft & 4194048) === 0 && (Ft = 256), n;
  }
  function ml() {
    var n = St;
    return St <<= 1, (St & 62914560) === 0 && (St = 4194304), n;
  }
  function aa(n) {
    for (var a = [], o = 0; 31 > o; o++) a.push(n);
    return a;
  }
  function Ar(n, a) {
    n.pendingLanes |= a, a !== 268435456 && (n.suspendedLanes = 0, n.pingedLanes = 0, n.warmLanes = 0);
  }
  function ZC(n, a, o, c, h, g) {
    var w = n.pendingLanes;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.warmLanes = 0, n.expiredLanes &= o, n.entangledLanes &= o, n.errorRecoveryDisabledLanes &= o, n.shellSuspendCounter = 0;
    var E = n.entanglements, R = n.expirationTimes, $ = n.hiddenUpdates;
    for (o = w & ~o; 0 < o; ) {
      var ne = 31 - he(o), ie = 1 << ne;
      E[ne] = 0, R[ne] = -1;
      var Y = $[ne];
      if (Y !== null) for ($[ne] = null, ne = 0; ne < Y.length; ne++) {
        var X = Y[ne];
        X !== null && (X.lane &= -536870913);
      }
      o &= ~ie;
    }
    c !== 0 && dg(n, c, 0), g !== 0 && h === 0 && n.tag !== 0 && (n.suspendedLanes |= g & ~(w & ~a));
  }
  function dg(n, a, o) {
    n.pendingLanes |= a, n.suspendedLanes &= ~a;
    var c = 31 - he(a);
    n.entangledLanes |= a, n.entanglements[c] = n.entanglements[c] | 1073741824 | o & 4194090;
  }
  function fg(n, a) {
    var o = n.entangledLanes |= a;
    for (n = n.entanglements; o; ) {
      var c = 31 - he(o), h = 1 << c;
      h & a | n[c] & a && (n[c] |= a), o &= ~h;
    }
  }
  function $u(n) {
    switch (n) {
      case 2:
        n = 1;
        break;
      case 8:
        n = 4;
        break;
      case 32:
        n = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        n = 128;
        break;
      case 268435456:
        n = 134217728;
        break;
      default:
        n = 0;
    }
    return n;
  }
  function Yu(n) {
    return n &= -n, 2 < n ? 8 < n ? (n & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function hg() {
    var n = I.p;
    return n !== 0 ? n : (n = window.event, n === void 0 ? 32 : $0(n.type));
  }
  function KC(n, a) {
    var o = I.p;
    try {
      return I.p = n, a();
    } finally {
      I.p = o;
    }
  }
  var Is = Math.random().toString(36).slice(2), Ut = "__reactFiber$" + Is, tn = "__reactProps$" + Is, ra = "__reactContainer$" + Is, Xu = "__reactEvents$" + Is, QC = "__reactListeners$" + Is, WC = "__reactHandles$" + Is, mg = "__reactResources$" + Is, Nr = "__reactMarker$" + Is;
  function Zu(n) {
    delete n[Ut], delete n[tn], delete n[Xu], delete n[QC], delete n[WC];
  }
  function oa(n) {
    var a = n[Ut];
    if (a) return a;
    for (var o = n.parentNode; o; ) {
      if (a = o[ra] || o[Ut]) {
        if (o = a.alternate, a.child !== null || o !== null && o.child !== null) for (n = k0(n); n !== null; ) {
          if (o = n[Ut]) return o;
          n = k0(n);
        }
        return a;
      }
      n = o, o = n.parentNode;
    }
    return null;
  }
  function la(n) {
    if (n = n[Ut] || n[ra]) {
      var a = n.tag;
      if (a === 5 || a === 6 || a === 13 || a === 26 || a === 27 || a === 3) return n;
    }
    return null;
  }
  function _r(n) {
    var a = n.tag;
    if (a === 5 || a === 26 || a === 27 || a === 6) return n.stateNode;
    throw Error(i(33));
  }
  function ca(n) {
    var a = n[mg];
    return a || (a = n[mg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), a;
  }
  function jt(n) {
    n[Nr] = true;
  }
  var pg = /* @__PURE__ */ new Set(), gg = {};
  function Mi(n, a) {
    ua(n, a), ua(n + "Capture", a);
  }
  function ua(n, a) {
    for (gg[n] = a, n = 0; n < a.length; n++) pg.add(a[n]);
  }
  var JC = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), yg = {}, vg = {};
  function eE(n) {
    return en.call(vg, n) ? true : en.call(yg, n) ? false : JC.test(n) ? vg[n] = true : (yg[n] = true, false);
  }
  function pl(n, a, o) {
    if (eE(a)) if (o === null) n.removeAttribute(a);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
          n.removeAttribute(a);
          return;
        case "boolean":
          var c = a.toLowerCase().slice(0, 5);
          if (c !== "data-" && c !== "aria-") {
            n.removeAttribute(a);
            return;
          }
      }
      n.setAttribute(a, "" + o);
    }
  }
  function gl(n, a, o) {
    if (o === null) n.removeAttribute(a);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          n.removeAttribute(a);
          return;
      }
      n.setAttribute(a, "" + o);
    }
  }
  function vs(n, a, o, c) {
    if (c === null) n.removeAttribute(o);
    else {
      switch (typeof c) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          n.removeAttribute(o);
          return;
      }
      n.setAttributeNS(a, o, "" + c);
    }
  }
  var Ku, xg;
  function da(n) {
    if (Ku === void 0) try {
      throw Error();
    } catch (o) {
      var a = o.stack.trim().match(/\n( *(at )?)/);
      Ku = a && a[1] || "", xg = -1 < o.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < o.stack.indexOf("@") ? "@unknown:0:0" : "";
    }
    return `
` + Ku + n + xg;
  }
  var Qu = false;
  function Wu(n, a) {
    if (!n || Qu) return "";
    Qu = true;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var c = { DetermineComponentFrameRoot: function() {
        try {
          if (a) {
            var ie = function() {
              throw Error();
            };
            if (Object.defineProperty(ie.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(ie, []);
              } catch (X) {
                var Y = X;
              }
              Reflect.construct(n, [], ie);
            } else {
              try {
                ie.call();
              } catch (X) {
                Y = X;
              }
              n.call(ie.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (X) {
              Y = X;
            }
            (ie = n()) && typeof ie.catch == "function" && ie.catch(function() {
            });
          }
        } catch (X) {
          if (X && Y && typeof X.stack == "string") return [X.stack, Y.stack];
        }
        return [null, null];
      } };
      c.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var h = Object.getOwnPropertyDescriptor(c.DetermineComponentFrameRoot, "name");
      h && h.configurable && Object.defineProperty(c.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
      var g = c.DetermineComponentFrameRoot(), w = g[0], E = g[1];
      if (w && E) {
        var R = w.split(`
`), $ = E.split(`
`);
        for (h = c = 0; c < R.length && !R[c].includes("DetermineComponentFrameRoot"); ) c++;
        for (; h < $.length && !$[h].includes("DetermineComponentFrameRoot"); ) h++;
        if (c === R.length || h === $.length) for (c = R.length - 1, h = $.length - 1; 1 <= c && 0 <= h && R[c] !== $[h]; ) h--;
        for (; 1 <= c && 0 <= h; c--, h--) if (R[c] !== $[h]) {
          if (c !== 1 || h !== 1) do
            if (c--, h--, 0 > h || R[c] !== $[h]) {
              var ne = `
` + R[c].replace(" at new ", " at ");
              return n.displayName && ne.includes("<anonymous>") && (ne = ne.replace("<anonymous>", n.displayName)), ne;
            }
          while (1 <= c && 0 <= h);
          break;
        }
      }
    } finally {
      Qu = false, Error.prepareStackTrace = o;
    }
    return (o = n ? n.displayName || n.name : "") ? da(o) : "";
  }
  function tE(n) {
    switch (n.tag) {
      case 26:
      case 27:
      case 5:
        return da(n.type);
      case 16:
        return da("Lazy");
      case 13:
        return da("Suspense");
      case 19:
        return da("SuspenseList");
      case 0:
      case 15:
        return Wu(n.type, false);
      case 11:
        return Wu(n.type.render, false);
      case 1:
        return Wu(n.type, true);
      case 31:
        return da("Activity");
      default:
        return "";
    }
  }
  function bg(n) {
    try {
      var a = "";
      do
        a += tE(n), n = n.return;
      while (n);
      return a;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  function En(n) {
    switch (typeof n) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return n;
      case "object":
        return n;
      default:
        return "";
    }
  }
  function wg(n) {
    var a = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (a === "checkbox" || a === "radio");
  }
  function nE(n) {
    var a = wg(n) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(n.constructor.prototype, a), c = "" + n[a];
    if (!n.hasOwnProperty(a) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var h = o.get, g = o.set;
      return Object.defineProperty(n, a, { configurable: true, get: function() {
        return h.call(this);
      }, set: function(w) {
        c = "" + w, g.call(this, w);
      } }), Object.defineProperty(n, a, { enumerable: o.enumerable }), { getValue: function() {
        return c;
      }, setValue: function(w) {
        c = "" + w;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[a];
      } };
    }
  }
  function yl(n) {
    n._valueTracker || (n._valueTracker = nE(n));
  }
  function Sg(n) {
    if (!n) return false;
    var a = n._valueTracker;
    if (!a) return true;
    var o = a.getValue(), c = "";
    return n && (c = wg(n) ? n.checked ? "true" : "false" : n.value), n = c, n !== o ? (a.setValue(n), true) : false;
  }
  function vl(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  var sE = /[\n"\\]/g;
  function An(n) {
    return n.replace(sE, function(a) {
      return "\\" + a.charCodeAt(0).toString(16) + " ";
    });
  }
  function Ju(n, a, o, c, h, g, w, E) {
    n.name = "", w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean" ? n.type = w : n.removeAttribute("type"), a != null ? w === "number" ? (a === 0 && n.value === "" || n.value != a) && (n.value = "" + En(a)) : n.value !== "" + En(a) && (n.value = "" + En(a)) : w !== "submit" && w !== "reset" || n.removeAttribute("value"), a != null ? ed(n, w, En(a)) : o != null ? ed(n, w, En(o)) : c != null && n.removeAttribute("value"), h == null && g != null && (n.defaultChecked = !!g), h != null && (n.checked = h && typeof h != "function" && typeof h != "symbol"), E != null && typeof E != "function" && typeof E != "symbol" && typeof E != "boolean" ? n.name = "" + En(E) : n.removeAttribute("name");
  }
  function Tg(n, a, o, c, h, g, w, E) {
    if (g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (n.type = g), a != null || o != null) {
      if (!(g !== "submit" && g !== "reset" || a != null)) return;
      o = o != null ? "" + En(o) : "", a = a != null ? "" + En(a) : o, E || a === n.value || (n.value = a), n.defaultValue = a;
    }
    c = c ?? h, c = typeof c != "function" && typeof c != "symbol" && !!c, n.checked = E ? n.checked : !!c, n.defaultChecked = !!c, w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean" && (n.name = w);
  }
  function ed(n, a, o) {
    a === "number" && vl(n.ownerDocument) === n || n.defaultValue === "" + o || (n.defaultValue = "" + o);
  }
  function fa(n, a, o, c) {
    if (n = n.options, a) {
      a = {};
      for (var h = 0; h < o.length; h++) a["$" + o[h]] = true;
      for (o = 0; o < n.length; o++) h = a.hasOwnProperty("$" + n[o].value), n[o].selected !== h && (n[o].selected = h), h && c && (n[o].defaultSelected = true);
    } else {
      for (o = "" + En(o), a = null, h = 0; h < n.length; h++) {
        if (n[h].value === o) {
          n[h].selected = true, c && (n[h].defaultSelected = true);
          return;
        }
        a !== null || n[h].disabled || (a = n[h]);
      }
      a !== null && (a.selected = true);
    }
  }
  function Cg(n, a, o) {
    if (a != null && (a = "" + En(a), a !== n.value && (n.value = a), o == null)) {
      n.defaultValue !== a && (n.defaultValue = a);
      return;
    }
    n.defaultValue = o != null ? "" + En(o) : "";
  }
  function Eg(n, a, o, c) {
    if (a == null) {
      if (c != null) {
        if (o != null) throw Error(i(92));
        if (re(c)) {
          if (1 < c.length) throw Error(i(93));
          c = c[0];
        }
        o = c;
      }
      o == null && (o = ""), a = o;
    }
    o = En(a), n.defaultValue = o, c = n.textContent, c === o && c !== "" && c !== null && (n.value = c);
  }
  function ha(n, a) {
    if (a) {
      var o = n.firstChild;
      if (o && o === n.lastChild && o.nodeType === 3) {
        o.nodeValue = a;
        return;
      }
    }
    n.textContent = a;
  }
  var iE = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  function Ag(n, a, o) {
    var c = a.indexOf("--") === 0;
    o == null || typeof o == "boolean" || o === "" ? c ? n.setProperty(a, "") : a === "float" ? n.cssFloat = "" : n[a] = "" : c ? n.setProperty(a, o) : typeof o != "number" || o === 0 || iE.has(a) ? a === "float" ? n.cssFloat = o : n[a] = ("" + o).trim() : n[a] = o + "px";
  }
  function Ng(n, a, o) {
    if (a != null && typeof a != "object") throw Error(i(62));
    if (n = n.style, o != null) {
      for (var c in o) !o.hasOwnProperty(c) || a != null && a.hasOwnProperty(c) || (c.indexOf("--") === 0 ? n.setProperty(c, "") : c === "float" ? n.cssFloat = "" : n[c] = "");
      for (var h in a) c = a[h], a.hasOwnProperty(h) && o[h] !== c && Ag(n, h, c);
    } else for (var g in a) a.hasOwnProperty(g) && Ag(n, g, a[g]);
  }
  function td(n) {
    if (n.indexOf("-") === -1) return false;
    switch (n) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var aE = /* @__PURE__ */ new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]]), rE = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function xl(n) {
    return rE.test("" + n) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : n;
  }
  var nd = null;
  function sd(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var ma = null, pa = null;
  function _g(n) {
    var a = la(n);
    if (a && (n = a.stateNode)) {
      var o = n[tn] || null;
      e: switch (n = a.stateNode, a.type) {
        case "input":
          if (Ju(n, o.value, o.defaultValue, o.defaultValue, o.checked, o.defaultChecked, o.type, o.name), a = o.name, o.type === "radio" && a != null) {
            for (o = n; o.parentNode; ) o = o.parentNode;
            for (o = o.querySelectorAll('input[name="' + An("" + a) + '"][type="radio"]'), a = 0; a < o.length; a++) {
              var c = o[a];
              if (c !== n && c.form === n.form) {
                var h = c[tn] || null;
                if (!h) throw Error(i(90));
                Ju(c, h.value, h.defaultValue, h.defaultValue, h.checked, h.defaultChecked, h.type, h.name);
              }
            }
            for (a = 0; a < o.length; a++) c = o[a], c.form === n.form && Sg(c);
          }
          break e;
        case "textarea":
          Cg(n, o.value, o.defaultValue);
          break e;
        case "select":
          a = o.value, a != null && fa(n, !!o.multiple, a, false);
      }
    }
  }
  var id = false;
  function jg(n, a, o) {
    if (id) return n(a, o);
    id = true;
    try {
      var c = n(a);
      return c;
    } finally {
      if (id = false, (ma !== null || pa !== null) && (ic(), ma && (a = ma, n = pa, pa = ma = null, _g(a), n))) for (a = 0; a < n.length; a++) _g(n[a]);
    }
  }
  function jr(n, a) {
    var o = n.stateNode;
    if (o === null) return null;
    var c = o[tn] || null;
    if (c === null) return null;
    o = c[a];
    e: switch (a) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (c = !c.disabled) || (n = n.type, c = !(n === "button" || n === "input" || n === "select" || n === "textarea")), n = !c;
        break e;
      default:
        n = false;
    }
    if (n) return null;
    if (o && typeof o != "function") throw Error(i(231, a, typeof o));
    return o;
  }
  var xs = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ad = false;
  if (xs) try {
    var Mr = {};
    Object.defineProperty(Mr, "passive", { get: function() {
      ad = true;
    } }), window.addEventListener("test", Mr, Mr), window.removeEventListener("test", Mr, Mr);
  } catch {
    ad = false;
  }
  var Hs = null, rd = null, bl = null;
  function Mg() {
    if (bl) return bl;
    var n, a = rd, o = a.length, c, h = "value" in Hs ? Hs.value : Hs.textContent, g = h.length;
    for (n = 0; n < o && a[n] === h[n]; n++) ;
    var w = o - n;
    for (c = 1; c <= w && a[o - c] === h[g - c]; c++) ;
    return bl = h.slice(n, 1 < c ? 1 - c : void 0);
  }
  function wl(n) {
    var a = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && a === 13 && (n = 13)) : n = a, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function Sl() {
    return true;
  }
  function kg() {
    return false;
  }
  function nn(n) {
    function a(o, c, h, g, w) {
      this._reactName = o, this._targetInst = h, this.type = c, this.nativeEvent = g, this.target = w, this.currentTarget = null;
      for (var E in n) n.hasOwnProperty(E) && (o = n[E], this[E] = o ? o(g) : g[E]);
      return this.isDefaultPrevented = (g.defaultPrevented != null ? g.defaultPrevented : g.returnValue === false) ? Sl : kg, this.isPropagationStopped = kg, this;
    }
    return y(a.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var o = this.nativeEvent;
      o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = false), this.isDefaultPrevented = Sl);
    }, stopPropagation: function() {
      var o = this.nativeEvent;
      o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = true), this.isPropagationStopped = Sl);
    }, persist: function() {
    }, isPersistent: Sl }), a;
  }
  var ki = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Tl = nn(ki), kr = y({}, ki, { view: 0, detail: 0 }), oE = nn(kr), od, ld, Or, Cl = y({}, kr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: ud, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Or && (Or && n.type === "mousemove" ? (od = n.screenX - Or.screenX, ld = n.screenY - Or.screenY) : ld = od = 0, Or = n), od);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : ld;
  } }), Og = nn(Cl), lE = y({}, Cl, { dataTransfer: 0 }), cE = nn(lE), uE = y({}, kr, { relatedTarget: 0 }), cd = nn(uE), dE = y({}, ki, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), fE = nn(dE), hE = y({}, ki, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), mE = nn(hE), pE = y({}, ki, { data: 0 }), Rg = nn(pE), gE = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, yE = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, vE = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function xE(n) {
    var a = this.nativeEvent;
    return a.getModifierState ? a.getModifierState(n) : (n = vE[n]) ? !!a[n] : false;
  }
  function ud() {
    return xE;
  }
  var bE = y({}, kr, { key: function(n) {
    if (n.key) {
      var a = gE[n.key] || n.key;
      if (a !== "Unidentified") return a;
    }
    return n.type === "keypress" ? (n = wl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? yE[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: ud, charCode: function(n) {
    return n.type === "keypress" ? wl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? wl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), wE = nn(bE), SE = y({}, Cl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Dg = nn(SE), TE = y({}, kr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: ud }), CE = nn(TE), EE = y({}, ki, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), AE = nn(EE), NE = y({}, Cl, { deltaX: function(n) {
    return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
  }, deltaY: function(n) {
    return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 }), _E = nn(NE), jE = y({}, ki, { newState: 0, oldState: 0 }), ME = nn(jE), kE = [9, 13, 27, 32], dd = xs && "CompositionEvent" in window, Rr = null;
  xs && "documentMode" in document && (Rr = document.documentMode);
  var OE = xs && "TextEvent" in window && !Rr, Pg = xs && (!dd || Rr && 8 < Rr && 11 >= Rr), Vg = " ", Lg = false;
  function zg(n, a) {
    switch (n) {
      case "keyup":
        return kE.indexOf(a.keyCode) !== -1;
      case "keydown":
        return a.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function Bg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var ga = false;
  function RE(n, a) {
    switch (n) {
      case "compositionend":
        return Bg(a);
      case "keypress":
        return a.which !== 32 ? null : (Lg = true, Vg);
      case "textInput":
        return n = a.data, n === Vg && Lg ? null : n;
      default:
        return null;
    }
  }
  function DE(n, a) {
    if (ga) return n === "compositionend" || !dd && zg(n, a) ? (n = Mg(), bl = rd = Hs = null, ga = false, n) : null;
    switch (n) {
      case "paste":
        return null;
      case "keypress":
        if (!(a.ctrlKey || a.altKey || a.metaKey) || a.ctrlKey && a.altKey) {
          if (a.char && 1 < a.char.length) return a.char;
          if (a.which) return String.fromCharCode(a.which);
        }
        return null;
      case "compositionend":
        return Pg && a.locale !== "ko" ? null : a.data;
      default:
        return null;
    }
  }
  var PE = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function Ug(n) {
    var a = n && n.nodeName && n.nodeName.toLowerCase();
    return a === "input" ? !!PE[n.type] : a === "textarea";
  }
  function Ig(n, a, o, c) {
    ma ? pa ? pa.push(c) : pa = [c] : ma = c, a = uc(a, "onChange"), 0 < a.length && (o = new Tl("onChange", "change", null, o, c), n.push({ event: o, listeners: a }));
  }
  var Dr = null, Pr = null;
  function VE(n) {
    w0(n, 0);
  }
  function El(n) {
    var a = _r(n);
    if (Sg(a)) return n;
  }
  function Hg(n, a) {
    if (n === "change") return a;
  }
  var Gg = false;
  if (xs) {
    var fd;
    if (xs) {
      var hd = "oninput" in document;
      if (!hd) {
        var Fg = document.createElement("div");
        Fg.setAttribute("oninput", "return;"), hd = typeof Fg.oninput == "function";
      }
      fd = hd;
    } else fd = false;
    Gg = fd && (!document.documentMode || 9 < document.documentMode);
  }
  function qg() {
    Dr && (Dr.detachEvent("onpropertychange", $g), Pr = Dr = null);
  }
  function $g(n) {
    if (n.propertyName === "value" && El(Pr)) {
      var a = [];
      Ig(a, Pr, n, sd(n)), jg(VE, a);
    }
  }
  function LE(n, a, o) {
    n === "focusin" ? (qg(), Dr = a, Pr = o, Dr.attachEvent("onpropertychange", $g)) : n === "focusout" && qg();
  }
  function zE(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return El(Pr);
  }
  function BE(n, a) {
    if (n === "click") return El(a);
  }
  function UE(n, a) {
    if (n === "input" || n === "change") return El(a);
  }
  function IE(n, a) {
    return n === a && (n !== 0 || 1 / n === 1 / a) || n !== n && a !== a;
  }
  var dn = typeof Object.is == "function" ? Object.is : IE;
  function Vr(n, a) {
    if (dn(n, a)) return true;
    if (typeof n != "object" || n === null || typeof a != "object" || a === null) return false;
    var o = Object.keys(n), c = Object.keys(a);
    if (o.length !== c.length) return false;
    for (c = 0; c < o.length; c++) {
      var h = o[c];
      if (!en.call(a, h) || !dn(n[h], a[h])) return false;
    }
    return true;
  }
  function Yg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Xg(n, a) {
    var o = Yg(n);
    n = 0;
    for (var c; o; ) {
      if (o.nodeType === 3) {
        if (c = n + o.textContent.length, n <= a && c >= a) return { node: o, offset: a - n };
        n = c;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Yg(o);
    }
  }
  function Zg(n, a) {
    return n && a ? n === a ? true : n && n.nodeType === 3 ? false : a && a.nodeType === 3 ? Zg(n, a.parentNode) : "contains" in n ? n.contains(a) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(a) & 16) : false : false;
  }
  function Kg(n) {
    n = n != null && n.ownerDocument != null && n.ownerDocument.defaultView != null ? n.ownerDocument.defaultView : window;
    for (var a = vl(n.document); a instanceof n.HTMLIFrameElement; ) {
      try {
        var o = typeof a.contentWindow.location.href == "string";
      } catch {
        o = false;
      }
      if (o) n = a.contentWindow;
      else break;
      a = vl(n.document);
    }
    return a;
  }
  function md(n) {
    var a = n && n.nodeName && n.nodeName.toLowerCase();
    return a && (a === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || a === "textarea" || n.contentEditable === "true");
  }
  var HE = xs && "documentMode" in document && 11 >= document.documentMode, ya = null, pd = null, Lr = null, gd = false;
  function Qg(n, a, o) {
    var c = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    gd || ya == null || ya !== vl(c) || (c = ya, "selectionStart" in c && md(c) ? c = { start: c.selectionStart, end: c.selectionEnd } : (c = (c.ownerDocument && c.ownerDocument.defaultView || window).getSelection(), c = { anchorNode: c.anchorNode, anchorOffset: c.anchorOffset, focusNode: c.focusNode, focusOffset: c.focusOffset }), Lr && Vr(Lr, c) || (Lr = c, c = uc(pd, "onSelect"), 0 < c.length && (a = new Tl("onSelect", "select", null, a, o), n.push({ event: a, listeners: c }), a.target = ya)));
  }
  function Oi(n, a) {
    var o = {};
    return o[n.toLowerCase()] = a.toLowerCase(), o["Webkit" + n] = "webkit" + a, o["Moz" + n] = "moz" + a, o;
  }
  var va = { animationend: Oi("Animation", "AnimationEnd"), animationiteration: Oi("Animation", "AnimationIteration"), animationstart: Oi("Animation", "AnimationStart"), transitionrun: Oi("Transition", "TransitionRun"), transitionstart: Oi("Transition", "TransitionStart"), transitioncancel: Oi("Transition", "TransitionCancel"), transitionend: Oi("Transition", "TransitionEnd") }, yd = {}, Wg = {};
  xs && (Wg = document.createElement("div").style, "AnimationEvent" in window || (delete va.animationend.animation, delete va.animationiteration.animation, delete va.animationstart.animation), "TransitionEvent" in window || delete va.transitionend.transition);
  function Ri(n) {
    if (yd[n]) return yd[n];
    if (!va[n]) return n;
    var a = va[n], o;
    for (o in a) if (a.hasOwnProperty(o) && o in Wg) return yd[n] = a[o];
    return n;
  }
  var Jg = Ri("animationend"), ey = Ri("animationiteration"), ty = Ri("animationstart"), GE = Ri("transitionrun"), FE = Ri("transitionstart"), qE = Ri("transitioncancel"), ny = Ri("transitionend"), sy = /* @__PURE__ */ new Map(), vd = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  vd.push("scrollEnd");
  function Ln(n, a) {
    sy.set(n, a), Mi(a, [n]);
  }
  var iy = /* @__PURE__ */ new WeakMap();
  function Nn(n, a) {
    if (typeof n == "object" && n !== null) {
      var o = iy.get(n);
      return o !== void 0 ? o : (a = { value: n, source: a, stack: bg(a) }, iy.set(n, a), a);
    }
    return { value: n, source: a, stack: bg(a) };
  }
  var _n = [], xa = 0, xd = 0;
  function Al() {
    for (var n = xa, a = xd = xa = 0; a < n; ) {
      var o = _n[a];
      _n[a++] = null;
      var c = _n[a];
      _n[a++] = null;
      var h = _n[a];
      _n[a++] = null;
      var g = _n[a];
      if (_n[a++] = null, c !== null && h !== null) {
        var w = c.pending;
        w === null ? h.next = h : (h.next = w.next, w.next = h), c.pending = h;
      }
      g !== 0 && ay(o, h, g);
    }
  }
  function Nl(n, a, o, c) {
    _n[xa++] = n, _n[xa++] = a, _n[xa++] = o, _n[xa++] = c, xd |= c, n.lanes |= c, n = n.alternate, n !== null && (n.lanes |= c);
  }
  function bd(n, a, o, c) {
    return Nl(n, a, o, c), _l(n);
  }
  function ba(n, a) {
    return Nl(n, null, null, a), _l(n);
  }
  function ay(n, a, o) {
    n.lanes |= o;
    var c = n.alternate;
    c !== null && (c.lanes |= o);
    for (var h = false, g = n.return; g !== null; ) g.childLanes |= o, c = g.alternate, c !== null && (c.childLanes |= o), g.tag === 22 && (n = g.stateNode, n === null || n._visibility & 1 || (h = true)), n = g, g = g.return;
    return n.tag === 3 ? (g = n.stateNode, h && a !== null && (h = 31 - he(o), n = g.hiddenUpdates, c = n[h], c === null ? n[h] = [a] : c.push(a), a.lane = o | 536870912), g) : null;
  }
  function _l(n) {
    if (50 < lo) throw lo = 0, Nf = null, Error(i(185));
    for (var a = n.return; a !== null; ) n = a, a = n.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var wa = {};
  function $E(n, a, o, c) {
    this.tag = n, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = a, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = c, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function fn(n, a, o, c) {
    return new $E(n, a, o, c);
  }
  function wd(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function bs(n, a) {
    var o = n.alternate;
    return o === null ? (o = fn(n.tag, a, n.key, n.mode), o.elementType = n.elementType, o.type = n.type, o.stateNode = n.stateNode, o.alternate = n, n.alternate = o) : (o.pendingProps = a, o.type = n.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = n.flags & 65011712, o.childLanes = n.childLanes, o.lanes = n.lanes, o.child = n.child, o.memoizedProps = n.memoizedProps, o.memoizedState = n.memoizedState, o.updateQueue = n.updateQueue, a = n.dependencies, o.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }, o.sibling = n.sibling, o.index = n.index, o.ref = n.ref, o.refCleanup = n.refCleanup, o;
  }
  function ry(n, a) {
    n.flags &= 65011714;
    var o = n.alternate;
    return o === null ? (n.childLanes = 0, n.lanes = a, n.child = null, n.subtreeFlags = 0, n.memoizedProps = null, n.memoizedState = null, n.updateQueue = null, n.dependencies = null, n.stateNode = null) : (n.childLanes = o.childLanes, n.lanes = o.lanes, n.child = o.child, n.subtreeFlags = 0, n.deletions = null, n.memoizedProps = o.memoizedProps, n.memoizedState = o.memoizedState, n.updateQueue = o.updateQueue, n.type = o.type, a = o.dependencies, n.dependencies = a === null ? null : { lanes: a.lanes, firstContext: a.firstContext }), n;
  }
  function jl(n, a, o, c, h, g) {
    var w = 0;
    if (c = n, typeof n == "function") wd(n) && (w = 1);
    else if (typeof n == "string") w = XA(n, o, we.current) ? 26 : n === "html" || n === "head" || n === "body" ? 27 : 5;
    else e: switch (n) {
      case J:
        return n = fn(31, o, a, h), n.elementType = J, n.lanes = g, n;
      case T:
        return Di(o.children, h, g, a);
      case S:
        w = 8, h |= 24;
        break;
      case C:
        return n = fn(12, o, a, h | 2), n.elementType = C, n.lanes = g, n;
      case O:
        return n = fn(13, o, a, h), n.elementType = O, n.lanes = g, n;
      case B:
        return n = fn(19, o, a, h), n.elementType = B, n.lanes = g, n;
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case _:
          case j:
            w = 10;
            break e;
          case M:
            w = 9;
            break e;
          case P:
            w = 11;
            break e;
          case H:
            w = 14;
            break e;
          case k:
            w = 16, c = null;
            break e;
        }
        w = 29, o = Error(i(130, n === null ? "null" : typeof n, "")), c = null;
    }
    return a = fn(w, o, a, h), a.elementType = n, a.type = c, a.lanes = g, a;
  }
  function Di(n, a, o, c) {
    return n = fn(7, n, c, a), n.lanes = o, n;
  }
  function Sd(n, a, o) {
    return n = fn(6, n, null, a), n.lanes = o, n;
  }
  function Td(n, a, o) {
    return a = fn(4, n.children !== null ? n.children : [], n.key, a), a.lanes = o, a.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, a;
  }
  var Sa = [], Ta = 0, Ml = null, kl = 0, jn = [], Mn = 0, Pi = null, ws = 1, Ss = "";
  function Vi(n, a) {
    Sa[Ta++] = kl, Sa[Ta++] = Ml, Ml = n, kl = a;
  }
  function oy(n, a, o) {
    jn[Mn++] = ws, jn[Mn++] = Ss, jn[Mn++] = Pi, Pi = n;
    var c = ws;
    n = Ss;
    var h = 32 - he(c) - 1;
    c &= ~(1 << h), o += 1;
    var g = 32 - he(a) + h;
    if (30 < g) {
      var w = h - h % 5;
      g = (c & (1 << w) - 1).toString(32), c >>= w, h -= w, ws = 1 << 32 - he(a) + h | o << h | c, Ss = g + n;
    } else ws = 1 << g | o << h | c, Ss = n;
  }
  function Cd(n) {
    n.return !== null && (Vi(n, 1), oy(n, 1, 0));
  }
  function Ed(n) {
    for (; n === Ml; ) Ml = Sa[--Ta], Sa[Ta] = null, kl = Sa[--Ta], Sa[Ta] = null;
    for (; n === Pi; ) Pi = jn[--Mn], jn[Mn] = null, Ss = jn[--Mn], jn[Mn] = null, ws = jn[--Mn], jn[Mn] = null;
  }
  var qt = null, dt = null, Ke = false, Li = null, Jn = false, Ad = Error(i(519));
  function zi(n) {
    var a = Error(i(418, ""));
    throw Ur(Nn(a, n)), Ad;
  }
  function ly(n) {
    var a = n.stateNode, o = n.type, c = n.memoizedProps;
    switch (a[Ut] = n, a[tn] = c, o) {
      case "dialog":
        Ie("cancel", a), Ie("close", a);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ie("load", a);
        break;
      case "video":
      case "audio":
        for (o = 0; o < uo.length; o++) Ie(uo[o], a);
        break;
      case "source":
        Ie("error", a);
        break;
      case "img":
      case "image":
      case "link":
        Ie("error", a), Ie("load", a);
        break;
      case "details":
        Ie("toggle", a);
        break;
      case "input":
        Ie("invalid", a), Tg(a, c.value, c.defaultValue, c.checked, c.defaultChecked, c.type, c.name, true), yl(a);
        break;
      case "select":
        Ie("invalid", a);
        break;
      case "textarea":
        Ie("invalid", a), Eg(a, c.value, c.defaultValue, c.children), yl(a);
    }
    o = c.children, typeof o != "string" && typeof o != "number" && typeof o != "bigint" || a.textContent === "" + o || c.suppressHydrationWarning === true || E0(a.textContent, o) ? (c.popover != null && (Ie("beforetoggle", a), Ie("toggle", a)), c.onScroll != null && Ie("scroll", a), c.onScrollEnd != null && Ie("scrollend", a), c.onClick != null && (a.onclick = dc), a = true) : a = false, a || zi(n);
  }
  function cy(n) {
    for (qt = n.return; qt; ) switch (qt.tag) {
      case 5:
      case 13:
        Jn = false;
        return;
      case 27:
      case 3:
        Jn = true;
        return;
      default:
        qt = qt.return;
    }
  }
  function zr(n) {
    if (n !== qt) return false;
    if (!Ke) return cy(n), Ke = true, false;
    var a = n.tag, o;
    if ((o = a !== 3 && a !== 27) && ((o = a === 5) && (o = n.type, o = !(o !== "form" && o !== "button") || Gf(n.type, n.memoizedProps)), o = !o), o && dt && zi(n), cy(n), a === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(i(317));
      e: {
        for (n = n.nextSibling, a = 0; n; ) {
          if (n.nodeType === 8) if (o = n.data, o === "/$") {
            if (a === 0) {
              dt = Bn(n.nextSibling);
              break e;
            }
            a--;
          } else o !== "$" && o !== "$!" && o !== "$?" || a++;
          n = n.nextSibling;
        }
        dt = null;
      }
    } else a === 27 ? (a = dt, ii(n.type) ? (n = Yf, Yf = null, dt = n) : dt = a) : dt = qt ? Bn(n.stateNode.nextSibling) : null;
    return true;
  }
  function Br() {
    dt = qt = null, Ke = false;
  }
  function uy() {
    var n = Li;
    return n !== null && (rn === null ? rn = n : rn.push.apply(rn, n), Li = null), n;
  }
  function Ur(n) {
    Li === null ? Li = [n] : Li.push(n);
  }
  var Nd = ee(null), Bi = null, Ts = null;
  function Gs(n, a, o) {
    ue(Nd, a._currentValue), a._currentValue = o;
  }
  function Cs(n) {
    n._currentValue = Nd.current, de(Nd);
  }
  function _d(n, a, o) {
    for (; n !== null; ) {
      var c = n.alternate;
      if ((n.childLanes & a) !== a ? (n.childLanes |= a, c !== null && (c.childLanes |= a)) : c !== null && (c.childLanes & a) !== a && (c.childLanes |= a), n === o) break;
      n = n.return;
    }
  }
  function jd(n, a, o, c) {
    var h = n.child;
    for (h !== null && (h.return = n); h !== null; ) {
      var g = h.dependencies;
      if (g !== null) {
        var w = h.child;
        g = g.firstContext;
        e: for (; g !== null; ) {
          var E = g;
          g = h;
          for (var R = 0; R < a.length; R++) if (E.context === a[R]) {
            g.lanes |= o, E = g.alternate, E !== null && (E.lanes |= o), _d(g.return, o, n), c || (w = null);
            break e;
          }
          g = E.next;
        }
      } else if (h.tag === 18) {
        if (w = h.return, w === null) throw Error(i(341));
        w.lanes |= o, g = w.alternate, g !== null && (g.lanes |= o), _d(w, o, n), w = null;
      } else w = h.child;
      if (w !== null) w.return = h;
      else for (w = h; w !== null; ) {
        if (w === n) {
          w = null;
          break;
        }
        if (h = w.sibling, h !== null) {
          h.return = w.return, w = h;
          break;
        }
        w = w.return;
      }
      h = w;
    }
  }
  function Ir(n, a, o, c) {
    n = null;
    for (var h = a, g = false; h !== null; ) {
      if (!g) {
        if ((h.flags & 524288) !== 0) g = true;
        else if ((h.flags & 262144) !== 0) break;
      }
      if (h.tag === 10) {
        var w = h.alternate;
        if (w === null) throw Error(i(387));
        if (w = w.memoizedProps, w !== null) {
          var E = h.type;
          dn(h.pendingProps.value, w.value) || (n !== null ? n.push(E) : n = [E]);
        }
      } else if (h === it.current) {
        if (w = h.alternate, w === null) throw Error(i(387));
        w.memoizedState.memoizedState !== h.memoizedState.memoizedState && (n !== null ? n.push(yo) : n = [yo]);
      }
      h = h.return;
    }
    n !== null && jd(a, n, o, c), a.flags |= 262144;
  }
  function Ol(n) {
    for (n = n.firstContext; n !== null; ) {
      if (!dn(n.context._currentValue, n.memoizedValue)) return true;
      n = n.next;
    }
    return false;
  }
  function Ui(n) {
    Bi = n, Ts = null, n = n.dependencies, n !== null && (n.firstContext = null);
  }
  function It(n) {
    return dy(Bi, n);
  }
  function Rl(n, a) {
    return Bi === null && Ui(n), dy(n, a);
  }
  function dy(n, a) {
    var o = a._currentValue;
    if (a = { context: a, memoizedValue: o, next: null }, Ts === null) {
      if (n === null) throw Error(i(308));
      Ts = a, n.dependencies = { lanes: 0, firstContext: a }, n.flags |= 524288;
    } else Ts = Ts.next = a;
    return o;
  }
  var YE = typeof AbortController < "u" ? AbortController : function() {
    var n = [], a = this.signal = { aborted: false, addEventListener: function(o, c) {
      n.push(c);
    } };
    this.abort = function() {
      a.aborted = true, n.forEach(function(o) {
        return o();
      });
    };
  }, XE = e.unstable_scheduleCallback, ZE = e.unstable_NormalPriority, Tt = { $$typeof: j, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function Md() {
    return { controller: new YE(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function Hr(n) {
    n.refCount--, n.refCount === 0 && XE(ZE, function() {
      n.controller.abort();
    });
  }
  var Gr = null, kd = 0, Ca = 0, Ea = null;
  function KE(n, a) {
    if (Gr === null) {
      var o = Gr = [];
      kd = 0, Ca = Df(), Ea = { status: "pending", value: void 0, then: function(c) {
        o.push(c);
      } };
    }
    return kd++, a.then(fy, fy), a;
  }
  function fy() {
    if (--kd === 0 && Gr !== null) {
      Ea !== null && (Ea.status = "fulfilled");
      var n = Gr;
      Gr = null, Ca = 0, Ea = null;
      for (var a = 0; a < n.length; a++) (0, n[a])();
    }
  }
  function QE(n, a) {
    var o = [], c = { status: "pending", value: null, reason: null, then: function(h) {
      o.push(h);
    } };
    return n.then(function() {
      c.status = "fulfilled", c.value = a;
      for (var h = 0; h < o.length; h++) (0, o[h])(a);
    }, function(h) {
      for (c.status = "rejected", c.reason = h, h = 0; h < o.length; h++) (0, o[h])(void 0);
    }), c;
  }
  var hy = V.S;
  V.S = function(n, a) {
    typeof a == "object" && a !== null && typeof a.then == "function" && KE(n, a), hy !== null && hy(n, a);
  };
  var Ii = ee(null);
  function Od() {
    var n = Ii.current;
    return n !== null ? n : at.pooledCache;
  }
  function Dl(n, a) {
    a === null ? ue(Ii, Ii.current) : ue(Ii, a.pool);
  }
  function my() {
    var n = Od();
    return n === null ? null : { parent: Tt._currentValue, pool: n };
  }
  var Fr = Error(i(460)), py = Error(i(474)), Pl = Error(i(542)), Rd = { then: function() {
  } };
  function gy(n) {
    return n = n.status, n === "fulfilled" || n === "rejected";
  }
  function Vl() {
  }
  function yy(n, a, o) {
    switch (o = n[o], o === void 0 ? n.push(a) : o !== a && (a.then(Vl, Vl), a = o), a.status) {
      case "fulfilled":
        return a.value;
      case "rejected":
        throw n = a.reason, xy(n), n;
      default:
        if (typeof a.status == "string") a.then(Vl, Vl);
        else {
          if (n = at, n !== null && 100 < n.shellSuspendCounter) throw Error(i(482));
          n = a, n.status = "pending", n.then(function(c) {
            if (a.status === "pending") {
              var h = a;
              h.status = "fulfilled", h.value = c;
            }
          }, function(c) {
            if (a.status === "pending") {
              var h = a;
              h.status = "rejected", h.reason = c;
            }
          });
        }
        switch (a.status) {
          case "fulfilled":
            return a.value;
          case "rejected":
            throw n = a.reason, xy(n), n;
        }
        throw qr = a, Fr;
    }
  }
  var qr = null;
  function vy() {
    if (qr === null) throw Error(i(459));
    var n = qr;
    return qr = null, n;
  }
  function xy(n) {
    if (n === Fr || n === Pl) throw Error(i(483));
  }
  var Fs = false;
  function Dd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function Pd(n, a) {
    n = n.updateQueue, a.updateQueue === n && (a.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, callbacks: null });
  }
  function qs(n) {
    return { lane: n, tag: 0, payload: null, callback: null, next: null };
  }
  function $s(n, a, o) {
    var c = n.updateQueue;
    if (c === null) return null;
    if (c = c.shared, (Qe & 2) !== 0) {
      var h = c.pending;
      return h === null ? a.next = a : (a.next = h.next, h.next = a), c.pending = a, a = _l(n), ay(n, null, o), a;
    }
    return Nl(n, c, a, o), _l(n);
  }
  function $r(n, a, o) {
    if (a = a.updateQueue, a !== null && (a = a.shared, (o & 4194048) !== 0)) {
      var c = a.lanes;
      c &= n.pendingLanes, o |= c, a.lanes = o, fg(n, o);
    }
  }
  function Vd(n, a) {
    var o = n.updateQueue, c = n.alternate;
    if (c !== null && (c = c.updateQueue, o === c)) {
      var h = null, g = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var w = { lane: o.lane, tag: o.tag, payload: o.payload, callback: null, next: null };
          g === null ? h = g = w : g = g.next = w, o = o.next;
        } while (o !== null);
        g === null ? h = g = a : g = g.next = a;
      } else h = g = a;
      o = { baseState: c.baseState, firstBaseUpdate: h, lastBaseUpdate: g, shared: c.shared, callbacks: c.callbacks }, n.updateQueue = o;
      return;
    }
    n = o.lastBaseUpdate, n === null ? o.firstBaseUpdate = a : n.next = a, o.lastBaseUpdate = a;
  }
  var Ld = false;
  function Yr() {
    if (Ld) {
      var n = Ea;
      if (n !== null) throw n;
    }
  }
  function Xr(n, a, o, c) {
    Ld = false;
    var h = n.updateQueue;
    Fs = false;
    var g = h.firstBaseUpdate, w = h.lastBaseUpdate, E = h.shared.pending;
    if (E !== null) {
      h.shared.pending = null;
      var R = E, $ = R.next;
      R.next = null, w === null ? g = $ : w.next = $, w = R;
      var ne = n.alternate;
      ne !== null && (ne = ne.updateQueue, E = ne.lastBaseUpdate, E !== w && (E === null ? ne.firstBaseUpdate = $ : E.next = $, ne.lastBaseUpdate = R));
    }
    if (g !== null) {
      var ie = h.baseState;
      w = 0, ne = $ = R = null, E = g;
      do {
        var Y = E.lane & -536870913, X = Y !== E.lane;
        if (X ? (He & Y) === Y : (c & Y) === Y) {
          Y !== 0 && Y === Ca && (Ld = true), ne !== null && (ne = ne.next = { lane: 0, tag: E.tag, payload: E.payload, callback: null, next: null });
          e: {
            var ke = n, je = E;
            Y = a;
            var tt = o;
            switch (je.tag) {
              case 1:
                if (ke = je.payload, typeof ke == "function") {
                  ie = ke.call(tt, ie, Y);
                  break e;
                }
                ie = ke;
                break e;
              case 3:
                ke.flags = ke.flags & -65537 | 128;
              case 0:
                if (ke = je.payload, Y = typeof ke == "function" ? ke.call(tt, ie, Y) : ke, Y == null) break e;
                ie = y({}, ie, Y);
                break e;
              case 2:
                Fs = true;
            }
          }
          Y = E.callback, Y !== null && (n.flags |= 64, X && (n.flags |= 8192), X = h.callbacks, X === null ? h.callbacks = [Y] : X.push(Y));
        } else X = { lane: Y, tag: E.tag, payload: E.payload, callback: E.callback, next: null }, ne === null ? ($ = ne = X, R = ie) : ne = ne.next = X, w |= Y;
        if (E = E.next, E === null) {
          if (E = h.shared.pending, E === null) break;
          X = E, E = X.next, X.next = null, h.lastBaseUpdate = X, h.shared.pending = null;
        }
      } while (true);
      ne === null && (R = ie), h.baseState = R, h.firstBaseUpdate = $, h.lastBaseUpdate = ne, g === null && (h.shared.lanes = 0), ei |= w, n.lanes = w, n.memoizedState = ie;
    }
  }
  function by(n, a) {
    if (typeof n != "function") throw Error(i(191, n));
    n.call(a);
  }
  function wy(n, a) {
    var o = n.callbacks;
    if (o !== null) for (n.callbacks = null, n = 0; n < o.length; n++) by(o[n], a);
  }
  var Aa = ee(null), Ll = ee(0);
  function Sy(n, a) {
    n = ks, ue(Ll, n), ue(Aa, a), ks = n | a.baseLanes;
  }
  function zd() {
    ue(Ll, ks), ue(Aa, Aa.current);
  }
  function Bd() {
    ks = Ll.current, de(Aa), de(Ll);
  }
  var Ys = 0, Ve = null, Je = null, yt = null, zl = false, Na = false, Hi = false, Bl = 0, Zr = 0, _a = null, WE = 0;
  function mt() {
    throw Error(i(321));
  }
  function Ud(n, a) {
    if (a === null) return false;
    for (var o = 0; o < a.length && o < n.length; o++) if (!dn(n[o], a[o])) return false;
    return true;
  }
  function Id(n, a, o, c, h, g) {
    return Ys = g, Ve = a, a.memoizedState = null, a.updateQueue = null, a.lanes = 0, V.H = n === null || n.memoizedState === null ? av : rv, Hi = false, g = o(c, h), Hi = false, Na && (g = Cy(a, o, c, h)), Ty(n), g;
  }
  function Ty(n) {
    V.H = ql;
    var a = Je !== null && Je.next !== null;
    if (Ys = 0, yt = Je = Ve = null, zl = false, Zr = 0, _a = null, a) throw Error(i(300));
    n === null || Mt || (n = n.dependencies, n !== null && Ol(n) && (Mt = true));
  }
  function Cy(n, a, o, c) {
    Ve = n;
    var h = 0;
    do {
      if (Na && (_a = null), Zr = 0, Na = false, 25 <= h) throw Error(i(301));
      if (h += 1, yt = Je = null, n.updateQueue != null) {
        var g = n.updateQueue;
        g.lastEffect = null, g.events = null, g.stores = null, g.memoCache != null && (g.memoCache.index = 0);
      }
      V.H = aA, g = a(o, c);
    } while (Na);
    return g;
  }
  function JE() {
    var n = V.H, a = n.useState()[0];
    return a = typeof a.then == "function" ? Kr(a) : a, n = n.useState()[0], (Je !== null ? Je.memoizedState : null) !== n && (Ve.flags |= 1024), a;
  }
  function Hd() {
    var n = Bl !== 0;
    return Bl = 0, n;
  }
  function Gd(n, a, o) {
    a.updateQueue = n.updateQueue, a.flags &= -2053, n.lanes &= ~o;
  }
  function Fd(n) {
    if (zl) {
      for (n = n.memoizedState; n !== null; ) {
        var a = n.queue;
        a !== null && (a.pending = null), n = n.next;
      }
      zl = false;
    }
    Ys = 0, yt = Je = Ve = null, Na = false, Zr = Bl = 0, _a = null;
  }
  function sn() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return yt === null ? Ve.memoizedState = yt = n : yt = yt.next = n, yt;
  }
  function vt() {
    if (Je === null) {
      var n = Ve.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Je.next;
    var a = yt === null ? Ve.memoizedState : yt.next;
    if (a !== null) yt = a, Je = n;
    else {
      if (n === null) throw Ve.alternate === null ? Error(i(467)) : Error(i(310));
      Je = n, n = { memoizedState: Je.memoizedState, baseState: Je.baseState, baseQueue: Je.baseQueue, queue: Je.queue, next: null }, yt === null ? Ve.memoizedState = yt = n : yt = yt.next = n;
    }
    return yt;
  }
  function qd() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Kr(n) {
    var a = Zr;
    return Zr += 1, _a === null && (_a = []), n = yy(_a, n, a), a = Ve, (yt === null ? a.memoizedState : yt.next) === null && (a = a.alternate, V.H = a === null || a.memoizedState === null ? av : rv), n;
  }
  function Ul(n) {
    if (n !== null && typeof n == "object") {
      if (typeof n.then == "function") return Kr(n);
      if (n.$$typeof === j) return It(n);
    }
    throw Error(i(438, String(n)));
  }
  function $d(n) {
    var a = null, o = Ve.updateQueue;
    if (o !== null && (a = o.memoCache), a == null) {
      var c = Ve.alternate;
      c !== null && (c = c.updateQueue, c !== null && (c = c.memoCache, c != null && (a = { data: c.data.map(function(h) {
        return h.slice();
      }), index: 0 })));
    }
    if (a == null && (a = { data: [], index: 0 }), o === null && (o = qd(), Ve.updateQueue = o), o.memoCache = a, o = a.data[a.index], o === void 0) for (o = a.data[a.index] = Array(n), c = 0; c < n; c++) o[c] = G;
    return a.index++, o;
  }
  function Es(n, a) {
    return typeof a == "function" ? a(n) : a;
  }
  function Il(n) {
    var a = vt();
    return Yd(a, Je, n);
  }
  function Yd(n, a, o) {
    var c = n.queue;
    if (c === null) throw Error(i(311));
    c.lastRenderedReducer = o;
    var h = n.baseQueue, g = c.pending;
    if (g !== null) {
      if (h !== null) {
        var w = h.next;
        h.next = g.next, g.next = w;
      }
      a.baseQueue = h = g, c.pending = null;
    }
    if (g = n.baseState, h === null) n.memoizedState = g;
    else {
      a = h.next;
      var E = w = null, R = null, $ = a, ne = false;
      do {
        var ie = $.lane & -536870913;
        if (ie !== $.lane ? (He & ie) === ie : (Ys & ie) === ie) {
          var Y = $.revertLane;
          if (Y === 0) R !== null && (R = R.next = { lane: 0, revertLane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), ie === Ca && (ne = true);
          else if ((Ys & Y) === Y) {
            $ = $.next, Y === Ca && (ne = true);
            continue;
          } else ie = { lane: 0, revertLane: $.revertLane, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }, R === null ? (E = R = ie, w = g) : R = R.next = ie, Ve.lanes |= Y, ei |= Y;
          ie = $.action, Hi && o(g, ie), g = $.hasEagerState ? $.eagerState : o(g, ie);
        } else Y = { lane: ie, revertLane: $.revertLane, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }, R === null ? (E = R = Y, w = g) : R = R.next = Y, Ve.lanes |= ie, ei |= ie;
        $ = $.next;
      } while ($ !== null && $ !== a);
      if (R === null ? w = g : R.next = E, !dn(g, n.memoizedState) && (Mt = true, ne && (o = Ea, o !== null))) throw o;
      n.memoizedState = g, n.baseState = w, n.baseQueue = R, c.lastRenderedState = g;
    }
    return h === null && (c.lanes = 0), [n.memoizedState, c.dispatch];
  }
  function Xd(n) {
    var a = vt(), o = a.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = n;
    var c = o.dispatch, h = o.pending, g = a.memoizedState;
    if (h !== null) {
      o.pending = null;
      var w = h = h.next;
      do
        g = n(g, w.action), w = w.next;
      while (w !== h);
      dn(g, a.memoizedState) || (Mt = true), a.memoizedState = g, a.baseQueue === null && (a.baseState = g), o.lastRenderedState = g;
    }
    return [g, c];
  }
  function Ey(n, a, o) {
    var c = Ve, h = vt(), g = Ke;
    if (g) {
      if (o === void 0) throw Error(i(407));
      o = o();
    } else o = a();
    var w = !dn((Je || h).memoizedState, o);
    w && (h.memoizedState = o, Mt = true), h = h.queue;
    var E = _y.bind(null, c, h, n);
    if (Qr(2048, 8, E, [n]), h.getSnapshot !== a || w || yt !== null && yt.memoizedState.tag & 1) {
      if (c.flags |= 2048, ja(9, Hl(), Ny.bind(null, c, h, o, a), null), at === null) throw Error(i(349));
      g || (Ys & 124) !== 0 || Ay(c, a, o);
    }
    return o;
  }
  function Ay(n, a, o) {
    n.flags |= 16384, n = { getSnapshot: a, value: o }, a = Ve.updateQueue, a === null ? (a = qd(), Ve.updateQueue = a, a.stores = [n]) : (o = a.stores, o === null ? a.stores = [n] : o.push(n));
  }
  function Ny(n, a, o, c) {
    a.value = o, a.getSnapshot = c, jy(a) && My(n);
  }
  function _y(n, a, o) {
    return o(function() {
      jy(a) && My(n);
    });
  }
  function jy(n) {
    var a = n.getSnapshot;
    n = n.value;
    try {
      var o = a();
      return !dn(n, o);
    } catch {
      return true;
    }
  }
  function My(n) {
    var a = ba(n, 2);
    a !== null && yn(a, n, 2);
  }
  function Zd(n) {
    var a = sn();
    if (typeof n == "function") {
      var o = n;
      if (n = o(), Hi) {
        le(true);
        try {
          o();
        } finally {
          le(false);
        }
      }
    }
    return a.memoizedState = a.baseState = n, a.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Es, lastRenderedState: n }, a;
  }
  function ky(n, a, o, c) {
    return n.baseState = o, Yd(n, Je, typeof c == "function" ? c : Es);
  }
  function eA(n, a, o, c, h) {
    if (Fl(n)) throw Error(i(485));
    if (n = a.action, n !== null) {
      var g = { payload: h, action: n, next: null, isTransition: true, status: "pending", value: null, reason: null, listeners: [], then: function(w) {
        g.listeners.push(w);
      } };
      V.T !== null ? o(true) : g.isTransition = false, c(g), o = a.pending, o === null ? (g.next = a.pending = g, Oy(a, g)) : (g.next = o.next, a.pending = o.next = g);
    }
  }
  function Oy(n, a) {
    var o = a.action, c = a.payload, h = n.state;
    if (a.isTransition) {
      var g = V.T, w = {};
      V.T = w;
      try {
        var E = o(h, c), R = V.S;
        R !== null && R(w, E), Ry(n, a, E);
      } catch ($) {
        Kd(n, a, $);
      } finally {
        V.T = g;
      }
    } else try {
      g = o(h, c), Ry(n, a, g);
    } catch ($) {
      Kd(n, a, $);
    }
  }
  function Ry(n, a, o) {
    o !== null && typeof o == "object" && typeof o.then == "function" ? o.then(function(c) {
      Dy(n, a, c);
    }, function(c) {
      return Kd(n, a, c);
    }) : Dy(n, a, o);
  }
  function Dy(n, a, o) {
    a.status = "fulfilled", a.value = o, Py(a), n.state = o, a = n.pending, a !== null && (o = a.next, o === a ? n.pending = null : (o = o.next, a.next = o, Oy(n, o)));
  }
  function Kd(n, a, o) {
    var c = n.pending;
    if (n.pending = null, c !== null) {
      c = c.next;
      do
        a.status = "rejected", a.reason = o, Py(a), a = a.next;
      while (a !== c);
    }
    n.action = null;
  }
  function Py(n) {
    n = n.listeners;
    for (var a = 0; a < n.length; a++) (0, n[a])();
  }
  function Vy(n, a) {
    return a;
  }
  function Ly(n, a) {
    if (Ke) {
      var o = at.formState;
      if (o !== null) {
        e: {
          var c = Ve;
          if (Ke) {
            if (dt) {
              t: {
                for (var h = dt, g = Jn; h.nodeType !== 8; ) {
                  if (!g) {
                    h = null;
                    break t;
                  }
                  if (h = Bn(h.nextSibling), h === null) {
                    h = null;
                    break t;
                  }
                }
                g = h.data, h = g === "F!" || g === "F" ? h : null;
              }
              if (h) {
                dt = Bn(h.nextSibling), c = h.data === "F!";
                break e;
              }
            }
            zi(c);
          }
          c = false;
        }
        c && (a = o[0]);
      }
    }
    return o = sn(), o.memoizedState = o.baseState = a, c = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Vy, lastRenderedState: a }, o.queue = c, o = nv.bind(null, Ve, c), c.dispatch = o, c = Zd(false), g = tf.bind(null, Ve, false, c.queue), c = sn(), h = { state: a, dispatch: null, action: n, pending: null }, c.queue = h, o = eA.bind(null, Ve, h, g, o), h.dispatch = o, c.memoizedState = n, [a, o, false];
  }
  function zy(n) {
    var a = vt();
    return By(a, Je, n);
  }
  function By(n, a, o) {
    if (a = Yd(n, a, Vy)[0], n = Il(Es)[0], typeof a == "object" && a !== null && typeof a.then == "function") try {
      var c = Kr(a);
    } catch (w) {
      throw w === Fr ? Pl : w;
    }
    else c = a;
    a = vt();
    var h = a.queue, g = h.dispatch;
    return o !== a.memoizedState && (Ve.flags |= 2048, ja(9, Hl(), tA.bind(null, h, o), null)), [c, g, n];
  }
  function tA(n, a) {
    n.action = a;
  }
  function Uy(n) {
    var a = vt(), o = Je;
    if (o !== null) return By(a, o, n);
    vt(), a = a.memoizedState, o = vt();
    var c = o.queue.dispatch;
    return o.memoizedState = n, [a, c, false];
  }
  function ja(n, a, o, c) {
    return n = { tag: n, create: o, deps: c, inst: a, next: null }, a = Ve.updateQueue, a === null && (a = qd(), Ve.updateQueue = a), o = a.lastEffect, o === null ? a.lastEffect = n.next = n : (c = o.next, o.next = n, n.next = c, a.lastEffect = n), n;
  }
  function Hl() {
    return { destroy: void 0, resource: void 0 };
  }
  function Iy() {
    return vt().memoizedState;
  }
  function Gl(n, a, o, c) {
    var h = sn();
    c = c === void 0 ? null : c, Ve.flags |= n, h.memoizedState = ja(1 | a, Hl(), o, c);
  }
  function Qr(n, a, o, c) {
    var h = vt();
    c = c === void 0 ? null : c;
    var g = h.memoizedState.inst;
    Je !== null && c !== null && Ud(c, Je.memoizedState.deps) ? h.memoizedState = ja(a, g, o, c) : (Ve.flags |= n, h.memoizedState = ja(1 | a, g, o, c));
  }
  function Hy(n, a) {
    Gl(8390656, 8, n, a);
  }
  function Gy(n, a) {
    Qr(2048, 8, n, a);
  }
  function Fy(n, a) {
    return Qr(4, 2, n, a);
  }
  function qy(n, a) {
    return Qr(4, 4, n, a);
  }
  function $y(n, a) {
    if (typeof a == "function") {
      n = n();
      var o = a(n);
      return function() {
        typeof o == "function" ? o() : a(null);
      };
    }
    if (a != null) return n = n(), a.current = n, function() {
      a.current = null;
    };
  }
  function Yy(n, a, o) {
    o = o != null ? o.concat([n]) : null, Qr(4, 4, $y.bind(null, a, n), o);
  }
  function Qd() {
  }
  function Xy(n, a) {
    var o = vt();
    a = a === void 0 ? null : a;
    var c = o.memoizedState;
    return a !== null && Ud(a, c[1]) ? c[0] : (o.memoizedState = [n, a], n);
  }
  function Zy(n, a) {
    var o = vt();
    a = a === void 0 ? null : a;
    var c = o.memoizedState;
    if (a !== null && Ud(a, c[1])) return c[0];
    if (c = n(), Hi) {
      le(true);
      try {
        n();
      } finally {
        le(false);
      }
    }
    return o.memoizedState = [c, a], c;
  }
  function Wd(n, a, o) {
    return o === void 0 || (Ys & 1073741824) !== 0 ? n.memoizedState = a : (n.memoizedState = o, n = Wv(), Ve.lanes |= n, ei |= n, o);
  }
  function Ky(n, a, o, c) {
    return dn(o, a) ? o : Aa.current !== null ? (n = Wd(n, o, c), dn(n, a) || (Mt = true), n) : (Ys & 42) === 0 ? (Mt = true, n.memoizedState = o) : (n = Wv(), Ve.lanes |= n, ei |= n, a);
  }
  function Qy(n, a, o, c, h) {
    var g = I.p;
    I.p = g !== 0 && 8 > g ? g : 8;
    var w = V.T, E = {};
    V.T = E, tf(n, false, a, o);
    try {
      var R = h(), $ = V.S;
      if ($ !== null && $(E, R), R !== null && typeof R == "object" && typeof R.then == "function") {
        var ne = QE(R, c);
        Wr(n, a, ne, gn(n));
      } else Wr(n, a, c, gn(n));
    } catch (ie) {
      Wr(n, a, { then: function() {
      }, status: "rejected", reason: ie }, gn());
    } finally {
      I.p = g, V.T = w;
    }
  }
  function nA() {
  }
  function Jd(n, a, o, c) {
    if (n.tag !== 5) throw Error(i(476));
    var h = Wy(n).queue;
    Qy(n, h, a, L, o === null ? nA : function() {
      return Jy(n), o(c);
    });
  }
  function Wy(n) {
    var a = n.memoizedState;
    if (a !== null) return a;
    a = { memoizedState: L, baseState: L, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Es, lastRenderedState: L }, next: null };
    var o = {};
    return a.next = { memoizedState: o, baseState: o, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: Es, lastRenderedState: o }, next: null }, n.memoizedState = a, n = n.alternate, n !== null && (n.memoizedState = a), a;
  }
  function Jy(n) {
    var a = Wy(n).next.queue;
    Wr(n, a, {}, gn());
  }
  function ef() {
    return It(yo);
  }
  function ev() {
    return vt().memoizedState;
  }
  function tv() {
    return vt().memoizedState;
  }
  function sA(n) {
    for (var a = n.return; a !== null; ) {
      switch (a.tag) {
        case 24:
        case 3:
          var o = gn();
          n = qs(o);
          var c = $s(a, n, o);
          c !== null && (yn(c, a, o), $r(c, a, o)), a = { cache: Md() }, n.payload = a;
          return;
      }
      a = a.return;
    }
  }
  function iA(n, a, o) {
    var c = gn();
    o = { lane: c, revertLane: 0, action: o, hasEagerState: false, eagerState: null, next: null }, Fl(n) ? sv(a, o) : (o = bd(n, a, o, c), o !== null && (yn(o, n, c), iv(o, a, c)));
  }
  function nv(n, a, o) {
    var c = gn();
    Wr(n, a, o, c);
  }
  function Wr(n, a, o, c) {
    var h = { lane: c, revertLane: 0, action: o, hasEagerState: false, eagerState: null, next: null };
    if (Fl(n)) sv(a, h);
    else {
      var g = n.alternate;
      if (n.lanes === 0 && (g === null || g.lanes === 0) && (g = a.lastRenderedReducer, g !== null)) try {
        var w = a.lastRenderedState, E = g(w, o);
        if (h.hasEagerState = true, h.eagerState = E, dn(E, w)) return Nl(n, a, h, 0), at === null && Al(), false;
      } catch {
      }
      if (o = bd(n, a, h, c), o !== null) return yn(o, n, c), iv(o, a, c), true;
    }
    return false;
  }
  function tf(n, a, o, c) {
    if (c = { lane: 2, revertLane: Df(), action: c, hasEagerState: false, eagerState: null, next: null }, Fl(n)) {
      if (a) throw Error(i(479));
    } else a = bd(n, o, c, 2), a !== null && yn(a, n, 2);
  }
  function Fl(n) {
    var a = n.alternate;
    return n === Ve || a !== null && a === Ve;
  }
  function sv(n, a) {
    Na = zl = true;
    var o = n.pending;
    o === null ? a.next = a : (a.next = o.next, o.next = a), n.pending = a;
  }
  function iv(n, a, o) {
    if ((o & 4194048) !== 0) {
      var c = a.lanes;
      c &= n.pendingLanes, o |= c, a.lanes = o, fg(n, o);
    }
  }
  var ql = { readContext: It, use: Ul, useCallback: mt, useContext: mt, useEffect: mt, useImperativeHandle: mt, useLayoutEffect: mt, useInsertionEffect: mt, useMemo: mt, useReducer: mt, useRef: mt, useState: mt, useDebugValue: mt, useDeferredValue: mt, useTransition: mt, useSyncExternalStore: mt, useId: mt, useHostTransitionStatus: mt, useFormState: mt, useActionState: mt, useOptimistic: mt, useMemoCache: mt, useCacheRefresh: mt }, av = { readContext: It, use: Ul, useCallback: function(n, a) {
    return sn().memoizedState = [n, a === void 0 ? null : a], n;
  }, useContext: It, useEffect: Hy, useImperativeHandle: function(n, a, o) {
    o = o != null ? o.concat([n]) : null, Gl(4194308, 4, $y.bind(null, a, n), o);
  }, useLayoutEffect: function(n, a) {
    return Gl(4194308, 4, n, a);
  }, useInsertionEffect: function(n, a) {
    Gl(4, 2, n, a);
  }, useMemo: function(n, a) {
    var o = sn();
    a = a === void 0 ? null : a;
    var c = n();
    if (Hi) {
      le(true);
      try {
        n();
      } finally {
        le(false);
      }
    }
    return o.memoizedState = [c, a], c;
  }, useReducer: function(n, a, o) {
    var c = sn();
    if (o !== void 0) {
      var h = o(a);
      if (Hi) {
        le(true);
        try {
          o(a);
        } finally {
          le(false);
        }
      }
    } else h = a;
    return c.memoizedState = c.baseState = h, n = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: h }, c.queue = n, n = n.dispatch = iA.bind(null, Ve, n), [c.memoizedState, n];
  }, useRef: function(n) {
    var a = sn();
    return n = { current: n }, a.memoizedState = n;
  }, useState: function(n) {
    n = Zd(n);
    var a = n.queue, o = nv.bind(null, Ve, a);
    return a.dispatch = o, [n.memoizedState, o];
  }, useDebugValue: Qd, useDeferredValue: function(n, a) {
    var o = sn();
    return Wd(o, n, a);
  }, useTransition: function() {
    var n = Zd(false);
    return n = Qy.bind(null, Ve, n.queue, true, false), sn().memoizedState = n, [false, n];
  }, useSyncExternalStore: function(n, a, o) {
    var c = Ve, h = sn();
    if (Ke) {
      if (o === void 0) throw Error(i(407));
      o = o();
    } else {
      if (o = a(), at === null) throw Error(i(349));
      (He & 124) !== 0 || Ay(c, a, o);
    }
    h.memoizedState = o;
    var g = { value: o, getSnapshot: a };
    return h.queue = g, Hy(_y.bind(null, c, g, n), [n]), c.flags |= 2048, ja(9, Hl(), Ny.bind(null, c, g, o, a), null), o;
  }, useId: function() {
    var n = sn(), a = at.identifierPrefix;
    if (Ke) {
      var o = Ss, c = ws;
      o = (c & ~(1 << 32 - he(c) - 1)).toString(32) + o, a = "«" + a + "R" + o, o = Bl++, 0 < o && (a += "H" + o.toString(32)), a += "»";
    } else o = WE++, a = "«" + a + "r" + o.toString(32) + "»";
    return n.memoizedState = a;
  }, useHostTransitionStatus: ef, useFormState: Ly, useActionState: Ly, useOptimistic: function(n) {
    var a = sn();
    a.memoizedState = a.baseState = n;
    var o = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return a.queue = o, a = tf.bind(null, Ve, true, o), o.dispatch = a, [n, a];
  }, useMemoCache: $d, useCacheRefresh: function() {
    return sn().memoizedState = sA.bind(null, Ve);
  } }, rv = { readContext: It, use: Ul, useCallback: Xy, useContext: It, useEffect: Gy, useImperativeHandle: Yy, useInsertionEffect: Fy, useLayoutEffect: qy, useMemo: Zy, useReducer: Il, useRef: Iy, useState: function() {
    return Il(Es);
  }, useDebugValue: Qd, useDeferredValue: function(n, a) {
    var o = vt();
    return Ky(o, Je.memoizedState, n, a);
  }, useTransition: function() {
    var n = Il(Es)[0], a = vt().memoizedState;
    return [typeof n == "boolean" ? n : Kr(n), a];
  }, useSyncExternalStore: Ey, useId: ev, useHostTransitionStatus: ef, useFormState: zy, useActionState: zy, useOptimistic: function(n, a) {
    var o = vt();
    return ky(o, Je, n, a);
  }, useMemoCache: $d, useCacheRefresh: tv }, aA = { readContext: It, use: Ul, useCallback: Xy, useContext: It, useEffect: Gy, useImperativeHandle: Yy, useInsertionEffect: Fy, useLayoutEffect: qy, useMemo: Zy, useReducer: Xd, useRef: Iy, useState: function() {
    return Xd(Es);
  }, useDebugValue: Qd, useDeferredValue: function(n, a) {
    var o = vt();
    return Je === null ? Wd(o, n, a) : Ky(o, Je.memoizedState, n, a);
  }, useTransition: function() {
    var n = Xd(Es)[0], a = vt().memoizedState;
    return [typeof n == "boolean" ? n : Kr(n), a];
  }, useSyncExternalStore: Ey, useId: ev, useHostTransitionStatus: ef, useFormState: Uy, useActionState: Uy, useOptimistic: function(n, a) {
    var o = vt();
    return Je !== null ? ky(o, Je, n, a) : (o.baseState = n, [n, o.queue.dispatch]);
  }, useMemoCache: $d, useCacheRefresh: tv }, Ma = null, Jr = 0;
  function $l(n) {
    var a = Jr;
    return Jr += 1, Ma === null && (Ma = []), yy(Ma, n, a);
  }
  function eo(n, a) {
    a = a.props.ref, n.ref = a !== void 0 ? a : null;
  }
  function Yl(n, a) {
    throw a.$$typeof === v ? Error(i(525)) : (n = Object.prototype.toString.call(a), Error(i(31, n === "[object Object]" ? "object with keys {" + Object.keys(a).join(", ") + "}" : n)));
  }
  function ov(n) {
    var a = n._init;
    return a(n._payload);
  }
  function lv(n) {
    function a(U, z) {
      if (n) {
        var q = U.deletions;
        q === null ? (U.deletions = [z], U.flags |= 16) : q.push(z);
      }
    }
    function o(U, z) {
      if (!n) return null;
      for (; z !== null; ) a(U, z), z = z.sibling;
      return null;
    }
    function c(U) {
      for (var z = /* @__PURE__ */ new Map(); U !== null; ) U.key !== null ? z.set(U.key, U) : z.set(U.index, U), U = U.sibling;
      return z;
    }
    function h(U, z) {
      return U = bs(U, z), U.index = 0, U.sibling = null, U;
    }
    function g(U, z, q) {
      return U.index = q, n ? (q = U.alternate, q !== null ? (q = q.index, q < z ? (U.flags |= 67108866, z) : q) : (U.flags |= 67108866, z)) : (U.flags |= 1048576, z);
    }
    function w(U) {
      return n && U.alternate === null && (U.flags |= 67108866), U;
    }
    function E(U, z, q, se) {
      return z === null || z.tag !== 6 ? (z = Sd(q, U.mode, se), z.return = U, z) : (z = h(z, q), z.return = U, z);
    }
    function R(U, z, q, se) {
      var ve = q.type;
      return ve === T ? ne(U, z, q.props.children, se, q.key) : z !== null && (z.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === k && ov(ve) === z.type) ? (z = h(z, q.props), eo(z, q), z.return = U, z) : (z = jl(q.type, q.key, q.props, null, U.mode, se), eo(z, q), z.return = U, z);
    }
    function $(U, z, q, se) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== q.containerInfo || z.stateNode.implementation !== q.implementation ? (z = Td(q, U.mode, se), z.return = U, z) : (z = h(z, q.children || []), z.return = U, z);
    }
    function ne(U, z, q, se, ve) {
      return z === null || z.tag !== 7 ? (z = Di(q, U.mode, se, ve), z.return = U, z) : (z = h(z, q), z.return = U, z);
    }
    function ie(U, z, q) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint") return z = Sd("" + z, U.mode, q), z.return = U, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case b:
            return q = jl(z.type, z.key, z.props, null, U.mode, q), eo(q, z), q.return = U, q;
          case x:
            return z = Td(z, U.mode, q), z.return = U, z;
          case k:
            var se = z._init;
            return z = se(z._payload), ie(U, z, q);
        }
        if (re(z) || Q(z)) return z = Di(z, U.mode, q, null), z.return = U, z;
        if (typeof z.then == "function") return ie(U, $l(z), q);
        if (z.$$typeof === j) return ie(U, Rl(U, z), q);
        Yl(U, z);
      }
      return null;
    }
    function Y(U, z, q, se) {
      var ve = z !== null ? z.key : null;
      if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint") return ve !== null ? null : E(U, z, "" + q, se);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case b:
            return q.key === ve ? R(U, z, q, se) : null;
          case x:
            return q.key === ve ? $(U, z, q, se) : null;
          case k:
            return ve = q._init, q = ve(q._payload), Y(U, z, q, se);
        }
        if (re(q) || Q(q)) return ve !== null ? null : ne(U, z, q, se, null);
        if (typeof q.then == "function") return Y(U, z, $l(q), se);
        if (q.$$typeof === j) return Y(U, z, Rl(U, q), se);
        Yl(U, q);
      }
      return null;
    }
    function X(U, z, q, se, ve) {
      if (typeof se == "string" && se !== "" || typeof se == "number" || typeof se == "bigint") return U = U.get(q) || null, E(z, U, "" + se, ve);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case b:
            return U = U.get(se.key === null ? q : se.key) || null, R(z, U, se, ve);
          case x:
            return U = U.get(se.key === null ? q : se.key) || null, $(z, U, se, ve);
          case k:
            var ze = se._init;
            return se = ze(se._payload), X(U, z, q, se, ve);
        }
        if (re(se) || Q(se)) return U = U.get(q) || null, ne(z, U, se, ve, null);
        if (typeof se.then == "function") return X(U, z, q, $l(se), ve);
        if (se.$$typeof === j) return X(U, z, q, Rl(z, se), ve);
        Yl(z, se);
      }
      return null;
    }
    function ke(U, z, q, se) {
      for (var ve = null, ze = null, Ee = z, Me = z = 0, Ot = null; Ee !== null && Me < q.length; Me++) {
        Ee.index > Me ? (Ot = Ee, Ee = null) : Ot = Ee.sibling;
        var Ye = Y(U, Ee, q[Me], se);
        if (Ye === null) {
          Ee === null && (Ee = Ot);
          break;
        }
        n && Ee && Ye.alternate === null && a(U, Ee), z = g(Ye, z, Me), ze === null ? ve = Ye : ze.sibling = Ye, ze = Ye, Ee = Ot;
      }
      if (Me === q.length) return o(U, Ee), Ke && Vi(U, Me), ve;
      if (Ee === null) {
        for (; Me < q.length; Me++) Ee = ie(U, q[Me], se), Ee !== null && (z = g(Ee, z, Me), ze === null ? ve = Ee : ze.sibling = Ee, ze = Ee);
        return Ke && Vi(U, Me), ve;
      }
      for (Ee = c(Ee); Me < q.length; Me++) Ot = X(Ee, U, Me, q[Me], se), Ot !== null && (n && Ot.alternate !== null && Ee.delete(Ot.key === null ? Me : Ot.key), z = g(Ot, z, Me), ze === null ? ve = Ot : ze.sibling = Ot, ze = Ot);
      return n && Ee.forEach(function(ci) {
        return a(U, ci);
      }), Ke && Vi(U, Me), ve;
    }
    function je(U, z, q, se) {
      if (q == null) throw Error(i(151));
      for (var ve = null, ze = null, Ee = z, Me = z = 0, Ot = null, Ye = q.next(); Ee !== null && !Ye.done; Me++, Ye = q.next()) {
        Ee.index > Me ? (Ot = Ee, Ee = null) : Ot = Ee.sibling;
        var ci = Y(U, Ee, Ye.value, se);
        if (ci === null) {
          Ee === null && (Ee = Ot);
          break;
        }
        n && Ee && ci.alternate === null && a(U, Ee), z = g(ci, z, Me), ze === null ? ve = ci : ze.sibling = ci, ze = ci, Ee = Ot;
      }
      if (Ye.done) return o(U, Ee), Ke && Vi(U, Me), ve;
      if (Ee === null) {
        for (; !Ye.done; Me++, Ye = q.next()) Ye = ie(U, Ye.value, se), Ye !== null && (z = g(Ye, z, Me), ze === null ? ve = Ye : ze.sibling = Ye, ze = Ye);
        return Ke && Vi(U, Me), ve;
      }
      for (Ee = c(Ee); !Ye.done; Me++, Ye = q.next()) Ye = X(Ee, U, Me, Ye.value, se), Ye !== null && (n && Ye.alternate !== null && Ee.delete(Ye.key === null ? Me : Ye.key), z = g(Ye, z, Me), ze === null ? ve = Ye : ze.sibling = Ye, ze = Ye);
      return n && Ee.forEach(function(rN) {
        return a(U, rN);
      }), Ke && Vi(U, Me), ve;
    }
    function tt(U, z, q, se) {
      if (typeof q == "object" && q !== null && q.type === T && q.key === null && (q = q.props.children), typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case b:
            e: {
              for (var ve = q.key; z !== null; ) {
                if (z.key === ve) {
                  if (ve = q.type, ve === T) {
                    if (z.tag === 7) {
                      o(U, z.sibling), se = h(z, q.props.children), se.return = U, U = se;
                      break e;
                    }
                  } else if (z.elementType === ve || typeof ve == "object" && ve !== null && ve.$$typeof === k && ov(ve) === z.type) {
                    o(U, z.sibling), se = h(z, q.props), eo(se, q), se.return = U, U = se;
                    break e;
                  }
                  o(U, z);
                  break;
                } else a(U, z);
                z = z.sibling;
              }
              q.type === T ? (se = Di(q.props.children, U.mode, se, q.key), se.return = U, U = se) : (se = jl(q.type, q.key, q.props, null, U.mode, se), eo(se, q), se.return = U, U = se);
            }
            return w(U);
          case x:
            e: {
              for (ve = q.key; z !== null; ) {
                if (z.key === ve) if (z.tag === 4 && z.stateNode.containerInfo === q.containerInfo && z.stateNode.implementation === q.implementation) {
                  o(U, z.sibling), se = h(z, q.children || []), se.return = U, U = se;
                  break e;
                } else {
                  o(U, z);
                  break;
                }
                else a(U, z);
                z = z.sibling;
              }
              se = Td(q, U.mode, se), se.return = U, U = se;
            }
            return w(U);
          case k:
            return ve = q._init, q = ve(q._payload), tt(U, z, q, se);
        }
        if (re(q)) return ke(U, z, q, se);
        if (Q(q)) {
          if (ve = Q(q), typeof ve != "function") throw Error(i(150));
          return q = ve.call(q), je(U, z, q, se);
        }
        if (typeof q.then == "function") return tt(U, z, $l(q), se);
        if (q.$$typeof === j) return tt(U, z, Rl(U, q), se);
        Yl(U, q);
      }
      return typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint" ? (q = "" + q, z !== null && z.tag === 6 ? (o(U, z.sibling), se = h(z, q), se.return = U, U = se) : (o(U, z), se = Sd(q, U.mode, se), se.return = U, U = se), w(U)) : o(U, z);
    }
    return function(U, z, q, se) {
      try {
        Jr = 0;
        var ve = tt(U, z, q, se);
        return Ma = null, ve;
      } catch (Ee) {
        if (Ee === Fr || Ee === Pl) throw Ee;
        var ze = fn(29, Ee, null, U.mode);
        return ze.lanes = se, ze.return = U, ze;
      }
    };
  }
  var ka = lv(true), cv = lv(false), kn = ee(null), es = null;
  function Xs(n) {
    var a = n.alternate;
    ue(Ct, Ct.current & 1), ue(kn, n), es === null && (a === null || Aa.current !== null || a.memoizedState !== null) && (es = n);
  }
  function uv(n) {
    if (n.tag === 22) {
      if (ue(Ct, Ct.current), ue(kn, n), es === null) {
        var a = n.alternate;
        a !== null && a.memoizedState !== null && (es = n);
      }
    } else Zs();
  }
  function Zs() {
    ue(Ct, Ct.current), ue(kn, kn.current);
  }
  function As(n) {
    de(kn), es === n && (es = null), de(Ct);
  }
  var Ct = ee(0);
  function Xl(n) {
    for (var a = n; a !== null; ) {
      if (a.tag === 13) {
        var o = a.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || $f(o))) return a;
      } else if (a.tag === 19 && a.memoizedProps.revealOrder !== void 0) {
        if ((a.flags & 128) !== 0) return a;
      } else if (a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === n) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === n) return null;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
    return null;
  }
  function nf(n, a, o, c) {
    a = n.memoizedState, o = o(c, a), o = o == null ? a : y({}, a, o), n.memoizedState = o, n.lanes === 0 && (n.updateQueue.baseState = o);
  }
  var sf = { enqueueSetState: function(n, a, o) {
    n = n._reactInternals;
    var c = gn(), h = qs(c);
    h.payload = a, o != null && (h.callback = o), a = $s(n, h, c), a !== null && (yn(a, n, c), $r(a, n, c));
  }, enqueueReplaceState: function(n, a, o) {
    n = n._reactInternals;
    var c = gn(), h = qs(c);
    h.tag = 1, h.payload = a, o != null && (h.callback = o), a = $s(n, h, c), a !== null && (yn(a, n, c), $r(a, n, c));
  }, enqueueForceUpdate: function(n, a) {
    n = n._reactInternals;
    var o = gn(), c = qs(o);
    c.tag = 2, a != null && (c.callback = a), a = $s(n, c, o), a !== null && (yn(a, n, o), $r(a, n, o));
  } };
  function dv(n, a, o, c, h, g, w) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(c, g, w) : a.prototype && a.prototype.isPureReactComponent ? !Vr(o, c) || !Vr(h, g) : true;
  }
  function fv(n, a, o, c) {
    n = a.state, typeof a.componentWillReceiveProps == "function" && a.componentWillReceiveProps(o, c), typeof a.UNSAFE_componentWillReceiveProps == "function" && a.UNSAFE_componentWillReceiveProps(o, c), a.state !== n && sf.enqueueReplaceState(a, a.state, null);
  }
  function Gi(n, a) {
    var o = a;
    if ("ref" in a) {
      o = {};
      for (var c in a) c !== "ref" && (o[c] = a[c]);
    }
    if (n = n.defaultProps) {
      o === a && (o = y({}, o));
      for (var h in n) o[h] === void 0 && (o[h] = n[h]);
    }
    return o;
  }
  var Zl = typeof reportError == "function" ? reportError : function(n) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var a = new window.ErrorEvent("error", { bubbles: true, cancelable: true, message: typeof n == "object" && n !== null && typeof n.message == "string" ? String(n.message) : String(n), error: n });
      if (!window.dispatchEvent(a)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", n);
      return;
    }
    console.error(n);
  };
  function hv(n) {
    Zl(n);
  }
  function mv(n) {
    console.error(n);
  }
  function pv(n) {
    Zl(n);
  }
  function Kl(n, a) {
    try {
      var o = n.onUncaughtError;
      o(a.value, { componentStack: a.stack });
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  function gv(n, a, o) {
    try {
      var c = n.onCaughtError;
      c(o.value, { componentStack: o.stack, errorBoundary: a.tag === 1 ? a.stateNode : null });
    } catch (h) {
      setTimeout(function() {
        throw h;
      });
    }
  }
  function af(n, a, o) {
    return o = qs(o), o.tag = 3, o.payload = { element: null }, o.callback = function() {
      Kl(n, a);
    }, o;
  }
  function yv(n) {
    return n = qs(n), n.tag = 3, n;
  }
  function vv(n, a, o, c) {
    var h = o.type.getDerivedStateFromError;
    if (typeof h == "function") {
      var g = c.value;
      n.payload = function() {
        return h(g);
      }, n.callback = function() {
        gv(a, o, c);
      };
    }
    var w = o.stateNode;
    w !== null && typeof w.componentDidCatch == "function" && (n.callback = function() {
      gv(a, o, c), typeof h != "function" && (ti === null ? ti = /* @__PURE__ */ new Set([this]) : ti.add(this));
      var E = c.stack;
      this.componentDidCatch(c.value, { componentStack: E !== null ? E : "" });
    });
  }
  function rA(n, a, o, c, h) {
    if (o.flags |= 32768, c !== null && typeof c == "object" && typeof c.then == "function") {
      if (a = o.alternate, a !== null && Ir(a, o, h, true), o = kn.current, o !== null) {
        switch (o.tag) {
          case 13:
            return es === null ? jf() : o.alternate === null && ft === 0 && (ft = 3), o.flags &= -257, o.flags |= 65536, o.lanes = h, c === Rd ? o.flags |= 16384 : (a = o.updateQueue, a === null ? o.updateQueue = /* @__PURE__ */ new Set([c]) : a.add(c), kf(n, c, h)), false;
          case 22:
            return o.flags |= 65536, c === Rd ? o.flags |= 16384 : (a = o.updateQueue, a === null ? (a = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([c]) }, o.updateQueue = a) : (o = a.retryQueue, o === null ? a.retryQueue = /* @__PURE__ */ new Set([c]) : o.add(c)), kf(n, c, h)), false;
        }
        throw Error(i(435, o.tag));
      }
      return kf(n, c, h), jf(), false;
    }
    if (Ke) return a = kn.current, a !== null ? ((a.flags & 65536) === 0 && (a.flags |= 256), a.flags |= 65536, a.lanes = h, c !== Ad && (n = Error(i(422), { cause: c }), Ur(Nn(n, o)))) : (c !== Ad && (a = Error(i(423), { cause: c }), Ur(Nn(a, o))), n = n.current.alternate, n.flags |= 65536, h &= -h, n.lanes |= h, c = Nn(c, o), h = af(n.stateNode, c, h), Vd(n, h), ft !== 4 && (ft = 2)), false;
    var g = Error(i(520), { cause: c });
    if (g = Nn(g, o), oo === null ? oo = [g] : oo.push(g), ft !== 4 && (ft = 2), a === null) return true;
    c = Nn(c, o), o = a;
    do {
      switch (o.tag) {
        case 3:
          return o.flags |= 65536, n = h & -h, o.lanes |= n, n = af(o.stateNode, c, n), Vd(o, n), false;
        case 1:
          if (a = o.type, g = o.stateNode, (o.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || g !== null && typeof g.componentDidCatch == "function" && (ti === null || !ti.has(g)))) return o.flags |= 65536, h &= -h, o.lanes |= h, h = yv(h), vv(h, n, o, c), Vd(o, h), false;
      }
      o = o.return;
    } while (o !== null);
    return false;
  }
  var xv = Error(i(461)), Mt = false;
  function Vt(n, a, o, c) {
    a.child = n === null ? cv(a, null, o, c) : ka(a, n.child, o, c);
  }
  function bv(n, a, o, c, h) {
    o = o.render;
    var g = a.ref;
    if ("ref" in c) {
      var w = {};
      for (var E in c) E !== "ref" && (w[E] = c[E]);
    } else w = c;
    return Ui(a), c = Id(n, a, o, w, g, h), E = Hd(), n !== null && !Mt ? (Gd(n, a, h), Ns(n, a, h)) : (Ke && E && Cd(a), a.flags |= 1, Vt(n, a, c, h), a.child);
  }
  function wv(n, a, o, c, h) {
    if (n === null) {
      var g = o.type;
      return typeof g == "function" && !wd(g) && g.defaultProps === void 0 && o.compare === null ? (a.tag = 15, a.type = g, Sv(n, a, g, c, h)) : (n = jl(o.type, null, c, a, a.mode, h), n.ref = a.ref, n.return = a, a.child = n);
    }
    if (g = n.child, !hf(n, h)) {
      var w = g.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Vr, o(w, c) && n.ref === a.ref) return Ns(n, a, h);
    }
    return a.flags |= 1, n = bs(g, c), n.ref = a.ref, n.return = a, a.child = n;
  }
  function Sv(n, a, o, c, h) {
    if (n !== null) {
      var g = n.memoizedProps;
      if (Vr(g, c) && n.ref === a.ref) if (Mt = false, a.pendingProps = c = g, hf(n, h)) (n.flags & 131072) !== 0 && (Mt = true);
      else return a.lanes = n.lanes, Ns(n, a, h);
    }
    return rf(n, a, o, c, h);
  }
  function Tv(n, a, o) {
    var c = a.pendingProps, h = c.children, g = n !== null ? n.memoizedState : null;
    if (c.mode === "hidden") {
      if ((a.flags & 128) !== 0) {
        if (c = g !== null ? g.baseLanes | o : o, n !== null) {
          for (h = a.child = n.child, g = 0; h !== null; ) g = g | h.lanes | h.childLanes, h = h.sibling;
          a.childLanes = g & ~c;
        } else a.childLanes = 0, a.child = null;
        return Cv(n, a, c, o);
      }
      if ((o & 536870912) !== 0) a.memoizedState = { baseLanes: 0, cachePool: null }, n !== null && Dl(a, g !== null ? g.cachePool : null), g !== null ? Sy(a, g) : zd(), uv(a);
      else return a.lanes = a.childLanes = 536870912, Cv(n, a, g !== null ? g.baseLanes | o : o, o);
    } else g !== null ? (Dl(a, g.cachePool), Sy(a, g), Zs(), a.memoizedState = null) : (n !== null && Dl(a, null), zd(), Zs());
    return Vt(n, a, h, o), a.child;
  }
  function Cv(n, a, o, c) {
    var h = Od();
    return h = h === null ? null : { parent: Tt._currentValue, pool: h }, a.memoizedState = { baseLanes: o, cachePool: h }, n !== null && Dl(a, null), zd(), uv(a), n !== null && Ir(n, a, c, true), null;
  }
  function Ql(n, a) {
    var o = a.ref;
    if (o === null) n !== null && n.ref !== null && (a.flags |= 4194816);
    else {
      if (typeof o != "function" && typeof o != "object") throw Error(i(284));
      (n === null || n.ref !== o) && (a.flags |= 4194816);
    }
  }
  function rf(n, a, o, c, h) {
    return Ui(a), o = Id(n, a, o, c, void 0, h), c = Hd(), n !== null && !Mt ? (Gd(n, a, h), Ns(n, a, h)) : (Ke && c && Cd(a), a.flags |= 1, Vt(n, a, o, h), a.child);
  }
  function Ev(n, a, o, c, h, g) {
    return Ui(a), a.updateQueue = null, o = Cy(a, c, o, h), Ty(n), c = Hd(), n !== null && !Mt ? (Gd(n, a, g), Ns(n, a, g)) : (Ke && c && Cd(a), a.flags |= 1, Vt(n, a, o, g), a.child);
  }
  function Av(n, a, o, c, h) {
    if (Ui(a), a.stateNode === null) {
      var g = wa, w = o.contextType;
      typeof w == "object" && w !== null && (g = It(w)), g = new o(c, g), a.memoizedState = g.state !== null && g.state !== void 0 ? g.state : null, g.updater = sf, a.stateNode = g, g._reactInternals = a, g = a.stateNode, g.props = c, g.state = a.memoizedState, g.refs = {}, Dd(a), w = o.contextType, g.context = typeof w == "object" && w !== null ? It(w) : wa, g.state = a.memoizedState, w = o.getDerivedStateFromProps, typeof w == "function" && (nf(a, o, w, c), g.state = a.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof g.getSnapshotBeforeUpdate == "function" || typeof g.UNSAFE_componentWillMount != "function" && typeof g.componentWillMount != "function" || (w = g.state, typeof g.componentWillMount == "function" && g.componentWillMount(), typeof g.UNSAFE_componentWillMount == "function" && g.UNSAFE_componentWillMount(), w !== g.state && sf.enqueueReplaceState(g, g.state, null), Xr(a, c, g, h), Yr(), g.state = a.memoizedState), typeof g.componentDidMount == "function" && (a.flags |= 4194308), c = true;
    } else if (n === null) {
      g = a.stateNode;
      var E = a.memoizedProps, R = Gi(o, E);
      g.props = R;
      var $ = g.context, ne = o.contextType;
      w = wa, typeof ne == "object" && ne !== null && (w = It(ne));
      var ie = o.getDerivedStateFromProps;
      ne = typeof ie == "function" || typeof g.getSnapshotBeforeUpdate == "function", E = a.pendingProps !== E, ne || typeof g.UNSAFE_componentWillReceiveProps != "function" && typeof g.componentWillReceiveProps != "function" || (E || $ !== w) && fv(a, g, c, w), Fs = false;
      var Y = a.memoizedState;
      g.state = Y, Xr(a, c, g, h), Yr(), $ = a.memoizedState, E || Y !== $ || Fs ? (typeof ie == "function" && (nf(a, o, ie, c), $ = a.memoizedState), (R = Fs || dv(a, o, R, c, Y, $, w)) ? (ne || typeof g.UNSAFE_componentWillMount != "function" && typeof g.componentWillMount != "function" || (typeof g.componentWillMount == "function" && g.componentWillMount(), typeof g.UNSAFE_componentWillMount == "function" && g.UNSAFE_componentWillMount()), typeof g.componentDidMount == "function" && (a.flags |= 4194308)) : (typeof g.componentDidMount == "function" && (a.flags |= 4194308), a.memoizedProps = c, a.memoizedState = $), g.props = c, g.state = $, g.context = w, c = R) : (typeof g.componentDidMount == "function" && (a.flags |= 4194308), c = false);
    } else {
      g = a.stateNode, Pd(n, a), w = a.memoizedProps, ne = Gi(o, w), g.props = ne, ie = a.pendingProps, Y = g.context, $ = o.contextType, R = wa, typeof $ == "object" && $ !== null && (R = It($)), E = o.getDerivedStateFromProps, ($ = typeof E == "function" || typeof g.getSnapshotBeforeUpdate == "function") || typeof g.UNSAFE_componentWillReceiveProps != "function" && typeof g.componentWillReceiveProps != "function" || (w !== ie || Y !== R) && fv(a, g, c, R), Fs = false, Y = a.memoizedState, g.state = Y, Xr(a, c, g, h), Yr();
      var X = a.memoizedState;
      w !== ie || Y !== X || Fs || n !== null && n.dependencies !== null && Ol(n.dependencies) ? (typeof E == "function" && (nf(a, o, E, c), X = a.memoizedState), (ne = Fs || dv(a, o, ne, c, Y, X, R) || n !== null && n.dependencies !== null && Ol(n.dependencies)) ? ($ || typeof g.UNSAFE_componentWillUpdate != "function" && typeof g.componentWillUpdate != "function" || (typeof g.componentWillUpdate == "function" && g.componentWillUpdate(c, X, R), typeof g.UNSAFE_componentWillUpdate == "function" && g.UNSAFE_componentWillUpdate(c, X, R)), typeof g.componentDidUpdate == "function" && (a.flags |= 4), typeof g.getSnapshotBeforeUpdate == "function" && (a.flags |= 1024)) : (typeof g.componentDidUpdate != "function" || w === n.memoizedProps && Y === n.memoizedState || (a.flags |= 4), typeof g.getSnapshotBeforeUpdate != "function" || w === n.memoizedProps && Y === n.memoizedState || (a.flags |= 1024), a.memoizedProps = c, a.memoizedState = X), g.props = c, g.state = X, g.context = R, c = ne) : (typeof g.componentDidUpdate != "function" || w === n.memoizedProps && Y === n.memoizedState || (a.flags |= 4), typeof g.getSnapshotBeforeUpdate != "function" || w === n.memoizedProps && Y === n.memoizedState || (a.flags |= 1024), c = false);
    }
    return g = c, Ql(n, a), c = (a.flags & 128) !== 0, g || c ? (g = a.stateNode, o = c && typeof o.getDerivedStateFromError != "function" ? null : g.render(), a.flags |= 1, n !== null && c ? (a.child = ka(a, n.child, null, h), a.child = ka(a, null, o, h)) : Vt(n, a, o, h), a.memoizedState = g.state, n = a.child) : n = Ns(n, a, h), n;
  }
  function Nv(n, a, o, c) {
    return Br(), a.flags |= 256, Vt(n, a, o, c), a.child;
  }
  var of = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function lf(n) {
    return { baseLanes: n, cachePool: my() };
  }
  function cf(n, a, o) {
    return n = n !== null ? n.childLanes & ~o : 0, a && (n |= On), n;
  }
  function _v(n, a, o) {
    var c = a.pendingProps, h = false, g = (a.flags & 128) !== 0, w;
    if ((w = g) || (w = n !== null && n.memoizedState === null ? false : (Ct.current & 2) !== 0), w && (h = true, a.flags &= -129), w = (a.flags & 32) !== 0, a.flags &= -33, n === null) {
      if (Ke) {
        if (h ? Xs(a) : Zs(), Ke) {
          var E = dt, R;
          if (R = E) {
            e: {
              for (R = E, E = Jn; R.nodeType !== 8; ) {
                if (!E) {
                  E = null;
                  break e;
                }
                if (R = Bn(R.nextSibling), R === null) {
                  E = null;
                  break e;
                }
              }
              E = R;
            }
            E !== null ? (a.memoizedState = { dehydrated: E, treeContext: Pi !== null ? { id: ws, overflow: Ss } : null, retryLane: 536870912, hydrationErrors: null }, R = fn(18, null, null, 0), R.stateNode = E, R.return = a, a.child = R, qt = a, dt = null, R = true) : R = false;
          }
          R || zi(a);
        }
        if (E = a.memoizedState, E !== null && (E = E.dehydrated, E !== null)) return $f(E) ? a.lanes = 32 : a.lanes = 536870912, null;
        As(a);
      }
      return E = c.children, c = c.fallback, h ? (Zs(), h = a.mode, E = Wl({ mode: "hidden", children: E }, h), c = Di(c, h, o, null), E.return = a, c.return = a, E.sibling = c, a.child = E, h = a.child, h.memoizedState = lf(o), h.childLanes = cf(n, w, o), a.memoizedState = of, c) : (Xs(a), uf(a, E));
    }
    if (R = n.memoizedState, R !== null && (E = R.dehydrated, E !== null)) {
      if (g) a.flags & 256 ? (Xs(a), a.flags &= -257, a = df(n, a, o)) : a.memoizedState !== null ? (Zs(), a.child = n.child, a.flags |= 128, a = null) : (Zs(), h = c.fallback, E = a.mode, c = Wl({ mode: "visible", children: c.children }, E), h = Di(h, E, o, null), h.flags |= 2, c.return = a, h.return = a, c.sibling = h, a.child = c, ka(a, n.child, null, o), c = a.child, c.memoizedState = lf(o), c.childLanes = cf(n, w, o), a.memoizedState = of, a = h);
      else if (Xs(a), $f(E)) {
        if (w = E.nextSibling && E.nextSibling.dataset, w) var $ = w.dgst;
        w = $, c = Error(i(419)), c.stack = "", c.digest = w, Ur({ value: c, source: null, stack: null }), a = df(n, a, o);
      } else if (Mt || Ir(n, a, o, false), w = (o & n.childLanes) !== 0, Mt || w) {
        if (w = at, w !== null && (c = o & -o, c = (c & 42) !== 0 ? 1 : $u(c), c = (c & (w.suspendedLanes | o)) !== 0 ? 0 : c, c !== 0 && c !== R.retryLane)) throw R.retryLane = c, ba(n, c), yn(w, n, c), xv;
        E.data === "$?" || jf(), a = df(n, a, o);
      } else E.data === "$?" ? (a.flags |= 192, a.child = n.child, a = null) : (n = R.treeContext, dt = Bn(E.nextSibling), qt = a, Ke = true, Li = null, Jn = false, n !== null && (jn[Mn++] = ws, jn[Mn++] = Ss, jn[Mn++] = Pi, ws = n.id, Ss = n.overflow, Pi = a), a = uf(a, c.children), a.flags |= 4096);
      return a;
    }
    return h ? (Zs(), h = c.fallback, E = a.mode, R = n.child, $ = R.sibling, c = bs(R, { mode: "hidden", children: c.children }), c.subtreeFlags = R.subtreeFlags & 65011712, $ !== null ? h = bs($, h) : (h = Di(h, E, o, null), h.flags |= 2), h.return = a, c.return = a, c.sibling = h, a.child = c, c = h, h = a.child, E = n.child.memoizedState, E === null ? E = lf(o) : (R = E.cachePool, R !== null ? ($ = Tt._currentValue, R = R.parent !== $ ? { parent: $, pool: $ } : R) : R = my(), E = { baseLanes: E.baseLanes | o, cachePool: R }), h.memoizedState = E, h.childLanes = cf(n, w, o), a.memoizedState = of, c) : (Xs(a), o = n.child, n = o.sibling, o = bs(o, { mode: "visible", children: c.children }), o.return = a, o.sibling = null, n !== null && (w = a.deletions, w === null ? (a.deletions = [n], a.flags |= 16) : w.push(n)), a.child = o, a.memoizedState = null, o);
  }
  function uf(n, a) {
    return a = Wl({ mode: "visible", children: a }, n.mode), a.return = n, n.child = a;
  }
  function Wl(n, a) {
    return n = fn(22, n, null, a), n.lanes = 0, n.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }, n;
  }
  function df(n, a, o) {
    return ka(a, n.child, null, o), n = uf(a, a.pendingProps.children), n.flags |= 2, a.memoizedState = null, n;
  }
  function jv(n, a, o) {
    n.lanes |= a;
    var c = n.alternate;
    c !== null && (c.lanes |= a), _d(n.return, a, o);
  }
  function ff(n, a, o, c, h) {
    var g = n.memoizedState;
    g === null ? n.memoizedState = { isBackwards: a, rendering: null, renderingStartTime: 0, last: c, tail: o, tailMode: h } : (g.isBackwards = a, g.rendering = null, g.renderingStartTime = 0, g.last = c, g.tail = o, g.tailMode = h);
  }
  function Mv(n, a, o) {
    var c = a.pendingProps, h = c.revealOrder, g = c.tail;
    if (Vt(n, a, c.children, o), c = Ct.current, (c & 2) !== 0) c = c & 1 | 2, a.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = a.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && jv(n, o, a);
        else if (n.tag === 19) jv(n, o, a);
        else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === a) break e;
        for (; n.sibling === null; ) {
          if (n.return === null || n.return === a) break e;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
      c &= 1;
    }
    switch (ue(Ct, c), h) {
      case "forwards":
        for (o = a.child, h = null; o !== null; ) n = o.alternate, n !== null && Xl(n) === null && (h = o), o = o.sibling;
        o = h, o === null ? (h = a.child, a.child = null) : (h = o.sibling, o.sibling = null), ff(a, false, h, o, g);
        break;
      case "backwards":
        for (o = null, h = a.child, a.child = null; h !== null; ) {
          if (n = h.alternate, n !== null && Xl(n) === null) {
            a.child = h;
            break;
          }
          n = h.sibling, h.sibling = o, o = h, h = n;
        }
        ff(a, true, o, null, g);
        break;
      case "together":
        ff(a, false, null, null, void 0);
        break;
      default:
        a.memoizedState = null;
    }
    return a.child;
  }
  function Ns(n, a, o) {
    if (n !== null && (a.dependencies = n.dependencies), ei |= a.lanes, (o & a.childLanes) === 0) if (n !== null) {
      if (Ir(n, a, o, false), (o & a.childLanes) === 0) return null;
    } else return null;
    if (n !== null && a.child !== n.child) throw Error(i(153));
    if (a.child !== null) {
      for (n = a.child, o = bs(n, n.pendingProps), a.child = o, o.return = a; n.sibling !== null; ) n = n.sibling, o = o.sibling = bs(n, n.pendingProps), o.return = a;
      o.sibling = null;
    }
    return a.child;
  }
  function hf(n, a) {
    return (n.lanes & a) !== 0 ? true : (n = n.dependencies, !!(n !== null && Ol(n)));
  }
  function oA(n, a, o) {
    switch (a.tag) {
      case 3:
        Fe(a, a.stateNode.containerInfo), Gs(a, Tt, n.memoizedState.cache), Br();
        break;
      case 27:
      case 5:
        Cn(a);
        break;
      case 4:
        Fe(a, a.stateNode.containerInfo);
        break;
      case 10:
        Gs(a, a.type, a.memoizedProps.value);
        break;
      case 13:
        var c = a.memoizedState;
        if (c !== null) return c.dehydrated !== null ? (Xs(a), a.flags |= 128, null) : (o & a.child.childLanes) !== 0 ? _v(n, a, o) : (Xs(a), n = Ns(n, a, o), n !== null ? n.sibling : null);
        Xs(a);
        break;
      case 19:
        var h = (n.flags & 128) !== 0;
        if (c = (o & a.childLanes) !== 0, c || (Ir(n, a, o, false), c = (o & a.childLanes) !== 0), h) {
          if (c) return Mv(n, a, o);
          a.flags |= 128;
        }
        if (h = a.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), ue(Ct, Ct.current), c) break;
        return null;
      case 22:
      case 23:
        return a.lanes = 0, Tv(n, a, o);
      case 24:
        Gs(a, Tt, n.memoizedState.cache);
    }
    return Ns(n, a, o);
  }
  function kv(n, a, o) {
    if (n !== null) if (n.memoizedProps !== a.pendingProps) Mt = true;
    else {
      if (!hf(n, o) && (a.flags & 128) === 0) return Mt = false, oA(n, a, o);
      Mt = (n.flags & 131072) !== 0;
    }
    else Mt = false, Ke && (a.flags & 1048576) !== 0 && oy(a, kl, a.index);
    switch (a.lanes = 0, a.tag) {
      case 16:
        e: {
          n = a.pendingProps;
          var c = a.elementType, h = c._init;
          if (c = h(c._payload), a.type = c, typeof c == "function") wd(c) ? (n = Gi(c, n), a.tag = 1, a = Av(null, a, c, n, o)) : (a.tag = 0, a = rf(null, a, c, n, o));
          else {
            if (c != null) {
              if (h = c.$$typeof, h === P) {
                a.tag = 11, a = bv(null, a, c, n, o);
                break e;
              } else if (h === H) {
                a.tag = 14, a = wv(null, a, c, n, o);
                break e;
              }
            }
            throw a = W(c) || c, Error(i(306, a, ""));
          }
        }
        return a;
      case 0:
        return rf(n, a, a.type, a.pendingProps, o);
      case 1:
        return c = a.type, h = Gi(c, a.pendingProps), Av(n, a, c, h, o);
      case 3:
        e: {
          if (Fe(a, a.stateNode.containerInfo), n === null) throw Error(i(387));
          c = a.pendingProps;
          var g = a.memoizedState;
          h = g.element, Pd(n, a), Xr(a, c, null, o);
          var w = a.memoizedState;
          if (c = w.cache, Gs(a, Tt, c), c !== g.cache && jd(a, [Tt], o, true), Yr(), c = w.element, g.isDehydrated) if (g = { element: c, isDehydrated: false, cache: w.cache }, a.updateQueue.baseState = g, a.memoizedState = g, a.flags & 256) {
            a = Nv(n, a, c, o);
            break e;
          } else if (c !== h) {
            h = Nn(Error(i(424)), a), Ur(h), a = Nv(n, a, c, o);
            break e;
          } else for (n = a.stateNode.containerInfo, n.nodeType === 9 ? n = n.body : n = n.nodeName === "HTML" ? n.ownerDocument.body : n, dt = Bn(n.firstChild), qt = a, Ke = true, Li = null, Jn = true, o = cv(a, null, c, o), a.child = o; o; ) o.flags = o.flags & -3 | 4096, o = o.sibling;
          else {
            if (Br(), c === h) {
              a = Ns(n, a, o);
              break e;
            }
            Vt(n, a, c, o);
          }
          a = a.child;
        }
        return a;
      case 26:
        return Ql(n, a), n === null ? (o = P0(a.type, null, a.pendingProps, null)) ? a.memoizedState = o : Ke || (o = a.type, n = a.pendingProps, c = fc(pe.current).createElement(o), c[Ut] = a, c[tn] = n, zt(c, o, n), jt(c), a.stateNode = c) : a.memoizedState = P0(a.type, n.memoizedProps, a.pendingProps, n.memoizedState), null;
      case 27:
        return Cn(a), n === null && Ke && (c = a.stateNode = O0(a.type, a.pendingProps, pe.current), qt = a, Jn = true, h = dt, ii(a.type) ? (Yf = h, dt = Bn(c.firstChild)) : dt = h), Vt(n, a, a.pendingProps.children, o), Ql(n, a), n === null && (a.flags |= 4194304), a.child;
      case 5:
        return n === null && Ke && ((h = c = dt) && (c = PA(c, a.type, a.pendingProps, Jn), c !== null ? (a.stateNode = c, qt = a, dt = Bn(c.firstChild), Jn = false, h = true) : h = false), h || zi(a)), Cn(a), h = a.type, g = a.pendingProps, w = n !== null ? n.memoizedProps : null, c = g.children, Gf(h, g) ? c = null : w !== null && Gf(h, w) && (a.flags |= 32), a.memoizedState !== null && (h = Id(n, a, JE, null, null, o), yo._currentValue = h), Ql(n, a), Vt(n, a, c, o), a.child;
      case 6:
        return n === null && Ke && ((n = o = dt) && (o = VA(o, a.pendingProps, Jn), o !== null ? (a.stateNode = o, qt = a, dt = null, n = true) : n = false), n || zi(a)), null;
      case 13:
        return _v(n, a, o);
      case 4:
        return Fe(a, a.stateNode.containerInfo), c = a.pendingProps, n === null ? a.child = ka(a, null, c, o) : Vt(n, a, c, o), a.child;
      case 11:
        return bv(n, a, a.type, a.pendingProps, o);
      case 7:
        return Vt(n, a, a.pendingProps, o), a.child;
      case 8:
        return Vt(n, a, a.pendingProps.children, o), a.child;
      case 12:
        return Vt(n, a, a.pendingProps.children, o), a.child;
      case 10:
        return c = a.pendingProps, Gs(a, a.type, c.value), Vt(n, a, c.children, o), a.child;
      case 9:
        return h = a.type._context, c = a.pendingProps.children, Ui(a), h = It(h), c = c(h), a.flags |= 1, Vt(n, a, c, o), a.child;
      case 14:
        return wv(n, a, a.type, a.pendingProps, o);
      case 15:
        return Sv(n, a, a.type, a.pendingProps, o);
      case 19:
        return Mv(n, a, o);
      case 31:
        return c = a.pendingProps, o = a.mode, c = { mode: c.mode, children: c.children }, n === null ? (o = Wl(c, o), o.ref = a.ref, a.child = o, o.return = a, a = o) : (o = bs(n.child, c), o.ref = a.ref, a.child = o, o.return = a, a = o), a;
      case 22:
        return Tv(n, a, o);
      case 24:
        return Ui(a), c = It(Tt), n === null ? (h = Od(), h === null && (h = at, g = Md(), h.pooledCache = g, g.refCount++, g !== null && (h.pooledCacheLanes |= o), h = g), a.memoizedState = { parent: c, cache: h }, Dd(a), Gs(a, Tt, h)) : ((n.lanes & o) !== 0 && (Pd(n, a), Xr(a, null, null, o), Yr()), h = n.memoizedState, g = a.memoizedState, h.parent !== c ? (h = { parent: c, cache: c }, a.memoizedState = h, a.lanes === 0 && (a.memoizedState = a.updateQueue.baseState = h), Gs(a, Tt, c)) : (c = g.cache, Gs(a, Tt, c), c !== h.cache && jd(a, [Tt], o, true))), Vt(n, a, a.pendingProps.children, o), a.child;
      case 29:
        throw a.pendingProps;
    }
    throw Error(i(156, a.tag));
  }
  function _s(n) {
    n.flags |= 4;
  }
  function Ov(n, a) {
    if (a.type !== "stylesheet" || (a.state.loading & 4) !== 0) n.flags &= -16777217;
    else if (n.flags |= 16777216, !U0(a)) {
      if (a = kn.current, a !== null && ((He & 4194048) === He ? es !== null : (He & 62914560) !== He && (He & 536870912) === 0 || a !== es)) throw qr = Rd, py;
      n.flags |= 8192;
    }
  }
  function Jl(n, a) {
    a !== null && (n.flags |= 4), n.flags & 16384 && (a = n.tag !== 22 ? ml() : 536870912, n.lanes |= a, Pa |= a);
  }
  function to(n, a) {
    if (!Ke) switch (n.tailMode) {
      case "hidden":
        a = n.tail;
        for (var o = null; a !== null; ) a.alternate !== null && (o = a), a = a.sibling;
        o === null ? n.tail = null : o.sibling = null;
        break;
      case "collapsed":
        o = n.tail;
        for (var c = null; o !== null; ) o.alternate !== null && (c = o), o = o.sibling;
        c === null ? a || n.tail === null ? n.tail = null : n.tail.sibling = null : c.sibling = null;
    }
  }
  function ct(n) {
    var a = n.alternate !== null && n.alternate.child === n.child, o = 0, c = 0;
    if (a) for (var h = n.child; h !== null; ) o |= h.lanes | h.childLanes, c |= h.subtreeFlags & 65011712, c |= h.flags & 65011712, h.return = n, h = h.sibling;
    else for (h = n.child; h !== null; ) o |= h.lanes | h.childLanes, c |= h.subtreeFlags, c |= h.flags, h.return = n, h = h.sibling;
    return n.subtreeFlags |= c, n.childLanes = o, a;
  }
  function lA(n, a, o) {
    var c = a.pendingProps;
    switch (Ed(a), a.tag) {
      case 31:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ct(a), null;
      case 1:
        return ct(a), null;
      case 3:
        return o = a.stateNode, c = null, n !== null && (c = n.memoizedState.cache), a.memoizedState.cache !== c && (a.flags |= 2048), Cs(Tt), Ze(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (n === null || n.child === null) && (zr(a) ? _s(a) : n === null || n.memoizedState.isDehydrated && (a.flags & 256) === 0 || (a.flags |= 1024, uy())), ct(a), null;
      case 26:
        return o = a.memoizedState, n === null ? (_s(a), o !== null ? (ct(a), Ov(a, o)) : (ct(a), a.flags &= -16777217)) : o ? o !== n.memoizedState ? (_s(a), ct(a), Ov(a, o)) : (ct(a), a.flags &= -16777217) : (n.memoizedProps !== c && _s(a), ct(a), a.flags &= -16777217), null;
      case 27:
        Jt(a), o = pe.current;
        var h = a.type;
        if (n !== null && a.stateNode != null) n.memoizedProps !== c && _s(a);
        else {
          if (!c) {
            if (a.stateNode === null) throw Error(i(166));
            return ct(a), null;
          }
          n = we.current, zr(a) ? ly(a) : (n = O0(h, c, o), a.stateNode = n, _s(a));
        }
        return ct(a), null;
      case 5:
        if (Jt(a), o = a.type, n !== null && a.stateNode != null) n.memoizedProps !== c && _s(a);
        else {
          if (!c) {
            if (a.stateNode === null) throw Error(i(166));
            return ct(a), null;
          }
          if (n = we.current, zr(a)) ly(a);
          else {
            switch (h = fc(pe.current), n) {
              case 1:
                n = h.createElementNS("http://www.w3.org/2000/svg", o);
                break;
              case 2:
                n = h.createElementNS("http://www.w3.org/1998/Math/MathML", o);
                break;
              default:
                switch (o) {
                  case "svg":
                    n = h.createElementNS("http://www.w3.org/2000/svg", o);
                    break;
                  case "math":
                    n = h.createElementNS("http://www.w3.org/1998/Math/MathML", o);
                    break;
                  case "script":
                    n = h.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild);
                    break;
                  case "select":
                    n = typeof c.is == "string" ? h.createElement("select", { is: c.is }) : h.createElement("select"), c.multiple ? n.multiple = true : c.size && (n.size = c.size);
                    break;
                  default:
                    n = typeof c.is == "string" ? h.createElement(o, { is: c.is }) : h.createElement(o);
                }
            }
            n[Ut] = a, n[tn] = c;
            e: for (h = a.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6) n.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                h.child.return = h, h = h.child;
                continue;
              }
              if (h === a) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === a) break e;
                h = h.return;
              }
              h.sibling.return = h.return, h = h.sibling;
            }
            a.stateNode = n;
            e: switch (zt(n, o, c), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!c.autoFocus;
                break e;
              case "img":
                n = true;
                break e;
              default:
                n = false;
            }
            n && _s(a);
          }
        }
        return ct(a), a.flags &= -16777217, null;
      case 6:
        if (n && a.stateNode != null) n.memoizedProps !== c && _s(a);
        else {
          if (typeof c != "string" && a.stateNode === null) throw Error(i(166));
          if (n = pe.current, zr(a)) {
            if (n = a.stateNode, o = a.memoizedProps, c = null, h = qt, h !== null) switch (h.tag) {
              case 27:
              case 5:
                c = h.memoizedProps;
            }
            n[Ut] = a, n = !!(n.nodeValue === o || c !== null && c.suppressHydrationWarning === true || E0(n.nodeValue, o)), n || zi(a);
          } else n = fc(n).createTextNode(c), n[Ut] = a, a.stateNode = n;
        }
        return ct(a), null;
      case 13:
        if (c = a.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (h = zr(a), c !== null && c.dehydrated !== null) {
            if (n === null) {
              if (!h) throw Error(i(318));
              if (h = a.memoizedState, h = h !== null ? h.dehydrated : null, !h) throw Error(i(317));
              h[Ut] = a;
            } else Br(), (a.flags & 128) === 0 && (a.memoizedState = null), a.flags |= 4;
            ct(a), h = false;
          } else h = uy(), n !== null && n.memoizedState !== null && (n.memoizedState.hydrationErrors = h), h = true;
          if (!h) return a.flags & 256 ? (As(a), a) : (As(a), null);
        }
        if (As(a), (a.flags & 128) !== 0) return a.lanes = o, a;
        if (o = c !== null, n = n !== null && n.memoizedState !== null, o) {
          c = a.child, h = null, c.alternate !== null && c.alternate.memoizedState !== null && c.alternate.memoizedState.cachePool !== null && (h = c.alternate.memoizedState.cachePool.pool);
          var g = null;
          c.memoizedState !== null && c.memoizedState.cachePool !== null && (g = c.memoizedState.cachePool.pool), g !== h && (c.flags |= 2048);
        }
        return o !== n && o && (a.child.flags |= 8192), Jl(a, a.updateQueue), ct(a), null;
      case 4:
        return Ze(), n === null && zf(a.stateNode.containerInfo), ct(a), null;
      case 10:
        return Cs(a.type), ct(a), null;
      case 19:
        if (de(Ct), h = a.memoizedState, h === null) return ct(a), null;
        if (c = (a.flags & 128) !== 0, g = h.rendering, g === null) if (c) to(h, false);
        else {
          if (ft !== 0 || n !== null && (n.flags & 128) !== 0) for (n = a.child; n !== null; ) {
            if (g = Xl(n), g !== null) {
              for (a.flags |= 128, to(h, false), n = g.updateQueue, a.updateQueue = n, Jl(a, n), a.subtreeFlags = 0, n = o, o = a.child; o !== null; ) ry(o, n), o = o.sibling;
              return ue(Ct, Ct.current & 1 | 2), a.child;
            }
            n = n.sibling;
          }
          h.tail !== null && un() > nc && (a.flags |= 128, c = true, to(h, false), a.lanes = 4194304);
        }
        else {
          if (!c) if (n = Xl(g), n !== null) {
            if (a.flags |= 128, c = true, n = n.updateQueue, a.updateQueue = n, Jl(a, n), to(h, true), h.tail === null && h.tailMode === "hidden" && !g.alternate && !Ke) return ct(a), null;
          } else 2 * un() - h.renderingStartTime > nc && o !== 536870912 && (a.flags |= 128, c = true, to(h, false), a.lanes = 4194304);
          h.isBackwards ? (g.sibling = a.child, a.child = g) : (n = h.last, n !== null ? n.sibling = g : a.child = g, h.last = g);
        }
        return h.tail !== null ? (a = h.tail, h.rendering = a, h.tail = a.sibling, h.renderingStartTime = un(), a.sibling = null, n = Ct.current, ue(Ct, c ? n & 1 | 2 : n & 1), a) : (ct(a), null);
      case 22:
      case 23:
        return As(a), Bd(), c = a.memoizedState !== null, n !== null ? n.memoizedState !== null !== c && (a.flags |= 8192) : c && (a.flags |= 8192), c ? (o & 536870912) !== 0 && (a.flags & 128) === 0 && (ct(a), a.subtreeFlags & 6 && (a.flags |= 8192)) : ct(a), o = a.updateQueue, o !== null && Jl(a, o.retryQueue), o = null, n !== null && n.memoizedState !== null && n.memoizedState.cachePool !== null && (o = n.memoizedState.cachePool.pool), c = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (c = a.memoizedState.cachePool.pool), c !== o && (a.flags |= 2048), n !== null && de(Ii), null;
      case 24:
        return o = null, n !== null && (o = n.memoizedState.cache), a.memoizedState.cache !== o && (a.flags |= 2048), Cs(Tt), ct(a), null;
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(i(156, a.tag));
  }
  function cA(n, a) {
    switch (Ed(a), a.tag) {
      case 1:
        return n = a.flags, n & 65536 ? (a.flags = n & -65537 | 128, a) : null;
      case 3:
        return Cs(Tt), Ze(), n = a.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (a.flags = n & -65537 | 128, a) : null;
      case 26:
      case 27:
      case 5:
        return Jt(a), null;
      case 13:
        if (As(a), n = a.memoizedState, n !== null && n.dehydrated !== null) {
          if (a.alternate === null) throw Error(i(340));
          Br();
        }
        return n = a.flags, n & 65536 ? (a.flags = n & -65537 | 128, a) : null;
      case 19:
        return de(Ct), null;
      case 4:
        return Ze(), null;
      case 10:
        return Cs(a.type), null;
      case 22:
      case 23:
        return As(a), Bd(), n !== null && de(Ii), n = a.flags, n & 65536 ? (a.flags = n & -65537 | 128, a) : null;
      case 24:
        return Cs(Tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Rv(n, a) {
    switch (Ed(a), a.tag) {
      case 3:
        Cs(Tt), Ze();
        break;
      case 26:
      case 27:
      case 5:
        Jt(a);
        break;
      case 4:
        Ze();
        break;
      case 13:
        As(a);
        break;
      case 19:
        de(Ct);
        break;
      case 10:
        Cs(a.type);
        break;
      case 22:
      case 23:
        As(a), Bd(), n !== null && de(Ii);
        break;
      case 24:
        Cs(Tt);
    }
  }
  function no(n, a) {
    try {
      var o = a.updateQueue, c = o !== null ? o.lastEffect : null;
      if (c !== null) {
        var h = c.next;
        o = h;
        do {
          if ((o.tag & n) === n) {
            c = void 0;
            var g = o.create, w = o.inst;
            c = g(), w.destroy = c;
          }
          o = o.next;
        } while (o !== h);
      }
    } catch (E) {
      st(a, a.return, E);
    }
  }
  function Ks(n, a, o) {
    try {
      var c = a.updateQueue, h = c !== null ? c.lastEffect : null;
      if (h !== null) {
        var g = h.next;
        c = g;
        do {
          if ((c.tag & n) === n) {
            var w = c.inst, E = w.destroy;
            if (E !== void 0) {
              w.destroy = void 0, h = a;
              var R = o, $ = E;
              try {
                $();
              } catch (ne) {
                st(h, R, ne);
              }
            }
          }
          c = c.next;
        } while (c !== g);
      }
    } catch (ne) {
      st(a, a.return, ne);
    }
  }
  function Dv(n) {
    var a = n.updateQueue;
    if (a !== null) {
      var o = n.stateNode;
      try {
        wy(a, o);
      } catch (c) {
        st(n, n.return, c);
      }
    }
  }
  function Pv(n, a, o) {
    o.props = Gi(n.type, n.memoizedProps), o.state = n.memoizedState;
    try {
      o.componentWillUnmount();
    } catch (c) {
      st(n, a, c);
    }
  }
  function so(n, a) {
    try {
      var o = n.ref;
      if (o !== null) {
        switch (n.tag) {
          case 26:
          case 27:
          case 5:
            var c = n.stateNode;
            break;
          case 30:
            c = n.stateNode;
            break;
          default:
            c = n.stateNode;
        }
        typeof o == "function" ? n.refCleanup = o(c) : o.current = c;
      }
    } catch (h) {
      st(n, a, h);
    }
  }
  function ts(n, a) {
    var o = n.ref, c = n.refCleanup;
    if (o !== null) if (typeof c == "function") try {
      c();
    } catch (h) {
      st(n, a, h);
    } finally {
      n.refCleanup = null, n = n.alternate, n != null && (n.refCleanup = null);
    }
    else if (typeof o == "function") try {
      o(null);
    } catch (h) {
      st(n, a, h);
    }
    else o.current = null;
  }
  function Vv(n) {
    var a = n.type, o = n.memoizedProps, c = n.stateNode;
    try {
      e: switch (a) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          o.autoFocus && c.focus();
          break e;
        case "img":
          o.src ? c.src = o.src : o.srcSet && (c.srcset = o.srcSet);
      }
    } catch (h) {
      st(n, n.return, h);
    }
  }
  function mf(n, a, o) {
    try {
      var c = n.stateNode;
      MA(c, n.type, o, a), c[tn] = a;
    } catch (h) {
      st(n, n.return, h);
    }
  }
  function Lv(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 26 || n.tag === 27 && ii(n.type) || n.tag === 4;
  }
  function pf(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || Lv(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.tag === 27 && ii(n.type) || n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function gf(n, a, o) {
    var c = n.tag;
    if (c === 5 || c === 6) n = n.stateNode, a ? (o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o).insertBefore(n, a) : (a = o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o, a.appendChild(n), o = o._reactRootContainer, o != null || a.onclick !== null || (a.onclick = dc));
    else if (c !== 4 && (c === 27 && ii(n.type) && (o = n.stateNode, a = null), n = n.child, n !== null)) for (gf(n, a, o), n = n.sibling; n !== null; ) gf(n, a, o), n = n.sibling;
  }
  function ec(n, a, o) {
    var c = n.tag;
    if (c === 5 || c === 6) n = n.stateNode, a ? o.insertBefore(n, a) : o.appendChild(n);
    else if (c !== 4 && (c === 27 && ii(n.type) && (o = n.stateNode), n = n.child, n !== null)) for (ec(n, a, o), n = n.sibling; n !== null; ) ec(n, a, o), n = n.sibling;
  }
  function zv(n) {
    var a = n.stateNode, o = n.memoizedProps;
    try {
      for (var c = n.type, h = a.attributes; h.length; ) a.removeAttributeNode(h[0]);
      zt(a, c, o), a[Ut] = n, a[tn] = o;
    } catch (g) {
      st(n, n.return, g);
    }
  }
  var js = false, pt = false, yf = false, Bv = typeof WeakSet == "function" ? WeakSet : Set, kt = null;
  function uA(n, a) {
    if (n = n.containerInfo, If = vc, n = Kg(n), md(n)) {
      if ("selectionStart" in n) var o = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        o = (o = n.ownerDocument) && o.defaultView || window;
        var c = o.getSelection && o.getSelection();
        if (c && c.rangeCount !== 0) {
          o = c.anchorNode;
          var h = c.anchorOffset, g = c.focusNode;
          c = c.focusOffset;
          try {
            o.nodeType, g.nodeType;
          } catch {
            o = null;
            break e;
          }
          var w = 0, E = -1, R = -1, $ = 0, ne = 0, ie = n, Y = null;
          t: for (; ; ) {
            for (var X; ie !== o || h !== 0 && ie.nodeType !== 3 || (E = w + h), ie !== g || c !== 0 && ie.nodeType !== 3 || (R = w + c), ie.nodeType === 3 && (w += ie.nodeValue.length), (X = ie.firstChild) !== null; ) Y = ie, ie = X;
            for (; ; ) {
              if (ie === n) break t;
              if (Y === o && ++$ === h && (E = w), Y === g && ++ne === c && (R = w), (X = ie.nextSibling) !== null) break;
              ie = Y, Y = ie.parentNode;
            }
            ie = X;
          }
          o = E === -1 || R === -1 ? null : { start: E, end: R };
        } else o = null;
      }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Hf = { focusedElem: n, selectionRange: o }, vc = false, kt = a; kt !== null; ) if (a = kt, n = a.child, (a.subtreeFlags & 1024) !== 0 && n !== null) n.return = a, kt = n;
    else for (; kt !== null; ) {
      switch (a = kt, g = a.alternate, n = a.flags, a.tag) {
        case 0:
          break;
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && g !== null) {
            n = void 0, o = a, h = g.memoizedProps, g = g.memoizedState, c = o.stateNode;
            try {
              var ke = Gi(o.type, h, o.elementType === o.type);
              n = c.getSnapshotBeforeUpdate(ke, g), c.__reactInternalSnapshotBeforeUpdate = n;
            } catch (je) {
              st(o, o.return, je);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (n = a.stateNode.containerInfo, o = n.nodeType, o === 9) qf(n);
            else if (o === 1) switch (n.nodeName) {
              case "HEAD":
              case "HTML":
              case "BODY":
                qf(n);
                break;
              default:
                n.textContent = "";
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        default:
          if ((n & 1024) !== 0) throw Error(i(163));
      }
      if (n = a.sibling, n !== null) {
        n.return = a.return, kt = n;
        break;
      }
      kt = a.return;
    }
  }
  function Uv(n, a, o) {
    var c = o.flags;
    switch (o.tag) {
      case 0:
      case 11:
      case 15:
        Qs(n, o), c & 4 && no(5, o);
        break;
      case 1:
        if (Qs(n, o), c & 4) if (n = o.stateNode, a === null) try {
          n.componentDidMount();
        } catch (w) {
          st(o, o.return, w);
        }
        else {
          var h = Gi(o.type, a.memoizedProps);
          a = a.memoizedState;
          try {
            n.componentDidUpdate(h, a, n.__reactInternalSnapshotBeforeUpdate);
          } catch (w) {
            st(o, o.return, w);
          }
        }
        c & 64 && Dv(o), c & 512 && so(o, o.return);
        break;
      case 3:
        if (Qs(n, o), c & 64 && (n = o.updateQueue, n !== null)) {
          if (a = null, o.child !== null) switch (o.child.tag) {
            case 27:
            case 5:
              a = o.child.stateNode;
              break;
            case 1:
              a = o.child.stateNode;
          }
          try {
            wy(n, a);
          } catch (w) {
            st(o, o.return, w);
          }
        }
        break;
      case 27:
        a === null && c & 4 && zv(o);
      case 26:
      case 5:
        Qs(n, o), a === null && c & 4 && Vv(o), c & 512 && so(o, o.return);
        break;
      case 12:
        Qs(n, o);
        break;
      case 13:
        Qs(n, o), c & 4 && Gv(n, o), c & 64 && (n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null && (o = xA.bind(null, o), LA(n, o))));
        break;
      case 22:
        if (c = o.memoizedState !== null || js, !c) {
          a = a !== null && a.memoizedState !== null || pt, h = js;
          var g = pt;
          js = c, (pt = a) && !g ? Ws(n, o, (o.subtreeFlags & 8772) !== 0) : Qs(n, o), js = h, pt = g;
        }
        break;
      case 30:
        break;
      default:
        Qs(n, o);
    }
  }
  function Iv(n) {
    var a = n.alternate;
    a !== null && (n.alternate = null, Iv(a)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (a = n.stateNode, a !== null && Zu(a)), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  var ot = null, an = false;
  function Ms(n, a, o) {
    for (o = o.child; o !== null; ) Hv(n, a, o), o = o.sibling;
  }
  function Hv(n, a, o) {
    if (oe && typeof oe.onCommitFiberUnmount == "function") try {
      oe.onCommitFiberUnmount(fe, o);
    } catch {
    }
    switch (o.tag) {
      case 26:
        pt || ts(o, a), Ms(n, a, o), o.memoizedState ? o.memoizedState.count-- : o.stateNode && (o = o.stateNode, o.parentNode.removeChild(o));
        break;
      case 27:
        pt || ts(o, a);
        var c = ot, h = an;
        ii(o.type) && (ot = o.stateNode, an = false), Ms(n, a, o), ho(o.stateNode), ot = c, an = h;
        break;
      case 5:
        pt || ts(o, a);
      case 6:
        if (c = ot, h = an, ot = null, Ms(n, a, o), ot = c, an = h, ot !== null) if (an) try {
          (ot.nodeType === 9 ? ot.body : ot.nodeName === "HTML" ? ot.ownerDocument.body : ot).removeChild(o.stateNode);
        } catch (g) {
          st(o, a, g);
        }
        else try {
          ot.removeChild(o.stateNode);
        } catch (g) {
          st(o, a, g);
        }
        break;
      case 18:
        ot !== null && (an ? (n = ot, M0(n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, o.stateNode), wo(n)) : M0(ot, o.stateNode));
        break;
      case 4:
        c = ot, h = an, ot = o.stateNode.containerInfo, an = true, Ms(n, a, o), ot = c, an = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        pt || Ks(2, o, a), pt || Ks(4, o, a), Ms(n, a, o);
        break;
      case 1:
        pt || (ts(o, a), c = o.stateNode, typeof c.componentWillUnmount == "function" && Pv(o, a, c)), Ms(n, a, o);
        break;
      case 21:
        Ms(n, a, o);
        break;
      case 22:
        pt = (c = pt) || o.memoizedState !== null, Ms(n, a, o), pt = c;
        break;
      default:
        Ms(n, a, o);
    }
  }
  function Gv(n, a) {
    if (a.memoizedState === null && (n = a.alternate, n !== null && (n = n.memoizedState, n !== null && (n = n.dehydrated, n !== null)))) try {
      wo(n);
    } catch (o) {
      st(a, a.return, o);
    }
  }
  function dA(n) {
    switch (n.tag) {
      case 13:
      case 19:
        var a = n.stateNode;
        return a === null && (a = n.stateNode = new Bv()), a;
      case 22:
        return n = n.stateNode, a = n._retryCache, a === null && (a = n._retryCache = new Bv()), a;
      default:
        throw Error(i(435, n.tag));
    }
  }
  function vf(n, a) {
    var o = dA(n);
    a.forEach(function(c) {
      var h = bA.bind(null, n, c);
      o.has(c) || (o.add(c), c.then(h, h));
    });
  }
  function hn(n, a) {
    var o = a.deletions;
    if (o !== null) for (var c = 0; c < o.length; c++) {
      var h = o[c], g = n, w = a, E = w;
      e: for (; E !== null; ) {
        switch (E.tag) {
          case 27:
            if (ii(E.type)) {
              ot = E.stateNode, an = false;
              break e;
            }
            break;
          case 5:
            ot = E.stateNode, an = false;
            break e;
          case 3:
          case 4:
            ot = E.stateNode.containerInfo, an = true;
            break e;
        }
        E = E.return;
      }
      if (ot === null) throw Error(i(160));
      Hv(g, w, h), ot = null, an = false, g = h.alternate, g !== null && (g.return = null), h.return = null;
    }
    if (a.subtreeFlags & 13878) for (a = a.child; a !== null; ) Fv(a, n), a = a.sibling;
  }
  var zn = null;
  function Fv(n, a) {
    var o = n.alternate, c = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        hn(a, n), mn(n), c & 4 && (Ks(3, n, n.return), no(3, n), Ks(5, n, n.return));
        break;
      case 1:
        hn(a, n), mn(n), c & 512 && (pt || o === null || ts(o, o.return)), c & 64 && js && (n = n.updateQueue, n !== null && (c = n.callbacks, c !== null && (o = n.shared.hiddenCallbacks, n.shared.hiddenCallbacks = o === null ? c : o.concat(c))));
        break;
      case 26:
        var h = zn;
        if (hn(a, n), mn(n), c & 512 && (pt || o === null || ts(o, o.return)), c & 4) {
          var g = o !== null ? o.memoizedState : null;
          if (c = n.memoizedState, o === null) if (c === null) if (n.stateNode === null) {
            e: {
              c = n.type, o = n.memoizedProps, h = h.ownerDocument || h;
              t: switch (c) {
                case "title":
                  g = h.getElementsByTagName("title")[0], (!g || g[Nr] || g[Ut] || g.namespaceURI === "http://www.w3.org/2000/svg" || g.hasAttribute("itemprop")) && (g = h.createElement(c), h.head.insertBefore(g, h.querySelector("head > title"))), zt(g, c, o), g[Ut] = n, jt(g), c = g;
                  break e;
                case "link":
                  var w = z0("link", "href", h).get(c + (o.href || ""));
                  if (w) {
                    for (var E = 0; E < w.length; E++) if (g = w[E], g.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && g.getAttribute("rel") === (o.rel == null ? null : o.rel) && g.getAttribute("title") === (o.title == null ? null : o.title) && g.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
                      w.splice(E, 1);
                      break t;
                    }
                  }
                  g = h.createElement(c), zt(g, c, o), h.head.appendChild(g);
                  break;
                case "meta":
                  if (w = z0("meta", "content", h).get(c + (o.content || ""))) {
                    for (E = 0; E < w.length; E++) if (g = w[E], g.getAttribute("content") === (o.content == null ? null : "" + o.content) && g.getAttribute("name") === (o.name == null ? null : o.name) && g.getAttribute("property") === (o.property == null ? null : o.property) && g.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && g.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
                      w.splice(E, 1);
                      break t;
                    }
                  }
                  g = h.createElement(c), zt(g, c, o), h.head.appendChild(g);
                  break;
                default:
                  throw Error(i(468, c));
              }
              g[Ut] = n, jt(g), c = g;
            }
            n.stateNode = c;
          } else B0(h, n.type, n.stateNode);
          else n.stateNode = L0(h, c, n.memoizedProps);
          else g !== c ? (g === null ? o.stateNode !== null && (o = o.stateNode, o.parentNode.removeChild(o)) : g.count--, c === null ? B0(h, n.type, n.stateNode) : L0(h, c, n.memoizedProps)) : c === null && n.stateNode !== null && mf(n, n.memoizedProps, o.memoizedProps);
        }
        break;
      case 27:
        hn(a, n), mn(n), c & 512 && (pt || o === null || ts(o, o.return)), o !== null && c & 4 && mf(n, n.memoizedProps, o.memoizedProps);
        break;
      case 5:
        if (hn(a, n), mn(n), c & 512 && (pt || o === null || ts(o, o.return)), n.flags & 32) {
          h = n.stateNode;
          try {
            ha(h, "");
          } catch (X) {
            st(n, n.return, X);
          }
        }
        c & 4 && n.stateNode != null && (h = n.memoizedProps, mf(n, h, o !== null ? o.memoizedProps : h)), c & 1024 && (yf = true);
        break;
      case 6:
        if (hn(a, n), mn(n), c & 4) {
          if (n.stateNode === null) throw Error(i(162));
          c = n.memoizedProps, o = n.stateNode;
          try {
            o.nodeValue = c;
          } catch (X) {
            st(n, n.return, X);
          }
        }
        break;
      case 3:
        if (pc = null, h = zn, zn = hc(a.containerInfo), hn(a, n), zn = h, mn(n), c & 4 && o !== null && o.memoizedState.isDehydrated) try {
          wo(a.containerInfo);
        } catch (X) {
          st(n, n.return, X);
        }
        yf && (yf = false, qv(n));
        break;
      case 4:
        c = zn, zn = hc(n.stateNode.containerInfo), hn(a, n), mn(n), zn = c;
        break;
      case 12:
        hn(a, n), mn(n);
        break;
      case 13:
        hn(a, n), mn(n), n.child.flags & 8192 && n.memoizedState !== null != (o !== null && o.memoizedState !== null) && (Cf = un()), c & 4 && (c = n.updateQueue, c !== null && (n.updateQueue = null, vf(n, c)));
        break;
      case 22:
        h = n.memoizedState !== null;
        var R = o !== null && o.memoizedState !== null, $ = js, ne = pt;
        if (js = $ || h, pt = ne || R, hn(a, n), pt = ne, js = $, mn(n), c & 8192) e: for (a = n.stateNode, a._visibility = h ? a._visibility & -2 : a._visibility | 1, h && (o === null || R || js || pt || Fi(n)), o = null, a = n; ; ) {
          if (a.tag === 5 || a.tag === 26) {
            if (o === null) {
              R = o = a;
              try {
                if (g = R.stateNode, h) w = g.style, typeof w.setProperty == "function" ? w.setProperty("display", "none", "important") : w.display = "none";
                else {
                  E = R.stateNode;
                  var ie = R.memoizedProps.style, Y = ie != null && ie.hasOwnProperty("display") ? ie.display : null;
                  E.style.display = Y == null || typeof Y == "boolean" ? "" : ("" + Y).trim();
                }
              } catch (X) {
                st(R, R.return, X);
              }
            }
          } else if (a.tag === 6) {
            if (o === null) {
              R = a;
              try {
                R.stateNode.nodeValue = h ? "" : R.memoizedProps;
              } catch (X) {
                st(R, R.return, X);
              }
            }
          } else if ((a.tag !== 22 && a.tag !== 23 || a.memoizedState === null || a === n) && a.child !== null) {
            a.child.return = a, a = a.child;
            continue;
          }
          if (a === n) break e;
          for (; a.sibling === null; ) {
            if (a.return === null || a.return === n) break e;
            o === a && (o = null), a = a.return;
          }
          o === a && (o = null), a.sibling.return = a.return, a = a.sibling;
        }
        c & 4 && (c = n.updateQueue, c !== null && (o = c.retryQueue, o !== null && (c.retryQueue = null, vf(n, o))));
        break;
      case 19:
        hn(a, n), mn(n), c & 4 && (c = n.updateQueue, c !== null && (n.updateQueue = null, vf(n, c)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        hn(a, n), mn(n);
    }
  }
  function mn(n) {
    var a = n.flags;
    if (a & 2) {
      try {
        for (var o, c = n.return; c !== null; ) {
          if (Lv(c)) {
            o = c;
            break;
          }
          c = c.return;
        }
        if (o == null) throw Error(i(160));
        switch (o.tag) {
          case 27:
            var h = o.stateNode, g = pf(n);
            ec(n, g, h);
            break;
          case 5:
            var w = o.stateNode;
            o.flags & 32 && (ha(w, ""), o.flags &= -33);
            var E = pf(n);
            ec(n, E, w);
            break;
          case 3:
          case 4:
            var R = o.stateNode.containerInfo, $ = pf(n);
            gf(n, $, R);
            break;
          default:
            throw Error(i(161));
        }
      } catch (ne) {
        st(n, n.return, ne);
      }
      n.flags &= -3;
    }
    a & 4096 && (n.flags &= -4097);
  }
  function qv(n) {
    if (n.subtreeFlags & 1024) for (n = n.child; n !== null; ) {
      var a = n;
      qv(a), a.tag === 5 && a.flags & 1024 && a.stateNode.reset(), n = n.sibling;
    }
  }
  function Qs(n, a) {
    if (a.subtreeFlags & 8772) for (a = a.child; a !== null; ) Uv(n, a.alternate, a), a = a.sibling;
  }
  function Fi(n) {
    for (n = n.child; n !== null; ) {
      var a = n;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ks(4, a, a.return), Fi(a);
          break;
        case 1:
          ts(a, a.return);
          var o = a.stateNode;
          typeof o.componentWillUnmount == "function" && Pv(a, a.return, o), Fi(a);
          break;
        case 27:
          ho(a.stateNode);
        case 26:
        case 5:
          ts(a, a.return), Fi(a);
          break;
        case 22:
          a.memoizedState === null && Fi(a);
          break;
        case 30:
          Fi(a);
          break;
        default:
          Fi(a);
      }
      n = n.sibling;
    }
  }
  function Ws(n, a, o) {
    for (o = o && (a.subtreeFlags & 8772) !== 0, a = a.child; a !== null; ) {
      var c = a.alternate, h = n, g = a, w = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Ws(h, g, o), no(4, g);
          break;
        case 1:
          if (Ws(h, g, o), c = g, h = c.stateNode, typeof h.componentDidMount == "function") try {
            h.componentDidMount();
          } catch ($) {
            st(c, c.return, $);
          }
          if (c = g, h = c.updateQueue, h !== null) {
            var E = c.stateNode;
            try {
              var R = h.shared.hiddenCallbacks;
              if (R !== null) for (h.shared.hiddenCallbacks = null, h = 0; h < R.length; h++) by(R[h], E);
            } catch ($) {
              st(c, c.return, $);
            }
          }
          o && w & 64 && Dv(g), so(g, g.return);
          break;
        case 27:
          zv(g);
        case 26:
        case 5:
          Ws(h, g, o), o && c === null && w & 4 && Vv(g), so(g, g.return);
          break;
        case 12:
          Ws(h, g, o);
          break;
        case 13:
          Ws(h, g, o), o && w & 4 && Gv(h, g);
          break;
        case 22:
          g.memoizedState === null && Ws(h, g, o), so(g, g.return);
          break;
        case 30:
          break;
        default:
          Ws(h, g, o);
      }
      a = a.sibling;
    }
  }
  function xf(n, a) {
    var o = null;
    n !== null && n.memoizedState !== null && n.memoizedState.cachePool !== null && (o = n.memoizedState.cachePool.pool), n = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (n = a.memoizedState.cachePool.pool), n !== o && (n != null && n.refCount++, o != null && Hr(o));
  }
  function bf(n, a) {
    n = null, a.alternate !== null && (n = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== n && (a.refCount++, n != null && Hr(n));
  }
  function ns(n, a, o, c) {
    if (a.subtreeFlags & 10256) for (a = a.child; a !== null; ) $v(n, a, o, c), a = a.sibling;
  }
  function $v(n, a, o, c) {
    var h = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        ns(n, a, o, c), h & 2048 && no(9, a);
        break;
      case 1:
        ns(n, a, o, c);
        break;
      case 3:
        ns(n, a, o, c), h & 2048 && (n = null, a.alternate !== null && (n = a.alternate.memoizedState.cache), a = a.memoizedState.cache, a !== n && (a.refCount++, n != null && Hr(n)));
        break;
      case 12:
        if (h & 2048) {
          ns(n, a, o, c), n = a.stateNode;
          try {
            var g = a.memoizedProps, w = g.id, E = g.onPostCommit;
            typeof E == "function" && E(w, a.alternate === null ? "mount" : "update", n.passiveEffectDuration, -0);
          } catch (R) {
            st(a, a.return, R);
          }
        } else ns(n, a, o, c);
        break;
      case 13:
        ns(n, a, o, c);
        break;
      case 23:
        break;
      case 22:
        g = a.stateNode, w = a.alternate, a.memoizedState !== null ? g._visibility & 2 ? ns(n, a, o, c) : io(n, a) : g._visibility & 2 ? ns(n, a, o, c) : (g._visibility |= 2, Oa(n, a, o, c, (a.subtreeFlags & 10256) !== 0)), h & 2048 && xf(w, a);
        break;
      case 24:
        ns(n, a, o, c), h & 2048 && bf(a.alternate, a);
        break;
      default:
        ns(n, a, o, c);
    }
  }
  function Oa(n, a, o, c, h) {
    for (h = h && (a.subtreeFlags & 10256) !== 0, a = a.child; a !== null; ) {
      var g = n, w = a, E = o, R = c, $ = w.flags;
      switch (w.tag) {
        case 0:
        case 11:
        case 15:
          Oa(g, w, E, R, h), no(8, w);
          break;
        case 23:
          break;
        case 22:
          var ne = w.stateNode;
          w.memoizedState !== null ? ne._visibility & 2 ? Oa(g, w, E, R, h) : io(g, w) : (ne._visibility |= 2, Oa(g, w, E, R, h)), h && $ & 2048 && xf(w.alternate, w);
          break;
        case 24:
          Oa(g, w, E, R, h), h && $ & 2048 && bf(w.alternate, w);
          break;
        default:
          Oa(g, w, E, R, h);
      }
      a = a.sibling;
    }
  }
  function io(n, a) {
    if (a.subtreeFlags & 10256) for (a = a.child; a !== null; ) {
      var o = n, c = a, h = c.flags;
      switch (c.tag) {
        case 22:
          io(o, c), h & 2048 && xf(c.alternate, c);
          break;
        case 24:
          io(o, c), h & 2048 && bf(c.alternate, c);
          break;
        default:
          io(o, c);
      }
      a = a.sibling;
    }
  }
  var ao = 8192;
  function Ra(n) {
    if (n.subtreeFlags & ao) for (n = n.child; n !== null; ) Yv(n), n = n.sibling;
  }
  function Yv(n) {
    switch (n.tag) {
      case 26:
        Ra(n), n.flags & ao && n.memoizedState !== null && KA(zn, n.memoizedState, n.memoizedProps);
        break;
      case 5:
        Ra(n);
        break;
      case 3:
      case 4:
        var a = zn;
        zn = hc(n.stateNode.containerInfo), Ra(n), zn = a;
        break;
      case 22:
        n.memoizedState === null && (a = n.alternate, a !== null && a.memoizedState !== null ? (a = ao, ao = 16777216, Ra(n), ao = a) : Ra(n));
        break;
      default:
        Ra(n);
    }
  }
  function Xv(n) {
    var a = n.alternate;
    if (a !== null && (n = a.child, n !== null)) {
      a.child = null;
      do
        a = n.sibling, n.sibling = null, n = a;
      while (n !== null);
    }
  }
  function ro(n) {
    var a = n.deletions;
    if ((n.flags & 16) !== 0) {
      if (a !== null) for (var o = 0; o < a.length; o++) {
        var c = a[o];
        kt = c, Kv(c, n);
      }
      Xv(n);
    }
    if (n.subtreeFlags & 10256) for (n = n.child; n !== null; ) Zv(n), n = n.sibling;
  }
  function Zv(n) {
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ro(n), n.flags & 2048 && Ks(9, n, n.return);
        break;
      case 3:
        ro(n);
        break;
      case 12:
        ro(n);
        break;
      case 22:
        var a = n.stateNode;
        n.memoizedState !== null && a._visibility & 2 && (n.return === null || n.return.tag !== 13) ? (a._visibility &= -3, tc(n)) : ro(n);
        break;
      default:
        ro(n);
    }
  }
  function tc(n) {
    var a = n.deletions;
    if ((n.flags & 16) !== 0) {
      if (a !== null) for (var o = 0; o < a.length; o++) {
        var c = a[o];
        kt = c, Kv(c, n);
      }
      Xv(n);
    }
    for (n = n.child; n !== null; ) {
      switch (a = n, a.tag) {
        case 0:
        case 11:
        case 15:
          Ks(8, a, a.return), tc(a);
          break;
        case 22:
          o = a.stateNode, o._visibility & 2 && (o._visibility &= -3, tc(a));
          break;
        default:
          tc(a);
      }
      n = n.sibling;
    }
  }
  function Kv(n, a) {
    for (; kt !== null; ) {
      var o = kt;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Ks(8, o, a);
          break;
        case 23:
        case 22:
          if (o.memoizedState !== null && o.memoizedState.cachePool !== null) {
            var c = o.memoizedState.cachePool.pool;
            c != null && c.refCount++;
          }
          break;
        case 24:
          Hr(o.memoizedState.cache);
      }
      if (c = o.child, c !== null) c.return = o, kt = c;
      else e: for (o = n; kt !== null; ) {
        c = kt;
        var h = c.sibling, g = c.return;
        if (Iv(c), c === o) {
          kt = null;
          break e;
        }
        if (h !== null) {
          h.return = g, kt = h;
          break e;
        }
        kt = g;
      }
    }
  }
  var fA = { getCacheForType: function(n) {
    var a = It(Tt), o = a.data.get(n);
    return o === void 0 && (o = n(), a.data.set(n, o)), o;
  } }, hA = typeof WeakMap == "function" ? WeakMap : Map, Qe = 0, at = null, Ue = null, He = 0, We = 0, pn = null, Js = false, Da = false, wf = false, ks = 0, ft = 0, ei = 0, qi = 0, Sf = 0, On = 0, Pa = 0, oo = null, rn = null, Tf = false, Cf = 0, nc = 1 / 0, sc = null, ti = null, Lt = 0, ni = null, Va = null, La = 0, Ef = 0, Af = null, Qv = null, lo = 0, Nf = null;
  function gn() {
    if ((Qe & 2) !== 0 && He !== 0) return He & -He;
    if (V.T !== null) {
      var n = Ca;
      return n !== 0 ? n : Df();
    }
    return hg();
  }
  function Wv() {
    On === 0 && (On = (He & 536870912) === 0 || Ke ? Er() : 536870912);
    var n = kn.current;
    return n !== null && (n.flags |= 32), On;
  }
  function yn(n, a, o) {
    (n === at && (We === 2 || We === 9) || n.cancelPendingCommit !== null) && (za(n, 0), si(n, He, On, false)), Ar(n, o), ((Qe & 2) === 0 || n !== at) && (n === at && ((Qe & 2) === 0 && (qi |= o), ft === 4 && si(n, He, On, false)), ss(n));
  }
  function Jv(n, a, o) {
    if ((Qe & 6) !== 0) throw Error(i(327));
    var c = !o && (a & 124) === 0 && (a & n.expiredLanes) === 0 || ys(n, a), h = c ? gA(n, a) : Mf(n, a, true), g = c;
    do {
      if (h === 0) {
        Da && !c && si(n, a, 0, false);
        break;
      } else {
        if (o = n.current.alternate, g && !mA(o)) {
          h = Mf(n, a, false), g = false;
          continue;
        }
        if (h === 2) {
          if (g = a, n.errorRecoveryDisabledLanes & g) var w = 0;
          else w = n.pendingLanes & -536870913, w = w !== 0 ? w : w & 536870912 ? 536870912 : 0;
          if (w !== 0) {
            a = w;
            e: {
              var E = n;
              h = oo;
              var R = E.current.memoizedState.isDehydrated;
              if (R && (za(E, w).flags |= 256), w = Mf(E, w, false), w !== 2) {
                if (wf && !R) {
                  E.errorRecoveryDisabledLanes |= g, qi |= g, h = 4;
                  break e;
                }
                g = rn, rn = h, g !== null && (rn === null ? rn = g : rn.push.apply(rn, g));
              }
              h = w;
            }
            if (g = false, h !== 2) continue;
          }
        }
        if (h === 1) {
          za(n, 0), si(n, a, 0, true);
          break;
        }
        e: {
          switch (c = n, g = h, g) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((a & 4194048) !== a) break;
            case 6:
              si(c, a, On, !Js);
              break e;
            case 2:
              rn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((a & 62914560) === a && (h = Cf + 300 - un(), 10 < h)) {
            if (si(c, a, On, !Js), Us(c, 0, true) !== 0) break e;
            c.timeoutHandle = _0(e0.bind(null, c, o, rn, sc, Tf, a, On, qi, Pa, Js, g, 2, -0, 0), h);
            break e;
          }
          e0(c, o, rn, sc, Tf, a, On, qi, Pa, Js, g, 0, -0, 0);
        }
      }
      break;
    } while (true);
    ss(n);
  }
  function e0(n, a, o, c, h, g, w, E, R, $, ne, ie, Y, X) {
    if (n.timeoutHandle = -1, ie = a.subtreeFlags, (ie & 8192 || (ie & 16785408) === 16785408) && (go = { stylesheets: null, count: 0, unsuspend: ZA }, Yv(a), ie = QA(), ie !== null)) {
      n.cancelPendingCommit = ie(o0.bind(null, n, a, g, o, c, h, w, E, R, ne, 1, Y, X)), si(n, g, w, !$);
      return;
    }
    o0(n, a, g, o, c, h, w, E, R);
  }
  function mA(n) {
    for (var a = n; ; ) {
      var o = a.tag;
      if ((o === 0 || o === 11 || o === 15) && a.flags & 16384 && (o = a.updateQueue, o !== null && (o = o.stores, o !== null))) for (var c = 0; c < o.length; c++) {
        var h = o[c], g = h.getSnapshot;
        h = h.value;
        try {
          if (!dn(g(), h)) return false;
        } catch {
          return false;
        }
      }
      if (o = a.child, a.subtreeFlags & 16384 && o !== null) o.return = a, a = o;
      else {
        if (a === n) break;
        for (; a.sibling === null; ) {
          if (a.return === null || a.return === n) return true;
          a = a.return;
        }
        a.sibling.return = a.return, a = a.sibling;
      }
    }
    return true;
  }
  function si(n, a, o, c) {
    a &= ~Sf, a &= ~qi, n.suspendedLanes |= a, n.pingedLanes &= ~a, c && (n.warmLanes |= a), c = n.expirationTimes;
    for (var h = a; 0 < h; ) {
      var g = 31 - he(h), w = 1 << g;
      c[g] = -1, h &= ~w;
    }
    o !== 0 && dg(n, o, a);
  }
  function ic() {
    return (Qe & 6) === 0 ? (co(0), false) : true;
  }
  function _f() {
    if (Ue !== null) {
      if (We === 0) var n = Ue.return;
      else n = Ue, Ts = Bi = null, Fd(n), Ma = null, Jr = 0, n = Ue;
      for (; n !== null; ) Rv(n.alternate, n), n = n.return;
      Ue = null;
    }
  }
  function za(n, a) {
    var o = n.timeoutHandle;
    o !== -1 && (n.timeoutHandle = -1, OA(o)), o = n.cancelPendingCommit, o !== null && (n.cancelPendingCommit = null, o()), _f(), at = n, Ue = o = bs(n.current, null), He = a, We = 0, pn = null, Js = false, Da = ys(n, a), wf = false, Pa = On = Sf = qi = ei = ft = 0, rn = oo = null, Tf = false, (a & 8) !== 0 && (a |= a & 32);
    var c = n.entangledLanes;
    if (c !== 0) for (n = n.entanglements, c &= a; 0 < c; ) {
      var h = 31 - he(c), g = 1 << h;
      a |= n[h], c &= ~g;
    }
    return ks = a, Al(), o;
  }
  function t0(n, a) {
    Ve = null, V.H = ql, a === Fr || a === Pl ? (a = vy(), We = 3) : a === py ? (a = vy(), We = 4) : We = a === xv ? 8 : a !== null && typeof a == "object" && typeof a.then == "function" ? 6 : 1, pn = a, Ue === null && (ft = 1, Kl(n, Nn(a, n.current)));
  }
  function n0() {
    var n = V.H;
    return V.H = ql, n === null ? ql : n;
  }
  function s0() {
    var n = V.A;
    return V.A = fA, n;
  }
  function jf() {
    ft = 4, Js || (He & 4194048) !== He && kn.current !== null || (Da = true), (ei & 134217727) === 0 && (qi & 134217727) === 0 || at === null || si(at, He, On, false);
  }
  function Mf(n, a, o) {
    var c = Qe;
    Qe |= 2;
    var h = n0(), g = s0();
    (at !== n || He !== a) && (sc = null, za(n, a)), a = false;
    var w = ft;
    e: do
      try {
        if (We !== 0 && Ue !== null) {
          var E = Ue, R = pn;
          switch (We) {
            case 8:
              _f(), w = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              kn.current === null && (a = true);
              var $ = We;
              if (We = 0, pn = null, Ba(n, E, R, $), o && Da) {
                w = 0;
                break e;
              }
              break;
            default:
              $ = We, We = 0, pn = null, Ba(n, E, R, $);
          }
        }
        pA(), w = ft;
        break;
      } catch (ne) {
        t0(n, ne);
      }
    while (true);
    return a && n.shellSuspendCounter++, Ts = Bi = null, Qe = c, V.H = h, V.A = g, Ue === null && (at = null, He = 0, Al()), w;
  }
  function pA() {
    for (; Ue !== null; ) i0(Ue);
  }
  function gA(n, a) {
    var o = Qe;
    Qe |= 2;
    var c = n0(), h = s0();
    at !== n || He !== a ? (sc = null, nc = un() + 500, za(n, a)) : Da = ys(n, a);
    e: do
      try {
        if (We !== 0 && Ue !== null) {
          a = Ue;
          var g = pn;
          t: switch (We) {
            case 1:
              We = 0, pn = null, Ba(n, a, g, 1);
              break;
            case 2:
            case 9:
              if (gy(g)) {
                We = 0, pn = null, a0(a);
                break;
              }
              a = function() {
                We !== 2 && We !== 9 || at !== n || (We = 7), ss(n);
              }, g.then(a, a);
              break e;
            case 3:
              We = 7;
              break e;
            case 4:
              We = 5;
              break e;
            case 7:
              gy(g) ? (We = 0, pn = null, a0(a)) : (We = 0, pn = null, Ba(n, a, g, 7));
              break;
            case 5:
              var w = null;
              switch (Ue.tag) {
                case 26:
                  w = Ue.memoizedState;
                case 5:
                case 27:
                  var E = Ue;
                  if (!w || U0(w)) {
                    We = 0, pn = null;
                    var R = E.sibling;
                    if (R !== null) Ue = R;
                    else {
                      var $ = E.return;
                      $ !== null ? (Ue = $, ac($)) : Ue = null;
                    }
                    break t;
                  }
              }
              We = 0, pn = null, Ba(n, a, g, 5);
              break;
            case 6:
              We = 0, pn = null, Ba(n, a, g, 6);
              break;
            case 8:
              _f(), ft = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        yA();
        break;
      } catch (ne) {
        t0(n, ne);
      }
    while (true);
    return Ts = Bi = null, V.H = c, V.A = h, Qe = o, Ue !== null ? 0 : (at = null, He = 0, Al(), ft);
  }
  function yA() {
    for (; Ue !== null && !cl(); ) i0(Ue);
  }
  function i0(n) {
    var a = kv(n.alternate, n, ks);
    n.memoizedProps = n.pendingProps, a === null ? ac(n) : Ue = a;
  }
  function a0(n) {
    var a = n, o = a.alternate;
    switch (a.tag) {
      case 15:
      case 0:
        a = Ev(o, a, a.pendingProps, a.type, void 0, He);
        break;
      case 11:
        a = Ev(o, a, a.pendingProps, a.type.render, a.ref, He);
        break;
      case 5:
        Fd(a);
      default:
        Rv(o, a), a = Ue = ry(a, ks), a = kv(o, a, ks);
    }
    n.memoizedProps = n.pendingProps, a === null ? ac(n) : Ue = a;
  }
  function Ba(n, a, o, c) {
    Ts = Bi = null, Fd(a), Ma = null, Jr = 0;
    var h = a.return;
    try {
      if (rA(n, h, a, o, He)) {
        ft = 1, Kl(n, Nn(o, n.current)), Ue = null;
        return;
      }
    } catch (g) {
      if (h !== null) throw Ue = h, g;
      ft = 1, Kl(n, Nn(o, n.current)), Ue = null;
      return;
    }
    a.flags & 32768 ? (Ke || c === 1 ? n = true : Da || (He & 536870912) !== 0 ? n = false : (Js = n = true, (c === 2 || c === 9 || c === 3 || c === 6) && (c = kn.current, c !== null && c.tag === 13 && (c.flags |= 16384))), r0(a, n)) : ac(a);
  }
  function ac(n) {
    var a = n;
    do {
      if ((a.flags & 32768) !== 0) {
        r0(a, Js);
        return;
      }
      n = a.return;
      var o = lA(a.alternate, a, ks);
      if (o !== null) {
        Ue = o;
        return;
      }
      if (a = a.sibling, a !== null) {
        Ue = a;
        return;
      }
      Ue = a = n;
    } while (a !== null);
    ft === 0 && (ft = 5);
  }
  function r0(n, a) {
    do {
      var o = cA(n.alternate, n);
      if (o !== null) {
        o.flags &= 32767, Ue = o;
        return;
      }
      if (o = n.return, o !== null && (o.flags |= 32768, o.subtreeFlags = 0, o.deletions = null), !a && (n = n.sibling, n !== null)) {
        Ue = n;
        return;
      }
      Ue = n = o;
    } while (n !== null);
    ft = 6, Ue = null;
  }
  function o0(n, a, o, c, h, g, w, E, R) {
    n.cancelPendingCommit = null;
    do
      rc();
    while (Lt !== 0);
    if ((Qe & 6) !== 0) throw Error(i(327));
    if (a !== null) {
      if (a === n.current) throw Error(i(177));
      if (g = a.lanes | a.childLanes, g |= xd, ZC(n, o, g, w, E, R), n === at && (Ue = at = null, He = 0), Va = a, ni = n, La = o, Ef = g, Af = h, Qv = c, (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? (n.callbackNode = null, n.callbackPriority = 0, wA(Cr, function() {
        return f0(), null;
      })) : (n.callbackNode = null, n.callbackPriority = 0), c = (a.flags & 13878) !== 0, (a.subtreeFlags & 13878) !== 0 || c) {
        c = V.T, V.T = null, h = I.p, I.p = 2, w = Qe, Qe |= 4;
        try {
          uA(n, a, o);
        } finally {
          Qe = w, I.p = h, V.T = c;
        }
      }
      Lt = 1, l0(), c0(), u0();
    }
  }
  function l0() {
    if (Lt === 1) {
      Lt = 0;
      var n = ni, a = Va, o = (a.flags & 13878) !== 0;
      if ((a.subtreeFlags & 13878) !== 0 || o) {
        o = V.T, V.T = null;
        var c = I.p;
        I.p = 2;
        var h = Qe;
        Qe |= 4;
        try {
          Fv(a, n);
          var g = Hf, w = Kg(n.containerInfo), E = g.focusedElem, R = g.selectionRange;
          if (w !== E && E && E.ownerDocument && Zg(E.ownerDocument.documentElement, E)) {
            if (R !== null && md(E)) {
              var $ = R.start, ne = R.end;
              if (ne === void 0 && (ne = $), "selectionStart" in E) E.selectionStart = $, E.selectionEnd = Math.min(ne, E.value.length);
              else {
                var ie = E.ownerDocument || document, Y = ie && ie.defaultView || window;
                if (Y.getSelection) {
                  var X = Y.getSelection(), ke = E.textContent.length, je = Math.min(R.start, ke), tt = R.end === void 0 ? je : Math.min(R.end, ke);
                  !X.extend && je > tt && (w = tt, tt = je, je = w);
                  var U = Xg(E, je), z = Xg(E, tt);
                  if (U && z && (X.rangeCount !== 1 || X.anchorNode !== U.node || X.anchorOffset !== U.offset || X.focusNode !== z.node || X.focusOffset !== z.offset)) {
                    var q = ie.createRange();
                    q.setStart(U.node, U.offset), X.removeAllRanges(), je > tt ? (X.addRange(q), X.extend(z.node, z.offset)) : (q.setEnd(z.node, z.offset), X.addRange(q));
                  }
                }
              }
            }
            for (ie = [], X = E; X = X.parentNode; ) X.nodeType === 1 && ie.push({ element: X, left: X.scrollLeft, top: X.scrollTop });
            for (typeof E.focus == "function" && E.focus(), E = 0; E < ie.length; E++) {
              var se = ie[E];
              se.element.scrollLeft = se.left, se.element.scrollTop = se.top;
            }
          }
          vc = !!If, Hf = If = null;
        } finally {
          Qe = h, I.p = c, V.T = o;
        }
      }
      n.current = a, Lt = 2;
    }
  }
  function c0() {
    if (Lt === 2) {
      Lt = 0;
      var n = ni, a = Va, o = (a.flags & 8772) !== 0;
      if ((a.subtreeFlags & 8772) !== 0 || o) {
        o = V.T, V.T = null;
        var c = I.p;
        I.p = 2;
        var h = Qe;
        Qe |= 4;
        try {
          Uv(n, a.alternate, a);
        } finally {
          Qe = h, I.p = c, V.T = o;
        }
      }
      Lt = 3;
    }
  }
  function u0() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0, Fu();
      var n = ni, a = Va, o = La, c = Qv;
      (a.subtreeFlags & 10256) !== 0 || (a.flags & 10256) !== 0 ? Lt = 5 : (Lt = 0, Va = ni = null, d0(n, n.pendingLanes));
      var h = n.pendingLanes;
      if (h === 0 && (ti = null), Yu(o), a = a.stateNode, oe && typeof oe.onCommitFiberRoot == "function") try {
        oe.onCommitFiberRoot(fe, a, void 0, (a.current.flags & 128) === 128);
      } catch {
      }
      if (c !== null) {
        a = V.T, h = I.p, I.p = 2, V.T = null;
        try {
          for (var g = n.onRecoverableError, w = 0; w < c.length; w++) {
            var E = c[w];
            g(E.value, { componentStack: E.stack });
          }
        } finally {
          V.T = a, I.p = h;
        }
      }
      (La & 3) !== 0 && rc(), ss(n), h = n.pendingLanes, (o & 4194090) !== 0 && (h & 42) !== 0 ? n === Nf ? lo++ : (lo = 0, Nf = n) : lo = 0, co(0);
    }
  }
  function d0(n, a) {
    (n.pooledCacheLanes &= a) === 0 && (a = n.pooledCache, a != null && (n.pooledCache = null, Hr(a)));
  }
  function rc(n) {
    return l0(), c0(), u0(), f0();
  }
  function f0() {
    if (Lt !== 5) return false;
    var n = ni, a = Ef;
    Ef = 0;
    var o = Yu(La), c = V.T, h = I.p;
    try {
      I.p = 32 > o ? 32 : o, V.T = null, o = Af, Af = null;
      var g = ni, w = La;
      if (Lt = 0, Va = ni = null, La = 0, (Qe & 6) !== 0) throw Error(i(331));
      var E = Qe;
      if (Qe |= 4, Zv(g.current), $v(g, g.current, w, o), Qe = E, co(0, false), oe && typeof oe.onPostCommitFiberRoot == "function") try {
        oe.onPostCommitFiberRoot(fe, g);
      } catch {
      }
      return true;
    } finally {
      I.p = h, V.T = c, d0(n, a);
    }
  }
  function h0(n, a, o) {
    a = Nn(o, a), a = af(n.stateNode, a, 2), n = $s(n, a, 2), n !== null && (Ar(n, 2), ss(n));
  }
  function st(n, a, o) {
    if (n.tag === 3) h0(n, n, o);
    else for (; a !== null; ) {
      if (a.tag === 3) {
        h0(a, n, o);
        break;
      } else if (a.tag === 1) {
        var c = a.stateNode;
        if (typeof a.type.getDerivedStateFromError == "function" || typeof c.componentDidCatch == "function" && (ti === null || !ti.has(c))) {
          n = Nn(o, n), o = yv(2), c = $s(a, o, 2), c !== null && (vv(o, c, a, n), Ar(c, 2), ss(c));
          break;
        }
      }
      a = a.return;
    }
  }
  function kf(n, a, o) {
    var c = n.pingCache;
    if (c === null) {
      c = n.pingCache = new hA();
      var h = /* @__PURE__ */ new Set();
      c.set(a, h);
    } else h = c.get(a), h === void 0 && (h = /* @__PURE__ */ new Set(), c.set(a, h));
    h.has(o) || (wf = true, h.add(o), n = vA.bind(null, n, a, o), a.then(n, n));
  }
  function vA(n, a, o) {
    var c = n.pingCache;
    c !== null && c.delete(a), n.pingedLanes |= n.suspendedLanes & o, n.warmLanes &= ~o, at === n && (He & o) === o && (ft === 4 || ft === 3 && (He & 62914560) === He && 300 > un() - Cf ? (Qe & 2) === 0 && za(n, 0) : Sf |= o, Pa === He && (Pa = 0)), ss(n);
  }
  function m0(n, a) {
    a === 0 && (a = ml()), n = ba(n, a), n !== null && (Ar(n, a), ss(n));
  }
  function xA(n) {
    var a = n.memoizedState, o = 0;
    a !== null && (o = a.retryLane), m0(n, o);
  }
  function bA(n, a) {
    var o = 0;
    switch (n.tag) {
      case 13:
        var c = n.stateNode, h = n.memoizedState;
        h !== null && (o = h.retryLane);
        break;
      case 19:
        c = n.stateNode;
        break;
      case 22:
        c = n.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    c !== null && c.delete(a), m0(n, o);
  }
  function wA(n, a) {
    return Bt(n, a);
  }
  var oc = null, Ua = null, Of = false, lc = false, Rf = false, $i = 0;
  function ss(n) {
    n !== Ua && n.next === null && (Ua === null ? oc = Ua = n : Ua = Ua.next = n), lc = true, Of || (Of = true, TA());
  }
  function co(n, a) {
    if (!Rf && lc) {
      Rf = true;
      do
        for (var o = false, c = oc; c !== null; ) {
          if (n !== 0) {
            var h = c.pendingLanes;
            if (h === 0) var g = 0;
            else {
              var w = c.suspendedLanes, E = c.pingedLanes;
              g = (1 << 31 - he(42 | n) + 1) - 1, g &= h & ~(w & ~E), g = g & 201326741 ? g & 201326741 | 1 : g ? g | 2 : 0;
            }
            g !== 0 && (o = true, v0(c, g));
          } else g = He, g = Us(c, c === at ? g : 0, c.cancelPendingCommit !== null || c.timeoutHandle !== -1), (g & 3) === 0 || ys(c, g) || (o = true, v0(c, g));
          c = c.next;
        }
      while (o);
      Rf = false;
    }
  }
  function SA() {
    p0();
  }
  function p0() {
    lc = Of = false;
    var n = 0;
    $i !== 0 && (kA() && (n = $i), $i = 0);
    for (var a = un(), o = null, c = oc; c !== null; ) {
      var h = c.next, g = g0(c, a);
      g === 0 ? (c.next = null, o === null ? oc = h : o.next = h, h === null && (Ua = o)) : (o = c, (n !== 0 || (g & 3) !== 0) && (lc = true)), c = h;
    }
    co(n);
  }
  function g0(n, a) {
    for (var o = n.suspendedLanes, c = n.pingedLanes, h = n.expirationTimes, g = n.pendingLanes & -62914561; 0 < g; ) {
      var w = 31 - he(g), E = 1 << w, R = h[w];
      R === -1 ? ((E & o) === 0 || (E & c) !== 0) && (h[w] = qu(E, a)) : R <= a && (n.expiredLanes |= E), g &= ~E;
    }
    if (a = at, o = He, o = Us(n, n === a ? o : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), c = n.callbackNode, o === 0 || n === a && (We === 2 || We === 9) || n.cancelPendingCommit !== null) return c !== null && c !== null && Wn(c), n.callbackNode = null, n.callbackPriority = 0;
    if ((o & 3) === 0 || ys(n, o)) {
      if (a = o & -o, a === n.callbackPriority) return a;
      switch (c !== null && Wn(c), Yu(o)) {
        case 2:
        case 8:
          o = fl;
          break;
        case 32:
          o = Cr;
          break;
        case 268435456:
          o = D;
          break;
        default:
          o = Cr;
      }
      return c = y0.bind(null, n), o = Bt(o, c), n.callbackPriority = a, n.callbackNode = o, a;
    }
    return c !== null && c !== null && Wn(c), n.callbackPriority = 2, n.callbackNode = null, 2;
  }
  function y0(n, a) {
    if (Lt !== 0 && Lt !== 5) return n.callbackNode = null, n.callbackPriority = 0, null;
    var o = n.callbackNode;
    if (rc() && n.callbackNode !== o) return null;
    var c = He;
    return c = Us(n, n === at ? c : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1), c === 0 ? null : (Jv(n, c, a), g0(n, un()), n.callbackNode != null && n.callbackNode === o ? y0.bind(null, n) : null);
  }
  function v0(n, a) {
    if (rc()) return null;
    Jv(n, a, true);
  }
  function TA() {
    RA(function() {
      (Qe & 6) !== 0 ? Bt(dl, SA) : p0();
    });
  }
  function Df() {
    return $i === 0 && ($i = Er()), $i;
  }
  function x0(n) {
    return n == null || typeof n == "symbol" || typeof n == "boolean" ? null : typeof n == "function" ? n : xl("" + n);
  }
  function b0(n, a) {
    var o = a.ownerDocument.createElement("input");
    return o.name = a.name, o.value = a.value, n.id && o.setAttribute("form", n.id), a.parentNode.insertBefore(o, a), n = new FormData(n), o.parentNode.removeChild(o), n;
  }
  function CA(n, a, o, c, h) {
    if (a === "submit" && o && o.stateNode === h) {
      var g = x0((h[tn] || null).action), w = c.submitter;
      w && (a = (a = w[tn] || null) ? x0(a.formAction) : w.getAttribute("formAction"), a !== null && (g = a, w = null));
      var E = new Tl("action", "action", null, c, h);
      n.push({ event: E, listeners: [{ instance: null, listener: function() {
        if (c.defaultPrevented) {
          if ($i !== 0) {
            var R = w ? b0(h, w) : new FormData(h);
            Jd(o, { pending: true, data: R, method: h.method, action: g }, null, R);
          }
        } else typeof g == "function" && (E.preventDefault(), R = w ? b0(h, w) : new FormData(h), Jd(o, { pending: true, data: R, method: h.method, action: g }, g, R));
      }, currentTarget: h }] });
    }
  }
  for (var Pf = 0; Pf < vd.length; Pf++) {
    var Vf = vd[Pf], EA = Vf.toLowerCase(), AA = Vf[0].toUpperCase() + Vf.slice(1);
    Ln(EA, "on" + AA);
  }
  Ln(Jg, "onAnimationEnd"), Ln(ey, "onAnimationIteration"), Ln(ty, "onAnimationStart"), Ln("dblclick", "onDoubleClick"), Ln("focusin", "onFocus"), Ln("focusout", "onBlur"), Ln(GE, "onTransitionRun"), Ln(FE, "onTransitionStart"), Ln(qE, "onTransitionCancel"), Ln(ny, "onTransitionEnd"), ua("onMouseEnter", ["mouseout", "mouseover"]), ua("onMouseLeave", ["mouseout", "mouseover"]), ua("onPointerEnter", ["pointerout", "pointerover"]), ua("onPointerLeave", ["pointerout", "pointerover"]), Mi("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Mi("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Mi("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Mi("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Mi("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Mi("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var uo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), NA = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(uo));
  function w0(n, a) {
    a = (a & 4) !== 0;
    for (var o = 0; o < n.length; o++) {
      var c = n[o], h = c.event;
      c = c.listeners;
      e: {
        var g = void 0;
        if (a) for (var w = c.length - 1; 0 <= w; w--) {
          var E = c[w], R = E.instance, $ = E.currentTarget;
          if (E = E.listener, R !== g && h.isPropagationStopped()) break e;
          g = E, h.currentTarget = $;
          try {
            g(h);
          } catch (ne) {
            Zl(ne);
          }
          h.currentTarget = null, g = R;
        }
        else for (w = 0; w < c.length; w++) {
          if (E = c[w], R = E.instance, $ = E.currentTarget, E = E.listener, R !== g && h.isPropagationStopped()) break e;
          g = E, h.currentTarget = $;
          try {
            g(h);
          } catch (ne) {
            Zl(ne);
          }
          h.currentTarget = null, g = R;
        }
      }
    }
  }
  function Ie(n, a) {
    var o = a[Xu];
    o === void 0 && (o = a[Xu] = /* @__PURE__ */ new Set());
    var c = n + "__bubble";
    o.has(c) || (S0(a, n, 2, false), o.add(c));
  }
  function Lf(n, a, o) {
    var c = 0;
    a && (c |= 4), S0(o, n, c, a);
  }
  var cc = "_reactListening" + Math.random().toString(36).slice(2);
  function zf(n) {
    if (!n[cc]) {
      n[cc] = true, pg.forEach(function(o) {
        o !== "selectionchange" && (NA.has(o) || Lf(o, false, n), Lf(o, true, n));
      });
      var a = n.nodeType === 9 ? n : n.ownerDocument;
      a === null || a[cc] || (a[cc] = true, Lf("selectionchange", false, a));
    }
  }
  function S0(n, a, o, c) {
    switch ($0(a)) {
      case 2:
        var h = eN;
        break;
      case 8:
        h = tN;
        break;
      default:
        h = Wf;
    }
    o = h.bind(null, a, o, n), h = void 0, !ad || a !== "touchstart" && a !== "touchmove" && a !== "wheel" || (h = true), c ? h !== void 0 ? n.addEventListener(a, o, { capture: true, passive: h }) : n.addEventListener(a, o, true) : h !== void 0 ? n.addEventListener(a, o, { passive: h }) : n.addEventListener(a, o, false);
  }
  function Bf(n, a, o, c, h) {
    var g = c;
    if ((a & 1) === 0 && (a & 2) === 0 && c !== null) e: for (; ; ) {
      if (c === null) return;
      var w = c.tag;
      if (w === 3 || w === 4) {
        var E = c.stateNode.containerInfo;
        if (E === h) break;
        if (w === 4) for (w = c.return; w !== null; ) {
          var R = w.tag;
          if ((R === 3 || R === 4) && w.stateNode.containerInfo === h) return;
          w = w.return;
        }
        for (; E !== null; ) {
          if (w = oa(E), w === null) return;
          if (R = w.tag, R === 5 || R === 6 || R === 26 || R === 27) {
            c = g = w;
            continue e;
          }
          E = E.parentNode;
        }
      }
      c = c.return;
    }
    jg(function() {
      var $ = g, ne = sd(o), ie = [];
      e: {
        var Y = sy.get(n);
        if (Y !== void 0) {
          var X = Tl, ke = n;
          switch (n) {
            case "keypress":
              if (wl(o) === 0) break e;
            case "keydown":
            case "keyup":
              X = wE;
              break;
            case "focusin":
              ke = "focus", X = cd;
              break;
            case "focusout":
              ke = "blur", X = cd;
              break;
            case "beforeblur":
            case "afterblur":
              X = cd;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              X = Og;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              X = cE;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              X = CE;
              break;
            case Jg:
            case ey:
            case ty:
              X = fE;
              break;
            case ny:
              X = AE;
              break;
            case "scroll":
            case "scrollend":
              X = oE;
              break;
            case "wheel":
              X = _E;
              break;
            case "copy":
            case "cut":
            case "paste":
              X = mE;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              X = Dg;
              break;
            case "toggle":
            case "beforetoggle":
              X = ME;
          }
          var je = (a & 4) !== 0, tt = !je && (n === "scroll" || n === "scrollend"), U = je ? Y !== null ? Y + "Capture" : null : Y;
          je = [];
          for (var z = $, q; z !== null; ) {
            var se = z;
            if (q = se.stateNode, se = se.tag, se !== 5 && se !== 26 && se !== 27 || q === null || U === null || (se = jr(z, U), se != null && je.push(fo(z, se, q))), tt) break;
            z = z.return;
          }
          0 < je.length && (Y = new X(Y, ke, null, o, ne), ie.push({ event: Y, listeners: je }));
        }
      }
      if ((a & 7) === 0) {
        e: {
          if (Y = n === "mouseover" || n === "pointerover", X = n === "mouseout" || n === "pointerout", Y && o !== nd && (ke = o.relatedTarget || o.fromElement) && (oa(ke) || ke[ra])) break e;
          if ((X || Y) && (Y = ne.window === ne ? ne : (Y = ne.ownerDocument) ? Y.defaultView || Y.parentWindow : window, X ? (ke = o.relatedTarget || o.toElement, X = $, ke = ke ? oa(ke) : null, ke !== null && (tt = l(ke), je = ke.tag, ke !== tt || je !== 5 && je !== 27 && je !== 6) && (ke = null)) : (X = null, ke = $), X !== ke)) {
            if (je = Og, se = "onMouseLeave", U = "onMouseEnter", z = "mouse", (n === "pointerout" || n === "pointerover") && (je = Dg, se = "onPointerLeave", U = "onPointerEnter", z = "pointer"), tt = X == null ? Y : _r(X), q = ke == null ? Y : _r(ke), Y = new je(se, z + "leave", X, o, ne), Y.target = tt, Y.relatedTarget = q, se = null, oa(ne) === $ && (je = new je(U, z + "enter", ke, o, ne), je.target = q, je.relatedTarget = tt, se = je), tt = se, X && ke) t: {
              for (je = X, U = ke, z = 0, q = je; q; q = Ia(q)) z++;
              for (q = 0, se = U; se; se = Ia(se)) q++;
              for (; 0 < z - q; ) je = Ia(je), z--;
              for (; 0 < q - z; ) U = Ia(U), q--;
              for (; z--; ) {
                if (je === U || U !== null && je === U.alternate) break t;
                je = Ia(je), U = Ia(U);
              }
              je = null;
            }
            else je = null;
            X !== null && T0(ie, Y, X, je, false), ke !== null && tt !== null && T0(ie, tt, ke, je, true);
          }
        }
        e: {
          if (Y = $ ? _r($) : window, X = Y.nodeName && Y.nodeName.toLowerCase(), X === "select" || X === "input" && Y.type === "file") var ve = Hg;
          else if (Ug(Y)) if (Gg) ve = UE;
          else {
            ve = zE;
            var ze = LE;
          }
          else X = Y.nodeName, !X || X.toLowerCase() !== "input" || Y.type !== "checkbox" && Y.type !== "radio" ? $ && td($.elementType) && (ve = Hg) : ve = BE;
          if (ve && (ve = ve(n, $))) {
            Ig(ie, ve, o, ne);
            break e;
          }
          ze && ze(n, Y, $), n === "focusout" && $ && Y.type === "number" && $.memoizedProps.value != null && ed(Y, "number", Y.value);
        }
        switch (ze = $ ? _r($) : window, n) {
          case "focusin":
            (Ug(ze) || ze.contentEditable === "true") && (ya = ze, pd = $, Lr = null);
            break;
          case "focusout":
            Lr = pd = ya = null;
            break;
          case "mousedown":
            gd = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gd = false, Qg(ie, o, ne);
            break;
          case "selectionchange":
            if (HE) break;
          case "keydown":
          case "keyup":
            Qg(ie, o, ne);
        }
        var Ee;
        if (dd) e: {
          switch (n) {
            case "compositionstart":
              var Me = "onCompositionStart";
              break e;
            case "compositionend":
              Me = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Me = "onCompositionUpdate";
              break e;
          }
          Me = void 0;
        }
        else ga ? zg(n, o) && (Me = "onCompositionEnd") : n === "keydown" && o.keyCode === 229 && (Me = "onCompositionStart");
        Me && (Pg && o.locale !== "ko" && (ga || Me !== "onCompositionStart" ? Me === "onCompositionEnd" && ga && (Ee = Mg()) : (Hs = ne, rd = "value" in Hs ? Hs.value : Hs.textContent, ga = true)), ze = uc($, Me), 0 < ze.length && (Me = new Rg(Me, n, null, o, ne), ie.push({ event: Me, listeners: ze }), Ee ? Me.data = Ee : (Ee = Bg(o), Ee !== null && (Me.data = Ee)))), (Ee = OE ? RE(n, o) : DE(n, o)) && (Me = uc($, "onBeforeInput"), 0 < Me.length && (ze = new Rg("onBeforeInput", "beforeinput", null, o, ne), ie.push({ event: ze, listeners: Me }), ze.data = Ee)), CA(ie, n, $, o, ne);
      }
      w0(ie, a);
    });
  }
  function fo(n, a, o) {
    return { instance: n, listener: a, currentTarget: o };
  }
  function uc(n, a) {
    for (var o = a + "Capture", c = []; n !== null; ) {
      var h = n, g = h.stateNode;
      if (h = h.tag, h !== 5 && h !== 26 && h !== 27 || g === null || (h = jr(n, o), h != null && c.unshift(fo(n, h, g)), h = jr(n, a), h != null && c.push(fo(n, h, g))), n.tag === 3) return c;
      n = n.return;
    }
    return [];
  }
  function Ia(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5 && n.tag !== 27);
    return n || null;
  }
  function T0(n, a, o, c, h) {
    for (var g = a._reactName, w = []; o !== null && o !== c; ) {
      var E = o, R = E.alternate, $ = E.stateNode;
      if (E = E.tag, R !== null && R === c) break;
      E !== 5 && E !== 26 && E !== 27 || $ === null || (R = $, h ? ($ = jr(o, g), $ != null && w.unshift(fo(o, $, R))) : h || ($ = jr(o, g), $ != null && w.push(fo(o, $, R)))), o = o.return;
    }
    w.length !== 0 && n.push({ event: a, listeners: w });
  }
  var _A = /\r\n?/g, jA = /\u0000|\uFFFD/g;
  function C0(n) {
    return (typeof n == "string" ? n : "" + n).replace(_A, `
`).replace(jA, "");
  }
  function E0(n, a) {
    return a = C0(a), C0(n) === a;
  }
  function dc() {
  }
  function et(n, a, o, c, h, g) {
    switch (o) {
      case "children":
        typeof c == "string" ? a === "body" || a === "textarea" && c === "" || ha(n, c) : (typeof c == "number" || typeof c == "bigint") && a !== "body" && ha(n, "" + c);
        break;
      case "className":
        gl(n, "class", c);
        break;
      case "tabIndex":
        gl(n, "tabindex", c);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        gl(n, o, c);
        break;
      case "style":
        Ng(n, c, g);
        break;
      case "data":
        if (a !== "object") {
          gl(n, "data", c);
          break;
        }
      case "src":
      case "href":
        if (c === "" && (a !== "a" || o !== "href")) {
          n.removeAttribute(o);
          break;
        }
        if (c == null || typeof c == "function" || typeof c == "symbol" || typeof c == "boolean") {
          n.removeAttribute(o);
          break;
        }
        c = xl("" + c), n.setAttribute(o, c);
        break;
      case "action":
      case "formAction":
        if (typeof c == "function") {
          n.setAttribute(o, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
          break;
        } else typeof g == "function" && (o === "formAction" ? (a !== "input" && et(n, a, "name", h.name, h, null), et(n, a, "formEncType", h.formEncType, h, null), et(n, a, "formMethod", h.formMethod, h, null), et(n, a, "formTarget", h.formTarget, h, null)) : (et(n, a, "encType", h.encType, h, null), et(n, a, "method", h.method, h, null), et(n, a, "target", h.target, h, null)));
        if (c == null || typeof c == "symbol" || typeof c == "boolean") {
          n.removeAttribute(o);
          break;
        }
        c = xl("" + c), n.setAttribute(o, c);
        break;
      case "onClick":
        c != null && (n.onclick = dc);
        break;
      case "onScroll":
        c != null && Ie("scroll", n);
        break;
      case "onScrollEnd":
        c != null && Ie("scrollend", n);
        break;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c)) throw Error(i(61));
          if (o = c.__html, o != null) {
            if (h.children != null) throw Error(i(60));
            n.innerHTML = o;
          }
        }
        break;
      case "multiple":
        n.multiple = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "muted":
        n.muted = c && typeof c != "function" && typeof c != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (c == null || typeof c == "function" || typeof c == "boolean" || typeof c == "symbol") {
          n.removeAttribute("xlink:href");
          break;
        }
        o = xl("" + c), n.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", o);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        c != null && typeof c != "function" && typeof c != "symbol" ? n.setAttribute(o, "" + c) : n.removeAttribute(o);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        c && typeof c != "function" && typeof c != "symbol" ? n.setAttribute(o, "") : n.removeAttribute(o);
        break;
      case "capture":
      case "download":
        c === true ? n.setAttribute(o, "") : c !== false && c != null && typeof c != "function" && typeof c != "symbol" ? n.setAttribute(o, c) : n.removeAttribute(o);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        c != null && typeof c != "function" && typeof c != "symbol" && !isNaN(c) && 1 <= c ? n.setAttribute(o, c) : n.removeAttribute(o);
        break;
      case "rowSpan":
      case "start":
        c == null || typeof c == "function" || typeof c == "symbol" || isNaN(c) ? n.removeAttribute(o) : n.setAttribute(o, c);
        break;
      case "popover":
        Ie("beforetoggle", n), Ie("toggle", n), pl(n, "popover", c);
        break;
      case "xlinkActuate":
        vs(n, "http://www.w3.org/1999/xlink", "xlink:actuate", c);
        break;
      case "xlinkArcrole":
        vs(n, "http://www.w3.org/1999/xlink", "xlink:arcrole", c);
        break;
      case "xlinkRole":
        vs(n, "http://www.w3.org/1999/xlink", "xlink:role", c);
        break;
      case "xlinkShow":
        vs(n, "http://www.w3.org/1999/xlink", "xlink:show", c);
        break;
      case "xlinkTitle":
        vs(n, "http://www.w3.org/1999/xlink", "xlink:title", c);
        break;
      case "xlinkType":
        vs(n, "http://www.w3.org/1999/xlink", "xlink:type", c);
        break;
      case "xmlBase":
        vs(n, "http://www.w3.org/XML/1998/namespace", "xml:base", c);
        break;
      case "xmlLang":
        vs(n, "http://www.w3.org/XML/1998/namespace", "xml:lang", c);
        break;
      case "xmlSpace":
        vs(n, "http://www.w3.org/XML/1998/namespace", "xml:space", c);
        break;
      case "is":
        pl(n, "is", c);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (o = aE.get(o) || o, pl(n, o, c));
    }
  }
  function Uf(n, a, o, c, h, g) {
    switch (o) {
      case "style":
        Ng(n, c, g);
        break;
      case "dangerouslySetInnerHTML":
        if (c != null) {
          if (typeof c != "object" || !("__html" in c)) throw Error(i(61));
          if (o = c.__html, o != null) {
            if (h.children != null) throw Error(i(60));
            n.innerHTML = o;
          }
        }
        break;
      case "children":
        typeof c == "string" ? ha(n, c) : (typeof c == "number" || typeof c == "bigint") && ha(n, "" + c);
        break;
      case "onScroll":
        c != null && Ie("scroll", n);
        break;
      case "onScrollEnd":
        c != null && Ie("scrollend", n);
        break;
      case "onClick":
        c != null && (n.onclick = dc);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!gg.hasOwnProperty(o)) e: {
          if (o[0] === "o" && o[1] === "n" && (h = o.endsWith("Capture"), a = o.slice(2, h ? o.length - 7 : void 0), g = n[tn] || null, g = g != null ? g[o] : null, typeof g == "function" && n.removeEventListener(a, g, h), typeof c == "function")) {
            typeof g != "function" && g !== null && (o in n ? n[o] = null : n.hasAttribute(o) && n.removeAttribute(o)), n.addEventListener(a, c, h);
            break e;
          }
          o in n ? n[o] = c : c === true ? n.setAttribute(o, "") : pl(n, o, c);
        }
    }
  }
  function zt(n, a, o) {
    switch (a) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ie("error", n), Ie("load", n);
        var c = false, h = false, g;
        for (g in o) if (o.hasOwnProperty(g)) {
          var w = o[g];
          if (w != null) switch (g) {
            case "src":
              c = true;
              break;
            case "srcSet":
              h = true;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(i(137, a));
            default:
              et(n, a, g, w, o, null);
          }
        }
        h && et(n, a, "srcSet", o.srcSet, o, null), c && et(n, a, "src", o.src, o, null);
        return;
      case "input":
        Ie("invalid", n);
        var E = g = w = h = null, R = null, $ = null;
        for (c in o) if (o.hasOwnProperty(c)) {
          var ne = o[c];
          if (ne != null) switch (c) {
            case "name":
              h = ne;
              break;
            case "type":
              w = ne;
              break;
            case "checked":
              R = ne;
              break;
            case "defaultChecked":
              $ = ne;
              break;
            case "value":
              g = ne;
              break;
            case "defaultValue":
              E = ne;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (ne != null) throw Error(i(137, a));
              break;
            default:
              et(n, a, c, ne, o, null);
          }
        }
        Tg(n, g, E, R, $, w, h, false), yl(n);
        return;
      case "select":
        Ie("invalid", n), c = w = g = null;
        for (h in o) if (o.hasOwnProperty(h) && (E = o[h], E != null)) switch (h) {
          case "value":
            g = E;
            break;
          case "defaultValue":
            w = E;
            break;
          case "multiple":
            c = E;
          default:
            et(n, a, h, E, o, null);
        }
        a = g, o = w, n.multiple = !!c, a != null ? fa(n, !!c, a, false) : o != null && fa(n, !!c, o, true);
        return;
      case "textarea":
        Ie("invalid", n), g = h = c = null;
        for (w in o) if (o.hasOwnProperty(w) && (E = o[w], E != null)) switch (w) {
          case "value":
            c = E;
            break;
          case "defaultValue":
            h = E;
            break;
          case "children":
            g = E;
            break;
          case "dangerouslySetInnerHTML":
            if (E != null) throw Error(i(91));
            break;
          default:
            et(n, a, w, E, o, null);
        }
        Eg(n, c, h, g), yl(n);
        return;
      case "option":
        for (R in o) o.hasOwnProperty(R) && (c = o[R], c != null) && (R === "selected" ? n.selected = c && typeof c != "function" && typeof c != "symbol" : et(n, a, R, c, o, null));
        return;
      case "dialog":
        Ie("beforetoggle", n), Ie("toggle", n), Ie("cancel", n), Ie("close", n);
        break;
      case "iframe":
      case "object":
        Ie("load", n);
        break;
      case "video":
      case "audio":
        for (c = 0; c < uo.length; c++) Ie(uo[c], n);
        break;
      case "image":
        Ie("error", n), Ie("load", n);
        break;
      case "details":
        Ie("toggle", n);
        break;
      case "embed":
      case "source":
      case "link":
        Ie("error", n), Ie("load", n);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for ($ in o) if (o.hasOwnProperty($) && (c = o[$], c != null)) switch ($) {
          case "children":
          case "dangerouslySetInnerHTML":
            throw Error(i(137, a));
          default:
            et(n, a, $, c, o, null);
        }
        return;
      default:
        if (td(a)) {
          for (ne in o) o.hasOwnProperty(ne) && (c = o[ne], c !== void 0 && Uf(n, a, ne, c, o, void 0));
          return;
        }
    }
    for (E in o) o.hasOwnProperty(E) && (c = o[E], c != null && et(n, a, E, c, o, null));
  }
  function MA(n, a, o, c) {
    switch (a) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var h = null, g = null, w = null, E = null, R = null, $ = null, ne = null;
        for (X in o) {
          var ie = o[X];
          if (o.hasOwnProperty(X) && ie != null) switch (X) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              R = ie;
            default:
              c.hasOwnProperty(X) || et(n, a, X, null, c, ie);
          }
        }
        for (var Y in c) {
          var X = c[Y];
          if (ie = o[Y], c.hasOwnProperty(Y) && (X != null || ie != null)) switch (Y) {
            case "type":
              g = X;
              break;
            case "name":
              h = X;
              break;
            case "checked":
              $ = X;
              break;
            case "defaultChecked":
              ne = X;
              break;
            case "value":
              w = X;
              break;
            case "defaultValue":
              E = X;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (X != null) throw Error(i(137, a));
              break;
            default:
              X !== ie && et(n, a, Y, X, c, ie);
          }
        }
        Ju(n, w, E, R, $, ne, g, h);
        return;
      case "select":
        X = w = E = Y = null;
        for (g in o) if (R = o[g], o.hasOwnProperty(g) && R != null) switch (g) {
          case "value":
            break;
          case "multiple":
            X = R;
          default:
            c.hasOwnProperty(g) || et(n, a, g, null, c, R);
        }
        for (h in c) if (g = c[h], R = o[h], c.hasOwnProperty(h) && (g != null || R != null)) switch (h) {
          case "value":
            Y = g;
            break;
          case "defaultValue":
            E = g;
            break;
          case "multiple":
            w = g;
          default:
            g !== R && et(n, a, h, g, c, R);
        }
        a = E, o = w, c = X, Y != null ? fa(n, !!o, Y, false) : !!c != !!o && (a != null ? fa(n, !!o, a, true) : fa(n, !!o, o ? [] : "", false));
        return;
      case "textarea":
        X = Y = null;
        for (E in o) if (h = o[E], o.hasOwnProperty(E) && h != null && !c.hasOwnProperty(E)) switch (E) {
          case "value":
            break;
          case "children":
            break;
          default:
            et(n, a, E, null, c, h);
        }
        for (w in c) if (h = c[w], g = o[w], c.hasOwnProperty(w) && (h != null || g != null)) switch (w) {
          case "value":
            Y = h;
            break;
          case "defaultValue":
            X = h;
            break;
          case "children":
            break;
          case "dangerouslySetInnerHTML":
            if (h != null) throw Error(i(91));
            break;
          default:
            h !== g && et(n, a, w, h, c, g);
        }
        Cg(n, Y, X);
        return;
      case "option":
        for (var ke in o) Y = o[ke], o.hasOwnProperty(ke) && Y != null && !c.hasOwnProperty(ke) && (ke === "selected" ? n.selected = false : et(n, a, ke, null, c, Y));
        for (R in c) Y = c[R], X = o[R], c.hasOwnProperty(R) && Y !== X && (Y != null || X != null) && (R === "selected" ? n.selected = Y && typeof Y != "function" && typeof Y != "symbol" : et(n, a, R, Y, c, X));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var je in o) Y = o[je], o.hasOwnProperty(je) && Y != null && !c.hasOwnProperty(je) && et(n, a, je, null, c, Y);
        for ($ in c) if (Y = c[$], X = o[$], c.hasOwnProperty($) && Y !== X && (Y != null || X != null)) switch ($) {
          case "children":
          case "dangerouslySetInnerHTML":
            if (Y != null) throw Error(i(137, a));
            break;
          default:
            et(n, a, $, Y, c, X);
        }
        return;
      default:
        if (td(a)) {
          for (var tt in o) Y = o[tt], o.hasOwnProperty(tt) && Y !== void 0 && !c.hasOwnProperty(tt) && Uf(n, a, tt, void 0, c, Y);
          for (ne in c) Y = c[ne], X = o[ne], !c.hasOwnProperty(ne) || Y === X || Y === void 0 && X === void 0 || Uf(n, a, ne, Y, c, X);
          return;
        }
    }
    for (var U in o) Y = o[U], o.hasOwnProperty(U) && Y != null && !c.hasOwnProperty(U) && et(n, a, U, null, c, Y);
    for (ie in c) Y = c[ie], X = o[ie], !c.hasOwnProperty(ie) || Y === X || Y == null && X == null || et(n, a, ie, Y, c, X);
  }
  var If = null, Hf = null;
  function fc(n) {
    return n.nodeType === 9 ? n : n.ownerDocument;
  }
  function A0(n) {
    switch (n) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function N0(n, a) {
    if (n === 0) switch (a) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
    return n === 1 && a === "foreignObject" ? 0 : n;
  }
  function Gf(n, a) {
    return n === "textarea" || n === "noscript" || typeof a.children == "string" || typeof a.children == "number" || typeof a.children == "bigint" || typeof a.dangerouslySetInnerHTML == "object" && a.dangerouslySetInnerHTML !== null && a.dangerouslySetInnerHTML.__html != null;
  }
  var Ff = null;
  function kA() {
    var n = window.event;
    return n && n.type === "popstate" ? n === Ff ? false : (Ff = n, true) : (Ff = null, false);
  }
  var _0 = typeof setTimeout == "function" ? setTimeout : void 0, OA = typeof clearTimeout == "function" ? clearTimeout : void 0, j0 = typeof Promise == "function" ? Promise : void 0, RA = typeof queueMicrotask == "function" ? queueMicrotask : typeof j0 < "u" ? function(n) {
    return j0.resolve(null).then(n).catch(DA);
  } : _0;
  function DA(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function ii(n) {
    return n === "head";
  }
  function M0(n, a) {
    var o = a, c = 0, h = 0;
    do {
      var g = o.nextSibling;
      if (n.removeChild(o), g && g.nodeType === 8) if (o = g.data, o === "/$") {
        if (0 < c && 8 > c) {
          o = c;
          var w = n.ownerDocument;
          if (o & 1 && ho(w.documentElement), o & 2 && ho(w.body), o & 4) for (o = w.head, ho(o), w = o.firstChild; w; ) {
            var E = w.nextSibling, R = w.nodeName;
            w[Nr] || R === "SCRIPT" || R === "STYLE" || R === "LINK" && w.rel.toLowerCase() === "stylesheet" || o.removeChild(w), w = E;
          }
        }
        if (h === 0) {
          n.removeChild(g), wo(a);
          return;
        }
        h--;
      } else o === "$" || o === "$?" || o === "$!" ? h++ : c = o.charCodeAt(0) - 48;
      else c = 0;
      o = g;
    } while (o);
    wo(a);
  }
  function qf(n) {
    var a = n.firstChild;
    for (a && a.nodeType === 10 && (a = a.nextSibling); a; ) {
      var o = a;
      switch (a = a.nextSibling, o.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          qf(o), Zu(o);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (o.rel.toLowerCase() === "stylesheet") continue;
      }
      n.removeChild(o);
    }
  }
  function PA(n, a, o, c) {
    for (; n.nodeType === 1; ) {
      var h = o;
      if (n.nodeName.toLowerCase() !== a.toLowerCase()) {
        if (!c && (n.nodeName !== "INPUT" || n.type !== "hidden")) break;
      } else if (c) {
        if (!n[Nr]) switch (a) {
          case "meta":
            if (!n.hasAttribute("itemprop")) break;
            return n;
          case "link":
            if (g = n.getAttribute("rel"), g === "stylesheet" && n.hasAttribute("data-precedence")) break;
            if (g !== h.rel || n.getAttribute("href") !== (h.href == null || h.href === "" ? null : h.href) || n.getAttribute("crossorigin") !== (h.crossOrigin == null ? null : h.crossOrigin) || n.getAttribute("title") !== (h.title == null ? null : h.title)) break;
            return n;
          case "style":
            if (n.hasAttribute("data-precedence")) break;
            return n;
          case "script":
            if (g = n.getAttribute("src"), (g !== (h.src == null ? null : h.src) || n.getAttribute("type") !== (h.type == null ? null : h.type) || n.getAttribute("crossorigin") !== (h.crossOrigin == null ? null : h.crossOrigin)) && g && n.hasAttribute("async") && !n.hasAttribute("itemprop")) break;
            return n;
          default:
            return n;
        }
      } else if (a === "input" && n.type === "hidden") {
        var g = h.name == null ? null : "" + h.name;
        if (h.type === "hidden" && n.getAttribute("name") === g) return n;
      } else return n;
      if (n = Bn(n.nextSibling), n === null) break;
    }
    return null;
  }
  function VA(n, a, o) {
    if (a === "") return null;
    for (; n.nodeType !== 3; ) if ((n.nodeType !== 1 || n.nodeName !== "INPUT" || n.type !== "hidden") && !o || (n = Bn(n.nextSibling), n === null)) return null;
    return n;
  }
  function $f(n) {
    return n.data === "$!" || n.data === "$?" && n.ownerDocument.readyState === "complete";
  }
  function LA(n, a) {
    var o = n.ownerDocument;
    if (n.data !== "$?" || o.readyState === "complete") a();
    else {
      var c = function() {
        a(), o.removeEventListener("DOMContentLoaded", c);
      };
      o.addEventListener("DOMContentLoaded", c), n._reactRetry = c;
    }
  }
  function Bn(n) {
    for (; n != null; n = n.nextSibling) {
      var a = n.nodeType;
      if (a === 1 || a === 3) break;
      if (a === 8) {
        if (a = n.data, a === "$" || a === "$!" || a === "$?" || a === "F!" || a === "F") break;
        if (a === "/$") return null;
      }
    }
    return n;
  }
  var Yf = null;
  function k0(n) {
    n = n.previousSibling;
    for (var a = 0; n; ) {
      if (n.nodeType === 8) {
        var o = n.data;
        if (o === "$" || o === "$!" || o === "$?") {
          if (a === 0) return n;
          a--;
        } else o === "/$" && a++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  function O0(n, a, o) {
    switch (a = fc(o), n) {
      case "html":
        if (n = a.documentElement, !n) throw Error(i(452));
        return n;
      case "head":
        if (n = a.head, !n) throw Error(i(453));
        return n;
      case "body":
        if (n = a.body, !n) throw Error(i(454));
        return n;
      default:
        throw Error(i(451));
    }
  }
  function ho(n) {
    for (var a = n.attributes; a.length; ) n.removeAttributeNode(a[0]);
    Zu(n);
  }
  var Rn = /* @__PURE__ */ new Map(), R0 = /* @__PURE__ */ new Set();
  function hc(n) {
    return typeof n.getRootNode == "function" ? n.getRootNode() : n.nodeType === 9 ? n : n.ownerDocument;
  }
  var Os = I.d;
  I.d = { f: zA, r: BA, D: UA, C: IA, L: HA, m: GA, X: qA, S: FA, M: $A };
  function zA() {
    var n = Os.f(), a = ic();
    return n || a;
  }
  function BA(n) {
    var a = la(n);
    a !== null && a.tag === 5 && a.type === "form" ? Jy(a) : Os.r(n);
  }
  var Ha = typeof document > "u" ? null : document;
  function D0(n, a, o) {
    var c = Ha;
    if (c && typeof a == "string" && a) {
      var h = An(a);
      h = 'link[rel="' + n + '"][href="' + h + '"]', typeof o == "string" && (h += '[crossorigin="' + o + '"]'), R0.has(h) || (R0.add(h), n = { rel: n, crossOrigin: o, href: a }, c.querySelector(h) === null && (a = c.createElement("link"), zt(a, "link", n), jt(a), c.head.appendChild(a)));
    }
  }
  function UA(n) {
    Os.D(n), D0("dns-prefetch", n, null);
  }
  function IA(n, a) {
    Os.C(n, a), D0("preconnect", n, a);
  }
  function HA(n, a, o) {
    Os.L(n, a, o);
    var c = Ha;
    if (c && n && a) {
      var h = 'link[rel="preload"][as="' + An(a) + '"]';
      a === "image" && o && o.imageSrcSet ? (h += '[imagesrcset="' + An(o.imageSrcSet) + '"]', typeof o.imageSizes == "string" && (h += '[imagesizes="' + An(o.imageSizes) + '"]')) : h += '[href="' + An(n) + '"]';
      var g = h;
      switch (a) {
        case "style":
          g = Ga(n);
          break;
        case "script":
          g = Fa(n);
      }
      Rn.has(g) || (n = y({ rel: "preload", href: a === "image" && o && o.imageSrcSet ? void 0 : n, as: a }, o), Rn.set(g, n), c.querySelector(h) !== null || a === "style" && c.querySelector(mo(g)) || a === "script" && c.querySelector(po(g)) || (a = c.createElement("link"), zt(a, "link", n), jt(a), c.head.appendChild(a)));
    }
  }
  function GA(n, a) {
    Os.m(n, a);
    var o = Ha;
    if (o && n) {
      var c = a && typeof a.as == "string" ? a.as : "script", h = 'link[rel="modulepreload"][as="' + An(c) + '"][href="' + An(n) + '"]', g = h;
      switch (c) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          g = Fa(n);
      }
      if (!Rn.has(g) && (n = y({ rel: "modulepreload", href: n }, a), Rn.set(g, n), o.querySelector(h) === null)) {
        switch (c) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (o.querySelector(po(g))) return;
        }
        c = o.createElement("link"), zt(c, "link", n), jt(c), o.head.appendChild(c);
      }
    }
  }
  function FA(n, a, o) {
    Os.S(n, a, o);
    var c = Ha;
    if (c && n) {
      var h = ca(c).hoistableStyles, g = Ga(n);
      a = a || "default";
      var w = h.get(g);
      if (!w) {
        var E = { loading: 0, preload: null };
        if (w = c.querySelector(mo(g))) E.loading = 5;
        else {
          n = y({ rel: "stylesheet", href: n, "data-precedence": a }, o), (o = Rn.get(g)) && Xf(n, o);
          var R = w = c.createElement("link");
          jt(R), zt(R, "link", n), R._p = new Promise(function($, ne) {
            R.onload = $, R.onerror = ne;
          }), R.addEventListener("load", function() {
            E.loading |= 1;
          }), R.addEventListener("error", function() {
            E.loading |= 2;
          }), E.loading |= 4, mc(w, a, c);
        }
        w = { type: "stylesheet", instance: w, count: 1, state: E }, h.set(g, w);
      }
    }
  }
  function qA(n, a) {
    Os.X(n, a);
    var o = Ha;
    if (o && n) {
      var c = ca(o).hoistableScripts, h = Fa(n), g = c.get(h);
      g || (g = o.querySelector(po(h)), g || (n = y({ src: n, async: true }, a), (a = Rn.get(h)) && Zf(n, a), g = o.createElement("script"), jt(g), zt(g, "link", n), o.head.appendChild(g)), g = { type: "script", instance: g, count: 1, state: null }, c.set(h, g));
    }
  }
  function $A(n, a) {
    Os.M(n, a);
    var o = Ha;
    if (o && n) {
      var c = ca(o).hoistableScripts, h = Fa(n), g = c.get(h);
      g || (g = o.querySelector(po(h)), g || (n = y({ src: n, async: true, type: "module" }, a), (a = Rn.get(h)) && Zf(n, a), g = o.createElement("script"), jt(g), zt(g, "link", n), o.head.appendChild(g)), g = { type: "script", instance: g, count: 1, state: null }, c.set(h, g));
    }
  }
  function P0(n, a, o, c) {
    var h = (h = pe.current) ? hc(h) : null;
    if (!h) throw Error(i(446));
    switch (n) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof o.precedence == "string" && typeof o.href == "string" ? (a = Ga(o.href), o = ca(h).hoistableStyles, c = o.get(a), c || (c = { type: "style", instance: null, count: 0, state: null }, o.set(a, c)), c) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (o.rel === "stylesheet" && typeof o.href == "string" && typeof o.precedence == "string") {
          n = Ga(o.href);
          var g = ca(h).hoistableStyles, w = g.get(n);
          if (w || (h = h.ownerDocument || h, w = { type: "stylesheet", instance: null, count: 0, state: { loading: 0, preload: null } }, g.set(n, w), (g = h.querySelector(mo(n))) && !g._p && (w.instance = g, w.state.loading = 5), Rn.has(n) || (o = { rel: "preload", as: "style", href: o.href, crossOrigin: o.crossOrigin, integrity: o.integrity, media: o.media, hrefLang: o.hrefLang, referrerPolicy: o.referrerPolicy }, Rn.set(n, o), g || YA(h, n, o, w.state))), a && c === null) throw Error(i(528, ""));
          return w;
        }
        if (a && c !== null) throw Error(i(529, ""));
        return null;
      case "script":
        return a = o.async, o = o.src, typeof o == "string" && a && typeof a != "function" && typeof a != "symbol" ? (a = Fa(o), o = ca(h).hoistableScripts, c = o.get(a), c || (c = { type: "script", instance: null, count: 0, state: null }, o.set(a, c)), c) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, n));
    }
  }
  function Ga(n) {
    return 'href="' + An(n) + '"';
  }
  function mo(n) {
    return 'link[rel="stylesheet"][' + n + "]";
  }
  function V0(n) {
    return y({}, n, { "data-precedence": n.precedence, precedence: null });
  }
  function YA(n, a, o, c) {
    n.querySelector('link[rel="preload"][as="style"][' + a + "]") ? c.loading = 1 : (a = n.createElement("link"), c.preload = a, a.addEventListener("load", function() {
      return c.loading |= 1;
    }), a.addEventListener("error", function() {
      return c.loading |= 2;
    }), zt(a, "link", o), jt(a), n.head.appendChild(a));
  }
  function Fa(n) {
    return '[src="' + An(n) + '"]';
  }
  function po(n) {
    return "script[async]" + n;
  }
  function L0(n, a, o) {
    if (a.count++, a.instance === null) switch (a.type) {
      case "style":
        var c = n.querySelector('style[data-href~="' + An(o.href) + '"]');
        if (c) return a.instance = c, jt(c), c;
        var h = y({}, o, { "data-href": o.href, "data-precedence": o.precedence, href: null, precedence: null });
        return c = (n.ownerDocument || n).createElement("style"), jt(c), zt(c, "style", h), mc(c, o.precedence, n), a.instance = c;
      case "stylesheet":
        h = Ga(o.href);
        var g = n.querySelector(mo(h));
        if (g) return a.state.loading |= 4, a.instance = g, jt(g), g;
        c = V0(o), (h = Rn.get(h)) && Xf(c, h), g = (n.ownerDocument || n).createElement("link"), jt(g);
        var w = g;
        return w._p = new Promise(function(E, R) {
          w.onload = E, w.onerror = R;
        }), zt(g, "link", c), a.state.loading |= 4, mc(g, o.precedence, n), a.instance = g;
      case "script":
        return g = Fa(o.src), (h = n.querySelector(po(g))) ? (a.instance = h, jt(h), h) : (c = o, (h = Rn.get(g)) && (c = y({}, o), Zf(c, h)), n = n.ownerDocument || n, h = n.createElement("script"), jt(h), zt(h, "link", c), n.head.appendChild(h), a.instance = h);
      case "void":
        return null;
      default:
        throw Error(i(443, a.type));
    }
    else a.type === "stylesheet" && (a.state.loading & 4) === 0 && (c = a.instance, a.state.loading |= 4, mc(c, o.precedence, n));
    return a.instance;
  }
  function mc(n, a, o) {
    for (var c = o.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), h = c.length ? c[c.length - 1] : null, g = h, w = 0; w < c.length; w++) {
      var E = c[w];
      if (E.dataset.precedence === a) g = E;
      else if (g !== h) break;
    }
    g ? g.parentNode.insertBefore(n, g.nextSibling) : (a = o.nodeType === 9 ? o.head : o, a.insertBefore(n, a.firstChild));
  }
  function Xf(n, a) {
    n.crossOrigin == null && (n.crossOrigin = a.crossOrigin), n.referrerPolicy == null && (n.referrerPolicy = a.referrerPolicy), n.title == null && (n.title = a.title);
  }
  function Zf(n, a) {
    n.crossOrigin == null && (n.crossOrigin = a.crossOrigin), n.referrerPolicy == null && (n.referrerPolicy = a.referrerPolicy), n.integrity == null && (n.integrity = a.integrity);
  }
  var pc = null;
  function z0(n, a, o) {
    if (pc === null) {
      var c = /* @__PURE__ */ new Map(), h = pc = /* @__PURE__ */ new Map();
      h.set(o, c);
    } else h = pc, c = h.get(o), c || (c = /* @__PURE__ */ new Map(), h.set(o, c));
    if (c.has(n)) return c;
    for (c.set(n, null), o = o.getElementsByTagName(n), h = 0; h < o.length; h++) {
      var g = o[h];
      if (!(g[Nr] || g[Ut] || n === "link" && g.getAttribute("rel") === "stylesheet") && g.namespaceURI !== "http://www.w3.org/2000/svg") {
        var w = g.getAttribute(a) || "";
        w = n + w;
        var E = c.get(w);
        E ? E.push(g) : c.set(w, [g]);
      }
    }
    return c;
  }
  function B0(n, a, o) {
    n = n.ownerDocument || n, n.head.insertBefore(o, a === "title" ? n.querySelector("head > title") : null);
  }
  function XA(n, a, o) {
    if (o === 1 || a.itemProp != null) return false;
    switch (n) {
      case "meta":
      case "title":
        return true;
      case "style":
        if (typeof a.precedence != "string" || typeof a.href != "string" || a.href === "") break;
        return true;
      case "link":
        if (typeof a.rel != "string" || typeof a.href != "string" || a.href === "" || a.onLoad || a.onError) break;
        return a.rel === "stylesheet" ? (n = a.disabled, typeof a.precedence == "string" && n == null) : true;
      case "script":
        if (a.async && typeof a.async != "function" && typeof a.async != "symbol" && !a.onLoad && !a.onError && a.src && typeof a.src == "string") return true;
    }
    return false;
  }
  function U0(n) {
    return !(n.type === "stylesheet" && (n.state.loading & 3) === 0);
  }
  var go = null;
  function ZA() {
  }
  function KA(n, a, o) {
    if (go === null) throw Error(i(475));
    var c = go;
    if (a.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== false) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var h = Ga(o.href), g = n.querySelector(mo(h));
        if (g) {
          n = g._p, n !== null && typeof n == "object" && typeof n.then == "function" && (c.count++, c = gc.bind(c), n.then(c, c)), a.state.loading |= 4, a.instance = g, jt(g);
          return;
        }
        g = n.ownerDocument || n, o = V0(o), (h = Rn.get(h)) && Xf(o, h), g = g.createElement("link"), jt(g);
        var w = g;
        w._p = new Promise(function(E, R) {
          w.onload = E, w.onerror = R;
        }), zt(g, "link", o), a.instance = g;
      }
      c.stylesheets === null && (c.stylesheets = /* @__PURE__ */ new Map()), c.stylesheets.set(a, n), (n = a.state.preload) && (a.state.loading & 3) === 0 && (c.count++, a = gc.bind(c), n.addEventListener("load", a), n.addEventListener("error", a));
    }
  }
  function QA() {
    if (go === null) throw Error(i(475));
    var n = go;
    return n.stylesheets && n.count === 0 && Kf(n, n.stylesheets), 0 < n.count ? function(a) {
      var o = setTimeout(function() {
        if (n.stylesheets && Kf(n, n.stylesheets), n.unsuspend) {
          var c = n.unsuspend;
          n.unsuspend = null, c();
        }
      }, 6e4);
      return n.unsuspend = a, function() {
        n.unsuspend = null, clearTimeout(o);
      };
    } : null;
  }
  function gc() {
    if (this.count--, this.count === 0) {
      if (this.stylesheets) Kf(this, this.stylesheets);
      else if (this.unsuspend) {
        var n = this.unsuspend;
        this.unsuspend = null, n();
      }
    }
  }
  var yc = null;
  function Kf(n, a) {
    n.stylesheets = null, n.unsuspend !== null && (n.count++, yc = /* @__PURE__ */ new Map(), a.forEach(WA, n), yc = null, gc.call(n));
  }
  function WA(n, a) {
    if (!(a.state.loading & 4)) {
      var o = yc.get(n);
      if (o) var c = o.get(null);
      else {
        o = /* @__PURE__ */ new Map(), yc.set(n, o);
        for (var h = n.querySelectorAll("link[data-precedence],style[data-precedence]"), g = 0; g < h.length; g++) {
          var w = h[g];
          (w.nodeName === "LINK" || w.getAttribute("media") !== "not all") && (o.set(w.dataset.precedence, w), c = w);
        }
        c && o.set(null, c);
      }
      h = a.instance, w = h.getAttribute("data-precedence"), g = o.get(w) || c, g === c && o.set(null, h), o.set(w, h), this.count++, c = gc.bind(this), h.addEventListener("load", c), h.addEventListener("error", c), g ? g.parentNode.insertBefore(h, g.nextSibling) : (n = n.nodeType === 9 ? n.head : n, n.insertBefore(h, n.firstChild)), a.state.loading |= 4;
    }
  }
  var yo = { $$typeof: j, Provider: null, Consumer: null, _currentValue: L, _currentValue2: L, _threadCount: 0 };
  function JA(n, a, o, c, h, g, w, E) {
    this.tag = 1, this.containerInfo = n, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = aa(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = aa(0), this.hiddenUpdates = aa(null), this.identifierPrefix = c, this.onUncaughtError = h, this.onCaughtError = g, this.onRecoverableError = w, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function I0(n, a, o, c, h, g, w, E, R, $, ne, ie) {
    return n = new JA(n, a, o, w, E, R, $, ie), a = 1, g === true && (a |= 24), g = fn(3, null, null, a), n.current = g, g.stateNode = n, a = Md(), a.refCount++, n.pooledCache = a, a.refCount++, g.memoizedState = { element: c, isDehydrated: o, cache: a }, Dd(g), n;
  }
  function H0(n) {
    return n ? (n = wa, n) : wa;
  }
  function G0(n, a, o, c, h, g) {
    h = H0(h), c.context === null ? c.context = h : c.pendingContext = h, c = qs(a), c.payload = { element: o }, g = g === void 0 ? null : g, g !== null && (c.callback = g), o = $s(n, c, a), o !== null && (yn(o, n, a), $r(o, n, a));
  }
  function F0(n, a) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var o = n.retryLane;
      n.retryLane = o !== 0 && o < a ? o : a;
    }
  }
  function Qf(n, a) {
    F0(n, a), (n = n.alternate) && F0(n, a);
  }
  function q0(n) {
    if (n.tag === 13) {
      var a = ba(n, 67108864);
      a !== null && yn(a, n, 67108864), Qf(n, 67108864);
    }
  }
  var vc = true;
  function eN(n, a, o, c) {
    var h = V.T;
    V.T = null;
    var g = I.p;
    try {
      I.p = 2, Wf(n, a, o, c);
    } finally {
      I.p = g, V.T = h;
    }
  }
  function tN(n, a, o, c) {
    var h = V.T;
    V.T = null;
    var g = I.p;
    try {
      I.p = 8, Wf(n, a, o, c);
    } finally {
      I.p = g, V.T = h;
    }
  }
  function Wf(n, a, o, c) {
    if (vc) {
      var h = Jf(c);
      if (h === null) Bf(n, a, c, xc, o), Y0(n, c);
      else if (sN(h, n, a, o, c)) c.stopPropagation();
      else if (Y0(n, c), a & 4 && -1 < nN.indexOf(n)) {
        for (; h !== null; ) {
          var g = la(h);
          if (g !== null) switch (g.tag) {
            case 3:
              if (g = g.stateNode, g.current.memoizedState.isDehydrated) {
                var w = gs(g.pendingLanes);
                if (w !== 0) {
                  var E = g;
                  for (E.pendingLanes |= 2, E.entangledLanes |= 2; w; ) {
                    var R = 1 << 31 - he(w);
                    E.entanglements[1] |= R, w &= ~R;
                  }
                  ss(g), (Qe & 6) === 0 && (nc = un() + 500, co(0));
                }
              }
              break;
            case 13:
              E = ba(g, 2), E !== null && yn(E, g, 2), ic(), Qf(g, 2);
          }
          if (g = Jf(c), g === null && Bf(n, a, c, xc, o), g === h) break;
          h = g;
        }
        h !== null && c.stopPropagation();
      } else Bf(n, a, c, null, o);
    }
  }
  function Jf(n) {
    return n = sd(n), eh(n);
  }
  var xc = null;
  function eh(n) {
    if (xc = null, n = oa(n), n !== null) {
      var a = l(n);
      if (a === null) n = null;
      else {
        var o = a.tag;
        if (o === 13) {
          if (n = u(a), n !== null) return n;
          n = null;
        } else if (o === 3) {
          if (a.stateNode.current.memoizedState.isDehydrated) return a.tag === 3 ? a.stateNode.containerInfo : null;
          n = null;
        } else a !== n && (n = null);
      }
    }
    return xc = n, null;
  }
  function $0(n) {
    switch (n) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ul()) {
          case dl:
            return 2;
          case fl:
            return 8;
          case Cr:
          case hl:
            return 32;
          case D:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var th = false, ai = null, ri = null, oi = null, vo = /* @__PURE__ */ new Map(), xo = /* @__PURE__ */ new Map(), li = [], nN = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  function Y0(n, a) {
    switch (n) {
      case "focusin":
      case "focusout":
        ai = null;
        break;
      case "dragenter":
      case "dragleave":
        ri = null;
        break;
      case "mouseover":
      case "mouseout":
        oi = null;
        break;
      case "pointerover":
      case "pointerout":
        vo.delete(a.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xo.delete(a.pointerId);
    }
  }
  function bo(n, a, o, c, h, g) {
    return n === null || n.nativeEvent !== g ? (n = { blockedOn: a, domEventName: o, eventSystemFlags: c, nativeEvent: g, targetContainers: [h] }, a !== null && (a = la(a), a !== null && q0(a)), n) : (n.eventSystemFlags |= c, a = n.targetContainers, h !== null && a.indexOf(h) === -1 && a.push(h), n);
  }
  function sN(n, a, o, c, h) {
    switch (a) {
      case "focusin":
        return ai = bo(ai, n, a, o, c, h), true;
      case "dragenter":
        return ri = bo(ri, n, a, o, c, h), true;
      case "mouseover":
        return oi = bo(oi, n, a, o, c, h), true;
      case "pointerover":
        var g = h.pointerId;
        return vo.set(g, bo(vo.get(g) || null, n, a, o, c, h)), true;
      case "gotpointercapture":
        return g = h.pointerId, xo.set(g, bo(xo.get(g) || null, n, a, o, c, h)), true;
    }
    return false;
  }
  function X0(n) {
    var a = oa(n.target);
    if (a !== null) {
      var o = l(a);
      if (o !== null) {
        if (a = o.tag, a === 13) {
          if (a = u(o), a !== null) {
            n.blockedOn = a, KC(n.priority, function() {
              if (o.tag === 13) {
                var c = gn();
                c = $u(c);
                var h = ba(o, c);
                h !== null && yn(h, o, c), Qf(o, c);
              }
            });
            return;
          }
        } else if (a === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function bc(n) {
    if (n.blockedOn !== null) return false;
    for (var a = n.targetContainers; 0 < a.length; ) {
      var o = Jf(n.nativeEvent);
      if (o === null) {
        o = n.nativeEvent;
        var c = new o.constructor(o.type, o);
        nd = c, o.target.dispatchEvent(c), nd = null;
      } else return a = la(o), a !== null && q0(a), n.blockedOn = o, false;
      a.shift();
    }
    return true;
  }
  function Z0(n, a, o) {
    bc(n) && o.delete(a);
  }
  function iN() {
    th = false, ai !== null && bc(ai) && (ai = null), ri !== null && bc(ri) && (ri = null), oi !== null && bc(oi) && (oi = null), vo.forEach(Z0), xo.forEach(Z0);
  }
  function wc(n, a) {
    n.blockedOn === a && (n.blockedOn = null, th || (th = true, e.unstable_scheduleCallback(e.unstable_NormalPriority, iN)));
  }
  var Sc = null;
  function K0(n) {
    Sc !== n && (Sc = n, e.unstable_scheduleCallback(e.unstable_NormalPriority, function() {
      Sc === n && (Sc = null);
      for (var a = 0; a < n.length; a += 3) {
        var o = n[a], c = n[a + 1], h = n[a + 2];
        if (typeof c != "function") {
          if (eh(c || o) === null) continue;
          break;
        }
        var g = la(o);
        g !== null && (n.splice(a, 3), a -= 3, Jd(g, { pending: true, data: h, method: o.method, action: c }, c, h));
      }
    }));
  }
  function wo(n) {
    function a(R) {
      return wc(R, n);
    }
    ai !== null && wc(ai, n), ri !== null && wc(ri, n), oi !== null && wc(oi, n), vo.forEach(a), xo.forEach(a);
    for (var o = 0; o < li.length; o++) {
      var c = li[o];
      c.blockedOn === n && (c.blockedOn = null);
    }
    for (; 0 < li.length && (o = li[0], o.blockedOn === null); ) X0(o), o.blockedOn === null && li.shift();
    if (o = (n.ownerDocument || n).$$reactFormReplay, o != null) for (c = 0; c < o.length; c += 3) {
      var h = o[c], g = o[c + 1], w = h[tn] || null;
      if (typeof g == "function") w || K0(o);
      else if (w) {
        var E = null;
        if (g && g.hasAttribute("formAction")) {
          if (h = g, w = g[tn] || null) E = w.formAction;
          else if (eh(h) !== null) continue;
        } else E = w.action;
        typeof E == "function" ? o[c + 1] = E : (o.splice(c, 3), c -= 3), K0(o);
      }
    }
  }
  function nh(n) {
    this._internalRoot = n;
  }
  Tc.prototype.render = nh.prototype.render = function(n) {
    var a = this._internalRoot;
    if (a === null) throw Error(i(409));
    var o = a.current, c = gn();
    G0(o, c, n, a, null, null);
  }, Tc.prototype.unmount = nh.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var a = n.containerInfo;
      G0(n.current, 2, null, n, null, null), ic(), a[ra] = null;
    }
  };
  function Tc(n) {
    this._internalRoot = n;
  }
  Tc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var a = hg();
      n = { blockedOn: null, target: n, priority: a };
      for (var o = 0; o < li.length && a !== 0 && a < li[o].priority; o++) ;
      li.splice(o, 0, n), o === 0 && X0(n);
    }
  };
  var Q0 = t.version;
  if (Q0 !== "19.1.0") throw Error(i(527, Q0, "19.1.0"));
  I.findDOMNode = function(n) {
    var a = n._reactInternals;
    if (a === void 0) throw typeof n.render == "function" ? Error(i(188)) : (n = Object.keys(n).join(","), Error(i(268, n)));
    return n = f(a), n = n !== null ? m(n) : null, n = n === null ? null : n.stateNode, n;
  };
  var aN = { bundleType: 0, version: "19.1.0", rendererPackageName: "react-dom", currentDispatcherRef: V, reconcilerVersion: "19.1.0" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cc.isDisabled && Cc.supportsFiber) try {
      fe = Cc.inject(aN), oe = Cc;
    } catch {
    }
  }
  return To.createRoot = function(n, a) {
    if (!r(n)) throw Error(i(299));
    var o = false, c = "", h = hv, g = mv, w = pv, E = null;
    return a != null && (a.unstable_strictMode === true && (o = true), a.identifierPrefix !== void 0 && (c = a.identifierPrefix), a.onUncaughtError !== void 0 && (h = a.onUncaughtError), a.onCaughtError !== void 0 && (g = a.onCaughtError), a.onRecoverableError !== void 0 && (w = a.onRecoverableError), a.unstable_transitionCallbacks !== void 0 && (E = a.unstable_transitionCallbacks)), a = I0(n, 1, false, null, null, o, c, h, g, w, E, null), n[ra] = a.current, zf(n), new nh(a);
  }, To.hydrateRoot = function(n, a, o) {
    if (!r(n)) throw Error(i(299));
    var c = false, h = "", g = hv, w = mv, E = pv, R = null, $ = null;
    return o != null && (o.unstable_strictMode === true && (c = true), o.identifierPrefix !== void 0 && (h = o.identifierPrefix), o.onUncaughtError !== void 0 && (g = o.onUncaughtError), o.onCaughtError !== void 0 && (w = o.onCaughtError), o.onRecoverableError !== void 0 && (E = o.onRecoverableError), o.unstable_transitionCallbacks !== void 0 && (R = o.unstable_transitionCallbacks), o.formState !== void 0 && ($ = o.formState)), a = I0(n, 1, true, a, o ?? null, c, h, g, w, E, R, $), a.context = H0(null), o = a.current, c = gn(), c = $u(c), h = qs(c), h.callback = null, $s(o, h, c), o = c, a.current.lanes = o, Ar(a, o), ss(a), n[ra] = a.current, zf(n), new Tc(a);
  }, To.version = "19.1.0", To;
}
var ox;
function pN() {
  if (ox) return ih.exports;
  ox = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
    } catch (t) {
      console.error(t);
    }
  }
  return e(), ih.exports = mN(), ih.exports;
}
var gN = pN();
function yN(e, t) {
  if (e instanceof RegExp) return { keys: false, pattern: e };
  var s, i, r, l, u = [], d = "", f = e.split("/");
  for (f[0] || f.shift(); r = f.shift(); ) s = r[0], s === "*" ? (u.push(s), d += r[1] === "?" ? "(?:/(.*))?" : "/(.*)") : s === ":" ? (i = r.indexOf("?", 1), l = r.indexOf(".", 1), u.push(r.substring(1, ~i ? i : ~l ? l : r.length)), d += ~i && !~l ? "(?:/([^/]+?))?" : "/([^/]+?)", ~l && (d += (~i ? "?" : "") + "\\" + r.substring(l))) : d += "/" + r;
  return { keys: u, pattern: new RegExp("^" + d + (t ? "(?=$|/)" : "/?$"), "i") };
}
var A = Su();
const ge = lw(A), uw = oN({ __proto__: null, default: ge }, [A]);
var ch = { exports: {} }, uh = {};
var lx;
function vN() {
  if (lx) return uh;
  lx = 1;
  var e = Su();
  function t(v, b) {
    return v === b && (v !== 0 || 1 / v === 1 / b) || v !== v && b !== b;
  }
  var s = typeof Object.is == "function" ? Object.is : t, i = e.useState, r = e.useEffect, l = e.useLayoutEffect, u = e.useDebugValue;
  function d(v, b) {
    var x = b(), T = i({ inst: { value: x, getSnapshot: b } }), S = T[0].inst, C = T[1];
    return l(function() {
      S.value = x, S.getSnapshot = b, f(S) && C({ inst: S });
    }, [v, x, b]), r(function() {
      return f(S) && C({ inst: S }), v(function() {
        f(S) && C({ inst: S });
      });
    }, [v]), u(x), x;
  }
  function f(v) {
    var b = v.getSnapshot;
    v = v.value;
    try {
      var x = b();
      return !s(v, x);
    } catch {
      return true;
    }
  }
  function m(v, b) {
    return b();
  }
  var y = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? m : d;
  return uh.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : y, uh;
}
var cx;
function xN() {
  return cx || (cx = 1, ch.exports = vN()), ch.exports;
}
var bN = xN();
const wN = uw.useInsertionEffect, SN = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u", TN = SN ? A.useLayoutEffect : A.useEffect, CN = wN || TN, dw = (e) => {
  const t = A.useRef([e, (...s) => t[0](...s)]).current;
  return CN(() => {
    t[0] = e;
  }), t[1];
}, EN = "popstate", Ym = "pushState", Xm = "replaceState", AN = "hashchange", ux = [EN, Ym, Xm, AN], NN = (e) => {
  for (const t of ux) addEventListener(t, e);
  return () => {
    for (const t of ux) removeEventListener(t, e);
  };
}, fw = (e, t) => bN.useSyncExternalStore(NN, e, t), dx = () => location.search, _N = ({ ssrSearch: e } = {}) => fw(dx, e != null ? () => e : dx), fx = () => location.pathname, jN = ({ ssrPath: e } = {}) => fw(fx, e != null ? () => e : fx), MN = (e, { replace: t = false, state: s = null } = {}) => history[t ? Xm : Ym](s, "", e), kN = (e = {}) => [jN(e), MN], hx = /* @__PURE__ */ Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[hx] > "u") {
  for (const e of [Ym, Xm]) {
    const t = history[e];
    history[e] = function() {
      const s = t.apply(this, arguments), i = new Event(e);
      return i.arguments = arguments, dispatchEvent(i), s;
    };
  }
  Object.defineProperty(window, hx, { value: true });
}
const ON = (e, t) => t.toLowerCase().indexOf(e.toLowerCase()) ? "~" + t : t.slice(e.length) || "/", hw = (e = "") => e === "/" ? "" : e, RN = (e, t) => e[0] === "~" ? e.slice(1) : hw(t) + e, DN = (e = "", t) => ON(mx(hw(e)), mx(t)), mx = (e) => {
  try {
    return decodeURI(e);
  } catch {
    return e;
  }
}, mw = { hook: kN, searchHook: _N, parser: yN, base: "", ssrPath: void 0, ssrSearch: void 0, ssrContext: void 0, hrefs: (e) => e, aroundNav: (e, t, s) => e(t, s) }, pw = A.createContext(mw), Wo = () => A.useContext(pw), gw = {}, yw = A.createContext(gw), PN = () => A.useContext(yw), Tu = (e) => {
  const [t, s] = e.hook(e);
  return [DN(e.base, t), dw((i, r) => e.aroundNav(s, RN(i, e.base), r))];
}, Ni = () => Tu(Wo()), vw = (e, t, s, i) => {
  const { pattern: r, keys: l } = t instanceof RegExp ? { keys: false, pattern: t } : e(t || "*", i), u = r.exec(s) || [], [d, ...f] = u;
  return d !== void 0 ? [true, (() => {
    const m = l !== false ? Object.fromEntries(l.map((v, b) => [v, f[b]])) : u.groups;
    let y = { ...f };
    return m && Object.assign(y, m), y;
  })(), ...i ? [d] : []] : [false, null];
}, xw = ({ children: e, ...t }) => {
  const s = Wo(), i = t.hook ? mw : s;
  let r = i;
  const [l, u = t.ssrSearch ?? ""] = t.ssrPath?.split("?") ?? [];
  l && (t.ssrSearch = u, t.ssrPath = l), t.hrefs = t.hrefs ?? t.hook?.hrefs, t.searchHook = t.searchHook ?? t.hook?.searchHook;
  let d = A.useRef({}), f = d.current, m = f;
  for (let y in i) {
    const v = y === "base" ? i[y] + (t[y] ?? "") : t[y] ?? i[y];
    f === m && v !== m[y] && (d.current = m = { ...m }), m[y] = v, (v !== i[y] || v !== r[y]) && (r = m);
  }
  return A.createElement(pw.Provider, { value: r, children: e });
}, px = ({ children: e, component: t }, s) => t ? A.createElement(t, { params: s }) : typeof e == "function" ? e(s) : e, VN = (e) => {
  let t = A.useRef(gw);
  const s = t.current;
  return t.current = Object.keys(e).length !== Object.keys(s).length || Object.entries(e).some(([i, r]) => r !== s[i]) ? e : s;
}, Ec = ({ path: e, nest: t, match: s, ...i }) => {
  const r = Wo(), [l] = Tu(r), [u, d, f] = s ?? vw(r.parser, e, l, t), m = VN({ ...PN(), ...d });
  if (!u) return null;
  const y = f ? A.createElement(xw, { base: f }, px(i, m)) : px(i, m);
  return A.createElement(yw.Provider, { value: m, children: y });
}, LN = A.forwardRef((e, t) => {
  const s = Wo(), [i, r] = Tu(s), { to: l = "", href: u = l, onClick: d, asChild: f, children: m, className: y, replace: v, state: b, transition: x, ...T } = e, S = dw((_) => {
    _.ctrlKey || _.metaKey || _.altKey || _.shiftKey || _.button !== 0 || (d?.(_), _.defaultPrevented || (_.preventDefault(), r(u, e)));
  }), C = s.hrefs(u[0] === "~" ? u.slice(1) : s.base + u, s);
  return f && A.isValidElement(m) ? A.cloneElement(m, { onClick: S, href: C }) : A.createElement("a", { ...T, onClick: S, href: C, className: y?.call ? y(i === u) : y, children: m, ref: t });
}), bw = (e) => Array.isArray(e) ? e.flatMap((t) => bw(t && t.type === A.Fragment ? t.props.children : t)) : [e], zN = ({ children: e, location: t }) => {
  const s = Wo(), [i] = Tu(s);
  for (const r of bw(e)) {
    let l = 0;
    if (A.isValidElement(r) && (l = vw(s.parser, r.props.path, t || i, r.props.nest))[0]) return A.cloneElement(r, { match: l });
  }
  return null;
};
var Cu = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
  }
  subscribe(e) {
    return this.listeners.add(e), this.onSubscribe(), () => {
      this.listeners.delete(e), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {
  }
  onUnsubscribe() {
  }
}, BN = class extends Cu {
  #e;
  #n;
  #t;
  constructor() {
    super(), this.#t = (e) => {
      if (typeof window < "u" && window.addEventListener) {
        const t = () => e();
        return window.addEventListener("visibilitychange", t, false), () => {
          window.removeEventListener("visibilitychange", t);
        };
      }
    };
  }
  onSubscribe() {
    this.#n || this.setEventListener(this.#t);
  }
  onUnsubscribe() {
    this.hasListeners() || (this.#n?.(), this.#n = void 0);
  }
  setEventListener(e) {
    this.#t = e, this.#n?.(), this.#n = e((t) => {
      typeof t == "boolean" ? this.setFocused(t) : this.onFocus();
    });
  }
  setFocused(e) {
    this.#e !== e && (this.#e = e, this.onFocus());
  }
  onFocus() {
    const e = this.isFocused();
    this.listeners.forEach((t) => {
      t(e);
    });
  }
  isFocused() {
    return typeof this.#e == "boolean" ? this.#e : globalThis.document?.visibilityState !== "hidden";
  }
}, ww = new BN(), UN = { setTimeout: (e, t) => setTimeout(e, t), clearTimeout: (e) => clearTimeout(e), setInterval: (e, t) => setInterval(e, t), clearInterval: (e) => clearInterval(e) }, IN = class {
  #e = UN;
  #n = false;
  setTimeoutProvider(e) {
    this.#e = e;
  }
  setTimeout(e, t) {
    return this.#e.setTimeout(e, t);
  }
  clearTimeout(e) {
    this.#e.clearTimeout(e);
  }
  setInterval(e, t) {
    return this.#e.setInterval(e, t);
  }
  clearInterval(e) {
    this.#e.clearInterval(e);
  }
}, Yh = new IN();
function HN(e) {
  setTimeout(e, 0);
}
var GN = typeof window > "u" || "Deno" in globalThis;
function Gn() {
}
function FN(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function qN(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function $N(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function Xh(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function YN(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function gx(e, t) {
  const { type: s = "all", exact: i, fetchStatus: r, predicate: l, queryKey: u, stale: d } = e;
  if (u) {
    if (i) {
      if (t.queryHash !== Zm(u, t.options)) return false;
    } else if (!Ho(t.queryKey, u)) return false;
  }
  if (s !== "all") {
    const f = t.isActive();
    if (s === "active" && !f || s === "inactive" && f) return false;
  }
  return !(typeof d == "boolean" && t.isStale() !== d || r && r !== t.state.fetchStatus || l && !l(t));
}
function yx(e, t) {
  const { exact: s, status: i, predicate: r, mutationKey: l } = e;
  if (l) {
    if (!t.options.mutationKey) return false;
    if (s) {
      if (Io(t.options.mutationKey) !== Io(l)) return false;
    } else if (!Ho(t.options.mutationKey, l)) return false;
  }
  return !(i && t.state.status !== i || r && !r(t));
}
function Zm(e, t) {
  return (t?.queryKeyHashFn || Io)(e);
}
function Io(e) {
  return JSON.stringify(e, (t, s) => Zh(s) ? Object.keys(s).sort().reduce((i, r) => (i[r] = s[r], i), {}) : s);
}
function Ho(e, t) {
  return e === t ? true : typeof e != typeof t ? false : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every((s) => Ho(e[s], t[s])) : false;
}
var XN = Object.prototype.hasOwnProperty;
function Sw(e, t, s = 0) {
  if (e === t) return e;
  if (s > 500) return t;
  const i = vx(e) && vx(t);
  if (!i && !(Zh(e) && Zh(t))) return t;
  const l = (i ? e : Object.keys(e)).length, u = i ? t : Object.keys(t), d = u.length, f = i ? new Array(d) : {};
  let m = 0;
  for (let y = 0; y < d; y++) {
    const v = i ? y : u[y], b = e[v], x = t[v];
    if (b === x) {
      f[v] = b, (i ? y < l : XN.call(e, v)) && m++;
      continue;
    }
    if (b === null || x === null || typeof b != "object" || typeof x != "object") {
      f[v] = x;
      continue;
    }
    const T = Sw(b, x, s + 1);
    f[v] = T, T === b && m++;
  }
  return l === d && m === l ? e : f;
}
function vx(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function Zh(e) {
  if (!xx(e)) return false;
  const t = e.constructor;
  if (t === void 0) return true;
  const s = t.prototype;
  return !(!xx(s) || !s.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype);
}
function xx(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function ZN(e) {
  return new Promise((t) => {
    Yh.setTimeout(t, e);
  });
}
function KN(e, t, s) {
  return typeof s.structuralSharing == "function" ? s.structuralSharing(e, t) : s.structuralSharing !== false ? Sw(e, t) : t;
}
function QN(e, t, s = 0) {
  const i = [...e, t];
  return s && i.length > s ? i.slice(1) : i;
}
function WN(e, t, s = 0) {
  const i = [t, ...e];
  return s && i.length > s ? i.slice(0, -1) : i;
}
var Km = /* @__PURE__ */ Symbol();
function Tw(e, t) {
  return !e.queryFn && t?.initialPromise ? () => t.initialPromise : !e.queryFn || e.queryFn === Km ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn;
}
function JN(e, t, s) {
  let i = false, r;
  return Object.defineProperty(e, "signal", { enumerable: true, get: () => (r ??= t(), i || (i = true, r.aborted ? s() : r.addEventListener("abort", s, { once: true })), r) }), e;
}
var Cw = /* @__PURE__ */ (() => {
  let e = () => GN;
  return { isServer() {
    return e();
  }, setIsServer(t) {
    e = t;
  } };
})();
function e_() {
  let e, t;
  const s = new Promise((r, l) => {
    e = r, t = l;
  });
  s.status = "pending", s.catch(() => {
  });
  function i(r) {
    Object.assign(s, r), delete s.resolve, delete s.reject;
  }
  return s.resolve = (r) => {
    i({ status: "fulfilled", value: r }), e(r);
  }, s.reject = (r) => {
    i({ status: "rejected", reason: r }), t(r);
  }, s;
}
var t_ = HN;
function n_() {
  let e = [], t = 0, s = (d) => {
    d();
  }, i = (d) => {
    d();
  }, r = t_;
  const l = (d) => {
    t ? e.push(d) : r(() => {
      s(d);
    });
  }, u = () => {
    const d = e;
    e = [], d.length && r(() => {
      i(() => {
        d.forEach((f) => {
          s(f);
        });
      });
    });
  };
  return { batch: (d) => {
    let f;
    t++;
    try {
      f = d();
    } finally {
      t--, t || u();
    }
    return f;
  }, batchCalls: (d) => (...f) => {
    l(() => {
      d(...f);
    });
  }, schedule: l, setNotifyFunction: (d) => {
    s = d;
  }, setBatchNotifyFunction: (d) => {
    i = d;
  }, setScheduler: (d) => {
    r = d;
  } };
}
var Yt = n_(), s_ = class extends Cu {
  #e = true;
  #n;
  #t;
  constructor() {
    super(), this.#t = (e) => {
      if (typeof window < "u" && window.addEventListener) {
        const t = () => e(true), s = () => e(false);
        return window.addEventListener("online", t, false), window.addEventListener("offline", s, false), () => {
          window.removeEventListener("online", t), window.removeEventListener("offline", s);
        };
      }
    };
  }
  onSubscribe() {
    this.#n || this.setEventListener(this.#t);
  }
  onUnsubscribe() {
    this.hasListeners() || (this.#n?.(), this.#n = void 0);
  }
  setEventListener(e) {
    this.#t = e, this.#n?.(), this.#n = e(this.setOnline.bind(this));
  }
  setOnline(e) {
    this.#e !== e && (this.#e = e, this.listeners.forEach((s) => {
      s(e);
    }));
  }
  isOnline() {
    return this.#e;
  }
}, Qc = new s_();
function i_(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function Ew(e) {
  return (e ?? "online") === "online" ? Qc.isOnline() : true;
}
var Kh = class extends Error {
  constructor(e) {
    super("CancelledError"), this.revert = e?.revert, this.silent = e?.silent;
  }
};
function Aw(e) {
  let t = false, s = 0, i;
  const r = e_(), l = () => r.status !== "pending", u = (S) => {
    if (!l()) {
      const C = new Kh(S);
      b(C), e.onCancel?.(C);
    }
  }, d = () => {
    t = true;
  }, f = () => {
    t = false;
  }, m = () => ww.isFocused() && (e.networkMode === "always" || Qc.isOnline()) && e.canRun(), y = () => Ew(e.networkMode) && e.canRun(), v = (S) => {
    l() || (i?.(), r.resolve(S));
  }, b = (S) => {
    l() || (i?.(), r.reject(S));
  }, x = () => new Promise((S) => {
    i = (C) => {
      (l() || m()) && S(C);
    }, e.onPause?.();
  }).then(() => {
    i = void 0, l() || e.onContinue?.();
  }), T = () => {
    if (l()) return;
    let S;
    const C = s === 0 ? e.initialPromise : void 0;
    try {
      S = C ?? e.fn();
    } catch (_) {
      S = Promise.reject(_);
    }
    Promise.resolve(S).then(v).catch((_) => {
      if (l()) return;
      const M = e.retry ?? (Cw.isServer() ? 0 : 3), j = e.retryDelay ?? i_, P = typeof j == "function" ? j(s, _) : j, O = M === true || typeof M == "number" && s < M || typeof M == "function" && M(s, _);
      if (t || !O) {
        b(_);
        return;
      }
      s++, e.onFail?.(s, _), ZN(P).then(() => m() ? void 0 : x()).then(() => {
        t ? b(_) : T();
      });
    });
  };
  return { promise: r, status: () => r.status, cancel: u, continue: () => (i?.(), r), cancelRetry: d, continueRetry: f, canStart: y, start: () => (y() ? T() : x().then(T), r) };
}
var Nw = class {
  #e;
  destroy() {
    this.clearGcTimeout();
  }
  scheduleGc() {
    this.clearGcTimeout(), qN(this.gcTime) && (this.#e = Yh.setTimeout(() => {
      this.optionalRemove();
    }, this.gcTime));
  }
  updateGcTime(e) {
    this.gcTime = Math.max(this.gcTime || 0, e ?? (Cw.isServer() ? 1 / 0 : 300 * 1e3));
  }
  clearGcTimeout() {
    this.#e && (Yh.clearTimeout(this.#e), this.#e = void 0);
  }
}, a_ = class extends Nw {
  #e;
  #n;
  #t;
  #i;
  #s;
  #a;
  #r;
  constructor(e) {
    super(), this.#r = false, this.#a = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.#i = e.client, this.#t = this.#i.getQueryCache(), this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.#e = wx(this.options), this.state = e.state ?? this.#e, this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  get promise() {
    return this.#s?.promise;
  }
  setOptions(e) {
    if (this.options = { ...this.#a, ...e }, this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
      const t = wx(this.options);
      t.data !== void 0 && (this.setState(bx(t.data, t.dataUpdatedAt)), this.#e = t);
    }
  }
  optionalRemove() {
    !this.observers.length && this.state.fetchStatus === "idle" && this.#t.remove(this);
  }
  setData(e, t) {
    const s = KN(this.state.data, e, this.options);
    return this.#o({ data: s, type: "success", dataUpdatedAt: t?.updatedAt, manual: t?.manual }), s;
  }
  setState(e, t) {
    this.#o({ type: "setState", state: e, setStateOptions: t });
  }
  cancel(e) {
    const t = this.#s?.promise;
    return this.#s?.cancel(e), t ? t.then(Gn).catch(Gn) : Promise.resolve();
  }
  destroy() {
    super.destroy(), this.cancel({ silent: true });
  }
  get resetState() {
    return this.#e;
  }
  reset() {
    this.destroy(), this.setState(this.resetState);
  }
  isActive() {
    return this.observers.some((e) => YN(e.options.enabled, this) !== false);
  }
  isDisabled() {
    return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Km || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    return this.getObserversCount() > 0 ? this.observers.some((e) => Xh(e.options.staleTime, this) === "static") : false;
  }
  isStale() {
    return this.getObserversCount() > 0 ? this.observers.some((e) => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated;
  }
  isStaleByTime(e = 0) {
    return this.state.data === void 0 ? true : e === "static" ? false : this.state.isInvalidated ? true : !$N(this.state.dataUpdatedAt, e);
  }
  onFocus() {
    this.observers.find((t) => t.shouldFetchOnWindowFocus())?.refetch({ cancelRefetch: false }), this.#s?.continue();
  }
  onOnline() {
    this.observers.find((t) => t.shouldFetchOnReconnect())?.refetch({ cancelRefetch: false }), this.#s?.continue();
  }
  addObserver(e) {
    this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.#t.notify({ type: "observerAdded", query: this, observer: e }));
  }
  removeObserver(e) {
    this.observers.includes(e) && (this.observers = this.observers.filter((t) => t !== e), this.observers.length || (this.#s && (this.#r || this.#l() ? this.#s.cancel({ revert: true }) : this.#s.cancelRetry()), this.scheduleGc()), this.#t.notify({ type: "observerRemoved", query: this, observer: e }));
  }
  getObserversCount() {
    return this.observers.length;
  }
  #l() {
    return this.state.fetchStatus === "paused" && this.state.status === "pending";
  }
  invalidate() {
    this.state.isInvalidated || this.#o({ type: "invalidate" });
  }
  async fetch(e, t) {
    if (this.state.fetchStatus !== "idle" && this.#s?.status() !== "rejected") {
      if (this.state.data !== void 0 && t?.cancelRefetch) this.cancel({ silent: true });
      else if (this.#s) return this.#s.continueRetry(), this.#s.promise;
    }
    if (e && this.setOptions(e), !this.options.queryFn) {
      const d = this.observers.find((f) => f.options.queryFn);
      d && this.setOptions(d.options);
    }
    const s = new AbortController(), i = (d) => {
      Object.defineProperty(d, "signal", { enumerable: true, get: () => (this.#r = true, s.signal) });
    }, r = () => {
      const d = Tw(this.options, t), m = (() => {
        const y = { client: this.#i, queryKey: this.queryKey, meta: this.meta };
        return i(y), y;
      })();
      return this.#r = false, this.options.persister ? this.options.persister(d, m, this) : d(m);
    }, u = (() => {
      const d = { fetchOptions: t, options: this.options, queryKey: this.queryKey, client: this.#i, state: this.state, fetchFn: r };
      return i(d), d;
    })();
    this.options.behavior?.onFetch(u, this), this.#n = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== u.fetchOptions?.meta) && this.#o({ type: "fetch", meta: u.fetchOptions?.meta }), this.#s = Aw({ initialPromise: t?.initialPromise, fn: u.fetchFn, onCancel: (d) => {
      d instanceof Kh && d.revert && this.setState({ ...this.#n, fetchStatus: "idle" }), s.abort();
    }, onFail: (d, f) => {
      this.#o({ type: "failed", failureCount: d, error: f });
    }, onPause: () => {
      this.#o({ type: "pause" });
    }, onContinue: () => {
      this.#o({ type: "continue" });
    }, retry: u.options.retry, retryDelay: u.options.retryDelay, networkMode: u.options.networkMode, canRun: () => true });
    try {
      const d = await this.#s.start();
      if (d === void 0) throw new Error(`${this.queryHash} data is undefined`);
      return this.setData(d), this.#t.config.onSuccess?.(d, this), this.#t.config.onSettled?.(d, this.state.error, this), d;
    } catch (d) {
      if (d instanceof Kh) {
        if (d.silent) return this.#s.promise;
        if (d.revert) {
          if (this.state.data === void 0) throw d;
          return this.state.data;
        }
      }
      throw this.#o({ type: "error", error: d }), this.#t.config.onError?.(d, this), this.#t.config.onSettled?.(this.state.data, d, this), d;
    } finally {
      this.scheduleGc();
    }
  }
  #o(e) {
    const t = (s) => {
      switch (e.type) {
        case "failed":
          return { ...s, fetchFailureCount: e.failureCount, fetchFailureReason: e.error };
        case "pause":
          return { ...s, fetchStatus: "paused" };
        case "continue":
          return { ...s, fetchStatus: "fetching" };
        case "fetch":
          return { ...s, ...r_(s.data, this.options), fetchMeta: e.meta ?? null };
        case "success":
          const i = { ...s, ...bx(e.data, e.dataUpdatedAt), dataUpdateCount: s.dataUpdateCount + 1, ...!e.manual && { fetchStatus: "idle", fetchFailureCount: 0, fetchFailureReason: null } };
          return this.#n = e.manual ? i : void 0, i;
        case "error":
          const r = e.error;
          return { ...s, error: r, errorUpdateCount: s.errorUpdateCount + 1, errorUpdatedAt: Date.now(), fetchFailureCount: s.fetchFailureCount + 1, fetchFailureReason: r, fetchStatus: "idle", status: "error", isInvalidated: true };
        case "invalidate":
          return { ...s, isInvalidated: true };
        case "setState":
          return { ...s, ...e.state };
      }
    };
    this.state = t(this.state), Yt.batch(() => {
      this.observers.forEach((s) => {
        s.onQueryUpdate();
      }), this.#t.notify({ query: this, type: "updated", action: e });
    });
  }
};
function r_(e, t) {
  return { fetchFailureCount: 0, fetchFailureReason: null, fetchStatus: Ew(t.networkMode) ? "fetching" : "paused", ...e === void 0 && { error: null, status: "pending" } };
}
function bx(e, t) {
  return { data: e, dataUpdatedAt: t ?? Date.now(), error: null, isInvalidated: false, status: "success" };
}
function wx(e) {
  const t = typeof e.initialData == "function" ? e.initialData() : e.initialData, s = t !== void 0, i = s ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
  return { data: t, dataUpdateCount: 0, dataUpdatedAt: s ? i ?? Date.now() : 0, error: null, errorUpdateCount: 0, errorUpdatedAt: 0, fetchFailureCount: 0, fetchFailureReason: null, fetchMeta: null, isInvalidated: false, status: s ? "success" : "pending", fetchStatus: "idle" };
}
function Sx(e) {
  return { onFetch: (t, s) => {
    const i = t.options, r = t.fetchOptions?.meta?.fetchMore?.direction, l = t.state.data?.pages || [], u = t.state.data?.pageParams || [];
    let d = { pages: [], pageParams: [] }, f = 0;
    const m = async () => {
      let y = false;
      const v = (T) => {
        JN(T, () => t.signal, () => y = true);
      }, b = Tw(t.options, t.fetchOptions), x = async (T, S, C) => {
        if (y) return Promise.reject();
        if (S == null && T.pages.length) return Promise.resolve(T);
        const M = (() => {
          const B = { client: t.client, queryKey: t.queryKey, pageParam: S, direction: C ? "backward" : "forward", meta: t.options.meta };
          return v(B), B;
        })(), j = await b(M), { maxPages: P } = t.options, O = C ? WN : QN;
        return { pages: O(T.pages, j, P), pageParams: O(T.pageParams, S, P) };
      };
      if (r && l.length) {
        const T = r === "backward", S = T ? o_ : Tx, C = { pages: l, pageParams: u }, _ = S(i, C);
        d = await x(C, _, T);
      } else {
        const T = e ?? l.length;
        do {
          const S = f === 0 ? u[0] ?? i.initialPageParam : Tx(i, d);
          if (f > 0 && S == null) break;
          d = await x(d, S), f++;
        } while (f < T);
      }
      return d;
    };
    t.options.persister ? t.fetchFn = () => t.options.persister?.(m, { client: t.client, queryKey: t.queryKey, meta: t.options.meta, signal: t.signal }, s) : t.fetchFn = m;
  } };
}
function Tx(e, { pages: t, pageParams: s }) {
  const i = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[i], t, s[i], s) : void 0;
}
function o_(e, { pages: t, pageParams: s }) {
  return t.length > 0 ? e.getPreviousPageParam?.(t[0], t, s[0], s) : void 0;
}
var l_ = class extends Nw {
  #e;
  #n;
  #t;
  #i;
  constructor(e) {
    super(), this.#e = e.client, this.mutationId = e.mutationId, this.#t = e.mutationCache, this.#n = [], this.state = e.state || c_(), this.setOptions(e.options), this.scheduleGc();
  }
  setOptions(e) {
    this.options = e, this.updateGcTime(this.options.gcTime);
  }
  get meta() {
    return this.options.meta;
  }
  addObserver(e) {
    this.#n.includes(e) || (this.#n.push(e), this.clearGcTimeout(), this.#t.notify({ type: "observerAdded", mutation: this, observer: e }));
  }
  removeObserver(e) {
    this.#n = this.#n.filter((t) => t !== e), this.scheduleGc(), this.#t.notify({ type: "observerRemoved", mutation: this, observer: e });
  }
  optionalRemove() {
    this.#n.length || (this.state.status === "pending" ? this.scheduleGc() : this.#t.remove(this));
  }
  continue() {
    return this.#i?.continue() ?? this.execute(this.state.variables);
  }
  async execute(e) {
    const t = () => {
      this.#s({ type: "continue" });
    }, s = { client: this.#e, meta: this.options.meta, mutationKey: this.options.mutationKey };
    this.#i = Aw({ fn: () => this.options.mutationFn ? this.options.mutationFn(e, s) : Promise.reject(new Error("No mutationFn found")), onFail: (l, u) => {
      this.#s({ type: "failed", failureCount: l, error: u });
    }, onPause: () => {
      this.#s({ type: "pause" });
    }, onContinue: t, retry: this.options.retry ?? 0, retryDelay: this.options.retryDelay, networkMode: this.options.networkMode, canRun: () => this.#t.canRun(this) });
    const i = this.state.status === "pending", r = !this.#i.canStart();
    try {
      if (i) t();
      else {
        this.#s({ type: "pending", variables: e, isPaused: r }), this.#t.config.onMutate && await this.#t.config.onMutate(e, this, s);
        const u = await this.options.onMutate?.(e, s);
        u !== this.state.context && this.#s({ type: "pending", context: u, variables: e, isPaused: r });
      }
      const l = await this.#i.start();
      return await this.#t.config.onSuccess?.(l, e, this.state.context, this, s), await this.options.onSuccess?.(l, e, this.state.context, s), await this.#t.config.onSettled?.(l, null, this.state.variables, this.state.context, this, s), await this.options.onSettled?.(l, null, e, this.state.context, s), this.#s({ type: "success", data: l }), l;
    } catch (l) {
      try {
        await this.#t.config.onError?.(l, e, this.state.context, this, s);
      } catch (u) {
        Promise.reject(u);
      }
      try {
        await this.options.onError?.(l, e, this.state.context, s);
      } catch (u) {
        Promise.reject(u);
      }
      try {
        await this.#t.config.onSettled?.(void 0, l, this.state.variables, this.state.context, this, s);
      } catch (u) {
        Promise.reject(u);
      }
      try {
        await this.options.onSettled?.(void 0, l, e, this.state.context, s);
      } catch (u) {
        Promise.reject(u);
      }
      throw this.#s({ type: "error", error: l }), l;
    } finally {
      this.#t.runNext(this);
    }
  }
  #s(e) {
    const t = (s) => {
      switch (e.type) {
        case "failed":
          return { ...s, failureCount: e.failureCount, failureReason: e.error };
        case "pause":
          return { ...s, isPaused: true };
        case "continue":
          return { ...s, isPaused: false };
        case "pending":
          return { ...s, context: e.context, data: void 0, failureCount: 0, failureReason: null, error: null, isPaused: e.isPaused, status: "pending", variables: e.variables, submittedAt: Date.now() };
        case "success":
          return { ...s, data: e.data, failureCount: 0, failureReason: null, error: null, status: "success", isPaused: false };
        case "error":
          return { ...s, data: void 0, error: e.error, failureCount: s.failureCount + 1, failureReason: e.error, isPaused: false, status: "error" };
      }
    };
    this.state = t(this.state), Yt.batch(() => {
      this.#n.forEach((s) => {
        s.onMutationUpdate(e);
      }), this.#t.notify({ mutation: this, type: "updated", action: e });
    });
  }
};
function c_() {
  return { context: void 0, data: void 0, error: null, failureCount: 0, failureReason: null, isPaused: false, status: "idle", variables: void 0, submittedAt: 0 };
}
var u_ = class extends Cu {
  constructor(e = {}) {
    super(), this.config = e, this.#e = /* @__PURE__ */ new Set(), this.#n = /* @__PURE__ */ new Map(), this.#t = 0;
  }
  #e;
  #n;
  #t;
  build(e, t, s) {
    const i = new l_({ client: e, mutationCache: this, mutationId: ++this.#t, options: e.defaultMutationOptions(t), state: s });
    return this.add(i), i;
  }
  add(e) {
    this.#e.add(e);
    const t = Ac(e);
    if (typeof t == "string") {
      const s = this.#n.get(t);
      s ? s.push(e) : this.#n.set(t, [e]);
    }
    this.notify({ type: "added", mutation: e });
  }
  remove(e) {
    if (this.#e.delete(e)) {
      const t = Ac(e);
      if (typeof t == "string") {
        const s = this.#n.get(t);
        if (s) if (s.length > 1) {
          const i = s.indexOf(e);
          i !== -1 && s.splice(i, 1);
        } else s[0] === e && this.#n.delete(t);
      }
    }
    this.notify({ type: "removed", mutation: e });
  }
  canRun(e) {
    const t = Ac(e);
    if (typeof t == "string") {
      const i = this.#n.get(t)?.find((r) => r.state.status === "pending");
      return !i || i === e;
    } else return true;
  }
  runNext(e) {
    const t = Ac(e);
    return typeof t == "string" ? this.#n.get(t)?.find((i) => i !== e && i.state.isPaused)?.continue() ?? Promise.resolve() : Promise.resolve();
  }
  clear() {
    Yt.batch(() => {
      this.#e.forEach((e) => {
        this.notify({ type: "removed", mutation: e });
      }), this.#e.clear(), this.#n.clear();
    });
  }
  getAll() {
    return Array.from(this.#e);
  }
  find(e) {
    const t = { exact: true, ...e };
    return this.getAll().find((s) => yx(t, s));
  }
  findAll(e = {}) {
    return this.getAll().filter((t) => yx(e, t));
  }
  notify(e) {
    Yt.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  resumePausedMutations() {
    const e = this.getAll().filter((t) => t.state.isPaused);
    return Yt.batch(() => Promise.all(e.map((t) => t.continue().catch(Gn))));
  }
};
function Ac(e) {
  return e.options.scope?.id;
}
var d_ = class extends Cu {
  constructor(e = {}) {
    super(), this.config = e, this.#e = /* @__PURE__ */ new Map();
  }
  #e;
  build(e, t, s) {
    const i = t.queryKey, r = t.queryHash ?? Zm(i, t);
    let l = this.get(r);
    return l || (l = new a_({ client: e, queryKey: i, queryHash: r, options: e.defaultQueryOptions(t), state: s, defaultOptions: e.getQueryDefaults(i) }), this.add(l)), l;
  }
  add(e) {
    this.#e.has(e.queryHash) || (this.#e.set(e.queryHash, e), this.notify({ type: "added", query: e }));
  }
  remove(e) {
    const t = this.#e.get(e.queryHash);
    t && (e.destroy(), t === e && this.#e.delete(e.queryHash), this.notify({ type: "removed", query: e }));
  }
  clear() {
    Yt.batch(() => {
      this.getAll().forEach((e) => {
        this.remove(e);
      });
    });
  }
  get(e) {
    return this.#e.get(e);
  }
  getAll() {
    return [...this.#e.values()];
  }
  find(e) {
    const t = { exact: true, ...e };
    return this.getAll().find((s) => gx(t, s));
  }
  findAll(e = {}) {
    const t = this.getAll();
    return Object.keys(e).length > 0 ? t.filter((s) => gx(e, s)) : t;
  }
  notify(e) {
    Yt.batch(() => {
      this.listeners.forEach((t) => {
        t(e);
      });
    });
  }
  onFocus() {
    Yt.batch(() => {
      this.getAll().forEach((e) => {
        e.onFocus();
      });
    });
  }
  onOnline() {
    Yt.batch(() => {
      this.getAll().forEach((e) => {
        e.onOnline();
      });
    });
  }
}, f_ = class {
  #e;
  #n;
  #t;
  #i;
  #s;
  #a;
  #r;
  #l;
  constructor(e = {}) {
    this.#e = e.queryCache || new d_(), this.#n = e.mutationCache || new u_(), this.#t = e.defaultOptions || {}, this.#i = /* @__PURE__ */ new Map(), this.#s = /* @__PURE__ */ new Map(), this.#a = 0;
  }
  mount() {
    this.#a++, this.#a === 1 && (this.#r = ww.subscribe(async (e) => {
      e && (await this.resumePausedMutations(), this.#e.onFocus());
    }), this.#l = Qc.subscribe(async (e) => {
      e && (await this.resumePausedMutations(), this.#e.onOnline());
    }));
  }
  unmount() {
    this.#a--, this.#a === 0 && (this.#r?.(), this.#r = void 0, this.#l?.(), this.#l = void 0);
  }
  isFetching(e) {
    return this.#e.findAll({ ...e, fetchStatus: "fetching" }).length;
  }
  isMutating(e) {
    return this.#n.findAll({ ...e, status: "pending" }).length;
  }
  getQueryData(e) {
    const t = this.defaultQueryOptions({ queryKey: e });
    return this.#e.get(t.queryHash)?.state.data;
  }
  ensureQueryData(e) {
    const t = this.defaultQueryOptions(e), s = this.#e.build(this, t), i = s.state.data;
    return i === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && s.isStaleByTime(Xh(t.staleTime, s)) && this.prefetchQuery(t), Promise.resolve(i));
  }
  getQueriesData(e) {
    return this.#e.findAll(e).map(({ queryKey: t, state: s }) => {
      const i = s.data;
      return [t, i];
    });
  }
  setQueryData(e, t, s) {
    const i = this.defaultQueryOptions({ queryKey: e }), l = this.#e.get(i.queryHash)?.state.data, u = FN(t, l);
    if (u !== void 0) return this.#e.build(this, i).setData(u, { ...s, manual: true });
  }
  setQueriesData(e, t, s) {
    return Yt.batch(() => this.#e.findAll(e).map(({ queryKey: i }) => [i, this.setQueryData(i, t, s)]));
  }
  getQueryState(e) {
    const t = this.defaultQueryOptions({ queryKey: e });
    return this.#e.get(t.queryHash)?.state;
  }
  removeQueries(e) {
    const t = this.#e;
    Yt.batch(() => {
      t.findAll(e).forEach((s) => {
        t.remove(s);
      });
    });
  }
  resetQueries(e, t) {
    const s = this.#e;
    return Yt.batch(() => (s.findAll(e).forEach((i) => {
      i.reset();
    }), this.refetchQueries({ type: "active", ...e }, t)));
  }
  cancelQueries(e, t = {}) {
    const s = { revert: true, ...t }, i = Yt.batch(() => this.#e.findAll(e).map((r) => r.cancel(s)));
    return Promise.all(i).then(Gn).catch(Gn);
  }
  invalidateQueries(e, t = {}) {
    return Yt.batch(() => (this.#e.findAll(e).forEach((s) => {
      s.invalidate();
    }), e?.refetchType === "none" ? Promise.resolve() : this.refetchQueries({ ...e, type: e?.refetchType ?? e?.type ?? "active" }, t)));
  }
  refetchQueries(e, t = {}) {
    const s = { ...t, cancelRefetch: t.cancelRefetch ?? true }, i = Yt.batch(() => this.#e.findAll(e).filter((r) => !r.isDisabled() && !r.isStatic()).map((r) => {
      let l = r.fetch(void 0, s);
      return s.throwOnError || (l = l.catch(Gn)), r.state.fetchStatus === "paused" ? Promise.resolve() : l;
    }));
    return Promise.all(i).then(Gn);
  }
  fetchQuery(e) {
    const t = this.defaultQueryOptions(e);
    t.retry === void 0 && (t.retry = false);
    const s = this.#e.build(this, t);
    return s.isStaleByTime(Xh(t.staleTime, s)) ? s.fetch(t) : Promise.resolve(s.state.data);
  }
  prefetchQuery(e) {
    return this.fetchQuery(e).then(Gn).catch(Gn);
  }
  fetchInfiniteQuery(e) {
    return e.behavior = Sx(e.pages), this.fetchQuery(e);
  }
  prefetchInfiniteQuery(e) {
    return this.fetchInfiniteQuery(e).then(Gn).catch(Gn);
  }
  ensureInfiniteQueryData(e) {
    return e.behavior = Sx(e.pages), this.ensureQueryData(e);
  }
  resumePausedMutations() {
    return Qc.isOnline() ? this.#n.resumePausedMutations() : Promise.resolve();
  }
  getQueryCache() {
    return this.#e;
  }
  getMutationCache() {
    return this.#n;
  }
  getDefaultOptions() {
    return this.#t;
  }
  setDefaultOptions(e) {
    this.#t = e;
  }
  setQueryDefaults(e, t) {
    this.#i.set(Io(e), { queryKey: e, defaultOptions: t });
  }
  getQueryDefaults(e) {
    const t = [...this.#i.values()], s = {};
    return t.forEach((i) => {
      Ho(e, i.queryKey) && Object.assign(s, i.defaultOptions);
    }), s;
  }
  setMutationDefaults(e, t) {
    this.#s.set(Io(e), { mutationKey: e, defaultOptions: t });
  }
  getMutationDefaults(e) {
    const t = [...this.#s.values()], s = {};
    return t.forEach((i) => {
      Ho(e, i.mutationKey) && Object.assign(s, i.defaultOptions);
    }), s;
  }
  defaultQueryOptions(e) {
    if (e._defaulted) return e;
    const t = { ...this.#t.queries, ...this.getQueryDefaults(e.queryKey), ...e, _defaulted: true };
    return t.queryHash || (t.queryHash = Zm(t.queryKey, t)), t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"), t.throwOnError === void 0 && (t.throwOnError = !!t.suspense), !t.networkMode && t.persister && (t.networkMode = "offlineFirst"), t.queryFn === Km && (t.enabled = false), t;
  }
  defaultMutationOptions(e) {
    return e?._defaulted ? e : { ...this.#t.mutations, ...e?.mutationKey && this.getMutationDefaults(e.mutationKey), ...e, _defaulted: true };
  }
  clear() {
    this.#e.clear(), this.#n.clear();
  }
}, h_ = A.createContext(void 0), m_ = ({ client: e, children: t }) => (A.useEffect(() => (e.mount(), () => {
  e.unmount();
}), [e]), p.jsx(h_.Provider, { value: e, children: t }));
const p_ = 1, g_ = 1e6;
let dh = 0;
function y_() {
  return dh = (dh + 1) % Number.MAX_SAFE_INTEGER, dh.toString();
}
const fh = /* @__PURE__ */ new Map(), Cx = (e) => {
  if (fh.has(e)) return;
  const t = setTimeout(() => {
    fh.delete(e), Oo({ type: "REMOVE_TOAST", toastId: e });
  }, g_);
  fh.set(e, t);
}, v_ = (e, t) => {
  switch (t.type) {
    case "ADD_TOAST":
      return { ...e, toasts: [t.toast, ...e.toasts].slice(0, p_) };
    case "UPDATE_TOAST":
      return { ...e, toasts: e.toasts.map((s) => s.id === t.toast.id ? { ...s, ...t.toast } : s) };
    case "DISMISS_TOAST": {
      const { toastId: s } = t;
      return s ? Cx(s) : e.toasts.forEach((i) => {
        Cx(i.id);
      }), { ...e, toasts: e.toasts.map((i) => i.id === s || s === void 0 ? { ...i, open: false } : i) };
    }
    case "REMOVE_TOAST":
      return t.toastId === void 0 ? { ...e, toasts: [] } : { ...e, toasts: e.toasts.filter((s) => s.id !== t.toastId) };
  }
}, zc = [];
let Bc = { toasts: [] };
function Oo(e) {
  Bc = v_(Bc, e), zc.forEach((t) => {
    t(Bc);
  });
}
function x_({ ...e }) {
  const t = y_(), s = (r) => Oo({ type: "UPDATE_TOAST", toast: { ...r, id: t } }), i = () => Oo({ type: "DISMISS_TOAST", toastId: t });
  return Oo({ type: "ADD_TOAST", toast: { ...e, id: t, open: true, onOpenChange: (r) => {
    r || i();
  } } }), { id: t, dismiss: i, update: s };
}
function Qm() {
  const [e, t] = A.useState(Bc);
  return A.useEffect(() => (zc.push(t), () => {
    const s = zc.indexOf(t);
    s > -1 && zc.splice(s, 1);
  }), [e]), { ...e, toast: x_, dismiss: (s) => Oo({ type: "DISMISS_TOAST", toastId: s }) };
}
var Eu = cw();
const b_ = lw(Eu);
function _t(e, t, { checkForDefaultPrevented: s = true } = {}) {
  return function(r) {
    if (e?.(r), s === false || !r.defaultPrevented) return t?.(r);
  };
}
function Ex(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function _w(...e) {
  return (t) => {
    let s = false;
    const i = e.map((r) => {
      const l = Ex(r, t);
      return !s && typeof l == "function" && (s = true), l;
    });
    if (s) return () => {
      for (let r = 0; r < i.length; r++) {
        const l = i[r];
        typeof l == "function" ? l() : Ex(e[r], null);
      }
    };
  };
}
function Xn(...e) {
  return A.useCallback(_w(...e), e);
}
function Au(e, t = []) {
  let s = [];
  function i(l, u) {
    const d = A.createContext(u), f = s.length;
    s = [...s, u];
    const m = (v) => {
      const { scope: b, children: x, ...T } = v, S = b?.[e]?.[f] || d, C = A.useMemo(() => T, Object.values(T));
      return p.jsx(S.Provider, { value: C, children: x });
    };
    m.displayName = l + "Provider";
    function y(v, b) {
      const x = b?.[e]?.[f] || d, T = A.useContext(x);
      if (T) return T;
      if (u !== void 0) return u;
      throw new Error(`\`${v}\` must be used within \`${l}\``);
    }
    return [m, y];
  }
  const r = () => {
    const l = s.map((u) => A.createContext(u));
    return function(d) {
      const f = d?.[e] || l;
      return A.useMemo(() => ({ [`__scope${e}`]: { ...d, [e]: f } }), [d, f]);
    };
  };
  return r.scopeName = e, [i, w_(r, ...t)];
}
function w_(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const s = () => {
    const i = e.map((r) => ({ useScope: r(), scopeName: r.scopeName }));
    return function(l) {
      const u = i.reduce((d, { useScope: f, scopeName: m }) => {
        const v = f(l)[`__scope${m}`];
        return { ...d, ...v };
      }, {});
      return A.useMemo(() => ({ [`__scope${t.scopeName}`]: u }), [u]);
    };
  };
  return s.scopeName = t.scopeName, s;
}
function Qh(e) {
  const t = S_(e), s = A.forwardRef((i, r) => {
    const { children: l, ...u } = i, d = A.Children.toArray(l), f = d.find(C_);
    if (f) {
      const m = f.props.children, y = d.map((v) => v === f ? A.Children.count(m) > 1 ? A.Children.only(null) : A.isValidElement(m) ? m.props.children : null : v);
      return p.jsx(t, { ...u, ref: r, children: A.isValidElement(m) ? A.cloneElement(m, void 0, y) : null });
    }
    return p.jsx(t, { ...u, ref: r, children: l });
  });
  return s.displayName = `${e}.Slot`, s;
}
function S_(e) {
  const t = A.forwardRef((s, i) => {
    const { children: r, ...l } = s;
    if (A.isValidElement(r)) {
      const u = A_(r), d = E_(l, r.props);
      return r.type !== A.Fragment && (d.ref = i ? _w(i, u) : u), A.cloneElement(r, d);
    }
    return A.Children.count(r) > 1 ? A.Children.only(null) : null;
  });
  return t.displayName = `${e}.SlotClone`, t;
}
var jw = /* @__PURE__ */ Symbol("radix.slottable");
function T_(e) {
  const t = ({ children: s }) => p.jsx(p.Fragment, { children: s });
  return t.displayName = `${e}.Slottable`, t.__radixId = jw, t;
}
function C_(e) {
  return A.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === jw;
}
function E_(e, t) {
  const s = { ...t };
  for (const i in t) {
    const r = e[i], l = t[i];
    /^on[A-Z]/.test(i) ? r && l ? s[i] = (...d) => {
      const f = l(...d);
      return r(...d), f;
    } : r && (s[i] = r) : i === "style" ? s[i] = { ...r, ...l } : i === "className" && (s[i] = [r, l].filter(Boolean).join(" "));
  }
  return { ...e, ...s };
}
function A_(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, s = t && "isReactWarning" in t && t.isReactWarning;
  return s ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, s = t && "isReactWarning" in t && t.isReactWarning, s ? e.props.ref : e.props.ref || e.ref);
}
function N_(e) {
  const t = e + "CollectionProvider", [s, i] = Au(t), [r, l] = s(t, { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }), u = (S) => {
    const { scope: C, children: _ } = S, M = ge.useRef(null), j = ge.useRef(/* @__PURE__ */ new Map()).current;
    return p.jsx(r, { scope: C, itemMap: j, collectionRef: M, children: _ });
  };
  u.displayName = t;
  const d = e + "CollectionSlot", f = Qh(d), m = ge.forwardRef((S, C) => {
    const { scope: _, children: M } = S, j = l(d, _), P = Xn(C, j.collectionRef);
    return p.jsx(f, { ref: P, children: M });
  });
  m.displayName = d;
  const y = e + "CollectionItemSlot", v = "data-radix-collection-item", b = Qh(y), x = ge.forwardRef((S, C) => {
    const { scope: _, children: M, ...j } = S, P = ge.useRef(null), O = Xn(C, P), B = l(y, _);
    return ge.useEffect(() => (B.itemMap.set(P, { ref: P, ...j }), () => {
      B.itemMap.delete(P);
    })), p.jsx(b, { [v]: "", ref: O, children: M });
  });
  x.displayName = y;
  function T(S) {
    const C = l(e + "CollectionConsumer", S);
    return ge.useCallback(() => {
      const M = C.collectionRef.current;
      if (!M) return [];
      const j = Array.from(M.querySelectorAll(`[${v}]`));
      return Array.from(C.itemMap.values()).sort((B, H) => j.indexOf(B.ref.current) - j.indexOf(H.ref.current));
    }, [C.collectionRef, C.itemMap]);
  }
  return [{ Provider: u, Slot: m, ItemSlot: x }, T, i];
}
var __ = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"], cn = __.reduce((e, t) => {
  const s = Qh(`Primitive.${t}`), i = A.forwardRef((r, l) => {
    const { asChild: u, ...d } = r, f = u ? s : t;
    return typeof window < "u" && (window[/* @__PURE__ */ Symbol.for("radix-ui")] = true), p.jsx(f, { ...d, ref: l });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function Mw(e, t) {
  e && Eu.flushSync(() => e.dispatchEvent(t));
}
function bi(e) {
  const t = A.useRef(e);
  return A.useEffect(() => {
    t.current = e;
  }), A.useMemo(() => (...s) => t.current?.(...s), []);
}
function j_(e, t = globalThis?.document) {
  const s = bi(e);
  A.useEffect(() => {
    const i = (r) => {
      r.key === "Escape" && s(r);
    };
    return t.addEventListener("keydown", i, { capture: true }), () => t.removeEventListener("keydown", i, { capture: true });
  }, [s, t]);
}
var M_ = "DismissableLayer", Wh = "dismissableLayer.update", k_ = "dismissableLayer.pointerDownOutside", O_ = "dismissableLayer.focusOutside", Ax, kw = A.createContext({ layers: /* @__PURE__ */ new Set(), layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(), branches: /* @__PURE__ */ new Set() }), Wm = A.forwardRef((e, t) => {
  const { disableOutsidePointerEvents: s = false, onEscapeKeyDown: i, onPointerDownOutside: r, onFocusOutside: l, onInteractOutside: u, onDismiss: d, ...f } = e, m = A.useContext(kw), [y, v] = A.useState(null), b = y?.ownerDocument ?? globalThis?.document, [, x] = A.useState({}), T = Xn(t, (H) => v(H)), S = Array.from(m.layers), [C] = [...m.layersWithOutsidePointerEventsDisabled].slice(-1), _ = S.indexOf(C), M = y ? S.indexOf(y) : -1, j = m.layersWithOutsidePointerEventsDisabled.size > 0, P = M >= _, O = D_((H) => {
    const k = H.target, J = [...m.branches].some((G) => G.contains(k));
    !P || J || (r?.(H), u?.(H), H.defaultPrevented || d?.());
  }, b), B = P_((H) => {
    const k = H.target;
    [...m.branches].some((G) => G.contains(k)) || (l?.(H), u?.(H), H.defaultPrevented || d?.());
  }, b);
  return j_((H) => {
    M === m.layers.size - 1 && (i?.(H), !H.defaultPrevented && d && (H.preventDefault(), d()));
  }, b), A.useEffect(() => {
    if (y) return s && (m.layersWithOutsidePointerEventsDisabled.size === 0 && (Ax = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), m.layersWithOutsidePointerEventsDisabled.add(y)), m.layers.add(y), Nx(), () => {
      s && m.layersWithOutsidePointerEventsDisabled.size === 1 && (b.body.style.pointerEvents = Ax);
    };
  }, [y, b, s, m]), A.useEffect(() => () => {
    y && (m.layers.delete(y), m.layersWithOutsidePointerEventsDisabled.delete(y), Nx());
  }, [y, m]), A.useEffect(() => {
    const H = () => x({});
    return document.addEventListener(Wh, H), () => document.removeEventListener(Wh, H);
  }, []), p.jsx(cn.div, { ...f, ref: T, style: { pointerEvents: j ? P ? "auto" : "none" : void 0, ...e.style }, onFocusCapture: _t(e.onFocusCapture, B.onFocusCapture), onBlurCapture: _t(e.onBlurCapture, B.onBlurCapture), onPointerDownCapture: _t(e.onPointerDownCapture, O.onPointerDownCapture) });
});
Wm.displayName = M_;
var R_ = "DismissableLayerBranch", Ow = A.forwardRef((e, t) => {
  const s = A.useContext(kw), i = A.useRef(null), r = Xn(t, i);
  return A.useEffect(() => {
    const l = i.current;
    if (l) return s.branches.add(l), () => {
      s.branches.delete(l);
    };
  }, [s.branches]), p.jsx(cn.div, { ...e, ref: r });
});
Ow.displayName = R_;
function D_(e, t = globalThis?.document) {
  const s = bi(e), i = A.useRef(false), r = A.useRef(() => {
  });
  return A.useEffect(() => {
    const l = (d) => {
      if (d.target && !i.current) {
        let f = function() {
          Rw(k_, s, m, { discrete: true });
        };
        const m = { originalEvent: d };
        d.pointerType === "touch" ? (t.removeEventListener("click", r.current), r.current = f, t.addEventListener("click", r.current, { once: true })) : f();
      } else t.removeEventListener("click", r.current);
      i.current = false;
    }, u = window.setTimeout(() => {
      t.addEventListener("pointerdown", l);
    }, 0);
    return () => {
      window.clearTimeout(u), t.removeEventListener("pointerdown", l), t.removeEventListener("click", r.current);
    };
  }, [t, s]), { onPointerDownCapture: () => i.current = true };
}
function P_(e, t = globalThis?.document) {
  const s = bi(e), i = A.useRef(false);
  return A.useEffect(() => {
    const r = (l) => {
      l.target && !i.current && Rw(O_, s, { originalEvent: l }, { discrete: false });
    };
    return t.addEventListener("focusin", r), () => t.removeEventListener("focusin", r);
  }, [t, s]), { onFocusCapture: () => i.current = true, onBlurCapture: () => i.current = false };
}
function Nx() {
  const e = new CustomEvent(Wh);
  document.dispatchEvent(e);
}
function Rw(e, t, s, { discrete: i }) {
  const r = s.originalEvent.target, l = new CustomEvent(e, { bubbles: false, cancelable: true, detail: s });
  t && r.addEventListener(e, t, { once: true }), i ? Mw(r, l) : r.dispatchEvent(l);
}
var V_ = Wm, L_ = Ow, wi = globalThis?.document ? A.useLayoutEffect : () => {
}, z_ = "Portal", Jm = A.forwardRef((e, t) => {
  const { container: s, ...i } = e, [r, l] = A.useState(false);
  wi(() => l(true), []);
  const u = s || r && globalThis?.document?.body;
  return u ? b_.createPortal(p.jsx(cn.div, { ...i, ref: t }), u) : null;
});
Jm.displayName = z_;
function B_(e, t) {
  return A.useReducer((s, i) => t[s][i] ?? s, e);
}
var Nu = (e) => {
  const { present: t, children: s } = e, i = U_(t), r = typeof s == "function" ? s({ present: i.isPresent }) : A.Children.only(s), l = Xn(i.ref, I_(r));
  return typeof s == "function" || i.isPresent ? A.cloneElement(r, { ref: l }) : null;
};
Nu.displayName = "Presence";
function U_(e) {
  const [t, s] = A.useState(), i = A.useRef(null), r = A.useRef(e), l = A.useRef("none"), u = e ? "mounted" : "unmounted", [d, f] = B_(u, { mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" }, unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" }, unmounted: { MOUNT: "mounted" } });
  return A.useEffect(() => {
    const m = Nc(i.current);
    l.current = d === "mounted" ? m : "none";
  }, [d]), wi(() => {
    const m = i.current, y = r.current;
    if (y !== e) {
      const b = l.current, x = Nc(m);
      e ? f("MOUNT") : x === "none" || m?.display === "none" ? f("UNMOUNT") : f(y && b !== x ? "ANIMATION_OUT" : "UNMOUNT"), r.current = e;
    }
  }, [e, f]), wi(() => {
    if (t) {
      let m;
      const y = t.ownerDocument.defaultView ?? window, v = (x) => {
        const S = Nc(i.current).includes(CSS.escape(x.animationName));
        if (x.target === t && S && (f("ANIMATION_END"), !r.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = y.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, b = (x) => {
        x.target === t && (l.current = Nc(i.current));
      };
      return t.addEventListener("animationstart", b), t.addEventListener("animationcancel", v), t.addEventListener("animationend", v), () => {
        y.clearTimeout(m), t.removeEventListener("animationstart", b), t.removeEventListener("animationcancel", v), t.removeEventListener("animationend", v);
      };
    } else f("ANIMATION_END");
  }, [t, f]), { isPresent: ["mounted", "unmountSuspended"].includes(d), ref: A.useCallback((m) => {
    i.current = m ? getComputedStyle(m) : null, s(m);
  }, []) };
}
function Nc(e) {
  return e?.animationName || "none";
}
function I_(e) {
  let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, s = t && "isReactWarning" in t && t.isReactWarning;
  return s ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, s = t && "isReactWarning" in t && t.isReactWarning, s ? e.props.ref : e.props.ref || e.ref);
}
var H_ = uw[" useInsertionEffect ".trim().toString()] || wi;
function G_({ prop: e, defaultProp: t, onChange: s = () => {
}, caller: i }) {
  const [r, l, u] = F_({ defaultProp: t, onChange: s }), d = e !== void 0, f = d ? e : r;
  {
    const y = A.useRef(e !== void 0);
    A.useEffect(() => {
      const v = y.current;
      v !== d && console.warn(`${i} is changing from ${v ? "controlled" : "uncontrolled"} to ${d ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), y.current = d;
    }, [d, i]);
  }
  const m = A.useCallback((y) => {
    if (d) {
      const v = q_(y) ? y(e) : y;
      v !== e && u.current?.(v);
    } else l(y);
  }, [d, e, l, u]);
  return [f, m];
}
function F_({ defaultProp: e, onChange: t }) {
  const [s, i] = A.useState(e), r = A.useRef(s), l = A.useRef(t);
  return H_(() => {
    l.current = t;
  }, [t]), A.useEffect(() => {
    r.current !== s && (l.current?.(s), r.current = s);
  }, [s, r]), [s, i, l];
}
function q_(e) {
  return typeof e == "function";
}
var $_ = Object.freeze({ position: "absolute", border: 0, width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", wordWrap: "normal" }), Y_ = "VisuallyHidden", _u = A.forwardRef((e, t) => p.jsx(cn.span, { ...e, ref: t, style: { ...$_, ...e.style } }));
_u.displayName = Y_;
var X_ = _u, ep = "ToastProvider", [tp, Z_, K_] = N_("Toast"), [Dw] = Au("Toast", [K_]), [Q_, ju] = Dw(ep), Pw = (e) => {
  const { __scopeToast: t, label: s = "Notification", duration: i = 5e3, swipeDirection: r = "right", swipeThreshold: l = 50, children: u } = e, [d, f] = A.useState(null), [m, y] = A.useState(0), v = A.useRef(false), b = A.useRef(false);
  return s.trim() || console.error(`Invalid prop \`label\` supplied to \`${ep}\`. Expected non-empty \`string\`.`), p.jsx(tp.Provider, { scope: t, children: p.jsx(Q_, { scope: t, label: s, duration: i, swipeDirection: r, swipeThreshold: l, toastCount: m, viewport: d, onViewportChange: f, onToastAdd: A.useCallback(() => y((x) => x + 1), []), onToastRemove: A.useCallback(() => y((x) => x - 1), []), isFocusedToastEscapeKeyDownRef: v, isClosePausedRef: b, children: u }) });
};
Pw.displayName = ep;
var Vw = "ToastViewport", W_ = ["F8"], Jh = "toast.viewportPause", em = "toast.viewportResume", Lw = A.forwardRef((e, t) => {
  const { __scopeToast: s, hotkey: i = W_, label: r = "Notifications ({hotkey})", ...l } = e, u = ju(Vw, s), d = Z_(s), f = A.useRef(null), m = A.useRef(null), y = A.useRef(null), v = A.useRef(null), b = Xn(t, v, u.onViewportChange), x = i.join("+").replace(/Key/g, "").replace(/Digit/g, ""), T = u.toastCount > 0;
  A.useEffect(() => {
    const C = (_) => {
      i.length !== 0 && i.every((j) => _[j] || _.code === j) && v.current?.focus();
    };
    return document.addEventListener("keydown", C), () => document.removeEventListener("keydown", C);
  }, [i]), A.useEffect(() => {
    const C = f.current, _ = v.current;
    if (T && C && _) {
      const M = () => {
        if (!u.isClosePausedRef.current) {
          const B = new CustomEvent(Jh);
          _.dispatchEvent(B), u.isClosePausedRef.current = true;
        }
      }, j = () => {
        if (u.isClosePausedRef.current) {
          const B = new CustomEvent(em);
          _.dispatchEvent(B), u.isClosePausedRef.current = false;
        }
      }, P = (B) => {
        !C.contains(B.relatedTarget) && j();
      }, O = () => {
        C.contains(document.activeElement) || j();
      };
      return C.addEventListener("focusin", M), C.addEventListener("focusout", P), C.addEventListener("pointermove", M), C.addEventListener("pointerleave", O), window.addEventListener("blur", M), window.addEventListener("focus", j), () => {
        C.removeEventListener("focusin", M), C.removeEventListener("focusout", P), C.removeEventListener("pointermove", M), C.removeEventListener("pointerleave", O), window.removeEventListener("blur", M), window.removeEventListener("focus", j);
      };
    }
  }, [T, u.isClosePausedRef]);
  const S = A.useCallback(({ tabbingDirection: C }) => {
    const M = d().map((j) => {
      const P = j.ref.current, O = [P, ...dj(P)];
      return C === "forwards" ? O : O.reverse();
    });
    return (C === "forwards" ? M.reverse() : M).flat();
  }, [d]);
  return A.useEffect(() => {
    const C = v.current;
    if (C) {
      const _ = (M) => {
        const j = M.altKey || M.ctrlKey || M.metaKey;
        if (M.key === "Tab" && !j) {
          const O = document.activeElement, B = M.shiftKey;
          if (M.target === C && B) {
            m.current?.focus();
            return;
          }
          const J = S({ tabbingDirection: B ? "backwards" : "forwards" }), G = J.findIndex((K) => K === O);
          hh(J.slice(G + 1)) ? M.preventDefault() : B ? m.current?.focus() : y.current?.focus();
        }
      };
      return C.addEventListener("keydown", _), () => C.removeEventListener("keydown", _);
    }
  }, [d, S]), p.jsxs(L_, { ref: f, role: "region", "aria-label": r.replace("{hotkey}", x), tabIndex: -1, style: { pointerEvents: T ? void 0 : "none" }, children: [T && p.jsx(tm, { ref: m, onFocusFromOutsideViewport: () => {
    const C = S({ tabbingDirection: "forwards" });
    hh(C);
  } }), p.jsx(tp.Slot, { scope: s, children: p.jsx(cn.ol, { tabIndex: -1, ...l, ref: b }) }), T && p.jsx(tm, { ref: y, onFocusFromOutsideViewport: () => {
    const C = S({ tabbingDirection: "backwards" });
    hh(C);
  } })] });
});
Lw.displayName = Vw;
var zw = "ToastFocusProxy", tm = A.forwardRef((e, t) => {
  const { __scopeToast: s, onFocusFromOutsideViewport: i, ...r } = e, l = ju(zw, s);
  return p.jsx(_u, { tabIndex: 0, ...r, ref: t, style: { position: "fixed" }, onFocus: (u) => {
    const d = u.relatedTarget;
    !l.viewport?.contains(d) && i();
  } });
});
tm.displayName = zw;
var Jo = "Toast", J_ = "toast.swipeStart", ej = "toast.swipeMove", tj = "toast.swipeCancel", nj = "toast.swipeEnd", Bw = A.forwardRef((e, t) => {
  const { forceMount: s, open: i, defaultOpen: r, onOpenChange: l, ...u } = e, [d, f] = G_({ prop: i, defaultProp: r ?? true, onChange: l, caller: Jo });
  return p.jsx(Nu, { present: s || d, children: p.jsx(aj, { open: d, ...u, ref: t, onClose: () => f(false), onPause: bi(e.onPause), onResume: bi(e.onResume), onSwipeStart: _t(e.onSwipeStart, (m) => {
    m.currentTarget.setAttribute("data-swipe", "start");
  }), onSwipeMove: _t(e.onSwipeMove, (m) => {
    const { x: y, y: v } = m.detail.delta;
    m.currentTarget.setAttribute("data-swipe", "move"), m.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${y}px`), m.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${v}px`);
  }), onSwipeCancel: _t(e.onSwipeCancel, (m) => {
    m.currentTarget.setAttribute("data-swipe", "cancel"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), m.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), m.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
  }), onSwipeEnd: _t(e.onSwipeEnd, (m) => {
    const { x: y, y: v } = m.detail.delta;
    m.currentTarget.setAttribute("data-swipe", "end"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), m.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${y}px`), m.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${v}px`), f(false);
  }) }) });
});
Bw.displayName = Jo;
var [sj, ij] = Dw(Jo, { onClose() {
} }), aj = A.forwardRef((e, t) => {
  const { __scopeToast: s, type: i = "foreground", duration: r, open: l, onClose: u, onEscapeKeyDown: d, onPause: f, onResume: m, onSwipeStart: y, onSwipeMove: v, onSwipeCancel: b, onSwipeEnd: x, ...T } = e, S = ju(Jo, s), [C, _] = A.useState(null), M = Xn(t, (W) => _(W)), j = A.useRef(null), P = A.useRef(null), O = r || S.duration, B = A.useRef(0), H = A.useRef(O), k = A.useRef(0), { onToastAdd: J, onToastRemove: G } = S, K = bi(() => {
    C?.contains(document.activeElement) && S.viewport?.focus(), u();
  }), Q = A.useCallback((W) => {
    !W || W === 1 / 0 || (window.clearTimeout(k.current), B.current = (/* @__PURE__ */ new Date()).getTime(), k.current = window.setTimeout(K, W));
  }, [K]);
  A.useEffect(() => {
    const W = S.viewport;
    if (W) {
      const re = () => {
        Q(H.current), m?.();
      }, V = () => {
        const I = (/* @__PURE__ */ new Date()).getTime() - B.current;
        H.current = H.current - I, window.clearTimeout(k.current), f?.();
      };
      return W.addEventListener(Jh, V), W.addEventListener(em, re), () => {
        W.removeEventListener(Jh, V), W.removeEventListener(em, re);
      };
    }
  }, [S.viewport, O, f, m, Q]), A.useEffect(() => {
    l && !S.isClosePausedRef.current && Q(O);
  }, [l, O, S.isClosePausedRef, Q]), A.useEffect(() => (J(), () => G()), [J, G]);
  const ae = A.useMemo(() => C ? $w(C) : null, [C]);
  return S.viewport ? p.jsxs(p.Fragment, { children: [ae && p.jsx(rj, { __scopeToast: s, role: "status", "aria-live": i === "foreground" ? "assertive" : "polite", children: ae }), p.jsx(sj, { scope: s, onClose: K, children: Eu.createPortal(p.jsx(tp.ItemSlot, { scope: s, children: p.jsx(V_, { asChild: true, onEscapeKeyDown: _t(d, () => {
    S.isFocusedToastEscapeKeyDownRef.current || K(), S.isFocusedToastEscapeKeyDownRef.current = false;
  }), children: p.jsx(cn.li, { tabIndex: 0, "data-state": l ? "open" : "closed", "data-swipe-direction": S.swipeDirection, ...T, ref: M, style: { userSelect: "none", touchAction: "none", ...e.style }, onKeyDown: _t(e.onKeyDown, (W) => {
    W.key === "Escape" && (d?.(W.nativeEvent), W.nativeEvent.defaultPrevented || (S.isFocusedToastEscapeKeyDownRef.current = true, K()));
  }), onPointerDown: _t(e.onPointerDown, (W) => {
    W.button === 0 && (j.current = { x: W.clientX, y: W.clientY });
  }), onPointerMove: _t(e.onPointerMove, (W) => {
    if (!j.current) return;
    const re = W.clientX - j.current.x, V = W.clientY - j.current.y, I = !!P.current, L = ["left", "right"].includes(S.swipeDirection), te = ["left", "up"].includes(S.swipeDirection) ? Math.min : Math.max, N = L ? te(0, re) : 0, ee = L ? 0 : te(0, V), de = W.pointerType === "touch" ? 10 : 2, ue = { x: N, y: ee }, we = { originalEvent: W, delta: ue };
    I ? (P.current = ue, _c(ej, v, we, { discrete: false })) : _x(ue, S.swipeDirection, de) ? (P.current = ue, _c(J_, y, we, { discrete: false }), W.target.setPointerCapture(W.pointerId)) : (Math.abs(re) > de || Math.abs(V) > de) && (j.current = null);
  }), onPointerUp: _t(e.onPointerUp, (W) => {
    const re = P.current, V = W.target;
    if (V.hasPointerCapture(W.pointerId) && V.releasePointerCapture(W.pointerId), P.current = null, j.current = null, re) {
      const I = W.currentTarget, L = { originalEvent: W, delta: re };
      _x(re, S.swipeDirection, S.swipeThreshold) ? _c(nj, x, L, { discrete: true }) : _c(tj, b, L, { discrete: true }), I.addEventListener("click", (te) => te.preventDefault(), { once: true });
    }
  }) }) }) }), S.viewport) })] }) : null;
}), rj = (e) => {
  const { __scopeToast: t, children: s, ...i } = e, r = ju(Jo, t), [l, u] = A.useState(false), [d, f] = A.useState(false);
  return cj(() => u(true)), A.useEffect(() => {
    const m = window.setTimeout(() => f(true), 1e3);
    return () => window.clearTimeout(m);
  }, []), d ? null : p.jsx(Jm, { asChild: true, children: p.jsx(_u, { ...i, children: l && p.jsxs(p.Fragment, { children: [r.label, " ", s] }) }) });
}, oj = "ToastTitle", Uw = A.forwardRef((e, t) => {
  const { __scopeToast: s, ...i } = e;
  return p.jsx(cn.div, { ...i, ref: t });
});
Uw.displayName = oj;
var lj = "ToastDescription", Iw = A.forwardRef((e, t) => {
  const { __scopeToast: s, ...i } = e;
  return p.jsx(cn.div, { ...i, ref: t });
});
Iw.displayName = lj;
var Hw = "ToastAction", Gw = A.forwardRef((e, t) => {
  const { altText: s, ...i } = e;
  return s.trim() ? p.jsx(qw, { altText: s, asChild: true, children: p.jsx(np, { ...i, ref: t }) }) : (console.error(`Invalid prop \`altText\` supplied to \`${Hw}\`. Expected non-empty \`string\`.`), null);
});
Gw.displayName = Hw;
var Fw = "ToastClose", np = A.forwardRef((e, t) => {
  const { __scopeToast: s, ...i } = e, r = ij(Fw, s);
  return p.jsx(qw, { asChild: true, children: p.jsx(cn.button, { type: "button", ...i, ref: t, onClick: _t(e.onClick, r.onClose) }) });
});
np.displayName = Fw;
var qw = A.forwardRef((e, t) => {
  const { __scopeToast: s, altText: i, ...r } = e;
  return p.jsx(cn.div, { "data-radix-toast-announce-exclude": "", "data-radix-toast-announce-alt": i || void 0, ...r, ref: t });
});
function $w(e) {
  const t = [];
  return Array.from(e.childNodes).forEach((i) => {
    if (i.nodeType === i.TEXT_NODE && i.textContent && t.push(i.textContent), uj(i)) {
      const r = i.ariaHidden || i.hidden || i.style.display === "none", l = i.dataset.radixToastAnnounceExclude === "";
      if (!r) if (l) {
        const u = i.dataset.radixToastAnnounceAlt;
        u && t.push(u);
      } else t.push(...$w(i));
    }
  }), t;
}
function _c(e, t, s, { discrete: i }) {
  const r = s.originalEvent.currentTarget, l = new CustomEvent(e, { bubbles: true, cancelable: true, detail: s });
  t && r.addEventListener(e, t, { once: true }), i ? Mw(r, l) : r.dispatchEvent(l);
}
var _x = (e, t, s = 0) => {
  const i = Math.abs(e.x), r = Math.abs(e.y), l = i > r;
  return t === "left" || t === "right" ? l && i > s : !l && r > s;
};
function cj(e = () => {
}) {
  const t = bi(e);
  wi(() => {
    let s = 0, i = 0;
    return s = window.requestAnimationFrame(() => i = window.requestAnimationFrame(t)), () => {
      window.cancelAnimationFrame(s), window.cancelAnimationFrame(i);
    };
  }, [t]);
}
function uj(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function dj(e) {
  const t = [], s = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (i) => {
    const r = i.tagName === "INPUT" && i.type === "hidden";
    return i.disabled || i.hidden || r ? NodeFilter.FILTER_SKIP : i.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
  } });
  for (; s.nextNode(); ) t.push(s.currentNode);
  return t;
}
function hh(e) {
  const t = document.activeElement;
  return e.some((s) => s === t ? true : (s.focus(), document.activeElement !== t));
}
var fj = Pw, Yw = Lw, Xw = Bw, Zw = Uw, Kw = Iw, Qw = Gw, Ww = np;
function Jw(e) {
  var t, s, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var r = e.length;
    for (t = 0; t < r; t++) e[t] && (s = Jw(e[t])) && (i && (i += " "), i += s);
  } else for (s in e) e[s] && (i && (i += " "), i += s);
  return i;
}
function eS() {
  for (var e, t, s = 0, i = "", r = arguments.length; s < r; s++) (e = arguments[s]) && (t = Jw(e)) && (i && (i += " "), i += t);
  return i;
}
const jx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Mx = eS, hj = (e, t) => (s) => {
  var i;
  if (t?.variants == null) return Mx(e, s?.class, s?.className);
  const { variants: r, defaultVariants: l } = t, u = Object.keys(r).map((m) => {
    const y = s?.[m], v = l?.[m];
    if (y === null) return null;
    const b = jx(y) || jx(v);
    return r[m][b];
  }), d = s && Object.entries(s).reduce((m, y) => {
    let [v, b] = y;
    return b === void 0 || (m[v] = b), m;
  }, {}), f = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((m, y) => {
    let { class: v, className: b, ...x } = y;
    return Object.entries(x).every((T) => {
      let [S, C] = T;
      return Array.isArray(C) ? C.includes({ ...l, ...d }[S]) : { ...l, ...d }[S] === C;
    }) ? [...m, v, b] : m;
  }, []);
  return Mx(e, u, f, s?.class, s?.className);
};
const mj = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), pj = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, s, i) => i ? i.toUpperCase() : s.toLowerCase()), kx = (e) => {
  const t = pj(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, tS = (...e) => e.filter((t, s, i) => !!t && t.trim() !== "" && i.indexOf(t) === s).join(" ").trim(), gj = (e) => {
  for (const t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return true;
};
var yj = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const vj = A.forwardRef(({ color: e = "currentColor", size: t = 24, strokeWidth: s = 2, absoluteStrokeWidth: i, className: r = "", children: l, iconNode: u, ...d }, f) => A.createElement("svg", { ref: f, ...yj, width: t, height: t, stroke: e, strokeWidth: i ? Number(s) * 24 / Number(t) : s, className: tS("lucide", r), ...!l && !gj(d) && { "aria-hidden": "true" }, ...d }, [...u.map(([m, y]) => A.createElement(m, y)), ...Array.isArray(l) ? l : [l]]));
const Ae = (e, t) => {
  const s = A.forwardRef(({ className: i, ...r }, l) => A.createElement(vj, { ref: l, iconNode: t, className: tS(`lucide-${mj(kx(e))}`, `lucide-${e}`, i), ...r }));
  return s.displayName = kx(e), s;
};
const xj = [["path", { d: "m12 19-7-7 7-7", key: "1l729n" }], ["path", { d: "M19 12H5", key: "x3x0zl" }]], nS = Ae("arrow-left", xj);
const bj = [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]], sp = Ae("arrow-right", bj);
const wj = [["path", { d: "M7 7h10v10", key: "1tivn9" }], ["path", { d: "M7 17 17 7", key: "1vkiza" }]], Sj = Ae("arrow-up-right", wj);
const Tj = [["path", { d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526", key: "1yiouv" }], ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]], Cj = Ae("award", Tj);
const Ej = [["path", { d: "M3 5v14", key: "1nt18q" }], ["path", { d: "M8 5v14", key: "1ybrkv" }], ["path", { d: "M12 5v14", key: "s699le" }], ["path", { d: "M17 5v14", key: "ycjyhj" }], ["path", { d: "M21 5v14", key: "nzette" }]], sS = Ae("barcode", Ej);
const Aj = [["path", { d: "M12 7v14", key: "1akyts" }], ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z", key: "ruj8y" }]], Nj = Ae("book-open", Aj);
const _j = [["path", { d: "M12 8V4H8", key: "hb8ula" }], ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }], ["path", { d: "M2 14h2", key: "vft8re" }], ["path", { d: "M20 14h2", key: "4cs60a" }], ["path", { d: "M15 13v2", key: "1xurst" }], ["path", { d: "M9 13v2", key: "rq6x2g" }]], jj = Ae("bot", _j);
const Mj = [["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }], ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]], kj = Ae("briefcase", Mj);
const Oj = [["path", { d: "M10 12h4", key: "a56b0p" }], ["path", { d: "M10 8h4", key: "1sr2af" }], ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }], ["path", { d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2", key: "secmi2" }], ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }]], iS = Ae("building-2", Oj);
const Rj = [["path", { d: "M8 2v4", key: "1cmpym" }], ["path", { d: "M16 2v4", key: "4m81vk" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }], ["path", { d: "M3 10h18", key: "8toen8" }]], aS = Ae("calendar", Rj);
const Dj = [["path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2", key: "5owen" }], ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }], ["path", { d: "M9 17h6", key: "r8uit2" }], ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]], rS = Ae("car", Dj);
const Pj = [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }], ["path", { d: "M18 17V9", key: "2bz60n" }], ["path", { d: "M13 17V5", key: "1frdt8" }], ["path", { d: "M8 17v-3", key: "17ska0" }]], Vj = Ae("chart-column", Pj);
const Lj = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], zj = Ae("check", Lj);
const Bj = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Uj = Ae("chevron-right", Bj);
const Ij = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]], pr = Ae("circle-check", Ij);
const Hj = [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", key: "116196" }], ["path", { d: "m9 14 2 2 4-4", key: "df797q" }]], Gj = Ae("clipboard-check", Hj);
const Fj = [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", key: "116196" }], ["path", { d: "M12 11h4", key: "1jrz19" }], ["path", { d: "M12 16h4", key: "n85exb" }], ["path", { d: "M8 11h.01", key: "1dfujw" }], ["path", { d: "M8 16h.01", key: "18s6g9" }]], oS = Ae("clipboard-list", Fj);
const qj = [["path", { d: "M12 6v6l4 2", key: "mmk7yg" }], ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], ip = Ae("clock", qj);
const $j = [["path", { d: "M12 16h.01", key: "1drbdi" }], ["path", { d: "M16 16h.01", key: "1f9h7w" }], ["path", { d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z", key: "1iv0i2" }], ["path", { d: "M8 16h.01", key: "18s6g9" }]], lS = Ae("factory", $j);
const Yj = [["path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" }]], Xj = Ae("facebook", Yj);
const Zj = [["path", { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4", key: "1nerag" }], ["path", { d: "M14 13.12c0 2.38 0 6.38-1 8.88", key: "o46ks0" }], ["path", { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02", key: "ptglia" }], ["path", { d: "M2 12a10 10 0 0 1 18-6", key: "ydlgp0" }], ["path", { d: "M2 16h.01", key: "1gqxmh" }], ["path", { d: "M21.8 16c.2-2 .131-5.354 0-6", key: "drycrb" }], ["path", { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2", key: "1tidbn" }], ["path", { d: "M8.65 22c.21-.66.45-1.32.57-2", key: "13wd9y" }], ["path", { d: "M9 6.8a6 6 0 0 1 9 5.2v2", key: "1fr1j5" }]], cS = Ae("fingerprint", Zj);
const Kj = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }], ["path", { d: "M2 12h20", key: "9i4pu4" }]], el = Ae("globe", Kj);
const Qj = [["path", { d: "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z", key: "12oyoe" }], ["path", { d: "M21 16v2a4 4 0 0 1-4 4h-5", key: "1x7m43" }]], ap = Ae("headset", Qj);
const Wj = [["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3", key: "1xhozi" }]], Jj = Ae("headphones", Wj);
const eM = [["path", { d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5", key: "mvr1a0" }]], uS = Ae("heart", eM);
const tM = [["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }], ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }], ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]], nM = Ae("instagram", tM);
const sM = [["path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z", key: "c2jq9f" }], ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }], ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }]], iM = Ae("linkedin", sM);
const aM = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], dS = Ae("loader-circle", aM);
const rM = [["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }], ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]], Mu = Ae("mail", rM);
const oM = [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0", key: "1r0f0z" }], ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]], rp = Ae("map-pin", oM);
const lM = [["path", { d: "M4 5h16", key: "1tepv9" }], ["path", { d: "M4 12h16", key: "1lakjw" }], ["path", { d: "M4 19h16", key: "1djgab" }]], cM = Ae("menu", lM);
const uM = [["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z", key: "18887p" }]], op = Ae("message-square", uM);
const dM = [["path", { d: "m14 10 7-7", key: "oa77jy" }], ["path", { d: "M20 10h-6V4", key: "mjg0md" }], ["path", { d: "m3 21 7-7", key: "tjx5ai" }], ["path", { d: "M4 14h6v6", key: "rmj7iw" }]], fM = Ae("minimize-2", dM);
const hM = [["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }], ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }], ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]], mM = Ae("monitor", hM);
const pM = [["path", { d: "M13 2a9 9 0 0 1 9 9", key: "1itnx2" }], ["path", { d: "M13 6a5 5 0 0 1 5 5", key: "11nki7" }], ["path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384", key: "9njp5v" }]], nm = Ae("phone-call", pM);
const gM = [["path", { d: "m16 8 6-6", key: "oawc05" }], ["path", { d: "M22 8V2h-6", key: "oqy2zc" }], ["path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384", key: "9njp5v" }]], lp = Ae("phone-outgoing", gM);
const yM = [["path", { d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384", key: "9njp5v" }]], gr = Ae("phone", yM);
const vM = [["path", { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z", key: "wa1lgi" }], ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]], fS = Ae("pill", vM);
const xM = [["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }], ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }], ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }], ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]], bM = Ae("repeat-2", xM);
const wM = [["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }], ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]], SM = Ae("search", wM);
const TM = [["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z", key: "1ffxy3" }], ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]], cp = Ae("send", TM);
const CM = [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", key: "oel41y" }], ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]], EM = Ae("shield-check", CM);
const AM = [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", key: "oel41y" }]], hS = Ae("shield", AM);
const NM = [["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }], ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }], ["path", { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12", key: "9zh506" }]], mS = Ae("shopping-cart", NM);
const _M = [["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z", key: "1s2grr" }], ["path", { d: "M20 2v4", key: "1rf3ol" }], ["path", { d: "M22 4h-4", key: "gwowj6" }], ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]], jM = Ae("sparkles", _M);
const MM = [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z", key: "r04s7s" }]], tl = Ae("star", MM);
const kM = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }], ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]], OM = Ae("target", kM);
const RM = [["path", { d: "M16 17h6v-6", key: "t6n2it" }], ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]], Co = Ae("trending-down", RM);
const DM = [["path", { d: "M16 7h6v6", key: "box55l" }], ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]], vi = Ae("trending-up", DM);
const PM = [["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }], ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]], VM = Ae("user-check", PM);
const LM = [["path", { d: "M18 21a8 8 0 0 0-16 0", key: "3ypg7q" }], ["circle", { cx: "10", cy: "8", r: "5", key: "o932ke" }], ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3", key: "10s06x" }]], zM = Ae("users-round", LM);
const BM = [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }], ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }], ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }], ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]], yr = Ae("users", BM);
const UM = [["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2", key: "cjf0a3" }], ["path", { d: "M7 2v20", key: "1473qp" }], ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7", key: "j28e5" }]], pS = Ae("utensils", UM);
const IM = [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]], gS = Ae("x", IM);
const HM = [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z", key: "1xq2db" }]], ms = Ae("zap", HM), GM = (e, t) => {
  const s = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++) s[i] = e[i];
  for (let i = 0; i < t.length; i++) s[e.length + i] = t[i];
  return s;
}, FM = (e, t) => ({ classGroupId: e, validator: t }), yS = (e = /* @__PURE__ */ new Map(), t = null, s) => ({ nextPart: e, validators: t, classGroupId: s }), Wc = "-", Ox = [], qM = "arbitrary..", $M = (e) => {
  const t = XM(e), { conflictingClassGroups: s, conflictingClassGroupModifiers: i } = e;
  return { getClassGroupId: (u) => {
    if (u.startsWith("[") && u.endsWith("]")) return YM(u);
    const d = u.split(Wc), f = d[0] === "" && d.length > 1 ? 1 : 0;
    return vS(d, f, t);
  }, getConflictingClassGroupIds: (u, d) => {
    if (d) {
      const f = i[u], m = s[u];
      return f ? m ? GM(m, f) : f : m || Ox;
    }
    return s[u] || Ox;
  } };
}, vS = (e, t, s) => {
  if (e.length - t === 0) return s.classGroupId;
  const r = e[t], l = s.nextPart.get(r);
  if (l) {
    const m = vS(e, t + 1, l);
    if (m) return m;
  }
  const u = s.validators;
  if (u === null) return;
  const d = t === 0 ? e.join(Wc) : e.slice(t).join(Wc), f = u.length;
  for (let m = 0; m < f; m++) {
    const y = u[m];
    if (y.validator(d)) return y.classGroupId;
  }
}, YM = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), s = t.indexOf(":"), i = t.slice(0, s);
  return i ? qM + i : void 0;
})(), XM = (e) => {
  const { theme: t, classGroups: s } = e;
  return ZM(s, t);
}, ZM = (e, t) => {
  const s = yS();
  for (const i in e) {
    const r = e[i];
    up(r, s, i, t);
  }
  return s;
}, up = (e, t, s, i) => {
  const r = e.length;
  for (let l = 0; l < r; l++) {
    const u = e[l];
    KM(u, t, s, i);
  }
}, KM = (e, t, s, i) => {
  if (typeof e == "string") {
    QM(e, t, s);
    return;
  }
  if (typeof e == "function") {
    WM(e, t, s, i);
    return;
  }
  JM(e, t, s, i);
}, QM = (e, t, s) => {
  const i = e === "" ? t : xS(t, e);
  i.classGroupId = s;
}, WM = (e, t, s, i) => {
  if (ek(e)) {
    up(e(i), t, s, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(FM(s, e));
}, JM = (e, t, s, i) => {
  const r = Object.entries(e), l = r.length;
  for (let u = 0; u < l; u++) {
    const [d, f] = r[u];
    up(f, xS(t, d), s, i);
  }
}, xS = (e, t) => {
  let s = e;
  const i = t.split(Wc), r = i.length;
  for (let l = 0; l < r; l++) {
    const u = i[l];
    let d = s.nextPart.get(u);
    d || (d = yS(), s.nextPart.set(u, d)), s = d;
  }
  return s;
}, ek = (e) => "isThemeGetter" in e && e.isThemeGetter === true, tk = (e) => {
  if (e < 1) return { get: () => {
  }, set: () => {
  } };
  let t = 0, s = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  const r = (l, u) => {
    s[l] = u, t++, t > e && (t = 0, i = s, s = /* @__PURE__ */ Object.create(null));
  };
  return { get(l) {
    let u = s[l];
    if (u !== void 0) return u;
    if ((u = i[l]) !== void 0) return r(l, u), u;
  }, set(l, u) {
    l in s ? s[l] = u : r(l, u);
  } };
}, sm = "!", Rx = ":", nk = [], Dx = (e, t, s, i, r) => ({ modifiers: e, hasImportantModifier: t, baseClassName: s, maybePostfixModifierPosition: i, isExternal: r }), sk = (e) => {
  const { prefix: t, experimentalParseClassName: s } = e;
  let i = (r) => {
    const l = [];
    let u = 0, d = 0, f = 0, m;
    const y = r.length;
    for (let S = 0; S < y; S++) {
      const C = r[S];
      if (u === 0 && d === 0) {
        if (C === Rx) {
          l.push(r.slice(f, S)), f = S + 1;
          continue;
        }
        if (C === "/") {
          m = S;
          continue;
        }
      }
      C === "[" ? u++ : C === "]" ? u-- : C === "(" ? d++ : C === ")" && d--;
    }
    const v = l.length === 0 ? r : r.slice(f);
    let b = v, x = false;
    v.endsWith(sm) ? (b = v.slice(0, -1), x = true) : v.startsWith(sm) && (b = v.slice(1), x = true);
    const T = m && m > f ? m - f : void 0;
    return Dx(l, x, b, T);
  };
  if (t) {
    const r = t + Rx, l = i;
    i = (u) => u.startsWith(r) ? l(u.slice(r.length)) : Dx(nk, false, u, void 0, true);
  }
  if (s) {
    const r = i;
    i = (l) => s({ className: l, parseClassName: r });
  }
  return i;
}, ik = (e) => {
  const t = /* @__PURE__ */ new Map();
  return e.orderSensitiveModifiers.forEach((s, i) => {
    t.set(s, 1e6 + i);
  }), (s) => {
    const i = [];
    let r = [];
    for (let l = 0; l < s.length; l++) {
      const u = s[l], d = u[0] === "[", f = t.has(u);
      d || f ? (r.length > 0 && (r.sort(), i.push(...r), r = []), i.push(u)) : r.push(u);
    }
    return r.length > 0 && (r.sort(), i.push(...r)), i;
  };
}, ak = (e) => ({ cache: tk(e.cacheSize), parseClassName: sk(e), sortModifiers: ik(e), ...$M(e) }), rk = /\s+/, ok = (e, t) => {
  const { parseClassName: s, getClassGroupId: i, getConflictingClassGroupIds: r, sortModifiers: l } = t, u = [], d = e.trim().split(rk);
  let f = "";
  for (let m = d.length - 1; m >= 0; m -= 1) {
    const y = d[m], { isExternal: v, modifiers: b, hasImportantModifier: x, baseClassName: T, maybePostfixModifierPosition: S } = s(y);
    if (v) {
      f = y + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!S, _ = i(C ? T.substring(0, S) : T);
    if (!_) {
      if (!C) {
        f = y + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (_ = i(T), !_) {
        f = y + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = false;
    }
    const M = b.length === 0 ? "" : b.length === 1 ? b[0] : l(b).join(":"), j = x ? M + sm : M, P = j + _;
    if (u.indexOf(P) > -1) continue;
    u.push(P);
    const O = r(_, C);
    for (let B = 0; B < O.length; ++B) {
      const H = O[B];
      u.push(j + H);
    }
    f = y + (f.length > 0 ? " " + f : f);
  }
  return f;
}, lk = (...e) => {
  let t = 0, s, i, r = "";
  for (; t < e.length; ) (s = e[t++]) && (i = bS(s)) && (r && (r += " "), r += i);
  return r;
}, bS = (e) => {
  if (typeof e == "string") return e;
  let t, s = "";
  for (let i = 0; i < e.length; i++) e[i] && (t = bS(e[i])) && (s && (s += " "), s += t);
  return s;
}, ck = (e, ...t) => {
  let s, i, r, l;
  const u = (f) => {
    const m = t.reduce((y, v) => v(y), e());
    return s = ak(m), i = s.cache.get, r = s.cache.set, l = d, d(f);
  }, d = (f) => {
    const m = i(f);
    if (m) return m;
    const y = ok(f, s);
    return r(f, y), y;
  };
  return l = u, (...f) => l(lk(...f));
}, uk = [], Et = (e) => {
  const t = (s) => s[e] || uk;
  return t.isThemeGetter = true, t;
}, wS = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, SS = /^\((?:(\w[\w-]*):)?(.+)\)$/i, dk = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, fk = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, hk = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, mk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, pk = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, gk = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ui = (e) => dk.test(e), Le = (e) => !!e && !Number.isNaN(Number(e)), di = (e) => !!e && Number.isInteger(Number(e)), mh = (e) => e.endsWith("%") && Le(e.slice(0, -1)), Rs = (e) => fk.test(e), TS = () => true, yk = (e) => hk.test(e) && !mk.test(e), dp = () => false, vk = (e) => pk.test(e), xk = (e) => gk.test(e), bk = (e) => !xe(e) && !Se(e), wk = (e) => _i(e, AS, dp), xe = (e) => wS.test(e), Yi = (e) => _i(e, NS, yk), Px = (e) => _i(e, jk, Le), Sk = (e) => _i(e, jS, TS), Tk = (e) => _i(e, _S, dp), Vx = (e) => _i(e, CS, dp), Ck = (e) => _i(e, ES, xk), jc = (e) => _i(e, MS, vk), Se = (e) => SS.test(e), Eo = (e) => ia(e, NS), Ek = (e) => ia(e, _S), Lx = (e) => ia(e, CS), Ak = (e) => ia(e, AS), Nk = (e) => ia(e, ES), Mc = (e) => ia(e, MS, true), _k = (e) => ia(e, jS, true), _i = (e, t, s) => {
  const i = wS.exec(e);
  return i ? i[1] ? t(i[1]) : s(i[2]) : false;
}, ia = (e, t, s = false) => {
  const i = SS.exec(e);
  return i ? i[1] ? t(i[1]) : s : false;
}, CS = (e) => e === "position" || e === "percentage", ES = (e) => e === "image" || e === "url", AS = (e) => e === "length" || e === "size" || e === "bg-size", NS = (e) => e === "length", jk = (e) => e === "number", _S = (e) => e === "family-name", jS = (e) => e === "number" || e === "weight", MS = (e) => e === "shadow", Mk = () => {
  const e = Et("color"), t = Et("font"), s = Et("text"), i = Et("font-weight"), r = Et("tracking"), l = Et("leading"), u = Et("breakpoint"), d = Et("container"), f = Et("spacing"), m = Et("radius"), y = Et("shadow"), v = Et("inset-shadow"), b = Et("text-shadow"), x = Et("drop-shadow"), T = Et("blur"), S = Et("perspective"), C = Et("aspect"), _ = Et("ease"), M = Et("animate"), j = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], P = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"], O = () => [...P(), Se, xe], B = () => ["auto", "hidden", "clip", "visible", "scroll"], H = () => ["auto", "contain", "none"], k = () => [Se, xe, f], J = () => [ui, "full", "auto", ...k()], G = () => [di, "none", "subgrid", Se, xe], K = () => ["auto", { span: ["full", di, Se, xe] }, di, Se, xe], Q = () => [di, "auto", Se, xe], ae = () => ["auto", "min", "max", "fr", Se, xe], W = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], re = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], V = () => ["auto", ...k()], I = () => [ui, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...k()], L = () => [ui, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...k()], te = () => [ui, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...k()], N = () => [e, Se, xe], ee = () => [...P(), Lx, Vx, { position: [Se, xe] }], de = () => ["no-repeat", { repeat: ["", "x", "y", "space", "round"] }], ue = () => ["auto", "cover", "contain", Ak, wk, { size: [Se, xe] }], we = () => [mh, Eo, Yi], Ne = () => ["", "none", "full", m, Se, xe], pe = () => ["", Le, Eo, Yi], it = () => ["solid", "dashed", "dotted", "double"], Fe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], Ze = () => [Le, mh, Lx, Vx], Cn = () => ["", "none", T, Se, xe], Jt = () => ["none", Le, Se, xe], en = () => ["none", Le, Se, xe], Bt = () => [Le, Se, xe], Wn = () => [ui, "full", ...k()];
  return { cacheSize: 500, theme: { animate: ["spin", "ping", "pulse", "bounce"], aspect: ["video"], blur: [Rs], breakpoint: [Rs], color: [TS], container: [Rs], "drop-shadow": [Rs], ease: ["in", "out", "in-out"], font: [bk], "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"], "inset-shadow": [Rs], leading: ["none", "tight", "snug", "normal", "relaxed", "loose"], perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"], radius: [Rs], shadow: [Rs], spacing: ["px", Le], text: [Rs], "text-shadow": [Rs], tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"] }, classGroups: { aspect: [{ aspect: ["auto", "square", ui, xe, Se, C] }], container: ["container"], columns: [{ columns: [Le, xe, Se, d] }], "break-after": [{ "break-after": j() }], "break-before": [{ "break-before": j() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], sr: ["sr-only", "not-sr-only"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: O() }], overflow: [{ overflow: B() }], "overflow-x": [{ "overflow-x": B() }], "overflow-y": [{ "overflow-y": B() }], overscroll: [{ overscroll: H() }], "overscroll-x": [{ "overscroll-x": H() }], "overscroll-y": [{ "overscroll-y": H() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: J() }], "inset-x": [{ "inset-x": J() }], "inset-y": [{ "inset-y": J() }], start: [{ "inset-s": J(), start: J() }], end: [{ "inset-e": J(), end: J() }], "inset-bs": [{ "inset-bs": J() }], "inset-be": [{ "inset-be": J() }], top: [{ top: J() }], right: [{ right: J() }], bottom: [{ bottom: J() }], left: [{ left: J() }], visibility: ["visible", "invisible", "collapse"], z: [{ z: [di, "auto", Se, xe] }], basis: [{ basis: [ui, "full", "auto", d, ...k()] }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }], flex: [{ flex: [Le, ui, "auto", "initial", "none", xe] }], grow: [{ grow: ["", Le, Se, xe] }], shrink: [{ shrink: ["", Le, Se, xe] }], order: [{ order: [di, "first", "last", "none", Se, xe] }], "grid-cols": [{ "grid-cols": G() }], "col-start-end": [{ col: K() }], "col-start": [{ "col-start": Q() }], "col-end": [{ "col-end": Q() }], "grid-rows": [{ "grid-rows": G() }], "row-start-end": [{ row: K() }], "row-start": [{ "row-start": Q() }], "row-end": [{ "row-end": Q() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ae() }], "auto-rows": [{ "auto-rows": ae() }], gap: [{ gap: k() }], "gap-x": [{ "gap-x": k() }], "gap-y": [{ "gap-y": k() }], "justify-content": [{ justify: [...W(), "normal"] }], "justify-items": [{ "justify-items": [...re(), "normal"] }], "justify-self": [{ "justify-self": ["auto", ...re()] }], "align-content": [{ content: ["normal", ...W()] }], "align-items": [{ items: [...re(), { baseline: ["", "last"] }] }], "align-self": [{ self: ["auto", ...re(), { baseline: ["", "last"] }] }], "place-content": [{ "place-content": W() }], "place-items": [{ "place-items": [...re(), "baseline"] }], "place-self": [{ "place-self": ["auto", ...re()] }], p: [{ p: k() }], px: [{ px: k() }], py: [{ py: k() }], ps: [{ ps: k() }], pe: [{ pe: k() }], pbs: [{ pbs: k() }], pbe: [{ pbe: k() }], pt: [{ pt: k() }], pr: [{ pr: k() }], pb: [{ pb: k() }], pl: [{ pl: k() }], m: [{ m: V() }], mx: [{ mx: V() }], my: [{ my: V() }], ms: [{ ms: V() }], me: [{ me: V() }], mbs: [{ mbs: V() }], mbe: [{ mbe: V() }], mt: [{ mt: V() }], mr: [{ mr: V() }], mb: [{ mb: V() }], ml: [{ ml: V() }], "space-x": [{ "space-x": k() }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": k() }], "space-y-reverse": ["space-y-reverse"], size: [{ size: I() }], "inline-size": [{ inline: ["auto", ...L()] }], "min-inline-size": [{ "min-inline": ["auto", ...L()] }], "max-inline-size": [{ "max-inline": ["none", ...L()] }], "block-size": [{ block: ["auto", ...te()] }], "min-block-size": [{ "min-block": ["auto", ...te()] }], "max-block-size": [{ "max-block": ["none", ...te()] }], w: [{ w: [d, "screen", ...I()] }], "min-w": [{ "min-w": [d, "screen", "none", ...I()] }], "max-w": [{ "max-w": [d, "screen", "none", "prose", { screen: [u] }, ...I()] }], h: [{ h: ["screen", "lh", ...I()] }], "min-h": [{ "min-h": ["screen", "lh", "none", ...I()] }], "max-h": [{ "max-h": ["screen", "lh", ...I()] }], "font-size": [{ text: ["base", s, Eo, Yi] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: [i, _k, Sk] }], "font-stretch": [{ "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", mh, xe] }], "font-family": [{ font: [Ek, Tk, t] }], "font-features": [{ "font-features": [xe] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: [r, Se, xe] }], "line-clamp": [{ "line-clamp": [Le, "none", Se, Px] }], leading: [{ leading: [l, ...k()] }], "list-image": [{ "list-image": ["none", Se, xe] }], "list-style-position": [{ list: ["inside", "outside"] }], "list-style-type": [{ list: ["disc", "decimal", "none", Se, xe] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "placeholder-color": [{ placeholder: N() }], "text-color": [{ text: N() }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...it(), "wavy"] }], "text-decoration-thickness": [{ decoration: [Le, "from-font", "auto", Se, Yi] }], "text-decoration-color": [{ decoration: N() }], "underline-offset": [{ "underline-offset": [Le, "auto", Se, xe] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: k() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Se, xe] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], wrap: [{ wrap: ["break-word", "anywhere", "normal"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", Se, xe] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: ee() }], "bg-repeat": [{ bg: de() }], "bg-size": [{ bg: ue() }], "bg-image": [{ bg: ["none", { linear: [{ to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, di, Se, xe], radial: ["", Se, xe], conic: [di, Se, xe] }, Nk, Ck] }], "bg-color": [{ bg: N() }], "gradient-from-pos": [{ from: we() }], "gradient-via-pos": [{ via: we() }], "gradient-to-pos": [{ to: we() }], "gradient-from": [{ from: N() }], "gradient-via": [{ via: N() }], "gradient-to": [{ to: N() }], rounded: [{ rounded: Ne() }], "rounded-s": [{ "rounded-s": Ne() }], "rounded-e": [{ "rounded-e": Ne() }], "rounded-t": [{ "rounded-t": Ne() }], "rounded-r": [{ "rounded-r": Ne() }], "rounded-b": [{ "rounded-b": Ne() }], "rounded-l": [{ "rounded-l": Ne() }], "rounded-ss": [{ "rounded-ss": Ne() }], "rounded-se": [{ "rounded-se": Ne() }], "rounded-ee": [{ "rounded-ee": Ne() }], "rounded-es": [{ "rounded-es": Ne() }], "rounded-tl": [{ "rounded-tl": Ne() }], "rounded-tr": [{ "rounded-tr": Ne() }], "rounded-br": [{ "rounded-br": Ne() }], "rounded-bl": [{ "rounded-bl": Ne() }], "border-w": [{ border: pe() }], "border-w-x": [{ "border-x": pe() }], "border-w-y": [{ "border-y": pe() }], "border-w-s": [{ "border-s": pe() }], "border-w-e": [{ "border-e": pe() }], "border-w-bs": [{ "border-bs": pe() }], "border-w-be": [{ "border-be": pe() }], "border-w-t": [{ "border-t": pe() }], "border-w-r": [{ "border-r": pe() }], "border-w-b": [{ "border-b": pe() }], "border-w-l": [{ "border-l": pe() }], "divide-x": [{ "divide-x": pe() }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": pe() }], "divide-y-reverse": ["divide-y-reverse"], "border-style": [{ border: [...it(), "hidden", "none"] }], "divide-style": [{ divide: [...it(), "hidden", "none"] }], "border-color": [{ border: N() }], "border-color-x": [{ "border-x": N() }], "border-color-y": [{ "border-y": N() }], "border-color-s": [{ "border-s": N() }], "border-color-e": [{ "border-e": N() }], "border-color-bs": [{ "border-bs": N() }], "border-color-be": [{ "border-be": N() }], "border-color-t": [{ "border-t": N() }], "border-color-r": [{ "border-r": N() }], "border-color-b": [{ "border-b": N() }], "border-color-l": [{ "border-l": N() }], "divide-color": [{ divide: N() }], "outline-style": [{ outline: [...it(), "none", "hidden"] }], "outline-offset": [{ "outline-offset": [Le, Se, xe] }], "outline-w": [{ outline: ["", Le, Eo, Yi] }], "outline-color": [{ outline: N() }], shadow: [{ shadow: ["", "none", y, Mc, jc] }], "shadow-color": [{ shadow: N() }], "inset-shadow": [{ "inset-shadow": ["none", v, Mc, jc] }], "inset-shadow-color": [{ "inset-shadow": N() }], "ring-w": [{ ring: pe() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: N() }], "ring-offset-w": [{ "ring-offset": [Le, Yi] }], "ring-offset-color": [{ "ring-offset": N() }], "inset-ring-w": [{ "inset-ring": pe() }], "inset-ring-color": [{ "inset-ring": N() }], "text-shadow": [{ "text-shadow": ["none", b, Mc, jc] }], "text-shadow-color": [{ "text-shadow": N() }], opacity: [{ opacity: [Le, Se, xe] }], "mix-blend": [{ "mix-blend": [...Fe(), "plus-darker", "plus-lighter"] }], "bg-blend": [{ "bg-blend": Fe() }], "mask-clip": [{ "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"] }, "mask-no-clip"], "mask-composite": [{ mask: ["add", "subtract", "intersect", "exclude"] }], "mask-image-linear-pos": [{ "mask-linear": [Le] }], "mask-image-linear-from-pos": [{ "mask-linear-from": Ze() }], "mask-image-linear-to-pos": [{ "mask-linear-to": Ze() }], "mask-image-linear-from-color": [{ "mask-linear-from": N() }], "mask-image-linear-to-color": [{ "mask-linear-to": N() }], "mask-image-t-from-pos": [{ "mask-t-from": Ze() }], "mask-image-t-to-pos": [{ "mask-t-to": Ze() }], "mask-image-t-from-color": [{ "mask-t-from": N() }], "mask-image-t-to-color": [{ "mask-t-to": N() }], "mask-image-r-from-pos": [{ "mask-r-from": Ze() }], "mask-image-r-to-pos": [{ "mask-r-to": Ze() }], "mask-image-r-from-color": [{ "mask-r-from": N() }], "mask-image-r-to-color": [{ "mask-r-to": N() }], "mask-image-b-from-pos": [{ "mask-b-from": Ze() }], "mask-image-b-to-pos": [{ "mask-b-to": Ze() }], "mask-image-b-from-color": [{ "mask-b-from": N() }], "mask-image-b-to-color": [{ "mask-b-to": N() }], "mask-image-l-from-pos": [{ "mask-l-from": Ze() }], "mask-image-l-to-pos": [{ "mask-l-to": Ze() }], "mask-image-l-from-color": [{ "mask-l-from": N() }], "mask-image-l-to-color": [{ "mask-l-to": N() }], "mask-image-x-from-pos": [{ "mask-x-from": Ze() }], "mask-image-x-to-pos": [{ "mask-x-to": Ze() }], "mask-image-x-from-color": [{ "mask-x-from": N() }], "mask-image-x-to-color": [{ "mask-x-to": N() }], "mask-image-y-from-pos": [{ "mask-y-from": Ze() }], "mask-image-y-to-pos": [{ "mask-y-to": Ze() }], "mask-image-y-from-color": [{ "mask-y-from": N() }], "mask-image-y-to-color": [{ "mask-y-to": N() }], "mask-image-radial": [{ "mask-radial": [Se, xe] }], "mask-image-radial-from-pos": [{ "mask-radial-from": Ze() }], "mask-image-radial-to-pos": [{ "mask-radial-to": Ze() }], "mask-image-radial-from-color": [{ "mask-radial-from": N() }], "mask-image-radial-to-color": [{ "mask-radial-to": N() }], "mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }], "mask-image-radial-size": [{ "mask-radial": [{ closest: ["side", "corner"], farthest: ["side", "corner"] }] }], "mask-image-radial-pos": [{ "mask-radial-at": P() }], "mask-image-conic-pos": [{ "mask-conic": [Le] }], "mask-image-conic-from-pos": [{ "mask-conic-from": Ze() }], "mask-image-conic-to-pos": [{ "mask-conic-to": Ze() }], "mask-image-conic-from-color": [{ "mask-conic-from": N() }], "mask-image-conic-to-color": [{ "mask-conic-to": N() }], "mask-mode": [{ mask: ["alpha", "luminance", "match"] }], "mask-origin": [{ "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"] }], "mask-position": [{ mask: ee() }], "mask-repeat": [{ mask: de() }], "mask-size": [{ mask: ue() }], "mask-type": [{ "mask-type": ["alpha", "luminance"] }], "mask-image": [{ mask: ["none", Se, xe] }], filter: [{ filter: ["", "none", Se, xe] }], blur: [{ blur: Cn() }], brightness: [{ brightness: [Le, Se, xe] }], contrast: [{ contrast: [Le, Se, xe] }], "drop-shadow": [{ "drop-shadow": ["", "none", x, Mc, jc] }], "drop-shadow-color": [{ "drop-shadow": N() }], grayscale: [{ grayscale: ["", Le, Se, xe] }], "hue-rotate": [{ "hue-rotate": [Le, Se, xe] }], invert: [{ invert: ["", Le, Se, xe] }], saturate: [{ saturate: [Le, Se, xe] }], sepia: [{ sepia: ["", Le, Se, xe] }], "backdrop-filter": [{ "backdrop-filter": ["", "none", Se, xe] }], "backdrop-blur": [{ "backdrop-blur": Cn() }], "backdrop-brightness": [{ "backdrop-brightness": [Le, Se, xe] }], "backdrop-contrast": [{ "backdrop-contrast": [Le, Se, xe] }], "backdrop-grayscale": [{ "backdrop-grayscale": ["", Le, Se, xe] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [Le, Se, xe] }], "backdrop-invert": [{ "backdrop-invert": ["", Le, Se, xe] }], "backdrop-opacity": [{ "backdrop-opacity": [Le, Se, xe] }], "backdrop-saturate": [{ "backdrop-saturate": [Le, Se, xe] }], "backdrop-sepia": [{ "backdrop-sepia": ["", Le, Se, xe] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": k() }], "border-spacing-x": [{ "border-spacing-x": k() }], "border-spacing-y": [{ "border-spacing-y": k() }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Se, xe] }], "transition-behavior": [{ transition: ["normal", "discrete"] }], duration: [{ duration: [Le, "initial", Se, xe] }], ease: [{ ease: ["linear", "initial", _, Se, xe] }], delay: [{ delay: [Le, Se, xe] }], animate: [{ animate: ["none", M, Se, xe] }], backface: [{ backface: ["hidden", "visible"] }], perspective: [{ perspective: [S, Se, xe] }], "perspective-origin": [{ "perspective-origin": O() }], rotate: [{ rotate: Jt() }], "rotate-x": [{ "rotate-x": Jt() }], "rotate-y": [{ "rotate-y": Jt() }], "rotate-z": [{ "rotate-z": Jt() }], scale: [{ scale: en() }], "scale-x": [{ "scale-x": en() }], "scale-y": [{ "scale-y": en() }], "scale-z": [{ "scale-z": en() }], "scale-3d": ["scale-3d"], skew: [{ skew: Bt() }], "skew-x": [{ "skew-x": Bt() }], "skew-y": [{ "skew-y": Bt() }], transform: [{ transform: [Se, xe, "", "none", "gpu", "cpu"] }], "transform-origin": [{ origin: O() }], "transform-style": [{ transform: ["3d", "flat"] }], translate: [{ translate: Wn() }], "translate-x": [{ "translate-x": Wn() }], "translate-y": [{ "translate-y": Wn() }], "translate-z": [{ "translate-z": Wn() }], "translate-none": ["translate-none"], accent: [{ accent: N() }], appearance: [{ appearance: ["none", "auto"] }], "caret-color": [{ caret: N() }], "color-scheme": [{ scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Se, xe] }], "field-sizing": [{ "field-sizing": ["fixed", "content"] }], "pointer-events": [{ "pointer-events": ["auto", "none"] }], resize: [{ resize: ["none", "", "y", "x"] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": k() }], "scroll-mx": [{ "scroll-mx": k() }], "scroll-my": [{ "scroll-my": k() }], "scroll-ms": [{ "scroll-ms": k() }], "scroll-me": [{ "scroll-me": k() }], "scroll-mbs": [{ "scroll-mbs": k() }], "scroll-mbe": [{ "scroll-mbe": k() }], "scroll-mt": [{ "scroll-mt": k() }], "scroll-mr": [{ "scroll-mr": k() }], "scroll-mb": [{ "scroll-mb": k() }], "scroll-ml": [{ "scroll-ml": k() }], "scroll-p": [{ "scroll-p": k() }], "scroll-px": [{ "scroll-px": k() }], "scroll-py": [{ "scroll-py": k() }], "scroll-ps": [{ "scroll-ps": k() }], "scroll-pe": [{ "scroll-pe": k() }], "scroll-pbs": [{ "scroll-pbs": k() }], "scroll-pbe": [{ "scroll-pbe": k() }], "scroll-pt": [{ "scroll-pt": k() }], "scroll-pr": [{ "scroll-pr": k() }], "scroll-pb": [{ "scroll-pb": k() }], "scroll-pl": [{ "scroll-pl": k() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", Se, xe] }], fill: [{ fill: ["none", ...N()] }], "stroke-w": [{ stroke: [Le, Eo, Yi, Px] }], stroke: [{ stroke: ["none", ...N()] }], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], translate: ["translate-x", "translate-y", "translate-none"], "translate-none": ["translate", "translate-x", "translate-y", "translate-z"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] }, orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"] };
}, kk = ck(Mk);
function lt(...e) {
  return kk(eS(e));
}
const Vk = ["top", "right", "bottom", "left"], Si = Math.min, bn = Math.max, Jc = Math.round, kc = Math.floor, us = (e) => ({ x: e, y: e }), Lk = { left: "right", right: "left", bottom: "top", top: "bottom" };
function im(e, t, s) {
  return bn(e, Si(t, s));
}
function Vs(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Ls(e) {
  return e.split("-")[0];
}
function vr(e) {
  return e.split("-")[1];
}
function fp(e) {
  return e === "x" ? "y" : "x";
}
function hp(e) {
  return e === "y" ? "height" : "width";
}
function cs(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function mp(e) {
  return fp(cs(e));
}
function zk(e, t, s) {
  s === void 0 && (s = false);
  const i = vr(e), r = mp(e), l = hp(r);
  let u = r === "x" ? i === (s ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[l] > t.floating[l] && (u = eu(u)), [u, eu(u)];
}
function Bk(e) {
  const t = eu(e);
  return [am(e), t, am(t)];
}
function am(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const zx = ["left", "right"], Bx = ["right", "left"], Uk = ["top", "bottom"], Ik = ["bottom", "top"];
function Hk(e, t, s) {
  switch (e) {
    case "top":
    case "bottom":
      return s ? t ? Bx : zx : t ? zx : Bx;
    case "left":
    case "right":
      return t ? Uk : Ik;
    default:
      return [];
  }
}
function Gk(e, t, s, i) {
  const r = vr(e);
  let l = Hk(Ls(e), s === "start", i);
  return r && (l = l.map((u) => u + "-" + r), t && (l = l.concat(l.map(am)))), l;
}
function eu(e) {
  const t = Ls(e);
  return Lk[t] + e.slice(t.length);
}
function Fk(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function VS(e) {
  return typeof e != "number" ? Fk(e) : { top: e, right: e, bottom: e, left: e };
}
function tu(e) {
  const { x: t, y: s, width: i, height: r } = e;
  return { width: i, height: r, top: s, left: t, right: t + i, bottom: s + r, x: t, y: s };
}
function Ux(e, t, s) {
  let { reference: i, floating: r } = e;
  const l = cs(t), u = mp(t), d = hp(u), f = Ls(t), m = l === "y", y = i.x + i.width / 2 - r.width / 2, v = i.y + i.height / 2 - r.height / 2, b = i[d] / 2 - r[d] / 2;
  let x;
  switch (f) {
    case "top":
      x = { x: y, y: i.y - r.height };
      break;
    case "bottom":
      x = { x: y, y: i.y + i.height };
      break;
    case "right":
      x = { x: i.x + i.width, y: v };
      break;
    case "left":
      x = { x: i.x - r.width, y: v };
      break;
    default:
      x = { x: i.x, y: i.y };
  }
  switch (vr(t)) {
    case "start":
      x[u] -= b * (s && m ? -1 : 1);
      break;
    case "end":
      x[u] += b * (s && m ? -1 : 1);
      break;
  }
  return x;
}
async function qk(e, t) {
  var s;
  t === void 0 && (t = {});
  const { x: i, y: r, platform: l, rects: u, elements: d, strategy: f } = e, { boundary: m = "clippingAncestors", rootBoundary: y = "viewport", elementContext: v = "floating", altBoundary: b = false, padding: x = 0 } = Vs(t, e), T = VS(x), C = d[b ? v === "floating" ? "reference" : "floating" : v], _ = tu(await l.getClippingRect({ element: (s = await (l.isElement == null ? void 0 : l.isElement(C))) == null || s ? C : C.contextElement || await (l.getDocumentElement == null ? void 0 : l.getDocumentElement(d.floating)), boundary: m, rootBoundary: y, strategy: f })), M = v === "floating" ? { x: i, y: r, width: u.floating.width, height: u.floating.height } : u.reference, j = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(d.floating)), P = await (l.isElement == null ? void 0 : l.isElement(j)) ? await (l.getScale == null ? void 0 : l.getScale(j)) || { x: 1, y: 1 } : { x: 1, y: 1 }, O = tu(l.convertOffsetParentRelativeRectToViewportRelativeRect ? await l.convertOffsetParentRelativeRectToViewportRelativeRect({ elements: d, rect: M, offsetParent: j, strategy: f }) : M);
  return { top: (_.top - O.top + T.top) / P.y, bottom: (O.bottom - _.bottom + T.bottom) / P.y, left: (_.left - O.left + T.left) / P.x, right: (O.right - _.right + T.right) / P.x };
}
const $k = 50, Yk = async (e, t, s) => {
  const { placement: i = "bottom", strategy: r = "absolute", middleware: l = [], platform: u } = s, d = u.detectOverflow ? u : { ...u, detectOverflow: qk }, f = await (u.isRTL == null ? void 0 : u.isRTL(t));
  let m = await u.getElementRects({ reference: e, floating: t, strategy: r }), { x: y, y: v } = Ux(m, i, f), b = i, x = 0;
  const T = {};
  for (let S = 0; S < l.length; S++) {
    const C = l[S];
    if (!C) continue;
    const { name: _, fn: M } = C, { x: j, y: P, data: O, reset: B } = await M({ x: y, y: v, initialPlacement: i, placement: b, strategy: r, middlewareData: T, rects: m, platform: d, elements: { reference: e, floating: t } });
    y = j ?? y, v = P ?? v, T[_] = { ...T[_], ...O }, B && x < $k && (x++, typeof B == "object" && (B.placement && (b = B.placement), B.rects && (m = B.rects === true ? await u.getElementRects({ reference: e, floating: t, strategy: r }) : B.rects), { x: y, y: v } = Ux(m, b, f)), S = -1);
  }
  return { x: y, y: v, placement: b, strategy: r, middlewareData: T };
}, Xk = (e) => ({ name: "arrow", options: e, async fn(t) {
  const { x: s, y: i, placement: r, rects: l, platform: u, elements: d, middlewareData: f } = t, { element: m, padding: y = 0 } = Vs(e, t) || {};
  if (m == null) return {};
  const v = VS(y), b = { x: s, y: i }, x = mp(r), T = hp(x), S = await u.getDimensions(m), C = x === "y", _ = C ? "top" : "left", M = C ? "bottom" : "right", j = C ? "clientHeight" : "clientWidth", P = l.reference[T] + l.reference[x] - b[x] - l.floating[T], O = b[x] - l.reference[x], B = await (u.getOffsetParent == null ? void 0 : u.getOffsetParent(m));
  let H = B ? B[j] : 0;
  (!H || !await (u.isElement == null ? void 0 : u.isElement(B))) && (H = d.floating[j] || l.floating[T]);
  const k = P / 2 - O / 2, J = H / 2 - S[T] / 2 - 1, G = Si(v[_], J), K = Si(v[M], J), Q = G, ae = H - S[T] - K, W = H / 2 - S[T] / 2 + k, re = im(Q, W, ae), V = !f.arrow && vr(r) != null && W !== re && l.reference[T] / 2 - (W < Q ? G : K) - S[T] / 2 < 0, I = V ? W < Q ? W - Q : W - ae : 0;
  return { [x]: b[x] + I, data: { [x]: re, centerOffset: W - re - I, ...V && { alignmentOffset: I } }, reset: V };
} }), Zk = function(e) {
  return e === void 0 && (e = {}), { name: "flip", options: e, async fn(t) {
    var s, i;
    const { placement: r, middlewareData: l, rects: u, initialPlacement: d, platform: f, elements: m } = t, { mainAxis: y = true, crossAxis: v = true, fallbackPlacements: b, fallbackStrategy: x = "bestFit", fallbackAxisSideDirection: T = "none", flipAlignment: S = true, ...C } = Vs(e, t);
    if ((s = l.arrow) != null && s.alignmentOffset) return {};
    const _ = Ls(r), M = cs(d), j = Ls(d) === d, P = await (f.isRTL == null ? void 0 : f.isRTL(m.floating)), O = b || (j || !S ? [eu(d)] : Bk(d)), B = T !== "none";
    !b && B && O.push(...Gk(d, S, T, P));
    const H = [d, ...O], k = await f.detectOverflow(t, C), J = [];
    let G = ((i = l.flip) == null ? void 0 : i.overflows) || [];
    if (y && J.push(k[_]), v) {
      const W = zk(r, u, P);
      J.push(k[W[0]], k[W[1]]);
    }
    if (G = [...G, { placement: r, overflows: J }], !J.every((W) => W <= 0)) {
      var K, Q;
      const W = (((K = l.flip) == null ? void 0 : K.index) || 0) + 1, re = H[W];
      if (re && (!(v === "alignment" ? M !== cs(re) : false) || G.every((L) => cs(L.placement) === M ? L.overflows[0] > 0 : true))) return { data: { index: W, overflows: G }, reset: { placement: re } };
      let V = (Q = G.filter((I) => I.overflows[0] <= 0).sort((I, L) => I.overflows[1] - L.overflows[1])[0]) == null ? void 0 : Q.placement;
      if (!V) switch (x) {
        case "bestFit": {
          var ae;
          const I = (ae = G.filter((L) => {
            if (B) {
              const te = cs(L.placement);
              return te === M || te === "y";
            }
            return true;
          }).map((L) => [L.placement, L.overflows.filter((te) => te > 0).reduce((te, N) => te + N, 0)]).sort((L, te) => L[1] - te[1])[0]) == null ? void 0 : ae[0];
          I && (V = I);
          break;
        }
        case "initialPlacement":
          V = d;
          break;
      }
      if (r !== V) return { reset: { placement: V } };
    }
    return {};
  } };
};
function Ix(e, t) {
  return { top: e.top - t.height, right: e.right - t.width, bottom: e.bottom - t.height, left: e.left - t.width };
}
function Hx(e) {
  return Vk.some((t) => e[t] >= 0);
}
const Kk = function(e) {
  return e === void 0 && (e = {}), { name: "hide", options: e, async fn(t) {
    const { rects: s, platform: i } = t, { strategy: r = "referenceHidden", ...l } = Vs(e, t);
    switch (r) {
      case "referenceHidden": {
        const u = await i.detectOverflow(t, { ...l, elementContext: "reference" }), d = Ix(u, s.reference);
        return { data: { referenceHiddenOffsets: d, referenceHidden: Hx(d) } };
      }
      case "escaped": {
        const u = await i.detectOverflow(t, { ...l, altBoundary: true }), d = Ix(u, s.floating);
        return { data: { escapedOffsets: d, escaped: Hx(d) } };
      }
      default:
        return {};
    }
  } };
}, LS = /* @__PURE__ */ new Set(["left", "top"]);
async function Qk(e, t) {
  const { placement: s, platform: i, elements: r } = e, l = await (i.isRTL == null ? void 0 : i.isRTL(r.floating)), u = Ls(s), d = vr(s), f = cs(s) === "y", m = LS.has(u) ? -1 : 1, y = l && f ? -1 : 1, v = Vs(t, e);
  let { mainAxis: b, crossAxis: x, alignmentAxis: T } = typeof v == "number" ? { mainAxis: v, crossAxis: 0, alignmentAxis: null } : { mainAxis: v.mainAxis || 0, crossAxis: v.crossAxis || 0, alignmentAxis: v.alignmentAxis };
  return d && typeof T == "number" && (x = d === "end" ? T * -1 : T), f ? { x: x * y, y: b * m } : { x: b * m, y: x * y };
}
const Wk = function(e) {
  return e === void 0 && (e = 0), { name: "offset", options: e, async fn(t) {
    var s, i;
    const { x: r, y: l, placement: u, middlewareData: d } = t, f = await Qk(t, e);
    return u === ((s = d.offset) == null ? void 0 : s.placement) && (i = d.arrow) != null && i.alignmentOffset ? {} : { x: r + f.x, y: l + f.y, data: { ...f, placement: u } };
  } };
}, Jk = function(e) {
  return e === void 0 && (e = {}), { name: "shift", options: e, async fn(t) {
    const { x: s, y: i, placement: r, platform: l } = t, { mainAxis: u = true, crossAxis: d = false, limiter: f = { fn: (_) => {
      let { x: M, y: j } = _;
      return { x: M, y: j };
    } }, ...m } = Vs(e, t), y = { x: s, y: i }, v = await l.detectOverflow(t, m), b = cs(Ls(r)), x = fp(b);
    let T = y[x], S = y[b];
    if (u) {
      const _ = x === "y" ? "top" : "left", M = x === "y" ? "bottom" : "right", j = T + v[_], P = T - v[M];
      T = im(j, T, P);
    }
    if (d) {
      const _ = b === "y" ? "top" : "left", M = b === "y" ? "bottom" : "right", j = S + v[_], P = S - v[M];
      S = im(j, S, P);
    }
    const C = f.fn({ ...t, [x]: T, [b]: S });
    return { ...C, data: { x: C.x - s, y: C.y - i, enabled: { [x]: u, [b]: d } } };
  } };
}, e5 = function(e) {
  return e === void 0 && (e = {}), { options: e, fn(t) {
    const { x: s, y: i, placement: r, rects: l, middlewareData: u } = t, { offset: d = 0, mainAxis: f = true, crossAxis: m = true } = Vs(e, t), y = { x: s, y: i }, v = cs(r), b = fp(v);
    let x = y[b], T = y[v];
    const S = Vs(d, t), C = typeof S == "number" ? { mainAxis: S, crossAxis: 0 } : { mainAxis: 0, crossAxis: 0, ...S };
    if (f) {
      const j = b === "y" ? "height" : "width", P = l.reference[b] - l.floating[j] + C.mainAxis, O = l.reference[b] + l.reference[j] - C.mainAxis;
      x < P ? x = P : x > O && (x = O);
    }
    if (m) {
      var _, M;
      const j = b === "y" ? "width" : "height", P = LS.has(Ls(r)), O = l.reference[v] - l.floating[j] + (P && ((_ = u.offset) == null ? void 0 : _[v]) || 0) + (P ? 0 : C.crossAxis), B = l.reference[v] + l.reference[j] + (P ? 0 : ((M = u.offset) == null ? void 0 : M[v]) || 0) - (P ? C.crossAxis : 0);
      T < O ? T = O : T > B && (T = B);
    }
    return { [b]: x, [v]: T };
  } };
}, t5 = function(e) {
  return e === void 0 && (e = {}), { name: "size", options: e, async fn(t) {
    var s, i;
    const { placement: r, rects: l, platform: u, elements: d } = t, { apply: f = () => {
    }, ...m } = Vs(e, t), y = await u.detectOverflow(t, m), v = Ls(r), b = vr(r), x = cs(r) === "y", { width: T, height: S } = l.floating;
    let C, _;
    v === "top" || v === "bottom" ? (C = v, _ = b === (await (u.isRTL == null ? void 0 : u.isRTL(d.floating)) ? "start" : "end") ? "left" : "right") : (_ = v, C = b === "end" ? "top" : "bottom");
    const M = S - y.top - y.bottom, j = T - y.left - y.right, P = Si(S - y[C], M), O = Si(T - y[_], j), B = !t.middlewareData.shift;
    let H = P, k = O;
    if ((s = t.middlewareData.shift) != null && s.enabled.x && (k = j), (i = t.middlewareData.shift) != null && i.enabled.y && (H = M), B && !b) {
      const G = bn(y.left, 0), K = bn(y.right, 0), Q = bn(y.top, 0), ae = bn(y.bottom, 0);
      x ? k = T - 2 * (G !== 0 || K !== 0 ? G + K : bn(y.left, y.right)) : H = S - 2 * (Q !== 0 || ae !== 0 ? Q + ae : bn(y.top, y.bottom));
    }
    await f({ ...t, availableWidth: k, availableHeight: H });
    const J = await u.getDimensions(d.floating);
    return T !== J.width || S !== J.height ? { reset: { rects: true } } : {};
  } };
};
function ku() {
  return typeof window < "u";
}
function xr(e) {
  return zS(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function wn(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ps(e) {
  var t;
  return (t = (zS(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function zS(e) {
  return ku() ? e instanceof Node || e instanceof wn(e).Node : false;
}
function Zn(e) {
  return ku() ? e instanceof Element || e instanceof wn(e).Element : false;
}
function Bs(e) {
  return ku() ? e instanceof HTMLElement || e instanceof wn(e).HTMLElement : false;
}
function Gx(e) {
  return !ku() || typeof ShadowRoot > "u" ? false : e instanceof ShadowRoot || e instanceof wn(e).ShadowRoot;
}
function nl(e) {
  const { overflow: t, overflowX: s, overflowY: i, display: r } = Kn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + s) && r !== "inline" && r !== "contents";
}
function n5(e) {
  return /^(table|td|th)$/.test(xr(e));
}
function Ou(e) {
  try {
    if (e.matches(":popover-open")) return true;
  } catch {
  }
  try {
    return e.matches(":modal");
  } catch {
    return false;
  }
}
const s5 = /transform|translate|scale|rotate|perspective|filter/, i5 = /paint|layout|strict|content/, Xi = (e) => !!e && e !== "none";
let ph;
function pp(e) {
  const t = Zn(e) ? Kn(e) : e;
  return Xi(t.transform) || Xi(t.translate) || Xi(t.scale) || Xi(t.rotate) || Xi(t.perspective) || !gp() && (Xi(t.backdropFilter) || Xi(t.filter)) || s5.test(t.willChange || "") || i5.test(t.contain || "");
}
function a5(e) {
  let t = Ti(e);
  for (; Bs(t) && !or(t); ) {
    if (pp(t)) return t;
    if (Ou(t)) return null;
    t = Ti(t);
  }
  return null;
}
function gp() {
  return ph == null && (ph = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), ph;
}
function or(e) {
  return /^(html|body|#document)$/.test(xr(e));
}
function Kn(e) {
  return wn(e).getComputedStyle(e);
}
function Ru(e) {
  return Zn(e) ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop } : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function Ti(e) {
  if (xr(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || Gx(e) && e.host || ps(e);
  return Gx(t) ? t.host : t;
}
function BS(e) {
  const t = Ti(e);
  return or(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Bs(t) && nl(t) ? t : BS(t);
}
function Go(e, t, s) {
  var i;
  t === void 0 && (t = []), s === void 0 && (s = true);
  const r = BS(e), l = r === ((i = e.ownerDocument) == null ? void 0 : i.body), u = wn(r);
  if (l) {
    const d = rm(u);
    return t.concat(u, u.visualViewport || [], nl(r) ? r : [], d && s ? Go(d) : []);
  } else return t.concat(r, Go(r, [], s));
}
function rm(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function US(e) {
  const t = Kn(e);
  let s = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const r = Bs(e), l = r ? e.offsetWidth : s, u = r ? e.offsetHeight : i, d = Jc(s) !== l || Jc(i) !== u;
  return d && (s = l, i = u), { width: s, height: i, $: d };
}
function yp(e) {
  return Zn(e) ? e : e.contextElement;
}
function sr(e) {
  const t = yp(e);
  if (!Bs(t)) return us(1);
  const s = t.getBoundingClientRect(), { width: i, height: r, $: l } = US(t);
  let u = (l ? Jc(s.width) : s.width) / i, d = (l ? Jc(s.height) : s.height) / r;
  return (!u || !Number.isFinite(u)) && (u = 1), (!d || !Number.isFinite(d)) && (d = 1), { x: u, y: d };
}
const r5 = us(0);
function IS(e) {
  const t = wn(e);
  return !gp() || !t.visualViewport ? r5 : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function o5(e, t, s) {
  return t === void 0 && (t = false), !s || t && s !== wn(e) ? false : t;
}
function ta(e, t, s, i) {
  t === void 0 && (t = false), s === void 0 && (s = false);
  const r = e.getBoundingClientRect(), l = yp(e);
  let u = us(1);
  t && (i ? Zn(i) && (u = sr(i)) : u = sr(e));
  const d = o5(l, s, i) ? IS(l) : us(0);
  let f = (r.left + d.x) / u.x, m = (r.top + d.y) / u.y, y = r.width / u.x, v = r.height / u.y;
  if (l) {
    const b = wn(l), x = i && Zn(i) ? wn(i) : i;
    let T = b, S = rm(T);
    for (; S && i && x !== T; ) {
      const C = sr(S), _ = S.getBoundingClientRect(), M = Kn(S), j = _.left + (S.clientLeft + parseFloat(M.paddingLeft)) * C.x, P = _.top + (S.clientTop + parseFloat(M.paddingTop)) * C.y;
      f *= C.x, m *= C.y, y *= C.x, v *= C.y, f += j, m += P, T = wn(S), S = rm(T);
    }
  }
  return tu({ width: y, height: v, x: f, y: m });
}
function Du(e, t) {
  const s = Ru(e).scrollLeft;
  return t ? t.left + s : ta(ps(e)).left + s;
}
function HS(e, t) {
  const s = e.getBoundingClientRect(), i = s.left + t.scrollLeft - Du(e, s), r = s.top + t.scrollTop;
  return { x: i, y: r };
}
function l5(e) {
  let { elements: t, rect: s, offsetParent: i, strategy: r } = e;
  const l = r === "fixed", u = ps(i), d = t ? Ou(t.floating) : false;
  if (i === u || d && l) return s;
  let f = { scrollLeft: 0, scrollTop: 0 }, m = us(1);
  const y = us(0), v = Bs(i);
  if ((v || !v && !l) && ((xr(i) !== "body" || nl(u)) && (f = Ru(i)), v)) {
    const x = ta(i);
    m = sr(i), y.x = x.x + i.clientLeft, y.y = x.y + i.clientTop;
  }
  const b = u && !v && !l ? HS(u, f) : us(0);
  return { width: s.width * m.x, height: s.height * m.y, x: s.x * m.x - f.scrollLeft * m.x + y.x + b.x, y: s.y * m.y - f.scrollTop * m.y + y.y + b.y };
}
function c5(e) {
  return Array.from(e.getClientRects());
}
function u5(e) {
  const t = ps(e), s = Ru(e), i = e.ownerDocument.body, r = bn(t.scrollWidth, t.clientWidth, i.scrollWidth, i.clientWidth), l = bn(t.scrollHeight, t.clientHeight, i.scrollHeight, i.clientHeight);
  let u = -s.scrollLeft + Du(e);
  const d = -s.scrollTop;
  return Kn(i).direction === "rtl" && (u += bn(t.clientWidth, i.clientWidth) - r), { width: r, height: l, x: u, y: d };
}
const Fx = 25;
function d5(e, t) {
  const s = wn(e), i = ps(e), r = s.visualViewport;
  let l = i.clientWidth, u = i.clientHeight, d = 0, f = 0;
  if (r) {
    l = r.width, u = r.height;
    const y = gp();
    (!y || y && t === "fixed") && (d = r.offsetLeft, f = r.offsetTop);
  }
  const m = Du(i);
  if (m <= 0) {
    const y = i.ownerDocument, v = y.body, b = getComputedStyle(v), x = y.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, T = Math.abs(i.clientWidth - v.clientWidth - x);
    T <= Fx && (l -= T);
  } else m <= Fx && (l += m);
  return { width: l, height: u, x: d, y: f };
}
function f5(e, t) {
  const s = ta(e, true, t === "fixed"), i = s.top + e.clientTop, r = s.left + e.clientLeft, l = Bs(e) ? sr(e) : us(1), u = e.clientWidth * l.x, d = e.clientHeight * l.y, f = r * l.x, m = i * l.y;
  return { width: u, height: d, x: f, y: m };
}
function qx(e, t, s) {
  let i;
  if (t === "viewport") i = d5(e, s);
  else if (t === "document") i = u5(ps(e));
  else if (Zn(t)) i = f5(t, s);
  else {
    const r = IS(e);
    i = { x: t.x - r.x, y: t.y - r.y, width: t.width, height: t.height };
  }
  return tu(i);
}
function GS(e, t) {
  const s = Ti(e);
  return s === t || !Zn(s) || or(s) ? false : Kn(s).position === "fixed" || GS(s, t);
}
function h5(e, t) {
  const s = t.get(e);
  if (s) return s;
  let i = Go(e, [], false).filter((d) => Zn(d) && xr(d) !== "body"), r = null;
  const l = Kn(e).position === "fixed";
  let u = l ? Ti(e) : e;
  for (; Zn(u) && !or(u); ) {
    const d = Kn(u), f = pp(u);
    !f && d.position === "fixed" && (r = null), (l ? !f && !r : !f && d.position === "static" && !!r && (r.position === "absolute" || r.position === "fixed") || nl(u) && !f && GS(e, u)) ? i = i.filter((y) => y !== u) : r = d, u = Ti(u);
  }
  return t.set(e, i), i;
}
function m5(e) {
  let { element: t, boundary: s, rootBoundary: i, strategy: r } = e;
  const u = [...s === "clippingAncestors" ? Ou(t) ? [] : h5(t, this._c) : [].concat(s), i], d = qx(t, u[0], r);
  let f = d.top, m = d.right, y = d.bottom, v = d.left;
  for (let b = 1; b < u.length; b++) {
    const x = qx(t, u[b], r);
    f = bn(x.top, f), m = Si(x.right, m), y = Si(x.bottom, y), v = bn(x.left, v);
  }
  return { width: m - v, height: y - f, x: v, y: f };
}
function p5(e) {
  const { width: t, height: s } = US(e);
  return { width: t, height: s };
}
function g5(e, t, s) {
  const i = Bs(t), r = ps(t), l = s === "fixed", u = ta(e, true, l, t);
  let d = { scrollLeft: 0, scrollTop: 0 };
  const f = us(0);
  function m() {
    f.x = Du(r);
  }
  if (i || !i && !l) if ((xr(t) !== "body" || nl(r)) && (d = Ru(t)), i) {
    const x = ta(t, true, l, t);
    f.x = x.x + t.clientLeft, f.y = x.y + t.clientTop;
  } else r && m();
  l && !i && r && m();
  const y = r && !i && !l ? HS(r, d) : us(0), v = u.left + d.scrollLeft - f.x - y.x, b = u.top + d.scrollTop - f.y - y.y;
  return { x: v, y: b, width: u.width, height: u.height };
}
function gh(e) {
  return Kn(e).position === "static";
}
function $x(e, t) {
  if (!Bs(e) || Kn(e).position === "fixed") return null;
  if (t) return t(e);
  let s = e.offsetParent;
  return ps(e) === s && (s = s.ownerDocument.body), s;
}
function FS(e, t) {
  const s = wn(e);
  if (Ou(e)) return s;
  if (!Bs(e)) {
    let r = Ti(e);
    for (; r && !or(r); ) {
      if (Zn(r) && !gh(r)) return r;
      r = Ti(r);
    }
    return s;
  }
  let i = $x(e, t);
  for (; i && n5(i) && gh(i); ) i = $x(i, t);
  return i && or(i) && gh(i) && !pp(i) ? s : i || a5(e) || s;
}
const y5 = async function(e) {
  const t = this.getOffsetParent || FS, s = this.getDimensions, i = await s(e.floating);
  return { reference: g5(e.reference, await t(e.floating), e.strategy), floating: { x: 0, y: 0, width: i.width, height: i.height } };
};
function v5(e) {
  return Kn(e).direction === "rtl";
}
const x5 = { convertOffsetParentRelativeRectToViewportRelativeRect: l5, getDocumentElement: ps, getClippingRect: m5, getOffsetParent: FS, getElementRects: y5, getClientRects: c5, getDimensions: p5, getScale: sr, isElement: Zn, isRTL: v5 };
function qS(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function b5(e, t) {
  let s = null, i;
  const r = ps(e);
  function l() {
    var d;
    clearTimeout(i), (d = s) == null || d.disconnect(), s = null;
  }
  function u(d, f) {
    d === void 0 && (d = false), f === void 0 && (f = 1), l();
    const m = e.getBoundingClientRect(), { left: y, top: v, width: b, height: x } = m;
    if (d || t(), !b || !x) return;
    const T = kc(v), S = kc(r.clientWidth - (y + b)), C = kc(r.clientHeight - (v + x)), _ = kc(y), j = { rootMargin: -T + "px " + -S + "px " + -C + "px " + -_ + "px", threshold: bn(0, Si(1, f)) || 1 };
    let P = true;
    function O(B) {
      const H = B[0].intersectionRatio;
      if (H !== f) {
        if (!P) return u();
        H ? u(false, H) : i = setTimeout(() => {
          u(false, 1e-7);
        }, 1e3);
      }
      H === 1 && !qS(m, e.getBoundingClientRect()) && u(), P = false;
    }
    try {
      s = new IntersectionObserver(O, { ...j, root: r.ownerDocument });
    } catch {
      s = new IntersectionObserver(O, j);
    }
    s.observe(e);
  }
  return u(true), l;
}
function w5(e, t, s, i) {
  i === void 0 && (i = {});
  const { ancestorScroll: r = true, ancestorResize: l = true, elementResize: u = typeof ResizeObserver == "function", layoutShift: d = typeof IntersectionObserver == "function", animationFrame: f = false } = i, m = yp(e), y = r || l ? [...m ? Go(m) : [], ...t ? Go(t) : []] : [];
  y.forEach((_) => {
    r && _.addEventListener("scroll", s, { passive: true }), l && _.addEventListener("resize", s);
  });
  const v = m && d ? b5(m, s) : null;
  let b = -1, x = null;
  u && (x = new ResizeObserver((_) => {
    let [M] = _;
    M && M.target === m && x && t && (x.unobserve(t), cancelAnimationFrame(b), b = requestAnimationFrame(() => {
      var j;
      (j = x) == null || j.observe(t);
    })), s();
  }), m && !f && x.observe(m), t && x.observe(t));
  let T, S = f ? ta(e) : null;
  f && C();
  function C() {
    const _ = ta(e);
    S && !qS(S, _) && s(), S = _, T = requestAnimationFrame(C);
  }
  return s(), () => {
    var _;
    y.forEach((M) => {
      r && M.removeEventListener("scroll", s), l && M.removeEventListener("resize", s);
    }), v?.(), (_ = x) == null || _.disconnect(), x = null, f && cancelAnimationFrame(T);
  };
}
const S5 = Wk, T5 = Jk, C5 = Zk, E5 = t5, A5 = Kk, Yx = Xk, N5 = e5, _5 = (e, t, s) => {
  const i = /* @__PURE__ */ new Map(), r = { platform: x5, ...s }, l = { ...r.platform, _c: i };
  return Yk(e, t, { ...r, platform: l });
};
var j5 = typeof document < "u", M5 = function() {
}, Uc = j5 ? A.useLayoutEffect : M5;
function nu(e, t) {
  if (e === t) return true;
  if (typeof e != typeof t) return false;
  if (typeof e == "function" && e.toString() === t.toString()) return true;
  let s, i, r;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (s = e.length, s !== t.length) return false;
      for (i = s; i-- !== 0; ) if (!nu(e[i], t[i])) return false;
      return true;
    }
    if (r = Object.keys(e), s = r.length, s !== Object.keys(t).length) return false;
    for (i = s; i-- !== 0; ) if (!{}.hasOwnProperty.call(t, r[i])) return false;
    for (i = s; i-- !== 0; ) {
      const l = r[i];
      if (!(l === "_owner" && e.$$typeof) && !nu(e[l], t[l])) return false;
    }
    return true;
  }
  return e !== e && t !== t;
}
function $S(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Xx(e, t) {
  const s = $S(e);
  return Math.round(t * s) / s;
}
function yh(e) {
  const t = A.useRef(e);
  return Uc(() => {
    t.current = e;
  }), t;
}
function k5(e) {
  e === void 0 && (e = {});
  const { placement: t = "bottom", strategy: s = "absolute", middleware: i = [], platform: r, elements: { reference: l, floating: u } = {}, transform: d = true, whileElementsMounted: f, open: m } = e, [y, v] = A.useState({ x: 0, y: 0, strategy: s, placement: t, middlewareData: {}, isPositioned: false }), [b, x] = A.useState(i);
  nu(b, i) || x(i);
  const [T, S] = A.useState(null), [C, _] = A.useState(null), M = A.useCallback((L) => {
    L !== B.current && (B.current = L, S(L));
  }, []), j = A.useCallback((L) => {
    L !== H.current && (H.current = L, _(L));
  }, []), P = l || T, O = u || C, B = A.useRef(null), H = A.useRef(null), k = A.useRef(y), J = f != null, G = yh(f), K = yh(r), Q = yh(m), ae = A.useCallback(() => {
    if (!B.current || !H.current) return;
    const L = { placement: t, strategy: s, middleware: b };
    K.current && (L.platform = K.current), _5(B.current, H.current, L).then((te) => {
      const N = { ...te, isPositioned: Q.current !== false };
      W.current && !nu(k.current, N) && (k.current = N, Eu.flushSync(() => {
        v(N);
      }));
    });
  }, [b, t, s, K, Q]);
  Uc(() => {
    m === false && k.current.isPositioned && (k.current.isPositioned = false, v((L) => ({ ...L, isPositioned: false })));
  }, [m]);
  const W = A.useRef(false);
  Uc(() => (W.current = true, () => {
    W.current = false;
  }), []), Uc(() => {
    if (P && (B.current = P), O && (H.current = O), P && O) {
      if (G.current) return G.current(P, O, ae);
      ae();
    }
  }, [P, O, ae, G, J]);
  const re = A.useMemo(() => ({ reference: B, floating: H, setReference: M, setFloating: j }), [M, j]), V = A.useMemo(() => ({ reference: P, floating: O }), [P, O]), I = A.useMemo(() => {
    const L = { position: s, left: 0, top: 0 };
    if (!V.floating) return L;
    const te = Xx(V.floating, y.x), N = Xx(V.floating, y.y);
    return d ? { ...L, transform: "translate(" + te + "px, " + N + "px)", ...$S(V.floating) >= 1.5 && { willChange: "transform" } } : { position: s, left: te, top: N };
  }, [s, d, V.floating, y.x, y.y]);
  return A.useMemo(() => ({ ...y, update: ae, refs: re, elements: V, floatingStyles: I }), [y, ae, re, V, I]);
}
const O5 = (e) => {
  function t(s) {
    return {}.hasOwnProperty.call(s, "current");
  }
  return { name: "arrow", options: e, fn(s) {
    const { element: i, padding: r } = typeof e == "function" ? e(s) : e;
    return i && t(i) ? i.current != null ? Yx({ element: i.current, padding: r }).fn(s) : {} : i ? Yx({ element: i, padding: r }).fn(s) : {};
  } };
}, R5 = (e, t) => {
  const s = S5(e);
  return { name: s.name, fn: s.fn, options: [e, t] };
}, D5 = (e, t) => {
  const s = T5(e);
  return { name: s.name, fn: s.fn, options: [e, t] };
}, P5 = (e, t) => ({ fn: N5(e).fn, options: [e, t] }), V5 = (e, t) => {
  const s = C5(e);
  return { name: s.name, fn: s.fn, options: [e, t] };
}, L5 = (e, t) => {
  const s = E5(e);
  return { name: s.name, fn: s.fn, options: [e, t] };
}, z5 = (e, t) => {
  const s = A5(e);
  return { name: s.name, fn: s.fn, options: [e, t] };
}, B5 = (e, t) => {
  const s = O5(e);
  return { name: s.name, fn: s.fn, options: [e, t] };
};
var U5 = "Arrow", YS = A.forwardRef((e, t) => {
  const { children: s, width: i = 10, height: r = 5, ...l } = e;
  return p.jsx(cn.svg, { ...l, ref: t, width: i, height: r, viewBox: "0 0 30 10", preserveAspectRatio: "none", children: e.asChild ? s : p.jsx("polygon", { points: "0,0 30,0 15,10" }) });
});
YS.displayName = U5;
var I5 = YS;
function H5(e) {
  const [t, s] = A.useState(void 0);
  return wi(() => {
    if (e) {
      s({ width: e.offsetWidth, height: e.offsetHeight });
      const i = new ResizeObserver((r) => {
        if (!Array.isArray(r) || !r.length) return;
        const l = r[0];
        let u, d;
        if ("borderBoxSize" in l) {
          const f = l.borderBoxSize, m = Array.isArray(f) ? f[0] : f;
          u = m.inlineSize, d = m.blockSize;
        } else u = e.offsetWidth, d = e.offsetHeight;
        s({ width: u, height: d });
      });
      return i.observe(e, { box: "border-box" }), () => i.unobserve(e);
    } else s(void 0);
  }, [e]), t;
}
var XS = "Popper", [ZS, KS] = Au(XS), [LL, QS] = ZS(XS), WS = "PopperAnchor", JS = A.forwardRef((e, t) => {
  const { __scopePopper: s, virtualRef: i, ...r } = e, l = QS(WS, s), u = A.useRef(null), d = Xn(t, u), f = A.useRef(null);
  return A.useEffect(() => {
    const m = f.current;
    f.current = i?.current || u.current, m !== f.current && l.onAnchorChange(f.current);
  }), i ? null : p.jsx(cn.div, { ...r, ref: d });
});
JS.displayName = WS;
var vp = "PopperContent", [G5, F5] = ZS(vp), e2 = A.forwardRef((e, t) => {
  const { __scopePopper: s, side: i = "bottom", sideOffset: r = 0, align: l = "center", alignOffset: u = 0, arrowPadding: d = 0, avoidCollisions: f = true, collisionBoundary: m = [], collisionPadding: y = 0, sticky: v = "partial", hideWhenDetached: b = false, updatePositionStrategy: x = "optimized", onPlaced: T, ...S } = e, C = QS(vp, s), [_, M] = A.useState(null), j = Xn(t, (it) => M(it)), [P, O] = A.useState(null), B = H5(P), H = B?.width ?? 0, k = B?.height ?? 0, J = i + (l !== "center" ? "-" + l : ""), G = typeof y == "number" ? y : { top: 0, right: 0, bottom: 0, left: 0, ...y }, K = Array.isArray(m) ? m : [m], Q = K.length > 0, ae = { padding: G, boundary: K.filter($5), altBoundary: Q }, { refs: W, floatingStyles: re, placement: V, isPositioned: I, middlewareData: L } = k5({ strategy: "fixed", placement: J, whileElementsMounted: (...it) => w5(...it, { animationFrame: x === "always" }), elements: { reference: C.anchor }, middleware: [R5({ mainAxis: r + k, alignmentAxis: u }), f && D5({ mainAxis: true, crossAxis: false, limiter: v === "partial" ? P5() : void 0, ...ae }), f && V5({ ...ae }), L5({ ...ae, apply: ({ elements: it, rects: Fe, availableWidth: Ze, availableHeight: Cn }) => {
    const { width: Jt, height: en } = Fe.reference, Bt = it.floating.style;
    Bt.setProperty("--radix-popper-available-width", `${Ze}px`), Bt.setProperty("--radix-popper-available-height", `${Cn}px`), Bt.setProperty("--radix-popper-anchor-width", `${Jt}px`), Bt.setProperty("--radix-popper-anchor-height", `${en}px`);
  } }), P && B5({ element: P, padding: d }), Y5({ arrowWidth: H, arrowHeight: k }), b && z5({ strategy: "referenceHidden", ...ae })] }), [te, N] = s2(V), ee = bi(T);
  wi(() => {
    I && ee?.();
  }, [I, ee]);
  const de = L.arrow?.x, ue = L.arrow?.y, we = L.arrow?.centerOffset !== 0, [Ne, pe] = A.useState();
  return wi(() => {
    _ && pe(window.getComputedStyle(_).zIndex);
  }, [_]), p.jsx("div", { ref: W.setFloating, "data-radix-popper-content-wrapper": "", style: { ...re, transform: I ? re.transform : "translate(0, -200%)", minWidth: "max-content", zIndex: Ne, "--radix-popper-transform-origin": [L.transformOrigin?.x, L.transformOrigin?.y].join(" "), ...L.hide?.referenceHidden && { visibility: "hidden", pointerEvents: "none" } }, dir: e.dir, children: p.jsx(G5, { scope: s, placedSide: te, onArrowChange: O, arrowX: de, arrowY: ue, shouldHideArrow: we, children: p.jsx(cn.div, { "data-side": te, "data-align": N, ...S, ref: j, style: { ...S.style, animation: I ? void 0 : "none" } }) }) });
});
e2.displayName = vp;
var t2 = "PopperArrow", q5 = { top: "bottom", right: "left", bottom: "top", left: "right" }, n2 = A.forwardRef(function(t, s) {
  const { __scopePopper: i, ...r } = t, l = F5(t2, i), u = q5[l.placedSide];
  return p.jsx("span", { ref: l.onArrowChange, style: { position: "absolute", left: l.arrowX, top: l.arrowY, [u]: 0, transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[l.placedSide], transform: { top: "translateY(100%)", right: "translateY(50%) rotate(90deg) translateX(-50%)", bottom: "rotate(180deg)", left: "translateY(50%) rotate(-90deg) translateX(50%)" }[l.placedSide], visibility: l.shouldHideArrow ? "hidden" : void 0 }, children: p.jsx(I5, { ...r, ref: s, style: { ...r.style, display: "block" } }) });
});
n2.displayName = t2;
function $5(e) {
  return e !== null;
}
var Y5 = (e) => ({ name: "transformOrigin", options: e, fn(t) {
  const { placement: s, rects: i, middlewareData: r } = t, u = r.arrow?.centerOffset !== 0, d = u ? 0 : e.arrowWidth, f = u ? 0 : e.arrowHeight, [m, y] = s2(s), v = { start: "0%", center: "50%", end: "100%" }[y], b = (r.arrow?.x ?? 0) + d / 2, x = (r.arrow?.y ?? 0) + f / 2;
  let T = "", S = "";
  return m === "bottom" ? (T = u ? v : `${b}px`, S = `${-f}px`) : m === "top" ? (T = u ? v : `${b}px`, S = `${i.floating.height + f}px`) : m === "right" ? (T = `${-f}px`, S = u ? v : `${x}px`) : m === "left" && (T = `${i.floating.width + f}px`, S = u ? v : `${x}px`), { data: { x: T, y: S } };
} });
function s2(e) {
  const [t, s = "center"] = e.split("-");
  return [t, s];
}
var X5 = JS, Z5 = e2, K5 = n2, [Pu] = Au("Tooltip", [KS]), xp = KS(), i2 = "TooltipProvider", Q5 = 700, Zx = "tooltip.open", [W5, a2] = Pu(i2), r2 = (e) => {
  const { __scopeTooltip: t, delayDuration: s = Q5, skipDelayDuration: i = 300, disableHoverableContent: r = false, children: l } = e, u = A.useRef(true), d = A.useRef(false), f = A.useRef(0);
  return A.useEffect(() => {
    const m = f.current;
    return () => window.clearTimeout(m);
  }, []), p.jsx(W5, { scope: t, isOpenDelayedRef: u, delayDuration: s, onOpen: A.useCallback(() => {
    window.clearTimeout(f.current), u.current = false;
  }, []), onClose: A.useCallback(() => {
    window.clearTimeout(f.current), f.current = window.setTimeout(() => u.current = true, i);
  }, [i]), isPointerInTransitRef: d, onPointerInTransitChange: A.useCallback((m) => {
    d.current = m;
  }, []), disableHoverableContent: r, children: l });
};
r2.displayName = i2;
var o2 = "Tooltip", [zL, sl] = Pu(o2), om = "TooltipTrigger", J5 = A.forwardRef((e, t) => {
  const { __scopeTooltip: s, ...i } = e, r = sl(om, s), l = a2(om, s), u = xp(s), d = A.useRef(null), f = Xn(t, d, r.onTriggerChange), m = A.useRef(false), y = A.useRef(false), v = A.useCallback(() => m.current = false, []);
  return A.useEffect(() => () => document.removeEventListener("pointerup", v), [v]), p.jsx(X5, { asChild: true, ...u, children: p.jsx(cn.button, { "aria-describedby": r.open ? r.contentId : void 0, "data-state": r.stateAttribute, ...i, ref: f, onPointerMove: _t(e.onPointerMove, (b) => {
    b.pointerType !== "touch" && !y.current && !l.isPointerInTransitRef.current && (r.onTriggerEnter(), y.current = true);
  }), onPointerLeave: _t(e.onPointerLeave, () => {
    r.onTriggerLeave(), y.current = false;
  }), onPointerDown: _t(e.onPointerDown, () => {
    r.open && r.onClose(), m.current = true, document.addEventListener("pointerup", v, { once: true });
  }), onFocus: _t(e.onFocus, () => {
    m.current || r.onOpen();
  }), onBlur: _t(e.onBlur, r.onClose), onClick: _t(e.onClick, r.onClose) }) });
});
J5.displayName = om;
var bp = "TooltipPortal", [e4, t4] = Pu(bp, { forceMount: void 0 }), l2 = (e) => {
  const { __scopeTooltip: t, forceMount: s, children: i, container: r } = e, l = sl(bp, t);
  return p.jsx(e4, { scope: t, forceMount: s, children: p.jsx(Nu, { present: s || l.open, children: p.jsx(Jm, { asChild: true, container: r, children: i }) }) });
};
l2.displayName = bp;
var lr = "TooltipContent", c2 = A.forwardRef((e, t) => {
  const s = t4(lr, e.__scopeTooltip), { forceMount: i = s.forceMount, side: r = "top", ...l } = e, u = sl(lr, e.__scopeTooltip);
  return p.jsx(Nu, { present: i || u.open, children: u.disableHoverableContent ? p.jsx(u2, { side: r, ...l, ref: t }) : p.jsx(n4, { side: r, ...l, ref: t }) });
}), n4 = A.forwardRef((e, t) => {
  const s = sl(lr, e.__scopeTooltip), i = a2(lr, e.__scopeTooltip), r = A.useRef(null), l = Xn(t, r), [u, d] = A.useState(null), { trigger: f, onClose: m } = s, y = r.current, { onPointerInTransitChange: v } = i, b = A.useCallback(() => {
    d(null), v(false);
  }, [v]), x = A.useCallback((T, S) => {
    const C = T.currentTarget, _ = { x: T.clientX, y: T.clientY }, M = o4(_, C.getBoundingClientRect()), j = l4(_, M), P = c4(S.getBoundingClientRect()), O = d4([...j, ...P]);
    d(O), v(true);
  }, [v]);
  return A.useEffect(() => () => b(), [b]), A.useEffect(() => {
    if (f && y) {
      const T = (C) => x(C, y), S = (C) => x(C, f);
      return f.addEventListener("pointerleave", T), y.addEventListener("pointerleave", S), () => {
        f.removeEventListener("pointerleave", T), y.removeEventListener("pointerleave", S);
      };
    }
  }, [f, y, x, b]), A.useEffect(() => {
    if (u) {
      const T = (S) => {
        const C = S.target, _ = { x: S.clientX, y: S.clientY }, M = f?.contains(C) || y?.contains(C), j = !u4(_, u);
        M ? b() : j && (b(), m());
      };
      return document.addEventListener("pointermove", T), () => document.removeEventListener("pointermove", T);
    }
  }, [f, y, u, m, b]), p.jsx(u2, { ...e, ref: l });
}), [s4, i4] = Pu(o2, { isInside: false }), a4 = T_("TooltipContent"), u2 = A.forwardRef((e, t) => {
  const { __scopeTooltip: s, children: i, "aria-label": r, onEscapeKeyDown: l, onPointerDownOutside: u, ...d } = e, f = sl(lr, s), m = xp(s), { onClose: y } = f;
  return A.useEffect(() => (document.addEventListener(Zx, y), () => document.removeEventListener(Zx, y)), [y]), A.useEffect(() => {
    if (f.trigger) {
      const v = (b) => {
        b.target?.contains(f.trigger) && y();
      };
      return window.addEventListener("scroll", v, { capture: true }), () => window.removeEventListener("scroll", v, { capture: true });
    }
  }, [f.trigger, y]), p.jsx(Wm, { asChild: true, disableOutsidePointerEvents: false, onEscapeKeyDown: l, onPointerDownOutside: u, onFocusOutside: (v) => v.preventDefault(), onDismiss: y, children: p.jsxs(Z5, { "data-state": f.stateAttribute, ...m, ...d, ref: t, style: { ...d.style, "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)", "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)", "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)", "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)" }, children: [p.jsx(a4, { children: i }), p.jsx(s4, { scope: s, isInside: true, children: p.jsx(X_, { id: f.contentId, role: "tooltip", children: r || i }) })] }) });
});
c2.displayName = lr;
var d2 = "TooltipArrow", r4 = A.forwardRef((e, t) => {
  const { __scopeTooltip: s, ...i } = e, r = xp(s);
  return i4(d2, s).isInside ? null : p.jsx(K5, { ...r, ...i, ref: t });
});
r4.displayName = d2;
function o4(e, t) {
  const s = Math.abs(t.top - e.y), i = Math.abs(t.bottom - e.y), r = Math.abs(t.right - e.x), l = Math.abs(t.left - e.x);
  switch (Math.min(s, i, r, l)) {
    case l:
      return "left";
    case r:
      return "right";
    case s:
      return "top";
    case i:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function l4(e, t, s = 5) {
  const i = [];
  switch (t) {
    case "top":
      i.push({ x: e.x - s, y: e.y + s }, { x: e.x + s, y: e.y + s });
      break;
    case "bottom":
      i.push({ x: e.x - s, y: e.y - s }, { x: e.x + s, y: e.y - s });
      break;
    case "left":
      i.push({ x: e.x + s, y: e.y - s }, { x: e.x + s, y: e.y + s });
      break;
    case "right":
      i.push({ x: e.x - s, y: e.y - s }, { x: e.x - s, y: e.y + s });
      break;
  }
  return i;
}
function c4(e) {
  const { top: t, right: s, bottom: i, left: r } = e;
  return [{ x: r, y: t }, { x: s, y: t }, { x: s, y: i }, { x: r, y: i }];
}
function u4(e, t) {
  const { x: s, y: i } = e;
  let r = false;
  for (let l = 0, u = t.length - 1; l < t.length; u = l++) {
    const d = t[l], f = t[u], m = d.x, y = d.y, v = f.x, b = f.y;
    y > i != b > i && s < (v - m) * (i - y) / (b - y) + m && (r = !r);
  }
  return r;
}
function d4(e) {
  const t = e.slice();
  return t.sort((s, i) => s.x < i.x ? -1 : s.x > i.x ? 1 : s.y < i.y ? -1 : s.y > i.y ? 1 : 0), f4(t);
}
function f4(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let i = 0; i < e.length; i++) {
    const r = e[i];
    for (; t.length >= 2; ) {
      const l = t[t.length - 1], u = t[t.length - 2];
      if ((l.x - u.x) * (r.y - u.y) >= (l.y - u.y) * (r.x - u.x)) t.pop();
      else break;
    }
    t.push(r);
  }
  t.pop();
  const s = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const r = e[i];
    for (; s.length >= 2; ) {
      const l = s[s.length - 1], u = s[s.length - 2];
      if ((l.x - u.x) * (r.y - u.y) >= (l.y - u.y) * (r.x - u.x)) s.pop();
      else break;
    }
    s.push(r);
  }
  return s.pop(), t.length === 1 && s.length === 1 && t[0].x === s[0].x && t[0].y === s[0].y ? t : t.concat(s);
}
const h2 = A.createContext({});
function Vu(e) {
  const t = A.useRef(null);
  return t.current === null && (t.current = e()), t.current;
}
const b4 = typeof window < "u", Tp = b4 ? A.useLayoutEffect : A.useEffect, Cp = A.createContext(null);
function Ep(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function su(e, t) {
  const s = e.indexOf(t);
  s > -1 && e.splice(s, 1);
}
const Qn = (e, t, s) => s > t ? t : s < e ? e : s;
let Fo = () => {
};
const Ci = {}, m2 = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function p2(e) {
  return typeof e == "object" && e !== null;
}
const g2 = (e) => /^0[^.\s]+$/u.test(e);
function y2(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const ln = (e) => e, w4 = (e, t) => (s) => t(e(s)), il = (...e) => e.reduce(w4), cr = (e, t, s) => {
  const i = t - e;
  return i === 0 ? 1 : (s - e) / i;
};
class Ap {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return Ep(this.subscriptions, t), () => su(this.subscriptions, t);
  }
  notify(t, s, i) {
    const r = this.subscriptions.length;
    if (r) if (r === 1) this.subscriptions[0](t, s, i);
    else for (let l = 0; l < r; l++) {
      const u = this.subscriptions[l];
      u && u(t, s, i);
    }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Sn = (e) => e * 1e3, Dn = (e) => e / 1e3;
function Np(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const v2 = (e, t, s) => (((1 - 3 * s + 3 * t) * e + (3 * s - 6 * t)) * e + 3 * t) * e, S4 = 1e-7, T4 = 12;
function C4(e, t, s, i, r) {
  let l, u, d = 0;
  do
    u = t + (s - t) / 2, l = v2(u, i, r) - e, l > 0 ? s = u : t = u;
  while (Math.abs(l) > S4 && ++d < T4);
  return u;
}
function al(e, t, s, i) {
  if (e === t && s === i) return ln;
  const r = (l) => C4(l, 0, 1, e, s);
  return (l) => l === 0 || l === 1 ? l : v2(r(l), t, i);
}
const x2 = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, b2 = (e) => (t) => 1 - e(1 - t), w2 = al(0.33, 1.53, 0.69, 0.99), _p = b2(w2), S2 = x2(_p), T2 = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * _p(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), jp = (e) => 1 - Math.sin(Math.acos(e)), C2 = b2(jp), E2 = x2(jp), E4 = al(0.42, 0, 1, 1), A4 = al(0, 0, 0.58, 1), A2 = al(0.42, 0, 0.58, 1), N4 = (e) => Array.isArray(e) && typeof e[0] != "number", N2 = (e) => Array.isArray(e) && typeof e[0] == "number", _4 = { linear: ln, easeIn: E4, easeInOut: A2, easeOut: A4, circIn: jp, circInOut: E2, circOut: C2, backIn: _p, backInOut: S2, backOut: w2, anticipate: T2 }, j4 = (e) => typeof e == "string", Qx = (e) => {
  if (N2(e)) {
    Fo(e.length === 4);
    const [t, s, i, r] = e;
    return al(t, s, i, r);
  } else if (j4(e)) return _4[e];
  return e;
}, Oc = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];
function M4(e, t) {
  let s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), r = false, l = false;
  const u = /* @__PURE__ */ new WeakSet();
  let d = { delta: 0, timestamp: 0, isProcessing: false };
  function f(y) {
    u.has(y) && (m.schedule(y), e()), y(d);
  }
  const m = { schedule: (y, v = false, b = false) => {
    const T = b && r ? s : i;
    return v && u.add(y), T.add(y), y;
  }, cancel: (y) => {
    i.delete(y), u.delete(y);
  }, process: (y) => {
    if (d = y, r) {
      l = true;
      return;
    }
    r = true;
    const v = s;
    s = i, i = v, s.forEach(f), s.clear(), r = false, l && (l = false, m.process(y));
  } };
  return m;
}
const k4 = 40;
function _2(e, t) {
  let s = false, i = true;
  const r = { delta: 0, timestamp: 0, isProcessing: false }, l = () => s = true, u = Oc.reduce((j, P) => (j[P] = M4(l), j), {}), { setup: d, read: f, resolveKeyframes: m, preUpdate: y, update: v, preRender: b, render: x, postRender: T } = u, S = () => {
    const j = Ci.useManualTiming, P = j ? r.timestamp : performance.now();
    s = false, j || (r.delta = i ? 1e3 / 60 : Math.max(Math.min(P - r.timestamp, k4), 1)), r.timestamp = P, r.isProcessing = true, d.process(r), f.process(r), m.process(r), y.process(r), v.process(r), b.process(r), x.process(r), T.process(r), r.isProcessing = false, s && t && (i = false, e(S));
  }, C = () => {
    s = true, i = true, r.isProcessing || e(S);
  };
  return { schedule: Oc.reduce((j, P) => {
    const O = u[P];
    return j[P] = (B, H = false, k = false) => (s || C(), O.schedule(B, H, k)), j;
  }, {}), cancel: (j) => {
    for (let P = 0; P < Oc.length; P++) u[Oc[P]].cancel(j);
  }, state: r, steps: u };
}
const { schedule: Ge, cancel: Pn, state: Rt, steps: vh } = _2(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ln, true);
let Ic;
function O4() {
  Ic = void 0;
}
const Zt = { now: () => (Ic === void 0 && Zt.set(Rt.isProcessing || Ci.useManualTiming ? Rt.timestamp : performance.now()), Ic), set: (e) => {
  Ic = e, queueMicrotask(O4);
} }, j2 = (e) => (t) => typeof t == "string" && t.startsWith(e), M2 = j2("--"), R4 = j2("var(--"), Mp = (e) => R4(e) ? D4.test(e.split("/*")[0].trim()) : false, D4 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Wx(e) {
  return typeof e != "string" ? false : e.split("/*")[0].includes("var(--");
}
const br = { test: (e) => typeof e == "number", parse: parseFloat, transform: (e) => e }, qo = { ...br, transform: (e) => Qn(0, 1, e) }, Rc = { ...br, default: 1 }, Ro = (e) => Math.round(e * 1e5) / 1e5, kp = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function P4(e) {
  return e == null;
}
const V4 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Op = (e, t) => (s) => !!(typeof s == "string" && V4.test(s) && s.startsWith(e) || t && !P4(s) && Object.prototype.hasOwnProperty.call(s, t)), k2 = (e, t, s) => (i) => {
  if (typeof i != "string") return i;
  const [r, l, u, d] = i.match(kp);
  return { [e]: parseFloat(r), [t]: parseFloat(l), [s]: parseFloat(u), alpha: d !== void 0 ? parseFloat(d) : 1 };
}, L4 = (e) => Qn(0, 255, e), xh = { ...br, transform: (e) => Math.round(L4(e)) }, Qi = { test: Op("rgb", "red"), parse: k2("red", "green", "blue"), transform: ({ red: e, green: t, blue: s, alpha: i = 1 }) => "rgba(" + xh.transform(e) + ", " + xh.transform(t) + ", " + xh.transform(s) + ", " + Ro(qo.transform(i)) + ")" };
function z4(e) {
  let t = "", s = "", i = "", r = "";
  return e.length > 5 ? (t = e.substring(1, 3), s = e.substring(3, 5), i = e.substring(5, 7), r = e.substring(7, 9)) : (t = e.substring(1, 2), s = e.substring(2, 3), i = e.substring(3, 4), r = e.substring(4, 5), t += t, s += s, i += i, r += r), { red: parseInt(t, 16), green: parseInt(s, 16), blue: parseInt(i, 16), alpha: r ? parseInt(r, 16) / 255 : 1 };
}
const lm = { test: Op("#"), parse: z4, transform: Qi.transform }, rl = (e) => ({ test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1, parse: parseFloat, transform: (t) => `${t}${e}` }), fi = rl("deg"), ds = rl("%"), be = rl("px"), B4 = rl("vh"), U4 = rl("vw"), Jx = { ...ds, parse: (e) => ds.parse(e) / 100, transform: (e) => ds.transform(e * 100) }, Ja = { test: Op("hsl", "hue"), parse: k2("hue", "saturation", "lightness"), transform: ({ hue: e, saturation: t, lightness: s, alpha: i = 1 }) => "hsla(" + Math.round(e) + ", " + ds.transform(Ro(t)) + ", " + ds.transform(Ro(s)) + ", " + Ro(qo.transform(i)) + ")" }, bt = { test: (e) => Qi.test(e) || lm.test(e) || Ja.test(e), parse: (e) => Qi.test(e) ? Qi.parse(e) : Ja.test(e) ? Ja.parse(e) : lm.parse(e), transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? Qi.transform(e) : Ja.transform(e), getAnimatableNone: (e) => {
  const t = bt.parse(e);
  return t.alpha = 0, bt.transform(t);
} }, I4 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function H4(e) {
  return isNaN(e) && typeof e == "string" && (e.match(kp)?.length || 0) + (e.match(I4)?.length || 0) > 0;
}
const O2 = "number", R2 = "color", G4 = "var", F4 = "var(", eb = "${}", q4 = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ur(e) {
  const t = e.toString(), s = [], i = { color: [], number: [], var: [] }, r = [];
  let l = 0;
  const d = t.replace(q4, (f) => (bt.test(f) ? (i.color.push(l), r.push(R2), s.push(bt.parse(f))) : f.startsWith(F4) ? (i.var.push(l), r.push(G4), s.push(f)) : (i.number.push(l), r.push(O2), s.push(parseFloat(f))), ++l, eb)).split(eb);
  return { values: s, split: d, indexes: i, types: r };
}
function $4(e) {
  return ur(e).values;
}
function D2({ split: e, types: t }) {
  const s = e.length;
  return (i) => {
    let r = "";
    for (let l = 0; l < s; l++) if (r += e[l], i[l] !== void 0) {
      const u = t[l];
      u === O2 ? r += Ro(i[l]) : u === R2 ? r += bt.transform(i[l]) : r += i[l];
    }
    return r;
  };
}
function Y4(e) {
  return D2(ur(e));
}
const X4 = (e) => typeof e == "number" ? 0 : bt.test(e) ? bt.getAnimatableNone(e) : e, Z4 = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : X4(e);
function K4(e) {
  const t = ur(e);
  return D2(t)(t.values.map((i, r) => Z4(i, t.split[r])));
}
const Yn = { test: H4, parse: $4, createTransformer: Y4, getAnimatableNone: K4 };
function bh(e, t, s) {
  return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? e + (t - e) * 6 * s : s < 1 / 2 ? t : s < 2 / 3 ? e + (t - e) * (2 / 3 - s) * 6 : e;
}
function Q4({ hue: e, saturation: t, lightness: s, alpha: i }) {
  e /= 360, t /= 100, s /= 100;
  let r = 0, l = 0, u = 0;
  if (!t) r = l = u = s;
  else {
    const d = s < 0.5 ? s * (1 + t) : s + t - s * t, f = 2 * s - d;
    r = bh(f, d, e + 1 / 3), l = bh(f, d, e), u = bh(f, d, e - 1 / 3);
  }
  return { red: Math.round(r * 255), green: Math.round(l * 255), blue: Math.round(u * 255), alpha: i };
}
function iu(e, t) {
  return (s) => s > 0 ? t : e;
}
const rt = (e, t, s) => e + (t - e) * s, wh = (e, t, s) => {
  const i = e * e, r = s * (t * t - i) + i;
  return r < 0 ? 0 : Math.sqrt(r);
}, W4 = [lm, Qi, Ja], J4 = (e) => W4.find((t) => t.test(e));
function tb(e) {
  const t = J4(e);
  if (!t) return false;
  let s = t.parse(e);
  return t === Ja && (s = Q4(s)), s;
}
const nb = (e, t) => {
  const s = tb(e), i = tb(t);
  if (!s || !i) return iu(e, t);
  const r = { ...s };
  return (l) => (r.red = wh(s.red, i.red, l), r.green = wh(s.green, i.green, l), r.blue = wh(s.blue, i.blue, l), r.alpha = rt(s.alpha, i.alpha, l), Qi.transform(r));
}, cm = /* @__PURE__ */ new Set(["none", "hidden"]);
function eO(e, t) {
  return cm.has(e) ? (s) => s <= 0 ? e : t : (s) => s >= 1 ? t : e;
}
function tO(e, t) {
  return (s) => rt(e, t, s);
}
function Rp(e) {
  return typeof e == "number" ? tO : typeof e == "string" ? Mp(e) ? iu : bt.test(e) ? nb : iO : Array.isArray(e) ? P2 : typeof e == "object" ? bt.test(e) ? nb : nO : iu;
}
function P2(e, t) {
  const s = [...e], i = s.length, r = e.map((l, u) => Rp(l)(l, t[u]));
  return (l) => {
    for (let u = 0; u < i; u++) s[u] = r[u](l);
    return s;
  };
}
function nO(e, t) {
  const s = { ...e, ...t }, i = {};
  for (const r in s) e[r] !== void 0 && t[r] !== void 0 && (i[r] = Rp(e[r])(e[r], t[r]));
  return (r) => {
    for (const l in i) s[l] = i[l](r);
    return s;
  };
}
function sO(e, t) {
  const s = [], i = { color: 0, var: 0, number: 0 };
  for (let r = 0; r < t.values.length; r++) {
    const l = t.types[r], u = e.indexes[l][i[l]], d = e.values[u] ?? 0;
    s[r] = d, i[l]++;
  }
  return s;
}
const iO = (e, t) => {
  const s = Yn.createTransformer(t), i = ur(e), r = ur(t);
  return i.indexes.var.length === r.indexes.var.length && i.indexes.color.length === r.indexes.color.length && i.indexes.number.length >= r.indexes.number.length ? cm.has(e) && !r.values.length || cm.has(t) && !i.values.length ? eO(e, t) : il(P2(sO(i, r), r.values), s) : iu(e, t);
};
function V2(e, t, s) {
  return typeof e == "number" && typeof t == "number" && typeof s == "number" ? rt(e, t, s) : Rp(e)(e, t);
}
const aO = (e) => {
  const t = ({ timestamp: s }) => e(s);
  return { start: (s = true) => Ge.update(t, s), stop: () => Pn(t), now: () => Rt.isProcessing ? Rt.timestamp : Zt.now() };
}, L2 = (e, t, s = 10) => {
  let i = "";
  const r = Math.max(Math.round(t / s), 2);
  for (let l = 0; l < r; l++) i += Math.round(e(l / (r - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${i.substring(0, i.length - 2)})`;
}, au = 2e4;
function Dp(e) {
  let t = 0;
  const s = 50;
  let i = e.next(t);
  for (; !i.done && t < au; ) t += s, i = e.next(t);
  return t >= au ? 1 / 0 : t;
}
function rO(e, t = 100, s) {
  const i = s({ ...e, keyframes: [0, t] }), r = Math.min(Dp(i), au);
  return { type: "keyframes", ease: (l) => i.next(r * l).value / t, duration: Dn(r) };
}
const ht = { stiffness: 100, damping: 10, mass: 1, velocity: 0, duration: 800, bounce: 0.3, visualDuration: 0.3, restSpeed: { granular: 0.01, default: 2 }, restDelta: { granular: 5e-3, default: 0.5 }, minDuration: 0.01, maxDuration: 10, minDamping: 0.05, maxDamping: 1 };
function um(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const oO = 12;
function lO(e, t, s) {
  let i = s;
  for (let r = 1; r < oO; r++) i = i - e(i) / t(i);
  return i;
}
const Sh = 1e-3;
function cO({ duration: e = ht.duration, bounce: t = ht.bounce, velocity: s = ht.velocity, mass: i = ht.mass }) {
  let r, l, u = 1 - t;
  u = Qn(ht.minDamping, ht.maxDamping, u), e = Qn(ht.minDuration, ht.maxDuration, Dn(e)), u < 1 ? (r = (m) => {
    const y = m * u, v = y * e, b = y - s, x = um(m, u), T = Math.exp(-v);
    return Sh - b / x * T;
  }, l = (m) => {
    const v = m * u * e, b = v * s + s, x = Math.pow(u, 2) * Math.pow(m, 2) * e, T = Math.exp(-v), S = um(Math.pow(m, 2), u);
    return (-r(m) + Sh > 0 ? -1 : 1) * ((b - x) * T) / S;
  }) : (r = (m) => {
    const y = Math.exp(-m * e), v = (m - s) * e + 1;
    return -Sh + y * v;
  }, l = (m) => {
    const y = Math.exp(-m * e), v = (s - m) * (e * e);
    return y * v;
  });
  const d = 5 / e, f = lO(r, l, d);
  if (e = Sn(e), isNaN(f)) return { stiffness: ht.stiffness, damping: ht.damping, duration: e };
  {
    const m = Math.pow(f, 2) * i;
    return { stiffness: m, damping: u * 2 * Math.sqrt(i * m), duration: e };
  }
}
const uO = ["duration", "bounce"], dO = ["stiffness", "damping", "mass"];
function sb(e, t) {
  return t.some((s) => e[s] !== void 0);
}
function fO(e) {
  let t = { velocity: ht.velocity, stiffness: ht.stiffness, damping: ht.damping, mass: ht.mass, isResolvedFromDuration: false, ...e };
  if (!sb(e, dO) && sb(e, uO)) if (t.velocity = 0, e.visualDuration) {
    const s = e.visualDuration, i = 2 * Math.PI / (s * 1.2), r = i * i, l = 2 * Qn(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(r);
    t = { ...t, mass: ht.mass, stiffness: r, damping: l };
  } else {
    const s = cO({ ...e, velocity: 0 });
    t = { ...t, ...s, mass: ht.mass }, t.isResolvedFromDuration = true;
  }
  return t;
}
function ru(e = ht.visualDuration, t = ht.bounce) {
  const s = typeof e != "object" ? { visualDuration: e, keyframes: [0, 1], bounce: t } : e;
  let { restSpeed: i, restDelta: r } = s;
  const l = s.keyframes[0], u = s.keyframes[s.keyframes.length - 1], d = { done: false, value: l }, { stiffness: f, damping: m, mass: y, duration: v, velocity: b, isResolvedFromDuration: x } = fO({ ...s, velocity: -Dn(s.velocity || 0) }), T = b || 0, S = m / (2 * Math.sqrt(f * y)), C = u - l, _ = Dn(Math.sqrt(f / y)), M = Math.abs(C) < 5;
  i || (i = M ? ht.restSpeed.granular : ht.restSpeed.default), r || (r = M ? ht.restDelta.granular : ht.restDelta.default);
  let j, P, O, B, H, k;
  if (S < 1) O = um(_, S), B = (T + S * _ * C) / O, j = (G) => {
    const K = Math.exp(-S * _ * G);
    return u - K * (B * Math.sin(O * G) + C * Math.cos(O * G));
  }, H = S * _ * B + C * O, k = S * _ * C - B * O, P = (G) => Math.exp(-S * _ * G) * (H * Math.sin(O * G) + k * Math.cos(O * G));
  else if (S === 1) {
    j = (K) => u - Math.exp(-_ * K) * (C + (T + _ * C) * K);
    const G = T + _ * C;
    P = (K) => Math.exp(-_ * K) * (_ * G * K - T);
  } else {
    const G = _ * Math.sqrt(S * S - 1);
    j = (W) => {
      const re = Math.exp(-S * _ * W), V = Math.min(G * W, 300);
      return u - re * ((T + S * _ * C) * Math.sinh(V) + G * C * Math.cosh(V)) / G;
    };
    const K = (T + S * _ * C) / G, Q = S * _ * K - C * G, ae = S * _ * C - K * G;
    P = (W) => {
      const re = Math.exp(-S * _ * W), V = Math.min(G * W, 300);
      return re * (Q * Math.sinh(V) + ae * Math.cosh(V));
    };
  }
  const J = { calculatedDuration: x && v || null, velocity: (G) => Sn(P(G)), next: (G) => {
    if (!x && S < 1) {
      const Q = Math.exp(-S * _ * G), ae = Math.sin(O * G), W = Math.cos(O * G), re = u - Q * (B * ae + C * W), V = Sn(Q * (H * ae + k * W));
      return d.done = Math.abs(V) <= i && Math.abs(u - re) <= r, d.value = d.done ? u : re, d;
    }
    const K = j(G);
    if (x) d.done = G >= v;
    else {
      const Q = Sn(P(G));
      d.done = Math.abs(Q) <= i && Math.abs(u - K) <= r;
    }
    return d.value = d.done ? u : K, d;
  }, toString: () => {
    const G = Math.min(Dp(J), au), K = L2((Q) => J.next(G * Q).value, G, 30);
    return G + "ms " + K;
  }, toTransition: () => {
  } };
  return J;
}
ru.applyToOptions = (e) => {
  const t = rO(e, 100, ru);
  return e.ease = t.ease, e.duration = Sn(t.duration), e.type = "keyframes", e;
};
const hO = 5;
function z2(e, t, s) {
  const i = Math.max(t - hO, 0);
  return Np(s - e(i), t - i);
}
function dm({ keyframes: e, velocity: t = 0, power: s = 0.8, timeConstant: i = 325, bounceDamping: r = 10, bounceStiffness: l = 500, modifyTarget: u, min: d, max: f, restDelta: m = 0.5, restSpeed: y }) {
  const v = e[0], b = { done: false, value: v }, x = (k) => d !== void 0 && k < d || f !== void 0 && k > f, T = (k) => d === void 0 ? f : f === void 0 || Math.abs(d - k) < Math.abs(f - k) ? d : f;
  let S = s * t;
  const C = v + S, _ = u === void 0 ? C : u(C);
  _ !== C && (S = _ - v);
  const M = (k) => -S * Math.exp(-k / i), j = (k) => _ + M(k), P = (k) => {
    const J = M(k), G = j(k);
    b.done = Math.abs(J) <= m, b.value = b.done ? _ : G;
  };
  let O, B;
  const H = (k) => {
    x(b.value) && (O = k, B = ru({ keyframes: [b.value, T(b.value)], velocity: z2(j, k, b.value), damping: r, stiffness: l, restDelta: m, restSpeed: y }));
  };
  return H(0), { calculatedDuration: null, next: (k) => {
    let J = false;
    return !B && O === void 0 && (J = true, P(k), H(k)), O !== void 0 && k >= O ? B.next(k - O) : (!J && P(k), b);
  } };
}
function mO(e, t, s) {
  const i = [], r = s || Ci.mix || V2, l = e.length - 1;
  for (let u = 0; u < l; u++) {
    let d = r(e[u], e[u + 1]);
    if (t) {
      const f = Array.isArray(t) ? t[u] || ln : t;
      d = il(f, d);
    }
    i.push(d);
  }
  return i;
}
function Pp(e, t, { clamp: s = true, ease: i, mixer: r } = {}) {
  const l = e.length;
  if (Fo(l === t.length), l === 1) return () => t[0];
  if (l === 2 && t[0] === t[1]) return () => t[1];
  const u = e[0] === e[1];
  e[0] > e[l - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const d = mO(t, i, r), f = d.length, m = (y) => {
    if (u && y < e[0]) return t[0];
    let v = 0;
    if (f > 1) for (; v < e.length - 2 && !(y < e[v + 1]); v++) ;
    const b = cr(e[v], e[v + 1], y);
    return d[v](b);
  };
  return s ? (y) => m(Qn(e[0], e[l - 1], y)) : m;
}
function pO(e, t) {
  const s = e[e.length - 1];
  for (let i = 1; i <= t; i++) {
    const r = cr(0, t, i);
    e.push(rt(s, 1, r));
  }
}
function B2(e) {
  const t = [0];
  return pO(t, e.length - 1), t;
}
function gO(e, t) {
  return e.map((s) => s * t);
}
function yO(e, t) {
  return e.map(() => t || A2).splice(0, e.length - 1);
}
function Do({ duration: e = 300, keyframes: t, times: s, ease: i = "easeInOut" }) {
  const r = N4(i) ? i.map(Qx) : Qx(i), l = { done: false, value: t[0] }, u = gO(s && s.length === t.length ? s : B2(t), e), d = Pp(u, t, { ease: Array.isArray(r) ? r : yO(t, r) });
  return { calculatedDuration: e, next: (f) => (l.value = d(f), l.done = f >= e, l) };
}
const vO = (e) => e !== null;
function Lu(e, { repeat: t, repeatType: s = "loop" }, i, r = 1) {
  const l = e.filter(vO), d = r < 0 || t && s !== "loop" && t % 2 === 1 ? 0 : l.length - 1;
  return !d || i === void 0 ? l[d] : i;
}
const xO = { decay: dm, inertia: dm, tween: Do, keyframes: Do, spring: ru };
function U2(e) {
  typeof e.type == "string" && (e.type = xO[e.type]);
}
class Vp {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(t, s) {
    return this.finished.then(t, s);
  }
}
const bO = (e) => e / 100;
class $o extends Vp {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = false, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = { done: false, value: void 0 }, this.stop = () => {
      const { motionValue: s } = this.options;
      s && s.updatedAt !== Zt.now() && this.tick(Zt.now()), this.isStopped = true, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === false && this.pause();
  }
  initAnimation() {
    const { options: t } = this;
    U2(t);
    const { type: s = Do, repeat: i = 0, repeatDelay: r = 0, repeatType: l, velocity: u = 0 } = t;
    let { keyframes: d } = t;
    const f = s || Do;
    f !== Do && typeof d[0] != "number" && (this.mixKeyframes = il(bO, V2(d[0], d[1])), d = [0, 100]);
    const m = f({ ...t, keyframes: d });
    l === "mirror" && (this.mirroredGenerator = f({ ...t, keyframes: [...d].reverse(), velocity: -u })), m.calculatedDuration === null && (m.calculatedDuration = Dp(m));
    const { calculatedDuration: y } = m;
    this.calculatedDuration = y, this.resolvedDuration = y + r, this.totalDuration = this.resolvedDuration * (i + 1) - r, this.generator = m;
  }
  updateTime(t) {
    const s = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = s;
  }
  tick(t, s = false) {
    const { generator: i, totalDuration: r, mixKeyframes: l, mirroredGenerator: u, resolvedDuration: d, calculatedDuration: f } = this;
    if (this.startTime === null) return i.next(0);
    const { delay: m = 0, keyframes: y, repeat: v, repeatType: b, repeatDelay: x, type: T, onUpdate: S, finalKeyframe: C } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - r / this.speed, this.startTime)), s ? this.currentTime = t : this.updateTime(t);
    const _ = this.currentTime - m * (this.playbackSpeed >= 0 ? 1 : -1), M = this.playbackSpeed >= 0 ? _ < 0 : _ > r;
    this.currentTime = Math.max(_, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
    let j = this.currentTime, P = i;
    if (v) {
      const k = Math.min(this.currentTime, r) / d;
      let J = Math.floor(k), G = k % 1;
      !G && k >= 1 && (G = 1), G === 1 && J--, J = Math.min(J, v + 1), J % 2 && (b === "reverse" ? (G = 1 - G, x && (G -= x / d)) : b === "mirror" && (P = u)), j = Qn(0, 1, G) * d;
    }
    let O;
    M ? (this.delayState.value = y[0], O = this.delayState) : O = P.next(j), l && !M && (O.value = l(O.value));
    let { done: B } = O;
    !M && f !== null && (B = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
    const H = this.holdTime === null && (this.state === "finished" || this.state === "running" && B);
    return H && T !== dm && (O.value = Lu(y, this.options, C, this.speed)), S && S(O.value), H && this.finish(), O;
  }
  then(t, s) {
    return this.finished.then(t, s);
  }
  get duration() {
    return Dn(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + Dn(t);
  }
  get time() {
    return Dn(this.currentTime);
  }
  set time(t) {
    t = Sn(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(false) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t));
  }
  getGeneratorVelocity() {
    const t = this.currentTime;
    if (t <= 0) return this.options.velocity || 0;
    if (this.generator.velocity) return this.generator.velocity(t);
    const s = this.generator.next(t).value;
    return z2((i) => this.generator.next(i).value, t, s);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const s = this.playbackSpeed !== t;
    s && this.driver && this.updateTime(Zt.now()), this.playbackSpeed = t, s && this.driver && (this.time = Dn(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: t = aO, startTime: s } = this.options;
    this.driver || (this.driver = t((r) => this.tick(r))), this.options.onPlay?.();
    const i = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = i) : this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = s ?? i), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Zt.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, true);
  }
  attachTimeline(t) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), t.observe(this);
  }
}
function wO(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
const Wi = (e) => e * 180 / Math.PI, fm = (e) => {
  const t = Wi(Math.atan2(e[1], e[0]));
  return hm(t);
}, SO = { x: 4, y: 5, translateX: 4, translateY: 5, scaleX: 0, scaleY: 3, scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2, rotate: fm, rotateZ: fm, skewX: (e) => Wi(Math.atan(e[1])), skewY: (e) => Wi(Math.atan(e[2])), skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2 }, hm = (e) => (e = e % 360, e < 0 && (e += 360), e), ib = fm, ab = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), rb = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), TO = { x: 12, y: 13, z: 14, translateX: 12, translateY: 13, translateZ: 14, scaleX: ab, scaleY: rb, scale: (e) => (ab(e) + rb(e)) / 2, rotateX: (e) => hm(Wi(Math.atan2(e[6], e[5]))), rotateY: (e) => hm(Wi(Math.atan2(-e[2], e[0]))), rotateZ: ib, rotate: ib, skewX: (e) => Wi(Math.atan(e[4])), skewY: (e) => Wi(Math.atan(e[1])), skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2 };
function mm(e) {
  return e.includes("scale") ? 1 : 0;
}
function pm(e, t) {
  if (!e || e === "none") return mm(t);
  const s = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let i, r;
  if (s) i = TO, r = s;
  else {
    const d = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    i = SO, r = d;
  }
  if (!r) return mm(t);
  const l = i[t], u = r[1].split(",").map(EO);
  return typeof l == "function" ? l(u) : u[l];
}
const CO = (e, t) => {
  const { transform: s = "none" } = getComputedStyle(e);
  return pm(s, t);
};
function EO(e) {
  return parseFloat(e.trim());
}
const wr = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], Sr = new Set(wr), ob = (e) => e === br || e === be, AO = /* @__PURE__ */ new Set(["x", "y", "z"]), NO = wr.filter((e) => !AO.has(e));
function _O(e) {
  const t = [];
  return NO.forEach((s) => {
    const i = e.getValue(s);
    i !== void 0 && (t.push([s, i.get()]), i.set(s.startsWith("scale") ? 1 : 0));
  }), t;
}
const pi = { width: ({ x: e }, { paddingLeft: t = "0", paddingRight: s = "0", boxSizing: i }) => {
  const r = e.max - e.min;
  return i === "border-box" ? r : r - parseFloat(t) - parseFloat(s);
}, height: ({ y: e }, { paddingTop: t = "0", paddingBottom: s = "0", boxSizing: i }) => {
  const r = e.max - e.min;
  return i === "border-box" ? r : r - parseFloat(t) - parseFloat(s);
}, top: (e, { top: t }) => parseFloat(t), left: (e, { left: t }) => parseFloat(t), bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min), right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min), x: (e, { transform: t }) => pm(t, "x"), y: (e, { transform: t }) => pm(t, "y") };
pi.translateX = pi.x;
pi.translateY = pi.y;
const ea = /* @__PURE__ */ new Set();
let gm = false, ym = false, vm = false;
function I2() {
  if (ym) {
    const e = Array.from(ea).filter((i) => i.needsMeasurement), t = new Set(e.map((i) => i.element)), s = /* @__PURE__ */ new Map();
    t.forEach((i) => {
      const r = _O(i);
      r.length && (s.set(i, r), i.render());
    }), e.forEach((i) => i.measureInitialState()), t.forEach((i) => {
      i.render();
      const r = s.get(i);
      r && r.forEach(([l, u]) => {
        i.getValue(l)?.set(u);
      });
    }), e.forEach((i) => i.measureEndState()), e.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  ym = false, gm = false, ea.forEach((e) => e.complete(vm)), ea.clear();
}
function H2() {
  ea.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (ym = true);
  });
}
function jO() {
  vm = true, H2(), I2(), vm = false;
}
class Lp {
  constructor(t, s, i, r, l, u = false) {
    this.state = "pending", this.isAsync = false, this.needsMeasurement = false, this.unresolvedKeyframes = [...t], this.onComplete = s, this.name = i, this.motionValue = r, this.element = l, this.isAsync = u;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (ea.add(this), gm || (gm = true, Ge.read(H2), Ge.resolveKeyframes(I2))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: s, element: i, motionValue: r } = this;
    if (t[0] === null) {
      const l = r?.get(), u = t[t.length - 1];
      if (l !== void 0) t[0] = l;
      else if (i && s) {
        const d = i.readValue(s, u);
        d != null && (t[0] = d);
      }
      t[0] === void 0 && (t[0] = u), r && l === void 0 && r.set(t[0]);
    }
    wO(t);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(t = false) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), ea.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (ea.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const MO = (e) => e.startsWith("--");
function G2(e, t, s) {
  MO(t) ? e.style.setProperty(t, s) : e.style[t] = s;
}
const kO = {};
function zp(e, t) {
  const s = y2(e);
  return () => kO[t] ?? s();
}
const Bp = zp(() => window.ScrollTimeline !== void 0, "scrollTimeline"), F2 = zp(() => window.ViewTimeline !== void 0, "viewTimeline"), q2 = zp(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return false;
  }
  return true;
}, "linearEasing"), _o = ([e, t, s, i]) => `cubic-bezier(${e}, ${t}, ${s}, ${i})`, lb = { linear: "linear", ease: "ease", easeIn: "ease-in", easeOut: "ease-out", easeInOut: "ease-in-out", circIn: _o([0, 0.65, 0.55, 1]), circOut: _o([0.55, 0, 1, 0.45]), backIn: _o([0.31, 0.01, 0.66, -0.59]), backOut: _o([0.33, 1.53, 0.69, 0.99]) };
function $2(e, t) {
  if (e) return typeof e == "function" ? q2() ? L2(e, t) : "ease-out" : N2(e) ? _o(e) : Array.isArray(e) ? e.map((s) => $2(s, t) || lb.easeOut) : lb[e];
}
function OO(e, t, s, { delay: i = 0, duration: r = 300, repeat: l = 0, repeatType: u = "loop", ease: d = "easeOut", times: f } = {}, m = void 0) {
  const y = { [t]: s };
  f && (y.offset = f);
  const v = $2(d, r);
  Array.isArray(v) && (y.easing = v);
  const b = { delay: i, duration: r, easing: Array.isArray(v) ? "linear" : v, fill: "both", iterations: l + 1, direction: u === "reverse" ? "alternate" : "normal" };
  return m && (b.pseudoElement = m), e.animate(y, b);
}
function Y2(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function RO({ type: e, ...t }) {
  return Y2(e) && q2() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class X2 extends Vp {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = false, this.manualStartTime = null, !t) return;
    const { element: s, name: i, keyframes: r, pseudoElement: l, allowFlatten: u = false, finalKeyframe: d, onComplete: f } = t;
    this.isPseudoElement = !!l, this.allowFlatten = u, this.options = t, Fo(typeof t.type != "string");
    const m = RO(t);
    this.animation = OO(s, i, r, m, l), m.autoplay === false && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !l) {
        const y = Lu(r, this.options, d, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), G2(s, i, y), this.animation.cancel();
      }
      f?.(), this.notifyFinished();
    };
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = true;
    const { state: t } = this;
    t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const t = this.options?.element;
    !this.isPseudoElement && t?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const t = this.animation.effect?.getComputedTiming?.().duration || 0;
    return Dn(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + Dn(t);
  }
  get time() {
    return Dn(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    const s = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = Sn(t), s && this.animation.pause();
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  attachTimeline({ timeline: t, rangeStart: s, rangeEnd: i, observe: r }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, t && Bp() ? (this.animation.timeline = t, s && (this.animation.rangeStart = s), i && (this.animation.rangeEnd = i), ln) : r(this);
  }
}
const Z2 = { anticipate: T2, backInOut: S2, circInOut: E2 };
function DO(e) {
  return e in Z2;
}
function PO(e) {
  typeof e.ease == "string" && DO(e.ease) && (e.ease = Z2[e.ease]);
}
const Th = 10;
class VO extends X2 {
  constructor(t) {
    PO(t), U2(t), super(t), t.startTime !== void 0 && t.autoplay !== false && (this.startTime = t.startTime), this.options = t;
  }
  updateMotionValue(t) {
    const { motionValue: s, onUpdate: i, onComplete: r, element: l, ...u } = this.options;
    if (!s) return;
    if (t !== void 0) {
      s.set(t);
      return;
    }
    const d = new $o({ ...u, autoplay: false }), f = Math.max(Th, Zt.now() - this.startTime), m = Qn(0, Th, f - Th), y = d.sample(f).value, { name: v } = this.options;
    l && v && G2(l, v, y), s.setWithVelocity(d.sample(Math.max(0, f - m)).value, y, m), d.stop();
  }
}
const cb = (e, t) => t === "zIndex" ? false : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Yn.test(e) || e === "0") && !e.startsWith("url("));
function LO(e) {
  const t = e[0];
  if (e.length === 1) return true;
  for (let s = 0; s < e.length; s++) if (e[s] !== t) return true;
}
function zO(e, t, s, i) {
  const r = e[0];
  if (r === null) return false;
  if (t === "display" || t === "visibility") return true;
  const l = e[e.length - 1], u = cb(r, t), d = cb(l, t);
  return !u || !d ? false : LO(e) || (s === "spring" || Y2(s)) && i;
}
function xm(e) {
  e.duration = 0, e.type = "keyframes";
}
const K2 = /* @__PURE__ */ new Set(["opacity", "clipPath", "filter", "transform"]), BO = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function UO(e) {
  for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && BO.test(e[t])) return true;
  return false;
}
const IO = /* @__PURE__ */ new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]), HO = y2(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function GO(e) {
  const { motionValue: t, name: s, repeatDelay: i, repeatType: r, damping: l, type: u, keyframes: d } = e;
  if (!(t?.owner?.current instanceof HTMLElement)) return false;
  const { onUpdate: m, transformTemplate: y } = t.owner.getProps();
  return HO() && s && (K2.has(s) || IO.has(s) && UO(d)) && (s !== "transform" || !y) && !m && !i && r !== "mirror" && l !== 0 && u !== "inertia";
}
const FO = 40;
class qO extends Vp {
  constructor({ autoplay: t = true, delay: s = 0, type: i = "keyframes", repeat: r = 0, repeatDelay: l = 0, repeatType: u = "loop", keyframes: d, name: f, motionValue: m, element: y, ...v }) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Zt.now();
    const b = { autoplay: t, delay: s, type: i, repeat: r, repeatDelay: l, repeatType: u, name: f, motionValue: m, element: y, ...v }, x = y?.KeyframeResolver || Lp;
    this.keyframeResolver = new x(d, (T, S, C) => this.onKeyframesResolved(T, S, b, !C), f, m, y), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(t, s, i, r) {
    this.keyframeResolver = void 0;
    const { name: l, type: u, velocity: d, delay: f, isHandoff: m, onUpdate: y } = i;
    this.resolvedAt = Zt.now();
    let v = true;
    zO(t, l, u, d) || (v = false, (Ci.instantAnimations || !f) && y?.(Lu(t, i, s)), t[0] = t[t.length - 1], xm(i), i.repeat = 0);
    const x = { startTime: r ? this.resolvedAt ? this.resolvedAt - this.createdAt > FO ? this.resolvedAt : this.createdAt : this.createdAt : void 0, finalKeyframe: s, ...i, keyframes: t }, T = v && !m && GO(x), S = x.motionValue?.owner?.current;
    let C;
    if (T) try {
      C = new VO({ ...x, element: S });
    } catch {
      C = new $o(x);
    }
    else C = new $o(x);
    C.finished.then(() => {
      this.notifyFinished();
    }).catch(ln), this.pendingTimeline && (this.stopTimeline = C.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = C;
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, s) {
    return this.finished.finally(t).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), jO()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function Q2(e, t, s, i = 0, r = 1) {
  const l = Array.from(e).sort((m, y) => m.sortNodePosition(y)).indexOf(t), u = e.size, d = (u - 1) * i;
  return typeof s == "function" ? s(l, u) : r === 1 ? l * i : d - l * i;
}
const $O = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function YO(e) {
  const t = $O.exec(e);
  if (!t) return [,];
  const [, s, i, r] = t;
  return [`--${s ?? i}`, r];
}
function W2(e, t, s = 1) {
  const [i, r] = YO(e);
  if (!i) return;
  const l = window.getComputedStyle(t).getPropertyValue(i);
  if (l) {
    const u = l.trim();
    return m2(u) ? parseFloat(u) : u;
  }
  return Mp(r) ? W2(r, t, s + 1) : r;
}
const XO = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, ZO = (e) => ({ type: "spring", stiffness: 550, damping: e === 0 ? 2 * Math.sqrt(550) : 30, restSpeed: 10 }), KO = { type: "keyframes", duration: 0.8 }, QO = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, WO = (e, { keyframes: t }) => t.length > 2 ? KO : Sr.has(e) ? e.startsWith("scale") ? ZO(t[1]) : XO : QO;
function J2(e, t) {
  if (e?.inherit && t) {
    const { inherit: s, ...i } = e;
    return { ...t, ...i };
  }
  return e;
}
function Up(e, t) {
  const s = e?.[t] ?? e?.default ?? e;
  return s !== e ? J2(s, e) : s;
}
const JO = /* @__PURE__ */ new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]);
function e3(e) {
  for (const t in e) if (!JO.has(t)) return true;
  return false;
}
const Ip = (e, t, s, i = {}, r, l) => (u) => {
  const d = Up(i, e) || {}, f = d.delay || i.delay || 0;
  let { elapsed: m = 0 } = i;
  m = m - Sn(f);
  const y = { keyframes: Array.isArray(s) ? s : [null, s], ease: "easeOut", velocity: t.getVelocity(), ...d, delay: -m, onUpdate: (b) => {
    t.set(b), d.onUpdate && d.onUpdate(b);
  }, onComplete: () => {
    u(), d.onComplete && d.onComplete();
  }, name: e, motionValue: t, element: l ? void 0 : r };
  e3(d) || Object.assign(y, WO(e, y)), y.duration && (y.duration = Sn(y.duration)), y.repeatDelay && (y.repeatDelay = Sn(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let v = false;
  if ((y.type === false || y.duration === 0 && !y.repeatDelay) && (xm(y), y.delay === 0 && (v = true)), (Ci.instantAnimations || Ci.skipAnimations || r?.shouldSkipAnimations) && (v = true, xm(y), y.delay = 0), y.allowFlatten = !d.type && !d.ease, v && !l && t.get() !== void 0) {
    const b = Lu(y.keyframes, d);
    if (b !== void 0) {
      Ge.update(() => {
        y.onUpdate(b), y.onComplete();
      });
      return;
    }
  }
  return d.isSync ? new $o(y) : new qO(y);
};
function ub(e) {
  const t = [{}, {}];
  return e?.values.forEach((s, i) => {
    t[0][i] = s.get(), t[1][i] = s.getVelocity();
  }), t;
}
function Hp(e, t, s, i) {
  if (typeof t == "function") {
    const [r, l] = ub(i);
    t = t(s !== void 0 ? s : e.custom, r, l);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [r, l] = ub(i);
    t = t(s !== void 0 ? s : e.custom, r, l);
  }
  return t;
}
function ir(e, t, s) {
  const i = e.getProps();
  return Hp(i, t, s !== void 0 ? s : i.custom, e);
}
const eT = /* @__PURE__ */ new Set(["width", "height", "top", "left", "right", "bottom", ...wr]), db = 30, t3 = (e) => !isNaN(parseFloat(e)), Po = { current: void 0 };
class n3 {
  constructor(t, s = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (i) => {
      const r = Zt.now();
      if (this.updatedAt !== r && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(i), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) for (const l of this.dependents) l.dirty();
    }, this.hasAnimated = false, this.setCurrent(t), this.owner = s.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = Zt.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = t3(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, s) {
    this.events[t] || (this.events[t] = new Ap());
    const i = this.events[t].add(s);
    return t === "change" ? () => {
      i(), Ge.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : i;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, s) {
    this.passiveEffect = t, this.stopPassiveEffect = s;
  }
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, s, i) {
    this.set(s), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - i;
  }
  jump(t, s = true) {
    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, s && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(t) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(t);
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
  }
  get() {
    return Po.current && Po.current.push(this), this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = Zt.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > db) return 0;
    const s = Math.min(this.updatedAt - this.prevUpdatedAt, db);
    return Np(parseFloat(this.current) - parseFloat(this.prevFrameValue), s);
  }
  start(t) {
    return this.stop(), new Promise((s) => {
      this.hasAnimated = true, this.animation = t(s), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function $n(e, t) {
  return new n3(e, t);
}
const bm = (e) => Array.isArray(e);
function s3(e, t, s) {
  e.hasValue(t) ? e.getValue(t).set(s) : e.addValue(t, $n(s));
}
function i3(e) {
  return bm(e) ? e[e.length - 1] || 0 : e;
}
function a3(e, t) {
  const s = ir(e, t);
  let { transitionEnd: i = {}, transition: r = {}, ...l } = s || {};
  l = { ...l, ...i };
  for (const u in l) {
    const d = i3(l[u]);
    s3(e, u, d);
  }
}
const Dt = (e) => !!(e && e.getVelocity);
function r3(e) {
  return !!(Dt(e) && e.add);
}
function wm(e, t) {
  const s = e.getValue("willChange");
  if (r3(s)) return s.add(t);
  if (!s && Ci.WillChange) {
    const i = new Ci.WillChange("auto");
    e.addValue("willChange", i), i.add(t);
  }
}
function Gp(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const o3 = "framerAppearId", tT = "data-" + Gp(o3);
function nT(e) {
  return e.props[tT];
}
function l3({ protectedKeys: e, needsAnimating: t }, s) {
  const i = e.hasOwnProperty(s) && t[s] !== true;
  return t[s] = false, i;
}
function sT(e, t, { delay: s = 0, transitionOverride: i, type: r } = {}) {
  let { transition: l, transitionEnd: u, ...d } = t;
  const f = e.getDefaultTransition();
  l = l ? J2(l, f) : f;
  const m = l?.reduceMotion;
  i && (l = i);
  const y = [], v = r && e.animationState && e.animationState.getState()[r];
  for (const b in d) {
    const x = e.getValue(b, e.latestValues[b] ?? null), T = d[b];
    if (T === void 0 || v && l3(v, b)) continue;
    const S = { delay: s, ...Up(l || {}, b) }, C = x.get();
    if (C !== void 0 && !x.isAnimating() && !Array.isArray(T) && T === C && !S.velocity) {
      Ge.update(() => x.set(T));
      continue;
    }
    let _ = false;
    if (window.MotionHandoffAnimation) {
      const P = nT(e);
      if (P) {
        const O = window.MotionHandoffAnimation(P, b, Ge);
        O !== null && (S.startTime = O, _ = true);
      }
    }
    wm(e, b);
    const M = m ?? e.shouldReduceMotion;
    x.start(Ip(b, x, T, M && eT.has(b) ? { type: false } : S, e, _));
    const j = x.animation;
    j && y.push(j);
  }
  if (u) {
    const b = () => Ge.update(() => {
      u && a3(e, u);
    });
    y.length ? Promise.all(y).then(b) : b();
  }
  return y;
}
function Sm(e, t, s = {}) {
  const i = ir(e, t, s.type === "exit" ? e.presenceContext?.custom : void 0);
  let { transition: r = e.getDefaultTransition() || {} } = i || {};
  s.transitionOverride && (r = s.transitionOverride);
  const l = i ? () => Promise.all(sT(e, i, s)) : () => Promise.resolve(), u = e.variantChildren && e.variantChildren.size ? (f = 0) => {
    const { delayChildren: m = 0, staggerChildren: y, staggerDirection: v } = r;
    return c3(e, t, f, m, y, v, s);
  } : () => Promise.resolve(), { when: d } = r;
  if (d) {
    const [f, m] = d === "beforeChildren" ? [l, u] : [u, l];
    return f().then(() => m());
  } else return Promise.all([l(), u(s.delay)]);
}
function c3(e, t, s = 0, i = 0, r = 0, l = 1, u) {
  const d = [];
  for (const f of e.variantChildren) f.notify("AnimationStart", t), d.push(Sm(f, t, { ...u, delay: s + (typeof i == "function" ? 0 : i) + Q2(e.variantChildren, f, i, r, l) }).then(() => f.notify("AnimationComplete", t)));
  return Promise.all(d);
}
function u3(e, t, s = {}) {
  e.notify("AnimationStart", t);
  let i;
  if (Array.isArray(t)) {
    const r = t.map((l) => Sm(e, l, s));
    i = Promise.all(r);
  } else if (typeof t == "string") i = Sm(e, t, s);
  else {
    const r = typeof t == "function" ? ir(e, t, s.custom) : t;
    i = Promise.all(sT(e, r, s));
  }
  return i.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const d3 = { test: (e) => e === "auto", parse: (e) => e }, iT = (e) => (t) => t.test(e), aT = [br, be, ds, fi, U4, B4, d3], fb = (e) => aT.find(iT(e));
function f3(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || g2(e) : true;
}
const h3 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function m3(e) {
  const [t, s] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [i] = s.match(kp) || [];
  if (!i) return e;
  const r = s.replace(i, "");
  let l = h3.has(t) ? 1 : 0;
  return i !== s && (l *= 100), t + "(" + l + r + ")";
}
const p3 = /\b([a-z-]*)\(.*?\)/gu, Tm = { ...Yn, getAnimatableNone: (e) => {
  const t = e.match(p3);
  return t ? t.map(m3).join(" ") : e;
} }, Cm = { ...Yn, getAnimatableNone: (e) => {
  const t = Yn.parse(e);
  return Yn.createTransformer(e)(t.map((i) => typeof i == "number" ? 0 : typeof i == "object" ? { ...i, alpha: 1 } : i));
} }, hb = { ...br, transform: Math.round }, g3 = { rotate: fi, rotateX: fi, rotateY: fi, rotateZ: fi, scale: Rc, scaleX: Rc, scaleY: Rc, scaleZ: Rc, skew: fi, skewX: fi, skewY: fi, distance: be, translateX: be, translateY: be, translateZ: be, x: be, y: be, z: be, perspective: be, transformPerspective: be, opacity: qo, originX: Jx, originY: Jx, originZ: be }, Fp = { borderWidth: be, borderTopWidth: be, borderRightWidth: be, borderBottomWidth: be, borderLeftWidth: be, borderRadius: be, borderTopLeftRadius: be, borderTopRightRadius: be, borderBottomRightRadius: be, borderBottomLeftRadius: be, width: be, maxWidth: be, height: be, maxHeight: be, top: be, right: be, bottom: be, left: be, inset: be, insetBlock: be, insetBlockStart: be, insetBlockEnd: be, insetInline: be, insetInlineStart: be, insetInlineEnd: be, padding: be, paddingTop: be, paddingRight: be, paddingBottom: be, paddingLeft: be, paddingBlock: be, paddingBlockStart: be, paddingBlockEnd: be, paddingInline: be, paddingInlineStart: be, paddingInlineEnd: be, margin: be, marginTop: be, marginRight: be, marginBottom: be, marginLeft: be, marginBlock: be, marginBlockStart: be, marginBlockEnd: be, marginInline: be, marginInlineStart: be, marginInlineEnd: be, fontSize: be, backgroundPositionX: be, backgroundPositionY: be, ...g3, zIndex: hb, fillOpacity: qo, strokeOpacity: qo, numOctaves: hb }, y3 = { ...Fp, color: bt, backgroundColor: bt, outlineColor: bt, fill: bt, stroke: bt, borderColor: bt, borderTopColor: bt, borderRightColor: bt, borderBottomColor: bt, borderLeftColor: bt, filter: Tm, WebkitFilter: Tm, mask: Cm, WebkitMask: Cm }, rT = (e) => y3[e], v3 = /* @__PURE__ */ new Set([Tm, Cm]);
function oT(e, t) {
  let s = rT(e);
  return v3.has(s) || (s = Yn), s.getAnimatableNone ? s.getAnimatableNone(t) : void 0;
}
const x3 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function b3(e, t, s) {
  let i = 0, r;
  for (; i < e.length && !r; ) {
    const l = e[i];
    typeof l == "string" && !x3.has(l) && ur(l).values.length && (r = e[i]), i++;
  }
  if (r && s) for (const l of t) e[l] = oT(s, r);
}
class w3 extends Lp {
  constructor(t, s, i, r, l) {
    super(t, s, i, r, l, true);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: s, name: i } = this;
    if (!s || !s.current) return;
    super.readKeyframes();
    for (let y = 0; y < t.length; y++) {
      let v = t[y];
      if (typeof v == "string" && (v = v.trim(), Mp(v))) {
        const b = W2(v, s.current);
        b !== void 0 && (t[y] = b), y === t.length - 1 && (this.finalKeyframe = v);
      }
    }
    if (this.resolveNoneKeyframes(), !eT.has(i) || t.length !== 2) return;
    const [r, l] = t, u = fb(r), d = fb(l), f = Wx(r), m = Wx(l);
    if (f !== m && pi[i]) {
      this.needsMeasurement = true;
      return;
    }
    if (u !== d) if (ob(u) && ob(d)) for (let y = 0; y < t.length; y++) {
      const v = t[y];
      typeof v == "string" && (t[y] = parseFloat(v));
    }
    else pi[i] && (this.needsMeasurement = true);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: s } = this, i = [];
    for (let r = 0; r < t.length; r++) (t[r] === null || f3(t[r])) && i.push(r);
    i.length && b3(t, i, s);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: s, name: i } = this;
    if (!t || !t.current) return;
    i === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = pi[i](t.measureViewportBox(), window.getComputedStyle(t.current)), s[0] = this.measuredOrigin;
    const r = s[s.length - 1];
    r !== void 0 && t.getValue(i, r).jump(r, false);
  }
  measureEndState() {
    const { element: t, name: s, unresolvedKeyframes: i } = this;
    if (!t || !t.current) return;
    const r = t.getValue(s);
    r && r.jump(this.measuredOrigin, false);
    const l = i.length - 1, u = i[l];
    i[l] = pi[s](t.measureViewportBox(), window.getComputedStyle(t.current)), u !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = u), this.removedTransforms?.length && this.removedTransforms.forEach(([d, f]) => {
      t.getValue(d).set(f);
    }), this.resolveNoneKeyframes();
  }
}
function lT(e, t, s) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    const r = document.querySelectorAll(e);
    return r ? Array.from(r) : [];
  }
  return Array.from(e).filter((i) => i != null);
}
const cT = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function uT(e) {
  return p2(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
const { schedule: qp } = _2(queueMicrotask, false), In = { x: false, y: false };
function dT() {
  return In.x || In.y;
}
function S3(e) {
  return e === "x" || e === "y" ? In[e] ? null : (In[e] = true, () => {
    In[e] = false;
  }) : In.x || In.y ? null : (In.x = In.y = true, () => {
    In.x = In.y = false;
  });
}
function fT(e, t) {
  const s = lT(e), i = new AbortController(), r = { passive: true, ...t, signal: i.signal };
  return [s, r, () => i.abort()];
}
function T3(e) {
  return !(e.pointerType === "touch" || dT());
}
function C3(e, t, s = {}) {
  const [i, r, l] = fT(e, s);
  return i.forEach((u) => {
    let d = false, f = false, m;
    const y = () => {
      u.removeEventListener("pointerleave", T);
    }, v = (C) => {
      m && (m(C), m = void 0), y();
    }, b = (C) => {
      d = false, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), f && (f = false, v(C));
    }, x = () => {
      d = true, window.addEventListener("pointerup", b, r), window.addEventListener("pointercancel", b, r);
    }, T = (C) => {
      if (C.pointerType !== "touch") {
        if (d) {
          f = true;
          return;
        }
        v(C);
      }
    }, S = (C) => {
      if (!T3(C)) return;
      f = false;
      const _ = t(u, C);
      typeof _ == "function" && (m = _, u.addEventListener("pointerleave", T, r));
    };
    u.addEventListener("pointerenter", S, r), u.addEventListener("pointerdown", x, r);
  }), l;
}
const hT = (e, t) => t ? e === t ? true : hT(e, t.parentElement) : false, $p = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== false, E3 = /* @__PURE__ */ new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function A3(e) {
  return E3.has(e.tagName) || e.isContentEditable === true;
}
const N3 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function _3(e) {
  return N3.has(e.tagName) || e.isContentEditable === true;
}
const Hc = /* @__PURE__ */ new WeakSet();
function mb(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function Ch(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: true, bubbles: true }));
}
const j3 = (e, t) => {
  const s = e.currentTarget;
  if (!s) return;
  const i = mb(() => {
    if (Hc.has(s)) return;
    Ch(s, "down");
    const r = mb(() => {
      Ch(s, "up");
    }), l = () => Ch(s, "cancel");
    s.addEventListener("keyup", r, t), s.addEventListener("blur", l, t);
  });
  s.addEventListener("keydown", i, t), s.addEventListener("blur", () => s.removeEventListener("keydown", i), t);
};
function pb(e) {
  return $p(e) && !dT();
}
const gb = /* @__PURE__ */ new WeakSet();
function M3(e, t, s = {}) {
  const [i, r, l] = fT(e, s), u = (d) => {
    const f = d.currentTarget;
    if (!pb(d) || gb.has(d)) return;
    Hc.add(f), s.stopPropagation && gb.add(d);
    const m = t(f, d), y = (x, T) => {
      window.removeEventListener("pointerup", v), window.removeEventListener("pointercancel", b), Hc.has(f) && Hc.delete(f), pb(x) && typeof m == "function" && m(x, { success: T });
    }, v = (x) => {
      y(x, f === window || f === document || s.useGlobalTarget || hT(f, x.target));
    }, b = (x) => {
      y(x, false);
    };
    window.addEventListener("pointerup", v, r), window.addEventListener("pointercancel", b, r);
  };
  return i.forEach((d) => {
    (s.useGlobalTarget ? window : d).addEventListener("pointerdown", u, r), uT(d) && (d.addEventListener("focus", (m) => j3(m, r)), !A3(d) && !d.hasAttribute("tabindex") && (d.tabIndex = 0));
  }), l;
}
function Yp(e) {
  return p2(e) && "ownerSVGElement" in e;
}
const Gc = /* @__PURE__ */ new WeakMap();
let Fc;
const mT = (e, t, s) => (i, r) => r && r[0] ? r[0][e + "Size"] : Yp(i) && "getBBox" in i ? i.getBBox()[t] : i[s], k3 = mT("inline", "width", "offsetWidth"), O3 = mT("block", "height", "offsetHeight");
function R3({ target: e, borderBoxSize: t }) {
  Gc.get(e)?.forEach((s) => {
    s(e, { get width() {
      return k3(e, t);
    }, get height() {
      return O3(e, t);
    } });
  });
}
function D3(e) {
  e.forEach(R3);
}
function P3() {
  typeof ResizeObserver > "u" || (Fc = new ResizeObserver(D3));
}
function V3(e, t) {
  Fc || P3();
  const s = lT(e);
  return s.forEach((i) => {
    let r = Gc.get(i);
    r || (r = /* @__PURE__ */ new Set(), Gc.set(i, r)), r.add(t), Fc?.observe(i);
  }), () => {
    s.forEach((i) => {
      const r = Gc.get(i);
      r?.delete(t), r?.size || Fc?.unobserve(i);
    });
  };
}
const qc = /* @__PURE__ */ new Set();
let er;
function L3() {
  er = () => {
    const e = { get width() {
      return window.innerWidth;
    }, get height() {
      return window.innerHeight;
    } };
    qc.forEach((t) => t(e));
  }, window.addEventListener("resize", er);
}
function z3(e) {
  return qc.add(e), er || L3(), () => {
    qc.delete(e), !qc.size && typeof er == "function" && (window.removeEventListener("resize", er), er = void 0);
  };
}
function Em(e, t) {
  return typeof e == "function" ? z3(e) : V3(e, t);
}
function pT(e, t) {
  let s;
  const i = () => {
    const { currentTime: r } = t, u = (r === null ? 0 : r.value) / 100;
    s !== u && e(u), s = u;
  };
  return Ge.preUpdate(i, true), () => Pn(i);
}
function B3(e) {
  return Yp(e) && e.tagName === "svg";
}
function U3(...e) {
  const t = !Array.isArray(e[0]), s = t ? 0 : -1, i = e[0 + s], r = e[1 + s], l = e[2 + s], u = e[3 + s], d = Pp(r, l, u);
  return t ? d(i) : d;
}
function I3(e, t, s = {}) {
  const i = e.get();
  let r = null, l = i, u;
  const d = typeof i == "string" ? i.replace(/[\d.-]/g, "") : void 0, f = () => {
    r && (r.stop(), r = null), e.animation = void 0;
  }, m = () => {
    const v = yb(e.get()), b = yb(l);
    if (v === b) {
      f();
      return;
    }
    const x = r ? r.getGeneratorVelocity() : e.getVelocity();
    f(), r = new $o({ keyframes: [v, b], velocity: x, type: "spring", restDelta: 1e-3, restSpeed: 0.01, ...s, onUpdate: u });
  }, y = () => {
    m(), e.animation = r ?? void 0, e.events.animationStart?.notify(), r?.then(() => {
      e.animation = void 0, e.events.animationComplete?.notify();
    });
  };
  if (e.attach((v, b) => {
    l = v, u = (x) => b(Eh(x, d)), Ge.postRender(y);
  }, f), Dt(t)) {
    let v = s.skipInitialAnimation === true;
    const b = t.on("change", (T) => {
      v ? (v = false, e.jump(Eh(T, d), false)) : e.set(Eh(T, d));
    }), x = e.on("destroy", b);
    return () => {
      b(), x();
    };
  }
  return f;
}
function Eh(e, t) {
  return t ? e + t : e;
}
function yb(e) {
  return typeof e == "number" ? e : parseFloat(e);
}
const H3 = [...aT, bt, Yn], G3 = (e) => H3.find(iT(e)), vb = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), tr = () => ({ x: vb(), y: vb() }), xb = () => ({ min: 0, max: 0 }), Nt = () => ({ x: xb(), y: xb() }), F3 = /* @__PURE__ */ new WeakMap();
function zu(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function Yo(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Xp = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], Zp = ["initial", ...Xp];
function Bu(e) {
  return zu(e.animate) || Zp.some((t) => Yo(e[t]));
}
function gT(e) {
  return !!(Bu(e) || e.variants);
}
function q3(e, t, s) {
  for (const i in t) {
    const r = t[i], l = s[i];
    if (Dt(r)) e.addValue(i, r);
    else if (Dt(l)) e.addValue(i, $n(r, { owner: e }));
    else if (l !== r) if (e.hasValue(i)) {
      const u = e.getValue(i);
      u.liveStyle === true ? u.jump(r) : u.hasAnimated || u.set(r);
    } else {
      const u = e.getStaticValue(i);
      e.addValue(i, $n(u !== void 0 ? u : r, { owner: e }));
    }
  }
  for (const i in s) t[i] === void 0 && e.removeValue(i);
  return t;
}
const Am = { current: null }, yT = { current: false }, $3 = typeof window < "u";
function Y3() {
  if (yT.current = true, !!$3) if (window.matchMedia) {
    const e = window.matchMedia("(prefers-reduced-motion)"), t = () => Am.current = e.matches;
    e.addEventListener("change", t), t();
  } else Am.current = false;
}
const bb = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let ou = {};
function vT(e) {
  ou = e;
}
function X3() {
  return ou;
}
class Z3 {
  scrapeMotionValuesFromProps(t, s, i) {
    return {};
  }
  constructor({ parent: t, props: s, presenceContext: i, reducedMotionConfig: r, skipAnimations: l, blockInitialAnimation: u, visualState: d }, f = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = false, this.isControllingVariants = false, this.shouldReduceMotion = null, this.shouldSkipAnimations = false, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Lp, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = false, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const x = Zt.now();
      this.renderScheduledAt < x && (this.renderScheduledAt = x, Ge.render(this.render, false, true));
    };
    const { latestValues: m, renderState: y } = d;
    this.latestValues = m, this.baseTarget = { ...m }, this.initialValues = s.initial ? { ...m } : {}, this.renderState = y, this.parent = t, this.props = s, this.presenceContext = i, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = r, this.skipAnimationsConfig = l, this.options = f, this.blockInitialAnimation = !!u, this.isControllingVariants = Bu(s), this.isVariantNode = gT(s), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: v, ...b } = this.scrapeMotionValuesFromProps(s, {}, this);
    for (const x in b) {
      const T = b[x];
      m[x] !== void 0 && Dt(T) && T.set(m[x]);
    }
  }
  mount(t) {
    if (this.hasBeenMounted) for (const s in this.initialValues) this.values.get(s)?.jump(this.initialValues[s]), this.latestValues[s] = this.initialValues[s];
    this.current = t, F3.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, i) => this.bindToMotionValue(i, s)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = false : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = true : (yT.current || Y3(), this.shouldReduceMotion = Am.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? false, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = true;
  }
  unmount() {
    this.projection && this.projection.unmount(), Pn(this.notifyUpdate), Pn(this.render), this.valueSubscriptions.forEach((t) => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const s = this.features[t];
      s && (s.unmount(), s.isMounted = false);
    }
    this.current = null;
  }
  addChild(t) {
    this.children.add(t), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(t);
  }
  removeChild(t) {
    this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t);
  }
  bindToMotionValue(t, s) {
    if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), s.accelerate && K2.has(t) && this.current instanceof HTMLElement) {
      const { factory: u, keyframes: d, times: f, ease: m, duration: y } = s.accelerate, v = new X2({ element: this.current, name: t, keyframes: d, times: f, ease: m, duration: Sn(y) }), b = u(v);
      this.valueSubscriptions.set(t, () => {
        b(), v.cancel();
      });
      return;
    }
    const i = Sr.has(t);
    i && this.onBindTransform && this.onBindTransform();
    const r = s.on("change", (u) => {
      this.latestValues[t] = u, this.props.onUpdate && Ge.preRender(this.notifyUpdate), i && this.projection && (this.projection.isTransformDirty = true), this.scheduleRender();
    });
    let l;
    typeof window < "u" && window.MotionCheckAppearSync && (l = window.MotionCheckAppearSync(this, t, s)), this.valueSubscriptions.set(t, () => {
      r(), l && l(), s.owner && s.stop();
    });
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in ou) {
      const s = ou[t];
      if (!s) continue;
      const { isEnabled: i, Feature: r } = s;
      if (!this.features[t] && r && i(this.props) && (this.features[t] = new r(this)), this.features[t]) {
        const l = this.features[t];
        l.isMounted ? l.update() : (l.mount(), l.isMounted = true);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Nt();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, s) {
    this.latestValues[t] = s;
  }
  update(t, s) {
    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = s;
    for (let i = 0; i < bb.length; i++) {
      const r = bb[i];
      this.propEventSubscriptions[r] && (this.propEventSubscriptions[r](), delete this.propEventSubscriptions[r]);
      const l = "on" + r, u = t[l];
      u && (this.propEventSubscriptions[r] = this.on(r, u));
    }
    this.prevMotionValues = q3(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  addVariantChild(t) {
    const s = this.getClosestVariantNode();
    if (s) return s.variantChildren && s.variantChildren.add(t), () => s.variantChildren.delete(t);
  }
  addValue(t, s) {
    const i = this.values.get(t);
    s !== i && (i && this.removeValue(t), this.bindToMotionValue(t, s), this.values.set(t, s), this.latestValues[t] = s.get());
  }
  removeValue(t) {
    this.values.delete(t);
    const s = this.valueSubscriptions.get(t);
    s && (s(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, s) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let i = this.values.get(t);
    return i === void 0 && s !== void 0 && (i = $n(s === null ? void 0 : s, { owner: this }), this.addValue(t, i)), i;
  }
  readValue(t, s) {
    let i = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
    return i != null && (typeof i == "string" && (m2(i) || g2(i)) ? i = parseFloat(i) : !G3(i) && Yn.test(s) && (i = oT(t, s)), this.setBaseTarget(t, Dt(i) ? i.get() : i)), Dt(i) ? i.get() : i;
  }
  setBaseTarget(t, s) {
    this.baseTarget[t] = s;
  }
  getBaseTarget(t) {
    const { initial: s } = this.props;
    let i;
    if (typeof s == "string" || typeof s == "object") {
      const l = Hp(this.props, s, this.presenceContext?.custom);
      l && (i = l[t]);
    }
    if (s && i !== void 0) return i;
    const r = this.getBaseTargetFromProps(this.props, t);
    return r !== void 0 && !Dt(r) ? r : this.initialValues[t] !== void 0 && i === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, s) {
    return this.events[t] || (this.events[t] = new Ap()), this.events[t].add(s);
  }
  notify(t, ...s) {
    this.events[t] && this.events[t].notify(...s);
  }
  scheduleRenderMicrotask() {
    qp.render(this.render);
  }
}
class xT extends Z3 {
  constructor() {
    super(...arguments), this.KeyframeResolver = w3;
  }
  sortInstanceNodePosition(t, s) {
    return t.compareDocumentPosition(s) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, s) {
    const i = t.style;
    return i ? i[s] : void 0;
  }
  removeValueFromRenderState(t, { vars: s, style: i }) {
    delete s[t], delete i[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    Dt(t) && (this.childSubscription = t.on("change", (s) => {
      this.current && (this.current.textContent = `${s}`);
    }));
  }
}
class ji {
  constructor(t) {
    this.isMounted = false, this.node = t;
  }
  update() {
  }
}
function bT({ top: e, left: t, right: s, bottom: i }) {
  return { x: { min: t, max: s }, y: { min: e, max: i } };
}
function K3({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function Q3(e, t) {
  if (!t) return e;
  const s = t({ x: e.left, y: e.top }), i = t({ x: e.right, y: e.bottom });
  return { top: s.y, left: s.x, bottom: i.y, right: i.x };
}
function Ah(e) {
  return e === void 0 || e === 1;
}
function Nm({ scale: e, scaleX: t, scaleY: s }) {
  return !Ah(e) || !Ah(t) || !Ah(s);
}
function Ki(e) {
  return Nm(e) || wT(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function wT(e) {
  return wb(e.x) || wb(e.y);
}
function wb(e) {
  return e && e !== "0%";
}
function lu(e, t, s) {
  const i = e - s, r = t * i;
  return s + r;
}
function Sb(e, t, s, i, r) {
  return r !== void 0 && (e = lu(e, r, i)), lu(e, s, i) + t;
}
function _m(e, t = 0, s = 1, i, r) {
  e.min = Sb(e.min, t, s, i, r), e.max = Sb(e.max, t, s, i, r);
}
function ST(e, { x: t, y: s }) {
  _m(e.x, t.translate, t.scale, t.originPoint), _m(e.y, s.translate, s.scale, s.originPoint);
}
const Tb = 0.999999999999, Cb = 1.0000000000001;
function W3(e, t, s, i = false) {
  const r = s.length;
  if (!r) return;
  t.x = t.y = 1;
  let l, u;
  for (let d = 0; d < r; d++) {
    l = s[d], u = l.projectionDelta;
    const { visualElement: f } = l.options;
    f && f.props.style && f.props.style.display === "contents" || (i && l.options.layoutScroll && l.scroll && l !== l.root && (os(e.x, -l.scroll.offset.x), os(e.y, -l.scroll.offset.y)), u && (t.x *= u.x.scale, t.y *= u.y.scale, ST(e, u)), i && Ki(l.latestValues) && $c(e, l.latestValues, l.layout?.layoutBox));
  }
  t.x < Cb && t.x > Tb && (t.x = 1), t.y < Cb && t.y > Tb && (t.y = 1);
}
function os(e, t) {
  e.min += t, e.max += t;
}
function Eb(e, t, s, i, r = 0.5) {
  const l = rt(e.min, e.max, r);
  _m(e, t, s, l, i);
}
function Ab(e, t) {
  return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function $c(e, t, s) {
  const i = s ?? e;
  Eb(e.x, Ab(t.x, i.x), t.scaleX, t.scale, t.originX), Eb(e.y, Ab(t.y, i.y), t.scaleY, t.scale, t.originY);
}
function TT(e, t) {
  return bT(Q3(e.getBoundingClientRect(), t));
}
function J3(e, t, s) {
  const i = TT(e, s), { scroll: r } = t;
  return r && (os(i.x, r.offset.x), os(i.y, r.offset.y)), i;
}
const eR = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, tR = wr.length;
function nR(e, t, s) {
  let i = "", r = true;
  for (let l = 0; l < tR; l++) {
    const u = wr[l], d = e[u];
    if (d === void 0) continue;
    let f = true;
    if (typeof d == "number") f = d === (u.startsWith("scale") ? 1 : 0);
    else {
      const m = parseFloat(d);
      f = u.startsWith("scale") ? m === 1 : m === 0;
    }
    if (!f || s) {
      const m = cT(d, Fp[u]);
      if (!f) {
        r = false;
        const y = eR[u] || u;
        i += `${y}(${m}) `;
      }
      s && (t[u] = m);
    }
  }
  return i = i.trim(), s ? i = s(t, r ? "" : i) : r && (i = "none"), i;
}
function Kp(e, t, s) {
  const { style: i, vars: r, transformOrigin: l } = e;
  let u = false, d = false;
  for (const f in t) {
    const m = t[f];
    if (Sr.has(f)) {
      u = true;
      continue;
    } else if (M2(f)) {
      r[f] = m;
      continue;
    } else {
      const y = cT(m, Fp[f]);
      f.startsWith("origin") ? (d = true, l[f] = y) : i[f] = y;
    }
  }
  if (t.transform || (u || s ? i.transform = nR(t, e.transform, s) : i.transform && (i.transform = "none")), d) {
    const { originX: f = "50%", originY: m = "50%", originZ: y = 0 } = l;
    i.transformOrigin = `${f} ${m} ${y}`;
  }
}
function CT(e, { style: t, vars: s }, i, r) {
  const l = e.style;
  let u;
  for (u in t) l[u] = t[u];
  r?.applyProjectionStyles(l, i);
  for (u in s) l.setProperty(u, s[u]);
}
function Nb(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const Ao = { correct: (e, t) => {
  if (!t.target) return e;
  if (typeof e == "string") if (be.test(e)) e = parseFloat(e);
  else return e;
  const s = Nb(e, t.target.x), i = Nb(e, t.target.y);
  return `${s}% ${i}%`;
} }, sR = { correct: (e, { treeScale: t, projectionDelta: s }) => {
  const i = e, r = Yn.parse(e);
  if (r.length > 5) return i;
  const l = Yn.createTransformer(e), u = typeof r[0] != "number" ? 1 : 0, d = s.x.scale * t.x, f = s.y.scale * t.y;
  r[0 + u] /= d, r[1 + u] /= f;
  const m = rt(d, f, 0.5);
  return typeof r[2 + u] == "number" && (r[2 + u] /= m), typeof r[3 + u] == "number" && (r[3 + u] /= m), l(r);
} }, jm = { borderRadius: { ...Ao, applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] }, borderTopLeftRadius: Ao, borderTopRightRadius: Ao, borderBottomLeftRadius: Ao, borderBottomRightRadius: Ao, boxShadow: sR };
function ET(e, { layout: t, layoutId: s }) {
  return Sr.has(e) || e.startsWith("origin") || (t || s !== void 0) && (!!jm[e] || e === "opacity");
}
function Qp(e, t, s) {
  const i = e.style, r = t?.style, l = {};
  if (!i) return l;
  for (const u in i) (Dt(i[u]) || r && Dt(r[u]) || ET(u, e) || s?.getValue(u)?.liveStyle !== void 0) && (l[u] = i[u]);
  return l;
}
function iR(e) {
  return window.getComputedStyle(e);
}
class aR extends xT {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = CT;
  }
  readValueFromInstance(t, s) {
    if (Sr.has(s)) return this.projection?.isProjecting ? mm(s) : CO(t, s);
    {
      const i = iR(t), r = (M2(s) ? i.getPropertyValue(s) : i[s]) || 0;
      return typeof r == "string" ? r.trim() : r;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: s }) {
    return TT(t, s);
  }
  build(t, s, i) {
    Kp(t, s, i.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, s, i) {
    return Qp(t, s, i);
  }
}
const rR = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, oR = { offset: "strokeDashoffset", array: "strokeDasharray" };
function lR(e, t, s = 1, i = 0, r = true) {
  e.pathLength = 1;
  const l = r ? rR : oR;
  e[l.offset] = `${-i}`, e[l.array] = `${t} ${s}`;
}
const cR = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function AT(e, { attrX: t, attrY: s, attrScale: i, pathLength: r, pathSpacing: l = 1, pathOffset: u = 0, ...d }, f, m, y) {
  if (Kp(e, d, m), f) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: v, style: b } = e;
  v.transform && (b.transform = v.transform, delete v.transform), (b.transform || v.transformOrigin) && (b.transformOrigin = v.transformOrigin ?? "50% 50%", delete v.transformOrigin), b.transform && (b.transformBox = y?.transformBox ?? "fill-box", delete v.transformBox);
  for (const x of cR) v[x] !== void 0 && (b[x] = v[x], delete v[x]);
  t !== void 0 && (v.x = t), s !== void 0 && (v.y = s), i !== void 0 && (v.scale = i), r !== void 0 && lR(v, r, l, u, false);
}
const NT = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]), _T = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function uR(e, t, s, i) {
  CT(e, t, void 0, i);
  for (const r in t.attrs) e.setAttribute(NT.has(r) ? r : Gp(r), t.attrs[r]);
}
function jT(e, t, s) {
  const i = Qp(e, t, s);
  for (const r in e) if (Dt(e[r]) || Dt(t[r])) {
    const l = wr.indexOf(r) !== -1 ? "attr" + r.charAt(0).toUpperCase() + r.substring(1) : r;
    i[l] = e[r];
  }
  return i;
}
class dR extends xT {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = false, this.measureInstanceViewportBox = Nt;
  }
  getBaseTargetFromProps(t, s) {
    return t[s];
  }
  readValueFromInstance(t, s) {
    if (Sr.has(s)) {
      const i = rT(s);
      return i && i.default || 0;
    }
    return s = NT.has(s) ? s : Gp(s), t.getAttribute(s);
  }
  scrapeMotionValuesFromProps(t, s, i) {
    return jT(t, s, i);
  }
  build(t, s, i) {
    AT(t, s, this.isSVGTag, i.transformTemplate, i.style);
  }
  renderInstance(t, s, i, r) {
    uR(t, s, i, r);
  }
  mount(t) {
    this.isSVGTag = _T(t.tagName), super.mount(t);
  }
}
const fR = Zp.length;
function MT(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const s = e.parent ? MT(e.parent) || {} : {};
    return e.props.initial !== void 0 && (s.initial = e.props.initial), s;
  }
  const t = {};
  for (let s = 0; s < fR; s++) {
    const i = Zp[s], r = e.props[i];
    (Yo(r) || r === false) && (t[i] = r);
  }
  return t;
}
function kT(e, t) {
  if (!Array.isArray(t)) return false;
  const s = t.length;
  if (s !== e.length) return false;
  for (let i = 0; i < s; i++) if (t[i] !== e[i]) return false;
  return true;
}
const hR = [...Xp].reverse(), mR = Xp.length;
function pR(e) {
  return (t) => Promise.all(t.map(({ animation: s, options: i }) => u3(e, s, i)));
}
function gR(e) {
  let t = pR(e), s = _b(), i = true, r = false;
  const l = (m) => (y, v) => {
    const b = ir(e, v, m === "exit" ? e.presenceContext?.custom : void 0);
    if (b) {
      const { transition: x, transitionEnd: T, ...S } = b;
      y = { ...y, ...S, ...T };
    }
    return y;
  };
  function u(m) {
    t = m(e);
  }
  function d(m) {
    const { props: y } = e, v = MT(e.parent) || {}, b = [], x = /* @__PURE__ */ new Set();
    let T = {}, S = 1 / 0;
    for (let _ = 0; _ < mR; _++) {
      const M = hR[_], j = s[M], P = y[M] !== void 0 ? y[M] : v[M], O = Yo(P), B = M === m ? j.isActive : null;
      B === false && (S = _);
      let H = P === v[M] && P !== y[M] && O;
      if (H && (i || r) && e.manuallyAnimateOnMount && (H = false), j.protectedKeys = { ...T }, !j.isActive && B === null || !P && !j.prevProp || zu(P) || typeof P == "boolean") continue;
      if (M === "exit" && j.isActive && B !== true) {
        j.prevResolvedValues && (T = { ...T, ...j.prevResolvedValues });
        continue;
      }
      const k = yR(j.prevProp, P);
      let J = k || M === m && j.isActive && !H && O || _ > S && O, G = false;
      const K = Array.isArray(P) ? P : [P];
      let Q = K.reduce(l(M), {});
      B === false && (Q = {});
      const { prevResolvedValues: ae = {} } = j, W = { ...ae, ...Q }, re = (L) => {
        J = true, x.has(L) && (G = true, x.delete(L)), j.needsAnimating[L] = true;
        const te = e.getValue(L);
        te && (te.liveStyle = false);
      };
      for (const L in W) {
        const te = Q[L], N = ae[L];
        if (T.hasOwnProperty(L)) continue;
        let ee = false;
        bm(te) && bm(N) ? ee = !kT(te, N) : ee = te !== N, ee ? te != null ? re(L) : x.add(L) : te !== void 0 && x.has(L) ? re(L) : j.protectedKeys[L] = true;
      }
      j.prevProp = P, j.prevResolvedValues = Q, j.isActive && (T = { ...T, ...Q }), (i || r) && e.blockInitialAnimation && (J = false);
      const V = H && k;
      J && (!V || G) && b.push(...K.map((L) => {
        const te = { type: M };
        if (typeof L == "string" && (i || r) && !V && e.manuallyAnimateOnMount && e.parent) {
          const { parent: N } = e, ee = ir(N, L);
          if (N.enteringChildren && ee) {
            const { delayChildren: de } = ee.transition || {};
            te.delay = Q2(N.enteringChildren, e, de);
          }
        }
        return { animation: L, options: te };
      }));
    }
    if (x.size) {
      const _ = {};
      if (typeof y.initial != "boolean") {
        const M = ir(e, Array.isArray(y.initial) ? y.initial[0] : y.initial);
        M && M.transition && (_.transition = M.transition);
      }
      x.forEach((M) => {
        const j = e.getBaseTarget(M), P = e.getValue(M);
        P && (P.liveStyle = true), _[M] = j ?? null;
      }), b.push({ animation: _ });
    }
    let C = !!b.length;
    return i && (y.initial === false || y.initial === y.animate) && !e.manuallyAnimateOnMount && (C = false), i = false, r = false, C ? t(b) : Promise.resolve();
  }
  function f(m, y) {
    if (s[m].isActive === y) return Promise.resolve();
    e.variantChildren?.forEach((b) => b.animationState?.setActive(m, y)), s[m].isActive = y;
    const v = d(m);
    for (const b in s) s[b].protectedKeys = {};
    return v;
  }
  return { animateChanges: d, setActive: f, setAnimateFunction: u, getState: () => s, reset: () => {
    s = _b(), r = true;
  } };
}
function yR(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !kT(t, e) : false;
}
function Zi(e = false) {
  return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
}
function _b() {
  return { animate: Zi(true), whileInView: Zi(), whileHover: Zi(), whileTap: Zi(), whileDrag: Zi(), whileFocus: Zi(), exit: Zi() };
}
function Mm(e, t) {
  e.min = t.min, e.max = t.max;
}
function Un(e, t) {
  Mm(e.x, t.x), Mm(e.y, t.y);
}
function jb(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
const OT = 1e-4, vR = 1 - OT, xR = 1 + OT, RT = 0.01, bR = 0 - RT, wR = 0 + RT;
function Kt(e) {
  return e.max - e.min;
}
function SR(e, t, s) {
  return Math.abs(e - t) <= s;
}
function Mb(e, t, s, i = 0.5) {
  e.origin = i, e.originPoint = rt(t.min, t.max, e.origin), e.scale = Kt(s) / Kt(t), e.translate = rt(s.min, s.max, e.origin) - e.originPoint, (e.scale >= vR && e.scale <= xR || isNaN(e.scale)) && (e.scale = 1), (e.translate >= bR && e.translate <= wR || isNaN(e.translate)) && (e.translate = 0);
}
function Vo(e, t, s, i) {
  Mb(e.x, t.x, s.x, i ? i.originX : void 0), Mb(e.y, t.y, s.y, i ? i.originY : void 0);
}
function kb(e, t, s, i = 0) {
  const r = i ? rt(s.min, s.max, i) : s.min;
  e.min = r + t.min, e.max = e.min + Kt(t);
}
function TR(e, t, s, i) {
  kb(e.x, t.x, s.x, i?.x), kb(e.y, t.y, s.y, i?.y);
}
function Ob(e, t, s, i = 0) {
  const r = i ? rt(s.min, s.max, i) : s.min;
  e.min = t.min - r, e.max = e.min + Kt(t);
}
function cu(e, t, s, i) {
  Ob(e.x, t.x, s.x, i?.x), Ob(e.y, t.y, s.y, i?.y);
}
function Rb(e, t, s, i, r) {
  return e -= t, e = lu(e, 1 / s, i), r !== void 0 && (e = lu(e, 1 / r, i)), e;
}
function CR(e, t = 0, s = 1, i = 0.5, r, l = e, u = e) {
  if (ds.test(t) && (t = parseFloat(t), t = rt(u.min, u.max, t / 100) - u.min), typeof t != "number") return;
  let d = rt(l.min, l.max, i);
  e === l && (d -= t), e.min = Rb(e.min, t, s, d, r), e.max = Rb(e.max, t, s, d, r);
}
function Db(e, t, [s, i, r], l, u) {
  CR(e, t[s], t[i], t[r], t.scale, l, u);
}
const ER = ["x", "scaleX", "originX"], AR = ["y", "scaleY", "originY"];
function Pb(e, t, s, i) {
  Db(e.x, t, ER, s ? s.x : void 0, i ? i.x : void 0), Db(e.y, t, AR, s ? s.y : void 0, i ? i.y : void 0);
}
function Vb(e) {
  return e.translate === 0 && e.scale === 1;
}
function DT(e) {
  return Vb(e.x) && Vb(e.y);
}
function Lb(e, t) {
  return e.min === t.min && e.max === t.max;
}
function NR(e, t) {
  return Lb(e.x, t.x) && Lb(e.y, t.y);
}
function zb(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function PT(e, t) {
  return zb(e.x, t.x) && zb(e.y, t.y);
}
function Bb(e) {
  return Kt(e.x) / Kt(e.y);
}
function Ub(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
function is(e) {
  return [e("x"), e("y")];
}
function _R(e, t, s) {
  let i = "";
  const r = e.x.translate / t.x, l = e.y.translate / t.y, u = s?.z || 0;
  if ((r || l || u) && (i = `translate3d(${r}px, ${l}px, ${u}px) `), (t.x !== 1 || t.y !== 1) && (i += `scale(${1 / t.x}, ${1 / t.y}) `), s) {
    const { transformPerspective: m, rotate: y, rotateX: v, rotateY: b, skewX: x, skewY: T } = s;
    m && (i = `perspective(${m}px) ${i}`), y && (i += `rotate(${y}deg) `), v && (i += `rotateX(${v}deg) `), b && (i += `rotateY(${b}deg) `), x && (i += `skewX(${x}deg) `), T && (i += `skewY(${T}deg) `);
  }
  const d = e.x.scale * t.x, f = e.y.scale * t.y;
  return (d !== 1 || f !== 1) && (i += `scale(${d}, ${f})`), i || "none";
}
const VT = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"], jR = VT.length, Ib = (e) => typeof e == "string" ? parseFloat(e) : e, Hb = (e) => typeof e == "number" || be.test(e);
function MR(e, t, s, i, r, l) {
  r ? (e.opacity = rt(0, s.opacity ?? 1, kR(i)), e.opacityExit = rt(t.opacity ?? 1, 0, OR(i))) : l && (e.opacity = rt(t.opacity ?? 1, s.opacity ?? 1, i));
  for (let u = 0; u < jR; u++) {
    const d = VT[u];
    let f = Gb(t, d), m = Gb(s, d);
    if (f === void 0 && m === void 0) continue;
    f || (f = 0), m || (m = 0), f === 0 || m === 0 || Hb(f) === Hb(m) ? (e[d] = Math.max(rt(Ib(f), Ib(m), i), 0), (ds.test(m) || ds.test(f)) && (e[d] += "%")) : e[d] = m;
  }
  (t.rotate || s.rotate) && (e.rotate = rt(t.rotate || 0, s.rotate || 0, i));
}
function Gb(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const kR = LT(0, 0.5, C2), OR = LT(0.5, 0.95, ln);
function LT(e, t, s) {
  return (i) => i < e ? 0 : i > t ? 1 : s(cr(e, t, i));
}
function RR(e, t, s) {
  const i = Dt(e) ? e : $n(e);
  return i.start(Ip("", i, t, s)), i.animation;
}
function Xo(e, t, s, i = { passive: true }) {
  return e.addEventListener(t, s, i), () => e.removeEventListener(t, s);
}
const DR = (e, t) => e.depth - t.depth;
class PR {
  constructor() {
    this.children = [], this.isDirty = false;
  }
  add(t) {
    Ep(this.children, t), this.isDirty = true;
  }
  remove(t) {
    su(this.children, t), this.isDirty = true;
  }
  forEach(t) {
    this.isDirty && this.children.sort(DR), this.isDirty = false, this.children.forEach(t);
  }
}
function VR(e, t) {
  const s = Zt.now(), i = ({ timestamp: r }) => {
    const l = r - s;
    l >= t && (Pn(i), e(l - t));
  };
  return Ge.setup(i, true), () => Pn(i);
}
function Yc(e) {
  return Dt(e) ? e.get() : e;
}
class LR {
  constructor() {
    this.members = [];
  }
  add(t) {
    Ep(this.members, t);
    for (let s = this.members.length - 1; s >= 0; s--) {
      const i = this.members[s];
      if (i === t || i === this.lead || i === this.prevLead) continue;
      const r = i.instance;
      (!r || r.isConnected === false) && !i.snapshot && (su(this.members, i), i.unmount());
    }
    t.scheduleRender();
  }
  remove(t) {
    if (su(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
      const s = this.members[this.members.length - 1];
      s && this.promote(s);
    }
  }
  relegate(t) {
    for (let s = this.members.indexOf(t) - 1; s >= 0; s--) {
      const i = this.members[s];
      if (i.isPresent !== false && i.instance?.isConnected !== false) return this.promote(i), true;
    }
    return false;
  }
  promote(t, s) {
    const i = this.lead;
    if (t !== i && (this.prevLead = i, this.lead = t, t.show(), i)) {
      i.updateSnapshot(), t.scheduleRender();
      const { layoutDependency: r } = i.options, { layoutDependency: l } = t.options;
      (r === void 0 || r !== l) && (t.resumeFrom = i, s && (i.preserveOpacity = true), i.snapshot && (t.snapshot = i.snapshot, t.snapshot.latestValues = i.animationValues || i.latestValues), t.root?.isUpdating && (t.isLayoutDirty = true)), t.options.crossfade === false && i.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      t.options.onExitComplete?.(), t.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => t.instance && t.scheduleRender(false));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const Xc = { hasAnimatedSinceResize: true, hasEverUpdated: false }, Nh = ["", "X", "Y", "Z"], zR = 1e3;
let BR = 0;
function _h(e, t, s, i) {
  const { latestValues: r } = t;
  r[e] && (s[e] = r[e], t.setStaticValue(e, 0), i && (i[e] = 0));
}
function zT(e) {
  if (e.hasCheckedOptimisedAppear = true, e.root === e) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const s = nT(t);
  if (window.MotionHasOptimisedAnimation(s, "transform")) {
    const { layout: r, layoutId: l } = e.options;
    window.MotionCancelOptimisedAnimation(s, "transform", Ge, !(r || l));
  }
  const { parent: i } = e;
  i && !i.hasCheckedOptimisedAppear && zT(i);
}
function BT({ attachResizeListener: e, defaultParent: t, measureScroll: s, checkIsScrollRoot: i, resetTransform: r }) {
  return class {
    constructor(u = {}, d = t?.()) {
      this.id = BR++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = false, this.isAnimationBlocked = false, this.isLayoutDirty = false, this.isProjectionDirty = false, this.isSharedProjectionDirty = false, this.isTransformDirty = false, this.updateManuallyBlocked = false, this.updateBlockedByResize = false, this.isUpdating = false, this.isSVG = false, this.needsReset = false, this.shouldResetTransform = false, this.hasCheckedOptimisedAppear = false, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = false, this.layoutVersion = 0, this.updateScheduled = false, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = false, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = false, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = false, this.nodes.forEach(HR), this.nodes.forEach(XR), this.nodes.forEach(ZR), this.nodes.forEach(GR);
      }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = false, this.isVisible = true, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = u, this.root = d ? d.root || d : this, this.path = d ? [...d.path, d] : [], this.parent = d, this.depth = d ? d.depth + 1 : 0;
      for (let f = 0; f < this.path.length; f++) this.path[f].shouldResetTransform = true;
      this.root === this && (this.nodes = new PR());
    }
    addEventListener(u, d) {
      return this.eventHandlers.has(u) || this.eventHandlers.set(u, new Ap()), this.eventHandlers.get(u).add(d);
    }
    notifyListeners(u, ...d) {
      const f = this.eventHandlers.get(u);
      f && f.notify(...d);
    }
    hasListeners(u) {
      return this.eventHandlers.has(u);
    }
    mount(u) {
      if (this.instance) return;
      this.isSVG = Yp(u) && !B3(u), this.instance = u;
      const { layoutId: d, layout: f, visualElement: m } = this.options;
      if (m && !m.current && m.mount(u), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (f || d) && (this.isLayoutDirty = true), e) {
        let y, v = 0;
        const b = () => this.root.updateBlockedByResize = false;
        Ge.read(() => {
          v = window.innerWidth;
        }), e(u, () => {
          const x = window.innerWidth;
          x !== v && (v = x, this.root.updateBlockedByResize = true, y && y(), y = VR(b, 250), Xc.hasAnimatedSinceResize && (Xc.hasAnimatedSinceResize = false, this.nodes.forEach($b)));
        });
      }
      d && this.root.registerSharedNode(d, this), this.options.animate !== false && m && (d || f) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: v, hasRelativeLayoutChanged: b, layout: x }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const T = this.options.transition || m.getDefaultTransition() || eD, { onLayoutAnimationStart: S, onLayoutAnimationComplete: C } = m.getProps(), _ = !this.targetLayout || !PT(this.targetLayout, x), M = !v && b;
        if (this.options.layoutRoot || this.resumeFrom || M || v && (_ || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const j = { ...Up(T, "layout"), onPlay: S, onComplete: C };
          (m.shouldReduceMotion || this.options.layoutRoot) && (j.delay = 0, j.type = false), this.startAnimation(j), this.setAnimationOrigin(y, M);
        } else v || $b(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = x;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const u = this.getStack();
      u && u.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Pn(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = true;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = false;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
    }
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = true, this.nodes && this.nodes.forEach(KR), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: u } = this.options;
      return u && u.getProps().transformTemplate;
    }
    willUpdate(u = true) {
      if (this.root.hasTreeAnimated = true, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && zT(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
      this.isLayoutDirty = true;
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y];
        v.shouldResetTransform = true, (typeof v.latestValues.x == "string" || typeof v.latestValues.y == "string") && (v.isLayoutDirty = true), v.updateScroll("snapshot"), v.options.layoutRoot && v.willUpdate(false);
      }
      const { layoutId: d, layout: f } = this.options;
      if (d === void 0 && !f) return;
      const m = this.getTransformTemplate();
      this.prevTransformTemplateValue = m ? m(this.latestValues, "") : void 0, this.updateSnapshot(), u && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = false, this.isUpdateBlocked()) {
        const f = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = false, this.clearAllSnapshots(), f && this.nodes.forEach(qR), this.nodes.forEach(Fb);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(qb);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = false, this.nodes.forEach($R), this.nodes.forEach(YR), this.nodes.forEach(UR), this.nodes.forEach(IR)) : this.nodes.forEach(qb), this.clearAllSnapshots();
      const d = Zt.now();
      Rt.delta = Qn(0, 1e3 / 60, d - Rt.timestamp), Rt.timestamp = d, Rt.isProcessing = true, vh.update.process(Rt), vh.preRender.process(Rt), vh.render.process(Rt), Rt.isProcessing = false;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = true, qp.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(FR), this.sharedNodes.forEach(QR);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = true, Ge.preRender(this.updateProjection, false, true));
    }
    scheduleCheckAfterUnmount() {
      Ge.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Kt(this.snapshot.measuredBox.x) && !Kt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
      if (this.resumeFrom && !this.resumeFrom.instance) for (let f = 0; f < this.path.length; f++) this.path[f].updateScroll();
      const u = this.layout;
      this.layout = this.measure(false), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Nt()), this.isLayoutDirty = false, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: d } = this.options;
      d && d.notify("LayoutMeasure", this.layout.layoutBox, u ? u.layoutBox : void 0);
    }
    updateScroll(u = "measure") {
      let d = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === u && (d = false), d && this.instance) {
        const f = i(this.instance);
        this.scroll = { animationId: this.root.animationId, phase: u, isRoot: f, offset: s(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : f };
      }
    }
    resetTransform() {
      if (!r) return;
      const u = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, d = this.projectionDelta && !DT(this.projectionDelta), f = this.getTransformTemplate(), m = f ? f(this.latestValues, "") : void 0, y = m !== this.prevTransformTemplateValue;
      u && this.instance && (d || Ki(this.latestValues) || y) && (r(this.instance, m), this.shouldResetTransform = false, this.scheduleRender());
    }
    measure(u = true) {
      const d = this.measurePageBox();
      let f = this.removeElementScroll(d);
      return u && (f = this.removeTransform(f)), tD(f), { animationId: this.root.animationId, measuredBox: d, layoutBox: f, latestValues: {}, source: this.id };
    }
    measurePageBox() {
      const { visualElement: u } = this.options;
      if (!u) return Nt();
      const d = u.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(nD))) {
        const { scroll: m } = this.root;
        m && (os(d.x, m.offset.x), os(d.y, m.offset.y));
      }
      return d;
    }
    removeElementScroll(u) {
      const d = Nt();
      if (Un(d, u), this.scroll?.wasRoot) return d;
      for (let f = 0; f < this.path.length; f++) {
        const m = this.path[f], { scroll: y, options: v } = m;
        m !== this.root && y && v.layoutScroll && (y.wasRoot && Un(d, u), os(d.x, y.offset.x), os(d.y, y.offset.y));
      }
      return d;
    }
    applyTransform(u, d = false, f) {
      const m = f || Nt();
      Un(m, u);
      for (let y = 0; y < this.path.length; y++) {
        const v = this.path[y];
        !d && v.options.layoutScroll && v.scroll && v !== v.root && (os(m.x, -v.scroll.offset.x), os(m.y, -v.scroll.offset.y)), Ki(v.latestValues) && $c(m, v.latestValues, v.layout?.layoutBox);
      }
      return Ki(this.latestValues) && $c(m, this.latestValues, this.layout?.layoutBox), m;
    }
    removeTransform(u) {
      const d = Nt();
      Un(d, u);
      for (let f = 0; f < this.path.length; f++) {
        const m = this.path[f];
        if (!Ki(m.latestValues)) continue;
        let y;
        m.instance && (Nm(m.latestValues) && m.updateSnapshot(), y = Nt(), Un(y, m.measurePageBox())), Pb(d, m.latestValues, m.snapshot?.layoutBox, y);
      }
      return Ki(this.latestValues) && Pb(d, this.latestValues), d;
    }
    setTargetDelta(u) {
      this.targetDelta = u, this.root.scheduleUpdateProjection(), this.isProjectionDirty = true;
    }
    setOptions(u) {
      this.options = { ...this.options, ...u, crossfade: u.crossfade !== void 0 ? u.crossfade : true };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = false;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Rt.timestamp && this.relativeParent.resolveTargetDelta(true);
    }
    resolveTargetDelta(u = false) {
      const d = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = d.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = d.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = d.isSharedProjectionDirty);
      const f = !!this.resumingFrom || this !== d;
      if (!(u || f && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
      const { layout: y, layoutId: v } = this.options;
      if (!this.layout || !(y || v)) return;
      this.resolvedRelativeTargetAt = Rt.timestamp;
      const b = this.getClosestProjectingParent();
      b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== false && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Nt(), this.targetWithTransforms = Nt()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), TR(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, false, this.target) : Un(this.target, this.layout.layoutBox), ST(this.target, this.targetDelta)) : Un(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = false, this.options.layoutAnchor !== false && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Nm(this.parent.latestValues) || wT(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(u, d, f) {
      this.relativeParent = u, this.linkedParentVersion = u.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Nt(), this.relativeTargetOrigin = Nt(), cu(this.relativeTargetOrigin, d, f, this.options.layoutAnchor || void 0), Un(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const u = this.getLead(), d = !!this.resumingFrom || this !== u;
      let f = true;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (f = false), d && (this.isSharedProjectionDirty || this.isTransformDirty) && (f = false), this.resolvedRelativeTargetAt === Rt.timestamp && (f = false), f) return;
      const { layout: m, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || y)) return;
      Un(this.layoutCorrected, this.layout.layoutBox);
      const v = this.treeScale.x, b = this.treeScale.y;
      W3(this.layoutCorrected, this.treeScale, this.path, d), u.layout && !u.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (u.target = u.layout.layoutBox, u.targetWithTransforms = Nt());
      const { target: x } = u;
      if (!x) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (jb(this.prevProjectionDelta.x, this.projectionDelta.x), jb(this.prevProjectionDelta.y, this.projectionDelta.y)), Vo(this.projectionDelta, this.layoutCorrected, x, this.latestValues), (this.treeScale.x !== v || this.treeScale.y !== b || !Ub(this.projectionDelta.x, this.prevProjectionDelta.x) || !Ub(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = true, this.scheduleRender(), this.notifyListeners("projectionUpdate", x));
    }
    hide() {
      this.isVisible = false;
    }
    show() {
      this.isVisible = true;
    }
    scheduleRender(u = true) {
      if (this.options.visualElement?.scheduleRender(), u) {
        const d = this.getStack();
        d && d.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = tr(), this.projectionDelta = tr(), this.projectionDeltaWithTransform = tr();
    }
    setAnimationOrigin(u, d = false) {
      const f = this.snapshot, m = f ? f.latestValues : {}, y = { ...this.latestValues }, v = tr();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !d;
      const b = Nt(), x = f ? f.source : void 0, T = this.layout ? this.layout.source : void 0, S = x !== T, C = this.getStack(), _ = !C || C.members.length <= 1, M = !!(S && !_ && this.options.crossfade === true && !this.path.some(JR));
      this.animationProgress = 0;
      let j;
      this.mixTargetDelta = (P) => {
        const O = P / 1e3;
        Yb(v.x, u.x, O), Yb(v.y, u.y, O), this.setTargetDelta(v), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (cu(b, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), WR(this.relativeTarget, this.relativeTargetOrigin, b, O), j && NR(this.relativeTarget, j) && (this.isProjectionDirty = false), j || (j = Nt()), Un(j, this.relativeTarget)), S && (this.animationValues = y, MR(y, m, this.latestValues, O, M, _)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = O;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(u) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (Pn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Ge.update(() => {
        Xc.hasAnimatedSinceResize = true, this.motionValue || (this.motionValue = $n(0)), this.motionValue.jump(0, false), this.currentAnimation = RR(this.motionValue, [0, 1e3], { ...u, velocity: 0, isSync: true, onUpdate: (d) => {
          this.mixTargetDelta(d), u.onUpdate && u.onUpdate(d);
        }, onStop: () => {
        }, onComplete: () => {
          u.onComplete && u.onComplete(), this.completeAnimation();
        } }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const u = this.getStack();
      u && u.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(zR), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const u = this.getLead();
      let { targetWithTransforms: d, target: f, layout: m, latestValues: y } = u;
      if (!(!d || !f || !m)) {
        if (this !== u && this.layout && m && UT(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          f = this.target || Nt();
          const v = Kt(this.layout.layoutBox.x);
          f.x.min = u.target.x.min, f.x.max = f.x.min + v;
          const b = Kt(this.layout.layoutBox.y);
          f.y.min = u.target.y.min, f.y.max = f.y.min + b;
        }
        Un(d, f), $c(d, y), Vo(this.projectionDeltaWithTransform, this.layoutCorrected, d, y);
      }
    }
    registerSharedNode(u, d) {
      this.sharedNodes.has(u) || this.sharedNodes.set(u, new LR()), this.sharedNodes.get(u).add(d);
      const m = d.options.initialPromotionConfig;
      d.promote({ transition: m ? m.transition : void 0, preserveFollowOpacity: m && m.shouldPreserveFollowOpacity ? m.shouldPreserveFollowOpacity(d) : void 0 });
    }
    isLead() {
      const u = this.getStack();
      return u ? u.lead === this : true;
    }
    getLead() {
      const { layoutId: u } = this.options;
      return u ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: u } = this.options;
      return u ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: u } = this.options;
      if (u) return this.root.sharedNodes.get(u);
    }
    promote({ needsReset: u, transition: d, preserveFollowOpacity: f } = {}) {
      const m = this.getStack();
      m && m.promote(this, f), u && (this.projectionDelta = void 0, this.needsReset = true), d && this.setOptions({ transition: d });
    }
    relegate() {
      const u = this.getStack();
      return u ? u.relegate(this) : false;
    }
    resetSkewAndRotation() {
      const { visualElement: u } = this.options;
      if (!u) return;
      let d = false;
      const { latestValues: f } = u;
      if ((f.z || f.rotate || f.rotateX || f.rotateY || f.rotateZ || f.skewX || f.skewY) && (d = true), !d) return;
      const m = {};
      f.z && _h("z", u, m, this.animationValues);
      for (let y = 0; y < Nh.length; y++) _h(`rotate${Nh[y]}`, u, m, this.animationValues), _h(`skew${Nh[y]}`, u, m, this.animationValues);
      u.render();
      for (const y in m) u.setStaticValue(y, m[y]), this.animationValues && (this.animationValues[y] = m[y]);
      u.scheduleRender();
    }
    applyProjectionStyles(u, d) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        u.visibility = "hidden";
        return;
      }
      const f = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = false, u.visibility = "", u.opacity = "", u.pointerEvents = Yc(d?.pointerEvents) || "", u.transform = f ? f(this.latestValues, "") : "none";
        return;
      }
      const m = this.getLead();
      if (!this.projectionDelta || !this.layout || !m.target) {
        this.options.layoutId && (u.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, u.pointerEvents = Yc(d?.pointerEvents) || ""), this.hasProjected && !Ki(this.latestValues) && (u.transform = f ? f({}, "") : "none", this.hasProjected = false);
        return;
      }
      u.visibility = "";
      const y = m.animationValues || m.latestValues;
      this.applyTransformsToTarget();
      let v = _R(this.projectionDeltaWithTransform, this.treeScale, y);
      f && (v = f(y, v)), u.transform = v;
      const { x: b, y: x } = this.projectionDelta;
      u.transformOrigin = `${b.origin * 100}% ${x.origin * 100}% 0`, m.animationValues ? u.opacity = m === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : u.opacity = m === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const T in jm) {
        if (y[T] === void 0) continue;
        const { correct: S, applyTo: C, isCSSVariable: _ } = jm[T], M = v === "none" ? y[T] : S(y[T], m);
        if (C) {
          const j = C.length;
          for (let P = 0; P < j; P++) u[C[P]] = M;
        } else _ ? this.options.visualElement.renderState.vars[T] = M : u[T] = M;
      }
      this.options.layoutId && (u.pointerEvents = m === this ? Yc(d?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((u) => u.currentAnimation?.stop()), this.root.nodes.forEach(Fb), this.root.sharedNodes.clear();
    }
  };
}
function UR(e) {
  e.updateLayout();
}
function IR(e) {
  const t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: s, measuredBox: i } = e.layout, { animationType: r } = e.options, l = t.source !== e.layout.source;
    if (r === "size") is((y) => {
      const v = l ? t.measuredBox[y] : t.layoutBox[y], b = Kt(v);
      v.min = s[y].min, v.max = v.min + b;
    });
    else if (r === "x" || r === "y") {
      const y = r === "x" ? "y" : "x";
      Mm(l ? t.measuredBox[y] : t.layoutBox[y], s[y]);
    } else UT(r, t.layoutBox, s) && is((y) => {
      const v = l ? t.measuredBox[y] : t.layoutBox[y], b = Kt(s[y]);
      v.max = v.min + b, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = true, e.relativeTarget[y].max = e.relativeTarget[y].min + b);
    });
    const u = tr();
    Vo(u, s, t.layoutBox);
    const d = tr();
    l ? Vo(d, e.applyTransform(i, true), t.measuredBox) : Vo(d, s, t.layoutBox);
    const f = !DT(u);
    let m = false;
    if (!e.resumeFrom) {
      const y = e.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: v, layout: b } = y;
        if (v && b) {
          const x = e.options.layoutAnchor || void 0, T = Nt();
          cu(T, t.layoutBox, v.layoutBox, x);
          const S = Nt();
          cu(S, s, b.layoutBox, x), PT(T, S) || (m = true), y.options.layoutRoot && (e.relativeTarget = S, e.relativeTargetOrigin = T, e.relativeParent = y);
        }
      }
    }
    e.notifyListeners("didUpdate", { layout: s, snapshot: t, delta: d, layoutDelta: u, hasLayoutChanged: f, hasRelativeLayoutChanged: m });
  } else if (e.isLead()) {
    const { onExitComplete: s } = e.options;
    s && s();
  }
  e.options.transition = void 0;
}
function HR(e) {
  e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function GR(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = false;
}
function FR(e) {
  e.clearSnapshot();
}
function Fb(e) {
  e.clearMeasurements();
}
function qR(e) {
  e.isLayoutDirty = true, e.updateLayout();
}
function qb(e) {
  e.isLayoutDirty = false;
}
function $R(e) {
  e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = true);
}
function YR(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function $b(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = true;
}
function XR(e) {
  e.resolveTargetDelta();
}
function ZR(e) {
  e.calcProjection();
}
function KR(e) {
  e.resetSkewAndRotation();
}
function QR(e) {
  e.removeLeadSnapshot();
}
function Yb(e, t, s) {
  e.translate = rt(t.translate, 0, s), e.scale = rt(t.scale, 1, s), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Xb(e, t, s, i) {
  e.min = rt(t.min, s.min, i), e.max = rt(t.max, s.max, i);
}
function WR(e, t, s, i) {
  Xb(e.x, t.x, s.x, i), Xb(e.y, t.y, s.y, i);
}
function JR(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const eD = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, Zb = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), Kb = Zb("applewebkit/") && !Zb("chrome/") ? Math.round : ln;
function Qb(e) {
  e.min = Kb(e.min), e.max = Kb(e.max);
}
function tD(e) {
  Qb(e.x), Qb(e.y);
}
function UT(e, t, s) {
  return e === "position" || e === "preserve-aspect" && !SR(Bb(t), Bb(s), 0.2);
}
function nD(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
const sD = BT({ attachResizeListener: (e, t) => Xo(e, "resize", t), measureScroll: () => ({ x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0, y: document.documentElement.scrollTop || document.body?.scrollTop || 0 }), checkIsScrollRoot: () => true }), jh = { current: void 0 }, IT = BT({ measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }), defaultParent: () => {
  if (!jh.current) {
    const e = new sD({});
    e.mount(window), e.setOptions({ layoutScroll: true }), jh.current = e;
  }
  return jh.current;
}, resetTransform: (e, t) => {
  e.style.transform = t !== void 0 ? t : "none";
}, checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed" }), Uu = A.createContext({ transformPagePoint: (e) => e, isStatic: false, reducedMotion: "never" });
function iD(e = true) {
  const t = A.useContext(Cp);
  if (t === null) return [true, null];
  const { isPresent: s, onExitComplete: i, register: r } = t, l = A.useId();
  A.useEffect(() => {
    if (e) return r(l);
  }, [e]);
  const u = A.useCallback(() => e && i && i(l), [l, i, e]);
  return !s && i ? [false, u] : [true];
}
const HT = A.createContext({ strict: false }), Wb = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] };
let Jb = false;
function aD() {
  if (Jb) return;
  const e = {};
  for (const t in Wb) e[t] = { isEnabled: (s) => Wb[t].some((i) => !!s[i]) };
  vT(e), Jb = true;
}
function GT() {
  return aD(), X3();
}
function rD(e) {
  const t = GT();
  for (const s in e) t[s] = { ...t[s], ...e[s] };
  vT(t);
}
const oD = /* @__PURE__ */ new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function uu(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || oD.has(e);
}
let FT = (e) => !uu(e);
function lD(e) {
  typeof e == "function" && (FT = (t) => t.startsWith("on") ? !uu(t) : e(t));
}
try {
  lD(require("@emotion/is-prop-valid").default);
} catch {
}
function cD(e, t, s) {
  const i = {};
  for (const r in e) r === "values" && typeof e.values == "object" || (FT(r) || s === true && uu(r) || !t && !uu(r) || e.draggable && r.startsWith("onDrag")) && (i[r] = e[r]);
  return i;
}
const Iu = A.createContext({});
function uD(e, t) {
  if (Bu(e)) {
    const { initial: s, animate: i } = e;
    return { initial: s === false || Yo(s) ? s : void 0, animate: Yo(i) ? i : void 0 };
  }
  return e.inherit !== false ? t : {};
}
function dD(e) {
  const { initial: t, animate: s } = uD(e, A.useContext(Iu));
  return A.useMemo(() => ({ initial: t, animate: s }), [e1(t), e1(s)]);
}
function e1(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Wp = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function qT(e, t, s) {
  for (const i in t) !Dt(t[i]) && !ET(i, s) && (e[i] = t[i]);
}
function fD({ transformTemplate: e }, t) {
  return A.useMemo(() => {
    const s = Wp();
    return Kp(s, t, e), Object.assign({}, s.vars, s.style);
  }, [t]);
}
function hD(e, t) {
  const s = e.style || {}, i = {};
  return qT(i, s, e), Object.assign(i, fD(e, t)), i;
}
function mD(e, t) {
  const s = {}, i = hD(e, t);
  return e.drag && e.dragListener !== false && (s.draggable = false, i.userSelect = i.WebkitUserSelect = i.WebkitTouchCallout = "none", i.touchAction = e.drag === true ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (s.tabIndex = 0), s.style = i, s;
}
const $T = () => ({ ...Wp(), attrs: {} });
function pD(e, t, s, i) {
  const r = A.useMemo(() => {
    const l = $T();
    return AT(l, t, _T(i), e.transformTemplate, e.style), { ...l.attrs, style: { ...l.style } };
  }, [t]);
  if (e.style) {
    const l = {};
    qT(l, e.style, e), r.style = { ...l, ...r.style };
  }
  return r;
}
const gD = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Jp(e) {
  return typeof e != "string" || e.includes("-") ? false : !!(gD.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function yD(e, t, s, { latestValues: i }, r, l = false, u) {
  const f = (u ?? Jp(e) ? pD : mD)(t, i, r, e), m = cD(t, typeof e == "string", l), y = e !== A.Fragment ? { ...m, ...f, ref: s } : {}, { children: v } = t, b = A.useMemo(() => Dt(v) ? v.get() : v, [v]);
  return A.createElement(e, { ...y, children: b });
}
function vD({ scrapeMotionValuesFromProps: e, createRenderState: t }, s, i, r) {
  return { latestValues: xD(s, i, r, e), renderState: t() };
}
function xD(e, t, s, i) {
  const r = {}, l = i(e, {});
  for (const b in l) r[b] = Yc(l[b]);
  let { initial: u, animate: d } = e;
  const f = Bu(e), m = gT(e);
  t && m && !f && e.inherit !== false && (u === void 0 && (u = t.initial), d === void 0 && (d = t.animate));
  let y = s ? s.initial === false : false;
  y = y || u === false;
  const v = y ? d : u;
  if (v && typeof v != "boolean" && !zu(v)) {
    const b = Array.isArray(v) ? v : [v];
    for (let x = 0; x < b.length; x++) {
      const T = Hp(e, b[x]);
      if (T) {
        const { transitionEnd: S, transition: C, ..._ } = T;
        for (const M in _) {
          let j = _[M];
          if (Array.isArray(j)) {
            const P = y ? j.length - 1 : 0;
            j = j[P];
          }
          j !== null && (r[M] = j);
        }
        for (const M in S) r[M] = S[M];
      }
    }
  }
  return r;
}
const YT = (e) => (t, s) => {
  const i = A.useContext(Iu), r = A.useContext(Cp), l = () => vD(e, t, i, r);
  return s ? l() : Vu(l);
}, bD = YT({ scrapeMotionValuesFromProps: Qp, createRenderState: Wp }), wD = YT({ scrapeMotionValuesFromProps: jT, createRenderState: $T }), SD = /* @__PURE__ */ Symbol.for("motionComponentSymbol");
function TD(e, t, s) {
  const i = A.useRef(s);
  A.useInsertionEffect(() => {
    i.current = s;
  });
  const r = A.useRef(null);
  return A.useCallback((l) => {
    l && e.onMount?.(l);
    const u = i.current;
    if (typeof u == "function") if (l) {
      const d = u(l);
      typeof d == "function" && (r.current = d);
    } else r.current ? (r.current(), r.current = null) : u(l);
    else u && (u.current = l);
    t && (l ? t.mount(l) : t.unmount());
  }, [t]);
}
const XT = A.createContext({});
function Ka(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function CD(e, t, s, i, r, l) {
  const { visualElement: u } = A.useContext(Iu), d = A.useContext(HT), f = A.useContext(Cp), m = A.useContext(Uu), y = m.reducedMotion, v = m.skipAnimations, b = A.useRef(null), x = A.useRef(false);
  i = i || d.renderer, !b.current && i && (b.current = i(e, { visualState: t, parent: u, props: s, presenceContext: f, blockInitialAnimation: f ? f.initial === false : false, reducedMotionConfig: y, skipAnimations: v, isSVG: l }), x.current && b.current && (b.current.manuallyAnimateOnMount = true));
  const T = b.current, S = A.useContext(XT);
  T && !T.projection && r && (T.type === "html" || T.type === "svg") && ED(b.current, s, r, S);
  const C = A.useRef(false);
  A.useInsertionEffect(() => {
    T && C.current && T.update(s, f);
  });
  const _ = s[tT], M = A.useRef(!!_ && typeof window < "u" && !window.MotionHandoffIsComplete?.(_) && window.MotionHasOptimisedAnimation?.(_));
  return Tp(() => {
    x.current = true, T && (C.current = true, window.MotionIsMounted = true, T.updateFeatures(), T.scheduleRenderMicrotask(), M.current && T.animationState && T.animationState.animateChanges());
  }), A.useEffect(() => {
    T && (!M.current && T.animationState && T.animationState.animateChanges(), M.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(_);
    }), M.current = false), T.enteringChildren = void 0);
  }), T;
}
function ED(e, t, s, i) {
  const { layoutId: r, layout: l, drag: u, dragConstraints: d, layoutScroll: f, layoutRoot: m, layoutCrossfade: y } = t;
  e.projection = new s(e.latestValues, t["data-framer-portal-id"] ? void 0 : ZT(e.parent)), e.projection.setOptions({ layoutId: r, layout: l, alwaysMeasureLayout: !!u || d && Ka(d), visualElement: e, animationType: typeof l == "string" ? l : "both", initialPromotionConfig: i, crossfade: y, layoutScroll: f, layoutRoot: m });
}
function ZT(e) {
  if (e) return e.options.allowProjection !== false ? e.projection : ZT(e.parent);
}
function Mh(e, { forwardMotionProps: t = false, type: s } = {}, i, r) {
  i && rD(i);
  const l = s ? s === "svg" : Jp(e), u = l ? wD : bD;
  function d(m, y) {
    let v;
    const b = { ...A.useContext(Uu), ...m, layoutId: AD(m) }, { isStatic: x } = b, T = dD(m), S = u(m, x);
    if (!x && typeof window < "u") {
      ND();
      const C = _D(b);
      v = C.MeasureLayout, T.visualElement = CD(e, S, b, r, C.ProjectionNode, l);
    }
    return p.jsxs(Iu.Provider, { value: T, children: [v && T.visualElement ? p.jsx(v, { visualElement: T.visualElement, ...b }) : null, yD(e, m, TD(S, T.visualElement, y), S, x, t, l)] });
  }
  d.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const f = A.forwardRef(d);
  return f[SD] = e, f;
}
function AD({ layoutId: e }) {
  const t = A.useContext(h2).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function ND(e, t) {
  A.useContext(HT).strict;
}
function _D(e) {
  const t = GT(), { drag: s, layout: i } = t;
  if (!s && !i) return {};
  const r = { ...s, ...i };
  return { MeasureLayout: s?.isEnabled(e) || i?.isEnabled(e) ? r.MeasureLayout : void 0, ProjectionNode: r.ProjectionNode };
}
function jD(e, t) {
  if (typeof Proxy > "u") return Mh;
  const s = /* @__PURE__ */ new Map(), i = (l, u) => Mh(l, u, e, t), r = (l, u) => i(l, u);
  return new Proxy(r, { get: (l, u) => u === "create" ? i : (s.has(u) || s.set(u, Mh(u, void 0, e, t)), s.get(u)) });
}
const MD = (e, t) => t.isSVG ?? Jp(e) ? new dR(t) : new aR(t, { allowProjection: e !== A.Fragment });
class kD extends ji {
  constructor(t) {
    super(t), t.animationState || (t.animationState = gR(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    zu(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(), { animate: s } = this.node.prevProps || {};
    t !== s && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let OD = 0;
class RD extends ji {
  constructor() {
    super(...arguments), this.id = OD++;
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: s } = this.node.presenceContext, { isPresent: i } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === i) return;
    const r = this.node.animationState.setActive("exit", !t);
    s && !t && r.then(() => {
      s(this.id);
    });
  }
  mount() {
    const { register: t, onExitComplete: s } = this.node.presenceContext || {};
    s && s(this.id), t && (this.unmount = t(this.id));
  }
  unmount() {
  }
}
const DD = { animation: { Feature: kD }, exit: { Feature: RD } };
function ol(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const PD = (e) => (t) => $p(t) && e(t, ol(t));
function Lo(e, t, s, i) {
  return Xo(e, t, PD(s), i);
}
const KT = ({ current: e }) => e ? e.ownerDocument.defaultView : null, t1 = (e, t) => Math.abs(e - t);
function VD(e, t) {
  const s = t1(e.x, t.x), i = t1(e.y, t.y);
  return Math.sqrt(s ** 2 + i ** 2);
}
const n1 = /* @__PURE__ */ new Set(["auto", "scroll"]);
class QT {
  constructor(t, s, { transformPagePoint: i, contextWindow: r = window, dragSnapToOrigin: l = false, distanceThreshold: u = 3, element: d } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (x) => {
      this.handleScroll(x.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
      const x = Oh(this.lastMoveEventInfo, this.history), T = this.startEvent !== null, S = VD(x.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!T && !S) return;
      const { point: C } = x, { timestamp: _ } = Rt;
      this.history.push({ ...C, timestamp: _ });
      const { onStart: M, onMove: j } = this.handlers;
      T || (M && M(this.lastMoveEvent, x), this.startEvent = this.lastMoveEvent), j && j(this.lastMoveEvent, x);
    }, this.handlePointerMove = (x, T) => {
      this.lastMoveEvent = x, this.lastMoveEventInfo = kh(T, this.transformPagePoint), Ge.update(this.updatePoint, true);
    }, this.handlePointerUp = (x, T) => {
      this.end();
      const { onEnd: S, onSessionEnd: C, resumeAnimation: _ } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && _ && _(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
      const M = Oh(x.type === "pointercancel" ? this.lastMoveEventInfo : kh(T, this.transformPagePoint), this.history);
      this.startEvent && S && S(x, M), C && C(x, M);
    }, !$p(t)) return;
    this.dragSnapToOrigin = l, this.handlers = s, this.transformPagePoint = i, this.distanceThreshold = u, this.contextWindow = r || window;
    const f = ol(t), m = kh(f, this.transformPagePoint), { point: y } = m, { timestamp: v } = Rt;
    this.history = [{ ...y, timestamp: v }];
    const { onSessionStart: b } = s;
    b && b(t, Oh(m, this.history)), this.removeListeners = il(Lo(this.contextWindow, "pointermove", this.handlePointerMove), Lo(this.contextWindow, "pointerup", this.handlePointerUp), Lo(this.contextWindow, "pointercancel", this.handlePointerUp)), d && this.startScrollTracking(d);
  }
  startScrollTracking(t) {
    let s = t.parentElement;
    for (; s; ) {
      const i = getComputedStyle(s);
      (n1.has(i.overflowX) || n1.has(i.overflowY)) && this.scrollPositions.set(s, { x: s.scrollLeft, y: s.scrollTop }), s = s.parentElement;
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }), window.addEventListener("scroll", this.onElementScroll, { capture: true }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, { capture: true }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  handleScroll(t) {
    const s = this.scrollPositions.get(t);
    if (!s) return;
    const i = t === window, r = i ? { x: window.scrollX, y: window.scrollY } : { x: t.scrollLeft, y: t.scrollTop }, l = { x: r.x - s.x, y: r.y - s.y };
    l.x === 0 && l.y === 0 || (i ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += l.x, this.lastMoveEventInfo.point.y += l.y) : this.history.length > 0 && (this.history[0].x -= l.x, this.history[0].y -= l.y), this.scrollPositions.set(t, r), Ge.update(this.updatePoint, true));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Pn(this.updatePoint);
  }
}
function kh(e, t) {
  return t ? { point: t(e.point) } : e;
}
function s1(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Oh({ point: e }, t) {
  return { point: e, delta: s1(e, WT(t)), offset: s1(e, LD(t)), velocity: zD(t, 0.1) };
}
function LD(e) {
  return e[0];
}
function WT(e) {
  return e[e.length - 1];
}
function zD(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let s = e.length - 1, i = null;
  const r = WT(e);
  for (; s >= 0 && (i = e[s], !(r.timestamp - i.timestamp > Sn(t))); ) s--;
  if (!i) return { x: 0, y: 0 };
  i === e[0] && e.length > 2 && r.timestamp - i.timestamp > Sn(t) * 2 && (i = e[1]);
  const l = Dn(r.timestamp - i.timestamp);
  if (l === 0) return { x: 0, y: 0 };
  const u = { x: (r.x - i.x) / l, y: (r.y - i.y) / l };
  return u.x === 1 / 0 && (u.x = 0), u.y === 1 / 0 && (u.y = 0), u;
}
function BD(e, { min: t, max: s }, i) {
  return t !== void 0 && e < t ? e = i ? rt(t, e, i.min) : Math.max(e, t) : s !== void 0 && e > s && (e = i ? rt(s, e, i.max) : Math.min(e, s)), e;
}
function i1(e, t, s) {
  return { min: t !== void 0 ? e.min + t : void 0, max: s !== void 0 ? e.max + s - (e.max - e.min) : void 0 };
}
function UD(e, { top: t, left: s, bottom: i, right: r }) {
  return { x: i1(e.x, s, r), y: i1(e.y, t, i) };
}
function a1(e, t) {
  let s = t.min - e.min, i = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([s, i] = [i, s]), { min: s, max: i };
}
function ID(e, t) {
  return { x: a1(e.x, t.x), y: a1(e.y, t.y) };
}
function HD(e, t) {
  let s = 0.5;
  const i = Kt(e), r = Kt(t);
  return r > i ? s = cr(t.min, t.max - i, e.min) : i > r && (s = cr(e.min, e.max - r, t.min)), Qn(0, 1, s);
}
function GD(e, t) {
  const s = {};
  return t.min !== void 0 && (s.min = t.min - e.min), t.max !== void 0 && (s.max = t.max - e.min), s;
}
const km = 0.35;
function FD(e = km) {
  return e === false ? e = 0 : e === true && (e = km), { x: r1(e, "left", "right"), y: r1(e, "top", "bottom") };
}
function r1(e, t, s) {
  return { min: o1(e, t), max: o1(e, s) };
}
function o1(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const qD = /* @__PURE__ */ new WeakMap();
class $D {
  constructor(t) {
    this.openDragLock = null, this.isDragging = false, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = false, this.hasMutatedConstraints = false, this.elastic = Nt(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t;
  }
  start(t, { snapToCursor: s = false, distanceThreshold: i } = {}) {
    const { presenceContext: r } = this.visualElement;
    if (r && r.isPresent === false) return;
    const l = (v) => {
      s && this.snapToCursor(ol(v).point), this.stopAnimation();
    }, u = (v, b) => {
      const { drag: x, dragPropagation: T, onDragStart: S } = this.getProps();
      if (x && !T && (this.openDragLock && this.openDragLock(), this.openDragLock = S3(x), !this.openDragLock)) return;
      this.latestPointerEvent = v, this.latestPanInfo = b, this.isDragging = true, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = true, this.visualElement.projection.target = void 0), is((_) => {
        let M = this.getAxisMotionValue(_).get() || 0;
        if (ds.test(M)) {
          const { projection: j } = this.visualElement;
          if (j && j.layout) {
            const P = j.layout.layoutBox[_];
            P && (M = Kt(P) * (parseFloat(M) / 100));
          }
        }
        this.originPoint[_] = M;
      }), S && Ge.update(() => S(v, b), false, true), wm(this.visualElement, "transform");
      const { animationState: C } = this.visualElement;
      C && C.setActive("whileDrag", true);
    }, d = (v, b) => {
      this.latestPointerEvent = v, this.latestPanInfo = b;
      const { dragPropagation: x, dragDirectionLock: T, onDirectionLock: S, onDrag: C } = this.getProps();
      if (!x && !this.openDragLock) return;
      const { offset: _ } = b;
      if (T && this.currentDirection === null) {
        this.currentDirection = XD(_), this.currentDirection !== null && S && S(this.currentDirection);
        return;
      }
      this.updateAxis("x", b.point, _), this.updateAxis("y", b.point, _), this.visualElement.render(), C && Ge.update(() => C(v, b), false, true);
    }, f = (v, b) => {
      this.latestPointerEvent = v, this.latestPanInfo = b, this.stop(v, b), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, m = () => {
      const { dragSnapToOrigin: v } = this.getProps();
      (v || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new QT(t, { onSessionStart: l, onStart: u, onMove: d, onSessionEnd: f, resumeAnimation: m }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: y, distanceThreshold: i, contextWindow: KT(this.visualElement), element: this.visualElement.current });
  }
  stop(t, s) {
    const i = t || this.latestPointerEvent, r = s || this.latestPanInfo, l = this.isDragging;
    if (this.cancel(), !l || !r || !i) return;
    const { velocity: u } = r;
    this.startAnimation(u);
    const { onDragEnd: d } = this.getProps();
    d && Ge.postRender(() => d(i, r));
  }
  cancel() {
    this.isDragging = false;
    const { projection: t, animationState: s } = this.visualElement;
    t && (t.isAnimationBlocked = false), this.endPanSession();
    const { dragPropagation: i } = this.getProps();
    !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), s && s.setActive("whileDrag", false);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(t, s, i) {
    const { drag: r } = this.getProps();
    if (!i || !Dc(t, r, this.currentDirection)) return;
    const l = this.getAxisMotionValue(t);
    let u = this.originPoint[t] + i[t];
    this.constraints && this.constraints[t] && (u = BD(u, this.constraints[t], this.elastic[t])), l.set(u);
  }
  resolveConstraints() {
    const { dragConstraints: t, dragElastic: s } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : this.visualElement.projection?.layout, r = this.constraints;
    t && Ka(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && i ? this.constraints = UD(i.layoutBox, t) : this.constraints = false, this.elastic = FD(s), r !== this.constraints && !Ka(t) && i && this.constraints && !this.hasMutatedConstraints && is((l) => {
      this.constraints !== false && this.getAxisMotionValue(l) && (this.constraints[l] = GD(i.layoutBox[l], this.constraints[l]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: s } = this.getProps();
    if (!t || !Ka(t)) return false;
    const i = t.current, { projection: r } = this.visualElement;
    if (!r || !r.layout) return false;
    const l = J3(i, r.root, this.visualElement.getTransformPagePoint());
    let u = ID(r.layout.layoutBox, l);
    if (s) {
      const d = s(K3(u));
      this.hasMutatedConstraints = !!d, d && (u = bT(d));
    }
    return u;
  }
  startAnimation(t) {
    const { drag: s, dragMomentum: i, dragElastic: r, dragTransition: l, dragSnapToOrigin: u, onDragTransitionEnd: d } = this.getProps(), f = this.constraints || {}, m = is((y) => {
      if (!Dc(y, s, this.currentDirection)) return;
      let v = f && f[y] || {};
      u && (v = { min: 0, max: 0 });
      const b = r ? 200 : 1e6, x = r ? 40 : 1e7, T = { type: "inertia", velocity: i ? t[y] : 0, bounceStiffness: b, bounceDamping: x, timeConstant: 750, restDelta: 1, restSpeed: 10, ...l, ...v };
      return this.startAxisValueAnimation(y, T);
    });
    return Promise.all(m).then(d);
  }
  startAxisValueAnimation(t, s) {
    const i = this.getAxisMotionValue(t);
    return wm(this.visualElement, t), i.start(Ip(t, i, 0, s, this.visualElement, false));
  }
  stopAnimation() {
    is((t) => this.getAxisMotionValue(t).stop());
  }
  getAxisMotionValue(t) {
    const s = `_drag${t.toUpperCase()}`, i = this.visualElement.getProps(), r = i[s];
    return r || this.visualElement.getValue(t, (i.initial ? i.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    is((s) => {
      const { drag: i } = this.getProps();
      if (!Dc(s, i, this.currentDirection)) return;
      const { projection: r } = this.visualElement, l = this.getAxisMotionValue(s);
      if (r && r.layout) {
        const { min: u, max: d } = r.layout.layoutBox[s], f = l.get() || 0;
        l.set(t[s] - rt(u, d, 0.5) + f);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: s } = this.getProps(), { projection: i } = this.visualElement;
    if (!Ka(s) || !i || !this.constraints) return;
    this.stopAnimation();
    const r = { x: 0, y: 0 };
    is((u) => {
      const d = this.getAxisMotionValue(u);
      if (d && this.constraints !== false) {
        const f = d.get();
        r[u] = HD({ min: f, max: f }, this.constraints[u]);
      }
    });
    const { transformTemplate: l } = this.visualElement.getProps();
    this.visualElement.current.style.transform = l ? l({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.constraints = false, this.resolveConstraints(), is((u) => {
      if (!Dc(u, t, null)) return;
      const d = this.getAxisMotionValue(u), { min: f, max: m } = this.constraints[u];
      d.set(rt(f, m, r[u]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current) return;
    qD.set(this.visualElement, this);
    const t = this.visualElement.current, s = Lo(t, "pointerdown", (m) => {
      const { drag: y, dragListener: v = true } = this.getProps(), b = m.target, x = b !== t && _3(b);
      y && v && !x && this.start(m);
    });
    let i;
    const r = () => {
      const { dragConstraints: m } = this.getProps();
      Ka(m) && m.current && (this.constraints = this.resolveRefConstraints(), i || (i = YD(t, m.current, () => this.scalePositionWithinConstraints())));
    }, { projection: l } = this.visualElement, u = l.addEventListener("measure", r);
    l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()), Ge.read(r);
    const d = Xo(window, "resize", () => this.scalePositionWithinConstraints()), f = l.addEventListener("didUpdate", (({ delta: m, hasLayoutChanged: y }) => {
      this.isDragging && y && (is((v) => {
        const b = this.getAxisMotionValue(v);
        b && (this.originPoint[v] += m[v].translate, b.set(b.get() + m[v].translate));
      }), this.visualElement.render());
    }));
    return () => {
      d(), s(), u(), f && f(), i && i();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: s = false, dragDirectionLock: i = false, dragPropagation: r = false, dragConstraints: l = false, dragElastic: u = km, dragMomentum: d = true } = t;
    return { ...t, drag: s, dragDirectionLock: i, dragPropagation: r, dragConstraints: l, dragElastic: u, dragMomentum: d };
  }
}
function l1(e) {
  let t = true;
  return () => {
    if (t) {
      t = false;
      return;
    }
    e();
  };
}
function YD(e, t, s) {
  const i = Em(e, l1(s)), r = Em(t, l1(s));
  return () => {
    i(), r();
  };
}
function Dc(e, t, s) {
  return (t === true || t === e) && (s === null || s === e);
}
function XD(e, t = 10) {
  let s = null;
  return Math.abs(e.y) > t ? s = "y" : Math.abs(e.x) > t && (s = "x"), s;
}
class ZD extends ji {
  constructor(t) {
    super(t), this.removeGroupControls = ln, this.removeListeners = ln, this.controls = new $D(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ln;
  }
  update() {
    const { dragControls: t } = this.node.getProps(), { dragControls: s } = this.node.prevProps || {};
    t !== s && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Rh = (e) => (t, s) => {
  e && Ge.update(() => e(t, s), false, true);
};
class KD extends ji {
  constructor() {
    super(...arguments), this.removePointerDownListener = ln;
  }
  onPointerDown(t) {
    this.session = new QT(t, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: KT(this.node) });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: s, onPan: i, onPanEnd: r } = this.node.getProps();
    return { onSessionStart: Rh(t), onStart: Rh(s), onMove: Rh(i), onEnd: (l, u) => {
      delete this.session, r && Ge.postRender(() => r(l, u));
    } };
  }
  mount() {
    this.removePointerDownListener = Lo(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Dh = false;
class QD extends A.Component {
  componentDidMount() {
    const { visualElement: t, layoutGroup: s, switchLayoutGroup: i, layoutId: r } = this.props, { projection: l } = t;
    l && (s.group && s.group.add(l), i && i.register && r && i.register(l), Dh && l.root.didUpdate(), l.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), l.setOptions({ ...l.options, layoutDependency: this.props.layoutDependency, onExitComplete: () => this.safeToRemove() })), Xc.hasEverUpdated = true;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: s, visualElement: i, drag: r, isPresent: l } = this.props, { projection: u } = i;
    return u && (u.isPresent = l, t.layoutDependency !== s && u.setOptions({ ...u.options, layoutDependency: s }), Dh = true, r || t.layoutDependency !== s || s === void 0 || t.isPresent !== l ? u.willUpdate() : this.safeToRemove(), t.isPresent !== l && (l ? u.promote() : u.relegate() || Ge.postRender(() => {
      const d = u.getStack();
      (!d || !d.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), qp.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: s, switchLayoutGroup: i } = this.props, { projection: r } = t;
    Dh = true, r && (r.scheduleCheckAfterUnmount(), s && s.group && s.group.remove(r), i && i.deregister && i.deregister(r));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function JT(e) {
  const [t, s] = iD(), i = A.useContext(h2);
  return p.jsx(QD, { ...e, layoutGroup: i, switchLayoutGroup: A.useContext(XT), isPresent: t, safeToRemove: s });
}
const WD = { pan: { Feature: KD }, drag: { Feature: ZD, ProjectionNode: IT, MeasureLayout: JT } };
function c1(e, t, s) {
  const { props: i } = e;
  e.animationState && i.whileHover && e.animationState.setActive("whileHover", s === "Start");
  const r = "onHover" + s, l = i[r];
  l && Ge.postRender(() => l(t, ol(t)));
}
class JD extends ji {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = C3(t, (s, i) => (c1(this.node, i, "Start"), (r) => c1(this.node, r, "End"))));
  }
  unmount() {
  }
}
class e6 extends ji {
  constructor() {
    super(...arguments), this.isActive = false;
  }
  onFocus() {
    let t = false;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = true;
    }
    !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", true), this.isActive = true);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", false), this.isActive = false);
  }
  mount() {
    this.unmount = il(Xo(this.node.current, "focus", () => this.onFocus()), Xo(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function u1(e, t, s) {
  const { props: i } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState && i.whileTap && e.animationState.setActive("whileTap", s === "Start");
  const r = "onTap" + (s === "End" ? "" : s), l = i[r];
  l && Ge.postRender(() => l(t, ol(t)));
}
class t6 extends ji {
  mount() {
    const { current: t } = this.node;
    if (!t) return;
    const { globalTapTarget: s, propagate: i } = this.node.props;
    this.unmount = M3(t, (r, l) => (u1(this.node, l, "Start"), (u, { success: d }) => u1(this.node, u, d ? "End" : "Cancel")), { useGlobalTarget: s, stopPropagation: i?.tap === false });
  }
  unmount() {
  }
}
const Om = /* @__PURE__ */ new WeakMap(), Ph = /* @__PURE__ */ new WeakMap(), n6 = (e) => {
  const t = Om.get(e.target);
  t && t(e);
}, s6 = (e) => {
  e.forEach(n6);
};
function i6({ root: e, ...t }) {
  const s = e || document;
  Ph.has(s) || Ph.set(s, {});
  const i = Ph.get(s), r = JSON.stringify(t);
  return i[r] || (i[r] = new IntersectionObserver(s6, { root: e, ...t })), i[r];
}
function a6(e, t, s) {
  const i = i6(t);
  return Om.set(e, s), i.observe(e), () => {
    Om.delete(e), i.unobserve(e);
  };
}
const r6 = { some: 0, all: 1 };
class o6 extends ji {
  constructor() {
    super(...arguments), this.hasEnteredView = false, this.isInView = false;
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(), { root: s, margin: i, amount: r = "some", once: l } = t, u = { root: s ? s.current : void 0, rootMargin: i, threshold: typeof r == "number" ? r : r6[r] }, d = (f) => {
      const { isIntersecting: m } = f;
      if (this.isInView === m || (this.isInView = m, l && !m && this.hasEnteredView)) return;
      m && (this.hasEnteredView = true), this.node.animationState && this.node.animationState.setActive("whileInView", m);
      const { onViewportEnter: y, onViewportLeave: v } = this.node.getProps(), b = m ? y : v;
      b && b(f);
    };
    return a6(this.node.current, u, d);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: s } = this.node;
    ["amount", "margin", "root"].some(l6(t, s)) && this.startObserver();
  }
  unmount() {
  }
}
function l6({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (s) => e[s] !== t[s];
}
const c6 = { inView: { Feature: o6 }, tap: { Feature: t6 }, focus: { Feature: e6 }, hover: { Feature: JD } }, u6 = { layout: { ProjectionNode: IT, MeasureLayout: JT } }, d6 = { ...DD, ...c6, ...WD, ...u6 }, _e = jD(d6, MD);
function du(e) {
  return typeof window > "u" ? false : e ? F2() : Bp();
}
const f6 = 50, d1 = () => ({ current: 0, offset: [], progress: 0, scrollLength: 0, targetOffset: 0, targetLength: 0, containerLength: 0, velocity: 0 }), h6 = () => ({ time: 0, x: d1(), y: d1() }), m6 = { x: { length: "Width", position: "Left" }, y: { length: "Height", position: "Top" } };
function f1(e, t, s, i) {
  const r = s[t], { length: l, position: u } = m6[t], d = r.current, f = s.time;
  r.current = Math.abs(e[`scroll${u}`]), r.scrollLength = e[`scroll${l}`] - e[`client${l}`], r.offset.length = 0, r.offset[0] = 0, r.offset[1] = r.scrollLength, r.progress = cr(0, r.scrollLength, r.current);
  const m = i - f;
  r.velocity = m > f6 ? 0 : Np(r.current - d, m);
}
function p6(e, t, s) {
  f1(e, "x", t, s), f1(e, "y", t, s), t.time = s;
}
function g6(e, t) {
  const s = { x: 0, y: 0 };
  let i = e;
  for (; i && i !== t; ) if (uT(i)) s.x += i.offsetLeft, s.y += i.offsetTop, i = i.offsetParent;
  else if (i.tagName === "svg") {
    const r = i.getBoundingClientRect();
    i = i.parentElement;
    const l = i.getBoundingClientRect();
    s.x += r.left - l.left, s.y += r.top - l.top;
  } else if (i instanceof SVGGraphicsElement) {
    const { x: r, y: l } = i.getBBox();
    s.x += r, s.y += l;
    let u = null, d = i.parentNode;
    for (; !u; ) d.tagName === "svg" && (u = d), d = i.parentNode;
    i = u;
  } else break;
  return s;
}
const Rm = { start: 0, center: 0.5, end: 1 };
function h1(e, t, s = 0) {
  let i = 0;
  if (e in Rm && (e = Rm[e]), typeof e == "string") {
    const r = parseFloat(e);
    e.endsWith("px") ? i = r : e.endsWith("%") ? e = r / 100 : e.endsWith("vw") ? i = r / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? i = r / 100 * document.documentElement.clientHeight : e = r;
  }
  return typeof e == "number" && (i = t * e), s + i;
}
const y6 = [0, 0];
function v6(e, t, s, i) {
  let r = Array.isArray(e) ? e : y6, l = 0, u = 0;
  return typeof e == "number" ? r = [e, e] : typeof e == "string" && (e = e.trim(), e.includes(" ") ? r = e.split(" ") : r = [e, Rm[e] ? e : "0"]), l = h1(r[0], s, i), u = h1(r[1], t), l - u;
}
const jo = { Enter: [[0, 1], [1, 1]], Exit: [[0, 0], [1, 0]], Any: [[1, 0], [0, 1]], All: [[0, 0], [1, 1]] }, x6 = { x: 0, y: 0 };
function b6(e) {
  return "getBBox" in e && e.tagName !== "svg" ? e.getBBox() : { width: e.clientWidth, height: e.clientHeight };
}
function w6(e, t, s) {
  const { offset: i = jo.All } = s, { target: r = e, axis: l = "y" } = s, u = l === "y" ? "height" : "width", d = r !== e ? g6(r, e) : x6, f = r === e ? { width: e.scrollWidth, height: e.scrollHeight } : b6(r), m = { width: e.clientWidth, height: e.clientHeight };
  t[l].offset.length = 0;
  let y = !t[l].interpolate;
  const v = i.length;
  for (let b = 0; b < v; b++) {
    const x = v6(i[b], m[u], f[u], d[l]);
    !y && x !== t[l].interpolatorOffsets[b] && (y = true), t[l].offset[b] = x;
  }
  y && (t[l].interpolate = Pp(t[l].offset, B2(i), { clamp: false }), t[l].interpolatorOffsets = [...t[l].offset]), t[l].progress = Qn(0, 1, t[l].interpolate(t[l].current));
}
function S6(e, t = e, s) {
  if (s.x.targetOffset = 0, s.y.targetOffset = 0, t !== e) {
    let i = t;
    for (; i && i !== e; ) s.x.targetOffset += i.offsetLeft, s.y.targetOffset += i.offsetTop, i = i.offsetParent;
  }
  s.x.targetLength = t === e ? t.scrollWidth : t.clientWidth, s.y.targetLength = t === e ? t.scrollHeight : t.clientHeight, s.x.containerLength = e.clientWidth, s.y.containerLength = e.clientHeight;
}
function T6(e, t, s, i = {}) {
  return { measure: (r) => {
    S6(e, i.target, s), p6(e, s, r), (i.offset || i.target) && w6(e, s, i);
  }, notify: () => t(s) };
}
const qa = /* @__PURE__ */ new WeakMap(), m1 = /* @__PURE__ */ new WeakMap(), Vh = /* @__PURE__ */ new WeakMap(), p1 = /* @__PURE__ */ new WeakMap(), Pc = /* @__PURE__ */ new WeakMap(), g1 = (e) => e === document.scrollingElement ? window : e;
function eC(e, { container: t = document.scrollingElement, trackContentSize: s = false, ...i } = {}) {
  if (!t) return ln;
  let r = Vh.get(t);
  r || (r = /* @__PURE__ */ new Set(), Vh.set(t, r));
  const l = h6(), u = T6(t, e, l, i);
  if (r.add(u), !qa.has(t)) {
    const f = () => {
      for (const b of r) b.measure(Rt.timestamp);
      Ge.preUpdate(m);
    }, m = () => {
      for (const b of r) b.notify();
    }, y = () => Ge.read(f);
    qa.set(t, y);
    const v = g1(t);
    window.addEventListener("resize", y), t !== document.documentElement && m1.set(t, Em(t, y)), v.addEventListener("scroll", y), y();
  }
  if (s && !Pc.has(t)) {
    const f = qa.get(t), m = { width: t.scrollWidth, height: t.scrollHeight };
    p1.set(t, m);
    const y = () => {
      const b = t.scrollWidth, x = t.scrollHeight;
      (m.width !== b || m.height !== x) && (f(), m.width = b, m.height = x);
    }, v = Ge.read(y, true);
    Pc.set(t, v);
  }
  const d = qa.get(t);
  return Ge.read(d, false, true), () => {
    Pn(d);
    const f = Vh.get(t);
    if (!f || (f.delete(u), f.size)) return;
    const m = qa.get(t);
    qa.delete(t), m && (g1(t).removeEventListener("scroll", m), m1.get(t)?.(), window.removeEventListener("resize", m));
    const y = Pc.get(t);
    y && (Pn(y), Pc.delete(t)), p1.delete(t);
  };
}
const C6 = [[jo.Enter, "entry"], [jo.Exit, "exit"], [jo.Any, "cover"], [jo.All, "contain"]];
function E6(e, t) {
  if (e.length !== 2) return false;
  for (let s = 0; s < 2; s++) {
    const i = e[s], r = t[s];
    if (!Array.isArray(i) || i.length !== 2 || i[0] !== r[0] || i[1] !== r[1]) return false;
  }
  return true;
}
function eg(e) {
  if (!e) return { rangeStart: "contain 0%", rangeEnd: "contain 100%" };
  for (const [t, s] of C6) if (E6(e, t)) return { rangeStart: `${s} 0%`, rangeEnd: `${s} 100%` };
}
const y1 = /* @__PURE__ */ new Map();
function v1(e) {
  const t = { value: 0 }, s = eC((i) => {
    t.value = i[e.axis].progress * 100;
  }, e);
  return { currentTime: t, cancel: s };
}
function tC({ source: e, container: t, ...s }) {
  const { axis: i } = s;
  e && (t = e);
  let r = y1.get(t);
  r || (r = /* @__PURE__ */ new Map(), y1.set(t, r));
  const l = s.target ?? "self";
  let u = r.get(l);
  u || (u = {}, r.set(l, u));
  const d = i + (s.offset ?? []).join(",");
  return u[d] || (s.target && du(s.target) ? eg(s.offset) ? u[d] = new ViewTimeline({ subject: s.target, axis: i }) : u[d] = v1({ container: t, ...s }) : du() ? u[d] = new ScrollTimeline({ source: t, axis: i }) : u[d] = v1({ container: t, ...s })), u[d];
}
function A6(e, t) {
  const s = tC(t), i = t.target ? eg(t.offset) : void 0, r = t.target ? du(t.target) && !!i : du();
  return e.attachTimeline({ timeline: r ? s : void 0, ...i && r && { rangeStart: i.rangeStart, rangeEnd: i.rangeEnd }, observe: (l) => (l.pause(), pT((u) => {
    l.time = l.iterationDuration * u;
  }, s)) });
}
function N6(e) {
  return e.length === 2;
}
function _6(e, t) {
  return N6(e) ? eC((s) => {
    e(s[t.axis].progress, s);
  }, t) : pT(e, tC(t));
}
function nC(e, { axis: t = "y", container: s = document.scrollingElement, ...i } = {}) {
  if (!s) return ln;
  const r = { axis: t, container: s, ...i };
  return typeof e == "function" ? _6(e, r) : A6(e, r);
}
const j6 = () => ({ scrollX: $n(0), scrollY: $n(0), scrollXProgress: $n(0), scrollYProgress: $n(0) }), Vc = (e) => e ? !e.current : false;
function x1(e, t, s, i) {
  return { factory: (r) => nC(r, { ...t, axis: e, container: s?.current || void 0, target: i?.current || void 0 }), times: [0, 1], keyframes: [0, 1], ease: (r) => r, duration: 1 };
}
function M6(e, t) {
  return typeof window > "u" ? false : e ? F2() && !!eg(t) : Bp();
}
function k6({ container: e, target: t, ...s } = {}) {
  const i = Vu(j6);
  M6(t, s.offset) && (i.scrollXProgress.accelerate = x1("x", s, e, t), i.scrollYProgress.accelerate = x1("y", s, e, t));
  const r = A.useRef(null), l = A.useRef(false), u = A.useCallback(() => (r.current = nC((d, { x: f, y: m }) => {
    i.scrollX.set(f.current), i.scrollXProgress.set(f.progress), i.scrollY.set(m.current), i.scrollYProgress.set(m.progress);
  }, { ...s, container: e?.current || void 0, target: t?.current || void 0 }), () => {
    r.current?.();
  }), [e, t, JSON.stringify(s.offset)]);
  return Tp(() => {
    if (l.current = false, Vc(e) || Vc(t)) {
      l.current = true;
      return;
    } else return u();
  }, [u]), A.useEffect(() => {
    if (l.current) return Fo(!Vc(e)), Fo(!Vc(t)), u();
  }, [u]), i;
}
function sC(e) {
  const t = Vu(() => $n(e)), { isStatic: s } = A.useContext(Uu);
  if (s) {
    const [, i] = A.useState(e);
    A.useEffect(() => t.on("change", i), []);
  }
  return t;
}
function iC(e, t) {
  const s = sC(t()), i = () => s.set(t());
  return i(), Tp(() => {
    const r = () => Ge.preRender(i, false, true), l = e.map((u) => u.on("change", r));
    return () => {
      l.forEach((u) => u()), Pn(i);
    };
  }), s;
}
function O6(e) {
  Po.current = [], e();
  const t = iC(Po.current, e);
  return Po.current = void 0, t;
}
function R6(e, t, s, i) {
  if (typeof e == "function") return O6(e);
  const l = U3(t, s, i), u = Array.isArray(e) ? b1(e, l) : b1([e], ([f]) => l(f)), d = Array.isArray(e) ? void 0 : e.accelerate;
  return d && !d.isTransformed && typeof t != "function" && Array.isArray(s) && i?.clamp !== false && (u.accelerate = { ...d, times: t, keyframes: s, isTransformed: true }), u;
}
function b1(e, t) {
  const s = Vu(() => []);
  return iC(e, () => {
    s.length = 0;
    const i = e.length;
    for (let r = 0; r < i; r++) s[r] = e[r].get();
    return t(s);
  });
}
function D6(e, t = {}) {
  const { isStatic: s } = A.useContext(Uu), i = () => Dt(e) ? e.get() : e;
  if (s) return R6(i);
  const r = sC(i());
  return A.useInsertionEffect(() => I3(r, e, t), [r, JSON.stringify(t)]), r;
}
function P6(e, t = {}) {
  return D6(e, { type: "spring", ...t });
}
function w1(e) {
  return e !== null && typeof e == "object" && "constructor" in e && e.constructor === Object;
}
function tg(e = {}, t = {}) {
  const s = ["__proto__", "constructor", "prototype"];
  Object.keys(t).filter((i) => s.indexOf(i) < 0).forEach((i) => {
    typeof e[i] > "u" ? e[i] = t[i] : w1(t[i]) && w1(e[i]) && Object.keys(t[i]).length > 0 && tg(e[i], t[i]);
  });
}
const aC = { body: {}, addEventListener() {
}, removeEventListener() {
}, activeElement: { blur() {
}, nodeName: "" }, querySelector() {
  return null;
}, querySelectorAll() {
  return [];
}, getElementById() {
  return null;
}, createEvent() {
  return { initEvent() {
  } };
}, createElement() {
  return { children: [], childNodes: [], style: {}, setAttribute() {
  }, getElementsByTagName() {
    return [];
  } };
}, createElementNS() {
  return {};
}, importNode() {
  return null;
}, location: { hash: "", host: "", hostname: "", href: "", origin: "", pathname: "", protocol: "", search: "" } };
function fs() {
  const e = typeof document < "u" ? document : {};
  return tg(e, aC), e;
}
const V6 = { document: aC, navigator: { userAgent: "" }, location: { hash: "", host: "", hostname: "", href: "", origin: "", pathname: "", protocol: "", search: "" }, history: { replaceState() {
}, pushState() {
}, go() {
}, back() {
} }, CustomEvent: function() {
  return this;
}, addEventListener() {
}, removeEventListener() {
}, getComputedStyle() {
  return { getPropertyValue() {
    return "";
  } };
}, Image() {
}, Date() {
}, screen: {}, setTimeout() {
}, clearTimeout() {
}, matchMedia() {
  return {};
}, requestAnimationFrame(e) {
  return typeof setTimeout > "u" ? (e(), null) : setTimeout(e, 0);
}, cancelAnimationFrame(e) {
  typeof setTimeout > "u" || clearTimeout(e);
} };
function Wt() {
  const e = typeof window < "u" ? window : {};
  return tg(e, V6), e;
}
function L6(e = "") {
  return e.trim().split(" ").filter((t) => !!t.trim());
}
function z6(e) {
  const t = e;
  Object.keys(t).forEach((s) => {
    try {
      t[s] = null;
    } catch {
    }
    try {
      delete t[s];
    } catch {
    }
  });
}
function rC(e, t = 0) {
  return setTimeout(e, t);
}
function fu() {
  return Date.now();
}
function B6(e) {
  const t = Wt();
  let s;
  return t.getComputedStyle && (s = t.getComputedStyle(e, null)), !s && e.currentStyle && (s = e.currentStyle), s || (s = e.style), s;
}
function U6(e, t = "x") {
  const s = Wt();
  let i, r, l;
  const u = B6(e);
  return s.WebKitCSSMatrix ? (r = u.transform || u.webkitTransform, r.split(",").length > 6 && (r = r.split(", ").map((d) => d.replace(",", ".")).join(", ")), l = new s.WebKitCSSMatrix(r === "none" ? "" : r)) : (l = u.MozTransform || u.OTransform || u.MsTransform || u.msTransform || u.transform || u.getPropertyValue("transform").replace("translate(", "matrix(1, 0, 0, 1,"), i = l.toString().split(",")), t === "x" && (s.WebKitCSSMatrix ? r = l.m41 : i.length === 16 ? r = parseFloat(i[12]) : r = parseFloat(i[4])), t === "y" && (s.WebKitCSSMatrix ? r = l.m42 : i.length === 16 ? r = parseFloat(i[13]) : r = parseFloat(i[5])), r || 0;
}
function Lc(e) {
  return typeof e == "object" && e !== null && e.constructor && Object.prototype.toString.call(e).slice(8, -1) === "Object";
}
function I6(e) {
  return typeof window < "u" && typeof window.HTMLElement < "u" ? e instanceof HTMLElement : e && (e.nodeType === 1 || e.nodeType === 11);
}
function xn(...e) {
  const t = Object(e[0]);
  for (let s = 1; s < e.length; s += 1) {
    const i = e[s];
    if (i != null && !I6(i)) {
      const r = Object.keys(Object(i)).filter((l) => l !== "__proto__" && l !== "constructor" && l !== "prototype");
      for (let l = 0, u = r.length; l < u; l += 1) {
        const d = r[l], f = Object.getOwnPropertyDescriptor(i, d);
        f !== void 0 && f.enumerable && (Lc(t[d]) && Lc(i[d]) ? i[d].__swiper__ ? t[d] = i[d] : xn(t[d], i[d]) : !Lc(t[d]) && Lc(i[d]) ? (t[d] = {}, i[d].__swiper__ ? t[d] = i[d] : xn(t[d], i[d])) : t[d] = i[d]);
      }
    }
  }
  return t;
}
function $a(e, t, s) {
  e.style.setProperty(t, s);
}
function oC({ swiper: e, targetPosition: t, side: s }) {
  const i = Wt(), r = -e.translate;
  let l = null, u;
  const d = e.params.speed;
  e.wrapperEl.style.scrollSnapType = "none", i.cancelAnimationFrame(e.cssModeFrameID);
  const f = t > r ? "next" : "prev", m = (v, b) => f === "next" && v >= b || f === "prev" && v <= b, y = () => {
    u = (/* @__PURE__ */ new Date()).getTime(), l === null && (l = u);
    const v = Math.max(Math.min((u - l) / d, 1), 0), b = 0.5 - Math.cos(v * Math.PI) / 2;
    let x = r + b * (t - r);
    if (m(x, t) && (x = t), e.wrapperEl.scrollTo({ [s]: x }), m(x, t)) {
      e.wrapperEl.style.overflow = "hidden", e.wrapperEl.style.scrollSnapType = "", setTimeout(() => {
        e.wrapperEl.style.overflow = "", e.wrapperEl.scrollTo({ [s]: x });
      }), i.cancelAnimationFrame(e.cssModeFrameID);
      return;
    }
    e.cssModeFrameID = i.requestAnimationFrame(y);
  };
  y();
}
function lC(e) {
  return e.querySelector(".swiper-slide-transform") || e.shadowRoot && e.shadowRoot.querySelector(".swiper-slide-transform") || e;
}
function Ps(e, t = "") {
  const s = Wt(), i = [...e.children];
  return s.HTMLSlotElement && e instanceof HTMLSlotElement && i.push(...e.assignedElements()), t ? i.filter((r) => r.matches(t)) : i;
}
function H6(e, t) {
  const s = [t];
  for (; s.length > 0; ) {
    const i = s.shift();
    if (e === i) return true;
    s.push(...i.children, ...i.shadowRoot ? i.shadowRoot.children : [], ...i.assignedElements ? i.assignedElements() : []);
  }
}
function G6(e, t) {
  const s = Wt();
  let i = t.contains(e);
  return !i && s.HTMLSlotElement && t instanceof HTMLSlotElement && (i = [...t.assignedElements()].includes(e), i || (i = H6(e, t))), i;
}
function hu(e) {
  try {
    console.warn(e);
    return;
  } catch {
  }
}
function Dm(e, t = []) {
  const s = document.createElement(e);
  return s.classList.add(...Array.isArray(t) ? t : L6(t)), s;
}
function F6(e, t) {
  const s = [];
  for (; e.previousElementSibling; ) {
    const i = e.previousElementSibling;
    t ? i.matches(t) && s.push(i) : s.push(i), e = i;
  }
  return s;
}
function q6(e, t) {
  const s = [];
  for (; e.nextElementSibling; ) {
    const i = e.nextElementSibling;
    t ? i.matches(t) && s.push(i) : s.push(i), e = i;
  }
  return s;
}
function gi(e, t) {
  return Wt().getComputedStyle(e, null).getPropertyValue(t);
}
function S1(e) {
  let t = e, s;
  if (t) {
    for (s = 0; (t = t.previousSibling) !== null; ) t.nodeType === 1 && (s += 1);
    return s;
  }
}
function $6(e, t) {
  const s = [];
  let i = e.parentElement;
  for (; i; ) s.push(i), i = i.parentElement;
  return s;
}
function Y6(e, t) {
  function s(i) {
    i.target === e && (t.call(e, i), e.removeEventListener("transitionend", s));
  }
  t && e.addEventListener("transitionend", s);
}
function T1(e, t, s) {
  const i = Wt();
  return e[t === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(i.getComputedStyle(e, null).getPropertyValue(t === "width" ? "margin-right" : "margin-top")) + parseFloat(i.getComputedStyle(e, null).getPropertyValue(t === "width" ? "margin-left" : "margin-bottom"));
}
function C1(e, t = "") {
  typeof trustedTypes < "u" ? e.innerHTML = trustedTypes.createPolicy("html", { createHTML: (s) => s }).createHTML(t) : e.innerHTML = t;
}
let Lh;
function X6() {
  const e = Wt(), t = fs();
  return { smoothScroll: t.documentElement && t.documentElement.style && "scrollBehavior" in t.documentElement.style, touch: !!("ontouchstart" in e || e.DocumentTouch && t instanceof e.DocumentTouch) };
}
function cC() {
  return Lh || (Lh = X6()), Lh;
}
let zh;
function Z6({ userAgent: e } = {}) {
  const t = cC(), s = Wt(), i = s.navigator.platform, r = e || s.navigator.userAgent, l = { ios: false, android: false }, u = s.screen.width, d = s.screen.height, f = r.match(/(Android);?[\s\/]+([\d.]+)?/);
  let m = r.match(/(iPad)(?!\1).*OS\s([\d_]+)/);
  const y = r.match(/(iPod)(.*OS\s([\d_]+))?/), v = !m && r.match(/(iPhone\sOS|iOS)\s([\d_]+)/), b = i === "Win32";
  let x = i === "MacIntel";
  const T = ["1024x1366", "1366x1024", "834x1194", "1194x834", "834x1112", "1112x834", "768x1024", "1024x768", "820x1180", "1180x820", "810x1080", "1080x810"];
  return !m && x && t.touch && T.indexOf(`${u}x${d}`) >= 0 && (m = r.match(/(Version)\/([\d.]+)/), m || (m = [0, 1, "13_0_0"]), x = false), f && !b && (l.os = "android", l.android = true), (m || v || y) && (l.os = "ios", l.ios = true), l;
}
function uC(e = {}) {
  return zh || (zh = Z6(e)), zh;
}
let Bh;
function K6() {
  const e = Wt(), t = uC();
  let s = false;
  function i() {
    const d = e.navigator.userAgent.toLowerCase();
    return d.indexOf("safari") >= 0 && d.indexOf("chrome") < 0 && d.indexOf("android") < 0;
  }
  if (i()) {
    const d = String(e.navigator.userAgent);
    if (d.includes("Version/")) {
      const [f, m] = d.split("Version/")[1].split(" ")[0].split(".").map((y) => Number(y));
      s = f < 16 || f === 16 && m < 2;
    }
  }
  const r = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e.navigator.userAgent), l = i(), u = l || r && t.ios;
  return { isSafari: s || l, needPerspectiveFix: s, need3dFix: u, isWebView: r };
}
function dC() {
  return Bh || (Bh = K6()), Bh;
}
function Q6({ swiper: e, on: t, emit: s }) {
  const i = Wt();
  let r = null, l = null;
  const u = () => {
    !e || e.destroyed || !e.initialized || (s("beforeResize"), s("resize"));
  }, d = () => {
    !e || e.destroyed || !e.initialized || (r = new ResizeObserver((y) => {
      l = i.requestAnimationFrame(() => {
        const { width: v, height: b } = e;
        let x = v, T = b;
        y.forEach(({ contentBoxSize: S, contentRect: C, target: _ }) => {
          _ && _ !== e.el || (x = C ? C.width : (S[0] || S).inlineSize, T = C ? C.height : (S[0] || S).blockSize);
        }), (x !== v || T !== b) && u();
      });
    }), r.observe(e.el));
  }, f = () => {
    l && i.cancelAnimationFrame(l), r && r.unobserve && e.el && (r.unobserve(e.el), r = null);
  }, m = () => {
    !e || e.destroyed || !e.initialized || s("orientationchange");
  };
  t("init", () => {
    if (e.params.resizeObserver && typeof i.ResizeObserver < "u") {
      d();
      return;
    }
    i.addEventListener("resize", u), i.addEventListener("orientationchange", m);
  }), t("destroy", () => {
    f(), i.removeEventListener("resize", u), i.removeEventListener("orientationchange", m);
  });
}
function W6({ swiper: e, extendParams: t, on: s, emit: i }) {
  const r = [], l = Wt(), u = (m, y = {}) => {
    const v = l.MutationObserver || l.WebkitMutationObserver, b = new v((x) => {
      if (e.__preventObserver__) return;
      if (x.length === 1) {
        i("observerUpdate", x[0]);
        return;
      }
      const T = function() {
        i("observerUpdate", x[0]);
      };
      l.requestAnimationFrame ? l.requestAnimationFrame(T) : l.setTimeout(T, 0);
    });
    b.observe(m, { attributes: typeof y.attributes > "u" ? true : y.attributes, childList: e.isElement || (typeof y.childList > "u" ? true : y).childList, characterData: typeof y.characterData > "u" ? true : y.characterData }), r.push(b);
  }, d = () => {
    if (e.params.observer) {
      if (e.params.observeParents) {
        const m = $6(e.hostEl);
        for (let y = 0; y < m.length; y += 1) u(m[y]);
      }
      u(e.hostEl, { childList: e.params.observeSlideChildren }), u(e.wrapperEl, { attributes: false });
    }
  }, f = () => {
    r.forEach((m) => {
      m.disconnect();
    }), r.splice(0, r.length);
  };
  t({ observer: false, observeParents: false, observeSlideChildren: false }), s("init", d), s("destroy", f);
}
var J6 = { on(e, t, s) {
  const i = this;
  if (!i.eventsListeners || i.destroyed || typeof t != "function") return i;
  const r = s ? "unshift" : "push";
  return e.split(" ").forEach((l) => {
    i.eventsListeners[l] || (i.eventsListeners[l] = []), i.eventsListeners[l][r](t);
  }), i;
}, once(e, t, s) {
  const i = this;
  if (!i.eventsListeners || i.destroyed || typeof t != "function") return i;
  function r(...l) {
    i.off(e, r), r.__emitterProxy && delete r.__emitterProxy, t.apply(i, l);
  }
  return r.__emitterProxy = t, i.on(e, r, s);
}, onAny(e, t) {
  const s = this;
  if (!s.eventsListeners || s.destroyed || typeof e != "function") return s;
  const i = t ? "unshift" : "push";
  return s.eventsAnyListeners.indexOf(e) < 0 && s.eventsAnyListeners[i](e), s;
}, offAny(e) {
  const t = this;
  if (!t.eventsListeners || t.destroyed || !t.eventsAnyListeners) return t;
  const s = t.eventsAnyListeners.indexOf(e);
  return s >= 0 && t.eventsAnyListeners.splice(s, 1), t;
}, off(e, t) {
  const s = this;
  return !s.eventsListeners || s.destroyed || !s.eventsListeners || e.split(" ").forEach((i) => {
    typeof t > "u" ? s.eventsListeners[i] = [] : s.eventsListeners[i] && s.eventsListeners[i].forEach((r, l) => {
      (r === t || r.__emitterProxy && r.__emitterProxy === t) && s.eventsListeners[i].splice(l, 1);
    });
  }), s;
}, emit(...e) {
  const t = this;
  if (!t.eventsListeners || t.destroyed || !t.eventsListeners) return t;
  let s, i, r;
  return typeof e[0] == "string" || Array.isArray(e[0]) ? (s = e[0], i = e.slice(1, e.length), r = t) : (s = e[0].events, i = e[0].data, r = e[0].context || t), i.unshift(r), (Array.isArray(s) ? s : s.split(" ")).forEach((u) => {
    t.eventsAnyListeners && t.eventsAnyListeners.length && t.eventsAnyListeners.forEach((d) => {
      d.apply(r, [u, ...i]);
    }), t.eventsListeners && t.eventsListeners[u] && t.eventsListeners[u].forEach((d) => {
      d.apply(r, i);
    });
  }), t;
} };
function eP() {
  const e = this;
  let t, s;
  const i = e.el;
  typeof e.params.width < "u" && e.params.width !== null ? t = e.params.width : t = i.clientWidth, typeof e.params.height < "u" && e.params.height !== null ? s = e.params.height : s = i.clientHeight, !(t === 0 && e.isHorizontal() || s === 0 && e.isVertical()) && (t = t - parseInt(gi(i, "padding-left") || 0, 10) - parseInt(gi(i, "padding-right") || 0, 10), s = s - parseInt(gi(i, "padding-top") || 0, 10) - parseInt(gi(i, "padding-bottom") || 0, 10), Number.isNaN(t) && (t = 0), Number.isNaN(s) && (s = 0), Object.assign(e, { width: t, height: s, size: e.isHorizontal() ? t : s }));
}
function tP() {
  const e = this;
  function t(G, K) {
    return parseFloat(G.getPropertyValue(e.getDirectionLabel(K)) || 0);
  }
  const s = e.params, { wrapperEl: i, slidesEl: r, rtlTranslate: l, wrongRTL: u } = e, d = e.virtual && s.virtual.enabled, f = d ? e.virtual.slides.length : e.slides.length, m = Ps(r, `.${e.params.slideClass}, swiper-slide`), y = d ? e.virtual.slides.length : m.length;
  let v = [];
  const b = [], x = [];
  let T = s.slidesOffsetBefore;
  typeof T == "function" && (T = s.slidesOffsetBefore.call(e));
  let S = s.slidesOffsetAfter;
  typeof S == "function" && (S = s.slidesOffsetAfter.call(e));
  const C = e.snapGrid.length, _ = e.slidesGrid.length, M = e.size - T - S;
  let j = s.spaceBetween, P = -T, O = 0, B = 0;
  if (typeof M > "u") return;
  typeof j == "string" && j.indexOf("%") >= 0 ? j = parseFloat(j.replace("%", "")) / 100 * M : typeof j == "string" && (j = parseFloat(j)), e.virtualSize = -j - T - S, m.forEach((G) => {
    l ? G.style.marginLeft = "" : G.style.marginRight = "", G.style.marginBottom = "", G.style.marginTop = "";
  }), s.centeredSlides && s.cssMode && ($a(i, "--swiper-centered-offset-before", ""), $a(i, "--swiper-centered-offset-after", "")), s.cssMode && ($a(i, "--swiper-slides-offset-before", `${T}px`), $a(i, "--swiper-slides-offset-after", `${S}px`));
  const H = s.grid && s.grid.rows > 1 && e.grid;
  H ? e.grid.initSlides(m) : e.grid && e.grid.unsetSlides();
  let k;
  const J = s.slidesPerView === "auto" && s.breakpoints && Object.keys(s.breakpoints).filter((G) => typeof s.breakpoints[G].slidesPerView < "u").length > 0;
  for (let G = 0; G < y; G += 1) {
    k = 0;
    const K = m[G];
    if (!(K && (H && e.grid.updateSlide(G, K, m), gi(K, "display") === "none"))) {
      if (d && s.slidesPerView === "auto") s.virtual.slidesPerViewAutoSlideSize && (k = s.virtual.slidesPerViewAutoSlideSize), k && K && (s.roundLengths && (k = Math.floor(k)), K.style[e.getDirectionLabel("width")] = `${k}px`);
      else if (s.slidesPerView === "auto") {
        J && (K.style[e.getDirectionLabel("width")] = "");
        const Q = getComputedStyle(K), ae = K.style.transform, W = K.style.webkitTransform;
        if (ae && (K.style.transform = "none"), W && (K.style.webkitTransform = "none"), s.roundLengths) k = e.isHorizontal() ? T1(K, "width") : T1(K, "height");
        else {
          const re = t(Q, "width"), V = t(Q, "padding-left"), I = t(Q, "padding-right"), L = t(Q, "margin-left"), te = t(Q, "margin-right"), N = Q.getPropertyValue("box-sizing");
          if (N && N === "border-box") k = re + L + te;
          else {
            const { clientWidth: ee, offsetWidth: de } = K;
            k = re + V + I + L + te + (de - ee);
          }
        }
        ae && (K.style.transform = ae), W && (K.style.webkitTransform = W), s.roundLengths && (k = Math.floor(k));
      } else k = (M - (s.slidesPerView - 1) * j) / s.slidesPerView, s.roundLengths && (k = Math.floor(k)), K && (K.style[e.getDirectionLabel("width")] = `${k}px`);
      K && (K.swiperSlideSize = k), x.push(k), s.centeredSlides ? (P = P + k / 2 + O / 2 + j, O === 0 && G !== 0 && (P = P - M / 2 - j), G === 0 && (P = P - M / 2 - j), Math.abs(P) < 1 / 1e3 && (P = 0), s.roundLengths && (P = Math.floor(P)), B % s.slidesPerGroup === 0 && v.push(P), b.push(P)) : (s.roundLengths && (P = Math.floor(P)), (B - Math.min(e.params.slidesPerGroupSkip, B)) % e.params.slidesPerGroup === 0 && v.push(P), b.push(P), P = P + k + j), e.virtualSize += k + j, O = k, B += 1;
    }
  }
  if (e.virtualSize = Math.max(e.virtualSize, M) + S, l && u && (s.effect === "slide" || s.effect === "coverflow") && (i.style.width = `${e.virtualSize + j}px`), s.setWrapperSize && (i.style[e.getDirectionLabel("width")] = `${e.virtualSize + j}px`), H && e.grid.updateWrapperSize(k, v), !s.centeredSlides) {
    const G = s.slidesPerView !== "auto" && s.slidesPerView % 1 !== 0, K = s.snapToSlideEdge && !s.loop && (s.slidesPerView === "auto" || G);
    let Q = v.length;
    if (K) {
      let W;
      if (s.slidesPerView === "auto") {
        W = 1;
        let re = 0;
        for (let V = x.length - 1; V >= 0 && (re += x[V] + (V < x.length - 1 ? j : 0), re <= M); V -= 1) W = x.length - V;
      } else W = Math.floor(s.slidesPerView);
      Q = Math.max(y - W, 0);
    }
    const ae = [];
    for (let W = 0; W < v.length; W += 1) {
      let re = v[W];
      s.roundLengths && (re = Math.floor(re)), K ? W <= Q && ae.push(re) : v[W] <= e.virtualSize - M && ae.push(re);
    }
    v = ae, Math.floor(e.virtualSize - M) - Math.floor(v[v.length - 1]) > 1 && (K || v.push(e.virtualSize - M));
  }
  if (d && s.loop) {
    const G = x[0] + j;
    if (s.slidesPerGroup > 1) {
      const K = Math.ceil((e.virtual.slidesBefore + e.virtual.slidesAfter) / s.slidesPerGroup), Q = G * s.slidesPerGroup;
      for (let ae = 0; ae < K; ae += 1) v.push(v[v.length - 1] + Q);
    }
    for (let K = 0; K < e.virtual.slidesBefore + e.virtual.slidesAfter; K += 1) s.slidesPerGroup === 1 && v.push(v[v.length - 1] + G), b.push(b[b.length - 1] + G), e.virtualSize += G;
  }
  if (v.length === 0 && (v = [0]), j !== 0) {
    const G = e.isHorizontal() && l ? "marginLeft" : e.getDirectionLabel("marginRight");
    m.filter((K, Q) => !s.cssMode || s.loop ? true : Q !== m.length - 1).forEach((K) => {
      K.style[G] = `${j}px`;
    });
  }
  if (s.centeredSlides && s.centeredSlidesBounds) {
    let G = 0;
    x.forEach((Q) => {
      G += Q + (j || 0);
    }), G -= j;
    const K = G > M ? G - M : 0;
    v = v.map((Q) => Q <= 0 ? -T : Q > K ? K + S : Q);
  }
  if (s.centerInsufficientSlides) {
    let G = 0;
    if (x.forEach((K) => {
      G += K + (j || 0);
    }), G -= j, G < M) {
      const K = (M - G) / 2;
      v.forEach((Q, ae) => {
        v[ae] = Q - K;
      }), b.forEach((Q, ae) => {
        b[ae] = Q + K;
      });
    }
  }
  if (Object.assign(e, { slides: m, snapGrid: v, slidesGrid: b, slidesSizesGrid: x }), s.centeredSlides && s.cssMode && !s.centeredSlidesBounds) {
    $a(i, "--swiper-centered-offset-before", `${-v[0]}px`), $a(i, "--swiper-centered-offset-after", `${e.size / 2 - x[x.length - 1] / 2}px`);
    const G = -e.snapGrid[0], K = -e.slidesGrid[0];
    e.snapGrid = e.snapGrid.map((Q) => Q + G), e.slidesGrid = e.slidesGrid.map((Q) => Q + K);
  }
  if (y !== f && e.emit("slidesLengthChange"), v.length !== C && (e.params.watchOverflow && e.checkOverflow(), e.emit("snapGridLengthChange")), b.length !== _ && e.emit("slidesGridLengthChange"), s.watchSlidesProgress && e.updateSlidesOffset(), e.emit("slidesUpdated"), !d && !s.cssMode && (s.effect === "slide" || s.effect === "fade")) {
    const G = `${s.containerModifierClass}backface-hidden`, K = e.el.classList.contains(G);
    y <= s.maxBackfaceHiddenSlides ? K || e.el.classList.add(G) : K && e.el.classList.remove(G);
  }
}
function nP(e) {
  const t = this, s = [], i = t.virtual && t.params.virtual.enabled;
  let r = 0, l;
  typeof e == "number" ? t.setTransition(e) : e === true && t.setTransition(t.params.speed);
  const u = (d) => i ? t.slides[t.getSlideIndexByData(d)] : t.slides[d];
  if (t.params.slidesPerView !== "auto" && t.params.slidesPerView > 1) if (t.params.centeredSlides) (t.visibleSlides || []).forEach((d) => {
    s.push(d);
  });
  else for (l = 0; l < Math.ceil(t.params.slidesPerView); l += 1) {
    const d = t.activeIndex + l;
    if (d > t.slides.length && !i) break;
    s.push(u(d));
  }
  else s.push(u(t.activeIndex));
  for (l = 0; l < s.length; l += 1) if (typeof s[l] < "u") {
    const d = s[l].offsetHeight;
    r = d > r ? d : r;
  }
  (r || r === 0) && (t.wrapperEl.style.height = `${r}px`);
}
function sP() {
  const e = this, t = e.slides, s = e.isElement ? e.isHorizontal() ? e.wrapperEl.offsetLeft : e.wrapperEl.offsetTop : 0;
  for (let i = 0; i < t.length; i += 1) t[i].swiperSlideOffset = (e.isHorizontal() ? t[i].offsetLeft : t[i].offsetTop) - s - e.cssOverflowAdjustment();
}
const E1 = (e, t, s) => {
  t && !e.classList.contains(s) ? e.classList.add(s) : !t && e.classList.contains(s) && e.classList.remove(s);
};
function iP(e = this && this.translate || 0) {
  const t = this, s = t.params, { slides: i, rtlTranslate: r, snapGrid: l } = t;
  if (i.length === 0) return;
  typeof i[0].swiperSlideOffset > "u" && t.updateSlidesOffset();
  let u = -e;
  r && (u = e), t.visibleSlidesIndexes = [], t.visibleSlides = [];
  let d = s.spaceBetween;
  typeof d == "string" && d.indexOf("%") >= 0 ? d = parseFloat(d.replace("%", "")) / 100 * t.size : typeof d == "string" && (d = parseFloat(d));
  for (let f = 0; f < i.length; f += 1) {
    const m = i[f];
    let y = m.swiperSlideOffset;
    s.cssMode && s.centeredSlides && (y -= i[0].swiperSlideOffset);
    const v = (u + (s.centeredSlides ? t.minTranslate() : 0) - y) / (m.swiperSlideSize + d), b = (u - l[0] + (s.centeredSlides ? t.minTranslate() : 0) - y) / (m.swiperSlideSize + d), x = -(u - y), T = x + t.slidesSizesGrid[f], S = x >= 0 && x <= t.size - t.slidesSizesGrid[f], C = x >= 0 && x < t.size - 1 || T > 1 && T <= t.size || x <= 0 && T >= t.size;
    C && (t.visibleSlides.push(m), t.visibleSlidesIndexes.push(f)), E1(m, C, s.slideVisibleClass), E1(m, S, s.slideFullyVisibleClass), m.progress = r ? -v : v, m.originalProgress = r ? -b : b;
  }
}
function aP(e) {
  const t = this;
  if (typeof e > "u") {
    const y = t.rtlTranslate ? -1 : 1;
    e = t && t.translate && t.translate * y || 0;
  }
  const s = t.params, i = t.maxTranslate() - t.minTranslate();
  let { progress: r, isBeginning: l, isEnd: u, progressLoop: d } = t;
  const f = l, m = u;
  if (i === 0) r = 0, l = true, u = true;
  else {
    r = (e - t.minTranslate()) / i;
    const y = Math.abs(e - t.minTranslate()) < 1, v = Math.abs(e - t.maxTranslate()) < 1;
    l = y || r <= 0, u = v || r >= 1, y && (r = 0), v && (r = 1);
  }
  if (s.loop) {
    const y = t.getSlideIndexByData(0), v = t.getSlideIndexByData(t.slides.length - 1), b = t.slidesGrid[y], x = t.slidesGrid[v], T = t.slidesGrid[t.slidesGrid.length - 1], S = Math.abs(e);
    S >= b ? d = (S - b) / T : d = (S + T - x) / T, d > 1 && (d -= 1);
  }
  Object.assign(t, { progress: r, progressLoop: d, isBeginning: l, isEnd: u }), (s.watchSlidesProgress || s.centeredSlides && s.autoHeight) && t.updateSlidesProgress(e), l && !f && t.emit("reachBeginning toEdge"), u && !m && t.emit("reachEnd toEdge"), (f && !l || m && !u) && t.emit("fromEdge"), t.emit("progress", r);
}
const Uh = (e, t, s) => {
  t && !e.classList.contains(s) ? e.classList.add(s) : !t && e.classList.contains(s) && e.classList.remove(s);
};
function rP() {
  const e = this, { slides: t, params: s, slidesEl: i, activeIndex: r } = e, l = e.virtual && s.virtual.enabled, u = e.grid && s.grid && s.grid.rows > 1, d = (v) => Ps(i, `.${s.slideClass}${v}, swiper-slide${v}`)[0];
  let f, m, y;
  if (l) if (s.loop) {
    let v = r - e.virtual.slidesBefore;
    v < 0 && (v = e.virtual.slides.length + v), v >= e.virtual.slides.length && (v -= e.virtual.slides.length), f = d(`[data-swiper-slide-index="${v}"]`);
  } else f = d(`[data-swiper-slide-index="${r}"]`);
  else u ? (f = t.find((v) => v.column === r), y = t.find((v) => v.column === r + 1), m = t.find((v) => v.column === r - 1)) : f = t[r];
  f && (u || (y = q6(f, `.${s.slideClass}, swiper-slide`)[0], s.loop && !y && (y = t[0]), m = F6(f, `.${s.slideClass}, swiper-slide`)[0], s.loop && !m === 0 && (m = t[t.length - 1]))), t.forEach((v) => {
    Uh(v, v === f, s.slideActiveClass), Uh(v, v === y, s.slideNextClass), Uh(v, v === m, s.slidePrevClass);
  }), e.emitSlidesClasses();
}
const Zc = (e, t) => {
  if (!e || e.destroyed || !e.params) return;
  const s = () => e.isElement ? "swiper-slide" : `.${e.params.slideClass}`, i = t.closest(s());
  if (i) {
    let r = i.querySelector(`.${e.params.lazyPreloaderClass}`);
    !r && e.isElement && (i.shadowRoot ? r = i.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`) : requestAnimationFrame(() => {
      i.shadowRoot && (r = i.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`), r && !r.lazyPreloaderManaged && r.remove());
    })), r && !r.lazyPreloaderManaged && r.remove();
  }
}, Ih = (e, t) => {
  if (!e.slides[t]) return;
  const s = e.slides[t].querySelector('[loading="lazy"]');
  s && s.removeAttribute("loading");
}, Pm = (e) => {
  if (!e || e.destroyed || !e.params) return;
  let t = e.params.lazyPreloadPrevNext;
  const s = e.slides.length;
  if (!s || !t || t < 0) return;
  t = Math.min(t, s);
  const i = e.params.slidesPerView === "auto" ? e.slidesPerViewDynamic() : Math.ceil(e.params.slidesPerView), r = e.activeIndex;
  if (e.params.grid && e.params.grid.rows > 1) {
    const u = r, d = [u - t];
    d.push(...Array.from({ length: t }).map((f, m) => u + i + m)), e.slides.forEach((f, m) => {
      d.includes(f.column) && Ih(e, m);
    });
    return;
  }
  const l = r + i - 1;
  if (e.params.rewind || e.params.loop) for (let u = r - t; u <= l + t; u += 1) {
    const d = (u % s + s) % s;
    (d < r || d > l) && Ih(e, d);
  }
  else for (let u = Math.max(r - t, 0); u <= Math.min(l + t, s - 1); u += 1) u !== r && (u > l || u < r) && Ih(e, u);
};
function oP(e) {
  const { slidesGrid: t, params: s } = e, i = e.rtlTranslate ? e.translate : -e.translate;
  let r;
  for (let l = 0; l < t.length; l += 1) typeof t[l + 1] < "u" ? i >= t[l] && i < t[l + 1] - (t[l + 1] - t[l]) / 2 ? r = l : i >= t[l] && i < t[l + 1] && (r = l + 1) : i >= t[l] && (r = l);
  return s.normalizeSlideIndex && (r < 0 || typeof r > "u") && (r = 0), r;
}
function lP(e) {
  const t = this, s = t.rtlTranslate ? t.translate : -t.translate, { snapGrid: i, params: r, activeIndex: l, realIndex: u, snapIndex: d } = t;
  let f = e, m;
  const y = (x) => {
    let T = x - t.virtual.slidesBefore;
    return T < 0 && (T = t.virtual.slides.length + T), T >= t.virtual.slides.length && (T -= t.virtual.slides.length), T;
  };
  if (typeof f > "u" && (f = oP(t)), i.indexOf(s) >= 0) m = i.indexOf(s);
  else {
    const x = Math.min(r.slidesPerGroupSkip, f);
    m = x + Math.floor((f - x) / r.slidesPerGroup);
  }
  if (m >= i.length && (m = i.length - 1), f === l && !t.params.loop) {
    m !== d && (t.snapIndex = m, t.emit("snapIndexChange"));
    return;
  }
  if (f === l && t.params.loop && t.virtual && t.params.virtual.enabled) {
    t.realIndex = y(f);
    return;
  }
  const v = t.grid && r.grid && r.grid.rows > 1;
  let b;
  if (t.virtual && r.virtual.enabled) r.loop ? b = y(f) : b = f;
  else if (v) {
    const x = t.slides.find((S) => S.column === f);
    let T = parseInt(x.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(T) && (T = Math.max(t.slides.indexOf(x), 0)), b = Math.floor(T / r.grid.rows);
  } else if (t.slides[f]) {
    const x = t.slides[f].getAttribute("data-swiper-slide-index");
    x ? b = parseInt(x, 10) : b = f;
  } else b = f;
  Object.assign(t, { previousSnapIndex: d, snapIndex: m, previousRealIndex: u, realIndex: b, previousIndex: l, activeIndex: f }), t.initialized && Pm(t), t.emit("activeIndexChange"), t.emit("snapIndexChange"), (t.initialized || t.params.runCallbacksOnInit) && (u !== b && t.emit("realIndexChange"), t.emit("slideChange"));
}
function cP(e, t) {
  const s = this, i = s.params;
  let r = e.closest(`.${i.slideClass}, swiper-slide`);
  !r && s.isElement && t && t.length > 1 && t.includes(e) && [...t.slice(t.indexOf(e) + 1, t.length)].forEach((d) => {
    !r && d.matches && d.matches(`.${i.slideClass}, swiper-slide`) && (r = d);
  });
  let l = false, u;
  if (r) {
    for (let d = 0; d < s.slides.length; d += 1) if (s.slides[d] === r) {
      l = true, u = d;
      break;
    }
  }
  if (r && l) s.clickedSlide = r, s.virtual && s.params.virtual.enabled ? s.clickedIndex = parseInt(r.getAttribute("data-swiper-slide-index"), 10) : s.clickedIndex = u;
  else {
    s.clickedSlide = void 0, s.clickedIndex = void 0;
    return;
  }
  i.slideToClickedSlide && s.clickedIndex !== void 0 && s.clickedIndex !== s.activeIndex && s.slideToClickedSlide();
}
var uP = { updateSize: eP, updateSlides: tP, updateAutoHeight: nP, updateSlidesOffset: sP, updateSlidesProgress: iP, updateProgress: aP, updateSlidesClasses: rP, updateActiveIndex: lP, updateClickedSlide: cP };
function dP(e = this.isHorizontal() ? "x" : "y") {
  const t = this, { params: s, rtlTranslate: i, translate: r, wrapperEl: l } = t;
  if (s.virtualTranslate) return i ? -r : r;
  if (s.cssMode) return r;
  let u = U6(l, e);
  return u += t.cssOverflowAdjustment(), i && (u = -u), u || 0;
}
function fP(e, t) {
  const s = this, { rtlTranslate: i, params: r, wrapperEl: l, progress: u } = s;
  let d = 0, f = 0;
  const m = 0;
  s.isHorizontal() ? d = i ? -e : e : f = e, r.roundLengths && (d = Math.floor(d), f = Math.floor(f)), s.previousTranslate = s.translate, s.translate = s.isHorizontal() ? d : f, r.cssMode ? l[s.isHorizontal() ? "scrollLeft" : "scrollTop"] = s.isHorizontal() ? -d : -f : r.virtualTranslate || (s.isHorizontal() ? d -= s.cssOverflowAdjustment() : f -= s.cssOverflowAdjustment(), l.style.transform = `translate3d(${d}px, ${f}px, ${m}px)`);
  let y;
  const v = s.maxTranslate() - s.minTranslate();
  v === 0 ? y = 0 : y = (e - s.minTranslate()) / v, y !== u && s.updateProgress(e), s.emit("setTranslate", s.translate, t);
}
function hP() {
  return -this.snapGrid[0];
}
function mP() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function pP(e = 0, t = this.params.speed, s = true, i = true, r) {
  const l = this, { params: u, wrapperEl: d } = l;
  if (l.animating && u.preventInteractionOnTransition) return false;
  const f = l.minTranslate(), m = l.maxTranslate();
  let y;
  if (i && e > f ? y = f : i && e < m ? y = m : y = e, l.updateProgress(y), u.cssMode) {
    const v = l.isHorizontal();
    if (t === 0) d[v ? "scrollLeft" : "scrollTop"] = -y;
    else {
      if (!l.support.smoothScroll) return oC({ swiper: l, targetPosition: -y, side: v ? "left" : "top" }), true;
      d.scrollTo({ [v ? "left" : "top"]: -y, behavior: "smooth" });
    }
    return true;
  }
  return t === 0 ? (l.setTransition(0), l.setTranslate(y), s && (l.emit("beforeTransitionStart", t, r), l.emit("transitionEnd"))) : (l.setTransition(t), l.setTranslate(y), s && (l.emit("beforeTransitionStart", t, r), l.emit("transitionStart")), l.animating || (l.animating = true, l.onTranslateToWrapperTransitionEnd || (l.onTranslateToWrapperTransitionEnd = function(b) {
    !l || l.destroyed || b.target === this && (l.wrapperEl.removeEventListener("transitionend", l.onTranslateToWrapperTransitionEnd), l.onTranslateToWrapperTransitionEnd = null, delete l.onTranslateToWrapperTransitionEnd, l.animating = false, s && l.emit("transitionEnd"));
  }), l.wrapperEl.addEventListener("transitionend", l.onTranslateToWrapperTransitionEnd))), true;
}
var gP = { getTranslate: dP, setTranslate: fP, minTranslate: hP, maxTranslate: mP, translateTo: pP };
function yP(e, t) {
  const s = this;
  s.params.cssMode || (s.wrapperEl.style.transitionDuration = `${e}ms`, s.wrapperEl.style.transitionDelay = e === 0 ? "0ms" : ""), s.emit("setTransition", e, t);
}
function fC({ swiper: e, runCallbacks: t, direction: s, step: i }) {
  const { activeIndex: r, previousIndex: l } = e;
  let u = s;
  u || (r > l ? u = "next" : r < l ? u = "prev" : u = "reset"), e.emit(`transition${i}`), t && u === "reset" ? e.emit(`slideResetTransition${i}`) : t && r !== l && (e.emit(`slideChangeTransition${i}`), u === "next" ? e.emit(`slideNextTransition${i}`) : e.emit(`slidePrevTransition${i}`));
}
function vP(e = true, t) {
  const s = this, { params: i } = s;
  i.cssMode || (i.autoHeight && s.updateAutoHeight(), fC({ swiper: s, runCallbacks: e, direction: t, step: "Start" }));
}
function xP(e = true, t) {
  const s = this, { params: i } = s;
  s.animating = false, !i.cssMode && (s.setTransition(0), fC({ swiper: s, runCallbacks: e, direction: t, step: "End" }));
}
var bP = { setTransition: yP, transitionStart: vP, transitionEnd: xP };
function wP(e = 0, t, s = true, i, r) {
  typeof e == "string" && (e = parseInt(e, 10));
  const l = this;
  let u = e;
  u < 0 && (u = 0);
  const { params: d, snapGrid: f, slidesGrid: m, previousIndex: y, activeIndex: v, rtlTranslate: b, wrapperEl: x, enabled: T } = l;
  if (!T && !i && !r || l.destroyed || l.animating && d.preventInteractionOnTransition) return false;
  typeof t > "u" && (t = l.params.speed);
  const S = Math.min(l.params.slidesPerGroupSkip, u);
  let C = S + Math.floor((u - S) / l.params.slidesPerGroup);
  C >= f.length && (C = f.length - 1);
  const _ = -f[C];
  if (d.normalizeSlideIndex) for (let H = 0; H < m.length; H += 1) {
    const k = -Math.floor(_ * 100), J = Math.floor(m[H] * 100), G = Math.floor(m[H + 1] * 100);
    typeof m[H + 1] < "u" ? k >= J && k < G - (G - J) / 2 ? u = H : k >= J && k < G && (u = H + 1) : k >= J && (u = H);
  }
  if (l.initialized && u !== v && (!l.allowSlideNext && (b ? _ > l.translate && _ > l.minTranslate() : _ < l.translate && _ < l.minTranslate()) || !l.allowSlidePrev && _ > l.translate && _ > l.maxTranslate() && (v || 0) !== u)) return false;
  u !== (y || 0) && s && l.emit("beforeSlideChangeStart"), l.updateProgress(_);
  let M;
  u > v ? M = "next" : u < v ? M = "prev" : M = "reset";
  const j = l.virtual && l.params.virtual.enabled;
  if (!(j && r) && (b && -_ === l.translate || !b && _ === l.translate)) return l.updateActiveIndex(u), d.autoHeight && l.updateAutoHeight(), l.updateSlidesClasses(), d.effect !== "slide" && l.setTranslate(_), M !== "reset" && (l.transitionStart(s, M), l.transitionEnd(s, M)), false;
  if (d.cssMode) {
    const H = l.isHorizontal(), k = b ? _ : -_;
    if (t === 0) j && (l.wrapperEl.style.scrollSnapType = "none", l._immediateVirtual = true), j && !l._cssModeVirtualInitialSet && l.params.initialSlide > 0 ? (l._cssModeVirtualInitialSet = true, requestAnimationFrame(() => {
      x[H ? "scrollLeft" : "scrollTop"] = k;
    })) : x[H ? "scrollLeft" : "scrollTop"] = k, j && requestAnimationFrame(() => {
      l.wrapperEl.style.scrollSnapType = "", l._immediateVirtual = false;
    });
    else {
      if (!l.support.smoothScroll) return oC({ swiper: l, targetPosition: k, side: H ? "left" : "top" }), true;
      x.scrollTo({ [H ? "left" : "top"]: k, behavior: "smooth" });
    }
    return true;
  }
  const B = dC().isSafari;
  return j && !r && B && l.isElement && l.virtual.update(false, false, u), l.setTransition(t), l.setTranslate(_), l.updateActiveIndex(u), l.updateSlidesClasses(), l.emit("beforeTransitionStart", t, i), l.transitionStart(s, M), t === 0 ? l.transitionEnd(s, M) : l.animating || (l.animating = true, l.onSlideToWrapperTransitionEnd || (l.onSlideToWrapperTransitionEnd = function(k) {
    !l || l.destroyed || k.target === this && (l.wrapperEl.removeEventListener("transitionend", l.onSlideToWrapperTransitionEnd), l.onSlideToWrapperTransitionEnd = null, delete l.onSlideToWrapperTransitionEnd, l.transitionEnd(s, M));
  }), l.wrapperEl.addEventListener("transitionend", l.onSlideToWrapperTransitionEnd)), true;
}
function SP(e = 0, t, s = true, i) {
  typeof e == "string" && (e = parseInt(e, 10));
  const r = this;
  if (r.destroyed) return;
  typeof t > "u" && (t = r.params.speed);
  const l = r.grid && r.params.grid && r.params.grid.rows > 1;
  let u = e;
  if (r.params.loop) if (r.virtual && r.params.virtual.enabled) u = u + r.virtual.slidesBefore;
  else {
    let d;
    if (l) {
      const S = u * r.params.grid.rows;
      d = r.slides.find((C) => C.getAttribute("data-swiper-slide-index") * 1 === S).column;
    } else d = r.getSlideIndexByData(u);
    const f = l ? Math.ceil(r.slides.length / r.params.grid.rows) : r.slides.length, { centeredSlides: m, slidesOffsetBefore: y, slidesOffsetAfter: v } = r.params, b = m || !!y || !!v;
    let x = r.params.slidesPerView;
    x === "auto" ? x = r.slidesPerViewDynamic() : (x = Math.ceil(parseFloat(r.params.slidesPerView, 10)), b && x % 2 === 0 && (x = x + 1));
    let T = f - d < x;
    if (b && (T = T || d < Math.ceil(x / 2)), i && b && r.params.slidesPerView !== "auto" && !l && (T = false), T) {
      const S = b ? d < r.activeIndex ? "prev" : "next" : d - r.activeIndex - 1 < r.params.slidesPerView ? "next" : "prev";
      r.loopFix({ direction: S, slideTo: true, activeSlideIndex: S === "next" ? d + 1 : d - f + 1, slideRealIndex: S === "next" ? r.realIndex : void 0 });
    }
    if (l) {
      const S = u * r.params.grid.rows;
      u = r.slides.find((C) => C.getAttribute("data-swiper-slide-index") * 1 === S).column;
    } else u = r.getSlideIndexByData(u);
  }
  return requestAnimationFrame(() => {
    r.slideTo(u, t, s, i);
  }), r;
}
function TP(e, t = true, s) {
  const i = this, { enabled: r, params: l, animating: u } = i;
  if (!r || i.destroyed) return i;
  typeof e > "u" && (e = i.params.speed);
  let d = l.slidesPerGroup;
  l.slidesPerView === "auto" && l.slidesPerGroup === 1 && l.slidesPerGroupAuto && (d = Math.max(i.slidesPerViewDynamic("current", true), 1));
  const f = i.activeIndex < l.slidesPerGroupSkip ? 1 : d, m = i.virtual && l.virtual.enabled;
  if (l.loop) {
    if (u && !m && l.loopPreventsSliding) return false;
    if (i.loopFix({ direction: "next" }), i._clientLeft = i.wrapperEl.clientLeft, i.activeIndex === i.slides.length - 1 && l.cssMode) return requestAnimationFrame(() => {
      i.slideTo(i.activeIndex + f, e, t, s);
    }), true;
  }
  return l.rewind && i.isEnd ? i.slideTo(0, e, t, s) : i.slideTo(i.activeIndex + f, e, t, s);
}
function CP(e, t = true, s) {
  const i = this, { params: r, snapGrid: l, slidesGrid: u, rtlTranslate: d, enabled: f, animating: m } = i;
  if (!f || i.destroyed) return i;
  typeof e > "u" && (e = i.params.speed);
  const y = i.virtual && r.virtual.enabled;
  if (r.loop) {
    if (m && !y && r.loopPreventsSliding) return false;
    i.loopFix({ direction: "prev" }), i._clientLeft = i.wrapperEl.clientLeft;
  }
  const v = d ? i.translate : -i.translate;
  function b(M) {
    return M < 0 ? -Math.floor(Math.abs(M)) : Math.floor(M);
  }
  const x = b(v), T = l.map((M) => b(M)), S = r.freeMode && r.freeMode.enabled;
  let C = l[T.indexOf(x) - 1];
  if (typeof C > "u" && (r.cssMode || S)) {
    let M;
    l.forEach((j, P) => {
      x >= j && (M = P);
    }), typeof M < "u" && (C = S ? l[M] : l[M > 0 ? M - 1 : M]);
  }
  let _ = 0;
  if (typeof C < "u" && (_ = u.indexOf(C), _ < 0 && (_ = i.activeIndex - 1), r.slidesPerView === "auto" && r.slidesPerGroup === 1 && r.slidesPerGroupAuto && (_ = _ - i.slidesPerViewDynamic("previous", true) + 1, _ = Math.max(_, 0))), r.rewind && i.isBeginning) {
    const M = i.params.virtual && i.params.virtual.enabled && i.virtual ? i.virtual.slides.length - 1 : i.slides.length - 1;
    return i.slideTo(M, e, t, s);
  } else if (r.loop && i.activeIndex === 0 && r.cssMode) return requestAnimationFrame(() => {
    i.slideTo(_, e, t, s);
  }), true;
  return i.slideTo(_, e, t, s);
}
function EP(e, t = true, s) {
  const i = this;
  if (!i.destroyed) return typeof e > "u" && (e = i.params.speed), i.slideTo(i.activeIndex, e, t, s);
}
function AP(e, t = true, s, i = 0.5) {
  const r = this;
  if (r.destroyed) return;
  typeof e > "u" && (e = r.params.speed);
  let l = r.activeIndex;
  const u = Math.min(r.params.slidesPerGroupSkip, l), d = u + Math.floor((l - u) / r.params.slidesPerGroup), f = r.rtlTranslate ? r.translate : -r.translate;
  if (f >= r.snapGrid[d]) {
    const m = r.snapGrid[d], y = r.snapGrid[d + 1];
    f - m > (y - m) * i && (l += r.params.slidesPerGroup);
  } else {
    const m = r.snapGrid[d - 1], y = r.snapGrid[d];
    f - m <= (y - m) * i && (l -= r.params.slidesPerGroup);
  }
  return l = Math.max(l, 0), l = Math.min(l, r.slidesGrid.length - 1), r.slideTo(l, e, t, s);
}
function NP() {
  const e = this;
  if (e.destroyed) return;
  const { params: t, slidesEl: s } = e, i = t.slidesPerView === "auto" ? e.slidesPerViewDynamic() : t.slidesPerView;
  let r = e.getSlideIndexWhenGrid(e.clickedIndex), l;
  const u = e.isElement ? "swiper-slide" : `.${t.slideClass}`, d = e.grid && e.params.grid && e.params.grid.rows > 1;
  if (t.loop) {
    if (e.animating) return;
    l = parseInt(e.clickedSlide.getAttribute("data-swiper-slide-index"), 10), t.centeredSlides ? e.slideToLoop(l) : r > (d ? (e.slides.length - i) / 2 - (e.params.grid.rows - 1) : e.slides.length - i) ? (e.loopFix(), r = e.getSlideIndex(Ps(s, `${u}[data-swiper-slide-index="${l}"]`)[0]), rC(() => {
      e.slideTo(r);
    })) : e.slideTo(r);
  } else e.slideTo(r);
}
var _P = { slideTo: wP, slideToLoop: SP, slideNext: TP, slidePrev: CP, slideReset: EP, slideToClosest: AP, slideToClickedSlide: NP };
function jP(e, t) {
  const s = this, { params: i, slidesEl: r } = s;
  if (!i.loop || s.virtual && s.params.virtual.enabled) return;
  const l = () => {
    Ps(r, `.${i.slideClass}, swiper-slide`).forEach((T, S) => {
      T.setAttribute("data-swiper-slide-index", S);
    });
  }, u = () => {
    const x = Ps(r, `.${i.slideBlankClass}`);
    x.forEach((T) => {
      T.remove();
    }), x.length > 0 && (s.recalcSlides(), s.updateSlides());
  }, d = s.grid && i.grid && i.grid.rows > 1;
  i.loopAddBlankSlides && (i.slidesPerGroup > 1 || d) && u();
  const f = i.slidesPerGroup * (d ? i.grid.rows : 1), m = s.slides.length % f !== 0, y = d && s.slides.length % i.grid.rows !== 0, v = (x) => {
    for (let T = 0; T < x; T += 1) {
      const S = s.isElement ? Dm("swiper-slide", [i.slideBlankClass]) : Dm("div", [i.slideClass, i.slideBlankClass]);
      s.slidesEl.append(S);
    }
  };
  if (m) {
    if (i.loopAddBlankSlides) {
      const x = f - s.slides.length % f;
      v(x), s.recalcSlides(), s.updateSlides();
    } else hu("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    l();
  } else if (y) {
    if (i.loopAddBlankSlides) {
      const x = i.grid.rows - s.slides.length % i.grid.rows;
      v(x), s.recalcSlides(), s.updateSlides();
    } else hu("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    l();
  } else l();
  const b = i.centeredSlides || !!i.slidesOffsetBefore || !!i.slidesOffsetAfter;
  s.loopFix({ slideRealIndex: e, direction: b ? void 0 : "next", initial: t });
}
function MP({ slideRealIndex: e, slideTo: t = true, direction: s, setTranslate: i, activeSlideIndex: r, initial: l, byController: u, byMousewheel: d } = {}) {
  const f = this;
  if (!f.params.loop) return;
  f.emit("beforeLoopFix");
  const { slides: m, allowSlidePrev: y, allowSlideNext: v, slidesEl: b, params: x } = f, { centeredSlides: T, slidesOffsetBefore: S, slidesOffsetAfter: C, initialSlide: _ } = x, M = T || !!S || !!C;
  if (f.allowSlidePrev = true, f.allowSlideNext = true, f.virtual && x.virtual.enabled) {
    t && (!M && f.snapIndex === 0 ? f.slideTo(f.virtual.slides.length, 0, false, true) : M && f.snapIndex < x.slidesPerView ? f.slideTo(f.virtual.slides.length + f.snapIndex, 0, false, true) : f.snapIndex === f.snapGrid.length - 1 && f.slideTo(f.virtual.slidesBefore, 0, false, true)), f.allowSlidePrev = y, f.allowSlideNext = v, f.emit("loopFix");
    return;
  }
  let j = x.slidesPerView;
  j === "auto" ? j = f.slidesPerViewDynamic() : (j = Math.ceil(parseFloat(x.slidesPerView, 10)), M && j % 2 === 0 && (j = j + 1));
  const P = x.slidesPerGroupAuto ? j : x.slidesPerGroup;
  let O = M ? Math.max(P, Math.ceil(j / 2)) : P;
  O % P !== 0 && (O += P - O % P), O += x.loopAdditionalSlides, f.loopedSlides = O;
  const B = f.grid && x.grid && x.grid.rows > 1;
  m.length < j + O || f.params.effect === "cards" && m.length < j + O * 2 ? hu("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters") : B && x.grid.fill === "row" && hu("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
  const H = [], k = [], J = B ? Math.ceil(m.length / x.grid.rows) : m.length, G = l && J - _ < j && !M;
  let K = G ? _ : f.activeIndex;
  typeof r > "u" ? r = f.getSlideIndex(m.find((L) => L.classList.contains(x.slideActiveClass))) : K = r;
  const Q = s === "next" || !s, ae = s === "prev" || !s;
  let W = 0, re = 0;
  const I = (B ? m[r].column : r) + (M && typeof i > "u" ? -j / 2 + 0.5 : 0);
  if (I < O) {
    W = Math.max(O - I, P);
    for (let L = 0; L < O - I; L += 1) {
      const te = L - Math.floor(L / J) * J;
      if (B) {
        const N = J - te - 1;
        for (let ee = m.length - 1; ee >= 0; ee -= 1) m[ee].column === N && H.push(ee);
      } else H.push(J - te - 1);
    }
  } else if (I + j > J - O) {
    re = Math.max(I - (J - O * 2), P), G && (re = Math.max(re, j - J + _ + 1));
    for (let L = 0; L < re; L += 1) {
      const te = L - Math.floor(L / J) * J;
      B ? m.forEach((N, ee) => {
        N.column === te && k.push(ee);
      }) : k.push(te);
    }
  }
  if (f.__preventObserver__ = true, requestAnimationFrame(() => {
    f.__preventObserver__ = false;
  }), f.params.effect === "cards" && m.length < j + O * 2 && (k.includes(r) && k.splice(k.indexOf(r), 1), H.includes(r) && H.splice(H.indexOf(r), 1)), ae && H.forEach((L) => {
    m[L].swiperLoopMoveDOM = true, b.prepend(m[L]), m[L].swiperLoopMoveDOM = false;
  }), Q && k.forEach((L) => {
    m[L].swiperLoopMoveDOM = true, b.append(m[L]), m[L].swiperLoopMoveDOM = false;
  }), f.recalcSlides(), x.slidesPerView === "auto" ? f.updateSlides() : B && (H.length > 0 && ae || k.length > 0 && Q) && f.slides.forEach((L, te) => {
    f.grid.updateSlide(te, L, f.slides);
  }), x.watchSlidesProgress && f.updateSlidesOffset(), t) {
    if (H.length > 0 && ae) {
      if (typeof e > "u") {
        const L = f.slidesGrid[K], N = f.slidesGrid[K + W] - L;
        d ? f.setTranslate(f.translate - N) : (f.slideTo(K + Math.ceil(W), 0, false, true), i && (f.touchEventsData.startTranslate = f.touchEventsData.startTranslate - N, f.touchEventsData.currentTranslate = f.touchEventsData.currentTranslate - N));
      } else if (i) {
        const L = B ? H.length / x.grid.rows : H.length;
        f.slideTo(f.activeIndex + L, 0, false, true), f.touchEventsData.currentTranslate = f.translate;
      }
    } else if (k.length > 0 && Q) if (typeof e > "u") {
      const L = f.slidesGrid[K], N = f.slidesGrid[K - re] - L;
      d ? f.setTranslate(f.translate - N) : (f.slideTo(K - re, 0, false, true), i && (f.touchEventsData.startTranslate = f.touchEventsData.startTranslate - N, f.touchEventsData.currentTranslate = f.touchEventsData.currentTranslate - N));
    } else {
      const L = B ? k.length / x.grid.rows : k.length;
      f.slideTo(f.activeIndex - L, 0, false, true);
    }
  }
  if (f.allowSlidePrev = y, f.allowSlideNext = v, f.controller && f.controller.control && !u) {
    const L = { slideRealIndex: e, direction: s, setTranslate: i, activeSlideIndex: r, byController: true };
    Array.isArray(f.controller.control) ? f.controller.control.forEach((te) => {
      !te.destroyed && te.params.loop && te.loopFix({ ...L, slideTo: te.params.slidesPerView === x.slidesPerView ? t : false });
    }) : f.controller.control instanceof f.constructor && f.controller.control.params.loop && f.controller.control.loopFix({ ...L, slideTo: f.controller.control.params.slidesPerView === x.slidesPerView ? t : false });
  }
  f.emit("loopFix");
}
function kP() {
  const e = this, { params: t, slidesEl: s } = e;
  if (!t.loop || !s || e.virtual && e.params.virtual.enabled) return;
  e.recalcSlides();
  const i = [];
  e.slides.forEach((r) => {
    const l = typeof r.swiperSlideIndex > "u" ? r.getAttribute("data-swiper-slide-index") * 1 : r.swiperSlideIndex;
    i[l] = r;
  }), e.slides.forEach((r) => {
    r.removeAttribute("data-swiper-slide-index");
  }), i.forEach((r) => {
    s.append(r);
  }), e.recalcSlides(), e.slideTo(e.realIndex, 0);
}
var OP = { loopCreate: jP, loopFix: MP, loopDestroy: kP };
function RP(e) {
  const t = this;
  if (!t.params.simulateTouch || t.params.watchOverflow && t.isLocked || t.params.cssMode) return;
  const s = t.params.touchEventsTarget === "container" ? t.el : t.wrapperEl;
  t.isElement && (t.__preventObserver__ = true), s.style.cursor = "move", s.style.cursor = e ? "grabbing" : "grab", t.isElement && requestAnimationFrame(() => {
    t.__preventObserver__ = false;
  });
}
function DP() {
  const e = this;
  e.params.watchOverflow && e.isLocked || e.params.cssMode || (e.isElement && (e.__preventObserver__ = true), e[e.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "", e.isElement && requestAnimationFrame(() => {
    e.__preventObserver__ = false;
  }));
}
var PP = { setGrabCursor: RP, unsetGrabCursor: DP };
function VP(e, t = this) {
  function s(i) {
    if (!i || i === fs() || i === Wt()) return null;
    i.assignedSlot && (i = i.assignedSlot);
    const r = i.closest(e);
    return !r && !i.getRootNode ? null : r || s(i.getRootNode().host);
  }
  return s(t);
}
function A1(e, t, s) {
  const i = Wt(), { params: r } = e, l = r.edgeSwipeDetection, u = r.edgeSwipeThreshold;
  return l && (s <= u || s >= i.innerWidth - u) ? l === "prevent" ? (t.preventDefault(), true) : false : true;
}
function LP(e) {
  const t = this, s = fs();
  let i = e;
  i.originalEvent && (i = i.originalEvent);
  const r = t.touchEventsData;
  if (i.type === "pointerdown") {
    if (r.pointerId !== null && r.pointerId !== i.pointerId) return;
    r.pointerId = i.pointerId;
  } else i.type === "touchstart" && i.targetTouches.length === 1 && (r.touchId = i.targetTouches[0].identifier);
  if (i.type === "touchstart") {
    A1(t, i, i.targetTouches[0].pageX);
    return;
  }
  const { params: l, touches: u, enabled: d } = t;
  if (!d || !l.simulateTouch && i.pointerType === "mouse" || t.animating && l.preventInteractionOnTransition) return;
  !t.animating && l.cssMode && l.loop && t.loopFix();
  let f = i.target;
  if (l.touchEventsTarget === "wrapper" && !G6(f, t.wrapperEl) || "which" in i && i.which === 3 || "button" in i && i.button > 0 || r.isTouched && r.isMoved) return;
  const m = !!l.noSwipingClass && l.noSwipingClass !== "", y = i.composedPath ? i.composedPath() : i.path;
  m && i.target && i.target.shadowRoot && y && (f = y[0]);
  const v = l.noSwipingSelector ? l.noSwipingSelector : `.${l.noSwipingClass}`, b = !!(i.target && i.target.shadowRoot);
  if (l.noSwiping && (b ? VP(v, f) : f.closest(v))) {
    t.allowClick = true;
    return;
  }
  if (l.swipeHandler && !f.closest(l.swipeHandler)) return;
  u.currentX = i.pageX, u.currentY = i.pageY;
  const x = u.currentX, T = u.currentY;
  if (!A1(t, i, x)) return;
  Object.assign(r, { isTouched: true, isMoved: false, allowTouchCallbacks: true, isScrolling: void 0, startMoving: void 0 }), u.startX = x, u.startY = T, r.touchStartTime = fu(), t.allowClick = true, t.updateSize(), t.swipeDirection = void 0, l.threshold > 0 && (r.allowThresholdMove = false);
  let S = true;
  f.matches(r.focusableElements) && (S = false, f.nodeName === "SELECT" && (r.isTouched = false)), s.activeElement && s.activeElement.matches(r.focusableElements) && s.activeElement !== f && (i.pointerType === "mouse" || i.pointerType !== "mouse" && !f.matches(r.focusableElements)) && s.activeElement.blur();
  const C = S && t.allowTouchMove && l.touchStartPreventDefault;
  (l.touchStartForcePreventDefault || C) && !f.isContentEditable && i.preventDefault(), l.freeMode && l.freeMode.enabled && t.freeMode && t.animating && !l.cssMode && t.freeMode.onTouchStart(), t.emit("touchStart", i);
}
function zP(e) {
  const t = fs(), s = this, i = s.touchEventsData, { params: r, touches: l, rtlTranslate: u, enabled: d } = s;
  if (!d || !r.simulateTouch && e.pointerType === "mouse") return;
  let f = e;
  if (f.originalEvent && (f = f.originalEvent), f.type === "pointermove" && (i.touchId !== null || f.pointerId !== i.pointerId)) return;
  let m;
  if (f.type === "touchmove") {
    if (m = [...f.changedTouches].find((O) => O.identifier === i.touchId), !m || m.identifier !== i.touchId) return;
  } else m = f;
  if (!i.isTouched) {
    i.startMoving && i.isScrolling && s.emit("touchMoveOpposite", f);
    return;
  }
  const y = m.pageX, v = m.pageY;
  if (f.preventedByNestedSwiper) {
    l.startX = y, l.startY = v;
    return;
  }
  if (!s.allowTouchMove) {
    f.target.matches(i.focusableElements) || (s.allowClick = false), i.isTouched && (Object.assign(l, { startX: y, startY: v, currentX: y, currentY: v }), i.touchStartTime = fu());
    return;
  }
  if (r.touchReleaseOnEdges && !r.loop) if (s.isVertical()) {
    if (v < l.startY && s.translate <= s.maxTranslate() || v > l.startY && s.translate >= s.minTranslate()) {
      i.isTouched = false, i.isMoved = false;
      return;
    }
  } else {
    if (u && (y > l.startX && -s.translate <= s.maxTranslate() || y < l.startX && -s.translate >= s.minTranslate())) return;
    if (!u && (y < l.startX && s.translate <= s.maxTranslate() || y > l.startX && s.translate >= s.minTranslate())) return;
  }
  if (t.activeElement && t.activeElement.matches(i.focusableElements) && t.activeElement !== f.target && f.pointerType !== "mouse" && t.activeElement.blur(), t.activeElement && f.target === t.activeElement && f.target.matches(i.focusableElements)) {
    i.isMoved = true, s.allowClick = false;
    return;
  }
  i.allowTouchCallbacks && s.emit("touchMove", f), l.previousX = l.currentX, l.previousY = l.currentY, l.currentX = y, l.currentY = v;
  const b = l.currentX - l.startX, x = l.currentY - l.startY;
  if (s.params.threshold && Math.sqrt(b ** 2 + x ** 2) < s.params.threshold) return;
  if (typeof i.isScrolling > "u") {
    let O;
    s.isHorizontal() && l.currentY === l.startY || s.isVertical() && l.currentX === l.startX ? i.isScrolling = false : b * b + x * x >= 25 && (O = Math.atan2(Math.abs(x), Math.abs(b)) * 180 / Math.PI, i.isScrolling = s.isHorizontal() ? O > r.touchAngle : 90 - O > r.touchAngle);
  }
  if (i.isScrolling && s.emit("touchMoveOpposite", f), typeof i.startMoving > "u" && (l.currentX !== l.startX || l.currentY !== l.startY) && (i.startMoving = true), i.isScrolling || f.type === "touchmove" && i.preventTouchMoveFromPointerMove) {
    i.isTouched = false;
    return;
  }
  if (!i.startMoving) return;
  s.allowClick = false, !r.cssMode && f.cancelable && f.preventDefault(), r.touchMoveStopPropagation && !r.nested && f.stopPropagation();
  let T = s.isHorizontal() ? b : x, S = s.isHorizontal() ? l.currentX - l.previousX : l.currentY - l.previousY;
  r.oneWayMovement && (T = Math.abs(T) * (u ? 1 : -1), S = Math.abs(S) * (u ? 1 : -1)), l.diff = T, T *= r.touchRatio, u && (T = -T, S = -S);
  const C = s.touchesDirection;
  s.swipeDirection = T > 0 ? "prev" : "next", s.touchesDirection = S > 0 ? "prev" : "next";
  const _ = s.params.loop && !r.cssMode, M = s.touchesDirection === "next" && s.allowSlideNext || s.touchesDirection === "prev" && s.allowSlidePrev;
  if (!i.isMoved) {
    if (_ && M && s.loopFix({ direction: s.swipeDirection }), i.startTranslate = s.getTranslate(), s.setTransition(0), s.animating) {
      const O = new window.CustomEvent("transitionend", { bubbles: true, cancelable: true, detail: { bySwiperTouchMove: true } });
      s.wrapperEl.dispatchEvent(O);
    }
    i.allowMomentumBounce = false, r.grabCursor && (s.allowSlideNext === true || s.allowSlidePrev === true) && s.setGrabCursor(true), s.emit("sliderFirstMove", f);
  }
  if ((/* @__PURE__ */ new Date()).getTime(), r._loopSwapReset !== false && i.isMoved && i.allowThresholdMove && C !== s.touchesDirection && _ && M && Math.abs(T) >= 1) {
    Object.assign(l, { startX: y, startY: v, currentX: y, currentY: v, startTranslate: i.currentTranslate }), i.loopSwapReset = true, i.startTranslate = i.currentTranslate;
    return;
  }
  s.emit("sliderMove", f), i.isMoved = true, i.currentTranslate = T + i.startTranslate;
  let j = true, P = r.resistanceRatio;
  if (r.touchReleaseOnEdges && (P = 0), T > 0 ? (_ && M && i.allowThresholdMove && i.currentTranslate > (r.centeredSlides ? s.minTranslate() - s.slidesSizesGrid[s.activeIndex + 1] - (r.slidesPerView !== "auto" && s.slides.length - r.slidesPerView >= 2 ? s.slidesSizesGrid[s.activeIndex + 1] + s.params.spaceBetween : 0) - s.params.spaceBetween : s.minTranslate()) && s.loopFix({ direction: "prev", setTranslate: true, activeSlideIndex: 0 }), i.currentTranslate > s.minTranslate() && (j = false, r.resistance && (i.currentTranslate = s.minTranslate() - 1 + (-s.minTranslate() + i.startTranslate + T) ** P))) : T < 0 && (_ && M && i.allowThresholdMove && i.currentTranslate < (r.centeredSlides ? s.maxTranslate() + s.slidesSizesGrid[s.slidesSizesGrid.length - 1] + s.params.spaceBetween + (r.slidesPerView !== "auto" && s.slides.length - r.slidesPerView >= 2 ? s.slidesSizesGrid[s.slidesSizesGrid.length - 1] + s.params.spaceBetween : 0) : s.maxTranslate()) && s.loopFix({ direction: "next", setTranslate: true, activeSlideIndex: s.slides.length - (r.slidesPerView === "auto" ? s.slidesPerViewDynamic() : Math.ceil(parseFloat(r.slidesPerView, 10))) }), i.currentTranslate < s.maxTranslate() && (j = false, r.resistance && (i.currentTranslate = s.maxTranslate() + 1 - (s.maxTranslate() - i.startTranslate - T) ** P))), j && (f.preventedByNestedSwiper = true), !s.allowSlideNext && s.swipeDirection === "next" && i.currentTranslate < i.startTranslate && (i.currentTranslate = i.startTranslate), !s.allowSlidePrev && s.swipeDirection === "prev" && i.currentTranslate > i.startTranslate && (i.currentTranslate = i.startTranslate), !s.allowSlidePrev && !s.allowSlideNext && (i.currentTranslate = i.startTranslate), r.threshold > 0) if (Math.abs(T) > r.threshold || i.allowThresholdMove) {
    if (!i.allowThresholdMove) {
      i.allowThresholdMove = true, l.startX = l.currentX, l.startY = l.currentY, i.currentTranslate = i.startTranslate, l.diff = s.isHorizontal() ? l.currentX - l.startX : l.currentY - l.startY;
      return;
    }
  } else {
    i.currentTranslate = i.startTranslate;
    return;
  }
  !r.followFinger || r.cssMode || ((r.freeMode && r.freeMode.enabled && s.freeMode || r.watchSlidesProgress) && (s.updateActiveIndex(), s.updateSlidesClasses()), r.freeMode && r.freeMode.enabled && s.freeMode && s.freeMode.onTouchMove(), s.updateProgress(i.currentTranslate), s.setTranslate(i.currentTranslate));
}
function BP(e) {
  const t = this, s = t.touchEventsData;
  let i = e;
  i.originalEvent && (i = i.originalEvent);
  let r;
  if (i.type === "touchend" || i.type === "touchcancel") {
    if (r = [...i.changedTouches].find((O) => O.identifier === s.touchId), !r || r.identifier !== s.touchId) return;
  } else {
    if (s.touchId !== null || i.pointerId !== s.pointerId) return;
    r = i;
  }
  if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(i.type) && !(["pointercancel", "contextmenu"].includes(i.type) && (t.browser.isSafari || t.browser.isWebView))) return;
  s.pointerId = null, s.touchId = null;
  const { params: u, touches: d, rtlTranslate: f, slidesGrid: m, enabled: y } = t;
  if (!y || !u.simulateTouch && i.pointerType === "mouse") return;
  if (s.allowTouchCallbacks && t.emit("touchEnd", i), s.allowTouchCallbacks = false, !s.isTouched) {
    s.isMoved && u.grabCursor && t.setGrabCursor(false), s.isMoved = false, s.startMoving = false;
    return;
  }
  u.grabCursor && s.isMoved && s.isTouched && (t.allowSlideNext === true || t.allowSlidePrev === true) && t.setGrabCursor(false);
  const v = fu(), b = v - s.touchStartTime;
  if (t.allowClick) {
    const O = i.path || i.composedPath && i.composedPath();
    t.updateClickedSlide(O && O[0] || i.target, O), t.emit("tap click", i), b < 300 && v - s.lastClickTime < 300 && t.emit("doubleTap doubleClick", i);
  }
  if (s.lastClickTime = fu(), rC(() => {
    t.destroyed || (t.allowClick = true);
  }), !s.isTouched || !s.isMoved || !t.swipeDirection || d.diff === 0 && !s.loopSwapReset || s.currentTranslate === s.startTranslate && !s.loopSwapReset) {
    s.isTouched = false, s.isMoved = false, s.startMoving = false;
    return;
  }
  s.isTouched = false, s.isMoved = false, s.startMoving = false;
  let x;
  if (u.followFinger ? x = f ? t.translate : -t.translate : x = -s.currentTranslate, u.cssMode) return;
  if (u.freeMode && u.freeMode.enabled) {
    t.freeMode.onTouchEnd({ currentPos: x });
    return;
  }
  const T = x >= -t.maxTranslate() && !t.params.loop;
  let S = 0, C = t.slidesSizesGrid[0];
  for (let O = 0; O < m.length; O += O < u.slidesPerGroupSkip ? 1 : u.slidesPerGroup) {
    const B = O < u.slidesPerGroupSkip - 1 ? 1 : u.slidesPerGroup;
    typeof m[O + B] < "u" ? (T || x >= m[O] && x < m[O + B]) && (S = O, C = m[O + B] - m[O]) : (T || x >= m[O]) && (S = O, C = m[m.length - 1] - m[m.length - 2]);
  }
  let _ = null, M = null;
  u.rewind && (t.isBeginning ? M = u.virtual && u.virtual.enabled && t.virtual ? t.virtual.slides.length - 1 : t.slides.length - 1 : t.isEnd && (_ = 0));
  const j = (x - m[S]) / C, P = S < u.slidesPerGroupSkip - 1 ? 1 : u.slidesPerGroup;
  if (b > u.longSwipesMs) {
    if (!u.longSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.swipeDirection === "next" && (j >= u.longSwipesRatio ? t.slideTo(u.rewind && t.isEnd ? _ : S + P) : t.slideTo(S)), t.swipeDirection === "prev" && (j > 1 - u.longSwipesRatio ? t.slideTo(S + P) : M !== null && j < 0 && Math.abs(j) > u.longSwipesRatio ? t.slideTo(M) : t.slideTo(S));
  } else {
    if (!u.shortSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.navigation && (i.target === t.navigation.nextEl || i.target === t.navigation.prevEl) ? i.target === t.navigation.nextEl ? t.slideTo(S + P) : t.slideTo(S) : (t.swipeDirection === "next" && t.slideTo(_ !== null ? _ : S + P), t.swipeDirection === "prev" && t.slideTo(M !== null ? M : S));
  }
}
function N1() {
  const e = this, { params: t, el: s } = e;
  if (s && s.offsetWidth === 0) return;
  t.breakpoints && e.setBreakpoint();
  const { allowSlideNext: i, allowSlidePrev: r, snapGrid: l } = e, u = e.virtual && e.params.virtual.enabled;
  e.allowSlideNext = true, e.allowSlidePrev = true, e.updateSize(), e.updateSlides(), e.updateSlidesClasses();
  const d = u && t.loop;
  if ((t.slidesPerView === "auto" || t.slidesPerView > 1) && e.isEnd && !e.isBeginning && !e.params.centeredSlides && !d) {
    const f = u ? e.virtual.slides : e.slides;
    e.slideTo(f.length - 1, 0, false, true);
  } else e.params.loop && !u ? e.slideToLoop(e.realIndex, 0, false, true) : e.slideTo(e.activeIndex, 0, false, true);
  e.autoplay && e.autoplay.running && e.autoplay.paused && (clearTimeout(e.autoplay.resizeTimeout), e.autoplay.resizeTimeout = setTimeout(() => {
    e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.resume();
  }, 500)), e.allowSlidePrev = r, e.allowSlideNext = i, e.params.watchOverflow && l !== e.snapGrid && e.checkOverflow();
}
function UP(e) {
  const t = this;
  t.enabled && (t.allowClick || (t.params.preventClicks && e.preventDefault(), t.params.preventClicksPropagation && t.animating && (e.stopPropagation(), e.stopImmediatePropagation())));
}
function IP() {
  const e = this, { wrapperEl: t, rtlTranslate: s, enabled: i } = e;
  if (!i) return;
  e.previousTranslate = e.translate, e.isHorizontal() ? e.translate = -t.scrollLeft : e.translate = -t.scrollTop, e.translate === 0 && (e.translate = 0), e.updateActiveIndex(), e.updateSlidesClasses();
  let r;
  const l = e.maxTranslate() - e.minTranslate();
  l === 0 ? r = 0 : r = (e.translate - e.minTranslate()) / l, r !== e.progress && e.updateProgress(s ? -e.translate : e.translate), e.emit("setTranslate", e.translate, false);
}
function HP(e) {
  const t = this;
  Zc(t, e.target), !(t.params.cssMode || t.params.slidesPerView !== "auto" && !t.params.autoHeight) && t.update();
}
function GP() {
  const e = this;
  e.documentTouchHandlerProceeded || (e.documentTouchHandlerProceeded = true, e.params.touchReleaseOnEdges && (e.el.style.touchAction = "auto"));
}
const hC = (e, t) => {
  const s = fs(), { params: i, el: r, wrapperEl: l, device: u } = e, d = !!i.nested, f = t === "on" ? "addEventListener" : "removeEventListener", m = t;
  !r || typeof r == "string" || (s[f]("touchstart", e.onDocumentTouchStart, { passive: false, capture: d }), r[f]("touchstart", e.onTouchStart, { passive: false }), r[f]("pointerdown", e.onTouchStart, { passive: false }), s[f]("touchmove", e.onTouchMove, { passive: false, capture: d }), s[f]("pointermove", e.onTouchMove, { passive: false, capture: d }), s[f]("touchend", e.onTouchEnd, { passive: true }), s[f]("pointerup", e.onTouchEnd, { passive: true }), s[f]("pointercancel", e.onTouchEnd, { passive: true }), s[f]("touchcancel", e.onTouchEnd, { passive: true }), s[f]("pointerout", e.onTouchEnd, { passive: true }), s[f]("pointerleave", e.onTouchEnd, { passive: true }), s[f]("contextmenu", e.onTouchEnd, { passive: true }), (i.preventClicks || i.preventClicksPropagation) && r[f]("click", e.onClick, true), i.cssMode && l[f]("scroll", e.onScroll), i.updateOnWindowResize ? e[m](u.ios || u.android ? "resize orientationchange observerUpdate" : "resize observerUpdate", N1, true) : e[m]("observerUpdate", N1, true), r[f]("load", e.onLoad, { capture: true }));
};
function FP() {
  const e = this, { params: t } = e;
  e.onTouchStart = LP.bind(e), e.onTouchMove = zP.bind(e), e.onTouchEnd = BP.bind(e), e.onDocumentTouchStart = GP.bind(e), t.cssMode && (e.onScroll = IP.bind(e)), e.onClick = UP.bind(e), e.onLoad = HP.bind(e), hC(e, "on");
}
function qP() {
  hC(this, "off");
}
var $P = { attachEvents: FP, detachEvents: qP };
const _1 = (e, t) => e.grid && t.grid && t.grid.rows > 1;
function YP() {
  const e = this, { realIndex: t, initialized: s, params: i, el: r } = e, l = i.breakpoints;
  if (!l || l && Object.keys(l).length === 0) return;
  const u = fs(), d = i.breakpointsBase === "window" || !i.breakpointsBase ? i.breakpointsBase : "container", f = ["window", "container"].includes(i.breakpointsBase) || !i.breakpointsBase ? e.el : u.querySelector(i.breakpointsBase), m = e.getBreakpoint(l, d, f);
  if (!m || e.currentBreakpoint === m) return;
  const v = (m in l ? l[m] : void 0) || e.originalParams, b = _1(e, i), x = _1(e, v), T = e.params.grabCursor, S = v.grabCursor, C = i.enabled;
  b && !x ? (r.classList.remove(`${i.containerModifierClass}grid`, `${i.containerModifierClass}grid-column`), e.emitContainerClasses()) : !b && x && (r.classList.add(`${i.containerModifierClass}grid`), (v.grid.fill && v.grid.fill === "column" || !v.grid.fill && i.grid.fill === "column") && r.classList.add(`${i.containerModifierClass}grid-column`), e.emitContainerClasses()), T && !S ? e.unsetGrabCursor() : !T && S && e.setGrabCursor(), ["navigation", "pagination", "scrollbar"].forEach((B) => {
    if (typeof v[B] > "u") return;
    const H = i[B] && i[B].enabled, k = v[B] && v[B].enabled;
    H && !k && e[B].disable(), !H && k && e[B].enable();
  });
  const _ = v.direction && v.direction !== i.direction, M = i.loop && (v.slidesPerView !== i.slidesPerView || _), j = i.loop;
  _ && s && e.changeDirection(), xn(e.params, v);
  const P = e.params.enabled, O = e.params.loop;
  Object.assign(e, { allowTouchMove: e.params.allowTouchMove, allowSlideNext: e.params.allowSlideNext, allowSlidePrev: e.params.allowSlidePrev }), C && !P ? e.disable() : !C && P && e.enable(), e.currentBreakpoint = m, e.emit("_beforeBreakpoint", v), s && (M ? (e.loopDestroy(), e.loopCreate(t), e.updateSlides()) : !j && O ? (e.loopCreate(t), e.updateSlides()) : j && !O && e.loopDestroy()), e.emit("breakpoint", v);
}
function XP(e, t = "window", s) {
  if (!e || t === "container" && !s) return;
  let i = false;
  const r = Wt(), l = t === "window" ? r.innerHeight : s.clientHeight, u = Object.keys(e).map((d) => {
    if (typeof d == "string" && d.indexOf("@") === 0) {
      const f = parseFloat(d.substr(1));
      return { value: l * f, point: d };
    }
    return { value: d, point: d };
  });
  u.sort((d, f) => parseInt(d.value, 10) - parseInt(f.value, 10));
  for (let d = 0; d < u.length; d += 1) {
    const { point: f, value: m } = u[d];
    t === "window" ? r.matchMedia(`(min-width: ${m}px)`).matches && (i = f) : m <= s.clientWidth && (i = f);
  }
  return i || "max";
}
var ZP = { setBreakpoint: YP, getBreakpoint: XP };
function KP(e, t) {
  const s = [];
  return e.forEach((i) => {
    typeof i == "object" ? Object.keys(i).forEach((r) => {
      i[r] && s.push(t + r);
    }) : typeof i == "string" && s.push(t + i);
  }), s;
}
function QP() {
  const e = this, { classNames: t, params: s, rtl: i, el: r, device: l } = e, u = KP(["initialized", s.direction, { "free-mode": e.params.freeMode && s.freeMode.enabled }, { autoheight: s.autoHeight }, { rtl: i }, { grid: s.grid && s.grid.rows > 1 }, { "grid-column": s.grid && s.grid.rows > 1 && s.grid.fill === "column" }, { android: l.android }, { ios: l.ios }, { "css-mode": s.cssMode }, { centered: s.cssMode && s.centeredSlides }, { "watch-progress": s.watchSlidesProgress }], s.containerModifierClass);
  t.push(...u), r.classList.add(...t), e.emitContainerClasses();
}
function WP() {
  const e = this, { el: t, classNames: s } = e;
  !t || typeof t == "string" || (t.classList.remove(...s), e.emitContainerClasses());
}
var JP = { addClasses: QP, removeClasses: WP };
function eV() {
  const e = this, { isLocked: t, params: s } = e, { slidesOffsetBefore: i } = s;
  if (i) {
    const r = e.slides.length - 1, l = e.slidesGrid[r] + e.slidesSizesGrid[r] + i * 2;
    e.isLocked = e.size > l;
  } else e.isLocked = e.snapGrid.length === 1;
  s.allowSlideNext === true && (e.allowSlideNext = !e.isLocked), s.allowSlidePrev === true && (e.allowSlidePrev = !e.isLocked), t && t !== e.isLocked && (e.isEnd = false), t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock");
}
var tV = { checkOverflow: eV }, Vm = { init: true, direction: "horizontal", oneWayMovement: false, swiperElementNodeName: "SWIPER-CONTAINER", touchEventsTarget: "wrapper", initialSlide: 0, speed: 300, cssMode: false, updateOnWindowResize: true, resizeObserver: true, nested: false, createElements: false, eventsPrefix: "swiper", enabled: true, focusableElements: "input, select, option, textarea, button, video, label", width: null, height: null, preventInteractionOnTransition: false, userAgent: null, url: null, edgeSwipeDetection: false, edgeSwipeThreshold: 20, autoHeight: false, setWrapperSize: false, virtualTranslate: false, effect: "slide", breakpoints: void 0, breakpointsBase: "window", spaceBetween: 0, slidesPerView: 1, slidesPerGroup: 1, slidesPerGroupSkip: 0, slidesPerGroupAuto: false, centeredSlides: false, centeredSlidesBounds: false, slidesOffsetBefore: 0, slidesOffsetAfter: 0, normalizeSlideIndex: true, centerInsufficientSlides: false, snapToSlideEdge: false, watchOverflow: true, roundLengths: false, touchRatio: 1, touchAngle: 45, simulateTouch: true, shortSwipes: true, longSwipes: true, longSwipesRatio: 0.5, longSwipesMs: 300, followFinger: true, allowTouchMove: true, threshold: 5, touchMoveStopPropagation: false, touchStartPreventDefault: true, touchStartForcePreventDefault: false, touchReleaseOnEdges: false, uniqueNavElements: true, resistance: true, resistanceRatio: 0.85, watchSlidesProgress: false, grabCursor: false, preventClicks: true, preventClicksPropagation: true, slideToClickedSlide: false, loop: false, loopAddBlankSlides: true, loopAdditionalSlides: 0, loopPreventsSliding: true, rewind: false, allowSlidePrev: true, allowSlideNext: true, swipeHandler: null, noSwiping: true, noSwipingClass: "swiper-no-swiping", noSwipingSelector: null, passiveListeners: true, maxBackfaceHiddenSlides: 10, containerModifierClass: "swiper-", slideClass: "swiper-slide", slideBlankClass: "swiper-slide-blank", slideActiveClass: "swiper-slide-active", slideVisibleClass: "swiper-slide-visible", slideFullyVisibleClass: "swiper-slide-fully-visible", slideNextClass: "swiper-slide-next", slidePrevClass: "swiper-slide-prev", wrapperClass: "swiper-wrapper", lazyPreloaderClass: "swiper-lazy-preloader", lazyPreloadPrevNext: 0, runCallbacksOnInit: true, _emitClasses: false };
function nV(e, t) {
  return function(i = {}) {
    const r = Object.keys(i)[0], l = i[r];
    if (typeof l != "object" || l === null) {
      xn(t, i);
      return;
    }
    if (e[r] === true && (e[r] = { enabled: true }), r === "navigation" && e[r] && e[r].enabled && !e[r].prevEl && !e[r].nextEl && (e[r].auto = true), ["pagination", "scrollbar"].indexOf(r) >= 0 && e[r] && e[r].enabled && !e[r].el && (e[r].auto = true), !(r in e && "enabled" in l)) {
      xn(t, i);
      return;
    }
    typeof e[r] == "object" && !("enabled" in e[r]) && (e[r].enabled = true), e[r] || (e[r] = { enabled: false }), xn(t, i);
  };
}
const Hh = { eventsEmitter: J6, update: uP, translate: gP, transition: bP, slide: _P, loop: OP, grabCursor: PP, events: $P, breakpoints: ZP, checkOverflow: tV, classes: JP }, Gh = {};
let ng = class Ds {
  constructor(...t) {
    let s, i;
    t.length === 1 && t[0].constructor && Object.prototype.toString.call(t[0]).slice(8, -1) === "Object" ? i = t[0] : [s, i] = t, i || (i = {}), i = xn({}, i), s && !i.el && (i.el = s);
    const r = fs();
    if (i.el && typeof i.el == "string" && r.querySelectorAll(i.el).length > 1) {
      const f = [];
      return r.querySelectorAll(i.el).forEach((m) => {
        const y = xn({}, i, { el: m });
        f.push(new Ds(y));
      }), f;
    }
    const l = this;
    l.__swiper__ = true, l.support = cC(), l.device = uC({ userAgent: i.userAgent }), l.browser = dC(), l.eventsListeners = {}, l.eventsAnyListeners = [], l.modules = [...l.__modules__], i.modules && Array.isArray(i.modules) && i.modules.forEach((f) => {
      typeof f == "function" && l.modules.indexOf(f) < 0 && l.modules.push(f);
    });
    const u = {};
    l.modules.forEach((f) => {
      f({ params: i, swiper: l, extendParams: nV(i, u), on: l.on.bind(l), once: l.once.bind(l), off: l.off.bind(l), emit: l.emit.bind(l) });
    });
    const d = xn({}, Vm, u);
    return l.params = xn({}, d, Gh, i), l.originalParams = xn({}, l.params), l.passedParams = xn({}, i), l.params && l.params.on && Object.keys(l.params.on).forEach((f) => {
      l.on(f, l.params.on[f]);
    }), l.params && l.params.onAny && l.onAny(l.params.onAny), Object.assign(l, { enabled: l.params.enabled, el: s, classNames: [], slides: [], slidesGrid: [], snapGrid: [], slidesSizesGrid: [], isHorizontal() {
      return l.params.direction === "horizontal";
    }, isVertical() {
      return l.params.direction === "vertical";
    }, activeIndex: 0, realIndex: 0, isBeginning: true, isEnd: false, translate: 0, previousTranslate: 0, progress: 0, velocity: 0, animating: false, cssOverflowAdjustment() {
      return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
    }, allowSlideNext: l.params.allowSlideNext, allowSlidePrev: l.params.allowSlidePrev, touchEventsData: { isTouched: void 0, isMoved: void 0, allowTouchCallbacks: void 0, touchStartTime: void 0, isScrolling: void 0, currentTranslate: void 0, startTranslate: void 0, allowThresholdMove: void 0, focusableElements: l.params.focusableElements, lastClickTime: 0, clickTimeout: void 0, velocities: [], allowMomentumBounce: void 0, startMoving: void 0, pointerId: null, touchId: null }, allowClick: true, allowTouchMove: l.params.allowTouchMove, touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 }, imagesToLoad: [], imagesLoaded: 0 }), l.emit("_swiper"), l.params.init && l.init(), l;
  }
  getDirectionLabel(t) {
    return this.isHorizontal() ? t : { width: "height", "margin-top": "margin-left", "margin-bottom ": "margin-right", "margin-left": "margin-top", "margin-right": "margin-bottom", "padding-left": "padding-top", "padding-right": "padding-bottom", marginRight: "marginBottom" }[t];
  }
  getSlideIndex(t) {
    const { slidesEl: s, params: i } = this, r = Ps(s, `.${i.slideClass}, swiper-slide`), l = S1(r[0]);
    return S1(t) - l;
  }
  getSlideIndexByData(t) {
    return this.getSlideIndex(this.slides.find((s) => s.getAttribute("data-swiper-slide-index") * 1 === t));
  }
  getSlideIndexWhenGrid(t) {
    return this.grid && this.params.grid && this.params.grid.rows > 1 && (this.params.grid.fill === "column" ? t = Math.floor(t / this.params.grid.rows) : this.params.grid.fill === "row" && (t = t % Math.ceil(this.slides.length / this.params.grid.rows))), t;
  }
  recalcSlides() {
    const t = this, { slidesEl: s, params: i } = t;
    t.slides = Ps(s, `.${i.slideClass}, swiper-slide`);
  }
  enable() {
    const t = this;
    t.enabled || (t.enabled = true, t.params.grabCursor && t.setGrabCursor(), t.emit("enable"));
  }
  disable() {
    const t = this;
    t.enabled && (t.enabled = false, t.params.grabCursor && t.unsetGrabCursor(), t.emit("disable"));
  }
  setProgress(t, s) {
    const i = this;
    t = Math.min(Math.max(t, 0), 1);
    const r = i.minTranslate(), u = (i.maxTranslate() - r) * t + r;
    i.translateTo(u, typeof s > "u" ? 0 : s), i.updateActiveIndex(), i.updateSlidesClasses();
  }
  emitContainerClasses() {
    const t = this;
    if (!t.params._emitClasses || !t.el) return;
    const s = t.el.className.split(" ").filter((i) => i.indexOf("swiper") === 0 || i.indexOf(t.params.containerModifierClass) === 0);
    t.emit("_containerClasses", s.join(" "));
  }
  getSlideClasses(t) {
    const s = this;
    return s.destroyed ? "" : t.className.split(" ").filter((i) => i.indexOf("swiper-slide") === 0 || i.indexOf(s.params.slideClass) === 0).join(" ");
  }
  emitSlidesClasses() {
    const t = this;
    if (!t.params._emitClasses || !t.el) return;
    const s = [];
    t.slides.forEach((i) => {
      const r = t.getSlideClasses(i);
      s.push({ slideEl: i, classNames: r }), t.emit("_slideClass", i, r);
    }), t.emit("_slideClasses", s);
  }
  slidesPerViewDynamic(t = "current", s = false) {
    const i = this, { params: r, slides: l, slidesGrid: u, slidesSizesGrid: d, size: f, activeIndex: m } = i;
    let y = 1;
    if (typeof r.slidesPerView == "number") return r.slidesPerView;
    if (r.centeredSlides) {
      let v = l[m] ? Math.ceil(l[m].swiperSlideSize) : 0, b;
      for (let x = m + 1; x < l.length; x += 1) l[x] && !b && (v += Math.ceil(l[x].swiperSlideSize), y += 1, v > f && (b = true));
      for (let x = m - 1; x >= 0; x -= 1) l[x] && !b && (v += l[x].swiperSlideSize, y += 1, v > f && (b = true));
    } else if (t === "current") for (let v = m + 1; v < l.length; v += 1) (s ? u[v] + d[v] - u[m] < f : u[v] - u[m] < f) && (y += 1);
    else for (let v = m - 1; v >= 0; v -= 1) u[m] - u[v] < f && (y += 1);
    return y;
  }
  update() {
    const t = this;
    if (!t || t.destroyed) return;
    const { snapGrid: s, params: i } = t;
    i.breakpoints && t.setBreakpoint(), [...t.el.querySelectorAll('[loading="lazy"]')].forEach((u) => {
      u.complete && Zc(t, u);
    }), t.updateSize(), t.updateSlides(), t.updateProgress(), t.updateSlidesClasses();
    function r() {
      const u = t.rtlTranslate ? t.translate * -1 : t.translate, d = Math.min(Math.max(u, t.maxTranslate()), t.minTranslate());
      t.setTranslate(d), t.updateActiveIndex(), t.updateSlidesClasses();
    }
    let l;
    if (i.freeMode && i.freeMode.enabled && !i.cssMode) r(), i.autoHeight && t.updateAutoHeight();
    else {
      if ((i.slidesPerView === "auto" || i.slidesPerView > 1) && t.isEnd && !i.centeredSlides) {
        const u = t.virtual && i.virtual.enabled ? t.virtual.slides : t.slides;
        l = t.slideTo(u.length - 1, 0, false, true);
      } else l = t.slideTo(t.activeIndex, 0, false, true);
      l || r();
    }
    i.watchOverflow && s !== t.snapGrid && t.checkOverflow(), t.emit("update");
  }
  changeDirection(t, s = true) {
    const i = this, r = i.params.direction;
    return t || (t = r === "horizontal" ? "vertical" : "horizontal"), t === r || t !== "horizontal" && t !== "vertical" || (i.el.classList.remove(`${i.params.containerModifierClass}${r}`), i.el.classList.add(`${i.params.containerModifierClass}${t}`), i.emitContainerClasses(), i.params.direction = t, i.slides.forEach((l) => {
      t === "vertical" ? l.style.width = "" : l.style.height = "";
    }), i.emit("changeDirection"), s && i.update()), i;
  }
  changeLanguageDirection(t) {
    const s = this;
    s.rtl && t === "rtl" || !s.rtl && t === "ltr" || (s.rtl = t === "rtl", s.rtlTranslate = s.params.direction === "horizontal" && s.rtl, s.rtl ? (s.el.classList.add(`${s.params.containerModifierClass}rtl`), s.el.dir = "rtl") : (s.el.classList.remove(`${s.params.containerModifierClass}rtl`), s.el.dir = "ltr"), s.update());
  }
  mount(t) {
    const s = this;
    if (s.mounted) return true;
    let i = t || s.params.el;
    if (typeof i == "string" && (i = document.querySelector(i)), !i) return false;
    i.swiper = s, i.parentNode && i.parentNode.host && i.parentNode.host.nodeName === s.params.swiperElementNodeName.toUpperCase() && (s.isElement = true);
    const r = () => `.${(s.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let u = i && i.shadowRoot && i.shadowRoot.querySelector ? i.shadowRoot.querySelector(r()) : Ps(i, r())[0];
    return !u && s.params.createElements && (u = Dm("div", s.params.wrapperClass), i.append(u), Ps(i, `.${s.params.slideClass}`).forEach((d) => {
      u.append(d);
    })), Object.assign(s, { el: i, wrapperEl: u, slidesEl: s.isElement && !i.parentNode.host.slideSlots ? i.parentNode.host : u, hostEl: s.isElement ? i.parentNode.host : i, mounted: true, rtl: i.dir.toLowerCase() === "rtl" || gi(i, "direction") === "rtl", rtlTranslate: s.params.direction === "horizontal" && (i.dir.toLowerCase() === "rtl" || gi(i, "direction") === "rtl"), wrongRTL: gi(u, "display") === "-webkit-box" }), true;
  }
  init(t) {
    const s = this;
    if (s.initialized || s.mount(t) === false) return s;
    s.emit("beforeInit"), s.params.breakpoints && s.setBreakpoint(), s.addClasses(), s.updateSize(), s.updateSlides(), s.params.watchOverflow && s.checkOverflow(), s.params.grabCursor && s.enabled && s.setGrabCursor(), s.params.loop && s.virtual && s.params.virtual.enabled ? s.slideTo(s.params.initialSlide + s.virtual.slidesBefore, 0, s.params.runCallbacksOnInit, false, true) : s.slideTo(s.params.initialSlide, 0, s.params.runCallbacksOnInit, false, true), s.params.loop && s.loopCreate(void 0, true), s.attachEvents();
    const r = [...s.el.querySelectorAll('[loading="lazy"]')];
    return s.isElement && r.push(...s.hostEl.querySelectorAll('[loading="lazy"]')), r.forEach((l) => {
      l.complete ? Zc(s, l) : l.addEventListener("load", (u) => {
        Zc(s, u.target);
      });
    }), Pm(s), s.initialized = true, Pm(s), s.emit("init"), s.emit("afterInit"), s;
  }
  destroy(t = true, s = true) {
    const i = this, { params: r, el: l, wrapperEl: u, slides: d } = i;
    return typeof i.params > "u" || i.destroyed || (i.emit("beforeDestroy"), i.initialized = false, i.detachEvents(), r.loop && i.loopDestroy(), s && (i.removeClasses(), l && typeof l != "string" && l.removeAttribute("style"), u && u.removeAttribute("style"), d && d.length && d.forEach((f) => {
      f.classList.remove(r.slideVisibleClass, r.slideFullyVisibleClass, r.slideActiveClass, r.slideNextClass, r.slidePrevClass), f.removeAttribute("style"), f.removeAttribute("data-swiper-slide-index");
    })), i.emit("destroy"), Object.keys(i.eventsListeners).forEach((f) => {
      i.off(f);
    }), t !== false && (i.el && typeof i.el != "string" && (i.el.swiper = null), z6(i)), i.destroyed = true), null;
  }
  static extendDefaults(t) {
    xn(Gh, t);
  }
  static get extendedDefaults() {
    return Gh;
  }
  static get defaults() {
    return Vm;
  }
  static installModule(t) {
    Ds.prototype.__modules__ || (Ds.prototype.__modules__ = []);
    const s = Ds.prototype.__modules__;
    typeof t == "function" && s.indexOf(t) < 0 && s.push(t);
  }
  static use(t) {
    return Array.isArray(t) ? (t.forEach((s) => Ds.installModule(s)), Ds) : (Ds.installModule(t), Ds);
  }
};
Object.keys(Hh).forEach((e) => {
  Object.keys(Hh[e]).forEach((t) => {
    ng.prototype[t] = Hh[e][t];
  });
});
ng.use([Q6, W6]);
const mC = ["eventsPrefix", "injectStyles", "injectStylesUrls", "modules", "init", "_direction", "oneWayMovement", "swiperElementNodeName", "touchEventsTarget", "initialSlide", "_speed", "cssMode", "updateOnWindowResize", "resizeObserver", "nested", "focusableElements", "_enabled", "_width", "_height", "preventInteractionOnTransition", "userAgent", "url", "_edgeSwipeDetection", "_edgeSwipeThreshold", "_freeMode", "_autoHeight", "setWrapperSize", "virtualTranslate", "_effect", "breakpoints", "breakpointsBase", "_spaceBetween", "_slidesPerView", "maxBackfaceHiddenSlides", "_grid", "_slidesPerGroup", "_slidesPerGroupSkip", "_slidesPerGroupAuto", "_centeredSlides", "_centeredSlidesBounds", "_slidesOffsetBefore", "_slidesOffsetAfter", "normalizeSlideIndex", "_centerInsufficientSlides", "_snapToSlideEdge", "_watchOverflow", "roundLengths", "touchRatio", "touchAngle", "simulateTouch", "_shortSwipes", "_longSwipes", "longSwipesRatio", "longSwipesMs", "_followFinger", "allowTouchMove", "_threshold", "touchMoveStopPropagation", "touchStartPreventDefault", "touchStartForcePreventDefault", "touchReleaseOnEdges", "uniqueNavElements", "_resistance", "_resistanceRatio", "_watchSlidesProgress", "_grabCursor", "preventClicks", "preventClicksPropagation", "_slideToClickedSlide", "_loop", "loopAdditionalSlides", "loopAddBlankSlides", "loopPreventsSliding", "_rewind", "_allowSlidePrev", "_allowSlideNext", "_swipeHandler", "_noSwiping", "noSwipingClass", "noSwipingSelector", "passiveListeners", "containerModifierClass", "slideClass", "slideActiveClass", "slideVisibleClass", "slideFullyVisibleClass", "slideNextClass", "slidePrevClass", "slideBlankClass", "wrapperClass", "lazyPreloaderClass", "lazyPreloadPrevNext", "runCallbacksOnInit", "observer", "observeParents", "observeSlideChildren", "a11y", "_autoplay", "_controller", "coverflowEffect", "cubeEffect", "fadeEffect", "flipEffect", "creativeEffect", "cardsEffect", "hashNavigation", "history", "keyboard", "mousewheel", "_navigation", "_pagination", "parallax", "_scrollbar", "_thumbs", "virtual", "zoom", "control"];
function na(e) {
  return typeof e == "object" && e !== null && e.constructor && Object.prototype.toString.call(e).slice(8, -1) === "Object" && !e.__swiper__;
}
function ar(e, t) {
  const s = ["__proto__", "constructor", "prototype"];
  Object.keys(t).filter((i) => s.indexOf(i) < 0).forEach((i) => {
    typeof e[i] > "u" ? e[i] = t[i] : na(t[i]) && na(e[i]) && Object.keys(t[i]).length > 0 ? t[i].__swiper__ ? e[i] = t[i] : ar(e[i], t[i]) : e[i] = t[i];
  });
}
function pC(e = {}) {
  return e.navigation && typeof e.navigation.nextEl > "u" && typeof e.navigation.prevEl > "u";
}
function gC(e = {}) {
  return e.pagination && typeof e.pagination.el > "u";
}
function yC(e = {}) {
  return e.scrollbar && typeof e.scrollbar.el > "u";
}
function vC(e = "") {
  const t = e.split(" ").map((i) => i.trim()).filter((i) => !!i), s = [];
  return t.forEach((i) => {
    s.indexOf(i) < 0 && s.push(i);
  }), s.join(" ");
}
function sV(e = "") {
  return e ? e.includes("swiper-wrapper") ? e : `swiper-wrapper ${e}` : "swiper-wrapper";
}
function iV({ swiper: e, slides: t, passedParams: s, changedParams: i, nextEl: r, prevEl: l, scrollbarEl: u, paginationEl: d }) {
  const f = i.filter((k) => k !== "children" && k !== "direction" && k !== "wrapperClass"), { params: m, pagination: y, navigation: v, scrollbar: b, virtual: x, thumbs: T } = e;
  let S, C, _, M, j, P, O, B;
  i.includes("thumbs") && s.thumbs && s.thumbs.swiper && !s.thumbs.swiper.destroyed && m.thumbs && (!m.thumbs.swiper || m.thumbs.swiper.destroyed) && (S = true), i.includes("controller") && s.controller && s.controller.control && m.controller && !m.controller.control && (C = true), i.includes("pagination") && s.pagination && (s.pagination.el || d) && (m.pagination || m.pagination === false) && y && !y.el && (_ = true), i.includes("scrollbar") && s.scrollbar && (s.scrollbar.el || u) && (m.scrollbar || m.scrollbar === false) && b && !b.el && (M = true), i.includes("navigation") && s.navigation && (s.navigation.prevEl || l) && (s.navigation.nextEl || r) && (m.navigation || m.navigation === false) && v && !v.prevEl && !v.nextEl && (j = true);
  const H = (k) => {
    e[k] && (e[k].destroy(), k === "navigation" ? (e.isElement && (e[k].prevEl.remove(), e[k].nextEl.remove()), m[k].prevEl = void 0, m[k].nextEl = void 0, e[k].prevEl = void 0, e[k].nextEl = void 0) : (e.isElement && e[k].el.remove(), m[k].el = void 0, e[k].el = void 0));
  };
  i.includes("loop") && e.isElement && (m.loop && !s.loop ? P = true : !m.loop && s.loop ? O = true : B = true), f.forEach((k) => {
    if (na(m[k]) && na(s[k])) Object.assign(m[k], s[k]), (k === "navigation" || k === "pagination" || k === "scrollbar") && "enabled" in s[k] && !s[k].enabled && H(k);
    else {
      const J = s[k];
      (J === true || J === false) && (k === "navigation" || k === "pagination" || k === "scrollbar") ? J === false && H(k) : m[k] = s[k];
    }
  }), f.includes("controller") && !C && e.controller && e.controller.control && m.controller && m.controller.control && (e.controller.control = m.controller.control), i.includes("children") && t && x && m.virtual.enabled ? (x.slides = t, x.update(true)) : i.includes("virtual") && x && m.virtual.enabled && (t && (x.slides = t), x.update(true)), i.includes("children") && t && m.loop && (B = true), S && T.init() && T.update(true), C && (e.controller.control = m.controller.control), _ && (e.isElement && (!d || typeof d == "string") && (d = document.createElement("div"), d.classList.add("swiper-pagination"), d.part.add("pagination"), e.el.appendChild(d)), d && (m.pagination.el = d), y.init(), y.render(), y.update()), M && (e.isElement && (!u || typeof u == "string") && (u = document.createElement("div"), u.classList.add("swiper-scrollbar"), u.part.add("scrollbar"), e.el.appendChild(u)), u && (m.scrollbar.el = u), b.init(), b.updateSize(), b.setTranslate()), j && (e.isElement && ((!r || typeof r == "string") && (r = document.createElement("div"), r.classList.add("swiper-button-next"), C1(r, e.navigation.arrowSvg), r.part.add("button-next"), e.el.appendChild(r)), (!l || typeof l == "string") && (l = document.createElement("div"), l.classList.add("swiper-button-prev"), C1(l, e.navigation.arrowSvg), l.part.add("button-prev"), e.el.appendChild(l))), r && (m.navigation.nextEl = r), l && (m.navigation.prevEl = l), v.init(), v.update()), i.includes("allowSlideNext") && (e.allowSlideNext = s.allowSlideNext), i.includes("allowSlidePrev") && (e.allowSlidePrev = s.allowSlidePrev), i.includes("direction") && e.changeDirection(s.direction, false), (P || B) && e.loopDestroy(), (O || B) && e.loopCreate(), e.update();
}
function aV(e = {}, t = true) {
  const s = { on: {} }, i = {}, r = {};
  ar(s, Vm), s._emitClasses = true, s.init = false;
  const l = {}, u = mC.map((f) => f.replace(/_/, "")), d = Object.assign({}, e);
  return Object.keys(d).forEach((f) => {
    typeof e[f] > "u" || (u.indexOf(f) >= 0 ? na(e[f]) ? (s[f] = {}, r[f] = {}, ar(s[f], e[f]), ar(r[f], e[f])) : (s[f] = e[f], r[f] = e[f]) : f.search(/on[A-Z]/) === 0 && typeof e[f] == "function" ? t ? i[`${f[2].toLowerCase()}${f.substr(3)}`] = e[f] : s.on[`${f[2].toLowerCase()}${f.substr(3)}`] = e[f] : l[f] = e[f]);
  }), ["navigation", "pagination", "scrollbar"].forEach((f) => {
    s[f] === true && (s[f] = {}), s[f] === false && delete s[f];
  }), { params: s, passedParams: r, rest: l, events: i };
}
function rV({ el: e, nextEl: t, prevEl: s, paginationEl: i, scrollbarEl: r, swiper: l }, u) {
  pC(u) && t && s && (l.params.navigation.nextEl = t, l.originalParams.navigation.nextEl = t, l.params.navigation.prevEl = s, l.originalParams.navigation.prevEl = s), gC(u) && i && (l.params.pagination.el = i, l.originalParams.pagination.el = i), yC(u) && r && (l.params.scrollbar.el = r, l.originalParams.scrollbar.el = r), l.init(e);
}
function oV(e, t, s, i, r) {
  const l = [];
  if (!t) return l;
  const u = (f) => {
    l.indexOf(f) < 0 && l.push(f);
  };
  if (s && i) {
    const f = i.map(r), m = s.map(r);
    f.join("") !== m.join("") && u("children"), i.length !== s.length && u("children");
  }
  return mC.filter((f) => f[0] === "_").map((f) => f.replace(/_/, "")).forEach((f) => {
    if (f in e && f in t) if (na(e[f]) && na(t[f])) {
      const m = Object.keys(e[f]), y = Object.keys(t[f]);
      m.length !== y.length ? u(f) : (m.forEach((v) => {
        e[f][v] !== t[f][v] && u(f);
      }), y.forEach((v) => {
        e[f][v] !== t[f][v] && u(f);
      }));
    } else e[f] !== t[f] && u(f);
  }), l;
}
const lV = (e) => {
  !e || e.destroyed || !e.params.virtual || e.params.virtual && !e.params.virtual.enabled || (e.updateSlides(), e.updateProgress(), e.updateSlidesClasses(), e.emit("_virtualUpdated"), e.parallax && e.params.parallax && e.params.parallax.enabled && e.parallax.setTranslate());
};
function mu() {
  return mu = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var s = arguments[t];
      for (var i in s) Object.prototype.hasOwnProperty.call(s, i) && (e[i] = s[i]);
    }
    return e;
  }, mu.apply(this, arguments);
}
function xC(e) {
  return e.type && e.type.displayName && e.type.displayName.includes("SwiperSlide");
}
function bC(e) {
  const t = [];
  return ge.Children.toArray(e).forEach((s) => {
    xC(s) ? t.push(s) : s.props && s.props.children && bC(s.props.children).forEach((i) => t.push(i));
  }), t;
}
function cV(e) {
  const t = [], s = { "container-start": [], "container-end": [], "wrapper-start": [], "wrapper-end": [] };
  return ge.Children.toArray(e).forEach((i) => {
    if (xC(i)) t.push(i);
    else if (i.props && i.props.slot && s[i.props.slot]) s[i.props.slot].push(i);
    else if (i.props && i.props.children) {
      const r = bC(i.props.children);
      r.length > 0 ? r.forEach((l) => t.push(l)) : s["container-end"].push(i);
    } else s["container-end"].push(i);
  }), { slides: t, slots: s };
}
function uV(e, t, s) {
  if (!s) return null;
  const i = (y) => {
    let v = y;
    return y < 0 ? v = t.length + y : v >= t.length && (v = v - t.length), v;
  }, r = e.isHorizontal() ? { [e.rtlTranslate ? "right" : "left"]: `${s.offset}px` } : { top: `${s.offset}px` }, { from: l, to: u } = s, d = e.params.loop ? -t.length : 0, f = e.params.loop ? t.length * 2 : t.length, m = [];
  for (let y = d; y < f; y += 1) y >= l && y <= u && m.push(t[i(y)]);
  return m.map((y, v) => ge.cloneElement(y, { swiper: e, style: r, key: y.props.virtualIndex || y.key || `slide-${v}` }));
}
function zo(e, t) {
  return typeof window > "u" ? A.useEffect(e, t) : A.useLayoutEffect(e, t);
}
const j1 = A.createContext(null), dV = A.createContext(null), wC = A.forwardRef(({ className: e, tag: t = "div", wrapperTag: s = "div", children: i, onSwiper: r, ...l } = {}, u) => {
  let d = false;
  const [f, m] = A.useState("swiper"), [y, v] = A.useState(null), [b, x] = A.useState(false), T = A.useRef(false), S = A.useRef(null), C = A.useRef(null), _ = A.useRef(null), M = A.useRef(null), j = A.useRef(null), P = A.useRef(null), O = A.useRef(null), B = A.useRef(null), { params: H, passedParams: k, rest: J, events: G } = aV(l), { slides: K, slots: Q } = cV(i), ae = () => {
    x(!b);
  };
  Object.assign(H.on, { _containerClasses(L, te) {
    m(te);
  } });
  const W = () => {
    Object.assign(H.on, G), d = true;
    const L = { ...H };
    if (delete L.wrapperClass, C.current = new ng(L), C.current.virtual && C.current.params.virtual.enabled) {
      C.current.virtual.slides = K;
      const te = { cache: false, slides: K, renderExternal: v, renderExternalUpdate: false };
      ar(C.current.params.virtual, te), ar(C.current.originalParams.virtual, te);
    }
  };
  S.current || W(), C.current && C.current.on("_beforeBreakpoint", ae);
  const re = () => {
    d || !G || !C.current || Object.keys(G).forEach((L) => {
      C.current.on(L, G[L]);
    });
  }, V = () => {
    !G || !C.current || Object.keys(G).forEach((L) => {
      C.current.off(L, G[L]);
    });
  };
  A.useEffect(() => () => {
    C.current && C.current.off("_beforeBreakpoint", ae);
  }), A.useEffect(() => {
    !T.current && C.current && (C.current.emitSlidesClasses(), T.current = true);
  }), zo(() => {
    if (u && (u.current = S.current), !!S.current) return C.current.destroyed && W(), rV({ el: S.current, nextEl: j.current, prevEl: P.current, paginationEl: O.current, scrollbarEl: B.current, swiper: C.current }, H), r && !C.current.destroyed && r(C.current), () => {
      C.current && !C.current.destroyed && C.current.destroy(true, false);
    };
  }, []), zo(() => {
    re();
    const L = oV(k, _.current, K, M.current, (te) => te.key);
    return _.current = k, M.current = K, L.length && C.current && !C.current.destroyed && iV({ swiper: C.current, slides: K, passedParams: k, changedParams: L, nextEl: j.current, prevEl: P.current, scrollbarEl: B.current, paginationEl: O.current }), () => {
      V();
    };
  }), zo(() => {
    lV(C.current);
  }, [y]);
  function I() {
    return H.virtual ? uV(C.current, K, y) : K.map((L, te) => ge.cloneElement(L, { swiper: C.current, swiperSlideIndex: te }));
  }
  return ge.createElement(t, mu({ ref: S, className: vC(`${f}${e ? ` ${e}` : ""}`) }, J), ge.createElement(dV.Provider, { value: C.current }, Q["container-start"], ge.createElement(s, { className: sV(H.wrapperClass) }, Q["wrapper-start"], I(), Q["wrapper-end"]), pC(H) && ge.createElement(ge.Fragment, null, ge.createElement("div", { ref: P, className: "swiper-button-prev" }), ge.createElement("div", { ref: j, className: "swiper-button-next" })), yC(H) && ge.createElement("div", { ref: B, className: "swiper-scrollbar" }), gC(H) && ge.createElement("div", { ref: O, className: "swiper-pagination" }), Q["container-end"]));
});
wC.displayName = "Swiper";
const SC = A.forwardRef(({ tag: e = "div", children: t, className: s = "", swiper: i, zoom: r, lazy: l, virtualIndex: u, swiperSlideIndex: d, ...f } = {}, m) => {
  const y = A.useRef(null), [v, b] = A.useState("swiper-slide"), [x, T] = A.useState(false);
  function S(j, P, O) {
    P === y.current && b(O);
  }
  zo(() => {
    if (typeof d < "u" && (y.current.swiperSlideIndex = d), m && (m.current = y.current), !(!y.current || !i)) {
      if (i.destroyed) {
        v !== "swiper-slide" && b("swiper-slide");
        return;
      }
      return i.on("_slideClass", S), () => {
        i && i.off("_slideClass", S);
      };
    }
  }), zo(() => {
    i && y.current && !i.destroyed && b(i.getSlideClasses(y.current));
  }, [i]);
  const C = { isActive: v.indexOf("swiper-slide-active") >= 0, isVisible: v.indexOf("swiper-slide-visible") >= 0, isPrev: v.indexOf("swiper-slide-prev") >= 0, isNext: v.indexOf("swiper-slide-next") >= 0 }, _ = () => typeof t == "function" ? t(C) : t, M = () => {
    T(true);
  };
  return ge.createElement(e, mu({ ref: y, className: vC(`${v}${s ? ` ${s}` : ""}`), "data-swiper-slide-index": u, onLoad: M }, f), r && ge.createElement(j1.Provider, { value: C }, ge.createElement("div", { className: "swiper-zoom-container", "data-swiper-zoom": typeof r == "number" ? r : void 0 }, _(), l && !x && ge.createElement("div", { className: "swiper-lazy-preloader", ref: (j) => {
    j && (j.lazyPreloaderManaged = true);
  } }))), !r && ge.createElement(j1.Provider, { value: C }, _(), l && !x && ge.createElement("div", { className: "swiper-lazy-preloader", ref: (j) => {
    j && (j.lazyPreloaderManaged = true);
  } })));
});
SC.displayName = "SwiperSlide";
function fV({ swiper: e, extendParams: t, on: s, emit: i, params: r }) {
  e.autoplay = { running: false, paused: false, timeLeft: 0 }, t({ autoplay: { enabled: false, delay: 3e3, waitForTransition: true, disableOnInteraction: false, stopOnLastSlide: false, reverseDirection: false, pauseOnMouseEnter: false } });
  let l, u, d = r && r.autoplay ? r.autoplay.delay : 3e3, f = r && r.autoplay ? r.autoplay.delay : 3e3, m, y = (/* @__PURE__ */ new Date()).getTime(), v, b, x, T, S, C;
  function _(I) {
    !e || e.destroyed || !e.wrapperEl || I.target === e.wrapperEl && (e.wrapperEl.removeEventListener("transitionend", _), !(C || I.detail && I.detail.bySwiperTouchMove) && J());
  }
  const M = () => {
    if (e.destroyed || !e.autoplay.running) return;
    e.autoplay.paused ? v = true : v && (f = m, v = false);
    const I = e.autoplay.paused ? m : y + f - (/* @__PURE__ */ new Date()).getTime();
    e.autoplay.timeLeft = I, i("autoplayTimeLeft", I, I / d), u = requestAnimationFrame(() => {
      M();
    });
  }, j = () => {
    let I;
    return e.virtual && e.params.virtual.enabled ? I = e.slides.find((te) => te.classList.contains("swiper-slide-active")) : I = e.slides[e.activeIndex], I ? parseInt(I.getAttribute("data-swiper-autoplay"), 10) : void 0;
  }, P = () => {
    let I = e.params.autoplay.delay;
    const L = j();
    return !Number.isNaN(L) && L > 0 && (I = L), I;
  }, O = (I) => {
    if (e.destroyed || !e.autoplay.running) return;
    cancelAnimationFrame(u), M();
    let L = I;
    typeof L > "u" && (L = P(), d = L, f = L), m = L;
    const te = e.params.speed, N = () => {
      !e || e.destroyed || (e.params.autoplay.reverseDirection ? !e.isBeginning || e.params.loop || e.params.rewind ? (e.slidePrev(te, true, true), i("autoplay")) : e.params.autoplay.stopOnLastSlide || (e.slideTo(e.slides.length - 1, te, true, true), i("autoplay")) : !e.isEnd || e.params.loop || e.params.rewind ? (e.slideNext(te, true, true), i("autoplay")) : e.params.autoplay.stopOnLastSlide || (e.slideTo(0, te, true, true), i("autoplay")), e.params.cssMode && (y = (/* @__PURE__ */ new Date()).getTime(), requestAnimationFrame(() => {
        O();
      })));
    };
    return L > 0 ? (clearTimeout(l), l = setTimeout(() => {
      N();
    }, L)) : requestAnimationFrame(() => {
      N();
    }), L;
  }, B = () => {
    y = (/* @__PURE__ */ new Date()).getTime(), e.autoplay.running = true, O(), i("autoplayStart");
  }, H = () => {
    e.autoplay.running = false, clearTimeout(l), cancelAnimationFrame(u), i("autoplayStop");
  }, k = (I, L) => {
    if (e.destroyed || !e.autoplay.running) return;
    clearTimeout(l), I || (S = true);
    const te = () => {
      i("autoplayPause"), e.params.autoplay.waitForTransition ? e.wrapperEl.addEventListener("transitionend", _) : J();
    };
    if (e.autoplay.paused = true, L) {
      te();
      return;
    }
    m = (m || e.params.autoplay.delay) - ((/* @__PURE__ */ new Date()).getTime() - y), !(e.isEnd && m < 0 && !e.params.loop) && (m < 0 && (m = 0), te());
  }, J = () => {
    e.isEnd && m < 0 && !e.params.loop || e.destroyed || !e.autoplay.running || (y = (/* @__PURE__ */ new Date()).getTime(), S ? (S = false, O(m)) : O(), e.autoplay.paused = false, i("autoplayResume"));
  }, G = () => {
    if (e.destroyed || !e.autoplay.running) return;
    const I = fs();
    I.visibilityState === "hidden" && (S = true, k(true)), I.visibilityState === "visible" && J();
  }, K = (I) => {
    I.pointerType === "mouse" && (S = true, C = true, !(e.animating || e.autoplay.paused) && k(true));
  }, Q = (I) => {
    I.pointerType === "mouse" && (C = false, e.autoplay.paused && J());
  }, ae = () => {
    e.params.autoplay.pauseOnMouseEnter && (e.el.addEventListener("pointerenter", K), e.el.addEventListener("pointerleave", Q));
  }, W = () => {
    e.el && typeof e.el != "string" && (e.el.removeEventListener("pointerenter", K), e.el.removeEventListener("pointerleave", Q));
  }, re = () => {
    fs().addEventListener("visibilitychange", G);
  }, V = () => {
    fs().removeEventListener("visibilitychange", G);
  };
  s("init", () => {
    e.params.autoplay.enabled && (ae(), re(), B());
  }), s("destroy", () => {
    W(), V(), e.autoplay.running && H();
  }), s("_freeModeStaticRelease", () => {
    (x || S) && J();
  }), s("_freeModeNoMomentumRelease", () => {
    e.params.autoplay.disableOnInteraction ? H() : k(true, true);
  }), s("beforeTransitionStart", (I, L, te) => {
    e.destroyed || !e.autoplay.running || (te || !e.params.autoplay.disableOnInteraction ? k(true, true) : H());
  }), s("sliderFirstMove", () => {
    if (!(e.destroyed || !e.autoplay.running)) {
      if (e.params.autoplay.disableOnInteraction) {
        H();
        return;
      }
      b = true, x = false, S = false, T = setTimeout(() => {
        S = true, x = true, k(true);
      }, 200);
    }
  }), s("touchEnd", () => {
    if (!(e.destroyed || !e.autoplay.running || !b)) {
      if (clearTimeout(T), clearTimeout(l), e.params.autoplay.disableOnInteraction) {
        x = false, b = false;
        return;
      }
      x && e.params.cssMode && J(), x = false, b = false;
    }
  }), s("slideChange", () => {
    e.destroyed || !e.autoplay.running || e.autoplay.paused && (m = P(), d = P());
  }), Object.assign(e.autoplay, { start: B, stop: H, pause: k, resume: J });
}
function hV(e) {
  const { effect: t, swiper: s, on: i, setTranslate: r, setTransition: l, overwriteParams: u, perspective: d, recreateShadows: f, getEffectParams: m } = e;
  i("beforeInit", () => {
    if (s.params.effect !== t) return;
    s.classNames.push(`${s.params.containerModifierClass}${t}`), d && d() && s.classNames.push(`${s.params.containerModifierClass}3d`);
    const v = u ? u() : {};
    Object.assign(s.params, v), Object.assign(s.originalParams, v);
  }), i("setTranslate _virtualUpdated", () => {
    s.params.effect === t && r();
  }), i("setTransition", (v, b) => {
    s.params.effect === t && l(b);
  }), i("transitionEnd", () => {
    if (s.params.effect === t && f) {
      if (!m || !m().slideShadows) return;
      s.slides.forEach((v) => {
        v.querySelectorAll(".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left").forEach((b) => b.remove());
      }), f();
    }
  });
  let y;
  i("virtualUpdate", () => {
    s.params.effect === t && (s.slides.length || (y = true), requestAnimationFrame(() => {
      y && s.slides && s.slides.length && (r(), y = false);
    }));
  });
}
function mV(e, t) {
  const s = lC(t);
  return s !== t && (s.style.backfaceVisibility = "hidden", s.style["-webkit-backface-visibility"] = "hidden"), s;
}
function pV({ swiper: e, duration: t, transformElements: s, allSlides: i }) {
  const { activeIndex: r } = e;
  if (e.params.virtualTranslate && t !== 0) {
    let l = false, u;
    u = s, u.forEach((d) => {
      Y6(d, () => {
        if (l || !e || e.destroyed) return;
        l = true, e.animating = false;
        const f = new window.CustomEvent("transitionend", { bubbles: true, cancelable: true });
        e.wrapperEl.dispatchEvent(f);
      });
    });
  }
}
function gV({ swiper: e, extendParams: t, on: s }) {
  t({ fadeEffect: { crossFade: false } }), hV({ effect: "fade", swiper: e, on: s, setTranslate: () => {
    const { slides: l } = e, u = e.params.fadeEffect;
    for (let d = 0; d < l.length; d += 1) {
      const f = e.slides[d];
      let y = -f.swiperSlideOffset;
      e.params.virtualTranslate || (y -= e.translate);
      let v = 0;
      e.isHorizontal() || (v = y, y = 0);
      const b = e.params.fadeEffect.crossFade ? Math.max(1 - Math.abs(f.progress), 0) : 1 + Math.min(Math.max(f.progress, -1), 0), x = mV(u, f);
      x.style.opacity = b, x.style.transform = `translate3d(${y}px, ${v}px, 0px)`;
    }
  }, setTransition: (l) => {
    const u = e.slides.map((d) => lC(d));
    u.forEach((d) => {
      d.style.transitionDuration = `${l}ms`;
    }), pV({ swiper: e, duration: l, transformElements: u, allSlides: true });
  }, overwriteParams: () => ({ slidesPerView: 1, slidesPerGroup: 1, watchSlidesProgress: true, spaceBetween: 0, virtualTranslate: !e.params.cssMode }) });
}
var ll = (e) => e.type === "checkbox", Ji = (e) => e instanceof Date, on = (e) => e == null;
const _C = (e) => typeof e == "object";
var gt = (e) => !on(e) && !Array.isArray(e) && _C(e) && !Ji(e), KV = (e) => gt(e) && e.target ? ll(e.target) ? e.target.checked : e.target.value : e, QV = (e, t) => t.split(".").some((s, i, r) => !isNaN(Number(s)) && e.has(r.slice(0, i).join("."))), WV = (e) => {
  const t = e.constructor && e.constructor.prototype;
  return gt(t) && t.hasOwnProperty("isPrototypeOf");
}, sg = typeof window < "u" && typeof window.HTMLElement < "u" && typeof document < "u";
function At(e) {
  if (e instanceof Date) return new Date(e);
  const t = typeof FileList < "u" && e instanceof FileList;
  if (sg && (e instanceof Blob || t)) return e;
  const s = Array.isArray(e);
  if (!s && !(gt(e) && WV(e))) return e;
  const i = s ? [] : Object.create(Object.getPrototypeOf(e));
  for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (i[r] = At(e[r]));
  return i;
}
var Hu = (e) => /^\w*$/.test(e), ut = (e) => e === void 0, ig = (e) => Array.isArray(e) ? e.filter(Boolean) : [], ag = (e) => ig(e.replace(/["|']|\]/g, "").split(/\.|\[/)), ye = (e, t, s) => {
  if (!t || !gt(e)) return s;
  const i = (Hu(t) ? [t] : ag(t)).reduce((r, l) => on(r) ? r : r[l], e);
  return ut(i) || i === e ? ut(e[t]) ? s : e[t] : i;
}, as = (e) => typeof e == "boolean", Fn = (e) => typeof e == "function", nt = (e, t, s) => {
  let i = -1;
  const r = Hu(t) ? [t] : ag(t), l = r.length, u = l - 1;
  for (; ++i < l; ) {
    const d = r[i];
    let f = s;
    if (i !== u) {
      const m = e[d];
      f = gt(m) || Array.isArray(m) ? m : isNaN(+r[i + 1]) ? {} : [];
    }
    if (d === "__proto__" || d === "constructor" || d === "prototype") return;
    e[d] = f, e = e[d];
  }
};
const Xa = { BLUR: "blur", FOCUS_OUT: "focusout", SUBMIT: "submit", TRIGGER: "trigger", VALID: "valid" }, qn = { onBlur: "onBlur", onChange: "onChange", onSubmit: "onSubmit", onTouched: "onTouched", all: "all" }, Hn = { max: "max", min: "min", maxLength: "maxLength", minLength: "minLength", pattern: "pattern", required: "required", validate: "validate" }, Fh = "form", jC = "root", JV = ge.createContext(null);
JV.displayName = "HookFormControlContext";
var e8 = (e, t, s, i = true) => {
  const r = { defaultValues: t._defaultValues };
  for (const l in e) Object.defineProperty(r, l, { get: () => {
    const u = l;
    return t._proxyFormState[u] !== qn.all && (t._proxyFormState[u] = !i || qn.all), e[u];
  } });
  return r;
};
const t8 = typeof window < "u" ? ge.useLayoutEffect : ge.useEffect;
var Xt = (e) => typeof e == "string", n8 = (e, t, s, i, r) => Xt(e) ? (i && t.watch.add(e), ye(s, e, r)) : Array.isArray(e) ? e.map((l) => (i && t.watch.add(l), ye(s, l))) : (i && (t.watchAll = true), s), Lm = (e) => on(e) || !_C(e);
function mi(e, t, s = /* @__PURE__ */ new WeakSet()) {
  if (Lm(e) || Lm(t)) return Object.is(e, t);
  if (Ji(e) && Ji(t)) return Object.is(e.getTime(), t.getTime());
  const i = Object.keys(e), r = Object.keys(t);
  if (i.length !== r.length) return false;
  if (s.has(e) || s.has(t)) return true;
  s.add(e), s.add(t);
  for (const l of i) {
    const u = e[l];
    if (!r.includes(l)) return false;
    if (l !== "ref") {
      const d = t[l];
      if (Ji(u) && Ji(d) || (gt(u) || Array.isArray(u)) && (gt(d) || Array.isArray(d)) ? !mi(u, d, s) : !Object.is(u, d)) return false;
    }
  }
  return true;
}
const s8 = ge.createContext(null);
s8.displayName = "HookFormContext";
var MC = (e, t, s, i, r) => t ? { ...s[e], types: { ...s[e] && s[e].types ? s[e].types : {}, [i]: r || true } } : {}, Bo = (e) => Array.isArray(e) ? e : [e], R1 = () => {
  let e = [];
  return { get observers() {
    return e;
  }, next: (r) => {
    for (const l of e) l.next && l.next(r);
  }, subscribe: (r) => (e.push(r), { unsubscribe: () => {
    e = e.filter((l) => l !== r);
  } }), unsubscribe: () => {
    e = [];
  } };
};
function kC(e, t) {
  const s = {};
  for (const i in e) if (e.hasOwnProperty(i)) {
    const r = e[i], l = t[i];
    if (r && gt(r) && l) {
      const u = kC(r, l);
      gt(u) && (s[i] = u);
    } else e[i] && (s[i] = l);
  }
  return s;
}
var $t = (e) => gt(e) && !Object.keys(e).length, rg = (e) => e.type === "file", pu = (e) => {
  if (!sg) return false;
  const t = e ? e.ownerDocument : 0;
  return e instanceof (t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement);
}, OC = (e) => e.type === "select-multiple", og = (e) => e.type === "radio", i8 = (e) => og(e) || ll(e), qh = (e) => pu(e) && e.isConnected;
function a8(e, t) {
  const s = t.slice(0, -1).length;
  let i = 0;
  for (; i < s; ) e = ut(e) ? i++ : e[t[i++]];
  return e;
}
function r8(e) {
  for (const t in e) if (e.hasOwnProperty(t) && !ut(e[t])) return false;
  return true;
}
function xt(e, t) {
  const s = Array.isArray(t) ? t : Hu(t) ? [t] : ag(t), i = s.length === 1 ? e : a8(e, s), r = s.length - 1, l = s[r];
  return i && delete i[l], r !== 0 && (gt(i) && $t(i) || Array.isArray(i) && r8(i)) && xt(e, s.slice(0, -1)), e;
}
var o8 = (e) => {
  for (const t in e) if (Fn(e[t])) return true;
  return false;
};
function RC(e) {
  return Array.isArray(e) || gt(e) && !o8(e);
}
function zm(e, t = {}) {
  for (const s in e) {
    const i = e[s];
    RC(i) ? (t[s] = Array.isArray(i) ? [] : {}, zm(i, t[s])) : ut(i) || (t[s] = true);
  }
  return t;
}
function Mo(e, t, s) {
  s || (s = zm(t));
  for (const i in e) {
    const r = e[i];
    if (RC(r)) ut(t) || Lm(s[i]) ? s[i] = zm(r, Array.isArray(r) ? [] : {}) : Mo(r, on(t) ? {} : t[i], s[i]);
    else {
      const l = t[i];
      s[i] = !mi(r, l);
    }
  }
  return s;
}
const D1 = { value: false, isValid: false }, P1 = { value: true, isValid: true };
var DC = (e) => {
  if (Array.isArray(e)) {
    if (e.length > 1) {
      const t = e.filter((s) => s && s.checked && !s.disabled).map((s) => s.value);
      return { value: t, isValid: !!t.length };
    }
    return e[0].checked && !e[0].disabled ? e[0].attributes && !ut(e[0].attributes.value) ? ut(e[0].value) || e[0].value === "" ? P1 : { value: e[0].value, isValid: true } : P1 : D1;
  }
  return D1;
}, PC = (e, { valueAsNumber: t, valueAsDate: s, setValueAs: i }) => ut(e) ? e : t ? e === "" ? NaN : e && +e : s && Xt(e) ? new Date(e) : i ? i(e) : e;
const V1 = { isValid: false, value: null };
var VC = (e) => Array.isArray(e) ? e.reduce((t, s) => s && s.checked && !s.disabled ? { isValid: true, value: s.value } : t, V1) : V1;
function L1(e) {
  const t = e.ref;
  return rg(t) ? t.files : og(t) ? VC(e.refs).value : OC(t) ? [...t.selectedOptions].map(({ value: s }) => s) : ll(t) ? DC(e.refs).value : PC(ut(t.value) ? e.ref.value : t.value, e);
}
var l8 = (e) => e.substring(0, e.search(/\.\d+(\.|$)/)) || e, c8 = (e, t, s, i) => {
  const r = {};
  for (const l of e) {
    const u = ye(t, l);
    u && nt(r, l, u._f);
  }
  return { criteriaMode: s, names: [...e], fields: r, shouldUseNativeValidation: i };
}, gu = (e) => e instanceof RegExp, No = (e) => ut(e) ? e : gu(e) ? e.source : gt(e) ? gu(e.value) ? e.value.source : e.value : e, z1 = (e) => ({ isOnSubmit: !e || e === qn.onSubmit, isOnBlur: e === qn.onBlur, isOnChange: e === qn.onChange, isOnAll: e === qn.all, isOnTouch: e === qn.onTouched });
const B1 = "AsyncFunction";
var u8 = (e) => !!e && !!e.validate && !!(Fn(e.validate) && e.validate.constructor.name === B1 || gt(e.validate) && Object.values(e.validate).find((t) => t.constructor.name === B1)), d8 = (e) => e.mount && (e.required || e.min || e.max || e.maxLength || e.minLength || e.pattern || e.validate), U1 = (e, t, s) => !s && (t.watchAll || t.watch.has(e) || [...t.watch].some((i) => e.startsWith(i) && /^\.\w+/.test(e.slice(i.length))));
const Uo = (e, t, s, i) => {
  for (const r of s || Object.keys(e)) {
    const l = ye(e, r);
    if (l) {
      const { _f: u, ...d } = l;
      if (u) {
        if (u.refs && u.refs[0] && t(u.refs[0], r) && !i) return true;
        if (u.ref && t(u.ref, u.name) && !i) return true;
        if (Uo(d, t)) break;
      } else if (gt(d) && Uo(d, t)) break;
    }
  }
};
function I1(e, t, s) {
  const i = ye(e, s);
  if (i || Hu(s)) return { error: i, name: s };
  const r = s.split(".");
  for (; r.length; ) {
    const l = r.join("."), u = ye(t, l), d = ye(e, l);
    if (u && !Array.isArray(u) && s !== l) return { name: s };
    if (d && d.type) return { name: l, error: d };
    if (d && d.root && d.root.type) return { name: `${l}.root`, error: d.root };
    r.pop();
  }
  return { name: s };
}
var f8 = (e, t, s, i) => {
  s(e);
  const { name: r, ...l } = e;
  return $t(l) || Object.keys(l).length >= Object.keys(t).length || Object.keys(l).find((u) => t[u] === (!i || qn.all));
}, h8 = (e, t, s) => !e || !t || e === t || Bo(e).some((i) => i && (s ? i === t : i.startsWith(t) || t.startsWith(i))), m8 = (e, t, s, i, r) => r.isOnAll ? false : !s && r.isOnTouch ? !(t || e) : (s ? i.isOnBlur : r.isOnBlur) ? !e : (s ? i.isOnChange : r.isOnChange) ? e : true, p8 = (e, t) => !ig(ye(e, t)).length && xt(e, t), g8 = (e, t, s) => {
  const i = Bo(ye(e, s));
  return nt(i, jC, t[s]), nt(e, s, i), e;
};
function H1(e, t, s = "validate") {
  if (Xt(e) || Array.isArray(e) && e.every(Xt) || as(e) && !e) return { type: s, message: Xt(e) ? e : "", ref: t };
}
var Za = (e) => gt(e) && !gu(e) ? e : { value: e, message: "" }, G1 = async (e, t, s, i, r, l) => {
  const { ref: u, refs: d, required: f, maxLength: m, minLength: y, min: v, max: b, pattern: x, validate: T, name: S, valueAsNumber: C, mount: _ } = e._f, M = ye(s, S);
  if (!_ || t.has(S)) return {};
  const j = d ? d[0] : u, P = (Q) => {
    r && j.reportValidity && (j.setCustomValidity(as(Q) ? "" : Q || ""), j.reportValidity());
  }, O = {}, B = og(u), H = ll(u), k = B || H, J = (C || rg(u)) && ut(u.value) && ut(M) || pu(u) && u.value === "" || M === "" || Array.isArray(M) && !M.length, G = MC.bind(null, S, i, O), K = (Q, ae, W, re = Hn.maxLength, V = Hn.minLength) => {
    const I = Q ? ae : W;
    O[S] = { type: Q ? re : V, message: I, ref: u, ...G(Q ? re : V, I) };
  };
  if (l ? !Array.isArray(M) || !M.length : f && (!k && (J || on(M)) || as(M) && !M || H && !DC(d).isValid || B && !VC(d).isValid)) {
    const { value: Q, message: ae } = Xt(f) ? { value: !!f, message: f } : Za(f);
    if (Q && (O[S] = { type: Hn.required, message: ae, ref: j, ...G(Hn.required, ae) }, !i)) return P(ae), O;
  }
  if (!J && (!on(v) || !on(b))) {
    let Q, ae;
    const W = Za(b), re = Za(v);
    if (!on(M) && !isNaN(M)) {
      const V = u.valueAsNumber || M && +M;
      on(W.value) || (Q = V > W.value), on(re.value) || (ae = V < re.value);
    } else {
      const V = u.valueAsDate || new Date(M), I = (N) => /* @__PURE__ */ new Date((/* @__PURE__ */ new Date()).toDateString() + " " + N), L = u.type == "time", te = u.type == "week";
      Xt(W.value) && M && (Q = L ? I(M) > I(W.value) : te ? M > W.value : V > new Date(W.value)), Xt(re.value) && M && (ae = L ? I(M) < I(re.value) : te ? M < re.value : V < new Date(re.value));
    }
    if ((Q || ae) && (K(!!Q, W.message, re.message, Hn.max, Hn.min), !i)) return P(O[S].message), O;
  }
  if ((m || y) && !J && (Xt(M) || l && Array.isArray(M))) {
    const Q = Za(m), ae = Za(y), W = !on(Q.value) && M.length > +Q.value, re = !on(ae.value) && M.length < +ae.value;
    if ((W || re) && (K(W, Q.message, ae.message), !i)) return P(O[S].message), O;
  }
  if (x && !J && Xt(M)) {
    const { value: Q, message: ae } = Za(x);
    if (gu(Q) && !M.match(Q) && (O[S] = { type: Hn.pattern, message: ae, ref: u, ...G(Hn.pattern, ae) }, !i)) return P(ae), O;
  }
  if (T) {
    if (Fn(T)) {
      const Q = await T(M, s), ae = H1(Q, j);
      if (ae && (O[S] = { ...ae, ...G(Hn.validate, ae.message) }, !i)) return P(ae.message), O;
    } else if (gt(T)) {
      let Q = {};
      for (const ae in T) {
        if (!$t(Q) && !i) break;
        const W = H1(await T[ae](M, s), j, ae);
        W && (Q = { ...W, ...G(ae, W.message) }, P(W.message), i && (O[S] = Q));
      }
      if (!$t(Q) && (O[S] = { ref: j, ...Q }, !i)) return O;
    }
  }
  return P(true), O;
};
const y8 = { mode: qn.onSubmit, reValidateMode: qn.onChange, shouldFocusError: true };
function v8(e = {}) {
  let t = { ...y8, ...e }, s = { submitCount: 0, isDirty: false, isReady: false, isLoading: Fn(t.defaultValues), isValidating: false, isSubmitted: false, isSubmitting: false, isSubmitSuccessful: false, isValid: false, touchedFields: {}, dirtyFields: {}, validatingFields: {}, errors: t.errors || {}, disabled: t.disabled || false }, i = {}, r = gt(t.defaultValues) || gt(t.values) ? At(t.defaultValues || t.values) || {} : {}, l = t.shouldUnregister ? {} : At(r), u = { action: false, mount: false, watch: false, keepIsValid: false }, d = { mount: /* @__PURE__ */ new Set(), disabled: /* @__PURE__ */ new Set(), unMount: /* @__PURE__ */ new Set(), array: /* @__PURE__ */ new Set(), watch: /* @__PURE__ */ new Set(), registerName: /* @__PURE__ */ new Set() }, f, m = 0;
  const y = { isDirty: false, dirtyFields: false, validatingFields: false, touchedFields: false, isValidating: false, isValid: false, errors: false }, v = { ...y };
  let b = { ...v };
  const x = { array: R1(), state: R1() }, T = t.criteriaMode === qn.all, S = (D) => (F) => {
    clearTimeout(m), m = setTimeout(D, F);
  }, C = async (D) => {
    if (!u.keepIsValid && !t.disabled && (v.isValid || b.isValid || D)) {
      let F;
      t.resolver ? (F = $t((await J()).errors), _()) : F = await Q({ fields: i, onlyCheckValid: true, eventType: Xa.VALID }), F !== s.isValid && x.state.next({ isValid: F });
    }
  }, _ = (D, F) => {
    !t.disabled && (v.isValidating || v.validatingFields || b.isValidating || b.validatingFields) && ((D || Array.from(d.mount)).forEach((Z) => {
      Z && (F ? nt(s.validatingFields, Z, F) : xt(s.validatingFields, Z));
    }), x.state.next({ validatingFields: s.validatingFields, isValidating: !$t(s.validatingFields) }));
  }, M = (D) => {
    const F = Mo(r, l), Z = l8(D);
    nt(s.dirtyFields, Z, ye(F, Z));
  }, j = (D, F = [], Z, fe, oe = true, le = true) => {
    if (fe && Z && !t.disabled) {
      if (u.action = true, le && Array.isArray(ye(i, D))) {
        const he = Z(ye(i, D), fe.argA, fe.argB);
        oe && nt(i, D, he);
      }
      if (le && Array.isArray(ye(s.errors, D))) {
        const he = Z(ye(s.errors, D), fe.argA, fe.argB);
        oe && nt(s.errors, D, he), p8(s.errors, D);
      }
      if ((v.touchedFields || b.touchedFields) && le && Array.isArray(ye(s.touchedFields, D))) {
        const he = Z(ye(s.touchedFields, D), fe.argA, fe.argB);
        oe && nt(s.touchedFields, D, he);
      }
      (v.dirtyFields || b.dirtyFields) && M(D), x.state.next({ name: D, isDirty: W(D, F), dirtyFields: s.dirtyFields, errors: s.errors, isValid: s.isValid });
    } else nt(l, D, F);
  }, P = (D, F) => {
    nt(s.errors, D, F), x.state.next({ errors: s.errors });
  }, O = (D) => {
    s.errors = D, x.state.next({ errors: s.errors, isValid: false });
  }, B = (D, F, Z, fe) => {
    const oe = ye(i, D);
    if (oe) {
      const le = ye(l, D, ut(Z) ? ye(r, D) : Z);
      ut(le) || fe && fe.defaultChecked || F ? nt(l, D, F ? le : L1(oe._f)) : I(D, le), u.mount && !u.action && C();
    }
  }, H = (D, F, Z, fe, oe) => {
    let le = false, he = false;
    const Pe = { name: D };
    if (!t.disabled) {
      if (!Z || fe) {
        (v.isDirty || b.isDirty) && (he = s.isDirty, s.isDirty = Pe.isDirty = W(), le = he !== Pe.isDirty);
        const $e = mi(ye(r, D), F);
        he = !!ye(s.dirtyFields, D), $e ? xt(s.dirtyFields, D) : nt(s.dirtyFields, D, true), Pe.dirtyFields = s.dirtyFields, le = le || (v.dirtyFields || b.dirtyFields) && he !== !$e;
      }
      if (Z) {
        const $e = ye(s.touchedFields, D);
        $e || (nt(s.touchedFields, D, Z), Pe.touchedFields = s.touchedFields, le = le || (v.touchedFields || b.touchedFields) && $e !== Z);
      }
      le && oe && x.state.next(Pe);
    }
    return le ? Pe : {};
  }, k = (D, F, Z, fe) => {
    const oe = ye(s.errors, D), le = (v.isValid || b.isValid) && as(F) && s.isValid !== F;
    if (t.delayError && Z ? (f = S(() => P(D, Z)), f(t.delayError)) : (clearTimeout(m), f = null, Z ? nt(s.errors, D, Z) : xt(s.errors, D)), (Z ? !mi(oe, Z) : oe) || !$t(fe) || le) {
      const he = { ...fe, ...le && as(F) ? { isValid: F } : {}, errors: s.errors, name: D };
      s = { ...s, ...he }, x.state.next(he);
    }
  }, J = async (D) => (_(D, true), await t.resolver(l, t.context, c8(D || d.mount, i, t.criteriaMode, t.shouldUseNativeValidation))), G = async (D) => {
    const { errors: F } = await J(D);
    if (_(D), D) for (const Z of D) {
      const fe = ye(F, Z);
      fe ? nt(s.errors, Z, fe) : xt(s.errors, Z);
    }
    else s.errors = F;
    return F;
  }, K = async ({ name: D, eventType: F }) => {
    if (e.validate) {
      const Z = await e.validate({ formValues: l, formState: s, name: D, eventType: F });
      if (gt(Z)) for (const fe in Z) Z[fe] && pe(`${Fh}.${fe}`, { message: Xt(Z.message) ? Z.message : "", type: Hn.validate });
      else Xt(Z) || !Z ? pe(Fh, { message: Z || "", type: Hn.validate }) : Ne(Fh);
      return Z;
    }
    return true;
  }, Q = async ({ fields: D, onlyCheckValid: F, name: Z, eventType: fe, context: oe = { valid: true, runRootValidation: false } }) => {
    if (e.validate && (oe.runRootValidation = true, !await K({ name: Z, eventType: fe }) && (oe.valid = false, F))) return oe.valid;
    for (const le in D) {
      const he = D[le];
      if (he) {
        const { _f: Pe, ...$e } = he;
        if (Pe) {
          const Pt = d.array.has(Pe.name), Ft = he._f && u8(he._f);
          Ft && v.validatingFields && _([Pe.name], true);
          const St = await G1(he, d.disabled, l, T, t.shouldUseNativeValidation && !F, Pt);
          if (Ft && v.validatingFields && _([Pe.name]), St[Pe.name] && (oe.valid = false, F) || (!F && (ye(St, Pe.name) ? Pt ? g8(s.errors, St, Pe.name) : nt(s.errors, Pe.name, St[Pe.name]) : xt(s.errors, Pe.name)), e.shouldUseNativeValidation && St[Pe.name])) break;
        }
        !$t($e) && await Q({ context: oe, onlyCheckValid: F, fields: $e, name: le, eventType: fe });
      }
    }
    return oe.valid;
  }, ae = () => {
    for (const D of d.unMount) {
      const F = ye(i, D);
      F && (F._f.refs ? F._f.refs.every((Z) => !qh(Z)) : !qh(F._f.ref)) && Cn(D);
    }
    d.unMount = /* @__PURE__ */ new Set();
  }, W = (D, F) => !t.disabled && (D && F && nt(l, D, F), !mi(ue(), r)), re = (D, F, Z) => n8(D, d, { ...u.mount ? l : ut(F) ? r : Xt(D) ? { [D]: F } : F }, Z, F), V = (D) => ig(ye(u.mount ? l : r, D, t.shouldUnregister ? ye(r, D, []) : [])), I = (D, F, Z = {}) => {
    const fe = ye(i, D);
    let oe = F;
    if (fe) {
      const le = fe._f;
      le && (!le.disabled && nt(l, D, PC(F, le)), oe = pu(le.ref) && on(F) ? "" : F, OC(le.ref) ? [...le.ref.options].forEach((he) => he.selected = oe.includes(he.value)) : le.refs ? ll(le.ref) ? le.refs.forEach((he) => {
        (!he.defaultChecked || !he.disabled) && (Array.isArray(oe) ? he.checked = !!oe.find((Pe) => Pe === he.value) : he.checked = oe === he.value || !!oe);
      }) : le.refs.forEach((he) => he.checked = he.value === oe) : rg(le.ref) ? le.ref.value = "" : (le.ref.value = oe, le.ref.type || x.state.next({ name: D, values: At(l) })));
    }
    (Z.shouldDirty || Z.shouldTouch) && H(D, oe, Z.shouldTouch, Z.shouldDirty, true), Z.shouldValidate && de(D);
  }, L = (D, F, Z) => {
    for (const fe in F) {
      if (!F.hasOwnProperty(fe)) return;
      const oe = F[fe], le = D + "." + fe, he = ye(i, le);
      (d.array.has(D) || gt(oe) || he && !he._f) && !Ji(oe) ? L(le, oe, Z) : I(le, oe, Z);
    }
  }, te = (D, F, Z = {}) => {
    const fe = ye(i, D), oe = d.array.has(D), le = At(F);
    nt(l, D, le), oe ? (x.array.next({ name: D, values: At(l) }), (v.isDirty || v.dirtyFields || b.isDirty || b.dirtyFields) && Z.shouldDirty && (M(D), x.state.next({ name: D, dirtyFields: s.dirtyFields, isDirty: W(D, le) }))) : fe && !fe._f && !on(le) ? L(D, le, Z) : I(D, le, Z), U1(D, d) ? x.state.next({ ...s, name: D, values: At(l) }) : x.state.next({ name: u.mount ? D : void 0, values: At(l) });
  }, N = async (D) => {
    u.mount = true;
    const F = D.target;
    let Z = F.name, fe = true;
    const oe = ye(i, Z), le = ($e) => {
      fe = Number.isNaN($e) || Ji($e) && isNaN($e.getTime()) || mi($e, ye(l, Z, $e));
    }, he = z1(t.mode), Pe = z1(t.reValidateMode);
    if (oe) {
      let $e, Pt;
      const Ft = F.type ? L1(oe._f) : KV(D), St = D.type === Xa.BLUR || D.type === Xa.FOCUS_OUT, gs = !d8(oe._f) && !e.validate && !t.resolver && !ye(s.errors, Z) && !oe._f.deps || m8(St, ye(s.touchedFields, Z), s.isSubmitted, Pe, he), Us = U1(Z, d, St);
      nt(l, Z, Ft), St ? (!F || !F.readOnly) && (oe._f.onBlur && oe._f.onBlur(D), f && f(0)) : oe._f.onChange && oe._f.onChange(D);
      const ys = H(Z, Ft, St), qu = !$t(ys) || Us;
      if (!St && x.state.next({ name: Z, type: D.type, values: At(l) }), gs) return (v.isValid || b.isValid) && (t.mode === "onBlur" ? St && C() : St || C()), qu && x.state.next({ name: Z, ...Us ? {} : ys });
      if (!t.resolver && e.validate && await K({ name: Z, eventType: D.type }), !St && Us && x.state.next({ ...s }), t.resolver) {
        const { errors: Er } = await J([Z]);
        if (_([Z]), le(Ft), fe) {
          const ml = I1(s.errors, i, Z), aa = I1(Er, i, ml.name || Z);
          $e = aa.error, Z = aa.name, Pt = $t(Er);
        }
      } else _([Z], true), $e = (await G1(oe, d.disabled, l, T, t.shouldUseNativeValidation))[Z], _([Z]), le(Ft), fe && ($e ? Pt = false : (v.isValid || b.isValid) && (Pt = await Q({ fields: i, onlyCheckValid: true, name: Z, eventType: D.type })));
      fe && (oe._f.deps && (!Array.isArray(oe._f.deps) || oe._f.deps.length > 0) && de(oe._f.deps), k(Z, Pt, $e, ys));
    }
  }, ee = (D, F) => {
    if (ye(s.errors, F) && D.focus) return D.focus(), 1;
  }, de = async (D, F = {}) => {
    let Z, fe;
    const oe = Bo(D);
    if (t.resolver) {
      const le = await G(ut(D) ? D : oe);
      Z = $t(le), fe = D ? !oe.some((he) => ye(le, he)) : Z;
    } else D ? (fe = (await Promise.all(oe.map(async (le) => {
      const he = ye(i, le);
      return await Q({ fields: he && he._f ? { [le]: he } : he, eventType: Xa.TRIGGER });
    }))).every(Boolean), !(!fe && !s.isValid) && C()) : fe = Z = await Q({ fields: i, name: D, eventType: Xa.TRIGGER });
    return x.state.next({ ...!Xt(D) || (v.isValid || b.isValid) && Z !== s.isValid ? {} : { name: D }, ...t.resolver || !D ? { isValid: Z } : {}, errors: s.errors }), F.shouldFocus && !fe && Uo(i, ee, D ? oe : d.mount), fe;
  }, ue = (D, F) => {
    let Z = { ...u.mount ? l : r };
    return F && (Z = kC(F.dirtyFields ? s.dirtyFields : s.touchedFields, Z)), ut(D) ? Z : Xt(D) ? ye(Z, D) : D.map((fe) => ye(Z, fe));
  }, we = (D, F) => ({ invalid: !!ye((F || s).errors, D), isDirty: !!ye((F || s).dirtyFields, D), error: ye((F || s).errors, D), isValidating: !!ye(s.validatingFields, D), isTouched: !!ye((F || s).touchedFields, D) }), Ne = (D) => {
    const F = D ? Bo(D) : void 0;
    F?.forEach((Z) => xt(s.errors, Z)), F ? F.forEach((Z) => {
      x.state.next({ name: Z, errors: s.errors });
    }) : x.state.next({ errors: {} });
  }, pe = (D, F, Z) => {
    const fe = (ye(i, D, { _f: {} })._f || {}).ref, oe = ye(s.errors, D) || {}, { ref: le, message: he, type: Pe, ...$e } = oe;
    nt(s.errors, D, { ...$e, ...F, ref: fe }), x.state.next({ name: D, errors: s.errors, isValid: false }), Z && Z.shouldFocus && fe && fe.focus && fe.focus();
  }, it = (D, F) => Fn(D) ? x.state.subscribe({ next: (Z) => "values" in Z && D(re(void 0, F), Z) }) : re(D, F, true), Fe = (D) => x.state.subscribe({ next: (F) => {
    h8(D.name, F.name, D.exact) && f8(F, D.formState || v, fl, D.reRenderRoot) && D.callback({ values: { ...l }, ...s, ...F, defaultValues: r });
  } }).unsubscribe, Ze = (D) => (u.mount = true, b = { ...b, ...D.formState }, Fe({ ...D, formState: { ...y, ...D.formState } })), Cn = (D, F = {}) => {
    for (const Z of D ? Bo(D) : d.mount) d.mount.delete(Z), d.array.delete(Z), F.keepValue || (xt(i, Z), xt(l, Z)), !F.keepError && xt(s.errors, Z), !F.keepDirty && xt(s.dirtyFields, Z), !F.keepTouched && xt(s.touchedFields, Z), !F.keepIsValidating && xt(s.validatingFields, Z), !t.shouldUnregister && !F.keepDefaultValue && xt(r, Z);
    x.state.next({ values: At(l) }), x.state.next({ ...s, ...F.keepDirty ? { isDirty: W() } : {} }), !F.keepIsValid && C();
  }, Jt = ({ disabled: D, name: F }) => {
    if (as(D) && u.mount || D || d.disabled.has(F)) {
      const oe = d.disabled.has(F) !== !!D;
      D ? d.disabled.add(F) : d.disabled.delete(F), oe && u.mount && !u.action && C();
    }
  }, en = (D, F = {}) => {
    let Z = ye(i, D);
    const fe = as(F.disabled) || as(t.disabled), oe = !d.registerName.has(D) && Z && !Z._f.mount;
    return nt(i, D, { ...Z || {}, _f: { ...Z && Z._f ? Z._f : { ref: { name: D } }, name: D, mount: true, ...F } }), d.mount.add(D), Z && !oe ? Jt({ disabled: as(F.disabled) ? F.disabled : t.disabled, name: D }) : B(D, true, F.value), { ...fe ? { disabled: F.disabled || t.disabled } : {}, ...t.progressive ? { required: !!F.required, min: No(F.min), max: No(F.max), minLength: No(F.minLength), maxLength: No(F.maxLength), pattern: No(F.pattern) } : {}, name: D, onChange: N, onBlur: N, ref: (le) => {
      if (le) {
        d.registerName.add(D), en(D, F), d.registerName.delete(D), Z = ye(i, D);
        const he = ut(le.value) && le.querySelectorAll && le.querySelectorAll("input,select,textarea")[0] || le, Pe = i8(he), $e = Z._f.refs || [];
        if (Pe ? $e.find((Pt) => Pt === he) : he === Z._f.ref) return;
        nt(i, D, { _f: { ...Z._f, ...Pe ? { refs: [...$e.filter(qh), he, ...Array.isArray(ye(r, D)) ? [{}] : []], ref: { type: he.type, name: D } } : { ref: he } } }), B(D, false, void 0, he);
      } else Z = ye(i, D, {}), Z._f && (Z._f.mount = false), (t.shouldUnregister || F.shouldUnregister) && !(QV(d.array, D) && u.action) && d.unMount.add(D);
    } };
  }, Bt = () => t.shouldFocusError && Uo(i, ee, d.mount), Wn = (D) => {
    as(D) && (x.state.next({ disabled: D }), Uo(i, (F, Z) => {
      const fe = ye(i, Z);
      fe && (F.disabled = fe._f.disabled || D, Array.isArray(fe._f.refs) && fe._f.refs.forEach((oe) => {
        oe.disabled = fe._f.disabled || D;
      }));
    }, 0, false));
  }, cl = (D, F) => async (Z) => {
    let fe;
    Z && (Z.preventDefault && Z.preventDefault(), Z.persist && Z.persist());
    let oe = At(l);
    if (x.state.next({ isSubmitting: true }), t.resolver) {
      const { errors: le, values: he } = await J();
      _(), s.errors = le, oe = At(he);
    } else await Q({ fields: i, eventType: Xa.SUBMIT });
    if (d.disabled.size) for (const le of d.disabled) xt(oe, le);
    if (xt(s.errors, jC), $t(s.errors)) {
      x.state.next({ errors: {} });
      try {
        await D(oe, Z);
      } catch (le) {
        fe = le;
      }
    } else F && await F({ ...s.errors }, Z), Bt(), setTimeout(Bt);
    if (x.state.next({ isSubmitted: true, isSubmitting: false, isSubmitSuccessful: $t(s.errors) && !fe, submitCount: s.submitCount + 1, errors: s.errors }), fe) throw fe;
  }, Fu = (D, F = {}) => {
    ye(i, D) && (ut(F.defaultValue) ? te(D, At(ye(r, D))) : (te(D, F.defaultValue), nt(r, D, At(F.defaultValue))), F.keepTouched || xt(s.touchedFields, D), F.keepDirty || (xt(s.dirtyFields, D), s.isDirty = F.defaultValue ? W(D, At(ye(r, D))) : W()), F.keepError || (xt(s.errors, D), v.isValid && C()), x.state.next({ ...s }));
  }, un = (D, F = {}) => {
    const Z = D ? At(D) : r, fe = At(Z), oe = $t(D), le = oe ? r : fe;
    if (F.keepDefaultValues || (r = Z), !F.keepValues) {
      if (F.keepDirtyValues) {
        const he = /* @__PURE__ */ new Set([...d.mount, ...Object.keys(Mo(r, l))]);
        for (const Pe of Array.from(he)) {
          const $e = ye(s.dirtyFields, Pe), Pt = ye(l, Pe), Ft = ye(le, Pe);
          $e && !ut(Pt) ? nt(le, Pe, Pt) : !$e && !ut(Ft) && te(Pe, Ft);
        }
      } else {
        if (sg && ut(D)) for (const he of d.mount) {
          const Pe = ye(i, he);
          if (Pe && Pe._f) {
            const $e = Array.isArray(Pe._f.refs) ? Pe._f.refs[0] : Pe._f.ref;
            if (pu($e)) {
              const Pt = $e.closest("form");
              if (Pt) {
                Pt.reset();
                break;
              }
            }
          }
        }
        if (F.keepFieldsRef) for (const he of d.mount) te(he, ye(le, he));
        else i = {};
      }
      l = t.shouldUnregister ? F.keepDefaultValues ? At(r) : {} : At(le), x.array.next({ values: { ...le } }), x.state.next({ values: { ...le } });
    }
    d = { mount: F.keepDirtyValues ? d.mount : /* @__PURE__ */ new Set(), unMount: /* @__PURE__ */ new Set(), array: /* @__PURE__ */ new Set(), registerName: /* @__PURE__ */ new Set(), disabled: /* @__PURE__ */ new Set(), watch: /* @__PURE__ */ new Set(), watchAll: false, focus: "" }, u.mount = !v.isValid || !!F.keepIsValid || !!F.keepDirtyValues || !t.shouldUnregister && !$t(le), u.watch = !!t.shouldUnregister, u.keepIsValid = !!F.keepIsValid, u.action = false, F.keepErrors || (s.errors = {}), x.state.next({ submitCount: F.keepSubmitCount ? s.submitCount : 0, isDirty: oe ? false : F.keepDirty ? s.isDirty : !!(F.keepDefaultValues && !mi(D, r)), isSubmitted: F.keepIsSubmitted ? s.isSubmitted : false, dirtyFields: oe ? {} : F.keepDirtyValues ? F.keepDefaultValues && l ? Mo(r, l) : s.dirtyFields : F.keepDefaultValues && D ? Mo(r, D) : F.keepDirty ? s.dirtyFields : {}, touchedFields: F.keepTouched ? s.touchedFields : {}, errors: F.keepErrors ? s.errors : {}, isSubmitSuccessful: F.keepIsSubmitSuccessful ? s.isSubmitSuccessful : false, isSubmitting: false, defaultValues: r });
  }, ul = (D, F) => un(Fn(D) ? D(l) : D, { ...t.resetOptions, ...F }), dl = (D, F = {}) => {
    const Z = ye(i, D), fe = Z && Z._f;
    if (fe) {
      const oe = fe.refs ? fe.refs[0] : fe.ref;
      oe.focus && setTimeout(() => {
        oe.focus(), F.shouldSelect && Fn(oe.select) && oe.select();
      });
    }
  }, fl = (D) => {
    s = { ...s, ...D };
  }, hl = { control: { register: en, unregister: Cn, getFieldState: we, handleSubmit: cl, setError: pe, _subscribe: Fe, _runSchema: J, _updateIsValidating: _, _focusError: Bt, _getWatch: re, _getDirty: W, _setValid: C, _setFieldArray: j, _setDisabledField: Jt, _setErrors: O, _getFieldArray: V, _reset: un, _resetDefaultValues: () => Fn(t.defaultValues) && t.defaultValues().then((D) => {
    ul(D, t.resetOptions), x.state.next({ isLoading: false });
  }), _removeUnmounted: ae, _disableForm: Wn, _subjects: x, _proxyFormState: v, get _fields() {
    return i;
  }, get _formValues() {
    return l;
  }, get _state() {
    return u;
  }, set _state(D) {
    u = D;
  }, get _defaultValues() {
    return r;
  }, get _names() {
    return d;
  }, set _names(D) {
    d = D;
  }, get _formState() {
    return s;
  }, get _options() {
    return t;
  }, set _options(D) {
    t = { ...t, ...D };
  } }, subscribe: Ze, trigger: de, register: en, handleSubmit: cl, watch: it, setValue: te, getValues: ue, reset: ul, resetField: Fu, clearErrors: Ne, unregister: Cn, setError: pe, setFocus: dl, getFieldState: we };
  return { ...hl, formControl: hl };
}
function LC(e = {}) {
  const t = ge.useRef(void 0), s = ge.useRef(void 0), [i, r] = ge.useState({ isDirty: false, isValidating: false, isLoading: Fn(e.defaultValues), isSubmitted: false, isSubmitting: false, isSubmitSuccessful: false, isValid: false, submitCount: 0, dirtyFields: {}, touchedFields: {}, validatingFields: {}, errors: e.errors || {}, disabled: e.disabled || false, isReady: false, defaultValues: Fn(e.defaultValues) ? void 0 : e.defaultValues });
  if (!t.current) if (e.formControl) t.current = { ...e.formControl, formState: i }, e.defaultValues && !Fn(e.defaultValues) && e.formControl.reset(e.defaultValues, e.resetOptions);
  else {
    const { formControl: u, ...d } = v8(e);
    t.current = { ...d, formState: i };
  }
  const l = t.current.control;
  return l._options = e, t8(() => {
    const u = l._subscribe({ formState: l._proxyFormState, callback: () => r({ ...l._formState }), reRenderRoot: true });
    return r((d) => ({ ...d, isReady: true })), l._formState.isReady = true, u;
  }, [l]), ge.useEffect(() => l._disableForm(e.disabled), [l, e.disabled]), ge.useEffect(() => {
    e.mode && (l._options.mode = e.mode), e.reValidateMode && (l._options.reValidateMode = e.reValidateMode);
  }, [l, e.mode, e.reValidateMode]), ge.useEffect(() => {
    e.errors && (l._setErrors(e.errors), l._focusError());
  }, [l, e.errors]), ge.useEffect(() => {
    e.shouldUnregister && l._subjects.state.next({ values: l._getWatch() });
  }, [l, e.shouldUnregister]), ge.useEffect(() => {
    if (l._proxyFormState.isDirty) {
      const u = l._getDirty();
      u !== i.isDirty && l._subjects.state.next({ isDirty: u });
    }
  }, [l, i.isDirty]), ge.useEffect(() => {
    var u;
    e.values && !mi(e.values, s.current) ? (l._reset(e.values, { keepFieldsRef: true, ...l._options.resetOptions }), !((u = l._options.resetOptions) === null || u === void 0) && u.keepIsValid || l._setValid(), s.current = e.values, r((d) => ({ ...d }))) : l._resetDefaultValues();
  }, [l, e.values]), ge.useEffect(() => {
    l._state.mount || (l._setValid(), l._state.mount = true), l._state.watch && (l._state.watch = false, l._subjects.state.next({ ...l._formState })), l._removeUnmounted();
  }), t.current.formState = ge.useMemo(() => e8(i, l), [l, i]), t.current;
}
const F1 = (e, t, s) => {
  if (e && "reportValidity" in e) {
    const i = ye(s, t);
    e.setCustomValidity(i && i.message || ""), e.reportValidity();
  }
}, zC = (e, t) => {
  for (const s in t.fields) {
    const i = t.fields[s];
    i && i.ref && "reportValidity" in i.ref ? F1(i.ref, s, e) : i.refs && i.refs.forEach((r) => F1(r, s, e));
  }
}, x8 = (e, t) => {
  t.shouldUseNativeValidation && zC(e, t);
  const s = {};
  for (const i in e) {
    const r = ye(t.fields, i), l = Object.assign(e[i] || {}, { ref: r && r.ref });
    if (b8(t.names || Object.keys(e), i)) {
      const u = Object.assign({}, ye(s, i));
      nt(u, "root", l), nt(s, i, u);
    } else nt(s, i, l);
  }
  return s;
}, b8 = (e, t) => e.some((s) => s.startsWith(t + "."));
var w8 = function(e, t) {
  for (var s = {}; e.length; ) {
    var i = e[0], r = i.code, l = i.message, u = i.path.join(".");
    if (!s[u]) if ("unionErrors" in i) {
      var d = i.unionErrors[0].errors[0];
      s[u] = { message: d.message, type: d.code };
    } else s[u] = { message: l, type: r };
    if ("unionErrors" in i && i.unionErrors.forEach(function(y) {
      return y.errors.forEach(function(v) {
        return e.push(v);
      });
    }), t) {
      var f = s[u].types, m = f && f[i.code];
      s[u] = MC(u, t, s, r, m ? [].concat(m, i.message) : i.message);
    }
    e.shift();
  }
  return s;
}, BC = function(e, t, s) {
  return s === void 0 && (s = {}), function(i, r, l) {
    try {
      return Promise.resolve((function(u, d) {
        try {
          var f = Promise.resolve(e[s.mode === "sync" ? "parse" : "parseAsync"](i, t)).then(function(m) {
            return l.shouldUseNativeValidation && zC({}, l), { errors: {}, values: s.raw ? i : m };
          });
        } catch (m) {
          return d(m);
        }
        return f && f.then ? f.then(void 0, d) : f;
      })(0, function(u) {
        if ((function(d) {
          return Array.isArray(d?.errors);
        })(u)) return { values: {}, errors: x8(w8(u.errors, !l.shouldUseNativeValidation && l.criteriaMode === "all"), l) };
        throw u;
      }));
    } catch (u) {
      return Promise.reject(u);
    }
  };
}, Xe;
(function(e) {
  e.assertEqual = (r) => {
  };
  function t(r) {
  }
  e.assertIs = t;
  function s(r) {
    throw new Error();
  }
  e.assertNever = s, e.arrayToEnum = (r) => {
    const l = {};
    for (const u of r) l[u] = u;
    return l;
  }, e.getValidEnumValues = (r) => {
    const l = e.objectKeys(r).filter((d) => typeof r[r[d]] != "number"), u = {};
    for (const d of l) u[d] = r[d];
    return e.objectValues(u);
  }, e.objectValues = (r) => e.objectKeys(r).map(function(l) {
    return r[l];
  }), e.objectKeys = typeof Object.keys == "function" ? (r) => Object.keys(r) : (r) => {
    const l = [];
    for (const u in r) Object.prototype.hasOwnProperty.call(r, u) && l.push(u);
    return l;
  }, e.find = (r, l) => {
    for (const u of r) if (l(u)) return u;
  }, e.isInteger = typeof Number.isInteger == "function" ? (r) => Number.isInteger(r) : (r) => typeof r == "number" && Number.isFinite(r) && Math.floor(r) === r;
  function i(r, l = " | ") {
    return r.map((u) => typeof u == "string" ? `'${u}'` : u).join(l);
  }
  e.joinValues = i, e.jsonStringifyReplacer = (r, l) => typeof l == "bigint" ? l.toString() : l;
})(Xe || (Xe = {}));
var q1;
(function(e) {
  e.mergeShapes = (t, s) => ({ ...t, ...s });
})(q1 || (q1 = {}));
const Te = Xe.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]), hi = (e) => {
  switch (typeof e) {
    case "undefined":
      return Te.undefined;
    case "string":
      return Te.string;
    case "number":
      return Number.isNaN(e) ? Te.nan : Te.number;
    case "boolean":
      return Te.boolean;
    case "function":
      return Te.function;
    case "bigint":
      return Te.bigint;
    case "symbol":
      return Te.symbol;
    case "object":
      return Array.isArray(e) ? Te.array : e === null ? Te.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? Te.promise : typeof Map < "u" && e instanceof Map ? Te.map : typeof Set < "u" && e instanceof Set ? Te.set : typeof Date < "u" && e instanceof Date ? Te.date : Te.object;
    default:
      return Te.unknown;
  }
}, ce = Xe.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
class zs extends Error {
  get errors() {
    return this.issues;
  }
  constructor(t) {
    super(), this.issues = [], this.addIssue = (i) => {
      this.issues = [...this.issues, i];
    }, this.addIssues = (i = []) => {
      this.issues = [...this.issues, ...i];
    };
    const s = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, s) : this.__proto__ = s, this.name = "ZodError", this.issues = t;
  }
  format(t) {
    const s = t || function(l) {
      return l.message;
    }, i = { _errors: [] }, r = (l) => {
      for (const u of l.issues) if (u.code === "invalid_union") u.unionErrors.map(r);
      else if (u.code === "invalid_return_type") r(u.returnTypeError);
      else if (u.code === "invalid_arguments") r(u.argumentsError);
      else if (u.path.length === 0) i._errors.push(s(u));
      else {
        let d = i, f = 0;
        for (; f < u.path.length; ) {
          const m = u.path[f];
          f === u.path.length - 1 ? (d[m] = d[m] || { _errors: [] }, d[m]._errors.push(s(u))) : d[m] = d[m] || { _errors: [] }, d = d[m], f++;
        }
      }
    };
    return r(this), i;
  }
  static assert(t) {
    if (!(t instanceof zs)) throw new Error(`Not a ZodError: ${t}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, Xe.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(t = (s) => s.message) {
    const s = {}, i = [];
    for (const r of this.issues) if (r.path.length > 0) {
      const l = r.path[0];
      s[l] = s[l] || [], s[l].push(t(r));
    } else i.push(t(r));
    return { formErrors: i, fieldErrors: s };
  }
  get formErrors() {
    return this.flatten();
  }
}
zs.create = (e) => new zs(e);
const Bm = (e, t) => {
  let s;
  switch (e.code) {
    case ce.invalid_type:
      e.received === Te.undefined ? s = "Required" : s = `Expected ${e.expected}, received ${e.received}`;
      break;
    case ce.invalid_literal:
      s = `Invalid literal value, expected ${JSON.stringify(e.expected, Xe.jsonStringifyReplacer)}`;
      break;
    case ce.unrecognized_keys:
      s = `Unrecognized key(s) in object: ${Xe.joinValues(e.keys, ", ")}`;
      break;
    case ce.invalid_union:
      s = "Invalid input";
      break;
    case ce.invalid_union_discriminator:
      s = `Invalid discriminator value. Expected ${Xe.joinValues(e.options)}`;
      break;
    case ce.invalid_enum_value:
      s = `Invalid enum value. Expected ${Xe.joinValues(e.options)}, received '${e.received}'`;
      break;
    case ce.invalid_arguments:
      s = "Invalid function arguments";
      break;
    case ce.invalid_return_type:
      s = "Invalid function return type";
      break;
    case ce.invalid_date:
      s = "Invalid date";
      break;
    case ce.invalid_string:
      typeof e.validation == "object" ? "includes" in e.validation ? (s = `Invalid input: must include "${e.validation.includes}"`, typeof e.validation.position == "number" && (s = `${s} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? s = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? s = `Invalid input: must end with "${e.validation.endsWith}"` : Xe.assertNever(e.validation) : e.validation !== "regex" ? s = `Invalid ${e.validation}` : s = "Invalid";
      break;
    case ce.too_small:
      e.type === "array" ? s = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : e.type === "string" ? s = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : e.type === "number" ? s = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "bigint" ? s = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "date" ? s = `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : s = "Invalid input";
      break;
    case ce.too_big:
      e.type === "array" ? s = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : e.type === "string" ? s = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : e.type === "number" ? s = `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "bigint" ? s = `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "date" ? s = `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : s = "Invalid input";
      break;
    case ce.custom:
      s = "Invalid input";
      break;
    case ce.invalid_intersection_types:
      s = "Intersection results could not be merged";
      break;
    case ce.not_multiple_of:
      s = `Number must be a multiple of ${e.multipleOf}`;
      break;
    case ce.not_finite:
      s = "Number must be finite";
      break;
    default:
      s = t.defaultError, Xe.assertNever(e);
  }
  return { message: s };
};
let S8 = Bm;
function T8() {
  return S8;
}
const C8 = (e) => {
  const { data: t, path: s, errorMaps: i, issueData: r } = e, l = [...s, ...r.path || []], u = { ...r, path: l };
  if (r.message !== void 0) return { ...r, path: l, message: r.message };
  let d = "";
  const f = i.filter((m) => !!m).slice().reverse();
  for (const m of f) d = m(u, { data: t, defaultError: d }).message;
  return { ...r, path: l, message: d };
};
function me(e, t) {
  const s = T8(), i = C8({ issueData: t, data: e.data, path: e.path, errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, s, s === Bm ? void 0 : Bm].filter((r) => !!r) });
  e.common.issues.push(i);
}
class Tn {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(t, s) {
    const i = [];
    for (const r of s) {
      if (r.status === "aborted") return Oe;
      r.status === "dirty" && t.dirty(), i.push(r.value);
    }
    return { status: t.value, value: i };
  }
  static async mergeObjectAsync(t, s) {
    const i = [];
    for (const r of s) {
      const l = await r.key, u = await r.value;
      i.push({ key: l, value: u });
    }
    return Tn.mergeObjectSync(t, i);
  }
  static mergeObjectSync(t, s) {
    const i = {};
    for (const r of s) {
      const { key: l, value: u } = r;
      if (l.status === "aborted" || u.status === "aborted") return Oe;
      l.status === "dirty" && t.dirty(), u.status === "dirty" && t.dirty(), l.value !== "__proto__" && (typeof u.value < "u" || r.alwaysSet) && (i[l.value] = u.value);
    }
    return { status: t.value, value: i };
  }
}
const Oe = Object.freeze({ status: "aborted" }), ko = (e) => ({ status: "dirty", value: e }), Vn = (e) => ({ status: "valid", value: e }), $1 = (e) => e.status === "aborted", Y1 = (e) => e.status === "dirty", dr = (e) => e.status === "valid", yu = (e) => typeof Promise < "u" && e instanceof Promise;
var Ce;
(function(e) {
  e.errToObj = (t) => typeof t == "string" ? { message: t } : t || {}, e.toString = (t) => typeof t == "string" ? t : t?.message;
})(Ce || (Ce = {}));
class Ei {
  constructor(t, s, i, r) {
    this._cachedPath = [], this.parent = t, this.data = s, this._path = i, this._key = r;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const X1 = (e, t) => {
  if (dr(t)) return { success: true, data: t.value };
  if (!e.common.issues.length) throw new Error("Validation failed but no issues detected.");
  return { success: false, get error() {
    if (this._error) return this._error;
    const s = new zs(e.common.issues);
    return this._error = s, this._error;
  } };
};
function Be(e) {
  if (!e) return {};
  const { errorMap: t, invalid_type_error: s, required_error: i, description: r } = e;
  if (t && (s || i)) throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return t ? { errorMap: t, description: r } : { errorMap: (u, d) => {
    const { message: f } = e;
    return u.code === "invalid_enum_value" ? { message: f ?? d.defaultError } : typeof d.data > "u" ? { message: f ?? i ?? d.defaultError } : u.code !== "invalid_type" ? { message: d.defaultError } : { message: f ?? s ?? d.defaultError };
  }, description: r };
}
class qe {
  get description() {
    return this._def.description;
  }
  _getType(t) {
    return hi(t.data);
  }
  _getOrReturnCtx(t, s) {
    return s || { common: t.parent.common, data: t.data, parsedType: hi(t.data), schemaErrorMap: this._def.errorMap, path: t.path, parent: t.parent };
  }
  _processInputParams(t) {
    return { status: new Tn(), ctx: { common: t.parent.common, data: t.data, parsedType: hi(t.data), schemaErrorMap: this._def.errorMap, path: t.path, parent: t.parent } };
  }
  _parseSync(t) {
    const s = this._parse(t);
    if (yu(s)) throw new Error("Synchronous parse encountered promise.");
    return s;
  }
  _parseAsync(t) {
    const s = this._parse(t);
    return Promise.resolve(s);
  }
  parse(t, s) {
    const i = this.safeParse(t, s);
    if (i.success) return i.data;
    throw i.error;
  }
  safeParse(t, s) {
    const i = { common: { issues: [], async: s?.async ?? false, contextualErrorMap: s?.errorMap }, path: s?.path || [], schemaErrorMap: this._def.errorMap, parent: null, data: t, parsedType: hi(t) }, r = this._parseSync({ data: t, path: i.path, parent: i });
    return X1(i, r);
  }
  "~validate"(t) {
    const s = { common: { issues: [], async: !!this["~standard"].async }, path: [], schemaErrorMap: this._def.errorMap, parent: null, data: t, parsedType: hi(t) };
    if (!this["~standard"].async) try {
      const i = this._parseSync({ data: t, path: [], parent: s });
      return dr(i) ? { value: i.value } : { issues: s.common.issues };
    } catch (i) {
      i?.message?.toLowerCase()?.includes("encountered") && (this["~standard"].async = true), s.common = { issues: [], async: true };
    }
    return this._parseAsync({ data: t, path: [], parent: s }).then((i) => dr(i) ? { value: i.value } : { issues: s.common.issues });
  }
  async parseAsync(t, s) {
    const i = await this.safeParseAsync(t, s);
    if (i.success) return i.data;
    throw i.error;
  }
  async safeParseAsync(t, s) {
    const i = { common: { issues: [], contextualErrorMap: s?.errorMap, async: true }, path: s?.path || [], schemaErrorMap: this._def.errorMap, parent: null, data: t, parsedType: hi(t) }, r = this._parse({ data: t, path: i.path, parent: i }), l = await (yu(r) ? r : Promise.resolve(r));
    return X1(i, l);
  }
  refine(t, s) {
    const i = (r) => typeof s == "string" || typeof s > "u" ? { message: s } : typeof s == "function" ? s(r) : s;
    return this._refinement((r, l) => {
      const u = t(r), d = () => l.addIssue({ code: ce.custom, ...i(r) });
      return typeof Promise < "u" && u instanceof Promise ? u.then((f) => f ? true : (d(), false)) : u ? true : (d(), false);
    });
  }
  refinement(t, s) {
    return this._refinement((i, r) => t(i) ? true : (r.addIssue(typeof s == "function" ? s(i, r) : s), false));
  }
  _refinement(t) {
    return new hr({ schema: this, typeName: Re.ZodEffects, effect: { type: "refinement", refinement: t } });
  }
  superRefine(t) {
    return this._refinement(t);
  }
  constructor(t) {
    this.spa = this.safeParseAsync, this._def = t, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = { version: 1, vendor: "zod", validate: (s) => this["~validate"](s) };
  }
  optional() {
    return xi.create(this, this._def);
  }
  nullable() {
    return mr.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return hs.create(this);
  }
  promise() {
    return wu.create(this, this._def);
  }
  or(t) {
    return xu.create([this, t], this._def);
  }
  and(t) {
    return bu.create(this, t, this._def);
  }
  transform(t) {
    return new hr({ ...Be(this._def), schema: this, typeName: Re.ZodEffects, effect: { type: "transform", transform: t } });
  }
  default(t) {
    const s = typeof t == "function" ? t : () => t;
    return new Hm({ ...Be(this._def), innerType: this, defaultValue: s, typeName: Re.ZodDefault });
  }
  brand() {
    return new Y8({ typeName: Re.ZodBranded, type: this, ...Be(this._def) });
  }
  catch(t) {
    const s = typeof t == "function" ? t : () => t;
    return new Gm({ ...Be(this._def), innerType: this, catchValue: s, typeName: Re.ZodCatch });
  }
  describe(t) {
    const s = this.constructor;
    return new s({ ...this._def, description: t });
  }
  pipe(t) {
    return lg.create(this, t);
  }
  readonly() {
    return Fm.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const E8 = /^c[^\s-]{8,}$/i, A8 = /^[0-9a-z]+$/, N8 = /^[0-9A-HJKMNP-TV-Z]{26}$/i, _8 = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, j8 = /^[a-z0-9_-]{21}$/i, M8 = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, k8 = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, O8 = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, R8 = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let $h;
const D8 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, P8 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, V8 = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, L8 = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, z8 = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, B8 = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, UC = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", U8 = new RegExp(`^${UC}$`);
function IC(e) {
  let t = "[0-5]\\d";
  e.precision ? t = `${t}\\.\\d{${e.precision}}` : e.precision == null && (t = `${t}(\\.\\d+)?`);
  const s = e.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${s}`;
}
function I8(e) {
  return new RegExp(`^${IC(e)}$`);
}
function H8(e) {
  let t = `${UC}T${IC(e)}`;
  const s = [];
  return s.push(e.local ? "Z?" : "Z"), e.offset && s.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${s.join("|")})`, new RegExp(`^${t}$`);
}
function G8(e, t) {
  return !!((t === "v4" || !t) && D8.test(e) || (t === "v6" || !t) && V8.test(e));
}
function F8(e, t) {
  if (!M8.test(e)) return false;
  try {
    const [s] = e.split(".");
    if (!s) return false;
    const i = s.replace(/-/g, "+").replace(/_/g, "/").padEnd(s.length + (4 - s.length % 4) % 4, "="), r = JSON.parse(atob(i));
    return !(typeof r != "object" || r === null || "typ" in r && r?.typ !== "JWT" || !r.alg || t && r.alg !== t);
  } catch {
    return false;
  }
}
function q8(e, t) {
  return !!((t === "v4" || !t) && P8.test(e) || (t === "v6" || !t) && L8.test(e));
}
class yi extends qe {
  _parse(t) {
    if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== Te.string) {
      const l = this._getOrReturnCtx(t);
      return me(l, { code: ce.invalid_type, expected: Te.string, received: l.parsedType }), Oe;
    }
    const i = new Tn();
    let r;
    for (const l of this._def.checks) if (l.kind === "min") t.data.length < l.value && (r = this._getOrReturnCtx(t, r), me(r, { code: ce.too_small, minimum: l.value, type: "string", inclusive: true, exact: false, message: l.message }), i.dirty());
    else if (l.kind === "max") t.data.length > l.value && (r = this._getOrReturnCtx(t, r), me(r, { code: ce.too_big, maximum: l.value, type: "string", inclusive: true, exact: false, message: l.message }), i.dirty());
    else if (l.kind === "length") {
      const u = t.data.length > l.value, d = t.data.length < l.value;
      (u || d) && (r = this._getOrReturnCtx(t, r), u ? me(r, { code: ce.too_big, maximum: l.value, type: "string", inclusive: true, exact: true, message: l.message }) : d && me(r, { code: ce.too_small, minimum: l.value, type: "string", inclusive: true, exact: true, message: l.message }), i.dirty());
    } else if (l.kind === "email") O8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "email", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "emoji") $h || ($h = new RegExp(R8, "u")), $h.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "emoji", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "uuid") _8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "uuid", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "nanoid") j8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "nanoid", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "cuid") E8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "cuid", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "cuid2") A8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "cuid2", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "ulid") N8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "ulid", code: ce.invalid_string, message: l.message }), i.dirty());
    else if (l.kind === "url") try {
      new URL(t.data);
    } catch {
      r = this._getOrReturnCtx(t, r), me(r, { validation: "url", code: ce.invalid_string, message: l.message }), i.dirty();
    }
    else l.kind === "regex" ? (l.regex.lastIndex = 0, l.regex.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "regex", code: ce.invalid_string, message: l.message }), i.dirty())) : l.kind === "trim" ? t.data = t.data.trim() : l.kind === "includes" ? t.data.includes(l.value, l.position) || (r = this._getOrReturnCtx(t, r), me(r, { code: ce.invalid_string, validation: { includes: l.value, position: l.position }, message: l.message }), i.dirty()) : l.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : l.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : l.kind === "startsWith" ? t.data.startsWith(l.value) || (r = this._getOrReturnCtx(t, r), me(r, { code: ce.invalid_string, validation: { startsWith: l.value }, message: l.message }), i.dirty()) : l.kind === "endsWith" ? t.data.endsWith(l.value) || (r = this._getOrReturnCtx(t, r), me(r, { code: ce.invalid_string, validation: { endsWith: l.value }, message: l.message }), i.dirty()) : l.kind === "datetime" ? H8(l).test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { code: ce.invalid_string, validation: "datetime", message: l.message }), i.dirty()) : l.kind === "date" ? U8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { code: ce.invalid_string, validation: "date", message: l.message }), i.dirty()) : l.kind === "time" ? I8(l).test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { code: ce.invalid_string, validation: "time", message: l.message }), i.dirty()) : l.kind === "duration" ? k8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "duration", code: ce.invalid_string, message: l.message }), i.dirty()) : l.kind === "ip" ? G8(t.data, l.version) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "ip", code: ce.invalid_string, message: l.message }), i.dirty()) : l.kind === "jwt" ? F8(t.data, l.alg) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "jwt", code: ce.invalid_string, message: l.message }), i.dirty()) : l.kind === "cidr" ? q8(t.data, l.version) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "cidr", code: ce.invalid_string, message: l.message }), i.dirty()) : l.kind === "base64" ? z8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "base64", code: ce.invalid_string, message: l.message }), i.dirty()) : l.kind === "base64url" ? B8.test(t.data) || (r = this._getOrReturnCtx(t, r), me(r, { validation: "base64url", code: ce.invalid_string, message: l.message }), i.dirty()) : Xe.assertNever(l);
    return { status: i.value, value: t.data };
  }
  _regex(t, s, i) {
    return this.refinement((r) => t.test(r), { validation: s, code: ce.invalid_string, ...Ce.errToObj(i) });
  }
  _addCheck(t) {
    return new yi({ ...this._def, checks: [...this._def.checks, t] });
  }
  email(t) {
    return this._addCheck({ kind: "email", ...Ce.errToObj(t) });
  }
  url(t) {
    return this._addCheck({ kind: "url", ...Ce.errToObj(t) });
  }
  emoji(t) {
    return this._addCheck({ kind: "emoji", ...Ce.errToObj(t) });
  }
  uuid(t) {
    return this._addCheck({ kind: "uuid", ...Ce.errToObj(t) });
  }
  nanoid(t) {
    return this._addCheck({ kind: "nanoid", ...Ce.errToObj(t) });
  }
  cuid(t) {
    return this._addCheck({ kind: "cuid", ...Ce.errToObj(t) });
  }
  cuid2(t) {
    return this._addCheck({ kind: "cuid2", ...Ce.errToObj(t) });
  }
  ulid(t) {
    return this._addCheck({ kind: "ulid", ...Ce.errToObj(t) });
  }
  base64(t) {
    return this._addCheck({ kind: "base64", ...Ce.errToObj(t) });
  }
  base64url(t) {
    return this._addCheck({ kind: "base64url", ...Ce.errToObj(t) });
  }
  jwt(t) {
    return this._addCheck({ kind: "jwt", ...Ce.errToObj(t) });
  }
  ip(t) {
    return this._addCheck({ kind: "ip", ...Ce.errToObj(t) });
  }
  cidr(t) {
    return this._addCheck({ kind: "cidr", ...Ce.errToObj(t) });
  }
  datetime(t) {
    return typeof t == "string" ? this._addCheck({ kind: "datetime", precision: null, offset: false, local: false, message: t }) : this._addCheck({ kind: "datetime", precision: typeof t?.precision > "u" ? null : t?.precision, offset: t?.offset ?? false, local: t?.local ?? false, ...Ce.errToObj(t?.message) });
  }
  date(t) {
    return this._addCheck({ kind: "date", message: t });
  }
  time(t) {
    return typeof t == "string" ? this._addCheck({ kind: "time", precision: null, message: t }) : this._addCheck({ kind: "time", precision: typeof t?.precision > "u" ? null : t?.precision, ...Ce.errToObj(t?.message) });
  }
  duration(t) {
    return this._addCheck({ kind: "duration", ...Ce.errToObj(t) });
  }
  regex(t, s) {
    return this._addCheck({ kind: "regex", regex: t, ...Ce.errToObj(s) });
  }
  includes(t, s) {
    return this._addCheck({ kind: "includes", value: t, position: s?.position, ...Ce.errToObj(s?.message) });
  }
  startsWith(t, s) {
    return this._addCheck({ kind: "startsWith", value: t, ...Ce.errToObj(s) });
  }
  endsWith(t, s) {
    return this._addCheck({ kind: "endsWith", value: t, ...Ce.errToObj(s) });
  }
  min(t, s) {
    return this._addCheck({ kind: "min", value: t, ...Ce.errToObj(s) });
  }
  max(t, s) {
    return this._addCheck({ kind: "max", value: t, ...Ce.errToObj(s) });
  }
  length(t, s) {
    return this._addCheck({ kind: "length", value: t, ...Ce.errToObj(s) });
  }
  nonempty(t) {
    return this.min(1, Ce.errToObj(t));
  }
  trim() {
    return new yi({ ...this._def, checks: [...this._def.checks, { kind: "trim" }] });
  }
  toLowerCase() {
    return new yi({ ...this._def, checks: [...this._def.checks, { kind: "toLowerCase" }] });
  }
  toUpperCase() {
    return new yi({ ...this._def, checks: [...this._def.checks, { kind: "toUpperCase" }] });
  }
  get isDatetime() {
    return !!this._def.checks.find((t) => t.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((t) => t.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((t) => t.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((t) => t.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((t) => t.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((t) => t.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((t) => t.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((t) => t.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((t) => t.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((t) => t.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((t) => t.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((t) => t.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((t) => t.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((t) => t.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((t) => t.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((t) => t.kind === "base64url");
  }
  get minLength() {
    let t = null;
    for (const s of this._def.checks) s.kind === "min" && (t === null || s.value > t) && (t = s.value);
    return t;
  }
  get maxLength() {
    let t = null;
    for (const s of this._def.checks) s.kind === "max" && (t === null || s.value < t) && (t = s.value);
    return t;
  }
}
yi.create = (e) => new yi({ checks: [], typeName: Re.ZodString, coerce: e?.coerce ?? false, ...Be(e) });
function $8(e, t) {
  const s = (e.toString().split(".")[1] || "").length, i = (t.toString().split(".")[1] || "").length, r = s > i ? s : i, l = Number.parseInt(e.toFixed(r).replace(".", "")), u = Number.parseInt(t.toFixed(r).replace(".", ""));
  return l % u / 10 ** r;
}
class Zo extends qe {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(t) {
    if (this._def.coerce && (t.data = Number(t.data)), this._getType(t) !== Te.number) {
      const l = this._getOrReturnCtx(t);
      return me(l, { code: ce.invalid_type, expected: Te.number, received: l.parsedType }), Oe;
    }
    let i;
    const r = new Tn();
    for (const l of this._def.checks) l.kind === "int" ? Xe.isInteger(t.data) || (i = this._getOrReturnCtx(t, i), me(i, { code: ce.invalid_type, expected: "integer", received: "float", message: l.message }), r.dirty()) : l.kind === "min" ? (l.inclusive ? t.data < l.value : t.data <= l.value) && (i = this._getOrReturnCtx(t, i), me(i, { code: ce.too_small, minimum: l.value, type: "number", inclusive: l.inclusive, exact: false, message: l.message }), r.dirty()) : l.kind === "max" ? (l.inclusive ? t.data > l.value : t.data >= l.value) && (i = this._getOrReturnCtx(t, i), me(i, { code: ce.too_big, maximum: l.value, type: "number", inclusive: l.inclusive, exact: false, message: l.message }), r.dirty()) : l.kind === "multipleOf" ? $8(t.data, l.value) !== 0 && (i = this._getOrReturnCtx(t, i), me(i, { code: ce.not_multiple_of, multipleOf: l.value, message: l.message }), r.dirty()) : l.kind === "finite" ? Number.isFinite(t.data) || (i = this._getOrReturnCtx(t, i), me(i, { code: ce.not_finite, message: l.message }), r.dirty()) : Xe.assertNever(l);
    return { status: r.value, value: t.data };
  }
  gte(t, s) {
    return this.setLimit("min", t, true, Ce.toString(s));
  }
  gt(t, s) {
    return this.setLimit("min", t, false, Ce.toString(s));
  }
  lte(t, s) {
    return this.setLimit("max", t, true, Ce.toString(s));
  }
  lt(t, s) {
    return this.setLimit("max", t, false, Ce.toString(s));
  }
  setLimit(t, s, i, r) {
    return new Zo({ ...this._def, checks: [...this._def.checks, { kind: t, value: s, inclusive: i, message: Ce.toString(r) }] });
  }
  _addCheck(t) {
    return new Zo({ ...this._def, checks: [...this._def.checks, t] });
  }
  int(t) {
    return this._addCheck({ kind: "int", message: Ce.toString(t) });
  }
  positive(t) {
    return this._addCheck({ kind: "min", value: 0, inclusive: false, message: Ce.toString(t) });
  }
  negative(t) {
    return this._addCheck({ kind: "max", value: 0, inclusive: false, message: Ce.toString(t) });
  }
  nonpositive(t) {
    return this._addCheck({ kind: "max", value: 0, inclusive: true, message: Ce.toString(t) });
  }
  nonnegative(t) {
    return this._addCheck({ kind: "min", value: 0, inclusive: true, message: Ce.toString(t) });
  }
  multipleOf(t, s) {
    return this._addCheck({ kind: "multipleOf", value: t, message: Ce.toString(s) });
  }
  finite(t) {
    return this._addCheck({ kind: "finite", message: Ce.toString(t) });
  }
  safe(t) {
    return this._addCheck({ kind: "min", inclusive: true, value: Number.MIN_SAFE_INTEGER, message: Ce.toString(t) })._addCheck({ kind: "max", inclusive: true, value: Number.MAX_SAFE_INTEGER, message: Ce.toString(t) });
  }
  get minValue() {
    let t = null;
    for (const s of this._def.checks) s.kind === "min" && (t === null || s.value > t) && (t = s.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const s of this._def.checks) s.kind === "max" && (t === null || s.value < t) && (t = s.value);
    return t;
  }
  get isInt() {
    return !!this._def.checks.find((t) => t.kind === "int" || t.kind === "multipleOf" && Xe.isInteger(t.value));
  }
  get isFinite() {
    let t = null, s = null;
    for (const i of this._def.checks) {
      if (i.kind === "finite" || i.kind === "int" || i.kind === "multipleOf") return true;
      i.kind === "min" ? (s === null || i.value > s) && (s = i.value) : i.kind === "max" && (t === null || i.value < t) && (t = i.value);
    }
    return Number.isFinite(s) && Number.isFinite(t);
  }
}
Zo.create = (e) => new Zo({ checks: [], typeName: Re.ZodNumber, coerce: e?.coerce || false, ...Be(e) });
class Ko extends qe {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(t) {
    if (this._def.coerce) try {
      t.data = BigInt(t.data);
    } catch {
      return this._getInvalidInput(t);
    }
    if (this._getType(t) !== Te.bigint) return this._getInvalidInput(t);
    let i;
    const r = new Tn();
    for (const l of this._def.checks) l.kind === "min" ? (l.inclusive ? t.data < l.value : t.data <= l.value) && (i = this._getOrReturnCtx(t, i), me(i, { code: ce.too_small, type: "bigint", minimum: l.value, inclusive: l.inclusive, message: l.message }), r.dirty()) : l.kind === "max" ? (l.inclusive ? t.data > l.value : t.data >= l.value) && (i = this._getOrReturnCtx(t, i), me(i, { code: ce.too_big, type: "bigint", maximum: l.value, inclusive: l.inclusive, message: l.message }), r.dirty()) : l.kind === "multipleOf" ? t.data % l.value !== BigInt(0) && (i = this._getOrReturnCtx(t, i), me(i, { code: ce.not_multiple_of, multipleOf: l.value, message: l.message }), r.dirty()) : Xe.assertNever(l);
    return { status: r.value, value: t.data };
  }
  _getInvalidInput(t) {
    const s = this._getOrReturnCtx(t);
    return me(s, { code: ce.invalid_type, expected: Te.bigint, received: s.parsedType }), Oe;
  }
  gte(t, s) {
    return this.setLimit("min", t, true, Ce.toString(s));
  }
  gt(t, s) {
    return this.setLimit("min", t, false, Ce.toString(s));
  }
  lte(t, s) {
    return this.setLimit("max", t, true, Ce.toString(s));
  }
  lt(t, s) {
    return this.setLimit("max", t, false, Ce.toString(s));
  }
  setLimit(t, s, i, r) {
    return new Ko({ ...this._def, checks: [...this._def.checks, { kind: t, value: s, inclusive: i, message: Ce.toString(r) }] });
  }
  _addCheck(t) {
    return new Ko({ ...this._def, checks: [...this._def.checks, t] });
  }
  positive(t) {
    return this._addCheck({ kind: "min", value: BigInt(0), inclusive: false, message: Ce.toString(t) });
  }
  negative(t) {
    return this._addCheck({ kind: "max", value: BigInt(0), inclusive: false, message: Ce.toString(t) });
  }
  nonpositive(t) {
    return this._addCheck({ kind: "max", value: BigInt(0), inclusive: true, message: Ce.toString(t) });
  }
  nonnegative(t) {
    return this._addCheck({ kind: "min", value: BigInt(0), inclusive: true, message: Ce.toString(t) });
  }
  multipleOf(t, s) {
    return this._addCheck({ kind: "multipleOf", value: t, message: Ce.toString(s) });
  }
  get minValue() {
    let t = null;
    for (const s of this._def.checks) s.kind === "min" && (t === null || s.value > t) && (t = s.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const s of this._def.checks) s.kind === "max" && (t === null || s.value < t) && (t = s.value);
    return t;
  }
}
Ko.create = (e) => new Ko({ checks: [], typeName: Re.ZodBigInt, coerce: e?.coerce ?? false, ...Be(e) });
class Z1 extends qe {
  _parse(t) {
    if (this._def.coerce && (t.data = !!t.data), this._getType(t) !== Te.boolean) {
      const i = this._getOrReturnCtx(t);
      return me(i, { code: ce.invalid_type, expected: Te.boolean, received: i.parsedType }), Oe;
    }
    return Vn(t.data);
  }
}
Z1.create = (e) => new Z1({ typeName: Re.ZodBoolean, coerce: e?.coerce || false, ...Be(e) });
class vu extends qe {
  _parse(t) {
    if (this._def.coerce && (t.data = new Date(t.data)), this._getType(t) !== Te.date) {
      const l = this._getOrReturnCtx(t);
      return me(l, { code: ce.invalid_type, expected: Te.date, received: l.parsedType }), Oe;
    }
    if (Number.isNaN(t.data.getTime())) {
      const l = this._getOrReturnCtx(t);
      return me(l, { code: ce.invalid_date }), Oe;
    }
    const i = new Tn();
    let r;
    for (const l of this._def.checks) l.kind === "min" ? t.data.getTime() < l.value && (r = this._getOrReturnCtx(t, r), me(r, { code: ce.too_small, message: l.message, inclusive: true, exact: false, minimum: l.value, type: "date" }), i.dirty()) : l.kind === "max" ? t.data.getTime() > l.value && (r = this._getOrReturnCtx(t, r), me(r, { code: ce.too_big, message: l.message, inclusive: true, exact: false, maximum: l.value, type: "date" }), i.dirty()) : Xe.assertNever(l);
    return { status: i.value, value: new Date(t.data.getTime()) };
  }
  _addCheck(t) {
    return new vu({ ...this._def, checks: [...this._def.checks, t] });
  }
  min(t, s) {
    return this._addCheck({ kind: "min", value: t.getTime(), message: Ce.toString(s) });
  }
  max(t, s) {
    return this._addCheck({ kind: "max", value: t.getTime(), message: Ce.toString(s) });
  }
  get minDate() {
    let t = null;
    for (const s of this._def.checks) s.kind === "min" && (t === null || s.value > t) && (t = s.value);
    return t != null ? new Date(t) : null;
  }
  get maxDate() {
    let t = null;
    for (const s of this._def.checks) s.kind === "max" && (t === null || s.value < t) && (t = s.value);
    return t != null ? new Date(t) : null;
  }
}
vu.create = (e) => new vu({ checks: [], coerce: e?.coerce || false, typeName: Re.ZodDate, ...Be(e) });
class K1 extends qe {
  _parse(t) {
    if (this._getType(t) !== Te.symbol) {
      const i = this._getOrReturnCtx(t);
      return me(i, { code: ce.invalid_type, expected: Te.symbol, received: i.parsedType }), Oe;
    }
    return Vn(t.data);
  }
}
K1.create = (e) => new K1({ typeName: Re.ZodSymbol, ...Be(e) });
class Q1 extends qe {
  _parse(t) {
    if (this._getType(t) !== Te.undefined) {
      const i = this._getOrReturnCtx(t);
      return me(i, { code: ce.invalid_type, expected: Te.undefined, received: i.parsedType }), Oe;
    }
    return Vn(t.data);
  }
}
Q1.create = (e) => new Q1({ typeName: Re.ZodUndefined, ...Be(e) });
class W1 extends qe {
  _parse(t) {
    if (this._getType(t) !== Te.null) {
      const i = this._getOrReturnCtx(t);
      return me(i, { code: ce.invalid_type, expected: Te.null, received: i.parsedType }), Oe;
    }
    return Vn(t.data);
  }
}
W1.create = (e) => new W1({ typeName: Re.ZodNull, ...Be(e) });
class J1 extends qe {
  constructor() {
    super(...arguments), this._any = true;
  }
  _parse(t) {
    return Vn(t.data);
  }
}
J1.create = (e) => new J1({ typeName: Re.ZodAny, ...Be(e) });
class ew extends qe {
  constructor() {
    super(...arguments), this._unknown = true;
  }
  _parse(t) {
    return Vn(t.data);
  }
}
ew.create = (e) => new ew({ typeName: Re.ZodUnknown, ...Be(e) });
class Ai extends qe {
  _parse(t) {
    const s = this._getOrReturnCtx(t);
    return me(s, { code: ce.invalid_type, expected: Te.never, received: s.parsedType }), Oe;
  }
}
Ai.create = (e) => new Ai({ typeName: Re.ZodNever, ...Be(e) });
class tw extends qe {
  _parse(t) {
    if (this._getType(t) !== Te.undefined) {
      const i = this._getOrReturnCtx(t);
      return me(i, { code: ce.invalid_type, expected: Te.void, received: i.parsedType }), Oe;
    }
    return Vn(t.data);
  }
}
tw.create = (e) => new tw({ typeName: Re.ZodVoid, ...Be(e) });
class hs extends qe {
  _parse(t) {
    const { ctx: s, status: i } = this._processInputParams(t), r = this._def;
    if (s.parsedType !== Te.array) return me(s, { code: ce.invalid_type, expected: Te.array, received: s.parsedType }), Oe;
    if (r.exactLength !== null) {
      const u = s.data.length > r.exactLength.value, d = s.data.length < r.exactLength.value;
      (u || d) && (me(s, { code: u ? ce.too_big : ce.too_small, minimum: d ? r.exactLength.value : void 0, maximum: u ? r.exactLength.value : void 0, type: "array", inclusive: true, exact: true, message: r.exactLength.message }), i.dirty());
    }
    if (r.minLength !== null && s.data.length < r.minLength.value && (me(s, { code: ce.too_small, minimum: r.minLength.value, type: "array", inclusive: true, exact: false, message: r.minLength.message }), i.dirty()), r.maxLength !== null && s.data.length > r.maxLength.value && (me(s, { code: ce.too_big, maximum: r.maxLength.value, type: "array", inclusive: true, exact: false, message: r.maxLength.message }), i.dirty()), s.common.async) return Promise.all([...s.data].map((u, d) => r.type._parseAsync(new Ei(s, u, s.path, d)))).then((u) => Tn.mergeArray(i, u));
    const l = [...s.data].map((u, d) => r.type._parseSync(new Ei(s, u, s.path, d)));
    return Tn.mergeArray(i, l);
  }
  get element() {
    return this._def.type;
  }
  min(t, s) {
    return new hs({ ...this._def, minLength: { value: t, message: Ce.toString(s) } });
  }
  max(t, s) {
    return new hs({ ...this._def, maxLength: { value: t, message: Ce.toString(s) } });
  }
  length(t, s) {
    return new hs({ ...this._def, exactLength: { value: t, message: Ce.toString(s) } });
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
hs.create = (e, t) => new hs({ type: e, minLength: null, maxLength: null, exactLength: null, typeName: Re.ZodArray, ...Be(t) });
function Qa(e) {
  if (e instanceof wt) {
    const t = {};
    for (const s in e.shape) {
      const i = e.shape[s];
      t[s] = xi.create(Qa(i));
    }
    return new wt({ ...e._def, shape: () => t });
  } else return e instanceof hs ? new hs({ ...e._def, type: Qa(e.element) }) : e instanceof xi ? xi.create(Qa(e.unwrap())) : e instanceof mr ? mr.create(Qa(e.unwrap())) : e instanceof sa ? sa.create(e.items.map((t) => Qa(t))) : e;
}
class wt extends qe {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null) return this._cached;
    const t = this._def.shape(), s = Xe.objectKeys(t);
    return this._cached = { shape: t, keys: s }, this._cached;
  }
  _parse(t) {
    if (this._getType(t) !== Te.object) {
      const m = this._getOrReturnCtx(t);
      return me(m, { code: ce.invalid_type, expected: Te.object, received: m.parsedType }), Oe;
    }
    const { status: i, ctx: r } = this._processInputParams(t), { shape: l, keys: u } = this._getCached(), d = [];
    if (!(this._def.catchall instanceof Ai && this._def.unknownKeys === "strip")) for (const m in r.data) u.includes(m) || d.push(m);
    const f = [];
    for (const m of u) {
      const y = l[m], v = r.data[m];
      f.push({ key: { status: "valid", value: m }, value: y._parse(new Ei(r, v, r.path, m)), alwaysSet: m in r.data });
    }
    if (this._def.catchall instanceof Ai) {
      const m = this._def.unknownKeys;
      if (m === "passthrough") for (const y of d) f.push({ key: { status: "valid", value: y }, value: { status: "valid", value: r.data[y] } });
      else if (m === "strict") d.length > 0 && (me(r, { code: ce.unrecognized_keys, keys: d }), i.dirty());
      else if (m !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const m = this._def.catchall;
      for (const y of d) {
        const v = r.data[y];
        f.push({ key: { status: "valid", value: y }, value: m._parse(new Ei(r, v, r.path, y)), alwaysSet: y in r.data });
      }
    }
    return r.common.async ? Promise.resolve().then(async () => {
      const m = [];
      for (const y of f) {
        const v = await y.key, b = await y.value;
        m.push({ key: v, value: b, alwaysSet: y.alwaysSet });
      }
      return m;
    }).then((m) => Tn.mergeObjectSync(i, m)) : Tn.mergeObjectSync(i, f);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return Ce.errToObj, new wt({ ...this._def, unknownKeys: "strict", ...t !== void 0 ? { errorMap: (s, i) => {
      const r = this._def.errorMap?.(s, i).message ?? i.defaultError;
      return s.code === "unrecognized_keys" ? { message: Ce.errToObj(t).message ?? r } : { message: r };
    } } : {} });
  }
  strip() {
    return new wt({ ...this._def, unknownKeys: "strip" });
  }
  passthrough() {
    return new wt({ ...this._def, unknownKeys: "passthrough" });
  }
  extend(t) {
    return new wt({ ...this._def, shape: () => ({ ...this._def.shape(), ...t }) });
  }
  merge(t) {
    return new wt({ unknownKeys: t._def.unknownKeys, catchall: t._def.catchall, shape: () => ({ ...this._def.shape(), ...t._def.shape() }), typeName: Re.ZodObject });
  }
  setKey(t, s) {
    return this.augment({ [t]: s });
  }
  catchall(t) {
    return new wt({ ...this._def, catchall: t });
  }
  pick(t) {
    const s = {};
    for (const i of Xe.objectKeys(t)) t[i] && this.shape[i] && (s[i] = this.shape[i]);
    return new wt({ ...this._def, shape: () => s });
  }
  omit(t) {
    const s = {};
    for (const i of Xe.objectKeys(this.shape)) t[i] || (s[i] = this.shape[i]);
    return new wt({ ...this._def, shape: () => s });
  }
  deepPartial() {
    return Qa(this);
  }
  partial(t) {
    const s = {};
    for (const i of Xe.objectKeys(this.shape)) {
      const r = this.shape[i];
      t && !t[i] ? s[i] = r : s[i] = r.optional();
    }
    return new wt({ ...this._def, shape: () => s });
  }
  required(t) {
    const s = {};
    for (const i of Xe.objectKeys(this.shape)) if (t && !t[i]) s[i] = this.shape[i];
    else {
      let l = this.shape[i];
      for (; l instanceof xi; ) l = l._def.innerType;
      s[i] = l;
    }
    return new wt({ ...this._def, shape: () => s });
  }
  keyof() {
    return HC(Xe.objectKeys(this.shape));
  }
}
wt.create = (e, t) => new wt({ shape: () => e, unknownKeys: "strip", catchall: Ai.create(), typeName: Re.ZodObject, ...Be(t) });
wt.strictCreate = (e, t) => new wt({ shape: () => e, unknownKeys: "strict", catchall: Ai.create(), typeName: Re.ZodObject, ...Be(t) });
wt.lazycreate = (e, t) => new wt({ shape: e, unknownKeys: "strip", catchall: Ai.create(), typeName: Re.ZodObject, ...Be(t) });
class xu extends qe {
  _parse(t) {
    const { ctx: s } = this._processInputParams(t), i = this._def.options;
    function r(l) {
      for (const d of l) if (d.result.status === "valid") return d.result;
      for (const d of l) if (d.result.status === "dirty") return s.common.issues.push(...d.ctx.common.issues), d.result;
      const u = l.map((d) => new zs(d.ctx.common.issues));
      return me(s, { code: ce.invalid_union, unionErrors: u }), Oe;
    }
    if (s.common.async) return Promise.all(i.map(async (l) => {
      const u = { ...s, common: { ...s.common, issues: [] }, parent: null };
      return { result: await l._parseAsync({ data: s.data, path: s.path, parent: u }), ctx: u };
    })).then(r);
    {
      let l;
      const u = [];
      for (const f of i) {
        const m = { ...s, common: { ...s.common, issues: [] }, parent: null }, y = f._parseSync({ data: s.data, path: s.path, parent: m });
        if (y.status === "valid") return y;
        y.status === "dirty" && !l && (l = { result: y, ctx: m }), m.common.issues.length && u.push(m.common.issues);
      }
      if (l) return s.common.issues.push(...l.ctx.common.issues), l.result;
      const d = u.map((f) => new zs(f));
      return me(s, { code: ce.invalid_union, unionErrors: d }), Oe;
    }
  }
  get options() {
    return this._def.options;
  }
}
xu.create = (e, t) => new xu({ options: e, typeName: Re.ZodUnion, ...Be(t) });
function Um(e, t) {
  const s = hi(e), i = hi(t);
  if (e === t) return { valid: true, data: e };
  if (s === Te.object && i === Te.object) {
    const r = Xe.objectKeys(t), l = Xe.objectKeys(e).filter((d) => r.indexOf(d) !== -1), u = { ...e, ...t };
    for (const d of l) {
      const f = Um(e[d], t[d]);
      if (!f.valid) return { valid: false };
      u[d] = f.data;
    }
    return { valid: true, data: u };
  } else if (s === Te.array && i === Te.array) {
    if (e.length !== t.length) return { valid: false };
    const r = [];
    for (let l = 0; l < e.length; l++) {
      const u = e[l], d = t[l], f = Um(u, d);
      if (!f.valid) return { valid: false };
      r.push(f.data);
    }
    return { valid: true, data: r };
  } else return s === Te.date && i === Te.date && +e == +t ? { valid: true, data: e } : { valid: false };
}
class bu extends qe {
  _parse(t) {
    const { status: s, ctx: i } = this._processInputParams(t), r = (l, u) => {
      if ($1(l) || $1(u)) return Oe;
      const d = Um(l.value, u.value);
      return d.valid ? ((Y1(l) || Y1(u)) && s.dirty(), { status: s.value, value: d.data }) : (me(i, { code: ce.invalid_intersection_types }), Oe);
    };
    return i.common.async ? Promise.all([this._def.left._parseAsync({ data: i.data, path: i.path, parent: i }), this._def.right._parseAsync({ data: i.data, path: i.path, parent: i })]).then(([l, u]) => r(l, u)) : r(this._def.left._parseSync({ data: i.data, path: i.path, parent: i }), this._def.right._parseSync({ data: i.data, path: i.path, parent: i }));
  }
}
bu.create = (e, t, s) => new bu({ left: e, right: t, typeName: Re.ZodIntersection, ...Be(s) });
class sa extends qe {
  _parse(t) {
    const { status: s, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Te.array) return me(i, { code: ce.invalid_type, expected: Te.array, received: i.parsedType }), Oe;
    if (i.data.length < this._def.items.length) return me(i, { code: ce.too_small, minimum: this._def.items.length, inclusive: true, exact: false, type: "array" }), Oe;
    !this._def.rest && i.data.length > this._def.items.length && (me(i, { code: ce.too_big, maximum: this._def.items.length, inclusive: true, exact: false, type: "array" }), s.dirty());
    const l = [...i.data].map((u, d) => {
      const f = this._def.items[d] || this._def.rest;
      return f ? f._parse(new Ei(i, u, i.path, d)) : null;
    }).filter((u) => !!u);
    return i.common.async ? Promise.all(l).then((u) => Tn.mergeArray(s, u)) : Tn.mergeArray(s, l);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new sa({ ...this._def, rest: t });
  }
}
sa.create = (e, t) => {
  if (!Array.isArray(e)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new sa({ items: e, typeName: Re.ZodTuple, rest: null, ...Be(t) });
};
class nw extends qe {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: s, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Te.map) return me(i, { code: ce.invalid_type, expected: Te.map, received: i.parsedType }), Oe;
    const r = this._def.keyType, l = this._def.valueType, u = [...i.data.entries()].map(([d, f], m) => ({ key: r._parse(new Ei(i, d, i.path, [m, "key"])), value: l._parse(new Ei(i, f, i.path, [m, "value"])) }));
    if (i.common.async) {
      const d = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const f of u) {
          const m = await f.key, y = await f.value;
          if (m.status === "aborted" || y.status === "aborted") return Oe;
          (m.status === "dirty" || y.status === "dirty") && s.dirty(), d.set(m.value, y.value);
        }
        return { status: s.value, value: d };
      });
    } else {
      const d = /* @__PURE__ */ new Map();
      for (const f of u) {
        const m = f.key, y = f.value;
        if (m.status === "aborted" || y.status === "aborted") return Oe;
        (m.status === "dirty" || y.status === "dirty") && s.dirty(), d.set(m.value, y.value);
      }
      return { status: s.value, value: d };
    }
  }
}
nw.create = (e, t, s) => new nw({ valueType: t, keyType: e, typeName: Re.ZodMap, ...Be(s) });
class Qo extends qe {
  _parse(t) {
    const { status: s, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Te.set) return me(i, { code: ce.invalid_type, expected: Te.set, received: i.parsedType }), Oe;
    const r = this._def;
    r.minSize !== null && i.data.size < r.minSize.value && (me(i, { code: ce.too_small, minimum: r.minSize.value, type: "set", inclusive: true, exact: false, message: r.minSize.message }), s.dirty()), r.maxSize !== null && i.data.size > r.maxSize.value && (me(i, { code: ce.too_big, maximum: r.maxSize.value, type: "set", inclusive: true, exact: false, message: r.maxSize.message }), s.dirty());
    const l = this._def.valueType;
    function u(f) {
      const m = /* @__PURE__ */ new Set();
      for (const y of f) {
        if (y.status === "aborted") return Oe;
        y.status === "dirty" && s.dirty(), m.add(y.value);
      }
      return { status: s.value, value: m };
    }
    const d = [...i.data.values()].map((f, m) => l._parse(new Ei(i, f, i.path, m)));
    return i.common.async ? Promise.all(d).then((f) => u(f)) : u(d);
  }
  min(t, s) {
    return new Qo({ ...this._def, minSize: { value: t, message: Ce.toString(s) } });
  }
  max(t, s) {
    return new Qo({ ...this._def, maxSize: { value: t, message: Ce.toString(s) } });
  }
  size(t, s) {
    return this.min(t, s).max(t, s);
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
Qo.create = (e, t) => new Qo({ valueType: e, minSize: null, maxSize: null, typeName: Re.ZodSet, ...Be(t) });
class sw extends qe {
  get schema() {
    return this._def.getter();
  }
  _parse(t) {
    const { ctx: s } = this._processInputParams(t);
    return this._def.getter()._parse({ data: s.data, path: s.path, parent: s });
  }
}
sw.create = (e, t) => new sw({ getter: e, typeName: Re.ZodLazy, ...Be(t) });
class Im extends qe {
  _parse(t) {
    if (t.data !== this._def.value) {
      const s = this._getOrReturnCtx(t);
      return me(s, { received: s.data, code: ce.invalid_literal, expected: this._def.value }), Oe;
    }
    return { status: "valid", value: t.data };
  }
  get value() {
    return this._def.value;
  }
}
Im.create = (e, t) => new Im({ value: e, typeName: Re.ZodLiteral, ...Be(t) });
function HC(e, t) {
  return new fr({ values: e, typeName: Re.ZodEnum, ...Be(t) });
}
class fr extends qe {
  _parse(t) {
    if (typeof t.data != "string") {
      const s = this._getOrReturnCtx(t), i = this._def.values;
      return me(s, { expected: Xe.joinValues(i), received: s.parsedType, code: ce.invalid_type }), Oe;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(t.data)) {
      const s = this._getOrReturnCtx(t), i = this._def.values;
      return me(s, { received: s.data, code: ce.invalid_enum_value, options: i }), Oe;
    }
    return Vn(t.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const t = {};
    for (const s of this._def.values) t[s] = s;
    return t;
  }
  get Values() {
    const t = {};
    for (const s of this._def.values) t[s] = s;
    return t;
  }
  get Enum() {
    const t = {};
    for (const s of this._def.values) t[s] = s;
    return t;
  }
  extract(t, s = this._def) {
    return fr.create(t, { ...this._def, ...s });
  }
  exclude(t, s = this._def) {
    return fr.create(this.options.filter((i) => !t.includes(i)), { ...this._def, ...s });
  }
}
fr.create = HC;
class iw extends qe {
  _parse(t) {
    const s = Xe.getValidEnumValues(this._def.values), i = this._getOrReturnCtx(t);
    if (i.parsedType !== Te.string && i.parsedType !== Te.number) {
      const r = Xe.objectValues(s);
      return me(i, { expected: Xe.joinValues(r), received: i.parsedType, code: ce.invalid_type }), Oe;
    }
    if (this._cache || (this._cache = new Set(Xe.getValidEnumValues(this._def.values))), !this._cache.has(t.data)) {
      const r = Xe.objectValues(s);
      return me(i, { received: i.data, code: ce.invalid_enum_value, options: r }), Oe;
    }
    return Vn(t.data);
  }
  get enum() {
    return this._def.values;
  }
}
iw.create = (e, t) => new iw({ values: e, typeName: Re.ZodNativeEnum, ...Be(t) });
class wu extends qe {
  unwrap() {
    return this._def.type;
  }
  _parse(t) {
    const { ctx: s } = this._processInputParams(t);
    if (s.parsedType !== Te.promise && s.common.async === false) return me(s, { code: ce.invalid_type, expected: Te.promise, received: s.parsedType }), Oe;
    const i = s.parsedType === Te.promise ? s.data : Promise.resolve(s.data);
    return Vn(i.then((r) => this._def.type.parseAsync(r, { path: s.path, errorMap: s.common.contextualErrorMap })));
  }
}
wu.create = (e, t) => new wu({ type: e, typeName: Re.ZodPromise, ...Be(t) });
class hr extends qe {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === Re.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(t) {
    const { status: s, ctx: i } = this._processInputParams(t), r = this._def.effect || null, l = { addIssue: (u) => {
      me(i, u), u.fatal ? s.abort() : s.dirty();
    }, get path() {
      return i.path;
    } };
    if (l.addIssue = l.addIssue.bind(l), r.type === "preprocess") {
      const u = r.transform(i.data, l);
      if (i.common.async) return Promise.resolve(u).then(async (d) => {
        if (s.value === "aborted") return Oe;
        const f = await this._def.schema._parseAsync({ data: d, path: i.path, parent: i });
        return f.status === "aborted" ? Oe : f.status === "dirty" || s.value === "dirty" ? ko(f.value) : f;
      });
      {
        if (s.value === "aborted") return Oe;
        const d = this._def.schema._parseSync({ data: u, path: i.path, parent: i });
        return d.status === "aborted" ? Oe : d.status === "dirty" || s.value === "dirty" ? ko(d.value) : d;
      }
    }
    if (r.type === "refinement") {
      const u = (d) => {
        const f = r.refinement(d, l);
        if (i.common.async) return Promise.resolve(f);
        if (f instanceof Promise) throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return d;
      };
      if (i.common.async === false) {
        const d = this._def.schema._parseSync({ data: i.data, path: i.path, parent: i });
        return d.status === "aborted" ? Oe : (d.status === "dirty" && s.dirty(), u(d.value), { status: s.value, value: d.value });
      } else return this._def.schema._parseAsync({ data: i.data, path: i.path, parent: i }).then((d) => d.status === "aborted" ? Oe : (d.status === "dirty" && s.dirty(), u(d.value).then(() => ({ status: s.value, value: d.value }))));
    }
    if (r.type === "transform") if (i.common.async === false) {
      const u = this._def.schema._parseSync({ data: i.data, path: i.path, parent: i });
      if (!dr(u)) return Oe;
      const d = r.transform(u.value, l);
      if (d instanceof Promise) throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
      return { status: s.value, value: d };
    } else return this._def.schema._parseAsync({ data: i.data, path: i.path, parent: i }).then((u) => dr(u) ? Promise.resolve(r.transform(u.value, l)).then((d) => ({ status: s.value, value: d })) : Oe);
    Xe.assertNever(r);
  }
}
hr.create = (e, t, s) => new hr({ schema: e, typeName: Re.ZodEffects, effect: t, ...Be(s) });
hr.createWithPreprocess = (e, t, s) => new hr({ schema: t, effect: { type: "preprocess", transform: e }, typeName: Re.ZodEffects, ...Be(s) });
class xi extends qe {
  _parse(t) {
    return this._getType(t) === Te.undefined ? Vn(void 0) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
xi.create = (e, t) => new xi({ innerType: e, typeName: Re.ZodOptional, ...Be(t) });
class mr extends qe {
  _parse(t) {
    return this._getType(t) === Te.null ? Vn(null) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
mr.create = (e, t) => new mr({ innerType: e, typeName: Re.ZodNullable, ...Be(t) });
class Hm extends qe {
  _parse(t) {
    const { ctx: s } = this._processInputParams(t);
    let i = s.data;
    return s.parsedType === Te.undefined && (i = this._def.defaultValue()), this._def.innerType._parse({ data: i, path: s.path, parent: s });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Hm.create = (e, t) => new Hm({ innerType: e, typeName: Re.ZodDefault, defaultValue: typeof t.default == "function" ? t.default : () => t.default, ...Be(t) });
class Gm extends qe {
  _parse(t) {
    const { ctx: s } = this._processInputParams(t), i = { ...s, common: { ...s.common, issues: [] } }, r = this._def.innerType._parse({ data: i.data, path: i.path, parent: { ...i } });
    return yu(r) ? r.then((l) => ({ status: "valid", value: l.status === "valid" ? l.value : this._def.catchValue({ get error() {
      return new zs(i.common.issues);
    }, input: i.data }) })) : { status: "valid", value: r.status === "valid" ? r.value : this._def.catchValue({ get error() {
      return new zs(i.common.issues);
    }, input: i.data }) };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Gm.create = (e, t) => new Gm({ innerType: e, typeName: Re.ZodCatch, catchValue: typeof t.catch == "function" ? t.catch : () => t.catch, ...Be(t) });
class aw extends qe {
  _parse(t) {
    if (this._getType(t) !== Te.nan) {
      const i = this._getOrReturnCtx(t);
      return me(i, { code: ce.invalid_type, expected: Te.nan, received: i.parsedType }), Oe;
    }
    return { status: "valid", value: t.data };
  }
}
aw.create = (e) => new aw({ typeName: Re.ZodNaN, ...Be(e) });
class Y8 extends qe {
  _parse(t) {
    const { ctx: s } = this._processInputParams(t), i = s.data;
    return this._def.type._parse({ data: i, path: s.path, parent: s });
  }
  unwrap() {
    return this._def.type;
  }
}
class lg extends qe {
  _parse(t) {
    const { status: s, ctx: i } = this._processInputParams(t);
    if (i.common.async) return (async () => {
      const l = await this._def.in._parseAsync({ data: i.data, path: i.path, parent: i });
      return l.status === "aborted" ? Oe : l.status === "dirty" ? (s.dirty(), ko(l.value)) : this._def.out._parseAsync({ data: l.value, path: i.path, parent: i });
    })();
    {
      const r = this._def.in._parseSync({ data: i.data, path: i.path, parent: i });
      return r.status === "aborted" ? Oe : r.status === "dirty" ? (s.dirty(), { status: "dirty", value: r.value }) : this._def.out._parseSync({ data: r.value, path: i.path, parent: i });
    }
  }
  static create(t, s) {
    return new lg({ in: t, out: s, typeName: Re.ZodPipeline });
  }
}
class Fm extends qe {
  _parse(t) {
    const s = this._def.innerType._parse(t), i = (r) => (dr(r) && (r.value = Object.freeze(r.value)), r);
    return yu(s) ? s.then((r) => i(r)) : i(s);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Fm.create = (e, t) => new Fm({ innerType: e, typeName: Re.ZodReadonly, ...Be(t) });
var Re;
(function(e) {
  e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
})(Re || (Re = {}));
const ls = yi.create;
Ai.create;
hs.create;
const GC = wt.create;
xu.create;
bu.create;
sa.create;
const FC = Im.create;
fr.create;
wu.create;
xi.create;
mr.create;
const rr = A.forwardRef(({ className: e, type: t, ...s }, i) => p.jsx("input", { type: t, className: lt("flex h-12 w-full rounded-xl border-2 border-border bg-white px-4 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200", e), ref: i, ...s }));
rr.displayName = "Input";
const cg = A.forwardRef(({ className: e, ...t }, s) => p.jsx("textarea", { className: lt("flex min-h-[120px] w-full rounded-xl border-2 border-border bg-white px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 resize-y", e), ref: s, ...t }));
cg.displayName = "Textarea";
var Tr = [["Afghanistan", "af", "93"], ["Albania", "al", "355"], ["Algeria", "dz", "213"], ["Andorra", "ad", "376"], ["Angola", "ao", "244"], ["Antigua and Barbuda", "ag", "1268"], ["Argentina", "ar", "54", { default: "(..) .... ....", "/^11/": "(..) .... ....", "/^15/": "(..) ... ....", "/^(2|3|4|5)/": "(.) .... ....", "/^9/": "(.) .... ....." }, 0], ["Armenia", "am", "374", ".. ......"], ["Aruba", "aw", "297"], ["Australia", "au", "61", { default: ". .... ....", "/^4/": "... ... ...", "/^5(?!50)/": "... ... ...", "/^1(3|8)00/": ".... ... ...", "/^13/": ".. .. ..", "/^180/": "... ...." }, 0, []], ["Austria", "at", "43"], ["Azerbaijan", "az", "994", "(..) ... .. .."], ["Bahamas", "bs", "1242"], ["Bahrain", "bh", "973", ".... ...."], ["Bangladesh", "bd", "880"], ["Barbados", "bb", "1246"], ["Belarus", "by", "375", "(..) ... .. .."], ["Belgium", "be", "32", "... .. .. .."], ["Belize", "bz", "501"], ["Benin", "bj", "229"], ["Bhutan", "bt", "975"], ["Bolivia", "bo", "591"], ["Bosnia and Herzegovina", "ba", "387"], ["Botswana", "bw", "267"], ["Brazil", "br", "55", "(..) .....-...."], ["British Indian Ocean Territory", "io", "246"], ["Brunei", "bn", "673"], ["Bulgaria", "bg", "359"], ["Burkina Faso", "bf", "226"], ["Burundi", "bi", "257"], ["Cambodia", "kh", "855"], ["Cameroon", "cm", "237"], ["Canada", "ca", "1", "(...) ...-....", 1, ["204", "226", "236", "249", "250", "289", "306", "343", "365", "387", "403", "416", "418", "431", "437", "438", "450", "506", "514", "519", "548", "579", "581", "587", "604", "613", "639", "647", "672", "705", "709", "742", "778", "780", "782", "807", "819", "825", "867", "873", "902", "905"]], ["Cape Verde", "cv", "238"], ["Caribbean Netherlands", "bq", "599", "", 1], ["Cayman Islands", "ky", "1", "... ... ....", 4, ["345"]], ["Central African Republic", "cf", "236"], ["Chad", "td", "235"], ["Chile", "cl", "56"], ["China", "cn", "86", "... .... ...."], ["Colombia", "co", "57", "... ... ...."], ["Comoros", "km", "269"], ["Congo", "cd", "243"], ["Congo", "cg", "242"], ["Costa Rica", "cr", "506", "....-...."], ["Côte d'Ivoire", "ci", "225", ".. .. .. .. .."], ["Croatia", "hr", "385"], ["Cuba", "cu", "53"], ["Curaçao", "cw", "599", "", 0], ["Cyprus", "cy", "357", ".. ......"], ["Czech Republic", "cz", "420", "... ... ..."], ["Denmark", "dk", "45", ".. .. .. .."], ["Djibouti", "dj", "253", ".. .. ...."], ["Dominica", "dm", "1767"], ["Dominican Republic", "do", "1", "(...) ...-....", 2, ["809", "829", "849"]], ["Ecuador", "ec", "593"], ["Egypt", "eg", "20"], ["El Salvador", "sv", "503", "....-...."], ["Equatorial Guinea", "gq", "240"], ["Eritrea", "er", "291"], ["Estonia", "ee", "372", ".... ......"], ["Ethiopia", "et", "251", ".. ... ...."], ["Faroe Islands", "fo", "298", ".. .. .."], ["Fiji", "fj", "679"], ["Finland", "fi", "358", ".. ... .. .."], ["France", "fr", "33", ". .. .. .. .."], ["French Guiana", "gf", "594", "... .. .. .."], ["French Polynesia", "pf", "689", { "/^44/": ".. .. ..", "/^80[0-5]/": "... .. .. ..", default: ".. .. .. .." }], ["Gabon", "ga", "241"], ["Gambia", "gm", "220"], ["Georgia", "ge", "995"], ["Germany", "de", "49", "... ........."], ["Ghana", "gh", "233"], ["Gibraltar", "gi", "350"], ["Greece", "gr", "30"], ["Greenland", "gl", "299", ".. .. .."], ["Grenada", "gd", "1473"], ["Guadeloupe", "gp", "590", "... .. .. ..", 0], ["Guam", "gu", "1671"], ["Guatemala", "gt", "502", "....-...."], ["Guinea", "gn", "224"], ["Guinea-Bissau", "gw", "245"], ["Guyana", "gy", "592"], ["Haiti", "ht", "509", "....-...."], ["Honduras", "hn", "504"], ["Hong Kong", "hk", "852", ".... ...."], ["Hungary", "hu", "36"], ["Iceland", "is", "354", "... ...."], ["India", "in", "91", ".....-....."], ["Indonesia", "id", "62"], ["Iran", "ir", "98", "... ... ...."], ["Iraq", "iq", "964"], ["Ireland", "ie", "353", ".. ......."], ["Israel", "il", "972", "... ... ...."], ["Italy", "it", "39", "... .......", 0], ["Jamaica", "jm", "1876"], ["Japan", "jp", "81", ".. .... ...."], ["Jordan", "jo", "962"], ["Kazakhstan", "kz", "7", "... ...-..-..", 0], ["Kenya", "ke", "254"], ["Kiribati", "ki", "686"], ["Kosovo", "xk", "383"], ["Kuwait", "kw", "965", ".... ...."], ["Kyrgyzstan", "kg", "996", "... ... ..."], ["Laos", "la", "856"], ["Latvia", "lv", "371", ".. ... ..."], ["Lebanon", "lb", "961"], ["Lesotho", "ls", "266"], ["Liberia", "lr", "231"], ["Libya", "ly", "218"], ["Liechtenstein", "li", "423"], ["Lithuania", "lt", "370"], ["Luxembourg", "lu", "352"], ["Macau", "mo", "853"], ["Macedonia", "mk", "389"], ["Madagascar", "mg", "261"], ["Malawi", "mw", "265"], ["Malaysia", "my", "60", "..-....-...."], ["Maldives", "mv", "960"], ["Mali", "ml", "223"], ["Malta", "mt", "356"], ["Marshall Islands", "mh", "692"], ["Martinique", "mq", "596", "... .. .. .."], ["Mauritania", "mr", "222"], ["Mauritius", "mu", "230"], ["Mayotte", "yt", "262", "... .. .. ..", 1, ["269", "639"]], ["Mexico", "mx", "52", "... ... ....", 0], ["Micronesia", "fm", "691"], ["Moldova", "md", "373", "(..) ..-..-.."], ["Monaco", "mc", "377"], ["Mongolia", "mn", "976"], ["Montenegro", "me", "382"], ["Morocco", "ma", "212"], ["Mozambique", "mz", "258"], ["Myanmar", "mm", "95"], ["Namibia", "na", "264"], ["Nauru", "nr", "674"], ["Nepal", "np", "977"], ["Netherlands", "nl", "31", { "/^06/": "(.). .........", "/^6/": ". .........", "/^0(10|13|14|15|20|23|24|26|30|33|35|36|38|40|43|44|45|46|50|53|55|58|70|71|72|73|74|75|76|77|78|79|82|84|85|87|88|91)/": "(.).. ........", "/^(10|13|14|15|20|23|24|26|30|33|35|36|38|40|43|44|45|46|50|53|55|58|70|71|72|73|74|75|76|77|78|79|82|84|85|87|88|91)/": ".. ........", "/^0/": "(.)... .......", default: "... ......." }], ["New Caledonia", "nc", "687"], ["New Zealand", "nz", "64", "...-...-...."], ["Nicaragua", "ni", "505"], ["Niger", "ne", "227"], ["Nigeria", "ng", "234"], ["North Korea", "kp", "850"], ["Norway", "no", "47", "... .. ..."], ["Oman", "om", "968", ".... ...."], ["Pakistan", "pk", "92", "...-......."], ["Palau", "pw", "680"], ["Palestine", "ps", "970"], ["Panama", "pa", "507"], ["Papua New Guinea", "pg", "675"], ["Paraguay", "py", "595"], ["Peru", "pe", "51"], ["Philippines", "ph", "63", "... ... ...."], ["Poland", "pl", "48", "...-...-..."], ["Portugal", "pt", "351"], ["Puerto Rico", "pr", "1", "(...) ...-....", 3, ["787", "939"]], ["Qatar", "qa", "974", ".... ...."], ["Réunion", "re", "262", "... .. .. ..", 0], ["Romania", "ro", "40"], ["Russia", "ru", "7", "(...) ...-..-..", 1], ["Rwanda", "rw", "250"], ["Saint Kitts and Nevis", "kn", "1869"], ["Saint Lucia", "lc", "1758"], ["Saint Pierre & Miquelon", "pm", "508", { "/^708/": "... ... ...", "/^8/": "... .. .. ..", default: ".. .. .." }], ["Saint Vincent and the Grenadines", "vc", "1784"], ["Samoa", "ws", "685"], ["San Marino", "sm", "378"], ["São Tomé and Príncipe", "st", "239"], ["Saudi Arabia", "sa", "966", ".. ... ...."], ["Senegal", "sn", "221"], ["Serbia", "rs", "381"], ["Seychelles", "sc", "248"], ["Sierra Leone", "sl", "232"], ["Singapore", "sg", "65", "....-...."], ["Slovakia", "sk", "421"], ["Slovenia", "si", "386"], ["Solomon Islands", "sb", "677"], ["Somalia", "so", "252"], ["South Africa", "za", "27"], ["South Korea", "kr", "82", "... .... ...."], ["South Sudan", "ss", "211"], ["Spain", "es", "34", "... ... ..."], ["Sri Lanka", "lk", "94"], ["Sudan", "sd", "249"], ["Suriname", "sr", "597"], ["Swaziland", "sz", "268"], ["Sweden", "se", "46", "... ... ..."], ["Switzerland", "ch", "41", ".. ... .. .."], ["Syria", "sy", "963"], ["Taiwan", "tw", "886"], ["Tajikistan", "tj", "992"], ["Tanzania", "tz", "255"], ["Thailand", "th", "66"], ["Timor-Leste", "tl", "670"], ["Togo", "tg", "228"], ["Tonga", "to", "676"], ["Trinidad and Tobago", "tt", "1868"], ["Tunisia", "tn", "216"], ["Turkey", "tr", "90", "... ... .. .."], ["Turkmenistan", "tm", "993"], ["Tuvalu", "tv", "688"], ["Uganda", "ug", "256"], ["Ukraine", "ua", "380", "(..) ... .. .."], ["United Arab Emirates", "ae", "971", { default: ".. ... ....", "/^5[024568]/": ".. ... ....", "/^[234679]/": ". ... ...." }], ["United Kingdom", "gb", "44", ".... ......"], ["United States", "us", "1", "(...) ...-....", 0], ["Uruguay", "uy", "598"], ["Uzbekistan", "uz", "998", ".. ... .. .."], ["Vanuatu", "vu", "678"], ["Vatican City", "va", "39", ".. .... ....", 1], ["Venezuela", "ve", "58"], ["Vietnam", "vn", "84"], ["Wallis & Futuna", "wf", "681", ".. .. .."], ["Yemen", "ye", "967"], ["Zambia", "zm", "260"], ["Zimbabwe", "zw", "263"]], X8 = "react-international-phone-", qC = (...e) => e.filter((t) => !!t).join(" ").trim(), Z8 = (...e) => qC(...e).split(" ").map((t) => `${X8}${t}`).join(" "), Gt = ({ addPrefix: e, rawClassNames: t }) => qC(Z8(...e), ...t), K8 = ({ value: e, mask: t, maskSymbol: s, offset: i = 0, trimNonMaskCharsLeftover: r = false, allowMaskOverflow: l = false }) => {
  if (e.length < i) return e;
  let u = e.slice(0, i), d = e.slice(i), f = t.split("").filter((x) => x === s).length, m = d.slice(0, f), y = l ? d.slice(f) : "", v = u, b = 0;
  for (let x of t.split("")) {
    if (b >= m.length) {
      if (!r && x !== s) {
        v += x;
        continue;
      }
      break;
    }
    x === s ? (v += m[b], b += 1) : v += x;
  }
  return v + y;
}, Wa = (e) => e ? /^\d+$/.test(e) : false, Gu = (e) => e.replace(/\D/g, ""), Q8 = (e, t) => {
  let s = e.style.display;
  s !== "block" && (e.style.display = "block");
  let i = e.getBoundingClientRect(), r = t.getBoundingClientRect(), l = r.top - i.top, u = i.bottom - r.bottom;
  l >= 0 && u >= 0 || (Math.abs(l) < Math.abs(u) ? e.scrollTop += l : e.scrollTop -= u), e.style.display = s;
}, W8 = () => typeof window > "u" ? false : window.navigator.userAgent.toLowerCase().includes("macintosh"), J8 = (e, t) => {
  let s = t.disableDialCodeAndPrefix ? false : t.forceDialCode, i = t.disableDialCodeAndPrefix ? false : t.insertDialCodeOnEmpty, r = e, l = (m) => t.trimNonDigitsEnd ? m.trim() : m;
  if (!r) return i && !r.length || s ? l(`${t.prefix}${t.dialCode}${t.charAfterDialCode}`) : l(r);
  if (r = Gu(r), r === t.dialCode && !t.disableDialCodeAndPrefix) return l(`${t.prefix}${t.dialCode}${t.charAfterDialCode}`);
  if (t.dialCode.startsWith(r) && !t.disableDialCodeAndPrefix) return l(s ? `${t.prefix}${t.dialCode}${t.charAfterDialCode}` : `${t.prefix}${r}`);
  if (!r.startsWith(t.dialCode) && !t.disableDialCodeAndPrefix) {
    if (s) return l(`${t.prefix}${t.dialCode}${t.charAfterDialCode}`);
    if (r.length < t.dialCode.length) return l(`${t.prefix}${r}`);
  }
  let u = () => {
    let m = t.dialCode.length, y = r.slice(0, m), v = r.slice(m);
    return { phoneLeftSide: y, phoneRightSide: v };
  }, { phoneLeftSide: d, phoneRightSide: f } = u();
  return d = `${t.prefix}${d}${t.charAfterDialCode}`, f = K8({ value: f, mask: t.mask, maskSymbol: t.maskChar, trimNonMaskCharsLeftover: t.trimNonDigitsEnd || t.disableDialCodeAndPrefix && f.length === 0, allowMaskOverflow: t.allowMaskOverflow }), t.disableDialCodeAndPrefix && (d = ""), l(`${d}${f}`);
}, eL = ({ phoneBeforeInput: e, phoneAfterInput: t, phoneAfterFormatted: s, cursorPositionAfterInput: i, leftOffset: r = 0, deletion: l }) => {
  if (i < r) return r;
  if (!e) return s.length;
  let u = null;
  for (let y = i - 1; y >= 0; y -= 1) if (Wa(t[y])) {
    u = y;
    break;
  }
  if (u === null) {
    for (let y = 0; y < t.length; y += 1) if (Wa(s[y])) return y;
    return t.length;
  }
  let d = 0;
  for (let y = 0; y < u; y += 1) Wa(t[y]) && (d += 1);
  let f = 0, m = 0;
  for (let y = 0; y < s.length && (f += 1, Wa(s[y]) && (m += 1), !(m >= d + 1)); y += 1) ;
  if (l !== "backward") for (; !Wa(s[f]) && f < s.length; ) f += 1;
  return f;
}, Kc = ({ phone: e, prefix: t }) => e ? `${t}${Gu(e)}` : "";
function qm({ value: e, country: t, insertDialCodeOnEmpty: s, trimNonDigitsEnd: i, countries: r, prefix: l, charAfterDialCode: u, forceDialCode: d, disableDialCodeAndPrefix: f, defaultMask: m, countryGuessingEnabled: y, disableFormatting: v, allowMaskOverflow: b }) {
  let x = e;
  f && (x = x.startsWith(`${l}`) ? x : `${l}${t.dialCode}${x}`);
  let T = y ? uL({ phone: x, countries: r, currentCountryIso2: t?.iso2 }) : void 0, S = T?.country ?? t, C = J8(x, { prefix: l, mask: lL({ phone: x, country: S, defaultMask: m, disableFormatting: v }), maskChar: $C, dialCode: S.dialCode, trimNonDigitsEnd: i, charAfterDialCode: u, forceDialCode: d, insertDialCodeOnEmpty: s, disableDialCodeAndPrefix: f, allowMaskOverflow: b }), _ = y && !T?.fullDialCodeMatch ? t : S;
  return { phone: Kc({ phone: f ? `${_.dialCode}${C}` : C, prefix: l }), inputValue: C, country: _ };
}
var tL = (e) => {
  if (e?.toLocaleLowerCase().includes("delete") ?? false) return e?.toLocaleLowerCase().includes("forward") ? "forward" : "backward";
}, nL = (e, { country: t, insertDialCodeOnEmpty: s, phoneBeforeInput: i, prefix: r, charAfterDialCode: l, forceDialCode: u, disableDialCodeAndPrefix: d, countryGuessingEnabled: f, defaultMask: m, disableFormatting: y, countries: v, allowMaskOverflow: b }) => {
  let x = e.nativeEvent, T = x.inputType, S = tL(T), C = !!T?.startsWith("insertFrom"), _ = T === "insertText", M = x?.data || void 0, j = e.target.value, P = e.target.selectionStart ?? 0;
  if (T?.includes("history")) return { inputValue: i, phone: Kc({ phone: i, prefix: r }), cursorPosition: i.length, country: t };
  if (_ && !Wa(M) && j !== r) return { inputValue: i, phone: Kc({ phone: d ? `${t.dialCode}${i}` : i, prefix: r }), cursorPosition: P - (M?.length ?? 0), country: t };
  if (u && !j.startsWith(`${r}${t.dialCode}`) && !C) {
    let J = j ? i : `${r}${t.dialCode}${l}`;
    return { inputValue: J, phone: Kc({ phone: J, prefix: r }), cursorPosition: r.length + t.dialCode.length + l.length, country: t };
  }
  let { phone: O, inputValue: B, country: H } = qm({ value: j, country: t, trimNonDigitsEnd: S === "backward", insertDialCodeOnEmpty: s, countryGuessingEnabled: f, countries: v, prefix: r, charAfterDialCode: l, forceDialCode: u, disableDialCodeAndPrefix: d, disableFormatting: y, defaultMask: m, allowMaskOverflow: b }), k = eL({ cursorPositionAfterInput: P, phoneBeforeInput: i, phoneAfterInput: j, phoneAfterFormatted: B, leftOffset: u ? r.length + t.dialCode.length + l.length : 0, deletion: S });
  return { phone: O, inputValue: B, cursorPosition: k, country: H };
}, sL = (e, t) => {
  let s = Object.keys(e), i = Object.keys(t);
  if (s.length !== i.length) return false;
  for (let r of s) if (e[r] !== t[r]) return false;
  return true;
}, iL = () => {
  let e = A.useRef(), t = A.useRef(Date.now()), s = A.useCallback(() => {
    let i = Date.now(), r = e.current ? i - t.current : void 0;
    return e.current = t.current, t.current = i, r;
  }, []);
  return A.useMemo(() => ({ check: s }), [s]);
}, aL = { size: 20, overrideLastItemDebounceMS: -1 };
function rL(e, t) {
  let { size: s, overrideLastItemDebounceMS: i, onChange: r } = { ...aL, ...t }, [l, u] = A.useState(e), d = A.useRef([l]), f = A.useRef(0), m = iL(), y = A.useCallback((x, T) => {
    let S = d.current[f.current];
    if (x === S || typeof x == "object" && typeof S == "object" && sL(x, S)) return;
    let C = i > 0, _ = m.check(), M = C && _ !== void 0 ? _ > i : true;
    if (T?.overrideLastItem !== void 0 ? T.overrideLastItem : !M) d.current = [...d.current.slice(0, f.current), x];
    else {
      let j = d.current.length >= s;
      d.current = [...d.current.slice(j ? 1 : 0, f.current + 1), x], j || (f.current += 1);
    }
    u(x), r?.(x);
  }, [r, i, s, m]), v = A.useCallback(() => {
    if (f.current <= 0) return { success: false };
    let x = d.current[f.current - 1];
    return u(x), f.current -= 1, r?.(x), { success: true, value: x };
  }, [r]), b = A.useCallback(() => {
    if (f.current + 1 >= d.current.length) return { success: false };
    let x = d.current[f.current + 1];
    return u(x), f.current += 1, r?.(x), { success: true, value: x };
  }, [r]);
  return [l, y, v, b];
}
var $C = ".", vn = { defaultCountry: "us", value: "", prefix: "+", defaultMask: "............", charAfterDialCode: " ", historySaveDebounceMS: 200, disableCountryGuess: false, disableDialCodePrefill: false, forceDialCode: false, disableDialCodeAndPrefix: false, disableFormatting: false, allowMaskOverflow: false, countries: Tr }, oL = ({ defaultCountry: e = vn.defaultCountry, value: t = vn.value, countries: s = vn.countries, prefix: i = vn.prefix, defaultMask: r = vn.defaultMask, charAfterDialCode: l = vn.charAfterDialCode, historySaveDebounceMS: u = vn.historySaveDebounceMS, disableCountryGuess: d = vn.disableCountryGuess, disableDialCodePrefill: f = vn.disableDialCodePrefill, forceDialCode: m = vn.forceDialCode, disableDialCodeAndPrefix: y = vn.disableDialCodeAndPrefix, disableFormatting: v = vn.disableFormatting, allowMaskOverflow: b = vn.allowMaskOverflow, onChange: x, inputRef: T }) => {
  let S = { countries: s, prefix: i, charAfterDialCode: l, forceDialCode: y ? false : m, disableDialCodeAndPrefix: y, defaultMask: r, countryGuessingEnabled: !d, disableFormatting: v, allowMaskOverflow: b }, C = A.useRef(null), _ = T || C, M = (V) => {
    Promise.resolve().then(() => {
      typeof window > "u" || _.current !== document?.activeElement || _.current?.setSelectionRange(V, V);
    });
  }, j = A.useCallback((V) => nr({ value: V, field: "iso2", countries: s }), [s]), P = A.useCallback(({ inputValue: V, phone: I, country: L }) => {
    if (!x) return;
    let te = j(L);
    x({ phone: I, inputValue: V, country: te });
  }, [j, x]), [{ phone: O, inputValue: B, country: H }, k, J, G] = rL(() => {
    let V = nr({ value: e, field: "iso2", countries: s });
    V || console.error(`[react-international-phone]: can not find a country with "${e}" iso2 code`);
    let I = V || nr({ value: "us", field: "iso2", countries: s }), { phone: L, inputValue: te, country: N } = qm({ value: t, country: I, insertDialCodeOnEmpty: !f, ...S });
    return M(te.length), { phone: L, inputValue: te, country: N.iso2 };
  }, { overrideLastItemDebounceMS: u, onChange: P }), K = A.useMemo(() => j(H), [H, j]);
  A.useEffect(() => {
    let V = _.current;
    if (!V) return;
    let I = (L) => {
      if (!L.key) return;
      let te = L.ctrlKey, N = L.metaKey, ee = L.shiftKey;
      if (L.key.toLowerCase() === "z") {
        if (W8()) {
          if (!N) return;
        } else if (!te) return;
        ee ? G() : J();
      }
    };
    return V.addEventListener("keydown", I), () => {
      V.removeEventListener("keydown", I);
    };
  }, [_, J, G]);
  let Q = (V) => {
    V.preventDefault();
    let { phone: I, inputValue: L, country: te, cursorPosition: N } = nL(V, { country: K, phoneBeforeInput: B, insertDialCodeOnEmpty: false, ...S });
    return k({ inputValue: L, phone: I, country: te.iso2 }), M(N), t;
  }, ae = A.useCallback((V, I = { focusOnInput: false }) => {
    let L = nr({ value: V, field: "iso2", countries: s });
    if (!L) {
      console.error(`[react-international-phone]: can not find a country with "${V}" iso2 code`);
      return;
    }
    let te = y ? "" : `${i}${L.dialCode}${l}`;
    k({ inputValue: te, phone: `${i}${L.dialCode}`, country: L.iso2 }), I.focusOnInput && Promise.resolve().then(() => {
      _.current?.focus();
    });
  }, [s, y, i, l, k, _]), [W, re] = A.useState(false);
  return A.useEffect(() => {
    if (!W) {
      re(true), t !== O && x?.({ inputValue: B, phone: O, country: K });
      return;
    }
    if (t === O) return;
    let { phone: V, inputValue: I, country: L } = qm({ value: t, country: K, insertDialCodeOnEmpty: !f, ...S });
    k({ phone: V, inputValue: I, country: L.iso2 });
  }, [t]), { phone: O, inputValue: B, country: K, setCountry: ae, handlePhoneValueChange: Q, inputRef: _ };
}, lL = ({ phone: e, country: t, defaultMask: s = "............", disableFormatting: i = false }) => {
  let r = t.format, l = (d) => i ? d.replace(new RegExp(`[^${$C}]`, "g"), "") : d;
  if (!r) return l(s);
  if (typeof r == "string") return l(r);
  if (!r.default) return console.error(`[react-international-phone]: default mask for ${t.iso2} is not provided`), l(s);
  let u = Object.keys(r).find((d) => {
    if (d === "default") return false;
    if (!(d.charAt(0) === "/" && d.charAt(d.length - 1) === "/")) return console.error(`[react-international-phone]: format regex "${d}" for ${t.iso2} is not valid`), false;
    let f = new RegExp(d.substring(1, d.length - 1)), m = e.replace(t.dialCode, "");
    return f.test(Gu(m));
  });
  return l(u ? r[u] : r.default);
}, rs = (e) => {
  let [t, s, i, r, l, u] = e;
  return { name: t, iso2: s, dialCode: i, format: r, priority: l, areaCodes: u };
}, cL = (e) => `Field "${e}" is not supported`, nr = ({ field: e, value: t, countries: s = Tr }) => {
  if (["priority"].includes(e)) throw new Error(cL(e));
  let i = s.find((r) => {
    let l = rs(r);
    return t === l[e];
  });
  if (i) return rs(i);
}, uL = ({ phone: e, countries: t = Tr, currentCountryIso2: s }) => {
  let i = { country: void 0, fullDialCodeMatch: false };
  if (!e) return i;
  let r = Gu(e);
  if (!r) return i;
  let l = i, u = ({ country: d, fullDialCodeMatch: f }) => {
    let m = d.dialCode === l.country?.dialCode, y = (d.priority ?? 0) < (l.country?.priority ?? 0);
    (!m || y) && (l = { country: d, fullDialCodeMatch: f });
  };
  for (let d of t) {
    let f = rs(d), { dialCode: m, areaCodes: y } = f;
    if (r.startsWith(m)) {
      let v = l.country ? Number(m) >= Number(l.country.dialCode) : true;
      if (y) {
        let b = r.substring(m.length);
        for (let x of y) if (b.startsWith(x)) return { country: f, fullDialCodeMatch: true };
      }
      (v || m === r || !l.fullDialCodeMatch) && u({ country: f, fullDialCodeMatch: true });
    }
    l.fullDialCodeMatch || r.length < m.length && m.startsWith(r) && (!l.country || Number(m) <= Number(l.country.dialCode)) && u({ country: f, fullDialCodeMatch: false });
  }
  if (s) {
    let d = nr({ value: s, field: "iso2", countries: t });
    if (!d) return l;
    let f = d ? ((m) => {
      if (!m?.areaCodes) return false;
      let y = r.substring(m.dialCode.length);
      return m.areaCodes.some((v) => v.startsWith(y));
    })(d) : false;
    l && l.country?.dialCode === d.dialCode && l.country !== d && l.fullDialCodeMatch && (!d.areaCodes || f) && (l = { country: d, fullDialCodeMatch: true });
  }
  return l;
}, dL = (e, t) => {
  let s = parseInt(e, 16);
  return Number(s + t).toString(16);
}, fL = "abcdefghijklmnopqrstuvwxyz", hL = "1f1e6", rw = fL.split("").reduce((e, t, s) => ({ ...e, [t]: dL(hL, s) }), {}), mL = (e) => [rw[e[0]], rw[e[1]]].join("-"), YC = ({ iso2: e, size: t, src: s, protocol: i = "https", disableLazyLoading: r, className: l, style: u, ...d }) => {
  if (!e) return ge.createElement("img", { className: Gt({ addPrefix: ["flag-emoji"], rawClassNames: [l] }), width: t, height: t, ...d });
  let f = () => {
    if (s) return s;
    let m = mL(e);
    return `${i}://cdnjs.cloudflare.com/ajax/libs/twemoji/14.0.2/svg/${m}.svg`;
  };
  return ge.createElement("img", { className: Gt({ addPrefix: ["flag-emoji"], rawClassNames: [l] }), src: f(), width: t, height: t, draggable: false, "data-country": e, loading: r ? void 0 : "lazy", style: { width: t, height: t, ...u }, alt: "", ...d });
}, pL = 1e3, gL = ({ show: e, dialCodePrefix: t = "+", selectedCountry: s, countries: i = Tr, preferredCountries: r = [], flags: l, onSelect: u, onClose: d, ...f }) => {
  let m = A.useRef(null), y = A.useRef(), v = A.useMemo(() => {
    if (!r || !r.length) return i;
    let B = [], H = [...i];
    for (let k of r) {
      let J = H.findIndex((G) => rs(G).iso2 === k);
      if (J !== -1) {
        let G = H.splice(J, 1)[0];
        B.push(G);
      }
    }
    return B.concat(H);
  }, [i, r]), b = A.useRef({ updatedAt: void 0, value: "" }), x = (B) => {
    let H = b.current.updatedAt && (/* @__PURE__ */ new Date()).getTime() - b.current.updatedAt.getTime() > pL;
    b.current = { value: H ? B : `${b.current.value}${B}`, updatedAt: /* @__PURE__ */ new Date() };
    let k = v.findIndex((J) => rs(J).name.toLowerCase().startsWith(b.current.value));
    k !== -1 && C(k);
  }, T = A.useCallback((B) => v.findIndex((H) => rs(H).iso2 === B), [v]), [S, C] = A.useState(T(s)), _ = () => {
    y.current !== s && C(T(s));
  }, M = A.useCallback((B) => {
    C(T(B.iso2)), u?.(B);
  }, [u, T]), j = (B) => {
    let H = v.length - 1, k = (J) => B === "prev" ? J - 1 : B === "next" ? J + 1 : B === "last" ? H : 0;
    C((J) => {
      let G = k(J);
      return G < 0 ? 0 : G > H ? H : G;
    });
  }, P = (B) => {
    if (B.stopPropagation(), B.key === "Enter") {
      B.preventDefault();
      let H = rs(v[S]);
      M(H);
      return;
    }
    if (B.key === "Escape") {
      d?.();
      return;
    }
    if (B.key === "ArrowUp") {
      B.preventDefault(), j("prev");
      return;
    }
    if (B.key === "ArrowDown") {
      B.preventDefault(), j("next");
      return;
    }
    if (B.key === "PageUp") {
      B.preventDefault(), j("first");
      return;
    }
    if (B.key === "PageDown") {
      B.preventDefault(), j("last");
      return;
    }
    B.key === " " && B.preventDefault(), B.key.length === 1 && !B.altKey && !B.ctrlKey && !B.metaKey && x(B.key.toLocaleLowerCase());
  }, O = A.useCallback(() => {
    if (!m.current || S === void 0) return;
    let B = rs(v[S]).iso2;
    if (B === y.current) return;
    let H = m.current.querySelector(`[data-country="${B}"]`);
    H && (Q8(m.current, H), y.current = B);
  }, [S, v]);
  return A.useEffect(() => {
    O();
  }, [S, O]), A.useEffect(() => {
    m.current && (e ? m.current.focus() : _());
  }, [e]), A.useEffect(() => {
    _();
  }, [s]), ge.createElement("ul", { ref: m, role: "listbox", className: Gt({ addPrefix: ["country-selector-dropdown"], rawClassNames: [f.className] }), style: { display: e ? "block" : "none", ...f.style }, onKeyDown: P, onBlur: d, tabIndex: -1, "aria-activedescendant": `react-international-phone__${rs(v[S]).iso2}-option` }, v.map((B, H) => {
    let k = rs(B), J = k.iso2 === s, G = H === S, K = r.includes(k.iso2), Q = H === r.length - 1, ae = l?.find((W) => W.iso2 === k.iso2);
    return ge.createElement(ge.Fragment, { key: k.iso2 }, ge.createElement("li", { "data-country": k.iso2, role: "option", "aria-selected": J, "aria-label": `${k.name} ${t}${k.dialCode}`, id: `react-international-phone__${k.iso2}-option`, className: Gt({ addPrefix: ["country-selector-dropdown__list-item", K && "country-selector-dropdown__list-item--preferred", J && "country-selector-dropdown__list-item--selected", G && "country-selector-dropdown__list-item--focused"], rawClassNames: [f.listItemClassName, K && f.listItemPreferredClassName, J && f.listItemSelectedClassName, G && f.listItemFocusedClassName] }), onClick: () => M(k), style: f.listItemStyle, title: k.name }, ge.createElement(YC, { iso2: k.iso2, src: ae?.src, className: Gt({ addPrefix: ["country-selector-dropdown__list-item-flag-emoji"], rawClassNames: [f.listItemFlagClassName] }), style: f.listItemFlagStyle }), ge.createElement("span", { className: Gt({ addPrefix: ["country-selector-dropdown__list-item-country-name"], rawClassNames: [f.listItemCountryNameClassName] }), style: f.listItemCountryNameStyle }, k.name), ge.createElement("span", { className: Gt({ addPrefix: ["country-selector-dropdown__list-item-dial-code"], rawClassNames: [f.listItemDialCodeClassName] }), style: f.listItemDialCodeStyle }, t, k.dialCode)), Q ? ge.createElement("hr", { className: Gt({ addPrefix: ["country-selector-dropdown__preferred-list-divider"], rawClassNames: [f.preferredListDividerClassName] }), style: f.preferredListDividerStyle }) : null);
  }));
}, yL = ge.memo(({ selectedCountry: e, onSelect: t, disabled: s, hideDropdown: i, countries: r = Tr, preferredCountries: l = [], flags: u, renderButtonWrapper: d, ...f }) => {
  let [m, y] = A.useState(false), v = A.useMemo(() => {
    if (e) return nr({ value: e, field: "iso2", countries: r });
  }, [r, e]), b = A.useRef(null), x = (S) => {
    S.key && ["ArrowUp", "ArrowDown"].includes(S.key) && (S.preventDefault(), y(true));
  }, T = () => {
    let S = { title: v?.name, onClick: () => y((_) => !_), onMouseDown: (_) => _.preventDefault(), onKeyDown: x, disabled: i || s, role: "combobox", "aria-label": "Country selector", "aria-haspopup": "listbox", "aria-expanded": m }, C = ge.createElement("div", { className: Gt({ addPrefix: ["country-selector-button__button-content"], rawClassNames: [f.buttonContentWrapperClassName] }), style: f.buttonContentWrapperStyle }, ge.createElement(YC, { iso2: e, src: u?.find((_) => _.iso2 === e)?.src, className: Gt({ addPrefix: ["country-selector-button__flag-emoji", s && "country-selector-button__flag-emoji--disabled"], rawClassNames: [f.flagClassName] }), style: { visibility: e ? "visible" : "hidden", ...f.flagStyle } }), !i && ge.createElement("div", { className: Gt({ addPrefix: ["country-selector-button__dropdown-arrow", s && "country-selector-button__dropdown-arrow--disabled", m && "country-selector-button__dropdown-arrow--active"], rawClassNames: [f.dropdownArrowClassName] }), style: f.dropdownArrowStyle }));
    return d ? d({ children: C, rootProps: S }) : ge.createElement("button", { ...S, type: "button", className: Gt({ addPrefix: ["country-selector-button", m && "country-selector-button--active", s && "country-selector-button--disabled", i && "country-selector-button--hide-dropdown"], rawClassNames: [f.buttonClassName] }), "data-country": e, style: f.buttonStyle }, C);
  };
  return ge.createElement("div", { className: Gt({ addPrefix: ["country-selector"], rawClassNames: [f.className] }), style: f.style, ref: b }, T(), ge.createElement(gL, { show: m, countries: r, preferredCountries: l, flags: u, onSelect: (S) => {
    y(false), t?.(S);
  }, selectedCountry: e, onClose: () => {
    y(false);
  }, ...f.dropdownStyleProps }));
}), vL = ({ dialCode: e, prefix: t, disabled: s, style: i, className: r }) => ge.createElement("div", { className: Gt({ addPrefix: ["dial-code-preview", s && "dial-code-preview--disabled"], rawClassNames: [r] }), style: i }, `${t}${e}`), XC = A.forwardRef(({ value: e, onChange: t, countries: s = Tr, preferredCountries: i, hideDropdown: r, showDisabledDialCodeAndPrefix: l, disableFocusAfterCountrySelect: u, flags: d, style: f, className: m, inputStyle: y, inputClassName: v, countrySelectorStyleProps: b, dialCodePreviewStyleProps: x, inputProps: T, placeholder: S, disabled: C, name: _, onFocus: M, onBlur: j, required: P, autoFocus: O, ...B }, H) => {
  let k = A.useCallback((I) => {
    t?.(I.phone, { country: I.country, inputValue: I.inputValue });
  }, [t]), { phone: J, inputValue: G, inputRef: K, country: Q, setCountry: ae, handlePhoneValueChange: W } = oL({ value: e, countries: s, ...B, onChange: k }), re = B.disableDialCodeAndPrefix && l && Q?.dialCode, V = A.useCallback((I) => {
    ae(I.iso2, { focusOnInput: !u });
  }, [ae, u]);
  return A.useImperativeHandle(H, () => K.current ? Object.assign(K.current, { setCountry: ae, state: { phone: J, inputValue: G, country: Q } }) : null, [K, ae, J, G, Q]), ge.createElement("div", { ref: H, className: Gt({ addPrefix: ["input-container"], rawClassNames: [m] }), style: f }, ge.createElement(yL, { onSelect: V, flags: d, selectedCountry: Q?.iso2, countries: s, preferredCountries: i, disabled: C, hideDropdown: r, ...b }), re && ge.createElement(vL, { dialCode: Q.dialCode, prefix: B.prefix ?? "+", disabled: C, ...x }), ge.createElement("input", { onChange: W, value: G, type: "tel", ref: K, className: Gt({ addPrefix: ["input", C && "input--disabled"], rawClassNames: [v] }), placeholder: S, disabled: C, style: y, name: _, onFocus: M, onBlur: j, autoFocus: O, required: P, ...T }));
});
export {
  A,
  BC,
  Cj,
  Co,
  EM,
  Ec,
  FC,
  GC,
  Gj,
  Jj,
  Kw,
  LC,
  LN,
  Mu,
  Ni,
  Nj,
  OM,
  P6,
  Qm,
  Qw,
  SC,
  SM,
  Sj,
  Uj,
  VM,
  Vj,
  Ww,
  XC,
  Xj,
  Xw,
  Yw,
  Zw,
  _e,
  aS,
  ap,
  bM,
  c2,
  cM,
  cS,
  cg,
  cp,
  dS,
  el,
  fM,
  fS,
  fV,
  f_,
  fj,
  gN,
  gS,
  gV,
  ge,
  gr,
  hS,
  hj,
  iM,
  iS,
  ip,
  jM,
  jj,
  k6,
  kj,
  l2,
  lS,
  lp,
  ls,
  lt,
  mM,
  mS,
  m_,
  ms,
  nM,
  nS,
  nm,
  oS,
  op,
  p,
  pS,
  pr,
  r2,
  rS,
  rp,
  rr,
  sS,
  sp,
  tl,
  uS,
  vi,
  wC,
  xw,
  yr,
  zM,
  zN,
  zj
};
