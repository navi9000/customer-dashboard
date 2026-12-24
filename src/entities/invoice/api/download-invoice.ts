import pdfMake from "pdfmake/build/pdfmake"
import pdfFonts from "pdfmake/build/vfs_fonts"
import type { Customer } from "@/entities/customer"
import type { OrderData } from "@/entities/order/api/order-loader"
import { formatPrice } from "@/entities/order"

pdfMake.addVirtualFileSystem(pdfFonts)

export const downloadInvoice = (order: OrderData, customer: Customer) => {
  const rows = order.items.map((item, index) => [
    String(index + 1),
    item.clientName,
    `${item.quantity} ${item.unit}`,
    formatPrice(item.unitPriceKopecks),
    formatPrice(item.lineTotalKopecks),
  ])
  const document = {
    defaultStyle: { font: "Roboto", fontSize: 9 },
    pageMargins: [40, 40, 40, 40],
    content: [
      { text: "УЧЕБНЫЙ СЧЁТ", style: "title" },
      { text: `DEMO-${order.number} / Заявка №${order.number}` },
      {
        table: {
          widths: ["*"],
          body: [
            [{ text: customer.note.toUpperCase(), style: "customerNote" }],
          ],
        },
        layout: {
          hLineColor: () => "#ffe135",
          vLineColor: () => "#ffe135",
          hLineWidth: () => 0.5,
          vLineWidth: () => 0.5,
          paddingLeft: () => 10,
          paddingRight: () => 10,
          paddingTop: () => 10,
          paddingBottom: () => 10,
        },
        margin: [0, 18, 0, 18],
      },
      {
        table: {
          widths: [120, "*"],
          body: [
            ["Поставщик", "ООО Учебный поставщик"],
            ["Плательщик", customer.name],
            ["ИНН", customer.inn],
            ["КПП", customer.kpp],
            ["Адрес", customer.address],
            ["Электронная почта", customer.email],
          ],
        },
        layout: "lightHorizontalLines",
        margin: [0, 0, 0, 18],
      },
      {
        table: {
          headerRows: 1,
          widths: [28, "*", 70, 90, 90],
          body: [
            ["№", "Товар поставщика", "Кол-во", "Цена, руб.", "Сумма, руб."],
            ...rows,
          ],
        },
        layout: "lightHorizontalLines",
      },
      {
        columns: [
          { text: "ИТОГО К ОПЛАТЕ", bold: true },
          {
            text: formatPrice(order.totalKopecks),
            alignment: "right",
            bold: true,
          },
        ],
        margin: [0, 16, 0, 0],
      },
    ],
    styles: {
      title: { fontSize: 18, bold: true, margin: [0, 0, 0, 8] },
      customerNote: {
        fillColor: "#fff8dc",
        color: "#000000",
      },
      section: {
        fontSize: 11,
        bold: true,
        color: "24415f",
        margin: [0, 0, 0, 8],
      },
    },
  }
  pdfMake.createPdf(document).download(`invoice-${order.number}.pdf`)
}
