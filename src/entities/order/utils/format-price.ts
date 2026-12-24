export const formatPrice = (kopecks: number | null) =>
  kopecks === null
    ? "—"
    : new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB",
      }).format(kopecks / 100)
