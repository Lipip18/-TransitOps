const Uk = () => Promise.resolve().then(() => Wk), M8 = globalThis.__GLOBALS__.ReactJSXRuntime, { Fragment: St, jsx: h, jsxs: P } = M8;
"use" in globalThis.__GLOBALS__.React || (globalThis.__GLOBALS__.React.use = () => {
  throw new Error("`use` is not available in this version of React. Make currently only supports React 18, but `use` is only available in React 19+.");
});
function Qm(e) {
  const t = e?.props?._fgT, r = typeof t == "function" || typeof t == "string" || typeof t == "object" && t !== null && "$$typeof" in t;
  return globalThis.__GLOBALS__.React.isValidElement(e) && r;
}
function Qn(e) {
  return globalThis.__GLOBALS__.React.isValidElement(e) && e.type === "fg-txt";
}
function ey(e) {
  const { _fgT: t, _fgS: r, _fgB: n, _fgD: a, ...i } = e.props;
  return globalThis.__GLOBALS__.React.createElement(t, {
    ...i,
    key: e.key
  }, i.children);
}
function ii(e) {
  return Qm(e) ? ey(e) : Qn(e) ? e.props.children : e;
}
const Kn = globalThis.__GLOBALS__.React.Children, or = {
  map(e, t, r) {
    return Kn.map(e, (n, a) => {
      const i = ii(n);
      return Qn(n) ? null : t.call(r, i, a);
    });
  },
  forEach(e, t, r) {
    Kn.forEach(e, (n, a) => {
      if (Qn(n))
        return;
      const i = ii(n);
      t.call(r, i, a);
    });
  },
  count(e) {
    let t = 0;
    return Kn.forEach(e, (r) => {
      Qn(r) || t++;
    }), t;
  },
  toArray(e) {
    const t = [];
    return Kn.forEach(e, (r) => {
      Qn(r) || t.push(ii(r));
    }), t;
  },
  only(e) {
    const t = Kn.only(e);
    return ii(t);
  }
}, ds = [
  "_fgT",
  "_fgS",
  "_fgB",
  "_fgD"
];
function I8(e) {
  if (e == null || typeof e != "object") return e;
  const t = Object.keys(e);
  let r = !1;
  for (let a = 0; a < ds.length; a++)
    if (ds[a] in e) {
      r = !0;
      break;
    }
  if (!r) return e;
  const n = {};
  for (let a = 0; a < t.length; a++) {
    const i = t[a];
    ds.indexOf(i) === -1 && (n[i] = e[i]);
  }
  return n;
}
const Qp = globalThis.__GLOBALS__.React.cloneElement, Oe = (e, ...t) => {
  if (Qm(e)) {
    const r = ey(e), n = t[0];
    return n != null && typeof n == "object" && (t = [
      I8(n),
      ...t.slice(1)
    ]), Qp(r, ...t);
  }
  return Qp(e, ...t);
}, E = {
  ...globalThis.__GLOBALS__.React,
  Children: or,
  cloneElement: Oe
}, { Component: ty, createContext: Dr, createElement: ca, createFactory: Hk, createRef: Gk, forwardRef: Ao, Fragment: Vk, isValidElement: ht, lazy: Xk, memo: Yk, Profiler: Jk, PureComponent: vt, startTransition: Zk, StrictMode: Qk, Suspense: eM, use: tM, useCallback: $8, useContext: Xt, useDebugValue: rM, useDeferredValue: nM, useEffect: To, useId: aM, useImperativeHandle: D8, useInsertionEffect: iM, useLayoutEffect: oM, useMemo: Fd, useReducer: sM, useRef: Ai, useState: Z, useSyncExternalStore: lM, useTransition: cM, version: uM, __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: fM } = globalThis.__GLOBALS__.React, d = E.forwardRef(function({ _fgT: t, _fgS: r, _fgB: n, ...a }, i) {
  const o = i ? { ...a, ref: i } : a;
  return typeof window < "u" && window.__FGInspectorCmp ? E.createElement(window.__FGInspectorCmp, { _fgT: t, _fgS: r, _fgB: n, ...o }) : E.createElement(t, o);
});
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R8 = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), L8 = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, r, n) => n ? n.toUpperCase() : r.toLowerCase()
), eg = (e) => {
  const t = L8(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, ry = (...e) => e.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var q8 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F8 = Ao(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: a = "",
    children: i,
    iconNode: o,
    ...s
  }, l) => ca(
    "svg",
    {
      ref: l,
      ...q8,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: ry("lucide", a),
      ...s
    },
    [
      ...o.map(([c, u]) => ca(c, u)),
      ...Array.isArray(i) ? i : [i]
    ]
  )
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ae = (e, t) => {
  const r = Ao(
    ({ className: n, ...a }, i) => ca(F8, {
      ref: i,
      iconNode: t,
      className: ry(
        `lucide-${R8(eg(e))}`,
        `lucide-${e}`,
        n
      ),
      ...a
    })
  );
  return r.displayName = eg(e), r;
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z8 = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], ny = ae("activity", z8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K8 = [
  ["path", { d: "m7 7 10 10", key: "1fmybs" }],
  ["path", { d: "M17 7v10H7", key: "6fjiku" }]
], W8 = ae("arrow-down-right", K8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U8 = [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
], H8 = ae("arrow-up-right", U8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G8 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
], V8 = ae("bell", G8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X8 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
], ay = ae("calendar", X8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y8 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
], wo = ae("chart-column", Y8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J8 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]], iy = ae("chevron-left", J8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z8 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]], Ti = ae("chevron-right", Z8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q8 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], yt = ae("circle-check-big", Q8);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ex = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], Gr = ae("circle-x", ex);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tx = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], vf = ae("clock", tx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rx = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
], zd = ae("dollar-sign", rx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nx = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
], ua = ae("download", nx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ax = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
], ix = ae("ellipsis", ax);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ox = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], Kd = ae("eye", ox);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sx = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], lx = ae("file-text", sx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cx = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
], ux = ae("funnel", cx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fx = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], oy = ae("gauge", fx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dx = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
], Qr = ae("info", dx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const px = [
  ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
  ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
  ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
  ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
], gx = ae("layout-dashboard", px);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hx = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], Wd = ae("lock", hx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bx = [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
], vx = ae("log-out", bx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mx = [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
], yx = ae("menu", mx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _x = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
], sy = ae("pen", _x);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xx = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], zt = ae("plus", xx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sx = [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
], Ax = ae("receipt", Sx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tx = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], wx = ae("refresh-cw", Tx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ox = [
  ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }],
  ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15", key: "1d8sl" }],
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }]
], Ga = ae("route", Ox);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Px = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], ly = ae("search", Px);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bx = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], Ex = ae("settings", Bx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cx = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
], cy = ae("shield", Cx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nx = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
], mf = ae("star", Nx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jx = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], kx = ae("trash-2", jx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mx = [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
], Oo = ae("trending-up", Mx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ix = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], cr = ae("triangle-alert", Ix);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $x = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
], At = ae("truck", $x);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dx = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["polyline", { points: "16 11 18 13 22 9", key: "1pwet4" }]
], Rx = ae("user-check", Dx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lx = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
], Ud = ae("users", Lx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qx = [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi"
    }
  ]
], sr = ae("wrench", qx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fx = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Va = ae("x", Fx);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zx = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], yf = ae("zap", zx);
function uy(e) {
  var t, r, n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var a = e.length;
    for (t = 0; t < a; t++) e[t] && (r = uy(e[t])) && (n && (n += " "), n += r);
  } else for (r in e) e[r] && (n && (n += " "), n += r);
  return n;
}
function ie() {
  for (var e, t, r = 0, n = "", a = arguments.length; r < a; r++) (e = arguments[r]) && (t = uy(e)) && (n && (n += " "), n += t);
  return n;
}
var oi = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ge(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ps, tg;
function Ze() {
  if (tg) return ps;
  tg = 1;
  var e = Array.isArray;
  return ps = e, ps;
}
var gs, rg;
function fy() {
  if (rg) return gs;
  rg = 1;
  var e = typeof oi == "object" && oi && oi.Object === Object && oi;
  return gs = e, gs;
}
var hs, ng;
function Ct() {
  if (ng) return hs;
  ng = 1;
  var e = fy(), t = typeof self == "object" && self && self.Object === Object && self, r = e || t || Function("return this")();
  return hs = r, hs;
}
var bs, ag;
function Xa() {
  if (ag) return bs;
  ag = 1;
  var e = Ct(), t = e.Symbol;
  return bs = t, bs;
}
var vs, ig;
function Kx() {
  if (ig) return vs;
  ig = 1;
  var e = Xa(), t = Object.prototype, r = t.hasOwnProperty, n = t.toString, a = e ? e.toStringTag : void 0;
  function i(o) {
    var s = r.call(o, a), l = o[a];
    try {
      o[a] = void 0;
      var c = !0;
    } catch {
    }
    var u = n.call(o);
    return c && (s ? o[a] = l : delete o[a]), u;
  }
  return vs = i, vs;
}
var ms, og;
function Wx() {
  if (og) return ms;
  og = 1;
  var e = Object.prototype, t = e.toString;
  function r(n) {
    return t.call(n);
  }
  return ms = r, ms;
}
var ys, sg;
function Yt() {
  if (sg) return ys;
  sg = 1;
  var e = Xa(), t = Kx(), r = Wx(), n = "[object Null]", a = "[object Undefined]", i = e ? e.toStringTag : void 0;
  function o(s) {
    return s == null ? s === void 0 ? a : n : i && i in Object(s) ? t(s) : r(s);
  }
  return ys = o, ys;
}
var _s, lg;
function Jt() {
  if (lg) return _s;
  lg = 1;
  function e(t) {
    return t != null && typeof t == "object";
  }
  return _s = e, _s;
}
var xs, cg;
function kn() {
  if (cg) return xs;
  cg = 1;
  var e = Yt(), t = Jt(), r = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || t(a) && e(a) == r;
  }
  return xs = n, xs;
}
var Ss, ug;
function Hd() {
  if (ug) return Ss;
  ug = 1;
  var e = Ze(), t = kn(), r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, n = /^\w*$/;
  function a(i, o) {
    if (e(i))
      return !1;
    var s = typeof i;
    return s == "number" || s == "symbol" || s == "boolean" || i == null || t(i) ? !0 : n.test(i) || !r.test(i) || o != null && i in Object(o);
  }
  return Ss = a, Ss;
}
var As, fg;
function ur() {
  if (fg) return As;
  fg = 1;
  function e(t) {
    var r = typeof t;
    return t != null && (r == "object" || r == "function");
  }
  return As = e, As;
}
var Ts, dg;
function Gd() {
  if (dg) return Ts;
  dg = 1;
  var e = Yt(), t = ur(), r = "[object AsyncFunction]", n = "[object Function]", a = "[object GeneratorFunction]", i = "[object Proxy]";
  function o(s) {
    if (!t(s))
      return !1;
    var l = e(s);
    return l == n || l == a || l == r || l == i;
  }
  return Ts = o, Ts;
}
var ws, pg;
function Ux() {
  if (pg) return ws;
  pg = 1;
  var e = Ct(), t = e["__core-js_shared__"];
  return ws = t, ws;
}
var Os, gg;
function Hx() {
  if (gg) return Os;
  gg = 1;
  var e = Ux(), t = (function() {
    var n = /[^.]+$/.exec(e && e.keys && e.keys.IE_PROTO || "");
    return n ? "Symbol(src)_1." + n : "";
  })();
  function r(n) {
    return !!t && t in n;
  }
  return Os = r, Os;
}
var Ps, hg;
function dy() {
  if (hg) return Ps;
  hg = 1;
  var e = Function.prototype, t = e.toString;
  function r(n) {
    if (n != null) {
      try {
        return t.call(n);
      } catch {
      }
      try {
        return n + "";
      } catch {
      }
    }
    return "";
  }
  return Ps = r, Ps;
}
var Bs, bg;
function Gx() {
  if (bg) return Bs;
  bg = 1;
  var e = Gd(), t = Hx(), r = ur(), n = dy(), a = /[\\^$.*+?()[\]{}|]/g, i = /^\[object .+?Constructor\]$/, o = Function.prototype, s = Object.prototype, l = o.toString, c = s.hasOwnProperty, u = RegExp(
    "^" + l.call(c).replace(a, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
  );
  function f(p) {
    if (!r(p) || t(p))
      return !1;
    var b = e(p) ? u : i;
    return b.test(n(p));
  }
  return Bs = f, Bs;
}
var Es, vg;
function Vx() {
  if (vg) return Es;
  vg = 1;
  function e(t, r) {
    return t?.[r];
  }
  return Es = e, Es;
}
var Cs, mg;
function Rr() {
  if (mg) return Cs;
  mg = 1;
  var e = Gx(), t = Vx();
  function r(n, a) {
    var i = t(n, a);
    return e(i) ? i : void 0;
  }
  return Cs = r, Cs;
}
var Ns, yg;
function Po() {
  if (yg) return Ns;
  yg = 1;
  var e = Rr(), t = e(Object, "create");
  return Ns = t, Ns;
}
var js, _g;
function Xx() {
  if (_g) return js;
  _g = 1;
  var e = Po();
  function t() {
    this.__data__ = e ? e(null) : {}, this.size = 0;
  }
  return js = t, js;
}
var ks, xg;
function Yx() {
  if (xg) return ks;
  xg = 1;
  function e(t) {
    var r = this.has(t) && delete this.__data__[t];
    return this.size -= r ? 1 : 0, r;
  }
  return ks = e, ks;
}
var Ms, Sg;
function Jx() {
  if (Sg) return Ms;
  Sg = 1;
  var e = Po(), t = "__lodash_hash_undefined__", r = Object.prototype, n = r.hasOwnProperty;
  function a(i) {
    var o = this.__data__;
    if (e) {
      var s = o[i];
      return s === t ? void 0 : s;
    }
    return n.call(o, i) ? o[i] : void 0;
  }
  return Ms = a, Ms;
}
var Is, Ag;
function Zx() {
  if (Ag) return Is;
  Ag = 1;
  var e = Po(), t = Object.prototype, r = t.hasOwnProperty;
  function n(a) {
    var i = this.__data__;
    return e ? i[a] !== void 0 : r.call(i, a);
  }
  return Is = n, Is;
}
var $s, Tg;
function Qx() {
  if (Tg) return $s;
  Tg = 1;
  var e = Po(), t = "__lodash_hash_undefined__";
  function r(n, a) {
    var i = this.__data__;
    return this.size += this.has(n) ? 0 : 1, i[n] = e && a === void 0 ? t : a, this;
  }
  return $s = r, $s;
}
var Ds, wg;
function e5() {
  if (wg) return Ds;
  wg = 1;
  var e = Xx(), t = Yx(), r = Jx(), n = Zx(), a = Qx();
  function i(o) {
    var s = -1, l = o == null ? 0 : o.length;
    for (this.clear(); ++s < l; ) {
      var c = o[s];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = t, i.prototype.get = r, i.prototype.has = n, i.prototype.set = a, Ds = i, Ds;
}
var Rs, Og;
function t5() {
  if (Og) return Rs;
  Og = 1;
  function e() {
    this.__data__ = [], this.size = 0;
  }
  return Rs = e, Rs;
}
var Ls, Pg;
function Vd() {
  if (Pg) return Ls;
  Pg = 1;
  function e(t, r) {
    return t === r || t !== t && r !== r;
  }
  return Ls = e, Ls;
}
var qs, Bg;
function Bo() {
  if (Bg) return qs;
  Bg = 1;
  var e = Vd();
  function t(r, n) {
    for (var a = r.length; a--; )
      if (e(r[a][0], n))
        return a;
    return -1;
  }
  return qs = t, qs;
}
var Fs, Eg;
function r5() {
  if (Eg) return Fs;
  Eg = 1;
  var e = Bo(), t = Array.prototype, r = t.splice;
  function n(a) {
    var i = this.__data__, o = e(i, a);
    if (o < 0)
      return !1;
    var s = i.length - 1;
    return o == s ? i.pop() : r.call(i, o, 1), --this.size, !0;
  }
  return Fs = n, Fs;
}
var zs, Cg;
function n5() {
  if (Cg) return zs;
  Cg = 1;
  var e = Bo();
  function t(r) {
    var n = this.__data__, a = e(n, r);
    return a < 0 ? void 0 : n[a][1];
  }
  return zs = t, zs;
}
var Ks, Ng;
function a5() {
  if (Ng) return Ks;
  Ng = 1;
  var e = Bo();
  function t(r) {
    return e(this.__data__, r) > -1;
  }
  return Ks = t, Ks;
}
var Ws, jg;
function i5() {
  if (jg) return Ws;
  jg = 1;
  var e = Bo();
  function t(r, n) {
    var a = this.__data__, i = e(a, r);
    return i < 0 ? (++this.size, a.push([r, n])) : a[i][1] = n, this;
  }
  return Ws = t, Ws;
}
var Us, kg;
function Eo() {
  if (kg) return Us;
  kg = 1;
  var e = t5(), t = r5(), r = n5(), n = a5(), a = i5();
  function i(o) {
    var s = -1, l = o == null ? 0 : o.length;
    for (this.clear(); ++s < l; ) {
      var c = o[s];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = t, i.prototype.get = r, i.prototype.has = n, i.prototype.set = a, Us = i, Us;
}
var Hs, Mg;
function Xd() {
  if (Mg) return Hs;
  Mg = 1;
  var e = Rr(), t = Ct(), r = e(t, "Map");
  return Hs = r, Hs;
}
var Gs, Ig;
function o5() {
  if (Ig) return Gs;
  Ig = 1;
  var e = e5(), t = Eo(), r = Xd();
  function n() {
    this.size = 0, this.__data__ = {
      hash: new e(),
      map: new (r || t)(),
      string: new e()
    };
  }
  return Gs = n, Gs;
}
var Vs, $g;
function s5() {
  if ($g) return Vs;
  $g = 1;
  function e(t) {
    var r = typeof t;
    return r == "string" || r == "number" || r == "symbol" || r == "boolean" ? t !== "__proto__" : t === null;
  }
  return Vs = e, Vs;
}
var Xs, Dg;
function Co() {
  if (Dg) return Xs;
  Dg = 1;
  var e = s5();
  function t(r, n) {
    var a = r.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return Xs = t, Xs;
}
var Ys, Rg;
function l5() {
  if (Rg) return Ys;
  Rg = 1;
  var e = Co();
  function t(r) {
    var n = e(this, r).delete(r);
    return this.size -= n ? 1 : 0, n;
  }
  return Ys = t, Ys;
}
var Js, Lg;
function c5() {
  if (Lg) return Js;
  Lg = 1;
  var e = Co();
  function t(r) {
    return e(this, r).get(r);
  }
  return Js = t, Js;
}
var Zs, qg;
function u5() {
  if (qg) return Zs;
  qg = 1;
  var e = Co();
  function t(r) {
    return e(this, r).has(r);
  }
  return Zs = t, Zs;
}
var Qs, Fg;
function f5() {
  if (Fg) return Qs;
  Fg = 1;
  var e = Co();
  function t(r, n) {
    var a = e(this, r), i = a.size;
    return a.set(r, n), this.size += a.size == i ? 0 : 1, this;
  }
  return Qs = t, Qs;
}
var el, zg;
function Yd() {
  if (zg) return el;
  zg = 1;
  var e = o5(), t = l5(), r = c5(), n = u5(), a = f5();
  function i(o) {
    var s = -1, l = o == null ? 0 : o.length;
    for (this.clear(); ++s < l; ) {
      var c = o[s];
      this.set(c[0], c[1]);
    }
  }
  return i.prototype.clear = e, i.prototype.delete = t, i.prototype.get = r, i.prototype.has = n, i.prototype.set = a, el = i, el;
}
var tl, Kg;
function py() {
  if (Kg) return tl;
  Kg = 1;
  var e = Yd(), t = "Expected a function";
  function r(n, a) {
    if (typeof n != "function" || a != null && typeof a != "function")
      throw new TypeError(t);
    var i = function() {
      var o = arguments, s = a ? a.apply(this, o) : o[0], l = i.cache;
      if (l.has(s))
        return l.get(s);
      var c = n.apply(this, o);
      return i.cache = l.set(s, c) || l, c;
    };
    return i.cache = new (r.Cache || e)(), i;
  }
  return r.Cache = e, tl = r, tl;
}
var rl, Wg;
function d5() {
  if (Wg) return rl;
  Wg = 1;
  var e = py(), t = 500;
  function r(n) {
    var a = e(n, function(o) {
      return i.size === t && i.clear(), o;
    }), i = a.cache;
    return a;
  }
  return rl = r, rl;
}
var nl, Ug;
function p5() {
  if (Ug) return nl;
  Ug = 1;
  var e = d5(), t = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, r = /\\(\\)?/g, n = e(function(a) {
    var i = [];
    return a.charCodeAt(0) === 46 && i.push(""), a.replace(t, function(o, s, l, c) {
      i.push(l ? c.replace(r, "$1") : s || o);
    }), i;
  });
  return nl = n, nl;
}
var al, Hg;
function Jd() {
  if (Hg) return al;
  Hg = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length, i = Array(a); ++n < a; )
      i[n] = r(t[n], n, t);
    return i;
  }
  return al = e, al;
}
var il, Gg;
function g5() {
  if (Gg) return il;
  Gg = 1;
  var e = Xa(), t = Jd(), r = Ze(), n = kn(), a = e ? e.prototype : void 0, i = a ? a.toString : void 0;
  function o(s) {
    if (typeof s == "string")
      return s;
    if (r(s))
      return t(s, o) + "";
    if (n(s))
      return i ? i.call(s) : "";
    var l = s + "";
    return l == "0" && 1 / s == -1 / 0 ? "-0" : l;
  }
  return il = o, il;
}
var ol, Vg;
function gy() {
  if (Vg) return ol;
  Vg = 1;
  var e = g5();
  function t(r) {
    return r == null ? "" : e(r);
  }
  return ol = t, ol;
}
var sl, Xg;
function hy() {
  if (Xg) return sl;
  Xg = 1;
  var e = Ze(), t = Hd(), r = p5(), n = gy();
  function a(i, o) {
    return e(i) ? i : t(i, o) ? [i] : r(n(i));
  }
  return sl = a, sl;
}
var ll, Yg;
function No() {
  if (Yg) return ll;
  Yg = 1;
  var e = kn();
  function t(r) {
    if (typeof r == "string" || e(r))
      return r;
    var n = r + "";
    return n == "0" && 1 / r == -1 / 0 ? "-0" : n;
  }
  return ll = t, ll;
}
var cl, Jg;
function Zd() {
  if (Jg) return cl;
  Jg = 1;
  var e = hy(), t = No();
  function r(n, a) {
    a = e(a, n);
    for (var i = 0, o = a.length; n != null && i < o; )
      n = n[t(a[i++])];
    return i && i == o ? n : void 0;
  }
  return cl = r, cl;
}
var ul, Zg;
function by() {
  if (Zg) return ul;
  Zg = 1;
  var e = Zd();
  function t(r, n, a) {
    var i = r == null ? void 0 : e(r, n);
    return i === void 0 ? a : i;
  }
  return ul = t, ul;
}
var h5 = by();
const nt = /* @__PURE__ */ ge(h5);
var fl, Qg;
function b5() {
  if (Qg) return fl;
  Qg = 1;
  function e(t) {
    return t == null;
  }
  return fl = e, fl;
}
var v5 = b5();
const re = /* @__PURE__ */ ge(v5);
var dl, eh;
function m5() {
  if (eh) return dl;
  eh = 1;
  var e = Yt(), t = Ze(), r = Jt(), n = "[object String]";
  function a(i) {
    return typeof i == "string" || !t(i) && r(i) && e(i) == n;
  }
  return dl = a, dl;
}
var y5 = m5();
const Ya = /* @__PURE__ */ ge(y5);
var _5 = Gd();
const Y = /* @__PURE__ */ ge(_5);
var x5 = ur();
const Mn = /* @__PURE__ */ ge(x5);
var pl = { exports: {} }, ue = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var th;
function S5() {
  if (th) return ue;
  th = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), n = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), i = Symbol.for("react.provider"), o = Symbol.for("react.context"), s = Symbol.for("react.server_context"), l = Symbol.for("react.forward_ref"), c = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), f = Symbol.for("react.memo"), p = Symbol.for("react.lazy"), b = Symbol.for("react.offscreen"), m;
  m = Symbol.for("react.module.reference");
  function v(g) {
    if (typeof g == "object" && g !== null) {
      var _ = g.$$typeof;
      switch (_) {
        case e:
          switch (g = g.type, g) {
            case r:
            case a:
            case n:
            case c:
            case u:
              return g;
            default:
              switch (g = g && g.$$typeof, g) {
                case s:
                case o:
                case l:
                case p:
                case f:
                case i:
                  return g;
                default:
                  return _;
              }
          }
        case t:
          return _;
      }
    }
  }
  return ue.ContextConsumer = o, ue.ContextProvider = i, ue.Element = e, ue.ForwardRef = l, ue.Fragment = r, ue.Lazy = p, ue.Memo = f, ue.Portal = t, ue.Profiler = a, ue.StrictMode = n, ue.Suspense = c, ue.SuspenseList = u, ue.isAsyncMode = function() {
    return !1;
  }, ue.isConcurrentMode = function() {
    return !1;
  }, ue.isContextConsumer = function(g) {
    return v(g) === o;
  }, ue.isContextProvider = function(g) {
    return v(g) === i;
  }, ue.isElement = function(g) {
    return typeof g == "object" && g !== null && g.$$typeof === e;
  }, ue.isForwardRef = function(g) {
    return v(g) === l;
  }, ue.isFragment = function(g) {
    return v(g) === r;
  }, ue.isLazy = function(g) {
    return v(g) === p;
  }, ue.isMemo = function(g) {
    return v(g) === f;
  }, ue.isPortal = function(g) {
    return v(g) === t;
  }, ue.isProfiler = function(g) {
    return v(g) === a;
  }, ue.isStrictMode = function(g) {
    return v(g) === n;
  }, ue.isSuspense = function(g) {
    return v(g) === c;
  }, ue.isSuspenseList = function(g) {
    return v(g) === u;
  }, ue.isValidElementType = function(g) {
    return typeof g == "string" || typeof g == "function" || g === r || g === a || g === n || g === c || g === u || g === b || typeof g == "object" && g !== null && (g.$$typeof === p || g.$$typeof === f || g.$$typeof === i || g.$$typeof === o || g.$$typeof === l || g.$$typeof === m || g.getModuleId !== void 0);
  }, ue.typeOf = v, ue;
}
var rh;
function A5() {
  return rh || (rh = 1, pl.exports = S5()), pl.exports;
}
var T5 = A5(), gl, nh;
function vy() {
  if (nh) return gl;
  nh = 1;
  var e = Yt(), t = Jt(), r = "[object Number]";
  function n(a) {
    return typeof a == "number" || t(a) && e(a) == r;
  }
  return gl = n, gl;
}
var hl, ah;
function w5() {
  if (ah) return hl;
  ah = 1;
  var e = vy();
  function t(r) {
    return e(r) && r != +r;
  }
  return hl = t, hl;
}
var O5 = w5();
const In = /* @__PURE__ */ ge(O5);
var P5 = vy();
const B5 = /* @__PURE__ */ ge(P5);
var Ue = function(t) {
  return t === 0 ? 0 : t > 0 ? 1 : -1;
}, Ar = function(t) {
  return Ya(t) && t.indexOf("%") === t.length - 1;
}, z = function(t) {
  return B5(t) && !In(t);
}, Ie = function(t) {
  return z(t) || Ya(t);
}, E5 = 0, $n = function(t) {
  var r = ++E5;
  return "".concat(t || "").concat(r);
}, He = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  if (!z(t) && !Ya(t))
    return n;
  var i;
  if (Ar(t)) {
    var o = t.indexOf("%");
    i = r * parseFloat(t.slice(0, o)) / 100;
  } else
    i = +t;
  return In(i) && (i = n), a && i > r && (i = r), i;
}, nr = function(t) {
  if (!t)
    return null;
  var r = Object.keys(t);
  return r && r.length ? t[r[0]] : null;
}, C5 = function(t) {
  if (!Array.isArray(t))
    return !1;
  for (var r = t.length, n = {}, a = 0; a < r; a++)
    if (!n[t[a]])
      n[t[a]] = !0;
    else
      return !0;
  return !1;
}, Ye = function(t, r) {
  return z(t) && z(r) ? function(n) {
    return t + n * (r - t);
  } : function() {
    return r;
  };
};
function wi(e, t, r) {
  return !e || !e.length ? null : e.find(function(n) {
    return n && (typeof t == "function" ? t(n) : nt(n, t)) === r;
  });
}
function en(e, t) {
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r) && (!{}.hasOwnProperty.call(t, r) || e[r] !== t[r]))
      return !1;
  for (var n in t)
    if ({}.hasOwnProperty.call(t, n) && !{}.hasOwnProperty.call(e, n))
      return !1;
  return !0;
}
function _f(e) {
  "@babel/helpers - typeof";
  return _f = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _f(e);
}
var N5 = ["viewBox", "children"], j5 = [
  "aria-activedescendant",
  "aria-atomic",
  "aria-autocomplete",
  "aria-busy",
  "aria-checked",
  "aria-colcount",
  "aria-colindex",
  "aria-colspan",
  "aria-controls",
  "aria-current",
  "aria-describedby",
  "aria-details",
  "aria-disabled",
  "aria-errormessage",
  "aria-expanded",
  "aria-flowto",
  "aria-haspopup",
  "aria-hidden",
  "aria-invalid",
  "aria-keyshortcuts",
  "aria-label",
  "aria-labelledby",
  "aria-level",
  "aria-live",
  "aria-modal",
  "aria-multiline",
  "aria-multiselectable",
  "aria-orientation",
  "aria-owns",
  "aria-placeholder",
  "aria-posinset",
  "aria-pressed",
  "aria-readonly",
  "aria-relevant",
  "aria-required",
  "aria-roledescription",
  "aria-rowcount",
  "aria-rowindex",
  "aria-rowspan",
  "aria-selected",
  "aria-setsize",
  "aria-sort",
  "aria-valuemax",
  "aria-valuemin",
  "aria-valuenow",
  "aria-valuetext",
  "className",
  "color",
  "height",
  "id",
  "lang",
  "max",
  "media",
  "method",
  "min",
  "name",
  "style",
  /*
   * removed 'type' SVGElementPropKey because we do not currently use any SVG elements
   * that can use it and it conflicts with the recharts prop 'type'
   * https://github.com/recharts/recharts/pull/3327
   * https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/type
   */
  // 'type',
  "target",
  "width",
  "role",
  "tabIndex",
  "accentHeight",
  "accumulate",
  "additive",
  "alignmentBaseline",
  "allowReorder",
  "alphabetic",
  "amplitude",
  "arabicForm",
  "ascent",
  "attributeName",
  "attributeType",
  "autoReverse",
  "azimuth",
  "baseFrequency",
  "baselineShift",
  "baseProfile",
  "bbox",
  "begin",
  "bias",
  "by",
  "calcMode",
  "capHeight",
  "clip",
  "clipPath",
  "clipPathUnits",
  "clipRule",
  "colorInterpolation",
  "colorInterpolationFilters",
  "colorProfile",
  "colorRendering",
  "contentScriptType",
  "contentStyleType",
  "cursor",
  "cx",
  "cy",
  "d",
  "decelerate",
  "descent",
  "diffuseConstant",
  "direction",
  "display",
  "divisor",
  "dominantBaseline",
  "dur",
  "dx",
  "dy",
  "edgeMode",
  "elevation",
  "enableBackground",
  "end",
  "exponent",
  "externalResourcesRequired",
  "fill",
  "fillOpacity",
  "fillRule",
  "filter",
  "filterRes",
  "filterUnits",
  "floodColor",
  "floodOpacity",
  "focusable",
  "fontFamily",
  "fontSize",
  "fontSizeAdjust",
  "fontStretch",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "format",
  "from",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyphName",
  "glyphOrientationHorizontal",
  "glyphOrientationVertical",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "hanging",
  "horizAdvX",
  "horizOriginX",
  "href",
  "ideographic",
  "imageRendering",
  "in2",
  "in",
  "intercept",
  "k1",
  "k2",
  "k3",
  "k4",
  "k",
  "kernelMatrix",
  "kernelUnitLength",
  "kerning",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "letterSpacing",
  "lightingColor",
  "limitingConeAngle",
  "local",
  "markerEnd",
  "markerHeight",
  "markerMid",
  "markerStart",
  "markerUnits",
  "markerWidth",
  "mask",
  "maskContentUnits",
  "maskUnits",
  "mathematical",
  "mode",
  "numOctaves",
  "offset",
  "opacity",
  "operator",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "overlinePosition",
  "overlineThickness",
  "paintOrder",
  "panose1",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointerEvents",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "r",
  "radius",
  "refX",
  "refY",
  "renderingIntent",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "restart",
  "result",
  "rotate",
  "rx",
  "ry",
  "seed",
  "shapeRendering",
  "slope",
  "spacing",
  "specularConstant",
  "specularExponent",
  "speed",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stemh",
  "stemv",
  "stitchTiles",
  "stopColor",
  "stopOpacity",
  "strikethroughPosition",
  "strikethroughThickness",
  "string",
  "stroke",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeLinecap",
  "strokeLinejoin",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textAnchor",
  "textDecoration",
  "textLength",
  "textRendering",
  "to",
  "transform",
  "u1",
  "u2",
  "underlinePosition",
  "underlineThickness",
  "unicode",
  "unicodeBidi",
  "unicodeRange",
  "unitsPerEm",
  "vAlphabetic",
  "values",
  "vectorEffect",
  "version",
  "vertAdvY",
  "vertOriginX",
  "vertOriginY",
  "vHanging",
  "vIdeographic",
  "viewTarget",
  "visibility",
  "vMathematical",
  "widths",
  "wordSpacing",
  "writingMode",
  "x1",
  "x2",
  "x",
  "xChannelSelector",
  "xHeight",
  "xlinkActuate",
  "xlinkArcrole",
  "xlinkHref",
  "xlinkRole",
  "xlinkShow",
  "xlinkTitle",
  "xlinkType",
  "xmlBase",
  "xmlLang",
  "xmlns",
  "xmlnsXlink",
  "xmlSpace",
  "y1",
  "y2",
  "y",
  "yChannelSelector",
  "z",
  "zoomAndPan",
  "ref",
  "key",
  "angle"
], ih = ["points", "pathLength"], bl = {
  svg: N5,
  polygon: ih,
  polyline: ih
}, Qd = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"], Oi = function(t, r) {
  if (!t || typeof t == "function" || typeof t == "boolean")
    return null;
  var n = t;
  if (/* @__PURE__ */ ht(t) && (n = t.props), !Mn(n))
    return null;
  var a = {};
  return Object.keys(n).forEach(function(i) {
    Qd.includes(i) && (a[i] = r || function(o) {
      return n[i](n, o);
    });
  }), a;
}, k5 = function(t, r, n) {
  return function(a) {
    return t(r, n, a), null;
  };
}, Nr = function(t, r, n) {
  if (!Mn(t) || _f(t) !== "object")
    return null;
  var a = null;
  return Object.keys(t).forEach(function(i) {
    var o = t[i];
    Qd.includes(i) && typeof o == "function" && (a || (a = {}), a[i] = k5(o, r, n));
  }), a;
}, M5 = ["children"], I5 = ["children"];
function oh(e, t) {
  if (e == null) return {};
  var r = $5(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function $5(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function xf(e) {
  "@babel/helpers - typeof";
  return xf = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, xf(e);
}
var sh = {
  click: "onClick",
  mousedown: "onMouseDown",
  mouseup: "onMouseUp",
  mouseover: "onMouseOver",
  mousemove: "onMouseMove",
  mouseout: "onMouseOut",
  mouseenter: "onMouseEnter",
  mouseleave: "onMouseLeave",
  touchcancel: "onTouchCancel",
  touchend: "onTouchEnd",
  touchmove: "onTouchMove",
  touchstart: "onTouchStart",
  contextmenu: "onContextMenu",
  dblclick: "onDoubleClick"
}, Rt = function(t) {
  return typeof t == "string" ? t : t ? t.displayName || t.name || "Component" : "";
}, lh = null, vl = null, ep = function e(t) {
  if (t === lh && Array.isArray(vl))
    return vl;
  var r = [];
  return or.forEach(t, function(n) {
    re(n) || (T5.isFragment(n) ? r = r.concat(e(n.props.children)) : r.push(n));
  }), vl = r, lh = t, r;
};
function ct(e, t) {
  var r = [], n = [];
  return Array.isArray(t) ? n = t.map(function(a) {
    return Rt(a);
  }) : n = [Rt(t)], ep(e).forEach(function(a) {
    var i = nt(a, "type.displayName") || nt(a, "type.name");
    n.indexOf(i) !== -1 && r.push(a);
  }), r;
}
function tt(e, t) {
  var r = ct(e, t);
  return r && r[0];
}
var ch = function(t) {
  if (!t || !t.props)
    return !1;
  var r = t.props, n = r.width, a = r.height;
  return !(!z(n) || n <= 0 || !z(a) || a <= 0);
}, D5 = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"], R5 = function(t) {
  return t && t.type && Ya(t.type) && D5.indexOf(t.type) >= 0;
}, L5 = function(t) {
  return t && xf(t) === "object" && "clipDot" in t;
}, q5 = function(t, r, n, a) {
  var i, o = (i = bl?.[a]) !== null && i !== void 0 ? i : [];
  return r.startsWith("data-") || !Y(t) && (a && o.includes(r) || j5.includes(r)) || n && Qd.includes(r);
}, G = function(t, r, n) {
  if (!t || typeof t == "function" || typeof t == "boolean")
    return null;
  var a = t;
  if (/* @__PURE__ */ ht(t) && (a = t.props), !Mn(a))
    return null;
  var i = {};
  return Object.keys(a).forEach(function(o) {
    var s;
    q5((s = a) === null || s === void 0 ? void 0 : s[o], o, r, n) && (i[o] = a[o]);
  }), i;
}, Sf = function e(t, r) {
  if (t === r)
    return !0;
  var n = or.count(t);
  if (n !== or.count(r))
    return !1;
  if (n === 0)
    return !0;
  if (n === 1)
    return uh(Array.isArray(t) ? t[0] : t, Array.isArray(r) ? r[0] : r);
  for (var a = 0; a < n; a++) {
    var i = t[a], o = r[a];
    if (Array.isArray(i) || Array.isArray(o)) {
      if (!e(i, o))
        return !1;
    } else if (!uh(i, o))
      return !1;
  }
  return !0;
}, uh = function(t, r) {
  if (re(t) && re(r))
    return !0;
  if (!re(t) && !re(r)) {
    var n = t.props || {}, a = n.children, i = oh(n, M5), o = r.props || {}, s = o.children, l = oh(o, I5);
    return a && s ? en(i, l) && Sf(a, s) : !a && !s ? en(i, l) : !1;
  }
  return !1;
}, fh = function(t, r) {
  var n = [], a = {};
  return ep(t).forEach(function(i, o) {
    if (R5(i))
      n.push(i);
    else if (i) {
      var s = Rt(i.type), l = r[s] || {}, c = l.handler, u = l.once;
      if (c && (!u || !a[s])) {
        var f = c(i, s, o);
        n.push(f), a[s] = !0;
      }
    }
  }), n;
}, F5 = function(t) {
  var r = t && t.type;
  return r && sh[r] ? sh[r] : null;
}, z5 = function(t, r) {
  return ep(r).indexOf(t);
}, K5 = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];
function Af() {
  return Af = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Af.apply(this, arguments);
}
function W5(e, t) {
  if (e == null) return {};
  var r = U5(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function U5(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Tf(e) {
  var t = e.children, r = e.width, n = e.height, a = e.viewBox, i = e.className, o = e.style, s = e.title, l = e.desc, c = W5(e, K5), u = a || {
    width: r,
    height: n,
    x: 0,
    y: 0
  }, f = ie("recharts-surface", i);
  return /* @__PURE__ */ E.createElement("svg", Af({}, G(c, !0, "svg"), {
    className: f,
    width: r,
    height: n,
    style: o,
    viewBox: "".concat(u.x, " ").concat(u.y, " ").concat(u.width, " ").concat(u.height)
  }), /* @__PURE__ */ E.createElement("title", null, s), /* @__PURE__ */ E.createElement("desc", null, l), t);
}
var H5 = ["children", "className"];
function wf() {
  return wf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, wf.apply(this, arguments);
}
function G5(e, t) {
  if (e == null) return {};
  var r = V5(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function V5(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var se = /* @__PURE__ */ E.forwardRef(function(e, t) {
  var r = e.children, n = e.className, a = G5(e, H5), i = ie("recharts-layer", n);
  return /* @__PURE__ */ E.createElement("g", wf({
    className: i
  }, G(a, !0), {
    ref: t
  }), r);
}), bt = function(t, r) {
  for (var n = arguments.length, a = new Array(n > 2 ? n - 2 : 0), i = 2; i < n; i++)
    a[i - 2] = arguments[i];
}, ml, dh;
function X5() {
  if (dh) return ml;
  dh = 1;
  function e(t, r, n) {
    var a = -1, i = t.length;
    r < 0 && (r = -r > i ? 0 : i + r), n = n > i ? i : n, n < 0 && (n += i), i = r > n ? 0 : n - r >>> 0, r >>>= 0;
    for (var o = Array(i); ++a < i; )
      o[a] = t[a + r];
    return o;
  }
  return ml = e, ml;
}
var yl, ph;
function Y5() {
  if (ph) return yl;
  ph = 1;
  var e = X5();
  function t(r, n, a) {
    var i = r.length;
    return a = a === void 0 ? i : a, !n && a >= i ? r : e(r, n, a);
  }
  return yl = t, yl;
}
var _l, gh;
function my() {
  if (gh) return _l;
  gh = 1;
  var e = "\\ud800-\\udfff", t = "\\u0300-\\u036f", r = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = t + r + n, i = "\\ufe0e\\ufe0f", o = "\\u200d", s = RegExp("[" + o + e + a + i + "]");
  function l(c) {
    return s.test(c);
  }
  return _l = l, _l;
}
var xl, hh;
function J5() {
  if (hh) return xl;
  hh = 1;
  function e(t) {
    return t.split("");
  }
  return xl = e, xl;
}
var Sl, bh;
function Z5() {
  if (bh) return Sl;
  bh = 1;
  var e = "\\ud800-\\udfff", t = "\\u0300-\\u036f", r = "\\ufe20-\\ufe2f", n = "\\u20d0-\\u20ff", a = t + r + n, i = "\\ufe0e\\ufe0f", o = "[" + e + "]", s = "[" + a + "]", l = "\\ud83c[\\udffb-\\udfff]", c = "(?:" + s + "|" + l + ")", u = "[^" + e + "]", f = "(?:\\ud83c[\\udde6-\\uddff]){2}", p = "[\\ud800-\\udbff][\\udc00-\\udfff]", b = "\\u200d", m = c + "?", v = "[" + i + "]?", g = "(?:" + b + "(?:" + [u, f, p].join("|") + ")" + v + m + ")*", _ = v + m + g, x = "(?:" + [u + s + "?", s, f, p, o].join("|") + ")", A = RegExp(l + "(?=" + l + ")|" + x + _, "g");
  function w(y) {
    return y.match(A) || [];
  }
  return Sl = w, Sl;
}
var Al, vh;
function Q5() {
  if (vh) return Al;
  vh = 1;
  var e = J5(), t = my(), r = Z5();
  function n(a) {
    return t(a) ? r(a) : e(a);
  }
  return Al = n, Al;
}
var Tl, mh;
function e4() {
  if (mh) return Tl;
  mh = 1;
  var e = Y5(), t = my(), r = Q5(), n = gy();
  function a(i) {
    return function(o) {
      o = n(o);
      var s = t(o) ? r(o) : void 0, l = s ? s[0] : o.charAt(0), c = s ? e(s, 1).join("") : o.slice(1);
      return l[i]() + c;
    };
  }
  return Tl = a, Tl;
}
var wl, yh;
function t4() {
  if (yh) return wl;
  yh = 1;
  var e = e4(), t = e("toUpperCase");
  return wl = t, wl;
}
var r4 = t4();
const jo = /* @__PURE__ */ ge(r4);
function ve(e) {
  return function() {
    return e;
  };
}
const yy = Math.cos, Pi = Math.sin, mt = Math.sqrt, Bi = Math.PI, ko = 2 * Bi, Of = Math.PI, Pf = 2 * Of, _r = 1e-6, n4 = Pf - _r;
function _y(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t)
    this._ += arguments[t] + e[t];
}
function a4(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return _y;
  const r = 10 ** t;
  return function(n) {
    this._ += n[0];
    for (let a = 1, i = n.length; a < i; ++a)
      this._ += Math.round(arguments[a] * r) / r + n[a];
  };
}
class i4 {
  constructor(t) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null, this._ = "", this._append = t == null ? _y : a4(t);
  }
  moveTo(t, r) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}`;
  }
  closePath() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${this._x1 = +t},${this._y1 = +r}`;
  }
  quadraticCurveTo(t, r, n, a) {
    this._append`Q${+t},${+r},${this._x1 = +n},${this._y1 = +a}`;
  }
  bezierCurveTo(t, r, n, a, i, o) {
    this._append`C${+t},${+r},${+n},${+a},${this._x1 = +i},${this._y1 = +o}`;
  }
  arcTo(t, r, n, a, i) {
    if (t = +t, r = +r, n = +n, a = +a, i = +i, i < 0) throw new Error(`negative radius: ${i}`);
    let o = this._x1, s = this._y1, l = n - t, c = a - r, u = o - t, f = s - r, p = u * u + f * f;
    if (this._x1 === null)
      this._append`M${this._x1 = t},${this._y1 = r}`;
    else if (p > _r) if (!(Math.abs(f * l - c * u) > _r) || !i)
      this._append`L${this._x1 = t},${this._y1 = r}`;
    else {
      let b = n - o, m = a - s, v = l * l + c * c, g = b * b + m * m, _ = Math.sqrt(v), x = Math.sqrt(p), A = i * Math.tan((Of - Math.acos((v + p - g) / (2 * _ * x))) / 2), w = A / x, y = A / _;
      Math.abs(w - 1) > _r && this._append`L${t + w * u},${r + w * f}`, this._append`A${i},${i},0,0,${+(f * b > u * m)},${this._x1 = t + y * l},${this._y1 = r + y * c}`;
    }
  }
  arc(t, r, n, a, i, o) {
    if (t = +t, r = +r, n = +n, o = !!o, n < 0) throw new Error(`negative radius: ${n}`);
    let s = n * Math.cos(a), l = n * Math.sin(a), c = t + s, u = r + l, f = 1 ^ o, p = o ? a - i : i - a;
    this._x1 === null ? this._append`M${c},${u}` : (Math.abs(this._x1 - c) > _r || Math.abs(this._y1 - u) > _r) && this._append`L${c},${u}`, n && (p < 0 && (p = p % Pf + Pf), p > n4 ? this._append`A${n},${n},0,1,${f},${t - s},${r - l}A${n},${n},0,1,${f},${this._x1 = c},${this._y1 = u}` : p > _r && this._append`A${n},${n},0,${+(p >= Of)},${f},${this._x1 = t + n * Math.cos(i)},${this._y1 = r + n * Math.sin(i)}`);
  }
  rect(t, r, n, a) {
    this._append`M${this._x0 = this._x1 = +t},${this._y0 = this._y1 = +r}h${n = +n}v${+a}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function tp(e) {
  let t = 3;
  return e.digits = function(r) {
    if (!arguments.length) return t;
    if (r == null)
      t = null;
    else {
      const n = Math.floor(r);
      if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
      t = n;
    }
    return e;
  }, () => new i4(t);
}
function rp(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function xy(e) {
  this._context = e;
}
xy.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(e, t);
        break;
    }
  }
};
function Mo(e) {
  return new xy(e);
}
function Sy(e) {
  return e[0];
}
function Ay(e) {
  return e[1];
}
function Ty(e, t) {
  var r = ve(!0), n = null, a = Mo, i = null, o = tp(s);
  e = typeof e == "function" ? e : e === void 0 ? Sy : ve(e), t = typeof t == "function" ? t : t === void 0 ? Ay : ve(t);
  function s(l) {
    var c, u = (l = rp(l)).length, f, p = !1, b;
    for (n == null && (i = a(b = o())), c = 0; c <= u; ++c)
      !(c < u && r(f = l[c], c, l)) === p && ((p = !p) ? i.lineStart() : i.lineEnd()), p && i.point(+e(f, c, l), +t(f, c, l));
    if (b) return i = null, b + "" || null;
  }
  return s.x = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : ve(+l), s) : e;
  }, s.y = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : ve(+l), s) : t;
  }, s.defined = function(l) {
    return arguments.length ? (r = typeof l == "function" ? l : ve(!!l), s) : r;
  }, s.curve = function(l) {
    return arguments.length ? (a = l, n != null && (i = a(n)), s) : a;
  }, s.context = function(l) {
    return arguments.length ? (l == null ? n = i = null : i = a(n = l), s) : n;
  }, s;
}
function si(e, t, r) {
  var n = null, a = ve(!0), i = null, o = Mo, s = null, l = tp(c);
  e = typeof e == "function" ? e : e === void 0 ? Sy : ve(+e), t = typeof t == "function" ? t : ve(t === void 0 ? 0 : +t), r = typeof r == "function" ? r : r === void 0 ? Ay : ve(+r);
  function c(f) {
    var p, b, m, v = (f = rp(f)).length, g, _ = !1, x, A = new Array(v), w = new Array(v);
    for (i == null && (s = o(x = l())), p = 0; p <= v; ++p) {
      if (!(p < v && a(g = f[p], p, f)) === _)
        if (_ = !_)
          b = p, s.areaStart(), s.lineStart();
        else {
          for (s.lineEnd(), s.lineStart(), m = p - 1; m >= b; --m)
            s.point(A[m], w[m]);
          s.lineEnd(), s.areaEnd();
        }
      _ && (A[p] = +e(g, p, f), w[p] = +t(g, p, f), s.point(n ? +n(g, p, f) : A[p], r ? +r(g, p, f) : w[p]));
    }
    if (x) return s = null, x + "" || null;
  }
  function u() {
    return Ty().defined(a).curve(o).context(i);
  }
  return c.x = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : ve(+f), n = null, c) : e;
  }, c.x0 = function(f) {
    return arguments.length ? (e = typeof f == "function" ? f : ve(+f), c) : e;
  }, c.x1 = function(f) {
    return arguments.length ? (n = f == null ? null : typeof f == "function" ? f : ve(+f), c) : n;
  }, c.y = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : ve(+f), r = null, c) : t;
  }, c.y0 = function(f) {
    return arguments.length ? (t = typeof f == "function" ? f : ve(+f), c) : t;
  }, c.y1 = function(f) {
    return arguments.length ? (r = f == null ? null : typeof f == "function" ? f : ve(+f), c) : r;
  }, c.lineX0 = c.lineY0 = function() {
    return u().x(e).y(t);
  }, c.lineY1 = function() {
    return u().x(e).y(r);
  }, c.lineX1 = function() {
    return u().x(n).y(t);
  }, c.defined = function(f) {
    return arguments.length ? (a = typeof f == "function" ? f : ve(!!f), c) : a;
  }, c.curve = function(f) {
    return arguments.length ? (o = f, i != null && (s = o(i)), c) : o;
  }, c.context = function(f) {
    return arguments.length ? (f == null ? i = s = null : s = o(i = f), c) : i;
  }, c;
}
class wy {
  constructor(t, r) {
    this._context = t, this._x = r;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }
  point(t, r) {
    switch (t = +t, r = +r, this._point) {
      case 0: {
        this._point = 1, this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r);
        break;
      }
      case 1:
        this._point = 2;
      // falls through
      default: {
        this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + t) / 2, this._y0, this._x0, r, t, r) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + r) / 2, t, this._y0, t, r);
        break;
      }
    }
    this._x0 = t, this._y0 = r;
  }
}
function o4(e) {
  return new wy(e, !0);
}
function s4(e) {
  return new wy(e, !1);
}
const np = {
  draw(e, t) {
    const r = mt(t / Bi);
    e.moveTo(r, 0), e.arc(0, 0, r, 0, ko);
  }
}, l4 = {
  draw(e, t) {
    const r = mt(t / 5) / 2;
    e.moveTo(-3 * r, -r), e.lineTo(-r, -r), e.lineTo(-r, -3 * r), e.lineTo(r, -3 * r), e.lineTo(r, -r), e.lineTo(3 * r, -r), e.lineTo(3 * r, r), e.lineTo(r, r), e.lineTo(r, 3 * r), e.lineTo(-r, 3 * r), e.lineTo(-r, r), e.lineTo(-3 * r, r), e.closePath();
  }
}, Oy = mt(1 / 3), c4 = Oy * 2, u4 = {
  draw(e, t) {
    const r = mt(t / c4), n = r * Oy;
    e.moveTo(0, -r), e.lineTo(n, 0), e.lineTo(0, r), e.lineTo(-n, 0), e.closePath();
  }
}, f4 = {
  draw(e, t) {
    const r = mt(t), n = -r / 2;
    e.rect(n, n, r, r);
  }
}, d4 = 0.8908130915292852, Py = Pi(Bi / 10) / Pi(7 * Bi / 10), p4 = Pi(ko / 10) * Py, g4 = -yy(ko / 10) * Py, h4 = {
  draw(e, t) {
    const r = mt(t * d4), n = p4 * r, a = g4 * r;
    e.moveTo(0, -r), e.lineTo(n, a);
    for (let i = 1; i < 5; ++i) {
      const o = ko * i / 5, s = yy(o), l = Pi(o);
      e.lineTo(l * r, -s * r), e.lineTo(s * n - l * a, l * n + s * a);
    }
    e.closePath();
  }
}, Ol = mt(3), b4 = {
  draw(e, t) {
    const r = -mt(t / (Ol * 3));
    e.moveTo(0, r * 2), e.lineTo(-Ol * r, -r), e.lineTo(Ol * r, -r), e.closePath();
  }
}, at = -0.5, it = mt(3) / 2, Bf = 1 / mt(12), v4 = (Bf / 2 + 1) * 3, m4 = {
  draw(e, t) {
    const r = mt(t / v4), n = r / 2, a = r * Bf, i = n, o = r * Bf + r, s = -i, l = o;
    e.moveTo(n, a), e.lineTo(i, o), e.lineTo(s, l), e.lineTo(at * n - it * a, it * n + at * a), e.lineTo(at * i - it * o, it * i + at * o), e.lineTo(at * s - it * l, it * s + at * l), e.lineTo(at * n + it * a, at * a - it * n), e.lineTo(at * i + it * o, at * o - it * i), e.lineTo(at * s + it * l, at * l - it * s), e.closePath();
  }
};
function y4(e, t) {
  let r = null, n = tp(a);
  e = typeof e == "function" ? e : ve(e || np), t = typeof t == "function" ? t : ve(t === void 0 ? 64 : +t);
  function a() {
    let i;
    if (r || (r = i = n()), e.apply(this, arguments).draw(r, +t.apply(this, arguments)), i) return r = null, i + "" || null;
  }
  return a.type = function(i) {
    return arguments.length ? (e = typeof i == "function" ? i : ve(i), a) : e;
  }, a.size = function(i) {
    return arguments.length ? (t = typeof i == "function" ? i : ve(+i), a) : t;
  }, a.context = function(i) {
    return arguments.length ? (r = i ?? null, a) : r;
  }, a;
}
function Ei() {
}
function Ci(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6
  );
}
function By(e) {
  this._context = e;
}
By.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        Ci(this, this._x1, this._y1);
      // falls through
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      // falls through
      default:
        Ci(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function _4(e) {
  return new By(e);
}
function Ey(e) {
  this._context = e;
}
Ey.prototype = {
  areaStart: Ei,
  areaEnd: Ei,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x2, this._y2), this._context.closePath();
        break;
      }
      case 2: {
        this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
        break;
      }
    }
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._x2 = e, this._y2 = t;
        break;
      case 1:
        this._point = 2, this._x3 = e, this._y3 = t;
        break;
      case 2:
        this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
        break;
      default:
        Ci(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function x4(e) {
  return new Ey(e);
}
function Cy(e) {
  this._context = e;
}
Cy.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
  },
  lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6, n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        Ci(this, e, t);
        break;
    }
    this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
  }
};
function S4(e) {
  return new Cy(e);
}
function Ny(e) {
  this._context = e;
}
Ny.prototype = {
  areaStart: Ei,
  areaEnd: Ei,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._point && this._context.closePath();
  },
  point: function(e, t) {
    e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
  }
};
function A4(e) {
  return new Ny(e);
}
function _h(e) {
  return e < 0 ? -1 : 1;
}
function xh(e, t, r) {
  var n = e._x1 - e._x0, a = t - e._x1, i = (e._y1 - e._y0) / (n || a < 0 && -0), o = (r - e._y1) / (a || n < 0 && -0), s = (i * a + o * n) / (n + a);
  return (_h(i) + _h(o)) * Math.min(Math.abs(i), Math.abs(o), 0.5 * Math.abs(s)) || 0;
}
function Sh(e, t) {
  var r = e._x1 - e._x0;
  return r ? (3 * (e._y1 - e._y0) / r - t) / 2 : t;
}
function Pl(e, t, r) {
  var n = e._x0, a = e._y0, i = e._x1, o = e._y1, s = (i - n) / 3;
  e._context.bezierCurveTo(n + s, a + s * t, i - s, o - s * r, i, o);
}
function Ni(e) {
  this._context = e;
}
Ni.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Pl(this, this._t0, Sh(this, this._t0));
        break;
    }
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  },
  point: function(e, t) {
    var r = NaN;
    if (e = +e, t = +t, !(e === this._x1 && t === this._y1)) {
      switch (this._point) {
        case 0:
          this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          this._point = 3, Pl(this, Sh(this, r = xh(this, e, t)), r);
          break;
        default:
          Pl(this, this._t0, r = xh(this, e, t));
          break;
      }
      this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = r;
    }
  }
};
function jy(e) {
  this._context = new ky(e);
}
(jy.prototype = Object.create(Ni.prototype)).point = function(e, t) {
  Ni.prototype.point.call(this, t, e);
};
function ky(e) {
  this._context = e;
}
ky.prototype = {
  moveTo: function(e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function() {
    this._context.closePath();
  },
  lineTo: function(e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function(e, t, r, n, a, i) {
    this._context.bezierCurveTo(t, e, n, r, i, a);
  }
};
function T4(e) {
  return new Ni(e);
}
function w4(e) {
  return new jy(e);
}
function My(e) {
  this._context = e;
}
My.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = [], this._y = [];
  },
  lineEnd: function() {
    var e = this._x, t = this._y, r = e.length;
    if (r)
      if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), r === 2)
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = Ah(e), a = Ah(t), i = 0, o = 1; o < r; ++i, ++o)
          this._context.bezierCurveTo(n[0][i], a[0][i], n[1][i], a[1][i], e[o], t[o]);
    (this._line || this._line !== 0 && r === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
  },
  point: function(e, t) {
    this._x.push(+e), this._y.push(+t);
  }
};
function Ah(e) {
  var t, r = e.length - 1, n, a = new Array(r), i = new Array(r), o = new Array(r);
  for (a[0] = 0, i[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t) a[t] = 1, i[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
  for (a[r - 1] = 2, i[r - 1] = 7, o[r - 1] = 8 * e[r - 1] + e[r], t = 1; t < r; ++t) n = a[t] / i[t - 1], i[t] -= n, o[t] -= n * o[t - 1];
  for (a[r - 1] = o[r - 1] / i[r - 1], t = r - 2; t >= 0; --t) a[t] = (o[t] - a[t + 1]) / i[t];
  for (i[r - 1] = (e[r] + a[r - 1]) / 2, t = 0; t < r - 1; ++t) i[t] = 2 * e[t + 1] - a[t + 1];
  return [a, i];
}
function O4(e) {
  return new My(e);
}
function Io(e, t) {
  this._context = e, this._t = t;
}
Io.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN, this._point = 0;
  },
  lineEnd: function() {
    0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
  },
  point: function(e, t) {
    switch (e = +e, t = +t, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0)
          this._context.lineTo(this._x, t), this._context.lineTo(e, t);
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          this._context.lineTo(r, this._y), this._context.lineTo(r, t);
        }
        break;
      }
    }
    this._x = e, this._y = t;
  }
};
function P4(e) {
  return new Io(e, 0.5);
}
function B4(e) {
  return new Io(e, 0);
}
function E4(e) {
  return new Io(e, 1);
}
function on(e, t) {
  if ((o = e.length) > 1)
    for (var r = 1, n, a, i = e[t[0]], o, s = i.length; r < o; ++r)
      for (a = i, i = e[t[r]], n = 0; n < s; ++n)
        i[n][1] += i[n][0] = isNaN(a[n][1]) ? a[n][0] : a[n][1];
}
function Ef(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function C4(e, t) {
  return e[t];
}
function N4(e) {
  const t = [];
  return t.key = e, t;
}
function j4() {
  var e = ve([]), t = Ef, r = on, n = C4;
  function a(i) {
    var o = Array.from(e.apply(this, arguments), N4), s, l = o.length, c = -1, u;
    for (const f of i)
      for (s = 0, ++c; s < l; ++s)
        (o[s][c] = [0, +n(f, o[s].key, c, i)]).data = f;
    for (s = 0, u = rp(t(o)); s < l; ++s)
      o[u[s]].index = s;
    return r(o, u), o;
  }
  return a.keys = function(i) {
    return arguments.length ? (e = typeof i == "function" ? i : ve(Array.from(i)), a) : e;
  }, a.value = function(i) {
    return arguments.length ? (n = typeof i == "function" ? i : ve(+i), a) : n;
  }, a.order = function(i) {
    return arguments.length ? (t = i == null ? Ef : typeof i == "function" ? i : ve(Array.from(i)), a) : t;
  }, a.offset = function(i) {
    return arguments.length ? (r = i ?? on, a) : r;
  }, a;
}
function k4(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, a = 0, i = e[0].length, o; a < i; ++a) {
      for (o = r = 0; r < n; ++r) o += e[r][a][1] || 0;
      if (o) for (r = 0; r < n; ++r) e[r][a][1] /= o;
    }
    on(e, t);
  }
}
function M4(e, t) {
  if ((a = e.length) > 0) {
    for (var r = 0, n = e[t[0]], a, i = n.length; r < i; ++r) {
      for (var o = 0, s = 0; o < a; ++o) s += e[o][r][1] || 0;
      n[r][1] += n[r][0] = -s / 2;
    }
    on(e, t);
  }
}
function I4(e, t) {
  if (!(!((o = e.length) > 0) || !((i = (a = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, a, i, o; n < i; ++n) {
      for (var s = 0, l = 0, c = 0; s < o; ++s) {
        for (var u = e[t[s]], f = u[n][1] || 0, p = u[n - 1][1] || 0, b = (f - p) / 2, m = 0; m < s; ++m) {
          var v = e[t[m]], g = v[n][1] || 0, _ = v[n - 1][1] || 0;
          b += g - _;
        }
        l += f, c += b * f;
      }
      a[n - 1][1] += a[n - 1][0] = r, l && (r -= c / l);
    }
    a[n - 1][1] += a[n - 1][0] = r, on(e, t);
  }
}
function fa(e) {
  "@babel/helpers - typeof";
  return fa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, fa(e);
}
var $4 = ["type", "size", "sizeType"];
function Cf() {
  return Cf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Cf.apply(this, arguments);
}
function Th(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function wh(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Th(Object(r), !0).forEach(function(n) {
      D4(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Th(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function D4(e, t, r) {
  return t = R4(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function R4(e) {
  var t = L4(e, "string");
  return fa(t) == "symbol" ? t : t + "";
}
function L4(e, t) {
  if (fa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (fa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function q4(e, t) {
  if (e == null) return {};
  var r = F4(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function F4(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var Iy = {
  symbolCircle: np,
  symbolCross: l4,
  symbolDiamond: u4,
  symbolSquare: f4,
  symbolStar: h4,
  symbolTriangle: b4,
  symbolWye: m4
}, z4 = Math.PI / 180, K4 = function(t) {
  var r = "symbol".concat(jo(t));
  return Iy[r] || np;
}, W4 = function(t, r, n) {
  if (r === "area")
    return t;
  switch (n) {
    case "cross":
      return 5 * t * t / 9;
    case "diamond":
      return 0.5 * t * t / Math.sqrt(3);
    case "square":
      return t * t;
    case "star": {
      var a = 18 * z4;
      return 1.25 * t * t * (Math.tan(a) - Math.tan(a * 2) * Math.pow(Math.tan(a), 2));
    }
    case "triangle":
      return Math.sqrt(3) * t * t / 4;
    case "wye":
      return (21 - 10 * Math.sqrt(3)) * t * t / 8;
    default:
      return Math.PI * t * t / 4;
  }
}, U4 = function(t, r) {
  Iy["symbol".concat(jo(t))] = r;
}, ap = function(t) {
  var r = t.type, n = r === void 0 ? "circle" : r, a = t.size, i = a === void 0 ? 64 : a, o = t.sizeType, s = o === void 0 ? "area" : o, l = q4(t, $4), c = wh(wh({}, l), {}, {
    type: n,
    size: i,
    sizeType: s
  }), u = function() {
    var g = K4(n), _ = y4().type(g).size(W4(i, s, n));
    return _();
  }, f = c.className, p = c.cx, b = c.cy, m = G(c, !0);
  return p === +p && b === +b && i === +i ? /* @__PURE__ */ E.createElement("path", Cf({}, m, {
    className: ie("recharts-symbols", f),
    transform: "translate(".concat(p, ", ").concat(b, ")"),
    d: u()
  })) : null;
};
ap.registerSymbol = U4;
function sn(e) {
  "@babel/helpers - typeof";
  return sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, sn(e);
}
function Nf() {
  return Nf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Nf.apply(this, arguments);
}
function Oh(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function H4(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Oh(Object(r), !0).forEach(function(n) {
      da(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Oh(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function G4(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function V4(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, Dy(n.key), n);
  }
}
function X4(e, t, r) {
  return t && V4(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Y4(e, t, r) {
  return t = ji(t), J4(e, $y() ? Reflect.construct(t, r || [], ji(e).constructor) : t.apply(e, r));
}
function J4(e, t) {
  if (t && (sn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return Z4(e);
}
function Z4(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function $y() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return ($y = function() {
    return !!e;
  })();
}
function ji(e) {
  return ji = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ji(e);
}
function Q4(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && jf(e, t);
}
function jf(e, t) {
  return jf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, jf(e, t);
}
function da(e, t, r) {
  return t = Dy(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Dy(e) {
  var t = e7(e, "string");
  return sn(t) == "symbol" ? t : t + "";
}
function e7(e, t) {
  if (sn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (sn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ot = 32, ip = /* @__PURE__ */ (function(e) {
  function t() {
    return G4(this, t), Y4(this, t, arguments);
  }
  return Q4(t, e), X4(t, [{
    key: "renderIcon",
    value: (
      /**
       * Render the path of icon
       * @param {Object} data Data of each legend item
       * @return {String} Path element
       */
      function(n) {
        var a = this.props.inactiveColor, i = ot / 2, o = ot / 6, s = ot / 3, l = n.inactive ? a : n.color;
        if (n.type === "plainline")
          return /* @__PURE__ */ E.createElement("line", {
            strokeWidth: 4,
            fill: "none",
            stroke: l,
            strokeDasharray: n.payload.strokeDasharray,
            x1: 0,
            y1: i,
            x2: ot,
            y2: i,
            className: "recharts-legend-icon"
          });
        if (n.type === "line")
          return /* @__PURE__ */ E.createElement("path", {
            strokeWidth: 4,
            fill: "none",
            stroke: l,
            d: "M0,".concat(i, "h").concat(s, `
            A`).concat(o, ",").concat(o, ",0,1,1,").concat(2 * s, ",").concat(i, `
            H`).concat(ot, "M").concat(2 * s, ",").concat(i, `
            A`).concat(o, ",").concat(o, ",0,1,1,").concat(s, ",").concat(i),
            className: "recharts-legend-icon"
          });
        if (n.type === "rect")
          return /* @__PURE__ */ E.createElement("path", {
            stroke: "none",
            fill: l,
            d: "M0,".concat(ot / 8, "h").concat(ot, "v").concat(ot * 3 / 4, "h").concat(-ot, "z"),
            className: "recharts-legend-icon"
          });
        if (/* @__PURE__ */ E.isValidElement(n.legendIcon)) {
          var c = H4({}, n);
          return delete c.legendIcon, /* @__PURE__ */ E.cloneElement(n.legendIcon, c);
        }
        return /* @__PURE__ */ E.createElement(ap, {
          fill: l,
          cx: i,
          cy: i,
          size: ot,
          sizeType: "diameter",
          type: n.type
        });
      }
    )
    /**
     * Draw items of legend
     * @return {ReactElement} Items
     */
  }, {
    key: "renderItems",
    value: function() {
      var n = this, a = this.props, i = a.payload, o = a.iconSize, s = a.layout, l = a.formatter, c = a.inactiveColor, u = {
        x: 0,
        y: 0,
        width: ot,
        height: ot
      }, f = {
        display: s === "horizontal" ? "inline-block" : "block",
        marginRight: 10
      }, p = {
        display: "inline-block",
        verticalAlign: "middle",
        marginRight: 4
      };
      return i.map(function(b, m) {
        var v = b.formatter || l, g = ie(da(da({
          "recharts-legend-item": !0
        }, "legend-item-".concat(m), !0), "inactive", b.inactive));
        if (b.type === "none")
          return null;
        var _ = Y(b.value) ? null : b.value;
        bt(
          !Y(b.value),
          `The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`
          // eslint-disable-line max-len
        );
        var x = b.inactive ? c : b.color;
        return /* @__PURE__ */ E.createElement("li", Nf({
          className: g,
          style: f,
          key: "legend-item-".concat(m)
        }, Nr(n.props, b, m)), /* @__PURE__ */ E.createElement(Tf, {
          width: o,
          height: o,
          viewBox: u,
          style: p
        }, n.renderIcon(b)), /* @__PURE__ */ E.createElement("span", {
          className: "recharts-legend-item-text",
          style: {
            color: x
          }
        }, v ? v(_, b, m) : _));
      });
    }
  }, {
    key: "render",
    value: function() {
      var n = this.props, a = n.payload, i = n.layout, o = n.align;
      if (!a || !a.length)
        return null;
      var s = {
        padding: 0,
        margin: 0,
        textAlign: i === "horizontal" ? o : "left"
      };
      return /* @__PURE__ */ E.createElement("ul", {
        className: "recharts-default-legend",
        style: s
      }, this.renderItems());
    }
  }]);
})(vt);
da(ip, "displayName", "Legend");
da(ip, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "middle",
  inactiveColor: "#ccc"
});
var Bl, Ph;
function t7() {
  if (Ph) return Bl;
  Ph = 1;
  var e = Eo();
  function t() {
    this.__data__ = new e(), this.size = 0;
  }
  return Bl = t, Bl;
}
var El, Bh;
function r7() {
  if (Bh) return El;
  Bh = 1;
  function e(t) {
    var r = this.__data__, n = r.delete(t);
    return this.size = r.size, n;
  }
  return El = e, El;
}
var Cl, Eh;
function n7() {
  if (Eh) return Cl;
  Eh = 1;
  function e(t) {
    return this.__data__.get(t);
  }
  return Cl = e, Cl;
}
var Nl, Ch;
function a7() {
  if (Ch) return Nl;
  Ch = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return Nl = e, Nl;
}
var jl, Nh;
function i7() {
  if (Nh) return jl;
  Nh = 1;
  var e = Eo(), t = Xd(), r = Yd(), n = 200;
  function a(i, o) {
    var s = this.__data__;
    if (s instanceof e) {
      var l = s.__data__;
      if (!t || l.length < n - 1)
        return l.push([i, o]), this.size = ++s.size, this;
      s = this.__data__ = new r(l);
    }
    return s.set(i, o), this.size = s.size, this;
  }
  return jl = a, jl;
}
var kl, jh;
function Ry() {
  if (jh) return kl;
  jh = 1;
  var e = Eo(), t = t7(), r = r7(), n = n7(), a = a7(), i = i7();
  function o(s) {
    var l = this.__data__ = new e(s);
    this.size = l.size;
  }
  return o.prototype.clear = t, o.prototype.delete = r, o.prototype.get = n, o.prototype.has = a, o.prototype.set = i, kl = o, kl;
}
var Ml, kh;
function o7() {
  if (kh) return Ml;
  kh = 1;
  var e = "__lodash_hash_undefined__";
  function t(r) {
    return this.__data__.set(r, e), this;
  }
  return Ml = t, Ml;
}
var Il, Mh;
function s7() {
  if (Mh) return Il;
  Mh = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return Il = e, Il;
}
var $l, Ih;
function Ly() {
  if (Ih) return $l;
  Ih = 1;
  var e = Yd(), t = o7(), r = s7();
  function n(a) {
    var i = -1, o = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++i < o; )
      this.add(a[i]);
  }
  return n.prototype.add = n.prototype.push = t, n.prototype.has = r, $l = n, $l;
}
var Dl, $h;
function qy() {
  if ($h) return Dl;
  $h = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length; ++n < a; )
      if (r(t[n], n, t))
        return !0;
    return !1;
  }
  return Dl = e, Dl;
}
var Rl, Dh;
function Fy() {
  if (Dh) return Rl;
  Dh = 1;
  function e(t, r) {
    return t.has(r);
  }
  return Rl = e, Rl;
}
var Ll, Rh;
function zy() {
  if (Rh) return Ll;
  Rh = 1;
  var e = Ly(), t = qy(), r = Fy(), n = 1, a = 2;
  function i(o, s, l, c, u, f) {
    var p = l & n, b = o.length, m = s.length;
    if (b != m && !(p && m > b))
      return !1;
    var v = f.get(o), g = f.get(s);
    if (v && g)
      return v == s && g == o;
    var _ = -1, x = !0, A = l & a ? new e() : void 0;
    for (f.set(o, s), f.set(s, o); ++_ < b; ) {
      var w = o[_], y = s[_];
      if (c)
        var S = p ? c(y, w, _, s, o, f) : c(w, y, _, o, s, f);
      if (S !== void 0) {
        if (S)
          continue;
        x = !1;
        break;
      }
      if (A) {
        if (!t(s, function(O, T) {
          if (!r(A, T) && (w === O || u(w, O, l, c, f)))
            return A.push(T);
        })) {
          x = !1;
          break;
        }
      } else if (!(w === y || u(w, y, l, c, f))) {
        x = !1;
        break;
      }
    }
    return f.delete(o), f.delete(s), x;
  }
  return Ll = i, Ll;
}
var ql, Lh;
function l7() {
  if (Lh) return ql;
  Lh = 1;
  var e = Ct(), t = e.Uint8Array;
  return ql = t, ql;
}
var Fl, qh;
function c7() {
  if (qh) return Fl;
  qh = 1;
  function e(t) {
    var r = -1, n = Array(t.size);
    return t.forEach(function(a, i) {
      n[++r] = [i, a];
    }), n;
  }
  return Fl = e, Fl;
}
var zl, Fh;
function op() {
  if (Fh) return zl;
  Fh = 1;
  function e(t) {
    var r = -1, n = Array(t.size);
    return t.forEach(function(a) {
      n[++r] = a;
    }), n;
  }
  return zl = e, zl;
}
var Kl, zh;
function u7() {
  if (zh) return Kl;
  zh = 1;
  var e = Xa(), t = l7(), r = Vd(), n = zy(), a = c7(), i = op(), o = 1, s = 2, l = "[object Boolean]", c = "[object Date]", u = "[object Error]", f = "[object Map]", p = "[object Number]", b = "[object RegExp]", m = "[object Set]", v = "[object String]", g = "[object Symbol]", _ = "[object ArrayBuffer]", x = "[object DataView]", A = e ? e.prototype : void 0, w = A ? A.valueOf : void 0;
  function y(S, O, T, C, M, B, N) {
    switch (T) {
      case x:
        if (S.byteLength != O.byteLength || S.byteOffset != O.byteOffset)
          return !1;
        S = S.buffer, O = O.buffer;
      case _:
        return !(S.byteLength != O.byteLength || !B(new t(S), new t(O)));
      case l:
      case c:
      case p:
        return r(+S, +O);
      case u:
        return S.name == O.name && S.message == O.message;
      case b:
      case v:
        return S == O + "";
      case f:
        var j = a;
      case m:
        var $ = C & o;
        if (j || (j = i), S.size != O.size && !$)
          return !1;
        var I = N.get(S);
        if (I)
          return I == O;
        C |= s, N.set(S, O);
        var R = n(j(S), j(O), C, M, B, N);
        return N.delete(S), R;
      case g:
        if (w)
          return w.call(S) == w.call(O);
    }
    return !1;
  }
  return Kl = y, Kl;
}
var Wl, Kh;
function Ky() {
  if (Kh) return Wl;
  Kh = 1;
  function e(t, r) {
    for (var n = -1, a = r.length, i = t.length; ++n < a; )
      t[i + n] = r[n];
    return t;
  }
  return Wl = e, Wl;
}
var Ul, Wh;
function f7() {
  if (Wh) return Ul;
  Wh = 1;
  var e = Ky(), t = Ze();
  function r(n, a, i) {
    var o = a(n);
    return t(n) ? o : e(o, i(n));
  }
  return Ul = r, Ul;
}
var Hl, Uh;
function d7() {
  if (Uh) return Hl;
  Uh = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length, i = 0, o = []; ++n < a; ) {
      var s = t[n];
      r(s, n, t) && (o[i++] = s);
    }
    return o;
  }
  return Hl = e, Hl;
}
var Gl, Hh;
function p7() {
  if (Hh) return Gl;
  Hh = 1;
  function e() {
    return [];
  }
  return Gl = e, Gl;
}
var Vl, Gh;
function g7() {
  if (Gh) return Vl;
  Gh = 1;
  var e = d7(), t = p7(), r = Object.prototype, n = r.propertyIsEnumerable, a = Object.getOwnPropertySymbols, i = a ? function(o) {
    return o == null ? [] : (o = Object(o), e(a(o), function(s) {
      return n.call(o, s);
    }));
  } : t;
  return Vl = i, Vl;
}
var Xl, Vh;
function h7() {
  if (Vh) return Xl;
  Vh = 1;
  function e(t, r) {
    for (var n = -1, a = Array(t); ++n < t; )
      a[n] = r(n);
    return a;
  }
  return Xl = e, Xl;
}
var Yl, Xh;
function b7() {
  if (Xh) return Yl;
  Xh = 1;
  var e = Yt(), t = Jt(), r = "[object Arguments]";
  function n(a) {
    return t(a) && e(a) == r;
  }
  return Yl = n, Yl;
}
var Jl, Yh;
function sp() {
  if (Yh) return Jl;
  Yh = 1;
  var e = b7(), t = Jt(), r = Object.prototype, n = r.hasOwnProperty, a = r.propertyIsEnumerable, i = e(/* @__PURE__ */ (function() {
    return arguments;
  })()) ? e : function(o) {
    return t(o) && n.call(o, "callee") && !a.call(o, "callee");
  };
  return Jl = i, Jl;
}
var ea = { exports: {} }, Zl, Jh;
function v7() {
  if (Jh) return Zl;
  Jh = 1;
  function e() {
    return !1;
  }
  return Zl = e, Zl;
}
ea.exports;
var Zh;
function Wy() {
  return Zh || (Zh = 1, (function(e, t) {
    var r = Ct(), n = v7(), a = t && !t.nodeType && t, i = a && !0 && e && !e.nodeType && e, o = i && i.exports === a, s = o ? r.Buffer : void 0, l = s ? s.isBuffer : void 0, c = l || n;
    e.exports = c;
  })(ea, ea.exports)), ea.exports;
}
var Ql, Qh;
function lp() {
  if (Qh) return Ql;
  Qh = 1;
  var e = 9007199254740991, t = /^(?:0|[1-9]\d*)$/;
  function r(n, a) {
    var i = typeof n;
    return a = a ?? e, !!a && (i == "number" || i != "symbol" && t.test(n)) && n > -1 && n % 1 == 0 && n < a;
  }
  return Ql = r, Ql;
}
var ec, e1;
function cp() {
  if (e1) return ec;
  e1 = 1;
  var e = 9007199254740991;
  function t(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= e;
  }
  return ec = t, ec;
}
var tc, t1;
function m7() {
  if (t1) return tc;
  t1 = 1;
  var e = Yt(), t = cp(), r = Jt(), n = "[object Arguments]", a = "[object Array]", i = "[object Boolean]", o = "[object Date]", s = "[object Error]", l = "[object Function]", c = "[object Map]", u = "[object Number]", f = "[object Object]", p = "[object RegExp]", b = "[object Set]", m = "[object String]", v = "[object WeakMap]", g = "[object ArrayBuffer]", _ = "[object DataView]", x = "[object Float32Array]", A = "[object Float64Array]", w = "[object Int8Array]", y = "[object Int16Array]", S = "[object Int32Array]", O = "[object Uint8Array]", T = "[object Uint8ClampedArray]", C = "[object Uint16Array]", M = "[object Uint32Array]", B = {};
  B[x] = B[A] = B[w] = B[y] = B[S] = B[O] = B[T] = B[C] = B[M] = !0, B[n] = B[a] = B[g] = B[i] = B[_] = B[o] = B[s] = B[l] = B[c] = B[u] = B[f] = B[p] = B[b] = B[m] = B[v] = !1;
  function N(j) {
    return r(j) && t(j.length) && !!B[e(j)];
  }
  return tc = N, tc;
}
var rc, r1;
function Uy() {
  if (r1) return rc;
  r1 = 1;
  function e(t) {
    return function(r) {
      return t(r);
    };
  }
  return rc = e, rc;
}
var ta = { exports: {} };
ta.exports;
var n1;
function y7() {
  return n1 || (n1 = 1, (function(e, t) {
    var r = fy(), n = t && !t.nodeType && t, a = n && !0 && e && !e.nodeType && e, i = a && a.exports === n, o = i && r.process, s = (function() {
      try {
        var l = a && a.require && a.require("util").types;
        return l || o && o.binding && o.binding("util");
      } catch {
      }
    })();
    e.exports = s;
  })(ta, ta.exports)), ta.exports;
}
var nc, a1;
function Hy() {
  if (a1) return nc;
  a1 = 1;
  var e = m7(), t = Uy(), r = y7(), n = r && r.isTypedArray, a = n ? t(n) : e;
  return nc = a, nc;
}
var ac, i1;
function _7() {
  if (i1) return ac;
  i1 = 1;
  var e = h7(), t = sp(), r = Ze(), n = Wy(), a = lp(), i = Hy(), o = Object.prototype, s = o.hasOwnProperty;
  function l(c, u) {
    var f = r(c), p = !f && t(c), b = !f && !p && n(c), m = !f && !p && !b && i(c), v = f || p || b || m, g = v ? e(c.length, String) : [], _ = g.length;
    for (var x in c)
      (u || s.call(c, x)) && !(v && // Safari 9 has enumerable `arguments.length` in strict mode.
      (x == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
      b && (x == "offset" || x == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
      m && (x == "buffer" || x == "byteLength" || x == "byteOffset") || // Skip index properties.
      a(x, _))) && g.push(x);
    return g;
  }
  return ac = l, ac;
}
var ic, o1;
function x7() {
  if (o1) return ic;
  o1 = 1;
  var e = Object.prototype;
  function t(r) {
    var n = r && r.constructor, a = typeof n == "function" && n.prototype || e;
    return r === a;
  }
  return ic = t, ic;
}
var oc, s1;
function Gy() {
  if (s1) return oc;
  s1 = 1;
  function e(t, r) {
    return function(n) {
      return t(r(n));
    };
  }
  return oc = e, oc;
}
var sc, l1;
function S7() {
  if (l1) return sc;
  l1 = 1;
  var e = Gy(), t = e(Object.keys, Object);
  return sc = t, sc;
}
var lc, c1;
function A7() {
  if (c1) return lc;
  c1 = 1;
  var e = x7(), t = S7(), r = Object.prototype, n = r.hasOwnProperty;
  function a(i) {
    if (!e(i))
      return t(i);
    var o = [];
    for (var s in Object(i))
      n.call(i, s) && s != "constructor" && o.push(s);
    return o;
  }
  return lc = a, lc;
}
var cc, u1;
function Ja() {
  if (u1) return cc;
  u1 = 1;
  var e = Gd(), t = cp();
  function r(n) {
    return n != null && t(n.length) && !e(n);
  }
  return cc = r, cc;
}
var uc, f1;
function $o() {
  if (f1) return uc;
  f1 = 1;
  var e = _7(), t = A7(), r = Ja();
  function n(a) {
    return r(a) ? e(a) : t(a);
  }
  return uc = n, uc;
}
var fc, d1;
function T7() {
  if (d1) return fc;
  d1 = 1;
  var e = f7(), t = g7(), r = $o();
  function n(a) {
    return e(a, r, t);
  }
  return fc = n, fc;
}
var dc, p1;
function w7() {
  if (p1) return dc;
  p1 = 1;
  var e = T7(), t = 1, r = Object.prototype, n = r.hasOwnProperty;
  function a(i, o, s, l, c, u) {
    var f = s & t, p = e(i), b = p.length, m = e(o), v = m.length;
    if (b != v && !f)
      return !1;
    for (var g = b; g--; ) {
      var _ = p[g];
      if (!(f ? _ in o : n.call(o, _)))
        return !1;
    }
    var x = u.get(i), A = u.get(o);
    if (x && A)
      return x == o && A == i;
    var w = !0;
    u.set(i, o), u.set(o, i);
    for (var y = f; ++g < b; ) {
      _ = p[g];
      var S = i[_], O = o[_];
      if (l)
        var T = f ? l(O, S, _, o, i, u) : l(S, O, _, i, o, u);
      if (!(T === void 0 ? S === O || c(S, O, s, l, u) : T)) {
        w = !1;
        break;
      }
      y || (y = _ == "constructor");
    }
    if (w && !y) {
      var C = i.constructor, M = o.constructor;
      C != M && "constructor" in i && "constructor" in o && !(typeof C == "function" && C instanceof C && typeof M == "function" && M instanceof M) && (w = !1);
    }
    return u.delete(i), u.delete(o), w;
  }
  return dc = a, dc;
}
var pc, g1;
function O7() {
  if (g1) return pc;
  g1 = 1;
  var e = Rr(), t = Ct(), r = e(t, "DataView");
  return pc = r, pc;
}
var gc, h1;
function P7() {
  if (h1) return gc;
  h1 = 1;
  var e = Rr(), t = Ct(), r = e(t, "Promise");
  return gc = r, gc;
}
var hc, b1;
function Vy() {
  if (b1) return hc;
  b1 = 1;
  var e = Rr(), t = Ct(), r = e(t, "Set");
  return hc = r, hc;
}
var bc, v1;
function B7() {
  if (v1) return bc;
  v1 = 1;
  var e = Rr(), t = Ct(), r = e(t, "WeakMap");
  return bc = r, bc;
}
var vc, m1;
function E7() {
  if (m1) return vc;
  m1 = 1;
  var e = O7(), t = Xd(), r = P7(), n = Vy(), a = B7(), i = Yt(), o = dy(), s = "[object Map]", l = "[object Object]", c = "[object Promise]", u = "[object Set]", f = "[object WeakMap]", p = "[object DataView]", b = o(e), m = o(t), v = o(r), g = o(n), _ = o(a), x = i;
  return (e && x(new e(new ArrayBuffer(1))) != p || t && x(new t()) != s || r && x(r.resolve()) != c || n && x(new n()) != u || a && x(new a()) != f) && (x = function(A) {
    var w = i(A), y = w == l ? A.constructor : void 0, S = y ? o(y) : "";
    if (S)
      switch (S) {
        case b:
          return p;
        case m:
          return s;
        case v:
          return c;
        case g:
          return u;
        case _:
          return f;
      }
    return w;
  }), vc = x, vc;
}
var mc, y1;
function C7() {
  if (y1) return mc;
  y1 = 1;
  var e = Ry(), t = zy(), r = u7(), n = w7(), a = E7(), i = Ze(), o = Wy(), s = Hy(), l = 1, c = "[object Arguments]", u = "[object Array]", f = "[object Object]", p = Object.prototype, b = p.hasOwnProperty;
  function m(v, g, _, x, A, w) {
    var y = i(v), S = i(g), O = y ? u : a(v), T = S ? u : a(g);
    O = O == c ? f : O, T = T == c ? f : T;
    var C = O == f, M = T == f, B = O == T;
    if (B && o(v)) {
      if (!o(g))
        return !1;
      y = !0, C = !1;
    }
    if (B && !C)
      return w || (w = new e()), y || s(v) ? t(v, g, _, x, A, w) : r(v, g, O, _, x, A, w);
    if (!(_ & l)) {
      var N = C && b.call(v, "__wrapped__"), j = M && b.call(g, "__wrapped__");
      if (N || j) {
        var $ = N ? v.value() : v, I = j ? g.value() : g;
        return w || (w = new e()), A($, I, _, x, w);
      }
    }
    return B ? (w || (w = new e()), n(v, g, _, x, A, w)) : !1;
  }
  return mc = m, mc;
}
var yc, _1;
function up() {
  if (_1) return yc;
  _1 = 1;
  var e = C7(), t = Jt();
  function r(n, a, i, o, s) {
    return n === a ? !0 : n == null || a == null || !t(n) && !t(a) ? n !== n && a !== a : e(n, a, i, o, r, s);
  }
  return yc = r, yc;
}
var _c, x1;
function N7() {
  if (x1) return _c;
  x1 = 1;
  var e = Ry(), t = up(), r = 1, n = 2;
  function a(i, o, s, l) {
    var c = s.length, u = c, f = !l;
    if (i == null)
      return !u;
    for (i = Object(i); c--; ) {
      var p = s[c];
      if (f && p[2] ? p[1] !== i[p[0]] : !(p[0] in i))
        return !1;
    }
    for (; ++c < u; ) {
      p = s[c];
      var b = p[0], m = i[b], v = p[1];
      if (f && p[2]) {
        if (m === void 0 && !(b in i))
          return !1;
      } else {
        var g = new e();
        if (l)
          var _ = l(m, v, b, i, o, g);
        if (!(_ === void 0 ? t(v, m, r | n, l, g) : _))
          return !1;
      }
    }
    return !0;
  }
  return _c = a, _c;
}
var xc, S1;
function Xy() {
  if (S1) return xc;
  S1 = 1;
  var e = ur();
  function t(r) {
    return r === r && !e(r);
  }
  return xc = t, xc;
}
var Sc, A1;
function j7() {
  if (A1) return Sc;
  A1 = 1;
  var e = Xy(), t = $o();
  function r(n) {
    for (var a = t(n), i = a.length; i--; ) {
      var o = a[i], s = n[o];
      a[i] = [o, s, e(s)];
    }
    return a;
  }
  return Sc = r, Sc;
}
var Ac, T1;
function Yy() {
  if (T1) return Ac;
  T1 = 1;
  function e(t, r) {
    return function(n) {
      return n == null ? !1 : n[t] === r && (r !== void 0 || t in Object(n));
    };
  }
  return Ac = e, Ac;
}
var Tc, w1;
function k7() {
  if (w1) return Tc;
  w1 = 1;
  var e = N7(), t = j7(), r = Yy();
  function n(a) {
    var i = t(a);
    return i.length == 1 && i[0][2] ? r(i[0][0], i[0][1]) : function(o) {
      return o === a || e(o, a, i);
    };
  }
  return Tc = n, Tc;
}
var wc, O1;
function M7() {
  if (O1) return wc;
  O1 = 1;
  function e(t, r) {
    return t != null && r in Object(t);
  }
  return wc = e, wc;
}
var Oc, P1;
function I7() {
  if (P1) return Oc;
  P1 = 1;
  var e = hy(), t = sp(), r = Ze(), n = lp(), a = cp(), i = No();
  function o(s, l, c) {
    l = e(l, s);
    for (var u = -1, f = l.length, p = !1; ++u < f; ) {
      var b = i(l[u]);
      if (!(p = s != null && c(s, b)))
        break;
      s = s[b];
    }
    return p || ++u != f ? p : (f = s == null ? 0 : s.length, !!f && a(f) && n(b, f) && (r(s) || t(s)));
  }
  return Oc = o, Oc;
}
var Pc, B1;
function $7() {
  if (B1) return Pc;
  B1 = 1;
  var e = M7(), t = I7();
  function r(n, a) {
    return n != null && t(n, a, e);
  }
  return Pc = r, Pc;
}
var Bc, E1;
function D7() {
  if (E1) return Bc;
  E1 = 1;
  var e = up(), t = by(), r = $7(), n = Hd(), a = Xy(), i = Yy(), o = No(), s = 1, l = 2;
  function c(u, f) {
    return n(u) && a(f) ? i(o(u), f) : function(p) {
      var b = t(p, u);
      return b === void 0 && b === f ? r(p, u) : e(f, b, s | l);
    };
  }
  return Bc = c, Bc;
}
var Ec, C1;
function Dn() {
  if (C1) return Ec;
  C1 = 1;
  function e(t) {
    return t;
  }
  return Ec = e, Ec;
}
var Cc, N1;
function R7() {
  if (N1) return Cc;
  N1 = 1;
  function e(t) {
    return function(r) {
      return r?.[t];
    };
  }
  return Cc = e, Cc;
}
var Nc, j1;
function L7() {
  if (j1) return Nc;
  j1 = 1;
  var e = Zd();
  function t(r) {
    return function(n) {
      return e(n, r);
    };
  }
  return Nc = t, Nc;
}
var jc, k1;
function q7() {
  if (k1) return jc;
  k1 = 1;
  var e = R7(), t = L7(), r = Hd(), n = No();
  function a(i) {
    return r(i) ? e(n(i)) : t(i);
  }
  return jc = a, jc;
}
var kc, M1;
function Nt() {
  if (M1) return kc;
  M1 = 1;
  var e = k7(), t = D7(), r = Dn(), n = Ze(), a = q7();
  function i(o) {
    return typeof o == "function" ? o : o == null ? r : typeof o == "object" ? n(o) ? t(o[0], o[1]) : e(o) : a(o);
  }
  return kc = i, kc;
}
var Mc, I1;
function Jy() {
  if (I1) return Mc;
  I1 = 1;
  function e(t, r, n, a) {
    for (var i = t.length, o = n + (a ? 1 : -1); a ? o-- : ++o < i; )
      if (r(t[o], o, t))
        return o;
    return -1;
  }
  return Mc = e, Mc;
}
var Ic, $1;
function F7() {
  if ($1) return Ic;
  $1 = 1;
  function e(t) {
    return t !== t;
  }
  return Ic = e, Ic;
}
var $c, D1;
function z7() {
  if (D1) return $c;
  D1 = 1;
  function e(t, r, n) {
    for (var a = n - 1, i = t.length; ++a < i; )
      if (t[a] === r)
        return a;
    return -1;
  }
  return $c = e, $c;
}
var Dc, R1;
function K7() {
  if (R1) return Dc;
  R1 = 1;
  var e = Jy(), t = F7(), r = z7();
  function n(a, i, o) {
    return i === i ? r(a, i, o) : e(a, t, o);
  }
  return Dc = n, Dc;
}
var Rc, L1;
function W7() {
  if (L1) return Rc;
  L1 = 1;
  var e = K7();
  function t(r, n) {
    var a = r == null ? 0 : r.length;
    return !!a && e(r, n, 0) > -1;
  }
  return Rc = t, Rc;
}
var Lc, q1;
function U7() {
  if (q1) return Lc;
  q1 = 1;
  function e(t, r, n) {
    for (var a = -1, i = t == null ? 0 : t.length; ++a < i; )
      if (n(r, t[a]))
        return !0;
    return !1;
  }
  return Lc = e, Lc;
}
var qc, F1;
function H7() {
  if (F1) return qc;
  F1 = 1;
  function e() {
  }
  return qc = e, qc;
}
var Fc, z1;
function G7() {
  if (z1) return Fc;
  z1 = 1;
  var e = Vy(), t = H7(), r = op(), n = 1 / 0, a = e && 1 / r(new e([, -0]))[1] == n ? function(i) {
    return new e(i);
  } : t;
  return Fc = a, Fc;
}
var zc, K1;
function V7() {
  if (K1) return zc;
  K1 = 1;
  var e = Ly(), t = W7(), r = U7(), n = Fy(), a = G7(), i = op(), o = 200;
  function s(l, c, u) {
    var f = -1, p = t, b = l.length, m = !0, v = [], g = v;
    if (u)
      m = !1, p = r;
    else if (b >= o) {
      var _ = c ? null : a(l);
      if (_)
        return i(_);
      m = !1, p = n, g = new e();
    } else
      g = c ? [] : v;
    e:
      for (; ++f < b; ) {
        var x = l[f], A = c ? c(x) : x;
        if (x = u || x !== 0 ? x : 0, m && A === A) {
          for (var w = g.length; w--; )
            if (g[w] === A)
              continue e;
          c && g.push(A), v.push(x);
        } else p(g, A, u) || (g !== v && g.push(A), v.push(x));
      }
    return v;
  }
  return zc = s, zc;
}
var Kc, W1;
function X7() {
  if (W1) return Kc;
  W1 = 1;
  var e = Nt(), t = V7();
  function r(n, a) {
    return n && n.length ? t(n, e(a, 2)) : [];
  }
  return Kc = r, Kc;
}
var Y7 = X7();
const U1 = /* @__PURE__ */ ge(Y7);
function Zy(e, t, r) {
  return t === !0 ? U1(e, r) : Y(t) ? U1(e, t) : e;
}
function ln(e) {
  "@babel/helpers - typeof";
  return ln = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ln(e);
}
var J7 = ["ref"];
function H1(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function kt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? H1(Object(r), !0).forEach(function(n) {
      Do(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : H1(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Z7(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function G1(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, e3(n.key), n);
  }
}
function Q7(e, t, r) {
  return t && G1(e.prototype, t), r && G1(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function e2(e, t, r) {
  return t = ki(t), t2(e, Qy() ? Reflect.construct(t, r || [], ki(e).constructor) : t.apply(e, r));
}
function t2(e, t) {
  if (t && (ln(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return r2(e);
}
function r2(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function Qy() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (Qy = function() {
    return !!e;
  })();
}
function ki(e) {
  return ki = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ki(e);
}
function n2(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && kf(e, t);
}
function kf(e, t) {
  return kf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, kf(e, t);
}
function Do(e, t, r) {
  return t = e3(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function e3(e) {
  var t = a2(e, "string");
  return ln(t) == "symbol" ? t : t + "";
}
function a2(e, t) {
  if (ln(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ln(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function i2(e, t) {
  if (e == null) return {};
  var r = o2(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function o2(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function s2(e) {
  return e.value;
}
function l2(e, t) {
  if (/* @__PURE__ */ E.isValidElement(e))
    return /* @__PURE__ */ E.cloneElement(e, t);
  if (typeof e == "function")
    return /* @__PURE__ */ E.createElement(e, t);
  t.ref;
  var r = i2(t, J7);
  return /* @__PURE__ */ E.createElement(ip, r);
}
var V1 = 1, tn = /* @__PURE__ */ (function(e) {
  function t() {
    var r;
    Z7(this, t);
    for (var n = arguments.length, a = new Array(n), i = 0; i < n; i++)
      a[i] = arguments[i];
    return r = e2(this, t, [].concat(a)), Do(r, "lastBoundingBox", {
      width: -1,
      height: -1
    }), r;
  }
  return n2(t, e), Q7(t, [{
    key: "componentDidMount",
    value: function() {
      this.updateBBox();
    }
  }, {
    key: "componentDidUpdate",
    value: function() {
      this.updateBBox();
    }
  }, {
    key: "getBBox",
    value: function() {
      if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
        var n = this.wrapperNode.getBoundingClientRect();
        return n.height = this.wrapperNode.offsetHeight, n.width = this.wrapperNode.offsetWidth, n;
      }
      return null;
    }
  }, {
    key: "updateBBox",
    value: function() {
      var n = this.props.onBBoxUpdate, a = this.getBBox();
      a ? (Math.abs(a.width - this.lastBoundingBox.width) > V1 || Math.abs(a.height - this.lastBoundingBox.height) > V1) && (this.lastBoundingBox.width = a.width, this.lastBoundingBox.height = a.height, n && n(a)) : (this.lastBoundingBox.width !== -1 || this.lastBoundingBox.height !== -1) && (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, n && n(null));
    }
  }, {
    key: "getBBoxSnapshot",
    value: function() {
      return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? kt({}, this.lastBoundingBox) : {
        width: 0,
        height: 0
      };
    }
  }, {
    key: "getDefaultPosition",
    value: function(n) {
      var a = this.props, i = a.layout, o = a.align, s = a.verticalAlign, l = a.margin, c = a.chartWidth, u = a.chartHeight, f, p;
      if (!n || (n.left === void 0 || n.left === null) && (n.right === void 0 || n.right === null))
        if (o === "center" && i === "vertical") {
          var b = this.getBBoxSnapshot();
          f = {
            left: ((c || 0) - b.width) / 2
          };
        } else
          f = o === "right" ? {
            right: l && l.right || 0
          } : {
            left: l && l.left || 0
          };
      if (!n || (n.top === void 0 || n.top === null) && (n.bottom === void 0 || n.bottom === null))
        if (s === "middle") {
          var m = this.getBBoxSnapshot();
          p = {
            top: ((u || 0) - m.height) / 2
          };
        } else
          p = s === "bottom" ? {
            bottom: l && l.bottom || 0
          } : {
            top: l && l.top || 0
          };
      return kt(kt({}, f), p);
    }
  }, {
    key: "render",
    value: function() {
      var n = this, a = this.props, i = a.content, o = a.width, s = a.height, l = a.wrapperStyle, c = a.payloadUniqBy, u = a.payload, f = kt(kt({
        position: "absolute",
        width: o || "auto",
        height: s || "auto"
      }, this.getDefaultPosition(l)), l);
      return /* @__PURE__ */ E.createElement("div", {
        className: "recharts-legend-wrapper",
        style: f,
        ref: function(b) {
          n.wrapperNode = b;
        }
      }, l2(i, kt(kt({}, this.props), {}, {
        payload: Zy(u, c, s2)
      })));
    }
  }], [{
    key: "getWithHeight",
    value: function(n, a) {
      var i = kt(kt({}, this.defaultProps), n.props), o = i.layout;
      return o === "vertical" && z(n.props.height) ? {
        height: n.props.height
      } : o === "horizontal" ? {
        width: n.props.width || a
      } : null;
    }
  }]);
})(vt);
Do(tn, "displayName", "Legend");
Do(tn, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "bottom"
});
var Wc, X1;
function c2() {
  if (X1) return Wc;
  X1 = 1;
  var e = Xa(), t = sp(), r = Ze(), n = e ? e.isConcatSpreadable : void 0;
  function a(i) {
    return r(i) || t(i) || !!(n && i && i[n]);
  }
  return Wc = a, Wc;
}
var Uc, Y1;
function t3() {
  if (Y1) return Uc;
  Y1 = 1;
  var e = Ky(), t = c2();
  function r(n, a, i, o, s) {
    var l = -1, c = n.length;
    for (i || (i = t), s || (s = []); ++l < c; ) {
      var u = n[l];
      a > 0 && i(u) ? a > 1 ? r(u, a - 1, i, o, s) : e(s, u) : o || (s[s.length] = u);
    }
    return s;
  }
  return Uc = r, Uc;
}
var Hc, J1;
function u2() {
  if (J1) return Hc;
  J1 = 1;
  function e(t) {
    return function(r, n, a) {
      for (var i = -1, o = Object(r), s = a(r), l = s.length; l--; ) {
        var c = s[t ? l : ++i];
        if (n(o[c], c, o) === !1)
          break;
      }
      return r;
    };
  }
  return Hc = e, Hc;
}
var Gc, Z1;
function f2() {
  if (Z1) return Gc;
  Z1 = 1;
  var e = u2(), t = e();
  return Gc = t, Gc;
}
var Vc, Q1;
function r3() {
  if (Q1) return Vc;
  Q1 = 1;
  var e = f2(), t = $o();
  function r(n, a) {
    return n && e(n, a, t);
  }
  return Vc = r, Vc;
}
var Xc, e0;
function d2() {
  if (e0) return Xc;
  e0 = 1;
  var e = Ja();
  function t(r, n) {
    return function(a, i) {
      if (a == null)
        return a;
      if (!e(a))
        return r(a, i);
      for (var o = a.length, s = n ? o : -1, l = Object(a); (n ? s-- : ++s < o) && i(l[s], s, l) !== !1; )
        ;
      return a;
    };
  }
  return Xc = t, Xc;
}
var Yc, t0;
function fp() {
  if (t0) return Yc;
  t0 = 1;
  var e = r3(), t = d2(), r = t(e);
  return Yc = r, Yc;
}
var Jc, r0;
function n3() {
  if (r0) return Jc;
  r0 = 1;
  var e = fp(), t = Ja();
  function r(n, a) {
    var i = -1, o = t(n) ? Array(n.length) : [];
    return e(n, function(s, l, c) {
      o[++i] = a(s, l, c);
    }), o;
  }
  return Jc = r, Jc;
}
var Zc, n0;
function p2() {
  if (n0) return Zc;
  n0 = 1;
  function e(t, r) {
    var n = t.length;
    for (t.sort(r); n--; )
      t[n] = t[n].value;
    return t;
  }
  return Zc = e, Zc;
}
var Qc, a0;
function g2() {
  if (a0) return Qc;
  a0 = 1;
  var e = kn();
  function t(r, n) {
    if (r !== n) {
      var a = r !== void 0, i = r === null, o = r === r, s = e(r), l = n !== void 0, c = n === null, u = n === n, f = e(n);
      if (!c && !f && !s && r > n || s && l && u && !c && !f || i && l && u || !a && u || !o)
        return 1;
      if (!i && !s && !f && r < n || f && a && o && !i && !s || c && a && o || !l && o || !u)
        return -1;
    }
    return 0;
  }
  return Qc = t, Qc;
}
var eu, i0;
function h2() {
  if (i0) return eu;
  i0 = 1;
  var e = g2();
  function t(r, n, a) {
    for (var i = -1, o = r.criteria, s = n.criteria, l = o.length, c = a.length; ++i < l; ) {
      var u = e(o[i], s[i]);
      if (u) {
        if (i >= c)
          return u;
        var f = a[i];
        return u * (f == "desc" ? -1 : 1);
      }
    }
    return r.index - n.index;
  }
  return eu = t, eu;
}
var tu, o0;
function b2() {
  if (o0) return tu;
  o0 = 1;
  var e = Jd(), t = Zd(), r = Nt(), n = n3(), a = p2(), i = Uy(), o = h2(), s = Dn(), l = Ze();
  function c(u, f, p) {
    f.length ? f = e(f, function(v) {
      return l(v) ? function(g) {
        return t(g, v.length === 1 ? v[0] : v);
      } : v;
    }) : f = [s];
    var b = -1;
    f = e(f, i(r));
    var m = n(u, function(v, g, _) {
      var x = e(f, function(A) {
        return A(v);
      });
      return { criteria: x, index: ++b, value: v };
    });
    return a(m, function(v, g) {
      return o(v, g, p);
    });
  }
  return tu = c, tu;
}
var ru, s0;
function v2() {
  if (s0) return ru;
  s0 = 1;
  function e(t, r, n) {
    switch (n.length) {
      case 0:
        return t.call(r);
      case 1:
        return t.call(r, n[0]);
      case 2:
        return t.call(r, n[0], n[1]);
      case 3:
        return t.call(r, n[0], n[1], n[2]);
    }
    return t.apply(r, n);
  }
  return ru = e, ru;
}
var nu, l0;
function m2() {
  if (l0) return nu;
  l0 = 1;
  var e = v2(), t = Math.max;
  function r(n, a, i) {
    return a = t(a === void 0 ? n.length - 1 : a, 0), function() {
      for (var o = arguments, s = -1, l = t(o.length - a, 0), c = Array(l); ++s < l; )
        c[s] = o[a + s];
      s = -1;
      for (var u = Array(a + 1); ++s < a; )
        u[s] = o[s];
      return u[a] = i(c), e(n, this, u);
    };
  }
  return nu = r, nu;
}
var au, c0;
function y2() {
  if (c0) return au;
  c0 = 1;
  function e(t) {
    return function() {
      return t;
    };
  }
  return au = e, au;
}
var iu, u0;
function a3() {
  if (u0) return iu;
  u0 = 1;
  var e = Rr(), t = (function() {
    try {
      var r = e(Object, "defineProperty");
      return r({}, "", {}), r;
    } catch {
    }
  })();
  return iu = t, iu;
}
var ou, f0;
function _2() {
  if (f0) return ou;
  f0 = 1;
  var e = y2(), t = a3(), r = Dn(), n = t ? function(a, i) {
    return t(a, "toString", {
      configurable: !0,
      enumerable: !1,
      value: e(i),
      writable: !0
    });
  } : r;
  return ou = n, ou;
}
var su, d0;
function x2() {
  if (d0) return su;
  d0 = 1;
  var e = 800, t = 16, r = Date.now;
  function n(a) {
    var i = 0, o = 0;
    return function() {
      var s = r(), l = t - (s - o);
      if (o = s, l > 0) {
        if (++i >= e)
          return arguments[0];
      } else
        i = 0;
      return a.apply(void 0, arguments);
    };
  }
  return su = n, su;
}
var lu, p0;
function S2() {
  if (p0) return lu;
  p0 = 1;
  var e = _2(), t = x2(), r = t(e);
  return lu = r, lu;
}
var cu, g0;
function A2() {
  if (g0) return cu;
  g0 = 1;
  var e = Dn(), t = m2(), r = S2();
  function n(a, i) {
    return r(t(a, i, e), a + "");
  }
  return cu = n, cu;
}
var uu, h0;
function Ro() {
  if (h0) return uu;
  h0 = 1;
  var e = Vd(), t = Ja(), r = lp(), n = ur();
  function a(i, o, s) {
    if (!n(s))
      return !1;
    var l = typeof o;
    return (l == "number" ? t(s) && r(o, s.length) : l == "string" && o in s) ? e(s[o], i) : !1;
  }
  return uu = a, uu;
}
var fu, b0;
function T2() {
  if (b0) return fu;
  b0 = 1;
  var e = t3(), t = b2(), r = A2(), n = Ro(), a = r(function(i, o) {
    if (i == null)
      return [];
    var s = o.length;
    return s > 1 && n(i, o[0], o[1]) ? o = [] : s > 2 && n(o[0], o[1], o[2]) && (o = [o[0]]), t(i, e(o, 1), []);
  });
  return fu = a, fu;
}
var w2 = T2();
const dp = /* @__PURE__ */ ge(w2);
function pa(e) {
  "@babel/helpers - typeof";
  return pa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, pa(e);
}
function Mf() {
  return Mf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Mf.apply(this, arguments);
}
function O2(e, t) {
  return C2(e) || E2(e, t) || B2(e, t) || P2();
}
function P2() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function B2(e, t) {
  if (e) {
    if (typeof e == "string") return v0(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return v0(e, t);
  }
}
function v0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function E2(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function C2(e) {
  if (Array.isArray(e)) return e;
}
function m0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function du(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? m0(Object(r), !0).forEach(function(n) {
      N2(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : m0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function N2(e, t, r) {
  return t = j2(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function j2(e) {
  var t = k2(e, "string");
  return pa(t) == "symbol" ? t : t + "";
}
function k2(e, t) {
  if (pa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (pa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function M2(e) {
  return Array.isArray(e) && Ie(e[0]) && Ie(e[1]) ? e.join(" ~ ") : e;
}
var I2 = function(t) {
  var r = t.separator, n = r === void 0 ? " : " : r, a = t.contentStyle, i = a === void 0 ? {} : a, o = t.itemStyle, s = o === void 0 ? {} : o, l = t.labelStyle, c = l === void 0 ? {} : l, u = t.payload, f = t.formatter, p = t.itemSorter, b = t.wrapperClassName, m = t.labelClassName, v = t.label, g = t.labelFormatter, _ = t.accessibilityLayer, x = _ === void 0 ? !1 : _, A = function() {
    if (u && u.length) {
      var N = {
        padding: 0,
        margin: 0
      }, j = (p ? dp(u, p) : u).map(function($, I) {
        if ($.type === "none")
          return null;
        var R = du({
          display: "block",
          paddingTop: 4,
          paddingBottom: 4,
          color: $.color || "#000"
        }, s), q = $.formatter || f || M2, k = $.value, L = $.name, H = k, X = L;
        if (q && H != null && X != null) {
          var W = q(k, L, $, I, u);
          if (Array.isArray(W)) {
            var J = O2(W, 2);
            H = J[0], X = J[1];
          } else
            H = W;
        }
        return (
          // eslint-disable-next-line react/no-array-index-key
          /* @__PURE__ */ E.createElement("li", {
            className: "recharts-tooltip-item",
            key: "tooltip-item-".concat(I),
            style: R
          }, Ie(X) ? /* @__PURE__ */ E.createElement("span", {
            className: "recharts-tooltip-item-name"
          }, X) : null, Ie(X) ? /* @__PURE__ */ E.createElement("span", {
            className: "recharts-tooltip-item-separator"
          }, n) : null, /* @__PURE__ */ E.createElement("span", {
            className: "recharts-tooltip-item-value"
          }, H), /* @__PURE__ */ E.createElement("span", {
            className: "recharts-tooltip-item-unit"
          }, $.unit || ""))
        );
      });
      return /* @__PURE__ */ E.createElement("ul", {
        className: "recharts-tooltip-item-list",
        style: N
      }, j);
    }
    return null;
  }, w = du({
    margin: 0,
    padding: 10,
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    whiteSpace: "nowrap"
  }, i), y = du({
    margin: 0
  }, c), S = !re(v), O = S ? v : "", T = ie("recharts-default-tooltip", b), C = ie("recharts-tooltip-label", m);
  S && g && u !== void 0 && u !== null && (O = g(v, u));
  var M = x ? {
    role: "status",
    "aria-live": "assertive"
  } : {};
  return /* @__PURE__ */ E.createElement("div", Mf({
    className: T,
    style: w
  }, M), /* @__PURE__ */ E.createElement("p", {
    className: C,
    style: y
  }, /* @__PURE__ */ E.isValidElement(O) ? O : "".concat(O)), A());
};
function ga(e) {
  "@babel/helpers - typeof";
  return ga = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ga(e);
}
function li(e, t, r) {
  return t = $2(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function $2(e) {
  var t = D2(e, "string");
  return ga(t) == "symbol" ? t : t + "";
}
function D2(e, t) {
  if (ga(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ga(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Wn = "recharts-tooltip-wrapper", R2 = {
  visibility: "hidden"
};
function L2(e) {
  var t = e.coordinate, r = e.translateX, n = e.translateY;
  return ie(Wn, li(li(li(li({}, "".concat(Wn, "-right"), z(r) && t && z(t.x) && r >= t.x), "".concat(Wn, "-left"), z(r) && t && z(t.x) && r < t.x), "".concat(Wn, "-bottom"), z(n) && t && z(t.y) && n >= t.y), "".concat(Wn, "-top"), z(n) && t && z(t.y) && n < t.y));
}
function y0(e) {
  var t = e.allowEscapeViewBox, r = e.coordinate, n = e.key, a = e.offsetTopLeft, i = e.position, o = e.reverseDirection, s = e.tooltipDimension, l = e.viewBox, c = e.viewBoxDimension;
  if (i && z(i[n]))
    return i[n];
  var u = r[n] - s - a, f = r[n] + a;
  if (t[n])
    return o[n] ? u : f;
  if (o[n]) {
    var p = u, b = l[n];
    return p < b ? Math.max(f, l[n]) : Math.max(u, l[n]);
  }
  var m = f + s, v = l[n] + c;
  return m > v ? Math.max(u, l[n]) : Math.max(f, l[n]);
}
function q2(e) {
  var t = e.translateX, r = e.translateY, n = e.useTranslate3d;
  return {
    transform: n ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)") : "translate(".concat(t, "px, ").concat(r, "px)")
  };
}
function F2(e) {
  var t = e.allowEscapeViewBox, r = e.coordinate, n = e.offsetTopLeft, a = e.position, i = e.reverseDirection, o = e.tooltipBox, s = e.useTranslate3d, l = e.viewBox, c, u, f;
  return o.height > 0 && o.width > 0 && r ? (u = y0({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "x",
    offsetTopLeft: n,
    position: a,
    reverseDirection: i,
    tooltipDimension: o.width,
    viewBox: l,
    viewBoxDimension: l.width
  }), f = y0({
    allowEscapeViewBox: t,
    coordinate: r,
    key: "y",
    offsetTopLeft: n,
    position: a,
    reverseDirection: i,
    tooltipDimension: o.height,
    viewBox: l,
    viewBoxDimension: l.height
  }), c = q2({
    translateX: u,
    translateY: f,
    useTranslate3d: s
  })) : c = R2, {
    cssProperties: c,
    cssClasses: L2({
      translateX: u,
      translateY: f,
      coordinate: r
    })
  };
}
function cn(e) {
  "@babel/helpers - typeof";
  return cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, cn(e);
}
function _0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function x0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _0(Object(r), !0).forEach(function(n) {
      $f(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : _0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function z2(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function K2(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, o3(n.key), n);
  }
}
function W2(e, t, r) {
  return t && K2(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function U2(e, t, r) {
  return t = Mi(t), H2(e, i3() ? Reflect.construct(t, r || [], Mi(e).constructor) : t.apply(e, r));
}
function H2(e, t) {
  if (t && (cn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return G2(e);
}
function G2(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function i3() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (i3 = function() {
    return !!e;
  })();
}
function Mi(e) {
  return Mi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Mi(e);
}
function V2(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && If(e, t);
}
function If(e, t) {
  return If = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, If(e, t);
}
function $f(e, t, r) {
  return t = o3(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function o3(e) {
  var t = X2(e, "string");
  return cn(t) == "symbol" ? t : t + "";
}
function X2(e, t) {
  if (cn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (cn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var S0 = 1, Y2 = /* @__PURE__ */ (function(e) {
  function t() {
    var r;
    z2(this, t);
    for (var n = arguments.length, a = new Array(n), i = 0; i < n; i++)
      a[i] = arguments[i];
    return r = U2(this, t, [].concat(a)), $f(r, "state", {
      dismissed: !1,
      dismissedAtCoordinate: {
        x: 0,
        y: 0
      },
      lastBoundingBox: {
        width: -1,
        height: -1
      }
    }), $f(r, "handleKeyDown", function(o) {
      if (o.key === "Escape") {
        var s, l, c, u;
        r.setState({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: (s = (l = r.props.coordinate) === null || l === void 0 ? void 0 : l.x) !== null && s !== void 0 ? s : 0,
            y: (c = (u = r.props.coordinate) === null || u === void 0 ? void 0 : u.y) !== null && c !== void 0 ? c : 0
          }
        });
      }
    }), r;
  }
  return V2(t, e), W2(t, [{
    key: "updateBBox",
    value: function() {
      if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
        var n = this.wrapperNode.getBoundingClientRect();
        (Math.abs(n.width - this.state.lastBoundingBox.width) > S0 || Math.abs(n.height - this.state.lastBoundingBox.height) > S0) && this.setState({
          lastBoundingBox: {
            width: n.width,
            height: n.height
          }
        });
      } else (this.state.lastBoundingBox.width !== -1 || this.state.lastBoundingBox.height !== -1) && this.setState({
        lastBoundingBox: {
          width: -1,
          height: -1
        }
      });
    }
  }, {
    key: "componentDidMount",
    value: function() {
      document.addEventListener("keydown", this.handleKeyDown), this.updateBBox();
    }
  }, {
    key: "componentWillUnmount",
    value: function() {
      document.removeEventListener("keydown", this.handleKeyDown);
    }
  }, {
    key: "componentDidUpdate",
    value: function() {
      var n, a;
      this.props.active && this.updateBBox(), this.state.dismissed && (((n = this.props.coordinate) === null || n === void 0 ? void 0 : n.x) !== this.state.dismissedAtCoordinate.x || ((a = this.props.coordinate) === null || a === void 0 ? void 0 : a.y) !== this.state.dismissedAtCoordinate.y) && (this.state.dismissed = !1);
    }
  }, {
    key: "render",
    value: function() {
      var n = this, a = this.props, i = a.active, o = a.allowEscapeViewBox, s = a.animationDuration, l = a.animationEasing, c = a.children, u = a.coordinate, f = a.hasPayload, p = a.isAnimationActive, b = a.offset, m = a.position, v = a.reverseDirection, g = a.useTranslate3d, _ = a.viewBox, x = a.wrapperStyle, A = F2({
        allowEscapeViewBox: o,
        coordinate: u,
        offsetTopLeft: b,
        position: m,
        reverseDirection: v,
        tooltipBox: this.state.lastBoundingBox,
        useTranslate3d: g,
        viewBox: _
      }), w = A.cssClasses, y = A.cssProperties, S = x0(x0({
        transition: p && i ? "transform ".concat(s, "ms ").concat(l) : void 0
      }, y), {}, {
        pointerEvents: "none",
        visibility: !this.state.dismissed && i && f ? "visible" : "hidden",
        position: "absolute",
        top: 0,
        left: 0
      }, x);
      return (
        // This element allow listening to the `Escape` key.
        // See https://github.com/recharts/recharts/pull/2925
        /* @__PURE__ */ E.createElement("div", {
          tabIndex: -1,
          className: w,
          style: S,
          ref: function(T) {
            n.wrapperNode = T;
          }
        }, c)
      );
    }
  }]);
})(vt), J2 = function() {
  return !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout);
}, Lr = {
  isSsr: J2()
};
function un(e) {
  "@babel/helpers - typeof";
  return un = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, un(e);
}
function A0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function T0(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? A0(Object(r), !0).forEach(function(n) {
      pp(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : A0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Z2(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Q2(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, l3(n.key), n);
  }
}
function eS(e, t, r) {
  return t && Q2(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function tS(e, t, r) {
  return t = Ii(t), rS(e, s3() ? Reflect.construct(t, r || [], Ii(e).constructor) : t.apply(e, r));
}
function rS(e, t) {
  if (t && (un(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return nS(e);
}
function nS(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function s3() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (s3 = function() {
    return !!e;
  })();
}
function Ii(e) {
  return Ii = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Ii(e);
}
function aS(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Df(e, t);
}
function Df(e, t) {
  return Df = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Df(e, t);
}
function pp(e, t, r) {
  return t = l3(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function l3(e) {
  var t = iS(e, "string");
  return un(t) == "symbol" ? t : t + "";
}
function iS(e, t) {
  if (un(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (un(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function oS(e) {
  return e.dataKey;
}
function sS(e, t) {
  return /* @__PURE__ */ E.isValidElement(e) ? /* @__PURE__ */ E.cloneElement(e, t) : typeof e == "function" ? /* @__PURE__ */ E.createElement(e, t) : /* @__PURE__ */ E.createElement(I2, t);
}
var We = /* @__PURE__ */ (function(e) {
  function t() {
    return Z2(this, t), tS(this, t, arguments);
  }
  return aS(t, e), eS(t, [{
    key: "render",
    value: function() {
      var n = this, a = this.props, i = a.active, o = a.allowEscapeViewBox, s = a.animationDuration, l = a.animationEasing, c = a.content, u = a.coordinate, f = a.filterNull, p = a.isAnimationActive, b = a.offset, m = a.payload, v = a.payloadUniqBy, g = a.position, _ = a.reverseDirection, x = a.useTranslate3d, A = a.viewBox, w = a.wrapperStyle, y = m ?? [];
      f && y.length && (y = Zy(m.filter(function(O) {
        return O.value != null && (O.hide !== !0 || n.props.includeHidden);
      }), v, oS));
      var S = y.length > 0;
      return /* @__PURE__ */ E.createElement(Y2, {
        allowEscapeViewBox: o,
        animationDuration: s,
        animationEasing: l,
        isAnimationActive: p,
        active: i,
        coordinate: u,
        hasPayload: S,
        offset: b,
        position: g,
        reverseDirection: _,
        useTranslate3d: x,
        viewBox: A,
        wrapperStyle: w
      }, sS(c, T0(T0({}, this.props), {}, {
        payload: y
      })));
    }
  }]);
})(vt);
pp(We, "displayName", "Tooltip");
pp(We, "defaultProps", {
  accessibilityLayer: !1,
  allowEscapeViewBox: {
    x: !1,
    y: !1
  },
  animationDuration: 400,
  animationEasing: "ease",
  contentStyle: {},
  coordinate: {
    x: 0,
    y: 0
  },
  cursor: !0,
  cursorStyle: {},
  filterNull: !0,
  isAnimationActive: !Lr.isSsr,
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: {
    x: !1,
    y: !1
  },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  viewBox: {
    x: 0,
    y: 0,
    height: 0,
    width: 0
  },
  wrapperStyle: {}
});
var pu, w0;
function lS() {
  if (w0) return pu;
  w0 = 1;
  var e = Ct(), t = function() {
    return e.Date.now();
  };
  return pu = t, pu;
}
var gu, O0;
function cS() {
  if (O0) return gu;
  O0 = 1;
  var e = /\s/;
  function t(r) {
    for (var n = r.length; n-- && e.test(r.charAt(n)); )
      ;
    return n;
  }
  return gu = t, gu;
}
var hu, P0;
function uS() {
  if (P0) return hu;
  P0 = 1;
  var e = cS(), t = /^\s+/;
  function r(n) {
    return n && n.slice(0, e(n) + 1).replace(t, "");
  }
  return hu = r, hu;
}
var bu, B0;
function c3() {
  if (B0) return bu;
  B0 = 1;
  var e = uS(), t = ur(), r = kn(), n = NaN, a = /^[-+]0x[0-9a-f]+$/i, i = /^0b[01]+$/i, o = /^0o[0-7]+$/i, s = parseInt;
  function l(c) {
    if (typeof c == "number")
      return c;
    if (r(c))
      return n;
    if (t(c)) {
      var u = typeof c.valueOf == "function" ? c.valueOf() : c;
      c = t(u) ? u + "" : u;
    }
    if (typeof c != "string")
      return c === 0 ? c : +c;
    c = e(c);
    var f = i.test(c);
    return f || o.test(c) ? s(c.slice(2), f ? 2 : 8) : a.test(c) ? n : +c;
  }
  return bu = l, bu;
}
var vu, E0;
function fS() {
  if (E0) return vu;
  E0 = 1;
  var e = ur(), t = lS(), r = c3(), n = "Expected a function", a = Math.max, i = Math.min;
  function o(s, l, c) {
    var u, f, p, b, m, v, g = 0, _ = !1, x = !1, A = !0;
    if (typeof s != "function")
      throw new TypeError(n);
    l = r(l) || 0, e(c) && (_ = !!c.leading, x = "maxWait" in c, p = x ? a(r(c.maxWait) || 0, l) : p, A = "trailing" in c ? !!c.trailing : A);
    function w(j) {
      var $ = u, I = f;
      return u = f = void 0, g = j, b = s.apply(I, $), b;
    }
    function y(j) {
      return g = j, m = setTimeout(T, l), _ ? w(j) : b;
    }
    function S(j) {
      var $ = j - v, I = j - g, R = l - $;
      return x ? i(R, p - I) : R;
    }
    function O(j) {
      var $ = j - v, I = j - g;
      return v === void 0 || $ >= l || $ < 0 || x && I >= p;
    }
    function T() {
      var j = t();
      if (O(j))
        return C(j);
      m = setTimeout(T, S(j));
    }
    function C(j) {
      return m = void 0, A && u ? w(j) : (u = f = void 0, b);
    }
    function M() {
      m !== void 0 && clearTimeout(m), g = 0, u = v = f = m = void 0;
    }
    function B() {
      return m === void 0 ? b : C(t());
    }
    function N() {
      var j = t(), $ = O(j);
      if (u = arguments, f = this, v = j, $) {
        if (m === void 0)
          return y(v);
        if (x)
          return clearTimeout(m), m = setTimeout(T, l), w(v);
      }
      return m === void 0 && (m = setTimeout(T, l)), b;
    }
    return N.cancel = M, N.flush = B, N;
  }
  return vu = o, vu;
}
var mu, C0;
function dS() {
  if (C0) return mu;
  C0 = 1;
  var e = fS(), t = ur(), r = "Expected a function";
  function n(a, i, o) {
    var s = !0, l = !0;
    if (typeof a != "function")
      throw new TypeError(r);
    return t(o) && (s = "leading" in o ? !!o.leading : s, l = "trailing" in o ? !!o.trailing : l), e(a, i, {
      leading: s,
      maxWait: i,
      trailing: l
    });
  }
  return mu = n, mu;
}
var pS = dS();
const u3 = /* @__PURE__ */ ge(pS);
function ha(e) {
  "@babel/helpers - typeof";
  return ha = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ha(e);
}
function N0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ci(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? N0(Object(r), !0).forEach(function(n) {
      gS(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : N0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function gS(e, t, r) {
  return t = hS(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function hS(e) {
  var t = bS(e, "string");
  return ha(t) == "symbol" ? t : t + "";
}
function bS(e, t) {
  if (ha(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ha(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function vS(e, t) {
  return xS(e) || _S(e, t) || yS(e, t) || mS();
}
function mS() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yS(e, t) {
  if (e) {
    if (typeof e == "string") return j0(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return j0(e, t);
  }
}
function j0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function _S(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function xS(e) {
  if (Array.isArray(e)) return e;
}
var Br = /* @__PURE__ */ Ao(function(e, t) {
  var r = e.aspect, n = e.initialDimension, a = n === void 0 ? {
    width: -1,
    height: -1
  } : n, i = e.width, o = i === void 0 ? "100%" : i, s = e.height, l = s === void 0 ? "100%" : s, c = e.minWidth, u = c === void 0 ? 0 : c, f = e.minHeight, p = e.maxHeight, b = e.children, m = e.debounce, v = m === void 0 ? 0 : m, g = e.id, _ = e.className, x = e.onResize, A = e.style, w = A === void 0 ? {} : A, y = Ai(null), S = Ai();
  S.current = x, D8(t, function() {
    return Object.defineProperty(y.current, "current", {
      get: function() {
        return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), y.current;
      },
      configurable: !0
    });
  });
  var O = Z({
    containerWidth: a.width,
    containerHeight: a.height
  }), T = vS(O, 2), C = T[0], M = T[1], B = $8(function(j, $) {
    M(function(I) {
      var R = Math.round(j), q = Math.round($);
      return I.containerWidth === R && I.containerHeight === q ? I : {
        containerWidth: R,
        containerHeight: q
      };
    });
  }, []);
  To(function() {
    var j = function(L) {
      var H, X = L[0].contentRect, W = X.width, J = X.height;
      B(W, J), (H = S.current) === null || H === void 0 || H.call(S, W, J);
    };
    v > 0 && (j = u3(j, v, {
      trailing: !0,
      leading: !1
    }));
    var $ = new ResizeObserver(j), I = y.current.getBoundingClientRect(), R = I.width, q = I.height;
    return B(R, q), $.observe(y.current), function() {
      $.disconnect();
    };
  }, [B, v]);
  var N = Fd(function() {
    var j = C.containerWidth, $ = C.containerHeight;
    if (j < 0 || $ < 0)
      return null;
    bt(Ar(o) || Ar(l), `The width(%s) and height(%s) are both fixed numbers,
       maybe you don't need to use a ResponsiveContainer.`, o, l), bt(!r || r > 0, "The aspect(%s) must be greater than zero.", r);
    var I = Ar(o) ? j : o, R = Ar(l) ? $ : l;
    r && r > 0 && (I ? R = I / r : R && (I = R * r), p && R > p && (R = p)), bt(I > 0 || R > 0, `The width(%s) and height(%s) of chart should be greater than 0,
       please check the style of container, or the props width(%s) and height(%s),
       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the
       height and width.`, I, R, o, l, u, f, r);
    var q = !Array.isArray(b) && Rt(b.type).endsWith("Chart");
    return E.Children.map(b, function(k) {
      return /* @__PURE__ */ E.isValidElement(k) ? /* @__PURE__ */ Oe(k, ci({
        width: I,
        height: R
      }, q ? {
        style: ci({
          height: "100%",
          width: "100%",
          maxHeight: R,
          maxWidth: I
        }, k.props.style)
      } : {})) : k;
    });
  }, [r, b, l, p, f, u, C, o]);
  return /* @__PURE__ */ E.createElement("div", {
    id: g ? "".concat(g) : void 0,
    className: ie("recharts-responsive-container", _),
    style: ci(ci({}, w), {}, {
      width: o,
      height: l,
      minWidth: u,
      minHeight: f,
      maxHeight: p
    }),
    ref: y
  }, N);
}), Za = function(t) {
  return null;
};
Za.displayName = "Cell";
function ba(e) {
  "@babel/helpers - typeof";
  return ba = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ba(e);
}
function k0(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Rf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? k0(Object(r), !0).forEach(function(n) {
      SS(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : k0(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function SS(e, t, r) {
  return t = AS(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function AS(e) {
  var t = TS(e, "string");
  return ba(t) == "symbol" ? t : t + "";
}
function TS(e, t) {
  if (ba(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ba(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Wr = {
  widthCache: {},
  cacheCount: 0
}, wS = 2e3, OS = {
  position: "absolute",
  top: "-20000px",
  left: 0,
  padding: 0,
  margin: 0,
  border: "none",
  whiteSpace: "pre"
}, M0 = "recharts_measurement_span";
function PS(e) {
  var t = Rf({}, e);
  return Object.keys(t).forEach(function(r) {
    t[r] || delete t[r];
  }), t;
}
var na = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (t == null || Lr.isSsr)
    return {
      width: 0,
      height: 0
    };
  var n = PS(r), a = JSON.stringify({
    text: t,
    copyStyle: n
  });
  if (Wr.widthCache[a])
    return Wr.widthCache[a];
  try {
    var i = document.getElementById(M0);
    i || (i = document.createElement("span"), i.setAttribute("id", M0), i.setAttribute("aria-hidden", "true"), document.body.appendChild(i));
    var o = Rf(Rf({}, OS), n);
    Object.assign(i.style, o), i.textContent = "".concat(t);
    var s = i.getBoundingClientRect(), l = {
      width: s.width,
      height: s.height
    };
    return Wr.widthCache[a] = l, ++Wr.cacheCount > wS && (Wr.cacheCount = 0, Wr.widthCache = {}), l;
  } catch {
    return {
      width: 0,
      height: 0
    };
  }
}, BS = function(t) {
  return {
    top: t.top + window.scrollY - document.documentElement.clientTop,
    left: t.left + window.scrollX - document.documentElement.clientLeft
  };
};
function va(e) {
  "@babel/helpers - typeof";
  return va = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, va(e);
}
function $i(e, t) {
  return jS(e) || NS(e, t) || CS(e, t) || ES();
}
function ES() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function CS(e, t) {
  if (e) {
    if (typeof e == "string") return I0(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return I0(e, t);
  }
}
function I0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function NS(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t === 0) {
        if (Object(r) !== r) return;
        l = !1;
      } else for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function jS(e) {
  if (Array.isArray(e)) return e;
}
function kS(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function $0(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, IS(n.key), n);
  }
}
function MS(e, t, r) {
  return t && $0(e.prototype, t), r && $0(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function IS(e) {
  var t = $S(e, "string");
  return va(t) == "symbol" ? t : t + "";
}
function $S(e, t) {
  if (va(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (va(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var D0 = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, R0 = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/, DS = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/, RS = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/, f3 = {
  cm: 96 / 2.54,
  mm: 96 / 25.4,
  pt: 96 / 72,
  pc: 96 / 6,
  in: 96,
  Q: 96 / (2.54 * 40),
  px: 1
}, LS = Object.keys(f3), Vr = "NaN";
function qS(e, t) {
  return e * f3[t];
}
var ui = /* @__PURE__ */ (function() {
  function e(t, r) {
    kS(this, e), this.num = t, this.unit = r, this.num = t, this.unit = r, Number.isNaN(t) && (this.unit = ""), r !== "" && !DS.test(r) && (this.num = NaN, this.unit = ""), LS.includes(r) && (this.num = qS(t, r), this.unit = "px");
  }
  return MS(e, [{
    key: "add",
    value: function(r) {
      return this.unit !== r.unit ? new e(NaN, "") : new e(this.num + r.num, this.unit);
    }
  }, {
    key: "subtract",
    value: function(r) {
      return this.unit !== r.unit ? new e(NaN, "") : new e(this.num - r.num, this.unit);
    }
  }, {
    key: "multiply",
    value: function(r) {
      return this.unit !== "" && r.unit !== "" && this.unit !== r.unit ? new e(NaN, "") : new e(this.num * r.num, this.unit || r.unit);
    }
  }, {
    key: "divide",
    value: function(r) {
      return this.unit !== "" && r.unit !== "" && this.unit !== r.unit ? new e(NaN, "") : new e(this.num / r.num, this.unit || r.unit);
    }
  }, {
    key: "toString",
    value: function() {
      return "".concat(this.num).concat(this.unit);
    }
  }, {
    key: "isNaN",
    value: function() {
      return Number.isNaN(this.num);
    }
  }], [{
    key: "parse",
    value: function(r) {
      var n, a = (n = RS.exec(r)) !== null && n !== void 0 ? n : [], i = $i(a, 3), o = i[1], s = i[2];
      return new e(parseFloat(o), s ?? "");
    }
  }]);
})();
function d3(e) {
  if (e.includes(Vr))
    return Vr;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r, n = (r = D0.exec(t)) !== null && r !== void 0 ? r : [], a = $i(n, 4), i = a[1], o = a[2], s = a[3], l = ui.parse(i ?? ""), c = ui.parse(s ?? ""), u = o === "*" ? l.multiply(c) : l.divide(c);
    if (u.isNaN())
      return Vr;
    t = t.replace(D0, u.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var f, p = (f = R0.exec(t)) !== null && f !== void 0 ? f : [], b = $i(p, 4), m = b[1], v = b[2], g = b[3], _ = ui.parse(m ?? ""), x = ui.parse(g ?? ""), A = v === "+" ? _.add(x) : _.subtract(x);
    if (A.isNaN())
      return Vr;
    t = t.replace(R0, A.toString());
  }
  return t;
}
var L0 = /\(([^()]*)\)/;
function FS(e) {
  for (var t = e; t.includes("("); ) {
    var r = L0.exec(t), n = $i(r, 2), a = n[1];
    t = t.replace(L0, d3(a));
  }
  return t;
}
function zS(e) {
  var t = e.replace(/\s+/g, "");
  return t = FS(t), t = d3(t), t;
}
function KS(e) {
  try {
    return zS(e);
  } catch {
    return Vr;
  }
}
function yu(e) {
  var t = KS(e.slice(5, -1));
  return t === Vr ? "" : t;
}
var WS = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"], US = ["dx", "dy", "angle", "className", "breakAll"];
function Lf() {
  return Lf = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Lf.apply(this, arguments);
}
function q0(e, t) {
  if (e == null) return {};
  var r = HS(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function HS(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function F0(e, t) {
  return YS(e) || XS(e, t) || VS(e, t) || GS();
}
function GS() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function VS(e, t) {
  if (e) {
    if (typeof e == "string") return z0(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return z0(e, t);
  }
}
function z0(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function XS(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t === 0) {
        if (Object(r) !== r) return;
        l = !1;
      } else for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function YS(e) {
  if (Array.isArray(e)) return e;
}
var p3 = /[ \f\n\r\t\v\u2028\u2029]+/, g3 = function(t) {
  var r = t.children, n = t.breakAll, a = t.style;
  try {
    var i = [];
    re(r) || (n ? i = r.toString().split("") : i = r.toString().split(p3));
    var o = i.map(function(l) {
      return {
        word: l,
        width: na(l, a).width
      };
    }), s = n ? 0 : na(" ", a).width;
    return {
      wordsWithComputedWidth: o,
      spaceWidth: s
    };
  } catch {
    return null;
  }
}, JS = function(t, r, n, a, i) {
  var o = t.maxLines, s = t.children, l = t.style, c = t.breakAll, u = z(o), f = s, p = function() {
    var I = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
    return I.reduce(function(R, q) {
      var k = q.word, L = q.width, H = R[R.length - 1];
      if (H && (a == null || i || H.width + L + n < Number(a)))
        H.words.push(k), H.width += L + n;
      else {
        var X = {
          words: [k],
          width: L
        };
        R.push(X);
      }
      return R;
    }, []);
  }, b = p(r), m = function(I) {
    return I.reduce(function(R, q) {
      return R.width > q.width ? R : q;
    });
  };
  if (!u)
    return b;
  for (var v = "…", g = function(I) {
    var R = f.slice(0, I), q = g3({
      breakAll: c,
      style: l,
      children: R + v
    }).wordsWithComputedWidth, k = p(q), L = k.length > o || m(k).width > Number(a);
    return [L, k];
  }, _ = 0, x = f.length - 1, A = 0, w; _ <= x && A <= f.length - 1; ) {
    var y = Math.floor((_ + x) / 2), S = y - 1, O = g(S), T = F0(O, 2), C = T[0], M = T[1], B = g(y), N = F0(B, 1), j = N[0];
    if (!C && !j && (_ = y + 1), C && j && (x = y - 1), !C && j) {
      w = M;
      break;
    }
    A++;
  }
  return w || b;
}, K0 = function(t) {
  var r = re(t) ? [] : t.toString().split(p3);
  return [{
    words: r
  }];
}, ZS = function(t) {
  var r = t.width, n = t.scaleToFit, a = t.children, i = t.style, o = t.breakAll, s = t.maxLines;
  if ((r || n) && !Lr.isSsr) {
    var l, c, u = g3({
      breakAll: o,
      children: a,
      style: i
    });
    if (u) {
      var f = u.wordsWithComputedWidth, p = u.spaceWidth;
      l = f, c = p;
    } else
      return K0(a);
    return JS({
      breakAll: o,
      children: a,
      maxLines: s,
      style: i
    }, l, c, r, n);
  }
  return K0(a);
}, W0 = "#808080", jr = function(t) {
  var r = t.x, n = r === void 0 ? 0 : r, a = t.y, i = a === void 0 ? 0 : a, o = t.lineHeight, s = o === void 0 ? "1em" : o, l = t.capHeight, c = l === void 0 ? "0.71em" : l, u = t.scaleToFit, f = u === void 0 ? !1 : u, p = t.textAnchor, b = p === void 0 ? "start" : p, m = t.verticalAnchor, v = m === void 0 ? "end" : m, g = t.fill, _ = g === void 0 ? W0 : g, x = q0(t, WS), A = Fd(function() {
    return ZS({
      breakAll: x.breakAll,
      children: x.children,
      maxLines: x.maxLines,
      scaleToFit: f,
      style: x.style,
      width: x.width
    });
  }, [x.breakAll, x.children, x.maxLines, f, x.style, x.width]), w = x.dx, y = x.dy, S = x.angle, O = x.className, T = x.breakAll, C = q0(x, US);
  if (!Ie(n) || !Ie(i))
    return null;
  var M = n + (z(w) ? w : 0), B = i + (z(y) ? y : 0), N;
  switch (v) {
    case "start":
      N = yu("calc(".concat(c, ")"));
      break;
    case "middle":
      N = yu("calc(".concat((A.length - 1) / 2, " * -").concat(s, " + (").concat(c, " / 2))"));
      break;
    default:
      N = yu("calc(".concat(A.length - 1, " * -").concat(s, ")"));
      break;
  }
  var j = [];
  if (f) {
    var $ = A[0].width, I = x.width;
    j.push("scale(".concat((z(I) ? I / $ : 1) / $, ")"));
  }
  return S && j.push("rotate(".concat(S, ", ").concat(M, ", ").concat(B, ")")), j.length && (C.transform = j.join(" ")), /* @__PURE__ */ E.createElement("text", Lf({}, G(C, !0), {
    x: M,
    y: B,
    className: ie("recharts-text", O),
    textAnchor: b,
    fill: _.includes("url") ? W0 : _
  }), A.map(function(R, q) {
    var k = R.words.join(T ? "" : " ");
    return (
      // duplicate words will cause duplicate keys
      // eslint-disable-next-line react/no-array-index-key
      /* @__PURE__ */ E.createElement("tspan", {
        x: M,
        dy: q === 0 ? N : s,
        key: "".concat(k, "-").concat(q)
      }, k)
    );
  }));
};
function lr(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function QS(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function gp(e) {
  let t, r, n;
  e.length !== 2 ? (t = lr, r = (s, l) => lr(e(s), l), n = (s, l) => e(s) - l) : (t = e === lr || e === QS ? e : eA, r = e, n = e);
  function a(s, l, c = 0, u = s.length) {
    if (c < u) {
      if (t(l, l) !== 0) return u;
      do {
        const f = c + u >>> 1;
        r(s[f], l) < 0 ? c = f + 1 : u = f;
      } while (c < u);
    }
    return c;
  }
  function i(s, l, c = 0, u = s.length) {
    if (c < u) {
      if (t(l, l) !== 0) return u;
      do {
        const f = c + u >>> 1;
        r(s[f], l) <= 0 ? c = f + 1 : u = f;
      } while (c < u);
    }
    return c;
  }
  function o(s, l, c = 0, u = s.length) {
    const f = a(s, l, c, u - 1);
    return f > c && n(s[f - 1], l) > -n(s[f], l) ? f - 1 : f;
  }
  return { left: a, center: o, right: i };
}
function eA() {
  return 0;
}
function h3(e) {
  return e === null ? NaN : +e;
}
function* tA(e, t) {
  for (let r of e)
    r != null && (r = +r) >= r && (yield r);
}
const rA = gp(lr), Qa = rA.right;
gp(h3).center;
class U0 extends Map {
  constructor(t, r = iA) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: r } }), t != null) for (const [n, a] of t) this.set(n, a);
  }
  get(t) {
    return super.get(H0(this, t));
  }
  has(t) {
    return super.has(H0(this, t));
  }
  set(t, r) {
    return super.set(nA(this, t), r);
  }
  delete(t) {
    return super.delete(aA(this, t));
  }
}
function H0({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function nA({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function aA({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) && (r = e.get(n), e.delete(n)), r;
}
function iA(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function oA(e = lr) {
  if (e === lr) return b3;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function b3(e, t) {
  return (e == null || !(e >= e)) - (t == null || !(t >= t)) || (e < t ? -1 : e > t ? 1 : 0);
}
const sA = Math.sqrt(50), lA = Math.sqrt(10), cA = Math.sqrt(2);
function Di(e, t, r) {
  const n = (t - e) / Math.max(0, r), a = Math.floor(Math.log10(n)), i = n / Math.pow(10, a), o = i >= sA ? 10 : i >= lA ? 5 : i >= cA ? 2 : 1;
  let s, l, c;
  return a < 0 ? (c = Math.pow(10, -a) / o, s = Math.round(e * c), l = Math.round(t * c), s / c < e && ++s, l / c > t && --l, c = -c) : (c = Math.pow(10, a) * o, s = Math.round(e / c), l = Math.round(t / c), s * c < e && ++s, l * c > t && --l), l < s && 0.5 <= r && r < 2 ? Di(e, t, r * 2) : [s, l, c];
}
function qf(e, t, r) {
  if (t = +t, e = +e, r = +r, !(r > 0)) return [];
  if (e === t) return [e];
  const n = t < e, [a, i, o] = n ? Di(t, e, r) : Di(e, t, r);
  if (!(i >= a)) return [];
  const s = i - a + 1, l = new Array(s);
  if (n)
    if (o < 0) for (let c = 0; c < s; ++c) l[c] = (i - c) / -o;
    else for (let c = 0; c < s; ++c) l[c] = (i - c) * o;
  else if (o < 0) for (let c = 0; c < s; ++c) l[c] = (a + c) / -o;
  else for (let c = 0; c < s; ++c) l[c] = (a + c) * o;
  return l;
}
function Ff(e, t, r) {
  return t = +t, e = +e, r = +r, Di(e, t, r)[2];
}
function zf(e, t, r) {
  t = +t, e = +e, r = +r;
  const n = t < e, a = n ? Ff(t, e, r) : Ff(e, t, r);
  return (n ? -1 : 1) * (a < 0 ? 1 / -a : a);
}
function G0(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || r === void 0 && n >= n) && (r = n);
  return r;
}
function V0(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || r === void 0 && n >= n) && (r = n);
  return r;
}
function v3(e, t, r = 0, n = 1 / 0, a) {
  if (t = Math.floor(t), r = Math.floor(Math.max(0, r)), n = Math.floor(Math.min(e.length - 1, n)), !(r <= t && t <= n)) return e;
  for (a = a === void 0 ? b3 : oA(a); n > r; ) {
    if (n - r > 600) {
      const l = n - r + 1, c = t - r + 1, u = Math.log(l), f = 0.5 * Math.exp(2 * u / 3), p = 0.5 * Math.sqrt(u * f * (l - f) / l) * (c - l / 2 < 0 ? -1 : 1), b = Math.max(r, Math.floor(t - c * f / l + p)), m = Math.min(n, Math.floor(t + (l - c) * f / l + p));
      v3(e, t, b, m, a);
    }
    const i = e[t];
    let o = r, s = n;
    for (Un(e, r, t), a(e[n], i) > 0 && Un(e, r, n); o < s; ) {
      for (Un(e, o, s), ++o, --s; a(e[o], i) < 0; ) ++o;
      for (; a(e[s], i) > 0; ) --s;
    }
    a(e[r], i) === 0 ? Un(e, r, s) : (++s, Un(e, s, n)), s <= t && (r = s + 1), t <= s && (n = s - 1);
  }
  return e;
}
function Un(e, t, r) {
  const n = e[t];
  e[t] = e[r], e[r] = n;
}
function uA(e, t, r) {
  if (e = Float64Array.from(tA(e)), !(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return V0(e);
    if (t >= 1) return G0(e);
    var n, a = (n - 1) * t, i = Math.floor(a), o = G0(v3(e, i).subarray(0, i + 1)), s = V0(e.subarray(i + 1));
    return o + (s - o) * (a - i);
  }
}
function fA(e, t, r = h3) {
  if (!(!(n = e.length) || isNaN(t = +t))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n, a = (n - 1) * t, i = Math.floor(a), o = +r(e[i], i, e), s = +r(e[i + 1], i + 1, e);
    return o + (s - o) * (a - i);
  }
}
function dA(e, t, r) {
  e = +e, t = +t, r = (a = arguments.length) < 2 ? (t = e, e = 0, 1) : a < 3 ? 1 : +r;
  for (var n = -1, a = Math.max(0, Math.ceil((t - e) / r)) | 0, i = new Array(a); ++n < a; )
    i[n] = e + n * r;
  return i;
}
function ft(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function Zt(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
      break;
    }
  }
  return this;
}
const Kf = Symbol("implicit");
function hp() {
  var e = new U0(), t = [], r = [], n = Kf;
  function a(i) {
    let o = e.get(i);
    if (o === void 0) {
      if (n !== Kf) return n;
      e.set(i, o = t.push(i) - 1);
    }
    return r[o % r.length];
  }
  return a.domain = function(i) {
    if (!arguments.length) return t.slice();
    t = [], e = new U0();
    for (const o of i)
      e.has(o) || e.set(o, t.push(o) - 1);
    return a;
  }, a.range = function(i) {
    return arguments.length ? (r = Array.from(i), a) : r.slice();
  }, a.unknown = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, a.copy = function() {
    return hp(t, r).unknown(n);
  }, ft.apply(a, arguments), a;
}
function ma() {
  var e = hp().unknown(void 0), t = e.domain, r = e.range, n = 0, a = 1, i, o, s = !1, l = 0, c = 0, u = 0.5;
  delete e.unknown;
  function f() {
    var p = t().length, b = a < n, m = b ? a : n, v = b ? n : a;
    i = (v - m) / Math.max(1, p - l + c * 2), s && (i = Math.floor(i)), m += (v - m - i * (p - l)) * u, o = i * (1 - l), s && (m = Math.round(m), o = Math.round(o));
    var g = dA(p).map(function(_) {
      return m + i * _;
    });
    return r(b ? g.reverse() : g);
  }
  return e.domain = function(p) {
    return arguments.length ? (t(p), f()) : t();
  }, e.range = function(p) {
    return arguments.length ? ([n, a] = p, n = +n, a = +a, f()) : [n, a];
  }, e.rangeRound = function(p) {
    return [n, a] = p, n = +n, a = +a, s = !0, f();
  }, e.bandwidth = function() {
    return o;
  }, e.step = function() {
    return i;
  }, e.round = function(p) {
    return arguments.length ? (s = !!p, f()) : s;
  }, e.padding = function(p) {
    return arguments.length ? (l = Math.min(1, c = +p), f()) : l;
  }, e.paddingInner = function(p) {
    return arguments.length ? (l = Math.min(1, p), f()) : l;
  }, e.paddingOuter = function(p) {
    return arguments.length ? (c = +p, f()) : c;
  }, e.align = function(p) {
    return arguments.length ? (u = Math.max(0, Math.min(1, p)), f()) : u;
  }, e.copy = function() {
    return ma(t(), [n, a]).round(s).paddingInner(l).paddingOuter(c).align(u);
  }, ft.apply(f(), arguments);
}
function m3(e) {
  var t = e.copy;
  return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
    return m3(t());
  }, e;
}
function aa() {
  return m3(ma.apply(null, arguments).paddingInner(1));
}
function bp(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function y3(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function ei() {
}
var ya = 0.7, Ri = 1 / ya, rn = "\\s*([+-]?\\d+)\\s*", _a = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Tt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", pA = /^#([0-9a-f]{3,8})$/, gA = new RegExp(`^rgb\\(${rn},${rn},${rn}\\)$`), hA = new RegExp(`^rgb\\(${Tt},${Tt},${Tt}\\)$`), bA = new RegExp(`^rgba\\(${rn},${rn},${rn},${_a}\\)$`), vA = new RegExp(`^rgba\\(${Tt},${Tt},${Tt},${_a}\\)$`), mA = new RegExp(`^hsl\\(${_a},${Tt},${Tt}\\)$`), yA = new RegExp(`^hsla\\(${_a},${Tt},${Tt},${_a}\\)$`), X0 = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
bp(ei, xa, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Y0,
  // Deprecated! Use color.formatHex.
  formatHex: Y0,
  formatHex8: _A,
  formatHsl: xA,
  formatRgb: J0,
  toString: J0
});
function Y0() {
  return this.rgb().formatHex();
}
function _A() {
  return this.rgb().formatHex8();
}
function xA() {
  return _3(this).formatHsl();
}
function J0() {
  return this.rgb().formatRgb();
}
function xa(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = pA.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Z0(t) : r === 3 ? new Je(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? fi(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? fi(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = gA.exec(e)) ? new Je(t[1], t[2], t[3], 1) : (t = hA.exec(e)) ? new Je(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = bA.exec(e)) ? fi(t[1], t[2], t[3], t[4]) : (t = vA.exec(e)) ? fi(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = mA.exec(e)) ? tb(t[1], t[2] / 100, t[3] / 100, 1) : (t = yA.exec(e)) ? tb(t[1], t[2] / 100, t[3] / 100, t[4]) : X0.hasOwnProperty(e) ? Z0(X0[e]) : e === "transparent" ? new Je(NaN, NaN, NaN, 0) : null;
}
function Z0(e) {
  return new Je(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function fi(e, t, r, n) {
  return n <= 0 && (e = t = r = NaN), new Je(e, t, r, n);
}
function SA(e) {
  return e instanceof ei || (e = xa(e)), e ? (e = e.rgb(), new Je(e.r, e.g, e.b, e.opacity)) : new Je();
}
function Wf(e, t, r, n) {
  return arguments.length === 1 ? SA(e) : new Je(e, t, r, n ?? 1);
}
function Je(e, t, r, n) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +n;
}
bp(Je, Wf, y3(ei, {
  brighter(e) {
    return e = e == null ? Ri : Math.pow(Ri, e), new Je(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ya : Math.pow(ya, e), new Je(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Je(Er(this.r), Er(this.g), Er(this.b), Li(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Q0,
  // Deprecated! Use color.formatHex.
  formatHex: Q0,
  formatHex8: AA,
  formatRgb: eb,
  toString: eb
}));
function Q0() {
  return `#${Tr(this.r)}${Tr(this.g)}${Tr(this.b)}`;
}
function AA() {
  return `#${Tr(this.r)}${Tr(this.g)}${Tr(this.b)}${Tr((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function eb() {
  const e = Li(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Er(this.r)}, ${Er(this.g)}, ${Er(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Li(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Er(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Tr(e) {
  return e = Er(e), (e < 16 ? "0" : "") + e.toString(16);
}
function tb(e, t, r, n) {
  return n <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new gt(e, t, r, n);
}
function _3(e) {
  if (e instanceof gt) return new gt(e.h, e.s, e.l, e.opacity);
  if (e instanceof ei || (e = xa(e)), !e) return new gt();
  if (e instanceof gt) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, n = e.b / 255, a = Math.min(t, r, n), i = Math.max(t, r, n), o = NaN, s = i - a, l = (i + a) / 2;
  return s ? (t === i ? o = (r - n) / s + (r < n) * 6 : r === i ? o = (n - t) / s + 2 : o = (t - r) / s + 4, s /= l < 0.5 ? i + a : 2 - i - a, o *= 60) : s = l > 0 && l < 1 ? 0 : o, new gt(o, s, l, e.opacity);
}
function TA(e, t, r, n) {
  return arguments.length === 1 ? _3(e) : new gt(e, t, r, n ?? 1);
}
function gt(e, t, r, n) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +n;
}
bp(gt, TA, y3(ei, {
  brighter(e) {
    return e = e == null ? Ri : Math.pow(Ri, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ya : Math.pow(ya, e), new gt(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, n = r + (r < 0.5 ? r : 1 - r) * t, a = 2 * r - n;
    return new Je(
      _u(e >= 240 ? e - 240 : e + 120, a, n),
      _u(e, a, n),
      _u(e < 120 ? e + 240 : e - 120, a, n),
      this.opacity
    );
  },
  clamp() {
    return new gt(rb(this.h), di(this.s), di(this.l), Li(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Li(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${rb(this.h)}, ${di(this.s) * 100}%, ${di(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function rb(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function di(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function _u(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const vp = (e) => () => e;
function wA(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function OA(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(n) {
    return Math.pow(e + n * t, r);
  };
}
function PA(e) {
  return (e = +e) == 1 ? x3 : function(t, r) {
    return r - t ? OA(t, r, e) : vp(isNaN(t) ? r : t);
  };
}
function x3(e, t) {
  var r = t - e;
  return r ? wA(e, r) : vp(isNaN(e) ? t : e);
}
const nb = (function e(t) {
  var r = PA(t);
  function n(a, i) {
    var o = r((a = Wf(a)).r, (i = Wf(i)).r), s = r(a.g, i.g), l = r(a.b, i.b), c = x3(a.opacity, i.opacity);
    return function(u) {
      return a.r = o(u), a.g = s(u), a.b = l(u), a.opacity = c(u), a + "";
    };
  }
  return n.gamma = e, n;
})(1);
function BA(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, n = t.slice(), a;
  return function(i) {
    for (a = 0; a < r; ++a) n[a] = e[a] * (1 - i) + t[a] * i;
    return n;
  };
}
function EA(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function CA(e, t) {
  var r = t ? t.length : 0, n = e ? Math.min(r, e.length) : 0, a = new Array(n), i = new Array(r), o;
  for (o = 0; o < n; ++o) a[o] = Rn(e[o], t[o]);
  for (; o < r; ++o) i[o] = t[o];
  return function(s) {
    for (o = 0; o < n; ++o) i[o] = a[o](s);
    return i;
  };
}
function NA(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(n) {
    return r.setTime(e * (1 - n) + t * n), r;
  };
}
function qi(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function jA(e, t) {
  var r = {}, n = {}, a;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (a in t)
    a in e ? r[a] = Rn(e[a], t[a]) : n[a] = t[a];
  return function(i) {
    for (a in r) n[a] = r[a](i);
    return n;
  };
}
var Uf = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, xu = new RegExp(Uf.source, "g");
function kA(e) {
  return function() {
    return e;
  };
}
function MA(e) {
  return function(t) {
    return e(t) + "";
  };
}
function IA(e, t) {
  var r = Uf.lastIndex = xu.lastIndex = 0, n, a, i, o = -1, s = [], l = [];
  for (e = e + "", t = t + ""; (n = Uf.exec(e)) && (a = xu.exec(t)); )
    (i = a.index) > r && (i = t.slice(r, i), s[o] ? s[o] += i : s[++o] = i), (n = n[0]) === (a = a[0]) ? s[o] ? s[o] += a : s[++o] = a : (s[++o] = null, l.push({ i: o, x: qi(n, a) })), r = xu.lastIndex;
  return r < t.length && (i = t.slice(r), s[o] ? s[o] += i : s[++o] = i), s.length < 2 ? l[0] ? MA(l[0].x) : kA(t) : (t = l.length, function(c) {
    for (var u = 0, f; u < t; ++u) s[(f = l[u]).i] = f.x(c);
    return s.join("");
  });
}
function Rn(e, t) {
  var r = typeof t, n;
  return t == null || r === "boolean" ? vp(t) : (r === "number" ? qi : r === "string" ? (n = xa(t)) ? (t = n, nb) : IA : t instanceof xa ? nb : t instanceof Date ? NA : EA(t) ? BA : Array.isArray(t) ? CA : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? jA : qi)(e, t);
}
function mp(e, t) {
  return e = +e, t = +t, function(r) {
    return Math.round(e * (1 - r) + t * r);
  };
}
function $A(e, t) {
  t === void 0 && (t = e, e = Rn);
  for (var r = 0, n = t.length - 1, a = t[0], i = new Array(n < 0 ? 0 : n); r < n; ) i[r] = e(a, a = t[++r]);
  return function(o) {
    var s = Math.max(0, Math.min(n - 1, Math.floor(o *= n)));
    return i[s](o - s);
  };
}
function DA(e) {
  return function() {
    return e;
  };
}
function Fi(e) {
  return +e;
}
var ab = [0, 1];
function Ge(e) {
  return e;
}
function Hf(e, t) {
  return (t -= e = +e) ? function(r) {
    return (r - e) / t;
  } : DA(isNaN(t) ? NaN : 0.5);
}
function RA(e, t) {
  var r;
  return e > t && (r = e, e = t, t = r), function(n) {
    return Math.max(e, Math.min(t, n));
  };
}
function LA(e, t, r) {
  var n = e[0], a = e[1], i = t[0], o = t[1];
  return a < n ? (n = Hf(a, n), i = r(o, i)) : (n = Hf(n, a), i = r(i, o)), function(s) {
    return i(n(s));
  };
}
function qA(e, t, r) {
  var n = Math.min(e.length, t.length) - 1, a = new Array(n), i = new Array(n), o = -1;
  for (e[n] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < n; )
    a[o] = Hf(e[o], e[o + 1]), i[o] = r(t[o], t[o + 1]);
  return function(s) {
    var l = Qa(e, s, 1, n) - 1;
    return i[l](a[l](s));
  };
}
function ti(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function Lo() {
  var e = ab, t = ab, r = Rn, n, a, i, o = Ge, s, l, c;
  function u() {
    var p = Math.min(e.length, t.length);
    return o !== Ge && (o = RA(e[0], e[p - 1])), s = p > 2 ? qA : LA, l = c = null, f;
  }
  function f(p) {
    return p == null || isNaN(p = +p) ? i : (l || (l = s(e.map(n), t, r)))(n(o(p)));
  }
  return f.invert = function(p) {
    return o(a((c || (c = s(t, e.map(n), qi)))(p)));
  }, f.domain = function(p) {
    return arguments.length ? (e = Array.from(p, Fi), u()) : e.slice();
  }, f.range = function(p) {
    return arguments.length ? (t = Array.from(p), u()) : t.slice();
  }, f.rangeRound = function(p) {
    return t = Array.from(p), r = mp, u();
  }, f.clamp = function(p) {
    return arguments.length ? (o = p ? !0 : Ge, u()) : o !== Ge;
  }, f.interpolate = function(p) {
    return arguments.length ? (r = p, u()) : r;
  }, f.unknown = function(p) {
    return arguments.length ? (i = p, f) : i;
  }, function(p, b) {
    return n = p, a = b, u();
  };
}
function yp() {
  return Lo()(Ge, Ge);
}
function FA(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function zi(e, t) {
  if ((r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e")) < 0) return null;
  var r, n = e.slice(0, r);
  return [
    n.length > 1 ? n[0] + n.slice(2) : n,
    +e.slice(r + 1)
  ];
}
function fn(e) {
  return e = zi(Math.abs(e)), e ? e[1] : NaN;
}
function zA(e, t) {
  return function(r, n) {
    for (var a = r.length, i = [], o = 0, s = e[0], l = 0; a > 0 && s > 0 && (l + s + 1 > n && (s = Math.max(1, n - l)), i.push(r.substring(a -= s, a + s)), !((l += s + 1) > n)); )
      s = e[o = (o + 1) % e.length];
    return i.reverse().join(t);
  };
}
function KA(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(r) {
      return e[+r];
    });
  };
}
var WA = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Sa(e) {
  if (!(t = WA.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new _p({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
Sa.prototype = _p.prototype;
function _p(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
_p.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function UA(e) {
  e: for (var t = e.length, r = 1, n = -1, a; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = a = r;
        break;
      case "0":
        n === 0 && (n = r), a = r;
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(a + 1) : e;
}
var S3;
function HA(e, t) {
  var r = zi(e, t);
  if (!r) return e + "";
  var n = r[0], a = r[1], i = a - (S3 = Math.max(-8, Math.min(8, Math.floor(a / 3))) * 3) + 1, o = n.length;
  return i === o ? n : i > o ? n + new Array(i - o + 1).join("0") : i > 0 ? n.slice(0, i) + "." + n.slice(i) : "0." + new Array(1 - i).join("0") + zi(e, Math.max(0, t + i - 1))[0];
}
function ib(e, t) {
  var r = zi(e, t);
  if (!r) return e + "";
  var n = r[0], a = r[1];
  return a < 0 ? "0." + new Array(-a).join("0") + n : n.length > a + 1 ? n.slice(0, a + 1) + "." + n.slice(a + 1) : n + new Array(a - n.length + 2).join("0");
}
const ob = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: FA,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => ib(e * 100, t),
  r: ib,
  s: HA,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function sb(e) {
  return e;
}
var lb = Array.prototype.map, cb = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function GA(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? sb : zA(lb.call(e.grouping, Number), e.thousands + ""), r = e.currency === void 0 ? "" : e.currency[0] + "", n = e.currency === void 0 ? "" : e.currency[1] + "", a = e.decimal === void 0 ? "." : e.decimal + "", i = e.numerals === void 0 ? sb : KA(lb.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", l = e.nan === void 0 ? "NaN" : e.nan + "";
  function c(f) {
    f = Sa(f);
    var p = f.fill, b = f.align, m = f.sign, v = f.symbol, g = f.zero, _ = f.width, x = f.comma, A = f.precision, w = f.trim, y = f.type;
    y === "n" ? (x = !0, y = "g") : ob[y] || (A === void 0 && (A = 12), w = !0, y = "g"), (g || p === "0" && b === "=") && (g = !0, p = "0", b = "=");
    var S = v === "$" ? r : v === "#" && /[boxX]/.test(y) ? "0" + y.toLowerCase() : "", O = v === "$" ? n : /[%p]/.test(y) ? o : "", T = ob[y], C = /[defgprs%]/.test(y);
    A = A === void 0 ? 6 : /[gprs]/.test(y) ? Math.max(1, Math.min(21, A)) : Math.max(0, Math.min(20, A));
    function M(B) {
      var N = S, j = O, $, I, R;
      if (y === "c")
        j = T(B) + j, B = "";
      else {
        B = +B;
        var q = B < 0 || 1 / B < 0;
        if (B = isNaN(B) ? l : T(Math.abs(B), A), w && (B = UA(B)), q && +B == 0 && m !== "+" && (q = !1), N = (q ? m === "(" ? m : s : m === "-" || m === "(" ? "" : m) + N, j = (y === "s" ? cb[8 + S3 / 3] : "") + j + (q && m === "(" ? ")" : ""), C) {
          for ($ = -1, I = B.length; ++$ < I; )
            if (R = B.charCodeAt($), 48 > R || R > 57) {
              j = (R === 46 ? a + B.slice($ + 1) : B.slice($)) + j, B = B.slice(0, $);
              break;
            }
        }
      }
      x && !g && (B = t(B, 1 / 0));
      var k = N.length + B.length + j.length, L = k < _ ? new Array(_ - k + 1).join(p) : "";
      switch (x && g && (B = t(L + B, L.length ? _ - j.length : 1 / 0), L = ""), b) {
        case "<":
          B = N + B + j + L;
          break;
        case "=":
          B = N + L + B + j;
          break;
        case "^":
          B = L.slice(0, k = L.length >> 1) + N + B + j + L.slice(k);
          break;
        default:
          B = L + N + B + j;
          break;
      }
      return i(B);
    }
    return M.toString = function() {
      return f + "";
    }, M;
  }
  function u(f, p) {
    var b = c((f = Sa(f), f.type = "f", f)), m = Math.max(-8, Math.min(8, Math.floor(fn(p) / 3))) * 3, v = Math.pow(10, -m), g = cb[8 + m / 3];
    return function(_) {
      return b(v * _) + g;
    };
  }
  return {
    format: c,
    formatPrefix: u
  };
}
var pi, xp, A3;
VA({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function VA(e) {
  return pi = GA(e), xp = pi.format, A3 = pi.formatPrefix, pi;
}
function XA(e) {
  return Math.max(0, -fn(Math.abs(e)));
}
function YA(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(fn(t) / 3))) * 3 - fn(Math.abs(e)));
}
function JA(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, fn(t) - fn(e)) + 1;
}
function T3(e, t, r, n) {
  var a = zf(e, t, r), i;
  switch (n = Sa(n ?? ",f"), n.type) {
    case "s": {
      var o = Math.max(Math.abs(e), Math.abs(t));
      return n.precision == null && !isNaN(i = YA(a, o)) && (n.precision = i), A3(n, o);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null && !isNaN(i = JA(a, Math.max(Math.abs(e), Math.abs(t)))) && (n.precision = i - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null && !isNaN(i = XA(a)) && (n.precision = i - (n.type === "%") * 2);
      break;
    }
  }
  return xp(n);
}
function fr(e) {
  var t = e.domain;
  return e.ticks = function(r) {
    var n = t();
    return qf(n[0], n[n.length - 1], r ?? 10);
  }, e.tickFormat = function(r, n) {
    var a = t();
    return T3(a[0], a[a.length - 1], r ?? 10, n);
  }, e.nice = function(r) {
    r == null && (r = 10);
    var n = t(), a = 0, i = n.length - 1, o = n[a], s = n[i], l, c, u = 10;
    for (s < o && (c = o, o = s, s = c, c = a, a = i, i = c); u-- > 0; ) {
      if (c = Ff(o, s, r), c === l)
        return n[a] = o, n[i] = s, t(n);
      if (c > 0)
        o = Math.floor(o / c) * c, s = Math.ceil(s / c) * c;
      else if (c < 0)
        o = Math.ceil(o * c) / c, s = Math.floor(s * c) / c;
      else
        break;
      l = c;
    }
    return e;
  }, e;
}
function Ki() {
  var e = yp();
  return e.copy = function() {
    return ti(e, Ki());
  }, ft.apply(e, arguments), fr(e);
}
function w3(e) {
  var t;
  function r(n) {
    return n == null || isNaN(n = +n) ? t : n;
  }
  return r.invert = r, r.domain = r.range = function(n) {
    return arguments.length ? (e = Array.from(n, Fi), r) : e.slice();
  }, r.unknown = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.copy = function() {
    return w3(e).unknown(t);
  }, e = arguments.length ? Array.from(e, Fi) : [0, 1], fr(r);
}
function O3(e, t) {
  e = e.slice();
  var r = 0, n = e.length - 1, a = e[r], i = e[n], o;
  return i < a && (o = r, r = n, n = o, o = a, a = i, i = o), e[r] = t.floor(a), e[n] = t.ceil(i), e;
}
function ub(e) {
  return Math.log(e);
}
function fb(e) {
  return Math.exp(e);
}
function ZA(e) {
  return -Math.log(-e);
}
function QA(e) {
  return -Math.exp(-e);
}
function e6(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function t6(e) {
  return e === 10 ? e6 : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function r6(e) {
  return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function db(e) {
  return (t, r) => -e(-t, r);
}
function Sp(e) {
  const t = e(ub, fb), r = t.domain;
  let n = 10, a, i;
  function o() {
    return a = r6(n), i = t6(n), r()[0] < 0 ? (a = db(a), i = db(i), e(ZA, QA)) : e(ub, fb), t;
  }
  return t.base = function(s) {
    return arguments.length ? (n = +s, o()) : n;
  }, t.domain = function(s) {
    return arguments.length ? (r(s), o()) : r();
  }, t.ticks = (s) => {
    const l = r();
    let c = l[0], u = l[l.length - 1];
    const f = u < c;
    f && ([c, u] = [u, c]);
    let p = a(c), b = a(u), m, v;
    const g = s == null ? 10 : +s;
    let _ = [];
    if (!(n % 1) && b - p < g) {
      if (p = Math.floor(p), b = Math.ceil(b), c > 0) {
        for (; p <= b; ++p)
          for (m = 1; m < n; ++m)
            if (v = p < 0 ? m / i(-p) : m * i(p), !(v < c)) {
              if (v > u) break;
              _.push(v);
            }
      } else for (; p <= b; ++p)
        for (m = n - 1; m >= 1; --m)
          if (v = p > 0 ? m / i(-p) : m * i(p), !(v < c)) {
            if (v > u) break;
            _.push(v);
          }
      _.length * 2 < g && (_ = qf(c, u, g));
    } else
      _ = qf(p, b, Math.min(b - p, g)).map(i);
    return f ? _.reverse() : _;
  }, t.tickFormat = (s, l) => {
    if (s == null && (s = 10), l == null && (l = n === 10 ? "s" : ","), typeof l != "function" && (!(n % 1) && (l = Sa(l)).precision == null && (l.trim = !0), l = xp(l)), s === 1 / 0) return l;
    const c = Math.max(1, n * s / t.ticks().length);
    return (u) => {
      let f = u / i(Math.round(a(u)));
      return f * n < n - 0.5 && (f *= n), f <= c ? l(u) : "";
    };
  }, t.nice = () => r(O3(r(), {
    floor: (s) => i(Math.floor(a(s))),
    ceil: (s) => i(Math.ceil(a(s)))
  })), t;
}
function P3() {
  const e = Sp(Lo()).domain([1, 10]);
  return e.copy = () => ti(e, P3()).base(e.base()), ft.apply(e, arguments), e;
}
function pb(e) {
  return function(t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function gb(e) {
  return function(t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function Ap(e) {
  var t = 1, r = e(pb(t), gb(t));
  return r.constant = function(n) {
    return arguments.length ? e(pb(t = +n), gb(t)) : t;
  }, fr(r);
}
function B3() {
  var e = Ap(Lo());
  return e.copy = function() {
    return ti(e, B3()).constant(e.constant());
  }, ft.apply(e, arguments);
}
function hb(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function n6(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function a6(e) {
  return e < 0 ? -e * e : e * e;
}
function Tp(e) {
  var t = e(Ge, Ge), r = 1;
  function n() {
    return r === 1 ? e(Ge, Ge) : r === 0.5 ? e(n6, a6) : e(hb(r), hb(1 / r));
  }
  return t.exponent = function(a) {
    return arguments.length ? (r = +a, n()) : r;
  }, fr(t);
}
function wp() {
  var e = Tp(Lo());
  return e.copy = function() {
    return ti(e, wp()).exponent(e.exponent());
  }, ft.apply(e, arguments), e;
}
function i6() {
  return wp.apply(null, arguments).exponent(0.5);
}
function bb(e) {
  return Math.sign(e) * e * e;
}
function o6(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function E3() {
  var e = yp(), t = [0, 1], r = !1, n;
  function a(i) {
    var o = o6(e(i));
    return isNaN(o) ? n : r ? Math.round(o) : o;
  }
  return a.invert = function(i) {
    return e.invert(bb(i));
  }, a.domain = function(i) {
    return arguments.length ? (e.domain(i), a) : e.domain();
  }, a.range = function(i) {
    return arguments.length ? (e.range((t = Array.from(i, Fi)).map(bb)), a) : t.slice();
  }, a.rangeRound = function(i) {
    return a.range(i).round(!0);
  }, a.round = function(i) {
    return arguments.length ? (r = !!i, a) : r;
  }, a.clamp = function(i) {
    return arguments.length ? (e.clamp(i), a) : e.clamp();
  }, a.unknown = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, a.copy = function() {
    return E3(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
  }, ft.apply(a, arguments), fr(a);
}
function C3() {
  var e = [], t = [], r = [], n;
  function a() {
    var o = 0, s = Math.max(1, t.length);
    for (r = new Array(s - 1); ++o < s; ) r[o - 1] = fA(e, o / s);
    return i;
  }
  function i(o) {
    return o == null || isNaN(o = +o) ? n : t[Qa(r, o)];
  }
  return i.invertExtent = function(o) {
    var s = t.indexOf(o);
    return s < 0 ? [NaN, NaN] : [
      s > 0 ? r[s - 1] : e[0],
      s < r.length ? r[s] : e[e.length - 1]
    ];
  }, i.domain = function(o) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let s of o) s != null && !isNaN(s = +s) && e.push(s);
    return e.sort(lr), a();
  }, i.range = function(o) {
    return arguments.length ? (t = Array.from(o), a()) : t.slice();
  }, i.unknown = function(o) {
    return arguments.length ? (n = o, i) : n;
  }, i.quantiles = function() {
    return r.slice();
  }, i.copy = function() {
    return C3().domain(e).range(t).unknown(n);
  }, ft.apply(i, arguments);
}
function N3() {
  var e = 0, t = 1, r = 1, n = [0.5], a = [0, 1], i;
  function o(l) {
    return l != null && l <= l ? a[Qa(n, l, 0, r)] : i;
  }
  function s() {
    var l = -1;
    for (n = new Array(r); ++l < r; ) n[l] = ((l + 1) * t - (l - r) * e) / (r + 1);
    return o;
  }
  return o.domain = function(l) {
    return arguments.length ? ([e, t] = l, e = +e, t = +t, s()) : [e, t];
  }, o.range = function(l) {
    return arguments.length ? (r = (a = Array.from(l)).length - 1, s()) : a.slice();
  }, o.invertExtent = function(l) {
    var c = a.indexOf(l);
    return c < 0 ? [NaN, NaN] : c < 1 ? [e, n[0]] : c >= r ? [n[r - 1], t] : [n[c - 1], n[c]];
  }, o.unknown = function(l) {
    return arguments.length && (i = l), o;
  }, o.thresholds = function() {
    return n.slice();
  }, o.copy = function() {
    return N3().domain([e, t]).range(a).unknown(i);
  }, ft.apply(fr(o), arguments);
}
function j3() {
  var e = [0.5], t = [0, 1], r, n = 1;
  function a(i) {
    return i != null && i <= i ? t[Qa(e, i, 0, n)] : r;
  }
  return a.domain = function(i) {
    return arguments.length ? (e = Array.from(i), n = Math.min(e.length, t.length - 1), a) : e.slice();
  }, a.range = function(i) {
    return arguments.length ? (t = Array.from(i), n = Math.min(e.length, t.length - 1), a) : t.slice();
  }, a.invertExtent = function(i) {
    var o = t.indexOf(i);
    return [e[o - 1], e[o]];
  }, a.unknown = function(i) {
    return arguments.length ? (r = i, a) : r;
  }, a.copy = function() {
    return j3().domain(e).range(t).unknown(r);
  }, ft.apply(a, arguments);
}
const Su = /* @__PURE__ */ new Date(), Au = /* @__PURE__ */ new Date();
function $e(e, t, r, n) {
  function a(i) {
    return e(i = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+i)), i;
  }
  return a.floor = (i) => (e(i = /* @__PURE__ */ new Date(+i)), i), a.ceil = (i) => (e(i = new Date(i - 1)), t(i, 1), e(i), i), a.round = (i) => {
    const o = a(i), s = a.ceil(i);
    return i - o < s - i ? o : s;
  }, a.offset = (i, o) => (t(i = /* @__PURE__ */ new Date(+i), o == null ? 1 : Math.floor(o)), i), a.range = (i, o, s) => {
    const l = [];
    if (i = a.ceil(i), s = s == null ? 1 : Math.floor(s), !(i < o) || !(s > 0)) return l;
    let c;
    do
      l.push(c = /* @__PURE__ */ new Date(+i)), t(i, s), e(i);
    while (c < i && i < o);
    return l;
  }, a.filter = (i) => $e((o) => {
    if (o >= o) for (; e(o), !i(o); ) o.setTime(o - 1);
  }, (o, s) => {
    if (o >= o)
      if (s < 0) for (; ++s <= 0; )
        for (; t(o, -1), !i(o); )
          ;
      else for (; --s >= 0; )
        for (; t(o, 1), !i(o); )
          ;
  }), r && (a.count = (i, o) => (Su.setTime(+i), Au.setTime(+o), e(Su), e(Au), Math.floor(r(Su, Au))), a.every = (i) => (i = Math.floor(i), !isFinite(i) || !(i > 0) ? null : i > 1 ? a.filter(n ? (o) => n(o) % i === 0 : (o) => a.count(0, o) % i === 0) : a)), a;
}
const Wi = $e(() => {
}, (e, t) => {
  e.setTime(+e + t);
}, (e, t) => t - e);
Wi.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? $e((t) => {
  t.setTime(Math.floor(t / e) * e);
}, (t, r) => {
  t.setTime(+t + r * e);
}, (t, r) => (r - t) / e) : Wi);
Wi.range;
const It = 1e3, lt = It * 60, $t = lt * 60, Kt = $t * 24, Op = Kt * 7, vb = Kt * 30, Tu = Kt * 365, wr = $e((e) => {
  e.setTime(e - e.getMilliseconds());
}, (e, t) => {
  e.setTime(+e + t * It);
}, (e, t) => (t - e) / It, (e) => e.getUTCSeconds());
wr.range;
const Pp = $e((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * It);
}, (e, t) => {
  e.setTime(+e + t * lt);
}, (e, t) => (t - e) / lt, (e) => e.getMinutes());
Pp.range;
const Bp = $e((e) => {
  e.setUTCSeconds(0, 0);
}, (e, t) => {
  e.setTime(+e + t * lt);
}, (e, t) => (t - e) / lt, (e) => e.getUTCMinutes());
Bp.range;
const Ep = $e((e) => {
  e.setTime(e - e.getMilliseconds() - e.getSeconds() * It - e.getMinutes() * lt);
}, (e, t) => {
  e.setTime(+e + t * $t);
}, (e, t) => (t - e) / $t, (e) => e.getHours());
Ep.range;
const Cp = $e((e) => {
  e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
  e.setTime(+e + t * $t);
}, (e, t) => (t - e) / $t, (e) => e.getUTCHours());
Cp.range;
const ri = $e(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * lt) / Kt,
  (e) => e.getDate() - 1
);
ri.range;
const qo = $e((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Kt, (e) => e.getUTCDate() - 1);
qo.range;
const k3 = $e((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Kt, (e) => Math.floor(e / Kt));
k3.range;
function qr(e) {
  return $e((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setDate(t.getDate() + r * 7);
  }, (t, r) => (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * lt) / Op);
}
const Fo = qr(0), Ui = qr(1), s6 = qr(2), l6 = qr(3), dn = qr(4), c6 = qr(5), u6 = qr(6);
Fo.range;
Ui.range;
s6.range;
l6.range;
dn.range;
c6.range;
u6.range;
function Fr(e) {
  return $e((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, r) => {
    t.setUTCDate(t.getUTCDate() + r * 7);
  }, (t, r) => (r - t) / Op);
}
const zo = Fr(0), Hi = Fr(1), f6 = Fr(2), d6 = Fr(3), pn = Fr(4), p6 = Fr(5), g6 = Fr(6);
zo.range;
Hi.range;
f6.range;
d6.range;
pn.range;
p6.range;
g6.range;
const Np = $e((e) => {
  e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
Np.range;
const jp = $e((e) => {
  e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
jp.range;
const Wt = $e((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Wt.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : $e((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, r) => {
  t.setFullYear(t.getFullYear() + r * e);
});
Wt.range;
const Ut = $e((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Ut.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : $e((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, r) => {
  t.setUTCFullYear(t.getUTCFullYear() + r * e);
});
Ut.range;
function M3(e, t, r, n, a, i) {
  const o = [
    [wr, 1, It],
    [wr, 5, 5 * It],
    [wr, 15, 15 * It],
    [wr, 30, 30 * It],
    [i, 1, lt],
    [i, 5, 5 * lt],
    [i, 15, 15 * lt],
    [i, 30, 30 * lt],
    [a, 1, $t],
    [a, 3, 3 * $t],
    [a, 6, 6 * $t],
    [a, 12, 12 * $t],
    [n, 1, Kt],
    [n, 2, 2 * Kt],
    [r, 1, Op],
    [t, 1, vb],
    [t, 3, 3 * vb],
    [e, 1, Tu]
  ];
  function s(c, u, f) {
    const p = u < c;
    p && ([c, u] = [u, c]);
    const b = f && typeof f.range == "function" ? f : l(c, u, f), m = b ? b.range(c, +u + 1) : [];
    return p ? m.reverse() : m;
  }
  function l(c, u, f) {
    const p = Math.abs(u - c) / f, b = gp(([, , g]) => g).right(o, p);
    if (b === o.length) return e.every(zf(c / Tu, u / Tu, f));
    if (b === 0) return Wi.every(Math.max(zf(c, u, f), 1));
    const [m, v] = o[p / o[b - 1][2] < o[b][2] / p ? b - 1 : b];
    return m.every(v);
  }
  return [s, l];
}
const [h6, b6] = M3(Ut, jp, zo, k3, Cp, Bp), [v6, m6] = M3(Wt, Np, Fo, ri, Ep, Pp);
function wu(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Ou(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function Hn(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function y6(e) {
  var t = e.dateTime, r = e.date, n = e.time, a = e.periods, i = e.days, o = e.shortDays, s = e.months, l = e.shortMonths, c = Gn(a), u = Vn(a), f = Gn(i), p = Vn(i), b = Gn(o), m = Vn(o), v = Gn(s), g = Vn(s), _ = Gn(l), x = Vn(l), A = {
    a: q,
    A: k,
    b: L,
    B: H,
    c: null,
    d: Ab,
    e: Ab,
    f: z6,
    g: Z6,
    G: eT,
    H: L6,
    I: q6,
    j: F6,
    L: I3,
    m: K6,
    M: W6,
    p: X,
    q: W,
    Q: Ob,
    s: Pb,
    S: U6,
    u: H6,
    U: G6,
    V: V6,
    w: X6,
    W: Y6,
    x: null,
    X: null,
    y: J6,
    Y: Q6,
    Z: tT,
    "%": wb
  }, w = {
    a: J,
    A: ye,
    b: Te,
    B: Qe,
    c: null,
    d: Tb,
    e: Tb,
    f: iT,
    g: hT,
    G: vT,
    H: rT,
    I: nT,
    j: aT,
    L: D3,
    m: oT,
    M: sT,
    p: gr,
    q: Ve,
    Q: Ob,
    s: Pb,
    S: lT,
    u: cT,
    U: uT,
    V: fT,
    w: dT,
    W: pT,
    x: null,
    X: null,
    y: gT,
    Y: bT,
    Z: mT,
    "%": wb
  }, y = {
    a: M,
    A: B,
    b: N,
    B: j,
    c: $,
    d: xb,
    e: xb,
    f: I6,
    g: _b,
    G: yb,
    H: Sb,
    I: Sb,
    j: N6,
    L: M6,
    m: C6,
    M: j6,
    p: C,
    q: E6,
    Q: D6,
    s: R6,
    S: k6,
    u: T6,
    U: w6,
    V: O6,
    w: A6,
    W: P6,
    x: I,
    X: R,
    y: _b,
    Y: yb,
    Z: B6,
    "%": $6
  };
  A.x = S(r, A), A.X = S(n, A), A.c = S(t, A), w.x = S(r, w), w.X = S(n, w), w.c = S(t, w);
  function S(K, ne) {
    return function(oe) {
      var F = [], Se = -1, le = 0, Ee = K.length, Ce, Xe, er;
      for (oe instanceof Date || (oe = /* @__PURE__ */ new Date(+oe)); ++Se < Ee; )
        K.charCodeAt(Se) === 37 && (F.push(K.slice(le, Se)), (Xe = mb[Ce = K.charAt(++Se)]) != null ? Ce = K.charAt(++Se) : Xe = Ce === "e" ? " " : "0", (er = ne[Ce]) && (Ce = er(oe, Xe)), F.push(Ce), le = Se + 1);
      return F.push(K.slice(le, Se)), F.join("");
    };
  }
  function O(K, ne) {
    return function(oe) {
      var F = Hn(1900, void 0, 1), Se = T(F, K, oe += "", 0), le, Ee;
      if (Se != oe.length) return null;
      if ("Q" in F) return new Date(F.Q);
      if ("s" in F) return new Date(F.s * 1e3 + ("L" in F ? F.L : 0));
      if (ne && !("Z" in F) && (F.Z = 0), "p" in F && (F.H = F.H % 12 + F.p * 12), F.m === void 0 && (F.m = "q" in F ? F.q : 0), "V" in F) {
        if (F.V < 1 || F.V > 53) return null;
        "w" in F || (F.w = 1), "Z" in F ? (le = Ou(Hn(F.y, 0, 1)), Ee = le.getUTCDay(), le = Ee > 4 || Ee === 0 ? Hi.ceil(le) : Hi(le), le = qo.offset(le, (F.V - 1) * 7), F.y = le.getUTCFullYear(), F.m = le.getUTCMonth(), F.d = le.getUTCDate() + (F.w + 6) % 7) : (le = wu(Hn(F.y, 0, 1)), Ee = le.getDay(), le = Ee > 4 || Ee === 0 ? Ui.ceil(le) : Ui(le), le = ri.offset(le, (F.V - 1) * 7), F.y = le.getFullYear(), F.m = le.getMonth(), F.d = le.getDate() + (F.w + 6) % 7);
      } else ("W" in F || "U" in F) && ("w" in F || (F.w = "u" in F ? F.u % 7 : "W" in F ? 1 : 0), Ee = "Z" in F ? Ou(Hn(F.y, 0, 1)).getUTCDay() : wu(Hn(F.y, 0, 1)).getDay(), F.m = 0, F.d = "W" in F ? (F.w + 6) % 7 + F.W * 7 - (Ee + 5) % 7 : F.w + F.U * 7 - (Ee + 6) % 7);
      return "Z" in F ? (F.H += F.Z / 100 | 0, F.M += F.Z % 100, Ou(F)) : wu(F);
    };
  }
  function T(K, ne, oe, F) {
    for (var Se = 0, le = ne.length, Ee = oe.length, Ce, Xe; Se < le; ) {
      if (F >= Ee) return -1;
      if (Ce = ne.charCodeAt(Se++), Ce === 37) {
        if (Ce = ne.charAt(Se++), Xe = y[Ce in mb ? ne.charAt(Se++) : Ce], !Xe || (F = Xe(K, oe, F)) < 0) return -1;
      } else if (Ce != oe.charCodeAt(F++))
        return -1;
    }
    return F;
  }
  function C(K, ne, oe) {
    var F = c.exec(ne.slice(oe));
    return F ? (K.p = u.get(F[0].toLowerCase()), oe + F[0].length) : -1;
  }
  function M(K, ne, oe) {
    var F = b.exec(ne.slice(oe));
    return F ? (K.w = m.get(F[0].toLowerCase()), oe + F[0].length) : -1;
  }
  function B(K, ne, oe) {
    var F = f.exec(ne.slice(oe));
    return F ? (K.w = p.get(F[0].toLowerCase()), oe + F[0].length) : -1;
  }
  function N(K, ne, oe) {
    var F = _.exec(ne.slice(oe));
    return F ? (K.m = x.get(F[0].toLowerCase()), oe + F[0].length) : -1;
  }
  function j(K, ne, oe) {
    var F = v.exec(ne.slice(oe));
    return F ? (K.m = g.get(F[0].toLowerCase()), oe + F[0].length) : -1;
  }
  function $(K, ne, oe) {
    return T(K, t, ne, oe);
  }
  function I(K, ne, oe) {
    return T(K, r, ne, oe);
  }
  function R(K, ne, oe) {
    return T(K, n, ne, oe);
  }
  function q(K) {
    return o[K.getDay()];
  }
  function k(K) {
    return i[K.getDay()];
  }
  function L(K) {
    return l[K.getMonth()];
  }
  function H(K) {
    return s[K.getMonth()];
  }
  function X(K) {
    return a[+(K.getHours() >= 12)];
  }
  function W(K) {
    return 1 + ~~(K.getMonth() / 3);
  }
  function J(K) {
    return o[K.getUTCDay()];
  }
  function ye(K) {
    return i[K.getUTCDay()];
  }
  function Te(K) {
    return l[K.getUTCMonth()];
  }
  function Qe(K) {
    return s[K.getUTCMonth()];
  }
  function gr(K) {
    return a[+(K.getUTCHours() >= 12)];
  }
  function Ve(K) {
    return 1 + ~~(K.getUTCMonth() / 3);
  }
  return {
    format: function(K) {
      var ne = S(K += "", A);
      return ne.toString = function() {
        return K;
      }, ne;
    },
    parse: function(K) {
      var ne = O(K += "", !1);
      return ne.toString = function() {
        return K;
      }, ne;
    },
    utcFormat: function(K) {
      var ne = S(K += "", w);
      return ne.toString = function() {
        return K;
      }, ne;
    },
    utcParse: function(K) {
      var ne = O(K += "", !0);
      return ne.toString = function() {
        return K;
      }, ne;
    }
  };
}
var mb = { "-": "", _: " ", 0: "0" }, Le = /^\s*\d+/, _6 = /^%/, x6 = /[\\^$*+?|[\]().{}]/g;
function ce(e, t, r) {
  var n = e < 0 ? "-" : "", a = (n ? -e : e) + "", i = a.length;
  return n + (i < r ? new Array(r - i + 1).join(t) + a : a);
}
function S6(e) {
  return e.replace(x6, "\\$&");
}
function Gn(e) {
  return new RegExp("^(?:" + e.map(S6).join("|") + ")", "i");
}
function Vn(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function A6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 1));
  return n ? (e.w = +n[0], r + n[0].length) : -1;
}
function T6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 1));
  return n ? (e.u = +n[0], r + n[0].length) : -1;
}
function w6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.U = +n[0], r + n[0].length) : -1;
}
function O6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.V = +n[0], r + n[0].length) : -1;
}
function P6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.W = +n[0], r + n[0].length) : -1;
}
function yb(e, t, r) {
  var n = Le.exec(t.slice(r, r + 4));
  return n ? (e.y = +n[0], r + n[0].length) : -1;
}
function _b(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), r + n[0].length) : -1;
}
function B6(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n ? (e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), r + n[0].length) : -1;
}
function E6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 1));
  return n ? (e.q = n[0] * 3 - 3, r + n[0].length) : -1;
}
function C6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.m = n[0] - 1, r + n[0].length) : -1;
}
function xb(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.d = +n[0], r + n[0].length) : -1;
}
function N6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 3));
  return n ? (e.m = 0, e.d = +n[0], r + n[0].length) : -1;
}
function Sb(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.H = +n[0], r + n[0].length) : -1;
}
function j6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.M = +n[0], r + n[0].length) : -1;
}
function k6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 2));
  return n ? (e.S = +n[0], r + n[0].length) : -1;
}
function M6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 3));
  return n ? (e.L = +n[0], r + n[0].length) : -1;
}
function I6(e, t, r) {
  var n = Le.exec(t.slice(r, r + 6));
  return n ? (e.L = Math.floor(n[0] / 1e3), r + n[0].length) : -1;
}
function $6(e, t, r) {
  var n = _6.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function D6(e, t, r) {
  var n = Le.exec(t.slice(r));
  return n ? (e.Q = +n[0], r + n[0].length) : -1;
}
function R6(e, t, r) {
  var n = Le.exec(t.slice(r));
  return n ? (e.s = +n[0], r + n[0].length) : -1;
}
function Ab(e, t) {
  return ce(e.getDate(), t, 2);
}
function L6(e, t) {
  return ce(e.getHours(), t, 2);
}
function q6(e, t) {
  return ce(e.getHours() % 12 || 12, t, 2);
}
function F6(e, t) {
  return ce(1 + ri.count(Wt(e), e), t, 3);
}
function I3(e, t) {
  return ce(e.getMilliseconds(), t, 3);
}
function z6(e, t) {
  return I3(e, t) + "000";
}
function K6(e, t) {
  return ce(e.getMonth() + 1, t, 2);
}
function W6(e, t) {
  return ce(e.getMinutes(), t, 2);
}
function U6(e, t) {
  return ce(e.getSeconds(), t, 2);
}
function H6(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function G6(e, t) {
  return ce(Fo.count(Wt(e) - 1, e), t, 2);
}
function $3(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? dn(e) : dn.ceil(e);
}
function V6(e, t) {
  return e = $3(e), ce(dn.count(Wt(e), e) + (Wt(e).getDay() === 4), t, 2);
}
function X6(e) {
  return e.getDay();
}
function Y6(e, t) {
  return ce(Ui.count(Wt(e) - 1, e), t, 2);
}
function J6(e, t) {
  return ce(e.getFullYear() % 100, t, 2);
}
function Z6(e, t) {
  return e = $3(e), ce(e.getFullYear() % 100, t, 2);
}
function Q6(e, t) {
  return ce(e.getFullYear() % 1e4, t, 4);
}
function eT(e, t) {
  var r = e.getDay();
  return e = r >= 4 || r === 0 ? dn(e) : dn.ceil(e), ce(e.getFullYear() % 1e4, t, 4);
}
function tT(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + ce(t / 60 | 0, "0", 2) + ce(t % 60, "0", 2);
}
function Tb(e, t) {
  return ce(e.getUTCDate(), t, 2);
}
function rT(e, t) {
  return ce(e.getUTCHours(), t, 2);
}
function nT(e, t) {
  return ce(e.getUTCHours() % 12 || 12, t, 2);
}
function aT(e, t) {
  return ce(1 + qo.count(Ut(e), e), t, 3);
}
function D3(e, t) {
  return ce(e.getUTCMilliseconds(), t, 3);
}
function iT(e, t) {
  return D3(e, t) + "000";
}
function oT(e, t) {
  return ce(e.getUTCMonth() + 1, t, 2);
}
function sT(e, t) {
  return ce(e.getUTCMinutes(), t, 2);
}
function lT(e, t) {
  return ce(e.getUTCSeconds(), t, 2);
}
function cT(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function uT(e, t) {
  return ce(zo.count(Ut(e) - 1, e), t, 2);
}
function R3(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? pn(e) : pn.ceil(e);
}
function fT(e, t) {
  return e = R3(e), ce(pn.count(Ut(e), e) + (Ut(e).getUTCDay() === 4), t, 2);
}
function dT(e) {
  return e.getUTCDay();
}
function pT(e, t) {
  return ce(Hi.count(Ut(e) - 1, e), t, 2);
}
function gT(e, t) {
  return ce(e.getUTCFullYear() % 100, t, 2);
}
function hT(e, t) {
  return e = R3(e), ce(e.getUTCFullYear() % 100, t, 2);
}
function bT(e, t) {
  return ce(e.getUTCFullYear() % 1e4, t, 4);
}
function vT(e, t) {
  var r = e.getUTCDay();
  return e = r >= 4 || r === 0 ? pn(e) : pn.ceil(e), ce(e.getUTCFullYear() % 1e4, t, 4);
}
function mT() {
  return "+0000";
}
function wb() {
  return "%";
}
function Ob(e) {
  return +e;
}
function Pb(e) {
  return Math.floor(+e / 1e3);
}
var Ur, L3, q3;
yT({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function yT(e) {
  return Ur = y6(e), L3 = Ur.format, Ur.parse, q3 = Ur.utcFormat, Ur.utcParse, Ur;
}
function _T(e) {
  return new Date(e);
}
function xT(e) {
  return e instanceof Date ? +e : +/* @__PURE__ */ new Date(+e);
}
function kp(e, t, r, n, a, i, o, s, l, c) {
  var u = yp(), f = u.invert, p = u.domain, b = c(".%L"), m = c(":%S"), v = c("%I:%M"), g = c("%I %p"), _ = c("%a %d"), x = c("%b %d"), A = c("%B"), w = c("%Y");
  function y(S) {
    return (l(S) < S ? b : s(S) < S ? m : o(S) < S ? v : i(S) < S ? g : n(S) < S ? a(S) < S ? _ : x : r(S) < S ? A : w)(S);
  }
  return u.invert = function(S) {
    return new Date(f(S));
  }, u.domain = function(S) {
    return arguments.length ? p(Array.from(S, xT)) : p().map(_T);
  }, u.ticks = function(S) {
    var O = p();
    return e(O[0], O[O.length - 1], S ?? 10);
  }, u.tickFormat = function(S, O) {
    return O == null ? y : c(O);
  }, u.nice = function(S) {
    var O = p();
    return (!S || typeof S.range != "function") && (S = t(O[0], O[O.length - 1], S ?? 10)), S ? p(O3(O, S)) : u;
  }, u.copy = function() {
    return ti(u, kp(e, t, r, n, a, i, o, s, l, c));
  }, u;
}
function ST() {
  return ft.apply(kp(v6, m6, Wt, Np, Fo, ri, Ep, Pp, wr, L3).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function AT() {
  return ft.apply(kp(h6, b6, Ut, jp, zo, qo, Cp, Bp, wr, q3).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function Ko() {
  var e = 0, t = 1, r, n, a, i, o = Ge, s = !1, l;
  function c(f) {
    return f == null || isNaN(f = +f) ? l : o(a === 0 ? 0.5 : (f = (i(f) - r) * a, s ? Math.max(0, Math.min(1, f)) : f));
  }
  c.domain = function(f) {
    return arguments.length ? ([e, t] = f, r = i(e = +e), n = i(t = +t), a = r === n ? 0 : 1 / (n - r), c) : [e, t];
  }, c.clamp = function(f) {
    return arguments.length ? (s = !!f, c) : s;
  }, c.interpolator = function(f) {
    return arguments.length ? (o = f, c) : o;
  };
  function u(f) {
    return function(p) {
      var b, m;
      return arguments.length ? ([b, m] = p, o = f(b, m), c) : [o(0), o(1)];
    };
  }
  return c.range = u(Rn), c.rangeRound = u(mp), c.unknown = function(f) {
    return arguments.length ? (l = f, c) : l;
  }, function(f) {
    return i = f, r = f(e), n = f(t), a = r === n ? 0 : 1 / (n - r), c;
  };
}
function dr(e, t) {
  return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function F3() {
  var e = fr(Ko()(Ge));
  return e.copy = function() {
    return dr(e, F3());
  }, Zt.apply(e, arguments);
}
function z3() {
  var e = Sp(Ko()).domain([1, 10]);
  return e.copy = function() {
    return dr(e, z3()).base(e.base());
  }, Zt.apply(e, arguments);
}
function K3() {
  var e = Ap(Ko());
  return e.copy = function() {
    return dr(e, K3()).constant(e.constant());
  }, Zt.apply(e, arguments);
}
function Mp() {
  var e = Tp(Ko());
  return e.copy = function() {
    return dr(e, Mp()).exponent(e.exponent());
  }, Zt.apply(e, arguments);
}
function TT() {
  return Mp.apply(null, arguments).exponent(0.5);
}
function W3() {
  var e = [], t = Ge;
  function r(n) {
    if (n != null && !isNaN(n = +n)) return t((Qa(e, n, 1) - 1) / (e.length - 1));
  }
  return r.domain = function(n) {
    if (!arguments.length) return e.slice();
    e = [];
    for (let a of n) a != null && !isNaN(a = +a) && e.push(a);
    return e.sort(lr), r;
  }, r.interpolator = function(n) {
    return arguments.length ? (t = n, r) : t;
  }, r.range = function() {
    return e.map((n, a) => t(a / (e.length - 1)));
  }, r.quantiles = function(n) {
    return Array.from({ length: n + 1 }, (a, i) => uA(e, i / n));
  }, r.copy = function() {
    return W3(t).domain(e);
  }, Zt.apply(r, arguments);
}
function Wo() {
  var e = 0, t = 0.5, r = 1, n = 1, a, i, o, s, l, c = Ge, u, f = !1, p;
  function b(v) {
    return isNaN(v = +v) ? p : (v = 0.5 + ((v = +u(v)) - i) * (n * v < n * i ? s : l), c(f ? Math.max(0, Math.min(1, v)) : v));
  }
  b.domain = function(v) {
    return arguments.length ? ([e, t, r] = v, a = u(e = +e), i = u(t = +t), o = u(r = +r), s = a === i ? 0 : 0.5 / (i - a), l = i === o ? 0 : 0.5 / (o - i), n = i < a ? -1 : 1, b) : [e, t, r];
  }, b.clamp = function(v) {
    return arguments.length ? (f = !!v, b) : f;
  }, b.interpolator = function(v) {
    return arguments.length ? (c = v, b) : c;
  };
  function m(v) {
    return function(g) {
      var _, x, A;
      return arguments.length ? ([_, x, A] = g, c = $A(v, [_, x, A]), b) : [c(0), c(0.5), c(1)];
    };
  }
  return b.range = m(Rn), b.rangeRound = m(mp), b.unknown = function(v) {
    return arguments.length ? (p = v, b) : p;
  }, function(v) {
    return u = v, a = v(e), i = v(t), o = v(r), s = a === i ? 0 : 0.5 / (i - a), l = i === o ? 0 : 0.5 / (o - i), n = i < a ? -1 : 1, b;
  };
}
function U3() {
  var e = fr(Wo()(Ge));
  return e.copy = function() {
    return dr(e, U3());
  }, Zt.apply(e, arguments);
}
function H3() {
  var e = Sp(Wo()).domain([0.1, 1, 10]);
  return e.copy = function() {
    return dr(e, H3()).base(e.base());
  }, Zt.apply(e, arguments);
}
function G3() {
  var e = Ap(Wo());
  return e.copy = function() {
    return dr(e, G3()).constant(e.constant());
  }, Zt.apply(e, arguments);
}
function Ip() {
  var e = Tp(Wo());
  return e.copy = function() {
    return dr(e, Ip()).exponent(e.exponent());
  }, Zt.apply(e, arguments);
}
function wT() {
  return Ip.apply(null, arguments).exponent(0.5);
}
const Bb = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  scaleBand: ma,
  scaleDiverging: U3,
  scaleDivergingLog: H3,
  scaleDivergingPow: Ip,
  scaleDivergingSqrt: wT,
  scaleDivergingSymlog: G3,
  scaleIdentity: w3,
  scaleImplicit: Kf,
  scaleLinear: Ki,
  scaleLog: P3,
  scaleOrdinal: hp,
  scalePoint: aa,
  scalePow: wp,
  scaleQuantile: C3,
  scaleQuantize: N3,
  scaleRadial: E3,
  scaleSequential: F3,
  scaleSequentialLog: z3,
  scaleSequentialPow: Mp,
  scaleSequentialQuantile: W3,
  scaleSequentialSqrt: TT,
  scaleSequentialSymlog: K3,
  scaleSqrt: i6,
  scaleSymlog: B3,
  scaleThreshold: j3,
  scaleTime: ST,
  scaleUtc: AT,
  tickFormat: T3
}, Symbol.toStringTag, { value: "Module" }));
var Pu, Eb;
function Uo() {
  if (Eb) return Pu;
  Eb = 1;
  var e = kn();
  function t(r, n, a) {
    for (var i = -1, o = r.length; ++i < o; ) {
      var s = r[i], l = n(s);
      if (l != null && (c === void 0 ? l === l && !e(l) : a(l, c)))
        var c = l, u = s;
    }
    return u;
  }
  return Pu = t, Pu;
}
var Bu, Cb;
function V3() {
  if (Cb) return Bu;
  Cb = 1;
  function e(t, r) {
    return t > r;
  }
  return Bu = e, Bu;
}
var Eu, Nb;
function OT() {
  if (Nb) return Eu;
  Nb = 1;
  var e = Uo(), t = V3(), r = Dn();
  function n(a) {
    return a && a.length ? e(a, r, t) : void 0;
  }
  return Eu = n, Eu;
}
var PT = OT();
const ar = /* @__PURE__ */ ge(PT);
var Cu, jb;
function X3() {
  if (jb) return Cu;
  jb = 1;
  function e(t, r) {
    return t < r;
  }
  return Cu = e, Cu;
}
var Nu, kb;
function BT() {
  if (kb) return Nu;
  kb = 1;
  var e = Uo(), t = X3(), r = Dn();
  function n(a) {
    return a && a.length ? e(a, r, t) : void 0;
  }
  return Nu = n, Nu;
}
var ET = BT();
const Ho = /* @__PURE__ */ ge(ET);
var ju, Mb;
function CT() {
  if (Mb) return ju;
  Mb = 1;
  var e = Jd(), t = Nt(), r = n3(), n = Ze();
  function a(i, o) {
    var s = n(i) ? e : r;
    return s(i, t(o, 3));
  }
  return ju = a, ju;
}
var ku, Ib;
function NT() {
  if (Ib) return ku;
  Ib = 1;
  var e = t3(), t = CT();
  function r(n, a) {
    return e(t(n, a), 1);
  }
  return ku = r, ku;
}
var jT = NT();
const kT = /* @__PURE__ */ ge(jT);
var Mu, $b;
function MT() {
  if ($b) return Mu;
  $b = 1;
  var e = up();
  function t(r, n) {
    return e(r, n);
  }
  return Mu = t, Mu;
}
var IT = MT();
const gn = /* @__PURE__ */ ge(IT);
var Ln = 1e9, $T = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed during run-time using `Decimal.config`.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used by default by `toInteger`, `toDecimalPlaces`, `toExponential`,
  // `toFixed`, `toPrecision` and `toSignificantDigits`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -MAX_E
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to MAX_E
  // The natural logarithm of 10.
  // 115 digits
  LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
}, Dp, xe = !0, ut = "[DecimalError] ", Cr = ut + "Invalid argument: ", $p = ut + "Exponent out of range: ", qn = Math.floor, xr = Math.pow, DT = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, rt, De = 1e7, _e = 7, Y3 = 9007199254740991, Gi = qn(Y3 / _e), U = {};
U.absoluteValue = U.abs = function() {
  var e = new this.constructor(this);
  return e.s && (e.s = 1), e;
};
U.comparedTo = U.cmp = function(e) {
  var t, r, n, a, i = this;
  if (e = new i.constructor(e), i.s !== e.s) return i.s || -e.s;
  if (i.e !== e.e) return i.e > e.e ^ i.s < 0 ? 1 : -1;
  for (n = i.d.length, a = e.d.length, t = 0, r = n < a ? n : a; t < r; ++t)
    if (i.d[t] !== e.d[t]) return i.d[t] > e.d[t] ^ i.s < 0 ? 1 : -1;
  return n === a ? 0 : n > a ^ i.s < 0 ? 1 : -1;
};
U.decimalPlaces = U.dp = function() {
  var e = this, t = e.d.length - 1, r = (t - e.e) * _e;
  if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
U.dividedBy = U.div = function(e) {
  return Lt(this, new this.constructor(e));
};
U.dividedToIntegerBy = U.idiv = function(e) {
  var t = this, r = t.constructor;
  return he(Lt(t, new r(e), 0, 1), r.precision);
};
U.equals = U.eq = function(e) {
  return !this.cmp(e);
};
U.exponent = function() {
  return Be(this);
};
U.greaterThan = U.gt = function(e) {
  return this.cmp(e) > 0;
};
U.greaterThanOrEqualTo = U.gte = function(e) {
  return this.cmp(e) >= 0;
};
U.isInteger = U.isint = function() {
  return this.e > this.d.length - 2;
};
U.isNegative = U.isneg = function() {
  return this.s < 0;
};
U.isPositive = U.ispos = function() {
  return this.s > 0;
};
U.isZero = function() {
  return this.s === 0;
};
U.lessThan = U.lt = function(e) {
  return this.cmp(e) < 0;
};
U.lessThanOrEqualTo = U.lte = function(e) {
  return this.cmp(e) < 1;
};
U.logarithm = U.log = function(e) {
  var t, r = this, n = r.constructor, a = n.precision, i = a + 5;
  if (e === void 0)
    e = new n(10);
  else if (e = new n(e), e.s < 1 || e.eq(rt)) throw Error(ut + "NaN");
  if (r.s < 1) throw Error(ut + (r.s ? "NaN" : "-Infinity"));
  return r.eq(rt) ? new n(0) : (xe = !1, t = Lt(Aa(r, i), Aa(e, i), i), xe = !0, he(t, a));
};
U.minus = U.sub = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? Q3(t, e) : J3(t, (e.s = -e.s, e));
};
U.modulo = U.mod = function(e) {
  var t, r = this, n = r.constructor, a = n.precision;
  if (e = new n(e), !e.s) throw Error(ut + "NaN");
  return r.s ? (xe = !1, t = Lt(r, e, 0, 1).times(e), xe = !0, r.minus(t)) : he(new n(r), a);
};
U.naturalExponential = U.exp = function() {
  return Z3(this);
};
U.naturalLogarithm = U.ln = function() {
  return Aa(this);
};
U.negated = U.neg = function() {
  var e = new this.constructor(this);
  return e.s = -e.s || 0, e;
};
U.plus = U.add = function(e) {
  var t = this;
  return e = new t.constructor(e), t.s == e.s ? J3(t, e) : Q3(t, (e.s = -e.s, e));
};
U.precision = U.sd = function(e) {
  var t, r, n, a = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(Cr + e);
  if (t = Be(a) + 1, n = a.d.length - 1, r = n * _e + 1, n = a.d[n], n) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = a.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
U.squareRoot = U.sqrt = function() {
  var e, t, r, n, a, i, o, s = this, l = s.constructor;
  if (s.s < 1) {
    if (!s.s) return new l(0);
    throw Error(ut + "NaN");
  }
  for (e = Be(s), xe = !1, a = Math.sqrt(+s), a == 0 || a == 1 / 0 ? (t = _t(s.d), (t.length + e) % 2 == 0 && (t += "0"), a = Math.sqrt(t), e = qn((e + 1) / 2) - (e < 0 || e % 2), a == 1 / 0 ? t = "5e" + e : (t = a.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), n = new l(t)) : n = new l(a.toString()), r = l.precision, a = o = r + 3; ; )
    if (i = n, n = i.plus(Lt(s, i, o + 2)).times(0.5), _t(i.d).slice(0, o) === (t = _t(n.d)).slice(0, o)) {
      if (t = t.slice(o - 3, o + 1), a == o && t == "4999") {
        if (he(i, r + 1, 0), i.times(i).eq(s)) {
          n = i;
          break;
        }
      } else if (t != "9999")
        break;
      o += 4;
    }
  return xe = !0, he(n, r);
};
U.times = U.mul = function(e) {
  var t, r, n, a, i, o, s, l, c, u = this, f = u.constructor, p = u.d, b = (e = new f(e)).d;
  if (!u.s || !e.s) return new f(0);
  for (e.s *= u.s, r = u.e + e.e, l = p.length, c = b.length, l < c && (i = p, p = b, b = i, o = l, l = c, c = o), i = [], o = l + c, n = o; n--; ) i.push(0);
  for (n = c; --n >= 0; ) {
    for (t = 0, a = l + n; a > n; )
      s = i[a] + b[n] * p[a - n - 1] + t, i[a--] = s % De | 0, t = s / De | 0;
    i[a] = (i[a] + t) % De | 0;
  }
  for (; !i[--o]; ) i.pop();
  return t ? ++r : i.shift(), e.d = i, e.e = r, xe ? he(e, f.precision) : e;
};
U.toDecimalPlaces = U.todp = function(e, t) {
  var r = this, n = r.constructor;
  return r = new n(r), e === void 0 ? r : (Bt(e, 0, Ln), t === void 0 ? t = n.rounding : Bt(t, 0, 8), he(r, e + Be(r) + 1, t));
};
U.toExponential = function(e, t) {
  var r, n = this, a = n.constructor;
  return e === void 0 ? r = kr(n, !0) : (Bt(e, 0, Ln), t === void 0 ? t = a.rounding : Bt(t, 0, 8), n = he(new a(n), e + 1, t), r = kr(n, !0, e + 1)), r;
};
U.toFixed = function(e, t) {
  var r, n, a = this, i = a.constructor;
  return e === void 0 ? kr(a) : (Bt(e, 0, Ln), t === void 0 ? t = i.rounding : Bt(t, 0, 8), n = he(new i(a), e + Be(a) + 1, t), r = kr(n.abs(), !1, e + Be(n) + 1), a.isneg() && !a.isZero() ? "-" + r : r);
};
U.toInteger = U.toint = function() {
  var e = this, t = e.constructor;
  return he(new t(e), Be(e) + 1, t.rounding);
};
U.toNumber = function() {
  return +this;
};
U.toPower = U.pow = function(e) {
  var t, r, n, a, i, o, s = this, l = s.constructor, c = 12, u = +(e = new l(e));
  if (!e.s) return new l(rt);
  if (s = new l(s), !s.s) {
    if (e.s < 1) throw Error(ut + "Infinity");
    return s;
  }
  if (s.eq(rt)) return s;
  if (n = l.precision, e.eq(rt)) return he(s, n);
  if (t = e.e, r = e.d.length - 1, o = t >= r, i = s.s, o) {
    if ((r = u < 0 ? -u : u) <= Y3) {
      for (a = new l(rt), t = Math.ceil(n / _e + 4), xe = !1; r % 2 && (a = a.times(s), Rb(a.d, t)), r = qn(r / 2), r !== 0; )
        s = s.times(s), Rb(s.d, t);
      return xe = !0, e.s < 0 ? new l(rt).div(a) : he(a, n);
    }
  } else if (i < 0) throw Error(ut + "NaN");
  return i = i < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1, s.s = 1, xe = !1, a = e.times(Aa(s, n + c)), xe = !0, a = Z3(a), a.s = i, a;
};
U.toPrecision = function(e, t) {
  var r, n, a = this, i = a.constructor;
  return e === void 0 ? (r = Be(a), n = kr(a, r <= i.toExpNeg || r >= i.toExpPos)) : (Bt(e, 1, Ln), t === void 0 ? t = i.rounding : Bt(t, 0, 8), a = he(new i(a), e, t), r = Be(a), n = kr(a, e <= r || r <= i.toExpNeg, e)), n;
};
U.toSignificantDigits = U.tosd = function(e, t) {
  var r = this, n = r.constructor;
  return e === void 0 ? (e = n.precision, t = n.rounding) : (Bt(e, 1, Ln), t === void 0 ? t = n.rounding : Bt(t, 0, 8)), he(new n(r), e, t);
};
U.toString = U.valueOf = U.val = U.toJSON = U[Symbol.for("nodejs.util.inspect.custom")] = function() {
  var e = this, t = Be(e), r = e.constructor;
  return kr(e, t <= r.toExpNeg || t >= r.toExpPos);
};
function J3(e, t) {
  var r, n, a, i, o, s, l, c, u = e.constructor, f = u.precision;
  if (!e.s || !t.s)
    return t.s || (t = new u(e)), xe ? he(t, f) : t;
  if (l = e.d, c = t.d, o = e.e, a = t.e, l = l.slice(), i = o - a, i) {
    for (i < 0 ? (n = l, i = -i, s = c.length) : (n = c, a = o, s = l.length), o = Math.ceil(f / _e), s = o > s ? o + 1 : s + 1, i > s && (i = s, n.length = 1), n.reverse(); i--; ) n.push(0);
    n.reverse();
  }
  for (s = l.length, i = c.length, s - i < 0 && (i = s, n = c, c = l, l = n), r = 0; i; )
    r = (l[--i] = l[i] + c[i] + r) / De | 0, l[i] %= De;
  for (r && (l.unshift(r), ++a), s = l.length; l[--s] == 0; ) l.pop();
  return t.d = l, t.e = a, xe ? he(t, f) : t;
}
function Bt(e, t, r) {
  if (e !== ~~e || e < t || e > r)
    throw Error(Cr + e);
}
function _t(e) {
  var t, r, n, a = e.length - 1, i = "", o = e[0];
  if (a > 0) {
    for (i += o, t = 1; t < a; t++)
      n = e[t] + "", r = _e - n.length, r && (i += rr(r)), i += n;
    o = e[t], n = o + "", r = _e - n.length, r && (i += rr(r));
  } else if (o === 0)
    return "0";
  for (; o % 10 === 0; ) o /= 10;
  return i + o;
}
var Lt = /* @__PURE__ */ (function() {
  function e(n, a) {
    var i, o = 0, s = n.length;
    for (n = n.slice(); s--; )
      i = n[s] * a + o, n[s] = i % De | 0, o = i / De | 0;
    return o && n.unshift(o), n;
  }
  function t(n, a, i, o) {
    var s, l;
    if (i != o)
      l = i > o ? 1 : -1;
    else
      for (s = l = 0; s < i; s++)
        if (n[s] != a[s]) {
          l = n[s] > a[s] ? 1 : -1;
          break;
        }
    return l;
  }
  function r(n, a, i) {
    for (var o = 0; i--; )
      n[i] -= o, o = n[i] < a[i] ? 1 : 0, n[i] = o * De + n[i] - a[i];
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function(n, a, i, o) {
    var s, l, c, u, f, p, b, m, v, g, _, x, A, w, y, S, O, T, C = n.constructor, M = n.s == a.s ? 1 : -1, B = n.d, N = a.d;
    if (!n.s) return new C(n);
    if (!a.s) throw Error(ut + "Division by zero");
    for (l = n.e - a.e, O = N.length, y = B.length, b = new C(M), m = b.d = [], c = 0; N[c] == (B[c] || 0); ) ++c;
    if (N[c] > (B[c] || 0) && --l, i == null ? x = i = C.precision : o ? x = i + (Be(n) - Be(a)) + 1 : x = i, x < 0) return new C(0);
    if (x = x / _e + 2 | 0, c = 0, O == 1)
      for (u = 0, N = N[0], x++; (c < y || u) && x--; c++)
        A = u * De + (B[c] || 0), m[c] = A / N | 0, u = A % N | 0;
    else {
      for (u = De / (N[0] + 1) | 0, u > 1 && (N = e(N, u), B = e(B, u), O = N.length, y = B.length), w = O, v = B.slice(0, O), g = v.length; g < O; ) v[g++] = 0;
      T = N.slice(), T.unshift(0), S = N[0], N[1] >= De / 2 && ++S;
      do
        u = 0, s = t(N, v, O, g), s < 0 ? (_ = v[0], O != g && (_ = _ * De + (v[1] || 0)), u = _ / S | 0, u > 1 ? (u >= De && (u = De - 1), f = e(N, u), p = f.length, g = v.length, s = t(f, v, p, g), s == 1 && (u--, r(f, O < p ? T : N, p))) : (u == 0 && (s = u = 1), f = N.slice()), p = f.length, p < g && f.unshift(0), r(v, f, g), s == -1 && (g = v.length, s = t(N, v, O, g), s < 1 && (u++, r(v, O < g ? T : N, g))), g = v.length) : s === 0 && (u++, v = [0]), m[c++] = u, s && v[0] ? v[g++] = B[w] || 0 : (v = [B[w]], g = 1);
      while ((w++ < y || v[0] !== void 0) && x--);
    }
    return m[0] || m.shift(), b.e = l, he(b, o ? i + Be(b) + 1 : i);
  };
})();
function Z3(e, t) {
  var r, n, a, i, o, s, l = 0, c = 0, u = e.constructor, f = u.precision;
  if (Be(e) > 16) throw Error($p + Be(e));
  if (!e.s) return new u(rt);
  for (xe = !1, s = f, o = new u(0.03125); e.abs().gte(0.1); )
    e = e.times(o), c += 5;
  for (n = Math.log(xr(2, c)) / Math.LN10 * 2 + 5 | 0, s += n, r = a = i = new u(rt), u.precision = s; ; ) {
    if (a = he(a.times(e), s), r = r.times(++l), o = i.plus(Lt(a, r, s)), _t(o.d).slice(0, s) === _t(i.d).slice(0, s)) {
      for (; c--; ) i = he(i.times(i), s);
      return u.precision = f, t == null ? (xe = !0, he(i, f)) : i;
    }
    i = o;
  }
}
function Be(e) {
  for (var t = e.e * _e, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function Iu(e, t, r) {
  if (t > e.LN10.sd())
    throw xe = !0, r && (e.precision = r), Error(ut + "LN10 precision limit exceeded");
  return he(new e(e.LN10), t);
}
function rr(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Aa(e, t) {
  var r, n, a, i, o, s, l, c, u, f = 1, p = 10, b = e, m = b.d, v = b.constructor, g = v.precision;
  if (b.s < 1) throw Error(ut + (b.s ? "NaN" : "-Infinity"));
  if (b.eq(rt)) return new v(0);
  if (t == null ? (xe = !1, c = g) : c = t, b.eq(10))
    return t == null && (xe = !0), Iu(v, c);
  if (c += p, v.precision = c, r = _t(m), n = r.charAt(0), i = Be(b), Math.abs(i) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3; )
      b = b.times(e), r = _t(b.d), n = r.charAt(0), f++;
    i = Be(b), n > 1 ? (b = new v("0." + r), i++) : b = new v(n + "." + r.slice(1));
  } else
    return l = Iu(v, c + 2, g).times(i + ""), b = Aa(new v(n + "." + r.slice(1)), c - p).plus(l), v.precision = g, t == null ? (xe = !0, he(b, g)) : b;
  for (s = o = b = Lt(b.minus(rt), b.plus(rt), c), u = he(b.times(b), c), a = 3; ; ) {
    if (o = he(o.times(u), c), l = s.plus(Lt(o, new v(a), c)), _t(l.d).slice(0, c) === _t(s.d).slice(0, c))
      return s = s.times(2), i !== 0 && (s = s.plus(Iu(v, c + 2, g).times(i + ""))), s = Lt(s, new v(f), c), v.precision = g, t == null ? (xe = !0, he(s, g)) : s;
    s = l, a += 2;
  }
}
function Db(e, t) {
  var r, n, a;
  for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48; ) ++n;
  for (a = t.length; t.charCodeAt(a - 1) === 48; ) --a;
  if (t = t.slice(n, a), t) {
    if (a -= n, r = r - n - 1, e.e = qn(r / _e), e.d = [], n = (r + 1) % _e, r < 0 && (n += _e), n < a) {
      for (n && e.d.push(+t.slice(0, n)), a -= _e; n < a; ) e.d.push(+t.slice(n, n += _e));
      t = t.slice(n), n = _e - t.length;
    } else
      n -= a;
    for (; n--; ) t += "0";
    if (e.d.push(+t), xe && (e.e > Gi || e.e < -Gi)) throw Error($p + r);
  } else
    e.s = 0, e.e = 0, e.d = [0];
  return e;
}
function he(e, t, r) {
  var n, a, i, o, s, l, c, u, f = e.d;
  for (o = 1, i = f[0]; i >= 10; i /= 10) o++;
  if (n = t - o, n < 0)
    n += _e, a = t, c = f[u = 0];
  else {
    if (u = Math.ceil((n + 1) / _e), i = f.length, u >= i) return e;
    for (c = i = f[u], o = 1; i >= 10; i /= 10) o++;
    n %= _e, a = n - _e + o;
  }
  if (r !== void 0 && (i = xr(10, o - a - 1), s = c / i % 10 | 0, l = t < 0 || f[u + 1] !== void 0 || c % i, l = r < 4 ? (s || l) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (r == 4 || l || r == 6 && // Check whether the digit to the left of the rounding digit is odd.
  (n > 0 ? a > 0 ? c / xr(10, o - a) : 0 : f[u - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7))), t < 1 || !f[0])
    return l ? (i = Be(e), f.length = 1, t = t - i - 1, f[0] = xr(10, (_e - t % _e) % _e), e.e = qn(-t / _e) || 0) : (f.length = 1, f[0] = e.e = e.s = 0), e;
  if (n == 0 ? (f.length = u, i = 1, u--) : (f.length = u + 1, i = xr(10, _e - n), f[u] = a > 0 ? (c / xr(10, o - a) % xr(10, a) | 0) * i : 0), l)
    for (; ; )
      if (u == 0) {
        (f[0] += i) == De && (f[0] = 1, ++e.e);
        break;
      } else {
        if (f[u] += i, f[u] != De) break;
        f[u--] = 0, i = 1;
      }
  for (n = f.length; f[--n] === 0; ) f.pop();
  if (xe && (e.e > Gi || e.e < -Gi))
    throw Error($p + Be(e));
  return e;
}
function Q3(e, t) {
  var r, n, a, i, o, s, l, c, u, f, p = e.constructor, b = p.precision;
  if (!e.s || !t.s)
    return t.s ? t.s = -t.s : t = new p(e), xe ? he(t, b) : t;
  if (l = e.d, f = t.d, n = t.e, c = e.e, l = l.slice(), o = c - n, o) {
    for (u = o < 0, u ? (r = l, o = -o, s = f.length) : (r = f, n = c, s = l.length), a = Math.max(Math.ceil(b / _e), s) + 2, o > a && (o = a, r.length = 1), r.reverse(), a = o; a--; ) r.push(0);
    r.reverse();
  } else {
    for (a = l.length, s = f.length, u = a < s, u && (s = a), a = 0; a < s; a++)
      if (l[a] != f[a]) {
        u = l[a] < f[a];
        break;
      }
    o = 0;
  }
  for (u && (r = l, l = f, f = r, t.s = -t.s), s = l.length, a = f.length - s; a > 0; --a) l[s++] = 0;
  for (a = f.length; a > o; ) {
    if (l[--a] < f[a]) {
      for (i = a; i && l[--i] === 0; ) l[i] = De - 1;
      --l[i], l[a] += De;
    }
    l[a] -= f[a];
  }
  for (; l[--s] === 0; ) l.pop();
  for (; l[0] === 0; l.shift()) --n;
  return l[0] ? (t.d = l, t.e = n, xe ? he(t, b) : t) : new p(0);
}
function kr(e, t, r) {
  var n, a = Be(e), i = _t(e.d), o = i.length;
  return t ? (r && (n = r - o) > 0 ? i = i.charAt(0) + "." + i.slice(1) + rr(n) : o > 1 && (i = i.charAt(0) + "." + i.slice(1)), i = i + (a < 0 ? "e" : "e+") + a) : a < 0 ? (i = "0." + rr(-a - 1) + i, r && (n = r - o) > 0 && (i += rr(n))) : a >= o ? (i += rr(a + 1 - o), r && (n = r - a - 1) > 0 && (i = i + "." + rr(n))) : ((n = a + 1) < o && (i = i.slice(0, n) + "." + i.slice(n)), r && (n = r - o) > 0 && (a + 1 === o && (i += "."), i += rr(n))), e.s < 0 ? "-" + i : i;
}
function Rb(e, t) {
  if (e.length > t)
    return e.length = t, !0;
}
function e_(e) {
  var t, r, n;
  function a(i) {
    var o = this;
    if (!(o instanceof a)) return new a(i);
    if (o.constructor = a, i instanceof a) {
      o.s = i.s, o.e = i.e, o.d = (i = i.d) ? i.slice() : i;
      return;
    }
    if (typeof i == "number") {
      if (i * 0 !== 0)
        throw Error(Cr + i);
      if (i > 0)
        o.s = 1;
      else if (i < 0)
        i = -i, o.s = -1;
      else {
        o.s = 0, o.e = 0, o.d = [0];
        return;
      }
      if (i === ~~i && i < 1e7) {
        o.e = 0, o.d = [i];
        return;
      }
      return Db(o, i.toString());
    } else if (typeof i != "string")
      throw Error(Cr + i);
    if (i.charCodeAt(0) === 45 ? (i = i.slice(1), o.s = -1) : o.s = 1, DT.test(i)) Db(o, i);
    else throw Error(Cr + i);
  }
  if (a.prototype = U, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.clone = e_, a.config = a.set = RT, e === void 0 && (e = {}), e)
    for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0; t < n.length; ) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
  return a.config(e), a;
}
function RT(e) {
  if (!e || typeof e != "object")
    throw Error(ut + "Object expected");
  var t, r, n, a = [
    "precision",
    1,
    Ln,
    "rounding",
    0,
    8,
    "toExpNeg",
    -1 / 0,
    0,
    "toExpPos",
    0,
    1 / 0
  ];
  for (t = 0; t < a.length; t += 3)
    if ((n = e[r = a[t]]) !== void 0)
      if (qn(n) === n && n >= a[t + 1] && n <= a[t + 2]) this[r] = n;
      else throw Error(Cr + r + ": " + n);
  if ((n = e[r = "LN10"]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(Cr + r + ": " + n);
  return this;
}
var Dp = e_($T);
rt = new Dp(1);
const pe = Dp;
function LT(e) {
  return KT(e) || zT(e) || FT(e) || qT();
}
function qT() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function FT(e, t) {
  if (e) {
    if (typeof e == "string") return Gf(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Gf(e, t);
  }
}
function zT(e) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e);
}
function KT(e) {
  if (Array.isArray(e)) return Gf(e);
}
function Gf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++)
    n[r] = e[r];
  return n;
}
var WT = function(t) {
  return t;
}, t_ = {}, r_ = function(t) {
  return t === t_;
}, Lb = function(t) {
  return function r() {
    return arguments.length === 0 || arguments.length === 1 && r_(arguments.length <= 0 ? void 0 : arguments[0]) ? r : t.apply(void 0, arguments);
  };
}, UT = function e(t, r) {
  return t === 1 ? r : Lb(function() {
    for (var n = arguments.length, a = new Array(n), i = 0; i < n; i++)
      a[i] = arguments[i];
    var o = a.filter(function(s) {
      return s !== t_;
    }).length;
    return o >= t ? r.apply(void 0, a) : e(t - o, Lb(function() {
      for (var s = arguments.length, l = new Array(s), c = 0; c < s; c++)
        l[c] = arguments[c];
      var u = a.map(function(f) {
        return r_(f) ? l.shift() : f;
      });
      return r.apply(void 0, LT(u).concat(l));
    }));
  });
}, Go = function(t) {
  return UT(t.length, t);
}, Vf = function(t, r) {
  for (var n = [], a = t; a < r; ++a)
    n[a - t] = a;
  return n;
}, HT = Go(function(e, t) {
  return Array.isArray(t) ? t.map(e) : Object.keys(t).map(function(r) {
    return t[r];
  }).map(e);
}), GT = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  if (!r.length)
    return WT;
  var a = r.reverse(), i = a[0], o = a.slice(1);
  return function() {
    return o.reduce(function(s, l) {
      return l(s);
    }, i.apply(void 0, arguments));
  };
}, Xf = function(t) {
  return Array.isArray(t) ? t.reverse() : t.split("").reverse.join("");
}, n_ = function(t) {
  var r = null, n = null;
  return function() {
    for (var a = arguments.length, i = new Array(a), o = 0; o < a; o++)
      i[o] = arguments[o];
    return r && i.every(function(s, l) {
      return s === r[l];
    }) || (r = i, n = t.apply(void 0, i)), n;
  };
};
function VT(e) {
  var t;
  return e === 0 ? t = 1 : t = Math.floor(new pe(e).abs().log(10).toNumber()) + 1, t;
}
function XT(e, t, r) {
  for (var n = new pe(e), a = 0, i = []; n.lt(t) && a < 1e5; )
    i.push(n.toNumber()), n = n.add(r), a++;
  return i;
}
var YT = Go(function(e, t, r) {
  var n = +e, a = +t;
  return n + r * (a - n);
}), JT = Go(function(e, t, r) {
  var n = t - +e;
  return n = n || 1 / 0, (r - e) / n;
}), ZT = Go(function(e, t, r) {
  var n = t - +e;
  return n = n || 1 / 0, Math.max(0, Math.min(1, (r - e) / n));
});
const Vo = {
  rangeStep: XT,
  getDigitCount: VT,
  interpolateNumber: YT,
  uninterpolateNumber: JT,
  uninterpolateTruncation: ZT
};
function Yf(e) {
  return tw(e) || ew(e) || a_(e) || QT();
}
function QT() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ew(e) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e);
}
function tw(e) {
  if (Array.isArray(e)) return Jf(e);
}
function Ta(e, t) {
  return aw(e) || nw(e, t) || a_(e, t) || rw();
}
function rw() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function a_(e, t) {
  if (e) {
    if (typeof e == "string") return Jf(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Jf(e, t);
  }
}
function Jf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++)
    n[r] = e[r];
  return n;
}
function nw(e, t) {
  if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(e)))) {
    var r = [], n = !0, a = !1, i = void 0;
    try {
      for (var o = e[Symbol.iterator](), s; !(n = (s = o.next()).done) && (r.push(s.value), !(t && r.length === t)); n = !0)
        ;
    } catch (l) {
      a = !0, i = l;
    } finally {
      try {
        !n && o.return != null && o.return();
      } finally {
        if (a) throw i;
      }
    }
    return r;
  }
}
function aw(e) {
  if (Array.isArray(e)) return e;
}
function i_(e) {
  var t = Ta(e, 2), r = t[0], n = t[1], a = r, i = n;
  return r > n && (a = n, i = r), [a, i];
}
function o_(e, t, r) {
  if (e.lte(0))
    return new pe(0);
  var n = Vo.getDigitCount(e.toNumber()), a = new pe(10).pow(n), i = e.div(a), o = n !== 1 ? 0.05 : 0.1, s = new pe(Math.ceil(i.div(o).toNumber())).add(r).mul(o), l = s.mul(a);
  return t ? l : new pe(Math.ceil(l));
}
function iw(e, t, r) {
  var n = 1, a = new pe(e);
  if (!a.isint() && r) {
    var i = Math.abs(e);
    i < 1 ? (n = new pe(10).pow(Vo.getDigitCount(e) - 1), a = new pe(Math.floor(a.div(n).toNumber())).mul(n)) : i > 1 && (a = new pe(Math.floor(e)));
  } else e === 0 ? a = new pe(Math.floor((t - 1) / 2)) : r || (a = new pe(Math.floor(e)));
  var o = Math.floor((t - 1) / 2), s = GT(HT(function(l) {
    return a.add(new pe(l - o).mul(n)).toNumber();
  }), Vf);
  return s(0, t);
}
function s_(e, t, r, n) {
  var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
  if (!Number.isFinite((t - e) / (r - 1)))
    return {
      step: new pe(0),
      tickMin: new pe(0),
      tickMax: new pe(0)
    };
  var i = o_(new pe(t).sub(e).div(r - 1), n, a), o;
  e <= 0 && t >= 0 ? o = new pe(0) : (o = new pe(e).add(t).div(2), o = o.sub(new pe(o).mod(i)));
  var s = Math.ceil(o.sub(e).div(i).toNumber()), l = Math.ceil(new pe(t).sub(o).div(i).toNumber()), c = s + l + 1;
  return c > r ? s_(e, t, r, n, a + 1) : (c < r && (l = t > 0 ? l + (r - c) : l, s = t > 0 ? s : s + (r - c)), {
    step: i,
    tickMin: o.sub(new pe(s).mul(i)),
    tickMax: o.add(new pe(l).mul(i))
  });
}
function ow(e) {
  var t = Ta(e, 2), r = t[0], n = t[1], a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, o = Math.max(a, 2), s = i_([r, n]), l = Ta(s, 2), c = l[0], u = l[1];
  if (c === -1 / 0 || u === 1 / 0) {
    var f = u === 1 / 0 ? [c].concat(Yf(Vf(0, a - 1).map(function() {
      return 1 / 0;
    }))) : [].concat(Yf(Vf(0, a - 1).map(function() {
      return -1 / 0;
    })), [u]);
    return r > n ? Xf(f) : f;
  }
  if (c === u)
    return iw(c, a, i);
  var p = s_(c, u, o, i), b = p.step, m = p.tickMin, v = p.tickMax, g = Vo.rangeStep(m, v.add(new pe(0.1).mul(b)), b);
  return r > n ? Xf(g) : g;
}
function sw(e, t) {
  var r = Ta(e, 2), n = r[0], a = r[1], i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, o = i_([n, a]), s = Ta(o, 2), l = s[0], c = s[1];
  if (l === -1 / 0 || c === 1 / 0)
    return [n, a];
  if (l === c)
    return [l];
  var u = Math.max(t, 2), f = o_(new pe(c).sub(l).div(u - 1), i, 0), p = [].concat(Yf(Vo.rangeStep(new pe(l), new pe(c).sub(new pe(0.99).mul(f)), f)), [c]);
  return n > a ? Xf(p) : p;
}
var lw = n_(ow), cw = n_(sw), uw = "Invariant failed";
function Mr(e, t) {
  throw new Error(uw);
}
var fw = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];
function hn(e) {
  "@babel/helpers - typeof";
  return hn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, hn(e);
}
function Vi() {
  return Vi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Vi.apply(this, arguments);
}
function dw(e, t) {
  return bw(e) || hw(e, t) || gw(e, t) || pw();
}
function pw() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gw(e, t) {
  if (e) {
    if (typeof e == "string") return qb(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return qb(e, t);
  }
}
function qb(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function hw(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function bw(e) {
  if (Array.isArray(e)) return e;
}
function vw(e, t) {
  if (e == null) return {};
  var r = mw(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function mw(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function yw(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function _w(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, u_(n.key), n);
  }
}
function xw(e, t, r) {
  return t && _w(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Sw(e, t, r) {
  return t = Xi(t), Aw(e, l_() ? Reflect.construct(t, r || [], Xi(e).constructor) : t.apply(e, r));
}
function Aw(e, t) {
  if (t && (hn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return Tw(e);
}
function Tw(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function l_() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (l_ = function() {
    return !!e;
  })();
}
function Xi(e) {
  return Xi = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, Xi(e);
}
function ww(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Zf(e, t);
}
function Zf(e, t) {
  return Zf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Zf(e, t);
}
function c_(e, t, r) {
  return t = u_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function u_(e) {
  var t = Ow(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function Ow(e, t) {
  if (hn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (hn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Xo = /* @__PURE__ */ (function(e) {
  function t() {
    return yw(this, t), Sw(this, t, arguments);
  }
  return ww(t, e), xw(t, [{
    key: "render",
    value: function() {
      var n = this.props, a = n.offset, i = n.layout, o = n.width, s = n.dataKey, l = n.data, c = n.dataPointFormatter, u = n.xAxis, f = n.yAxis, p = vw(n, fw), b = G(p, !1);
      this.props.direction === "x" && u.type !== "number" && Mr();
      var m = l.map(function(v) {
        var g = c(v, s), _ = g.x, x = g.y, A = g.value, w = g.errorVal;
        if (!w)
          return null;
        var y = [], S, O;
        if (Array.isArray(w)) {
          var T = dw(w, 2);
          S = T[0], O = T[1];
        } else
          S = O = w;
        if (i === "vertical") {
          var C = u.scale, M = x + a, B = M + o, N = M - o, j = C(A - S), $ = C(A + O);
          y.push({
            x1: $,
            y1: B,
            x2: $,
            y2: N
          }), y.push({
            x1: j,
            y1: M,
            x2: $,
            y2: M
          }), y.push({
            x1: j,
            y1: B,
            x2: j,
            y2: N
          });
        } else if (i === "horizontal") {
          var I = f.scale, R = _ + a, q = R - o, k = R + o, L = I(A - S), H = I(A + O);
          y.push({
            x1: q,
            y1: H,
            x2: k,
            y2: H
          }), y.push({
            x1: R,
            y1: L,
            x2: R,
            y2: H
          }), y.push({
            x1: q,
            y1: L,
            x2: k,
            y2: L
          });
        }
        return /* @__PURE__ */ E.createElement(se, Vi({
          className: "recharts-errorBar",
          key: "bar-".concat(y.map(function(X) {
            return "".concat(X.x1, "-").concat(X.x2, "-").concat(X.y1, "-").concat(X.y2);
          }))
        }, b), y.map(function(X) {
          return /* @__PURE__ */ E.createElement("line", Vi({}, X, {
            key: "line-".concat(X.x1, "-").concat(X.x2, "-").concat(X.y1, "-").concat(X.y2)
          }));
        }));
      });
      return /* @__PURE__ */ E.createElement(se, {
        className: "recharts-errorBars"
      }, m);
    }
  }]);
})(E.Component);
c_(Xo, "defaultProps", {
  stroke: "black",
  strokeWidth: 1.5,
  width: 5,
  offset: 0,
  layout: "horizontal"
});
c_(Xo, "displayName", "ErrorBar");
function wa(e) {
  "@babel/helpers - typeof";
  return wa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wa(e);
}
function Fb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function vr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fb(Object(r), !0).forEach(function(n) {
      Pw(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Pw(e, t, r) {
  return t = Bw(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Bw(e) {
  var t = Ew(e, "string");
  return wa(t) == "symbol" ? t : t + "";
}
function Ew(e, t) {
  if (wa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (wa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var f_ = function(t) {
  var r = t.children, n = t.formattedGraphicalItems, a = t.legendWidth, i = t.legendContent, o = tt(r, tn);
  if (!o)
    return null;
  var s = tn.defaultProps, l = s !== void 0 ? vr(vr({}, s), o.props) : {}, c;
  return o.props && o.props.payload ? c = o.props && o.props.payload : i === "children" ? c = (n || []).reduce(function(u, f) {
    var p = f.item, b = f.props, m = b.sectors || b.data || [];
    return u.concat(m.map(function(v) {
      return {
        type: o.props.iconType || p.props.legendType,
        value: v.name,
        color: v.fill,
        payload: v
      };
    }));
  }, []) : c = (n || []).map(function(u) {
    var f = u.item, p = f.type.defaultProps, b = p !== void 0 ? vr(vr({}, p), f.props) : {}, m = b.dataKey, v = b.name, g = b.legendType, _ = b.hide;
    return {
      inactive: _,
      dataKey: m,
      type: l.iconType || g || "square",
      color: Rp(f),
      value: v || m,
      // @ts-expect-error property strokeDasharray is required in Payload but optional in props
      payload: b
    };
  }), vr(vr(vr({}, l), tn.getWithHeight(o, a)), {}, {
    payload: c,
    item: o
  });
};
function Oa(e) {
  "@babel/helpers - typeof";
  return Oa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Oa(e);
}
function zb(e) {
  return kw(e) || jw(e) || Nw(e) || Cw();
}
function Cw() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Nw(e, t) {
  if (e) {
    if (typeof e == "string") return Qf(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Qf(e, t);
  }
}
function jw(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function kw(e) {
  if (Array.isArray(e)) return Qf(e);
}
function Qf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Kb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ae(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Kb(Object(r), !0).forEach(function(n) {
      nn(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Kb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function nn(e, t, r) {
  return t = Mw(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Mw(e) {
  var t = Iw(e, "string");
  return Oa(t) == "symbol" ? t : t + "";
}
function Iw(e, t) {
  if (Oa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Oa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Me(e, t, r) {
  return re(e) || re(t) ? r : Ie(t) ? nt(e, t, r) : Y(t) ? t(e) : r;
}
function ia(e, t, r, n) {
  var a = kT(e, function(s) {
    return Me(s, t);
  });
  if (r === "number") {
    var i = a.filter(function(s) {
      return z(s) || parseFloat(s);
    });
    return i.length ? [Ho(i), ar(i)] : [1 / 0, -1 / 0];
  }
  var o = n ? a.filter(function(s) {
    return !re(s);
  }) : a;
  return o.map(function(s) {
    return Ie(s) || s instanceof Date ? s : "";
  });
}
var $w = function(t) {
  var r, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [], a = arguments.length > 2 ? arguments[2] : void 0, i = arguments.length > 3 ? arguments[3] : void 0, o = -1, s = (r = n?.length) !== null && r !== void 0 ? r : 0;
  if (s <= 1)
    return 0;
  if (i && i.axisType === "angleAxis" && Math.abs(Math.abs(i.range[1] - i.range[0]) - 360) <= 1e-6)
    for (var l = i.range, c = 0; c < s; c++) {
      var u = c > 0 ? a[c - 1].coordinate : a[s - 1].coordinate, f = a[c].coordinate, p = c >= s - 1 ? a[0].coordinate : a[c + 1].coordinate, b = void 0;
      if (Ue(f - u) !== Ue(p - f)) {
        var m = [];
        if (Ue(p - f) === Ue(l[1] - l[0])) {
          b = p;
          var v = f + l[1] - l[0];
          m[0] = Math.min(v, (v + u) / 2), m[1] = Math.max(v, (v + u) / 2);
        } else {
          b = u;
          var g = p + l[1] - l[0];
          m[0] = Math.min(f, (g + f) / 2), m[1] = Math.max(f, (g + f) / 2);
        }
        var _ = [Math.min(f, (b + f) / 2), Math.max(f, (b + f) / 2)];
        if (t > _[0] && t <= _[1] || t >= m[0] && t <= m[1]) {
          o = a[c].index;
          break;
        }
      } else {
        var x = Math.min(u, p), A = Math.max(u, p);
        if (t > (x + f) / 2 && t <= (A + f) / 2) {
          o = a[c].index;
          break;
        }
      }
    }
  else
    for (var w = 0; w < s; w++)
      if (w === 0 && t <= (n[w].coordinate + n[w + 1].coordinate) / 2 || w > 0 && w < s - 1 && t > (n[w].coordinate + n[w - 1].coordinate) / 2 && t <= (n[w].coordinate + n[w + 1].coordinate) / 2 || w === s - 1 && t > (n[w].coordinate + n[w - 1].coordinate) / 2) {
        o = n[w].index;
        break;
      }
  return o;
}, Rp = function(t) {
  var r, n = t, a = n.type.displayName, i = (r = t.type) !== null && r !== void 0 && r.defaultProps ? Ae(Ae({}, t.type.defaultProps), t.props) : t.props, o = i.stroke, s = i.fill, l;
  switch (a) {
    case "Line":
      l = o;
      break;
    case "Area":
    case "Radar":
      l = o && o !== "none" ? o : s;
      break;
    default:
      l = s;
      break;
  }
  return l;
}, Dw = function(t) {
  var r = t.barSize, n = t.totalSize, a = t.stackGroups, i = a === void 0 ? {} : a;
  if (!i)
    return {};
  for (var o = {}, s = Object.keys(i), l = 0, c = s.length; l < c; l++)
    for (var u = i[s[l]].stackGroups, f = Object.keys(u), p = 0, b = f.length; p < b; p++) {
      var m = u[f[p]], v = m.items, g = m.cateAxisId, _ = v.filter(function(O) {
        return Rt(O.type).indexOf("Bar") >= 0;
      });
      if (_ && _.length) {
        var x = _[0].type.defaultProps, A = x !== void 0 ? Ae(Ae({}, x), _[0].props) : _[0].props, w = A.barSize, y = A[g];
        o[y] || (o[y] = []);
        var S = re(w) ? r : w;
        o[y].push({
          item: _[0],
          stackList: _.slice(1),
          barSize: re(S) ? void 0 : He(S, n, 0)
        });
      }
    }
  return o;
}, Rw = function(t) {
  var r = t.barGap, n = t.barCategoryGap, a = t.bandSize, i = t.sizeList, o = i === void 0 ? [] : i, s = t.maxBarSize, l = o.length;
  if (l < 1) return null;
  var c = He(r, a, 0, !0), u, f = [];
  if (o[0].barSize === +o[0].barSize) {
    var p = !1, b = a / l, m = o.reduce(function(w, y) {
      return w + y.barSize || 0;
    }, 0);
    m += (l - 1) * c, m >= a && (m -= (l - 1) * c, c = 0), m >= a && b > 0 && (p = !0, b *= 0.9, m = l * b);
    var v = (a - m) / 2 >> 0, g = {
      offset: v - c,
      size: 0
    };
    u = o.reduce(function(w, y) {
      var S = {
        item: y.item,
        position: {
          offset: g.offset + g.size + c,
          // @ts-expect-error the type check above does not check for type number explicitly
          size: p ? b : y.barSize
        }
      }, O = [].concat(zb(w), [S]);
      return g = O[O.length - 1].position, y.stackList && y.stackList.length && y.stackList.forEach(function(T) {
        O.push({
          item: T,
          position: g
        });
      }), O;
    }, f);
  } else {
    var _ = He(n, a, 0, !0);
    a - 2 * _ - (l - 1) * c <= 0 && (c = 0);
    var x = (a - 2 * _ - (l - 1) * c) / l;
    x > 1 && (x >>= 0);
    var A = s === +s ? Math.min(x, s) : x;
    u = o.reduce(function(w, y, S) {
      var O = [].concat(zb(w), [{
        item: y.item,
        position: {
          offset: _ + (x + c) * S + (x - A) / 2,
          size: A
        }
      }]);
      return y.stackList && y.stackList.length && y.stackList.forEach(function(T) {
        O.push({
          item: T,
          position: O[O.length - 1].position
        });
      }), O;
    }, f);
  }
  return u;
}, Lw = function(t, r, n, a) {
  var i = n.children, o = n.width, s = n.margin, l = o - (s.left || 0) - (s.right || 0), c = f_({
    children: i,
    legendWidth: l
  });
  if (c) {
    var u = a || {}, f = u.width, p = u.height, b = c.align, m = c.verticalAlign, v = c.layout;
    if ((v === "vertical" || v === "horizontal" && m === "middle") && b !== "center" && z(t[b]))
      return Ae(Ae({}, t), {}, nn({}, b, t[b] + (f || 0)));
    if ((v === "horizontal" || v === "vertical" && b === "center") && m !== "middle" && z(t[m]))
      return Ae(Ae({}, t), {}, nn({}, m, t[m] + (p || 0)));
  }
  return t;
}, qw = function(t, r, n) {
  return re(r) ? !0 : t === "horizontal" ? r === "yAxis" : t === "vertical" || n === "x" ? r === "xAxis" : n === "y" ? r === "yAxis" : !0;
}, d_ = function(t, r, n, a, i) {
  var o = r.props.children, s = ct(o, Xo).filter(function(c) {
    return qw(a, i, c.props.direction);
  });
  if (s && s.length) {
    var l = s.map(function(c) {
      return c.props.dataKey;
    });
    return t.reduce(function(c, u) {
      var f = Me(u, n);
      if (re(f)) return c;
      var p = Array.isArray(f) ? [Ho(f), ar(f)] : [f, f], b = l.reduce(function(m, v) {
        var g = Me(u, v, 0), _ = p[0] - Math.abs(Array.isArray(g) ? g[0] : g), x = p[1] + Math.abs(Array.isArray(g) ? g[1] : g);
        return [Math.min(_, m[0]), Math.max(x, m[1])];
      }, [1 / 0, -1 / 0]);
      return [Math.min(b[0], c[0]), Math.max(b[1], c[1])];
    }, [1 / 0, -1 / 0]);
  }
  return null;
}, Fw = function(t, r, n, a, i) {
  var o = r.map(function(s) {
    return d_(t, s, n, i, a);
  }).filter(function(s) {
    return !re(s);
  });
  return o && o.length ? o.reduce(function(s, l) {
    return [Math.min(s[0], l[0]), Math.max(s[1], l[1])];
  }, [1 / 0, -1 / 0]) : null;
}, p_ = function(t, r, n, a, i) {
  var o = r.map(function(l) {
    var c = l.props.dataKey;
    return n === "number" && c && d_(t, l, c, a) || ia(t, c, n, i);
  });
  if (n === "number")
    return o.reduce(
      // @ts-expect-error if (type === number) means that the domain is numerical type
      // - but this link is missing in the type definition
      function(l, c) {
        return [Math.min(l[0], c[0]), Math.max(l[1], c[1])];
      },
      [1 / 0, -1 / 0]
    );
  var s = {};
  return o.reduce(function(l, c) {
    for (var u = 0, f = c.length; u < f; u++)
      s[c[u]] || (s[c[u]] = !0, l.push(c[u]));
    return l;
  }, []);
}, g_ = function(t, r) {
  return t === "horizontal" && r === "xAxis" || t === "vertical" && r === "yAxis" || t === "centric" && r === "angleAxis" || t === "radial" && r === "radiusAxis";
}, h_ = function(t, r, n, a) {
  if (a)
    return t.map(function(l) {
      return l.coordinate;
    });
  var i, o, s = t.map(function(l) {
    return l.coordinate === r && (i = !0), l.coordinate === n && (o = !0), l.coordinate;
  });
  return i || s.push(r), o || s.push(n), s;
}, Dt = function(t, r, n) {
  if (!t) return null;
  var a = t.scale, i = t.duplicateDomain, o = t.type, s = t.range, l = t.realScaleType === "scaleBand" ? a.bandwidth() / 2 : 2, c = (r || n) && o === "category" && a.bandwidth ? a.bandwidth() / l : 0;
  if (c = t.axisType === "angleAxis" && s?.length >= 2 ? Ue(s[0] - s[1]) * 2 * c : c, r && (t.ticks || t.niceTicks)) {
    var u = (t.ticks || t.niceTicks).map(function(f) {
      var p = i ? i.indexOf(f) : f;
      return {
        // If the scaleContent is not a number, the coordinate will be NaN.
        // That could be the case for example with a PointScale and a string as domain.
        coordinate: a(p) + c,
        value: f,
        offset: c
      };
    });
    return u.filter(function(f) {
      return !In(f.coordinate);
    });
  }
  return t.isCategorical && t.categoricalDomain ? t.categoricalDomain.map(function(f, p) {
    return {
      coordinate: a(f) + c,
      value: f,
      index: p,
      offset: c
    };
  }) : a.ticks && !n ? a.ticks(t.tickCount).map(function(f) {
    return {
      coordinate: a(f) + c,
      value: f,
      offset: c
    };
  }) : a.domain().map(function(f, p) {
    return {
      coordinate: a(f) + c,
      value: i ? i[f] : f,
      index: p,
      offset: c
    };
  });
}, $u = /* @__PURE__ */ new WeakMap(), gi = function(t, r) {
  if (typeof r != "function")
    return t;
  $u.has(t) || $u.set(t, /* @__PURE__ */ new WeakMap());
  var n = $u.get(t);
  if (n.has(r))
    return n.get(r);
  var a = function() {
    t.apply(void 0, arguments), r.apply(void 0, arguments);
  };
  return n.set(r, a), a;
}, b_ = function(t, r, n) {
  var a = t.scale, i = t.type, o = t.layout, s = t.axisType;
  if (a === "auto")
    return o === "radial" && s === "radiusAxis" ? {
      scale: ma(),
      realScaleType: "band"
    } : o === "radial" && s === "angleAxis" ? {
      scale: Ki(),
      realScaleType: "linear"
    } : i === "category" && r && (r.indexOf("LineChart") >= 0 || r.indexOf("AreaChart") >= 0 || r.indexOf("ComposedChart") >= 0 && !n) ? {
      scale: aa(),
      realScaleType: "point"
    } : i === "category" ? {
      scale: ma(),
      realScaleType: "band"
    } : {
      scale: Ki(),
      realScaleType: "linear"
    };
  if (Ya(a)) {
    var l = "scale".concat(jo(a));
    return {
      scale: (Bb[l] || aa)(),
      realScaleType: Bb[l] ? l : "point"
    };
  }
  return Y(a) ? {
    scale: a
  } : {
    scale: aa(),
    realScaleType: "point"
  };
}, Wb = 1e-4, v_ = function(t) {
  var r = t.domain();
  if (!(!r || r.length <= 2)) {
    var n = r.length, a = t.range(), i = Math.min(a[0], a[1]) - Wb, o = Math.max(a[0], a[1]) + Wb, s = t(r[0]), l = t(r[n - 1]);
    (s < i || s > o || l < i || l > o) && t.domain([r[0], r[n - 1]]);
  }
}, zw = function(t, r) {
  if (!t)
    return null;
  for (var n = 0, a = t.length; n < a; n++)
    if (t[n].item === r)
      return t[n].position;
  return null;
}, Kw = function(t, r) {
  if (!r || r.length !== 2 || !z(r[0]) || !z(r[1]))
    return t;
  var n = Math.min(r[0], r[1]), a = Math.max(r[0], r[1]), i = [t[0], t[1]];
  return (!z(t[0]) || t[0] < n) && (i[0] = n), (!z(t[1]) || t[1] > a) && (i[1] = a), i[0] > a && (i[0] = a), i[1] < n && (i[1] = n), i;
}, Ww = function(t) {
  var r = t.length;
  if (!(r <= 0))
    for (var n = 0, a = t[0].length; n < a; ++n)
      for (var i = 0, o = 0, s = 0; s < r; ++s) {
        var l = In(t[s][n][1]) ? t[s][n][0] : t[s][n][1];
        l >= 0 ? (t[s][n][0] = i, t[s][n][1] = i + l, i = t[s][n][1]) : (t[s][n][0] = o, t[s][n][1] = o + l, o = t[s][n][1]);
      }
}, Uw = function(t) {
  var r = t.length;
  if (!(r <= 0))
    for (var n = 0, a = t[0].length; n < a; ++n)
      for (var i = 0, o = 0; o < r; ++o) {
        var s = In(t[o][n][1]) ? t[o][n][0] : t[o][n][1];
        s >= 0 ? (t[o][n][0] = i, t[o][n][1] = i + s, i = t[o][n][1]) : (t[o][n][0] = 0, t[o][n][1] = 0);
      }
}, Hw = {
  sign: Ww,
  // @ts-expect-error definitelytyped types are incorrect
  expand: k4,
  // @ts-expect-error definitelytyped types are incorrect
  none: on,
  // @ts-expect-error definitelytyped types are incorrect
  silhouette: M4,
  // @ts-expect-error definitelytyped types are incorrect
  wiggle: I4,
  positive: Uw
}, Gw = function(t, r, n) {
  var a = r.map(function(s) {
    return s.props.dataKey;
  }), i = Hw[n], o = j4().keys(a).value(function(s, l) {
    return +Me(s, l, 0);
  }).order(Ef).offset(i);
  return o(t);
}, Vw = function(t, r, n, a, i, o) {
  if (!t)
    return null;
  var s = o ? r.reverse() : r, l = {}, c = s.reduce(function(f, p) {
    var b, m = (b = p.type) !== null && b !== void 0 && b.defaultProps ? Ae(Ae({}, p.type.defaultProps), p.props) : p.props, v = m.stackId, g = m.hide;
    if (g)
      return f;
    var _ = m[n], x = f[_] || {
      hasStack: !1,
      stackGroups: {}
    };
    if (Ie(v)) {
      var A = x.stackGroups[v] || {
        numericAxisId: n,
        cateAxisId: a,
        items: []
      };
      A.items.push(p), x.hasStack = !0, x.stackGroups[v] = A;
    } else
      x.stackGroups[$n("_stackId_")] = {
        numericAxisId: n,
        cateAxisId: a,
        items: [p]
      };
    return Ae(Ae({}, f), {}, nn({}, _, x));
  }, l), u = {};
  return Object.keys(c).reduce(function(f, p) {
    var b = c[p];
    if (b.hasStack) {
      var m = {};
      b.stackGroups = Object.keys(b.stackGroups).reduce(function(v, g) {
        var _ = b.stackGroups[g];
        return Ae(Ae({}, v), {}, nn({}, g, {
          numericAxisId: n,
          cateAxisId: a,
          items: _.items,
          stackedData: Gw(t, _.items, i)
        }));
      }, m);
    }
    return Ae(Ae({}, f), {}, nn({}, p, b));
  }, u);
}, m_ = function(t, r) {
  var n = r.realScaleType, a = r.type, i = r.tickCount, o = r.originalDomain, s = r.allowDecimals, l = n || r.scale;
  if (l !== "auto" && l !== "linear")
    return null;
  if (i && a === "number" && o && (o[0] === "auto" || o[1] === "auto")) {
    var c = t.domain();
    if (!c.length)
      return null;
    var u = lw(c, i, s);
    return t.domain([Ho(u), ar(u)]), {
      niceTicks: u
    };
  }
  if (i && a === "number") {
    var f = t.domain(), p = cw(f, i, s);
    return {
      niceTicks: p
    };
  }
  return null;
};
function Ub(e) {
  var t = e.axis, r = e.ticks, n = e.bandSize, a = e.entry, i = e.index, o = e.dataKey;
  if (t.type === "category") {
    if (!t.allowDuplicatedCategory && t.dataKey && !re(a[t.dataKey])) {
      var s = wi(r, "value", a[t.dataKey]);
      if (s)
        return s.coordinate + n / 2;
    }
    return r[i] ? r[i].coordinate + n / 2 : null;
  }
  var l = Me(a, re(o) ? t.dataKey : o);
  return re(l) ? null : t.scale(l);
}
var Hb = function(t) {
  var r = t.axis, n = t.ticks, a = t.offset, i = t.bandSize, o = t.entry, s = t.index;
  if (r.type === "category")
    return n[s] ? n[s].coordinate + a : null;
  var l = Me(o, r.dataKey, r.domain[s]);
  return re(l) ? null : r.scale(l) - i / 2 + a;
}, Xw = function(t) {
  var r = t.numericAxis, n = r.scale.domain();
  if (r.type === "number") {
    var a = Math.min(n[0], n[1]), i = Math.max(n[0], n[1]);
    return a <= 0 && i >= 0 ? 0 : i < 0 ? i : a;
  }
  return n[0];
}, Yw = function(t, r) {
  var n, a = (n = t.type) !== null && n !== void 0 && n.defaultProps ? Ae(Ae({}, t.type.defaultProps), t.props) : t.props, i = a.stackId;
  if (Ie(i)) {
    var o = r[i];
    if (o) {
      var s = o.items.indexOf(t);
      return s >= 0 ? o.stackedData[s] : null;
    }
  }
  return null;
}, Jw = function(t) {
  return t.reduce(function(r, n) {
    return [Ho(n.concat([r[0]]).filter(z)), ar(n.concat([r[1]]).filter(z))];
  }, [1 / 0, -1 / 0]);
}, y_ = function(t, r, n) {
  return Object.keys(t).reduce(function(a, i) {
    var o = t[i], s = o.stackedData, l = s.reduce(function(c, u) {
      var f = Jw(u.slice(r, n + 1));
      return [Math.min(c[0], f[0]), Math.max(c[1], f[1])];
    }, [1 / 0, -1 / 0]);
    return [Math.min(l[0], a[0]), Math.max(l[1], a[1])];
  }, [1 / 0, -1 / 0]).map(function(a) {
    return a === 1 / 0 || a === -1 / 0 ? 0 : a;
  });
}, Gb = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, Vb = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, ed = function(t, r, n) {
  if (Y(t))
    return t(r, n);
  if (!Array.isArray(t))
    return r;
  var a = [];
  if (z(t[0]))
    a[0] = n ? t[0] : Math.min(t[0], r[0]);
  else if (Gb.test(t[0])) {
    var i = +Gb.exec(t[0])[1];
    a[0] = r[0] - i;
  } else Y(t[0]) ? a[0] = t[0](r[0]) : a[0] = r[0];
  if (z(t[1]))
    a[1] = n ? t[1] : Math.max(t[1], r[1]);
  else if (Vb.test(t[1])) {
    var o = +Vb.exec(t[1])[1];
    a[1] = r[1] + o;
  } else Y(t[1]) ? a[1] = t[1](r[1]) : a[1] = r[1];
  return a;
}, Yi = function(t, r, n) {
  if (t && t.scale && t.scale.bandwidth) {
    var a = t.scale.bandwidth();
    if (!n || a > 0)
      return a;
  }
  if (t && r && r.length >= 2) {
    for (var i = dp(r, function(f) {
      return f.coordinate;
    }), o = 1 / 0, s = 1, l = i.length; s < l; s++) {
      var c = i[s], u = i[s - 1];
      o = Math.min((c.coordinate || 0) - (u.coordinate || 0), o);
    }
    return o === 1 / 0 ? 0 : o;
  }
  return n ? void 0 : 0;
}, Xb = function(t, r, n) {
  return !t || !t.length || gn(t, nt(n, "type.defaultProps.domain")) ? r : t;
}, __ = function(t, r) {
  var n = t.type.defaultProps ? Ae(Ae({}, t.type.defaultProps), t.props) : t.props, a = n.dataKey, i = n.name, o = n.unit, s = n.formatter, l = n.tooltipType, c = n.chartType, u = n.hide;
  return Ae(Ae({}, G(t, !1)), {}, {
    dataKey: a,
    unit: o,
    formatter: s,
    name: i || a,
    color: Rp(t),
    value: Me(r, a),
    type: l,
    payload: r,
    chartType: c,
    hide: u
  });
};
function Pa(e) {
  "@babel/helpers - typeof";
  return Pa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Pa(e);
}
function Yb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Mt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Yb(Object(r), !0).forEach(function(n) {
      x_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Yb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function x_(e, t, r) {
  return t = Zw(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Zw(e) {
  var t = Qw(e, "string");
  return Pa(t) == "symbol" ? t : t + "";
}
function Qw(e, t) {
  if (Pa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Pa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function eO(e, t) {
  return aO(e) || nO(e, t) || rO(e, t) || tO();
}
function tO() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function rO(e, t) {
  if (e) {
    if (typeof e == "string") return Jb(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Jb(e, t);
  }
}
function Jb(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function nO(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function aO(e) {
  if (Array.isArray(e)) return e;
}
var Ji = Math.PI / 180, iO = function(t) {
  return t * 180 / Math.PI;
}, me = function(t, r, n, a) {
  return {
    x: t + Math.cos(-Ji * a) * n,
    y: r + Math.sin(-Ji * a) * n
  };
}, S_ = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  return Math.min(Math.abs(t - (n.left || 0) - (n.right || 0)), Math.abs(r - (n.top || 0) - (n.bottom || 0))) / 2;
}, oO = function(t, r, n, a, i) {
  var o = t.width, s = t.height, l = t.startAngle, c = t.endAngle, u = He(t.cx, o, o / 2), f = He(t.cy, s, s / 2), p = S_(o, s, n), b = He(t.innerRadius, p, 0), m = He(t.outerRadius, p, p * 0.8), v = Object.keys(r);
  return v.reduce(function(g, _) {
    var x = r[_], A = x.domain, w = x.reversed, y;
    if (re(x.range))
      a === "angleAxis" ? y = [l, c] : a === "radiusAxis" && (y = [b, m]), w && (y = [y[1], y[0]]);
    else {
      y = x.range;
      var S = y, O = eO(S, 2);
      l = O[0], c = O[1];
    }
    var T = b_(x, i), C = T.realScaleType, M = T.scale;
    M.domain(A).range(y), v_(M);
    var B = m_(M, Mt(Mt({}, x), {}, {
      realScaleType: C
    })), N = Mt(Mt(Mt({}, x), B), {}, {
      range: y,
      radius: m,
      realScaleType: C,
      scale: M,
      cx: u,
      cy: f,
      innerRadius: b,
      outerRadius: m,
      startAngle: l,
      endAngle: c
    });
    return Mt(Mt({}, g), {}, x_({}, _, N));
  }, {});
}, sO = function(t, r) {
  var n = t.x, a = t.y, i = r.x, o = r.y;
  return Math.sqrt(Math.pow(n - i, 2) + Math.pow(a - o, 2));
}, lO = function(t, r) {
  var n = t.x, a = t.y, i = r.cx, o = r.cy, s = sO({
    x: n,
    y: a
  }, {
    x: i,
    y: o
  });
  if (s <= 0)
    return {
      radius: s
    };
  var l = (n - i) / s, c = Math.acos(l);
  return a > o && (c = 2 * Math.PI - c), {
    radius: s,
    angle: iO(c),
    angleInRadian: c
  };
}, cO = function(t) {
  var r = t.startAngle, n = t.endAngle, a = Math.floor(r / 360), i = Math.floor(n / 360), o = Math.min(a, i);
  return {
    startAngle: r - o * 360,
    endAngle: n - o * 360
  };
}, uO = function(t, r) {
  var n = r.startAngle, a = r.endAngle, i = Math.floor(n / 360), o = Math.floor(a / 360), s = Math.min(i, o);
  return t + s * 360;
}, Zb = function(t, r) {
  var n = t.x, a = t.y, i = lO({
    x: n,
    y: a
  }, r), o = i.radius, s = i.angle, l = r.innerRadius, c = r.outerRadius;
  if (o < l || o > c)
    return !1;
  if (o === 0)
    return !0;
  var u = cO(r), f = u.startAngle, p = u.endAngle, b = s, m;
  if (f <= p) {
    for (; b > p; )
      b -= 360;
    for (; b < f; )
      b += 360;
    m = b >= f && b <= p;
  } else {
    for (; b > f; )
      b -= 360;
    for (; b < p; )
      b += 360;
    m = b >= p && b <= f;
  }
  return m ? Mt(Mt({}, r), {}, {
    radius: o,
    angle: uO(b, r)
  }) : null;
}, A_ = function(t) {
  return !/* @__PURE__ */ ht(t) && !Y(t) && typeof t != "boolean" ? t.className : "";
};
function Ba(e) {
  "@babel/helpers - typeof";
  return Ba = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ba(e);
}
var fO = ["offset"];
function dO(e) {
  return bO(e) || hO(e) || gO(e) || pO();
}
function pO() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gO(e, t) {
  if (e) {
    if (typeof e == "string") return td(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return td(e, t);
  }
}
function hO(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function bO(e) {
  if (Array.isArray(e)) return td(e);
}
function td(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function vO(e, t) {
  if (e == null) return {};
  var r = mO(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function mO(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Qb(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ne(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Qb(Object(r), !0).forEach(function(n) {
      yO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Qb(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function yO(e, t, r) {
  return t = _O(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function _O(e) {
  var t = xO(e, "string");
  return Ba(t) == "symbol" ? t : t + "";
}
function xO(e, t) {
  if (Ba(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ba(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Ea() {
  return Ea = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Ea.apply(this, arguments);
}
var SO = function(t) {
  var r = t.value, n = t.formatter, a = re(t.children) ? r : t.children;
  return Y(n) ? n(a) : a;
}, AO = function(t, r) {
  var n = Ue(r - t), a = Math.min(Math.abs(r - t), 360);
  return n * a;
}, TO = function(t, r, n) {
  var a = t.position, i = t.viewBox, o = t.offset, s = t.className, l = i, c = l.cx, u = l.cy, f = l.innerRadius, p = l.outerRadius, b = l.startAngle, m = l.endAngle, v = l.clockWise, g = (f + p) / 2, _ = AO(b, m), x = _ >= 0 ? 1 : -1, A, w;
  a === "insideStart" ? (A = b + x * o, w = v) : a === "insideEnd" ? (A = m - x * o, w = !v) : a === "end" && (A = m + x * o, w = v), w = _ <= 0 ? w : !w;
  var y = me(c, u, g, A), S = me(c, u, g, A + (w ? 1 : -1) * 359), O = "M".concat(y.x, ",").concat(y.y, `
    A`).concat(g, ",").concat(g, ",0,1,").concat(w ? 0 : 1, `,
    `).concat(S.x, ",").concat(S.y), T = re(t.id) ? $n("recharts-radial-line-") : t.id;
  return /* @__PURE__ */ E.createElement("text", Ea({}, n, {
    dominantBaseline: "central",
    className: ie("recharts-radial-bar-label", s)
  }), /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("path", {
    id: T,
    d: O
  })), /* @__PURE__ */ E.createElement("textPath", {
    xlinkHref: "#".concat(T)
  }, r));
}, wO = function(t) {
  var r = t.viewBox, n = t.offset, a = t.position, i = r, o = i.cx, s = i.cy, l = i.innerRadius, c = i.outerRadius, u = i.startAngle, f = i.endAngle, p = (u + f) / 2;
  if (a === "outside") {
    var b = me(o, s, c + n, p), m = b.x, v = b.y;
    return {
      x: m,
      y: v,
      textAnchor: m >= o ? "start" : "end",
      verticalAnchor: "middle"
    };
  }
  if (a === "center")
    return {
      x: o,
      y: s,
      textAnchor: "middle",
      verticalAnchor: "middle"
    };
  if (a === "centerTop")
    return {
      x: o,
      y: s,
      textAnchor: "middle",
      verticalAnchor: "start"
    };
  if (a === "centerBottom")
    return {
      x: o,
      y: s,
      textAnchor: "middle",
      verticalAnchor: "end"
    };
  var g = (l + c) / 2, _ = me(o, s, g, p), x = _.x, A = _.y;
  return {
    x,
    y: A,
    textAnchor: "middle",
    verticalAnchor: "middle"
  };
}, OO = function(t) {
  var r = t.viewBox, n = t.parentViewBox, a = t.offset, i = t.position, o = r, s = o.x, l = o.y, c = o.width, u = o.height, f = u >= 0 ? 1 : -1, p = f * a, b = f > 0 ? "end" : "start", m = f > 0 ? "start" : "end", v = c >= 0 ? 1 : -1, g = v * a, _ = v > 0 ? "end" : "start", x = v > 0 ? "start" : "end";
  if (i === "top") {
    var A = {
      x: s + c / 2,
      y: l - f * a,
      textAnchor: "middle",
      verticalAnchor: b
    };
    return Ne(Ne({}, A), n ? {
      height: Math.max(l - n.y, 0),
      width: c
    } : {});
  }
  if (i === "bottom") {
    var w = {
      x: s + c / 2,
      y: l + u + p,
      textAnchor: "middle",
      verticalAnchor: m
    };
    return Ne(Ne({}, w), n ? {
      height: Math.max(n.y + n.height - (l + u), 0),
      width: c
    } : {});
  }
  if (i === "left") {
    var y = {
      x: s - g,
      y: l + u / 2,
      textAnchor: _,
      verticalAnchor: "middle"
    };
    return Ne(Ne({}, y), n ? {
      width: Math.max(y.x - n.x, 0),
      height: u
    } : {});
  }
  if (i === "right") {
    var S = {
      x: s + c + g,
      y: l + u / 2,
      textAnchor: x,
      verticalAnchor: "middle"
    };
    return Ne(Ne({}, S), n ? {
      width: Math.max(n.x + n.width - S.x, 0),
      height: u
    } : {});
  }
  var O = n ? {
    width: c,
    height: u
  } : {};
  return i === "insideLeft" ? Ne({
    x: s + g,
    y: l + u / 2,
    textAnchor: x,
    verticalAnchor: "middle"
  }, O) : i === "insideRight" ? Ne({
    x: s + c - g,
    y: l + u / 2,
    textAnchor: _,
    verticalAnchor: "middle"
  }, O) : i === "insideTop" ? Ne({
    x: s + c / 2,
    y: l + p,
    textAnchor: "middle",
    verticalAnchor: m
  }, O) : i === "insideBottom" ? Ne({
    x: s + c / 2,
    y: l + u - p,
    textAnchor: "middle",
    verticalAnchor: b
  }, O) : i === "insideTopLeft" ? Ne({
    x: s + g,
    y: l + p,
    textAnchor: x,
    verticalAnchor: m
  }, O) : i === "insideTopRight" ? Ne({
    x: s + c - g,
    y: l + p,
    textAnchor: _,
    verticalAnchor: m
  }, O) : i === "insideBottomLeft" ? Ne({
    x: s + g,
    y: l + u - p,
    textAnchor: x,
    verticalAnchor: b
  }, O) : i === "insideBottomRight" ? Ne({
    x: s + c - g,
    y: l + u - p,
    textAnchor: _,
    verticalAnchor: b
  }, O) : Mn(i) && (z(i.x) || Ar(i.x)) && (z(i.y) || Ar(i.y)) ? Ne({
    x: s + He(i.x, c),
    y: l + He(i.y, u),
    textAnchor: "end",
    verticalAnchor: "end"
  }, O) : Ne({
    x: s + c / 2,
    y: l + u / 2,
    textAnchor: "middle",
    verticalAnchor: "middle"
  }, O);
}, PO = function(t) {
  return "cx" in t && z(t.cx);
};
function Re(e) {
  var t = e.offset, r = t === void 0 ? 5 : t, n = vO(e, fO), a = Ne({
    offset: r
  }, n), i = a.viewBox, o = a.position, s = a.value, l = a.children, c = a.content, u = a.className, f = u === void 0 ? "" : u, p = a.textBreakAll;
  if (!i || re(s) && re(l) && !/* @__PURE__ */ ht(c) && !Y(c))
    return null;
  if (/* @__PURE__ */ ht(c))
    return /* @__PURE__ */ Oe(c, a);
  var b;
  if (Y(c)) {
    if (b = /* @__PURE__ */ ca(c, a), /* @__PURE__ */ ht(b))
      return b;
  } else
    b = SO(a);
  var m = PO(i), v = G(a, !0);
  if (m && (o === "insideStart" || o === "insideEnd" || o === "end"))
    return TO(a, b, v);
  var g = m ? wO(a) : OO(a);
  return /* @__PURE__ */ E.createElement(jr, Ea({
    className: ie("recharts-label", f)
  }, v, g, {
    breakAll: p
  }), b);
}
Re.displayName = "Label";
var T_ = function(t) {
  var r = t.cx, n = t.cy, a = t.angle, i = t.startAngle, o = t.endAngle, s = t.r, l = t.radius, c = t.innerRadius, u = t.outerRadius, f = t.x, p = t.y, b = t.top, m = t.left, v = t.width, g = t.height, _ = t.clockWise, x = t.labelViewBox;
  if (x)
    return x;
  if (z(v) && z(g)) {
    if (z(f) && z(p))
      return {
        x: f,
        y: p,
        width: v,
        height: g
      };
    if (z(b) && z(m))
      return {
        x: b,
        y: m,
        width: v,
        height: g
      };
  }
  return z(f) && z(p) ? {
    x: f,
    y: p,
    width: 0,
    height: 0
  } : z(r) && z(n) ? {
    cx: r,
    cy: n,
    startAngle: i || a || 0,
    endAngle: o || a || 0,
    innerRadius: c || 0,
    outerRadius: u || l || s || 0,
    clockWise: _
  } : t.viewBox ? t.viewBox : {};
}, BO = function(t, r) {
  return t ? t === !0 ? /* @__PURE__ */ E.createElement(Re, {
    key: "label-implicit",
    viewBox: r
  }) : Ie(t) ? /* @__PURE__ */ E.createElement(Re, {
    key: "label-implicit",
    viewBox: r,
    value: t
  }) : /* @__PURE__ */ ht(t) ? t.type === Re ? /* @__PURE__ */ Oe(t, {
    key: "label-implicit",
    viewBox: r
  }) : /* @__PURE__ */ E.createElement(Re, {
    key: "label-implicit",
    content: t,
    viewBox: r
  }) : Y(t) ? /* @__PURE__ */ E.createElement(Re, {
    key: "label-implicit",
    content: t,
    viewBox: r
  }) : Mn(t) ? /* @__PURE__ */ E.createElement(Re, Ea({
    viewBox: r
  }, t, {
    key: "label-implicit"
  })) : null : null;
}, EO = function(t, r) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  if (!t || !t.children && n && !t.label)
    return null;
  var a = t.children, i = T_(t), o = ct(a, Re).map(function(l, c) {
    return /* @__PURE__ */ Oe(l, {
      viewBox: r || i,
      // eslint-disable-next-line react/no-array-index-key
      key: "label-".concat(c)
    });
  });
  if (!n)
    return o;
  var s = BO(t.label, r || i);
  return [s].concat(dO(o));
};
Re.parseViewBox = T_;
Re.renderCallByParent = EO;
var Du, ev;
function CO() {
  if (ev) return Du;
  ev = 1;
  function e(t) {
    var r = t == null ? 0 : t.length;
    return r ? t[r - 1] : void 0;
  }
  return Du = e, Du;
}
var NO = CO();
const jO = /* @__PURE__ */ ge(NO);
function Ca(e) {
  "@babel/helpers - typeof";
  return Ca = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ca(e);
}
var kO = ["valueAccessor"], MO = ["data", "dataKey", "clockWise", "id", "textBreakAll"];
function IO(e) {
  return LO(e) || RO(e) || DO(e) || $O();
}
function $O() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function DO(e, t) {
  if (e) {
    if (typeof e == "string") return rd(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return rd(e, t);
  }
}
function RO(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function LO(e) {
  if (Array.isArray(e)) return rd(e);
}
function rd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Zi() {
  return Zi = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Zi.apply(this, arguments);
}
function tv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function rv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? tv(Object(r), !0).forEach(function(n) {
      qO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : tv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function qO(e, t, r) {
  return t = FO(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function FO(e) {
  var t = zO(e, "string");
  return Ca(t) == "symbol" ? t : t + "";
}
function zO(e, t) {
  if (Ca(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ca(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function nv(e, t) {
  if (e == null) return {};
  var r = KO(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function KO(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var WO = function(t) {
  return Array.isArray(t.value) ? jO(t.value) : t.value;
};
function qt(e) {
  var t = e.valueAccessor, r = t === void 0 ? WO : t, n = nv(e, kO), a = n.data, i = n.dataKey, o = n.clockWise, s = n.id, l = n.textBreakAll, c = nv(n, MO);
  return !a || !a.length ? null : /* @__PURE__ */ E.createElement(se, {
    className: "recharts-label-list"
  }, a.map(function(u, f) {
    var p = re(i) ? r(u, f) : Me(u && u.payload, i), b = re(s) ? {} : {
      id: "".concat(s, "-").concat(f)
    };
    return /* @__PURE__ */ E.createElement(Re, Zi({}, G(u, !0), c, b, {
      parentViewBox: u.parentViewBox,
      value: p,
      textBreakAll: l,
      viewBox: Re.parseViewBox(re(o) ? u : rv(rv({}, u), {}, {
        clockWise: o
      })),
      key: "label-".concat(f),
      index: f
    }));
  }));
}
qt.displayName = "LabelList";
function UO(e, t) {
  return e ? e === !0 ? /* @__PURE__ */ E.createElement(qt, {
    key: "labelList-implicit",
    data: t
  }) : /* @__PURE__ */ E.isValidElement(e) || Y(e) ? /* @__PURE__ */ E.createElement(qt, {
    key: "labelList-implicit",
    data: t,
    content: e
  }) : Mn(e) ? /* @__PURE__ */ E.createElement(qt, Zi({
    data: t
  }, e, {
    key: "labelList-implicit"
  })) : null : null;
}
function HO(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  if (!e || !e.children && r && !e.label)
    return null;
  var n = e.children, a = ct(n, qt).map(function(o, s) {
    return /* @__PURE__ */ Oe(o, {
      data: t,
      // eslint-disable-next-line react/no-array-index-key
      key: "labelList-".concat(s)
    });
  });
  if (!r)
    return a;
  var i = UO(e.label, t);
  return [i].concat(IO(a));
}
qt.renderCallByParent = HO;
function Na(e) {
  "@babel/helpers - typeof";
  return Na = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Na(e);
}
function nd() {
  return nd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, nd.apply(this, arguments);
}
function av(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function iv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? av(Object(r), !0).forEach(function(n) {
      GO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : av(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function GO(e, t, r) {
  return t = VO(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function VO(e) {
  var t = XO(e, "string");
  return Na(t) == "symbol" ? t : t + "";
}
function XO(e, t) {
  if (Na(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Na(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var YO = function(t, r) {
  var n = Ue(r - t), a = Math.min(Math.abs(r - t), 359.999);
  return n * a;
}, hi = function(t) {
  var r = t.cx, n = t.cy, a = t.radius, i = t.angle, o = t.sign, s = t.isExternal, l = t.cornerRadius, c = t.cornerIsExternal, u = l * (s ? 1 : -1) + a, f = Math.asin(l / u) / Ji, p = c ? i : i + o * f, b = me(r, n, u, p), m = me(r, n, a, p), v = c ? i - o * f : i, g = me(r, n, u * Math.cos(f * Ji), v);
  return {
    center: b,
    circleTangency: m,
    lineTangency: g,
    theta: f
  };
}, w_ = function(t) {
  var r = t.cx, n = t.cy, a = t.innerRadius, i = t.outerRadius, o = t.startAngle, s = t.endAngle, l = YO(o, s), c = o + l, u = me(r, n, i, o), f = me(r, n, i, c), p = "M ".concat(u.x, ",").concat(u.y, `
    A `).concat(i, ",").concat(i, `,0,
    `).concat(+(Math.abs(l) > 180), ",").concat(+(o > c), `,
    `).concat(f.x, ",").concat(f.y, `
  `);
  if (a > 0) {
    var b = me(r, n, a, o), m = me(r, n, a, c);
    p += "L ".concat(m.x, ",").concat(m.y, `
            A `).concat(a, ",").concat(a, `,0,
            `).concat(+(Math.abs(l) > 180), ",").concat(+(o <= c), `,
            `).concat(b.x, ",").concat(b.y, " Z");
  } else
    p += "L ".concat(r, ",").concat(n, " Z");
  return p;
}, JO = function(t) {
  var r = t.cx, n = t.cy, a = t.innerRadius, i = t.outerRadius, o = t.cornerRadius, s = t.forceCornerRadius, l = t.cornerIsExternal, c = t.startAngle, u = t.endAngle, f = Ue(u - c), p = hi({
    cx: r,
    cy: n,
    radius: i,
    angle: c,
    sign: f,
    cornerRadius: o,
    cornerIsExternal: l
  }), b = p.circleTangency, m = p.lineTangency, v = p.theta, g = hi({
    cx: r,
    cy: n,
    radius: i,
    angle: u,
    sign: -f,
    cornerRadius: o,
    cornerIsExternal: l
  }), _ = g.circleTangency, x = g.lineTangency, A = g.theta, w = l ? Math.abs(c - u) : Math.abs(c - u) - v - A;
  if (w < 0)
    return s ? "M ".concat(m.x, ",").concat(m.y, `
        a`).concat(o, ",").concat(o, ",0,0,1,").concat(o * 2, `,0
        a`).concat(o, ",").concat(o, ",0,0,1,").concat(-o * 2, `,0
      `) : w_({
      cx: r,
      cy: n,
      innerRadius: a,
      outerRadius: i,
      startAngle: c,
      endAngle: u
    });
  var y = "M ".concat(m.x, ",").concat(m.y, `
    A`).concat(o, ",").concat(o, ",0,0,").concat(+(f < 0), ",").concat(b.x, ",").concat(b.y, `
    A`).concat(i, ",").concat(i, ",0,").concat(+(w > 180), ",").concat(+(f < 0), ",").concat(_.x, ",").concat(_.y, `
    A`).concat(o, ",").concat(o, ",0,0,").concat(+(f < 0), ",").concat(x.x, ",").concat(x.y, `
  `);
  if (a > 0) {
    var S = hi({
      cx: r,
      cy: n,
      radius: a,
      angle: c,
      sign: f,
      isExternal: !0,
      cornerRadius: o,
      cornerIsExternal: l
    }), O = S.circleTangency, T = S.lineTangency, C = S.theta, M = hi({
      cx: r,
      cy: n,
      radius: a,
      angle: u,
      sign: -f,
      isExternal: !0,
      cornerRadius: o,
      cornerIsExternal: l
    }), B = M.circleTangency, N = M.lineTangency, j = M.theta, $ = l ? Math.abs(c - u) : Math.abs(c - u) - C - j;
    if ($ < 0 && o === 0)
      return "".concat(y, "L").concat(r, ",").concat(n, "Z");
    y += "L".concat(N.x, ",").concat(N.y, `
      A`).concat(o, ",").concat(o, ",0,0,").concat(+(f < 0), ",").concat(B.x, ",").concat(B.y, `
      A`).concat(a, ",").concat(a, ",0,").concat(+($ > 180), ",").concat(+(f > 0), ",").concat(O.x, ",").concat(O.y, `
      A`).concat(o, ",").concat(o, ",0,0,").concat(+(f < 0), ",").concat(T.x, ",").concat(T.y, "Z");
  } else
    y += "L".concat(r, ",").concat(n, "Z");
  return y;
}, ZO = {
  cx: 0,
  cy: 0,
  innerRadius: 0,
  outerRadius: 0,
  startAngle: 0,
  endAngle: 0,
  cornerRadius: 0,
  forceCornerRadius: !1,
  cornerIsExternal: !1
}, O_ = function(t) {
  var r = iv(iv({}, ZO), t), n = r.cx, a = r.cy, i = r.innerRadius, o = r.outerRadius, s = r.cornerRadius, l = r.forceCornerRadius, c = r.cornerIsExternal, u = r.startAngle, f = r.endAngle, p = r.className;
  if (o < i || u === f)
    return null;
  var b = ie("recharts-sector", p), m = o - i, v = He(s, m, 0, !0), g;
  return v > 0 && Math.abs(u - f) < 360 ? g = JO({
    cx: n,
    cy: a,
    innerRadius: i,
    outerRadius: o,
    cornerRadius: Math.min(v, m / 2),
    forceCornerRadius: l,
    cornerIsExternal: c,
    startAngle: u,
    endAngle: f
  }) : g = w_({
    cx: n,
    cy: a,
    innerRadius: i,
    outerRadius: o,
    startAngle: u,
    endAngle: f
  }), /* @__PURE__ */ E.createElement("path", nd({}, G(r, !0), {
    className: b,
    d: g,
    role: "img"
  }));
};
function ja(e) {
  "@babel/helpers - typeof";
  return ja = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ja(e);
}
function ad() {
  return ad = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ad.apply(this, arguments);
}
function ov(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function sv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? ov(Object(r), !0).forEach(function(n) {
      QO(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : ov(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function QO(e, t, r) {
  return t = e9(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function e9(e) {
  var t = t9(e, "string");
  return ja(t) == "symbol" ? t : t + "";
}
function t9(e, t) {
  if (ja(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ja(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var lv = {
  curveBasisClosed: x4,
  curveBasisOpen: S4,
  curveBasis: _4,
  curveBumpX: o4,
  curveBumpY: s4,
  curveLinearClosed: A4,
  curveLinear: Mo,
  curveMonotoneX: T4,
  curveMonotoneY: w4,
  curveNatural: O4,
  curveStep: P4,
  curveStepAfter: E4,
  curveStepBefore: B4
}, bi = function(t) {
  return t.x === +t.x && t.y === +t.y;
}, Xn = function(t) {
  return t.x;
}, Yn = function(t) {
  return t.y;
}, r9 = function(t, r) {
  if (Y(t))
    return t;
  var n = "curve".concat(jo(t));
  return (n === "curveMonotone" || n === "curveBump") && r ? lv["".concat(n).concat(r === "vertical" ? "Y" : "X")] : lv[n] || Mo;
}, n9 = function(t) {
  var r = t.type, n = r === void 0 ? "linear" : r, a = t.points, i = a === void 0 ? [] : a, o = t.baseLine, s = t.layout, l = t.connectNulls, c = l === void 0 ? !1 : l, u = r9(n, s), f = c ? i.filter(function(v) {
    return bi(v);
  }) : i, p;
  if (Array.isArray(o)) {
    var b = c ? o.filter(function(v) {
      return bi(v);
    }) : o, m = f.map(function(v, g) {
      return sv(sv({}, v), {}, {
        base: b[g]
      });
    });
    return s === "vertical" ? p = si().y(Yn).x1(Xn).x0(function(v) {
      return v.base.x;
    }) : p = si().x(Xn).y1(Yn).y0(function(v) {
      return v.base.y;
    }), p.defined(bi).curve(u), p(m);
  }
  return s === "vertical" && z(o) ? p = si().y(Yn).x1(Xn).x0(o) : z(o) ? p = si().x(Xn).y1(Yn).y0(o) : p = Ty().x(Xn).y(Yn), p.defined(bi).curve(u), p(f);
}, an = function(t) {
  var r = t.className, n = t.points, a = t.path, i = t.pathRef;
  if ((!n || !n.length) && !a)
    return null;
  var o = n && n.length ? n9(t) : a;
  return /* @__PURE__ */ E.createElement("path", ad({}, G(t, !1), Oi(t), {
    className: ie("recharts-curve", r),
    d: o,
    ref: i
  }));
}, Ru = { exports: {} }, Lu, cv;
function a9() {
  if (cv) return Lu;
  cv = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return Lu = e, Lu;
}
var qu, uv;
function i9() {
  if (uv) return qu;
  uv = 1;
  var e = /* @__PURE__ */ a9();
  function t() {
  }
  function r() {
  }
  return r.resetWarningCache = t, qu = function() {
    function n(o, s, l, c, u, f) {
      if (f !== e) {
        var p = new Error(
          "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
        );
        throw p.name = "Invariant Violation", p;
      }
    }
    n.isRequired = n;
    function a() {
      return n;
    }
    var i = {
      array: n,
      bigint: n,
      bool: n,
      func: n,
      number: n,
      object: n,
      string: n,
      symbol: n,
      any: n,
      arrayOf: a,
      element: n,
      elementType: n,
      instanceOf: a,
      node: n,
      objectOf: a,
      oneOf: a,
      oneOfType: a,
      shape: a,
      exact: a,
      checkPropTypes: r,
      resetWarningCache: t
    };
    return i.PropTypes = i, i;
  }, qu;
}
var fv;
function o9() {
  return fv || (fv = 1, Ru.exports = /* @__PURE__ */ i9()()), Ru.exports;
}
var s9 = /* @__PURE__ */ o9();
const fe = /* @__PURE__ */ ge(s9);
var l9 = Object.getOwnPropertyNames, c9 = Object.getOwnPropertySymbols, u9 = Object.prototype.hasOwnProperty;
function dv(e, t) {
  return function(n, a, i) {
    return e(n, a, i) && t(n, a, i);
  };
}
function vi(e) {
  return function(r, n, a) {
    if (!r || !n || typeof r != "object" || typeof n != "object")
      return e(r, n, a);
    var i = a.cache, o = i.get(r), s = i.get(n);
    if (o && s)
      return o === n && s === r;
    i.set(r, n), i.set(n, r);
    var l = e(r, n, a);
    return i.delete(r), i.delete(n), l;
  };
}
function f9(e) {
  return e?.[Symbol.toStringTag];
}
function pv(e) {
  return l9(e).concat(c9(e));
}
var d9 = Object.hasOwn || (function(e, t) {
  return u9.call(e, t);
});
function zr(e, t) {
  return e === t || !e && !t && e !== e && t !== t;
}
var p9 = "__v", g9 = "__o", h9 = "_owner", gv = Object.getOwnPropertyDescriptor, hv = Object.keys;
function b9(e, t, r) {
  var n = e.length;
  if (t.length !== n)
    return !1;
  for (; n-- > 0; )
    if (!r.equals(e[n], t[n], n, n, e, t, r))
      return !1;
  return !0;
}
function v9(e, t) {
  return zr(e.getTime(), t.getTime());
}
function m9(e, t) {
  return e.name === t.name && e.message === t.message && e.cause === t.cause && e.stack === t.stack;
}
function y9(e, t) {
  return e === t;
}
function bv(e, t, r) {
  var n = e.size;
  if (n !== t.size)
    return !1;
  if (!n)
    return !0;
  for (var a = new Array(n), i = e.entries(), o, s, l = 0; (o = i.next()) && !o.done; ) {
    for (var c = t.entries(), u = !1, f = 0; (s = c.next()) && !s.done; ) {
      if (a[f]) {
        f++;
        continue;
      }
      var p = o.value, b = s.value;
      if (r.equals(p[0], b[0], l, f, e, t, r) && r.equals(p[1], b[1], p[0], b[0], e, t, r)) {
        u = a[f] = !0;
        break;
      }
      f++;
    }
    if (!u)
      return !1;
    l++;
  }
  return !0;
}
var _9 = zr;
function x9(e, t, r) {
  var n = hv(e), a = n.length;
  if (hv(t).length !== a)
    return !1;
  for (; a-- > 0; )
    if (!P_(e, t, r, n[a]))
      return !1;
  return !0;
}
function Jn(e, t, r) {
  var n = pv(e), a = n.length;
  if (pv(t).length !== a)
    return !1;
  for (var i, o, s; a-- > 0; )
    if (i = n[a], !P_(e, t, r, i) || (o = gv(e, i), s = gv(t, i), (o || s) && (!o || !s || o.configurable !== s.configurable || o.enumerable !== s.enumerable || o.writable !== s.writable)))
      return !1;
  return !0;
}
function S9(e, t) {
  return zr(e.valueOf(), t.valueOf());
}
function A9(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function vv(e, t, r) {
  var n = e.size;
  if (n !== t.size)
    return !1;
  if (!n)
    return !0;
  for (var a = new Array(n), i = e.values(), o, s; (o = i.next()) && !o.done; ) {
    for (var l = t.values(), c = !1, u = 0; (s = l.next()) && !s.done; ) {
      if (!a[u] && r.equals(o.value, s.value, o.value, s.value, e, t, r)) {
        c = a[u] = !0;
        break;
      }
      u++;
    }
    if (!c)
      return !1;
  }
  return !0;
}
function T9(e, t) {
  var r = e.length;
  if (t.length !== r)
    return !1;
  for (; r-- > 0; )
    if (e[r] !== t[r])
      return !1;
  return !0;
}
function w9(e, t) {
  return e.hostname === t.hostname && e.pathname === t.pathname && e.protocol === t.protocol && e.port === t.port && e.hash === t.hash && e.username === t.username && e.password === t.password;
}
function P_(e, t, r, n) {
  return (n === h9 || n === g9 || n === p9) && (e.$$typeof || t.$$typeof) ? !0 : d9(t, n) && r.equals(e[n], t[n], n, n, e, t, r);
}
var O9 = "[object Arguments]", P9 = "[object Boolean]", B9 = "[object Date]", E9 = "[object Error]", C9 = "[object Map]", N9 = "[object Number]", j9 = "[object Object]", k9 = "[object RegExp]", M9 = "[object Set]", I9 = "[object String]", $9 = "[object URL]", D9 = Array.isArray, mv = typeof ArrayBuffer == "function" && ArrayBuffer.isView ? ArrayBuffer.isView : null, yv = Object.assign, R9 = Object.prototype.toString.call.bind(Object.prototype.toString);
function L9(e) {
  var t = e.areArraysEqual, r = e.areDatesEqual, n = e.areErrorsEqual, a = e.areFunctionsEqual, i = e.areMapsEqual, o = e.areNumbersEqual, s = e.areObjectsEqual, l = e.arePrimitiveWrappersEqual, c = e.areRegExpsEqual, u = e.areSetsEqual, f = e.areTypedArraysEqual, p = e.areUrlsEqual, b = e.unknownTagComparators;
  return function(v, g, _) {
    if (v === g)
      return !0;
    if (v == null || g == null)
      return !1;
    var x = typeof v;
    if (x !== typeof g)
      return !1;
    if (x !== "object")
      return x === "number" ? o(v, g, _) : x === "function" ? a(v, g, _) : !1;
    var A = v.constructor;
    if (A !== g.constructor)
      return !1;
    if (A === Object)
      return s(v, g, _);
    if (D9(v))
      return t(v, g, _);
    if (mv != null && mv(v))
      return f(v, g, _);
    if (A === Date)
      return r(v, g, _);
    if (A === RegExp)
      return c(v, g, _);
    if (A === Map)
      return i(v, g, _);
    if (A === Set)
      return u(v, g, _);
    var w = R9(v);
    if (w === B9)
      return r(v, g, _);
    if (w === k9)
      return c(v, g, _);
    if (w === C9)
      return i(v, g, _);
    if (w === M9)
      return u(v, g, _);
    if (w === j9)
      return typeof v.then != "function" && typeof g.then != "function" && s(v, g, _);
    if (w === $9)
      return p(v, g, _);
    if (w === E9)
      return n(v, g, _);
    if (w === O9)
      return s(v, g, _);
    if (w === P9 || w === N9 || w === I9)
      return l(v, g, _);
    if (b) {
      var y = b[w];
      if (!y) {
        var S = f9(v);
        S && (y = b[S]);
      }
      if (y)
        return y(v, g, _);
    }
    return !1;
  };
}
function q9(e) {
  var t = e.circular, r = e.createCustomConfig, n = e.strict, a = {
    areArraysEqual: n ? Jn : b9,
    areDatesEqual: v9,
    areErrorsEqual: m9,
    areFunctionsEqual: y9,
    areMapsEqual: n ? dv(bv, Jn) : bv,
    areNumbersEqual: _9,
    areObjectsEqual: n ? Jn : x9,
    arePrimitiveWrappersEqual: S9,
    areRegExpsEqual: A9,
    areSetsEqual: n ? dv(vv, Jn) : vv,
    areTypedArraysEqual: n ? Jn : T9,
    areUrlsEqual: w9,
    unknownTagComparators: void 0
  };
  if (r && (a = yv({}, a, r(a))), t) {
    var i = vi(a.areArraysEqual), o = vi(a.areMapsEqual), s = vi(a.areObjectsEqual), l = vi(a.areSetsEqual);
    a = yv({}, a, {
      areArraysEqual: i,
      areMapsEqual: o,
      areObjectsEqual: s,
      areSetsEqual: l
    });
  }
  return a;
}
function F9(e) {
  return function(t, r, n, a, i, o, s) {
    return e(t, r, s);
  };
}
function z9(e) {
  var t = e.circular, r = e.comparator, n = e.createState, a = e.equals, i = e.strict;
  if (n)
    return function(l, c) {
      var u = n(), f = u.cache, p = f === void 0 ? t ? /* @__PURE__ */ new WeakMap() : void 0 : f, b = u.meta;
      return r(l, c, {
        cache: p,
        equals: a,
        meta: b,
        strict: i
      });
    };
  if (t)
    return function(l, c) {
      return r(l, c, {
        cache: /* @__PURE__ */ new WeakMap(),
        equals: a,
        meta: void 0,
        strict: i
      });
    };
  var o = {
    cache: void 0,
    equals: a,
    meta: void 0,
    strict: i
  };
  return function(l, c) {
    return r(l, c, o);
  };
}
var K9 = pr();
pr({ strict: !0 });
pr({ circular: !0 });
pr({
  circular: !0,
  strict: !0
});
pr({
  createInternalComparator: function() {
    return zr;
  }
});
pr({
  strict: !0,
  createInternalComparator: function() {
    return zr;
  }
});
pr({
  circular: !0,
  createInternalComparator: function() {
    return zr;
  }
});
pr({
  circular: !0,
  createInternalComparator: function() {
    return zr;
  },
  strict: !0
});
function pr(e) {
  e === void 0 && (e = {});
  var t = e.circular, r = t === void 0 ? !1 : t, n = e.createInternalComparator, a = e.createState, i = e.strict, o = i === void 0 ? !1 : i, s = q9(e), l = L9(s), c = n ? n(l) : F9(l);
  return z9({ circular: r, comparator: l, createState: a, equals: c, strict: o });
}
function W9(e) {
  typeof requestAnimationFrame < "u" && requestAnimationFrame(e);
}
function _v(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, r = -1, n = function a(i) {
    r < 0 && (r = i), i - r > t ? (e(i), r = -1) : W9(a);
  };
  requestAnimationFrame(n);
}
function id(e) {
  "@babel/helpers - typeof";
  return id = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, id(e);
}
function U9(e) {
  return X9(e) || V9(e) || G9(e) || H9();
}
function H9() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function G9(e, t) {
  if (e) {
    if (typeof e == "string") return xv(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return xv(e, t);
  }
}
function xv(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function V9(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function X9(e) {
  if (Array.isArray(e)) return e;
}
function Y9() {
  var e = {}, t = function() {
    return null;
  }, r = !1, n = function a(i) {
    if (!r) {
      if (Array.isArray(i)) {
        if (!i.length)
          return;
        var o = i, s = U9(o), l = s[0], c = s.slice(1);
        if (typeof l == "number") {
          _v(a.bind(null, c), l);
          return;
        }
        a(l), _v(a.bind(null, c));
        return;
      }
      id(i) === "object" && (e = i, t(e)), typeof i == "function" && i();
    }
  };
  return {
    stop: function() {
      r = !0;
    },
    start: function(i) {
      r = !1, n(i);
    },
    subscribe: function(i) {
      return t = i, function() {
        t = function() {
          return null;
        };
      };
    }
  };
}
function ka(e) {
  "@babel/helpers - typeof";
  return ka = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ka(e);
}
function Sv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Av(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Sv(Object(r), !0).forEach(function(n) {
      B_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Sv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function B_(e, t, r) {
  return t = J9(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function J9(e) {
  var t = Z9(e, "string");
  return ka(t) === "symbol" ? t : String(t);
}
function Z9(e, t) {
  if (ka(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ka(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Q9 = function(t, r) {
  return [Object.keys(t), Object.keys(r)].reduce(function(n, a) {
    return n.filter(function(i) {
      return a.includes(i);
    });
  });
}, eP = function(t) {
  return t;
}, tP = function(t) {
  return t.replace(/([A-Z])/g, function(r) {
    return "-".concat(r.toLowerCase());
  });
}, oa = function(t, r) {
  return Object.keys(r).reduce(function(n, a) {
    return Av(Av({}, n), {}, B_({}, a, t(a, r[a])));
  }, {});
}, Tv = function(t, r, n) {
  return t.map(function(a) {
    return "".concat(tP(a), " ").concat(r, "ms ").concat(n);
  }).join(",");
};
function rP(e, t) {
  return iP(e) || aP(e, t) || E_(e, t) || nP();
}
function nP() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function aP(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function iP(e) {
  if (Array.isArray(e)) return e;
}
function oP(e) {
  return cP(e) || lP(e) || E_(e) || sP();
}
function sP() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function E_(e, t) {
  if (e) {
    if (typeof e == "string") return od(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return od(e, t);
  }
}
function lP(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function cP(e) {
  if (Array.isArray(e)) return od(e);
}
function od(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var Qi = 1e-4, C_ = function(t, r) {
  return [0, 3 * t, 3 * r - 6 * t, 3 * t - 3 * r + 1];
}, N_ = function(t, r) {
  return t.map(function(n, a) {
    return n * Math.pow(r, a);
  }).reduce(function(n, a) {
    return n + a;
  });
}, wv = function(t, r) {
  return function(n) {
    var a = C_(t, r);
    return N_(a, n);
  };
}, uP = function(t, r) {
  return function(n) {
    var a = C_(t, r), i = [].concat(oP(a.map(function(o, s) {
      return o * s;
    }).slice(1)), [0]);
    return N_(i, n);
  };
}, Ov = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  var a = r[0], i = r[1], o = r[2], s = r[3];
  if (r.length === 1)
    switch (r[0]) {
      case "linear":
        a = 0, i = 0, o = 1, s = 1;
        break;
      case "ease":
        a = 0.25, i = 0.1, o = 0.25, s = 1;
        break;
      case "ease-in":
        a = 0.42, i = 0, o = 1, s = 1;
        break;
      case "ease-out":
        a = 0.42, i = 0, o = 0.58, s = 1;
        break;
      case "ease-in-out":
        a = 0, i = 0, o = 0.58, s = 1;
        break;
      default: {
        var l = r[0].split("(");
        if (l[0] === "cubic-bezier" && l[1].split(")")[0].split(",").length === 4) {
          var c = l[1].split(")")[0].split(",").map(function(g) {
            return parseFloat(g);
          }), u = rP(c, 4);
          a = u[0], i = u[1], o = u[2], s = u[3];
        }
      }
    }
  var f = wv(a, o), p = wv(i, s), b = uP(a, o), m = function(_) {
    return _ > 1 ? 1 : _ < 0 ? 0 : _;
  }, v = function(_) {
    for (var x = _ > 1 ? 1 : _, A = x, w = 0; w < 8; ++w) {
      var y = f(A) - x, S = b(A);
      if (Math.abs(y - x) < Qi || S < Qi)
        return p(A);
      A = m(A - y / S);
    }
    return p(A);
  };
  return v.isStepper = !1, v;
}, fP = function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, r = t.stiff, n = r === void 0 ? 100 : r, a = t.damping, i = a === void 0 ? 8 : a, o = t.dt, s = o === void 0 ? 17 : o, l = function(u, f, p) {
    var b = -(u - f) * n, m = p * i, v = p + (b - m) * s / 1e3, g = p * s / 1e3 + u;
    return Math.abs(g - f) < Qi && Math.abs(v) < Qi ? [f, 0] : [g, v];
  };
  return l.isStepper = !0, l.dt = s, l;
}, dP = function() {
  for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
    r[n] = arguments[n];
  var a = r[0];
  if (typeof a == "string")
    switch (a) {
      case "ease":
      case "ease-in-out":
      case "ease-out":
      case "ease-in":
      case "linear":
        return Ov(a);
      case "spring":
        return fP();
      default:
        if (a.split("(")[0] === "cubic-bezier")
          return Ov(a);
    }
  return typeof a == "function" ? a : null;
};
function Ma(e) {
  "@babel/helpers - typeof";
  return Ma = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ma(e);
}
function Pv(e) {
  return hP(e) || gP(e) || j_(e) || pP();
}
function pP() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gP(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hP(e) {
  if (Array.isArray(e)) return ld(e);
}
function Bv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function qe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bv(Object(r), !0).forEach(function(n) {
      sd(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Bv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function sd(e, t, r) {
  return t = bP(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function bP(e) {
  var t = vP(e, "string");
  return Ma(t) === "symbol" ? t : String(t);
}
function vP(e, t) {
  if (Ma(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ma(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function mP(e, t) {
  return xP(e) || _P(e, t) || j_(e, t) || yP();
}
function yP() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function j_(e, t) {
  if (e) {
    if (typeof e == "string") return ld(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ld(e, t);
  }
}
function ld(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function _P(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function xP(e) {
  if (Array.isArray(e)) return e;
}
var eo = function(t, r, n) {
  return t + (r - t) * n;
}, cd = function(t) {
  var r = t.from, n = t.to;
  return r !== n;
}, SP = function e(t, r, n) {
  var a = oa(function(i, o) {
    if (cd(o)) {
      var s = t(o.from, o.to, o.velocity), l = mP(s, 2), c = l[0], u = l[1];
      return qe(qe({}, o), {}, {
        from: c,
        velocity: u
      });
    }
    return o;
  }, r);
  return n < 1 ? oa(function(i, o) {
    return cd(o) ? qe(qe({}, o), {}, {
      velocity: eo(o.velocity, a[i].velocity, n),
      from: eo(o.from, a[i].from, n)
    }) : o;
  }, r) : e(t, a, n - 1);
};
const AP = (function(e, t, r, n, a) {
  var i = Q9(e, t), o = i.reduce(function(g, _) {
    return qe(qe({}, g), {}, sd({}, _, [e[_], t[_]]));
  }, {}), s = i.reduce(function(g, _) {
    return qe(qe({}, g), {}, sd({}, _, {
      from: e[_],
      velocity: 0,
      to: t[_]
    }));
  }, {}), l = -1, c, u, f = function() {
    return null;
  }, p = function() {
    return oa(function(_, x) {
      return x.from;
    }, s);
  }, b = function() {
    return !Object.values(s).filter(cd).length;
  }, m = function(_) {
    c || (c = _);
    var x = _ - c, A = x / r.dt;
    s = SP(r, s, A), a(qe(qe(qe({}, e), t), p())), c = _, b() || (l = requestAnimationFrame(f));
  }, v = function(_) {
    u || (u = _);
    var x = (_ - u) / n, A = oa(function(y, S) {
      return eo.apply(void 0, Pv(S).concat([r(x)]));
    }, o);
    if (a(qe(qe(qe({}, e), t), A)), x < 1)
      l = requestAnimationFrame(f);
    else {
      var w = oa(function(y, S) {
        return eo.apply(void 0, Pv(S).concat([r(1)]));
      }, o);
      a(qe(qe(qe({}, e), t), w));
    }
  };
  return f = r.isStepper ? m : v, function() {
    return requestAnimationFrame(f), function() {
      cancelAnimationFrame(l);
    };
  };
});
function bn(e) {
  "@babel/helpers - typeof";
  return bn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, bn(e);
}
var TP = ["children", "begin", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];
function wP(e, t) {
  if (e == null) return {};
  var r = OP(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function OP(e, t) {
  if (e == null) return {};
  var r = {}, n = Object.keys(e), a, i;
  for (i = 0; i < n.length; i++)
    a = n[i], !(t.indexOf(a) >= 0) && (r[a] = e[a]);
  return r;
}
function Fu(e) {
  return CP(e) || EP(e) || BP(e) || PP();
}
function PP() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function BP(e, t) {
  if (e) {
    if (typeof e == "string") return ud(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return ud(e, t);
  }
}
function EP(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function CP(e) {
  if (Array.isArray(e)) return ud(e);
}
function ud(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Ev(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function dt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ev(Object(r), !0).forEach(function(n) {
      ra(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Ev(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function ra(e, t, r) {
  return t = k_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function NP(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function jP(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, k_(n.key), n);
  }
}
function kP(e, t, r) {
  return t && jP(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function k_(e) {
  var t = MP(e, "string");
  return bn(t) === "symbol" ? t : String(t);
}
function MP(e, t) {
  if (bn(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (bn(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function IP(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && fd(e, t);
}
function fd(e, t) {
  return fd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, fd(e, t);
}
function $P(e) {
  var t = DP();
  return function() {
    var n = to(e), a;
    if (t) {
      var i = to(this).constructor;
      a = Reflect.construct(n, arguments, i);
    } else
      a = n.apply(this, arguments);
    return dd(this, a);
  };
}
function dd(e, t) {
  if (t && (bn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return pd(e);
}
function pd(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function DP() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
  if (typeof Proxy == "function") return !0;
  try {
    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    })), !0;
  } catch {
    return !1;
  }
}
function to(e) {
  return to = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, to(e);
}
var Et = /* @__PURE__ */ (function(e) {
  IP(r, e);
  var t = $P(r);
  function r(n, a) {
    var i;
    NP(this, r), i = t.call(this, n, a);
    var o = i.props, s = o.isActive, l = o.attributeName, c = o.from, u = o.to, f = o.steps, p = o.children, b = o.duration;
    if (i.handleStyleChange = i.handleStyleChange.bind(pd(i)), i.changeStyle = i.changeStyle.bind(pd(i)), !s || b <= 0)
      return i.state = {
        style: {}
      }, typeof p == "function" && (i.state = {
        style: u
      }), dd(i);
    if (f && f.length)
      i.state = {
        style: f[0].style
      };
    else if (c) {
      if (typeof p == "function")
        return i.state = {
          style: c
        }, dd(i);
      i.state = {
        style: l ? ra({}, l, c) : c
      };
    } else
      i.state = {
        style: {}
      };
    return i;
  }
  return kP(r, [{
    key: "componentDidMount",
    value: function() {
      var a = this.props, i = a.isActive, o = a.canBegin;
      this.mounted = !0, !(!i || !o) && this.runAnimation(this.props);
    }
  }, {
    key: "componentDidUpdate",
    value: function(a) {
      var i = this.props, o = i.isActive, s = i.canBegin, l = i.attributeName, c = i.shouldReAnimate, u = i.to, f = i.from, p = this.state.style;
      if (s) {
        if (!o) {
          var b = {
            style: l ? ra({}, l, u) : u
          };
          this.state && p && (l && p[l] !== u || !l && p !== u) && this.setState(b);
          return;
        }
        if (!(K9(a.to, u) && a.canBegin && a.isActive)) {
          var m = !a.canBegin || !a.isActive;
          this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
          var v = m || c ? f : a.to;
          if (this.state && p) {
            var g = {
              style: l ? ra({}, l, v) : v
            };
            (l && p[l] !== v || !l && p !== v) && this.setState(g);
          }
          this.runAnimation(dt(dt({}, this.props), {}, {
            from: v,
            begin: 0
          }));
        }
      }
    }
  }, {
    key: "componentWillUnmount",
    value: function() {
      this.mounted = !1;
      var a = this.props.onAnimationEnd;
      this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), a && a();
    }
  }, {
    key: "handleStyleChange",
    value: function(a) {
      this.changeStyle(a);
    }
  }, {
    key: "changeStyle",
    value: function(a) {
      this.mounted && this.setState({
        style: a
      });
    }
  }, {
    key: "runJSAnimation",
    value: function(a) {
      var i = this, o = a.from, s = a.to, l = a.duration, c = a.easing, u = a.begin, f = a.onAnimationEnd, p = a.onAnimationStart, b = AP(o, s, dP(c), l, this.changeStyle), m = function() {
        i.stopJSAnimation = b();
      };
      this.manager.start([p, u, m, l, f]);
    }
  }, {
    key: "runStepAnimation",
    value: function(a) {
      var i = this, o = a.steps, s = a.begin, l = a.onAnimationStart, c = o[0], u = c.style, f = c.duration, p = f === void 0 ? 0 : f, b = function(v, g, _) {
        if (_ === 0)
          return v;
        var x = g.duration, A = g.easing, w = A === void 0 ? "ease" : A, y = g.style, S = g.properties, O = g.onAnimationEnd, T = _ > 0 ? o[_ - 1] : g, C = S || Object.keys(y);
        if (typeof w == "function" || w === "spring")
          return [].concat(Fu(v), [i.runJSAnimation.bind(i, {
            from: T.style,
            to: y,
            duration: x,
            easing: w
          }), x]);
        var M = Tv(C, x, w), B = dt(dt(dt({}, T.style), y), {}, {
          transition: M
        });
        return [].concat(Fu(v), [B, x, O]).filter(eP);
      };
      return this.manager.start([l].concat(Fu(o.reduce(b, [u, Math.max(p, s)])), [a.onAnimationEnd]));
    }
  }, {
    key: "runAnimation",
    value: function(a) {
      this.manager || (this.manager = Y9());
      var i = a.begin, o = a.duration, s = a.attributeName, l = a.to, c = a.easing, u = a.onAnimationStart, f = a.onAnimationEnd, p = a.steps, b = a.children, m = this.manager;
      if (this.unSubscribe = m.subscribe(this.handleStyleChange), typeof c == "function" || typeof b == "function" || c === "spring") {
        this.runJSAnimation(a);
        return;
      }
      if (p.length > 1) {
        this.runStepAnimation(a);
        return;
      }
      var v = s ? ra({}, s, l) : l, g = Tv(Object.keys(v), o, c);
      m.start([u, i, dt(dt({}, v), {}, {
        transition: g
      }), o, f]);
    }
  }, {
    key: "render",
    value: function() {
      var a = this.props, i = a.children;
      a.begin;
      var o = a.duration;
      a.attributeName, a.easing;
      var s = a.isActive;
      a.steps, a.from, a.to, a.canBegin, a.onAnimationEnd, a.shouldReAnimate, a.onAnimationReStart;
      var l = wP(a, TP), c = or.count(i), u = this.state.style;
      if (typeof i == "function")
        return i(u);
      if (!s || c === 0 || o <= 0)
        return i;
      var f = function(b) {
        var m = b.props, v = m.style, g = v === void 0 ? {} : v, _ = m.className, x = /* @__PURE__ */ Oe(b, dt(dt({}, l), {}, {
          style: dt(dt({}, g), u),
          className: _
        }));
        return x;
      };
      return c === 1 ? f(or.only(i)) : /* @__PURE__ */ E.createElement("div", null, or.map(i, function(p) {
        return f(p);
      }));
    }
  }]), r;
})(vt);
Et.displayName = "Animate";
Et.defaultProps = {
  begin: 0,
  duration: 1e3,
  from: "",
  to: "",
  attributeName: "",
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  steps: [],
  onAnimationEnd: function() {
  },
  onAnimationStart: function() {
  }
};
Et.propTypes = {
  from: fe.oneOfType([fe.object, fe.string]),
  to: fe.oneOfType([fe.object, fe.string]),
  attributeName: fe.string,
  // animation duration
  duration: fe.number,
  begin: fe.number,
  easing: fe.oneOfType([fe.string, fe.func]),
  steps: fe.arrayOf(fe.shape({
    duration: fe.number.isRequired,
    style: fe.object.isRequired,
    easing: fe.oneOfType([fe.oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), fe.func]),
    // transition css properties(dash case), optional
    properties: fe.arrayOf("string"),
    onAnimationEnd: fe.func
  })),
  children: fe.oneOfType([fe.node, fe.func]),
  isActive: fe.bool,
  canBegin: fe.bool,
  onAnimationEnd: fe.func,
  // decide if it should reanimate with initial from style when props change
  shouldReAnimate: fe.bool,
  onAnimationStart: fe.func,
  onAnimationReStart: fe.func
};
function Ia(e) {
  "@babel/helpers - typeof";
  return Ia = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ia(e);
}
function ro() {
  return ro = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, ro.apply(this, arguments);
}
function RP(e, t) {
  return zP(e) || FP(e, t) || qP(e, t) || LP();
}
function LP() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qP(e, t) {
  if (e) {
    if (typeof e == "string") return Cv(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Cv(e, t);
  }
}
function Cv(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function FP(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function zP(e) {
  if (Array.isArray(e)) return e;
}
function Nv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function jv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Nv(Object(r), !0).forEach(function(n) {
      KP(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Nv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function KP(e, t, r) {
  return t = WP(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function WP(e) {
  var t = UP(e, "string");
  return Ia(t) == "symbol" ? t : t + "";
}
function UP(e, t) {
  if (Ia(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ia(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var kv = function(t, r, n, a, i) {
  var o = Math.min(Math.abs(n) / 2, Math.abs(a) / 2), s = a >= 0 ? 1 : -1, l = n >= 0 ? 1 : -1, c = a >= 0 && n >= 0 || a < 0 && n < 0 ? 1 : 0, u;
  if (o > 0 && i instanceof Array) {
    for (var f = [0, 0, 0, 0], p = 0, b = 4; p < b; p++)
      f[p] = i[p] > o ? o : i[p];
    u = "M".concat(t, ",").concat(r + s * f[0]), f[0] > 0 && (u += "A ".concat(f[0], ",").concat(f[0], ",0,0,").concat(c, ",").concat(t + l * f[0], ",").concat(r)), u += "L ".concat(t + n - l * f[1], ",").concat(r), f[1] > 0 && (u += "A ".concat(f[1], ",").concat(f[1], ",0,0,").concat(c, `,
        `).concat(t + n, ",").concat(r + s * f[1])), u += "L ".concat(t + n, ",").concat(r + a - s * f[2]), f[2] > 0 && (u += "A ".concat(f[2], ",").concat(f[2], ",0,0,").concat(c, `,
        `).concat(t + n - l * f[2], ",").concat(r + a)), u += "L ".concat(t + l * f[3], ",").concat(r + a), f[3] > 0 && (u += "A ".concat(f[3], ",").concat(f[3], ",0,0,").concat(c, `,
        `).concat(t, ",").concat(r + a - s * f[3])), u += "Z";
  } else if (o > 0 && i === +i && i > 0) {
    var m = Math.min(o, i);
    u = "M ".concat(t, ",").concat(r + s * m, `
            A `).concat(m, ",").concat(m, ",0,0,").concat(c, ",").concat(t + l * m, ",").concat(r, `
            L `).concat(t + n - l * m, ",").concat(r, `
            A `).concat(m, ",").concat(m, ",0,0,").concat(c, ",").concat(t + n, ",").concat(r + s * m, `
            L `).concat(t + n, ",").concat(r + a - s * m, `
            A `).concat(m, ",").concat(m, ",0,0,").concat(c, ",").concat(t + n - l * m, ",").concat(r + a, `
            L `).concat(t + l * m, ",").concat(r + a, `
            A `).concat(m, ",").concat(m, ",0,0,").concat(c, ",").concat(t, ",").concat(r + a - s * m, " Z");
  } else
    u = "M ".concat(t, ",").concat(r, " h ").concat(n, " v ").concat(a, " h ").concat(-n, " Z");
  return u;
}, HP = function(t, r) {
  if (!t || !r)
    return !1;
  var n = t.x, a = t.y, i = r.x, o = r.y, s = r.width, l = r.height;
  if (Math.abs(s) > 0 && Math.abs(l) > 0) {
    var c = Math.min(i, i + s), u = Math.max(i, i + s), f = Math.min(o, o + l), p = Math.max(o, o + l);
    return n >= c && n <= u && a >= f && a <= p;
  }
  return !1;
}, GP = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  // The radius of border
  // The radius of four corners when radius is a number
  // The radius of left-top, right-top, right-bottom, left-bottom when radius is an array
  radius: 0,
  isAnimationActive: !1,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, Lp = function(t) {
  var r = jv(jv({}, GP), t), n = Ai(), a = Z(-1), i = RP(a, 2), o = i[0], s = i[1];
  To(function() {
    if (n.current && n.current.getTotalLength)
      try {
        var w = n.current.getTotalLength();
        w && s(w);
      } catch {
      }
  }, []);
  var l = r.x, c = r.y, u = r.width, f = r.height, p = r.radius, b = r.className, m = r.animationEasing, v = r.animationDuration, g = r.animationBegin, _ = r.isAnimationActive, x = r.isUpdateAnimationActive;
  if (l !== +l || c !== +c || u !== +u || f !== +f || u === 0 || f === 0)
    return null;
  var A = ie("recharts-rectangle", b);
  return x ? /* @__PURE__ */ E.createElement(Et, {
    canBegin: o > 0,
    from: {
      width: u,
      height: f,
      x: l,
      y: c
    },
    to: {
      width: u,
      height: f,
      x: l,
      y: c
    },
    duration: v,
    animationEasing: m,
    isActive: x
  }, function(w) {
    var y = w.width, S = w.height, O = w.x, T = w.y;
    return /* @__PURE__ */ E.createElement(Et, {
      canBegin: o > 0,
      from: "0px ".concat(o === -1 ? 1 : o, "px"),
      to: "".concat(o, "px 0px"),
      attributeName: "strokeDasharray",
      begin: g,
      duration: v,
      isActive: _,
      easing: m
    }, /* @__PURE__ */ E.createElement("path", ro({}, G(r, !0), {
      className: A,
      d: kv(O, T, y, S, p),
      ref: n
    })));
  }) : /* @__PURE__ */ E.createElement("path", ro({}, G(r, !0), {
    className: A,
    d: kv(l, c, u, f, p)
  }));
}, VP = ["points", "className", "baseLinePoints", "connectNulls"];
function Xr() {
  return Xr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Xr.apply(this, arguments);
}
function XP(e, t) {
  if (e == null) return {};
  var r = YP(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function YP(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Mv(e) {
  return eB(e) || QP(e) || ZP(e) || JP();
}
function JP() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ZP(e, t) {
  if (e) {
    if (typeof e == "string") return gd(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return gd(e, t);
  }
}
function QP(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function eB(e) {
  if (Array.isArray(e)) return gd(e);
}
function gd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var Iv = function(t) {
  return t && t.x === +t.x && t.y === +t.y;
}, tB = function() {
  var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], r = [[]];
  return t.forEach(function(n) {
    Iv(n) ? r[r.length - 1].push(n) : r[r.length - 1].length > 0 && r.push([]);
  }), Iv(t[0]) && r[r.length - 1].push(t[0]), r[r.length - 1].length <= 0 && (r = r.slice(0, -1)), r;
}, sa = function(t, r) {
  var n = tB(t);
  r && (n = [n.reduce(function(i, o) {
    return [].concat(Mv(i), Mv(o));
  }, [])]);
  var a = n.map(function(i) {
    return i.reduce(function(o, s, l) {
      return "".concat(o).concat(l === 0 ? "M" : "L").concat(s.x, ",").concat(s.y);
    }, "");
  }).join("");
  return n.length === 1 ? "".concat(a, "Z") : a;
}, rB = function(t, r, n) {
  var a = sa(t, n);
  return "".concat(a.slice(-1) === "Z" ? a.slice(0, -1) : a, "L").concat(sa(r.reverse(), n).slice(1));
}, nB = function(t) {
  var r = t.points, n = t.className, a = t.baseLinePoints, i = t.connectNulls, o = XP(t, VP);
  if (!r || !r.length)
    return null;
  var s = ie("recharts-polygon", n);
  if (a && a.length) {
    var l = o.stroke && o.stroke !== "none", c = rB(r, a, i);
    return /* @__PURE__ */ E.createElement("g", {
      className: s
    }, /* @__PURE__ */ E.createElement("path", Xr({}, G(o, !0), {
      fill: c.slice(-1) === "Z" ? o.fill : "none",
      stroke: "none",
      d: c
    })), l ? /* @__PURE__ */ E.createElement("path", Xr({}, G(o, !0), {
      fill: "none",
      d: sa(r, i)
    })) : null, l ? /* @__PURE__ */ E.createElement("path", Xr({}, G(o, !0), {
      fill: "none",
      d: sa(a, i)
    })) : null);
  }
  var u = sa(r, i);
  return /* @__PURE__ */ E.createElement("path", Xr({}, G(o, !0), {
    fill: u.slice(-1) === "Z" ? o.fill : "none",
    className: s,
    d: u
  }));
};
function hd() {
  return hd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, hd.apply(this, arguments);
}
var Yo = function(t) {
  var r = t.cx, n = t.cy, a = t.r, i = t.className, o = ie("recharts-dot", i);
  return r === +r && n === +n && a === +a ? /* @__PURE__ */ E.createElement("circle", hd({}, G(t, !1), Oi(t), {
    className: o,
    cx: r,
    cy: n,
    r: a
  })) : null;
};
function $a(e) {
  "@babel/helpers - typeof";
  return $a = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $a(e);
}
var aB = ["x", "y", "top", "left", "width", "height", "className"];
function bd() {
  return bd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, bd.apply(this, arguments);
}
function $v(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function iB(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $v(Object(r), !0).forEach(function(n) {
      oB(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : $v(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function oB(e, t, r) {
  return t = sB(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function sB(e) {
  var t = lB(e, "string");
  return $a(t) == "symbol" ? t : t + "";
}
function lB(e, t) {
  if ($a(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if ($a(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function cB(e, t) {
  if (e == null) return {};
  var r = uB(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function uB(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var fB = function(t, r, n, a, i, o) {
  return "M".concat(t, ",").concat(i, "v").concat(a, "M").concat(o, ",").concat(r, "h").concat(n);
}, dB = function(t) {
  var r = t.x, n = r === void 0 ? 0 : r, a = t.y, i = a === void 0 ? 0 : a, o = t.top, s = o === void 0 ? 0 : o, l = t.left, c = l === void 0 ? 0 : l, u = t.width, f = u === void 0 ? 0 : u, p = t.height, b = p === void 0 ? 0 : p, m = t.className, v = cB(t, aB), g = iB({
    x: n,
    y: i,
    top: s,
    left: c,
    width: f,
    height: b
  }, v);
  return !z(n) || !z(i) || !z(f) || !z(b) || !z(s) || !z(c) ? null : /* @__PURE__ */ E.createElement("path", bd({}, G(g, !0), {
    className: ie("recharts-cross", m),
    d: fB(n, i, f, b, s, c)
  }));
}, zu, Dv;
function pB() {
  if (Dv) return zu;
  Dv = 1;
  var e = Uo(), t = V3(), r = Nt();
  function n(a, i) {
    return a && a.length ? e(a, r(i, 2), t) : void 0;
  }
  return zu = n, zu;
}
var gB = pB();
const hB = /* @__PURE__ */ ge(gB);
var Ku, Rv;
function bB() {
  if (Rv) return Ku;
  Rv = 1;
  var e = Uo(), t = Nt(), r = X3();
  function n(a, i) {
    return a && a.length ? e(a, t(i, 2), r) : void 0;
  }
  return Ku = n, Ku;
}
var vB = bB();
const mB = /* @__PURE__ */ ge(vB);
var yB = ["cx", "cy", "angle", "ticks", "axisLine"], _B = ["ticks", "tick", "angle", "tickFormatter", "stroke"];
function vn(e) {
  "@babel/helpers - typeof";
  return vn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vn(e);
}
function la() {
  return la = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, la.apply(this, arguments);
}
function Lv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function mr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Lv(Object(r), !0).forEach(function(n) {
      Jo(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Lv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function qv(e, t) {
  if (e == null) return {};
  var r = xB(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function xB(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function SB(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Fv(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, I_(n.key), n);
  }
}
function AB(e, t, r) {
  return t && Fv(e.prototype, t), r && Fv(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function TB(e, t, r) {
  return t = no(t), wB(e, M_() ? Reflect.construct(t, r || [], no(e).constructor) : t.apply(e, r));
}
function wB(e, t) {
  if (t && (vn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return OB(e);
}
function OB(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function M_() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (M_ = function() {
    return !!e;
  })();
}
function no(e) {
  return no = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, no(e);
}
function PB(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && vd(e, t);
}
function vd(e, t) {
  return vd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, vd(e, t);
}
function Jo(e, t, r) {
  return t = I_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function I_(e) {
  var t = BB(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function BB(e, t) {
  if (vn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (vn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Zo = /* @__PURE__ */ (function(e) {
  function t() {
    return SB(this, t), TB(this, t, arguments);
  }
  return PB(t, e), AB(t, [{
    key: "getTickValueCoord",
    value: (
      /**
       * Calculate the coordinate of tick
       * @param  {Number} coordinate The radius of tick
       * @return {Object} (x, y)
       */
      function(n) {
        var a = n.coordinate, i = this.props, o = i.angle, s = i.cx, l = i.cy;
        return me(s, l, a, o);
      }
    )
  }, {
    key: "getTickTextAnchor",
    value: function() {
      var n = this.props.orientation, a;
      switch (n) {
        case "left":
          a = "end";
          break;
        case "right":
          a = "start";
          break;
        default:
          a = "middle";
          break;
      }
      return a;
    }
  }, {
    key: "getViewBox",
    value: function() {
      var n = this.props, a = n.cx, i = n.cy, o = n.angle, s = n.ticks, l = hB(s, function(u) {
        return u.coordinate || 0;
      }), c = mB(s, function(u) {
        return u.coordinate || 0;
      });
      return {
        cx: a,
        cy: i,
        startAngle: o,
        endAngle: o,
        innerRadius: c.coordinate || 0,
        outerRadius: l.coordinate || 0
      };
    }
  }, {
    key: "renderAxisLine",
    value: function() {
      var n = this.props, a = n.cx, i = n.cy, o = n.angle, s = n.ticks, l = n.axisLine, c = qv(n, yB), u = s.reduce(function(m, v) {
        return [Math.min(m[0], v.coordinate), Math.max(m[1], v.coordinate)];
      }, [1 / 0, -1 / 0]), f = me(a, i, u[0], o), p = me(a, i, u[1], o), b = mr(mr(mr({}, G(c, !1)), {}, {
        fill: "none"
      }, G(l, !1)), {}, {
        x1: f.x,
        y1: f.y,
        x2: p.x,
        y2: p.y
      });
      return /* @__PURE__ */ E.createElement("line", la({
        className: "recharts-polar-radius-axis-line"
      }, b));
    }
  }, {
    key: "renderTicks",
    value: function() {
      var n = this, a = this.props, i = a.ticks, o = a.tick, s = a.angle, l = a.tickFormatter, c = a.stroke, u = qv(a, _B), f = this.getTickTextAnchor(), p = G(u, !1), b = G(o, !1), m = i.map(function(v, g) {
        var _ = n.getTickValueCoord(v), x = mr(mr(mr(mr({
          textAnchor: f,
          transform: "rotate(".concat(90 - s, ", ").concat(_.x, ", ").concat(_.y, ")")
        }, p), {}, {
          stroke: "none",
          fill: c
        }, b), {}, {
          index: g
        }, _), {}, {
          payload: v
        });
        return /* @__PURE__ */ E.createElement(se, la({
          className: ie("recharts-polar-radius-axis-tick", A_(o)),
          key: "tick-".concat(v.coordinate)
        }, Nr(n.props, v, g)), t.renderTickItem(o, x, l ? l(v.value, g) : v.value));
      });
      return /* @__PURE__ */ E.createElement(se, {
        className: "recharts-polar-radius-axis-ticks"
      }, m);
    }
  }, {
    key: "render",
    value: function() {
      var n = this.props, a = n.ticks, i = n.axisLine, o = n.tick;
      return !a || !a.length ? null : /* @__PURE__ */ E.createElement(se, {
        className: ie("recharts-polar-radius-axis", this.props.className)
      }, i && this.renderAxisLine(), o && this.renderTicks(), Re.renderCallByParent(this.props, this.getViewBox()));
    }
  }], [{
    key: "renderTickItem",
    value: function(n, a, i) {
      var o;
      return /* @__PURE__ */ E.isValidElement(n) ? o = /* @__PURE__ */ E.cloneElement(n, a) : Y(n) ? o = n(a) : o = /* @__PURE__ */ E.createElement(jr, la({}, a, {
        className: "recharts-polar-radius-axis-tick-value"
      }), i), o;
    }
  }]);
})(vt);
Jo(Zo, "displayName", "PolarRadiusAxis");
Jo(Zo, "axisType", "radiusAxis");
Jo(Zo, "defaultProps", {
  type: "number",
  radiusAxisId: 0,
  cx: 0,
  cy: 0,
  angle: 0,
  orientation: "right",
  stroke: "#ccc",
  axisLine: !0,
  tick: !0,
  tickCount: 5,
  allowDataOverflow: !1,
  scale: "auto",
  allowDuplicatedCategory: !0
});
function mn(e) {
  "@babel/helpers - typeof";
  return mn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mn(e);
}
function Sr() {
  return Sr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Sr.apply(this, arguments);
}
function zv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function yr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zv(Object(r), !0).forEach(function(n) {
      Qo(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : zv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function EB(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Kv(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, D_(n.key), n);
  }
}
function CB(e, t, r) {
  return t && Kv(e.prototype, t), r && Kv(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function NB(e, t, r) {
  return t = ao(t), jB(e, $_() ? Reflect.construct(t, r || [], ao(e).constructor) : t.apply(e, r));
}
function jB(e, t) {
  if (t && (mn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return kB(e);
}
function kB(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function $_() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return ($_ = function() {
    return !!e;
  })();
}
function ao(e) {
  return ao = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ao(e);
}
function MB(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && md(e, t);
}
function md(e, t) {
  return md = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, md(e, t);
}
function Qo(e, t, r) {
  return t = D_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function D_(e) {
  var t = IB(e, "string");
  return mn(t) == "symbol" ? t : t + "";
}
function IB(e, t) {
  if (mn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (mn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var $B = Math.PI / 180, Wv = 1e-5, es = /* @__PURE__ */ (function(e) {
  function t() {
    return EB(this, t), NB(this, t, arguments);
  }
  return MB(t, e), CB(t, [{
    key: "getTickLineCoord",
    value: (
      /**
       * Calculate the coordinate of line endpoint
       * @param  {Object} data The Data if ticks
       * @return {Object} (x0, y0): The start point of text,
       *                  (x1, y1): The end point close to text,
       *                  (x2, y2): The end point close to axis
       */
      function(n) {
        var a = this.props, i = a.cx, o = a.cy, s = a.radius, l = a.orientation, c = a.tickSize, u = c || 8, f = me(i, o, s, n.coordinate), p = me(i, o, s + (l === "inner" ? -1 : 1) * u, n.coordinate);
        return {
          x1: f.x,
          y1: f.y,
          x2: p.x,
          y2: p.y
        };
      }
    )
    /**
     * Get the text-anchor of each tick
     * @param  {Object} data Data of ticks
     * @return {String} text-anchor
     */
  }, {
    key: "getTickTextAnchor",
    value: function(n) {
      var a = this.props.orientation, i = Math.cos(-n.coordinate * $B), o;
      return i > Wv ? o = a === "outer" ? "start" : "end" : i < -Wv ? o = a === "outer" ? "end" : "start" : o = "middle", o;
    }
  }, {
    key: "renderAxisLine",
    value: function() {
      var n = this.props, a = n.cx, i = n.cy, o = n.radius, s = n.axisLine, l = n.axisLineType, c = yr(yr({}, G(this.props, !1)), {}, {
        fill: "none"
      }, G(s, !1));
      if (l === "circle")
        return /* @__PURE__ */ E.createElement(Yo, Sr({
          className: "recharts-polar-angle-axis-line"
        }, c, {
          cx: a,
          cy: i,
          r: o
        }));
      var u = this.props.ticks, f = u.map(function(p) {
        return me(a, i, o, p.coordinate);
      });
      return /* @__PURE__ */ E.createElement(nB, Sr({
        className: "recharts-polar-angle-axis-line"
      }, c, {
        points: f
      }));
    }
  }, {
    key: "renderTicks",
    value: function() {
      var n = this, a = this.props, i = a.ticks, o = a.tick, s = a.tickLine, l = a.tickFormatter, c = a.stroke, u = G(this.props, !1), f = G(o, !1), p = yr(yr({}, u), {}, {
        fill: "none"
      }, G(s, !1)), b = i.map(function(m, v) {
        var g = n.getTickLineCoord(m), _ = n.getTickTextAnchor(m), x = yr(yr(yr({
          textAnchor: _
        }, u), {}, {
          stroke: "none",
          fill: c
        }, f), {}, {
          index: v,
          payload: m,
          x: g.x2,
          y: g.y2
        });
        return /* @__PURE__ */ E.createElement(se, Sr({
          className: ie("recharts-polar-angle-axis-tick", A_(o)),
          key: "tick-".concat(m.coordinate)
        }, Nr(n.props, m, v)), s && /* @__PURE__ */ E.createElement("line", Sr({
          className: "recharts-polar-angle-axis-tick-line"
        }, p, g)), o && t.renderTickItem(o, x, l ? l(m.value, v) : m.value));
      });
      return /* @__PURE__ */ E.createElement(se, {
        className: "recharts-polar-angle-axis-ticks"
      }, b);
    }
  }, {
    key: "render",
    value: function() {
      var n = this.props, a = n.ticks, i = n.radius, o = n.axisLine;
      return i <= 0 || !a || !a.length ? null : /* @__PURE__ */ E.createElement(se, {
        className: ie("recharts-polar-angle-axis", this.props.className)
      }, o && this.renderAxisLine(), this.renderTicks());
    }
  }], [{
    key: "renderTickItem",
    value: function(n, a, i) {
      var o;
      return /* @__PURE__ */ E.isValidElement(n) ? o = /* @__PURE__ */ E.cloneElement(n, a) : Y(n) ? o = n(a) : o = /* @__PURE__ */ E.createElement(jr, Sr({}, a, {
        className: "recharts-polar-angle-axis-tick-value"
      }), i), o;
    }
  }]);
})(vt);
Qo(es, "displayName", "PolarAngleAxis");
Qo(es, "axisType", "angleAxis");
Qo(es, "defaultProps", {
  type: "category",
  angleAxisId: 0,
  scale: "auto",
  cx: 0,
  cy: 0,
  orientation: "outer",
  axisLine: !0,
  tickLine: !0,
  tickSize: 8,
  tick: !0,
  hide: !1,
  allowDuplicatedCategory: !0
});
var Wu, Uv;
function DB() {
  if (Uv) return Wu;
  Uv = 1;
  var e = Gy(), t = e(Object.getPrototypeOf, Object);
  return Wu = t, Wu;
}
var Uu, Hv;
function RB() {
  if (Hv) return Uu;
  Hv = 1;
  var e = Yt(), t = DB(), r = Jt(), n = "[object Object]", a = Function.prototype, i = Object.prototype, o = a.toString, s = i.hasOwnProperty, l = o.call(Object);
  function c(u) {
    if (!r(u) || e(u) != n)
      return !1;
    var f = t(u);
    if (f === null)
      return !0;
    var p = s.call(f, "constructor") && f.constructor;
    return typeof p == "function" && p instanceof p && o.call(p) == l;
  }
  return Uu = c, Uu;
}
var LB = RB();
const qB = /* @__PURE__ */ ge(LB);
var Hu, Gv;
function FB() {
  if (Gv) return Hu;
  Gv = 1;
  var e = Yt(), t = Jt(), r = "[object Boolean]";
  function n(a) {
    return a === !0 || a === !1 || t(a) && e(a) == r;
  }
  return Hu = n, Hu;
}
var zB = FB();
const KB = /* @__PURE__ */ ge(zB);
function Da(e) {
  "@babel/helpers - typeof";
  return Da = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Da(e);
}
function io() {
  return io = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, io.apply(this, arguments);
}
function WB(e, t) {
  return VB(e) || GB(e, t) || HB(e, t) || UB();
}
function UB() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function HB(e, t) {
  if (e) {
    if (typeof e == "string") return Vv(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Vv(e, t);
  }
}
function Vv(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function GB(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function VB(e) {
  if (Array.isArray(e)) return e;
}
function Xv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Yv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xv(Object(r), !0).forEach(function(n) {
      XB(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Xv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function XB(e, t, r) {
  return t = YB(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function YB(e) {
  var t = JB(e, "string");
  return Da(t) == "symbol" ? t : t + "";
}
function JB(e, t) {
  if (Da(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Da(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Jv = function(t, r, n, a, i) {
  var o = n - a, s;
  return s = "M ".concat(t, ",").concat(r), s += "L ".concat(t + n, ",").concat(r), s += "L ".concat(t + n - o / 2, ",").concat(r + i), s += "L ".concat(t + n - o / 2 - a, ",").concat(r + i), s += "L ".concat(t, ",").concat(r, " Z"), s;
}, ZB = {
  x: 0,
  y: 0,
  upperWidth: 0,
  lowerWidth: 0,
  height: 0,
  isUpdateAnimationActive: !1,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
}, QB = function(t) {
  var r = Yv(Yv({}, ZB), t), n = Ai(), a = Z(-1), i = WB(a, 2), o = i[0], s = i[1];
  To(function() {
    if (n.current && n.current.getTotalLength)
      try {
        var A = n.current.getTotalLength();
        A && s(A);
      } catch {
      }
  }, []);
  var l = r.x, c = r.y, u = r.upperWidth, f = r.lowerWidth, p = r.height, b = r.className, m = r.animationEasing, v = r.animationDuration, g = r.animationBegin, _ = r.isUpdateAnimationActive;
  if (l !== +l || c !== +c || u !== +u || f !== +f || p !== +p || u === 0 && f === 0 || p === 0)
    return null;
  var x = ie("recharts-trapezoid", b);
  return _ ? /* @__PURE__ */ E.createElement(Et, {
    canBegin: o > 0,
    from: {
      upperWidth: 0,
      lowerWidth: 0,
      height: p,
      x: l,
      y: c
    },
    to: {
      upperWidth: u,
      lowerWidth: f,
      height: p,
      x: l,
      y: c
    },
    duration: v,
    animationEasing: m,
    isActive: _
  }, function(A) {
    var w = A.upperWidth, y = A.lowerWidth, S = A.height, O = A.x, T = A.y;
    return /* @__PURE__ */ E.createElement(Et, {
      canBegin: o > 0,
      from: "0px ".concat(o === -1 ? 1 : o, "px"),
      to: "".concat(o, "px 0px"),
      attributeName: "strokeDasharray",
      begin: g,
      duration: v,
      easing: m
    }, /* @__PURE__ */ E.createElement("path", io({}, G(r, !0), {
      className: x,
      d: Jv(O, T, w, y, S),
      ref: n
    })));
  }) : /* @__PURE__ */ E.createElement("g", null, /* @__PURE__ */ E.createElement("path", io({}, G(r, !0), {
    className: x,
    d: Jv(l, c, u, f, p)
  })));
}, eE = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];
function Ra(e) {
  "@babel/helpers - typeof";
  return Ra = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ra(e);
}
function tE(e, t) {
  if (e == null) return {};
  var r = rE(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function rE(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Zv(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function oo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Zv(Object(r), !0).forEach(function(n) {
      nE(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Zv(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function nE(e, t, r) {
  return t = aE(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function aE(e) {
  var t = iE(e, "string");
  return Ra(t) == "symbol" ? t : t + "";
}
function iE(e, t) {
  if (Ra(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ra(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function oE(e, t) {
  return oo(oo({}, t), e);
}
function sE(e, t) {
  return e === "symbols";
}
function Qv(e) {
  var t = e.shapeType, r = e.elementProps;
  switch (t) {
    case "rectangle":
      return /* @__PURE__ */ E.createElement(Lp, r);
    case "trapezoid":
      return /* @__PURE__ */ E.createElement(QB, r);
    case "sector":
      return /* @__PURE__ */ E.createElement(O_, r);
    case "symbols":
      if (sE(t))
        return /* @__PURE__ */ E.createElement(ap, r);
      break;
    default:
      return null;
  }
}
function lE(e) {
  return /* @__PURE__ */ ht(e) ? e.props : e;
}
function R_(e) {
  var t = e.option, r = e.shapeType, n = e.propTransformer, a = n === void 0 ? oE : n, i = e.activeClassName, o = i === void 0 ? "recharts-active-shape" : i, s = e.isActive, l = tE(e, eE), c;
  if (/* @__PURE__ */ ht(t))
    c = /* @__PURE__ */ Oe(t, oo(oo({}, l), lE(t)));
  else if (Y(t))
    c = t(l);
  else if (qB(t) && !KB(t)) {
    var u = a(t, l);
    c = /* @__PURE__ */ E.createElement(Qv, {
      shapeType: r,
      elementProps: u
    });
  } else {
    var f = l;
    c = /* @__PURE__ */ E.createElement(Qv, {
      shapeType: r,
      elementProps: f
    });
  }
  return s ? /* @__PURE__ */ E.createElement(se, {
    className: o
  }, c) : c;
}
function ts(e, t) {
  return t != null && "trapezoids" in e.props;
}
function rs(e, t) {
  return t != null && "sectors" in e.props;
}
function La(e, t) {
  return t != null && "points" in e.props;
}
function cE(e, t) {
  var r, n, a = e.x === (t == null || (r = t.labelViewBox) === null || r === void 0 ? void 0 : r.x) || e.x === t.x, i = e.y === (t == null || (n = t.labelViewBox) === null || n === void 0 ? void 0 : n.y) || e.y === t.y;
  return a && i;
}
function uE(e, t) {
  var r = e.endAngle === t.endAngle, n = e.startAngle === t.startAngle;
  return r && n;
}
function fE(e, t) {
  var r = e.x === t.x, n = e.y === t.y, a = e.z === t.z;
  return r && n && a;
}
function dE(e, t) {
  var r;
  return ts(e, t) ? r = cE : rs(e, t) ? r = uE : La(e, t) && (r = fE), r;
}
function pE(e, t) {
  var r;
  return ts(e, t) ? r = "trapezoids" : rs(e, t) ? r = "sectors" : La(e, t) && (r = "points"), r;
}
function gE(e, t) {
  if (ts(e, t)) {
    var r;
    return (r = t.tooltipPayload) === null || r === void 0 || (r = r[0]) === null || r === void 0 || (r = r.payload) === null || r === void 0 ? void 0 : r.payload;
  }
  if (rs(e, t)) {
    var n;
    return (n = t.tooltipPayload) === null || n === void 0 || (n = n[0]) === null || n === void 0 || (n = n.payload) === null || n === void 0 ? void 0 : n.payload;
  }
  return La(e, t) ? t.payload : {};
}
function hE(e) {
  var t = e.activeTooltipItem, r = e.graphicalItem, n = e.itemData, a = pE(r, t), i = gE(r, t), o = n.filter(function(l, c) {
    var u = gn(i, l), f = r.props[a].filter(function(m) {
      var v = dE(r, t);
      return v(m, t);
    }), p = r.props[a].indexOf(f[f.length - 1]), b = c === p;
    return u && b;
  }), s = n.indexOf(o[o.length - 1]);
  return s;
}
var xi;
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
}
function Yr() {
  return Yr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Yr.apply(this, arguments);
}
function em(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function be(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? em(Object(r), !0).forEach(function(n) {
      st(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : em(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function bE(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function tm(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, q_(n.key), n);
  }
}
function vE(e, t, r) {
  return t && tm(e.prototype, t), r && tm(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function mE(e, t, r) {
  return t = so(t), yE(e, L_() ? Reflect.construct(t, r || [], so(e).constructor) : t.apply(e, r));
}
function yE(e, t) {
  if (t && (yn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return _E(e);
}
function _E(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function L_() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (L_ = function() {
    return !!e;
  })();
}
function so(e) {
  return so = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, so(e);
}
function xE(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && yd(e, t);
}
function yd(e, t) {
  return yd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, yd(e, t);
}
function st(e, t, r) {
  return t = q_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function q_(e) {
  var t = SE(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function SE(e, t) {
  if (yn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (yn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var jt = /* @__PURE__ */ (function(e) {
  function t(r) {
    var n;
    return bE(this, t), n = mE(this, t, [r]), st(n, "pieRef", null), st(n, "sectorRefs", []), st(n, "id", $n("recharts-pie-")), st(n, "handleAnimationEnd", function() {
      var a = n.props.onAnimationEnd;
      n.setState({
        isAnimationFinished: !0
      }), Y(a) && a();
    }), st(n, "handleAnimationStart", function() {
      var a = n.props.onAnimationStart;
      n.setState({
        isAnimationFinished: !1
      }), Y(a) && a();
    }), n.state = {
      isAnimationFinished: !r.isAnimationActive,
      prevIsAnimationActive: r.isAnimationActive,
      prevAnimationId: r.animationId,
      sectorToFocus: 0
    }, n;
  }
  return xE(t, e), vE(t, [{
    key: "isActiveIndex",
    value: function(n) {
      var a = this.props.activeIndex;
      return Array.isArray(a) ? a.indexOf(n) !== -1 : n === a;
    }
  }, {
    key: "hasActiveIndex",
    value: function() {
      var n = this.props.activeIndex;
      return Array.isArray(n) ? n.length !== 0 : n || n === 0;
    }
  }, {
    key: "renderLabels",
    value: function(n) {
      var a = this.props.isAnimationActive;
      if (a && !this.state.isAnimationFinished)
        return null;
      var i = this.props, o = i.label, s = i.labelLine, l = i.dataKey, c = i.valueKey, u = G(this.props, !1), f = G(o, !1), p = G(s, !1), b = o && o.offsetRadius || 20, m = n.map(function(v, g) {
        var _ = (v.startAngle + v.endAngle) / 2, x = me(v.cx, v.cy, v.outerRadius + b, _), A = be(be(be(be({}, u), v), {}, {
          stroke: "none"
        }, f), {}, {
          index: g,
          textAnchor: t.getTextAnchor(x.x, v.cx)
        }, x), w = be(be(be(be({}, u), v), {}, {
          fill: "none",
          stroke: v.fill
        }, p), {}, {
          index: g,
          points: [me(v.cx, v.cy, v.outerRadius, _), x]
        }), y = l;
        return re(l) && re(c) ? y = "value" : re(l) && (y = c), // eslint-disable-next-line react/no-array-index-key
        /* @__PURE__ */ E.createElement(se, {
          key: "label-".concat(v.startAngle, "-").concat(v.endAngle, "-").concat(v.midAngle, "-").concat(g)
        }, s && t.renderLabelLineItem(s, w, "line"), t.renderLabelItem(o, A, Me(v, y)));
      });
      return /* @__PURE__ */ E.createElement(se, {
        className: "recharts-pie-labels"
      }, m);
    }
  }, {
    key: "renderSectorsStatically",
    value: function(n) {
      var a = this, i = this.props, o = i.activeShape, s = i.blendStroke, l = i.inactiveShape;
      return n.map(function(c, u) {
        if (c?.startAngle === 0 && c?.endAngle === 0 && n.length !== 1) return null;
        var f = a.isActiveIndex(u), p = l && a.hasActiveIndex() ? l : null, b = f ? o : p, m = be(be({}, c), {}, {
          stroke: s ? c.fill : c.stroke,
          tabIndex: -1
        });
        return /* @__PURE__ */ E.createElement(se, Yr({
          ref: function(g) {
            g && !a.sectorRefs.includes(g) && a.sectorRefs.push(g);
          },
          tabIndex: -1,
          className: "recharts-pie-sector"
        }, Nr(a.props, c, u), {
          // eslint-disable-next-line react/no-array-index-key
          key: "sector-".concat(c?.startAngle, "-").concat(c?.endAngle, "-").concat(c.midAngle, "-").concat(u)
        }), /* @__PURE__ */ E.createElement(R_, Yr({
          option: b,
          isActive: f,
          shapeType: "sector"
        }, m)));
      });
    }
  }, {
    key: "renderSectorsWithAnimation",
    value: function() {
      var n = this, a = this.props, i = a.sectors, o = a.isAnimationActive, s = a.animationBegin, l = a.animationDuration, c = a.animationEasing, u = a.animationId, f = this.state, p = f.prevSectors, b = f.prevIsAnimationActive;
      return /* @__PURE__ */ E.createElement(Et, {
        begin: s,
        duration: l,
        isActive: o,
        easing: c,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: "pie-".concat(u, "-").concat(b),
        onAnimationStart: this.handleAnimationStart,
        onAnimationEnd: this.handleAnimationEnd
      }, function(m) {
        var v = m.t, g = [], _ = i && i[0], x = _.startAngle;
        return i.forEach(function(A, w) {
          var y = p && p[w], S = w > 0 ? nt(A, "paddingAngle", 0) : 0;
          if (y) {
            var O = Ye(y.endAngle - y.startAngle, A.endAngle - A.startAngle), T = be(be({}, A), {}, {
              startAngle: x + S,
              endAngle: x + O(v) + S
            });
            g.push(T), x = T.endAngle;
          } else {
            var C = A.endAngle, M = A.startAngle, B = Ye(0, C - M), N = B(v), j = be(be({}, A), {}, {
              startAngle: x + S,
              endAngle: x + N + S
            });
            g.push(j), x = j.endAngle;
          }
        }), /* @__PURE__ */ E.createElement(se, null, n.renderSectorsStatically(g));
      });
    }
  }, {
    key: "attachKeyboardHandlers",
    value: function(n) {
      var a = this;
      n.onkeydown = function(i) {
        if (!i.altKey)
          switch (i.key) {
            case "ArrowLeft": {
              var o = ++a.state.sectorToFocus % a.sectorRefs.length;
              a.sectorRefs[o].focus(), a.setState({
                sectorToFocus: o
              });
              break;
            }
            case "ArrowRight": {
              var s = --a.state.sectorToFocus < 0 ? a.sectorRefs.length - 1 : a.state.sectorToFocus % a.sectorRefs.length;
              a.sectorRefs[s].focus(), a.setState({
                sectorToFocus: s
              });
              break;
            }
            case "Escape": {
              a.sectorRefs[a.state.sectorToFocus].blur(), a.setState({
                sectorToFocus: 0
              });
              break;
            }
          }
      };
    }
  }, {
    key: "renderSectors",
    value: function() {
      var n = this.props, a = n.sectors, i = n.isAnimationActive, o = this.state.prevSectors;
      return i && a && a.length && (!o || !gn(o, a)) ? this.renderSectorsWithAnimation() : this.renderSectorsStatically(a);
    }
  }, {
    key: "componentDidMount",
    value: function() {
      this.pieRef && this.attachKeyboardHandlers(this.pieRef);
    }
  }, {
    key: "render",
    value: function() {
      var n = this, a = this.props, i = a.hide, o = a.sectors, s = a.className, l = a.label, c = a.cx, u = a.cy, f = a.innerRadius, p = a.outerRadius, b = a.isAnimationActive, m = this.state.isAnimationFinished;
      if (i || !o || !o.length || !z(c) || !z(u) || !z(f) || !z(p))
        return null;
      var v = ie("recharts-pie", s);
      return /* @__PURE__ */ E.createElement(se, {
        tabIndex: this.props.rootTabIndex,
        className: v,
        ref: function(_) {
          n.pieRef = _;
        }
      }, this.renderSectors(), l && this.renderLabels(o), Re.renderCallByParent(this.props, null, !1), (!b || m) && qt.renderCallByParent(this.props, o, !1));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function(n, a) {
      return a.prevIsAnimationActive !== n.isAnimationActive ? {
        prevIsAnimationActive: n.isAnimationActive,
        prevAnimationId: n.animationId,
        curSectors: n.sectors,
        prevSectors: [],
        isAnimationFinished: !0
      } : n.isAnimationActive && n.animationId !== a.prevAnimationId ? {
        prevAnimationId: n.animationId,
        curSectors: n.sectors,
        prevSectors: a.curSectors,
        isAnimationFinished: !0
      } : n.sectors !== a.curSectors ? {
        curSectors: n.sectors,
        isAnimationFinished: !0
      } : null;
    }
  }, {
    key: "getTextAnchor",
    value: function(n, a) {
      return n > a ? "start" : n < a ? "end" : "middle";
    }
  }, {
    key: "renderLabelLineItem",
    value: function(n, a, i) {
      if (/* @__PURE__ */ E.isValidElement(n))
        return /* @__PURE__ */ E.cloneElement(n, a);
      if (Y(n))
        return n(a);
      var o = ie("recharts-pie-label-line", typeof n != "boolean" ? n.className : "");
      return /* @__PURE__ */ E.createElement(an, Yr({}, a, {
        key: i,
        type: "linear",
        className: o
      }));
    }
  }, {
    key: "renderLabelItem",
    value: function(n, a, i) {
      if (/* @__PURE__ */ E.isValidElement(n))
        return /* @__PURE__ */ E.cloneElement(n, a);
      var o = i;
      if (Y(n) && (o = n(a), /* @__PURE__ */ E.isValidElement(o)))
        return o;
      var s = ie("recharts-pie-label-text", typeof n != "boolean" && !Y(n) ? n.className : "");
      return /* @__PURE__ */ E.createElement(jr, Yr({}, a, {
        alignmentBaseline: "middle",
        className: s
      }), o);
    }
  }]);
})(vt);
xi = jt;
st(jt, "displayName", "Pie");
st(jt, "defaultProps", {
  stroke: "#fff",
  fill: "#808080",
  legendType: "rect",
  cx: "50%",
  cy: "50%",
  startAngle: 0,
  endAngle: 360,
  innerRadius: 0,
  outerRadius: "80%",
  paddingAngle: 0,
  labelLine: !0,
  hide: !1,
  minAngle: 0,
  isAnimationActive: !Lr.isSsr,
  animationBegin: 400,
  animationDuration: 1500,
  animationEasing: "ease",
  nameKey: "name",
  blendStroke: !1,
  rootTabIndex: 0
});
st(jt, "parseDeltaAngle", function(e, t) {
  var r = Ue(t - e), n = Math.min(Math.abs(t - e), 360);
  return r * n;
});
st(jt, "getRealPieData", function(e) {
  var t = e.data, r = e.children, n = G(e, !1), a = ct(r, Za);
  return t && t.length ? t.map(function(i, o) {
    return be(be(be({
      payload: i
    }, n), i), a && a[o] && a[o].props);
  }) : a && a.length ? a.map(function(i) {
    return be(be({}, n), i.props);
  }) : [];
});
st(jt, "parseCoordinateOfPie", function(e, t) {
  var r = t.top, n = t.left, a = t.width, i = t.height, o = S_(a, i), s = n + He(e.cx, a, a / 2), l = r + He(e.cy, i, i / 2), c = He(e.innerRadius, o, 0), u = He(e.outerRadius, o, o * 0.8), f = e.maxRadius || Math.sqrt(a * a + i * i) / 2;
  return {
    cx: s,
    cy: l,
    innerRadius: c,
    outerRadius: u,
    maxRadius: f
  };
});
st(jt, "getComposedData", function(e) {
  var t = e.item, r = e.offset, n = t.type.defaultProps !== void 0 ? be(be({}, t.type.defaultProps), t.props) : t.props, a = xi.getRealPieData(n);
  if (!a || !a.length)
    return null;
  var i = n.cornerRadius, o = n.startAngle, s = n.endAngle, l = n.paddingAngle, c = n.dataKey, u = n.nameKey, f = n.valueKey, p = n.tooltipType, b = Math.abs(n.minAngle), m = xi.parseCoordinateOfPie(n, r), v = xi.parseDeltaAngle(o, s), g = Math.abs(v), _ = c;
  re(c) && re(f) ? (bt(!1, `Use "dataKey" to specify the value of pie,
      the props "valueKey" will be deprecated in 1.1.0`), _ = "value") : re(c) && (bt(!1, `Use "dataKey" to specify the value of pie,
      the props "valueKey" will be deprecated in 1.1.0`), _ = f);
  var x = a.filter(function(T) {
    return Me(T, _, 0) !== 0;
  }).length, A = (g >= 360 ? x : x - 1) * l, w = g - x * b - A, y = a.reduce(function(T, C) {
    var M = Me(C, _, 0);
    return T + (z(M) ? M : 0);
  }, 0), S;
  if (y > 0) {
    var O;
    S = a.map(function(T, C) {
      var M = Me(T, _, 0), B = Me(T, u, C), N = (z(M) ? M : 0) / y, j;
      C ? j = O.endAngle + Ue(v) * l * (M !== 0 ? 1 : 0) : j = o;
      var $ = j + Ue(v) * ((M !== 0 ? b : 0) + N * w), I = (j + $) / 2, R = (m.innerRadius + m.outerRadius) / 2, q = [{
        name: B,
        value: M,
        payload: T,
        dataKey: _,
        type: p
      }], k = me(m.cx, m.cy, R, I);
      return O = be(be(be({
        percent: N,
        cornerRadius: i,
        name: B,
        tooltipPayload: q,
        midAngle: I,
        middleRadius: R,
        tooltipPosition: k
      }, T), m), {}, {
        value: Me(T, _),
        startAngle: j,
        endAngle: $,
        payload: T,
        paddingAngle: Ue(v) * l
      }), O;
    });
  }
  return be(be({}, m), {}, {
    sectors: S,
    data: a
  });
});
var Gu, rm;
function AE() {
  if (rm) return Gu;
  rm = 1;
  var e = Math.ceil, t = Math.max;
  function r(n, a, i, o) {
    for (var s = -1, l = t(e((a - n) / (i || 1)), 0), c = Array(l); l--; )
      c[o ? l : ++s] = n, n += i;
    return c;
  }
  return Gu = r, Gu;
}
var Vu, nm;
function F_() {
  if (nm) return Vu;
  nm = 1;
  var e = c3(), t = 1 / 0, r = 17976931348623157e292;
  function n(a) {
    if (!a)
      return a === 0 ? a : 0;
    if (a = e(a), a === t || a === -t) {
      var i = a < 0 ? -1 : 1;
      return i * r;
    }
    return a === a ? a : 0;
  }
  return Vu = n, Vu;
}
var Xu, am;
function TE() {
  if (am) return Xu;
  am = 1;
  var e = AE(), t = Ro(), r = F_();
  function n(a) {
    return function(i, o, s) {
      return s && typeof s != "number" && t(i, o, s) && (o = s = void 0), i = r(i), o === void 0 ? (o = i, i = 0) : o = r(o), s = s === void 0 ? i < o ? 1 : -1 : r(s), e(i, o, s, a);
    };
  }
  return Xu = n, Xu;
}
var Yu, im;
function wE() {
  if (im) return Yu;
  im = 1;
  var e = TE(), t = e();
  return Yu = t, Yu;
}
var OE = wE();
const lo = /* @__PURE__ */ ge(OE);
function qa(e) {
  "@babel/helpers - typeof";
  return qa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, qa(e);
}
function om(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function sm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? om(Object(r), !0).forEach(function(n) {
      z_(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : om(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function z_(e, t, r) {
  return t = PE(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function PE(e) {
  var t = BE(e, "string");
  return qa(t) == "symbol" ? t : t + "";
}
function BE(e, t) {
  if (qa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (qa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var EE = ["Webkit", "Moz", "O", "ms"], CE = function(t, r) {
  var n = t.replace(/(\w)/, function(i) {
    return i.toUpperCase();
  }), a = EE.reduce(function(i, o) {
    return sm(sm({}, i), {}, z_({}, o + n, r));
  }, {});
  return a[t] = r, a;
};
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function co() {
  return co = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, co.apply(this, arguments);
}
function lm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ju(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? lm(Object(r), !0).forEach(function(n) {
      et(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : lm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function NE(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function cm(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, W_(n.key), n);
  }
}
function jE(e, t, r) {
  return t && cm(e.prototype, t), r && cm(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function kE(e, t, r) {
  return t = uo(t), ME(e, K_() ? Reflect.construct(t, r || [], uo(e).constructor) : t.apply(e, r));
}
function ME(e, t) {
  if (t && (_n(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return IE(e);
}
function IE(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function K_() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (K_ = function() {
    return !!e;
  })();
}
function uo(e) {
  return uo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, uo(e);
}
function $E(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && _d(e, t);
}
function _d(e, t) {
  return _d = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, _d(e, t);
}
function et(e, t, r) {
  return t = W_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function W_(e) {
  var t = DE(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function DE(e, t) {
  if (_n(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (_n(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var RE = function(t) {
  var r = t.data, n = t.startIndex, a = t.endIndex, i = t.x, o = t.width, s = t.travellerWidth;
  if (!r || !r.length)
    return {};
  var l = r.length, c = aa().domain(lo(0, l)).range([i, i + o - s]), u = c.domain().map(function(f) {
    return c(f);
  });
  return {
    isTextActive: !1,
    isSlideMoving: !1,
    isTravellerMoving: !1,
    isTravellerFocused: !1,
    startX: c(n),
    endX: c(a),
    scale: c,
    scaleValues: u
  };
}, um = function(t) {
  return t.changedTouches && !!t.changedTouches.length;
}, xn = /* @__PURE__ */ (function(e) {
  function t(r) {
    var n;
    return NE(this, t), n = kE(this, t, [r]), et(n, "handleDrag", function(a) {
      n.leaveTimer && (clearTimeout(n.leaveTimer), n.leaveTimer = null), n.state.isTravellerMoving ? n.handleTravellerMove(a) : n.state.isSlideMoving && n.handleSlideDrag(a);
    }), et(n, "handleTouchMove", function(a) {
      a.changedTouches != null && a.changedTouches.length > 0 && n.handleDrag(a.changedTouches[0]);
    }), et(n, "handleDragEnd", function() {
      n.setState({
        isTravellerMoving: !1,
        isSlideMoving: !1
      }, function() {
        var a = n.props, i = a.endIndex, o = a.onDragEnd, s = a.startIndex;
        o?.({
          endIndex: i,
          startIndex: s
        });
      }), n.detachDragEndListener();
    }), et(n, "handleLeaveWrapper", function() {
      (n.state.isTravellerMoving || n.state.isSlideMoving) && (n.leaveTimer = window.setTimeout(n.handleDragEnd, n.props.leaveTimeOut));
    }), et(n, "handleEnterSlideOrTraveller", function() {
      n.setState({
        isTextActive: !0
      });
    }), et(n, "handleLeaveSlideOrTraveller", function() {
      n.setState({
        isTextActive: !1
      });
    }), et(n, "handleSlideDragStart", function(a) {
      var i = um(a) ? a.changedTouches[0] : a;
      n.setState({
        isTravellerMoving: !1,
        isSlideMoving: !0,
        slideMoveStartX: i.pageX
      }), n.attachDragEndListener();
    }), n.travellerDragStartHandlers = {
      startX: n.handleTravellerDragStart.bind(n, "startX"),
      endX: n.handleTravellerDragStart.bind(n, "endX")
    }, n.state = {}, n;
  }
  return $E(t, e), jE(t, [{
    key: "componentWillUnmount",
    value: function() {
      this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener();
    }
  }, {
    key: "getIndex",
    value: function(n) {
      var a = n.startX, i = n.endX, o = this.state.scaleValues, s = this.props, l = s.gap, c = s.data, u = c.length - 1, f = Math.min(a, i), p = Math.max(a, i), b = t.getIndexInRange(o, f), m = t.getIndexInRange(o, p);
      return {
        startIndex: b - b % l,
        endIndex: m === u ? u : m - m % l
      };
    }
  }, {
    key: "getTextOfTick",
    value: function(n) {
      var a = this.props, i = a.data, o = a.tickFormatter, s = a.dataKey, l = Me(i[n], s, n);
      return Y(o) ? o(l, n) : l;
    }
  }, {
    key: "attachDragEndListener",
    value: function() {
      window.addEventListener("mouseup", this.handleDragEnd, !0), window.addEventListener("touchend", this.handleDragEnd, !0), window.addEventListener("mousemove", this.handleDrag, !0);
    }
  }, {
    key: "detachDragEndListener",
    value: function() {
      window.removeEventListener("mouseup", this.handleDragEnd, !0), window.removeEventListener("touchend", this.handleDragEnd, !0), window.removeEventListener("mousemove", this.handleDrag, !0);
    }
  }, {
    key: "handleSlideDrag",
    value: function(n) {
      var a = this.state, i = a.slideMoveStartX, o = a.startX, s = a.endX, l = this.props, c = l.x, u = l.width, f = l.travellerWidth, p = l.startIndex, b = l.endIndex, m = l.onChange, v = n.pageX - i;
      v > 0 ? v = Math.min(v, c + u - f - s, c + u - f - o) : v < 0 && (v = Math.max(v, c - o, c - s));
      var g = this.getIndex({
        startX: o + v,
        endX: s + v
      });
      (g.startIndex !== p || g.endIndex !== b) && m && m(g), this.setState({
        startX: o + v,
        endX: s + v,
        slideMoveStartX: n.pageX
      });
    }
  }, {
    key: "handleTravellerDragStart",
    value: function(n, a) {
      var i = um(a) ? a.changedTouches[0] : a;
      this.setState({
        isSlideMoving: !1,
        isTravellerMoving: !0,
        movingTravellerId: n,
        brushMoveStartX: i.pageX
      }), this.attachDragEndListener();
    }
  }, {
    key: "handleTravellerMove",
    value: function(n) {
      var a = this.state, i = a.brushMoveStartX, o = a.movingTravellerId, s = a.endX, l = a.startX, c = this.state[o], u = this.props, f = u.x, p = u.width, b = u.travellerWidth, m = u.onChange, v = u.gap, g = u.data, _ = {
        startX: this.state.startX,
        endX: this.state.endX
      }, x = n.pageX - i;
      x > 0 ? x = Math.min(x, f + p - b - c) : x < 0 && (x = Math.max(x, f - c)), _[o] = c + x;
      var A = this.getIndex(_), w = A.startIndex, y = A.endIndex, S = function() {
        var T = g.length - 1;
        return o === "startX" && (s > l ? w % v === 0 : y % v === 0) || s < l && y === T || o === "endX" && (s > l ? y % v === 0 : w % v === 0) || s > l && y === T;
      };
      this.setState(et(et({}, o, c + x), "brushMoveStartX", n.pageX), function() {
        m && S() && m(A);
      });
    }
  }, {
    key: "handleTravellerMoveKeyboard",
    value: function(n, a) {
      var i = this, o = this.state, s = o.scaleValues, l = o.startX, c = o.endX, u = this.state[a], f = s.indexOf(u);
      if (f !== -1) {
        var p = f + n;
        if (!(p === -1 || p >= s.length)) {
          var b = s[p];
          a === "startX" && b >= c || a === "endX" && b <= l || this.setState(et({}, a, b), function() {
            i.props.onChange(i.getIndex({
              startX: i.state.startX,
              endX: i.state.endX
            }));
          });
        }
      }
    }
  }, {
    key: "renderBackground",
    value: function() {
      var n = this.props, a = n.x, i = n.y, o = n.width, s = n.height, l = n.fill, c = n.stroke;
      return /* @__PURE__ */ E.createElement("rect", {
        stroke: c,
        fill: l,
        x: a,
        y: i,
        width: o,
        height: s
      });
    }
  }, {
    key: "renderPanorama",
    value: function() {
      var n = this.props, a = n.x, i = n.y, o = n.width, s = n.height, l = n.data, c = n.children, u = n.padding, f = or.only(c);
      return f ? /* @__PURE__ */ E.cloneElement(f, {
        x: a,
        y: i,
        width: o,
        height: s,
        margin: u,
        compact: !0,
        data: l
      }) : null;
    }
  }, {
    key: "renderTravellerLayer",
    value: function(n, a) {
      var i, o, s = this, l = this.props, c = l.y, u = l.travellerWidth, f = l.height, p = l.traveller, b = l.ariaLabel, m = l.data, v = l.startIndex, g = l.endIndex, _ = Math.max(n, this.props.x), x = Ju(Ju({}, G(this.props, !1)), {}, {
        x: _,
        y: c,
        width: u,
        height: f
      }), A = b || "Min value: ".concat((i = m[v]) === null || i === void 0 ? void 0 : i.name, ", Max value: ").concat((o = m[g]) === null || o === void 0 ? void 0 : o.name);
      return /* @__PURE__ */ E.createElement(se, {
        tabIndex: 0,
        role: "slider",
        "aria-label": A,
        "aria-valuenow": n,
        className: "recharts-brush-traveller",
        onMouseEnter: this.handleEnterSlideOrTraveller,
        onMouseLeave: this.handleLeaveSlideOrTraveller,
        onMouseDown: this.travellerDragStartHandlers[a],
        onTouchStart: this.travellerDragStartHandlers[a],
        onKeyDown: function(y) {
          ["ArrowLeft", "ArrowRight"].includes(y.key) && (y.preventDefault(), y.stopPropagation(), s.handleTravellerMoveKeyboard(y.key === "ArrowRight" ? 1 : -1, a));
        },
        onFocus: function() {
          s.setState({
            isTravellerFocused: !0
          });
        },
        onBlur: function() {
          s.setState({
            isTravellerFocused: !1
          });
        },
        style: {
          cursor: "col-resize"
        }
      }, t.renderTraveller(p, x));
    }
  }, {
    key: "renderSlide",
    value: function(n, a) {
      var i = this.props, o = i.y, s = i.height, l = i.stroke, c = i.travellerWidth, u = Math.min(n, a) + c, f = Math.max(Math.abs(a - n) - c, 0);
      return /* @__PURE__ */ E.createElement("rect", {
        className: "recharts-brush-slide",
        onMouseEnter: this.handleEnterSlideOrTraveller,
        onMouseLeave: this.handleLeaveSlideOrTraveller,
        onMouseDown: this.handleSlideDragStart,
        onTouchStart: this.handleSlideDragStart,
        style: {
          cursor: "move"
        },
        stroke: "none",
        fill: l,
        fillOpacity: 0.2,
        x: u,
        y: o,
        width: f,
        height: s
      });
    }
  }, {
    key: "renderText",
    value: function() {
      var n = this.props, a = n.startIndex, i = n.endIndex, o = n.y, s = n.height, l = n.travellerWidth, c = n.stroke, u = this.state, f = u.startX, p = u.endX, b = 5, m = {
        pointerEvents: "none",
        fill: c
      };
      return /* @__PURE__ */ E.createElement(se, {
        className: "recharts-brush-texts"
      }, /* @__PURE__ */ E.createElement(jr, co({
        textAnchor: "end",
        verticalAnchor: "middle",
        x: Math.min(f, p) - b,
        y: o + s / 2
      }, m), this.getTextOfTick(a)), /* @__PURE__ */ E.createElement(jr, co({
        textAnchor: "start",
        verticalAnchor: "middle",
        x: Math.max(f, p) + l + b,
        y: o + s / 2
      }, m), this.getTextOfTick(i)));
    }
  }, {
    key: "render",
    value: function() {
      var n = this.props, a = n.data, i = n.className, o = n.children, s = n.x, l = n.y, c = n.width, u = n.height, f = n.alwaysShowText, p = this.state, b = p.startX, m = p.endX, v = p.isTextActive, g = p.isSlideMoving, _ = p.isTravellerMoving, x = p.isTravellerFocused;
      if (!a || !a.length || !z(s) || !z(l) || !z(c) || !z(u) || c <= 0 || u <= 0)
        return null;
      var A = ie("recharts-brush", i), w = E.Children.count(o) === 1, y = CE("userSelect", "none");
      return /* @__PURE__ */ E.createElement(se, {
        className: A,
        onMouseLeave: this.handleLeaveWrapper,
        onTouchMove: this.handleTouchMove,
        style: y
      }, this.renderBackground(), w && this.renderPanorama(), this.renderSlide(b, m), this.renderTravellerLayer(b, "startX"), this.renderTravellerLayer(m, "endX"), (v || g || _ || x || f) && this.renderText());
    }
  }], [{
    key: "renderDefaultTraveller",
    value: function(n) {
      var a = n.x, i = n.y, o = n.width, s = n.height, l = n.stroke, c = Math.floor(i + s / 2) - 1;
      return /* @__PURE__ */ E.createElement(E.Fragment, null, /* @__PURE__ */ E.createElement("rect", {
        x: a,
        y: i,
        width: o,
        height: s,
        fill: l,
        stroke: "none"
      }), /* @__PURE__ */ E.createElement("line", {
        x1: a + 1,
        y1: c,
        x2: a + o - 1,
        y2: c,
        fill: "none",
        stroke: "#fff"
      }), /* @__PURE__ */ E.createElement("line", {
        x1: a + 1,
        y1: c + 2,
        x2: a + o - 1,
        y2: c + 2,
        fill: "none",
        stroke: "#fff"
      }));
    }
  }, {
    key: "renderTraveller",
    value: function(n, a) {
      var i;
      return /* @__PURE__ */ E.isValidElement(n) ? i = /* @__PURE__ */ E.cloneElement(n, a) : Y(n) ? i = n(a) : i = t.renderDefaultTraveller(a), i;
    }
  }, {
    key: "getDerivedStateFromProps",
    value: function(n, a) {
      var i = n.data, o = n.width, s = n.x, l = n.travellerWidth, c = n.updateId, u = n.startIndex, f = n.endIndex;
      if (i !== a.prevData || c !== a.prevUpdateId)
        return Ju({
          prevData: i,
          prevTravellerWidth: l,
          prevUpdateId: c,
          prevX: s,
          prevWidth: o
        }, i && i.length ? RE({
          data: i,
          width: o,
          x: s,
          travellerWidth: l,
          startIndex: u,
          endIndex: f
        }) : {
          scale: null,
          scaleValues: null
        });
      if (a.scale && (o !== a.prevWidth || s !== a.prevX || l !== a.prevTravellerWidth)) {
        a.scale.range([s, s + o - l]);
        var p = a.scale.domain().map(function(b) {
          return a.scale(b);
        });
        return {
          prevData: i,
          prevTravellerWidth: l,
          prevUpdateId: c,
          prevX: s,
          prevWidth: o,
          startX: a.scale(n.startIndex),
          endX: a.scale(n.endIndex),
          scaleValues: p
        };
      }
      return null;
    }
  }, {
    key: "getIndexInRange",
    value: function(n, a) {
      for (var i = n.length, o = 0, s = i - 1; s - o > 1; ) {
        var l = Math.floor((o + s) / 2);
        n[l] > a ? s = l : o = l;
      }
      return a >= n[s] ? s : o;
    }
  }]);
})(vt);
et(xn, "displayName", "Brush");
et(xn, "defaultProps", {
  height: 40,
  travellerWidth: 5,
  gap: 1,
  fill: "#fff",
  stroke: "#666",
  padding: {
    top: 1,
    right: 1,
    bottom: 1,
    left: 1
  },
  leaveTimeOut: 1e3,
  alwaysShowText: !1
});
var Zu, fm;
function LE() {
  if (fm) return Zu;
  fm = 1;
  var e = fp();
  function t(r, n) {
    var a;
    return e(r, function(i, o, s) {
      return a = n(i, o, s), !a;
    }), !!a;
  }
  return Zu = t, Zu;
}
var Qu, dm;
function qE() {
  if (dm) return Qu;
  dm = 1;
  var e = qy(), t = Nt(), r = LE(), n = Ze(), a = Ro();
  function i(o, s, l) {
    var c = n(o) ? e : r;
    return l && a(o, s, l) && (s = void 0), c(o, t(s, 3));
  }
  return Qu = i, Qu;
}
var FE = qE();
const zE = /* @__PURE__ */ ge(FE);
var wt = function(t, r) {
  var n = t.alwaysShow, a = t.ifOverflow;
  return n && (a = "extendDomain"), a === r;
}, ef, pm;
function KE() {
  if (pm) return ef;
  pm = 1;
  var e = a3();
  function t(r, n, a) {
    n == "__proto__" && e ? e(r, n, {
      configurable: !0,
      enumerable: !0,
      value: a,
      writable: !0
    }) : r[n] = a;
  }
  return ef = t, ef;
}
var tf, gm;
function WE() {
  if (gm) return tf;
  gm = 1;
  var e = KE(), t = r3(), r = Nt();
  function n(a, i) {
    var o = {};
    return i = r(i, 3), t(a, function(s, l, c) {
      e(o, l, i(s, l, c));
    }), o;
  }
  return tf = n, tf;
}
var UE = WE();
const HE = /* @__PURE__ */ ge(UE);
var rf, hm;
function GE() {
  if (hm) return rf;
  hm = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length; ++n < a; )
      if (!r(t[n], n, t))
        return !1;
    return !0;
  }
  return rf = e, rf;
}
var nf, bm;
function VE() {
  if (bm) return nf;
  bm = 1;
  var e = fp();
  function t(r, n) {
    var a = !0;
    return e(r, function(i, o, s) {
      return a = !!n(i, o, s), a;
    }), a;
  }
  return nf = t, nf;
}
var af, vm;
function XE() {
  if (vm) return af;
  vm = 1;
  var e = GE(), t = VE(), r = Nt(), n = Ze(), a = Ro();
  function i(o, s, l) {
    var c = n(o) ? e : t;
    return l && a(o, s, l) && (s = void 0), c(o, r(s, 3));
  }
  return af = i, af;
}
var YE = XE();
const U_ = /* @__PURE__ */ ge(YE);
var JE = ["x", "y"];
function Fa(e) {
  "@babel/helpers - typeof";
  return Fa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Fa(e);
}
function xd() {
  return xd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, xd.apply(this, arguments);
}
function mm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Zn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? mm(Object(r), !0).forEach(function(n) {
      ZE(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : mm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function ZE(e, t, r) {
  return t = QE(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function QE(e) {
  var t = eC(e, "string");
  return Fa(t) == "symbol" ? t : t + "";
}
function eC(e, t) {
  if (Fa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Fa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function tC(e, t) {
  if (e == null) return {};
  var r = rC(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function rC(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function nC(e, t) {
  var r = e.x, n = e.y, a = tC(e, JE), i = "".concat(r), o = parseInt(i, 10), s = "".concat(n), l = parseInt(s, 10), c = "".concat(t.height || a.height), u = parseInt(c, 10), f = "".concat(t.width || a.width), p = parseInt(f, 10);
  return Zn(Zn(Zn(Zn(Zn({}, t), a), o ? {
    x: o
  } : {}), l ? {
    y: l
  } : {}), {}, {
    height: u,
    width: p,
    name: t.name,
    radius: t.radius
  });
}
function ym(e) {
  return /* @__PURE__ */ E.createElement(R_, xd({
    shapeType: "rectangle",
    propTransformer: nC,
    activeClassName: "recharts-active-bar"
  }, e));
}
var aC = function(t) {
  var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
  return function(n, a) {
    if (typeof t == "number") return t;
    var i = typeof n == "number";
    return i ? t(n, a) : (i || Mr(), r);
  };
}, iC = ["value", "background"], H_;
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
}
function oC(e, t) {
  if (e == null) return {};
  var r = sC(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function sC(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function fo() {
  return fo = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, fo.apply(this, arguments);
}
function _m(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function we(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _m(Object(r), !0).forEach(function(n) {
      ir(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : _m(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function lC(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function xm(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, V_(n.key), n);
  }
}
function cC(e, t, r) {
  return t && xm(e.prototype, t), r && xm(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function uC(e, t, r) {
  return t = po(t), fC(e, G_() ? Reflect.construct(t, r || [], po(e).constructor) : t.apply(e, r));
}
function fC(e, t) {
  if (t && (Sn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return dC(e);
}
function dC(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function G_() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (G_ = function() {
    return !!e;
  })();
}
function po(e) {
  return po = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, po(e);
}
function pC(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Sd(e, t);
}
function Sd(e, t) {
  return Sd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Sd(e, t);
}
function ir(e, t, r) {
  return t = V_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function V_(e) {
  var t = gC(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function gC(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Sn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Ht = /* @__PURE__ */ (function(e) {
  function t() {
    var r;
    lC(this, t);
    for (var n = arguments.length, a = new Array(n), i = 0; i < n; i++)
      a[i] = arguments[i];
    return r = uC(this, t, [].concat(a)), ir(r, "state", {
      isAnimationFinished: !1
    }), ir(r, "id", $n("recharts-bar-")), ir(r, "handleAnimationEnd", function() {
      var o = r.props.onAnimationEnd;
      r.setState({
        isAnimationFinished: !0
      }), o && o();
    }), ir(r, "handleAnimationStart", function() {
      var o = r.props.onAnimationStart;
      r.setState({
        isAnimationFinished: !1
      }), o && o();
    }), r;
  }
  return pC(t, e), cC(t, [{
    key: "renderRectanglesStatically",
    value: function(n) {
      var a = this, i = this.props, o = i.shape, s = i.dataKey, l = i.activeIndex, c = i.activeBar, u = G(this.props, !1);
      return n && n.map(function(f, p) {
        var b = p === l, m = b ? c : o, v = we(we(we({}, u), f), {}, {
          isActive: b,
          option: m,
          index: p,
          dataKey: s,
          onAnimationStart: a.handleAnimationStart,
          onAnimationEnd: a.handleAnimationEnd
        });
        return /* @__PURE__ */ E.createElement(se, fo({
          className: "recharts-bar-rectangle"
        }, Nr(a.props, f, p), {
          // https://github.com/recharts/recharts/issues/5415
          // eslint-disable-next-line react/no-array-index-key
          key: "rectangle-".concat(f?.x, "-").concat(f?.y, "-").concat(f?.value, "-").concat(p)
        }), /* @__PURE__ */ E.createElement(ym, v));
      });
    }
  }, {
    key: "renderRectanglesWithAnimation",
    value: function() {
      var n = this, a = this.props, i = a.data, o = a.layout, s = a.isAnimationActive, l = a.animationBegin, c = a.animationDuration, u = a.animationEasing, f = a.animationId, p = this.state.prevData;
      return /* @__PURE__ */ E.createElement(Et, {
        begin: l,
        duration: c,
        isActive: s,
        easing: u,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: "bar-".concat(f),
        onAnimationEnd: this.handleAnimationEnd,
        onAnimationStart: this.handleAnimationStart
      }, function(b) {
        var m = b.t, v = i.map(function(g, _) {
          var x = p && p[_];
          if (x) {
            var A = Ye(x.x, g.x), w = Ye(x.y, g.y), y = Ye(x.width, g.width), S = Ye(x.height, g.height);
            return we(we({}, g), {}, {
              x: A(m),
              y: w(m),
              width: y(m),
              height: S(m)
            });
          }
          if (o === "horizontal") {
            var O = Ye(0, g.height), T = O(m);
            return we(we({}, g), {}, {
              y: g.y + g.height - T,
              height: T
            });
          }
          var C = Ye(0, g.width), M = C(m);
          return we(we({}, g), {}, {
            width: M
          });
        });
        return /* @__PURE__ */ E.createElement(se, null, n.renderRectanglesStatically(v));
      });
    }
  }, {
    key: "renderRectangles",
    value: function() {
      var n = this.props, a = n.data, i = n.isAnimationActive, o = this.state.prevData;
      return i && a && a.length && (!o || !gn(o, a)) ? this.renderRectanglesWithAnimation() : this.renderRectanglesStatically(a);
    }
  }, {
    key: "renderBackground",
    value: function() {
      var n = this, a = this.props, i = a.data, o = a.dataKey, s = a.activeIndex, l = G(this.props.background, !1);
      return i.map(function(c, u) {
        c.value;
        var f = c.background, p = oC(c, iC);
        if (!f)
          return null;
        var b = we(we(we(we(we({}, p), {}, {
          fill: "#eee"
        }, f), l), Nr(n.props, c, u)), {}, {
          onAnimationStart: n.handleAnimationStart,
          onAnimationEnd: n.handleAnimationEnd,
          dataKey: o,
          index: u,
          className: "recharts-bar-background-rectangle"
        });
        return /* @__PURE__ */ E.createElement(ym, fo({
          key: "background-bar-".concat(u),
          option: n.props.background,
          isActive: u === s
        }, b));
      });
    }
  }, {
    key: "renderErrorBar",
    value: function(n, a) {
      if (this.props.isAnimationActive && !this.state.isAnimationFinished)
        return null;
      var i = this.props, o = i.data, s = i.xAxis, l = i.yAxis, c = i.layout, u = i.children, f = ct(u, Xo);
      if (!f)
        return null;
      var p = c === "vertical" ? o[0].height / 2 : o[0].width / 2, b = function(g, _) {
        var x = Array.isArray(g.value) ? g.value[1] : g.value;
        return {
          x: g.x,
          y: g.y,
          value: x,
          errorVal: Me(g, _)
        };
      }, m = {
        clipPath: n ? "url(#clipPath-".concat(a, ")") : null
      };
      return /* @__PURE__ */ E.createElement(se, m, f.map(function(v) {
        return /* @__PURE__ */ E.cloneElement(v, {
          key: "error-bar-".concat(a, "-").concat(v.props.dataKey),
          data: o,
          xAxis: s,
          yAxis: l,
          layout: c,
          offset: p,
          dataPointFormatter: b
        });
      }));
    }
  }, {
    key: "render",
    value: function() {
      var n = this.props, a = n.hide, i = n.data, o = n.className, s = n.xAxis, l = n.yAxis, c = n.left, u = n.top, f = n.width, p = n.height, b = n.isAnimationActive, m = n.background, v = n.id;
      if (a || !i || !i.length)
        return null;
      var g = this.state.isAnimationFinished, _ = ie("recharts-bar", o), x = s && s.allowDataOverflow, A = l && l.allowDataOverflow, w = x || A, y = re(v) ? this.id : v;
      return /* @__PURE__ */ E.createElement(se, {
        className: _
      }, x || A ? /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("clipPath", {
        id: "clipPath-".concat(y)
      }, /* @__PURE__ */ E.createElement("rect", {
        x: x ? c : c - f / 2,
        y: A ? u : u - p / 2,
        width: x ? f : f * 2,
        height: A ? p : p * 2
      }))) : null, /* @__PURE__ */ E.createElement(se, {
        className: "recharts-bar-rectangles",
        clipPath: w ? "url(#clipPath-".concat(y, ")") : null
      }, m ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(w, y), (!b || g) && qt.renderCallByParent(this.props, i));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function(n, a) {
      return n.animationId !== a.prevAnimationId ? {
        prevAnimationId: n.animationId,
        curData: n.data,
        prevData: a.curData
      } : n.data !== a.curData ? {
        curData: n.data
      } : null;
    }
  }]);
})(vt);
H_ = Ht;
ir(Ht, "displayName", "Bar");
ir(Ht, "defaultProps", {
  xAxisId: 0,
  yAxisId: 0,
  legendType: "rect",
  minPointSize: 0,
  hide: !1,
  data: [],
  layout: "vertical",
  activeBar: !1,
  isAnimationActive: !Lr.isSsr,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease"
});
ir(Ht, "getComposedData", function(e) {
  var t = e.props, r = e.item, n = e.barPosition, a = e.bandSize, i = e.xAxis, o = e.yAxis, s = e.xAxisTicks, l = e.yAxisTicks, c = e.stackedData, u = e.dataStartIndex, f = e.displayedData, p = e.offset, b = zw(n, r);
  if (!b)
    return null;
  var m = t.layout, v = r.type.defaultProps, g = v !== void 0 ? we(we({}, v), r.props) : r.props, _ = g.dataKey, x = g.children, A = g.minPointSize, w = m === "horizontal" ? o : i, y = c ? w.scale.domain() : null, S = Xw({
    numericAxis: w
  }), O = ct(x, Za), T = f.map(function(C, M) {
    var B, N, j, $, I, R;
    c ? B = Kw(c[u + M], y) : (B = Me(C, _), Array.isArray(B) || (B = [S, B]));
    var q = aC(A, H_.defaultProps.minPointSize)(B[1], M);
    if (m === "horizontal") {
      var k, L = [o.scale(B[0]), o.scale(B[1])], H = L[0], X = L[1];
      N = Hb({
        axis: i,
        ticks: s,
        bandSize: a,
        offset: b.offset,
        entry: C,
        index: M
      }), j = (k = X ?? H) !== null && k !== void 0 ? k : void 0, $ = b.size;
      var W = H - X;
      if (I = Number.isNaN(W) ? 0 : W, R = {
        x: N,
        y: o.y,
        width: $,
        height: o.height
      }, Math.abs(q) > 0 && Math.abs(I) < Math.abs(q)) {
        var J = Ue(I || q) * (Math.abs(q) - Math.abs(I));
        j -= J, I += J;
      }
    } else {
      var ye = [i.scale(B[0]), i.scale(B[1])], Te = ye[0], Qe = ye[1];
      if (N = Te, j = Hb({
        axis: o,
        ticks: l,
        bandSize: a,
        offset: b.offset,
        entry: C,
        index: M
      }), $ = Qe - Te, I = b.size, R = {
        x: i.x,
        y: j,
        width: i.width,
        height: I
      }, Math.abs(q) > 0 && Math.abs($) < Math.abs(q)) {
        var gr = Ue($ || q) * (Math.abs(q) - Math.abs($));
        $ += gr;
      }
    }
    return we(we(we({}, C), {}, {
      x: N,
      y: j,
      width: $,
      height: I,
      value: c ? B : B[1],
      payload: C,
      background: R
    }, O && O[M] && O[M].props), {}, {
      tooltipPayload: [__(r, C)],
      tooltipPosition: {
        x: N + $ / 2,
        y: j + I / 2
      }
    });
  });
  return we({
    data: T,
    layout: m
  }, p);
});
function za(e) {
  "@babel/helpers - typeof";
  return za = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, za(e);
}
function hC(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Sm(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, X_(n.key), n);
  }
}
function bC(e, t, r) {
  return t && Sm(e.prototype, t), r && Sm(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Am(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function pt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Am(Object(r), !0).forEach(function(n) {
      ns(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Am(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function ns(e, t, r) {
  return t = X_(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function X_(e) {
  var t = vC(e, "string");
  return za(t) == "symbol" ? t : t + "";
}
function vC(e, t) {
  if (za(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (za(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Y_ = function(t, r, n, a, i) {
  var o = t.width, s = t.height, l = t.layout, c = t.children, u = Object.keys(r), f = {
    left: n.left,
    leftMirror: n.left,
    right: o - n.right,
    rightMirror: o - n.right,
    top: n.top,
    topMirror: n.top,
    bottom: s - n.bottom,
    bottomMirror: s - n.bottom
  }, p = !!tt(c, Ht);
  return u.reduce(function(b, m) {
    var v = r[m], g = v.orientation, _ = v.domain, x = v.padding, A = x === void 0 ? {} : x, w = v.mirror, y = v.reversed, S = "".concat(g).concat(w ? "Mirror" : ""), O, T, C, M, B;
    if (v.type === "number" && (v.padding === "gap" || v.padding === "no-gap")) {
      var N = _[1] - _[0], j = 1 / 0, $ = v.categoricalDomain.sort();
      if ($.forEach(function(ye, Te) {
        Te > 0 && (j = Math.min((ye || 0) - ($[Te - 1] || 0), j));
      }), Number.isFinite(j)) {
        var I = j / N, R = v.layout === "vertical" ? n.height : n.width;
        if (v.padding === "gap" && (O = I * R / 2), v.padding === "no-gap") {
          var q = He(t.barCategoryGap, I * R), k = I * R / 2;
          O = k - q - (k - q) / R * q;
        }
      }
    }
    a === "xAxis" ? T = [n.left + (A.left || 0) + (O || 0), n.left + n.width - (A.right || 0) - (O || 0)] : a === "yAxis" ? T = l === "horizontal" ? [n.top + n.height - (A.bottom || 0), n.top + (A.top || 0)] : [n.top + (A.top || 0) + (O || 0), n.top + n.height - (A.bottom || 0) - (O || 0)] : T = v.range, y && (T = [T[1], T[0]]);
    var L = b_(v, i, p), H = L.scale, X = L.realScaleType;
    H.domain(_).range(T), v_(H);
    var W = m_(H, pt(pt({}, v), {}, {
      realScaleType: X
    }));
    a === "xAxis" ? (B = g === "top" && !w || g === "bottom" && w, C = n.left, M = f[S] - B * v.height) : a === "yAxis" && (B = g === "left" && !w || g === "right" && w, C = f[S] - B * v.width, M = n.top);
    var J = pt(pt(pt({}, v), W), {}, {
      realScaleType: X,
      x: C,
      y: M,
      scale: H,
      width: a === "xAxis" ? n.width : v.width,
      height: a === "yAxis" ? n.height : v.height
    });
    return J.bandSize = Yi(J, W), !v.hide && a === "xAxis" ? f[S] += (B ? -1 : 1) * J.height : v.hide || (f[S] += (B ? -1 : 1) * J.width), pt(pt({}, b), {}, ns({}, m, J));
  }, {});
}, J_ = function(t, r) {
  var n = t.x, a = t.y, i = r.x, o = r.y;
  return {
    x: Math.min(n, i),
    y: Math.min(a, o),
    width: Math.abs(i - n),
    height: Math.abs(o - a)
  };
}, mC = function(t) {
  var r = t.x1, n = t.y1, a = t.x2, i = t.y2;
  return J_({
    x: r,
    y: n
  }, {
    x: a,
    y: i
  });
}, Z_ = /* @__PURE__ */ (function() {
  function e(t) {
    hC(this, e), this.scale = t;
  }
  return bC(e, [{
    key: "domain",
    get: function() {
      return this.scale.domain;
    }
  }, {
    key: "range",
    get: function() {
      return this.scale.range;
    }
  }, {
    key: "rangeMin",
    get: function() {
      return this.range()[0];
    }
  }, {
    key: "rangeMax",
    get: function() {
      return this.range()[1];
    }
  }, {
    key: "bandwidth",
    get: function() {
      return this.scale.bandwidth;
    }
  }, {
    key: "apply",
    value: function(r) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = n.bandAware, i = n.position;
      if (r !== void 0) {
        if (i)
          switch (i) {
            case "start":
              return this.scale(r);
            case "middle": {
              var o = this.bandwidth ? this.bandwidth() / 2 : 0;
              return this.scale(r) + o;
            }
            case "end": {
              var s = this.bandwidth ? this.bandwidth() : 0;
              return this.scale(r) + s;
            }
            default:
              return this.scale(r);
          }
        if (a) {
          var l = this.bandwidth ? this.bandwidth() / 2 : 0;
          return this.scale(r) + l;
        }
        return this.scale(r);
      }
    }
  }, {
    key: "isInRange",
    value: function(r) {
      var n = this.range(), a = n[0], i = n[n.length - 1];
      return a <= i ? r >= a && r <= i : r >= i && r <= a;
    }
  }], [{
    key: "create",
    value: function(r) {
      return new e(r);
    }
  }]);
})();
ns(Z_, "EPS", 1e-4);
var qp = function(t) {
  var r = Object.keys(t).reduce(function(n, a) {
    return pt(pt({}, n), {}, ns({}, a, Z_.create(t[a])));
  }, {});
  return pt(pt({}, r), {}, {
    apply: function(a) {
      var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, o = i.bandAware, s = i.position;
      return HE(a, function(l, c) {
        return r[c].apply(l, {
          bandAware: o,
          position: s
        });
      });
    },
    isInRange: function(a) {
      return U_(a, function(i, o) {
        return r[o].isInRange(i);
      });
    }
  });
};
function yC(e) {
  return (e % 180 + 180) % 180;
}
var _C = function(t) {
  var r = t.width, n = t.height, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, i = yC(a), o = i * Math.PI / 180, s = Math.atan(n / r), l = o > s && o < Math.PI - s ? n / Math.sin(o) : r / Math.cos(o);
  return Math.abs(l);
}, of, Tm;
function xC() {
  if (Tm) return of;
  Tm = 1;
  var e = Nt(), t = Ja(), r = $o();
  function n(a) {
    return function(i, o, s) {
      var l = Object(i);
      if (!t(i)) {
        var c = e(o, 3);
        i = r(i), o = function(f) {
          return c(l[f], f, l);
        };
      }
      var u = a(i, o, s);
      return u > -1 ? l[c ? i[u] : u] : void 0;
    };
  }
  return of = n, of;
}
var sf, wm;
function SC() {
  if (wm) return sf;
  wm = 1;
  var e = F_();
  function t(r) {
    var n = e(r), a = n % 1;
    return n === n ? a ? n - a : n : 0;
  }
  return sf = t, sf;
}
var lf, Om;
function AC() {
  if (Om) return lf;
  Om = 1;
  var e = Jy(), t = Nt(), r = SC(), n = Math.max;
  function a(i, o, s) {
    var l = i == null ? 0 : i.length;
    if (!l)
      return -1;
    var c = s == null ? 0 : r(s);
    return c < 0 && (c = n(l + c, 0)), e(i, t(o, 3), c);
  }
  return lf = a, lf;
}
var cf, Pm;
function TC() {
  if (Pm) return cf;
  Pm = 1;
  var e = xC(), t = AC(), r = e(t);
  return cf = r, cf;
}
var wC = TC();
const OC = /* @__PURE__ */ ge(wC);
var PC = py();
const BC = /* @__PURE__ */ ge(PC);
var EC = BC(function(e) {
  return {
    x: e.left,
    y: e.top,
    width: e.width,
    height: e.height
  };
}, function(e) {
  return ["l", e.left, "t", e.top, "w", e.width, "h", e.height].join("");
}), Fp = /* @__PURE__ */ Dr(void 0), zp = /* @__PURE__ */ Dr(void 0), Q_ = /* @__PURE__ */ Dr(void 0), e8 = /* @__PURE__ */ Dr({}), t8 = /* @__PURE__ */ Dr(void 0), r8 = /* @__PURE__ */ Dr(0), n8 = /* @__PURE__ */ Dr(0), Bm = function(t) {
  var r = t.state, n = r.xAxisMap, a = r.yAxisMap, i = r.offset, o = t.clipPathId, s = t.children, l = t.width, c = t.height, u = EC(i);
  return /* @__PURE__ */ E.createElement(Fp.Provider, {
    value: n
  }, /* @__PURE__ */ E.createElement(zp.Provider, {
    value: a
  }, /* @__PURE__ */ E.createElement(e8.Provider, {
    value: i
  }, /* @__PURE__ */ E.createElement(Q_.Provider, {
    value: u
  }, /* @__PURE__ */ E.createElement(t8.Provider, {
    value: o
  }, /* @__PURE__ */ E.createElement(r8.Provider, {
    value: c
  }, /* @__PURE__ */ E.createElement(n8.Provider, {
    value: l
  }, s)))))));
}, CC = function() {
  return Xt(t8);
}, a8 = function(t) {
  var r = Xt(Fp);
  r == null && Mr();
  var n = r[t];
  return n == null && Mr(), n;
}, NC = function() {
  var t = Xt(Fp);
  return nr(t);
}, jC = function() {
  var t = Xt(zp), r = OC(t, function(n) {
    return U_(n.domain, Number.isFinite);
  });
  return r || nr(t);
}, i8 = function(t) {
  var r = Xt(zp);
  r == null && Mr();
  var n = r[t];
  return n == null && Mr(), n;
}, kC = function() {
  var t = Xt(Q_);
  return t;
}, MC = function() {
  return Xt(e8);
}, Kp = function() {
  return Xt(n8);
}, Wp = function() {
  return Xt(r8);
};
function An(e) {
  "@babel/helpers - typeof";
  return An = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, An(e);
}
function IC(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function $C(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, s8(n.key), n);
  }
}
function DC(e, t, r) {
  return t && $C(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function RC(e, t, r) {
  return t = go(t), LC(e, o8() ? Reflect.construct(t, r || [], go(e).constructor) : t.apply(e, r));
}
function LC(e, t) {
  if (t && (An(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return qC(e);
}
function qC(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function o8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (o8 = function() {
    return !!e;
  })();
}
function go(e) {
  return go = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, go(e);
}
function FC(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Ad(e, t);
}
function Ad(e, t) {
  return Ad = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Ad(e, t);
}
function Em(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Cm(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Em(Object(r), !0).forEach(function(n) {
      Up(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Em(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Up(e, t, r) {
  return t = s8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function s8(e) {
  var t = zC(e, "string");
  return An(t) == "symbol" ? t : t + "";
}
function zC(e, t) {
  if (An(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (An(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function KC(e, t) {
  return GC(e) || HC(e, t) || UC(e, t) || WC();
}
function WC() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function UC(e, t) {
  if (e) {
    if (typeof e == "string") return Nm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Nm(e, t);
  }
}
function Nm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function HC(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function GC(e) {
  if (Array.isArray(e)) return e;
}
function Td() {
  return Td = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Td.apply(this, arguments);
}
var VC = function(t, r) {
  var n;
  return /* @__PURE__ */ E.isValidElement(t) ? n = /* @__PURE__ */ E.cloneElement(t, r) : Y(t) ? n = t(r) : n = /* @__PURE__ */ E.createElement("line", Td({}, r, {
    className: "recharts-reference-line-line"
  })), n;
}, XC = function(t, r, n, a, i, o, s, l, c) {
  var u = i.x, f = i.y, p = i.width, b = i.height;
  if (n) {
    var m = c.y, v = t.y.apply(m, {
      position: o
    });
    if (wt(c, "discard") && !t.y.isInRange(v))
      return null;
    var g = [{
      x: u + p,
      y: v
    }, {
      x: u,
      y: v
    }];
    return l === "left" ? g.reverse() : g;
  }
  if (r) {
    var _ = c.x, x = t.x.apply(_, {
      position: o
    });
    if (wt(c, "discard") && !t.x.isInRange(x))
      return null;
    var A = [{
      x,
      y: f + b
    }, {
      x,
      y: f
    }];
    return s === "top" ? A.reverse() : A;
  }
  if (a) {
    var w = c.segment, y = w.map(function(S) {
      return t.apply(S, {
        position: o
      });
    });
    return wt(c, "discard") && zE(y, function(S) {
      return !t.isInRange(S);
    }) ? null : y;
  }
  return null;
};
function YC(e) {
  var t = e.x, r = e.y, n = e.segment, a = e.xAxisId, i = e.yAxisId, o = e.shape, s = e.className, l = e.alwaysShow, c = CC(), u = a8(a), f = i8(i), p = kC();
  if (!c || !p)
    return null;
  bt(l === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
  var b = qp({
    x: u.scale,
    y: f.scale
  }), m = Ie(t), v = Ie(r), g = n && n.length === 2, _ = XC(b, m, v, g, p, e.position, u.orientation, f.orientation, e);
  if (!_)
    return null;
  var x = KC(_, 2), A = x[0], w = A.x, y = A.y, S = x[1], O = S.x, T = S.y, C = wt(e, "hidden") ? "url(#".concat(c, ")") : void 0, M = Cm(Cm({
    clipPath: C
  }, G(e, !0)), {}, {
    x1: w,
    y1: y,
    x2: O,
    y2: T
  });
  return /* @__PURE__ */ E.createElement(se, {
    className: ie("recharts-reference-line", s)
  }, VC(o, M), Re.renderCallByParent(e, mC({
    x1: w,
    y1: y,
    x2: O,
    y2: T
  })));
}
var Hp = /* @__PURE__ */ (function(e) {
  function t() {
    return IC(this, t), RC(this, t, arguments);
  }
  return FC(t, e), DC(t, [{
    key: "render",
    value: function() {
      return /* @__PURE__ */ E.createElement(YC, this.props);
    }
  }]);
})(E.Component);
Up(Hp, "displayName", "ReferenceLine");
Up(Hp, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  fill: "none",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1,
  position: "middle"
});
function wd() {
  return wd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, wd.apply(this, arguments);
}
function Tn(e) {
  "@babel/helpers - typeof";
  return Tn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Tn(e);
}
function jm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function km(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? jm(Object(r), !0).forEach(function(n) {
      as(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : jm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function JC(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function ZC(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, c8(n.key), n);
  }
}
function QC(e, t, r) {
  return t && ZC(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function eN(e, t, r) {
  return t = ho(t), tN(e, l8() ? Reflect.construct(t, r || [], ho(e).constructor) : t.apply(e, r));
}
function tN(e, t) {
  if (t && (Tn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return rN(e);
}
function rN(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function l8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (l8 = function() {
    return !!e;
  })();
}
function ho(e) {
  return ho = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, ho(e);
}
function nN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Od(e, t);
}
function Od(e, t) {
  return Od = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Od(e, t);
}
function as(e, t, r) {
  return t = c8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function c8(e) {
  var t = aN(e, "string");
  return Tn(t) == "symbol" ? t : t + "";
}
function aN(e, t) {
  if (Tn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Tn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var iN = function(t) {
  var r = t.x, n = t.y, a = t.xAxis, i = t.yAxis, o = qp({
    x: a.scale,
    y: i.scale
  }), s = o.apply({
    x: r,
    y: n
  }, {
    bandAware: !0
  });
  return wt(t, "discard") && !o.isInRange(s) ? null : s;
}, is = /* @__PURE__ */ (function(e) {
  function t() {
    return JC(this, t), eN(this, t, arguments);
  }
  return nN(t, e), QC(t, [{
    key: "render",
    value: function() {
      var n = this.props, a = n.x, i = n.y, o = n.r, s = n.alwaysShow, l = n.clipPathId, c = Ie(a), u = Ie(i);
      if (bt(s === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !c || !u)
        return null;
      var f = iN(this.props);
      if (!f)
        return null;
      var p = f.x, b = f.y, m = this.props, v = m.shape, g = m.className, _ = wt(this.props, "hidden") ? "url(#".concat(l, ")") : void 0, x = km(km({
        clipPath: _
      }, G(this.props, !0)), {}, {
        cx: p,
        cy: b
      });
      return /* @__PURE__ */ E.createElement(se, {
        className: ie("recharts-reference-dot", g)
      }, t.renderDot(v, x), Re.renderCallByParent(this.props, {
        x: p - o,
        y: b - o,
        width: 2 * o,
        height: 2 * o
      }));
    }
  }]);
})(E.Component);
as(is, "displayName", "ReferenceDot");
as(is, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#fff",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1
});
as(is, "renderDot", function(e, t) {
  var r;
  return /* @__PURE__ */ E.isValidElement(e) ? r = /* @__PURE__ */ E.cloneElement(e, t) : Y(e) ? r = e(t) : r = /* @__PURE__ */ E.createElement(Yo, wd({}, t, {
    cx: t.cx,
    cy: t.cy,
    className: "recharts-reference-dot-dot"
  })), r;
});
function Pd() {
  return Pd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Pd.apply(this, arguments);
}
function wn(e) {
  "@babel/helpers - typeof";
  return wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wn(e);
}
function Mm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Im(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Mm(Object(r), !0).forEach(function(n) {
      os(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Mm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function oN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function sN(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, f8(n.key), n);
  }
}
function lN(e, t, r) {
  return t && sN(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function cN(e, t, r) {
  return t = bo(t), uN(e, u8() ? Reflect.construct(t, r || [], bo(e).constructor) : t.apply(e, r));
}
function uN(e, t) {
  if (t && (wn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return fN(e);
}
function fN(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function u8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (u8 = function() {
    return !!e;
  })();
}
function bo(e) {
  return bo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, bo(e);
}
function dN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Bd(e, t);
}
function Bd(e, t) {
  return Bd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Bd(e, t);
}
function os(e, t, r) {
  return t = f8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function f8(e) {
  var t = pN(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function pN(e, t) {
  if (wn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (wn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var gN = function(t, r, n, a, i) {
  var o = i.x1, s = i.x2, l = i.y1, c = i.y2, u = i.xAxis, f = i.yAxis;
  if (!u || !f) return null;
  var p = qp({
    x: u.scale,
    y: f.scale
  }), b = {
    x: t ? p.x.apply(o, {
      position: "start"
    }) : p.x.rangeMin,
    y: n ? p.y.apply(l, {
      position: "start"
    }) : p.y.rangeMin
  }, m = {
    x: r ? p.x.apply(s, {
      position: "end"
    }) : p.x.rangeMax,
    y: a ? p.y.apply(c, {
      position: "end"
    }) : p.y.rangeMax
  };
  return wt(i, "discard") && (!p.isInRange(b) || !p.isInRange(m)) ? null : J_(b, m);
}, ss = /* @__PURE__ */ (function(e) {
  function t() {
    return oN(this, t), cN(this, t, arguments);
  }
  return dN(t, e), lN(t, [{
    key: "render",
    value: function() {
      var n = this.props, a = n.x1, i = n.x2, o = n.y1, s = n.y2, l = n.className, c = n.alwaysShow, u = n.clipPathId;
      bt(c === void 0, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var f = Ie(a), p = Ie(i), b = Ie(o), m = Ie(s), v = this.props.shape;
      if (!f && !p && !b && !m && !v)
        return null;
      var g = gN(f, p, b, m, this.props);
      if (!g && !v)
        return null;
      var _ = wt(this.props, "hidden") ? "url(#".concat(u, ")") : void 0;
      return /* @__PURE__ */ E.createElement(se, {
        className: ie("recharts-reference-area", l)
      }, t.renderRect(v, Im(Im({
        clipPath: _
      }, G(this.props, !0)), g)), Re.renderCallByParent(this.props, g));
    }
  }]);
})(E.Component);
os(ss, "displayName", "ReferenceArea");
os(ss, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#ccc",
  fillOpacity: 0.5,
  stroke: "none",
  strokeWidth: 1
});
os(ss, "renderRect", function(e, t) {
  var r;
  return /* @__PURE__ */ E.isValidElement(e) ? r = /* @__PURE__ */ E.cloneElement(e, t) : Y(e) ? r = e(t) : r = /* @__PURE__ */ E.createElement(Lp, Pd({}, t, {
    className: "recharts-reference-area-rect"
  })), r;
});
function d8(e, t, r) {
  if (t < 1)
    return [];
  if (t === 1 && r === void 0)
    return e;
  for (var n = [], a = 0; a < e.length; a += t)
    n.push(e[a]);
  return n;
}
function hN(e, t, r) {
  var n = {
    width: e.width + t.width,
    height: e.height + t.height
  };
  return _C(n, r);
}
function bN(e, t, r) {
  var n = r === "width", a = e.x, i = e.y, o = e.width, s = e.height;
  return t === 1 ? {
    start: n ? a : i,
    end: n ? a + o : i + s
  } : {
    start: n ? a + o : i + s,
    end: n ? a : i
  };
}
function vo(e, t, r, n, a) {
  if (e * t < e * n || e * t > e * a)
    return !1;
  var i = r();
  return e * (t - e * i / 2 - n) >= 0 && e * (t + e * i / 2 - a) <= 0;
}
function vN(e, t) {
  return d8(e, t + 1);
}
function mN(e, t, r, n, a) {
  for (var i = (n || []).slice(), o = t.start, s = t.end, l = 0, c = 1, u = o, f = function() {
    var m = n?.[l];
    if (m === void 0)
      return {
        v: d8(n, c)
      };
    var v = l, g, _ = function() {
      return g === void 0 && (g = r(m, v)), g;
    }, x = m.coordinate, A = l === 0 || vo(e, x, _, u, s);
    A || (l = 0, u = o, c += 1), A && (u = x + e * (_() / 2 + a), l += c);
  }, p; c <= i.length; )
    if (p = f(), p) return p.v;
  return [];
}
function Ka(e) {
  "@babel/helpers - typeof";
  return Ka = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ka(e);
}
function $m(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $m(Object(r), !0).forEach(function(n) {
      yN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : $m(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function yN(e, t, r) {
  return t = _N(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function _N(e) {
  var t = xN(e, "string");
  return Ka(t) == "symbol" ? t : t + "";
}
function xN(e, t) {
  if (Ka(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ka(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function SN(e, t, r, n, a) {
  for (var i = (n || []).slice(), o = i.length, s = t.start, l = t.end, c = function(p) {
    var b = i[p], m, v = function() {
      return m === void 0 && (m = r(b, p)), m;
    };
    if (p === o - 1) {
      var g = e * (b.coordinate + e * v() / 2 - l);
      i[p] = b = Fe(Fe({}, b), {}, {
        tickCoord: g > 0 ? b.coordinate - g * e : b.coordinate
      });
    } else
      i[p] = b = Fe(Fe({}, b), {}, {
        tickCoord: b.coordinate
      });
    var _ = vo(e, b.tickCoord, v, s, l);
    _ && (l = b.tickCoord - e * (v() / 2 + a), i[p] = Fe(Fe({}, b), {}, {
      isShow: !0
    }));
  }, u = o - 1; u >= 0; u--)
    c(u);
  return i;
}
function AN(e, t, r, n, a, i) {
  var o = (n || []).slice(), s = o.length, l = t.start, c = t.end;
  if (i) {
    var u = n[s - 1], f = r(u, s - 1), p = e * (u.coordinate + e * f / 2 - c);
    o[s - 1] = u = Fe(Fe({}, u), {}, {
      tickCoord: p > 0 ? u.coordinate - p * e : u.coordinate
    });
    var b = vo(e, u.tickCoord, function() {
      return f;
    }, l, c);
    b && (c = u.tickCoord - e * (f / 2 + a), o[s - 1] = Fe(Fe({}, u), {}, {
      isShow: !0
    }));
  }
  for (var m = i ? s - 1 : s, v = function(x) {
    var A = o[x], w, y = function() {
      return w === void 0 && (w = r(A, x)), w;
    };
    if (x === 0) {
      var S = e * (A.coordinate - e * y() / 2 - l);
      o[x] = A = Fe(Fe({}, A), {}, {
        tickCoord: S < 0 ? A.coordinate - S * e : A.coordinate
      });
    } else
      o[x] = A = Fe(Fe({}, A), {}, {
        tickCoord: A.coordinate
      });
    var O = vo(e, A.tickCoord, y, l, c);
    O && (l = A.tickCoord + e * (y() / 2 + a), o[x] = Fe(Fe({}, A), {}, {
      isShow: !0
    }));
  }, g = 0; g < m; g++)
    v(g);
  return o;
}
function Gp(e, t, r) {
  var n = e.tick, a = e.ticks, i = e.viewBox, o = e.minTickGap, s = e.orientation, l = e.interval, c = e.tickFormatter, u = e.unit, f = e.angle;
  if (!a || !a.length || !n)
    return [];
  if (z(l) || Lr.isSsr)
    return vN(a, typeof l == "number" && z(l) ? l : 0);
  var p = [], b = s === "top" || s === "bottom" ? "width" : "height", m = u && b === "width" ? na(u, {
    fontSize: t,
    letterSpacing: r
  }) : {
    width: 0,
    height: 0
  }, v = function(A, w) {
    var y = Y(c) ? c(A.value, w) : A.value;
    return b === "width" ? hN(na(y, {
      fontSize: t,
      letterSpacing: r
    }), m, f) : na(y, {
      fontSize: t,
      letterSpacing: r
    })[b];
  }, g = a.length >= 2 ? Ue(a[1].coordinate - a[0].coordinate) : 1, _ = bN(i, g, b);
  return l === "equidistantPreserveStart" ? mN(g, _, v, a, o) : (l === "preserveStart" || l === "preserveStartEnd" ? p = AN(g, _, v, a, o, l === "preserveStartEnd") : p = SN(g, _, v, a, o), p.filter(function(x) {
    return x.isShow;
  }));
}
var TN = ["viewBox"], wN = ["viewBox"], ON = ["ticks"];
function On(e) {
  "@babel/helpers - typeof";
  return On = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, On(e);
}
function Jr() {
  return Jr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Jr.apply(this, arguments);
}
function Dm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ke(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Dm(Object(r), !0).forEach(function(n) {
      Vp(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Dm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function uf(e, t) {
  if (e == null) return {};
  var r = PN(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function PN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function BN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Rm(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, g8(n.key), n);
  }
}
function EN(e, t, r) {
  return t && Rm(e.prototype, t), r && Rm(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function CN(e, t, r) {
  return t = mo(t), NN(e, p8() ? Reflect.construct(t, r || [], mo(e).constructor) : t.apply(e, r));
}
function NN(e, t) {
  if (t && (On(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return jN(e);
}
function jN(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function p8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (p8 = function() {
    return !!e;
  })();
}
function mo(e) {
  return mo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, mo(e);
}
function kN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Ed(e, t);
}
function Ed(e, t) {
  return Ed = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Ed(e, t);
}
function Vp(e, t, r) {
  return t = g8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function g8(e) {
  var t = MN(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function MN(e, t) {
  if (On(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (On(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Fn = /* @__PURE__ */ (function(e) {
  function t(r) {
    var n;
    return BN(this, t), n = CN(this, t, [r]), n.state = {
      fontSize: "",
      letterSpacing: ""
    }, n;
  }
  return kN(t, e), EN(t, [{
    key: "shouldComponentUpdate",
    value: function(n, a) {
      var i = n.viewBox, o = uf(n, TN), s = this.props, l = s.viewBox, c = uf(s, wN);
      return !en(i, l) || !en(o, c) || !en(a, this.state);
    }
  }, {
    key: "componentDidMount",
    value: function() {
      var n = this.layerReference;
      if (n) {
        var a = n.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
        a && this.setState({
          fontSize: window.getComputedStyle(a).fontSize,
          letterSpacing: window.getComputedStyle(a).letterSpacing
        });
      }
    }
    /**
     * Calculate the coordinates of endpoints in ticks
     * @param  {Object} data The data of a simple tick
     * @return {Object} (x1, y1): The coordinate of endpoint close to tick text
     *  (x2, y2): The coordinate of endpoint close to axis
     */
  }, {
    key: "getTickLineCoord",
    value: function(n) {
      var a = this.props, i = a.x, o = a.y, s = a.width, l = a.height, c = a.orientation, u = a.tickSize, f = a.mirror, p = a.tickMargin, b, m, v, g, _, x, A = f ? -1 : 1, w = n.tickSize || u, y = z(n.tickCoord) ? n.tickCoord : n.coordinate;
      switch (c) {
        case "top":
          b = m = n.coordinate, g = o + +!f * l, v = g - A * w, x = v - A * p, _ = y;
          break;
        case "left":
          v = g = n.coordinate, m = i + +!f * s, b = m - A * w, _ = b - A * p, x = y;
          break;
        case "right":
          v = g = n.coordinate, m = i + +f * s, b = m + A * w, _ = b + A * p, x = y;
          break;
        default:
          b = m = n.coordinate, g = o + +f * l, v = g + A * w, x = v + A * p, _ = y;
          break;
      }
      return {
        line: {
          x1: b,
          y1: v,
          x2: m,
          y2: g
        },
        tick: {
          x: _,
          y: x
        }
      };
    }
  }, {
    key: "getTickTextAnchor",
    value: function() {
      var n = this.props, a = n.orientation, i = n.mirror, o;
      switch (a) {
        case "left":
          o = i ? "start" : "end";
          break;
        case "right":
          o = i ? "end" : "start";
          break;
        default:
          o = "middle";
          break;
      }
      return o;
    }
  }, {
    key: "getTickVerticalAnchor",
    value: function() {
      var n = this.props, a = n.orientation, i = n.mirror, o = "end";
      switch (a) {
        case "left":
        case "right":
          o = "middle";
          break;
        case "top":
          o = i ? "start" : "end";
          break;
        default:
          o = i ? "end" : "start";
          break;
      }
      return o;
    }
  }, {
    key: "renderAxisLine",
    value: function() {
      var n = this.props, a = n.x, i = n.y, o = n.width, s = n.height, l = n.orientation, c = n.mirror, u = n.axisLine, f = Ke(Ke(Ke({}, G(this.props, !1)), G(u, !1)), {}, {
        fill: "none"
      });
      if (l === "top" || l === "bottom") {
        var p = +(l === "top" && !c || l === "bottom" && c);
        f = Ke(Ke({}, f), {}, {
          x1: a,
          y1: i + p * s,
          x2: a + o,
          y2: i + p * s
        });
      } else {
        var b = +(l === "left" && !c || l === "right" && c);
        f = Ke(Ke({}, f), {}, {
          x1: a + b * o,
          y1: i,
          x2: a + b * o,
          y2: i + s
        });
      }
      return /* @__PURE__ */ E.createElement("line", Jr({}, f, {
        className: ie("recharts-cartesian-axis-line", nt(u, "className"))
      }));
    }
  }, {
    key: "renderTicks",
    value: (
      /**
       * render the ticks
       * @param {Array} ticks The ticks to actually render (overrides what was passed in props)
       * @param {string} fontSize Fontsize to consider for tick spacing
       * @param {string} letterSpacing Letterspacing to consider for tick spacing
       * @return {ReactComponent} renderedTicks
       */
      function(n, a, i) {
        var o = this, s = this.props, l = s.tickLine, c = s.stroke, u = s.tick, f = s.tickFormatter, p = s.unit, b = Gp(Ke(Ke({}, this.props), {}, {
          ticks: n
        }), a, i), m = this.getTickTextAnchor(), v = this.getTickVerticalAnchor(), g = G(this.props, !1), _ = G(u, !1), x = Ke(Ke({}, g), {}, {
          fill: "none"
        }, G(l, !1)), A = b.map(function(w, y) {
          var S = o.getTickLineCoord(w), O = S.line, T = S.tick, C = Ke(Ke(Ke(Ke({
            textAnchor: m,
            verticalAnchor: v
          }, g), {}, {
            stroke: "none",
            fill: c
          }, _), T), {}, {
            index: y,
            payload: w,
            visibleTicksCount: b.length,
            tickFormatter: f
          });
          return /* @__PURE__ */ E.createElement(se, Jr({
            className: "recharts-cartesian-axis-tick",
            key: "tick-".concat(w.value, "-").concat(w.coordinate, "-").concat(w.tickCoord)
          }, Nr(o.props, w, y)), l && /* @__PURE__ */ E.createElement("line", Jr({}, x, O, {
            className: ie("recharts-cartesian-axis-tick-line", nt(l, "className"))
          })), u && t.renderTickItem(u, C, "".concat(Y(f) ? f(w.value, y) : w.value).concat(p || "")));
        });
        return /* @__PURE__ */ E.createElement("g", {
          className: "recharts-cartesian-axis-ticks"
        }, A);
      }
    )
  }, {
    key: "render",
    value: function() {
      var n = this, a = this.props, i = a.axisLine, o = a.width, s = a.height, l = a.ticksGenerator, c = a.className, u = a.hide;
      if (u)
        return null;
      var f = this.props, p = f.ticks, b = uf(f, ON), m = p;
      return Y(l) && (m = p && p.length > 0 ? l(this.props) : l(b)), o <= 0 || s <= 0 || !m || !m.length ? null : /* @__PURE__ */ E.createElement(se, {
        className: ie("recharts-cartesian-axis", c),
        ref: function(g) {
          n.layerReference = g;
        }
      }, i && this.renderAxisLine(), this.renderTicks(m, this.state.fontSize, this.state.letterSpacing), Re.renderCallByParent(this.props));
    }
  }], [{
    key: "renderTickItem",
    value: function(n, a, i) {
      var o;
      return /* @__PURE__ */ E.isValidElement(n) ? o = /* @__PURE__ */ E.cloneElement(n, a) : Y(n) ? o = n(a) : o = /* @__PURE__ */ E.createElement(jr, Jr({}, a, {
        className: "recharts-cartesian-axis-tick-value"
      }), i), o;
    }
  }]);
})(ty);
Vp(Fn, "displayName", "CartesianAxis");
Vp(Fn, "defaultProps", {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  // The orientation of axis
  orientation: "bottom",
  // The ticks
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  // The width or height of tick
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd"
});
var IN = ["x1", "y1", "x2", "y2", "key"], $N = ["offset"];
function Ir(e) {
  "@babel/helpers - typeof";
  return Ir = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ir(e);
}
function Lm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function ze(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Lm(Object(r), !0).forEach(function(n) {
      DN(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Lm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function DN(e, t, r) {
  return t = RN(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function RN(e) {
  var t = LN(e, "string");
  return Ir(t) == "symbol" ? t : t + "";
}
function LN(e, t) {
  if (Ir(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ir(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Or() {
  return Or = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Or.apply(this, arguments);
}
function qm(e, t) {
  if (e == null) return {};
  var r = qN(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function qN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var FN = function(t) {
  var r = t.fill;
  if (!r || r === "none")
    return null;
  var n = t.fillOpacity, a = t.x, i = t.y, o = t.width, s = t.height, l = t.ry;
  return /* @__PURE__ */ E.createElement("rect", {
    x: a,
    y: i,
    ry: l,
    width: o,
    height: s,
    stroke: "none",
    fill: r,
    fillOpacity: n,
    className: "recharts-cartesian-grid-bg"
  });
};
function h8(e, t) {
  var r;
  if (/* @__PURE__ */ E.isValidElement(e))
    r = /* @__PURE__ */ E.cloneElement(e, t);
  else if (Y(e))
    r = e(t);
  else {
    var n = t.x1, a = t.y1, i = t.x2, o = t.y2, s = t.key, l = qm(t, IN), c = G(l, !1);
    c.offset;
    var u = qm(c, $N);
    r = /* @__PURE__ */ E.createElement("line", Or({}, u, {
      x1: n,
      y1: a,
      x2: i,
      y2: o,
      fill: "none",
      key: s
    }));
  }
  return r;
}
function zN(e) {
  var t = e.x, r = e.width, n = e.horizontal, a = n === void 0 ? !0 : n, i = e.horizontalPoints;
  if (!a || !i || !i.length)
    return null;
  var o = i.map(function(s, l) {
    var c = ze(ze({}, e), {}, {
      x1: t,
      y1: s,
      x2: t + r,
      y2: s,
      key: "line-".concat(l),
      index: l
    });
    return h8(a, c);
  });
  return /* @__PURE__ */ E.createElement("g", {
    className: "recharts-cartesian-grid-horizontal"
  }, o);
}
function KN(e) {
  var t = e.y, r = e.height, n = e.vertical, a = n === void 0 ? !0 : n, i = e.verticalPoints;
  if (!a || !i || !i.length)
    return null;
  var o = i.map(function(s, l) {
    var c = ze(ze({}, e), {}, {
      x1: s,
      y1: t,
      x2: s,
      y2: t + r,
      key: "line-".concat(l),
      index: l
    });
    return h8(a, c);
  });
  return /* @__PURE__ */ E.createElement("g", {
    className: "recharts-cartesian-grid-vertical"
  }, o);
}
function WN(e) {
  var t = e.horizontalFill, r = e.fillOpacity, n = e.x, a = e.y, i = e.width, o = e.height, s = e.horizontalPoints, l = e.horizontal, c = l === void 0 ? !0 : l;
  if (!c || !t || !t.length)
    return null;
  var u = s.map(function(p) {
    return Math.round(p + a - a);
  }).sort(function(p, b) {
    return p - b;
  });
  a !== u[0] && u.unshift(0);
  var f = u.map(function(p, b) {
    var m = !u[b + 1], v = m ? a + o - p : u[b + 1] - p;
    if (v <= 0)
      return null;
    var g = b % t.length;
    return /* @__PURE__ */ E.createElement("rect", {
      key: "react-".concat(b),
      y: p,
      x: n,
      height: v,
      width: i,
      stroke: "none",
      fill: t[g],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ E.createElement("g", {
    className: "recharts-cartesian-gridstripes-horizontal"
  }, f);
}
function UN(e) {
  var t = e.vertical, r = t === void 0 ? !0 : t, n = e.verticalFill, a = e.fillOpacity, i = e.x, o = e.y, s = e.width, l = e.height, c = e.verticalPoints;
  if (!r || !n || !n.length)
    return null;
  var u = c.map(function(p) {
    return Math.round(p + i - i);
  }).sort(function(p, b) {
    return p - b;
  });
  i !== u[0] && u.unshift(0);
  var f = u.map(function(p, b) {
    var m = !u[b + 1], v = m ? i + s - p : u[b + 1] - p;
    if (v <= 0)
      return null;
    var g = b % n.length;
    return /* @__PURE__ */ E.createElement("rect", {
      key: "react-".concat(b),
      x: p,
      y: o,
      width: v,
      height: l,
      stroke: "none",
      fill: n[g],
      fillOpacity: a,
      className: "recharts-cartesian-grid-bg"
    });
  });
  return /* @__PURE__ */ E.createElement("g", {
    className: "recharts-cartesian-gridstripes-vertical"
  }, f);
}
var HN = function(t, r) {
  var n = t.xAxis, a = t.width, i = t.height, o = t.offset;
  return h_(Gp(ze(ze(ze({}, Fn.defaultProps), n), {}, {
    ticks: Dt(n, !0),
    viewBox: {
      x: 0,
      y: 0,
      width: a,
      height: i
    }
  })), o.left, o.left + o.width, r);
}, GN = function(t, r) {
  var n = t.yAxis, a = t.width, i = t.height, o = t.offset;
  return h_(Gp(ze(ze(ze({}, Fn.defaultProps), n), {}, {
    ticks: Dt(n, !0),
    viewBox: {
      x: 0,
      y: 0,
      width: a,
      height: i
    }
  })), o.top, o.top + o.height, r);
}, Hr = {
  horizontal: !0,
  vertical: !0,
  stroke: "#ccc",
  fill: "none",
  // The fill of colors of grid lines
  verticalFill: [],
  horizontalFill: []
};
function Pn(e) {
  var t, r, n, a, i, o, s = Kp(), l = Wp(), c = MC(), u = ze(ze({}, e), {}, {
    stroke: (t = e.stroke) !== null && t !== void 0 ? t : Hr.stroke,
    fill: (r = e.fill) !== null && r !== void 0 ? r : Hr.fill,
    horizontal: (n = e.horizontal) !== null && n !== void 0 ? n : Hr.horizontal,
    horizontalFill: (a = e.horizontalFill) !== null && a !== void 0 ? a : Hr.horizontalFill,
    vertical: (i = e.vertical) !== null && i !== void 0 ? i : Hr.vertical,
    verticalFill: (o = e.verticalFill) !== null && o !== void 0 ? o : Hr.verticalFill,
    x: z(e.x) ? e.x : c.left,
    y: z(e.y) ? e.y : c.top,
    width: z(e.width) ? e.width : c.width,
    height: z(e.height) ? e.height : c.height
  }), f = u.x, p = u.y, b = u.width, m = u.height, v = u.syncWithTicks, g = u.horizontalValues, _ = u.verticalValues, x = NC(), A = jC();
  if (!z(b) || b <= 0 || !z(m) || m <= 0 || !z(f) || f !== +f || !z(p) || p !== +p)
    return null;
  var w = u.verticalCoordinatesGenerator || HN, y = u.horizontalCoordinatesGenerator || GN, S = u.horizontalPoints, O = u.verticalPoints;
  if ((!S || !S.length) && Y(y)) {
    var T = g && g.length, C = y({
      yAxis: A ? ze(ze({}, A), {}, {
        ticks: T ? g : A.ticks
      }) : void 0,
      width: s,
      height: l,
      offset: c
    }, T ? !0 : v);
    bt(Array.isArray(C), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(Ir(C), "]")), Array.isArray(C) && (S = C);
  }
  if ((!O || !O.length) && Y(w)) {
    var M = _ && _.length, B = w({
      xAxis: x ? ze(ze({}, x), {}, {
        ticks: M ? _ : x.ticks
      }) : void 0,
      width: s,
      height: l,
      offset: c
    }, M ? !0 : v);
    bt(Array.isArray(B), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(Ir(B), "]")), Array.isArray(B) && (O = B);
  }
  return /* @__PURE__ */ E.createElement("g", {
    className: "recharts-cartesian-grid"
  }, /* @__PURE__ */ E.createElement(FN, {
    fill: u.fill,
    fillOpacity: u.fillOpacity,
    x: u.x,
    y: u.y,
    width: u.width,
    height: u.height,
    ry: u.ry
  }), /* @__PURE__ */ E.createElement(zN, Or({}, u, {
    offset: c,
    horizontalPoints: S,
    xAxis: x,
    yAxis: A
  })), /* @__PURE__ */ E.createElement(KN, Or({}, u, {
    offset: c,
    verticalPoints: O,
    xAxis: x,
    yAxis: A
  })), /* @__PURE__ */ E.createElement(WN, Or({}, u, {
    horizontalPoints: S
  })), /* @__PURE__ */ E.createElement(UN, Or({}, u, {
    verticalPoints: O
  })));
}
Pn.displayName = "CartesianGrid";
var VN = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"], XN = ["key"], b8;
function Bn(e) {
  "@babel/helpers - typeof";
  return Bn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Bn(e);
}
function v8(e, t) {
  if (e == null) return {};
  var r = YN(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function YN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Pr() {
  return Pr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Pr.apply(this, arguments);
}
function Fm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function tr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fm(Object(r), !0).forEach(function(n) {
      xt(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Fm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function JN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function zm(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, y8(n.key), n);
  }
}
function ZN(e, t, r) {
  return t && zm(e.prototype, t), r && zm(e, r), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function QN(e, t, r) {
  return t = yo(t), ej(e, m8() ? Reflect.construct(t, r || [], yo(e).constructor) : t.apply(e, r));
}
function ej(e, t) {
  if (t && (Bn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return tj(e);
}
function tj(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function m8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (m8 = function() {
    return !!e;
  })();
}
function yo(e) {
  return yo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, yo(e);
}
function rj(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Cd(e, t);
}
function Cd(e, t) {
  return Cd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Cd(e, t);
}
function xt(e, t, r) {
  return t = y8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function y8(e) {
  var t = nj(e, "string");
  return Bn(t) == "symbol" ? t : t + "";
}
function nj(e, t) {
  if (Bn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Bn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Ot = /* @__PURE__ */ (function(e) {
  function t() {
    var r;
    JN(this, t);
    for (var n = arguments.length, a = new Array(n), i = 0; i < n; i++)
      a[i] = arguments[i];
    return r = QN(this, t, [].concat(a)), xt(r, "state", {
      isAnimationFinished: !0
    }), xt(r, "id", $n("recharts-area-")), xt(r, "handleAnimationEnd", function() {
      var o = r.props.onAnimationEnd;
      r.setState({
        isAnimationFinished: !0
      }), Y(o) && o();
    }), xt(r, "handleAnimationStart", function() {
      var o = r.props.onAnimationStart;
      r.setState({
        isAnimationFinished: !1
      }), Y(o) && o();
    }), r;
  }
  return rj(t, e), ZN(t, [{
    key: "renderDots",
    value: function(n, a, i) {
      var o = this.props.isAnimationActive, s = this.state.isAnimationFinished;
      if (o && !s)
        return null;
      var l = this.props, c = l.dot, u = l.points, f = l.dataKey, p = G(this.props, !1), b = G(c, !0), m = u.map(function(g, _) {
        var x = tr(tr(tr({
          key: "dot-".concat(_),
          r: 3
        }, p), b), {}, {
          index: _,
          cx: g.x,
          cy: g.y,
          dataKey: f,
          value: g.value,
          payload: g.payload,
          points: u
        });
        return t.renderDotItem(c, x);
      }), v = {
        clipPath: n ? "url(#clipPath-".concat(a ? "" : "dots-").concat(i, ")") : null
      };
      return /* @__PURE__ */ E.createElement(se, Pr({
        className: "recharts-area-dots"
      }, v), m);
    }
  }, {
    key: "renderHorizontalRect",
    value: function(n) {
      var a = this.props, i = a.baseLine, o = a.points, s = a.strokeWidth, l = o[0].x, c = o[o.length - 1].x, u = n * Math.abs(l - c), f = ar(o.map(function(p) {
        return p.y || 0;
      }));
      return z(i) && typeof i == "number" ? f = Math.max(i, f) : i && Array.isArray(i) && i.length && (f = Math.max(ar(i.map(function(p) {
        return p.y || 0;
      })), f)), z(f) ? /* @__PURE__ */ E.createElement("rect", {
        x: l < c ? l : l - u,
        y: 0,
        width: u,
        height: Math.floor(f + (s ? parseInt("".concat(s), 10) : 1))
      }) : null;
    }
  }, {
    key: "renderVerticalRect",
    value: function(n) {
      var a = this.props, i = a.baseLine, o = a.points, s = a.strokeWidth, l = o[0].y, c = o[o.length - 1].y, u = n * Math.abs(l - c), f = ar(o.map(function(p) {
        return p.x || 0;
      }));
      return z(i) && typeof i == "number" ? f = Math.max(i, f) : i && Array.isArray(i) && i.length && (f = Math.max(ar(i.map(function(p) {
        return p.x || 0;
      })), f)), z(f) ? /* @__PURE__ */ E.createElement("rect", {
        x: 0,
        y: l < c ? l : l - u,
        width: f + (s ? parseInt("".concat(s), 10) : 1),
        height: Math.floor(u)
      }) : null;
    }
  }, {
    key: "renderClipRect",
    value: function(n) {
      var a = this.props.layout;
      return a === "vertical" ? this.renderVerticalRect(n) : this.renderHorizontalRect(n);
    }
  }, {
    key: "renderAreaStatically",
    value: function(n, a, i, o) {
      var s = this.props, l = s.layout, c = s.type, u = s.stroke, f = s.connectNulls, p = s.isRange;
      s.ref;
      var b = v8(s, VN);
      return /* @__PURE__ */ E.createElement(se, {
        clipPath: i ? "url(#clipPath-".concat(o, ")") : null
      }, /* @__PURE__ */ E.createElement(an, Pr({}, G(b, !0), {
        points: n,
        connectNulls: f,
        type: c,
        baseLine: a,
        layout: l,
        stroke: "none",
        className: "recharts-area-area"
      })), u !== "none" && /* @__PURE__ */ E.createElement(an, Pr({}, G(this.props, !1), {
        className: "recharts-area-curve",
        layout: l,
        type: c,
        connectNulls: f,
        fill: "none",
        points: n
      })), u !== "none" && p && /* @__PURE__ */ E.createElement(an, Pr({}, G(this.props, !1), {
        className: "recharts-area-curve",
        layout: l,
        type: c,
        connectNulls: f,
        fill: "none",
        points: a
      })));
    }
  }, {
    key: "renderAreaWithAnimation",
    value: function(n, a) {
      var i = this, o = this.props, s = o.points, l = o.baseLine, c = o.isAnimationActive, u = o.animationBegin, f = o.animationDuration, p = o.animationEasing, b = o.animationId, m = this.state, v = m.prevPoints, g = m.prevBaseLine;
      return /* @__PURE__ */ E.createElement(Et, {
        begin: u,
        duration: f,
        isActive: c,
        easing: p,
        from: {
          t: 0
        },
        to: {
          t: 1
        },
        key: "area-".concat(b),
        onAnimationEnd: this.handleAnimationEnd,
        onAnimationStart: this.handleAnimationStart
      }, function(_) {
        var x = _.t;
        if (v) {
          var A = v.length / s.length, w = s.map(function(T, C) {
            var M = Math.floor(C * A);
            if (v[M]) {
              var B = v[M], N = Ye(B.x, T.x), j = Ye(B.y, T.y);
              return tr(tr({}, T), {}, {
                x: N(x),
                y: j(x)
              });
            }
            return T;
          }), y;
          if (z(l) && typeof l == "number") {
            var S = Ye(g, l);
            y = S(x);
          } else if (re(l) || In(l)) {
            var O = Ye(g, 0);
            y = O(x);
          } else
            y = l.map(function(T, C) {
              var M = Math.floor(C * A);
              if (g[M]) {
                var B = g[M], N = Ye(B.x, T.x), j = Ye(B.y, T.y);
                return tr(tr({}, T), {}, {
                  x: N(x),
                  y: j(x)
                });
              }
              return T;
            });
          return i.renderAreaStatically(w, y, n, a);
        }
        return /* @__PURE__ */ E.createElement(se, null, /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("clipPath", {
          id: "animationClipPath-".concat(a)
        }, i.renderClipRect(x))), /* @__PURE__ */ E.createElement(se, {
          clipPath: "url(#animationClipPath-".concat(a, ")")
        }, i.renderAreaStatically(s, l, n, a)));
      });
    }
  }, {
    key: "renderArea",
    value: function(n, a) {
      var i = this.props, o = i.points, s = i.baseLine, l = i.isAnimationActive, c = this.state, u = c.prevPoints, f = c.prevBaseLine, p = c.totalLength;
      return l && o && o.length && (!u && p > 0 || !gn(u, o) || !gn(f, s)) ? this.renderAreaWithAnimation(n, a) : this.renderAreaStatically(o, s, n, a);
    }
  }, {
    key: "render",
    value: function() {
      var n, a = this.props, i = a.hide, o = a.dot, s = a.points, l = a.className, c = a.top, u = a.left, f = a.xAxis, p = a.yAxis, b = a.width, m = a.height, v = a.isAnimationActive, g = a.id;
      if (i || !s || !s.length)
        return null;
      var _ = this.state.isAnimationFinished, x = s.length === 1, A = ie("recharts-area", l), w = f && f.allowDataOverflow, y = p && p.allowDataOverflow, S = w || y, O = re(g) ? this.id : g, T = (n = G(o, !1)) !== null && n !== void 0 ? n : {
        r: 3,
        strokeWidth: 2
      }, C = T.r, M = C === void 0 ? 3 : C, B = T.strokeWidth, N = B === void 0 ? 2 : B, j = L5(o) ? o : {}, $ = j.clipDot, I = $ === void 0 ? !0 : $, R = M * 2 + N;
      return /* @__PURE__ */ E.createElement(se, {
        className: A
      }, w || y ? /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("clipPath", {
        id: "clipPath-".concat(O)
      }, /* @__PURE__ */ E.createElement("rect", {
        x: w ? u : u - b / 2,
        y: y ? c : c - m / 2,
        width: w ? b : b * 2,
        height: y ? m : m * 2
      })), !I && /* @__PURE__ */ E.createElement("clipPath", {
        id: "clipPath-dots-".concat(O)
      }, /* @__PURE__ */ E.createElement("rect", {
        x: u - R / 2,
        y: c - R / 2,
        width: b + R,
        height: m + R
      }))) : null, x ? null : this.renderArea(S, O), (o || x) && this.renderDots(S, I, O), (!v || _) && qt.renderCallByParent(this.props, s));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function(n, a) {
      return n.animationId !== a.prevAnimationId ? {
        prevAnimationId: n.animationId,
        curPoints: n.points,
        curBaseLine: n.baseLine,
        prevPoints: a.curPoints,
        prevBaseLine: a.curBaseLine
      } : n.points !== a.curPoints || n.baseLine !== a.curBaseLine ? {
        curPoints: n.points,
        curBaseLine: n.baseLine
      } : null;
    }
  }]);
})(vt);
b8 = Ot;
xt(Ot, "displayName", "Area");
xt(Ot, "defaultProps", {
  stroke: "#3182bd",
  fill: "#3182bd",
  fillOpacity: 0.6,
  xAxisId: 0,
  yAxisId: 0,
  legendType: "line",
  connectNulls: !1,
  // points of area
  points: [],
  dot: !1,
  activeDot: !0,
  hide: !1,
  isAnimationActive: !Lr.isSsr,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease"
});
xt(Ot, "getBaseValue", function(e, t, r, n) {
  var a = e.layout, i = e.baseValue, o = t.props.baseValue, s = o ?? i;
  if (z(s) && typeof s == "number")
    return s;
  var l = a === "horizontal" ? n : r, c = l.scale.domain();
  if (l.type === "number") {
    var u = Math.max(c[0], c[1]), f = Math.min(c[0], c[1]);
    return s === "dataMin" ? f : s === "dataMax" || u < 0 ? u : Math.max(Math.min(c[0], c[1]), 0);
  }
  return s === "dataMin" ? c[0] : s === "dataMax" ? c[1] : c[0];
});
xt(Ot, "getComposedData", function(e) {
  var t = e.props, r = e.item, n = e.xAxis, a = e.yAxis, i = e.xAxisTicks, o = e.yAxisTicks, s = e.bandSize, l = e.dataKey, c = e.stackedData, u = e.dataStartIndex, f = e.displayedData, p = e.offset, b = t.layout, m = c && c.length, v = b8.getBaseValue(t, r, n, a), g = b === "horizontal", _ = !1, x = f.map(function(w, y) {
    var S;
    m ? S = c[u + y] : (S = Me(w, l), Array.isArray(S) ? _ = !0 : S = [v, S]);
    var O = S[1] == null || m && Me(w, l) == null;
    return g ? {
      x: Ub({
        axis: n,
        ticks: i,
        bandSize: s,
        entry: w,
        index: y
      }),
      y: O ? null : a.scale(S[1]),
      value: S,
      payload: w
    } : {
      x: O ? null : n.scale(S[1]),
      y: Ub({
        axis: a,
        ticks: o,
        bandSize: s,
        entry: w,
        index: y
      }),
      value: S,
      payload: w
    };
  }), A;
  return m || _ ? A = x.map(function(w) {
    var y = Array.isArray(w.value) ? w.value[0] : null;
    return g ? {
      x: w.x,
      y: y != null && w.y != null ? a.scale(y) : null
    } : {
      x: y != null ? n.scale(y) : null,
      y: w.y
    };
  }) : A = g ? a.scale(v) : n.scale(v), tr({
    points: x,
    baseLine: A,
    layout: b,
    isRange: _
  }, p);
});
xt(Ot, "renderDotItem", function(e, t) {
  var r;
  if (/* @__PURE__ */ E.isValidElement(e))
    r = /* @__PURE__ */ E.cloneElement(e, t);
  else if (Y(e))
    r = e(t);
  else {
    var n = ie("recharts-area-dot", typeof e != "boolean" ? e.className : ""), a = t.key, i = v8(t, XN);
    r = /* @__PURE__ */ E.createElement(Yo, Pr({}, i, {
      key: a,
      className: n
    }));
  }
  return r;
});
function En(e) {
  "@babel/helpers - typeof";
  return En = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, En(e);
}
function aj(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function ij(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, S8(n.key), n);
  }
}
function oj(e, t, r) {
  return t && ij(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function sj(e, t, r) {
  return t = _o(t), lj(e, _8() ? Reflect.construct(t, r || [], _o(e).constructor) : t.apply(e, r));
}
function lj(e, t) {
  if (t && (En(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return cj(e);
}
function cj(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (_8 = function() {
    return !!e;
  })();
}
function _o(e) {
  return _o = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, _o(e);
}
function uj(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Nd(e, t);
}
function Nd(e, t) {
  return Nd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Nd(e, t);
}
function x8(e, t, r) {
  return t = S8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function S8(e) {
  var t = fj(e, "string");
  return En(t) == "symbol" ? t : t + "";
}
function fj(e, t) {
  if (En(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (En(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function jd() {
  return jd = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, jd.apply(this, arguments);
}
function dj(e) {
  var t = e.xAxisId, r = Kp(), n = Wp(), a = a8(t);
  return a == null ? null : (
    // @ts-expect-error the axisOptions type is not exactly what CartesianAxis is expecting.
    /* @__PURE__ */ E.createElement(Fn, jd({}, a, {
      className: ie("recharts-".concat(a.axisType, " ").concat(a.axisType), a.className),
      viewBox: {
        x: 0,
        y: 0,
        width: r,
        height: n
      },
      ticksGenerator: function(o) {
        return Dt(o, !0);
      }
    }))
  );
}
var Gt = /* @__PURE__ */ (function(e) {
  function t() {
    return aj(this, t), sj(this, t, arguments);
  }
  return uj(t, e), oj(t, [{
    key: "render",
    value: function() {
      return /* @__PURE__ */ E.createElement(dj, this.props);
    }
  }]);
})(E.Component);
x8(Gt, "displayName", "XAxis");
x8(Gt, "defaultProps", {
  allowDecimals: !0,
  hide: !1,
  orientation: "bottom",
  width: 0,
  height: 30,
  mirror: !1,
  xAxisId: 0,
  tickCount: 5,
  type: "category",
  padding: {
    left: 0,
    right: 0
  },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1,
  allowDuplicatedCategory: !0
});
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function pj(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function gj(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, w8(n.key), n);
  }
}
function hj(e, t, r) {
  return t && gj(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function bj(e, t, r) {
  return t = xo(t), vj(e, A8() ? Reflect.construct(t, r || [], xo(e).constructor) : t.apply(e, r));
}
function vj(e, t) {
  if (t && (Cn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return mj(e);
}
function mj(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function A8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (A8 = function() {
    return !!e;
  })();
}
function xo(e) {
  return xo = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, xo(e);
}
function yj(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && kd(e, t);
}
function kd(e, t) {
  return kd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, kd(e, t);
}
function T8(e, t, r) {
  return t = w8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function w8(e) {
  var t = _j(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function _j(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Cn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function Md() {
  return Md = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Md.apply(this, arguments);
}
var xj = function(t) {
  var r = t.yAxisId, n = Kp(), a = Wp(), i = i8(r);
  return i == null ? null : (
    // @ts-expect-error the axisOptions type is not exactly what CartesianAxis is expecting.
    /* @__PURE__ */ E.createElement(Fn, Md({}, i, {
      className: ie("recharts-".concat(i.axisType, " ").concat(i.axisType), i.className),
      viewBox: {
        x: 0,
        y: 0,
        width: n,
        height: a
      },
      ticksGenerator: function(s) {
        return Dt(s, !0);
      }
    }))
  );
}, Pt = /* @__PURE__ */ (function(e) {
  function t() {
    return pj(this, t), bj(this, t, arguments);
  }
  return yj(t, e), hj(t, [{
    key: "render",
    value: function() {
      return /* @__PURE__ */ E.createElement(xj, this.props);
    }
  }]);
})(E.Component);
T8(Pt, "displayName", "YAxis");
T8(Pt, "defaultProps", {
  allowDuplicatedCategory: !0,
  allowDecimals: !0,
  hide: !1,
  orientation: "left",
  width: 60,
  height: 0,
  mirror: !1,
  yAxisId: 0,
  tickCount: 5,
  type: "number",
  padding: {
    top: 0,
    bottom: 0
  },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1
});
function Km(e) {
  return wj(e) || Tj(e) || Aj(e) || Sj();
}
function Sj() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Aj(e, t) {
  if (e) {
    if (typeof e == "string") return Id(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Id(e, t);
  }
}
function Tj(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function wj(e) {
  if (Array.isArray(e)) return Id(e);
}
function Id(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var $d = function(t, r, n, a, i) {
  var o = ct(t, Hp), s = ct(t, is), l = [].concat(Km(o), Km(s)), c = ct(t, ss), u = "".concat(a, "Id"), f = a[0], p = r;
  if (l.length && (p = l.reduce(function(v, g) {
    if (g.props[u] === n && wt(g.props, "extendDomain") && z(g.props[f])) {
      var _ = g.props[f];
      return [Math.min(v[0], _), Math.max(v[1], _)];
    }
    return v;
  }, p)), c.length) {
    var b = "".concat(f, "1"), m = "".concat(f, "2");
    p = c.reduce(function(v, g) {
      if (g.props[u] === n && wt(g.props, "extendDomain") && z(g.props[b]) && z(g.props[m])) {
        var _ = g.props[b], x = g.props[m];
        return [Math.min(v[0], _, x), Math.max(v[1], _, x)];
      }
      return v;
    }, p);
  }
  return i && i.length && (p = i.reduce(function(v, g) {
    return z(g) ? [Math.min(v[0], g), Math.max(v[1], g)] : v;
  }, p)), p;
}, ff = { exports: {} }, Wm;
function Oj() {
  return Wm || (Wm = 1, (function(e) {
    var t = Object.prototype.hasOwnProperty, r = "~";
    function n() {
    }
    Object.create && (n.prototype = /* @__PURE__ */ Object.create(null), new n().__proto__ || (r = !1));
    function a(l, c, u) {
      this.fn = l, this.context = c, this.once = u || !1;
    }
    function i(l, c, u, f, p) {
      if (typeof u != "function")
        throw new TypeError("The listener must be a function");
      var b = new a(u, f || l, p), m = r ? r + c : c;
      return l._events[m] ? l._events[m].fn ? l._events[m] = [l._events[m], b] : l._events[m].push(b) : (l._events[m] = b, l._eventsCount++), l;
    }
    function o(l, c) {
      --l._eventsCount === 0 ? l._events = new n() : delete l._events[c];
    }
    function s() {
      this._events = new n(), this._eventsCount = 0;
    }
    s.prototype.eventNames = function() {
      var c = [], u, f;
      if (this._eventsCount === 0) return c;
      for (f in u = this._events)
        t.call(u, f) && c.push(r ? f.slice(1) : f);
      return Object.getOwnPropertySymbols ? c.concat(Object.getOwnPropertySymbols(u)) : c;
    }, s.prototype.listeners = function(c) {
      var u = r ? r + c : c, f = this._events[u];
      if (!f) return [];
      if (f.fn) return [f.fn];
      for (var p = 0, b = f.length, m = new Array(b); p < b; p++)
        m[p] = f[p].fn;
      return m;
    }, s.prototype.listenerCount = function(c) {
      var u = r ? r + c : c, f = this._events[u];
      return f ? f.fn ? 1 : f.length : 0;
    }, s.prototype.emit = function(c, u, f, p, b, m) {
      var v = r ? r + c : c;
      if (!this._events[v]) return !1;
      var g = this._events[v], _ = arguments.length, x, A;
      if (g.fn) {
        switch (g.once && this.removeListener(c, g.fn, void 0, !0), _) {
          case 1:
            return g.fn.call(g.context), !0;
          case 2:
            return g.fn.call(g.context, u), !0;
          case 3:
            return g.fn.call(g.context, u, f), !0;
          case 4:
            return g.fn.call(g.context, u, f, p), !0;
          case 5:
            return g.fn.call(g.context, u, f, p, b), !0;
          case 6:
            return g.fn.call(g.context, u, f, p, b, m), !0;
        }
        for (A = 1, x = new Array(_ - 1); A < _; A++)
          x[A - 1] = arguments[A];
        g.fn.apply(g.context, x);
      } else {
        var w = g.length, y;
        for (A = 0; A < w; A++)
          switch (g[A].once && this.removeListener(c, g[A].fn, void 0, !0), _) {
            case 1:
              g[A].fn.call(g[A].context);
              break;
            case 2:
              g[A].fn.call(g[A].context, u);
              break;
            case 3:
              g[A].fn.call(g[A].context, u, f);
              break;
            case 4:
              g[A].fn.call(g[A].context, u, f, p);
              break;
            default:
              if (!x) for (y = 1, x = new Array(_ - 1); y < _; y++)
                x[y - 1] = arguments[y];
              g[A].fn.apply(g[A].context, x);
          }
      }
      return !0;
    }, s.prototype.on = function(c, u, f) {
      return i(this, c, u, f, !1);
    }, s.prototype.once = function(c, u, f) {
      return i(this, c, u, f, !0);
    }, s.prototype.removeListener = function(c, u, f, p) {
      var b = r ? r + c : c;
      if (!this._events[b]) return this;
      if (!u)
        return o(this, b), this;
      var m = this._events[b];
      if (m.fn)
        m.fn === u && (!p || m.once) && (!f || m.context === f) && o(this, b);
      else {
        for (var v = 0, g = [], _ = m.length; v < _; v++)
          (m[v].fn !== u || p && !m[v].once || f && m[v].context !== f) && g.push(m[v]);
        g.length ? this._events[b] = g.length === 1 ? g[0] : g : o(this, b);
      }
      return this;
    }, s.prototype.removeAllListeners = function(c) {
      var u;
      return c ? (u = r ? r + c : c, this._events[u] && o(this, u)) : (this._events = new n(), this._eventsCount = 0), this;
    }, s.prototype.off = s.prototype.removeListener, s.prototype.addListener = s.prototype.on, s.prefixed = r, s.EventEmitter = s, e.exports = s;
  })(ff)), ff.exports;
}
var Pj = Oj();
const Bj = /* @__PURE__ */ ge(Pj);
var df = new Bj(), pf = "recharts.syncMouseEvents";
function Wa(e) {
  "@babel/helpers - typeof";
  return Wa = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Wa(e);
}
function Ej(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Cj(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, O8(n.key), n);
  }
}
function Nj(e, t, r) {
  return t && Cj(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function gf(e, t, r) {
  return t = O8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function O8(e) {
  var t = jj(e, "string");
  return Wa(t) == "symbol" ? t : t + "";
}
function jj(e, t) {
  if (Wa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Wa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var kj = /* @__PURE__ */ (function() {
  function e() {
    Ej(this, e), gf(this, "activeIndex", 0), gf(this, "coordinateList", []), gf(this, "layout", "horizontal");
  }
  return Nj(e, [{
    key: "setDetails",
    value: function(r) {
      var n, a = r.coordinateList, i = a === void 0 ? null : a, o = r.container, s = o === void 0 ? null : o, l = r.layout, c = l === void 0 ? null : l, u = r.offset, f = u === void 0 ? null : u, p = r.mouseHandlerCallback, b = p === void 0 ? null : p;
      this.coordinateList = (n = i ?? this.coordinateList) !== null && n !== void 0 ? n : [], this.container = s ?? this.container, this.layout = c ?? this.layout, this.offset = f ?? this.offset, this.mouseHandlerCallback = b ?? this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1);
    }
  }, {
    key: "focus",
    value: function() {
      this.spoofMouse();
    }
  }, {
    key: "keyboardEvent",
    value: function(r) {
      if (this.coordinateList.length !== 0)
        switch (r.key) {
          case "ArrowRight": {
            if (this.layout !== "horizontal")
              return;
            this.activeIndex = Math.min(this.activeIndex + 1, this.coordinateList.length - 1), this.spoofMouse();
            break;
          }
          case "ArrowLeft": {
            if (this.layout !== "horizontal")
              return;
            this.activeIndex = Math.max(this.activeIndex - 1, 0), this.spoofMouse();
            break;
          }
        }
    }
  }, {
    key: "setIndex",
    value: function(r) {
      this.activeIndex = r;
    }
  }, {
    key: "spoofMouse",
    value: function() {
      var r, n;
      if (this.layout === "horizontal" && this.coordinateList.length !== 0) {
        var a = this.container.getBoundingClientRect(), i = a.x, o = a.y, s = a.height, l = this.coordinateList[this.activeIndex].coordinate, c = ((r = window) === null || r === void 0 ? void 0 : r.scrollX) || 0, u = ((n = window) === null || n === void 0 ? void 0 : n.scrollY) || 0, f = i + l + c, p = o + this.offset.top + s / 2 + u;
        this.mouseHandlerCallback({
          pageX: f,
          pageY: p
        });
      }
    }
  }]);
})();
function Mj(e, t, r) {
  if (r === "number" && t === !0 && Array.isArray(e)) {
    var n = e?.[0], a = e?.[1];
    if (n && a && z(n) && z(a))
      return !0;
  }
  return !1;
}
function Ij(e, t, r, n) {
  var a = n / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: e === "horizontal" ? t.x - a : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - a,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n
  };
}
function P8(e) {
  var t = e.cx, r = e.cy, n = e.radius, a = e.startAngle, i = e.endAngle, o = me(t, r, n, a), s = me(t, r, n, i);
  return {
    points: [o, s],
    cx: t,
    cy: r,
    radius: n,
    startAngle: a,
    endAngle: i
  };
}
function $j(e, t, r) {
  var n, a, i, o;
  if (e === "horizontal")
    n = t.x, i = n, a = r.top, o = r.top + r.height;
  else if (e === "vertical")
    a = t.y, o = a, n = r.left, i = r.left + r.width;
  else if (t.cx != null && t.cy != null)
    if (e === "centric") {
      var s = t.cx, l = t.cy, c = t.innerRadius, u = t.outerRadius, f = t.angle, p = me(s, l, c, f), b = me(s, l, u, f);
      n = p.x, a = p.y, i = b.x, o = b.y;
    } else
      return P8(t);
  return [{
    x: n,
    y: a
  }, {
    x: i,
    y: o
  }];
}
function Ua(e) {
  "@babel/helpers - typeof";
  return Ua = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ua(e);
}
function Um(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function mi(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Um(Object(r), !0).forEach(function(n) {
      Dj(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Um(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function Dj(e, t, r) {
  return t = Rj(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function Rj(e) {
  var t = Lj(e, "string");
  return Ua(t) == "symbol" ? t : t + "";
}
function Lj(e, t) {
  if (Ua(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Ua(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function qj(e) {
  var t, r, n = e.element, a = e.tooltipEventType, i = e.isActive, o = e.activeCoordinate, s = e.activePayload, l = e.offset, c = e.activeTooltipIndex, u = e.tooltipAxisBandSize, f = e.layout, p = e.chartName, b = (t = n.props.cursor) !== null && t !== void 0 ? t : (r = n.type.defaultProps) === null || r === void 0 ? void 0 : r.cursor;
  if (!n || !b || !i || !o || p !== "ScatterChart" && a !== "axis")
    return null;
  var m, v = an;
  if (p === "ScatterChart")
    m = o, v = dB;
  else if (p === "BarChart")
    m = Ij(f, o, l, u), v = Lp;
  else if (f === "radial") {
    var g = P8(o), _ = g.cx, x = g.cy, A = g.radius, w = g.startAngle, y = g.endAngle;
    m = {
      cx: _,
      cy: x,
      startAngle: w,
      endAngle: y,
      innerRadius: A,
      outerRadius: A
    }, v = O_;
  } else
    m = {
      points: $j(f, o, l)
    }, v = an;
  var S = mi(mi(mi(mi({
    stroke: "#ccc",
    pointerEvents: "none"
  }, l), m), G(b, !1)), {}, {
    payload: s,
    payloadIndex: c,
    className: ie("recharts-tooltip-cursor", b.className)
  });
  return /* @__PURE__ */ ht(b) ? /* @__PURE__ */ Oe(b, S) : /* @__PURE__ */ ca(v, S);
}
var Fj = ["item"], zj = ["children", "className", "width", "height", "style", "compact", "title", "desc"];
function Nn(e) {
  "@babel/helpers - typeof";
  return Nn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Nn(e);
}
function Zr() {
  return Zr = Object.assign ? Object.assign.bind() : function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var n in r)
        Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
    }
    return e;
  }, Zr.apply(this, arguments);
}
function Hm(e, t) {
  return Uj(e) || Wj(e, t) || E8(e, t) || Kj();
}
function Kj() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Wj(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (r != null) {
    var n, a, i, o, s = [], l = !0, c = !1;
    try {
      if (i = (r = r.call(e)).next, t !== 0) for (; !(l = (n = i.call(r)).done) && (s.push(n.value), s.length !== t); l = !0) ;
    } catch (u) {
      c = !0, a = u;
    } finally {
      try {
        if (!l && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (c) throw a;
      }
    }
    return s;
  }
}
function Uj(e) {
  if (Array.isArray(e)) return e;
}
function Gm(e, t) {
  if (e == null) return {};
  var r = Hj(e, t), n, a;
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    for (a = 0; a < i.length; a++)
      n = i[a], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (r[n] = e[n]);
  }
  return r;
}
function Hj(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Gj(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Vj(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, C8(n.key), n);
  }
}
function Xj(e, t, r) {
  return t && Vj(e.prototype, t), Object.defineProperty(e, "prototype", { writable: !1 }), e;
}
function Yj(e, t, r) {
  return t = So(t), Jj(e, B8() ? Reflect.construct(t, r || [], So(e).constructor) : t.apply(e, r));
}
function Jj(e, t) {
  if (t && (Nn(t) === "object" || typeof t == "function"))
    return t;
  if (t !== void 0)
    throw new TypeError("Derived constructors may only return object or undefined");
  return Zj(e);
}
function Zj(e) {
  if (e === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function B8() {
  try {
    var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (B8 = function() {
    return !!e;
  })();
}
function So(e) {
  return So = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(r) {
    return r.__proto__ || Object.getPrototypeOf(r);
  }, So(e);
}
function Qj(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  e.prototype = Object.create(t && t.prototype, { constructor: { value: e, writable: !0, configurable: !0 } }), Object.defineProperty(e, "prototype", { writable: !1 }), t && Dd(e, t);
}
function Dd(e, t) {
  return Dd = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, a) {
    return n.__proto__ = a, n;
  }, Dd(e, t);
}
function jn(e) {
  return rk(e) || tk(e) || E8(e) || ek();
}
function ek() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function E8(e, t) {
  if (e) {
    if (typeof e == "string") return Rd(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set") return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) return Rd(e, t);
  }
}
function tk(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function rk(e) {
  if (Array.isArray(e)) return Rd(e);
}
function Rd(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Vm(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function D(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vm(Object(r), !0).forEach(function(n) {
      V(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : Vm(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
function V(e, t, r) {
  return t = C8(t), t in e ? Object.defineProperty(e, t, { value: r, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = r, e;
}
function C8(e) {
  var t = nk(e, "string");
  return Nn(t) == "symbol" ? t : t + "";
}
function nk(e, t) {
  if (Nn(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Nn(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ak = {
  xAxis: ["bottom", "top"],
  yAxis: ["left", "right"]
}, ik = {
  width: "100%",
  height: "100%"
}, N8 = {
  x: 0,
  y: 0
};
function yi(e) {
  return e;
}
var ok = function(t, r) {
  return r === "horizontal" ? t.x : r === "vertical" ? t.y : r === "centric" ? t.angle : t.radius;
}, sk = function(t, r, n, a) {
  var i = r.find(function(u) {
    return u && u.index === n;
  });
  if (i) {
    if (t === "horizontal")
      return {
        x: i.coordinate,
        y: a.y
      };
    if (t === "vertical")
      return {
        x: a.x,
        y: i.coordinate
      };
    if (t === "centric") {
      var o = i.coordinate, s = a.radius;
      return D(D(D({}, a), me(a.cx, a.cy, s, o)), {}, {
        angle: o,
        radius: s
      });
    }
    var l = i.coordinate, c = a.angle;
    return D(D(D({}, a), me(a.cx, a.cy, l, c)), {}, {
      angle: c,
      radius: l
    });
  }
  return N8;
}, ls = function(t, r) {
  var n = r.graphicalItems, a = r.dataStartIndex, i = r.dataEndIndex, o = (n ?? []).reduce(function(s, l) {
    var c = l.props.data;
    return c && c.length ? [].concat(jn(s), jn(c)) : s;
  }, []);
  return o.length > 0 ? o : t && t.length && z(a) && z(i) ? t.slice(a, i + 1) : [];
};
function j8(e) {
  return e === "number" ? [0, "auto"] : void 0;
}
var Ld = function(t, r, n, a) {
  var i = t.graphicalItems, o = t.tooltipAxis, s = ls(r, t);
  return n < 0 || !i || !i.length || n >= s.length ? null : i.reduce(function(l, c) {
    var u, f = (u = c.props.data) !== null && u !== void 0 ? u : r;
    f && t.dataStartIndex + t.dataEndIndex !== 0 && // https://github.com/recharts/recharts/issues/4717
    // The data is sliced only when the active index is within the start/end index range.
    t.dataEndIndex - t.dataStartIndex >= n && (f = f.slice(t.dataStartIndex, t.dataEndIndex + 1));
    var p;
    if (o.dataKey && !o.allowDuplicatedCategory) {
      var b = f === void 0 ? s : f;
      p = wi(b, o.dataKey, a);
    } else
      p = f && f[n] || s[n];
    return p ? [].concat(jn(l), [__(c, p)]) : l;
  }, []);
}, Xm = function(t, r, n, a) {
  var i = a || {
    x: t.chartX,
    y: t.chartY
  }, o = ok(i, n), s = t.orderedTooltipTicks, l = t.tooltipAxis, c = t.tooltipTicks, u = $w(o, s, c, l);
  if (u >= 0 && c) {
    var f = c[u] && c[u].value, p = Ld(t, r, u, f), b = sk(n, s, u, i);
    return {
      activeTooltipIndex: u,
      activeLabel: f,
      activePayload: p,
      activeCoordinate: b
    };
  }
  return null;
}, lk = function(t, r) {
  var n = r.axes, a = r.graphicalItems, i = r.axisType, o = r.axisIdKey, s = r.stackGroups, l = r.dataStartIndex, c = r.dataEndIndex, u = t.layout, f = t.children, p = t.stackOffset, b = g_(u, i);
  return n.reduce(function(m, v) {
    var g, _ = v.type.defaultProps !== void 0 ? D(D({}, v.type.defaultProps), v.props) : v.props, x = _.type, A = _.dataKey, w = _.allowDataOverflow, y = _.allowDuplicatedCategory, S = _.scale, O = _.ticks, T = _.includeHidden, C = _[o];
    if (m[C])
      return m;
    var M = ls(t.data, {
      graphicalItems: a.filter(function(W) {
        var J, ye = o in W.props ? W.props[o] : (J = W.type.defaultProps) === null || J === void 0 ? void 0 : J[o];
        return ye === C;
      }),
      dataStartIndex: l,
      dataEndIndex: c
    }), B = M.length, N, j, $;
    Mj(_.domain, w, x) && (N = ed(_.domain, null, w), b && (x === "number" || S !== "auto") && ($ = ia(M, A, "category")));
    var I = j8(x);
    if (!N || N.length === 0) {
      var R, q = (R = _.domain) !== null && R !== void 0 ? R : I;
      if (A) {
        if (N = ia(M, A, x), x === "category" && b) {
          var k = C5(N);
          y && k ? (j = N, N = lo(0, B)) : y || (N = Xb(q, N, v).reduce(function(W, J) {
            return W.indexOf(J) >= 0 ? W : [].concat(jn(W), [J]);
          }, []));
        } else if (x === "category")
          y ? N = N.filter(function(W) {
            return W !== "" && !re(W);
          }) : N = Xb(q, N, v).reduce(function(W, J) {
            return W.indexOf(J) >= 0 || J === "" || re(J) ? W : [].concat(jn(W), [J]);
          }, []);
        else if (x === "number") {
          var L = Fw(M, a.filter(function(W) {
            var J, ye, Te = o in W.props ? W.props[o] : (J = W.type.defaultProps) === null || J === void 0 ? void 0 : J[o], Qe = "hide" in W.props ? W.props.hide : (ye = W.type.defaultProps) === null || ye === void 0 ? void 0 : ye.hide;
            return Te === C && (T || !Qe);
          }), A, i, u);
          L && (N = L);
        }
        b && (x === "number" || S !== "auto") && ($ = ia(M, A, "category"));
      } else b ? N = lo(0, B) : s && s[C] && s[C].hasStack && x === "number" ? N = p === "expand" ? [0, 1] : y_(s[C].stackGroups, l, c) : N = p_(M, a.filter(function(W) {
        var J = o in W.props ? W.props[o] : W.type.defaultProps[o], ye = "hide" in W.props ? W.props.hide : W.type.defaultProps.hide;
        return J === C && (T || !ye);
      }), x, u, !0);
      if (x === "number")
        N = $d(f, N, C, i, O), q && (N = ed(q, N, w));
      else if (x === "category" && q) {
        var H = q, X = N.every(function(W) {
          return H.indexOf(W) >= 0;
        });
        X && (N = H);
      }
    }
    return D(D({}, m), {}, V({}, C, D(D({}, _), {}, {
      axisType: i,
      domain: N,
      categoricalDomain: $,
      duplicateDomain: j,
      originalDomain: (g = _.domain) !== null && g !== void 0 ? g : I,
      isCategorical: b,
      layout: u
    })));
  }, {});
}, ck = function(t, r) {
  var n = r.graphicalItems, a = r.Axis, i = r.axisType, o = r.axisIdKey, s = r.stackGroups, l = r.dataStartIndex, c = r.dataEndIndex, u = t.layout, f = t.children, p = ls(t.data, {
    graphicalItems: n,
    dataStartIndex: l,
    dataEndIndex: c
  }), b = p.length, m = g_(u, i), v = -1;
  return n.reduce(function(g, _) {
    var x = _.type.defaultProps !== void 0 ? D(D({}, _.type.defaultProps), _.props) : _.props, A = x[o], w = j8("number");
    if (!g[A]) {
      v++;
      var y;
      return m ? y = lo(0, b) : s && s[A] && s[A].hasStack ? (y = y_(s[A].stackGroups, l, c), y = $d(f, y, A, i)) : (y = ed(w, p_(p, n.filter(function(S) {
        var O, T, C = o in S.props ? S.props[o] : (O = S.type.defaultProps) === null || O === void 0 ? void 0 : O[o], M = "hide" in S.props ? S.props.hide : (T = S.type.defaultProps) === null || T === void 0 ? void 0 : T.hide;
        return C === A && !M;
      }), "number", u), a.defaultProps.allowDataOverflow), y = $d(f, y, A, i)), D(D({}, g), {}, V({}, A, D(D({
        axisType: i
      }, a.defaultProps), {}, {
        hide: !0,
        orientation: nt(ak, "".concat(i, ".").concat(v % 2), null),
        domain: y,
        originalDomain: w,
        isCategorical: m,
        layout: u
        // specify scale when no Axis
        // scale: isCategorical ? 'band' : 'linear',
      })));
    }
    return g;
  }, {});
}, uk = function(t, r) {
  var n = r.axisType, a = n === void 0 ? "xAxis" : n, i = r.AxisComp, o = r.graphicalItems, s = r.stackGroups, l = r.dataStartIndex, c = r.dataEndIndex, u = t.children, f = "".concat(a, "Id"), p = ct(u, i), b = {};
  return p && p.length ? b = lk(t, {
    axes: p,
    graphicalItems: o,
    axisType: a,
    axisIdKey: f,
    stackGroups: s,
    dataStartIndex: l,
    dataEndIndex: c
  }) : o && o.length && (b = ck(t, {
    Axis: i,
    graphicalItems: o,
    axisType: a,
    axisIdKey: f,
    stackGroups: s,
    dataStartIndex: l,
    dataEndIndex: c
  })), b;
}, fk = function(t) {
  var r = nr(t), n = Dt(r, !1, !0);
  return {
    tooltipTicks: n,
    orderedTooltipTicks: dp(n, function(a) {
      return a.coordinate;
    }),
    tooltipAxis: r,
    tooltipAxisBandSize: Yi(r, n)
  };
}, Ym = function(t) {
  var r = t.children, n = t.defaultShowTooltip, a = tt(r, xn), i = 0, o = 0;
  return t.data && t.data.length !== 0 && (o = t.data.length - 1), a && a.props && (a.props.startIndex >= 0 && (i = a.props.startIndex), a.props.endIndex >= 0 && (o = a.props.endIndex)), {
    chartX: 0,
    chartY: 0,
    dataStartIndex: i,
    dataEndIndex: o,
    activeTooltipIndex: -1,
    isTooltipActive: !!n
  };
}, dk = function(t) {
  return !t || !t.length ? !1 : t.some(function(r) {
    var n = Rt(r && r.type);
    return n && n.indexOf("Bar") >= 0;
  });
}, Jm = function(t) {
  return t === "horizontal" ? {
    numericAxisName: "yAxis",
    cateAxisName: "xAxis"
  } : t === "vertical" ? {
    numericAxisName: "xAxis",
    cateAxisName: "yAxis"
  } : t === "centric" ? {
    numericAxisName: "radiusAxis",
    cateAxisName: "angleAxis"
  } : {
    numericAxisName: "angleAxis",
    cateAxisName: "radiusAxis"
  };
}, pk = function(t, r) {
  var n = t.props, a = t.graphicalItems, i = t.xAxisMap, o = i === void 0 ? {} : i, s = t.yAxisMap, l = s === void 0 ? {} : s, c = n.width, u = n.height, f = n.children, p = n.margin || {}, b = tt(f, xn), m = tt(f, tn), v = Object.keys(l).reduce(function(y, S) {
    var O = l[S], T = O.orientation;
    return !O.mirror && !O.hide ? D(D({}, y), {}, V({}, T, y[T] + O.width)) : y;
  }, {
    left: p.left || 0,
    right: p.right || 0
  }), g = Object.keys(o).reduce(function(y, S) {
    var O = o[S], T = O.orientation;
    return !O.mirror && !O.hide ? D(D({}, y), {}, V({}, T, nt(y, "".concat(T)) + O.height)) : y;
  }, {
    top: p.top || 0,
    bottom: p.bottom || 0
  }), _ = D(D({}, g), v), x = _.bottom;
  b && (_.bottom += b.props.height || xn.defaultProps.height), m && r && (_ = Lw(_, a, n, r));
  var A = c - _.left - _.right, w = u - _.top - _.bottom;
  return D(D({
    brushBottom: x
  }, _), {}, {
    // never return negative values for height and width
    width: Math.max(A, 0),
    height: Math.max(w, 0)
  });
}, gk = function(t, r) {
  if (r === "xAxis")
    return t[r].width;
  if (r === "yAxis")
    return t[r].height;
}, Xp = function(t) {
  var r = t.chartName, n = t.GraphicalChild, a = t.defaultTooltipEventType, i = a === void 0 ? "axis" : a, o = t.validateTooltipEventTypes, s = o === void 0 ? ["axis"] : o, l = t.axisComponents, c = t.legendContent, u = t.formatAxisMap, f = t.defaultProps, p = function(_, x) {
    var A = x.graphicalItems, w = x.stackGroups, y = x.offset, S = x.updateId, O = x.dataStartIndex, T = x.dataEndIndex, C = _.barSize, M = _.layout, B = _.barGap, N = _.barCategoryGap, j = _.maxBarSize, $ = Jm(M), I = $.numericAxisName, R = $.cateAxisName, q = dk(A), k = [];
    return A.forEach(function(L, H) {
      var X = ls(_.data, {
        graphicalItems: [L],
        dataStartIndex: O,
        dataEndIndex: T
      }), W = L.type.defaultProps !== void 0 ? D(D({}, L.type.defaultProps), L.props) : L.props, J = W.dataKey, ye = W.maxBarSize, Te = W["".concat(I, "Id")], Qe = W["".concat(R, "Id")], gr = {}, Ve = l.reduce(function(hr, br) {
        var fs = x["".concat(br.axisType, "Map")], Jp = W["".concat(br.axisType, "Id")];
        fs && fs[Jp] || br.axisType === "zAxis" || Mr();
        var Zp = fs[Jp];
        return D(D({}, hr), {}, V(V({}, br.axisType, Zp), "".concat(br.axisType, "Ticks"), Dt(Zp)));
      }, gr), K = Ve[R], ne = Ve["".concat(R, "Ticks")], oe = w && w[Te] && w[Te].hasStack && Yw(L, w[Te].stackGroups), F = Rt(L.type).indexOf("Bar") >= 0, Se = Yi(K, ne), le = [], Ee = q && Dw({
        barSize: C,
        stackGroups: w,
        totalSize: gk(Ve, R)
      });
      if (F) {
        var Ce, Xe, er = re(ye) ? j : ye, Kr = (Ce = (Xe = Yi(K, ne, !0)) !== null && Xe !== void 0 ? Xe : er) !== null && Ce !== void 0 ? Ce : 0;
        le = Rw({
          barGap: B,
          barCategoryGap: N,
          bandSize: Kr !== Se ? Kr : Se,
          sizeList: Ee[Qe],
          maxBarSize: er
        }), Kr !== Se && (le = le.map(function(hr) {
          return D(D({}, hr), {}, {
            position: D(D({}, hr.position), {}, {
              offset: hr.position.offset - Kr / 2
            })
          });
        }));
      }
      var ai = L && L.type && L.type.getComposedData;
      ai && k.push({
        props: D(D({}, ai(D(D({}, Ve), {}, {
          displayedData: X,
          props: _,
          dataKey: J,
          item: L,
          bandSize: Se,
          barPosition: le,
          offset: y,
          stackedData: oe,
          layout: M,
          dataStartIndex: O,
          dataEndIndex: T
        }))), {}, V(V(V({
          key: L.key || "item-".concat(H)
        }, I, Ve[I]), R, Ve[R]), "animationId", S)),
        childIndex: z5(L, _.children),
        item: L
      });
    }), k;
  }, b = function(_, x) {
    var A = _.props, w = _.dataStartIndex, y = _.dataEndIndex, S = _.updateId;
    if (!ch({
      props: A
    }))
      return null;
    var O = A.children, T = A.layout, C = A.stackOffset, M = A.data, B = A.reverseStackOrder, N = Jm(T), j = N.numericAxisName, $ = N.cateAxisName, I = ct(O, n), R = Vw(M, I, "".concat(j, "Id"), "".concat($, "Id"), C, B), q = l.reduce(function(W, J) {
      var ye = "".concat(J.axisType, "Map");
      return D(D({}, W), {}, V({}, ye, uk(A, D(D({}, J), {}, {
        graphicalItems: I,
        stackGroups: J.axisType === j && R,
        dataStartIndex: w,
        dataEndIndex: y
      }))));
    }, {}), k = pk(D(D({}, q), {}, {
      props: A,
      graphicalItems: I
    }), x?.legendBBox);
    Object.keys(q).forEach(function(W) {
      q[W] = u(A, q[W], k, W.replace("Map", ""), r);
    });
    var L = q["".concat($, "Map")], H = fk(L), X = p(A, D(D({}, q), {}, {
      dataStartIndex: w,
      dataEndIndex: y,
      updateId: S,
      graphicalItems: I,
      stackGroups: R,
      offset: k
    }));
    return D(D({
      formattedGraphicalItems: X,
      graphicalItems: I,
      offset: k,
      stackGroups: R
    }, H), q);
  }, m = /* @__PURE__ */ (function(g) {
    function _(x) {
      var A, w, y;
      return Gj(this, _), y = Yj(this, _, [x]), V(y, "eventEmitterSymbol", Symbol("rechartsEventEmitter")), V(y, "accessibilityManager", new kj()), V(y, "handleLegendBBoxUpdate", function(S) {
        if (S) {
          var O = y.state, T = O.dataStartIndex, C = O.dataEndIndex, M = O.updateId;
          y.setState(D({
            legendBBox: S
          }, b({
            props: y.props,
            dataStartIndex: T,
            dataEndIndex: C,
            updateId: M
          }, D(D({}, y.state), {}, {
            legendBBox: S
          }))));
        }
      }), V(y, "handleReceiveSyncEvent", function(S, O, T) {
        if (y.props.syncId === S) {
          if (T === y.eventEmitterSymbol && typeof y.props.syncMethod != "function")
            return;
          y.applySyncEvent(O);
        }
      }), V(y, "handleBrushChange", function(S) {
        var O = S.startIndex, T = S.endIndex;
        if (O !== y.state.dataStartIndex || T !== y.state.dataEndIndex) {
          var C = y.state.updateId;
          y.setState(function() {
            return D({
              dataStartIndex: O,
              dataEndIndex: T
            }, b({
              props: y.props,
              dataStartIndex: O,
              dataEndIndex: T,
              updateId: C
            }, y.state));
          }), y.triggerSyncEvent({
            dataStartIndex: O,
            dataEndIndex: T
          });
        }
      }), V(y, "handleMouseEnter", function(S) {
        var O = y.getMouseInfo(S);
        if (O) {
          var T = D(D({}, O), {}, {
            isTooltipActive: !0
          });
          y.setState(T), y.triggerSyncEvent(T);
          var C = y.props.onMouseEnter;
          Y(C) && C(T, S);
        }
      }), V(y, "triggeredAfterMouseMove", function(S) {
        var O = y.getMouseInfo(S), T = O ? D(D({}, O), {}, {
          isTooltipActive: !0
        }) : {
          isTooltipActive: !1
        };
        y.setState(T), y.triggerSyncEvent(T);
        var C = y.props.onMouseMove;
        Y(C) && C(T, S);
      }), V(y, "handleItemMouseEnter", function(S) {
        y.setState(function() {
          return {
            isTooltipActive: !0,
            activeItem: S,
            activePayload: S.tooltipPayload,
            activeCoordinate: S.tooltipPosition || {
              x: S.cx,
              y: S.cy
            }
          };
        });
      }), V(y, "handleItemMouseLeave", function() {
        y.setState(function() {
          return {
            isTooltipActive: !1
          };
        });
      }), V(y, "handleMouseMove", function(S) {
        S.persist(), y.throttleTriggeredAfterMouseMove(S);
      }), V(y, "handleMouseLeave", function(S) {
        y.throttleTriggeredAfterMouseMove.cancel();
        var O = {
          isTooltipActive: !1
        };
        y.setState(O), y.triggerSyncEvent(O);
        var T = y.props.onMouseLeave;
        Y(T) && T(O, S);
      }), V(y, "handleOuterEvent", function(S) {
        var O = F5(S), T = nt(y.props, "".concat(O));
        if (O && Y(T)) {
          var C, M;
          /.*touch.*/i.test(O) ? M = y.getMouseInfo(S.changedTouches[0]) : M = y.getMouseInfo(S), T((C = M) !== null && C !== void 0 ? C : {}, S);
        }
      }), V(y, "handleClick", function(S) {
        var O = y.getMouseInfo(S);
        if (O) {
          var T = D(D({}, O), {}, {
            isTooltipActive: !0
          });
          y.setState(T), y.triggerSyncEvent(T);
          var C = y.props.onClick;
          Y(C) && C(T, S);
        }
      }), V(y, "handleMouseDown", function(S) {
        var O = y.props.onMouseDown;
        if (Y(O)) {
          var T = y.getMouseInfo(S);
          O(T, S);
        }
      }), V(y, "handleMouseUp", function(S) {
        var O = y.props.onMouseUp;
        if (Y(O)) {
          var T = y.getMouseInfo(S);
          O(T, S);
        }
      }), V(y, "handleTouchMove", function(S) {
        S.changedTouches != null && S.changedTouches.length > 0 && y.throttleTriggeredAfterMouseMove(S.changedTouches[0]);
      }), V(y, "handleTouchStart", function(S) {
        S.changedTouches != null && S.changedTouches.length > 0 && y.handleMouseDown(S.changedTouches[0]);
      }), V(y, "handleTouchEnd", function(S) {
        S.changedTouches != null && S.changedTouches.length > 0 && y.handleMouseUp(S.changedTouches[0]);
      }), V(y, "handleDoubleClick", function(S) {
        var O = y.props.onDoubleClick;
        if (Y(O)) {
          var T = y.getMouseInfo(S);
          O(T, S);
        }
      }), V(y, "handleContextMenu", function(S) {
        var O = y.props.onContextMenu;
        if (Y(O)) {
          var T = y.getMouseInfo(S);
          O(T, S);
        }
      }), V(y, "triggerSyncEvent", function(S) {
        y.props.syncId !== void 0 && df.emit(pf, y.props.syncId, S, y.eventEmitterSymbol);
      }), V(y, "applySyncEvent", function(S) {
        var O = y.props, T = O.layout, C = O.syncMethod, M = y.state.updateId, B = S.dataStartIndex, N = S.dataEndIndex;
        if (S.dataStartIndex !== void 0 || S.dataEndIndex !== void 0)
          y.setState(D({
            dataStartIndex: B,
            dataEndIndex: N
          }, b({
            props: y.props,
            dataStartIndex: B,
            dataEndIndex: N,
            updateId: M
          }, y.state)));
        else if (S.activeTooltipIndex !== void 0) {
          var j = S.chartX, $ = S.chartY, I = S.activeTooltipIndex, R = y.state, q = R.offset, k = R.tooltipTicks;
          if (!q)
            return;
          if (typeof C == "function")
            I = C(k, S);
          else if (C === "value") {
            I = -1;
            for (var L = 0; L < k.length; L++)
              if (k[L].value === S.activeLabel) {
                I = L;
                break;
              }
          }
          var H = D(D({}, q), {}, {
            x: q.left,
            y: q.top
          }), X = Math.min(j, H.x + H.width), W = Math.min($, H.y + H.height), J = k[I] && k[I].value, ye = Ld(y.state, y.props.data, I), Te = k[I] ? {
            x: T === "horizontal" ? k[I].coordinate : X,
            y: T === "horizontal" ? W : k[I].coordinate
          } : N8;
          y.setState(D(D({}, S), {}, {
            activeLabel: J,
            activeCoordinate: Te,
            activePayload: ye,
            activeTooltipIndex: I
          }));
        } else
          y.setState(S);
      }), V(y, "renderCursor", function(S) {
        var O, T = y.state, C = T.isTooltipActive, M = T.activeCoordinate, B = T.activePayload, N = T.offset, j = T.activeTooltipIndex, $ = T.tooltipAxisBandSize, I = y.getTooltipEventType(), R = (O = S.props.active) !== null && O !== void 0 ? O : C, q = y.props.layout, k = S.key || "_recharts-cursor";
        return /* @__PURE__ */ E.createElement(qj, {
          key: k,
          activeCoordinate: M,
          activePayload: B,
          activeTooltipIndex: j,
          chartName: r,
          element: S,
          isActive: R,
          layout: q,
          offset: N,
          tooltipAxisBandSize: $,
          tooltipEventType: I
        });
      }), V(y, "renderPolarAxis", function(S, O, T) {
        var C = nt(S, "type.axisType"), M = nt(y.state, "".concat(C, "Map")), B = S.type.defaultProps, N = B !== void 0 ? D(D({}, B), S.props) : S.props, j = M && M[N["".concat(C, "Id")]];
        return /* @__PURE__ */ Oe(S, D(D({}, j), {}, {
          className: ie(C, j.className),
          key: S.key || "".concat(O, "-").concat(T),
          ticks: Dt(j, !0)
        }));
      }), V(y, "renderPolarGrid", function(S) {
        var O = S.props, T = O.radialLines, C = O.polarAngles, M = O.polarRadius, B = y.state, N = B.radiusAxisMap, j = B.angleAxisMap, $ = nr(N), I = nr(j), R = I.cx, q = I.cy, k = I.innerRadius, L = I.outerRadius;
        return /* @__PURE__ */ Oe(S, {
          polarAngles: Array.isArray(C) ? C : Dt(I, !0).map(function(H) {
            return H.coordinate;
          }),
          polarRadius: Array.isArray(M) ? M : Dt($, !0).map(function(H) {
            return H.coordinate;
          }),
          cx: R,
          cy: q,
          innerRadius: k,
          outerRadius: L,
          key: S.key || "polar-grid",
          radialLines: T
        });
      }), V(y, "renderLegend", function() {
        var S = y.state.formattedGraphicalItems, O = y.props, T = O.children, C = O.width, M = O.height, B = y.props.margin || {}, N = C - (B.left || 0) - (B.right || 0), j = f_({
          children: T,
          formattedGraphicalItems: S,
          legendWidth: N,
          legendContent: c
        });
        if (!j)
          return null;
        var $ = j.item, I = Gm(j, Fj);
        return /* @__PURE__ */ Oe($, D(D({}, I), {}, {
          chartWidth: C,
          chartHeight: M,
          margin: B,
          onBBoxUpdate: y.handleLegendBBoxUpdate
        }));
      }), V(y, "renderTooltip", function() {
        var S, O = y.props, T = O.children, C = O.accessibilityLayer, M = tt(T, We);
        if (!M)
          return null;
        var B = y.state, N = B.isTooltipActive, j = B.activeCoordinate, $ = B.activePayload, I = B.activeLabel, R = B.offset, q = (S = M.props.active) !== null && S !== void 0 ? S : N;
        return /* @__PURE__ */ Oe(M, {
          viewBox: D(D({}, R), {}, {
            x: R.left,
            y: R.top
          }),
          active: q,
          label: I,
          payload: q ? $ : [],
          coordinate: j,
          accessibilityLayer: C
        });
      }), V(y, "renderBrush", function(S) {
        var O = y.props, T = O.margin, C = O.data, M = y.state, B = M.offset, N = M.dataStartIndex, j = M.dataEndIndex, $ = M.updateId;
        return /* @__PURE__ */ Oe(S, {
          key: S.key || "_recharts-brush",
          onChange: gi(y.handleBrushChange, S.props.onChange),
          data: C,
          x: z(S.props.x) ? S.props.x : B.left,
          y: z(S.props.y) ? S.props.y : B.top + B.height + B.brushBottom - (T.bottom || 0),
          width: z(S.props.width) ? S.props.width : B.width,
          startIndex: N,
          endIndex: j,
          updateId: "brush-".concat($)
        });
      }), V(y, "renderReferenceElement", function(S, O, T) {
        if (!S)
          return null;
        var C = y, M = C.clipPathId, B = y.state, N = B.xAxisMap, j = B.yAxisMap, $ = B.offset, I = S.type.defaultProps || {}, R = S.props, q = R.xAxisId, k = q === void 0 ? I.xAxisId : q, L = R.yAxisId, H = L === void 0 ? I.yAxisId : L;
        return /* @__PURE__ */ Oe(S, {
          key: S.key || "".concat(O, "-").concat(T),
          xAxis: N[k],
          yAxis: j[H],
          viewBox: {
            x: $.left,
            y: $.top,
            width: $.width,
            height: $.height
          },
          clipPathId: M
        });
      }), V(y, "renderActivePoints", function(S) {
        var O = S.item, T = S.activePoint, C = S.basePoint, M = S.childIndex, B = S.isRange, N = [], j = O.props.key, $ = O.item.type.defaultProps !== void 0 ? D(D({}, O.item.type.defaultProps), O.item.props) : O.item.props, I = $.activeDot, R = $.dataKey, q = D(D({
          index: M,
          dataKey: R,
          cx: T.x,
          cy: T.y,
          r: 4,
          fill: Rp(O.item),
          strokeWidth: 2,
          stroke: "#fff",
          payload: T.payload,
          value: T.value
        }, G(I, !1)), Oi(I));
        return N.push(_.renderActiveDot(I, q, "".concat(j, "-activePoint-").concat(M))), C ? N.push(_.renderActiveDot(I, D(D({}, q), {}, {
          cx: C.x,
          cy: C.y
        }), "".concat(j, "-basePoint-").concat(M))) : B && N.push(null), N;
      }), V(y, "renderGraphicChild", function(S, O, T) {
        var C = y.filterFormatItem(S, O, T);
        if (!C)
          return null;
        var M = y.getTooltipEventType(), B = y.state, N = B.isTooltipActive, j = B.tooltipAxis, $ = B.activeTooltipIndex, I = B.activeLabel, R = y.props.children, q = tt(R, We), k = C.props, L = k.points, H = k.isRange, X = k.baseLine, W = C.item.type.defaultProps !== void 0 ? D(D({}, C.item.type.defaultProps), C.item.props) : C.item.props, J = W.activeDot, ye = W.hide, Te = W.activeBar, Qe = W.activeShape, gr = !!(!ye && N && q && (J || Te || Qe)), Ve = {};
        M !== "axis" && q && q.props.trigger === "click" ? Ve = {
          onClick: gi(y.handleItemMouseEnter, S.props.onClick)
        } : M !== "axis" && (Ve = {
          onMouseLeave: gi(y.handleItemMouseLeave, S.props.onMouseLeave),
          onMouseEnter: gi(y.handleItemMouseEnter, S.props.onMouseEnter)
        });
        var K = /* @__PURE__ */ Oe(S, D(D({}, C.props), Ve));
        function ne(br) {
          return typeof j.dataKey == "function" ? j.dataKey(br.payload) : null;
        }
        if (gr)
          if ($ >= 0) {
            var oe, F;
            if (j.dataKey && !j.allowDuplicatedCategory) {
              var Se = typeof j.dataKey == "function" ? ne : "payload.".concat(j.dataKey.toString());
              oe = wi(L, Se, I), F = H && X && wi(X, Se, I);
            } else
              oe = L?.[$], F = H && X && X[$];
            if (Qe || Te) {
              var le = S.props.activeIndex !== void 0 ? S.props.activeIndex : $;
              return [/* @__PURE__ */ Oe(S, D(D(D({}, C.props), Ve), {}, {
                activeIndex: le
              })), null, null];
            }
            if (!re(oe))
              return [K].concat(jn(y.renderActivePoints({
                item: C,
                activePoint: oe,
                basePoint: F,
                childIndex: $,
                isRange: H
              })));
          } else {
            var Ee, Ce = (Ee = y.getItemByXY(y.state.activeCoordinate)) !== null && Ee !== void 0 ? Ee : {
              graphicalItem: K
            }, Xe = Ce.graphicalItem, er = Xe.item, Kr = er === void 0 ? S : er, ai = Xe.childIndex, hr = D(D(D({}, C.props), Ve), {}, {
              activeIndex: ai
            });
            return [/* @__PURE__ */ Oe(Kr, hr), null, null];
          }
        return H ? [K, null, null] : [K, null];
      }), V(y, "renderCustomized", function(S, O, T) {
        return /* @__PURE__ */ Oe(S, D(D({
          key: "recharts-customized-".concat(T)
        }, y.props), y.state));
      }), V(y, "renderMap", {
        CartesianGrid: {
          handler: yi,
          once: !0
        },
        ReferenceArea: {
          handler: y.renderReferenceElement
        },
        ReferenceLine: {
          handler: yi
        },
        ReferenceDot: {
          handler: y.renderReferenceElement
        },
        XAxis: {
          handler: yi
        },
        YAxis: {
          handler: yi
        },
        Brush: {
          handler: y.renderBrush,
          once: !0
        },
        Bar: {
          handler: y.renderGraphicChild
        },
        Line: {
          handler: y.renderGraphicChild
        },
        Area: {
          handler: y.renderGraphicChild
        },
        Radar: {
          handler: y.renderGraphicChild
        },
        RadialBar: {
          handler: y.renderGraphicChild
        },
        Scatter: {
          handler: y.renderGraphicChild
        },
        Pie: {
          handler: y.renderGraphicChild
        },
        Funnel: {
          handler: y.renderGraphicChild
        },
        Tooltip: {
          handler: y.renderCursor,
          once: !0
        },
        PolarGrid: {
          handler: y.renderPolarGrid,
          once: !0
        },
        PolarAngleAxis: {
          handler: y.renderPolarAxis
        },
        PolarRadiusAxis: {
          handler: y.renderPolarAxis
        },
        Customized: {
          handler: y.renderCustomized
        }
      }), y.clipPathId = "".concat((A = x.id) !== null && A !== void 0 ? A : $n("recharts"), "-clip"), y.throttleTriggeredAfterMouseMove = u3(y.triggeredAfterMouseMove, (w = x.throttleDelay) !== null && w !== void 0 ? w : 1e3 / 60), y.state = {}, y;
    }
    return Qj(_, g), Xj(_, [{
      key: "componentDidMount",
      value: function() {
        var A, w;
        this.addListener(), this.accessibilityManager.setDetails({
          container: this.container,
          offset: {
            left: (A = this.props.margin.left) !== null && A !== void 0 ? A : 0,
            top: (w = this.props.margin.top) !== null && w !== void 0 ? w : 0
          },
          coordinateList: this.state.tooltipTicks,
          mouseHandlerCallback: this.triggeredAfterMouseMove,
          layout: this.props.layout
        }), this.displayDefaultTooltip();
      }
    }, {
      key: "displayDefaultTooltip",
      value: function() {
        var A = this.props, w = A.children, y = A.data, S = A.height, O = A.layout, T = tt(w, We);
        if (T) {
          var C = T.props.defaultIndex;
          if (!(typeof C != "number" || C < 0 || C > this.state.tooltipTicks.length - 1)) {
            var M = this.state.tooltipTicks[C] && this.state.tooltipTicks[C].value, B = Ld(this.state, y, C, M), N = this.state.tooltipTicks[C].coordinate, j = (this.state.offset.top + S) / 2, $ = O === "horizontal", I = $ ? {
              x: N,
              y: j
            } : {
              y: N,
              x: j
            }, R = this.state.formattedGraphicalItems.find(function(k) {
              var L = k.item;
              return L.type.name === "Scatter";
            });
            R && (I = D(D({}, I), R.props.points[C].tooltipPosition), B = R.props.points[C].tooltipPayload);
            var q = {
              activeTooltipIndex: C,
              isTooltipActive: !0,
              activeLabel: M,
              activePayload: B,
              activeCoordinate: I
            };
            this.setState(q), this.renderCursor(T), this.accessibilityManager.setIndex(C);
          }
        }
      }
    }, {
      key: "getSnapshotBeforeUpdate",
      value: function(A, w) {
        if (!this.props.accessibilityLayer)
          return null;
        if (this.state.tooltipTicks !== w.tooltipTicks && this.accessibilityManager.setDetails({
          coordinateList: this.state.tooltipTicks
        }), this.props.layout !== A.layout && this.accessibilityManager.setDetails({
          layout: this.props.layout
        }), this.props.margin !== A.margin) {
          var y, S;
          this.accessibilityManager.setDetails({
            offset: {
              left: (y = this.props.margin.left) !== null && y !== void 0 ? y : 0,
              top: (S = this.props.margin.top) !== null && S !== void 0 ? S : 0
            }
          });
        }
        return null;
      }
    }, {
      key: "componentDidUpdate",
      value: function(A) {
        Sf([tt(A.children, We)], [tt(this.props.children, We)]) || this.displayDefaultTooltip();
      }
    }, {
      key: "componentWillUnmount",
      value: function() {
        this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel();
      }
    }, {
      key: "getTooltipEventType",
      value: function() {
        var A = tt(this.props.children, We);
        if (A && typeof A.props.shared == "boolean") {
          var w = A.props.shared ? "axis" : "item";
          return s.indexOf(w) >= 0 ? w : i;
        }
        return i;
      }
      /**
       * Get the information of mouse in chart, return null when the mouse is not in the chart
       * @param  {MousePointer} event    The event object
       * @return {Object}          Mouse data
       */
    }, {
      key: "getMouseInfo",
      value: function(A) {
        if (!this.container)
          return null;
        var w = this.container, y = w.getBoundingClientRect(), S = BS(y), O = {
          chartX: Math.round(A.pageX - S.left),
          chartY: Math.round(A.pageY - S.top)
        }, T = y.width / w.offsetWidth || 1, C = this.inRange(O.chartX, O.chartY, T);
        if (!C)
          return null;
        var M = this.state, B = M.xAxisMap, N = M.yAxisMap, j = this.getTooltipEventType(), $ = Xm(this.state, this.props.data, this.props.layout, C);
        if (j !== "axis" && B && N) {
          var I = nr(B).scale, R = nr(N).scale, q = I && I.invert ? I.invert(O.chartX) : null, k = R && R.invert ? R.invert(O.chartY) : null;
          return D(D({}, O), {}, {
            xValue: q,
            yValue: k
          }, $);
        }
        return $ ? D(D({}, O), $) : null;
      }
    }, {
      key: "inRange",
      value: function(A, w) {
        var y = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1, S = this.props.layout, O = A / y, T = w / y;
        if (S === "horizontal" || S === "vertical") {
          var C = this.state.offset, M = O >= C.left && O <= C.left + C.width && T >= C.top && T <= C.top + C.height;
          return M ? {
            x: O,
            y: T
          } : null;
        }
        var B = this.state, N = B.angleAxisMap, j = B.radiusAxisMap;
        if (N && j) {
          var $ = nr(N);
          return Zb({
            x: O,
            y: T
          }, $);
        }
        return null;
      }
    }, {
      key: "parseEventsOfWrapper",
      value: function() {
        var A = this.props.children, w = this.getTooltipEventType(), y = tt(A, We), S = {};
        y && w === "axis" && (y.props.trigger === "click" ? S = {
          onClick: this.handleClick
        } : S = {
          onMouseEnter: this.handleMouseEnter,
          onDoubleClick: this.handleDoubleClick,
          onMouseMove: this.handleMouseMove,
          onMouseLeave: this.handleMouseLeave,
          onTouchMove: this.handleTouchMove,
          onTouchStart: this.handleTouchStart,
          onTouchEnd: this.handleTouchEnd,
          onContextMenu: this.handleContextMenu
        });
        var O = Oi(this.props, this.handleOuterEvent);
        return D(D({}, O), S);
      }
    }, {
      key: "addListener",
      value: function() {
        df.on(pf, this.handleReceiveSyncEvent);
      }
    }, {
      key: "removeListener",
      value: function() {
        df.removeListener(pf, this.handleReceiveSyncEvent);
      }
    }, {
      key: "filterFormatItem",
      value: function(A, w, y) {
        for (var S = this.state.formattedGraphicalItems, O = 0, T = S.length; O < T; O++) {
          var C = S[O];
          if (C.item === A || C.props.key === A.key || w === Rt(C.item.type) && y === C.childIndex)
            return C;
        }
        return null;
      }
    }, {
      key: "renderClipPath",
      value: function() {
        var A = this.clipPathId, w = this.state.offset, y = w.left, S = w.top, O = w.height, T = w.width;
        return /* @__PURE__ */ E.createElement("defs", null, /* @__PURE__ */ E.createElement("clipPath", {
          id: A
        }, /* @__PURE__ */ E.createElement("rect", {
          x: y,
          y: S,
          height: O,
          width: T
        })));
      }
    }, {
      key: "getXScales",
      value: function() {
        var A = this.state.xAxisMap;
        return A ? Object.entries(A).reduce(function(w, y) {
          var S = Hm(y, 2), O = S[0], T = S[1];
          return D(D({}, w), {}, V({}, O, T.scale));
        }, {}) : null;
      }
    }, {
      key: "getYScales",
      value: function() {
        var A = this.state.yAxisMap;
        return A ? Object.entries(A).reduce(function(w, y) {
          var S = Hm(y, 2), O = S[0], T = S[1];
          return D(D({}, w), {}, V({}, O, T.scale));
        }, {}) : null;
      }
    }, {
      key: "getXScaleByAxisId",
      value: function(A) {
        var w;
        return (w = this.state.xAxisMap) === null || w === void 0 || (w = w[A]) === null || w === void 0 ? void 0 : w.scale;
      }
    }, {
      key: "getYScaleByAxisId",
      value: function(A) {
        var w;
        return (w = this.state.yAxisMap) === null || w === void 0 || (w = w[A]) === null || w === void 0 ? void 0 : w.scale;
      }
    }, {
      key: "getItemByXY",
      value: function(A) {
        var w = this.state, y = w.formattedGraphicalItems, S = w.activeItem;
        if (y && y.length)
          for (var O = 0, T = y.length; O < T; O++) {
            var C = y[O], M = C.props, B = C.item, N = B.type.defaultProps !== void 0 ? D(D({}, B.type.defaultProps), B.props) : B.props, j = Rt(B.type);
            if (j === "Bar") {
              var $ = (M.data || []).find(function(k) {
                return HP(A, k);
              });
              if ($)
                return {
                  graphicalItem: C,
                  payload: $
                };
            } else if (j === "RadialBar") {
              var I = (M.data || []).find(function(k) {
                return Zb(A, k);
              });
              if (I)
                return {
                  graphicalItem: C,
                  payload: I
                };
            } else if (ts(C, S) || rs(C, S) || La(C, S)) {
              var R = hE({
                graphicalItem: C,
                activeTooltipItem: S,
                itemData: N.data
              }), q = N.activeIndex === void 0 ? R : N.activeIndex;
              return {
                graphicalItem: D(D({}, C), {}, {
                  childIndex: q
                }),
                payload: La(C, S) ? N.data[R] : C.props.data[R]
              };
            }
          }
        return null;
      }
    }, {
      key: "render",
      value: function() {
        var A = this;
        if (!ch(this))
          return null;
        var w = this.props, y = w.children, S = w.className, O = w.width, T = w.height, C = w.style, M = w.compact, B = w.title, N = w.desc, j = Gm(w, zj), $ = G(j, !1);
        if (M)
          return /* @__PURE__ */ E.createElement(Bm, {
            state: this.state,
            width: this.props.width,
            height: this.props.height,
            clipPathId: this.clipPathId
          }, /* @__PURE__ */ E.createElement(Tf, Zr({}, $, {
            width: O,
            height: T,
            title: B,
            desc: N
          }), this.renderClipPath(), fh(y, this.renderMap)));
        if (this.props.accessibilityLayer) {
          var I, R;
          $.tabIndex = (I = this.props.tabIndex) !== null && I !== void 0 ? I : 0, $.role = (R = this.props.role) !== null && R !== void 0 ? R : "application", $.onKeyDown = function(k) {
            A.accessibilityManager.keyboardEvent(k);
          }, $.onFocus = function() {
            A.accessibilityManager.focus();
          };
        }
        var q = this.parseEventsOfWrapper();
        return /* @__PURE__ */ E.createElement(Bm, {
          state: this.state,
          width: this.props.width,
          height: this.props.height,
          clipPathId: this.clipPathId
        }, /* @__PURE__ */ E.createElement("div", Zr({
          className: ie("recharts-wrapper", S),
          style: D({
            position: "relative",
            cursor: "default",
            width: O,
            height: T
          }, C)
        }, q, {
          ref: function(L) {
            A.container = L;
          }
        }), /* @__PURE__ */ E.createElement(Tf, Zr({}, $, {
          width: O,
          height: T,
          title: B,
          desc: N,
          style: ik
        }), this.renderClipPath(), fh(y, this.renderMap)), this.renderLegend(), this.renderTooltip()));
      }
    }]);
  })(ty);
  V(m, "displayName", r), V(m, "defaultProps", D({
    layout: "horizontal",
    stackOffset: "none",
    barCategoryGap: "10%",
    barGap: 4,
    margin: {
      top: 5,
      right: 5,
      bottom: 5,
      left: 5
    },
    reverseStackOrder: !1,
    syncMethod: "index"
  }, f)), V(m, "getDerivedStateFromProps", function(g, _) {
    var x = g.dataKey, A = g.data, w = g.children, y = g.width, S = g.height, O = g.layout, T = g.stackOffset, C = g.margin, M = _.dataStartIndex, B = _.dataEndIndex;
    if (_.updateId === void 0) {
      var N = Ym(g);
      return D(D(D({}, N), {}, {
        updateId: 0
      }, b(D(D({
        props: g
      }, N), {}, {
        updateId: 0
      }), _)), {}, {
        prevDataKey: x,
        prevData: A,
        prevWidth: y,
        prevHeight: S,
        prevLayout: O,
        prevStackOffset: T,
        prevMargin: C,
        prevChildren: w
      });
    }
    if (x !== _.prevDataKey || A !== _.prevData || y !== _.prevWidth || S !== _.prevHeight || O !== _.prevLayout || T !== _.prevStackOffset || !en(C, _.prevMargin)) {
      var j = Ym(g), $ = {
        // (chartX, chartY) are (0,0) in default state, but we want to keep the last mouse position to avoid
        // any flickering
        chartX: _.chartX,
        chartY: _.chartY,
        // The tooltip should stay active when it was active in the previous render. If this is not
        // the case, the tooltip disappears and immediately re-appears, causing a flickering effect
        isTooltipActive: _.isTooltipActive
      }, I = D(D({}, Xm(_, A, O)), {}, {
        updateId: _.updateId + 1
      }), R = D(D(D({}, j), $), I);
      return D(D(D({}, R), b(D({
        props: g
      }, R), _)), {}, {
        prevDataKey: x,
        prevData: A,
        prevWidth: y,
        prevHeight: S,
        prevLayout: O,
        prevStackOffset: T,
        prevMargin: C,
        prevChildren: w
      });
    }
    if (!Sf(w, _.prevChildren)) {
      var q, k, L, H, X = tt(w, xn), W = X && (q = (k = X.props) === null || k === void 0 ? void 0 : k.startIndex) !== null && q !== void 0 ? q : M, J = X && (L = (H = X.props) === null || H === void 0 ? void 0 : H.endIndex) !== null && L !== void 0 ? L : B, ye = W !== M || J !== B, Te = !re(A), Qe = Te && !ye ? _.updateId : _.updateId + 1;
      return D(D({
        updateId: Qe
      }, b(D(D({
        props: g
      }, _), {}, {
        updateId: Qe,
        dataStartIndex: W,
        dataEndIndex: J
      }), _)), {}, {
        prevChildren: w,
        dataStartIndex: W,
        dataEndIndex: J
      });
    }
    return null;
  }), V(m, "renderActiveDot", function(g, _, x) {
    var A;
    return /* @__PURE__ */ ht(g) ? A = /* @__PURE__ */ Oe(g, _) : Y(g) ? A = g(_) : A = /* @__PURE__ */ E.createElement(Yo, _), /* @__PURE__ */ E.createElement(se, {
      className: "recharts-active-dot",
      key: x
    }, A);
  });
  var v = /* @__PURE__ */ Ao(function(_, x) {
    return /* @__PURE__ */ E.createElement(m, Zr({}, _, {
      ref: x
    }));
  });
  return v.displayName = m.displayName, v;
}, qd = Xp({
  chartName: "BarChart",
  GraphicalChild: Ht,
  defaultTooltipEventType: "axis",
  validateTooltipEventTypes: ["axis", "item"],
  axisComponents: [{
    axisType: "xAxis",
    AxisComp: Gt
  }, {
    axisType: "yAxis",
    AxisComp: Pt
  }],
  formatAxisMap: Y_
}), k8 = Xp({
  chartName: "PieChart",
  GraphicalChild: jt,
  validateTooltipEventTypes: ["item"],
  defaultTooltipEventType: "item",
  legendContent: "children",
  axisComponents: [{
    axisType: "angleAxis",
    AxisComp: es
  }, {
    axisType: "radiusAxis",
    AxisComp: Zo
  }],
  formatAxisMap: oO,
  defaultProps: {
    layout: "centric",
    startAngle: 0,
    endAngle: 360,
    cx: "50%",
    cy: "50%",
    innerRadius: 0,
    outerRadius: "80%"
  }
}), Zm = Xp({
  chartName: "AreaChart",
  GraphicalChild: Ot,
  axisComponents: [{
    axisType: "xAxis",
    AxisComp: Gt
  }, {
    axisType: "yAxis",
    AxisComp: Pt
  }],
  formatAxisMap: Y_
});
const hk = [
  { id: "fleet-manager", title: "Fleet Manager", subtitle: "Asset & Operations", description: "Oversees fleet assets, maintenance, vehicle lifecycle, and operational efficiency.", color: "#2563EB", icon: At, allowedScreens: ["dashboard", "vehicles", "drivers", "maintenance", "settings"], landingScreen: "dashboard", demoUser: "Michael Karanja", demoEmail: "michael@transitops.co.ke" },
  { id: "driver", title: "Driver", subtitle: "Trip Operations", description: "Creates trips, assigns vehicles and drivers, and monitors active deliveries.", color: "#0891B2", icon: Ga, allowedScreens: ["dashboard", "trips", "vehicles"], landingScreen: "trips", demoUser: "Sarah Otieno", demoEmail: "sarah@transitops.co.ke" },
  { id: "safety-officer", title: "Safety Officer", subtitle: "Compliance & Safety", description: "Ensures driver compliance, tracks license validity, and monitors safety scores.", color: "#059669", icon: cy, allowedScreens: ["dashboard", "drivers", "safety"], landingScreen: "safety", demoUser: "Grace Njeri", demoEmail: "grace@transitops.co.ke" },
  { id: "financial-analyst", title: "Financial Analyst", subtitle: "Finance & Analytics", description: "Reviews operational expenses, fuel consumption, maintenance costs, and profitability.", color: "#7C3AED", icon: wo, allowedScreens: ["dashboard", "fuel", "reports", "maintenance"], landingScreen: "reports", demoUser: "Richard Mutua", demoEmail: "richard@transitops.co.ke" }
], bk = [
  { id: "V-001", reg: "KAA 123A", name: "Mercedes Actros", type: "Heavy Truck", capacity: "30 T", capacityTons: 30, odometer: "124,350 km", odoKm: 124350, acquisitionCost: 145e3, revenue: 68e3, status: "Available", fuel: "Diesel", year: 2021, driverId: null, region: "Nairobi" },
  { id: "V-002", reg: "KBB 456B", name: "Volvo FH16", type: "Heavy Truck", capacity: "35 T", capacityTons: 35, odometer: "89,240 km", odoKm: 89240, acquisitionCost: 162e3, revenue: 82e3, status: "On Trip", fuel: "Diesel", year: 2022, driverId: "D-002", region: "Mombasa" },
  { id: "V-003", reg: "KCC 789C", name: "MAN TGX", type: "Heavy Truck", capacity: "28 T", capacityTons: 28, odometer: "201,180 km", odoKm: 201180, acquisitionCost: 138500, revenue: 54e3, status: "In Shop", fuel: "Diesel", year: 2019, driverId: null, region: "Nairobi" },
  { id: "V-004", reg: "KDD 012D", name: "Isuzu NQR", type: "Medium Truck", capacity: "7 T", capacityTons: 7, odometer: "67,920 km", odoKm: 67920, acquisitionCost: 58e3, revenue: 38e3, status: "Available", fuel: "Diesel", year: 2023, driverId: null, region: "Kisumu" },
  { id: "V-005", reg: "KEE 345E", name: "Toyota Land Cruiser", type: "SUV", capacity: "0.8 T", capacityTons: 0.8, odometer: "43,100 km", odoKm: 43100, acquisitionCost: 72e3, revenue: 29e3, status: "On Trip", fuel: "Diesel", year: 2022, driverId: "D-004", region: "Mombasa" },
  { id: "V-006", reg: "KFF 678F", name: "Scania R500", type: "Heavy Truck", capacity: "32 T", capacityTons: 32, odometer: "345,670 km", odoKm: 345670, acquisitionCost: 155e3, revenue: 0, status: "Retired", fuel: "Diesel", year: 2016, driverId: null, region: "Eldoret" },
  { id: "V-007", reg: "KGG 901G", name: "Ford Transit", type: "Van", capacity: "2 T", capacityTons: 2, odometer: "28,440 km", odoKm: 28440, acquisitionCost: 42e3, revenue: 24e3, status: "Available", fuel: "Petrol", year: 2023, driverId: null, region: "Nairobi" },
  { id: "V-008", reg: "KHH 234H", name: "DAF XF", type: "Heavy Truck", capacity: "30 T", capacityTons: 30, odometer: "156,200 km", odoKm: 156200, acquisitionCost: 148e3, revenue: 61e3, status: "In Shop", fuel: "Diesel", year: 2020, driverId: null, region: "Nakuru" }
], vk = [
  { id: "D-001", name: "James Mwangi", license: "DL-2019-00412", category: "Class C", expiry: "2025-08-15", safety: 94, status: "Available", trips: 312, phone: "+254 712 345678" },
  { id: "D-002", name: "Sarah Otieno", license: "DL-2020-00891", category: "Class C", expiry: "2026-03-22", safety: 98, status: "On Trip", trips: 241, phone: "+254 723 456789" },
  { id: "D-003", name: "Peter Kamau", license: "DL-2018-00234", category: "Class B", expiry: "2025-09-10", safety: 87, status: "Available", trips: 189, phone: "+254 734 567890" },
  { id: "D-004", name: "Grace Njeri", license: "DL-2021-01245", category: "Class B", expiry: "2026-11-05", safety: 96, status: "On Trip", trips: 156, phone: "+254 745 678901" },
  { id: "D-005", name: "David Odhiambo", license: "DL-2017-00078", category: "Class C", expiry: "2025-07-28", safety: 79, status: "Off Duty", trips: 428, phone: "+254 756 789012" },
  { id: "D-006", name: "Faith Wanjiku", license: "DL-2022-01890", category: "Class A", expiry: "2027-02-14", safety: 92, status: "Available", trips: 98, phone: "+254 767 890123" },
  { id: "D-007", name: "Collins Ouma", license: "DL-2016-00045", category: "Class C", expiry: "2025-06-30", safety: 65, status: "Suspended", trips: 534, phone: "+254 778 901234" }
], mk = [
  { id: "TR-2024-0891", from: "Nairobi", to: "Mombasa", vehicleId: "V-002", vehicleReg: "KBB 456B", driverId: "D-002", driverName: "Sarah Otieno", cargo: "Electronics", weight: 18, distance: "485 km", status: "Active", date: "2025-07-12", eta: "2025-07-13" },
  { id: "TR-2024-0892", from: "Nairobi", to: "Kisumu", vehicleId: "V-005", vehicleReg: "KEE 345E", driverId: "D-004", driverName: "Grace Njeri", cargo: "Produce", weight: 0.6, distance: "350 km", status: "Active", date: "2025-07-12", eta: "2025-07-12" },
  { id: "TR-2024-0893", from: "Mombasa", to: "Dar es Salaam", vehicleId: "V-001", vehicleReg: "KAA 123A", driverId: "D-001", driverName: "James Mwangi", cargo: "Machinery", weight: 22, distance: "520 km", status: "Pending", date: "2025-07-13", eta: "2025-07-14" },
  { id: "TR-2024-0890", from: "Nairobi", to: "Eldoret", vehicleId: "V-007", vehicleReg: "KGG 901G", driverId: "D-005", driverName: "David Odhiambo", cargo: "Textiles", weight: 1.8, distance: "312 km", status: "Completed", date: "2025-07-11", eta: "2025-07-11" },
  { id: "TR-2024-0889", from: "Mombasa", to: "Nairobi", vehicleId: "V-001", vehicleReg: "KAA 123A", driverId: "D-006", driverName: "Faith Wanjiku", cargo: "Raw Materials", weight: 25, distance: "485 km", status: "Completed", date: "2025-07-10", eta: "2025-07-11" },
  { id: "TR-2024-0888", from: "Nairobi", to: "Kigali", vehicleId: "V-002", vehicleReg: "KBB 456B", driverId: "D-007", driverName: "Collins Ouma", cargo: "Pharmaceuticals", weight: 3, distance: "1150 km", status: "Cancelled", date: "2025-07-09", eta: "—" }
], yk = [
  { id: "MO-001", vehicleId: "V-003", vehicleLabel: "KCC 789C — MAN TGX", issue: "Engine overhaul & brake replacement", costNum: 4200, cost: "$4,200", status: "In Progress", started: "2025-07-08", progress: 65, mechanic: "Ali Hassan", shop: "AutoFix Garage" },
  { id: "MO-002", vehicleId: "V-008", vehicleLabel: "KHH 234H — DAF XF", issue: "Transmission rebuild", costNum: 3800, cost: "$3,800", status: "In Progress", started: "2025-07-10", progress: 30, mechanic: "John Mwenda", shop: "Diesel Tech" },
  { id: "MO-003", vehicleId: "V-001", vehicleLabel: "KAA 123A — Mercedes Actros", issue: "Scheduled 120k service", costNum: 850, cost: "$850", status: "Pending", started: "2025-07-14", progress: 0, mechanic: "Pending", shop: "Mercedes Hub" },
  { id: "MO-004", vehicleId: "V-002", vehicleLabel: "KBB 456B — Volvo FH16", issue: "Tire replacement (all 6)", costNum: 1400, cost: "$1,400", status: "Completed", started: "2025-07-05", progress: 100, mechanic: "Peter Njoroge", shop: "TirePro" }
], _k = [
  { id: "FL-0891", vehicleReg: "KBB 456B", driverName: "Sarah Otieno", liters: 180, cost: "$234", costNum: 234, station: "Total Mombasa Rd", date: "2025-07-12", odometer: "89,100 km" },
  { id: "FL-0890", vehicleReg: "KAA 123A", driverName: "James Mwangi", liters: 220, cost: "$286", costNum: 286, station: "Kenol Likoni", date: "2025-07-11", odometer: "124,100 km" },
  { id: "FL-0889", vehicleReg: "KDD 012D", driverName: "Peter Kamau", liters: 95, cost: "$123.50", costNum: 123.5, station: "Shell Kisumu", date: "2025-07-11", odometer: "67,800 km" },
  { id: "FL-0888", vehicleReg: "KGG 901G", driverName: "David Odhiambo", liters: 60, cost: "$82.80", costNum: 82.8, station: "Total Thika Rd", date: "2025-07-10", odometer: "28,300 km" },
  { id: "FL-0887", vehicleReg: "KEE 345E", driverName: "Grace Njeri", liters: 75, cost: "$97.50", costNum: 97.5, station: "Shell Westlands", date: "2025-07-10", odometer: "42,980 km" }
], xk = [
  { month: "Feb", util: 71, fuel: 18400, maint: 6200 },
  { month: "Mar", util: 75, fuel: 19100, maint: 4800 },
  { month: "Apr", util: 68, fuel: 17800, maint: 9100 },
  { month: "May", util: 82, fuel: 21300, maint: 3400 },
  { month: "Jun", util: 79, fuel: 20400, maint: 5600 },
  { month: "Jul", util: 84, fuel: 22100, maint: 8200 }
], Sk = [
  { month: "Feb", score: 84 },
  { month: "Mar", score: 86 },
  { month: "Apr", score: 82 },
  { month: "May", score: 88 },
  { month: "Jun", score: 87 },
  { month: "Jul", score: 87 }
], Vt = /* @__PURE__ */ new Date("2025-07-12");
function Si(e) {
  return new Date(e) < Vt;
}
function je(e) {
  return "$" + e.toLocaleString("en-US", { maximumFractionDigits: 0 });
}
function Yp(e) {
  return e.toFixed(1) + "%";
}
let Ak = 1e3;
function _i(e) {
  return `${e}-${++Ak}`;
}
function cs(e, t) {
  if (!e.length) return;
  const r = Object.keys(e[0]), n = [r.join(","), ...e.map((i) => r.map((o) => `"${i[o] ?? ""}"`).join(","))].join(`
`), a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([n], { type: "text/csv" })), a.download = t, a.click();
}
const Tk = {
  Available: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "On Trip": "bg-blue-50 text-blue-700 border border-blue-200",
  "In Shop": "bg-amber-50 text-amber-700 border border-amber-200",
  Retired: "bg-slate-100 text-slate-500 border border-slate-200",
  "Off Duty": "bg-slate-100 text-slate-500 border border-slate-200",
  Suspended: "bg-red-50 text-red-700 border border-red-200",
  Active: "bg-blue-50 text-blue-700 border border-blue-200",
  Pending: "bg-amber-50 text-amber-700 border border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  Cancelled: "bg-red-50 text-red-700 border border-red-200",
  "In Progress": "bg-blue-50 text-blue-700 border border-blue-200"
};
function Ft({ status: e }) {
  return /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl0", _fgB: 1783845435687, _fgD: !0, className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${Tk[e] ?? "bg-slate-100 text-slate-600"}`, "data-fg-d3bl0": ":0:/src/app/App.tsx:158:10:13846:161:e:span:x:1", children: e });
}
function Q({ label: e, value: t, sub: r, icon: n, trend: a, trendUp: i, color: o = "blue" }) {
  const s = { blue: "bg-blue-50 text-blue-600", green: "bg-emerald-50 text-emerald-600", amber: "bg-amber-50 text-amber-600", red: "bg-red-50 text-red-600", purple: "bg-purple-50 text-purple-600", cyan: "bg-cyan-50 text-cyan-600" };
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl2", _fgB: 1783845435687, _fgD: !0, className: "bg-card rounded-xl border border-border p-5 flex flex-col gap-3 hover:shadow-md transition-shadow", "data-fg-d3bl2": ":0:/src/app/App.tsx:165:5:14563:785:e:div:ete:1", children: [
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl3", _fgB: 1783845435687, className: "flex items-start justify-between", "data-fg-d3bl3": ":0:/src/app/App.tsx:166:7:14685:409:e:div:etx", children: [
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl4", _fgB: 1783845435687, className: `w-9 h-9 rounded-lg flex items-center justify-center ${s[o] ?? s.blue}`, "data-fg-d3bl4": ":0:/src/app/App.tsx:167:9:14744:119:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: n, _fgS: "d3bl5", _fgB: 1783845435687, size: 18, "data-fg-d3bl5": ":0:/src/app/App.tsx:167:104:14839:18:e:Icon" }) }),
      a && /* @__PURE__ */ P(d, { _fgT: "span", _fgS: "d3bl7", _fgB: 1783845435687, className: `flex items-center gap-0.5 text-xs font-medium ${i ? "text-emerald-600" : "text-red-500"}`, "data-fg-d3bl7": ":0:/src/app/App.tsx:168:19:14882:198:e:span:xx", children: [
        i ? /* @__PURE__ */ h(d, { _fgT: H8, _fgS: "d3bl9", _fgB: 1783845435687, size: 13, "data-fg-d3bl9": ":0:node_modules/lucide-react:168:145:15008:26:e:ArrowUpRight::::::CDfy" }) : /* @__PURE__ */ h(d, { _fgT: W8, _fgS: "d3bl10", _fgB: 1783845435687, size: 13, "data-fg-d3bl10": ":0:node_modules/lucide-react:168:174:15037:28:e:ArrowDownRight::::::0e1" }),
        a
      ] })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl12", _fgB: 1783845435687, "data-fg-d3bl12": ":0:/src/app/App.tsx:170:7:15101:236:e:div:etetx", children: [
      /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl13", _fgB: 1783845435687, className: "text-2xl font-bold tracking-tight", "data-fg-d3bl13": ":0:/src/app/App.tsx:171:9:15115:60:e:p:x", children: t }),
      /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl15", _fgB: 1783845435687, className: "text-sm text-muted-foreground mt-0.5", "data-fg-d3bl15": ":0:/src/app/App.tsx:172:9:15184:63:e:p:x", children: e }),
      r && /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl18", _fgB: 1783845435687, className: "text-xs text-muted-foreground mt-1", "data-fg-d3bl18": ":0:/src/app/App.tsx:173:17:15264:59:e:p:x", children: r })
    ] })
  ] });
}
function Qt({ title: e, sub: t, action: r }) {
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl20", _fgB: 1783845435687, _fgD: !0, className: "flex items-start justify-between mb-6", "data-fg-d3bl20": ":0:/src/app/App.tsx:180:5:15479:215:e:div:etx:1", children: [
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl21", _fgB: 1783845435687, "data-fg-d3bl21": ":0:/src/app/App.tsx:181:7:15541:127:e:div:ex", children: [
      /* @__PURE__ */ h(d, { _fgT: "h2", _fgS: "d3bl22", _fgB: 1783845435687, className: "text-xl font-bold", "data-fg-d3bl22": ":0:/src/app/App.tsx:181:12:15546:46:e:h2:x", children: e }),
      t && /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl25", _fgB: 1783845435687, className: "text-sm text-muted-foreground mt-0.5", "data-fg-d3bl25": ":0:/src/app/App.tsx:181:66:15600:61:e:p:x", children: t })
    ] }),
    r
  ] });
}
function Pe({ children: e, className: t = "" }) {
  return /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl28", _fgB: 1783845435687, _fgD: !0, className: `bg-card rounded-xl border border-border ${t}`, "data-fg-d3bl28": ":0:/src/app/App.tsx:187:10:15808:88:e:div:c:1", children: e });
}
function ee({ children: e }) {
  return /* @__PURE__ */ h(d, { _fgT: "th", _fgS: "d3bl30", _fgB: 1783845435687, _fgD: !0, className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide bg-slate-50 border-b border-border whitespace-nowrap", "data-fg-d3bl30": ":0:/src/app/App.tsx:190:10:15968:172:e:th:c:1", children: e });
}
function te({ children: e, className: t = "" }) {
  return /* @__PURE__ */ h(d, { _fgT: "td", _fgS: "d3bl32", _fgB: 1783845435687, _fgD: !0, className: `px-4 py-3.5 border-b border-border/60 align-middle ${t}`, "data-fg-d3bl32": ":0:/src/app/App.tsx:193:10:16248:97:e:td:c:1", children: e });
}
function de({ icon: e, label: t, variant: r = "ghost", onClick: n, disabled: a }) {
  return /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl34", _fgB: 1783845435687, _fgD: !0, onClick: n, disabled: a, className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed ${{ ghost: "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-slate-300", primary: "bg-[#2563EB] text-white hover:bg-blue-700", danger: "bg-red-50 border border-red-200 text-red-600 hover:bg-red-100", success: "bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100" }[r]}`, "data-fg-d3bl34": ":0:/src/app/App.tsx:198:5:16906:269:e:button:xx:1", children: [
    e && /* @__PURE__ */ h(d, { _fgT: e, _fgS: "d3bl36", _fgB: 1783845435687, size: 13, "data-fg-d3bl36": ":0:/src/app/App.tsx:199:16:17135:18:e:Icon" }),
    t
  ] });
}
function us({ placeholder: e = "Search...", value: t, onChange: r }) {
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl38", _fgB: 1783845435687, _fgD: !0, className: "relative", "data-fg-d3bl38": ":0:/src/app/App.tsx:205:5:17341:444:e:div:ete:1", children: [
    /* @__PURE__ */ h(d, { _fgT: ly, _fgS: "d3bl39", _fgB: 1783845435687, size: 14, className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground", "data-fg-d3bl39": ":0:node_modules/lucide-react:206:7:17374:95:e:Search::::::B9rK" }),
    /* @__PURE__ */ h(d, { _fgT: "input", _fgS: "d3bl40", _fgB: 1783845435687, value: t, onChange: (n) => r?.(n.target.value), className: "pl-8 pr-4 py-2 bg-card border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-52 transition-all", placeholder: e, "data-fg-d3bl40": ":0:/src/app/App.tsx:207:7:17476:298:e:input" })
  ] });
}
function ke({ label: e, error: t, ...r }) {
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl41", _fgB: 1783845435687, _fgD: !0, "data-fg-d3bl41": ":0:/src/app/App.tsx:213:5:17936:525:e:div:xtetx:1", children: [
    e && /* @__PURE__ */ h(d, { _fgT: "label", _fgS: "d3bl43", _fgB: 1783845435687, className: "text-xs font-semibold text-muted-foreground block mb-1.5", "data-fg-d3bl43": ":0:/src/app/App.tsx:214:17:17958:91:e:label:x", children: e }),
    /* @__PURE__ */ h(d, { _fgT: "input", _fgS: "d3bl45", _fgB: 1783845435687, ...r, className: `w-full px-3 py-2.5 border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 transition-all ${t ? "border-red-300 focus:ring-red-500/20" : "border-border focus:ring-blue-500/20 focus:border-blue-400"} ${r.className ?? ""}`, "data-fg-d3bl45": ":0:/src/app/App.tsx:215:7:18057:272:e:input" }),
    t && /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl47", _fgB: 1783845435687, className: "text-xs text-red-600 mt-1 flex items-center gap-1", "data-fg-d3bl47": ":0:/src/app/App.tsx:216:17:18346:103:e:p:ex", children: [
      /* @__PURE__ */ h(d, { _fgT: cr, _fgS: "d3bl48", _fgB: 1783845435687, size: 11, "data-fg-d3bl48": ":0:node_modules/lucide-react:216:82:18411:27:e:AlertTriangle::::::Ruk" }),
      t
    ] })
  ] });
}
function hf({ label: e, children: t, ...r }) {
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl50", _fgB: 1783845435687, _fgD: !0, "data-fg-d3bl50": ":0:/src/app/App.tsx:222:5:18602:331:e:div:xte:1", children: [
    e && /* @__PURE__ */ h(d, { _fgT: "label", _fgS: "d3bl52", _fgB: 1783845435687, className: "text-xs font-semibold text-muted-foreground block mb-1.5", "data-fg-d3bl52": ":0:/src/app/App.tsx:223:17:18624:91:e:label:x", children: e }),
    /* @__PURE__ */ h(d, { _fgT: "select", _fgS: "d3bl54", _fgB: 1783845435687, ...r, className: `w-full px-3 py-2.5 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${r.className ?? ""}`, "data-fg-d3bl54": ":0:/src/app/App.tsx:224:7:18723:199:e:select:c", children: t })
  ] });
}
function $r({ icon: e, title: t, sub: r, action: n }) {
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl56", _fgB: 1783845435687, _fgD: !0, className: "flex flex-col items-center justify-center py-20 text-center", "data-fg-d3bl56": ":0:/src/app/App.tsx:230:5:19083:415:e:div:etetetx:1", children: [
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl57", _fgB: 1783845435687, className: "w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4", "data-fg-d3bl57": ":0:/src/app/App.tsx:231:7:19167:141:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: e, _fgS: "d3bl58", _fgB: 1783845435687, size: 24, className: "text-slate-400", "data-fg-d3bl58": ":0:/src/app/App.tsx:231:97:19257:45:e:Icon" }) }),
    /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl59", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl59": ":0:/src/app/App.tsx:232:7:19315:42:e:h3:x", children: t }),
    /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl61", _fgB: 1783845435687, className: "text-sm text-muted-foreground mt-1 max-w-xs", "data-fg-d3bl61": ":0:/src/app/App.tsx:233:7:19364:68:e:p:x", children: r }),
    n && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl64", _fgB: 1783845435687, className: "mt-4", "data-fg-d3bl64": ":0:/src/app/App.tsx:234:18:19450:36:e:div:x", children: n })
  ] });
}
function Ha({ title: e, onClose: t, children: r }) {
  return /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl66", _fgB: 1783845435687, _fgD: !0, className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4", "data-fg-d3bl66": ":0:/src/app/App.tsx:240:5:19635:535:e:div:e:1", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl67", _fgB: 1783845435687, className: "bg-card rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto", "data-fg-d3bl67": ":0:/src/app/App.tsx:241:7:19744:415:e:div:etc", children: [
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl68", _fgB: 1783845435687, className: "flex items-center justify-between p-5 border-b border-border", "data-fg-d3bl68": ":0:/src/app/App.tsx:242:9:19846:281:e:div:ete", children: [
      /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl69", _fgB: 1783845435687, className: "font-bold text-lg", "data-fg-d3bl69": ":0:/src/app/App.tsx:243:11:19935:46:e:h3:x", children: e }),
      /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl71", _fgB: 1783845435687, onClick: t, className: "p-1.5 hover:bg-slate-100 rounded-lg text-muted-foreground", "data-fg-d3bl71": ":0:/src/app/App.tsx:244:11:19992:120:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Va, _fgS: "d3bl72", _fgB: 1783845435687, size: 15, "data-fg-d3bl72": ":0:node_modules/lucide-react:244:107:20088:15:e:X::::::TvS" }) })
    ] }),
    r
  ] }) });
}
function wk({ label: e }) {
  return /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl74", _fgB: 1783845435687, _fgD: !0, disabled: !0, className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-card border border-border text-slate-300 cursor-not-allowed", "data-fg-d3bl74": ":0:/src/app/App.tsx:253:5:20245:315:e:button:exe:1", children: [
    /* @__PURE__ */ h(d, { _fgT: Wd, _fgS: "d3bl75", _fgB: 1783845435687, size: 11, "data-fg-d3bl75": ":0:node_modules/lucide-react:254:7:20420:18:e:Lock::::::D0Cv" }),
    e,
    /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl77", _fgB: 1783845435687, className: "ml-1 bg-slate-100 text-slate-400 text-[10px] px-1.5 py-0.5 rounded-full", "data-fg-d3bl77": ":0:/src/app/App.tsx:254:32:20445:101:e:span:t", children: "Soon" })
  ] });
}
function zn(e) {
  return e.split(" ").map((t) => t[0]).join("").slice(0, 2);
}
function Ok({ vehicles: e, drivers: t, trips: r, role: n }) {
  const [a, i] = Z("All"), [o, s] = Z("All"), [l, c] = Z("All"), u = ["All", ...Array.from(new Set(e.map((T) => T.type)))], f = ["All", ...Array.from(new Set(e.map((T) => T.region)))], p = Fd(() => e.filter(
    (T) => (a === "All" || T.type === a) && (o === "All" || T.status === o) && (l === "All" || T.region === l)
  ), [e, a, o, l]), b = p.filter((T) => T.status !== "Retired").length, m = p.filter((T) => T.status === "Available").length, v = p.filter((T) => T.status === "In Shop").length, g = p.filter((T) => T.status === "On Trip").length, _ = r.filter((T) => T.status === "Active").length, x = r.filter((T) => T.status === "Pending").length, A = t.filter((T) => T.status === "On Trip" || T.status === "Available").length, w = b > 0 ? Math.round(g / b * 100) : 0, y = [
    { name: "Available", value: p.filter((T) => T.status === "Available").length, color: "#22C55E" },
    { name: "On Trip", value: p.filter((T) => T.status === "On Trip").length, color: "#2563EB" },
    { name: "In Shop", value: p.filter((T) => T.status === "In Shop").length, color: "#F59E0B" },
    { name: "Retired", value: p.filter((T) => T.status === "Retired").length, color: "#94A3B8" }
  ].filter((T) => T.value > 0), S = "px-3 py-2 bg-card border border-border rounded-lg text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/20", O = t.filter((T) => Math.ceil((new Date(T.expiry).getTime() - Vt.getTime()) / 864e5) < 30);
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl79", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl79": ":0:/src/app/App.tsx:295:5:22736:12099:e:div:etxtxtxtxtxtxtxtxtxtx:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl80",
        _fgB: 1783845435687,
        title: n.id === "driver" ? "My Dispatch Overview" : n.id === "safety-officer" ? "Safety & Compliance Overview" : n.id === "financial-analyst" ? "Financial Operations Overview" : "Fleet Operations Overview",
        sub: "Live snapshot — July 12, 2025",
        action: /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl81", _fgB: 1783845435687, icon: wx, label: "Refresh", "data-fg-d3bl81": ":0:/src/app/App.tsx:299:17:23069:40:e:Btn::::::B95h" }),
        "data-fg-d3bl80": ":0:/src/app/App.tsx:296:7:22770:349:e:SectionHeader::::::w7H"
      }
    ),
    (n.id === "fleet-manager" || n.id === "financial-analyst") && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl84", _fgB: 1783845435687, className: "flex flex-wrap gap-3 p-4 bg-card rounded-xl border border-border", "data-fg-d3bl84": ":0:/src/app/App.tsx:304:9:23281:1075:e:div:etetetetx", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl85", _fgB: 1783845435687, className: "flex items-center gap-2", "data-fg-d3bl85": ":0:/src/app/App.tsx:305:11:23374:177:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: ux, _fgS: "d3bl86", _fgB: 1783845435687, size: 13, className: "text-muted-foreground", "data-fg-d3bl86": ":0:node_modules/lucide-react:305:52:23415:54:e:Filter::::::BVUM" }),
        /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl87", _fgB: 1783845435687, className: "text-xs font-semibold text-muted-foreground", "data-fg-d3bl87": ":0:/src/app/App.tsx:305:106:23469:76:e:span:t", children: "Filter:" })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "select", _fgS: "d3bl89", _fgB: 1783845435687, value: a, onChange: (T) => i(T.target.value), className: S, "data-fg-d3bl89": ":0:/src/app/App.tsx:306:11:23562:137:e:select:x", children: u.map((T) => /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl91", _fgB: 1783845435687, "data-fg-d3bl91": ":0:/src/app/App.tsx:306:109:23660:28:e:option:x", children: T }, T)) }),
      /* @__PURE__ */ h(d, { _fgT: "select", _fgS: "d3bl93", _fgB: 1783845435687, value: o, onChange: (T) => s(T.target.value), className: S, "data-fg-d3bl93": ":0:/src/app/App.tsx:307:11:23710:189:e:select:x", children: ["All", "Available", "On Trip", "In Shop", "Retired"].map((T) => /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl95", _fgB: 1783845435687, "data-fg-d3bl95": ":0:/src/app/App.tsx:307:161:23860:28:e:option:x", children: T }, T)) }),
      /* @__PURE__ */ h(d, { _fgT: "select", _fgS: "d3bl97", _fgB: 1783845435687, value: l, onChange: (T) => c(T.target.value), className: S, "data-fg-d3bl97": ":0:/src/app/App.tsx:308:11:23910:143:e:select:x", children: f.map((T) => /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl99", _fgB: 1783845435687, "data-fg-d3bl99": ":0:/src/app/App.tsx:308:115:24014:28:e:option:x", children: T }, T)) }),
      (a !== "All" || o !== "All" || l !== "All") && /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl102", _fgB: 1783845435687, onClick: () => {
        i("All"), s("All"), c("All");
      }, className: "text-xs text-blue-600 hover:underline flex items-center gap-1", "data-fg-d3bl102": ":0:/src/app/App.tsx:310:13:24142:186:e:button:et", children: [
        /* @__PURE__ */ h(d, { _fgT: Va, _fgS: "d3bl103", _fgB: 1783845435687, size: 11, "data-fg-d3bl103": ":0:node_modules/lucide-react:310:170:24299:15:e:X::::::TvS" }),
        "Clear"
      ] })
    ] }),
    n.id === "safety-officer" ? /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl107", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl107": ":0:/src/app/App.tsx:317:9:24434:669:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl108", _fgB: 1783845435687, label: "Critical Alerts", value: String(O.length), icon: cr, color: "red", sub: "License expiring <30 days", "data-fg-d3bl108": ":0:/src/app/App.tsx:318:11:24500:139:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl109", _fgB: 1783845435687, label: "Suspended", value: String(t.filter((T) => T.status === "Suspended").length), icon: Gr, color: "red", "data-fg-d3bl109": ":0:/src/app/App.tsx:319:11:24650:125:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl110", _fgB: 1783845435687, label: "Compliant", value: String(t.filter((T) => T.status !== "Suspended" && !Si(T.expiry)).length), icon: yt, color: "green", "data-fg-d3bl110": ":0:/src/app/App.tsx:320:11:24786:155:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl111", _fgB: 1783845435687, label: "Avg Safety Score", value: Yp(t.reduce((T, C) => T + C.safety, 0) / t.length), icon: mf, color: "blue", "data-fg-d3bl111": ":0:/src/app/App.tsx:321:11:24952:136:e:KPICard::::::Dac7" })
    ] }) : n.id === "financial-analyst" ? /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl112", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl112": ":0:/src/app/App.tsx:324:9:25158:510:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl113", _fgB: 1783845435687, label: "Total Fuel Cost", value: "$22,100", icon: Oo, color: "blue", sub: "Jul 2025", trend: "+8% vs Jun", trendUp: !1, "data-fg-d3bl113": ":0:/src/app/App.tsx:325:11:25224:132:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl114", _fgB: 1783845435687, label: "Maintenance Exp.", value: "$10,230", icon: sr, color: "amber", "data-fg-d3bl114": ":0:/src/app/App.tsx:326:11:25367:80:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl115", _fgB: 1783845435687, label: "Total Opex", value: "$37,150", icon: zd, color: "red", "data-fg-d3bl115": ":0:/src/app/App.tsx:327:11:25458:76:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl116", _fgB: 1783845435687, label: "Avg Fleet ROI", value: "29.2%", icon: wo, color: "purple", trend: "+3.1% vs Jun", trendUp: !0, "data-fg-d3bl116": ":0:/src/app/App.tsx:328:11:25545:108:e:KPICard::::::Dac7" })
    ] }) : n.id === "driver" ? /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl117", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl117": ":0:/src/app/App.tsx:331:9:25712:559:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl118", _fgB: 1783845435687, label: "Active Trips", value: String(_), icon: yf, color: "cyan", "data-fg-d3bl118": ":0:/src/app/App.tsx:332:11:25778:84:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl119", _fgB: 1783845435687, label: "Pending Dispatch", value: String(x), icon: vf, color: "amber", "data-fg-d3bl119": ":0:/src/app/App.tsx:333:11:25873:92:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl120", _fgB: 1783845435687, label: "Completed Today", value: String(r.filter((T) => T.status === "Completed").length), icon: yt, color: "green", "data-fg-d3bl120": ":0:/src/app/App.tsx:334:11:25976:135:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl121", _fgB: 1783845435687, label: "Available Vehicles", value: String(e.filter((T) => T.status === "Available").length), icon: At, color: "blue", "data-fg-d3bl121": ":0:/src/app/App.tsx:335:11:26122:134:e:KPICard::::::Dac7" })
    ] }) : /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl122", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4", "data-fg-d3bl122": ":0:/src/app/App.tsx:338:9:26292:794:e:div:etetetetetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl123", _fgB: 1783845435687, label: "Active Vehicles", value: String(b), icon: At, color: "blue", "data-fg-d3bl123": ":0:/src/app/App.tsx:339:11:26373:84:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl124", _fgB: 1783845435687, label: "Available", value: String(m), icon: yt, color: "green", "data-fg-d3bl124": ":0:/src/app/App.tsx:340:11:26468:88:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl125", _fgB: 1783845435687, label: "In Maintenance", value: String(v), icon: sr, color: "amber", "data-fg-d3bl125": ":0:/src/app/App.tsx:341:11:26567:85:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl126", _fgB: 1783845435687, label: "Active Trips", value: String(_), icon: yf, color: "blue", "data-fg-d3bl126": ":0:/src/app/App.tsx:342:11:26663:84:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl127", _fgB: 1783845435687, label: "Pending Trips", value: String(x), icon: vf, color: "amber", "data-fg-d3bl127": ":0:/src/app/App.tsx:343:11:26758:89:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl128", _fgB: 1783845435687, label: "Drivers On Duty", value: String(A), icon: Ud, color: "purple", "data-fg-d3bl128": ":0:/src/app/App.tsx:344:11:26858:86:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl129", _fgB: 1783845435687, label: "Fleet Utilization", value: `${w}%`, icon: oy, color: "purple", sub: "On Trip / Active fleet", "data-fg-d3bl129": ":0:/src/app/App.tsx:345:11:26955:116:e:KPICard::::::Dac7" })
    ] }),
    (n.id === "fleet-manager" || n.id === "financial-analyst") && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl132", _fgB: 1783845435687, className: "grid grid-cols-1 lg:grid-cols-3 gap-4", "data-fg-d3bl132": ":0:/src/app/App.tsx:351:9:27203:2965:e:div:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl133", _fgB: 1783845435687, className: "col-span-2 p-5", "data-fg-d3bl133": ":0:/src/app/App.tsx:352:11:27269:1788:e:Card:etete:::::DQwp", children: [
        /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl134", _fgB: 1783845435687, className: "font-semibold mb-1", "data-fg-d3bl134": ":0:/src/app/App.tsx:353:13:27315:79:e:h3:t", children: "Fleet Utilization & Fuel Cost Trend" }),
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl136", _fgB: 1783845435687, className: "text-xs text-muted-foreground mb-4", "data-fg-d3bl136": ":0:/src/app/App.tsx:354:13:27407:70:e:p:t", children: "6-month overview" }),
        /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl138", _fgB: 1783845435687, width: "100%", height: 200, "data-fg-d3bl138": ":0:node_modules/recharts:355:13:27490:1549:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ P(d, { _fgT: Zm, _fgS: "d3bl139", _fgB: 1783845435687, data: xk, "data-fg-d3bl139": ":0:node_modules/recharts:356:15:27552:1452:e:AreaChart:etetetetetetete:::::yxZ", children: [
          /* @__PURE__ */ P("defs", { "data-fg-d3bl140": ":0:/src/app/App.tsx:357:17:27604:484:e:defs:ete", children: [
            /* @__PURE__ */ P("linearGradient", { id: "dash-util", x1: "0", y1: "0", x2: "0", y2: "1", "data-fg-d3bl141": ":0:/src/app/App.tsx:358:19:27629:208:e:linearGradient:ee", children: [
              /* @__PURE__ */ h("stop", { offset: "5%", stopColor: "#2563EB", stopOpacity: 0.15, "data-fg-d3bl142": ":0:/src/app/App.tsx:358:94:27704:59:e:stop" }),
              /* @__PURE__ */ h("stop", { offset: "95%", stopColor: "#2563EB", stopOpacity: 0, "data-fg-d3bl143": ":0:/src/app/App.tsx:358:153:27763:57:e:stop" })
            ] }, "dash-util"),
            /* @__PURE__ */ P("linearGradient", { id: "dash-fuel", x1: "0", y1: "0", x2: "0", y2: "1", "data-fg-d3bl144": ":0:/src/app/App.tsx:359:19:27856:208:e:linearGradient:ee", children: [
              /* @__PURE__ */ h("stop", { offset: "5%", stopColor: "#22C55E", stopOpacity: 0.12, "data-fg-d3bl145": ":0:/src/app/App.tsx:359:94:27931:59:e:stop" }),
              /* @__PURE__ */ h("stop", { offset: "95%", stopColor: "#22C55E", stopOpacity: 0, "data-fg-d3bl146": ":0:/src/app/App.tsx:359:153:27990:57:e:stop" })
            ] }, "dash-fuel")
          ] }),
          /* @__PURE__ */ h(d, { _fgT: Pn, _fgS: "d3bl147", _fgB: 1783845435687, strokeDasharray: "3 3", stroke: "#F1F5F9", "data-fg-d3bl147": ":0:node_modules/recharts:361:17:28105:56:e:CartesianGrid::::::CTO8" }),
          /* @__PURE__ */ h(d, { _fgT: Gt, _fgS: "d3bl148", _fgB: 1783845435687, dataKey: "month", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, "data-fg-d3bl148": ":0:node_modules/recharts:362:17:28178:100:e:XAxis::::::BN8z" }),
          /* @__PURE__ */ h(d, { _fgT: Pt, _fgS: "d3bl149", _fgB: 1783845435687, yAxisId: "left", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, "data-fg-d3bl149": ":0:node_modules/recharts:363:17:28295:99:e:YAxis::::::4FS" }),
          /* @__PURE__ */ h(d, { _fgT: Pt, _fgS: "d3bl150", _fgB: 1783845435687, yAxisId: "right", orientation: "right", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, tickFormatter: (T) => `$${(T / 1e3).toFixed(0)}k`, "data-fg-d3bl150": ":0:node_modules/recharts:364:17:28411:170:e:YAxis::::::4FS" }),
          /* @__PURE__ */ h(d, { _fgT: We, _fgS: "d3bl151", _fgB: 1783845435687, contentStyle: { fontSize: 12, borderRadius: 8, border: "1px solid #E2E8F0" }, "data-fg-d3bl151": ":0:node_modules/recharts:365:17:28598:89:e:Tooltip::::::BnDj" }),
          /* @__PURE__ */ h(d, { _fgT: Ot, _fgS: "d3bl152", _fgB: 1783845435687, yAxisId: "left", type: "monotone", dataKey: "util", stroke: "#2563EB", fill: "url(#dash-util)", strokeWidth: 2, name: "Utilization %", "data-fg-d3bl152": ":0:node_modules/recharts:366:17:28704:131:e:Area::::::Bqzl" }),
          /* @__PURE__ */ h(d, { _fgT: Ot, _fgS: "d3bl153", _fgB: 1783845435687, yAxisId: "right", type: "monotone", dataKey: "fuel", stroke: "#22C55E", fill: "url(#dash-fuel)", strokeWidth: 2, name: "Fuel $", "data-fg-d3bl153": ":0:node_modules/recharts:367:17:28852:125:e:Area::::::Bqzl" })
        ] }) })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl154", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl154": ":0:/src/app/App.tsx:371:11:29068:1085:e:Card:etx:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl155", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl155": ":0:/src/app/App.tsx:372:13:29103:113:e:h3:tx", children: [
          "Vehicle Status ",
          a !== "All" || l !== "All" ? "(filtered)" : ""
        ] }),
        y.length > 0 ? /* @__PURE__ */ P(St, { children: [
          /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl160", _fgB: 1783845435687, width: "100%", height: 130, "data-fg-d3bl160": ":0:node_modules/recharts:375:17:29289:330:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ P(d, { _fgT: k8, _fgS: "d3bl161", _fgB: 1783845435687, "data-fg-d3bl161": ":0:node_modules/recharts:375:64:29336:261:e:PieChart:ee:::::LLu", children: [
            /* @__PURE__ */ h(d, { _fgT: jt, _fgS: "d3bl162", _fgB: 1783845435687, data: y, dataKey: "value", cx: "50%", cy: "50%", innerRadius: 38, outerRadius: 60, paddingAngle: 3, "data-fg-d3bl162": ":0:node_modules/recharts:375:74:29346:180:e:Pie:x:::::EKyW", children: y.map((T) => /* @__PURE__ */ h(d, { _fgT: Za, _fgS: "d3bl164", _fgB: 1783845435687, fill: T.color, "data-fg-d3bl164": ":0:node_modules/recharts:375:203:29475:43:e:Cell::::::B3Iw" }, `d-${T.name}`)) }),
            /* @__PURE__ */ h(d, { _fgT: We, _fgS: "d3bl165", _fgB: 1783845435687, contentStyle: { fontSize: 12, borderRadius: 8 }, "data-fg-d3bl165": ":0:node_modules/recharts:375:254:29526:60:e:Tooltip::::::BnDj" })
          ] }) }),
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl166", _fgB: 1783845435687, className: "mt-3 space-y-1.5", "data-fg-d3bl166": ":0:/src/app/App.tsx:376:17:29636:371:e:div:x", children: y.map((T) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl168", _fgB: 1783845435687, className: "flex items-center justify-between text-xs", "data-fg-d3bl168": ":0:/src/app/App.tsx:376:73:29692:306:e:div:ee", children: [
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl169", _fgB: 1783845435687, className: "flex items-center gap-1.5", "data-fg-d3bl169": ":0:/src/app/App.tsx:376:145:29764:180:e:div:ee", children: [
              /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl170", _fgB: 1783845435687, className: "w-2.5 h-2.5 rounded-full", style: { background: T.color }, "data-fg-d3bl170": ":0:/src/app/App.tsx:376:188:29807:76:e:div" }),
              /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl171", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl171": ":0:/src/app/App.tsx:376:264:29883:55:e:span:x", children: T.name })
            ] }),
            /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl173", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl173": ":0:/src/app/App.tsx:376:325:29944:48:e:span:x", children: T.value })
          ] }, T.name)) })
        ] }) : /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl175", _fgB: 1783845435687, icon: At, title: "No vehicles", sub: "No vehicles match the current filters.", "data-fg-d3bl175": ":0:/src/app/App.tsx:378:17:30042:92:e:EmptyState::::::DT2d" })
      ] })
    ] }),
    n.id === "safety-officer" && /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl177", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl177": ":0:/src/app/App.tsx:384:9:30228:1013:e:Card:ete:::::DQwp", children: [
      /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl178", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl178": ":0:/src/app/App.tsx:385:11:30261:64:e:h3:t", children: "Fleet Safety Score Trend" }),
      /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl180", _fgB: 1783845435687, width: "100%", height: 180, "data-fg-d3bl180": ":0:node_modules/recharts:386:11:30336:889:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ P(d, { _fgT: Zm, _fgS: "d3bl181", _fgB: 1783845435687, data: Sk, "data-fg-d3bl181": ":0:node_modules/recharts:387:13:30396:796:e:AreaChart:etetetetete:::::yxZ", children: [
        /* @__PURE__ */ h("defs", { "data-fg-d3bl182": ":0:/src/app/App.tsx:388:15:30441:218:e:defs:e", children: /* @__PURE__ */ P("linearGradient", { id: "so-score", x1: "0", y1: "0", x2: "0", y2: "1", "data-fg-d3bl183": ":0:/src/app/App.tsx:388:21:30447:205:e:linearGradient:ee", children: [
          /* @__PURE__ */ h("stop", { offset: "5%", stopColor: "#22C55E", stopOpacity: 0.2, "data-fg-d3bl184": ":0:/src/app/App.tsx:388:94:30520:58:e:stop" }),
          /* @__PURE__ */ h("stop", { offset: "95%", stopColor: "#22C55E", stopOpacity: 0, "data-fg-d3bl185": ":0:/src/app/App.tsx:388:152:30578:57:e:stop" })
        ] }, "so-score") }),
        /* @__PURE__ */ h(d, { _fgT: Pn, _fgS: "d3bl186", _fgB: 1783845435687, strokeDasharray: "3 3", stroke: "#F1F5F9", "data-fg-d3bl186": ":0:node_modules/recharts:389:15:30674:56:e:CartesianGrid::::::CTO8" }),
        /* @__PURE__ */ h(d, { _fgT: Gt, _fgS: "d3bl187", _fgB: 1783845435687, dataKey: "month", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, "data-fg-d3bl187": ":0:node_modules/recharts:390:15:30745:100:e:XAxis::::::BN8z" }),
        /* @__PURE__ */ h(d, { _fgT: Pt, _fgS: "d3bl188", _fgB: 1783845435687, domain: [75, 95], tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, "data-fg-d3bl188": ":0:node_modules/recharts:391:15:30860:102:e:YAxis::::::4FS" }),
        /* @__PURE__ */ h(d, { _fgT: We, _fgS: "d3bl189", _fgB: 1783845435687, contentStyle: { fontSize: 12, borderRadius: 8 }, "data-fg-d3bl189": ":0:node_modules/recharts:392:15:30977:60:e:Tooltip::::::BnDj" }),
        /* @__PURE__ */ h(d, { _fgT: Ot, _fgS: "d3bl190", _fgB: 1783845435687, type: "monotone", dataKey: "score", stroke: "#22C55E", fill: "url(#so-score)", strokeWidth: 2, name: "Safety Score", "data-fg-d3bl190": ":0:node_modules/recharts:393:15:31052:115:e:Area::::::Bqzl" })
      ] }) })
    ] }),
    n.id === "driver" && /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl192", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl192": ":0:/src/app/App.tsx:400:9:31293:1176:e:Card:etx:::::DQwp", children: [
      /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl193", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl193": ":0:/src/app/App.tsx:401:11:31326:66:e:h3:t", children: "Active & Pending Trips" }),
      r.filter((T) => T.status === "Active" || T.status === "Pending").length === 0 ? /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl196", _fgB: 1783845435687, icon: Ga, title: "No active trips", sub: "No trips are currently active or pending.", "data-fg-d3bl196": ":0:/src/app/App.tsx:403:15:31498:99:e:EmptyState::::::DT2d" }) : r.filter((T) => T.status === "Active" || T.status === "Pending").map((T) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl197", _fgB: 1783845435687, className: "flex items-center gap-4 p-3.5 rounded-xl border border-border bg-slate-50 mb-3", "data-fg-d3bl197": ":0:/src/app/App.tsx:405:15:31704:733:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl198", _fgB: 1783845435687, className: "flex-1 min-w-0", "data-fg-d3bl198": ":0:/src/app/App.tsx:406:17:31828:437:e:div:etete", children: [
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl199", _fgB: 1783845435687, className: "flex items-center gap-2 mb-1", "data-fg-d3bl199": ":0:/src/app/App.tsx:407:19:31879:154:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl200", _fgB: 1783845435687, className: "font-mono text-xs text-blue-600 font-medium", "data-fg-d3bl200": ":0:/src/app/App.tsx:407:65:31925:75:e:span:x", children: T.id }),
            /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl202", _fgB: 1783845435687, status: T.status, "data-fg-d3bl202": ":0:/src/app/App.tsx:407:140:32000:27:e:Badge::::::7RY" })
          ] }),
          /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl203", _fgB: 1783845435687, className: "text-sm font-semibold", "data-fg-d3bl203": ":0:/src/app/App.tsx:408:19:32052:58:e:p:xtx", children: [
            T.from,
            " → ",
            T.to
          ] }),
          /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl207", _fgB: 1783845435687, className: "text-xs text-muted-foreground mt-0.5", "data-fg-d3bl207": ":0:/src/app/App.tsx:409:19:32129:113:e:p:xtxtxtxt", children: [
            T.vehicleReg,
            " · ",
            T.driverName,
            " · ",
            T.cargo,
            " · ",
            T.weight,
            "T"
          ] })
        ] }),
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl216", _fgB: 1783845435687, className: "text-right", "data-fg-d3bl216": ":0:/src/app/App.tsx:411:17:32282:134:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl217", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl217": ":0:/src/app/App.tsx:411:45:32310:52:e:p:t", children: "ETA" }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl219", _fgB: 1783845435687, className: "text-xs font-semibold", "data-fg-d3bl219": ":0:/src/app/App.tsx:411:97:32362:48:e:p:x", children: T.eta })
        ] })
      ] }, T.id))
    ] }),
    n.id !== "safety-officer" && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl223", _fgB: 1783845435687, className: "grid grid-cols-1 lg:grid-cols-2 gap-4", "data-fg-d3bl223": ":0:/src/app/App.tsx:419:9:32562:2253:e:div:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl224", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl224": ":0:/src/app/App.tsx:420:11:32628:1168:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl225", _fgB: 1783845435687, className: "font-semibold mb-4 flex items-center gap-2", "data-fg-d3bl225": ":0:/src/app/App.tsx:421:13:32663:130:e:h3:et", children: [
          /* @__PURE__ */ h(d, { _fgT: cr, _fgS: "d3bl226", _fgB: 1783845435687, size: 15, className: "text-amber-500", "data-fg-d3bl226": ":0:node_modules/lucide-react:421:72:32722:54:e:AlertTriangle::::::Ruk" }),
          "Fleet Alerts"
        ] }),
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl228", _fgB: 1783845435687, className: "space-y-2", "data-fg-d3bl228": ":0:/src/app/App.tsx:422:13:32806:972:e:div:xtxtx", children: [
          O.map((T) => {
            const C = Math.ceil((new Date(T.expiry).getTime() - Vt.getTime()) / 864e5);
            return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl230", _fgB: 1783845435687, className: "border-l-2 border-l-red-400 bg-red-50 pl-3 py-2 rounded-r-lg text-xs text-red-800", "data-fg-d3bl230": ":0:/src/app/App.tsx:425:24:33000:166:e:div:xtxtxt", children: [
              T.name,
              " license expires ",
              T.expiry,
              " (",
              C,
              "d left)"
            ] }, T.id);
          }),
          e.filter((T) => T.status === "In Shop").map((T) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl238", _fgB: 1783845435687, className: "border-l-2 border-l-amber-400 bg-amber-50 pl-3 py-2 rounded-r-lg text-xs text-amber-800", "data-fg-d3bl238": ":0:/src/app/App.tsx:428:17:33273:165:e:div:xtxt", children: [
            T.reg,
            " — ",
            T.name,
            " currently in maintenance"
          ] }, T.id)),
          O.length === 0 && e.filter((T) => T.status === "In Shop").length === 0 && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl244", _fgB: 1783845435687, className: "border-l-2 border-l-emerald-400 bg-emerald-50 pl-3 py-2 rounded-r-lg text-xs text-emerald-800", "data-fg-d3bl244": ":0:/src/app/App.tsx:431:17:33583:159:e:div:t", children: "All systems operational — no active alerts" })
        ] })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl246", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl246": ":0:/src/app/App.tsx:435:11:33807:993:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl247", _fgB: 1783845435687, className: "font-semibold mb-4 flex items-center gap-2", "data-fg-d3bl247": ":0:/src/app/App.tsx:436:13:33842:132:e:h3:et", children: [
          /* @__PURE__ */ h(d, { _fgT: sr, _fgS: "d3bl248", _fgB: 1783845435687, size: 15, className: "text-slate-500", "data-fg-d3bl248": ":0:node_modules/lucide-react:436:72:33901:47:e:Wrench::::::dbj" }),
          "Maintenance Reminders"
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl250", _fgB: 1783845435687, className: "space-y-2.5", "data-fg-d3bl250": ":0:/src/app/App.tsx:437:13:33987:795:e:div:x", children: [{ v: "KAA 123A — Mercedes Actros", due: "Jul 14, 2025", type: "120,000 km Service", urgent: !0 }, { v: "KEE 345E — Toyota LC", due: "Aug 02, 2025", type: "Oil Change", urgent: !1 }, { v: "KDD 012D — Isuzu NQR", due: "Aug 15, 2025", type: "Brake Inspection", urgent: !1 }].map((T, C) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl252", _fgB: 1783845435687, className: "flex items-start gap-3 p-2.5 rounded-lg bg-slate-50 border border-border", "data-fg-d3bl252": ":0:/src/app/App.tsx:439:17:34345:400:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl253", _fgB: 1783845435687, className: `w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${T.urgent ? "bg-amber-400" : "bg-emerald-400"}`, "data-fg-d3bl253": ":0:/src/app/App.tsx:440:19:34462:111:e:div" }),
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl254", _fgB: 1783845435687, "data-fg-d3bl254": ":0:/src/app/App.tsx:441:19:34592:130:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl255", _fgB: 1783845435687, className: "text-xs font-medium", "data-fg-d3bl255": ":0:/src/app/App.tsx:441:24:34597:44:e:p:x", children: T.v }),
            /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl257", _fgB: 1783845435687, className: "text-[11px] text-muted-foreground", "data-fg-d3bl257": ":0:/src/app/App.tsx:441:68:34641:75:e:p:xtx", children: [
              T.type,
              " · Due ",
              T.due
            ] })
          ] })
        ] }, C)) })
      ] })
    ] })
  ] });
}
function Pk({ vehicles: e, onAddVehicle: t, role: r }) {
  const [n, a] = Z(""), [i, o] = Z("All"), [s, l] = Z(null), [c, u] = Z(!1), f = r.id === "driver", p = e.filter((b) => {
    if (i !== "All" && b.status !== i) return !1;
    const m = n.toLowerCase();
    return !m || b.reg.toLowerCase().includes(m) || b.name.toLowerCase().includes(m) || b.region.toLowerCase().includes(m);
  });
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl261", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl261": ":0:/src/app/App.tsx:467:5:35621:5482:e:div:etxtetetx:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl262",
        _fgB: 1783845435687,
        title: "Vehicle Registry",
        sub: `${e.length} vehicles registered`,
        action: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl263", _fgB: 1783845435687, className: "flex items-center gap-2 flex-wrap", "data-fg-d3bl263": ":0:/src/app/App.tsx:469:17:35758:540:e:div:etx", children: [
          /* @__PURE__ */ h(d, { _fgT: us, _fgS: "d3bl264", _fgB: 1783845435687, placeholder: "Search...", value: n, onChange: a, "data-fg-d3bl264": ":0:/src/app/App.tsx:470:11:35820:73:e:SearchBar::::::BBoe" }),
          !f && /* @__PURE__ */ P(St, { children: [
            /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl267", _fgB: 1783845435687, icon: ua, label: "Export CSV", onClick: () => cs(e.map((b) => ({ Reg: b.reg, Name: b.name, Type: b.type, Capacity: b.capacity, Odometer: b.odometer, Cost: je(b.acquisitionCost), Status: b.status, Region: b.region })), "vehicles.csv"), "data-fg-d3bl267": ":0:/src/app/App.tsx:471:27:35920:269:e:Btn::::::B95h" }),
            /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl268", _fgB: 1783845435687, icon: zt, label: "Add Vehicle", variant: "primary", onClick: () => u(!0), "data-fg-d3bl268": ":0:/src/app/App.tsx:471:296:36189:90:e:Btn::::::B95h" })
          ] })
        ] }),
        "data-fg-d3bl262": ":0:/src/app/App.tsx:468:7:35655:653:e:SectionHeader::::::w7H"
      }
    ),
    f && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl270", _fgB: 1783845435687, className: "flex items-center gap-2 px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-xl text-sm text-cyan-800", "data-fg-d3bl270": ":0:/src/app/App.tsx:474:20:36328:225:e:div:et", children: [
      /* @__PURE__ */ h(d, { _fgT: Qr, _fgS: "d3bl271", _fgB: 1783845435687, size: 14, className: "flex-shrink-0", "data-fg-d3bl271": ":0:node_modules/lucide-react:474:138:36446:44:e:Info::::::DcjU" }),
      "Read-only access — contact Fleet Manager to make changes."
    ] }),
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl273", _fgB: 1783845435687, className: "flex gap-2 flex-wrap", "data-fg-d3bl273": ":0:/src/app/App.tsx:475:7:36561:521:e:div:x", children: ["All", "Available", "On Trip", "In Shop", "Retired"].map((b) => /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl275", _fgB: 1783845435687, onClick: () => o(b), className: `px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${i === b ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-card text-muted-foreground border-border hover:text-foreground"}`, "data-fg-d3bl275": ":0:/src/app/App.tsx:477:11:36684:373:e:button:xtxt", children: [
      b,
      " (",
      b === "All" ? e.length : e.filter((m) => m.status === b).length,
      ")"
    ] }, b)) }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl280", _fgB: 1783845435687, className: s ? "grid grid-cols-1 xl:grid-cols-3 gap-4" : "", "data-fg-d3bl280": ":0:/src/app/App.tsx:482:7:37089:3889:e:div:etx", children: [
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl281", _fgB: 1783845435687, className: s ? "xl:col-span-2" : "", "data-fg-d3bl281": ":0:/src/app/App.tsx:483:9:37171:2420:e:div:x", children: p.length === 0 ? /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl283", _fgB: 1783845435687, icon: At, title: "No vehicles found", sub: n ? `No vehicles match "${n}"` : "No vehicles in this status.", action: f ? void 0 : /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl284", _fgB: 1783845435687, icon: zt, label: "Add Vehicle", variant: "primary", onClick: () => u(!0), "data-fg-d3bl284": ":0:/src/app/App.tsx:485:165:37418:90:e:Btn::::::B95h" }), "data-fg-d3bl283": ":0:/src/app/App.tsx:485:15:37268:256:e:EmptyState::::::DT2d" }) : /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl285", _fgB: 1783845435687, className: "bg-card rounded-xl border border-border overflow-hidden", "data-fg-d3bl285": ":0:/src/app/App.tsx:487:15:37555:2006:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl286", _fgB: 1783845435687, className: "overflow-x-auto", "data-fg-d3bl286": ":0:/src/app/App.tsx:488:17:37645:1895:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "table", _fgS: "d3bl287", _fgB: 1783845435687, className: "w-full text-sm", "data-fg-d3bl287": ":0:/src/app/App.tsx:489:19:37697:1820:e:table:ete", children: [
        /* @__PURE__ */ h(d, { _fgT: "thead", _fgS: "d3bl288", _fgB: 1783845435687, "data-fg-d3bl288": ":0:/src/app/App.tsx:490:21:37752:162:e:thead:e", children: /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl289", _fgB: 1783845435687, "data-fg-d3bl289": ":0:/src/app/App.tsx:490:28:37759:147:e:tr:eeeeeeeee", children: [
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl290", _fgB: 1783845435687, "data-fg-d3bl290": ":0:/src/app/App.tsx:490:32:37763:16:e:Th:t:::::DLJT", children: "Reg No." }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl292", _fgB: 1783845435687, "data-fg-d3bl292": ":0:/src/app/App.tsx:490:48:37779:16:e:Th:t:::::DLJT", children: "Vehicle" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl294", _fgB: 1783845435687, "data-fg-d3bl294": ":0:/src/app/App.tsx:490:64:37795:13:e:Th:t:::::DLJT", children: "Type" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl296", _fgB: 1783845435687, "data-fg-d3bl296": ":0:/src/app/App.tsx:490:77:37808:17:e:Th:t:::::DLJT", children: "Capacity" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl298", _fgB: 1783845435687, "data-fg-d3bl298": ":0:/src/app/App.tsx:490:94:37825:17:e:Th:t:::::DLJT", children: "Odometer" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl300", _fgB: 1783845435687, "data-fg-d3bl300": ":0:/src/app/App.tsx:490:111:37842:13:e:Th:t:::::DLJT", children: "Cost" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl302", _fgB: 1783845435687, "data-fg-d3bl302": ":0:/src/app/App.tsx:490:124:37855:15:e:Th:t:::::DLJT", children: "Region" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl304", _fgB: 1783845435687, "data-fg-d3bl304": ":0:/src/app/App.tsx:490:139:37870:15:e:Th:t:::::DLJT", children: "Status" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl306", _fgB: 1783845435687, "data-fg-d3bl306": ":0:/src/app/App.tsx:490:154:37885:16:e:Th:t:::::DLJT", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ h(d, { _fgT: "tbody", _fgS: "d3bl308", _fgB: 1783845435687, "data-fg-d3bl308": ":0:/src/app/App.tsx:491:21:37935:1555:e:tbody:x", children: p.map((b) => /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl310", _fgB: 1783845435687, onClick: () => l(s?.id === b.id ? null : b), className: `hover:bg-slate-50 cursor-pointer transition-colors ${s?.id === b.id ? "bg-blue-50/40" : ""}`, "data-fg-d3bl310": ":0:/src/app/App.tsx:493:25:38010:1425:e:tr:etetetetetetetete", children: [
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl311", _fgB: 1783845435687, "data-fg-d3bl311": ":0:/src/app/App.tsx:494:27:38227:85:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl312", _fgB: 1783845435687, className: "font-mono text-xs font-medium text-blue-600", "data-fg-d3bl312": ":0:/src/app/App.tsx:494:31:38231:76:e:span:x", children: b.reg }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl314", _fgB: 1783845435687, "data-fg-d3bl314": ":0:/src/app/App.tsx:495:27:38339:54:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl315", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl315": ":0:/src/app/App.tsx:495:31:38343:45:e:span:x", children: b.name }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl317", _fgB: 1783845435687, "data-fg-d3bl317": ":0:/src/app/App.tsx:496:27:38420:64:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl318", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl318": ":0:/src/app/App.tsx:496:31:38424:55:e:span:x", children: b.type }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl320", _fgB: 1783845435687, "data-fg-d3bl320": ":0:/src/app/App.tsx:497:27:38511:21:e:Td:x:::::DLJP", children: b.capacity }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl322", _fgB: 1783845435687, "data-fg-d3bl322": ":0:/src/app/App.tsx:498:27:38559:64:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl323", _fgB: 1783845435687, className: "font-mono text-xs", "data-fg-d3bl323": ":0:/src/app/App.tsx:498:31:38563:55:e:span:x", children: b.odometer }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl325", _fgB: 1783845435687, "data-fg-d3bl325": ":0:/src/app/App.tsx:499:27:38650:41:e:Td:x:::::DLJP", children: je(b.acquisitionCost) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl327", _fgB: 1783845435687, "data-fg-d3bl327": ":0:/src/app/App.tsx:500:27:38718:66:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl328", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl328": ":0:/src/app/App.tsx:500:31:38722:57:e:span:x", children: b.region }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl330", _fgB: 1783845435687, "data-fg-d3bl330": ":0:/src/app/App.tsx:501:27:38811:36:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl331", _fgB: 1783845435687, status: b.status, "data-fg-d3bl331": ":0:/src/app/App.tsx:501:31:38815:27:e:Badge::::::7RY" }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl332", _fgB: 1783845435687, "data-fg-d3bl332": ":0:/src/app/App.tsx:502:27:38874:531:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl333", _fgB: 1783845435687, className: "flex items-center gap-1.5", onClick: (m) => m.stopPropagation(), "data-fg-d3bl333": ":0:/src/app/App.tsx:502:31:38878:522:e:div:etx", children: [
            /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl334", _fgB: 1783845435687, className: "p-1.5 hover:bg-slate-100 rounded-md text-muted-foreground", "data-fg-d3bl334": ":0:/src/app/App.tsx:503:29:38985:104:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Kd, _fgS: "d3bl335", _fgB: 1783845435687, size: 13, "data-fg-d3bl335": ":0:node_modules/lucide-react:503:107:39063:17:e:Eye::::::EJvT" }) }),
            !f && /* @__PURE__ */ P(St, { children: [
              /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl338", _fgB: 1783845435687, className: "p-1.5 hover:bg-slate-100 rounded-md text-muted-foreground", "data-fg-d3bl338": ":0:/src/app/App.tsx:504:45:39134:106:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: sy, _fgS: "d3bl339", _fgB: 1783845435687, size: 13, "data-fg-d3bl339": ":0:node_modules/lucide-react:504:123:39212:19:e:Edit2::::::Ca4I" }) }),
              /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl340", _fgB: 1783845435687, className: "p-1.5 hover:bg-red-50 rounded-md text-muted-foreground hover:text-red-500", "data-fg-d3bl340": ":0:/src/app/App.tsx:504:151:39240:123:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: kx, _fgS: "d3bl341", _fgB: 1783845435687, size: 13, "data-fg-d3bl341": ":0:node_modules/lucide-react:504:245:39334:20:e:Trash2::::::c98" }) })
            ] })
          ] }) })
        ] }, b.id)) })
      ] }) }) }) }),
      s && /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl343", _fgB: 1783845435687, className: "p-5 h-fit", "data-fg-d3bl343": ":0:/src/app/App.tsx:515:11:39625:1329:e:Card:etete:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl344", _fgB: 1783845435687, className: "flex items-start justify-between mb-4", "data-fg-d3bl344": ":0:/src/app/App.tsx:516:13:39666:370:e:div:ete", children: [
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl345", _fgB: 1783845435687, "data-fg-d3bl345": ":0:/src/app/App.tsx:517:15:39736:130:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl346", _fgB: 1783845435687, className: "font-bold", "data-fg-d3bl346": ":0:/src/app/App.tsx:517:20:39741:46:e:h3:x", children: s.name }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl348", _fgB: 1783845435687, className: "text-xs text-muted-foreground font-mono", "data-fg-d3bl348": ":0:/src/app/App.tsx:517:66:39787:73:e:p:x", children: s.reg })
          ] }),
          /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl350", _fgB: 1783845435687, onClick: () => l(null), className: "p-1.5 hover:bg-slate-100 rounded-lg text-muted-foreground", "data-fg-d3bl350": ":0:/src/app/App.tsx:518:15:39881:136:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Va, _fgS: "d3bl351", _fgB: 1783845435687, size: 14, "data-fg-d3bl351": ":0:node_modules/lucide-react:518:127:39993:15:e:X::::::TvS" }) })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl352", _fgB: 1783845435687, className: "grid grid-cols-2 gap-2 text-xs mb-4", "data-fg-d3bl352": ":0:/src/app/App.tsx:520:13:40049:619:e:div:x", children: [["Type", s.type], ["Year", String(s.year)], ["Fuel", s.fuel], ["Region", s.region], ["Capacity", s.capacity], ["Odometer", s.odometer], ["Acq. Cost", je(s.acquisitionCost)], ["Status", /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl354", _fgB: 1783845435687, status: s.status, "data-fg-d3bl354": ":0:/src/app/App.tsx:521:260:40362:42:e:Badge::::::7RY" }, "s")]].map(([b, m]) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl355", _fgB: 1783845435687, className: "bg-slate-50 rounded-lg p-2.5 border border-border", "data-fg-d3bl355": ":0:/src/app/App.tsx:522:17:40441:190:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl356", _fgB: 1783845435687, className: "text-[11px] text-muted-foreground", "data-fg-d3bl356": ":0:/src/app/App.tsx:522:100:40524:56:e:p:x", children: b }),
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl358", _fgB: 1783845435687, className: "font-medium mt-0.5", "data-fg-d3bl358": ":0:/src/app/App.tsx:522:156:40580:45:e:div:x", children: m })
        ] }, String(b))) }),
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl360", _fgB: 1783845435687, className: "p-3 bg-slate-50 rounded-lg border border-border text-xs", "data-fg-d3bl360": ":0:/src/app/App.tsx:525:13:40681:255:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl361", _fgB: 1783845435687, className: "text-muted-foreground mb-1", "data-fg-d3bl361": ":0:/src/app/App.tsx:526:15:40769:65:e:p:t", children: "Mock Annual Revenue" }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl363", _fgB: 1783845435687, className: "font-bold text-lg", "data-fg-d3bl363": ":0:/src/app/App.tsx:527:15:40849:68:e:p:x", children: je(s.revenue) })
        ] })
      ] })
    ] }),
    c && /* @__PURE__ */ h(d, { _fgT: Bk, _fgS: "d3bl366", _fgB: 1783845435687, vehicles: e, onAdd: t, onClose: () => u(!1), "data-fg-d3bl366": ":0:/src/app/App.tsx:532:19:40997:94:e:AddVehicleModal::::::DoKt" })
  ] });
}
function Bk({ vehicles: e, onAdd: t, onClose: r }) {
  const [n, a] = Z({ reg: "", name: "", type: "Heavy Truck", capacityTons: "", fuel: "Diesel", year: String((/* @__PURE__ */ new Date()).getFullYear()), acquisitionCost: "", region: "Nairobi" }), [i, o] = Z(""), [s, l] = Z(!1);
  function c(p) {
    return (b) => {
      a((m) => ({ ...m, [p]: b.target.value })), p === "reg" && o("");
    };
  }
  function u(p) {
    return p ? e.some((b) => b.reg.toLowerCase() === p.toLowerCase()) ? (o("Registration number already exists."), !1) : (o(""), !0) : (o("Registration number is required."), !1);
  }
  function f(p) {
    if (p.preventDefault(), l(!0), !u(n.reg) || !n.name || !n.capacityTons || !n.acquisitionCost) return;
    const b = parseFloat(n.capacityTons), m = parseFloat(n.acquisitionCost.replace(/[^0-9.]/g, "")), v = t({ reg: n.reg.toUpperCase(), name: n.name, type: n.type, capacity: `${b} T`, capacityTons: b, odometer: "0 km", odoKm: 0, acquisitionCost: m, revenue: 0, status: "Available", fuel: n.fuel, year: parseInt(n.year), driverId: null, region: n.region });
    if (v) {
      o(v);
      return;
    }
    r();
  }
  return /* @__PURE__ */ h(d, { _fgT: Ha, _fgS: "d3bl367", _fgB: 1783845435687, _fgD: !0, title: "Add New Vehicle", onClose: r, "data-fg-d3bl367": ":0:/src/app/App.tsx:561:5:42753:1916:e:Modal:e:1::::DXBq", children: /* @__PURE__ */ P(d, { _fgT: "form", _fgS: "d3bl368", _fgB: 1783845435687, onSubmit: f, className: "p-5 space-y-4", "data-fg-d3bl368": ":0:/src/app/App.tsx:562:7:42809:1847:e:form:etetete", children: [
    /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl369", _fgB: 1783845435687, label: "Registration Number *", value: n.reg, onChange: c("reg"), onBlur: (p) => u(p.target.value), placeholder: "e.g. KXX 000X", error: i || (s && !n.reg ? "Required" : ""), "data-fg-d3bl369": ":0:/src/app/App.tsx:563:9:42874:211:e:FInput::::::DCLL" }),
    /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl370", _fgB: 1783845435687, label: "Vehicle Name *", value: n.name, onChange: c("name"), placeholder: "e.g. Mercedes Actros 2645", error: s && !n.name ? "Required" : "", "data-fg-d3bl370": ":0:/src/app/App.tsx:564:9:43094:163:e:FInput::::::DCLL" }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl371", _fgB: 1783845435687, className: "grid grid-cols-2 gap-4", "data-fg-d3bl371": ":0:/src/app/App.tsx:565:9:43266:1139:e:div:etetetetete", children: [
      /* @__PURE__ */ h(d, { _fgT: hf, _fgS: "d3bl372", _fgB: 1783845435687, label: "Vehicle Type", value: n.type, onChange: c("type"), "data-fg-d3bl372": ":0:/src/app/App.tsx:566:11:43317:178:e:FSelect:x:::::BIBr", children: ["Heavy Truck", "Medium Truck", "Van", "SUV", "Pickup"].map((p) => /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl374", _fgB: 1783845435687, "data-fg-d3bl374": ":0:/src/app/App.tsx:566:149:43455:28:e:option:x", children: p }, p)) }),
      /* @__PURE__ */ h(d, { _fgT: hf, _fgS: "d3bl376", _fgB: 1783845435687, label: "Fuel Type", value: n.fuel, onChange: c("fuel"), "data-fg-d3bl376": ":0:/src/app/App.tsx:567:11:43506:162:e:FSelect:x:::::BIBr", children: ["Diesel", "Petrol", "Hybrid", "Electric"].map((p) => /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl378", _fgB: 1783845435687, "data-fg-d3bl378": ":0:/src/app/App.tsx:567:133:43628:28:e:option:x", children: p }, p)) }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl380", _fgB: 1783845435687, label: "Max Capacity (Tonnes) *", type: "number", min: "0.1", step: "0.1", value: n.capacityTons, onChange: c("capacityTons"), placeholder: "e.g. 30", error: s && !n.capacityTons ? "Required" : "", "data-fg-d3bl380": ":0:/src/app/App.tsx:568:11:43679:213:e:FInput::::::DCLL" }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl381", _fgB: 1783845435687, label: "Year", type: "number", min: "2000", max: "2025", value: n.year, onChange: c("year"), "data-fg-d3bl381": ":0:/src/app/App.tsx:569:11:43903:101:e:FInput::::::DCLL" }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl382", _fgB: 1783845435687, label: "Acquisition Cost ($) *", value: n.acquisitionCost, onChange: c("acquisitionCost"), placeholder: "e.g. 145000", error: s && !n.acquisitionCost ? "Required" : "", "data-fg-d3bl382": ":0:/src/app/App.tsx:570:11:44015:190:e:FInput::::::DCLL" }),
      /* @__PURE__ */ h(d, { _fgT: hf, _fgS: "d3bl383", _fgB: 1783845435687, label: "Region", value: n.region, onChange: c("region"), "data-fg-d3bl383": ":0:/src/app/App.tsx:571:11:44216:174:e:FSelect:x:::::BIBr", children: ["Nairobi", "Mombasa", "Kisumu", "Eldoret", "Nakuru"].map((p) => /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl385", _fgB: 1783845435687, "data-fg-d3bl385": ":0:/src/app/App.tsx:571:145:44350:28:e:option:x", children: p }, p)) })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl387", _fgB: 1783845435687, className: "flex justify-end gap-3 pt-2", "data-fg-d3bl387": ":0:/src/app/App.tsx:573:9:44414:228:e:div:ee", children: [
      /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl388", _fgB: 1783845435687, label: "Cancel", onClick: r, "data-fg-d3bl388": ":0:/src/app/App.tsx:573:54:44459:40:e:Btn::::::B95h" }),
      /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl389", _fgB: 1783845435687, type: "submit", className: "px-4 py-2 bg-[#2563EB] text-white rounded-lg text-xs font-medium hover:bg-blue-700", "data-fg-d3bl389": ":0:/src/app/App.tsx:573:94:44499:137:e:button:t", children: "Add Vehicle" })
    ] })
  ] }) });
}
function Ek({ drivers: e, role: t }) {
  const [r, n] = Z(""), a = t.id === "safety-officer", i = e.filter((o) => !r || o.name.toLowerCase().includes(r.toLowerCase()) || o.license.toLowerCase().includes(r.toLowerCase()));
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl391", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl391": ":0:/src/app/App.tsx:586:5:45116:4477:e:div:etetx:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl392",
        _fgB: 1783845435687,
        title: "Driver Management",
        sub: "Monitor performance, compliance, and availability",
        action: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl393", _fgB: 1783845435687, className: "flex gap-2", "data-fg-d3bl393": ":0:/src/app/App.tsx:588:17:45263:204:e:div:ex", children: [
          /* @__PURE__ */ h(d, { _fgT: us, _fgS: "d3bl394", _fgB: 1783845435687, placeholder: "Search drivers...", value: r, onChange: n, "data-fg-d3bl394": ":0:/src/app/App.tsx:588:45:45291:81:e:SearchBar::::::BBoe" }),
          t.id === "fleet-manager" && /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl396", _fgB: 1783845435687, icon: zt, label: "Add Driver", variant: "primary", "data-fg-d3bl396": ":0:/src/app/App.tsx:588:158:45404:56:e:Btn::::::B95h" })
        ] }),
        "data-fg-d3bl392": ":0:/src/app/App.tsx:587:7:45150:327:e:SectionHeader::::::w7H"
      }
    ),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl397", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl397": ":0:/src/app/App.tsx:590:7:45484:662:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl398", _fgB: 1783845435687, label: "Available", value: String(e.filter((o) => o.status === "Available").length), icon: Rx, color: "green", "data-fg-d3bl398": ":0:/src/app/App.tsx:591:9:45548:129:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl399", _fgB: 1783845435687, label: "On Trip", value: String(e.filter((o) => o.status === "On Trip").length), icon: Ga, color: "blue", "data-fg-d3bl399": ":0:/src/app/App.tsx:592:9:45686:120:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl400", _fgB: 1783845435687, label: "Suspended", value: String(e.filter((o) => o.status === "Suspended").length), icon: Gr, color: "red", "data-fg-d3bl400": ":0:/src/app/App.tsx:593:9:45815:125:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl401", _fgB: 1783845435687, label: "Expiring ≤90d", value: String(e.filter((o) => Math.ceil((new Date(o.expiry).getTime() - Vt.getTime()) / 864e5) <= 90).length), icon: ay, color: "amber", "data-fg-d3bl401": ":0:/src/app/App.tsx:594:9:45949:184:e:KPICard::::::Dac7" })
    ] }),
    i.length === 0 ? /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl403", _fgB: 1783845435687, icon: Ud, title: "No drivers found", sub: `No drivers match "${r}"`, "data-fg-d3bl403": ":0:/src/app/App.tsx:597:11:46186:89:e:EmptyState::::::DT2d" }) : /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl404", _fgB: 1783845435687, className: "bg-card rounded-xl border border-border overflow-hidden", "data-fg-d3bl404": ":0:/src/app/App.tsx:599:11:46298:3273:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl405", _fgB: 1783845435687, className: "overflow-x-auto", "data-fg-d3bl405": ":0:/src/app/App.tsx:600:13:46384:3170:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "table", _fgS: "d3bl406", _fgB: 1783845435687, className: "w-full text-sm", "data-fg-d3bl406": ":0:/src/app/App.tsx:601:15:46432:3103:e:table:ete", children: [
      /* @__PURE__ */ h(d, { _fgT: "thead", _fgS: "d3bl407", _fgB: 1783845435687, "data-fg-d3bl407": ":0:/src/app/App.tsx:602:17:46483:167:e:thead:e", children: /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl408", _fgB: 1783845435687, "data-fg-d3bl408": ":0:/src/app/App.tsx:602:24:46490:152:e:tr:eeeexeee", children: [
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl409", _fgB: 1783845435687, "data-fg-d3bl409": ":0:/src/app/App.tsx:602:28:46494:15:e:Th:t:::::DLJT", children: "Driver" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl411", _fgB: 1783845435687, "data-fg-d3bl411": ":0:/src/app/App.tsx:602:43:46509:16:e:Th:t:::::DLJT", children: "License" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl413", _fgB: 1783845435687, "data-fg-d3bl413": ":0:/src/app/App.tsx:602:59:46525:17:e:Th:t:::::DLJT", children: "Category" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl415", _fgB: 1783845435687, "data-fg-d3bl415": ":0:/src/app/App.tsx:602:76:46542:15:e:Th:t:::::DLJT", children: "Expiry" }),
        a && /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl418", _fgB: 1783845435687, "data-fg-d3bl418": ":0:/src/app/App.tsx:602:104:46570:21:e:Th:t:::::DLJT", children: "Safety Score" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl420", _fgB: 1783845435687, "data-fg-d3bl420": ":0:/src/app/App.tsx:602:126:46592:14:e:Th:t:::::DLJT", children: "Trips" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl422", _fgB: 1783845435687, "data-fg-d3bl422": ":0:/src/app/App.tsx:602:140:46606:15:e:Th:t:::::DLJT", children: "Status" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl424", _fgB: 1783845435687, "data-fg-d3bl424": ":0:/src/app/App.tsx:602:155:46621:16:e:Th:t:::::DLJT", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ h(d, { _fgT: "tbody", _fgS: "d3bl426", _fgB: 1783845435687, "data-fg-d3bl426": ":0:/src/app/App.tsx:603:17:46667:2845:e:tbody:x", children: i.map((o) => {
        const s = Math.ceil((new Date(o.expiry).getTime() - Vt.getTime()) / 864e5), l = s < 0 ? "text-red-600 font-bold" : s < 30 ? "text-red-600 font-semibold" : s < 90 ? "text-amber-600" : "text-muted-foreground", c = o.safety >= 90 ? "#22C55E" : o.safety >= 80 ? "#2563EB" : o.safety >= 70 ? "#F59E0B" : "#EF4444";
        return /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl428", _fgB: 1783845435687, className: "hover:bg-slate-50 transition-colors cursor-pointer", "data-fg-d3bl428": ":0:/src/app/App.tsx:609:23:47179:2263:e:tr:etetetetxtetete", children: [
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl429", _fgB: 1783845435687, "data-fg-d3bl429": ":0:/src/app/App.tsx:610:25:47282:497:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl430", _fgB: 1783845435687, className: "flex items-center gap-2.5", "data-fg-d3bl430": ":0:/src/app/App.tsx:611:27:47313:436:e:div:ete", children: [
            /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl431", _fgB: 1783845435687, className: "w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0", "data-fg-d3bl431": ":0:/src/app/App.tsx:612:29:47385:182:e:div:x", children: zn(o.name) }),
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl433", _fgB: 1783845435687, "data-fg-d3bl433": ":0:/src/app/App.tsx:613:29:47596:120:e:div:ee", children: [
              /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl434", _fgB: 1783845435687, className: "font-medium text-sm", "data-fg-d3bl434": ":0:/src/app/App.tsx:613:34:47601:47:e:p:x", children: o.name }),
              /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl436", _fgB: 1783845435687, className: "text-[11px] text-muted-foreground", "data-fg-d3bl436": ":0:/src/app/App.tsx:613:81:47648:62:e:p:x", children: o.phone })
            ] })
          ] }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl438", _fgB: 1783845435687, "data-fg-d3bl438": ":0:/src/app/App.tsx:616:25:47804:63:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl439", _fgB: 1783845435687, className: "font-mono text-xs", "data-fg-d3bl439": ":0:/src/app/App.tsx:616:29:47808:54:e:span:x", children: o.license }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl441", _fgB: 1783845435687, "data-fg-d3bl441": ":0:/src/app/App.tsx:617:25:47892:21:e:Td:x:::::DLJP", children: o.category }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl443", _fgB: 1783845435687, "data-fg-d3bl443": ":0:/src/app/App.tsx:618:25:47938:124:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "span", _fgS: "d3bl444", _fgB: 1783845435687, className: `text-xs ${l}`, "data-fg-d3bl444": ":0:/src/app/App.tsx:618:29:47942:115:e:span:xx", children: [
            o.expiry,
            s < 30 ? ` (${s < 0 ? "EXPIRED" : s + "d"})` : ""
          ] }) }),
          a && /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl448", _fgB: 1783845435687, "data-fg-d3bl448": ":0:/src/app/App.tsx:620:27:48128:463:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl449", _fgB: 1783845435687, className: "flex items-center gap-2", "data-fg-d3bl449": ":0:/src/app/App.tsx:621:29:48161:398:e:div:ete", children: [
            /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl450", _fgB: 1783845435687, className: "w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden", "data-fg-d3bl450": ":0:/src/app/App.tsx:622:31:48233:173:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl451", _fgB: 1783845435687, className: "h-full rounded-full", style: { width: `${o.safety}%`, background: c }, "data-fg-d3bl451": ":0:/src/app/App.tsx:622:101:48303:97:e:div" }) }),
            /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl452", _fgB: 1783845435687, className: "text-xs font-semibold", style: { color: c }, "data-fg-d3bl452": ":0:/src/app/App.tsx:623:31:48437:87:e:span:x", children: o.safety })
          ] }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl454", _fgB: 1783845435687, "data-fg-d3bl454": ":0:/src/app/App.tsx:627:25:48643:57:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl455", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl455": ":0:/src/app/App.tsx:627:29:48647:48:e:span:x", children: o.trips }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl457", _fgB: 1783845435687, "data-fg-d3bl457": ":0:/src/app/App.tsx:628:25:48725:36:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl458", _fgB: 1783845435687, status: o.status, "data-fg-d3bl458": ":0:/src/app/App.tsx:628:29:48729:27:e:Badge::::::7RY" }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl459", _fgB: 1783845435687, "data-fg-d3bl459": ":0:/src/app/App.tsx:629:25:48786:628:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl460", _fgB: 1783845435687, className: "flex items-center gap-1.5", "data-fg-d3bl460": ":0:/src/app/App.tsx:630:27:48817:567:e:div:etxtx", children: [
            /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl461", _fgB: 1783845435687, className: "p-1.5 hover:bg-slate-100 rounded-md text-muted-foreground", "data-fg-d3bl461": ":0:/src/app/App.tsx:631:29:48889:104:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Kd, _fgS: "d3bl462", _fgB: 1783845435687, size: 13, "data-fg-d3bl462": ":0:node_modules/lucide-react:631:107:48967:17:e:Eye::::::EJvT" }) }),
            t.id === "fleet-manager" && /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl464", _fgB: 1783845435687, className: "p-1.5 hover:bg-slate-100 rounded-md text-muted-foreground", "data-fg-d3bl464": ":0:/src/app/App.tsx:632:61:49054:106:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: sy, _fgS: "d3bl465", _fgB: 1783845435687, size: 13, "data-fg-d3bl465": ":0:node_modules/lucide-react:632:139:49132:19:e:Edit2::::::Ca4I" }) }),
            a && o.safety < 75 && /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl467", _fgB: 1783845435687, className: "p-1.5 hover:bg-amber-50 rounded-md text-amber-600", title: "Flag for review", "data-fg-d3bl467": ":0:/src/app/App.tsx:633:59:49220:130:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: cr, _fgS: "d3bl468", _fgB: 1783845435687, size: 13, "data-fg-d3bl468": ":0:node_modules/lucide-react:633:153:49314:27:e:AlertTriangle::::::Ruk" }) })
          ] }) })
        ] }, o.id);
      }) })
    ] }) }) })
  ] });
}
const bf = { from: "", to: "", date: "2025-07-14", distance: "", vehicleId: "", driverId: "", cargo: "", weight: "", notes: "" };
function Ck({ vehicles: e, drivers: t, trips: r, onDispatch: n, onComplete: a, onCancel: i }) {
  const [o, s] = Z("All"), [l, c] = Z(""), [u, f] = Z(!1), [p, b] = Z(1), [m, v] = Z(bf), [g, _] = Z(null), [x, A] = Z(null), [w, y] = Z(""), [S, O] = Z(""), T = e.find((k) => k.id === m.vehicleId), C = parseFloat(m.weight), M = T && !isNaN(C) && C > T.capacityTons, B = !!(m.from && m.to && m.vehicleId && m.driverId && m.cargo && m.weight && !M), N = e.filter((k) => k.status === "Available"), j = t.filter((k) => k.status !== "Suspended" && k.status !== "On Trip" && !Si(k.expiry));
  function $() {
    if (!B) return;
    const k = t.find((L) => L.id === m.driverId);
    n({ from: m.from, to: m.to, vehicleId: m.vehicleId, vehicleReg: T.reg, driverId: m.driverId, driverName: k.name, cargo: m.cargo, weight: C, distance: m.distance || "—", date: m.date, eta: m.date }), f(!1), b(1), v(bf);
  }
  const I = r.filter((k) => (o === "All" || k.status === o) && (!l || k.id.includes(l) || k.from.toLowerCase().includes(l.toLowerCase()) || k.to.toLowerCase().includes(l.toLowerCase()))), R = ["Route", "Vehicle", "Driver", "Cargo", "Dispatch"], q = [!!(m.from && m.to), !!m.vehicleId, !!m.driverId, !!(m.cargo && m.weight && !M), !0];
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl469", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl469": ":0:/src/app/App.tsx:684:5:52167:15937:e:div:etetetxtxtxtxtxtxtx:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl470",
        _fgB: 1783845435687,
        title: "Dispatch Center",
        sub: "Manage and monitor all fleet trips",
        action: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl471", _fgB: 1783845435687, className: "flex gap-2", "data-fg-d3bl471": ":0:/src/app/App.tsx:686:17:52297:231:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: us, _fgS: "d3bl472", _fgB: 1783845435687, placeholder: "Search trips...", value: l, onChange: c, "data-fg-d3bl472": ":0:/src/app/App.tsx:686:45:52325:79:e:SearchBar::::::BBoe" }),
          /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl473", _fgB: 1783845435687, icon: zt, label: "New Trip", variant: "primary", onClick: () => {
            f(!0), b(1), v(bf);
          }, "data-fg-d3bl473": ":0:/src/app/App.tsx:686:124:52404:118:e:Btn::::::B95h" })
        ] }),
        "data-fg-d3bl470": ":0:/src/app/App.tsx:685:7:52201:337:e:SectionHeader::::::w7H"
      }
    ),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl474", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl474": ":0:/src/app/App.tsx:688:7:52545:589:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl475", _fgB: 1783845435687, label: "Active", value: String(r.filter((k) => k.status === "Active").length), icon: yf, color: "cyan", "data-fg-d3bl475": ":0:/src/app/App.tsx:689:9:52609:114:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl476", _fgB: 1783845435687, label: "Pending", value: String(r.filter((k) => k.status === "Pending").length), icon: vf, color: "amber", "data-fg-d3bl476": ":0:/src/app/App.tsx:690:9:52732:119:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl477", _fgB: 1783845435687, label: "Completed", value: String(r.filter((k) => k.status === "Completed").length), icon: yt, color: "green", "data-fg-d3bl477": ":0:/src/app/App.tsx:691:9:52860:129:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl478", _fgB: 1783845435687, label: "Cancelled", value: String(r.filter((k) => k.status === "Cancelled").length), icon: Gr, color: "red", "data-fg-d3bl478": ":0:/src/app/App.tsx:692:9:52998:123:e:KPICard::::::Dac7" })
    ] }),
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl479", _fgB: 1783845435687, className: "flex gap-2 flex-wrap", "data-fg-d3bl479": ":0:/src/app/App.tsx:694:7:53141:410:e:div:x", children: ["All", "Active", "Pending", "Completed", "Cancelled"].map((k) => /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl481", _fgB: 1783845435687, onClick: () => s(k), className: `px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${o === k ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-card text-muted-foreground border-border hover:text-foreground"}`, "data-fg-d3bl481": ":0:/src/app/App.tsx:696:11:53265:261:e:button:x", children: k }, k)) }),
    I.length === 0 ? /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl484", _fgB: 1783845435687, icon: Ga, title: "No trips found", sub: l ? `No trips match "${l}"` : "No trips in this status.", action: /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl485", _fgB: 1783845435687, icon: zt, label: "New Trip", variant: "primary", onClick: () => f(!0), "data-fg-d3bl485": ":0:/src/app/App.tsx:700:140:53720:87:e:Btn::::::B95h" }), "data-fg-d3bl484": ":0:/src/app/App.tsx:700:11:53591:220:e:EmptyState::::::DT2d" }) : /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl486", _fgB: 1783845435687, className: "bg-card rounded-xl border border-border overflow-hidden", "data-fg-d3bl486": ":0:/src/app/App.tsx:702:11:53834:1999:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl487", _fgB: 1783845435687, className: "overflow-x-auto", "data-fg-d3bl487": ":0:/src/app/App.tsx:703:13:53920:1896:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "table", _fgS: "d3bl488", _fgB: 1783845435687, className: "w-full text-sm", "data-fg-d3bl488": ":0:/src/app/App.tsx:704:15:53968:1829:e:table:ete", children: [
      /* @__PURE__ */ h(d, { _fgT: "thead", _fgS: "d3bl489", _fgB: 1783845435687, "data-fg-d3bl489": ":0:/src/app/App.tsx:705:17:54019:158:e:thead:e", children: /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl490", _fgB: 1783845435687, "data-fg-d3bl490": ":0:/src/app/App.tsx:705:24:54026:143:e:tr:eeeeeeeee", children: [
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl491", _fgB: 1783845435687, "data-fg-d3bl491": ":0:/src/app/App.tsx:705:28:54030:16:e:Th:t:::::DLJT", children: "Trip ID" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl493", _fgB: 1783845435687, "data-fg-d3bl493": ":0:/src/app/App.tsx:705:44:54046:14:e:Th:t:::::DLJT", children: "Route" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl495", _fgB: 1783845435687, "data-fg-d3bl495": ":0:/src/app/App.tsx:705:58:54060:16:e:Th:t:::::DLJT", children: "Vehicle" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl497", _fgB: 1783845435687, "data-fg-d3bl497": ":0:/src/app/App.tsx:705:74:54076:15:e:Th:t:::::DLJT", children: "Driver" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl499", _fgB: 1783845435687, "data-fg-d3bl499": ":0:/src/app/App.tsx:705:89:54091:14:e:Th:t:::::DLJT", children: "Cargo" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl501", _fgB: 1783845435687, "data-fg-d3bl501": ":0:/src/app/App.tsx:705:103:54105:15:e:Th:t:::::DLJT", children: "Weight" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl503", _fgB: 1783845435687, "data-fg-d3bl503": ":0:/src/app/App.tsx:705:118:54120:13:e:Th:t:::::DLJT", children: "Date" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl505", _fgB: 1783845435687, "data-fg-d3bl505": ":0:/src/app/App.tsx:705:131:54133:15:e:Th:t:::::DLJT", children: "Status" }),
        /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl507", _fgB: 1783845435687, "data-fg-d3bl507": ":0:/src/app/App.tsx:705:146:54148:16:e:Th:t:::::DLJT", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ h(d, { _fgT: "tbody", _fgS: "d3bl509", _fgB: 1783845435687, "data-fg-d3bl509": ":0:/src/app/App.tsx:706:17:54194:1580:e:tbody:x", children: I.map((k) => /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl511", _fgB: 1783845435687, className: "hover:bg-slate-50 transition-colors", "data-fg-d3bl511": ":0:/src/app/App.tsx:708:21:54261:1466:e:tr:etetetetetetetete", children: [
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl512", _fgB: 1783845435687, "data-fg-d3bl512": ":0:/src/app/App.tsx:709:23:54347:84:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl513", _fgB: 1783845435687, className: "font-mono text-xs font-medium text-blue-600", "data-fg-d3bl513": ":0:/src/app/App.tsx:709:27:54351:75:e:span:x", children: k.id }) }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl515", _fgB: 1783845435687, "data-fg-d3bl515": ":0:/src/app/App.tsx:710:23:54454:176:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl516", _fgB: 1783845435687, className: "flex items-center gap-1 font-medium text-sm", "data-fg-d3bl516": ":0:/src/app/App.tsx:710:27:54458:167:e:div:eee", children: [
          /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl517", _fgB: 1783845435687, "data-fg-d3bl517": ":0:/src/app/App.tsx:710:88:54519:21:e:span:x", children: k.from }),
          /* @__PURE__ */ h(d, { _fgT: Ti, _fgS: "d3bl519", _fgB: 1783845435687, size: 12, className: "text-muted-foreground", "data-fg-d3bl519": ":0:node_modules/lucide-react:710:109:54540:60:e:ChevronRight::::::ByYJ" }),
          /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl520", _fgB: 1783845435687, "data-fg-d3bl520": ":0:/src/app/App.tsx:710:169:54600:19:e:span:x", children: k.to })
        ] }) }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl522", _fgB: 1783845435687, "data-fg-d3bl522": ":0:/src/app/App.tsx:711:23:54653:66:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl523", _fgB: 1783845435687, className: "font-mono text-xs", "data-fg-d3bl523": ":0:/src/app/App.tsx:711:27:54657:57:e:span:x", children: k.vehicleReg }) }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl525", _fgB: 1783845435687, "data-fg-d3bl525": ":0:/src/app/App.tsx:712:23:54742:23:e:Td:x:::::DLJP", children: k.driverName }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl527", _fgB: 1783845435687, "data-fg-d3bl527": ":0:/src/app/App.tsx:713:23:54788:65:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl528", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl528": ":0:/src/app/App.tsx:713:27:54792:56:e:span:x", children: k.cargo }) }),
        /* @__PURE__ */ P(d, { _fgT: te, _fgS: "d3bl530", _fgB: 1783845435687, "data-fg-d3bl530": ":0:/src/app/App.tsx:714:23:54876:20:e:Td:xt:::::DLJP", children: [
          k.weight,
          "T"
        ] }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl533", _fgB: 1783845435687, "data-fg-d3bl533": ":0:/src/app/App.tsx:715:23:54919:72:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl534", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl534": ":0:/src/app/App.tsx:715:27:54923:63:e:span:x", children: k.date }) }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl536", _fgB: 1783845435687, "data-fg-d3bl536": ":0:/src/app/App.tsx:716:23:55014:36:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl537", _fgB: 1783845435687, status: k.status, "data-fg-d3bl537": ":0:/src/app/App.tsx:716:27:55018:27:e:Badge::::::7RY" }) }),
        /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl538", _fgB: 1783845435687, "data-fg-d3bl538": ":0:/src/app/App.tsx:717:23:55073:628:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl539", _fgB: 1783845435687, className: "flex items-center gap-1.5", "data-fg-d3bl539": ":0:/src/app/App.tsx:718:25:55102:571:e:div:xtxte", children: [
          k.status === "Active" && /* @__PURE__ */ P(St, { children: [
            /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl542", _fgB: 1783845435687, label: "Complete", variant: "success", onClick: () => {
              _(k), y(""), O("");
            }, "data-fg-d3bl542": ":0:/src/app/App.tsx:719:55:55200:114:e:Btn::::::B95h" }),
            /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl543", _fgB: 1783845435687, label: "Cancel", variant: "danger", onClick: () => A(k), "data-fg-d3bl543": ":0:/src/app/App.tsx:719:169:55314:69:e:Btn::::::B95h" })
          ] }),
          k.status === "Pending" && /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl545", _fgB: 1783845435687, label: "Cancel", variant: "danger", onClick: () => A(k), "data-fg-d3bl545": ":0:/src/app/App.tsx:720:54:55441:69:e:Btn::::::B95h" }),
          /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl546", _fgB: 1783845435687, className: "p-1.5 hover:bg-slate-100 rounded-md text-muted-foreground", "data-fg-d3bl546": ":0:/src/app/App.tsx:721:27:55538:104:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Kd, _fgS: "d3bl547", _fgB: 1783845435687, size: 13, "data-fg-d3bl547": ":0:node_modules/lucide-react:721:105:55616:17:e:Eye::::::EJvT" }) })
        ] }) })
      ] }, k.id)) })
    ] }) }) }),
    g && /* @__PURE__ */ h(d, { _fgT: Ha, _fgS: "d3bl550", _fgB: 1783845435687, title: `Complete ${g.id}`, onClose: () => _(null), "data-fg-d3bl550": ":0:/src/app/App.tsx:734:9:55905:1348:e:Modal:e:::::DXBq", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl551", _fgB: 1783845435687, className: "p-5 space-y-4", "data-fg-d3bl551": ":0:/src/app/App.tsx:735:11:55993:1243:e:div:etetetete", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl552", _fgB: 1783845435687, className: "p-3 bg-slate-50 rounded-lg border border-border text-sm", "data-fg-d3bl552": ":0:/src/app/App.tsx:736:13:56037:288:e:div:ee", children: [
        /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl553", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl553": ":0:/src/app/App.tsx:736:86:56110:64:e:p:xtx", children: [
          g.from,
          " → ",
          g.to
        ] }),
        /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl557", _fgB: 1783845435687, className: "text-muted-foreground text-xs mt-0.5", "data-fg-d3bl557": ":0:/src/app/App.tsx:736:150:56174:145:e:p:xtxtxtxt", children: [
          g.vehicleReg,
          " · ",
          g.driverName,
          " · ",
          g.cargo,
          " · ",
          g.weight,
          "T"
        ] })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl566", _fgB: 1783845435687, label: "Final Odometer (km) *", type: "number", value: w, onChange: (k) => y(k.target.value), placeholder: "e.g. 89720", "data-fg-d3bl566": ":0:/src/app/App.tsx:737:13:56338:140:e:FInput::::::DCLL" }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl567", _fgB: 1783845435687, label: "Fuel Consumed (Litres) *", type: "number", value: S, onChange: (k) => O(k.target.value), placeholder: "e.g. 180", "data-fg-d3bl567": ":0:/src/app/App.tsx:738:13:56491:143:e:FInput::::::DCLL" }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl568", _fgB: 1783845435687, className: "p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800", "data-fg-d3bl568": ":0:/src/app/App.tsx:739:13:56647:266:e:div:tetetet", children: [
        "Completing will restore ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl570", _fgB: 1783845435687, "data-fg-d3bl570": ":0:/src/app/App.tsx:739:134:56768:39:e:strong:x", children: g.vehicleReg }),
        " and ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl573", _fgB: 1783845435687, "data-fg-d3bl573": ":0:/src/app/App.tsx:739:178:56812:39:e:strong:x", children: g.driverName }),
        " to ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl576", _fgB: 1783845435687, "data-fg-d3bl576": ":0:/src/app/App.tsx:739:221:56855:26:e:strong:t", children: "Available" }),
        " and log fuel consumption."
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl579", _fgB: 1783845435687, className: "flex justify-end gap-3", "data-fg-d3bl579": ":0:/src/app/App.tsx:740:13:56926:293:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl580", _fgB: 1783845435687, label: "Cancel", onClick: () => _(null), "data-fg-d3bl580": ":0:/src/app/App.tsx:740:53:56966:57:e:Btn::::::B95h" }),
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl581", _fgB: 1783845435687, label: "Mark Completed", variant: "success", disabled: !w || !S, onClick: () => {
          a(g.id, `${w} km`, parseFloat(S)), _(null);
        }, "data-fg-d3bl581": ":0:/src/app/App.tsx:740:110:57023:190:e:Btn::::::B95h" })
      ] })
    ] }) }),
    x && /* @__PURE__ */ h(d, { _fgT: Ha, _fgS: "d3bl584", _fgB: 1783845435687, title: "Cancel Trip", onClose: () => A(null), "data-fg-d3bl584": ":0:/src/app/App.tsx:747:9:57319:610:e:Modal:e:::::DXBq", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl585", _fgB: 1783845435687, className: "p-5 space-y-4", "data-fg-d3bl585": ":0:/src/app/App.tsx:748:11:57390:522:e:div:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl586", _fgB: 1783845435687, className: "p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800", "data-fg-d3bl586": ":0:/src/app/App.tsx:749:13:57434:240:e:div:tetetet", children: [
        "Cancel ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl588", _fgB: 1783845435687, "data-fg-d3bl588": ":0:/src/app/App.tsx:749:105:57526:29:e:strong:x", children: x.id }),
        "? This will restore ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl591", _fgB: 1783845435687, "data-fg-d3bl591": ":0:/src/app/App.tsx:749:154:57575:37:e:strong:x", children: x.vehicleReg }),
        " and ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl594", _fgB: 1783845435687, "data-fg-d3bl594": ":0:/src/app/App.tsx:749:196:57617:37:e:strong:x", children: x.driverName }),
        " to Available."
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl597", _fgB: 1783845435687, className: "flex justify-end gap-3", "data-fg-d3bl597": ":0:/src/app/App.tsx:750:13:57687:208:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl598", _fgB: 1783845435687, label: "Keep Trip", onClick: () => A(null), "data-fg-d3bl598": ":0:/src/app/App.tsx:750:53:57727:58:e:Btn::::::B95h" }),
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl599", _fgB: 1783845435687, label: "Yes, Cancel", variant: "danger", onClick: () => {
          i(x.id), A(null);
        }, "data-fg-d3bl599": ":0:/src/app/App.tsx:750:111:57785:104:e:Btn::::::B95h" })
      ] })
    ] }) }),
    u && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl602", _fgB: 1783845435687, className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4", "data-fg-d3bl602": ":0:/src/app/App.tsx:757:9:57998:10086:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl603", _fgB: 1783845435687, className: "bg-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto", "data-fg-d3bl603": ":0:/src/app/App.tsx:758:11:58111:9958:e:div:etetete", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl604", _fgB: 1783845435687, className: "flex items-center justify-between p-6 border-b border-border", "data-fg-d3bl604": ":0:/src/app/App.tsx:759:13:58218:391:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl605", _fgB: 1783845435687, "data-fg-d3bl605": ":0:/src/app/App.tsx:760:15:58311:130:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "h2", _fgS: "d3bl606", _fgB: 1783845435687, className: "font-bold text-lg", "data-fg-d3bl606": ":0:/src/app/App.tsx:760:20:58316:54:e:h2:t", children: "Create New Trip" }),
          /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl608", _fgB: 1783845435687, className: "text-sm text-muted-foreground", "data-fg-d3bl608": ":0:/src/app/App.tsx:760:74:58370:65:e:p:txt", children: [
            "Step ",
            p,
            " of 5"
          ] })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl612", _fgB: 1783845435687, onClick: () => f(!1), className: "p-2 hover:bg-slate-100 rounded-lg text-muted-foreground", "data-fg-d3bl612": ":0:/src/app/App.tsx:761:15:58456:134:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Va, _fgS: "d3bl613", _fgB: 1783845435687, size: 16, "data-fg-d3bl613": ":0:node_modules/lucide-react:761:125:58566:15:e:X::::::TvS" }) })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl614", _fgB: 1783845435687, className: "px-6 pt-5", "data-fg-d3bl614": ":0:/src/app/App.tsx:763:13:58622:1039:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl615", _fgB: 1783845435687, className: "flex items-center gap-0", "data-fg-d3bl615": ":0:/src/app/App.tsx:764:15:58664:978:e:div:x", children: R.map((k, L) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl617", _fgB: 1783845435687, className: "flex items-center flex-1", "data-fg-d3bl617": ":0:/src/app/App.tsx:766:19:58763:838:e:div:etx", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl618", _fgB: 1783845435687, className: "flex flex-col items-center gap-1 flex-shrink-0", "data-fg-d3bl618": ":0:/src/app/App.tsx:767:21:58834:593:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl619", _fgB: 1783845435687, className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${L + 1 < p ? "bg-[#2563EB] border-[#2563EB] text-white" : L + 1 === p ? "bg-white border-[#2563EB] text-[#2563EB]" : "bg-white border-slate-200 text-slate-400"}`, "data-fg-d3bl619": ":0:/src/app/App.tsx:768:23:58921:339:e:div:x", children: L + 1 < p ? /* @__PURE__ */ h(d, { _fgT: yt, _fgS: "d3bl621", _fgB: 1783845435687, size: 14, "data-fg-d3bl621": ":0:node_modules/lucide-react:768:322:59220:25:e:CheckCircle::::::C4Wc" }) : L + 1 }),
          /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl622", _fgB: 1783845435687, className: `text-[10px] font-medium ${L + 1 === p ? "text-[#2563EB]" : "text-muted-foreground"}`, "data-fg-d3bl622": ":0:/src/app/App.tsx:769:23:59283:117:e:span:x", children: k })
        ] }),
        L < R.length - 1 && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl625", _fgB: 1783845435687, className: `flex-1 h-0.5 mx-1 rounded-full ${L + 1 < p ? "bg-[#2563EB]" : "bg-slate-200"}`, "data-fg-d3bl625": ":0:/src/app/App.tsx:771:46:59473:102:e:div" })
      ] }, L)) }) }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl626", _fgB: 1783845435687, className: "p-6", "data-fg-d3bl626": ":0:/src/app/App.tsx:776:13:59674:7587:e:div:xtxtxtxtx", children: [
        p === 1 && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl628", _fgB: 1783845435687, className: "space-y-4", "data-fg-d3bl628": ":0:/src/app/App.tsx:778:17:59743:832:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl629", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl629": ":0:/src/app/App.tsx:779:19:59789:50:e:h3:t", children: "Route Selection" }),
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl631", _fgB: 1783845435687, className: "grid grid-cols-2 gap-4", "data-fg-d3bl631": ":0:/src/app/App.tsx:780:19:59858:694:e:div:etetete", children: [
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl632", _fgB: 1783845435687, label: "Origin *", value: m.from, onChange: (k) => v((L) => ({ ...L, from: k.target.value })), placeholder: "e.g. Nairobi CBD", "data-fg-d3bl632": ":0:/src/app/App.tsx:781:21:59919:137:e:FInput::::::DCLL" }),
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl633", _fgB: 1783845435687, label: "Destination *", value: m.to, onChange: (k) => v((L) => ({ ...L, to: k.target.value })), placeholder: "e.g. Mombasa Port", "data-fg-d3bl633": ":0:/src/app/App.tsx:782:21:60077:139:e:FInput::::::DCLL" }),
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl634", _fgB: 1783845435687, label: "Departure Date", type: "date", value: m.date, onChange: (k) => v((L) => ({ ...L, date: k.target.value })), "data-fg-d3bl634": ":0:/src/app/App.tsx:783:21:60237:124:e:FInput::::::DCLL" }),
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl635", _fgB: 1783845435687, label: "Est. Distance", value: m.distance, onChange: (k) => v((L) => ({ ...L, distance: k.target.value })), placeholder: "e.g. 485 km", "data-fg-d3bl635": ":0:/src/app/App.tsx:784:21:60382:145:e:FInput::::::DCLL" })
          ] })
        ] }),
        p === 2 && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl637", _fgB: 1783845435687, className: "space-y-3", "data-fg-d3bl637": ":0:/src/app/App.tsx:789:17:60640:1472:e:div:etetx", children: [
          /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl638", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl638": ":0:/src/app/App.tsx:790:19:60686:49:e:h3:t", children: "Select Vehicle" }),
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl640", _fgB: 1783845435687, className: "flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800", "data-fg-d3bl640": ":0:/src/app/App.tsx:791:19:60754:230:e:div:etet", children: [
            /* @__PURE__ */ h(d, { _fgT: Qr, _fgS: "d3bl641", _fgB: 1783845435687, size: 13, "data-fg-d3bl641": ":0:node_modules/lucide-react:791:131:60866:18:e:Info::::::DcjU" }),
            "Only ",
            /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl643", _fgB: 1783845435687, "data-fg-d3bl643": ":0:/src/app/App.tsx:791:154:60889:26:e:strong:t", children: "Available" }),
            " vehicles are shown. Retired and In Shop vehicles are excluded."
          ] }),
          N.length === 0 ? /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl647", _fgB: 1783845435687, className: "p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800 flex items-center gap-2", "data-fg-d3bl647": ":0:/src/app/App.tsx:793:23:61052:180:e:div:et", children: [
            /* @__PURE__ */ h(d, { _fgT: cr, _fgS: "d3bl648", _fgB: 1783845435687, size: 14, "data-fg-d3bl648": ":0:node_modules/lucide-react:793:138:61167:27:e:AlertTriangle::::::Ruk" }),
            "No available vehicles right now."
          ] }) : N.map((k) => /* @__PURE__ */ P(d, { _fgT: "label", _fgS: "d3bl650", _fgB: 1783845435687, className: `flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all ${m.vehicleId === k.id ? "border-blue-400 bg-blue-50/40" : "border-border hover:bg-slate-50"}`, "data-fg-d3bl650": ":0:/src/app/App.tsx:795:23:61301:764:e:label:etete", children: [
            /* @__PURE__ */ h(d, { _fgT: "input", _fgS: "d3bl651", _fgB: 1783845435687, type: "radio", name: "vehicle", className: "accent-blue-600", checked: m.vehicleId === k.id, onChange: () => v((L) => ({ ...L, vehicleId: k.id })), "data-fg-d3bl651": ":0:/src/app/App.tsx:796:25:61530:156:e:input" }),
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl652", _fgB: 1783845435687, className: "flex-1", "data-fg-d3bl652": ":0:/src/app/App.tsx:797:25:61711:271:e:div:ee", children: [
              /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl653", _fgB: 1783845435687, className: "text-sm font-medium", "data-fg-d3bl653": ":0:/src/app/App.tsx:797:49:61735:120:e:p:xte", children: [
                k.name,
                " ",
                /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl655", _fgB: 1783845435687, className: "font-mono text-xs text-muted-foreground", "data-fg-d3bl655": ":0:/src/app/App.tsx:797:93:61779:72:e:span:x", children: k.reg })
              ] }),
              /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl657", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl657": ":0:/src/app/App.tsx:797:169:61855:121:e:p:xtetxtx", children: [
                k.type,
                " · Max ",
                /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl660", _fgB: 1783845435687, "data-fg-d3bl660": ":0:/src/app/App.tsx:797:229:61915:29:e:strong:x", children: k.capacity }),
                " · ",
                k.odometer,
                " · ",
                k.region
              ] })
            ] }),
            /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl666", _fgB: 1783845435687, status: k.status, "data-fg-d3bl666": ":0:/src/app/App.tsx:798:25:62007:27:e:Badge::::::7RY" })
          ] }, k.id))
        ] }),
        p === 3 && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl668", _fgB: 1783845435687, className: "space-y-3", "data-fg-d3bl668": ":0:/src/app/App.tsx:804:17:62177:2075:e:div:etxtx", children: [
          /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl669", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl669": ":0:/src/app/App.tsx:805:19:62223:48:e:h3:t", children: "Select Driver" }),
          t.filter((k) => k.status === "Suspended" || Si(k.expiry) || k.status === "On Trip").length > 0 && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl672", _fgB: 1783845435687, className: "flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800", "data-fg-d3bl672": ":0:/src/app/App.tsx:807:21:62422:303:e:div:ext", children: [
            /* @__PURE__ */ h(d, { _fgT: Qr, _fgS: "d3bl673", _fgB: 1783845435687, size: 13, "data-fg-d3bl673": ":0:node_modules/lucide-react:807:136:62537:18:e:Info::::::DcjU" }),
            t.filter((k) => k.status === "Suspended" || Si(k.expiry) || k.status === "On Trip").length,
            " driver(s) excluded — Suspended, On Trip, or expired license."
          ] }),
          j.length === 0 ? /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl677", _fgB: 1783845435687, className: "p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-800 flex items-center gap-2", "data-fg-d3bl677": ":0:/src/app/App.tsx:810:23:62813:166:e:div:et", children: [
            /* @__PURE__ */ h(d, { _fgT: Gr, _fgS: "d3bl678", _fgB: 1783845435687, size: 14, "data-fg-d3bl678": ":0:node_modules/lucide-react:810:132:62922:21:e:XCircle::::::BEhq" }),
            "No eligible drivers available."
          ] }) : j.map((k) => {
            const L = Math.ceil((new Date(k.expiry).getTime() - Vt.getTime()) / 864e5);
            return /* @__PURE__ */ P(d, { _fgT: "label", _fgS: "d3bl680", _fgB: 1783845435687, className: `flex items-center gap-3 p-3 border rounded-xl cursor-pointer transition-all ${m.driverId === k.id ? "border-blue-400 bg-blue-50/40" : "border-border hover:bg-slate-50"}`, "data-fg-d3bl680": ":0:/src/app/App.tsx:814:25:63187:993:e:label:etetete", children: [
              /* @__PURE__ */ h(d, { _fgT: "input", _fgS: "d3bl681", _fgB: 1783845435687, type: "radio", name: "driver", className: "accent-blue-600", checked: m.driverId === k.id, onChange: () => v((H) => ({ ...H, driverId: k.id })), "data-fg-d3bl681": ":0:/src/app/App.tsx:815:27:63417:153:e:input" }),
              /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl682", _fgB: 1783845435687, className: "w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0", "data-fg-d3bl682": ":0:/src/app/App.tsx:816:27:63597:182:e:div:x", children: zn(k.name) }),
              /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl684", _fgB: 1783845435687, className: "flex-1", "data-fg-d3bl684": ":0:/src/app/App.tsx:817:27:63806:287:e:div:ee", children: [
                /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl685", _fgB: 1783845435687, className: "text-sm font-medium", "data-fg-d3bl685": ":0:/src/app/App.tsx:817:51:63830:147:e:p:xtx", children: [
                  k.name,
                  " ",
                  k.status === "Off Duty" && /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl688", _fgB: 1783845435687, className: "text-xs text-muted-foreground ml-1", "data-fg-d3bl688": ":0:/src/app/App.tsx:817:123:63902:70:e:span:t", children: "(Off Duty)" })
                ] }),
                /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl690", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl690": ":0:/src/app/App.tsx:817:198:63977:110:e:p:xtxtxtxt", children: [
                  k.license,
                  " · Score ",
                  k.safety,
                  " · Expires ",
                  k.expiry,
                  " (",
                  L,
                  "d)"
                ] })
              ] }),
              /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl699", _fgB: 1783845435687, status: k.status, "data-fg-d3bl699": ":0:/src/app/App.tsx:818:27:64120:27:e:Badge::::::7RY" })
            ] }, k.id);
          })
        ] }),
        p === 4 && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl701", _fgB: 1783845435687, className: "space-y-4", "data-fg-d3bl701": ":0:/src/app/App.tsx:825:17:64317:1215:e:div:etxte", children: [
          /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl702", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl702": ":0:/src/app/App.tsx:826:19:64363:48:e:h3:t", children: "Cargo Details" }),
          T && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl705", _fgB: 1783845435687, className: "flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800", "data-fg-d3bl705": ":0:/src/app/App.tsx:827:28:64439:236:e:div:etete", children: [
            /* @__PURE__ */ h(d, { _fgT: Qr, _fgS: "d3bl706", _fgB: 1783845435687, size: 13, "data-fg-d3bl706": ":0:node_modules/lucide-react:827:140:64551:18:e:Info::::::DcjU" }),
            "Selected: ",
            /* @__PURE__ */ P(d, { _fgT: "strong", _fgS: "d3bl708", _fgB: 1783845435687, "data-fg-d3bl708": ":0:/src/app/App.tsx:827:168:64579:41:e:strong:xtxt", children: [
              T.name,
              " (",
              T.reg,
              ")"
            ] }),
            " — Max capacity: ",
            /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl714", _fgB: 1783845435687, "data-fg-d3bl714": ":0:/src/app/App.tsx:827:226:64637:32:e:strong:x", children: T.capacity })
          ] }),
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl716", _fgB: 1783845435687, className: "grid grid-cols-2 gap-4", "data-fg-d3bl716": ":0:/src/app/App.tsx:828:19:64695:814:e:div:etete", children: [
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl717", _fgB: 1783845435687, label: "Cargo Description *", value: m.cargo, onChange: (k) => v((L) => ({ ...L, cargo: k.target.value })), placeholder: "e.g. Electronics", "data-fg-d3bl717": ":0:/src/app/App.tsx:829:21:64756:150:e:FInput::::::DCLL" }),
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl718", _fgB: 1783845435687, label: `Weight (Tonnes) *${T ? ` — max ${T.capacityTons}T` : ""}`, type: "number", min: "0.1", step: "0.1", value: m.weight, onChange: (k) => v((L) => ({ ...L, weight: k.target.value })), placeholder: "e.g. 18", error: M ? `Exceeds vehicle capacity of ${T?.capacityTons}T. Reduce weight or select a larger vehicle on step 2.` : "", "data-fg-d3bl718": ":0:/src/app/App.tsx:830:21:64927:356:e:FInput::::::DCLL" }),
            /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl719", _fgB: 1783845435687, label: "Special Instructions", value: m.notes, onChange: (k) => v((L) => ({ ...L, notes: k.target.value })), placeholder: "e.g. Fragile, keep dry", className: "col-span-2", "data-fg-d3bl719": ":0:/src/app/App.tsx:831:21:65304:180:e:FInput::::::DCLL" })
          ] })
        ] }),
        p === 5 && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl721", _fgB: 1783845435687, className: "space-y-3", "data-fg-d3bl721": ":0:/src/app/App.tsx:836:17:65597:1628:e:div:etxte", children: [
          /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl722", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl722": ":0:/src/app/App.tsx:837:19:65643:54:e:h3:t", children: "Dispatch Validation" }),
          [
            { label: "Route configured", ok: !!(m.from && m.to) },
            { label: `Vehicle available — ${T?.reg ?? "none selected"}`, ok: !!m.vehicleId },
            { label: `Driver eligible — ${t.find((k) => k.id === m.driverId)?.name ?? "none"}`, ok: !!m.driverId },
            { label: `Capacity check — ${m.weight || "0"}T / ${T?.capacityTons ?? "?"}T max`, ok: !!m.weight && !M },
            { label: "Cargo details complete", ok: !!m.cargo }
          ].map((k, L) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl725", _fgB: 1783845435687, className: `flex items-center gap-3 p-3 rounded-xl border ${k.ok ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"}`, "data-fg-d3bl725": ":0:/src/app/App.tsx:845:21:66310:462:e:div:xte", children: [
            k.ok ? /* @__PURE__ */ h(d, { _fgT: yt, _fgS: "d3bl727", _fgB: 1783845435687, size: 15, className: "text-emerald-500 flex-shrink-0", "data-fg-d3bl727": ":0:node_modules/lucide-react:846:31:66488:68:e:CheckCircle::::::C4Wc" }) : /* @__PURE__ */ h(d, { _fgT: Gr, _fgS: "d3bl728", _fgB: 1783845435687, size: 15, className: "text-red-500 flex-shrink-0", "data-fg-d3bl728": ":0:node_modules/lucide-react:846:102:66559:60:e:XCircle::::::BEhq" }),
            /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl729", _fgB: 1783845435687, className: `text-sm font-medium ${k.ok ? "text-emerald-800" : "text-red-800"}`, "data-fg-d3bl729": ":0:/src/app/App.tsx:847:23:66643:102:e:span:x", children: k.label })
          ] }, L)),
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl731", _fgB: 1783845435687, className: `p-3 rounded-xl border font-semibold text-sm flex items-center gap-2 ${B ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-red-50 border-red-200 text-red-800"}`, "data-fg-d3bl731": ":0:/src/app/App.tsx:850:19:66813:389:e:div:x", children: B ? /* @__PURE__ */ P(St, { children: [
            /* @__PURE__ */ h(d, { _fgT: yt, _fgS: "d3bl734", _fgB: 1783845435687, size: 15, "data-fg-d3bl734": ":0:node_modules/lucide-react:851:35:67043:25:e:CheckCircle::::::C4Wc" }),
            "All checks passed — ready to dispatch"
          ] }) : /* @__PURE__ */ P(St, { children: [
            /* @__PURE__ */ h(d, { _fgT: Gr, _fgS: "d3bl737", _fgB: 1783845435687, size: 15, "data-fg-d3bl737": ":0:node_modules/lucide-react:851:105:67113:21:e:XCircle::::::BEhq" }),
            "Dispatch blocked — resolve issues above"
          ] }) })
        ] })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl739", _fgB: 1783845435687, className: "px-6 pb-6 flex justify-between", "data-fg-d3bl739": ":0:/src/app/App.tsx:856:13:67274:778:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl740", _fgB: 1783845435687, onClick: () => b(Math.max(1, p - 1)), disabled: p === 1, className: "px-4 py-2 text-sm border border-border rounded-lg text-muted-foreground disabled:opacity-40 hover:bg-slate-50 flex items-center gap-1.5", "data-fg-d3bl740": ":0:/src/app/App.tsx:857:15:67337:263:e:button:et", children: [
          /* @__PURE__ */ h(d, { _fgT: iy, _fgS: "d3bl741", _fgB: 1783845435687, size: 14, "data-fg-d3bl741": ":0:node_modules/lucide-react:857:240:67562:25:e:ChevronLeft::::::O1c" }),
          "Back"
        ] }),
        /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl743", _fgB: 1783845435687, onClick: () => {
          p < 5 ? q[p - 1] && b(p + 1) : $();
        }, disabled: p === 5 && !B, className: "px-5 py-2 text-sm bg-[#2563EB] text-white rounded-lg hover:bg-blue-700 flex items-center gap-1.5 font-medium disabled:opacity-40 disabled:cursor-not-allowed", "data-fg-d3bl743": ":0:/src/app/App.tsx:858:15:67615:418:e:button:xe", children: [
          p === 5 ? "Dispatch Trip" : "Continue",
          /* @__PURE__ */ h(d, { _fgT: Ti, _fgS: "d3bl745", _fgB: 1783845435687, size: 14, "data-fg-d3bl745": ":0:node_modules/lucide-react:859:60:67983:26:e:ChevronRight::::::ByYJ" })
        ] })
      ] })
    ] }) })
  ] });
}
function Nk({ maintenance: e, vehicles: t, onCreate: r, onClose: n, role: a }) {
  const [i, o] = Z(!1), [s, l] = Z(null), c = a.id === "financial-analyst";
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl746", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl746": ":0:/src/app/App.tsx:876:5:68650:4234:e:div:etetxtxtx:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl747",
        _fgB: 1783845435687,
        title: "Maintenance Management",
        sub: c ? "Cost tracking and vendor expenses" : "Track work orders, repairs, and vehicle health",
        action: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl748", _fgB: 1783845435687, className: "flex gap-2", "data-fg-d3bl748": ":0:/src/app/App.tsx:878:17:68851:395:e:div:xe", children: [
          !c && /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl750", _fgB: 1783845435687, icon: zt, label: "New Work Order", variant: "primary", onClick: () => o(!0), "data-fg-d3bl750": ":0:/src/app/App.tsx:878:60:68894:93:e:Btn::::::B95h" }),
          /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl751", _fgB: 1783845435687, icon: ua, label: "Export", onClick: () => cs(e.map((u) => ({ ID: u.id, Vehicle: u.vehicleLabel, Issue: u.issue, Cost: u.cost, Status: u.status, Started: u.started, Mechanic: u.mechanic, Shop: u.shop })), "maintenance.csv"), "data-fg-d3bl751": ":0:/src/app/App.tsx:878:154:68988:252:e:Btn::::::B95h" })
        ] }),
        "data-fg-d3bl747": ":0:/src/app/App.tsx:877:7:68684:572:e:SectionHeader::::::w7H"
      }
    ),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl752", _fgB: 1783845435687, className: "grid grid-cols-1 sm:grid-cols-3 gap-4", "data-fg-d3bl752": ":0:/src/app/App.tsx:880:7:69263:508:e:div:etete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl753", _fgB: 1783845435687, label: "Vehicles In Shop", value: String(t.filter((u) => u.status === "In Shop").length), icon: sr, color: "amber", "data-fg-d3bl753": ":0:/src/app/App.tsx:881:9:69327:132:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl754", _fgB: 1783845435687, label: "Active Work Orders", value: String(e.filter((u) => u.status === "In Progress").length), icon: ny, color: "blue", "data-fg-d3bl754": ":0:/src/app/App.tsx:882:9:69468:142:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl755", _fgB: 1783845435687, label: "Total Cost (All Time)", value: je(e.reduce((u, f) => u + f.costNum, 0)), icon: zd, color: "red", "data-fg-d3bl755": ":0:/src/app/App.tsx:883:9:69619:139:e:KPICard::::::Dac7" })
    ] }),
    e.length === 0 ? /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl757", _fgB: 1783845435687, icon: sr, title: "No maintenance records", sub: "No work orders yet.", action: c ? void 0 : /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl758", _fgB: 1783845435687, icon: zt, label: "New Work Order", variant: "primary", onClick: () => o(!0), "data-fg-d3bl758": ":0:/src/app/App.tsx:886:115:69918:93:e:Btn::::::B95h" }), "data-fg-d3bl757": ":0:/src/app/App.tsx:886:11:69814:213:e:EmptyState::::::DT2d" }) : /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl759", _fgB: 1783845435687, className: "grid grid-cols-1 lg:grid-cols-2 gap-4", "data-fg-d3bl759": ":0:/src/app/App.tsx:888:11:70050:1789:e:div:x", children: e.map((u) => /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl761", _fgB: 1783845435687, className: `p-5 border ${{ "In Progress": "bg-blue-50 border-blue-200", Completed: "bg-emerald-50 border-emerald-100", Pending: "bg-amber-50 border-amber-200" }[u.status]}`, "data-fg-d3bl761": ":0:/src/app/App.tsx:892:17:70367:1422:e:Card:etetxte:::::DQwp", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl762", _fgB: 1783845435687, className: "flex items-start justify-between mb-3", "data-fg-d3bl762": ":0:/src/app/App.tsx:893:19:70444:377:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl763", _fgB: 1783845435687, "data-fg-d3bl763": ":0:/src/app/App.tsx:894:21:70520:210:e:div:ee", children: [
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl764", _fgB: 1783845435687, className: "flex items-center gap-2 mb-1", "data-fg-d3bl764": ":0:/src/app/App.tsx:894:26:70525:150:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl765", _fgB: 1783845435687, className: "font-mono text-xs text-muted-foreground", "data-fg-d3bl765": ":0:/src/app/App.tsx:894:72:70571:71:e:span:x", children: u.id }),
            /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl767", _fgB: 1783845435687, status: u.status, "data-fg-d3bl767": ":0:/src/app/App.tsx:894:143:70642:27:e:Badge::::::7RY" })
          ] }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl768", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl768": ":0:/src/app/App.tsx:894:176:70675:49:e:p:x", children: u.vehicleLabel })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl770", _fgB: 1783845435687, className: "font-bold text-lg", "data-fg-d3bl770": ":0:/src/app/App.tsx:895:21:70751:45:e:p:x", children: u.cost })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl772", _fgB: 1783845435687, className: "text-sm text-muted-foreground mb-3", "data-fg-d3bl772": ":0:/src/app/App.tsx:897:19:70840:63:e:p:x", children: u.issue }),
      u.status === "In Progress" && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl775", _fgB: 1783845435687, className: "mb-3", "data-fg-d3bl775": ":0:/src/app/App.tsx:899:21:70975:427:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl776", _fgB: 1783845435687, className: "flex justify-between text-xs text-muted-foreground mb-1.5", "data-fg-d3bl776": ":0:/src/app/App.tsx:900:23:71020:168:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl777", _fgB: 1783845435687, "data-fg-d3bl777": ":0:/src/app/App.tsx:900:98:71095:21:e:span:t", children: "Progress" }),
          /* @__PURE__ */ P(d, { _fgT: "span", _fgS: "d3bl779", _fgB: 1783845435687, className: "font-medium text-foreground", "data-fg-d3bl779": ":0:/src/app/App.tsx:900:119:71116:66:e:span:xt", children: [
            u.progress,
            "%"
          ] })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl782", _fgB: 1783845435687, className: "w-full h-2 bg-slate-200 rounded-full overflow-hidden", "data-fg-d3bl782": ":0:/src/app/App.tsx:901:23:71211:164:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl783", _fgB: 1783845435687, className: "h-full bg-[#2563EB] rounded-full", style: { width: `${u.progress}%` }, "data-fg-d3bl783": ":0:/src/app/App.tsx:901:93:71281:88:e:div" }) })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl784", _fgB: 1783845435687, className: "flex items-center justify-between text-xs text-muted-foreground", "data-fg-d3bl784": ":0:/src/app/App.tsx:904:19:71442:323:e:div:etx", children: [
        /* @__PURE__ */ P(d, { _fgT: "span", _fgS: "d3bl785", _fgB: 1783845435687, "data-fg-d3bl785": ":0:/src/app/App.tsx:905:21:71544:50:e:span:xtxtx", children: [
          u.started,
          " · ",
          u.shop,
          " · ",
          u.mechanic
        ] }),
        !c && u.status !== "Completed" && /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl792", _fgB: 1783845435687, label: "Close Record", variant: "success", onClick: () => l(u), "data-fg-d3bl792": ":0:/src/app/App.tsx:906:64:71658:81:e:Btn::::::B95h" })
      ] })
    ] }, u.id)) }),
    i && /* @__PURE__ */ h(d, { _fgT: jk, _fgS: "d3bl794", _fgB: 1783845435687, vehicles: t, onAdd: r, onClose: () => o(!1), "data-fg-d3bl794": ":0:/src/app/App.tsx:913:19:71869:94:e:AddMaintenanceModal::::::ELRw" }),
    s && /* @__PURE__ */ h(d, { _fgT: Ha, _fgS: "d3bl796", _fgB: 1783845435687, title: "Close Maintenance Record", onClose: () => l(null), "data-fg-d3bl796": ":0:/src/app/App.tsx:915:9:71998:866:e:Modal:e:::::DXBq", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl797", _fgB: 1783845435687, className: "p-5 space-y-4", "data-fg-d3bl797": ":0:/src/app/App.tsx:916:11:72087:760:e:div:etete", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl798", _fgB: 1783845435687, className: "p-3 bg-slate-50 rounded-lg border border-border text-sm", "data-fg-d3bl798": ":0:/src/app/App.tsx:917:13:72131:213:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl799", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl799": ":0:/src/app/App.tsx:917:86:72204:58:e:p:x", children: s.vehicleLabel }),
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl801", _fgB: 1783845435687, className: "text-muted-foreground text-xs mt-0.5", "data-fg-d3bl801": ":0:/src/app/App.tsx:917:144:72262:76:e:p:x", children: s.issue })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl803", _fgB: 1783845435687, className: "p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800", "data-fg-d3bl803": ":0:/src/app/App.tsx:918:13:72357:238:e:div:tetet", children: [
        "Closing this record marks it ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl805", _fgB: 1783845435687, "data-fg-d3bl805": ":0:/src/app/App.tsx:918:139:72483:26:e:strong:t", children: "Completed" }),
        " and restores the vehicle to ",
        /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl808", _fgB: 1783845435687, "data-fg-d3bl808": ":0:/src/app/App.tsx:918:194:72538:26:e:strong:t", children: "Available" }),
        " (unless it was retired)."
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl811", _fgB: 1783845435687, className: "flex justify-end gap-3", "data-fg-d3bl811": ":0:/src/app/App.tsx:919:13:72608:222:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl812", _fgB: 1783845435687, label: "Cancel", onClick: () => l(null), "data-fg-d3bl812": ":0:/src/app/App.tsx:919:53:72648:60:e:Btn::::::B95h" }),
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl813", _fgB: 1783845435687, label: "Close Record", variant: "success", onClick: () => {
          n(s.id), l(null);
        }, "data-fg-d3bl813": ":0:/src/app/App.tsx:919:113:72708:116:e:Btn::::::B95h" })
      ] })
    ] }) })
  ] });
}
function jk({ vehicles: e, onAdd: t, onClose: r }) {
  const n = e.filter((x) => x.status !== "Retired"), [a, i] = Z(""), [o, s] = Z(""), [l, c] = Z(""), [u, f] = Z(""), [p, b] = Z(""), [m, v] = Z(!1), g = e.find((x) => x.id === a);
  function _(x) {
    if (x.preventDefault(), v(!0), !a || !o || !l) return;
    const A = parseFloat(l.replace(/[^0-9.]/g, ""));
    t({ vehicleId: a, vehicleLabel: `${g.reg} — ${g.name}`, issue: o, costNum: A, cost: je(A), status: "In Progress", started: Vt.toISOString().split("T")[0], progress: 0, mechanic: u || "TBD", shop: p || "TBD" }), r();
  }
  return /* @__PURE__ */ h(d, { _fgT: Ha, _fgS: "d3bl814", _fgB: 1783845435687, _fgD: !0, title: "New Work Order", onClose: r, "data-fg-d3bl814": ":0:/src/app/App.tsx:946:5:73916:2043:e:Modal:e:1::::DXBq", children: /* @__PURE__ */ P(d, { _fgT: "form", _fgS: "d3bl815", _fgB: 1783845435687, onSubmit: _, className: "p-5 space-y-4", "data-fg-d3bl815": ":0:/src/app/App.tsx:947:7:73971:1975:e:form:etetetxte", children: [
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl816", _fgB: 1783845435687, "data-fg-d3bl816": ":0:/src/app/App.tsx:948:9:74036:610:e:div:etetx", children: [
      /* @__PURE__ */ h(d, { _fgT: "label", _fgS: "d3bl817", _fgB: 1783845435687, className: "text-xs font-semibold text-muted-foreground block mb-1.5", "data-fg-d3bl817": ":0:/src/app/App.tsx:949:11:74052:93:e:label:t", children: "Vehicle *" }),
      /* @__PURE__ */ P(d, { _fgT: "select", _fgS: "d3bl819", _fgB: 1783845435687, value: a, onChange: (x) => i(x.target.value), className: "w-full px-3 py-2.5 border border-border rounded-lg text-sm bg-card focus:outline-none focus:ring-2 focus:ring-blue-500/20", "data-fg-d3bl819": ":0:/src/app/App.tsx:950:11:74156:384:e:select:etx", children: [
        /* @__PURE__ */ h(d, { _fgT: "option", _fgS: "d3bl820", _fgB: 1783845435687, value: "", "data-fg-d3bl820": ":0:/src/app/App.tsx:951:13:74374:43:e:option:t", children: "Select vehicle..." }),
        n.map((x) => /* @__PURE__ */ P(d, { _fgT: "option", _fgS: "d3bl823", _fgB: 1783845435687, value: x.id, "data-fg-d3bl823": ":0:/src/app/App.tsx:952:29:74446:72:e:option:xtxtxt", children: [
          x.reg,
          " — ",
          x.name,
          " (",
          x.status,
          ")"
        ] }, x.id))
      ] }),
      m && !a && /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl831", _fgB: 1783845435687, className: "text-xs text-red-600 mt-1", "data-fg-d3bl831": ":0:/src/app/App.tsx:954:37:74577:53:e:p:t", children: "Required" })
    ] }),
    /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl833", _fgB: 1783845435687, label: "Issue / Work Description *", value: o, onChange: (x) => s(x.target.value), placeholder: "e.g. Engine overhaul and brake replacement", error: m && !o ? "Required" : "", "data-fg-d3bl833": ":0:/src/app/App.tsx:956:9:74655:201:e:FInput::::::DCLL" }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl834", _fgB: 1783845435687, className: "grid grid-cols-2 gap-4", "data-fg-d3bl834": ":0:/src/app/App.tsx:957:9:74865:511:e:div:etete", children: [
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl835", _fgB: 1783845435687, label: "Estimated Cost ($) *", value: l, onChange: (x) => c(x.target.value), placeholder: "e.g. 4200", error: m && !l ? "Required" : "", "data-fg-d3bl835": ":0:/src/app/App.tsx:958:11:74916:159:e:FInput::::::DCLL" }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl836", _fgB: 1783845435687, label: "Mechanic", value: u, onChange: (x) => f(x.target.value), placeholder: "e.g. Ali Hassan", "data-fg-d3bl836": ":0:/src/app/App.tsx:959:11:75086:118:e:FInput::::::DCLL" }),
      /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl837", _fgB: 1783845435687, label: "Workshop / Garage", value: p, onChange: (x) => b(x.target.value), placeholder: "e.g. AutoFix Garage", className: "col-span-2", "data-fg-d3bl837": ":0:/src/app/App.tsx:960:11:75215:146:e:FInput::::::DCLL" })
    ] }),
    a && g?.status !== "In Shop" && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl839", _fgB: 1783845435687, className: "flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800", "data-fg-d3bl839": ":0:/src/app/App.tsx:963:11:75441:237:e:div:etetet", children: [
      /* @__PURE__ */ h(d, { _fgT: Qr, _fgS: "d3bl840", _fgB: 1783845435687, size: 13, "data-fg-d3bl840": ":0:node_modules/lucide-react:963:126:75556:18:e:Info::::::DcjU" }),
      "Creating this order will immediately set ",
      /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl842", _fgB: 1783845435687, "data-fg-d3bl842": ":0:/src/app/App.tsx:963:185:75615:28:e:strong:x", children: g?.reg }),
      " to ",
      /* @__PURE__ */ h(d, { _fgT: "strong", _fgS: "d3bl845", _fgB: 1783845435687, "data-fg-d3bl845": ":0:/src/app/App.tsx:963:217:75647:24:e:strong:t", children: "In Shop" }),
      "."
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl848", _fgB: 1783845435687, className: "flex justify-end gap-3 pt-2", "data-fg-d3bl848": ":0:/src/app/App.tsx:965:9:75698:234:e:div:ee", children: [
      /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl849", _fgB: 1783845435687, label: "Cancel", onClick: r, "data-fg-d3bl849": ":0:/src/app/App.tsx:965:54:75743:40:e:Btn::::::B95h" }),
      /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl850", _fgB: 1783845435687, type: "submit", className: "px-4 py-2 bg-[#2563EB] text-white rounded-lg text-xs font-medium hover:bg-blue-700", "data-fg-d3bl850": ":0:/src/app/App.tsx:965:94:75783:143:e:button:t", children: "Create Work Order" })
    ] })
  ] }) });
}
function kk({ fuelLogs: e }) {
  const [t, r] = Z(""), n = e.reduce((l, c) => l + c.costNum, 0), a = e.reduce((l, c) => l + c.liters, 0), i = [{ name: "Fuel", value: 42, color: "#2563EB" }, { name: "Maintenance", value: 28, color: "#F59E0B" }, { name: "Driver Pay", value: 18, color: "#22C55E" }, { name: "Insurance", value: 8, color: "#8B5CF6" }, { name: "Other", value: 4, color: "#94A3B8" }], o = [{ month: "Feb", fuel: 18400 }, { month: "Mar", fuel: 19100 }, { month: "Apr", fuel: 17800 }, { month: "May", fuel: 21300 }, { month: "Jun", fuel: 20400 }, { month: "Jul", fuel: 22100 }], s = e.filter((l) => !t || l.vehicleReg.toLowerCase().includes(t.toLowerCase()) || l.driverName.toLowerCase().includes(t.toLowerCase()) || l.station.toLowerCase().includes(t.toLowerCase()));
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl852", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl852": ":0:/src/app/App.tsx:981:5:77021:4223:e:div:etetete:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl853",
        _fgB: 1783845435687,
        title: "Fuel & Expense Management",
        sub: "Track consumption, costs, and budget adherence",
        action: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl854", _fgB: 1783845435687, className: "flex gap-2", "data-fg-d3bl854": ":0:/src/app/App.tsx:983:17:77173:343:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl855", _fgB: 1783845435687, icon: ua, label: "Export CSV", onClick: () => cs(e.map((l) => ({ ID: l.id, Vehicle: l.vehicleReg, Driver: l.driverName, Liters: l.liters, Cost: l.cost, Station: l.station, Date: l.date, Odometer: l.odometer })), "fuel-logs.csv"), "data-fg-d3bl855": ":0:/src/app/App.tsx:983:45:77201:255:e:Btn::::::B95h" }),
          /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl856", _fgB: 1783845435687, icon: zt, label: "Log Fuel", variant: "primary", "data-fg-d3bl856": ":0:/src/app/App.tsx:983:300:77456:54:e:Btn::::::B95h" })
        ] }),
        "data-fg-d3bl853": ":0:/src/app/App.tsx:982:7:77055:471:e:SectionHeader::::::w7H"
      }
    ),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl857", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl857": ":0:/src/app/App.tsx:985:7:77533:491:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl858", _fgB: 1783845435687, label: "Total Fuel Cost", value: je(n), icon: Oo, color: "blue", sub: "All recorded logs", "data-fg-d3bl858": ":0:/src/app/App.tsx:986:9:77597:121:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl859", _fgB: 1783845435687, label: "Fuel Consumed", value: `${a.toLocaleString()} L`, icon: ny, color: "green", "data-fg-d3bl859": ":0:/src/app/App.tsx:987:9:77727:107:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl860", _fgB: 1783845435687, label: "Maintenance Exp.", value: "$10,230", icon: sr, color: "amber", "data-fg-d3bl860": ":0:/src/app/App.tsx:988:9:77843:80:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl861", _fgB: 1783845435687, label: "Other Expenses", value: "$4,820", icon: Ax, color: "purple", "data-fg-d3bl861": ":0:/src/app/App.tsx:989:9:77932:79:e:KPICard::::::Dac7" })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl862", _fgB: 1783845435687, className: "grid grid-cols-1 lg:grid-cols-2 gap-4", "data-fg-d3bl862": ":0:/src/app/App.tsx:991:7:78031:1657:e:div:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl863", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl863": ":0:/src/app/App.tsx:992:9:78095:712:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl864", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl864": ":0:/src/app/App.tsx:993:11:78128:55:e:h3:t", children: "Fuel Cost Trend" }),
        /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl866", _fgB: 1783845435687, width: "100%", height: 180, "data-fg-d3bl866": ":0:node_modules/recharts:994:11:78194:597:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ P(d, { _fgT: qd, _fgS: "d3bl867", _fgB: 1783845435687, data: o, "data-fg-d3bl867": ":0:node_modules/recharts:994:58:78241:528:e:BarChart:eeeee:::::CewV", children: [
          /* @__PURE__ */ h(d, { _fgT: Pn, _fgS: "d3bl868", _fgB: 1783845435687, strokeDasharray: "3 3", stroke: "#F1F5F9", vertical: !1, "data-fg-d3bl868": ":0:node_modules/recharts:994:85:78268:73:e:CartesianGrid::::::CTO8" }),
          /* @__PURE__ */ h(d, { _fgT: Gt, _fgS: "d3bl869", _fgB: 1783845435687, dataKey: "month", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, "data-fg-d3bl869": ":0:node_modules/recharts:994:158:78341:100:e:XAxis::::::BN8z" }),
          /* @__PURE__ */ h(d, { _fgT: Pt, _fgS: "d3bl870", _fgB: 1783845435687, tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, tickFormatter: (l) => `$${(l / 1e3).toFixed(0)}k`, "data-fg-d3bl870": ":0:node_modules/recharts:994:258:78441:134:e:YAxis::::::4FS" }),
          /* @__PURE__ */ h(d, { _fgT: We, _fgS: "d3bl871", _fgB: 1783845435687, contentStyle: { fontSize: 12, borderRadius: 8 }, formatter: (l) => [`$${l.toLocaleString()}`, "Fuel Cost"], "data-fg-d3bl871": ":0:node_modules/recharts:994:392:78575:124:e:Tooltip::::::BnDj" }),
          /* @__PURE__ */ h(d, { _fgT: Ht, _fgS: "d3bl872", _fgB: 1783845435687, dataKey: "fuel", fill: "#2563EB", radius: [4, 4, 0, 0], "data-fg-d3bl872": ":0:node_modules/recharts:994:516:78699:59:e:Bar::::::EHPj" })
        ] }) })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl873", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl873": ":0:/src/app/App.tsx:996:9:78816:859:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl874", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl874": ":0:/src/app/App.tsx:997:11:78849:57:e:h3:t", children: "Expense Breakdown" }),
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl876", _fgB: 1783845435687, className: "flex items-center gap-4", "data-fg-d3bl876": ":0:/src/app/App.tsx:998:11:78917:742:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl877", _fgB: 1783845435687, width: "50%", height: 160, "data-fg-d3bl877": ":0:node_modules/recharts:999:13:78971:282:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ h(d, { _fgT: k8, _fgS: "d3bl878", _fgB: 1783845435687, "data-fg-d3bl878": ":0:node_modules/recharts:999:59:79017:214:e:PieChart:e:::::LLu", children: /* @__PURE__ */ h(d, { _fgT: jt, _fgS: "d3bl879", _fgB: 1783845435687, data: i, dataKey: "value", cx: "50%", cy: "50%", innerRadius: 40, outerRadius: 65, paddingAngle: 3, "data-fg-d3bl879": ":0:node_modules/recharts:999:69:79027:193:e:Pie:x:::::EKyW", children: i.map((l) => /* @__PURE__ */ h(d, { _fgT: Za, _fgS: "d3bl881", _fgB: 1783845435687, fill: l.color, "data-fg-d3bl881": ":0:node_modules/recharts:999:210:79168:44:e:Cell::::::B3Iw" }, `fl-${l.name}`)) }) }) }),
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl882", _fgB: 1783845435687, className: "flex-1 space-y-2", "data-fg-d3bl882": ":0:/src/app/App.tsx:1000:13:79266:376:e:div:x", children: i.map((l) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl884", _fgB: 1783845435687, className: "flex items-center justify-between text-xs", "data-fg-d3bl884": ":0:/src/app/App.tsx:1000:75:79328:305:e:div:ee", children: [
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl885", _fgB: 1783845435687, className: "flex items-center gap-2", "data-fg-d3bl885": ":0:/src/app/App.tsx:1000:147:79400:178:e:div:ee", children: [
              /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl886", _fgB: 1783845435687, className: "w-2.5 h-2.5 rounded-full", style: { background: l.color }, "data-fg-d3bl886": ":0:/src/app/App.tsx:1000:188:79441:76:e:div" }),
              /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl887", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl887": ":0:/src/app/App.tsx:1000:264:79517:55:e:span:x", children: l.name })
            ] }),
            /* @__PURE__ */ P(d, { _fgT: "span", _fgS: "d3bl889", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl889": ":0:/src/app/App.tsx:1000:325:79578:49:e:span:xt", children: [
              l.value,
              "%"
            ] })
          ] }, l.name)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl892", _fgB: 1783845435687, "data-fg-d3bl892": ":0:/src/app/App.tsx:1004:7:79695:1538:e:Card:etx:::::DQwp", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl893", _fgB: 1783845435687, className: "p-4 border-b border-border flex items-center justify-between", "data-fg-d3bl893": ":0:/src/app/App.tsx:1005:9:79710:221:e:div:ee", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl894", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl894": ":0:/src/app/App.tsx:1005:87:79788:64:e:h3:txt", children: [
          "Fuel Logs (",
          s.length,
          ")"
        ] }),
        /* @__PURE__ */ h(d, { _fgT: us, _fgS: "d3bl898", _fgB: 1783845435687, placeholder: "Search...", value: t, onChange: r, "data-fg-d3bl898": ":0:/src/app/App.tsx:1005:151:79852:73:e:SearchBar::::::BBoe" })
      ] }),
      s.length === 0 ? /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl900", _fgB: 1783845435687, className: "py-12", "data-fg-d3bl900": ":0:/src/app/App.tsx:1007:13:79975:154:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: $r, _fgS: "d3bl901", _fgB: 1783845435687, icon: lx, title: "No fuel logs", sub: t ? `No logs match "${t}"` : "No fuel logs recorded yet.", "data-fg-d3bl901": ":0:/src/app/App.tsx:1007:36:79998:125:e:EmptyState::::::DT2d" }) }) : /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl902", _fgB: 1783845435687, className: "overflow-x-auto", "data-fg-d3bl902": ":0:/src/app/App.tsx:1009:13:80156:1050:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "table", _fgS: "d3bl903", _fgB: 1783845435687, className: "w-full text-sm", "data-fg-d3bl903": ":0:/src/app/App.tsx:1010:15:80204:983:e:table:ete", children: [
        /* @__PURE__ */ h(d, { _fgT: "thead", _fgS: "d3bl904", _fgB: 1783845435687, "data-fg-d3bl904": ":0:/src/app/App.tsx:1011:17:80255:144:e:thead:e", children: /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl905", _fgB: 1783845435687, "data-fg-d3bl905": ":0:/src/app/App.tsx:1011:24:80262:129:e:tr:eeeeeeee", children: [
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl906", _fgB: 1783845435687, "data-fg-d3bl906": ":0:/src/app/App.tsx:1011:28:80266:15:e:Th:t:::::DLJT", children: "Log ID" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl908", _fgB: 1783845435687, "data-fg-d3bl908": ":0:/src/app/App.tsx:1011:43:80281:16:e:Th:t:::::DLJT", children: "Vehicle" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl910", _fgB: 1783845435687, "data-fg-d3bl910": ":0:/src/app/App.tsx:1011:59:80297:15:e:Th:t:::::DLJT", children: "Driver" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl912", _fgB: 1783845435687, "data-fg-d3bl912": ":0:/src/app/App.tsx:1011:74:80312:15:e:Th:t:::::DLJT", children: "Liters" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl914", _fgB: 1783845435687, "data-fg-d3bl914": ":0:/src/app/App.tsx:1011:89:80327:13:e:Th:t:::::DLJT", children: "Cost" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl916", _fgB: 1783845435687, "data-fg-d3bl916": ":0:/src/app/App.tsx:1011:102:80340:16:e:Th:t:::::DLJT", children: "Station" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl918", _fgB: 1783845435687, "data-fg-d3bl918": ":0:/src/app/App.tsx:1011:118:80356:13:e:Th:t:::::DLJT", children: "Date" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl920", _fgB: 1783845435687, "data-fg-d3bl920": ":0:/src/app/App.tsx:1011:131:80369:17:e:Th:t:::::DLJT", children: "Odometer" })
        ] }) }),
        /* @__PURE__ */ h(d, { _fgT: "tbody", _fgS: "d3bl922", _fgB: 1783845435687, "data-fg-d3bl922": ":0:/src/app/App.tsx:1012:17:80416:748:e:tbody:x", children: s.map((l) => /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl924", _fgB: 1783845435687, className: "hover:bg-slate-50", "data-fg-d3bl924": ":0:/src/app/App.tsx:1014:21:80483:634:e:tr:eteteetetetete", children: [
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl925", _fgB: 1783845435687, "data-fg-d3bl925": ":0:/src/app/App.tsx:1015:23:80551:72:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl926", _fgB: 1783845435687, className: "font-mono text-xs text-blue-600", "data-fg-d3bl926": ":0:/src/app/App.tsx:1015:27:80555:63:e:span:x", children: l.id }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl928", _fgB: 1783845435687, "data-fg-d3bl928": ":0:/src/app/App.tsx:1016:23:80646:66:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl929", _fgB: 1783845435687, className: "font-mono text-xs", "data-fg-d3bl929": ":0:/src/app/App.tsx:1016:27:80650:57:e:span:x", children: l.vehicleReg }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl931", _fgB: 1783845435687, "data-fg-d3bl931": ":0:/src/app/App.tsx:1017:23:80735:23:e:Td:x:::::DLJP", children: l.driverName }),
          /* @__PURE__ */ P(d, { _fgT: te, _fgS: "d3bl933", _fgB: 1783845435687, "data-fg-d3bl933": ":0:/src/app/App.tsx:1017:46:80758:21:e:Td:xt:::::DLJP", children: [
            l.liters,
            " L"
          ] }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl936", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl936": ":0:/src/app/App.tsx:1018:23:80802:43:e:Td:x:::::DLJP", children: l.cost }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl938", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl938": ":0:/src/app/App.tsx:1019:23:80868:54:e:Td:x:::::DLJP", children: l.station }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl940", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl940": ":0:/src/app/App.tsx:1020:23:80945:59:e:Td:x:::::DLJP", children: l.date }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl942", _fgB: 1783845435687, "data-fg-d3bl942": ":0:/src/app/App.tsx:1021:23:81027:64:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl943", _fgB: 1783845435687, className: "font-mono text-xs", "data-fg-d3bl943": ":0:/src/app/App.tsx:1021:27:81031:55:e:span:x", children: l.odometer }) })
        ] }, l.id)) })
      ] }) })
    ] })
  ] });
}
function Mk({ vehicles: e, trips: t, maintenance: r, fuelLogs: n }) {
  const a = n.reduce((g, _) => g + _.costNum, 0), i = r.reduce((g, _) => g + _.costNum, 0), o = e.reduce((g, _) => g + _.revenue, 0), s = e.reduce((g, _) => g + _.acquisitionCost, 0), l = s > 0 ? (o - a - i) / s * 100 : 0, c = e.filter((g) => g.status !== "Retired").length, u = e.filter((g) => g.status === "On Trip").length, f = c > 0 ? Math.round(u / c * 100) : 0, p = e.filter((g) => g.status !== "Retired").map((g) => {
    const _ = n.filter((T) => T.vehicleReg === g.reg).reduce((T, C) => T + C.costNum, 0), x = r.filter((T) => T.vehicleId === g.id).reduce((T, C) => T + C.costNum, 0), A = _ + x, w = g.acquisitionCost > 0 ? (g.revenue - A) / g.acquisitionCost * 100 : 0, y = n.filter((T) => T.vehicleReg === g.reg).reduce((T, C) => T + C.liters, 0), S = y > 0 ? (g.odoKm / y).toFixed(1) + " km/L" : "—", O = t.filter((T) => T.vehicleId === g.id && T.status === "Completed").length;
    return { id: g.id, name: g.name, reg: g.reg, type: g.type, revenue: g.revenue, fuelCost: _, maintCost: x, opex: A, roi: w, roiFmt: w.toFixed(1) + "%", effKmL: S, trips: O };
  }).sort((g, _) => _.roi - g.roi), b = p.slice(0, 6).map((g) => ({ vehicle: g.name.split(" ")[0], roi: parseFloat(g.roi.toFixed(1)) })), m = p.slice(0, 6).map((g) => ({ vehicle: g.name.split(" ")[0], opex: g.opex }));
  function v() {
    cs(p.map((g) => ({ Vehicle: g.name, Reg: g.reg, Type: g.type, Revenue: je(g.revenue), FuelCost: je(g.fuelCost), MaintCost: je(g.maintCost), TotalOpex: je(g.opex), ROI: g.roiFmt, FuelEff: g.effKmL, CompletedTrips: g.trips })), "vehicle-reports.csv");
  }
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl945", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl945": ":0:/src/app/App.tsx:1063:5:83623:4162:e:div:etetete:1", children: [
    /* @__PURE__ */ h(
      d,
      {
        _fgT: Qt,
        _fgS: "d3bl946",
        _fgB: 1783845435687,
        title: "Reports & Analytics",
        sub: "Executive performance insights and operational metrics",
        action: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl947", _fgB: 1783845435687, className: "flex items-center gap-2 flex-wrap", "data-fg-d3bl947": ":0:/src/app/App.tsx:1065:17:83777:156:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl948", _fgB: 1783845435687, icon: ua, label: "Export CSV", onClick: v, "data-fg-d3bl948": ":0:/src/app/App.tsx:1065:68:83828:66:e:Btn::::::B95h" }),
          /* @__PURE__ */ h(d, { _fgT: wk, _fgS: "d3bl949", _fgB: 1783845435687, label: "Export PDF", "data-fg-d3bl949": ":0:/src/app/App.tsx:1065:134:83894:33:e:ComingSoon::::::DHC9" })
        ] }),
        "data-fg-d3bl946": ":0:/src/app/App.tsx:1064:7:83657:286:e:SectionHeader::::::w7H"
      }
    ),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl950", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl950": ":0:/src/app/App.tsx:1067:7:83950:593:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl951", _fgB: 1783845435687, label: "Fleet Utilization", value: `${f}%`, icon: oy, color: "blue", sub: "On Trip / Active fleet", "data-fg-d3bl951": ":0:/src/app/App.tsx:1068:9:84014:114:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl952", _fgB: 1783845435687, label: "Fleet ROI", value: Yp(l), icon: Oo, color: l > 0 ? "green" : "red", sub: "(Revenue−Opex) / Acq. Cost", "data-fg-d3bl952": ":0:/src/app/App.tsx:1069:9:84137:144:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl953", _fgB: 1783845435687, label: "Total Opex", value: je(a + i), icon: zd, color: "amber", "data-fg-d3bl953": ":0:/src/app/App.tsx:1070:9:84290:106:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl954", _fgB: 1783845435687, label: "Fleet Revenue", value: je(o), icon: wo, color: "purple", sub: "Mock annual revenue", "data-fg-d3bl954": ":0:/src/app/App.tsx:1071:9:84405:125:e:KPICard::::::Dac7" })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl955", _fgB: 1783845435687, className: "grid grid-cols-1 lg:grid-cols-2 gap-4", "data-fg-d3bl955": ":0:/src/app/App.tsx:1073:7:84550:1670:e:div:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl956", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl956": ":0:/src/app/App.tsx:1074:9:84614:787:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl957", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl957": ":0:/src/app/App.tsx:1075:11:84647:89:e:h3:t", children: "Vehicle ROI = (Revenue − Opex) / Acquisition Cost" }),
        /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl959", _fgB: 1783845435687, width: "100%", height: 200, "data-fg-d3bl959": ":0:node_modules/recharts:1076:11:84747:638:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ P(d, { _fgT: qd, _fgS: "d3bl960", _fgB: 1783845435687, data: b, layout: "vertical", "data-fg-d3bl960": ":0:node_modules/recharts:1077:13:84807:545:e:BarChart:eeeee:::::CewV", children: [
          /* @__PURE__ */ h(d, { _fgT: Pn, _fgS: "d3bl961", _fgB: 1783845435687, strokeDasharray: "3 3", stroke: "#F1F5F9", horizontal: !1, "data-fg-d3bl961": ":0:node_modules/recharts:1077:57:84851:75:e:CartesianGrid::::::CTO8" }),
          /* @__PURE__ */ h(d, { _fgT: Gt, _fgS: "d3bl962", _fgB: 1783845435687, type: "number", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, tickFormatter: (g) => `${g}%`, "data-fg-d3bl962": ":0:node_modules/recharts:1077:132:84926:127:e:XAxis::::::BN8z" }),
          /* @__PURE__ */ h(d, { _fgT: Pt, _fgS: "d3bl963", _fgB: 1783845435687, type: "category", dataKey: "vehicle", tick: { fontSize: 10, fill: "#64748B" }, axisLine: !1, tickLine: !1, width: 70, "data-fg-d3bl963": ":0:node_modules/recharts:1077:259:85053:129:e:YAxis::::::4FS" }),
          /* @__PURE__ */ h(d, { _fgT: We, _fgS: "d3bl964", _fgB: 1783845435687, contentStyle: { fontSize: 12, borderRadius: 8 }, formatter: (g) => [`${g}%`, "ROI"], "data-fg-d3bl964": ":0:node_modules/recharts:1077:388:85182:101:e:Tooltip::::::BnDj" }),
          /* @__PURE__ */ h(d, { _fgT: Ht, _fgS: "d3bl965", _fgB: 1783845435687, dataKey: "roi", fill: "#2563EB", radius: [0, 4, 4, 0], "data-fg-d3bl965": ":0:node_modules/recharts:1077:489:85283:58:e:Bar::::::EHPj" })
        ] }) })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl966", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl966": ":0:/src/app/App.tsx:1080:9:85410:797:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl967", _fgB: 1783845435687, className: "font-semibold mb-4", "data-fg-d3bl967": ":0:/src/app/App.tsx:1081:11:85443:68:e:h3:t", children: "Operational Cost per Vehicle" }),
        /* @__PURE__ */ h(d, { _fgT: Br, _fgS: "d3bl969", _fgB: 1783845435687, width: "100%", height: 200, "data-fg-d3bl969": ":0:node_modules/recharts:1082:11:85522:669:e:ResponsiveContainer:e:::::BlHd", children: /* @__PURE__ */ P(d, { _fgT: qd, _fgS: "d3bl970", _fgB: 1783845435687, data: m, layout: "vertical", "data-fg-d3bl970": ":0:node_modules/recharts:1083:13:85582:576:e:BarChart:eeeee:::::CewV", children: [
          /* @__PURE__ */ h(d, { _fgT: Pn, _fgS: "d3bl971", _fgB: 1783845435687, strokeDasharray: "3 3", stroke: "#F1F5F9", horizontal: !1, "data-fg-d3bl971": ":0:node_modules/recharts:1083:58:85627:75:e:CartesianGrid::::::CTO8" }),
          /* @__PURE__ */ h(d, { _fgT: Gt, _fgS: "d3bl972", _fgB: 1783845435687, type: "number", tick: { fontSize: 11, fill: "#94A3B8" }, axisLine: !1, tickLine: !1, tickFormatter: (g) => `$${(g / 1e3).toFixed(0)}k`, "data-fg-d3bl972": ":0:node_modules/recharts:1083:133:85702:148:e:XAxis::::::BN8z" }),
          /* @__PURE__ */ h(d, { _fgT: Pt, _fgS: "d3bl973", _fgB: 1783845435687, type: "category", dataKey: "vehicle", tick: { fontSize: 10, fill: "#64748B" }, axisLine: !1, tickLine: !1, width: 70, "data-fg-d3bl973": ":0:node_modules/recharts:1083:281:85850:129:e:YAxis::::::4FS" }),
          /* @__PURE__ */ h(d, { _fgT: We, _fgS: "d3bl974", _fgB: 1783845435687, contentStyle: { fontSize: 12, borderRadius: 8 }, formatter: (g) => [je(g), "Opex"], "data-fg-d3bl974": ":0:node_modules/recharts:1083:410:85979:109:e:Tooltip::::::BnDj" }),
          /* @__PURE__ */ h(d, { _fgT: Ht, _fgS: "d3bl975", _fgB: 1783845435687, dataKey: "opex", fill: "#F59E0B", radius: [0, 4, 4, 0], "data-fg-d3bl975": ":0:node_modules/recharts:1083:519:86088:59:e:Bar::::::EHPj" })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl976", _fgB: 1783845435687, "data-fg-d3bl976": ":0:/src/app/App.tsx:1087:7:86227:1547:e:Card:ete:::::DQwp", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl977", _fgB: 1783845435687, className: "p-4 border-b border-border flex items-center justify-between", "data-fg-d3bl977": ":0:/src/app/App.tsx:1088:9:86242:362:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl978", _fgB: 1783845435687, "data-fg-d3bl978": ":0:/src/app/App.tsx:1089:11:86331:185:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl979", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl979": ":0:/src/app/App.tsx:1089:16:86336:61:e:h3:t", children: "Vehicle Performance Detail" }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl981", _fgB: 1783845435687, className: "text-xs text-muted-foreground mt-0.5", "data-fg-d3bl981": ":0:/src/app/App.tsx:1089:77:86397:113:e:p:t", children: "ROI = (Revenue − (Fuel + Maintenance)) ÷ Acquisition Cost" })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl983", _fgB: 1783845435687, icon: ua, label: "Export", onClick: v, "data-fg-d3bl983": ":0:/src/app/App.tsx:1090:11:86527:62:e:Btn::::::B95h" })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl984", _fgB: 1783845435687, className: "overflow-x-auto", "data-fg-d3bl984": ":0:/src/app/App.tsx:1092:9:86613:1147:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "table", _fgS: "d3bl985", _fgB: 1783845435687, className: "w-full text-sm", "data-fg-d3bl985": ":0:/src/app/App.tsx:1093:11:86657:1088:e:table:ete", children: [
        /* @__PURE__ */ h(d, { _fgT: "thead", _fgS: "d3bl986", _fgB: 1783845435687, "data-fg-d3bl986": ":0:/src/app/App.tsx:1094:13:86704:168:e:thead:e", children: /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl987", _fgB: 1783845435687, "data-fg-d3bl987": ":0:/src/app/App.tsx:1094:20:86711:153:e:tr:eeeeeeee", children: [
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl988", _fgB: 1783845435687, "data-fg-d3bl988": ":0:/src/app/App.tsx:1094:24:86715:16:e:Th:t:::::DLJT", children: "Vehicle" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl990", _fgB: 1783845435687, "data-fg-d3bl990": ":0:/src/app/App.tsx:1094:40:86731:16:e:Th:t:::::DLJT", children: "Revenue" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl992", _fgB: 1783845435687, "data-fg-d3bl992": ":0:/src/app/App.tsx:1094:56:86747:18:e:Th:t:::::DLJT", children: "Fuel Cost" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl994", _fgB: 1783845435687, "data-fg-d3bl994": ":0:/src/app/App.tsx:1094:74:86765:20:e:Th:t:::::DLJT", children: "Maint. Cost" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl996", _fgB: 1783845435687, "data-fg-d3bl996": ":0:/src/app/App.tsx:1094:94:86785:19:e:Th:t:::::DLJT", children: "Total Opex" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl998", _fgB: 1783845435687, "data-fg-d3bl998": ":0:/src/app/App.tsx:1094:113:86804:12:e:Th:t:::::DLJT", children: "ROI" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl1000", _fgB: 1783845435687, "data-fg-d3bl1000": ":0:/src/app/App.tsx:1094:125:86816:24:e:Th:t:::::DLJT", children: "Fuel Efficiency" }),
          /* @__PURE__ */ h(d, { _fgT: ee, _fgS: "d3bl1002", _fgB: 1783845435687, "data-fg-d3bl1002": ":0:/src/app/App.tsx:1094:149:86840:19:e:Th:t:::::DLJT", children: "Trips Done" })
        ] }) }),
        /* @__PURE__ */ h(d, { _fgT: "tbody", _fgS: "d3bl1004", _fgB: 1783845435687, "data-fg-d3bl1004": ":0:/src/app/App.tsx:1095:13:86885:841:e:tbody:x", children: p.map((g) => /* @__PURE__ */ P(d, { _fgT: "tr", _fgS: "d3bl1006", _fgB: 1783845435687, className: "hover:bg-slate-50", "data-fg-d3bl1006": ":0:/src/app/App.tsx:1097:17:86950:737:e:tr:etetetetetetete", children: [
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1007", _fgB: 1783845435687, "data-fg-d3bl1007": ":0:/src/app/App.tsx:1098:19:87014:129:e:Td:e:::::DLJP", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1008", _fgB: 1783845435687, "data-fg-d3bl1008": ":0:/src/app/App.tsx:1098:23:87018:120:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1009", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl1009": ":0:/src/app/App.tsx:1098:28:87023:39:e:p:x", children: g.name }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1011", _fgB: 1783845435687, className: "font-mono text-[11px] text-muted-foreground", "data-fg-d3bl1011": ":0:/src/app/App.tsx:1098:67:87062:70:e:p:x", children: g.reg })
          ] }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1013", _fgB: 1783845435687, className: "font-semibold text-emerald-700", "data-fg-d3bl1013": ":0:/src/app/App.tsx:1099:19:87162:76:e:Td:x:::::DLJP", children: je(g.revenue) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1015", _fgB: 1783845435687, "data-fg-d3bl1015": ":0:/src/app/App.tsx:1100:19:87257:34:e:Td:x:::::DLJP", children: je(g.fuelCost) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1017", _fgB: 1783845435687, "data-fg-d3bl1017": ":0:/src/app/App.tsx:1101:19:87310:35:e:Td:x:::::DLJP", children: je(g.maintCost) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1019", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl1019": ":0:/src/app/App.tsx:1102:19:87364:56:e:Td:x:::::DLJP", children: je(g.opex) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1021", _fgB: 1783845435687, "data-fg-d3bl1021": ":0:/src/app/App.tsx:1103:19:87439:108:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1022", _fgB: 1783845435687, className: `font-bold ${g.roi >= 0 ? "text-emerald-600" : "text-red-600"}`, "data-fg-d3bl1022": ":0:/src/app/App.tsx:1103:23:87443:99:e:span:x", children: g.roiFmt }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1024", _fgB: 1783845435687, "data-fg-d3bl1024": ":0:/src/app/App.tsx:1104:19:87566:62:e:Td:e:::::DLJP", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1025", _fgB: 1783845435687, className: "font-mono text-xs", "data-fg-d3bl1025": ":0:/src/app/App.tsx:1104:23:87570:53:e:span:x", children: g.effKmL }) }),
          /* @__PURE__ */ h(d, { _fgT: te, _fgS: "d3bl1027", _fgB: 1783845435687, "data-fg-d3bl1027": ":0:/src/app/App.tsx:1105:19:87647:18:e:Td:x:::::DLJP", children: g.trips })
        ] }, g.id)) })
      ] }) })
    ] })
  ] });
}
function Ik({ drivers: e, vehicles: t }) {
  const r = [...e].map((i) => ({ ...i, days: Math.ceil((new Date(i.expiry).getTime() - Vt.getTime()) / 864e5) })).sort((i, o) => i.days - o.days), n = (i) => i < 30 ? "red" : i < 90 ? "amber" : "green", a = { red: { card: "border-red-200 bg-red-50", badge: "bg-red-100 text-red-700", dot: "bg-red-500", label: "Critical" }, amber: { card: "border-amber-200 bg-amber-50", badge: "bg-amber-100 text-amber-700", dot: "bg-amber-400", label: "Warning" }, green: { card: "border-emerald-200 bg-emerald-50", badge: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500", label: "OK" } };
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1029", _fgB: 1783845435687, _fgD: !0, className: "space-y-6", "data-fg-d3bl1029": ":0:/src/app/App.tsx:1123:5:88620:4319:e:div:etete:1", children: [
    /* @__PURE__ */ h(d, { _fgT: Qt, _fgS: "d3bl1030", _fgB: 1783845435687, title: "Safety Center", sub: "Compliance, license tracking, and driver risk management", "data-fg-d3bl1030": ":0:/src/app/App.tsx:1124:7:88654:102:e:SectionHeader::::::w7H" }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1031", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-4", "data-fg-d3bl1031": ":0:/src/app/App.tsx:1125:7:88763:646:e:div:etetete", children: [
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl1032", _fgB: 1783845435687, label: "Critical Alerts", value: String(r.filter((i) => i.days < 30).length), icon: cr, color: "red", "data-fg-d3bl1032": ":0:/src/app/App.tsx:1126:9:88827:125:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl1033", _fgB: 1783845435687, label: "Warnings (90d)", value: String(r.filter((i) => i.days >= 30 && i.days < 90).length), icon: Qr, color: "amber", "data-fg-d3bl1033": ":0:/src/app/App.tsx:1127:9:88961:133:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl1034", _fgB: 1783845435687, label: "Compliant", value: String(r.filter((i) => i.days >= 90 && i.status !== "Suspended").length), icon: yt, color: "green", "data-fg-d3bl1034": ":0:/src/app/App.tsx:1128:9:89103:148:e:KPICard::::::Dac7" }),
      /* @__PURE__ */ h(d, { _fgT: Q, _fgS: "d3bl1035", _fgB: 1783845435687, label: "Avg Safety Score", value: Yp(e.reduce((i, o) => i + o.safety, 0) / e.length), icon: mf, color: "blue", "data-fg-d3bl1035": ":0:/src/app/App.tsx:1129:9:89260:136:e:KPICard::::::Dac7" })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1036", _fgB: 1783845435687, className: "grid grid-cols-1 lg:grid-cols-2 gap-4", "data-fg-d3bl1036": ":0:/src/app/App.tsx:1131:7:89416:3512:e:div:etete", children: [
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl1037", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl1037": ":0:/src/app/App.tsx:1132:9:89480:1082:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl1038", _fgB: 1783845435687, className: "font-semibold mb-4 flex items-center gap-2", "data-fg-d3bl1038": ":0:/src/app/App.tsx:1133:11:89513:135:e:h3:et", children: [
          /* @__PURE__ */ h(d, { _fgT: ay, _fgS: "d3bl1039", _fgB: 1783845435687, size: 15, className: "text-blue-500", "data-fg-d3bl1039": ":0:node_modules/lucide-react:1133:70:89572:48:e:Calendar::::::Bbz4" }),
          "License Expiry Tracking"
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1041", _fgB: 1783845435687, className: "space-y-2.5", "data-fg-d3bl1041": ":0:/src/app/App.tsx:1134:11:89659:887:e:div:x", children: r.map((i) => {
          const o = a[n(i.days)];
          return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1043", _fgB: 1783845435687, className: `flex items-center gap-3 p-3 rounded-xl border ${o.card}`, "data-fg-d3bl1043": ":0:/src/app/App.tsx:1138:17:89803:693:e:div:etete", children: [
            /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1044", _fgB: 1783845435687, className: `w-2.5 h-2.5 rounded-full flex-shrink-0 ${o.dot}`, "data-fg-d3bl1044": ":0:/src/app/App.tsx:1139:19:89908:69:e:div" }),
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1045", _fgB: 1783845435687, className: "flex-1 min-w-0", "data-fg-d3bl1045": ":0:/src/app/App.tsx:1140:19:89996:160:e:div:ee", children: [
              /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1046", _fgB: 1783845435687, className: "text-sm font-medium", "data-fg-d3bl1046": ":0:/src/app/App.tsx:1140:51:90028:47:e:p:x", children: i.name }),
              /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl1048", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl1048": ":0:/src/app/App.tsx:1140:98:90075:75:e:p:xtx", children: [
                i.license,
                " · ",
                i.category
              ] })
            ] }),
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1052", _fgB: 1783845435687, className: "text-right flex-shrink-0", "data-fg-d3bl1052": ":0:/src/app/App.tsx:1141:19:90175:298:e:div:ete", children: [
              /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1053", _fgB: 1783845435687, className: "text-xs font-medium", "data-fg-d3bl1053": ":0:/src/app/App.tsx:1142:21:90238:49:e:p:x", children: i.expiry }),
              /* @__PURE__ */ P(d, { _fgT: "span", _fgS: "d3bl1055", _fgB: 1783845435687, className: `text-[10px] font-semibold px-2 py-0.5 rounded-full ${o.badge}`, "data-fg-d3bl1055": ":0:/src/app/App.tsx:1143:21:90308:140:e:span:xtx", children: [
                i.days < 0 ? "EXPIRED" : `${i.days}d`,
                " · ",
                o.label
              ] })
            ] })
          ] }, i.id);
        }) })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl1059", _fgB: 1783845435687, className: "p-5", "data-fg-d3bl1059": ":0:/src/app/App.tsx:1150:9:90571:1292:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl1060", _fgB: 1783845435687, className: "font-semibold mb-4 flex items-center gap-2", "data-fg-d3bl1060": ":0:/src/app/App.tsx:1151:11:90604:129:e:h3:et", children: [
          /* @__PURE__ */ h(d, { _fgT: mf, _fgS: "d3bl1061", _fgB: 1783845435687, size: 15, className: "text-amber-500", "data-fg-d3bl1061": ":0:node_modules/lucide-react:1151:70:90663:45:e:Star::::::hX0" }),
          "Driver Safety Scores"
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1063", _fgB: 1783845435687, className: "space-y-3", "data-fg-d3bl1063": ":0:/src/app/App.tsx:1152:11:90744:1103:e:div:x", children: [...e].sort((i, o) => o.safety - i.safety).map((i) => {
          const o = i.safety >= 90 ? "#22C55E" : i.safety >= 80 ? "#2563EB" : i.safety >= 70 ? "#F59E0B" : "#EF4444";
          return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1065", _fgB: 1783845435687, className: "flex items-center gap-3", "data-fg-d3bl1065": ":0:/src/app/App.tsx:1156:17:91010:787:e:div:etete", children: [
            /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1066", _fgB: 1783845435687, className: "w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0", "data-fg-d3bl1066": ":0:/src/app/App.tsx:1157:19:91081:186:e:div:x", children: zn(i.name) }),
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1068", _fgB: 1783845435687, className: "flex-1 min-w-0", "data-fg-d3bl1068": ":0:/src/app/App.tsx:1158:19:91286:442:e:div:ete", children: [
              /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1069", _fgB: 1783845435687, className: "flex justify-between mb-1", "data-fg-d3bl1069": ":0:/src/app/App.tsx:1159:21:91339:173:e:div:ee", children: [
                /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1070", _fgB: 1783845435687, className: "text-xs font-medium", "data-fg-d3bl1070": ":0:/src/app/App.tsx:1159:64:91382:53:e:span:x", children: i.name }),
                /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1072", _fgB: 1783845435687, className: "text-xs font-bold", style: { color: o }, "data-fg-d3bl1072": ":0:/src/app/App.tsx:1159:117:91435:71:e:span:x", children: i.safety })
              ] }),
              /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1074", _fgB: 1783845435687, className: "w-full h-1.5 bg-slate-100 rounded-full overflow-hidden", "data-fg-d3bl1074": ":0:/src/app/App.tsx:1160:21:91533:170:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1075", _fgB: 1783845435687, className: "h-full rounded-full", style: { width: `${i.safety}%`, background: o }, "data-fg-d3bl1075": ":0:/src/app/App.tsx:1160:93:91605:92:e:div" }) })
            ] }),
            /* @__PURE__ */ h(d, { _fgT: Ft, _fgS: "d3bl1076", _fgB: 1783845435687, status: i.status, "data-fg-d3bl1076": ":0:/src/app/App.tsx:1162:19:91747:27:e:Badge::::::7RY" })
          ] }, i.id);
        }) })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl1077", _fgB: 1783845435687, className: "p-5 col-span-1 lg:col-span-2", "data-fg-d3bl1077": ":0:/src/app/App.tsx:1168:9:91872:1043:e:Card:ete:::::DQwp", children: [
        /* @__PURE__ */ P(d, { _fgT: "h3", _fgS: "d3bl1078", _fgB: 1783845435687, className: "font-semibold mb-4 flex items-center gap-2", "data-fg-d3bl1078": ":0:/src/app/App.tsx:1169:11:91930:135:e:h3:et", children: [
          /* @__PURE__ */ h(d, { _fgT: At, _fgS: "d3bl1079", _fgB: 1783845435687, size: 15, className: "text-slate-500", "data-fg-d3bl1079": ":0:node_modules/lucide-react:1169:70:91989:46:e:Truck::::::Dl9l" }),
          "Vehicle Inspection Status"
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1081", _fgB: 1783845435687, className: "grid grid-cols-2 sm:grid-cols-4 gap-3", "data-fg-d3bl1081": ":0:/src/app/App.tsx:1170:11:92076:823:e:div:x", children: t.map((i) => {
          const o = a[i.status === "Retired" ? "red" : i.status === "In Shop" ? "amber" : "green"];
          return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1083", _fgB: 1783845435687, className: `p-3 rounded-xl border ${o.card}`, "data-fg-d3bl1083": ":0:/src/app/App.tsx:1174:17:92309:540:e:div:etetete", children: [
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1084", _fgB: 1783845435687, className: "flex items-center gap-2 mb-1.5", "data-fg-d3bl1084": ":0:/src/app/App.tsx:1175:19:92390:192:e:div:ee", children: [
              /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1085", _fgB: 1783845435687, className: `w-2 h-2 rounded-full ${o.dot}`, "data-fg-d3bl1085": ":0:/src/app/App.tsx:1175:67:92438:51:e:div" }),
              /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1086", _fgB: 1783845435687, className: `text-[10px] font-semibold ${o.badge.split(" ")[1]}`, "data-fg-d3bl1086": ":0:/src/app/App.tsx:1175:118:92489:87:e:span:x", children: o.label })
            ] }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1088", _fgB: 1783845435687, className: "text-xs font-semibold", "data-fg-d3bl1088": ":0:/src/app/App.tsx:1176:19:92601:49:e:p:x", children: i.name }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1090", _fgB: 1783845435687, className: "text-[11px] font-mono text-muted-foreground", "data-fg-d3bl1090": ":0:/src/app/App.tsx:1177:19:92669:70:e:p:x", children: i.reg }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1092", _fgB: 1783845435687, className: "text-[11px] text-muted-foreground mt-1", "data-fg-d3bl1092": ":0:/src/app/App.tsx:1178:19:92758:68:e:p:x", children: i.status })
          ] }, i.id);
        }) })
      ] })
    ] })
  ] });
}
function $k() {
  const [e, t] = Z("company");
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1094", _fgB: 1783845435687, _fgD: !0, className: "space-y-6 max-w-3xl", "data-fg-d3bl1094": ":0:/src/app/App.tsx:1193:5:93118:3525:e:div:etetxtxtx:1", children: [
    /* @__PURE__ */ h(d, { _fgT: Qt, _fgS: "d3bl1095", _fgB: 1783845435687, title: "Settings", sub: "Company preferences and account configuration", "data-fg-d3bl1095": ":0:/src/app/App.tsx:1194:7:93162:86:e:SectionHeader::::::w7H" }),
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1096", _fgB: 1783845435687, className: "flex gap-1 border-b border-border", "data-fg-d3bl1096": ":0:/src/app/App.tsx:1195:7:93255:464:e:div:x", children: [["company", "Company"], ["notifications", "Notifications"], ["users", "Users & Roles"]].map(([r, n]) => /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1098", _fgB: 1783845435687, onClick: () => t(r), className: `px-4 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px ${e === r ? "border-[#2563EB] text-[#2563EB]" : "border-transparent text-muted-foreground hover:text-foreground"}`, "data-fg-d3bl1098": ":0:/src/app/App.tsx:1197:11:93438:256:e:button:x", children: n }, r)) }),
    e === "company" && /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl1101", _fgB: 1783845435687, className: "p-6", "data-fg-d3bl1101": ":0:/src/app/App.tsx:1201:9:93758:642:e:Card:etete:::::DQwp", children: [
      /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl1102", _fgB: 1783845435687, className: "font-semibold mb-5", "data-fg-d3bl1102": ":0:/src/app/App.tsx:1202:11:93791:59:e:h3:t", children: "Company Information" }),
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1104", _fgB: 1783845435687, className: "grid grid-cols-1 sm:grid-cols-2 gap-5", "data-fg-d3bl1104": ":0:/src/app/App.tsx:1203:11:93861:405:e:div:x", children: [["Company Name", "TransitOps Logistics Ltd"], ["Reg. Number", "C.123456789"], ["Email", "ops@transitops.co.ke"], ["Phone", "+254 700 123456"], ["Address", "Mombasa Rd, Nairobi"], ["Fleet Size", "12"]].map(([r, n]) => /* @__PURE__ */ h(d, { _fgT: ke, _fgS: "d3bl1106", _fgB: 1783845435687, label: String(r), defaultValue: String(n), "data-fg-d3bl1106": ":0:/src/app/App.tsx:1205:15:94164:69:e:FInput::::::DCLL" }, String(r))) }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1107", _fgB: 1783845435687, className: "mt-5 flex gap-3", "data-fg-d3bl1107": ":0:/src/app/App.tsx:1208:11:94277:107:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl1108", _fgB: 1783845435687, label: "Save Changes", variant: "primary", "data-fg-d3bl1108": ":0:/src/app/App.tsx:1208:44:94310:46:e:Btn::::::B95h" }),
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl1109", _fgB: 1783845435687, label: "Cancel", "data-fg-d3bl1109": ":0:/src/app/App.tsx:1208:90:94356:22:e:Btn::::::B95h" })
      ] })
    ] }),
    e === "notifications" && /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl1111", _fgB: 1783845435687, className: "p-6 space-y-3", "data-fg-d3bl1111": ":0:/src/app/App.tsx:1212:9:94454:796:e:Card:etx:::::DQwp", children: [
      /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl1112", _fgB: 1783845435687, className: "font-semibold mb-2", "data-fg-d3bl1112": ":0:/src/app/App.tsx:1213:11:94497:64:e:h3:t", children: "Notification Preferences" }),
      [["License Expiry Alerts", !0], ["Maintenance Reminders", !0], ["Trip Dispatch Alerts", !0], ["Fuel Budget Warnings", !1], ["Safety Score Drops", !0]].map(([r, n], a) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1115", _fgB: 1783845435687, className: "flex items-center justify-between p-3 border border-border rounded-xl", "data-fg-d3bl1115": ":0:/src/app/App.tsx:1215:13:94774:446:e:div:ete", children: [
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1116", _fgB: 1783845435687, className: "text-sm font-medium", "data-fg-d3bl1116": ":0:/src/app/App.tsx:1216:15:94884:54:e:p:x", children: String(r) }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1118", _fgB: 1783845435687, className: `relative w-11 h-6 rounded-full cursor-pointer ${n ? "bg-[#2563EB]" : "bg-slate-200"}`, "data-fg-d3bl1118": ":0:/src/app/App.tsx:1217:15:94953:248:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1119", _fgB: 1783845435687, className: `absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${n ? "translate-x-5" : ""}`, "data-fg-d3bl1119": ":0:/src/app/App.tsx:1217:121:95059:136:e:span" }) })
      ] }, a))
    ] }),
    e === "users" && /* @__PURE__ */ P(d, { _fgT: Pe, _fgS: "d3bl1121", _fgB: 1783845435687, "data-fg-d3bl1121": ":0:/src/app/App.tsx:1223:9:95296:1327:e:Card:ete:::::DQwp", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1122", _fgB: 1783845435687, className: "p-4 border-b border-border flex items-center justify-between", "data-fg-d3bl1122": ":0:/src/app/App.tsx:1224:11:95313:189:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: "h3", _fgS: "d3bl1123", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl1123": ":0:/src/app/App.tsx:1224:89:95391:48:e:h3:t", children: "Users & Roles" }),
        /* @__PURE__ */ h(d, { _fgT: de, _fgS: "d3bl1125", _fgB: 1783845435687, icon: zt, label: "Invite User", variant: "primary", "data-fg-d3bl1125": ":0:/src/app/App.tsx:1224:137:95439:57:e:Btn::::::B95h" })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1126", _fgB: 1783845435687, className: "divide-y divide-border", "data-fg-d3bl1126": ":0:/src/app/App.tsx:1225:11:95513:1094:e:div:x", children: [{ n: "Michael Karanja", e: "michael@transitops.co.ke", r: "Fleet Manager" }, { n: "Sarah Otieno", e: "sarah@transitops.co.ke", r: "Driver" }, { n: "Grace Njeri", e: "grace@transitops.co.ke", r: "Safety Officer" }, { n: "Richard Mutua", e: "richard@transitops.co.ke", r: "Financial Analyst" }].map((r, n) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1128", _fgB: 1783845435687, className: "flex items-center gap-3 px-5 py-4", "data-fg-d3bl1128": ":0:/src/app/App.tsx:1227:15:95891:683:e:div:etetete", children: [
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1129", _fgB: 1783845435687, className: "w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0", "data-fg-d3bl1129": ":0:/src/app/App.tsx:1228:17:95967:181:e:div:x", children: zn(r.n) }),
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1131", _fgB: 1783845435687, className: "flex-1 min-w-0", "data-fg-d3bl1131": ":0:/src/app/App.tsx:1229:17:96165:136:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1132", _fgB: 1783845435687, className: "text-sm font-medium", "data-fg-d3bl1132": ":0:/src/app/App.tsx:1229:49:96197:44:e:p:x", children: r.n }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1134", _fgB: 1783845435687, className: "text-xs text-muted-foreground", "data-fg-d3bl1134": ":0:/src/app/App.tsx:1229:93:96241:54:e:p:x", children: r.e })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1136", _fgB: 1783845435687, className: "text-xs font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full", "data-fg-d3bl1136": ":0:/src/app/App.tsx:1230:17:96318:103:e:span:x", children: r.r }),
        /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1138", _fgB: 1783845435687, className: "p-1.5 hover:bg-slate-100 rounded-md text-muted-foreground", "data-fg-d3bl1138": ":0:/src/app/App.tsx:1231:17:96438:115:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: ix, _fgS: "d3bl1139", _fgB: 1783845435687, size: 14, "data-fg-d3bl1139": ":0:node_modules/lucide-react:1231:95:96516:28:e:MoreHorizontal::::::Cfip" }) })
      ] }, n)) })
    ] })
  ] });
}
const ni = [
  { id: "dashboard", label: "Dashboard", icon: gx },
  { id: "vehicles", label: "Vehicles", icon: At },
  { id: "drivers", label: "Drivers", icon: Ud },
  { id: "trips", label: "Trips", icon: Ga },
  { id: "maintenance", label: "Maintenance", icon: sr },
  { id: "fuel", label: "Fuel & Expenses", icon: Oo },
  { id: "reports", label: "Reports & Analytics", icon: wo },
  { id: "safety", label: "Safety Center", icon: cy },
  { id: "settings", label: "Settings", icon: Ex }
];
function Dk({ active: e, setActive: t, role: r, collapsed: n, setCollapsed: a }) {
  const i = ni.filter((o) => r.allowedScreens.includes(o.id));
  return /* @__PURE__ */ P(d, { _fgT: "aside", _fgS: "d3bl1140", _fgB: 1783845435687, _fgD: !0, className: `hidden md:flex flex-col h-full bg-[#0F172A] border-r border-white/5 transition-all duration-300 ${n ? "w-16" : "w-60"} flex-shrink-0`, "data-fg-d3bl1140": ":0:/src/app/App.tsx:1257:5:97611:2517:e:aside:etxtete:1", children: [
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1141", _fgB: 1783845435687, className: `flex items-center gap-3 px-4 py-5 border-b border-white/5 ${n ? "justify-center" : ""}`, "data-fg-d3bl1141": ":0:/src/app/App.tsx:1258:7:97780:477:e:div:etx", children: [
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1142", _fgB: 1783845435687, className: "w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0", style: { background: r.color }, "data-fg-d3bl1142": ":0:/src/app/App.tsx:1259:9:97903:166:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: At, _fgS: "d3bl1143", _fgB: 1783845435687, size: 15, className: "text-white", "data-fg-d3bl1143": ":0:node_modules/lucide-react:1259:127:98021:42:e:Truck::::::Dl9l" }) }),
      !n && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1145", _fgB: 1783845435687, "data-fg-d3bl1145": ":0:/src/app/App.tsx:1260:24:98093:150:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1146", _fgB: 1783845435687, className: "text-white font-bold text-sm leading-none", "data-fg-d3bl1146": ":0:/src/app/App.tsx:1260:29:98098:71:e:p:t", children: "TransitOps" }),
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1148", _fgB: 1783845435687, className: "text-slate-400 text-[11px] mt-0.5", "data-fg-d3bl1148": ":0:/src/app/App.tsx:1260:100:98169:68:e:p:x", children: r.subtitle })
      ] })
    ] }),
    !n && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1151", _fgB: 1783845435687, className: "px-4 py-3 border-b border-white/5", "data-fg-d3bl1151": ":0:/src/app/App.tsx:1263:9:98289:599:e:div:e", children: /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1152", _fgB: 1783845435687, className: "flex items-center gap-2.5 p-2.5 rounded-lg", style: { background: `${r.color}20` }, "data-fg-d3bl1152": ":0:/src/app/App.tsx:1264:11:98351:522:e:div:ete", children: [
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1153", _fgB: 1783845435687, className: "w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0", style: { background: r.color }, "data-fg-d3bl1153": ":0:/src/app/App.tsx:1265:13:98466:180:e:div:x", children: zn(r.demoUser) }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1155", _fgB: 1783845435687, className: "min-w-0", "data-fg-d3bl1155": ":0:/src/app/App.tsx:1266:13:98659:197:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1156", _fgB: 1783845435687, className: "text-white text-xs font-semibold truncate", "data-fg-d3bl1156": ":0:/src/app/App.tsx:1266:38:98684:76:e:p:x", children: r.demoUser }),
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1158", _fgB: 1783845435687, className: "text-xs font-medium truncate", style: { color: r.color }, "data-fg-d3bl1158": ":0:/src/app/App.tsx:1266:114:98760:90:e:p:x", children: r.title })
      ] })
    ] }) }),
    /* @__PURE__ */ h(d, { _fgT: "nav", _fgS: "d3bl1160", _fgB: 1783845435687, className: "flex-1 py-4 overflow-y-auto", "data-fg-d3bl1160": ":0:/src/app/App.tsx:1270:7:98904:777:e:nav:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1161", _fgB: 1783845435687, className: "space-y-0.5 px-2", "data-fg-d3bl1161": ":0:/src/app/App.tsx:1271:9:98958:710:e:div:x", children: i.map(({ id: o, label: s, icon: l }) => {
      const c = e === o;
      return /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl1163", _fgB: 1783845435687, onClick: () => t(o), className: `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${c ? "text-white" : "text-slate-400 hover:text-slate-100 hover:bg-white/5"} ${n ? "justify-center" : ""}`, style: c ? { background: r.color } : void 0, title: n ? s : void 0, "data-fg-d3bl1163": ":0:/src/app/App.tsx:1275:15:99124:500:e:button:ex", children: [
        /* @__PURE__ */ h(d, { _fgT: l, _fgS: "d3bl1164", _fgB: 1783845435687, size: 16, className: "flex-shrink-0", "data-fg-d3bl1164": ":0:/src/app/App.tsx:1276:17:99496:44:e:Icon" }),
        !n && /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1166", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl1166": ":0:/src/app/App.tsx:1276:76:99555:44:e:span:x", children: s })
      ] }, o);
    }) }) }),
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1168", _fgB: 1783845435687, className: "p-3 border-t border-white/5", "data-fg-d3bl1168": ":0:/src/app/App.tsx:1282:7:99688:427:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1169", _fgB: 1783845435687, onClick: () => a(!n), className: `w-full flex items-center gap-2 px-3 py-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-white/5 text-sm ${n ? "justify-center" : ""}`, "data-fg-d3bl1169": ":0:/src/app/App.tsx:1283:9:99742:360:e:button:x", children: n ? /* @__PURE__ */ h(d, { _fgT: Ti, _fgS: "d3bl1171", _fgB: 1783845435687, size: 15, "data-fg-d3bl1171": ":0:node_modules/lucide-react:1284:24:99979:26:e:ChevronRight::::::ByYJ" }) : /* @__PURE__ */ P(St, { children: [
      /* @__PURE__ */ h(d, { _fgT: iy, _fgS: "d3bl1173", _fgB: 1783845435687, size: 15, "data-fg-d3bl1173": ":0:node_modules/lucide-react:1284:55:100010:25:e:ChevronLeft::::::O1c" }),
      /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1174", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl1174": ":0:/src/app/App.tsx:1284:80:100035:45:e:span:t", children: "Collapse" })
    ] }) }) })
  ] });
}
function Rk({ active: e, role: t, onLogout: r, setSidebarOpen: n }) {
  const [a, i] = Z(!1);
  return /* @__PURE__ */ P(d, { _fgT: "header", _fgS: "d3bl1176", _fgB: 1783845435687, _fgD: !0, className: "h-14 bg-card border-b border-border flex items-center px-4 gap-3 flex-shrink-0 relative z-20", "data-fg-d3bl1176": ":0:/src/app/App.tsx:1294:5:100365:3419:e:header:etetetetete:1", children: [
    /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1177", _fgB: 1783845435687, onClick: () => n(!0), className: "md:hidden p-2 hover:bg-slate-100 rounded-lg text-muted-foreground", "data-fg-d3bl1177": ":0:/src/app/App.tsx:1295:7:100485:150:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: yx, _fgS: "d3bl1178", _fgB: 1783845435687, size: 17, "data-fg-d3bl1178": ":0:node_modules/lucide-react:1295:130:100608:18:e:Menu::::::D5X5" }) }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1179", _fgB: 1783845435687, className: "hidden sm:flex items-center gap-1 text-sm", "data-fg-d3bl1179": ":0:/src/app/App.tsx:1296:7:100642:298:e:div:etete", children: [
      /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1180", _fgB: 1783845435687, className: "text-muted-foreground", "data-fg-d3bl1180": ":0:/src/app/App.tsx:1297:9:100710:57:e:span:t", children: "TransitOps" }),
      /* @__PURE__ */ h(d, { _fgT: Ti, _fgS: "d3bl1182", _fgB: 1783845435687, size: 13, className: "text-muted-foreground", "data-fg-d3bl1182": ":0:node_modules/lucide-react:1298:9:100776:60:e:ChevronRight::::::ByYJ" }),
      /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1183", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl1183": ":0:/src/app/App.tsx:1299:9:100845:82:e:span:x", children: ni.find((o) => o.id === e)?.label })
    ] }),
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1185", _fgB: 1783845435687, className: "flex-1", "data-fg-d3bl1185": ":0:/src/app/App.tsx:1301:7:100947:26:e:div" }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1186", _fgB: 1783845435687, className: "hidden sm:flex relative", "data-fg-d3bl1186": ":0:/src/app/App.tsx:1302:7:100980:523:e:div:etete", children: [
      /* @__PURE__ */ h(d, { _fgT: ly, _fgS: "d3bl1187", _fgB: 1783845435687, size: 13, className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground", "data-fg-d3bl1187": ":0:node_modules/lucide-react:1303:9:101030:95:e:Search::::::B9rK" }),
      /* @__PURE__ */ h(d, { _fgT: "input", _fgS: "d3bl1188", _fgB: 1783845435687, className: "pl-8 pr-10 py-2 bg-slate-50 border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-56", placeholder: "Search anything...", "data-fg-d3bl1188": ":0:/src/app/App.tsx:1304:9:101134:216:e:input" }),
      /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1189", _fgB: 1783845435687, className: "absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground bg-slate-200 rounded px-1", "data-fg-d3bl1189": ":0:/src/app/App.tsx:1305:9:101359:131:e:span:t", children: "⌘K" })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1191", _fgB: 1783845435687, className: "relative", "data-fg-d3bl1191": ":0:/src/app/App.tsx:1307:7:101510:1521:e:div:etx", children: [
      /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl1192", _fgB: 1783845435687, onClick: () => i(!a), className: "relative p-2 hover:bg-slate-100 rounded-lg text-muted-foreground", "data-fg-d3bl1192": ":0:/src/app/App.tsx:1308:9:101545:268:e:button:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: V8, _fgS: "d3bl1193", _fgB: 1783845435687, size: 17, "data-fg-d3bl1193": ":0:node_modules/lucide-react:1309:11:101682:18:e:Bell::::::CiHR" }),
        /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1194", _fgB: 1783845435687, className: "absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white", "data-fg-d3bl1194": ":0:/src/app/App.tsx:1309:29:101700:95:e:span" })
      ] }),
      a && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1196", _fgB: 1783845435687, className: "absolute right-0 top-full mt-2 w-72 bg-card border border-border rounded-xl shadow-xl z-50", "data-fg-d3bl1196": ":0:/src/app/App.tsx:1312:11:101848:1159:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1197", _fgB: 1783845435687, className: "p-4 border-b border-border flex justify-between", "data-fg-d3bl1197": ":0:/src/app/App.tsx:1313:13:101969:216:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1198", _fgB: 1783845435687, className: "font-semibold text-sm", "data-fg-d3bl1198": ":0:/src/app/App.tsx:1313:78:102034:54:e:p:t", children: "Notifications" }),
          /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1200", _fgB: 1783845435687, className: "text-xs text-blue-600 cursor-pointer hover:underline", "data-fg-d3bl1200": ":0:/src/app/App.tsx:1313:132:102088:91:e:span:t", children: "Mark all read" })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1202", _fgB: 1783845435687, className: "divide-y divide-border max-h-64 overflow-y-auto", "data-fg-d3bl1202": ":0:/src/app/App.tsx:1314:13:102198:792:e:div:x", children: [{ icon: cr, color: "text-red-500", msg: "Collins Ouma license expires in 18 days", time: "1h ago" }, { icon: sr, color: "text-amber-500", msg: "KCC 789C overhaul is 65% complete", time: "3h ago" }, { icon: yt, color: "text-emerald-500", msg: "TR-2024-0890 completed", time: "5h ago" }].map((o, s) => /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1204", _fgB: 1783845435687, className: "flex items-start gap-3 px-4 py-3 hover:bg-slate-50 cursor-pointer", "data-fg-d3bl1204": ":0:/src/app/App.tsx:1316:17:102622:331:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: o.icon, _fgS: "d3bl1205", _fgB: 1783845435687, size: 13, className: `mt-0.5 flex-shrink-0 ${o.color}`, "data-fg-d3bl1205": ":0:/src/app/App.tsx:1317:19:102732:66:e:n.icon" }),
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1206", _fgB: 1783845435687, "data-fg-d3bl1206": ":0:/src/app/App.tsx:1318:19:102817:113:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1207", _fgB: 1783845435687, className: "text-xs", "data-fg-d3bl1207": ":0:/src/app/App.tsx:1318:24:102822:34:e:p:x", children: o.msg }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1209", _fgB: 1783845435687, className: "text-[11px] text-muted-foreground mt-0.5", "data-fg-d3bl1209": ":0:/src/app/App.tsx:1318:58:102856:68:e:p:x", children: o.time })
          ] })
        ] }, s)) })
      ] })
    ] }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1211", _fgB: 1783845435687, className: "flex items-center gap-2.5 pl-2 border-l border-border", "data-fg-d3bl1211": ":0:/src/app/App.tsx:1325:7:103038:732:e:div:etete", children: [
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1212", _fgB: 1783845435687, className: "w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0", style: { background: t.color }, "data-fg-d3bl1212": ":0:/src/app/App.tsx:1326:9:103118:180:e:div:x", children: zn(t.demoUser) }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1214", _fgB: 1783845435687, className: "hidden sm:block", "data-fg-d3bl1214": ":0:/src/app/App.tsx:1327:9:103307:259:e:div:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1215", _fgB: 1783845435687, className: "text-xs font-semibold leading-none", "data-fg-d3bl1215": ":0:/src/app/App.tsx:1327:42:103340:69:e:p:x", children: t.demoUser }),
        /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1217", _fgB: 1783845435687, className: "text-[10px] font-semibold px-1.5 py-0.5 rounded-full", style: { color: t.color, background: `${t.color}18` }, "data-fg-d3bl1217": ":0:/src/app/App.tsx:1327:111:103409:151:e:span:x", children: t.title })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1219", _fgB: 1783845435687, onClick: r, className: "ml-1 p-1.5 text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors", title: "Sign out", "data-fg-d3bl1219": ":0:/src/app/App.tsx:1328:9:103575:182:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: vx, _fgS: "d3bl1220", _fgB: 1783845435687, size: 14, "data-fg-d3bl1220": ":0:node_modules/lucide-react:1328:162:103728:20:e:LogOut::::::B3pg" }) })
    ] })
  ] });
}
function Lk({ active: e, setActive: t, role: r }) {
  const n = ni.filter((a) => r.allowedScreens.includes(a.id)).slice(0, 5);
  return /* @__PURE__ */ h(d, { _fgT: "nav", _fgS: "d3bl1221", _fgB: 1783845435687, _fgD: !0, className: "md:hidden fixed bottom-0 left-0 right-0 z-30 bg-card border-t border-border flex items-center justify-around px-1", "data-fg-d3bl1221": ":0:/src/app/App.tsx:1337:5:104013:637:e:nav:x:1", children: n.map(({ id: a, label: i, icon: o }) => {
    const s = e === a;
    return /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl1223", _fgB: 1783845435687, onClick: () => t(a), className: "flex flex-col items-center gap-1 py-2.5 px-2 transition-all min-w-0", style: s ? { color: r.color } : { color: "#94A3B8" }, "data-fg-d3bl1223": ":0:/src/app/App.tsx:1341:11:104262:356:e:button:ee", children: [
      /* @__PURE__ */ h(d, { _fgT: o, _fgS: "d3bl1224", _fgB: 1783845435687, size: 20, strokeWidth: s ? 2.5 : 1.8, "data-fg-d3bl1224": ":0:/src/app/App.tsx:1342:13:104466:53:e:Icon" }),
      /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1225", _fgB: 1783845435687, className: "text-[10px] font-medium truncate", "data-fg-d3bl1225": ":0:/src/app/App.tsx:1342:66:104519:79:e:span:x", children: i.split(" ")[0] })
    ] }, a);
  }) });
}
function qk({ active: e, setActive: t, role: r, open: n, setOpen: a }) {
  const i = ni.filter((o) => r.allowedScreens.includes(o.id));
  return /* @__PURE__ */ P(St, { children: [
    n && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1229", _fgB: 1783845435687, className: "md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm", onClick: () => a(!1), "data-fg-d3bl1229": ":0:/src/app/App.tsx:1354:16:104948:108:e:div" }),
    /* @__PURE__ */ P(d, { _fgT: "aside", _fgS: "d3bl1230", _fgB: 1783845435687, className: `md:hidden fixed top-0 left-0 bottom-0 z-50 w-64 bg-[#0F172A] flex flex-col transition-transform duration-300 ${n ? "translate-x-0" : "-translate-x-full"}`, "data-fg-d3bl1230": ":0:/src/app/App.tsx:1355:7:105064:1419:e:aside:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1231", _fgB: 1783845435687, className: "flex items-center justify-between px-4 py-5 border-b border-white/5", "data-fg-d3bl1231": ":0:/src/app/App.tsx:1356:9:105251:561:e:div:ete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1232", _fgB: 1783845435687, className: "flex items-center gap-3", "data-fg-d3bl1232": ":0:/src/app/App.tsx:1357:11:105347:326:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1233", _fgB: 1783845435687, className: "w-8 h-8 rounded-xl flex items-center justify-center", style: { background: r.color }, "data-fg-d3bl1233": ":0:/src/app/App.tsx:1357:52:105388:152:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: At, _fgS: "d3bl1234", _fgB: 1783845435687, size: 15, className: "text-white", "data-fg-d3bl1234": ":0:node_modules/lucide-react:1357:156:105492:42:e:Truck::::::Dl9l" }) }),
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1235", _fgB: 1783845435687, "data-fg-d3bl1235": ":0:/src/app/App.tsx:1357:204:105540:127:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1236", _fgB: 1783845435687, className: "text-white font-bold text-sm", "data-fg-d3bl1236": ":0:/src/app/App.tsx:1357:209:105545:58:e:p:t", children: "TransitOps" }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1238", _fgB: 1783845435687, className: "text-slate-400 text-[11px]", "data-fg-d3bl1238": ":0:/src/app/App.tsx:1357:267:105603:58:e:p:x", children: r.title })
          ] })
        ] }),
        /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1240", _fgB: 1783845435687, onClick: () => a(!1), className: "p-1.5 text-slate-400 hover:text-white", "data-fg-d3bl1240": ":0:/src/app/App.tsx:1358:11:105684:113:e:button:e", children: /* @__PURE__ */ h(d, { _fgT: Va, _fgS: "d3bl1241", _fgB: 1783845435687, size: 16, "data-fg-d3bl1241": ":0:node_modules/lucide-react:1358:100:105773:15:e:X::::::TvS" }) })
      ] }),
      /* @__PURE__ */ h(d, { _fgT: "nav", _fgS: "d3bl1242", _fgB: 1783845435687, className: "flex-1 py-4 overflow-y-auto", "data-fg-d3bl1242": ":0:/src/app/App.tsx:1360:9:105821:647:e:nav:e", children: /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1243", _fgB: 1783845435687, className: "space-y-0.5 px-2", "data-fg-d3bl1243": ":0:/src/app/App.tsx:1361:11:105877:576:e:div:x", children: i.map(({ id: o, label: s, icon: l }) => /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl1245", _fgB: 1783845435687, onClick: () => {
        t(o), a(!1);
      }, className: `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${e === o ? "text-white" : "text-slate-400 hover:text-slate-100 hover:bg-white/5"}`, style: e === o ? { background: r.color } : void 0, "data-fg-d3bl1245": ":0:/src/app/App.tsx:1363:15:105980:440:e:button:ee", children: [
        /* @__PURE__ */ h(d, { _fgT: l, _fgS: "d3bl1246", _fgB: 1783845435687, size: 16, className: "flex-shrink-0", "data-fg-d3bl1246": ":0:/src/app/App.tsx:1364:17:106308:44:e:Icon" }),
        /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1247", _fgB: 1783845435687, className: "font-medium", "data-fg-d3bl1247": ":0:/src/app/App.tsx:1364:61:106352:44:e:span:x", children: s })
      ] }, o)) }) })
    ] })
  ] });
}
function Fk({ onLogin: e }) {
  const [t, r] = Z(null), [n, a] = Z(""), [i, o] = Z(""), [s, l] = Z(!1);
  function c(u) {
    if (u.preventDefault(), !t) {
      o("Please select your role to continue.");
      return;
    }
    if (!n) {
      o("Please enter your password.");
      return;
    }
    o(""), l(!0), setTimeout(() => {
      l(!1), e({ role: t, user: t.demoUser, email: t.demoEmail });
    }, 800);
  }
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1249", _fgB: 1783845435687, _fgD: !0, className: "min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden", "data-fg-d3bl1249": ":0:/src/app/App.tsx:1390:5:107301:5558:e:div:etete:1", children: [
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1250", _fgB: 1783845435687, className: "absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-10 pointer-events-none", style: { background: "radial-gradient(circle, #2563EB, transparent)" }, "data-fg-d3bl1250": ":0:/src/app/App.tsx:1391:7:107469:172:e:div" }),
    /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1251", _fgB: 1783845435687, className: "absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 pointer-events-none", style: { background: "radial-gradient(circle, #7C3AED, transparent)" }, "data-fg-d3bl1251": ":0:/src/app/App.tsx:1392:7:107648:174:e:div" }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1252", _fgB: 1783845435687, className: "relative w-full max-w-4xl", "data-fg-d3bl1252": ":0:/src/app/App.tsx:1393:7:107829:5019:e:div:ete", children: [
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1253", _fgB: 1783845435687, className: "flex flex-col items-center mb-10", "data-fg-d3bl1253": ":0:/src/app/App.tsx:1394:9:107881:425:e:div:etete", children: [
        /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1254", _fgB: 1783845435687, className: "w-14 h-14 rounded-2xl bg-[#2563EB] flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30", "data-fg-d3bl1254": ":0:/src/app/App.tsx:1395:11:107942:167:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: At, _fgS: "d3bl1255", _fgB: 1783845435687, size: 26, className: "text-white", "data-fg-d3bl1255": ":0:node_modules/lucide-react:1395:130:108061:42:e:Truck::::::Dl9l" }) }),
        /* @__PURE__ */ h(d, { _fgT: "h1", _fgS: "d3bl1256", _fgB: 1783845435687, className: "text-3xl font-bold text-white tracking-tight", "data-fg-d3bl1256": ":0:/src/app/App.tsx:1396:11:108120:76:e:h1:t", children: "TransitOps" }),
        /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1258", _fgB: 1783845435687, className: "text-slate-400 mt-1.5 text-sm", "data-fg-d3bl1258": ":0:/src/app/App.tsx:1397:11:108207:84:e:p:t", children: "Smart Transport Operations Platform" })
      ] }),
      /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1260", _fgB: 1783845435687, className: "bg-slate-800/60 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden", "data-fg-d3bl1260": ":0:/src/app/App.tsx:1399:9:108315:4520:e:div:etete", children: [
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1261", _fgB: 1783845435687, className: "p-6 border-b border-white/5 text-center", "data-fg-d3bl1261": ":0:/src/app/App.tsx:1400:11:108438:229:e:div:ee", children: [
          /* @__PURE__ */ h(d, { _fgT: "h2", _fgS: "d3bl1262", _fgB: 1783845435687, className: "text-white font-semibold text-lg", "data-fg-d3bl1262": ":0:/src/app/App.tsx:1400:68:108495:79:e:h2:t", children: "Sign in to your workspace" }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1264", _fgB: 1783845435687, className: "text-slate-400 text-sm mt-1", "data-fg-d3bl1264": ":0:/src/app/App.tsx:1400:147:108574:87:e:p:t", children: "Select your role to access your platform" })
        ] }),
        /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1266", _fgB: 1783845435687, className: "p-6", "data-fg-d3bl1266": ":0:/src/app/App.tsx:1401:11:108678:2337:e:div:ete", children: [
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1267", _fgB: 1783845435687, className: "text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4", "data-fg-d3bl1267": ":0:/src/app/App.tsx:1402:13:108712:102:e:p:t", children: "Select your role" }),
          /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1269", _fgB: 1783845435687, className: "grid grid-cols-1 sm:grid-cols-2 gap-3", "data-fg-d3bl1269": ":0:/src/app/App.tsx:1403:13:108827:2171:e:div:x", children: hk.map((u) => {
            const f = u.icon, p = t?.id === u.id;
            return /* @__PURE__ */ P(d, { _fgT: "button", _fgS: "d3bl1271", _fgB: 1783845435687, onClick: () => {
              r(u), o("");
            }, className: `text-left p-4 rounded-xl border transition-all relative ${p ? "border-transparent shadow-lg" : "border-white/10 hover:border-white/20 bg-slate-700/30 hover:bg-slate-700/50"}`, style: p ? { background: `linear-gradient(135deg, ${u.color}22, ${u.color}10)`, borderColor: `${u.color}50` } : void 0, "data-fg-d3bl1271": ":0:/src/app/App.tsx:1408:19:109061:1881:e:button:xtetx", children: [
              p && /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1273", _fgB: 1783845435687, className: "absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center", style: { background: u.color }, "data-fg-d3bl1273": ":0:/src/app/App.tsx:1409:31:109499:183:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: yt, _fgS: "d3bl1274", _fgB: 1783845435687, size: 12, className: "text-white", "data-fg-d3bl1274": ":0:node_modules/lucide-react:1409:160:109628:48:e:CheckCircle::::::C4Wc" }) }),
              /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1275", _fgB: 1783845435687, className: "flex items-start gap-3", "data-fg-d3bl1275": ":0:/src/app/App.tsx:1410:21:109704:603:e:div:ete", children: [
                /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1276", _fgB: 1783845435687, className: "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", style: { background: p ? u.color : "#334155" }, "data-fg-d3bl1276": ":0:/src/app/App.tsx:1411:23:109767:187:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: f, _fgS: "d3bl1277", _fgB: 1783845435687, size: 18, className: "text-white", "data-fg-d3bl1277": ":0:/src/app/App.tsx:1411:163:109907:41:e:Icon" }) }),
                /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1278", _fgB: 1783845435687, className: "min-w-0 pr-4", "data-fg-d3bl1278": ":0:/src/app/App.tsx:1412:23:109977:303:e:div:ete", children: [
                  /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1279", _fgB: 1783845435687, className: `font-semibold text-sm ${p ? "text-white" : "text-slate-200"}`, "data-fg-d3bl1279": ":0:/src/app/App.tsx:1413:25:110032:98:e:p:x", children: u.title }),
                  /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1281", _fgB: 1783845435687, className: "text-slate-400 text-xs mt-0.5 leading-relaxed line-clamp-2", "data-fg-d3bl1281": ":0:/src/app/App.tsx:1414:25:110155:96:e:p:x", children: u.description })
                ] })
              ] }),
              p && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1284", _fgB: 1783845435687, className: "mt-3 pt-3 border-t border-white/10", "data-fg-d3bl1284": ":0:/src/app/App.tsx:1418:23:110362:529:e:div:ete", children: [
                /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl1285", _fgB: 1783845435687, className: "text-xs text-slate-300", "data-fg-d3bl1285": ":0:/src/app/App.tsx:1419:25:110439:119:e:p:te", children: [
                  "Signing in as ",
                  /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1287", _fgB: 1783845435687, className: "text-white font-medium", "data-fg-d3bl1287": ":0:/src/app/App.tsx:1419:77:110491:63:e:span:x", children: u.demoUser })
                ] }),
                /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1289", _fgB: 1783845435687, className: "flex flex-wrap gap-1 mt-2", "data-fg-d3bl1289": ":0:/src/app/App.tsx:1420:25:110583:279:e:div:x", children: u.allowedScreens.map((b) => /* @__PURE__ */ h(d, { _fgT: "span", _fgS: "d3bl1291", _fgB: 1783845435687, className: "text-[10px] px-1.5 py-0.5 rounded-full font-medium", style: { background: `${u.color}25`, color: u.color }, "data-fg-d3bl1291": ":0:/src/app/App.tsx:1420:98:110656:198:e:span:x", children: ni.find((m) => m.id === b)?.label?.split(" ")[0] }, b)) })
              ] })
            ] }, u.id);
          }) })
        ] }),
        /* @__PURE__ */ P(d, { _fgT: "form", _fgS: "d3bl1293", _fgB: 1783845435687, onSubmit: c, className: "px-6 pb-6 space-y-4", "data-fg-d3bl1293": ":0:/src/app/App.tsx:1428:11:111026:1794:e:form:etxtete", children: [
          /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1294", _fgB: 1783845435687, "data-fg-d3bl1294": ":0:/src/app/App.tsx:1429:13:111100:663:e:div:ete", children: [
            /* @__PURE__ */ h(d, { _fgT: "label", _fgS: "d3bl1295", _fgB: 1783845435687, className: "text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2", "data-fg-d3bl1295": ":0:/src/app/App.tsx:1430:15:111120:108:e:label:t", children: "Password" }),
            /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1297", _fgB: 1783845435687, className: "relative", "data-fg-d3bl1297": ":0:/src/app/App.tsx:1431:15:111243:501:e:div:ete", children: [
              /* @__PURE__ */ h(d, { _fgT: Wd, _fgS: "d3bl1298", _fgB: 1783845435687, size: 14, className: "absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500", "data-fg-d3bl1298": ":0:node_modules/lucide-react:1432:17:111286:88:e:Lock::::::D0Cv" }),
              /* @__PURE__ */ h(d, { _fgT: "input", _fgS: "d3bl1299", _fgB: 1783845435687, type: "password", value: n, onChange: (u) => {
                a(u.target.value), o("");
              }, placeholder: "Enter any password to demo", className: "w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-white/10 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30", "data-fg-d3bl1299": ":0:/src/app/App.tsx:1433:17:111391:332:e:input" })
            ] })
          ] }),
          i && /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1301", _fgB: 1783845435687, className: "flex items-center gap-2 px-3 py-2.5 bg-red-500/10 border border-red-500/30 rounded-lg", "data-fg-d3bl1301": ":0:/src/app/App.tsx:1436:23:111786:222:e:div:ee", children: [
            /* @__PURE__ */ h(d, { _fgT: cr, _fgS: "d3bl1302", _fgB: 1783845435687, size: 13, className: "text-red-400 flex-shrink-0", "data-fg-d3bl1302": ":0:node_modules/lucide-react:1436:126:111889:66:e:AlertTriangle::::::Ruk" }),
            /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1303", _fgB: 1783845435687, className: "text-red-400 text-xs", "data-fg-d3bl1303": ":0:/src/app/App.tsx:1436:192:111955:47:e:p:x", children: i })
          ] }),
          /* @__PURE__ */ h(d, { _fgT: "button", _fgS: "d3bl1305", _fgB: 1783845435687, type: "submit", disabled: s, className: "w-full py-3 rounded-xl text-sm font-semibold text-white transition-all flex items-center justify-center gap-2 disabled:opacity-70 hover:opacity-90", style: { background: t ? `linear-gradient(135deg, ${t.color}, ${t.color}cc)` : "linear-gradient(135deg, #2563EB, #1D4ED8)", boxShadow: t ? `0 4px 20px ${t.color}40` : "0 4px 20px #2563EB40" }, "data-fg-d3bl1305": ":0:/src/app/App.tsx:1437:13:112022:672:e:button:x", children: s ? /* @__PURE__ */ P(St, { children: [
            /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1308", _fgB: 1783845435687, className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin", "data-fg-d3bl1308": ":0:/src/app/App.tsx:1438:28:112498:93:e:div" }),
            "Signing in..."
          ] }) : /* @__PURE__ */ P(St, { children: [
            "Sign In",
            t ? ` as ${t.title}` : ""
          ] }) }),
          /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1313", _fgB: 1783845435687, className: "text-center text-xs text-slate-500", "data-fg-d3bl1313": ":0:/src/app/App.tsx:1440:13:112707:95:e:p:t", children: "Demo mode — enter any password to proceed" })
        ] })
      ] })
    ] })
  ] });
}
function zk({ auth: e, onLogout: t }) {
  const [r, n] = Z(e.role.landingScreen), [a, i] = Z(!1), [o, s] = Z(!1), [l, c] = Z(bk), [u, f] = Z(vk), [p, b] = Z(mk), [m, v] = Z(yk), [g, _] = Z(_k);
  function x(M) {
    e.role.allowedScreens.includes(M) && n(M);
  }
  function A(M) {
    return l.some((B) => B.reg.toLowerCase() === M.reg.toLowerCase()) ? "Registration number already exists." : (c((B) => [...B, { ...M, id: _i("V") }]), null);
  }
  function w(M) {
    b((B) => [...B, { ...M, id: _i("TR"), status: "Active" }]), c((B) => B.map((N) => N.id === M.vehicleId ? { ...N, status: "On Trip", driverId: M.driverId } : N)), f((B) => B.map((N) => N.id === M.driverId ? { ...N, status: "On Trip" } : N));
  }
  function y(M, B, N) {
    const j = p.find(($) => $.id === M);
    j && (b(($) => $.map((I) => I.id === M ? { ...I, status: "Completed" } : I)), c(($) => $.map((I) => I.id === j.vehicleId && I.status === "On Trip" ? { ...I, status: "Available", driverId: null, odometer: B } : I)), f(($) => $.map((I) => I.id === j.driverId && I.status === "On Trip" ? { ...I, status: "Available" } : I)), N > 0 && _(($) => [...$, { id: _i("FL"), vehicleReg: j.vehicleReg, driverName: j.driverName, liters: N, cost: je(N * 1.3), costNum: N * 1.3, station: "Logged on completion", date: Vt.toISOString().split("T")[0], odometer: B }]));
  }
  function S(M) {
    const B = p.find((N) => N.id === M);
    B && (b((N) => N.map((j) => j.id === M ? { ...j, status: "Cancelled" } : j)), c((N) => N.map((j) => j.id === B.vehicleId && j.status === "On Trip" ? { ...j, status: "Available", driverId: null } : j)), f((N) => N.map((j) => j.id === B.driverId && j.status === "On Trip" ? { ...j, status: "Available" } : j)));
  }
  function O(M) {
    v((B) => [...B, { ...M, id: _i("MO") }]), c((B) => B.map((N) => N.id === M.vehicleId ? { ...N, status: "In Shop", driverId: null } : N));
  }
  function T(M) {
    const B = m.find((N) => N.id === M);
    B && (v((N) => N.map((j) => j.id === M ? { ...j, status: "Completed", progress: 100 } : j)), c((N) => N.map((j) => j.id === B.vehicleId && j.status === "In Shop" ? { ...j, status: "Available" } : j)));
  }
  function C() {
    if (!e.role.allowedScreens.includes(r)) return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1315", _fgB: 1783845435687, className: "flex flex-col items-center justify-center h-64 text-center", "data-fg-d3bl1315": ":0:/src/app/App.tsx:1506:7:116464:417:e:div:etete", children: [
      /* @__PURE__ */ h(d, { _fgT: "div", _fgS: "d3bl1316", _fgB: 1783845435687, className: "w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-3", "data-fg-d3bl1316": ":0:/src/app/App.tsx:1507:9:116549:135:e:div:e", children: /* @__PURE__ */ h(d, { _fgT: Wd, _fgS: "d3bl1317", _fgB: 1783845435687, size: 20, className: "text-red-400", "data-fg-d3bl1317": ":0:node_modules/lucide-react:1507:95:116635:43:e:Lock::::::D0Cv" }) }),
      /* @__PURE__ */ h(d, { _fgT: "p", _fgS: "d3bl1318", _fgB: 1783845435687, className: "font-semibold", "data-fg-d3bl1318": ":0:/src/app/App.tsx:1508:9:116693:46:e:p:t", children: "Access Denied" }),
      /* @__PURE__ */ P(d, { _fgT: "p", _fgS: "d3bl1320", _fgB: 1783845435687, className: "text-sm text-muted-foreground mt-1", "data-fg-d3bl1320": ":0:/src/app/App.tsx:1509:9:116748:120:e:p:txt", children: [
        "Your role (",
        e.role.title,
        ") does not have access to this module."
      ] })
    ] });
    switch (r) {
      case "dashboard":
        return /* @__PURE__ */ h(d, { _fgT: Ok, _fgS: "d3bl1324", _fgB: 1783845435687, vehicles: l, drivers: u, trips: p, role: e.role, "data-fg-d3bl1324": ":0:/src/app/App.tsx:1513:32:116942:88:e:DashboardScreen::::::Bl6H" });
      case "vehicles":
        return /* @__PURE__ */ h(d, { _fgT: Pk, _fgS: "d3bl1325", _fgB: 1783845435687, vehicles: l, onAddVehicle: A, role: e.role, "data-fg-d3bl1325": ":0:/src/app/App.tsx:1514:31:117062:81:e:VehiclesScreen::::::xk4" });
      case "drivers":
        return /* @__PURE__ */ h(d, { _fgT: Ek, _fgS: "d3bl1326", _fgB: 1783845435687, drivers: u, role: e.role, "data-fg-d3bl1326": ":0:/src/app/App.tsx:1515:30:117174:52:e:DriversScreen::::::0tg" });
      case "trips":
        return /* @__PURE__ */ h(d, { _fgT: Ck, _fgS: "d3bl1327", _fgB: 1783845435687, vehicles: l, drivers: u, trips: p, onDispatch: w, onComplete: y, onCancel: S, "data-fg-d3bl1327": ":0:/src/app/App.tsx:1516:28:117255:141:e:TripsScreen::::::aGd" });
      case "maintenance":
        return /* @__PURE__ */ h(d, { _fgT: Nk, _fgS: "d3bl1328", _fgB: 1783845435687, maintenance: m, vehicles: l, onCreate: O, onClose: T, role: e.role, "data-fg-d3bl1328": ":0:/src/app/App.tsx:1517:34:117431:140:e:MaintenanceScreen::::::DTo6" });
      case "fuel":
        return /* @__PURE__ */ h(d, { _fgT: kk, _fgS: "d3bl1329", _fgB: 1783845435687, fuelLogs: g, "data-fg-d3bl1329": ":0:/src/app/App.tsx:1518:27:117599:34:e:FuelScreen::::::BKpV" });
      case "reports":
        return /* @__PURE__ */ h(d, { _fgT: Mk, _fgS: "d3bl1330", _fgB: 1783845435687, vehicles: l, trips: p, maintenance: m, fuelLogs: g, "data-fg-d3bl1330": ":0:/src/app/App.tsx:1519:30:117664:97:e:ReportsScreen::::::YCu" });
      case "safety":
        return /* @__PURE__ */ h(d, { _fgT: Ik, _fgS: "d3bl1331", _fgB: 1783845435687, drivers: u, vehicles: l, "data-fg-d3bl1331": ":0:/src/app/App.tsx:1520:29:117791:54:e:SafetyScreen::::::Bfsj" });
      case "settings":
        return /* @__PURE__ */ h(d, { _fgT: $k, _fgS: "d3bl1332", _fgB: 1783845435687, "data-fg-d3bl1332": ":0:/src/app/App.tsx:1521:31:117877:18:e:SettingsScreen::::::EGGk" });
    }
  }
  return /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1333", _fgB: 1783845435687, _fgD: !0, className: "flex h-screen bg-background overflow-hidden", style: { fontFamily: "'Inter', system-ui, sans-serif" }, "data-fg-d3bl1333": ":0:/src/app/App.tsx:1526:5:117923:764:e:div:etetete:1", children: [
    /* @__PURE__ */ h(d, { _fgT: Dk, _fgS: "d3bl1334", _fgB: 1783845435687, active: r, setActive: x, role: e.role, collapsed: a, setCollapsed: i, "data-fg-d3bl1334": ":0:/src/app/App.tsx:1527:7:118048:120:e:Sidebar::::::CMJN" }),
    /* @__PURE__ */ h(d, { _fgT: qk, _fgS: "d3bl1335", _fgB: 1783845435687, active: r, setActive: x, role: e.role, open: o, setOpen: s, "data-fg-d3bl1335": ":0:/src/app/App.tsx:1528:7:118175:132:e:MobileSidebar::::::CKhD" }),
    /* @__PURE__ */ P(d, { _fgT: "div", _fgS: "d3bl1336", _fgB: 1783845435687, className: "flex-1 flex flex-col min-w-0 overflow-hidden", "data-fg-d3bl1336": ":0:/src/app/App.tsx:1529:7:118314:283:e:div:ete", children: [
      /* @__PURE__ */ h(d, { _fgT: Rk, _fgS: "d3bl1337", _fgB: 1783845435687, active: r, role: e.role, onLogout: t, setSidebarOpen: s, "data-fg-d3bl1337": ":0:/src/app/App.tsx:1530:9:118385:101:e:Topbar::::::CyfF" }),
      /* @__PURE__ */ h(d, { _fgT: "main", _fgS: "d3bl1338", _fgB: 1783845435687, className: "flex-1 overflow-y-auto p-4 sm:p-6 pb-20 md:pb-6", "data-fg-d3bl1338": ":0:/src/app/App.tsx:1531:9:118495:89:e:main:x", children: C() })
    ] }),
    /* @__PURE__ */ h(d, { _fgT: Lk, _fgS: "d3bl1340", _fgB: 1783845435687, active: r, setActive: x, role: e.role, "data-fg-d3bl1340": ":0:/src/app/App.tsx:1533:7:118604:72:e:MobileNav::::::9dm" })
  ] });
}
function Kk() {
  const [e, t] = Z(null);
  return To(() => {
    document.documentElement.style.fontFamily = "'Inter', system-ui, sans-serif";
  }, []), e ? /* @__PURE__ */ h(d, { _fgT: zk, _fgS: "d3bl1342", _fgB: 1783845435687, _fgD: !0, auth: e, onLogout: () => t(null), "data-fg-d3bl1342": ":0:/src/app/App.tsx:1543:10:119040:63:e:AuthenticatedApp::1::::CbB5" }) : /* @__PURE__ */ h(d, { _fgT: Fk, _fgS: "d3bl1341", _fgB: 1783845435687, onLogin: t, "data-fg-d3bl1341": ":0:/src/app/App.tsx:1542:21:118996:33:e:LoginScreen::::::Dq3S" });
}
const Wk = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Kk
}, Symbol.toStringTag, { value: "Module" }));
export {
  Uk as Code0_8
};
