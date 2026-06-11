import { Dimensions } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from "react-native-svg";

const { width, height } = Dimensions.get("window");

const C = {
  bg: "#FDF6EC",
  sand: "#F5E6C8",
  dusk: "#E8C98A",
  teal: "#1B4B5A",
  tealLight: "#2E7A8F",
  amber: "#E8883A",
  amberLight: "#F5A55C",
  ivory: "#FDFAF4",
  textDark: "#1A2E35",
  textMid: "#4A6572",
  white: "#FFFFFF",
  star: "#FFD97D",
  dot1: "#E8883A",
  dot2: "#C0D8DF",
  dot3: "#C0D8DF",
  dot4: "#C0D8DF",
};

// ── Animated Mosque SVG Illustration ───────────────────────────────
export  function MosqueIllustration() {
  const illustrationW = width;
  const illustrationH = height * 0.56;
  const cx = illustrationW / 2;

  return (
    <Svg
      width={illustrationW}
      height={illustrationH}
      viewBox={`0 0 ${illustrationW} ${illustrationH}`}
    >
      <Defs>
        {/* Sky gradient */}
        <LinearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FDEAC0" />
          <Stop offset="100%" stopColor="#F5C97A" />
        </LinearGradient>
        {/* Dune gradient */}
        <LinearGradient id="duneGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#E8B86D" />
          <Stop offset="100%" stopColor="#C88B40" />
        </LinearGradient>
        {/* Book glow */}
        <RadialGradient
          id="glowGrad"
          cx="50%"
          cy="60%"
          rx="38%"
          ry="28%"
          fx="50%"
          fy="60%"
        >
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <Stop offset="40%" stopColor="#A8D8E8" stopOpacity="0.5" />
          <Stop offset="100%" stopColor="#A8D8E8" stopOpacity="0" />
        </RadialGradient>
        {/* Mosque body gradient */}
        <LinearGradient id="mosqueGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#2E8FA8" />
          <Stop offset="100%" stopColor="#1B5E70" />
        </LinearGradient>
      </Defs>

      {/* Sky */}
      <Rect width={illustrationW} height={illustrationH} fill="url(#skyGrad)" />

      {/* Stars */}
      {[
        [cx - 90, 28],
        [cx + 60, 18],
        [cx - 30, 50],
        [cx + 110, 55],
        [cx - 140, 60],
        [cx + 155, 35],
        [cx - 60, 15],
      ].map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r={2.2} fill={C.star} opacity={0.85} />
      ))}

      {/* Crescent moon */}
      <Circle cx={cx + 110} cy={38} r={22} fill="#FFD97D" opacity={0.95} />
      <Circle cx={cx + 120} cy={30} r={17} fill="#FDEAC0" />

      {/* Far dune */}
      <Path
        d={`M0 ${illustrationH * 0.72} Q${cx * 0.5} ${illustrationH * 0.55} ${cx} ${illustrationH * 0.65} Q${cx * 1.5} ${illustrationH * 0.75} ${illustrationW} ${illustrationH * 0.68} L${illustrationW} ${illustrationH} L0 ${illustrationH} Z`}
        fill="#D9A85B"
        opacity={0.5}
      />

      {/* Foreground dune */}
      <Path
        d={`M0 ${illustrationH * 0.82} Q${cx * 0.6} ${illustrationH * 0.68} ${cx} ${illustrationH * 0.78} Q${cx * 1.4} ${illustrationH * 0.88} ${illustrationW} ${illustrationH * 0.8} L${illustrationW} ${illustrationH} L0 ${illustrationH} Z`}
        fill="url(#duneGrad)"
      />

      {/* Glow behind book */}
      <Ellipse
        cx={cx}
        cy={illustrationH * 0.62}
        rx={illustrationW * 0.38}
        ry={illustrationH * 0.25}
        fill="url(#glowGrad)"
      />

      {/* ── Open Book ── */}
      {/* Book spine shadow */}
      <Ellipse
        cx={cx}
        cy={illustrationH * 0.695}
        rx={illustrationW * 0.27}
        ry={8}
        fill="#8B5E28"
        opacity={0.25}
      />
      {/* Left page */}
      <Path
        d={`M${cx - illustrationW * 0.27} ${illustrationH * 0.685}
           Q${cx - illustrationW * 0.14} ${illustrationH * 0.635}
             ${cx - 6} ${illustrationH * 0.655}
           L${cx - 6} ${illustrationH * 0.69}
           Q${cx - illustrationW * 0.14} ${illustrationH * 0.67}
             ${cx - illustrationW * 0.27} ${illustrationH * 0.72} Z`}
        fill="#FFF8EE"
      />
      {/* Right page */}
      <Path
        d={`M${cx + illustrationW * 0.27} ${illustrationH * 0.685}
           Q${cx + illustrationW * 0.14} ${illustrationH * 0.635}
             ${cx + 6} ${illustrationH * 0.655}
           L${cx + 6} ${illustrationH * 0.69}
           Q${cx + illustrationW * 0.14} ${illustrationH * 0.67}
             ${cx + illustrationW * 0.27} ${illustrationH * 0.72} Z`}
        fill="#F5EDD8"
      />
      {/* Book cover bottom */}
      <Path
        d={`M${cx - illustrationW * 0.285} ${illustrationH * 0.718}
           L${cx - illustrationW * 0.27} ${illustrationH * 0.685}
           L${cx + illustrationW * 0.27} ${illustrationH * 0.685}
           L${cx + illustrationW * 0.285} ${illustrationH * 0.718}
           Q${cx} ${illustrationH * 0.73} ${cx - illustrationW * 0.285} ${illustrationH * 0.718} Z`}
        fill="#7A4F1E"
      />
      {/* Book ribbon */}
      <Path
        d={`M${cx - 4} ${illustrationH * 0.72} L${cx + 4} ${illustrationH * 0.72} L${cx + 6} ${illustrationH * 0.78} L${cx} ${illustrationH * 0.765} L${cx - 6} ${illustrationH * 0.78} Z`}
        fill="#E8883A"
      />

      {/* ── Mosque rising from book ── */}
      {/* Main dome */}
      <Ellipse
        cx={cx}
        cy={illustrationH * 0.44}
        rx={44}
        ry={40}
        fill="url(#mosqueGrad)"
      />
      {/* Dome crescent finial */}
      <Circle cx={cx} cy={illustrationH * 0.41} r={5} fill={C.star} />

      {/* Central body */}
      <Rect
        x={cx - 36}
        y={illustrationH * 0.47}
        width={72}
        height={illustrationH * 0.18}
        rx={2}
        fill="#1B5E70"
      />

      {/* Arched entrance */}
      <Path
        d={`M${cx - 14} ${illustrationH * 0.65} L${cx - 14} ${illustrationH * 0.525} Q${cx} ${illustrationH * 0.5} ${cx + 14} ${illustrationH * 0.525} L${cx + 14} ${illustrationH * 0.65} Z`}
        fill="#0D3540"
      />

      {/* Left minaret */}
      <Rect
        x={cx - 62}
        y={illustrationH * 0.49}
        width={14}
        height={illustrationH * 0.16}
        rx={2}
        fill="#1E6B80"
      />
      <Path
        d={`M${cx - 68} ${illustrationH * 0.49} L${cx - 55} ${illustrationH * 0.49} L${cx - 61.5} ${illustrationH * 0.46} Z`}
        fill="#2E8FA8"
      />
      <Circle cx={cx - 61.5} cy={illustrationH * 0.458} r={3} fill={C.star} />

      {/* Right minaret */}
      <Rect
        x={cx + 48}
        y={illustrationH * 0.49}
        width={14}
        height={illustrationH * 0.16}
        rx={2}
        fill="#1E6B80"
      />
      <Path
        d={`M${cx + 42} ${illustrationH * 0.49} L${cx + 55} ${illustrationH * 0.49} L${cx + 48.5} ${illustrationH * 0.46} Z`}
        fill="#2E8FA8"
      />
      <Circle cx={cx + 48.5} cy={illustrationH * 0.458} r={3} fill={C.star} />

      {/* Side small domes */}
      <Ellipse
        cx={cx - 28}
        cy={illustrationH * 0.47}
        rx={14}
        ry={12}
        fill="#2580A0"
      />
      <Ellipse
        cx={cx + 28}
        cy={illustrationH * 0.47}
        rx={14}
        ry={12}
        fill="#2580A0"
      />

      {/* ── Floating elements ── */}
      {/* Scroll / page top-left */}
      <G transform={`translate(${cx - 130}, 85) rotate(-18)`}>
        <Rect width={46} height={56} rx={4} fill="#FFFBF2" />
        <Rect x={6} y={10} width={34} height={3} rx={1} fill="#C4A97D" />
        <Rect x={6} y={18} width={28} height={2.5} rx={1} fill="#C4A97D" />
        <Rect x={6} y={25} width={32} height={2.5} rx={1} fill="#C4A97D" />
        <Rect x={6} y={32} width={20} height={2.5} rx={1} fill="#C4A97D" />
      </G>

      {/* Map top-right */}
      <G transform={`translate(${cx + 72}, 78) rotate(14)`}>
        <Rect width={50} height={40} rx={4} fill="#C8E6C9" />
        <Path
          d="M8 20 L20 10 L32 18 L42 8"
          stroke="#4CAF50"
          strokeWidth={2}
          fill="none"
        />
        <Circle cx={20} cy={10} r={4} fill="#E53935" />
      </G>

      {/* Left bird */}
      <G transform={`translate(${cx - 155}, 110)`}>
        <Path d="M0 0 Q8 -8 16 0 Q8 4 0 0Z" fill="#1B4B5A" />
      </G>

      {/* Right bird */}
      <G transform={`translate(${cx + 118}, 95)`}>
        <Path d="M0 0 Q8 -8 16 0 Q8 4 0 0Z" fill="#1B4B5A" />
      </G>

      {/* Palm tree left */}
      <G transform={`translate(${cx - 100}, ${illustrationH * 0.38})`}>
        {/* Trunk */}
        <Path
          d="M6 0 Q4 30 2 65"
          stroke="#8B5E28"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
        {/* Fronds */}
        <Path
          d="M4 2 Q-20 -18 -30 -5"
          stroke="#2E7D32"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M4 2 Q-10 -28 0 -38"
          stroke="#388E3C"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M4 2 Q18 -22 28 -10"
          stroke="#2E7D32"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M4 2 Q14 -5 26 5"
          stroke="#43A047"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      </G>

      {/* Palm tree right */}
      <G transform={`translate(${cx + 80}, ${illustrationH * 0.36})`}>
        <Path
          d="M6 0 Q8 32 10 68"
          stroke="#8B5E28"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M8 2 Q30 -20 42 -8"
          stroke="#2E7D32"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M8 2 Q18 -28 10 -40"
          stroke="#388E3C"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M8 2 Q-10 -20 -18 -8"
          stroke="#2E7D32"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
        <Path
          d="M8 2 Q-8 -4 -20 6"
          stroke="#43A047"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
        />
      </G>

      {/* Camel silhouette */}
      <G
        transform={`translate(${cx - illustrationW * 0.37}, ${illustrationH * 0.72}) scale(0.85)`}
      >
        <Path
          d="M0 42 L6 40 L10 28 Q14 22 18 24 Q20 16 26 18 L28 28 L34 26 Q38 24 40 30 L40 42 Z"
          fill="#C8892A"
        />
        {/* Hump */}
        <Path
          d="M16 18 Q22 6 28 18"
          fill="none"
          stroke="#C8892A"
          strokeWidth={8}
          strokeLinecap="round"
        />
        {/* Head & neck */}
        <Path
          d="M40 30 Q50 26 52 18 L56 14 Q58 10 56 8 L50 10 Q48 6 46 10 L44 18 Q42 24 40 28"
          fill="#C8892A"
        />
        {/* Legs */}
        <Rect x={4} y={40} width={5} height={16} rx={2} fill="#B87820" />
        <Rect x={14} y={38} width={5} height={18} rx={2} fill="#B87820" />
        <Rect x={22} y={38} width={5} height={18} rx={2} fill="#B87820" />
        <Rect x={32} y={40} width={5} height={16} rx={2} fill="#B87820" />
      </G>

      {/* Sparkles near mosque */}
      {[
        [cx - 50, illustrationH * 0.38],
        [cx + 55, illustrationH * 0.4],
        [cx - 20, illustrationH * 0.32],
        [cx + 80, illustrationH * 0.52],
      ].map(([x, y], i) => (
        <G key={i} transform={`translate(${x}, ${y})`}>
          <Path
            d="M0 -5 L1 -1 L5 0 L1 1 L0 5 L-1 1 L-5 0 L-1 -1 Z"
            fill={C.star}
            opacity={0.8}
          />
        </G>
      ))}

      {/* Light rays from book */}
      {[-40, -20, 0, 20, 40].map((angle, i) => (
        <Path
          key={i}
          d={`M${cx} ${illustrationH * 0.655} L${cx + Math.sin((angle * Math.PI) / 180) * 80} ${illustrationH * 0.655 - Math.cos((angle * Math.PI) / 180) * 90}`}
          stroke="#FFFFFF"
          strokeWidth={1.5}
          opacity={0.22}
          strokeLinecap="round"
        />
      ))}
    </Svg>
  );
}
