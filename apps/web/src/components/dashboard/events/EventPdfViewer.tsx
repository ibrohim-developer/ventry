"use client";

import { PDFViewer } from "@react-pdf/renderer";
import { EventPdfDocument, type EventPdfData } from "./EventPdfDocument";

export function EventPdfViewer({ data }: { data: EventPdfData }) {
  return (
    <PDFViewer
      showToolbar
      style={{ width: "100%", height: "100%", border: "none" }}
    >
      <EventPdfDocument data={data} />
    </PDFViewer>
  );
}
