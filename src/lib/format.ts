export function yen(amount: number): string {
  return "¥" + amount.toLocaleString("ja-JP");
}

export function conditionLabel(c: string): string {
  switch (c) {
    case "new":
      return "新品";
    case "like-new":
      return "ほぼ新品";
    case "good":
      return "良い";
    case "used":
      return "使用感あり";
    default:
      return c;
  }
}
