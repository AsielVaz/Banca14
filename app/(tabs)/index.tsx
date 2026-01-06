import { StyleSheet, View, Pressable } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Link } from "expo-router";

/* ===================== SCREEN ===================== */

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <ThemedView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100" }}
            style={styles.avatar}
          />
          <View>
            <ThemedText type="defaultSemiBold">
              Hola, Ejemplo
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Bienvenido a Banca 14
            </ThemedText>
          </View>
        </View>

        <Ionicons
          name="notifications-outline"
          size={24}
          color={isDark ? "#e5e7eb" : "#0f172a"}
        />
      </View>

      {/* BALANCE CARD */}
      <View
        style={[
          styles.card,
          { backgroundColor: isDark ? "#020617" : "#1e40af" },
        ]}
      >
        <ThemedText
          style={[
            styles.cardLabel,
            { color: isDark ? "#94a3b8" : "#e0e7ff" },
          ]}
        >
          Saldo
        </ThemedText>

        <View style={styles.balanceRow}>
          <ThemedText style={styles.balance}>
            $18,500.00
          </ThemedText>
          <Ionicons name="eye-outline" size={20} color="#ffffff" />
        </View>

        <ThemedText
          style={[
            styles.cardNumber,
            { color: isDark ? "#c7d2fe" : "#e0e7ff" },
          ]}
        >
          Cartera de ejemplo
        </ThemedText>

        <View style={styles.cardFooter}>
          <ThemedText style={styles.visa}>STP</ThemedText>
        </View>
      </View>

      {/* ACTION BUTTONS */}
      <View style={styles.actions}>
        <ActionButton
          icon="add"
          label="Traspaso"
          isDark={isDark}
        />
        <ActionButton
          icon="arrow-up"
          label="Retirar"
          isDark={isDark}
        />
        <ActionButton
          icon="download"
          label="Plantilla"
          isDark={isDark}
        />
        <ActionButton
          icon="wallet"
          label="Comprovantes"
          isDark={isDark}
        />
      </View>

      {/* TRANSACTIONS */}
      <View style={styles.transactions}>
        <View style={styles.transactionsHeader}>
          <ThemedText type="defaultSemiBold">
            Últimos movimientos
          </ThemedText>
          <Link href="/historial">
            <ThemedText style={styles.link}>
              Ver todos
            </ThemedText>
          </Link>
        </View>

        <Transaction
          icon="swap-horizontal"
          title="Traspaso entre carteras"
          subtitle="Otra cartera de ejemplo"
          amount={350}
          positive
          isDark={isDark}
        />

        <Transaction
          icon="cash-outline"
          title="Retiro Banca 14"
          subtitle="10HTO000001"
          amount={350}
          isDark={isDark}
        />
      </View>
    </ThemedView>
  );
}

/* ===================== COMPONENTS ===================== */

function ActionButton({
  icon,
  label,
  isDark,
}: {
  icon: any;
  label: string;
  isDark: boolean;
}) {
  return (
    <Pressable
      style={[
        styles.actionButton,
        { backgroundColor: isDark ? "#020617" : "#e5edff" },
      ]}
    >
      <Ionicons
        name={icon}
        size={20}
        color={isDark ? "#e5e7eb" : "#1e40af"}
      />
      <ThemedText style={styles.actionLabel}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

function Transaction({
  icon,
  title,
  subtitle,
  amount,
  positive,
  isDark,
}: {
  icon: any;
  title: string;
  subtitle: string;
  amount: number;
  positive?: boolean;
  isDark: boolean;
}) {
  return (
    <View style={styles.transaction}>
      <View style={styles.transactionLeft}>
        <View
          style={[
            styles.transactionIcon,
            { backgroundColor: isDark ? "#1e293b" : "#e5edff" },
          ]}
        >
          <Ionicons
            name={icon}
            size={18}
            color={isDark ? "#e5e7eb" : "#1e40af"}
          />
        </View>
        <View>
          <ThemedText type="defaultSemiBold">
            {title}
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            {subtitle}
          </ThemedText>
        </View>
      </View>

      <ThemedText
        style={[
          styles.amount,
          { color: positive ? "#16a34a" : "#dc2626" },
        ]}
      >
        {positive ? "+" : "-"}$
        {amount.toLocaleString("es-MX", {
          minimumFractionDigits: 2,
        })}
      </ThemedText>
    </View>
  );
}

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  userInfo: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },

  subtitle: {
    opacity: 0.6,
    fontSize: 12,
  },

  card: {
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },

  cardLabel: {
    fontSize: 13,
  },

  balanceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  balance: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
  },

  cardNumber: {
    letterSpacing: 1,
  },

  cardFooter: {
    alignItems: "flex-end",
  },

  visa: {
    color: "#ffffff",
    fontWeight: "700",
  },

  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "space-between",
  },

  actionButton: {
    width: "48%",
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    gap: 6,
  },

  actionLabel: {
    fontSize: 12,
  },

  transactions: {
    gap: 12,
  },

  transactionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  link: {
    color: "#2563eb",
    fontSize: 12,
  },

  transaction: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  transactionLeft: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },

  transactionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  amount: {
    fontWeight: "600",
  },
});
