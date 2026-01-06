import { useMemo, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Pressable,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from "@/hooks/use-color-scheme";

/* ===================== DATA DE EJEMPLO ===================== */

const MOVIMIENTOS = Array.from({ length: 15 }).map((_, i) => ({
  id: `mov-${i + 1}`,
  tipo: "Retiro",
  monto: 500 + i * 150,
  fecha: `2024-09-${(i % 30) + 1}`,
  hora: "14:32",
  referencia: `RET-${100000 + i}`,
  cuenta: "**** **** **** 4312",
  estatus: i % 3 === 0 ? "Pendiente" : "Completado",
  descripcion: "Retiro de efectivo en cajero automático",
}));

/* ===================== SCREEN ===================== */

export default function HistorialScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [busqueda, setBusqueda] = useState("");
  const [abierto, setAbierto] = useState<string | null>(null);

  const dataFiltrada = useMemo(() => {
    if (!busqueda) return MOVIMIENTOS;
    return MOVIMIENTOS.filter(m =>
      m.referencia.toLowerCase().includes(busqueda.toLowerCase()) ||
      m.tipo.toLowerCase().includes(busqueda.toLowerCase())
    );
  }, [busqueda]);

  return (
    <ThemedView style={styles.container}>

      {/* BUSCADOR */}
      <View
        style={[
          styles.searchBox,
          { backgroundColor: isDark ? "#020617" : "#f1f5f9" },
        ]}
      >
        <Ionicons
          name="search"
          size={18}
          color={isDark ? "#94a3b8" : "#64748b"}
        />
        <TextInput
          placeholder="Buscar movimiento..."
          placeholderTextColor={isDark ? "#64748b" : "#94a3b8"}
          value={busqueda}
          onChangeText={setBusqueda}
          style={[
            styles.searchInput,
            { color: isDark ? "#e5e7eb" : "#0f172a" },
          ]}
        />
      </View>

      {/* LISTA */}
      <FlatList
        data={dataFiltrada}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => {
          const expanded = abierto === item.id;

          return (
            <Pressable
              style={[
                styles.card,
                { backgroundColor: isDark ? "#020617" : "#ffffff" },
              ]}
              onPress={() =>
                setAbierto(expanded ? null : item.id)
              }
            >
              {/* HEADER */}
              <View style={styles.row}>
                <View style={styles.left}>
                  <View
                    style={[
                      styles.icon,
                      { backgroundColor: isDark ? "#1e293b" : "#e5edff" },
                    ]}
                  >
                    <Ionicons
                      name="arrow-down"
                      size={16}
                      color={isDark ? "#e5e7eb" : "#1e40af"}
                    />
                  </View>

                  <View>
                    <ThemedText type="defaultSemiBold">
                      {item.tipo}
                    </ThemedText>
                    <ThemedText style={styles.subtitle}>
                      {item.fecha} · {item.hora}
                    </ThemedText>
                  </View>
                </View>

                <ThemedText style={styles.amount}>
                  -${item.monto.toLocaleString("es-MX")}
                </ThemedText>
              </View>

              {/* DETALLE */}
              {expanded && (
                <View
                  style={[
                    styles.detail,
                    {
                      borderTopColor: isDark
                        ? "#1e293b"
                        : "#e5e7eb",
                    },
                  ]}
                >
                  <DetailRow label="Referencia" value={item.referencia} />
                  <DetailRow label="Cuenta" value={item.cuenta} />
                  <DetailRow label="Estatus" value={item.estatus} />
                  <DetailRow
                    label="Descripción"
                    value={item.descripcion}
                  />
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </ThemedView>
  );
}

/* ===================== COMPONENTS ===================== */

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.detailRow}>
      <ThemedText style={styles.detailLabel}>{label}</ThemedText>
      <ThemedText style={styles.detailValue}>{value}</ThemedText>
    </View>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
  },

  card: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  icon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },

  subtitle: {
    fontSize: 12,
    opacity: 0.6,
  },

  amount: {
    fontWeight: "600",
    color: "#dc2626",
  },

  detail: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    gap: 6,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  detailLabel: {
    fontSize: 12,
    opacity: 0.6,
  },

  detailValue: {
    fontSize: 12,
    fontWeight: "500",
  },
});
