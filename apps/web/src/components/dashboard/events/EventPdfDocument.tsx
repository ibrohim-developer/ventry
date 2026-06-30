"use client";

import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

// Roboto ships full Latin + Cyrillic coverage, so the Russian locale renders
// correctly (the built-in Helvetica has no Cyrillic glyphs). Files live in
// apps/web/public/fonts and are fetched from the app origin at render time.
Font.register({
  family: "Roboto",
  fonts: [
    { src: "/fonts/Roboto-Regular.ttf", fontWeight: 400 },
    { src: "/fonts/Roboto-Bold.ttf", fontWeight: 700 },
  ],
});
// Roboto has no soft-hyphen handling we want; keep words intact.
Font.registerHyphenationCallback((word) => [word]);

export type EventPdfData = {
  rows: { label: string; value: string }[];
  menuHeading: string;
  menu: {
    name: string;
    items: string[];
    priceLine?: string;
    total?: string;
  } | null;
  noMenu: string;
  techHeading: string;
  tech: {
    rows: { name: string; qty: string; amount: string }[];
    totalLabel: string;
    total: string;
  } | null;
  noTech: string;
  grandTotal: { label: string; value: string } | null;
  footer: string;
};

const styles = StyleSheet.create({
  page: {
    fontFamily: "Roboto",
    fontSize: 10,
    color: "#111827",
    paddingVertical: 48,
    paddingHorizontal: 48,
    lineHeight: 1.4,
  },
  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingVertical: 6,
  },
  rowLabel: {
    width: 120,
    color: "#6b7280",
    fontSize: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  rowValue: { flex: 1, fontWeight: 700 },
  sectionTitle: {
    marginTop: 24,
    marginBottom: 8,
    fontSize: 9,
    fontWeight: 700,
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  menuName: { fontSize: 12, fontWeight: 700 },
  muted: { color: "#6b7280", marginTop: 2 },
  itemRow: {
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingVertical: 4,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 2,
    borderTopColor: "#d1d5db",
    paddingTop: 6,
    marginTop: 4,
    fontWeight: 700,
  },
  techRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
    paddingVertical: 6,
  },
  techName: { flex: 1, fontWeight: 700 },
  techQty: { width: 60, textAlign: "right", color: "#6b7280" },
  techAmount: { width: 90, textAlign: "right" },
  techTotalRow: {
    flexDirection: "row",
    borderTopWidth: 2,
    borderTopColor: "#d1d5db",
    paddingTop: 6,
    fontWeight: 700,
  },
  grandTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    marginTop: 24,
    paddingTop: 12,
    fontSize: 14,
    fontWeight: 700,
  },
  footer: {
    marginTop: 28,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingTop: 8,
    fontSize: 8,
    color: "#9ca3af",
  },
});

export function EventPdfDocument({ data }: { data: EventPdfData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Details */}
        <View>
          {data.rows.map((r, i) => (
            <View key={i} style={styles.row}>
              <Text style={styles.rowLabel}>{r.label}</Text>
              <Text style={styles.rowValue}>{r.value}</Text>
            </View>
          ))}
        </View>

        {/* Menu */}
        <Text style={styles.sectionTitle}>{data.menuHeading}</Text>
        {data.menu ? (
          <View>
            <Text style={styles.menuName}>{data.menu.name}</Text>
            {data.menu.items.length > 0 ? (
              <View style={{ marginTop: 6 }}>
                {data.menu.items.map((it, i) => (
                  <View key={i} style={styles.itemRow}>
                    <Text>{it}</Text>
                  </View>
                ))}
              </View>
            ) : null}
            {data.menu.priceLine ? (
              <View style={styles.priceRow}>
                <Text>{data.menu.priceLine}</Text>
                <Text>{data.menu.total}</Text>
              </View>
            ) : null}
          </View>
        ) : (
          <Text style={styles.muted}>{data.noMenu}</Text>
        )}

        {/* Tech & equipment */}
        <Text style={styles.sectionTitle}>{data.techHeading}</Text>
        {data.tech ? (
          <View>
            {data.tech.rows.map((r, i) => (
              <View key={i} style={styles.techRow}>
                <Text style={styles.techName}>{r.name}</Text>
                <Text style={styles.techQty}>{r.qty}</Text>
                <Text style={styles.techAmount}>{r.amount}</Text>
              </View>
            ))}
            {data.tech.total ? (
              <View style={styles.techTotalRow}>
                <Text style={styles.techName}>{data.tech.totalLabel}</Text>
                <Text style={styles.techAmount}>{data.tech.total}</Text>
              </View>
            ) : null}
          </View>
        ) : (
          <Text style={styles.muted}>{data.noTech}</Text>
        )}

        {/* Grand total */}
        {data.grandTotal ? (
          <View style={styles.grandTotal}>
            <Text>{data.grandTotal.label}</Text>
            <Text>{data.grandTotal.value}</Text>
          </View>
        ) : null}

        <Text style={styles.footer}>{data.footer}</Text>
      </Page>
    </Document>
  );
}
