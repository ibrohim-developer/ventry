import React from "react";

interface IcOpts { size?: number; sw?: number; color?: string }

export function ic(name: string, o: IcOpts = {}): React.ReactElement {
  const E = React.createElement;
  const size = o.size || 20;
  const sw = o.sw || 1.7;
  const col = o.color || "currentColor";
  let k = 0;
  const svg = (kids: React.ReactNode[], fill?: string) =>
    E("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: fill || "none", stroke: fill ? "none" : col, strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" }, kids);
  const p = (d: string) => E("path", { d, key: "p" + k++ });
  const c = (cx: number, cy: number, r: number) => E("circle", { cx, cy, r, key: "c" + k++ });
  const l = (x1: number, y1: number, x2: number, y2: number) => E("line", { x1, y1, x2, y2, key: "l" + k++ });
  const rc = (x: number, y: number, w: number, h: number, rx: number) => E("rect", { x, y, width: w, height: h, rx, key: "r" + k++ });
  switch (name) {
    case "mail": return svg([rc(2, 4, 20, 16, 2), p("m22 6-10 7L2 6")]);
    case "phone": return svg([p("M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z")]);
    case "calendar": return svg([rc(3, 4, 18, 18, 2), l(16, 2, 16, 6), l(8, 2, 8, 6), l(3, 10, 21, 10)]);
    case "clock": return svg([c(12, 12, 10), p("M12 6v6l4 2")]);
    case "users": return svg([p("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"), c(9, 7, 4), p("M22 21v-2a4 4 0 0 0-3-3.9"), p("M16 3.1a4 4 0 0 1 0 7.8")]);
    case "pin": return svg([p("M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"), c(12, 10, 3)]);
    case "target": return svg([c(12, 12, 10), c(12, 12, 6), c(12, 12, 2)]);
    case "building": return svg([rc(4, 2, 16, 20, 2), l(9, 7, 9, 7), l(15, 7, 15, 7), l(9, 11, 9, 11), l(15, 11, 15, 11), l(9, 15, 9, 15), l(15, 15, 15, 15), l(10, 22, 14, 22)]);
    case "check": return svg([p("M20 6 9 17l-5-5")]);
    case "star": return svg([p("M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.8 5.9 21.4l1.4-6.8L2.2 9.9l6.9-.8z")], col);
    case "edit": return svg([p("M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"), p("M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z")]);
    case "lock": return svg([rc(3, 11, 18, 11, 2), p("M7 11V7a5 5 0 0 1 10 0v4")]);
    case "info": return svg([c(12, 12, 10), l(12, 16, 12, 12), l(12, 8, 12, 8)]);
    case "chev-down": return svg([p("m6 9 6 6 6-6")]);
    case "chev-left": return svg([p("m15 18-6-6 6-6")]);
    case "chev-right": return svg([p("m9 18 6-6-6-6")]);
    case "sparkles": return svg([p("M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z")]);
    case "sun": return svg([c(12, 12, 4), l(12, 2, 12, 4), l(12, 20, 12, 22), l(4.9, 4.9, 6.3, 6.3), l(17.7, 17.7, 19.1, 19.1), l(2, 12, 4, 12), l(20, 12, 22, 12), l(6.3, 17.7, 4.9, 19.1), l(19.1, 4.9, 17.7, 6.3)]);
    case "heart": return svg([p("M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z")]);
    case "cake": return svg([p("M4 21h16"), p("M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7"), l(8, 12, 8, 8), l(12, 12, 12, 8), l(16, 12, 16, 8), p("M5 16h14")]);
    case "bell": return svg([p("M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"), p("M13.7 21a2 2 0 0 1-3.4 0")]);
    case "presentation": return svg([p("M2 3h20"), p("M3 3v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3"), p("M12 16v5"), p("M8 21l4-3 4 3")]);
    case "briefcase": return svg([p("M4 7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"), p("M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"), l(2, 13, 22, 13)]);
    case "glass": return svg([p("M8 22h8"), l(12, 11, 12, 22), p("M5 3h14l-2 8H7z")]);
    case "award": return svg([c(12, 8, 6), p("M8.2 13.9 7 22l5-3 5 3-1.2-8.1")]);
    case "shield": return svg([p("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"), p("m9 12 2 2 4-4")]);
    case "plov": return svg([p("M3 16.5a9 2.5 0 0 0 18 0a9 2.5 0 0 0-18 0"), p("M6.5 15.7c0-4 2.2-6.7 5.5-6.7s5.5 2.7 5.5 6.7"), p("M9.5 5.5c.5 .6 .5 1.1 0 1.7"), p("M12 4.6c.5 .6 .5 1.1 0 1.7"), p("M14.5 5.5c.5 .6 .5 1.1 0 1.7")]);
    default: return svg([c(12, 12, 9)]);
  }
}

export function seatIcon(id: string): React.ReactElement {
  const E = React.createElement;
  let k = 0;
  const svg = (kids: React.ReactNode[]) => E("svg", { width: 30, height: 22, viewBox: "0 0 48 30", fill: "none", stroke: "#1B2A41", strokeWidth: 1.5 }, kids);
  const c = (cx: number, cy: number, r: number, fill?: string) => E("circle", { cx, cy, r, fill: fill || "none", stroke: fill ? "none" : "#1B2A41", key: "c" + k++ });
  const rc = (x: number, y: number, w: number, h: number, rx?: number) => E("rect", { x, y, width: w, height: h, rx: rx || 1, key: "r" + k++ });
  const dot = (cx: number, cy: number) => c(cx, cy, 1.6, "#1B2A41");
  switch (id) {
    case "gala": return svg([c(15, 15, 5), c(33, 15, 5), dot(15, 8), dot(22, 15), dot(15, 22), dot(8, 15), dot(33, 8), dot(40, 15), dot(33, 22), dot(26, 15)]);
    case "misch": return svg([rc(8, 11, 12, 8, 2), c(34, 15, 4), dot(13, 7), dot(13, 23), dot(34, 8), dot(40, 15), dot(34, 22)]);
    case "parlament": return svg([rc(8, 8, 32, 2.4, 1), rc(8, 14, 32, 2.4, 1), rc(8, 20, 32, 2.4, 1)]);
    case "reihen": return svg([dot(12, 8), dot(20, 8), dot(28, 8), dot(36, 8), dot(12, 15), dot(20, 15), dot(28, 15), dot(36, 15), dot(12, 22), dot(20, 22), dot(28, 22), dot(36, 22)]);
    case "steh": return svg([dot(12, 9), dot(22, 14), dot(16, 20), dot(30, 8), dot(36, 16), dot(28, 22), dot(40, 22)]);
    case "stuhlkreis": return svg([dot(24, 7), dot(33, 11), dot(36, 18), dot(30, 23), dot(18, 23), dot(12, 18), dot(15, 11)]);
    case "tafel": return svg([rc(14, 11, 20, 8, 2), dot(18, 7), dot(24, 7), dot(30, 7), dot(18, 23), dot(24, 23), dot(30, 23)]);
    case "uform": return svg([E("path", { d: "M14 8v14M14 22h20M34 8v14", stroke: "#1B2A41", strokeWidth: 2, fill: "none", key: "u" })]);
    default: return svg([c(24, 15, 5)]);
  }
}
