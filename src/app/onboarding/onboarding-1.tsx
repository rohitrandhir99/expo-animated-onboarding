import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

// ── Palette ──────────────────────────────────────────────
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

// ── Pagination Dots ───────────────────────────────────────
function PaginationDots({ active = 0, total = 3 }) {
  return (
    <View style={styles.dotsRow}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === active ? styles.dotActive : styles.dotInactive,
          ]}
        />
      ))}
    </View>
  );
}

export default function OnboardingScreen1() {
  const router = useRouter();

  // Entrance animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();

    // Subtle floating loop on illustration
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,
          duration: 2400,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2400,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(buttonScale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(buttonScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.bg} />

      <View style={styles.container}>
        {/* ── Illustration half ── */}
        <Animated.View
          style={[
            styles.illustrationWrap,
            { transform: [{ translateY: floatAnim }] },
          ]}
        >
          {/* <MosqueIllustration /> */}

          <Image
            source={require("@/assets/images/img1.jpg")}
            contentFit="cover"
            transition={1000}
            style={styles.image}
          />

          {/* Skip button */}

          {/* <TouchableOpacity
            style={styles.skipBtn}
            onPress={() => router.push("/")}
            activeOpacity={0.7}
          >
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity> */}
        </Animated.View>

        {/* ── Content card ── */}
        <Animated.View
          style={[
            styles.card,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          {/* Tag pill */}
          <View style={styles.tagPill}>
            <Text style={styles.tagText}>✦ For Kids</Text>
          </View>

          <Text style={styles.headline}>
            Discover Stories{"\n"}from Arabic{"\n"}History
          </Text>

          <Text style={styles.body}>
            Listen to beautifully narrated audio stories of Alladin and heroes
            of Arabian Nights — crafted {"\n"} just for curious young minds.
          </Text>

          <View style={{ alignItems: "center" }}>
            <PaginationDots active={0} total={3} />
          </View>

          {/* CTA */}
          <TouchableOpacity
            activeOpacity={1}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => router.push("/onboarding/onboarding-2")}
          >
            <Animated.View
              style={[styles.ctaBtn, { transform: [{ scale: buttonScale }] }]}
            >
              <Text style={styles.ctaText}>Continue</Text>
              <Text style={styles.ctaArrow}>→</Text>
            </Animated.View>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
  },
  container: {
    flex: 1,
    backgroundColor: C.bg,
  },

  // Illustration
  illustrationWrap: {
    width: "100%",
    height: height * 0.56,
    overflow: "hidden",
  },
  image: {
    height: "100%",
    width: "100%",
  },
  skipBtn: {
    position: "absolute",
    top: 14,
    right: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: "rgba(255,255,255,0.55)",
    borderRadius: 20,
  },
  skipText: {
    fontSize: 14,
    fontWeight: "600",
    color: C.teal,
    letterSpacing: 0.3,
  },

  // Card
  card: {
    flex: 1,
    backgroundColor: C.ivory,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -24,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
  },

  // Tag
  tagPill: {
    alignSelf: "flex-start",
    backgroundColor: "#FEF0DE",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#F5C97A",
  },
  tagText: {
    fontSize: 12,
    fontWeight: "700",
    color: C.amber,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  // Headline
  headline: {
    fontSize: 30,
    fontWeight: "800",
    color: C.textDark,
    lineHeight: 36,
    letterSpacing: -0.5,
    marginBottom: 12,
  },

  // Body
  body: {
    fontSize: 14.5,
    color: C.textMid,
    lineHeight: 22,
    letterSpacing: 0.1,
    marginBottom: 20,
  },

  // Dots
  dotsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
    gap: 7,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 28,
    backgroundColor: C.amber,
  },
  dotInactive: {
    width: 8,
    backgroundColor: "#DDD4C2",
  },

  // CTA
  ctaBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: C.amber,
    borderRadius: 18,
    paddingVertical: 17,
    shadowColor: C.amber,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 14,
    elevation: 8,
    gap: 8,
  },
  ctaText: {
    color: C.white,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  ctaArrow: {
    color: C.white,
    fontSize: 18,
    fontWeight: "700",
  },
});
