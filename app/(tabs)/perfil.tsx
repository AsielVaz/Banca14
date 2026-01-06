import { useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  TextInput,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from "@/hooks/use-color-scheme";

/* ===================== SCREEN ===================== */

export default function PerfilScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  /* ===== Avatar ===== */
  const [avatar, setAvatar] = useState(
    "https://i.pravatar.cc/300"
  );
  const [nuevoAvatar, setNuevoAvatar] = useState<string | null>(null);

  /* ===== Password ===== */
  const [mostrarPass, setMostrarPass] = useState(false);
  const [pass1, setPass1] = useState("");
  const [pass2, setPass2] = useState("");

  /* ===== Imagen ===== */
  const [mostrarImagen, setMostrarImagen] = useState(false);

  const passwordsIguales =
    pass1.length > 0 && pass1 === pass2;

  /* ===================== ANIMACIONES ===================== */

  const passButtonAnim = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withTiming(mostrarPass ? -20 : 0, {
          duration: 300,
        }),
      },
    ],
  }));

  const passFormAnim = useAnimatedStyle(() => ({
    height: withTiming(mostrarPass ? 160 : 0, { duration: 300 }),
    opacity: withTiming(mostrarPass ? 1 : 0, { duration: 300 }),
  }));

  const imgButtonAnim = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withTiming(mostrarImagen ? -20 : 0, {
          duration: 300,
        }),
      },
    ],
  }));

  const imgFormAnim = useAnimatedStyle(() => ({
    height: withTiming(mostrarImagen ? 140 : 0, {
      duration: 300,
    }),
    opacity: withTiming(mostrarImagen ? 1 : 0, {
      duration: 300,
    }),
  }));

  /* ===================== IMAGE PICKER ===================== */

  async function seleccionarImagen() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setNuevoAvatar(result.assets[0].uri);
    }
  }

  function guardarImagen() {
    if (nuevoAvatar) {
      setAvatar(nuevoAvatar);
    }
    setNuevoAvatar(null);
    setMostrarImagen(false);
  }

  return (
    <ThemedView style={styles.container}>

      {/* PERFIL */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: nuevoAvatar ?? avatar }}
          style={styles.avatar}
        />

        <ThemedText type="title">
          Ejemplo Usuario
        </ThemedText>

        <ThemedText style={styles.balance}>
          Saldo disponible: $18,500.00
        </ThemedText>
      </View>

      {/* ACCIONES */}
      <View style={styles.actions}>

        {/* ===== CAMBIAR CONTRASEÑA ===== */}
        <Animated.View style={passButtonAnim}>
          <Pressable
            onPress={() => {
              setMostrarPass(v => !v);
              setMostrarImagen(false);
            }}
            style={[
              styles.button,
              { backgroundColor: isDark ? "#020617" : "#e5edff" },
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={isDark ? "#e5e7eb" : "#1e40af"}
            />
            <ThemedText style={styles.buttonText}>
              Cambiar contraseña
            </ThemedText>
          </Pressable>
        </Animated.View>

        <Animated.View
          style={[styles.formContainer, passFormAnim]}
        >
          <TextInput
            placeholder="Nueva contraseña"
            secureTextEntry
            value={pass1}
            onChangeText={setPass1}
            placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
            style={[
              styles.input,
              {
                backgroundColor: isDark ? "#020617" : "#f1f5f9",
                color: isDark ? "#e5e7eb" : "#0f172a",
              },
            ]}
          />

          <TextInput
            placeholder="Confirmar contraseña"
            secureTextEntry
            value={pass2}
            onChangeText={setPass2}
            placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
            style={[
              styles.input,
              {
                backgroundColor: isDark ? "#020617" : "#f1f5f9",
                color: isDark ? "#e5e7eb" : "#0f172a",
              },
            ]}
          />

          <Pressable
            disabled={!passwordsIguales}
            style={[
              styles.submit,
              {
                backgroundColor: passwordsIguales
                  ? "#2563eb"
                  : "#94a3b8",
              },
            ]}
          >
            <ThemedText style={styles.submitText}>
              Enviar
            </ThemedText>
          </Pressable>
        </Animated.View>

        {/* ===== CAMBIAR IMAGEN ===== */}
        <Animated.View style={imgButtonAnim}>
          <Pressable
            onPress={() => {
              setMostrarImagen(v => !v);
              setMostrarPass(false);
            }}
            style={[
              styles.button,
              { backgroundColor: isDark ? "#020617" : "#e5edff" },
            ]}
          >
            <Ionicons
              name="image-outline"
              size={20}
              color={isDark ? "#e5e7eb" : "#1e40af"}
            />
            <ThemedText style={styles.buttonText}>
              Cambiar imagen de perfil
            </ThemedText>
          </Pressable>
        </Animated.View>

        <Animated.View
          style={[styles.formContainer, imgFormAnim]}
        >
          <Pressable
            onPress={seleccionarImagen}
            style={[
              styles.button,
              { backgroundColor: isDark ? "#020617" : "#f1f5f9" },
            ]}
          >
            <Ionicons
              name="images-outline"
              size={20}
              color={isDark ? "#e5e7eb" : "#1e40af"}
            />
            <ThemedText>
              Seleccionar imagen
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={guardarImagen}
            disabled={!nuevoAvatar}
            style={[
              styles.submit,
              {
                backgroundColor: nuevoAvatar
                  ? "#2563eb"
                  : "#94a3b8",
              },
            ]}
          >
            <ThemedText style={styles.submitText}>
              Guardar
            </ThemedText>
          </Pressable>
        </Animated.View>

      </View>
    </ThemedView>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  profileSection: {
    alignItems: "center",
    marginTop: 40,
    gap: 8,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },

  balance: {
    fontSize: 14,
    opacity: 0.7,
  },

  actions: {
    marginTop: 40,
    gap: 14,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 14,
    borderRadius: 14,
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "500",
  },

  formContainer: {
    overflow: "hidden",
    gap: 10,
  },

  input: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 14,
  },

  submit: {
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  submitText: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
