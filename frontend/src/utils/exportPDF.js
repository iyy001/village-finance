import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/**
 * exportDonationsPDF
 * Generates a printable donation record with balance calculations.
 * Demonstrates: document generation, financial reporting, data export.
 */
export function exportDonationsPDF(fn, donations, bonusAmount) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setTextColor(40, 40, 120);
  doc.text("Village Financial Records", 14, 20);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Ceremony  : ${fn.ceremonyType}`, 14, 32);
  doc.text(`Owner     : ${fn.ownerName}`, 14, 38);
  doc.text(`Place     : ${fn.place}`, 14, 44);
  doc.text(`Date Held : ${fn.heldDate}`, 14, 50);
  doc.text(`Generated : ${new Date().toLocaleDateString("en-IN")}`, 14, 56);

  const rows = donations.map((d, i) => {
    const returnAmt = d.amount + bonusAmount;
    const balance   = returnAmt - (d.totalPaidBack || 0);
    const status    = balance <= 0 ? "Paid ✓" : d.totalPaidBack > 0 ? "Partial" : "Pending";
    return [i + 1, d.donorPlace, d.donorName, `₹${d.amount}`,
            `₹${returnAmt}`, `₹${d.totalPaidBack || 0}`,
            `₹${Math.max(0, balance)}`, status];
  });

  autoTable(doc, {
    startY: 65,
    head: [["#", "Place", "Donor Name", "Given", "To Return", "Paid", "Balance", "Status"]],
    body: rows,
    headStyles: { fillColor: [63, 63, 150] },
    styles: { fontSize: 8 },
  });

  const totals = donations.reduce(
    (acc, d) => ({
      given: acc.given + d.amount,
      toReturn: acc.toReturn + d.amount + bonusAmount,
      paid: acc.paid + (d.totalPaidBack || 0),
    }),
    { given: 0, toReturn: 0, paid: 0 }
  );

  const y = doc.lastAutoTable.finalY + 8;
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 120);
  doc.text(
    `Total Received: ₹${totals.given}  |  To Return: ₹${totals.toReturn}  |  Paid Back: ₹${totals.paid}`,
    14, y
  );

  doc.save(`${fn.ceremonyType}_${fn.ownerName}.pdf`);
}

/**
 * exportPaybacksPDF
 * Generates an immutable audit trail of all payback transactions.
 * Demonstrates: audit log export, compliance-ready document generation.
 */
export function exportPaybacksPDF(fn, paybacks) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.setTextColor(20, 100, 20);
  doc.text("Payback Audit Trail", 14, 20);

  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`${fn.ceremonyType} — ${fn.ownerName} | Generated: ${new Date().toLocaleDateString("en-IN")}`, 14, 30);

  autoTable(doc, {
    startY: 38,
    head: [["#", "Date", "Donor", "Place", "Ceremony", "Amount Paid", "Notes"]],
    body: paybacks.map((p, i) => [
      i + 1, p.paidDate, p.donorName, p.donorPlace,
      p.ceremonyType, `₹${p.amountPaid}`, p.notes || "—",
    ]),
    headStyles: { fillColor: [20, 100, 20] },
  });

  doc.save(`AuditTrail_${fn.ownerName}.pdf`);
}
